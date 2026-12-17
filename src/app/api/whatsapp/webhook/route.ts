/**
 * Copyright © 2025 CreaTuActivo.com
 * Todos los derechos reservados.
 *
 * Webhook WhatsApp Cloud API — Adaptador de canal para motor Queswa
 * Recibe mensajes inbound de Meta, los pasa al motor Queswa, devuelve respuesta via API de Meta.
 *
 * v1.2 — Abril 2026
 * - CTWA: detecta referral de anuncios Meta (Mapa de Salida) y guarda atribución
 * - Fix source: usa SERVICE_ROLE_KEY para garantizar el insert en prospects
 * - pageContext: pasa contexto CTWA al motor para saludo personalizado
 */

// src/app/api/whatsapp/webhook/route.ts
// WABA Webhook — Adaptador canal WhatsApp → Queswa → WhatsApp
// Tenant: whatsapp (system prompt 'queswa_whatsapp' en Supabase)

import { createClient } from '@supabase/supabase-js';
import { waitUntil } from '@vercel/functions';
import { construirBitacora, renovarOfertaVista } from '@/lib/queswa-bitacora';
import {
  sendText, sendReplyButtons, sendFlow, sendTemplate, sendImage, sendVideo,
  marcarLeidoYEscribiendo,
} from '@/lib/wa-channel';
import { VIDEO_COMO_FUNCIONA_WA, VIDEO_COMO_ENTRA_EL_DINERO_WA, VIDEO_QUE_DEBO_HACER_YO_WA, VIDEO_DOCE_NIVELES_WA, VIDEO_DOCE_NIVELES_US_WA, VIDEO_COMO_FUNCIONA_US_WA, VIDEO_COMO_ENTRA_EL_DINERO_US_WA, VIDEO_QUE_DEBO_HACER_YO_US_WA } from '@/lib/reels';
import { NIVELES_01_US, CIERRE_NIVELES_01_US } from '@/lib/doce-niveles-usa';
import { videoQuePide } from '@/lib/queswa-videos-intencion';
import { transcribirNotaDeVoz } from '@/lib/wa-audio';
import { atiendeEnPortugues, turnoEnPortugues, historialDe, esBrasil, AUDIO_ILEGIBLE_PT, NO_PROCESABLE_PT } from '@/lib/wa-portugues';
import {
  construirApertura,
  aperturaRetorno,
  esSoloSaludo,
  APERTURA_OPCIONES,
  getRespuestaBoton,
  vieneDeProductos,
  preguntaTrasOrbeProductos,
  APERTURA_PRODUCTOS_OPCIONES,
  construirAperturaProductos,
  aperturaRetornoProductos,
  vieneDelVideoComoFunciona,
  APERTURA_TRAS_VIDEO_OPCIONES,
  construirAperturaTrasVideo,
  aperturaRetornoTrasVideo,
  notaVideoComoFuncionaVisto,
  vieneDelVideoDoceNiveles,
  videoDeReelVisto, opcionesTrasReel, construirAperturaTrasReel, aperturaRetornoTrasReel, notaVideoReelVisto,
  niegaHaberVistoVideo, reelSinVer, vozVideoDoceNiveles, OFERTA_SIMULADOR_NIVELES, sinSimuladorParaSocio, ENTRADA_VIDEO_NIVELES_SOCIO, CIERRE_VIDEO_NIVELES_SOCIO,
  construirAperturaTrasVideoNiveles,
  aperturaRetornoTrasVideoNiveles,
  notaVideoDoceNivelesVisto,
  RE_PREGUNTA_DINERO_PRECARGADA, RE_VENGO_DE_CREATUACTIVO, opcionesTrasPreguntaDinero,
  construirAperturaPreguntaDinero, aperturaRetornoPreguntaDinero,
  botonParaOferta, ID_BOTON_SI,
} from '@/lib/wa-apertura';
import {
  detectarConsultaConPareja, textoOfrecerEnlace, botOfrecioEnlace, aceptaEnlace, enlaceOfrecidoReciente,
  textoPedirNombrePareja, RE_PIDIO_NOMBRE_PAREJA,
  textoEntregaEnlace, textoSinEnlace, enlaceCortoPareja, botOfrecioPlazo, interpretarPlazo,
  textoConfirmacionPlazo, fechaDelPlazo, avisarAlSocioPareja, detectarLlegadaDePareja, aperturaParaPareja,
} from '@/lib/wa-pareja';
import { gestionarCierre, RE_VOLICION } from '@/lib/wa-radicacion';
import { extraerTokenDePase, resolverCompartidor, limpiarMarcador } from '@/lib/wa-pase';
import {
  detectarAmbivalencia, esConsultaConPareja, botEvoco, esMotivoDeDinero,
  yaVioLasFormasDeGanar, peldanoDeEscalera, extraerCalificacion, botPidioHora,
  esNoExplicito, yaSeEvoco, aceptaPuerta,
} from '@/lib/wa-ambivalencia';
import { extraerMomento, guardarAcuerdo, guardarPuertaAbierta } from '@/lib/wa-acuerdos';
import { botonDelLunes, proximasDosPM, respuestaRecordar, QUE_LUNES, CUERPO_FORMULARIO } from '@/lib/wa-lunes-socio';
import { botPidioCumple, socioDiceSuCumple, pareceIntentoDeFecha, guardarCumpleEnDashboard, respuestaGuardado, RESPUESTA_NO_ENTENDI } from '@/lib/wa-cumpleanos-socio';
import { contextoDelSocio } from '@/lib/wa-contexto-socio';
import { esBotonPendientes, atenderVerPendientes } from '@/lib/wa-pendientes-socio';
import {
  destinoDelSocio, leerFormularioDestino, atenderFormularioDestino, enviarFormularioDestino, atenderModoWazeSocio, type DestinoSocio,
} from '@/lib/wa-destino-socio';
import {
  extraerNombres, pareceListaDeNombres, guardarLista, siguienteContacto, resumenLista,
  marcarEnviado, pideAyudaParaEmpezar, diceQueYaEnvio, preguntaPorLaLista,
  preguntaDelCafe, listaGuardada, siguienteDeLaLista, listaTerminada, resumenParaElSocio,
} from '@/lib/wa-lista-socio';
import { aFormatoWhatsApp, partirParaWhatsApp, partesConBorradorAparte } from '@/lib/wa-formato';
import { respuestaRenta, respuestaGen5, respuestaRegalia, respuestaNiveles, esReporteDelSimulador, paqueteParaNivelesSocio, respuestaNivelesSocio, pasoNivelesSocio, detalleNivelesSocio } from '@/lib/wa-simulador';
import { preguntaPorPlataParaEmpezar } from '@/lib/puerta-plata-para-empezar';
import { respuestaPlataParaElSocio } from '@/lib/wa-plata-socio';
import {
  detectarIntencionCompra, pedidoAbierto, pedidoCargado, lineasDelPedido, lineasPendientesDelHilo, refSocioDelPedidoEnHilo, paisDelCatalogoEnHilo,
  pedirProductos, pedirNombrePedido, RE_PIDIO_NOMBRE_PEDIDO, leerNombrePedido,
  noEntendiProductos, confirmarPedido, registrarPedido, avisarPedido, avisarPedidoAbierto,
  esBotonVerPedido, atenderVerPedido,
  socioTienePagoGano, confirmarPedidoPagoGano, ofrecerPagoGano, botonPagoElegido,
  RE_PREGUNTO_FORMA_PAGO, codigoDelPedidoEnTexto, leerFormaDePagoEscrita, atenderFormaDePago,
  detectarPreguntaOficina, detectarCiudad,
  esGanocafeSinVariante, preguntarCualGanocafe, leerVarianteGanocafe, RE_PREGUNTO_CUAL_GANOCAFE, RE_NO_ENTENDI,
  optinYaOfrecido, esCierreDeConversacion, ofrecerOptin, leerRespuestaOptin, respuestaOptin, RE_OFRECIO_OPTIN,
  nombreCorto, RE_PEDIDO_CARGADO,
  RE_OFERTA_PEDIDO_SEDE, esAceptacion, avisarPidePersona,
} from '@/lib/wa-pedido';
import { pideImagen, detectarProducto, detectarFamilia, urlImagenFamilia, pieDeFotoFamilia, FAMILIAS_WA,
  detectarNegativaDeImagen, urlImagen, pieDeFoto, pieDeFotoSocio } from '@/lib/wa-productos';
import {
  slugLibre,
  normalizarWhatsApp,
  mensajeDeBienvenida,
  enlaceDeCanal,
  enlaceCatalogo,
  enlacePresentacion, enlaceVideoComoFunciona,
  paqueteDelSocio,
  identificarSocio, paisDeCuentaSocio,
  saludoDeSocio,
  convertirProspectoEnSocio,
  marcarSaludoDeSocio,
  extraerVinculoSocio,
  vincularSocioPorToken,
  mensajeSocioEnlace,
  socioTocoElEnlace,
  // ⚠️ Faltaba desde el 9 sep 2026 (09244d9): el botón «Lista de precios» de la
  // apertura de productos la usaba sin importarla, y como marketing construye
  // con ignoreBuildErrors el error no frenó nada — el turno se caía al ejecutarse
  // y el prospecto se quedaba sin respuesta. Lo destapó el compilador el 14 sep.
  mensajeEnlaceCatalogo, mencionaCatalogo, pideRedaccion,
  OFERTA_REDACTAR, detectarPideFuncionDashboard, invitacionAlDashboard, botInvitoAlDashboard, enviarAccesoDashboard, ACCESO_NO_ENVIADO,
  esSoloAgradecimiento, cortesiaDeSocio,
  detectarAccesoInventado, TEXTO_ACCESO_ENVIADO,
} from '@/lib/wa-onboarding';
import { normalizarParaSlug, normalizarLetrasDecorativas, corregirSiTecleado, gestoAfirmativoComoSi, afirmacionComoSi, nombrePropio } from '@/lib/texto-normalizar';
import {
  detectarDistribuidorQuiereActivarse, botPidioDatosDistribuidor, extraerDatosDistribuidor, PIDE_DATOS_DISTRIBUIDOR,
  textoFaltanDatos, textoSolicitudEnviada, TEXTO_SOLICITUD_NO_ENVIADA, solicitarActivacionDistribuidor, detectarPideAcceso,
  pedidoAntesDelUltimoBot, estadoCodigoEnGano, frenaPorCodigoInactivo, textoCodigoSinCompra,
} from '@/lib/wa-activacion-distribuidor';
import {
  detectarEmergencia,
  clasificarPreguntaSalud,
  detectarClaimSaludEnSalida,
  esRechazoSalud,
  RESPUESTA_EMERGENCIA,
  RECHAZO_SALUD_ESTANDAR,
  RECHAZO_SALUD_COMUN_PREGUNTA,
  RECHAZO_SALUD_EVIDENCIA,
  RECHAZO_SALUD_CORTO,
  RECHAZO_SALUD_SOCIO,
  RECHAZO_SALUD_SOCIO_OTRA_VEZ,
  NUCLEO_REINCIDE,
  abreConNucleoReincide,
  rechazoSaludPorFamilia,
  esRechazoSaludComun,
  saludSeCompone,
  nucleoSalud,
  contieneNucleoSalud,
  declaraCondicion,
  pideEvidencia,
} from '@/lib/wa-guardarrail-salud';
import {
  detectarPromesaDeIngreso, detectarModeloInventado, detectarMarcaInterna,
  RESPUESTA_CORRECTIVA, CORRECTIVA_SOCIO, correctivaSegunHilo,
} from '@/lib/wa-guardarrail-negocio';
import { detectarPreguntaDeDosSalidas, podarPreguntaDeDosSalidas } from '@/lib/guardarrail-pregunta';
import {
  destinatarioDe, origenDeLlegada, avisarLlegada, avisarIlegible, avisarSiRegresa, revisarDestacado, avisarTresVideos, TEMAS_TRES_VIDEOS,
  detectarPromesaDeAviso, avisarPromesa, extraerHuellaWeb, limpiarHuellaWeb, atarHuellaWeb, extraerCookieWeb, limpiarCookieWeb, atarCookieWeb, pushAlDashboard,
  avisarSocioPideEquipo, avisarPausaDeMensajes,
} from '@/lib/wa-avisos-contexto';
import { socioPideEquipo } from '@/lib/wa-socio-pide-equipo';
import { socioPreguntaComoInstalar, textoComoInstalar, esSoloCuatroCifras, pidioAccesoHacePoco, textoCodigoEscritoAqui } from '@/lib/wa-socio-app';
import {
  pedidoDePausa, pideReanudar, pausaDelSocio, pausaDeLaFicha, pausarSocio, reanudarSocio, pausarProspecto, reanudarProspecto,
  cancelarAcuerdosPendientes, pausarPorStopDeMeta, textoPausa, textoPausaProspecto, textoReanudar, type NivelPausa,
} from '@/lib/wa-pausa-mensajes';
import { nombrePais, paisDeContactoWA } from '@/lib/paises';
import { promocionesVigentesIds } from '@/lib/promociones-gano';
import { gestoAfirma, preguntaFinalSiNo, ESPERA_GESTO_S, VIGENCIA_PREGUNTA_H } from '@/lib/wa-gestos';
import { esCodigoDeCuenta, avisarFalloDeCuenta } from '@/lib/wa-alerta-cuenta';
import { motivoParaCallar, type TurnoReciente } from '@/lib/wa-remitente-automatico';
import {
  atenderEnlaceCatalogo, RE_ENLACE_CATALOGO_DADO, atenderHiloNiveles, atenderFoto, atenderSocio, atenderPidePieza, atenderPiezaDeProductosSocio, centroDeMandoEnLugarDeFoto, detectarPidePieza, atenderCubrirCompra,
  slugDelSocio, textoDeCandado, paisDeTelefono, preguntaPorModoWaze, atenderModoWaze,
  atenderDistribuidorActivo, esSocioNuestroPorNombre,
} from '@/lib/queswa-conductor';

export const runtime = 'nodejs';
// 90 s y no 30 (19 ago 2026). Con `waitUntil`, Meta ya recibió su 200 y este
// techo no lo espera nadie: solo acota cuánto puede tardar el trabajo de fondo
// antes de que Vercel lo corte. Los turnos medidos van de 3 a 16 s, así que 90
// es holgura de verdad — un turno lento deja de significar una persona que ve
// "escribiendo…" y no recibe nada. El proyecto corre en Fluid compute, donde el
// costo se cuenta por CPU activa: esperar al modelo no se cobra como cómputo.
// 150 desde el 9 oct 2026: la pregunta que sigue a un video sale cuando el
// video termina (`preguntarAlTerminarElVideo`), y el de «Cómo funciona» dura
// 60 s. Esperar no se cobra como cómputo.
export const maxDuration = 150;

// Las correctivas del guardarraíl viven en `wa-guardarrail-negocio.ts` desde el
// 4 sep 2026: el motor las usa también en la web.

// `textoBonoPaquetes` vive en `queswa-conductor.ts` desde el 4 sep 2026: el «sí»
// que lo dicta es el mismo en la web.

// ─── Supabase client con service role (garantiza insert sin RLS) ──────────────
let supabaseClient: ReturnType<typeof createClient> | null = null;
function getSupabase() {
  if (!supabaseClient) {
    supabaseClient = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!  // service role evita RLS en inserts
    );
  }
  return supabaseClient;
}

// ─── Copy: acuse de lo que no podemos procesar ────────────────────────────────
// Un solo lugar para lo que la persona lee cuando manda algo que este canal no
// atiende. Reconoce lo que llegó, dice en una línea qué sí funciona, y cierra
// con una sola pregunta de una sola salida — nunca con un "no puedo".
const ACUSE_NO_PROCESABLE: Record<string, string> = {
  image:    'Recibí su imagen. Por aquí leo texto y notas de voz, así que no alcanzo a ver qué me está mostrando. ¿Me cuenta en un mensaje de qué se trata?',
  video:    'Recibí su video. Por aquí leo texto y notas de voz, así que no alcanzo a ver qué me está mostrando. ¿Me cuenta en un mensaje de qué se trata?',
  document: 'Recibí su archivo. Por aquí leo texto y notas de voz, así que no alcanzo a abrirlo. ¿Me cuenta en un mensaje qué necesita?',
  location: 'Recibí su ubicación. Para lo que sigue me basta con el nombre: ¿desde qué ciudad me escribe?',
  contacts: 'Recibí el contacto que me compartió. Cuénteme usted qué necesita y seguimos por aquí: ¿qué le gustaría saber primero?',
  default:  'Recibí su mensaje, pero me llegó en un formato que no alcanzo a leer. ¿Me lo escribe en texto o me manda una nota de voz?',
};

// ─── GET: Handshake de verificación de Meta ───────────────────────────────────
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const mode      = searchParams.get('hub.mode');
  const token     = searchParams.get('hub.verify_token');
  const challenge = searchParams.get('hub.challenge');

  if (mode === 'subscribe' && token === process.env.WHATSAPP_WEBHOOK_VERIFY_TOKEN) {
    console.log('✅ [WA Webhook] Handshake Meta verificado');
    return new Response(challenge, { status: 200 });
  }

  console.warn('⚠️ [WA Webhook] Handshake fallido — token incorrecto');
  return new Response('Forbidden', { status: 403 });
}

// ─── POST: Mensajes inbound de Meta ───────────────────────────────────────────

/**
 * ¿Este mensaje ya se procesó? Guarda contra el reenvío de Meta.
 *
 * La llave primaria de `wa_mensajes_procesados` hace todo el trabajo: el segundo
 * INSERT del mismo `wamid` falla con 23505 y ahí se corta. Es atómico, así que
 * dos entregas simultáneas no pueden colarse las dos.
 *
 * ⚠️ **Falla hacia procesar, nunca hacia el silencio.** Si la tabla no existe o
 * Supabase no responde, se devuelve `false` y el turno sigue: una respuesta
 * repetida es un bochorno, pero una persona que escribe y no recibe nada es una
 * venta perdida y la razón por la que existe todo esto.
 */
async function yaProcesado(wamid: string, identidad?: unknown): Promise<boolean> {
  try {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const { error } = await (getSupabase() as any)
      .from('wa_mensajes_procesados')
      .insert({ wamid, identidad: identidad ?? null });

    if (!error) return false;                 // insertó → es la primera entrega
    if (error.code === '23505') return true;  // llave duplicada → es un reenvío

    console.warn(`⚠️ [WA Webhook] Guarda de reenvío no disponible (${error.code}) — se procesa igual`);
    return false;

  } catch (err) {
    console.warn('⚠️ [WA Webhook] Guarda de reenvío falló — se procesa igual:', err);
    return false;
  }
}

/**
 * Deja anotado el gesto —reacción o sticker— en la guarda de reenvíos, con el
 * emoji y el mensaje al que responde. Hasta el 11 oct 2026 no se guardaba nada, y
 * la auditoría no podía saber qué había mandado Adazuni al irse.
 */
async function anotarGesto(wamid: string | undefined, gesto: { tipo: string; emoji: string; a: string | null }): Promise<void> {
  if (!wamid) return;
  try {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const s = getSupabase() as any;
    const { data } = await s.from('wa_mensajes_procesados').select('identidad').eq('wamid', wamid).maybeSingle();
    await s.from('wa_mensajes_procesados').update({ identidad: { ...(data?.identidad ?? {}), gesto } }).eq('wamid', wamid);
  } catch (err) {
    console.warn('⚠️ [WA Webhook] No se pudo anotar el gesto:', err);
  }
}

/**
 * ¿A qué pregunta responde este gesto? (Director, 11 oct 2026 — ver wa-gestos.ts.)
 * Espera `ESPERA_GESTO_S`. Si la persona escribió algo después de la última
 * pregunta de Queswa —antes del gesto o en la espera—, el gesto acompaña lo que
 * escribió y no se toma aparte. Si no, devuelve esa pregunta cuando es de sí o
 * no y ya existía al llegar el gesto. Ante cualquier duda, null.
 */
/** Lo que devuelve `gestoResponde` cuando el gesto cae sobre la apertura. */
const GESTO_A_LA_APERTURA = '__apertura__';

async function gestoResponde(phone: string, wamid: string | undefined): Promise<string | null> {
  const llegada = Date.now();
  await new Promise((r) => setTimeout(r, ESPERA_GESTO_S * 1000));
  try {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const s = getSupabase() as any;
    const { data: filas } = await s.from('nexus_conversations').select('messages, created_at')
      .eq('fingerprint_id', `wa_${phone}`).order('created_at', { ascending: false }).limit(1);
    const fila = filas?.[0];
    if (!fila) return null;
    const enviada = new Date(fila.created_at).getTime();
    if (enviada > llegada || llegada - enviada > VIGENCIA_PREGUNTA_H * 3600_000) return null;

    // ¿Escribió algo después de esa pregunta —antes del gesto o en la espera—?
    // Entonces ya respondió con palabras, y el gesto las acompaña.
    const { data: entrantes } = await s.from('wa_mensajes_procesados').select('wamid, identidad')
      .gt('creado_at', new Date(enviada).toISOString());
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const escribio = (entrantes ?? []).some((r: any) => r.wamid !== wamid && !r.identidad?.gesto
      && [r.identidad?.from, r.identidad?.wa_id, r.identidad?.user_id, r.identidad?.msg_user_id].includes(phone));
    if (escribio) return null;

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const ultima = (Array.isArray(fila.messages) ? [...fila.messages] : []).reverse().find((m: any) => m?.role === 'assistant')?.content;
    const texto = typeof ultima === 'string' ? ultima : null;
    // Un 👍 a la apertura («¿Por dónde prefiere empezar?») no responde sí ni no,
    // pero tampoco es nada: es «siga», y se toma como el primer botón (3 dic 2026).
    if (texto && /¿Por dónde prefiere empezar\?\s*$/.test(texto.trim())) return GESTO_A_LA_APERTURA;
    return preguntaFinalSiNo(texto);
  } catch (err) {
    console.warn('⚠️ [WA Webhook] No se pudo leer a qué responde el gesto:', err);
    return null;
  }
}

/**
 * Puerta del canal. Su único trabajo es contestarle a Meta **de inmediato** y
 * mandar el mensaje a procesar por detrás.
 *
 * POR QUÉ: hasta ahora el webhook hacía todo el trabajo —transcribir el audio,
 * llamar al motor, pasar tres guardarraíles, enviar por la Graph API— y recién
 * entonces respondía. Meta esperaba todo eso, y si el turno se pasaba del techo
 * de la función, Vercel la mataba: la persona veía "escribiendo…" y no llegaba
 * nada, el turno no quedaba guardado, y Meta reintentaba la entrega — lo que en
 * el mejor de los casos producía una respuesta duplicada.
 *
 * Ahora Meta recibe su 200 en milisegundos y el trabajo sigue en
 * `procesarEntrante` bajo `waitUntil`, que mantiene viva la invocación.
 *
 * ⚠️ `waitUntil` **no regala tiempo**: la promesa muere con el mismo
 * `maxDuration` de la función. Lo que cambia es que el reloj ya no lo mira Meta.
 * Por eso el techo se subió a 90 s en la misma corrección.
 */
/**
 * El simulador en la moneda de quien escribe (Director, 11 oct 2026: «para quien
 * está afuera es mejor dólar»). Colombia recibe la tarjeta en pesos; cualquier
 * otro país, su gemela en dólares (`simulador-de-ingresos-usd.flow.json`, que se
 * genera desde la de pesos con `scripts/generar-flow-simulador-usd.mjs`). Adazuni
 * Maldonado (San Diego, 10 oct) vio «≈ $378.000 COP al mes» en la tarjeta y
 * «$84 USD al mes» en el texto que le siguió. Si la gemela no está definida, sale
 * la de pesos: el simulador nunca se pierde por una variable de entorno.
 */
function flowSimuladorPara(phone: string): string | undefined {
  const pesos = process.env.WHATSAPP_FLOW_SIMULADOR_ID;
  const dolares = process.env.WHATSAPP_FLOW_SIMULADOR_USD_ID?.trim();
  return paisDeTelefono(phone) === 'CO' ? pesos : (dolares || pesos);
}

export async function POST(request: Request) {
  const ok = () => new Response('OK', { status: 200 });

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let body: any;
  try {
    body = await request.json();
  } catch {
    console.warn('⚠️ [WA Webhook] Cuerpo ilegible — se acusa 200 y se ignora');
    return ok();
  }

  const wamid = body?.entry?.[0]?.changes?.[0]?.value?.messages?.[0]?.id as string | undefined;

  // Los campos de identidad quedan guardados junto al wamid. Meta los reparte
  // sin garantía de cuál trae qué, y sin este rastro cada sorpresa cuesta una
  // ronda de pruebas a ciegas — el log de Vercel se pierde en minutos.
  const _v = body?.entry?.[0]?.changes?.[0]?.value;
  const identidad = wamid ? {
    from:        _v?.messages?.[0]?.from ?? null,
    wa_id:       _v?.contacts?.[0]?.wa_id ?? null,
    user_id:     _v?.contacts?.[0]?.user_id ?? null,
    msg_user_id: _v?.messages?.[0]?.user_id ?? null,
  } : null;

  if (wamid && await yaProcesado(wamid, identidad)) {
    console.log(`♻️ [WA Webhook] ${wamid} ya se había procesado — se ignora el reenvío`);
    return ok();
  }

  // El `.catch` no es decorativo: una promesa rechazada dentro de `waitUntil` se
  // pierde sin dejar rastro, y este es el único lugar donde se puede ver.
  waitUntil(
    procesarEntrante(body).catch((err) => {
      console.error('❌ [WA Webhook] El procesamiento de fondo falló:', err);
    }),
  );

  return ok();
}

/**
 * Procesa un mensaje entrante. Corre EN SEGUNDO PLANO, después de que Meta ya
 * recibió su 200 — ver la nota de `POST`. No devuelve nada: lo que le importa a
 * Meta ya se respondió, y lo que le importa a la persona sale por la Graph API.
 *
 * Cada `return` de aquí abajo significa "este turno terminó", no "responda esto".
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
/**
 * El BSUID prefijado va codificado dentro del wamid. Es el último recurso
 * cuando Meta no lo pone en ningún campo del payload: sin el prefijo de país
 * el envío devuelve #131026 y la persona nunca recibe nada.
 */
function bsuidDelWamid(wamid?: string): string | undefined {
  if (!wamid || !wamid.startsWith('wamid.')) return undefined;
  try {
    const crudo = Buffer.from(wamid.slice(6), 'base64').toString('latin1');
    return crudo.match(/[A-Z]{2}\.[A-Za-z0-9]{6,}/)?.[0];
  } catch {
    return undefined;
  }
}

