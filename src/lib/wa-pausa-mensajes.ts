/**
 * Copyright © 2026 CreaTuActivo.com
 * Todos los derechos reservados.
 *
 * 1.3857 · Quien pide no recibir más mensajes (Director, 30 nov 2026).
 *
 * La política de WhatsApp Business exige respetarlo, y hasta hoy no lo hacía
 * nada: el tope por silencio (wa-recordatorios-socio.ts) baja los recordatorios
 * a uno al mes, pero no los detiene, y el nodo 2.228 avisa al equipo cuando un
 * socio se quiere salir, sin parar ningún envío. Un número que sigue
 * escribiéndole a quien pidió que no lo hiciera es lo que Meta castiga, y lo paga
 * el número de todos los socios.
 *
 * ── Dos niveles, según lo que pida el socio ──────────────────────────────────
 *
 *   · recordatorios — «no me manden los mensajes de los lunes», «no quiero más
 *                     recordatorios». Detiene lo que le llega sin pedirlo: el
 *                     mensaje de los lunes, el de los jueves, el pedido del
 *                     cumpleaños, el aviso del corte de los 50 PV (Dashboard) y
 *                     las convocatorias a las que no se inscribió.
 *   · todos         — «dejen de escribirme», «no quiero recibir más mensajes»,
 *                     «STOP». Además detiene los avisos de prospectos y lo que él
 *                     mismo acordó: Queswa le escribe solo cuando él escribe primero.
 *
 * La diferencia importa: el aviso de prospecto nuevo es el corazón del servicio,
 * y quien solo se cansó del lunes no debería perderlo.
 *
 * Los pedidos de sus clientes siguen llegando en los dos niveles: son una venta
 * suya, no un mensaje nuestro.
 *
 * ── El prospecto ─────────────────────────────────────────────────────────────
 *
 * Lo único que le llega a un prospecto sin que escriba primero es el
 * recordatorio que acordó con Queswa (wa-acuerdos.ts). Si pide que no le
 * escriban, se cancela lo agendado —también la puerta abierta— y la ficha queda
 * marcada.
 *
 * ── Dónde vive la marca ──────────────────────────────────────────────────────
 *
 *   · socio    → private_users.mensajes_pausados (+ _en), migración
 *                supabase/migrations/private_users_mensajes_pausados.sql.
 *   · prospecto → device_info.mensajes_pausados de su ficha.
 *
 * La vuelta: «actívelos» o «quiero volver a recibir los mensajes», solo si hay
 * una pausa (sin pausa, el mensaje sigue su camino). El botón «Detener
 * promociones» de WhatsApp llega como error #131050 y se registra como la pausa
 * de los recordatorios.
 *
 * ⚠️ La puerta es estrecha: primera persona y sobre los mensajes que recibe él.
 * «Dígale a mi prospecto que no le escribo más» no la abre. Los casos con typos
 * viven en scripts/prueba-typos.mts; los demás, en scripts/prueba-pausa-mensajes.mts.
 * Este módulo no importa wa-onboarding ni wa-avisos-contexto: ellos lo importan a él.
 */

import { normalizarSuave } from '@/lib/texto-normalizar';

export type NivelPausa = 'recordatorios' | 'todos';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Supa = any;

// ─── Los textos (aprobados por el Director, 30 nov 2026) ─────────────────────

function conNombre(nombre: string | null | undefined): string {
  const n = primerNombre(nombre);
  return n ? `, ${n}` : '';
}

export function textoPausaRecordatorios(nombre?: string | null): string {
  return `Hecho${conNombre(nombre)}. No le vuelvo a enviar los recordatorios de los lunes y los jueves. Cuando quiera retomarlos, me escribe «actívelos».`;
}

export function textoPausaTodo(nombre?: string | null): string {
  return `Hecho${conNombre(nombre)}. Desde ahora le escribo solo cuando usted me escriba. A quien le escriba por su enlace lo sigue viendo en su Centro de Mando, en queswa.app. Cuando quiera volver a recibir mis mensajes, me escribe «actívelos».`;
}

/** Al prospecto: la primera frase de la pausa total, sin lo que es del socio. */
export function textoPausaProspecto(nombre?: string | null): string {
  return `Hecho${conNombre(nombre)}. Desde ahora le escribo solo cuando usted me escriba.`;
}

