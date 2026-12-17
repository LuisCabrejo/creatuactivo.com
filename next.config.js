/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  // El PDF del hablador (src/app/hablador/[slug]/pdf/route.ts) lee su fondo CMYK y sus
  // fuentes del disco: se incluyen explícitamente en la función, por si el rastreo de
  // Vercel no sigue el readFile.
  experimental: {
    outputFileTracingIncludes: {
      '/hablador/[slug]/pdf': ['./src/app/hablador/*/pdf/*.ttf', './src/app/hablador/*/pdf/*.jpg'],
    },
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },

  // ✅ Headers de cache y Service Worker
  async headers() {
    return [
      // Service Worker — nunca cachear
      {
        source: '/sw.js',
        headers: [
          { key: 'Cache-Control', value: 'no-cache, no-store, must-revalidate' },
          { key: 'Service-Worker-Allowed', value: '/' },
        ],
      },
      // API routes — sin cache
      {
        source: '/api/(.*)',
        headers: [
          { key: 'Cache-Control', value: 'no-store' },
        ],
      },
      // Páginas HTML estáticas — cache CDN 24h, stale 7 días
      // ⛔ /estudio queda fuera: es privada con clave, y una copia en la CDN se le
      // serviría abierta a cualquiera. Su ruta manda «private, no-store».
      {
        source: '/((?!api|estudio|_next/static|_next/image|favicon|sw\\.js).*)',
        headers: [
          { key: 'Cache-Control', value: 'public, s-maxage=86400, stale-while-revalidate=604800' },
        ],
      },
    ]
  },

  // ✅ Redirects permanentes (301)
  async redirects() {
    return [
      // La tarjeta anterior de Queswa (16 dic 2026): la de los pares, guardada por Meta y
      // en tarjetas ya compartidas. La nueva es un JPG fijo (OG_QUESWA).
      { source: '/og/queswa', destination: '/images/queswa/tarjeta-queswa-v1.jpg', permanent: false },
      // La tarjeta anterior de la Presentación (16 dic 2026): Meta puede tener guardada
      // su dirección. La nueva es un JPG fijo (src/app/servilleta/og.ts).
      {
        source: '/servilleta/opengraph-image',
        destination: '/images/servilleta/tarjeta-presentacion-es-v1.jpg',
        permanent: false,
      },
      // /video-plan-servilleta se eliminó (Director, 26 nov 2026): hablaba de «apalancamiento»,
      // y el video de la presentación vive en /servilleta (pantalla 1). El ?ref se conserva.
      {
        source: '/video-plan-servilleta',
        destination: '/servilleta',
        permanent: true,
      },
      // /prueba (el borrador de la Home para aprobar copy) se eliminó (Director, 26 nov 2026).
      {
        source: '/prueba',
        destination: '/',
        permanent: true,
      },
      // La reserva de las mesas privadas pasó de /mesa a /vip (Director, 9 nov 2026).
      {
        source: '/mesa/:evento',
        destination: '/vip/:evento',
        permanent: true,
      },
      // ⛔ Funnel reto / diagnóstico / mapa-de-salida ELIMINADO (jul 2026): meses de pruebas con
      // cero conversión. Páginas /empresa-digital, /confirmacion, /diagnostico borradas del repo.
      // Funnel vigente: reel → Queswa → 1-a-1. Cualquier URL vieja del funnel → Home.
      {
        source: '/empresa-digital',
        destination: '/',
        permanent: true,
      },
      {
        source: '/empresa-digital/:path*',
        destination: '/',
        permanent: true,
      },
      {
        source: '/negocio-digital',
        destination: '/',
        permanent: true,
      },
      {
        source: '/negocio-digital/:path*',
        destination: '/',
        permanent: true,
      },
      {
        source: '/auditoria-patrimonial',
        destination: '/',
        permanent: true,
      },
      {
        source: '/auditoria-patrimonial/:path*',
        destination: '/',
        permanent: true,
      },

      // 10 oct 2026 — LA PRESENTACIÓN ÚNICA vive en /servilleta (Director). El deck
      // de /12-niveles se retiró: sus enlaces (y los slugs legacy del reto) abren la
      // presentación en la pantalla de los números (pantalla 8 desde el 18 oct 2026, la de los 12
      // niveles y el simulador). La query entrante (?ref del socio) se suma sola.
      { source: '/12-niveles', destination: '/servilleta?pantalla=8', permanent: true },
      { source: '/12-niveles/:ref', destination: '/servilleta?ref=:ref&pantalla=8', permanent: true },
      { source: '/reto-12-dias', destination: '/servilleta?pantalla=8', permanent: true },
      { source: '/reto-12-dias/:ref', destination: '/servilleta?ref=:ref&pantalla=8', permanent: true },
      { source: '/reto-12-niveles', destination: '/servilleta?pantalla=8', permanent: true },
      { source: '/reto-12-niveles/:ref', destination: '/servilleta?ref=:ref&pantalla=8', permanent: true },

      // Páginas antiguas eliminadas → Home
      {
        source: '/soluciones/:path*',
        destination: '/',
        permanent: true,
      },
      {
        source: '/ecosistema',
        destination: '/',
        permanent: true,
      },
      {
        source: '/ecosistema/:path*',
        destination: '/',
        permanent: true,
      },
      {
        source: '/sistema/framework-iaa',
        destination: '/',
        permanent: true,
      },
      {
        source: '/sistema/tecnologia',
        destination: '/',
        permanent: true,
      },

      // 1 oct 2026 — páginas eliminadas por el Director: nunca se usaron en producción.
      // Fundadores (y sus variantes viejas) y la Calculadora llevan a la Home con el
      // ref del socio; la presentación empresarial, a la presentación que la reemplazó.
      { source: '/fundadores', destination: '/', permanent: true },
      { source: '/fundadores/:ref', destination: '/?ref=:ref', permanent: true },
      { source: '/fundadores-network', destination: '/', permanent: true },
      { source: '/fundadores-network/:ref', destination: '/?ref=:ref', permanent: true },
      { source: '/fundadores-profesionales', destination: '/', permanent: true },
      { source: '/fundadores-profesionales/:ref', destination: '/?ref=:ref', permanent: true },
      { source: '/calculadora', destination: '/', permanent: true },
      { source: '/calculadora/:ref', destination: '/?ref=:ref', permanent: true },
      { source: '/presentacion-empresarial', destination: '/servilleta', permanent: true },
      { source: '/presentacion-empresarial/:ref', destination: '/servilleta?ref=:ref', permanent: true },
      // 11 dic 2026 — archivadas en la auditoría de léxico (siguen en git, 6b1fd077):
      // el deck de SER PRO de junio y los renderizadores Canvas de los reels de junio,
      // que mostraban en URL pública términos retirados. Los reels se producen hoy
      // con scripts/dankoe-video. Sin la redirección, caerían en [slug]/[destino].
      { source: '/activo-que-sobrevive-a-su-ausencia', destination: '/', permanent: true },
      { source: '/animaciones', destination: '/', permanent: true },
      { source: '/animaciones/:path*', destination: '/', permanent: true },
      // La página de Brasil decía «Lançamento Oficial 2025» y «Gano Excel Oficial»: un
      // distribuidor no puede presentarse como la página oficial de la marca, y el
      // contenido estaba vencido. Si Brasil se vuelve mercado, se escribe una nueva.
      // /planes listaba planes pagos de la tecnología. La tecnología no tiene costo
      // (Director, 16 oct 2026): la página se retiró y la dirección lleva a los paquetes.
      { source: '/planes', destination: '/paquetes', permanent: true },
      { source: '/planes/:path*', destination: '/paquetes', permanent: true },
      { source: '/paises/brasil', destination: '/', permanent: true },
      { source: '/paises/brasil/:path*', destination: '/', permanent: true },

      // 29 ago 2026 — URLs cortas: el catálogo vive en /productos (no hay categoría "sistema").
      { source: '/sistema/productos', destination: '/productos', permanent: true },
      { source: '/sistema/productos/:ref', destination: '/productos/:ref', permanent: true },
      // /infraestructura eliminada (página de la época de los correos, sin tráfico ni enlaces).
      { source: '/infraestructura', destination: '/', permanent: true },
      // El Manifiesto salió del proceso de Fundadores; «Nosotros» es ahora /nosotros.
      { source: '/manifiesto', destination: '/nosotros', permanent: true },
      { source: '/:slug/manifiesto', destination: '/nosotros', permanent: true },
      // 30 sep 2026 — el pitch deck se llamó «presentación»; 10 oct 2026 — la
      // presentación se mudó a /servilleta (la URL con el SEO de «plan
      // servilleta»). Todas sus URLs viejas llegan ahí; la query (?ref del socio,
      // ?pantalla) se conserva sola. /presentacion/anterior (el respaldo del 23
      // sep) se retiró con la consolidación: vive en git (commit 7e5cc61).
      // Las tarjetas ya compartidas piden la imagen vieja: que la encuentren.
      { source: '/presentacion/opengraph-image', destination: '/servilleta/opengraph-image', permanent: true },
      { source: '/presentacion', destination: '/servilleta', permanent: true },
      { source: '/presentacion/:path*', destination: '/servilleta', permanent: true },
      { source: '/pitch-deck', destination: '/servilleta', permanent: true },
      { source: '/pitch-deck/:path*', destination: '/servilleta', permanent: true },
    ]
  },
}

module.exports = nextConfig
