/**
 * Copyright © 2026 CreaTuActivo.com
 * Todos los derechos reservados.
 *
 * LOS 8 PRODUCTOS DEL CATÁLOGO DE CHILE — datos, sin presentación (7 dic 2026).
 *
 * Es el catálogo de un socio inscrito en Gano iTouch Chile (`private_users.pais =
 * 'CL'`, ver ../socio.ts), y se revisa con /productos/{slug}?pais=cl. La vitrina
 * es la misma de Colombia (page.tsx); lo que cambia es esto, por catalogo.ts.
 *
 * DE DÓNDE SALE CADA COSA:
 *   · Los productos, el precio y los PV: la «Lista nueva de precios» de Gano
 *     iTouch Chile, vigente desde el 19 de mayo de 2025, que el Director trajo el
 *     7 dic 2026. El precio está en pesos chilenos. PV y CV por caja: ClassiRico y
 *     LatteRico 16 / 15,1; ShokoRico 16 / 15,7; Gano Fresh 11 / 9,6; Transparent
 *     Soap 12 / 10; los tres Piel&Brillo 11 / 9. Si Gano publica una lista más
 *     nueva, se cambian aquí.
 *   · Los tres Ganocafé: nombre, preparación e ingredientes, de su ficha en
 *     ganoitouch.cl (/cafe-3/, /latte/, /shokorico/); sobres y gramos, de la caja
 *     en la foto oficial de ese sitio. La ficha del LatteRico dice «polvo de fruta
 *     (0.73%)»; la caja dice «Café Premezclado con Trufa», como la del ClassiRico,
 *     y aquí va «trufa en polvo».
 *     ⚠️ No se copian de Brasil: allá el Clássico trae 20 sobres; aquí, 30.
 *   · El cuidado personal no tiene ficha en ganoitouch.cl. Es el mismo producto de
 *     Gano Excel que en Colombia: las fotos son los recortes de la vitrina de allá
 *     (public/productos/_set/limpios), y la presentación (100 g, 300 ml) y el
 *     «extracto de Ganoderma» se leen en el envase. Los 150 g del Gano Fresh salen
 *     de la ficha colombiana. Los registros INVIMA de Colombia no se citan.
 *   · Pago, retiro y envío (17 dic 2026): contrato 2025, cl. 16, público. Los días de
 *     despacho y los medios de pago de las Políticas son del back office: no se citan.
 *     El peso del Gano Fresh y la papaya del jabón vienen de Colombia y no se leen en el
 *     envase chileno: pedidos a Gano iTouch Chile (Dashboard docs/gano/chile/README.md).
 *   · El volante de Gano iTouch Chile («Oportunidad de negocio») dice que los
 *     productos tienen autorización de uso y disposición de la SEREMI. No publica
 *     un número de registro: la ficha no muestra uno.
 *
 * EL COPY VENDE CON LA ESCENA, EN CHILENO (13 dic 2026, Director: textos que causen
 * emociones, con los giros de cada país). La regla y los rótulos aprobados son los de
 * catalogo-ecuador.ts; aquí, la once, la marraqueta con palta, la pega, las
 * sopaipillas del día de lluvia, regalonear y el calefón. Siempre de usted.
 *
 * ⚠️ SIN DECLARACIONES DE SALUD NI NUTRICIONALES. Las fichas de ganoitouch.cl
 * traen «beneficios para la salud», «bajo en calorías», «libre de colesterol»,
 * «sin azúcar refinada añadida», «apto para personas con obesidad», «liberarte del
 * estrés» y «te mantiene con energía»: nada de eso se importa. En Chile la Ley
 * 20.606 reglamenta los descriptores nutricionales («sin azúcar», «bajo en…»), y
 * el resto son promesas sobre el cuerpo. Se dice lo que trae la fórmula («solo
 * café y trufa en polvo») y se vende por el sabor, el aroma y el momento.
 *
 * En Chile la línea de café no lleva Ganoderma: es trufa en polvo, como en Brasil.
 * La «trufa» es el hongo comestible, no el bombón: lo aclara una pregunta.
 *
 * Como Bolivia, el pedido no pasa por Queswa: el canal de WhatsApp
 * (src/lib/wa-pedido.ts) no conoce estos productos. Sale directo al WhatsApp del
 * socio, con el total en pesos chilenos (`mensajePedidoAlSocio`, catalogo-bolivia.ts).
 */

