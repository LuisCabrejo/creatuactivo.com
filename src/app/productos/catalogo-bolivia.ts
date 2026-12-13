/**
 * Copyright © 2026 CreaTuActivo.com
 * Todos los derechos reservados.
 *
 * LOS 5 PRODUCTOS DEL CATÁLOGO DE BOLIVIA — datos, sin presentación (6 dic 2026).
 *
 * Es el catálogo de un socio inscrito en Gano Itouch Bolivia (`private_users.pais =
 * 'BO'`, ver ../socio.ts); el primero, Erick Novoa. La vitrina es la misma de
 * Colombia (page.tsx); lo que cambia es esto, por catalogo.ts.
 *
 * DE DÓNDE SALE CADA COSA:
 *   · Los productos y el precio: el catálogo del back office de Bolivia
 *     (bolivia.ganoitouch.biz, OrderingBackedThreadV2 act11), leído el 6 dic 2026
 *     con la cuenta de Erick. Ese día Gano ofrecía solo estos cinco (el 31 oct eran
 *     nueve: Mocharico, C'real Spirulina, Latterico y Shokorico ya no salen). El
 *     precio de distribuidor y el público son el mismo, en bolivianos.
 *   · Nombre, preparación, ingredientes y registro: la ficha de cada producto en
 *     ganoitouch.com.bo/nuest (leída el 6 dic 2026). La presentación (sobres y
 *     gramos, cápsulas y miligramos) se lee en la caja, en la foto oficial.
 *   · Las fotos son las del back office de Bolivia (public/productos/bolivia).
 *   Nada de aquí se copia de catalogo-datos.ts sin verificar: allá el 3 en 1 trae
 *   20 sobres de 21 g y las cápsulas se toman distinto.
 *   · Coteja con la lista oficial de Gano Itouch Bolivia del 4 may 2026 (queswa.app
 *     docs/gano/bolivia): mismo precio en los cinco.
 *
 * DECISIONES DEL DIRECTOR (12 dic 2026):
 *   · Solo van los que hoy se pueden pedir, los del back office: «en este momento
 *     sólo está disponible para pedidos lo del back office». La lista de mayo trae
 *     nueve; los otros cuatro no entran mientras no se puedan pedir.
 *   · Ningún producto se presenta como libre de lactosa o sin lactosa, aunque la
 *     ficha de Gano lo diga del 3 en 1: entre sus ingredientes lleva proteína de leche.
 *
 * EL COPY VENDE CON LA ESCENA, EN BOLIVIANO (13 dic 2026, Director: textos que causen
 * emociones, con los giros de cada país; la marca del catálogo es Gano iTouch
 * Bolivia). La regla es la de catalogo-ecuador.ts; aquí, el frío de La Paz y el
 * calor de Santa Cruz, la marraqueta paceña, el cuñapé, la salteña de media mañana y
 * los buñuelos con chocolate. Siempre de usted.
 *
 * ⚠️ SIN DECLARACIONES DE SALUD. Las fichas de Gano Bolivia traen beneficios de
 * salud y la portada habla de «inmunología nutritiva»: nada de eso se importa. En
 * Bolivia AGEMED ya emitió alertas por publicidad en redes con promesas sobre el
 * cuerpo, y la Ley 453 hace responsable al distribuidor de lo que se dice
 * (docs/investigaciones/…/bolivia.md del Dashboard, §1 y §2). Se venden por el
 * sabor, la presentación y el momento, con el precio total en bolivianos.
 *
 * El pedido no pasa por Queswa: el canal de WhatsApp (src/lib/wa-pedido.ts) solo
 * conoce los productos de Colombia y Estados Unidos, y leería el «PIOIR Café 3 en
 * 1» como el 3 en 1 de aquí, en pesos. Sale directo al WhatsApp del socio, con el
 * total en bolivianos (`mensajePedidoAlSocio`).
 */

import type { Product } from './catalogo-datos'

