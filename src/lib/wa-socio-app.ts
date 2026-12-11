/**
 * Copyright © 2026 CreaTuActivo.com
 * Todos los derechos reservados.
 *
 * 2.2291 y 2.2292 · El socio y su aplicación (10 dic 2026, auditoría del 8 al 10 dic).
 *
 * El 9 dic 2026 Ruth Mabilia, socia que nunca había entrado a queswa.app,
 * escribió «Como descargo la aplicacion en mi celuar». El mensaje cayó al
 * vector, que le sirvió el fragmento del PROSPECTO («¿todo viene en una sola
 * app o toca descargar varias?»), y Queswa le respondió «No hay nada que
 * descargar… El acceso le llega a su correo» y le ofreció mandarlo a
 * «1967@gmail.com»: un correo recortado que la ficha del canal había capturado
 * mal de un mensaje suyo con un espacio en medio. Tres minutos después pidió el
 * código desde queswa.app, le llegó a este chat, lo escribió AQUÍ («5708») y
 * Queswa le contestó que no sabía qué era ese número.
 *
 * Los dos turnos son determinísticos, así que los dicta el backend:
 *
 *   · 2.2291 instalar — pregunta cómo descargar, bajar o instalar la aplicación.
 *     Recibe los pasos de su teléfono, los mismos que da el Dashboard
 *     (`herramientas-registro.ts`, clave `instalar-app`), con la guía en video
 *     de cada uno (públicas: queswa.app/guia/instalar-android e instalar-iphone)
 *     y cómo se entra. No se nombra ningún correo.
 *   · 2.2292 código   — escribe solo 4 cifras y hace menos de 20 minutos pidió
 *     un acceso desde queswa.app: es el código, que se escribe ALLÁ. Sin un
 *     acceso reciente las 4 cifras siguen al motor (pueden ser cualquier cosa).
 *
 * ⚠️ El código vale 15 minutos (`ACCESS_CODE_TTL_MIN` en el Dashboard,
 * `src/lib/access-code.ts`): si allá cambia, cambia el texto de aquí.
 */

import { normalizarSuave } from '@/lib/texto-normalizar';
import { distanciaEdicion, type SocioIdentificado } from '@/lib/wa-onboarding';

// El cliente llega del webhook sin tipos generados, igual que en wa-pausa-mensajes.ts.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Supa = any;

// ─── 2.2291 «¿Cómo descargo la aplicación?» ──────────────────────────────────

/** ¿La palabra empieza por la raíz, con una letra de tolerancia? («descrgo», «intalar», «aplicasion»). */
function empiezaPor(palabra: string, raiz: string): boolean {
  if (palabra.startsWith(raiz)) return true;
  if (raiz.length < 6 || palabra.length < raiz.length - 1) return false;
  return [raiz.length - 1, raiz.length, raiz.length + 1].some(
    (n) => n <= palabra.length && distanciaEdicion(palabra.slice(0, n), raiz) <= 1,
  );
}

const RAICES_VERBO = ['descarg', 'instal'];
const RE_BAJAR = /^baj(?:o|ar|arla|arlo|arme|a|e|amos)$/;
const RAICES_APP = ['aplicac', 'queswa', 'keswa'];
const RE_APP_EXACTA = /^(?:app|apps|apk|aplicativo|kesua|queshua|quesua)$/;

/** Quien pregunta, pide o no ha podido; no quien cuenta que ya la tiene. */
const RE_PIDE_O_PREGUNTA =
  /\?|\bcomo\b|\bdonde\b|\bpuedo\b|\bpodria\b|\bquiero\b|\bquisiera\b|\bnecesito\b|\bayud|\bexpli|\bensen|\bno (?:se|puedo|pude|he podido|logro|me deja|me dejo|me permite|encuentro)\b|\bpara (?:descargar|instalar|bajar)\b|\bse (?:descarga|instala|baja)\b/;
const RE_YA_LA_TIENE = /\bya (?:la |lo |me |se )?(?:descargue|instale|baje|tengo|quedo|esta)\b/;

