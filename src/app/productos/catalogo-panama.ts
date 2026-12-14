/**
 * Copyright © 2026 CreaTuActivo.com
 * Todos los derechos reservados.
 *
 * LOS 15 PRODUCTOS DEL CATÁLOGO DE PANAMÁ — datos, sin presentación (13 dic 2026).
 *
 * Es el catálogo de un socio inscrito en Gano iTouch Panamá (`private_users.pais =
 * 'PA'`, ver ../socio.ts); la primera, María de la Cruz Sánchez. Se revisa con
 * /productos/{slug}?pais=pa. La vitrina es la misma de Colombia (page.tsx); lo que
 * cambia es esto, por catalogo.ts.
 *
 * DE DÓNDE SALE CADA COSA (las fuentes completas, en docs/gano/panama/ del Dashboard):
 *   · Los productos, el precio y la presentación: la tienda de Gano iTouch Panamá
 *     (ganoitouchpanama.com), leída el 13 dic 2026. El back office de Panamá no
 *     tiene pedidos en línea. En dólares, sin impuesto (los recibos de 2024 lo traen
 *     en 0). El precio de la tienda es el del distribuidor: el Director lo confirmó
 *     el 13 dic 2026 en el checkout, con la sesión de la socia (los precios cuadran
 *     uno por uno). En 2024 el 3 en 1 costaba $22 al distribuidor y $29 al público.
 *   · Las fotos: las de Ecuador (public/productos/panama), que son las mismas cajas
 *     PIOIR, Luvoco, ShokoRico y RESkINE.
 *   · El Rooibos va como «No disponible» (Director, 13 dic 2026): la tienda lo tiene
 *     nuevo y agotado, a $26, sin puntos ni presentación. Se ve con su precio y no
 *     entra al carrito (`agotado`, catalogo-datos.ts). La presentación es la de Perú,
 *     que lo vende al mismo precio y coincide con Panamá en precio, puntos y caja de
 *     todo lo que venden los dos. La foto es la caja PIOIR de Perú: la de la tienda
 *     parece hecha por computador. Cuando llegue, se le quita `agotado`.
 *   · El Gano Plus entra con lo que confirmó el Director el 13 dic 2026: $189, 105 PV
 *     y 115 CV, y la caja de 45 sobres de 2 cápsulas (90 cápsulas). La foto es la caja
 *     de Estados Unidos, que no lleva nada propio de un país. Nada de lo que dice su
 *     ficha en la tienda («fortalecer tu sistema inmune») ni de los 392 mg de EE. UU.
 *   · Queda fuera la máquina Luvoco (sin puntos). Panamá no vende cuidado personal.
 *
 * EL COPY VENDE CON LA ESCENA, EN PANAMEÑO (13 dic 2026, Director: «deben ser textos
 * que causen emociones» y «me gusta que aplique regionalismos de cada país»). La
 * regla es la de las Piezas de Bienestar del Dashboard: primero lo que la persona
 * quiere vivir y el dato al final; los rótulos son los aprobados allá
 * (src/lib/productos-bienestar.ts). El tranque, la hojaldra, la fonda, el aguacero
 * de la tarde, el calor de casi todo el año, el frío de Boquete y Cerro Punta, los
 * pelaos y la familia que llega del interior. De usted y sin jerga gruesa.
 *
 * ⚠️ SIN DECLARACIONES DE SALUD NI NUTRICIONALES. Las fichas de la tienda hablan de
 * sistema inmune, longevidad, fatiga, función cerebral, «impulso antioxidante» y
 * «alto contenido de fibra y proteínas»: nada de eso se importa. Tampoco el «sin
 * azúcar» ni el «Sugar free» de Latte, Mocha y Shoko Rico. Lo que sí se dice es la
 * leyenda oficial (`descargoPanama`).
 *
 * Como Bolivia, Chile, Perú y Ecuador, el pedido no pasa por Queswa: sale directo al
 * WhatsApp del socio, con el total en dólares (`mensajePedidoAlSocio`,
 * catalogo-bolivia.ts).
 */

