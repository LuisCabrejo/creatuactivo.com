/**
 * Copyright © 2026 CreaTuActivo.com
 * Todos los derechos reservados.
 *
 * El socio dueño de un catálogo, resuelto en el servidor desde el ref de la URL.
 * Lo usan el catálogo del socio (/productos/{slug}, [ref]/page.tsx) y el enlace
 * directo a un producto (/productos/{slug}/{producto}, 29 oct 2026). Salió de
 * [ref]/page.tsx para que los dos resuelvan igual.
 */

import { cache } from 'react'
import { createClient } from '@supabase/supabase-js'
import type { Socio } from './CatalogoTienda'
import { tienePagoGano } from '@/lib/socio-ref'
import { CATALOGOS, paisCatalogo, type PaisCatalogo } from './catalogo'

const RE_REF = /^[a-z0-9-]{2,80}$/

/**
 * `pais` (27 nov 2026): el catálogo es el del país en que el socio está inscrito en
 * Gano (`private_users.pais`; sin él, el árbol de Gano por su código), porque es la
 * cuenta con la que compra y despacha. No el `mercado` para el que comparte: una
 * socia inscrita en Colombia que comparte para Estados Unidos no puede despachar
 * desde allá.
 */
export interface Resuelto {
  slug: string | null; constructorId: string; nombre: string; foto: string | null; pagoGano: boolean; pais: PaisCatalogo
  /**
   * Solo para un socio de Bolivia (6 dic 2026), en dígitos: allá el pedido le llega
   * directo a él por WhatsApp (catalogo.ts, `pedidoAlSocio`). En Colombia el pedido
   * va a Queswa y el número del socio no sale en la página.
   */
  whatsapp: string | null
}

/**
 * Resuelve el ref de la URL al socio, UNA vez por petición y en dos idas a la base.
 *
 * 🛑 Hasta el 24 oct 2026 (Director: el catálogo «se siente largo y pesado») esta
 * función corría dos veces por petición —la página y generateMetadata la llamaban
 * por separado— y hacía hasta cuatro consultas EN SERIE cada vez, más una quinta
 * para el pago directo: unas diez idas a Supabase antes del primer byte, con la
 * ruta en `force-dynamic`. Y un enlace viejo con el código pagaba todo eso dos
 * veces: una para el 308 y otra en el slug. Ahora `cache()` de React comparte el
 * resultado entre la página y la metadata dentro de la misma petición, las tres
 * búsquedas del ref (slug vigente · seudónimo anterior · código) salen juntas, y
 * el nombre y el pago directo también.
 */
export const resolver = cache(async (refCrudo: string): Promise<Resuelto | null> => {
  const ref = decodeURIComponent(refCrudo || '').toLowerCase()
  if (!RE_REF.test(ref)) return null
  const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!)
  const columnas = 'slug, constructor_id, foto_url'

  // 1. El slug vigente · 2. un seudónimo anterior · 3. el código — a la vez
  const [porSlug, alias, porCodigo] = await Promise.all([
    supabase.from('constructor_slugs').select(columnas).eq('slug', ref).maybeSingle(),
    supabase.from('constructor_slug_aliases').select('constructor_id').eq('slug', ref).maybeSingle(),
    supabase.from('constructor_slugs').select(columnas).eq('constructor_id', ref).maybeSingle(),
  ])
  let fila = porSlug.data
  if (!fila) {
    if (alias.data?.constructor_id) {
      const id = alias.data.constructor_id
      fila = (await supabase.from('constructor_slugs').select(columnas).eq('constructor_id', id).maybeSingle()).data
        ?? { slug: null, constructor_id: id, foto_url: null }
    } else {
      fila = porCodigo.data ?? { slug: null, constructor_id: ref, foto_url: null }
    }
  }

  const [usuario, pagoGano] = await Promise.all([
    supabase.from('private_users').select('name, pais, gano_excel_id, whatsapp').eq('constructor_id', fila.constructor_id).maybeSingle(),
    // «Pagar a Gano Excel» (17 oct 2026): solo si el socio tiene su contraseña de Gano guardada.
    tienePagoGano(fila.constructor_id),
  ])
  if (!usuario.data?.name) return null
  let pais: string | null = usuario.data.pais ?? null
  if (!pais && usuario.data.gano_excel_id) {
    // Solo sin país en la cuenta (dos de 56 el 27 nov 2026): el árbol de Gano lo sabe por el código.
    const { data } = await supabase.rpc('pais_gano_de_codigo', { p_codigo: String(usuario.data.gano_excel_id) })
    pais = typeof data === 'string' ? data : null
  }
  // El pago directo a Gano existe solo en Colombia (6 dic 2026): es el único back
  // office con Cargar Compras (queswa.app src/lib/backoffice-gano.ts). Un socio de
  // Bolivia con contraseña guardada no muestra el botón; su cliente le paga a él.
  const pagoEnSuPais = pagoGano && (pais ?? 'CO') === 'CO'
  const paisDelCatalogo = paisCatalogo(pais)
  const digitos = (usuario.data.whatsapp ?? '').replace(/\D/g, '')
  // Bolivia, Chile (7 dic 2026), Perú (12 dic 2026), Ecuador y Panamá (13 dic 2026): el pedido sale directo al WhatsApp del socio.
  const whatsapp = CATALOGOS[paisDelCatalogo].pedidoAlSocio && digitos.length >= 8 ? digitos : null
  return { slug: fila.slug, constructorId: fila.constructor_id, nombre: usuario.data.name, foto: fila.foto_url, pagoGano: pagoEnSuPais, pais: paisDelCatalogo, whatsapp }
})

export function aSocio(r: Resuelto): Socio {
  const partes = r.nombre.trim().split(/\s+/)
  return { nombre: partes.slice(0, 2).join(' '), primerNombre: partes[0], foto: r.foto, slug: r.slug, constructorId: r.constructorId, pagoGano: r.pagoGano, whatsapp: r.whatsapp }
}

/**
 * El país del catálogo en esta visita: el de la cuenta del socio. `?pais=us` o
 * `?pais=co` lo fuerzan, para revisar un catálogo antes de que exista un socio de
 * ese país (como en la Presentación). `?pais=br` (5 dic 2026) abre el de Brasil, que
 * desde el 10 dic 2026 también ve el socio inscrito allá (catalogo.ts), y `?pais=bo`
 * (6 dic 2026) el de Bolivia, `?pais=cl` (7 dic 2026) el de Chile, `?pais=pe` (12 dic
 * 2026) el de Perú, `?pais=ec` (13 dic 2026) el de Ecuador `?pais=pa` (13 dic
 * 2026) el de Panamá `?pais=mx` (17 dic 2026) el de México y `?pais=sv` (17 dic 2026) el de El Salvador. Sin socio, Colombia.
 */
export function paisDeLaVisita(r: Resuelto | null, busqueda?: Record<string, string | string[] | undefined>): PaisCatalogo {
  const forzado = typeof busqueda?.pais === 'string' ? busqueda.pais.toUpperCase() : ''
  if (forzado === 'US' || forzado === 'CO' || forzado === 'BR' || forzado === 'BO' || forzado === 'CL' || forzado === 'PE' || forzado === 'EC' || forzado === 'PA' || forzado === 'MX' || forzado === 'SV') return forzado
  return r?.pais ?? 'CO'
}