/** El registro que Gano Itouch Bolivia publica en la ficha de los cinco. */
export const REGISTRO_SENASAG = 'SENASAG N.º 08-05-03-19-0202'

/** Lo que comparten todos: el registro de Gano en Bolivia y, sin metas de salud, la misma línea. */
const base = { invima: REGISTRO_SENASAG, goals: [] as string[], llevaGanoderma: true }

export const productDataBO: Record<string, Product> = {
  'cafe-3-en-1': {
    ...base,
    name: 'PIOIR Café 3 en 1',
    price: 245,
    image: '/productos/bolivia/cafe-3-en-1.png',
    presentacion: 'Caja de 20 sobres de 21 g',
    categoria: 'Alimento',
    shortDescription: 'En el frío de La Paz o antes de que apriete el calor en Santa Cruz: el agua que hierve y el aroma que llega antes que la taza. Café, crema no láctea y endulzante en un sobre, con el extracto de Ganoderma de Gano Excel: se sirve el agua caliente y ya está.',
    taglineEstrategico: 'La primera taza del día, la que es solo suya',
    usage: 'Vacíe un sobre en una taza, agregue agua caliente y mezcle.',
    ingredients: ['Azúcar', 'Crema no láctea', 'Café instantáneo', 'Extracto de Ganoderma', 'Contiene caseinato de sodio, derivado de la leche'],
    benefits: [
      'Cremoso y dulce desde el primer sorbo',
      'Listo en lo que hierve el agua',
      'Café, crema no láctea, endulzante y extracto de Ganoderma; veinte sobres por caja',
    ],
    perfilIdeal: 'Para quien madruga y no perdona su cafecito con crema y dulce',
    momentoConsumo: 'A primera hora, antes de salir al trabajo',
    ritual: [
      'Con una marraqueta paceña o un cuñapé calentito, es desayuno completo',
      'Si lo prefiere más suave, un poquito más de agua',
      'Tómelo caliente, antes de que el día le gane',
    ],
    combinacionSugerida: ['cafe-negro', 'chocolate'],
  },
  'cafe-negro': {
    ...base,
    name: 'PIOIR Café Negro',
    price: 245,
    image: '/productos/bolivia/cafe-negro.png',
    presentacion: 'Caja de 30 sobres de 3 g',
    categoria: 'Alimento',
    shortDescription: 'Negro y sin nada que lo disfrace, como lo toma quien sabe de café. En el sobre, solo café y extracto de Ganoderma: el azúcar y la leche los decide usted.',
    taglineEstrategico: 'Para quien toma el café negro y no lo negocia',
    usage: 'Vierta un sobre en una taza, agregue 8 onzas (unos 240 ml) de agua caliente y revuelva.',
    ingredients: ['Café', 'Extracto de Ganoderma lucidum'],
    benefits: [
      'Sabor a café, sin crema ni azúcar',
      'Lo cargado lo decide usted: más o menos agua',
      'Solo café y extracto de Ganoderma; treinta sobres por caja',
    ],
    perfilIdeal: 'Para quien toma el café negro, o le pone el azúcar a su gusto',
    momentoConsumo: 'La mañana, y el cafecito de después del almuerzo',
    ritual: [
      'Un sobre por taza; para un café más cargado, menos agua',
      'A media mañana, con una salteña al lado, es la pausa que se merece',
      'Si un día lo quiere distinto, un chorrito de leche',
    ],
    combinacionSugerida: ['cafe-3-en-1', 'capsulas-ganoderma'],
  },
  'chocolate': {
    ...base,
    name: 'PIOIR Chocolate',
    price: 275,
    image: '/productos/bolivia/chocolate.png',
    presentacion: 'Caja de 20 sobres de 30 g',
    categoria: 'Alimento',
    shortDescription: 'La tarde que refresca, la familia que va llegando y una taza que calienta las manos. Un chocolate cremoso con cacao, leche y extracto de Ganoderma: ya trae la leche, solo pide agua caliente. No lleva café: lo toman grandes y chicos.',
    taglineEstrategico: 'El chocolate caliente que junta a la familia',
    usage: 'Vacíe un sobre en una taza, agregue agua caliente y mezcle.',
    ingredients: ['Crema no láctea', 'Azúcar', 'Leche desnatada en polvo', 'Cacao en polvo', 'Extracto de Ganoderma lucidum', 'Contiene leche'],
    benefits: [
      'Cremoso: ya trae la leche, solo pide agua',
      'Sin café: lo toma toda la familia',
      'Cacao, leche y extracto de Ganoderma; veinte sobres por caja',
    ],
    perfilIdeal: 'Para quien prefiere el chocolate al café, y para la familia entera',
    momentoConsumo: 'A la hora del té, o al final del día',
    ritual: [
      'Con unos buñuelos o un cuñapé calentito, la merienda está hecha',
      'En leche caliente queda más cremoso',
      'En Navidad, con panetón, como en la casa de la abuela',
    ],
    combinacionSugerida: ['cafe-3-en-1'],
  },
  'capsulas-ganoderma': {
    ...base,
    name: 'PIOIR Cápsulas Ganoderma',
    price: 600,
    image: '/productos/bolivia/capsulas-ganoderma.png',
    presentacion: 'Frasco de 90 cápsulas',
    categoria: 'Alimento',
    shortDescription: 'Para quien ya hizo del Ganoderma parte de su día y lo quiere sin café ni bebida de por medio: una cápsula, un vaso de agua, y sigue con lo suyo. 275 mg del cuerpo fructífero del hongo en cada una.',
    taglineEstrategico: 'Su hábito de cada día, en una cápsula',
    usage: 'Adultos: de 1 a 2 cápsulas, dos veces al día, con agua. Adolescentes y niños: la mitad.',
    ingredients: ['Reishi (Ganoderma lucidum), cuerpo fructífero: 275 mg por cápsula'],
    benefits: ['Sin preparar nada: va a donde usted vaya', 'Sin café ni bebida', '275 mg por cápsula; noventa por frasco'],
    perfilIdeal: 'Para quien ya conoce el Ganoderma y lo quiere solo',
    momentoConsumo: 'Con las comidas, a la misma hora',
    ritual: [
      'A la misma hora cada día, para no olvidarlas',
      'Con agua, nunca con el café caliente',
      'El frasco cabe en la mochila o en la cartera: viaja con usted',
    ],
    combinacionSugerida: ['capsulas-excellium', 'cafe-negro'],
  },
  'capsulas-excellium': {
    ...base,
    name: 'PIOIR Cápsulas Excellium',
    price: 600,
    image: '/productos/bolivia/capsulas-excellium.png',
    presentacion: 'Frasco de 90 cápsulas',
    categoria: 'Alimento',
    shortDescription: 'Para quien ya conoce el Ganoderma y quiere ir un paso más allá: el micelio, el hongo joven, 425 mg en cada cápsula. Un vaso de agua con el desayuno, y listo.',
    taglineEstrategico: 'El Ganoderma joven, en cápsula',
    usage: 'Adultos: de 1 a 2 cápsulas, dos veces al día, con agua. Adolescentes y niños: la mitad.',
    ingredients: ['Reishi (Ganoderma lucidum), micelio: 425 mg por cápsula'],
    benefits: ['Del micelio, el hongo joven', 'Sin preparar nada', '425 mg por cápsula; noventa por frasco'],
    perfilIdeal: 'Para quien ya toma Ganoderma y quiere conocer el micelio',
    momentoConsumo: 'Con el desayuno',
    ritual: [
      'Con el desayuno, a la misma hora cada día',
      'Alterne con las Cápsulas Ganoderma si quiere probar las dos',
      'Deje el frasco junto a la taza del desayuno: así no se olvida',
    ],
    combinacionSugerida: ['capsulas-ganoderma', 'cafe-3-en-1'],
  },
}

