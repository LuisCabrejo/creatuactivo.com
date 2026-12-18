/**
 * Copyright © 2026 CreaTuActivo.com
 * Todos los derechos reservados.
 *
 * LOS 7 PRODUCTOS DEL CATÁLOGO DE MÉXICO — datos, sin presentación (17 dic 2026).
 *
 * Es el catálogo de un socio inscrito en Gano Excel México (`private_users.pais =
 * 'MX'`, ver ../socio.ts); todavía no hay ninguno. Se revisa con
 * /productos/{slug}?pais=mx. La vitrina es la misma de Colombia (page.tsx); lo que
 * cambia es esto, por catalogo.ts. En México la marca es Gano Excel, no Gano iTouch.
 *
 * DE DÓNDE SALE CADA COSA (las fuentes completas, en docs/gano/mexico/ del Dashboard):
 *   · Los productos, el precio y la presentación: la Solicitud de afiliación y la de
 *     Autoenvío 2026 que publica ganoexcel.mx (archivos de julio de 2026). En pesos
 *     mexicanos. Es el precio del afiliado, con IVA incluido (lo confirmó la filial el
 *     17 dic 2026). No hay lista al público: no se publica el +40 % sugerido.
 *   · Lo que lleva cada uno: el sitio de México, que nombra los ingredientes sin ser
 *     la etiqueta. ⛔ Las fichas de EE. UU. traen otra fórmula: no copiarlas aquí.
 *   · Las fotos: las cajas de Estados Unidos (public/productos/mexico), el mismo
 *     empaque que muestra ganoexcel.mx.
 *
 * EL COPY VENDE CON LA ESCENA, EN MEXICANO: los tamales de la mañana, la sobremesa,
 * la concha, la rosca, el regaderazo. De usted y sin jerga gruesa.
 *
 * ⚠️ SIN DECLARACIONES DE SALUD NI NUTRICIONALES: las del sitio no se importan. No se
 * conoce la leyenda que pide la autoridad sanitaria: `DESCARGO_MX` es nuestro.
 *
 * Como en Bolivia, Chile, Perú, Ecuador y Panamá, el pedido sale directo al WhatsApp
 * del socio, con el total en pesos (`mensajePedidoAlSocio`, catalogo-bolivia.ts).
 */

import type { Product } from './catalogo-datos'

// El espacio de «21\u00a0g» es duro: no se parte en el teléfono.
const base = { invima: '', goals: [] as string[], llevaGanoderma: true }

/** El sitio no publica la etiqueta: la lista termina aquí. */
const EN_LA_CAJA = 'La lista completa está en la caja'