import type { Product } from './catalogo-datos'

/** La línea de café: sin registro que citar en la ficha y sin Ganoderma. */
const cafe = { invima: '', goals: [] as string[], llevaGanoderma: false, categoria: 'Café' }
/** El cuidado personal: el envase dice «con extracto de Ganoderma». */
const cuidado = { invima: '', goals: [] as string[], llevaGanoderma: true, categoria: 'Cosmético' }

export const productDataCL: Record<string, Product> = {
  'classirico': {
    ...cafe,
    name: 'Ganocafé ClassiRico Truffle',
    price: 27000,
    image: '/productos/chile/classirico.png',
    presentacion: 'Caja de 30 sobres de 3 g',
    shortDescription: 'El cafecito de la mañana antes de partir a la pega, pero con algo distinto: el aroma de la trufa aparece apenas cae el agua caliente. En el sobre, solo café y trufa en polvo; el azúcar y la leche los pone usted.',
    taglineEstrategico: 'Su café negro de siempre, con aroma de trufa',
    usage: 'Vierta un sobre en una taza, agregue 100 ml de agua caliente y revuelva.',
    ingredients: ['Café instantáneo en polvo', 'Trufa en polvo (3,67 %)'],
    benefits: [
      'El aroma de la trufa, desde el primer sorbo',
      'Solo café y trufa en polvo',
      'Treinta sobres por caja; listo al tiro con agua caliente',
    ],
    perfilIdeal: 'Para quien toma café negro todos los días y quiere sorprenderse con la taza',
    momentoConsumo: 'La mañana, y el cafecito de después de almuerzo',
    ritual: [
      'Con una marraqueta con palta al lado, el desayuno está hecho',
      'Sienta el aroma antes del primer sorbo: ahí aparece la trufa',
      'Para un café más cargado, menos agua',
    ],
    combinacionSugerida: ['latterico', 'shokorico'],
  },
  'latterico': {
    ...cafe,
    name: 'Ganocafé LatteRico Truffle',
    price: 27000,
    image: '/productos/chile/latterico.png',
    presentacion: 'Caja de 20 sobres de 15 g',
    shortDescription: 'La hora de once, con el pan tibio en la mesa y una taza cremosa que calienta las manos. Un café con leche en un sobre, con café, leche y trufa en polvo: solo pide agua caliente.',
    taglineEstrategico: 'El café con leche de la once, listo en un sobre',
    usage: 'Vierta un sobre en una taza, agregue 250 ml de agua caliente y revuelva.',
    ingredients: [
      'Sólidos de jarabe de glucosa', 'Café instantáneo en polvo', 'Grasa vegetal (palma)',
      'Leche descremada en polvo', 'Leche en polvo', 'Trufa en polvo (0,73 %)',
      'Contiene leche. Puede contener soja, trigo y cebada',
    ],
    benefits: ['Cremoso, como el de la cafetería', 'Café, leche y trufa en un solo sobre', 'Veinte sobres por caja'],
    perfilIdeal: 'Para quien no perdona su café con leche a la hora de once',
    momentoConsumo: 'A media mañana o a la hora de once',
    ritual: [
      'Con una hallulla con mantequilla o un pan amasado recién salido',
      'Si lo prefiere más intenso, menos agua',
      'En su tazón de siempre, sin apuro',
    ],
    combinacionSugerida: ['classirico', 'shokorico'],
  },
  'shokorico': {
    ...cafe,
    categoria: 'Chocolate',
    name: 'Ganocafé ShokoRico Truffle',
    price: 28000,
    image: '/productos/chile/shokorico.png',
    presentacion: 'Caja de 20 sobres de 23 g',
    shortDescription: 'Bigotes de chocolate en la once y ese olor a cacao que junta a la familia en la mesa. Cacao, leche y trufa en polvo, en un sobre: no lleva café, así que lo toman los chiquillos y los grandes.',
    taglineEstrategico: 'El chocolate que piden los niños',
    usage: 'Vierta un sobre en una taza, agregue 250 ml de agua caliente y revuelva.',
    ingredients: [
      'Sólidos de jarabe de glucosa', 'Grasa vegetal (palma)', 'Cacao en polvo',
      'Leche desnatada en polvo', 'Extracto de malta', 'Trufa en polvo (0,48 %)',
      'Contiene leche y cebada. Puede contener soja y trigo',
    ],
    benefits: [
      'Cremoso: ya trae la leche, solo pide agua',
      'Sin café: lo toma toda la familia',
      'Cacao, leche y trufa en polvo; veinte sobres por caja',
    ],
    perfilIdeal: 'Para las familias con niños, y para quien no toma café',
    momentoConsumo: 'La once, o una noche de invierno en la casa',
    ritual: [
      'Un día de lluvia, con sopaipillas, no hay mejor panorama',
      'Con leche caliente en vez de agua queda más espeso',
      'Para regalonear a los chiquillos cuando llegan del colegio',
    ],
    combinacionSugerida: ['latterico', 'classirico'],
  },
  'gano-fresh': {
    ...cuidado,
    name: 'Gano Fresh · Crema dental',
    price: 16000,
    image: '/productos/chile/gano-fresh.png',
    presentacion: 'Tubo de 150 g',
    shortDescription: 'Hablar de cerca, reírse sin taparse la boca, saludar de beso sin pensarlo dos veces. La crema dental de la casa, con menta fresca y extracto de Ganoderma, para grandes y chicos.',
    taglineEstrategico: 'Hablar de cerca, tranquilo',
    usage: 'Cepillado normal, dos o tres veces al día.',
    ingredients: ['Menta', 'Extracto de Ganoderma lucidum'],
    benefits: [
      'Aliento fresco desde el primer cepillado',
      'Sabor a menta que gusta a grandes y chicos',
      'Con extracto de Ganoderma; tubo de 150 g',
    ],
    perfilIdeal: 'Para las familias que quieren una crema dental distinta para todos los días',
    momentoConsumo: 'Mañana y noche',
    ritual: [
      'La misma rutina de siempre, con otra crema en la mano',
      'Antes de la reunión de la pega, una lavada de dientes y listo',
    ],
    combinacionSugerida: ['jabon-transparente', 'champu-piel-brillo'],
  },
  'jabon-transparente': {
    ...cuidado,
    name: 'Gano Transparent Soap',
    price: 17000,
    image: '/productos/chile/jabon-transparente.png',
    presentacion: 'Barra de 100 g',
    shortDescription: 'Llega a la casa, agua fresca en la cara y el día se va: el smog, el Metro y el maquillaje se van por el lavamanos, y la cara queda suave. Un jabón facial con papaya, aloe vera y extracto de Ganoderma, de fragancia suave.',
    taglineEstrategico: 'Se quita el día de la cara',
    usage: 'Sobre el rostro húmedo, con movimientos suaves. Enjuague con agua tibia.',
    ingredients: ['Extracto de papaya', 'Extracto de aloe vera', 'Extracto de Ganoderma lucidum'],
    benefits: ['Limpia sin dejar la piel tirante', 'Con papaya, aloe vera y extracto de Ganoderma', 'Fragancia suave; barra de 100 g'],
    perfilIdeal: 'Para quien quiere cerrar el día con la cara limpia y suave',
    momentoConsumo: 'Al llegar a la casa, y en la mañana',
    ritual: [
      'Con agua tibia, nunca caliente',
      'Haga la espuma en las manos antes de llevarla a la cara',
      'Guárdelo seco entre usos para que rinda más',
    ],
    combinacionSugerida: ['exfoliante-piel-brillo', 'gano-fresh'],
  },
  'champu-piel-brillo': {
    ...cuidado,
    name: 'Shampoo Piel&Brillo',
    price: 16000,
    image: '/productos/chile/champu-piel-brillo.png',
    presentacion: 'Frasco de 300 ml',
    shortDescription: 'Liviano, suelto y con ese brillo que se nota cuando le da el sol. Un shampoo para el lavado de todos los días, con aloe y extracto de Ganoderma; el acondicionador Piel&Brillo termina el trabajo.',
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
      'Termine con agua fresca, aunque el calefón tiente',
    ],
    combinacionSugerida: ['acondicionador-piel-brillo', 'exfoliante-piel-brillo'],
  },
  'acondicionador-piel-brillo': {
    ...cuidado,
    name: 'Acondicionador Piel&Brillo',
    price: 16000,
    image: '/productos/chile/acondicionador-piel-brillo.png',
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
    combinacionSugerida: ['champu-piel-brillo', 'jabon-transparente'],
  },
  'exfoliante-piel-brillo': {
    ...cuidado,
    name: 'Exfoliante Corporal Piel&Brillo',
    price: 16000,
    image: '/productos/chile/exfoliante-piel-brillo.png',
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
      'La noche antes de un matrimonio o de una salida especial',
      'Después, el shampoo y el acondicionador cierran la ducha',
    ],
    combinacionSugerida: ['champu-piel-brillo', 'jabon-transparente'],
  },
}