export function textoReanudar(nombre?: string | null): string {
  const n = primerNombre(nombre);
  return `Listo${n ? `, ${n}` : ''}: sus mensajes vuelven a llegarle.`;
}

export function textoPausa(nivel: NivelPausa, nombre?: string | null): string {
  return nivel === 'todos' ? textoPausaTodo(nombre) : textoPausaRecordatorios(nombre);
}

/** El primer nombre, si es un nombre: «Constructor» es el relleno del canal, y un emoji no se saluda. */
export function primerNombre(nombre: string | null | undefined): string {
  const crudo = (nombre ?? '').trim().split(/\s+/)[0] ?? '';
  if (!/^\p{L}{2,}$/u.test(crudo) || /^constructor$/i.test(crudo)) return '';
  return crudo.charAt(0).toLocaleUpperCase('es') + crudo.slice(1).toLocaleLowerCase('es');
}

// ─── La forma del texto ──────────────────────────────────────────────────────

/**
 * Distancia de edición con la transposición como UNA edición (Damerau, alineación
 * óptima): «mnaden» está a una de «manden», que es como se equivoca un pulgar.
 * Copia local: ver la nota del encabezado.
 */
function distancia(a: string, b: string): number {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    }
  }
  return d[a.length][b.length];
}

/**
 * Las palabras que deciden. A una edición de una clave se lee la clave, salvo
 * que la palabra ya sea otra forma válida: «mandan» y «escriben» son una queja
 * («ya no me mandan los recordatorios»), no un pedido, y no se corrigen hacia
 * «manden» ni «escriban».
 */
const CLAVES = [
  'recordatorios', 'recordatorio', 'mensajes', 'mensaje', 'notificaciones', 'escribirme', 'escriban', 'escriba',
  'manden', 'envien', 'mandarme', 'enviarme', 'recibir', 'lunes', 'jueves', 'dejen', 'activelos', 'reactivelos',
  'activenlos', 'desactiven', 'desactive', 'quitenme', 'quiteme', 'vuelvan', 'volver', 'stop',
];
const NO_SE_CORRIGEN = new Set([
  'mandan', 'manda', 'mando', 'mande', 'envian', 'envia', 'envio', 'envie', 'escriben', 'escribe', 'escribo', 'escribi',
  'escribio', 'escribir', 'dejan', 'deja', 'dejo', 'deje', 'recibe', 'recibo', 'recibi', 'activo', 'activa', 'activan',
  'activar', 'vuelve', 'vuelva', 'vuelvo', 'mensajero', 'mesajes',
]);
function esTransposicion(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  const i = [...a].findIndex((c, k) => c !== b[k]);
  return i >= 0 && i < a.length - 1 && a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2);
}
function corregirClave(p: string): string {
  if (p.length < 4 || CLAVES.includes(p) || NO_SE_CORRIGEN.has(p)) return p;
  for (const k of CLAVES) {
    if (k.length <= 4 ? esTransposicion(p, k) : Math.abs(p.length - k.length) <= 1 && distancia(p, k) <= 1) return k;
  }
  return p;
}

