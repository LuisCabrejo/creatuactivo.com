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

const codigoCorto = (id: string) => id.replace(/^arsenal_(?:inicial|compensacion)_/, '');

// Las oficinas de Gano en cada país (5 dic 2026), para FREQ_34. Solo las que
// publica el sitio oficial de cada país, verificadas ese día; fuentes en
// docs/investigaciones/resultados/OFICINAS_POR_PAIS_DIC2026.md. Alguien puede viajar
// con esta dirección: una que no esté verificada no entra. Estados Unidos solo
// tiene sede corporativa; Canadá (oficina virtual), Puerto Rico (lo atiende
// Estados Unidos), República Dominicana (sin señal de que funcione) y El Salvador
// (dos direcciones que no coinciden) van al equipo.
const OFICINAS: Record<string, { pais: string; sedes: [string, string][] }> = {
  MX: { pais: 'México', sedes: [
    ['Ciudad de México', 'Lucerna 26, Col. Juárez, Alcaldía Cuauhtémoc'],
    ['Colima', 'Santos Degollado 69, Col. Centro'],
    ['Mérida', 'Calle 20 (Av. Líbano) por Calle 21, Col. México'],
  ] },
  PE: { pais: 'Perú', sedes: [
    ['Lima — Miraflores', 'Av. Angamos Oeste 554'],
    ['Lima — Los Olivos', 'Av. Santiago Antúnez de Mayolo 1393'],
    ['Chiclayo', 'Calle Vicente de la Vega 671'],
    ['Arequipa', 'Av. Lima 100, Edificio Nasya II, Yanahuara'],
    ['Huancayo (punto de recogida)', 'Jr. Arequipa 744'],
  ] },
  EC: { pais: 'Ecuador', sedes: [
    ['Quito', 'Av. 12 de Octubre N24-100 y Madrid'],
    ['Guayaquil', 'Av. Jorge Pérez Concha y Av. Las Monjas, Urdesa'],
    ['Portoviejo', 'Av. América y Ramón Fernández, esquina'],
    ['Santo Domingo de los Tsáchilas', 'Calle Pallatanga y Av. Quito'],
    ['El Coca', 'Simón Bolívar 84-03, junto al Banco Pichincha'],
    ['Ibarra', 'Calixto Miranda y Suárez y José Miguel Leoro'],
  ] },
  PA: { pais: 'Panamá', sedes: [
    ['Ciudad de Panamá', 'Vía España, Plaza Office Park, locales 1 y 2'],
    ['Santiago de Veraguas', 'Plaza Isabela, local 10'],
    ['David, Chiriquí', 'Plaza Galería Central, local 36, Calle Central con Avenida 1.ª Oeste'],
  ] },
  GT: { pais: 'Guatemala', sedes: [
    ['Ciudad de Guatemala', '12 Calle 1-25, Zona 10, Edificio Géminis 10, Torre Norte, locales 214 y 214A'],
    ['Quetzaltenango', 'Plaza Angelina, local 6, Avenida Las Américas 7-28, Zona 9'],
  ] },
  BO: { pais: 'Bolivia', sedes: [
    ['Santa Cruz', 'Av. Cañoto 44, entre Libertad y 21 de Mayo'],
    ['La Paz', 'Av. 20 de Octubre, Edificio Manantial, oficina 4, entre Rosendo Gutiérrez y Guachalla'],
  ] },
  CL: { pais: 'Chile', sedes: [['Santiago — Las Condes', 'Av. Apoquindo 6792, local 1']] },
  CR: { pais: 'Costa Rica', sedes: [['San José', 'Paseo Colón, Av. 3 con Calle 38, Centro Comercial Los Alcázares, locales 2 y 3']] },
  HN: { pais: 'Honduras', sedes: [['Tegucigalpa', 'Centro Comercial La Hacienda, local 5']] },
  BR: { pais: 'Brasil', sedes: [['São Paulo', 'Av. Rebouças 2455, Pinheiros']] },
};

