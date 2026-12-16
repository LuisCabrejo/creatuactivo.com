/**
 * Copyright © 2026 CreaTuActivo.com
 * Todos los derechos reservados.
 *
 * LOS 14 PRODUCTOS DEL CATÁLOGO DE PERÚ — datos, sin presentación (12 dic 2026;
 * el jabón Kibnabalu y el ShokoRico entraron el 16 dic).
 *
 * Es el catálogo de un socio inscrito en Gano iTouch Perú (`private_users.pais =
 * 'PE'`, ver ../socio.ts); el primero, José Luis León. Se revisa con
 * /productos/{slug}?pais=pe. La vitrina es la misma de Colombia (page.tsx); lo que
 * cambia es esto, por catalogo.ts.
 *
 * DE DÓNDE SALE CADA COSA (las fuentes completas, en docs/gano/peru/ del Dashboard):
 *   · Los productos y el precio: el back office de Perú (peru.ganoitouch.biz,
 *     act11), leído el 12 dic 2026 con la cuenta de José Luis, y la lista oficial
 *     vigente desde el 19 dic 2025, que coincide. En dólares. La lista trae también
 *     un «P. Retail»; aquí va el del distribuidor, como en todos los países (Director,
 *     13 dic 2026). Gano suma el envío de Olva (US$ 4 hasta 8 productos), que no va
 *     aquí.
 *   · La presentación (sobres y gramos) se lee en la caja, en las fotos del back
 *     office, y coincide con la del registro sanitario. MochaRico (sobres de 18 g) y
 *     LatteRico (sobres de 15 g): la foto no muestra el peso, lo dio Gano iTouch Perú
 *     el 16 dic 2026. Kibnabalu: tubo de 150 g, como en Colombia (Director, 12 dic).
 *   · El PIOIR ShokoRico (16 dic 2026, pedido del Director): igual que el jabón, se
 *     vende según el stock de cada sede, a US$ 27 (lista oficial del 19 dic 2025).
 *     Registro DIGESA P2998126E/NAGNIO, que lo describe con crema no láctea, cacao
 *     y Ganoderma. Foto y tarjeta, las de Ecuador: la misma caja negra de la lista
 *     de Perú. Los sobres por caja no se han leído en Perú: la ficha no los dice.
 *   · El jabón Kibnabalu Transparent Soap (16 dic 2026): no está en la lista de
 *     pedidos en línea; Gano iTouch Perú lo vende según el stock de cada sede, a
 *     US$ 17. El Director pidió tenerlo en el catálogo; el socio confirma la
 *     disponibilidad con el call center antes de cobrarlo. Son 12 PV. La foto es la de Ecuador
 *     (la misma caja Kibnabalu de Gano iTouch).
 *   · El registro de cada alimento: la consulta pública de DIGESA, el 12 dic 2026.
 *     Los ocho están vigentes a nombre de Gano iTouch S.A.C. El C'real tiene dos
 *     registros vigentes; la caja que se vende lleva el I8900425E/NAGNIO (Gano
 *     iTouch Perú, 16 dic 2026), y es el que va. Los
 *     cosméticos se notifican ante DIGEMID, cuya consulta pública no cubre
 *     cosméticos (16 dic 2026): la ficha no muestra un número. Si un registro vence, se cambia aquí.
 *   · Qué lleva: la descripción del registro DIGESA y la ficha de gano-itouch.com.pe.
 *     Ninguna de las dos es la etiqueta completa: por eso la lista termina en «la
 *     lista completa está en la caja».
 *   · Las fotos: las del back office de Perú, recortadas. Las cajas del 3 en 1, el
 *     Café Negro y el Chocolate son las mismas de Bolivia, y los frascos Piel8Brillo
 *     los mismos de Chile: se usan esos recortes. La de Kibnabalu sale de
 *     gano-itouch.com.pe (la del back office es de 248 px).
 *
 * EL COPY VENDE CON LA ESCENA, EN PERUANO (13 dic 2026, Director: textos que causen
 * emociones, con los giros de cada país). La regla y los rótulos aprobados son los de
 * catalogo-ecuador.ts; aquí, el lonche, la chocolatada con panetón, la combi, la
 * garúa, la agüita de la noche y el pan con chicharrón. Siempre de usted.
 *
 * ⚠️ SIN DECLARACIONES DE SALUD NI NUTRICIONALES. El sitio de Gano Perú dice «línea
 * PIOIR sin azúcar», «cero azúcar», «impulso antioxidante», «encías sanas», «100 %
 * natural» y beneficios para los huesos y las defensas: nada de eso se importa (las
 * Políticas de Gano Perú, G.3, se lo prohíben también al distribuidor). Se dice lo
 * que trae la fórmula y se vende por el sabor, el aroma y el momento.
 *
 * Como Bolivia y Chile, el pedido no pasa por Queswa: el canal de WhatsApp
 * (src/lib/wa-pedido.ts) no conoce estos productos. Sale directo al WhatsApp del
 * socio, con el total en dólares (`mensajePedidoAlSocio`, catalogo-bolivia.ts).
 */