async function procesarEntrante(body: any): Promise<void> {
  try {
    // La vigencia de las promociones de Gano, antes de leer el mensaje (13 nov 2026):
    // el detector y el lector de pedidos la consultan sin esperar. Nunca lanza; 5 min de caché.
    await promocionesVigentesIds();

    const value    = body?.entry?.[0]?.changes?.[0]?.value;
    const messages = value?.messages;

    // ─── Avisos de estado: solo nos interesa el fracaso ───────────────────────
    // "sent", "delivered" y "read" se ignoran como siempre. Pero "failed" se
    // registra, porque es la ÚNICA señal de un fallo que la Graph API esconde:
    // fuera de la ventana de 24 h Meta acepta el envío con 200 y un ID, y lo
    // descarta después. Sin este log, un mensaje que la persona nunca recibió
    // se ve idéntico a uno entregado (así se perdió la sonda de formato del 18
    // ago: dos "✅ enviado" que jamás llegaron al teléfono).
    if (!messages || messages.length === 0) {
      for (const st of (value?.statuses ?? []) as { status?: string; recipient_id?: string; errors?: { code?: number; title?: string; message?: string }[] }[]) {
        if (st.status !== 'failed') continue;
        const e = st.errors?.[0];
        console.error(`📵 [WA Webhook] Envío FALLIDO a ${st.recipient_id} — #${e?.code} ${e?.title ?? e?.message ?? ''}`.trim());
        // Y queda en tabla: el log de Vercel se pierde y este es el único rastro
        // de un mensaje que la persona nunca recibió.
        try {
          await (getSupabase() as any).from('wa_envios_fallidos').insert({
            destino: st.recipient_id ?? null,
            codigo: e?.code ?? null,
            titulo: e?.title ?? null,
            detalle: e?.message ?? null,
          });
        } catch { /* nunca tumbar el webhook por el registro de un fallo */ }
        // Un fallo de la CUENTA (pago, bloqueo, límite) avisa al equipo por
        // correo, una vez por código y día (wa-alerta-cuenta.ts, 3 dic 2026).
        if (esCodigoDeCuenta(e?.code)) {
          await avisarFalloDeCuenta(getSupabase(), { codigo: e!.code!, titulo: e?.title, detalle: e?.message, destino: st.recipient_id });
        }
        // #131050: la persona tocó «Detener promociones». Es la pausa de los
        // recordatorios, y el equipo se entera (wa-pausa-mensajes.ts, 30 nov 2026).
        if (e?.code === 131050) {
          const pausado = await pausarPorStopDeMeta(getSupabase(), st.recipient_id);
          if (pausado && 'constructorId' in pausado) {
            await avisarPausaDeMensajes(getSupabase(), {
              nivel: 'recordatorios', nombre: pausado.nombre, contacto: st.recipient_id ?? '', slug: pausado.slug, como: { meta: true },
            });
          }
          console.warn(`⏸️ [WA Webhook] #131050 ${st.recipient_id}: ${pausado ? 'pausa registrada' : 'ya tenía pausa o no se pudo registrar'}`);
        }
      }
      return;
    }

    const message     = messages[0];
    const contact     = value?.contacts?.[0];

    // ─── Quién escribe: teléfono o BSUID ──────────────────────────────────────
    // Desde 2026 Meta permite ocultar el teléfono detrás de un nombre de
    // usuario, y entonces manda un **BSUID** (`CO.1497020585516131`) en vez del
    // número. `contacts[0].user_id` trae SIEMPRE el BSUID **con su prefijo de
    // país**, con nombre de usuario o sin él.
    //
    // ⚠️ La trampa (21 ago 2026): del mismo remitente, Meta manda unas veces
    // `CO.1497020585516131` y otras el mismo identificador PELADO,
    // `1497020585516131`. Solo la forma prefijada es entregable — la pelada
    // devuelve **#131026 Message undeliverable**, y como la Graph API la acepta
    // con 200 y un identificador de mensaje, el fallo llega después y en
    // silencio. Además cada forma abría su propio prospecto, así que la misma
    // persona perdía su historia según qué campo hubiera llenado Meta.
    //
    // Por eso el orden no es "el primero que exista": si el valor crudo es el
    // BSUID sin prefijo, mandan `user_id`. Un teléfono de verdad sí gana, que
    // es lo que sirve para detectar país y reconocer al socio.
    // Candidatos, en crudo. Meta reparte la identidad entre estos campos sin
    // garantía de cuál trae qué: del mismo remitente llegó `CO.1497020585516131`
    // en un turno y el mismo identificador PELADO, `1497020585516131`, en el
    // siguiente. Por eso no se elige "el primero que exista" sino por FORMA.
    const _candidatos = [
      message.from, contact?.wa_id, contact?.user_id, message.user_id,
    ].filter((c): c is string => typeof c === 'string' && c.length > 0);

    // El BSUID entregable lleva prefijo de país (`CO.`). Si ningún campo lo
    // trae, se saca del wamid, que lo lleva codificado siempre. Para un
    // remitente con teléfono normal ahí no hay ningún `CC.`, así que este
    // rescate no puede confundirse.
    const _prefijado = _candidatos.find((c) => /^[A-Z]{2}\.[A-Za-z0-9]{6,}$/.test(c))
      ?? bsuidDelWamid(message.id as string | undefined);

    // Un teléfono de verdad gana: es lo que sirve para detectar país y
    // reconocer al socio. Pero si resulta ser el BSUID sin su prefijo, no lo es.
    let _telefono = _candidatos.find((c) => /^\+?\d{7,15}$/.test(c));
    if (_prefijado && _telefono && _prefijado.endsWith(`.${_telefono.replace('+', '')}`)) {
      _telefono = undefined;
    }

    const phoneNumber = _telefono || _prefijado || _candidatos[0];
    // Un perfil sin una sola letra («...», un emoji, «---») no es un nombre: iba
    // a la ficha y al socio le llegaba «... llegó a su enlace» (20 sep 2026).
    // Se trata como perfil sin nombre, igual que cuando Meta no lo manda.
    const _nombrePerfil = (contact?.profile?.name as string | undefined)?.trim();
    const contactName = (_nombrePerfil && /\p{L}/u.test(_nombrePerfil) ? _nombrePerfil : undefined) || 'Constructor';

    if (!phoneNumber) {
      // Sin identidad no hay a quién responderle, y crear un prospecto
      // `wa_undefined` solo ensucia la base y esconde el problema.
      console.error(
        `🚨 [WA Webhook] MENSAJE SIN IDENTIDAD — ni from, ni wa_id, ni user_id. `
        + `De "${contactName}", wamid ${message.id}. Payload: ${JSON.stringify(value?.contacts ?? {}).slice(0, 200)}`,
      );
      return;
    }
    if (/^[A-Z]{2}\./.test(phoneNumber)) {
      console.log(`🪪 [WA Webhook] Escribe con nombre de usuario (BSUID ${phoneNumber}) — sin teléfono visible`);
    }

    // ─── Acuse inmediato: visto azul + "escribiendo…" ─────────────────────────
    // Va aquí arriba, antes de transcribir el audio y antes de llamar al motor,
    // porque es justo ese rato el que hoy transcurre sin ninguna señal en la
    // pantalla de la persona. Desde este punto TODOS los caminos responden algo
    // —incluidos los tipos que no procesamos—, así que mostrar el indicador no
    // promete una respuesta que no vaya a llegar (Meta pide explícitamente no
    // hacerlo). Las dos únicas salidas mudas quedan más abajo, y son gestos
    // (reacción, sticker) que llegan después de este punto.
    const wamid = message.id as string | undefined;
    const t0 = Date.now();
    _turnoEmpezoEn = t0;
    // La bitácora es de módulo: sin esto, un envío anterior a su carga usaría la
    // del turno previo de esta instancia — la de otra persona.
    _bitacoraDelTurno = null;
    _ofertaRenovada = null;
    // Un gesto no se marca leído ni pone «escribiendo…» todavía: puede quedar sin
    // respuesta, y un «escribiendo…» que no termina en nada se nota.
    const _esGesto = message.type === 'reaction' || message.type === 'sticker';
    if (wamid && !_esGesto) await marcarLeidoYEscribiendo(wamid);

    // ─── Entrada: texto o nota de voz ─────────────────────────────────────────
    // En LATAM el audio es la forma natural de explicar algo con matices; antes
    // se leía solo `text.body` y una nota de voz caía en silencio absoluto.
    let messageText = message.text?.body as string | undefined;
    let opcionElegida: string | undefined;
    let vieneDelSimulador = false;
    // El escenario que la persona armó en el Flow. El TEXTO se construye más
    // abajo (bloque 2.3), porque el cierre depende del historial y a esta altura
    // el historial no existe todavía.
    let escenarioSimulador: { tipo: 'renta'; tarifa: string; clientes: string; consumo?: string } | { tipo: 'regalia'; distribuidores: string } | { tipo: 'niveles'; nivel: string } | { paquete: string; cantidad: string } | null = null;
    // El formulario «Su destino» del modo Waze (5 oct 2026): lo atiende el nodo 1.391.
    let destinoDelFormulario: DestinoSocio | null = null;
    let formularioDestino = false;
    const audioId = (message.audio?.id ?? message.voice?.id) as string | undefined;

    // Elección en un mensaje interactivo: Meta NO manda `text.body`. Sin esto, el
    // toque de la persona no produce absolutamente nada.
    if (!messageText) {
      const interactivo = message.interactive as {
        list_reply?: { id?: string; title?: string };
        button_reply?: { id?: string; title?: string };
        nfm_reply?: { response_json?: string };
      } | undefined;
      const elegido = interactivo?.list_reply ?? interactivo?.button_reply;
      if (elegido?.title) {
        messageText = elegido.title;
        opcionElegida = elegido.id;
        console.log(`👆 [WA Webhook] ${phoneNumber} eligió "${elegido.title}" (${elegido.id})`);
      }
      // El botón que va debajo de un video («Sí, muéstreme», 9 oct 2026) es un
      // «sí» a la pregunta del pie: entra como si lo hubiera escrito, para que
      // lo atienda el mismo nodo que atiende el «sí» tecleado.
      if (opcionElegida === ID_BOTON_SI) {
        messageText = 'Sí';
        opcionElegida = undefined;
      }

      // Toque de un botón de respuesta rápida de una PLANTILLA: Meta NO lo manda
      // dentro de `interactive` sino como `type: "button"` con `button.text`.
      // Hasta el 22 ago 2026 este caso no se leía: el socio tocaba «Sí, cuénteme»
      // en `enlace_canal_listo` y caía en el acuse de "no puedo procesar esto".
      const botonPlantilla = message.button as { text?: string; payload?: string } | undefined;
      if (!messageText && botonPlantilla?.text) {
        messageText   = botonPlantilla.text;
        opcionElegida = botonPlantilla.payload;
        console.log(`👆 [WA Webhook] ${phoneNumber} tocó el botón de plantilla "${botonPlantilla.text}"`);
      }

      // Cierre de un Flow (el simulador): llega como nfm_reply con el payload del
      // `complete`. Se traduce a lenguaje natural para que el motor y el historial
      // lo entiendan como lo que es — la persona armó su propio escenario.
      if (!messageText && interactivo?.nfm_reply?.response_json) {
        try {
          const r = JSON.parse(interactivo.nfm_reply.response_json) as {
            paquete?: string; cantidad?: string; tipo?: string; tarifa?: string; clientes?: string; consumo?: string; escenario?: string; distribuidores?: string; nivel?: string;
          };
          // El formulario «Su destino» (modo Waze, 5 oct 2026): { tipo: 'destino', gasto, vida, razon }.
          if (r.tipo === 'destino') {
            formularioDestino = true;
            destinoDelFormulario = leerFormularioDestino(r as Record<string, unknown>);
            messageText = 'Anoté mi destino en el formulario.';
            console.log(`🧭 [WA Webhook] ${phoneNumber} guardó el formulario de destino${destinoDelFormulario ? '' : ' (incompleto)'}`);
          }
          // La pantalla de Los 12 Niveles manda { tipo: 'niveles', nivel } — nivel
          // por nivel, con su causa al lado (Director, 1 sep 2026).
          if (r.tipo === 'niveles' && r.nivel) {
            messageText = `Acabo de usar el simulador de Los 12 Niveles: nivel ${r.nivel}.`;
            vieneDelSimulador = true;
            escenarioSimulador = { tipo: 'niveles', nivel: r.nivel };
            console.log(`🧮 [WA Webhook] ${phoneNumber} completó el simulador de niveles (nivel ${r.nivel})`);
          }
          // La pantalla anterior por consumo (retirada el 1 sep) mandaba
          // { tipo: 'regalia', distribuidores }; se conserva por si una tarjeta
          // vieja se completa.
          if (r.tipo === 'regalia' && r.distribuidores) {
            messageText = `Acabo de usar el simulador de la Regalía de Equipo: ${r.distribuidores} distribuidores consumiendo.`;
            vieneDelSimulador = true;
            escenarioSimulador = { tipo: 'regalia', distribuidores: r.distribuidores };
            console.log(`🧮 [WA Webhook] ${phoneNumber} completó el simulador de la Regalía (${r.distribuidores} distribuidores)`);
          }
          // La pantalla del 17% manda un solo campo `escenario` ("25x6" = 25
          // clientes que piden 6 cajas al mes). Es un rodeo obligado: el runtime
          // de Meta no acepta condiciones sobre dos campos a la vez —ni `&&`,
          // ni If anidado bajo Form, ni Switch—, así que las 16 combinaciones
          // viven en un solo desplegable y aquí se decodifican.
          if (r.tipo === 'renta' && r.escenario && !r.clientes) {
            const m = r.escenario.match(/^(\d+)x(\d+)$/);
            if (m) { r.clientes = m[1]; r.consumo = m[2]; }
          }
          if (r.tipo === 'renta' && r.tarifa && r.clientes) {
            messageText = `Acabo de usar el simulador de renta: tarifa ${r.tarifa}, con ${r.clientes} clientes en cada centro de negocio${r.consumo ? ` y ${r.consumo} cajas al mes por cliente` : ''}.`;
            vieneDelSimulador = true;
            escenarioSimulador = { tipo: 'renta', tarifa: r.tarifa, clientes: r.clientes, consumo: r.consumo };
            console.log(`🧮 [WA Webhook] ${phoneNumber} completó el simulador de renta (${r.tarifa} × ${r.clientes})`);
          } else if (r.paquete && r.cantidad) {
            messageText = `Acabo de usar el simulador: paquete ${r.paquete}, con ${r.cantidad} paquetes comprados en cada generación.`;
            vieneDelSimulador = true;
            escenarioSimulador = { paquete: r.paquete, cantidad: r.cantidad };
            console.log(`🧮 [WA Webhook] ${phoneNumber} completó el simulador (${r.paquete} × ${r.cantidad})`);
          }
        } catch {
          console.warn('⚠️ [WA Webhook] nfm_reply ilegible — se ignora');
        }
      }
    }

    if (!messageText && audioId) {
      const transcrito = await transcribirNotaDeVoz(audioId, esBrasil(phoneNumber) ? 'pt' : 'es');
      if (transcrito) {
        messageText = transcrito;
        console.log(`🎙 [WA Webhook] Nota de voz de ${phoneNumber} transcrita`);
      } else {
        // No dejar a la persona hablando sola: se le dice qué pasó y se sigue.
        // Y queda registrado (5 oct 2026): hasta hoy esta salida no dejaba fila
        // ni rastro, y un número llevaba seis mensajes desde agosto sin que
        // ninguna auditoría pudiera saber qué mandó. No crea ficha a propósito:
        // la apertura de primer contacto la decide la ficha, y abrirla aquí le
        // quitaría la bienvenida al primer mensaje escrito.
        const acuseAudio = esBrasil(phoneNumber) ? AUDIO_ILEGIBLE_PT : 'Perdón, no logré escuchar bien su nota de voz. ¿Me la escribe en un mensaje?';
        await sendWhatsAppMessage(phoneNumber, acuseAudio);
        await persistirTurnoDictado(getSupabase(), `wa_${phoneNumber}`, '[nota de voz que no se pudo transcribir]', acuseAudio, 'acuse: nota de voz');
        return;
      }
    }

    // ─── Letras decorativas → texto normal ────────────────────────────────────
    // «𝕐 𝕖𝕤𝕠» no son letras para ningún patrón del canal. Se convierte aquí, antes
    // de cualquier detector y antes de guardarlo, para que todo lo de abajo lea lo
    // mismo que la persona quiso escribir (Erika Cabrejo, 14 sep 2026). Ver
    // `normalizarLetrasDecorativas`: tildes, emojis y símbolos pasan intactos.
    if (messageText) {
      const plano = normalizarLetrasDecorativas(messageText);
      if (plano !== messageText) {
        console.log(`🔤 [WA Webhook] ${phoneNumber} escribió con letras decorativas — normalizado a "${plano.slice(0, 60)}"`);
        messageText = plano;
      }
      // «Di» suelto es un «sí» con la tecla de al lado (ver `corregirSiTecleado`).
      // Y un 👍 / 👌 / ✅ solo también (ver `gestoAfirmativoComoSi`), y «Sip» o
      // «Detállame» (ver `afirmacionComoSi`).
      const si = afirmacionComoSi(gestoAfirmativoComoSi(corregirSiTecleado(messageText)));
      if (si !== messageText) {
        console.log(`🔤 [WA Webhook] ${phoneNumber} escribió "${messageText.trim()}" — se lee como «Sí»`);
        messageText = si;
      }
    }

    // ─── Detectar CTWA (Click-To-WhatsApp Ads) ────────────────────────────────
    // Meta incluye `referral` cuando el mensaje viene de un anuncio
    const referral = message.referral as {
      source_url?: string;
      source_type?: string;   // "ad" | "post" | "unknown"
      source_id?: string;     // Ad ID
      headline?: string;      // Texto del anuncio
      body?: string;
      ctwa_clid?: string;     // Click ID para atribución
    } | undefined;

    const isCTWA    = !!referral?.source_type;
    const isMapaCTA = isCTWA && (
      referral?.headline?.toLowerCase().includes('mapa') ||
      referral?.body?.toLowerCase().includes('mapa') ||
      messageText?.toLowerCase().includes('mapa')
    );

    if (isCTWA) {
      console.log(`📢 [WA Webhook] CTWA detectado — ad: ${referral?.source_id}, headline: "${referral?.headline}"`);
    }

    // ─── Sin texto y sin audio: se acusa, no se ignora ────────────────────────
    // Hasta ahora esto devolvía 200 en silencio absoluto. Alguien mandaba la foto
    // del comprobante de su pago, o la foto del producto que le recomendaron, y
    // no recibía absolutamente nada — el peor mensaje posible en el canal donde
    // todo el mundo responde al instante.
    //
    // Las reacciones y los stickers nunca reciben el acuse: contestarle "no puedo
    // ver imágenes" a un pulgar arriba convierte un cierre cordial en un
    // malentendido. Pero un gesto sobre una pregunta de sí o no ES la respuesta
    // (Director, 11 oct 2026): entra como un «Sí» escrito y lo atiende el mismo
    // nodo. Cifuentes y Adazuni se fueron con un gesto sin respuesta. Reglas y
    // casos en src/lib/wa-gestos.ts.
    if (!messageText) {
      const tipo = message.type as string | undefined;

      if (tipo === 'reaction' || tipo === 'sticker') {
        const reaccion = message.reaction as { emoji?: string; message_id?: string } | undefined;
        const emoji = tipo === 'reaction' ? (reaccion?.emoji ?? '') : '';
        await anotarGesto(wamid, { tipo, emoji, a: reaccion?.message_id ?? null });
        const pregunta = gestoAfirma(tipo, emoji) ? await gestoResponde(phoneNumber, wamid) : null;
        if (!pregunta) {
          console.log(`👍 [WA Webhook] ${phoneNumber} envió un gesto (${tipo} ${emoji}) — sin respuesta`);
          return;
        }
        messageText = pregunta === GESTO_A_LA_APERTURA ? 'Cómo funciona' : 'Sí';
        console.log(`👍 [WA Webhook] ${phoneNumber} respondió con un gesto (${tipo} ${emoji}) a «${pregunta}» — entra como «${messageText}»`);
        if (wamid) await marcarLeidoYEscribiendo(wamid);
      }
    }
    if (!messageText) {
      const tipo = message.type as string | undefined;
      const acuse = esBrasil(phoneNumber) ? NO_PROCESABLE_PT : ACUSE_NO_PROCESABLE[tipo ?? ''] ?? ACUSE_NO_PROCESABLE.default;
      await sendWhatsAppMessage(phoneNumber, acuse, { wamid, citar: true });
      // Registrado desde el 5 oct 2026 (ver la nota de voz, arriba): sin fila,
      // quien solo manda una foto no aparece en ninguna auditoría.
      await persistirTurnoDictado(getSupabase(), `wa_${phoneNumber}`, `[${tipo ?? 'mensaje'} sin texto]`, acuse, `acuse: ${tipo ?? 'sin tipo'}`);
      console.log(`📎 [WA Webhook] ${phoneNumber} envió "${tipo}" — acusado sin procesar`);
      // Y alguien se entera (16 oct 2026): sin texto no se crea ficha, y sin
      // ficha nadie recibía aviso. Ubicación y contacto no cuentan: esos se leen.
      if (wamid && tipo !== 'location' && tipo !== 'contacts') {
        waitUntil(avisarIlegibleSiAbre(getSupabase(), { wamid, contacto: phoneNumber, nombre: contactName }));
      }
      return;
    }

    console.log(`📥 [WA Webhook] ${contactName} (${phoneNumber}): "${messageText}" ${isCTWA ? '[CTWA]' : ''}`);

    // ─── Sobre la palabra "ACCESO" ────────────────────────────────────────────
    // El socio le dice al contacto "escríbame ACCESO". El trabajo real de esa
    // palabra es que la persona ABRA la conversación: eso abre la ventana de
    // servicio de 24 h y habilita responder en texto libre, sin plantilla.
    //
    // Ya NO dispara ninguna entrega especial. El acceso ES la conversación: el
    // saludo de Queswa entrega el valor y la charla sigue aquí. Antes se anexaba
    // un enlace al sitio, lo que sacaba a la persona del único canal donde
    // tenemos su teléfono y contradecía al propio system prompt, que posiciona a
    // Queswa como el destino. Ver docs/handoff/negocio/ESTRATEGIA_CANAL_WHATSAPP.md.

    // ─── 1. Registrar prospect en Supabase ────────────────────────────────────
    const waFingerprint = `wa_${phoneNumber}`;
    const supabase = getSupabase();

    // ⚠️ Una lectura que FALLA no es una ficha que no existe (29 sep 2026). El
    // error se ignoraba, y con Supabase caído un instante `existingProspect`
    // salía nulo: Yesid Triana, en su turno 11, recibió la apertura de primer
    // contacto —sin el nombre del socio— y después el video que ya había visto.
    // Se reintenta una vez; si sigue fallando, la persona se atiende como
    // conocida: una apertura repetida a mitad de conversación se nota mucho más
    // que una que falta. `esPrimerContacto` es la única puerta de «es nuevo».
    const leerFicha = () => (supabase as any) // eslint-disable-line @typescript-eslint/no-explicit-any
      .from('prospects')
      .select('id, source, constructor_id, device_info')
      .eq('fingerprint_id', waFingerprint)
      .maybeSingle();
    let { data: existingProspect, error: _errorFicha } = await leerFicha();
    if (_errorFicha) {
      await new Promise((r) => setTimeout(r, 500));
      ({ data: existingProspect, error: _errorFicha } = await leerFicha());
    }
    const fichaIlegible = !!_errorFicha;
    if (fichaIlegible) {
      console.error(`🚨 [WA Webhook] No se pudo leer la ficha de ${waFingerprint} (${_errorFicha?.code ?? ''} ${_errorFicha?.message ?? ''}) — se atiende como conocido: sin apertura ni alta nueva`);
    }
    const esPrimerContacto = !existingProspect && !fichaIlegible;

    // ─── Atribución al socio ──────────────────────────────────────────────────
    // El enlace que comparte el socio lleva su código en el texto pre-llenado
    // (ej. "Hola, vengo del enlace de luis-cabrejo"). Sin esto el prospecto queda
    // sin dueño: no aparece en el Radar de nadie, no dispara push, y la
    // pre-afiliación no sabe a quién avisar.
    const patrocinador = await resolverPatrocinador(supabase, messageText);

    // ─── 0.9 El PASE: ¿esta persona llega por el enlace de otro prospecto? ────
    // El marcador `de:xxxxxx` viaja en el texto prellenado del enlace compartido,
    // junto al slug del socio. Las dos señales conviven: el slug resuelve la
    // ATRIBUCIÓN —quien entra es del socio, sin excepción— y el marcador resuelve
    // QUIÉN LO COMPARTIÓ, que es lo único que agrega.
    //
    // ⚠️ El marcador se retira del texto ANTES de cualquier otra cosa. Si llega al
    // motor, el modelo lo lee, intenta interpretarlo y termina hablándole a la
    // persona de un código que ella nunca escribió.
    const _tokenPase   = extraerTokenDePase(messageText);
    const compartidor  = await resolverCompartidor(supabase, _tokenPase);
    if (_tokenPase && messageText) {
      messageText = limpiarMarcador(messageText);
      console.log(`🎟️ [WA Webhook] Llega por pase de ${compartidor?.nombre ?? 'un prospecto'} (${_tokenPase})`);
    }
    // El marcador del orbe del sitio (`w:31ebf4f5`, comienzo de la huella del
    // navegador): se retira igual que el del pase, y al final de este bloque ata
    // la ficha web a esta (ver `atarHuellaWeb`, 8 oct 2026).
    const _huellaWeb = extraerHuellaWeb(messageText);
    if (_huellaWeb && messageText) messageText = limpiarHuellaWeb(messageText);
    // Y el del enlace que lleva a Queswa (`c:k3j9x2a1q`, la cookie de un año que el
    // middleware dejó en el navegador al saltar a WhatsApp — 11 oct 2026).
    const _cookieWeb = extraerCookieWeb(messageText);
    if (_cookieWeb && messageText) messageText = limpiarCookieWeb(messageText);
    const _paisCodigo = paisDeContactoWA(phoneNumber);

    // Un socio que escribe por primera vez tocando el enlace de otro (o el suyo)
    // no queda con ese patrocinador: ver la regla del prospecto existente, abajo.
    // Se consulta solo en el primer mensaje que trae enlace, y el resultado se
    // reutiliza en el 1.38 (`socioQueEscribe`) para no repetir la consulta.
    let _socioDelPrimerContacto: Awaited<ReturnType<typeof identificarSocio>> | undefined;
    if (esPrimerContacto && patrocinador) _socioDelPrimerContacto = await identificarSocio(supabase, phoneNumber);
    if (esPrimerContacto) {
      // Primer mensaje — crear prospect con atribución completa
      const source = isCTWA ? 'whatsapp_ctwa' : 'whatsapp_inbound';
      const _atribuir = _socioDelPrimerContacto ? null : patrocinador;
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const { error: insertError } = await (supabase as any)
        .from('prospects')
        .insert({
          fingerprint_id: waFingerprint,
          // En modo ensayo la ficha nace marcada como local: el webhook del
          // Dashboard (`esEntornoDePrueba`) descarta las fichas con `first_url` en
          // localhost. Sin esto, la evaluación del 5 nov 2026 le mandó a Luis
          // ~50 avisos reales de «Andrea llegó a su enlace»: WA_DRY_RUN frena los
          // envíos a Meta, no el trigger de la base. En producción no existe.
          ...(process.env.WA_DRY_RUN === '1' && { first_url: 'http://localhost/ensayo-whatsapp' }),
          // ⚠️ 'awareness' NO existe: `prospects_stage_check` solo acepta
          // 'expansion' y 'activar'. Con 'awareness' el INSERT fallaba con 23514
          // y, como abajo solo se registra el error sin abortar, el prospecto
          // recibía respuesta perfecta de Queswa y NUNCA quedaba en la base:
          // sin atribución, fuera del Radar del socio y sin aviso a nadie.
          // Silencioso desde que existe el webhook. Ver el commit que trae esta
          // línea antes de "simplificar" el valor.
          stage: 'expansion',
          source,
          ...(_atribuir && { constructor_id: _atribuir.userId }),
          device_info: {
            channel: 'whatsapp',
            phone: phoneNumber,
            name: contactName,
            // El país, dicho: el Dashboard lo pone en sus avisos (8 oct 2026).
            ...(_paisCodigo && { pais: nombrePais(_paisCodigo) ?? _paisCodigo, pais_codigo: _paisCodigo }),
            ...(_atribuir && {
              invited_by:          _atribuir.constructorId,
              patrocinador_nombre: _atribuir.nombre,
            }),
            // Quién le pasó el enlace. NO cambia la atribución —esa es del socio—
            // pero permite saludarla nombrándolo y avisarle a él cuando conversen.
            ...(compartidor && {
              compartido_por:        compartidor.fingerprintId,
              compartido_por_nombre: compartidor.nombre,
            }),
            ...(isCTWA && {
              ctwa_clid:      referral?.ctwa_clid,
              ad_id:          referral?.source_id,
              ad_headline:    referral?.headline,
              ad_source_type: referral?.source_type,
            }),
          },
        });

      if (insertError) {
        // Deliberadamente NO se aborta: la persona ya escribió y merece respuesta.
        // Pero que el prospecto no quede registrado es una pérdida de negocio, no
        // una advertencia menor — de ahí el nivel de ruido. Un fallo aquí significa
        // que Queswa atiende impecable y el socio nunca se entera de que existió.
        console.error(
          `🚨 [WA Webhook] PROSPECTO PERDIDO — no se registró ${waFingerprint}: ` +
          `${insertError.message} (code ${insertError.code}). ` +
          `Queswa va a responder, pero este contacto NO queda atribuido a ningún socio.`,
        );
      } else {
        console.log(`✅ [WA Webhook] Prospect registrado: ${waFingerprint} (${source})`);
      }
    } else if (existingProspect) {
      // Prospect ya existe. Dos actualizaciones posibles, ninguna destructiva:
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const patch: Record<string, any> = {};

      if (isCTWA && existingProspect.source !== 'whatsapp_ctwa') {
        patch.source = 'whatsapp_ctwa';
      }
      // Si llegó sin dueño y ahora escribe con el código de un socio, se atribuye.
      // NUNCA se reasigna un prospecto que ya tiene patrocinador.
      // ⚠️ Y una ficha de SOCIO no recibe patrocinador por tocar un enlace (25 oct
      // 2026): la del Director (`wa_573203415438`, es_socio, sin dueño porque es la
      // raíz) tocó el de Yina Prieto el 23 oct a las 6:33 p. m. para verlo, el nodo
      // «socio: tocó un enlace de canal» le contestó como a socio, y la ficha quedó
      // con Yina como dueña. Quien toca el enlace de otro socio lo está mirando.
      if (patrocinador && !existingProspect.constructor_id && existingProspect.device_info?.es_socio !== true) {
        patch.constructor_id = patrocinador.userId;
        console.log(`🔗 [WA Webhook] Prospect existente atribuido a ${patrocinador.constructorId}`);
      }

      if (Object.keys(patch).length > 0) {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        await (supabase as any)
          .from('prospects')
          .update(patch)
          .eq('fingerprint_id', waFingerprint);
      }
    }
    // Las fichas anteriores al 8 oct 2026 no traen el país: se completa al pasar.
    if (existingProspect && _paisCodigo && !existingProspect.device_info?.pais) {
      waitUntil((supabase as any).rpc('update_prospect_data', { // eslint-disable-line @typescript-eslint/no-explicit-any
        p_fingerprint_id: waFingerprint,
        p_data: { pais: nombrePais(_paisCodigo) ?? _paisCodigo, pais_codigo: _paisCodigo },
        p_constructor_id: undefined,
      }).then(() => {}, () => {}));
    }
    if (_cookieWeb) {
      waitUntil(atarCookieWeb(supabase, { cookie: _cookieWeb, fingerprintWA: waFingerprint, nombre: contactName, contacto: phoneNumber }));
    }
    if (_huellaWeb) {
      waitUntil(atarHuellaWeb(supabase, { prefijo: _huellaWeb, fingerprintWA: waFingerprint, nombre: contactName, contacto: phoneNumber }));
    }

    // ─── 1.35 Comando de activación del Director ──────────────────────────────
    // Cuando alguien paga, el Director escribe al WABA desde su propio número:
    //   ACTIVAR Diego Giraldo 3001234567
    // y en segundos esa persona recibe su enlace en su chat, sin instalar nada.
    // Va ANTES del guardarraíl y del registro de prospecto a propósito: quien
    // manda el comando no es un prospecto y no debe pasar por esas capas.
    const admins = (process.env.WA_ADMIN_NUMBERS || '573203415438')
      .split(',').map((n) => n.trim()).filter(Boolean);
    // Formas aceptadas (el código de Gano es opcional y puede llegar después):
    //   ACTIVAR Julieth Cabrejo 3001234567
    //   ACTIVAR Julieth Cabrejo 300 123 4567 7118234
    const mComando = /^\s*activar\s+(.+)$/i.exec(messageText);
    const partes   = mComando ? mComando[1].trim().split(/\s+/) : [];
    // Un token cuenta como "de la cola" si es puramente numérico o si es un
    // código alfanumérico de Gano (GE7516362). Exigir 4 caracteres y al menos un
    // dígito evita que se trague una palabra del nombre.
    const esNum    = (t: string) =>
      /^[\d+\s-]+$/.test(t) || (/^[A-Za-z0-9]{4,}$/.test(t) && /\d/.test(t));

    // Se leen los tokens numéricos del final: el último puede ser el código de
    // Gano y el anterior el teléfono. Separarlos por posición —y no por longitud—
    // evita fallar con números escritos con espacios o guiones.
    let telefono = '', codigoGano = '', nombre = '';
    if (partes.length >= 2) {
      const cola: string[] = [];
      while (partes.length && esNum(partes[partes.length - 1]) && cola.length < 5) {
        cola.unshift(partes.pop() as string);
      }
      nombre = partes.join(' ').trim();

      // Todo lo numérico del final se junta en una sola cadena de dígitos y se
      // parte por LONGITUD, no por token: así da igual que el teléfono venga
      // como "3001234567", "300 123 4567" o "300-123-4567", y el código de Gano
      // —cuando lo hay— queda con lo que sobra.
      const d = cola.join('').replace(/\D/g, '');
      // Colombia: 57 + 10 dígitos. Estados Unidos / Canadá: 1 + 10 (el Director lo
      // escribe con el +1; un celular colombiano nunca empieza por 1, así que no
      // hay ambigüedad). Hasta el 22 ago 2026 todo se cortaba a 10 y se le
      // anteponía 57: un socio de EE. UU. no se podía activar por esta vía.
      const largoTel = d.startsWith('57') ? 12 : (d.startsWith('1') && d.length >= 11 ? 11 : 10);
      telefono   = normalizarWhatsApp(d.slice(0, largoTel));
      codigoGano = d.slice(largoTel);
    }

    // Si el comando llega sin teléfono, se busca a la persona por nombre entre
    // las radicaciones recientes: quien ya conversó con Queswa dejó ahí su
    // número, y volver a teclearlo es trabajo que la máquina puede hacer sola.
    if (mComando && nombre && telefono.length < 11 && admins.includes(phoneNumber)) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const { data: radicados } = await (supabase as any)
        .from('pending_activations')
        .select('nombre_completo, whatsapp, gano_excel_id')
        .ilike('nombre_completo', `%${nombre.split(/\s+/)[0]}%`)
        .order('created_at', { ascending: false })
        .limit(1);
      const hit = (radicados || [])[0];
      if (hit?.whatsapp) {
        telefono   = normalizarWhatsApp(hit.whatsapp);
        codigoGano = codigoGano || hit.gano_excel_id || '';
        nombre     = hit.nombre_completo || nombre;
        console.log(`🔎 [WA Admin] "${nombre}" resuelto desde pending_activations`);
      }
    }

    if (mComando && nombre && telefono.length >= 11 && admins.includes(phoneNumber)) {
      const destino = telefono;
      const corto   = nombre.split(/\s+/)[0];
      const resultado = await activarCanal(supabase, nombre, destino, codigoGano);

      if (resultado.ok) {
        const bienvenida = mensajeDeBienvenida(corto, resultado.slug);

        // Dos caminos, en este orden. Dentro de la ventana el texto libre es
        // mejor: llega completo, con la instrucción de los cinco contactos y el
        // aviso de lo que va a pasar después. Fuera de ventana Meta solo acepta
        // plantilla, así que entra `enlace_canal_listo` (aprobada el 17 ago), que
        // entrega el enlace y trae un botón: al tocarlo la persona ABRE su
        // ventana y a partir de ahí Queswa ya puede escribirle libremente.
        // ⚠️ Meta la movió de UTILITY a MARKETING (21 ago): no llega a números de
        // EE. UU. y consume cupo de marketing del buzón. `enlace_canal_listo_v2`
        // (22 ago, entrega pura, sin botón) salió MARKETING también, así que se
        // sigue con la v1, que al menos conserva el botón. Ver WABA_REFERENCIA.md.
        let enviado = await sendText(destino, bienvenida);
        if (!enviado.ok) {
          // ⚠️ A números de EE. UU. Meta NO entrega plantillas MARKETING (pausa
          // desde abr 2025, sin fecha de fin), y `enlace_canal_listo` lo es: la
          // API la acepta y nunca llega.
          //
          // ⛔ CUATRO variantes sometidas como UTILITY, cuatro veces MARKETING:
          // con botón y beneficio (v1), de entrega pura sin botón (v2, 22 ago),
          // sin URL siquiera (`acceso_canal`, 22 ago) y con URL al sitio
          // (`acceso_creatuactivo`). NO someter una quinta — y este es el porqué,
          // que faltaba y costó la ronda del 23 ago:
          //
          //   **Meta clasifica por lo que la plantilla ENTREGA, no por cómo está
          //   redactada.** La única que sobrevive como UTILITY en esta cuenta,
          //   `acceso_centro_mando_v2`, entrega una credencial personal que vence
          //   en 24 h. El enlace de canal es un activo que la persona va a
          //   COMPARTIR, y eso es mercadeo por definición. No hay redacción que lo
          //   arregle: quitarle el botón, el beneficio y hasta la URL no movió nada.
          //
          // Al socio de EE. UU. le llega por el reenvío del Director (abajo).
          const r = await sendTemplate(destino, 'enlace_canal_listo', 'es', [corto, enlaceDeCanal(resultado.slug)]);
          console.log(`📨 [WA Admin] Fuera de ventana → enlace_canal_listo ${r.ok ? 'entregada' : 'falló: ' + r.error}`);
          if (r.ok) enviado = r;
        }

        // ⚠️ El mensaje listo para reenviar va SIEMPRE, haya llegado o no.
        // Es lo que vuelve irrelevante la ventana de 24 h: el Director ya está
        // conversando con esa persona en su propio chat, así que pegar el texto
        // le cuesta un toque y no depende de ninguna política de Meta. Va en un
        // mensaje aparte, sin nada alrededor, para que se pueda copiar de un
        // solo toque sostenido.
        await sendWhatsAppMessage(phoneNumber, enviado.ok
          ? `✅ ${nombre} ya tiene su sistema y le llegó el enlace a su WhatsApp.\n\nSi quiere reenviárselo usted también, aquí está el texto 👇`
          : `✅ ${nombre} ya tiene su sistema, pero WhatsApp no me dejó entregárselo.\n\nReenvíele usted este texto 👇`);
        await sendWhatsAppMessage(phoneNumber, bienvenida);
      } else {
        await sendWhatsAppMessage(phoneNumber, `No pude crear el sistema de ${nombre}: ${resultado.error}`);
      }
      console.log(`🎫 [WA Admin] ACTIVAR "${nombre}" → ${destino} · ${resultado.ok ? resultado.slug : resultado.error}`);
      return;
    }

    // El comando salió mal escrito o la persona no está radicada: se dice qué
    // falta, en vez de dejar el mensaje sin respuesta.
    if (mComando && admins.includes(phoneNumber) && nombre) {
      await sendWhatsAppMessage(phoneNumber,
        `No encontré el número de ${nombre}.\n\nEscríbame así:\nACTIVAR ${nombre} 3001234567`);
      return;
    }

    // ─── 1.35 CAPTURAR ANTES DE CORTAR ────────────────────────────────────────
    // El webhook es una cadena de `if (…) return;`: el primer nodo que acierta
    // cierra el turno y todo lo demás que traía el mensaje se pierde sin dejar
    // rastro. El 29 ago 2026, «esp3, pero háblame de los productos, para qué
    // enfermedades sirven?» se fue por el guardarraíl de salud —correcto— y la
    // selección del ESP-3 no quedó en ninguna parte: `package` siguió en null.
    // Medido: 1 de cada 139 mensajes trae dos intenciones, y ese uno fue el más
    // valioso de la conversación.
    //
    // Va ANTES de todos los nodos, así que cualquiera que corte el turno hereda
    // la captura sin tener que acordarse de hacerla. No responde nada: solo
    // anota lo que el mensaje traía además.
    // ⚠️ Al socio no se le anota paquete ni ciudad: no está eligiendo (13 sep 2026).
    if (!existingProspect?.device_info?.es_socio) {
      await capturarContextoDelMensaje(supabase, waFingerprint, messageText, patrocinador?.userId ?? existingProspect?.constructor_id ?? null);
    }

    // ─── 1.37 [Ver el pedido] del aviso de un pedido (17 oct 2026) ────────────
    // El aviso al socio (`pedido_cliente_v2`) no puede traer la lista con viñetas:
    // Meta no deja saltos de línea en las variables. Tocar [Ver el pedido] abre la
    // ventana de 24 h y aquí se le responde el detalle con [Escribirle]. Va antes
    // de 1.38 porque el equipo también recibe el aviso y su número no es de socio.
    // Si quien toca no tiene que ver con el pedido, el turno sigue su camino.
    if (messageText && esBotonVerPedido(opcionElegida, messageText)) {
      const detalle = await atenderVerPedido(supabase, phoneNumber, opcionElegida);
      if (detalle) {
        await persistirTurnoDictado(supabase, waFingerprint, messageText, detalle, '1.37 pedido: el detalle para el socio');
        console.log(`🧭 [WA Webhook] 1.37 ${phoneNumber} pidió ver el pedido (${opcionElegida ?? 'sin payload'})`);
        return;
      }
    }

    // ─── 1.37b [Pagar a Gano Excel] / [Pagar con {socio}] (17 oct 2026) ─────
    // La confirmación del pedido preguntaba «¿Cómo prefiere pagarlo?» con dos botones
    // (src/lib/wa-pedido.ts). Desde el 27 nov 2026 ya no pregunta —va directo a Gano
    // Excel—, pero esto sigue contestando los mensajes que ya salieron con los botones.
    // Solo atiende a quien hizo ese pedido; si el payload no es suyo, el turno sigue.
    {
      const _eleccionPago = botonPagoElegido(opcionElegida);
      if (_eleccionPago) {
        const r = await atenderFormaDePago(supabase, phoneNumber, _eleccionPago);
        if (r) {
          await persistirTurnoDictado(supabase, waFingerprint, messageText || '', r.texto, r.nodo);
          console.log(`🧭 [WA Webhook] 1.37b ${phoneNumber} eligió pagar ${_eleccionPago.via === 'gano' ? 'a Gano Excel' : 'con el socio'} (pedido ${_eleccionPago.codigo})`);
          return;
        }
      }
    }

    // ─── 1.38 ¿Es el dueño de un canal, y no un prospecto? ────────────────────
    // ⚠️ Va ANTES del guardarraíl de salud (10 sep 2026): ese bloque CORTA el
    // turno, así que mientras corrió después, un socio que preguntaba por salud
    // no llegaba nunca al modo socio y recibía la derivación escrita para un
    // prospecto que cuenta su condición. Le pasó a Patricia Reyes, dos veces.
    // El canal atiende a los dos por el mismo número. Sin esta consulta, el socio
    // recibía la apertura de prospecto y Queswa se presentaba ante él como la
    // asistente de sí mismo, para después explicarle el negocio que ya compró.
    // La detección es determinística —su teléfono está en `constructor_slugs`—,
    // así que no hay margen de error ni costo de modelo.
    let socioQueEscribe = _socioDelPrimerContacto !== undefined ? _socioDelPrimerContacto : await identificarSocio(supabase, phoneNumber);

    // ─── 1.385 El vínculo por token: el socio al que no se le ve el teléfono ──
    // Meta esconde el número de quien usa nombre de usuario tras un BSUID, y por
    // teléfono no hay forma de reconocerlo: Victor Armando Rojas, aprobado a las
    // 18:35 del 12 sep 2026, escribió a las 19:05 y recibió la apertura de
    // prospecto. El Dashboard le da un enlace a este chat con «soy socio ·
    // {constructor_id}.{firma}»; aquí se verifica la firma y la huella queda
    // atada a su cuenta, de modo que `identificarSocio` la reconozca desde el
    // turno siguiente. Con teléfono visible el vínculo sobra, pero el mensaje
    // igual se atiende aquí para que no llegue al modelo con una firma adentro.
    const _vinculo = extraerVinculoSocio(messageText);
    if (_vinculo) {
      if (!socioQueEscribe) {
        socioQueEscribe = await vincularSocioPorToken(supabase, waFingerprint, _vinculo, existingProspect);
        if (socioQueEscribe) console.log(`🔗 [WA Webhook] Huella ${waFingerprint} vinculada a /${socioQueEscribe.slug} por token`);
      }
      if (!socioQueEscribe) {
        const aviso = 'Ese código de vínculo no me sirve. Ábralo otra vez desde su Centro de Mando en queswa.app, o escríbame desde el número con el que se registró.';
        console.warn(`🔗 [WA Webhook] Token de vínculo inválido para ${_vinculo.constructorId} desde ${waFingerprint}`);
        await sendWhatsAppMessage(phoneNumber, aviso);
        await persistirTurnoDictado(supabase, waFingerprint, 'Hola Queswa, soy socio.', aviso, 'socio: vínculo inválido');
        return;
      }
      const yaSaludado = !!existingProspect?.device_info?.saludo_socio_en;
      const texto = yaSaludado
        ? `Listo${socioQueEscribe.nombre ? ', ' + socioQueEscribe.nombre : ''}: este chat queda reconocido como el suyo.\n\n${OFERTA_REDACTAR}`
        : saludoDeSocio(socioQueEscribe.nombre, socioQueEscribe.slug);
      await sendWhatsAppMessage(phoneNumber, texto);
      if (!yaSaludado) await marcarSaludoDeSocio(supabase, waFingerprint);
      // La firma no se guarda en el historial: el modelo no tiene por qué verla.
      await persistirTurnoDictado(supabase, waFingerprint, 'Hola Queswa, soy socio.', texto, 'socio: saludo por vínculo');
      return;
    }

    // El país de quien escribe (27 nov 2026): el del socio sale de su CUENTA (su
    // inscripción en Gano), no del teléfono; al prospecto, del teléfono.
    const paisSocio = socioQueEscribe ? await paisDeCuentaSocio(supabase, socioQueEscribe.constructorId) : null;
    const paisQueEscribe = paisSocio ?? paisDeTelefono(phoneNumber);

    // El hilo del socio empieza el día en que se le reconoció como tal: los turnos
    // anteriores —donde se le vendió el negocio que ya tenía— no vuelven al modelo.
    let socioDesde: string | null = existingProspect?.device_info?.socio_desde ?? null;
    if (socioQueEscribe) {
      console.log(`👤 [WA Webhook] Escribe el dueño de /${socioQueEscribe.slug} — modo socio`);
      // El prospecto que pasó a ser socio queda configurado como socio, y de ahí
      // en adelante el trato se abre únicamente como distribuidor (Director, 10 sep
      // 2026). Patricia escribió tres veces como prospecta antes de esto.
      // ⚠️ La puerta NO es «tiene ficha previa» (12 sep 2026). La ficha se lee
      // arriba, ANTES de crearla, así que el socio que escribe por primera vez
      // llegaba aquí con `existingProspect` nulo y se saltaba la conversión
      // entera: quedaba en `expansion`, sin `user_id`, o sea contado como venta
      // pendiente. Es el mismo error de puerta que el del saludo, un piso más
      // abajo. `convertirProspectoEnSocio` relee la ficha cuando no se le pasa.
      // ⚠️ También corre si ya era socio (15 oct 2026): la limpieza de lo que le
      // quedó de prospecto («limpiado: le habían repuesto la temperatura») vive
      // en esa función, y con la puerta en `!es_socio` nunca le llegaba a nadie
      // — Edilberto Afanador siguió «caliente» como socio. Sin nada que limpiar,
      // devuelve `false` sin tocar la base. El hilo solo se corta al convertir.
      const yaEraSocio = !!existingProspect?.device_info?.es_socio;
      const convertido = await convertirProspectoEnSocio(supabase, waFingerprint, socioQueEscribe, existingProspect);
      if (convertido && !yaEraSocio) socioDesde = new Date().toISOString();
    }

    // ─── 1.3855 Escribe otra máquina: silencio (22 nov 2026) ──────────────────
    // El bot de un operador telefónico recibió 35 respuestas en 42 minutos. Al
    // primer mensaje con forma de bot se le contesta; del segundo en adelante, no.
    // Va antes del aviso de regreso: al socio tampoco le llega «volvió a escribir».
    // Regla y casos → wa-remitente-automatico.ts.
    if (!socioQueEscribe && messageText && existingProspect) {
      const _callar = motivoParaCallar(messageText, await mensajesRecientesDePersona(supabase, waFingerprint));
      if (_callar) {
        console.warn(`🤖 [WA Webhook] 1.3855 ${waFingerprint} — no se contesta (${_callar}): «${messageText.slice(0, 60)}»`);
        return;
      }
    }

    // ─── 1.3857 Pide no recibir más mensajes (Director, 30 nov 2026) ──────────
    // La política de WhatsApp Business exige respetarlo. El socio elige el nivel
    // con lo que escribe: los recordatorios («no me manden los mensajes de los
    // lunes») o todo («dejen de escribirme», «STOP»). Al prospecto se le cancela lo
    // agendado. «Actívelos» lo deshace, solo si hay una pausa. Va antes del aviso
    // de regreso y de cualquier nodo del socio: el 2.228 se llevaría el turno.
    // Niveles, textos aprobados y quién lee la marca → wa-pausa-mensajes.ts.
    // Quien escribe en portugués (1.395) pide la pausa en su idioma: la lee su nodo.
    const _enPortugues = !socioQueEscribe && !!messageText && atiendeEnPortugues({
      contacto: phoneNumber, texto: messageText, guardado: existingProspect?.device_info?.idioma ?? null,
    });
    if (messageText && !_enPortugues) {
      const _pidePausa = pedidoDePausa(messageText);
      const _pausaActual: NivelPausa | null = socioQueEscribe
        ? await pausaDelSocio(supabase, socioQueEscribe.constructorId)
        : pausaDeLaFicha(existingProspect?.device_info);
      let _textoPausa: string | null = null;
      let _nodoPausa = '';
      if (_pidePausa && socioQueEscribe) {
        // La pausa total no se baja a la de los recordatorios.
        const nivel: NivelPausa = _pausaActual === 'todos' ? 'todos' : _pidePausa;
        await pausarSocio(supabase, socioQueEscribe.constructorId, nivel);
        const cancelados = nivel === 'todos' ? await cancelarAcuerdosPendientes(supabase, waFingerprint) : 0;
        if (_pausaActual !== nivel) {
          waitUntil(avisarPausaDeMensajes(supabase, {
            nivel, nombre: socioQueEscribe.nombreCompleto ?? socioQueEscribe.nombre, contacto: phoneNumber,
            slug: socioQueEscribe.slug, como: { escribio: messageText },
          }));
        }
        _textoPausa = textoPausa(nivel, socioQueEscribe.nombre);
        _nodoPausa = `1.3857 el socio pausó ${nivel === 'todos' ? 'todos los mensajes' : 'los recordatorios'}${cancelados ? ` (${cancelados} acuerdo cancelado)` : ''}`;
      } else if (_pidePausa) {
        await pausarProspecto(supabase, waFingerprint);
        const cancelados = await cancelarAcuerdosPendientes(supabase, waFingerprint);
        _textoPausa = textoPausaProspecto(contactName);
        _nodoPausa = `1.3857 el prospecto pidió no recibir mensajes${cancelados ? ` (${cancelados} acuerdo cancelado)` : ''}`;
      } else if (_pausaActual && pideReanudar(messageText)) {
        if (socioQueEscribe) await reanudarSocio(supabase, socioQueEscribe.constructorId);
        else await reanudarProspecto(supabase, waFingerprint);
        _textoPausa = textoReanudar(socioQueEscribe ? socioQueEscribe.nombre : contactName);
        _nodoPausa = `1.3857 ${socioQueEscribe ? 'el socio' : 'el prospecto'} reactivó sus mensajes`;
      }
      if (_textoPausa) {
        await sendWhatsAppMessage(phoneNumber, _textoPausa, { wamid });
        await persistirTurnoDictado(supabase, waFingerprint, messageText, _textoPausa, _nodoPausa);
        console.log(`⏸️ [WA Webhook] ${_nodoPausa} · ${socioQueEscribe ? `/${socioQueEscribe.slug}` : waFingerprint}`);
        return;
      }
    }

    // ─── 1.386 Vuelve a escribir después de una pausa (8 oct 2026) ────────────
    // Aldo Moller habló con Queswa el 6 oct y regresó a la web el 8; nadie supo
    // que volvía. Ahora, quien escribe otra vez tras seis horas o más le llega al
    // socio —o al equipo, si no tiene— con lo que escribió y lo que ya se sabía.
    // Va antes de cualquier nodo: varios responden y cortan el turno. Corre en
    // segundo plano para no demorar la respuesta.
    if (existingProspect && !socioQueEscribe && !esPrimerContacto) {
      waitUntil(avisarSiRegresa(supabase, {
        destino: async () => destinatarioDe(patrocinador ?? await resolverSocioDelProspecto(supabase, existingProspect?.constructor_id)),
        fingerprint: waFingerprint,
        nombre: contactName,
        contacto: phoneNumber,
        mensaje: messageText ?? '',
        inicioTurno: new Date(t0).toISOString(),
        deviceInfo: existingProspect.device_info,
      }));
    }

    // ─── 1.39 Los botones del lunes — el modo Waze (5 oct 2026) ───────────────
    // El mensaje de los lunes (wa-lunes-socio.ts) trae el formulario «Su destino»
    // y, a quien no lo ha anotado, [Recuérdemelo a las 2]. Va ANTES del saludo del
    // socio: el toque es su respuesta al lunes, y el saludo se llevaría el turno.
    // Solo socios: estos botones solo le llegan a un distribuidor.
    //
    // 1.391 — guardó el formulario: queda en sus Ajustes de Cuenta (la misma tabla
    // que lee el Dashboard) y la confirmación le deja el botón a queswa.app.
    if (socioQueEscribe && formularioDestino && messageText) {
      const texto = destinoDelFormulario
        ? await atenderFormularioDestino(supabase, phoneNumber, socioQueEscribe, destinoDelFormulario)
        : 'Me llegó incompleto. ¿Lo intenta otra vez? Son las dos cifras en pesos y su razón.';
      if (!destinoDelFormulario) await sendWhatsAppMessage(phoneNumber, texto);
      await persistirTurnoDictado(supabase, waFingerprint, messageText, texto, '1.391 lunes: destino guardado');
      console.log(`🧭 [WA Webhook] 1.391 destino de /${socioQueEscribe.slug} ${destinoDelFormulario ? 'guardado' : 'incompleto'}`);
      return;
    }
    const _botonLunes = socioQueEscribe ? botonDelLunes(opcionElegida, messageText) : null;
    if (socioQueEscribe && _botonLunes && messageText) {
      let texto: string;
      if (_botonLunes === 'anotar') {
        // [Anotarlo ahora] dentro de la ventana: el formulario, sin salir del chat.
        const destino = await destinoDelSocio(supabase, socioQueEscribe.constructorId);
        const envio = await enviarFormularioDestino(phoneNumber, socioQueEscribe.constructorId, destino, CUERPO_FORMULARIO);
        texto = CUERPO_FORMULARIO;
        if (!envio.ok) {
          console.warn(`⚠️ [WA Webhook] 1.39 formulario NO enviado a /${socioQueEscribe.slug}: ${envio.error}`);
          texto = 'No me dejó abrirle el formulario ahora mismo. Lo puede anotar en queswa.app, en Ajustes de Cuenta.';
          await sendWhatsAppMessage(phoneNumber, texto);
        }
      } else {
        // El toque abre la ventana de 24 h: a las 2 p. m. (o mañana a las 2, si ya
        // pasaron) el cron de acuerdos le devuelve el formulario.
        const { cuando, manana } = proximasDosPM(new Date());
        await guardarAcuerdo(supabase, {
          fingerprintId: waFingerprint,
          telefono:      phoneNumber,
          que:           QUE_LUNES.anotar,
          cuando,
          nombre:        socioQueEscribe.nombre,
          constructorId: socioQueEscribe.constructorId,
        });
        texto = respuestaRecordar(manana);
        await sendWhatsAppMessage(phoneNumber, texto);
      }
      await persistirTurnoDictado(supabase, waFingerprint, messageText, texto, `1.39 lunes: ${_botonLunes}`);
      console.log(`🧭 [WA Webhook] 1.39 el socio /${socioQueEscribe.slug} tocó «${messageText}» (${_botonLunes})`);
      return;
    }
    // 1.392 — el socio pregunta qué es el modo Waze: la explicación del arsenal del
    // socio (`WAZE_01`, la misma del Dashboard) con el botón de lo que le falta. Al
    // prospecto se le responde `WHY_APP_01` en el nodo 2.235 (Director, 5 oct 2026).
    if (socioQueEscribe && messageText && preguntaPorModoWaze(messageText)) {
      const texto = await atenderModoWazeSocio(supabase, phoneNumber, socioQueEscribe);
      if (texto) {
        await persistirTurnoDictado(supabase, waFingerprint, messageText, texto, '1.392 modo Waze (socio)');
        console.log(`🧭 [WA Webhook] 1.392 el socio /${socioQueEscribe.slug} preguntó por el modo Waze`);
        return;
      }
    }
    // 1.394 — [Ver qué me abre] del mensaje semanal de pendientes (6 oct 2026):
    // solo lo que le falta, cada cosa con lo que le abre, y el botón a sus Ajustes.
    if (socioQueEscribe && esBotonPendientes(opcionElegida, messageText)) {
      const texto = await atenderVerPendientes(supabase, phoneNumber, socioQueEscribe.constructorId);
      await persistirTurnoDictado(supabase, waFingerprint, messageText!, texto, '1.394 pendientes: lo que le abre');
      console.log(`🧭 [WA Webhook] 1.394 el socio /${socioQueEscribe.slug} pidió ver sus pendientes`);
      return;
    }
    // 1.393 — el socio solo agradece: una cortesía y nada más (6 oct 2026). Ni el
    // saludo con su oferta ni el motor, que cierra ofreciendo una tarea: Maryi
    // pidió «Recuérdemelo a las 2», escribió «Gracias» y recibió dos.
    if (socioQueEscribe && esSoloAgradecimiento(messageText)) {
      const texto = cortesiaDeSocio(socioQueEscribe.nombre);
      await sendWhatsAppMessage(phoneNumber, texto);
      await persistirTurnoDictado(supabase, waFingerprint, messageText!, texto, '1.393 cortesía (socio)');
      console.log(`🙏 [WA Webhook] 1.393 el socio /${socioQueEscribe.slug} agradeció — cortesía`);
      return;
    }

    // ─── 1.395 Queswa atiende en portugués (Director, 17 dic 2026) ────────────
    // De aquí para abajo todo está en español y es de Colombia: los textos
    // dictados, los precios y el arsenal. Quien escribe desde Brasil, o en
    // portugués desde donde sea, se atiende completo aquí: emergencia, salud,
    // llegada y respuesta. Reglas y doctrina → wa-portugues.ts y queswa-brasil.ts.
    if (_enPortugues && messageText) {
      const _socioPT = patrocinador ?? await resolverSocioDelProspecto(supabase, existingProspect?.constructor_id);
      const _slugPT = _socioPT ? await slugDelSocio(supabase, _socioPT.constructorId) : null;
      const { mensajes: _historialPT, avisado: _avisadoPT } = await historialDe(supabase, waFingerprint);
      const turno = await turnoEnPortugues({
        texto: messageText,
        historial: _historialPT,
        avisado: _avisadoPT,
        primerContacto: esPrimerContacto,
        nome: contactName,
        socio: _socioPT ? { nombre: _socioPT.nombre, slug: _slugPT } : null,
      });
      if (turno.botones) {
        await pisoDeEscritura(turno.texto.length);
        const envio = await sendReplyButtons(phoneNumber, turno.texto, turno.botones);
        if (!envio.ok) await sendWhatsAppMessage(phoneNumber, turno.texto, { wamid });
      } else {
        await sendWhatsAppMessage(phoneNumber, turno.texto, { wamid });
      }
      await persistirTurnoDictado(supabase, waFingerprint, messageText, turno.texto, turno.nodo, turno.consumo);
      if (existingProspect?.device_info?.idioma !== 'pt') {
        try {
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          await (supabase as any).rpc('update_prospect_data', { p_fingerprint_id: waFingerprint, p_data: { idioma: 'pt' }, p_constructor_id: undefined });
        } catch { /* best-effort */ }
      }
      if (turno.pausar) {
        await pausarProspecto(supabase, waFingerprint);
        await cancelarAcuerdosPendientes(supabase, waFingerprint);
      }
      // El nodo corta antes del aviso de llegada (1.5): se manda desde aquí.
      if (esPrimerContacto) {
        waitUntil(avisarLlegada(supabase, {
          dest: destinatarioDe(_socioPT),
          nombre: contactName,
          contacto: phoneNumber,
          origen: origenDeLlegada({ porEnlace: !!patrocinador, compartidoPor: compartidor?.nombre ?? null, anuncio: isCTWA, texto: messageText }),
          primerMensaje: messageText,
        }));
      }
      if (turno.aviso) {
        const QUE: Record<string, string> = { pedido: 'Quiere comprar', comecar: 'Quiere empezar', pessoa: 'Pide una persona' };
        await avisarPidePersona(phoneNumber, contactName === 'Constructor' ? undefined : contactName,
          _socioPT ? { nombre: _socioPT.nombre, whatsapp: _socioPT.whatsapp, constructorId: _socioPT.constructorId } : null,
          `${QUE[turno.aviso.motivo]} (Brasil): ${turno.aviso.resumen}`);
      }
      console.log(`🇧🇷 [WA Webhook] ${turno.nodo} · ${waFingerprint}`);
      return;
    }

    // ─── 1.4 Guardarraíl de salud — ENTRADA (Capa 0 + derivación) ─────────────
    // Va ANTES de la apertura a propósito: un primer contacto que escribe sobre
    // una condición de salud no puede recibir el saludo comercial con botones —
    // recibe la derivación. Ver HANDOFF_GUARDARRAIL_SALUD_AGO2026.md y los
    // detectores en src/lib/wa-guardarrail-salud.ts. Los botones de la apertura y
    // el cierre de radicación nunca matchean estos patrones, así que el resto del
    // flujo determinístico no se altera.
    // Si se llena, el turno sigue al motor con el núcleo legal y su respaldo.
    let saludCompuesta: { familia: string; declara: boolean; respaldo: string; nucleo: string; paquete?: string; otraVez?: boolean } | null = null;

    const emergencia = detectarEmergencia(messageText);
    if (emergencia) {
      console.error(`🆘 [WA Guardrail Salud] EMERGENCIA detectada ("${emergencia}") — ${phoneNumber}. Derivado a línea 123, cero producto.`);
      await sendWhatsAppMessage(phoneNumber, RESPUESTA_EMERGENCIA);
      await persistirTurnoDictado(supabase, waFingerprint, messageText, RESPUESTA_EMERGENCIA, 'salud: emergencia');
      return;
    }

    const saludEntrada = clasificarPreguntaSalud(messageText);

    // ⚠️ AL DISTRIBUIDOR SE LE DA LA LÍNEA, NO LA DERIVACIÓN (10 sep 2026).
    // No consulta por lo suyo: se prepara para lo que le van a preguntar a él. El
    // núcleo legal no se ablanda —con un socio importa MÁS, porque lo que él crea
    // permitido se lo dirá a sus clientes—; lo que cambia es a quién se le habla.
    // La emergencia, arriba, sigue cortando igual para todo el mundo.
    if (saludEntrada && socioQueEscribe) {
      const otraVez = await yaRecibioLaLineaDeSalud(supabase, waFingerprint);
      const texto = otraVez ? RECHAZO_SALUD_SOCIO_OTRA_VEZ : RECHAZO_SALUD_SOCIO;
      console.warn(`⛔ [WA Guardrail Salud] Socio /${socioQueEscribe.slug} pregunta por salud ("${saludEntrada.termino}")${otraVez ? ' — otra vez' : ''} — se le da la línea`);
      await sendWhatsAppMessage(phoneNumber, texto);
      await persistirTurnoDictado(supabase, waFingerprint, messageText, texto, 'salud: línea al socio');
      return;
    }

    if (saludEntrada) {
      // Reincidencia: si esta conversación ya recibió un rechazo de salud, se
      // endurece a la versión corta (la marca de "conversación contaminada" del
      // handoff, en su forma v1).
      // Reincidencia (rediseñada el 8 sep 2026): ya no es «endurecer», es «no
      // repetir». Cuenta cuando el NÚCLEO que aplica ahora ya está en el hilo
      // —ahí «lo mismo que le acabo de decir» es literalmente cierto—, o cuando
      // la familia común ya recibió su rechazo (la forma v1, que se conserva).
      // Patricia (8 sep) recibió dos veces, letra por letra, el mismo texto de
      // la familia grave; un humano nombra lo dicho y sigue en lo nuevo.
      const { familia: familiaPrevia, declara: declaraPrevia } = rechazoSaludPorFamilia(saludEntrada, false, messageText);
      const nucleoQueAplica = nucleoSalud(familiaPrevia, declaraPrevia);
      const _previo = await estadoSaludPrevio(supabase, waFingerprint, nucleoQueAplica);
      // Tercera pregunta de salud seguida: la referencia a lo dicho ya se usó en
      // el turno anterior y no se repite. Texto corto, dictado, con la puerta al
      // equipo (9 sep 2026, hilo de Liliana).
      if (_previo.reincidioYa) {
        console.warn(`⛔ [WA Guardrail Salud] Segunda reincidencia seguida ("${saludEntrada.termino}") — texto corto — ${phoneNumber}`);
        await sendWhatsAppMessage(phoneNumber, RECHAZO_SALUD_CORTO);
        await persistirTurnoDictado(supabase, waFingerprint, messageText, RECHAZO_SALUD_CORTO, 'salud: reincidencia, texto corto');
        return;
      }
      const reincide = _previo.nucleoDicho
        || (saludEntrada.nivel === 'comun' && await hayRechazoSaludPrevio(supabase, waFingerprint));
      // Cada familia tiene su texto (peso · tratamiento · grave · común ·
      // evidencia) — la respuesta única para todo era el error (Director, 29 ago 2026).
      const { familia, texto: rechazo, declara } = rechazoSaludPorFamilia(saludEntrada, reincide, messageText);

      console.warn(`⛔ [WA Guardrail Salud] Entrada derivada (${familia}, ${declara ? 'declara' : 'pregunta'}${reincide ? ', reincidencia' : ''}: "${saludEntrada.termino}") — ${phoneNumber}`);

      // ETAPA 3 (29 ago 2026): el turno NO se corta. El motor recibe el núcleo
      // legal para reproducirlo literal y escribe el acuse y el cierre leyendo lo
      // que la persona dijo. Desde el 8 sep 2026 eso incluye a `grave` (con sus
      // dos reglas en la instrucción del motor: sin producto concreto, sin
      // atribuir) y a la reincidencia (el núcleo pasa a ser la referencia a lo ya
      // dicho). Solo la emergencia sigue dictada, y corta arriba.
      if (saludSeCompone(familia)) {
        // Si el MISMO mensaje trae una selección de paquete —«esp3, pero háblame
        // de los productos…»— el acuse la reconoce: capturarla y no nombrarla deja
        // a la persona sin saber que la oímos (prueba del 30 ago 2026).
        const _mPaq = RE_PAQUETE_ELEGIDO.exec(messageText);
        const _paqDicho = _mPaq
          ? (/kit/i.test(_mPaq[0]) ? 'KIT'
            : /visionario/i.test(_mPaq[0]) || _mPaq[2] === '3' ? 'ESP-3'
            : /empresarial/i.test(_mPaq[0]) || _mPaq[2] === '2' ? 'ESP-2' : 'ESP-1')
          : undefined;
        saludCompuesta = {
          familia, declara, respaldo: rechazo, paquete: _paqDicho, otraVez: reincide,
          nucleo: reincide ? NUCLEO_REINCIDE : nucleoSalud(familia, declara),
        };
      } else {
        await sendWhatsAppMessage(phoneNumber, rechazo);
        await persistirTurnoDictado(supabase, waFingerprint, messageText, rechazo, 'salud: derivación');
        return;
      }
    }

    // ─── 1.45 El saludo del socio, una sola vez ───────────────────────────────
    // Al socio se le saluda UNA vez, con lo suyo: su enlace y lo que Queswa puede
    // hacer por él. No la explicación del negocio. ⚠️ La condición ya no es «no
    // tiene ficha»: quien escribió antes como prospecto tiene ficha y aun así no
    // ha recibido nunca su enlace — Patricia y Liliana, 10 sep 2026.
    // ⚠️ Y espera si el socio está respondiendo el pedido del cumpleaños (10 oct
    // 2026). Carlos y Angy escribieron «19 de enero» y «20 de mayo»: el saludo
    // salió primero, pasó a ser el último mensaje de Queswa, el nodo 2.20 ya no
    // reconoció la fecha como respuesta y el modelo contestó «anotado» sin que
    // nada se guardara. El saludo queda pendiente para la próxima conversación.
    const _saludoSocioPendiente = !!socioQueEscribe && (esPrimerContacto || (!!existingProspect && !existingProspect.device_info?.saludo_socio_en));
    const _respondeAlCumple = _saludoSocioPendiente && botPidioCumple(await ultimoMensajeDelBot(supabase, waFingerprint));
    if (socioQueEscribe && _saludoSocioPendiente && !_respondeAlCumple) {
      // Si pidió que le recordaran algo, el saludo no le ofrece una tarea antes.
      const { data: _recordatorioPendiente } = await supabase.from('wa_acuerdos').select('id')
        .eq('fingerprint_id', waFingerprint).eq('estado', 'pendiente').limit(1);
      const saludo = saludoDeSocio(socioQueEscribe.nombre, socioQueEscribe.slug, { sinOferta: !!_recordatorioPendiente?.length });
      await sendWhatsAppMessage(phoneNumber, saludo);
      await marcarSaludoDeSocio(supabase, waFingerprint);
      console.log(`👋 [WA Webhook] Saludo de socio entregado a /${socioQueEscribe.slug}`);

      // ⚠️ El saludo NO se lleva su petición por delante (11 sep 2026). Patricia
      // pidió que le redactaran una presentación y recibió solo el saludo, porque
      // este bloque cortaba el turno; volvió a pedirlo seis minutos después. Es el
      // mismo defecto que en el primer contacto del prospecto: responder vale más
      // que presentarse. Si trae petición, el saludo va aparte y el turno sigue.
      if (esSoloSaludo(messageText)) {
        await persistirTurnoDictado(supabase, waFingerprint, messageText, saludo, 'socio: saludo');
        return;
      }
      // El mensaje del usuario va vacío a propósito: lo persiste después el motor
      // con su respuesta, y así no queda dos veces en el historial (el lector de
      // turnos salta los mensajes sin contenido).
      await persistirTurnoDictado(supabase, waFingerprint, '', saludo, 'socio: saludo');
      console.log('💬 [WA Webhook] …y su petición sigue al motor');
    }

    // ─── 1.5 Apertura dictada (solo primer contacto) ──────────────────────────
    // El primer mensaje NO lo genera el modelo: es copy calibrado, nombra al socio
    // que refirió (dato que solo vive aquí) y va como lista interactiva, que el
    // motor no sabe emitir porque devuelve texto. Mismo patrón que
    // getMicroPromptApertura(): donde el nodo es determinístico, dicta el backend.
    //
    // Se persiste el turno para que el motor reconstruya bien el hilo; si no, el
    // segundo mensaje volvería a contar como el primero y Queswa re-saludaría.
    // ─── Aviso al socio: alguien suyo acaba de escribir ───────────────────────
    // Solo en el primer mensaje, y con nombre y número — que es lo que distingue
    // este aviso de los de la web, donde el visitante es un hash sin identidad.
    // Es el momento de mayor valor para el socio: la persona está conversando
    // AHORA, y él puede saludarla desde su propio chat mientras eso ocurre.
    // Desde el 8 oct 2026 lleva país, por dónde llegó y su primer mensaje, y SIN
    // SOCIO le llega al equipo: Aldo Moller (Canadá) llegó por el sitio y no se
    // enteró nadie. Ver wa-avisos-contexto.ts.
    if (esPrimerContacto && !socioQueEscribe) {
      waitUntil(avisarLlegada(supabase, {
        dest: destinatarioDe(patrocinador),
        nombre: contactName,
        contacto: phoneNumber,
        origen: origenDeLlegada({
          porEnlace: !!patrocinador,
          compartidoPor: compartidor?.nombre ?? null,
          anuncio: isCTWA,
          texto: messageText ?? '',
        }),
        primerMensaje: messageText ?? '',
      }));
    }

    // ⚠️ Quien LLEGA DECIDIDO no recibe la bienvenida: recibe la radicación.
    // El caso es real y frecuente cuando el socio cierra por teléfono o en
    // persona y le pasa a su contacto un enlace wa.me con el texto listo. Si a
    // ese mensaje se le responde con el saludo y los tres botones, la persona
    // que ya dijo que sí tiene que volver a decirlo — y ese es justo el momento
    // en que se enfría. Al saltar la apertura, el turno sigue de largo hasta
    // `gestionarCierre`, que pide los cuatro datos en un solo mensaje.
    const llegaDecidido = RE_VOLICION.test(messageText);
    if (llegaDecidido) {
      console.log(`🎯 [WA Webhook] ${phoneNumber} llega con volición declarada — se salta la apertura`);
    }

    // ⚠️ QUIEN LLEGA PREGUNTANDO NO RECIBE UN SALUDO GENÉRICO.
    //
    // No todo el mundo entra por el enlace del socio: mucha gente escribe por su
    // cuenta y lo primero que manda ya es una pregunta concreta. Hasta ahora la
    // apertura se disparaba igual, así que a "hola, deseo ver el catálogo de los
    // productos" se le respondía con el saludo y los tres botones — ignorando lo
    // único que la persona había dicho (prueba del Director, 21 ago).
    //
    // Una pregunta es la señal de intención más fuerte que existe: responderla
    // vale más que presentarse. El saludo no se pierde — lo da el motor en una
    // línea, avisado por `pageContext`, y con el nombre del socio si lo hay.
    //
    // "Hola" a secas, o el saludo del enlace, SÍ reciben la apertura: ahí no hay
    // nada que responder y los botones son lo que baja la barrera.
    const _soloSaludo = esSoloSaludo(messageText);
    // Quien pega el ENLACE del socio está llegando, no preguntando (prueba del
    // 22 ago: `creatuactivo.com/luis-cabrejo/queswa` pegado como primer mensaje
    // recibió la biografía del fundador en vez de la apertura, porque la sílaba
    // "que" de *queswa* disparaba el detector de pregunta). La URL propia cuenta
    // como venir del enlace, y las palabras-pregunta se buscan completas y fuera
    // de las direcciones.
    const _traeUrlPropia = /creatuactivo\.com\/|queswa\.app\//i.test(messageText);
    // «Vengo de creatuactivo.com» es quien llega desde la web SIN enlace de socio (el
    // botón de la Home, 1 oct 2026): también es una llegada, no una pregunta.
    const _vieneDelEnlace = _traeUrlPropia || /vengo del enlace/i.test(messageText) || RE_VENGO_DE_CREATUACTIVO.test(messageText);
    // El enlace del reel «Cómo funciona» (/{slug}/como-funciona) agrega «Ya vi el
    // video de cómo funciona.» al saludo del enlace (28 sep 2026).
    const _vieneDelVideo = _vieneDelEnlace && vieneDelVideoComoFunciona(messageText);
    // El botón de la Home precarga «¿Cómo entra el dinero?» (1 oct 2026). Se saluda
    // corto, se manda el video del dinero como si hubiera tocado ese botón (nodo
    // 1.6, abajo) y se ofrecen los botones que falten: sin «Cómo funciona» si el
    // precargado dice que ya vio el video. El saludo y el video quedan en un solo
    // turno (`_saludoPrevio`).
    const _preguntaDinero = _vieneDelEnlace && !socioQueEscribe && !llegaDecidido
      && RE_PREGUNTA_DINERO_PRECARGADA.test(messageText) && !detectarIntencionCompra(messageText);
    let _saludoPrevio: string | null = null;
    if (_preguntaDinero) {
      const notaVio = _vieneDelVideo ? `${notaVideoComoFuncionaVisto()}\n\n` : '';
      if (esPrimerContacto || existingProspect) {
        const saludo = esPrimerContacto
          ? construirAperturaPreguntaDinero(patrocinador?.nombre, contactName, _vieneDelVideo)
          : aperturaRetornoPreguntaDinero(contactName, _vieneDelVideo);
        const opcionesD = opcionesTrasPreguntaDinero(_vieneDelVideo);
        const enviadoD = await sendReplyButtons(phoneNumber, saludo, opcionesD);
        if (!enviadoD.ok) await sendWhatsAppMessage(phoneNumber, `${saludo}\n\n${opcionesD.map((o) => `• ${o.title}`).join('\n')}`);
        _saludoPrevio = `${notaVio}${saludo}`;
      } else {
        _saludoPrevio = notaVio.trim() || null;
      }
      opcionElegida = 'apertura_dinero';
      console.log(`💵 [WA Webhook] Llega desde la Home con «¿Cómo entra el dinero?» (${_vieneDelVideo ? 'vio' : 'no vio'} el video «Cómo funciona») — saludo corto y video del dinero`);
    }
    // Y el del reel «Los 12 Niveles» (/{slug}/estrategia) agrega «Ya vi el video
    // de los 12 niveles.». Su apertura ofrece UNA cosa —el simulador, que es lo
    // que prometía el texto del reel— y deja la ficha en el hilo de la
    // estrategia, igual que cuando Queswa manda este video en el chat (nodo 2.34).
    // ⚠️ La marca va aquí y no con `marcarHiloDoceNiveles`: esa se declara más
    // abajo, y llamarla desde la apertura sería usar un const en zona muerta.
    const _vieneDelVideoNiveles = _vieneDelEnlace && vieneDelVideoDoceNiveles(messageText);
    // Y los reels «Cómo entra el dinero» (/{slug}/como-entra-el-dinero) y «Qué debo
    // hacer yo» (/{slug}/que-debo-hacer-yo), 28 sep 2026: misma apertura que tras
    // «Cómo funciona», sin el botón del video que ya vio (wa-apertura.ts).
    const _videoDeReel = _vieneDelEnlace ? videoDeReelVisto(messageText) : null;
    const marcarHiloPorVideoNiveles = async () => {
      try {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        await (supabase as any).rpc('update_prospect_data', {
          p_fingerprint_id: waFingerprint,
          p_data: { hilo_12_niveles: true },
          p_constructor_id: patrocinador?.userId ?? existingProspect?.constructor_id ?? null,
        });
      } catch { /* best-effort */ }
    };
    const _textoSinUrls = messageText.replace(/https?:\/\/\S+|\b[a-z0-9.-]+\.(com|app|co|net|org)\/\S*/gi, ' ').trim();
    // «Trae pregunta» = un signo de interrogación o una palabra interrogativa.
    // Hasta el 4 dic 2026 también contaban cuatro palabras o más, y «Hola buenas
    // tardes Queswa» o «Hola, me llamo Patricia Gómez» se iban al motor en frío,
    // sin la apertura ni los botones (auditoría del 3 dic; Director, 4 dic 2026).
    const _traePregunta = !_soloSaludo && !_vieneDelEnlace
      && /\?|(?<![a-záéíóúñ])(c[oó]mo|qu[eé]|cu[aá]l(es)?|cu[aá]nto|d[oó]nde|por qu[eé]|qui[eé]n|deseo|quiero|me interesa|necesito|inform[a-z]*)(?![a-záéíóúñ])/i.test(_textoSinUrls);

    if (esPrimerContacto && _traePregunta) {
      console.log(`💬 [WA Webhook] Primer contacto CON pregunta ("${messageText.slice(0, 45)}") — responde el motor, sin apertura`);
    }

    // ─── 1.5b La pareja llega por el enlace ──────────────────────────────────
    // «Hola Queswa, vengo del enlace de luis-cabrejo, soy la pareja de Luis
    // Abner»: el enlace que Queswa le generó a él (wa-pareja.ts). El slug ya la
    // atribuyó al mismo socio; aquí se le da la apertura estándar con sus
    // botones y una línea que reconoce de parte de quién viene — nunca una
    // pregunta abierta a quien apenas está viendo la información (Director).
    const _llegaPareja = esPrimerContacto ? detectarLlegadaDePareja(messageText) : null;
    if (_llegaPareja) {
      // Si el enlace traía su nombre («soy Marcela, la pareja de…»), la
      // apertura la saluda con él — el perfil de WhatsApp es el respaldo.
      const aperturaPareja = aperturaParaPareja(patrocinador?.nombre, _llegaPareja.nombre, _llegaPareja.nombrePareja ?? contactName);
      const enviadoP = await sendReplyButtons(phoneNumber, aperturaPareja, APERTURA_OPCIONES);
      if (!enviadoP.ok) {
        const opciones = APERTURA_OPCIONES.map((o) => `• ${o.title}`).join('\n');
        await sendWhatsAppMessage(phoneNumber, `${aperturaPareja}\n\n${opciones}`);
      }
      await persistirTurnoDictado(supabase, waFingerprint, messageText, aperturaPareja, '1.5b apertura de la pareja');
      try {
        // Queda anotado de quién viene, para el Dashboard y para el motor.
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        await (supabase as any).rpc('update_prospect_data', {
          p_fingerprint_id: waFingerprint,
          p_data: { pareja_de: _llegaPareja.nombre ?? 'su pareja' },
          p_constructor_id: patrocinador?.userId ?? null,
        });
      } catch { /* best-effort */ }
      console.log(`💑 [WA Webhook] Llegó la pareja de ${_llegaPareja.nombre ?? '(sin nombre)'} — apertura con reconocimiento`);
      return;
    }

    // Quien YA nos escribió antes y vuelve con un saludo recibe un recibimiento
    // corto y dictado, con los mismos botones. Sin esto el turno caía al motor y
    // el modelo improvisaba: el 31 ago inventó «Luis ya me comentó que podía
    // escribirme» —falso, y retirado del copy justamente por eso— y adivinó el
    // género con un «Bienvenida». Es un caso común: cualquiera que vuelve.
    //
    // ⚠️ La condición es POSITIVA —un saludo, o el enlace del socio— y no
    // «todo lo que no sea pregunta»: con la forma negativa, cualquier respuesta
    // corta de una conversación viva («sí» a la pregunta de seguimiento, una
    // cédula, una ciudad) recibía el recibimiento y los botones (31 ago 2026).
    // …y nunca sobre un mensaje que trae un pedido: el carrito del catálogo web
    // llega con «vengo del enlace de …. Quiero pedir: …», y eso es una compra,
    // no un regreso.
    // ─── 1.55 Llega desde la página de productos ──────────────────────────────
    // «…Quiero preguntar por los productos.» es la frase del orbe en /productos
    // (orbe-config.ts). Hasta el 9 sep 2026 recibía la apertura del sistema de
    // distribución (nuevo) o el «qué bueno que vuelva» con los tres botones del
    // negocio (existente). Decisión del Director: la página de productos abre
    // como asesora, con dos botones —el portafolio en imagen y la lista de
    // precios, que es el enlace del catálogo con el ref del socio—; quien ya
    // venía conversando conserva el hilo y cambia de tema. Si la frase trae una
    // pregunta detrás (Patricia: la limpieza del organismo), no se dicta nada:
    // el motor la responde en modo asesora con la presentación en una línea.
    // El modo asesora queda anotado en la ficha y dura tres horas, o hasta que
    // la persona pregunte por el negocio.
    const _vieneDeProductos = vieneDeProductos(messageText) && !socioQueEscribe && !llegaDecidido && !detectarIntencionCompra(messageText);
    const _preguntaProductos = _vieneDeProductos ? preguntaTrasOrbeProductos(messageText) : '';
    if (_vieneDeProductos) {
      try {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        await (supabase as any).rpc('update_prospect_data', {
          p_fingerprint_id: waFingerprint,
          p_data: { modo_catalogo_desde: new Date().toISOString() },
          p_constructor_id: patrocinador?.userId ?? existingProspect?.constructor_id ?? null,
        });
      } catch { /* best-effort */ }
    }
    if (_vieneDeProductos && !_preguntaProductos) {
      const texto = !esPrimerContacto
        ? aperturaRetornoProductos(contactName)
        : construirAperturaProductos(patrocinador?.nombre, contactName);
      const enviadoP = await sendReplyButtons(phoneNumber, texto, APERTURA_PRODUCTOS_OPCIONES);
      if (!enviadoP.ok) {
        const opciones = APERTURA_PRODUCTOS_OPCIONES.map((o) => `• ${o.title}`).join('\n');
        await sendWhatsAppMessage(phoneNumber, `${texto}\n\n${opciones}`);
      }
      await persistirTurnoDictado(supabase, waFingerprint, messageText, texto, 'apertura de productos');
      console.log(`🛒 [WA Webhook] Llega desde /productos (${esPrimerContacto ? 'nuevo' : 'vuelve'}) — apertura de productos con dos botones`);
      return;
    }
    if (_vieneDeProductos && _preguntaProductos) {
      console.log(`🛒 [WA Webhook] Llega desde /productos CON pregunta ("${_preguntaProductos.slice(0, 45)}") — responde el motor en modo asesora`);
    }

    // ─── 1.48 El SOCIO que toca un enlace de canal ────────────────────────────
    // Miguel Barahona tocó el suyo el 12 sep 2026 a las 19:47 (el Director lo
    // estaba estrenando con él). La apertura lo excluye por ser socio, y el modo
    // socio no sabía qué hacer con «vengo del enlace de miguel-barahona»: el
    // modelo compuso «Bienvenido, Antonio. Ya lo tengo en el sistema de Miguel» y
    // le vendió el negocio durante once turnos, con un método inventado. Si el
    // saludo de socio acaba de salir en este mismo turno, ya dijo lo que había que
    // decir y no se le encima otro mensaje.
    if (socioQueEscribe && _vieneDelEnlace && socioTocoElEnlace(messageText)) {
      if (!existingProspect?.device_info?.saludo_socio_en) return;
      const slugEnlace = (/vengo del enlace de\s+([a-z0-9-]+)/i.exec(messageText)
        ?? /creatuactivo\.com\/([a-z0-9-]+)/i.exec(messageText))?.[1]?.toLowerCase() ?? null;
      // El nombre del dueño del enlace, con las dos primeras palabras: el enlace
      // trae el slug o el constructor_id, y ninguno de los dos se le lee a nadie.
      let nombreEnlace: string | null = null;
      if (slugEnlace && slugEnlace !== socioQueEscribe.slug) {
        try {
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          const sb = supabase as any;
          const { data: porSlug } = await sb.from('constructor_slugs').select('display_name').eq('slug', slugEnlace).maybeSingle();
          const crudo: unknown = porSlug?.display_name
            ?? (await sb.from('private_users').select('name').eq('constructor_id', slugEnlace).maybeSingle()).data?.name
            ?? null;
          nombreEnlace = crudo ? nombrePropio(String(crudo).trim().split(/\s+/).slice(0, 2).join(' ')) : null;
        } catch { /* best-effort: sale el identificador */ }
      }
      const texto = mensajeSocioEnlace(socioQueEscribe, slugEnlace, nombreEnlace);
      await sendWhatsAppMessage(phoneNumber, texto);
      await persistirTurnoDictado(supabase, waFingerprint, messageText, texto, 'socio: tocó un enlace de canal');
      console.log(`🔗 [WA Webhook] El socio /${socioQueEscribe.slug} tocó el enlace de ${slugEnlace ?? '(sin slug)'} — se le dice qué hace`);
      return;
    }

    if (existingProspect && !socioQueEscribe && !llegaDecidido && !_preguntaDinero && (_soloSaludo || _vieneDelEnlace) && !detectarIntencionCompra(messageText)) {
      // Con la conversación VIVA, el enlace tocado otra vez no es un regreso: la
      // persona volvió a tocar el botón de wa.me (20 sep 2026: cuatro segundos
      // después de preguntar «¿qué debo hacer yo?» recibió «Qué bueno que
      // vuelva» y perdió la pregunta que Queswa acababa de hacerle). Si el
      // último turno fue hace minutos, se repite esa pregunta y se sigue.
      const _vivo = await ultimaPreguntaReciente(supabase, waFingerprint);
      if (_vivo) {
        const texto = `Sigo aquí. ${_vivo}`;
        await sendWhatsAppMessage(phoneNumber, texto, { wamid });
        await persistirTurnoDictado(supabase, waFingerprint, messageText, texto, 'enlace con la conversación viva');
        console.log(`🔁 [WA Webhook] ${contactName} tocó el enlace con la conversación viva — se repite la última pregunta`);
        return;
      }
      if (_vieneDelVideoNiveles) {
        const texto = aperturaRetornoTrasVideoNiveles(contactName, paisDeTelefono(phoneNumber));
        await sendWhatsAppMessage(phoneNumber, texto);
        await persistirTurnoDictado(supabase, waFingerprint, messageText,
          `${notaVideoDoceNivelesVisto()}\n\n${texto}`, 'retorno tras el video «Los 12 Niveles»');
        await marcarHiloPorVideoNiveles();
        console.log(`👋 [WA Webhook] Vuelve ${contactName} por el enlace del video «Los 12 Niveles» — se le ofrece el simulador`);
        return;
      }
      if (_videoDeReel) {
        const retornoR = aperturaRetornoTrasReel(_videoDeReel, contactName);
        const opcionesRR = opcionesTrasReel(_videoDeReel);
        const enviadoRR = await sendReplyButtons(phoneNumber, retornoR, opcionesRR);
        if (!enviadoRR.ok) await sendWhatsAppMessage(phoneNumber, `${retornoR}\n\n${opcionesRR.map((o) => `• ${o.title}`).join('\n')}`);
        await persistirTurnoDictado(supabase, waFingerprint, messageText,
          `${notaVideoReelVisto(_videoDeReel)}\n\n${retornoR}`, `retorno tras el reel ${_videoDeReel}`);
        console.log(`👋 [WA Webhook] Vuelve ${contactName} por el enlace del reel ${_videoDeReel} — recibimiento corto con botones`);
        return;
      }
      // Vuelve por el enlace del reel «Cómo funciona»: ya vio el video, así que
      // se reconoce, se anota como mostrado y el botón que lo repetiría no sale.
      const retorno = _vieneDelVideo ? aperturaRetornoTrasVideo(contactName) : aperturaRetorno(contactName);
      const opcionesR = _vieneDelVideo ? APERTURA_TRAS_VIDEO_OPCIONES : APERTURA_OPCIONES;
      const enviadoR = await sendReplyButtons(phoneNumber, retorno, opcionesR);
      if (!enviadoR.ok) {
        const opciones = opcionesR.map((o) => `• ${o.title}`).join('\n');
        await sendWhatsAppMessage(phoneNumber, `${retorno}\n\n${opciones}`);
      }
      await persistirTurnoDictado(supabase, waFingerprint, messageText,
        _vieneDelVideo ? `${notaVideoComoFuncionaVisto()}\n\n${retorno}` : retorno,
        _vieneDelVideo ? 'retorno tras el video «Cómo funciona»' : 'retorno');
      console.log(`👋 [WA Webhook] Vuelve ${contactName}${_vieneDelVideo ? ' por el enlace del video «Cómo funciona»' : ''} — recibimiento corto con botones`);
      return;
    }

    // Quien llega con un pedido del carrito web («vengo del enlace de ….
    // Quiero pedir: …») no recibe la apertura: viene a comprar, y el nodo del
    // pedido lo atiende más abajo. Y quien llega desde /productos con pregunta
    // tampoco: el motor se la responde en modo asesora.
    // ⚠️ `!socioQueEscribe` (14 sep 2026): un distribuidor que le escribe a Queswa por
    // PRIMERA vez tampoco tiene ficha, y sin esta guarda recibía el saludo de socio
    // Y ADEMÁS la apertura de prospecto — «Soy Queswa… atiendo a cientos de
    // personas» — en el mismo turno. Le pasó a Erika Cabrejo al responder el
    // mensaje de los lunes.
    if (esPrimerContacto && !socioQueEscribe && !llegaDecidido && !_preguntaDinero && !_traePregunta && !_vieneDeProductos && !detectarIntencionCompra(messageText)) {
      if (_vieneDelVideoNiveles) {
        const texto = construirAperturaTrasVideoNiveles(patrocinador?.nombre, contactName, paisDeTelefono(phoneNumber));
        await sendWhatsAppMessage(phoneNumber, texto);
        await persistirTurnoDictado(supabase, waFingerprint, messageText,
          `${notaVideoDoceNivelesVisto()}\n\n${texto}`, 'apertura tras el video «Los 12 Niveles»');
        await marcarHiloPorVideoNiveles();
        console.log(`👋 [WA Webhook] Apertura tras el video «Los 12 Niveles» entregada a ${phoneNumber}${patrocinador ? ` (socio: ${patrocinador.nombre})` : ' (sin socio)'}`);
        return;
      }
      if (_videoDeReel) {
        const aperturaR = construirAperturaTrasReel(_videoDeReel, patrocinador?.nombre, contactName);
        const opcionesAR = opcionesTrasReel(_videoDeReel);
        const enviadoAR = await sendReplyButtons(phoneNumber, aperturaR, opcionesAR);
        if (!enviadoAR.ok) await sendWhatsAppMessage(phoneNumber, `${aperturaR}\n\n${opcionesAR.map((o) => `• ${o.title}`).join('\n')}`);
        await persistirTurnoDictado(supabase, waFingerprint, messageText,
          `${notaVideoReelVisto(_videoDeReel)}\n\n${aperturaR}`, `apertura tras el reel ${_videoDeReel}`);
        console.log(`👋 [WA Webhook] Apertura tras el reel ${_videoDeReel} entregada a ${phoneNumber}${patrocinador ? ` (socio: ${patrocinador.nombre})` : ' (sin socio)'}`);
        return;
      }
      // Quien llega por el enlace del reel «Cómo funciona» ya vio el video
      // (28 sep 2026): su propia apertura, dos botones, y el video anotado como
      // mostrado para que la bitácora no lo repita.
      const apertura = _vieneDelVideo
        ? construirAperturaTrasVideo(patrocinador?.nombre, contactName)
        : construirApertura(patrocinador?.nombre, contactName);
      const opcionesA = _vieneDelVideo ? APERTURA_TRAS_VIDEO_OPCIONES : APERTURA_OPCIONES;

      const enviado = await sendReplyButtons(phoneNumber, apertura, opcionesA);

      // Si Meta rechaza el interactivo (formato, límites), no dejar a la persona
      // sin respuesta: cae a texto plano con las mismas opciones enumeradas.
      if (!enviado.ok) {
        console.warn('⚠️ [WA Webhook] Botones rechazados — fallback a texto plano');
        const opciones = opcionesA.map((o) => `• ${o.title}`).join('\n');
        await sendWhatsAppMessage(phoneNumber, `${apertura}\n\n${opciones}`);
      }

      await persistirTurnoDictado(supabase, waFingerprint, messageText,
        _vieneDelVideo ? `${notaVideoComoFuncionaVisto()}\n\n${apertura}` : apertura,
        _vieneDelVideo ? 'apertura tras el video «Cómo funciona»' : 'apertura');

      console.log(`👋 [WA Webhook] Apertura${_vieneDelVideo ? ' tras el video «Cómo funciona»' : ''} entregada a ${phoneNumber}${patrocinador ? ` (socio: ${patrocinador.nombre})` : ' (sin socio)'}`);
      return;
    }

    // ─── 1.6 Respuesta dictada a una opción de la apertura ────────────────────
    // Las opciones son nodos determinísticos: se sabe de antemano qué pregunta
    // hace la persona, así que el texto lo dicta el backend en vez de dejar que
    // el modelo lo redacte cada vez. Al improvisar sobre "de dónde sale el
    // dinero" escribió "cuando alguien en su organización compra su producto del
    // mes" — autoconsumo mensual, la marca más delatora del multinivel, y encima
    // falso porque Gano Excel liquida los viernes.
    // Los dos botones de la apertura de PRODUCTOS (9 sep 2026): el portafolio es
    // la imagen aprobada con el conteo por línea; la lista de precios es el
    // enlace del catálogo con el ref del socio, que emite el backend.
    if (opcionElegida === 'productos_portafolio' && socioQueEscribe) {
      const r = centroDeMandoEnLugarDeFoto({ nodo: 'botón: portafolio' });
      const enviado = await sendText(phoneNumber, r.texto!);
      if (enviado.ok) {
        await persistirTurnoDictado(supabase, waFingerprint, messageText, r.texto!, r.nodo);
        return;
      }
    } else if (opcionElegida === 'productos_portafolio') {
      const pie = pieDeFotoFamilia('portafolio', FAMILIAS_WA.portafolio.seguimiento);
      const enviada = await sendImage(phoneNumber, urlImagenFamilia('portafolio'), pie);
      if (enviada.ok) {
        await persistirTurnoDictado(supabase, waFingerprint, messageText, pie, 'botón: portafolio');
        console.log(`📷 [WA Webhook] Botón «Ver el portafolio» → imagen enviada a ${phoneNumber}`);
        return;
      }
      console.warn(`⚠️ [WA Webhook] Portafolio del botón no se pudo enviar: ${enviada.error} — sigue al motor`);
    }
    if (opcionElegida === 'productos_precios') {
      const refSocio = patrocinador?.constructorId ?? existingProspect?.device_info?.invited_by ?? null;
      const slug = await slugDelSocio(supabase, refSocio);
      const texto = mensajeEnlaceCatalogo(slug);
      const enviado = await sendText(phoneNumber, texto);
      if (enviado.ok) {
        await persistirTurnoDictado(supabase, waFingerprint, messageText, texto, 'botón: lista de precios');
        console.log(`🔗 [WA Webhook] Botón «Lista de precios» → enlace del catálogo a ${phoneNumber}`);
        return;
      }
      console.warn(`⚠️ [WA Webhook] Enlace del botón no se pudo enviar: ${enviado.error} — sigue al motor`);
    }

    // La conversación se carga ANTES del botón dictado: su texto también pasa por
    // la red de ofertas, y para eso necesita la bitácora (24 sep 2026).
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const { data: prevTurns } = await (supabase as any)
      .from('nexus_conversations')
      .select('messages, created_at, metadata')
      .eq('fingerprint_id', waFingerprint)
      .order('created_at', { ascending: false })
      .limit(40);

    // Cuarenta filas para la bitácora; el historial que viaja al motor y a los
    // nodos sigue siendo el de las últimas doce, como siempre.
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const _filasCrono = ((prevTurns || []) as any[]).slice().reverse()
      .filter((t) => !(socioQueEscribe && socioDesde && t.created_at && t.created_at < socioDesde));
    // La bitácora del canal (24 sep 2026): con ella, los textos que dicta el
    // webhook tampoco cierran ofreciendo lo que la persona ya vio. Ver
    // `sendWhatsAppMessage`. Al socio no: su conversación es otra.
    // El modo catálogo dura tres horas desde que la persona llegó por /productos,
    // y se apaga en cuanto pregunta por el negocio: ahí vuelve a lo que traía. Se
    // calcula aquí porque la bitácora lo necesita: en el catálogo su recorrido es
    // de productos, y el negocio solo llega si la persona lo nombra (6 nov 2026).
    const _desdeCatalogo = existingProspect?.device_info?.modo_catalogo_desde as string | undefined;
    const _hablaDeNegocio = RE_HABLA_DE_NEGOCIO.test(messageText);
    const _modoCatalogo = !socioQueEscribe && !_hablaDeNegocio
      && (_vieneDeProductos || (!!_desdeCatalogo && Date.now() - Date.parse(_desdeCatalogo) < 3 * 3600e3));
    _bitacoraDelTurno = socioQueEscribe ? null : construirBitacora(_filasCrono, existingProspect?.device_info ?? null, {
      recorrido: _modoCatalogo ? 'catalogo' : 'negocio',
    });

    const dictada = opcionElegida ? getRespuestaBoton(opcionElegida) : null;

    // «Cómo funciona» se responde con el VIDEO (Director, 26 sep 2026). El texto
    // se ojeaba: de 21 personas que tocaron el botón en septiembre, 7 no pasaron
    // de esa respuesta. Sale una línea de entrada y el video, con la pregunta de
    // cierre de WHY_02 como pie —una sola vez, después del video— (Director, tras
    // verlo en su teléfono). Va en el pie y no en un mensaje aparte: un texto
    // suelto llega ANTES que el video, que pesa más.
    // La voz dice casi palabra por palabra WHY_02, así que la fila guarda ese
    // texto con la pregunta que salió en el pie: la bitácora lo reconoce por su
    // firma, el modelo recuerda lo que la persona escuchó y su «sí» se lee contra
    // esa pregunta. Si Meta no acepta el video, el texto sigue a la entrada.
    // «Cómo entra el dinero» va igual desde el 27 sep 2026: la voz es WHY_04 sin
    // su pregunta de cierre, que sale como pie. La entrada es una línea nueva
    // porque el candado no trae ninguna. «Qué debo hacer yo» desde el 28 sep 2026:
    // la voz es EAM_01 y el pie, su pregunta de cierre (los productos).
    // Estados Unidos con los suyos (17 dic 2026): la voz de Alejandro, en dólares y sin el Kit.
    const _videosUS = paisDeTelefono(phoneNumber) === 'US';
    const VIDEOS_APERTURA: Record<string, { url: string; intro: string; titulo: string; seg: number }> = {
      apertura_sistema: { url: _videosUS ? VIDEO_COMO_FUNCIONA_US_WA : VIDEO_COMO_FUNCIONA_WA, intro: 'Con gusto. Funciona así:', titulo: 'Cómo funciona', seg: 59 },
      apertura_dinero:  { url: _videosUS ? VIDEO_COMO_ENTRA_EL_DINERO_US_WA : VIDEO_COMO_ENTRA_EL_DINERO_WA, intro: 'Con gusto. Se lo muestro en menos de un minuto:', titulo: 'Cómo entra el dinero', seg: _videosUS ? 48 : 51 },
      apertura_rol:     { url: _videosUS ? VIDEO_QUE_DEBO_HACER_YO_US_WA : VIDEO_QUE_DEBO_HACER_YO_WA, intro: 'Con gusto. Se lo muestro:', titulo: 'Qué debo hacer yo', seg: _videosUS ? 34 : 37 },
    };
    // El tema de la bitácora que cuenta cada video: si ya se le mostró, no se repite.
    const TEMA_DE_VIDEO: Record<string, string> = { apertura_sistema: 'como_funciona', apertura_dinero: 'dinero', apertura_rol: 'dia_a_dia' };
    // La entrada y el video con la pregunta de cierre como pie. Devuelve lo que
    // la fila debe guardar: lo que dice la voz y la pregunta, para que la
    // bitácora lo reconozca y el «sí» se lea contra ella. Lo usan el botón (1.9),
    // el pedido con palabras propias (2.9) y la red detrás del motor (3.85).
    const mandarVideoApertura = async (opcion: string, cuerpo: string) => {
      const v = VIDEOS_APERTURA[opcion];
      await sendWhatsAppMessage(phoneNumber, v.intro);
      // Meta no garantiza el orden de dos envíos seguidos: la pausa es obligatoria.
      if (wamid) await marcarLeidoYEscribiendo(wamid);
      await new Promise((r) => setTimeout(r, 800));
      // La pregunta pasa por la red de ofertas: no ofrece lo que la persona ya vio.
      const r = _bitacoraDelTurno ? renovarOfertaVista(cuerpo, _bitacoraDelTurno) : { texto: cuerpo, cambio: null };
      if (r.cambio) console.log(`🔁 [WA Webhook] Oferta vista: ${r.cambio}`);
      const pie = r.texto.split('\n').map((l) => l.trim()).filter(Boolean).reverse().find((l) => l.endsWith('?'));
      const envio = await enviarVideoYPreguntarAlFinal(supabase, phoneNumber, waFingerprint, v.url, v.seg, pie, `video ${v.titulo}`, wamid);
      const loQueDice = r.texto.split('\n').filter((l) => !l.trim().endsWith('?')).join('\n').trim();
      if (envio.ok) console.log(`🎬 [WA Webhook] Video «${v.titulo}» → ${phoneNumber}`);
      else console.warn(`⚠️ [WA Webhook] El video «${v.titulo}» no salió (${envio.error}) — va el texto`);
      // Con este, ¿ya tiene los tres? Se le avisa al socio una sola vez (9 oct
      // 2026, caso Gerardo): es de las señales de interés más claras.
      const vistos = new Set([...(_bitacoraDelTurno?.temasMostrados ?? []), TEMA_DE_VIDEO[opcion]]);
      if (envio.ok && !socioQueEscribe && TEMAS_TRES_VIDEOS.every((t) => vistos.has(t))) {
        waitUntil(avisarTresVideos(supabase, {
          dest: destinatarioDe(patrocinador ?? await resolverSocioDelProspecto(supabase, existingProspect?.constructor_id)),
          fingerprint: waFingerprint,
          nombre: contactName,
          contacto: phoneNumber,
        }));
      }
      return {
        ok: envio.ok,
        // La pregunta no va aquí: tiene su propia fila cuando de verdad sale.
        fila: `${v.intro}\n\n[Video «${v.titulo}», ${v.seg} s. Lo que dice la voz:]\n\n${loQueDice}`,
      };
    };
    const videoApertura = opcionElegida ? VIDEOS_APERTURA[opcionElegida] : undefined;
    if (dictada && videoApertura) {
      const INTRO = videoApertura.intro;
      const cuerpo = dictada.startsWith(INTRO) ? dictada.slice(INTRO.length).trim() : dictada;
      const m = await mandarVideoApertura(opcionElegida!, cuerpo);
      // Desde la Home con la pregunta del botón: el saludo corto ya salió arriba y
      // va en el mismo turno que el video (y la nota del video visto, si la hay).
      const prefijo = _saludoPrevio ? `${_saludoPrevio}\n\n` : '';
      const nodoVideo = _saludoPrevio !== null ? 'pregunta del dinero desde la Home' : `botón de la apertura: ${opcionElegida}`;
      if (m.ok) {
        await persistirTurnoDictado(supabase, waFingerprint, messageText, `${prefijo}${m.fila}`, `${nodoVideo} (video)`);
        return;
      }
      await sendWhatsAppMessage(phoneNumber, cuerpo);
      // `_ofertaRenovada` lo escribe `sendWhatsAppMessage`; TS no lo ve y lo da por null.
      const renovada = _ofertaRenovada as { original: string; enviado: string } | null;
      const enviado = renovada?.original === cuerpo ? renovada.enviado : cuerpo;
      await persistirTurnoDictado(supabase, waFingerprint, messageText, `${prefijo}${INTRO} ${enviado}`, `${nodoVideo} (sin video)`);
      return;
    }

    if (dictada) {
      await sendWhatsAppMessage(phoneNumber, dictada);
      await persistirTurnoDictado(supabase, waFingerprint, messageText, dictada, `botón de la apertura: ${opcionElegida}`);
      console.log(`📌 [WA Webhook] Respuesta dictada para "${opcionElegida}" → ${phoneNumber}`);
      return;
    }

    // ─── 1.95 «No he visto el video», después de llegar por un reel (28 sep 2026) ─
    // El texto del reel invita a tocar el enlace, y mucha gente toca sin ver el
    // video: le llega «…Ya vi el video de…», lo manda igual y después aclara
    // («no lo he visto», «¿cuál video?»). La nota del reel ya dio el tema por
    // mostrado, así que sin este nodo nadie le mandaba el video. Aquí se le
    // manda ESE video, con la misma entrada y el mismo pie que el botón (o, para
    // «Los 12 Niveles», la oferta del simulador de su apertura). Solo si ese video
    // no se le mandó ya en el chat (reelSinVer, wa-apertura.ts).
    if (!socioQueEscribe && messageText && _bitacoraDelTurno && niegaHaberVistoVideo(messageText)) {
      const reel = reelSinVer(_bitacoraDelTurno.textosDelBot);
      if (reel === 'doce_niveles') {
        const entrada = 'Con gusto. Esta es la estrategia:';
        // Estados Unidos con su video y su pregunta (27 nov 2026): el simulador del Flow
        // calcula con cuatro cajas, así que allá se ofrece la tabla nivel por nivel.
        const enUS = paisDeTelefono(phoneNumber) === 'US';
        const urlVideo = enUS ? VIDEO_DOCE_NIVELES_US_WA : VIDEO_DOCE_NIVELES_WA;
        const voz = enUS ? NIVELES_01_US : vozVideoDoceNiveles();
        const oferta = enUS ? CIERRE_NIVELES_01_US : OFERTA_SIMULADOR_NIVELES;
        await sendWhatsAppMessage(phoneNumber, entrada);
        if (wamid) await marcarLeidoYEscribiendo(wamid);
        await new Promise((r) => setTimeout(r, 800));
        const envio = await enviarVideoYPreguntarAlFinal(supabase, phoneNumber, waFingerprint, urlVideo, 59, oferta, 'video Los 12 Niveles', wamid);
        if (!envio.ok) await sendWhatsAppMessage(phoneNumber, `${voz}\n\n${oferta}`);
        await persistirTurnoDictado(supabase, waFingerprint, messageText,
          `${entrada}\n\n[Video «Los 12 Niveles», 59 s. Lo que dice la voz:]\n\n${voz}${envio.ok ? '' : `\n\n${oferta}`}`,
          `no había visto el video del reel: doce_niveles${envio.ok ? '' : ' (sin video)'}`);
        console.log(`🎬 [WA Webhook] No había visto el video del reel «Los 12 Niveles» — se le manda`);
        return;
      }
      if (reel) {
        const textoBoton = getRespuestaBoton(reel) ?? '';
        const intro = VIDEOS_APERTURA[reel].intro;
        const cuerpo = textoBoton.startsWith(intro) ? textoBoton.slice(intro.length).trim() : textoBoton;
        console.log(`🎬 [WA Webhook] No había visto el video del reel ${reel} — se le manda`);
        const m = await mandarVideoApertura(reel, cuerpo);
        if (m.ok) {
          await persistirTurnoDictado(supabase, waFingerprint, messageText, m.fila, `no había visto el video del reel: ${reel}`);
        } else {
          await sendWhatsAppMessage(phoneNumber, cuerpo);
          await persistirTurnoDictado(supabase, waFingerprint, messageText, `${intro} ${cuerpo}`, `no había visto el video del reel: ${reel} (sin video)`);
        }
        return;
      }
    }

    // ─── 2. Reconstruir historial + llamar al motor Queswa ────────────────────
    const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://creatuactivo.com';

    // Reconstruir el hilo desde nexus_conversations. Sin esto el motor recibe solo
    // el mensaje actual → cree que SIEMPRE es el primer turno (re-saluda en cada
    // respuesta) y Queswa pierde la memoria de la conversación. Cargamos los
    // últimos turnos y los aplanamos en orden cronológico.

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const historial: { role: string; content: string }[] = [];
    // Los pedidos de datos que emitió ESTE backend (nodo de radicación). Solo
    // esos reabren el trámite: un texto parecido escrito por el modelo no cuenta.
    const pedidosDelBackend: string[] = [];
    let turnosSaneados = 0;
    for (const t of _filasCrono.slice(-12)) {
      if (!Array.isArray(t.messages)) continue;
      // El socio no arrastra su historial de prospecto (ver `socioDesde`): ya
      // viene filtrado en `_filasCrono`.
      if (t.metadata?.nodo === 'radicacion') {
        for (const m of t.messages) if (m?.role === 'assistant' && typeof m.content === 'string') pedidosDelBackend.push(m.content);
      }
      for (const m of t.messages) {
        if (!m?.role || !m?.content) continue;
        const rol = m.role === 'user' ? 'user' : 'assistant';

        // El motor guarda la respuesta que GENERÓ, no la que se envió. Si el
        // guardarraíl de salida la bloqueó, el prospecto leyó la corrección
        // mientras el modelo recordaba su propia invención — y el "sí" del turno
        // siguiente quedaba aceptando una promesa que nunca existió. Saneamos al
        // leer: la memoria del modelo tiene que ser lo que la persona vio.
        // A prueba de carreras (no depende de cuándo el motor escribió la fila) y
        // retroactivo (limpia también los turnos envenenados que ya están en BD).
        if (rol === 'assistant' && detectarModeloInventado(m.content)) {
          historial.push({ role: 'assistant', content: RESPUESTA_CORRECTIVA });
          turnosSaneados++;
          continue;
        }

        // Mismo saneamiento para claims de salud: si un turno viejo quedó en BD
        // con un claim bloqueado (o anterior al guardarraíl), el modelo debe
        // recordar el rechazo que la persona vio, no su propio claim — si no, el
        // turno siguiente elabora sobre la infracción. Los rechazos propios
        // (esRechazoSalud) nunca disparan detectarClaimSaludEnSalida, así que no
        // hay riesgo de re-sanear lo ya saneado.
        // Al socio, la que él vio (2 oct 2026): con la de prospecto, su «sí» al
        // «¿Le mando el acceso?» no caería en el nodo 2.22.
        if (rol === 'assistant' && detectarPromesaDeIngreso(m.content)) {
          historial.push({ role: 'assistant', content: socioQueEscribe ? CORRECTIVA_SOCIO : RESPUESTA_CORRECTIVA });
          turnosSaneados++;
          continue;
        }

        if (rol === 'assistant' && detectarClaimSaludEnSalida(m.content)) {
          historial.push({ role: 'assistant', content: RECHAZO_SALUD_ESTANDAR });
          turnosSaneados++;
          continue;
        }

        // El motor guarda su borrador; si la red de abajo le cambió al socio el
        // cierre del simulador, el historial tiene que decir lo que él leyó —si
        // no, su «sí» al acceso no caería en el nodo 2.22.
        historial.push({ role: rol, content: socioQueEscribe && rol === 'assistant' ? sinSimuladorParaSocio(m.content) : m.content });
      }
    }

    if (turnosSaneados > 0) {
      console.warn(`🧹 [WA Webhook] ${turnosSaneados} turno(s) bloqueado(s) saneado(s) en el historial de ${waFingerprint}`);
    }

    // ─── 2.22 El SOCIO pide aquí lo que es del Centro de Mando ────────────────
    // El mensaje para un NEGOCIO o una EMPRESA, cargar una compra, ver su lista
    // (Director, 16 sep 2026): eso vive en queswa.app, donde Queswa tiene sus
    // metas, su voz y su back office. Aquí recibe la invitación —como algo que
    // tiene por ser socio— y el «sí» le manda el acceso en el mismo chat.
    // ⚠️ El mensaje para una PERSONA sí se redacta aquí, con el esqueleto del MODO
    // SOCIO: sigue al motor. Las piezas para publicar (guion, video, flyer) siguen
    // en 2.49 con su negativa, porque tampoco se hacen allá.
    // Motivo de fondo → wa-onboarding.ts, «Lo que es del Centro de Mando».
    if (socioQueEscribe) {
      const _ultimoBotSocio = [...historial].reverse().find((m) => m.role === 'assistant')?.content ?? '';
      // ─── 2.228 El socio pide al equipo (Director, 29 nov 2026) ─────────────
      // Edwin, 16 nov: no lo dejaba entrar al taller, pidió hablar con Luis y a
      // los 42 minutos preguntó cómo salirse de Queswa. El modelo le prometió dos
      // veces «le aviso al equipo» y no salió nada. Va primero, antes que
      // cualquier otro nodo del socio, y el aviso sale ANTES de responderle que
      // ya salió. Detectores y textos aprobados → wa-socio-pide-equipo.ts.
      const _pideEquipo = messageText ? socioPideEquipo(messageText, _ultimoBotSocio, pedidoAntesDelUltimoBot(historial)) : null;
      if (_pideEquipo) {
        const aviso = await avisarSocioPideEquipo(supabase, {
          fingerprint: waFingerprint,
          nombre: socioQueEscribe.nombreCompleto ?? socioQueEscribe.nombre,
          contacto: phoneNumber,
          slug: socioQueEscribe.slug,
          motivo: _pideEquipo.motivo,
          loQueEscribio: _pideEquipo.loQueEscribio,
          deviceInfo: existingProspect?.device_info,
        });
        await sendWhatsAppMessage(phoneNumber, _pideEquipo.texto, { wamid });
        await persistirTurnoDictado(supabase, waFingerprint, messageText!, _pideEquipo.texto, _pideEquipo.nodo);
        console.log(`🙋 [WA Webhook] ${_pideEquipo.nodo} · /${socioQueEscribe.slug} → aviso al equipo: ${aviso}`);
        return;
      }
      // 2.20 Su cumpleaños (9 oct 2026, Director): el mensaje que lo pide dice
      // «escríbamelo aquí y yo lo guardo». La fecha la lee el Dashboard (el mismo
      // código de Ajustes); aquí solo se decide si el mensaje es la respuesta. Si
      // no se entiende y parecía un intento de fecha, se pide de nuevo; si era
      // otro tema (una pregunta, un mensaje largo), sigue su camino.
      const _pidioCumple = botPidioCumple(_ultimoBotSocio);
      if (_pidioCumple || socioDiceSuCumple(messageText)) {
        const cumple = await guardarCumpleEnDashboard(socioQueEscribe.constructorId, messageText);
        const textoCumple = cumple?.ok
          ? respuestaGuardado(cumple.legible)
          : (cumple && _pidioCumple && pareceIntentoDeFecha(messageText) ? RESPUESTA_NO_ENTENDI : null);
        if (textoCumple) {
          await sendWhatsAppMessage(phoneNumber, textoCumple, { wamid });
          await persistirTurnoDictado(supabase, waFingerprint, messageText, textoCumple, '2.20 su cumpleaños');
          console.log(`🎂 [WA Webhook] 2.20 /${socioQueEscribe.slug}: ${cumple?.ok ? `cumpleaños guardado (${cumple.legible})` : 'no se entendió la fecha'}`);
          return;
        }
      }
      const _yaInvitado = botInvitoAlDashboard(_ultimoBotSocio);
      if (_yaInvitado && esAceptacion(messageText)) {
        const envio = await enviarAccesoDashboard(supabase, socioQueEscribe);
        const registro = envio.ok ? '(acceso al Centro de Mando enviado por plantilla)' : ACCESO_NO_ENVIADO;
        if (!envio.ok) {
          console.warn(`⚠️ [WA Webhook] Acceso al Dashboard NO enviado a /${socioQueEscribe.slug}: ${envio.error}`);
          await sendWhatsAppMessage(phoneNumber, ACCESO_NO_ENVIADO);
        } else {
          console.log(`🔑 [WA Webhook] Acceso al Centro de Mando enviado a /${socioQueEscribe.slug}`);
        }
        await persistirTurnoDictado(supabase, waFingerprint, messageText, registro, '2.22 acceso al Centro de Mando');
        return;
      }
      // ─── 2.2292 El código de acceso, escrito aquí (10 dic 2026) ────────────
      // Ruth, 9 dic: pidió el código en queswa.app, le llegó a este chat y lo
      // escribió AQUÍ («5708»). El modelo le contestó que no sabía qué era ese
      // número. Solo dispara si hace minutos pidió un acceso; si Queswa le
      // acababa de pedir los datos de un distribuidor, las cifras son de eso.
      // Motivo y texto → wa-socio-app.ts.
      if (messageText && esSoloCuatroCifras(messageText) && !botPidioDatosDistribuidor(_ultimoBotSocio)
        && await pidioAccesoHacePoco(supabase, socioQueEscribe)) {
        const texto = textoCodigoEscritoAqui(socioQueEscribe.nombre);
        await sendWhatsAppMessage(phoneNumber, texto, { wamid });
        await persistirTurnoDictado(supabase, waFingerprint, messageText, texto, '2.2292 el código de acceso se escribe en queswa.app');
        console.log(`🔢 [WA Webhook] 2.2292 el socio /${socioQueEscribe.slug} escribió aquí su código de acceso`);
        return;
      }
      // 2.221 Los 12 Niveles con su paquete (2 oct 2026, Miguel Barahona,
      // Visionario): la tarifa del paquete con su vigencia —vence— y su caso en su
      // Centro de Mando, donde Queswa se lo calcula. El modelo la componía mal. Ver wa-simulador.ts.
      const paqueteNiveles = paqueteParaNivelesSocio(messageText, _ultimoBotSocio);
      if (paqueteNiveles) {
        const texto = respuestaNivelesSocio(paqueteNiveles);
        await sendWhatsAppMessage(phoneNumber, texto, { wamid });
        await persistirTurnoDictado(supabase, waFingerprint, messageText, texto, '2.221 los 12 Niveles a la tarifa del paquete');
        console.log(`📊 [WA Webhook] 2.221 el socio /${socioQueEscribe.slug} pidió Los 12 Niveles con ${paqueteNiveles} — tarifa con su vigencia`);
        return;
      }
      // 2.222 / 2.223 La estrategia para el socio (Director, 2 oct 2026): la pide y
      // recibe el VIDEO, el mismo que ve su prospecto; el «sí» a estudiarla, o
      // pedirla en detalle, recibe los cuatro pasos y la tabla con SU tarifa, más
      // el enlace a la pantalla de los números de su presentación.
      const pasoNiveles = pasoNivelesSocio(messageText, _ultimoBotSocio, esAceptacion(messageText));
      if (pasoNiveles === 'video') {
        await sendWhatsAppMessage(phoneNumber, ENTRADA_VIDEO_NIVELES_SOCIO, { wamid });
        // Meta no garantiza el orden de dos envíos seguidos: la pausa es obligatoria.
        if (wamid) await marcarLeidoYEscribiendo(wamid);
        await new Promise((res) => setTimeout(res, 800));
        // El socio de Estados Unidos, con el video de allá (27 nov 2026).
        const usSocio = paisQueEscribe === 'US';
        const vozSocio = usSocio ? NIVELES_01_US : vozVideoDoceNiveles();
        const envio = await sendVideo(phoneNumber, usSocio ? VIDEO_DOCE_NIVELES_US_WA : VIDEO_DOCE_NIVELES_WA, CIERRE_VIDEO_NIVELES_SOCIO);
        if (!envio.ok) {
          console.warn(`⚠️ [WA Webhook] 2.222 el video no salió (${envio.error}) — va el texto`);
          await sendWhatsAppMessage(phoneNumber, `${vozSocio}\n\n${CIERRE_VIDEO_NIVELES_SOCIO}`);
        }
        await persistirTurnoDictado(supabase, waFingerprint, messageText,
          `${ENTRADA_VIDEO_NIVELES_SOCIO}\n\n[Video «Los 12 Niveles», 59 s. Lo que dice la voz:]\n\n${vozSocio}\n\n${CIERRE_VIDEO_NIVELES_SOCIO}`,
          '2.222 el video de Los 12 Niveles (socio)');
        console.log(`🎬 [WA Webhook] 2.222 video «Los 12 Niveles» al socio /${socioQueEscribe.slug}`);
        return;
      }
      if (pasoNiveles === 'detalle') {
        const paqueteSocio = await paqueteDelSocio(supabase, socioQueEscribe.constructorId);
        const texto = detalleNivelesSocio(paqueteSocio, paisQueEscribe, enlacePresentacion(socioQueEscribe.slug, 8, paisQueEscribe));
        await sendWhatsAppMessage(phoneNumber, texto, { wamid });
        await persistirTurnoDictado(supabase, waFingerprint, messageText, texto, '2.223 Los 12 Niveles en detalle (socio)');
        console.log(`📊 [WA Webhook] 2.223 detalle de Los 12 Niveles al socio /${socioQueEscribe.slug} (${paqueteSocio ?? 'sin paquete → Kit'})`);
        return;
      }
      // ─── 2.225 El distribuidor del socio que quiere activarse (5 oct 2026) ──
      // «Tiene código conmigo y quiere generar» (Miguel Barahona, Carolina): esa
      // persona ya está en su sistema y lo que necesita es su propia cuenta, no
      // una invitación. Queswa pide los tres datos y la solicitud va a
      // administración (sistema@creatuactivo.com); nadie activa por fuera de
      // ella. Motivo y copy → wa-activacion-distribuidor.ts.
      // Desde el 29 nov el «sí» a la pregunta del código abre el nodo solo si ELLA
      // quiere trabajar; si el socio pidió cómo decirle, es reactivar y redacta el
      // esqueleto (Miguel y Neaydi, 26 nov). Y la cuenta sale con el código activo.
      if (detectarDistribuidorQuiereActivarse(messageText, _ultimoBotSocio, pedidoAntesDelUltimoBot(historial))) {
        await sendWhatsAppMessage(phoneNumber, PIDE_DATOS_DISTRIBUIDOR, { wamid });
        await persistirTurnoDictado(supabase, waFingerprint, messageText, PIDE_DATOS_DISTRIBUIDOR, '2.225 distribuidor del socio: pide los datos');
        console.log(`🪪 [WA Webhook] 2.225 el socio /${socioQueEscribe.slug} tiene un distribuidor que quiere activarse — se piden los datos`);
        return;
      }
      if (botPidioDatosDistribuidor(_ultimoBotSocio) && !/[?¿]/.test(messageText)) {
        const datos = extraerDatosDistribuidor(messageText);
        if (datos.nombre && datos.whatsapp) {
          // Sin la compra del ciclo, primero va su compra (Director, 29 nov 2026).
          const estadoGano = datos.codigo ? await estadoCodigoEnGano(supabase, datos.codigo) : null;
          if (frenaPorCodigoInactivo(estadoGano)) {
            const texto = textoCodigoSinCompra(datos.nombre, estadoGano!);
            await sendWhatsAppMessage(phoneNumber, texto, { wamid });
            await persistirTurnoDictado(supabase, waFingerprint, messageText, texto, '2.225 distribuidor del socio: sin la compra del ciclo');
            console.log(`🪪 [WA Webhook] 2.225 el código de esa persona no tiene la compra del ciclo (${estadoGano!.pv} PV) — /${socioQueEscribe.slug} recibe «primero va su compra»`);
            return;
          }
          const envio = await solicitarActivacionDistribuidor(socioQueEscribe, phoneNumber, datos, messageText, estadoGano);
          const texto = envio.ok ? textoSolicitudEnviada(datos.nombre) : TEXTO_SOLICITUD_NO_ENVIADA;
          if (!envio.ok) console.warn(`⚠️ [WA Webhook] 2.225 la solicitud de activación NO salió: ${envio.error}`);
          await sendWhatsAppMessage(phoneNumber, texto, { wamid });
          await persistirTurnoDictado(supabase, waFingerprint, messageText, texto, `2.225 distribuidor del socio: solicitud ${envio.ok ? 'enviada' : 'NO enviada'}`);
          console.log(`🪪 [WA Webhook] 2.225 solicitud de activación de ${datos.nombre} (${datos.whatsapp}, ${datos.codigo || 'sin código'}) por /${socioQueEscribe.slug} → ${envio.ok ? 'administración' : 'falló'}`);
          return;
        }
        if (datos.nombre || datos.whatsapp || datos.codigo) {
          const texto = textoFaltanDatos(datos);
          await sendWhatsAppMessage(phoneNumber, texto, { wamid });
          await persistirTurnoDictado(supabase, waFingerprint, messageText, texto, '2.225 distribuidor del socio: faltan datos');
          return;
        }
      }
      // ─── 2.226 El socio pide su acceso al Centro de Mando (5 oct 2026) ──────
      // Escribe desde el número con que está registrado: esa es la identidad
      // (Director). Se manda el acceso sin invitación de por medio.
      if (detectarPideAcceso(messageText)) {
        const envio = await enviarAccesoDashboard(supabase, socioQueEscribe);
        const texto = envio.ok ? TEXTO_ACCESO_ENVIADO : ACCESO_NO_ENVIADO;
        if (!envio.ok) console.warn(`⚠️ [WA Webhook] 2.226 acceso NO enviado a /${socioQueEscribe.slug}: ${envio.error}`);
        await sendWhatsAppMessage(phoneNumber, texto, { wamid });
        await persistirTurnoDictado(supabase, waFingerprint, messageText, texto, `2.226 acceso directo${envio.ok ? '' : ' (NO enviado)'}`);
        console.log(`🔑 [WA Webhook] 2.226 el socio /${socioQueEscribe.slug} pidió su acceso → ${envio.ok ? 'enviado' : 'falló'}`);
        return;
      }
      // ─── 2.2291 «¿Cómo descargo la aplicación?» (10 dic 2026) ──────────────
      // Ruth, 9 dic: el mensaje cayó al vector, que le sirvió el fragmento del
      // prospecto («no hay nada que descargar… el acceso le llega a su correo»)
      // y le ofreció un correo recortado de su ficha. Recibe los pasos de su
      // teléfono, con la guía en video, y cómo se entra. Va después del 2.226:
      // quien ya la tiene y no puede entrar recibe el acceso. → wa-socio-app.ts.
      if (messageText && socioPreguntaComoInstalar(messageText)) {
        const texto = textoComoInstalar(socioQueEscribe.nombre);
        await sendWhatsAppMessage(phoneNumber, texto, { wamid });
        await persistirTurnoDictado(supabase, waFingerprint, messageText, texto, '2.2291 cómo instalar la aplicación');
        console.log(`📲 [WA Webhook] 2.2291 el socio /${socioQueEscribe.slug} preguntó cómo instalar la aplicación`);
        return;
      }
      const motivo = detectarPideFuncionDashboard(messageText);
      // Solo la pieza de verdad (guion, video, flyer) se le deja a 2.49: «un
      // mensaje para dueños de restaurantes» es del Dashboard, no una pieza.
      if (motivo && !detectarPidePieza(messageText)) {
        const texto = invitacionAlDashboard(socioQueEscribe.nombre, motivo, _yaInvitado);
        await sendWhatsAppMessage(phoneNumber, texto);
        await persistirTurnoDictado(supabase, waFingerprint, messageText, texto, '2.22 invitación al Centro de Mando');
        console.log(`🏛️ [WA Webhook] 2.22 el socio /${socioQueEscribe.slug} pide ${motivo} — invitado al Centro de Mando${_yaInvitado ? ' (insiste)' : ''}`);
        return;
      }
      // ─── 2.227 «¿Con cuánta plata se arranca?», al socio (20 oct 2026) ─────
      // Se lo preguntan los suyos desde el video del día 43. Recibe lo que ÉL
      // puede responder, en burbuja aparte para copiarlo, con las cifras de su
      // país; antes el modelo le reenviaba la tabla del prospecto. Va después de
      // la invitación al Centro de Mando: el mensaje para un negocio es de allá.
      // Texto aprobado y su porqué → wa-plata-socio.ts.
      if (preguntaPorPlataParaEmpezar(messageText)) {
        const texto = respuestaPlataParaElSocio(paisQueEscribe);
        await sendWhatsAppMessage(phoneNumber, texto, { wamid, borradorAparte: true });
        await persistirTurnoDictado(supabase, waFingerprint, messageText, texto, '2.227 con cuánta plata se arranca (socio)');
        console.log(`💵 [WA Webhook] 2.227 el socio /${socioQueEscribe.slug} preguntó con cuánta plata se arranca`);
        return;
      }
    }

    // ─── 2.51 Quien ya es distribuidor (8 oct 2026, caso Aldo Moller) ─────────
    // De otro equipo de Gano Excel, o de este con un número que no se reconoce.
    // Va antes de los demás nodos: el «sí» a «¿Su código es de Gano Excel?» es
    // suyo, y otro nodo podría leerlo como aceptación de otra cosa. Otra compañía
    // y el código viejo siguen a sus respuestas del arsenal (NET_01 y NET_02).
    {
      const nodoDistribuidor = await atenderDistribuidorActivo({
        mensaje:         messageText ?? '',
        historial,
        yaMarcado:       existingProspect?.device_info?.distribuidor_otro_equipo === true,
        socioQueEscribe: !!socioQueEscribe,
        esSocioNuestro:  (nombre) => esSocioNuestroPorNombre(supabase, nombre),
      });
      if (nodoDistribuidor?.texto) {
        await sendWhatsAppMessage(phoneNumber, nodoDistribuidor.texto, { wamid });
        await persistirTurnoDictado(supabase, waFingerprint, messageText, nodoDistribuidor.texto, nodoDistribuidor.nodo);
        if (nodoDistribuidor.marcarFicha) {
          await (supabase as any).rpc('update_prospect_data', { // eslint-disable-line @typescript-eslint/no-explicit-any
            p_fingerprint_id: waFingerprint, p_data: nodoDistribuidor.marcarFicha, p_constructor_id: undefined,
          });
        }
        if (nodoDistribuidor.avisarAlEquipo) {
          waitUntil(pushAlDashboard(
            process.env.EQUIPO_CONSTRUCTOR_ID || 'luis-cabrejo-1288',
            nodoDistribuidor.avisarAlEquipo.titulo,
            `${contactName && contactName !== 'Constructor' ? `${contactName} · ` : ''}${nodoDistribuidor.avisarAlEquipo.cuerpo}`,
          ));
        }
        // Que ya es distribuidor de Gano Excel también es noticia para el socio
        // o el equipo: el aviso «está avanzando» lo lee de la ficha recién marcada.
        if (nodoDistribuidor.marcarFicha?.distribuidor_otro_equipo === true) {
          waitUntil(revisarDestacado(supabase, {
            dest: destinatarioDe(patrocinador ?? await resolverSocioDelProspecto(supabase, existingProspect?.constructor_id)),
            fingerprint: waFingerprint,
            nombre: contactName,
            contacto: phoneNumber,
            historial,
            mensaje: messageText ?? '',
          }));
        }
        console.log(`🧭 [WA Webhook] ${nodoDistribuidor.nodo} — dictado por el conductor`);
        return;
      }
    }

    // ─── 2.23 La consulta con la pareja — nodo dictado ───────────────────────
    // «Voy a consultarlo con mi esposa» no es una objeción, y tampoco se deja ir
    // con una despedida cortés (el 100 % vuelve con «yo le aviso»). Tres turnos
    // dictados por el backend, sin modelo: se OFRECE un enlace para la pareja;
    // si acepta, se entrega con un cierre por opciones («¿mañana, o en dos
    // días?»); con el plazo, se confirma y se avisa al socio. Todo en
    // src/lib/wa-pareja.ts. Va ANTES de los demás nodos y del motor, y solo
    // mira el último mensaje del bot — igual que todo el canal. No aplica al
    // socio: sus dudas son operativas.
    if (!socioQueEscribe) {
      const _ultimoBotPareja = [...historial].reverse().find((m) => m.role === 'assistant')?.content ?? '';
      let respuestaPareja: string | null = null;
      let plazoParaAviso: string | null = null;

      if (botOfrecioPlazo(_ultimoBotPareja)) {
        const plazo = interpretarPlazo(messageText);
        if (plazo) {
          const socioP = patrocinador ?? await resolverSocioDelProspecto(supabase, existingProspect?.constructor_id);
          respuestaPareja = textoConfirmacionPlazo(plazo, socioP?.nombre);
          // El acuerdo es lo que vuelve verdad el «le escribo mañana»: sin él,
          // el texto promete un seguimiento que nadie ejecuta (Director, 30 ago).
          await guardarAcuerdo(supabase, {
            fingerprintId: waFingerprint,
            telefono:      phoneNumber,
            // El cron arma «…para retomar {que}», así que va como frase nominal.
            que:           'lo que iba a conversar con su pareja',
            cuando:        fechaDelPlazo(plazo),
            nombre:        contactName ?? null,
            constructorId: existingProspect?.constructor_id ?? patrocinador?.userId ?? null,
          });
          plazoParaAviso = plazo;
        } else if (/le aviso|les aviso|yo (le|les) (escribo|cuento|digo)|despu[eé]s|luego|no s[eé]|ya veremos/i.test(messageText)) {
          const socioP = patrocinador ?? await resolverSocioDelProspecto(supabase, existingProspect?.constructor_id);
          const socioNombre = socioP?.nombre?.split(/\s+/).slice(0, 2).join(' ') || 'el equipo de creatuactivo.com';
          respuestaPareja = `Claro. Le aviso a ${socioNombre} que lo están conversando, y cuando quieran retomarlo me escribe por aquí.`;
          plazoParaAviso = 'sin fecha';
        }
      // La oferta del enlace sobrevive una digresión: «¿Se lo genero?» → «¿En
      // serio?» → respuesta del motor → «Sí». Con solo el último mensaje, ese
      // «sí» caía al motor, que el 31 ago inventó un enlace que no existe
      // (creatuactivo.com/s/…). La aceptación busca la oferta en los últimos
      // turnos; la negativa solo aplica si la oferta fue el turno anterior.
      // ⚠️ Si la respuesta al nombre trae VOLICIÓN («me interesa iniciar…, vivo
      // en Cali»), no es una respuesta al nombre: es una intención nueva, y el
      // nodo se aparta para que llegue a la radicación (prueba del Director,
      // 3 sep 2026: el enlace de la pareja se tragó el «me interesa iniciar»).
      // …ni una PREGUNTA o un tema nuevo («Hay requisitos para cobrar», turno 14
      // de la prueba del 3 sep): el nodo entregó el enlace como si fuera el
      // nombre. Lo que no es nombre, ni «no», ni volición, se deja pasar.
      } else if (RE_PIDIO_NOMBRE_PAREJA.test(_ultimoBotPareja) && !RE_VOLICION.test(messageText)
        && !(/[?¿]/.test(messageText) || /(?<![a-záéíóúñ])(hay|c[oó]mo|cu[aá]nto|cu[aá]l(es)?|qu[eé]|d[oó]nde|cu[aá]ndo|puedo|tienes?|requisitos?|precio|paquetes?|cobrar)(?![a-záéíóúñ])/i.test(messageText))) {
        // El turno del NOMBRE DE LA PAREJA (Director, 31 ago 2026): se guarda
        // en la ficha (device_info.pareja_nombre) y la ruta /s/ lo pone en el
        // texto del enlace — ella llega diciendo su nombre y se la recibe con
        // él. Si el mensaje no trae un nombre legible, el enlace sale igual:
        // el dato nunca es peaje. Solo un «no» claro cierra sin enlace.
        const _nombreParejaDado = leerNombrePedido(messageText);
        if (!_nombreParejaDado && /(?<![a-záéíóúñ])(no|mejor no|todav[ií]a|despu[eé]s|luego|yo le aviso)(?![a-záéíóúñ])/i.test(messageText)) {
          respuestaPareja = textoSinEnlace();
          plazoParaAviso = 'sin enlace, sin fecha';
        } else {
          if (_nombreParejaDado) {
            try {
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              await (supabase as any).rpc('update_prospect_data', {
                p_fingerprint_id: waFingerprint,
                p_data: { pareja_nombre: _nombreParejaDado },
                p_constructor_id: patrocinador?.userId ?? existingProspect?.constructor_id ?? null,
              });
            } catch { /* best-effort */ }
          }
          respuestaPareja = textoEntregaEnlace(enlaceCortoPareja(phoneNumber));
        }
      // La oferta «reciente» NO se lleva un «sí» cuando el último mensaje del bot
      // terminó en OTRA pregunta (turno 13 de la prueba del 3 sep: el «sí» era a
      // «¿Le abro el pedido?» y lo tomó la pareja). Como toda respuesta de Queswa
      // cierra preguntando, «reciente» solo vale si el bot no dejó pregunta abierta.
      } else if (botOfrecioEnlace(_ultimoBotPareja) || (enlaceOfrecidoReciente(historial) && aceptaEnlace(messageText) && !/\?\s*$/.test(_ultimoBotPareja.trim()))) {
        if (aceptaEnlace(messageText)) {
          // Antes de generar el enlace se pregunta el nombre de la pareja
          // (Director, 31 ago 2026); la entrega ocurre en el turno siguiente,
          // con el enlace corto que /s/[codigo] resuelve en el clic.
          respuestaPareja = textoPedirNombrePareja();
        } else if (/(?<![a-záéíóúñ])(no|todav[ií]a|a[uú]n|despu[eé]s|luego|yo le aviso|mejor no)(?![a-záéíóúñ])/i.test(messageText)) {
          respuestaPareja = textoSinEnlace();
          plazoParaAviso = 'sin enlace, sin fecha';
        }
      } else if (detectarConsultaConPareja(messageText)) {
        respuestaPareja = textoOfrecerEnlace();
      }

      if (respuestaPareja) {
        await sendWhatsAppMessage(phoneNumber, respuestaPareja, { wamid });
        await persistirTurnoDictado(supabase, waFingerprint, messageText, respuestaPareja, '2.23 pareja');
        if (plazoParaAviso) {
          const socioP = patrocinador ?? await resolverSocioDelProspecto(supabase, existingProspect?.constructor_id);
          await avisarAlSocioPareja({ nombreProspecto: contactName, whatsapp: phoneNumber, plazo: plazoParaAviso, nombreSocio: socioP?.nombre });
        }
        console.log(`💑 [WA Webhook] Nodo pareja atendido para ${phoneNumber}${plazoParaAviso ? ` (plazo: ${plazoParaAviso})` : ''} — turno cerrado sin motor`);
        return;
      }
    }

    // ─── 2.235 El PROSPECTO pregunta qué es el modo Waze ──────────────────────
    // Recibe `WHY_APP_01` —lo que recibiría, su aplicación personalizada—, que el
    // Director ratificó como la respuesta del prospecto (5 oct 2026). Al socio le
    // responde el nodo 1.392 con la versión del distribuidor. Determinístico:
    // con un error de dedo el vector mandaba la Luvoco. Vive en el conductor: la
    // web responde igual.
    if (!socioQueEscribe && messageText) {
      const nodoWaze = await atenderModoWaze(messageText, supabase, 'whatsapp');
      if (nodoWaze?.texto) {
        await sendWhatsAppMessage(phoneNumber, nodoWaze.texto);
        await persistirTurnoDictado(supabase, waFingerprint, messageText, nodoWaze.texto, nodoWaze.nodo);
        console.log(`🧭 [WA Webhook] ${nodoWaze.nodo} — ${phoneNumber} → WHY_APP_01`);
        return;
      }
    }

    // ─── 2.24 Enlace al catálogo ──────────────────────────────────────────────
    // La URL de la página de productos es determinística (el slug del socio +
    // /productos), así que la emite el webhook y no el modelo. En la prueba del
    // 22 ago el motor primero dijo que no tenía el enlace y después lo armó por
    // su cuenta; acertó, pero un slug distinto habría caído en la mini-landing.
    // El «sí» al cierre de las respuestas de salud («¿le muestro el catálogo
    // completo?») entra por aquí: el enlace lo emite el backend con el ref del socio.
    // ─── 2.49 Pide una pieza publicitaria ─────────────────────────────────────
    // Queswa no redacta guiones, videos ni diapositivas desde WhatsApp (Director,
    // 9 sep 2026); ofrece las imágenes aprobadas. El «sí» va por 2.25a.
    // 2.49b/c — Al SOCIO, las piezas no salen por WhatsApp: el enlace de su
    // Centro de Mando, con el flyer de cada producto que nombra ya elegido
    // (Director, 7 dic 2026; ver atenderPiezaDeProductosSocio). Hasta ese día
    // se le mandaba aquí la foto de cada producto.
    if (socioQueEscribe) {
      const _ultimoBotSocio = [...historial].reverse().find((m) => m.role === 'assistant')?.content ?? '';
      const nodoSocio = atenderPiezaDeProductosSocio(messageText, _ultimoBotSocio);
      if (nodoSocio?.texto) {
        await pisoDeEscritura();
        const enviado = await sendText(phoneNumber, nodoSocio.texto);
        if (enviado.ok) {
          await persistirTurnoDictado(supabase, waFingerprint, messageText, nodoSocio.texto, nodoSocio.nodo);
          console.log(`🎬 [WA Webhook] ${nodoSocio.nodo} — /${socioQueEscribe.slug}, turno cerrado sin motor`);
          return;
        }
      }
    }
    {
      const _ultimoBotPieza = [...historial].reverse().find((m) => m.role === 'assistant')?.content ?? '';
      const nodoPieza = atenderPidePieza(messageText, _ultimoBotPieza, !!socioQueEscribe);
      if (nodoPieza?.texto) {
        await pisoDeEscritura();
        const enviado = await sendText(phoneNumber, nodoPieza.texto);
        if (enviado.ok) {
          await persistirTurnoDictado(supabase, waFingerprint, messageText, nodoPieza.texto, nodoPieza.nodo);
          console.log(`🎬 [WA Webhook] ${nodoPieza.nodo} — turno cerrado sin motor`);
          return;
        }
        console.warn(`⚠️ [WA Webhook] ${nodoPieza.nodo}: no se pudo enviar (${enviado.error}) — sigue al motor`);
      }
    }

    // ─── 2.50 Cuánto hay que mover para cubrir la compra ──────────────────────
    // «¿Cuánto necesita ganar una persona para consumir una caja a la semana?»
    // (Yesid, 29 sep 2026). El precio y el volumen que la cubre, al 10% y al
    // 17%, con las tablas del simulador. Va antes del pedido (2.45): «cuánto
    // tengo que vender para comprar una caja» no es alguien comprando.
    {
      const nodoCubrir = atenderCubrirCompra(messageText, paisQueEscribe, !!socioQueEscribe);
      if (nodoCubrir?.texto) {
        await pisoDeEscritura();
        const enviado = await sendText(phoneNumber, nodoCubrir.texto);
        if (enviado.ok) {
          await persistirTurnoDictado(supabase, waFingerprint, messageText, nodoCubrir.texto, nodoCubrir.nodo);
          console.log(`🧮 [WA Webhook] ${nodoCubrir.nodo} — turno cerrado sin motor`);
          return;
        }
        console.warn(`⚠️ [WA Webhook] ${nodoCubrir.nodo}: no se pudo enviar (${enviado.error}) — sigue al motor`);
      }
    }

    {
      const nodoCatalogo = await atenderEnlaceCatalogo(messageText, historial, async () => {
        const propio: string | null = socioQueEscribe?.slug ?? null;
        if (propio) return propio;
        const refSocio = patrocinador?.constructorId ?? existingProspect?.device_info?.invited_by ?? null;
        return slugDelSocio(supabase, refSocio);
      });
      if (nodoCatalogo?.texto) {
        await pisoDeEscritura();
        const enviado = await sendText(phoneNumber, nodoCatalogo.texto);
        if (enviado.ok) {
          await persistirTurnoDictado(supabase, waFingerprint, messageText, nodoCatalogo.texto, nodoCatalogo.nodo);
          console.log(`🔗 [WA Webhook] ${nodoCatalogo.nodo} — turno cerrado sin motor`);
          return;
        }
        console.warn(`⚠️ [WA Webhook] Enlace al catálogo no se pudo enviar: ${enviado.error}`);
      }
    }

    // ─── 2.25 Foto de un producto ─────────────────────────────────────────────
    // Pedir la foto de un producto es de lo más común en el canal, y hasta ahora
    // Queswa solo podía describirlo. Se envía SOLO si la persona la pide y nombra
    // un producto: mandarla porque el producto se mencionó convierte la
    // conversación en un catálogo que dispara solo.
    //
    // ⚠️ La imagen va SIN declaración de salud en el pie — nombre, presentación,
    // precio y registro sanitario. Ver la nota de cabecera de wa-productos.ts:
    // una imagen con promesa es publicidad de producto, y esa se juzga con la
    // vara de la etiqueta, no con la de una conversación.
    // ⚠️ EL MOTOR NO SABE QUE LA FOTO SALIÓ, y por eso este bloque cierra el
    // turno cuando puede. En la prueba del 20 ago la persona recibió la imagen y
    // debajo un texto que decía "por este canal no puedo enviar imágenes",
    // rematado con una oferta sobre OTRO producto. El modelo no tenía cómo
    // saberlo: la imagen la manda el webhook, no él.
    //
    // Si el mensaje pide SOLO la foto, el turno se cierra aquí — imagen más una
    // pregunta dictada sobre ESE producto. Si además trae una pregunta ("la foto
    // y cuánto cuesta"), sigue al motor y se le avisa por el pageContext que la
    // imagen ya está entregada.
    let fotoEnviada: string | null = null;
    // 2.25a (la línea o el portafolio) y 2.25b (un producto) viven en el
    // conductor desde el 5 sep 2026: decide y arma el pie; aquí solo se envía.
    {
      // Al socio, la foto le llega con su enlace: la pide para reenviarla.
      const foto = atenderFoto(messageText, historial, socioQueEscribe?.slug ?? null);
      // Al socio, desde el 7 dic 2026, no va la foto: va su Centro de Mando.
      if (foto && socioQueEscribe) {
        const r = centroDeMandoEnLugarDeFoto(foto);
        await pisoDeEscritura();
        const enviado = await sendText(phoneNumber, r.texto!);
        if (enviado.ok) {
          await persistirTurnoDictado(supabase, waFingerprint, messageText, r.texto!, r.nodo);
          console.log(`🎬 [WA Webhook] ${r.nodo} — /${socioQueEscribe.slug}, turno cerrado sin motor`);
          return;
        }
      } else if (foto) {
        await pisoDeEscritura();
        const enviada = await sendImage(phoneNumber, foto.url, foto.pie);
        if (enviada.ok) {
          fotoEnviada = foto.nombre;
          console.log(`📷 [WA Webhook] ${foto.nodo} enviada a ${phoneNumber}`);
          if (foto.cierraTurno) {
            // Se persiste el PIE tal cual, no un marcador entre corchetes: el
            // modelo lee este turno en el hilo, y con "[Foto ... enviada]" lo
            // interpretaba como que el tema eran las imágenes (21 ago).
            await persistirTurnoDictado(supabase, waFingerprint, messageText, foto.pie, foto.nodo);
            console.log('📷 [WA Webhook] Turno cerrado sin motor');
            return;
          }
        } else {
          console.warn(`⚠️ [WA Webhook] ${foto.nodo} no se pudo enviar: ${enviada.error}`);
        }
      } else if (pideImagen(messageText)) {
        console.log('📷 [WA Webhook] Pidió imagen pero no nombró un producto reconocible — responde el motor');
      }
    }

    // ─── 2.29 ¿Ya radicó? — lo consumen el simulador, el cierre y el motor ────
    // Hasta el 27 ago 2026 esto se miraba solo en el cierre (2.5): el simulador
    // le preguntó a Liliana con cuál paquete arrancaba dos minutos después de que
    // radicara el ESP-1, y el motor, ante un «Perfecto», volvió a pedirle los
    // cuatro datos. La radicación es un estado de la conversación, y todos los
    // nodos que hablan después la tienen que conocer.
    const socio = patrocinador ?? await resolverSocioDelProspecto(supabase, existingProspect?.constructor_id);

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const { data: filaRadicacion } = await (supabase as any)
      .from('pending_activations')
      .select('id, plan_type')
      .eq('fingerprint_id', waFingerprint)
      .maybeSingle();
    // `plan_type` habla el vocabulario del Dashboard (inicial / estrategico /
    // visionario); aquí se traduce al código ESP, que es el que entiende todo lo demás.
    const radicacionPrevia: { paquete: string } | null = filaRadicacion
      ? {
          paquete: /vision/i.test(filaRadicacion.plan_type ?? '') ? 'ESP-3'
            : /estrat|empres/i.test(filaRadicacion.plan_type ?? '') ? 'ESP-2'
            : 'ESP-1',
        }
      : null;
    if (radicacionPrevia) console.log(`📌 [WA Webhook] ${waFingerprint} ya radicó (${radicacionPrevia.paquete})`);

    // El hilo de Los 12 Niveles se lee ANTES del simulador: el nodo 2.3 lo marca
    // cuando el escenario es de niveles, y hasta el 4 sep 2026 la función se
    // declaraba más abajo — un `const` en zona muerta que reventaba ese camino.
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const hiloDoceNiveles = !!(existingProspect?.device_info as any)?.hilo_12_niveles
      || historial.some((m) => /12 Niveles|duplicaci[oó]n 2×2/i.test(m.content))
      || /12 niveles/i.test(messageText);
    const marcarHiloDoceNiveles = async () => {
      try {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        await (supabase as any).rpc('update_prospect_data', {
          p_fingerprint_id: waFingerprint,
          p_data: { hilo_12_niveles: true },
          p_constructor_id: patrocinador?.userId ?? existingProspect?.constructor_id ?? null,
        });
      } catch { /* best-effort */ }
    };
    // Temperatura por AVANCE (21 sep 2026). Los turnos dictados no pasan por el
    // motor, así que su puntuación de interés nunca se mueve: el prospecto del
    // 20 sep recorrió la estrategia, usó el simulador, vio el GEN5 y preguntó
    // «¿qué debo hacer yo?» y quedó «frío» con interés 0 — y el Centro de Mando
    // solo levanta la mano por los calientes. Aquí sube por lo que hizo: la
    // estrategia lo pone tibio; el simulador, la tabla, el GEN5 o la vinculación
    // lo ponen caliente. Solo sube, nunca baja; el motor respeta la marca
    // (`temperatura_por_avance`) y no la pisa con un turno de puntuación baja.
    const RANGO_TEMPERATURA: Record<string, number> = { frio: 0, tibio: 1, caliente: 2, listo: 3 };
    const marcarTemperatura = async (nivel: 'tibio' | 'caliente') => {
      if (socioQueEscribe) return;
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const actual = String((existingProspect?.device_info as any)?.momento_optimo ?? 'frio');
      if ((RANGO_TEMPERATURA[actual] ?? 0) >= RANGO_TEMPERATURA[nivel]) return;
      try {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        await (supabase as any).rpc('update_prospect_data', {
          p_fingerprint_id: waFingerprint,
          p_data: { momento_optimo: nivel, temperatura_por_avance: nivel },
          p_constructor_id: patrocinador?.userId ?? existingProspect?.constructor_id ?? null,
        });
        console.log(`🌡️ [WA Webhook] ${phoneNumber} pasa a ${nivel} por avance`);
      } catch { /* best-effort */ }
    };
    // Preguntar un precio o cómo se compra también es avance (22 sep 2026): el
    // prospecto del 20 sep volvió al día siguiente a preguntar cuánto cuesta una
    // caja y siguió «frío, interés 0» — al socio nunca le llegó. Esas preguntas
    // van al motor, no al conductor, así que aquí se marcan antes de atenderlas.
    // Y la inversión es el precio del negocio (15 oct 2026): Gerardo Velásquez
    // volvió a los seis días con «Cuánto es la inversión minima», pidió ver el
    // ESP-1 y su ficha siguió «frío, interés 0» en el Radar de Jeisson.
    if (!socioQueEscribe && /cu[aá]nto\s+(vale|cuesta|sale)|\bprecio\b|c[oó]mo\s+(se pide|lo pido|se compra|lo compro|compro|pedir|comprar)|d[oó]nde\s+(lo|la|los)?\s*(compro|consigo|pido)|inversi[oó]n\s+(m[ií]nima|inicial|para (empezar|iniciar|arrancar|entrar))|cu[aá]nto\s+(es|son|seria|ser[ií]a)\s+(la\s+)?inversi[oó]n|cu[aá]nto\s+(hay que|tengo que|toca|debo|se debe)\s+invertir|cu[aá]nto\s+(vale|cuesta|es)\s+(el\s+)?(kit|paquete)/i.test(messageText)) {
      await marcarTemperatura('tibio');
    }
    // Llegar al TERCER botón de la apertura —«Qué debo hacer yo»— también es
    // avance (22 sep 2026): Isabella Rojas recorrió los tres botones, aceptó ver
    // los productos y quedó «fría, interés 0», así que al socio no le llegó
    // ninguna señal de alguien que acababa de hacer cuatro preguntas seguidas.
    // Es el botón más hondo de la apertura: quien lo toca ya se está imaginando
    // haciéndolo.
    if (!socioQueEscribe && /^\s*qu[eé] debo hacer yo\s*[?.!]*\s*$/i.test(messageText)) {
      await marcarTemperatura('tibio');
    }
    // ─── 2.3 El escenario del simulador se responde dictado ───────────────────
    // La persona acaba de elegir tarifa y clientes (o paquete y cantidad) y vio
    // el resultado en el Flow. Lo que espera es que la conversación reconozca
    // SU cifra — no el ejemplo fijo del motor, que respondía al 17% del
    // Visionario a quien había elegido el Empresarial al 16% (19 ago 2026). Se
    // calcula con las tablas del Flow en wa-simulador.ts y no pasa por el modelo.
    // Si el payload viene raro y no se puede calcular, sigue al motor como antes.
    if (vieneDelSimulador && escenarioSimulador) {
      // Si la composición ya se mostró u ofreció, el cierre del escenario no la
      // vuelve a ofrecer: pide la elección (prueba conversacional del 20 ago —
      // repetía "¿le muestro qué trae el Empresarial?" ya atendida).
      const opciones = {
        // La cifra en la moneda de quien escribe (2 oct 2026, Yellitza: +1 con el resultado en pesos).
        pais: paisQueEscribe,
        composicionYaOfrecida: historial.some((m) =>
          m.role === 'assistant' && /qu[eé] (productos )?trae el paquete|le activa inmediatamente este inventario/i.test(m.content)),
        // La estrategia ya se mostró: el simulador de renta no la vuelve a ofrecer.
        estrategiaYaVista: historial.some((m) => m.role === 'assistant' && /12 Niveles/i.test(m.content)),
        // Ya radicó: el cierre vuelve sobre SU paquete, no sobre la elección
        // (Liliana, 27 ago 2026: eligió ESP-1 y el simulador le preguntó con cuál).
        radicado: radicacionPrevia
          ? {
              paquete: radicacionPrevia.paquete,
              socio:   socio?.nombre?.split(/\s+/).slice(0, 2).join(' '),
              composicionVista: historial.some((m) =>
                m.role === 'assistant'
                && new RegExp(`${radicacionPrevia.paquete}[^\\n]{0,30}le activa inmediatamente este inventario`, 'i').test(m.content)),
            }
          : undefined,
      };
      const respuestaSimulador = 'tipo' in escenarioSimulador
        ? (escenarioSimulador.tipo === 'niveles'
            ? respuestaNiveles(escenarioSimulador, opciones)
            : escenarioSimulador.tipo === 'regalia'
            ? respuestaRegalia(escenarioSimulador, opciones)
            : respuestaRenta(escenarioSimulador, opciones))
        : respuestaGen5(escenarioSimulador, opciones);
      if (!respuestaSimulador) {
        console.warn('⚠️ [WA Webhook] Escenario del simulador ilegible — el turno sigue al motor');
      } else {
      await sendWhatsAppMessage(phoneNumber, respuestaSimulador, { wamid });
      await persistirTurnoDictado(supabase, waFingerprint, messageText, respuestaSimulador, '2.3 resultado del simulador');
      if ('tipo' in escenarioSimulador && escenarioSimulador.tipo === 'niveles') await marcarHiloDoceNiveles();
      await marcarTemperatura('caliente');
      // Armar un escenario es avanzar (Director, 11 oct 2026): el socio —o el
      // equipo— recibe «⭐ … está avanzando». Este bloque cierra el turno antes
      // del 4.5, así que el aviso se revisa aquí.
      if (!socioQueEscribe) {
        waitUntil(revisarDestacado(supabase, {
          dest: destinatarioDe(socio),
          fingerprint: waFingerprint,
          nombre: contactName,
          contacto: phoneNumber,
          historial,
          mensaje: messageText ?? '',
        }));
      }
      console.log(`🧮 [WA Webhook] Escenario del simulador respondido dictado para ${phoneNumber}`);
      return;
      }
    }

    // ─── 2.4 → 2.44 EL HILO DE LOS 12 NIVELES Y EL SIMULADOR — conductor compartido ─
    // Desde el 4 sep 2026 estos nodos (NIVELES_01 por el nombre mal oído o el «sí»
    // a la estrategia · el «sí» a las ganancias por paquetes · el «sí» a cómo se
    // vincula · el «sí» a la tabla nivel por nivel · el simulador cuando lo
    // piden · el «sí» tras la salud) viven en `src/lib/queswa-conductor.ts`, que
    // decide y dicta para los dos canales. Aquí solo se ENTREGA: el texto por
    // Meta y, si el nodo trae simulador, la tarjeta del Flow. Un Flow completado
    // queda sellado en WhatsApp, por eso el reenvío manda una tarjeta nueva.
    const flowSimuladorId = flowSimuladorPara(phoneNumber);
    {
      const nodo = await atenderHiloNiveles({
        canal:               'whatsapp',
        mensaje:             messageText,
        historial,
        pais:                paisQueEscribe,
        socioNombre:         socio?.nombre?.split(/\s+/).slice(0, 2).join(' '),
        hiloDoceNiveles,
        vieneDelSimulador,
        simuladorDisponible: !!flowSimuladorId,
        socioQueEscribe:     !!socioQueEscribe,
        supabase,
        tenant:              'whatsapp',
      });
      if (nodo) {
        // El nodo con video (2.34, Los 12 Niveles — Director, 26 sep 2026): la
        // entrada, y el video con la pregunta final como pie, igual que «Cómo
        // funciona». La fila guarda lo que dice la voz y esa pregunta, así la
        // bitácora lo reconoce y el «sí» se lee contra ella. Si Meta no acepta
        // el video, el texto sigue a la entrada que ya salió.
        let persistirVideo: string | null = null;
        if (nodo.video && nodo.texto) {
          const { url, entrada } = nodo.video;
          const resto = nodo.texto.startsWith(entrada) ? nodo.texto.slice(entrada.length).trim() : nodo.texto;
          const r = _bitacoraDelTurno ? renovarOfertaVista(resto, _bitacoraDelTurno) : { texto: resto, cambio: null };
          if (r.cambio) console.log(`🔁 [WA Webhook] Oferta vista: ${r.cambio}`);
          const pie = r.texto.split('\n').map((l) => l.trim()).filter(Boolean).reverse().find((l) => l.endsWith('?'));
          await sendWhatsAppMessage(phoneNumber, entrada, { wamid });
          // Meta no garantiza el orden de dos envíos seguidos: la pausa es obligatoria.
          if (wamid) await marcarLeidoYEscribiendo(wamid);
          await new Promise((res) => setTimeout(res, 800));
          const envio = await enviarVideoYPreguntarAlFinal(supabase, phoneNumber, waFingerprint, url, 59, pie, 'video Los 12 Niveles', wamid);
          if (envio.ok) {
            const loQueDice = r.texto.split('\n').filter((l) => !l.trim().endsWith('?')).join('\n').trim();
            persistirVideo = `${entrada}\n\n[Video «Los 12 Niveles», 59 s. Lo que dice la voz:]\n\n${loQueDice}`;
            console.log(`🎬 [WA Webhook] Video «Los 12 Niveles» → ${phoneNumber}`);
          } else {
            console.warn(`⚠️ [WA Webhook] El video de ${nodo.nodo} no salió (${envio.error}) — va el texto`);
            await sendWhatsAppMessage(phoneNumber, resto, { wamid });
            const renovada = _ofertaRenovada as { original: string; enviado: string } | null;
            persistirVideo = `${entrada}\n\n${renovada?.original === resto ? renovada.enviado : resto}`;
          }
        } else if (nodo.texto) await sendWhatsAppMessage(phoneNumber, nodo.texto, { wamid });
        let tarjetaOk = false;
        if (nodo.simulador && flowSimuladorId) {
          const r = await sendFlow(phoneNumber, flowSimuladorId, nodo.simulador.cuerpo, 'Abrir el simulador', { screen: nodo.simulador.pantalla });
          tarjetaOk = r.ok;
          if (!r.ok) console.warn(`⚠️ [WA Webhook] La tarjeta del simulador no se pudo enviar (${nodo.nodo}): ${r.error}`);
        }
        // Un texto entregado cierra el turno aunque la tarjeta falle; un nodo que
        // era SOLO tarjeta y falló sigue al motor: mejor una respuesta en texto
        // que un silencio.
        if (nodo.texto || tarjetaOk) {
          await persistirTurnoDictado(supabase, waFingerprint, messageText, persistirVideo ?? nodo.persistir ?? nodo.texto ?? '', nodo.nodo);
          if (nodo.marcarHiloDoceNiveles) await marcarHiloDoceNiveles();
          if (/NIVELES_01/.test(nodo.nodo)) await marcarTemperatura('tibio');
          else if (/NIVELES_02|GEN5|vinculaci/i.test(nodo.nodo)) await marcarTemperatura('caliente');
          console.log(`🧭 [WA Webhook] ${nodo.nodo} — dictado por el conductor para ${phoneNumber}`);
          return;
        }
      }
    }

    // ─── 2.45 Toma de pedido — Queswa como mano derecha del distribuidor ──────
    // Quien quiere comprar PRODUCTO (no un paquete) no va a una oficina ni a una
    // línea nacional: se le carga la compra y se le remite al socio que la
    // refirió, que coordina pago y entrega en persona. Nació de Milena (27 ago
    // 2026): quiso una caja, el modelo le improvisó un formulario, ese texto
    // activó el trámite del PAQUETE y salió sin comprar. Va ANTES del cierre
    // (2.5) a propósito: mientras hay un pedido abierto, el trámite del paquete
    // no se activa. Todo lo de aquí vive en src/lib/wa-pedido.ts.
    const _ultimoBotPedido = [...historial].reverse().find((m) => m.role === 'assistant')?.content ?? '';
    const _nombrePedido = nombreCorto(contactName);
    // Nombre y primer apellido, como en la radicación: «Luis Cabrejo», no la
    // cédula completa («Luis Cabrejo Parra» sonaba a documento, prueba del 29 ago).
    // El pedido del catálogo nombra a su socio («Me atiende Jaime Enrique
    // (jaime-cardenas).»), y ese socio es quien lo atiende aunque la ficha del
    // número tenga otro dueño: en el turno del nombre el mensaje ya no trae el
    // código, y hasta el 2 nov 2026 el socio salía de la ficha (prueba del
    // Director desde un número atribuido a Luis: el pedido hecho en la tienda de
    // Jaime quedó «con Luis»). La atribución de la ficha no cambia por esto.
    const _refCatalogo = refSocioDelPedidoEnHilo(historial, messageText);
    const _socioDelCatalogo = _refCatalogo ? await resolverPatrocinador(supabase, _refCatalogo) : null;
    if (_socioDelCatalogo && _socioDelCatalogo.constructorId !== socio?.constructorId) {
      console.log(`🛒 [WA Webhook] El pedido es del catálogo de ${_socioDelCatalogo.constructorId} (la ficha es de ${socio?.constructorId ?? 'nadie'})`);
    }
    const _socioQueAtiende = _socioDelCatalogo ?? socio;
    const _socioPedido = _socioQueAtiende
      ? { nombre: _socioQueAtiende.nombre?.split(/\s+/).slice(0, 2).join(' '), whatsapp: _socioQueAtiende.whatsapp, constructorId: _socioQueAtiende.constructorId,
          slug: await slugDelSocio(supabase, _socioQueAtiende.constructorId) }
      : null;
    // El país del pedido (27 nov 2026): primero el del CATÁLOGO del que salió (sus
    // nombres de producto lo dicen: un socio de Colombia puede compartir el de Estados
    // Unidos y gestionar él la compra, Director); si no, el de la inscripción en Gano
    // del socio que lo atiende; sin socio, el del teléfono. Un pedido de Estados
    // Unidos se lee con la tabla de allá y va en dólares.
    const _paisCatalogo = paisDelCatalogoEnHilo(historial, messageText);
    const _paisSocioPedido = _paisCatalogo ? null : _socioQueAtiende ? await paisDeCuentaSocio(supabase, _socioQueAtiende.constructorId) : null;
    const _paisPedido: 'CO' | 'US' = (_paisCatalogo ?? _paisSocioPedido ?? paisDeTelefono(phoneNumber)) === 'US' ? 'US' : 'CO';
    // El «sí» a «¿Le abro el pedido con el que queda su código activo?» (cierre
    // de la respuesta de sede) entra al pedido pidiendo los productos.
    // …y el «sí» a «¿Le cuento cómo se pide?» —la oferta que improvisa el
    // modelo al dar un precio— también (22 sep 2026).
    // La oferta que el MODELO improvisa al dar un precio («¿Le cuento cómo se
    // pide?»). El conductor no la conocía, así que el «Sí» iba al motor con esa
    // pregunta, el vector la leía como «¿qué debo hacer yo?» y dictaba EAM_01: el
    // prospecto del 20 sep preguntó el precio de una caja y recibió las dos
    // acciones del socio (21 sep 2026).
    const RE_OFERTA_COMO_SE_PIDE = /¿(Le|Te) (cuento|explico|digo|muestro) c[oó]mo (se piden?|pedirl[oa]s?|se compran?|comprarl[oa]s?|se hace el pedido|hacer el pedido)\?\s*$/i;
    const _aceptaPedidoSede = (RE_OFERTA_PEDIDO_SEDE.test(_ultimoBotPedido) || RE_OFERTA_COMO_SE_PIDE.test(_ultimoBotPedido))
      && esAceptacion(messageText);
    const _enPedido = !socioQueEscribe && (pedidoAbierto(_ultimoBotPedido) || _aceptaPedidoSede);
    const _hayPedido = !socioQueEscribe && pedidoCargado(historial);

    // «¿Dónde queda la oficina para comprar una caja?» pregunta por la SEDE: el
    // verbo de compra no abre el pedido si el mensaje pregunta por la oficina o la
    // dirección — eso lo atiende 2.48, cuya respuesta ya trae la puerta de compra
    // (prueba del 29 ago 15:00: abrió el pedido y a «la dirección en Bogotá» le
    // contestó «no logré identificar el producto»).
    const _preguntaSede = !socioQueEscribe && detectarPreguntaOficina(messageText);

    // El cliente respondió con TEXTO a «¿Cómo prefiere pagarlo?» (sin tocar un
    // botón, 17 oct 2026). «A Gano», «por PSE», «1» → el enlace para pagar a Gano;
    // «con Luis», «2» → el socio. Otra cosa (una pregunta): el socio se entera
    // igual —como siempre se enteró— y el turno sigue al motor con el pedido abierto.
    if (!socioQueEscribe && RE_PREGUNTO_FORMA_PAGO.test(_ultimoBotPedido) && !botonPagoElegido(opcionElegida)) {
      const codigoP = codigoDelPedidoEnTexto(_ultimoBotPedido);
      const via = leerFormaDePagoEscrita(messageText);
      if (codigoP && via) {
        const r = await atenderFormaDePago(supabase, phoneNumber, { via, codigo: codigoP });
        if (r) {
          await persistirTurnoDictado(supabase, waFingerprint, messageText, r.texto, r.nodo);
          console.log(`🛒 [WA Webhook] ${phoneNumber} escribió cómo paga (${via}) — pedido ${codigoP}`);
          return;
        }
      } else if (codigoP) {
        await atenderFormaDePago(supabase, phoneNumber, { via: 'socio', codigo: codigoP, silencioso: true });
      }
    }

    // El turno del NOMBRE: el bot lo pidió («¿A nombre de quién dejo el
    // pedido?») y este mensaje lo trae. El pedido pendiente se relee del hilo.
    // Si el nombre no se deja leer, el pedido sale igual: el dato nunca es
    // peaje, y una venta sin nombre vale más que un nombre sin venta.
    if (!socioQueEscribe && RE_PIDIO_NOMBRE_PEDIDO.test(_ultimoBotPedido)) {
      const lineasP = lineasPendientesDelHilo(historial, _paisPedido);
      if (lineasP.length > 0) {
        const nombreDado = leerNombrePedido(messageText) ?? _nombrePedido;
        const registro = await registrarPedido(supabase, {
          fingerprint: waFingerprint, whatsapp: phoneNumber, nombre: nombreDado, lineas: lineasP, socio: _socioPedido,
        });
        // Si el socio tiene activo el pago directo a Gano, el pedido se paga a Gano
        // Excel, sin preguntar (27 nov 2026), y el aviso al socio lo manda queswa.app
        // cuando la orden existe.
        const _eligePago = Boolean(registro?.codigo) && _paisPedido === 'CO' && await socioTienePagoGano(supabase, _socioPedido?.constructorId);
        if (!_eligePago) await avisarPedido(lineasP, phoneNumber, nombreDado, _socioPedido, registro?.codigo, supabase);
        if (nombreDado && nombreDado !== _nombrePedido) {
          try {
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            await (supabase as any).rpc('update_prospect_data', {
              p_fingerprint_id: waFingerprint,
              p_data: { name: nombreDado },
              p_constructor_id: patrocinador?.userId ?? existingProspect?.constructor_id ?? null,
            });
          } catch { /* best-effort */ }
        }
        let texto = _eligePago
          ? confirmarPedidoPagoGano(lineasP, nombreDado, registro?.codigo)
          : confirmarPedido(lineasP, _socioPedido, nombreDado, registro?.codigo);
        if (_eligePago) texto = await ofrecerPagoGano(supabase, phoneNumber, texto, registro!.codigo, _socioPedido);
        else await sendWhatsAppMessage(phoneNumber, texto, { wamid });
        await persistirTurnoDictado(supabase, waFingerprint, messageText, texto, _eligePago ? '2.45 pedido cargado con nombre: paga a Gano Excel' : '2.45 pedido cargado con nombre');
        console.log(`🛒 [WA Webhook] Pedido cargado con nombre (${registro?.codigo ?? 'sin registro'}) — turno cerrado sin motor`);
        return;
      }
    }

    if (!socioQueEscribe && !_preguntaSede && (_enPedido || detectarIntencionCompra(messageText))) {
      // «¿Cuál prefiere?» → la variante elegida es el pedido entero.
      // El «¿cuál prefiere?» del Ganocafé es de Colombia (3 en 1 o Clásico, en pesos).
      const variante = _paisPedido === 'CO' && RE_PREGUNTO_CUAL_GANOCAFE.test(_ultimoBotPedido) ? leerVarianteGanocafe(messageText) : null;
      // «Gano Café» a secas es una familia (3 en 1 · Clásico): se pregunta cuál,
      // en vez de adivinar — el 29 ago se cargó un té por adivinar desde el hilo.
      if (_paisPedido === 'CO' && !variante && esGanocafeSinVariante(messageText)) {
        const texto = preguntarCualGanocafe();
        await sendWhatsAppMessage(phoneNumber, texto, { wamid });
        await persistirTurnoDictado(supabase, waFingerprint, messageText, texto, '2.45 pedido: Ganocafé sin variante');
        console.log('🛒 [WA Webhook] Ganocafé sin variante — se pregunta cuál');
        return;
      }
      const lineas = variante ? [{ producto: variante, cantidad: 1 }] : lineasDelPedido(messageText, historial, _paisPedido);

      // El «sí» a la oferta de la sede ABRE el pedido: hay que preguntarle qué
      // quiere, no decirle que no se le entendió (prueba del 31 ago 09:00 —
      // «Si» recibió «no logré identificar el producto», que no venía a cuento).
      // «¿Puedo comprar una caja a precio de distribuidor?» (turno 20 de la prueba
      // del 3 sep): el nodo arrancaba el pedido sin responder la pregunta. Se
      // declara aquí, fuera del `if`, porque también la usa el pedido abierto
      // sin sede (hasta el 4 sep quedaba fuera de alcance).
      const _notaPrecioDistribuidor = /precio (de )?(distribuidor|mayorista|socio)|con descuento/i.test(messageText)
        ? 'Sí: el primer pedido va a precio de distribuidor, y con él queda abierto su código.' : undefined;
      // El pedido que se abre sin productos avisa al socio en ese momento (Ru,
      // 28 sep 2026: pidió comprar, no dijo qué, y nadie se enteró). Una sola
      // vez por hilo: si el bot ya había pedido los productos antes, el aviso
      // ya salió.
      const _primerPedidoDelHilo = !historial.some((m) => m.role === 'assistant' && pedidoAbierto(m.content));
      if (_aceptaPedidoSede && lineas.length === 0) {
        const texto = pedirProductos(_nombrePedido, _notaPrecioDistribuidor);
        await sendWhatsAppMessage(phoneNumber, texto, { wamid });
        await persistirTurnoDictado(supabase, waFingerprint, messageText, texto, '2.45 pedido abierto desde la sede');
        console.log('🛒 [WA Webhook] Pedido abierto desde la sede — esperando los productos');
        if (_primerPedidoDelHilo) await avisarPedidoAbierto(phoneNumber, _nombrePedido, _socioPedido, messageText);
        return;
      }

      if (lineas.length > 0) {
        // Un pedido lleva NOMBRE: es lo que le dice al socio quién va a comprar
        // (Director, 31 ago 2026). Si el perfil de WhatsApp no lo trae, se pide
        // antes de cargar; el turno del nombre —arriba— relee el pedido del hilo.
        if (!_nombrePedido) {
          const texto = pedirNombrePedido(_socioPedido?.nombre);
          await sendWhatsAppMessage(phoneNumber, texto, { wamid });
          await persistirTurnoDictado(supabase, waFingerprint, messageText, texto, '2.45 pedido: falta el nombre');
          console.log('🛒 [WA Webhook] Pedido con productos — falta el nombre, se pide');
          return;
        }
        const registro = await registrarPedido(supabase, {
          fingerprint: waFingerprint, whatsapp: phoneNumber, nombre: _nombrePedido, lineas, socio: _socioPedido,
        });
        const _eligePago = Boolean(registro?.codigo) && _paisPedido === 'CO' && await socioTienePagoGano(supabase, _socioPedido?.constructorId);
        if (!_eligePago) await avisarPedido(lineas, phoneNumber, _nombrePedido, _socioPedido, registro?.codigo, supabase);
        let texto = _eligePago
          ? confirmarPedidoPagoGano(lineas, _nombrePedido, registro?.codigo)
          : confirmarPedido(lineas, _socioPedido, _nombrePedido, registro?.codigo);
        if (_eligePago) texto = await ofrecerPagoGano(supabase, phoneNumber, texto, registro!.codigo, _socioPedido);
        else await sendWhatsAppMessage(phoneNumber, texto, { wamid });
        await persistirTurnoDictado(supabase, waFingerprint, messageText, texto, _eligePago ? '2.45 pedido cargado: paga a Gano Excel' : '2.45 pedido cargado');
        console.log(`🛒 [WA Webhook] Pedido cargado (${registro?.codigo ?? 'sin registro'}) — ${lineas.length} línea(s) — turno cerrado sin motor`);
        return;
      }

      // Sin producto reconocible: la primera vez se pregunta; si ya se estaba
      // pidiendo y sigue sin nombrarlo, se le ayuda con ejemplos. Una pregunta
      // a mitad del pedido («¿y cuánto vale?») sigue al motor con el pedido abierto.
      const _esPreguntaPedido = /\?|cu[aá]nto|qu[eé]|c[oó]mo|cu[aá]l/i.test(messageText);
      if (!_enPedido || !_esPreguntaPedido) {
        // El «sí» a «¿Le abro el pedido…?» es una aceptación, no un intento
        // fallido de nombrar un producto: recibe la bienvenida del pedido, no
        // un «no logré identificar» (prueba del Director, 31 ago 2026).
        const texto = (_enPedido && !_aceptaPedidoSede)
          ? noEntendiProductos(RE_NO_ENTENDI.test(_ultimoBotPedido), _paisPedido)
          : pedirProductos(_nombrePedido, _notaPrecioDistribuidor);
        await sendWhatsAppMessage(phoneNumber, texto, { wamid });
        await persistirTurnoDictado(supabase, waFingerprint, messageText, texto, '2.45 pedido abierto');
        console.log('🛒 [WA Webhook] Pedido abierto — esperando los productos');
        if (!_enPedido && _primerPedidoDelHilo) await avisarPedidoAbierto(phoneNumber, _nombrePedido, _socioPedido, messageText);
        return;
      }
    }

    // ─── 2.46 → 2.48 «Quiero hablar con una persona» · el envío · las sedes ──
    // Viven en el conductor desde el 5 sep 2026 (iguales en la web). El aviso al
    // socio y al equipo lo dispara el conductor; aquí solo se entrega el texto.
    {
      // El turno anterior fue un pedido de datos de la radicación: lo que la
      // persona escriba es para el trámite (ver `radicacionAbierta`).
      const _ultimoBotSocio = [...historial].reverse().find((m) => m.role === 'assistant')?.content ?? '';
      const nodoSocio = await atenderSocio({
        mensaje:         messageText,
        historial,
        socio:           _socioPedido,
        nombreProspecto: _nombrePedido,
        contacto:        phoneNumber,
        hayPedido:       _hayPedido,
        pais:            _paisPedido,
        socioQueEscribe: !!socioQueEscribe,
        radicacionAbierta: !!_ultimoBotSocio && pedidosDelBackend.includes(_ultimoBotSocio),
      });
      if (nodoSocio?.texto) {
        await sendWhatsAppMessage(phoneNumber, nodoSocio.texto, { wamid });
        await persistirTurnoDictado(supabase, waFingerprint, messageText, nodoSocio.texto, nodoSocio.nodo);
        console.log(`🧭 [WA Webhook] ${nodoSocio.nodo} — dictado por el conductor`);
        return;
      }
    }

    // ─── 2.49 Autorización de marketing — su propio turno, una sola pregunta ──
    // Solo a quien ya cargó un pedido, cuando cierra la conversación, y una vez.
    // El «sí» queda con fecha en la ficha (`marketing_optin`): es lo que
    // responde ante Meta o la SIC con qué autorización se le escribió.
    if (_hayPedido && !socioQueEscribe) {
      if (RE_OFRECIO_OPTIN.test(_ultimoBotPedido)) {
        const acepta = leerRespuestaOptin(messageText);
        if (acepta !== null) {
          try {
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            await (supabase as any).rpc('update_prospect_data', {
              p_fingerprint_id: waFingerprint,
              p_data: {
                marketing_optin: acepta,
                marketing_optin_at: new Date().toISOString(),
                marketing_optin_canal: 'whatsapp',
              },
              p_constructor_id: patrocinador?.userId ?? existingProspect?.constructor_id ?? null,
            });
          } catch (err) { console.error('⚠️ [WA Webhook] No se pudo guardar el opt-in:', err); }
          const texto = respuestaOptin(acepta);
          await sendWhatsAppMessage(phoneNumber, texto, { wamid });
          await persistirTurnoDictado(supabase, waFingerprint, messageText, texto, 'opt-in de marketing: respuesta');
          console.log(`📣 [WA Webhook] Opt-in de marketing: ${acepta ? 'SÍ' : 'no'}`);
          return;
        }
      } else if (esCierreDeConversacion(messageText) && !optinYaOfrecido(historial)) {
        const texto = ofrecerOptin(_nombrePedido);
        await sendWhatsAppMessage(phoneNumber, texto, { wamid });
        await persistirTurnoDictado(supabase, waFingerprint, messageText, texto, 'opt-in de marketing: oferta');
        console.log('📣 [WA Webhook] Opt-in de marketing ofrecido');
        return;
      }
    }

    // ─── 2.5 Cierre: radicar la vinculación ───────────────────────────────────
    // Nodo determinístico, como la apertura. El motor no puede atenderlo: su
    // máquina de estados fue escrita para la web y remata ofreciendo dos enlaces
    // wa.me al número del WABA — a alguien que está escribiendo desde adentro de
    // esa misma conversación. Aquí se piden los cuatro datos que
    // /api/pre-afiliacion exige y se deja el registro hecho.
    // `socio` y `radicacionPrevia` se resuelven antes del simulador (2.3), que
    // también los necesita. Con un pedido de producto abierto o recién cargado,
    // el trámite del PAQUETE no se evalúa: «solo quiero una caja» no es una
    // respuesta al formulario de vinculación (Milena, 27 ago 2026).
    const _pedidoEnCurso = _enPedido || RE_PEDIDO_CARGADO.test(_ultimoBotPedido);
    const cierre = _pedidoEnCurso ? null : await gestionarCierre({
      mensajeActual:  messageText,
      historial,
      whatsapp:       phoneNumber,
      fingerprintId:  waFingerprint,
      socio:          socio?.nombre?.split(/\s+/).slice(0, 2).join(' '),
      constructorId:  socio?.constructorId,
      yaRadicadoEnBD: !!radicacionPrevia,
      hiloDoceNiveles,
      pedidosDelBackend,
      enUS:           paisDeTelefono(phoneNumber) === 'US',
    });

    if (cierre) {
      await sendWhatsAppMessage(phoneNumber, cierre.texto, { wamid });
      try {
        // `metadata.nodo = 'radicacion'` es la marca que distingue un pedido de
        // datos emitido por el backend de uno que el modelo haya escrito solo.
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        await (supabase as any).from('nexus_conversations').insert({
          fingerprint_id: waFingerprint,
          session_id: waFingerprint,
          messages: [
            { role: 'user',      content: messageText,  timestamp: new Date().toISOString() },
            { role: 'assistant', content: cierre.texto, timestamp: new Date().toISOString() },
          ],
          metadata: { nodo: 'radicacion', search_method: 'radicacion' },
        });
      } catch (err) {
        console.error('⚠️ [WA Webhook] No se pudo persistir el turno de cierre:', err);
      }
      console.log(`🎯 [WA Webhook] Cierre atendido para ${phoneNumber} (radicado: ${cierre.radicado})`);
      return;
    }

    // ─── 2.7 El catálogo es un nodo dictado ───────────────────────────────────
    // Quien pide el catálogo quiere verlo, y la respuesta es un enlace: no hay
    // nada que interpretar. Dejárselo al modelo salió caro — compuso "le muestro
    // la que acaba de llegar al contexto" (le enseñó las tripas a la persona),
    // inventó una cuarta categoría llamada "Nutrición" y cerró con dos preguntas
    // (prueba del Director, 21 ago).
    //
    // El enlace lleva el slug del socio: `/productos/{slug}` (17 oct 2026). La
    // página resuelve el slug en el servidor y atribuye la visita.
    //
    // ⚠️ Esto NO contradice la decisión de no sacar a la persona del canal: esa
    // página lleva el orbe de Queswa, así que la conversación continúa allá.
    // Ni el pedido de redacción que nombra el catálogo, ni el enlace dos veces
    // seguidas: los dos los atiende el modelo (30 nov 2026, como el nodo 2.24).
    const _yaDioCatalogo = RE_ENLACE_CATALOGO_DADO.test([...historial].reverse().find((m) => m.role === 'assistant')?.content || '');
    const _pideCatalogo = (mencionaCatalogo(messageText) || /d[oó]nde[^.?]{0,25}(ver|veo|encuentro|consulto|miro)[^.?]{0,25}productos|ver (todos )?los productos/i.test(messageText))
      && !/paquete|esp[\s-]?[123]/i.test(messageText)
      && !pideRedaccion(messageText) && !_yaDioCatalogo;
    if (_pideCatalogo && socio?.constructorId) {
      const slug = await slugDelSocio(supabase, socio.constructorId);
      const url = slug
        ? `https://creatuactivo.com/productos/${slug}`
        : `https://creatuactivo.com/productos/${encodeURIComponent(socio.constructorId)}`;
      const texto = `Con gusto. Aquí está el catálogo completo, con fotos, presentaciones y precios:

${url}

Si algo le llama la atención mientras mira, me escribe por aquí — o toca el botón de Queswa en la misma página y seguimos allá.

¿Le cuento cuál es el que más piden?`;
      await sendWhatsAppMessage(phoneNumber, texto, { wamid });
      await persistirTurnoDictado(supabase, waFingerprint, messageText, texto, '2.24 enlace al catálogo');
      console.log(`🔗 [WA Webhook] Catálogo dictado: ${url}`);
      return;
    }

    // ─── 2.75 LA LISTA DEL SOCIO — guardar, avanzar, resumir ─────────────────
    // Estas tres son OPERACIONES, no conversación: tienen una sola respuesta
    // correcta y el modelo solo puede empeorarlas (ya inventó un «[Nombre]» entre
    // corchetes en una redacción). Van dictadas. Lo único que le queda al modelo
    // es REDACTAR, que es lo que sí exige juicio.
    //
    // ⚠️ SOLO para el socio. Un prospecto que escriba tres nombres no está
    // armando una lista de prospección.
    if (socioQueEscribe) {
      const _fpSocio = waFingerprint;

      // (a) No sabe por dónde empezar → la pregunta del café.
      if (pideAyudaParaEmpezar(messageText ?? '')) {
        await sendWhatsAppMessage(phoneNumber, preguntaDelCafe(), { wamid });
        console.log(`☕ [WA Lista] Pregunta del café a ${_fpSocio}`);
        return;
      }

      // (b) Dictó una lista de nombres → se guarda y se arranca por el primero.
      if (pareceListaDeNombres(messageText ?? '')) {
        const nombres = extraerNombres(messageText ?? '');
        const n = await guardarLista(supabase, _fpSocio, nombres, socioQueEscribe.constructorId);
        if (n > 0) {
          const primero = await siguienteContacto(supabase, _fpSocio);
          await sendWhatsAppMessage(
            phoneNumber,
            listaGuardada(nombres, primero?.nombre ?? nombres[0]),
            { wamid },
          );
          return;
        }
      }

      // (c) Dice que ya lo mandó → se marca y sigue el próximo.
      if (diceQueYaEnvio(messageText ?? '')) {
        const actual = await siguienteContacto(supabase, _fpSocio);
        if (actual) {
          await marcarEnviado(supabase, actual.id);
          const proximo = await siguienteContacto(supabase, _fpSocio);
          const r = await resumenLista(supabase, _fpSocio);
          await sendWhatsAppMessage(
            phoneNumber,
            proximo
              ? siguienteDeLaLista(actual.nombre, proximo.nombre, r.pendientes)
              : listaTerminada(r.total),
            { wamid },
          );
          return;
        }
      }

      // (d) Pregunta cómo va su lista.
      if (preguntaPorLaLista(messageText ?? '')) {
        const r = await resumenLista(supabase, _fpSocio);
        await sendWhatsAppMessage(phoneNumber, resumenParaElSocio(r), { wamid });
        return;
      }
    }

    // ─── 2.8 AMBIVALENCIA — la duda que no es una pregunta ───────────────────
    // Va DESPUÉS de los nodos que atienden peticiones explícitas (catálogo, foto,
    // simulador, cierre): quien pide algo concreto quiere eso, no que le hablen de
    // sus dudas. Y va ANTES del motor porque no dicta texto — dicta CÓMO responder.
    //
    // Por qué existe: el metaanálisis del modelo causal de la Entrevista
    // Motivacional mide que el discurso de resistencia predice el mal resultado
    // (r = −.24) mientras el discurso de cambio no predice el bueno (r = .06). El
    // entusiasmo no informa; la duda sí. Y rebatirla la AUMENTA. Hoy el motor
    // respondía igual «¿yo tendría que vender?» (pregunta, la responde el arsenal)
    // que «yo no sirvo para vender» (duda, y el argumento la refuerza).
    //
    // ⚠️ NO aplica al SOCIO: él ya compró, y sus dudas son operativas, no de
    // decisión. Ni a quien escribe por primera vez, que primero merece la apertura.
    //
    // Fundamento → docs/investigaciones/resultados/CIENCIA_CONDUCTUAL_SEGUIMIENTO_Y_ACUERDO_AGO2026.md
    const _ultimoBot = [...historial].reverse().find((m) => m.role === 'assistant')?.content ?? '';
    let ambivalencia: string | null = null;

    if (!socioQueEscribe && existingProspect && !fotoEnviada) {
      // ── El acuerdo: la respuesta al ÚLTIMO peldaño se guarda ────────────────
      // Aquí la persona acaba de decir cuándo quiere que le escriban. Es la única
      // respuesta de toda la escalera que hay que PERSISTIR: sin esto la pregunta
      // «¿a qué hora le queda bien?» es una promesa que nadie va a cumplir, y
      // prometer algo que no ocurre es peor que no prometer.
      //
      // ⚠️ Se guarda ANTES de responderle. Si se hiciera después y el turno
      // fallara a mitad, ella habría dado su hora y el sistema la habría perdido.
      if (botPidioHora(_ultimoBot)) {
        const momento = await extraerMomento(messageText ?? '', new Date(), _ultimoBot);
        if (momento) {
          await guardarAcuerdo(supabase, {
            fingerprintId:  waFingerprint,
            telefono:       phoneNumber,
            que:            momento.que,
            cuando:         momento.cuando,
            nombre:         contactName ?? null,
            constructorId:  existingProspect?.constructor_id ?? patrocinador?.userId ?? null,
          });
        } else {
          console.log('🤝 [WA Webhook] El peldaño de la hora no devolvió fecha — se sigue sin acuerdo');
        }
      }

      const _peldano = peldanoDeEscalera(_ultimoBot);
      if (_peldano) {
        // Vamos a mitad de la escalera del aplazamiento: el peldaño lo dice el
        // último mensaje del bot, no un estado guardado — igual que todo el canal.
        const _n = extraerCalificacion(messageText ?? '');
        ambivalencia = _n !== null ? `whatsapp_amb_${_peldano}_${_n}` : `whatsapp_amb_${_peldano}`;
      } else if (botEvoco(_ultimoBot)) {
        // Acaba de responder «si usted arrancara, ¿por qué lo haría?». Lo que dijo
        // son SUS razones, y el paso que se le ofrece depende de si ya vio el plan.
        ambivalencia = esMotivoDeDinero(messageText ?? '') && yaVioLasFormasDeGanar(historial)
          ? 'whatsapp_amb_motivo_visto'
          : 'whatsapp_amb_motivo_nuevo';
      } else if (_ultimoBot.includes('le parece bien que se lo comparta')) {
        // Respondió a la oferta de la puerta. Un sí la guarda; un no se respeta y
        // no se vuelve a ofrecer — la frase prometía justamente no insistir.
        if (aceptaPuerta(messageText ?? '')) {
          await guardarPuertaAbierta(supabase, {
            fingerprintId: waFingerprint,
            telefono:      phoneNumber,
            constructorId: existingProspect?.constructor_id ?? patrocinador?.userId ?? null,
          });
        }
      } else if (esNoExplicito(messageText ?? '')) {
        // ── El «no», en DOS TIEMPOS ──────────────────────────────────────────
        // El primero recibe la pregunta que todavía puede mover algo; solo el
        // segundo recibe la puerta. Ofrecerla de una desperdicia el primer tiempo,
        // y repetir la pregunta después del segundo es insistir — que es lo que la
        // frase de la puerta promete no hacer.
        ambivalencia = yaSeEvoco(historial) ? 'whatsapp_amb_puerta' : 'whatsapp_amb_no_primero';
      } else if (esConsultaConPareja(messageText ?? '')) {
        ambivalencia = 'whatsapp_amb_pareja';
      } else {
        const _senal = detectarAmbivalencia(messageText ?? '');
        if (_senal === 'duda_propia')  ambivalencia = 'whatsapp_amb_duda';
        if (_senal === 'aplazamiento') ambivalencia = 'whatsapp_amb_escala';
      }
      if (ambivalencia) console.log(`🫱 [WA Webhook] Ambivalencia: ${ambivalencia}`);
    }

    // pageContext le dice al motor el origen del mensaje (CTWA vs orgánico)
    // `whatsapp_socio` le dice al motor que del otro lado hay un dueño de canal:
    // no hay que convencerlo de nada ni explicarle el modelo, hay que ayudarle a
    // trabajar el suyo. Sin esta señal el motor responde con argumentos de venta a
    // quien ya compró.
    // El modo catálogo (`_modoCatalogo`) se calculó junto a la bitácora.
    if (_desdeCatalogo && _hablaDeNegocio) {
      try {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        await (supabase as any).rpc('update_prospect_data', {
          p_fingerprint_id: waFingerprint,
          p_data: { modo_catalogo_desde: null },
          p_constructor_id: patrocinador?.userId ?? existingProspect?.constructor_id ?? null,
        });
      } catch { /* best-effort */ }
      console.log('🛒 [WA Webhook] Preguntó por el negocio — el modo asesora se apaga');
    }

    const pageContext = saludCompuesta
      ? `whatsapp_salud_${saludCompuesta.familia}_${saludCompuesta.declara ? 'declara' : 'pregunta'}${saludCompuesta.paquete ? `_${saludCompuesta.paquete.toLowerCase().replace('-', '')}` : ''}${saludCompuesta.otraVez ? '_otravez' : ''}`
      : fotoEnviada
      // Desde la página de productos la foto no apaga el modo asesora (14 oct 2026).
      ? (_modoCatalogo ? 'whatsapp_foto_enviada_catalogo' : 'whatsapp_foto_enviada')
      // ⚠️ El socio va ANTES que el primer contacto (14 sep 2026). Un distribuidor
      // que escribe por primera vez con una pregunta no tiene ficha, y con el orden
      // anterior el motor lo atendía como prospecto en primer contacto: Adriana
      // Flores preguntó «De qué es» al recibir el mensaje de los lunes y le
      // respondieron con la presentación de la empresa para prospectos.
      : socioQueEscribe
      ? 'whatsapp_socio'
      : (esPrimerContacto && _traePregunta)
      ? 'whatsapp_primer_contacto'
      : ambivalencia
      ? ambivalencia
      // Modo asesora (9 sep 2026): llegó desde /productos, o lo hizo en las
      // últimas tres horas y no está preguntando por el negocio.
      : _modoCatalogo
      ? (_vieneDeProductos && esPrimerContacto ? 'whatsapp_catalogo_primer_contacto' : 'whatsapp_catalogo')
      // Ya radicó: el motor no lo sabía y ante un «Perfecto» volvió a pedir los
      // cuatro datos copiando el bloque espejo del prompt (Liliana, 27 ago 2026).
      // Va después de la ambivalencia a propósito: un «lo consulto con mi esposa»
      // tras radicar sigue siendo el nodo de pareja.
      : radicacionPrevia
      ? `whatsapp_radicado_${radicacionPrevia.paquete.toLowerCase().replace('-', '')}`
      // Ya cargó un pedido de producto: el motor lo atiende como cliente del socio.
      : _hayPedido
      ? 'whatsapp_comprador'
      : isCTWA
        ? `whatsapp_ctwa${isMapaCTA ? '_mapa_de_salida' : ''}`
        : 'whatsapp_inbound';

    // Lo que el Centro de Mando sabe del socio (7 dic 2026): su trato, su nombre,
    // los países con material y su meta «cada uno por sus 2». Lo arma el Dashboard
    // y se pide ya, en paralelo; se espera justo antes de llamar al motor. Si el
    // puente falla, el turno sigue como antes (src/lib/wa-contexto-socio.ts).
    const _contextoSocio = pageContext === 'whatsapp_socio' && socioQueEscribe
      ? contextoDelSocio(socioQueEscribe.constructorId, [
          messageText ?? '',
          ...historial.filter((m) => m.role === 'user').map((m) => m.content).reverse(),
        ])
      : Promise.resolve(null);

    // "Escribiendo…" se apaga solo a los 25 s. Cuando el motor pasa de ahí, el
    // indicador desaparece justo antes de que llegue el texto — y ese hueco es
    // el que se siente como abandono. Mientras se espera al motor, se renueva
    // cada 20 s. Se apaga en `finally`, pase lo que pase.
    // ─── 2.9 El video, pedido con palabras propias (28 sep 2026) ─────────────
    // El botón solo sale una vez; la gente escribe «¿y yo qué tendría que
    // hacer?», «¿quién me paga?», «explíqueme el negocio». El detector compara
    // por significado contra ejemplos y contrastes (src/lib/queswa-videos-
    // intencion.ts; arnés scripts/prueba-videos-intencion.mts). Corre con el
    // prospecto en conversación general —no en catálogo, con un comprador, con
    // alguien radicado, en salud ni con el socio— y no repite un tema que la
    // bitácora ya le mostró. Si no hay video, el turno sigue al motor como siempre.
    const _contextoGeneral = pageContext === 'whatsapp_primer_contacto' || pageContext === 'whatsapp_inbound' || pageContext.startsWith('whatsapp_ctwa');
    // Tampoco a quien vino a COMPRAR (30 sep 2026): Ru pidió montar un pedido y a
    // su «¿Qué voy a hacer entonces?» —qué hago para pedir— le llegó el video de
    // las dos acciones del negocio. Con un pedido abierto, o con una intención de
    // compra en el hilo, «qué hago» es una pregunta del pedido.
    const _hiloDeCompra = _enPedido || historial.some((m) => m.role === 'user' && detectarIntencionCompra(m.content));
    if (_contextoGeneral && !socioQueEscribe && !_hiloDeCompra && messageText) {
      const opcionVideo = await videoQuePide(messageText);
      // Quien vuelve después de seis horas o más y lo pide otra vez lo recibe otra
      // vez (22 nov 2026): a Brainer, que regresó desde la web con «quiero saber
      // cómo funciona», el modelo le contestó «ya recorrimos eso juntos». Pedirlo
      // de nuevo es la señal de que no le quedó; dentro de la misma sesión sigue
      // al motor, que lo retoma sin repetir.
      const _ultimaFila = _filasCrono[_filasCrono.length - 1];
      const _vuelveTrasPausa = !!_ultimaFila?.created_at && Date.now() - new Date(_ultimaFila.created_at).getTime() >= 6 * 3600e3;
      if (opcionVideo && _bitacoraDelTurno?.temasMostrados.has(TEMA_DE_VIDEO[opcionVideo]) && !_vuelveTrasPausa) {
        console.log(`🎬 [WA Webhook] Pide «${VIDEOS_APERTURA[opcionVideo].titulo}» con sus palabras, pero ya se le mostró — sigue al motor`);
      } else if (opcionVideo) {
        const textoBoton = getRespuestaBoton(opcionVideo) ?? '';
        const intro = VIDEOS_APERTURA[opcionVideo].intro;
        const cuerpo = textoBoton.startsWith(intro) ? textoBoton.slice(intro.length).trim() : textoBoton;
        console.log(`🎬 [WA Webhook] «${messageText.slice(0, 60)}» pide el video «${VIDEOS_APERTURA[opcionVideo].titulo}»`);
        const m = await mandarVideoApertura(opcionVideo, cuerpo);
        if (m.ok) {
          await persistirTurnoDictado(supabase, waFingerprint, messageText, m.fila, `video por pedido propio: ${opcionVideo}`);
        } else {
          await sendWhatsAppMessage(phoneNumber, cuerpo);
          await persistirTurnoDictado(supabase, waFingerprint, messageText, `${intro} ${cuerpo}`, `video por pedido propio: ${opcionVideo} (sin video)`);
        }
        return;
      }
    }

    const tMotor = Date.now();
    const keepalive = wamid
      ? setInterval(() => { void marcarLeidoYEscribiendo(wamid); }, 20_000)
      : undefined;

    let nexusResponse: Response;
    let queswaReply = '';
    try {
      // Con tope (3 dic 2026): sin él, un motor colgado dejaba a la persona
      // viendo «escribiendo…» hasta los 150 s del maxDuration y luego nada,
      // porque la función moría sin pasar por ningún catch. A los 100 s se
      // corta y abajo se le dice qué pasó.
      nexusResponse = await fetch(`${baseUrl}/api/nexus`, {
        method: 'POST',
        signal: AbortSignal.timeout(100_000),
        headers: {
          'Content-Type': 'application/json',
          'x-tenant-id': 'whatsapp',
          // Un ensayo (`repetir-por-webhook.mts`) es una prueba: el motor lo
          // anota así y gasta de la clave de pruebas si existe.
          ...(process.env.WA_DRY_RUN === '1' ? { 'x-queswa-origen': 'prueba' } : {}),
        },
        body: JSON.stringify({
          messages:    [...historial, { role: 'user', content: messageText }],
          sessionId:   waFingerprint,
          fingerprint: waFingerprint,
          pageContext,
          // El pageContext de salud tapa el del catálogo; esto no (6 nov 2026).
          modoCatalogo: _modoCatalogo,
          // En modo socio el motor conoce el enlace: sin esto, si el socio lo
          // pedía, el modelo decía que «lo tiene desde su saludo» y no lo daba.
          // Y conoce los DOS (2 oct 2026): el mensaje de producto le promete al
          // cliente un asistente para los productos, y con un solo enlace el
          // modelo le daba el del negocio (María Fernanda, para Brenda y Flor).
          ...(socioQueEscribe ? {
            socioEnlace:          enlaceDeCanal(socioQueEscribe.slug),
            socioEnlaceProductos: enlaceCatalogo(socioQueEscribe.slug),
            // El video «Cómo funciona» (29 nov 2026): para un grupo de desconocidos y
            // para la persona del equipo que se reactiva. Esa página trae el video de
            // Colombia: al socio de Estados Unidos no se le da (igual que el Dashboard).
            socioEnlaceVideo:     paisQueEscribe === 'US' ? null : enlaceVideoComoFunciona(socioQueEscribe.slug),
            socioContexto:        (await _contextoSocio)?.bloque ?? null,
          } : {}),
        }),
      });

      if (!nexusResponse.ok) {
        console.error(`❌ [WA Webhook] Motor Queswa retornó ${nexusResponse.status}`);
        await sendWhatsAppMessage(phoneNumber, 'Hubo un error procesando su mensaje. Inténtelo de nuevo en un momento.');
        return;
      }

      // ─── 3. Consumir stream text/plain ─────────────────────────────────────
      const reader  = nexusResponse.body?.getReader();
      const decoder = new TextDecoder();

      if (reader) {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          queswaReply += decoder.decode(value, { stream: true });
        }
      }
    } catch (err) {
      // Tope o red caída: la persona se entera, en vez de quedarse esperando.
      const m = err instanceof Error ? `${err.name}: ${err.message}` : String(err);
      console.error(`❌ [WA Webhook] El motor no respondió (${Date.now() - tMotor} ms): ${m}`);
      await sendWhatsAppMessage(phoneNumber, 'Me tardé más de la cuenta y no alcancé a responderle. ¿Me lo escribe otra vez?');
      return;
    } finally {
      if (keepalive) clearInterval(keepalive);
    }

    const msMotor = Date.now() - tMotor;
    queswaReply = queswaReply.trim();
    // Red del cierre del socio (2 oct 2026): si el modelo copió la oferta del
    // simulador —cerrado para él—, sale la de su Centro de Mando.
    if (socioQueEscribe) queswaReply = sinSimuladorParaSocio(queswaReply);
    // Ver lo que trae un paquete es evaluar uno en concreto (15 oct 2026): la
    // tabla la dicta el motor (`pin_composicion_dictado`), no el conductor, así
    // que ningún nodo de aquí arriba la marcaba. Pesa como el simulador.
    if (/le activa inmediatamente este inventario/i.test(queswaReply)) await marcarTemperatura('caliente');
    console.log(`💬 [WA Webhook] Queswa responde (${pageContext}, motor ${msMotor} ms): "${queswaReply.slice(0, 80)}..."`);

    // ─── 3.5 Guardrail de salida ──────────────────────────────────────────────
    // Última barrera antes de Meta. Si el modelo propuso un modelo de negocio que
    // no es el nuestro (economía de creadores), NO se envía: en Colombia la Ley
    // 1480 hace vinculante toda condición ofrecida al consumidor, y el precedente
    // Air Canada (2024) confirma que la empresa responde por lo que invente su IA.
    // ─── 3.45 El núcleo legal tiene que haber salido LITERAL ─────────────────
    // La envoltura la compone el modelo (etapa 3), pero el párrafo con exposición
    // legal va palabra por palabra. Si lo parafraseó, se descarta lo compuesto y
    // se envía el texto fijo — el mismo patrón del guardarraíl: se reemplaza, no
    // se corrige ni se reintenta. La comparación normaliza espacios porque el
    // formateador de WhatsApp puede reflowear, nunca reescribir.
    if (saludCompuesta) {
      const plano = (t: string) => t.replace(/\s+/g, ' ').trim();
      if (!plano(queswaReply).includes(plano(saludCompuesta.nucleo))) {
        console.error(`🩺 [WA Salud] El núcleo legal no salió literal — se envía el texto fijo. Compuesto: "${queswaReply.slice(0, 180)}"`);
        await sendWhatsAppMessage(phoneNumber, saludCompuesta.respaldo, { wamid });
        await corregirTurnoEnvenenado(supabase, waFingerprint, queswaReply, saludCompuesta.respaldo);
        return;
      }
      console.log(`🩺 [WA Salud] Respuesta compuesta con el núcleo intacto (${saludCompuesta.familia}, ${saludCompuesta.declara ? 'declara' : 'pregunta'})`);
    }

    const violacion = detectarModeloInventado(queswaReply);
    if (violacion) {
      console.error(`🚨 [WA Guardrail] BLOQUEADO — término "${violacion}" en la respuesta a ${phoneNumber}. Texto: "${queswaReply.slice(0, 300)}"`);
      await sendWhatsAppMessage(phoneNumber, RESPUESTA_CORRECTIVA);
      await corregirTurnoEnvenenado(supabase, waFingerprint, queswaReply);
      return;
    }

    // Guardarraíl de negocio — SALIDA. La contraparte del de salud, para el otro
    // riesgo que puede costar la cuenta: la promesa de ingreso. El copy de los
    // arsenales ya está corregido, pero eso solo cubre lo que el modelo ENTREGA;
    // cuando ningún fragmento dispara, COMPONE — y en la prueba del 14 ago
    // compuso una pirámide de 3.125 personas y un "ingreso inmediato". Esta es la
    // red que faltaba debajo. Meta sanciona las promesas de ingreso en el canal y
    // el Estatuto del Consumidor las vuelve exigibles a la empresa.
    // Marcas internas en la salida (prueba de Edilberto, 2 sep, 1:54 p.m.): el
    // modelo imprimió bloques <retrieved_context> FABRICADOS —con una tabla
    // inventada y un marcador [TABLA_NIVELES] adentro— y le llegaron al
    // prospecto tal cual. Un marcador sin llenar o una etiqueta interna en la
    // salida siempre es texto roto: se descarta y se reemplaza, como manda el
    // patrón de los guardarraíles. (<verbatim_lock> no cuenta: el formateador
    // lo quita y el texto de adentro es legítimo.)
    const marcaInterna = detectarMarcaInterna(queswaReply);
    if (marcaInterna) {
      console.error(`🚨 [WA Guardrail] Marca interna en la salida («${marcaInterna}») — se descarta el borrador para ${phoneNumber}`);
      const correctivaMarca = correctivaSegunHilo(historial);
      await sendWhatsAppMessage(phoneNumber, correctivaMarca);
      await corregirTurnoEnvenenado(supabase, waFingerprint, queswaReply, correctivaMarca, `marca interna: ${marcaInterna}`);
      return;
    }

    const promesa = detectarPromesaDeIngreso(queswaReply);
    if (promesa) {
      console.error(`🚨 [WA Guardrail Negocio] BLOQUEADO — "${promesa}" en la respuesta a ${phoneNumber}. Texto: "${queswaReply.slice(0, 300)}"`);
      const correctiva = correctivaSegunHilo(historial, { socio: !!socioQueEscribe });
      await sendWhatsAppMessage(phoneNumber, correctiva);
      await corregirTurnoEnvenenado(supabase, waFingerprint, queswaReply, correctiva, promesa);
      return;
    }

    // Guardarraíl de salud — SALIDA. Atrapa lo que la capa de entrada no vio
    // (formulación creativa, fragmento del corpus con ciencia, composición del
    // modelo). El borrador se DESCARTA y se reemplaza por el rechazo — nunca se
    // corrige ni se reintenta la generación (reintentar entrena al sistema a
    // bordear el límite). Res. 3096/2007 art. 5.3: "sugieran o impliquen".
    const claimSalud = detectarClaimSaludEnSalida(queswaReply);
    if (claimSalud) {
      // El reemplazo lee a la persona (8 sep 2026). Antes era un solo texto para
      // todo bloqueo, y era la variante de quien DECLARA algo suyo: a Patricia,
      // que pidió un resumen de estudios, le dijo «le agradezco la confianza de
      // contármelo» y «sobre su condición». Si el turno ya venía compuesto
      // alrededor de un núcleo, su respaldo es el texto correcto; si no, el de
      // evidencia cuando eso fue lo que pidió, y si no, el acuse según preguntó o
      // declaró. Sigue siendo texto fijo: no se reintenta la generación.
      const reemplazoSalud = saludCompuesta?.respaldo
        ?? (pideEvidencia(messageText) ? RECHAZO_SALUD_EVIDENCIA
          : declaraCondicion(messageText) ? RECHAZO_SALUD_ESTANDAR
          : RECHAZO_SALUD_COMUN_PREGUNTA);
      console.error(`🚨 [WA Guardrail Salud] BLOQUEADO — claim "${claimSalud}" en la respuesta a ${phoneNumber}. Texto: "${queswaReply.slice(0, 300)}"`);
      await sendWhatsAppMessage(phoneNumber, reemplazoSalud);
      await corregirTurnoEnvenenado(supabase, waFingerprint, queswaReply, reemplazoSalud);
      return;
    }

    // ─── 3.85 RED: el motor respondió con el TEXTO de un candado que tiene video ─
    // Lo que el detector de 2.9 no reconoció pero el motor llevó igual al candado
    // (por la búsqueda o por el atajo de las respuestas maestras) sale como
    // video, igual que el botón. Solo si la respuesta ES el candado —casi todas
    // sus frases están—: una respuesta que apenas lo cita la redactó el modelo.
    // Y no si la bitácora ya le mostró ese tema.
    if (!socioQueEscribe && queswaReply) {
      const plano = (t: string) => t.replace(/[*_]/g, '').replace(/[^\p{L}\p{N}\s.,:;¿?¡!]/gu, '').replace(/\s+/g, ' ').trim().toLowerCase();
      const respuestaPlana = plano(queswaReply);
      for (const opcion of Object.keys(TEMA_DE_VIDEO)) {
        if (_bitacoraDelTurno?.temasMostrados.has(TEMA_DE_VIDEO[opcion])) continue;
        const candado = getRespuestaBoton(opcion) ?? '';
        const frases = candado.split('\n').map((l) => plano(l)).filter((l) => l.length >= 25 && !l.endsWith('?'));
        const presentes = frases.filter((f) => respuestaPlana.includes(f)).length;
        if (frases.length && presentes / frases.length >= 0.7) {
          const intro = VIDEOS_APERTURA[opcion].intro;
          const cuerpo = candado.startsWith(intro) ? candado.slice(intro.length).trim() : candado;
          console.log(`🎬 [WA Red] El motor respondió con el candado de «${VIDEOS_APERTURA[opcion].titulo}» (${presentes}/${frases.length}) — va el video`);
          const m = await mandarVideoApertura(opcion, cuerpo);
          if (m.ok) {
            await corregirTurnoEnvenenado(supabase, waFingerprint, queswaReply, m.fila, `video en lugar del candado: ${opcion}`);
            return;
          }
          break; // sin video: sigue el texto del motor
        }
      }
    }

    // ─── 3.9 RED: el borrador niega una imagen que SÍ tenemos ─────────────────
    // El motor no sabe lo que manda el webhook, así que cuando una petición de
    // foto se le escapa al detector, el modelo compone la limitación por su
    // cuenta —«no puedo enviar imágenes», «las maneja el equipo»— y es falsa: las
    // 22 fotos y las cinco de familia están en el CDN. Pasó dos veces con
    // personas reales (20 ago y 12 sep 2026, la segunda al Director).
    //
    // A diferencia de los guardarraíles de arriba, aquí el reemplazo NO es un
    // texto correctivo: es la IMAGEN que la persona pidió. Descartar y hacer lo
    // correcto, en vez de descartar y disculparse. Si no hay a qué foto apuntar,
    // el borrador sigue su curso — una negativa sin destino no se puede mejorar.
    {
      const niega = detectarNegativaDeImagen(queswaReply);
      if (niega) {
        const prod = detectarProducto(messageText);
        const fam = detectarFamilia(messageText);
        console.error(`🖼️ [WA Red] El borrador niega una imagen que existe («${niega}») — ${phoneNumber}`);
        if ((prod || fam) && socioQueEscribe) {
          // Al socio, su Centro de Mando en lugar de la imagen (7 dic 2026).
          const r = centroDeMandoEnLugarDeFoto({ nodo: '3.9', producto: prod ? { slug: prod.slug, nombre: prod.nombre } : undefined });
          const enviado = await sendText(phoneNumber, r.texto!);
          if (enviado.ok) {
            await corregirTurnoEnvenenado(supabase, waFingerprint, queswaReply, r.texto!, `negó la imagen: ${niega}`);
            console.log(`🎬 [WA Red] ${r.nodo} — /${socioQueEscribe.slug}`);
            return;
          }
        } else if (prod || fam) {
          const url = prod ? urlImagen(prod) : urlImagenFamilia(fam!);
          const slugSocio = socioQueEscribe?.slug ?? null;
          const pie = slugSocio
            ? pieDeFotoSocio(slugSocio, prod ? { producto: prod } : { familia: fam! })
            : prod ? pieDeFoto(prod) : pieDeFotoFamilia(fam!, FAMILIAS_WA[fam!].seguimiento);
          const enviada = await sendImage(phoneNumber, url, pie);
          if (enviada.ok) {
            await corregirTurnoEnvenenado(supabase, waFingerprint, queswaReply, pie, `negó la imagen: ${niega}`);
            console.log(`🖼️ [WA Red] Imagen entregada en su lugar: ${url}`);
            return;
          }
          console.warn(`⚠️ [WA Red] No se pudo enviar la imagen (${enviada.error}) — sigue el borrador`);
        } else {
          console.warn('⚠️ [WA Red] La negativa no apunta a ningún producto ni línea — sigue el borrador');
        }
      }
    }

    // ─── 3.91 RED: el borrador da por ENVIADO un acceso que no se envió ───────
    // Misma lección que 3.9, con otro objeto (Miguel Barahona, 3 oct 2026): el
    // «sí» al acceso se le escapó al nodo 2.22 porque el modelo había re-ofrecido
    // el acceso con otras palabras, y el borrador decía «el equipo le acaba de
    // enviar el acceso». Nadie lo envió. Aquí se descarta el borrador y se ENVÍA
    // el acceso de verdad —el reemplazo es la acción— y, si Meta no deja, se le
    // dice dónde entrar. Solo socios: el acceso es del Centro de Mando.
    if (socioQueEscribe) {
      const inventa = detectarAccesoInventado(queswaReply);
      if (inventa) {
        console.error(`🔑 [WA Red] El borrador da por enviado el acceso («${inventa}») — /${socioQueEscribe.slug}`);
        const envio = await enviarAccesoDashboard(supabase, socioQueEscribe);
        const texto = envio.ok ? TEXTO_ACCESO_ENVIADO : ACCESO_NO_ENVIADO;
        if (!envio.ok) console.warn(`⚠️ [WA Red] Acceso NO enviado a /${socioQueEscribe.slug}: ${envio.error}`);
        await sendWhatsAppMessage(phoneNumber, texto, { wamid });
        await corregirTurnoEnvenenado(supabase, waFingerprint, queswaReply, texto, `dio por enviado el acceso: ${inventa}`);
        return;
      }
    }

    // ─── 3.92 RED: el borrador promete un aviso al equipo (8 oct 2026) ────────
    // A Aldo Moller el modelo le escribió «le aviso al equipo ahora mismo», «le
    // incluyo Chile y Brasil en el mismo aviso» y «le transmito al equipo», y no
    // salió nada: el modelo no tiene cómo avisar. El texto se deja —con esto es
    // verdad— y el aviso sale, con lo que pidió y lo que se le dijo.
    //
    // También en modo socio (16 nov 2026): Edwin Fabian Peña no pudo entrar al
    // taller, pidió hablar con Luis y después cómo salirse de Queswa; el modelo le
    // prometió dos veces «le aviso al equipo» y no salió nada, porque este bloque
    // corría solo con `!socioQueEscribe`. Al socio no lo atiende el dueño de su
    // ficha sino el EQUIPO, y si el socio que escribe es el equipo, se calla.
    const _destPromesa = socioQueEscribe ? destinatarioDe(null) : destinatarioDe(socio);
    if (!socioQueEscribe || socioQueEscribe.constructorId !== _destPromesa.constructorId) {
      const promesa = detectarPromesaDeAviso(queswaReply);
      if (promesa) {
        const _suyos = [...historial.filter((m) => m.role === 'user').map((m) => m.content), messageText ?? ''].filter(Boolean);
        // A un «sí» suelto se le antepone lo que pidió antes: «si porfa» no dice nada.
        const pidio = (messageText ?? '').trim().length < 20 && _suyos.length > 1
          ? `${_suyos[_suyos.length - 2]} → ${messageText}`
          : (messageText ?? '');
        console.warn(`📌 [WA Red] El borrador promete un aviso («${promesa.slice(0, 80)}») — sale de verdad · ${phoneNumber}`);
        waitUntil(avisarPromesa(supabase, {
          dest: _destPromesa,
          socioSlug: socioQueEscribe?.slug ?? null,
          fingerprint: waFingerprint,
          nombre: socioQueEscribe?.nombreCompleto ?? socioQueEscribe?.nombre ?? contactName,
          contacto: phoneNumber,
          pidio,
          promesa,
          deviceInfo: existingProspect?.device_info,
        }));
      }
    }

    // ─── 3.95 La pregunta de cierre con DOS SALIDAS se poda ───────────────────
    // El fallo que más gente nos costó. Medido sobre 819 turnos de personas
    // reales en 30 días: el abandono normal es del 15 %, y tras un «sí» que cayó
    // al vector sube al 71 %. De esos 41 casos, 16 eran preguntas de dos salidas
    // y 15 mataron el hilo: «¿Cuál de los dos tiene en su pedido?» salió cinco
    // veces y las cinco fueron el último mensaje de esa persona.
    //
    // La regla existe desde el 7 ago 2026 y el modelo la sigue rompiendo, porque
    // esas preguntas las compone él. Validado sobre el mes: de las 50 respuestas
    // que este detector marca, las 50 venían del modelo y NINGUNA de un nodo
    // dictado — no toca una sola línea de copy nuestro.
    //
    // Se PODA, no se reescribe: un modelo que corrige su propio texto conserva
    // el error y cambia el envoltorio. Y cerrar sin pregunta está permitido
    // (Director, 23 sep 2026). Detalle → docs/investigaciones/resultados/
    // CALIDAD_DE_RESPUESTA_EN_PRODUCCION_SEP2026.md
    {
      const dosSalidas = detectarPreguntaDeDosSalidas(queswaReply);
      if (dosSalidas) {
        const podado = podarPreguntaDeDosSalidas(queswaReply);
        console.error(`✂️ [WA Pregunta] Dos salidas al cierre («${dosSalidas}») — ${podado === queswaReply ? 'el cuerpo no da para podarla, sale igual' : 'podada'} · ${phoneNumber}`);
        queswaReply = podado;
      }
    }

    // ─── 4. Enviar respuesta al héroe via Meta API ────────────────────────────
    if (queswaReply) {
      // La cita se pone sola cuando hace falta, y no antes. Si el turno se
      // resolvió rápido, la respuesta sale justo debajo de la pregunta y citarla
      // solo agrega dos renglones de ruido a cada burbuja. Cuando el motor tarda
      // —y con reescritura, búsqueda, modelo y tres guardarraíles a veces tarda—
      // la persona ya escribió otra cosa encima, y ahí la cita es lo que dice a
      // cuál de sus mensajes se le está contestando.
      const tardo = Date.now() - t0 > 8000;
      // En modo socio, el borrador que él va a copiar viaja entre líneas de
      // guiones y sale en burbuja propia — una burbuja, una copia limpia.
      await sendWhatsAppMessage(phoneNumber, queswaReply, {
        wamid, citar: tardo, borradorAparte: pageContext === 'whatsapp_socio',
      });

      // Tras el ejemplo de cifras dictado, se ofrece el simulador (WhatsApp
      // Flow): la persona arma su propio escenario moviendo paquete y cantidad.
      // Una cifra que uno mismo produjo convence distinto a una que le entregan —
      // y el "wow" de la herramienta es parte del argumento: está viendo lo que
      // va a tener. El texto va primero porque el texto sí se reenvía; el Flow
      // vive solo en esta conversación.
      // Si la env no está (Flow aún no publicado) no pasa nada: el ejemplo de
      // texto se basta solo.
      // El Flow es un extra, nunca un bloqueo: la conversación ya tiene el
      // ejemplo completo en texto. Cada ejemplo dictado abre el simulador en SU
      // pantalla — el de paquetes en el menú GEN5, el de renta en las tarifas.
      // ⚠️ Al socio no se le manda la tarjeta (13 sep 2026): el simulador es parte
      // de la secuencia de venta, y Miguel, socio, terminó la noche del 12 sep en
      // la composición del ESP-3 con «¿Seguimos con la activación?».
      const flowSimulador = pageContext === 'whatsapp_socio' ? undefined : flowSimuladorPara(phoneNumber);

      // ⚠️ El silencio deja de ser silencioso (9 ago 2026). Si la env falta, el
      // `if (flowSimulador && …)` no hacía NADA y no decía nada: el ejemplo de
      // cifras salía sin su botón y por los logs no había forma de saberlo. Pasó
      // en la prueba del Director — el Flow estaba PUBLISHED en Meta y con las
      // pantallas correctas, así que la única explicación era la env sin definir
      // en Vercel. Un extra opcional puede fallar callado; no puede fallar
      // invisible.
      const dictoEjemplo = queswaReply.includes('Le pongo un ejemplo con números redondos')
        || queswaReply.includes('Le pongo el ejemplo con un supuesto modesto');
      if (!flowSimulador && dictoEjemplo && pageContext !== 'whatsapp_socio') {
        console.warn('⚠️ [WA Webhook] Se dictó un ejemplo de cifras pero WHATSAPP_FLOW_SIMULADOR_ID no está definida — el simulador NO se ofreció. Definirla en Vercel.');
      }

      // La respuesta del Kit (INV_00) ofrece «su propio escenario en el simulador
      // con la tarifa del Kit»: el Flow va directo a la pantalla de renta al 10%.
      // Sin esto caía en el caso del GEN5 —el texto nombra el Bono GEN5 con
      // cifras— y abría en la pantalla de paquetes (prueba del Director, 29 ago).
      // También cuando la respuesta es del Kit aunque no traiga la oferta literal
      // (el modelo compuso su propia versión el 29 ago): Kit + su precio.
      // ⚠️ En un hilo de Los 12 Niveles gana la pantalla de la Regalía (1 sep
      // 2026): la respuesta de la estrategia nombra el Kit con su precio y esta
      // tarjeta se le adelantaba a la de distribuidores consumiendo.
      const _esDoceNiveles = /12 Niveles/i.test(queswaReply)
        && /103[.,]?194[.,]?000|103 millones/i.test(queswaReply);
      // ⚠️ Y no cuando la respuesta LISTA los paquetes (24 sep 2026): desde que el
      // pin de paquetes lleva el precio del Kit, «¿qué paquetes hay?» nombra el
      // Kit con su cifra, y la tarjeta llegaba pegada a «¿con cuál se siente
      // cómodo?» — dos ofertas en un turno.
      const _listaPaquetes = /ESP-1[\s\S]{0,400}ESP-2[\s\S]{0,400}ESP-3/i.test(queswaReply);
      const _ofreceKit = !_esDoceNiveles
        && (/escenario en el simulador con la tarifa del Kit/i.test(queswaReply)
          || (/Kit de Inicio/i.test(queswaReply) && /443[.,]?600/.test(queswaReply) && !_listaPaquetes));
      if (flowSimulador && _ofreceKit) {
        const enviado = await sendFlow(
          phoneNumber,
          flowSimulador,
          'Aquí lo tiene con la tarifa del Kit: elija cuántos clientes y el resultado sale al instante.',
          'Abrir el simulador',
          { screen: 'RENTA_DIEZ' },
        );
        if (enviado.ok) console.log('🧮 [WA Webhook] Simulador ofrecido con la tarifa del Kit (RENTA_DIEZ)');
        else console.warn(`⚠️ [WA Webhook] Flow del Kit no se pudo enviar: ${enviado.error}`);
      }

      // ⚠️ El ejemplo del GEN5 YA NO manda la tarjeta de una vez (Director, 3 sep
      // 2026): cerraba ofreciendo la vinculación Y llegaba la tarjeta — dos
      // ofertas en un turno. Ahora el ejemplo cierra con UNA pregunta, la del
      // simulador, y el «sí» la trae (reenvío del Flow, pantalla GEN_MENU
      // heredada de «Generación 1»).
      // ── El simulador viaja pegado a la OFERTA de números, no solo al ejemplo ──
      // (Director, 14 ago 2026). Nadie escribe la frase exacta que dispara un
      // pin: si la puerta al simulador exige tipeo, no existe. Cuando Queswa
      // cierra ofreciendo números, el Flow sale de una vez — abriendo en las
      // tarifas de renta, porque la prioridad la tiene el ingreso recurrente.
      // Los ejemplos dictados conservan su propio envío (con su pantalla); este
      // solo cubre el caso en que la oferta quedó en texto.
      const _ofreceNumeros = /(le muestro|quiere ver|le enseño)[^?]{0,40}n[uú]meros|c[oó]mo se ve en n[uú]meros|cu[aá]nto se mueve con|quiere ver c[oó]mo se gana/i.test(queswaReply);
      // `!_ofreceKit`: cuando el texto ofrece el Kit y los números a la vez,
      // salían dos tarjetas del simulador en el mismo turno (3 dic 2026).
      if (flowSimulador && _ofreceNumeros && !_ofreceKit && !dictoEjemplo && !_esDoceNiveles) {
        const enviado = await sendFlow(
          phoneNumber,
          flowSimulador,
          'Y si prefiere verlo con sus propios números: elija la tarifa y la cantidad de clientes, y el resultado sale al instante.',
          'Abrir el simulador',
          { screen: 'RENTA_MENU' },
        );
        if (enviado.ok) console.log('🧮 [WA Webhook] Simulador ofrecido junto a la oferta de números');
        else console.warn(`⚠️ [WA Webhook] Flow junto a la oferta no se pudo enviar: ${enviado.error}`);
      }

      // GEN5 explicado con cifras y sin ejemplo dictado → el simulador va en su
      // pantalla (decisión del Director, 14 ago 2026: al explicar el GEN5 también
      // se ofrece la herramienta, no solo en el camino de renta).
      // ⚠️ Una COMPOSICIÓN no es una explicación de cifras. La tabla del ESP-3
      // nombra el GEN5 de pasada ("GEN5 activo sin límite") y trae precios, así
      // que disparaba el simulador de generaciones a alguien que preguntó qué
      // productos vienen en la caja (prueba del Director, 21 ago). Ofrecer una
      // herramienta que no viene al caso rompe el hilo justo cuando la persona
      // estaba mirando lo que se lleva.
      const _esComposicion = /\|\s*Producto\s*\||lo que trae|le activa inmediatamente este inventario|productos para arrancar/i.test(queswaReply);
      // Una LISTA de los tres paquetes tampoco explica cifras (24 sep 2026): nombra
      // el Binario o el GEN5 con su precio al lado y la tarjeta llegaba pegada a
      // «¿con cuál se siente cómodo?» — dos ofertas en un turno.
      const _explicaGen5 = !_esComposicion && !_listaPaquetes && /ge?n[\s.-]?5/i.test(queswaReply) && /\$\s?\d/.test(queswaReply);

      // La tabla de Los 12 Niveles → el simulador abre en SU pantalla, con el
      // consumo como eje. Sin este caso, la tabla —que menciona «ingreso
      // recurrente» con cifras— abría en las tarifas: otra estrategia, otra tasa.
      if (flowSimulador && _esDoceNiveles && !dictoEjemplo) {
        const enviado = await sendFlow(
          phoneNumber,
          flowSimulador,
          'Y si quiere verlo nivel por nivel en el simulador: elija el nivel y el resultado sale al instante.',
          'Abrir el simulador',
          { screen: 'NIVELES' },
        );
        if (enviado.ok) console.log('🧮 [WA Webhook] Simulador de niveles ofrecido (NIVELES)');
        else console.warn(`⚠️ [WA Webhook] Flow de niveles no se pudo enviar: ${enviado.error}`);
      }

      const _explicaBinario = !_esComposicion && !_esDoceNiveles && !_listaPaquetes && /b[ia]+n[a-z]?r[a-z]?i?o|ingreso recurrente/i.test(queswaReply) && /\$\s?\d/.test(queswaReply);
      if (flowSimulador && _explicaBinario && !_explicaGen5 && !dictoEjemplo && !_ofreceNumeros && !_ofreceKit) {
        const enviado = await sendFlow(
          phoneNumber,
          flowSimulador,
          'Y si quiere moverlo usted: elija la tarifa y la cantidad de clientes, y el resultado sale al instante.',
          'Abrir el simulador',
          { screen: 'RENTA_MENU' },
        );
        if (enviado.ok) console.log('🧮 [WA Webhook] Simulador ofrecido junto a la explicación del binario');
        else console.warn(`⚠️ [WA Webhook] Flow binario junto a la explicación no se pudo enviar: ${enviado.error}`);
      }
      if (flowSimulador && _explicaGen5 && !dictoEjemplo && !_ofreceNumeros && !_ofreceKit) {
        const enviado = await sendFlow(
          phoneNumber,
          flowSimulador,
          'Y si quiere verlo con sus propios números: elija el paquete y cuántos se compran, y el resultado sale al instante.',
          'Abrir el simulador',
          { screen: 'GEN_MENU' },
        );
        if (enviado.ok) console.log('🧮 [WA Webhook] Simulador GEN5 ofrecido junto a la explicación');
        else console.warn(`⚠️ [WA Webhook] Flow GEN5 junto a la explicación no se pudo enviar: ${enviado.error}`);
      }

      // ⚠️ El ejemplo de renta YA NO envía el simulador de renta (Director, 3 sep
      // 2026). Ese simulador abre en RENTA_MENU —las cuatro tarifas, incluidos
      // los paquetes empresariales al 15/16/17%—, así que tras el ejemplo al 10%
      // la persona lo usaba y elegía el 17%: rompía la avenida a una sola tarifa
      // y ofrecía los paquetes sin que nadie los pidiera. El ejemplo cierra
      // ofreciendo la estrategia, y el «sí» dicta NIVELES_01 con SU simulador
      // (el de niveles, al 10%). El simulador de renta queda solo por pull.
    }

    // ─── 4.5 ¿La persona está avanzando? (8 oct 2026; título del 11 oct) ──────
    // Ya es distribuidor, nombra otro país o eligió paquete: el socio —o el
    // equipo— recibe el resumen. La respuesta ya salió; esto no la demora.
    if (!socioQueEscribe && queswaReply) {
      waitUntil(revisarDestacado(supabase, {
        dest: destinatarioDe(socio),
        fingerprint: waFingerprint,
        nombre: contactName,
        contacto: phoneNumber,
        historial,
        mensaje: messageText ?? '',
      }));
    }

    // ─── Cronómetro del turno ─────────────────────────────────────────────────
    // Una línea por turno con el total y cuánto de eso fue el motor. El techo
    // de la función lo fija `maxDuration`: pasado eso Vercel la mata y la
    // persona, que ya vio "escribiendo…", no recibe nada y el turno no se
    // guarda. Un turno que pasa de 20 s se marca para que se vea venir.
    const msTotal = Date.now() - t0;
    const linea = `⏱ [WA Webhook] turno ${msTotal} ms (motor ${msMotor} ms, resto ${msTotal - msMotor} ms) · ${queswaReply.length} chars`;
    if (msTotal > 20_000) console.warn(`${linea} — CERCA DEL TECHO de ${maxDuration} s`);
    else console.log(linea);

    return;

  } catch (error) {
    console.error('❌ [WA Webhook] Error inesperado:', error);
    return;
  }
}

