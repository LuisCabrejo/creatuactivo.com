/**
 * Copyright © 2026 CreaTuActivo.com
 * Segundo segmento del Propietario — bifurca según el destino:
 *
 *  • destino ∈ REEL_NICHOS  → RENDER página de Reel (creatuactivo.com/{slug}/{nicho})
 *  • resto                  → REDIRECT con tracking (creatuactivo.com/{slug}/auditoria → ?ref=)
 */

import { createClient } from '@supabase/supabase-js'
import { notFound, permanentRedirect, redirect } from 'next/navigation'
import { headers } from 'next/headers'
import { WHATSAPP_LUIS } from '@/lib/telefonos-equipo'
import { REEL_NICHOS, REEL_ASSETS, REEL_COPY, REEL_POSTER_OG, REEL_POSTER_OVERRIDE, type ReelNicho } from '@/lib/reels'
import { CATALOGOS, type PaisCatalogo } from '@/app/productos/catalogo'
import { generateMetadata as tarjetaDelCatalogo } from '@/app/productos/[ref]/page'
import ReelPage from '@/components/ReelPage'
import { OG_PRESENTACION, ogPresentacion } from '@/app/servilleta/og'
import { conversaPorWhatsApp, dispositivoDe, esRobot, sistemaDe } from '@/lib/dispositivo'
import { esHostLocal } from '@/lib/entorno-local'
import { esScraperDePreview as esRobotDePreview } from '@/lib/scraper-preview'
import { paisDeContactoWA } from '@/lib/paises'
import { PAISES_SERVILLETA, RUTA_SERVILLETA, paisServilleta, paisServilletaDeSocio, type PaisServilleta } from '@/lib/servilleta-pais'
import AbrirQueswaEnWhatsApp from '@/components/AbrirQueswaEnWhatsApp'
import VideoComoFuncionaPage from '@/components/VideoComoFuncionaPage'
import { NEGOCIOS, negocioDelDestino } from '@/app/hablador/[slug]/pieza'

// El video «Cómo funciona», directo desde un enlace (12 nov 2026, Director): una
// página con el video y nada más, para el pie de una publicación. «funciona» es
// el nombre corto, para escribirlo a mano donde el enlace no se puede tocar.
// ⚠️ No confundir con «como-funciona», que no muestra el video: abre a Queswa
// diciendo que la persona ya lo vio.
const DESTINOS_VER_COMO_FUNCIONA = ['ver-como-funciona', 'funciona']
const esVerComoFunciona = (destino: string) => DESTINOS_VER_COMO_FUNCIONA.includes(destino)
const OG_VER_COMO_FUNCIONA = {
  title: 'Cómo funciona',
  description: OG_PRESENTACION.description,
  image: 'https://creatuactivo.com/videos/queswa/como-funciona-poster-v3.jpg', // la tarjeta de entrada (30 nov 2026)
}

// La presentación 1-a-1, que desde el 10 oct 2026 vive en /servilleta (la
// presentación ÚNICA). Todos sus nombres cortos —los vigentes y los que ya
// circulan— comparten la tarjeta del prospecto (OG_PRESENTACION, con la url del
// slug) y el `?pantalla=`. «12-niveles» y «reto» abren en la pantalla 9.
// «video» (12 nov 2026) abre la presentación con su video ya en ventana.
const DESTINOS_PRESENTACION = ['presentacion', 'pitch-deck', 'deck', 'servilleta', '12-niveles', 'reto', 'video']
const esPresentacion = (destino: string) => DESTINOS_PRESENTACION.includes(destino)

// El catálogo de cada país, con el país EN LA DIRECCIÓN (17 dic 2026): /{slug}/catalogo-us,
// -co, -br… WhatsApp mostraba la tarjeta de Colombia en /{slug}/catalogo?pais=us, como si
// no existiera la consulta, mientras Facebook sí la respetaba. Lo comparte queswa.app.
// ⚠️ Lo que deba cambiar la tarjeta en WhatsApp va en la ruta, no después del «?».
function paisDelCatalogo(destino: string): PaisCatalogo | null {
  const pais = /^catalogo-([a-z]{2})$/.exec(destino)?.[1].toUpperCase()
  return pais && Object.prototype.hasOwnProperty.call(CATALOGOS, pais) ? (pais as PaisCatalogo) : null
}

// La Presentación de cada país, igual (17 dic 2026): /{slug}/presentacion-br, y también
// video-xx y 12-niveles-xx. La de Brasil es la que tiene tarjeta distinta, en portugués.
// Devuelve el destino de siempre y el país; `?pais=` sigue funcionando en los enlaces viejos.
function presentacionConPais(destino: string): { base: string; pais: string } | null {
  const m = /^(presentacion|video|12-niveles)-([a-z]{2})$/.exec(destino)
  return m && PAISES_SERVILLETA.includes(m[2].toUpperCase() as PaisServilleta) ? { base: m[1], pais: m[2] } : null
}

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
)

