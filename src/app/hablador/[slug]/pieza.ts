/**
 * Copyright © 2026 CreaTuActivo.com
 * Todos los derechos reservados.
 *
 * El copy del hablador de mostrador, en un solo sitio: lo leen la página
 * (/hablador/{slug}) y el PDF de imprenta (src/lib/hablador-pdf.ts), que tienen que
 * decir lo mismo. Copy aprobado por el Director (20-21 nov 2026): no se cambia sin
 * proponerlo antes en el chat.
 */

import { DESCARGO_FDA } from '@/app/productos/catalogo-usa'
import { REGISTRO_SENASAG } from '@/app/productos/catalogo-bolivia'

export const CEJA = 'Catálogo Gano Excel'
// En dos líneas, como las corta la página a 24 pt: el PDF no reparte el texto solo.
export const TITULO_LINEAS = ['Un café para', 'tomarse con calma.'] as const
export const TITULO = TITULO_LINEAS.join(' ')
export const BAJADA = 'Bebidas enriquecidas, suplementos y cuidado personal.'
// Bolivia (6 dic 2026): allá Gano vende el café, el chocolate y las dos cápsulas, sin
// cuidado personal (src/app/productos/catalogo-bolivia.ts). La propuso Claude y subió con el hablador
// por orden del Director; si él la cambia, se cambia aquí.
export const BAJADA_BO = 'Café, chocolate y cápsulas con extracto de Ganoderma.'
// Chile (7 dic 2026): Gano iTouch vende tres Ganocafé con trufa (sin Ganoderma) y cuidado
// personal (src/app/productos/catalogo-chile.ts). La propuso Claude por orden del
// Director («soluciona»); si él la cambia, se cambia aquí.
export const BAJADA_CL = 'Café y chocolate con trufa, y cuidado personal.'
export const PASOS = 'Escanee · Pregunte · Pida por WhatsApp'

/**
 * La línea legal al pie (6 dic 2026, Director, tras auditar los habladores con los
 * criterios de las piezas de bienestar): la misma de los flyers de cada país, con el
 * texto literal (no se parafrasea, no se abrevia). La obligación es del producto que
 * se anuncia, no de lo que diga el copy: por eso va aunque el hablador no hable de salud.
 *   · Colombia: la leyenda del art. 21.2.a de la Res. 3096/2007 (INVIMA).
 *   · Estados Unidos: la relación comercial de quien lo pone (FTC) y el descargo de la
 *     FDA, el mismo del catálogo de allá. Sin el aviso, la ceja «Catálogo Gano Excel»
 *     se leía como material oficial de Gano Excel.
 *   · Bolivia: el aviso de distribuidor, el registro SENASAG y la frase de que no
 *     diagnostica ni trata, como sus flyers (la publicidad allá la vigila AGEMED).
 *   · Chile (7 dic 2026, propuesta de Claude pendiente del visto bueno del Director):
 *     el aviso de distribuidor, quién importa y la misma frase de que no diagnostica
 *     ni trata. Gano iTouch no publica un número de registro que citar.
 * ⛔ El del salón no la lleva (Director, 6 dic 2026): champú y acondicionador son
 * cosméticos.
 */
const NO_DIAGNOSTICA = 'Este producto no sirve para el diagnóstico, tratamiento, cura o prevención de alguna enfermedad y no suple una alimentación equilibrada.'
const AVISO_DISTRIBUIDOR = 'Compartido por un distribuidor independiente de Gano Excel.'
export const LEYENDAS = {
  CO: NO_DIAGNOSTICA,
  US: `${AVISO_DISTRIBUIDOR} ${DESCARGO_FDA}`,
  // El número va pegado a «N.º» (espacio que no se parte): si no, el renglón los separaba.
  BO: `${AVISO_DISTRIBUIDOR} Registro sanitario ${REGISTRO_SENASAG.replace(/ (?=\d)/g, '\u00a0')}. ${NO_DIAGNOSTICA}`,
  CL: `${AVISO_DISTRIBUIDOR} Importa Gano Excel SpA (Gano iTouch Chile). ${NO_DIAGNOSTICA}`,
} as const
export function leyendaDe(pais: keyof typeof LEYENDAS, negocio: Negocio): string {
  return negocio === 'salon' ? '' : LEYENDAS[pais]
}

/**
 * El hablador por tipo de negocio (27 nov 2026, Director: «requerimos poder generar
 * este arte para diferentes escenarios»). Todos con la misma maqueta —ceja, título en
 * dos líneas, bajada, la escena con el QR al lado y los pasos abajo—, así que un
 * negocio nuevo es una escena, su texto aprobado y una línea aquí: el PDF no se vuelve
 * a medir. Cada uno tiene su QR (`destino`), que cuenta sus escaneos aparte y abre el
 * catálogo en la línea que le toca (`linea`).
 * ⛔ Sin declaraciones: en el salón, nada sobre el cabello; en el gimnasio, nada de
 * rendimiento, y el Cordygold no lleva Ganoderma; en la farmacia, nada de salud.
 */
export type Negocio = 'cafeteria' | 'salon' | 'gimnasio' | 'naturista'
export const NEGOCIOS: Record<Negocio, { nombre: string; titulo: readonly [string, string]; bajada: string; destino: string; linea?: string }> = {
  cafeteria: { nombre: 'Cafetería', titulo: TITULO_LINEAS, bajada: BAJADA, destino: 'hablador' },
  salon: {
    nombre: 'Salón de belleza', titulo: ['Llévese el cuidado', 'a casa.'],
    bajada: 'Champú y acondicionador con extracto de Ganoderma.', destino: 'hablador-salon', linea: 'cuidado',
  },
  gimnasio: {
    nombre: 'Gimnasio', titulo: ['Un café antes', 'de entrenar.'],
    bajada: 'Café, suplementos y bebidas enriquecidas.', destino: 'hablador-gimnasio',
  },
  // Farmacia y tienda naturista (27 nov 2026): el Ganocafé 3 en 1 y las Cápsulas de
  // Ganoderma. ⛔ Ni siquiera la declaración aprobada de las defensas: impresa junto a
  // los medicamentos se lee como remedio. Está en la ficha, que es a donde lleva el QR.
  naturista: {
    nombre: 'Farmacia o tienda naturista', titulo: ['El Ganoderma,', 'a su manera.'],
    bajada: 'Café 3 en 1 y cápsulas con extracto de Ganoderma.', destino: 'hablador-naturista',
  },
}
export function negocioDe(v: unknown): Negocio {
  return typeof v === 'string' && v in NEGOCIOS ? (v as Negocio) : 'cafeteria'
}
/** El negocio de un QR: `hablador-salon` → salon. */
export function negocioDelDestino(destino: string): Negocio | null {
  const n = (Object.keys(NEGOCIOS) as Negocio[]).find((k) => NEGOCIOS[k].destino === destino)
  return n ?? null
}
