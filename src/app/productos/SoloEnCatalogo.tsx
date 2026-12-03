/**
 * Copyright © 2026 CreaTuActivo.com
 * Todos los derechos reservados.
 *
 * Los datos estructurados del catálogo (la lista de los 22 productos y sus
 * preguntas) viven en layout.tsx, que envuelve también a las páginas de producto
 * (3 dic 2026). Ahí no van: una página de producto con 23 productos declarados es,
 * para Google, una página de categoría, y pierde el fragmento de producto. Este
 * envoltorio los omite en esas rutas; usePathname también responde en el servidor,
 * así que el HTML que se sirve ya sale sin ellos.
 */

'use client'

import { usePathname } from 'next/navigation'
import { esPaginaProducto } from './paginas-producto'

export default function SoloEnCatalogo({ children }: { children: React.ReactNode }) {
  return esPaginaProducto(usePathname()) ? null : <>{children}</>
}
