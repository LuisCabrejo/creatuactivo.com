/**
 * Copyright © 2026 CreaTuActivo.com
 * Todos los derechos reservados.
 *
 * LAS PÁGINAS DE PRODUCTO PARA BUSCADORES — /productos/{producto} (3 dic 2026).
 *
 * Hasta este día ningún producto tenía una página que Google pudiera posicionar:
 * el enlace directo del socio (/productos/{slug}/{producto}) declara /productos
 * como versión oficial, para que cientos de copias del catálogo no compitan, y la
 * ficha se abre como una hoja encima del catálogo. En el planificador de palabras
 * clave, «ganocafe» sola tiene 1-10 mil búsquedas al mes, más que todas las del
 * catálogo juntas («productos gano excel» y sus variantes).
 *
 * Cada producto de esta lista tiene su página, servida en el servidor con su
 * nombre, descripción, precio, preparación, ingredientes y preguntas, y un socio
 * que atiende a quien llega desde Google (Director, 3 dic 2026): el botón lleva a
 * la tienda de ese socio con el producto ya en el pedido.
 *
 * Para sumar un producto: agregarlo aquí, crear su carpeta
 * (src/app/productos/{producto}/page.tsx, copia de la del Ganocafé 3 en 1) y su
 * entrada en sitemap.ts. Su id queda RESERVADO como slug de socio: una carpeta
 * fija gana sobre /productos/[ref], así que un socio con ese slug perdería su
 * catálogo. La lista de reservados vive en el Dashboard
 * (src/app/api/constructor/slug/route.ts, RESERVED_SLUGS).
 *
 * Solo catálogo de Colombia: los ids de Estados Unidos son otros.
 */

export const SITIO = 'https://creatuactivo.com'

/** id del producto (catalogo-datos.ts) → slug del socio que atiende a quien llega por buscadores. */
export const PAGINAS_PRODUCTO: Record<string, { atiende: string }> = {
  'ganocafe-3-en-1': { atiende: 'liliana-moreno' },
}

/** La dirección oficial de la página del producto, o null si no tiene. */
export function urlPaginaProducto(id: string): string | null {
  return PAGINAS_PRODUCTO[id] ? `${SITIO}/productos/${id}` : null
}

/** ¿Esta ruta es una página de producto? La usa el layout del catálogo para no repetir sus datos estructurados. */
export function esPaginaProducto(ruta: string | null | undefined): boolean {
  const m = (ruta || '').match(/^\/productos\/([a-z0-9-]+)\/?$/)
  return !!(m && PAGINAS_PRODUCTO[m[1]])
}

/**
 * La política de devolución de Gano Excel en Colombia, para los datos estructurados de
 * producto (3 dic 2026; Google la pide en las fichas de comerciante). Fuente: el
 * «Manual de Políticas y Procedimientos» de Gano Excel, sección 46 (Derecho de
 * retracto), y su PDF «Políticas de Gano Excel para la devolución de productos», los
 * dos enlazados en ganoexcel.com.co: en compras no presenciales, 5 días hábiles desde
 * el recibo, producto nuevo y sin abrir, en cualquier oficina con la factura, con
 * reembolso a una cuenta bancaria.
 *
 * Se declara lo más estrecho, para no prometer de más: 5 días (los hábiles son más
 * días calendario), devolución en oficina (sin costo; por envío, el flete lo paga quien
 * devuelve) y solo producto sin abrir. El envío NO se declara: el flete varía por zona
 * de Servientrega (gano-inventario.ts) y un valor fijo sería falso (Director, 3 dic 2026).
 */
export const POLITICA_DEVOLUCION = {
  '@type': 'MerchantReturnPolicy',
  applicableCountry: 'CO',
  returnPolicyCountry: 'CO',
  returnPolicyCategory: 'https://schema.org/MerchantReturnFiniteReturnWindow',
  merchantReturnDays: 5,
  returnMethod: 'https://schema.org/ReturnInStore',
  returnFees: 'https://schema.org/FreeReturn',
  itemCondition: 'https://schema.org/NewCondition',
  refundType: 'https://schema.org/FullRefund',
}