// ─── Utilidad: enviar mensaje de texto via WhatsApp Cloud API ─────────────────
// La llamada a Meta vive en `wa-channel.ts` (capa de canal única); aquí solo se
// respeta el contrato "no romper el webhook si el envío falla".
//
// Todo lo que sale pasa antes por `aFormatoWhatsApp()`: el motor y los arsenales
// están escritos en Markdown, y en el canal eso llega como tubos, guiones y
// asteriscos a la vista. Y lo que pase de una pantalla se parte en varios
// mensajes — WhatsApp esconde el resto detrás de "Leer más", justo donde va la
// pregunta que sostiene la conversación.
/**
 * Cuándo empezó el turno en curso. Lo fija `procesarEntrante` al recibir el
 * mensaje y lo lee el piso de escritura de abajo — es de módulo y no un
 * parámetro porque hay dieciocho puntos de envío y pasarlo por todos solo
 * multiplica las formas de olvidarlo.
 *
 * ⚠️ Una invocación atiende UN mensaje, así que no hay dos turnos compartiendo
 * este valor. Si algún día el webhook procesara varios, esto pasa a parámetro.
 */
let _turnoEmpezoEn = 0;

/**
 * La bitácora del turno en curso, para la red de ofertas de `sendWhatsAppMessage`.
 * De módulo por la misma razón que `_turnoEmpezoEn`: dieciocho puntos de envío.
 */
