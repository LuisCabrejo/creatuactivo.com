/**
 * Copyright © 2026 CreaTuActivo.com
 * Todos los derechos reservados.
 *
 * Los candados que cambian según el país de quien escribe.
 *
 * El arsenal es uno solo (las copias por país chocan en la búsqueda), y sus
 * candados están escritos para Colombia. Un candado lo emite el backend sin
 * modelo, así que nadie lo adapta: a quien preguntaba «¿es una pirámide?» desde
 * Texas le llegaban la Ley 1700 y las nueve sedes de Colombia. Aquí vive el
 * texto exacto de los demás países, aprobado por el Director, y lo usan el
 * motor (candado dictado) y el conductor.
 *
 * Es el primer paso de las credenciales por país (Director, 4 dic 2026). Lo
 * que sigue es un hueco en el fragmento y una ficha por país —oficinas,
 * registro sanitario, ley, gremio—, cada dato solo si está verificado.
 */

import { candadoEstadosUnidos } from './doce-niveles-usa';

export const ID_FREQ_13 = 'arsenal_inicial_FREQ_13';

/**
 * FREQ_13 («¿es legal?, ¿es una pirámide?») fuera de Colombia. Sin «Es legal»:
 * donde no hay ley propia ni sello —en Estados Unidos la FTC no aprueba a
 * ninguna empresa—, la frase promete lo que nadie respalda. Se apoya en lo que
 * vale en cualquier país, que es también la prueba de la FTC: de dónde sale el
 * pago. Sin conteo de países (el Concepto Nuclear de FREQ_13: las fuentes
 * discrepan, y es la cifra que un escéptico verifica); el año de fundación sí
 * se comprueba, en ganoexcel.us. La DSA no se nombra: su lista de miembros no
 * incluye a Gano Excel USA (verificado el 4 dic 2026).
 */
export const FREQ_13_FUERA_DE_COLOMBIA = [
  'La diferencia se comprueba con una sola pregunta: de dónde sale el pago.',
  '',
  'En una pirámide, el dinero sale de lo que paga cada nuevo inscrito. Aquí sale por una sola vía: un porcentaje de los productos que se compran por su sistema, café, bebidas y suplementos que los clientes vuelven a pedir porque los consumen.',
  '',
  'Los fabrica Gano Excel desde 1995.',
].join('\n');

/** Estados Unidos: un dato que se puede comprobar (knowledge_base/paises/USA_2026.md §5). */
export const FREQ_13_LINEA_US = 'En Estados Unidos opera como Gano Excel USA, con oficina corporativa en Pomona, California.';

export const CIERRE_FREQ_13 = '¿Le muestro de dónde sale ese porcentaje?';

export const ID_CLIENTE_VIP_01 = 'arsenal_inicial_CLIENTE_VIP_01';

/**
 * CLIENTE_VIP_01 («solo quiero el producto», «¿cuánto me ahorro?») en Estados
 * Unidos (Director, 4 dic 2026). El de Colombia es un ahorro en pesos. Las cifras
 * son las del catálogo de allá (`catalogo-usa.ts`): el Gano Café 3-in-1 a $33 al
 * por menor y a $25 con código. El código se abre con el Smart Start Pack, con el
 * mínimo de 50 PV de toda América; la afiliación de $25 no se cobra (USA_2026.md
 * §1.3), y no se nombra. Nunca se describe en cajas.
 */
export const CLIENTE_VIP_01_US = [
  'Claro que sí, y es la puerta más sencilla de todas.',
  '',
  'Abre su código con Gano Excel y compra al mismo precio que un distribuidor.',
  '',
  '**En dólares:** el Gano Café 3-in-1 cuesta $33 al por menor. Con su código lo paga a **$25**: **$8 menos por caja, un 24%**.',
  '',
  'Su código se abre con el Smart Start Pack: un primer pedido mínimo de 50 PV en los productos que usted elija. El equipo lo acompaña a armarlo.',
  '',
  'De ahí en adelante usted pide cuando quiera y lo que quiera.',
].join('\n');

/**
 * CLIENTE_VIP_01 en los demás países, mientras no tengan ficha: sin cifras, porque
 * el precio de cada país no está verificado (Director, 4 dic 2026).
 */
export const CLIENTE_VIP_01_FUERA_DE_COLOMBIA = [
  'Claro que sí, y es la puerta más sencilla de todas.',
  '',
  'Se registra como cliente con su propio código y compra al mismo precio que un distribuidor, por debajo del precio público. El valor exacto en su país se lo confirma el equipo al abrir su código.',
  '',
  'De ahí en adelante usted pide cuando quiera y lo que quiera.',
].join('\n');

export const CIERRE_CLIENTE_VIP_01 = '¿Le ayudo a abrir su código?';

/**
 * El texto exacto de un candado para el país de quien escribe, o `null` si el
 * de Colombia (el del arsenal) le sirve tal cual.
 */
export function candadoPorPais(idFragmento: string, pais: string | null | undefined): string | null {
  const codigo = (pais || 'CO').toUpperCase();
  if (codigo === 'CO') return null;
  if (codigo === 'US') {
    const us = candadoEstadosUnidos(idFragmento);
    if (us) return us;
  }
  if (idFragmento === ID_FREQ_13) {
    const cuerpo = codigo === 'US'
      ? `${FREQ_13_FUERA_DE_COLOMBIA}\n\n${FREQ_13_LINEA_US}`
      : FREQ_13_FUERA_DE_COLOMBIA;
    return `${cuerpo}\n\n${CIERRE_FREQ_13}`;
  }
  if (idFragmento === ID_CLIENTE_VIP_01) {
    const cuerpo = codigo === 'US' ? CLIENTE_VIP_01_US : CLIENTE_VIP_01_FUERA_DE_COLOMBIA;
    return `${cuerpo}\n\n${CIERRE_CLIENTE_VIP_01}`;
  }
  return null;
}
