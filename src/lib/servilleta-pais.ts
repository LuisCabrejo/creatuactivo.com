/**
 * Copyright © 2026 CreaTuActivo.com
 * Todos los derechos reservados.
 *
 * La Presentación por país (Director, 24-26 nov 2026). Un solo deck
 * (src/app/servilleta/page.tsx) con una dirección por país: Google posiciona
 * direcciones, no botones, y su robot rastrea casi siempre desde IP de Estados
 * Unidos, así que cambiar el contenido por la IP en una misma dirección le
 * mostraría a Colombia la versión de allá. Cada dirección declara las otras con
 * hreflang (es-CO / es-US / es-BO / pt-BR / es-CL / es-PE / es-EC / es-PA).
 *
 * El país lo decide la DIRECCIÓN, nunca la IP: la IP es un punto de partida, no
 * la verdad (doctrina de la diáspora: un colombiano en Miami que se registra por
 * Colombia ve la versión de Colombia). El enlace del socio elige por el país que
 * trae (`?pais=`), el que el socio eligió en el Dashboard (`private_users.mercado`)
 * o su inscripción en Gano (`private_users.pais`), y solo sin ninguno por su
 * WhatsApp ([slug]/[destino], 27 nov 2026). El botón del HUD cambia entre las dos.
 *
 * Lo que cambia por país vive en el deck y en la guía, junto a la versión de
 * Colombia. Los datos de Estados Unidos salen de knowledge_base/paises/USA_2026.md.
 *
 * BOLIVIA (6 dic 2026): /servilleta/bolivia, en bolivianos, para los socios
 * inscritos en Gano Itouch Bolivia (el primero, Erick Novoa). Sus datos viven en
 * el deck y en la guía, junto a los de los otros dos.
 *
 * BRASIL (6 dic 2026; aprobada por el Director el 10 dic 2026): /servilleta/brasil,
 * en portugués y en reales (los precios de São Paulo), con los datos de
 * knowledge_base/paises/BRASIL_2026.md. El mismo deck traduce cada texto
 * (`t(es, pt)` en page.tsx). La abren el socio que comparte para Brasil o está
 * inscrito allá, y `?pais=BR`.
 *
 * CHILE, PERÚ, ECUADOR Y PANAMÁ (13 dic 2026): /servilleta/chile (en pesos chilenos,
 * con el botón para verlo en dólares), /servilleta/peru, /servilleta/ecuador y
 * /servilleta/panama (en dólares). Sus datos salen de queswa.app docs/gano/<país>
 * (el back office de cada país y su servilleta oficial). Hasta ese día los socios de
 * esos países abrían la de Colombia.
 */

export type PaisServilleta = 'CO' | 'US' | 'BO' | 'BR' | 'CL' | 'PE' | 'EC' | 'PA';

export const RUTA_SERVILLETA: Record<PaisServilleta, string> = {
  CO: '/servilleta',
  US: '/servilleta/estados-unidos',
  BO: '/servilleta/bolivia',
  BR: '/servilleta/brasil',
  CL: '/servilleta/chile',
  PE: '/servilleta/peru',
  EC: '/servilleta/ecuador',
  PA: '/servilleta/panama',
};

/** Los países con Presentación propia, en el orden del botón de país del deck. */
export const PAISES_SERVILLETA: readonly PaisServilleta[] = ['CO', 'US', 'BO', 'BR', 'CL', 'PE', 'EC', 'PA'];

/** El nombre de cada país, para el botón de país y los lectores de pantalla. */
export const NOMBRE_PAIS_SERVILLETA: Record<PaisServilleta, string> = {
  CO: 'Colombia',
  US: 'Estados Unidos',
  BO: 'Bolivia',
  BR: 'Brasil',
  CL: 'Chile',
  PE: 'Perú',
  EC: 'Ecuador',
  PA: 'Panamá',
};

/** El país de la Presentación según la dirección en la que se abrió. */
export function paisDeRuta(pathname: string | null | undefined): PaisServilleta {
  for (const p of PAISES_SERVILLETA) {
    if (p !== 'CO' && pathname?.startsWith(RUTA_SERVILLETA[p])) return p;
  }
  return 'CO';
}

/** El país de la Presentación para un código de país cualquiera (`?pais=`,
 *  `private_users.mercado` o `.pais`): los que tienen versión propia la abren; el
 *  resto, la de Colombia. */
export function paisServilleta(codigo: string | null | undefined): PaisServilleta {
  const c = (codigo || '').trim().toUpperCase();
  return (PAISES_SERVILLETA as readonly string[]).includes(c) ? (c as PaisServilleta) : 'CO';
}

/** El país de la Presentación para un socio, por el país de su WhatsApp
 *  (`paisDeContactoWA`). Los países con versión propia la abren; el resto ve la
 *  de Colombia, en dólares si su conexión no es de Colombia. */
export function paisServilletaDeSocio(paisWhatsApp: string | null | undefined): PaisServilleta {
  return paisServilleta(paisWhatsApp);
}

/** hreflang de las direcciones, para el `alternates.languages` de cada una. */
export const IDIOMAS_SERVILLETA = {
  'es-CO': RUTA_SERVILLETA.CO,
  'es-US': RUTA_SERVILLETA.US,
  'es-BO': RUTA_SERVILLETA.BO,
  'pt-BR': RUTA_SERVILLETA.BR,
  'es-CL': RUTA_SERVILLETA.CL,
  'es-PE': RUTA_SERVILLETA.PE,
  'es-EC': RUTA_SERVILLETA.EC,
  'es-PA': RUTA_SERVILLETA.PA,
  'x-default': RUTA_SERVILLETA.CO,
};