// Mapa: destino corto → ruta real en creatuactivo.com
const DESTINO_MAP: Record<string, (constructorId: string) => string> = {
  // Calculadora y Fundadores se eliminaron el 1 oct 2026: sus enlaces cortos
  // guardados siguen funcionando y llevan a la Home con el ref del socio.
  'calculadora':   (id) => `/?ref=${id}`,
  'productos':     (id) => `/productos/${id}`,
  'catalogo':      (id) => `/productos/${id}`,
  'servilleta':    (id) => `/servilleta?ref=${id}`,
  'home':          (id) => `/?ref=${id}`,
  'fundadores':    (id) => `/?ref=${id}`,
  'fundadores-pro':(id) => `/?ref=${id}`,
  'red':           (id) => `/?ref=${id}`,
  // Legado — siguen funcionando si alguien tiene el link guardado
  // /video-plan-servilleta se eliminó (Director, 26 nov 2026): el video vive en la Presentación.
  'video-plan-servilleta': (id) => `/servilleta?ref=${id}`,
  'video-plan':            (id) => `/servilleta?ref=${id}`,
  // El deck de /12-niveles se retiró el 10 oct 2026: la presentación única abre
  // en la pantalla de los números (la 9: los 12 niveles y el simulador).
  'reto':          (id) => `/servilleta?ref=${id}&pantalla=8`,
  '12-niveles':    (id) => `/servilleta?ref=${id}&pantalla=8`,
  // Activación inmediata → página de paquetes (mismo destino que el botón de la servilleta)
  'activacion':    (id) => `/paquetes?ref=${id}`,
  // La presentación 1-a-1. ⚠️ Sin estas filas, el enlace caía al fallback y el
  // distribuidor no tenía forma de compartirla con su identificador: el chat no
  // recibía `ref`, y el enlace al catálogo salía pelado, sin atribuirle la venta
  // a nadie (auditoría del 23 sep 2026). Es la trampa que el CLAUDE.md advierte.
  // «presentacion» llevó hasta el 30 sep 2026 a /presentacion-empresarial, la
  // herramienta anterior, que ya no se ofrecía en el Dashboard: desde ese día abre
  // la presentación vigente. /presentacion-empresarial se eliminó el 1 oct 2026
  // y redirige a /presentacion (next.config.js).
  // Desde el 10 oct 2026 la presentación vive en /servilleta.
  'presentacion':  (id) => `/servilleta?ref=${id}`,
  'pitch-deck':    (id) => `/servilleta?ref=${id}`,
  'deck':          (id) => `/servilleta?ref=${id}`,
  // El video de la presentación, directo (12 nov 2026, Director): para el pie de
  // una publicación que dice «le dejo un video de cuatro minutos». Abre /servilleta
  // con la ventana del video encima; la persona toca una vez y rueda con voz.
  // ⚠️ No es «video-plan»: ese es el enlace viejo, al video de seis minutos.
  'video':         (id) => `/servilleta?ref=${id}&video=1`,
  // El taller en línea del 16 nov 2026 (Director): el invitado que llega por el
  // enlace del socio queda registrado a nombre de él, para su seguimiento.
  'taller':        (id) => `/vip/taller?ref=${id}`,
}

function isReelNicho(destino: string): destino is ReelNicho {
  return (REEL_NICHOS as readonly string[]).includes(destino)
}

function esScraperDePreview(): boolean {
  return esRobotDePreview(headers().get('user-agent'))
}

// La tarjeta del enlace de Queswa. La imagen es un JPG fijo desde el 16 dic 2026
// (Director): scripts/componer-tarjeta-queswa.mjs; reemplazó los pares de marcas
// (Taxis → Uber). La descripción avisa a dónde va, porque este
// enlace abre un chat de WhatsApp y la tarjeta tiene que avisarlo: si no, quien
// la toca se sorprende. Junta el título y la descripción que ya estaban
// aprobados. Si la imagen cambia, lleva nombre nuevo: las cachés de los
// scrapers guardan la versión anterior por su dirección.
// 6 oct 2026 (Director, caso Felipe): el título en negrita dice ahora dónde
// ocurre la conversación. Felipe tocó el enlace, se le abrió WhatsApp con el
// mensaje escrito y creyó que había un error: esperaba la pantalla de un agente.
// La promesa de la empresa pasa a la descripción.
const OG_QUESWA = {
  title: 'Hable con Queswa',
  description: 'Le explica y le responde a cualquier hora cómo usted puede ser dueño de un sistema de distribución que cabe en su celular.',
  image: 'https://creatuactivo.com/images/queswa/tarjeta-queswa-v1.jpg',
  alt: 'Queswa le explica y le responde a cualquier hora | CreaTuActivo',
  // El <title> de la página (solo lo ven los robots: a la persona se le redirige).
  // Sin «| CreaTuActivo»: el layout raíz lo agrega con su template.
  pestana: 'Hable con Queswa',
}

