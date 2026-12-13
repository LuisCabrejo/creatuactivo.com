/**
 * Copyright © 2026 CreaTuActivo.com
 * Todos los derechos reservados.
 *
 * LA PÁGINA DE UN PRODUCTO PARA BUSCADORES — /productos/{producto} (3 dic 2026).
 * El porqué y cómo se suma un producto → paginas-producto.ts.
 *
 * Componente de servidor: todo lo que la ficha del catálogo muestra en una hoja
 * (descripción, preparación, ingredientes) aquí va en el HTML, que es lo que lee
 * Google. El texto sale entero de catalogo-datos.ts: la página no trae copy propio
 * fuera del título y la descripción de su metadata.
 *
 * No hay carrito aquí. «Agregar a mi pedido» lleva a la tienda del socio que
 * atiende, con el producto ya en el pedido (?carrito=, que abre la hoja del pedido):
 * la cantidad, el pago directo a Gano Excel, el envío por WhatsApp y los avisos al
 * socio son los de siempre, sin una segunda copia del pedido que mantener.
 */

import Image from 'next/image'
import Link from 'next/link'
import { Store, ChevronRight } from 'lucide-react'
import StrategicNavigation from '@/components/StrategicNavigation'
import type { Socio } from './CatalogoTienda'
import { productData, LINEAS, imagenVitrina, pesos } from './catalogo-datos'
import { ESTILOS } from './estilos-tienda'
import { SITIO, urlPaginaProducto, POLITICA_DEVOLUCION } from './paginas-producto'
import { tarjetaProducto } from './og'
import { INVENTARIO_GANO } from '@/lib/gano-inventario'

interface Props {
  id: string
  socio: Socio | null
  preguntas: { p: string; r: string }[]
  relacionados: string[]
}

/** La tienda del socio que atiende (o el catálogo general, si no se pudo resolver). */
function tiendaDe(socio: Socio | null): string {
  return socio?.slug ? `/productos/${socio.slug}` : '/productos'
}

/** La ficha de otro producto en la tienda del socio. */
function fichaDe(socio: Socio | null, id: string): string {
  return socio?.slug ? `/productos/${socio.slug}/${id}` : `/productos?producto=${id}`
}

/** Después de dos puntos, la frase sigue en minúscula: «Cuándo: a primera hora…». */
function enMinuscula(s: string): string {
  return s.charAt(0).toLowerCase() + s.slice(1)
}

