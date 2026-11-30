// CSS du site (refonte « bandeau bleu marine », 30 nov. 2026) : clair + sombre,
// navigation basse sur mobile. Repris à l'identique de la version mise en ligne
// le 30 nov. 2026 (déploiement dpl_HMbQamBESeEtNTuT97oYLrHxMR61).
export const PAGE_CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Public+Sans:wght@400;500;600;700;800&display=swap');

  :root{
    --page:        #f3f5f9;
    --surface:     #ffffff;
    --surface-2:   #eef2f8;
    --ink:         #0d1b2e;
    --ink-2:       #3d4a5c;
    --ink-muted:   #6b7686;
    --grid:        #e3e8ef;
    --border:      rgba(13,27,46,0.10);
    --navy:        #12305a;
    --navy-ink:    #ffffff;
    --accent:      #1f5fb4;
    --accent-soft: #e6eef9;
    --good:        #12804a;
    --bad:         #c0392b;
    --fr-blue:     #1c3f94;
    --fr-red:      #e1000f;
    --shadow:      0 1px 2px rgba(13,27,46,.06), 0 2px 8px rgba(13,27,46,.05);
  }
  @media (prefers-color-scheme: dark){
    :root:not([data-theme="light"]){
      color-scheme: dark;
      --page:        #0b1018;
      --surface:     #141b26;
      --surface-2:   #1b2431;
      --ink:         #f2f5f9;
      --ink-2:       #c2cad6;
      --ink-muted:   #8b96a6;
      --grid:        #263142;
      --border:      rgba(255,255,255,0.10);
      --navy:        #1c3a66;
      --navy-ink:    #ffffff;
      --accent:      #7fb0ee;
      --accent-soft: #17263a;
      --good:        #3fbf7f;
      --bad:         #f08072;
      --shadow:      none;
    }
  }
  :root[data-theme="dark"]{
    color-scheme: dark;
    --page:        #0b1018;
    --surface:     #141b26;
    --surface-2:   #1b2431;
    --ink:         #f2f5f9;
    --ink-2:       #c2cad6;
    --ink-muted:   #8b96a6;
    --grid:        #263142;
    --border:      rgba(255,255,255,0.10);
    --navy:        #1c3a66;
    --navy-ink:    #ffffff;
    --accent:      #7fb0ee;
    --accent-soft: #17263a;
    --good:        #3fbf7f;
    --bad:         #f08072;
    --shadow:      none;
  }

  *{ box-sizing:border-box; }
  html{ scroll-behavior:smooth; scroll-padding-top:72px; }
  html,body{ background:var(--page); }
  body{ margin:0; color:var(--ink); font-family:'Public Sans', system-ui, sans-serif; font-size:15px; line-height:1.55; font-variant-numeric:tabular-nums; }
  a{ color:var(--accent); }
  h1,h2,h3{ margin:0; text-wrap:balance; letter-spacing:-0.01em; }

  /* --- bandeau du haut --------------------------------------------------- */
  .site-header{ position:sticky; top:0; z-index:10; background:var(--surface); border-bottom:1px solid var(--border); box-shadow:var(--shadow); }
  .bar{ max-width:1180px; margin:0 auto; padding:10px 20px; display:flex; align-items:center; gap:18px; }
  .brand{ display:flex; align-items:center; gap:10px; font-weight:800; font-size:19px; color:var(--ink); text-decoration:none; white-space:nowrap; }
  .flag{ display:inline-flex; gap:3px; }
  .flag i{ display:block; width:7px; height:20px; transform:skewX(-14deg); border-radius:1px; }
  .flag i:first-child{ background:var(--fr-blue); }
  .flag i:last-child{ background:var(--fr-red); }
  .nav{ display:flex; gap:4px; overflow-x:auto; scrollbar-width:none; flex:1; }
  .nav::-webkit-scrollbar{ display:none; }
  .nav a{ color:var(--ink-2); text-decoration:none; font-weight:500; font-size:14px; padding:7px 12px; border-radius:8px; white-space:nowrap; }
  .nav a:hover{ background:var(--surface-2); color:var(--ink); }
  .nav a.active{ background:var(--navy); color:var(--navy-ink); }
  .updated{ display:flex; align-items:center; gap:8px; font-size:12px; color:var(--ink-2); line-height:1.3; white-space:nowrap; }
  .updated .dot{ width:8px; height:8px; border-radius:50%; background:var(--good); flex-shrink:0; }

  .wrap{ max-width:1180px; margin:0 auto; padding:26px 20px 90px; }

  /* --- titre + raccourcis ------------------------------------------------ */
  .hero{ padding-bottom:18px; margin-bottom:20px; border-bottom:1px solid var(--border); }
  .hero h1{ font-size:32px; font-weight:800; color:var(--navy); line-height:1.15; }
  @media (prefers-color-scheme: dark){ :root:not([data-theme="light"]) .hero h1{ color:var(--ink); } }
  :root[data-theme="dark"] .hero h1{ color:var(--ink); }
  .hero .subhead{ margin:8px 0 0; font-size:17px; color:var(--ink-2); max-width:80ch; }

  .shortcuts{ display:grid; grid-template-columns:repeat(4, minmax(0,1fr)); gap:14px; margin-bottom:24px; }
  .shortcut{ display:flex; align-items:center; gap:14px; padding:14px 16px; background:var(--surface); border:1px solid var(--border); border-radius:10px; text-decoration:none; color:var(--ink); box-shadow:var(--shadow); transition:border-color .15s; }
  .shortcut:hover{ border-color:var(--accent); }
  .shortcut svg{ width:34px; height:34px; flex-shrink:0; color:var(--navy); }
  @media (prefers-color-scheme: dark){ :root:not([data-theme="light"]) .shortcut svg{ color:var(--accent); } }
  :root[data-theme="dark"] .shortcut svg{ color:var(--accent); }
  .shortcut b{ display:block; font-size:15px; }
  .shortcut span{ display:block; font-size:12.5px; color:var(--ink-muted); line-height:1.35; }
  .shortcut .chev{ margin-left:auto; color:var(--ink-muted); font-size:18px; }

  /* --- panneaux ---------------------------------------------------------- */
  .grid-main{ display:grid; grid-template-columns:minmax(0,1.65fr) minmax(0,1fr); gap:20px; margin-bottom:20px; }
  .grid-2{ display:grid; grid-template-columns:minmax(0,1.3fr) minmax(0,1fr); gap:20px; margin-bottom:20px; }
  section{ margin:0 0 20px; }
  .panel{ background:var(--surface); border:1px solid var(--border); border-radius:10px; overflow:hidden; box-shadow:var(--shadow); margin:0; }
  .panel-head{ background:var(--navy); color:var(--navy-ink); padding:10px 16px; display:flex; align-items:baseline; justify-content:space-between; gap:12px; flex-wrap:wrap; }
  .panel-head h2{ font-size:17px; font-weight:700; }
  .panel-head .hint{ font-size:12px; opacity:.8; }
  .panel-body{ padding:16px; }
  .note{ color:var(--ink-muted); font-size:12.5px; margin:10px 0 0; }
  .note b{ color:var(--ink-2); }

  /* --- classement en barres --------------------------------------------- */
  .rank{ list-style:none; margin:0; padding:0; display:flex; flex-direction:column; gap:12px; }
  .rank li{ display:grid; grid-template-columns:118px minmax(0,1fr) 74px; align-items:center; gap:10px; }
  .rank .who{ font-weight:600; font-size:13.5px; line-height:1.2; }
  .rank .who small{ display:block; font-weight:400; color:var(--ink-muted); font-size:11px; }
  .rank .track{ position:relative; height:18px; background:var(--surface-2); border-radius:4px; }
  .rank .fill{ position:absolute; left:0; top:0; bottom:0; background:var(--c); border-radius:4px; }
  .rank .ci{ position:absolute; top:-3px; bottom:-3px; border-left:2px solid var(--ink); border-right:2px solid var(--ink); opacity:.35; }
  .rank .ci::after{ content:''; position:absolute; left:0; right:0; top:50%; border-top:2px solid var(--ink); }
  .rank .val{ text-align:right; font-weight:700; font-size:15px; line-height:1.1; }
  .rank .val small{ display:block; font-weight:400; font-size:11px; color:var(--ink-muted); }
  .bloc-c{ --c: var(--light); }
  @media (prefers-color-scheme: dark){ :root:not([data-theme="light"]) .bloc-c{ --c: var(--dark); } }
  :root[data-theme="dark"] .bloc-c{ --c: var(--dark); }

  /* --- à retenir --------------------------------------------------------- */
  .takeaways{ background:var(--accent-soft); border:1px solid var(--border); border-radius:10px; padding:18px 20px; }
  .takeaways h2{ font-size:19px; font-weight:800; display:flex; align-items:center; gap:10px; margin-bottom:12px; color:var(--navy); }
  @media (prefers-color-scheme: dark){ :root:not([data-theme="light"]) .takeaways h2{ color:var(--ink); } }
  :root[data-theme="dark"] .takeaways h2{ color:var(--ink); }
  .takeaways h2 .i{ width:24px; height:24px; border-radius:50%; background:var(--navy); color:#fff; font-size:14px; display:inline-flex; align-items:center; justify-content:center; font-weight:800; }
  .takeaways ul{ list-style:none; margin:0 0 16px; padding:0; display:flex; flex-direction:column; gap:10px; }
  .takeaways li{ display:flex; gap:10px; color:var(--ink-2); font-size:14px; }
  .takeaways li::before{ content:'✓'; flex-shrink:0; width:20px; height:20px; border-radius:50%; background:var(--navy); color:#fff; font-size:11px; font-weight:800; display:inline-flex; align-items:center; justify-content:center; margin-top:1px; }
  .takeaways li b{ color:var(--ink); }
  .btn{ display:inline-flex; align-items:center; gap:8px; background:var(--navy); color:#fff; text-decoration:none; font-weight:700; font-size:14px; padding:10px 18px; border-radius:8px; }
  .btn:hover{ filter:brightness(1.15); }

  /* --- tableaux ---------------------------------------------------------- */
  table{ width:100%; border-collapse:collapse; font-size:13.5px; }
  .table-scroll{ overflow-x:auto; }
  th,td{ text-align:left; padding:9px 10px; border-bottom:1px solid var(--grid); white-space:nowrap; }
  th{ font-size:11px; letter-spacing:.04em; text-transform:uppercase; color:var(--ink-muted); font-weight:600; }
  td.num, th.num{ text-align:right; }
  td.fig{ color:var(--ink-2); font-size:12.5px; }
  .fig-inline{ display:block; color:var(--ink-muted); font-size:11px; }
  .swatch{ display:inline-block; width:10px; height:10px; border-radius:3px; background:var(--c); margin-right:7px; vertical-align:0; }
  .delta{ font-weight:600; font-size:13px; }
  .delta.up{ color:var(--good); }
  .delta.down{ color:var(--bad); }
  .delta.flat{ color:var(--ink-muted); }
  tr.log-row td{ white-space:normal; min-width:90px; }
  tr.log-row td:first-child{ white-space:nowrap; font-weight:600; }
  .tag{ display:inline-block; font-size:10.5px; padding:1px 6px; border-radius:4px; background:var(--surface-2); color:var(--ink-muted); margin-left:4px; }
  .sum-note{ margin-top:10px; font-size:12.5px; color:var(--ink-muted); }
  .sum-note strong{ color:var(--ink-2); }

  details.more{ border-top:1px solid var(--grid); }
  details.more summary{ cursor:pointer; padding:12px 16px; font-weight:600; font-size:14px; color:var(--accent); list-style:none; }
  details.more summary::-webkit-details-marker{ display:none; }
  details.more summary::before{ content:'▸ '; }
  details.more[open] summary::before{ content:'▾ '; }

  /* --- méthodologie ------------------------------------------------------ */
  .method-grid{ display:grid; grid-template-columns:minmax(0,1fr) minmax(0,1.4fr); gap:24px; }
  .method-grid h3{ font-size:15px; font-weight:700; margin-bottom:10px; }
  .card p{ margin:0 0 10px; color:var(--ink-2); font-size:13.8px; }
  .card p b{ color:var(--ink); }
  .read-list{ display:flex; flex-direction:column; gap:12px; }
  .read-item{ display:flex; gap:12px; }
  .read-num{ font-size:12px; font-weight:700; color:var(--accent); background:var(--accent-soft); border-radius:6px; width:24px; height:24px; display:flex; align-items:center; justify-content:center; flex-shrink:0; }
  .read-item p{ margin:0; color:var(--ink-2); font-size:13.8px; }
  .read-item p b{ color:var(--ink); }

  footer{ margin-top:28px; padding-top:14px; border-top:1px solid var(--grid); font-size:12.5px; color:var(--ink-muted); }
  footer p{ margin:0 0 8px; max-width:100ch; }
  footer code{ background:var(--surface-2); padding:1px 5px; border-radius:3px; font-size:11.5px; }
  .sources{ columns:2; column-gap:28px; font-size:12px; padding-left:18px; }
  .sources a{ color:var(--ink-2); }
  .sources li{ margin-bottom:3px; break-inside:avoid; }

  /* --- petits multiples : graphiques par bloc --------------------------- */
  .charts-grid{ display:grid; grid-template-columns:repeat(auto-fill, minmax(300px,1fr)); gap:16px; }
  .bloc-chart{ background:var(--surface); border:1px solid var(--border); border-radius:10px; padding:14px 14px 10px; margin:0; }
  .bloc-chart{ --c: var(--light); }
  @media (prefers-color-scheme: dark){ :root:not([data-theme="light"]) .bloc-chart{ --c: var(--dark); } }
  :root[data-theme="dark"] .bloc-chart{ --c: var(--dark); }
  .bloc-chart figcaption{ margin-bottom:4px; font-size:14px; }
  .bloc-chart figcaption strong{ color:var(--ink); }
  .bloc-chart figcaption .fig{ display:block; color:var(--ink-muted); font-size:11.5px; margin-top:1px; }
  .bloc-chart svg{ width:100%; height:auto; display:block; margin-top:6px; }
  .grid-line{ stroke:var(--grid); stroke-width:1; }
  .axis-label{ font-family:'Public Sans', system-ui, sans-serif; font-size:9px; fill:var(--ink-muted); }
  .point-label{ font-family:'Public Sans', system-ui, sans-serif; font-size:10px; font-weight:700; fill:var(--ink); }
  .band{ fill:var(--c); fill-opacity:0.16; stroke:none; }
  .band-proj{ fill-opacity:0.09; }
  .mean-line{ fill:none; stroke:var(--c); stroke-width:2; stroke-linecap:round; stroke-linejoin:round; }
  .mean-line-proj{ stroke-dasharray:3 3; }
  .raw-dot{ fill:var(--c); stroke:var(--surface); stroke-width:1; }
  .proj-dot{ fill:var(--surface); stroke:var(--c); stroke-width:1.6; }
  .raw-range{ stroke:var(--ink-muted); stroke-width:1.3; opacity:0.55; }
  .q-note{ margin-top:6px; font-size:11px; color:var(--ink-muted); }

  /* --- graphe d'évolution : toutes les courbes superposées -------------- */
  .chart-scroll{ overflow-x:auto; }
  .chart-scroll svg{ width:100%; height:auto; display:block; }
  .axis-label-lg{ font-family:'Public Sans', system-ui, sans-serif; font-size:12px; fill:var(--ink-muted); }
  .synth-series{ --c: var(--light); }
  @media (prefers-color-scheme: dark){ :root:not([data-theme="light"]) .synth-series{ --c: var(--dark); } }
  :root[data-theme="dark"] .synth-series{ --c: var(--dark); }
  .synth-line{ fill:none; stroke:var(--c); stroke-width:2.8; stroke-linecap:round; stroke-linejoin:round; }
  .synth-line-proj{ stroke-dasharray:4 4; }
  .synth-dot{ fill:var(--c); stroke:var(--surface); stroke-width:2; }
  .synth-leader{ stroke:var(--c); stroke-width:1; opacity:0.5; }
  .synth-pill{ fill:var(--c); fill-opacity:0.16; stroke:var(--c); stroke-opacity:0.35; }
  .synth-pill-text{ font-family:'Public Sans', system-ui, sans-serif; font-size:13px; font-weight:800; fill:var(--c); }
  .synth-name{ font-family:'Public Sans', system-ui, sans-serif; font-size:12.5px; font-weight:500; fill:var(--ink-2); }
  .legend{ display:flex; flex-wrap:wrap; gap:6px 16px; margin-top:10px; font-size:12.5px; color:var(--ink-2); }
  .legend span{ display:inline-flex; align-items:center; gap:6px; }
  .legend .line{ display:inline-block; width:18px; border-top:2.6px solid var(--ink-2); }
  .legend .line.dash{ border-top-style:dashed; }

  .only-mobile{ display:none !important; }
  .legend .swatch{ margin-right:0; }
  .legend b{ font-weight:700; color:var(--ink); }
  tr.log-row td b{ color:var(--ink); font-weight:600; }

  /* --- navigation basse (mobile) ---------------------------------------- */
  .bottom-nav{ display:none; }

  @media (max-width:980px){
    .grid-main, .grid-2, .method-grid{ grid-template-columns:minmax(0,1fr); }
    .shortcuts{ grid-template-columns:repeat(2, minmax(0,1fr)); }
    .updated{ display:none; }
  }
  @media (max-width:640px){
    .bar{ padding:10px 16px; }
    .nav{ display:none; }
    .wrap{ padding:18px 16px 96px; }
    .hero h1{ font-size:25px; }
    .hero .subhead{ font-size:15px; }
    .shortcuts{ gap:10px; margin-bottom:18px; }
    .shortcut{ gap:10px; padding:10px 12px; }
    .shortcut b{ font-size:14px; }
    .shortcut span, .shortcut .chev{ display:none; }
    .shortcut svg{ width:22px; height:22px; }
    .panel-head .hint{ display:none; }
    .only-desktop{ display:none !important; }
    .only-mobile{ display:flex !important; }
    div.only-mobile{ display:block !important; }
    .legend.only-mobile{ display:flex !important; }
    .rank li{ grid-template-columns:92px minmax(0,1fr) 62px; }
    .sources{ columns:1; }
    th,td{ font-size:12.5px; padding:8px 7px; }
    .bottom-nav{ display:flex; position:fixed; left:0; right:0; bottom:0; z-index:10; background:var(--surface); border-top:1px solid var(--border); padding:6px 4px calc(6px + env(safe-area-inset-bottom)); }
    .bottom-nav a{ flex:1; display:flex; flex-direction:column; align-items:center; gap:2px; text-decoration:none; color:var(--ink-2); font-size:11px; font-weight:600; }
    .bottom-nav svg{ width:22px; height:22px; color:var(--navy); }
    @media (prefers-color-scheme: dark){ :root:not([data-theme="light"]) .bottom-nav svg{ color:var(--accent); } }
  }
`;
