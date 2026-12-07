/**
 * Copyright © 2026 CreaTuActivo.com
 * Todos los derechos reservados.
 *
 * EL CONDUCTOR COMPARTIDO — los nodos dictados que son los mismos en WhatsApp
 * y en la web.
 *
 * POR QUÉ EXISTE (Director, 4 sep 2026): la web de creatuactivo.com es el
 * respaldo del canal de WhatsApp si Meta lo cierra, y un respaldo que responde
 * distinto no es respaldo. Hasta hoy estos nodos vivían dentro del webhook,
 * amarrados a sus variables locales y a la forma de enviar de Meta (texto,
 * tarjeta del Flow). Aquí se separan las dos cosas: el conductor DECIDE y
 * DICTA —qué nodo aplica y con qué texto—, y cada canal ENTREGA como sabe:
 * el webhook manda el texto y, si hay simulador, la tarjeta del Flow; el motor
 * de la web devuelve el texto y, si hay simulador, un enlace al deck.
 *
 * Lo que vive aquí (capa 3, primer lote):
 *   · 2.24  el enlace al catálogo con el ref del socio
 *   · 2.34  «¿qué es eso del plan de dos ciclos?» → NIVELES_01 tal cual
 *   · 2.355 el «sí» a las ganancias por la compra de paquetes → el bono GEN5
 *   · 2.36  el «sí» a «¿le muestro cómo se vincula?» → los datos de la radicación
 *   · 2.35  el «sí» a la tabla nivel por nivel → NIVELES_02 tal cual
 *   · 2.4   el simulador cuando lo piden o aceptan la oferta
 *   · 2.44  el «sí» tras las respuestas de salud
 *
 * Segundo lote (5 sep 2026):
 *   · 2.25  la foto de una línea, del portafolio o de un producto
 *   · 2.46  «quiero hablar con una persona» → el socio se entera de verdad
 *   · 2.47  el envío, que se acuerda con el socio
 *   · 2.48  las sedes, para el prospecto
 *
 * Los números son los del webhook, para que quien venga de allá los reconozca.
 * Lo que sigue siendo solo del canal (botones de apertura, pareja, pedido, la
 * lista del socio, la autorización de marketing, ambivalencia) se va moviendo
 * nodo por nodo a medida que se toque.
 *
 * ⚠️ REGLA: aquí no hay `sendText` ni `StreamingTextResponse`. Si un nodo
 * necesita saber por dónde entrega, es que la decisión está mal partida.
 */

import { PRECIO_ESP_US, UNIDADES_ESP_US } from '@/lib/paquetes-usa';
import { candadoEstadosUnidos, ID_NIVELES_01, ID_NIVELES_02 } from '@/lib/doce-niveles-usa';
import { RUTA_SERVILLETA } from '@/lib/servilleta-pais';
import { pedirDatos, CLAVES_CANAL, RE_VOLICION, type ClaveRadicacion, type DatosRadicacion } from '@/lib/wa-radicacion';
import {
  seguimientoSalud, esAceptacion, RE_OFERTA_CATALOGO, RE_OFERTA_FOTO_PRODUCTO,
  detectarPidePersona, respuestaPersona, avisarPidePersona,
  detectarPreguntaCharla, respuestaCharla,
  detectarPreguntaEnvio, respuestaEnvio,
  detectarPreguntaOficina, detectarCiudad, respuestaOficinaProspecto, RE_OFICINA_YA_EXPLICADA, diceDondeVive,
  detectarSocioPideSede, TEXTO_SEDES_SOCIO,
  detectarIntencionCompra, extraerLineasPedido,
  type SocioPedido,
} from '@/lib/wa-pedido';
import { pideEnlaceCatalogo, mensajeEnlaceCatalogo, enlaceCatalogo } from '@/lib/wa-onboarding';
import { preguntaPorQueConUstedes } from '@/lib/puerta-otro-equipo';
import {
  pideImagen, detectarProducto, cafeGenericoAFoto, productoDelHilo, pieDeFoto, urlImagen,
  esSoloPedidoDeImagen, seguimientoFoto, detectarFamilia, familiaOfrecida, preguntoCualLinea,
  esAceptacionCorta, esSiConPregunta, urlImagenFamilia, pieDeFotoFamilia, FAMILIAS_WA, familiaDelTexto, PRODUCTOS_WA,
  pieDeFotoSocio,
} from '@/lib/wa-productos';
import { textoCubrirCompra } from '@/lib/wa-simulador';
import { yaLoRecibio, residenciaDeclarada, lugarExterior } from '@/lib/queswa-bitacora';
import { VIDEO_DOCE_NIVELES_WA, VIDEO_DOCE_NIVELES_US_WA } from '@/lib/reels';

export type PaisConductor = 'CO' | 'US' | 'XX';
export type CanalConductor = 'whatsapp' | 'web';
export type PantallaSimulador = 'INICIO' | 'RENTA_MENU' | 'RENTA_DIEZ' | 'GEN_MENU' | 'NIVELES';

export interface Turno { role: string; content: string }

export interface ContextoConductor {
  canal: CanalConductor;
  mensaje: string;
  historial: Turno[];
  pais: PaisConductor;
  /** «Luis Cabrejo» — nombre corto del socio, para los textos dictados. */
  socioNombre?: string;
  /** El hilo es el de Los 12 Niveles (ficha o historial). Lo computa el canal. */
  hiloDoceNiveles: boolean;
  /** El mensaje es la respuesta de un Flow (solo WhatsApp). */
  vieneDelSimulador?: boolean;
  /** WhatsApp: hay `WHATSAPP_FLOW_SIMULADOR_ID`. Web: siempre, porque es un enlace. */
  simuladorDisponible: boolean;
  /** Quien escribe es un socio, no un prospecto (solo WhatsApp lo sabe). */
  socioQueEscribe?: boolean;
  /** Cuatro en WhatsApp; cinco en la web cuando no se conoce el teléfono. */
  clavesRadicacion?: readonly ClaveRadicacion[];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  supabase: any;
  /** Tenant de `nexus_documents` del que se leen los candados. */
  tenant: string;
}

export interface SimuladorDictado {
  pantalla: PantallaSimulador;
  /** El cuerpo de la tarjeta (WhatsApp) o la línea que precede al enlace (web). */
  cuerpo: string;
  primeraVez: boolean;
}

export interface RespuestaConductor {
  /** Número y nombre del nodo, para el log. */
  nodo: string;
  texto?: string;
  simulador?: SimuladorDictado;
  /** Lo que se guarda como turno del asistente cuando difiere del texto (el marcador del simulador). */
  persistir?: string;
  marcarHiloDoceNiveles?: boolean;
  /**
   * El nodo tiene video (26 sep 2026). WhatsApp manda `entrada`, el video y la
   * pregunta final de `texto` como pie; `texto` sigue completo para la web y
   * para el respaldo si Meta no acepta el video.
   */
  video?: { url: string; entrada: string };
  /** Lo que el nodo deja anotado en la ficha (`update_prospect_data`). */
  marcarFicha?: Record<string, unknown>;
  /** Push al equipo en el Dashboard (wa-avisos-contexto.ts, `pushAlDashboard`). */
  avisarAlEquipo?: { titulo: string; cuerpo: string };
}

// ─── País ─────────────────────────────────────────────────────────────────────

/** El país por el prefijo del teléfono (WhatsApp). */
export function paisDeTelefono(phone: string): PaisConductor {
  // ⚠️ Quien escribe con nombre de usuario NO manda teléfono, sino un BSUID
  // (`CO.2192485721669269`), y el país va en sus dos primeras letras. El motor
  // ya lo leía (`detectVisitorCountry`); esta función no, así que devolvía 'XX'
  // y el turno DICTADO cotizaba en dólares. Miriam, colombiana, vio el Kit como
  // «$98 USD ($443.600 COP)» en el turno 3 y solo en pesos en los siguientes:
  // dos monedas distintas para la misma persona, en el mismo hilo (11 sep 2026).
  const bsuid = /^([A-Z]{2})\./.exec(phone || '');
  if (bsuid) return bsuid[1] === 'CO' ? 'CO' : bsuid[1] === 'US' ? 'US' : 'XX';
  return phone.startsWith('57') ? 'CO' : phone.startsWith('1') ? 'US' : 'XX';
}

/**
 * El país por el código ISO que detecta el motor (web: `x-vercel-ip-country`).
 * Sin código, Colombia: «sin país, pesos» (Director, 23 sep 2026) — desde que
 * fuera de Colombia todo va en dólares (11 oct 2026), un 'XX' por falta de dato
 * le cambiaría la moneda a quien está aquí.
 */
export function paisDeCodigo(codigo?: string | null): PaisConductor {
  if (!codigo) return 'CO';
  return codigo === 'CO' ? 'CO' : codigo === 'US' ? 'US' : 'XX';
}

// ─── Las banderas del hilo ────────────────────────────────────────────────────

/**
 * Lo que el último turno del bot ofreció y cómo respondió la persona. Se
 * definen juntas porque se excluyen entre sí: el «sí» va a UNA sola puerta.
 */
