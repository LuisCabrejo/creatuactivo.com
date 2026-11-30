/**
 * Copyright © 2026 CreaTuActivo.com
 * Todos los derechos reservados.
 *
 * Apertura de Queswa en WhatsApp — copy dictado por el backend.
 *
 * Mismo patrón que `respuestas-maestras.ts` y `getMicroPromptApertura()`: cuando
 * el texto es calibrado y no admite paráfrasis, lo dicta el backend y el modelo
 * no interviene. Aquí además hay dos razones propias del canal:
 *
 *   1. La apertura nombra al SOCIO que refirió, y ese dato solo lo tiene el
 *      webhook (lo resuelve `resolverPatrocinador()` del texto de entrada).
 *   2. Va con botones interactivos, que solo la capa de canal sabe enviar.
 *
 * ⚠️ NO usar `getInitialGreeting()` de `queswa-greeting.ts` aquí: ese saludo es
 * compartido con la web y no conoce al socio ni declara la identidad de IA.
 *
 * Las tres decisiones que sostienen este texto (4 ago 2026):
 *
 * • **Nombrar al socio primero.** Transferencia de confianza: el prospecto no le
 *   presta crédito a un número desconocido, se lo presta a quien ya conoce. Es la
 *   palanca más fuerte del primer mensaje, por encima de la velocidad de respuesta.
 *
 * • **Declarar que es IA, antes del diálogo.** La divulgación previa sube la
 *   satisfacción en servicios de alto contacto; que lo descubran después destruye
 *   la confianza casi sin reparación. Y aquí no es un costo: es el argumento —
 *   la persona no lee una promesa sobre la herramienta, la está usando.
 *
 * • **Sin pronombre para el socio.** Decía "Él me pidió que lo recibiera", y de
 *   los diez socios registrados la mayoría son mujeres — con ese texto la
 *   apertura las trataba a todas en masculino. "Me pidió que lo recibiera"
 *   funciona para cualquiera y no pierde nada. NO reintroducir el pronombre.
 *
 * • **Sin pregunta abierta.** El villano NO va en la apertura: es un diagnóstico
 *   entregado como veredicto a alguien de quien no sabemos nada, y a quien no le
 *   aprieta el mes se exime en la línea tres. Se narra después, cuando la persona
 *   ya habló y se le puede calzar a su caso.
 *
 * Ver docs/handoff/negocio/ESTRATEGIA_CANAL_WHATSAPP.md §8.
 */

import type { WAButton } from '@/lib/wa-channel';
import { getRespuestaMaestra } from '@/lib/respuestas-maestras';
import { CIERRE_NIVELES_01_US } from '@/lib/doce-niveles-usa';
import { aFormatoWhatsApp } from '@/lib/wa-formato';
import { sinDiacriticos, nombrePropio } from '@/lib/texto-normalizar';

/**
 * Las tres preguntas reales del prospecto, en su voz, como botones VISIBLES.
 *
 * Iban como lista interactiva y había que tocar "Ver opciones" para verlas. Con
 * tres opciones eso esconde el menú: quien toca una no recuerda que existían las
 * otras dos y sigue preguntando por su cuenta. Los botones de respuesta se ven
 * sin desplegar nada — y Meta permite exactamente hasta tres.
 *
 * El orden es el de la conversación real (Director, 7 ago 2026): primero qué es
 * esto, luego de dónde sale la plata, y al final —cuando ya hay contexto— la
 * pregunta que de verdad decide, que es si yo sería capaz.
 *
 * ⚠️ **20 caracteres es el tope duro de Meta** para el título de un botón; si se
 * pasa, rechaza el mensaje entero. "Cómo entra el dinero" está justo en 20.
 * ⚠️ Los títulos van en PRIMERA persona a propósito: al tocar, Meta manda el
 * título como MENSAJE DEL USUARIO. "Qué debe hacer usted" se leería como si el
 * prospecto le preguntara a Queswa qué debe hacer Queswa.
 */
export const APERTURA_OPCIONES: WAButton[] = [
  { id: 'apertura_sistema', title: 'Cómo funciona' },
  { id: 'apertura_dinero',  title: 'Cómo entra el dinero' },
  { id: 'apertura_rol',     title: 'Qué debo hacer yo' },
];

/**
 * El botón que contesta «sí» a la pregunta que va debajo de un video (9 oct 2026).
 *
 * Al tocarlo, el webhook lo convierte en un «Sí» escrito (`ID_BOTON_SI`), así
 * que sigue exactamente el camino de quien lo teclea: se lee contra la última
 * pregunta del bot. El título sigue al verbo de la pregunta —las ofertas del
 * recorrido son «¿Le muestro…?» o «¿Le cuento…?», y la del simulador «¿Quiere
 * verlo…?»— y va en primera persona,
 * porque Meta lo manda como mensaje de la persona. Una sola pregunta, un solo
 * botón: nunca una segunda salida.
 */
export const ID_BOTON_SI = 'oferta_si';

export function botonParaOferta(pregunta: string | undefined): WAButton | null {
  const p = (pregunta ?? '').trim();
  if (!p.endsWith('?')) return null;
  if (/^¿\s*le\s+muestro\b/i.test(p)) return { id: ID_BOTON_SI, title: 'Sí, muéstreme' };
  if (/^¿\s*le\s+cuento\b/i.test(p)) return { id: ID_BOTON_SI, title: 'Sí, cuénteme' };
  // La pregunta del video de Los 12 Niveles (`OFERTA_SIMULADOR_NIVELES`): su
  // «sí» trae la tarjeta del simulador. Sin botón, la cadena se cortaba ahí.
  if (/^¿\s*quiere\s+verlo\b/i.test(p)) return { id: ID_BOTON_SI, title: 'Sí, quiero verlo' };
  return null;
}

// La traducción de formato vive en `wa-formato.ts`: aquí solo se aplica. La
// versión local hacía únicamente `**` → `*`, y las respuestas maestras traen
// también viñetas y separadores de Markdown que WhatsApp imprime literales.

