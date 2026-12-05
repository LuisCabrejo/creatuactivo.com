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

// ─── Credenciales por país, segundo paso (Director, 5 dic 2026) ──────────────
//
// Los fragmentos que el MODELO compone también traían Colombia: el INVIMA, las
// nueve oficinas, la línea nacional, la SAS, el NIT, la Ley 1700, Servientrega.
// Cada uno tiene aquí su versión para Estados Unidos (con lo verificado en
// knowledge_base/paises/USA_2026.md) y para los demás países (solo lo que vale en
// todos). El motor la pone en lugar del cuerpo de Colombia antes de que el modelo
// lo lea (`fragmentoPorPais`), y el candado dictado la usa tal cual
// (`candadoPorPais`). Un dato de un país entra solo verificado; sin ficha, lo
// universal y «se lo confirma el equipo».

/** Un cuerpo por país; `cierre: null` = sin pregunta de seguimiento (no hay a dónde llevarla). */
export interface VersionPais { cuerpo: string; cierre: string | null }

const p = (...parrafos: string[]) => parrafos.join('\n\n');

const FABRICANTE = 'Gano Excel, con 30 años de operación y presencia en más de 60 países';

// La razón social y el número fiscal de la sociedad de Gano en cada país (5 dic
// 2026), para FREQ_39. Fuentes en docs/investigaciones/resultados/
// RAZON_SOCIAL_POR_PAIS_DIC2026.md: Estados Unidos, Perú y Chile consultados en el
// registro oficial ese día (Secretario de Estado de California y Form 5500, SUNAT,
// SII); los demás, en documentos de la propia empresa o en la página de oficinas de
// Gano iTouch Panamá, que trae el NIT de Colombia y el EIN de Estados Unidos
// idénticos a los oficiales. En casi toda Latinoamérica la sociedad se llama Gano
// iTouch: Gano Excel fabrica, ella distribuye. Fuera de la lista (México: nombre
// sin confirmar; El Salvador: número mal formado; República Dominicana: sociedad
// suspendida; Honduras y Puerto Rico: sin dato), «se lo confirma el equipo».
const SOCIEDADES: Record<string, { pais: string; nombre: string; numero: string }> = {
  US: { pais: 'Estados Unidos', nombre: 'Gano Excel (U.S.A.) Inc.', numero: 'número de identificación fiscal (EIN) **98-0372011**' },
  PE: { pais: 'Perú', nombre: 'Gano iTouch S.A.C.', numero: 'RUC **20550540968**' },
  CL: { pais: 'Chile', nombre: 'Gano iTouch / Gano Excel SpA', numero: 'RUT **76.425.116-4**' },
  EC: { pais: 'Ecuador', nombre: 'Gano iTouch S.A.', numero: 'RUC **0992794151001**' },
  BO: { pais: 'Bolivia', nombre: 'Gano iTouch Bolivia S.R.L.', numero: 'NIT **313418027**' },
  PA: { pais: 'Panamá', nombre: 'Gano iTouch Panamá Corporation', numero: 'RUC **2659020-1-841931 DV 96**' },
  GT: { pais: 'Guatemala', nombre: 'Gano iTouch Guatemala, S.A.', numero: 'NIT **88044815**' },
  CR: { pais: 'Costa Rica', nombre: 'Gano iTouch Costa Rica S.A.', numero: 'cédula jurídica **3-101-669702**' },
  CA: { pais: 'Canadá', nombre: 'Gano Excel International (Canada) Inc.', numero: 'Business Number **867601015**' },
  BR: { pais: 'Brasil', nombre: 'Gano Excel Comércio de Alimentos Ltda.', numero: 'CNPJ **26.509.923/0001-67**' },
};

