#!/usr/bin/env node
// Pipeline complet : Postgres -> filtre de Kalman -> site statique.
//
//   1. lit les sondages depuis Postgres (via psql, voir scripts/db.mjs)
//   2. calcule, PAR BLOC, la variance d'observation de chaque sondage brut
//   3. fait tourner le filtre de Kalman + le lisseur RTS sur chaque série
//   4. projette l'estimation jusqu'à aujourd'hui (incertitude qui grandit
//      avec le temps écoulé depuis le dernier sondage, sans "deviner")
//   5. génère dist/index.html — un site statique autonome, sans JS runtime,
//      sans dépendance npm, déployable tel quel sur Vercel.
//
// Ne fait AUCUNE hypothèse implicite : chaque paramètre de modélisation
// (design effect, Q par défaut, seuil de fiabilité MLE) est une constante
// nommée ci-dessous, documentée dans METHODOLOGY.md.

import { writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

import { getBlocs, getAllObservations } from './db.mjs';
import { kalmanFilter, rtsSmoother, fitProcessVariance, daysBetween } from '../lib/kalman.mjs';
import { combinedObservationVariance } from '../lib/variance.mjs';
import { renderBlocChart, renderSynthesisChart } from './chart.mjs';
import { PAGE_CSS } from './styles.mjs';

const __dirname = dirname(fileURLToPath(import.meta.url));

// --- constantes de modélisation, documentées dans METHODOLOGY.md ---------
const DEFAULT_PROCESS_VARIANCE_PER_DAY = 0.07; // pts²/jour — voir METHODOLOGY.md
const MIN_N_FOR_RELIABLE_FIT = 8;              // en dessous, le MLE de Q n'est pas fiable
const KALMAN_INITIAL_VARIANCE_MULTIPLIER = 4;

function todayIso() {
  return new Date().toISOString().slice(0, 10);
}

function fmtPct1(n) {
  return n.toLocaleString('fr-FR', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
}

function fmtDateFr(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  const mois = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
  return `${d} ${mois[m - 1]} ${y}`;
}

function computeBlocSeries(bloc, observationsForBloc, asOf) {
  const raw = observationsForBloc
    .filter((o) => o.poll_type === 'raw')
    .sort((a, b) => (a.obs_date < b.obs_date ? -1 : 1));

  if (raw.length === 0) {
    return null;
  }

  const kalmanInput = raw.map((o) => ({
    date: o.obs_date,
    value: o.point_pct_avg,
    variance: combinedObservationVariance({
      pointPct: o.point_pct_avg,
      low: o.low_pct,
      high: o.high_pct,
      n: o.sample_size,
    }),
  }));

  const qDiagnostic = fitProcessVariance(kalmanInput, {
    defaultQ: DEFAULT_PROCESS_VARIANCE_PER_DAY,
    minNForFit: MIN_N_FOR_RELIABLE_FIT,
  });

  const { steps: filtered } = kalmanFilter(kalmanInput, {
    processVariancePerDay: qDiagnostic.usedQ,
    initialVarianceMultiplier: KALMAN_INITIAL_VARIANCE_MULTIPLIER,
  });
  const smoothed = rtsSmoother(filtered, qDiagnostic.usedQ);

  const last = smoothed[smoothed.length - 1];
  const dtToday = Math.max(0, daysBetween(last.date, asOf));
  const projection = {
    date: asOf,
    mean: last.mean,
    variance: last.variance + qDiagnostic.usedQ * dtToday,
  };

  return {
    bloc,
    raw,
    kalmanInput,
    qDiagnostic,
    filtered,
    smoothed,
    projection,
    firstRawDate: raw[0].obs_date,
    firstRawValue: raw[0].point_pct_avg,
  };
}

function buildJournal(allObservations) {
  const byPoll = new Map();
  for (const o of allObservations) {
    if (!byPoll.has(o.poll_id)) {
      byPoll.set(o.poll_id, {
        pollId: o.poll_id,
        pollster: o.pollster_name,
        sponsor: o.sponsor,
        sourceUrl: o.source_url,
        publishedDate: o.published_date,
        pollType: o.poll_type,
        perBloc: {},
      });
    }
    const entry = byPoll.get(o.poll_id);
    // Noms des candidats sans l'étiquette d'hypothèse : « Le Pen (H1) » -> « Le Pen ».
    const names = [...new Set(String(o.candidate_labels).split(' / ').map((l) => l.replace(/\s*\([^)]*\)\s*$/, '').trim()))]
      .sort((a, b) => a.localeCompare(b, 'fr'));
    entry.perBloc[o.bloc_id] = { low: Number(o.low_pct), high: Number(o.high_pct), names };
  }
  return [...byPoll.values()].sort((a, b) => (a.publishedDate < b.publishedDate ? 1 : -1));
}

async function main() {
  const asOf = process.env.AS_OF || todayIso(); // AS_OF=AAAA-MM-JJ : régénérer à une date donnée (tests)
  const blocs = await getBlocs();
  const allObservations = await getAllObservations();

  const byBloc = new Map(blocs.map((b) => [b.id, []]));
  for (const o of allObservations) {
    if (byBloc.has(o.bloc_id)) byBloc.get(o.bloc_id).push(o);
  }

  const series = blocs
    .map((b) => computeBlocSeries(b, byBloc.get(b.id) ?? [], asOf))
    .filter(Boolean);

  const journal = buildJournal(allObservations);

  const sourceUrls = [...new Set(allObservations.map((o) => `${o.pollster_name}|${o.source_url}`))]
    .map((s) => {
      const [name, url] = s.split('|');
      return { name, url };
    });

  const nRawByBloc = series.map((s) => s.raw.length);
  const minN = Math.min(...nRawByBloc);
  const maxN = Math.max(...nRawByBloc);

  const html = renderPage({ asOf, series, journal, sourceUrls, minN, maxN });

  const distDir = join(__dirname, '..', 'dist');
  mkdirSync(distDir, { recursive: true });
  writeFileSync(join(distDir, 'index.html'), html, 'utf8');

  // Dump JSON pour audit / debug — pas servi par le site, juste pour
  // pouvoir vérifier les chiffres calculés sans relire le HTML.
  writeFileSync(
    join(distDir, 'data.json'),
    JSON.stringify(
      series.map((s) => ({
        bloc: s.bloc.id,
        n_raw: s.raw.length,
        q: s.qDiagnostic,
        smoothed: s.smoothed,
        projection: s.projection,
      })),
      null,
      2
    ),
    'utf8'
  );

  console.log(`✓ dist/index.html généré (${series.length} blocs, asOf=${asOf})`);
  series.forEach((s) => {
    console.log(
      `  - ${s.bloc.label.padEnd(22)} n=${s.raw.length}  Q=${s.qDiagnostic.usedQ.toFixed(3)}` +
      `${s.qDiagnostic.reliable ? ' (ajusté)' : ' (défaut)'}` +
      `  proj=${fmtPct1(s.projection.mean)}% ±${fmtPct1(1.96 * Math.sqrt(s.projection.variance))}`
    );
  });
}

function fmtDateShort(iso) {
  const [, m, d] = iso.split('-').map(Number);
  const mois = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];
  return `${d} ${mois[m - 1]}`;
}