export const LINEAS_CL: { id: string; nombre: string; ids: string[] }[] = [
  { id: 'cafe', nombre: 'Ganocafé', ids: ['classirico', 'latterico', 'shokorico'] },
  { id: 'cuidado', nombre: 'Cuidado personal', ids: ['gano-fresh', 'jabon-transparente', 'champu-piel-brillo', 'acondicionador-piel-brillo', 'exfoliante-piel-brillo'] },
]

/** Sin dato de cuál se pide más en Chile: la vitrina no pone el sello. */
export const MAS_PEDIDO_CL = ''

/** Pesos chilenos como se escriben allá, sin decimales: «$27.000», «$1.000.000». */
export function pesosChilenos(n: number): string {
  return `$${String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.')}`
}

/** El texto de «lo que tienen en común»: en Chile el café lleva trufa, no Ganoderma. */
export const HISTORIA_CL = 'Gano Excel nació en Malasia en 1995 y llegó a Chile en 2023 como Gano iTouch. Sus tres '
  + 'Ganocafé llevan trufa en polvo, el hongo de la alta cocina: ClassiRico, el café negro; LatteRico, el café con '
  + 'leche; y ShokoRico, el chocolate. El cuidado personal (la crema dental, el jabón y la línea Piel&Brillo) lleva '
  + 'el extracto de Ganoderma de Gano Excel.'

