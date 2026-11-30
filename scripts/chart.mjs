// Construit le graphique SVG d'un bloc : nuage des sondages bruts (points +
// segment de fourchette rapportée), courbe lissée RTS avec bande à ~95 %,
// et un segment en pointillé projetant l'estimation jusqu'à "aujourd'hui"
// (date de génération) par simple prédiction sans nouvelle observation —
// ce n'est pas une prévision, juste l'incertitude qui grandit avec le
// temps écoulé depuis le dernier sondage.

const WIDTH = 360;
const HEIGHT = 190;
const MARGIN = { top: 16, right: 14, bottom: 26, left: 30 };

function toTime(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  return Date.UTC(y, m - 1, d); // mois 0-indexé (corrigé le 30 nov. 2026)
}

function niceMax(value) {
  const step = value > 60 ? 20 : value > 30 ? 10 : 5;
  return Math.ceil((value + step * 0.4) / step) * step;
}

function fmtPct(n) {
  return n.toLocaleString('fr-FR', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
}

function fmtDateShort(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  const mois = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];
  return `${d} ${mois[m - 1]}`;
}

/**
 * @param {object} bloc - {id,label,description,color_hex,color_hex_dark}
 * @param {object[]} rawObs - [{date,value,low,high}]
 * @param {object[]} smoothed - [{date,mean,variance}] (RTS, sur les dates observées)
 * @param {{date:string, mean:number, variance:number}} projection - point à "aujourd'hui"
 * @param {{usedQ:number, reliable:boolean, reasonIfUnreliable:string|null}} qDiagnostic
 */
export function renderBlocChart(bloc, rawObs, smoothed, projection, qDiagnostic) {
  const allDates = [...rawObs.map((o) => o.date), projection.date];
  const minT = toTime(allDates[0]);
  const maxT = toTime(projection.date);
  const span = Math.max(maxT - minT, 1);

  const upperMax = Math.max(
    ...smoothed.map((s) => s.mean + 1.96 * Math.sqrt(s.variance)),
    projection.mean + 1.96 * Math.sqrt(projection.variance),
    ...rawObs.map((o) => o.high)
  );
  const yMax = niceMax(upperMax);

  const x = (iso) => MARGIN.left + ((toTime(iso) - minT) / span) * (WIDTH - MARGIN.left - MARGIN.right);
  const y = (v) => HEIGHT - MARGIN.bottom - (Math.max(v, 0) / yMax) * (HEIGHT - MARGIN.top - MARGIN.bottom);

  // --- grille + axe Y ---------------------------------------------------
  const yTicks = yMax <= 20 ? [0, 5, 10, 15, 20] : yMax <= 40 ? [0, 10, 20, 30, 40] : [0, 20, 40, 60, 80];
  const gridSvg = yTicks.filter((t) => t <= yMax + 0.01).map((t) => `
    <line x1="${MARGIN.left}" x2="${WIDTH - MARGIN.right}" y1="${y(t).toFixed(1)}" y2="${y(t).toFixed(1)}" class="grid-line" />
    <text x="${MARGIN.left - 6}" y="${(y(t) + 3).toFixed(1)}" class="axis-label" text-anchor="end">${t}</text>
  `).join('');

  // --- bande d'incertitude lissée (RTS), en deux tronçons : réel (plein)
  //     puis projeté (pointillé) -----------------------------------------
  const bandPointsReal = [
    ...smoothed.map((s) => [x(s.date), y(s.mean - 1.96 * Math.sqrt(s.variance))]),
    ...[...smoothed].reverse().map((s) => [x(s.date), y(s.mean + 1.96 * Math.sqrt(s.variance))]),
  ];
  const bandReal = smoothed.length >= 2
    ? `<polygon points="${bandPointsReal.map((p) => p.map((n) => n.toFixed(1)).join(',')).join(' ')}" class="band" />`
    : '';

  const lastSmoothed = smoothed[smoothed.length - 1];
  const bandProjPoints = [
    [x(lastSmoothed.date), y(lastSmoothed.mean - 1.96 * Math.sqrt(lastSmoothed.variance))],
    [x(projection.date), y(projection.mean - 1.96 * Math.sqrt(projection.variance))],
    [x(projection.date), y(projection.mean + 1.96 * Math.sqrt(projection.variance))],
    [x(lastSmoothed.date), y(lastSmoothed.mean + 1.96 * Math.sqrt(lastSmoothed.variance))],
  ];
  const bandProj = `<polygon points="${bandProjPoints.map((p) => p.map((n) => n.toFixed(1)).join(',')).join(' ')}" class="band band-proj" />`;

  // --- ligne lissée -------------------------------------------------------
  const linePts = smoothed.map((s) => `${x(s.date).toFixed(1)},${y(s.mean).toFixed(1)}`).join(' ');
  const lineReal = `<polyline points="${linePts}" class="mean-line" />`;
  const lineProj = `<line x1="${x(lastSmoothed.date).toFixed(1)}" y1="${y(lastSmoothed.mean).toFixed(1)}" x2="${x(projection.date).toFixed(1)}" y2="${y(projection.mean).toFixed(1)}" class="mean-line mean-line-proj" />`;

  // --- points bruts + fourchette rapportée --------------------------------
  const dots = rawObs.map((o) => `
    <line x1="${x(o.date).toFixed(1)}" x2="${x(o.date).toFixed(1)}" y1="${y(o.low).toFixed(1)}" y2="${y(o.high).toFixed(1)}" class="raw-range" />
    <circle cx="${x(o.date).toFixed(1)}" cy="${y(o.value).toFixed(1)}" r="3.4" class="raw-dot" />
  `).join('');

  const projDot = `<circle cx="${x(projection.date).toFixed(1)}" cy="${y(projection.mean).toFixed(1)}" r="3.4" class="proj-dot" />`;

  const lastLabel = `${fmtPct(projection.mean)} % ±${fmtPct(1.96 * Math.sqrt(projection.variance))}`;
  const labelX = Math.min(x(projection.date), WIDTH - MARGIN.right - 4);
  const labelY = Math.max(y(projection.mean) - 8, MARGIN.top + 8);

  return `
  <figure class="bloc-chart" style="--light:${bloc.color_hex};--dark:${bloc.color_hex_dark}">
    <figcaption>
      <strong>${bloc.label}</strong>
      <span class="fig">${bloc.description}</span>
    </figcaption>
    <svg viewBox="0 0 ${WIDTH} ${HEIGHT}" role="img" aria-label="Estimation lissée du bloc ${bloc.label}, ${fmtPct(projection.mean)} pourcent au ${fmtDateShort(projection.date)}">
      ${gridSvg}
      ${bandProj}
      ${bandReal}
      ${lineProj}
      ${lineReal}
      ${dots}
      ${projDot}
      <text x="${labelX.toFixed(1)}" y="${labelY.toFixed(1)}" class="point-label" text-anchor="end">${lastLabel}</text>
      <text x="${MARGIN.left}" y="${HEIGHT - 6}" class="axis-label" text-anchor="start">${fmtDateShort(allDates[0])}</text>
      <text x="${WIDTH - MARGIN.right}" y="${HEIGHT - 6}" class="axis-label" text-anchor="end">${fmtDateShort(projection.date)} (proj.)</text>
    </svg>
    <div class="q-note">
      Q = ${qDiagnostic.usedQ.toFixed(3)} pts²/j
      ${qDiagnostic.reliable ? '(ajusté par vraisemblance)' : `(valeur par défaut — ${qDiagnostic.reasonIfUnreliable})`}
    </div>
  </figure>`;
}

