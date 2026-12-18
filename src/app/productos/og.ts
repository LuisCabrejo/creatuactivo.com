/**
 * Copyright © 2026 CreaTuActivo.com
 *
 * La imagen de la tarjeta que sale al compartir el catálogo, en un solo sitio.
 * La declaran /productos (layout.tsx) y el catálogo de cada socio
 * (/productos/{slug}, [ref]/page.tsx).
 *
 * UNA POR PAÍS, AL ESTILO DE LOS HABLADORES (Director, 16 dic 2026): fondo negro, la
 * ceja en oro, el nombre del país y los productos reales de allá. Hasta ese día la de
 * Colombia y la de Estados Unidos eran la misma mesa con una taza: se confundían en el
 * teléfono y el Director la vio ficticia, «hecha con IA». ⛔ No volver a esa escena.
 *
 * Son JPG fijos y no un opengraph-image.tsx: WhatsApp suele dejar sin imagen las
 * vistas previas pesadas. Los compone scripts/componer-tarjetas-catalogo-pais.mjs.
 *
 * ⚠️ UNA IMAGEN QUE CAMBIA LLEVA NOMBRE NUEVO (-v2, -v3…): el CDN guarda los
 * archivos de public/ un día. ⚠️ Y Meta guarda la tarjeta entera por la dirección
 * COMPARTIDA: /{slug}/productos?pais=us siguió saliendo con la de Colombia semanas
 * después del cambio. Por eso el enlace cambió ese día a /{slug}/catalogo, y
 * el 17 dic 2026 a /{slug}/catalogo-us (-co, -br…): WhatsApp seguía mostrando la de
 * Colombia en /{slug}/catalogo?pais=us. El país va en la ruta, no después del «?».
 */
import type { PaisCatalogo } from './catalogo'

export const TARJETA_CATALOGO = {
  url: 'https://creatuactivo.com/productos/tarjeta-catalogo-co-v3.jpg',
  width: 1200,
  height: 630,
  alt: 'Catálogo Gano Excel Colombia: la caja de Ganocafé 3 en 1, el Gano Schokoladde y las Cápsulas de Ganoderma',
} as const

export const TARJETA_CATALOGO_US = {
  url: 'https://creatuactivo.com/productos/tarjeta-catalogo-us-v2.jpg',
  width: 1200,
  height: 630,
  alt: 'Catálogo Gano Excel Estados Unidos: las cajas de Gano Café 3-in-1 y Schokolade y el frasco de Ganoderma',
} as const

export const TARJETA_CATALOGO_BO = {
  url: 'https://creatuactivo.com/productos/tarjeta-catalogo-bo-v2.jpg',
  width: 1200,
  height: 630,
  alt: 'Catálogo Gano iTouch Bolivia: las cajas del PIOIR Café 3 en 1 y Chocolate y las Cápsulas Ganoderma',
} as const

export const TARJETA_CATALOGO_CL = {
  url: 'https://creatuactivo.com/productos/tarjeta-catalogo-cl-v2.jpg',
  width: 1200,
  height: 630,
  alt: 'Catálogo Gano iTouch Chile: las cajas de Ganocafé LatteRico y ShokoRico Truffle y el shampoo Piel&Brillo',
} as const

export const TARJETA_CATALOGO_PE = {
  url: 'https://creatuactivo.com/productos/tarjeta-catalogo-pe-v2.jpg',
  width: 1200,
  height: 630,
  alt: 'Catálogo Gano iTouch Perú: las cajas del PIOIR Café 3 en 1 y LatteRico y el shampoo Piel&Brillo',
} as const

export const TARJETA_CATALOGO_EC = {
  url: 'https://creatuactivo.com/productos/tarjeta-catalogo-ec-v2.jpg',
  width: 1200,
  height: 630,
  alt: "Catálogo Gano iTouch Ecuador: las cajas del PIOIR Café 3 en 1 y C'real Spirulina y las Cápsulas Ganoderma",
} as const

export const TARJETA_CATALOGO_PA = {
  url: 'https://creatuactivo.com/productos/tarjeta-catalogo-pa-v2.jpg',
  width: 1200,
  height: 630,
  alt: 'Catálogo Gano iTouch Panamá: las cajas del PIOIR Café 3 en 1, ShokoRico y RESkINE',
} as const

export const TARJETA_CATALOGO_MX = {
  url: 'https://creatuactivo.com/productos/tarjeta-catalogo-mx-v1.jpg',
  width: 1200,
  height: 630,
  alt: 'Catálogo Gano Excel México: las cajas de Gano Café 3 en 1, Schokolade y el jabón Gano Sense',
} as const

export const TARJETA_CATALOGO_SV = {
  url: 'https://creatuactivo.com/productos/tarjeta-catalogo-sv-v2.jpg',
  width: 1200,
  height: 630,
  alt: 'Catálogo Gano iTouch El Salvador: las cajas de Ganocafé 3 en 1, Ganocafé Classic y Gano Schokolade',
} as const

export const TARJETA_CATALOGO_BR = {
  url: 'https://creatuactivo.com/productos/tarjeta-catalogo-br-v2.jpg',
  width: 1200,
  height: 630,
  alt: 'Catálogo Gano Excel Brasil: as caixas do GanoCafé 3 em 1, Clássico e Chocolate Trufado',
} as const

