/**
 * Copyright © 2026 CreaTuActivo.com
 * Todos los derechos reservados.
 *
 * EL CATÁLOGO DE CADA PAÍS (27 nov 2026). La vitrina es una sola (page.tsx); lo
 * que cambia por país es el inventario, la moneda, las preguntas y lo que se
 * dice del pago y la entrega.
 *
 * El país lo decide la cuenta del socio: el país de su inscripción en Gano
 * (`private_users.pais`, y sin él, el árbol de Gano), porque es la cuenta con la
 * que compra y despacha el pedido (../socio.ts). No el país para el que comparte
 * (`mercado`, que elige la Presentación), ni su teléfono, ni la IP. /productos
 * sin socio es el de Colombia.
 *
 * Solo Colombia y Estados Unidos tienen catálogo; los demás países ven el de
 * Colombia hasta que exista su lista de precios.
 *
 * Brasil (5 dic 2026), en portugués, con los precios oficiales de São Paulo (10 dic
 * 2026). Desde el 10 dic 2026 lo ve el socio inscrito allá (`paisCatalogo`) y se abre
 * con `?pais=br`. El pedido no sale por WhatsApp (Director, 10 dic 2026): el cliente
 * arma su lista y se la muestra al socio.
 *
 * Bolivia (6 dic 2026, catalogo-bolivia.ts) sí lo ve el socio inscrito allá: cinco
 * productos en bolivianos, y el pedido sale directo a su WhatsApp (`pedidoAlSocio`).
 *
 * Chile (7 dic 2026, catalogo-chile.ts) igual que Bolivia: el socio inscrito allá lo
 * ve, ocho productos en pesos chilenos, y el pedido sale directo a su WhatsApp.
 *
 * Perú (12 dic 2026, catalogo-peru.ts) igual: doce productos en dólares, con el
 * registro DIGESA en la ficha de cada alimento, y el pedido directo al socio.
 *
 * Ecuador (13 dic 2026, catalogo-ecuador.ts) igual: ocho productos en dólares con
 * IVA, el registro ARCSA y las leyendas de Gano en cada ficha, y el pedido directo
 * al socio.
 *
 * Panamá (13 dic 2026, catalogo-panama.ts) igual: catorce productos en dólares y el
 * Rooibos como «No disponible», con la leyenda de Gano iTouch Panamá en cada ficha,
 * y el pedido directo al socio.
 *
 * México (17 dic 2026, catalogo-mexico.ts) igual: siete productos en pesos mexicanos y
 * el pedido directo al socio. Allá la marca es Gano Excel: no va en MARCA_ITOUCH.
 *
 * El Salvador (17 dic 2026, catalogo-el-salvador.ts) igual: cinco cajas de Gano Excel en
 * dólares con IVA y el pedido directo al socio.
 */

import { productData, LINEAS, PREGUNTAS, MAS_PEDIDO, imagenVitrina, pesos, type Product } from './catalogo-datos'
import { productDataUS, LINEAS_US, PREGUNTAS_US, MAS_PEDIDO_US } from './catalogo-usa'
import { productDataBR, LINEAS_BR, PREGUNTAS_BR, MAS_PEDIDO_BR, reais } from './catalogo-brasil'
import { productDataBO, LINEAS_BO, PREGUNTAS_BO, MAS_PEDIDO_BO, bolivianos } from './catalogo-bolivia'
import { productDataCL, LINEAS_CL, PREGUNTAS_CL, MAS_PEDIDO_CL, pesosChilenos } from './catalogo-chile'
import { productDataPE, LINEAS_PE, PREGUNTAS_PE, MAS_PEDIDO_PE, dolaresPeru } from './catalogo-peru'
import { productDataEC, LINEAS_EC, PREGUNTAS_EC, MAS_PEDIDO_EC, dolaresEcuador } from './catalogo-ecuador'
import { productDataPA, LINEAS_PA, PREGUNTAS_PA, MAS_PEDIDO_PA, dolaresPanama } from './catalogo-panama'
import { productDataMX, LINEAS_MX, PREGUNTAS_MX, MAS_PEDIDO_MX, pesosMexicanos } from './catalogo-mexico'
import { productDataSV, LINEAS_SV, PREGUNTAS_SV, MAS_PEDIDO_SV, dolaresSalvador } from './catalogo-el-salvador'
import { TEXTOS, type TextosTienda } from './textos-tienda'