export const productDataMX: Record<string, Product> = {
  '3-in-1': {
    ...base,
    name: 'Gano Café 3 en 1',
    price: 435,
    image: '/productos/mexico/3-in-1.png',
    presentacion: 'Caja de 20 sobres de 21 g',
    categoria: 'Café',
    shortDescription: 'Todavía no amanece bien, afuera ya se oye al de los tamales y la casa sigue en silencio. Café, crema no láctea, azúcar de caña y extracto de Ganoderma en un sobre: solo falta el agua caliente.',
    taglineEstrategico: 'La primera taza del día, la que es solo suya',
    usage: 'Un sobre en una taza de agua caliente.',
    ingredients: ['Café', 'Crema no láctea', 'Azúcar de caña', 'Extracto de Ganoderma lucidum', EN_LA_CAJA],
    benefits: ['Cremoso y dulce, sin sacar el azúcar ni la leche', 'Servido en lo que tarda el agua en calentar', 'El sobre cabe en la bolsa y llega a la oficina'],
    perfilIdeal: 'Para quien madruga y quiere un momento suyo antes de que empiece el día',
    momentoConsumo: 'La mañana, antes de salir',
    ritual: ['Con una concha, para sopear', 'Con un poco más de agua, si lo prefiere suave', 'Un sobre en la bolsa, para la media mañana'],
    combinacionSugerida: ['classic', 'creal'],
  },
  'classic': {
    ...base,
    name: 'Gano Café Classic',
    price: 435,
    image: '/productos/mexico/classic.png',
    presentacion: 'Caja de 30 sobres de 3 g',
    categoria: 'Café',
    shortDescription: 'Se acabó la comida, pero nadie se levanta de la mesa. Alguien pregunta quién quiere café, y este es el que se sirve: café negro con extracto de Ganoderma, treinta sobres por caja.',
    taglineEstrategico: 'El café negro que alarga la sobremesa',
    usage: 'Un sobre en una taza de agua caliente.',
    ingredients: ['Café negro', 'Extracto de Ganoderma lucidum', EN_LA_CAJA],
    benefits: ['Café negro: el azúcar, la que cada quien le ponga', 'Treinta tazas en una caja', 'Más cargado o más ligero, según el agua'],
    perfilIdeal: 'Para quien toma el café solo y nota la diferencia',
    momentoConsumo: 'La sobremesa, o la primera pausa del trabajo',
    ritual: ['Con una raja de canela y un trocito de piloncillo', 'Con menos agua, si le gusta cargado', 'Con hielo, cuando aprieta el calor'],
    combinacionSugerida: ['3-in-1', 'schokolade'],
  },
  'tongkat-ali': {
    ...base,
    name: 'Gano Café Tongkat Ali',
    price: 435,
    image: '/productos/mexico/tongkat-ali.png',
    presentacion: 'Caja de 15 sobres de 23 g',
    categoria: 'Café',
    shortDescription: 'Llega esa visita que ya probó todos los cafés, y usted le sirve uno que no conoce. Cremoso y dulce, con dos raíces asiáticas en la mezcla, ginseng y tongkat ali, y extracto de Ganoderma.',
    taglineEstrategico: 'El café del que le van a preguntar',
    usage: 'Un sobre en una taza de agua caliente. Revuelva hasta que quede parejo.',
    ingredients: ['Café', 'Ginseng', 'Tongkat ali (Eurycoma longifolia)', 'Edulcorante', 'Crema no láctea', 'Extracto de Ganoderma lucidum', EN_LA_CAJA],
    benefits: ['Un sabor con carácter, distinto al café de siempre', 'Cremoso y ya endulzado', 'Con ginseng y tongkat ali en la mezcla'],
    perfilIdeal: 'Para quien se aburrió del mismo café de todos los días',
    momentoConsumo: 'La media mañana, o cuando llega visita',
    ritual: ['En taza chica, para probarlo con calma', 'Con unas galletas de nata', 'Para invitar a quien cree que ya lo probó todo'],
    combinacionSugerida: ['classic', '3-in-1'],
  },
  'schokolade': {
    ...base,
    name: 'Gano Schokolade',
    price: 450,
    image: '/productos/mexico/schokolade.png',
    presentacion: 'Caja de 20 sobres de 30 g',
    categoria: 'Chocolate',
    shortDescription: 'Llueve, la cena fue ligera y alguien llega a la cocina preguntando si hay chocolate. Dulce y con leche, de los que piden pan, con extracto de Ganoderma. También va frío, en malteada.',
    taglineEstrategico: 'El chocolate que junta a todos en la cocina',
    usage: 'Un sobre en una taza de agua caliente. También se mezcla frío o con leche, en malteada.',
    ingredients: ['Chocolate', 'Leche descremada', 'Extracto de Ganoderma lucidum', EN_LA_CAJA],
    benefits: ['Chocolate con leche, listo en un sobre', 'Caliente en la noche, frío cuando hace calor', 'Veinte tazas para repartir en casa'],
    perfilIdeal: 'Para quien termina el día en la cocina, platicando con los suyos',
    momentoConsumo: 'La noche, o la tarde de lluvia',
    ritual: ['Con pan de muerto en noviembre y rosca en enero', 'Con una pizca de canela por encima', 'Licuado con leche fría y hielo'],
    combinacionSugerida: ['creal', '3-in-1'],
  },
  'creal': {
    ...base,
    name: "Gano C'real",
    price: 450,
    image: '/productos/mexico/creal.png',
    presentacion: 'Caja de 15 sobres de 30 g',
    categoria: 'Cereal',
    shortDescription: 'La mochila, las llaves, el tráfico que ya empezó: hay mañanas que no dan para cocinar. Un sobre, agua caliente o leche, y hay un tazón de avena calientito. Con hojuelas de avena, granos, espirulina y extracto de Ganoderma.',
    taglineEstrategico: 'El desayuno caliente que sí alcanza a hacer',
    usage: 'Un sobre con agua caliente o leche. Revuelva y deje que espese un momento.',
    ingredients: ['Hojuelas de avena', 'Mezcla de granos', 'Espirulina', 'Extracto de Ganoderma lucidum', EN_LA_CAJA],
    benefits: ['Listo sin olla ni licuadora', 'Con agua o con leche, como le guste', 'Cada porción viene en su sobre'],
    perfilIdeal: 'Para quien sale corriendo y no quiere irse sin desayunar',
    momentoConsumo: 'El desayuno, o una merienda ligera',
    ritual: ['Con plátano en rodajas y canela', 'Con menos agua, para comerlo con cuchara', 'En termo, para el camino'],
    combinacionSugerida: ['3-in-1', 'schokolade'],
  },
  'ganosoap': {
    ...base,
    name: 'Gano Sense, jabón',
    price: 325,
    image: '/productos/mexico/ganosoap.png',
    presentacion: 'Caja con 2 barras de 100 g',
    categoria: 'Cosmético',
    shortDescription: 'El regaderazo de la mañana es a las carreras; el de la noche es otra cosa. Un jabón de espuma cremosa, con leche de cabra y extracto de Ganoderma, en dos barras de 100 g.',
    taglineEstrategico: 'El baño de la noche, sin prisa',
    usage: 'Sobre la piel mojada, haga espuma con las manos y enjuague.',
    ingredients: ['Leche de cabra', 'Extracto de Ganoderma lucidum', EN_LA_CAJA],
    benefits: ['Espuma cremosa', 'Con leche de cabra', 'Dos barras en la caja'],
    perfilIdeal: 'Para quien espera todo el día ese rato de agua caliente',
    momentoConsumo: 'El baño diario',
    ritual: ['En una jabonera que escurra, para que dure más', 'Una barra para su baño y otra para el de visitas'],
    combinacionSugerida: ['toothpaste'],
  },
  'toothpaste': {
    ...base,
    name: 'Gano Fresh, crema dental',
    price: 325,
    image: '/productos/mexico/toothpaste.png',
    presentacion: 'Tubo de 150 g',
    categoria: 'Cosmético',
    shortDescription: 'El beso antes de salir a la escuela y el de la vuelta. Una crema dental de menta con extracto de Ganoderma, en un tubo grande de 150 g que rinde para el baño de toda la familia.',
    taglineEstrategico: 'Menta fresca para el primer beso del día',
    usage: 'Cepíllese después de cada comida y enjuague. No la trague.',
    ingredients: ['Menta', 'Extracto de Ganoderma lucidum', EN_LA_CAJA],
    benefits: ['Sabor a menta', 'Tubo grande, de 150 g', 'Una sola para el baño de la casa'],
    perfilIdeal: 'Para quien habla de cerca todo el día',
    momentoConsumo: 'Después de cada comida',
    ritual: ['Un tubo en casa y otro en la oficina', 'De viaje, en la maleta documentada: pasa de los 100 ml de cabina'],
    combinacionSugerida: ['ganosoap'],
  },
}

