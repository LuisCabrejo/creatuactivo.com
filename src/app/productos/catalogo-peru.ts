/**
 * Copyright © 2026 CreaTuActivo.com
 * Todos los derechos reservados.
 *
 * LOS 12 PRODUCTOS DEL CATÁLOGO DE PERÚ — datos, sin presentación (12 dic 2026).
 *
 * Es el catálogo de un socio inscrito en Gano iTouch Perú (`private_users.pais =
 * 'PE'`, ver ../socio.ts); el primero, José Luis León. Se revisa con
 * /productos/{slug}?pais=pe. La vitrina es la misma de Colombia (page.tsx); lo que
 * cambia es esto, por catalogo.ts.
 *
 * DE DÓNDE SALE CADA COSA (las fuentes completas, en docs/gano/peru/ del Dashboard):
 *   · Los productos y el precio: el back office de Perú (peru.ganoitouch.biz,
 *     act11), leído el 12 dic 2026 con la cuenta de José Luis. Es un solo precio,
 *     en dólares: el del distribuidor es también el público. Gano suma un cargo
 *     administrativo de US$ 4 por pedido que no va en la lista ni aquí.
 *   · La presentación (sobres y gramos) se lee en la caja, en las fotos del back
 *     office, y coincide con la del registro sanitario. MochaRico y LatteRico: la
 *     foto no muestra el peso neto, y la ficha no inventa uno. Kibnabalu: tubo de
 *     150 g, como en Colombia (Director, 12 dic 2026).
 *   · El registro de cada alimento: la consulta pública de DIGESA, el 12 dic 2026.
 *     Los ocho están vigentes a nombre de Gano iTouch S.A.C. El C'real tiene dos
 *     registros vigentes y no se sabe cuál imprime la caja de hoy: van los dos. Los
 *     cosméticos se notifican ante DIGEMID, que no se consultó: la ficha no muestra
 *     un número. Si un registro vence, se cambia aquí.
 *   · Qué lleva: la descripción del registro DIGESA y la ficha de gano-itouch.com.pe.
 *     Ninguna de las dos es la etiqueta completa: por eso la lista termina en «la
 *     lista completa está en la caja».
 *   · Las fotos: las del back office de Perú, recortadas. Las cajas del 3 en 1, el
 *     Café Negro y el Chocolate son las mismas de Bolivia, y los frascos Piel8Brillo
 *     los mismos de Chile: se usan esos recortes. La de Kibnabalu sale de
 *     gano-itouch.com.pe (la del back office es de 248 px).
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
    ...alimento,
    invima: digesa('Q0400823E/NAGNIO'),
    name: 'PIOIR Café Negro',
    price: 24,
    image: '/productos/peru/cafe-negro.png',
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
    ...alimento,
    invima: digesa('P2997926E/NAGNIO'),
    name: 'PIOIR LatteRico',
    price: 26,
    image: '/productos/peru/latterico.png',
    presentacion: 'Caja de sobres individuales',
    categoria: 'Café',
    shortDescription: 'Café con crema no láctea y extracto de Ganoderma: un latte en un sobre.',
    taglineEstrategico: 'El latte, listo en un sobre',
    usage: 'Vacíe el contenido de un sobre en una taza, agregue agua caliente y mezcle.',
    ingredients: ['Crema no láctea', 'Café', 'Extracto de Ganoderma lucidum', EN_LA_CAJA],
    benefits: ['Café y crema en un solo sobre', 'Cremoso, como un latte de cafetería', 'Listo en segundos, con agua caliente'],
    perfilIdeal: 'Quien toma su café cremoso y lo quiere listo sin cafetera',
    momentoConsumo: 'A media mañana o a la hora del lonche',
    ritual: [
      'Un sobre, agua caliente y a la mesa',
      'Si lo prefiere más intenso, use menos agua',
      'Guárdelo en un lugar fresco y seco',
    ],
    combinacionSugerida: ['mocharico', 'cafe-negro'],
  },
  'mocharico': {
    ...alimento,
    invima: digesa('P2998026E/NAGNIO'),
    name: 'PIOIR MochaRico',
    price: 26,
    image: '/productos/peru/mocharico.png',
    presentacion: 'Caja de sobres individuales',
    categoria: 'Café',
    shortDescription: 'Café con cacao y crema no láctea: el mocha, listo sin cafetera.',
    taglineEstrategico: 'Café y cacao en la misma taza',
    usage: 'Vacíe el contenido de un sobre en una taza, agregue agua caliente y mezcle.',
    ingredients: ['Crema no láctea', 'Café', 'Cacao', 'Extracto de Ganoderma lucidum', EN_LA_CAJA],
    benefits: ['Café y cacao en un solo sobre', 'Para quien no elige entre café y chocolate', 'Listo en segundos, con agua caliente'],
    perfilIdeal: 'Quien quiere el café con un toque de chocolate',
    momentoConsumo: 'En la tarde, a la hora del lonche',
    ritual: [
      'Un sobre, agua caliente y a la mesa',
      'Con leche caliente en vez de agua queda más cremoso',
      'Guárdelo en un lugar fresco y seco',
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
    shortDescription: 'Un chocolate caliente en un sobre, con extracto de Ganoderma. Lo toma toda la familia.',
    taglineEstrategico: 'El chocolate caliente de toda la familia',
    usage: 'Vacíe el contenido de un sobre en una taza, agregue agua caliente y mezcle.',
    ingredients: ['Cacao en polvo', 'Crema dulce sabor chocolate', 'Extracto de Ganoderma lucidum', EN_LA_CAJA],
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
  'rooibos': {
    ...alimento,
    invima: digesa('Q3300120E/NAGNIO'),
    name: 'PIOIR Rooibos',
    price: 26,
    image: '/productos/peru/rooibos.png',
    presentacion: 'Caja de 20 bolsitas de 2 g',
    categoria: 'Infusión',
    shortDescription: 'Una infusión de rooibos con Ganoderma, en bolsitas. No lleva café.',
    taglineEstrategico: 'La infusión de la tarde',
    usage: 'Ponga una bolsita en una taza y agregue agua caliente.',
    ingredients: ['Rooibos', 'Ganoderma lucidum', EN_LA_CAJA],
    benefits: ['Aroma floral y sabor naturalmente dulce', 'No lleva café', 'Veinte bolsitas por caja'],
    perfilIdeal: 'Quien prefiere una infusión al café',
    momentoConsumo: 'En la tarde o en la noche',
    ritual: [
      'Una bolsita por taza; para más sabor, déjela un rato más',
      'Si la quiere más dulce, agregue miel o endulzante',
      'Guárdela en un lugar fresco y seco',
    ],
    combinacionSugerida: ['creal-spirulina', 'chocolate'],
  },
  'creal-spirulina': {
    ...alimento,
    invima: digesa('I8900220E/NAGNIO', 'I8900425E/NAGNIO'),
    name: "PIOIR C'real Spirulina",
    price: 26,
    image: '/productos/peru/creal-spirulina.png',
    presentacion: 'Caja de 15 sobres de 30 g',
    categoria: 'Alimento',
    shortDescription: 'Cereales (maíz, trigo y avena) con espirulina y Ganoderma, para la mañana.',
    taglineEstrategico: 'El cereal de la mañana, en una taza',
    usage: 'Vacíe el contenido de un sobre en una taza, agregue agua caliente y mezcle.',
    ingredients: ['Cereales (maíz, trigo y avena)', 'Crema no láctea', 'Azúcar', 'Espirulina', 'Extracto de Ganoderma lucidum', EN_LA_CAJA],
    benefits: ['Cereal, espirulina y crema en un solo sobre', 'Listo con agua caliente', 'Para toda la familia'],
    perfilIdeal: 'Quien desayuna con prisa y quiere algo caliente',
    momentoConsumo: 'En el desayuno',
    ritual: [
      'Con menos agua queda más espeso',
      'Acompáñelo con fruta',
      'Guárdelo en un lugar fresco y seco',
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
    shortDescription: 'Bebida con colágeno, sabor a frutas, en sobres líquidos.',
    taglineEstrategico: 'El colágeno que sabe a frutas',
    usage: 'Directo del sobre, sin agua ni vaso.',
    ingredients: [
      'Colágeno de pescado', 'Betaglucanos de Ganoderma lucidum', 'Quinua líquida', 'Concentrado de jugo de manzana',
      'Extracto de goji', 'Jugo de aloe vera', 'Espinaca en polvo', 'Sabor a fresa, frambuesa y arándano',
      'Contiene pescado', EN_LA_CAJA,
    ],
    benefits: ['Sabe a fresa, frambuesa y arándano', 'Lista para tomar, directo del sobre', 'Con quinua, manzana, goji, aloe y espinaca'],
    perfilIdeal: 'Quien quiere tomar colágeno y no le gusta el que se vende sin sabor',
    momentoConsumo: 'En la mañana',
    ritual: [
      'Bien frío es donde mejor sabe: guárdelo en la refrigeradora',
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
    shortDescription: 'La crema dental Kibnabalu, para toda la familia.',
    taglineEstrategico: 'La frescura de la menta',
    usage: 'Cepillado normal, dos o tres veces al día.',
    ingredients: ['Sabor a menta', 'Extracto de Ganoderma lucidum', 'La lista completa está en el envase'],
    benefits: ['Sabor a menta fresca', 'Deja el aliento fresco', 'Para toda la familia'],
    perfilIdeal: 'Familias que quieren una crema dental distinta para todos los días',
    momentoConsumo: 'Mañana y noche',
    ritual: ['La misma rutina de siempre, con otra crema en la mano', 'Mañana y noche: el aliento fresco dura'],
    combinacionSugerida: ['champu-piel-brillo', 'exfoliante-piel-brillo'],
  },
  'champu-piel-brillo': {
    ...cuidado,
    name: 'Shampoo Piel8Brillo',
    price: 16,
    image: '/productos/peru/champu-piel-brillo.png',
    presentacion: 'Frasco de 300 ml',
    shortDescription: 'Para el lavado de todos los días, con aloe y extracto de Ganoderma. Es la mitad de un par: el acondicionador Piel8Brillo hace la otra.',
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
    name: 'Acondicionador Piel8Brillo',
    price: 16,
    image: '/productos/peru/acondicionador-piel-brillo.png',
    presentacion: 'Frasco de 300 ml',
    shortDescription: 'La segunda mitad del par: el shampoo limpia y este termina. Fórmula ligera, que deja el cabello suave y fácil de peinar.',
    taglineEstrategico: 'El peine pasa sin tirones',
    usage: 'Después del shampoo, de medios a puntas. Deje un minuto y enjuague.',
    ingredients: ['Extracto de Ganoderma lucidum'],
    benefits: ['Fórmula ligera, sin peso', 'Suave y fácil de peinar', 'Trescientos mililitros por frasco'],
    perfilIdeal: 'Quien usa el shampoo Piel8Brillo y quiere cerrar la rutina',
    momentoConsumo: 'La ducha, después del shampoo',
    ritual: ['De medios a puntas, nunca en la raíz: así no deja peso', 'Un minuto antes de enjuagar'],
    combinacionSugerida: ['champu-piel-brillo', 'kibnabalu-crema-dental'],
  },
  'exfoliante-piel-brillo': {
    ...cuidado,
    name: 'Exfoliante para la ducha Piel8Brillo',
    price: 16,
    image: '/productos/peru/exfoliante-piel-brillo.png',
    presentacion: 'Envase de 300 ml',
    shortDescription: 'Un exfoliante para la ducha, con partículas suaves y extracto de Ganoderma: se lleva lo que el jabón no alcanza.',
    taglineEstrategico: 'La piel lisa, al pasar la mano',
    usage: 'Dos o tres veces por semana, sobre la piel húmeda, con movimientos circulares. Enjuague.',
    ingredients: ['Sílice hidratada (las partículas suaves)', 'Extracto de Ganoderma lucidum'],
    benefits: ['Partículas suaves que no raspan', 'Dos o tres veces por semana es la medida', 'Trescientos mililitros por envase'],
    perfilIdeal: 'Quien quiere la piel suave sin tratamientos largos',
    momentoConsumo: 'Dos o tres duchas por semana',
    ritual: ['Sobre la piel húmeda, con movimientos circulares', 'La noche antes de una ocasión especial'],
    combinacionSugerida: ['champu-piel-brillo', 'acondicionador-piel-brillo'],
  },
}

export const LINEAS_PE: { id: string; nombre: string; ids: string[] }[] = [
  { id: 'cafe', nombre: 'Café y chocolate', ids: ['cafe-3-en-1', 'cafe-negro', 'latterico', 'mocharico', 'chocolate'] },
  { id: 'bebidas', nombre: 'Rooibos, cereal y colágeno', ids: ['rooibos', 'creal-spirulina', 'reskine'] },
  { id: 'cuidado', nombre: 'Cuidado personal', ids: ['kibnabalu-crema-dental', 'champu-piel-brillo', 'acondicionador-piel-brillo', 'exfoliante-piel-brillo'] },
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
