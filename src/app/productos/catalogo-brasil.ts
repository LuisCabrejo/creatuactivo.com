/**
 * Copyright © 2026 CreaTuActivo.com
 * Todos los derechos reservados.
 *
 * LOS 4 PRODUCTOS DEL CATÁLOGO DE BRASIL — datos, sin presentación (5 dic 2026).
 *
 * Se construyó antes de tener precios para dejarlo listo: se revisa con
 * /productos/{slug}?pais=br y ningún socio lo ve por su inscripción hasta que
 * `paisCatalogo` (catalogo.ts) mapee 'BR'. Eso se hace cuando existan los precios
 * en reales y el canal de WhatsApp sepa tomar el pedido de Brasil.
 *
 * DE DÓNDE SALE CADA COSA (knowledge_base/paises/BRASIL_2026.md):
 *   · Nombre, presentación, preparación e ingredientes: la página de cada
 *     producto en ganoexcel.com.br, su tabla nutricional y la caja (§2).
 *   · Las fotos son las oficiales de ganoexcel.com.br (public/productos/brasil).
 *   · El precio es el de São Paulo en la «Lista de preços do distribuidor
 *     independente» oficial (10 dic 2026; queswa.app, docs/gano/brasil/
 *     precos-distribuidor-2026-08.json). En Brasil cambia por estado con el ICMS,
 *     de R$ 112,05 a R$ 120,78 la caja de café: la ceja dice que es el de São
 *     Paulo y la pregunta «Quanto custa?» da el rango. Por la cláusula 16 del
 *     contrato es también el precio mínimo de venta. Al Chocolate se le suma
 *     3,25 % de IPI en la nota fiscal, que la lista no incluye.
 *
 * ⚠️ SIN GANODERMA Y SIN DECLARACIONES DE SALUD. En Brasil la línea es «trufada»:
 * los cuatro productos llevan «trufa em pó» y ninguno nombra el Ganoderma (§4.2.1).
 * El sitio de allá también trae «benefícios à saúde», «energia», «bem-estar» y
 * «melhorar o seu humor»; nada de eso se importa. Se vende por el sabor, el
 * aroma, la presentación y el momento. Tampoco se escribe «sem açúcar» ni «zero»,
 * que en Brasil son declaraciones nutricionales con reglas propias: se dice lo
 * que trae la fórmula («só café solúvel e trufa em pó»).
 *
 * En Brasil «trufa» casi siempre es el bombón de chocolate: la ficha y las
 * preguntas aclaran una vez que es el cogumelo comestível, como hace Gano Brasil.
 *
 * Pago, entrega, horario y origen de la trufa: Atendimento ao Cliente de la filial,
 * 17 dic 2026 (BRASIL_2026.md §1.2, §4.2.1 y §5).
 *
 * Portugués de Brasil, con «você». El Director no lee portugués y dejó el texto
 * a criterio de Claude con las reglas del catálogo (5 dic 2026). Queswa es «o
 * Queswa», el asistente, en masculino como en español.
 */

import type { Product } from './catalogo-datos'

/** Lo que comparten todos: sin registro que citar en la ficha, sin Ganoderma y en la misma línea. */
const base = { invima: '', goals: [] as string[], llevaGanoderma: false, categoria: 'Café' }

