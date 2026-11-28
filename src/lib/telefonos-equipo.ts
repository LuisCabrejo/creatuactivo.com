/**
 * Los teléfonos del equipo de creatuactivo.com: la única fuente.
 *
 * En el proyecto solo vive un número público, el de Queswa (el WABA). Los del
 * equipo son dos personas, y los dos reciben los avisos (Director, 28 nov 2026):
 * el personal de Luis Cabrejo y el de su esposa. La orden ACTIVAR sale solo del
 * personal de Luis (`WA_ADMIN_NUMBERS` en el webhook).
 *
 * En Vercel, `WHATSAPP_EQUIPO` manda sobre este valor y acepta varios números
 * separados por coma. Misma lista que el Dashboard (src/lib/wa-bridge.ts y
 * src/lib/prospectos-reales.ts).
 */

/** Queswa, el WABA: el único número que se publica. */
export const WHATSAPP_QUESWA = '573215193909';

/** El personal de Luis Cabrejo: el contacto escrito del equipo. */
export const WHATSAPP_LUIS = '573203415438';

const EQUIPO_POR_DEFECTO = `${WHATSAPP_LUIS},573102066593`;

/** A quién le llegan los avisos del equipo, sin repetidos. */
export function whatsappsDelEquipo(): string[] {
  const lista = (process.env.WHATSAPP_EQUIPO || EQUIPO_POR_DEFECTO)
    .split(',')
    .map((n) => n.replace(/\D/g, ''))
    .filter((n) => n.length >= 10);
  return Array.from(new Set(lista));
}

/** ¿Es el mismo teléfono? Compara los últimos diez dígitos (con o sin +57). */
export function mismoTelefono(a?: string | null, b?: string | null): boolean {
  const d = (x?: string | null) => String(x ?? '').replace(/\D/g, '').slice(-10);
  return d(a).length === 10 && d(a) === d(b);
}

/** ¿Este teléfono recibe los avisos del equipo? */
export function esWhatsappDelEquipo(telefono?: string | null): boolean {
  return whatsappsDelEquipo().some((n) => mismoTelefono(n, telefono));
}

/** «+57 320 341 5438» para mostrar en una página o un correo. */
export const WHATSAPP_LUIS_LEGIBLE = '+57 320 341 5438';
