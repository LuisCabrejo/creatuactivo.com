/**
 * Copyright © 2026 CreaTuActivo.com
 * Todos los derechos reservados.
 *
 * El enlace directo a UN producto: /productos/{slug}/{producto} (29 oct 2026).
 *
 * Director: «un cliente me pregunta por el Gano Café 3 en 1, ¿le puedo enviar el
 * enlace directo?». Hasta ese día solo existía el catálogo entero: la ficha se
 * abría como una hoja encima y la dirección no cambiaba, así que no había nada
 * que copiar, y la tarjeta para compartir era la del catálogo.
 *
 * Es el mismo catálogo del socio con la ficha del producto abierta: al cerrarla,
 * la persona sigue en la tienda de ese socio. Lleva su propia tarjeta (la foto
 * del producto, og.ts) y el código del socio para tracking.js, igual que
 * [ref]/page.tsx.
 *   · Un ref viejo (código o seudónimo) redirige al slug vigente, con el producto.
 *   · Un producto que no existe, o una promoción de Gano (son temporales: el
 *     enlace sobreviviría a la promoción), va al catálogo del socio.
 */

import { permanentRedirect, redirect } from 'next/navigation'
import CatalogoTienda from '../../CatalogoTienda'
import { CATALOGOS, marcaCatalogo, type PaisCatalogo } from '../../catalogo'
import { tarjetaProducto } from '../../og'
import { resolver, aSocio, paisDeLaVisita } from '../../socio'
import { urlPaginaProducto } from '../../paginas-producto'

export const dynamic = 'force-dynamic'

type Busqueda = Record<string, string | string[] | undefined>

/** El producto del enlace, si se puede enlazar directo, en el catálogo del país del socio. */
function productoEnlazable(id: string, pais: PaisCatalogo) {
  const p = CATALOGOS[pais].productos[decodeURIComponent(id || '').toLowerCase()]
  return p && !p.promocion ? p : null
}

/**
 * El país de la ficha: el de la visita (?pais o la inscripción del socio), salvo que
 * el producto exista solo en el otro catálogo y el enlace no diga país (27 nov 2026).
 * La pieza de bienestar de Estados Unidos imprime el enlace sin ?pais=us para que se
 * lea; quien lo escribe a mano llega igual al catálogo de allá. Los ids de los dos
 * catálogos no se repiten.
 */
function paisDeLaFicha(id: string, r: Awaited<ReturnType<typeof resolver>>, searchParams?: Busqueda): PaisCatalogo {
  const visita = paisDeLaVisita(r, searchParams)
  if (typeof searchParams?.pais === 'string' || productoEnlazable(id, visita)) return visita
  const otro: PaisCatalogo = visita === 'US' ? 'CO' : 'US'
  return productoEnlazable(id, otro) ? otro : visita
}

export default async function ProductoDelSocio({ params, searchParams }: { params: { ref: string; producto: string }; searchParams?: Busqueda }) {
  const id = decodeURIComponent(params.producto || '').toLowerCase()
  const r = await resolver(params.ref)
  const pais = paisDeLaFicha(id, r, searchParams)
  // Las redirecciones conservan la consulta: sin ella, un enlace con ?pais=us
  // (el que comparte un socio de Colombia para Estados Unidos) caía al de Colombia.
  const consulta = new URLSearchParams()
  for (const [k, v] of Object.entries(searchParams ?? {})) if (typeof v === 'string') consulta.set(k, v)
  const q = consulta.toString() ? `?${consulta}` : ''
  if (!productoEnlazable(id, pais)) redirect(`/productos/${params.ref}${q}`)
  if (r?.slug && (r.slug !== params.ref || id !== params.producto)) permanentRedirect(`/productos/${r.slug}/${id}${q}`)
  return <CatalogoTienda socioInicial={r ? aSocio(r) : null} fichaInicial={id} pais={pais} />
}

export async function generateMetadata({ params, searchParams }: { params: { ref: string; producto: string }; searchParams?: Busqueda }) {
  const id = decodeURIComponent(params.producto || '').toLowerCase()
  const r = await resolver(params.ref)
  const pais = paisDeLaFicha(id, r, searchParams)
  const p = productoEnlazable(id, pais)
  if (!p) return {}
  const url = `https://creatuactivo.com/productos/${r?.slug ?? params.ref}/${id}${typeof searchParams?.pais === 'string' ? `?pais=${pais.toLowerCase()}` : ''}`
  // En los países iTouch (13 dic 2026, Director) el título lleva la marca del país.
  const marca = marcaCatalogo(pais)
  const titulo = `${p.name} · ${marca === 'Gano Excel' ? 'Catálogo Gano Excel' : marca}`
  // Sin precio en la vista previa (Director, 2 nov 2026): el enlace se comparte para que la
  // persona conozca el producto; el precio lo ve al abrir la ficha. Brasil, en portugués.
  const atiende = r ? (pais === 'BR' ? ` Quem atende você: ${aSocio(r).nombre}.` : ` Le atiende ${aSocio(r).nombre}.`) : ''
  const descripcion = `${p.shortDescription} ${p.presentacion}.${atiende}`
  return {
    title: titulo,
    description: descripcion,
    // Como el catálogo de cada socio: la versión oficial es /productos, salvo que el
    // producto tenga página propia (3 dic 2026, paginas-producto.ts): entonces es esa,
    // y lo que comparten los socios también le suma en Google.
    // Solo en Colombia: la ficha de otro país declara su propia dirección (17 dic 2026).
    alternates: { canonical: pais === 'CO' ? urlPaginaProducto(id) || 'https://creatuactivo.com/productos' : url },
    openGraph: {
      title: p.name, description: descripcion, url, siteName: 'CreaTuActivo', locale: pais === 'BR' ? 'pt_BR' : pais === 'BO' ? 'es_BO' : pais === 'CL' ? 'es_CL' : pais === 'PE' ? 'es_PE' : pais === 'EC' ? 'es_EC' : pais === 'PA' ? 'es_PA' : pais === 'MX' ? 'es_MX' : pais === 'SV' ? 'es_SV' : pais === 'US' ? 'es_US' : 'es_CO', type: 'website',
      // Cada producto con su tarjeta, también los de Estados Unidos (27 nov 2026).
      images: [tarjetaProducto(id, p.name, pais)],
    },
    twitter: { card: 'summary_large_image', title: p.name, description: descripcion },
    other: r ? { 'constructor-ref': r.constructorId } : undefined,
  }
}