/**
 * Texto dictado para cada opción de la apertura, o `null` si esa opción no
 * tiene uno y debe ir por el motor.
 *
 * Las opciones 2 y 3 NO se copian aquí: se leen de `respuestas-maestras.ts`,
 * que a su vez está obligado a coincidir carácter por carácter con los bloques
 * `<verbatim_lock>` de `arsenal_inicial.txt`. Duplicar el texto habría creado
 * una tercera copia que se desincroniza sola; derivarlo mantiene una sola verdad
 * y hace que una corrección en el arsenal llegue también a WhatsApp.
 *
 * ⚠️ Estas dos son largas para el canal (1.3–1.5 K caracteres, seis y ocho
 * bloques) frente a la regla de "3–4 líneas por mensaje" del system prompt. Se
 * conservan íntegras a propósito: son respuestas con candado verbatim y
 * recortarlas sería reescribir doctrina. Si se quiere partirlas en varios
 * mensajes, decidirlo explícitamente — no hacerlo por goteo.
 */
export function getRespuestaBoton(opcionId: string): string | null {
  // Las TRES tienen respuesta canónica con candado verbatim. La del dinero se
  // sumó el 7 ago 2026: antes estaba hardcodeada aquí y era inalcanzable
  // escribiendo — solo salía tocando un botón que aparece una vez.
  const canonica: Record<string, string> = {
    apertura_sistema: '¿Y esto cómo funciona, exactamente?',
    apertura_dinero:  '¿de dónde sale el dinero?',
    apertura_rol:     '¿Cómo lo haría yo? ¿Qué hago en el día a día?',
  };

  const chip = canonica[opcionId];
  if (!chip) return null;

  const maestra = getRespuestaMaestra(chip);
  return maestra ? aFormatoWhatsApp(maestra) : null;
}

/**
 * Nombres de pila frecuentes en Colombia y el mundo hispano.
 *
 * Es una LISTA BLANCA a propósito, no un detector de negocios. Un detector se
 * equivoca hacia el lado caro ("Hola, Barbería"); una lista blanca se equivoca
 * hacia el barato (no saluda por nombre a alguien con un nombre poco común, que
 * es exactamente lo que hacíamos con todos hasta ahora).
 *
 * Se compara sin tildes y en minúscula, así que basta una forma por nombre.
 */
const NOMBRES_MASCULINOS = new Set([
  'juan','carlos','jose','luis','jorge','andres','diego','julian','camilo','santiago',
  'sebastian','david','daniel','miguel','fernando','ricardo','oscar','alvaro','javier','alejandro',
  'felipe','mauricio','german','hernan','ivan','jhon','john','wilson','edison','nelson',
  'fabian','cristian','christian','brayan','brahyam','yeison','jefferson','duvan','edwin','anderson',
  'alex','alexander','gustavo','hugo','ruben','raul','rafael','ramiro','pedro','pablo',
  'manuel','marco','mario','martin','nestor','orlando','omar','rodrigo','sergio','victor',
  'wilmar','yesid','arnulfo','efrain','elkin','freddy','gabriel','gerardo','gilberto','gonzalo',
  'guillermo','hector','henry','jaime','jairo','jesus','joaquin','leonardo','libardo','marlon',
  'nicolas','oswaldo','rigoberto','samuel','tomas','uriel','esteban','emilio','ernesto','eduardo',
  'enrique','antonio','alberto','armando','arturo','benjamin','bernardo','cesar','ceferino','cristobal',
  'damian','dario','edgar','eliecer','emmanuel','ferney','francisco','geovanny','giovanny','harold',
  'ignacio','isaac','israel','jarrison','jhonatan','jonathan','julio','kevin','lorenzo','lucas',
  'matias','mateo','maximiliano','norberto','octavio','pastor','ramon','reinaldo','roberto','rodolfo',
  'rolando','salvador','saul','simon','teodoro','vicente','wilfredo','william','yohan',
]);

const NOMBRES_FEMENINOS = new Set([
  'maria','ana','luz','martha','marta','sandra','diana','claudia','paola','carolina',
  'catalina','natalia','andrea','adriana','alejandra','angela','beatriz','blanca','carmen','cecilia',
  'clara','consuelo','daniela','dora','elena','elizabeth','erika','esperanza','fabiola','flor',
  'gloria','gladys','graciela','hilda','ingrid','irma','isabel','jenny','jessica','johana',
  'johanna','juliana','karen','karina','laura','leidy','liliana','lina','lorena','lucia',
  'luisa','magda','marcela','margarita','mariana','maribel','marisol','mercedes','michelle','milena',
  'monica','myriam','miriam','nancy','nidia','nubia','olga','patricia','paula','pilar',
  'rocio','rosa','rubiela','ruth','sara','silvia','sofia','sonia','stella','tatiana',
  'teresa','valentina','vanessa','veronica','victoria','viviana','yolanda','yuliana','zulma','belcy',
  'maryi','sidney','amparo','aura','cielo','edilma','eugenia','fanny','gina','ines',
  'janeth','leonor','ligia','lucero','luzmila','melissa','nataly','nelly','norma','oliva',
  'omaira','rosalba','sirley','sol','yamile','yaneth','yenny',
]);

const NOMBRES_DE_PILA = new Set([...NOMBRES_MASCULINOS, ...NOMBRES_FEMENINOS]);

/** Palabras que delatan un nombre comercial aunque empiece con un nombre de pila. */
const RE_MARCA = /\b(sas|s\.a\.s|ltda|cia|sa|inc|corp|store|shop|boutique|barberia|barbería|salon|salón|spa|restaurante|panaderia|panadería|distribuidora|comercializadora|inversiones|servicios|soluciones|grupo|tienda|mercado|farmacia|drogueria|droguería|taller|motos|autos|viajes|seguros|inmobiliaria|constructora|transportes|logistica|logística|academia|instituto|gimnasio|gym|agencia|consultorio|clinica|clínica|veterinaria|ferreteria|ferretería|papeleria|papelería|variedades|creaciones|publicidad|marketing|oficial)\b/i;

/**
 * El sexo del nombre, para que la concordancia sea correcta al saludar a quien
 * vuelve (Director, 31 ago 2026). Sale de `NOMBRES_DE_PILA`, que ya está
 * separada en masculinos y femeninos: no se adivina por la terminación.
 *
 * ⚠️ Devuelve `null` cuando el nombre no está en la lista, y el copy tiene que
 * traer una forma NEUTRA para ese caso. Equivocar el trato es peor que omitirlo.
 */
export function sexoDelNombre(nombre?: string): 'm' | 'f' | null {
  if (!nombre) return null;
  const limpio = nombre.replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}\u{200D}]/gu, '').trim();
  const primera = sinTildes(limpio.split(/\s+/)[0].toLowerCase());
  if (NOMBRES_MASCULINOS.has(primera)) return 'm';
  if (NOMBRES_FEMENINOS.has(primera)) return 'f';
  return null;
}