/** La línea de FREQ_39 para un país; la sociedad que no se llama Gano Excel se presenta como la que distribuye. */
function razonSocial(pais: string): string {
  const s = SOCIEDADES[pais];
  if (!s) return 'Los datos de la compañía en su país se los confirma el equipo.';
  const quien = /Gano Excel/.test(s.nombre) ? 'la compañía' : 'la compañía que distribuye los productos de Gano Excel';
  return `En ${s.pais}, ${quien} está registrada como **${s.nombre}**, con ${s.numero}.`;
}

/** Cada versión recibe si es Estados Unidos y el código del país (ISO de dos letras). */
const VERSIONES: Record<string, (us: boolean, pais: string) => VersionPais> = {
  FREQ_07: (us) => us
    ? {
      cuerpo: p(
        'Es fácil de comprobar.',
        `Los fabrica ${FABRICANTE}. En Estados Unidos opera desde 2003 como Gano Excel USA, con oficina corporativa en Pomona, California.`,
        'Allí el registro sanitario funciona distinto: la ley no pide un número por producto, y cada uno trae en su etiqueta sus ingredientes y su información nutricional.',
      ),
      cierre: '¿Le muestro el catálogo?',
    }
    : {
      cuerpo: p(
        `Los fabrica ${FABRICANTE}.`,
        'El registro sanitario va por país, y el de cada producto en el suyo se lo confirma el equipo.',
      ),
      cierre: null,
    },

  CRED_04: (us) => ({
    cuerpo: p(
      'Lo que usted recibe a cambio de su dinero es producto, y llega a su casa.',
      'Su paquete de inicio es inventario real —café, bebidas y suplementos Gano Excel— que se despacha a la dirección que usted dé: cajas que puede tocar, consumir y vender desde el primer día.',
      us
        ? `Y lo respalda quien lo fabrica: ${FABRICANTE}, y en Estados Unidos, oficina corporativa en Pomona, California.`
        : `Y lo respalda quien lo fabrica: ${FABRICANTE}.`,
    ),
    cierre: '¿Le muestro qué producto recibe con cada nivel?',
  }),

  FREQ_33: (us) => ({
    cuerpo: p(
      'Sus clientes le compran directamente a Gano Excel: la empresa cobra, empaca y despacha a la puerta de cada uno. A usted le queda la comisión.',
      us
        ? 'Cada cliente pide como le quede cómodo: llamando al servicio al cliente de Gano Excel USA, o desde queswa.app, donde arma su pedido y lo envía. El envío lo paga quien compra, dentro de su propio pedido: Gano Excel lo despacha por FedEx desde California hasta la puerta del cliente.'
        : 'Cada cliente arma su pedido desde queswa.app y lo envía. El envío lo paga quien compra, dentro de su propio pedido, y Gano Excel lo despacha hasta la puerta del cliente.',
      'Y el sistema hace que sigan pidiendo, por usted: les llegan las promociones, los beneficios de su código y el recordatorio de compra, sin que usted les escriba. Desde su aplicación personalizada ve cómo va el consumo de cada uno.',
    ),
    cierre: '¿Le muestro cuánto se mueve con un sistema de puros clientes?',
  }),

  FREQ_39: (us, pais) => ({ cuerpo: razonSocial(us ? 'US' : pais), cierre: null }),

  FREQ_05: () => ({
    cuerpo: p(
      'Sí. Es un activo a su nombre, y se transfiere como cualquier otro bien que usted deja.',
      'Esa es la diferencia con un cargo: la relación con sus clientes y el ingreso que produce se acaban con la persona. Su sistema no. Sus clientes siguen pidiendo, y las comisiones que eso genera siguen llegando a su familia.',
      'Hay dos caminos: que Gano Excel traspase el código a su familia cuando llegue el momento, o dejarlo resuelto en vida a nombre de una sociedad. Cómo se hace cada uno depende de las reglas de su país, y se lo confirma el equipo.',
    ),
    cierre: '¿Le muestro de dónde salen esas comisiones?',
  }),

  FREQ_40: (us) => ({
    cuerpo: p(
      'Sí, en el mismo sentido en que Uber es transporte y Rappi es domicilios. Ninguno de los dos inventó su industria: la modernizaron con tecnología. En CreaTuActivo hacemos lo mismo con el mercadeo en red.',
      `Aquí la conversación la empieza quien se interesa: usted comparte un enlace con quien quiera, y quien quiere saber más me escribe a mí, como usted ahora. Gano Excel fabrica los productos y opera el modelo desde hace 30 años, en más de 60 países${us ? '; en Estados Unidos, desde 2003' : ''}.`,
    ),
    cierre: '¿Le muestro la estrategia con la que se construye, paso a paso?',
  }),

  FREQ_36: (us) => ({
    cuerpo: p(
      'La entrega y su costo los acuerda con la persona que le compartió el enlace, cuando se comunique con usted. Si están en la misma ciudad, suele resolverse en persona.',
      us ? 'Si no, Gano Excel lo despacha por FedEx desde California.' : 'Si no, Gano Excel se lo despacha a su dirección.',
    ),
    cierre: us ? '¿Le muestro el catálogo para que elija lo que quiere recibir?' : null,
  }),

  FREQ_13: (us) => ({
    cuerpo: us ? `${FREQ_13_FUERA_DE_COLOMBIA}\n\n${FREQ_13_LINEA_US}` : FREQ_13_FUERA_DE_COLOMBIA,
    cierre: CIERRE_FREQ_13,
  }),

  CLIENTE_VIP_01: (us) => ({
    cuerpo: us ? CLIENTE_VIP_01_US : CLIENTE_VIP_01_FUERA_DE_COLOMBIA,
    cierre: CIERRE_CLIENTE_VIP_01,
  }),
};

