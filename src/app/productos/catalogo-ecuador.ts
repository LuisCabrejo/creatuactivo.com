/**
 * Copyright © 2026 CreaTuActivo.com
 * Todos los derechos reservados.
 *
 * LOS 8 PRODUCTOS DEL CATÁLOGO DE ECUADOR — datos, sin presentación (13 dic 2026).
 *
 * Es el catálogo de un socio inscrito en Gano iTouch Ecuador (`private_users.pais =
 * 'EC'`, ver ../socio.ts); la primera, Adriana Zúñiga. Se revisa con
 * /productos/{slug}?pais=ec. La vitrina es la misma de Colombia (page.tsx); lo que
 * cambia es esto, por catalogo.ts.
 *
 * DE DÓNDE SALE CADA COSA (las fuentes completas, en docs/gano/ecuador/ del Dashboard):
 *   · Los productos y el precio: el back office de Ecuador (ecuador.ganoitouch.biz,
 *     act11), leído el 12 dic 2026 con la cuenta de Adriana. Un solo precio, en
 *     dólares: el del distribuidor es también el público. El back office lo da SIN
 *     IVA; aquí va con el 15 % sumado, como lo cobran los recibos (café: 20,87 +
 *     3,13 = 24).
 *   · Solo van los productos con código de impuesto STD: su IVA está comprobado en
 *     recibos reales. Los de código NONE (PENDIENTES_EC, abajo) no tienen un recibo
 *     que diga si cobran IVA, y un precio sin confirmar no se publica (Director,
 *     13 dic 2026: «si no podemos confirmar de alguno su valor déjalo pendiente»).
 *   · La presentación se lee en la caja, en la foto del back office de Ecuador:
 *     3 en 1, Café Negro y Chocolate son las cajas de Bolivia; el C'real dice «450 g
 *     (30 g x 15 sobres)»; las cápsulas, 90 por frasco (275 mg y 425 mg). MochaRico y
 *     LatteRico no tienen foto en el back office de Ecuador: se usan las cajas de
 *     Perú, que son las mismas, y la presentación de allá (20 sobres) está por
 *     confirmar en una caja de Ecuador.
 *   · Las fotos: los recortes de Perú y Bolivia, que son las mismas cajas
 *     (public/productos/ecuador).
 *
 * ⚠️ PRODUCTO NATURAL DE USO MEDICINAL. En Ecuador las bebidas PIOIR (3 en 1, Café
 * Negro, Chocolate) y las cápsulas están registradas ante ARCSA como «producto
 * natural de uso medicinal» (registro PNE), y la publicidad de esos productos debe
 * ajustarse a lo registrado (Resolución ARCSA-DE-2024-048-DASP). Por eso: cada
 * ficha lleva su número de registro y las dos leyendas que Gano iTouch Ecuador
 * imprime en su sitio (`descargoEcuador`), y ninguna dice para qué sirve el
 * producto. Qué indicación tiene aprobada cada registro lo sabe Gano iTouch
 * Ecuador, no su sitio: está pendiente preguntarlo.
 *
 * ⚠️ SIN DECLARACIONES DE SALUD NI NUTRICIONALES. El sitio de Gano Ecuador dice
 * «coadyuvante para mejorar el sistema inmunológico» y «fortalecer tu sistema
 * inmune»: nada de eso se importa. Se dice lo que trae la fórmula y se vende por el
 * sabor, el aroma y el momento.
 *
 * Como Bolivia, Chile y Perú, el pedido no pasa por Queswa: el canal de WhatsApp
 * (src/lib/wa-pedido.ts) no conoce estos productos. Sale directo al WhatsApp del
 * socio, con el total en dólares (`mensajePedidoAlSocio`, catalogo-bolivia.ts).
 */

import type { Product } from './catalogo-datos'

/** La línea PIOIR: extracto de Ganoderma de Gano Excel, sin metas de salud. */
const pioir = { goals: [] as string[], llevaGanoderma: true }

/** El registro, como lo lee la ficha: «· Registro ARCSA 87-PNE-0616». */
const arcsa = (registro: string) => `ARCSA ${registro}`

/** Las fichas del sitio de Gano Ecuador no son la etiqueta: la lista termina aquí. */
const EN_LA_CAJA = 'La lista completa está en la caja'