// -----------------------------------------------------------------------
// Graphe de synthèse (refonte du 30 nov. 2026) : toutes les courbes lissées
// superposées, sans bandes ni points bruts (illisible à 7 courbes). Deux
// versions dans la page : une large (étiquettes « pastille » en bout de
// ligne, avec anti-collision verticale) et une compacte pour mobile, sans
// étiquettes (une légende HTML les remplace). Le CSS masque l'une ou
// l'autre selon la largeur d'écran.

const MOIS_COURTS = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];

const SYN_DESKTOP = { width: 820, height: 400, left: 46, right: 600, top: 18, bottom: 366, yLabelX: 38, yLabelDy: 4, tickLen: 5, tickTextY: 390, monthStep: 1, labels: true };
const SYN_MOBILE = { width: 400, height: 280, left: 44, right: 386, top: 14, bottom: 252, yLabelX: 36, yLabelDy: 4, tickLen: 5, tickTextY: 270, monthStep: 2, labels: false };
const SYN_LABEL_GAP = 24;     // px entre deux pastilles
const SYN_PILL_X = 618;
const SYN_DOT_R = 4.5;

function monthStarts(minT, maxT) {
  const d0 = new Date(minT);
  let y = d0.getUTCFullYear();
  let m = d0.getUTCMonth() + 1;
  if (m > 11) { m = 0; y += 1; }
  // premier 1er du mois strictement après minT
  const out = [];
  for (;;) {
    const t = Date.UTC(y, m, 1);
    if (t > maxT) break;
    if (t > minT) out.push({ t, m });
    m += 1;
    if (m > 11) { m = 0; y += 1; }
  }
  return out;
}

