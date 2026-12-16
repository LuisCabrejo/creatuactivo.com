/**
 * Copyright © 2026 CreaTuActivo.com
 *
 * Título, descripción e imagen de la tarjeta que comparte el SOCIO, en un solo
 * sitio. La usa la ruta corta /{slug}/presentacion (y sus alias, entre ellos
 * /{slug}/servilleta), que necesita su PROPIA tarjeta con la url del slug — si
 * heredara la de /servilleta, Facebook publicaría el enlace sin el
 * identificador del distribuidor y esa visita no quedaría atribuida a nadie.
 * ⚠️ La tarjeta de /servilleta a secas (la que encuentra Google) lleva el título
 * SEO de su layout; esta es la del prospecto, y NO nombra a Gano Excel arriba.
 * (En WhatsApp no pasa: el mensaje conserva el enlace pegado.)
 *
 * CADA ESPACIO HACE UN TRABAJO DISTINTO (Director, 30 sep 2026; textos del 16 dic
 * 2026): la imagen lleva la promesa («Ser dueño de un sistema de distribución que
 * cabe en su celular»), el título dice en qué se apoya y la descripción nombra las
 * tres piezas y los dos pasos. No se repiten entre sí. ⚠️ «Network marketing» NO va
 * en la tarjeta: viaja sin la voz del socio y se reenvía a cualquiera; se nombra en
 * el deck, donde el socio pone el contexto.
 *
 * Las imágenes salen de scripts/componer-tarjetas-presentacion.mjs. ⚠️ Una que
 * cambia lleva nombre nuevo: Meta guarda la vista previa.
 */
import type { PaisServilleta } from '@/lib/servilleta-pais'

const IMAGENES = 'https://creatuactivo.com/images/servilleta'

export const OG_PRESENTACION = {
  title: 'Usted no construye las piezas: se apoya en tres que ya existen',
  description:
    'Un fabricante, un asistente en línea y saber qué hacer. Lo suyo son dos pasos: compartir y recibir.',
  image: `${IMAGENES}/tarjeta-presentacion-es-v1.jpg`,
  // El texto alternativo describe la IMAGEN, no repite el título.
  alt: 'Ser dueño de un sistema de distribución que cabe en su celular | CreaTuActivo',
  pestana: 'Presentación',
}

/** La de Brasil, cuya Presentación está en portugués. */
export const OG_PRESENTACION_PT: typeof OG_PRESENTACION = {
  title: 'Você não constrói as peças: se apoia em três que já existem',
  description:
    'Um fabricante, um assistente on-line e saber o que fazer. Da sua parte, são dois passos: compartilhar e receber.',
  image: `${IMAGENES}/tarjeta-presentacion-pt-v1.jpg`,
  alt: 'Ser dono de um sistema de distribuição que cabe no seu celular | CreaTuActivo',
  pestana: 'Apresentação',
}

export const ogPresentacion = (pais: PaisServilleta) => (pais === 'BR' ? OG_PRESENTACION_PT : OG_PRESENTACION)

/** `openGraph.images` de las direcciones /servilleta y /servilleta/{país}. */
export const imagenesPresentacion = (pais: PaisServilleta) => {
  const og = ogPresentacion(pais)
  return [{ url: og.image, width: 1200, height: 630, alt: og.alt }]
}