import type { Product } from './catalogo-datos'

/** La línea PIOIR: extracto de Ganoderma de Gano Excel, sin metas de salud. La tienda no publica el número de registro. */
const pioir = { invima: '', goals: [] as string[], llevaGanoderma: true }

/** Las cápsulas de café Luvoco: para la máquina Luvoco. */
const luvoco = {
  invima: '', goals: [] as string[], llevaGanoderma: true, categoria: 'Café en cápsula',
  presentacion: 'Caja de 15 cápsulas', usage: 'Una cápsula por espresso, en la máquina Luvoco.',
}

/** Las fichas de la tienda no son la etiqueta: la lista termina aquí. */
const EN_LA_CAJA = 'La lista completa está en la caja'

export const productDataPA: Record<string, Product> = {
  'cafe-3-en-1': {
    ...pioir,
    name: 'PIOIR Café 3 en 1',
    price: 24,
    image: '/productos/panama/cafe-3-en-1.png',
    presentacion: 'Caja de 20 sobres',
    categoria: 'Café',
    shortDescription: 'Antes del tranque y de los mensajes del trabajo: la casa todavía en silencio y el aroma que llega antes que la taza. Café, crema no láctea y extracto de Ganoderma en un sobre: solo falta el agua caliente.',
    taglineEstrategico: 'La primera taza del día, la que es solo suya',
    usage: 'Vacíe el contenido de un sobre en una taza, agregue agua caliente y mezcle.',
    ingredients: ['Café', 'Crema no láctea', 'Extracto de Ganoderma lucidum', EN_LA_CAJA],
    benefits: ['Cremoso desde el primer sorbo', 'Listo en lo que hierve el agua', 'Café, crema no láctea y extracto de Ganoderma, en un sobre'],
    perfilIdeal: 'Para quien madruga y no perdona su café con crema',
    momentoConsumo: 'A primera hora, antes de salir al tranque',
    ritual: [
      'En taza grande y sin prisa: es el único momento del día que es solo suyo',
      'Con una hojaldra recién hecha, el desayuno es otro',
      'Lleve unos sobres en la cartera: su café va a donde usted va',
    ],
    combinacionSugerida: ['cafe-negro', 'chocolate'],
  },
  'cafe-negro': {
    ...pioir,
    name: 'PIOIR Café Negro',
    price: 24,
    image: '/productos/panama/cafe-negro.png',
    presentacion: 'Caja de 30 sobres',
    categoria: 'Café',
    shortDescription: 'Negro y sin nada que lo disfrace, como lo toma quien sabe de café. En el sobre, solo café y extracto de Ganoderma: el azúcar y la leche los decide usted.',
    taglineEstrategico: 'Para quien toma el café negro y no lo negocia',
    usage: 'Vacíe el contenido de un sobre en una taza, agregue agua caliente y mezcle.',
    ingredients: ['Café negro', 'Extracto de Ganoderma lucidum', EN_LA_CAJA],
    benefits: ['Sabor a café, sin crema ni azúcar', 'Lo fuerte lo decide usted: más o menos agua', 'Solo café y extracto de Ganoderma; treinta sobres por caja'],
    perfilIdeal: 'Para quien toma el café negro, o le pone el azúcar a su gusto',
    momentoConsumo: 'La mañana, y el cafecito de las tres en la oficina',
    ritual: [
      'Con poca agua sale cargado, como el de la fonda',
      'Si lo quiere a su manera, la leche o el endulzante los pone usted',
      'Es el que se ofrece en la oficina: la caja rinde treinta tazas',
    ],
    combinacionSugerida: ['cafe-3-en-1', 'latterico'],
  },
  'latterico': {
    ...pioir,
    name: 'PIOIR LatteRico',
    price: 26,
    image: '/productos/panama/latterico.png',
    presentacion: 'Caja de 20 sobres',
    categoria: 'Café',
    shortDescription: 'El latte cremoso que se pide en la cafetería del mall, ahora en la mesa de su casa, sin fila y sin buscar parqueo. Café, crema no láctea y extracto de Ganoderma: un sobre y agua caliente.',
    taglineEstrategico: 'La textura de cafetería, en su cocina',
    usage: 'Vacíe el contenido de un sobre en una taza, agregue agua caliente y mezcle.',
    ingredients: ['Crema no láctea', 'Café', 'Extracto de Ganoderma lucidum', EN_LA_CAJA],
    benefits: ['Cremoso y suave, como el de la cafetería', 'Listo en segundos, sin cafetera', 'Café, crema no láctea y extracto de Ganoderma'],
    perfilIdeal: 'Para quien se da un gusto a media tarde',
    momentoConsumo: 'A media mañana o a media tarde, cuando se merece una pausa',
    ritual: [
      'Bátalo unos segundos en la taza y sube la espuma',
      'Con hielo y bien frío, es el de las tardes de calor',
      'Con menos agua queda más intenso',
    ],
    combinacionSugerida: ['mocharico', 'cafe-negro'],
  },
  'mocharico': {
    ...pioir,
    name: 'PIOIR MochaRico',
    price: 26,
    image: '/productos/panama/mocharico.png',
    presentacion: 'Caja de 20 sobres',
    categoria: 'Café',
    shortDescription: 'Para quien nunca ha podido elegir entre café y chocolate: el cacao le quita el filo al café y el café le quita lo empalagoso al chocolate. Con crema no láctea y extracto de Ganoderma, en un sobre.',
    taglineEstrategico: 'Café y chocolate, sin tener que elegir',
    usage: 'Vacíe el contenido de un sobre en una taza, agregue agua caliente y mezcle.',
    ingredients: ['Crema no láctea', 'Café', 'Cacao', 'Extracto de Ganoderma lucidum', EN_LA_CAJA],
    benefits: ['Café y cacao en la misma taza', 'Cremoso, sin cafetera', 'Café, cacao, crema no láctea y extracto de Ganoderma'],
    perfilIdeal: 'Para quien no elige entre café y chocolate',
    momentoConsumo: 'La tarde, cuando provoca algo dulce',
    ritual: [
      'Con hielo y leche fría es el de los días de calor, que aquí son casi todos',
      'Con leche caliente en vez de agua queda como de cafetería',
      'Una pizca de canela encima y la cocina huele a casa',
    ],
    combinacionSugerida: ['latterico', 'chocolate'],
  },
  'chocolate': {
    ...pioir,
    name: 'PIOIR Chocolate',
    price: 27,
    image: '/productos/panama/chocolate.png',
    presentacion: 'Caja de 20 sobres',
    categoria: 'Chocolate',
    shortDescription: 'Cae el aguacero de la tarde, la lluvia suena en el techo y la taza le calienta las manos. Un chocolate cremoso que solo pide agua caliente, porque ya trae la crema. No lleva café: es de toda la familia.',
    taglineEstrategico: 'El final del día, en una taza',
    usage: 'Vacíe el contenido de un sobre en una taza, agregue agua caliente y mezcle.',
    ingredients: ['Cacao', 'Crema no láctea', 'Extracto de Ganoderma lucidum', EN_LA_CAJA],
    benefits: ['Cremoso: ya trae la crema, solo pide agua', 'Sin café: lo toma toda la familia', 'Cacao, crema no láctea y extracto de Ganoderma'],
    perfilIdeal: 'Para quien prefiere el chocolate al café, y para la familia entera',
    momentoConsumo: 'Las tardes de aguacero, y al final del día',
    ritual: [
      'Tómelo despacio: es el cierre del día',
      'En leche caliente queda más espeso',
      'Si sube a Boquete o a Cerro Punta, es el que va en la maleta',
    ],
    combinacionSugerida: ['shokorico', 'mocharico'],
  },
  'shokorico': {
    ...pioir,
    name: 'PIOIR ShokoRico',
    price: 27,
    image: '/productos/panama/shokorico.png',
    presentacion: 'Caja de 20 sobres (360 g)',
    categoria: 'Chocolate',
    shortDescription: 'Bigotes de chocolate en el desayuno y los pelaos pidiendo otra taza antes de la escuela. Una mezcla de cacao en polvo con betaglucanos de Ganoderma, sin café: para los niños y para los grandes.',
    taglineEstrategico: 'El chocolate que piden los niños',
    usage: 'Vacíe el contenido de un sobre en una taza, agregue agua o leche y mezcle.',
    ingredients: ['Cacao en polvo', 'Betaglucanos de Ganoderma', EN_LA_CAJA],
    benefits: ['Sabor a cacao, sin café', 'En leche o en agua, como se tome en su casa', 'Cacao en polvo con betaglucanos de Ganoderma'],
    perfilIdeal: 'Para las familias con niños, y para quien no toma café',
    momentoConsumo: 'El desayuno de los niños, o la merienda al volver de la escuela',
    ritual: [
      'En leche caliente queda espeso, como lo piden los niños',
      'Con leche fría y hielo es la merienda de las tardes de calor',
      'El PIOIR Chocolate es su pariente cremoso: ese ya trae la crema',
    ],
    combinacionSugerida: ['chocolate', 'creal-spirulina'],
  },
  'creal-spirulina': {
    ...pioir,
    name: "PIOIR C'real Spirulina",
    price: 26,
    image: '/productos/panama/creal-spirulina.png',
    presentacion: 'Caja de 15 sobres',
    categoria: 'Alimento',
    shortDescription: 'Las mañanas en que hay que salir antes de que se arme el tranque y aun así no quiere irse sin desayunar. Cereales de maíz, trigo y avena con espirulina y extracto de Ganoderma: un sobre, agua caliente y listo.',
    taglineEstrategico: 'El desayuno de quien sale temprano',
    usage: 'Vacíe el contenido de un sobre en una taza, agregue agua caliente y mezcle.',
    ingredients: ['Cereales (maíz, trigo y avena)', 'Espirulina', 'Extracto de Ganoderma lucidum', EN_LA_CAJA],
    benefits: ['Caliente y reconfortante, en un minuto', 'Maíz, trigo y avena con espirulina', 'Quince sobres por caja'],
    perfilIdeal: 'Para quien desayuna con prisa y quiere algo caliente',
    momentoConsumo: 'El desayuno, antes de salir',
    ritual: [
      'Con menos agua queda espeso, como una crema de avena',
      'Con papaya o piña picada al lado, el desayuno está completo',
      'En leche caliente es el desayuno de los niños',
    ],
    combinacionSugerida: ['cafe-3-en-1', 'shokorico'],
  },
  'capsulas-ganoderma': {
    ...pioir,
    name: 'PIOIR Cápsulas Ganoderma',
    price: 59,
    image: '/productos/panama/capsulas-ganoderma.png',
    presentacion: 'Frasco de 90 cápsulas',
    categoria: 'Cápsulas',
    shortDescription: 'Para quien ya hizo del Ganoderma parte de su día y lo quiere sin café ni bebida de por medio: una cápsula, un vaso de agua, y sigue con lo suyo. Ganoderma lucidum en polvo, noventa cápsulas por frasco.',
    taglineEstrategico: 'Su hábito de cada día, en una cápsula',
    usage: 'Siga la dosis que indica el frasco.',
    ingredients: ['Ganoderma lucidum en polvo', EN_LA_CAJA],
    benefits: ['Sin preparar nada: va a donde usted vaya', 'Sin café ni bebida', 'Noventa cápsulas por frasco'],
    perfilIdeal: 'Para quien ya conoce el Ganoderma y lo quiere solo',
    momentoConsumo: 'Con las comidas, a la misma hora',
    ritual: ['Déjelas junto a la taza del desayuno: así no se olvidan', 'Con agua, nunca con el café caliente', 'Si se va para el interior el fin de semana, unas cuantas en un pastillero'],
    combinacionSugerida: ['capsulas-excellium', 'cafe-negro'],
  },
  'capsulas-excellium': {
    ...pioir,
    name: 'PIOIR Cápsulas Excellium',
    price: 59,
    image: '/productos/panama/capsulas-excellium.png',
    presentacion: 'Frasco de 90 cápsulas',
    categoria: 'Cápsulas',
    shortDescription: 'Para quien ya conoce el Ganoderma y quiere ir un paso más allá: el micelio, el hongo joven, en cápsula. Un vaso de agua con el desayuno, y listo. Noventa cápsulas por frasco.',
    taglineEstrategico: 'El Ganoderma joven, en cápsula',
    usage: 'Siga la dosis que indica el frasco.',
    ingredients: ['Micelio de Ganoderma lucidum en polvo', EN_LA_CAJA],
    benefits: ['Del micelio, el hongo joven', 'Sin preparar nada', 'Noventa cápsulas por frasco'],
    perfilIdeal: 'Para quien ya toma Ganoderma y quiere conocer el micelio',
    momentoConsumo: 'Con el desayuno',
    ritual: ['Con el desayuno, a la misma hora cada día', 'Alterne con las Cápsulas Ganoderma si quiere conocer las dos', 'El frasco cabe en cualquier maleta de viaje'],
    combinacionSugerida: ['capsulas-ganoderma', 'cafe-3-en-1'],
  },
  'gano-plus': {
    ...pioir,
    name: 'Gano Plus',
    price: 189,
    image: '/productos/panama/gano-plus.png',
    presentacion: 'Caja de 45 sobres de 2 cápsulas',
    categoria: 'Cápsulas',
    shortDescription: 'Un sobre rojo en el bolsillo de la camisa o en la cartera: dos cápsulas que van con usted del tranque de la mañana a la reunión de la tarde, sin cargar frasco. Extracto de Ganoderma en cápsula; noventa por caja.',
    taglineEstrategico: 'El Ganoderma que cabe en el bolsillo',
    usage: 'Siga la dosis que indica la caja.',
    ingredients: ['Extracto de Ganoderma lucidum', EN_LA_CAJA],
    benefits: ['En sobres de dos cápsulas, para llevar', 'Sin frasco y sin preparar nada', '45 sobres: noventa cápsulas por caja'],
    perfilIdeal: 'Para quien ya toma las cápsulas y las quiere llevar a todas partes',
    momentoConsumo: 'Con el almuerzo, donde le toque almorzar',
    ritual: [
      'Un sobre con el almuerzo, a la misma hora cada día',
      'Uno en la guantera o en la cartera, y no se le queda en la casa',
      'Para irse al interior, cuente los sobres de los días y listo',
    ],
    combinacionSugerida: ['capsulas-ganoderma', 'capsulas-excellium'],
  },
  'luvoco-suave': {
    ...luvoco,
    name: 'Luvoco Suave · 15 cápsulas',
    price: 24,
    image: '/productos/panama/luvoco-suave.png',
    shortDescription: 'Llega la familia del interior, suena la máquina y la sala se llena de aroma: el espresso que se sirve y todos piden otro. Café Arábica y Robusta de tueste claro, de acidez viva, para la máquina Luvoco.',
    taglineEstrategico: 'El que le gusta a todos',
    ingredients: ['Café Arábica y Robusta molido y tostado (tueste claro)', 'Extracto de Ganoderma lucidum', EN_LA_CAJA],
    benefits: ['Ligero al paladar, sin perder el aroma', 'Acidez viva y aroma limpio', 'Arábica y Robusta de tueste claro; quince cápsulas'],
    perfilIdeal: 'Para quien recibe visita, y para quien toma el café sin que le pese',
    momentoConsumo: 'La mañana, y cuando llega visita',
    ritual: ['Con un poco de leche espumada queda un cortado', 'En taza tibia, el aroma dura más', 'Una cápsula, un espresso'],
    combinacionSugerida: ['luvoco-medio', 'latterico'],
  },
  'luvoco-medio': {
    ...luvoco,
    name: 'Luvoco Medio · 15 cápsulas',
    price: 24,
    image: '/productos/panama/luvoco-medio.png',
    shortDescription: 'Ni tan ligero que se pierda ni tan intenso que canse: el espresso de la mañana, el de después del almuerzo y el de la reunión. Arábica y Robusta de tueste medio, para la máquina Luvoco.',
    taglineEstrategico: 'El que nunca falla',
    ingredients: ['Café Arábica y Robusta molido y tostado (tueste medio)', 'Extracto de Ganoderma lucidum', EN_LA_CAJA],
    benefits: ['El punto justo entre suave e intenso', 'Solo o con un chorrito de leche', 'Arábica y Robusta de tueste medio; quince cápsulas'],
    perfilIdeal: 'Para quien toma varios espressos al día y quiere uno que no canse',
    momentoConsumo: 'Todo el día',
    ritual: ['El del diario: en la mañana y después del almuerzo', 'Sobre hielo y con un poco de azúcar morena, para el calor del mediodía', 'Si el Suave le resulta ácido, este es el suyo'],
    combinacionSugerida: ['luvoco-fuerte', 'cafe-negro'],
  },
  'luvoco-fuerte': {
    ...luvoco,
    name: 'Luvoco Fuerte · 15 cápsulas',
    price: 24,
    image: '/productos/panama/luvoco-fuerte.png',
    shortDescription: 'Crema oscura, cuerpo denso y un amargo redondo: el espresso para arrancar temprano o para cerrar el almuerzo como se debe. Arábica y Robusta de tueste oscuro, para la máquina Luvoco.',
    taglineEstrategico: 'Un café con carácter',
    ingredients: ['Café Arábica y Robusta molido y tostado (tueste alto)', 'Extracto de Ganoderma lucidum', EN_LA_CAJA],
    benefits: ['Cuerpo denso y amargo redondo', 'Notas ahumadas del tueste oscuro', 'Arábica y Robusta de tueste alto; quince cápsulas'],
    perfilIdeal: 'Para quien lleva años tomando café y ya sabe lo que quiere',
    momentoConsumo: 'La mañana exigente, y después del almuerzo',
    ritual: ['Corto y sin azúcar es como mejor se aprecia', 'Con leche caliente queda un capuchino con cuerpo', 'Con un pedacito de chocolate amargo al lado'],
    combinacionSugerida: ['luvoco-medio', 'chocolate'],
  },
  'reskine': {
    ...pioir,
    name: 'RESkINE Collagen Drink',
    price: 47,
    image: '/productos/panama/reskine.png',
    presentacion: 'Caja de 10 sachets',
    categoria: 'Alimento',
    shortDescription: 'Casi todo el colágeno es un polvo sin sabor que toca pasar rápido. Este es un sachet líquido de frutos rojos, listo para tomar, que uno espera con ganas. Colágeno con extractos de Ganoderma, quinua y djulis.',
    taglineEstrategico: 'El cuidado que se antoja',
    usage: 'Directo del sachet, sin agua ni vaso.',
    ingredients: ['Colágeno', 'Extracto de Ganoderma', 'Quinua', 'Djulis', 'Frutos rojos', EN_LA_CAJA],
    benefits: ['Sabe a frutos rojos', 'Listo para tomar, directo del sachet', 'Colágeno con extractos de Ganoderma, quinua, djulis y frutos rojos'],
    perfilIdeal: 'Para quien quiere tomar colágeno y no soporta el que no sabe a nada',
    momentoConsumo: 'La mañana, o después de entrenar',
    ritual: ['Bien frío es donde mejor sabe: guárdelo en la refrigeradora', 'Uno cabe en la cartera y se toma donde esté, sin agua ni vaso', 'Después de caminar por la Cinta Costera, uno bien frío'],
    combinacionSugerida: ['creal-spirulina', 'latterico'],
  },
  'rooibos': {
    ...pioir,
    agotado: true,
    name: 'PIOIR Rooibos',
    price: 26,
    image: '/productos/panama/rooibos.png',
    presentacion: 'Caja de 20 bolsas de té',
    categoria: 'Infusión',
    shortDescription: 'Pasó el aguacero, la casa quedó en silencio y hay una taza tibia entre las manos. Rooibos con extracto de Ganoderma, en bolsitas: rojizo como el saril de diciembre, de aroma floral y sin nada de café.',
    taglineEstrategico: 'Su taza de la noche, la que no lleva café',
    usage: 'Ponga una bolsita en una taza y agregue agua caliente.',
    ingredients: ['Rooibos', 'Extracto de Ganoderma lucidum', EN_LA_CAJA],
    benefits: ['Aroma floral y color rojizo', 'No lleva café: va a cualquier hora', 'Rooibos y extracto de Ganoderma, en bolsitas'],
    perfilIdeal: 'Para quien quiere algo calientito en la noche, sin café',
    momentoConsumo: 'En la noche, cuando la casa ya está tranquila',
    ritual: [
      'Déjelo reposar unos minutos: el color rojizo le avisa cuándo',
      'Con una cucharadita de miel, para endulzar la noche',
      'Frío, con hielo y limón, para las tardes de calor',
    ],
    combinacionSugerida: ['chocolate', 'creal-spirulina'],
  },
}