function sinTildes(s: string): string {
  return sinDiacriticos(s);
}

/**
 * Nombre para saludar, o `null` si no hay certeza de que sea una persona.
 *
 * Por qué es tan conservador (probado en campo, 4 ago 2026): el nombre de perfil
 * de WhatsApp es la MARCA cuando la cuenta es Business — un saludo salió "Hola,
 * Crea." porque el perfil era "Crea Tu Activo". Y los nichos del proyecto son
 * justo quienes más usan WhatsApp Business: empresarios e informales.
 *
 * Manda la asimetría: acertar suma una calidez pequeña; fallar produce un
 * tropiezo que grita "esto es un robot", la señal que destruye la confianza en
 * los primeros segundos. Ante la duda, no se saluda por nombre — nunca al revés.
 *
 * Devuelve solo el PRIMER nombre. En trato directo "Hola, Juan" es lo que diría
 * una persona; "Hola, Juan Pérez" es lo que diría un banco. (Distinto del socio,
 * a quien se nombra en tercera persona y ahí sí piden dos palabras.)
 */
function nombreUtil(nombre?: string): string | null {
  if (!nombre) return null;

  // El emoji se LIMPIA, no descarta: «Milena❤️» es una persona que decoró su
  // perfil, y descartarla la dejaba sin nombre y sin trato (31 ago 2026).
  const limpio = nombre.replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}\u{200D}]/gu, '').trim();
  if (!limpio || limpio.toLowerCase() === 'constructor') return null;

  // Dígitos, arrobas o urls → nombre comercial o alias, no una persona.
  if (/[\d@/_|+·•]/.test(limpio)) return null;
  if (RE_MARCA.test(limpio)) return null;

  const partes = limpio.split(/\s+/).filter(Boolean);
  // Más de cuatro palabras deja de parecer un nombre y empieza a parecer un letrero.
  if (partes.length > 4) return null;

  const primera = sinTildes(partes[0].toLowerCase());
  if (!NOMBRES_DE_PILA.has(primera)) return null;

  // Se devuelve con la grafía original (tildes incluidas), capitalizada.
  const original = partes[0];
  return original.charAt(0).toUpperCase() + original.slice(1).toLowerCase();
}

/**
 * Nombre del socio en su forma social, no legal.
 *
 * En la base los socios están con nombre completo de cédula — "Nidia Marleny
 * Cabrejo Moncada", "Adriana Patricia Flores Salcedo". Presentarlo entero
 * ("la inteligencia artificial que asiste a Nidia Marleny Cabrejo Moncada")
 * suena a escritura pública y trabaja contra la calidez que sostiene toda la
 * apertura.
 *
 * Se toman las dos primeras palabras. Es la regla robusta para Colombia: cae
 * bien tanto en nombre + apellido ("Luis Cabrejo") como en nombre compuesto
 * ("Carlos Alberto", "Nidia Marleny"), que es como esas personas se presentan.
 * Intentar adivinar dónde empieza el apellido exige un diccionario de nombres y
 * se equivoca justo en los casos ambiguos.
 */
function nombreSocioCorto(nombre?: string): string | undefined {
  if (!nombre) return undefined;
  const partes = nombre.trim().split(/\s+/).filter(Boolean);
  if (partes.length === 0) return undefined;
  return nombrePropio(partes.slice(0, 2).join(' '));
}

/**
 * Quién habla: Queswa, la inteligencia artificial del socio (o de la marca, si
 * no hay socio). Una sola línea para todas las aperturas.
 *
 * ⛔ SIN «Atiendo a cientos de personas, las 24 horas» (Director, 9 oct 2026).
 * Entró el 6 sep como prueba social para un estigma de popularidad, pero la
 * investigación dice que lo que mueve es ver gente normal con resultados, no la
 * capacidad del asistente; en WhatsApp eran unas cincuenta personas, y el video
 * «Cómo funciona» ya dice «Yo atiendo, las 24 horas» un toque después.
 */
function identidadDeQueswa(socio: string | undefined, sufijo = ''): string {
  return socio
    ? `Soy Queswa, la inteligencia artificial que asiste a ${socio}${sufijo}.`
    : `Soy Queswa, la inteligencia artificial de CreaTuActivo${sufijo}.`;
}

/**
 * Cuerpo del mensaje de apertura.
 *
 * @param nombreSocio      Nombre del arquitecto que refirió; sin él se cae a la
 *                         marca, porque prometer un referidor que no existe es
 *                         peor que no nombrarlo.
 * @param nombreProspecto  Nombre de perfil de WhatsApp. Se usa SOLO si supera el
 *                         filtro de `nombreUtil()`; ante la duda se omite.
 */
/**
 * Recibimiento de quien VUELVE. Es corto a propósito: ya recibió la explicación
 * larga, y repetírsela le dice que no lo reconocimos.
 *
 * Nació el 31 ago 2026: la apertura solo dispara para prospectos nuevos, así que
 * quien volvía y escribía «hola» caía al motor, y el modelo improvisaba un
 * saludo — inventó «Luis ya me comentó que podía escribirme», que es falso y que
 * habíamos retirado justamente por eso, y adivinó el género con un «Bienvenida».
 *
 * Lleva el nombre cuando lo hay, y la concordancia SOLO cuando el nombre la
 * determina (`sexoDelNombre`). Si no, la forma neutra: equivocar el trato es
 * peor que omitirlo.
 */
/**
 * ¿El mensaje es SOLO un saludo? «Hola», «buenas tardes», «hola queswa», «hola
 * de nuevo». No hay nada que responder: lo que toca es abrir, o recibir si ya
 * nos había escrito. Un saludo seguido de cualquier otra cosa NO cuenta — lo
 * que sigue manda.
 *
 * Es el discriminador del recibimiento de quien vuelve, y tiene que ser
 * POSITIVO: el 31 ago 2026 ese nodo se abría con «no es socio, no trae
 * volición, no trae pregunta», y así cualquier respuesta corta de una
 * conversación viva —un «sí» a «¿Quiere ver cómo se gana?», una cédula, una
 * ciudad en mitad de la radicación— recibía «Qué bueno que vuelva» y los tres
 * botones.
 */
export function esSoloSaludo(texto: string): boolean {
  return /^(hola|buenas|buenos d[ií]as|buenas tardes|buenas noches|hey|qu[eé] tal|saludos|buen d[ií]a)(\s*[,.!¡]*\s*(queswa|de nuevo|otra vez|buenas|buen d[ií]a|buenos d[ií]as|buenas tardes|buenas noches|qu[eé] tal))*[\s.,!¡]*$/i
    .test(texto.trim());
}

