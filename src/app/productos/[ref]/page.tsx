/**
 * Copyright © 2026 CreaTuActivo.com
 * Todos los derechos reservados.
 *
 * El catálogo de UN distribuidor: /productos/{slug}
 *
 * Desde el 17 oct 2026 cada catálogo lleva el slug de su distribuidor (Director):
 * /productos/luis-cabrejo y no /productos/luis-cabrejo-1288. El servidor resuelve
 * el slug, y:
 *   · un enlace viejo con el código o con un seudónimo anterior redirige (308) al
 *     slug vigente, conservando ?carrito=;
 *   · la página publica el código del socio en <meta name="constructor-ref">, que
 *     es de donde lo toma tracking.js (antes solo lo reconocía en la dirección, y
 *     solo con forma de código: con el slug la visita quedaba sin dueño);
 *   · la tarjeta para compartir lleva /productos/{slug}. Antes heredaba la de
 *     /productos, así que al compartir el catálogo en Facebook se publicaba el
 *     enlace pelado y la visita no quedaba a nombre de nadie (misma trampa que la
 *     presentación, 24 sep 2026).
 * Un ref que no corresponde a ningún socio muestra el catálogo sin socio, nunca
 * una página de error: es un enlace que alguien compartió.
 */

import { permanentRedirect } from 'next/navigation'
import CatalogoTienda from '../CatalogoTienda'
import { tarjetaCatalogo, tarjetaLinea } from '../og'
import { resolver, aSocio, paisDeLaVisita } from '../socio'

export const dynamic = 'force-dynamic'

export default async function CatalogoDelSocio({
  params,
  searchParams,
}: {
  params: { ref: string }
  searchParams?: Record<string, string | string[] | undefined>
}) {
  const r = await resolver(params.ref)
  if (r?.slug && r.slug !== params.ref) {
    // El carrito y el país viajan: sin ?pais, el enlace de un socio de Colombia
    // que comparte para Estados Unidos caía al catálogo de Colombia. La línea
    // también (28 nov 2026): sin ella, el flyer de una línea abría el catálogo arriba.
    const consulta = new URLSearchParams()
    for (const k of ['carrito', 'pais', 'linea']) if (typeof searchParams?.[k] === 'string') consulta.set(k, searchParams[k] as string)
    permanentRedirect(`/productos/${r.slug}${consulta.toString() ? `?${consulta}` : ''}`)
  }
  return <CatalogoTienda socioInicial={r ? aSocio(r) : null} pais={paisDeLaVisita(r, searchParams)} />
}