// Si el socio no tiene WhatsApp en private_users, la activación la recibe el
// equipo: el personal de Luis Cabrejo (src/lib/telefonos-equipo.ts).
const WHATSAPP_ORGANICO_DEFAULT = `+${WHATSAPP_LUIS}`

/**
 * Resuelve el slug de la URL a su fila de `constructor_slugs`, o NO VUELVE:
 *
 *  · existe → devuelve la fila (constructor_id, display_name, foto_url);
 *  · no existe pero es el enlace VIEJO de un socio que cambió de seudónimo
 *    (13 sep 2026; el Dashboard guarda el anterior en `constructor_slug_aliases`)
 *    → redirect permanente (308) a la misma ruta con el slug actual, así un
 *    enlace ya compartido o impreso sigue llevando a su dueño y de paso la
 *    URL se actualiza en quien lo abre;
 *  · ninguna de las dos → 404.
 *
 * Un solo resolvedor para los tres destinos (reel, queswa y redirect
 * genérico): antes cada uno consultaba la tabla por su cuenta. Devolver la
 * fila —en vez de validar aparte con un `if (!c)`— es lo que deja a `c` sin
 * `null` para TypeScript: un `await` de una función que "nunca vuelve" no
 * estrecha el tipo, pero un `return` sí.
 */
async function resolverSlug(slug: string, destino: string) {
  const { data } = await supabase
    .from('constructor_slugs')
    .select('display_name, foto_url, constructor_id')
    .eq('slug', slug)
    .maybeSingle()

  if (data) return data

  const { data: alias } = await supabase
    .from('constructor_slug_aliases')
    .select('constructor_id')
    .eq('slug', slug)
    .maybeSingle()

  if (alias) {
    const { data: actual } = await supabase
      .from('constructor_slugs')
      .select('slug')
      .eq('constructor_id', alias.constructor_id)
      .maybeSingle()

    if (actual?.slug && actual.slug !== slug) {
      permanentRedirect(`/${actual.slug}/${destino}`)
    }
  }

  notFound()
}

/** El país de `?pais=`, si tiene Presentación propia. */
function paisDelEnlace(valor: string | string[] | undefined): PaisServilleta | null {
  const pedido = typeof valor === 'string' ? valor.trim().toUpperCase() : ''
  return PAISES_SERVILLETA.includes(pedido as PaisServilleta) ? (pedido as PaisServilleta) : null
}

/** El país de la Presentación de un enlace: el que trae o, sin él (o sin versión
 *  propia: MX, …), el del socio. El orden y su porqué, en DestinoRoute. Lo usan el
 *  destino y la tarjeta, para que los dos digan lo mismo. */
async function paisDePresentacion(constructorId: string, valor: string | string[] | undefined): Promise<PaisServilleta> {
  const delEnlace = paisDelEnlace(valor)
  if (delEnlace) return delEnlace
  const { data: pu } = await supabase
    .from('private_users')
    .select('whatsapp, pais, mercado')
    .eq('constructor_id', constructorId)
    .maybeSingle()
  const elegido = (pu?.mercado || pu?.pais || '').toUpperCase()
  return elegido ? paisServilleta(elegido) : paisServilletaDeSocio(paisDeContactoWA(pu?.whatsapp))
}

