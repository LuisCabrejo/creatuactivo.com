/**
 * Copyright © 2026 CreaTuActivo.com
 * Todos los derechos reservados.
 *
 * /productos/ganocafe-3-en-1 — la página del Ganocafé 3 en 1 para buscadores
 * (3 dic 2026, la primera; el porqué → ../paginas-producto.ts).
 *
 * Atiende Liliana Patricia Moreno (Director, 3 dic 2026): quien llega desde Google
 * queda en su tienda. Si su ficha no se puede leer, la página sale igual, con el
 * equipo de CreaTuActivo y el catálogo general, y se vuelve a armar en una hora.
 *
 * El título apunta a lo que se busca en Colombia: «ganocafe» y «gano cafe 3 en 1»
 * (100-1 mil al mes cada variante, «ganocafe» sola 1-10 mil), «gano cafe precio» y
 * «cómo se prepara». El precio va en la descripción para el buscador, pero no en la
 * vista previa para redes (Director, 2 nov 2026: se ve al abrir la ficha).
 */

import type { Metadata } from 'next'
import PaginaProducto from '../PaginaProducto'
import { productData, PREGUNTAS, pesos } from '../catalogo-datos'
import { tarjetaProducto } from '../og'
import { resolver, aSocio } from '../socio'
import { PAGINAS_PRODUCTO, urlPaginaProducto } from '../paginas-producto'

const ID = 'ganocafe-3-en-1'

// La página se sirve hecha y se rehace cada hora (el socio que atiende puede cambiar de foto o de slug).
// `force-static` hace falta: tienePagoGano (socio-ref.ts) consulta con cache 'no-store', y sin esto
// Next armaba la página en cada visita (así salió el 3 dic). La consulta sigue fresca en cada rehechura.
export const dynamic = 'force-static'
export const revalidate = 3600

async function quienAtiende() {
  try {
    const r = await resolver(PAGINAS_PRODUCTO[ID].atiende)
    // Solo un socio con la cuenta en Colombia: la página cotiza en pesos.
    return r && r.pais === 'CO' ? r : null
  } catch {
    return null
  }
}

export async function generateMetadata(): Promise<Metadata> {
  const p = productData[ID]
  const url = urlPaginaProducto(ID)!
  const r = await quienAtiende()
  return {
    title: 'Ganocafé 3 en 1: precio en Colombia y cómo se prepara',
    // El cierre dice cómo se paga, igual que la nota bajo el botón: con pago directo, a Gano Excel.
    description: `El Gano Café 3 en 1 de Gano Excel: café, crema y azúcar en un sobre, con extracto de Ganoderma. ${p.presentacion}, ${pesos(p.price)}. ${r?.pagoGano ? 'Se paga directo a Gano Excel.' : 'Su pedido sale por WhatsApp.'}`,
    alternates: { canonical: url },
    openGraph: {
      title: p.name,
      description: `${p.shortDescription} ${p.presentacion}.`,
      url,
      siteName: 'CreaTuActivo',
      locale: 'es_CO',
      type: 'website',
      images: [tarjetaProducto(ID, p.name, 'CO')],
    },
    twitter: { card: 'summary_large_image', title: p.name, description: `${p.shortDescription} ${p.presentacion}.` },
    // El código del socio para tracking.js, como en su catálogo: la visita queda a su nombre.
    other: r ? { 'constructor-ref': r.constructorId } : undefined,
  }
}

export default async function GanocafeTresEnUno() {
  const r = await quienAtiende()
  return (
    <PaginaProducto
      id={ID}
      socio={r ? aSocio(r) : null}
      preguntas={PREGUNTAS}
      relacionados={['ganocafe-clasico', 'ganorico-latte-rico']}
    />
  )
}