export type PaisCatalogo = 'CO' | 'US' | 'BR' | 'BO' | 'CL' | 'PE' | 'EC' | 'PA' | 'MX' | 'SV'

export interface Catalogo {
  pais: PaisCatalogo
  productos: Record<string, Product>
  lineas: { id: string; nombre: string; ids: string[] }[]
  preguntas: { p: string; r: string }[]
  masPedido: string
  imagen: (id: string) => string
  precio: (n: number) => string
  /** Cada país guarda su carrito aparte: los productos no se llaman igual. */
  claveCarrito: string
  /** El idioma de la vitrina (textos-tienda.ts): Brasil en portugués. */
  idioma: 'es' | 'pt'
  /** La moneda, en palabras, para la ceja: «Precios en pesos». */
  moneda: string
  /**
   * Si el pedido sale por WhatsApp a Queswa. El canal (src/lib/wa-pedido.ts) solo
   * conoce los productos de Colombia y Estados Unidos: un «3 em 1» de Brasil lo
   * leería como el 3 en 1 de aquí, con su precio en pesos.
   */
  pedidoPorWhatsApp: boolean
  /**
   * Bolivia (6 dic 2026): el pedido va al WhatsApp del socio, no al de Queswa, con
   * el total en su moneda. Sin el número del socio, la hoja muestra la lista.
   */
  pedidoAlSocio?: boolean
  /** Los textos de la vitrina que cambian en ese país (sobre los de su idioma). */
  textos?: Partial<TextosTienda>
}

/**
 * La marca del catálogo (13 dic 2026, Director): donde Gano opera como Gano iTouch
 * (Bolivia, Chile, Perú, Ecuador, Panamá, El Salvador), el catálogo se llama así; en Colombia, Estados
 * Unidos y Brasil sigue siendo Gano Excel. Gano Excel queda como quien fabrica.
 */
const MARCA_ITOUCH: Partial<Record<PaisCatalogo, string>> = {
  BO: 'Gano iTouch Bolivia',
  CL: 'Gano iTouch Chile',
  PE: 'Gano iTouch Perú',
  EC: 'Gano iTouch Ecuador',
  PA: 'Gano iTouch Panamá',
  SV: 'Gano iTouch El Salvador',
}

/** «Gano iTouch Perú» en los países iTouch; «Gano Excel» en los demás. */
export function marcaCatalogo(pais: PaisCatalogo): string {
  return MARCA_ITOUCH[pais] ?? 'Gano Excel'
}

/** Dólares con coma de miles y la moneda escrita: «$1,020 USD», «$47.50 USD». */
export function dolares(n: number): string {
  const [entero, dec] = (Math.round(n * 100) / 100).toFixed(2).split('.')
  return `$${entero.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}${dec === '00' ? '' : `.${dec}`} USD`
}