/** La tarjeta del catálogo de ese país. */
export function tarjetaCatalogo(pais: PaisCatalogo) {
  return pais === 'US' ? TARJETA_CATALOGO_US : pais === 'BR' ? TARJETA_CATALOGO_BR : pais === 'BO' ? TARJETA_CATALOGO_BO : pais === 'CL' ? TARJETA_CATALOGO_CL : pais === 'PE' ? TARJETA_CATALOGO_PE : pais === 'EC' ? TARJETA_CATALOGO_EC : pais === 'PA' ? TARJETA_CATALOGO_PA : pais === 'MX' ? TARJETA_CATALOGO_MX : pais === 'SV' ? TARJETA_CATALOGO_SV : TARJETA_CATALOGO
}

/**
 * La tarjeta de UNA línea del catálogo (28 nov 2026), para /productos/{slug}?linea=…:
 * la imagen de categoría (public/productos/compuestas, la componen
 * scripts/componer-imagenes-categoria*.mjs), la misma que el socio comparte como
 * flyer desde queswa.app (Compartir → Flyers). Los ids son los de LINEAS y
 * LINEAS_US. Una línea que no está aquí deja la tarjeta del catálogo.
 * ⚠️ Si una imagen cambia, lleva nombre nuevo (-v2…) aquí y en queswa.app.
 */
const TARJETAS_LINEA: Record<PaisCatalogo, Record<string, { archivo: string; alt: string }>> = {
  CO: {
    cafe: { archivo: 'categoria-bebidas.jpg', alt: 'Las cajas de los cafés y bebidas de Gano Excel' },
    luvoco: { archivo: 'categoria-luvoco.jpg', alt: 'Las cápsulas Luvoco Suave, Medio y Fuerte junto a su máquina' },
    capsulas: { archivo: 'categoria-suplementos.jpg', alt: 'Los frascos de cápsulas de Ganoderma, Excellium y Cordygold' },
    cuidado: { archivo: 'categoria-cuidado-personal.jpg', alt: 'Los productos de cuidado personal de Gano Excel' },
  },
  US: {
    cafe: { archivo: 'usa/categoria-bebidas-v1.jpg', alt: 'Las cajas de los cafés y bebidas de Gano Excel USA' },
    capsulas: { archivo: 'usa/categoria-suplementos-v1.jpg', alt: 'Los frascos de cápsulas de Gano Excel USA' },
    cuidado: { archivo: 'usa/categoria-cuidado-personal-v1.jpg', alt: 'Los productos de cuidado personal de Gano Excel USA' },
  },
  // Brasil tiene una sola línea: deja la tarjeta del catálogo.
  BR: {},
  // Bolivia (6 dic 2026): cinco productos; las dos líneas dejan la tarjeta del catálogo.
  BO: {},
  // Chile (7 dic 2026): las dos líneas con su imagen (scripts/componer-imagenes-categoria-chile.mjs),
  // la misma del flyer de la línea en queswa.app.
  CL: {
    cafe: { archivo: 'chile/categoria-ganocafe-v1.jpg', alt: 'Las cajas de Ganocafé ClassiRico, LatteRico y ShokoRico Truffle de Gano iTouch Chile' },
    cuidado: { archivo: 'chile/categoria-cuidado-personal-v1.jpg', alt: 'Los productos de cuidado personal de Gano iTouch Chile' },
  },
  // Perú (12 dic 2026): sin imagen de línea todavía; las tres dejan la tarjeta del catálogo.
  PE: {},
  // Ecuador (13 dic 2026): tampoco; las dos dejan la tarjeta del catálogo.
  EC: {},
  // Panamá (13 dic 2026): tampoco.
  PA: {},
  // México (17 dic 2026): tampoco.
  MX: {},
  // El Salvador (17 dic 2026): una sola línea; deja la tarjeta del catálogo.
  SV: {},
}

export function tarjetaLinea(linea: string, pais: PaisCatalogo) {
  const t = Object.prototype.hasOwnProperty.call(TARJETAS_LINEA[pais], linea) ? TARJETAS_LINEA[pais][linea] : null
  return t ? { url: `https://creatuactivo.com/productos/compuestas/${t.archivo}`, width: 1080, height: 1080, alt: t.alt } : null
}

/**
 * La tarjeta de UN producto (29 oct 2026), para el enlace directo
 * /productos/{slug}/{producto}: la foto real del producto sobre el crema de la
 * tienda, centrada (resiste el recorte cuadrado de WhatsApp) y sin texto ni
 * precio, igual que la del catálogo. Las compone
 * scripts/componer-tarjetas-producto.mjs, que lee de aquí la versión.
 *
 * ⚠️ Si cambian, se sube la versión (-v2…) antes de componerlas: mismo motivo
 * que la del catálogo.
 */
export const VERSION_TARJETAS_PRODUCTO = 'v1'

export function tarjetaProducto(id: string, nombre: string, pais: PaisCatalogo = 'CO') {
  return {
    // Las de Estados Unidos (27 nov 2026), Brasil (5 dic 2026), Bolivia (6 dic 2026), Chile (7 dic 2026), Perú (12 dic 2026), Ecuador y Panamá (13 dic 2026) y México y El Salvador (17 dic 2026), con la foto de allá, en su carpeta.
    url: `https://creatuactivo.com/productos/tarjetas/${pais === 'US' ? 'usa/' : pais === 'BR' ? 'brasil/' : pais === 'BO' ? 'bolivia/' : pais === 'CL' ? 'chile/' : pais === 'PE' ? 'peru/' : pais === 'EC' ? 'ecuador/' : pais === 'PA' ? 'panama/' : pais === 'MX' ? 'mexico/' : pais === 'SV' ? 'el-salvador/' : ''}${id}-${VERSION_TARJETAS_PRODUCTO}.jpg`,
    width: 1200,
    height: 630,
    alt: `${nombre}, la foto del producto`,
  }
}
