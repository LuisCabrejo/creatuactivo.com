// Día 86 · piezas propias del formato nuevo: la gráfica vive en la FRANJA DE ABAJO (sobre el saco
// negro, y = 1205…1715) y la cara sigue a la vista arriba. Los subtítulos suben a y = 0.60 (pildora
// --sub-y 0.60) para no chocar. Sin el fondo de pantalla completa de montarDefs: solo el panel.
const PANEL_Y0 = 1205, PANEL_Y1 = 1715;
const ICONOS86 = {
  guia: '<circle cx="12" cy="12" r="9"/><path d="M15.6 8.4l-2.1 5.1-5.1 2.1 2.1-5.1z"/>',
  tecno: '<rect x="7" y="7" width="10" height="10" rx="1.5"/><path d="M10 3.5v3.5M14 3.5v3.5M10 17v3.5M14 17v3.5M3.5 10H7M3.5 14H7M17 10h3.5M17 14h3.5"/>',
  alianza: '<circle cx="9" cy="12" r="5.5"/><circle cx="15" cy="12" r="5.5"/>',
  ondas: '<circle cx="12" cy="12" r="2.6"/><path d="M7.6 8.2a6 6 0 0 0 0 7.6M16.4 8.2a6 6 0 0 1 0 7.6M4.6 5.6a10 10 0 0 0 0 12.8M19.4 5.6a10 10 0 0 1 0 12.8"/>',
};
function montar86(svg) {
  const defs = el('defs', {}, svg);
  defs.innerHTML = `
  <linearGradient id="panel" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#0F1115" stop-opacity="0"/><stop offset=".13" stop-color="#0F1115" stop-opacity=".9"/>
    <stop offset=".87" stop-color="#0F1115" stop-opacity=".9"/><stop offset="1" stop-color="#0F1115" stop-opacity="0"/></linearGradient>
  <filter id="brillo" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="10" result="b"/><feFlood flood-color="#C5A059" flood-opacity=".75"/><feComposite in2="b" operator="in"/><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter>
  <filter id="brilloCian" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="9" result="b"/><feFlood flood-color="#22D3EE" flood-opacity=".7"/><feComposite in2="b" operator="in"/><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter>
  ${Object.entries({ ...ICONOS, ...ICONOS86 }).map(([k, v]) => `<symbol id="i-${k}" viewBox="0 0 24 24">${v}</symbol>`).join('')}`;
  el('rect', { x: 0, y: PANEL_Y0 - 40, width: 1080, height: PANEL_Y1 - PANEL_Y0 + 80, fill: 'url(#panel)' }, svg);
}
