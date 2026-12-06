/**
 * Copyright © 2026 CreaTuActivo.com
 * Todos los derechos reservados.
 *
 * LOS TEXTOS DE LA VITRINA, POR IDIOMA (5 dic 2026). Llegaron con el catálogo de
 * Brasil, en portugués. El español es el de siempre, letra por letra; lo que
 * cambia entre Colombia y Estados Unidos (la moneda, FedEx, la presentación)
 * sigue decidiéndose en page.tsx.
 *
 * Lo que solo existe en Colombia (el pago a Gano Excel, las promociones, la
 * máquina Luvoco, el extracto de Ganoderma) no tiene versión en portugués: no
 * llega a pintarse en Brasil.
 *
 * Portugués de Brasil, con «você». Queswa es «o Queswa», el asistente.
 */

export interface TextosTienda {
  ceja: (moneda: string) => string
  bajada: string
  atiende: (nombre: string) => string
  atiendeEquipo: string
  rol: string
  ariaLineas: string
  nProductos: (n: number) => string
  ayudaTitulo: string
  ayudaTexto: string
  ayudaBoton: string
  pasosTitulo: string
  paso1: [string, string]
  paso2: [string, string]
  /** El título del paso 3: «{quien} le escribe». */
  paso3: (quien: string) => string
  /** Lo que sigue en el paso 3; en español, `fedex` agrega « por FedEx desde California». */
  paso3Texto: (fedex: boolean) => string
  tuDistribuidor: string
  /** El mismo, dentro de una frase: «lo acuerda con su distribuidor». */
  suDistribuidorMin: string
  historiaTitulo: string
  preguntasTitulo: string
  puenteTitulo: string
  puenteTexto: (formas: string) => string
  puenteBoton: string
  ariaPedido: string
  unidades: (n: number) => string
  verPedido: string
  suPedido: string
  cerrar: string
  masPedido: string
  ver: (nombre: string) => string
  agregar: string
  agregarA: (nombre: string) => string
  cantidadDe: (nombre: string) => string
  quitar: (nombre: string) => string
  unoMenos: string
  unoMas: string
  enlaceCopiado: string
  compartir: string
  /** La entrega en la ficha, sin pago a Gano: «El envío lo acuerda con {quien}.» */
  entregaAcuerda: (quien: string) => string
  queLleva: string
  combina: string
  enSuPedido: (n: number, total: string) => string
  terminarPedido: string
  seguirComprando: string
  vacio: string
  verProductos: string
  envio: string
  loAcuerda: (quien: string) => string
  totalProductos: string
  enviarWhatsApp: string
  abrirDeNuevo: string
  /** Cuando el pedido aún no sale por WhatsApp (Brasil, hasta que el canal lo conozca). */
  sinWhatsApp: (quien: string) => string
}

