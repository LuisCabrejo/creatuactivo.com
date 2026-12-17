/**
 * Copyright © 2026 CreaTuActivo.com
 * Todos los derechos reservados.
 *
 * LOS 17 PRODUCTOS DEL CATÁLOGO DE ECUADOR — datos, sin presentación (13 dic 2026).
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
 *   · El IVA lo confirmó el carrito de prueba del Director (13 dic 2026, cuenta de
 *     Adriana, sin finalizar): los 16 productos y los 6 paquetes del back office
 *     llevan el 15 %, también los de código NONE. Las cápsulas: 51,30 + 7,69 = 58,99
 *     (no 59).
 *   · La máquina Luvoco (16 dic 2026) es el código 997 del back office, «ESP1 GEN5
 *     LUVOCO Maquina»: 198,26 + 29,74 = 228,00 en el carrito (Director), 0 PV. Si el
 *     código trae cápsulas no está confirmado, y la ficha no las promete.
 *   · La presentación se lee en la caja, en la foto del back office de Ecuador:
 *     3 en 1, Café Negro y Chocolate son las cajas de Bolivia; el C'real dice «450 g
 *     (30 g x 15 sobres)»; las cápsulas, 90 por frasco (275 mg y 425 mg). MochaRico y
 *     LatteRico no tienen foto en el back office de Ecuador: se usan las cajas de
 *     Perú, que son las mismas. Las cajas de MochaRico, LatteRico y ShokoRico traen
 *     20 sobres en Ecuador (Director, 15 dic 2026).
 *   · Las fotos: los recortes de Perú y Bolivia, que son las mismas cajas
 *     (public/productos/ecuador). Luvoco, el recorte de Colombia: la misma caja de 15
 *     cápsulas que muestra el back office de Ecuador. Acondicionador y exfoliante, los
 *     frascos de Perú (en Ecuador la etiqueta dice «Hair Conditioner» y «Shower
 *     Scrub»). El jabón, la foto del sitio de Gano Ecuador (Kibnabalu, otra caja que
 *     la de Colombia y Chile).
 *     ShokoRico, la foto de la caja de Ecuador que hizo la sesión de ganocafe.online
 *     (sin el podio); RESkINE, la del back office de Ecuador (la caja gris, «Suplemento
 *     líquido con Colágeno…», no la blanca de Gano Plus), las dos recortadas.
 *   · Los registros salen de las bases de ARCSA (controlsanitario.gob.ec/base-de-datos,
 *     15 dic 2026). Las cápsulas tienen inscripción nueva: 583-PNE-0426 y 584-PNE-0426
 *     (los 337 y 338 vencieron el 9 nov 2026). El jabón y el acondicionador citan su
 *     notificación sanitaria (NSO). Los Rico y las Luvoco son alimentos, y su número,
 *     como el del exfoliante, está en la base de alimentos que no se puede bajar desde
 *     Colombia: sus fichas no lo citan hasta que Gano lo dé.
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
 * EL COPY VENDE CON LA ESCENA (13 dic 2026, Director: «deben ser textos que causen
 * emociones»). La regla es la de las Piezas de Bienestar del Dashboard (5 dic 2026):
 * primero lo que la persona quiere vivir y el dato al final, como permiso para
 * comprar; los rótulos de Luvoco, ShokoRico, RESkINE y el cuidado personal son los
 * aprobados allá (src/lib/productos-bienestar.ts). Escena, sabor, textura, ritual y
 * momento; nunca para qué sirve.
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

/** El cuidado personal: notificación sanitaria de cosmético, sin número que citar. */
const cuidado = { invima: '', goals: [] as string[], llevaGanoderma: true, categoria: 'Cosmético' }