export default function PaginaProducto({ id, socio, preguntas, relacionados }: Props) {
  const p = productData[id]
  const url = urlPaginaProducto(id) ?? `${SITIO}/productos`
  const linea = LINEAS.find((l) => l.ids.includes(id))?.nombre ?? 'Productos'
  const agregar = `${tiendaDe(socio)}?carrito=${id}`
  const pagoGano = !!(socio && socio.pagoGano)

  const productoSchema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    '@id': `${url}#producto`,
    name: p.name,
    description: p.shortDescription,
    // Google pide varias proporciones: la foto vertical de la vitrina, la del fabricante y la tarjeta ancha de redes.
    image: [`${SITIO}${imagenVitrina(id)}`, `${SITIO}${p.image}`, tarjetaProducto(id, p.name, 'CO').url],
    // El código del producto en Gano Excel (el de su inventario, gano-inventario.ts).
    ...(INVENTARIO_GANO[id] ? { sku: String(INVENTARIO_GANO[id]) } : {}),
    brand: { '@type': 'Brand', name: 'Gano Excel' },
    category: linea,
    offers: {
      '@type': 'Offer',
      url,
      priceCurrency: 'COP',
      price: String(p.price),
      availability: 'https://schema.org/InStock',
      itemCondition: 'https://schema.org/NewCondition',
      hasMerchantReturnPolicy: POLITICA_DEVOLUCION,
    },
  }
  const migasSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Inicio', item: SITIO },
      { '@type': 'ListItem', position: 2, name: 'Productos', item: `${SITIO}/productos` },
      { '@type': 'ListItem', position: 3, name: p.name, item: url },
    ],
  }
  // Las mismas preguntas que se ven abajo: Google exige que coincidan con lo visible.
  const preguntasSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: preguntas.map((q) => ({ '@type': 'Question', name: q.p, acceptedAnswer: { '@type': 'Answer', text: q.r } })),
  }

  return (
    <div className="tienda">
      <style dangerouslySetInnerHTML={{ __html: ESTILOS + ESTILOS_PRODUCTO }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productoSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(migasSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(preguntasSchema) }} />
      <StrategicNavigation />

      <main>
        {/* ── El producto: foto, nombre, precio y el botón ─────────────────── */}
        <section className="tienda-ancho producto-principal">
          <div className="tienda-foto producto-foto">
            <Image src={imagenVitrina(id)} alt={p.name} fill sizes="(min-width: 768px) 480px, 100vw" priority />
          </div>
          <div className="producto-datos">
            <p className="tienda-ceja">{linea} · Gano Excel</p>
            <h1 className="tienda-titulo">{p.name}</h1>
            <p className="tienda-bajada">{p.shortDescription}</p>
            <p className="tienda-presentacion">{p.presentacion}{p.invima ? ` · Registro ${p.invima}` : ''}</p>
            <p className="producto-precio">{pesos(p.price)} <span>COP</span></p>
            <a href={agregar} className="tienda-boton tienda-agregar grande producto-boton">Agregar a mi pedido</a>
            <p className="producto-nota">
              {/* La misma regla que la cabecera de la tienda: en Colombia, con pago directo, se paga solo a Gano Excel (27 nov 2026). */}
              {pagoGano
                ? 'Elija la cantidad y pague directo a Gano Excel.'
                : 'Elija la cantidad y termine su pedido por WhatsApp.'}
            </p>
            <div className="tienda-socio">
              <div className="tienda-socio-foto" aria-hidden="true">
                {socio?.foto
                  // eslint-disable-next-line @next/next/no-img-element -- la foto vive en Supabase Storage, fuera de images.remotePatterns
                  ? <img src={socio.foto} alt="" width={44} height={44} />
                  : <Store className="h-5 w-5" />}
              </div>
              <div>
                <p className="tienda-socio-nombre">{socio ? `Le atiende ${socio.nombre}` : 'Le atiende el equipo de CreaTuActivo'}</p>
                <p className="tienda-socio-rol">Distribuidor independiente · Gano Excel fabrica y despacha</p>
              </div>
            </div>
          </div>
        </section>

        <div className="tienda-ancho producto-cuerpo">
          {/* ── Lo que trae ─────────────────────────────────────────────────── */}
          <section className="producto-bloque">
            <h2>Lo que trae</h2>
            <ul className="producto-lista">
              {p.benefits.map((b) => <li key={b}>{b}</li>)}
            </ul>
            <p className="producto-parrafo"><strong>Para quién es:</strong> {enMinuscula(p.perfilIdeal)}.</p>
          </section>

          {/* ── Cómo se prepara ─────────────────────────────────────────────── */}
          <section className="producto-bloque">
            <h2>Cómo se prepara</h2>
            <p className="producto-parrafo">{p.usage}</p>
            <ul className="producto-lista">
              {p.ritual.map((r) => <li key={r}>{r}</li>)}
            </ul>
            <p className="producto-parrafo"><strong>Cuándo:</strong> {enMinuscula(p.momentoConsumo)}.</p>
          </section>

          {/* ── Ingredientes ────────────────────────────────────────────────── */}
          <section className="producto-bloque">
            <h2>Ingredientes</h2>
            <ul className="producto-lista">
              {p.ingredients.map((i) => <li key={i}>{i}</li>)}
            </ul>
          </section>

          {/* ── Preguntas ───────────────────────────────────────────────────── */}
          <section className="tienda-preguntas">
            <h2>Preguntas frecuentes</h2>
            {preguntas.map((q) => (
              <details key={q.p}>
                <summary>{q.p}</summary>
                <p>{q.r}</p>
              </details>
            ))}
          </section>

          {/* ── Otros productos de la misma tienda ──────────────────────────── */}
          {relacionados.length > 0 && (
            <section className="producto-bloque">
              <h2>También le puede gustar</h2>
              <div className="producto-relacionados">
                {relacionados.filter((r) => productData[r]).map((r) => {
                  const q = productData[r]
                  return (
                    <Link key={r} href={fichaDe(socio, r)} className="tienda-tarjeta producto-relacionado">
                      <span className="tienda-foto">
                        <Image src={imagenVitrina(r)} alt={q.name} fill sizes="(min-width: 768px) 220px, 45vw" />
                      </span>
                      <span className="tienda-tarjeta-texto">
                        <span className="tienda-nombre">{q.name}</span>
                        <span className="tienda-presentacion">{q.presentacion}</span>
                        <span className="tienda-precio">{pesos(q.price)}</span>
                      </span>
                    </Link>
                  )
                })}
              </div>
            </section>
          )}

          <p className="producto-catalogo">
            <Link href={tiendaDe(socio)} className="tienda-enlace">Ver todo el catálogo <ChevronRight className="h-4 w-4" /></Link>
          </p>
        </div>
      </main>
    </div>
  )
}

const ESTILOS_PRODUCTO = `
.producto-principal { display: grid; gap: 20px; padding-top: 20px; padding-bottom: 8px; }
@media (min-width: 768px) { .producto-principal { grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr); gap: 40px; align-items: center; padding-top: 44px; } }
.producto-foto { max-width: 480px; width: 100%; margin: 0 auto; border-radius: var(--t-radio); }
.producto-datos .tienda-bajada { margin-bottom: 10px; }
.producto-precio { font-size: 28px; font-weight: 700; margin: 10px 0 16px; font-variant-numeric: tabular-nums; color: var(--t-tinta); }
.producto-precio span { font-size: 14px; font-weight: 600; color: var(--t-tinta-3); }
.producto-boton { max-width: 26rem; text-decoration: none; }
.producto-nota { font-size: 13.5px; color: var(--t-tinta-2); margin: 10px 0 18px; max-width: 26rem; }
.producto-cuerpo { padding-bottom: 72px; }
.producto-bloque { margin-top: 40px; }
.producto-bloque h2 { font-family: var(--font-serif); font-size: 22px; margin: 0 0 14px; }
.producto-lista { margin: 0; padding: 0; list-style: none; display: grid; gap: 8px; max-width: 44em; }
.producto-lista li { background: var(--t-superficie); border: 1px solid var(--t-linea); border-radius: 10px; padding: 12px 14px; font-size: 15px; line-height: 1.45; color: var(--t-tinta-2); }
.producto-parrafo { font-size: 15px; line-height: 1.6; color: var(--t-tinta-2); max-width: 44em; margin: 12px 0 0; }
.producto-parrafo strong { color: var(--t-tinta); }
.producto-parrafo + .producto-lista { margin-top: 12px; }
.producto-relacionados { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; max-width: 30rem; }
.producto-relacionado { text-decoration: none; color: inherit; }
.producto-catalogo { margin-top: 28px; }
`