export const productDataEC: Record<string, Product> = {
  'cafe-3-en-1': {
    ...pioir,
    invima: arcsa('87-PNE-0616'),
    name: 'PIOIR Café 3 en 1',
    price: 24,
    image: '/productos/ecuador/cafe-3-en-1.png',
    presentacion: 'Caja de 20 sobres de 21 g',
    categoria: 'Café',
    shortDescription: 'El café de todas las mañanas, listo en un sobre: café, crema no láctea y extracto de Ganoderma. Solo necesita agua caliente.',
    taglineEstrategico: 'El café de la mañana, listo en un sobre',
    usage: 'Vacíe el contenido de un sobre en una taza, agregue agua caliente y mezcle.',
    ingredients: ['Café', 'Crema no láctea', 'Extracto de Ganoderma lucidum', EN_LA_CAJA],
    benefits: ['Café y crema no láctea en un solo sobre', 'Sabor suave y cremoso', 'Veinte sobres por caja'],
    perfilIdeal: 'Quien toma su café con crema todas las mañanas',
    momentoConsumo: 'A primera hora, como su café de siempre',
    ritual: [
      'Prepárelo como el café de siempre: un sobre, agua caliente, y a la mesa',
      'Si lo prefiere más suave, use un poco más de agua',
      'Guárdelo en un lugar fresco y seco',
    ],
    combinacionSugerida: ['cafe-negro', 'chocolate'],
  },
  'cafe-negro': {
    ...pioir,
    invima: arcsa('86-PNE-0616'),
    name: 'PIOIR Café Negro',
    price: 24,
    image: '/productos/ecuador/cafe-negro.png',
    presentacion: 'Caja de 30 sobres de 3 g',
    categoria: 'Café',
    shortDescription: 'En la fórmula, solo café y extracto de Ganoderma: el azúcar y la leche los decide usted.',
    taglineEstrategico: 'Para quien toma el café negro',
    usage: 'Vacíe el contenido de un sobre en una taza, agregue agua caliente y mezcle.',
    ingredients: ['Café negro', 'Extracto de Ganoderma lucidum', EN_LA_CAJA],
    benefits: ['Solo café y extracto de Ganoderma', 'Sin crema: la pone usted, si la quiere', 'Treinta sobres por caja'],
    perfilIdeal: 'Quien toma el café negro, o prefiere ponerle el azúcar a su gusto',
    momentoConsumo: 'En la mañana y después del almuerzo',
    ritual: [
      'Un sobre por taza; para un café más cargado, menos agua',
      'Si lo quiere a su manera, agregue leche o endulzante',
      'Guárdelo en un lugar fresco y seco',
    ],
    combinacionSugerida: ['cafe-3-en-1', 'latterico'],
  },
  'latterico': {
    ...pioir,
    invima: '',
    name: 'PIOIR LatteRico',
    price: 26,
    image: '/productos/ecuador/latterico.png',
    presentacion: 'Caja de 20 sobres',
    categoria: 'Café',
    shortDescription: 'Café con crema no láctea y extracto de Ganoderma: un latte en un sobre.',
    taglineEstrategico: 'El latte, listo en un sobre',
    usage: 'Vacíe el contenido de un sobre en una taza, agregue agua caliente y mezcle.',
    ingredients: ['Crema no láctea', 'Café', 'Extracto de Ganoderma lucidum', EN_LA_CAJA],
    benefits: ['Café y crema en un solo sobre', 'Cremoso, como un latte de cafetería', 'Listo en segundos, con agua caliente'],
    perfilIdeal: 'Quien toma su café cremoso y lo quiere listo sin cafetera',
    momentoConsumo: 'A media mañana o a media tarde',
    ritual: [
      'Un sobre, agua caliente y a la mesa',
      'Si lo prefiere más intenso, use menos agua',
      'Guárdelo en un lugar fresco y seco',
    ],
    combinacionSugerida: ['mocharico', 'cafe-negro'],
  },
  'mocharico': {
    ...pioir,
    invima: '',
    name: 'PIOIR MochaRico',
    price: 26,
    image: '/productos/ecuador/mocharico.png',
    presentacion: 'Caja de 20 sobres',
    categoria: 'Café',
    shortDescription: 'Café con cacao y crema no láctea: el mocha, listo sin cafetera.',
    taglineEstrategico: 'Café y cacao en la misma taza',
    usage: 'Vacíe el contenido de un sobre en una taza, agregue agua caliente y mezcle.',
    ingredients: ['Crema no láctea', 'Café', 'Cacao', 'Extracto de Ganoderma lucidum', EN_LA_CAJA],
    benefits: ['Café y cacao en un solo sobre', 'Para quien no elige entre café y chocolate', 'Listo en segundos, con agua caliente'],
    perfilIdeal: 'Quien quiere el café con un toque de chocolate',
    momentoConsumo: 'En la tarde',
    ritual: [
      'Un sobre, agua caliente y a la mesa',
      'Con leche caliente en vez de agua queda más cremoso',
      'Guárdelo en un lugar fresco y seco',
    ],
    combinacionSugerida: ['latterico', 'chocolate'],
  },
  'chocolate': {
    ...pioir,
    invima: arcsa('88-PNE-0616'),
    name: 'PIOIR Chocolate',
    price: 27,
    image: '/productos/ecuador/chocolate.png',
    presentacion: 'Caja de 20 sobres de 30 g',
    categoria: 'Chocolate',
    shortDescription: 'Un chocolate caliente en un sobre, con extracto de Ganoderma. No lleva café: lo toma toda la familia.',
    taglineEstrategico: 'El chocolate caliente de toda la familia',
    usage: 'Vacíe el contenido de un sobre en una taza, agregue agua caliente y mezcle.',
    ingredients: ['Cacao', 'Crema no láctea', 'Extracto de Ganoderma lucidum', EN_LA_CAJA],
    benefits: ['Chocolate caliente, sin café', 'Cremoso: ya trae la crema', 'Solo necesita agua caliente'],
    perfilIdeal: 'Quien prefiere el chocolate al café, y las familias',
    momentoConsumo: 'En la tarde o al final del día',
    ritual: [
      'Tómelo despacio, al final del día',
      'En leche caliente queda más cremoso',
      'Guárdelo en un lugar fresco y seco',
    ],
    combinacionSugerida: ['mocharico', 'cafe-3-en-1'],
  },
  'creal-spirulina': {
    ...pioir,
    invima: arcsa('13199-ALE-0520'),
    name: "PIOIR C'real Spirulina",
    price: 26,
    image: '/productos/ecuador/creal-spirulina.png',
    presentacion: 'Caja de 15 sobres de 30 g',
    categoria: 'Alimento',
    shortDescription: 'Cereales (maíz, trigo y avena) con espirulina y Ganoderma, para la mañana.',
    taglineEstrategico: 'El cereal de la mañana, en una taza',
    usage: 'Vacíe el contenido de un sobre en una taza, agregue agua caliente y mezcle.',
    ingredients: ['Cereales (maíz, trigo y avena)', 'Espirulina', 'Extracto de Ganoderma lucidum', EN_LA_CAJA],
    benefits: ['Cereal y espirulina en un solo sobre', 'Listo con agua caliente', 'Para toda la familia'],
    perfilIdeal: 'Quien desayuna con prisa y quiere algo caliente',
    momentoConsumo: 'En el desayuno',
    ritual: [
      'Con menos agua queda más espeso',
      'Acompáñelo con fruta',
      'Guárdelo en un lugar fresco y seco',
    ],
    combinacionSugerida: ['cafe-3-en-1', 'chocolate'],
  },
  'capsulas-ganoderma': {
    ...pioir,
    invima: arcsa('337-PNE-1121'),
    name: 'PIOIR Cápsulas Ganoderma',
    price: 59,
    image: '/productos/ecuador/capsulas-ganoderma.png',
    presentacion: 'Frasco de 90 cápsulas',
    categoria: 'Cápsulas',
    shortDescription: 'El Ganoderma en cápsula, sin café ni bebida de por medio: 275 mg de Ganoderma lucidum en polvo en cada una.',
    taglineEstrategico: 'El Ganoderma solo, en cápsula',
    usage: 'Siga la dosis que indica el frasco.',
    ingredients: ['Ganoderma lucidum deshidratado en polvo: 275 mg por cápsula'],
    benefits: ['275 mg por cápsula', 'Sin café ni bebida', 'Noventa cápsulas por frasco'],
    perfilIdeal: 'Quien quiere el Ganoderma solo, sin café ni bebida',
    momentoConsumo: 'Con las comidas',
    ritual: ['A la misma hora cada día, para no olvidarlas', 'Con agua, nunca con el café caliente', 'Guárdelas en un lugar fresco y seco'],
    combinacionSugerida: ['capsulas-excellium', 'cafe-negro'],
  },
  'capsulas-excellium': {
    ...pioir,
    invima: arcsa('338-PNE-1121'),
    name: 'PIOIR Cápsulas Excellium',
    price: 59,
    image: '/productos/ecuador/capsulas-excellium.png',
    presentacion: 'Frasco de 90 cápsulas',
    categoria: 'Cápsulas',
    shortDescription: 'Lo que la distingue es la parte del hongo: el micelio, el Ganoderma joven, 425 mg en cada cápsula.',
    taglineEstrategico: 'El Ganoderma joven, en cápsula',
    usage: 'Siga la dosis que indica el frasco.',
    ingredients: ['Micelio de Ganoderma lucidum deshidratado en polvo: 425 mg por cápsula'],
    benefits: ['425 mg por cápsula', 'Del micelio, el hongo joven', 'Noventa cápsulas por frasco'],
    perfilIdeal: 'Quien ya conoce el Ganoderma y quiere probar el micelio',
    momentoConsumo: 'Con el desayuno',
    ritual: ['Con el desayuno, a la misma hora cada día', 'Alterne con las Cápsulas Ganoderma si quiere probar las dos', 'Guárdelas en un lugar fresco y seco'],
    combinacionSugerida: ['capsulas-ganoderma', 'cafe-3-en-1'],
  },
}

