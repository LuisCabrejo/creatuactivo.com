/**
 * Copyright © 2026 CreaTuActivo.com
 * Todos los derechos reservados.
 *
 * LOS 5 PRODUCTOS DEL CATÁLOGO DE EL SALVADOR — datos, sin presentación (17 dic 2026).
 *
 * Es el catálogo de un socio inscrito en Gano iTouch El Salvador. Se revisa con
 * /productos/{slug}?pais=sv y se comparte con /{slug}/catalogo-sv.
 *
 * DE DÓNDE SALE CADA COSA (completo, en docs/gano/el-salvador/ del Dashboard):
 *   · Los productos y el precio: el historial de pedidos del back office de El Salvador,
 *     leído el 13 dic 2026 (no hay catálogo en línea). En dólares, con el IVA del 13 %.
 *     Un solo precio. Café 3 en 1 y Café Negro: pedidos hasta noviembre de 2026.
 *     ⚠️ LatteRico, MochaRico y Chocolate: último pedido, junio de 2025 (`POR_CONFIRMAR_SV`).
 *   · Los ingredientes: los que la misma línea PIOIR declara en Ecuador y Panamá.
 *   · Las fotos: las cajas PIOIR de Panamá.
 *
 * ⚠️ SIN CONFIRMAR CON LA FILIAL, y por eso no se dice: cuántos sobres trae la caja y de
 * cuántos gramos, el registro sanitario, la leyenda oficial y los paquetes. El descargo
 * es nuestro.
 *
 * El copy vende con la escena, en salvadoreño y de usted. Sin declaraciones de salud ni
 * nutricionales. El pedido va directo al WhatsApp del socio (`mensajePedidoAlSocio`).
 */

import type { Product } from './catalogo-datos'

const pioir = {
  invima: '', goals: [] as string[], llevaGanoderma: true, presentacion: 'Caja de sobres',
  usage: 'Vacíe un sobre en una taza, agregue agua caliente y mezcle.',
}

const EN_LA_CAJA = 'La lista completa está en la caja'

export const productDataSV: Record<string, Product> = {
  'cafe-3-en-1': {
    ...pioir,
    name: 'PIOIR Café 3 en 1',
    price: 24,
    image: '/productos/el-salvador/cafe-3-en-1.png',
    categoria: 'Café',
    shortDescription: 'La casa está en silencio, el volcán apenas se dibuja en la ventana y el agua empieza a hervir. Esos minutos, antes de la trabazón y de los mensajes, son suyos. Café, crema no láctea y extracto de Ganoderma, en un sobre.',
    taglineEstrategico: 'La primera taza del día, la que es solo suya',
    ingredients: ['Café', 'Crema no láctea', 'Extracto de Ganoderma lucidum', EN_LA_CAJA],
    benefits: ['Cremoso desde el primer sorbo', 'Listo en lo que hierve el agua', 'Café, crema no láctea y extracto de Ganoderma, en un sobre'],
    perfilIdeal: 'Para quien madruga y quiere su café con crema',
    momentoConsumo: 'A primera hora, antes de salir a la trabazón',
    ritual: [
      'Sírvalo en su taza de siempre y tómelo sentado',
      'Con una semita de piña, el desayuno es otro',
      'Deje unos sobres en la gaveta del trabajo: ahí también se antoja',
    ],
    combinacionSugerida: ['cafe-negro', 'chocolate'],
  },
  'cafe-negro': {
    ...pioir,
    name: 'PIOIR Café Negro',
    price: 24,
    image: '/productos/el-salvador/cafe-negro.png',
    categoria: 'Café',
    shortDescription: 'Aquí el café se respeta, y hay quien lo toma como lo tomaba el abuelo: negro y conversado. En el sobre, café y extracto de Ganoderma. El azúcar lo decide usted.',
    taglineEstrategico: 'Negro, como lo tomaba el abuelo',
    ingredients: ['Café negro', 'Extracto de Ganoderma lucidum', EN_LA_CAJA],
    benefits: ['Sabor a café, sin crema', 'Lo fuerte lo decide usted: más o menos agua', 'Solo café y extracto de Ganoderma'],
    perfilIdeal: 'Para quien toma el café negro, o lo endulza a su gusto',
    momentoConsumo: 'La mañana, y el cafecito de la tarde',
    ritual: [
      'Con poca agua sale cargado',
      'A media tarde, con pan dulce y buena plática',
      'Es el que se ofrece cuando llega visita sin avisar',
    ],
    combinacionSugerida: ['cafe-3-en-1', 'latterico'],
  },
  'latterico': {
    ...pioir,
    name: 'PIOIR LatteRico',
    price: 26,
    image: '/productos/el-salvador/latterico.png',
    categoria: 'Café',
    shortDescription: 'Ese rato de cafetería que siempre deja para el sábado, un martes cualquiera y en su propia mesa. Suave, cremoso y sin hacer fila: café, crema no láctea y extracto de Ganoderma.',
    taglineEstrategico: 'La textura de cafetería, en su cocina',
    ingredients: ['Crema no láctea', 'Café', 'Extracto de Ganoderma lucidum', EN_LA_CAJA],
    benefits: ['Cremoso y suave, como el de la cafetería', 'Listo en segundos, sin cafetera', 'Café, crema no láctea y extracto de Ganoderma'],
    perfilIdeal: 'Para quien se da un gusto a media tarde',
    momentoConsumo: 'A media mañana o a media tarde, cuando se merece una pausa',
    ritual: [
      'Bátalo unos segundos en la taza y sube la espuma',
      'Disuélvalo en poca agua caliente y sírvalo con hielo en los días de calor',
      'Con quesadilla, para la plática de la tarde',
    ],
    combinacionSugerida: ['mocharico', 'cafe-negro'],
  },
  'mocharico': {
    ...pioir,
    name: 'PIOIR MochaRico',
    price: 26,
    image: '/productos/el-salvador/mocharico.png',
    categoria: 'Café',
    shortDescription: 'Uno pide café, el otro pide chocolate, y esta taza les da la razón a los dos. El café con su carácter y el cacao con lo suyo, con crema no láctea y extracto de Ganoderma.',
    taglineEstrategico: 'Café y chocolate, sin tener que elegir',
    ingredients: ['Crema no láctea', 'Café', 'Cacao', 'Extracto de Ganoderma lucidum', EN_LA_CAJA],
    benefits: ['Café y cacao en la misma taza', 'Cremoso, sin cafetera', 'Café, cacao, crema no láctea y extracto de Ganoderma'],
    perfilIdeal: 'Para quien no elige entre café y chocolate',
    momentoConsumo: 'La tarde, cuando se antoja algo dulce',
    ritual: [
      'Una pizca de canela encima y la cocina huele a casa',
      'Con leche caliente en vez de agua queda más espeso',
      'Bien frío, para ver caer el sol en El Tunco',
    ],
    combinacionSugerida: ['latterico', 'chocolate'],
  },
  'chocolate': {
    ...pioir,
    name: 'PIOIR Chocolate',
    price: 27,
    image: '/productos/el-salvador/chocolate.png',
    categoria: 'Chocolate',
    shortDescription: 'Cae el aguacero, se oye en la lámina y la casa entera termina alrededor de la mesa. Un chocolate cremoso que solo pide agua caliente. Es de cacao, no de café: alcanza para los grandes y para los cipotes.',
    taglineEstrategico: 'El final del día, en una taza',
    ingredients: ['Cacao', 'Crema no láctea', 'Extracto de Ganoderma lucidum', EN_LA_CAJA],
    benefits: ['Cremoso: ya trae la crema, solo pide agua', 'De cacao: lo toma toda la familia', 'Cacao, crema no láctea y extracto de Ganoderma'],
    perfilIdeal: 'Para quien prefiere el chocolate al café, y para la familia entera',
    momentoConsumo: 'Las tardes de lluvia, y al final del día',
    ritual: [
      'Tómelo despacio: es el cierre del día',
      'En leche caliente queda más espeso',
      'Si sube a la Ruta de las Flores, es el que va en la maleta',
    ],
    combinacionSugerida: ['mocharico', 'cafe-3-en-1'],
  },
}