let _bitacoraDelTurno: ReturnType<typeof construirBitacora> | null = null;

/**
 * Lo que la red de ofertas cambió en el turno: el texto dictado y el que salió.
 * `persistirTurnoDictado` guarda el que salió. Hasta el 26 sep 2026 la fila
 * guardaba el dictado, así que cuando la red cambiaba la pregunta final, la
 * conversación registraba una oferta que la persona nunca vio — y su «sí» se
 * leía contra esa oferta, no contra la que recibió (pasó una vez, el 24 sep).
 */
let _ofertaRenovada: { original: string; enviado: string } | null = null;

/**
 * "Escribiendo…" tiene que alcanzar a verse.
 *
 * Los turnos que dicta el backend —la apertura, el ejemplo de cifras, la foto,
 * el cierre— salen en trescientos milisegundos, y WhatsApp no llega a pintar el
 * indicador: la persona ve aparecer un párrafo de la nada. Los que pasan por el
 * modelo tardan segundos y sí lo muestran, y esa diferencia se siente como que
 * el sistema funciona a ratos (observación del Director, 21 ago).
 *
 * Un segundo de piso empareja el ritmo. No es cosmético: nadie escribe cuatro
 * líneas en un instante, y una respuesta instantánea a una pregunta de fondo se
 * lee como una máquina contestando, no como alguien que le está respondiendo.
 */