/**
 * Los que se piden en el back office y aún no salen: código de impuesto NONE, sin
 * un recibo que diga si cobran IVA. El precio es el del back office, sin IVA. Para
 * sumarlos hace falta un recibo de Ecuador que traiga uno de ellos, o la respuesta
 * de Gano iTouch Ecuador.
 */
export const PENDIENTES_EC: { nombre: string; idGano: number[]; sinIva: number }[] = [
  { nombre: 'PIOIR ShokoRico', idGano: [512], sinIva: 23.48 },
  { nombre: 'Luvoco, cápsulas de café (Suave, Medio, Fuerte)', idGano: [816, 817, 818], sinIva: 20.87 },
  { nombre: 'RESkINE Collagen Drink', idGano: [530], sinIva: 40.87 },
  { nombre: 'Kibnabalu Transparent Soap', idGano: [303], sinIva: 14.78 },
  { nombre: 'P8B Piel & Brillo Acondicionador', idGano: [306], sinIva: 13.91 },
  { nombre: 'P8B Piel & Brillo Shower Scrub', idGano: [307], sinIva: 13.91 },
]

export const LINEAS_EC: { id: string; nombre: string; ids: string[] }[] = [
  { id: 'cafe', nombre: 'Café y chocolate', ids: ['cafe-3-en-1', 'cafe-negro', 'latterico', 'mocharico', 'chocolate'] },
  { id: 'cereal-capsulas', nombre: 'Cereal y cápsulas', ids: ['creal-spirulina', 'capsulas-ganoderma', 'capsulas-excellium'] },
]