export default async function DestinoRoute({
  params,
  searchParams,
}: {
  params: { slug: string; destino: string }
  searchParams?: Record<string, string | string[] | undefined>
}) {
  const { slug } = params
  const conPais = presentacionConPais(params.destino)
  const destino = conPais?.base ?? params.destino

  // ── Caso Reel: renderiza la página (NO redirige) ───────────────
  if (isReelNicho(destino)) {
    const c = await resolverSlug(slug, destino)

    // El WhatsApp del arquitecto es la fuente de verdad en private_users
    // (igual que /api/constructor/[id]). Fallback al número orgánico.
    const { data: pu } = await supabase
      .from('private_users')
      .select('whatsapp')
      .eq('constructor_id', c.constructor_id)
      .single()

    return (
      <ReelPage
        slug={slug}
        nicho={destino}
        constructor={{
          display_name: c.display_name,
          foto_url: c.foto_url,
          constructor_id: c.constructor_id,
          whatsapp: pu?.whatsapp || WHATSAPP_ORGANICO_DEFAULT,
        }}
      />
    )
  }

  // ── Caso video «Cómo funciona»: RENDER de la página con el video ──
  if (esVerComoFunciona(destino)) {
    const socio = await resolverSlug(slug, destino)
    return <VideoComoFuncionaPage slug={slug} socio={socio} />
  }

  // ── Caso Queswa: enlace amigable → WhatsApp con Queswa (redirect externo) ──
  // creatuactivo.com/{slug}/queswa (o /acceso) → wa.me de Queswa con el slug
  // embebido en el texto pre-llenado, para que resolverPatrocinador() (webhook
  // WhatsApp) atribuya el prospecto al socio. Enlace limpio y confiable en vez
  // del wa.me con parámetros crudos que nadie se atreve a tocar.
  //
  // ⚠️ Se VALIDA el slug antes de redirigir. Sin la validación, un slug mal
  // escrito o de alguien no registrado redirigía igual: el prospecto escribía,
  // resolverPatrocinador() no encontraba a nadie, y entraba sin dueño — fuera del
  // Radar del socio, sin aviso, y con la apertura cayendo al saludo genérico de
  // marca en vez de nombrarlo. Todo eso sin un solo error visible. Con un socio
  // era invisible; con diez es una fuga silenciosa de prospectos.
  // /{slug}/como-funciona (28 sep 2026) es el mismo enlace, con el contexto del
  // reel: va en el texto del video «Cómo funciona» que el socio comparte desde el
  // Centro de Expansión, y le avisa a Queswa que la persona ya lo vio (el webhook
  // lo reconoce con vieneDelVideoComoFunciona(), en wa-apertura.ts).
  // /{slug}/estrategia (28 sep 2026) es el del reel «Los 12 Niveles»: avisa que ya
  // vio ese video (vieneDelVideoDoceNiveles) y Queswa le ofrece el simulador.
  if (destino === 'queswa' || destino === 'acceso' || destino === 'como-funciona' || destino === 'estrategia' || destino === 'como-entra-el-dinero' || destino === 'que-debo-hacer-yo') {
    const socio = await resolverSlug(slug, destino)

    // ⚠️ Sin emoji, y medido (19 ago 2026). La redirección entrega el carácter
    // bien —`%F0%9F%AA%A2` para 🪢, verificado en la cabecera Location—, pero lo
    // que llega al webhook es U+FFFD: la pre-carga de texto de wa.me destruye
    // cualquier emoji de cuatro bytes. Pasó igual con 👋 durante meses. El
    // primer mensaje de la conversación es el peor lugar para un cuadrito roto,
    // así que aquí va texto limpio; el nudo de la marca vive en las respuestas
    // de Queswa, que salen por la API y sí lo conservan.
    const texto = destino === 'como-funciona'
      ? `Hola Queswa, vengo del enlace de ${slug}. Ya vi el video de cómo funciona.`
      : destino === 'estrategia'
        ? `Hola Queswa, vengo del enlace de ${slug}. Ya vi el video de los 12 niveles.`
        // Los reels «Cómo entra el dinero» y «Qué debo hacer yo» (28 sep 2026): el
        // webhook los reconoce con videoDeReelVisto() en wa-apertura.ts.
        : destino === 'como-entra-el-dinero'
          ? `Hola Queswa, vengo del enlace de ${slug}. Ya vi el video de cómo entra el dinero.`
          : destino === 'que-debo-hacer-yo'
            ? `Hola Queswa, vengo del enlace de ${slug}. Ya vi el video de qué debo hacer yo.`
            : `Hola Queswa, vengo del enlace de ${slug}`
    // 🛑 Sin el código del navegador al final (` c:k3j9x2a1q`, del 11 al 20 oct
    // 2026): en la casilla de WhatsApp se veía como un enlace sospechoso y la
    // persona no enviaba (Director, 20 oct). Sigue fuera desde el 23 oct, cuando
    // el celular volvió a WhatsApp: lo que se prueba es WhatsApp sin código. Sin
    // él, el webhook no ata la ficha de WhatsApp a este navegador (web_cookie);
    // la cookie sigue en `page_visits`, para contar la apertura.
    const visitante = headers().get('x-cta-visitante')
    const waUrl = `https://wa.me/573215193909?text=${encodeURIComponent(texto)}`

    // 🔴 A los robots de vista previa NO se les redirige (28 ago 2026). Un
    // scraper que recibe el 307 lo sigue hasta wa.me y arma la tarjeta con lo
    // que wa.me le dé: la foto de perfil de Queswa en una URL firmada con
    // vencimiento (`oe=`), y a merced de que WhatsApp quiera pintar previews de
    // su propio dominio. Así fue durante semanas —la "tarjeta del logotipo" era
    // esa foto— hasta que dejó de salir nada. La tarjeta tiene que ser NUESTRA:
    // al robot se le sirve esta página mínima con el OG de abajo, y la persona
    // sigue recibiendo el redirect directo, sin pasar por aquí.
    if (esScraperDePreview()) {
      return (
        <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#0F1115', color: '#E5E5E5', fontFamily: 'sans-serif' }}>
          <a href={waUrl} style={{ color: '#C5A059' }}>{OG_QUESWA.title}</a>
        </div>
      )
    }

    // 💻 En el COMPUTADOR el enlace no salta a WhatsApp: aterriza en la Home con
    // el chat de Queswa abierto (13 oct 2026, Director, caso Wilson Romero: desde
    // un computador de escritorio el navegador intentó abrir WhatsApp y él lo leyó
    // como un error). `abrir=queswa` lo abre DeferredOrb; `vio=` le dice al chat
    // qué video ya vio, para no volver a ofrecérselo. En el celular y la tableta,
    // WhatsApp: del 20 al 23 oct 2026 también fueron a la web y convirtieron peor
    // (17 % contra 41 %). La regla y su historia viven en src/lib/dispositivo.ts.
    const cabeceras = headers()
    const agente = cabeceras.get('user-agent')
    const dispositivo = dispositivoDe(agente, cabeceras.get('sec-ch-ua-mobile'))
    const enLaWeb = !conversaPorWhatsApp(dispositivo)
    const vio = destino === 'queswa' || destino === 'acceso' ? '' : `&vio=${destino}`
    const enlaceWeb = `/?ref=${encodeURIComponent(socio.constructor_id)}&abrir=queswa${vio}`

    // 📈 Cada apertura queda registrada antes de redirigir (6 oct 2026, caso
    // Felipe): quien abre el enlace y no toca «Enviar» no le llega a Queswa y era
    // invisible. Va en `page_visits`: mentor_ref_id = slug, page_entry =
    // /{slug}/{destino}, y desde el 13 oct el dispositivo, a dónde llevó y la
    // cookie del navegador (`visitante`), que la une a la ficha web
    // (prospects.cookie_id) y a la de WhatsApp (device_info.web_cookie). Los
    // robots no se cuentan, ni las pruebas en localhost (entorno-local.ts). Si
    // falla, se redirige igual: medir no puede costar una persona. Comparar con
    // `node scripts/medir-aperturas-enlace.mjs`.
    const local = esHostLocal((cabeceras.get('host') || '').split(':')[0]) && process.env.PERMITIR_TRACKING_LOCAL !== '1'
    if (!esRobot(agente) && !local) {
      try {
        // supabase-js no lanza: el error vuelve en la respuesta.
        const { error } = await supabase.from('page_visits').insert({
          session_id: crypto.randomUUID(),
          mentor_ref_id: slug,
          page_entry: `/${slug}/${destino}`,
          dispositivo,
          sistema: sistemaDe(agente),
          destino: enLaWeb ? 'web' : 'whatsapp',
          origen: 'enlace',
          visitante: visitante && /^ck_[a-z0-9]{6,12}$/.test(visitante) ? visitante : null,
        })
        if (error) console.warn('⚠️ [Enlace Queswa] No se registró la apertura:', error.message)
      } catch (e) {
        console.warn('⚠️ [Enlace Queswa] No se registró la apertura:', e)
      }
    }

    if (enLaWeb) redirect(enlaceWeb)

    // 📱 En el celular y la tableta NO se redirige: se sirve el puente con un solo
    // botón, «Abrir Queswa en WhatsApp» (Director, 24 oct 2026). Hasta el 23 oct
    // el 307 a wa.me dejaba a la persona en la página de api.whatsapp.com
    // («Abrir aplicación» · «Descárgala ahora») con el cuadro de Chrome «¿Quieres
    // continuar a WhatsApp?» encima; los esquemas nativos desde la redirección
    // (23 oct, 18:20 y 18:31) chocaban con lo mismo. De un navegador solo se sale
    // a otra app con un toque de la persona: el porqué completo y los esquemas por
    // sistema viven en src/components/AbrirQueswaEnWhatsApp.tsx. No vuelva a poner
    // aquí una redirección a wa.me ni un salto automático a la app.
    return (
      <AbrirQueswaEnWhatsApp
        telefono={waUrl.slice('https://wa.me/'.length).split('?')[0]}
        texto={texto}
        sistema={sistemaDe(agente)}
        titulo={OG_QUESWA.title}
        descripcion={OG_QUESWA.description}
        // Misma imagen que la tarjeta, por su ruta relativa: next/image no exige
        // remotePatterns para el propio origen, y en localhost también carga.
        imagen={OG_QUESWA.image.replace(/^https:\/\/creatuactivo\.com/, '')}
        imagenAlt={OG_QUESWA.alt}
        slug={slug}
        ruta={`/${slug}/${destino}`}
      />
    )
  }

  // ── Caso redirect (comportamiento original) ────────────────────
  // 1. Resolver constructor_id desde el slug
  const record = await resolverSlug(slug, params.destino)

  // El catálogo va al slug (17 oct 2026, Director: cada catálogo lleva el slug de
  // su distribuidor). /productos/{slug} lo resuelve en el servidor y publica el
  // código del socio para tracking.js; ver src/app/productos/[ref]/page.tsx.
  // La consulta viaja (29 oct 2026): sin ella, ?carrito= y ?producto= se perdían en el camino.
  //
  // 🪧 /{slug}/hablador (20 nov 2026, Director): el QR impreso del hablador que el
  // socio pone en el mostrador de SU negocio (la pieza vive en /hablador/{slug}).
  // Abre el mismo catálogo, pero cada escaneo queda en `page_visits` con origen
  // 'qr': sin esto, un hablador que vende no se distinguía de cualquier otro
  // enlace al catálogo. Si el registro falla, se redirige igual.
  // `hablador-us` (27 nov 2026): el QR del hablador de Estados Unidos. Cuenta igual y
  // abre el catálogo de allá, aunque el socio esté inscrito en Colombia.
  // `hablador-bo` (6 dic 2026): el del hablador de Bolivia, igual, con el catálogo de allá.
  // `hablador-cl` (7 dic 2026): el del hablador de Chile, igual.
  // `hablador-salon`, `hablador-gimnasio` y `hablador-naturista` (27 nov 2026): el QR del hablador de cada tipo
  // de negocio (NEGOCIOS en src/app/hablador/[slug]/pieza.ts). Cuenta aparte y abre el
  // catálogo en la línea del negocio (el del salón, en Cuidado personal).
  const negocioQr = negocioDelDestino(destino)
  const paisQr = destino === 'hablador-us' ? 'us' : destino === 'hablador-bo' ? 'bo' : destino === 'hablador-cl' ? 'cl' : null
  if (paisQr || negocioQr) {
    const cabeceras = headers()
    const agente = cabeceras.get('user-agent')
    const local = esHostLocal((cabeceras.get('host') || '').split(':')[0]) && process.env.PERMITIR_TRACKING_LOCAL !== '1'
    if (!esRobot(agente) && !esScraperDePreview() && !local) {
      const visitante = cabeceras.get('x-cta-visitante')
      try {
        const { error } = await supabase.from('page_visits').insert({
          session_id: crypto.randomUUID(),
          mentor_ref_id: slug,
          page_entry: `/${slug}/${destino}`,
          dispositivo: dispositivoDe(agente, cabeceras.get('sec-ch-ua-mobile')),
          sistema: sistemaDe(agente),
          destino: 'web',
          origen: 'qr',
          visitante: visitante && /^ck_[a-z0-9]{6,12}$/.test(visitante) ? visitante : null,
        })
        if (error) console.warn('⚠️ [Hablador] No se registró el escaneo:', error.message)
      } catch (e) {
        console.warn('⚠️ [Hablador] No se registró el escaneo:', e)
      }
    }
    const linea = negocioQr ? NEGOCIOS[negocioQr].linea : undefined
    redirect(`/productos/${slug}${paisQr ? `?pais=${paisQr}` : linea ? `?linea=${linea}` : ''}`)
  }

  // `catalogo` (16 dic 2026): el mismo, por la dirección que comparte queswa.app. Meta
  // tenía guardada la tarjeta de Colombia para /{slug}/productos?pais=us (productos/og.ts).
  const paisCat = paisDelCatalogo(destino)
  if (destino === 'productos' || destino === 'catalogo' || paisCat) {
    const consulta = new URLSearchParams()
    for (const [k, v] of Object.entries(searchParams ?? {})) if (typeof v === 'string') consulta.set(k, v)
    if (paisCat) consulta.set('pais', paisCat.toLowerCase())
    const producto = consulta.get('producto')
    consulta.delete('producto')
    const resto = consulta.toString()
    const tienda = `/productos/${slug}${producto && /^[a-z0-9-]{2,60}$/.test(producto) ? `/${producto}` : ''}${resto ? `?${resto}` : ''}`
    // Al robot de vista previa no se le redirige: volvería a una dirección con `?pais=`.
    // Lee aquí la tarjeta del país (generateMetadata); la persona va directo a la tienda.
    if (paisCat && esScraperDePreview()) {
      return (
        <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#0F1115', color: '#E5E5E5', fontFamily: 'sans-serif' }}>
          <a href={tienda} style={{ color: '#C5A059' }}>Catálogo</a>
        </div>
      )
    }
    redirect(tienda)
  }

  // 2. Resolver destino → ruta real
  const resolver = DESTINO_MAP[destino]
  if (!resolver) {
    // Destino desconocido → home con tracking (la mini-landing /{slug} se eliminó)
    redirect(`/?ref=${record.constructor_id}`)
  }

  // 📈 Cada apertura de /{slug}/video queda registrada (12 nov 2026, Director): es
  // el enlace que va en el pie de una publicación, y sin esto su tráfico se
  // confundía con el de la presentación. Misma fila que la del enlace de Queswa
  // —slug, ruta, dispositivo, cookie del navegador—, con destino 'web'. Los
  // robots de vista previa y de rastreo no se cuentan, ni las pruebas en
  // localhost. Si falla, se redirige igual: medir no puede costar una persona.
  // Se lee con `node scripts/medir-enlace-video.mjs`.
  if (destino === 'video') {
    const cabeceras = headers()
    const agente = cabeceras.get('user-agent')
    const local = esHostLocal((cabeceras.get('host') || '').split(':')[0]) && process.env.PERMITIR_TRACKING_LOCAL !== '1'
    if (!esRobot(agente) && !esScraperDePreview() && !local) {
      const visitante = cabeceras.get('x-cta-visitante')
      try {
        const { error } = await supabase.from('page_visits').insert({
          session_id: crypto.randomUUID(),
          mentor_ref_id: slug,
          page_entry: `/${slug}/video`,
          dispositivo: dispositivoDe(agente, cabeceras.get('sec-ch-ua-mobile')),
          sistema: sistemaDe(agente),
          destino: 'web',
          origen: 'enlace',
          visitante: visitante && /^ck_[a-z0-9]{6,12}$/.test(visitante) ? visitante : null,
        })
        if (error) console.warn('⚠️ [Enlace video] No se registró la apertura:', error.message)
      } catch (e) {
        console.warn('⚠️ [Enlace video] No se registró la apertura:', e)
      }
    }
  }

  // La pantalla de la presentación viaja con el enlace (2 oct 2026): Queswa le da
  // al socio `/{slug}/presentacion?pantalla=8`, la de los números (era la 9 hasta el 18 oct 2026), para estudiarla.
  const pantalla = esPresentacion(destino) && typeof searchParams?.pantalla === 'string'
    && /^\d{1,2}$/.test(searchParams.pantalla) ? searchParams.pantalla : null
  let base = resolver(record.constructor_id)
  // CADA PAÍS ABRE SU VERSIÓN (26-27 nov 2026): la Presentación tiene una dirección
  // por país (src/lib/servilleta-pais.ts). «video» también: cada país rueda su video.
  // Decide, en este orden (Director, 27 nov 2026):
  //   1. El del enlace, en la ruta (`presentacion-br`) o en `?pais=` (co, us, bo, br, cl, pe, ec, pa): el país para el que el socio compartió ESE
  //      enlace (lo pone el Dashboard), así un enlace ya enviado no cambia después.
  //   2. `private_users.mercado`: el país para el que comparte hoy («Comparto
  //      para», en Centro de Expansión).
  //   3. `private_users.pais`: dónde está inscrito en Gano.
  //   4. Sin ninguno de los dos, el país de su WhatsApp (cuentas viejas sin dato).
  // ⚠️ El celular solo es el último recurso: la única socia con +1 estaba inscrita
  // en Colombia. Si la consulta falla, va la de Colombia: el botón del país sigue
  // a un toque. El `pais` del enlace no viaja al destino.
  if (esPresentacion(destino) && base.startsWith(`${RUTA_SERVILLETA.CO}?`)) {
    const paisDeck = await paisDePresentacion(record.constructor_id, conPais?.pais ?? searchParams?.pais)
    if (paisDeck !== 'CO') {
      base = RUTA_SERVILLETA[paisDeck] + base.slice(RUTA_SERVILLETA.CO.length)
    }
  }
  // Si el destino ya fija una pantalla (12-niveles → 9), la del enlace no se suma.
  const destinoReal = base + (pantalla && !base.includes('pantalla=') ? `&pantalla=${pantalla}` : '')

  // 🔴 La presentación tampoco redirige a los robots de vista previa (24 sep 2026),
  // por la misma razón que Queswa: un scraper que sigue el 307 arma la tarjeta
  // con el `og:url` de /servilleta — SIN el identificador del distribuidor — y
  // Facebook publica ese enlace pelado: la visita no queda atribuida a nadie.
  // Al robot se le sirve esta página mínima con el OG de abajo (url del slug);
  // la persona sigue recibiendo el redirect directo.
  if (esPresentacion(destino) && esScraperDePreview()) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#0F1115', color: '#E5E5E5', fontFamily: 'sans-serif' }}>
        <a href={destinoReal} style={{ color: '#C5A059' }}>{OG_PRESENTACION.title}</a>
      </div>
    )
  }

  redirect(destinoReal)
}