async function pisoDeEscritura(largo = 0): Promise<void> {
  // ⚠️ Un segundo no alcanzaba (Director, 24 sep 2026): los turnos dictados
  // salían en dos o tres segundos contados desde que llega el mensaje, y
  // «escribiendo…» apenas asomaba —él lo vio en uno de cada tres turnos, justo
  // los que tardaron ocho segundos o más—. El resto le llegaba «en una sola
  // instantánea». Ahora el piso crece con lo que se va a mandar: 2,5 s para una
  // línea, hasta 4 s para un párrafo largo. Los turnos del modelo ya tardan más
  // que eso, así que a ellos no les suma nada.
  // La API tiene un solo tipo de indicador, y Meta lo acepta en cada turno
  // (`success: true`); en el teléfono del Director se ve como «escribiendo…»
  // arriba, y los puntos dentro del chat no aparecen (24 sep 2026).
  const PISO_MS = Math.min(4000, 2500 + Math.round(largo * 2));
  if (!_turnoEmpezoEn) return;
  const falta = PISO_MS - (Date.now() - _turnoEmpezoEn);
  if (falta > 0) await new Promise((r) => setTimeout(r, falta));
}

/**
 * Un video, y su pregunta con el botón cuando el video termina (Director, 9 oct 2026).
 *
 * La pregunta iba primero como pie del video y después en el mismo mensaje con
 * el botón; el Director lo vio en su teléfono y notó que el botón competía con
 * el video: quien toca «Sí, muéstreme» antes de verlo se salta justo lo que
 * pidió. WhatsApp no deja que un video arranque solo (la API no tiene esa
 * opción), así que el orden se resuelve en el tiempo: el video sale solo, y la
 * pregunta con su botón llega cuando el video debería haber terminado, que es
 * además el momento de una notificación. Medido antes del cambio: en 23 de 25
 * videos la persona escribió cuando el video ya había terminado, casi siempre
 * entre 20 y 45 s después de su duración.
 * La pregunta NO sale si la persona escribió o tocó otro botón mientras tanto:
 * ya siguió por su lado.
 * ⚠️ EL TIEMPO (Director, 9 oct 2026, en su teléfono): con 15 s de margen la
 * pregunta llegó ~7 s después de que el video terminó, y esa pantalla quieta es
 * donde se pierde la gente. El video pesa de 6 a 10 MB y la persona lo empieza
 * unos 5 a 8 s después de recibirlo, así que la pregunta sale a la duración +
 * 5 s —llega justo cuando termina— y los puntos de «escribiendo…» aparecen 2 s
 * antes de la duración, para que el final del video nunca caiga en silencio.
 * Si alguien lo empieza más tarde, la pregunta ya lo está esperando debajo.
 */