export function aperturaRetorno(nombreProspecto?: string): string {
  const nombre = nombreUtil(nombreProspecto);
  const sexo = sexoDelNombre(nombre ?? undefined);
  const saludo = sexo === 'f' ? `Qué bueno tenerla de vuelta, ${nombre}.`
    : sexo === 'm' ? `Qué bueno tenerlo de vuelta, ${nombre}.`
    : nombre ? `Qué bueno que vuelva, ${nombre}.`
    : 'Qué bueno que vuelva.';
  return [saludo, '', 'Seguimos donde quiera. ¿Por dónde retomamos?'].join('\n');
}

// ─── La apertura de PRODUCTOS (9 sep 2026) ───────────────────────────────────
//
// Quien toca el orbe en /productos llega con «Hola Queswa, vengo del enlace de
// {ref}. Quiero preguntar por los productos.» (orbe-config.ts), y hasta el 9 sep
// recibía la apertura del sistema de distribución con sus tres botones —Liliana
// y Patricia, las dos por el ref de ganocafe-online—. Patricia además traía una
// pregunta completa detrás de la frase, y fue ignorada. Decisión del Director:
// la página de productos abre como asesora; quien ya venía conversando del
// negocio conserva su hilo y pasa a los productos. Copy aprobado el 9 sep.

export const RE_VIENE_DE_PRODUCTOS = /quiero preguntar por los productos/i;

export function vieneDeProductos(texto: string): boolean {
  return RE_VIENE_DE_PRODUCTOS.test(texto || '');
}

/** Lo que la persona escribió DESPUÉS de la frase del orbe, si algo. Patricia: la limpieza del organismo. */
export function preguntaTrasOrbeProductos(texto: string): string {
  const m = RE_VIENE_DE_PRODUCTOS.exec(texto || '');
  if (!m) return '';
  return (texto || '').slice(m.index + m[0].length).replace(/^[\s.,;:!¡]+/, '').trim();
}

/**
 * ¿La persona del catálogo pregunta por el negocio? Apaga el modo asesora del
 * chat web de /productos (28 oct 2026), como `RE_HABLA_DE_NEGOCIO` lo apaga en el
 * webhook. Es la misma lista, más una excepción: «registro sanitario» es una
 * pregunta del producto, y el saludo del catálogo lo nombra.
 *
 * 6 nov 2026: un «cómo funciona» suelto ya no cuenta —en el catálogo suele ser
 * por un producto («¿cómo funciona la máquina?»)—; cuenta el botón del negocio
 * («…funciona, exactamente?»). Y «plata» o «dinero» solos tampoco: «¿cuánta
 * plata vale?» es una pregunta de precio.
 */
const RE_HABLA_DE_NEGOCIO_CATALOGO =
  /negocio|ganar|\bgana(n|s)?\b|ganancia|comisi[oó]n|paquete|invertir|inversi[oó]n|sistema de distribuci[oó]n|niveles|\bplan\b|funciona,? exactamente|(hacer|generar|producir|entra|entrar|sale)\s+(el\s+|la\s+)?(dinero|plata)|(dinero|plata)\s+extra|ingreso|socio|vincul|afili|registr|c[oó]mo (empiezo|inicio|arranco)|distribuidor/i;

export function hablaDeNegocio(texto: string): boolean {
  return RE_HABLA_DE_NEGOCIO_CATALOGO.test((texto || '').replace(/registros? sanitarios?|registro invima/gi, ''));
}

export const APERTURA_PRODUCTOS_OPCIONES: WAButton[] = [
  { id: 'productos_portafolio', title: 'Ver el portafolio' },
  { id: 'productos_precios',    title: 'Lista de precios' },
];

export function construirAperturaProductos(nombreSocio?: string, nombreProspecto?: string): string {
  const nombre = nombreUtil(nombreProspecto);
  const saludo = nombre ? `Hola, ${nombre}.` : 'Hola.';
  const socio = nombreSocioCorto(nombreSocio);
  const identidad = identidadDeQueswa(socio);
  return [
    `${saludo} Un gusto saludarle.`,
    '',
    identidad,
    '',
    'Aquí puede preguntar lo que quiera de los productos: qué lleva cada uno, cómo se prepara, en qué presentación viene y cuánto cuesta. La línea es de Gano Excel, con extracto propio de Ganoderma y registro sanitario en cada producto.',
    '',
    '¿Le muestro el portafolio completo?',
  ].join('\n');
}

/** Quien ya venía conversando y toca el enlace del catálogo: el hilo sigue, el tema cambia. */
export function aperturaRetornoProductos(nombreProspecto?: string): string {
  const nombre = nombreUtil(nombreProspecto);
  return `Qué bueno que vuelva${nombre ? `, ${nombre}` : ''}. Aquí sigo con su conversación, y ahora vamos con los productos. ¿Le muestro el portafolio completo?`;
}

// ─── Quien YA VIO el video «Cómo funciona» (28 sep 2026) ────────────────────
//
// El reel compartible de «Cómo funciona» (Centro de Expansión del Dashboard)
// lleva en su texto el enlace `/{slug}/como-funciona`, que abre WhatsApp con
// «Hola Queswa, vengo del enlace de {slug}. Ya vi el video de cómo funciona.»
// (src/app/[slug]/[destino]/page.tsx). Director: el enlace tiene que entregarle
// a Queswa el contexto de que la persona ya vio el video. Mismo patrón que la
// frase de /productos, arriba.
// • Dos botones y no tres: eran las tres preguntas reales del prospecto, y el
//   video ya contestó la primera.
// • «La misma del video» une lo que vio con lo que está viviendo, y el cierre
//   retoma la promesa del video («Queswa le muestra, en vivo, cómo aplicaría
//   para usted»).
// • Sin el credo ni las viñetas de la apertura estándar: llega tibia, después de
//   60 s de explicación, y repetirle el marco la haría esperar. (La prueba
//   social de la identidad salió el 9 oct 2026: ver `identidadDeQueswa`.)
// Copy aprobado por el Director el 28 sep 2026.

export const RE_VIENE_DEL_VIDEO_COMO_FUNCIONA = /(?<![a-záéíóúñ])vi\s+(el\s+)?v[ií]deo\s+(de\s+)?c[oó]mo\s+funciona/i;