// Metadata dinámica — OG de video para reels, mínima para redirects
export async function generateMetadata({
  params,
  searchParams,
}: {
  params: { slug: string; destino: string }
  searchParams?: Record<string, string | string[] | undefined>
}) {
  const { slug } = params
  const conPais = presentacionConPais(params.destino)
  const destino = conPais?.base ?? params.destino

  if (isReelNicho(destino)) {
    const copy = REEL_COPY[destino]
    const assets = REEL_ASSETS[destino]
    const descripcion = copy.cuerpo.split('\n\n')[0]

    return {
      title: `${copy.titulo} | CreaTuActivo`,
      description: descripcion,
      robots: { index: false },
      // Canonical propio (sobrescribe el global = homepage). Sin esto, el
      // "Compartir" nativo del navegador arrastra solo creatuactivo.com.
      alternates: { canonical: `https://creatuactivo.com/${slug}/${destino}` },
      openGraph: {
        title: copy.titulo,
        description: descripcion,
        url: `https://creatuactivo.com/${slug}/${destino}`,
        siteName: 'CreaTuActivo.com',
        videos: [{ url: assets.video, type: 'video/mp4', width: 1080, height: 1920 }],
        // Portada: frame del propio reel por-nicho (1080×1920 nítido desde el master);
        // fallback al poster branded para nichos sin override.
        images: [{ url: REEL_POSTER_OVERRIDE[destino]?.posterOg ?? REEL_POSTER_OG, width: 1080, height: 1920, alt: copy.titulo }],
      },
    }
  }

  // El video «Cómo funciona»: su tarjeta es la portada del video, con la url del slug.
  if (esVerComoFunciona(destino)) {
    const url = `https://creatuactivo.com/${slug}/ver-como-funciona`
    return {
      title: OG_VER_COMO_FUNCIONA.title, // el layout raíz agrega « | CreaTuActivo»
      description: OG_VER_COMO_FUNCIONA.description,
      robots: { index: false },
      alternates: { canonical: url },
      openGraph: {
        type: 'video.other',
        locale: 'es_CO',
        title: OG_VER_COMO_FUNCIONA.title,
        description: OG_VER_COMO_FUNCIONA.description,
        url,
        siteName: 'CreaTuActivo.com',
        images: [{ url: OG_VER_COMO_FUNCIONA.image, width: 720, height: 1280, alt: OG_VER_COMO_FUNCIONA.title }],
      },
    }
  }

  // Tarjeta propia para el enlace de Queswa. La imagen es la de
  // OG_QUESWA (arriba).
  if (destino === 'queswa' || destino === 'acceso' || destino === 'como-funciona' || destino === 'estrategia' || destino === 'como-entra-el-dinero' || destino === 'que-debo-hacer-yo') {
    const url = `https://creatuactivo.com/${slug}/${destino}`
    return {
      title: OG_QUESWA.pestana,
      description: OG_QUESWA.description,
      robots: { index: false },
      alternates: { canonical: url },
      openGraph: {
        type: 'website',
        locale: 'es_CO',
        title: OG_QUESWA.title,
        description: OG_QUESWA.description,
        url,
        siteName: 'CreaTuActivo.com',
        images: [{ url: OG_QUESWA.image, width: 1200, height: 630, alt: OG_QUESWA.alt }],
      },
      twitter: { card: 'summary_large_image', title: OG_QUESWA.title, description: OG_QUESWA.description },
    }
  }

  // Tarjeta propia para la presentación, con la url DEL SLUG (24 sep 2026). La
  // imagen y el copy son los de /presentacion; lo que cambia es el `og:url`, que
  // es lo que Facebook publica. Ver el porqué en el componente, arriba. Un enlace
  // viejo (/{slug}/pitch-deck) publica ya la url con el nombre vigente.
  if (esPresentacion(destino)) {
    // El país viaja en la url (16 dic 2026): Facebook vuelve a leer el `og:url` y lo
    // publica; sin él, un enlace de Brasil abriría el país del socio. Va en la ruta
    // desde el 17 dic 2026 (presentacionConPais).
    const delEnlace = paisDelEnlace(conPais?.pais ?? searchParams?.pais)
    const pais = delEnlace ?? await paisDePresentacion((await resolverSlug(slug, params.destino)).constructor_id, undefined)
    const og = ogPresentacion(pais)
    // «video» publica su propia url: quien toca la publicación debe llegar al video.
    const url = `https://creatuactivo.com/${slug}/${destino === 'video' ? 'video' : 'presentacion'}${delEnlace ? `-${delEnlace.toLowerCase()}` : ''}`
    return {
      title: og.pestana, // el layout raíz agrega « | CreaTuActivo» (template)
      description: og.description,
      robots: { index: false },
      alternates: { canonical: url },
      openGraph: {
        type: 'website',
        siteName: 'CreaTuActivo.com',
        locale: pais === 'BR' ? 'pt_BR' : 'es_CO',
        url,
        title: og.title,
        description: og.description,
        images: [{ url: og.image, width: 1200, height: 630, alt: og.alt }],
      },
      twitter: { card: 'summary_large_image', title: og.title, description: og.description, images: [og.image] },
    }
  }

  // El catálogo de un país: la misma tarjeta de /productos/{slug}, con la url de este enlace.
  const paisCat = paisDelCatalogo(destino)
  if (paisCat) {
    const linea = typeof searchParams?.linea === 'string' ? searchParams.linea : undefined
    const { other: _otros, ...meta } = await tarjetaDelCatalogo({
      params: { ref: slug },
      searchParams: { pais: paisCat.toLowerCase(), ...(linea ? { linea } : {}) },
    })
    const url = `https://creatuactivo.com/${slug}/${destino}${linea ? `?linea=${encodeURIComponent(linea)}` : ''}`
    return { ...meta, robots: { index: false }, alternates: { canonical: url }, openGraph: { ...meta.openGraph, url } }
  }

  return {
    title: 'Redirigiendo... | CreaTuActivo',
    robots: { index: false },
  }
}