const ESCRIBIENDO_ANTES_DEL_FINAL_S = 2;
const PREGUNTA_TRAS_EL_FINAL_S = 5;

async function enviarVideoYPreguntarAlFinal(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  supabase: any,
  phone: string,
  fingerprint: string,
  url: string,
  seg: number,
  pie: string | undefined,
  nodo: string,
  wamidEntrante?: string,
) {
  const envio = await sendVideo(phone, url);
  if (envio.ok && pie) waitUntil(preguntarAlTerminarElVideo(supabase, phone, fingerprint, pie, seg, nodo, new Date(), wamidEntrante));
  return envio;
}

async function preguntarAlTerminarElVideo(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  supabase: any,
  phone: string,
  fingerprint: string,
  pie: string,
  seg: number,
  nodo: string,
  desde: Date,
  wamidEntrante?: string,
): Promise<void> {
  // Cada mensaje entrante queda en la guarda de reenvíos apenas llega, antes de
  // procesarse: es la señal más rápida de que la persona ya siguió. Si no se
  // puede comprobar, se pregunta: una pregunta de más pesa menos que una que no llega.
  const siguio = async () => {
    try {
      const { data } = await supabase.from('wa_mensajes_procesados').select('identidad').gt('creado_at', desde.toISOString());
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      // Un gesto durante el video (un ❤️ al video) no es seguir: hasta el 11 oct
      // 2026 cancelaba la pregunta del final y la persona se quedaba sin nada.
      return (data ?? []).some((r: any) => !r.identidad?.gesto && [r.identidad?.from, r.identidad?.wa_id, r.identidad?.user_id, r.identidad?.msg_user_id].includes(phone));
    } catch { return false; }
  };
  const esperar = (s: number) => new Promise((r) => setTimeout(r, Math.max(0, s) * 1000));

  await esperar(seg - ESCRIBIENDO_ANTES_DEL_FINAL_S);
  if (await siguio()) {
    console.log(`⏭️ [WA Webhook] ${phone} siguió antes de que terminara el video — no se manda «${pie}»`);
    return;
  }
  // «escribiendo…» dura hasta que sale un mensaje (o 25 s): cubre el final del video.
  if (wamidEntrante) await marcarLeidoYEscribiendo(wamidEntrante);
  await esperar(ESCRIBIENDO_ANTES_DEL_FINAL_S + PREGUNTA_TRAS_EL_FINAL_S);
  if (await siguio()) {
    console.log(`⏭️ [WA Webhook] ${phone} siguió justo al terminar el video — no se manda «${pie}»`);
    return;
  }
  const boton = botonParaOferta(pie);
  const r = boton ? await sendReplyButtons(phone, pie, [boton]) : await sendText(phone, pie);
  if (!r.ok) {
    console.warn(`⚠️ [WA Webhook] La pregunta tras el video no salió (${r.error})`);
    return;
  }
  // Su propia fila, sin mensaje de la persona: así el «sí» se lee contra ella,
  // y si no salió, el historial no dice que se preguntó.
  try {
    await supabase.from('nexus_conversations').insert({
      fingerprint_id: fingerprint,
      session_id: fingerprint,
      messages: [{ role: 'assistant', content: pie, timestamp: new Date().toISOString() }],
      metadata: { search_method: 'webhook_dictado', nodo: `${nodo} · pregunta al terminar el video` },
    });
  } catch (err) {
    console.error('⚠️ [WA Webhook] No se pudo guardar la pregunta tras el video:', err);
  }
  console.log(`❓ [WA Webhook] Pregunta tras el video → ${phone}: «${pie}»`);
}

