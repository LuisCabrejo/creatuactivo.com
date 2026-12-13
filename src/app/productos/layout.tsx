/**
 * Copyright © 2025 CreaTuActivo.com
 * Todos los derechos reservados.
 *
 * Este software es propiedad privada y confidencial de CreaTuActivo.com.
 * Prohibida su reproducción, distribución o uso sin autorización escrita.
 *
 * Para consultas de licenciamiento: legal@creatuactivo.com
 */

import type { Metadata } from 'next'
import { TARJETA_CATALOGO } from './og'

// URL base del sitio - AJUSTA ESTO A TU DOMINIO REAL
const siteUrl = 'https://creatuactivo.com'

export const metadata: Metadata = {
  title: 'Catálogo Gano Excel 2026: café, bebidas y suplementos con Ganoderma',
  description: 'Los 22 productos de Gano Excel con su precio en pesos: café, bebidas, suplementos y cuidado personal. Queswa le ayuda a elegir y el pedido se hace por WhatsApp.',

  // Metadatos básicos optimizados para búsquedas de producto
  keywords: ['gano cafe', 'gano cafe 3 en 1', 'para qué sirve el gano café', 'gano cafe precio', 'ganoderma cafe', 'gano cafe como tomarlo', 'ganoderma lucidum cafe', 'cafe con ganoderma', 'productos gano excel', 'catálogo gano excel colombia'],
  authors: [{ name: 'CreaTuActivo' }],

  // Open Graph (Facebook, WhatsApp, LinkedIn)
  alternates: { canonical: `${siteUrl}/productos` },
  openGraph: {
    title: 'Catálogo Gano Excel 2026: café, bebidas y suplementos con Ganoderma',
    description: 'Los 22 productos de Gano Excel con su precio en pesos: café, bebidas, suplementos y cuidado personal. Queswa le ayuda a elegir y el pedido se hace por WhatsApp.',
    url: `${siteUrl}/productos`,
    siteName: 'CreaTuActivo',
    // La tarjeta de estilo de vida (25 oct 2026), un JPG fijo: ver og.ts.
    images: [TARJETA_CATALOGO],
    locale: 'es_CO',
    type: 'website',
  },

  // Twitter Card — sin images propias, toma la de openGraph
  twitter: {
    card: 'summary_large_image',
    title: 'Catálogo Gano Excel 2026: café, bebidas y suplementos con Ganoderma',
    description: 'Los 22 productos de Gano Excel con su precio en pesos: café, bebidas, suplementos y cuidado personal. Queswa le ayuda a elegir y el pedido se hace por WhatsApp.',
    creator: '@creatuactivo',
  },

  // Metadatos adicionales
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },

  // Verificación
  verification: {
    // google: 'su-codigo-de-verificacion-aqui', // Opcional
  },
}

/**
 * Datos estructurados del catálogo: viven en page.tsx, solo en /productos (13 dic
 * 2026). Aquí envolvían también los catálogos de los socios de otros países, que los
 * llevaban escondidos en los datos de la página. La historia, en page.tsx.
 */
export default function ProductosLayout({ children }: { children: React.ReactNode }) {
  return children
}