export function vieneDelVideoComoFunciona(texto: string): boolean {
  return RE_VIENE_DEL_VIDEO_COMO_FUNCIONA.test(texto || '') && !niegaHaberVistoVideo(texto);
}

export const APERTURA_TRAS_VIDEO_OPCIONES: WAButton[] = APERTURA_OPCIONES.filter((o) => o.id !== 'apertura_sistema');

export function construirAperturaTrasVideo(nombreSocio?: string, nombreProspecto?: string): string {
  const nombre = nombreUtil(nombreProspecto);
  const saludo = nombre ? `Hola, ${nombre}.` : 'Hola.';
  const socio = nombreSocioCorto(nombreSocio);
  const identidad = identidadDeQueswa(socio, ', la misma del video');
  return [
    `${saludo} Un gusto saludarle.`,
    '',
    identidad,
    '',
    'Como ya vio cómo funciona, arrancamos desde ahí. Pregunte lo que quiera, sin ningún afán. Para ver cómo aplicaría en su caso, ¿por dónde seguimos?',
  ].join('\n');
}

/** Quien ya había conversado y vuelve por el enlace del video. */
export function aperturaRetornoTrasVideo(nombreProspecto?: string): string {
  const nombre = nombreUtil(nombreProspecto);
  return `Qué bueno que vuelva${nombre ? `, ${nombre}` : ''}. Como ya vio el video de cómo funciona, seguimos desde ahí. ¿Por dónde retomamos?`;
}

/**
 * Lo que se guarda como ya mostrado cuando la persona llega habiendo visto el
 * video: lo mismo que guarda el botón «Cómo funciona» al mandarlo (webhook,
 * VIDEOS_APERTURA). La bitácora reconoce el tema por la firma de WHY_02, así
 * que el modelo no se lo vuelve a explicar y su siguiente oferta avanza.
 */
export function notaVideoComoFuncionaVisto(): string {
  const why02 = getRespuestaBoton('apertura_sistema') ?? '';
  const loQueDice = why02.split('\n').filter((l) => !l.trim().endsWith('?')).join('\n').trim();
  return `[La persona llegó por el enlace del reel: antes de escribir vio el video «Cómo funciona», 71 s. Lo que dice la voz:]\n\n${loQueDice}`;
}

// ─── Llega desde la Home con la pregunta del botón (1 oct 2026) ─────────────
//
// El hero de la Home trae el video «Cómo funciona», y su botón es «Pregúntele a
// Queswa cómo entra el dinero» (Director, 1 oct 2026). El texto precargado lleva la
// pregunta y, si la persona llegó al 80 % del video, también «Ya vi el video de
// cómo funciona.» (orbe-config.ts, textoAperturaWhatsApp). Queswa saluda corto,
// responde la pregunta con el video del dinero —el mismo del botón— y ofrece los
// botones que falten: sin «Cómo funciona» si ya lo vio. Copy aprobado por el
// Director el 1 oct 2026. Checklist: docs/handoff/queswa/PENDIENTE_HOME_VIDEO_QUESWA_OCT2026.md
export const RE_PREGUNTA_DINERO_PRECARGADA = /¿\s*c[oó]mo\s+entra\s+el\s+dinero\s*\?/i;
/** «Vengo de creatuactivo.com»: quien llega desde la web sin enlace de socio. */
export const RE_VENGO_DE_CREATUACTIVO = /vengo\s+de\s+creatuactivo\.com/i;

/** Los botones que faltan después de responder el dinero. */
export function opcionesTrasPreguntaDinero(vioComoFunciona: boolean): WAButton[] {
  return APERTURA_OPCIONES.filter((o) => o.id !== 'apertura_dinero' && !(vioComoFunciona && o.id === 'apertura_sistema'));
}

export function construirAperturaPreguntaDinero(nombreSocio?: string, nombreProspecto?: string, vioComoFunciona = false): string {
  const nombre = nombreUtil(nombreProspecto);
  const saludo = nombre ? `Hola, ${nombre}.` : 'Hola.';
  const socio = nombreSocioCorto(nombreSocio);
  const delVideo = vioComoFunciona ? ', la misma del video' : '';
  const identidad = identidadDeQueswa(socio, delVideo);
  const cierre = vioComoFunciona ? 'Como ya vio cómo funciona, vamos con su pregunta.' : 'Vamos con su pregunta.';
  return [`${saludo} Un gusto saludarle.`, '', identidad, '', cierre].join('\n');
}

/** Quien ya había conversado y vuelve por el botón de la Home. */
export function aperturaRetornoPreguntaDinero(nombreProspecto?: string, vioComoFunciona = false): string {
  const nombre = nombreUtil(nombreProspecto);
  const cierre = vioComoFunciona ? 'Como ya vio el video de cómo funciona, vamos con su pregunta.' : 'Vamos con su pregunta.';
  return `Qué bueno que vuelva${nombre ? `, ${nombre}` : ''}. ${cierre}`;
}

// ─── Quien YA VIO el video «Los 12 Niveles» (28 sep 2026) ───────────────────
//
// Mismo patrón que «Cómo funciona», arriba: el reel de los 12 Niveles lleva el
// enlace `/{slug}/estrategia`, que abre WhatsApp con «Hola Queswa, vengo del
// enlace de {slug}. Ya vi el video de los 12 niveles.». Antes ese enlace abría
// el simulador en la web; ahora el simulador se lo muestra Queswa aquí.
// • UNA sola oferta y sin botones: el simulador, que es lo que prometía el texto
//   del reel y la misma pregunta con que Queswa acompaña este video en el chat
//   (pie de NIVELES_01). El «sí» lo atiende el nodo 2.4 del conductor, que abre
//   la tarjeta en la pantalla de los niveles porque el turno nombra «12 Niveles».
// • Sin «la misma del video»: en este video Queswa no aparece.
// Copy aprobado por el Director el 28 sep 2026.

export const RE_VIENE_DEL_VIDEO_DOCE_NIVELES = /(?<![a-záéíóúñ])vi\s+(el\s+)?v[ií]deo\s+(de\s+)?(los\s+)?(12|doce)\s+niveles/i;

export function vieneDelVideoDoceNiveles(texto: string): boolean {
  return RE_VIENE_DEL_VIDEO_DOCE_NIVELES.test(texto || '') && !niegaHaberVistoVideo(texto);
}

export const OFERTA_SIMULADOR_NIVELES = '¿Quiere verlo en el simulador, con la cifra de cada nivel?';