/** Minúsculas, sin tildes, sin letras repetidas («stoooop»), la puntuación como espacio y las claves corregidas. */
export function forma(texto: string): string {
  return normalizarSuave(texto || '')
    .replace(/(\p{L})\1+/gu, '$1')
    .replace(/[^a-z0-9ñ\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .split(' ').map(corregirClave).join(' ');
}

// ─── Qué pide ────────────────────────────────────────────────────────────────

/** Los recordatorios por su nombre. Después de `forma`: sin dobles letras. */
const RECORDATORIOS = '(?:(?:los |el |sus |esos |estos )?(?:recordatorios?|avisos semanales|mensajes? (?:de|del) (?:los )?(?:lunes|jueves)(?: y (?:los )?(?:lunes|jueves))?|mensajes? (?:semanales|automaticos)))';
/** Lo que se le pide a Queswa que no haga, en imperativo o subjuntivo: nunca «mandan» (es una queja). */
const NO_ME_MANDEN = '(?:manden|mande|envien|envie|escriban|escriba|pongan|ponga)';

const RE_PAUSA_RECORDATORIOS = new RegExp([
  // «no me manden más los mensajes de los lunes», «ya no me envíe recordatorios»
  `\\bno me ${NO_ME_MANDEN} (?:mas )?${RECORDATORIOS}\\b`,
  // «no quiero recibir más recordatorios», «no deseo los mensajes de los jueves»
  `\\bno (?:quiero|deseo|quisiera|necesito) (?:recibir |seguir recibiendo )?(?:mas )?${RECORDATORIOS}\\b`,
  // «quíteme los recordatorios», «desactive los mensajes de los lunes», «cancelar los recordatorios»
  `\\b(?:quitenme|quiteme|quitar(?:me)?|desactiven|desactive|desactivar|suspender|suspendan|suspenda|cancelar|cancelen|cancele|pausar|pausen|pause|parar|paren|pare|detener|detengan|detenga|eliminar|eliminen|elimine|apagar|apaguen|apague) (?:me )?${RECORDATORIOS}\\b`,
  // «dejen de mandarme los recordatorios»
  `\\b(?:dejen|deje) de (?:mandarme|enviarme|escribirme) ${RECORDATORIOS}\\b`,
  // «basta de recordatorios», «no más recordatorios»
  `\\b(?:basta de|no mas|ya no mas|nada de) ${RECORDATORIOS}\\b`,
].join('|'));

const RE_PAUSA_TODO = new RegExp([
  // «STOP», «stop por favor», «detener» o «unsubscribe» solos
  `^(?:stop|alto|detener|unsubscribe|desuscribirme|desuscribir)(?: por favor| porfa| gracias)?$`,
  // «dejen de escribirme», «deje de mandarme mensajes»
  `\\b(?:dejen|deje|dejar) de (?:escribirme|mandarme|enviarme|contactarme)\\b`,
  // «no me escriban más», «no me escriba», «no me manden más mensajes», «no me envíen nada»
  `\\bno me (?:escriban|escriba) mas\\b`,
  `\\bno me (?:escriban|escriba)$`,
  `\\bno me (?:vuelvan|vuelva) a (?:escribir|mandar|enviar|contactar)\\b`,
  `\\bno me ${NO_ME_MANDEN} (?:mas )?(?:mensajes?|nada|nada mas)\\b`,
  // «no quiero recibir más mensajes», «no quiero que me escriban», «no deseo más mensajes»
  `\\bno (?:quiero|deseo|quisiera) (?:recibir |seguir recibiendo )?(?:mas )?(?:mensajes?|notificaciones)\\b`,
  `\\bno (?:quiero|deseo|quisiera) que me (?:sigan |vuelvan a )?(?:escriban|escriba|escribiendo|escribir|manden|envien|contacten)\\b`,
  // «quiero dejar de recibir mensajes», «cómo dejo de recibir sus mensajes»
  `\\b(?:dejar|dejo) de recibir (?:sus |los |estos |esos |mas )?(?:mensajes?|notificaciones)\\b`,
].join('|'));

/** Habla de otra persona, cita a alguien o pide qué responder: es redacción, no un pedido. */
const RE_OTRA_PERSONA =
  /\b(?:mi|una|un|su|al|el|la) (?:distribuidor|distribuidora|socio|socia|prospect[oa]|cliente|amig[oa]|herman[oa]|prim[oa]|espos[oa]|mama|papa|tia|tio|hij[oa]|referid[oa]|invitad[oa]|compañer[oa]|vecin[oa]|conocid[oa]|señor[a]?|senor[a]?)\b|\b(?:me|le|nos) (?:dijo|dice|escribio|respondio|contesto|pidio)\b|\b(?:que|como) le (?:digo|respondo|contesto|explico|escribo)\b|\bsi (?:alguien|una persona|un cliente|un prospecto)\b/;

/** «¿Por qué ya no me mandan los mensajes?» es una queja: quiere recibirlos. */
const RE_QUEJA = /\bpor que (?:ya )?no\b|\bno me (?:han |ha )?(?:legado|lega|legan|lego)\b/;

/**
 * ¿Pide que no le escriban? Devuelve el nivel, o null. El nivel de los
 * recordatorios se mira primero: «no me manden más mensajes de los lunes» nombra
 * los lunes, y eso es lo que pide.
 */
export function pedidoDePausa(texto: string): NivelPausa | null {
  const t = forma(texto);
  if (!t || RE_OTRA_PERSONA.test(t) || RE_QUEJA.test(t)) return null;
  if (RE_PAUSA_RECORDATORIOS.test(t)) return 'recordatorios';
  if (RE_PAUSA_TODO.test(t)) return 'todos';
  return null;
}

const RE_REANUDAR = new RegExp([
  // «actívelos», «reactívelos», «actívenlos», «actívemelos»
  `^(?:ya )?(?:activelos|reactivelos|activenlos|activemelos|activalos|reactivalos)(?: por favor| porfa| de nuevo| otra vez)?$`,
  // «quiero volver a recibir los mensajes», «vuelvan a mandarme los recordatorios»
  `\\b(?:quiero|quisiera|deseo) volver a recibir\\b`,
  `\\b(?:vuelvan|vuelva) a (?:mandarme|enviarme|escribirme)\\b`,
  // «active los recordatorios», «reactiven los mensajes»
  `\\b(?:active|activen|activar|reactive|reactiven|reactivar|activeme|activame) (?:de nuevo |otra vez )?(?:los |mis |sus )?(?:recordatorios|mensajes|notificaciones)\\b`,
  `\\bya (?:me )?(?:pueden|puede) (?:volver a )?(?:escribir(?:me)?|mandar(?:me)?|enviar(?:me)?)(?: mensajes| los mensajes| los recordatorios)?$`,
].join('|'));

/** ¿Pide volver a recibir los mensajes? Solo cuenta si hay una pausa: quien la decide es el webhook. */
export function pideReanudar(texto: string): boolean {
  const t = forma(texto);
  return !!t && !RE_OTRA_PERSONA.test(t) && RE_REANUDAR.test(t);
}

// ─── Qué detiene cada nivel ──────────────────────────────────────────────────

/**
 * `recordatorio` — lo que le llega sin pedirlo (lunes, jueves, cumpleaños, corte
 * de los 50 PV, convocatoria a la que no se inscribió). Lo detiene cualquier pausa.
 * `aviso` — los avisos de prospectos, lo que él acordó y el recordatorio de la
 * convocatoria a la que sí se inscribió. Solo lo detiene la pausa total.
 */
export function detiene(pausa: NivelPausa | null | undefined, envio: 'recordatorio' | 'aviso'): boolean {
  if (!pausa) return false;
  return envio === 'recordatorio' || pausa === 'todos';
}

export function comoPausa(valor: unknown): NivelPausa | null {
  return valor === 'recordatorios' || valor === 'todos' ? valor : null;
}

/** El motivo que se lee en el log de cada cron. */
export function motivoPausa(pausa: NivelPausa): string {
  return pausa === 'todos' ? 'pidió no recibir mensajes' : 'pausó los recordatorios';
}

// ─── El socio ────────────────────────────────────────────────────────────────

export async function pausaDelSocio(supabase: Supa, constructorId: string | null | undefined): Promise<NivelPausa | null> {
  if (!constructorId) return null;
  try {
    const { data } = await supabase.from('private_users').select('mensajes_pausados').eq('constructor_id', constructorId).maybeSingle();
    return comoPausa(data?.mensajes_pausados);
  } catch (err) {
    console.error('⚠️ [Pausa] No se pudo leer la pausa del socio:', err);
    return null;
  }
}

/** Los socios con pausa, por los últimos diez dígitos de su WhatsApp (para las listas que se arman por número). */
export async function pausasPorWhatsapp(supabase: Supa): Promise<Map<string, NivelPausa>> {
  const out = new Map<string, NivelPausa>();
  try {
    const { data } = await supabase.from('private_users').select('whatsapp, mensajes_pausados').not('mensajes_pausados', 'is', null);
    for (const u of (data ?? []) as { whatsapp: string | null; mensajes_pausados: string | null }[]) {
      const p = comoPausa(u.mensajes_pausados);
      const llave = llaveTelefono(u.whatsapp);
      if (p && llave) out.set(llave, p);
    }
  } catch (err) {
    console.error('⚠️ [Pausa] No se pudieron leer las pausas:', err);
  }
  return out;
}

/** Los últimos diez dígitos: «3203415438», «573203415438» y «+57 320 341 5438» son el mismo número. */
export function llaveTelefono(telefono: string | null | undefined): string | null {
  const d = String(telefono ?? '').replace(/\D/g, '');
  return d.length >= 10 ? d.slice(-10) : null;
}

export async function pausarSocio(supabase: Supa, constructorId: string, nivel: NivelPausa): Promise<boolean> {
  const { error } = await supabase.from('private_users')
    .update({ mensajes_pausados: nivel, mensajes_pausados_en: new Date().toISOString() })
    .eq('constructor_id', constructorId);
  if (error) console.error('⚠️ [Pausa] No se pudo guardar la pausa del socio:', error);
  return !error;
}

export async function reanudarSocio(supabase: Supa, constructorId: string): Promise<boolean> {
  const { error } = await supabase.from('private_users')
    .update({ mensajes_pausados: null, mensajes_pausados_en: null })
    .eq('constructor_id', constructorId);
  if (error) console.error('⚠️ [Pausa] No se pudo quitar la pausa del socio:', error);
  return !error;
}

// ─── El prospecto ────────────────────────────────────────────────────────────

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function pausaDeLaFicha(deviceInfo: Record<string, any> | null | undefined): NivelPausa | null {
  return comoPausa(deviceInfo?.mensajes_pausados);
}

async function marcarFicha(supabase: Supa, fingerprint: string, datos: Record<string, unknown>): Promise<void> {
  try {
    await supabase.rpc('update_prospect_data', { p_fingerprint_id: fingerprint, p_data: datos, p_constructor_id: undefined });
  } catch (err) {
    console.error('⚠️ [Pausa] No se pudo marcar la ficha:', err);
  }
}

export async function pausarProspecto(supabase: Supa, fingerprint: string): Promise<void> {
  await marcarFicha(supabase, fingerprint, { mensajes_pausados: 'todos', mensajes_pausados_en: new Date().toISOString() });
}

export async function reanudarProspecto(supabase: Supa, fingerprint: string): Promise<void> {
  await marcarFicha(supabase, fingerprint, { mensajes_pausados: null, mensajes_pausados_en: null });
}

/**
 * Cancela lo agendado: el recordatorio del día acordado y la puerta abierta.
 * Lo que la persona acuerde DESPUÉS sí sale: es un pedido nuevo y explícito.
 */
export async function cancelarAcuerdosPendientes(supabase: Supa, fingerprint: string): Promise<number> {
  try {
    const { data, error } = await supabase.from('wa_acuerdos')
      .update({ estado: 'cancelado', nota: 'pidió no recibir mensajes' })
      .eq('fingerprint_id', fingerprint)
      .eq('estado', 'pendiente')
      .select('id');
    if (error) throw error;
    return (data ?? []).length;
  } catch (err) {
    console.error('⚠️ [Pausa] No se pudieron cancelar los acuerdos:', err);
    return 0;
  }
}

// ─── El botón «Detener promociones» de WhatsApp (#131050) ────────────────────

/**
 * Meta rechaza con #131050 el envío de marketing a quien tocó «Detener
 * promociones». Se registra como la pausa de los recordatorios: es lo que pidió.
 * Al socio que ya tiene la pausa total no se le baja. Devuelve a quién pausó,
 * para el aviso al equipo, o null.
 */
export async function pausarPorStopDeMeta(
  supabase: Supa, destino: string | null | undefined,
): Promise<{ constructorId: string; nombre: string | null; slug: string | null } | { fingerprint: string } | null> {
  const llave = llaveTelefono(destino);
  if (!llave) return null;
  try {
    const { data: socios } = await supabase.from('private_users')
      .select('constructor_id, name, whatsapp, mensajes_pausados').not('whatsapp', 'is', null);
    const socio = ((socios ?? []) as { constructor_id: string; name: string | null; whatsapp: string; mensajes_pausados: string | null }[])
      .find((u) => llaveTelefono(u.whatsapp) === llave);
    if (socio) {
      if (comoPausa(socio.mensajes_pausados)) return null;
      await pausarSocio(supabase, socio.constructor_id, 'recordatorios');
      const { data: canal } = await supabase.from('constructor_slugs').select('slug').eq('constructor_id', socio.constructor_id).maybeSingle();
      return { constructorId: socio.constructor_id, nombre: socio.name, slug: canal?.slug ?? null };
    }
    const fingerprint = `wa_${String(destino).replace(/\D/g, '')}`;
    await pausarProspecto(supabase, fingerprint);
    await cancelarAcuerdosPendientes(supabase, fingerprint);
    return { fingerprint };
  } catch (err) {
    console.error('⚠️ [Pausa] #131050 no se pudo registrar:', err);
    return null;
  }
}