export const LINEAS_SV: { id: string; nombre: string; ids: string[] }[] = [
  { id: 'cafe', nombre: 'Café y chocolate', ids: ['cafe-3-en-1', 'cafe-negro', 'latterico', 'mocharico', 'chocolate'] },
]

/** Sin dato de cuál se pide más en El Salvador: la vitrina no pone el sello. */
export const MAS_PEDIDO_SV = ''

/** Dólares como se leen en El Salvador: «$24», «$1,000», «$47.50». */
export function dolaresSalvador(n: number): string {
  const [entero, dec] = (Math.round(n * 100) / 100).toFixed(2).split('.')
  return `$${entero.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}${dec === '00' ? '' : `.${dec}`}`
}

/** Los que no salen en pedidos desde junio de 2025: la ficha avisa que el precio se confirma. */
const POR_CONFIRMAR_SV = ['latterico', 'mocharico', 'chocolate'].map((id) => productDataSV[id])

/** El descargo de la ficha. Es nuestro: no citarlo como leyenda oficial. */
export function descargoSalvador(p: Product): string {
  return 'Este producto no es un medicamento ni reemplaza una alimentación equilibrada. Lea los ingredientes y los alérgenos en la caja.'
    + (POR_CONFIRMAR_SV.includes(p) ? ' Antes de pagar, su distribuidor le confirma el precio y si hay existencias.' : '')
}

/** El texto de «lo que tienen en común». */
export const HISTORIA_SV = 'Gano Excel nació en Malasia en 1995, y en El Salvador sus productos los distribuye Gano iTouch. '
  + 'Los cafés y el chocolate de la línea PIOIR llevan el mismo ingrediente: el extracto de Ganoderma de Gano Excel.'

// ─── Preguntas ───────────────────────────────────────────────────────────────

export const PREGUNTAS_SV: { p: string; r: string }[] = [
  {
    p: '¿Cuánto cuesta?',
    r: `Una caja de Café 3 en 1 cuesta ${dolaresSalvador(productDataSV['cafe-3-en-1'].price)}. Todos los precios están en dólares y ya incluyen el IVA. Los de LatteRico, MochaRico y Chocolate se los confirma su distribuidor antes de pagar.`,
  },
  {
    p: '¿Cuánto cuesta el envío?',
    r: 'Gano iTouch cobra $4, con IVA, por pedido de hasta 20 cajas: cuesta lo mismo una caja que veinte.',
  },
  {
    p: '¿Cómo pago y cómo recibo el pedido?',
    r: 'Lo arma aquí, lo envía por WhatsApp y acuerda con su distribuidor el pago y la entrega.',
  },
  {
    p: '¿Quién los fabrica?',
    r: 'Gano Excel, en Malasia: una empresa con 30 años y presencia en más de 60 países. En El Salvador los distribuye Gano iTouch, y quien le atiende es un distribuidor independiente.',
  },
]