export const LINEAS_MX: { id: string; nombre: string; ids: string[] }[] = [
  { id: 'cafe', nombre: 'Café, chocolate y cereal', ids: ['3-in-1', 'classic', 'tongkat-ali', 'schokolade', 'creal'] },
  { id: 'cuidado', nombre: 'Cuidado personal', ids: ['ganosoap', 'toothpaste'] },
]

/** Sin dato de cuál se pide más en México: la vitrina no pone el sello. */
export const MAS_PEDIDO_MX = ''

/** Pesos como se leen en México: «$435», «$18,270», «$21.75». */
export function pesosMexicanos(n: number): string {
  const [entero, dec] = (Math.round(n * 100) / 100).toFixed(2).split('.')
  return `$${entero.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}${dec === '00' ? '' : `.${dec}`}`
}

/** El descargo de las cinco bebidas. Es nuestro: no citarlo como leyenda oficial. */
export const DESCARGO_MX = 'Este producto no es un medicamento ni reemplaza una alimentación equilibrada. Lea los ingredientes y los alérgenos en la caja.'

/** El texto de «lo que tienen en común». */
export const HISTORIA_MX = 'Gano Excel nació en Malasia en 1995 y tiene empresa en México desde 2013. Sus cafés, su chocolate, su cereal, '
  + 'su jabón y su crema dental llevan el mismo ingrediente: el extracto de Ganoderma de Gano Excel.'

// ─── Preguntas ───────────────────────────────────────────────────────────────

const precio3en1 = productDataMX['3-in-1'].price

export const PREGUNTAS_MX: { p: string; r: string }[] = [
  {
    p: '¿Cuánto cuesta?',
    r: `Una caja de Gano Café 3 en 1 cuesta ${pesosMexicanos(precio3en1)}. Todos los precios están en pesos mexicanos, con IVA incluido, y son los de la lista 2026 de Gano Excel México. El envío va aparte.`,
  },
  {
    p: '¿Cómo pago y cómo recibo el pedido?',
    r: 'Lo arma aquí, lo envía por WhatsApp y acuerda con su distribuidor el pago y la entrega. Si llega por FedEx, tarda unos 7 días hábiles.',
  },
  {
    p: '¿Quién los trae a México?',
    r: 'Gexcel International México, S. de R.L. de C.V., la empresa de Gano Excel en el país, con oficinas en Ciudad de México, Colima y Mérida.',
  },
  {
    p: '¿Quién los fabrica?',
    r: 'Gano Excel, en Malasia: una empresa con 30 años y presencia en más de 60 países. Quien le atiende es un distribuidor independiente.',
  },
]
