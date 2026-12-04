/**
 * Copyright © 2026 CreaTuActivo.com
 * Todos los derechos reservados.
 *
 * Aviso al equipo cuando Meta rechaza envíos por algo de la CUENTA, no de la
 * persona (3 dic 2026, Director: «ya hice el pago de Meta hace horas, sería
 * bueno recibir una notificación cuando algo así ocurra»).
 *
 * El 3 dic 2026 a las 09:01 los cuatro pendientes del jueves fallaron con
 * #131042 «Business eligibility payment issue» y nadie se enteró hasta una
 * auditoría de la tarde: `wa_envios_fallidos` los guardó, pero nada avisaba.
 * Mientras la cuenta esté así no sale ninguna plantilla —ni el acceso al
 * Centro de Mando, ni el código, ni el lunes—, así que el aviso tiene que
 * llegar por otro canal: push al celular del Director (el Dashboard, 4 dic) y
 * correo (Resend) a los mismos destinos del vigilante del motor.
 *
 * Reglas:
 *   - Solo los códigos de cuenta (abajo). Un #131047 (fuera de ventana) o un
 *     #131049 (Meta retiene marketing a esa persona) son del destinatario y ya
 *     quedan en la tabla.
 *   - Un correo por código y día (Bogotá): la primera fila del día dispara; las
 *     siguientes no. Se decide mirando la misma tabla, sin estado aparte.
 *   - Nunca lanza: el webhook sigue aunque el correo falle.
 */

import { Resend } from 'resend';
import { DESTINO_ALERTA } from '@/lib/vigilar-motor';
import { pushAlDashboard, EQUIPO_CONSTRUCTOR_ID } from '@/lib/wa-avisos-contexto';

const FROM_EMAIL = 'Vigilante Queswa <hola@creatuactivo.com>';

/** Lo que cada código significa y qué hacer. Fuente: códigos de error de la Cloud API. */
const CODIGOS_DE_CUENTA: Record<number, { que: string; hacer: string }> = {
  131042: {
    que: 'Meta no acepta el pago de la cuenta de WhatsApp Business (Business eligibility payment issue).',
    hacer: 'Business Manager → Facturación y pagos: revisar el método de pago y el saldo. Hasta que quede al día, ninguna plantilla sale (acceso, código, lunes, pendientes).',
  },
  131031: {
    que: 'La cuenta de WhatsApp Business está bloqueada o restringida.',
    hacer: 'Business Manager → Calidad de la cuenta: ver el motivo y apelar si corresponde.',
  },
  368: {
    que: 'Meta bloqueó temporalmente la cuenta por sus políticas.',
    hacer: 'Business Manager → Calidad de la cuenta: leer el aviso y esperar o apelar.',
  },
  130429: {
    que: 'Se pasó el límite de envíos por segundo de la Cloud API.',
    hacer: 'Si fue un cron, repartir los envíos; si es tráfico real, pedir más capacidad.',
  },
  131048: {
    que: 'Meta frenó los envíos por la calidad del número (spam rate limit).',
    hacer: 'Business Manager → Calidad del número: revisar bloqueos y reportes de las últimas 24 h.',
  },
  131056: {
    que: 'Demasiados mensajes al mismo número en poco tiempo (pair rate limit).',
    hacer: 'Revisar qué cron o nodo está repitiendo envíos a esa persona.',
  },
  133010: {
    que: 'El número no está registrado en la Cloud API.',
    hacer: 'Re-registrar el número (POST /{PHONE_NUMBER_ID}/register con el PIN). No tocar el nombre visible.',
  },
};

export function esCodigoDeCuenta(codigo: number | null | undefined): boolean {
  return typeof codigo === 'number' && codigo in CODIGOS_DE_CUENTA;
}

