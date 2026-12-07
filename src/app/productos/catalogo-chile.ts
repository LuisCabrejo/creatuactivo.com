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
 *   · El volante de Gano iTouch Chile («Oportunidad de negocio») dice que los
 *     productos tienen autorización de uso y disposición de la SEREMI. No publica
 *     un número de registro: la ficha no muestra uno.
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
    shortDescription: 'Café negro instantáneo con trufa en polvo, en sobres individuales. En la fórmula, solo café y trufa: el azúcar y la leche los pone usted.',
    taglineEstrategico: 'Su café negro, con aroma de trufa',
    usage: 'Vierta un sobre en una taza, agregue 100 ml de agua caliente y revuelva.',
    ingredients: ['Café instantáneo en polvo', 'Trufa en polvo (3,67 %)'],
    benefits: ['Solo café y trufa en polvo', 'Treinta sobres por caja', 'Listo en segundos, con agua caliente'],
    perfilIdeal: 'Quien toma café negro todos los días y quiere un sabor distinto en la taza',
    momentoConsumo: 'En la mañana y después de almuerzo',
    ritual: [
      'Un sobre por taza; para un café más cargado, menos agua',
      'Si lo quiere a su manera, agregue leche o endulzante',
      'Sienta el aroma antes del primer sorbo: ahí aparece la trufa',
    ],
    combinacionSugerida: ['latterico', 'shokorico'],
  },
  'latterico': {
    ...cafe,
    name: 'Ganocafé LatteRico Truffle',
    price: 27000,
    image: '/productos/chile/latterico.png',
    presentacion: 'Caja de 20 sobres de 15 g',
    shortDescription: 'Un café con leche cremoso en un sobre: café, leche y trufa en polvo. Solo necesita agua caliente.',
    taglineEstrategico: 'El café con leche, listo en un sobre',
    usage: 'Vierta un sobre en una taza, agregue 250 ml de agua caliente y revuelva.',
    ingredients: [
      'Sólidos de jarabe de glucosa', 'Café instantáneo en polvo', 'Grasa vegetal (palma)',
      'Leche descremada en polvo', 'Leche en polvo', 'Trufa en polvo (0,73 %)',
      'Contiene leche. Puede contener soja, trigo y cebada',
    ],
    benefits: ['Café y leche en un solo sobre', 'Cremoso, con el aroma de la trufa', 'Veinte sobres por caja'],
    perfilIdeal: 'Quien toma su café con leche y lo quiere listo sin cafetera',
    momentoConsumo: 'A media mañana o a la hora de once',
    ritual: [
      'Prepárelo como su café de siempre: un sobre, agua caliente y a la mesa',
      'Si lo prefiere más intenso, use menos agua',
      'Guárdelo en un lugar fresco y seco',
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
    shortDescription: 'Un chocolate caliente en un sobre, con cacao, leche y trufa en polvo. No lleva café: lo toma toda la familia.',
    taglineEstrategico: 'El chocolate caliente de toda la familia',
    usage: 'Vierta un sobre en una taza, agregue 250 ml de agua caliente y revuelva.',
    ingredients: [
      'Sólidos de jarabe de glucosa', 'Grasa vegetal (palma)', 'Cacao en polvo',
      'Leche desnatada en polvo', 'Extracto de malta', 'Trufa en polvo (0,48 %)',
      'Contiene leche y cebada. Puede contener soja y trigo',
    ],
    benefits: ['Chocolate caliente, sin café', 'Cremoso: ya trae la leche', 'Veinte sobres por caja'],
    perfilIdeal: 'Quien prefiere el chocolate al café, y las familias',
    momentoConsumo: 'A la hora de once o al final del día',
    ritual: [
      'Tómelo despacio, al final del día',
      'Con leche caliente en vez de agua queda más cremoso',
      'Guárdelo en un lugar fresco y seco',
    ],
    combinacionSugerida: ['latterico', 'classirico'],
  },
  'gano-fresh': {
    ...cuidado,
    name: 'Gano Fresh · Crema dental',
    price: 16000,
    image: '/productos/chile/gano-fresh.png',
    presentacion: 'Tubo de 150 g',
    shortDescription: 'La crema dental de la casa, con menta fresca y extracto de Ganoderma.',
    taglineEstrategico: 'La frescura de la menta',
    usage: 'Cepillado normal, dos o tres veces al día.',
    ingredients: ['Menta', 'Extracto de Ganoderma lucidum'],
    benefits: ['Sabor a menta fresca', 'Deja el aliento fresco', 'Para toda la familia'],
    perfilIdeal: 'Familias que quieren una crema dental distinta para todos los días',
    momentoConsumo: 'Mañana y noche',
    ritual: ['La misma rutina de siempre, con otra crema en la mano', 'Mañana y noche: el aliento fresco dura'],
    combinacionSugerida: ['jabon-transparente', 'champu-piel-brillo'],
  },
  'jabon-transparente': {
    ...cuidado,
    name: 'Gano Transparent Soap',
    price: 17000,
    image: '/productos/chile/jabon-transparente.png',
    presentacion: 'Barra de 100 g',
    shortDescription: 'El jabón de la cara, para la mañana y la noche: limpia con suavidad, con papaya, aloe vera y extracto de Ganoderma.',
    taglineEstrategico: 'El del final del día',
    usage: 'Sobre el rostro húmedo, con movimientos suaves. Enjuague con agua tibia.',
    ingredients: ['Extracto de papaya', 'Extracto de aloe vera', 'Extracto de Ganoderma lucidum'],
    benefits: ['Con papaya y aloe vera', 'De fragancia suave', 'Limpia sin dejar la piel tirante'],
    perfilIdeal: 'Quien quiere un jabón suave para la cara, mañana y noche',
    momentoConsumo: 'Mañana y noche',
    ritual: ['Con agua tibia, nunca caliente', 'Guárdelo seco entre usos para que rinda más'],
    combinacionSugerida: ['exfoliante-piel-brillo', 'gano-fresh'],
  },
  'champu-piel-brillo': {
    ...cuidado,
    name: 'Shampoo Piel&Brillo',
    price: 16000,
    image: '/productos/chile/champu-piel-brillo.png',
    presentacion: 'Frasco de 300 ml',
    shortDescription: 'Para el lavado de todos los días, con aloe y extracto de Ganoderma. Es la mitad de un par: el acondicionador Piel&Brillo hace la otra.',
    taglineEstrategico: 'El brillo empieza en el lavado',
    usage: 'Sobre el cabello mojado, masajee hasta hacer espuma y enjuague. Siga con el acondicionador.',
    ingredients: ['Extracto de hoja de aloe', 'Extracto de Ganoderma lucidum'],
    benefits: ['Limpia con suavidad', 'Para todo tipo de cabello', 'Trescientos mililitros por frasco'],
    perfilIdeal: 'Quien quiere el cabello limpio, suave y con brillo',
    momentoConsumo: 'La ducha',
    ritual: ['Si el cabello está muy cargado, una segunda lavada', 'Shampoo y acondicionador juntos: ahí se nota el brillo'],
    combinacionSugerida: ['acondicionador-piel-brillo', 'exfoliante-piel-brillo'],
  },
  'acondicionador-piel-brillo': {
    ...cuidado,
    name: 'Acondicionador Piel&Brillo',
    price: 16000,
    image: '/productos/chile/acondicionador-piel-brillo.png',
    presentacion: 'Frasco de 300 ml',
    shortDescription: 'La segunda mitad del par: el shampoo limpia y este termina. Fórmula ligera, que deja el cabello suave y fácil de peinar.',
    taglineEstrategico: 'El peine pasa sin tirones',
    usage: 'Después del shampoo, de medios a puntas. Deje un minuto y enjuague.',
    ingredients: ['Extracto de Ganoderma lucidum'],
    benefits: ['Fórmula ligera, sin peso', 'Suave y fácil de peinar', 'Trescientos mililitros por frasco'],
    perfilIdeal: 'Quien usa el shampoo Piel&Brillo y quiere cerrar la rutina',
    momentoConsumo: 'La ducha, después del shampoo',
    ritual: ['De medios a puntas, nunca en la raíz: así no deja peso', 'Un minuto antes de enjuagar'],
    combinacionSugerida: ['champu-piel-brillo', 'jabon-transparente'],
  },
  'exfoliante-piel-brillo': {
    ...cuidado,
    name: 'Exfoliante Corporal Piel&Brillo',
    price: 16000,
    image: '/productos/chile/exfoliante-piel-brillo.png',
    presentacion: 'Envase de 300 ml',
    shortDescription: 'Un exfoliante para la ducha, con partículas suaves y extracto de Ganoderma: se lleva lo que el jabón no alcanza.',
    taglineEstrategico: 'La piel lisa, al pasar la mano',
    usage: 'Dos o tres veces por semana, sobre la piel húmeda, con movimientos circulares. Enjuague.',
    ingredients: ['Sílice hidratada (las partículas suaves)', 'Extracto de Ganoderma lucidum'],
    benefits: ['Partículas suaves que no raspan', 'Dos o tres veces por semana es la medida', 'Trescientos mililitros por envase'],
    perfilIdeal: 'Quien quiere la piel suave sin tratamientos largos',
    momentoConsumo: 'Dos o tres duchas por semana',
    ritual: ['Sobre la piel húmeda, con movimientos circulares', 'La noche antes de una ocasión especial'],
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
    r: 'Arme aquí su pedido y envíelo por WhatsApp: le llega a su distribuidor con los productos y el total. Con él acuerda el pago y la entrega.',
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