/** Las cápsulas de café Luvoco: para la máquina Luvoco, sin número de registro publicado. */
const luvoco = {
  invima: '', goals: [] as string[], llevaGanoderma: true, categoria: 'Café en cápsula',
  presentacion: 'Caja de 15 cápsulas', usage: 'Una cápsula por espresso, en la máquina Luvoco.',
}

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
    shortDescription: 'La casa todavía en silencio, el agua que hierve y el aroma que llega antes que la taza. Café, crema no láctea y extracto de Ganoderma en un sobre: solo falta el agua caliente.',
    taglineEstrategico: 'La primera taza del día, la que es solo suya',
    usage: 'Vacíe el contenido de un sobre en una taza, agregue agua caliente y mezcle.',
    ingredients: ['Café', 'Crema no láctea', 'Extracto de Ganoderma lucidum', EN_LA_CAJA],
    benefits: ['Cremoso desde el primer sorbo', 'Listo en lo que hierve el agua', 'Café, crema no láctea y extracto de Ganoderma, en un sobre'],
    perfilIdeal: 'Para quien madruga y no perdona su café con crema',
    momentoConsumo: 'A primera hora, antes de que empiece el día',
    ritual: [
      'En taza grande y sin prisa: es el único momento del día que es solo suyo',
      'Con un poco menos de agua queda más cremoso',
      'Lleve unos sobres en la cartera: su café va a donde usted va',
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
    shortDescription: 'Negro y sin nada que lo disfrace, como lo toma quien sabe de café. En el sobre, solo café y extracto de Ganoderma: el azúcar y la leche los decide usted.',
    taglineEstrategico: 'Para quien toma el café negro y no lo negocia',
    usage: 'Vacíe el contenido de un sobre en una taza, agregue agua caliente y mezcle.',
    ingredients: ['Café negro', 'Extracto de Ganoderma lucidum', EN_LA_CAJA],
    benefits: ['Sabor a café, sin crema ni azúcar', 'Lo fuerte lo decide usted: más o menos agua', 'Solo café y extracto de Ganoderma; treinta sobres por caja'],
    perfilIdeal: 'Para quien toma el café negro, o le pone el azúcar a su gusto',
    momentoConsumo: 'La mañana, y el cafecito de después del almuerzo',
    ritual: [
      'Con poca agua sale cargado, como de cafetería',
      'Si lo quiere a su manera, la leche o el endulzante los pone usted',
      'Es el que se ofrece en la oficina: la caja rinde treinta tazas',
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
    shortDescription: 'El latte cremoso que pide cuando sale, ahora en la mesa de su casa, sin cafetera ni fila. Café, crema no láctea y extracto de Ganoderma: un sobre y agua caliente.',
    taglineEstrategico: 'La textura de cafetería, en su cocina',
    usage: 'Vacíe el contenido de un sobre en una taza, agregue agua caliente y mezcle.',
    ingredients: ['Crema no láctea', 'Café', 'Extracto de Ganoderma lucidum', EN_LA_CAJA],
    benefits: ['Cremoso y suave, como el de la cafetería', 'Listo en segundos, sin cafetera', 'Café, crema no láctea y extracto de Ganoderma'],
    perfilIdeal: 'Para quien se da un gusto a media tarde',
    momentoConsumo: 'A media mañana o a media tarde, cuando se merece una pausa',
    ritual: [
      'Bátalo unos segundos en la taza y sube la espuma',
      'Con menos agua queda más intenso',
      'Con una humita al lado, la tarde es otra',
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
    shortDescription: 'Para quien nunca ha podido elegir entre café y chocolate: el cacao le quita el filo al café y el café le quita lo empalagoso al chocolate. Con crema no láctea y extracto de Ganoderma, en un sobre.',
    taglineEstrategico: 'Café y chocolate, sin tener que elegir',
    usage: 'Vacíe el contenido de un sobre en una taza, agregue agua caliente y mezcle.',
    ingredients: ['Crema no láctea', 'Café', 'Cacao', 'Extracto de Ganoderma lucidum', EN_LA_CAJA],
    benefits: ['Café y cacao en la misma taza', 'Cremoso, sin cafetera', 'Café, cacao, crema no láctea y extracto de Ganoderma'],
    perfilIdeal: 'Para quien no elige entre café y chocolate',
    momentoConsumo: 'La tarde, cuando provoca algo dulce',
    ritual: [
      'Con leche caliente en vez de agua queda como de cafetería',
      'Una pizca de canela encima y la cocina huele a casa',
      'Con hielo, es el de los días de calor',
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
    shortDescription: 'La puerta se cierra, los zapatos se quedan en la entrada y la taza le calienta las manos. Un chocolate cremoso que solo pide agua caliente, porque ya trae la crema. No lleva café: es de toda la familia.',
    taglineEstrategico: 'El final del día, en una taza',
    usage: 'Vacíe el contenido de un sobre en una taza, agregue agua caliente y mezcle.',
    ingredients: ['Cacao', 'Crema no láctea', 'Extracto de Ganoderma lucidum', EN_LA_CAJA],
    benefits: ['Cremoso: ya trae la crema, solo pide agua', 'Sin café: lo toma toda la familia', 'Cacao, crema no láctea y extracto de Ganoderma'],
    perfilIdeal: 'Para quien prefiere el chocolate al café, y para la familia entera',
    momentoConsumo: 'Al final del día, o en la tarde fría',
    ritual: [
      'Tómelo despacio: es el cierre del día',
      'En leche caliente queda más espeso',
      'Con un trozo de queso fresco adentro, como en la Sierra',
    ],
    combinacionSugerida: ['shokorico', 'mocharico'],
  },
  'shokorico': {
    ...pioir,
    invima: '',
    name: 'PIOIR ShokoRico',
    price: 27,
    image: '/productos/ecuador/shokorico.png',
    presentacion: 'Caja de 20 sobres',
    categoria: 'Chocolate',
    shortDescription: 'Bigotes de chocolate en el desayuno y ese olor a cacao que junta a la familia en la mesa. Una mezcla de cacao en polvo con betaglucanos de Ganoderma, sin café: para los niños y para los grandes.',
    taglineEstrategico: 'El chocolate que piden los niños',
    usage: 'Vacíe el contenido de un sobre en una taza, agregue agua o leche caliente y mezcle.',
    ingredients: ['Cacao en polvo', 'Betaglucanos de Ganoderma', EN_LA_CAJA],
    benefits: ['Sabor a cacao, sin café', 'En leche o en agua, como se tome en su casa', 'Cacao en polvo con betaglucanos de Ganoderma'],
    perfilIdeal: 'Para las familias con niños, y para quien no toma café',
    momentoConsumo: 'El desayuno de los chicos, o la noche en casa',
    ritual: [
      'En leche caliente queda espeso, como lo piden los niños',
      'Con pan recién salido del horno, el desayuno se alarga',
      'El PIOIR Chocolate es su pariente cremoso: ese ya trae la crema',
    ],
    combinacionSugerida: ['chocolate', 'creal-spirulina'],
  },
  'creal-spirulina': {
    ...pioir,
    invima: arcsa('13199-ALE-0520'),
    name: "PIOIR C'real Spirulina",
    price: 26,
    image: '/productos/ecuador/creal-spirulina.png',
    presentacion: 'Caja de 15 sobres de 30 g',
    categoria: 'Alimento',
    shortDescription: 'Las mañanas en que el reloj corre y aun así no quiere salir sin desayunar. Cereales de maíz, trigo y avena con espirulina y extracto de Ganoderma: un sobre, agua caliente y listo.',
    taglineEstrategico: 'El desayuno de quien sale temprano',
    usage: 'Vacíe el contenido de un sobre en una taza, agregue agua caliente y mezcle.',
    ingredients: ['Cereales (maíz, trigo y avena)', 'Espirulina', 'Extracto de Ganoderma lucidum', EN_LA_CAJA],
    benefits: ['Caliente y reconfortante, en un minuto', 'Maíz, trigo y avena con espirulina', 'Quince sobres por caja'],
    perfilIdeal: 'Para quien desayuna con prisa y quiere algo caliente',
    momentoConsumo: 'El desayuno, antes de salir',
    ritual: [
      'Con menos agua queda espeso, como una colada',
      'Con fruta picada al lado, el desayuno está completo',
      'En leche caliente es el desayuno de los chicos',
    ],
    combinacionSugerida: ['cafe-3-en-1', 'shokorico'],
  },
  'capsulas-ganoderma': {
    ...pioir,
    invima: arcsa('583-PNE-0426'),
    name: 'PIOIR Cápsulas Ganoderma',
    price: 58.99,
    image: '/productos/ecuador/capsulas-ganoderma.png',
    presentacion: 'Frasco de 90 cápsulas',
    categoria: 'Cápsulas',
    shortDescription: 'Para quien ya hizo del Ganoderma parte de su día y lo quiere sin café ni bebida de por medio: una cápsula, un vaso de agua, y sigue con lo suyo. 275 mg de Ganoderma lucidum en polvo en cada una.',
    taglineEstrategico: 'Su hábito de cada día, en una cápsula',
    usage: 'Siga la dosis que indica el frasco.',
    ingredients: ['Ganoderma lucidum deshidratado en polvo: 275 mg por cápsula'],
    benefits: ['Sin preparar nada: va a donde usted vaya', 'Sin café ni bebida', '275 mg por cápsula; noventa por frasco'],
    perfilIdeal: 'Para quien ya conoce el Ganoderma y lo quiere solo',
    momentoConsumo: 'Con las comidas, a la misma hora',
    ritual: ['Déjelas junto a la taza del desayuno: así no se olvidan', 'Con agua, nunca con el café caliente', 'De viaje, unas cuantas en un pastillero'],
    combinacionSugerida: ['capsulas-excellium', 'cafe-negro'],
  },
  'capsulas-excellium': {
    ...pioir,
    invima: arcsa('584-PNE-0426'),
    name: 'PIOIR Cápsulas Excellium',
    price: 58.99,
    image: '/productos/ecuador/capsulas-excellium.png',
    presentacion: 'Frasco de 90 cápsulas',
    categoria: 'Cápsulas',
    shortDescription: 'Para quien ya conoce el Ganoderma y quiere ir un paso más allá: el micelio, el hongo joven, 425 mg en cada cápsula. Un vaso de agua con el desayuno, y listo.',
    taglineEstrategico: 'El Ganoderma joven, en cápsula',
    usage: 'Siga la dosis que indica el frasco.',
    ingredients: ['Micelio de Ganoderma lucidum deshidratado en polvo: 425 mg por cápsula'],
    benefits: ['Del micelio, el hongo joven', 'Sin preparar nada', '425 mg por cápsula; noventa por frasco'],
    perfilIdeal: 'Para quien ya toma Ganoderma y quiere conocer el micelio',
    momentoConsumo: 'Con el desayuno',
    ritual: ['Con el desayuno, a la misma hora cada día', 'Alterne con las Cápsulas Ganoderma si quiere conocer las dos', 'El frasco cabe en cualquier maleta de viaje'],
    combinacionSugerida: ['capsulas-ganoderma', 'cafe-3-en-1'],
  },
  'maquina-luvoco': {
    invima: '', goals: [], llevaGanoderma: false,
    name: 'Máquina Luvoco',
    price: 228,
    image: '/productos/ecuador/maquina-luvoco.png',
    presentacion: 'Máquina de espresso para cápsulas Luvoco',
    categoria: 'Electrodoméstico',
    shortDescription: 'Termina el almuerzo y nadie se levanta de la mesa: suena la máquina, llega el aroma y sale el primer espresso con su crema. Con bomba de 15 bares, para las tres cápsulas Luvoco.',
    taglineEstrategico: 'La cafetería, en su cocina',
    usage: 'Llene el depósito de agua, ponga una cápsula y presione el botón. Solo con cápsulas Luvoco.',
    ingredients: ['Máquina de espresso', 'Bomba de 15 bares', 'Compatible únicamente con cápsulas Luvoco'],
    benefits: ['El espresso con su crema, con solo presionar un botón', 'Se compra una vez; después, solo las cápsulas', 'Bomba de 15 bares, para el Suave, el Medio y el Fuerte'],
    perfilIdeal: 'Para quien quiere en casa el espresso de la cafetería',
    momentoConsumo: 'La mañana, la sobremesa y cuando llega visita',
    ritual: ['Empiece por el Medio: ni tan suave ni tan intenso', 'Pida con ella una caja de cápsulas y estrénela el mismo día', 'Cada cápsula es de un solo uso'],
    combinacionSugerida: ['luvoco-suave', 'luvoco-medio', 'luvoco-fuerte'],
  },
  'luvoco-suave': {
    ...luvoco,
    name: 'Luvoco Suave · 15 cápsulas',
    price: 24,
    image: '/productos/ecuador/luvoco-suave.png',
    shortDescription: 'Llega visita, suena la máquina y la sala se llena de aroma: el espresso que se sirve y todos piden otro. Café Arábica y Robusta de tueste claro, de acidez viva, para la máquina Luvoco.',
    taglineEstrategico: 'El que le gusta a todos',
    ingredients: ['Café Arábica y Robusta molido y tostado (tueste claro)', 'Extracto de Ganoderma lucidum', EN_LA_CAJA],
    benefits: ['Ligero al paladar, sin perder el aroma', 'Acidez viva y aroma limpio', 'Arábica y Robusta de tueste claro; quince cápsulas'],
    perfilIdeal: 'Para quien recibe visita, y para quien toma el café sin que le pese',
    momentoConsumo: 'La mañana, y cuando llega visita',
    ritual: ['Con un poco de leche espumada queda un cortado', 'En taza tibia, el aroma dura más', 'Una cápsula, un espresso'],
    combinacionSugerida: ['maquina-luvoco', 'luvoco-medio', 'latterico'],
  },
  'luvoco-medio': {
    ...luvoco,
    name: 'Luvoco Medio · 15 cápsulas',
    price: 24,
    image: '/productos/ecuador/luvoco-medio.png',
    shortDescription: 'Ni tan ligero que se pierda ni tan intenso que canse: el espresso de la mañana, el de después del almuerzo y el de la reunión. Arábica y Robusta de tueste medio, para la máquina Luvoco.',
    taglineEstrategico: 'El que nunca falla',
    ingredients: ['Café Arábica y Robusta molido y tostado (tueste medio)', 'Extracto de Ganoderma lucidum', EN_LA_CAJA],
    benefits: ['El punto justo entre suave e intenso', 'Solo o con un chorrito de leche', 'Arábica y Robusta de tueste medio; quince cápsulas'],
    perfilIdeal: 'Para quien toma varios espressos al día y quiere uno que no canse',
    momentoConsumo: 'Todo el día',
    ritual: ['El del diario: en la mañana y después del almuerzo', 'Sobre hielo y con un poco de azúcar morena, queda un shakerato', 'Si el Suave le resulta ácido, este es el suyo'],
    combinacionSugerida: ['maquina-luvoco', 'luvoco-fuerte', 'cafe-negro'],
  },
  'luvoco-fuerte': {
    ...luvoco,
    name: 'Luvoco Fuerte · 15 cápsulas',
    price: 24,
    image: '/productos/ecuador/luvoco-fuerte.png',
    shortDescription: 'Crema oscura, cuerpo denso y un amargo redondo: el espresso para arrancar temprano o para cerrar el almuerzo como se debe. Arábica y Robusta de tueste oscuro, para la máquina Luvoco.',
    taglineEstrategico: 'Un café con carácter',
    ingredients: ['Café Arábica y Robusta molido y tostado (tueste alto)', 'Extracto de Ganoderma lucidum', EN_LA_CAJA],
    benefits: ['Cuerpo denso y amargo redondo', 'Notas ahumadas del tueste oscuro', 'Arábica y Robusta de tueste alto; quince cápsulas'],
    perfilIdeal: 'Para quien lleva años tomando café y ya sabe lo que quiere',
    momentoConsumo: 'La mañana exigente, y después del almuerzo',
    ritual: ['Corto y sin azúcar es como mejor se aprecia', 'Con leche caliente queda un capuchino con cuerpo', 'Con una onza de chocolate amargo al lado'],
    combinacionSugerida: ['maquina-luvoco', 'luvoco-medio', 'chocolate'],
  },
  'jabon-transparente': {
    ...cuidado,
    invima: arcsa('NSOC04021-23EC'),
    name: 'Kibnabalu Transparent Soap',
    price: 17,
    image: '/productos/ecuador/jabon-transparente.png',
    presentacion: 'Una barra, en su caja',
    shortDescription: 'Al final del día, agua tibia y espuma suave: el polvo de la calle se va por el desagüe y la piel queda limpia y suave. Un jabón transparente con aloe vera y extracto de Ganoderma, de fragancia delicada.',
    taglineEstrategico: 'Agua tibia, espuma suave, y el día se va',
    usage: 'Sobre la piel húmeda, haga espuma y enjuague con agua tibia.',
    ingredients: ['Aloe vera', 'Extracto de Ganoderma lucidum', EN_LA_CAJA],
    benefits: ['Espuma suave y fragancia delicada', 'Deja la piel limpia, sin sensación áspera', 'Con aloe vera y extracto de Ganoderma'],
    perfilIdeal: 'Para quien quiere cerrar el día con la piel limpia y suave',
    momentoConsumo: 'Al final del día, y en la ducha de la mañana',
    ritual: ['Con agua tibia, nunca caliente', 'Haga la espuma en las manos antes de llevarla a la piel', 'Déjelo secar entre usos: así rinde más'],
    combinacionSugerida: ['exfoliante-piel-brillo', 'reskine'],
  },
  'acondicionador-piel-brillo': {
    ...cuidado,
    invima: arcsa('NSOC36157-20EC'),
    name: 'Acondicionador Piel8Brillo',
    price: 16,
    image: '/productos/ecuador/acondicionador-piel-brillo.png',
    presentacion: 'Frasco de 300 ml',
    shortDescription: 'Sale de la ducha, pasa el peine y no encuentra un nudo: sin tirones, sin apuro. Una fórmula ligera con extracto de Ganoderma que deja el cabello suave, con brillo y fácil de peinar.',
    taglineEstrategico: 'El peine pasa solo',
    usage: 'Después del shampoo, de medios a puntas. Deje un minuto y enjuague.',
    ingredients: ['Extracto de Ganoderma lucidum', EN_LA_CAJA],
    benefits: ['Se desenreda solo al salir de la ducha', 'Fórmula ligera, que no deja peso', 'Con extracto de Ganoderma; frasco de 300 ml'],
    perfilIdeal: 'Para quien quiere el cabello suave sin pelear con el peine',
    momentoConsumo: 'La ducha, después del shampoo',
    ritual: ['De medios a puntas, nunca en la raíz: así no deja peso', 'Un minuto antes de enjuagar', 'Termine con agua fresca: el brillo se nota más'],
    combinacionSugerida: ['exfoliante-piel-brillo', 'jabon-transparente'],
  },
  'exfoliante-piel-brillo': {
    ...cuidado,
    name: 'Exfoliante para la ducha Piel8Brillo',
    price: 16,
    image: '/productos/ecuador/exfoliante-piel-brillo.png',
    presentacion: 'Envase de 300 ml',
    shortDescription: 'Dos veces por semana, una ducha sin apuro: las partículas suaves se llevan lo que el jabón no alcanza y, al pasar la mano, la piel se siente lisa. Con extracto de Ganoderma.',
    taglineEstrategico: 'Una piel que se siente nueva',
    usage: 'Dos o tres veces por semana, sobre la piel húmeda, con movimientos circulares. Enjuague.',
    ingredients: ['Partículas suaves', 'Extracto de Ganoderma lucidum', EN_LA_CAJA],
    benefits: ['La piel lisa al tacto, desde la primera ducha', 'Partículas suaves que no raspan', 'Con extracto de Ganoderma; envase de 300 ml'],
    perfilIdeal: 'Para quien quiere la piel suave sin tratamientos largos',
    momentoConsumo: 'Dos o tres duchas por semana',
    ritual: ['Sobre la piel húmeda, con movimientos circulares', 'La noche antes de una ocasión especial', 'Después, el jabón transparente deja la piel suave'],
    combinacionSugerida: ['jabon-transparente', 'acondicionador-piel-brillo'],
  },
  'reskine': {
    ...pioir,
    invima: arcsa('23107-ALE-1123'),
    name: 'RESkINE Collagen Drink',
    price: 47,
    image: '/productos/ecuador/reskine.png',
    presentacion: 'Caja de 10 sachets de 25 ml',
    categoria: 'Alimento',
    shortDescription: 'Casi todo el colágeno es un polvo sin sabor que toca pasar rápido. Este es un sachet líquido de frutos rojos, listo para tomar, que uno espera con ganas. Colágeno con extractos de Ganoderma, quinua y djulis.',
    taglineEstrategico: 'El cuidado que se antoja',
    usage: 'Directo del sachet, sin agua ni vaso.',
    ingredients: ['Colágeno', 'Extracto de Ganoderma', 'Quinua', 'Djulis', 'Frutos rojos', EN_LA_CAJA],
    benefits: ['Sabe a frutos rojos', 'Listo para tomar, directo del sachet', 'Colágeno con extractos de Ganoderma, quinua, djulis y frutos rojos'],
    perfilIdeal: 'Para quien quiere tomar colágeno y no soporta el que no sabe a nada',
    momentoConsumo: 'La mañana, o después de entrenar',
    ritual: ['Bien frío es donde mejor sabe: guárdelo en la refrigeradora', 'Diez sachets por caja: uno cabe en la cartera y se toma donde esté', 'Por fuera, el jabón transparente y el exfoliante'],
    combinacionSugerida: ['jabon-transparente', 'exfoliante-piel-brillo'],
  },
}

/**
 * Los que se piden en el back office y no salen en el catálogo. Vacía desde el 13
 * dic 2026: ShokoRico y RESkINE entraron con su caja de Ecuador (ShokoRico, la foto
 * de ganocafe.online; RESkINE, la del back office de Ecuador, recortadas).
 */
export const PENDIENTES_EC: { nombre: string; idGano: number[]; conIva: number }[] = []

export const LINEAS_EC: { id: string; nombre: string; ids: string[] }[] = [
  { id: 'cafe', nombre: 'Café y chocolate', ids: ['cafe-3-en-1', 'cafe-negro', 'latterico', 'mocharico', 'chocolate', 'shokorico'] },
  { id: 'cereal-capsulas', nombre: 'Cereal, colágeno y cápsulas', ids: ['creal-spirulina', 'reskine', 'capsulas-ganoderma', 'capsulas-excellium'] },
  { id: 'luvoco', nombre: 'Café en cápsula Luvoco', ids: ['maquina-luvoco', 'luvoco-suave', 'luvoco-medio', 'luvoco-fuerte'] },
  { id: 'cuidado-personal', nombre: 'Cuidado personal', ids: ['jabon-transparente', 'acondicionador-piel-brillo', 'exfoliante-piel-brillo'] },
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
 * con registro PNE. Luvoco no es de la línea PIOIR ni trae leyenda en el sitio: va
 * sin ninguna. El cuidado personal no llega aquí (page.tsx lo salta por cosmético).
 */
export function descargoEcuador(p: Product): string {
  if (p.categoria === 'Café en cápsula' || p.categoria === 'Electrodoméstico') return ''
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
    r: 'Gano iTouch S.A., con matriz en Quito: los importa y los registra ante ARCSA.',
  },
  {
    p: '¿Quién los fabrica?',
    r: 'Gano Excel, en Malasia: una empresa con 30 años y presencia en más de 60 países. Quien le atiende es un distribuidor independiente.',
  },
]