// Sin sede verificada; el resto de países se nombra «su país». Sin depender de
// `paises.ts`, que el Dashboard no tiene (este archivo vive copiado allá).
const SIN_OFICINA_PUBLICADA: Record<string, string> = {
  CA: 'Canadá', PR: 'Puerto Rico', DO: 'República Dominicana', SV: 'El Salvador',
};

const CUANTAS = ['', 'una', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve'];

/** FREQ_34 para un país: sus direcciones; Estados Unidos, la sede corporativa; sin dato, al equipo. */
function oficinasDe(us: boolean, pais: string): VersionPais {
  if (us) {
    return {
      cuerpo: 'En Estados Unidos, la sede corporativa de Gano Excel está en 980 Corporate Center Drive, Pomona, California. No es un punto de venta: los pedidos llegan por FedEx a la casa.',
      cierre: '¿Le muestro el catálogo?',
    };
  }
  const o = OFICINAS[pais];
  if (!o) {
    const nombre = SOCIEDADES[pais]?.pais ?? SIN_OFICINA_PUBLICADA[pais];
    return { cuerpo: `La dirección de la oficina en ${nombre ?? 'su país'} se la confirma el equipo.`, cierre: null };
  }
  const n = o.sedes.length;
  const entrada = n === 1 ? `En ${o.pais} hay una, y esta es la dirección:` : `En ${o.pais} son ${CUANTAS[n]}, y estas son las direcciones:`;
  return {
    cuerpo: p(entrada, ...o.sedes.map(([ciudad, direccion]) => `**${ciudad}:** ${direccion}`)),
    cierre: n === 1 ? '¿Le queda cerca?' : '¿Le queda cerca alguna?',
  };
}

// Las oficinas se dan según el país de quien escribe, salvo que pregunte por las
// de otro (Director, 5 dic 2026): «¿hay oficina en Perú?» desde Bogotá recibe las
// de Perú, y «¿dónde quedan las de Colombia?» desde Texas, las de aquí. Solo para
// FREQ_34: en los demás, nombrar un país no cambia de quién son los datos.
const SE_PIDEN_POR_PAIS = new Set(['FREQ_34']);
const PAIS_EN_PREGUNTA: [RegExp, string][] = [
  [/colombia/i, 'CO'],
  // «USA» solo en mayúsculas: en minúsculas es el verbo («¿cómo se usa?»).
  [/estados\s+unidos/i, 'US'], [/\bEE\.?\s?UU\b|\bUSA\b/, 'US'],
  [/canad[aá]/i, 'CA'], [/m[eé]xico/i, 'MX'], [/\bper[uú](?![a-záéíóúñ])/i, 'PE'], [/bolivia/i, 'BO'],
  [/\bchile\b/i, 'CL'], [/brasil|brazil/i, 'BR'], [/ecuador/i, 'EC'], [/panam[aá]/i, 'PA'],
  [/costa\s+rica/i, 'CR'], [/guatemala/i, 'GT'], [/honduras/i, 'HN'], [/el\s+salvador/i, 'SV'],
  [/rep[uú]blica\s+dominicana/i, 'DO'], [/puerto\s+rico/i, 'PR'],
];

/** El país que la persona nombra en su pregunta, si nombra uno solo. */
export function paisDeLaPregunta(mensaje: string | null | undefined): string | null {
  if (!mensaje) return null;
  const nombrados = [...new Set(PAIS_EN_PREGUNTA.filter(([re]) => re.test(mensaje)).map(([, codigo]) => codigo))];
  return nombrados.length === 1 ? nombrados[0] : null;
}

/** El país cuyos datos lleva un fragmento: el de quien escribe, o el que nombra si el fragmento se pide por país. */
function paisDelFragmento(id: string, pais: string | null | undefined, mensaje?: string | null): string {
  const nombrado = SE_PIDEN_POR_PAIS.has(codigoCorto(id)) ? paisDeLaPregunta(mensaje) : null;
  return (nombrado ?? pais ?? 'CO').toUpperCase();
}

/** Cada versión recibe si es Estados Unidos y el código del país (ISO de dos letras). */
/**
 * Subir de paquete en Estados Unidos (Director, 16 dic 2026): lista ESP 2026 de Gano
 * Excel USA (USA_2026.md §3.3). COMP_PAQ_05 trae las diferencias de Colombia ($300 /
 * $500 / $800) y productos que allá no se venden. Sin plazo: confirmado por el Director.
 */
export const SUBIR_DE_PAQUETE_US = [
  'En Estados Unidos puede empezar con un paquete y subir después pagando la diferencia:',
  '• De ESP-1 a ESP-2: $305 USD',
  '• De ESP-2 a ESP-3: $510 USD',
  '• De ESP-1 a ESP-3: $815 USD',
  'No hay un plazo para hacerlo.',
].join('\n');

/** Lo que llega en cada subida, por si lo preguntan (USA_2026.md §3.3). */
const QUE_LLEGA_AL_SUBIR_US = [
  '**Si preguntan qué recibe al subir** (solo lo que falta para completar el paquete superior):',
  '• De ESP-1 a ESP-2, 10 productos: Ganocafé 3 en 1 ×2, Ganocafé Clásico ×2, Ganocafé Tongkat Ali ×1, Gano Schokolade ×1, Gano C\'real ×1, Cápsulas Ganoderma ×1, Cápsulas Excellium ×1, Cápsulas Cordyceps ×1.',
  '• De ESP-2 a ESP-3, 21 productos: Ganocafé 3 en 1 ×5, Ganocafé Clásico ×5, Ganocafé Tongkat Ali ×4, Ganocafé Mocha ×2, Gano Schokolade ×2, Gano Rooibos ×2, Gano C\'real ×1.',
  '• De ESP-1 a ESP-3, 31 productos: Ganocafé 3 en 1 ×7, Ganocafé Clásico ×7, Ganocafé Tongkat Ali ×5, Ganocafé Mocha ×2, Gano Schokolade ×3, Gano Rooibos ×2, Gano C\'real ×2, Cápsulas Ganoderma ×1, Cápsulas Excellium ×1, Cápsulas Cordyceps ×1.',
].join('\n');

/** `null` = en ese país sirve el fragmento del arsenal tal cual. */
const VERSIONES: Record<string, (us: boolean, pais: string) => VersionPais | null> = {
  COMP_PAQ_05: (us) => us ? { cuerpo: p(SUBIR_DE_PAQUETE_US, QUE_LLEGA_AL_SUBIR_US), cierre: null } : null,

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

  FREQ_34: (us, pais) => oficinasDe(us, pais),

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

/** Los fragmentos del arsenal que cambian por país. */
export const FRAGMENTOS_POR_PAIS = Object.keys(VERSIONES);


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
export function candadoPorPais(idFragmento: string, pais: string | null | undefined, mensaje?: string | null): string | null {
  const codigo = paisDelFragmento(idFragmento, pais, mensaje);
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
export function fragmentoPorPais(contenido: string, pais: string | null | undefined, mensaje?: string | null): string {
  if (!contenido) return contenido;
  if ((pais || 'CO').toUpperCase() === 'CO' && !paisDeLaPregunta(mensaje)) return contenido;
  return contenido.split('\n\n---\n\n').map((trozo) => {
    const cabecera = trozo.match(/^(### \*{0,2}([A-Z][A-Z0-9_]+)[:\s][^\n]*)/);
    if (!cabecera) return trozo;
    const v = versionPorPais(cabecera[2], paisDelFragmento(cabecera[2], pais, mensaje));
    if (!v) return trozo;
    const cuerpo = /<verbatim_lock>/i.test(trozo) ? `<verbatim_lock>\n${v.cuerpo}\n</verbatim_lock>` : v.cuerpo;
    return [cabecera[1], cuerpo, ...(v.cierre ? [`**Pregunta de seguimiento:** ${v.cierre}`] : [])].join('\n\n');
  }).join('\n\n---\n\n');
}
