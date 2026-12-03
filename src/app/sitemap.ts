/**
 * Copyright © 2025 CreaTuActivo.com
 * Todos los derechos reservados.
 *
 * Este software es propiedad privada y confidencial de CreaTuActivo.com.
 * Prohibida su reproducción, distribución o uso sin autorización escrita.
 *
 * Para consultas de licenciamiento: legal@creatuactivo.com
 */

import { MetadataRoute } from 'next';

/**
 * Sitemap dinámico para CreaTuActivo Marketing Platform
 *
 * Este sitemap se genera automáticamente en cada build y está disponible en:
 * https://creatuactivo.com/sitemap.xml
 *
 * Google Search Console leerá este sitemap para indexar todas las páginas públicas.
 *
 * PÁGINAS EXCLUIDAS (noindex o herramientas internas):
 * - /fundadores y /calculadora → eliminadas el 1 oct 2026 (nunca se usaron); redirigen a la Home
 * - /presentacion y /12-niveles → se retiraron el 10 oct 2026: la presentación única vive en /servilleta (indexada)
 * - /nosotros, /lexico → noindex
 * - /planes → se retiró el 16 oct 2026 (la tecnología no tiene costo); redirige a /paquetes
 *
 * @see https://nextjs.org/docs/app/api-reference/file-conventions/metadata/sitemap
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://creatuactivo.com';

  // Fecha de última modificación (actualizar cuando hagas cambios importantes)
  // 1 oct 2026: títulos y descripciones nuevos en todas las páginas del sitemap.
  // 16 oct 2026: /paquetes deja de hablar de un plan tecnológico con cuota.
  const lastModified = new Date('2026-10-16');

  return [
    // ========================================
    // PÁGINA PRINCIPAL (Funnel Hub)
    // ========================================
    {
      url: baseUrl,
      // El hero cambió el 1 oct 2026 (video «Cómo funciona»). Cada página lleva la
      // fecha de su último cambio de contenido: así Google sabe cuál volver a leer.
      lastModified: new Date('2026-10-01'),
      changeFrequency: 'weekly',
      priority: 1.0,
    },

    // ========================================
    // BLOG - Shadow Funnel SEO Content
    // Alta prioridad para captura de tráfico orgánico
    // ========================================
    {
      url: `${baseUrl}/blog`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/blog/network-marketing-obsoleto`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/blog/empleo-vs-activos`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/blog/legalidad-network-marketing`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.8,
    },

    // ========================================
    // TECNOLOGÍA QUESWA (Brand Search SEO)
    // Captura búsquedas: "queswa", "creatuactivo queswa"
    // ========================================
    {
      url: `${baseUrl}/tecnologia`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.8,
    },

    // ========================================
    // SISTEMA (Páginas SEO de producto)
    // ========================================
    {
      url: `${baseUrl}/productos`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    // Las páginas de producto para buscadores (3 dic 2026, productos/paginas-producto.ts)
    {
      url: `${baseUrl}/productos/ganocafe-3-en-1`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    // ========================================
    // PAQUETES (Conversión)
    // ========================================
    {
      url: `${baseUrl}/paquetes`,
      lastModified: new Date('2026-10-01'),  // precios 2026 en la descripción
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    // La servilleta responde la búsqueda «plan servilleta» de Gano Excel. Salió
    // del menú el 1 oct 2026 y quedó sin un solo enlace interno: aquí y en el pie
    // de la Home es como Google la sigue encontrando (Director: clave, sin menú).
    {
      url: `${baseUrl}/servilleta`,
      lastModified: new Date('2026-10-01'),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    // La versión de Estados Unidos (26 nov 2026), con su hreflang es-US.
    {
      url: `${baseUrl}/servilleta/estados-unidos`,
      lastModified: new Date('2026-11-26'),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
  ];
}