export const TEXTOS: Record<'es' | 'pt', TextosTienda> = {
  es: {
    ceja: (m) => `Catálogo 2026 · Precios en ${m}`,
    bajada: 'Café, bebidas, suplementos y cuidado personal. Elija aquí y termine su pedido por WhatsApp.',
    atiende: (n) => `Le atiende ${n}`,
    atiendeEquipo: 'Le atiende el equipo de CreaTuActivo',
    rol: 'Distribuidor independiente · Gano Excel fabrica y despacha',
    ariaLineas: 'Líneas del catálogo',
    nProductos: (n) => `${n} productos`,
    ayudaTitulo: '¿No sabe cuál elegir?',
    ayudaTexto: 'Cuéntele a Queswa qué le gusta tomar —café, té o chocolate— y le ayuda a escoger.',
    ayudaBoton: 'Preguntarle a Queswa',
    pasosTitulo: 'Cómo funciona su pedido',
    paso1: ['Arme su pedido aquí', 'Elija los productos y las cantidades. Todavía no paga nada.'],
    paso2: ['Envíelo por WhatsApp', 'Le llega a Queswa con todo listo, y queda a su nombre.'],
    paso3: (q) => `${q} le escribe`,
    paso3Texto: (fedex) => `Acuerdan el pago y la entrega: en persona si están en la misma ciudad, o se lo despacha Gano Excel${fedex ? ' por FedEx desde California' : ''}.`,
    tuDistribuidor: 'Su distribuidor',
    suDistribuidorMin: 'su distribuidor',
    historiaTitulo: 'Lo que tienen en común',
    preguntasTitulo: 'Preguntas frecuentes',
    puenteTitulo: 'Estos mismos productos pueden ser su negocio.',
    puenteTexto: (formas) => `Usted puede tener su propio sistema de distribución: comparte un enlace, Queswa conversa con quien llega y usted recibe. ${formas}, con su precio, se las muestra Queswa.`,
    puenteBoton: 'Pregúntele a Queswa cómo funciona',
    ariaPedido: 'Su pedido',
    unidades: (n) => `${n} ${n === 1 ? 'producto' : 'productos'}`,
    verPedido: 'Ver mi pedido',
    suPedido: 'Su pedido',
    cerrar: 'Cerrar',
    masPedido: 'El más pedido',
    ver: (n) => `Ver ${n}`,
    agregar: 'Agregar',
    agregarA: (n) => `Agregar ${n}`,
    cantidadDe: (n) => `Cantidad de ${n}`,
    quitar: (n) => `Quitar ${n}`,
    unoMenos: 'Uno menos',
    unoMas: 'Uno más',
    enlaceCopiado: 'Enlace copiado',
    compartir: 'Compartir',
    entregaAcuerda: (q) => `El envío lo acuerda con ${q}.`,
    queLleva: 'Qué lleva',
    combina: 'Combina bien con',
    enSuPedido: (n, t) => `${n} en su pedido · ${t}`,
    terminarPedido: 'Terminar mi pedido',
    seguirComprando: 'Seguir comprando',
    vacio: 'Su pedido está vacío.',
    verProductos: 'Ver los productos',
    envio: 'Envío',
    loAcuerda: (q) => `Lo acuerda con ${q}`,
    totalProductos: 'Total de productos',
    enviarWhatsApp: 'Enviar pedido por WhatsApp',
    abrirDeNuevo: 'Abrir WhatsApp de nuevo',
    sinWhatsApp: (q) => `Muéstrele esta lista a ${q}: con usted acuerda el pago y la entrega.`,
  },
  pt: {
    ceja: (m) => `Catálogo 2026 · Preços em ${m}`,
    bajada: 'Cafés e chocolate com trufa. Escolha aqui e monte o seu pedido.',
    atiende: (n) => `Quem atende você: ${n}`,
    atiendeEquipo: 'Quem atende você: a equipe CreaTuActivo',
    rol: 'Distribuidor independente · A Gano Excel fabrica',
    ariaLineas: 'Linhas do catálogo',
    nProductos: (n) => `${n} produtos`,
    ayudaTitulo: 'Não sabe qual escolher?',
    ayudaTexto: 'Conte ao Queswa o que você gosta de tomar — café preto, com leite ou chocolate — e ele ajuda você a escolher.',
    ayudaBoton: 'Perguntar ao Queswa',
    pasosTitulo: 'Como funciona o seu pedido',
    paso1: ['Monte o seu pedido aqui', 'Escolha os produtos e as quantidades. Você ainda não paga nada.'],
    paso2: ['Mostre ao seu distribuidor', 'A lista fica pronta, com os produtos e as quantidades.'],
    paso3: (q) => `${q} combina com você`,
    paso3Texto: () => 'O pagamento e a entrega vocês acertam juntos.',
    tuDistribuidor: 'Seu distribuidor',
    suDistribuidorMin: 'o seu distribuidor',
    historiaTitulo: 'O que eles têm em comum',
    preguntasTitulo: 'Perguntas frequentes',
    puenteTitulo: 'Estes mesmos produtos podem ser o seu negócio.',
    puenteTexto: () => 'Você pode ter o seu próprio sistema de distribuição: compartilha um link, o Queswa conversa com quem chega e você recebe.',
    puenteBoton: 'Pergunte ao Queswa como funciona',
    ariaPedido: 'Seu pedido',
    unidades: (n) => `${n} ${n === 1 ? 'produto' : 'produtos'}`,
    verPedido: 'Ver meu pedido',
    suPedido: 'Seu pedido',
    cerrar: 'Fechar',
    masPedido: 'O mais pedido',
    ver: (n) => `Ver ${n}`,
    agregar: 'Adicionar',
    agregarA: (n) => `Adicionar ${n}`,
    cantidadDe: (n) => `Quantidade de ${n}`,
    quitar: (n) => `Remover ${n}`,
    unoMenos: 'Um a menos',
    unoMas: 'Mais um',
    enlaceCopiado: 'Link copiado',
    compartir: 'Compartilhar',
    entregaAcuerda: (q) => `A entrega você combina com ${q}.`,
    queLleva: 'Ingredientes',
    combina: 'Combina com',
    enSuPedido: (n, t) => `${n} no seu pedido · ${t}`,
    terminarPedido: 'Ver meu pedido',
    seguirComprando: 'Continuar comprando',
    vacio: 'Seu pedido está vazio.',
    verProductos: 'Ver os produtos',
    envio: 'Entrega',
    loAcuerda: (q) => `Você combina com ${q}`,
    totalProductos: 'Total dos produtos',
    enviarWhatsApp: 'Enviar pedido pelo WhatsApp',
    abrirDeNuevo: 'Abrir o WhatsApp de novo',
    sinWhatsApp: (q) => `Mostre esta lista para ${q}: vocês combinam o pagamento e a entrega.`,
  },
}