/** Medianoche de hoy en Bogotá, en ISO, para contar los fallos del día. */
function inicioDelDiaBogota(ahora = new Date()): string {
  const bogota = new Date(ahora.toLocaleString('en-US', { timeZone: 'America/Bogota' }));
  const desfase = ahora.getTime() - bogota.getTime();
  bogota.setHours(0, 0, 0, 0);
  return new Date(bogota.getTime() + desfase).toISOString();
}

export async function avisarFalloDeCuenta(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  supabase: any,
  fallo: { codigo: number; titulo?: string | null; detalle?: string | null; destino?: string | null },
): Promise<'enviado' | 'ya_avisado_hoy' | 'sin_correo' | 'error'> {
  const info = CODIGOS_DE_CUENTA[fallo.codigo];
  if (!info) return 'error';
  try {
    // ¿Es la primera fila del día con este código? La de este fallo ya está insertada.
    const { count } = await supabase.from('wa_envios_fallidos')
      .select('id', { count: 'exact', head: true })
      .eq('codigo', fallo.codigo)
      .gte('creado_at', inicioDelDiaBogota());
    if ((count ?? 0) > 1) return 'ya_avisado_hoy';

    // Primero el push al celular del Director (4 dic 2026, Director: «lo más
    // importante, en estos casos, es que ante la primera falla yo sea
    // notificado»). El correo puede quedarse sin leer horas; el push es el mismo
    // canal de «X entró al Centro de Mando». No va por WhatsApp: con la cuenta
    // así, la plantilla tampoco saldría. Cada canal sale aunque el otro falle.
    const push = await pushAlDashboard(
      EQUIPO_CONSTRUCTOR_ID(),
      `⚠️ Meta rechaza los envíos de WhatsApp (#${fallo.codigo})`,
      `${info.que} Ninguna plantilla sale hasta resolverlo. El detalle está en su correo.`,
      { tipo: 'system', tag: 'wa-cuenta' },
    );
    console.warn(`📲 [WA Alerta] Push #${fallo.codigo}: ${push ? 'enviado' : 'falló'}`);

    if (!process.env.RESEND_API_KEY) {
      console.error(`📵 [WA Alerta] #${fallo.codigo} ${info.que} — sin RESEND_API_KEY, no salió el correo`);
      return push ? 'enviado' : 'sin_correo';
    }
    const hora = new Date().toLocaleString('es-CO', { timeZone: 'America/Bogota', dateStyle: 'medium', timeStyle: 'short' });
    const esc = (s: string) => s.replace(/</g, '&lt;');
    const html = `<div style="font-family:Inter,Arial,sans-serif;max-width:560px;color:#222">
      <h2 style="margin:0 0 12px">WhatsApp: Meta está rechazando envíos</h2>
      <p><b>Código #${fallo.codigo}</b> · ${esc(fallo.titulo || fallo.detalle || '')}</p>
      <p><b>Qué significa:</b> ${esc(info.que)}</p>
      <p><b>Qué hacer:</b> ${esc(info.hacer)}</p>
      <p><b>Primer envío rechazado hoy:</b> ${hora} (hora Bogotá)${fallo.destino ? `, al número terminado en ${esc(String(fallo.destino).slice(-4))}` : ''}.</p>
      <p style="color:#666;font-size:13px">Se avisa una vez por código y día. El detalle de cada envío queda en <code>wa_envios_fallidos</code>.</p></div>`;
    const r = await new Resend(process.env.RESEND_API_KEY).emails.send({
      from: FROM_EMAIL, to: DESTINO_ALERTA, subject: `WhatsApp: Meta rechaza envíos — #${fallo.codigo}`, html,
    });
    if (r.error) { console.error('📵 [WA Alerta] Resend:', r.error.message); return 'error'; }
    console.warn(`📧 [WA Alerta] Aviso enviado por #${fallo.codigo}: ${info.que}`);
    return 'enviado';
  } catch (err) {
    console.error('📵 [WA Alerta] No se pudo avisar:', err);
    return 'error';
  }
}