/**
 * Al SOCIO no se le ofrece el simulador del canal (2 oct 2026): la tarjeta está
 * cerrada para él desde el 12 sep, así que la oferta que trae NIVELES_01 era
 * prometer en un turno y negar en el siguiente —Miguel Barahona, 1 oct—. Su cifra
 * se la calcula Queswa en el Centro de Mando, con su tarifa del back office (desde
 * el 19 oct 2026 «Semana en Gano» ya no trae simulador y el texto dejó de nombrarla),
 * y el «sí» lo atiende el nodo 2.22 del webhook por el cierre «¿Le mando el
 * acceso?». Se cambia en el material que ve el modelo (motor) y, de red, en la
 * respuesta (webhook). Copy aprobado por el Director el 2 oct 2026.
 */
export const CIERRE_SOCIO_PROYECCION =
  'En su Centro de Mando se lo calculo con la tarifa de cada paquete y con sus datos de Gano. ¿Le mando el acceso?';

/**
 * El socio que pide la estrategia recibe el VIDEO (Director, 2 oct 2026: «me acaba
 * de dar la estrategia pero sería mejor que me diera el video»). Es el mismo que ve
 * el prospecto, y se le dice, porque es el que él va a compartir. El pie no ofrece
 * el simulador —cerrado para el socio—: ofrece estudiarlo, y el «sí» lo atiende el
 * nodo 2.223 del webhook (`detalleNivelesSocio`). Copy aprobado el 2 oct 2026.
 */
export const ENTRADA_VIDEO_NIVELES_SOCIO =
  'Con gusto. Esta es la estrategia; es el mismo video que yo le muestro a quien llega por su enlace:';
export const CIERRE_VIDEO_NIVELES_SOCIO = '¿Se la explico en detalle, nivel por nivel?';
/** El pie que estuvo unas horas del 2 oct: la tabla ya no va a la tarifa del paquete, que vence. Su «sí» sigue valiendo. */
export const CIERRES_VIDEO_NIVELES_SOCIO_ANTERIORES = ['¿Se la explico en detalle, nivel por nivel y con la tarifa de su paquete?'];

export function sinSimuladorParaSocio(texto: string): string {
  return (texto || '').split(OFERTA_SIMULADOR_NIVELES).join(CIERRE_SOCIO_PROYECCION);
}

/** La pregunta tras el video de Los 12 Niveles: el simulador, salvo en Estados Unidos, donde el
 *  Flow calcula con cuatro cajas y se ofrece la tabla de allá (doce-niveles-usa.ts, 27 nov 2026). */
export function ofertaTrasVideoNiveles(pais?: string): string {
  return pais === 'US' ? CIERRE_NIVELES_01_US : OFERTA_SIMULADOR_NIVELES;
}

export function construirAperturaTrasVideoNiveles(nombreSocio?: string, nombreProspecto?: string, pais?: string): string {
  const nombre = nombreUtil(nombreProspecto);
  const saludo = nombre ? `Hola, ${nombre}.` : 'Hola.';
  const socio = nombreSocioCorto(nombreSocio);
  const identidad = identidadDeQueswa(socio);
  return [
    `${saludo} Un gusto saludarle.`,
    '',
    identidad,
    '',
    'Como ya vio la estrategia de los 12 Niveles, arrancamos desde ahí. Pregunte lo que quiera, sin ningún afán.',
    '',
    ofertaTrasVideoNiveles(pais),
  ].join('\n');
}

/** Quien ya había conversado y vuelve por el enlace del video. */
export function aperturaRetornoTrasVideoNiveles(nombreProspecto?: string, pais?: string): string {
  const nombre = nombreUtil(nombreProspecto);
  return `Qué bueno que vuelva${nombre ? `, ${nombre}` : ''}. Como ya vio el video de los 12 Niveles, seguimos desde ahí. ${ofertaTrasVideoNiveles(pais)}`;
}

/**
 * Lo que dice la voz del video «Los 12 Niveles» publicado (v4 del 29 nov 2026, Director: «la forma más pequeña de
 * iniciar», «En el ejemplo del plan… con cuatro cajas al mes cada uno…», sin «la base, no el techo»; fuente:
 * `scripts/dankoe-video/captions/work/doce-niveles/v4/stamps.json`). Antes, la v2 del 6 oct 2026: el
 * del chat, Blob doce-niveles-v2.mp4, y el compartible del Centro de Expansión), con
 * cifras en vez de palabras. ⚠️ La fuente es
 * `scripts/dankoe-video/captions/work/doce-niveles/stamps_v2_a.json` (lo que de verdad
 * se oye), NO `guion-vo.txt` ni NIVELES_01: en la v2 la voz dice «los clientes de
 * ellos» y cierra la cifra con «el mismo 10% que empezó a cobrar con el Kit», y el
 * candado del arsenal se quedó con su texto (Director). Es texto FIJO a propósito
 * —describe un video que no cambia—, y lleva la firma del tema `estrategia` de la
 * bitácora («Los 12 Niveles es nuestra estrategia»).
 */
export function notaVideoDoceNivelesVisto(): string {
  return [
    '[La persona llegó por el enlace del reel: antes de escribir vio el video «Los 12 Niveles», 1 min. Lo que dice la voz:]',
    '',
    'La primera duda que suele surgir es si le toca conseguir cientos de clientes usted solo. No. Su sistema factura con lo que compran sus clientes, sus distribuidores y los clientes de ellos. Y de todo eso, a usted le queda un porcentaje.',
    '',
    'Los 12 Niveles es nuestra estrategia para construirlo paso a paso. La lógica es la duplicación 2×2: usted conecta mínimo dos distribuidores, ellos conectan a otros dos, y así se multiplica el sistema.',
    '',
    'La forma más pequeña de iniciar es el Kit de Inicio: usted recibe cuatro cajas de producto, abre su código y empieza a cobrar el 10% del volumen comisionable de su sistema.',
    '',
    'En el ejemplo del plan, al nivel 12 su sistema llega a 8.190 distribuidores, con cuatro cajas al mes cada uno, y la regalía mensual supera los 103 millones de pesos: el mismo 10% que empezó a cobrar con el Kit.',
  ].join('\n');
}