export const LINEAS_PA: { id: string; nombre: string; ids: string[] }[] = [
  { id: 'cafe', nombre: 'Café y chocolate', ids: ['cafe-3-en-1', 'cafe-negro', 'latterico', 'mocharico', 'chocolate', 'shokorico'] },
  { id: 'cereal-capsulas', nombre: 'Cereal, colágeno, cápsulas y rooibos', ids: ['creal-spirulina', 'reskine', 'capsulas-ganoderma', 'capsulas-excellium', 'gano-plus', 'rooibos'] },
  { id: 'luvoco', nombre: 'Café en cápsula Luvoco', ids: ['luvoco-suave', 'luvoco-medio', 'luvoco-fuerte'] },
]

/** Sin dato de cuál se pide más en Panamá: la vitrina no pone el sello. */
export const MAS_PEDIDO_PA = ''

/** Dólares como se leen en Panamá: «$24», «$1,000», «$47.50». */
export function dolaresPanama(n: number): string {
  const [entero, dec] = (Math.round(n * 100) / 100).toFixed(2).split('.')
  return `$${entero.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}${dec === '00' ? '' : `.${dec}`}`
}

/**
 * La leyenda de la ficha: la que Gano iTouch Panamá pone en su servilleta y en sus
 * fichas. La llevan la línea PIOIR y RESkINE; Luvoco no es suplemento: va sin ella.
 */