import type { Product } from './catalogo-datos'

/** La línea PIOIR y el RESkINE: alimentos con registro DIGESA y extracto de Ganoderma. */
const alimento = { goals: [] as string[], llevaGanoderma: true }
/** El cuidado personal: notificación de DIGEMID, sin número que citar. */
const cuidado = { invima: '', goals: [] as string[], llevaGanoderma: true, categoria: 'Cosmético' }

/** El registro, como lo lee la ficha: «· Registro DIGESA Q0400413E/NAGNIO». */
const digesa = (...registros: string[]) => `DIGESA ${registros.join(' e ')}`

/** La descripción de DIGESA y la del sitio no son la etiqueta: la lista termina aquí. */
const EN_LA_CAJA = 'La lista completa está en la caja'

export const productDataPE: Record<string, Product> = {
  'cafe-3-en-1': {
    ...alimento,
    invima: digesa('Q0400413E/NAGNIO'),
    name: 'PIOIR Café 3 en 1',
    price: 24,
    image: '/productos/peru/cafe-3-en-1.png',
    presentacion: 'Caja de 20 sobres de 21 g',
    categoria: 'Café',
    shortDescription: 'Todavía no suena el teléfono ni pasa la combi: solo el agua que hierve y el aroma que llega antes que la taza. Café, crema no láctea y extracto de Ganoderma en un sobre: solo falta el agua caliente.',
    taglineEstrategico: 'La primera taza del día, la que es solo suya',
    usage: 'Vacíe el contenido de un sobre en una taza, agregue agua caliente y mezcle.',
    ingredients: ['Café', 'Crema no láctea', 'Extracto de Ganoderma lucidum', EN_LA_CAJA],
    benefits: [
      'Cremoso desde el primer sorbo',
      'Listo en lo que hierve el agua',
      'Café, crema no láctea y extracto de Ganoderma; veinte sobres por caja',
    ],
    perfilIdeal: 'Para quien madruga y no perdona su cafecito con crema',
    momentoConsumo: 'A primera hora, antes de salir a la chamba',
    ritual: [
      'Con un pan con palta o un pan con chicharrón al lado, es desayuno completo',
      'Si lo prefiere más suave, un poquito más de agua',
      'Tómelo calientito, antes de que el día le gane',
    ],
    combinacionSugerida: ['cafe-negro', 'chocolate'],
  },
  'cafe-negro': {
    ...alimento,
    invima: digesa('Q0400823E/NAGNIO'),
    name: 'PIOIR Café Negro',
    price: 24,
    image: '/productos/peru/cafe-negro.png',
    presentacion: 'Caja de 30 sobres de 3 g',
    categoria: 'Café',
    shortDescription: 'Negro y sin nada que lo disfrace, como lo toma quien sabe de café. En el sobre, solo café y extracto de Ganoderma: el azúcar y la leche los decide usted.',
    taglineEstrategico: 'Para quien toma el café negro y no lo negocia',
    usage: 'Vacíe el contenido de un sobre en una taza, agregue agua caliente y mezcle.',
    ingredients: ['Café negro', 'Extracto de Ganoderma lucidum', EN_LA_CAJA],
    benefits: [
      'Sabor a café, sin crema ni azúcar',
      'Lo cargado lo decide usted: más o menos agua',
      'Solo café y extracto de Ganoderma; treinta sobres por caja',
    ],
    perfilIdeal: 'Para quien toma el café negro, o le pone el azúcar a su gusto',
    momentoConsumo: 'La mañana, y el cafecito de después del almuerzo',
    ritual: [
      'Un sobre por taza; para un café más cargado, menos agua',
      'Después del almuerzo, con la sobremesa todavía en la mesa',
      'Si un día lo quiere distinto, un chorrito de leche',
    ],
    combinacionSugerida: ['cafe-3-en-1', 'latterico'],
  },
  'latterico': {
    ...alimento,
    invima: digesa('P2997926E/NAGNIO'),
    name: 'PIOIR LatteRico',
    price: 26,
    image: '/productos/peru/latterico.png',
    presentacion: 'Caja de 20 sobres de 15 g',
    categoria: 'Café',
    shortDescription: 'El latte cremoso que pide cuando sale, ahora en la mesa de su casa, sin cafetera ni cola. Café, crema no láctea y extracto de Ganoderma: un sobre y agua caliente.',
    taglineEstrategico: 'La textura de cafetería, en su cocina',
    usage: 'Vacíe el contenido de un sobre en una taza, agregue agua caliente y mezcle.',
    ingredients: ['Crema no láctea', 'Café', 'Extracto de Ganoderma lucidum', EN_LA_CAJA],
    benefits: [
      'Cremoso y suave, como el de la cafetería',
      'Listo en segundos, sin cafetera',
      'Café, crema no láctea y extracto de Ganoderma; veinte sobres por caja',
    ],
    perfilIdeal: 'Para quien se da un gustito a media tarde',
    momentoConsumo: 'A la hora del lonche, cuando se merece una pausa',
    ritual: [
      'Con un alfajor o una tajada de keke al lado, el lonche está hecho',
      'Si lo prefiere más intenso, menos agua',
      'En su taza favorita, sin apuro',
    ],
    combinacionSugerida: ['mocharico', 'cafe-negro'],
  },
  'mocharico': {
    ...alimento,
    invima: digesa('P2998026E/NAGNIO'),
    name: 'PIOIR MochaRico',
    price: 26,
    image: '/productos/peru/mocharico.png',
    presentacion: 'Caja de 20 sobres de 18 g',
    categoria: 'Café',
    shortDescription: 'Para quien nunca ha podido elegir entre café y chocolate: el cacao le quita el filo al café y el café le quita lo empalagoso al chocolate. Con crema no láctea y extracto de Ganoderma, en un sobre.',
    taglineEstrategico: 'Café y chocolate, sin tener que elegir',
    usage: 'Vacíe el contenido de un sobre en una taza, agregue agua caliente y mezcle.',
    ingredients: ['Crema no láctea', 'Café', 'Cacao', 'Extracto de Ganoderma lucidum', EN_LA_CAJA],
    benefits: ['Café y cacao en la misma taza', 'Cremoso, sin cafetera', 'Café, cacao, crema no láctea y extracto de Ganoderma'],
    perfilIdeal: 'Para quien no elige entre café y chocolate',
    momentoConsumo: 'La tarde, cuando provoca algo dulce',
    ritual: [
      'Con leche caliente en vez de agua queda más cremoso',
      'Unas galletitas de la bodega al lado, y listo el lonche',
      'Para una tarde de garúa no hay mejor plan',
    ],
    combinacionSugerida: ['latterico', 'chocolate'],
  },
  'chocolate': {
    ...alimento,
    invima: digesa('G9850523E/NAGNIO'),
    name: 'PIOIR Chocolate',
    price: 27,
    image: '/productos/peru/chocolate.png',
    presentacion: 'Caja de 20 sobres de 30 g',
    categoria: 'Chocolate',
    shortDescription: 'La chocolatada de diciembre, sin esperar a diciembre: la taza que calienta las manos y junta a la familia en la mesa. Ya trae la crema, solo pide agua caliente. No lleva café: lo toman grandes y chicos.',
    taglineEstrategico: 'El chocolate caliente que junta a la familia',
    usage: 'Vacíe el contenido de un sobre en una taza, agregue agua caliente y mezcle.',
    ingredients: ['Cacao en polvo', 'Crema dulce sabor chocolate', 'Extracto de Ganoderma lucidum', EN_LA_CAJA],
    benefits: [
      'Cremoso: ya trae la crema, solo pide agua',
      'Sin café: lo toma toda la familia',
      'Cacao, crema dulce sabor chocolate y extracto de Ganoderma',
    ],
    perfilIdeal: 'Para quien prefiere el chocolate al café, y para la familia entera',
    momentoConsumo: 'Al final del día, o en una tarde de invierno',
    ritual: [
      'Con una tajada de panetón, es Navidad cualquier día del año',
      'En leche caliente queda más cremoso',
      'Tómelo despacio, cuando la casa por fin descansa',
    ],
    combinacionSugerida: ['mocharico', 'cafe-3-en-1'],
  },
  'shokorico': {
    ...alimento,
    invima: digesa('P2998126E/NAGNIO'),
    name: 'PIOIR ShokoRico',
    price: 27,
    image: '/productos/peru/shokorico.png',
    presentacion: 'Caja de sobres · según el stock de Gano iTouch Perú',
    categoria: 'Chocolate',
    shortDescription: 'Seis y media de la mañana, uniforme puesto y la mochila en la puerta: una taza de chocolate caliente antes del colegio y nadie pone mala cara. Cacao, crema no láctea y extracto de Ganoderma, sin café.',
    taglineEstrategico: 'El desayuno que los chicos no dejan',
    usage: 'Vacíe el contenido de un sobre en una taza, agregue agua o leche caliente y mezcle.',
    ingredients: ['Cacao', 'Crema no láctea', 'Extracto de Ganoderma lucidum', EN_LA_CAJA],
    benefits: [
      'Sabor a cacao, sin café',
      'En agua o en leche, como se tome en su casa',
      'Cacao, crema no láctea y extracto de Ganoderma',
    ],
    perfilIdeal: 'Para las familias con chicos, y para quien no toma café',
    momentoConsumo: 'El desayuno, antes del colegio o del trabajo',
    ritual: [
      'En leche caliente queda espeso, como lo piden los chicos',
      'Con un pan con mantequilla recién salido de la panadería',
      'El PIOIR Chocolate es su pariente: ese ya trae la crema dulce',
    ],
    combinacionSugerida: ['chocolate', 'creal-spirulina'],
  },
  'rooibos': {
    ...alimento,
    invima: digesa('Q3300120E/NAGNIO'),
    name: 'PIOIR Rooibos',
    price: 26,
    image: '/productos/peru/rooibos.png',
    presentacion: 'Caja de 20 bolsitas de 2 g',
    categoria: 'Infusión',
    shortDescription: 'La casa ya se apagó, la tele está bajita y queda una taza tibia entre las manos. Rooibos con Ganoderma, en bolsitas: aroma floral, sabor naturalmente dulce y nada de café.',
    taglineEstrategico: 'Su taza de la noche, la que no lleva café',
    usage: 'Ponga una bolsita en una taza y agregue agua caliente.',
    ingredients: ['Rooibos', 'Ganoderma lucidum', EN_LA_CAJA],
    benefits: [
      'Aroma floral y sabor naturalmente dulce',
      'No lleva café: va a cualquier hora',
      'Rooibos y Ganoderma; veinte bolsitas por caja',
    ],
    perfilIdeal: 'Para quien quiere algo calientito en la noche, sin café',
    momentoConsumo: 'En la noche, cuando la casa ya está tranquila',
    ritual: [
      'Como la agüita de anís de la noche, pero con otro sabor',
      'Déjela reposar unos minutos: el color rojizo le avisa cuándo',
      'Con una cucharadita de miel queda más dulce',
    ],
    combinacionSugerida: ['creal-spirulina', 'chocolate'],
  },
  'creal-spirulina': {
    ...alimento,
    invima: digesa('I8900425E/NAGNIO'),
    name: "PIOIR C'real Spirulina",
    price: 26,
    image: '/productos/peru/creal-spirulina.png',
    presentacion: 'Caja de 15 sobres de 30 g',
    categoria: 'Alimento',
    shortDescription: 'Esas mañanas en que el reloj corre, la combi no espera y aun así no quiere salir sin desayunar. Cereales de maíz, trigo y avena con espirulina y extracto de Ganoderma: un sobre, agua caliente y listo.',
    taglineEstrategico: 'El desayuno de quien sale temprano',
    usage: 'Vacíe el contenido de un sobre en una taza, agregue agua caliente y mezcle.',
    ingredients: ['Cereales (maíz, trigo y avena)', 'Crema no láctea', 'Azúcar', 'Espirulina', 'Extracto de Ganoderma lucidum', EN_LA_CAJA],
    benefits: [
      'Caliente y reconfortante, en un minuto',
      'Maíz, trigo y avena con espirulina',
      'Quince sobres por caja, para toda la familia',
    ],
    perfilIdeal: 'Para quien desayuna con prisa y quiere algo calientito',
    momentoConsumo: 'El desayuno, antes de salir',
    ritual: [
      'Con menos agua queda espeso, como la avena de la casa',
      'Con una fruta al lado, desayuno completo',
      'Se prepara mientras se alista: está listo antes que usted',
    ],
    combinacionSugerida: ['cafe-3-en-1', 'rooibos'],
  },
  'reskine': {
    ...alimento,
    invima: digesa('P2606323E/NAGNIO'),
    name: 'RESkINE Collagen Drink',
    price: 47,
    image: '/productos/peru/reskine.png',
    presentacion: 'Caja de 10 sobres de 25 ml',
    categoria: 'Alimento',
    shortDescription: 'Casi todo el colágeno es un polvo sin sabor que toca pasar rápido. Este es un sobre líquido con sabor a fresa, frambuesa y arándano, listo para tomar, que uno espera con ganas. Colágeno de pescado con betaglucanos de Ganoderma y quinua.',
    taglineEstrategico: 'El cuidado que se antoja',
    usage: 'Directo del sobre, sin agua ni vaso.',
    ingredients: [
      'Colágeno de pescado', 'Betaglucanos de Ganoderma lucidum', 'Quinua líquida', 'Concentrado de jugo de manzana',
      'Extracto de goji', 'Jugo de aloe vera', 'Espinaca en polvo', 'Sabor a fresa, frambuesa y arándano',
      'Contiene pescado', EN_LA_CAJA,
    ],
    benefits: [
      'Sabe a fresa, frambuesa y arándano',
      'Listo para tomar, directo del sobre',
      'Con quinua, manzana, goji, aloe y espinaca',
    ],
    perfilIdeal: 'Para quien quiere tomar colágeno y no soporta el que no sabe a nada',
    momentoConsumo: 'La mañana, o después de entrenar',
    ritual: [
      'Bien heladito es donde mejor sabe: guárdelo en la refrigeradora',
      'Un sobre al día; la caja rinde diez días',
      'Cabe en la cartera: se toma donde esté',
    ],
    combinacionSugerida: ['cafe-negro', 'rooibos'],
  },
  'kibnabalu-crema-dental': {
    ...cuidado,
    name: 'Kibnabalu · Crema dental',
    price: 16,
    image: '/productos/peru/kibnabalu-crema-dental.png',
    presentacion: 'Tubo de 150 g',
    shortDescription: 'Hablar de cerca, reírse sin taparse la boca, saludar con beso sin pensarlo dos veces. La crema dental Kibnabalu, con sabor a menta y extracto de Ganoderma, para grandes y chicos.',
    taglineEstrategico: 'Hablar de cerca, tranquilo',
    usage: 'Cepillado normal, dos o tres veces al día.',
    ingredients: ['Sabor a menta', 'Extracto de Ganoderma lucidum', 'La lista completa está en el envase'],
    benefits: [
      'Aliento fresco desde el primer cepillado',
      'Sabor a menta que gusta a grandes y chicos',
      'Con extracto de Ganoderma; tubo de 150 g',
    ],
    perfilIdeal: 'Para las familias que quieren una crema dental distinta para todos los días',
    momentoConsumo: 'Mañana y noche',
    ritual: [
      'La misma rutina de siempre, con otra crema en la mano',
      'Antes de la reunión o de la salida, una cepilladita y listo',
    ],
    combinacionSugerida: ['champu-piel-brillo', 'exfoliante-piel-brillo'],
  },
  'champu-piel-brillo': {
    ...cuidado,
    name: 'Shampoo Piel8Brillo',
    price: 16,
    image: '/productos/peru/champu-piel-brillo.png',
    presentacion: 'Frasco de 300 ml',
    shortDescription: 'Liviano, suelto y con ese brillo que se nota cuando le da el sol. Un shampoo para el lavado de todos los días, con aloe y extracto de Ganoderma; el acondicionador Piel8Brillo termina el trabajo.',
    taglineEstrategico: 'Un cabello que brilla',
    usage: 'Sobre el cabello mojado, masajee hasta hacer espuma y enjuague. Siga con el acondicionador.',
    ingredients: ['Extracto de hoja de aloe', 'Extracto de Ganoderma lucidum'],
    benefits: [
      'Limpia con suavidad, sin dejarlo áspero',
      'Para todo tipo de cabello',
      'Con aloe y extracto de Ganoderma; frasco de 300 ml',
    ],
    perfilIdeal: 'Para quien quiere el cabello limpio, suelto y con brillo',
    momentoConsumo: 'La ducha',
    ritual: [
      'Si el cabello está muy cargado, una segunda lavada',
      'Shampoo y acondicionador juntos: ahí se nota el brillo',
      'Termine con agua fresca',
    ],
    combinacionSugerida: ['acondicionador-piel-brillo', 'exfoliante-piel-brillo'],
  },
  'acondicionador-piel-brillo': {
    ...cuidado,
    name: 'Acondicionador Piel8Brillo',
    price: 16,
    image: '/productos/peru/acondicionador-piel-brillo.png',
    presentacion: 'Frasco de 300 ml',
    shortDescription: 'Sale de la ducha, pasa el peine y no encuentra un nudo: sin tirones, sin apuro. Una fórmula ligera con extracto de Ganoderma que deja el cabello suave y fácil de peinar.',
    taglineEstrategico: 'El peine pasa solo',
    usage: 'Después del shampoo, de medios a puntas. Deje un minuto y enjuague.',
    ingredients: ['Extracto de Ganoderma lucidum'],
    benefits: [
      'Se desenreda solo al salir de la ducha',
      'Fórmula ligera, que no deja peso',
      'Con extracto de Ganoderma; frasco de 300 ml',
    ],
    perfilIdeal: 'Para quien quiere el cabello suave sin pelearse con el peine',
    momentoConsumo: 'La ducha, después del shampoo',
    ritual: [
      'De medios a puntas, nunca en la raíz: así no deja peso',
      'Un minuto antes de enjuagar',
      'Termine con agua fresca: el brillo se nota más',
    ],
    combinacionSugerida: ['champu-piel-brillo', 'kibnabalu-crema-dental'],
  },
  'jabon-transparente': {
    ...cuidado,
    name: 'Kibnabalu Transparent Soap',
    price: 17,
    image: '/productos/peru/jabon-transparente.png',
    presentacion: 'Una barra, en su caja · según el stock de Gano iTouch Perú',
    shortDescription: 'Llega a la casa después de la combi y el polvo de la calle: agua tibia, espuma suave, y el día se va por el desagüe. Un jabón transparente con aloe vera y extracto de Ganoderma, de fragancia delicada.',
    taglineEstrategico: 'Agua tibia, espuma suave, y el día se va',
    usage: 'Sobre la piel húmeda, haga espuma y enjuague con agua tibia.',
    ingredients: ['Aloe vera', 'Extracto de Ganoderma lucidum', 'La lista completa está en el envase'],
    benefits: [
      'Espuma suave y fragancia delicada',
      'Deja la piel limpia, sin sensación áspera',
      'Con aloe vera y extracto de Ganoderma',
    ],
    perfilIdeal: 'Para quien quiere cerrar el día con la piel limpia y suave',
    momentoConsumo: 'Al llegar a la casa, y en la ducha de la mañana',
    ritual: [
      'Con agua tibia, nunca caliente',
      'Haga la espuma en las manos antes de llevarla a la piel',
      'Déjelo secar en una jabonera con escurridor: así le dura más',
    ],
    combinacionSugerida: ['exfoliante-piel-brillo', 'champu-piel-brillo'],
  },
  'exfoliante-piel-brillo': {
    ...cuidado,
    name: 'Exfoliante para la ducha Piel8Brillo',
    price: 16,
    image: '/productos/peru/exfoliante-piel-brillo.png',
    presentacion: 'Envase de 300 ml',
    shortDescription: 'Dos veces por semana, una ducha sin apuro: las partículas suaves se llevan lo que el jabón no alcanza y, al pasar la mano, la piel se siente lisa. Con extracto de Ganoderma.',
    taglineEstrategico: 'Una piel que se siente nueva',
    usage: 'Dos o tres veces por semana, sobre la piel húmeda, con movimientos circulares. Enjuague.',
    ingredients: ['Sílice hidratada (las partículas suaves)', 'Extracto de Ganoderma lucidum'],
    benefits: [
      'La piel lisa al tacto, desde la primera ducha',
      'Partículas suaves que no raspan',
      'Con extracto de Ganoderma; envase de 300 ml',
    ],
    perfilIdeal: 'Para quien quiere la piel suave sin tratamientos largos',
    momentoConsumo: 'Dos o tres duchas por semana',
    ritual: [
      'Sobre la piel húmeda, con movimientos circulares',
      'La noche antes de un compromiso o de una salida especial',
      'Después, el jabón transparente deja la piel suave',
    ],
    combinacionSugerida: ['jabon-transparente', 'champu-piel-brillo'],
  },
}