// ─── Quien YA VIO «Cómo entra el dinero» o «Qué debo hacer yo» (28 sep 2026) ─
//
// Mismo patrón que «Cómo funciona»: el reel compartible lleva `/{slug}/como-entra-
// el-dinero` o `/{slug}/que-debo-hacer-yo`, que abren WhatsApp con «Hola Queswa,
// vengo del enlace de {slug}. Ya vi el video de …». La apertura reconoce el video,
// no ofrece el botón que lo repetiría, y la fila guarda lo que dice la voz para
// que la bitácora dé el tema por mostrado.
// • «la misma del video» solo en «Qué debo hacer yo», donde la voz es la de
//   Queswa («entre las dos estoy yo»); en el del dinero Queswa no aparece, como
//   en «Los 12 Niveles».
// Copy aprobado por el Director el 28 sep 2026.

export type VideoDeReel = 'apertura_dinero' | 'apertura_rol';

const REELS_VISTOS: Record<VideoDeReel, { re: RegExp; loQueVio: string; titulo: string; seg: number; mismaDelVideo: boolean }> = {
  apertura_dinero: {
    re: /(?<![a-záéíóúñ])vi\s+(el\s+)?v[ií]deo\s+(de\s+)?c[oó]mo\s+entra\s+el\s+dinero/i,
    loQueVio: 'cómo entra el dinero', titulo: 'Cómo entra el dinero', seg: 50, mismaDelVideo: false,
  },
  apertura_rol: {
    re: /(?<![a-záéíóúñ])vi\s+(el\s+)?v[ií]deo\s+(de\s+)?qu[eé]\s+debo\s+hacer(\s+yo)?/i,
    loQueVio: 'qué haría usted en el día a día', titulo: 'Qué debo hacer yo', seg: 42, mismaDelVideo: true,
  },
};

/** El reel nuevo que la persona dice haber visto, por la frase del enlace. */
export function videoDeReelVisto(texto: string): VideoDeReel | null {
  if (niegaHaberVistoVideo(texto)) return null;
  for (const k of Object.keys(REELS_VISTOS) as VideoDeReel[]) if (REELS_VISTOS[k].re.test(texto || '')) return k;
  return null;
}

/** Los botones de la apertura, sin el del video que ya vio. */
export function opcionesTrasReel(video: VideoDeReel): WAButton[] {
  return APERTURA_OPCIONES.filter((o) => o.id !== video);
}

export function construirAperturaTrasReel(video: VideoDeReel, nombreSocio?: string, nombreProspecto?: string): string {
  const r = REELS_VISTOS[video];
  const nombre = nombreUtil(nombreProspecto);
  const saludo = nombre ? `Hola, ${nombre}.` : 'Hola.';
  const socio = nombreSocioCorto(nombreSocio);
  const misma = r.mismaDelVideo ? ', la misma del video' : '';
  const identidad = identidadDeQueswa(socio, misma);
  return [
    `${saludo} Un gusto saludarle.`,
    '',
    identidad,
    '',
    `Como ya vio ${r.loQueVio}, arrancamos desde ahí. Pregunte lo que quiera, sin ningún afán. ¿Por dónde seguimos?`,
  ].join('\n');
}

/** Quien ya había conversado y vuelve por el enlace del reel. */
export function aperturaRetornoTrasReel(video: VideoDeReel, nombreProspecto?: string): string {
  const nombre = nombreUtil(nombreProspecto);
  return `Qué bueno que vuelva${nombre ? `, ${nombre}` : ''}. Como ya vio el video de ${REELS_VISTOS[video].loQueVio}, seguimos desde ahí. ¿Por dónde retomamos?`;
}

/** Lo que se guarda como ya mostrado: lo mismo que guarda el botón al mandar el video. */
export function notaVideoReelVisto(video: VideoDeReel): string {
  const r = REELS_VISTOS[video];
  const texto = getRespuestaBoton(video) ?? '';
  const loQueDice = texto.split('\n').filter((l) => !l.trim().endsWith('?')).join('\n').trim();
  return `[La persona llegó por el enlace del reel: antes de escribir vio el video «${r.titulo}», ${r.seg} s. Lo que dice la voz:]\n\n${loQueDice}`;
}

// ─── «No he visto el video» (28 sep 2026, Director) ─────────────────────────
//
// El texto del reel termina en «Si quiere ver esta tecnología atendiendo en
// vivo, toque aquí», y mucha gente toca SIN ver el video. Le llega el mensaje
// pre-llenado «…Ya vi el video de…» y hace una de dos: lo corrige antes de
// mandarlo («no vi el video de cómo funciona»), o lo manda y después aclara
// («no lo he visto», «¿cuál video?»). Sin esto, las dos le salían mal: la
// primera contaba como vista (el detector leía «vi el video de…» dentro de «no
// vi el video de…»), y en la segunda la bitácora ya daba el tema por mostrado,
// así que ni la apertura ni el pedido con palabras propias le mandaban el video.
// • En el primer mensaje, una negación anula el «ya lo vi»: apertura normal.
// • Después de llegar por un reel, la negación trae ESE video (webhook 1.95),
//   con la misma entrada y el mismo pie que el botón. Sin copy nuevo.

// Tolerantes al pulgar (prueba-typos): «vísto», «viso», «vsito»; «vido», «vdieo», «viddeo».
const VISTO = 'v[ií]?s{1,2}[ií]?t?o';
const VIDEO = 'v[ií]?d{1,2}[ií]?e?o';
const NEG = '(?<![a-záéíóúñ])(no|nunca|todav[ií]a\\s+no|a[uú]n\\s+no|tampoco)';
// «no he visto el video», «no vi ningún video», «no me cargó el video», «no pude ver el video»
const RE_NIEGA_VIDEO = new RegExp(NEG + '[\\s,]+[^.?!]{0,22}?(vi|' + VISTO + '|veo|ver|verlo|sali[oó]|carg[oó]|carga|abr[ií]|abre|abri[oó]|reproduc[a-z]*|alcanc[eé])(?![a-záéíóúñ])[^.?!]{0,25}?' + VIDEO, 'i');
// «no lo he visto», «aún no lo veo», «no lo vi», «no he visto nada» (mensaje corto, sin nombrar otra cosa)
const RE_NIEGA_CORTO = new RegExp('^[\\s¿¡]*' + NEG + '([\\s,]+no)?[\\s,]+(lo\\s+|la\\s+)?(he\\s+)?(vi|' + VISTO + '|veo|alcanc[eé]\\s+a\\s+verlo|pude\\s+verlo|he\\s+podido\\s+verlo)(\\s+nada|\\s+todav[ií]a|\\s+a[uú]n)?[\\s.!,]*(la\\s+verdad|todav[ií]a|a[uú]n)?[\\s.!]*$', 'i');
// «¿cuál video?», «¿qué video?», «no sé de qué video me habla»
const RE_CUAL_VIDEO = new RegExp('(?<![a-záéíóúñ])(cu[aá]l|qu[eé])\\s+' + VIDEO + '(?![a-záéíóúñ])', 'i');