function escAttr(s) {
  return String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;');
}

// Valeur lissée d'un bloc à une date donnée (interpolation linéaire entre
// deux points RTS ; avant le premier point : null).
function smoothedAt(series, iso) {
  const pts = series.smoothed;
  if (!pts.length || iso < pts[0].date) return null;
  let prev = pts[0];
  for (const p of pts) {
    if (p.date > iso) {
      const span = daysBetween(prev.date, p.date);
      if (span <= 0) return prev.mean;
      const w = daysBetween(prev.date, iso) / span;
      return prev.mean + w * (p.mean - prev.mean);
    }
    prev = p;
  }
  return series.projection.mean;
}

function deltaCell(d) {
  if (d === null || Number.isNaN(d)) return '<td class="num delta flat">—</td>';
  const cls = Math.abs(d) < 0.5 ? 'flat' : d > 0 ? 'up' : 'down';
  const arrow = cls === 'flat' ? '→' : cls === 'up' ? '↑' : '↓';
  return `<td class="num delta ${cls}">${arrow} ${fmtPct1(Math.abs(d))}</td>`;
}

// Cellule du journal : valeur (ou fourchette) + noms des candidats testés.
function journalCell(cell) {
  if (!cell) return '<td class="fig">—</td>';
  const value = cell.low === cell.high ? `${fmtPct1(cell.low)} %` : `${fmtPct1(cell.low)}–${fmtPct1(cell.high)} %`;
  const names = cell.names;
  const who = names.length <= 2
    ? names.join(' / ')
    : `<span title="${escAttr(names.join(', '))}">${names.length} candidats</span>`;
  return `<td class="fig"><b>${value}</b><span class="fig-inline">${who}</span></td>`;
}