// ─── Preguntas ───────────────────────────────────────────────────────────────

const precioClassi = productDataCL['classirico'].price

export const PREGUNTAS_CL: { p: string; r: string }[] = [
  {
    p: '¿Qué es la trufa de los Ganocafé?',
    r: 'Es un hongo comestible, el mismo de la alta cocina; no el bombón de chocolate. Los tres Ganocafé de Gano iTouch en Chile la llevan en polvo: ClassiRico, el café negro; LatteRico, el café con leche; y ShokoRico, el chocolate, que no lleva café.',
  },
  {
    p: '¿Cuánto cuesta?',
    r: `Una caja de Ganocafé ClassiRico Truffle (30 sobres) cuesta ${pesosChilenos(precioClassi)}. Todos los precios de este catálogo están en pesos chilenos y son los de la lista de Gano iTouch Chile.`,
  },
  {
    p: '¿Cómo pago y cómo recibo el pedido?',
    r: 'Arme aquí su pedido y envíelo por WhatsApp: le llega a su distribuidor con los productos y el total, y con él acuerda el pago y la entrega. A Gano iTouch Chile se le paga en pesos chilenos, por ejemplo por transferencia bancaria. El pedido se retira en la oficina de Las Condes o se manda con el operador logístico de la compañía; el envío se cobra aparte y usted sabe el valor antes de pagar. Se vende por caja completa, no por sobre.',
  },
  {
    p: '¿Los Ganocafé llevan leche o cereales?',
    r: 'ClassiRico es solo café y trufa en polvo. LatteRico contiene leche, y puede contener soja, trigo y cebada. ShokoRico contiene leche y cebada, y puede contener soja y trigo. Si tiene una alergia o una intolerancia, lea la etiqueta antes de tomarlos.',
  },
  {
    p: '¿Dónde queda la oficina de Gano iTouch en Chile?',
    r: 'En Santiago: Av. Apoquindo 6792, Local 1, Las Condes. La línea de atención es +56 22 386 4388; llame antes de ir para confirmar el horario.',
  },
  {
    p: '¿Quién los trae a Chile?',
    r: 'Gano Excel SpA, con la marca Gano iTouch y oficina en Las Condes, Santiago. Son productos importados, con autorización de uso y disposición de la SEREMI.',
  },
  {
    p: '¿Quién fabrica estos productos?',
    r: 'Gano Excel, en Malasia: una empresa con 30 años y presencia en más de 60 países. Quien le atiende es un distribuidor independiente.',
  },
]