async function sendWhatsAppMessage(
  to: string,
  text: string,
  opciones: { wamid?: string; citar?: boolean; borradorAparte?: boolean } = {},
): Promise<void> {
  // ── La pregunta final no ofrece lo que la persona ya vio (24 sep 2026) ──
  // Los textos que dicta el webhook traen su pregunta fija: el botón «Qué debo
  // hacer yo» cerró ofreciendo los productos al Director, que acababa de
  // verlos. La misma red que usa el motor, con la bitácora del canal.
  if (_bitacoraDelTurno && !opciones.borradorAparte) {
    const r = renovarOfertaVista(text, _bitacoraDelTurno);
    if (r.cambio) {
      console.log(`🔁 [WA Webhook] Oferta vista: ${r.cambio}`);
      _ofertaRenovada = { original: text, enviado: r.texto };
      text = r.texto;
    }
  }
  await pisoDeEscritura(text.length);
  // `borradorAparte` (modo socio): si la respuesta trae un bloque entre líneas
  // de guiones, ese bloque es el mensaje que el socio va a copiar y sale en
  // burbuja propia, sin partirse. Sin el bloque, camino de siempre.
  const partes = (opciones.borradorAparte ? partesConBorradorAparte(text) : null)
    ?? partirParaWhatsApp(aFormatoWhatsApp(text));

  for (let i = 0; i < partes.length; i++) {
    // La cita cuelga SOLO del primer envío. Repetirla en cada parte llena la
    // pantalla de bloques citados y termina escondiendo la respuesta.
    const cita = i === 0 && opciones.citar && opciones.wamid
      ? { responderA: opciones.wamid }
      : {};
    await sendText(to, partes[i], cita);

    if (i < partes.length - 1) {
      // Meta no garantiza el orden de entrega de envíos simultáneos, así que la
      // pausa es obligatoria. Se aprovecha para dos cosas más: se escala con lo
      // que viene (una pausa fija de 600 ms delata a la máquina) y lleva
      // "escribiendo…" encima, sin lo cual el hueco se lee como que el bot se
      // colgó a mitad de respuesta.
      if (opciones.wamid) await marcarLeidoYEscribiendo(opciones.wamid);
      await new Promise((r) => setTimeout(r, Math.min(1500, 500 + partes[i + 1].length / 2)));
    }
  }

  if (partes.length > 1) {
    console.log(`✂️ [WA Webhook] Respuesta entregada en ${partes.length} mensajes`);
  }
}

