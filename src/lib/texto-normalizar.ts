/**
 * Copyright © 2026 CreaTuActivo.com
 * Todos los derechos reservados.
 *
 * Normalización de texto — la fuente única (12 sep 2026)
 *
 * Había NUEVE copias de esto repartidas por el canal, escritas de nueve maneras
 * para hacer tres cosas. El costo no es la duplicación: es que **se endurecen por
 * separado**. El 5 sep se endureció el detector de aceptación del catálogo para
 * que aguantara «Sii» y «claro que sí» (caso Betsabe); el gemelo del conductor
 * —que gobierna el hilo de los 12 Niveles, el simulador y la vinculación— se
 * quedó con la versión vieja y lo descubrimos siete días después, con un turno
 * real ya perdido. El arreglo vivía al lado del nodo más valioso y no lo cubría.
 *
 * ⚠️ **`ñ` se convierte en `n`, y eso es deliberado.** El rango de diacríticos
 * combinantes se la lleva con las tildes, y está bien: la gente escribe «senora»,
 * «ano» y «companero» desde el teclado del teléfono, y un patrón que exija la
 * tilde de la eñe no dispara. Quien escriba un patrón contra texto normalizado
 * debe escribirlo SIN eñe — `ano`, no `año`.
 *
 * ⚠️ **El rango va escapado (`̀-ͯ`), nunca literal.** Cuatro de las
 * nueve copias lo traían escrito como caracteres combinantes de verdad, que en el
 * fuente son invisibles y cualquier editor —o un copiar y pegar— se los come sin
 * avisar. El día que pase, el regex deja de quitar tildes y nadie ve por qué.
 *
 * ⛔ Lo que NO vive aquí, a propósito: ningún «embedding local». Hubo uno en
 * `vectorSearch.ts` (`generateLocalEmbedding`, un hash de palabras) y se borró el
 * 3 dic 2026: cuando Voyage fallaba, servía fragmentos al azar como si fueran
 * pertinentes. Si Voyage no responde, la búsqueda devuelve vacío.
 */

/** Diacríticos combinantes. Escapado a propósito — ver la cabecera. */
const DIACRITICOS = /[̀-ͯ]/g;

/**
 * Solo quita tildes; respeta mayúsculas y puntuación.
 * Para cuando la caja del texto importa y los diacríticos estorban.
 */
export function sinDiacriticos(texto: string): string {
  return (texto || '').normalize('NFD').replace(DIACRITICOS, '');
}

/**
 * COTEJO SUAVE — minúsculas y sin tildes, conservando puntuación y espacios.
 *
 * Es la forma que asumen los patrones de los guardarraíles, la ambivalencia, la
 * pareja y la lista del socio: ahí la puntuación es señal (un «?» distingue una
 * pregunta de una afirmación) y borrarla cambiaría el diagnóstico.
 */
export function normalizarSuave(texto: string): string {
  return sinDiacriticos((texto || '').toLowerCase());
}

/**
 * COTEJO DURO — suave, más la puntuación convertida en ESPACIO y los espacios
 * colapsados. Así llega un mensaje de WhatsApp cuando lo que se busca es una
 * palabra suelta: «¿ganocafé-3en1?» y «ganocafe 3en1» tienen que cotejar igual.
 *
 * ⚠️ La puntuación se vuelve espacio, no se borra: borrarla pega las palabras
 * vecinas y crea una que nadie escribió.
 */