export const productDataBR: Record<string, Product> = {
  '3em1': {
    ...base,
    name: 'GanoCafé 3 em 1 Trufado',
    price: 113.41,
    image: '/productos/brasil/3em1.png',
    presentacion: 'Caixa com 15 sachês de 21 g',
    shortDescription: 'O café da manhã pronto num sachê: café arábica, creme e açúcar, com a trufa exclusiva da Gano Excel. É só água quente.',
    taglineEstrategico: 'Sua manhã com sabor de trufa',
    usage: 'Um sachê numa xícara de água quente. Mexa e pronto.',
    ingredients: ['Açúcar', 'Creme não lácteo', 'Café solúvel', 'Trufa em pó', 'Alérgicos: contém leite, glúten e lactose; pode conter soja, cevada e trigo'],
    benefits: ['Café, creme e açúcar num só sachê', 'Sabor suave, com o aroma da trufa', 'Pronto em segundos, só com água quente'],
    perfilIdeal: 'Quem toma café com creme e açúcar todas as manhãs e quer um sabor diferente na xícara',
    momentoConsumo: 'De manhã, como o seu café de sempre',
    ritual: [
      'Prepare como o café de sempre: um sachê, água quente e para a mesa',
      'Se preferir mais suave, use um pouco mais de água',
      'Sinta o aroma antes do primeiro gole: é ali que a trufa aparece',
    ],
    combinacionSugerida: ['clasico', 'latte'],
  },
  'clasico': {
    ...base,
    name: 'GanoCafé Clássico Trufado',
    price: 113.41,
    image: '/productos/brasil/clasico.png',
    presentacion: 'Caixa com 20 sachês de 3 g',
    shortDescription: 'O café preto de sempre, com trufa em pó. Na fórmula, só café e trufa: o resto você decide.',
    taglineEstrategico: 'Seu café preto, com trufa',
    usage: 'Um sachê em 100 ml de água quente.',
    ingredients: ['Café solúvel', 'Trufa em pó', 'Não contém glúten'],
    benefits: ['Só café solúvel e trufa em pó', 'Aroma intenso e o amargo na medida', 'Vinte sachês por caixa'],
    perfilIdeal: 'Quem toma café preto e não abre mão do sabor do café',
    momentoConsumo: 'De manhã e depois do almoço',
    ritual: [
      'Um sachê por xícara; para um café mais forte, menos água',
      'Quer do seu jeito? Acrescente leite, creme ou adoçante',
      'Com a água bem quente, o aroma da trufa aparece mais',
    ],
    combinacionSugerida: ['3em1', 'chocolate'],
  },
  'latte': {
    ...base,
    name: 'GanoCafé Latte Trufado',
    price: 113.41,
    image: '/productos/brasil/latte.png',
    presentacion: 'Caixa com 15 sachês de 15 g',
    shortDescription: 'Café com leite cremoso e um toque de trufa, que deixa o café mais aromático. Sabor de cafeteria, preparado em casa.',
    taglineEstrategico: 'Sua pausa com sabor de trufa',
    usage: 'Um sachê em 250 ml de água quente. Mexa e pronto.',
    ingredients: ['Creme não lácteo', 'Café solúvel', 'Creme de espuma', 'Leite em pó desnatado', 'Trufa em pó', 'Alérgicos: contém leite, glúten e lactose; pode conter soja, trigo e cevada'],
    benefits: ['Café com leite, levemente cremoso', 'Um pouco de doçura e espuma por cima', 'Pronto com água quente, sem máquina'],
    perfilIdeal: 'Quem gosta de café com leite e de um momento de cafeteria no meio do dia',
    momentoConsumo: 'À tarde, na pausa',
    ritual: [
      'Use água bem quente para a espuma subir',
      'Mexa devagar e deixe a espuma assentar um instante',
      'Fica ótimo com um pedaço de bolo ou um pão de queijo',
    ],
    combinacionSugerida: ['3em1', 'chocolate'],
  },
  'chocolate': {
    ...base,
    name: 'GanoCafé Chocolate Trufado',
    price: 117.91,
    image: '/productos/brasil/chocolate.png',
    presentacion: 'Caixa com 12 sachês de 23 g',
    shortDescription: 'Chocolate cremoso com cacau, leite, malte e baunilha, e um toque de trufa. Quente no fim do dia ou gelado numa tarde de calor. Não leva café.',
    taglineEstrategico: 'Seu chocolate, com trufa',
    usage: 'Um sachê numa caneca com água quente. Também pode ser servido gelado.',
    ingredients: ['Creme não lácteo', 'Cacau em pó', 'Creme de espuma', 'Leite em pó desnatado', 'Extrato de malte', 'Aroma artificial de baunilha', 'Trufa em pó', 'Alérgicos: contém leite, cevada, glúten e lactose; pode conter soja e trigo'],
    benefits: ['Cacau cremoso, com malte e baunilha', 'Quente ou gelado', 'Sem café na fórmula: para qualquer hora'],
    perfilIdeal: 'Quem prefere chocolate a café, ou quer algo gostoso para fechar o dia',
    momentoConsumo: 'No fim do dia, ou gelado numa tarde quente',
    ritual: [
      'Quente: um sachê na caneca e água quente por cima',
      'Gelado: prepare e sirva com gelo',
      'Para um capricho a mais, uma pitada de canela por cima',
    ],
    combinacionSugerida: ['latte', 'clasico'],
  },
}