// ─── Atribución: ¿de qué socio viene este prospecto? ──────────────────────────

interface Patrocinador {
  userId: string          // private_users.id (UUID) → va a prospects.constructor_id
  constructorId: string   // "luis-cabrejo-1288"
  nombre: string
  whatsapp?: string       // para avisarle de la pre-afiliación
}

/**
 * Busca el código del socio dentro del primer mensaje del prospecto.
 *
 * El enlace que comparte el socio lleva el código en el texto pre-llenado, así
 * que llega escrito por el propio WhatsApp del prospecto:
 *   wa.me/573215193909?text=Hola,%20vengo%20del%20enlace%20de%20luis-cabrejo
 *
 * Acepta las dos formas que existen en el ecosistema: el slug corto
 * (`luis-cabrejo`, tabla `constructor_slugs`) y el constructor_id completo
 * (`luis-cabrejo-1288`, en `private_users`).
 *
 * Devuelve null si el mensaje no trae código — ese prospecto queda sin dueño y
 * lo trabaja el equipo.
 */
// `detectarModeloInventado` vive en wa-guardarrail-negocio.ts desde el 27 ago
// 2026, para que la batería lo cubra (bloqueó «NO es un costo de membresía»).

/**
 * Persiste un turno dictado por el webhook (guardarraíl de salud, emergencia).
 * Mismo patrón que la apertura y las respuestas de botón: sin esto el motor
 * reconstruye el hilo sin el rechazo y el turno siguiente pierde el contexto de
 * que la pregunta de salud ya fue derivada.
 */
/**
 * Anota lo que el mensaje trae ADEMÁS de la intención que lo va a atender: la
 * selección de paquete y la ciudad. Best-effort — si falla, el turno sigue.
 *
 * Solo escribe lo que encuentra, y nunca pisa con vacío: `update_prospect_data`
 * mergea, así que un mensaje sin paquete no borra el paquete anterior.
 */
const RE_PAQUETE_ELEGIDO = /(?<![a-z])(esp[\s-]?([123])|visionario|empresarial|inicial|kit de inicio)(?![a-z])/i;

async function capturarContextoDelMensaje(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  supabase: any,
  fingerprint: string,
  texto: string,
  constructorId: string | null,
): Promise<void> {
  const datos: Record<string, string> = {};

  // ⚠️ El reporte del simulador nombra el paquete que la persona movió para VER
  // una cifra, no uno que eligió. El motor ya lo ignoraba desde el caso Liliana
  // (1 sep 2026); esta captura no, y Luz y Miguel quedaron con «paquete» la
  // noche del 12 sep por haber jugado con el Flow.
  const mp = esReporteDelSimulador(texto) ? null : RE_PAQUETE_ELEGIDO.exec(texto);
  if (mp) {
    const t = mp[0].toLowerCase();
    datos.package = /kit/.test(t) ? 'KIT'
      : /visionario/.test(t) || mp[2] === '3' ? 'ESP-3'
      : /empresarial/.test(t) || mp[2] === '2' ? 'ESP-2'
      : 'ESP-1';
  }
  const ciudad = detectarCiudad(texto);
  if (ciudad) datos.ciudad = ciudad;

  if (Object.keys(datos).length === 0) return;
  try {
    await supabase.rpc('update_prospect_data', {
      p_fingerprint_id: fingerprint,
      p_data: datos,
      p_constructor_id: constructorId,
    });
    console.log(`📎 [WA Webhook] Capturado del mensaje: ${JSON.stringify(datos)}`);
  } catch (err) {
    console.error('⚠️ [WA Webhook] No se pudo capturar el contexto del mensaje:', err);
  }
}

/**
 * ¿La persona está preguntando por el negocio? Apaga el modo asesora de quien
 * llegó por /productos: ahí Queswa vuelve a la conversación que traía.
 */
const RE_HABLA_DE_NEGOCIO =
  /negocio|ganar|\bgana(n|s)?\b|ganancia|comisi[oó]n|paquete|invertir|inversi[oó]n|sistema de distribuci[oó]n|niveles|\bplan\b|funciona,? exactamente|(hacer|generar|producir|entra|entrar|sale)\s+(el\s+|la\s+)?(dinero|plata)|(dinero|plata)\s+extra|ingreso|socio|vincul|afili|registr|c[oó]mo (empiezo|inicio|arranco)|distribuidor/i;

/**
 * Si el último turno de esta huella fue hace menos de `ventanaMin` minutos,
 * devuelve la última pregunta que hizo Queswa en él (la última línea que
 * termina en «?»); si no, null. Sirve para no reabrir una conversación viva
 * cuando la persona vuelve a tocar el enlace. Best-effort: ante error, null.
 */
async function ultimaPreguntaReciente(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  supabase: any,
  fingerprint: string,
  ventanaMin = 15,
): Promise<string | null> {
  try {
    const { data } = await supabase.from('nexus_conversations')
      .select('messages, created_at')
      .eq('fingerprint_id', fingerprint)
      .order('created_at', { ascending: false })
      .limit(1);
    const t = data?.[0];
    if (!t?.created_at || Date.now() - new Date(t.created_at).getTime() > ventanaMin * 60_000) return null;
    const bot = [...(Array.isArray(t.messages) ? t.messages : [])].reverse().find((m) => m?.role === 'assistant')?.content;
    if (typeof bot !== 'string') return null;
    const lineas = bot.split('\n').map((l: string) => l.trim()).filter(Boolean);
    // Sin el «Sigo aquí.» de una repetición anterior: quien toca el enlace dos
    // veces seguidas recibía «Sigo aquí. Sigo aquí. ¿…?» (Leandra, 20 nov 2026).
    const pregunta = [...lineas].reverse().find((l) => l.endsWith('?'))?.replace(/^(Sigo aquí\.\s*)+/, '');
    return pregunta && pregunta.length <= 220 ? pregunta : null;
  } catch {
    return null;
  }
}

/** Los mensajes de la persona en los últimos 30 minutos, para el freno de bots. */
async function mensajesRecientesDePersona(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  supabase: any,
  fingerprint: string,
): Promise<TurnoReciente[]> {
  try {
    const { data } = await supabase.from('nexus_conversations')
      .select('messages, created_at')
      .eq('fingerprint_id', fingerprint)
      .gt('created_at', new Date(Date.now() - 30 * 60_000).toISOString())
      .order('created_at', { ascending: false })
      .limit(20);
    return (data ?? []).flatMap((fila: { messages?: { role?: string; content?: unknown }[]; created_at: string }) => {
      const texto = (Array.isArray(fila.messages) ? fila.messages : []).find((m) => m?.role === 'user')?.content;
      return typeof texto === 'string' ? [{ texto, at: new Date(fila.created_at).getTime() }] : [];
    });
  } catch {
    return [];
  }
}

/** El último mensaje de Queswa en la conversación, sin ventana de tiempo. */
async function ultimoMensajeDelBot(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  supabase: any,
  fingerprint: string,
): Promise<string> {
  try {
    const { data } = await supabase.from('nexus_conversations')
      .select('messages')
      .eq('fingerprint_id', fingerprint)
      .order('created_at', { ascending: false })
      .limit(1);
    const msgs = Array.isArray(data?.[0]?.messages) ? data[0].messages : [];
    const bot = [...msgs].reverse().find((m) => m?.role === 'assistant')?.content;
    return typeof bot === 'string' ? bot : '';
  } catch {
    return '';
  }
}

async function persistirTurnoDictado(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  supabase: any,
  fingerprint: string,
  textoUsuario: string,
  textoAsistente: string,
  // Qué nodo dictó el turno (26 sep 2026). Sin esto, auditar una conversación
  // obligaba a deducir de dónde salió cada texto: la fila no traía metadata.
  // ⚠️ `nodo === 'radicacion'` sigue siendo exclusivo del cierre, que tiene su
  // propio insert: aquí nunca se usa ese valor.
  nodo?: string,
  consumo?: unknown[],
): Promise<void> {
  // Se guarda lo que la persona RECIBIÓ: si la red de ofertas cambió la pregunta
  // final, el historial tiene que tener la nueva (ver `_ofertaRenovada`).
  const guardado = _ofertaRenovada && _ofertaRenovada.original === textoAsistente
    ? _ofertaRenovada.enviado
    : textoAsistente;
  try {
    await supabase.from('nexus_conversations').insert({
      fingerprint_id: fingerprint,
      session_id: fingerprint,
      messages: [
        { role: 'user',      content: textoUsuario, timestamp: new Date().toISOString() },
        { role: 'assistant', content: guardado,     timestamp: new Date().toISOString() },
      ],
      metadata: { search_method: 'webhook_dictado', ...(nodo ? { nodo } : {}), ...(consumo?.length ? { consumo } : {}) },
    });
  } catch (err) {
    console.error('⚠️ [WA Guardrail Salud] No se pudo persistir el turno dictado:', err);
  }
}

/**
 * ¿El núcleo legal que aplica ahora ya lo dijo Queswa en este hilo? Define la
 * reincidencia desde el 8 sep 2026: si ya está dicho, no se repite — se nombra
 * («Ahí aplica lo mismo que le acabo de decir») y la respuesta arranca en lo
 * nuevo. Compara sobre la frase con exposición legal, así que cuentan también
 * los textos fijos anteriores. Best-effort — si la consulta falla, se asume que no.
 */
async function estadoSaludPrevio(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  supabase: any,
  fingerprint: string,
  nucleo: string,
): Promise<{ nucleoDicho: boolean; reincidioYa: boolean }> {
  const nada = { nucleoDicho: false, reincidioYa: false };
  try {
    // Ventana de tres horas (9 sep 2026): «lo que le acabo de decir» solo es
    // cierto dentro de la misma conversación. Liliana preguntó el 8 sep y recibió
    // esa frase por un núcleo dicho el 31 de agosto.
    const { data } = await supabase
      .from('nexus_conversations')
      .select('messages, created_at')
      .eq('fingerprint_id', fingerprint)
      .gte('created_at', new Date(Date.now() - 3 * 3600e3).toISOString())
      .order('created_at', { ascending: false })
      .limit(12);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const filas = (data || []) as any[];
    let nucleoDicho = false;
    for (const fila of filas) {
      if (!Array.isArray(fila.messages)) continue;
      for (const m of fila.messages) {
        if (m?.role === 'assistant' && typeof m.content === 'string' && contieneNucleoSalud(m.content, nucleo)) nucleoDicho = true;
      }
    }
    // ¿El ÚLTIMO turno del bot ya fue la referencia a lo dicho? Entonces no se
    // repite la frase contra la repetición (Liliana la recibió dos veces
    // seguidas): la segunda reincidencia va al texto corto, con la puerta al equipo.
    const ultimaFila = filas[0];
    const ultimoBot = Array.isArray(ultimaFila?.messages)
      ? [...ultimaFila.messages].reverse().find((m: { role?: string }) => m?.role === 'assistant')?.content ?? ''
      : '';
    const reincidioYa = typeof ultimoBot === 'string' && abreConNucleoReincide(ultimoBot);
    return { nucleoDicho, reincidioYa };
  } catch (err) {
    console.error('⚠️ [WA Guardrail Salud] Error consultando el núcleo previo:', err);
  }
  return nada;
}

/**
 * ¿A este socio ya se le dio la línea de salud en las últimas tres horas? La
 * misma ventana que `estadoSaludPrevio`: «lo que le acabo de decir» solo es
 * cierto dentro de la misma conversación. Best-effort — ante fallo, se da entera.
 */
async function yaRecibioLaLineaDeSalud(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  supabase: any,
  fingerprint: string,
): Promise<boolean> {
  try {
    const { data } = await supabase
      .from('nexus_conversations')
      .select('messages')
      .eq('fingerprint_id', fingerprint)
      .gte('created_at', new Date(Date.now() - 3 * 3600e3).toISOString())
      .order('created_at', { ascending: false })
      .limit(12);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    for (const fila of ((data || []) as any[])) {
      if (!Array.isArray(fila.messages)) continue;
      for (const m of fila.messages) {
        if (m?.role === 'assistant' && typeof m.content === 'string'
            && m.content.trimStart().startsWith(RECHAZO_SALUD_SOCIO.slice(0, 40))) return true;
      }
    }
  } catch (err) {
    console.error('⚠️ [WA Guardrail Salud] Error mirando si el socio ya recibió la línea:', err);
  }
  return false;
}

/**
 * ¿Esta conversación ya recibió un rechazo de salud? Define la reincidencia:
 * al segundo intento se responde con la versión corta en vez de repetir el
 * discurso completo. Best-effort — si la consulta falla, se asume que no.
 */
async function hayRechazoSaludPrevio(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  supabase: any,
  fingerprint: string,
): Promise<boolean> {
  try {
    const { data } = await supabase
      .from('nexus_conversations')
      .select('messages')
      .eq('fingerprint_id', fingerprint)
      .order('created_at', { ascending: false })
      .limit(12);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    for (const fila of ((data || []) as any[])) {
      if (!Array.isArray(fila.messages)) continue;
      for (const m of fila.messages) {
        if (m?.role === 'assistant' && typeof m.content === 'string' && esRechazoSaludComun(m.content)) {
          return true;
        }
      }
    }
  } catch (err) {
    console.error('⚠️ [WA Guardrail Salud] Error consultando reincidencia:', err);
  }
  return false;
}

/**
 * Deja el registro de la conversación igual a lo que el prospecto realmente vio.
 *
 * El motor persiste su respuesta en `nexus_conversations` desde `onFinal`, o sea
 * DESPUÉS de que el webhook terminó de leer el stream. Cuando el guardarraíl
 * bloquea, esa fila conserva un texto que nunca se envió: el socio lo leería en el
 * Radar como parte de la conversación, y el expediente de handoff se armaría sobre
 * un diálogo que no ocurrió.
 *
 * Es best-effort por la carrera con `onFinal` — de ahí el sondeo corto. La garantía
 * de que el modelo no se envenene NO depende de esta función, sino del saneamiento
 * al reconstruir el historial. Aquí sólo se limpia lo que ven los humanos.
 *
 * El texto bloqueado se conserva en `guardrail_bloqueo` para revisar transcripciones
 * (no se lee al reconstruir el historial, así que no puede re-envenenar).
 */
/**
 * El texto para copiar de un fragmento con candado, leído de la base: el cuerpo
 * entre las etiquetas más su pregunta de seguimiento. Sirve para dictar desde el
 * canal lo que ya está escrito, sin pasar por el modelo — así una edición del
 * arsenal no exige tocar este archivo. Devuelve null si no hay candado.
 */
// `textoDeCandado` y `slugDelSocio` viven en `queswa-conductor.ts` desde el 4 sep 2026.

async function corregirTurnoEnvenenado(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  supabase: any,
  fingerprint: string,
  textoBloqueado: string,
  reemplazo: string = RESPUESTA_CORRECTIVA,
  // El fragmento de texto que disparó el patrón. Sin esto, cada bloqueo en
  // producción costó una sesión de diagnóstico para saber POR QUÉ (dos veces
  // el 1 sep 2026, dos patrones distintos sobre el mismo fragmento).
  motivo?: string,
): Promise<void> {
  const objetivo = textoBloqueado.trim();

  for (let intento = 1; intento <= 6; intento++) {
    await new Promise((r) => setTimeout(r, 400));

    try {
      const { data: filas } = await supabase
        .from('nexus_conversations')
        .select('id, messages')
        .eq('fingerprint_id', fingerprint)
        .order('created_at', { ascending: false })
        .limit(3);

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      for (const fila of ((filas || []) as any[])) {
        if (!Array.isArray(fila.messages)) continue;

        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const idx = fila.messages.findIndex((m: any) =>
          m?.role === 'assistant' && typeof m.content === 'string' && m.content.trim() === objetivo,
        );
        if (idx === -1) continue;

        const messages = [...fila.messages];
        messages[idx] = { ...messages[idx], content: reemplazo, guardrail_bloqueo: objetivo, ...(motivo ? { guardrail_motivo: motivo } : {}) };

        await supabase.from('nexus_conversations').update({ messages }).eq('id', fila.id);
        console.log(`🧽 [WA Guardrail] Turno corregido en BD (intento ${intento}) — fila ${fila.id}`);
        return;
      }
    } catch (err) {
      // Una consulta fallida no puede tumbar el webhook: el historial ya se sanea al leer
      console.error('⚠️ [WA Guardrail] Error corrigiendo el turno en BD:', err);
      return;
    }
  }

  console.warn(
    `⚠️ [WA Guardrail] No se pudo corregir el turno en BD de ${fingerprint} — el motor aún no lo había escrito. ` +
    'El modelo queda protegido igual (saneamiento al leer); sólo el registro humano queda con el texto bloqueado.',
  );
}


/**
 * El mensaje que Queswa no pudo leer, ¿abre la conversación? (16 oct 2026)
 *
 * Avisa al socio de la ficha —o al equipo si no hay ficha o no tiene socio—
 * solo si este mensaje es el PRIMER entrante del número en seis horas: el primer
 * contacto, o la vuelta tras una pausa (el mismo umbral del aviso de regreso).
 * Así, tres mensajes ilegibles seguidos dan un solo aviso —el número del Reino
 * Unido mandó tres en 32 segundos el 5 sep— y una foto a mitad de conversación
 * no avisa. Al socio que se escribe a sí mismo no se le avisa nada.
 * Nunca lanza: corre en segundo plano, después del acuse.
 */
async function avisarIlegibleSiAbre(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  supabase: any,
  a: { wamid: string; contacto: string; nombre?: string },
): Promise<void> {
  try {
    const desde = new Date(Date.now() - 6 * 3600e3).toISOString();
    const { data: primero } = await supabase.from('wa_mensajes_procesados').select('wamid')
      .or(`identidad->>from.eq."${a.contacto}",identidad->>user_id.eq."${a.contacto}"`)
      .gt('creado_at', desde).order('creado_at', { ascending: true }).limit(1);
    if (primero?.[0]?.wamid !== a.wamid) return;
    if (await identificarSocio(supabase, a.contacto)) return;
    const { data: ficha } = await supabase.from('prospects').select('constructor_id, device_info')
      .eq('fingerprint_id', `wa_${a.contacto}`).maybeSingle();
    if (ficha?.device_info?.es_socio) return;
    const socio = await resolverSocioDelProspecto(supabase, ficha?.constructor_id);
    await avisarIlegible(supabase, { dest: destinatarioDe(socio), nombre: a.nombre, contacto: a.contacto });
  } catch (err) {
    console.error('⚠️ [WA Webhook] Aviso del mensaje ilegible:', err);
  }
}

/**
 * El socio de un prospecto que ya está en la base.
 *
 * `resolverPatrocinador()` solo lee el código del texto entrante, y ese código
 * viaja únicamente en el primer mensaje. Cuando la persona vuelve tres días
 * después a decir que quiere arrancar, el mensaje no trae nada — pero el
 * prospecto ya quedó atribuido. Sin esto, el cierre nombraría "su socio" y la
 * pre-afiliación se radicaría huérfana.
 */
async function resolverSocioDelProspecto(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  supabase: any,
  constructorUserId: string | null | undefined,
): Promise<Patrocinador | null> {
  if (!constructorUserId) return null;

  try {
    const { data } = await supabase
      .from('private_users')
      .select('id, name, constructor_id, whatsapp')
      .eq('id', constructorUserId)
      .maybeSingle();

    if (!data) return null;
    return {
      userId: data.id,
      constructorId: data.constructor_id,
      nombre: data.name,
      whatsapp: data.whatsapp ?? undefined,
    };
  } catch (err) {
    console.error('⚠️ [WA Webhook] Error resolviendo el socio del prospecto:', err);
    return null;
  }
}

async function resolverPatrocinador(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  supabase: any,
  texto: string | undefined,
): Promise<Patrocinador | null> {
  if (!texto) return null;

  // Candidatos: dos o más palabras unidas por guion, con sufijo de 4 dígitos opcional
  const candidatos = texto.toLowerCase().match(/[a-záéíóúñ]+(?:-[a-záéíóúñ]+)+(?:-\d{4})?/g);

  for (const candidato of (candidatos ?? []).slice(0, 3)) {   // tope: no barrer un mensaje largo entero
    try {
      // 1) ¿Es un constructor_id completo? (luis-cabrejo-1288)
      const { data: porId } = await supabase
        .from('private_users')
        .select('id, name, constructor_id, whatsapp')
        .eq('constructor_id', candidato)
        .maybeSingle();

      if (porId) {
        console.log(`🔗 [WA Webhook] Patrocinador por constructor_id: ${candidato}`);
        return {
          userId: porId.id,
          constructorId: porId.constructor_id,
          nombre: nombrePropio(porId.name ?? ''),
          whatsapp: porId.whatsapp ?? undefined,
        };
      }

      // 2) ¿Es un slug personalizado? (luis-cabrejo → luis-cabrejo-1288)
      const { data: porSlug } = await supabase
        .from('constructor_slugs')
        .select('constructor_id')
        .eq('slug', candidato)
        .maybeSingle();

      if (porSlug?.constructor_id) {
        const { data: user } = await supabase
          .from('private_users')
          .select('id, name, constructor_id, whatsapp')
          .eq('constructor_id', porSlug.constructor_id)
          .maybeSingle();

        if (user) {
          console.log(`🔗 [WA Webhook] Patrocinador por slug: ${candidato} → ${user.constructor_id}`);
          return {
            userId: user.id,
            constructorId: user.constructor_id,
            nombre: nombrePropio(user.name ?? ''),
            whatsapp: user.whatsapp ?? undefined,
          };
        }
      }
    } catch (err) {
      // Una consulta fallida no puede tumbar el webhook: el prospecto entra sin dueño
      console.error(`⚠️ [WA Webhook] Error resolviendo "${candidato}":`, err);
    }
  }

  // 3) Nombre visible: «vengo del enlace de Luis Cabrejo». El Director lo escribió
  //    a mano en la prueba del 3 sep 2026 y el prospecto quedó sin dueño (el
  //    pedido fue «al equipo» y el catálogo salió sin ref). El enlace real trae el
  //    slug, así que esto es red de respaldo: display_name de constructor_slugs
  //    con las dos primeras palabras.
  const mNombre = texto.match(/enlace de\s+([\p{L}]+(?:\s+[\p{L}]+)?)/iu);
  if (mNombre) {
    try {
      const { data: porNombre } = await supabase
        .from('constructor_slugs').select('constructor_id')
        .ilike('display_name', `${mNombre[1]}%`).limit(1).maybeSingle();
      if (porNombre?.constructor_id) {
        const { data: user } = await supabase
          .from('private_users').select('id, name, constructor_id, whatsapp')
          .eq('constructor_id', porNombre.constructor_id).maybeSingle();
        if (user) {
          console.log(`🔗 [WA Webhook] Patrocinador por nombre visible: ${mNombre[1]} → ${user.constructor_id}`);
          return { userId: user.id, constructorId: user.constructor_id, nombre: nombrePropio(user.name ?? ''), whatsapp: user.whatsapp ?? undefined };
        }
      }
    } catch (err) {
      console.error(`⚠️ [WA Webhook] Error resolviendo por nombre "${mNombre[1]}":`, err);
    }
  }

  return null;
}

/**
 * Crea el canal de un socio nuevo: slug único + registro en `constructor_slugs`.
 *
 * El slug sale del nombre y, si ya existe, se le suma un sufijo numérico — dos
 * "Juan Pérez" no pueden pelearse la misma URL. `constructor_id` se genera aquí
 * porque el enlace tiene que existir el mismo día del pago, y el perfil completo
 * (foto, frase) se llena después desde el Centro de Mando sin tocar esta fila.
 */
async function activarCanal(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  supabase: any,
  nombre: string,
  whatsapp: string,
  codigoGano?: string,
): Promise<{ ok: true; slug: string } | { ok: false; error: string }> {
  // 12 = Colombia (57 + 10); 11 = EE. UU./Canadá (1 + 10). Hasta el 22 ago 2026 aquí
  // se exigían 12 y un socio de EE. UU. moría con «el número no parece completo».
  if (!whatsapp || whatsapp.length < 11) return { ok: false, error: 'el número no parece completo' };

  // ⚠️ Normaliza para SLUG, no para cotejar: aquí la puntuación se BORRA en vez
  // de volverse espacio, y de eso depende que «O'Brien» quede `obrien` y no
  // `o-brien`. `constructor_id` es la llave que comparten el canal, el Dashboard
  // y la página del reel; cambiarle la forma le rompe el enlace a quien ya lo
  // tenga. Ver src/lib/texto-normalizar.ts.
  const sinTildes = (t: string) => normalizarParaSlug(t);

  try {
    // Repetir el comando es lo normal cuando el primer envío cayó fuera de
    // ventana, así que un número que ya tiene canal recibe el suyo, no otro.
    const { data: previo } = await supabase
      .from('constructor_slugs').select('slug').eq('whatsapp', whatsapp).maybeSingle();
    if (previo?.slug) return { ok: true, slug: previo.slug };

    // ⚠️ `constructor_id` NO es un UUID: es la llave de texto con la que el
    // Dashboard y la página del reel se entienden, y su formato es
    // `nombre-completo-en-slug` + código de Gano. Con un UUID aleatorio la
    // página del reel no encuentra al dueño en `private_users` y cae al número
    // orgánico — el prospecto terminaría escribiéndole a otra persona.
    const sufijo = (codigoGano || '').replace(/\D/g, '') || String(Date.now()).slice(-6);
    const constructorId = `${sinTildes(nombre).split(/\s+/).join('-')}-${sufijo}`.slice(0, 60);

    // El slug corto es el que la persona comparte; el largo vive en constructor_id.
    const slug = await slugLibre(supabase, nombre);

    // La cuenta primero: sin esta fila, la página del reel muestra el WhatsApp
    // orgánico en vez del suyo. `plan_type` entra como 'inicial' y lo corrige el
    // Centro de Mando; lo que no puede faltar hoy es el teléfono.
    const { error: eUser } = await supabase.from('private_users').insert({
      name: nombre,
      constructor_id: constructorId,
      whatsapp,
      status: 'active',
      role: 'constructor',
      plan_type: 'inicial',
      ...(codigoGano ? { gano_excel_id: codigoGano.replace(/\D/g, '') } : {}),
    });
    if (eUser && !`${eUser.message}`.includes('duplicate')) {
      return { ok: false, error: `no pude crear la cuenta (${eUser.message})` };
    }

    const { error } = await supabase.from('constructor_slugs').insert({
      slug,
      display_name: nombre,
      whatsapp,
      constructor_id: constructorId,
      activado_en: new Date().toISOString(),
    });
    if (error) return { ok: false, error: error.message };

    return { ok: true, slug };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : 'error inesperado' };
  }
}