export function banderasDelHilo(mensaje: string, historial: Turno[]) {
  const ultimoBot = [...historial].reverse().find((m) => m.role === 'assistant')?.content || '';
  // Aceptación SOLA: «Listo, ¿cómo me inscribo?» arranca con «listo» y trae
  // una pregunta nueva — sin este guard reabría el simulador en vez de
  // responder lo que la persona preguntó (ejercicio del 1 sep 2026).
  // ⚠️ La CABEZA se mide aparte del RESTO (12 sep 2026). Cuando esto era un solo
  // regex sobre el mensaje entero, tumbaba dos formas que la gente sí escribe:
  // «Sii» —la vocal repetida rompía el `(?![a-záéíóúñ])`— y «claro que sí», que
  // se descalificaba sola, porque su propio «que» matcheaba el guard de pregunta.
  // El endurecimiento ya existía en `esAceptacion` desde el caso Betsabe (5 sep)
  // y nunca bajó hasta acá — que es la puerta del hilo de los 12 Niveles, del
  // simulador y de la vinculación, o sea el destino del botón principal de la
  // apertura. Misma semántica que `esAceptacion`, a propósito: si las dos se
  // separan otra vez, el «sí» vale distinto según por dónde entre.
  const _cabeza = /^(claro que s[ií]+|s[ií]+,? por favor|s[ií]+ claro|s[ií]+|claro|dale|listo|ok(ay)?|bueno|por supuesto|obvio|de una|h[aá]gale|h[aá]galo|h[aá]g[aá]mosl[eo]|mu[eé]str[ea]me(l[oa]s?)?|quiero|genial|perfecto|de acuerdo|vamos|excelente)(?![a-záéíóúñ])/i.exec(mensaje.trim());
  const ofrecioVinculacion = /c[oó]mo se vincula|c[oó]mo me vinculo|c[oó]mo se inscribe|arrancamos con su vinculaci[oó]n|seguimos con la activaci[oó]n|arrancamos con la activaci[oó]n/i.test(ultimoBot);
  // ⚠️ «Quiero empezar» no es un «sí»: es la volición, y la atiende el cierre
  // (`gestionarCierre`), que corre DESPUÉS del conductor. Con «quiero» como cabeza,
  // Adry Escobar (23 oct 2026, 17:22) dijo «Quiero empezar» con la tarjeta del
  // simulador como último turno y recibió «Aquí lo tiene de nuevo» y el simulador
  // otra vez; la radicación nunca se abrió. Solo cuenta como «sí» cuando lo que
  // se ofreció es justo vincularse (2.36 pide los mismos datos).
  const declaraVolicion = RE_VOLICION.test(mensaje);
  const aceptaSola = !!_cabeza
    && !/[?¿]/.test(mensaje)
    && !/(?<![a-záéíóúñ])(c[oó]mo|cu[aá]nto|cu[aá]l(es)?|qu[eé]|d[oó]nde|cu[aá]ndo|pero)(?![a-záéíóúñ])/i.test(mensaje.trim().slice(_cabeza[0].length))
    && !(declaraVolicion && !ofrecioVinculacion);
  // La pregunta con que cerró el bot: la oferta que un «sí» acepta es la última,
  // no cualquier cosa que el cuerpo haya nombrado.
  const cierreBot = ultimoBot.trim().split('\n').map((l) => l.trim()).filter(Boolean).reverse().find((l) => /\?[\s*_"')]*$/.test(l)) ?? '';
  // «¿Seguimos con el simulador?» + «sí» debe reenviar la tarjeta — la forma
  // estricta («escenario en el simulador») dejó pasar la paráfrasis del
  // modelo y el turno cayó al motor, que improvisó una pregunta de
  // calificación (prueba de Edilberto, 2 sep, 1:42 p.m.).
  const aceptaSimulador = /simulador/i.test(ultimoBot) && aceptaSola;
  const ofrecioTablaNiveles = /nivel por nivel|tabla[^?]{0,60}niveles|proyecci[oó]n[^?]{0,40}nivel/i.test(ultimoBot);
  // ⚠️ La forma tiene que ser la PREGUNTA de cierre de la tabla («¿le muestro
  // las ganancias por la compra de paquetes empresariales…?»), no las palabras
  // sueltas: un detector laxo sobre «paquetes empresariales» se re-dispararía
  // cuando el «sí» siguiente debe ir al motor por el ejemplo de cifras. La forma
  // vieja («la segunda forma de ganar») se conserva solo por los hilos en curso.
  const ofrecioSegundaForma = /le muestro (las ganancias por la compra de paquetes empresariales|la segunda forma de ganar)/i.test(ultimoBot);
  // ⚠️ Si el MENSAJE nombra el simulador («listo, seguimos con el simulador»),
  // ninguna aceptación dictada se lo queda: el reenvío de la tarjeta manda
  // (batería del 2 sep — el «listo» se comió la petición explícita).
  const pideSimulador = /simulad/i.test(mensaje);
  return { ultimoBot, cierreBot, aceptaSola, aceptaSimulador, ofrecioVinculacion, ofrecioTablaNiveles, ofrecioSegundaForma, pideSimulador };
}

// ─── Textos que se leen de la base ────────────────────────────────────────────

/**
 * El cuerpo con candado y la pregunta de seguimiento de un fragmento. Se lee de
 * la base para que una edición del arsenal no exija tocar código. Devuelve
 * cuerpo null si no hay candado.
 */
export async function leerCandado(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  supabase: any,
  tenant: string,
  categoria: string,
): Promise<{ cuerpo: string | null; cierre: string | null }> {
  const { data: frag } = await supabase
    .from('nexus_documents').select('content')
    .eq('tenant_id', tenant).eq('category', categoria)
    .maybeSingle();
  const cuerpo = frag?.content?.match(/<verbatim_lock>\s*([\s\S]*?)\s*<\/verbatim_lock>/)?.[1] ?? null;
  const cierre = frag?.content?.match(/\*\*Pregunta de seguimiento:\*\*\s*(.+)/)?.[1]?.trim() ?? null;
  return { cuerpo, cierre };
}

/**
 * ¿PREGUNTA POR EL MODO WAZE? (5 oct 2026). El mensaje de los lunes se lo
 * presentó a los distribuidores, y cada público tiene su respuesta (Director):
 * al PROSPECTO, `WHY_APP_01` —lo que recibiría—; al DISTRIBUIDOR, `WAZE_01` del
 * arsenal del socio —cómo trabaja Queswa con él—. Determinístico porque el
 * vector no basta: con el pulgar («modo wase») ganaba un fragmento de la Luvoco.
 * Pide que sea pregunta (o el término solo): «ya anoté lo del modo waze» no es
 * pedir la explicación. Tolerancia: `scripts/prueba-typos.mts`.
 */
const RE_WAZE = /\bmodo\s+(?:w|u|gu)[ae][iy]?[sz]e?(?![a-záéíóúñ])|(?<![a-záéíóúñ])(?:w|gu)a[iy]?(?:z|ze|se)(?![a-záéíóúñ])/i;
const RE_PREGUNTA_QUE_ES = /\?|(?<![a-záéíóúñ])(?:(?:qu[eé]|c[oó]mo|eso)(?![a-záéíóúñ])|expl[ií][cq]|signific|cu[aá]l|entend[ií]|entiend)/i;
export function preguntaPorModoWaze(texto: string | undefined): boolean {
  const t = (texto ?? '').trim();
  if (!t || !RE_WAZE.test(t)) return false;
  return RE_PREGUNTA_QUE_ES.test(t) || t.split(/\s+/).length <= 3;
}

/**
 * 2.235 — el PROSPECTO que pregunta qué es el modo Waze recibe `WHY_APP_01`, en
 * los dos canales (la web es el respaldo de WhatsApp: tiene que responder igual).
 * Al socio identificado en WhatsApp lo atiende antes el nodo 1.392 con la versión
 * del distribuidor; la web no identifica socios, así que aquí todos son prospectos.
 */
export async function atenderModoWaze(
  mensaje: string,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  supabase: any,
  tenant: string,
): Promise<RespuestaConductor | null> {
  if (!preguntaPorModoWaze(mensaje)) return null;
  const texto = await textoDeCandado(supabase, tenant, 'arsenal_inicial_WHY_APP_01');
  return texto ? { nodo: '2.235 modo Waze (prospecto)', texto } : null;
}

/** Cuerpo + pregunta de seguimiento, listos para entregar. Null si no hay candado. */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function textoDeCandado(supabase: any, tenant: string, categoria: string): Promise<string | null> {
  const { cuerpo, cierre } = await leerCandado(supabase, tenant, categoria);
  if (!cuerpo) return null;
  return cierre ? `${cuerpo}\n\n${cierre}` : cuerpo;
}

/**
 * El fragmento del catálogo que responde «¿Le cuento en qué se diferencian…?»
 * (nodo 2.37). La oferta sola no basta para las dos del pie de foto («entre
 * ellas», «los tres»): se exige que el turno anterior nombre esa línea, para no
 * atender una pregunta igual que el modelo haya escrito sobre otra cosa.
 */
export function categoriaDeLasDiferencias(cierreBot: string, ultimoBot: string): string | null {
  const c = cierreBot || '';
  if (/en qu[eé] se diferencian estos productos entre ellos/i.test(c)) return 'catalogo_productos_PROD_OVERVIEW';
  // Las bebidas van a BEB_DIF_01, no a BEB_01 (5 nov 2026): BEB_01 es la lista
  // con precios que la persona acababa de ver en la foto o en la tabla, y la
  // evaluación del canal lo marcó como repetición. BEB_DIF_01 las diferencia
  // por el momento del día.
  if (/en qu[eé] se diferencian estas bebidas/i.test(c)) return 'catalogo_productos_BEB_DIF_01';
  if (/en qu[eé] se diferencian entre ellas/i.test(c) && /ganocaf[eé]/i.test(ultimoBot) && /schokolade|rooibos|reskine|spirulina/i.test(ultimoBot)) return 'catalogo_productos_BEB_DIF_01';
  if (/en qu[eé] se diferencian los tres/i.test(c) && /cordygold/i.test(ultimoBot) && /excellium/i.test(ultimoBot)) return 'catalogo_productos_SUP_01';
  return null;
}

/**
 * Cuerpo y pregunta de un candado del catálogo. A diferencia de `leerCandado`,
 * tolera el candado sin cerrar: en PROD_OVERVIEW la `---` del final quedó
 * DENTRO del candado y el fragmentador cortó ahí, así que el fragmento llega con
 * `<verbatim_lock>` y sin `</verbatim_lock>`, con la pregunta de seguimiento
 * adentro. El cuerpo termina donde empieza esa pregunta.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function candadoDeCatalogo(supabase: any, tenant: string, categoria: string): Promise<string | null> {
  const { data } = await supabase
    .from('nexus_documents').select('content')
    .eq('tenant_id', tenant).eq('category', categoria)
    .maybeSingle();
  return candadoDeContenido(data?.content ?? '');
}

/** La parte pura de `candadoDeCatalogo`, para el arnés. */
export function candadoDeContenido(content: string): string | null {
  const ini = content.indexOf('<verbatim_lock>');
  if (ini < 0) return null;
  let cuerpo = content.slice(ini + '<verbatim_lock>'.length);
  const fin = cuerpo.indexOf('</verbatim_lock>');
  if (fin >= 0) cuerpo = cuerpo.slice(0, fin);
  const iPregunta = cuerpo.search(/\*\*Pregunta de seguimiento:\*\*/);
  if (iPregunta >= 0) cuerpo = cuerpo.slice(0, iPregunta);
  cuerpo = cuerpo.replace(/\n\s*-{3,}\s*$/, '').trim();
  if (cuerpo.length < 40) return null;
  const cierre = content.match(/\*\*Pregunta de seguimiento:\*\*\s*([^\n]+)/)?.[1]?.trim();
  return cierre ? `${cuerpo}\n\n${cierre}` : cuerpo;
}

/**
 * El slug amigable del socio, por su `constructor_id` o por el propio slug —
 * la web manda uno u otro según lo que traiga el `ref`.
 */
export async function slugDelSocio(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  supabase: any,
  ref: string | null | undefined,
): Promise<string | null> {
  if (!ref) return null;
  try {
    const { data } = await supabase.from('constructor_slugs').select('slug').eq('constructor_id', ref).maybeSingle();
    if (data?.slug) return data.slug as string;
    const { data: porSlug } = await supabase.from('constructor_slugs').select('slug').eq('slug', ref).maybeSingle();
    return (porSlug?.slug as string) || null;
  } catch {
    return null;
  }
}

// ─── Textos dictados ──────────────────────────────────────────────────────────

/**
 * LAS GANANCIAS POR LA COMPRA DE PAQUETES EMPRESARIALES (Director, 3 sep 2026,
 * auditoría de la prueba). Va DESPUÉS de la estrategia y del ingreso recurrente.
 * Dos cosas que el Director corrigió sobre la versión anterior:
 *   • El texto de concepto («hay un bono directo…») SOBRABA, y el ejemplo por
 *     generaciones cargaba demasiado a quien no sabe qué es una generación —
 *     él mismo tenía que leerlo despacio. Lo importante es que la persona VEA
 *     que hay una ganancia por paquetes: los tres paquetes con su inventario y
 *     su precio (no sabía cuáles eran), UNA cifra visible —el Visionario en la
 *     primera generación, que es exactamente lo que dice el menú del simulador
 *     que llega a continuación— y la orden de jugar con los números.
 *   • ⛔ «ENTRAR» ESTÁ VETADO cuando nombra comprar el paquete o iniciar: es el
 *     verbo de la pirámide (se «entra» a una cadena; se «compra» un inventario).
 *     «Le entra», dicho del dinero, sí vale.
 * El cierre NO es pregunta sino ORDEN («Juegue con los números…»), y por eso la
 * tarjeta del simulador sale pegada en el mismo turno: orden + tarjeta son UNA
 * sola oferta. ⚠️ Las formas de ganar no se numeran: hay doce; esta se nombra
 * por su mecanismo, nunca «segunda».
 */
export function textoBonoPaquetes(pais: PaisConductor): string {
  // Fuera de Colombia, dólares (Director, 11 oct 2026). Sin país, pesos: el 'XX' de
  // `paisDeTelefono` es un país conocido que no es Colombia ni EE. UU.
  const precio = (usd: string, cop: string) => (pais === 'CO' ? cop : usd);
  // Estados Unidos con su lista: otro precio y otro contenido (26 nov 2026,
  // src/lib/paquetes-usa.ts). Los demás países, la cifra en dólares de Colombia.
  const enUS = pais === 'US';
  const linea = (codigo: 'ESP-1' | 'ESP-2' | 'ESP-3', nombre: string, unidadesCO: number, usd: string, cop: string) =>
    `• *${codigo} ${nombre}*: ${enUS ? UNIDADES_ESP_US[codigo] : unidadesCO} productos · ${enUS ? PRECIO_ESP_US[codigo] : precio(usd, cop)}`;
  return [
    'Hay tres paquetes empresariales, cada uno con su inventario de productos:',
    '',
    linea('ESP-1', 'Inicial', 7, '$200 USD', '$900.000 COP'),
    linea('ESP-2', 'Empresarial', 18, '$500 USD', '$2.250.000 COP'),
    linea('ESP-3', 'Visionario', 35, '$1,000 USD', '$4.500.000 COP'),
    '',
    `Si usted compra uno de ellos como su inversión inicial, califica para cobrar el bono por la compra de paquetes empresariales en su sistema. Por ejemplo: por cada Visionario que se compre en su primera generación, ${precio('$150 USD', '$675.000 COP')}; y el bono sigue en las cuatro generaciones siguientes.`,
    '',
    'Esa comisión le entra a medida que se compran los paquetes.',
    '',
    'Juegue con los números y arme el escenario que prefiera.',
  ].join('\n');
}

/** El precio del Kit de Inicio en la moneda del país (el candado trae el marcador). */
export function precioKit(pais: PaisConductor): string {
  return pais === 'CO' ? '$443.600 COP' : '$98 USD';
}

/** El precio del ESP-3 Visionario en la moneda del país. */
export function precioVisionario(pais: PaisConductor): string {
  return pais === 'CO' ? '$4.500.000 COP' : pais === 'US' ? PRECIO_ESP_US['ESP-3'] : '$1,000 USD';
}

/**
 * En la web el simulador no es una tarjeta sino un enlace a la presentación,
 * que lo trae en su pantalla de los números (la 9: los 12 niveles con la renta
 * de cada forma de empezar, y el bono por paquetes). Desde el 10 oct 2026 hay
 * UNA presentación, en /servilleta; el deck de /12-niveles se retiró. Lleva el
 * orbe de Queswa, así que la conversación sigue allá.
 */
export function textoSimuladorWeb(sim: SimuladorDictado, pais: PaisConductor = 'CO'): string {
  // Estados Unidos abre su presentación (26 nov 2026), que calcula con sus cifras.
  const ruta = pais === 'US' ? RUTA_SERVILLETA.US : RUTA_SERVILLETA.CO;
  return `${sim.cuerpo}\n\n[Abrir el simulador](https://creatuactivo.com${ruta}?pantalla=8)`;
}

// ─── Los nodos ────────────────────────────────────────────────────────────────

/**
 * 2.24 — El enlace al catálogo.
 *
 * La URL de la página de productos es determinística (el slug del socio +
 * /productos), así que la emite el backend y no el modelo. En la prueba del
 * 22 ago el motor primero dijo que no tenía el enlace y después lo armó por
 * su cuenta; acertó, pero un slug distinto habría caído en la mini-landing.
 * El «sí» a CUALQUIER oferta del catálogo con la que cerró el bot («¿le
 * muestro el catálogo completo con precios?», «…para que vea las
 * presentaciones?») entra por aquí. Con una sola frase exacta, Betsabe
 * (5 sep 2026) dijo «Si mi diamante» a la variante «con precios», el turno
 * cayó al motor y el modelo prometió un catálogo que nunca llegó.
 */
/**
 * El último mensaje del bot ya traía el enlace del catálogo entero
 * (`enlaceCatalogo`: `/productos` o `/productos/{slug}`). El de un producto
 * (`/productos/{slug}/{producto}`) no cuenta: quien lo recibió y pide el
 * catálogo completo, lo recibe.
 */
export const RE_ENLACE_CATALOGO_DADO = /creatuactivo\.com\/productos(?:\/[a-z0-9-]+)?(?![\/a-z0-9-])/i;

export async function atenderEnlaceCatalogo(
  mensaje: string,
  historial: Turno[],
  resolverSlug: () => Promise<string | null>,
): Promise<RespuestaConductor | null> {
  const ultimoBot = [...historial].reverse().find((m) => m.role === 'assistant')?.content || '';
  const aceptaCatalogo = RE_OFERTA_CATALOGO.test(ultimoBot.trim()) && esAceptacion(mensaje);
  if (!pideEnlaceCatalogo(mensaje) && !aceptaCatalogo) return null;
  // El mismo enlace no sale dos veces seguidas (30 nov 2026), como un candado:
  // quien vuelve sobre el catálogo justo después de recibirlo está pidiendo otra
  // cosa, y lo atiende el modelo, que ve el enlace en el hilo.
  if (!aceptaCatalogo && RE_ENLACE_CATALOGO_DADO.test(ultimoBot)) return null;
  // Quien ya está pidiendo («quiero pedir 2 cajas del 3 en 1 que vi en el catálogo»)
  // no necesita el enlace: el pedido lo atiende el nodo 2.45 (17 oct 2026).
  if (!aceptaCatalogo && detectarIntencionCompra(mensaje) && extraerLineasPedido(mensaje).length > 0) return null;
  const slug = await resolverSlug();
  return { nodo: `2.24 enlace al catálogo (${slug ?? 'sin socio'})`, texto: mensajeEnlaceCatalogo(slug) };
}

/**
 * El catálogo, debajo de WHY_PROD_01 (Director, 30 oct 2026).
 *
 * El candado describe las cuatro líneas y cerraba pidiendo permiso para mostrar
 * el catálogo: quien acababa de decir «sí» a «¿Le muestro los productos que
 * mueven todo esto?» tenía que decir «sí» otra vez para verlos (Juanma, 29 oct,
 * no lo dijo). El motor pega esto debajo del candado, en la web y en WhatsApp,
 * y la pregunta de cierre del arsenal avanza a la siguiente del recorrido. La
 * línea es la del nodo 2.24, y el enlace lleva el ref del socio como allá.
 */
export function catalogoBajoProductos(slug: string | null): string {
  return `Aquí está el catálogo completo, con fotos, presentaciones y precios:\n\n${enlaceCatalogo(slug)}`;
}

// ── La estrategia, pedida con palabras propias (8 oct 2026, Director) ─────────
//
// «¿Qué estrategia tienen?», «¿cuál es la estrategia?», «explíqueme la
// estrategia». Nació en la web ese mismo día y pasó aquí para que WhatsApp y la
// web respondan igual: el 2.34 la atiende con NIVELES_01 y su video. Hasta
// entonces el video de Los 12 Niveles salía solo con el «sí» a la oferta y con
// «¿qué son los 12 niveles?»; la pregunta a secas iba al modelo, que componía
// «la estrategia tiene dos movimientos…». El Dashboard ya la reconocía.
// ⚠️ NO la estrategia de otra cosa —de marketing, de ventas, para conseguir
// clientes—, ni cuánto se gana con ella, que va a NIVELES_02. Tolerante a un dedo
// torpe (prueba-typos.mts): «estategia», «etsrategia», «cául», «tíenen».
const ESTRATEGIA = 'e(?:s|x|ts|st)t*r?[aá]?t+[eé]?[gj]+[ií]?[aá]';
const CUAL = 'c[uú]?[aá]{1,2}[uú]?l';
const TIENEN = 't[iíeé]{1,3}n?[eé]{0,2}n';
const NO_SIGUE_LETRA = '(?![a-záéíóúñ])';
const RE_PIDE_ESTRATEGIA = new RegExp([
  `(${CUAL}|qu[eé])\\s+(es|ser[ií]a)\\s+(la|su|esa|esta|tu)\\s+${ESTRATEGIA}${NO_SIGUE_LETRA}`,
  `(qu[eé]|${CUAL})\\s+${ESTRATEGIA}\\s+(${TIENEN}|tiene|usan|usa|manejan|maneja|siguen|sigue|aplican|aplica|hay|es|proponen|recomiendan)${NO_SIGUE_LETRA}`,
  `(expl[ií]\\w*|mu[eé]str\\w*|cu[eé]nt\\w*|h[aá]bl\\w*|ens[eé][ñn]\\w*)\\s+(me\\s+|nos\\s+)?(de\\s+)?(la|su|esa|esta)\\s+${ESTRATEGIA}${NO_SIGUE_LETRA}`,
  `^[\\s¿¡]*(y\\s+)?(la|su|esa)\\s+${ESTRATEGIA}[\\s?!.]*$`,
].join('|'), 'i');
const RE_ESTRATEGIA_DE_OTRA_COSA = new RegExp(`${ESTRATEGIA}\\s+(de|para|en)\\s+(marketing|mercadeo|ventas?|publicidad|redes|contenido|vender|conseguir|captar|promocionar|anunciar|publicar|instagram|facebook|tiktok|whatsapp)`, 'i');

export function pideLaEstrategia(mensaje: string): boolean {
  const m = (mensaje || '').trim();
  return m.length > 0 && m.length <= 160 && RE_PIDE_ESTRATEGIA.test(m)
    && !RE_ESTRATEGIA_DE_OTRA_COSA.test(m) && !/cu[aá]nto|gan[ao]|precio|vale|cuesta|tabla|inscrib|vincul/i.test(m);
}

/**
 * El turno del bot que nombra la estrategia, en la oferta escrita o en la del modelo.
 *
 * «¿Le muestro cómo crece ese porcentaje sin que le toque conseguir a todos los
 * clientes usted?» (el cierre de WHY_04, tras el video «Cómo entra el dinero»)
 * también: promete lo que NIVELES_01 responde, y la bitácora ya la cuenta como
 * oferta de la estrategia (`OFERTA_A_TEMA`). Hasta el 25 oct 2026 su «sí» iba al
 * motor, que dictaba el APALANCAMIENTO —el primer párrafo de NIVELES_01 y una
 * línea, sin una cifra— y volvía a ofrecer la estrategia: Yensy Garzón (23 oct,
 * 6:24 p. m.) dijo «Sí», recibió dos frases y otra pregunta, y no volvió. Ahora
 * recibe el video de Los 12 Niveles, que abre con ese mismo párrafo.
 */
const RE_NOMBRA_ESTRATEGIA = /12 niveles|estrategia de los 12|estrategia con la que se construye|c[oó]mo crece ese porcentaje/i;

/** Una pregunta de cierre que ofrece otra cosa: las formas de empezar, los paquetes, el catálogo… */
const RE_CIERRE_OFRECE_OTRO_DESTINO = /cuatro (formas|opciones)|formas de (empezar|arrancar|iniciar)|paquetes?|cat[aá]logo|productos?|precios?|con cu[aá]l|qu[eé] trae|simulador|tabla|video/i;

/**
 * 2.34 → 2.44 — El hilo de Los 12 Niveles y el simulador.
 *
 * Devuelve el primer nodo que aplique, en el mismo orden del webhook, o null
 * si el turno es del motor.
 */
export async function atenderHiloNiveles(ctx: ContextoConductor): Promise<RespuestaConductor | null> {
  // Un socio que escribe no entra al hilo (13 sep 2026): es la secuencia de
  // venta —los «sí» encadenados, el simulador, la composición del paquete— y
  // Miguel Barahona, socio, la recorrió entera la noche del 12 sep hasta
  // «¿Seguimos con la activación?». Si un socio pregunta por el plan para
  // explicarlo, lo atiende el motor en modo socio, con el arsenal de material.
  if (ctx.socioQueEscribe) return null;
  const { mensaje, historial } = ctx;
  const b = banderasDelHilo(mensaje, historial);
  const vieneDelSimulador = !!ctx.vieneDelSimulador;

  // ── 2.34 «¿Qué es eso del plan de dos ciclos?» se entrega dictado ──────────
  // El nombre de Los 12 Niveles llega mal oído —dos ciclos, dos niveles, 12
  // días, 12 semanas, 12 meses— y el clasificador ya lo enruta al arsenal
  // correcto; pero el modelo, al no reconocer el nombre, componía un «ese
  // término no lo manejamos» en vez de entregar el candado (batería del 1 sep
  // 2026, incluso con el alias escrito en el prompt). Es determinístico: la
  // pregunta por qué es el plan recibe NIVELES_01 tal cual.
  // Se acota a la pregunta de QUÉ ES; «¿cuánto se gana con el plan de 12
  // días?» sigue al motor, que la lleva a NIVELES_02.
  // «12 ciclos» a secas también es la estrategia: los ciclos de pago nunca se
  // cuentan de a doce (Marlon, 27 sep 2026: «el negocio los 12 ciclos o
  // niveles» — la puerta del calendario ya lo deja pasar, y aquí aterriza).
  const nombreMalOido = /(plan|estrategia|programa|sistema|eso|ciclos?)\s+de\s+(los\s+)?(12|doce|dos)\s*(niveles|ciclos|d[ií]as|semanas|meses|pasos|etapas|escalones)?\b|\b(12|dos|doce)\s*niveles\b|\b(12|doce)\s*ciclos\b|(plan|estrategia)\s+(estrat[eé]gic[oa]|nuev[oa]|de septiembre|del?\s+(1|primero|1ro)\s+de\s+septiembre|que\s+(est[aá]n\s+)?lanz\w+)|nuev[oa]\s+(plan|estrategia)|plan\s+de\s+lanzamiento/i.test(mensaje);
  const preguntaQueEs = /qu[eé]\s+es|qu[eé]\s+son|c[oó]mo\s+es|expl[ií]ca|h[aá]bl[aoó]|cu[eé]nta|me hablaron|en qu[eé] consiste|de qu[eé] se trata|informaci[oó]n|averigua|saber|conocer|entender|no me acuerdo|pregunt[oa]/i.test(mensaje)
    && !/cu[aá]nto|gan[ao]|precio|vale|cuesta|tabla|inscrib|vincul/i.test(mensaje);
  // El «sí» a las ofertas de la estrategia — las escritas Y las que el modelo
  // compone nombrando Los 12 Niveles («¿le muestro cómo funciona con su
  // caso?», prueba de Edilberto): cualquier oferta que nombre el plan y no sea
  // la tabla, la vinculación ni el simulador, dicta NIVELES_01.
  const aceptaEstrategia = b.aceptaSola && !b.pideSimulador
    // ⚠️ El cierre de WHY_02 dejó de nombrar «12 Niveles» (Director, 6 sep 2026):
    // hoy dice «¿le muestro la estrategia con la que se construye ese sistema, paso a
    // paso?» — «12 Niveles» es nomenclatura interna, y la pregunta tiene que
    // prometer LO QUE DE VERDAD LLEGA: el destino habla de la estrategia, no de
    // cifras (disonancia detectada por el Director en la prueba). Sin este
    // patrón el «sí» caía al buscador vectorial: el fallo del caso Betsabe.
    // ⚠️ Si la pregunta de cierre ofrece OTRO destino, el «sí» es de ese destino
    // aunque el cuerpo nombre Los 12 Niveles (24 oct 2026): el modelo cerró con
    // «…y con cualquiera de ellas la estrategia de los 12 Niveles corre. ¿Le muestro
    // las cuatro opciones…?», la persona dijo «Bueno», y le volvió el video de la
    // estrategia que había visto ocho minutos antes en vez de las cuatro formas.
    && (RE_NOMBRA_ESTRATEGIA.test(b.cierreBot)
      || (RE_NOMBRA_ESTRATEGIA.test(b.ultimoBot) && !RE_CIERRE_OFRECE_OTRO_DESTINO.test(b.cierreBot)))
    && !b.ofrecioTablaNiveles && !b.ofrecioVinculacion && !b.ofrecioSegundaForma
    && !/simulador/i.test(b.ultimoBot);
  // La pregunta con palabras propias, si no la vio ya: quien la recibió y vuelve
  // a preguntar va al modelo, que tiene el candado como material.
  const preguntaPorLaEstrategia = pideLaEstrategia(mensaje)
    && !historial.some((m) => m.role === 'assistant' && /Los 12 Niveles es nuestra estrategia/i.test(m.content));
  if (!vieneDelSimulador && ((nombreMalOido && preguntaQueEs) || aceptaEstrategia || preguntaPorLaEstrategia)) {
    try {
      // Estados Unidos con su texto (26 nov 2026, src/lib/doce-niveles-usa.ts): el
      // candado de Colombia trae el Kit de cuatro cajas y la regalía en pesos.
      const enUS = ctx.pais === 'US';
      const texto = enUS ? candadoEstadosUnidos(ID_NIVELES_01) : await textoDeCandado(ctx.supabase, ctx.tenant, 'arsenal_12_niveles_NIVELES_01');
      if (texto) {
        // Si el hilo ya mostró el ejemplo de renta al 17%, una frase de puente:
        // sin ella la persona ve dos tarifas en la misma conversación y nadie
        // le dice por qué (prueba del Director, 1 sep, 12:16 → 12:17).
        const vieneDel17 = historial.some((m) => m.role === 'assistant' && /17\s?%/.test(m.content));
        const puente = !vieneDel17 ? ''
          : enUS ? 'Esta estrategia corre con el 10% base del Binario: la misma regalía, con la tarifa de entrada.\n\n'
          : 'Esta estrategia corre con el Kit, al 10%: la misma regalía, con la tarifa de entrada.\n\n';
        // El pin de apalancamiento del motor abre con el MISMO párrafo que
        // NIVELES_01, a propósito (quien llega por la renta lee lo mismo que
        // quien llega por el hilo). Pero cuando la persona pasa por los dos en
        // fila —«¿cómo entra el dinero?» → «sí» → «sí»— lo lee dos veces
        // seguidas (prospecto del 20 sep 2026, turnos 4 y 5). Si el último turno
        // del bot ya lo dijo, el nodo arranca en «Los 12 Niveles es nuestra…».
        const yaDijoLaDuda = /La primera duda que suele surgir/i.test(b.ultimoBot);
        const cuerpo = yaDijoLaDuda ? texto.replace(/^\s*La primera duda que suele surgir[\s\S]*?\n\s*\n/, '') : texto;
        // Sin tarjeta automática (Director, 3 sep 2026): el texto cerraba
        // preguntando por la tabla Y llegaba la tarjeta — dos ofertas en un
        // turno. La pregunta de seguimiento ofrece el simulador y el «sí» lo trae.
        // En WhatsApp va el video (Director, 26 sep 2026): su voz es NIVELES_01
        // entero. La entrada es el puente cuando lo hay; si no, una línea.
        return {
          nodo: preguntaPorLaEstrategia ? '2.34 NIVELES_01 (pregunta por la estrategia)' : '2.34 NIVELES_01 (nombre mal oído / sí a la estrategia)',
          texto: puente + cuerpo.replace(/\[PRECIO_KIT\]/g, precioKit(ctx.pais)),
          marcarHiloDoceNiveles: true,
          // Estados Unidos con su video (27 nov 2026): la voz es NIVELES_01_US, y el
          // pie, su pregunta (la tabla nivel por nivel, no el simulador del Flow).
          video: { url: enUS ? VIDEO_DOCE_NIVELES_US_WA : VIDEO_DOCE_NIVELES_WA, entrada: puente ? puente.trim() : 'Con gusto. Esta es la estrategia:' },
        };
      }
    } catch (err) {
      console.warn('⚠️ [Conductor] No se pudo dictar NIVELES_01 — sigue al motor:', err);
    }
  }

  // ── 2.355 El «sí» a «¿le muestro las ganancias por la compra de paquetes…?» ─
  // El cierre de la tabla ofrece el segundo botín; el «sí» dicta el texto del
  // GEN5 (Director, 3 sep 2026). Va después de la estrategia, nunca antes. La
  // orden («Juegue con los números…») y la tarjeta son UNA oferta: van juntas.
  if (!vieneDelSimulador && b.aceptaSola && !b.pideSimulador && b.ofrecioSegundaForma) {
    return {
      nodo: '2.355 ganancias por paquetes (GEN5)',
      texto: textoBonoPaquetes(ctx.pais),
      simulador: ctx.simuladorDisponible
        ? { pantalla: 'GEN_MENU', cuerpo: 'Elija el paquete y cuántos se compran por generación, y el resultado sale al instante.', primeraVez: true }
        : undefined,
    };
  }

  // ── 2.36 El «sí» a «¿le muestro cómo se vincula?» pide los datos ───────────
  // Es el cierre de la tabla y del simulador de los 12 Niveles. En la prueba
  // del Director (1 sep, 10:55) el «sí» se fue a un patrón del clasificador y
  // el modelo compuso un «proceso en tres pasos» inventado. Es determinístico:
  // el bloque de los datos, con el Kit nombrado porque el hilo es el de la
  // estrategia. Lo que la persona conteste cae en gestionarCierre, que
  // reconoce el bloque por su encabezado.
  if (!vieneDelSimulador && b.aceptaSola && !b.pideSimulador && b.ofrecioVinculacion) {
    const vacio: DatosRadicacion = { nombre: null, cedula: null, ciudad: null, paquete: null, whatsapp: null };
    return {
      nodo: '2.36 vinculación → datos de la radicación',
      texto: pedirDatos(vacio, ctx.socioNombre, ctx.hiloDoceNiveles, ctx.clavesRadicacion ?? CLAVES_CANAL,
        !!residenciaDeclarada([...historial.filter((m) => m.role === 'user').map((m) => m.content), mensaje])),
    };
  }

  // ── 2.35 El «sí» a la tabla de los niveles se entrega dictado ──────────────
  // El bot cierra ofreciendo «la tabla nivel por nivel» con palabras que él
  // mismo compone, y esa frase no siempre recupera NIVELES_02; sin la tabla en
  // contexto, el modelo INVENTÓ una de doce filas con el dinero al doble.
  const hiloDoce = historial.some((m) => /12 Niveles/i.test(m.content));
  if (!vieneDelSimulador && b.aceptaSola && !b.pideSimulador && b.ofrecioTablaNiveles && hiloDoce) {
    try {
      // Estados Unidos con su tabla de 6 cajas (26 nov 2026, src/lib/doce-niveles-usa.ts).
      // Su simulador: en la web, la presentación de allá; en WhatsApp no va, porque
      // el Flow calcula con cuatro cajas y daría otra cifra.
      const enUS = ctx.pais === 'US';
      const textoUS = enUS ? candadoEstadosUnidos(ID_NIVELES_02) : null;
      const { cuerpo, cierre } = textoUS ? { cuerpo: textoUS, cierre: null } : await leerCandado(ctx.supabase, ctx.tenant, 'arsenal_12_niveles_NIVELES_02');
      if (cuerpo) {
        return {
          nodo: '2.35 NIVELES_02 (tabla nivel por nivel)',
          texto: textoUS ?? `${cuerpo}\n\n${cierre || '¿Le muestro las ganancias por la compra de paquetes empresariales en su sistema?'}`,
          simulador: ctx.simuladorDisponible && !(enUS && ctx.canal === 'whatsapp')
            ? { pantalla: 'NIVELES', cuerpo: 'Y si quiere verlo nivel por nivel en el simulador: elija el nivel y el resultado sale al instante.', primeraVez: true }
            : undefined,
        };
      }
    } catch (err) {
      console.warn('⚠️ [Conductor] No se pudo dictar NIVELES_02 — sigue al motor:', err);
    }
  }

  // ── 2.4 El simulador cuando lo piden, o aceptan la oferta ──────────────────
  // Un Flow completado queda sellado en WhatsApp: la tarjeta muestra el resumen
  // y no vuelve a abrir. Quien está sopesando el proyecto quiere volver a los
  // números — se le manda una tarjeta nueva. `!vieneDelSimulador` es
  // indispensable: el texto que sintetizamos al cerrar el Flow contiene la
  // palabra "simulador".
  if (ctx.simuladorDisponible && !vieneDelSimulador
      && (/simula(dor|r|ci[oó]n)|volver a ver los n[uú]meros|abrir.*n[uú]meros/i.test(mensaje) || b.aceptaSimulador)) {
    // La pantalla inicial hereda de la oferta que la persona aceptó: tras el
    // Kit, la renta al 10%; tras el ejemplo GEN5, los paquetes; tras el de
    // renta, la renta. Solo sin pista abre en el menú.
    const pantalla: PantallaSimulador = /tarifa del Kit/i.test(b.ultimoBot) ? 'RENTA_DIEZ'
      : /12 Niveles|nivel por nivel|distribuidores consumiendo/i.test(b.ultimoBot) ? 'NIVELES'
      : /Generaci[oó]n 1|primera generaci[oó]n|paquetes empresariales|paquetes? ESP-[123]\*? comprados?|Bono GEN5/i.test(b.ultimoBot) ? 'GEN_MENU'
      : /renta estar[ií]a|clientes en cada centro|supuesto modesto/i.test(b.ultimoBot) ? 'RENTA_MENU'
      : 'INICIO';
    // Si llega por el «sí» a una oferta, es la PRIMERA vez que la persona ve la
    // tarjeta y el cuerpo explica qué elegir; «aquí lo tiene de nuevo» es solo
    // para quien lo pide otra vez.
    const primeraVez = b.aceptaSimulador && !/\[Simulador/i.test(b.ultimoBot);
    const cuerpo = !primeraVez
      ? 'Aquí lo tiene de nuevo. Arme el escenario que quiera ver.'
      : pantalla === 'NIVELES' ? 'Elija el nivel y la cifra sale al instante, con los distribuidores que la producen.'
      : pantalla === 'GEN_MENU' ? 'Elija el paquete y cuántos se compran por generación, y el resultado sale al instante.'
      : 'Arme el escenario que quiera ver: el resultado sale al instante.';
    return {
      nodo: `2.4 simulador (${pantalla}${primeraVez ? ', primera vez' : ''})`,
      simulador: { pantalla, cuerpo, primeraVez },
      persistir: `${cuerpo} [Simulador ${primeraVez ? 'enviado' : 'reenviado'}]`,
    };
  }

  // ── 2.37 El «sí» a «¿Le cuento en qué se diferencian…?» va al catálogo ────
  // La tabla del paquete (`tablaPaqueteDictada`, route.ts) y el pie de la foto de
  // las bebidas y de los suplementos cierran ofreciendo las diferencias, y ningún
  // fragmento tenía esa oferta: el «sí» buscaba con ella, el vector traía
  // cualquier cosa (ADV_VAL_03, el porqué del ESP-3) y el modelo componía la
  // diferencia de su cuenta. El 25 oct 2026 escribió «colágeno para la piel y el
  // tejido conectivo, y Cordyceps para el rendimiento físico» y «se acaba el
  // producto y vuelve a pedir» (wa_573114033587, 8:09 a. m.), y esa misma noche
  // «cuidado de la piel desde adentro» a otra persona. La intención del Director
  // (13 sep 2026) era que lo atendiera el catálogo: aquí se le entrega el texto
  // aprobado de la línea, sin modelo. Solo en Colombia: las tablas van en pesos,
  // y fuera de Colombia el precio va en dólares; allá sigue el motor.
  if (!vieneDelSimulador && b.aceptaSola && !b.pideSimulador && ctx.pais === 'CO') {
    const categoria = categoriaDeLasDiferencias(b.cierreBot, b.ultimoBot);
    if (categoria) {
      try {
        const texto = await candadoDeCatalogo(ctx.supabase, ctx.tenant, categoria);
        const plano = (t: string) => t.replace(/[*_>|#]/g, '').replace(/\s+/g, ' ').trim().toLowerCase();
        const apertura = texto ? plano(texto).slice(0, 70) : '';
        const yaLoVio = !!apertura && historial.some((m) => m.role === 'assistant' && plano(m.content).includes(apertura));
        if (texto && !yaLoVio) {
          return { nodo: `2.37 ${categoria.replace('catalogo_productos_', '')} (sí a «en qué se diferencian…»)`, texto };
        }
      } catch (err) {
        console.warn(`⚠️ [Conductor] No se pudo dictar ${categoria} — sigue al motor:`, err);
      }
    }
  }

  // ── 2.44 El «sí» tras las respuestas de salud — dictado ────────────────────
  // Tras el peso («¿le cuento cómo integrarlo en su rutina?») el «sí» tiene un
  // solo destino; el 29 ago el modelo lo compuso con un Clásico a $82.500. Los
  // datos salen de la tabla.
  if (!ctx.socioQueEscribe) {
    const seguimiento = seguimientoSalud(b.ultimoBot, mensaje);
    if (seguimiento) return { nodo: '2.44 seguimiento de salud', texto: seguimiento };
  }

  return null;
}

// ─── Formato para la web ──────────────────────────────────────────────────────

/**
 * Los textos dictados de `wa-*` vienen en el formato de WhatsApp (negrita con
 * UN asterisco). La web muestra Markdown, donde un asterisco es cursiva: se
 * convierte a dos. Idempotente sobre `**negrita**` y sin tocar `_cursiva_`.
 * Solo para textos dictados — el modelo ya escribe Markdown y usa `*cursiva*`
 * a propósito.
 */
export function aFormatoWeb(texto: string): string {
  if (!texto) return texto;
  return texto.replace(/(^|[^*])\*(?!\*)([^*\n]+?)\*(?!\*)/g, '$1**$2**');
}

// ─── 2.25 La foto ─────────────────────────────────────────────────────────────

export interface FotoDictada {
  nodo: string;
  url: string;
  /** El pie: nombre, presentación, precio y registro. Sin declaración de salud. */
  pie: string;
  /** Lo que se le informa al motor si el turno sigue (`whatsapp_foto_enviada`). */
  nombre: string;
  /** El mensaje pidió SOLO la foto: la pregunta de cierre va en el pie y el turno se cierra. */
  cierraTurno: boolean;
  /** El producto de la foto (2.25b); sin él es una línea o el portafolio. */
  producto?: { slug: string; nombre: string };
}

/**
 * La foto de una LÍNEA o del portafolio (2.25a), o la de UN producto (2.25b).
 *
 * Se envía SOLO si la persona la pide y nombra un producto o una línea, o si
 * acepta la oferta con la que el bot cerró: mandarla porque el producto se
 * mencionó convierte la conversación en un catálogo que dispara solo.
 *
 * ⚠️ EL MOTOR NO SABE QUE LA FOTO SALIÓ. Si el mensaje pide solo la foto, el
 * turno se cierra con la pregunta dictada dentro del pie (enviada aparte
 * llegaba ANTES que la imagen); si además pregunta algo, el canal sigue al
 * motor con `pageContext: 'whatsapp_foto_enviada'`.
 *
 * `slugSocio`: quien pide es un SOCIO (11 nov 2026). La pide para reenviarla, así
 * que el pie lleva su enlace y no la pregunta de seguimiento →
 * `pieDeFotoSocio()` en wa-productos.ts.
 */
export function atenderFoto(mensaje: string, historial: Turno[], slugSocio?: string | null): FotoDictada | null {
  const ultimoBot = [...historial].reverse().find((m) => m.role === 'assistant')?.content || '';

  // 2.25a — la línea va ANTES que el producto: «las cápsulas» en plural es la
  // línea; «las cápsulas de ganoderma» es el producto.
  const familiaAceptada = familiaOfrecida(ultimoBot);
  // La oferta de una línea también se acepta con otras palabras (24 sep 2026):
  // a «¿Le muestro las bebidas de la línea?» el Director respondió «Dame una
  // imagen de la línea» y recibió las Cápsulas de Ganoderma, sacadas de una
  // respuesta anterior. Si pide imagen sin nombrar producto ni otra línea, lo
  // que pide es la línea que se le acaba de ofrecer.
  const aceptaConOtrasPalabras = !!familiaAceptada && pideImagen(mensaje)
    && !detectarProducto(mensaje) && (!detectarFamilia(mensaje) || detectarFamilia(mensaje) === familiaAceptada);
  // Tras el portafolio («¿Cuál línea le muestro de cerca?») se elige UNA línea;
  // el portafolio ya lo tiene. «Me interesa iniciar, ¿cómo lo hago, para que los
  // productos lleguen aquí?» se leía como elegir el portafolio y lo recibió dos
  // veces seguidas (24 sep 2026).
  const lineaElegida = preguntoCualLinea(ultimoBot) ? detectarFamilia(mensaje) : null;
  // «Dame una imagen de la línea» sin oferta de por medio: la línea es la de la
  // conversación, la que nombraba el último turno del bot.
  const lineaDelHilo = !familiaAceptada && pideImagen(mensaje) && /\b(la|esa|esta|de\s+la)\s+l[ií]nea\b/i.test(mensaje)
    && !detectarProducto(mensaje) && !detectarFamilia(mensaje) ? familiaDelTexto(ultimoBot) : null;
  // «Sí, ¿y cuánto cuesta el Cordygold?» acepta la oferta Y pregunta otra cosa
  // (14 oct 2026): la imagen sale, sin cerrar el turno, y el motor responde lo
  // demás sabiendo que ya salió. Antes la imagen tapaba la pregunta; sin esto, el
  // modelo componía un resumen del portafolio con categorías que no existen.
  const aceptaYPregunta = !!familiaAceptada && esSiConPregunta(mensaje) && !aceptaConOtrasPalabras;
  const familia = (familiaAceptada && (esAceptacionCorta(mensaje) || aceptaConOtrasPalabras || aceptaYPregunta)) ? familiaAceptada
    : (lineaElegida && lineaElegida !== 'portafolio') ? lineaElegida
    : lineaDelHilo ? lineaDelHilo
    : (pideImagen(mensaje) && !detectarProducto(mensaje)) ? detectarFamilia(mensaje)
    : null;
  if (familia) {
    const vieneDeOferta = (familia === familiaAceptada && !aceptaYPregunta) || preguntoCualLinea(ultimoBot);
    const soloFoto = vieneDeOferta || esSoloPedidoDeImagen(mensaje);
    return {
      nodo: `2.25a foto de la línea ${familia}`,
      url: urlImagenFamilia(familia),
      pie: slugSocio
        ? pieDeFotoSocio(slugSocio, { familia })
        : pieDeFotoFamilia(familia, soloFoto ? FAMILIAS_WA[familia].seguimiento : undefined),
      nombre: FAMILIAS_WA[familia].titulo,
      cierraTurno: soloFoto,
    };
  }

  // 2.25b — el «sí» a «¿le muestro la foto?» es la foto del producto que ese
  // turno nombró; «dame una imagen» a secas toma el producto del hilo.
  const fotoOfrecida = RE_OFERTA_FOTO_PRODUCTO.test(ultimoBot) && esAceptacionCorta(mensaje);
  if (!pideImagen(mensaje) && !fotoOfrecida) return null;
  const producto = fotoOfrecida
    ? detectarProducto(ultimoBot)
    : (detectarProducto(mensaje) ?? cafeGenericoAFoto(mensaje) ?? productoDelHilo(historial));
  if (!producto) return null;

  const soloFoto = esSoloPedidoDeImagen(mensaje);
  let seguimiento: string | undefined;
  if (soloFoto) {
    // ¿Ya se le había explicado este producto? Volver a ofrecérselo sería no
    // estar leyendo el hilo.
    const clave = producto.nombre.toLowerCase().split(' ')[0];
    const yaExplicado = historial.some((m) =>
      m.role === 'assistant' && !m.content.startsWith('[Foto')
      && m.content.length > 200 && m.content.toLowerCase().includes(clave));
    seguimiento = seguimientoFoto(producto, yaExplicado);
  }
  return {
    nodo: `2.25b foto de ${producto.slug}`,
    url: urlImagen(producto),
    pie: slugSocio ? pieDeFotoSocio(slugSocio, { producto }) : pieDeFoto(producto, seguimiento),
    nombre: producto.nombre,
    cierraTurno: soloFoto,
    producto: { slug: producto.slug, nombre: producto.nombre },
  };
}

/** La foto como la muestra la web: la imagen en Markdown y el pie debajo. */
export function fotoParaWeb(foto: FotoDictada): string {
  return `![${foto.nombre}](${foto.url})\n\n${aFormatoWeb(foto.pie)}`;
}

// ─── 2.49 Pide una pieza publicitaria ─────────────────────────────────────────
//
// Patricia (8 sep 2026) pidió «un video publicitario para poner en mis estados
// de WhatsApp» y después «armeme el guión» y «puedes crear una diapositiva»; el
// modelo entregó un guion y cinco diapositivas con «400 compuestos bioactivos
// que tu cuerpo reconoce como propios». Una pieza para publicar sobre un
// suplemento es publicidad —el D. 3249 exige aprobación previa del INVIMA— y el
// filtro de salida está hecho para conversación, no para revisar copy
// publicitario. Decisión del Director (9 sep): Queswa no redacta piezas desde
// WhatsApp —eso será una función del Dashboard para cada distribuidor—; lo que sí
// entrega son las imágenes ya aprobadas: producto, línea y portafolio.
//
// ⚠️ Los verbos toleran la tilde mal puesta: Patricia escribió «Redácta» el 11
// sep 2026 y el patrón —que solo traía `redacta` y `red[aá]ct[ea]me`— no la vio,
// así que su petición de una presentación se fue al vector y volvió como la
// respuesta de «¿qué es CreaTuActivo?». La gente escribe con el pulgar.
//
// El verbo de creación es obligatorio: «¿en qué presentación viene?» es
// producto, y «redácteme un mensaje para mi amigo» es el esqueleto del socio,
// que sigue funcionando. Aplica a prospectos y a socios por igual.
const RE_PIDE_PIEZA =
  /\b(haz|hazme|h[aá]game|h[aá]gamelo|arma|[aá]rm[ea]me|arme|crea|cr[eé][ea]me|red[aá]ct[ae](me|nos)?|escr[ií]b[ae](me|nos)?|dise[ñn]a|dise[ñn][ea]me|genera|gen[eé]r[ea]me|prep[aá]r[ea]me|puedes?\s+(hacer|hacerme|crear|crearme|armar|armarme|redactar|dise[ñn]ar|generar|preparar)|me\s+(haces|armas|creas|redactas|dise[ñn]as|generas|preparas)|necesito|quiero|quisiera|me gustar[ií]a)(?!\s+(ver|mirar|conocer|saber|entender))\b[^.?!]{0,60}?\b(gui[oó]n(es)?|v[ií]deos?|reels?|diapositivas?|slides?|piezas?|flyers?|volantes?|publicidad|anuncios?|posts?|historias? (de|para)|estados? (de|para)|contenido|campa[ñn]a|banner|afiche|cartel|tarjetas? de presentaci[oó]n|folletos?|brochures?|propuestas? (comercial|de proveedur[ií]a|para (restaurantes|tiendas|negocios|empresas))|presentaci[oó]n(es)?)\b/i;

// ── La mitad de EMPRESA de una pregunta mixta (27 sep 2026) ──────────────────
// «¿Gano Excel qué es? ¿qué productos venden?» abre la puerta de WHY_PROD_01 en
// route.ts y el candado responde solo los productos; cuando el mensaje también
// pide qué es la empresa, el backend antepone la línea de credenciales (estatus,
// en hechos). Vive aquí para que `prueba-typos.mts` lo vigile — la persona
// escribe con el pulgar, y «que es gano ecxel» también tiene que abrir.
export const RE_PREGUNTA_EMPRESA_GANO =
  /qu[eé]\s+es\s+(gano\s*e[xc]{1,3}[eé]?ll?|esa?\s+empresa|la\s+empresa)|gano\s*e[xc]{1,3}[eé]?ll?[^.?\n]{0,8}qu[eé]\s+es|qui[eé]n(?:es)?\s+(?:es|son)\s+gano\s*e[xc]{1,3}[eé]?ll?/i;

// ── «¿Esto es multinivel?» se responde con un «sí» (10 oct 2026, Director) ─────
// Es la PREGUNTA por la categoría, no una objeción: abre la puerta de FREQ_40 en
// route.ts. Exige el marco de pregunta («es…», «eso es como…») para no tragarse
// las comparaciones («¿en qué se diferencia del multinivel?», «es mejor que un
// multinivel», «¿por qué esto no es como los multiniveles de antes?»): la puerta
// solo dicta un «Sí.» a una pregunta de sí o no, así que rechaza la pregunta
// abierta y la comparación (ver `siFueraDeLugar`, abajo); esas van al vector, y
// si gana FREQ_40 la redacta el modelo. Quien YA estuvo («trabajé en Herbalife»,
// «ya hice multinivel») lo atiende la puerta de NET_01, que va antes.
// Vive aquí para que `prueba-typos.mts` la vigile: la persona escribe con el pulgar.
const CATEGORIA_MULTINIVEL =
  String.raw`(?:m(?:[uú]l*|l+[uú])t*[ií]\s*-?\s*ni?[vb]e?l+|\bmlm\b|mercadeo\s+(?:en\s+red|mul?ti\S*)|network\s*marketing|redes?\s+de\s+mercadeo|herbalife|amway|omnilife|4\s*life|fuxion|oriflame|yanbal|i[nm]munotec|tiens|\bdxn\b)`;
const RE_FORMA_ES_MULTINIVEL = new RegExp(
  String.raw`\bes\s+(?:(?:un|una|como|tipo|de|esas?|esos?|las?|los?|empresa|compa[ñn][ií]a|negocio|modelo|sistema)\s+){0,3}` + CATEGORIA_MULTINIVEL
  + String.raw`|^\s*[¿?]?\s*(?:y\s+)?(?:esto\s+|eso\s+)?` + CATEGORIA_MULTINIVEL + String.raw`\s*[?¿.!]*\s*$`,
  'i',
);

// ── Un candado que abre con «Sí.» responde una pregunta de sí o no (10 oct 2026) ─
// FREQ_40 abre con «Sí.», y el mismo día de publicarlo ganó por vector «¿en qué
// se diferencia de un multinivel?», «cuál es la diferencia con el multinivel» y
// «¿es mejor que un multinivel?»: el backend le dictaba «Sí. Gano Excel
// distribuye con el modelo de mercadeo en red…» a quien preguntaba EN QUÉ se
// diferencia. DIASPORA_01 («Sí, totalmente…») tiene la misma forma. Ganado por
// vector, un candado así va como MATERIAL cuando la pregunta es abierta o
// compara, y el modelo responde lo que se preguntó con el fragmento delante (la
// diferencia está ahí: la tecnología y quién empieza la conversación). Por su
// puerta se dicta siempre. «Claro que sí» (CLIENTE_VIP_01, COMP_BIN_01) queda
// fuera a propósito: se lee como cortesía y cabe ante cualquier pedido.
const RE_CANDADO_ABRE_CON_SI = /^\s*(?:\*\*)?s[ií]\s*[.,]/i;
// La pregunta abierta empieza por su interrogativo, al comienzo del mensaje o de
// una de sus frases. «¿Esto es multinivel o qué?» NO es abierta: ese «qué» es
// coletilla, y no lo antecede un comienzo de frase.
export const RE_PREGUNTA_ABIERTA =
  /(?:^|[.!?¿¡\n]\s*)(?:(?:y|pero|entonces|bueno|ok|vale|ah)\s*,?\s+)?(?:(?:en|de|con|para|a|por)\s+)?(?:qu[eé]|c[oó]mo|cu[aá]l(?:es)?|cu[aá]nt[oa]s?|por\s*qu[eé]|d[oó]nde|cu[aá]ndo|qui[eé]n(?:es)?)(?![a-záéíóúñ])/i;
export const RE_COMPARACION =
  /d[iíe]?f+[iíe]?[eé]?r[eé]?n\w*|distint\w*|(?:mejor|peor)\s+que|cambi[aoó]\w*|compar\w*|frente\s+a|versus|\bvs\b|a\s+diferencia|no\s+es\s+como|en\s+vez\s+de/i;
export function siFueraDeLugar(cuerpoCandado: string, mensaje: string): boolean {
  return RE_CANDADO_ABRE_CON_SI.test(cuerpoCandado)
    && (RE_PREGUNTA_ABIERTA.test(mensaje) || RE_COMPARACION.test(mensaje));
}

// La puerta de FREQ_40: la forma de la pregunta, y que sea de sí o no.
export const RE_PREGUNTA_ES_MULTINIVEL: Pick<RegExp, 'test'> = {
  test: (t: string) => RE_FORMA_ES_MULTINIVEL.test(t) && !RE_PREGUNTA_ABIERTA.test(t) && !RE_COMPARACION.test(t),
};

// La puerta de la COMPARACIÓN con la categoría, hacia NET_01 («qué cambió»):
// «¿en qué se diferencia de un multinivel?», «¿es mejor que un multinivel?»,
// «¿en qué cambia frente a Herbalife?». Con FREQ_40 como único material el
// modelo rellenaba la diferencia con estereotipos (10 oct 2026).
const RE_CATEGORIA_MULTINIVEL = new RegExp(CATEGORIA_MULTINIVEL, 'i');
export const RE_COMPARA_CON_MULTINIVEL: Pick<RegExp, 'test'> = {
  test: (t: string) => RE_COMPARACION.test(t) && RE_CATEGORIA_MULTINIVEL.test(t),
};

// ── La objeción de PRESUPUESTO no se contesta con un texto dictado (29 sep 2026) ─
// Yesid Triana: «Con el costo de vida disparado, ¿una caja de Ganocafé no afecta
// el presupuesto de una persona en productos de primera necesidad?». El vector
// trajo CLIENTE_VIP_01 con candado y el backend lo dictó sin que el modelo leyera
// el turno: «Claro que sí, y es la puerta más sencilla… ¿Le ayudo a abrir su
// código?». A quien dice que la plata no le alcanza no se le abre un código: se le
// concede la razón. Con esto el candado baja a MATERIAL y el modelo responde con
// la bitácora delante. Una pregunta de precio («¿cuánto cuesta?») NO es objeción
// y sigue dictada. `afecta` solo cuenta pegado a lo que afecta, porque «¿me
// afecta si tengo gastritis?» es salud, no bolsillo.
export const RE_OBJECION_PRESUPUESTO =
  /p[er]{1,3}[eé]*s?u?p[uú]?e?s?t|costo\s+de\s+(la\s+)?vida|canasta|(primera|1\s*era|1ra)\s+necesidad|necesidades\s+b[aá]sicas|salario\s+m[ií]nimo|m[ií]nimo\s+vital|no\s+(me\s+)?alcanza|no\s+tengo\s+(plata|dinero|con\s+qu[eé]|c[oó]mo\s+pagar)|no\s+me\s+queda\s+(plata|dinero)|(muy|demasiado|bastante|algo|re)\s+car[oa]|\b(es|est[aá])\s+car[oa]|(sale|queda|resulta)\s+(muy\s+)?car[oa]|mucha\s+plata|fin\s+de\s+mes|apretad[oa]s?\b|no\s+(lo\s+)?puedo\s+(pagar|costear)|bolsillo|afecta[^.?\n]{0,40}(necesidad|p[er]{1,3}[eé]*s?u?p[uú]?e?s?t|bolsillo|econom|plata|dinero)/i;

// ── El «sí» a VER los paquetes va a la tabla, la diga como la diga (30 sep 2026) ─
// Eduardo Castellanos: el modelo cerró con una oferta propia, «¿Le muestro los
// tres paquetes con los que arranca, para que vea cuál le queda cómodo?». Su
// «listo.» buscó con esa pregunta, y sus palabras —«con los que arranca», «cuál
// le queda cómodo»— son las del índice de FREQ_30 (0.701 contra 0.626 de FREQ_03).
// Se dictó «¿Con cuál arranca?» sin haber mostrado ningún paquete, y la persona
// tuvo que corregirnos. Ofrecer VER los paquetes tiene un solo destino: la tabla.
// Lo usa la puerta de FREQ_03 en route.ts, que se evalúa sobre la oferta anclada.
// Y «las cuatro opciones» a secas (24 oct 2026): «¿Le muestro las cuatro opciones
// para que elija la que le resulte cómoda hoy?», también del modelo; el número
// es lo que la ata a las formas de empezar, y las de pago quedan fuera.
export const RE_OFERTA_VER_PAQUETES =
  /(muestro|presento|ense[ñn]o|comparto|paso|detallo)\s+(los|las)\s+(tres\s+|3\s+|cuatro\s+|4\s+)?(paquetes|formas\s+de\s+(empezar|iniciar|arrancar|entrar)|opciones\s+(de|para)\s+(empezar|iniciar|arrancar))|(muestro|presento|ense[ñn]o|comparto|paso|detallo)\s+las\s+(tres|3|cuatro|4)\s+opciones(?!\s+de\s+pago)/i;

// ── 2.50 Cuánto hay que mover para que la comisión cubra la compra (30 sep 2026) ─
// Yesid Triana: «¿Cuánto necesita de ingresos una persona para consumir semanal
// una caja de Ganocafé 3x1, o 4 cajas mensuales?». El modelo inventó «30 sobres»
// y una regla del 10% del ingreso. Director: la pregunta literal se responde sola
// —lo que vale la caja—; la de fondo es cuánto hay que mover para que el negocio
// la pague. El nodo responde las dos con las tablas del simulador
// (`textoCubrirCompra`, texto aprobado). Tres condiciones a la vez, para no
// tragarse «¿cuánto cuesta la caja?» (precio), «¿cuántas cajas compro al mes?»
// (COMP_PV_09) ni «¿cuánto se gana por caja?» (compensación):
//   1. cuánto + necesitar/tener que/deber + ganar/vender/mover/ingresos
//   2. una caja, las cajas, la compra o el consumo del mes
//   3. para consumir / comprar / pagar / cubrir
// Solo Colombia: fuera no hay precio de la caja en otra moneda.
const RE_CUANTO_HAY_QUE_MOVER =
  /cu[aá]nt[oa]s?\b[^?.]{0,25}?(ne[cs]e?[cs]it|tengo\s+que|tiene\s+que|tendr[ií]a\s+que|hay\s+que|debo|debe|deber[ií]a|toca)[^?.]{0,40}?(ganar|generar|vender|mover|ingres|facturar|producir)|con\s+cu[aá]nto\s+(volumen\s+|producto\s+|puntos\s+)?(se\s+|me\s+)?(paga|cubre)/i;
const RE_LA_COMPRA = /\bcajas?\b|compra\s+(mensual|del\s+mes)|consumo\s+(mensual|del\s+mes|semanal)|\b50\s*pv\b/i;
const RE_PARA_PAGARLA =
  /\bpa(ra)?\s+(consumir|comprar|pagar|cubrir|costear|tomar|sostener|mantener|que\s+(el\s+negocio|la\s+comisi[oó]n|el\s+sistema)\s+(me\s+|le\s+|se\s+)?(pague|cubra))|\bse\s+(paga|cubre)\b|\bme\s+(pague|cubra)\b/i;

export function preguntaCuantoCubreLaCompra(mensaje: string): boolean {
  // Sin tildes: «vénder», «págar» y «cája» son el pulgar, no otra pregunta.
  const t = (mensaje || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  return RE_CUANTO_HAY_QUE_MOVER.test(t) && RE_LA_COMPRA.test(t) && RE_PARA_PAGARLA.test(t);
}

export function atenderCubrirCompra(mensaje: string, pais: PaisConductor, socioQueEscribe = false): RespuestaConductor | null {
  if (socioQueEscribe || pais !== 'CO' || !preguntaCuantoCubreLaCompra(mensaje)) return null;
  const caja = PRODUCTOS_WA.find((p) => p.slug === 'ganocafe-3-en-1');
  if (!caja?.precioCOP) return null;
  return { nodo: '2.50 cuánto hay que mover para cubrir la compra', texto: textoCubrirCompra(caja.precioCOP, caja.nombre) };
}

// ── «Me inscribí una vez» es quien ya tuvo código, no un empresario (30 sep 2026) ─
// Eduardo Castellanos: «Yo me inscribí en una ocasión pero no desarrollé el
// negocio». El vector dio ADV_OBJ_02 (0.575), con candado, y le dictó «Usted ya
// logró lo más difícil: que su negocio funcione» a quien acababa de decir que no
// le funcionó. NET_02 («si en su momento no despegó como quería…») estaba a
// 0.547. Lo usa la puerta de NET_02 en route.ts, junto a «tuve código».
export const RE_YA_SE_INSCRIBIO =
  /\bme\s+(inscrib[ií]|registr[eé]|afili[eé]|vincul[eé])\s+(en\s+una\s+ocasi[oó]n|una\s+vez|alguna\s+vez|antes|hace\s+(un|una|unos|unas|varios|varias|mucho|dos|tres|cuatro|cinco|\d+))|\bya\s+me\s+hab[ií]a\s+(inscrito|registrado|afiliado|vinculado)|\b(estuve|fui)\s+(inscrit|afiliad|registrad|vinculad)[oa]/i;

export const TEXTO_NO_PIEZAS =
  'Eso no lo hago por aquí: una pieza para publicar sobre los productos tiene reglas propias, y las que existen ya están hechas y aprobadas. ' +
  'Lo que sí le mando ahora mismo es la imagen del portafolio, o la de cualquier línea o producto, tal cual la usa el equipo. ' +
  '¿Le mando la del portafolio?';

/**
 * Al SOCIO, el material para publicar no sale por WhatsApp: está en su Centro de
 * Mando, y al compartirlo desde ahí sale con su enlace (Director, 7 dic 2026: «no me gusta la idea de que
 * los distribuidores usen WhatsApp para ellos, prefiero que sea en el Dashboard»).
 * Tres textos aprobados ese día: A nombra los productos (`textoPiezasEnCentroDeMando`),
 * B no nombra ninguno, C es para quien insiste en recibirlos por aquí.
 */
export const URL_BIENESTAR_DASHBOARD = 'https://queswa.app/centro-de-expansion?tab=bienestar';

export const TEXTO_NO_PIEZAS_SOCIO =
  'Sus flyers, imágenes y videos para publicar están en su Centro de Mando, y al compartirlos salen con su enlace:\n' +
  URL_BIENESTAR_DASHBOARD + '\n\n' +
  'Elija el producto y compártalo desde ahí. Si no encuentra lo que busca, me escribe.';

export const TEXTO_PIEZAS_SOCIO_INSISTE =
  'Por aquí no se los mando: desde su Centro de Mando salen con su enlace, que es lo que hace que el pedido quede a su nombre. ' +
  'Este es el acceso directo:\n' + URL_BIENESTAR_DASHBOARD;

/** A: el enlace de cada producto abre su flyer ya generado en el Dashboard. */
export function textoPiezasEnCentroDeMando(productos: { slug: string; nombre: string }[]): string {
  const enlace = (slug: string) => `${URL_BIENESTAR_DASHBOARD}&producto=${slug}`;
  const nombres = productos.length === 1 ? productos[0].nombre
    : productos.slice(0, -1).map((p) => p.nombre).join(', ') + ' y ' + productos[productos.length - 1].nombre;
  const enlaces = productos.length === 1 ? enlace(productos[0].slug)
    : productos.map((p) => `${p.nombre}: ${enlace(p.slug)}`).join('\n');
  return `Sus flyers de ${nombres} están listos en su Centro de Mando; al compartirlos salen con su enlace, para que quien los vea pueda pedir:\n` +
    enlaces + '\n\n' +
    (productos.length === 1 ? 'Ábralo y compártalo desde ahí.' : 'Abra cada uno y compártalo desde ahí.');
}

export function detectarPidePieza(texto: string): boolean {
  if (!RE_PIDE_PIEZA.test(texto || '')) return false;
  // ⚠️ «Presentación» tiene dos sentidos y solo uno es una pieza. Cuando el
  // mensaje nombra un producto es el ENVASE —«necesito la presentación del
  // Ganocafé»—, y ahí responde el catálogo. Sin producto es material para
  // publicar: «una presentación sugestiva que atraiga la curiosidad» (Patricia,
  // 11 sep 2026), que hasta hoy pasaba de largo porque el patrón exigía un
  // calificador detrás (comercial, para, en canva…).
  if (/presentaci[oó]n/i.test(texto) && detectarProducto(texto)) {
    return /\b(gui[oó]n|v[ií]deo|reel|diapositiva|slide|pieza|flyer|volante|publicidad|anuncio|post|campa[ñn]a|banner|afiche|cartel|folleto|brochure)/i.test(texto);
  }
  return true;
}

// Una invitación o un texto dirigido a un PÚBLICO —dueños de restaurantes,
// tiendas naturistas, «la gente», sus estados— es una pieza, no un mensaje para
// alguien (Patricia, 9 sep 2026: «una invitación… que llame la atención a dueños
// de restaurantes y tiendas naturistas»). «Redácteme un mensaje para mi amigo» y
// «algo para varios contactos» siguen siendo el esqueleto del socio.
const RE_PIDE_PIEZA_PUBLICO =
  /\b(invitaci[oó]n(es)?|texto|mensaje|gui[oó]n|escrito)\b[^.?!]{0,90}?\b(due[ñn][oa]s? de|restaurantes?|tiendas?|naturistas?|empresas|negocios|p[uú]blico|la gente|mis estados|redes sociales|instagram|facebook|tiktok)\b/i;

// Lo que nombra una pieza sin verbo de creación: es la repregunta natural tras la
// negativa («un guion general que hable de los beneficios»). Sola no dispara nada;
// solo cuenta cuando el turno anterior fue justamente la negativa.
const RE_NOMBRA_PIEZA =
  /\b(gui[oó]n(es)?|v[ií]deos?|reels?|diapositivas?|slides?|piezas?|flyers?|volantes?|publicidad|anuncios?|posts?|contenido|campa[ñn]a|banner|afiche|cartel|tarjetas? de presentaci[oó]n|folletos?|brochures?)\b/i;

export const TEXTO_NO_PIEZAS_OTRA_VEZ =
  'Tampoco ese: cualquier texto para publicar sobre los productos sale por el mismo camino, ya revisado. ' +
  'Lo que sí tengo listo son las imágenes aprobadas. ¿Le mando la del portafolio?';

export function detectarPidePiezaPublico(texto: string): boolean {
  return RE_PIDE_PIEZA_PUBLICO.test(texto || '');
}

/**
 * El SOCIO pide un flyer o una pieza de productos (30 nov 2026; Dashboard desde el
 * 7 dic 2026). Tadys: «quiero un flyer de ganas chocolate y de mocha rico». Hasta
 * el 7 dic recibía la foto de cada producto por aquí; ahora recibe el enlace de
 * cada flyer en su Centro de Mando (A), o el de Bienestar si no nombra producto
 * (B, en `atenderPidePieza`). Si ya se lo dijimos e insiste, C. Al prospecto no le
 * toca nada de esto.
 */
const RE_PIEZA_IMAGEN = /\b(flyers?|fl[aá]yer|volantes?|piezas?|afiches?|carteles?|banners?|posts?|publicaci[oó]n(es)?|historias?|estados?|im[aá]gen(es)?|fotos?|publicidad)\b/i;
const RE_PIEZA_TEXTO = /\b(gui[oó]n(es)?|v[ií]deos?|reels?|diapositivas?|slides?|textos?|mensajes?|copys?)\b/i;
// «Mándemelos por aquí», «por WhatsApp»: el socio que ya recibió A o B y los quiere acá.
const RE_LOS_QUIERE_POR_AQUI = /\bpor\s+(aqu[ií]|ac[aá]|whats?app|wasap|este\s+medio)\b|\b(m[aá]nd|envi|env[ií]|p[aá]s)[aeá](me)?(l[oa]s?)\b/i;

/** ¿El turno anterior del bot fue A, B o C? */
export function yaLeDijoCentroDeMando(ultimoBot: string): boolean {
  return ultimoBot.includes(URL_BIENESTAR_DASHBOARD);
}

export function atenderPiezaDeProductosSocio(mensaje: string, ultimoBot = ''): RespuestaConductor | null {
  const m = mensaje || '';
  if (yaLeDijoCentroDeMando(ultimoBot)
    && (RE_LOS_QUIERE_POR_AQUI.test(m) || detectarPidePieza(m) || RE_NOMBRA_PIEZA.test(m) || pideImagen(m))) {
    return { nodo: '2.49c el socio insiste en recibir las piezas por WhatsApp', texto: TEXTO_PIEZAS_SOCIO_INSISTE };
  }
  if (!RE_PIEZA_IMAGEN.test(m) || RE_PIEZA_TEXTO.test(m)) return null;
  if (!detectarPidePieza(m) && !pideImagen(m)) return null;
  // Cada tramo entre «y», comas u «o» nombra a lo sumo un producto.
  const productos = [...new Map(
    m.split(/,|;|\s+y\s+|\s+e\s+|\s+o\s+|\s+junto\s+con\s+|\s+adem[aá]s\s+de\s+/i)
      .map((tramo) => detectarProducto(tramo))
      .filter((p): p is NonNullable<typeof p> => !!p)
      .map((p) => [p.slug, p] as const),
  ).values()].slice(0, 3);
  if (productos.length) {
    return { nodo: `2.49b pieza del socio: su Centro de Mando (${productos.map((p) => p.slug).join(', ')})`, texto: textoPiezasEnCentroDeMando(productos) };
  }
  // Una línea sin producto, o «un flyer» a secas: B.
  return { nodo: '2.49b pieza del socio: su Centro de Mando', texto: TEXTO_NO_PIEZAS_SOCIO };
}

/**
 * Al SOCIO, la foto que pide tampoco sale por WhatsApp (Director, 7 dic 2026:
 * «córtalo»). Un producto → A, con el enlace de su flyer; una línea o el
 * portafolio → B. El turno se cierra con el texto, aunque el mensaje traiga otra
 * pregunta: si siguiera al motor, el hilo no guardaría el enlace y C no sabría
 * que ya se lo dijimos.
 */
export function centroDeMandoEnLugarDeFoto(foto: Pick<FotoDictada, 'nodo' | 'producto'>): RespuestaConductor {
  return {
    nodo: `${foto.nodo} → socio: su Centro de Mando`,
    texto: foto.producto ? textoPiezasEnCentroDeMando([foto.producto]) : TEXTO_NO_PIEZAS_SOCIO,
  };
}

export function atenderPidePieza(mensaje: string, ultimoBot = '', socio = false): RespuestaConductor | null {
  if (detectarPidePieza(mensaje) || detectarPidePiezaPublico(mensaje)) {
    // Al socio: su Centro de Mando (B), y si ya se lo dijimos, C.
    if (socio) return yaLeDijoCentroDeMando(ultimoBot)
      ? { nodo: '2.49c el socio insiste en recibir las piezas por WhatsApp', texto: TEXTO_PIEZAS_SOCIO_INSISTE }
      : { nodo: '2.49 pide una pieza publicitaria (socio)', texto: TEXTO_NO_PIEZAS_SOCIO };
    const yaDijoQueNo = ultimoBot.startsWith(TEXTO_NO_PIEZAS.slice(0, 40));
    return { nodo: '2.49 pide una pieza publicitaria', texto: yaDijoQueNo ? TEXTO_NO_PIEZAS_OTRA_VEZ : TEXTO_NO_PIEZAS };
  }
  // La repregunta sin verbo, justo después de la negativa.
  if (ultimoBot.startsWith(TEXTO_NO_PIEZAS.slice(0, 40)) && RE_NOMBRA_PIEZA.test(mensaje || '')) {
    return { nodo: '2.49 pide una pieza publicitaria (repregunta)', texto: TEXTO_NO_PIEZAS_OTRA_VEZ };
  }
  return null;
}

// ─── 2.51 Quien ya es distribuidor (8 oct 2026) ──────────────────────────────
//
// Tres personas distintas dicen casi lo mismo, y Queswa las confundía:
//   · quien está ACTIVO en Gano Excel con otro equipo — entre líneas de Gano se
//     respeta el equipo de cada quien: no se le capacita, no se le guía y no se
//     le venden paquetes (Director, 8 oct 2026);
//   · quien TUVO código de Gano Excel y quiere reactivarlo — NET_02, por su puerta;
//   · quien es distribuidor de OTRA compañía — bienvenido: NET_01, por la puerta
//     de las marcas.
// Aldo Moller (6 oct 2026) escribió «ya soy distribuidor o socio. tengo mi
// codigo» sin decir de qué compañía; el modelo supuso, le siguió vendiendo y
// terminó confirmándole el ESP-3. Si no lo dice, se le pregunta.
//
// Los textos los aprobó el Director el 8 oct 2026. Del primero quitó a propósito
// una frase sobre no capacitar a otros equipos: «la frase debe ser más amable».
// Ese respeto se cumple en el comportamiento (`distribuidor_otro_equipo` en la
// ficha, que el motor lee), no se anuncia.

export const TEXTO_CODIGO_DE_QUE_COMPANIA =
  'Qué bueno: entonces ya conoce el mercadeo en red por dentro.\n\n¿Su código es de Gano Excel?';

export const TEXTO_DISTRIBUIDOR_GANO =
  'Qué bueno: entonces ya conoce Gano Excel por dentro, y sabe que los productos y la empresa son reales.\n\n¿Qué inquietud quiere que le ayude a resolver?';

export const TEXTO_CAMBIO_DE_EQUIPO =
  'Los cambios de equipo los define Gano Excel con sus propias reglas, y esa conversación es entre usted y la oficina de Gano Excel de su país.\n\n'
  + 'Si en algún momento queda libre de elegir equipo y decide conocer el nuestro, aquí tiene las puertas abiertas.';

/**
 * Un socio NUESTRO que escribe desde un número que Queswa no reconoce (Director,
 * 8 oct 2026). No se le manda a vincular el WhatsApp: el Director retiró ese
 * botón de queswa.app el 13 sep 2026 —el socio habla con Queswa dentro de la app,
 * y WhatsApp es la vía de sus prospectos—. Al equipo le llega un aviso por si hay
 * que atar ese número a su cuenta (`scripts/vincular-huella-a-socio.mts`).
 */
export const TEXTO_SOCIO_NO_RECONOCIDO =
  'Qué bien: entonces es del equipo. Como socio, me encuentra en queswa.app con su cuenta: ahí ya sé quién es y tengo más herramientas para usted.';

export const TEXTO_CAPACITACION_OTRO_EQUIPO =
  'Eso se lo acompaña mejor su propio equipo, que conoce su caso. Aquí con gusto le resuelvo lo de los productos y lo de la compañía.';

/** Otras compañías de mercadeo en red. La misma lista de la puerta de NET_01, más algunas. */
export const RE_OTRA_COMPANIA = /herbalife|amway|omnilife|4\s?life|fuxion|oriflame|yanbal|i[nm]munotec|tiens|\bdxn\b|\bnatura\b|\bavon\b|jeunesse|isagenix|young\s+living|doterra|forever\s+living|nu\s?skin|usana|unicity|mary\s+kay|arbonne|melaleuca/i;
const RE_GANO = /\bg(?:[aá]n+|na)o\b|gano\s*excel|ganoexcel/i;
// Pasado: lo atiende NET_02 (reactivar).
const RE_CODIGO_PASADO = /\b(tuve|ten[ií]a|fui|estuve|hice)\b[^.?]{0,30}\b(c[oó]d[ií]go|distrib|gano)|reactiv/i;
// Quien acaba de radicar pregunta «¿cuándo tengo mi código?»: eso no es tenerlo.
export const RE_TENGO_CODIGO = /(?<!(cu[aá]ndo|c[oó]mo|d[oó]nde|qu[eé]|ya)\s+)\bt(?:[eé]n+g?|neg)o\s+(mi|un|el)\s+c(?:[oó]d+[ií]?g|do[ií]g)o\b/i;
// «Soy distribuidor» SOLO, sin un «de alimentos» detrás: el que distribuye otros
// productos no es de esta conversación.
const RE_SOY_DISTRIBUIDOR_SOLO = /\b(ya\s+)?soy\s+(distrib[a-z]*|soci[oa])(?=\s*(?:[.,;!]|$|\s+o\s+|\s+y\s+))/i;
// Activo en Gano Excel, dicho con la compañía.
export const RE_ACTIVO_EN_GANO = /\b(ya\s+)?(soy|estoy|trabajo|milito)\s+(distrib[a-z]*\s+|soci[oa]\s+|activ[oa]\s+)?(de|en|con)\s+g(?:[aá]n+|na)o\b|\b(tengo|manejo)\s+(mi\s+|un\s+)?(c(?:[oó]d+[ií]?g|do[ií]g)o|equipo|red|l[ií]nea)\s+(de|en|con)\s+g(?:[aá]n+|na)o\b|\bc(?:[oó]d+[ií]?g|do[ií]g)o\s+(es\s+)?de\s+g(?:[aá]n+|na)o\b|\botro\s+equipo\s+de\s+g(?:[aá]n+|na)o\b|\bg(?:[aá]n+|na)o\b[^.?]{0,25}\botro\s+equipo\b/i;
export const RE_CAMBIO_DE_EQUIPO = /\b(cambiar(me)?|p(?:[aá]s+|sa)a?r(me)?|trasladar(me)?|mover(me)?)\s+(de|a|al|a\s+su|a\s+tu|a\s+este)\s+(equipo|l[ií]nea|patrocinador)|\bcambio\s+de\s+(equipo|l[ií]nea|patrocinador)\b|\bme\s+puedo\s+(pasar|cambiar)\s+(a|al|de|con)\b/i;
// Dice que es de NUESTRO equipo. «creatuactivo» o Luis bastan; otro nombre se
// verifica contra los socios (`esSocioNuestro`): «soy del equipo de Juan» puede
// ser de otra línea.
const RE_DE_LA_CASA = /creatu\s*activo|\b(equipo|l[ií]nea|grupo)\s+de\s+luis\b|\bcabrejo\b|\bsoy\s+(soci[oa]|distrib[a-z]*)\s+de\s+ustedes\b|\bsoy\s+de\s+ustedes\b|\b(de|en)\s+(este|su)\s+(mismo\s+)?equipo\b/i;
const RE_NOMBRA_PATROCINADOR = /\b(?:equipo|l[ií]nea|grupo)\s+de\s+([\p{L}]+(?:\s+[\p{L}]+)?)|\bmi\s+patrocinador[a]?\s+(?:es\s+)?([\p{L}]+(?:\s+[\p{L}]+)?)|\bme\s+(?:inscribi[oó]|afili[oó]|vincul[oó]|patrocin[oó])\s+([\p{L}]+(?:\s+[\p{L}]+)?)/iu;
const RE_PIDE_CAPACITACION = /capacit|ens[eé][ñn]|(c[oó]mo|qu[eé])\s+(hago|hacer|puedo\s+hacer|debo\s+hacer)\s+(para\s+)?(crecer|desarrollar|construir|armar|duplicar)|estrategia\s+para\s+(mi|crecer)|c[oó]mo\s+(recluto|consigo\s+(gente|distribuidores|socios))/i;

/**
 * ¿Este nombre es de un socio nuestro? Por el nombre visible de su canal, con las
 * dos primeras palabras (la misma red de respaldo que `resolverPatrocinador`).
 * Una sola palabra no alcanza: «Juan» es de todos.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function esSocioNuestroPorNombre(supabase: any, nombre: string): Promise<boolean> {
  const limpio = (nombre || '').trim().split(/\s+/).slice(0, 2).join(' ');
  if (limpio.split(' ').length < 2) return false;
  try {
    const { data } = await supabase.from('constructor_slugs').select('constructor_id').ilike('display_name', `${limpio}%`).limit(1);
    return Array.isArray(data) && data.length > 0;
  } catch {
    return false;
  }
}

export interface ContextoDistribuidor {
  mensaje: string;
  historial: Turno[];
  /** La ficha ya dice que es distribuidor activo de otro equipo de Gano Excel. */
  yaMarcado: boolean;
  socioQueEscribe?: boolean;
  /** ¿Este nombre es de un socio nuestro? (display_name de constructor_slugs). */
  esSocioNuestro?: (nombre: string) => Promise<boolean>;
}

/**
 * 2.51 — quien ya es distribuidor. Devuelve el texto aprobado, o null para que
 * siga el turno (otra compañía, código viejo o nada de esto).
 */
export async function atenderDistribuidorActivo(ctx: ContextoDistribuidor): Promise<RespuestaConductor | null> {
  if (ctx.socioQueEscribe) return null;
  const m = (ctx.mensaje || '').trim();
  if (!m) return null;
  const ultimoBot = [...ctx.historial].reverse().find((t) => t.role === 'assistant')?.content ?? '';
  const marcar = { distribuidor_otro_equipo: true, distribuidor_otro_equipo_desde: new Date().toISOString() };

  // 2.51e — es de NUESTRO equipo y su número no está registrado. Se mira cuando
  // el hilo ya va por aquí (se le preguntó o se le respondió como distribuidor),
  // o cuando lo dice de entrada con creatuactivo o con Luis.
  const enEsteHilo = ctx.yaMarcado || /¿Su código es de Gano Excel\?|ya conoce Gano Excel por dentro/.test(ultimoBot);
  if (enEsteHilo || /creatu\s*activo/i.test(m)) {
    let deLaCasa = RE_DE_LA_CASA.test(m);
    const nombrado = RE_NOMBRA_PATROCINADOR.exec(m);
    const nombre = (nombrado?.[1] || nombrado?.[2] || nombrado?.[3] || '').trim();
    if (!deLaCasa && nombre && ctx.esSocioNuestro) {
      try { deLaCasa = await ctx.esSocioNuestro(nombre); } catch { /* sin respuesta: no se asume */ }
    }
    if (deLaCasa) {
      return {
        nodo: '2.51e dice ser socio nuestro (número no registrado)',
        texto: TEXTO_SOCIO_NO_RECONOCIDO,
        marcarFicha: { distribuidor_otro_equipo: false, dice_ser_socio: true },
        avisarAlEquipo: {
          titulo: '🪪 Dice ser socio y su número no está registrado',
          cuerpo: `Escribió: «${m.slice(0, 140)}». Si es socio, vincule ese número a su cuenta.`,
        },
      };
    }
  }

  // 2.51c — el cambio de equipo: lo define Gano Excel, y la decisión es suya.
  if (RE_CAMBIO_DE_EQUIPO.test(m)) return { nodo: '2.51c pregunta por cambiarse de equipo', texto: TEXTO_CAMBIO_DE_EQUIPO };

  // 2.51d — ya marcado como de otro equipo, pide que le enseñen a desarrollar su negocio.
  if (ctx.yaMarcado && RE_PIDE_CAPACITACION.test(m)) {
    return { nodo: '2.51d distribuidor de otro equipo pide capacitación', texto: TEXTO_CAPACITACION_OTRO_EQUIPO };
  }

  // Otra compañía o código viejo: tienen su respuesta en el arsenal.
  if (RE_OTRA_COMPANIA.test(m) || RE_CODIGO_PASADO.test(m)) return null;

  // 2.51b — la respuesta a «¿Su código es de Gano Excel?».
  if (ultimoBot.includes('¿Su código es de Gano Excel?')) {
    if (/^\s*no\b/i.test(m)) return null; // otra compañía: el motor y la puerta de las marcas
    if (esAceptacion(m) || RE_GANO.test(m)) {
      return { nodo: '2.51b su código es de Gano Excel', texto: TEXTO_DISTRIBUIDOR_GANO, marcarFicha: marcar };
    }
    return null;
  }

  // Ya se le respondió como distribuidor: no se repite la bienvenida.
  if (ctx.yaMarcado || ctx.historial.some((t) => t.role === 'assistant' && t.content.includes('ya conoce Gano Excel por dentro'))) return null;

  // «¿Por qué con ustedes y no con otro equipo de Gano Excel?» es una comparación,
  // no alguien que ya está activo (2 nov 2026): `RE_ACTIVO_EN_GANO` toma cualquier
  // «otro equipo de Gano», y esa pregunta recibía la bienvenida del distribuidor y
  // quedaba marcada en la ficha. La responde FREQ_14, por su puerta en el motor.
  if (preguntaPorQueConUstedes(m)) return null;

  // 2.51a — activo en Gano Excel, dicho con la compañía.
  if (RE_ACTIVO_EN_GANO.test(m)) return { nodo: '2.51a distribuidor activo de Gano Excel', texto: TEXTO_DISTRIBUIDOR_GANO, marcarFicha: marcar };

  // 2.51 — dice que ya es distribuidor y no de qué compañía: se pregunta.
  if (RE_TENGO_CODIGO.test(m) || RE_SOY_DISTRIBUIDOR_SOLO.test(m)) {
    if (ctx.historial.some((t) => t.role === 'assistant' && t.content.includes('¿Su código es de Gano Excel?'))) return null;
    return { nodo: '2.51 ya es distribuidor, ¿de qué compañía?', texto: TEXTO_CODIGO_DE_QUE_COMPANIA };
  }
  return null;
}

// ─── 2.46 → 2.48 Los nodos del socio ──────────────────────────────────────────

/**
 * ¿El último turno del bot OFRECIÓ conectar a la persona con alguien? Se
 * reconoce por la forma —«¿le sirve que lo comunique con alguien del equipo?»,
 * «¿quiere que le avise al socio?»— y solo si esa oferta es la pregunta con la
 * que cierra. Un «sí» a eso es pedir una persona.
 *
 * ⚠️ «al equipo» es la contracción de «a el equipo», y el patrón pedía «el
 * equipo» completo: «¿Quiere que le avise al equipo para que le envíe el
 * catálogo canadiense?» no se reconocía. Aldo (6 oct 2026) dijo «si porfa», el
 * aviso no salió, y el modelo escribió tres veces «le aviso al equipo».
 */
export function botOfrecioPersona(ultimoBot: string): boolean {
  const cierre = (ultimoBot || '').trim().split('\n').filter(Boolean).pop() ?? '';
  return /\?\s*$/.test(cierre)
    // «comuniQue» lleva q: el tallo es comuni[cq].
    && (/(comuni[cq]|conect|pas[aáe]r?l[oa]|aviso?|avis[ae]|contact)[a-záéíóúñ]*\s+(con\s+|a\s+|al\s+)?(alguien|una persona|un asesor|una asesora|(el\s+)?equipo|(el |la )?soci[oa]|[a-záéíóúñ]+,?\s+del equipo)/i.test(cierre)
      // 22 nov 2026: «¿Le paso su información de contacto?» y «¿Le digo al equipo
      // que es por la reunión…?» — el «sí» caía al modelo y no salía aviso.
      || /le paso (su|el) (informaci[oó]n de )?(contacto|n[uú]mero|whatsapp)|le (digo|comento|cuento|transmito) al equipo/i.test(cierre));
}

export interface ContextoSocio {
  mensaje: string;
  historial: Turno[];
  socio: SocioPedido | null;
  /** Nombre corto del prospecto, para el aviso al socio. */
  nombreProspecto?: string;
  /** El teléfono en WhatsApp; en la web, la huella del navegador. */
  contacto: string;
  /** Ya hay un pedido cargado en el hilo (solo WhatsApp lo lleva). */
  hayPedido: boolean;
  /** El país (27 nov 2026): el del pedido, o en el motor el de quien escribe; 'XX' = ni Colombia ni Estados Unidos. Sin él, Colombia. */
  pais?: PaisConductor;
  socioQueEscribe?: boolean;
  /**
   * El turno anterior fue un pedido de datos de la radicación. Lo que la
   * persona conteste es para el trámite, aunque diga «envío» o «dirección»:
   * el 24 sep 2026 el Director respondió «35261707, para envio a Villavicencio»
   * a «¿Cuál es su número de identificación?», el nodo de envíos se quedó con
   * el turno por la palabra «envio», y la cédula nunca se registró.
   */
  radicacionAbierta?: boolean;
}

/**
 * «Quiero hablar con una persona» (2.46) · el envío (2.47) · las sedes (2.48).
 * En el mismo orden del webhook. Un socio que escribe no entra a ninguno, salvo
 * a las sedes (2.48s), que lo llevan a queswa.app.
 */
export async function atenderSocio(ctx: ContextoSocio): Promise<RespuestaConductor | null> {
  // 2.48s — El socio que pregunta por las oficinas: las direcciones viven en
  // queswa.app (Director, 5 dic 2026), donde le salen las de su país.
  if (ctx.socioQueEscribe) {
    return detectarSocioPideSede(ctx.mensaje)
      ? { nodo: '2.48s sedes al socio (en queswa.app)', texto: TEXTO_SEDES_SOCIO }
      : null;
  }
  const { mensaje, historial, socio } = ctx;
  const ultimoBot = [...historial].reverse().find((m) => m.role === 'assistant')?.content ?? '';

  // 2.46b — Las charlas de Luis (21 sep 2026): dónde viven y aviso al socio.
  if (detectarPreguntaCharla(mensaje)) {
    const ultimoUsuario = [...historial].reverse().find((m) => m.role === 'user')?.content ?? '';
    await avisarPidePersona(ctx.contacto, ctx.nombreProspecto, socio, ultimoUsuario);
    return { nodo: '2.46b pregunta por las charlas (socio y equipo avisados)', texto: respuestaCharla(socio) };
  }

  // 2.46 — Hasta el 27 ago el modelo escribía «le aviso al socio» y no pasaba nada.
  // Y hasta el 9 sep el «ok» a la OFERTA de conectarla tampoco: el bot preguntaba
  // «¿le sirve que lo comunique con alguien del equipo?», Liliana decía «Ok», y el
  // modelo escribía «le aviso al equipo» sin que saliera aviso. La oferta se
  // reconoce por su forma, igual que la del catálogo.
  if (detectarPidePersona(mensaje) || (botOfrecioPersona(ultimoBot) && esAceptacion(mensaje))) {
    const ultimoUsuario = [...historial].reverse().find((m) => m.role === 'user')?.content ?? '';
    await avisarPidePersona(ctx.contacto, ctx.nombreProspecto, socio, ultimoUsuario);
    return { nodo: '2.46 pide una persona (socio y equipo avisados)', texto: respuestaPersona(socio) };
  }

  // Con la radicación abierta, lo que la persona escribe son sus datos: el
  // envío y las sedes esperan (ver `radicacionAbierta`).
  if (ctx.radicacionAbierta) return null;

  // 2.47 — El envío lo coordina con el socio, por su nombre.
  // ⚠️ Salvo que la persona esté FUERA del país (24 sep 2026): a «¿me llegaría el
  // producto a Inglaterra?» este nodo respondió «Servientrega, llega de un día
  // para otro». Quien vive fuera recibe el producto en una dirección del país
  // por el que se registra; eso lo responde el motor con DIASPORA_03 y la
  // bitácora, que saben dónde vive.
  const _escritosPersona = [...historial.filter((m) => m.role === 'user').map((m) => m.content), mensaje];
  const _fuera = !!lugarExterior(mensaje) || !!residenciaDeclarada(_escritosPersona);
  if (detectarPreguntaEnvio(mensaje) && !detectarPreguntaOficina(mensaje) && !_fuera) {
    return { nodo: '2.47 envío', texto: respuestaEnvio(socio, ctx.hayPedido, ctx.pais ?? 'CO') };
  }

  // 2.48 — Las direcciones son información de socio (Director, 27 ago 2026):
  // las sedes atienden a quien ya tiene código. Al prospecto: la razón real y
  // la puerta (su código lo abre el socio). Si insiste, una línea.
  if (detectarPreguntaOficina(mensaje)) {
    const insiste = RE_OFICINA_YA_EXPLICADA.test(ultimoBot);
    const ciudad = detectarCiudad(mensaje)
      ?? [...historial].reverse().map((m) => detectarCiudad(m.content)).find(Boolean)
      ?? null;
    return {
      nodo: `2.48 sedes (${ciudad ?? 'sin ciudad'}${insiste ? ', insiste' : ''})`,
      texto: respuestaOficinaProspecto(socio, ciudad, ctx.hayPedido, insiste, diceDondeVive(mensaje), ctx.pais ?? 'CO'),
    };
  }

  return null;
}


/**
 * ¿El texto que el backend va a dictar es el mismo que acaba de decir?
 *
 * Oswaldo Romero recibió `FREQ_30` palabra por palabra CUATRO veces seguidas
 * (22 sep 2026, 19:47 a 19:50). Dijo «Sistema», «Con el del principio» —ya
 * había respondido a «¿con cuál arranca?»— y «Que paquetes hay», y las cuatro
 * veces le volvió el mismo párrafo. Se fue ahí, estando caliente.
 *
 * El candado lo emite el backend sin pasar por el modelo, que es lo correcto
 * para que salga literal; el precio de eso es que nada miraba el turno
 * anterior, y el modelo no podía salvarlo porque nunca vio el mensaje.
 *
 * Se compara normalizado —el canal guarda el markdown del fragmento tal cual— y
 * por el ARRANQUE del cuerpo: la pregunta de seguimiento puede variar.
 */
export function candadoYaDicho(ultimoBot: string, cuerpo: string): boolean {
  const norm = (t: string) => (t || '').replace(/[*_`]/g, '').replace(/\s+/g, ' ').trim().toLowerCase();
  const c = norm(cuerpo);
  if (c.length < 40) return false;
  return norm(ultimoBot).includes(c.slice(0, 120));
}

/**
 * Los candidatos de la recuperación, menos lo que este hilo ya sirvió.
 *
 * María Angel (21 sep 2026) recorrió un ANILLO de once turnos: GEN5 → Binario →
 * condiciones de cobro → recompra → combinaciones de PV → 100 PV → GEN5 otra
 * vez. Los turnos 10 y 11 fueron los turnos 4 y 5, palabra por palabra en su
 * estructura, y ella dijo «Si» ocho veces seguidas sin preguntar nada nuevo.
 * El anillo existe porque cada fragmento cierra ofreciendo el siguiente, y
 * nadie dibujó que el grafo de esas ofertas tuviera un ciclo.
 *
 * ⛔ **Esto NO se le dice al modelo.** Pasarle los fragmentos ya servidos como
 * lista de lo que no debe repetir es la forma exacta del error que este
 * proyecto ya conoce: nombrar algo sube su probabilidad, venga o no con un
 * «no» delante (Director, 23 sep 2026). Se arregla donde se arregló el
 * `[Concepto Nuclear]` — cortándolo antes de que llegue al contexto, no
 * pidiéndole que lo ignore. Mismo patrón que el filtro de `FREQ_34`.
 *
 * ⚠️ Corre ANTES del colapso del candado solitario, a propósito: después, los
 * otros candidatos ya se descartaron y el turno se quedaría sin material.
 *
 * Tres guardas, las tres hacia servir de más:
 *  - quien lo pide otra vez por su nombre («repítame eso», «otra vez») lo recibe;
 *  - un fragmento de dato (`FRAGMENTOS_DE_DATO`, el NIT) se sirve aunque ya haya
 *    salido;
 *  - si al excluir no queda ningún candidato, no se excluye nada — un turno sin
 *    material es peor que uno repetido.
 */
const RE_PIDE_OTRA_VEZ = /otra vez|de nuevo|nuevamente|rep[ií]t|me lo repite|vuelv[ae] a (mostrar|explicar|decir|mandar|enviar)|lo anterior|lo de (antes|arriba)/i;

/**
 * Fragmentos cuyo cuerpo ES un dato, y que por eso nunca salen por «ya servidos».
 *
 * Prueba del 28 sep 2026: «¿cuál es el NIT de Gano Excel?» recibió FREQ_39, y
 * en el turno siguiente «me regala la razón social de Gano Excel» lo encontró
 * excluido. Sin el dato en el contexto, el modelo respondió «Gano Excel
 * International LLC, con sede principal en los Estados Unidos», que es falso.
 * El filtro existe para cortar anillos de OFERTAS; un dato pedido otra vez se
 * da otra vez, y darlo repetido no abre ningún anillo.
 *
 * Criterio para sumar uno: el cuerpo es un dato que la persona puede necesitar
 * de nuevo (un número, un registro) y su oferta de cierre no vuelve a él.
 */
const FRAGMENTOS_DE_DATO: ReadonlySet<string> = new Set(['arsenal_inicial_FREQ_39']);

export function sinLoYaServido<T extends { category: string; content?: string }>(
  candidatos: T[],
  yaServidos: readonly string[],
  mensajeCrudo = '',
  textosPrevios: readonly string[] = [],
): T[] {
  if (!candidatos.length || (!yaServidos.length && !textosPrevios.length)) return candidatos;
  if (RE_PIDE_OTRA_VEZ.test(mensajeCrudo)) return candidatos;
  const servidos = new Set(yaServidos);
  // ⚠️ Y por TEXTO, además de por categoría (24 sep 2026): lo que dicta el
  // webhook —el «Cómo funciona» del botón de la apertura, por ejemplo— no deja
  // la categoría en `documents_used`, así que la exclusión no lo veía. El
  // Director dijo «Ya me hablaste de los productos» y recibió, palabra por
  // palabra, el texto del turno 2. Un candidato con candado cuyo arranque ya
  // está en lo que la persona recibió, cuenta como servido.
  const yaRecibido = (c: T) => {
    const lock = c.content?.match(/<verbatim_lock>([\s\S]*?)<\/verbatim_lock>/i)?.[1];
    return !!lock && yaLoRecibio(textosPrevios, lock);
  };
  const quedan = candidatos.filter((c) => FRAGMENTOS_DE_DATO.has(c.category) || (!servidos.has(c.category) && !yaRecibido(c)));
  return quedan.length ? quedan : candidatos;
}

/**
 * Los fragmentos que un hilo ya sirvió, leídos de `metadata.documents_used`.
 *
 * ⚠️ Ese campo se escribía en cada turno y **no lo leía nadie**, así que nadie
 * notó que para el camino vectorial guardaba la RUTA del arsenal
 * (`/knowledge_base/arsenal_conversacional_compensacion.txt`) y no el fragmento.
 * Solo los turnos dictados guardaban la categoría real. Medido sobre el tráfico
 * del 20 al 23 sep 2026: siete de los métodos de búsqueda guardaban la ruta.
 *
 * Dos consecuencias, y las dos importaban: el campo no respondía la pregunta
 * para la que existe —qué fragmento llegó al contexto, que es lo primero que
 * pide el CLAUDE.md al diagnosticar—, y excluir por él habría sacado el arsenal
 * ENTERO de los candidatos en vez de un fragmento.
 *
 * Por eso se exige el prefijo de categoría: una ruta empieza por `/` y nunca
 * entra.
 */
export function fragmentosServidos(filas: readonly { metadata?: { documents_used?: unknown } | null }[]): string[] {
  const cats = new Set<string>();
  for (const fila of filas ?? []) {
    const usados = fila?.metadata?.documents_used;
    if (!Array.isArray(usados)) continue;
    for (const d of usados) {
      if (typeof d === 'string' && /^(arsenal_|catalogo_)[a-z0-9_]*_[A-Z]/.test(d)) cats.add(d);
    }
  }
  return [...cats];
}

/**
 * ¿La persona DIJO quién es? Empresario, independiente, freelance.
 *
 * La puerta de «¿por qué debería hacer esto?» responde en frío, sin perfil, y
 * por eso disparaba también cuando el perfil venía dicho en la misma frase:
 * «ya tengo un negocio propio y me va bien, ¿por qué haría esto?» y «soy
 * independiente, ¿esto para qué me sirve?» recibían el MISMO texto, palabra por
 * palabra, dictado sin que el modelo viera la pregunta (auditoría 23 sep 2026).
 * A un empresario se le respondía como si no tuviera negocio.
 *
 * Con el perfil dicho mandan `ADV_OBJ_02` y `PERFIL_02`, escritos para cada uno.
 * Vive aquí, y no en el motor, para que `prueba-typos.mts` lo vigile: una letra
 * de más no puede costarle a un empresario la respuesta escrita para él.
 */
const RE_DECLARA_PERFIL = /\b(ya\s+)?(tengo|manejo|mont[eé])\s+(un[ao]?\s+|mi\s+|mis\s+)?(negocio|empresa|local|emprendimiento|compa[ñn][ií]a|tienda|restaurante|consultorio)|soy\s+(independiente|freelance|freelancer|empresari[oa]|comerciante|emprendedor[a]?|due[ñn][oa]\s+de)|trabajo\s+(por\s+mi\s+cuenta|por\s+proyectos|independiente)|tengo\s+mi\s+propio\s+negocio/i;

// Los sustantivos que nombran la identidad. Se comparan por distancia de edición
// para que un dedo torpe no cambie la respuesta: «negcio», «ngeocio» y
// «neggocio» siguen siendo un negocio. Ninguna palabra corriente del canal cae
// a distancia 1 de estas, así que no abre falsos positivos.
const PALABRAS_PERFIL = [
  'negocio', 'negocios', 'empresa', 'emprendimiento', 'consultorio',
  'independiente', 'freelance', 'freelancer', 'empresario', 'empresaria',
  'comerciante', 'emprendedor', 'emprendedora',
];
// Un verbo o un «soy» tienen que acompañar al sustantivo: «el negocio de ellos»
// no declara nada, y «empresa» suelta aparece en cualquier explicación nuestra.
const RE_MARCA_DE_PERFIL = /\b(ya\s+)?(tengo|manejo|mont[eé]|soy|trabajo)\b/i;

// ⚠️ Cuenta la TRANSPOSICIÓN como un solo error (Damerau). Sin ese paso,
// «ngeocio» e «idnependiente» quedan a distancia 2 y el detector no dispara —
// y cambiar dos letras de lugar es de los tropiezos más comunes al escribir
// rápido con el pulgar.
function distanciaCorta(a: string, b: string): number {
  const m = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 0; j <= b.length; j++) m[0][j] = j;
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++) {
      m[i][j] = Math.min(m[i - 1][j] + 1, m[i][j - 1] + 1,
        m[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        m[i][j] = Math.min(m[i][j], m[i - 2][j - 2] + 1);
      }
    }
  return m[a.length][b.length];
}

export function declaraPerfil(texto: string): boolean {
  const t = (texto || '');
  if (RE_DECLARA_PERFIL.test(t)) return true;
  // Segunda pasada: el sustantivo mal escrito, con la marca de identidad cerca.
  if (!RE_MARCA_DE_PERFIL.test(t)) return false;
  const limpio = t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  return limpio.split(/[^a-zñ]+/).some((palabra) =>
    palabra.length >= 6 && PALABRAS_PERFIL.some((clave) => distanciaCorta(palabra, clave) <= 1));
}