export const LINEAS_BR: { id: string; nombre: string; ids: string[] }[] = [
  { id: 'cafe', nombre: 'Bebidas trufadas', ids: ['3em1', 'clasico', 'latte', 'chocolate'] },
]

/** Sin dato de cuál se pide más en Brasil: la vitrina no pone el sello. */
export const MAS_PEDIDO_BR = ''

/** Reais como se escriben en Brasil: «R$ 1.234,50». Sin precio, «Preço a confirmar». */
export function reais(n: number): string {
  if (!n) return 'Preço a confirmar'
  const [entero, dec] = (Math.round(n * 100) / 100).toFixed(2).split('.')
  return `R$ ${entero.replace(/\B(?=(\d{3})+(?!\d))/g, '.')},${dec}`
}

/** El texto de «lo que tienen en común»: la trufa, en lugar del Ganoderma de Colombia. */
export const HISTORIA_BR = 'Os quatro levam trufa em pó. A trufa é um cogumelo comestível, considerado no mundo inteiro uma iguaria de alto valor pelo seu sabor característico e pelo aroma. Não é o bombom: é o cogumelo da alta gastronomia, que a Gano Excel coloca em cada sachê para deixar a bebida mais aromática.'

// ─── Preguntas ───────────────────────────────────────────────────────────────
// El precio sale de la ficha (São Paulo); el rango por estado, de la lista oficial.

const precio3em1 = productDataBR['3em1'].price

export const PREGUNTAS_BR: { p: string; r: string }[] = [
  {
    p: 'O que é o GanoCafé Trufado?',
    r: 'É a linha de bebidas da Gano Excel no Brasil, feita com trufa em pó. São quatro: o 3 em 1, que já vem com creme e açúcar; o Clássico, café preto; o Latte, café com leite; e o Chocolate, que não leva café.',
  },
  {
    p: 'É trufa de chocolate?',
    r: 'Não. A trufa daqui não é o bombom: é o cogumelo comestível, apreciado no mundo inteiro como uma iguaria pelo sabor e pelo aroma. Segundo a Gano Excel Brasil, é trufa negra da Malásia. Ela entra em pó em cada sachê.',
  },
  {
    p: 'Quanto custa?',
    r: precio3em1
      ? `Os preços deste catálogo são os de São Paulo: o GanoCafé 3 em 1 Trufado (caixa com 15 sachês) custa ${reais(precio3em1)}. No Brasil o preço muda de um estado para outro por causa do ICMS: a caixa de café vai de ${reais(112.05)} a ${reais(120.78)}. Vale o preço do estado que você informa na compra, e o seu distribuidor confirma o valor. No Chocolate, a nota fiscal soma 3,25 % de IPI.`
      : 'Os preços em reais estão sendo confirmados com a Gano Excel Brasil. O seu distribuidor informa o valor de cada produto.',
  },
  {
    p: 'Como eu pago e como recebo o pedido?',
    r: 'Monte o seu pedido aqui e mostre ao seu distribuidor: ele ajuda você a concluir a compra. Antes de pagar, você recebe o valor total, já com o frete. A Gano Excel Brasil aceita Pix, cartão de débito ou crédito e transferência; não trabalha com boleto. Para a entrega, você escolhe PAC, mais econômico, ou SEDEX, mais rápido. O frete é cobrado à parte e, como o prazo, depende da cidade, do estado e da quantidade. Confirmado o pagamento, você recebe a nota fiscal e, quando o pacote é entregue à transportadora, o código de rastreio.',
  },
  {
    p: 'Onde fica a Gano Excel no Brasil?',
    r: 'Em São Paulo, na Av. Rebouças, 2455, Pinheiros. O atendimento é de segunda a sexta, das 9h às 18h, e aos sábados, das 9h às 15h.',
  },
  {
    p: 'Quem fabrica estes produtos?',
    r: 'A Gano Excel, uma empresa com 30 anos e presença em mais de 60 países, com filial em São Paulo. Quem atende você é um distribuidor independente.',
  },
]
