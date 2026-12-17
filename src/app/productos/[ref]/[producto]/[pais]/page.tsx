/**
 * Copyright © 2026 CreaTuActivo.com
 * Todos los derechos reservados.
 *
 * La ficha de un producto con el país EN LA DIRECCIÓN: /productos/{slug}/{producto}/us
 * (17 dic 2026). Es el enlace que comparten queswa.app y la tienda. WhatsApp no
 * distinguía `?pais=us` y mostraba la tarjeta de Colombia; con el país en la ruta, cada
 * país muestra la suya. Importa más aquí que en el catálogo: un mismo código de
 * producto (`cafe-3-en-1`) existe en varios países.
 *
 *   · La persona va a la ficha de siempre (`?pais=us`), que es la tienda.
 *   · Al robot de la vista previa no se le redirige: lee aquí la tarjeta.
 */

import { notFound, redirect } from 'next/navigation'
import { headers } from 'next/headers'
import { CATALOGOS } from '../../../catalogo'
import { generateMetadata as tarjetaDeLaFicha } from '../page'
import { esScraperDePreview } from '@/lib/scraper-preview'

export const dynamic = 'force-dynamic'

type Parametros = { ref: string; producto: string; pais: string }
type Busqueda = Record<string, string | string[] | undefined>

const esPais = (pais: string) => /^[a-z]{2}$/.test(pais) && Object.prototype.hasOwnProperty.call(CATALOGOS, pais.toUpperCase())

export default function FichaConPais({ params, searchParams }: { params: Parametros; searchParams?: Busqueda }) {
  if (!esPais(params.pais)) notFound()
  const consulta = new URLSearchParams()
  for (const [k, v] of Object.entries(searchParams ?? {})) if (typeof v === 'string') consulta.set(k, v)
  consulta.set('pais', params.pais)
  const ficha = `/productos/${params.ref}/${params.producto}?${consulta}`
  const existe = CATALOGOS[params.pais.toUpperCase() as keyof typeof CATALOGOS].productos[decodeURIComponent(params.producto).toLowerCase()]
  // Un producto que ya no existe allá sigue el camino de siempre: el catálogo del socio.
  if (existe && !existe.promocion && esScraperDePreview(headers().get('user-agent'))) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#0F1115', color: '#E5E5E5', fontFamily: 'sans-serif' }}>
        <a href={ficha} style={{ color: '#C5A059' }}>{existe.name}</a>
      </div>
    )
  }
  redirect(ficha)
}

export async function generateMetadata({ params }: { params: Parametros }) {
  if (!esPais(params.pais)) return {}
  const meta = await tarjetaDeLaFicha({ params, searchParams: { pais: params.pais } })
  if (!('openGraph' in meta) || !meta.openGraph) return {}
  // La misma tarjeta de la ficha, con la dirección de este enlace.
  const url = `${meta.openGraph.url.split('?')[0]}/${params.pais}`
  return { ...meta, robots: { index: false }, alternates: { canonical: url }, openGraph: { ...meta.openGraph, url } }
}
