/**
 * Copyright © 2026 Queswa.com
 * Todos los derechos reservados.
 *
 * Lo que Queswa sabe del socio en su Centro de Mando, para el MODO SOCIO del
 * canal (7 dic 2026).
 *
 * Auditoría de ese día: el canal no leía nada de lo que el Dashboard guarda del
 * socio. A Maru, que pidió tú el 24 nov, le volvió el usted el 30 nov y el 7 dic;
 * cuando preguntó por su meta la mandaron al back office; y a su cuñada en Chile le
 * prometió su propia moneda, sin saber que para Chile no hay material.
 *
 * El Dashboard arma el bloque (`POST /api/socio/contexto-canal`, con el mismo
 * código que usa su chat: trato, nombre, países y la meta «cada uno por sus 2») y
 * aquí solo se pide y se pasa al motor. Si el socio pide tú por WhatsApp, el
 * Dashboard lo guarda y vale para los dos lados.
 *
 * Con tope de tiempo y sin romper nada: si el puente falla, el turno sigue como
 * antes, de usted y sin meta.
 */

const TOPE_MS = 6_000;

export interface ContextoSocio {
  trato: 'tu' | 'usted';
  nombre: string;
  /** Va tal cual al prompt del MODO SOCIO. */
  bloque: string;
}

/**
 * `mensajes`: lo que escribió el socio, EL MÁS RECIENTE PRIMERO (el turno en curso
 * y luego su historial). `null` si el puente no respondió.
 */
export async function contextoDelSocio(constructorId: string, mensajes: string[]): Promise<ContextoSocio | null> {
  const secreto = process.env.WA_BRIDGE_SECRET?.trim();
  if (!secreto) { console.warn('⚠️ [ContextoSocio] Sin WA_BRIDGE_SECRET: el modo socio va sin trato ni meta'); return null; }
  try {
    const base = process.env.DASHBOARD_URL || 'https://queswa.app';
    const r = await fetch(`${base}/api/socio/contexto-canal`, {
      method: 'POST',
      signal: AbortSignal.timeout(TOPE_MS),
      headers: { 'Content-Type': 'application/json', 'x-wa-bridge-secret': secreto },
      body: JSON.stringify({ constructorId, mensajes: mensajes.slice(0, 80) }),
    });
    const j = (await r.json().catch(() => ({}))) as Partial<ContextoSocio> & { error?: string };
    if (r.ok && typeof j.bloque === 'string' && (j.trato === 'tu' || j.trato === 'usted')) {
      return { trato: j.trato, nombre: j.nombre ?? '', bloque: j.bloque };
    }
    console.warn(`⚠️ [ContextoSocio] El Dashboard no lo armó para ${constructorId}: ${j.error || r.status}`);
    return null;
  } catch (e) {
    console.warn(`⚠️ [ContextoSocio] Falló el puente al Dashboard para ${constructorId}:`, e instanceof Error ? e.message : e);
    return null;
  }
}