/** ¿El socio pregunta cómo descargar o instalar su aplicación? */
export function socioPreguntaComoInstalar(texto: string | undefined | null): boolean {
  const t = normalizarSuave(texto || '').trim();
  if (!t || t.length > 220) return false;
  if (RE_YA_LA_TIENE.test(t)) return false;
  if (!RE_PIDE_O_PREGUNTA.test(t)) return false;
  const palabras = t.split(/[^a-z0-9]+/).filter(Boolean);
  const verbo = palabras.some((p) => RE_BAJAR.test(p) || RAICES_VERBO.some((r) => empiezaPor(p, r)));
  if (!verbo) return false;
  return palabras.some((p) => RE_APP_EXACTA.test(p) || RAICES_APP.some((r) => empiezaPor(p, r)));
}

export const GUIA_INSTALAR_ANDROID = 'https://queswa.app/guia/instalar-android';
export const GUIA_INSTALAR_IPHONE = 'https://queswa.app/guia/instalar-iphone';

/** Los pasos son los del Dashboard (`herramientas-registro.ts`, clave `instalar-app`). */
export function textoComoInstalar(nombre: string): string {
  const n = nombre ? `, ${nombre}` : '';
  return [
    `Con gusto${n}. Queswa no se baja de una tienda: se instala desde el navegador de su celular y le queda con su ícono en la pantalla de inicio, como cualquier aplicación.`,
    `*En Android:* abra queswa.app en Chrome y toque «Instalar» en el aviso «Descargue Queswa». Si el aviso no sale, toque el menú ⋮ (arriba a la derecha) y luego «Añadir a pantalla de inicio».\nVideo paso a paso: ${GUIA_INSTALAR_ANDROID}`,
    `*En iPhone:* abra queswa.app en Safari, toque el botón de compartir (el cuadrado con la flecha hacia arriba) y luego «Agregar a inicio».\nVideo paso a paso: ${GUIA_INSTALAR_IPHONE}`,
    'Para entrar, escriba su celular y toque «Recibir un código por WhatsApp»: las 4 cifras le llegan a este chat y se escriben allá, en esa misma pantalla.',
  ].join('\n\n');
}

// ─── 2.2292 El código de acceso, escrito aquí ────────────────────────────────

/** Minutos hacia atrás en que un acceso pedido explica las 4 cifras (el código vale 15). */
export const MINUTOS_ACCESO_RECIENTE = 20;

/** ¿El mensaje es solo un número de 4 cifras? («5708», «57 08», «5708.»). */
export function esSoloCuatroCifras(texto: string | undefined | null): boolean {
  return /^\s*\d(?:[\s.-]?\d){3}\s*[.!]?\s*$/.test(texto || '');
}

/**
 * ¿Este socio pidió un acceso a queswa.app en los últimos minutos? El código de
 * 4 cifras nace con una fila de `magic_links` (lo deriva el Dashboard de su
 * token): aquí solo se mira que exista, nunca se valida el código. Ante un
 * error de lectura responde false y el mensaje sigue su camino.
 */
export async function pidioAccesoHacePoco(
  supabase: Supa,
  socio: Pick<SocioIdentificado, 'userId' | 'constructorId'>,
  ahora = new Date(),
): Promise<boolean> {
  try {
    let userId = socio.userId;
    if (!userId) {
      const { data } = await supabase.from('private_users').select('id').eq('constructor_id', socio.constructorId).maybeSingle();
      userId = (data?.id as string | undefined) ?? null;
    }
    if (!userId) return false;
    const desde = new Date(ahora.getTime() - MINUTOS_ACCESO_RECIENTE * 60_000).toISOString();
    const { data, error } = await supabase.from('magic_links').select('id').eq('user_id', userId).gte('created_at', desde).limit(1);
    if (error) {
      console.error('❌ [WA Socio App] No se pudo leer magic_links:', error.message);
      return false;
    }
    return !!data?.length;
  } catch (error) {
    console.error('❌ [WA Socio App] pidioAccesoHacePoco:', error);
    return false;
  }
}

export function textoCodigoEscritoAqui(nombre: string): string {
  const n = nombre ? `, ${nombre}` : '';
  return `Ese es su código de acceso${n}. No se escribe en este chat: se escribe en queswa.app, en la misma pantalla donde lo pidió.\n\nVale 15 minutos y sirve una sola vez. Si ya no le abre, pida otro en esa misma pantalla.`;
}