export const LINEAS_PE: { id: string; nombre: string; ids: string[] }[] = [
  { id: 'cafe', nombre: 'Café y chocolate', ids: ['cafe-3-en-1', 'cafe-negro', 'latterico', 'mocharico', 'chocolate', 'shokorico'] },
  { id: 'bebidas', nombre: 'Rooibos, cereal y colágeno', ids: ['rooibos', 'creal-spirulina', 'reskine'] },
  { id: 'cuidado', nombre: 'Cuidado personal', ids: ['kibnabalu-crema-dental', 'jabon-transparente', 'champu-piel-brillo', 'acondicionador-piel-brillo', 'exfoliante-piel-brillo'] },
]

/** Sin dato de cuál se pide más en Perú: la vitrina no pone el sello. */
export const MAS_PEDIDO_PE = ''

/** Dólares como se escriben en Perú: «US$ 24», «US$ 1,020», «US$ 47.50». */
export function dolaresPeru(n: number): string {
  const [entero, dec] = (Math.round(n * 100) / 100).toFixed(2).split('.')
  return `US$ ${entero.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}${dec === '00' ? '' : `.${dec}`}`
}

/** El texto de «lo que tienen en común». */
export const HISTORIA_PE = 'Gano Excel nació en Malasia en 1995 y está en Perú desde 2013 como Gano iTouch. Su línea PIOIR '
  + '(cafés, chocolate, rooibos y cereal) lleva el extracto de Ganoderma de Gano Excel, igual que su cuidado personal Piel8Brillo.'

// ─── Preguntas ───────────────────────────────────────────────────────────────

const precio3en1 = productDataPE['cafe-3-en-1'].price

export const PREGUNTAS_PE: { p: string; r: string }[] = [
  {
    p: '¿Cuánto cuesta?',
    r: `Una caja de Café 3 en 1 cuesta ${dolaresPeru(precio3en1)}. Todos los precios están en dólares y son los de la lista de Gano iTouch Perú.`,
  },
  {
    p: '¿Cómo pago y cómo recibo el pedido?',
    r: 'Lo arma aquí, lo envía por WhatsApp y acuerda con su distribuidor el pago y la entrega.',
  },
  {
    p: '¿Quién los trae a Perú?',
    r: 'Gano iTouch S.A.C., en Miraflores, Lima. Son productos importados. Los alimentos y bebidas tienen registro sanitario de DIGESA: el número está en la ficha de cada uno.',
  },
  {
    p: '¿Quién los fabrica?',
    r: 'Gano Excel, en Malasia: una empresa con 30 años y presencia en más de 60 países. Quien le atiende es un distribuidor independiente.',
  },
]