/** Los fragmentos de `arsenal_inicial` que cambian por país. */
export const FRAGMENTOS_POR_PAIS = Object.keys(VERSIONES);

const codigoCorto = (id: string) => id.replace(/^arsenal_inicial_/, '');

/** La versión de un fragmento para el país, o `null` si el de Colombia le sirve. */
export function versionPorPais(idFragmento: string, pais: string | null | undefined): VersionPais | null {
  const codigo = (pais || 'CO').toUpperCase();
  if (codigo === 'CO') return null;
  const version = VERSIONES[codigoCorto(idFragmento)];
  return version ? version(codigo === 'US', codigo) : null;
}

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
  const v = versionPorPais(idFragmento, codigo);
  return v ? (v.cierre ? `${v.cuerpo}\n\n${v.cierre}` : v.cuerpo) : null;
}

/**
 * Lo que el modelo lee, con el país de quien escribe (5 dic 2026). El motor junta
 * los fragmentos con `---`, y cada uno empieza por su cabecera (`### FREQ_07: …`):
 * el que tenga versión para el país cambia de cuerpo y de pregunta de seguimiento,
 * conserva la cabecera, y conserva el candado si lo traía. Hasta ese día el modelo
 * recibía siempre el cuerpo de Colombia cuando el candado no se dictaba.
 */
export function fragmentoPorPais(contenido: string, pais: string | null | undefined): string {
  const codigo = (pais || 'CO').toUpperCase();
  if (codigo === 'CO' || !contenido) return contenido;
  return contenido.split('\n\n---\n\n').map((trozo) => {
    const cabecera = trozo.match(/^(### \*{0,2}([A-Z][A-Z0-9_]+)[:\s][^\n]*)/);
    if (!cabecera) return trozo;
    const v = versionPorPais(cabecera[2], codigo);
    if (!v) return trozo;
    const cuerpo = /<verbatim_lock>/i.test(trozo) ? `<verbatim_lock>\n${v.cuerpo}\n</verbatim_lock>` : v.cuerpo;
    return [cabecera[1], cuerpo, ...(v.cierre ? [`**Pregunta de seguimiento:** ${v.cierre}`] : [])].join('\n\n');
  }).join('\n\n---\n\n');
}
