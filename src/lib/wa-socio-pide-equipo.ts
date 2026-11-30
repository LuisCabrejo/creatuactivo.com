/**
 * Copyright © 2026 CreaTuActivo.com
 * Todos los derechos reservados.
 *
 * 2.228 · El socio pide al equipo (Director, 29 nov 2026, auditoría del 5 al 29 nov).
 *
 * El domingo 16 nov 2026 Edwin, socio con su silla reservada en el taller de
 * las 8:00, escribió a las 8:04 que no lo dejaba entrar. Queswa le respondió
 * que eso lo resolvía quien organizó la reunión —que éramos nosotros—, le
 * ofreció avisarle al equipo cuando pidió hablar con Luis, y a su «sí por favor»
 * contestó «le aviso al equipo ahora mismo». No salió nada. A las 8:49 preguntó
 * cómo dejar de pertenecer a Queswa. Dos días después seguía usándolo: no era
 * una baja, era un líder que se quedó afuera sin una persona del otro lado.
 *
 * El nodo 2.46 (queswa-conductor.ts) avisa cuando un PROSPECTO pide una
 * persona; al socio no lo atiende. La red de la promesa (wa-avisos-contexto.ts,
 * 17 nov) avisa cuando el modelo escribe «le aviso al equipo», pero depende de
 * esas palabras y calla seis horas después de la primera. Aquí el aviso sale
 * de verdad y de una vez, en tres casos, cada uno con su texto aprobado:
 *
 *   · persona  — pide hablar con Luis, con el equipo o con una persona, o dice
 *                «sí» cuando Queswa le ofreció avisarle al equipo.
 *   · reunion  — no puede entrar a la reunión, al taller o a la llamada.
 *   · salida   — se quiere salir: el aviso sale sin preguntarle si lo quiere,
 *                y Queswa le pregunta qué pasó, porque casi siempre detrás hay
 *                algo que se arregla.
 *
 * La puerta del socio es más estrecha que la del prospecto: «quiero hablar con
 * mi prospecto» o «una reunión con un cliente» siguen a la redacción.
 */

import { normalizarSuave } from '@/lib/texto-normalizar';
import { esAceptacion } from '@/lib/wa-pedido';
import { distanciaEdicion } from '@/lib/wa-onboarding';

export type MotivoSocioPideEquipo = 'persona' | 'reunion' | 'salida';

// ─── Los textos (aprobados por el Director, 29 nov 2026) ─────────────────────

export const TEXTO_SOCIO_PIDE_PERSONA =
  'Ya le avisé al equipo de creatuactivo.com, y se comunica con usted por este mismo medio.\n\nMientras tanto cuente conmigo: ¿hay algo que le pueda ir resolviendo?';

// «le ayuden», no «lo ayuden»: el canal no sabe si escribe un socio o una socia.
export const TEXTO_SOCIO_NO_ENTRA_REUNION =
  'Ya le avisé al equipo de creatuactivo.com para que le ayuden a entrar, y le escriben por este mismo medio.';

export const TEXTO_SOCIO_QUIERE_SALIR =
  'Ya le avisé al equipo de creatuactivo.com, y se comunica con usted por este mismo medio.\n\nMientras tanto, ¿me cuenta qué pasó?';

export function textoSocioPideEquipo(motivo: MotivoSocioPideEquipo): string {
  return motivo === 'salida' ? TEXTO_SOCIO_QUIERE_SALIR
    : motivo === 'reunion' ? TEXTO_SOCIO_NO_ENTRA_REUNION
    : TEXTO_SOCIO_PIDE_PERSONA;
}

// ─── La forma del texto ──────────────────────────────────────────────────────

/**
 * Minúsculas, sin tildes, sin letras repetidas («queeswa», «reuunión») y con la
 * puntuación como espacio. ⚠️ Colapsar dobles convierte «llamada» en «lamada»,
 * «taller» en «taler», «meet» en «met», «zoom» en «zom», «cerrar» en «cerar»,
 * «app» en «ap» y «ella» en «ela»: los patrones de abajo ya vienen así.
 */
