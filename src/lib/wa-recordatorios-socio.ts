/**
 * Copyright © 2026 CreaTuActivo.com
 * Todos los derechos reservados.
 *
 * El tope de los recordatorios al socio que no responde (29 nov 2026, auditoría
 * del Director).
 *
 * Dos mensajes semanales le llegan al socio por WhatsApp sin que él los pida: el
 * de los lunes (modo Waze, wa-lunes-socio.ts) y el de los jueves (sus pendientes,
 * wa-pendientes-socio.ts). Del 5 al 29 nov se respondió en 24 h el 13 % de los
 * lunes y el 17 % de los jueves. Seis de 21 socios llevaban tres o más jueves
 * sin responder ninguno, y Brahyam y Carlos recibieron cuatro de cuatro iguales.
 * Cada mensaje que nadie lee le baja calidad al número ante Meta, y el bloqueo
 * lo paga el número de todos.
 *
 * La regla: cuando el socio no respondió los dos últimos recordatorios —los del
 * lunes y los del jueves cuentan juntos—, cada uno pasa a uno al mes. En cuanto
 * el socio escribe, vuelven a ser semanales.
 */

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Supa = any;

/** Marca en `nexus_conversations.metadata.nodo` del mensaje de los jueves. */
export const NODO_PENDIENTES = 'ruta_pendientes';
/** Recordatorios seguidos sin respuesta a partir de los cuales cada uno va mensual. */
export const TOPE_SIN_RESPUESTA = 2;
/** Días entre dos envíos del mismo recordatorio cuando el socio no responde. */
export const DIAS_SI_NO_RESPONDE = 28;

export interface SinRespuesta {
  /** Recordatorios (lunes + jueves) enviados después del último mensaje del socio. */
  total: number;
  /** El último del lunes y el último del jueves enviados desde entonces (ISO), o null. */
  ultimoLunes: string | null;
  ultimoJueves: string | null;
}

/** Los recordatorios que el socio no ha respondido: los enviados después de su último mensaje. */
export async function recordatoriosSinRespuesta(
  supabase: Supa, constructorId: string, telefono: string, ultimoMensaje: string | null,
): Promise<SinRespuesta> {
  const desde = ultimoMensaje ?? '1970-01-01T00:00:00Z';
  const [{ data: lunes }, { data: jueves }] = await Promise.all([
    supabase.from('wa_lunes_socio_envios').select('created_at')
      .eq('constructor_id', constructorId).eq('ok', true).gt('created_at', desde)
      .order('created_at', { ascending: false }),
    supabase.from('nexus_conversations').select('created_at')
      .eq('fingerprint_id', `wa_${telefono}`).eq('metadata->>nodo', NODO_PENDIENTES).gt('created_at', desde)
      .order('created_at', { ascending: false }),
  ]);
  const l = (lunes ?? []) as { created_at: string }[];
  const j = (jueves ?? []) as { created_at: string }[];
  return { total: l.length + j.length, ultimoLunes: l[0]?.created_at ?? null, ultimoJueves: j[0]?.created_at ?? null };
}

/**
 * `null` si el recordatorio sale; si no, el motivo para omitirlo.
 * @param ultimoDeEste el último envío de ESTE recordatorio sin respuesta (el del lunes o el del jueves)
 */
export function frenaPorSilencio(sinRespuesta: number, ultimoDeEste: string | null, ahora = new Date()): string | null {
  if (sinRespuesta < TOPE_SIN_RESPUESTA || !ultimoDeEste) return null;
  const dias = (ahora.getTime() - new Date(ultimoDeEste).getTime()) / 864e5;
  // Medio día de margen: el cron sale a la misma hora, y el envío de hace cuatro semanas
  // cae unos minutos antes de cumplir los 28 días exactos.
  if (dias >= DIAS_SI_NO_RESPONDE - 0.5) return null;
  return `${sinRespuesta} recordatorios sin respuesta: mensual (el último de este, hace ${Math.round(dias)} d)`;
}