export const LINEAS_BO: { id: string; nombre: string; ids: string[] }[] = [
  { id: 'cafe', nombre: 'Bebidas', ids: ['cafe-3-en-1', 'cafe-negro', 'chocolate'] },
  { id: 'capsulas', nombre: 'Cápsulas', ids: ['capsulas-ganoderma', 'capsulas-excellium'] },
]

/** Sin dato de cuál se pide más en Bolivia: la vitrina no pone el sello. */
export const MAS_PEDIDO_BO = ''

/** Bolivianos como se escriben allá: «Bs 245», «Bs 2.000», «Bs 1.234,50». */
export function bolivianos(n: number): string {
  const [entero, dec] = (Math.round(n * 100) / 100).toFixed(2).split('.')
  return `Bs ${entero.replace(/\B(?=(\d{3})+(?!\d))/g, '.')}${dec === '00' ? '' : `,${dec}`}`
}

/** El texto de «lo que tienen en común»: el mismo extracto, sin el cuidado personal que Bolivia no trae. */
export const HISTORIA_BO = 'En Bolivia, Gano Excel es Gano iTouch. Su fundador, un micólogo malasio que estudia el Ganoderma desde 1983, reunió en un solo híbrido '
  + 'las seis variedades de mayor valor del Reishi y desarrolló un proceso propio para extraerlo. Ese extracto está en toda '
  + 'la línea PIOIR: los cafés, el chocolate y las cápsulas. En el café y el chocolate se disuelve por completo: no queda nada '
  + 'en el fondo de la taza.'