export function niegaHaberVistoVideo(texto: string): boolean {
  const t = texto || '';
  return RE_NIEGA_VIDEO.test(t) || RE_NIEGA_CORTO.test(t) || RE_CUAL_VIDEO.test(t);
}

export type ReelDeLlegada = 'apertura_sistema' | 'apertura_dinero' | 'apertura_rol' | 'doce_niveles';
const REEL_POR_TITULO: Record<string, ReelDeLlegada> = {
  'Cómo funciona': 'apertura_sistema', 'Cómo entra el dinero': 'apertura_dinero',
  'Qué debo hacer yo': 'apertura_rol', 'Los 12 Niveles': 'doce_niveles',
};

/**
 * El reel por el que la persona llegó y cuyo video NUNCA se le mandó en el chat:
 * la última nota «…vio el video «X»…» sin un «[Video «X»» después. Recibe los
 * textos del bot en orden cronológico.
 */
export function reelSinVer(textosDelBot: readonly string[]): ReelDeLlegada | null {
  let titulo: string | null = null;
  let desde = -1;
  textosDelBot.forEach((t, i) => {
    const m = (t || '').match(/\[La persona llegó por el enlace del reel: antes de escribir vio el video «([^»]+)»/);
    if (m) { titulo = m[1]; desde = i; }
  });
  if (!titulo) return null;
  const t = titulo as string;
  if (textosDelBot.slice(desde + 1).some((x) => (x || '').includes(`[Video «${t}»`))) return null;
  return REEL_POR_TITULO[t] ?? null;
}

/** Lo que dice la voz del video «Los 12 Niveles», sin el encabezado de la nota. */
export function vozVideoDoceNiveles(): string {
  return notaVideoDoceNivelesVisto().split('\n').slice(2).join('\n').trim();
}

export function construirApertura(nombreSocio?: string, nombreProspecto?: string): string {
  const nombre = nombreUtil(nombreProspecto);
  const saludo = nombre ? `Hola, ${nombre}.` : 'Hola.';

  // Se retiró "Me pidió que lo recibiera": además de sonar a relleno, ese "lo"
  // se refiere al PROSPECTO —no al socio— así que trataba en masculino a las
  // mujeres; y sobre todo no era cierto: nadie pidió recibir a esa persona en
  // particular. La transferencia de confianza ya la produce nombrar al socio.
  const socio = nombreSocioCorto(nombreSocio);

  // TRES IDEAS Y NADA MÁS (Director, 9 oct 2026): quién habla, en qué creemos,
  // y la invitación. Pasó de 103 palabras a 56. Lo que salió —«Por eso hicimos
  // sencillo lo que antes era complicado: tener su propio sistema de
  // distribución», las tres viñetas del Método y «Todo desde el celular»— se
  // escribió el 13 sep, cuando los botones respondían con texto; desde el 26
  // sep responden con VIDEO, y los videos lo dicen un toque después. Aquí era
  // lectura sin nada nuevo, para alguien que llega de primera vez y sin
  // contexto. Lo que el saludo tiene que sembrar es expectativa y aspiración.
  // De paso salió «Usted recibe.», que sola se leía como «recibe dinero».
  // Medido antes del cambio: 19 de 22 personas siguieron después del saludo; el
  // recorte no arregla una fuga, mejora la primera impresión.
  // ⛔ No volver a explicar aquí el mecanismo ni de dónde sale la plata
  //    (Director, 10 sep 2026: 2 de 4 se fueron en la respuesta que ponía el
  //    origen del dinero en la segunda línea). Tampoco la categoría de producto
  //    ni la aspiración comparativa («igualar o superar sus ingresos»), que el
  //    Director quitó él mismo el 10 sep: QUIEN LA ECHE DE MENOS, QUE NO LA
  //    REPONGA SIN PREGUNTARLE. Y sin emojis (1 sep 2026).
  return [
    `${saludo} Un gusto saludarle.`,
    '',
    identidadDeQueswa(socio),
    '',
    // LA FRASE DE IDENTIDAD: la misma de la Home y de WHY_01 🔒. Calca la
    // mecánica de la frase de Nu (David Vélez): se nombra un adversario —el
    // ciclo—, se absuelve a las personas y se termina devolviendo lo que falta.
    // • La segunda frase cambió el 9 oct 2026 (Director): antes «Creemos en
    //   empoderar a las personas para que recuperen el control de su tiempo y de
    //   su dinero». La nueva le responde a la primera —el trabajo que hoy se va
    //   en el ciclo debería volverse un activo— y le da sentido al nombre de la
    //   marca, que va en la misma frase. «Activo» y no «capital real»: capital,
    //   en un primer mensaje, suena a inversión. «Activo» va sin su causa porque
    //   es una creencia, no una promesa; la causa la dice el video «Cómo entra
    //   el dinero» («Esa repetición es la que vuelve su sistema un activo»).
    // • La anáfora («Creemos que…» dos veces) es deliberada: recurso de
    //   manifiesto. «Creemos que nadie debería» y no «Nadie debería» a secas:
    //   lo segundo es un juicio moral; lo primero, una casa diciendo en qué cree.
    // ⛔ SIN «y recibir tan poco a cambio»: es un juicio de CANTIDAD, y quien
    //    gana bien se exime («ese no es mi caso»). ⛔ SIN «absoluto» (que sí dice
    //    Nu): aquí sería una promesa.
    // • Sin socio, la marca ya está en la identidad: el credo arranca en
    //   «Creemos» para no repetirla dos renglones seguidos.
    `${socio ? 'En CreaTuActivo creemos' : 'Creemos'} que nadie debería entregar su vida entera al ciclo de trabajar, pagar cuentas y repetir. Creemos que el trabajo de cada persona debería convertirse en un activo.`,
    '',
    // «Sin ningún afán» le quita presión al momento exacto en que se pide una
    // elección, y «pregunte lo que quiera» le avisa a quien no toca botones que
    // puede escribir (3 sep 2026).
    // ⚠️ El arnés prueba-conversacion.mjs emula esta apertura: si cambia aquí,
    // cambia allá.
    'Pregunte lo que quiera, sin ningún afán. ¿Por dónde prefiere empezar?',
  ].join('\n');
}
