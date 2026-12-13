/**
 * Copyright © 2026 CreaTuActivo.com
 * Todos los derechos reservados.
 *
 * /productos: el catálogo público de Colombia, el que se indexa. La tienda es
 * CatalogoTienda.tsx (cliente), que también pintan los catálogos de los socios
 * (/productos/{slug} y sus fichas) en cualquier país.
 *
 * Los datos estructurados (la lista de los 22 productos en COP y sus preguntas)
 * van aquí y solo aquí (13 dic 2026). Antes vivían en layout.tsx y un componente de
 * cliente los escondía fuera de /productos; pero, al ser hijos de un componente de
 * cliente, viajaban igual en los datos de la página (unos 25 KB): el catálogo de
 * Panamá, de Ecuador o de Estados Unidos llevaba en su HTML los 22 productos de
 * Colombia en pesos y la pregunta del «café negro sin azúcar». Las páginas de
 * producto llevan los suyos (PaginaProducto.tsx).
 */

import CatalogoTienda from './CatalogoTienda'
import { productData, LINEAS, PREGUNTAS, imagenVitrina } from './catalogo-datos'
import { urlPaginaProducto, POLITICA_DEVOLUCION } from './paginas-producto'

const siteUrl = 'https://creatuactivo.com'

export default function CatalogoColombia() {
  const listaSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Catálogo Gano Excel',
    // Sin las promociones de Gano: son temporales y no van en los datos para buscadores.
    itemListElement: LINEAS.flatMap((l) => l.ids).filter((id) => !productData[id].promocion).map((id, i) => {
      const p = productData[id]
      // El producto con página propia (paginas-producto.ts) apunta a ella.
      const propia = urlPaginaProducto(id)
      return {
        '@type': 'ListItem',
        position: i + 1,
        item: {
          '@type': 'Product',
          ...(propia ? { url: propia } : {}),
          name: p.name,
          description: p.shortDescription,
          image: `${siteUrl}${imagenVitrina(id)}`,
          brand: { '@type': 'Brand', name: 'Gano Excel' },
          offers: {
            '@type': 'Offer',
            url: propia ?? `${siteUrl}/productos`,
            priceCurrency: 'COP',
            price: String(p.price),
            availability: 'https://schema.org/InStock',
            hasMerchantReturnPolicy: POLITICA_DEVOLUCION,
          },
        },
      }
    }),
  }

  // Las mismas preguntas que se ven en la página (PREGUNTAS de catalogo-datos.ts).
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: PREGUNTAS.map((q) => ({
      '@type': 'Question',
      name: q.p,
      acceptedAnswer: { '@type': 'Answer', text: q.r },
    })),
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(listaSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <CatalogoTienda />
    </>
  )
}
