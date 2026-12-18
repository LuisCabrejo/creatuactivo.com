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
 *   · Los productos, el precio, el PV y el CV: la «Lista de precios» que mandó la filial
 *     por WhatsApp el 17 dic 2026. Precio del vendedor independiente, en dólares, con IVA.
 *     Coincide con el historial de pedidos del back office (13 dic 2026).
 *   · Son las cajas de Gano Excel (Ganocafé, Gano Schokolade, Ganorico), no la línea
 *     PIOIR: así salen en la lista y en las promociones de la filial. Por eso los ids son
 *     los de Colombia.
 *   · Los ingredientes y la preparación: la etiqueta en español de las mismas cajas en
 *     Colombia (catalogo-datos.ts). La lista completa queda en la caja.
 *   · Las fotos: las cajas de Colombia, las mismas de la lista de la filial.
 *
 * ⚠️ SIN CONFIRMAR CON LA FILIAL, y por eso no se dice: cuántos sobres trae la caja,
 * el registro sanitario y la leyenda oficial. El descargo es nuestro.
 *
 * El copy vende con la escena, en salvadoreño y de usted. Sin declaraciones de salud ni
 * nutricionales. El pedido va directo al WhatsApp del socio (`mensajePedidoAlSocio`).
 */

import type { Product } from './catalogo-datos'

const caja = {
  invima: '', goals: [] as string[], llevaGanoderma: true, presentacion: 'Caja de sobres',
}

const EN_LA_CAJA = 'La lista completa está en la caja'

export const productDataSV: Record<string, Product> = {
  'ganocafe-3-en-1': {
    ...caja,
    name: 'Ganocafé 3 en 1',
    price: 24,
    image: '/productos/el-salvador/ganocafe-3-en-1.png',
    categoria: 'Café',
    usage: 'Vacíe un sobre en 150 ml de agua caliente, revuelva y listo.',
    shortDescription: 'La casa está en silencio, el volcán apenas se dibuja en la ventana y el agua empieza a hervir. Esos minutos, antes de la trabazón y de los mensajes, son suyos. Café, crema no láctea y azúcar, ya juntos en el sobre, con Ganoderma.',
    taglineEstrategico: 'La primera taza del día, la que es solo suya',
    ingredients: ['Café instantáneo', 'Crema no láctea', 'Azúcar', 'Betaglucanos de Ganoderma lucidum', 'Contiene derivados de la leche', EN_LA_CAJA],
    benefits: ['Ya viene con crema y azúcar', 'Listo en lo que hierve el agua', 'Café y Ganoderma en un mismo sobre'],
    perfilIdeal: 'Para quien madruga y quiere su café con crema',
    momentoConsumo: 'A primera hora, antes de salir a la trabazón',
    ritual: [
      'Sírvalo en su taza de siempre y tómelo sentado',
      'Con una semita de piña, el desayuno es otro',
      'Deje unos sobres en la gaveta del trabajo: ahí también se antoja',
    ],
    combinacionSugerida: ['ganocafe-clasico', 'gano-schokoladde'],
  },
  'ganocafe-clasico': {
    ...caja,
    name: 'Ganocafé Classic',
    price: 24,
    image: '/productos/el-salvador/ganocafe-clasico.png',
    categoria: 'Café',
    usage: 'Vacíe un sobre en 150 ml de agua caliente y endúlcelo a su gusto.',
    shortDescription: 'Aquí el café se respeta, y hay quien lo toma como lo tomaba el abuelo: negro y conversado. En el sobre, café y extracto de Ganoderma, nada más. El azúcar lo decide usted.',
    taglineEstrategico: 'Negro, como lo tomaba el abuelo',
    ingredients: ['Café instantáneo', 'Extracto de Ganoderma lucidum', EN_LA_CAJA],
    benefits: ['Café negro, sin crema ni azúcar', 'Lo fuerte lo decide usted: más o menos agua', 'Solo café y extracto de Ganoderma'],
    perfilIdeal: 'Para quien toma el café negro, o lo endulza a su gusto',
    momentoConsumo: 'La mañana, y el cafecito de la tarde',
    ritual: [
      'Con poca agua sale cargado',
      'A media tarde, con pan dulce y buena plática',
      'Es el que se ofrece cuando llega visita sin avisar',
    ],
    combinacionSugerida: ['ganocafe-3-en-1', 'ganorico-latte-rico'],
  },
  'ganorico-latte-rico': {
    ...caja,
    name: 'Ganorico LatteRico',
    price: 26,
    image: '/productos/el-salvador/ganorico-latte-rico.png',
    categoria: 'Café',
    usage: 'Vacíe un sobre en 180 ml de agua caliente y revuelva hasta que haga espuma.',
    shortDescription: 'Ese rato de cafetería que siempre deja para el sábado, un martes cualquiera y en su propia mesa. Suave, cremoso y sin hacer fila: café con crema no láctea y leche, y Ganoderma.',
    taglineEstrategico: 'La textura de cafetería, en su cocina',
    ingredients: ['Crema de café no láctea', 'Café instantáneo', 'Leche en polvo', 'Betaglucanos de Ganoderma lucidum', 'Contiene derivados de la leche', EN_LA_CAJA],
    benefits: ['Cremoso y suave, como el de la cafetería', 'Hace espuma con solo revolver', 'Listo en segundos, sin cafetera'],
    perfilIdeal: 'Para quien se da un gusto a media tarde',
    momentoConsumo: 'A media mañana o a media tarde, cuando se merece una pausa',
    ritual: [
      'Revuélvalo con ganas y sube la espuma',
      'Disuélvalo en poca agua caliente y sírvalo con hielo en los días de calor',
      'Con quesadilla, para la plática de la tarde',
    ],
    combinacionSugerida: ['ganorico-mocha-rico', 'ganocafe-clasico'],
  },
  'ganorico-mocha-rico': {
    ...caja,
    name: 'Ganorico MochaRico',
    price: 26,
    image: '/productos/el-salvador/ganorico-mocha-rico.png',
    categoria: 'Café',
    usage: 'Vacíe un sobre en 180 ml de agua caliente y revuelva.',
    shortDescription: 'Uno pide café, el otro pide chocolate, y esta taza les da la razón a los dos. Café, cacao y un toque de vainilla, con crema no láctea y Ganoderma.',
    taglineEstrategico: 'Café y chocolate, sin tener que elegir',
    ingredients: ['Crema de moca no láctea', 'Café instantáneo', 'Cacao en polvo', 'Sabor natural a vainilla', 'Extracto de malta de cebada', 'Betaglucanos de Ganoderma lucidum', 'Contiene derivados de la leche', 'Contiene gluten (malta de cebada)', EN_LA_CAJA],
    benefits: ['Café y cacao en la misma taza', 'Cremoso, sin cafetera', 'Con su toque de vainilla'],
    perfilIdeal: 'Para quien no elige entre café y chocolate',
    momentoConsumo: 'La tarde, cuando se antoja algo dulce',
    ritual: [
      'Una pizca de canela encima y la cocina huele a casa',
      'Con leche caliente en vez de agua queda más espeso',
      'Bien frío, para ver caer el sol en El Tunco',
    ],
    combinacionSugerida: ['ganorico-latte-rico', 'gano-schokoladde'],
  },
  'gano-schokoladde': {
    ...caja,
    name: 'Gano Schokolade',
    price: 27,
    image: '/productos/el-salvador/gano-schokoladde.png',
    categoria: 'Chocolate',
    usage: 'Vacíe un sobre en 180 ml de agua caliente y revuelva.',
    shortDescription: 'Cae el aguacero, se oye en la lámina y la casa entera termina alrededor de la mesa. Un chocolate cremoso que solo pide agua caliente. Es de cacao, no de café: alcanza para los grandes y para los cipotes.',
    taglineEstrategico: 'El final del día, en una taza',
    ingredients: ['Cacao', 'Azúcar', 'Crema no láctea', 'Leche descremada en polvo', 'Extracto de Ganoderma lucidum', 'Contiene derivados de la leche', EN_LA_CAJA],
    benefits: ['Cremoso: ya trae la crema, solo pide agua', 'De cacao, sin café: lo toma toda la familia', 'Cacao y Ganoderma en un mismo sobre'],
    perfilIdeal: 'Para quien prefiere el chocolate al café, y para la familia entera',
    momentoConsumo: 'Las tardes de lluvia, y al final del día',
    ritual: [
      'Tómelo despacio: es el cierre del día',
      'En leche caliente queda más espeso',
      'Si sube a la Ruta de las Flores, es el que va en la maleta',
    ],
    combinacionSugerida: ['ganorico-mocha-rico', 'ganocafe-3-en-1'],
  },
}