export async function generateMetadata({ params, searchParams }: { params: { ref: string }; searchParams?: Record<string, string | string[] | undefined> }) {
  const r = await resolver(params.ref)
  const pais = paisDeLaVisita(r, searchParams)
  const esUS = pais === 'US'
  // Brasil (5 dic 2026), en portugués y sin el Ganoderma: allá la línea es trufada.
  const titulo = pais === 'BR' ? 'Catálogo Gano Excel 2026: cafés e chocolate trufados'
    // Bolivia (6 dic 2026): la línea PIOIR, cinco productos.
    : pais === 'BO' ? 'Catálogo Gano iTouch Bolivia 2026: café, chocolate y cápsulas de Ganoderma'
    // Chile (7 dic 2026): Gano iTouch, café con trufa y cuidado personal.
    : pais === 'CL' ? 'Catálogo Gano iTouch Chile 2026: Ganocafé con trufa y cuidado personal'
    // Perú (12 dic 2026): Gano iTouch, la línea PIOIR y el cuidado personal, en dólares.
    : pais === 'PE' ? 'Catálogo Gano iTouch Perú 2026: café, chocolate y cuidado personal'
    // Ecuador (13 dic 2026): Gano iTouch, la línea PIOIR, en dólares con IVA.
    : pais === 'EC' ? 'Catálogo Gano iTouch Ecuador 2026: café, chocolate, cereal y cápsulas'
    // Panamá (13 dic 2026): Gano iTouch, la línea PIOIR y Luvoco, en dólares.
    : pais === 'PA' ? 'Catálogo Gano iTouch Panamá 2026: café, chocolate, cereal y cápsulas'
    // México (17 dic 2026): Gano Excel, siete productos en pesos mexicanos.
    : pais === 'MX' ? 'Catálogo Gano Excel México 2026: café, chocolate y cuidado personal'
    // El Salvador (17 dic 2026): Gano iTouch, cinco cajas de Gano Excel en dólares con IVA.
    : pais === 'SV' ? 'Catálogo Gano iTouch El Salvador 2026: Ganocafé y Gano Schokolade'
    // Estados Unidos (16 dic 2026): nombra su país; antes era idéntico al de Colombia.
    : esUS ? 'Catálogo Gano Excel USA 2026: café, bebidas y suplementos con Ganoderma'
    : 'Catálogo Gano Excel 2026: café, bebidas y suplementos con Ganoderma'
  // El país va en la dirección de la tarjeta: Facebook abre el og:url, y sin él un
  // catálogo de Estados Unidos compartido por un socio de Colombia abría el de aquí.
  // La línea (28 nov 2026): el flyer de una línea comparte /productos/{slug}?linea=…;
  // la tarjeta lleva la imagen de esa línea y la url la conserva, para que Facebook
  // también abra el catálogo en ella.
  const idLinea = typeof searchParams?.linea === 'string' ? searchParams.linea : ''
  const linea = idLinea ? tarjetaLinea(idLinea, pais) : null
  const consulta = new URLSearchParams()
  if (typeof searchParams?.pais === 'string') consulta.set('pais', pais.toLowerCase())
  if (linea) consulta.set('linea', idLinea)
  const url = `https://creatuactivo.com/productos/${r?.slug ?? params.ref}${consulta.toString() ? `?${consulta}` : ''}`
  const descripcion = pais === 'BR'
    ? `As quatro bebidas trufadas da Gano Excel no Brasil: 3 em 1, Clássico, Latte e Chocolate.${r ? ` Quem atende você: ${aSocio(r).nombre}.` : ''}`
    : pais === 'BO'
    ? `Café 3 en 1, Café Negro, Chocolate y cápsulas PIOIR de Gano iTouch, con su precio en bolivianos.${r ? ` Le atiende ${aSocio(r).nombre}: el pedido le llega a ${aSocio(r).primerNombre} por WhatsApp.` : ' El pedido se hace con su distribuidor por WhatsApp.'}`
    : pais === 'CL'
    ? `Ganocafé ClassiRico, LatteRico y ShokoRico, y el cuidado personal de Gano iTouch, con su precio en pesos chilenos.${r ? ` Le atiende ${aSocio(r).nombre}: el pedido le llega a ${aSocio(r).primerNombre} por WhatsApp.` : ' El pedido se hace con su distribuidor por WhatsApp.'}`
    : pais === 'PE'
    ? `Café, chocolate, rooibos y cuidado personal de Gano iTouch, con su precio en dólares.${r ? ` Le atiende ${aSocio(r).nombre}: el pedido le llega a ${aSocio(r).primerNombre} por WhatsApp.` : ' El pedido se hace con su distribuidor por WhatsApp.'}`
    : pais === 'EC'
    ? `Café, chocolate, cereal y cápsulas de Gano iTouch, con su precio en dólares.${r ? ` Le atiende ${aSocio(r).nombre}: el pedido le llega a ${aSocio(r).primerNombre} por WhatsApp.` : ' El pedido se hace con su distribuidor por WhatsApp.'}`
    : pais === 'PA'
    ? `Café, chocolate, cereal y café en cápsula de Gano iTouch, con su precio en dólares.${r ? ` Le atiende ${aSocio(r).nombre}: el pedido le llega a ${aSocio(r).primerNombre} por WhatsApp.` : ' El pedido se hace con su distribuidor por WhatsApp.'}`
    : pais === 'MX'
    ? `Café, chocolate, cereal, jabón y crema dental de Gano Excel, con su precio en pesos mexicanos.${r ? ` Le atiende ${aSocio(r).nombre}: el pedido le llega a ${aSocio(r).primerNombre} por WhatsApp.` : ' El pedido se hace con su distribuidor por WhatsApp.'}`
    : pais === 'SV'
    ? `Ganocafé, Ganorico y Gano Schokolade de Gano iTouch, con su precio en dólares.${r ? ` Le atiende ${aSocio(r).nombre}: el pedido le llega a ${aSocio(r).primerNombre} por WhatsApp.` : ' El pedido se hace con su distribuidor por WhatsApp.'}`
    : esUS
    ? `Los 17 productos de Gano Excel USA con su precio en dólares.${r ? ` Le atiende ${aSocio(r).nombre}: el pedido se hace con ${aSocio(r).primerNombre} por WhatsApp.` : ' El pedido se hace con su distribuidor por WhatsApp.'}`
    : r
    ? `Los 22 productos de Gano Excel con su precio en pesos. Le atiende ${aSocio(r).nombre}: ${r.pagoGano ? 'paga directo a Gano Excel.' : `el pedido se hace con ${aSocio(r).primerNombre} por WhatsApp.`}`
    : 'Los 22 productos de Gano Excel con su precio en pesos: café, bebidas, suplementos y cuidado personal.'
  return {
    title: titulo,
    description: descripcion,
    // La versión oficial es /productos: cada socio tiene su copia del catálogo, y
    // sin canonical competían entre sí como contenido duplicado (1 oct 2026).
    // ⚠️ Solo Colombia (17 dic 2026): /productos ES el catálogo de Colombia. El de otro
    // país declara su propia dirección; si no, quien siga la canónica (un buscador, o un
    // navegador al compartir) llega al catálogo y a la tarjeta de Colombia.
    alternates: { canonical: pais === 'CO' ? 'https://creatuactivo.com/productos' : url },
    // La imagen se declara: al definir su propio openGraph, la página deja de heredar
    // la de /productos y la tarjeta salía sin imagen. Es la misma (og.ts).
    openGraph: {
      title: titulo, description: descripcion, url, siteName: 'CreaTuActivo', locale: pais === 'BR' ? 'pt_BR' : pais === 'BO' ? 'es_BO' : pais === 'CL' ? 'es_CL' : pais === 'PE' ? 'es_PE' : pais === 'EC' ? 'es_EC' : pais === 'PA' ? 'es_PA' : pais === 'MX' ? 'es_MX' : pais === 'SV' ? 'es_SV' : esUS ? 'es_US' : 'es_CO', type: 'website',
      // Cada país con su tarjeta (og.ts).
      images: [linea ?? tarjetaCatalogo(pais)],
    },
    twitter: { card: 'summary_large_image', title: titulo, description: descripcion },
    // tracking.js lee el dueño de la visita de aquí (ver la cabecera).
    other: r ? { 'constructor-ref': r.constructorId } : undefined,
  }
}