export function normalizarDuro(texto: string): string {
  return normalizarSuave(texto)
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * SLUG — para construir un identificador, no para cotejar.
 *
 * ⚠️ Aquí la puntuación SÍ se borra en vez de volverse espacio, y la diferencia
 * no es cosmética: es la que decide si «O'Brien» queda `obrien` o `o-brien`.
 * `constructor_id` es la llave de texto que comparten el canal, el Dashboard y la
 * página del reel, así que cambiarle la forma le rompe el enlace a quien ya lo
 * tenga. Si alguna vez se «arregla», se migran las filas primero.
 *
 * @param conservarGuion deja pasar los guiones que el nombre ya traía.
 */
export function normalizarParaSlug(texto: string, conservarGuion = false): string {
  return normalizarSuave(texto)
    .replace(conservarGuion ? /[^a-z0-9\s-]/g : /[^a-z0-9\s]/g, '')
    .trim();
}

/**
 * Letras decorativas → texto normal (14 sep 2026).
 *
 * WhatsApp y los teclados de «fuentes bonitas» no cambian la fuente: cambian las
 * LETRAS. «𝕐 𝕖𝕤𝕠» son caracteres del bloque matemático de Unicode que se ven como
 * «Y eso» pero no lo son, y ningún patrón del canal —ni el clasificador, ni los
 * guardarraíles, ni el motor— los lee como palabras. Erika Cabrejo, socia, le
 * escribió así a Queswa el 14 sep 2026 respondiendo el mensaje de los lunes: su
 * «𝕐 𝕖𝕤𝕠» se leyó como un saludo vacío y recibió la presentación de prospecto, y
 * «ℍ𝕒𝕔𝕖𝕣» se tomó como si pidiera redactar un mensaje.
 *
 * ⚠️ NO es un `normalize('NFKC')` sobre todo el texto. NFKC también convierte
 * «Nº» en «No», «™» en «TM» y «½» en «1⁄2», y cambiaría lo que la persona quiso
 * escribir. Aquí se convierte un carácter SOLO si está en un bloque de letras de
 * estilo Y su forma compatible es una letra o dígito ASCII. Todo lo demás
 * —tildes, eñes, emojis, banderas, símbolos— pasa intacto.
 */
const BLOQUES_DECORATIVOS: ReadonlyArray<readonly [number, number]> = [
  [0x1d400, 0x1d7ff], // letras y dígitos matemáticos: negrita, cursiva, doble trazo, gótica, monoespaciada
  [0x2100, 0x214f],   // letras de estilo sueltas del bloque «letterlike» (doble trazo H, Q, C, N, R, Z…)
  [0x2460, 0x24ff],   // letras y números en círculo
  [0xff10, 0xff5a],   // letras y dígitos de ancho completo
  [0x1f130, 0x1f149], // letras en cuadro
];

export function normalizarLetrasDecorativas(texto: string): string {
  if (!texto) return texto;
  let cambio = false;
  let salida = '';
  for (const ch of texto) {
    const cp = ch.codePointAt(0) ?? 0;
    if (cp > 0x7f && BLOQUES_DECORATIVOS.some(([a, b]) => cp >= a && cp <= b)) {
      const plano = ch.normalize('NFKC');
      if (/^[A-Za-z0-9]$/.test(plano)) { salida += plano; cambio = true; continue; }
    }
    salida += ch;
  }
  return cambio ? salida : texto;
}

/**
 * Un nombre con mayúscula inicial: «JEISSON DAVID» → «Jeisson David»,
 * «Miguel Antonio barahona» → «Miguel Antonio Barahona».
 *
 * Los nombres del registro llegan como se escribieron en la cédula o en el
 * formulario, y la apertura le dijo a un prospecto «la inteligencia artificial
 * que asiste a JEISSON DAVID» (9 oct 2026): en un chat, las mayúsculas se leen
 * como un grito. Solo se toca la palabra que viene TODA en mayúsculas o toda en
 * minúsculas; una grafía mixta («McAllister», «DeAngelo») es intencional y pasa
 * intacta. Las partículas (de, del, la…) van en minúscula salvo al comienzo.
 */
const PARTICULAS_NOMBRE = new Set(['de', 'del', 'la', 'las', 'los', 'y', 'e', 'da', 'das', 'do', 'dos', 'van', 'von']);

export function nombrePropio(nombre: string): string {
  if (!nombre) return nombre;
  return nombre.split(/(\s+)/).map((palabra, i) => {
    if (!/\p{L}/u.test(palabra)) return palabra;
    const mayus = palabra.toLocaleUpperCase('es');
    const minus = palabra.toLocaleLowerCase('es');
    if (palabra !== mayus && palabra !== minus) return palabra;
    if (i > 0 && PARTICULAS_NOMBRE.has(minus)) return minus;
    return minus.replace(/(^|-)(\p{L})/gu, (_, sep, letra) => sep + letra.toLocaleUpperCase('es'));
  }).join('');
}


/**
 * El «sí» con la tecla de al lado: «Di», «Ai», «Wi», «Ei», «Xi», «Zi».
 *
 * La «s» tiene seis vecinas en el teclado del celular, y un «sí» escrito con el
 * pulgar cae en cualquiera. Solo se corrige cuando el mensaje ENTERO es eso
 * (con puntuación opcional): «Di» suelto después de una pregunta no es el
 * imperativo de «decir», pero «Di mi nombre» sí lo es y pasa intacto.
 * Motivo: el Director respondió «Di» a «¿Quiere verlo en el simulador…?»
 * (26 sep 2026); ningún detector de aceptación lo leyó como «sí», el turno cayó
 * al motor y en vez de la tarjeta del simulador recibió la tabla entera de
 * NIVELES_02. Se corrige a la entrada, una sola vez, y no en cada uno de los
 * cuatro detectores de «sí» (conductor, pedido, motor, radicación).
 */
export function corregirSiTecleado(texto: string): string {
  if (!texto) return texto;
  return /^\s*[adwexz][ií]+\s*[.!]*\s*$/i.test(texto) ? 'Sí' : texto;
}

/**
 * El «sí» sin palabras: un 👍, un 👌 o un ✅ que llega como MENSAJE (no como
 * reacción, que es otro tipo y no se responde).
 *
 * Yina (28 sep 2026) respondió «👍🏼» a «¿Le muestro la estrategia…?». Ninguno
 * de los detectores de «sí» lee emojis, así que el turno cayó al motor y en vez
 * del video de los 12 Niveles recibió un texto compuesto. Se corrige aquí, a la
 * entrada, por la misma razón que `corregirSiTecleado`: una vez, y no en cada
 * detector. Solo cuando el mensaje es ÚNICAMENTE el gesto —con su tono de piel
 * y repetido si quiere—; «👍 pero cuánto vale» pasa intacto.
 */
export function gestoAfirmativoComoSi(texto: string): string {
  if (!texto) return texto;
  const gesto = /^\s*(?:(?:\u{1F44D}|\u{1F44C}|\u{1F64C}|✅|✔|☑)[\u{1F3FB}-\u{1F3FF}️]*\s*)+[.!]*\s*$/u;
  return gesto.test(texto) ? 'Sí' : texto;
}

/**
 * El «sí» dicho de otra forma: «Sip», «Simón», o el verbo de la oferta devuelto
 * («¿Le detallo…?» → «Detállame»).
 *
 * Tres turnos reales que no encontraron su nodo: Yina dijo «Sip» dos veces a
 * «¿Le muestro la estrategia…?» y nunca recibió el video (17 oct 2026); Adry
 * respondió «Detallame» a «¿Le detallo exactamente qué productos trae el paquete
 * Visionario?» y recibió «Es el mismo cálculo que le mostré» (23 oct). Igual que
 * `corregirSiTecleado`: se corrige a la entrada, una vez, y solo cuando el
 * mensaje ENTERO es eso —con «por favor» o «pues» detrás si quiere—;
 * «Muéstreme el catálogo» trae su objeto y pasa intacto.
 *
 * «Por favor» solo también es un sí (29 nov 2026, auditoría): Jose respondió
 * «Por favor...» a «¿Le muestro la estrategia…?» (20 nov) y el turno cayó al
 * buscador; el modelo compuso la estrategia con «sin que tenga que hacer nada
 * adicional». Con la frase detrás —«Por favor, recuérdeme la dirección»— trae
 * su pedido y pasa intacto. Los puntos suspensivos del teléfono («…») cuentan
 * como puntos.
 */
export function afirmacionComoSi(texto: string): string {
  if (!texto) return texto;
  // Con el pulgar: «detllame», «dettállame», «muétremelas», «muééstremelas».
  const verbo = 'de?t+[aá]?l+[ae]|mu[eé]+s?tr[ae]|cu[eé]nt[ae]|expl[ií]c[ae]|expl[ií]qu[e]|env[ií][ae]|m[aá]nd[ae]|p[aá]s[ae]';
  const afirma = new RegExp(`^\\s*(?:s[ií]+p[ieo]?|sim[oó]n|por\\s?f[aá]+(?:v+o?r)?|porfis|(?:${verbo})(?:me|nos)(?:l[oa]s?)?)(?:,?\\s+(?:por favor|porfa|pues|ya))?\\s*[.!…]*\\s*$`, 'i');
  return afirma.test(texto) ? 'Sí' : texto;
}