export function descargoPanama(p: Product): string {
  if (p.categoria === 'Café en cápsula') return ''
  return 'Nuestros productos de suplemento dietario no son medicamentos y no suplen una alimentación equilibrada.'
}

/** El texto de «lo que tienen en común». */
export const HISTORIA_PA = 'Gano Excel nació en Malasia en 1995 y está en Panamá desde 2015 como Gano iTouch. Su línea PIOIR '
  + '(cafés, chocolate, cereal y cápsulas) lleva el extracto de Ganoderma de Gano Excel. En el café y el chocolate se disuelve '
  + 'por completo: no queda nada en el fondo de la taza.'

// ─── Preguntas ───────────────────────────────────────────────────────────────

const precio3en1 = productDataPA['cafe-3-en-1'].price

export const PREGUNTAS_PA: { p: string; r: string }[] = [
  {
    p: '¿Cuánto cuesta?',
    r: `Una caja de Café 3 en 1 cuesta ${dolaresPanama(precio3en1)}. Todos los precios están en dólares y son los de la lista de Gano iTouch Panamá.`,
  },
  {
    p: '¿Cómo pago y cómo recibo el pedido?',
    r: 'Lo arma aquí, lo envía por WhatsApp y acuerda con su distribuidor el pago y la entrega.',
  },
  {
    p: '¿Quién los trae a Panamá?',
    r: 'Gano iTouch Panamá Corp., con sucursales en la Ciudad de Panamá, Santiago de Veraguas y David: los importa, y todos sus productos cuentan con Registro Sanitario.',
  },
  {
    p: '¿Quién los fabrica?',
    r: 'Gano Excel, en Malasia: una empresa con 30 años y presencia en más de 60 países. Quien le atiende es un distribuidor independiente.',
  },
]