const JOURNAL_VISIBLE_ROWS = 8;

function renderPage({ asOf, series, journal, sourceUrls, minN, maxN }) {
  const nRange = minN === maxN ? `${minN}` : `${minN} à ${maxN}`;
  const synthesisHtml = renderSynthesisChart(series, asOf);
  const chartsHtml = series.map((s) => renderBlocChart(
    s.bloc,
    s.raw.map((o) => ({ date: o.obs_date, value: o.point_pct_avg, low: o.low_pct, high: o.high_pct })),
    s.smoothed,
    s.projection,
    s.qDiagnostic
  )).join('\n');

  // Classement : blocs triés par estimation du jour.
  const ranked = series.map((s) => {
    const band = 1.96 * Math.sqrt(s.projection.variance);
    const ago = new Date(Date.parse(asOf) - 30 * 86400000).toISOString().slice(0, 10);
    const v30 = smoothedAt(s, ago);
    return {
      s,
      mean: s.projection.mean,
      band,
      lo: Math.max(0, s.projection.mean - band),
      hi: s.projection.mean + band,
      d30: v30 === null ? null : s.projection.mean - v30,
      dFirst: s.projection.mean - s.firstRawValue,
    };
  }).sort((a, b) => b.mean - a.mean);

  const scaleMax = Math.ceil(Math.max(...ranked.map((r) => r.hi)) / 10) * 10;
  const pct = (v) => ((v / scaleMax) * 100).toFixed(2);
  const styleOf = (b) => `--light:${b.color_hex};--dark:${b.color_hex_dark}`;

  const rankHtml = ranked.map((r) => `
        <li class="bloc-c" style="${styleOf(r.s.bloc)}">
          <span class="who">${r.s.bloc.label}</span>
          <span class="track" role="img" aria-label="${r.s.bloc.label} : ${fmtPct1(r.mean)} %, intervalle ${fmtPct1(r.lo)} à ${fmtPct1(r.hi)} %">
            <span class="fill" style="width:${pct(r.mean)}%"></span>
            <span class="ci" style="left:${pct(r.lo)}%;width:calc(${pct(r.hi)}% - ${pct(r.lo)}%)"></span>
          </span>
          <span class="val">${fmtPct1(r.mean)} %<small>± ${fmtPct1(r.band)}</small></span>
        </li>`).join('');

  const estimateRows = ranked.map((r) => `
      <tr class="bloc-c" style="${styleOf(r.s.bloc)}">
        <td title="${escAttr(r.s.bloc.description)}"><strong><span class="swatch"></span>${r.s.bloc.label}</strong></td>
        <td class="num"><strong>${fmtPct1(r.mean)} %</strong><span class="fig-inline">± ${fmtPct1(r.band)}</span></td>
        ${deltaCell(r.d30)}
        <td class="num">${fmtPct1(r.s.firstRawValue)} %<span class="fig-inline">${fmtDateShort(r.s.firstRawDate)}</span></td>
        ${deltaCell(r.dFirst)}
        <td class="num fig">${r.s.raw.length}</td>
      </tr>`).join('');

  // La somme des blocs ne fait PAS 100 % — voir le point 5 de la méthodologie.
  const sumProjections = series.reduce((acc, s) => acc + s.projection.mean, 0);

  // --- « À retenir » : phrases générées à partir des chiffres ------------
  const rawPolls = journal.filter((j) => j.pollType === 'raw');
  const latest = rawPolls[0];
  const [first, second, third] = ranked;
  const takeaways = [];
  if (first && second) {
    const far = first.lo > second.hi;
    takeaways.push(`<b>${first.s.bloc.label} en tête</b> à ${fmtPct1(first.mean)} % (± ${fmtPct1(first.band)}), ${far ? 'loin devant' : 'devant'} ${second.s.bloc.label} (${fmtPct1(second.mean)} %).`);
  }
  if (second && third) {
    takeaways.push(second.lo > third.hi
      ? `<b>${second.s.bloc.label} nettement 2e</b>, devant ${third.s.bloc.label} (${fmtPct1(third.mean)} %) : les intervalles ne se recouvrent pas.`
      : `<b>${second.s.bloc.label} 2e</b>, mais pas départagé de ${third.s.bloc.label} (${fmtPct1(third.mean)} %) : les intervalles se recouvrent.`);
  }
  const movers = ranked.filter((r) => r.d30 !== null).sort((a, b) => Math.abs(b.d30) - Math.abs(a.d30)).slice(0, 2);
  if (movers.length) {
    const sign = (d) => (d >= 0 ? '+' : '−') + fmtPct1(Math.abs(d));
    takeaways.push(`<b>Sur 30 jours</b>, plus forts mouvements : ${movers.map((m) => `${m.s.bloc.label} ${sign(m.d30)} pt`).join(', ')}.`);
  }
  if (latest) {
    takeaways.push(`<b>${rawPolls.length} sondages</b> intégrés ; le plus récent : ${latest.pollster}${latest.sponsor ? ' / ' + latest.sponsor : ''}, ${fmtDateFr(latest.publishedDate)}.`);
  }
  takeaways.push(`La somme des blocs fait <b>${fmtPct1(sumProjections)} %</b>, pas 100 % : c'est voulu (indécis non suivis, hypothèses de candidatures différentes).`);
  const takeawaysHtml = takeaways.map((t) => `
          <li><span>${t}</span></li>`).join('');

  // --- journal -------------------------------------------------------------
  const journalHead = `<thead><tr><th>Date</th><th>Institut</th>${series.map((s) => `<th>${s.bloc.label}</th>`).join('')}</tr></thead>`;
  const journalRow = (j) => {
    const cells = series.map((s) => journalCell(j.perBloc[s.bloc.id])).join('');
    return `
      <tr class="log-row">
        <td>${fmtDateFr(j.publishedDate)}</td>
        <td class="fig"><a href="${j.sourceUrl}">${j.pollster}</a>${j.sponsor ? ' — ' + j.sponsor : ''}${j.pollType === 'aggregate_reference' ? ' <span class="tag">agrégat, exclu du filtre</span>' : ''}</td>
        ${cells}
      </tr>`;
  };
  const recent = journal.slice(0, JOURNAL_VISIBLE_ROWS);
  const older = journal.slice(JOURNAL_VISIBLE_ROWS);
  const olderHtml = older.length ? `
      <details class="more">
        <summary>Voir les ${older.length} sondages plus anciens</summary>
        <div class="table-scroll"><table>${journalHead}<tbody>${older.map(journalRow).join('')}</tbody></table></div>
      </details>` : '';

  const sourcesHtml = sourceUrls.map((s) => `<li><a href="${s.url}">${s.name}</a></li>`).join('\n');
  const nSources = sourceUrls.length + 2;

  const legendHtml = ranked.map((r) => `<span class="bloc-c" style="${styleOf(r.s.bloc)}"><i class="swatch"></i>${r.s.bloc.label} <b>${fmtPct1(r.mean)} %</b></span>`).join('');

  return `<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="description" content="Suivi des sondages du premier tour de la présidentielle 2027, lissé par filtre de Kalman à partir d'une base Postgres — généré le ${asOf}.">
<title>Présidentielle 2027 — Suivi (Kalman)</title>
<style>${PAGE_CSS}</style>
</head>
<body>
<div id="haut"></div>
<header class="site-header">
  <div class="bar">
    <a class="brand" href="#haut"><span class="flag"><i></i><i></i></span>Présidentielle 2027</a>
    <nav class="nav" aria-label="Sections">
      <a class="active" href="#haut">Vue d'ensemble</a>
      <a href="#synthese">Évolution</a>
      <a href="#charts">Par bloc</a>
      <a href="#journal">Sondages</a>
      <a href="#lecture">Méthodologie</a>
    </nav>
    <div class="updated"><span class="dot"></span><span>Dernier sondage : ${latest ? fmtDateFr(latest.publishedDate) : '—'}<br>Page générée le ${fmtDateFr(asOf)}</span></div>
  </div>
</header>

<main class="wrap">

  <div class="hero">
    <h1>Présidentielle 2027 : où en sont les intentions de vote ?</h1>
    <p class="subhead">Moyenne lissée des sondages du 1er tour, bloc par bloc — calcul transparent et sourcé, avec sa marge d'incertitude.</p>
  </div>

  <nav class="shortcuts" aria-label="Accès rapide">
    <a class="shortcut" href="#estimation"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="3" y="12" width="4" height="9" rx="1"/><rect x="10" y="4" width="4" height="17" rx="1"/><rect x="17" y="8" width="4" height="13" rx="1"/></svg><div><b>Classement</b><span>Qui est où, aujourd'hui</span></div><span class="chev">›</span></a>
    <a class="shortcut" href="#synthese"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 17l5-5 4 3 8-8"/><path d="M15 7h5v5"/></svg><div><b>Évolution</b><span>Tendances depuis mai</span></div><span class="chev">›</span></a>
    <a class="shortcut" href="#charts"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="3" y="3" width="8" height="8" rx="2"/><rect x="13" y="3" width="8" height="8" rx="2"/><rect x="3" y="13" width="8" height="8" rx="2"/><rect x="13" y="13" width="8" height="8" rx="2"/></svg><div><b>Par bloc</b><span>Sondages et incertitude</span></div><span class="chev">›</span></a>
    <a class="shortcut" href="#journal"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 2h9l5 5v14a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1zm2 9v2h8v-2H8zm0 4v2h8v-2H8zm0-8v2h5V7H8z"/></svg><div><b>Sources</b><span>${rawPolls.length} sondages vérifiés</span></div><span class="chev">›</span></a>
  </nav>

  <div class="grid-main">
    <section class="panel" id="synthese">
      <div class="panel-head"><h2>Évolution des intentions de vote</h2><span class="hint">moyenne lissée, 1er tour</span></div>
      <div class="panel-body">
        ${synthesisHtml}
        <div class="legend only-mobile">
          ${legendHtml}
        </div>
        <div class="legend">
          <span><i class="line"></i>estimation lissée</span>
          <span><i class="line dash"></i>projection jusqu'à aujourd'hui, sans nouveau sondage</span>
        </div>
      </div>
    </section>

    <section class="panel" id="estimation">
      <div class="panel-head"><h2>Classement au ${fmtDateFr(asOf)}</h2></div>
      <div class="panel-body">
        <ol class="rank">${rankHtml}
        </ol>
        <p class="note">Barre = estimation du modèle. Crochet = intervalle à ~95 % : deux blocs dont les crochets se chevauchent ne sont pas départagés.</p>
      </div>
    </section>
  </div>

  <div class="grid-2">
    <section class="panel">
      <div class="panel-head"><h2>Détail des estimations</h2></div>
      <div class="table-scroll">
        <table>
          <thead>
            <tr>
              <th>Bloc</th>
              <th class="num">Aujourd'hui</th>
              <th class="num">30 jours</th>
              <th class="num">1er sondage</th>
              <th class="num">Depuis</th>
              <th class="num">N</th>
            </tr>
          </thead>
          <tbody>${estimateRows}</tbody>
        </table>
      </div>
      <div class="panel-body" style="padding-top:0"><div class="sum-note">Variations en points. Somme des ${series.length} blocs aujourd'hui : <strong>${fmtPct1(sumProjections)} %</strong> — voir le point 5 de la méthodologie.</div></div>
    </section>

    <aside class="takeaways" id="retenir">
      <h2><span class="i">i</span>À retenir</h2>
      <ul>${takeawaysHtml}
      </ul>
      <a class="btn" href="#lecture">Méthode et limites →</a>
    </aside>
  </div>

  <section id="charts">
    <div class="panel">
      <div class="panel-head"><h2>Détail par bloc</h2><span class="hint">points = sondages · ligne = modèle · zone = incertitude</span></div>
      <div class="panel-body">
        <div class="charts-grid">
          ${chartsHtml}
        </div>
        <p class="note">Le trait vertical sur un point est la fourchette d'hypothèses de l'institut (plusieurs candidats testés pour un même bloc), pas une marge d'erreur. Segment pointillé = projection jusqu'à aujourd'hui, sans nouvelle mesure.</p>
      </div>
    </div>
  </section>

  <section id="journal">
    <div class="panel">
      <div class="panel-head"><h2>Journal des sondages</h2><span class="hint">${journal.length} entrées · lien vers la source de chaque institut</span></div>
      <div class="table-scroll">
        <table>${journalHead}<tbody>${recent.map(journalRow).join('')}</tbody></table>
      </div>${olderHtml}
    </div>
  </section>

  <section id="lecture">
    <div class="panel">
      <div class="panel-head"><h2>Méthodologie et limites</h2></div>
      <div class="panel-body method-grid">
        <div class="card">
          <h3>Contexte</h3>
          <p><b>Le Pen redevient éligible.</b> Condamnée en première instance en mars 2025 à une inéligibilité immédiate de 5 ans, Marine Le Pen a vu sa peine réduite en appel le 7 juillet 2026 à 45 mois d'inéligibilité dont 30 avec sursis — soit 15 mois fermes, rétroactifs à mars 2025 et donc déjà purgés. Elle est de nouveau éligible et a annoncé sa candidature le soir même. Un pourvoi en cassation reste juridiquement possible mais ne l'empêche pas de se présenter.</p>
          <p><b>Conséquence sur le modèle :</b> le bloc RN regroupe les hypothèses « Le Pen » et « Bardella », jamais testées ensemble par un même institut. Le filtre les traite comme des observations bruitées du même bloc — choix de modélisation assumé, pas une mesure directe d'un seul candidat.</p>
          <p><b>Quasiment aucune candidature n'est officialisée.</b> Les sondages testent plusieurs configurations par vague ; le pipeline moyenne les hypothèses d'un même sondage pour un même bloc avant de les transmettre au filtre.</p>
          <p><b>Comment c'est calculé :</b> filtre de Kalman (marche aléatoire) + lisseur RTS appliqués aux sondages bruts stockés en base. Les points sont les sondages, la courbe est le modèle, la zone est son incertitude.</p>
        </div>
        <div>
          <h3>Ce que ce modèle dit vraiment — et ses limites</h3>
          <div class="read-list">
            <div class="read-item"><div class="read-num">1</div>
              <p><b>Le lissage n'est pas de la prévision.</b> Avec ${nRange} sondages bruts par bloc, le filtre se comporte surtout comme une moyenne pondérée par la fiabilité de chaque sondage — utile pour ne pas sur-réagir à un point isolé, pas pour anticiper avril 2027.</p>
            </div>
            <div class="read-item"><div class="read-num">2</div>
              <p><b>Le bruit de process (Q) n'est pas toujours ajusté de façon fiable.</b> Avec moins de ${MIN_N_FOR_RELIABLE_FIT} sondages par bloc, l'estimation de Q par maximum de vraisemblance est instable : le pipeline retombe alors sur une valeur par défaut documentée (${DEFAULT_PROCESS_VARIANCE_PER_DAY} pts²/jour) — voir la note « Q = » sous chaque graphique.</p>
            </div>
            <div class="read-item"><div class="read-num">3</div>
              <p><b>Les fourchettes RN et Centre reflètent des hypothèses de candidature, pas une marge d'erreur statistique.</b> Le modèle les convertit en variance additionnelle, mais ça reste une incertitude sur QUI sera candidat, pas sur combien il/elle ferait.</p>
            </div>
            <div class="read-item"><div class="read-num">4</div>
              <p><b>La bande de projection grandit mécaniquement avec le temps.</b> Sans nouveau sondage, l'intervalle « aujourd'hui » s'élargit — c'est le modèle qui dit honnêtement qu'il ne sait plus, pas un bug.</p>
            </div>
            <div class="read-item"><div class="read-num">5</div>
              <p><b>La somme des ${series.length} blocs (${fmtPct1(sumProjections)} % actuellement) ne fait volontairement pas 100 %.</b> Chaque bloc est lissé par son propre filtre, sans contrainte de total. Les sondages ne testent pas tous les mêmes candidats, les blocs n'ont pas la même date de dernière mesure, et aucune catégorie « indécis » n'est suivie (typiquement 10 à 20 % à ce stade). Renormaliser à 100 % ferait croire que ces ${series.length} blocs couvrent tout l'électorat.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <footer>
    <p><b>Champ :</b> intentions de vote au 1er tour, France métropolitaine. Pipeline reproductible : données dans <code>db/</code>, calcul dans <code>lib/kalman.mjs</code> et <code>lib/variance.mjs</code>, méthodologie complète dans METHODOLOGY.md.</p>
    <details>
      <summary>Toutes les sources (${nSources})</summary>
      <ul class="sources">
        ${sourcesHtml}
        <li><a href="https://www.euronews.com/my-europe/2026/07/07/french-court-upholds-le-pens-fraud-conviction-threatening-2027-presidential-bid">Euronews — verdict en appel de Marine Le Pen, 7 juillet 2026</a></li>
        <li><a href="https://fr.wikipedia.org/wiki/%C3%89lection_pr%C3%A9sidentielle_fran%C3%A7aise_de_2027">Wikipédia — Élection présidentielle française de 2027</a></li>
      </ul>
    </details>
  </footer>

</main>

<nav class="bottom-nav" aria-label="Navigation">
  <a href="#haut"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3l9 8h-3v9h-5v-6h-2v6H6v-9H3z"/></svg>Accueil</a>
  <a href="#synthese"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 17l5-5 4 3 8-8"/><path d="M15 7h5v5"/></svg>Évolution</a>
  <a href="#charts"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="3" y="3" width="8" height="8" rx="2"/><rect x="13" y="3" width="8" height="8" rx="2"/><rect x="3" y="13" width="8" height="8" rx="2"/><rect x="13" y="13" width="8" height="8" rx="2"/></svg>Par bloc</a>
  <a href="#journal"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 2h9l5 5v14a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1zm2 9v2h8v-2H8zm0 4v2h8v-2H8zm0-8v2h5V7H8z"/></svg>Sources</a>
</nav>
</body>
</html>`;
}

main().catch((err) => {
  console.error('✗ Échec de la génération :', err.message);
  process.exit(1);
});
