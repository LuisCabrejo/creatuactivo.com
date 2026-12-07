/**
 * Copyright © 2026 CreaTuActivo.com
 * Todos los derechos reservados.
 *
 * Los datos estructurados del catálogo (la lista de los 22 productos y sus
 * preguntas) viven en layout.tsx, que envuelve todo /productos. Solo van en
 * /productos, el catálogo público de Colombia, que es el que se indexa:
 *   · Las páginas de producto (3 dic 2026): una página de producto con 23
 *     productos declarados es, para Google, una página de categoría, y pierde el
 *     fragmento de producto. Llevan los suyos (PaginaProducto.tsx).
 *   · El catálogo del socio, /productos/{slug} y sus fichas (7 dic 2026): puede ser
 *     el de otro país (Estados Unidos, Brasil, Bolivia, Chile), y ahí la lista
 *     declaraba los productos de Colombia en COP: la ficha de la ClassiRico de
 *     Chile le decía a Google 22 productos colombianos en pesos colombianos. Ya
 *     apuntan su canonical a /productos, que lleva la lista.
 * usePathname también responde en el servidor, así que el HTML que se sirve ya
 * sale sin ellos.
 */

'use client'

import { usePathname } from 'next/navigation'

export default function SoloEnCatalogo({ children }: { children: React.ReactNode }) {
  const ruta = usePathname()
  return ruta === '/productos' || ruta === '/productos/' ? <>{children}</> : null
}