function renderSynthesisSvg(seriesList, asOf, cfg) {
  const allDates = seriesList.flatMap((s) => s.smoothed.map((p) => p.date));
  const minT = Math.min(...allDates.map(toTime));
  const maxT = toTime(asOf);
  const span = Math.max(maxT - minT, 1);

  const upperMax = Math.max(
    ...seriesList.flatMap((s) => [...s.smoothed.map((p) => p.mean), s.projection.mean])
  );
  const yMax = Math.ceil(upperMax / 10) * 10;

  const x = (iso) => cfg.left + ((toTime(iso) - minT) / span) * (cfg.right - cfg.left);
  const xt = (t) => cfg.left + ((t - minT) / span) * (cfg.right - cfg.left);
  const y = (v) => cfg.bottom - (Math.max(v, 0) / yMax) * (cfg.bottom - cfg.top);

  const yTicks = yMax <= 20 ? [0, 5, 10, 15, 20] : yMax <= 40 ? [0, 10, 20, 30, 40] : [0, 20, 40, 60, 80];
  const gridSvg = yTicks.filter((t) => t <= yMax + 0.01).map((t) => `
    <line x1="${cfg.left}" x2="${cfg.right}" y1="${y(t).toFixed(1)}" y2="${y(t).toFixed(1)}" class="grid-line" />
    <text x="${cfg.yLabelX}" y="${(y(t) + cfg.yLabelDy).toFixed(1)}" class="axis-label-lg" text-anchor="end">${t} %</text>
  `).join('');

  const months = monthStarts(minT, maxT).filter((_, i) => i % cfg.monthStep === 0);
  const ticksSvg = months.map(({ t, m }) => `
    <line x1="${xt(t).toFixed(1)}" x2="${xt(t).toFixed(1)}" y1="${cfg.bottom}" y2="${cfg.bottom + cfg.tickLen}" class="grid-line" />
    <text x="${xt(t).toFixed(1)}" y="${cfg.tickTextY}" class="axis-label-lg" text-anchor="middle">${MOIS_COURTS[m]}</text>
  `).join('');

  const entries = seriesList.map((s) => {
    const pts = s.smoothed.map((p) => `${x(p.date).toFixed(1)},${y(p.mean).toFixed(1)}`).join(' ');
    const last = s.smoothed[s.smoothed.length - 1];
    const lineMarkup = `
    <g class="synth-series" style="--light:${s.bloc.color_hex};--dark:${s.bloc.color_hex_dark}">
      <polyline points="${pts}" class="synth-line" />
      <line x1="${x(last.date).toFixed(1)}" y1="${y(last.mean).toFixed(1)}" x2="${x(s.projection.date).toFixed(1)}" y2="${y(s.projection.mean).toFixed(1)}" class="synth-line synth-line-proj" />
      <circle cx="${x(s.projection.date).toFixed(1)}" cy="${y(s.projection.mean).toFixed(1)}" r="${SYN_DOT_R}" class="synth-dot" />
    </g>`;
    return { bloc: s.bloc, value: s.projection.mean, dotY: y(s.projection.mean), lineMarkup };
  });

  let labelsSvg = '';
  if (cfg.labels) {
    const sorted = [...entries].sort((a, b) => a.dotY - b.dotY);
    sorted.forEach((e, i) => {
      e.labelY = i === 0 ? e.dotY : Math.max(e.dotY, sorted[i - 1].labelY + SYN_LABEL_GAP);
    });
    const maxY = cfg.height - 12;
    const overflow = sorted.length ? sorted[sorted.length - 1].labelY - maxY : 0;
    if (overflow > 0) sorted.forEach((e) => { e.labelY -= overflow; });
    labelsSvg = sorted.map((e) => {
      const txt = `${fmtPct(e.value)} %`;
      const w = 13 + 8 * txt.length;
      const leader = Math.abs(e.labelY - e.dotY) > 2.5
        ? `<line x1="${(cfg.right + 6).toFixed(1)}" x2="${(SYN_PILL_X - 2).toFixed(1)}" y1="${e.dotY.toFixed(1)}" y2="${e.labelY.toFixed(1)}" class="synth-leader" />`
        : '';
      return `
    <g class="synth-series" style="--light:${e.bloc.color_hex};--dark:${e.bloc.color_hex_dark}">
      ${leader}
      <rect x="${SYN_PILL_X}" y="${(e.labelY - 10).toFixed(1)}" width="${w}" height="20" rx="5" class="synth-pill" />
      <text x="${SYN_PILL_X + w / 2}" y="${(e.labelY + 4.5).toFixed(1)}" class="synth-pill-text" text-anchor="middle">${txt}</text>
      <text x="${SYN_PILL_X + w + 8}" y="${(e.labelY + 4.5).toFixed(1)}" class="synth-name">${e.bloc.label}</text>
    </g>`;
    }).join('');
  }

  return `
    <svg viewBox="0 0 ${cfg.width} ${cfg.height}" role="img" aria-label="Évolution des intentions de vote lissées par bloc, jusqu'au ${fmtDateShort(asOf)}">
      ${gridSvg}
      ${ticksSvg}
      ${entries.map((e) => e.lineMarkup).join('')}
      ${labelsSvg}
    </svg>`;
}

/**
 * @param {{bloc:object, smoothed:object[], projection:object}[]} seriesList - un élément par bloc, dans l'ordre d'affichage voulu
 * @param {string} asOf - date ISO de génération (bout droit du graphe)
 * @returns {string} deux SVG : version large (.only-desktop) et compacte (.only-mobile)
 */
export function renderSynthesisChart(seriesList, asOf) {
  return `
    <div class="chart-scroll only-desktop">${renderSynthesisSvg(seriesList, asOf, SYN_DESKTOP)}
    </div>
    <div class="chart-scroll only-mobile">${renderSynthesisSvg(seriesList, asOf, SYN_MOBILE)}
    </div>`;
}