/**
 * El pedido que sale directo al WhatsApp del socio, con el precio de cada línea y
 * el total en bolivianos (la Ley 453 pide el precio total en moneda nacional).
 * Chile (7 dic 2026) lo usa igual, con `formato` en pesos chilenos.
 */
export function mensajePedidoAlSocio(
  lineas: { id: string; cantidad: number }[],
  productos: Record<string, Product> = productDataBO,
  formato: (n: number) => string = bolivianos,
): string {
  const validas = lineas.filter((l) => productos[l.id])
  const filas = validas.map((l) => `${l.cantidad} x ${productos[l.id].name} · ${formato(productos[l.id].price * l.cantidad)}`).join('\n')
  const total = validas.reduce((s, l) => s + productos[l.id].price * l.cantidad, 0)
  return `Hola, quiero pedir:\n\n${filas}\n\nTotal: ${formato(total)}`
}

// ─── Preguntas ───────────────────────────────────────────────────────────────

const precio3en1 = productDataBO['cafe-3-en-1'].price

export const PREGUNTAS_BO: { p: string; r: string }[] = [
  {
    p: '¿Qué es la línea PIOIR?',
    r: 'Es la línea de Gano iTouch Bolivia: el Café 3 en 1, que ya trae crema no láctea y endulzante; el Café Negro; el Chocolate, que no lleva café; y dos cápsulas, Ganoderma y Excellium. Los cinco llevan el extracto de Ganoderma de Gano Excel.',
  },
  {
    p: '¿Cuánto cuesta?',
    r: `El PIOIR Café 3 en 1 (caja de 20 sobres) cuesta ${bolivianos(precio3en1)}. Todos los precios de este catálogo están en bolivianos y son los de la lista de Gano iTouch Bolivia.`,
  },
  {
    p: '¿Cómo pago y cómo recibo el pedido?',
    r: 'Arme aquí su pedido y envíelo por WhatsApp: le llega a su distribuidor con los productos y el total. Con él acuerda el pago y la entrega.',
  },
  {
    p: '¿Tienen registro sanitario?',
    r: `Sí. Los distribuye en Bolivia Gano iTouch Bolivia S.R.L., con el registro ${REGISTRO_SENASAG}.`,
  },
  {
    p: '¿Quién fabrica estos productos?',
    r: 'Gano Excel, en Malasia: una empresa con 30 años y presencia en más de 60 países. En Bolivia lo representa Gano iTouch Bolivia, con oficinas en Santa Cruz y La Paz. Quien le atiende es un distribuidor independiente.',
  },
]