/** Sin dato de cuál se pide más en Ecuador: la vitrina no pone el sello. */
export const MAS_PEDIDO_EC = ''

/** Dólares como se leen en Ecuador: «$24», «$1,020», «$47.50». */
export function dolaresEcuador(n: number): string {
  const [entero, dec] = (Math.round(n * 100) / 100).toFixed(2).split('.')
  return `$${entero.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}${dec === '00' ? '' : `.${dec}`}`
}

/**
 * Las leyendas de la ficha, las que Gano iTouch Ecuador imprime en su sitio. La del
 * suplemento la lleva toda la línea PIOIR; la de uso medicinal, solo los productos
 * con registro PNE.
 */
export function descargoEcuador(p: Product): string {
  const pne = p.invima.includes('-PNE-')
  return `${pne ? 'Producto natural de uso medicinal. ' : ''}Este producto es un suplemento dietario, no suple una alimentación equilibrada.`
}

/** El texto de «lo que tienen en común». */
export const HISTORIA_EC = 'Gano Excel nació en Malasia en 1995 y está en Ecuador desde 2016 como Gano iTouch. Su línea PIOIR '
  + '(cafés, chocolate, cereal y cápsulas) lleva el extracto de Ganoderma de Gano Excel. En el café y el chocolate se disuelve '
  + 'por completo: no queda nada en el fondo de la taza.'

// ─── Preguntas ───────────────────────────────────────────────────────────────

const precio3en1 = productDataEC['cafe-3-en-1'].price

export const PREGUNTAS_EC: { p: string; r: string }[] = [
  {
    p: '¿Cuánto cuesta?',
    r: `Una caja de Café 3 en 1 cuesta ${dolaresEcuador(precio3en1)}, con IVA. Todos los precios están en dólares y son los de la lista de Gano iTouch Ecuador.`,
  },
  {
    p: '¿Cómo pago y cómo recibo el pedido?',
    r: 'Lo arma aquí, lo envía por WhatsApp y acuerda con su distribuidor el pago y la entrega.',
  },
  {
    p: '¿Quién los trae a Ecuador?',
    r: 'Gano iTouch S.A., con matriz en Quito. Son productos importados, con registro sanitario de ARCSA: el número está en la ficha de cada uno.',
  },
  {
    p: '¿Quién los fabrica?',
    r: 'Gano Excel, en Malasia: una empresa con 30 años y presencia en más de 60 países. Quien le atiende es un distribuidor independiente.',
  },
]
