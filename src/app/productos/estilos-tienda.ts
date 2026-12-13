/**
 * Copyright © 2026 CreaTuActivo.com
 * Todos los derechos reservados.
 *
 * Los estilos de la vitrina crema del catálogo (17 oct 2026). Salieron de page.tsx
 * el 3 dic 2026 para que las páginas de producto (PaginaProducto.tsx, un componente
 * de servidor) usen la misma vitrina: page.tsx es 'use client', y una constante
 * importada de un módulo de cliente llega al servidor como referencia, no como texto.
 */

// Paleta de la tienda en variables (--t-*): la marca madre es carbón y oro; la
// vitrina es cálida y clara para que las cajas —casi todas oscuras— se vean.
export const ESTILOS = `
.tienda {
  --t-fondo: #F7F2EA;
  --t-superficie: #FFFDF9;
  --t-vitrina: #EFE6D8;
  --t-tinta: #2B211A;
  --t-tinta-2: #6B5A4C;
  --t-tinta-3: #8A7A6C;
  --t-linea: #E6DCCD;
  --t-oro: #C5A059;
  --t-oro-texto: #7A5C24;
  --t-accion: #2B211A;
  --t-accion-texto: #F7F2EA;
  --t-marco: #0F1115;
  --t-radio: 14px;
  background: var(--t-fondo);
  color: var(--t-tinta);
  min-height: 100vh;
  font-family: var(--font-sans);
}
.tienda h1, .tienda h2, .tienda h3 { color: var(--t-tinta); }
.tienda-ancho { max-width: 72rem; margin: 0 auto; padding: 0 16px; }
@media (min-width: 768px) { .tienda-ancho { padding: 0 24px; } }

.tienda-cabecera { padding: 28px 0 20px; }
.tienda-ceja { font-size: 12px; letter-spacing: .08em; text-transform: uppercase; color: var(--t-oro-texto); font-weight: 600; margin: 0 0 6px; }
.tienda-titulo { font-variant-numeric: lining-nums; font-family: var(--font-serif); font-size: 30px; line-height: 1.15; font-weight: 700; margin: 0 0 8px; color: var(--t-tinta); }
@media (min-width: 768px) { .tienda-titulo { font-size: 42px; } .tienda-cabecera { padding: 44px 0 28px; } }
.tienda-bajada { font-size: 15px; line-height: 1.5; color: var(--t-tinta-2); margin: 0 0 18px; max-width: 34em; }
.tienda-socio { display: flex; align-items: center; gap: 12px; background: var(--t-superficie); border: 1px solid var(--t-linea); border-radius: var(--t-radio); padding: 10px 14px; max-width: 26rem; }
.tienda-socio-foto { width: 44px; height: 44px; border-radius: 999px; overflow: hidden; background: var(--t-vitrina); color: var(--t-oro-texto); display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
.tienda-socio-foto img { width: 44px; height: 44px; object-fit: cover; }
.tienda-socio-nombre { margin: 0; font-weight: 600; font-size: 15px; }
.tienda-socio-rol { margin: 2px 0 0; font-size: 12.5px; color: var(--t-tinta-3); }

.tienda-lineas { position: sticky; top: 4rem; z-index: 40; background: rgba(247,242,234,.96); border-bottom: 1px solid var(--t-linea); backdrop-filter: saturate(1.2) blur(8px); }
@media (min-width: 768px) { .tienda-lineas { top: 5rem; } }
.tienda-lineas-fila { display: flex; gap: 8px; overflow-x: auto; padding-top: 10px; padding-bottom: 10px; scrollbar-width: none; }
.tienda-lineas-fila::-webkit-scrollbar { display: none; }
.tienda-chip { flex-shrink: 0; border: 1px solid var(--t-linea); background: var(--t-superficie); color: var(--t-tinta-2); border-radius: 999px; padding: 8px 14px; font-size: 14px; font-weight: 500; min-height: 40px; }
.tienda-chip.activa { background: var(--t-accion); border-color: var(--t-accion); color: var(--t-accion-texto); }

.tienda-vitrina { padding-top: 8px; padding-bottom: 48px; }
.tienda-seccion { padding-top: 20px; scroll-margin-top: 8.5rem; }
@media (min-width: 768px) { .tienda-seccion { scroll-margin-top: 9.5rem; } }
.tienda-seccion-cabeza { display: flex; align-items: baseline; justify-content: space-between; margin: 0 0 12px; }
.tienda-seccion-cabeza h2 { font-family: var(--font-serif); font-size: 22px; margin: 0; color: var(--t-tinta); }
.tienda-seccion-cabeza span { font-size: 13px; color: var(--t-tinta-3); }

.tienda-grilla { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
@media (min-width: 768px) { .tienda-grilla { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 18px; } }
@media (min-width: 1100px) { .tienda-grilla { grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 22px; } }

.tienda-tarjeta { background: var(--t-superficie); border: 1px solid var(--t-linea); border-radius: var(--t-radio); padding: 8px; display: flex; flex-direction: column; gap: 8px; }
.tienda-foto { position: relative; display: block; width: 100%; aspect-ratio: 1 / 1; background: var(--t-vitrina); border-radius: 8px; overflow: hidden; }
.tienda-foto img { object-fit: contain; padding: 14%; filter: drop-shadow(0 8px 10px rgba(30,26,23,.18)); transition: transform .3s ease; }
@media (hover: hover) { .tienda-tarjeta:hover .tienda-foto img { transform: scale(1.04); } }
.tienda-sello { position: absolute; top: 8px; left: 8px; z-index: 1; background: var(--t-oro); color: var(--t-tinta); font-size: 11px; font-weight: 600; padding: 3px 8px; border-radius: 999px; }
.tienda-tarjeta-texto { padding: 0 4px; display: flex; flex-direction: column; gap: 2px; flex: 1; }
.tienda-nombre { text-decoration: none; font-variant-numeric: lining-nums; text-align: left; font-family: var(--font-serif); font-weight: 700; font-size: 15.5px; line-height: 1.25; color: var(--t-tinta); display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; background: none; padding: 0; }
.tienda-presentacion { font-size: 12.5px; color: var(--t-tinta-2); margin: 0; }
.tienda-precio { font-size: 16px; font-weight: 700; margin: 4px 0 0; font-variant-numeric: tabular-nums; color: var(--t-tinta); }
.tienda-precio-chico { font-size: 14px; font-weight: 600; margin: 2px 0 0; font-variant-numeric: tabular-nums; }

.tienda-boton { display: inline-flex; align-items: center; justify-content: center; gap: 8px; background: var(--t-accion); color: var(--t-accion-texto); border-radius: 999px; min-height: 44px; padding: 0 18px; font-weight: 600; font-size: 15px; border: 0; transition: opacity .2s ease, transform .1s ease; }
.tienda-boton:active { transform: scale(.98); }
.tienda-boton:hover { opacity: .92; }
.tienda-agregar { width: 100%; font-size: 14px; }
.tienda-agregar.grande { font-size: 16px; min-height: 52px; }
.tienda-agotado, .tienda-agotado:hover { background: var(--t-vitrina); color: var(--t-tinta); opacity: .7; cursor: not-allowed; }
.tienda-agotado:active { transform: none; }
.tienda-sello.agotado { background: var(--t-tinta); color: var(--t-fondo); }
.tienda-boton-sec { display: inline-flex; align-items: center; justify-content: center; gap: 8px; border: 1.5px solid var(--t-tinta); color: var(--t-tinta); background: transparent; border-radius: 999px; min-height: 44px; padding: 0 16px; font-weight: 600; font-size: 14px; }
.tienda-enlace { display: inline-flex; align-items: center; gap: 4px; color: var(--t-oro-texto); font-weight: 600; font-size: 14px; background: none; border: 0; padding: 8px 0; text-decoration: underline; text-underline-offset: 3px; }

.tienda-cantidad { display: flex; align-items: center; justify-content: space-between; border: 1.5px solid var(--t-accion); border-radius: 999px; min-height: 44px; overflow: hidden; }
.tienda-cantidad button { width: 44px; height: 44px; display: flex; align-items: center; justify-content: center; color: var(--t-tinta); background: none; }
.tienda-cantidad button:disabled { opacity: .3; cursor: not-allowed; }
.tienda-cantidad span { font-weight: 700; font-variant-numeric: tabular-nums; }
.tienda-cantidad.grande { min-height: 52px; min-width: 160px; }
.tienda-cantidad.grande button { height: 52px; width: 52px; }

.tienda-ayuda { margin-top: 32px; background: var(--t-superficie); border: 1px solid var(--t-linea); border-radius: var(--t-radio); padding: 18px; display: flex; flex-direction: column; gap: 12px; }
@media (min-width: 768px) { .tienda-ayuda { flex-direction: row; align-items: center; justify-content: space-between; } }
.tienda-ayuda-titulo { margin: 0; font-weight: 700; font-size: 16px; }
.tienda-ayuda-texto { margin: 4px 0 0; font-size: 14px; color: var(--t-tinta-2); }

.tienda-pasos, .tienda-historia, .tienda-preguntas { margin-top: 40px; }
.tienda-pasos h2, .tienda-historia h2, .tienda-preguntas h2 { font-family: var(--font-serif); font-size: 22px; margin: 0 0 14px; }
.tienda-pasos ol { list-style: none; margin: 0; padding: 0; display: grid; gap: 12px; }
@media (min-width: 768px) { .tienda-pasos ol { grid-template-columns: repeat(3, 1fr); } }
.tienda-pasos li { display: flex; gap: 12px; background: var(--t-superficie); border: 1px solid var(--t-linea); border-radius: var(--t-radio); padding: 14px; }
.tienda-pasos li > span { width: 28px; height: 28px; border-radius: 999px; background: var(--t-vitrina); color: var(--t-oro-texto); font-weight: 700; display: flex; align-items: center; justify-content: center; flex-shrink: 0; font-size: 14px; }
.tienda-pasos strong { font-size: 15px; }
.tienda-pasos p { margin: 4px 0 0; font-size: 14px; color: var(--t-tinta-2); line-height: 1.45; }
.tienda-historia p { font-size: 15px; line-height: 1.6; color: var(--t-tinta-2); max-width: 44em; margin: 0; }
.tienda-historia-pie svg { flex-shrink: 0; width: 18px; height: 18px; color: var(--t-oro-texto); }
.tienda-historia-pie { display: flex; align-items: center; gap: 8px; margin-top: 12px !important; font-size: 14px !important; color: var(--t-tinta-3) !important; }
.tienda-preguntas details { background: var(--t-superficie); border: 1px solid var(--t-linea); border-radius: var(--t-radio); margin-bottom: 8px; }
.tienda-preguntas summary { cursor: pointer; padding: 14px 16px; font-weight: 600; font-size: 15px; list-style: none; display: flex; justify-content: space-between; gap: 12px; }
.tienda-preguntas summary::after { content: '+'; color: var(--t-oro-texto); font-weight: 700; }
.tienda-preguntas details[open] summary::after { content: '–'; }
.tienda-preguntas details p { margin: 0; padding: 0 16px 16px; font-size: 14.5px; line-height: 1.55; color: var(--t-tinta-2); }
.tienda-puente { background: var(--t-marco); color: #E5E5E5; padding: 40px 0 140px; border-top: 1px solid rgba(197,160,89,.2); }
.tienda-puente-titulo { font-family: var(--font-serif); font-size: 22px; font-weight: 700; margin: 0 0 8px; color: #FFFFFF; }
.tienda-puente p { font-size: 14.5px; line-height: 1.55; color: #A9A49C; max-width: 40em; }
.tienda-puente .tienda-enlace { color: var(--t-oro); }
.tienda-oscuro { background: var(--t-marco) !important; border-color: rgba(197,160,89,.25) !important; color: #E5E5E5; }
.tienda-oscuro .tienda-ayuda-texto { color: #A9A49C; }
.tienda-boton-oro { display: inline-flex; align-items: center; justify-content: center; gap: 8px; border: 1.5px solid var(--t-oro); color: var(--t-oro); background: rgba(197,160,89,.08); border-radius: 999px; min-height: 44px; padding: 0 18px; font-weight: 600; font-size: 14px; }
.tienda-ficha-entrega { display: flex; gap: 8px; align-items: flex-start; font-size: 13.5px !important; line-height: 1.45; color: var(--t-tinta-2); background: var(--t-superficie); border: 1px solid var(--t-linea); border-radius: 10px; padding: 10px 12px; margin: 12px 0 0; }
.tienda-ficha-entrega svg { flex-shrink: 0; margin-top: 2px; color: var(--t-oro-texto); }

.tienda-puente-botones { display: flex; flex-wrap: wrap; gap: 4px 20px; }

.tienda-barra { position: fixed; left: 0; right: 0; bottom: var(--alto-aviso-cookies, 0px); z-index: 45; background: var(--t-superficie); border-top: 1px solid var(--t-linea); box-shadow: 0 -8px 24px rgba(30,26,23,.08); padding-bottom: env(safe-area-inset-bottom, 0px); animation: tienda-sube .25s ease; }
.tienda-barra-fila { display: flex; align-items: center; justify-content: space-between; gap: 12px; min-height: 72px; }
.tienda-barra-cuenta { margin: 0; font-size: 13px; color: var(--t-tinta-3); }
.tienda-barra-total { margin: 0; font-size: 18px; font-weight: 700; font-variant-numeric: tabular-nums; }
@keyframes tienda-sube { from { transform: translateY(100%); } to { transform: none; } }

.tienda-velo { position: fixed; inset: 0; z-index: 90; background: rgba(20,17,15,.45); display: flex; align-items: flex-end; justify-content: center; animation: tienda-aparece .2s ease; }
@media (min-width: 768px) { .tienda-velo { align-items: center; padding: 24px; } }
@keyframes tienda-aparece { from { opacity: 0; } to { opacity: 1; } }
.tienda-hoja { background: var(--t-fondo); color: var(--t-tinta); width: 100%; max-height: 92dvh; border-radius: 18px 18px 0 0; display: flex; flex-direction: column; overflow: hidden; animation: tienda-sube .28s cubic-bezier(.2,.8,.2,1); }
@media (min-width: 768px) { .tienda-hoja { max-width: 760px; border-radius: 18px; max-height: 88vh; } }
.tienda-hoja-cabeza { position: relative; display: flex; align-items: center; justify-content: space-between; padding: 14px 12px 10px 18px; border-bottom: 1px solid var(--t-linea); background: var(--t-superficie); }
.tienda-hoja-cabeza p { margin: 0; font-weight: 700; font-size: 16px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; padding-right: 8px; }
.tienda-hoja-cabeza button { width: 44px; height: 44px; display: flex; align-items: center; justify-content: center; border-radius: 999px; color: var(--t-tinta); background: var(--t-fondo); flex-shrink: 0; }
.tienda-hoja-asa { position: absolute; top: 5px; left: 50%; transform: translateX(-50%); width: 40px; height: 4px; border-radius: 4px; background: var(--t-linea); }
@media (min-width: 768px) { .tienda-hoja-asa { display: none; } }
.tienda-hoja-cuerpo { overflow-y: auto; padding: 16px 18px; flex: 1; overscroll-behavior: contain; }
.tienda-hoja-pie { border-top: 1px solid var(--t-linea); background: var(--t-superficie); padding: 12px 18px calc(12px + env(safe-area-inset-bottom, 0px)); display: flex; flex-direction: column; align-items: stretch; gap: 6px; }
.tienda-hoja-pie .tienda-cantidad.grande { align-self: stretch; }
.tienda-hoja-pie-nota { margin: 0; text-align: center; font-size: 13px; color: var(--t-tinta-3); }
.tienda-hoja-pie .tienda-enlace { align-self: center; }

.tienda-ficha { display: grid; gap: 16px; }
@media (min-width: 768px) { .tienda-ficha { grid-template-columns: 300px 1fr; gap: 24px; } }
.tienda-ficha-foto { position: relative; aspect-ratio: 1 / 1; background: var(--t-vitrina); border-radius: var(--t-radio); overflow: hidden; }
.tienda-ficha-foto img { object-fit: contain; padding: 10%; filter: drop-shadow(0 10px 14px rgba(30,26,23,.2)); }
@media (max-width: 767px) { .tienda-ficha-foto { aspect-ratio: 4 / 3; } }
.tienda-ficha-lema { font-family: var(--font-serif); font-style: italic; font-size: 17px; line-height: 1.35; margin: 0 0 8px; color: var(--t-tinta-2); }
.tienda-ficha-datos .tienda-ficha-precio { color: var(--t-tinta); font-size: 26px; font-weight: 700; margin: 0; font-variant-numeric: tabular-nums; }
.tienda-ficha-desc { font-size: 15px; line-height: 1.55; margin: 12px 0 0; }
.tienda-ficha-datos h3 { font-size: 13px; letter-spacing: .06em; text-transform: uppercase; color: var(--t-oro-texto); margin: 20px 0 6px; font-weight: 700; }
.tienda-ficha-datos p, .tienda-ficha-datos li { font-size: 14.5px; line-height: 1.55; color: var(--t-tinta-2); }
.tienda-ficha-datos ul { margin: 0; padding-left: 18px; list-style: disc; }
.tienda-ficha-datos li::marker { color: var(--t-oro); }
.tienda-ficha-datos ul.tienda-ficha-beneficios { list-style: none; padding-left: 0; margin: 12px 0 0; display: grid; gap: 6px; }
.tienda-ficha-beneficios li { display: flex; gap: 8px; align-items: flex-start; color: var(--t-tinta); }
.tienda-ficha-beneficios svg { flex: none; margin-top: 3px; color: var(--t-oro); }
.tienda-ficha-mas { margin-top: 18px; border-top: 1px solid var(--t-linea); padding-top: 10px; }
.tienda-ficha-mas summary { cursor: pointer; font-weight: 600; font-size: 14.5px; color: var(--t-tinta); padding: 6px 0; }
.tienda-ficha-mas p { margin: 6px 0 0; }
.tienda-ficha-descargo { margin: 18px 0 0 !important; font-size: 12px !important; line-height: 1.45; color: var(--t-tinta-2); }
.tienda-descargas { display: flex; flex-wrap: wrap; gap: 8px; }
.tienda-compartir { min-height: 40px; margin: 10px 0 2px; }
.tienda-combina { display: grid; gap: 8px; }
.tienda-combina-item { display: grid; grid-template-columns: 56px 1fr auto; align-items: center; gap: 12px; background: var(--t-superficie); border: 1px solid var(--t-linea); border-radius: 10px; padding: 8px; }
.tienda-combina-foto { position: relative; width: 56px; height: 56px; background: var(--t-vitrina); border-radius: 8px; overflow: hidden; }
.tienda-combina-foto img { object-fit: contain; padding: 8px; }
.tienda-mas { width: 40px; height: 40px; border-radius: 999px; background: var(--t-accion); color: var(--t-accion-texto); display: flex; align-items: center; justify-content: center; }
.tienda-ya { font-size: 13px; font-weight: 600; color: var(--t-oro-texto); padding: 0 6px; }

.tienda-vacio { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 40px 18px; color: var(--t-tinta-3); }
.tienda-pedido-lista { list-style: none; margin: 0; padding: 0; display: grid; gap: 10px; }
.tienda-pedido-lista li { display: grid; grid-template-columns: 64px 1fr; gap: 10px 12px; background: var(--t-superficie); border: 1px solid var(--t-linea); border-radius: var(--t-radio); padding: 10px; }
.tienda-pedido-lista li .tienda-cantidad { grid-column: 2; max-width: 150px; }
.tienda-pedido-foto { position: relative; width: 64px; height: 64px; background: var(--t-vitrina); border-radius: 8px; overflow: hidden; grid-row: span 2; }
.tienda-pedido-foto img { object-fit: contain; padding: 8px; }
.tienda-pedido-nombre { margin: 0; font-weight: 600; font-size: 14.5px; }
.tienda-pedido-suma { margin-top: 16px; display: grid; gap: 8px; font-size: 14.5px; }
.tienda-pedido-suma > div { display: flex; justify-content: space-between; gap: 12px; color: var(--t-tinta-2); }
.tienda-pedido-suma > div span:last-child { text-align: right; font-variant-numeric: tabular-nums; }
.tienda-pedido-suma .total { border-top: 1px solid var(--t-linea); padding-top: 10px; color: var(--t-tinta); font-weight: 700; font-size: 17px; }
.tienda-pedido-sigue svg { flex-shrink: 0; width: 20px; height: 20px; margin-top: 1px; }
.tienda-pedido-sigue { margin-top: 16px; display: flex; gap: 12px; align-items: flex-start; background: var(--t-vitrina); border-radius: var(--t-radio); padding: 14px; color: var(--t-oro-texto); }
.tienda-pedido-sigue p { margin: 0; font-size: 14px; line-height: 1.5; color: var(--t-tinta-2); }
.tienda-pedido-sigue strong { color: var(--t-tinta); }
.tienda-enviar { width: 100%; min-height: 52px; font-size: 16px; }
.tienda-enviado { display: grid; gap: 8px; }
.tienda-enviado p { margin: 0; font-size: 14.5px; line-height: 1.45; background: #FFF6E0; border: 1px solid #EAD7A8; border-radius: 10px; padding: 12px; }
`
