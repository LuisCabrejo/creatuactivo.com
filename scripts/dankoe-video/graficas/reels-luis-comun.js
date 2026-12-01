// Reels con Luis a cámara (1 dic 2026: «Las que siguen» y «El dueño de negocio»). El formato del
// día 86: la gráfica vive en la franja de abajo (sobre el saco negro, y = 1205…1715) y los
// subtítulos suben a 0.60. Usa comun.js y dia86-comun.js; aquí solo los íconos que faltan y dos piezas.
const ICONOS_R = {
  caja: '<path d="M3 7.5l9-4 9 4-9 4z"/><path d="M3 7.5v9l9 4 9-4v-9"/><path d="M12 11.5v9"/>',
  casa: '<path d="M3 11l9-7 9 7"/><path d="M5 9.5V20h14V9.5"/><path d="M10 20v-5h4v5"/>',
  fabrica: '<path d="M3 20V10l5 3V10l5 3V10l5 3V4h3v16z"/><path d="M3 20h18"/>',
  nomina: '<rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.6"/><path d="M6.5 9v6M17.5 9v6"/>',
  recibo: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/>',
  escudo: '<path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z"/><path d="M9 12l2 2 4-4"/>',
  camion: '<rect x="2" y="7" width="12" height="9" rx="1"/><path d="M14 10h4l3 3v3h-7"/><circle cx="6" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',
  chat: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9.5h8M8 12.5h5"/>',
};
function montarR(svg) {
  montar86(svg);
  const defs = svg.querySelector('defs');
  defs.innerHTML += Object.entries(ICONOS_R).map(([k, v]) => `<symbol id="i-${k}" viewBox="0 0 24 24">${v}</symbol>`).join('')
    + `<symbol id="fig" viewBox="0 0 24 24">${FIG}</symbol>`;
}
/** Una figura humana rellena (una persona), centrada en (0,0), con su rótulo debajo. */
function figura(par, tam, rotulo, color = TIT) {
  const g = el('g', {}, par);
  const f = el('use', { href: '#fig', x: -tam / 2, y: -tam / 2, width: tam, height: tam, fill: color }, g);
  const r = rotulo ? txt(rotulo, { class: 'mono', 'text-anchor': 'middle', y: tam / 2 + 38, style: 'font-size:21px;letter-spacing:3px' }, g) : null;
  return { g, f, r };
}
/** Una ficha de vidrio con texto, centrada en (0,0). */
function ficha(par, texto, w, h, clase = 'fila', tam = 40) {
  const g = el('g', {}, par);
  const card = el('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 22, fill: '#15171C', stroke: 'rgba(255,255,255,0.1)', 'stroke-width': 2 }, g);
  const t = txt(texto, { class: clase, 'text-anchor': 'middle', y: tam * 0.36, style: `font-size:${tam}px` }, g);
  return { g, card, t };
}
const mezcla = (a, b, u) => '#' + [0, 1, 2].map(i => Math.round(lerp(parseInt(a.substr(1 + 2 * i, 2), 16), parseInt(b.substr(1 + 2 * i, 2), 16), u)).toString(16).padStart(2, '0')).join('');
const aparece = (t, t0, d = 0.35) => cl((t - t0) / d);