function forma(texto: string): string {
  return normalizarSuave(texto || '')
    .replace(/(\p{L})\1+/gu, '$1')
    .replace(/[^a-z0-9ñ\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .split(' ').map(corregirClave).join(' ');
}

/**
 * El dedo torpe sobre las palabras que deciden («djea», «reuión», «perenecer»,
 * «comnique», «lius»): a una edición de la clave, se lee la clave. Las de cuatro
 * letras solo se corrigen si son dos letras traspuestas: a una edición de «luis»
 * está «luisa», que es otra persona.
 */
const CLAVES = ['deja', 'luis', 'entrar', 'ingresar', 'reunion', 'pertenecer', 'comunique', 'comuniqueme', 'comunicarme', 'queswa', 'cabrejo'];
function esTransposicion(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  const distintas = [...a].map((c, i) => (c !== b[i] ? i : -1)).filter((i) => i >= 0);
  return distintas.length === 2 && distintas[1] === distintas[0] + 1
    && a[distintas[0]] === b[distintas[1]] && a[distintas[1]] === b[distintas[0]];
}
function corregirClave(p: string): string {
  if (p.length < 4 || CLAVES.includes(p)) return p;
  for (const k of CLAVES) {
    if (k.length <= 4 ? esTransposicion(p, k) : Math.abs(p.length - k.length) <= 1 && distanciaEdicion(p, k) <= 1) return k;
  }
  return p;
}

/** Queswa como lo escribe el dictado de voz: «quesua», «keswa», «quesoa». */
const QUESWA = '(?:q|k)u?e[sz](?:w|g|h)?[uo]?[ao]';

/** De qué se sale un socio. Sin «deudas», «el trabajo» ni «el ciclo»: esas son salidas que él busca. */
const DE_QUE = `(?:${QUESWA}|creatuactivo|crea tu activo|esto|eso|aqui|(?:(?:el|la) )?(?:sistema|ap|aplicacion|plataforma|negocio|proyecto|equipo|red|organizacion|programa)|gano(?: excel)?)`;

/** Habla de otra persona: «mi distribuidora se quiere salir, ¿qué le digo?» es redacción. */
const RE_OTRA_PERSONA =
  /\b(?:mi|una|un|su) (?:distribuidor|distribuidora|socio|socia|prospect[oa]|cliente|amig[oa]|herman[oa]|prim[oa]|espos[oa]|mama|papa|tia|tio|hij[oa]|referid[oa]|invitad[oa]|compañer[oa]|companer[oa]|vecin[oa]|conocid[oa])\b|\b(?:el|ela|alguien) (?:se )?(?:quiere|desea)\b|\b(?:que|como) le (?:digo|respondo|contesto|explico|escribo)\b|\bme (?:dijo|escribio|pregunto)\b|\bsi (?:alguien|una persona|un cliente)\b/;

/** Le está pidiendo un mensaje, no una persona. */
const RE_REDACCION =
  /\bmensaje|\bredact|\bescrib(?:ale|irle|ame)\b|\b(?:que|como) le (?:digo|escribo|hablo|explico|presento|muestro)\b|\binvitar|\bpresentarle|\bmostrarle|\bexplicarle/;

// ─── 1. Se quiere salir ──────────────────────────────────────────────────────

const RE_SALIDA = new RegExp([
  // «cómo hago para no pertenece más a quesua» (Edwin, por voz), «ya no quiero pertenecer»
  `\\b(?:para|ya|quiero|deseo|quisiera) no perten[a-z]*|\\bno (?:quiero|deseo|quisiera) (?:seguir )?perten[a-z]*|\\bno perten[a-z]* mas\\b`,
  // «no quiero ser parte de queswa», «no quiero estar más en esto»
  `\\bno (?:quiero|deseo|quisiera) (?:seguir )?(?:siendo parte|ser parte|estar(?: mas)?(?: dentro)?) (?:de |del |en |a )?${DE_QUE}\\b`,
  // «darme de baja», «cómo me doy de baja»
  `\\b(?:dar(?:me|se)?|me (?:quiero |puedo |voy a )?dar|me doy) de baja\\b`,
  // «salirme de queswa», «retirarme del negocio», «renunciar a gano»
  `\\b(?:salir(?:me|se)?|me (?:quiero |puedo |voy a )?salir|retirar(?:me|se)?|me (?:quiero |voy a )?retirar|desvincular(?:me|se)?|desafiliar(?:me|se)?|desinscribir(?:me|se)?|renunciar) (?:de |del |a |al |a la |de la )?${DE_QUE}\\b`,
  // «quiero salirme», «cómo hago para desafiliarme», al final del mensaje
  `\\b(?:quiero|quisiera|deseo|como hago para|como (?:me )?puedo|como) (?:salirme|desvincularme|desafiliarme|desinscribirme)$`,
  // «cerrar mi cuenta», «eliminar mi código»
  `\\b(?:eliminar|borar|cerar|cancelar|dar de baja) (?:a )?(?:mi )?(?:cuenta|perfil|usuario|codigo|suscripcion|registro)\\b(?! de (?:instagram|facebok|tiktok|whatsap|youtube|gmail|coreo|banco|bancolombia|nequi|daviplata))`,
  // «ya no quiero seguir», «ya no quiero continuar con esto»
  `\\bya no (?:quiero|deseo) (?:seguir|continuar)(?:$| (?:en|con) ${DE_QUE}\\b)`,
].join('|'));

/** «Voy a salir de aquí a las cinco» no es irse de Queswa. */
const RE_SALIR_DE_UN_LUGAR = /\b(?:voy a|vamos a|ire a|tengo que|cuando|apenas|antes de) salir\b/;

export function detectarSocioQuiereSalir(texto: string): boolean {
  const t = forma(texto);
  return RE_SALIDA.test(t) && !RE_OTRA_PERSONA.test(t) && !RE_SALIR_DE_UN_LUGAR.test(t);
}

// ─── 2. No puede entrar a la reunión ─────────────────────────────────────────

const NO_PUEDE = '(?:no (?:me )?(?:deja|dejan|dejo|dejaron|permite|permiten|admite|admiten|aceptan|acepta)|no (?:puedo|pude|he podido|logro|logre|consigo|alcanzo)|no me (?:puedo|pude|he podido|logro))';
const ENTRAR = '(?:entrar|ingresar|conectar(?:me)?|unir(?:me)?|acceder|aceso|ingreso|entrada|abrir)';
/** Lo que es una reunión. Sin «sesión» (es iniciar sesión en queswa.app, 2.226) ni «la presentación» (es la del socio). */
const REUNION = '(?:reunion|reunio|taler|videolamada|video lamada|lamada|met|google met|zom|clase|evento|conferencia|transmision|en vivo|sala|capacitacion|entrenamiento|webinar|charla)';
/** La que «no abre» o «no funciona» por sí sola es una reunión de verdad, no una pieza. */
const REUNION_EN_LINEA = '(?:reunion|reunio|taler|videolamada|video lamada|lamada|met|zom|transmision|en vivo|webinar)';

const RE_NO_ENTRA = new RegExp([
  `\\b${NO_PUEDE}(?: [a-z]+){0,4}? ${ENTRAR}(?: [a-z]+){0,4}? ${REUNION}\\b`,
  `\\b${REUNION_EN_LINEA}\\b(?: [a-z]+){0,6}? (?:no (?:me )?(?:abre|abrio|carga|cargo|funciona|funciono|deja|dejan|entra)|${NO_PUEDE} ${ENTRAR})\\b`,
  `\\b(?:estoy|sigo|me tienen|me dejaron) (?:en (?:la )?)?sala de espera\\b`,
  `\\bno me (?:han )?(?:admitido|dejado entrar|dejan entrar)\\b`,
].join('|'));

/** «No puedo entrar a la reunión del martes porque trabajo» es que no va: no hay nada que destrabar. */
const RE_NO_VA_A_IR = /\b(?:estoy (?:trabajando|ocupad[oa]|de viaje|viajando|enferm[oa]|en el trabajo|manejando)|tengo (?:otro|otra) (?:compromiso|cita|reunion|evento)|tengo que (?:trabajar|viajar|ir a)|no voy a poder|no podre|asistir)\b/;

export function detectarSocioNoEntraReunion(texto: string): boolean {
  const t = forma(texto);
  return RE_NO_ENTRA.test(t) && !RE_NO_VA_A_IR.test(t);
}

// ─── 3. Pide una persona ─────────────────────────────────────────────────────

/** Luis por su nombre, pero no otro Luis («hablar con Luis Fernando, mi vecino» es redacción). */
const LUIS = '(?:don luis|el (?:señor|senor|ingeniero|director|doctor|profe|profesor) luis|luis(?! (?:fernando|alberto|carlos|eduardo|miguel|enrique|antonio|felipe|david|angel|alejandro|andres|gabriel|guilermo|jose|manuel|mario|alfonso|hernando|ernesto|arturo|javier|daniel|esteban|alfredo|ricardo|hernan|jorge))(?: abner)?(?: cabrejo)?)';
const ALGUIEN_DEL_EQUIPO = `(?:${LUIS}|el equipo(?: de (?:creatuactivo|crea tu activo|${QUESWA}))?|alguien (?:del equipo|de creatuactivo|de crea tu activo|de ${QUESWA}|de la empresa|de soporte|de administracion)|una persona(?: real| de verdad)?|un human[oa]|alguien (?:real|de verdad)|un asesor|una asesora|soporte|servicio al cliente|atencion al cliente|(?:la )?administracion|el administrador|mi patrocinador|mi patrocinadora|mi upline|mi lider)`;
const VERBO_CONTACTO = '(?:hablar|hable|comunicar(?:me|nos|se)?|comuni[cq]u?e(?:me|nos|n|nme)?|contactar(?:me|nos|lo|la)?|contacte(?:me|nos)?|conectar(?:me|nos)?|conecte(?:me|nos)?|poner(?:me|nos)? en contacto|ponga(?:me|nos)? en contacto|pasar(?:me)?|paseme|lamar(?:le)?|lamarlo)';

const RE_PIDE_PERSONA_SOCIO = new RegExp([
  `\\b${VERBO_CONTACTO} (?:con |a |al )${ALGUIEN_DEL_EQUIPO}\\b`,
  `\\bque me (?:lame|llame|escriba|contacte) ${ALGUIEN_DEL_EQUIPO}\\b`,
  `\\b(?:el |un )?(?:numero|whatsapp|telefono|celular|contacto) de ${ALGUIEN_DEL_EQUIPO}\\b`,
  `\\b(?:necesito|quiero|requiero|pido|quisiera) (?:a )?(?:una persona|un human[oa]|alguien real|alguien de verdad|soporte|un asesor|una asesora|ayuda de (?:una persona|alguien del equipo|soporte))\\b`,
].join('|'));

/** Lo que el socio VA a hacer, o lo que haría si…: no es un pedido a Queswa. */
const RE_NO_ES_PEDIDO = /\b(?:voy a|vamos a|ire a|voy) (?:hablar|comunicar|contactar|lamar)|\bsi (?:alguien|una persona|un cliente|un prospecto|una prospecta|mi |me pide)/;

export function detectarSocioPidePersona(texto: string): boolean {
  const t = forma(texto);
  return RE_PIDE_PERSONA_SOCIO.test(t) && !RE_REDACCION.test(t) && !RE_NO_ES_PEDIDO.test(t);
}

/**
 * ¿El último turno del bot le OFRECIÓ al socio avisarle al equipo? Solo la
 * pregunta con que cierra, y solo hacia el equipo: «¿le ayudo a contactar a
 * alguien de su equipo?» es SU equipo, y lo que sigue es redactarle.
 *
 * Edwin, 16 nov: «¿Le digo al equipo que es por la reunión, o hay algo más que
 * quiera que les transmita?» y «¿… necesita que le ayude a contactar a alguien
 * del equipo?». Y «¿Quiere que les transmita eso ahora mismo?», cuando lo que
 * se transmite ya estaba dicho arriba como aviso al equipo.
 */
const RE_OFRECE_AL_EQUIPO = new RegExp(
  `\\b(?:avis[a-z]*|digo|diga|comento|comente|cuento|transmit[a-z]*|paso|pase|comuni[cq][a-z]*|conect[a-z]*|contact[a-z]*|escal[a-z]*|notific[a-z]*)\\b(?: [a-z]+){0,5}? (?:al equipo|con el equipo|el equipo de creatuactivo|a alguien del equipo|alguien del equipo|una persona del equipo|a ${LUIS}|con ${LUIS}|a (?:la )?administracion|con (?:la )?administracion|a soporte|con soporte)\\b`);
/** «¿Quiere que el equipo de creatuactivo.com le escriba?»: el equipo como sujeto. */
const RE_OFRECE_QUE_LE_ESCRIBAN = /\bel equipo(?: de creatuactivo(?: com)?)? (?:le|lo|la) (?:escriba|contacte|lame|ayude|llame)\b/;
const RE_OFRECE_ESO = /\b(?:le|les) (?:transmit[a-z]*|avis[a-z]*|digo|comento|paso|cuento) (?:eso|esto|su mensaje|el mensaje|su solicitud|lo que me dijo)\b/;
const RE_AVISO_ARRIBA = new RegExp(`\\b(?:al equipo|el equipo de creatuactivo|a ${LUIS})\\b`);

export function botOfrecioAvisoAlEquipo(ultimoBot: string): boolean {
  const lineas = (ultimoBot || '').trim().split('\n').map((l) => l.trim()).filter(Boolean);
  const cierre = lineas[lineas.length - 1] ?? '';
  if (!/\?\s*$/.test(cierre)) return false;
  const c = forma(cierre);
  if (RE_REDACCION.test(c)) return false;
  return RE_OFRECE_AL_EQUIPO.test(c) || RE_OFRECE_QUE_LE_ESCRIBAN.test(c)
    || (RE_OFRECE_ESO.test(c) && RE_AVISO_ARRIBA.test(forma(lineas.join(' '))));
}

/** «Luis Cabrejo», «con Luis», «al equipo»: la respuesta a la oferta, sin «sí». */
const RE_SOLO_A_QUIEN = new RegExp(`^(?:con |a |al )?(?:${LUIS}|el equipo|equipo|una persona|alguien)(?: por favor| porfa)?$`);

// ─── El nodo ─────────────────────────────────────────────────────────────────

export interface SocioPideEquipo {
  motivo: MotivoSocioPideEquipo;
  texto: string;
  nodo: string;
  /** Lo que se le cita al equipo: el pedido, aunque el turno sea el «sí» a la oferta. */
  loQueEscribio: string;
}

/**
 * El orden importa: quien no puede entrar y pide a Luis necesita que lo hagan
 * entrar; quien se quiere salir y pide una persona, que el aviso diga que se sale.
 *
 * @param pedidoAnterior lo que el socio escribió antes del último turno del bot,
 *   para el «sí» a la oferta («Necesito que me comunique con Luis» → «Si por favor»).
 */
export function socioPideEquipo(mensaje: string, ultimoBot: string, pedidoAnterior?: string): SocioPideEquipo | null {
  const m = (mensaje || '').trim();
  if (!m) return null;
  const hecho = (motivo: MotivoSocioPideEquipo, loQueEscribio: string, como: string): SocioPideEquipo => ({
    motivo, texto: textoSocioPideEquipo(motivo), loQueEscribio,
    nodo: `2.228 el socio ${motivo === 'salida' ? 'se quiere salir' : motivo === 'reunion' ? 'no puede entrar a la reunión' : 'pide una persona'}${como}`,
  });

  if (detectarSocioNoEntraReunion(m)) return hecho('reunion', m, '');
  if (detectarSocioQuiereSalir(m)) return hecho('salida', m, '');
  if (detectarSocioPidePersona(m)) return hecho('persona', m, '');

  // El «sí» (o «Luis Cabrejo») a la oferta de avisarle al equipo.
  if (botOfrecioAvisoAlEquipo(ultimoBot) && (esAceptacion(m) || RE_SOLO_A_QUIEN.test(forma(m)))) {
    const antes = (pedidoAnterior || '').trim();
    const motivo: MotivoSocioPideEquipo = antes && detectarSocioNoEntraReunion(antes) ? 'reunion'
      : antes && detectarSocioQuiereSalir(antes) ? 'salida' : 'persona';
    return hecho(motivo, antes ? `${antes} → ${m}` : m, ' (sí a la oferta)');
  }
  return null;
}