export const CATALOGOS: Record<PaisCatalogo, Catalogo> = {
  CO: {
    pais: 'CO', productos: productData, lineas: LINEAS, preguntas: PREGUNTAS, masPedido: MAS_PEDIDO,
    imagen: imagenVitrina, precio: pesos, claveCarrito: 'carrito_catalogo',
    idioma: 'es', moneda: 'pesos', pedidoPorWhatsApp: true,
  },
  US: {
    pais: 'US', productos: productDataUS, lineas: LINEAS_US, preguntas: PREGUNTAS_US, masPedido: MAS_PEDIDO_US,
    imagen: (id) => productDataUS[id]?.image ?? '', precio: dolares, claveCarrito: 'carrito_catalogo_us',
    idioma: 'es', moneda: 'dólares', pedidoPorWhatsApp: true,
  },
  BR: {
    pais: 'BR', productos: productDataBR, lineas: LINEAS_BR, preguntas: PREGUNTAS_BR, masPedido: MAS_PEDIDO_BR,
    imagen: (id) => productDataBR[id]?.image ?? '', precio: reais, claveCarrito: 'carrito_catalogo_br',
    idioma: 'pt', moneda: 'reais', pedidoPorWhatsApp: false,
    // Los precios son los de São Paulo: en Brasil cambian por estado (catalogo-brasil.ts).
    textos: { ceja: () => 'Catálogo 2026 · Preços de São Paulo, em reais' },
  },
  BO: {
    pais: 'BO', productos: productDataBO, lineas: LINEAS_BO, preguntas: PREGUNTAS_BO, masPedido: MAS_PEDIDO_BO,
    imagen: (id) => productDataBO[id]?.image ?? '', precio: bolivianos, claveCarrito: 'carrito_catalogo_bo',
    idioma: 'es', moneda: 'bolivianos', pedidoPorWhatsApp: true, pedidoAlSocio: true,
    textos: {
      bajada: 'Café, chocolate y cápsulas de Ganoderma. Elija aquí y envíe su pedido por WhatsApp.',
      rol: 'Distribuidor independiente · Fabrica Gano Excel',
      paso2: ['Envíelo por WhatsApp', 'Le llega directo a su distribuidor, con los productos y el total en bolivianos.'],
      paso3Texto: () => 'Acuerdan el pago, por QR, transferencia o en efectivo, y la entrega.',
    },
  },
  CL: {
    pais: 'CL', productos: productDataCL, lineas: LINEAS_CL, preguntas: PREGUNTAS_CL, masPedido: MAS_PEDIDO_CL,
    imagen: (id) => productDataCL[id]?.image ?? '', precio: pesosChilenos, claveCarrito: 'carrito_catalogo_cl',
    idioma: 'es', moneda: 'pesos chilenos', pedidoPorWhatsApp: true, pedidoAlSocio: true,
    textos: {
      bajada: 'Ganocafé con trufa y cuidado personal de Gano iTouch. Elija aquí y envíe su pedido por WhatsApp.',
      rol: 'Distribuidor independiente · Fabrica Gano Excel',
      paso2: ['Envíelo por WhatsApp', 'Le llega directo a su distribuidor, con los productos y el total en pesos chilenos.'],
      paso3Texto: () => 'Acuerdan el pago, por transferencia o en efectivo, y la entrega.',
    },
  },
  PE: {
    pais: 'PE', productos: productDataPE, lineas: LINEAS_PE, preguntas: PREGUNTAS_PE, masPedido: MAS_PEDIDO_PE,
    imagen: (id) => productDataPE[id]?.image ?? '', precio: dolaresPeru, claveCarrito: 'carrito_catalogo_pe',
    idioma: 'es', moneda: 'dólares', pedidoPorWhatsApp: true, pedidoAlSocio: true,
    textos: {
      bajada: 'Café, chocolate y cuidado personal de Gano iTouch. Elija aquí y envíe su pedido por WhatsApp.',
      rol: 'Distribuidor independiente · Fabrica Gano Excel',
      paso2: ['Envíelo por WhatsApp', 'Le llega directo a su distribuidor, con los productos y el total en dólares.'],
      paso3Texto: () => 'Acuerdan el pago y la entrega.',
    },
  },
  EC: {
    pais: 'EC', productos: productDataEC, lineas: LINEAS_EC, preguntas: PREGUNTAS_EC, masPedido: MAS_PEDIDO_EC,
    imagen: (id) => productDataEC[id]?.image ?? '', precio: dolaresEcuador, claveCarrito: 'carrito_catalogo_ec',
    idioma: 'es', moneda: 'dólares', pedidoPorWhatsApp: true, pedidoAlSocio: true,
    textos: {
      bajada: 'Café, chocolate, cereal y cápsulas de Gano iTouch. Elija aquí y envíe su pedido por WhatsApp.',
      rol: 'Distribuidor independiente · Fabrica Gano Excel',
      paso2: ['Envíelo por WhatsApp', 'Le llega directo a su distribuidor, con los productos y el total en dólares.'],
      paso3Texto: () => 'Acuerdan el pago y la entrega.',
    },
  },
  PA: {
    pais: 'PA', productos: productDataPA, lineas: LINEAS_PA, preguntas: PREGUNTAS_PA, masPedido: MAS_PEDIDO_PA,
    imagen: (id) => productDataPA[id]?.image ?? '', precio: dolaresPanama, claveCarrito: 'carrito_catalogo_pa',
    idioma: 'es', moneda: 'dólares', pedidoPorWhatsApp: true, pedidoAlSocio: true,
    textos: {
      bajada: 'Café, chocolate, cereal y cápsulas de Gano iTouch. Elija aquí y envíe su pedido por WhatsApp.',
      rol: 'Distribuidor independiente · Fabrica Gano Excel',
      paso2: ['Envíelo por WhatsApp', 'Le llega directo a su distribuidor, con los productos y el total en dólares.'],
      paso3Texto: () => 'Acuerdan el pago y la entrega.',
    },
  },
  MX: {
    pais: 'MX', productos: productDataMX, lineas: LINEAS_MX, preguntas: PREGUNTAS_MX, masPedido: MAS_PEDIDO_MX,
    imagen: (id) => productDataMX[id]?.image ?? '', precio: pesosMexicanos, claveCarrito: 'carrito_catalogo_mx',
    idioma: 'es', moneda: 'pesos mexicanos', pedidoPorWhatsApp: true, pedidoAlSocio: true,
    textos: {
      bajada: 'Café, chocolate, cereal y cuidado personal de Gano Excel. Elija aquí y envíe su pedido por WhatsApp.',
      rol: 'Distribuidor independiente · Fabrica Gano Excel',
      paso2: ['Envíelo por WhatsApp', 'Le llega directo a su distribuidor, con los productos y el total en pesos.'],
      paso3Texto: () => 'Acuerdan el pago y la entrega.',
    },
  },
  SV: {
    pais: 'SV', productos: productDataSV, lineas: LINEAS_SV, preguntas: PREGUNTAS_SV, masPedido: MAS_PEDIDO_SV,
    imagen: (id) => productDataSV[id]?.image ?? '', precio: dolaresSalvador, claveCarrito: 'carrito_catalogo_sv',
    idioma: 'es', moneda: 'dólares', pedidoPorWhatsApp: true, pedidoAlSocio: true,
    textos: {
      bajada: 'Café y chocolate de Gano iTouch. Elija aquí y envíe su pedido por WhatsApp.',
      rol: 'Distribuidor independiente · Fabrica Gano Excel',
      paso2: ['Envíelo por WhatsApp', 'Le llega directo a su distribuidor, con los productos y el total en dólares.'],
      paso3Texto: () => 'Acuerdan el pago y la entrega.',
    },
  },
}

/** Los textos de la vitrina de un catálogo: los de su idioma, con los propios del país encima. */
export function textosDe(cat: Catalogo): TextosTienda {
  return { ...TEXTOS[cat.idioma], ...cat.textos }
}

/**
 * El país del catálogo a partir del de la cuenta del socio («US», «BO», «BR», «CL», «PE», «EC», «PA», «MX», «SV», «CO», null…).
 */
export function paisCatalogo(pais: string | null | undefined): PaisCatalogo {
  const p = (pais || '').toUpperCase()
  return p === 'US' ? 'US' : p === 'BO' ? 'BO' : p === 'BR' ? 'BR' : p === 'CL' ? 'CL' : p === 'PE' ? 'PE' : p === 'EC' ? 'EC' : p === 'PA' ? 'PA' : p === 'MX' ? 'MX' : p === 'SV' ? 'SV' : 'CO'
}