export const LINEAS_SV: { id: string; nombre: string; ids: string[] }[] = [
  { id: 'cafe', nombre: 'Café y chocolate', ids: ['ganocafe-3-en-1', 'ganocafe-clasico', 'ganorico-latte-rico', 'ganorico-mocha-rico', 'gano-schokoladde'] },
]

/** Sin dato de cuál se pide más en El Salvador: la vitrina no pone el sello. */
export const MAS_PEDIDO_SV = ''

/** Dólares como se leen en El Salvador: «$24», «$1,000», «$47.50». */
export function dolaresSalvador(n: number): string {
  const [entero, dec] = (Math.round(n * 100) / 100).toFixed(2).split('.')
  return `$${entero.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}${dec === '00' ? '' : `.${dec}`}`
}

/** El descargo de la ficha. Es nuestro: no citarlo como leyenda oficial. */
export function descargoSalvador(): string {
  return 'Este producto no es un medicamento ni reemplaza una alimentación equilibrada. Lea los ingredientes y los alérgenos en la caja.'
}

/** El texto de «lo que tienen en común». */
export const HISTORIA_SV = 'Gano Excel nació en Malasia en 1995, y en El Salvador sus productos los distribuye Gano iTouch. '
  + 'Ganocafé, Ganorico y Gano Schokolade llevan el mismo ingrediente: el Ganoderma de Gano Excel.'

// ─── Preguntas ───────────────────────────────────────────────────────────────

export const PREGUNTAS_SV: { p: string; r: string }[] = [
  {
    p: '¿Cuánto cuesta?',
    r: `Una caja de Ganocafé 3 en 1 cuesta ${dolaresSalvador(productDataSV['ganocafe-3-en-1'].price)}. Todos los precios están en dólares y ya incluyen el IVA.`,
  },
  {
    p: '¿Cuánto cuesta el envío?',
    r: 'Gano iTouch cobra $4 por pedido, a cualquier parte de El Salvador. Lo lleva Forza Delivery y llega en unos 3 días hábiles.',
  },
  {
    p: '¿Cómo pago y cómo recibo el pedido?',
    r: 'Lo arma aquí, lo envía por WhatsApp y acuerda con su distribuidor el pago y la entrega. Gano iTouch recibe tarjeta Visa o Mastercard y transferencia; en su oficina de San Salvador, también efectivo.',
  },
  {
    p: '¿Quién los fabrica?',
    r: 'Gano Excel, en Malasia: una empresa con 30 años y presencia en más de 60 países. En El Salvador los distribuye Gano iTouch, y quien le atiende es un distribuidor independiente.',
  },
]
