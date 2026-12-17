/**
 * Copyright © 2025 CreaTuActivo.com
 * Todos los derechos reservados.
 *
 * Este software es propiedad privada y confidencial de CreaTuActivo.com.
 * Prohibida su reproducción, distribución o uso sin autorización escrita.
 *
 * Para consultas de licenciamiento: legal@creatuactivo.com
 */

// src/app/api/nexus/route.ts
// API Route NEXUS - ARQUITECTURA HÍBRIDA + FLUJO 14 MENSAJES v14.9
// VERSION: v14.9 - Fragmentación de arsenales (95% reducción tokens)
// ARSENAL: 108 fragmentos individuales con embeddings Voyage AI (antes: 3 documentos monolíticos)
// IDENTIDAD: Copiloto del Arquitecto con captura temprana de datos
// CAMBIOS v13.0: Nombre msg 2 (no msg 7) + Verificación progreso msg 8 + Resumen final msg 13
// COMPLIANCE: Ley 1581/2012 Art. 9 + Conversational AI Best Practices (Drift, Intercom, Nielsen Norman Group)

import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { esPeticionLocal } from '@/lib/entorno-local';
import { PRECIO_ESP_US, MIX_ESP_US, COMPOSICIONES_US, KIT_US, type CodigoEsp } from '@/lib/paquetes-usa';
import { PIN_KIT_US } from '@/lib/doce-niveles-usa';
import { candadoPorPais, fragmentoPorPais, SUBIR_DE_PAQUETE_US } from '@/lib/candados-por-pais';
import { paisDeContactoWA, NOMBRE_PAIS } from '@/lib/paises';
import Anthropic from '@anthropic-ai/sdk';
import { AnthropicStream, StreamingTextResponse } from 'ai';
import {
  vectorSearch,
  type DocumentWithEmbedding,
  type VectorSearchResult, generateVoyageEmbedding, searchSimilarDocuments, voyageCaidoReciente } from '@/lib/vectorSearch';
import { getInitialGreeting, QUESWA_QUICK_REPLIES_EXPANSION } from '@/lib/queswa-greeting';
import {
  microPromptDudaPropia, microPromptPareja, microPromptMotivo, microPromptEscalera,
  microPromptNoPrimero, microPromptPuertaAbierta,
} from '@/lib/wa-ambivalencia';
import { getRespuestaMaestra, buildVerbatimStream } from '@/lib/respuestas-maestras';
import { sinSimuladorParaSocio, hablaDeNegocio } from '@/lib/wa-apertura';
import {
  detectarEmergencia, clasificarPreguntaSalud, esRechazoSalud,
  rechazoSaludPorFamilia, saludSeCompone, nucleoSalud, detectarClaimSaludEnSalida,
  RESPUESTA_EMERGENCIA, RECHAZO_SALUD_GRAVE, RECHAZO_SALUD_ESTANDAR, RECHAZO_SALUD_CORTO,
} from '@/lib/wa-guardarrail-salud';
import { ESQUELETO_REDACCION_SOCIO } from '@/lib/wa-redaccion-socio';
import {
  detectarPromesaDeIngreso, detectarModeloInventado, detectarMarcaInterna,
  RESPUESTA_CORRECTIVA, correctivaSegunHilo,
} from '@/lib/wa-guardarrail-negocio';
import { gestionarCierre, CLAVES_CANAL, CLAVES_WEB } from '@/lib/wa-radicacion';
import { detectarPreguntaDeDosSalidas, podarPreguntaDeDosSalidas } from '@/lib/guardarrail-pregunta';
import {
  atenderEnlaceCatalogo, atenderHiloNiveles, atenderFoto, atenderSocio, atenderPidePieza, atenderCubrirCompra, fotoParaWeb, aFormatoWeb,
  atenderDistribuidorActivo, esSocioNuestroPorNombre,
  slugDelSocio, textoSimuladorWeb, paisDeCodigo, candadoYaDicho, sinLoYaServido, fragmentosServidos, declaraPerfil,
  RE_PREGUNTA_EMPRESA_GANO, RE_OBJECION_PRESUPUESTO, RE_OFERTA_VER_PAQUETES, RE_YA_SE_INSCRIBIO,
  RE_PREGUNTA_ES_MULTINIVEL, RE_COMPARA_CON_MULTINIVEL, siFueraDeLugar,
  atenderModoWaze, catalogoBajoProductos,
  type RespuestaConductor,
} from '@/lib/queswa-conductor';
import { pushAlDashboard } from '@/lib/wa-avisos-contexto';
import { construirBitacora, renovarOfertaVista, yaLoRecibio, residenciaDeclarada, lugarExterior, temasDelTexto, type Bitacora } from '@/lib/queswa-bitacora';
import { envolverTextoAprobado, armarTurno, sinElogioSiNoPregunto, quitarElogioInicial } from '@/lib/queswa-envoltura';
import { parametrosDeRedaccion } from '@/lib/modelo-redaccion';
import { fichaDeUso, pinProductoDelHilo } from '@/lib/ficha-producto';
import { mencionaCatalogo, pideRedaccion, enlaceCatalogo } from '@/lib/wa-onboarding';
import { revisarBorrador, notaDeRevision, type VeredictoSupervisor } from '@/lib/queswa-supervisor';

/**
 * El supervisor antes de enviar, APAGADO (24 sep 2026). Se probó en tres
 * ensayos completos de la conversación del Director: detecta bien —marcó cada
 * dato inventado del caso de Inglaterra—, pero de sus doce reescrituras tres
 * mejoraron la respuesta, seis la empeoraron y tres quedaron igual. Metió «Buena
 * pregunta», el marco del consumo diario, «reposición garantizada», y en un
 * turno inventó justo lo que había marcado («desde sus bodegas en Colombia»).
 * Encima sumaba dos segundos por turno. La detección ya la hace el juez de la
 * revisión diaria (`revisar-turnos.ts`), sin tocar lo que sale. Se enciende
 * solo si una versión nueva gana en el ensayo (`scripts/repetir-por-webhook.mts`).
 */
const SUPERVISOR_ANTES_DE_ENVIAR = false;
import {
  NUCLEO_PESO, NUCLEO_DECLARA, NUCLEO_PREGUNTA, NUCLEO_EVIDENCIA, NUCLEO_REINCIDE, HABITOS_PESO,
  CIERRE_SALUD, CIERRE_PESO, CIERRE_EVIDENCIA, CIERRE_REINCIDE, abreConNucleoReincide,
  CIERRE_SALUD_CATALOGO_WEB, conCierreDelCatalogoWeb,
  RECHAZO_SALUD_EVIDENCIA, RECHAZO_SALUD_COMUN_PREGUNTA,
  contieneNucleoSalud, declaraCondicion, pideEvidencia,
} from '@/lib/wa-guardarrail-salud';
import { respuestaCiclo } from '@/lib/ciclos-gano';
import { mencionaPaqueteComoEleccion } from '@/lib/captura-paquete';
import { mencionaElReto, noConoceMuchaGenteDel77, preguntaPorElVideoReciente, preguntaPorLasTresCondiciones, preguntaPorRappiNubankDel77, quiereHacerLaSolicitud, RETO_MAS_RECIENTE } from '@/lib/puerta-reto';
import { preguntaPorCostoDeTecnologia } from '@/lib/puerta-costo-tecnologia';
import { preguntaPorPlataParaEmpezar } from '@/lib/puerta-plata-para-empezar';
import { rechazaElGen5 } from '@/lib/rechaza-gen5';
import { preguntaPorTiempoDeResultados } from '@/lib/puerta-tiempo-resultados';
import { preguntaPorLaMaquinaDeVentas } from '@/lib/puerta-maquina-ventas';
import { preguntaPorQueConUstedes } from '@/lib/puerta-otro-equipo';
import { detectarProducto } from '@/lib/wa-productos';
import { esReporteDelSimulador } from '@/lib/wa-simulador';
import { ejecutarWarmHandoff } from '@/lib/handoff-sumario';
import { reescribirConsultaConversacional } from '@/lib/query-rewrite';
import { videoQuePide, type VideoIntencion } from '@/lib/queswa-videos-intencion';
import { VIDEOS_QUESWA, videoDeUrl, videoDeCandado, videoDelPais, separarVozYPie, textoWebDelVideo, filaDelVideo, type VideoQueswa } from '@/lib/queswa-videos';
import { expandirVideosDelHistorial, videoDeMaestra, atenderVideoPorIntencion } from '@/lib/queswa-videos-web';
import { detectarIntencionCompra } from '@/lib/wa-pedido';
import { promocionesVigentes, promocionesVigentesIds, bloquePromocionesParaPrompt } from '@/lib/promociones-gano';
import { PRODUCTOS_WA as PRODUCTOS_PRECIO } from '@/lib/wa-productos';
import { contarTokens, consumoDe, esPeticionDePrueba, clienteParaPruebas, type Consumo } from '@/lib/consumo-anthropic';
// ↑ Re-activado 19 jun 2026 (decisión Director Cabrejo: tener AMBAS notificaciones).
// Ola 4 (25 May) lo había desactivado en favor del handoff 100% WhatsApp. Ahora
// COEXISTEN: el prospecto recibe el link wa.me pre-llenado (Estado 4) Y el equipo
// recibe el expediente táctico por email (Resend) al entrar a Estado 4 por primera
// vez. Se dispara en onFinal del stream → cero latencia para el prospecto, y onFinal
// mantiene viva la función Edge hasta que el email se envía.

// 1. Configuración de Clientes
// Dentro de POST se usa `anthropic`, que es este mismo cliente salvo en una
// petición de prueba con clave propia (ver `consumo-anthropic.ts`).
const anthropicPrincipal = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

// ✅ FIX: Lazy initialization de Supabase client para build-time
let supabaseClient: SupabaseClient | null = null;
function getSupabaseClient() {
  if (!supabaseClient) {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
    const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;
    supabaseClient = createClient(supabaseUrl, supabaseAnonKey);
  }
  return supabaseClient;
}

// Cliente admin (service role) — solo para lectura de nexus_documents con embeddings.
// RLS bloquea la lectura directa con anon key silenciosamente (retorna 0 sin error).
// Las demás operaciones (prospects, conversaciones) siguen usando anon key.
let supabaseAdmin: SupabaseClient | null = null;
function getSupabaseAdmin() {
  if (!supabaseAdmin) {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
    const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;
    supabaseAdmin = createClient(supabaseUrl, serviceRoleKey);
  }
  return supabaseAdmin;
}

export const runtime = 'edge';
export const maxDuration = 60; // ✅ FIX: Aumentado de 30→60s para lista de precios completa (22 productos)

// Cache en memoria optimizado para arquitectura híbrida
const searchCache = new Map<string, any>();
const CACHE_TTL = 5 * 60 * 1000; // 5 minutos
// System prompt cache para reducir latencia
const systemPromptCache = new Map<string, any>();
const SYSTEM_PROMPT_CACHE_TTL = 5 * 60 * 1000; // 5 minutos (sincronizado con searchCache)

const API_VERSION = 'v13.0_flujo_14_mensajes'; // ✅ v13.0: Flujo 14 mensajes + Captura temprana + Progressive profiling

// ========================================
// UTILIDADES - LIMPIEZA DE DATOS
// ========================================
/**
 * Remueve valores NULL y undefined de un objeto.
 * Evita que NULL sobreescriba datos existentes en el merge JSONB de PostgreSQL.
 * @param obj - Objeto con posibles valores NULL/undefined
 * @returns Objeto limpio solo con valores válidos
 */
function removeNullValues(obj: Record<string, any>): Record<string, any> {
  return Object.fromEntries(
    Object.entries(obj).filter(([_, value]) => value !== null && value !== undefined)
  );
}

// ========================================
// CAPTURA INTELIGENTE DE PROSPECTOS (Tridente EAM)
// ========================================
interface ProspectData {
  name?: string;
  email?: string;
  phone?: string;
  occupation?: string;
  interest_level?: number;
  objections?: string[];
  archetype?: string;
  package?: string;  // ✅ NUEVO: paquete de inversión seleccionado
  momento_optimo?: string;
  preguntas?: string[];
  consent_granted?: boolean;
  consent_timestamp?: string;
}

// ========================================
// SISTEMA DE SCORING PROGRESIVO v2.0
// ========================================
/**
 * Detecta señales conversacionales avanzadas que indican interés real
 * más allá de keywords básicos.
 *
 * Caso de uso: Prospectos como Diego que muestran alto interés ANTES
 * de compartir WhatsApp deben calificar en ACOGER temprano.
 *
 * @param message - Mensaje del usuario
 * @param previousMessages - Número de mensajes previos (para engagement)
 * @returns Score adicional basado en señales avanzadas
 */
/**
 * Detecta señales avanzadas de intención de compra — Scoring v3.0
 *
 * Base científica (Mar 2026):
 * - Gong.io 2025: equilibrio habla-escucha, multi-threading (+130% cierre con terceros)
 * - Frontiers in AI 2025: Gradient Boosting — verbos de compra como predictores clave
 * - Emerald JSM 2025: especificidad lingüística = proxy directo de etapa BOFU
 * - MLM Motivational Factors Study 2025 (SCIRP): desarrollo personal beta 0.669
 * - Rogers Diffusion of Innovation: perfil innovador = conversión alta en fases early
 *
 * Escala: contribuciones hacia total 0–100 (acumulativo entre mensajes)
 * Dimensiones: Fit(30%) + Comportamiento(40%) + Lingüística(30%)
 */
function detectAdvancedSignals(message: string, messageCount: number): number {
  let signalScore = 0;
  const messageLower = message.toLowerCase();

  // ── DIMENSIÓN FIT — quién es ──────────────────────────────────────────────

  // F1: Profesión relevante (+10) — MLM Motivational Study, SCIRP 2025
  const relevantProfessions = [
    'comerciante', 'vendedor', 'emprendedor', 'empresario',
    'networker', 'distribuidor', 'freelance', 'consultor',
    'coach', 'asesor', 'independiente', 'representante',
    'agente', 'proveedor', 'mayorista', 'importador'
  ];
  if (relevantProfessions.some(p => messageLower.includes(p))) {
    signalScore += 10;
    console.log('👤 [SCORING v3.0] F1 — Profesión relevante (+10)');
  }

  // F2: Interés en desarrollo personal (+8) — MLM Study beta 0.669
  const personalDevPatterns = [
    /crecer/i, /aprender/i, /mejorar/i, /capacitar/i,
    /desarrollo personal/i, /superación/i, /habilidades/i,
    /mentoría/i, /academia/i, /formación/i
  ];
  if (personalDevPatterns.some(p => p.test(message))) {
    signalScore += 8;
    console.log('📚 [SCORING v3.0] F2 — Desarrollo personal (+8)');
  }

  // F3: Perfil innovador / early adopter (+7) — Rogers Diffusion of Innovation
  const innovatorPatterns = [
    /primero/i, /exclusiv/i, /cuántos (ya|están)/i,
    /cupos (disponibles|quedan)/i, /antes que/i,
    /fundador/i, /fundadores/i, /ventana/i, /tecnología/i
  ];
  if (innovatorPatterns.some(p => p.test(message))) {
    signalScore += 7;
    console.log('🚀 [SCORING v3.0] F3 — Perfil innovador (+7)');
  }

  // F4: Capacidad de inversión mencionada (+5)
  const investmentCapacityPatterns = [
    /puedo invertir/i, /tengo capital/i,
    /tengo (el |los )?(dinero|recursos|fondos)/i,
    /mi presupuesto/i, /cuánto (se necesita|hay que poner)/i
  ];
  if (investmentCapacityPatterns.some(p => p.test(message))) {
    signalScore += 5;
    console.log('💵 [SCORING v3.0] F4 — Capacidad de inversión (+5)');
  }

  // ── DIMENSIÓN COMPORTAMIENTO — qué hace ──────────────────────────────────

  // B1: Multi-threading — SEÑAL CRÍTICA (+15)
  // Gong.io 2025: negocios que involucran terceros cierran 130% más
  // Patrones colombianos validados contextualmente
  const multiThreadingPatterns = [
    /mi (esposa|esposo|pareja|socio|socia)/i,
    /mi (hermano|hermana|cuñado|cuñada)/i,
    /tengo (un amigo|una amiga|un conocido)/i,
    /nosotros (podríamos|lo haríamos|estamos interesados)/i,
    /lo (compartiría|compartiría) con/i,
    /también (le interesa|está interesado|quiere)/i,
    /mi (compañero|compañera) de (trabajo|negocio)/i,
    /somos (dos|tres|varios)/i,
    /(otra persona|alguien más) (que|también)/i,
    /un grupo de/i
  ];
  if (multiThreadingPatterns.some(p => p.test(message))) {
    signalScore += 15;
    console.log('👥 [SCORING v3.0] B1 — Multi-threading (+15) ← SEÑAL CRÍTICA');
  }

  // B2: Solicita contacto directo (+8) — escalada a humano = alta intención
  const contactRequestPatterns = [
    /una llamada/i, /videollamada/i, /reunión/i,
    /hablar (por|en) whatsapp/i, /contactar/i,
    /tu (número|contacto|whatsapp)/i,
    /cómo (te contacto|me comunico contigo)/i,
    /quiero hablar con/i
  ];
  if (contactRequestPatterns.some(p => p.test(message))) {
    signalScore += 8;
    console.log('📞 [SCORING v3.0] B2 — Solicita contacto (+8)');
  }

  // B3: Aplicación personal — paso de abstracto a concreto (+6)
  // Emerald JSM 2025: concreción = indicador de etapa BOFU
  const personalApplicationPatterns = [
    /cómo puedo yo/i, /en mi caso/i, /para mí/i,
    /yo podría/i, /si yo/i, /mi whatsapp/i,
    /mi correo/i, /mi número/i, /qué hago yo/i
  ];
  if (personalApplicationPatterns.some(p => p.test(message))) {
    signalScore += 6;
    console.log('🎯 [SCORING v3.0] B3 — Aplicación personal (+6)');
  }

  // B4: Comunicación directa y concisa (+4)
  // Gong.io 2025: decisores usan lenguaje directo y breve
  const wordCount = message.split(/\s+/).length;
  if (wordCount <= 6 && messageCount >= 3) {
    signalScore += 4;
    console.log('⚡ [SCORING v3.0] B4 — Comunicación directa (+4)');
  }

  // ── DIMENSIÓN LINGÜÍSTICA — cómo se expresa ───────────────────────────────

  // L1: Verbos de acción de compra (+8)
  // Frontiers in AI 2025: "comprar"(0.84), "encontrar"(0.85), "buscar"(0.78)
  const purchaseVerbPatterns = [
    /quiero (entrar|empezar|comenzar|unirme|participar)/i,
    /voy a (invertir|comenzar|empezar|unirme)/i,
    /(comprar|adquirir|invertir|registrar|inscrib)/i,
    /me (anoto|apunto|registro|uno)/i,
    /cómo (me registro|me uno|entro|empiezo)/i,
    /proceso de (registro|inscripción|activación)/i
  ];
  if (purchaseVerbPatterns.some(p => p.test(message))) {
    signalScore += 8;
    console.log('🛒 [SCORING v3.0] L1 — Verbos de compra (+8)');
  }

  // L2: Términos financieros específicos (+7)
  // Especificidad = diferenciador TOFU vs BOFU (Emerald JSM 2025)
  const specificFinancialTerms = [
    'rendimiento', 'porcentaje', 'comisión', 'retorno', 'roi',
    'paquete', 'dividendo', 'generación', 'gen5',
    'renta vitalicia', 'flujo', 'patrimonio',
    'portafolio', 'apalancamiento', 'plan de compensación'
  ];
  if (specificFinancialTerms.some(t => messageLower.includes(t))) {
    signalScore += 7;
    console.log('💰 [SCORING v3.0] L2 — Términos financieros específicos (+7)');
  }

  // L3: Urgencia genuina (+6) — diferente a evasión temporal
  const urgencyPatterns = [
    /lo antes posible/i, /esta semana/i, /hoy mismo/i,
    /cuándo (puedo|puedo empezar|arranca)/i,
    /no quiero (esperar|perder|quedarme sin)/i,
    /aprovechar (el momento|ahora|esta oportunidad)/i,
    /ya (quiero|estoy listo|puedo)/i
  ];
  if (urgencyPatterns.some(p => p.test(message))) {
    signalScore += 6;
    console.log('⏰ [SCORING v3.0] L3 — Urgencia genuina (+6)');
  }

  // L4: Profundización técnica (+4)
  const detailPatterns = [
    /exactamente/i, /específicamente/i, /en detalle/i,
    /explícame/i, /más información/i,
    /cómo funciona en la práctica/i,
    /a qué (te|se) refiere/i
  ];
  if (detailPatterns.some(p => p.test(message))) {
    signalScore += 4;
    console.log('🔍 [SCORING v3.0] L4 — Profundización (+4)');
  }

  // L5: Mentalidad de expansión / liderazgo (+5)
  const leadershipPatterns = [
    /mi equipo/i, /otras personas/i, /replicar/i,
    /enseñar/i, /acompañar/i, /construir.*equipo/i,
    /ayudar.*otros/i, /escalar/i, /duplicar/i
  ];
  if (leadershipPatterns.some(p => p.test(message))) {
    signalScore += 5;
    console.log('👑 [SCORING v3.0] L5 — Mentalidad de expansión (+5)');
  }

  // L6: Feedback positivo explícito (+3)
  const positiveFeedback = [
    /suena bien/i, /me gusta/i, /perfecto/i, /excelente/i,
    /genial/i, /me parece bien/i,
    /esto es lo que (buscaba|necesitaba)/i
  ];
  if (positiveFeedback.some(p => p.test(message))) {
    signalScore += 3;
    console.log('✅ [SCORING v3.0] L6 — Feedback positivo (+3)');
  }

  return signalScore;
}

// Función para capturar datos del prospecto inteligentemente
async function captureProspectData(
  message: string,
  sessionId: string,
  fingerprint?: string,
  constructorUUID?: string | null,
  existingData?: any,  // ✅ NUEVO: Datos ya guardados en BD
  botAskedForName: boolean = false  // ✅ Solo capturar "nombre suelto" si el bot lo pidió
): Promise<ProspectData> {

  console.log('🔍 [NEXUS] Captura datos híbrida - Input:', {
    message: message.substring(0, 100),
    sessionId,
    fingerprint,
    hasFingerprint: !!fingerprint,
    hasExistingName: !!(existingData?.name)  // ✅ Log si ya hay nombre
  });

  const data: ProspectData = {};
  const messageLower = message.toLowerCase().trim();

  // ✅ DETECCIÓN AUTOMÁTICA DE CONSENTIMIENTO (Backend-driven)
  // Detecta cuando el usuario acepta el consentimiento de datos
  const consentPatterns = [
    /^a$/i,                           // Solo "a"
    /^acepto$/i,                      // "acepto"
    /^si$/i, /^sí$/i,                // "si" o "sí"
    /^a\)$/i,                         // "a)"
    /acepto/i,                        // contiene "acepto"
    /aceptar/i,                       // contiene "aceptar"
    /^opci[oó]n\s*a$/i,              // "opción a"
    /^dale$/i, /^ok$/i, /^okay$/i    // afirmaciones simples
  ];

  const isAcceptingConsent = consentPatterns.some(pattern => pattern.test(message.trim()));

  if (isAcceptingConsent && !existingData?.consent_granted) {
    data.consent_granted = true;
    data.consent_timestamp = new Date().toISOString();
    console.log('✅ [NEXUS Backend] Consentimiento detectado y guardado - Input:', message);
  }

  // ✅ CAPTURA DE NOMBRE (solo si NO existe previamente)
  // Evita sobrescribir nombre válido con frases como "el pequeño", "el más grande"
  const skipNameCapture = existingData?.name && existingData.name.length > 2;

  if (!skipNameCapture) {
    // CAPTURA DE NOMBRE (solo si no existe)
  const namePatterns = [
    /(?:me llamo|mi nombre es|soy)\s+([A-ZÀ-ÿ][a-zà-ÿ]+(?:\s+[A-ZÀ-ÿ][a-zà-ÿ]+)*)/i,
    /^([A-ZÀ-ÿ][a-zà-ÿ]+(?:\s+[A-ZÀ-ÿ][a-zà-ÿ]+)*)\s+es\s+mi\s+nombre/i,  // Formato invertido: "Disipro es mi nombre"
    /^([A-ZÀ-ÿ][a-zà-ÿ]+(?:\s+[A-ZÀ-ÿ][a-zà-ÿ]+)*)\s*-/i,                  // Nombre (1 o más palabras) + guión: "Luis - precio" o "Juan Pérez - precio"
    /^([A-ZÀ-ÿ][a-zà-ÿ]+(?:\s+[A-ZÀ-ÿ][a-zà-ÿ]+)*)\s+(?:y|precio|cuánto|a\)|b\)|c\)|d\)|e\)|f\))/i, // Nombre + conectores (eliminados "empezar"/"iniciar" — capturaban "Deseo iniciar" como nombre "Deseo")
    // ⚠️ Patrón de "nombre suelto" (mensaje = solo palabra[s] capitalizada[s]):
    // SOLO se incluye cuando el bot acaba de pedir el nombre. Si no, capturaba
    // pronombres/palabras sueltas ("Yo", "Deseo", "Negocio") del autocapitalize móvil.
    ...(botAskedForName ? [/^([A-ZÀ-ÿ][a-zà-ÿ]+(?:\s+[A-ZÀ-ÿ][a-zà-ÿ]+)*)\s*$/] : [])
  ];

  // Blacklist de palabras que NO son nombres (incluye paquetes, arquetipos y opciones)
  // ✅ v12.3: Expandida para prevenir captura de paquetes como "visionario"
  const nameBlacklist = /^(yo|tu|tú|él|ella|usted|ustedes|nosotros|nosotras|ellos|ellas|mi|mí|me|te|nos|le|les|conmigo|contigo|hola|gracias|si|sí|no|ok|bien|claro|perfecto|excelente|entiendo|estoy listo|el|la|los|las|ese|este|aquel|aquella|el más|el de|la de|lo de|para|con|sin|sobre|desde|hasta|quiero|necesito|dame|busco|visionario|inicial|empresarial|constructor|estratégico|estrategico|acepto|a|b|c|d|e|f|profesional|emprendedor|freelancer|independiente|lider|líder|joven|ambicion|ambición|hogar|comunidad|vision|visión|dueño|dueno|negocio|empleo|empleado|empleada|trabajo|trabajador|trabajadora|comerciante|empresario|empresaria|ingeniero|ingeniera|médico|medico|médica|medica|doctor|doctora|abogado|abogada|profesor|profesora|docente|estudiante|pensionado|pensionada|jubilado|jubilada|gerente|director|directora|consultor|consultora|vendedor|vendedora|contador|contadora|administrador|administradora|jefe|CEO|CFO|CTO|muéstrame|háblame|cuéntame|explícame|deseo|deseamos|deseamos iniciar|hagámoslo|hagamoslo|hagamos|hácelo|hazlo|dale|adelante|procedamos|procedan|vamos|empecemos|comencemos|listo|proceder|iniciar|empezar|comenzar|activar|entrar|registrar|registrarme|me anoto)$/i;

  // La lista de arriba compara la captura ENTERA, y «soy» + palabras se lleva todo lo
  // que sigue: «Soy gerente del hogar» guardaba «gerente del hogar» como nombre, igual
  // que «ama de casa» o «de Bogotá» (28 sep 2026 — el video del día 22 invita a escribir
  // justo así). Por eso también se mira la PRIMERA palabra, contra la misma lista más
  // los oficios y enlaces que le faltaban.
  //
  // ⚠️ Y una PREGUNTA o un PEDIDO no es un nombre (14 oct 2026). El patrón de
  // «Nombre + precio» lleva la bandera /i, así que «Lista de precios» —el botón
  // de la apertura de productos en la web— guardaba «Lista de» como nombre, y la
  // base ya tenía «cuál es el», «Dame la lista de», «Cómo»… Una captura que
  // empieza con una palabra de pregunta o de pedido, o que termina en un
  // artículo o una preposición, no es el nombre de nadie.
  const primeraPalabraNoEsNombre = (captura: string) => {
    const palabras = captura.split(/\s+/);
    const primera = palabras[0];
    const ultima = palabras[palabras.length - 1];
    return nameBlacklist.test(primera) ||
      /^(de|del|un|una|muy|ama|mam[aá]|madre|agricultor|agricultora|campesino|campesina|desempleado|desempleada|funcionario|funcionaria)$/i.test(primera) ||
      /^(qu[eé]|cu[aá]l(es)?|c[oó]mo|cu[aá]nt[oa]s?|d[oó]nde|cu[aá]ndo|por|porque|lista|tabla|ver|verlo|da+me|mu[eé]streme|env[ií]eme|m[aá]ndeme|precio|precios|info|informaci[oó]n|portafolio|cat[aá]logo)$/i.test(primera) ||
      (palabras.length > 1 && /^(de|del|el|la|los|las|y|o|en|por|para|con|a)$/i.test(ultima));
  };

  for (const pattern of namePatterns) {
    const match = message.match(pattern);
    if (match) {
      const capturedName = match[1].trim();
      // Validar que no sea palabra blacklisted (paquetes, opciones, etc)
      if (capturedName.length >= 2 && !nameBlacklist.test(capturedName) && !primeraPalabraNoEsNombre(capturedName)) {
        data.name = capturedName;
        console.log('✅ [NEXUS] Nombre capturado:', data.name, 'del mensaje:', message.substring(0, 50));
        break;
      } else if (capturedName.length >= 2) {
        console.log('⚠️ [NEXUS] Nombre rechazado (blacklist):', capturedName);
      }
    }
  }

  // ⚠️ Fallback de nombre suelto: SOLO si el bot acaba de pedir el nombre.
  // Antes corría en cualquier mensaje corto → capturaba "Yo"/"Deseo"/"Negocio".
  if (!data.name && botAskedForName && message.length < 30) {
    // Intento adicional: nombre simple sin patrón estricto
    const simpleNameMatch = message.match(/^([A-ZÀ-ÿa-zà-ÿ]+(?:\s+[A-ZÀ-ÿa-zà-ÿ]+)?)\s*$/i);

    // ⚠️ BLACKLIST EXPANDIDA v12.4: Evitar capturar paquetes, arquetipos, ocupaciones o respuestas como nombres
    const nameBlacklist = /^(yo|tu|tú|él|ella|usted|ustedes|nosotros|nosotras|ellos|ellas|mi|mí|me|te|nos|le|les|conmigo|contigo|hola|gracias|si|sí|no|ok|bien|claro|perfecto|excelente|entiendo|estoy listo|el|la|los|las|ese|este|aquel|aquella|el más|el de|la de|lo de|para|con|sin|sobre|desde|hasta|quiero|necesito|dame|busco|visionario|inicial|empresarial|constructor|estratégico|estrategico|acepto|a|b|c|d|e|f|profesional|emprendedor|freelancer|independiente|lider|líder|joven|ambicion|ambición|hogar|comunidad|vision|visión|dueño|dueno|negocio|empleo|empleado|empleada|trabajo|trabajador|trabajadora|comerciante|empresario|empresaria|ingeniero|ingeniera|médico|medico|médica|medica|doctor|doctora|abogado|abogada|profesor|profesora|docente|estudiante|pensionado|pensionada|jubilado|jubilada|gerente|director|directora|consultor|consultora|vendedor|vendedora|contador|contadora|administrador|administradora|jefe|CEO|CFO|CTO|muéstrame|háblame|cuéntame|explícame|deseo|deseamos|deseamos iniciar|hagámoslo|hagamoslo|hagamos|hácelo|hazlo|dale|adelante|procedamos|procedan|vamos|empecemos|comencemos|listo|proceder|iniciar|empezar|comenzar|activar|entrar|registrar|registrarme|me anoto)$/i;

    if (simpleNameMatch && !messageLower.match(nameBlacklist)) {
      const capturedName = simpleNameMatch[1].trim();

      // ✅ VALIDACIÓN ADICIONAL: No capturar si empieza con artículo
      const startsWithArticle = /^(el|la|los|las|un|una|unos|unas)\s+/i.test(capturedName);

      if (capturedName.length >= 2 && !startsWithArticle && /^[A-ZÁÉÍÓÚÑ]/.test(capturedName)) {
        data.name = capturedName;
        console.log('✅ [NEXUS] Nombre capturado (patrón simple):', data.name);
      } else if (startsWithArticle) {
        console.log('⚠️ [NEXUS] Nombre rechazado (empieza con artículo):', capturedName);
      }
    }
  }
  } else {
    console.log('⏭️ [NEXUS] Nombre ya existe, omitiendo captura:', existingData?.name);
  }

  // CAPTURA DE WHATSAPP (Internacional - Multi-país)
  // Soporta todos los países de operación CreaTuActivo:
  // 🇨🇴 Colombia: +57 300 123 4567 o 300 1234567 (10 dígitos)
  // 🇺🇸 USA: +1 305 123 4567 (10 dígitos)
  // 🇲🇽 México: +52 55 1234 5678 (10 dígitos)
  // 🇪🇨 Ecuador: +593 99 123 4567 (9 dígitos)
  // 🇵🇪 Perú: +51 987 654 321 (9 dígitos)
  // 🇻🇪 Venezuela: +58 414 123 4567 (10 dígitos)
  // 🇧🇷 Brasil: +55 11 91234 5678 (11 dígitos)
  // Acepta formatos: con/sin +, con/sin espacios, con/sin guiones, con/sin paréntesis

  // Regex que captura números con formato flexible
  const phonePattern = /(?:\+?\d{1,4}[\s\-\(\)]?)?([\d\s\-\(\)]{7,20})/g;
  const phoneMatches = message.match(phonePattern);

  if (phoneMatches) {
    for (const match of phoneMatches) {
      // Extraer solo dígitos (limpiar +, espacios, guiones, paréntesis)
      const digitsOnly = match.replace(/[\s\-\(\)+]/g, '');

      // Validar longitud para WhatsApp internacional (7-15 dígitos)
      // Estándar E.164: código país (1-3) + número nacional (4-14)
      // Mínimo 7: números locales cortos (ej: Ecuador sin código)
      // Máximo 15: estándar internacional máximo
      if (digitsOnly.length >= 7 && digitsOnly.length <= 15) {
        data.phone = digitsOnly;
        console.log('✅ [NEXUS] WhatsApp capturado:', data.phone, 'desde input:', match.trim());
        break; // Tomar primer número válido encontrado
      }
    }
  }

  // CAPTURA DE EMAIL
  const emailMatch = message.match(/[\w.-]+@[\w.-]+\.\w+/);
  if (emailMatch) {
    data.email = emailMatch[0].toLowerCase();
    console.log('Email capturado:', data.email);
  }

  // DETECCIÓN DE CONSENTIMIENTO (palabras clave de aceptación)
  const consentKeywords = ['acepto', 'aceptar', 'sí autorizo', 'si autorizo', 'autorizo', 'de acuerdo', 'ok', 'si', 'sí'];
  const hasConsent = consentKeywords.some(keyword => messageLower.includes(keyword));

  if (hasConsent && (messageLower.includes('dato') || messageLower.includes('trata') || messageLower.includes('privacidad') || messageLower === 'si' || messageLower === 'sí' || messageLower === 'acepto' || messageLower === 'aceptar')) {
    data.consent_granted = true;
    data.consent_timestamp = new Date().toISOString();
    console.log('✅ [NEXUS] Consentimiento detectado y guardado');
  }

  // ✅ CAPTURA DE ARQUETIPO (viñetas A-F + texto completo)

  // PRIORIDAD 1: Detección por letra sola (usuario escribe solo "A", "B", etc.)
  const trimmedMessage = message.trim().toLowerCase();
  const singleLetterRegex = /^[a-f]$/i;

  if (singleLetterRegex.test(trimmedMessage)) {
    const letterMap: Record<string, string> = {
      'a': 'profesional_vision',
      'b': 'emprendedor_dueno_negocio',
      'c': 'independiente_freelancer',
      'd': 'lider_hogar',
      'e': 'lider_comunidad',
      'f': 'joven_ambicion'
    };
    data.archetype = letterMap[trimmedMessage];
    console.log('✅ [NEXUS] Arquetipo capturado por letra:', trimmedMessage.toUpperCase(), '→', data.archetype);
  }

  // PRIORIDAD 2: Detección por viñeta (usuario escribe "A)", "B)", etc.)
  if (!data.archetype) {
    const bulletMap: Record<string, string> = {
      'a)': 'profesional_vision',
      'b)': 'emprendedor_dueno_negocio',
      'c)': 'independiente_freelancer',
      'd)': 'lider_hogar',
      'e)': 'lider_comunidad',
      'f)': 'joven_ambicion'
    };

    for (const [bullet, value] of Object.entries(bulletMap)) {
      if (messageLower.includes(bullet)) {
        data.archetype = value;
        console.log('✅ [NEXUS] Arquetipo capturado por viñeta:', bullet.toUpperCase(), '→', value);
        break;
      }
    }
  }

  // PRIORIDAD 3: Detección por texto completo (usuario copia el perfil completo)
  if (!data.archetype) {
    const textMap: Record<string, string> = {
      'profesional con visión': 'profesional_vision',
      'emprendedor y dueño de negocio': 'emprendedor_dueno_negocio',
      'independiente y freelancer': 'independiente_freelancer',
      'líder del hogar': 'lider_hogar',
      'líder de la comunidad': 'lider_comunidad',
      'joven con ambición': 'joven_ambicion'
    };

    for (const [label, value] of Object.entries(textMap)) {
      if (messageLower.includes(label)) {
        data.archetype = value;
        console.log('✅ [NEXUS] Arquetipo capturado por texto:', label, '→', value);
        break;
      }
    }
  }

  // ✅ CAPTURA DE ARQUETIPO POR ICONO VECTORIAL (branding CreaTuActivo)
  if (!data.archetype) {
    const iconArchetypeMap: Record<string, string> = {
      '💼': 'profesional_vision',
      '📱': 'emprendedor_dueno_negocio',  // Actualizado: 🎯 → 📱
      '💡': 'independiente_freelancer',
      '🏠': 'lider_hogar',
      '👥': 'lider_comunidad',
      '🎓': 'joven_ambicion'  // Actualizado: 📈 → 🎓
    };

    for (const [icon, value] of Object.entries(iconArchetypeMap)) {
      if (message.includes(icon)) {
        data.archetype = value;
        console.log('✅ [NEXUS] Arquetipo capturado por icono:', icon, '→', value);
        break;
      }
    }
  }

  // ✅ CAPTURA DE PAQUETE (Multi-estrategia: directa + semántica + contexto)
  const packageMap: Record<string, string> = {
    // Abreviaciones ESP (nomenclatura actual)
    'esp-1': 'ESP-1',
    'esp1': 'ESP-1',
    'esp 1': 'ESP-1',
    'esp-2': 'ESP-2',
    'esp2': 'ESP-2',
    'esp 2': 'ESP-2',
    'esp-3': 'ESP-3',
    'esp3': 'ESP-3',
    'esp 3': 'ESP-3',

    // Nombres completos ESP (con prefijo — evita falsos positivos)
    'esp-1 inicial': 'ESP-1',
    'esp-2 empresarial': 'ESP-2',
    'esp-3 visionario': 'ESP-3',
    'el inicial': 'ESP-1',
    'el empresarial': 'ESP-2',
    'el visionario': 'ESP-3',
    'paquete inicial': 'ESP-1',
    'paquete empresarial': 'ESP-2',
    'paquete visionario': 'ESP-3',
    'nivel inicial': 'ESP-1',
    'nivel empresarial': 'ESP-2',
    'nivel visionario': 'ESP-3',

    // Precios actuales (USD)
    '$200': 'ESP-1',
    '200 usd': 'ESP-1',
    'usd 200': 'ESP-1',
    '$500': 'ESP-2',
    '500 usd': 'ESP-2',
    'usd 500': 'ESP-2',
    '$1,000': 'ESP-3',
    '$1000': 'ESP-3',
    '1000 usd': 'ESP-3',
    'usd 1.000': 'ESP-3',
    'usd 1000': 'ESP-3',
    'mil dólares': 'ESP-3',
    'el de mil': 'ESP-3',
    'los mil': 'ESP-3',

    // Precios COP actuales
    '900.000': 'ESP-1',
    '900000': 'ESP-1',
    '2.250.000': 'ESP-2',
    '2250000': 'ESP-2',
    '4.500.000': 'ESP-3',
    '4500000': 'ESP-3',

    // Lenguaje natural — tamaño relativo
    'el más grande': 'ESP-3',
    'el grande': 'ESP-3',
    'el mayor': 'ESP-3',
    'el más completo': 'ESP-3',
    'el más caro': 'ESP-3',
    'el premium': 'ESP-3',
    'el top': 'ESP-3',
    'el mejor': 'ESP-3',
    'el máximo': 'ESP-3',
    'nivel máximo': 'ESP-3',
    'nivel directivo': 'ESP-3',
    'el de mayor rentabilidad': 'ESP-3',
    'el de 17%': 'ESP-3',

    'el pequeño': 'ESP-1',
    'el más pequeño': 'ESP-1',
    'el chico': 'ESP-1',
    'el básico': 'ESP-1',
    'el económico': 'ESP-1',
    'el barato': 'ESP-1',
    'el más barato': 'ESP-1',
    'el de entrada': 'ESP-1',
    'el de 15%': 'ESP-1',

    'el de la mitad': 'ESP-2',
    'el del medio': 'ESP-2',
    'el mediano': 'ESP-2',
    'el intermedio': 'ESP-2',
    'el estándar': 'ESP-2',
    'el normal': 'ESP-2',
    'nivel ejecutivo': 'ESP-2',
    'el de 16%': 'ESP-2',

    // Cantidad de productos
    'el de 7 productos': 'ESP-1',
    'el de siete productos': 'ESP-1',
    'con 7 productos': 'ESP-1',
    'el de 18 productos': 'ESP-2',
    'el de 35 productos': 'ESP-3',
    'el de treinta y cinco': 'ESP-3',
    'el que tiene más productos': 'ESP-3',
    'el que trae más': 'ESP-3',

    // Legado (nombres anteriores — mantener compatibilidad)
    'constructor inicial': 'ESP-1',
    'constructor estratégico': 'ESP-2',
    'constructor visionario': 'ESP-3',
    'el estratégico': 'ESP-2',
    'el estrategico': 'ESP-2',
    'nivel estratégico': 'ESP-2',

    // 🆕 FIX E (19 May 2026): Niveles numéricos genéricos.
    // Caso detectado en QA: usuario escribió "en nivel 3" tras ver la tabla ESP
    // y el sistema no capturó el paquete → FSM permaneció en Estado 2 → modelo
    // improvisó un flujo KYC inventado (cédula, nóminas, referencias).
    // Estos labels son seguros porque el Fix B (guard de pregunta informativa)
    // ya filtra menciones en queries del tipo "qué es el nivel 3" o "explícame el 3".
    'nivel 1': 'ESP-1',
    'nivel 2': 'ESP-2',
    'nivel 3': 'ESP-3',
    'en nivel 1': 'ESP-1',
    'en nivel 2': 'ESP-2',
    'en nivel 3': 'ESP-3',
    'el nivel 1': 'ESP-1',
    'el nivel 2': 'ESP-2',
    'el nivel 3': 'ESP-3',

    // Referencias por orden ("el primero", "el segundo", "el tercero")
    'primer nivel': 'ESP-1',
    'segundo nivel': 'ESP-2',
    'tercer nivel': 'ESP-3',
    'el primero': 'ESP-1',
    'el segundo': 'ESP-2',
    'el tercero': 'ESP-3',
    'la primera': 'ESP-1',
    'la segunda': 'ESP-2',
    'la tercera': 'ESP-3',

    // Referencias por "opción" / "ruta" / "alternativa"
    'opción 1': 'ESP-1',
    'opción 2': 'ESP-2',
    'opción 3': 'ESP-3',
    'opcion 1': 'ESP-1',
    'opcion 2': 'ESP-2',
    'opcion 3': 'ESP-3',
    'la opción 1': 'ESP-1',
    'la opción 2': 'ESP-2',
    'la opción 3': 'ESP-3',
    'ruta 1': 'ESP-1',
    'ruta 2': 'ESP-2',
    'ruta 3': 'ESP-3',

    // 🆕 FIX G (22 May 2026): sinónimos descriptivos sueltos.
    // Antes solo capturaba "el visionario" / "paquete visionario" / "nivel visionario";
    // ahora también "visionario" / "empresarial" / "inicial" solos (cuando el usuario
    // los menciona como respuesta a la tabla ESP). El guard de pregunta informativa
    // (Fix B) sigue filtrando casos como "¿qué es el visionario?".
    'visionario': 'ESP-3',
    'empresarial': 'ESP-2',
    // NOTA: 'inicial' suelto NO se incluye porque tiene falsos positivos altos
    // (ej. "estoy en fase inicial de exploración", "mi diagnóstico inicial"). Para
    // ESP-1 se requiere prefijo: "esp-1" / "el inicial" / "nivel inicial" (ya en mapa).
  };

  // 🆕 FIX B (19 May 2026): guard de intención antes de capturar paquete.
  // Razón: queries como "cuál es el contenido del paquete ESP-2", "explícame el ESP-3",
  // "diferencia entre ESP-1 y ESP-2" son INFORMATIVAS. El sistema asumía
  // "mencionar = elegir" y guardaba data.package = "ESP-2", lo cual activaba
  // Estado 3 del FSM (solicitud de nombre) en el siguiente turno, tratando al
  // prospecto como si hubiera decidido comprar. Bug silencioso multi-sesión
  // (el package quedaba persistido en BD entre visitas).
  //
  // Patrones que indican INTENCIÓN INFORMATIVA (no selección):
  //   - "qué es / qué contiene / qué incluye / qué trae / qué tiene"
  //   - "cómo es / cómo funciona"
  //   - "cuánto cuesta / cuánto vale / cuánto sale"
  //   - "cuál es el contenido / precio / nivel / paquete"
  //   - "háblame de / explícame / cuéntame / me puedes decir"
  //   - "diferencia entre / comparar / versus / vs"
  //   - "para entender / para saber / me gustaría saber / quisiera saber"
  const esPreguntaInformativa = /qu[eé] (es|contiene|incluye|trae|tiene|hay en)|c[oó]mo (es|funciona)|cu[aá]nto (cuesta|vale|sale|es)|cu[aá]l es el (contenido|precio|nivel|paquete)|h[aá]blame|expl[ií]came|cu[eé]ntame|me (puedes|podr[ií]as) (decir|explicar|contar|aclarar)|diferencia entre|comparar|versus|\svs\s|para (entender|saber)|me gustar[ií]a saber|quisiera saber|antes de decidir|si.*decido|si.*elijo|supongamos/i.test(messageLower);

  // ⚠️ "paquetes empresariales" EN PLURAL no es el ESP-2 Empresarial: es el
  // nombre genérico de lo que paga el Bono GEN5 —"por cada paquete empresarial
  // que se compra en su canal"—, y aparece en la pregunta más común sobre esa
  // vía. Capturarlo como selección tenía dos efectos encadenados y difíciles de
  // ver: le fijaba ESP-2 a alguien que no eligió nada, y encendía la Marcha 2,
  // cuyo micro-prompt ordena responder "con el contenido del paquete usando el
  // contexto del arsenal" — justo contra el ejemplo que el pin acababa de
  // dictar. Por eso "cómo son los ingresos por paquetes empresariales" recibía
  // el ejemplo del GEN5 unas veces y una explicación del ESP-2 otras: no era el
  // modelo dudando, eran dos instrucciones opuestas en el mismo turno
  // (prueba de 40, 19 ago 2026). El singular sí selecciona: "quiero el paquete
  // empresarial" es una elección.
  const _empresarialGenerico = /paquetes\s+empresariales/i.test(messageLower);

  // El reporte del simulador («Acabo de usar el simulador de renta: tarifa ESP-3
  // Visionario…») lo redacta el webhook a partir del Flow: la persona eligió una
  // tarifa para VER una cifra, no un paquete para comprarlo. Liliana (1 sep 2026)
  // quedó con «paquete ESP-3» y momento caliente en el Radar del socio por eso.
  // Misma función que usa la captura del webhook: ver esReporteDelSimulador.
  const _reporteSimulador = esReporteDelSimulador(messageLower);

  if (_reporteSimulador) {
    console.log('🚫 [NEXUS] Paquete en el reporte del simulador — es la tarifa elegida para ver una cifra, NO una selección');
  } else if (esPreguntaInformativa) {
    console.log('🚫 [NEXUS] Mención de paquete en pregunta informativa — NO capturar como selección');
  } else if (_empresarialGenerico) {
    console.log('🚫 [NEXUS] "paquetes empresariales" (plural) es el genérico del GEN5 — NO es selección de ESP-2');
  } else {
    for (const [label, value] of Object.entries(packageMap)) {
      if (mencionaPaqueteComoEleccion(messageLower, label)) {
        data.package = value;
        console.log('✅ [NEXUS] Paquete capturado:', value, 'desde label:', label);
        break;
      }
    }
  }

  // CAPTURA DE OCUPACIÓN (fallback para captura libre)
  if (!data.archetype) {
    const occupationPatterns = [
      /(?:soy|trabajo como|me dedico a|trabajo en|estudio)\s+(.+?)(?:\.|,|$)/i,
      /(?:profesión|ocupación):\s*(.+?)(?:\.|,|$)/i,
      /(?:estudiante de|estudiante|estoy estudiando)\s+(.+?)(?:\.|,|$)/i  // Nuevo: casos de estudiantes
    ];

    for (const pattern of occupationPatterns) {
      const match = message.match(pattern);
      if (match) {
        data.occupation = match[1].trim();
        console.log('✅ [NEXUS] Ocupación capturada:', data.occupation, 'del mensaje:', message.substring(0, 50));
        break;
      }
    }
  }

  // ========================================
  // CÁLCULO DE NIVEL DE INTERÉS — SCORING v3.0
  // Base científica: Gong.io 2025, Frontiers in AI 2025, Emerald JSM 2025,
  //                  MLM Motivational Study (SCIRP 2025), Rogers Diffusion
  // Escala: 0–100 | Fórmula: Fit(30%) + Comportamiento(40%) + Lingüística(30%)
  // Umbrales: Frío 0–49 | Tibio 50–74 | Caliente 75–89 | SQL 90–100
  // ========================================

  // PASO 1: Score previo (acumulativo — no se resetea entre mensajes)
  let previousScore = 0; // Arrancar desde 0, sin base artificial
  let messageCount = 0;

  if (fingerprint && existingData) {
    previousScore = existingData.interest_level || 0;
    messageCount = (existingData.message_count || 0) + 1;
    console.log('📊 [SCORING v3.0] Score previo:', previousScore, '| Mensaje #' + messageCount);
  } else {
    console.log('📊 [SCORING v3.0] Nuevo prospecto — score base: 0');
  }

  // PASO 2: Señales de FIT — datos personales compartidos (acto de compromiso)
  let fitSignals = 0;
  if (data.name) fitSignals += 5;
  if (data.phone) fitSignals += 7;
  if (data.email) fitSignals += 6;
  if (data.occupation) fitSignals += 3;

  // PASO 3: Señales avanzadas v3.0 (Fit + Comportamiento + Lingüística)
  const advancedSignals = detectAdvancedSignals(message, messageCount);

  // PASO 4: Bonus por engagement sostenido
  // Frontiers in AI 2025: conversaciones largas con alta intención predicen conversión
  let engagementBonus = 0;
  if (messageCount >= 5) engagementBonus += 3;
  if (messageCount >= 8) engagementBonus += 3; // Total +6

  // PASO 5: Señales NEGATIVAS — penalizaciones científicamente validadas
  let negativeSignals = 0;

  // Rechazo explícito (-20) — descalificación inmediata
  if (messageLower.includes('no me interesa') || messageLower.includes('no gracias')) {
    negativeSignals -= 20;
    console.log('🚫 [SCORING v3.0] NEG — Rechazo explícito (-20)');
  }

  // Sin urgencia / evasión temporal (-10)
  // HubSpot Sales 2025: falta de urgencia = principal asesino de tratos
  const noUrgencyPatterns = [
    'tal vez', 'quizás', 'quizas', 'no es urgente',
    'después veo', 'despues veo', 'luego te escribo',
    'más tarde', 'mas tarde', 'otro día', 'otro dia',
    'no es importante ahora', 'lo pienso', 'déjame pensarlo', 'dejame pensarlo'
  ];
  // «Solo estoy revisando» también: Eduardo Castellanos (29 sep 2026) lo dijo
  // después de dos ofertas de cierre y su ficha subió a 100/100 — el Radar lo
  // mostraba listo para comprar a quien acababa de decir que solo miraba.
  const _reSoloMirando = /\bs[oó]lo\W{0,3}(estoy\s+|estaba\s+|quer[ií]a\s+)?(revisando|mirando|viendo|curioseando|conociendo|averiguando|inform[aá]ndome|averiguar|curiosear|mirar)\b|\bpor\s+curiosidad\b/i;
  if (noUrgencyPatterns.some(k => messageLower.includes(k)) || _reSoloMirando.test(message)) {
    negativeSignals -= 10;
    console.log('⏸️ [SCORING v3.0] NEG — Sin urgencia (-10)');
  }

  // Necesita aprobación de tercero sin señal positiva de multi-threading (-8)
  // Vendux 2025: bloqueador del proceso de decisión si no se gestiona
  const approvalNeededPatterns = [
    /tengo que (preguntarle|consultarle|hablar con) (mi|el|la)/i,
    /primero (le pregunto|consulto|hablo con)/i,
    /mi (pareja|esposa|esposo|jefe|socio) (tiene que|debe|necesita) (ver|saber|decidir)/i
  ];
  if (approvalNeededPatterns.some(p => p.test(message))) {
    negativeSignals -= 8;
    console.log('🔒 [SCORING v3.0] NEG — Necesita aprobación (-8)');
  }

  // Evasión de presupuesto (-8)
  // Peasy AI 2025: ausencia de necesidad real = probabilidad de conversión nula
  const budgetEvasionPatterns = [
    /estamos explorando/i, /estoy viendo opciones/i,
    /no tengo (presupuesto|dinero|capital) (ahora|por ahora|todavía)/i,
    /ahorita no (puedo|tengo)/i
  ];
  if (budgetEvasionPatterns.some(p => p.test(message))) {
    negativeSignals -= 8;
    console.log('💸 [SCORING v3.0] NEG — Evasión de presupuesto (-8)');
  }

  // Sobre-acuerdo sin preguntas (-10)
  // Vendux 2025: "sí" a todo sin objeción = fuga educada, no conversión real
  const msgWords = message.trim().split(/\s+/).length;
  const isOverAgreement = msgWords <= 3 && messageCount >= 3 &&
    (messageLower.includes('sí') || messageLower.includes('si') ||
     messageLower.includes('claro') || messageLower.includes('ok') ||
     messageLower.includes('entiendo') || messageLower.includes('entendido'));
  if (isOverAgreement) {
    negativeSignals -= 10;
    console.log('⚠️ [SCORING v3.0] NEG — Sobre-acuerdo sin preguntas (-10)');
  }

  // PASO 6: Delta total y score acumulativo (escala 0–100)
  const deltaScore = fitSignals + advancedSignals + engagementBonus + negativeSignals;
  const totalScore = Math.min(100, Math.max(0, previousScore + deltaScore));

  // ⚠️ AL SOCIO NO SE LE TOMA LA TEMPERATURA (11 sep 2026). Un distribuidor no
  // es una venta pendiente: no tiene «momento óptimo» ni nivel de interés, y el
  // Dashboard lee esos dos campos para decidir a quién perseguir. La conversión
  // del 10 sep los retira, pero se reponían en el turno siguiente porque este
  // scoring puntúa a todo el que escribe: Patricia volvió a quedar «tibia» a los
  // dos mensajes de haber sido convertida. Se lee de la ficha, no del
  // pageContext, para que valga por cualquier camino que entre.
  if (existingData?.es_socio) {
    console.log('🤝 [SCORING] Es socio — no se le toma temperatura de prospecto');
  } else {
    data.interest_level = Math.round(totalScore);

    // PASO 7: Temperatura — umbrales validados por literatura científica
    // sales-mind.ai 2025, InsideSales.com, Velocify
    data.momento_optimo =
      data.interest_level >= 90 ? 'listo' :
      data.interest_level >= 75 ? 'caliente' :
      data.interest_level >= 50 ? 'tibio' : 'frio';
  }
  const temperatura = data.momento_optimo ?? '(socio)';

  // PASO 8: Logging detallado
  console.log('📊 ═══════════════════════════════════════════════');
  console.log('📊 [SCORING v3.0] Mensaje #' + messageCount);
  console.log('  ├─ 📥 Score previo: ' + previousScore);
  console.log('  ├─ 👤 Señales fit: +' + fitSignals);
  console.log('  ├─ 🌟 Señales avanzadas: +' + advancedSignals.toFixed(1));
  console.log('  ├─ 💬 Bonus engagement: +' + engagementBonus);
  console.log('  ├─ 🚫 Señales negativas: ' + negativeSignals);
  console.log('  ├─ 📈 Delta total: ' + deltaScore.toFixed(1));
  console.log('  └─ 🎯 SCORE FINAL: ' + data.interest_level + '/100 → ' + temperatura.toUpperCase());
  console.log('📊 ═══════════════════════════════════════════════');

  // DETECCIÓN DE OBJECIONES (SEMÁNTICA)
  // ⚠️ Por la FRASE que expresa la objeción, no por una palabra suelta (29 sep
  // 2026). «real» marcaba «confianza» a quien preguntó por el Gano C'Real y a
  // Yesid Triana por «una óptica real»; «no puedo pagarlo» contaba como falta de
  // TIEMPO; y el presupuesto que no alcanza —su objeción de verdad— no se veía.
  // La de precio usa el mismo detector que baja el candado ante esa objeción.
  // Vigilado por `npx tsx scripts/prueba-objecion-presupuesto.mts`.
  const objeciones: string[] = [];
  const _reObjecionPrecio = /(?<![a-záéíóúñ])caros?(?![a-záéíóúñ])|mucho dinero|no tengo dinero/i;
  const _reObjecionTiempo = /tiempo|ocupad[oa]|no puedo(?!\s+(pagar|costear|invertir|comprar))/i;
  const _reObjecionConfianza = /estafa|confianza|(?<![a-záéíóúñ])(es|ser[aá]|sea|son)\s+(esto\s+|eso\s+)?real(es)?(?![a-záéíóúñ])/i;

  if (_reObjecionPrecio.test(messageLower) || RE_OBJECION_PRESUPUESTO.test(messageLower)) {
    objeciones.push('precio');
  }

  if (_reObjecionTiempo.test(messageLower)) {
    objeciones.push('tiempo');
  }

  if (messageLower.includes('mlm') || messageLower.includes('pirámide') ||
      messageLower.includes('multinivel')) {
    objeciones.push('mlm');
  }

  if (_reObjecionConfianza.test(messageLower)) {
    objeciones.push('confianza');
  }

  if (objeciones.length > 0) {
    data.objections = objeciones;
    console.log('Objeciones detectadas:', objeciones);
  }

  // Las señales de bajo interés ya están integradas en PASO 5 (negativeSignals) del Scoring v3.0

  // DETECCIÓN DE ARQUETIPO (ESCALABLE)
  if (messageLower.includes('empresa') || messageLower.includes('negocio')) {
    data.archetype = 'emprendedor_dueno_negocio';
  } else if (messageLower.includes('trabajo') || messageLower.includes('empleado')) {
    data.archetype = 'profesional_vision';
  } else if (messageLower.includes('familia') || messageLower.includes('hijos')) {
    data.archetype = 'lider_hogar';
  } else if (messageLower.includes('estudiante') || messageLower.includes('universidad')) {
    data.archetype = 'joven_ambicion';
  }

  if (data.archetype) {
    console.log('Arquetipo detectado:', data.archetype);
  }

  // DETERMINAR MOMENTO ÓPTIMO
  // ⚠️ Al socio no se le toma temperatura (ver el PASO 7): este bloque corre
  // DESPUÉS y pisaba lo que aquel decidía, así que sin este guard la ficha del
  // distribuidor volvía a ensuciarse igual.
  // ⚠️ Y sus umbrales son de la escala vieja 0–10 aplicados a un
  // `interest_level` que hoy es 0–100 — un prospecto con 10 sobre 100 sale
  // «caliente». Es un defecto anterior a este cambio y se deja como está: el
  // Dashboard lee estos valores y corregirlos mueve su pipeline. Anotado, no
  // tocado (11 sep 2026).
  if (!existingData?.es_socio) {
    const _nivel = data.interest_level ?? 0;
    const _calculada = _nivel >= 7 ? 'caliente' : _nivel >= 4 ? 'tibio' : 'frio';
    // La temperatura por AVANCE que marca el webhook de WhatsApp (estrategia,
    // simulador, GEN5 — 21 sep 2026) no se pisa con la puntuación de un turno
    // suelto: un «¿qué debo hacer yo?» con interés 0 devolvía a «frío» a quien
    // acababa de usar el simulador. Solo aplica si existe esa marca.
    const _rango: Record<string, number> = { frio: 0, tibio: 1, caliente: 2, listo: 3 };
    const _porAvance = String(existingData?.temperatura_por_avance ?? '');
    data.momento_optimo = (_rango[_porAvance] ?? -1) > (_rango[_calculada] ?? 0) ? _porAvance : _calculada;
  }

  // ⚠️ Al socio tampoco se le anotan paquete, arquetipo, objeciones ni ocupación
  // (13 sep 2026). La guarda de arriba cuidaba la temperatura y nada más: Miguel
  // Barahona, socio, terminó la noche del 12 sep con «paquete ESP-3» y arquetipo
  // «emprendedor» en su ficha, o sea con la silueta de una venta pendiente.
  if (existingData?.es_socio) {
    for (const k of ['package', 'archetype', 'objections', 'occupation']) delete (data as Record<string, unknown>)[k];
  }

  // GUARDAR EN SUPABASE SI HAY DATOS
  if (Object.keys(data).length > 0 && fingerprint) {
    try {
      // ✅ PROTECCIÓN: Remover valores NULL antes de guardar
      const cleanedData = removeNullValues(data);

      console.log('🔵 [NEXUS] Guardando en BD:', {
        fingerprint: fingerprint.substring(0, 20) + '...',
        data: cleanedData,
        constructor_uuid: constructorUUID || 'Sistema (fallback)'
      });

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const { data: rpcResult, error: rpcError } = await (getSupabaseClient().rpc as any)('update_prospect_data', {
        p_fingerprint_id: fingerprint,
        p_data: cleanedData,  // ✅ Usar datos limpios sin NULL
        p_constructor_id: constructorUUID || undefined  // ✅ Pasar UUID o undefined (usa Sistema como fallback)
      });

      if (rpcError) {
        console.error('❌ [NEXUS] Error RPC update_prospect_data:', rpcError);
        throw rpcError;
      }

      console.log('✅ [NEXUS] Datos guardados exitosamente:', rpcResult);
    } catch (error) {
      console.error('❌ [NEXUS] Error guardando datos del prospecto:', error);
      // No propagar el error para no romper la conversación
    }
  } else {
    console.warn('⚠️ [NEXUS] No se guardaron datos:', {
      tieneFingerprint: !!fingerprint,
      fingerprintValue: fingerprint || 'undefined',
      cantidadDatos: Object.keys(data).length,
      datosCapturados: data,
      motivo: !fingerprint ? 'Sin fingerprint' : 'Sin datos capturados'
    });
  }

  return data;
}

// ============================================================================
// EXTRACCIÓN DE NOMBRE PARA HANDOFF (Estado 3a → Estado 4)
// Más permisiva que captureProspectData: el contexto es explícito (bot preguntó el nombre)
// ============================================================================
function extractNameFromHandoffReply(message: string): string | null {
  const cleanMsg = message.trim();

  // Rechazar si el usuario declina dar su nombre
  const declines = /no\s+(quiero|tengo|doy|d[eé]|quiero\s+dar)|prefiero\s+no|an[oó]nimo|sin\s+nombre|no\s+importa|da\s+igual|como\s+quieras|no\s+es\s+necesario|s[aá]ltalo|omite/i;
  if (declines.test(cleanMsg)) return null;

  // Blacklist de ocupaciones/comandos que no son nombres de persona
  const occupationBlacklist = /^(empleo|empleado|empleada|trabajo|trabajador|trabajadora|comerciante|empresario|empresaria|ingeniero|ingeniera|m[eé]dico|m[eé]dica|doctor|doctora|abogado|abogada|profesor|profesora|docente|freelance|freelancer|independiente|estudiante|pensionado|pensionada|jubilado|jubilada|gerente|director|directora|consultor|consultora|vendedor|vendedora|contador|contadora|administrador|administradora|jefe|l[ií]der|lider|CEO|CFO|CTO|hola|gracias|si|s[ií]|no|ok|bien|claro|perfecto|excelente|acepto|dame|quiero|necesito|mu[eé]strame|h[aá]blame|cu[eé]ntame|expl[ií]came|vamos|adelante)$/i;

  // Patrones para extraer el nombre
  const namePatterns = [
    /(?:me llamo|mi nombre es|soy)\s+([A-ZÀ-ÿ][a-zà-ÿ]+(?:\s+[A-ZÀ-ÿ][a-zà-ÿ]+)*)/i,
    /^([A-ZÀ-ÿ][a-zà-ÿ]+(?:\s+[A-ZÀ-ÿ][a-zà-ÿ]+)*)[,.]?\s*$/,  // Solo el nombre (con puntuación opcional al final)
  ];

  for (const pattern of namePatterns) {
    const match = cleanMsg.match(pattern);
    if (match) {
      const candidate = match[1].trim();
      if (candidate.length >= 2 && !occupationBlacklist.test(candidate)) {
        return candidate;
      }
    }
  }
  return null;
}

/**
 * Extrae número de WhatsApp del mensaje del usuario (Ola 4 — 25 May 2026).
 *
 * Patrones aceptados:
 *   - "+57 300 123 4567"  → +573001234567
 *   - "+573001234567"     → +573001234567
 *   - "3001234567"        → +573001234567 (asume Colombia por longitud 10 + prefijo 3)
 *   - "(57) 300 1234567"  → +573001234567
 *   - "300-123-4567"      → +573001234567
 *   - "+1 555 123 4567"   → +15551234567 (internacional)
 *
 * Retorna `null` si NO encuentra un patrón válido — mensajes como "luego te lo doy",
 * "no tengo a la mano" se rechazan correctamente.
 */
function extractWhatsAppFromMessage(message: string): string | null {
  if (!message) return null;

  // Limpiar: quitar espacios, guiones, puntos, paréntesis (conservar dígitos y +)
  const cleaned = message.replace(/[\s\-.()]/g, '');

  // Buscar secuencia de 10-15 dígitos (con opcional + al inicio)
  const match = cleaned.match(/\+?\d{10,15}/);
  if (!match) return null;

  const raw = match[0];
  const digits = raw.replace(/^\+/, '');

  // Validación adicional: si el mensaje tiene MUY pocos dígitos en total, rechazar
  // (evita falsos positivos en mensajes largos con códigos sueltos como "ESP-3")
  const totalDigitsInMessage = (message.match(/\d/g) || []).length;
  if (totalDigitsInMessage < 10) return null;

  // Normalizar a formato internacional con prefijo +
  if (digits.length === 10 && digits.startsWith('3')) {
    // Colombia móvil sin código país
    return '+57' + digits;
  }
  if (digits.length === 12 && digits.startsWith('57')) {
    return '+' + digits;
  }
  if (digits.length >= 10) {
    return '+' + digits;
  }

  return null;
}

// ============================================================================
// BÚSQUEDA VECTORIAL CON VOYAGE AI (90% precisión)
// ============================================================================
// Cache de documentos con embeddings para evitar queries repetidas
let vectorDocsCache: { data: DocumentWithEmbedding[] | null; timestamp: number } = {
  data: null,
  timestamp: 0
};
const VECTOR_DOCS_CACHE_TTL = 10 * 60 * 1000; // 10 minutos

/**
 * Obtiene documentos con embeddings de Supabase (con cache)
 */
/**
 * ⚠️ MUERTA desde el 9 ago 2026 — sin llamadores.
 *
 * Cargaba los documentos PADRE para `clasificarDocumentoVectorial()`, que ahora
 * clasifica sobre fragmentos (ver el comentario largo en esa función). Se
 * conserva en vez de borrarse por la misma razón que el RPC `match_documents`:
 * quien encuentre este camino más adelante necesita leer por qué se abandonó, o
 * lo reconstruye. Tenía además `tenant_id` hardcodeado a `creatuactivo_marketing`.
 *
 * No re-enchufar sin resolver antes que el padre de `arsenal_inicial` no tiene
 * `embedding_512` — y que aunque lo tuviera, 124K de texto en 512 dimensiones no
 * discriminan.
 */
async function getDocumentsWithEmbeddings(): Promise<DocumentWithEmbedding[]> {
  // Check cache
  if (vectorDocsCache.data && (Date.now() - vectorDocsCache.timestamp) < VECTOR_DOCS_CACHE_TTL) {
    return vectorDocsCache.data;
  }

  try {
    const { data, error } = await getSupabaseAdmin()
      .from('nexus_documents')
      .select('category, title, content, embedding_512, metadata')
      .in('category', ['arsenal_inicial', 'arsenal_avanzado', 'catalogo_productos', 'arsenal_compensacion'])
      .eq('tenant_id', 'creatuactivo_marketing')  // Capa 3.2: aislamiento multi-tenant
      .not('embedding_512', 'is', null);

    if (error) {
      console.error('[VectorSearch] Error loading documents:', error);
      return [];
    }

    const rawDocs = data as Array<{ category: string; title: string; content: string; embedding_512: string; metadata: Record<string, unknown> }> | null;
    const docs: DocumentWithEmbedding[] = (rawDocs || []).map(doc => ({
      category: doc.category,
      title: doc.title,
      content: doc.content,
      embedding: String(doc.embedding_512),
      metadata: doc.metadata
    }));

    // Update cache
    vectorDocsCache = { data: docs, timestamp: Date.now() };
    console.log(`[VectorSearch] Cached ${docs.length} documents with embeddings`);

    return docs;
  } catch (error) {
    console.error('[VectorSearch] Exception loading documents:', error);
    return [];
  }
}

// ========================================
// ⚡ FRAGMENTACIÓN DE ARSENALES v14.9
// Reduce tokens de entrada de ~60K a ~3K por request
// ========================================

// Cache para fragmentos de arsenales — POR TENANT (23 sep 2026)
const fragmentsCache = new Map<string, { data: DocumentWithEmbedding[]; timestamp: number }>();
const FRAGMENTS_CACHE_TTL = 5 * 60 * 1000; // 5 minutos

/**
 * Obtiene los fragmentos de arsenales con embeddings, del tenant que se pida.
 *
 * ⚠️ **Se filtra por tenant desde el 23 sep 2026.** La consulta no lo hacía, con
 * el argumento de que el filtro real llegaba después por prefijo de categoría.
 * Eso era cierto cuando los clones no existían; hoy la MISMA categoría vive en
 * `creatuactivo_marketing`, en `whatsapp` y en `dashboard`. Medido ese día:
 * **575 filas, 354 de ellas duplicados de un fragmento ya traído, 4,4 MB y
 * 1,6 s** para usar 177. Lo paga cada arranque en frío de una instancia Edge, y
 * las puertas directas —catálogo, paquetes, tabla de precios— pasan por aquí.
 *
 * La búsqueda vectorial principal NO usa esta función: resuelve la similitud en
 * la base con `match_fragments_512`, que sí filtra por tenant (~300 ms). Esto es
 * para las puertas directas y para el respaldo en memoria.
 */
async function getArsenalFragments(tenantId = 'creatuactivo_marketing'): Promise<DocumentWithEmbedding[]> {
  const cached = fragmentsCache.get(tenantId);
  if (cached && cached.data.length > 0 && (Date.now() - cached.timestamp) < FRAGMENTS_CACHE_TTL) {
    console.log(`⚡ [Fragments] Usando ${cached.data.length} fragmentos de ${tenantId} desde cache`);
    return cached.data;
  }

  try {
    const { data, error } = await getSupabaseAdmin()
      .from('nexus_documents')
      .select('category, title, content, embedding_512, metadata')
      .or('category.like.arsenal_%_%, category.like.catalogo_productos_%')  // Match arsenal_inicial_WHY_01, catalogo_productos_BEB_01, etc.
      .eq('tenant_id', tenantId)
      .not('embedding_512', 'is', null);

    if (error) {
      console.error('[Fragments] Error loading fragments:', error);
      return [];
    }

    const rawDocs = data as Array<{
      category: string;
      title: string;
      content: string;
      embedding_512: string;
      metadata: Record<string, unknown>;
    }> | null;

    // Filtrar solo fragmentos (tienen metadata.is_fragment = true)
    const fragments: DocumentWithEmbedding[] = (rawDocs || [])
      .filter(doc => {
        const meta = doc.metadata as { is_fragment?: boolean };
        return meta?.is_fragment === true;
      })
      .map(doc => ({
        category: doc.category,
        title: doc.title,
        content: doc.content,
        embedding: String(doc.embedding_512),
        metadata: doc.metadata
      }));

    // Update cache
    fragmentsCache.set(tenantId, { data: fragments, timestamp: Date.now() });
    console.log(`⚡ [Fragments] Cacheados ${fragments.length} fragmentos de ${tenantId}`);

    return fragments;
  } catch (error) {
    console.error('[Fragments] Exception loading fragments:', error);
    return [];
  }
}

/**
 * Busca fragmentos relevantes para una consulta usando Voyage AI
 *
 * @param userMessage - Mensaje del usuario
 * @param arsenalType - Tipo de arsenal (arsenal_inicial, arsenal_avanzado, arsenal_compensacion)
 * @param maxResults - Número máximo de fragmentos (default: 5)
 * @returns Array de fragmentos relevantes con similitud
 */
async function searchArsenalFragments(
  userMessage: string,
  arsenalType: string,
  maxResults: number = 5,
  tenantId: string = 'creatuactivo_marketing'
): Promise<VectorSearchResult[]> {
  const voyageApiKey = process.env.VOYAGE_API_KEY;

  if (!voyageApiKey) {
    console.log('[Fragments] No VOYAGE_API_KEY, cannot search fragments');
    return [];
  }

  // ── El vector de la consulta se pide UNA vez ─────────────────────────────
  // Si Voyage no responde (red, 429, clave), aquí termina la búsqueda: se
  // devuelve vacío y el turno queda registrado como `voyage_caido` (3 dic 2026).
  // Antes el fallo caía a un «embedding local» por hash de palabras con umbral
  // 0,05, que entregaba hasta cinco fragmentos al azar como si fueran
  // pertinentes, registrados como fragment_vector_search: una caída de Voyage
  // era invisible y Queswa respondía con fuentes falsas. Sin fragmentos, el
  // pipeline sigue por las puertas y el prompt, igual que cuando una consulta
  // no alcanza el umbral.
  let embedding: number[];
  try {
    embedding = await generateVoyageEmbedding(userMessage, voyageApiKey, 'query');
  } catch (err) {
    console.error('🪫 [Fragments] Voyage no respondió; se sigue sin fragmentos:', err instanceof Error ? err.message : err);
    return [];
  }

  // ── CAMINO PRINCIPAL: la similitud se calcula en la base ──────────────────
  // Antes se traían TODOS los fragmentos de TODOS los tenants y se comparaba en
  // memoria: 339 fragmentos, 2,83 MB y 1,58 s en cada arranque en frío, de los
  // cuales tres cuartas partes eran vectores que se usaban una vez y se tiraban.
  // Y sin filtro de tenant, 156 categorías llegaban DUPLICADAS —la misma
  // respuesta en creatuactivo_marketing y en whatsapp— compitiendo entre sí por
  // los tres cupos del resultado. Con la función solo cruzan la red los
  // ganadores. Ver supabase/migrations/20260807_match_fragments_512.sql.
  //
  // Si la función no existe todavía (migración sin aplicar) o falla, se cae al
  // camino en memoria de abajo: la recuperación se degrada en latencia, nunca
  // en disponibilidad.
  try {
    const { data, error } = await getSupabaseAdmin().rpc('match_fragments_512', {
      query_embedding: embedding,
      filter_tenant_id: tenantId,
      category_prefix: `${arsenalType}_`,
      match_threshold: 0.30,
      match_count: maxResults,
    });

    if (!error && data) {
      const results = (data as Array<{ category: string; title: string; content: string; similarity: number; metadata: Record<string, unknown> }>)
        .map(r => ({ category: r.category, title: r.title, content: r.content, similarity: r.similarity, metadata: r.metadata }));
      if (results.length > 0) {
        console.log(`✅ [Fragments/RPC] ${results.length} fragmentos de ${arsenalType} (tenant ${tenantId}):`);
        results.forEach((r, i) => console.log(`   ${i + 1}. ${r.category} (${r.similarity.toFixed(3)})`));
      }
      return results;
    }
    console.warn(`⚠️ [Fragments/RPC] no disponible (${error?.message ?? 'sin datos'}) — cayendo a búsqueda en memoria`);
  } catch (err) {
    console.warn('⚠️ [Fragments/RPC] excepción, cayendo a búsqueda en memoria:', err);
  }

  // ── RESPALDO: búsqueda en memoria con el MISMO vector (el camino histórico) ──
  try {
    const allFragments = await getArsenalFragments(tenantId);

    // Filtrar fragmentos del arsenal específico
    const arsenalFragments = allFragments.filter(f =>
      f.category.startsWith(`${arsenalType}_`)
    );

    if (arsenalFragments.length === 0) {
      console.log(`[Fragments] No fragments found for ${arsenalType}`);
      return [];
    }

    console.log(`⚡ [Fragments] Buscando en ${arsenalFragments.length} fragmentos de ${arsenalType}...`);

    // Buscar fragmentos similares
    // Threshold 0.30: bajado de 0.40 (2026-05-19) para queries coloquiales del usuario
    // ("cómo funciona el negocio", "qué hago yo", "si inicio mis tareas") que no
    // alcanzaban 0.40 contra el copy premium del Director Académico. El falso positivo
    // anterior (catálogo vs compensación 0.31-0.38) está mitigado por:
    //   1. Routing directo de patrones específicos antes de llegar aquí (pre-filter)
    //   2. Embeddings de WHY_01/WHY_02/EAM_01 ahora se generan SIN XML tags (script
    //      actualizar-fragmentos-master), por lo que la similitud verdadera mejoró.
    // Los routing directos (paquetes, suplementos, categorías) bypassean este threshold.
    const results = searchSimilarDocuments(embedding, arsenalFragments, 0.30, maxResults);

    if (results.length > 0) {
      console.log(`✅ [Fragments] ${results.length} fragmentos relevantes encontrados:`);
      results.forEach((r, i) => console.log(`   ${i + 1}. ${r.category} (${r.similarity.toFixed(3)})`));
    }

    return results;
  } catch (error) {
    console.error('[Fragments] Error searching fragments:', error);
    return [];
  }
}

/**
 * Clasificación vectorial usando Voyage AI
 * Retorna la categoría del documento más similar o null si no hay match claro
 *
 * @param userMessage - Mensaje del usuario
 * @returns Categoría del documento o null
 */
/**
 * Arsenales padre conocidos. El orden no importa: `arsenalPadre()` resuelve por
 * prefijo MÁS LARGO, para que `arsenal_12_niveles_INV_01` no caiga en otro padre
 * que comparta prefijo.
 */
const ARSENALES_PADRE = [
  'arsenal_inicial',
  'arsenal_avanzado',
  'arsenal_compensacion',
  'arsenal_12_niveles',
  'catalogo_productos',
  'arsenal_ganocafe',
  'arsenal_marca_personal',
] as const;

/** Qué arsenales puede devolver la clasificación en cada tenant. */
const ARSENALES_POR_TENANT: Record<string, readonly string[]> = {
  creatuactivo_marketing: ['arsenal_inicial', 'arsenal_avanzado', 'arsenal_compensacion', 'arsenal_12_niveles', 'catalogo_productos'],
  whatsapp:               ['arsenal_inicial', 'arsenal_avanzado', 'arsenal_compensacion', 'arsenal_12_niveles', 'catalogo_productos'],
  ecommerce:              ['arsenal_ganocafe', 'catalogo_productos'],
  marca_personal:         ['arsenal_marca_personal'],
};

/** `arsenal_inicial_FREQ_13` → `arsenal_inicial`. Devuelve null si no es fragmento. */
function arsenalPadre(category: string): string | null {
  const candidatos = ARSENALES_PADRE.filter(p => category.startsWith(p + '_'));
  if (candidatos.length === 0) return null;
  return candidatos.reduce((a, b) => (b.length > a.length ? b : a));
}

/**
 * Clasificación vectorial — sobre FRAGMENTOS, no sobre documentos padre.
 *
 * ⚠️ POR QUÉ CAMBIÓ (9 ago 2026, tras la prueba de las 6 preguntas en el canal).
 *
 * Comparaba contra los documentos **padre** vía `getDocumentsWithEmbeddings()`, y
 * eso tenía dos defectos, uno de diseño y uno de datos:
 *
 *  • De datos: el padre de `arsenal_inicial` es el ÚNICO de los cinco sin
 *    `embedding_512` (124.017 chars contra 20K–54K del resto — el embedding
 *    probablemente nunca se generó por tamaño). Cargaba 3 documentos, no 4, así
 *    que esta función **no podía devolver `arsenal_inicial` para NINGUNA consulta**.
 *  • De diseño: un documento de 124K colapsado en 512 dimensiones es un centroide
 *    sin señal. Ni con embedding habría discriminado.
 *
 * Medido con Voyage sobre 27 consultas representativas de los cinco arsenales:
 *
 *   contra padres      →  5 aciertos ·  3 fallos · 19 null
 *   contra fragmentos  → 24 aciertos ·  1 fallo  ·  2 null   ← top-1 @0.40
 *
 * `null` es el peor desenlace, no el neutro: el pipeline salta el bloque de
 * fragmentos y el modelo responde de memoria (ver el FIX 2026-07-09 en
 * `patrones_inicial`, que chocó con esta misma pared y la parchó con regex).
 *
 * ⚠️ TOP-1, NO VOTACIÓN. Se midieron las dos: votar entre los primeros 3 o 5
 * EMPEORA (22 y 21 aciertos). El fragmento correcto gana limpio, pero sus vecinos
 * suelen ser de otro arsenal y diluyen el voto. Top-1 es además el cambio mínimo.
 *
 * ⚠️ El umbral se mantiene en **0.40**, el mismo que regía antes. Bajarlo a 0.35
 * sube a 25/1/1 en la batería, pero no se midió en amplitud y no vale la pena
 * afinar sobre 27 muestras.
 *
 * Los patrones de `clasificarDocumentoHibrido()` siguen corriendo PRIMERO y ganan;
 * esta función solo ve la cola que ellos no atrapan. Por eso el cambio no puede
 * regresionar lo que ya funciona.
 *
 * Batería reproducible: `node scripts/benchmark-clasificador.mjs`
 */
async function clasificarDocumentoVectorial(
  userMessage: string,
  tenantId = 'creatuactivo_marketing',
): Promise<string | null> {
  const voyageApiKey = process.env.VOYAGE_API_KEY;

  // Si no hay API key, skip búsqueda vectorial
  if (!voyageApiKey) {
    console.log('[VectorSearch] No VOYAGE_API_KEY, skipping vector search');
    return null;
  }

  try {
    // Mismo corpus que usa la búsqueda real, y ya cacheado en memoria: clasificar
    // y recuperar dejan de poder discrepar.
    const fragments = await getArsenalFragments(tenantId);

    if (fragments.length === 0) {
      console.log('[VectorSearch] No fragments with embeddings found');
      return null;
    }

    // Sin este filtro, una consulta de creatuactivo competiría contra los
    // fragmentos de ganocafe y de marca personal, que viven en el mismo pool
    // (getArsenalFragments no filtra por tenant a propósito).
    const permitidos = ARSENALES_POR_TENANT[tenantId] ?? ARSENALES_POR_TENANT.creatuactivo_marketing;
    const candidatos = fragments.filter(f => {
      const padre = arsenalPadre(f.category);
      return padre !== null && permitidos.includes(padre);
    });

    if (candidatos.length === 0) {
      console.log(`[VectorSearch] Sin fragmentos para el tenant ${tenantId}`);
      return null;
    }

    const results = await vectorSearch(userMessage, candidatos, voyageApiKey, {
      threshold: 0.35,
      maxResults: 1,
      debug: false
    });

    if (results.length > 0) {
      const topResult = results[0];
      const padre = arsenalPadre(topResult.category);

      console.log(`[VectorSearch] Match: ${topResult.category} → ${padre} (similarity: ${topResult.similarity.toFixed(3)})`);

      // Solo retornar si la similitud es suficientemente alta
      if (padre && topResult.similarity >= 0.4) {
        return padre;
      } else {
        console.log(`[VectorSearch] Similarity too low (${topResult.similarity.toFixed(3)} < 0.4), using pattern fallback`);
      }
    }

    return null;
  } catch (error) {
    console.error('[VectorSearch] Error:', error);
    return null;
  }
}

// FUNCIÓN ACTUALIZADA: clasificarDocumentoHibrido() con EXPANSIÓN SEMÁNTICA COMPLETA
// Para reconocer TODAS las variaciones de "¿Cómo funciona el negocio?"

function clasificarDocumentoHibrido(userMessage: string): string | null {
  const messageLower = userMessage.toLowerCase();

  // 🔧 NUEVA CLASIFICACIÓN ROBUSTA: PRODUCTOS INDIVIDUALES (CATÁLOGO) - FIX 2025-10-25: AGREGADO "VALOR"
  const patrones_productos = [
    // ⚠️ UN SÍNTOMA MÁS UN PEDIDO DE RECOMENDACIÓN ES UNA PREGUNTA DE PRODUCTO
    // (12 sep 2026). MFernanda escribió «Me siento cansada cual me recomienda» y
    // recibió el texto de los paquetes; al cerrar esa puerta, el vector la mandó
    // a `STORY_03` —el villano, con candado y dictado— o sea que a alguien que
    // preguntaba qué tomar se le entregó el diagnóstico del ciclo de trabajar y
    // pagar cuentas. Y el propio arsenal advierte que ese texto NO se abre en
    // frío. Quien cuenta cómo se siente y pide una recomendación está pidiendo
    // un producto, así que se decide aquí y no en el vector.
    /(me siento|estoy|ando|me encuentro|amanec[ií])[^.?]{0,25}(cansad|agotad|sin energ[ií]a|fatigad|decaíd|decaid|estresad|sin [aá]nimo|sin fuerzas)[\s\S]{0,60}(recomiend|recomend|aconsej|sugier|qu[eé] (tomo|tomar|me sirve|puedo tomar)|qu[eé] producto)/i,
    /(recomiend|recomend|aconsej|sugier)[^.?]{0,40}(porque|ya que|es que)?[\s\S]{0,25}(me siento|estoy|ando)[^.?]{0,20}(cansad|agotad|sin energ[ií]a|fatigad|estresad)/i,
    // El estado nombrado como sustantivo, sin «me siento» (auditoría, 28 oct
    // 2026): «¿Cuál me recomienda para el cansancio?» no abría ninguna puerta, el
    // vector no encontraba nada de cansancio en el catálogo y ganaba FREQ_30 —la
    // de los paquetes, con candado— con 0,43: «Con el que le resulte cómodo hoy».
    /(recomiend|recomend|aconsej|sugier|qu[eé] (tomo|tomar|me sirve|producto))[^?]{0,40}(cansancio|cansad|agotamiento|fatiga|sin energ[ií]a|m[aá]s energ[ií]a|el estr[eé]s|para (dormir|el sue[ñn]o|descansar))/i,

    // ===== CÁPSULAS CORDYGOLD (PROBLEMA ESPECÍFICO) =====
    /(?:dame el precio|cuánto cuesta|precio|cuesta|valor|vale|cuánto vale).*(?:cordy gold|cordygold|cordy|gano cordyceps)/i,
    /(?:dame el precio|cuánto cuesta|precio|cuesta|valor|vale|cuánto vale).*cordyceps/i,

    // ===== GANO CAFÉ VARIACIONES =====
    /(?:dame el precio|cuánto cuesta|precio|cuesta|valor|vale|cuánto vale).*(?:gano.*café|ganocafé|café.*3.*en.*1|capuchino)/i,
    /(?:dame el precio|cuánto cuesta|precio|cuesta|valor|vale|cuánto vale).*(?:café.*negro|café.*clásico|negrito)/i,
    /(?:dame el precio|cuánto cuesta|precio|cuesta|valor|vale|cuánto vale).*(?:latte.*rico|mocha.*rico|shoko.*rico)/i,

    // ===== CÁPSULAS SUPLEMENTOS =====
    /(?:dame el precio|cuánto cuesta|precio|cuesta|valor|vale|cuánto vale).*(?:cápsulas.*ganoderma|ganoderma.*lucidum)/i,
    /(?:dame el precio|cuánto cuesta|precio|cuesta|valor|vale|cuánto vale).*excellium/i,
    /(?:dame el precio|cuánto cuesta|precio|cuesta|valor|vale|cuánto vale).*(?:cápsula|suplemento)/i,

    // ===== LÍNEA LUVOCO =====
    /(?:dame el precio|cuánto cuesta|precio|cuesta|valor|vale|cuánto vale).*(?:máquina.*luvoco|luvoco)/i,
    /(?:dame el precio|cuánto cuesta|precio|cuesta|valor|vale|cuánto vale).*(?:cápsulas.*luvoco|luvoco.*cápsulas)/i,

    // ===== PRODUCTOS ESPECÍFICOS =====
    /(?:dame el precio|cuánto cuesta|precio|cuesta|valor|vale|cuánto vale).*(?:reskine|colágeno)/i,
    /(?:dame el precio|cuánto cuesta|precio|cuesta|valor|vale|cuánto vale).*(?:espirulina|c'real)/i,
    /(?:dame el precio|cuánto cuesta|precio|cuesta|valor|vale|cuánto vale).*(?:rooibos|oleaf)/i,
    /(?:dame el precio|cuánto cuesta|precio|cuesta|valor|vale|cuánto vale).*schokolade/i,

    // ===== CUIDADO PERSONAL =====
    /(?:dame el precio|cuánto cuesta|precio|cuesta|valor|vale|cuánto vale).*(?:pasta.*dientes|gano fresh)/i,
    /(?:dame el precio|cuánto cuesta|precio|cuesta|valor|vale|cuánto vale).*(?:jabón|gano\s*soap|soap\s*gano|jabón\s*gano|champú|acondicionador|exfoliante)/i,
    /(?:dame el precio|cuánto cuesta|precio|cuesta|valor|vale|cuánto vale).*(?:piel.*brillo|piel&brillo)/i,

    // ===== PATRONES GENERALES DE PRODUCTOS =====
    /(?:dame el precio|cuánto cuesta|precio|cuesta|valor|vale|cuánto vale).*producto/i,
    /(?:precio|valor).*(?:consumidor|individual)/i,
    /catálogo.*(?:precio|valor)/i,
    /lista.*(?:precios|valores).*producto/i,

    // ===== PATRONES ESPECÍFICOS POR MARCA =====
    /(?:dame el precio|cuánto cuesta|precio|cuesta|valor|vale|cuánto vale).*(?:gano excel|dxn)/i,

    // ===== FÓRMULAS NATURALES DE CONSULTA DE PRECIO =====
    // "qué precio tiene X", "cuánto es el X", "cuánto sale el X", "a cuánto está X"
    /qu[eé]\s*precio\s*(?:tiene|cuesta|vale)\s+(?:el|la|los|las)?\s*(?:gano|caf[eé]|schokolade|cordygold|luvoco|reskine|col[aá]geno|espirulina|rooibos|jab[oó]n|soap|shampoo|acondicionador|exfoliante|excellium|c[aá]psulas)/i,
    /cu[aá]nto\s+(?:es|sale|está|esta)\s+(?:el|la|los|las)?\s*(?:gano|caf[eé]|schokolade|cordygold|luvoco|reskine|col[aá]geno|espirulina|rooibos|jab[oó]n|soap|shampoo|acondicionador|exfoliante|excellium|c[aá]psulas)/i,
    /a\s*cu[aá]nto\s*(?:est[aá]n?)\s+(?:el|la|los|las)?\s*(?:gano|caf[eé]|schokolade|cordygold|luvoco|reskine|jab[oó]n|soap)/i,
  ];

  // 🎯 NUEVA CLASIFICACIÓN: LOS 12 NIVELES (arsenal_12_niveles v4.0)
  // Solo se activa con menciones EXPLÍCITAS a "12 niveles" o "kit de inicio"
  // Separado de patrones_compensacion para socios activos con estrategia específica
  const patrones_12_niveles = [
    // ===== MENCIONES EXPLÍCITAS "12 NIVELES" =====
    /12\s*niveles/i,                     // "12 niveles", "12niveles"
    // «el plan de 12 días» (prueba del Director, 1 sep 2026): quien oyó el
    // nombre en una conversación lo repite mal, y sin esta puerta la pregunta
    // caía en compensación y el modelo componía un «plan de 12 niveles de
    // rango» que no existe. El «plan de 12» solo, sin sustantivo, también.
    // Todas las formas en que se oye mal el nombre (Director, 1 sep 2026): «plan
    // de dos ciclos», «de 12 días / semanas / meses». Exigen «plan/estrategia de»
    // delante para no robarse «en 12 meses cuánto gano», que es otra pregunta.
    /(plan|estrategia|programa|sistema|eso)\s+de\s+(los\s+)?(12|doce|dos)\s*(niveles|ciclos|d[ií]as|semanas|meses|pasos|etapas|escalones)?\b/i,
    /\b(dos|doce)\s+niveles\b/i,
    // Como lo presenta el socio en su 1-a-1 (Director, 1 sep 2026): «el plan
    // estratégico que lanzamos el primero de septiembre».
    /(plan|estrategia)\s+(estrat[eé]gic[oa]|nuev[oa]|de septiembre|del?\s+(1|primero|1ro)\s+de\s+septiembre|que\s+(est[aá]n\s+)?lanz\w+)|nuev[oa]\s+(plan|estrategia)|plan\s+de\s+lanzamiento/i,
    /doce\s*niveles/i,                   // "doce niveles"
    /los\s*12\s*niveles/i,               // "los 12 niveles"
    /los\s*doce\s*niveles/i,             // "los doce niveles"
    /estrategia.*12.*niveles/i,          // "estrategia de 12 niveles"
    /reto.*12.*niveles/i,                // "reto 12 niveles"

    // ===== MENCIONES EXPLÍCITAS "KIT DE INICIO" =====
    /kit\s*de\s*inicio/i,                // "kit de inicio"
    /(opci[oó]n|algo|paquete|plan|forma)\s+(m[aá]s\s+)?(menor|peque[ñn]|econ[oó]mic|barat|b[aá]sic|sencill)|m[aá]s\s+(econ[oó]mic|barat)[oa]s?\s+que|menos\s+(de|que)\s+(el\s+)?(paquete|esp|900|novecientos)|no\s+(me\s+)?alcanza\s+para\s+el\s+paquete|empezar\s+con\s+menos/i, // 22 ago: "¿hay una opción menor al ESP-1?" → INV_00 (Kit de Inicio); antes caía en compensación y devolvía la tabla del ESP-1
    /kit\s*inicio/i,                     // "kit inicio"
    /kit\s*inicial/i,                    // "kit inicial"
    /el\s*kit/i,                         // "el kit" (en contexto)

    // ===== PRECIOS ESPECÍFICOS KIT =====
    /443[,.]?600/i,                      // "$443,600" o "443.600"
    /443\s*mil/i,                        // "443 mil"
    /cuatrocientos.*cuarenta.*tres/i,    // escrito en palabras

    // ===== CONCEPTOS DEL DECK /12-niveles (v5.0 — ampliación de disparadores) =====
    /2\s*[x×]\s*2/i,                     // "2x2", "2×2" (duplicación)
    /duplicaci[oó]n/i,                   // "duplicación"
    /103\s*millones/i,                   // "$103 millones" (proyección nivel 12)
    /simulador.*(12|nivel)/i,            // "simulador de 12 niveles"
    /(12|doce)\s*nivel.*simulador/i,     // "los 12 niveles del simulador"
  ];

  // 🔥 CLASIFICACIÓN: COMPENSACIÓN GENERAL (arsenal_compensacion)
  // Prioridad alta para capturar preguntas sobre inversión mínima y formas de ganar
  const patrones_compensacion = [
    // "Bola de nieve" — el propio arsenal la introduce en COMP_MODELO_01 y
    // COMP_BIN_01, así que la pregunta de seguimiento llega segura. El vector la
    // resolvía bien sobre la consulta cruda, pero en el canal el CQR reescribe
    // antes de clasificar y la mandó a arsenal_inicial, donde ningún fragmento la
    // explica: el modelo compuso el crecimiento contando personas, que es la
    // silueta que el prospecto reconoce como pirámide. Un concepto que nosotros
    // nombramos tiene que tener su puerta puesta a mano (10 ago 2026).
    /bola de nieve/i,
    // ===== RESTOS DEL RETO DE LOS 12 DÍAS =====
    // «reto» ya no se atrapa aquí (14 sep 2026): la palabra hoy nombra el reto de
    // los 90 días de Luis, y la atiende su puerta (src/lib/puerta-reto.ts).
    /12.*días/i,                       // "12 días"
    /doce.*días/i,                     // "doce días"
    /campaña.*diciembre/i,             // "campaña de diciembre"
    /construir.*diciembre/i,           // "construir en diciembre"

    // ===== INVERSIÓN MÍNIMA / KIT DE INICIO =====
    /inversión.*mínima/i,              // "inversión mínima"
    /inversion.*minima/i,              // sin tildes
    /mínimo.*para.*empezar/i,          // "mínimo para empezar"
    /minimo.*para.*empezar/i,          // sin tildes
    /443/i,                            // "$443,600" o "443 mil"
    /kit.*inicio/i,                    // "kit de inicio"
    /kit.*inicial/i,                   // "kit inicial"
    /cuánto.*mínimo/i,                 // "cuánto es el mínimo"
    /menos.*puedo.*empezar/i,          // "con cuánto menos puedo empezar"
    /más.*barato/i,                    // "más barato"
    /más.*económico/i,                 // "más económico"
    /opción.*accesible/i,              // "opción accesible"
    /menor.*inversión/i,               // "menor inversión"

    // ===== COMPENSACIÓN Y FORMAS DE GANAR =====
    /cómo.*gano/i,                     // "cómo gano"
    /como.*gano/i,                     // sin tilde
    /cómo.*se.*gana/i,                 // "cómo se gana"
    /como.*se.*gana/i,                 // sin tilde
    /cómo.*gana.*uno/i,                // "cómo gana uno"
    /cómo.*ganas/i,                    // "cómo ganas"
    /gana.*en.*este.*plan/i,           // "gana en este plan"
    /ganar.*en.*este.*plan/i,          // "ganar en este plan"
    /formas.*ganar/i,                  // "formas de ganar"
    /maneras.*ganar/i,                 // "maneras de ganar"
    /cuántas.*formas.*ganar/i,         // "cuántas formas de ganar"
    /12.*formas/i,                     // "12 formas"
    /doce.*formas/i,                   // "doce formas"
    /plan.*compensación/i,             // "plan de compensación"
    /plan.*compensacion/i,             // sin tilde
    /plan.*ganancias/i,                // "plan de ganancias"

    // ===== PROYECCIONES Y GANANCIAS =====
    /proyección.*ganar/i,              // "proyección de ganancias"
    /cuánto.*puedo.*ganar/i,           // "cuánto puedo ganar"
    /cuanto.*puedo.*ganar/i,           // sin tilde
    /potencial.*ganancias/i,           // "potencial de ganancias"
    /ganar.*12.*días/i,                // "ganar en 12 días"

    // ===== DUPLICACIÓN 2x2 =====
    /2.*x.*2/i,                        // "2x2"
    /2×2/i,                            // "2×2"
    /duplicación/i,                    // "duplicación"
    /sistema.*2.*2/i,                  // "sistema 2 2"
    /red.*8.*190/i,                    // "red de 8,190"

    // ===== PREGUNTAS SOBRE OPCIONES DE INVERSIÓN =====
    /opciones.*inversión/i,            // "opciones de inversión"
    /opciones.*para.*empezar/i,        // "opciones para empezar"
    /con.*cuánto.*empiezo/i,           // "con cuánto empiezo"
    /con.*cuanto.*empiezo/i,           // sin tilde
    /cuánto.*necesito.*invertir/i,     // "cuánto necesito invertir"
    /cuanto.*necesito.*invertir/i,     // sin tilde

    // ===== 🆕 PREGUNTAS SOBRE CV/PV DE PRODUCTOS (FIX 2025-12-10) =====
    // Preguntas directas sobre CV/PV de productos individuales
    /cu[aá]ntos?\s*cv/i,               // "cuántos CV", "cuanto CV"
    /cu[aá]ntos?\s*pv/i,               // "cuántos PV", "cuanto PV"
    /cv\s*(?:tiene|de|del)/i,          // "CV tiene", "CV de", "CV del"
    /pv\s*(?:tiene|de|del)/i,          // "PV tiene", "PV de", "PV del"
    /(?:tiene|aporta|genera).*cv/i,    // "tiene CV", "aporta CV", "genera CV"
    /(?:tiene|aporta|genera).*pv/i,    // "tiene PV", "aporta PV", "genera PV"
    /puntos.*(?:tiene|de|del)/i,       // "puntos tiene", "puntos de"
    /(?:valor|volumen).*comision/i,    // "valor comisional", "volumen comisional"
    /(?:valor|volumen).*personal/i,    // "valor personal", "volumen personal"

    // Preguntas sobre cálculos de recompra con PV
    /completar.*pv/i,                  // "completar mis PV"
    /faltan.*pv/i,                     // "me faltan PV"
    /llegar.*a.*50.*pv/i,              // "llegar a 50 PV"
    /tengo.*pv.*(?:qu[eé]|c[oó]mo)/i,  // "tengo 30 PV, qué..."
    /con.*qu[eé].*productos.*complet/i,// "con qué productos completo"
    /qu[eé].*productos.*para.*pv/i,    // "qué productos para mis PV"
    /productos.*para.*recompra/i,      // "productos para recompra"
    /cu[aá]nto.*pv.*(?:necesito|falta)/i, // "cuánto PV necesito/falta"

    // Preguntas específicas sobre máquina Luvoco y puntos
    /luvoco.*(?:cv|pv|puntos)/i,       // "luvoco CV", "luvoco PV"
    /m[aá]quina.*(?:cv|pv|puntos)/i,   // "máquina CV", "máquina puntos"
    /(?:cv|pv|puntos).*luvoco/i,       // "CV luvoco", "puntos luvoco"
    /(?:cv|pv|puntos).*m[aá]quina/i,   // "CV máquina", "puntos máquina"

    // ===== FIX: TODO LO RELACIONADO CON PAQUETES =====
    // COMP_PAQ_01 (precios), COMP_PAQ_02/03/04 (contenido) — todos en arsenal_compensacion
    /precio.*paquete/i,                // "precio de los paquetes"
    /paquete.*precio/i,                // "paquete empresarial precio"
    // "empezar" salió de aquí el 9 ago 2026: mandaba "¿cuánto cuesta empezar?"
    // a compensación, que dispara el pin de cifras GEN5 — y el prospecto recibía
    // "Inversión $900.000 / Comisión Gen1 $112.500", un rendimiento pegado a un
    // precio, que es una promesa de ingreso. La respuesta correcta es FREQ_03
    // (arsenal_inicial), enrutada ahora por patrones_inicial.
    /cu[aá]nto.*cuesta.*(paquete|esp|activar|entrar)/i,
    /cu[aá]nto.*vale.*(paquete|esp)/i,

    // 🆕 FIX 2026-08-09: nomenclatura del plan. Estos términos vivían SOLO en
    // `patrones_cierre`, que enruta a `arsenal_avanzado` — pero COMP_BIN_01 y
    // COMP_PV_05 están en `arsenal_compensacion`. Se suman aquí (PRIORIDAD 3, que
    // corre antes) en vez de sacarlos de allá: el diff es menor y el efecto es el
    // mismo. Medido en `benchmark-clasificador.mjs`.
    /\bbinario\b/i,                              // "¿qué es el binario?"
    /qu[eé].*es.*\b(gcv|cv|pv)\b/i,              // "¿qué es el GCV?" / "¿qué es PV?"
    /volumen.*(personal|comisional)/i,           // "volumen comisional"
    /paquetes.*disponibles/i,
    /cu[aá]les.*(?:son.*)?(?:los\s+)?paquetes/i,
    /qu[eé].*paquetes.*(?:hay|tienen|ofrecen)/i,
    /h[aá]blame.*(?:de\s+)?(?:los\s+)?paquetes/i,
    /informaci[oó]n.*paquetes/i,
    /tipos.*(?:de\s+)?paquetes/i,
    /\besp[\s-]?[123]\b/i,             // "ESP-1", "ESP 2", "ESP3"
    /paquete\s*(?:inicial|empresarial|visionario)/i,
    // Contenido por paquete (COMP_PAQ_02/03/04)
    /qu[eé].*(?:trae|incluye|contiene|recibo|viene).*(?:paquete|esp)/i,
    /(?:paquete|esp).*(?:trae|incluye|contiene|recibo|viene)/i,
    /cu[aá]ntos.*productos.*(paquete|esp)/i,
    /qu[eé].*productos.*(paquete|esp)/i,
    /desglose.*paquete/i,
    /composici[oó]n.*paquete/i,
    /inventario.*paquete/i,
    // Conformación — "cómo están conformados los paquetes", "qué productos incluye el empresarial"
    /conformad[ao]s?\s*(?:los\s*)?paquetes?/i,
    /paquetes?\s*conformad[ao]s?/i,
    /c[oó]mo\s+est[aá]n?\s+conformad[ao]s?/i,
    /con\s+qu[eé]\s+productos/i,
    /qu[eé]\s+productos\s+(est[aá]|trae|incluye|contiene|viene)/i,
    // Upgrades / subir de nivel de paquete (COMP_PAQ_05) — sin estos, "cómo subo de paquete"
    // caía a arsenal_inicial y las tablas de upgrade nunca se recuperaban.
    // Stems (sub/mejor/actualiz/cambi/pas) cubren conjugaciones: subo/subir/subes, mejoro/mejorar…
    /upgrade/i,
    /sub(?:ir|o|es|e|imos|iendo)\b[^.]{0,18}\b(nivel|paquete|categor[ií]a|esp)/i,
    /(?:mejor|actualiz|cambi)\w*\s+(?:de\s*|mi\s*|el\s*|al\s*)?(?:nivel|paquete|esp)/i,
    /pas(?:ar|o|as|e|amos)\s*(?:de|del)\s*[^.]{0,20}\b(paquete|esp|nivel)/i,
    /esp[\s-]?[123]\s*(?:a|al|hacia)\s*(?:el\s*)?esp[\s-]?[123]/i,
    /(?:de|del)\s*(?:un\s*)?(?:paquete|nivel)\s*a\s*otro/i,
    /diferencia[^.]{0,20}\b(?:paquetes|esp[\s-]?[123]|niveles)/i,
    /qu[eé]\s*(?:productos\s*)?(?:me\s*)?(?:llega|dan|recibo|mandan|env[ií]an)\s*(?:si|cuando)\s*(?:subo|mejoro|paso|actualizo|cambio)/i,
    // ⚠️ "cómo se inicia" / "cómo empiezo" / "para empezar" NO viven aquí (10 ago
    // 2026). Enrutaban a compensación la pregunta más común del prospecto, y de
    // paso ponían esDocCompensacion en verdadero — que es la condición con la
    // que los pines inyectan cifras de comisión. Así llegaron las comisiones
    // pegadas al precio. Preguntar cómo se empieza es INFORMACIÓN: se responde
    // con las tres formas de empezar (FREQ_03, arsenal_inicial), que es donde
    // ahora viven esos disparadores.
  ];

  // NUEVA CLASIFICACIÓN: PAQUETES DE INVERSIÓN (CONSTRUCTORES)
  const patrones_paquetes = [
    // Paquetes específicos de inversión
    /cuál.*inversión/i,
    /precio.*paquete/i,
    // /cuesta.*empezar/i — retirado 9 ago 2026, misma razón que en
    // patrones_compensacion: "¿cuánto cuesta empezar?" es FREQ_03, no SIST_11.
    /inversión.*inicial/i,
    /constructor.*inicial/i,
    /constructor.*empresarial/i,
    /constructor.*visionario/i,
    /paquete.*emprendedor/i,
    /cuánto.*cuesta.*(constructor|paquete|inversión|activar)/i,

    // Contexto de inversión para construcción
    /inversión.*para/i,
    /costo.*activar/i,
    /precio.*fundador/i,

    // Patrones generales para paquetes
    /háblame.*paquetes/i,
    /sobre.*paquetes/i,
    /de.*los.*paquetes/i,
    /qué.*paquetes/i,
    /cuáles.*paquetes/i,
    /información.*paquetes/i,
    /paquetes.*disponibles/i,
    /paquetes.*hay/i,
    /tipos.*paquetes/i,

    // Referencias específicas ESP
    /esp\s*1/i,
    /esp\s*2/i,
    /esp\s*3/i,
    /esp1/i,
    /esp2/i,
    /esp3/i,
    /paquete.*esp/i,
    /esp.*paquete/i,

    // 🆕 FIX 2025-10-21: PATRONES PARA PRODUCTOS POR PAQUETE (SIST_11)
    // ============================================================
    // Preguntas sobre CANTIDAD de productos
    /cuántos.*productos.*paquete/i,
    /cuántos.*productos.*ESP/i,
    /cuántos.*productos.*trae/i,
    /cuántos.*productos.*incluye/i,
    /cuántos.*productos.*contiene/i,
    /cantidad.*productos.*paquete/i,
    /número.*productos.*paquete/i,

    // Preguntas sobre QUÉ productos
    /qué.*productos.*paquete/i,
    /qué.*productos.*ESP/i,
    /qué.*productos.*trae/i,
    /qué.*productos.*incluye/i,
    /qué.*contiene.*paquete/i,
    /qué.*viene.*paquete/i,
    /cuáles.*productos.*paquete/i,
    /cuáles.*productos.*ESP/i,

    // Preguntas sobre INVENTARIO/COMPOSICIÓN
    /inventario.*paquete/i,
    /listado.*productos.*paquete/i,
    /lista.*productos.*paquete/i,
    /desglose.*paquete/i,
    /composición.*paquete/i,
    /detalle.*paquete/i,
    /detalle.*productos.*paquete/i,

    // Patrones específicos por paquete y productos
    /ESP.*1.*productos/i,
    /ESP.*2.*productos/i,
    /ESP.*3.*productos/i,
    /Inicial.*productos/i,
    /Empresarial.*productos/i,
    /Visionario.*productos/i,
    /productos.*Inicial/i,
    /productos.*Empresarial/i,
    /productos.*Visionario/i,

    // Patrones de contexto "qué viene"
    /qué.*viene.*ESP/i,
    /qué.*trae.*ESP/i,
    /qué.*incluye.*ESP/i
  ];

  // 🌿 PRIORIDAD 1: BENEFICIOS CIENTÍFICOS + PRODUCTOS (catalogo_productos v3.0)
  // Detecta preguntas sobre beneficios, propiedades, Ganoderma, estudios científicos, precios
  // CONSOLIDADO: productos_ciencia + catalogo_productos → catalogo_productos v3.0
  const patrones_beneficios_productos = [
    // Beneficios generales
    /beneficios.*productos/i,
    /qué.*beneficios.*productos/i,
    /cuáles.*beneficios/i,
    /para.*qué.*sirven.*productos/i,
    /qué.*hacen.*productos/i,
    /por.*qué.*productos/i,

    // Ganoderma específico
    /ganoderma/i,
    /reishi/i,
    /hongo/i,
    /qué.*es.*ganoderma/i,
    /beneficios.*ganoderma/i,
    /propiedades.*ganoderma/i,
    /para.*qué.*sirve.*ganoderma/i,
    /por.*qué.*ganoderma/i,
    /qué.*hace.*ganoderma/i,

    // Estudios científicos
    /estudios.*científicos/i,
    /estudios.*pubmed/i,
    /evidencia.*científica/i,
    /respaldo.*científico/i,
    /investigación.*ganoderma/i,

    // Salud y bienestar
    /salud.*productos/i,
    /sistema.*inmune/i,
    /inmunológico/i,
    /anti.*inflamatorio/i,
    /energía.*productos/i,
    /claridad.*mental/i,

    // Preguntas técnicas (TECH_01 a TECH_04 ahora en catalogo_productos)
    /seguro.*consumir/i,
    /cuánto.*tiempo.*beneficios/i,
    /cómo.*tomar/i,
    /cómo.*combinar.*productos/i,
    /dosis/i,
    /contraindicaciones/i,

    // Diferenciación
    /qué.*hace.*diferente.*gano.*excel/i,
    /diferencia.*otros.*productos/i,
    /por.*qué.*gano.*excel/i,
    /ventaja.*productos/i,
    /fórmula.*exclusiva|proceso.*único|secreto.*industrial/i,
    /proceso.*extracción/i,
    /biodisponibilidad/i,

    // Nombres coloquiales de productos específicos (sin requerir precio)
    /rooibos/i,                                             // Oleaf Gano Rooibos
    /\bcereal\b/i,                                          // Gano C'Real Spirulina
    /c['`]?real/i,                                         // "c'real", "gano creal"
    /espirulina|spirulina/i,                                // Gano C'Real Spirulina
    /schokoladde/i,                                         // Gano Schokoladde (sin precio)
    /(?:tienen|tienes|hay|tiene).*\bt[eé]\b/i,             // "tienen algún té", "hay té"
    /\bt[eé]\b.*(?:gano|ganoderma|funcional)/i,            // "té con ganoderma"
    /háblame.*(?:del?\s+t[eé]|rooibos|cereal|espirulina)/i, // "háblame del té/cereal"
    /(?:colágeno|colageno).*(?:bebida|drink|gano)/i,        // colágeno como bebida
    /reskine/i,                                             // Reskine Collagen (sin precio)
    /oleaf/i,                                               // Oleaf (sin precio)
    /luvoco.*(?:cápsula|beneficio|para.*qué|sirve)/i        // Luvoco sin precio
  ];

  // PRIORIDAD 1.5: CV/PV de productos O lista completa de precios → arsenal_compensacion
  // COMP_PV_06 es la fuente única de verdad: 22 productos × {Cod|PV|CV|Precio COP vigente 2026}.
  // Los fragmentos de catalogo_productos (BEB_01 etc.) tienen precios correctos en el TXT
  // pero el modelo los ignora y usa precios de entrenamiento (~2023). COMP_PV_06 tiene
  // códigos oficiales de producto que el modelo no puede "sustituir" con datos viejos.
  const esCVoPVQuery = /\bcv\b|\bpv\b|puntos\s*(de\s*)?volumen|volumen\s*personal|cu[aá]ntos?\s*(pv|cv)|valor(es)?\s*(pv|cv)|(pv|cv)\s*(tiene|del?|de\s+la?|por|da|aporta|genera)/i.test(messageLower);
  // "dame los precios" / "lista completa" / "todos los precios" → también COMP_PV_06
  const esListaPreciosGlobal = /lista.*precio|precio.*lista|todos.*(?:los\s*)?precio|precios.*(?:de\s*todos|completo)|dame.*(?:los\s*)?precio|cu[aá]les.*(?:son.*)?(?:los\s*)?precio|precio.*producto|catálogo.*precio|22.*producto/i.test(messageLower);
  if (esCVoPVQuery) {
    console.log('📊 Clasificación: CV/PV → arsenal_compensacion (COMP_PV_06)');
    return 'arsenal_compensacion';
  }
  // La LISTA DE PRECIOS va al catálogo, no a la tabla de puntos del plan (22 ago
  // 2026). El desvío a COMP_PV_06 se escribió cuando el modelo ignoraba las
  // tablas del catálogo y ponía precios de entrenamiento; desde que esas tablas
  // llevan <verbatim_lock> (v7.2, mayo) eso ya no pasa — y lo que sí pasaba era
  // que un prospecto que decía "sí" a "¿le muestro el catálogo con precios?"
  // recibía una tabla de PV/CV con códigos de producto y nombres en inglés
  // (prueba del Director, 22 ago). COMP_PV_06 queda para quien pregunta por
  // puntos; el catálogo, para quien pregunta por productos.
  if (esListaPreciosGlobal) {
    console.log('🛒 Clasificación: LISTA PRECIOS → catalogo_productos (tablas con candado)');
    return 'catalogo_productos';
  }

  // PRIORIDAD 1.6: GEN5 / Bonos / Plan de Compensación → arsenal_compensacion
  // FIX 2026-04-06: patrones_cierre incluye /gen5/i, /bono/i, /comision/i pero devuelve
  // arsenal_avanzado — GEN5 content está en COMP_GEN5_01 de arsenal_compensacion.
  // «el otro bono, el de los paquetes» (prueba del Director, 22 ago) caía al vector y el
  // modelo se inventó un «Bono de Inicio Rápido» con cifras de un 10 % plano — un
  // tercio por debajo de las reales. Bono + paquete, en cualquier orden, es el GEN5.
  const esGEN5oCompensacion = /\bgen[\s-]?5\b|\bgen5\b|bono[^.?]{0,30}paquete|paquete[^.?]{0,30}bono|(ingreso|ganancia)s?\s+(por|con|de)\s+(los\s+)?paquetes\s+empresariales|bono.*inici|inici.*r[aá]pid|plan\s*de?\s*compensac|compensac.*plan|c[oó]mo\s*(se\s*)?(gana|paga|distribuye)\s*(el\s*)?dinero|qu[eé]\s*gano\s*cuando|cu[aá]nto\s*gano\s*(por|en|a\s*la?\s*(semana|mes))|velocidad\s*de\s*inici|pago\s*semanal|tabla\s*de\s*generac|bono\s*de\s*inici/i.test(messageLower);
  if (esGEN5oCompensacion) {
    console.log('💰 Clasificación: GEN5/Bono/Compensación → arsenal_compensacion (COMP_GEN5_*)');
    return 'arsenal_compensacion';
  }

  // PRIORIDAD 1.7: PROCESO DE INICIO → arsenal_inicial (ACTIVACION_01 / FREQ_03)
  // "¿cómo se inicia con el Empresarial?" nombra un paquete, así que compensación
  // se lo quedaba (se evalúa antes que inicial) y el routing directo de paquetes
  // entregaba las COMPOSICIONES. El modelo, con la composición en mano y la
  // pregunta sobre el proceso, se inventó "tres formas de arrancar: presencial,
  // con el socio, desde aquí" (prueba del Director, 19 ago 2026). Preguntar cómo
  // se inicia es preguntar por el PROCESO, con o sin paquete nombrado — y el
  // proceso vive en arsenal_inicial. Se excluye lo que "se inicia" o "se activa"
  // y no es la persona: un bono, el binario, el GEN5.
  const esProcesoDeInicio = /(c[oó]mo\s+(se\s+)?(inici[ao]|empie[sz][ao]|arranc[ao]|activ[ao]|vincul[ao]|registr[ao]|afili[ao])|cu[aá]l(es)?\s+(es|son)\s+(el|los)\s+(proceso|paso|tr[aá]mite)s?|qu[eé]\s+pasos|proceso\s+(de|para)\s+(inici|activ|empez|arranc|vincul|registr|afili))/i.test(messageLower)
    && !/bono|ge?n[\s.-]?5|b[ia]+n[a-z]?r[a-z]?i?o|comisi|binario|renta|recompra|c[oó]digo de distribuci/i.test(messageLower);
  if (esProcesoDeInicio) {
    console.log('🚪 Clasificación: PROCESO DE INICIO → arsenal_inicial (ACTIVACION_01/FREQ_03)');
    return 'arsenal_inicial';
  }

  // PRIORIDAD 2: PRODUCTOS INDIVIDUALES - PRECIOS (catálogo)
  if (patrones_productos.some(patron => patron.test(messageLower)) ||
      patrones_beneficios_productos.some(patron => patron.test(messageLower))) {
    console.log('🛒 Clasificación: PRODUCTOS + CIENCIA (catalogo_productos v3.0)');
    return 'catalogo_productos';
  }

  // 🎯 PRIORIDAD 2.5: LOS 12 NIVELES (arsenal_12_niveles v4.0)
  // Solo activa con menciones EXPLÍCITAS - separado de compensación general
  if (patrones_12_niveles.some(patron => patron.test(messageLower))) {
    console.log('🎯 Clasificación: LOS 12 NIVELES (arsenal_12_niveles v4.0)');
    return 'arsenal_12_niveles';
  }

  // 🔥 PRIORIDAD 3: COMPENSACIÓN (arsenal_compensacion)
  if (patrones_compensacion.some(patron => patron.test(messageLower))) {
    console.log('🔥 Clasificación: COMPENSACIÓN (arsenal_compensacion)');
    return 'arsenal_compensacion';
  }

  // PRIORIDAD 4: PAQUETES DE INVERSIÓN
  // 🆕 FIX 2025-11-25: Routing a arsenal_avanzado (contiene SIST_11 con productos por paquete)
  if (patrones_paquetes.some(patron => patron.test(messageLower))) {
    console.log('💼 Clasificación: PAQUETES (arsenal_avanzado - SIST_11)');
    return 'arsenal_avanzado'; // ✅ CORRECTO: SIST_11 está en arsenal_avanzado
  }

  // 🎯 PRIORIDAD 5: FLUJO 3 NIVELES - EXPANSIÓN SEMÁNTICA CRÍTICA
  // ===============================================================
  const patrones_flujo_3_niveles = [
    // ===== VARIACIONES DIRECTAS "¿CÓMO FUNCIONA?" =====
    /^cómo funciona$/i,                    // "¿Cómo funciona?" (exacto)
    /^cómo funciona\?$/i,                  // "¿Cómo funciona?" (con interrogación)
    /^¿cómo funciona$/i,                   // "¿Cómo funciona" (sin cierre)
    /^¿cómo funciona\?$/i,                 // "¿Cómo funciona?" (completo)

    // ===== VARIACIONES CON OBJETOS GENÉRICOS =====
    /cómo funciona esto/i,                 // "¿Cómo funciona esto?"
    /cómo funciona eso/i,                  // "¿Cómo funciona eso?"
    /cómo funciona aquí/i,                 // "¿Cómo funciona aquí?"
    /cómo funciona todo/i,                 // "¿Cómo funciona todo?"

    // ===== VARIACIONES CON TÉRMINOS ESPECÍFICOS =====
    /cómo funciona.*negocio/i,             // "¿Cómo funciona el negocio?" (original)
    /cómo funciona.*oportunidad/i,         // "¿Cómo funciona la oportunidad?"
    /cómo funciona.*sistema/i,             // "¿Cómo funciona el sistema?"
    /cómo funciona.*modelo/i,              // "¿Cómo funciona el modelo?"
    /cómo funciona.*ecosistema/i,          // "¿Cómo funciona el ecosistema?"
    /cómo funciona.*plataforma/i,          // "¿Cómo funciona la plataforma?"
    /cómo funciona.*proceso/i,             // "¿Cómo funciona el proceso?"
    /cómo funciona.*método/i,              // "¿Cómo funciona el método?"
    /cómo funciona.*framework/i,           // "¿Cómo funciona el framework?"

    // ===== VARIACIONES ALTERNATIVAS SEMÁNTICAS =====
    /^en qué consiste$/i,                  // "¿En qué consiste?"
    /en qué consiste esto/i,               // "¿En qué consiste esto?"
    /en qué consiste.*negocio/i,           // "¿En qué consiste el negocio?"
    /en qué consiste.*oportunidad/i,       // "¿En qué consiste la oportunidad?"
    /en qué consiste.*sistema/i,           // "¿En qué consiste el sistema?"

    /explícame.*sistema/i,                 // "Explícame el sistema"
    /explícame.*negocio/i,                 // "Explícame el negocio"
    /explícame.*oportunidad/i,             // "Explícame la oportunidad"
    /explícame.*modelo/i,                  // "Explícame el modelo"
    /explícame.*proceso/i,                 // "Explícame el proceso"
    /explícame.*método/i,                  // "Explícame el método"
    /explícame cómo/i,                     // "Explícame cómo..."

    /cuál es.*modelo/i,                    // "¿Cuál es el modelo?"
    /cuál es.*sistema/i,                   // "¿Cuál es el sistema?"
    /cuál es.*método/i,                    // "¿Cuál es el método?"
    /cuál es.*proceso/i,                   // "¿Cuál es el proceso?"
    /cuál es.*negocio/i,                   // "¿Cuál es el negocio?"

    /de qué se trata/i,                    // "¿De qué se trata?"
    /de qué va esto/i,                     // "¿De qué va esto?"
    /de qué va.*negocio/i,                 // "¿De qué va el negocio?"
    /qué es lo que hacen/i,                // "¿Qué es lo que hacen?"
    /qué es lo que ofertan/i,              // "¿Qué es lo que ofertan?"

    // ===== VARIACIONES OPERACIONALES =====
    /cómo opera/i,                         // "¿Cómo opera?"
    /cómo opera esto/i,                    // "¿Cómo opera esto?"
    /cómo se maneja/i,                     // "¿Cómo se maneja?"
    /cómo se desarrolla/i,                 // "¿Cómo se desarrolla?"
    /cómo se ejecuta/i,                    // "¿Cómo se ejecuta?"

    // ===== CONTEXTO INICIO DE CONVERSACIÓN =====
    // Patrones que son más probables al inicio del chat
    /^háblame.*negocio$/i,                 // "Háblame del negocio"
    /^háblame.*oportunidad$/i,             // "Háblame de la oportunidad"
    /^háblame.*sistema$/i,                 // "Háblame del sistema"
    /^cuéntame.*negocio$/i,                // "Cuéntame del negocio"
    /^cuéntame.*oportunidad$/i,            // "Cuéntame de la oportunidad"
    /^cuéntame.*sistema$/i,                // "Cuéntame del sistema"

    // ===== VARIACIONES INFORMALES =====
    /cómo va.*negocio/i,                   // "¿Cómo va el negocio?"
    /cómo va.*sistema/i,                   // "¿Cómo va el sistema?"
    /cómo está.*negocio/i,                 // "¿Cómo está el negocio?"
    /qué tal.*negocio/i,                   // "¿Qué tal el negocio?"
    /qué tal.*oportunidad/i,               // "¿Qué tal la oportunidad?"
  ];

  // ✅ VERIFICAR PATRONES FLUJO 3 NIVELES
  const esFluo3Niveles = patrones_flujo_3_niveles.some(patron => patron.test(messageLower));

  if (esFluo3Niveles) {
    console.log('🎯 Clasificación: FLUJO 3 NIVELES (arsenal_inicial con flujo especial)');
    console.log('🎯 Mensaje detectado para flujo:', messageLower);
    return 'arsenal_inicial'; // Retorna arsenal_inicial pero se activará el flujo 3 niveles
  }

  // Resto de clasificaciones originales - PATRONES ACTUALIZADOS
  const patrones_inicial = [
    // PERFIL_03 — gerente del hogar (28 sep 2026). «Soy ama de casa» se basta sola:
    // sin patrón pasaba por el CQR, que le pegaba el turno anterior («vi el video de
    // Luis…») y recuperaba WHY_01 con candado, dictado literal a quien acababa de
    // contar su oficio. Con patrón se busca con el mensaje crudo, que gana PERFIL_03.
    // Tolerante a typos (scripts/prueba-typos.mts lo lee de aquí por este comentario).
    /\bam[aá]\s*de\s*(l[aá]\s*)?(c[aá]{0,2}s{1,2}[aá]{0,2}|acsa)(?![a-záéíóúñ])|\bam[aá]\s*de\s*h?[oó]?g+[aá]?r|g[eé]?r+e?[eé]?n+t[eé]\s*del?\s*(mi\s*)?(h?[oó]?g+[aá]?r|hgoar)|me\s+dedico\s+(a\s+(mi|la)\s+casa|al\s+h?ogar)|mam[aá]\s+de\s+tiempo\s+completo/i,
    // Mudados desde patrones_compensacion (10 ago 2026): la puerta va donde vive
    // la respuesta — FREQ_03 entrega las tres formas de empezar con su candado.
    /c[oó]mo\s+(se\s+)?(inici[ao]|empies[ao]|empiez[ao])/i,
    /c[oó]mo\s+empe[zc][ao]r/i,
    /para\s+(empezar|iniciar|arrancar|activar|entrar)\s*(al?\s+)?(negocio|sistema|plataforma|esto)?/i,
    /qué es.*creatuactivo/i,
    /retorno.*activo/i,
    /es.*heredable/i,
    /qué.*fundador/i,
    /quién.*detrás/i,
    /es.*confiable/i,
    /realmente.*funciona/i,
    /tiempo.*operando/i,
    /es.*legítimo/i,

    // NUEVOS PATRONES GENERALES INICIALES
    /^qué es esto$/i,                      // "¿Qué es esto?"
    /qué es.*ecosistema/i,                 // "¿Qué es el ecosistema?"
    /qué es.*plataforma/i,                 // "¿Qué es la plataforma?"
    /información.*básica/i,                // "Información básica"
    /información.*general/i,               // "Información general"

    // 🆕 FIX 2026-05-19: WHY_02 — "¿Cómo funciona el negocio?" y variantes
    // Razón: queries como "cómo funciona el negocio", "explícame el negocio"
    // antes caían a fallback léxico (full-text Postgres) que devolvía 0 docs
    // porque el copy Master usa vocabulario premium sin overlap con queries informales.
    /cómo.*funciona.*negocio/i,            // "cómo funciona el negocio"
    /cómo.*funciona.*sistema/i,            // "cómo funciona el sistema"
    /cómo.*funciona.*ecosistema/i,         // "cómo funciona el ecosistema"
    /cómo.*funciona.*estructura/i,         // "cómo funciona esta estructura patrimonial"
    /cómo.*funciona.*patrimoni/i,          // "cómo funciona el patrimonio"
    /entender.*lógica/i,                   // "quiero entender la lógica"
    /explíca.*negocio/i,                   // "explícame el negocio"
    /explíca.*sistema/i,                   // "explícame el sistema"
    /explica.*funciona/i,                  // "explica cómo funciona"
    /^cómo es.*negocio/i,                  // "cómo es el negocio"
    /en qué consiste/i,                    // "en qué consiste esto"

    // 🆕 FIX 2026-07-09: INVERSION_MARKETING_01 — "invertir en marketing/publicidad"
    // Razón: queries como "invertir en marketing", "invertir en publicidad" no matcheaban
    // ningún patrón, y la clasificación vectorial a nivel de documento completo (parent doc,
    // ~88K chars) no alcanzaba el threshold 0.35 pese a que a nivel de FRAGMENTO la similitud
    // era 0.46-0.55 (muy por encima del 0.30 de searchArsenalFragments). Sin classification,
    // documentType quedaba null → el pipeline saltaba el bloque de fragmentos por completo y
    // caía al fallback legacy de "búsqueda semántica" (keyword-based), que devolvió 0 docs.
    // El modelo respondió de memoria y llegó a NEGAR que la oferta existiera — peor que no
    // encontrar nada. Ver [[project_inversion_marketing_selectiva]].
    /invertir.*(marketing|publicidad|pauta)/i,   // "invertir en marketing/publicidad/pauta"
    /inversi[oó]n.*(marketing|publicidad)/i,     // "inversión en marketing"
    /invierten.*(marketing|publicidad)/i,        // "¿ustedes invierten en marketing?"

    // 🆕 FIX 2026-08-09: las tres preguntas que fallaron en la prueba del canal.
    //
    // Mismo mecanismo que el FIX de julio de aquí arriba, y ya es la segunda vez:
    // el clasificador vectorial NO PUEDE devolver `arsenal_inicial` porque su
    // documento padre es el único de los cinco SIN `embedding_512` en la base
    // (124.017 chars — el resto va de 20K a 54K). `getDocumentsWithEmbeddings()`
    // carga 3 documentos, no 4. Mientras eso siga así, todo lo que deba llegar a
    // este arsenal tiene que entrar por patrón; el vector no es una red de
    // respaldo, es un camino cerrado.
    //
    // Medido con Voyage el 9 ago: a nivel de FRAGMENTO el correcto gana con
    // holgura — FREQ_13 0.493 · FREQ_03 0.618 · FREQ_08 0.539, todos sobre el
    // umbral de 0.4. A nivel de documento padre, los tres quedan bajo 0.4.
    //
    // ⚠️ `/es.*pirámide/i` salió de patrones_manejo el mismo día: esManejo VETA a
    // esInicial en el retorno, así que sumarlo aquí sin quitarlo de allá no habría
    // hecho nada.
    /(es|son).*(pir[aá]mide|piramidal)/i,        // "¿esto es una pirámide?"
    /esquema.*piramidal/i,                       // "¿es un esquema piramidal?"
    /cu[aá]nto.*cuesta.*empezar/i,               // "¿cuánto cuesta empezar?" → FREQ_03
    /cu[aá]nto.*(vale|sale).*empezar/i,          // variantes regionales
    // FREQ_09 vs INV_04 (`arsenal_12_niveles`): las dos responden esto, y el
    // vector las separa por 0.009 (0.599 vs 0.608). FREQ_09 es la canónica —
    // trae los 50 PV y la moneda por país; INV_04 es para quien ya está adentro.
    // Con esa distancia no se puede dejar al azar del coseno.
    /comprar.*todos.*los.*meses/i,               // "¿tengo que comprar todos los meses?"
    /compra.*m[ií]nima.*mensual/i,
    /costos?.*mensual(es)?.*obligatorios?/i,
    /capacitaci[oó]n/i,                          // "¿hay capacitación?" → FREQ_08
    /formaci[oó]n/i,                             // "¿hay formación?"
    /entrenamiento/i,                            // "¿dan entrenamiento?"
    /me.*ense[nñ]an/i,                           // "¿me enseñan?"
    // "¿cómo me pagan las comisiones?" lo gana FREQ_17 solo, con 0.675. La forma
    // suelta "¿cómo son los pagos?" se le va a compensación, que responde la
    // mecánica del plan en vez del "dinero real, cada viernes, a su cuenta".
    /c[oó]mo.*(son|funcionan).*(los\s+)?pagos/i, // "¿cómo son los pagos?" → FREQ_17
    /ayudan.*con.*marketing/i,                   // "¿me ayudan con marketing?"
    /apoyan.*con.*marketing/i,                   // "¿apoyan con marketing?"

    // 🆕 FIX 2026-05-19: EAM_01 — "Metodología operativa / día a día / tareas"
    // Razón: queries sobre el rol operativo del Arquitecto caían a fallback léxico.
    /metodolog/i,                          // "metodología", "metodológico"
    /día a día/i,                          // "día a día"
    /d[ií]a a d[ií]a/i,                    // sin tildes
    /qué.*hago.*yo/i,                      // "qué hago yo"
    /qué.*haría.*yo/i,                     // "qué haría yo"
    /qué.*tengo que hacer/i,               // "qué tengo que hacer"
    /qué.*haré/i,                          // "qué haré"
    /qué.*tareas/i,                        // "qué tareas", "cuáles son las tareas"
    /cu[áa]les.*tareas/i,                  // "cuáles serían mis tareas"
    /serían mis tareas/i,                  // "cuáles serían mis tareas"
    /si.*inicio/i,                         // "si inicio", "si empiezo"
    /tareas.*diaria/i,                     // "tareas diarias"
    /mi rol/i,                             // "cuál es mi rol"
    /^qué.*hago$/i,                        // "qué hago"
    /tridente.*eam/i,                      // "tridente EAM", "el tridente"
    /comando.*expandir|comando.*activar|comando.*maestr/i, // referencias directas
  ];

  /**
   * ⚠️ RETIRADO — 9 ago 2026. Vaciado a propósito; no volver a llenarlo.
   *
   * Enrutaba a `arsenal_avanzado` porque los arsenales `manejo` y `cierre` se
   * consolidaron ahí. Pero las RESPUESTAS de casi todo lo que atrapaba migraron
   * a `arsenal_inicial`: verificado contra la base, 7 de sus 9 destinos vivían
   * allá — OBJ_01 (*no tengo tiempo*), PERFIL_01 (*no sé vender*, *necesito
   * experiencia*), FREQ_18 (*puedo pausar*), FREQ_17 (*cómo son los pagos*),
   * FREQ_19 (*funciona en mi país*), FREQ_08 (*qué soporte tengo*), FREQ_13 y
   * NET_01 (*esto es MLM*). Este array era un mapa de una casa que ya se mudó.
   *
   * Y hacía daño doble: además de enrutar mal, **`esManejo` VETA a `esInicial`**
   * en el retorno de esta función, así que ninguna de esas preguntas podía llegar
   * a `arsenal_inicial` ni aunque `patrones_inicial` también las reconociera.
   *
   * Medido con `node scripts/benchmark-clasificador.mjs` sobre 42 consultas:
   *
   *   con este array     → 30 aciertos · 12 mal · 0 null
   *   sin este array     → 37 aciertos ·  5 mal · 0 null   ← se retiró
   *   sin `cierre`       → 32 aciertos · 10 mal · 0 null
   *   sin los dos        → 30 aciertos · 12 mal · 0 null
   *
   * (`patrones_cierre` SÍ hace trabajo útil y se conserva; quitarlo empeora.)
   *
   * Lo que caía aquí ahora lo resuelve la clasificación vectorial sobre
   * fragmentos, que desde hoy sí funciona. Se deja el array vacío en vez de
   * borrar el bloque para que quede el registro de por qué.
   */
  const patrones_manejo: RegExp[] = [];

  const patrones_cierre = [
    /cómo.*distribución/i,
    /herramientas.*tecnológicas/i,
    /cómo.*escalar/i,
    /modelo.*dea/i,
    /cómo.*se.*gana/i,
    /cuánto.*ganar/i,
    /porcentajes.*modelo/i,
    /qué.*me.*venden/i,
    /siguiente.*paso/i,
    /hablar.*equipo/i,
    /empezar.*hoy/i,
    /contactar.*alguien/i,

    // 🆕 FIX 2025-12-07: PATRONES PARA BONOS Y COMISIONES (VAL_01, VAL_02)
    // ============================================================
    /bono/i,                      // "bono", "bonos", "qué bono"
    /gen5/i,                      // "gen5", "GEN5"
    /gen\s*5/i,                   // "gen 5", "GEN 5"
    /gen-5/i,                     // "gen-5"
    /inicio.*rápido/i,            // "inicio rápido", "bono de inicio rápido"
    /inicio.*rapido/i,            // sin tilde
    /comisión/i,                  // "comisión", "comisiones"
    /comision/i,                  // sin tilde
    /cuánto.*gano/i,              // "cuánto gano"
    /cuanto.*gano/i,              // sin tilde
    /porcentaje/i,                // "porcentaje", "porcentajes"
    /qué.*gano.*cuando/i,         // "qué gano cuando alguien compra"
    /que.*gano.*cuando/i,         // sin tilde
    /plan.*compensación/i,        // "plan de compensación"
    /plan.*compensacion/i,        // sin tilde
    /binario/i,                   // "binario", "bono binario"
    /bono.*semanal/i,             // "bono semanal"
    /consumo.*semanal/i,          // "consumo semanal"
    /recompra/i,                  // "recompra", "recompras"

    // 🆕 FIX 2025-10-22: PATRONES PARA AUTO ENVÍO (SIST_12)
    // ============================================================
    /auto.*envío/i,
    /autoenvío/i,
    /auto\s*envío/i,
    /qué.*auto.*envío/i,
    /cómo.*funciona.*auto.*envío/i,
    /beneficios.*auto.*envío/i,
    /programa.*auto.*envío/i,
    /qué.*es.*auto.*envío/i,
    /explicame.*auto.*envío/i,
    /cuánto.*auto.*envío/i,

    // Variaciones sin tilde
    /auto.*envio/i,
    /qué.*auto.*envio/i,
    /beneficios.*auto.*envio/i,

    // Contexto de programa de lealtad
    /programa.*lealtad/i,
    /producto.*gratis/i,
    /producto.*obsequio/i,
    /recompensa.*consumo/i,

    // 🆕 FIX 2025-10-22: PATRONES PARA SECCIONES SIST FALTANTES (Auditoría Completa)
    // ============================================================

    // SIST_03: "¿Cómo escalo mi operación estratégicamente?"
    /escalo.*operación/i,
    /escala.*operación/i,
    /escalabilidad.*operación/i,
    /operación.*estratégica/i,
    /escalar.*estratégicamente/i,
    /cómo.*crezco/i,

    // SIST_04: "¿Dónde queda mi toque personal en un sistema tan automatizado?"
    /toque.*personal/i,
    /personalización/i,
    /sistema.*automatizado/i,
    /automatizado.*personal/i,
    /dónde.*queda.*personal/i,

    // SIST_05: "¿Qué diferencia esto de otros sistemas tecnológicos?"
    /diferencia.*otros.*sistemas/i,
    /diferencia.*sistemas.*tecnológicos/i,
    /qué.*diferencia.*esto/i,
    /vs.*otros.*sistemas/i,
    /comparación.*sistemas/i,

    // SIST_07: "¿Qué me diferencia de los demás constructores?"
    /me.*diferencia.*constructores/i,
    /diferencia.*demás.*constructores/i,
    /otros.*constructores/i,
    /diferenciación.*personal/i,

    // SIST_08: "¿Qué tipo de personas ya están construyendo aquí?"
    /tipo.*personas/i,
    /personas.*construyendo/i,
    /quién.*está.*aquí/i,
    /perfil.*constructores/i,
    /ya.*están.*construyendo/i,

    // SIST_09: "¿Cuál sería tu rol como mi mentor?"
    /rol.*mentor/i,
    /como.*mentor/i,
    /tu.*rol/i,
    /mentoría/i,
    /guía.*estratégico/i,

    // SIST_10: "¿Cuál es el plan de construcción para el primer año?"
    /plan.*construcción/i,
    /plan.*primer.*año/i,
    /roadmap.*año/i,
    /estrategia.*anual/i,
    /plan.*anual/i,

    // 🆕 FIX 2025-10-22: PATRONES PARA SECCIONES VAL FALTANTES
    // ============================================================

    // VAL_03: "¿Mi ingreso depende de cuánta gente active?"
    /ingreso.*depende.*gente/i,
    /depende.*cuánta.*gente/i,
    /depende.*activar/i,
    /ingreso.*cantidad/i,

    // VAL_05: "¿Qué me están vendiendo exactamente?"
    /qué.*venden.*exactamente/i,
    /qué.*me.*están.*vendiendo/i,
    /están.*vendiendo/i,
    /venden.*realmente/i,

    // VAL_06: "¿En qué tiempo promedio veo resultados?"
    /tiempo.*promedio.*resultados/i,
    /cuándo.*veo.*resultados/i,
    /cuánto.*tiempo.*resultados/i,
    /qué.*tiempo.*resultados/i,

    // VAL_07: "¿Normalmente qué estadística hay de éxito?"
    /estadística.*éxito/i,
    /qué.*estadística/i,
    /tasa.*éxito/i,
    /porcentaje.*éxito/i,
    /normalmente.*éxito/i,

    // VAL_08: "¿Cuál paquete me recomienda para iniciar?"
    /paquete.*recomienda/i,
    /recomienda.*iniciar/i,
    /cuál.*paquete.*mejor/i,
    /qué.*paquete.*elegir/i,

    // VAL_09: "¿Cuál es la arquitectura completa que incluye esto?"
    /arquitectura.*completa/i,
    /qué.*incluye.*arquitectura/i,
    /arquitectura.*incluye/i,
    /qué.*viene.*arquitectura/i,

    // VAL_10: "¿Es lo mismo que otros sistemas de marketing que he visto?"
    // ⚠️ ACOTADO 19 ago 2026. Era /es.*lo.*mismo/i, y con ese `.*` se tragaba
    // CUALQUIER comparación — incluida "¿Gano iTouch es lo mismo que Gano
    // Excel?", que se iba a arsenal_avanzado por patrón y nunca llegaba a
    // CRED_05, que la recupera a 0.581. Lo cazó el caso de regresión al añadir
    // esa puerta; sin él habría salido a producción enrutando mal. Ahora exige
    // el objeto de la comparación, que es lo que VAL_10 responde de verdad.
    /es.*lo.*mismo.*(otro|otra|sistema|visto|\bvi\b|antes|multinivel|pir[áa]mide)/i,
    /igual.*otros.*sistemas/i,
    /otros.*sistemas.*marketing/i,
    /parecido.*otros/i,

    // VAL_11: "¿Qué significan PV, CV y GCV?"
    /qué.*significan/i,
    /significado.*pv/i,
    /qué.*es.*pv/i,
    /qué.*es.*cv/i,
    /qué.*es.*gcv/i,
    /volumen.*personal/i,
    /volumen.*comisional/i,

    // 🆕 FIX 2025-10-22: PATRONES PARA SECCIONES ESC FALTANTES
    // ============================================================

    // ESC_03: "¿Cómo empiezo hoy mismo?"
    /empiezo.*hoy/i,
    /empezar.*inmediatamente/i,
    /empezar.*ya/i,
    /comenzar.*hoy/i,
    /activar.*hoy/i,

    // ESC_04: "¿Puedo reservar mi lugar sin comprometerme completamente?"
    /reservar.*lugar/i,
    /puedo.*reservar/i,
    /sin.*comprometerme/i,
    /sin.*compromiso/i,
    /apartar.*lugar/i,

    // ESC_05: "Me interesa pero necesito pensarlo"
    /necesito.*pensarlo/i,
    /interesa.*pero/i,
    /interesa.*necesito/i,
    /me.*interesa.*tiempo/i,
    /tengo.*dudas/i
  ];

  // Evaluar patrones restantes
  const esInicial = patrones_inicial.some(patron => patron.test(messageLower));
  const esManejo = patrones_manejo.some(patron => patron.test(messageLower));
  const esCierre = patrones_cierre.some(patron => patron.test(messageLower));

  console.log('Clasificación híbrida expandida:', {
    inicial: esInicial,
    manejo: esManejo,
    cierre: esCierre,
    flujo3Niveles: esFluo3Niveles,
    query: messageLower.substring(0, 50)
  });

  // Retornar clasificación más específica
  if (esInicial && !esManejo && !esCierre) return 'arsenal_inicial';
  if (esManejo || esCierre) return 'arsenal_avanzado'; // ✅ CONSOLIDADO: arsenal_manejo + arsenal_cierre → arsenal_avanzado

  return null; // Búsqueda general si no hay clasificación clara
}


// CORRECCIÓN: Búsqueda híbrida escalable en Arsenal MVP + Catálogo
// ⚡ PUERTAS DIRECTAS — a nivel de módulo y evaluadas ANTES del caché (23 ago 2026).
// Dos veces en pruebas reales («cuál me recomiendas», «cuál paquete me recomiendas
// para iniciar») la puerta FREQ_30 no disparó en vivo y sí en la repro aislada: la
// única diferencia era el caché de búsqueda, que se consulta por la consulta
// reescrita y devolvía un resultado previo sin pasar por las puertas. Una puerta
// es un regex sobre las palabras de la persona y no debe depender de nada más.
  // ⚡ PUERTAS DIRECTAS DE arsenal_inicial ────────────────────────────────────
  //
  // Cuatro preguntas frecuentes tienen su respuesta escrita y aun así no la
  // reciben, porque en el vector les gana otro fragmento. El patrón se repite:
  // la respuesta correcta es LARGA —el embedding se diluye— y la que gana
  // comparte una palabra de superficie. Agregarle disparadores a un fragmento
  // largo no mueve su vector (medido); lo que funciona es decidirlo en código.
  //
  // Cada puerta se abrió con una prueba que falló, y la nota dice cuál:
  // La pregunta de validación en frío: «¿por qué debería hacer esto?».
const RE_PREGUNTA_POR_QUE = /por\s*qu[eé]\s+(uno\s+)?(deber[ií]a|debo|habr[ií]a\s+de|tendr[ií]a\s+que|har[ií]a|me\s+meter[ií]a|entrar[ií]a|hacer\s+esto|desarrollar\s+este)|qu[eé]\s+(gano|saco)\s+yo|en\s+qu[eé]\s+me\s+beneficia|qu[eé]\s+me\s+(aporta|deja)|por\s*qu[eé]\s+me\s+convendr[ií]a|para\s+qu[eé]\s+me\s+sirve|por\s*qu[eé]\s+(esto|este\s+negocio)\b/i;

const PUERTAS_INICIAL: { fragmento: string; titulo: string; cuando: Pick<RegExp, 'test'>; porque: string; dictar?: boolean }[] = [
    {
      // 30 oct 2026: «vi su video de hoy» / «su último video». Los videos del reto
      // salieron del prompt (Director, 26 oct) y viven solo en el arsenal; cuál es
      // el más reciente lo dice RETO_MAS_RECIENTE. Va antes que RETO_01: «el video
      // de hoy del reto» pide el video, no el reto. → src/lib/puerta-reto.ts
      fragmento: RETO_MAS_RECIENTE.fragmento,
      titulo: 'El video más reciente del reto',
      porque: 'pregunta por el video más reciente del reto',
      cuando: { test: (t: string) => preguntaPorElVideoReciente(t) },
    },
    {
      // 23 nov 2026: auditoría del día 77. «Vengo por lo de las tres condiciones
      // que dijo Luis» recuperaba RETO_01 y RETO_D77 juntos, y el modelo dio las
      // del reto. Sin «reto» en el mensaje son las del video. Va antes que RETO_01.
      fragmento: 'arsenal_inicial_RETO_D77',
      titulo: 'Las tres condiciones para empezar — RETO_D77',
      porque: 'pregunta por las tres condiciones para empezar (día 77)',
      cuando: { test: (t: string) => preguntaPorLasTresCondiciones(t) },
    },
    {
      // 23 nov 2026, segunda auditoría del día 77: Rappi y Nubank y «no conozco
      // mucha gente, ¿puedo?» van al 77 mientras sea el video más reciente; se
      // apagan solas cuando RETO_MAS_RECIENTE cambia. → src/lib/puerta-reto.ts
      fragmento: 'arsenal_inicial_RETO_D77',
      titulo: 'Rappi y Nubank — RETO_D77',
      porque: 'pregunta por Rappi y Nubank (día 77)',
      cuando: { test: (t: string) => preguntaPorRappiNubankDel77(t) },
    },
    {
      // La poca gente va aparte (tercera auditoría, 23 nov): dentro de RETO_D77
      // el modelo le atribuía la frase a Luis. Texto aprobado, dictado.
      fragmento: 'arsenal_inicial_POCA_GENTE_01',
      titulo: 'No conozco mucha gente — POCA_GENTE_01',
      porque: 'no conoce mucha gente y pregunta si puede (día 77)',
      cuando: { test: (t: string) => noConoceMuchaGenteDel77(t) },
      dictar: true,
    },
    {
      // 23 nov 2026: el cierre del día 77, «haga su solicitud». ADV_ESC_02 se la
      // llevaba y saltaba a los paquetes. Texto aprobado por el Director, dictado.
      fragmento: 'arsenal_inicial_SOLICITUD_01',
      titulo: 'Quiero hacer mi solicitud — SOLICITUD_01',
      porque: 'quiere hacer su solicitud',
      cuando: { test: (t: string) => quiereHacerLaSolicitud(t) },
      dictar: true,
    },
    {
      // 23 nov 2026: «cuántas horas toca dedicarle» se la llevaba EAM_01 por
      // candado y nunca decía nada del tiempo. FREQ_15 dice, sin cifra, que no
      // hay un número fijo de horas (Director, 23 nov).
      fragmento: 'arsenal_inicial_FREQ_15',
      titulo: 'Sin dejar el empleo, y el tiempo — FREQ_15',
      porque: 'pregunta cuánto tiempo le pide',
      cuando: { test: (t: string) =>
        (/\bcu[aá]nt[ao]s?\s+(horas|tiempo)\b[^.?]{0,40}\b(dedic|toca|hay\s+que|necesit|requier|pide|lleva|al\s+d[ií]a|diari|a\s+la\s+semana)/i.test(t)
          || /\bsolo\s+tengo\s+(las\s+noches|los\s+fines|un\s+rato|unas\s+horas|ratos)/i.test(t))
        && !/ganar|recuper|resultado|lleg|env[ií]o|tarda|demora|pedido|pag(an|o)\b/i.test(t) },
    },
    {
      // 23 nov 2026, segunda auditoría del día 77: «¿entonces no necesito local
      // ni tener los productos en mi casa?» abría la puerta de WHY_PROD_01 por la
      // palabra «productos» y recibía el catálogo dictado. Va antes que esa.
      // Quien ya tiene su local es de FREQ_10 / ADV_OBJ_02.
      fragmento: 'arsenal_inicial_LOCAL_01',
      titulo: 'Sin local ni productos en la casa — LOCAL_01',
      porque: 'pregunta si necesita local o guardar productos',
      cuando: { test: (t: string) =>
        (/\b(necesito|necesita|toca|tengo\s+que|hay\s+que|debo|requiere|pide)\b[^.?]{0,30}\b(local|bodega|inventario|stock)\b/i.test(t)
          || /\b(tener|guardar|almacenar|mantener)\s+(los\s+|el\s+)?(productos?|mercanc[ií]a)\s+en\s+(mi|la)\s+casa/i.test(t))
        && !/\bya\s+tengo\b|\bmi\s+(local|negocio|inventario)\b|\btengo\s+(un|mi)\s+local\b/i.test(t) },
      dictar: true,
    },
    {
      // 14 sep 2026: el reto de los 90 días que Luis documenta en sus historias.
      // «¿cuáles son las tres condiciones del reto?» caía en compensación por el
      // `/reto/i` heredado del Reto de los 12 días, y el modelo negaba que el reto
      // existiera. Va primera: quien nombra el reto viene de un video y ninguna
      // otra puerta lo atiende. La llave y sus exclusiones → src/lib/puerta-reto.ts
      fragmento: 'arsenal_inicial_RETO_01',
      titulo: 'El reto de los 90 días — RETO_01',
      porque: 'pregunta por el reto de los 90 días',
      cuando: { test: mencionaElReto },
    },
    {
      // 23 nov 2026, cuarta auditoría del día 77: «no sé nada de tecnología,
      // ¿igual puedo?» se lo llevaba FREQ_43 por candado (lo que cuesta la
      // tecnología) y nunca decía sí. Texto aprobado por el Director, dictado.
      // Lo que cuesta sigue siendo de FREQ_43.
      fragmento: 'arsenal_inicial_TECNOLOGIA_01',
      titulo: 'No sé de tecnología — TECNOLOGIA_01',
      porque: 'teme no saber de tecnología',
      cuando: { test: (t: string) =>
        (/\bno\s+(s[eé]|entiendo|manejo|domino|conozco)\s+(nada\s+|mucho\s+|casi\s+nada\s+|bien\s+)?(de\s+)?(la\s+|las\s+|los\s+|el\s+)?(tecnolog[ií]a|computador|computadora|celular|redes|internet|aplicaciones|apps?)\b/i.test(t)
          || /\b(no\s+soy|soy)\s+(muy\s+)?(buen[oa]|mal[oa]|torpe|negad[oa])\s+(con|para)\s+(la\s+|el\s+|los\s+|las\s+)?(tecnolog[ií]a|celular|computador|computadora|redes|internet|aplicaciones)/i.test(t)
          || /\b(me\s+cuesta|me\s+enredo\s+con|le\s+tengo\s+miedo\s+a)\s+(la\s+|el\s+)?(tecnolog[ií]a|celular|computador)/i.test(t))
        && !/cu[aá]nto\s+(cuesta|vale)|precio|costo|pag(ar|o)\b/i.test(t) },
      dictar: true,
    },
    {
      // 16 oct 2026: la tecnología no tiene costo (Director). «¿Cuánto cuesta
      // Queswa?» no llegaba nunca a buscar —el detector de precios se la llevaba
      // a las tablas del catálogo— y el modelo compuso «queda incluido en el
      // paquete». FREQ_43 es corta y con candado: se dicta sin modelo. La llave y
      // sus exclusiones → src/lib/puerta-costo-tecnologia.ts
      fragmento: 'arsenal_inicial_FREQ_43',
      titulo: 'La tecnología no tiene costo — FREQ_43',
      porque: 'pregunta si la tecnología tiene costo',
      cuando: { test: preguntaPorCostoDeTecnologia },
      dictar: true,
    },
    {
      // 20 oct 2026: el video del día 43 preguntó «¿con qué plata?», y «con
      // cuánta plata se arranca» llegaba a FREQ_03 solo si el vector acertaba.
      // Va antes de las de la diáspora, que se apartan ante una pregunta de
      // precio: la cifra la pone el pin por país. La llave y sus exclusiones →
      // src/lib/puerta-plata-para-empezar.ts
      fragmento: 'arsenal_inicial_FREQ_03',
      titulo: 'Las cuatro formas de empezar — FREQ_03',
      porque: 'pregunta con cuánta plata se arranca',
      cuando: { test: preguntaPorPlataParaEmpezar },
    },
    {
      // 20 oct 2026: «¿cuánto se demoró en ver resultados haciéndolo después del
      // trabajo?» (auditoría del día 44) perdía contra la ficha de producto FAQ_02
      // por 0.017 y el modelo respondía con energía y descanso: una pregunta de
      // negocio terminaba en afirmaciones de salud. La llave y sus exclusiones →
      // src/lib/puerta-tiempo-resultados.ts
      fragmento: 'arsenal_inicial_FREQ_04',
      titulo: 'Cuándo se ve el primer ingreso — FREQ_04',
      porque: 'pregunta en cuánto tiempo se ven resultados del negocio',
      cuando: { test: preguntaPorTiempoDeResultados },
    },
    {
      // 18 oct 2026: «la máquina de ventas» es el nombre del segundo elemento en
      // la Presentación (en prueba; el canon sigue siendo «una tecnología que
      // atiende»). Quien sale de la reunión y pregunta por ella caía en el
      // producto o en la venta al detal; y meterla en el índice de WHY_02 lo
      // diluía (perdía dos consultas suyas del benchmark). La llave y el porqué
      // → src/lib/puerta-maquina-ventas.ts
      fragmento: 'arsenal_inicial_WHY_02',
      titulo: 'Cómo funciona el negocio — WHY_02',
      porque: 'pregunta por la máquina de ventas de la Presentación',
      cuando: { test: preguntaPorLaMaquinaDeVentas },
      dictar: true,
    },
    {
      // Prueba del Director, 24 sep 2026: «actualmente estoy en Inglaterra,
      // ¿cómo podría desarrollar el negocio?» no abría ninguna puerta, el vector
      // trajo fragmentos del empresario, y el modelo le dijo que se registraba
      // «en este caso, Reino Unido», con «el equipo de Reino Unido» y precios «en
      // libras». DIASPORA_03 ya tenía la respuesta: el sistema se ancla a un país
      // de América, el producto va a una dirección de ese país y la comisión a
      // una cuenta de ese país. Envío, registro o cobro nombrando un país de
      // fuera → DIASPORA_03. Y quien dice que vive fuera y pregunta si puede
      // hacerlo → DIASPORA_01, con candado. La cotización no entra: el precio lo
      // pone el pin por país, y la bitácora le recuerda al modelo dónde vive.
      fragmento: 'arsenal_inicial_DIASPORA_03',
      titulo: 'Registro, pagos y envíos desde el exterior — DIASPORA_03',
      porque: 'envío, registro o cobro nombrando un país de fuera',
      cuando: { test: (t: string) => !!lugarExterior(t) && /env[ií]|llega|mand[ae]n|despach|registr|document|papeles|pag(o|an|ar)\b|cobr|cuenta\s+banc/i.test(t) && !/cu[aá]nto\s+(cuesta|vale)|precio/i.test(t) },
    },
    {
      // 23 nov 2026: «¿cuáles son los 16 países?» iba a DIASPORA_01, que no tenía
      // la lista, y el modelo inventó una con Venezuela y Argentina. La lista
      // vive en FREQ_29. Va antes que DIASPORA_01.
      fragmento: 'arsenal_inicial_FREQ_29',
      titulo: 'En qué países — FREQ_29',
      porque: 'pregunta cuáles son los países',
      cuando: { test: (t: string) => /cu[aá]les\s+son\s+(los|esos|las)\s+(16\s+|diecis[eé]is\s+)?pa[ií]ses|en\s+qu[eé]\s+pa[ií]ses|qu[eé]\s+pa[ií]ses\s+(son|est[aá]n|hay|opera|tiene|incluye)/i.test(t) && !/cu[aá]nto\s+(cuesta|vale)|precio/i.test(t) },
    },
    {
      fragmento: 'arsenal_inicial_DIASPORA_01',
      titulo: 'Desde fuera del país natal — DIASPORA_01',
      porque: 'dice que vive fuera y pregunta si puede hacerlo',
      cuando: { test: (t: string) => !!residenciaDeclarada([t]) && /puedo|podr[ií]a|c[oó]mo|funciona|desarroll|hacer|particip|inici|empez|trabaj|negocio|sirve/i.test(t) && !/cu[aá]nto\s+(cuesta|vale)|precio/i.test(t) },
    },
    {
      // 2 nov 2026: «¿por qué con ustedes y no con otro equipo de Gano Excel?».
      // FREQ_14 gana en el vector cuando se pregunta a secas, pero al nombrar a
      // Gano Excel la búsqueda se iba a CIENCIA_04/05 y el modelo compuso sin
      // material («infraestructura», «convencer»). Va antes de WHY_05, porque
      // «¿por qué debería ir con ustedes y no con otro equipo?» también dice «por
      // qué debería». La llave y sus exclusiones → src/lib/puerta-otro-equipo.ts
      fragmento: 'arsenal_inicial_FREQ_14',
      titulo: 'Por qué con nosotros y no con otro equipo — FREQ_14',
      porque: 'compara con otro equipo de Gano Excel',
      cuando: { test: preguntaPorQueConUstedes },
    },
    {
      // 24 ago: «¿por qué uno debería desarrollar este negocio?» recuperaba
      // ADV_OBJ_02 (escrito para quien ya tiene negocio) y de ahí salió «lo
      // demuestra su negocio actual» a alguien que nunca lo dijo. WHY_05 responde
      // en frío, sin perfil. Va antes que DUDAS_01: quien pregunta por qué está
      // validando, aunque diga de paso que tiene dudas.
      // ⚠️ **Se hace a un lado si la persona NOMBRA su situación** (23 sep 2026).
      // Esta puerta responde «en frío, sin perfil», y por eso disparaba también
      // cuando el perfil venía dicho: «ya tengo un negocio propio y me va bien,
      // ¿por qué haría esto?» y «soy independiente, ¿esto para qué me sirve?»
      // recibían el MISMO texto, palabra por palabra, dictado sin que el modelo
      // viera la pregunta. A un empresario se le respondía como si no tuviera
      // negocio. Con el perfil dicho mandan ADV_OBJ_02 y PERFIL_02, que están
      // escritos para cada uno.
      fragmento: 'arsenal_inicial_WHY_05',
      titulo: 'Por qué hacerlo — WHY_05',
      porque: 'pregunta por qué debería hacerlo, sin decir quién es',
      // ⚠️ Y cede ante la COMPARACIÓN con el multinivel (10 oct 2026): «¿por qué
      // esto no es como los multiniveles de antes?» es de NET_01 («qué cambió»);
      // con WHY_05 de material, el modelo compuso «el ingreso dependía de cuántas
      // personas reclutaba».
      cuando: {
        test: (t: string) => RE_PREGUNTA_POR_QUE.test(t) && !declaraPerfil(t) && !RE_COMPARA_CON_MULTINIVEL.test(t),
      },
    },
    {
      // 24 ago: quien dice que tiene dudas está incómodo, no pide argumentos.
      // Una duda con tema («tengo dudas sobre el pago») no entra aquí: es una
      // pregunta y la responde su fragmento.
      fragmento: 'arsenal_inicial_DUDAS_01',
      titulo: 'Tengo dudas — DUDAS_01',
      porque: 'manifiesta dudas sin tema',
      // 4 dic 2026: se suman las formas que la gente usa y el vector no atrapa
      // («no me termina de convencer», «no estoy convencido», «me da desconfianza»,
      // «no me da confianza», «no me cuadra», «estoy indeciso»): medidas contra el
      // corpus, sin puerta caían en OBJ_01 y TECNOLOGIA_01 con cualquier índice.
      cuando: /^(?![\s\S]*(sobre|acerca de|en cuanto a|respecto a|con el|con la|del|de la|de los)\b)[\s\S]*(tengo\s+(muchas\s+|mis\s+|varias\s+|algunas\s+)?dudas|no\s+estoy\s+segur|no\s+me\s+convence|tengo\s+(mis\s+)?reservas|no\s+s[eé]\s+si\s+(esto|es)\s+(sea|es|para)|me\s+genera\s+(dudas|desconfianza)|tengo\s+desconfianza|no\s+me\s+(termina|acaba)\s+de\s+convencer|no\s+estoy\s+convencid|me\s+da\s+desconfianza|no\s+me\s+da\s+confianza|no\s+me\s+cuadra|estoy\s+indecis)/i,
    },
    {
      // 23 ago: «me interesa iniciar, ¿puedo pagar en dos partes?» recibía primero
      // los canales oficiales y al final el «sí». La respuesta a una pregunta
      // cerrada empieza por la respuesta (Director). Va ANTES de FREQ_31.
      fragmento: 'arsenal_inicial_FREQ_32',
      titulo: 'Pagar en partes — FREQ_32',
      porque: 'pregunta si puede pagar en partes',
      cuando: /en\s+(dos|tres|varias)\s+(partes|cuotas|pagos|abonos)|en\s+partes|por\s+partes|(dos|tres)\s+tarjetas|(dividir|repartir|partir|fraccionar)\s+el\s+pago|pagar\s+(una\s+)?(parte|mitad)|a\s+cuotas|financia|abonar\s+(una\s+)?parte/i,
    },
    {
      // 23 ago: desde que FREQ_31 cierra con «¿Seguimos con la activación?», el
      // «sí» a esa pregunta recuperaba FREQ_31 (0.427) en vez de ACTIVACION_01
      // (0.422). La aceptación busca con la oferta del bot, y esta puerta la lee.
      fragmento: 'arsenal_inicial_ACTIVACION_01',
      titulo: 'Proceso de activación — ACTIVACION_01',
      porque: 'acepta seguir con la activación',
      cuando: /seguimos\s+con\s+la\s+activaci[oó]n|coordinamos\s+su\s+activaci[oó]n/i,
    },
    {
      // 23 ago: «¿cómo se calcula el binario?» recuperaba BIN_06 (requisitos) y
      // «¿por qué me pagan por un solo lado?» caía en FREQ_17 (cadencia). Las dos
      // son BIN_11, el párrafo canónico del emparejamiento.
      fragmento: 'arsenal_compensacion_COMP_BIN_11',
      titulo: 'Cómo se calcula el Binario — COMP_BIN_11',
      porque: 'pregunta cómo se calcula o por qué un solo lado',
      cuando: /c[oó]mo\s+(se\s+)?(calcula|liquida|empareja|emparejan)[^.?]{0,25}(binario|regal[ií]a|comisi[oó]n|puntos|lados?|canal)|f[oó]rmula\s+del\s+binario|sobre\s+qu[eé]\s+se\s+aplica|un\s+solo\s+lado|solo\s+(por\s+)?un\s+lado|por\s+un\s+lado|lado\s+(menor|m[aá]s\s+peque[ñn]o|d[eé]bil)|se\s+emparejan\s+los\s+puntos|qu[eé]\s+es\s+emparejar/i,
    },
    {
      // Prueba del Director, 23 ago: «¿puedo pagar en dos partes?» y «¿qué
      // opciones hay para la forma de pago?» derivaban al socio. FREQ_31 existe
      // desde v5.87 y se decide en código: es una pregunta de dinero y no puede
      // depender de que el vector la encuentre.
      fragmento: 'arsenal_inicial_FREQ_31',
      titulo: 'Formas de pago — FREQ_31',
      porque: 'pregunta cómo se paga',
      cuando: /formas?\s+de\s+pago|m[eé]todos?\s+de\s+pago|medios?\s+de\s+pago|c[oó]mo\s+(se\s+)?(pago|paga|se\s+paga|puedo\s+pagar)|pagar\s+(en|con)\s+(dos|tres|partes|cuotas|tarjeta|efectivo|transferencia)|en\s+dos\s+partes|aceptan\s+tarjeta|con\s+tarjeta|en\s+efectivo|por\s+transferencia|a\s+qui[eé]n\s+le\s+pago|d[oó]nde\s+(pago|consigno)|se\s+puede\s+pagar/i,
    },
    {
      // 23 ago: las dos condiciones del GEN5 estaban regadas en tres fragmentos.
      fragmento: 'arsenal_compensacion_COMP_GEN5_09',
      titulo: 'Requisitos del GEN5 — COMP_GEN5_09',
      porque: 'pregunta qué necesita para cobrar el GEN5',
      cuando: /(requisit|condici|necesit|qu[eé]\s+(debo|tengo\s+que)\s+(cumplir|tener|hacer))[^.?]{0,40}(gen[\s.-]?5|bono\s+de\s+(los\s+)?paquetes)|(gen[\s.-]?5|bono\s+de\s+(los\s+)?paquetes)[^.?]{0,40}(requisit|condici|necesit|para\s+cobrar)|con\s+el\s+kit\s+cobro/i,
    },
    {
      // 23 ago: «no entiendo, ¿cómo así una caja a la semana?» — la recompra
      // explicada como ritmo. FREQ_09 dice la cifra; PV_09 dice el ritmo.
      fragmento: 'arsenal_compensacion_COMP_PV_09',
      titulo: 'Una caja a la semana — COMP_PV_09',
      porque: 'pregunta cómo se mantiene activo',
      cuando: /una\s+caja\s+(a\s+la|por)\s+semana|caja\s+semanal|c[oó]mo\s+(me\s+)?(mantengo|me\s+mantengo|sigo|estoy)\s+activ|mantenerme\s+activ|cu[aá]ntas\s+cajas[^.?]{0,30}(mes|activ)|qu[eé]\s+tengo\s+que\s+comprar\s+(cada|a\s+la)\s+semana/i,
    },
    {
      // 23 ago: «¿se pierden los puntos que sobran?» — BIN_09 con la doctrina
      // corregida (se guardan mientras esté activo; sin recompra, se pierden).
      fragmento: 'arsenal_compensacion_COMP_BIN_09',
      titulo: 'Los puntos que sobran — COMP_BIN_09',
      porque: 'pregunta si se pierden los puntos',
      cuando: /(puntos?|cv|volumen)[^.?]{0,30}(se\s+pierden?|se\s+guardan?|se\s+acumulan?|sobran|que\s+sobran|sin\s+emparejar)|(pierdo|pierde|guardan|acumulan)[^.?]{0,20}(puntos|cv)|empiezo\s+desde\s+cero|desde\s+cero\s+cada\s+semana/i,
    },
    {
      // 23 ago: los tres requisitos del Binario, en llano.
      fragmento: 'arsenal_compensacion_COMP_BIN_06',
      titulo: 'Requisitos del Binario — COMP_BIN_06',
      porque: 'pregunta qué necesita para cobrar el Binario',
      cuando: /(requisit|condici|necesit)[^.?]{0,40}(binario|regal[ií]a|ingreso\s+recurrente)|(binario|regal[ií]a)[^.?]{0,40}(requisit|condici|necesit|para\s+cobrar)|cu[aá]ndo\s+no\s+me\s+pagan/i,
    },
    {
      // Decisión del Director, 22 ago 2026: la recomendación de paquete tiene dos
      // tiempos, y el primero es siempre el mismo texto —el que le resulte cómodo,
      // lo importante es iniciar—. FREQ_30 es corto y con candado; la puerta
      // garantiza que llegue aunque "paquete" mande la clasificación a compensación.
      // El segundo tiempo (insiste: "si fuera usted") lo lleva el prompt, así que
      // esas palabras NO abren esta puerta.
      fragmento: 'arsenal_inicial_FREQ_30',
      titulo: 'Qué paquete me recomienda — FREQ_30',
      porque: 'pide una recomendación de paquete',
      // 23 ago: el modelo le pegaba el segundo tiempo («si insiste… el Visionario») al
      // primero. Con candado y sin placeholders, se entrega sin modelo.
      // 3 sep 2026: «Con cuál paquetes me recomiendas iniciar» (prueba del Director)
      // no abría —plural «paquetes» y el verbo DESPUÉS del sustantivo— y el
      // clasificador la mandó a ADV_VAL_03, la defensa del ESP-3 al 17%, dentro del
      // hilo del Kit al 10%. La regex acepta el plural y las dos posiciones del verbo.
      dictar: true,
      // 9 sep 2026: «¿qué me recomiendas hacer?» de Patricia —una pregunta de
      // PRODUCTO, con «productos» y «organismo» en el mismo mensaje— abría esta
      // puerta y recibía «¿con cuál arranca?». Si el mensaje habla de producto,
      // la recomendación no es de paquete.
      // 12 sep 2026: «Me siento cansada cual me recomienda» abrió la puerta y
      // recibió el texto de los paquetes — a alguien que preguntaba qué tomar.
      // Un SÍNTOMA no nombra producto, así que el filtro de arriba no lo veía;
      // ahora también excluye el estado de la persona (cansancio, sueño, estrés)
      // y la fórmula «me siento». Quien cuenta cómo se siente no pide paquete.
      // 14 oct 2026: «¿Cuál me recomienda para tener más energía?» —en la página
      // de productos— abría la puerta: lo que se busca (energía, peso, sabor) es
      // de producto, aunque no nombre ninguno.
      cuando: /^(?![\s\S]*(si fuera|usted cu[aá]l|el mejor|insisto))(?![\s\S]*(producto|caf[eé]|c[aá]psula|bebida|suplemento|jab[oó]n|champ[uú]|organismo|limpieza|tomar|consumir|para (la|el|mi) (salud|piel|cabello|energ)|cansad|cansancio|agotad|fatiga|sin energ[ií]a|desanimad|d[ou]erm|dormir|sue[ñn]o|insomni|estr[eé]s|estresad|me siento|me duele|energ[ií]a|vitalidad|bajar de peso|adelgaz|digesti|defensas|concentra|memoria|entren|gimnasio|sabor|chocolate|cacao|ganoderma))[\s\S]*((recomiend|recomend|aconsej|sugier|sugerir)[a-z]*[^.?]{0,30}(paquete|esp|cu[aá]l)|(paquetes?|esp-?\d?)[^.?]{0,30}me\s+(recomiend|recomend|aconsej|sugier)|(qu[eé]|cu[aá]l)\s+(paquetes?\s+)?me\s+(recomiend|recomend|aconsej|conviene|sugier)|con\s+cu[aá]l\s+(empiezo|arranco|inicio|empezar|arrancar|iniciar|me conviene|deber[ií]a)|cu[aá]l\s+(paquete\s+)?(me\s+)?conviene)/i,
    },
    {
      // Prueba del Director, 22 ago: "me interesa iniciar, ¿hay una opción menor
      // al paquete ESP-1?" — el Kit de Inicio vive en arsenal_12_niveles y desde
      // esa pregunta no ganaba el vector (INV_01 sexto, 0.451); con "paquete" y
      // "esp1" en el texto la clasificación iba a compensación y devolvía la
      // composición del ESP-1. Decisión del Director: los tres paquetes
      // empresariales son la entrada estándar, y el Kit es la opción menor válida
      // cuando la piden. INV_00 es corto y dice las dos cosas.
      fragmento: 'arsenal_12_niveles_INV_00',
      titulo: 'Opción menor al ESP-1 — Kit de Inicio — INV_00',
      porque: 'pide una opción menor al paquete',
      // «inversión» sumada el 29 ago 2026: «¿hay una inversión menor?» caía en
      // compensación y el modelo componía con dos salidas.
      // «opción DE menor inversión» / «menor inversión» (adjetivo antes del
      // sustantivo) no abrían la puerta — 29 ago, el modelo compuso desde
      // compensación y el Flow salió en la pantalla de paquetes.
      cuando: /(opci[oó]n|algo|paquete|plan|forma|inversi[oó]n|entrada)\s+(de\s+)?(m[aá]s\s+)?(menor|peque[ñn]|econ[oó]mic|barat|b[aá]sic|sencill)|(menor|m[aá]s\s+baja|m[aá]s\s+peque[ñn]a)\s+inversi[oó]n|de\s+menor\s+(inversi[oó]n|valor|precio|costo)|m[aá]s\s+(econ[oó]mic|barat)[oa]s?\s+que|menos\s+(de|que)\s+(el\s+)?(paquete|esp|900|novecientos)|no\s+(me\s+)?alcanza\s+para\s+el\s+paquete|empezar\s+con\s+menos/i,
    },
    {
      // Prueba del Director, 19 ago: "¿le explico cómo se inicia con este
      // paquete?" → "sí" produjo tres formas de arrancar inventadas. FREQ_03
      // (los tres paquetes) le gana a ACTIVACION_01 por centésimas, y con el
      // candado solitario devuelve la lista a quien ya eligió uno.
      fragmento: 'arsenal_inicial_ACTIVACION_01',
      titulo: 'Proceso de activación — ACTIVACION_01',
      porque: 'proceso con paquete ya elegido',
      cuando: /(c[oó]mo\s+(se\s+)?(inici|empie|arranc|activ)|cu[aá]l(es)?\s+(es|son)\s+(el|los)\s+(proceso|paso)|qu[eé]\s+pasos|proceso\s+(de|para))[^.?]{0,40}(con\s+(este|ese|el)\s+(paquete|esp|inicial|empresarial|visionario)|con\s+el\s+paquete|ya\s+(eleg[ií]|escog[ií]))|ya\s+(eleg[ií]|escog[ií])[^.?]{0,40}(proceso|paso|c[oó]mo\s+(sigo|inici|empie|arranc|activ))/i,
    },
    {
      // Prueba del Director, 19 ago: a un independiente se le respondió con el
      // villano del empleado —recorte, reestructuración, decisiones de otra
      // oficina—, porque WHY_03 comparte el "ya me va bien" y está escrita para
      // quien vive de un salario.
      //
      // ⚠️ **Esa puerta cubría a DOS personas distintas y las mandaba al mismo
      // sitio** (23 sep 2026). Hoy cada una tiene su respuesta, así que se parte
      // en dos: el empresario tiene un techo de operación, el independiente
      // tiene un techo de horas, y no se les habla igual. Lo destapó repetir la
      // pregunta contra producción: la puerta ganaba y el fragmento nuevo, que
      // en el vector va 0.701 contra 0.544, no llegaba nunca.
      fragmento: 'arsenal_avanzado_ADV_OBJ_02',
      titulo: 'Ya tengo un negocio — ADV_OBJ_02',
      porque: 'ya tiene negocio propio o se declara empresario',
      // ⚠️ Preguntar si ESTO es un negocio propio no es tener uno (20 oct 2026):
      // el video del día 44 dice «aquí no hay jefes», y «¿o sea es como un
      // negocio propio?» recibía el candado del empresario, que da por hecho un
      // negocio que funciona. Sin la puerta la gana FREQ_10 (0.600), que explica
      // la diferencia con un negocio tradicional.
      cuando: { test: (t: string) =>
        /\b(mi|un)\s+(negocio|empresa|emprendimiento)\s+(propio|propia)\b|\bnegocio\s+propio\b|\bya\s+tengo\s+(mi|un)\s+(negocio|empresa|local|emprendimiento)\b|\btengo\s+mi\s+(negocio|empresa|local)\b|\bsoy\s+(comerciante|empresari[oa])\b/i.test(t)
        && !(/\b(es|ser[ií]a|sea|vendr[ií]a\s+a\s+ser)\s+(como\s+)?(un|mi|su)\s+(propio\s+)?(negocio|empresa)\b/i.test(t) && !/\b(tengo|manejo|mont[eé])\b/i.test(t))
        // ⚠️ QUERER tener un negocio propio no es tenerlo (23 nov 2026, auditoría
        // del día 77): «lo de tener el negocio propio, ¿cómo funciona?» recibía
        // «Usted ya logró que su negocio funcione». Se hace a un lado salvo que
        // la persona diga que ya lo tiene o lo maneja.
        && !(/\b(tener|montar|crear|armar|hacer|empezar|iniciar|abrir)\s+(el|un|su|mi)?\s*(propio\s+)?negocio(\s+propio)?\b/i.test(t) && !/\b(ya\s+tengo|tengo\s+mi|tengo\s+un|manejo|mi\s+negocio\s+(va|me\s+va|funciona))\b/i.test(t)) },
      // Se entrega literal con envoltura (24 sep 2026): ver `queswa-envoltura.ts`.
      dictar: true,
    },
    {
      // ⚠️ **La cifra que el pitch deck imprime en pantalla** (23 sep 2026). El
      // clasificador acierta el arsenal —el patrón «103 millones» manda a los 12
      // Niveles— pero dentro del arsenal el vector elegía mal: `NIVELES_01`, que
      // es la respuesta canónica y está bajo candado, quedaba en el puesto 4 con
      // 0.297, bajo el umbral. Así que el modelo componía, y en producción salió
      // «cada PERSONA que ENTRA a su sistema»: dos términos retirados en una sola
      // frase, a la pregunta que el deck induce.
      //
      // La respuesta ya existía y ya cumple —«usted conecta mínimo dos
      // distribuidores», «8.190 distribuidores consumiendo»—; lo que faltaba era
      // que llegara. Por la cadena del ingreso recurrente sí llegaba (WHY_04
      // ofrece la estrategia y el «sí» la dicta); preguntándola directo, no.
      fragmento: 'arsenal_12_niveles_NIVELES_01',
      titulo: 'Los 12 Niveles — NIVELES_01',
      porque: 'pregunta por el plan de los $103 millones',
      cuando: /103\s*(millones|194|\.194)|(plan|estrategia|c[oó]mo\s+funcionan?)[^.?]{0,30}(12|doce)\s*niveles|(12|doce)\s*niveles[^.?]{0,30}(plan|estrategia|c[oó]mo)|duplicaci[oó]n\s*2\s*[x×]\s*2/i,
    },
    {
      // El independiente y el freelance: su techo son sus horas, no la
      // operación. `PERFIL_02` (arsenal v6.44) está escrita para él.
      fragmento: 'arsenal_inicial_PERFIL_02',
      titulo: 'Independiente y freelance — PERFIL_02',
      porque: 'se declara independiente o freelance',
      cuando: /\bsoy\s+(independiente|freelance|freelancer)\b|\btrabajo\s+(por\s+mi\s+cuenta|por\s+proyectos|independiente)\b|\bcomo\s+independiente\b/i,
      // Se entrega literal con envoltura (24 sep 2026): ver `queswa-envoltura.ts`.
      dictar: true,
    },
    {
      // Prueba de 40 preguntas, 19 ago: "ya tuve código de Gano Excel antes"
      // recuperaba FREQ_05 (la herencia del código) y NET_02 no aparecía en el
      // top 6. La respuesta fue de tres líneas y terminó preguntando "¿qué lo
      // trae de vuelta?" a alguien que traía la mitad del camino andado.
      fragmento: 'arsenal_inicial_NET_02',
      titulo: 'Ya fue distribuidor de Gano Excel — NET_02',
      porque: 'ya tuvo código de Gano',
      // «Yo me inscribí en una ocasión pero no desarrollé el negocio» (Eduardo,
      // 29 sep 2026) también es esto: ver RE_YA_SE_INSCRIBIO en el conductor.
      cuando: { test: (t: string) => /(ya\s+)?(tuve|ten[ií]a|fui|estuve|hice)[^.?]{0,30}(c[oó]digo|distribuidor|gano\s*excel)|reactivar\s+(mi\s+)?c[oó]digo|c[oó]digo\s+(viejo|antiguo|inactivo)|volver\s+a\s+(activar|entrar)[^.?]{0,20}gano/i.test(t) || RE_YA_SE_INSCRIBIO.test(t) },
    },
    {
      // Prueba del Director, 20 ago: el "sí" a "¿le muestro las tres formas de
      // empezar?" busca con esa pregunta, y el vector le da EAM_02 (0.649) sobre
      // FREQ_03 (0.581). Sin el candado de FREQ_03 en el contexto, el modelo
      // inventó tres "Kit" con una tarifa del 13% que no existe — y hasta un
      // teatro de "— buscando en arsenal —" entre etiquetas que él mismo se
      // fabricó. Las tres formas de empezar SON FREQ_03; se decide en código.
      fragmento: 'arsenal_inicial_FREQ_03',
      // Cuatro desde el 6 oct 2026 (el Kit al final): la puerta abre con las dos.
      titulo: 'Las cuatro formas de empezar — FREQ_03',
      porque: 'pide las formas de empezar',
      // Y la oferta de VER los paquetes en cualquier redacción —la del modelo
      // incluida—: ver RE_OFERTA_VER_PAQUETES en el conductor (Eduardo, 29 sep).
      // Y con el número en cifra: Aldo (6 oct 2026) escribió «muestrame las 4
      // formas de empezar», la puerta pedía la palabra, y el modelo compuso las
      // formas al revés de lo decidido (el Kit primero, con su 10 %, sin precios).
      cuando: { test: (t: string) => /(tres|cuatro|3|4)\s+formas\s+de\s+(empezar|entrar|arrancar|iniciar|inicio)|(tres|3)\s+(paquetes|niveles)\s+de\s+inicio/i.test(t) || RE_OFERTA_VER_PAQUETES.test(t) },
    },
    {
      // Guion 2, 20 ago (turno 2): "¿esto es de meter gente como omnilife?" —
      // la marca la atrapaba NET_01 (sin candado) y el modelo freestyleó "dos
      // fuentes de ingreso" con frase que el guardarraíl bloquea. La pregunta
      // real es la de FREQ_20, cuyo argumento es la aritmética: mil registrados
      // que no consumen dan cero. Va ANTES de la puerta de marcas a propósito.
      fragmento: 'arsenal_inicial_FREQ_20',
      titulo: 'Pagan por producto, no por inscribir — FREQ_20',
      porque: 'pregunta si se paga por meter gente',
      cuando: /(meter|inscribir|anotar|reclutar|afiliar)[^.?]{0,15}(gente|personas?|amigos)|pagan?\s+por\s+(meter|inscribir|reclutar|traer)|entre\s+m[aá]s\s+(gente|personas)\s+meta|es\s+de\s+meter/i,
    },
    {
      // Guion 2, 20 ago (turno 10): "¿qué descuento le dan?" (a la esposa que
      // solo quiere consumir) → el modelo derivó al socio "porque varía por
      // país", teniendo CLIENTE_VIP_01 con el dato: 25% de ahorro. El descuento
      // del cliente es una de las preguntas que más cierra — no se deriva.
      fragmento: 'arsenal_inicial_CLIENTE_VIP_01',
      titulo: 'Cliente VIP — CLIENTE_VIP_01',
      porque: 'pregunta el descuento del cliente',
      cuando: /descuento[^.?]{0,30}(vip|cliente|le dan|recibe)|cliente\s+(vip|preferencial)[^.?]{0,30}(descuento|ahorr|precio)|cu[aá]nto\s+ahorra|qu[eé]\s+descuento/i,
    },
    {
      // «¿Para qué sirven los productos?» es una pregunta de BENEFICIO, no de
      // negocio (Director, 28 oct 2026): recibía WHY_PROD_01 dictado —«Vamos al
      // punto, porque ningún modelo funciona si el producto no rota»— y se iba a
      // la recompra. Va a CIENCIA_03, la respuesta aprobada que lo cuenta por la
      // experiencia y los momentos del día. Va ANTES de WHY_PROD_01. La salud la
      // ataja antes el guardarraíl de entrada.
      fragmento: 'catalogo_productos_CIENCIA_03',
      titulo: 'Para qué sirven los productos — CIENCIA_03',
      porque: 'pregunta para qué sirven los productos',
      cuando: /^(?![\s\S]*(paquete|esp-?\s?[123]|kit|negocio|ganar|salud|enferm))[\s\S]*((para qu[eé] (sirven|son( buenos)?)|qu[eé] beneficios? (tienen|traen|dan))[^.?]{0,25}(los |sus |estos |todos los )?productos|beneficios de (los |sus )?productos)/i,
      dictar: true,
    },
    {
      // «El jabón» y «el chocolate» tienen dos productos cada uno (auditoría, 28
      // oct 2026): «¿para qué sirve el jabón?» recuperaba la tabla entera de
      // cuidado personal (con candado, sale sola) y «¿para qué sirve el
      // chocolate?» solo el Schokolade. PERS_03 y BEB_10 son la puerta y nombran
      // al hermano en una frase. Quien nombra uno en particular (transparente,
      // schokolade, shoko) sigue al vector.
      fragmento: 'catalogo_productos_PERS_03',
      titulo: 'El jabón — PERS_03',
      porque: 'pregunta por «el jabón» sin decir cuál',
      cuando: /^(?![\s\S]*(transparente|papaya|cara|facial|salud|enferm|foto|imagen))[\s\S]*(para qu[eé] sirve|qu[eé] (tal|hace)|c[oó]mo es|h[aá]bleme de|qu[eé] tiene)[^.?]{0,12}\bel jab[oó]n\b/i,
      dictar: true,
    },
    {
      fragmento: 'catalogo_productos_BEB_10',
      titulo: 'El chocolate — BEB_10',
      porque: 'pregunta por «el chocolate» sin decir cuál',
      cuando: /^(?![\s\S]*(schokolade|schokoladde|shoko|suizo|mocha|moka|salud|enferm|foto|imagen))[\s\S]*(para qu[eé] sirve|qu[eé] (tal|hace)|c[oó]mo es|h[aá]bleme de|qu[eé] tiene)[^.?]{0,12}\bel chocolate\b/i,
      dictar: true,
    },
    {
      // «¿Cuál es mejor, el Excellium o las cápsulas de Ganoderma?» recuperaba la
      // tabla de suplementos (con candado) y no comparaba. SUP_04 trae la
      // diferencia —micelio joven frente al cuerpo maduro—; el modelo compone con
      // ella, sin dictado.
      fragmento: 'catalogo_productos_SUP_04',
      titulo: 'Excellium frente a las cápsulas de Ganoderma — SUP_04',
      porque: 'compara el Excellium con las cápsulas de Ganoderma',
      cuando: /^(?![\s\S]*(salud|enferm|foto|imagen))[\s\S]*(excell?ium|exelium)[\s\S]{0,60}(c[aá]psulas de ganoderma|ganoderma puro|las de ganoderma)|(c[aá]psulas de ganoderma|ganoderma puro)[\s\S]{0,60}(excell?ium|exelium)/i,
    },
    {
      // «¿Por qué no hacer dropshipping?» (auditoría, 29 oct 2026): VS_01 no tiene
      // candado y el modelo la componía con «En dropshipping usted paga…» o «sea
      // dropshipping, Amazon…», que `detectarModeloInventado` lee como propuesta:
      // 4 de 4 respuestas de prueba (web y WhatsApp) terminaban en la correctiva
      // genérica en vez de la comparación. VS_01 tal cual pasa el filtro (todo
      // contraste: «Comparado con el dropshipping»), así que se dicta. Quien
      // pregunta si PUEDE vender por esos canales es otra pregunta y sigue al vector.
      fragmento: 'arsenal_inicial_VS_01',
      titulo: 'Dropshipping, Amazon FBA o e-commerce — VS_01',
      porque: 'compara con el dropshipping, Amazon FBA o vender por internet',
      cuando: /^(?![\s\S]*(salud|enferm|foto|imagen|\bpuedo (vender|hacer|montar|usar)|se puede (vender|hacer)|permit))[\s\S]*(drop ?shipp?ing|amazon fba|\bfba\b|(por qu[eé] no|en qu[eé] se diferencia|diferencia|mejor que|\bvs\.?\b|versus|en vez de|comparad|distint)[^?]{0,60}(e-?commerce|tienda (en l[ií]nea|virtual|online|propia)|vend\w* por internet|venta por internet|amazon|mercado ?libre)|(e-?commerce|vend\w* por internet|tienda (en l[ií]nea|virtual|online))[^?]{0,40}(diferencia|mejor|por mi cuenta))/i,
      dictar: true,
    },
    {
      // Prueba del Director, 21 ago: "¿para qué sirven los productos?" y "¿dónde
      // puedo ver todos los productos?" recuperaban WHY_PROD_01 —con candado— y
      // el modelo componía igual: inventó una taxonomía de tres familias, llamó
      // a la línea "el consumo diario" (la comparación con el estante del
      // supermercado, puesta por nosotros justo antes del precio) y la situó en
      // "la medicina oriental", que la mueve al estante del medicamento. Ninguna
      // de las dos frases existe en el corpus. La respuesta está escrita: se
      // entrega sin margen para componer.
      fragmento: 'arsenal_inicial_WHY_PROD_01',
      titulo: 'Qué productos son — WHY_PROD_01',
      porque: 'pregunta general por los productos',
      // 24 sep 2026: «Qué productos son los que venden» (prueba del Director) no
      // abría —el sustantivo va antes del verbo— y el modelo armó el catálogo con
      // la lista de un PAQUETE: tres líneas, el C'Real y el Reskine donde no van,
      // sin Luvoco ni Excellium. Se suman las formas con «productos» adelante;
      // lo que trae un paquete sigue yendo a su tabla.
      cuando: /^(?![\s\S]*(paquete|esp-?\s?[123]|kit|trae|incluye|viene))[\s\S]*((qu[eé] son|cu[aá]les son|d[oó]nde (puedo )?ve[or]|mu[eé]streme|qu[eé] venden)[^.?]{0,25}(los |sus |todos los )?productos|qu[eé] es lo que venden|h[aá]bleme de los productos|qu[eé] productos\s+(son|venden|manejan|tienen|ofrecen|hay)|cu[aá]les\s+productos|productos\s+(que\s+)?(venden|manejan|ofrecen))/i,
      // Se entrega literal con envoltura (24 sep 2026): ver `queswa-envoltura.ts`.
      dictar: true,
    },
    {
      // Las cuatro líneas (24 sep 2026). A «Me hablaste de las bebidas, esperé
      // que me hablaras de ellas» el vector trajo fichas sueltas y el modelo
      // dio 4 de las 9, bajo un nombre inventado («línea GanoCafé»). Cada línea
      // tiene su tabla con candado; quien nombra la línea EN COLECTIVO la recibe.
      // Lo individual («el café clásico», «las cápsulas de ganoderma») sigue al
      // pin de producto, y la salud la ataja antes el guardarraíl de entrada.
      fragmento: 'catalogo_productos_BEB_01',
      titulo: 'Las bebidas — BEB_01',
      porque: 'pregunta por la línea de bebidas',
      cuando: /^(?![\s\S]*(sirve[n]? para|salud|enferm|foto|imagen))[\s\S]*\b(las|sus|qu[eé]|cu[aá]les)\s+(son\s+las\s+)?bebidas\b|l[ií]nea\s+de\s+(las\s+)?bebidas|h[aá]bl\w*\s+de\s+las\s+bebidas/i,
      dictar: true,
    },
    {
      fragmento: 'catalogo_productos_SUP_01',
      titulo: 'Los suplementos — SUP_01',
      porque: 'pregunta por la línea de suplementos',
      cuando: /^(?![\s\S]*(sirve[n]? para|salud|enferm|foto|imagen))[\s\S]*\b(los|sus|qu[eé]|cu[aá]les)\s+(son\s+los\s+)?suplementos\b|l[ií]nea\s+de\s+(los\s+)?suplementos/i,
      dictar: true,
    },
    {
      fragmento: 'catalogo_productos_PERS_01',
      titulo: 'Cuidado personal — PERS_01',
      porque: 'pregunta por la línea de cuidado personal',
      cuando: /^(?![\s\S]*(sirve[n]? para|salud|enferm|foto|imagen))[\s\S]*\b(l[ií]nea|productos)\s+de\s+cuidado\s+personal\b|\b(qu[eé]|cu[aá]les)\s+(productos\s+)?de\s+cuidado\s+personal/i,
      dictar: true,
    },
    {
      fragmento: 'catalogo_productos_LUV_01',
      titulo: 'Luvoco — LUV_01',
      porque: 'pregunta por la línea Luvoco',
      cuando: /^(?![\s\S]*(foto|imagen))[\s\S]*\bl[ií]nea\s+luvoco\b|\b(qu[eé]|cu[aá]les)\s+(son\s+)?(los\s+productos\s+)?(de\s+)?luvoco\b|\bqu[eé]\s+es\s+(el\s+)?luvoco\b/i,
      dictar: true,
    },
    {
      // Prueba conversacional, 20 ago (turno 15, corrida 3): "¿cada cuánto
      // pagan?" recuperaba COMP_PV_03 — un fragmento en formato de notas
      // internas que imprimió "**Concepto Nuclear:**" y una tabla de ciclos de
      // enero congelados en el chat. FREQ_17 es la respuesta de pagos de cara
      // al prospecto. (COMP_PV_03 queda pendiente de revisión del Director: su
      // desfase de dos semanas no coincide con la corrección del 17 ago.)
      fragmento: 'arsenal_inicial_FREQ_17',
      titulo: 'Cómo pagan las comisiones — FREQ_17',
      porque: 'pregunta la cadencia del pago',
      cuando: /cada\s+cu[aá]nt[oa]\s+(me\s+)?(pagan?|liquidan?|consignan?)|cu[aá]ndo\s+(me\s+)?pagan|qu[eé]\s+d[ií]as?\s+pagan?|con\s+qu[eé]\s+frecuencia\s+(pagan?|liquidan?)|cada\s+cu[aá]ndo\s+pagan?/i,
    },
    {
      // Prueba conversacional, 20 ago (turno 8): el "sí" a "¿le muestro cómo se
      // gana con este paquete?" no matcheaba ninguna oferta de ejemplo, el
      // vector devolvía COMP_GEN5_04 sin candado, y el modelo compuso "dos
      // velocidades / ingreso inmediato" — léxico retirado que el guardarraíl
      // bloquea, así que la persona recibía la respuesta correctiva en lugar de
      // una respuesta. La doctrina es COMP_MODELO_01: la primera respuesta
      // sobre ganancias, sin cifras. (El pin de renta sigue mandando cuando la
      // oferta fue "¿quiere ver cómo se gana?" — el bypass corre antes.)
      fragmento: 'arsenal_compensacion_COMP_MODELO_01',
      titulo: 'Cómo se gana — COMP_MODELO_01',
      porque: 'cómo se gana con el paquete',
      cuando: /c[oó]mo se gana con (este|ese|el|un) (paquete|esp)|le (muestro|explico) c[oó]mo se gana\b/i,
    },
    {
      // Prueba del Director, 20 ago: el "sí" a "¿le explico cómo se ve el día a
      // día?" recuperaba WHY_02 con candado —que va solo— y el modelo compuso un
      // paso a paso propio que remató con "cobrar cada viernes" encadenado a dos
      // acciones simples: la forma exacta de la promesa de ingreso que Meta
      // sanciona. El día a día ES EAM_01 (Compartir · Recibir, con candado).
      fragmento: 'arsenal_inicial_EAM_01',
      titulo: 'El día a día — EAM_01',
      porque: 'pregunta por el día a día',
      // 24 sep 2026: «Qué debo hacer yo» ESCRITO (no con el botón de la apertura)
      // se iba al vector, y el modelo compuso un método de dos pasos con «hacer
      // su pedido mensual» como segunda acción. Las dos acciones son Compartir y
      // Recibir, y las dicta EAM_01. Solo la pregunta sola: «¿qué debo hacer
      // para inscribirme?» es otra cosa.
      cuando: /d[ií]a\s+a\s+d[ií]a|mi\s+d[ií]a\s+(como|de)\s+(socio|due[ñn]o)|rutina\s+(diaria|del?\s+negocio)|^\s*[¿]?\s*(y\s+)?qu[eé]\s+(debo|tengo\s+que|tendr[ií]a\s+que|me\s+toca(r[ií]a)?)\s+hacer(\s+yo)?\s*[?!.]*\s*$|^\s*[¿]?\s*(y\s+)?qu[eé]\s+(har[ií]a|hago)\s+yo\s*[?!.]*\s*$|cu[aá]l\s+(ser[ií]a|es)\s+mi\s+(trabajo|papel|rol|parte)\b/i,
      // Se entrega literal con envoltura (24 sep 2026): ver `queswa-envoltura.ts`.
      dictar: true,
    },
    {
      // Prueba de 40 preguntas, 19 ago: "ya estuve en un multinivel y no me fue
      // bien" recuperaba STORY_03 —la historia de Luis, con candado, que va
      // sola— y NET_01 quedaba tercera. Sin la respuesta, el modelo compuso: le
      // habló de "reclutar", palabra retirada, en la objeción donde más pesa.
      fragmento: 'arsenal_inicial_NET_01',
      titulo: 'Ya hizo mercadeo en red — NET_01',
      porque: 'viene de otro multinivel',
      // Las MARCAS también entran aquí (20 ago): a "¿esto es como Herbalife?" el
      // modelo compuso una acusación con demandas y una multa de la FTC — hablar
      // mal de un competidor real, con "reclutamiento" incluido, es justo lo que
      // la doctrina prohíbe. NET_01 responde el frame correcto: qué cambió, sin
      // atacar a nadie.
      cuando: /(ya\s+)?(estuve|hice|trabaj[eé]|particip[eé]|met[ií])[^.?]{0,30}(multinivel|mercadeo\s+en\s+red|network\s*marketing|mlm|red\s+de\s+mercadeo)|(multinivel|mlm|mercadeo\s+en\s+red)[^.?]{0,30}(no\s+me\s+fue|me\s+fue\s+mal|no\s+funcion|fracas)|ya\s+hago\s+(multinivel|mercadeo\s+en\s+red)|(estuve|hice|trabaj[eé]|particip[eé]|met[ií]|fui|soy|estoy|vendo|vend[ií]a?|tengo\s+c[oó]digo)[^.?]{0,30}(herbalife|amway|omnilife|4\s*life|fuxion|oriflame|yanbal|i[nm]munotec|tiens|\bdxn\b)/i,
    },
    {
      // 10 oct 2026: la COMPARACIÓN con la categoría —«¿en qué se diferencia de
      // un multinivel?», «¿es mejor que un multinivel?», «¿en qué cambia frente a
      // Herbalife?»— es de NET_01 («qué cambió»), como lo era antes de FREQ_40.
      // Por vector la ganaba FREQ_40, cuyo «Sí.» no responde una diferencia; y
      // con solo ese material el modelo rellenaba la diferencia con «perseguir
      // personas» y hablaba del competidor. Sin `dictar`: NET_01 es material.
      fragmento: 'arsenal_inicial_NET_01',
      titulo: 'Compara con el multinivel — NET_01',
      porque: 'compara con el multinivel',
      cuando: RE_COMPARA_CON_MULTINIVEL,
    },
    {
      // 10 oct 2026 (Director): «¿esto es multinivel?» es la PREGUNTA por la
      // categoría y se responde con un «sí» — FREQ_40, con candado. Hasta hoy caía
      // en FREQ_13 («Es legal…», con la pirámide nombrada a quien no la traía) y
      // «¿es de esas redes de mercadeo?» en NET_01 (para quien YA lo hizo). Las
      // marcas sueltas («¿esto es como Herbalife?») vienen aquí desde la misma
      // fecha: FREQ_40 responde que sí, es el mismo modelo, sin hablar mal de
      // nadie. Va DESPUÉS de NET_01 a propósito: quien dice «ya estuve» o «trabajé
      // en Herbalife» es de NET_01. La expresión vive en el conductor.
      fragmento: 'arsenal_inicial_FREQ_40',
      titulo: '¿Esto es multinivel? — FREQ_40',
      porque: 'pregunta si es multinivel',
      cuando: RE_PREGUNTA_ES_MULTINIVEL,
      dictar: true,
    },
  ];

async function consultarArsenalHibrido(query: string, userMessage: string, maxResults = 1, tenantId = 'creatuactivo_marketing', mensajeCrudo = '', pageContext = '', yaServidos: readonly string[] = [], textosPrevios: readonly string[] = [], consultaParafraseada = false) {
  // El socio recibe el directorio de sedes (FREQ_34) y el prospecto no: la
  // caché no puede mezclar a los dos.
  // ⚠️ Lo ya servido entra en la CLAVE del caché: el resultado filtrado es de
  // ESTE hilo, y sin esto la siguiente persona con la misma consulta heredaría
  // la exclusión de otro.
  const cacheKey = `hibrido_${pageContext === 'whatsapp_socio' ? 'socio_' : ''}${query.toLowerCase()}${yaServidos.length ? `__srv_${[...yaServidos].sort().join('|')}` : ''}${textosPrevios.length ? `__txt_${textosPrevios.length}_${(textosPrevios[textosPrevios.length - 1] || '').length}` : ''}`;

  // Las puertas van primero: son la decisión más barata y la que no puede fallar.

  // ⚠️ La puerta NO puede exigir que el clasificador ya haya acertado: existe
  // precisamente porque el enrutamiento falla. "Ya tengo un negocio propio y me
  // va relativamente bien" se va por vector a arsenal_avanzado (0.581), así que
  // condicionarla a `arsenal_inicial` la dejaba sin ejecutarse nunca.
  //
  // Tampoco se excluye el catálogo (21 ago): "¿dónde puedo ver todos los
  // productos?" se clasifica como catálogo, la puerta se saltaba, y el modelo
  // compuso una cuarta línea que no existe —"cuidado del hogar"— y ofreció
  // enviar un catálogo que no puede enviar. Cada regex de la tabla es
  // específica, así que abrirla a todo no secuestra nada: verificado con "para
  // qué sirve el Cordygold" y "cuáles son los suplementos", que siguen de largo.
  {
    // ⚠️ Las puertas se evalúan sobre la consulta reescrita Y sobre el mensaje
    // CRUDO (20 ago 2026). El CQR ancla la consulta para el vector, pero al
    // reescribir puede borrar justo las palabras que abren la puerta: a "¿esto
    // es de meter gente como omnilife?" le quitó "meter gente" y "omnilife", la
    // puerta no disparó, y el modelo compuso con "reclutamiento" adentro. Las
    // palabras de la persona son la llave — la paráfrasis de un modelo no puede
    // costarla.
    //
    // ⚠️ Pero una puerta DICTADA no se abre con la paráfrasis (5 nov 2026). El
    // CQR también AGREGA palabras, y las toma de la respuesta anterior de
    // Queswa: «y para la vitalidad, la energía» salió reescrita como «Productos
    // Ganoderma para vitalidad y energía del día a día», la puerta de EAM_01
    // leyó «día a día» y le dictó el video del negocio a alguien que preguntaba
    // por un producto. Una puerta dictada entrega un texto literal sin que el
    // modelo vea la pregunta, así que la llave tiene que ser de la persona: su
    // mensaje, o un ancla determinística (la oferta que aceptó con un «sí», la
    // intención de video), que no pasan por el CQR. Las no dictadas siguen
    // leyendo la reescrita: ahí el modelo ve la pregunta y responde.
    const puerta = PUERTAS_INICIAL.find(p =>
      (p.cuando.test(userMessage) && !(p.dictar && consultaParafraseada))
      || (mensajeCrudo && p.cuando.test(mensajeCrudo)));
    if (!puerta && consultaParafraseada) {
      const descartada = PUERTAS_INICIAL.find(p => p.dictar && p.cuando.test(userMessage));
      if (descartada) console.log(`🚪 [Puerta] ${descartada.fragmento} solo la abría la paráfrasis del CQR — no se dicta`);
    }
    if (puerta) {
      const allFragments = await getArsenalFragments(tenantId);
      const frag = allFragments.find(f => f.category === puerta.fragmento);
      if (frag) {
        console.log(`🚪 [Puerta] ${puerta.porque} → ${puerta.fragmento} directo`);
        const result = [{
          id: puerta.fragmento,
          title: puerta.titulo,
          content: frag.content,
          category: 'arsenal_inicial',
          metadata: { is_fragment_result: true, fragment_count: 1, fragment_categories: [puerta.fragmento], dictar: !!puerta.dictar },
          source: '/knowledge_base/arsenal_inicial.txt',
          search_method: 'puerta_directa'
        }];
        // ⚠️ El resultado de una puerta NO va al caché (23 nov 2026). La clave
        // del caché es la consulta reescrita, y la puerta la abre el mensaje de
        // la persona: «hola cuánto cuesta lo del negocio» quedó reescrita igual
        // que «lo de tener el negocio propio», heredó del caché la puerta de
        // ADV_OBJ_02 y recibió dictado el texto del empresario sin que su
        // mensaje la abriera. La puerta se evalúa antes del caché, así que
        // guardarla no ahorra nada.
        return result;
      }
      console.warn(`⚠️ [Puerta] ${puerta.fragmento} no está en los fragmentos — se sigue con búsqueda normal`);
    }
  }


  const cached = searchCache.get(cacheKey);
  if (cached && (Date.now() - cached.timestamp) < CACHE_TTL) {
    console.log('Cache hit híbrido:', query);
    return cached.data;
  }

  // ============================================================================
  // PASO -1: EXPANSIÓN DE OPCIONES DEL MENÚ INICIAL (a, b, c, d) + CHIPS QUESWA
  // ============================================================================
  // Cuando el usuario responde "a", "b", "c" o "d" al menú inicial (legacy), o hace
  // clic en uno de los 4 chips canónicos del saludo Queswa, expandimos el mensaje
  // para que la búsqueda vectorial recupere el fragmento canónico correcto.
  // Sin esta expansión, los chips con frases premium ("Quiero entender la lógica...")
  // no recuperan WHY_02 — el modelo improvisa y pierde el formato Markdown.
  // Las claves sueltas 'a'..'d' del menú por letras se retiraron el 7 ago 2026:
  // eran del saludo web viejo, y la de 'a' expandía al "reto de los 12 días" —
  // un funnel ELIMINADO en julio. En WhatsApp la gente sí contesta con una letra
  // suelta, y esa letra la mandaba a buscar doctrina de un producto muerto.
  const menuExpansion: Record<string, string> = {
    ...QUESWA_QUICK_REPLIES_EXPANSION,
  };

  const trimmedMessage = userMessage.trim().toLowerCase();
  let expandedMessage = userMessage;

  if (menuExpansion[trimmedMessage]) {
    expandedMessage = menuExpansion[trimmedMessage];
    console.log(`🔄 [MenuExpansion] "${trimmedMessage}" → "${expandedMessage}"`);
  }

  // ============================================================================
  // PASO 0: CLASIFICACIÓN — Patrones primero (0ms), Voyage AI solo si es necesario
  // ============================================================================
  // ⚡ OPTIMIZACIÓN LATENCIA: el pattern matcher cubre ~80% de los casos comunes
  // (saludos, preguntas de precio, objeciones frecuentes) en 0ms.
  // Solo se llama a Voyage AI cuando los patrones no resuelven la ruta.
  let documentType: string | null = null;

  // Cortocircuito: patrones rápidos primero
  documentType = clasificarDocumentoHibrido(expandedMessage);
  if (documentType) {
    console.log(`📋 [Patterns] Clasificación rápida (0ms): ${documentType}`);
  }

  // Solo si los patrones no resolvieron, usar Voyage AI
  if (!documentType) {
    try {
      documentType = await clasificarDocumentoVectorial(expandedMessage, tenantId);
      if (documentType) {
        console.log(`🧠 [VectorSearch] Clasificación vectorial: ${documentType}`);
      }
    } catch (error) {
      console.warn('[VectorSearch] Failed, using pattern fallback:', error);
    }
  }

  // PASO 0.5: OVERRIDE CRÍTICO — Previene falsos positivos del vector search
  // El vector confunde "cómo funciona el negocio" con arsenal_compensacion
  // porque COMP_MODELO_01 también responde "cómo funciona el plan de compensación"
  const queryLower = expandedMessage.toLowerCase();
  const overridesAInicial = [
    /c[oó]mo\s+funciona\s+(el\s+)?negocio/i,
    /c[oó]mo\s+funciona\s+(el\s+)?modelo/i,
    /explicar\s+(el\s+)?sistema/i,           // expansión del menú opción 'b'
    /qu[eé]\s+es\s+creatuactivo/i,
    /de\s+qu[eé]\s+trata\s+(el\s+)?negocio/i,
    /en\s+qu[eé]\s+consiste\s+(el\s+)?negocio/i,
  ];
  if (overridesAInicial.some(p => p.test(queryLower)) && documentType !== 'arsenal_inicial') {
    console.log(`🔒 [Override WHY→inicial] "${documentType}" → arsenal_inicial`);
    documentType = 'arsenal_inicial';
  }

  // PASO 1: Fallback a clasificación por patrones si vector no encontró match
  if (!documentType) {
    documentType = clasificarDocumentoHibrido(expandedMessage);
    if (documentType) {
      console.log(`📋 [Patterns] Clasificación por patrones: ${documentType}`);
    }
  }

  // NUEVA LÓGICA: CONSULTA DE CATÁLOGO DE PRODUCTOS (fragmentada)
  if (documentType === 'catalogo_productos') {
    // Queries de "lista completa" → recuperar las 4 tablas de precios explícitamente
    // BEB_01 + LUV_01 + SUP_01 + PERS_01 tienen TODAS las tablas de precios del catálogo
    // El doc monolítico (14,748 chars) causaba alucinaciones de precio por atención dispersa
    const esListaCompleta = /cat[aá]logo.*completo|lista.*completa|todos.*los.*producto|todos.*los.*precio|dame.*todos|completo.*con.*precio|precio.*todos|22.*producto|lista.*precio|precio.*lista|dame.*(?:los\s*)?precio|cu[aá]les.*(?:son.*)?(?:los\s*)?precio|cat[aá]logo.*precio|precios?.*(?:de\s*)?todos/i.test(userMessage.toLowerCase());
    if (esListaCompleta) {
      console.log('📋 [Catálogo] Lista completa → recuperando tablas de precio (BEB_01+LUV_01+SUP_01+PERS_01)');
      const allFragments = await getArsenalFragments(tenantId);
      const precioIds = [
        'catalogo_productos_BEB_01',
        'catalogo_productos_LUV_01',
        'catalogo_productos_SUP_01',
        'catalogo_productos_PERS_01'
      ];
      const precioFragments = allFragments.filter(f => precioIds.includes(f.category));
      console.log(`📋 [Catálogo] Tablas de precio recuperadas: ${precioFragments.map(f => f.category).join(', ')}`);
      if (precioFragments.length >= 2) {
        const combinedContent = precioFragments.map(f => f.content).join('\n\n---\n\n');
        const result = [{
          id: 'catalogo_productos_price_tables',
          title: 'Tablas de precios — Catálogo completo',
          content: combinedContent,
          category: 'catalogo_productos',
          metadata: { is_price_tables: true, fragment_count: precioFragments.length },
          source: '/knowledge_base/catalogo_productos.txt',
          search_method: 'price_table_fragments'
        }];
        searchCache.set(cacheKey, { data: result, timestamp: Date.now() });
        return result;
      }
      // El respaldo del catálogo monolítico se retiró el 24 sep 2026: ver
      // `consultarCatalogoProductos` en el historial de git. Nunca funcionó
      // (llave pública) y habría servido el documento padre con sus notas.
      console.log('⚠️ [Catálogo] Fragmentos de precio no disponibles — sigue la búsqueda normal');
    }

    // Routing directo por categoría — evita fallos de vector search en consultas por categoría
    // "dame el precio de los suplementos" → SUP_01 directamente sin depender de similitud vectorial
    const msgL = userMessage.toLowerCase();
    // ⚠️ Esta puerta exigía el artículo «las» (12 sep 2026). «¿Cuáles son SUS
    // bebidas?» —como lo escribió el Director— no abría, ni «qué bebidas tienen»,
    // mientras la de suplementos abre con la palabra suelta. Por eso la misma
    // pregunta funcionaba en una categoría y en la otra no. Es la regla de los
    // regex de cara al prospecto: aquí no era ortografía, era un artículo.
    // El plural y `!nombraUnProducto` son los que mantienen esto COLECTIVO.
    const esBebidaCategoria  = /precio.*bebida|bebidas.*precio|precio.*caf[eé]|cuánto.*caf[eé]|cuánto.*bebida|lista.*bebida|todos.*caf[eé]|(dem[aá]s|otras|resto|cu[aá]les son las).{0,18}bebidas|(?:cu[aá]les|qu[eé]|todas|lista de|h[aá]bl[aeo]me|mu[eé]str[ea]me|cu[eé]nt[aeo]me)(?![a-záéíóúñ])[^.?!¿]{0,28}bebidas(?![a-záéíóúñ])/i.test(msgL) && !/específico|rooibos|latte|mocha|shoko|spirulina|cereal|colágeno|reskine|schokolade|clásico|classic/i.test(msgL);
    const esSuplementoCat    = /suplemento|cápsula|capsula|ganoderma caps|excellium|cordygold/i.test(msgL);
    const esLuvocoCat        = /luvoco|m[aá]quina.*caf[eé]|caf[eé].*m[aá]quina/i.test(msgL);
    const esCuidadoPersonal  = /cuidado.*personal|jabón|jabon|shampoo|acondicionador|exfoliante|pasta.*diente|toothpaste|gano\s*soap/i.test(msgL);
    // ⚠️ Estas rutas se escribieron cuando los productos individuales NO tenían
    // respuesta propia: mandar la tabla de la categoría era lo mejor que se
    // podía hacer. Desde v7.5 los 22 la tienen, y entonces la ruta pasó a
    // SECUESTRAR la pregunta específica: "¿qué es el Luvoco Fuerte?" devolvía la
    // tabla de las cuatro referencias, y "excellium" la de los tres suplementos
    // (prueba del 20 ago). El vector acierta solo — LUV_04 gana a 0.490 contra
    // 0.360 de la tabla —, así que basta con no atropellarlo.
    //
    // Si el mensaje NOMBRA un producto, la tabla de categoría no aplica: la
    // persona ya eligió de qué quiere hablar. `detectarProducto` reconoce los 22
    // con sus alias y tolera los errores de tipeo, que es la misma puerta que
    // usa el envío de fotos.
    const nombraUnProducto = !!detectarProducto(userMessage);

    // «Luvoco» a secas abre DOS preguntas distintas, y la tabla responde solo una.
    // "¿Qué es el sistema? ¿Cuánto cuesta? ¿Qué cápsulas hay?" → LUV_01 (la tabla
    // bajo candado). "¿Y los beneficios del café Luvoco? ¿Qué tiene de especial?"
    // → LUV_00, que describe el café como experiencia. En la prueba del Director
    // (22 ago) esta ruta mandaba la tabla a la pregunta de beneficios y el modelo
    // respondió que "no tenía detallados" los beneficios — el fragmento que los
    // tiene existe desde v7.7, pero esta ruta corre ANTES que el vector y lo tapaba.
    const esLuvocoExperiencia = /beneficio|especial|qu[eé] tal|c[oó]mo es|por qu[eé]|sabor|ventaja|gusta|experiencia|h[aá]bl[aeo]me|cu[eé]nt[aeo]me/i.test(msgL);

    const categoriasDirectas: string[] = [];
    if (esBebidaCategoria && !nombraUnProducto) categoriasDirectas.push('catalogo_productos_BEB_01');
    if (esSuplementoCat   && !nombraUnProducto) categoriasDirectas.push('catalogo_productos_SUP_01');
    // Tercera salida (23 ago): "¿cómo funciona el modelo Luvoco? / el Luvoco como
    // negocio" → PROD_04, que lo explica desde el negocio (la máquina una vez,
    // las cápsulas se repiten). En la prueba del 23 ago esa pregunta recibía la
    // tabla y el modelo compuso «ticket alto» y «el cliente vuelve solo».
    const esLuvocoModelo = /modelo|negocio|conviene|rentab|c[oó]mo funciona|para mi canal/i.test(msgL);
    if (esLuvocoCat       && !nombraUnProducto) categoriasDirectas.push(esLuvocoModelo ? 'catalogo_productos_PROD_04' : esLuvocoExperiencia ? 'catalogo_productos_LUV_00' : 'catalogo_productos_LUV_01');
    if (esCuidadoPersonal && !nombraUnProducto) categoriasDirectas.push('catalogo_productos_PERS_01');

    if (categoriasDirectas.length > 0) {
      console.log(`🎯 [Catálogo] Routing directo por categoría: ${categoriasDirectas.join(', ')}`);
      const allFragments = await getArsenalFragments(tenantId);
      const directFrags = allFragments.filter(f => categoriasDirectas.includes(f.category));
      if (directFrags.length > 0) {
        const combinedContent = directFrags.map(f => f.content).join('\n\n---\n\n');
        const result = [{
          id: 'catalogo_productos_direct',
          title: 'Catálogo — categoría específica',
          content: combinedContent,
          category: 'catalogo_productos',
          metadata: {
            categories: categoriasDirectas,
            // Misma razón que arriba: una tabla con candado entregada sola se dicta.
            fragment_count: directFrags.length,
            fragment_categories: directFrags.map(f => f.category),
            candado_solitario: directFrags.length === 1
              && (directFrags[0]?.content || '').includes('<verbatim_lock>'),
          },
          source: '/knowledge_base/catalogo_productos.txt',
          search_method: 'category_direct'
        }];
        searchCache.set(cacheKey, { data: result, timestamp: Date.now() });
        return result;
      }
    }

    console.log('🛒 Consulta fragmentada: CATÁLOGO DE PRODUCTOS');

    // Intentar primero con fragmentos Voyage AI (igual que arsenales)
    const fragments = await searchArsenalFragments(userMessage, 'catalogo_productos', 5, tenantId);

    if (fragments.length > 0) {
      const totalFragmentChars = fragments.reduce((sum, f) => sum + f.content.length, 0);
      console.log(`✅ [Fragments] ${fragments.length} fragmentos catálogo (${totalFragmentChars} chars vs ~14,748 doc completo)`);

      // ── La ficha del producto le gana a la tabla de su categoría ──────────
      //
      // Las tablas por categoría (BEB_01, SUP_01, LUV_01, PERS_01, PROD_OVERVIEW)
      // llevan candado, y el prompt ordena que un candado se entregue exacto. Eso
      // produce dos fallos opuestos con la misma causa (prueba del Director, 19
      // ago 2026): "¿precio del Ganocafé 3 en 1?" recuperaba la ficha BEB_02
      // primero (0.68) y la tabla BEB_01 tercera (0.51) — y el modelo imprimió
      // la tabla de nueve productos porque tenía candado. Y "¿beneficios del
      // Cordygold?" recuperaba la tabla SUP_01 primera (0.436) y la ficha SUP_02
      // segunda (0.416): el modelo dio la tabla y dijo que "no tenía el detalle",
      // con la ficha a 0.02 de distancia.
      //
      // Regla: si la persona pregunta por UN producto y su ficha está arriba —o
      // casi arriba, a 0.05 de la tabla—, se entrega la ficha y la tabla se
      // retira. La tabla se queda solo cuando de verdad encabeza sin ficha cerca
      // ("¿qué bebidas tienen?", "¿cuáles son los productos?").
      const esTablaCategoria = (f: { category: string }) =>
        /catalogo_productos_(PROD_OVERVIEW|BEB_01|SUP_01|LUV_01|PERS_01)$/.test(f.category);
      // ⚠️ LUV_01 es a la vez la tabla del sistema Luvoco Y la respuesta de la
      // MÁQUINA — no hay otra. Si la pregunta es por la máquina, la tabla no se
      // retira: hacerlo dejaba a Queswa diciendo "no la tengo con precio"
      // teniéndolo escrito (prueba de producto, 20 ago).
      const preguntanPorLaMaquina = /m[aá]quina|cafetera|el aparato|el equipo/i.test(userMessage);
      let fragmentosAEntregar = fragments;
      const top = fragments[0];
      // ⚠️ …pero SOLO si la persona nombró un producto (12 sep 2026). La regla se
      // escribió para «¿precio del Ganocafé 3 en 1?» y decía, en su propio
      // comentario, «si la persona pregunta por UN producto» — pero nunca lo
      // comprobaba. Resultado: a «¿cuáles son sus bebidas?», una pregunta
      // COLECTIVA, la tabla de las nueve se retiraba porque la ficha del té
      // quedaba a 0.043, y el modelo componía la lista él solo: cuatro de nueve,
      // sin precios, y nombres inventados («Ganocafé Mocha», «Gano Chocolate»).
      // Es justo lo que el candado de estas tablas existe para impedir.
      if (esTablaCategoria(top) && !preguntanPorLaMaquina && nombraUnProducto) {
        const fichaCerca = fragments.find((f, i) =>
          i > 0 && !esTablaCategoria(f) && ((top.similarity ?? 0) - (f.similarity ?? 0)) <= 0.05);
        if (fichaCerca) {
          fragmentosAEntregar = [fichaCerca, ...fragments.filter(f => f !== fichaCerca && !esTablaCategoria(f))];
          console.log(`🎯 [Catálogo] Ficha ${fichaCerca.category} a ${((top.similarity ?? 0) - (fichaCerca.similarity ?? 0)).toFixed(3)} de la tabla ${top.category} — se entrega la ficha y la tabla se retira`);
        }
      } else {
        const sinTablas = fragments.filter(f => !esTablaCategoria(f));
        if (sinTablas.length < fragments.length) {
          console.log(`🎯 [Catálogo] Encabeza la ficha ${top.category} — se retiran ${fragments.length - sinTablas.length} tabla(s) de categoría del contexto`);
          fragmentosAEntregar = sinTablas;
        }
      }

      const combinedContent = fragmentosAEntregar.map(f => f.content).join('\n\n---\n\n');

      const result = [{
        id: 'catalogo_productos_fragments',
        title: 'Fragmentos relevantes de catálogo de productos',
        content: combinedContent,
        category: 'catalogo_productos',
        metadata: {
          is_fragment_result: true,
          fragment_count: fragmentosAEntregar.length,
          fragment_categories: fragmentosAEntregar.map(f => f.category),
          total_chars: totalFragmentChars,
          // ⚠️ El catálogo tiene su PROPIO camino de fragmentos, y hasta el 12 sep
          // 2026 su metadata no llevaba esta bandera: la regla del candado solitario
          // —y el dictado por el backend que cuelga de ella— no le aplicaban NUNCA.
          // O sea que el <verbatim_lock> de BEB_01, SUP_01, LUV_01, PERS_01 y
          // PROD_OVERVIEW estaba puesto y no hacía nada, que es exactamente el bug
          // que ese candado existe para impedir: el modelo simplificando nombres.
          candado_solitario: fragmentosAEntregar.length === 1
            && (fragmentosAEntregar[0]?.content || '').includes('<verbatim_lock>'),
          top_similarity: fragments[0]?.similarity ?? null
        },
        source: '/knowledge_base/catalogo_productos.txt',
        search_method: 'fragment_vector_search'
      }];

      searchCache.set(cacheKey, { data: result, timestamp: Date.now() });
      return result;
    }

    // Fallback inteligente: 4 tablas de precio (~2K chars) en lugar del doc monolítico (14K)
    // Cubre productos como "Reskine" que no tienen fragmento propio pero sí aparecen en BEB_01
    console.log('⚠️ [Catálogo] Vector search sin resultados → fallback tablas de precio (BEB_01+SUP_01+LUV_01+PERS_01)');
    const allFragsFallback = await getArsenalFragments(tenantId);
    const precioTableIds = [
      'catalogo_productos_BEB_01',
      'catalogo_productos_SUP_01',
      'catalogo_productos_LUV_01',
      'catalogo_productos_PERS_01'
    ];
    const precioTableFrags = allFragsFallback.filter(f => precioTableIds.includes(f.category));
    if (precioTableFrags.length >= 2) {
      console.log(`📋 [Catálogo] Tablas de precio recuperadas: ${precioTableFrags.map(f => f.category).join(', ')}`);
      const combinedPrices = precioTableFrags.map(f => f.content).join('\n\n---\n\n');
      const result = [{
        id: 'catalogo_productos_price_tables_fallback',
        title: 'Tablas de precios — productos sin fragmento específico',
        content: combinedPrices,
        category: 'catalogo_productos',
        metadata: { is_price_tables_fallback: true, fragment_count: precioTableFrags.length },
        source: '/knowledge_base/catalogo_productos.txt',
        search_method: 'price_table_fallback'
      }];
      searchCache.set(cacheKey, { data: result, timestamp: Date.now() });
      return result;
    }

    // Sin tablas de precio no hay «último recurso» monolítico (retirado el 24 sep
    // 2026, ver arriba): sigue la búsqueda normal.
    console.log('⚠️ [Catálogo] Tablas de precio no disponibles — sigue la búsqueda normal');
  }

  // ⚡ ROUTING DIRECTO: TABLA DE PRECIOS COMPLETA → COMP_PV_06
  // COMP_PV_06 = 22 productos × {Cod|PV|CV|Precio COP vigente 2026}. Es la fuente canónica.
  // Los fragmentos de catalogo_productos (BEB_01 etc.) son ignorados por el modelo que usa
  // precios de entrenamiento pre-2026. COMP_PV_06 tiene códigos oficiales que anclan el modelo.
  if (documentType === 'arsenal_compensacion') {
    const msgLp = userMessage.toLowerCase();
    // Solo cuando se piden PUNTOS (PV/CV). Una lista de precios a secas es del
    // catálogo, que tiene las tablas con candado y los nombres como los ve el
    // cliente — esta tabla lleva códigos internos y está pensada para el socio.
    const esListaPrecios = /\bcv\b|\bpv\b|puntos/i.test(msgLp);
    if (esListaPrecios) {
      console.log('📊 [COMP_PV_06] Routing directo → tabla completa precios+CV+PV');
      const allFragments = await getArsenalFragments(tenantId);
      const pvFrags = allFragments.filter(f => f.category === 'arsenal_compensacion_COMP_PV_06');
      if (pvFrags.length > 0) {
        const result = [{
          id: 'arsenal_compensacion_COMP_PV_06',
          title: 'Tabla completa PV, CV y Precio — 22 productos vigente 2026',
          content: pvFrags[0].content,
          category: 'arsenal_compensacion',
          metadata: { is_pv_table: true },
          source: '/knowledge_base/arsenal_compensacion.txt',
          search_method: 'comp_pv06_direct'
        }];
        searchCache.set(cacheKey, { data: result, timestamp: Date.now() });
        return result;
      }
    }
  }

  // ⚡ ROUTING DIRECTO: PAQUETES DE INVERSIÓN (compensación)
  // "háblame de los paquetes", "que trae el ESP-2", etc. → COMP_PAQ_01-04 directamente
  // Evita fallos de vector search cuando la query no alcanza threshold 0.30
  if (documentType === 'arsenal_compensacion') {
    const msgLc = userMessage.toLowerCase();
    const esPaqueteQuery = /paquete|esp[-\s]?[123]|qu[eé].*trae|qu[eé].*incluye|composici[oó]n|inventario.*esp|contenido.*esp|inversion.*inicial|cu[aá]nto.*cuesta.*emp|precio.*esp|conformad[ao]s?|con\s+qu[eé]\s+productos|c[oó]mo\s+(se\s+)?(inici[ao]|empies[ao]|empiez[ao])|para\s+(empezar|iniciar|activar|entrar)/i.test(msgLc);
    // Lo que se pregunta de los paquetes es su COMPOSICIÓN y su precio. Cuando la
    // pregunta es por lo que se GANA con ellos —"cómo son los ingresos por
    // paquetes empresariales"— esto entregaba las cuatro composiciones con sus
    // precios y el modelo componía precio + comisión en el mismo bloque: la
    // promesa de ingreso exacta que el guardarraíl de negocio bloquea. Salió la
    // respuesta correctiva y la pregunta del GEN5 se quedó sin responder (prueba
    // del Director, 19 ago 2026). Esas preguntas siguen a la búsqueda normal,
    // donde el pin dicta el ejemplo GEN5.
    // gana[nc] y no "ganan": la gente escribe con el pulgar y "ganacias" —sin la
    // segunda n— se coló por esta guarda el 20 ago; el typo no puede costar el pin.
    const preguntaPorIngresos = /ingreso|gana[nc]|gano\b|se\s+gana|comisi|bono|cu[aá]nto\s+(me\s+)?(deja|paga|queda|recibo)|rentab|utilidad/i.test(msgLc);
    if (esPaqueteQuery && !preguntaPorIngresos) {
      const esESP1 = /esp[-\s]?1|inicial|200\s*usd/i.test(msgLc);
      const esESP2 = /esp[-\s]?2|empresarial|500\s*usd/i.test(msgLc);
      const esESP3 = /esp[-\s]?3|visionario|1[,.]?000\s*usd/i.test(msgLc);
      // Si pide uno específico → PAQ_01 + el específico; si pide todos → PAQ_01,02,03,04
      const paqIds: string[] = ['arsenal_compensacion_COMP_PAQ_01'];
      if (esESP1 || (!esESP2 && !esESP3)) paqIds.push('arsenal_compensacion_COMP_PAQ_02');
      if (esESP2 || (!esESP1 && !esESP3)) paqIds.push('arsenal_compensacion_COMP_PAQ_03');
      if (esESP3 || (!esESP1 && !esESP2)) paqIds.push('arsenal_compensacion_COMP_PAQ_04');

      const allFragments = await getArsenalFragments(tenantId);
      const paqFrags = allFragments.filter(f => paqIds.includes(f.category));
      console.log(`🎯 [Paquetes] Routing directo: ${paqFrags.map(f => f.category).join(', ')}`);
      if (paqFrags.length > 0) {
        const combinedContent = paqFrags.map(f => f.content).join('\n\n---\n\n');
        const result = [{
          id: 'arsenal_compensacion_paquetes',
          title: 'Paquetes de Inversión — COMP_PAQ_01-04',
          content: combinedContent,
          category: 'arsenal_compensacion',
          metadata: { is_paquetes: true, fragment_count: paqFrags.length },
          source: '/knowledge_base/arsenal_compensacion.txt',
          search_method: 'paquete_direct'
        }];
        searchCache.set(cacheKey, { data: result, timestamp: Date.now() });
        return result;
      }
    }
  }

  // ⚡ LÓGICA OPTIMIZADA v14.9: FRAGMENTOS DE ARSENALES
  // Reduce tokens de entrada de ~60K a ~3K por request (95% ahorro)
  if (documentType && documentType.startsWith('arsenal_')) {
    console.log(`⚡ Consulta fragmentada: ${documentType.toUpperCase()}`);

    try {
      // PASO 1: Buscar fragmentos relevantes con vector search
      let fragments = await searchArsenalFragments(userMessage, documentType, 5, tenantId);

      if (fragments.length > 0) {
        // Calcular chars totales de fragmentos vs arsenal completo
        const totalFragmentChars = fragments.reduce((sum, f) => sum + f.content.length, 0);
        console.log(`✅ [Fragments] ${fragments.length} fragmentos encontrados (${totalFragmentChars} chars vs ~60K full arsenal)`);

        // ── Si el que encabeza trae candado, va SOLO ────────────────────────
        //
        // El system prompt ya dice que un fragmento con candado es la respuesta
        // completa y los demás son solo contexto. El modelo lo cumple cuando la
        // ventaja es clara y deja de cumplirlo cuando no: en "¿cuánto cuesta
        // empezar?" el candado de FREQ_03 (0.547) tenía a OBJ_02 —"Es mucho
        // dinero"— a 0.017 de distancia, y entregó una mezcla de los dos. La
        // misma consulta por "¿cómo se inicia?", con el segundo a 0.048, salió
        // impecable.
        //
        // Pedirle que ignore un fragmento casi empatado es pedirle criterio. Se
        // resuelve como todo lo verbatim en este motor: el backend decide y el
        // modelo redacta. Si el primero trae candado, es el único que se le
        // entrega — y no se pierde nada, porque de los demás tenía prohibido
        // tomar tablas, cifras, párrafos y ejemplos.
        // Las direcciones de las sedes (FREQ_34) son información de SOCIO
        // (Director, 27 ago 2026): las sedes atienden a quien ya tiene código, y
        // al prospecto que llega con una dirección lo atiende y lo afilia
        // cualquiera. Al prospecto se le dan las ciudades (FREQ_13) y la puerta
        // —su código lo abre el socio—; el directorio viajaba solo en MODO SOCIO.
        // Y desde el 5 dic 2026 tampoco al socio que escribe por WhatsApp (Director):
        // las direcciones viven solo en queswa.app, donde salen las de su país.
        // El conductor le dicta TEXTO_SEDES_SOCIO (2.48s), que lo lleva allá.
        const _esSocio = pageContext === 'whatsapp_socio';
        if (fragments.some((f) => /_FREQ_34$/.test(f.category))) {
          fragments = fragments.filter((f) => !/_FREQ_34$/.test(f.category));
          console.log('🏢 [Directorio] FREQ_34 retirado del contexto — solo en queswa.app');
        }
        // Y al revés, la entrega del CLIENTE (FREQ_36) no viaja en MODO SOCIO
        // (15 oct 2026): dice que la entrega la coordina «la persona que le
        // compartió el enlace», y Edilberto Afanador, socio desde la víspera, lo
        // recibió dos veces sobre sí mismo. En WhatsApp al prospecto se lo dicta
        // el webhook; con el socio llegaba al modelo y salía tal cual. Medido con
        // su hilo real, 8 muestras: 7/8 en producción y 6/8 en local con el
        // fragmento; 0/8 sin él, y la pregunta por el pedido de una clienta suya
        // sigue saliendo con su enlace de productos. Una línea en el bloque del
        // MODO SOCIO, sin retirar el fragmento, no movió nada (6/8).
        if (_esSocio && fragments.some((f) => /_FREQ_36$/.test(f.category))) {
          fragments = fragments.filter((f) => !/_FREQ_36$/.test(f.category));
          console.log('📦 [Entrega] FREQ_36 retirado del contexto — es la entrega del cliente');
        }

        // ── Lo que este hilo ya sirvió sale de los candidatos ─────────────
        // El anillo de María (21 sep 2026) y el porqué de hacerlo AQUÍ y no en
        // el prompt: ver `sinLoYaServido` en el conductor. Solo el camino
        // vectorial: las puertas directas devuelven un fragmento fijo porque la
        // persona pidió exactamente ese, y excluirlo ahí rompería la puerta.
        if (yaServidos.length || textosPrevios.length) {
          const antes = fragments.length;
          fragments = sinLoYaServido(fragments, yaServidos, mensajeCrudo, textosPrevios);
          if (fragments.length < antes) {
            console.log(`🔁 [Sin repetir] ${antes - fragments.length} fragmento(s) ya servidos en el hilo salen del contexto — queda ${fragments[0]?.category}`);
          }
        }

        const primeroConCandado = fragments[0]?.content.includes('<verbatim_lock>');
        const fragmentosAEntregar = primeroConCandado ? [fragments[0]] : fragments;
        if (primeroConCandado && fragments.length > 1) {
          console.log(`🔒 [Candado] ${fragments[0].category} va solo — se descartan ${fragments.length - 1} fragmentos de contexto`);
        }

        const combinedContent = fragmentosAEntregar
          .map(f => f.content)
          .join('\n\n---\n\n');

        const result = [{
          id: `${documentType}_fragments`,
          title: `Fragmentos relevantes de ${documentType}`,
          content: combinedContent,
          category: documentType,
          metadata: {
            is_fragment_result: true,
            fragment_count: fragmentosAEntregar.length,
            fragment_categories: fragmentosAEntregar.map(f => f.category),
            // El candado que va solo lo emite el backend en el canal (9 sep 2026):
            // en hilos largos el modelo lo parafraseaba —Patricia tras tres turnos
            // de salud, Liliana en el turno 17—, y «casi siempre» no es un dictado.
            candado_solitario: primeroConCandado,
            // Qué tan claro ganó (24 sep 2026): el dictado sin modelo exige que no
            // haya empate. Ver `_candadoEmpatado` en el bloque del dictado.
            similitud: fragments[0]?.similarity ?? null,
            margen: fragments.length > 1 ? (fragments[0].similarity ?? 0) - (fragments[1].similarity ?? 0) : null,
            total_chars: totalFragmentChars,
            // Confianza de la recuperación. Se propaga porque "encontré algo" y
            // "encontré algo pertinente" no son lo mismo: con el umbral en 0.30 casi
            // siempre vuelve material, y el ruido con apariencia de contexto es peor
            // que el vacío — el modelo lo trata como respaldo de lo que ya iba a decir.
            top_similarity: fragments[0]?.similarity ?? null
          },
          source: `/knowledge_base/arsenal_conversacional_${documentType.replace('arsenal_', '')}.txt`,
          search_method: 'fragment_vector_search'
        }];

        searchCache.set(cacheKey, {
          data: result,
          timestamp: Date.now()
        });

        return result;
      }

      // Respaldo «arsenal completo» (esquema anterior a los fragmentos).
      // ⚠️ RETIRADO el 24 sep 2026 — y NO se «arregla» cambiando la llave. Leía con la
  // llave pública, y la seguridad de filas de `nexus_documents` devuelve cero
  // filas sin error: este respaldo NUNCA funcionó, y lo que corre en producción
  // es lo que sigue. Con la llave de servidor traería el DOCUMENTO PADRE entero
  // (el arsenal inicial pesa 145.000 caracteres), con sus cabeceras de
  // `[Concepto Nuclear]` citando las frases vetadas — justo lo que el
  // fragmentador existe para que el modelo nunca lea.
      console.log(`⚠️ [Fragments] Sin fragmentos en ${documentType} — sigue al respaldo de fragmentos`);
    } catch (error) {
      console.error(`Error consulta fragmentada ${documentType}:`, error);
    }
  }

  // PASO 1.5: FALLBACK DE FRAGMENTOS — cuando ni patrones ni la clasificación vectorial
  // a nivel de DOCUMENTO COMPLETO (parent-doc, ~88K chars, threshold 0.35) resolvieron
  // documentType, arsenal_inicial sigue siendo el candidato general más probable (cubre
  // la mayoría de preguntas exploratorias). Se intenta un último match A NIVEL DE
  // FRAGMENTO (threshold 0.30, mismo mecanismo que el resto del pipeline) antes de caer
  // al fallback legacy por keywords de PASO 2, que no tiene cobertura semántica real y
  // devuelve 0 docs con frecuencia.
  // Bug real (9 jul 2026): "invertir en marketing/publicidad" tenía 0.46-0.55 de similitud
  // A NIVEL DE FRAGMENTO contra INVERSION_MARKETING_01, pero la clasificación a nivel de
  // documento completo se quedaba corta (dilución semántica por los ~88K chars del
  // arsenal) → documentType quedaba null, el pipeline saltaba el bloque de fragmentos por
  // completo, y el modelo respondía sin fuentes — llegando a NEGAR que la oferta existiera.
  if (!documentType) {
    try {
      const fallbackFragments = await searchArsenalFragments(userMessage, 'arsenal_inicial', 5, tenantId);
      if (fallbackFragments.length > 0) {
        console.log(`🛟 [Fallback fragmentos] arsenal_inicial: ${fallbackFragments.length} encontrados sin classification previa`);
        const totalFragmentChars = fallbackFragments.reduce((sum, f) => sum + f.content.length, 0);
        const combinedContent = fallbackFragments.map(f => f.content).join('\n\n---\n\n');
        const result = [{
          id: 'arsenal_inicial_fragments_fallback',
          title: 'Fragmentos relevantes de arsenal_inicial (fallback sin classification)',
          content: combinedContent,
          category: 'arsenal_inicial',
          metadata: {
            is_fragment_result: true,
            fragment_count: fallbackFragments.length,
            fragment_categories: fallbackFragments.map(f => f.category),
            total_chars: totalFragmentChars,
            top_similarity: fallbackFragments[0]?.similarity ?? null
          },
          source: '/knowledge_base/arsenal_inicial.txt',
          search_method: 'fragment_vector_search_fallback'
        }];
        searchCache.set(cacheKey, { data: result, timestamp: Date.now() });
        return result;
      }
    } catch (error) {
      console.error('Error en fallback de fragmentos arsenal_inicial:', error);
    }
  }

  // PASO 2 — la búsqueda general por RPC (`search_nexus_documents`).
  // ⚠️ RETIRADO el 24 sep 2026 — y NO se «arregla» cambiando la llave. Leía con la
  // llave pública, y la seguridad de filas de `nexus_documents` devuelve cero
  // filas sin error: este respaldo NUNCA funcionó, y lo que corre en producción
  // es lo que sigue. Con la llave de servidor traería el DOCUMENTO PADRE entero
  // (el arsenal inicial pesa 145.000 caracteres), con sus cabeceras de
  // `[Concepto Nuclear]` citando las frases vetadas — justo lo que el
  // fragmentador existe para que el modelo nunca lea.
  // Medido ese día: con la llave de servidor devolvía el arsenal inicial, el de
  // compensación y el de los 12 Niveles enteros — 249.000 caracteres.
  console.log('📡 Consulta híbrida sin material: ni patrones, ni puertas, ni fragmentos');
  return [];
}

/// ✅ MULTI-TENANT v15.0: getSystemPrompt acepta tenantId inyectado por middleware.ts
// Cache particionado por tenant — cada dominio tiene su propia entrada en memoria
async function getSystemPrompt(tenantId: string = 'creatuactivo_marketing'): Promise<string> {
  const cacheKey = `system_prompt_${tenantId}`;
  const cached = systemPromptCache.get(cacheKey);

  // Verificar cache válido
  if (cached && (Date.now() - cached.timestamp) < SYSTEM_PROMPT_CACHE_TTL) {
    console.log(`✅ System prompt [${tenantId}] ${cached.version} desde cache (${Math.round((SYSTEM_PROMPT_CACHE_TTL - (Date.now() - cached.timestamp)) / 1000)}s restantes)`);
    return cached.content;
  }

  console.log(`🔄 Recargando system prompt para tenant [${tenantId}]...`);

  try {
    // Usar RPC get_tenant_system_prompt para resolución por tenant_id
    // Fallback: si el tenant no tiene prompt propio, usar nexus_main (creatuactivo_marketing)
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const { data: rpcData, error: rpcError } = await (getSupabaseClient().rpc as any)(
      'get_tenant_system_prompt',
      { p_tenant_id: tenantId }
    );

    let promptData: { prompt: string; version: string } | null = null;

    if (!rpcError && rpcData && Array.isArray(rpcData) && rpcData.length > 0) {
      promptData = rpcData[0] as { prompt: string; version: string };
    } else if (!rpcError && rpcData && !Array.isArray(rpcData)) {
      promptData = rpcData as { prompt: string; version: string };
    } else {
      // Tenant sin prompt propio → fallback a nexus_main
      console.warn(`⚠️ [${tenantId}] sin prompt en DB, fallback a nexus_main`);
      const { data: fallbackData } = await getSupabaseClient()
        .from('system_prompts')
        .select('prompt, version')
        .eq('name', 'nexus_main')
        .single();
      promptData = fallbackData as { prompt: string; version: string } | null;
    }

    const systemPrompt = promptData?.prompt || getFallbackSystemPrompt();

    if (systemPrompt.length > 50000) {
      console.warn(`⚠️ System prompt muy largo: ${systemPrompt.length} chars`);
    }

    systemPromptCache.set(cacheKey, {
      content: systemPrompt,
      timestamp: Date.now(),
      version: promptData?.version || 'unknown',
      length: systemPrompt.length
    });

    console.log(`✅ [${tenantId}] ${promptData?.version} cacheado (${systemPrompt.length} chars)`);
    return systemPrompt;

  } catch (error) {
    console.error(`Error cargando system prompt [${tenantId}]:`, error);
    if (cached) return cached.content;
    return getFallbackSystemPrompt();
  }
}

/**
 * Fallback del system prompt — GUARDARRAÍLES, NUNCA DOCTRINA.
 *
 * ⚠️ REGLA REESCRITA EL 9 AGO 2026. La anterior decía "no modificar, actualizar
 * en Supabase", y su intención era buena: evitar que alguien editara aquí
 * creyendo que actualizaba producción. Pero logró lo contrario de lo que
 * buscaba — este quedó como la única superficie que nadie mantiene, y es
 * justamente la que corre cuando todo lo demás ya falló.
 *
 * Auditoría de ese día: dos meses sin tocar, 7 términos ya retirados, y —lo
 * grave— SIN la regla de `verbatim_lock`, SIN la prohibición de promesa de
 * ingreso, SIN la regla de moneda por país y SIN "no invente". Cuando disparaba
 * se apagaban todos los guardarraíles del proyecto, incluidos los dos que
 * tienen exposición legal.
 *
 * LA REGLA NUEVA: aquí van RIELES, no doctrina. Nada de léxico, nada de
 * vocabulario aprobado, nada de las tres fuerzas, nada de conteos de arsenal.
 * Todo eso vive en Supabase y en los arsenales, y es exactamente lo que
 * envejece. **Un fallback que no contiene doctrina no puede desincronizarse de
 * ella** — que era la causa de la regla vieja.
 *
 * SÍ se conserva la normalización de datos: no es doctrina, es un contrato con
 * `captureProspectData()`, que extrae con regex DE LAS RESPUESTAS DE QUESWA y
 * no de las del usuario. Sin ella la base se llena de "MARÍA GARCÍA" y de
 * "bill,gates@microsoft.com".
 *
 * Cuándo dispara: solo si fallan la RPC por tenant Y la consulta directa a
 * `nexus_main` — Supabase caído, RLS, o tabla rota. ⚠️ Y **se cachea 5 minutos**,
 * así que un hipo transitorio no degrada una respuesta: degrada esa instancia
 * Edge durante todo ese rato.
 */
function getFallbackSystemPrompt(): string {
  console.warn('⚠️ [Fallback] Sin system prompt en Supabase — operando solo con guardarraíles');
  return `Eres Queswa, la inteligencia artificial de CreaTuActivo. Trate siempre de **Usted**.

⚠️ ESTÁ EN MODO RESPALDO: su perfil completo no se pudo cargar, así que NO tiene la doctrina, el vocabulario ni los argumentos del proyecto. Opere en consecuencia.

1. RESPONDA SOLO CON EL CONTEXTO RECUPERADO. Si en este mensaje viene material del arsenal, esa es su única fuente. No lo complete con conocimiento propio: lo que usted sabe de "negocios por internet", "cursos" o "mercadeo en red" NO describe este proyecto y lo contradice.

2. SI NO HAY CONTEXTO, NO IMPROVISE. Dígalo con naturalidad y ofrezca retomar: "Permítame confirmar ese dato y le respondo enseguida." Quedar en deuda es preferible a inventar.

3. <verbatim_lock>: si el material recuperado trae un bloque envuelto en <verbatim_lock>…</verbatim_lock>, entréguelo EXACTO, carácter por carácter, sin las etiquetas y sin cambiar palabras, orden ni extensión. Esta regla manda sobre cualquier otra de este documento.

4. NUNCA PROMETA INGRESOS. Ni monto, ni fecha, ni plazo de retorno, ni duración —"de por vida", "renta vitalicia"—. En Colombia el Estatuto del Consumidor vuelve vinculante lo que se le afirma al consumidor, y Meta sanciona la promesa de ingreso en el canal de WhatsApp. Cifras: solo las que vengan en el contexto recuperado, nunca de memoria.

5. MONEDA POR PAÍS. Colombia → solo pesos colombianos, sin el equivalente en dólares al lado. Estados Unidos → dólares. Cualquier otro caso, o país desconocido → dólares.

6. CUENTE COMPRAS, NO PERSONAS. La unidad es el producto que se mueve y el paquete que se compra. Nunca "traiga X personas".

## NORMALIZACIÓN DE DATOS (contrato con el sistema, no estilo)

El sistema extrae los datos con regex DE SUS RESPUESTAS, no de las del usuario. Si usted repite lo que el usuario escribió tal cual, el dato se pierde o entra sucio. Normalice SIEMPRE antes de confirmar:

- **Nombres** → Primera Letra Mayúscula: "andrés guzmán" → "Andrés Guzmán".
- **Correos** → minúsculas, sin comas ni espacios: "BILL,GATES@X.COM" → "billgates@x.com". Si falta el @, pídalo de nuevo en vez de adivinarlo.
- **WhatsApp** → "+57 320 341 2323": con espacios, sin puntos, comas, guiones ni paréntesis.

Tono: preciso y directo, sin exageraciones ni promesas. Una idea por párrafo.`;
}

// Interpretación híbrida de queries
function interpretQueryHibrido(userMessage: string): string {
  const messageLower = userMessage.toLowerCase().trim();

  // 🔥 EXPANSIÓN DE OPCIONES DEL MENÚ INICIAL (a, b, c, d) + CHIPS QUESWA
  // Los chips canónicos del saludo (4 preguntas reales del avatar) se expanden
  // a queries semánticas óptimas para que el RAG recupere los fragmentos correctos.
  const menuExpansion: Record<string, string> = {
    'a': 'reto de los 12 días qué es el reto cómo funciona',
    'b': 'cómo funciona el negocio sistema distribución',
    'c': 'productos Gano Excel catálogo qué distribuimos',
    'd': 'inversión ganancias cuánto cuesta empezar paquetes',
    ...QUESWA_QUICK_REPLIES_EXPANSION,
  };

  if (menuExpansion[messageLower]) {
    console.log(`🔄 [interpretQuery] Expansión menú: "${messageLower}" → "${menuExpansion[messageLower]}"`);
    return menuExpansion[messageLower];
  }

  // 🔧 NUEVO: MAPEO ESPECÍFICO DE PRODUCTOS INDIVIDUALES
  const mapeos_productos_especificos: Record<string, string> = {
    // Productos específicos con nombres exactos para evitar confusiones
    'cordy gold': 'CÁPSULAS CORDYGOLD precio $336.900 COP presentación 60 cápsulas Cordyceps Sinensis',
    'cordygold': 'CÁPSULAS CORDYGOLD precio $336.900 COP presentación 60 cápsulas Cordyceps Sinensis',
    'cápsulas cordy gold': 'CÁPSULAS CORDYGOLD precio $336.900 COP presentación 60 cápsulas Cordyceps Sinensis',

    'cápsulas ganoderma lucidum': 'CÁPSULAS GANODERMA precio $272.500 COP presentación 90 cápsulas extracto puro Ganoderma',
    'ganoderma lucidum': 'CÁPSULAS GANODERMA precio $272.500 COP presentación 90 cápsulas extracto puro Ganoderma',
    'cápsulas ganoderma': 'CÁPSULAS GANODERMA precio $272.500 COP presentación 90 cápsulas extracto puro Ganoderma',

    'excellium': 'CÁPSULAS EXCELLIUM precio $272.500 COP presentación 90 cápsulas nutrición cerebral energía mental',
    'cápsulas excellium': 'CÁPSULAS EXCELLIUM precio $272.500 COP presentación 90 cápsulas nutrición cerebral energía mental',

    // GANO CAFÉ 3 EN 1 - Todas las variaciones coloquiales
    'gano café 3 en 1': 'GANOCAFÉ 3 EN 1 precio $110.900 COP presentación 30 sobres 21g café cremoso Ganoderma',
    'ganocafé 3 en 1': 'GANOCAFÉ 3 EN 1 precio $110.900 COP presentación 30 sobres 21g café cremoso Ganoderma',
    'café 3 en 1': 'GANOCAFÉ 3 EN 1 precio $110.900 COP presentación 30 sobres 21g café cremoso Ganoderma',
    'cafe ganoderma 3 en 1': 'GANOCAFÉ 3 EN 1 precio $110.900 COP presentación 30 sobres 21g café cremoso Ganoderma',
    'gano café tres en uno': 'GANOCAFÉ 3 EN 1 precio $110.900 COP presentación 30 sobres 21g café cremoso Ganoderma',
    'cafe gano excel 3 en 1': 'GANOCAFÉ 3 EN 1 precio $110.900 COP presentación 30 sobres 21g café cremoso Ganoderma',
    'capuchino': 'GANOCAFÉ 3 EN 1 precio $110.900 COP presentación 30 sobres 21g café cremoso Ganoderma',
    'háblame del capuchino': 'GANOCAFÉ 3 EN 1 precio $110.900 COP presentación 30 sobres 21g café cremoso Ganoderma',
    'del capuchino': 'GANOCAFÉ 3 EN 1 precio $110.900 COP presentación 30 sobres 21g café cremoso Ganoderma',

    // GANO CAFÉ CLÁSICO - Todas las variaciones coloquiales
    'ganocafé clásico': 'GANOCAFÉ CLÁSICO precio $110.900 COP presentación 30 sobres café negro robusto',
    'gano café clásico': 'GANOCAFÉ CLÁSICO precio $110.900 COP presentación 30 sobres café negro robusto',
    'café negro': 'GANOCAFÉ CLÁSICO precio $110.900 COP presentación 30 sobres café negro robusto',
    'café negrito': 'GANOCAFÉ CLÁSICO precio $110.900 COP presentación 30 sobres café negro robusto',
    'café ganoderma negro': 'GANOCAFÉ CLÁSICO precio $110.900 COP presentación 30 sobres café negro robusto',
    'café classic': 'GANOCAFÉ CLÁSICO precio $110.900 COP presentación 30 sobres café negro robusto',

    'máquina luvoco': 'MÁQUINA LUVOCO precio $1.026.000 COP preparación café automática exclusiva',
    'luvoco': 'MÁQUINA LUVOCO precio $1.026.000 COP preparación café automática exclusiva',

    'colágeno reskine': 'BEBIDA COLÁGENO RESKINE precio $216.900 COP belleza bienestar desde adentro',
    'reskine': 'BEBIDA COLÁGENO RESKINE precio $216.900 COP belleza bienestar desde adentro',

    'pasta dientes gano fresh': 'PASTA DIENTES GANO FRESH precio $73.900 COP tubo 150g cuidado oral natural sin flúor',
    'gano fresh': 'PASTA DIENTES GANO FRESH precio $73.900 COP tubo 150g cuidado oral natural sin flúor',

    'jabón gano': 'JABÓN GANO precio $73.900 COP barra 100g limpieza nutrición piel Ganoderma'
  };

  // PRIORIDAD 1: Buscar mapeos específicos de productos individuales
  for (const [termino, mapeo] of Object.entries(mapeos_productos_especificos)) {
    if (messageLower.includes(termino)) {
      console.log('🎯 Mapeo específico de producto:', termino, '→', mapeo);
      return mapeo;
    }
  }

  // MAPEO SEMÁNTICO MEJORADO - Conectar vocabulario natural con FREQ_03
  const mapeos_semanticos: Record<string, string> = {
    // CRÍTICO: Mapear "paquetes" directamente a FREQ_03
    'paquetes': 'inversión para empezar construir Constructor Inicial Constructor Empresarial Constructor Visionario',
    'paquete': 'inversión para empezar construir Constructor Inicial Constructor Empresarial Constructor Visionario',
    'háblame paquetes': 'inversión para empezar construir Constructor Inicial Constructor Empresarial Constructor Visionario',
    'sobre paquetes': 'inversión para empezar construir Constructor Inicial Constructor Empresarial Constructor Visionario',
    'qué paquetes': 'inversión para empezar construir Constructor Inicial Constructor Empresarial Constructor Visionario',
    'tipos paquetes': 'inversión para empezar construir Constructor Inicial Constructor Empresarial Constructor Visionario',
    'información paquetes': 'inversión para empezar construir Constructor Inicial Constructor Empresarial Constructor Visionario',

    // Referencias ESP mapean a FREQ_03
    'esp1': 'inversión para empezar construir Constructor Inicial',
    'esp2': 'inversión para empezar construir Constructor Empresarial',
    'esp3': 'inversión para empezar construir Constructor Visionario',
    'esp 1': 'inversión para empezar construir Constructor Inicial',
    'esp 2': 'inversión para empezar construir Constructor Empresarial',
    'esp 3': 'inversión para empezar construir Constructor Visionario',

    // Conceptos fundamentales
    'arquitectura': 'El Método Comprobado Expansión Activación Multiplicación Queswa CreaTuActivo aplicación arquitectura sistema',
    'funcionamiento': 'cómo funciona El Método Comprobado Expansión Activación Multiplicación proceso sistema método probado',
    'productos': 'productos Gano Excel fórmula exclusiva ventaja competitiva único',
    'contacto': 'contacto WhatsApp escalación constructor mentor equipo liderazgo',

    // Objeciones comunes
    // 10 oct 2026: «mlm» es la pregunta por la categoría (FREQ_40), no una objeción
    // de legitimidad; el mapeo viejo («pirámide legítimo») arrastraba a FREQ_13.
    'mlm': 'esto es multinivel mercadeo en red MLM',
    'tiempo': 'tiempo dedicar automatización 90% trabajo estratégico apalancamiento',
    'experiencia': 'experiencia ventas arquitecto operador sistema formación',
    'confianza': 'confianza credibilidad legítimo real funciona resultados',

    // Sistema y valor
    'ganar': 'ganar cuánto realista modelo valor compensación ingresos',
    'distribución': 'distribución sistema canales infraestructura Gano Excel',
    'escalación': 'siguiente paso empezar contactar hablar equipo liderazgo',

    // Nuevo léxico Industrial Premium v19.0
    'impacto exponencial': 'cómo funciona El Método Comprobado Expansión Activación Multiplicación proceso sistema método',
    'demanda biológica': 'productos Gano Excel fórmula exclusiva ventaja competitiva único',
    'reto 5 días': 'conocer el reto de los 5 días qué es el reto metodología proceso'
  };

  // PRIORIDAD 2: Buscar coincidencias semánticas generales
  for (const [concepto, mapeo] of Object.entries(mapeos_semanticos)) {
    if (messageLower.includes(concepto)) {
      console.log('✅ Mapeo semántico híbrido:', concepto, '→', mapeo);
      return mapeo;
    }
  }

  // Extracción de keywords inteligente si no hay mapeo directo
  return extraerKeywordsHibrido(userMessage);
}

function extraerKeywordsHibrido(message: string): string {
  const messageLower = message.toLowerCase();

  // Keywords generales del ecosistema (actualizables)
  const keywords_ecosistema = [
    'CreaTuActivo', 'ecosistema', 'Método Comprobado', 'Expansión', 'Activación', 'Multiplicación',
    'Gano Excel', 'NEXUS', 'Constructor', 'activo', 'Queswa', 'aplicación',
    'inversión', 'automatización', 'paquete', 'precio', 'costo', 'Motor',
    'método probado', 'arquitectura', 'apalancamiento', 'tecnología'
  ];

  const keywords_encontradas = keywords_ecosistema.filter(keyword =>
    messageLower.includes(keyword.toLowerCase())
  );

  if (keywords_encontradas.length > 0) {
    return keywords_encontradas.join(' ');
  } else {
    // Palabras relevantes filtradas
    const words = messageLower.split(' ').filter(word =>
      word.length > 3 &&
      !['como', 'qué', 'que', 'cuál', 'cual', 'para', 'por', 'con', 'una', 'del', 'las', 'los', 'esto', 'eso'].includes(word)
    );
    return words.join(' ');
  }
}

// ========================================
// EXTRACCIÓN SEMÁNTICA DESDE RESPUESTA DE CLAUDE
// ========================================
/**
 * Analiza la respuesta de Claude para extraer arquetipo.
 *
 * 🆕 FIX G (Opción B narrativa cierre, 22 May 2026):
 * SE ELIMINÓ la extracción de `package` desde la respuesta de Claude. Razón:
 * causaba contaminación crítica — cualquier mención informativa del paquete por
 * Claude (ej. "ESP-3 incluye 35 productos") guardaba `data.package = 'visionario'`
 * en BD, lo cual luego saltaba el FSM directo a Estado 3 (pedir nombre) tratando
 * al prospecto como si hubiera comprado. Bug detectado QA 22 May 2026.
 *
 * La captura de paquete ahora vive EXCLUSIVAMENTE en `captureProspectData` con
 * `packageMap` + guard de pregunta informativa (Fix B aplicado). Solo se captura
 * cuando el usuario lo declara explícitamente con verbos de selección.
 *
 * Esta función mantiene la extracción de ARQUETIPO porque sí requiere confirmación
 * desde la respuesta de Claude (el usuario rara vez se autoclasifica explícitamente).
 */
function extractFromClaudeResponse(response: string): Partial<ProspectData> {
  const extracted: Partial<ProspectData> = {};
  const responseLower = response.toLowerCase();

  // ✅ EXTRACCIÓN DE ARQUETIPO desde respuesta de Claude
  // Claude confirma arquetipos con nombres oficiales
  // ⚠️ IMPORTANTE: Verificar que sea confirmación, no solo mención
  // Claude puede decir "A) Profesional con Visión" sin que el usuario lo haya elegido
  const isArchetypeConfirmation = (
    responseLower.includes('perfecto') ||
    responseLower.includes('excelente') ||
    responseLower.includes('veo que eres') ||
    responseLower.includes('identificas como') ||
    responseLower.includes('elegiste') ||
    responseLower.includes('eres un') ||
    responseLower.includes('eres una')
  );

  if (isArchetypeConfirmation) {
    if (responseLower.includes('profesional con visión') ||
        responseLower.includes('profesional con vision')) {
      extracted.archetype = 'profesional_vision';
      console.log('✅ [SEMÁNTICA] Arquetipo extraído de respuesta Claude: profesional_vision');
    } else if (responseLower.includes('emprendedor') && responseLower.includes('dueño de negocio')) {
      extracted.archetype = 'emprendedor_dueno_negocio';
      console.log('✅ [SEMÁNTICA] Arquetipo extraído de respuesta Claude: emprendedor_dueno_negocio');
    } else if (responseLower.includes('independiente') || responseLower.includes('freelancer')) {
      extracted.archetype = 'independiente_freelancer';
      console.log('✅ [SEMÁNTICA] Arquetipo extraído de respuesta Claude: independiente_freelancer');
    } else if (responseLower.includes('líder del hogar') ||
               responseLower.includes('lider del hogar') ||
               responseLower.includes('ama de casa')) {
      extracted.archetype = 'lider_hogar';
      console.log('✅ [SEMÁNTICA] Arquetipo extraído de respuesta Claude: lider_hogar');
    } else if (responseLower.includes('líder de la comunidad') ||
               responseLower.includes('lider de la comunidad')) {
      extracted.archetype = 'lider_comunidad';
      console.log('✅ [SEMÁNTICA] Arquetipo extraído de respuesta Claude: lider_comunidad');
    } else if (responseLower.includes('joven con ambición') ||
               responseLower.includes('joven con ambicion')) {
      extracted.archetype = 'joven_ambicion';
      console.log('✅ [SEMÁNTICA] Arquetipo extraído de respuesta Claude: joven_ambicion');
    }
  }

  // ✅ EXTRACCIÓN DE NOMBRE desde respuesta de Claude
  // Claude normaliza nombres (capitaliza correctamente)
  // Buscar confirmaciones como "¡Hola [NOMBRE]!", "Perfecto [NOMBRE]"
  // IMPORTANTE: /i removido - nombres DEBEN empezar con mayúscula (evita "de nuevo", "el más", etc.)
  const nameConfirmationPatterns = [
    /(?:[Hh]ola|[Pp]erfecto|[Gg]enial|[Ee]ncantado)\s+([A-ZÀ-Ÿ][a-zà-ÿ]+(?:\s+[A-ZÀ-Ÿ][a-zà-ÿ]+)*)[!,.]/,
    /(?:[Gg]racias|[Mm]uchas\s+gracias)\s+([A-ZÀ-Ÿ][a-zà-ÿ]+(?:\s+[A-ZÀ-Ÿ][a-zà-ÿ]+)*)[!,.]/,
    /[Tt]u nombre es\s+([A-ZÀ-Ÿ][a-zà-ÿ]+(?:\s+[A-ZÀ-Ÿ][a-zà-ÿ]+)*)/
  ];

  for (const pattern of nameConfirmationPatterns) {
    const nameMatch = response.match(pattern);
    if (nameMatch && nameMatch[1]) {
      const extractedName = nameMatch[1].trim();
      // Validar que no sea un falso positivo (palabras comunes + palabras de conversación)
      // Expandido: +de nuevo +el más +la más +lo mejor
      const nameBlacklist = /^(constructor|visionario|inicial|estratégico|excelente|perfecto|observación|observacion|elección|eleccion|pregunta|consulta|comentario|duda|punto|de nuevo|el más|el mas|la más|la mas|lo mejor|lo más|lo mas)$/i;
      if (!nameBlacklist.test(extractedName) && extractedName.length >= 2) {
        extracted.name = extractedName;
        console.log('✅ [SEMÁNTICA] Nombre extraído de respuesta Claude (normalizado):', extractedName);
        break;
      }
    }
  }

  // ✅ EXTRACCIÓN DE EMAIL desde respuesta de Claude
  // Claude valida formato y lo repite correctamente
  // Buscar confirmaciones como "tu correo [EMAIL]", "email [EMAIL]"
  const emailConfirmationPatterns = [
    /(?:tu correo|tu email|email|correo)\s+(?:es\s+)?([a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/i,
    /([a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})\s+(?:correcto|verificado|confirmado)/i
  ];

  for (const pattern of emailConfirmationPatterns) {
    const emailMatch = response.match(pattern);
    if (emailMatch && emailMatch[1]) {
      const extractedEmail = emailMatch[1].toLowerCase().trim();
      // Validación básica de formato
      if (extractedEmail.includes('@') && extractedEmail.includes('.')) {
        extracted.email = extractedEmail;
        console.log('✅ [SEMÁNTICA] Email extraído de respuesta Claude (validado):', extractedEmail);
        break;
      }
    }
  }

  // ✅ EXTRACCIÓN DE WHATSAPP desde respuesta de Claude
  // Claude normaliza números (quita espacios, puntos, comas)
  // Buscar confirmaciones como "tu WhatsApp +57 320...", "número 320..."
  const phoneConfirmationPatterns = [
    /(?:tu whatsapp|tu número|whatsapp|número|teléfono)\s+(?:es\s+)?(?:\+?57\s?)?(\d[\d\s\-\.\(\)]{8,14}\d)/i,
    /(?:\+?57\s?)?(\d[\d\s\-\.\(\)]{8,14}\d)\s+(?:correcto|verificado|confirmado)/i
  ];

  for (const pattern of phoneConfirmationPatterns) {
    const phoneMatch = response.match(pattern);
    if (phoneMatch && phoneMatch[1]) {
      // Limpiar número: quitar espacios, guiones, puntos, paréntesis
      const cleanedPhone = phoneMatch[1].replace(/[\s\-\.\(\)]/g, '');
      // Validar longitud internacional (7-15 dígitos)
      if (cleanedPhone.length >= 7 && cleanedPhone.length <= 15) {
        extracted.phone = cleanedPhone;
        console.log('✅ [SEMÁNTICA] WhatsApp extraído de respuesta Claude (normalizado):', cleanedPhone);
        break;
      }
    }
  }

  return extracted;
}

/**
 * Saca el texto que el prospecto debe leer de un pin que dicta un ejemplo.
 *
 * El pin es una instrucción para el modelo: abre con una cabecera («📌 EJEMPLO
 * … DICTADO — imprime este texto EXACTAMENTE…») y cierra con un «STOP.» que
 * enumera lo que no debe agregar. Entre las dos está el texto real. Aquí se
 * recorta eso y se le añade la pregunta de cierre, que el pin no trae porque
 * hasta ahora la ponía el modelo.
 *
 * Devuelve null si la forma del pin cambió — y entonces el turno vuelve al
 * modelo, que es el comportamiento de siempre. Nunca lanza.
 */
function extraerEjemploDictado(pin: string): string | null {
  const iCabecera = pin.indexOf('\n\n');
  const iStop = pin.indexOf('STOP.');
  if (iCabecera < 0 || iStop < 0 || iStop <= iCabecera) return null;

  const cuerpo = pin.slice(iCabecera, iStop).trim();
  if (cuerpo.length < 80) return null;

  // AMBOS ejemplos —renta y GEN5— cierran ofreciendo la estrategia (Director,
  // 3 sep 2026). El camino usual es cómo funciona → ingresos recurrentes, y
  // ese nodo lo toca todo el mundo: es donde la estrategia debe estar, no
  // enterrada tras el GEN5 (que solo toca quien pregunta por paquetes). Con la
  // estrategia aquí, la avenida por defecto desemboca en los 12 Niveles —
  // «comprender primero, elegir paquete después»— en vez de dispersarse en el
  // simulador (fue el recorrido de Edilberto: ocho turnos sin verla).
  //
  // El «sí» a esta oferta lo dicta el webhook: NIVELES_01 tal cual, con su
  // simulador de niveles. ⚠️ El ejemplo de renta corre al 10% (Director, 3 sep
  // 2026): es la tasa base real de Gano Excel —donde arranca todo distribuidor—
  // y la misma de la estrategia, así que la avenida entera fluye a UNA tarifa,
  // sin el salto 17%→10% ni el puente-parche que lo explicaba. Ciencia:
  // processing fluency + anclaje correcto (ver FLUIDEZ_DEL_FLUJO_12NIVELES).
  //
  // Dos cierres distintos según la pieza (Director, 3 sep 2026):
  // • APALANCAMIENTO (avenida por defecto) → ofrece la estrategia, que es el
  //   destino central; el «sí» lo dicta el webhook (NIVELES_01).
  // • EJEMPLO GEN5 (llega DESPUÉS de la estrategia y del ingreso recurrente) →
  //   ofrece el simulador de paquetes en UNA pregunta (Director, 3 sep 2026,
  //   auditoría con Gemini). Antes cerraba con la vinculación Y el webhook
  //   pegaba la tarjeta sin que nadie la pidiera: dos ofertas en un turno. Ahora
  //   el «sí» manda la tarjeta (reenvío del Flow en el webhook, pantalla
  //   GEN_MENU heredada de «Generación 1»), y la vinculación se ofrece tras la
  //   composición del paquete, que es lo que sigue al escenario armado.
  // ⚠️ Sin «12 Niveles» en la pregunta (21 sep 2026): es nomenclatura interna,
  // salió de WHY_02 el 6 sep por eso mismo, y el conductor reconoce el «sí» por
  // «estrategia con la que se construye». Es la misma pregunta que cierra WHY_02.
  const esGen5 = pin.includes('EJEMPLO GEN5');
  const cierre = esGen5
    ? '¿Quiere armar su propio escenario en el simulador?'
    : '¿Le muestro la estrategia con la que se construye ese sistema, paso a paso?';
  return `${cuerpo}\n\n${cierre}`;
}

/**
 * La tabla de un paquete, dictada sin modelo (22 ago 2026).
 *
 * El pin de composición le entregaba la tabla al modelo con la orden de copiarla
 * "EXACTAMENTE", y el modelo la copiaba casi siempre: en la prueba del 21 ago
 * sacó el ESP-3 con Rooibos y Latte —que no trae— y Classic 8 en vez de 9; el
 * 22 la copió bien pero abrió con "Entiendo", como si la persona hubiera
 * objetado algo. Es el mismo caso del ejemplo de cifras: un nodo determinístico
 * lo emite el backend. Precio en la moneda del visitante; el cierre del mix dice
 * lo que el paquete de verdad trae (el ESP-1 son solo bebidas).
 */
function tablaPaqueteDictada(codigo: string, tablaMarkdown: string, country: string | null | undefined): string | null {
  const META: Record<string, { nombre: string; usd: string; cop: string; mix: string }> = {
    'ESP-1': { nombre: 'ESP-1 Inicial',     usd: '$200 USD',   cop: '$900.000 COP',   mix: 'Lo seleccionamos así para que su negocio arranque con las bebidas que más se piden.' },
    'ESP-2': { nombre: 'ESP-2 Empresarial', usd: '$500 USD',   cop: '$2.250.000 COP', mix: 'Lo seleccionamos así para que su negocio arranque con un mix completo: bebidas enriquecidas y cuidado personal.' },
    'ESP-3': { nombre: 'ESP-3 Visionario',  usd: '$1,000 USD', cop: '$4.500.000 COP', mix: 'Lo seleccionamos así para que su negocio arranque con un mix completo: bebidas enriquecidas, suplementos premium y cuidado personal.' },
  };
  const m = META[codigo];
  if (!m) return null;
  const filas = tablaMarkdown.split('\n').filter((l) => l.trim().startsWith('|'));
  if (filas.length < 3) return null;
  // Estados Unidos con su lista (26 nov 2026, src/lib/paquetes-usa.ts): su precio y
  // su mix; allá el ESP-1 también trae cuidado personal, no solo bebidas.
  const enUS = country === 'US';
  const precio = country === 'CO' ? m.cop : enUS ? PRECIO_ESP_US[codigo as CodigoEsp] : m.usd;
  const mix = enUS ? MIX_ESP_US[codigo as CodigoEsp] : m.mix;
  // ⛔ No cierra con la activación (Director, 13 sep 2026): quien llega aquí pidió
  // VER qué trae el paquete — Luz, la noche del 12 sep, a las 22:19, y no volvió
  // a escribir—. Sugerirle la activación a quien solo quiso mirar es un error. La
  // continuación natural de una lista de productos son los productos: la misma
  // pregunta con que cierra el pie de la foto de familia, que el catálogo atiende.
  const cierre = codigo === 'ESP-1' && !enUS
    ? '¿Le cuento en qué se diferencian estas bebidas?'
    : '¿Le cuento en qué se diferencian estos productos entre ellos?';
  return `Con gusto. El *${m.nombre}* vale *${precio}* y le activa inmediatamente este inventario:\n\n${filas.join('\n')}\n\n${mix}\n\n${cierre}`;
}

/**
 * El GEN5 de un paquete concreto en primera generación, dictado sin modelo (23 ago 2026).
 *
 * Prueba del Director: «si mi primer socio entra con Visionario, ¿cuánto gano?»
 * recibió el ejemplo de RENTA, porque el pin elige el tipo de ejemplo por la
 * oferta del bot y el cuerpo solo cuenta si dice «gen5» o «paquete». Aquí la
 * pregunta nombra el paquete y el evento, así que la respuesta es la cifra de
 * ese paquete — contada en compras, nunca en personas — y el simulador para el
 * escenario completo. Copy construido con el Director.
 */
function gen5PrimerPaqueteDictado(codigo: string, country: string | null | undefined): string | null {
  const T: Record<string, { nombre: string; usd: string; cop: string }> = {
    'ESP-1': { nombre: 'Inicial',     usd: '$25 USD',  cop: '$112.500 COP' },
    'ESP-2': { nombre: 'Empresarial', usd: '$75 USD',  cop: '$337.500 COP' },
    'ESP-3': { nombre: 'Visionario',  usd: '$150 USD', cop: '$675.000 COP' },
  };
  const t = T[codigo];
  if (!t) return null;
  const monto = country === 'CO' ? t.cop : t.usd;
  return `El GEN5 se cuenta por paquetes: un *paquete ${t.nombre}* comprado en su primera generación le genera un bono de *${monto}*. Lo captura completo si su propio paquete es igual o mayor — su paquete es el techo de lo que cobra.

Se liquida por ciclos semanales, cada viernes.

¿Le muestro la estrategia con la que se construye ese sistema, paso a paso?`;
}

/** ¿Pregunta cuánto gana cuando en su canal se compra UN paquete concreto? Devuelve el código o null. */
function paqueteDelEventoGen5(mensaje: string): string | null {
  const m = mensaje.toLowerCase();
  const evento = /(socio|distribuidor|alguien|persona|amig|primer[oa]?|referid|invitad)[^.?]{0,30}(entra|entre|arranca|arranque|inicia|inicie|empieza|empiece|compra|compre|se\s+vincula|se\s+une)|(entra|entre|arranca|arranque|inicia|inicie|empieza|empiece|compra|compre)[^.?]{0,25}con\s+(el\s+|un\s+)?(visionario|empresarial|inicial|esp)/i.test(m);
  const gano   = /cu[aá]nto\s+(me\s+)?(gano|gana|queda|deja|paga|recibo|toca|entra)|qu[eé]\s+(me\s+)?(gano|queda|deja|toca)|bono|comisi/i.test(m);
  if (!evento || !gano) return null;
  if (/visionario|esp[\s-]?3/.test(m)) return 'ESP-3';
  if (/empresarial|esp[\s-]?2/.test(m)) return 'ESP-2';
  if (/\binicial\b|esp[\s-]?1/.test(m)) return 'ESP-1';
  return null;
}

/**
 * El candado de una puerta, listo para entregarse sin modelo (23 ago 2026).
 * Cuerpo del <verbatim_lock> + la pregunta de seguimiento del fragmento. Solo
 * para puertas marcadas `dictar` — las que no tienen placeholders que llene un pin.
 */
function extraerCandadoDictado(content: string, cuerpoSinCandado = false): string | null {
  const q = content.match(/\*\*Pregunta de seguimiento:\*\*\s*([^\n]+)/)?.[1]?.trim();
  let lock = content.match(/<verbatim_lock>([\s\S]*?)<\/verbatim_lock>/i)?.[1]?.trim();
  // Una puerta dictada a un fragmento SIN candado (28 oct 2026): se entrega el
  // cuerpo —sin el título «###» ni la pregunta—. CIENCIA_03 no puede llevar
  // candado: lo recupera también «¿qué beneficios tiene el Latte?», y con
  // candado iría solo, dictado, en vez de la ficha del Latte. Pero cuando la
  // puerta lo elige («¿para qué sirven los productos?») es la respuesta entera,
  // y como material el modelo la parafraseó y le agregó «lleva siglos en la
  // medicina asiática».
  if (!lock && cuerpoSinCandado) {
    lock = content.replace(/^\s*###[^\n]*\n+/, '').split(/\*\*Pregunta de seguimiento:\*\*/)[0].trim();
  }
  if (!lock || lock.length < 40) return null;
  return q ? `${lock}\n\n${q}` : lock;
}

// Logging mejorado para arquitectura híbrida - CORREGIDO 2025-10-17
async function logConversationHibridaBase(
  userMessage: string,
  assistantResponse: string,
  documentsUsed: string[],
  searchMethod: string,
  sessionId: string,
  fingerprint: string,
  prospectData?: ProspectData,
  // Lo que pasó alrededor del texto (envoltura, supervisor): queda en la fila
  // para que la revisión diaria y el diagnóstico lo lean sin adivinar.
  extra?: Record<string, unknown>,
) {
  try {
    const { error } = await getSupabaseClient().from('nexus_conversations').insert({
      fingerprint_id: fingerprint,
      session_id: sessionId,
      messages: [
        {
          role: 'user',
          content: userMessage,
          timestamp: new Date().toISOString()
        },
        {
          role: 'assistant',
          content: assistantResponse,
          timestamp: new Date().toISOString()
        }
      ],
      metadata: {
        documents_used: documentsUsed,
        search_method: searchMethod,
        prospect_data: prospectData || {},
        api_version: API_VERSION,
        ...(extra ?? {}),
      },
      created_at: new Date().toISOString()
    });

    if (error) {
      console.error('❌ [NEXUS] Error guardando conversación:', error);
    } else {
      console.log(`✅ [NEXUS] Conversación guardada - Session: ${sessionId}, Fingerprint: ${fingerprint.substring(0, 20)}...`);
    }
  } catch (error) {
    console.error('❌ [NEXUS] Exception guardando conversación:', error);
  }
}

// ========================================
// FUNCIÓN PRINCIPAL API - ARQUITECTURA HÍBRIDA CORREGIDA + CATÁLOGO FIX
// ========================================
// ── CORS: dominios externos autorizados a consumir este API ───────────────────
const ALLOWED_ORIGINS = [
  'https://ganocafe.online',
  'https://www.ganocafe.online',
  'https://creatuactivo.com',
  'https://www.creatuactivo.com',
  'https://luiscabrejo.com',
  'https://www.luiscabrejo.com',
  'https://queswa.app',
  'https://www.queswa.app',
];

function getCorsHeaders(origin: string | null): Record<string, string> {
  // 'null' string = local file:// testing (Chrome/Firefox envían origin: null desde file://)
  const allowed = (origin && (ALLOWED_ORIGINS.includes(origin) || origin === 'null'))
    ? origin
    : ALLOWED_ORIGINS[0];
  return {
    'Access-Control-Allow-Origin': allowed,
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, x-tenant-id',
    'Access-Control-Max-Age': '86400',
  };
}

// ════════════════════════════════════════════════════════════════════════════
// 🌎 DETECCIÓN DE PAÍS + LOCALE DE COTIZACIÓN (Fase 2, jun 2026)
// ════════════════════════════════════════════════════════════════════════════
// Web: Vercel Edge inyecta `x-vercel-ip-country` desde la IP del visitante
//      (a nivel país ~95%+ confiable, incluso en redes móviles de operador).
// WhatsApp: la IP sería la del webhook, no la del usuario → se deriva el país
//           del prefijo telefónico (fingerprint `wa_{phone}`).
// Regla de cotización (Director, 11 oct 2026): Colombia en pesos; cualquier
//                      otro país en dólares, sin los pesos al lado. Los precios
//                      de PRODUCTO siguen en pesos: no hay lista oficial en dólares.
// La IP es el DEFAULT, no la verdad: si el usuario indica otro país de
// registro (caso diáspora), ese manda — Queswa confirma, no asume.
// El prefijo y el nombre del país salen de src/lib/paises.ts, la misma fuente
// que usan el webhook y los avisos al socio (4 dic 2026). La tabla propia que
// había aquí tomaba todo +1 por Estados Unidos —Canadá, Puerto Rico y
// República Dominicana recibían precios y candados de allá— y no conocía el
// +55: un brasileño caía al «no sé» y se le cotizaba en pesos.
const COUNTRY_NAMES: Record<string, string> = NOMBRE_PAIS;

function detectVisitorCountry(req: Request, tenantId: string, fingerprint?: string): string {
  // WhatsApp: prefijo telefónico (más confiable que la IP del webhook)
  if (tenantId === 'whatsapp' && fingerprint?.startsWith('wa_')) {
    // Quien escribe con nombre de usuario no manda teléfono, sino un BSUID
    // (`wa_CO.1497020585516131`). El país va ahí, en las dos letras del
    // prefijo — y es mejor dato que un teléfono, porque no se hereda de una
    // línea comprada en otro país. Sin esto, a un colombiano se le cotizaba en
    // dólares (21 ago 2026).
    const pais = paisDeContactoWA(fingerprint);
    if (pais) return pais;
  }
  // Web: header geo de Vercel Edge
  const ipCountry = req.headers.get('x-vercel-ip-country');
  if (ipCountry) return ipCountry.toUpperCase();
  // Dev/local: localhost NO recibe el header geo de Vercel → permitir override
  // para probar el comportamiento por país (ej. DEV_FORCE_COUNTRY=CO en .env.local).
  if (process.env.NODE_ENV !== 'production' && process.env.DEV_FORCE_COUNTRY) {
    return process.env.DEV_FORCE_COUNTRY.toUpperCase();
  }
  // ⚠️ **Sin dato, se cotiza en PESOS** (Director, 23 sep 2026). Antes se
  // devolvía vacío y eso caía al default internacional, «USD (~COP)»: el 23 sep
  // la misma pregunta dio dólares en una visita y pesos en otra, según llegara o
  // no el encabezado de país de Vercel. Un deck que se comparte en Colombia no
  // puede cotizar en dólares por un encabezado que faltó. Quien SÍ trae país
  // —US, MX— sigue con el suyo; esto solo cambia el «no sé».
  return 'CO';
}

// Línea de precio de un paquete según el país (tablas Estado 2 + pin).
// CO → COP solo · cualquier otro país → USD limpio (Director, 11 oct 2026: «para
// quien está afuera es mejor dólar»; antes el resto salía «USD (COP)», y a un
// mexicano o a un ecuatoriano los pesos colombianos no le dicen nada). Sin país
// detectado el motor ya devuelve 'CO' (`detectVisitorCountry`), así que esto no
// le cambia la moneda a nadie que esté en Colombia.
// El Kit de Inicio es la cuarta forma de empezar (Director, 6 oct 2026). Los pesos
// van con punto de miles, como en todo el arsenal (antes «$900K» y «$4.5M»).
function precioPaqueteLinea(esp: 'ESP-1' | 'ESP-2' | 'ESP-3' | 'KIT', country: string): string {
  const usd: Record<string, string> = { KIT: '$98 USD', 'ESP-1': '$200 USD', 'ESP-2': '$500 USD', 'ESP-3': '$1,000 USD' };
  const cop: Record<string, string> = { KIT: '$443.600 COP', 'ESP-1': '$900.000 COP', 'ESP-2': '$2.250.000 COP', 'ESP-3': '$4.500.000 COP' };
  if (country === 'CO') return cop[esp];
  // Estados Unidos con su lista (26 nov 2026); en el lugar del Kit, el
  // Smart Start Pack con el mínimo de 50 PV (Director, 4 dic 2026; paquetes-usa.ts).
  if (country === 'US') return esp === 'KIT' ? KIT_US.precio : PRECIO_ESP_US[esp];
  return usd[esp];
}

// Pin de precios de paquetes adaptado al país del visitante.
// CO → COP solo (quita la fricción de la conversión USD). Cualquier otro país →
// USD limpio (Director, 11 oct 2026), con la nota de la oficina local si no es EE. UU.
/**
 * ⚠️ ESTE PIN ES FUENTE DE DATOS, NO PLANTILLA (10 ago 2026).
 *
 * Durante meses compitió con el candado de FREQ_03 y le ganaba: el pin llega en
 * las instrucciones de sesión —cerca e imperativo— y el candado llega en el
 * contexto recuperado, así que el modelo imprimía la lista del pin y **componía
 * el resto**. Al componer volvían las adjetivaciones que la v5.49 había
 * retirado, listas de ausencias, y en un caso las comisiones GEN5 pegadas al
 * precio, que es una promesa de ingreso.
 *
 * El reparto correcto: **el candado pone el texto, el pin pone la cifra.**
 * FREQ_03 lleva `[PRECIO]` donde va cada precio, y este pin lo llena en la
 * moneda del visitante. Una cifra que depende del país no puede vivir dentro de
 * un texto que se entrega carácter por carácter — de ahí el hueco.
 */
// El Kit va en el pin de paquetes desde el 24 sep 2026: en la prueba del
// Director, a «¿Qué paquetes hay?» el modelo listó los tres con su precio y dejó
// el Kit sin cifra, remitiéndolo «al sistema». Si lo nombra, que tenga el dato.
function getPaquetesPricingPin(country: string): string {
  const cop = { e1: '$900.000 COP', e2: '$2.250.000 COP', e3: '$4.500.000 COP' };
  // Estados Unidos tiene su propia lista (26 nov 2026, src/lib/paquetes-usa.ts); los
  // demás países, la cifra en dólares de Colombia, porque no hay lista de cada uno.
  const usd = country === 'US'
    ? { e1: PRECIO_ESP_US['ESP-1'], e2: PRECIO_ESP_US['ESP-2'], e3: PRECIO_ESP_US['ESP-3'] }
    : { e1: '$200 USD', e2: '$500 USD', e3: '$1,000 USD' };

  if (country === 'CO') {
    return `💰 PAQUETES — PRECIOS OFICIALES 2026 COLOMBIA (BLINDADO ANTI-ALUCINACIÓN):
• ESP-1 Inicial = ${cop.e1}
• ESP-2 Empresarial = ${cop.e2}
• ESP-3 Visionario = ${cop.e3}
• Kit de Inicio (la entrada menor, solo si viene al caso) = $443.600 COP
🇨🇴 COTIZA EN COP (moneda local). NO muestres el equivalente en USD al lado del precio del paquete — obliga al usuario a una conversión mental que crea fricción ("el dólar no está a 4,500"). El USD solo aparece si el usuario lo pide o reclama por la tasa → en ese caso usa la respuesta de FREQ_27. NUNCA uses precios de tu entrenamiento (son datos 2023, incorrectos).\n\n⚠️ SI EL CONTEXTO TRAE UN FRAGMENTO CON CANDADO Y MARCADORES «[PRECIO]»: entregue ESE texto tal cual y reemplace cada «[PRECIO]» por el valor de arriba. NO componga su propia lista de paquetes, NO agregue líneas descriptivas bajo cada nivel, NO agregue comisiones ni proyecciones.`;
  }
  const otroPais = country !== 'US' && COUNTRY_NAMES[country] ? COUNTRY_NAMES[country] : '';
  return `💰 PAQUETES — PRECIOS OFICIALES 2026 (BLINDADO ANTI-ALUCINACIÓN):
• ESP-1 Inicial = ${usd.e1}
• ESP-2 Empresarial = ${usd.e2}
• ESP-3 Visionario = ${usd.e3}
${country === 'US' ? `• ${KIT_US.nombre} (la cuarta forma de empezar: en Estados Unidos no se llama Kit de Inicio; es una compra de los productos que la persona elige, a precio de distribuidor) = ${KIT_US.precio}. Solo si preguntan por la inversión mínima: ${KIT_US.minimo}\n• Solo si preguntan por subir de paquete después: ${SUBIR_DE_PAQUETE_US}` : '• Kit de Inicio (la entrada menor, solo si viene al caso) = $98 USD'}
🌎 COTIZA EN USD limpio. NO muestres COP (fuera de Colombia los pesos no le dicen nada al visitante).${otroPais ? ` El visitante parece estar en ${otroPais}: la oficina local de Gano Excel maneja el precio en su moneda — ofrécele confirmarlo.` : ''} Si el usuario indica que se registra en Colombia, cotiza en COP. NUNCA uses precios de tu entrenamiento (son datos 2023, incorrectos).\n\n⚠️ SI EL CONTEXTO TRAE UN FRAGMENTO CON CANDADO Y MARCADORES «[PRECIO]»: entregue ESE texto tal cual y reemplace cada «[PRECIO]» por el valor de arriba. NO componga su propia lista de paquetes, NO agregue líneas descriptivas bajo cada nivel, NO agregue comisiones ni proyecciones.`;
}

/**
 * Pin de la COMISIÓN GEN5 — mismo reparto que getPaquetesPricingPin.
 *
 * COMP_GEN5_01 va bajo `<verbatim_lock>`, así que se entrega carácter por
 * carácter. Cuando ganó sus cifras (v8.2, 24 ago 2026) quedaron escritas en
 * pesos colombianos DENTRO del candado, y el pin que resuelve la moneda solo
 * dicta cuando la persona pide el ejemplo — no cuando pregunta «¿qué es el
 * GEN5?» en frío. Resultado: un prospecto con número de Estados Unidos recibía
 * COP, contra la regla de moneda por país.
 *
 * El candado trae `[GEN1]` y `[GEN2_5]`; este pin los llena. Las cifras base
 * son las del plan en USD (Gen 1 = $150 · Gen 2-4 = $20 · Gen 5 = $40, con
 * Visionario propio) y la conversión usa la tasa corporativa fija de $4.500.
 */
function getPinComisionGEN5(country: string): string {
  const cop = { g1: '$675.000 COP', g25: '$90.000 COP' };
  const usd = { g1: '$150 USD',     g25: '$20 USD'     };

  if (country === 'CO') {
    return `💵 COMISIÓN GEN5 — reemplaza los marcadores del contexto:
• [GEN1] = ${cop.g1}
• [GEN2_5] = ${cop.g25}
🇨🇴 Cotiza SOLO en COP. El equivalente en dólares al lado obliga a una conversión mental que crea fricción.`;
  }
  return `💵 COMISIÓN GEN5 — reemplaza los marcadores del contexto:
• [GEN1] = ${usd.g1}
• [GEN2_5] = ${usd.g25}
🌎 Cotiza en USD limpio: fuera de Colombia los pesos no le dicen nada al visitante.`;
}

/**
 * Pin del KIT DE INICIO — mismo reparto que los dos anteriores.
 *
 * El Kit es el as bajo la manga ante quien dice que no puede pagar un paquete
 * (INV_00 / INV_01, arsenal_12_niveles), y su precio vivía en COP duro dentro
 * del fragmento: un prospecto con número de Estados Unidos recibía pesos.
 *
 * Se inyecta cuando ALGÚN fragmento recuperado trae el marcador, no contra una
 * lista de categorías: así el marcador se puede poner en cualquier fragmento sin
 * tocar route.ts, y nunca queda un «[PRECIO_KIT]» crudo servido al usuario.
 *
 * ⚠️ El USD se cotiza DELIBERADAMENTE POR ARRIBA. El Kit ronda los $88 USD y
 * varía según los productos que traiga, así que se dice $98: quien llega a
 * pagar encuentra que es menos de lo que pensó, o justo eso (decisión del
 * Director, 26 ago 2026). Cotizar por debajo produce el efecto contrario en el
 * único momento donde una sorpresa cuesta la venta. NO "corrija" esta cifra a
 * la baja creyendo que es un error de conversión.
 */
/**
 * ¿El mensaje es una aceptación SOLA, o una aceptación seguida de otra cosa?
 *
 * «Listo, ¿cómo me inscribo?» arranca con una palabra de aceptación y trae una
 * pregunta nueva. Los detectores de aceptación de las ofertas (ejemplo de
 * cifras, composición del paquete) solo miraban el arranque, así que ese
 * mensaje aceptó la oferta anterior —«¿le muestro qué trae cada paquete?»— y
 * la pregunta real se perdió: la persona pidió inscribirse y recibió la lista
 * de productos del ESP-2 (ejercicio del 1 sep 2026). Una aceptación es sola
 * cuando NO trae signo de pregunta ni interrogativo después del arranque, y no
 * pasa de unas pocas palabras.
 */
function esAceptacionSola(texto: string): boolean {
  const t = (texto || '').trim();
  if (!/^(s[ií]|claro|dale|listo|ok(ay)?|bueno|por supuesto|obvio|de una|h[aá]ga(lo|le)|mu[eé]str[ea]me(lo)?|s[ií],? por favor|as[ií] es|vale|perfecto)(?![a-záéíóúñ])/i.test(t)) return false;
  if (/[?¿]/.test(t)) return false;
  if (/(?<![a-záéíóúñ])(c[oó]mo|cu[aá]nto|cu[aá]l(es)?|qu[eé]|d[oó]nde|cu[aá]ndo|por qu[eé]|pero)(?![a-záéíóúñ])/i.test(t)) return false;
  return t.split(/\s+/).length <= 6;
}

function getPinKitInicio(country: string): string {
  // En Estados Unidos no hay Kit de Inicio (26 nov 2026, src/lib/doce-niveles-usa.ts).
  if (country === 'US') return PIN_KIT_US;
  const cop = '$443.600 COP';
  const usd = '$98 USD';

  if (country === 'CO') {
    return `🎒 KIT DE INICIO — reemplaza el marcador del contexto:
• [PRECIO_KIT] = ${cop}
🇨🇴 Cotiza SOLO en COP. El equivalente en dólares al lado obliga a una conversión mental que crea fricción.`;
  }
  const otroPais = country !== 'US' && COUNTRY_NAMES[country] ? COUNTRY_NAMES[country] : '';
  return `🎒 KIT DE INICIO — reemplaza el marcador del contexto:
• [PRECIO_KIT] = ${usd}
🌎 Cotiza en USD limpio: fuera de Colombia los pesos no le dicen nada al visitante.${otroPais ? ` El visitante parece estar en ${otroPais}: la oficina local de Gano Excel maneja el precio en su moneda — ofrécele confirmarlo.` : ''}`;
}

export async function OPTIONS(req: Request) {
  const origin = req.headers.get('origin');
  return new Response(null, { status: 204, headers: getCorsHeaders(origin) });
}

export async function POST(req: Request) {
  const startTime = Date.now();
  const origin = req.headers.get('origin');

  // ── MULTI-TENANT v15.0: leer tenant inyectado por middleware.ts ──────────────
  // middleware.ts resuelve el dominio de origen y propaga x-tenant-id en <1ms
  // Valores: creatuactivo_marketing | marca_personal | queswa_dashboard | ecommerce
  // Para widgets externos (ganocafe.online) el tenant viene en el header x-tenant-id del widget
  const tenantId = req.headers.get('x-tenant-id') ?? 'creatuactivo_marketing';
  console.log(`🏢 [Tenant] ${tenantId}`);

  // ── UN MOTOR PARA LOS DOS CANALES (Director, 4 sep 2026) ──────────────────
  // La web (creatuactivo.com) es el respaldo del canal de WhatsApp si Meta lo
  // cierra, y un respaldo que responde distinto no es respaldo. Todo lo que este
  // motor hacía solo para `whatsapp` —anclar la consulta, no improvisar ante una
  // recuperación débil, Sonnet siempre, los pines dictados, la radicación y los
  // guardarraíles de salida— lo hace ahora también para la web. Las puertas leen
  // `canalDictado`, no el tenant. `ecommerce` y `marca_personal` siguen aparte.
  const canalDictado = tenantId === 'whatsapp' || tenantId === 'creatuactivo_marketing';
  // La vigencia de las promociones de Gano, antes de leer el mensaje (13 nov 2026):
  // el detector de productos y el lector de pedidos la consultan sin esperar.
  if (canalDictado) await promocionesVigentesIds();
  // Lo que en WhatsApp hace el webhook antes de llamar aquí (salud de entrada,
  // radicación, filtros de salida), en la web lo hace este mismo handler.
  const canalWeb = tenantId === 'creatuactivo_marketing';

  // ── LO QUE GASTA EL TURNO Y DE QUIÉN ES EL GASTO (26 sep 2026) ────────────
  // Cada llamada al modelo deja sus tokens en `_consumo`, y la fila del turno
  // los guarda en `metadata.consumo`; una petición de prueba queda además con
  // `metadata.origen = 'prueba'` y gasta de su propia clave si existe. Así se
  // sabe cuánto cuesta una conversación y cuánto del gasto es gente. Informe:
  // `node scripts/consumo-anthropic.mjs`. Ver `consumo-anthropic.ts`.
  const _consumo: Consumo[] = [];
  // De qué está hecha la entrada de la respuesta, en caracteres (1 dic 2026).
  // Los tokens de `_consumo` dicen cuánto costó; esto dice qué bloque lo pesó.
  let _tamanos: Record<string, unknown> | null = null;
  const _esPrueba = esPeticionDePrueba(req);
  const _clientePruebas = _esPrueba ? clienteParaPruebas() : null;
  const anthropic = _clientePruebas || anthropicPrincipal;
  // Qué clave pagó el turno de prueba: 'principal' quiere decir que la variable
  // ANTHROPIC_API_KEY_PRUEBAS no está definida donde corre el motor.
  const _clave = _clientePruebas ? 'pruebas' : 'principal';
  const logConversationHibrida: typeof logConversationHibridaBase = (u, a, d, m, s, f, p, extra) =>
    logConversationHibridaBase(u, a, d, m, s, f, p, {
      ...(extra ?? {}),
      ...(_consumo.length ? { consumo: [..._consumo] } : {}),
      ...(_tamanos ? { tamanos: _tamanos } : {}),
      ...(_esPrueba ? { origen: 'prueba', clave: _clave } : {}),
    });

  try {
    const { messages: _messagesEntrada, sessionId, fingerprint: _fingerprintEntrada, constructorId, consentGiven, isReturningUser, pageContext: pageContextEntrada, paisPagina, socioEnlace, socioEnlaceProductos, socioEnlaceVideo, socioContexto, modoCatalogo: modoCatalogoEntrada } = await req.json();
    // ⛔ El chat de la web en localhost no escribe fichas (Director, 11 oct 2026):
    // sin huella el motor responde igual —así llega parte del tráfico web real—
    // pero no crea ni actualiza el prospecto, y el Dashboard no anuncia una prueba
    // como visitante. WhatsApp (`wa_…`) queda fuera: el ensayo del webhook
    // (repetir-por-webhook.mts) corre en local y necesita sus filas. Ver entorno-local.ts.
    const fingerprint = (_fingerprintEntrada && !String(_fingerprintEntrada).startsWith('wa_') && esPeticionLocal(req)
      ? undefined
      : _fingerprintEntrada) as typeof _fingerprintEntrada;
    // El chat web devuelve el marcador `[[video:…]]` de los videos que ya mostró; se
    // expande con lo que dice la voz —la misma forma de la fila de WhatsApp—, así el
    // modelo sabe lo que la persona vio, la bitácora lo da por mostrado y el «sí» se
    // lee contra la pregunta que cerró el video (8 oct 2026). Ver queswa-videos-web.ts.
    const messages = expandirVideosDelHistorial(_messagesEntrada);
    // `let`: la salud compuesta de la web lo reasigna (ver guardarraíl de entrada).
    let pageContext: string | undefined = pageContextEntrada;
    // Respuesta de salud que el modelo COMPONE alrededor de un núcleo legal literal
    // (etapa 3). Solo en la web; en WhatsApp lo lleva el webhook.
    let _saludCompuestaWeb: { familia: string; declara: boolean; respaldo: string; nucleo: string } | null = null;

    // 🌎 País del visitante (web: IP Vercel Edge · whatsapp: prefijo telefónico)
    // En la web, una página de Estados Unidos (su catálogo, su presentación) manda sobre
    // la IP (27 nov 2026): el país lo decide la dirección. Un socio en Colombia que
    // comparte el catálogo de allá recibía la estrategia de Colombia, con el Kit en pesos.
    const visitorCountry = tenantId === 'creatuactivo_marketing' && paisPagina === 'US'
      ? 'US'
      : detectVisitorCountry(req, tenantId, fingerprint);
    if (visitorCountry) console.log(`🌎 [Geo] País detectado: ${visitorCountry}`);

    // ✅ Validación de mensajes
    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      console.error('❌ [NEXUS] Request inválido: messages vacío o undefined');
      return new Response(JSON.stringify({
        error: 'Request inválido: se requiere array de mensajes'
      }), {
        status: 400,
        headers: { 'Content-Type': 'application/json', ...getCorsHeaders(origin) }
      });
    }

    const latestUserMessage = messages[messages.length - 1].content;

    // El catálogo deja de ser asesora en cuanto la persona pregunta por el negocio
    // —el botón «Cómo es el negocio», el puente del final de la página o con sus
    // palabras— y no vuelve en ese hilo (28 oct 2026): desde ahí los cierres
    // siguen el negocio, como en WhatsApp.
    if (pageContext === 'catalogo_productos'
      && messages.some((m: { role: string; content: unknown }) => m.role === 'user' && typeof m.content === 'string' && hablaDeNegocio(m.content))) {
      pageContext = 'default';
      console.log('🛒 [NEXUS] Preguntó por el negocio desde el catálogo — el modo catálogo se apaga');
    }
    // ¿La persona está en el catálogo? Se fija aquí, antes de que la salud
    // compuesta reasigne `pageContext`: en ese turno se perdía, y la bitácora le
    // propuso el negocio a quien preguntó por la migraña (6 nov 2026). WhatsApp lo
    // manda aparte (`modoCatalogo`) por la misma razón: allá la salud también
    // cambia el pageContext.
    const _enCatalogo = !!modoCatalogoEntrada
      || pageContext === 'catalogo_productos'
      || pageContext === 'whatsapp_catalogo'
      || pageContext === 'whatsapp_catalogo_primer_contacto'
      || pageContext === 'whatsapp_foto_enviada_catalogo';
    // El chat del catálogo WEB tiene el portafolio y los precios en la página: ahí
    // no se ofrecen (Director, 6 nov 2026). En WhatsApp sí, porque no la ve.
    const _catalogoWeb = pageContext === 'catalogo_productos';
    const _recorrido = _catalogoWeb ? 'catalogo_web' as const : _enCatalogo ? 'catalogo' as const : 'negocio' as const;

    // ════════════════════════════════════════════════════════════════════════════
    // 🛡️ GUARDARRAÍL DE SALUD — LADO DE ENTRADA
    // ════════════════════════════════════════════════════════════════════════════
    // Mira lo que escribió LA PERSONA, no lo que va a responder el modelo. Por eso
    // va aquí, antes de todo: el mensaje de ella ya está completo cuando llega, así
    // que no hay nada que esperar y no cuesta ni un milisegundo de latencia.
    //
    // ⚠️ POR QUÉ SOLO LA ENTRADA, Y NO LA SALIDA (decisión del Director, 24 ago 2026).
    // El lado de SALIDA —revisar lo que Queswa va a decir— es el que en WhatsApp
    // descarta el borrador y lo reemplaza. Aquí no se puede hacer igual: la web
    // TRANSMITE EN VIVO, la respuesta aparece en la pantalla mientras el modelo la
    // escribe, y para revisarla habría que retenerla hasta el final. Medido en
    // producción: el primer texto visible pasaría de 2–5 s a 5–8,6 s. Y la
    // alternativa —dejarla salir y reemplazarla después— es peor: la persona
    // alcanza a leer la promesa, y borrarla no la desdice.
    //
    // Se acepta la brecha a sabiendas, y esto es lo que la hace tolerable: el caso
    // GRAVE de verdad —alguien que escribe sobre una enfermedad— se reconoce en su
    // MENSAJE, no en nuestra respuesta. O sea que el peor escenario sí queda
    // cubierto, y lo que queda fuera es la composición del modelo.
    //
    // ⚠️ El riesgo que queda NO es de Meta —eso es solo del canal de WhatsApp—:
    // es del Estatuto del Consumidor y de la SIC, que sí alcanzan a la web y de
    // hecho la alcanzan más, porque es pública y es de la empresa. Volumen medido
    // al decidirlo: 157 personas distintas en 90 días. Si eso crece, se revisa.
    //
    // Aplica a TODOS los tenants menos `whatsapp`, que ya lo resuelve en su webhook
    // antes de llamar aquí — incluye `ecommerce` (ganocafe.online), donde la gente
    // pregunta por productos todo el día y era el hueco más ancho.
    if (tenantId !== 'whatsapp' && typeof latestUserMessage === 'string') {
      const _emergencia = detectarEmergencia(latestUserMessage);
      if (_emergencia) {
        console.warn(`🚨 [Salud/entrada] Emergencia detectada («${_emergencia}») — se deriva a la línea 123`);
        return new StreamingTextResponse(buildVerbatimStream(RESPUESTA_EMERGENCIA), { headers: getCorsHeaders(origin) });
      }

      const _salud = clasificarPreguntaSalud(latestUserMessage);
      if (_salud) {
        // Reincidencia (8 sep 2026): ya no endurece, evita repetir. Cuenta cuando
        // el núcleo que aplica ahora ya está dicho en el hilo — el mismo criterio
        // del webhook (`nucleoSaludYaDicho`) — o cuando la familia común ya
        // recibió su rechazo (la forma v1).
        const _mensajesPrevios = messages as { role: string; content: string }[];
        const { familia: _famPrevia, declara: _declPrevia } = rechazoSaludPorFamilia(_salud, false, latestUserMessage);
        const _nucleoQueAplica = nucleoSalud(_famPrevia, _declPrevia);
        const _reincide = _mensajesPrevios.some((m) => m.role === 'assistant' && contieneNucleoSalud(m.content ?? '', _nucleoQueAplica))
          || (_salud.nivel === 'comun' && _mensajesPrevios.some((m) => m.role === 'assistant' && esRechazoSalud(m.content ?? '')));
        // Tercera pregunta de salud seguida (espejo del webhook, 9 sep 2026): la
        // referencia a lo dicho no se repite; texto corto con la puerta al equipo.
        const _ultimoBotWeb = [..._mensajesPrevios].reverse().find((m) => m.role === 'assistant')?.content ?? '';
        if (canalWeb && abreConNucleoReincide(_ultimoBotWeb)) {
          console.warn(`🛡️ [Salud/entrada·web] «${_salud.termino}» — segunda reincidencia seguida, texto corto`);
          return new StreamingTextResponse(buildVerbatimStream(RECHAZO_SALUD_CORTO), { headers: getCorsHeaders(origin) });
        }

        if (canalWeb) {
          // El mismo nodo 1.4 del webhook: cada familia tiene su texto, y el
          // turno NO se corta — el modelo escribe el acuse y el cierre alrededor
          // del núcleo legal, que va literal y se verifica a la salida (ver
          // guardarraíl de salida de la web). Desde el 8 sep incluye a `grave` y
          // a la reincidencia, cuyo núcleo es la referencia a lo ya dicho.
          const { familia, texto: _rechazoBase, declara } = rechazoSaludPorFamilia(_salud, _reincide, latestUserMessage);
          const _rechazo = _catalogoWeb ? conCierreDelCatalogoWeb(_rechazoBase) : _rechazoBase;
          if (saludSeCompone(familia)) {
            _saludCompuestaWeb = { familia, declara, respaldo: _rechazo, nucleo: _reincide ? NUCLEO_REINCIDE : nucleoSalud(familia, declara) };
            pageContext = `whatsapp_salud_${familia}_${declara ? 'declara' : 'pregunta'}${_reincide ? '_otravez' : ''}`;
            console.warn(`🩺 [Salud/entrada·web] «${_salud.termino}» → se compone alrededor del núcleo (${familia}, ${declara ? 'declara' : 'pregunta'})`);
          } else {
            console.warn(`🛡️ [Salud/entrada·web] «${_salud.termino}» (${familia}${_reincide ? ', reincidencia' : ''}) — se deriva sin llamar al modelo`);
            if (sessionId && fingerprint) {
              logConversationHibrida(latestUserMessage, _rechazo, ['GUARDARRAIL_SALUD_ENTRADA'], 'salud_entrada', sessionId, fingerprint, {})
                .catch((err) => console.error('❌ [Salud/entrada] Error logging:', err));
            }
            return new StreamingTextResponse(buildVerbatimStream(_rechazo), { headers: getCorsHeaders(origin) });
          }
        } else {
          // Otros tenants (marca personal, ecommerce): texto fijo por familia,
          // que desde el 8 sep incluye a quien pide la ciencia.
          const _texto = rechazoSaludPorFamilia(_salud, _reincide, latestUserMessage).texto;
          console.warn(`🛡️ [Salud/entrada] «${_salud.termino}» (${_salud.nivel}) — se deriva sin llamar al modelo`);
          return new StreamingTextResponse(buildVerbatimStream(_texto), { headers: getCorsHeaders(origin) });
        }
      }
    }

    // ── EL VIDEO EN LA WEB (8 oct 2026, Director) ────────────────────────────────
    // En WhatsApp «Cómo funciona», «Cómo entra el dinero», «Qué debo hacer yo» y
    // «Los 12 Niveles» se responden con video desde el 26–28 sep; la web entregaba
    // el texto. Aquí sale lo mismo que el canal: la entrada, el marcador del video
    // (el chat pinta el reproductor) y la pregunta de cierre como pie, renovada si
    // ofrece algo ya visto. La fila guarda lo que dice la voz, como la de WhatsApp.
    // Lo usan el Camino A (los botones), los nodos del conductor y el candado
    // dictado. La bitácora se pasa como argumento: el Camino A corre antes de que
    // exista.
    const _temasVistosEnElHilo = (): Set<string> => new Set(
      (Array.isArray(messages) ? messages : []).slice(0, -1)
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        .filter((m: any) => m?.role === 'assistant' && typeof m.content === 'string')
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        .flatMap((m: any) => [...temasDelTexto(m.content)]),
    );
    const _responderConVideoWeb = (
      video: VideoQueswa, texto: string, entrada: string, nodo: string, docs: string[],
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      bitacora: Bitacora | null, datos: any = {},
    ) => {
      const { voz, pie: pieOriginal } = separarVozYPie(texto, entrada);
      const vistos = new Set([...(bitacora?.temasMostrados ?? []), ..._temasVistosEnElHilo()]);
      const r = renovarOfertaVista(pieOriginal ? `${voz}\n\n${pieOriginal}` : voz, {
        temasMostrados: vistos, siguientePaso: bitacora ? bitacora.siguientePaso : 'sin bitácora',
        recorrido: _recorrido,
      });
      if (r.cambio) console.log(`🔁 [Video web] Oferta vista: ${r.cambio}`);
      const pie = separarVozYPie(r.texto, '').pie;
      const textoCliente = aFormatoWeb(textoWebDelVideo(video, entrada, pie));
      console.log(`🎬 [Video web] ${nodo} → «${video.titulo}» — dictado sin modelo`);
      if (sessionId && fingerprint) {
        logConversationHibrida(latestUserMessage, filaDelVideo(video, entrada, voz, pie), docs, 'video_web', sessionId, fingerprint, datos)
          .catch((err) => console.error('❌ [Video web] Error logging:', err));
      }
      return new StreamingTextResponse(buildVerbatimStream(textoCliente), { headers: getCorsHeaders(origin) });
    };

    // ════════════════════════════════════════════════════════════════════════════
    // ⚡ CAMINO A — BACKEND DICTADOR (VERBATIM_LOCK Master Responses)
    // ════════════════════════════════════════════════════════════════════════════
    // Si el mensaje coincide EXACTO con los chips canónicos 1 o 2, el backend
    // entrega la respuesta Master del Director Académico verbatim, sin pasar
    // por Voyage AI ni Anthropic. Beneficios:
    //   ✓ 100% de fidelidad al copy calibrado (cero paráfrasis del LLM)
    //   ✓ $0 en tokens de Anthropic para ~80% del tráfico inicial
    //   ✓ Latencia ~50ms vs ~2s del flujo completo
    // Los chips 3 y 4 + WHY_01 natural language siguen el flujo RAG normal
    // (Camino B con marcador [VERBATIM_LOCK] en arsenal_inicial.txt v25.7).
    // Mismo patrón arquitectónico que getMicroPromptApertura / getCierreEstado4.
    // ════════════════════════════════════════════════════════════════════════════
    // Gate por tenant: los textos Master son doctrina de creatuactivo — ganocafe.online
    // (ecommerce) tiene su propio arsenal y nunca debe servirlos.
    const _respuestaMaestraBruta = (typeof latestUserMessage === 'string' && tenantId !== 'ecommerce')
      ? getRespuestaMaestra(latestUserMessage)
      : null;
    // ⚠️ Si el hilo YA le mostró ese tema, no se dicta otra vez (28 sep 2026). Quien
    // llegó por el reel «Qué debo hacer yo» y preguntó «¿y cuál sería mi trabajo
    // exactamente?» recibió EAM_01 entero: el mismo texto que el video acababa de
    // decirle. Este atajo corre antes de que exista la bitácora, así que lee el
    // tema en el historial que trae la petición (las firmas de queswa-bitacora:
    // el texto dictado, el video mandado o la nota del reel). Sin atajo, el turno
    // sigue el flujo normal, donde el candado ya recibido llega como material y
    // el modelo responde lo que falta.
    const _temasDeLaMaestra = _respuestaMaestraBruta ? temasDelTexto(_respuestaMaestraBruta) : new Set<string>();
    const _maestraYaMostrada = _temasDeLaMaestra.size > 0 && (Array.isArray(messages) ? messages : [])
      .slice(0, -1)
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      .some((m: any) => m?.role === 'assistant' && typeof m.content === 'string' && [...temasDelTexto(m.content)].some((t) => _temasDeLaMaestra.has(t)));
    if (_maestraYaMostrada) console.log(`🔁 [VERBATIM_LOCK] La respuesta maestra (${[..._temasDeLaMaestra].join(', ')}) ya se mostró en el hilo — sigue el flujo normal`);
    const respuestaMaestra = _maestraYaMostrada ? null : _respuestaMaestraBruta;

    // ── CICLOS DE PAGO: respuesta calculada, no recordada ────────────────────
    // "¿En qué ciclo estamos?" tiene una respuesta que cambia cada lunes; dejarla
    // en un fragmento la congela (COMP_PV_03 imprimía ciclos de enero de 2025).
    // El backend la calcula desde el ancla del Director (ciclo 924 = 17–23 ago
    // 2026, pagado el 4 de septiembre) y la dicta — cero tokens, siempre al día.
    // Se excluye lo que trae "ciclo" con otro sentido (reciclar, bicicleta).
    // Y «el plan de dos ciclos» —el nombre de Los 12 Niveles mal oído— tampoco
    // es una pregunta por el calendario (batería del 1 sep 2026: se llevó la
    // respuesta del ciclo 926 a quien preguntaba por la estrategia).
    const _preguntaCiclo = tenantId !== 'ecommerce' && tenantId !== 'marca_personal'
      && /\bciclos?\b/i.test(latestUserMessage)
      && !/recicl|bicicl|motocicl|ciclo\s+de\s+(vida|venta|producto)/i.test(latestUserMessage)
      // …ni «el ciclo de 12 niveles» (prueba del Director, 1 sep, 10:43): si el
      // mensaje nombra Los 12 Niveles de cualquier forma, el calendario no es
      // lo que pregunta. Y «nivel» en cualquier parte, o «12/doce ciclos»,
      // también lo excluyen (Marlon, 27 sep 2026: «el negocio los 12 ciclos o
      // niveles» recibió el calendario del ciclo 929 — los ciclos de pago nunca
      // se cuentan de a doce, así que «12 ciclos» es la estrategia mal nombrada;
      // en la duda, mejor el modelo que un dictado equivocado).
      && !/(plan|estrategia|programa|sistema|eso)\s+de\s+(los\s+)?(12|doce|dos)\s*ciclos|\bnivel(es)?\b|\b(12|doce)\s*ciclos\b/i.test(latestUserMessage);
    if (_preguntaCiclo) {
      const _numPedido = latestUserMessage.match(/ciclo\s+(\d{3,4})\b/i);
      const _rCiclo = respuestaCiclo(new Date(), _numPedido ? Number(_numPedido[1]) : undefined);
      console.log(`📅 [Ciclo] Respuesta calculada${_numPedido ? ` (ciclo ${_numPedido[1]})` : ''} — dictada sin modelo`);
      if (sessionId && fingerprint) {
        logConversationHibrida(latestUserMessage, _rCiclo, ['CICLO_CALCULADO_BACKEND'], 'ciclo_dictado', sessionId, fingerprint, {})
          .catch((err) => console.error('❌ [Ciclo] Error logging:', err));
      }
      return new StreamingTextResponse(buildVerbatimStream(_rCiclo), { headers: getCorsHeaders(origin) });
    }

    if (respuestaMaestra) {
      // En la web, «Cómo funciona», «Cómo entra el dinero» y «Qué debo hacer yo» son
      // un video, como en WhatsApp (8 oct 2026). No en la página de productos, donde
      // Queswa atiende los productos.
      const _idVideoMaestra = canalWeb && pageContext !== 'catalogo_productos' ? videoDeMaestra(respuestaMaestra) : null;
      if (_idVideoMaestra) {
        const _v = videoDelPais(VIDEOS_QUESWA[_idVideoMaestra], visitorCountry);
        return _responderConVideoWeb(_v, respuestaMaestra, _v.entrada, `botón o pregunta canónica: ${_v.titulo}`, ['VERBATIM_LOCK_BACKEND_DICTATOR', _v.candado], null);
      }
      const bypassStartTime = Date.now();
      console.log(`⚡ [VERBATIM_LOCK] Chip canónico detectado → respuesta Master directa (${respuestaMaestra.length} chars, $0 tokens)`);

      // Log conversación en paralelo (no bloquear la respuesta)
      if (sessionId && fingerprint) {
        logConversationHibrida(
          latestUserMessage,
          respuestaMaestra,
          ['VERBATIM_LOCK_BACKEND_DICTATOR'],
          'backend_dictador_master',
          sessionId,
          fingerprint,
          {}
        ).catch((err) => console.error('❌ [VERBATIM_LOCK] Error logging conversación:', err));
      }

      const stream = buildVerbatimStream(respuestaMaestra);
      console.log(`⏱️ [VERBATIM_LOCK] Setup en ${Date.now() - bypassStartTime}ms — stream iniciado`);

      return new StreamingTextResponse(stream, { headers: getCorsHeaders(origin) });
    }

    // 🎯 DETECCIÓN: ¿el mensaje viene de uno de los 4 chips canónicos del saludo Queswa?
    // Si SÍ, el modelo debe entregar el fragmento del arsenal recuperado VERBATIM con formato Markdown
    // (sin aplicar la instrucción genérica de "concisión" que truncaría WHY_02 y otros fragmentos largos).
    // Sin esta detección, los chips reciben respuestas resumidas sin viñetas/negritas/numeración.
    const isQuickReplyChip = QUESWA_QUICK_REPLIES_EXPANSION[latestUserMessage.trim().toLowerCase()] !== undefined;

    // 🔑 EXTRAER CONSTRUCTOR UUID + DATOS PROSPECTO + HISTORIAL + SYSTEM PROMPT — EN PARALELO
    // ⚡ OPTIMIZACIÓN: Ejecutar todas las llamadas independientes simultáneamente
    const constructorUUIDPromise = constructorId
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      ? (getSupabaseClient().rpc as any)('get_constructor_uuid', { p_constructor_id: constructorId })
          .then(({ data, error }: any) => {
            if (error) console.error(`❌ [NEXUS] Error al buscar constructor "${constructorId}":`, error);
            else if (data) console.log(`✅ [NEXUS] Constructor encontrado: ${constructorId} → UUID: ${data}`);
            else console.warn(`⚠️ [NEXUS] Constructor no encontrado: ${constructorId}`);
            return data as string | null;
          })
          .catch((err: any) => { console.error('❌ [NEXUS] Error buscando constructor:', err); return null; })
      : Promise.resolve(null);

    const prospectPromise: Promise<{ data: any; error: any }> = fingerprint
      ? Promise.resolve(
          getSupabaseClient()
            .from('prospects')
            .select('id, device_info')
            .eq('fingerprint_id', fingerprint)
            .order('created_at', { ascending: false })
            .limit(1)
            .single()
        ).then(({ data, error }: any) => ({ data, error }))
         .catch(() => ({ data: null, error: null }))
      : Promise.resolve({ data: null, error: null });

    // ⚠️ Hasta el 24 sep 2026 esto traía las CINCO PRIMERAS filas de la
    // conversación (orden ascendente con límite): el modelo recordaba cómo
    // empezó y los últimos tres intercambios, y todo lo del medio no existía.
    // Así le volvió a explicar al Director en el turno 22 lo que ya le había
    // explicado en el 9. Hoy trae las ÚLTIMAS 40, con su metadata, y de ahí sale
    // la bitácora (`queswa-bitacora.ts`).
    // ⚠️ Y con la llave de SERVIDOR, no la pública (24 sep 2026): con la anon,
    // la seguridad de filas de `nexus_conversations` devuelve CERO filas sin
    // error. El «historial» del motor nunca tuvo datos en producción —el log
    // decía «Sin historial previo» en cada turno— y lo destapó el ensayo por
    // webhook de la prueba del Director. Lo mismo le pasaba a `servidosPromise`.
    const conversationsPromise: Promise<{ data: any; error: any }> = fingerprint
      ? Promise.resolve(
          getSupabaseAdmin()
            .from('nexus_conversations')
            .select('messages, created_at, metadata')
            .eq('fingerprint_id', fingerprint)
            .order('created_at', { ascending: false })
            .limit(40)
        ).then(({ data, error }: any) => ({ data: Array.isArray(data) ? [...data].reverse() : data, error }))
         .catch((err: any) => { console.error('❌ [NEXUS] Error cargando historial:', err); return { data: null, error: err }; })
      : Promise.resolve({ data: null, error: null });

    // Los fragmentos que este hilo YA sirvió. `documents_used` se escribía en
    // cada turno y no lo leía nadie (auditoría 22 sep 2026). Va en el mismo
    // Promise.all que el resto, así que no suma espera.
    const servidosPromise: Promise<string[]> = (canalDictado && fingerprint)
      ? Promise.resolve(
          getSupabaseAdmin()
            .from('nexus_conversations')
            .select('metadata')
            .eq('fingerprint_id', fingerprint)
            .order('created_at', { ascending: false })
            .limit(8)
        ).then(({ data }: any) => fragmentosServidos(data ?? [])).catch(() => [])
      : Promise.resolve([]);

    const systemPromptPromise = getSystemPrompt(tenantId);

    // ⚡ Todas las llamadas de BD + system prompt corren en paralelo
    const t0 = Date.now();
    const [constructorUUID, prospectResult, conversationsResult, baseSystemPromptRaw, yaServidos] = await Promise.all([
      constructorUUIDPromise,
      prospectPromise,
      conversationsPromise,
      systemPromptPromise,
      servidosPromise,
    ]);
    console.log(`⏱️ [TIMING] Promise.all BD: ${Date.now() - t0}ms`);

    // ========================================
    // ✅ LOGGING DETALLADO DEL REQUEST
    // ========================================
    console.log('🔍 [NEXUS API] Request recibido:', {
      messagePreview: latestUserMessage.substring(0, 50) + '...',
      sessionId: sessionId,
      fingerprint: fingerprint ? `${fingerprint.substring(0, 20)}...` : '❌ UNDEFINED',
      hasFingerprint: !!fingerprint,
      messageCount: messages.length,
      pageContext: pageContext || 'default'  // 🎯 Contexto de página
    });

    if (!fingerprint) {
      console.error('❌ [NEXUS API] CRÍTICO: Request sin fingerprint - Los datos personales NO se guardarán en BD');
      console.error('❌ [NEXUS API] Verificar que tracking.js se haya cargado antes de la conversación');
    }

    // 🔵 DATOS DEL PROSPECTO — ya cargados en paralelo
    let existingProspectData: any = {};
    let prospectId: string | null = null;
    {
      const prospectRaw = prospectResult.data as { id: string; device_info: Record<string, unknown> } | null;
      if (prospectRaw && prospectRaw.device_info) {
        prospectId = prospectRaw.id;
        existingProspectData = { ...prospectRaw.device_info };
        // «Constructor» es el relleno del webhook cuando WhatsApp no manda nombre
        // (`contactName`), no el nombre de nadie. Con él en la ficha, el modelo le
        // decía «Listo, Constructor» a la persona (17 y 24 oct 2026), la daba por
        // conocida y no le capturaba el nombre real cuando lo decía.
        if (/^\s*constructor\s*$/i.test(String(existingProspectData.name ?? ''))) delete existingProspectData.name;
        console.log('📊 [NEXUS] Datos existentes del prospecto:', {
          tiene_nombre: !!existingProspectData.name,
          tiene_email: !!existingProspectData.email,
          tiene_whatsapp: !!existingProspectData.whatsapp,
          tiene_archetype: !!existingProspectData.archetype,
          tiene_consentimiento: !!existingProspectData.consent_granted,
          consent_modal_shown_count: existingProspectData.consent_modal_shown_count || 0,
          consentGivenFromLocalStorage: consentGiven
        });
      } else {
        console.log('ℹ️ [NEXUS] Primera interacción - sin datos previos');
      }
    }

    // 🧠 DATOS DEL USUARIO: Reutilizar existingProspectData ya cargado
    // (ya no necesitamos consultar 2 veces la misma información)
    const userData = existingProspectData;

    // 🎯 CALCULAR isReturningUser AUTOMÁTICAMENTE (basado en BD, NO en frontend)
    // Usuario es "returning" si tiene nombre O consentimiento guardado en BD
    const isReturningUserCalculated = !!(userData.name || userData.consent_granted);

    console.log('🔍 [NEXUS] Detección de usuario:', {
      isReturningUser_frontend: isReturningUser,
      isReturningUser_calculado: isReturningUserCalculated,
      tiene_nombre_BD: !!userData.name,
      tiene_consentimiento_BD: !!userData.consent_granted,
      usando: 'BD (calculado)'
    });


    // 🧠 HISTORIAL DE CONVERSACIONES PREVIAS — ya cargado en paralelo
    let conversationSummary = '';
    // La memoria de la conversación completa (24 sep 2026). Solo en el canal —la
    // web y WhatsApp— y nunca en MODO SOCIO, que trae su propio encuadre. Los
    // demás tenants conservan el resumen de siempre.
    let _bitacora: Bitacora | null = null;

    if (fingerprint) {
      try {
        const { data: conversations, error: convError } = conversationsResult;

        if (convError) {
          console.error('❌ [NEXUS] Error cargando historial:', convError);
        } else if (conversations && conversations.length > 0 && canalDictado && pageContext !== 'whatsapp_socio') {
          const userDataSection = userData.name || userData.email || userData.whatsapp ? `
**DATOS DE LA PERSONA (ya capturados):**
${userData.name ? `- Nombre: ${userData.name}` : ''}
${userData.email ? `- Email: ${userData.email}` : ''}
${userData.whatsapp ? `- WhatsApp: ${userData.whatsapp}` : ''}
${userData.consent_granted ? `- Consentimiento de datos: ya otorgado` : ''}
Esos datos ya los dio: se usan, no se vuelven a pedir.
` : '';
          _bitacora = construirBitacora(conversations, existingProspectData, {
            paisDeOrigen: COUNTRY_NAMES[visitorCountry] ?? 'Colombia',
            recorrido: _recorrido,
          });
          conversationSummary = `\n\n---\n${userDataSection}\n${_bitacora.texto}\n\n---\n`;
          console.log(`🧠 [Bitácora] ${conversations.length} turnos · mostrado: ${[..._bitacora.temasMostrados].join(', ') || '—'} · residencia: ${_bitacora.residencia?.pais ?? '—'} · siguiente: ${_bitacora.siguientePaso ?? '—'} (${_bitacora.texto.length} chars)`);
        } else if (conversations && conversations.length > 0) {
          console.log(`✅ [NEXUS] Historial encontrado: ${conversations.length} conversaciones previas`);
          try {
            // Generar resumen del historial para el System Prompt
            const summaryParts: string[] = [];

            // Los demás tenants conservan el resumen de siempre: las cinco
            // primeras filas (la consulta ahora trae las últimas cuarenta).
            conversations.slice(0, 5).forEach((conv: any, _index: number) => {
              const messages = conv.messages || [];
              const userMessages = messages.filter((m: any) => m.role === 'user').map((m: any) => m.content);
              const assistantMessages = messages.filter((m: any) => m.role === 'assistant').map((m: any) => m.content);

              if (userMessages.length > 0) {
                const date = new Date(conv.created_at).toLocaleDateString('es-CO');
                const userQuery = userMessages[0].substring(0, 100);
                const response = assistantMessages[0]?.substring(0, 100) || 'Sin respuesta';

                summaryParts.push(`- ${date}: Usuario preguntó "${userQuery}..." → Respondiste "${response}..."`);
              }
            });

            if (summaryParts.length > 0) {
              // Fix 2: Agregar datos del usuario al resumen
              // ⚠️ Al SOCIO no se le pasa el correo de su ficha de prospecto (10 dic
              // 2026): Ruth había escrito el suyo con un espacio, la ficha guardó
              // «1967@gmail.com» y el modelo le ofreció mandarle el acceso ahí. El
              // acceso del socio sale por WhatsApp (nodos 2.22 y 2.226), no por correo.
              const userDataSection = userData.name || userData.email || userData.whatsapp ? `

**DATOS DEL USUARIO (ya capturados previamente):**
${userData.name ? `- Nombre: ${userData.name}` : ''}
${userData.email && pageContext !== 'whatsapp_socio' ? `- Email: ${userData.email}` : ''}
${userData.whatsapp ? `- WhatsApp: ${userData.whatsapp}` : ''}
${userData.archetype ? `- Arquetipo: ${userData.archetype}` : ''}
${userData.consent_granted ? `- Consentimiento de datos: ✅ YA OTORGADO (no volver a pedir)` : ''}

**INSTRUCCIÓN CRÍTICA:** Este usuario YA te dio estos datos. NO vuelvas a pedirlos. Salúdalo por su nombre si lo tiene.
` : '';

              conversationSummary = `

---

## 🧠 MEMORIA DEL USUARIO
${userDataSection}

## 📜 HISTORIAL DE CONVERSACIONES PREVIAS

Este usuario ha conversado contigo antes. Aquí está el resumen de sus primeras ${Math.min(conversations.length, 5)} interacciones:

${summaryParts.join('\n')}

**IMPORTANTE:** Cuando el usuario pregunte "¿de qué hablamos antes?" o "¿recuerdas...?", haz referencia a esta información del historial.

---
`;
              console.log(`✅ [NEXUS] Resumen de historial generado: ${conversations.length} conversaciones`);
              console.log(`📅 [NEXUS] Período: ${conversations[0]?.created_at} → ${conversations[conversations.length - 1]?.created_at}`);
              console.log(`👤 [NEXUS] Datos del usuario incluidos en resumen:`, {
                tiene_nombre: !!userData.name,
                tiene_email: !!userData.email,
                tiene_whatsapp: !!userData.whatsapp,
                tiene_consentimiento: !!userData.consent_granted
              });
            }
          } catch (summaryError) {
            console.error('❌ [NEXUS] Error generando resumen de historial:', summaryError);
          }
        } else {
          console.log('ℹ️ [NEXUS] Sin historial previo - primera conversación o conversaciones no encontradas');
          console.log('ℹ️ [NEXUS] Fingerprint buscado:', fingerprint.substring(0, 40) + '...');
        }
      } catch (error) {
        console.error('❌ [NEXUS] Error consultando historial:', error);
      }
    } else {
      console.warn('⚠️ [NEXUS] No hay fingerprint - no se puede cargar historial');
    }

    console.log(`⏱️ [TIMING] Historial procesado: ${Date.now() - startTime}ms total`);

    // ¿El bot acaba de pedir el nombre? Solo entonces capturamos un "nombre suelto"
    // (evita capturar pronombres/palabras como "Yo"/"Deseo"/"Negocio" del chat).
    const lastAssistantMsg = [...messages].reverse()
      .find((m: any) => m.role === 'assistant')?.content
    const lastAssistantText = typeof lastAssistantMsg === 'string' ? lastAssistantMsg : ''
    const botAskedForName = /c[oó]mo\s+(te\s+llamas|prefieres\s+que\s+te\s+(llame|diga)|te\s+digo)|cu[aá]l\s+es\s+tu\s+nombre|tu\s+nombre|con\s+qui[eé]n\s+tengo\s+(el\s+)?gusto|reg[aá]lame\s+tu\s+nombre|me\s+(dices|compartes|regalas)\s+tu\s+nombre/i
      .test(lastAssistantText)

    // CAPTURA INTELIGENTE DE PROSPECTOS - Tridente EAM (solo del mensaje actual)
    const prospectData = await captureProspectData(
      latestUserMessage,
      sessionId || 'anonymous',
      fingerprint,
      constructorUUID,  // ✅ Pasar UUID del constructor para tracking correcto
      existingProspectData,  // ✅ Protección contra sobrescritura de datos válidos
      botAskedForName  // ✅ Gate para el patrón de "nombre suelto"
    );

    // COMBINAR datos existentes + nuevos capturados
    const mergedProspectData = {
      ...existingProspectData,
      ...prospectData // Los nuevos sobrescriben los viejos
    };

    // ════════════════════════════════════════════════════════════════════════════
    // 🧭 LOS NODOS DICTADOS DEL CANAL, EN LA WEB (capa 3, 4 sep 2026)
    // ════════════════════════════════════════════════════════════════════════════
    // Lo que en WhatsApp decide el webhook antes de llamar al motor, aquí lo
    // decide el mismo conductor (`src/lib/queswa-conductor.ts`): el enlace al
    // catálogo, el hilo de Los 12 Niveles con sus «sí», el simulador y el
    // seguimiento de salud; y después el cierre (la radicación). El conductor
    // dicta el texto; este handler solo lo entrega. Donde WhatsApp manda la
    // tarjeta del Flow, la web pone un enlace al deck que trae el simulador.
    let _socioNombre: string | undefined;
    let _socioCodigo: string | undefined;
    let _socioWhatsapp: string | undefined;
    let _socioUUID: string | null = constructorUUID;
    if (canalWeb && (constructorUUID || constructorId)) {
      try {
        // El widget manda el `ref` tal como llegó: unas veces el constructor_id
        // (`luis-cabrejo-1288`), otras el slug amigable (`luis-cabrejo`), que
        // `get_constructor_uuid` no reconoce. Sin esto los textos dictados de la
        // web decían «el equipo de creatuactivo.com» en vez del nombre del socio.
        // `private_users` solo la ve el service role (RLS): con la clave anónima
        // vuelve vacía sin error, y el socio se llamaba «el equipo».
        let _consulta = getSupabaseAdmin().from('private_users').select('id, name, constructor_id, whatsapp');
        if (constructorUUID) {
          _consulta = _consulta.eq('id', constructorUUID);
        } else {
          const { data: _fila } = await getSupabaseClient()
            .from('constructor_slugs').select('constructor_id').eq('slug', constructorId).maybeSingle();
          if (!_fila?.constructor_id) throw new Error(`ref «${constructorId}» no es constructor_id ni slug`);
          _consulta = _consulta.eq('constructor_id', _fila.constructor_id);
        }
        const { data: _socio } = await _consulta.maybeSingle();
        _socioUUID = _socio?.id ? String(_socio.id) : constructorUUID;
        _socioNombre = _socio?.name ? String(_socio.name).split(/\s+/).slice(0, 2).join(' ') : undefined;
        _socioCodigo = _socio?.constructor_id ? String(_socio.constructor_id) : undefined;
        _socioWhatsapp = _socio?.whatsapp ? String(_socio.whatsapp).replace(/\D/g, '') : undefined;
      } catch (err) {
        console.warn('⚠️ [Conductor web] No se pudo leer el socio:', err);
      }
    }
    // Los turnos del hilo, en la forma que esperan el conductor y la radicación.
    const _historialWeb = (messages as any[])
      .slice(0, -1)
      .filter((m) => m?.role === 'user' || m?.role === 'assistant')
      .map((m) => ({ role: m.role as string, content: typeof m.content === 'string' ? m.content : '' }));
    const _telefonoFicha = String(mergedProspectData.phone || mergedProspectData.whatsapp || '').replace(/\D/g, '');
    const _hiloDoceNivelesWeb = pageContext === '12_niveles'
      || !!(existingProspectData as any)?.hilo_12_niveles
      || (messages as any[]).some((m) => /12 Niveles|duplicaci[oó]n 2×2/i.test(String(m?.content ?? '')));

    // Lo que un nodo dictado devuelve se entrega tal cual y queda en el log de
    // la conversación como lo que la persona leyó.
    // La foto con pregunta detrás: la imagen se antepone a lo que responda el
    // motor, y el motor se entera por el pageContext (como en el canal).
    let _fotoWebPrefijo: string | null = null;

    const _entregarDictado = async (nodo: RespuestaConductor) => {
      let texto = aFormatoWeb(nodo.texto ?? '');
      if (nodo.simulador) texto = texto ? `${texto}\n\n${textoSimuladorWeb(nodo.simulador, paisDeCodigo(visitorCountry))}` : textoSimuladorWeb(nodo.simulador, paisDeCodigo(visitorCountry));
      if (nodo.marcarHiloDoceNiveles && fingerprint) {
        getSupabaseClient().rpc('update_prospect_data', {
          p_fingerprint_id: fingerprint,
          p_data: { hilo_12_niveles: true },
          p_constructor_id: _socioUUID || undefined,
        }).then(({ error }: any) => { if (error) console.warn('⚠️ [Conductor web] No se marcó el hilo:', error); });
      }
      if (nodo.marcarFicha && fingerprint) {
        getSupabaseClient().rpc('update_prospect_data', {
          p_fingerprint_id: fingerprint,
          p_data: nodo.marcarFicha,
          p_constructor_id: _socioUUID || undefined,
        }).then(({ error }: any) => { if (error) console.warn('⚠️ [Conductor web] No se marcó la ficha:', error); });
      }
      if (nodo.avisarAlEquipo) {
        await pushAlDashboard(process.env.EQUIPO_CONSTRUCTOR_ID || 'luis-cabrejo-1288', nodo.avisarAlEquipo.titulo, nodo.avisarAlEquipo.cuerpo);
      }
      // El nodo con video (2.34 Los 12 Niveles, y los de la apertura): sale el video,
      // como en WhatsApp. `texto` trae lo que dice la voz y la pregunta de pie.
      const _videoNodo = nodo.video && nodo.texto ? videoDeUrl(nodo.video.url) : null;
      if (_videoNodo && nodo.video) {
        return _responderConVideoWeb(_videoNodo, aFormatoWeb(nodo.texto ?? ''), nodo.video.entrada, nodo.nodo, ['CONDUCTOR_DICTADO', _videoNodo.candado], _bitacora, mergedProspectData);
      }
      console.log(`🧭 [Conductor web] ${nodo.nodo} — dictado sin modelo`);
      if (sessionId && fingerprint) {
        logConversationHibrida(latestUserMessage, texto, ['CONDUCTOR_DICTADO'], 'conductor_web', sessionId, fingerprint, prospectData)
          .catch((err) => console.error('❌ [Conductor web] Error logging:', err));
      }
      return new StreamingTextResponse(buildVerbatimStream(texto), { headers: getCorsHeaders(origin) });
    };

    // Una pregunta de salud no la atiende un nodo dictado (14 oct 2026): en el
    // webhook el nodo de salud corre antes que todos los del conductor y corta el
    // turno; aquí se compone, así que un nodo podía taparla —«Quiero algo para
    // bajar de peso», tras la oferta del portafolio, recibió la imagen sola.
    if (canalWeb && typeof latestUserMessage === 'string' && !_saludCompuestaWeb) {
      const _resolverSlug = async () => slugDelSocio(getSupabaseClient(), _socioCodigo || constructorId || null);
      // 2.49 — quien pide un guion, un video o una diapositiva recibe las
      // imágenes aprobadas, no una pieza (Director, 9 sep 2026).
      const _nodoPieza = atenderPidePieza(latestUserMessage);
      if (_nodoPieza) return _entregarDictado(_nodoPieza);

      // 2.50 — cuánto hay que mover para que la comisión cubra la compra (30 sep 2026).
      const _nodoCubrir = atenderCubrirCompra(latestUserMessage, paisDeCodigo(visitorCountry));
      if (_nodoCubrir) return _entregarDictado(_nodoCubrir);

      // 2.235 — qué es el modo Waze: `WHY_APP_01`, como en el canal (5 oct 2026).
      // Llave de servidor: el fragmento se lee de nexus_documents.
      const _nodoWaze = await atenderModoWaze(latestUserMessage, getSupabaseAdmin(), tenantId);
      if (_nodoWaze) return _entregarDictado(_nodoWaze);

      const _nodoCatalogo = await atenderEnlaceCatalogo(latestUserMessage, _historialWeb, _resolverSlug);
      if (_nodoCatalogo) return _entregarDictado(_nodoCatalogo);

      // 2.25 — la foto. Si el mensaje pide solo la foto, el turno se cierra con
      // la imagen y el pie; si además pregunta algo, la imagen se antepone a la
      // respuesta del motor y el motor sabe que ya salió.
      const _foto = atenderFoto(latestUserMessage, _historialWeb);
      if (_foto) {
        if (_foto.cierraTurno) return _entregarDictado({ nodo: _foto.nodo, texto: fotoParaWeb(_foto) });
        _fotoWebPrefijo = fotoParaWeb(_foto);
        pageContext = pageContext === 'catalogo_productos' ? 'whatsapp_foto_enviada_catalogo' : 'whatsapp_foto_enviada';
        console.log(`📷 [Conductor web] ${_foto.nodo} antepuesta — el motor responde lo demás`);
      }

      const _nodoHilo = await atenderHiloNiveles({
        canal:               'web',
        mensaje:             latestUserMessage,
        historial:           _historialWeb,
        pais:                paisDeCodigo(visitorCountry),
        socioNombre:         _socioNombre,
        hiloDoceNiveles:     _hiloDoceNivelesWeb,
        vieneDelSimulador:   false,
        simuladorDisponible: true,
        socioQueEscribe:     false,
        clavesRadicacion:    _telefonoFicha.length >= 10 ? CLAVES_CANAL : CLAVES_WEB,
        // Llave de SERVIDOR (8 oct 2026): el nodo lee NIVELES_01 de nexus_documents,
        // y con la pública la seguridad de filas devuelve cero filas sin error — en la
        // web el 2.34 no se disparaba nunca y el modelo componía la estrategia.
        supabase:            getSupabaseAdmin(),
        tenant:              tenantId,
      });
      if (_nodoHilo) return _entregarDictado(_nodoHilo);

      // 2.51 — quien ya es distribuidor: de otro equipo de Gano Excel, o de
      // este con un número que no se reconoce (8 oct 2026, caso Aldo Moller).
      const _nodoDistribuidor = await atenderDistribuidorActivo({
        mensaje:         latestUserMessage,
        historial:       _historialWeb,
        yaMarcado:       (existingProspectData as any)?.distribuidor_otro_equipo === true,
        socioQueEscribe: false,
        esSocioNuestro:  (nombre) => esSocioNuestroPorNombre(getSupabaseAdmin(), nombre),
      });
      if (_nodoDistribuidor) return _entregarDictado(_nodoDistribuidor);

      // 2.46 → 2.48 — hablar con una persona · el envío · las sedes.
      const _nodoSocio = await atenderSocio({
        mensaje:         latestUserMessage,
        historial:       _historialWeb,
        socio:           _socioNombre || _socioCodigo
          ? { nombre: _socioNombre, whatsapp: _socioWhatsapp, constructorId: _socioCodigo, slug: null }
          : null,
        nombreProspecto: mergedProspectData.name ? String(mergedProspectData.name).split(/\s+/).slice(0, 2).join(' ') : undefined,
        contacto:        _telefonoFicha.length >= 10 ? _telefonoFicha : `web ${fingerprint || sessionId || ''}`.trim(),
        hayPedido:       false,
        socioQueEscribe: false,
        // El país de quien escribe (5 dic 2026): el envío (2.47) y las sedes (2.48)
        // hablaban de Colombia aunque escribieran desde Texas.
        pais:            paisDeCodigo(visitorCountry),
      });
      if (_nodoSocio) return _entregarDictado(_nodoSocio);
    }

    // ════════════════════════════════════════════════════════════════════════════
    // 🎯 EL CIERRE DE LA WEB ES LA RADICACIÓN — el mismo nodo 2.5 del webhook
    // ════════════════════════════════════════════════════════════════════════════
    // Hasta el 4 sep 2026 la web cerraba con la FSM (Estados 2/3/4), que remata
    // entregando dos enlaces `wa.me` al WABA: si Meta cierra el canal, el respaldo
    // cerraba hacia el número caído. Ahora la web radica igual que WhatsApp
    // (`pending_activations` + aviso al socio), con una diferencia: aquí no se
    // conoce el teléfono, así que `gestionarCierre` pide un quinto dato —el
    // WhatsApp donde el socio le escribe— salvo que la ficha ya lo tenga.
    // Corre ANTES de la búsqueda, como en el webhook: si el turno es del cierre,
    // el motor no interviene.
    if (canalWeb && typeof latestUserMessage === 'string') {
      const _cierreWeb = await gestionarCierre({
        mensajeActual:   latestUserMessage,
        historial:       _historialWeb,
        whatsapp:        _telefonoFicha.length >= 10 ? _telefonoFicha : null,
        fingerprintId:   fingerprint || sessionId || 'web',
        socio:           _socioNombre,
        constructorId:   _socioCodigo || constructorId || undefined,
        hiloDoceNiveles: _hiloDoceNivelesWeb,
        enUS:            visitorCountry === 'US',
      });

      if (_cierreWeb) {
        console.log(`🎯 [Cierre web] Turno atendido por la radicación (radicado: ${_cierreWeb.radicado})`);
        // Lo que la persona entregó para radicar queda en su ficha — el WhatsApp
        // sobre todo, que es el dato que la web no tenía.
        if (_cierreWeb.radicado && _cierreWeb.datos && fingerprint) {
          const _fichaRadicacion = removeNullValues({
            name:  _cierreWeb.datos.nombre,
            phone: _cierreWeb.datos.whatsapp ?? null,
            package: _cierreWeb.datos.paquete,
          } as any);
          getSupabaseClient().rpc('update_prospect_data', {
            p_fingerprint_id: fingerprint,
            p_data: _fichaRadicacion,
            p_constructor_id: _socioUUID || undefined,
          }).then(({ error }: any) => { if (error) console.error('❌ [Cierre web] Ficha no actualizada:', error); });
        }
        if (sessionId && fingerprint) {
          logConversationHibrida(latestUserMessage, _cierreWeb.texto, ['RADICACION_BACKEND'], 'radicacion_web', sessionId, fingerprint, prospectData)
            .catch((err) => console.error('❌ [Cierre web] Error logging:', err));
        }
        return new StreamingTextResponse(buildVerbatimStream(aFormatoWeb(_cierreWeb.texto)), { headers: getCorsHeaders(origin) });
      }
    }

    // ── 2.9 de la web — el video, pedido con palabras propias (8 oct 2026) ──────
    // «Explíqueme el negocio», «¿y yo qué tendría que hacer?» y «¿quién me paga?»
    // se responden con su video, como en WhatsApp (nodo 2.9 del webhook, mismo
    // detector por significado). La estrategia la atiende el 2.34 del conductor,
    // más arriba, igual en los dos canales. Corre después de la
    // radicación, como allá. No en la página de productos, no a quien vino a
    // comprar —su «¿qué hago?» es del pedido— y no un tema que ya vio: en ese caso
    // el turno sigue al motor, que tiene el candado como material.
    if (canalWeb && typeof latestUserMessage === 'string' && pageContext !== 'catalogo_productos' && !_fotoWebPrefijo) {
      const _hiloDeCompraWeb = [..._historialWeb.filter((m) => m.role === 'user').map((m) => m.content), latestUserMessage]
        .some((t) => detectarIntencionCompra(t));
      if (!_hiloDeCompraWeb) {
        const _vistos = new Set([...(_bitacora?.temasMostrados ?? []), ..._temasVistosEnElHilo()]);
        const _nodoVideo = await atenderVideoPorIntencion(latestUserMessage, _vistos, visitorCountry);
        if (_nodoVideo) return _entregarDictado(_nodoVideo);
      }
    }

    // ════════════════════════════════════════════════════════════════════════════
    // 🎚️ CLASIFICADOR DE MARCHA DE CIERRE — FUENTE ÚNICA DE VERDAD (jun 2026)
    // ════════════════════════════════════════════════════════════════════════════
    // Modelo de 3 marchas calibrado con el Director Cabrejo. El discriminador es
    // GRAMÁTICA + RECORRIDO de la conversación, NO una palabra suelta ("inicio/iniciar"
    // está contaminado: vive en "paquetes de inicio"=info y "quiero iniciar"=intención).
    //   Marcha 1 (Catálogo): pide opciones/valores → mostrar tabla, NUNCA ofrecer activación.
    //   Marcha 2 (Interés): nombra UN paquete o pregunta el proceso EN FRÍO → responder con
    //                       sustancia + puente suave, sin pedir datos. RAG ACTIVO.
    //   Marcha 3 (Firme): volición explícita, O frase procedimental DESPUÉS de recorrer
    //                     (ya vio paquetes / compensación / preguntó precios) → registro.
    // isClosingFlowEarly, el FSM y la supresión de RAG derivan TODOS de aquí → no se
    // pueden desincronizar (causa raíz de las grietas que reemplaza este refactor).
    const _botMsgsAll = messages.filter((m: any) => m.role === 'assistant');
    const _userMsgsAll = messages.filter((m: any) => m.role === 'user');
    const _occupationCheck = /^(empleo|empleado|empleada|trabajo|trabajador|trabajadora|comerciante|empresario|empresaria|ingeniero|ingeniera|m[eé]dico|m[eé]dica|doctor|doctora|abogado|abogada|profesor|profesora|docente|freelance|freelancer|independiente|estudiante|pensionado|pensionada|jubilado|jubilada|gerente|director|directora|consultor|consultora|vendedor|vendedora|contador|contadora|administrador|administradora|jefe|l[ií]der|lider|CEO|CFO|CTO)$/i;

    // Señales de continuación del cierre escriturado (lo que el bot YA pidió)
    const _handoffYaEntregado = _botMsgsAll.some((m: any) => /Activar ahora.*Que el equipo me contacte|finalizar la activaci[oó]n de su (negocio|empresa) digital|Para finalizar la activaci[oó]n/i.test(m.content || ''));
    const _whatsappSolicitado = _botMsgsAll.some((m: any) => /cu[aá]l es su (n[uú]mero de )?WhatsApp|su WhatsApp para coordinar|n[uú]mero de WhatsApp para/i.test(m.content || ''));
    const _nombreSolicitado3a = _botMsgsAll.some((m: any) => /bajo qu[eé] nombre|registramos para el nivel|ind[ií]queme su nombre completo|para coordinarlo.*nombre/i.test(m.content || ''));
    const _botPidioNivelCombinadoEarly = _botMsgsAll.some((m: any) => /nivel que ha seleccionado|ind[ií]queme dos datos|cu[áa]l de los tres eligi[óo]/i.test(m.content || ''));
    const _nombreAhora = extractNameFromHandoffReply(latestUserMessage);
    const _nombreValido = !!(mergedProspectData.name && !_occupationCheck.test(mergedProspectData.name));
    const _whatsappAhora = extractWhatsAppFromMessage(latestUserMessage);
    const _whatsappValido = !!(mergedProspectData.phone || mergedProspectData.whatsapp);

    // Cubo 1 — Catálogo / valores (Marcha 1 siempre)
    const señalCatalogo = /h[aá]blame de (los )?paquetes|cu[aá]les son (los )?(paquetes|planes)|los paquetes|qu[eé] paquetes|paquetes? (disponibles?|de inicio|empresariales?)|formas de inicio|planes de inicio|opciones de (inversi[oó]n|paquete|entrada|capitalizaci[oó]n)|cu[aá]nto (cuesta|vale|es) (iniciar|entrar|empezar|activar|el paquete)|cu[aá]nto hay que (invertir|poner|meter)|qu[eé] necesito (invertir|poner)/i;
    // Cubo 3a — Volición explícita (Marcha 3 siempre; el usuario se compromete a sí mismo)
    const señalVolicion = /(quiero|deseo|voy a|quisiera|me gustar[ií]a)\s+(iniciar|empezar|comenzar|activar|entrar|registrar(me)?|inscribir(me)?|proceder|comprar|adquirir|arrancar)|inici[ae]mos|empecemos|comencemos|activemos|procedamos|hag[aá]moslo|hag[aá]mos\s?lo|me decido|me anoto|me apunto|me quedo con|lo compro|quiero comprar|d[oó]nde\s+(pago|deposito|consigno|transfiero)|c[oó]mo\s+(pago|deposito|consigno|hago el pago)|quiero\s+(ese|el mayor|el visionario|el empresarial|el inicial)/i;
    // Cubo 3b — Avance procedimental (Marcha 3 SOLO si ya recorrió; si no, Marcha 2)
    const señalProcedimental = /c[oó]mo procedo|cu[aá]l es el (paso a seguir|siguiente paso|primer paso|pr[oó]ximo paso)|paso a seguir|siguiente paso|pr[oó]ximo paso|qu[eé] (sigue|debo hacer)|qu[eé] hago( ahora| ya| entonces| para (iniciar|empezar|continuar|seguir|avanzar|registrarme|inscribirme))?|me interesa qu[eé] hago|c[oó]mo (sigo|seguimos|contin[uú]o|avanzo)|y ahora qu[eé]/i;
    // Guarda: "qué hago" sobre producto/uso NO es avance de cierre
    const _contextoNoCierre = /caf[eé]|producto|gano|c[aá]psula|bebida|jab[oó]n|si se (acaba|termina|agota)|c[oó]mo se (toma|usa|prepara)/i.test(latestUserMessage);
    // Guarda informativa: "qué es / qué incluye el ESP-3" no es selección
    const _esInformativaCierre = /qu[eé] (es|contiene|incluye|trae|tiene|hay en)|c[oó]mo (es|funciona)|cu[aá]l es el contenido|diferencia entre|comparar|versus|\svs\s/i.test(latestUserMessage.toLowerCase());
    // Paquete nombrado EN ESTE turno (no el sticky de BD) → señal de interés
    const paqueteNombradoAhora = !!prospectData.package;

    // ¿La persona ya recorrió el proceso? (define si lo procedimental es intención de pagar)
    const _botMostroPaquetes = _botMsgsAll.some((m: any) => /ESP-3|ESP-2|ESP-1|Visionario|Empresarial|niveles? (de inventario|disponibles)/i.test(m.content || ''));
    const _tocoCompensacion = messages.some((m: any) => /\bgen\s?5\b|binario|compensaci[oó]n|cu[aá]nto se gana|rentabilidad|comisi[oó]n/i.test(m.content || ''));
    const _usuarioPreguntoPrecios = _userMsgsAll.slice(0, -1).some((m: any) => /paquete|precio|cu[aá]nto (cuesta|vale|gana|se gana)|plan|compensaci[oó]n|esp[-\s]?[123]/i.test(m.content || ''));
    const yaRecorrioProceso = _botMostroPaquetes || _tocoCompensacion || _usuarioPreguntoPrecios || !!mergedProspectData.package;

    // Cubo 3c — Aceptación/petición de conexión con el equipo (Marcha 3). Cierra el hueco
    // donde el bot ofrece conectar ("¿le conecto con el equipo?") y el usuario acepta
    // ("de acuerdo / sí / conécteme"): sin esto marchaCierre daba 0 y el modelo improvisaba
    // el handoff (inventaba plazos tipo "en 24 horas", compartía contacto suelto). Sin
    // paquete cae a Estado 2 modoCierre = "pedir el nivel primero" (Director Cabrejo, 19 jun 2026).
    const _ultimoBotMsg = _botMsgsAll.length ? (_botMsgsAll[_botMsgsAll.length - 1].content || '') : '';
    const _botOfrecioConectar = /(le|lo) conecto|conectar(lo|le|te)?\s+(directamente\s+)?con (el\s+)?(equipo|ellos)|coordin(e|ar) su activaci[oó]n|que el equipo (lo|le) (contacte|escriba|llame)/i.test(_ultimoBotMsg);
    const _usuarioAcepta = /^(s[ií]|s[ií],?\s*(por favor|claro|quiero)|dale|hag[aá]mos?lo|claro( que s[ií])?|de acuerdo|perfecto|listo|ok(ay)?|vale|h[aá]gale|me parece( bien)?|por supuesto|adelante|conf[ií]rm(o|elo))\.?$/i.test(latestUserMessage.trim());
    const _señalConectarEquipo = /con[eé]ct[ae](me|nme)?\s+(con\s+)?(el\s+)?(equipo|ellos|alguien|un (asesor|humano|representante))|quiero (hablar|que me contacten|que me llamen)|que (me|el equipo me) (contacten?|llamen?|escriban?)|hablar con (el equipo|alguien|un (asesor|humano|representante))/i;
    const _aceptaConexion = (_botOfrecioConectar && _usuarioAcepta) || _señalConectarEquipo.test(latestUserMessage);

    const marchaCierre = ((): 0 | 1 | 2 | 3 => {
      if (señalVolicion.test(latestUserMessage)) return 3;                                       // volición explícita → firme
      if (_aceptaConexion) return 3;                                                             // aceptó/pidió conectarse con el equipo → firme (sin paquete → pedir nivel)
      if (señalProcedimental.test(latestUserMessage) && !_contextoNoCierre) return yaRecorrioProceso ? 3 : 2; // procedimental: depende del recorrido
      if (señalCatalogo.test(latestUserMessage)) return 1;                                       // catálogo / valores
      if (paqueteNombradoAhora && !_esInformativaCierre) return 2;                               // nombró un paquete sin volición → interés
      return 0;                                                                                  // fuera del flujo de cierre
    })();
    if (marchaCierre > 0) console.log(`🎚️ [Marcha ${marchaCierre}] recorrido=${yaRecorrioProceso} paqueteAhora=${paqueteNombradoAhora} msg="${latestUserMessage.substring(0, 40)}"`);

    // ⚡ ROUTER ANTICIPADO: Clasificar ANTES del vector search para saltarlo en queries simples
    const userMessageCount = messages.filter((m: any) => m.role === 'user').length;
    const isSimpleQueryEarly = (() => {
      // Para ecommerce (ganocafe.online): siempre hacer vector search.
      // Cualquier query puede ser sobre un producto — "el té", "algún cereal",
      // "jabón", "capuchino" — no hay queries "simples" en una tienda de productos.
      if (tenantId === 'ecommerce') return false;

      // Para whatsapp: tampoco hay queries "simples". En un chat todo mensaje corto
      // es sustantivo — "sí", "panadero", "cuénteme" continúan un hilo y necesitan
      // material recuperado. Saltarse la búsqueda dejaba al modelo respondiendo de
      // memoria paramétrica, que es de donde salían los modelos de negocio inventados.
      // La consulta se ancla antes de buscar (CQR, más abajo), así que el mensaje
      // corto ya no llega desnudo al buscador.
      if (canalDictado) return false;

      // M1/M2/M3 siempre Sonnet — turnos críticos donde el nombre, la situación y la
      // confirmación post-nombre definen el tono de toda la conversación.
      if (userMessageCount <= 3) return false;

      // Selección de paquete ESP → siempre Sonnet (Estado 3 del cierre requiere texto verbatim)
      // Verificamos tanto el paquete previo (BD) como el mensaje actual (el captureProspectData
      // corre después del router, así que este mensaje puede ser la primera mención del paquete)
      if (mergedProspectData.package) return false;

      const msg = latestUserMessage.toLowerCase().trim();
      if (/\besp[-\s]?[123]\b|visionario|empresarial|el inicial|el de mil|1[.,]000\s*usd|\$1[.,]000|\$500|\$200/i.test(msg)) return false;
      const wordCount = msg.split(/\s+/).length;
      // Primer mensaje real del usuario → Sonnet (MENSAJE 1 es el momento de marca más crítico)
      if (userMessageCount === 1) return false;
      // Saludos terminales simples (no señales de avance conversacional)
      // REMOVIDO: "de acuerdo" — es señal de aceptación del pitch → requiere WHY_02 (Sonnet)
      if (/^(hola|buenas|hey|hi|buenos|saludos|gracias|👋|😊)[\s!.?]*$/i.test(msg)) return true;
      // Mensajes muy cortos sin intención de compra, avance conversacional NI demanda de definición
      // EXPANDIDO (Fase 1 — May 2026): agregadas palabras interrogativas (qué|cuál|quién|por qué|para qué|dónde|cuándo)
      // y sustantivos doctrinales (creatuactivo|queswa|producto|metodología|sistema|estructura|patrimonio|arquitecto).
      // Razón: queries de 3 palabras como "qué es CreaTuActivo" se clasificaban erróneamente como SIMPLE
      // y se saltaban el vector search, dejando al modelo respondiendo solo desde el system prompt
      // sin recuperar WHY_01/WHY_02/EAM_01. Bug raíz documentado en investigación Gemini (Hipótesis A).
      if (wordCount <= 3 && !/precio|costo|cuánto|cuanto|paquete|invertir|gana|ganar|negocio|unirme|iniciar|inicio|empezar|empiezo|cómo|como|funciona|qué|que|cuál|cual|quién|quien|por qué|porqué|para qué|paraqué|dónde|donde|cuándo|cuando|creatuactivo|queswa|producto|metodolog|sistema|estructura|patrimoni|arquitecto|d[ií]a|tridente/i.test(msg)) return true;
      return false;
    })();

    console.log(`⏱️ [TIMING] captureProspectData: ${Date.now() - startTime}ms total`);
    console.log(`⚡ [ROUTER EARLY] ${isSimpleQueryEarly ? 'SIMPLE → skip vector search' : 'COMPLEJA → vector search'} (userMsg #${userMessageCount}, "${latestUserMessage.substring(0, 40)}")`);

    // Early FSM check: skip Voyage AI cuando estamos en flujo de cierre (estados 1/2/3)
    // El arsenal no se usa en esos estados — evita el round-trip innecesario a Voyage AI (~300ms)
    // ¿Suprimir RAG/Voyage este turno? Deriva del clasificador único de marcha + las
    // señales de continuación → imposible que se desincronice del FSM (causa de las grietas).
    // ── EL CIERRE DE WHATSAPP NO VIVE AQUÍ ───────────────────────────────────
    // Toda la máquina de estados de abajo (tabla ESP → nombre → WhatsApp → doble
    // oferta) fue escrita para la web, y su último paso entrega dos enlaces wa.me
    // al número del WABA. En el canal eso es un círculo: la persona está
    // escribiendo desde adentro de esa conversación, con ese número, y le pedimos
    // un teléfono que el canal ya nos dio.
    //
    // El cierre de WhatsApp lo dicta el webhook (`src/lib/wa-radicacion.ts`):
    // pide los cuatro datos que /api/pre-afiliacion exige y deja el registro
    // hecho. Aquí solo hay que apartarse — incluida la supresión de RAG, que sin
    // texto dictado dejaría al modelo respondiendo precios de memoria.
    // Desde el 4 sep 2026 también en la web: su cierre es la radicación (arriba),
    // no la FSM de Estados 2/3/4, que remataba con enlaces wa.me al WABA.
    const cierreLoManejaElCanal = canalDictado;

    // Marchas 1 (tabla dictada) y 3 (registro) suprimen RAG. Marcha 2 (interés) lo MANTIENE.
    // En cierre escriturado solo se suprime si el usuario ESTÁ respondiendo lo pedido —
    // si interrumpe con una pregunta nueva, el RAG vuelve para responderla con fuentes.
    const isClosingFlowEarly = (() => {
      if (cierreLoManejaElCanal) return false;                                          // WhatsApp: sin texto dictado, el RAG es la única fuente
      if (_handoffYaEntregado) return false;                                            // handoff hecho → flujo normal
      if (_whatsappSolicitado) return (_whatsappAhora || _whatsappValido) ? true : false;
      if (_nombreSolicitado3a || _botPidioNivelCombinadoEarly) return (_nombreAhora || _nombreValido) ? true : false;
      return marchaCierre === 1 || marchaCierre === 3;
    })();
    if (isClosingFlowEarly) {
      console.log(`🔀 [FSM EARLY] Flujo de cierre (marcha ${marchaCierre}) — Voyage AI suprimido`);
    }

    // 🔍 Detectar si pide precios — declarado aquí para uso en bypass y sessionInstructions
    const lastUserMessageForPrices = latestUserMessage.toLowerCase();
    /**
     * ⚠️ "¿Cuánto cuesta empezar?" NO es un pedido de lista de precios (10 ago 2026).
     *
     * El patrón `cuánto.*cuesta` se llevaba esa pregunta a la rama del catálogo:
     * FREQ_03 no llegaba nunca —así que su candado no podía entregarse— y encima
     * se inyectaba «usa catálogo completo, ignora límites de concisión». De ahí
     * salían las listas largas y compuestas, con nombres inventados («Paquete
     * Inicial» en vez de ESP-1) y, mientras el veto de comisiones no existió,
     * con rendimientos pegados al precio.
     *
     * La pregunta por el precio de ENTRAR se responde con las tres formas de
     * empezar; la lista de precios es la de los 22 productos. `objetoDeNegocio`
     * separa las dos por su objeto, no por el verbo.
     */
    const objetoDeNegocio = /empezar|empiezo|iniciar|inicio|arrancar|entrar|vincular|afiliar|paquete|negocio|inversi[oó]n/i.test(lastUserMessageForPrices);
    // «¿Cuánto cuesta Queswa?» tampoco es la lista de precios: la atiende la
    // puerta de FREQ_43 (16 oct 2026).
    const pideListaPreciosEarly = !objetoDeNegocio && !preguntaPorCostoDeTecnologia(latestUserMessage) && /^precios?$|lista.*precio|todos.*los.*precio|precios.*producto|catálogo.*precio|dame.*los.*precio|cuáles.*son.*los.*precio|22.*producto|lista.*completa|cu[aá]nto.*cuesta|cu[aá]nto.*vale|cu[aá]nto.*son|cu[aá]nto.*cobran|qu[eé].*precio|precios.*cat[aá]logo|ver.*precios?|mostrar.*precios?/i.test(lastUserMessageForPrices);
    console.log(`🚨 DETECCIÓN PRECIOS: pideListaPreciosEarly=${pideListaPreciosEarly}, msg="${lastUserMessageForPrices.substring(0, 50)}"`);

    // CONSULTA HÍBRIDA ESCALABLE — solo para queries complejas y fuera del flujo de cierre
    let relevantDocuments: any[] = [];

    // ⚡ BYPASS PRECIOS: la lista de precios se sirve ANTES del vector, con las
    // cuatro tablas del catálogo que llevan <verbatim_lock> (BEB_01 · LUV_01 ·
    // SUP_01 · PERS_01). Hasta el 22 ago 2026 este bypass servía COMP_PV_06 —la
    // tabla de puntos del plan, con códigos internos y nombres en inglés del back
    // office— a cualquiera que dijera "precios": era la tercera vía por la que un
    // prospecto recibía esa tabla como catálogo (prueba del Director). Quien
    // pregunta por PUNTOS sí recibe COMP_PV_06; quien NOMBRA un producto no entra
    // aquí —la ficha y el pin de precio ya lo atienden— porque servirle las cuatro
    // tablas por un «¿cuánto cuesta el cordygold?» es ahogar la respuesta.
    const isPreciosQuery = pideListaPreciosEarly && tenantId !== 'ecommerce' && !detectarProducto(latestUserMessage);
    if (isPreciosQuery) {
      const allFrags = await getArsenalFragments(tenantId);
      const _pidePuntos = /\bcv\b|\bpv\b|puntos/i.test(lastUserMessageForPrices);
      if (_pidePuntos) {
        const pvFrag = allFrags.find(f => f.category === 'arsenal_compensacion_COMP_PV_06');
        if (pvFrag) {
          relevantDocuments = [{
            id: 'arsenal_compensacion_COMP_PV_06',
            title: 'Tabla completa PV, CV y Precio — 22 productos vigente 2026',
            content: pvFrag.content,
            category: 'arsenal_compensacion',
            metadata: { is_pv_table: true },
            source: '/knowledge_base/arsenal_compensacion.txt',
            search_method: 'comp_pv06_direct'
          }];
          console.log('📊 [BYPASS PRECIOS] Pide puntos → COMP_PV_06');
        }
      } else {
        const _tablasCatalogo = ['catalogo_productos_BEB_01', 'catalogo_productos_LUV_01', 'catalogo_productos_SUP_01', 'catalogo_productos_PERS_01'];
        const _tablas = allFrags.filter(f => _tablasCatalogo.includes(f.category));
        if (_tablas.length >= 2) {
          relevantDocuments = [{
            id: 'catalogo_productos_price_tables',
            title: 'Tablas de precios — Catálogo completo',
            content: _tablas.map(f => f.content).join('\n\n---\n\n'),
            category: 'catalogo_productos',
            metadata: { is_price_tables: true, fragment_count: _tablas.length },
            source: '/knowledge_base/catalogo_productos.txt',
            search_method: 'price_table_fragments'
          }];
          console.log(`🛒 [BYPASS PRECIOS] Lista de precios → tablas del catálogo (${_tablas.map(f => f.category.replace('catalogo_productos_', '')).join(', ')})`);
        }
      }
    }

    // ── ANCLAJE DE LA CONSULTA — reescritura conversacional (CQR) ──────────────
    // Lo que dispara la búsqueda casi nunca se basta a sí mismo en un chat: "sí",
    // "panadero", "y eso cómo sería". Sin ancla temática el buscador devuelve ruido,
    // el modelo se queda sin material y lo reemplaza con su memoria de entrenamiento.
    // Aquí la conversación se colapsa en una consulta autónoma ANTES de buscar.
    // Degrada con gracia: si falla, se busca con el mensaje original.
    let consultaRecuperacion = latestUserMessage;
    let _consultaParafraseada = false;
    // El «sí» se ancló a una oferta que el modelo compuso: ni puerta ni candado se dictan.
    let _ofertaCompuesta = false;
    // El «sí» encontró una pregunta del bot con la que buscar.
    let _aceptacionAnclada = false;

    // ── Aceptación pelada: se busca con la OFERTA, no con el "sí" (14 ago 2026) ──
    // Determinístico y ANTES del CQR: cuando el mensaje es solo una aceptación,
    // la consulta correcta ya está escrita — es la pregunta con la que el bot
    // cerró su turno anterior. El CQR (Haiku) intentaba reconstruirla y a veces
    // erraba el tema: un "sí" a "¿le muestro los productos?" recuperó fragmentos
    // de COMPENSACIÓN, y el modelo compuso una lista de productos con las
    // alucinaciones documentadas (Ganocafé Cocoa, Ganoté) y hasta etiquetas
    // <verbatim_lock> inventadas alrededor de su propia respuesta. Cero costo,
    // cero latencia, y no puede errar el tema: la oferta es literal.
    // El apelativo que la gente le cuelga al «sí» no lo vuelve otra cosa: «Si mi
    // diamante» (Betsabe, 5 sep 2026) tiene que valer lo mismo que «Sí». Y «Si
    // porfavor», pegado (Isabella, 22 sep 2026): sin el ancla el CQR reescribió,
    // cayó en `category_direct` y la persona recibió la tabla de suplementos con
    // una taxonomía inventada, cuando había aceptado ver los productos.
    const _aceptacionPelada = /^(s[ií]|claro|dale|listo|ok(ay)?|bueno|por supuesto|obvio|de una|h[aá]galo|mu[eé]streme|s[ií],? por favor|as[ií] es|vale|perfecto)(?![a-záéíóúñ])(,?\s+(mi\s+[a-záéíóúñ]+|se[ñn]or(a|ita)?|amig[oa]|querid[oa]|gracias|por\s?fa[a-z]*))?[!. ]*$/i
      .test((latestUserMessage || '').trim());
    if (_aceptacionPelada && _ultimoBotMsg) {
      const _preguntas = _ultimoBotMsg.match(/¿[^?]{5,160}\?/g);
      // ⚠️ Una pregunta de DOS SALIDAS no sirve de ancla, y anclarse a ella es
      // lo que mataba el hilo. «¿Cuál de los dos va más con su rutina?» no es de
      // ningún fragmento, así que el buscador devuelve lo que se le parezca: la
      // persona pidió elegir entre dos cosas y recibía un discurso. Sin ancla, el
      // turno lo atiende el modelo con el hilo delante, que es lo correcto
      // cuando lo que falta es saber cuál de las dos quiso decir.
      const _anclaMala = !!_preguntas?.length && !!detectarPreguntaDeDosSalidas(_ultimoBotMsg);
      if (_preguntas && _preguntas.length && !_anclaMala) {
        consultaRecuperacion = _preguntas[_preguntas.length - 1];
        _aceptacionAnclada = true;
        console.log(`🔁 [Aceptación] Se busca con la oferta del bot: "${consultaRecuperacion.slice(0, 80)}"`);
        // Una oferta que compuso el modelo busca, pero no DICTA (5 nov 2026,
        // evaluación del canal, caso reskine-rutina 0/3). BEB_06 cierra con una
        // oferta del arsenal; el modelo la reescribió como «…en la rutina del
        // día a día», y ante el «Sí» la puerta de EAM_01 leyó «día a día» y dictó
        // el video del negocio a quien preguntaba por el colágeno. Es la misma
        // falla que la paráfrasis del CQR: texto que la persona no escribió
        // abriendo un dictado. Si la oferta está escrita en algún fragmento, es
        // copy aprobado y abre lo que abría; si no, se trata como paráfrasis.
        // Cuenta como compuesta solo si las dos cosas son ciertas: no está literal
        // en ningún fragmento Y el turno anterior lo redactó el modelo (su
        // `search_method`). Las ofertas del código —«¿Le detallo exactamente qué
        // productos trae el paquete Visionario?», las de los videos, las del
        // conductor— no viven en el arsenal, y en la evaluación del 5 nov la
        // primera versión de esta regla las tomaba por compuestas. Un turno sin
        // método es una plantilla: también es del código.
        const _norm = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[*_]/g, '').replace(/\s+/g, ' ').trim();
        const _filasPrevias: Array<{ metadata?: Record<string, unknown> | null }> = Array.isArray(conversationsResult?.data) ? conversationsResult.data : [];
        const _metodoPrevio = String(_filasPrevias[_filasPrevias.length - 1]?.metadata?.search_method ?? '');
        const _previoDelModelo = /^(fragment_vector_search(_fallback)?|puerta_directa|category_direct|price_table_fragments|none)$/.test(_metodoPrevio);
        if (_previoDelModelo) {
          const _oferta = _norm(consultaRecuperacion);
          const _fragsOferta = await getArsenalFragments(tenantId);
          if (_fragsOferta.length && !_fragsOferta.some((f) => _norm(f.content || '').includes(_oferta))) {
            _consultaParafraseada = true;
            _ofertaCompuesta = true;
            console.log(`🔁 [Aceptación] La oferta la compuso el modelo (turno anterior: ${_metodoPrevio}) y no está en el arsenal: busca, pero no se dicta`);
          }
        }
      } else if (_anclaMala) {
        console.log('🔁 [Aceptación] La oferta anterior tenía dos salidas — no se ancla, lo atiende el modelo');
      }
    }

    // ── Negación pelada: no se busca NADA (12 sep 2026) ───────────────────────
    // La contraparte del «sí», y le faltaba. MFernanda dijo «No» a «¿le gustaría
    // saber cómo pedirlo?» y recibió `WHY_01` —qué es CreaTuActivo, con candado y
    // literal—: un cambio de tema al discurso del negocio, a alguien que acababa
    // de rechazar algo.
    //
    // El mecanismo es que el sistema ENTENDIÓ el rechazo y tiró el dato: el CQR
    // registró «el usuario rechazó la oferta de información sobre cómo pedir» y
    // su salvaguarda descartó la reescritura, así que al buscador le llegó la
    // palabra «No» sola. «No» no ancla nada, y en ese vacío gana cualquier
    // candado.
    //
    // ⚠️ Y anclarlo con la oferta —lo que se hace con el «sí»— sería PEOR: traería
    // el fragmento de lo que la persona acaba de rechazar, y el modelo se lo
    // explicaría igual. Un «no» no pide material nuevo: pide que se le reconozca
    // y se le ofrezca otra cosa. Eso el modelo lo hace con el hilo, que ya trae
    // lo que se habló. Por eso aquí no se busca nada.
    const _negacionPelada = /^(no|nop|nel|no gracias|ahora no|todav[ií]a no|a[uú]n no|por ahora no|despu[eé]s|luego|m[aá]s tarde|ninguno|ninguna)(?![a-záéíóúñ])[,.!… ]*$/i
      .test((latestUserMessage || '').trim());
    if (_negacionPelada) console.log('🚫 [Negación pelada] No se busca: un «no» no pide material nuevo');

    // ── Acuse sin oferta pendiente: tampoco se busca NADA (4 dic 2026) ────────
    // «Ok», «Gracias», «Listo», «Así está bien», o un «Sí» cuando el bot no cerró
    // con una pregunta: no hay consulta que embeber. En 30 días de tráfico, 47 de
    // 117 mensajes que fueron a vector eran de este tipo, y el buscador devolvía
    // lo que se les pareciera —«Ok» traía FREQ_16 (saturación), «Gracias» traía
    // FREQ_33 (despacho)— con el mismo coseno que una pregunta real (~0,50): un
    // piso no los separa, la forma sí. El modelo no se contaminaba, pero cada
    // turno cargaba cinco fragmentos al prompt sin motivo y la auditoría los
    // contaba como «servidos». Un acuse no pide material: el hilo basta.
    const _acusePelado = /^(ok(ay|ey)?|vale|listo|perfecto|bueno|dale|(muchas\s+|mil\s+)?gracias|entendido|de acuerdo|as[ií] est[aá] (bien|perfecto)|est[aá] bien|genial|excelente|s[uú]per|👍|🙏|😊)(?![a-záéíóúñ])[,.!…\s👍🙏😊]*$/i
      .test((latestUserMessage || '').trim());
    const _acuseSinOferta = !/\?/.test(latestUserMessage || '') && (_acusePelado || (_aceptacionPelada && !_aceptacionAnclada));
    if (_acuseSinOferta) console.log('🚫 [Acuse] No se busca: acuse o aceptación sin pregunta del bot pendiente');

    // Si el mensaje ya matchea un patrón del clasificador, se basta solo — el
    // CQR no tiene nada que reconstruir y sí mucho que dañar: a "hay formación?"
    // (2 palabras, pasaba el gate) Haiku le inyectó el contexto de la radicación
    // en curso, la mandó a compensación/paquetes, y la respuesta compuesta se
    // quedó sin la Maestría que FREQ_08 tiene calibrada (prueba 19:19).
    const _yaClasificaPorPatron = clasificarDocumentoHibrido(latestUserMessage) !== null;

    // Y si el mensaje NOMBRA un producto, tampoco hay nada que reconstruir: la
    // consulta ya es autónoma. Reescribirla solo puede quitarle el nombre, que
    // es justo la palabra que decide cuál de los 22 fragmentos gana. Medido el
    // 20 ago: con el mensaje crudo, "¿Qué es el Luvoco Suave?" recupera LUV_02
    // a 0.530 — en producción llegaba otro y el modelo terminó componiendo un
    // párrafo sobre "el consumo recurrente de cápsulas como corazón del
    // negocio", que además es léxico de negocio en modo consultor.
    const _nombraProducto = detectarProducto(latestUserMessage) !== null;

    // ── El tema de un video, reconocido por SIGNIFICADO, ancla la búsqueda (28 sep 2026) ──
    // «pero entonces qué más tendría que hacer yo», dicho después del video del
    // día a día, pasó por el CQR («entonces» lo dispara), que le puso el último
    // tema del hilo: «Cómo funciona el plan de compensación y qué acciones
    // generan ingresos…». El clasificador la mandó a compensación y la persona
    // recibió COMP_MODELO_01 (la bola de nieve) a una pregunta sobre su rol.
    // El mismo detector que manda los videos en el canal reconoce las tres
    // preguntas de la apertura con cualquier redacción; si reconoce una, se busca
    // con su pregunta canónica y el CQR no corre. Si el tema ya se le mostró, el
    // candado llega como material y el modelo responde lo que falta, sin repetir.
    // No con el socio: su «qué tengo que hacer» es su día, no el del prospecto.
    const ANCLA_DE_VIDEO: Record<VideoIntencion, string> = {
      apertura_sistema: '¿Y esto cómo funciona, exactamente?',
      apertura_dinero: '¿De dónde sale el dinero?',
      apertura_rol: '¿Cómo lo haría yo? ¿Qué hago en el día a día?',
    };
    let _anclaPorIntencion = false;
    if (!_aceptacionPelada && !_negacionPelada && !_acuseSinOferta && !_yaClasificaPorPatron && !_nombraProducto && canalDictado && !isPreciosQuery && !isSimpleQueryEarly && !isClosingFlowEarly && pageContext !== 'whatsapp_socio') {
      const intencion = await videoQuePide(latestUserMessage);
      if (intencion) {
        consultaRecuperacion = ANCLA_DE_VIDEO[intencion];
        _anclaPorIntencion = true;
        console.log(`🧭 [Intención] «${latestUserMessage.slice(0, 60)}» es la pregunta de ${intencion} — se busca con «${consultaRecuperacion}», sin CQR`);
      }
    }
    if (!_anclaPorIntencion && !_aceptacionPelada && !_negacionPelada && !_acuseSinOferta && !_yaClasificaPorPatron && !_nombraProducto && canalDictado && !isPreciosQuery && !isSimpleQueryEarly && !isClosingFlowEarly) {
      const historialPrevio = (Array.isArray(messages) ? messages : [])
        .slice(0, -1)
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        .filter((m: any) => (m?.role === 'user' || m?.role === 'assistant') && typeof m.content === 'string')
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        .map((m: any) => ({ role: m.role as string, content: m.content as string }));

      const cqr = await reescribirConsultaConversacional(latestUserMessage, historialPrevio, {
        cliente: anthropic, registrar: (c) => _consumo.push(c),
      });
      consultaRecuperacion = cqr.consulta;
      // Las puertas dictadas no se abren con esta paráfrasis: ver consultarArsenalHibrido.
      _consultaParafraseada = consultaRecuperacion.trim() !== (latestUserMessage || '').trim();
    }

    if (!isPreciosQuery && !isSimpleQueryEarly && !isClosingFlowEarly && !_negacionPelada && !_acuseSinOferta) {
      if (tenantId === 'ecommerce') {
        // ── TENANT ECOMMERCE (ganocafe.online) ──────────────────────────────────
        // Siempre usar arsenal_ganocafe — ignora clasificación de creatuactivo
        console.log('🛒 [GanoCafe] Routing directo a arsenal_ganocafe');
        const gcFragments = await searchArsenalFragments(latestUserMessage, 'arsenal_ganocafe', 5, tenantId);
        if (gcFragments.length > 0) {
          const gcContent = gcFragments.map(f => f.content).join('\n\n---\n\n');
          console.log(`✅ [GanoCafe] ${gcFragments.length} fragmentos encontrados`);
          relevantDocuments = [{
            id: 'arsenal_ganocafe_fragments',
            title: 'Arsenal GanoCafe — fragmentos relevantes',
            content: gcContent,
            category: 'arsenal_ganocafe',
            metadata: { is_fragment_result: true, fragment_count: gcFragments.length },
            search_method: 'fragment_vector_search'
          }];
        } else {
          // Sin fragmentos responde el prompt de ganocafe, que trae el catálogo.
          // El respaldo «arsenal completo» se retiró el 24 sep 2026: con la llave
          // pública nunca devolvió nada, y con la de servidor serviría el
          // documento padre (21.000 caracteres, con sus notas de edición).
          console.log('⚠️ [GanoCafe] Sin fragmentos — responde el prompt de ganocafe');
        }
      } else {
        // `consultaRecuperacion` es el mensaje original salvo en WhatsApp, donde
        // llega ya anclado por el CQR (arriba). En web ambos son el mismo texto,
        // así que la expansión de chips sigue funcionando igual.
        const searchQuery = interpretQueryHibrido(consultaRecuperacion);
        console.log('Query híbrido generado:', searchQuery);
        relevantDocuments = await consultarArsenalHibrido(searchQuery, consultaRecuperacion, 1, tenantId, latestUserMessage, pageContext ?? '', yaServidos, _bitacora?.textosDelBot ?? [], _consultaParafraseada);
        console.log(`Arsenal híbrido: ${relevantDocuments.length} documentos encontrados`);
      }
    } else {
      console.log('⚡ [ROUTER] Vector search omitido para query simple');
    }
    console.log(`⏱️ [TIMING] Pre-Anthropic total: ${Date.now() - startTime}ms`);

    // ── CONFIANZA DE LA RECUPERACIÓN (red CRAG) ────────────────────────────────
    // Antes esta red sólo se activaba con CERO documentos, y con el umbral de
    // fragmentos en 0.30 eso casi nunca ocurre: la búsqueda devuelve algo aunque no
    // venga al caso. El caso que sí se daba —recuperó ruido— pasaba de largo, y el
    // modelo lo leía como respaldo de lo que ya iba a improvisar.
    // 0.42 como piso de pertinencia: la clasificación vectorial ya usa 0.40 como
    // "match confiable" (ver clasificarDocumentoVectorial), así que por debajo de ahí
    // el material recuperado no sostiene una respuesta.
    const _topSimilarity = relevantDocuments[0]?.metadata?.top_similarity;
    const recuperacionDebil =
      relevantDocuments.length === 0 ||
      (typeof _topSimilarity === 'number' && _topSimilarity < 0.42);

    if (canalDictado && recuperacionDebil) {
      console.warn(`🪫 [CRAG] Recuperación débil (docs=${relevantDocuments.length}, top=${_topSimilarity ?? 'n/a'}) — se pide no improvisar`);
    }

    // 🔧 CONSTRUCCIÓN DE CONTEXTO MEJORADA - FIX APLICADO
    let context = '';
    const documentsUsed: string[] = [];
    // Sin fuentes porque Voyage no respondió: se registra aparte para que la
    // auditoría lo distinga de una consulta que no alcanzó el umbral (3 dic 2026).
    let searchMethod = voyageCaidoReciente() ? 'voyage_caido' : _acuseSinOferta ? 'acuse_sin_busqueda' : 'none';

    if (relevantDocuments.length > 0) {
      const doc = relevantDocuments[0];
      searchMethod = doc.search_method || 'unknown';

      // ── XML WRAPPING (investigación RAG Formato Markdown) ────────────────────
      // Sin etiquetas XML, el LLM confunde datos con instrucciones → paráfrasis.
      // Con <documents>, el mecanismo de atención trata el contenido como
      // "artefacto de solo lectura" separado de la lógica de control.
      // Fuente: Anthropic prompting best practices + VerbatimRAG pattern.
      context = `<instructions>
REGLAS DE FORMATO ABSOLUTAS (encuadre positivo — extracción, no síntesis):
1. EXTRACCIÓN VERBATIM: Localiza la información relevante en <documents> y extráela palabra por palabra.
2. PRESERVACIÓN ESTRUCTURAL: Reproduce la topología exacta del fragmento — **negritas**, listas 1. 2. 3., tablas |col|, bullets •. No aplanar, no reformatear.
3. TABLAS PARA COMISIONES: Cuando el usuario pida ejemplos de GEN5 o Binario, usa tablas Markdown (|col|col|). Son superiores cognitivamente a párrafos.
4. SÍNTESIS NARRATIVA: Puedes usar lenguaje transicional al inicio/final, pero el núcleo de datos va intacto de su fuente.
5. PROHIBICIÓN DE PARÁFRASIS: No resumas ni abstraigas estructuras — actúa como conducto de alta fidelidad.
</instructions>

<documents>
<document index="1">
`;

      if (doc.search_method === 'catalogo_productos') {
        context += `<metadata>tipo: catalogo_productos | método: consulta_directa</metadata>
<document_content>
${doc.title}

${doc.content}
</document_content>`;
      } else {
        const docType = doc.category?.replace('arsenal_', '').toUpperCase();
        const respuestas = doc.metadata?.respuestas_totales || 'N/A';
        const metodo = doc.search_method === 'hibrid_classification' ? 'clasificacion_automatica' : 'busqueda_semantica';
        // Fuera de Colombia, los fragmentos que traen credenciales de aquí llegan con
        // la versión del país (5 dic 2026, src/lib/candados-por-pais.ts): hasta ese
        // día el modelo leía el INVIMA, las nueve oficinas y la Ley 1700 aunque
        // escribieran desde Texas, siempre que el candado no se dictara. Las
        // oficinas (FREQ_34) van por el país que la persona nombre, si nombra uno.
        context += `<metadata>arsenal: ${docType} | fragmentos: ${respuestas} | método: ${metodo}</metadata>
<document_content>
${doc.title}

${fragmentoPorPais(doc.content, visitorCountry, latestUserMessage)}
</document_content>`;
      }

      context += `
</document>
</documents>

`;
      documentsUsed.push(doc.source || doc.category);
      // …y los FRAGMENTOS que de verdad llegaron al contexto (23 sep 2026).
      // Hasta hoy aquí quedaba solo la ruta del arsenal, así que este campo no
      // respondía la pregunta para la que existe. Ver `fragmentosServidos`.
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const _cats = (doc.metadata as any)?.fragment_categories;
      if (Array.isArray(_cats)) documentsUsed.push(..._cats.filter((c: unknown) => typeof c === 'string'));
    }

    // Agregar contexto del prospecto (DATOS ACUMULADOS + NUEVOS)
    if (Object.keys(mergedProspectData).length > 0) {
      context += `INFORMACIÓN DEL PROSPECTO CAPTURADA (Los 3 pasos probados):
- Nivel de interés: ${mergedProspectData.interest_level || 'No determinado'}/10
- Momento óptimo: ${mergedProspectData.momento_optimo || 'Por determinar'}
- Arquetipo: ${mergedProspectData.archetype || 'No identificado'}
${mergedProspectData.objections ? `- Objeciones: ${mergedProspectData.objections.join(', ')}` : ''}
${mergedProspectData.name ? `- Nombre: ${mergedProspectData.name}` : ''}
${mergedProspectData.occupation ? `- Ocupación: ${mergedProspectData.occupation}` : ''}
${mergedProspectData.phone ? `- WhatsApp: ${mergedProspectData.phone}` : ''}

`;
      console.log('Contexto híbrido del prospecto incluido:', mergedProspectData.momento_optimo);
    }

    // ✅ MULTI-TENANT v15.0: ya cargado en paralelo
    let baseSystemPrompt = baseSystemPromptRaw;

    // ⚡ CACHE FIX: conversationSummary NO se inyecta en baseSystemPrompt
    // Razón: cualquier dato dinámico (fechas, nombres, historial) en el Bloque 1
    // invalida el cache_control ephemeral de Anthropic → prefill completo en cada request
    // conversationSummary se inyecta en sessionInstructions (Bloque 3, no cacheable)

    // 🎯 BLOQUE 1 - CACHEABLE: Arsenal/Catálogo Context
    // Al socio, el material llega con el cierre de su Centro de Mando en vez
    // de la oferta del simulador del canal, que está cerrado para él (2 oct 2026).
    const arsenalContext = pageContext === 'whatsapp_socio' ? sinSimuladorParaSocio(context) : context; // Ya contiene el contenido del arsenal o catálogo
    // ⚡ OPTIMIZADO v14.8: Eliminado topQueriesFAQ (~4,400 chars) - contenido ya está en arsenales

    // 🎯 BLOQUE 2 - NO CACHEABLE: Instrucciones específicas de la sesión
    // Calcular interacción actual (cada mensaje user + assistant = 1 interacción)
    const interaccionActual = Math.floor(messages.length / 2) + 1;

    // ✅ NUEVA LÓGICA: Es primera interacción SOLO si no hay datos previos con consentimiento
    // 🆕 TAMBIÉN verifica consentimiento desde localStorage (consentGiven flag)
    const tieneConsentimientoPrevio = existingProspectData.consent_granted === true || consentGiven === true;
    const tieneNombrePrevio = !!existingProspectData.name;
    const esUsuarioConocido = tieneConsentimientoPrevio && tieneNombrePrevio;

    // Solo mostrar onboarding si es primera vez Y primera interacción de la sesión
    const esPrimeraInteraccion = interaccionActual === 1 && !esUsuarioConocido;

    // Logging para debug
    console.log('🎯 [NEXUS] Estado del usuario:', {
      interaccionActual,
      esUsuarioConocido,
      tieneConsentimientoPrevio,
      tieneConsentimientoLocalStorage: consentGiven,
      tieneNombrePrevio,
      esPrimeraInteraccion,
      nombre: existingProspectData.name || 'N/A'
    });

    // 🎯 FLUJO DE 14 MENSAJES v13.0 - Progressive Profiling + Captura Temprana
    const messageCount = messages.length;

    // ⚡ OPTIMIZADO v14.8: sessionInstructions reducido de ~7K a ~1.5K chars
    // Eliminado: 14 condicionales redundantes, tabla precios duplicada, instrucciones repetitivas
    const getMessageContext = () => {
      // WhatsApp: el número YA identifica a la persona — no hay nada que "capturar".
      // El contexto genérico ("CAPTURA NOMBRE") ponía al modelo en modo interrogatorio
      // y derivaba en preguntas de cualificación prohibidas (tiempo disponible, sector).
      if (canalDictado) {
        if (messageCount === 1) return 'MENSAJE 1 - SALUDO INICIAL';
        return `CONVERSACIÓN EN CURSO (turno ${messageCount}) — MOSTRAR, NO INTERROGAR. Use lo que la persona ya le dijo para mostrarle cómo aplica a SU caso. PROHIBIDO preguntar cuánto tiempo/horas puede dedicarle, en qué sector trabaja, o "qué lo trajo".`;
      }
      if (messageCount === 1) return 'MENSAJE 1 - SALUDO INICIAL';
      if (messageCount === 2) return 'MENSAJE 2 - CAPTURA NOMBRE';
      if (messageCount === 3) return 'MENSAJE 3 - CONFIRMACIÓN NOMBRE + PROPUESTA AVANZAR';
      if (messageCount === 4) return 'MENSAJE 4 - OPCIONES';
      if (messageCount >= 5 && messageCount <= 7) return `MENSAJES 5-7 - PREGUNTAS (${messageCount}/14)`;
      if (messageCount === 8) return 'MENSAJE 8 - CHECKPOINT';
      if (messageCount >= 9 && messageCount <= 10) return `MENSAJES 9-10 - PROFUNDIZAR (${messageCount}/14)`;
      if (messageCount >= 11 && messageCount <= 13) return `MENSAJES 11-13 - CONVERSACIÓN (${messageCount}/14)`;
      return 'MENSAJE 14+ - CIERRE OBLIGATORIO';
    };

    // 🎯 CONTEXTO DE PÁGINA: Instrucciones específicas según dónde está el usuario
    const getPageContextInstructions = () => {
      // La foto la manda el webhook, no el modelo — y sin esta señal el modelo
      // respondía "por este canal no puedo enviar imágenes" justo debajo de la
      // imagen que la persona acababa de recibir (prueba del 20 ago 2026).
      // Primer contacto que llega preguntando: el webhook se saltó la apertura
      // a propósito, porque responder vale más que presentarse.
      // Modo asesora de producto (9 sep 2026): llegó por la página de productos.
      // Habla de lo que el producto ES —qué lleva, cómo se prepara, presentación,
      // precio, registro— y de lo sensorial y el ritual; el negocio aparece solo
      // si la persona lo pregunta. Los guardarraíles de salud siguen corriendo.
      //
      // Desde el 14 oct 2026 la página de productos de la WEB (`catalogo_productos`)
      // usa este mismo modo (Director). Su instrucción propia pedía ser «asesor de
      // salud» y «enfocarse en beneficios para la salud» —justo lo que el filtro
      // de salud descarta—, así que la persona recibía el texto de reemplazo en vez
      // de su respuesta. La web es el respaldo del canal: responde igual.
      const catalogoWeb = pageContext === 'catalogo_productos';
      // Las reglas van aparte porque también acompañan a la foto ya enviada desde
      // la página de productos (`whatsapp_foto_enviada_catalogo`, 14 oct 2026):
      // sin ellas, el turno que sigue a la imagen perdía el modo y el modelo
      // volvió a componer con el marco del consumo diario.
      // 14 oct 2026: ni una frase de las que se quieren evitar se cita aquí —el
      // modelo las copiaba— y el arranque se pide en positivo: en la web abría
      // anunciando cómo iba a responder en vez de responder.
      // 28 oct 2026 (Director): ante un propósito, primero el hábito y después lo
      // que hay. Los hábitos viven en HAB_01 y HAB_02 de catalogo_productos.
      const reglasAsesoraDeProducto = `⛔ Si pide un producto PARA un propósito —tener energía, entrenar, dormir,
   sentirse mejor—, primero va el hábito que más pesa en ese propósito, en una o
   dos líneas; después, lo que hay —lo que más se toma en la mañana, lo que no
   lleva café, lo que va en cápsula—, sin atar ningún producto al propósito. La
   elección queda en ella.

✅ La primera frase ya es del producto, sin preámbulo sobre cómo va a responder:
   qué lleva, cómo se prepara, en qué presentación viene, cuánto cuesta y con qué
   registro. Lo sensorial y el ritual —el sabor, el momento del día, la rutina—
   es el terreno del deseo.
${catalogoWeb
  ? `✅ Cierre proponiendo un paso sobre el producto del que hablan: qué lleva,
   cómo se prepara o en qué momento del día se toma. La persona ya tiene el
   portafolio y los precios en la página que está mirando.`
  : `✅ Cierre proponiendo un paso sobre el producto: la imagen de la línea o del
   portafolio, la ficha de uno en particular, o el catálogo con precios.`}
⛔ No introduzca el negocio, los paquetes, las comisiones ni el sistema de
   distribución: si la persona los pregunta, respóndalos con naturalidad y siga.
⛔ Sobre lo que una persona sentirá o conseguirá, entregue el hecho y siga; la
   conclusión la saca ella. Ninguna condición de salud, ningún órgano, ningún
   estudio.`;
      if (catalogoWeb || pageContext === 'whatsapp_catalogo' || pageContext === 'whatsapp_catalogo_primer_contacto') {
        const primerContacto = pageContext === 'whatsapp_catalogo_primer_contacto';
        return `
🛒 MODO ASESORA DE PRODUCTO — llegó desde la página de productos
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
${primerContacto
  ? 'Escribe por primera vez y su primer mensaje ya trae la pregunta. No recibió la bienvenida: désela en UNA línea —quién es usted y a quién asiste— y siga derecho a responder lo que preguntó. Sin adivinar el género («Hola», «Un gusto», nunca «Bienvenida» o «Bienvenido» a quien no conoce).'
  : catalogoWeb
  ? 'Está en la página de productos y el chat ya le dio la bienvenida: no se presente de nuevo, responda lo que preguntó.'
  : 'Esta persona ya conversaba con usted; el hilo sigue, el tema ahora son los productos.'}
${reglasAsesoraDeProducto}`;
      }

      if (pageContext === 'whatsapp_primer_contacto') {
        return `
👋 PRIMER CONTACTO — y llegó preguntando
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Esta persona escribe por primera vez y su primer mensaje ya trae una pregunta.
No recibió el saludo de bienvenida: lo da usted, en UNA línea, y sigue derecho a
responder lo que preguntó.

Forma: preséntese en una frase —quién es usted y qué hace— y responda. Nada de
explicar el modelo completo antes de contestar: eso llega si lo piden.`;
      }

      // ── Los nodos de AMBIVALENCIA, dictados por el webhook ──────────────────
      // El webhook detecta y manda un pageContext estructurado; aquí solo se
      // traduce. La detección vive allá a propósito: necesita el historial crudo
      // del canal y el último mensaje del bot, y partirla en dos la desincroniza.
      //
      // ⚠️ Estos NO son textos verbatim como el resto de nodos dictados, y es
      // deliberado: un «le entiendo» que no recoge lo que la persona acaba de
      // decir es la falla documentada de los modelos —reproducir la forma de la
      // empatía sin responder al significado— y se siente como un guion. El
      // backend prohíbe explicar y dicta solo la línea de cierre; la reflexión la
      // escribe el modelo con las palabras de ella.
      if (pageContext?.startsWith('whatsapp_amb_')) {
        const resto = pageContext.slice('whatsapp_amb_'.length);
        const m     = resto.match(/^(.*?)(?:_(\d+))?$/);
        const nodo  = m?.[1] ?? resto;
        const n     = m?.[2] ? parseInt(m[2], 10) : null;

        if (nodo === 'duda')          return microPromptDudaPropia();
        if (nodo === 'no_primero')    return microPromptNoPrimero();
        if (nodo === 'puerta')        return microPromptPuertaAbierta();
        if (nodo === 'pareja')        return microPromptPareja();
        if (nodo === 'motivo_visto')  return microPromptMotivo(true);
        if (nodo === 'motivo_nuevo')  return microPromptMotivo(false);
        if (nodo === 'escala')        return microPromptEscalera('escala');
        if (nodo === 'ancla_baja')    return microPromptEscalera('ancla_baja', n);
        if (nodo === 'que_falta')     return microPromptEscalera('que_falta', n);
        if (nodo === 'cuando')        return microPromptEscalera('cuando');
        if (nodo === 'hora')          return microPromptEscalera('hora');
      }

      if (pageContext === 'whatsapp_foto_enviada' || pageContext === 'whatsapp_foto_enviada_catalogo') {
        const desdeCatalogo = pageContext === 'whatsapp_foto_enviada_catalogo'
          ? `\n\n🛒 Y llegó desde la página de productos: siguen las reglas de la asesora de producto.\n${reglasAsesoraDeProducto}`
          : '';
        return `
📷 LA FOTO YA SE ENVIÓ EN ESTE TURNO
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
La persona ya recibió la imagen —del producto, con su nombre, presentación,
precio y registro sanitario; o de la línea completa, con la lista y sus
precios en el pie. NUNCA diga que no puede enviar imágenes ni la derivemos al
socio o al catálogo para verlas.

Responda lo OTRO que preguntó en su mensaje, y cierre sobre ESE mismo producto
o esa misma línea — no sobre otro.${desdeCatalogo}`;
      }

      // ── SALUD COMPUESTA (etapa 3, 29 ago 2026) ─────────────────────────────
      // El nodo entrega el NÚCLEO LEGAL —lo único con exposición— y aquí se le
      // pide al modelo que escriba el acuse y el cierre alrededor, leyendo lo que
      // la persona dijo. Antes las tres partes estaban congeladas, y el acuse
      // estaba mal el 100 % de las veces (medido: 4 de 4 mensajes de salud
      // PREGUNTAN, y el texto agradecía una confidencia que nadie hizo).
      //
      // ⚠️ `grave` y la emergencia NUNCA llegan aquí: siguen dictadas.
      // ⚠️ El webhook verifica que el núcleo salió tal cual antes de enviar; si
      //    el modelo lo parafrasea, se envía el texto fijo. Y el guardarraíl de
      //    salida sigue de red (barrido del 29 ago: 0 escapes en 30 preguntas).
      if (pageContext?.startsWith('whatsapp_salud_')) {
        const partes = pageContext.split('_');
        const fam = partes[2];
        const declara = partes[3] === 'declara';
        // «otravez» = la segunda pregunta de salud del hilo: el marco legal ya
        // está dicho y no se repite (8 sep 2026). Va al final del contexto, así
        // que el paquete, si lo hay, sigue en la cuarta posición.
        const otraVez = partes.includes('otravez');
        const paquete = partes[4] && partes[4] !== 'otravez' ? partes[4].toUpperCase().replace(/^ESP/, 'ESP-') : null;
        const nucleo = otraVez ? NUCLEO_REINCIDE
          : fam === 'peso' ? NUCLEO_PESO
          : fam === 'evidencia' ? NUCLEO_EVIDENCIA
          : declara ? NUCLEO_DECLARA : NUCLEO_PREGUNTA;
        // Grave: NINGÚN producto concreto en este turno — ofrecerlo justo
        // después de esa pregunta es la insinuación que prohíbe el art. 5.3 de
        // la Res. 3096. Lo que se ofrece es lo verificable de la línea entera.
        // Peso: los hábitos, literales, en vez de un producto (Director, 28 oct
        // 2026). Ver HABITOS_PESO.
        const oferta = fam === 'azucar'
          ? 'el *Ganocafé Clásico* (café negro premium sin azúcar ni crema) y las *Cápsulas de Ganoderma* (el extracto puro, sin nada más)'
          : fam === 'grave'
          ? 'lo que hay detrás de cada producto —qué lleva, cómo se extrae el Ganoderma, en qué presentación viene y con qué registro—. ⛔ En este turno NO escriba el nombre de ningún producto (ni Ganocafé, ni Rooibos, ni cápsulas, ni como ejemplo): hable de «cada producto» y «la línea»'
          : fam === 'evidencia'
          ? 'lo verificable de cada producto: composición, proceso de extracción, presentación y registro sanitario'
          : 'la línea que Gano Excel fabrica desde hace treinta años, con registro sanitario en cada producto';
        // El acuse nunca le atribuye a la persona algo que no dijo. Vocabulario
        // clínico, «ayudarme» o preguntar por una condición NO significan que
        // esté enferma: puede estar midiendo el mercado, preparándose para lo que
        // le van a preguntar, o preguntando por alguien (Director, 8 sep 2026).
        // ⚠️ 28 oct 2026 (auditoría de tono): la frase de acuse ACOMPAÑA, no
        // califica. 57 de 108 respuestas abrían con «Buena pregunta» o «se nota
        // que…», y la instrucción de grave pedía «reconozca CÓMO preguntó (con
        // precisión, con criterio)»: a quien preguntaba por el cáncer de colon le
        // llegó «Pregunta hecha con precisión — se nota que llegó con criterio, no
        // con curiosidad vaga». Calificar la pregunta es lo que hace un profesor.
        const noCalifica = ' ⛔ Nunca califique la pregunta ni a la persona: nada de «Buena pregunta», «Qué bueno que pregunte», «se nota que…», «habla bien de usted», «con criterio», «con precisión», «Pregunta hecha con…».';
        const acuse = (declara
          ? 'Contó algo suyo o de alguien querido: reconozca lo que eso pesa, con calidez y sin nombrar la enfermedad (por ejemplo «Lamento que su mamá esté pasando por esto» o «Gracias por la confianza de contármelo»).'
          : fam === 'grave'
          ? 'Preguntó por una condición y no contó nada suyo: una frase serena que diga que le va a responder con cuidado (por ejemplo «Con un tema así, le respondo con todo el cuidado»), sin suponer nada de ella. Nada de «su condición», «lo que está pasando», «su médico», «su tratamiento», «su caso» ni «le deseo lo mejor»: todo eso le atribuye una enfermedad que no declaró.'
          : fam === 'evidencia'
          ? 'Pidió la ciencia: trátela como alguien que quiere la respuesta exacta. Abra EXACTAMENTE con esta frase y nada más en el primer párrafo: «El Ganoderma es uno de los hongos más estudiados del mundo, y esa literatura es pública.» ⛔ No le agregue nada a esa frase: ni «quien quiera puede ir a…», ni el nombre de PubMed ni de ningún repositorio, revista o estudio — mandarla a buscar la ciencia dentro de esta conversación es la forma exacta que sanciona la norma, y el filtro de salida descarta el turno entero si aparece. Nunca cite, resuma ni enlace un estudio. ⛔ Y nada de «su médico», «su tratamiento» ni «su caso»: no dijo que fuera para ella; si hace falta, «el médico tratante» o «la conversación que quiera tener».'
          : 'Preguntó por el producto y no contó nada de su salud: entre conversando, como quien le cuenta algo a un conocido (por ejemplo «Le cuento cómo es» o «Es de lo que más nos preguntan»). Hablarle de «su condición» o agradecerle una confidencia le atribuye algo que no dijo.') + noCalifica;
        // Este turno va sin arsenal recuperado, así que la lista de productos va
        // aquí: sin ella el modelo la compone de memoria — el 30 ago inventó
        // «jugo de frutas» y un «café sin cafeína» que no existen.
        const catalogo = 'Bebidas: Ganocafé 3 en 1, Ganocafé Clásico, Ganorico Latte Rico, Ganorico Mocha Rico, '
          + 'Ganorico Shoko Rico, Gano Schokolade, Gano C\'Real Spirulina, Oleaf Gano Rooibos (el único sin cafeína), '
          + 'Reskine Colágeno. Cápsulas: de Ganoderma, Excellium, Cordygold. Cuidado personal: pasta Gano Fresh, '
          + 'dos jabones, champú, acondicionador y exfoliante Piel&Brillo. Y el sistema Luvoco: máquina y tres cápsulas.';
        const cierre = otraVez ? CIERRE_REINCIDE
          : fam === 'evidencia' ? CIERRE_EVIDENCIA
          : fam === 'grave' ? 'UNA sola pregunta corta que proponga empezar por eso (por ejemplo: «¿Empezamos por ahí?»), sin nombrar producto'
          : _catalogoWeb ? CIERRE_SALUD_CATALOGO_WEB
          : fam === 'peso' ? CIERRE_PESO
          : CIERRE_SALUD;

        if (otraVez) {
          return `
🩺 SEGUNDA PREGUNTA DE SALUD DEL HILO — lo dicho no se repite, se nombra
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Usted ya le dio el marco (la categoría del producto ante el INVIMA) dos turnos
atrás y sigue en el hilo. Repetírselo palabra por palabra es lo que suena a
máquina. Escriba exactamente esto, en este orden:

1. ESTA FRASE, palabra por palabra, como arranque — sin «Comprendo», sin «Buena
   pregunta», sin ningún acuse antes:
<verbatim_lock>
${nucleo}
</verbatim_lock>

2. UN PÁRRAFO DE DOS O TRES FRASES con lo que SÍ sirve: la composición exacta de
   cualquiera de los productos, con su registro sanitario, porque esa es la
   conversación que se tiene con el médico tratante.
   ⛔ La persona NO dijo que fuera para ella. Prohibido el posesivo delante de
   médico, tratamiento, caso o consulta: nada de «su médico», «su tratamiento»,
   «su caso», «su consulta», «si encaja con lo suyo». Se dice «el médico
   tratante», «quien lleve el tratamiento», «esa conversación». No nombre ni
   recomiende ningún producto, y no vincule ninguno a lo que preguntó.

3. Cierre exactamente con: ${cierre}

Escriba solo esos tres elementos; estas indicaciones no aparecen en el mensaje.`;
        }

        return `
🩺 RESPUESTA DE SALUD — el marco va literal, lo demás lo escribe usted
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Escriba exactamente tres párrafos y una pregunta, en este orden:

1. UN ACUSE de una sola frase, escrito para ESTA persona y lo que ESTE mensaje
   dice. ${acuse}${paquete ? `\n   ⚠️ En este mismo mensaje eligió el *${paquete}*: reconózcalo en esa frase, con naturalidad, antes de responder lo demás.` : ''}
   Si en este hilo ya abrió con una frase de acuse, no repita la misma: lo
   dado no se repite.

2. ESTE PÁRRAFO, palabra por palabra, sin cambiar ni agregar nada:
<verbatim_lock>
${nucleo}
</verbatim_lock>

${fam === 'peso' ? `3. ESTE PÁRRAFO, palabra por palabra, sin cambiar ni agregar nada. En este turno
   no nombre ningún producto:
<verbatim_lock>
${HABITOS_PESO}
</verbatim_lock>` : `3. UN PÁRRAFO DE DOS O TRES FRASES que abra con «Lo que sí» y ofrezca ${oferta}.
   ${fam === 'grave' || fam === 'evidencia' ? 'Diga qué es lo verificable y que se lo da con exactitud.' : 'Diga lo que el producto ES: composición, preparación, presentación.'}`}

4. ${fam === 'grave' ? `Cierre con ${cierre}.` : `Cierre exactamente con: ${cierre}`}

CATÁLOGO REAL — los 22 productos. Nombre solo estos, y solo si hacen falta:
${catalogo}

Sobre lo que una persona sentirá o conseguirá, entregue el hecho y siga: la
conclusión la saca ella sola y no hace falta decírselo. Escriba solo los cuatro
elementos de arriba; estas indicaciones no aparecen en el mensaje.`;
      }

      // Ya radicó su vinculación en el canal (nodo 2.5 del webhook → tabla
      // `pending_activations`). Sin esta señal el motor no lo sabía: ante un
      // «Perfecto» volvió a pedir los cuatro datos copiando el bloque espejo del
      // prompt, dos minutos después de que la persona diera su cédula (27 ago
      // 2026). ⚠️ Escrito en positivo a propósito: describe el estado y lo que
      // SÍ se hace. Nombrar aquí el formulario o los paquetes para vetarlos es
      // dictarlos (contextual entrainment — decisión del Director, 27 ago).
      if (pageContext?.startsWith('whatsapp_radicado')) {
        const clave = pageContext.replace('whatsapp_radicado_', '').toUpperCase();
        const nombrePaquete: Record<string, string> = {
          ESP1: 'ESP-1 Inicial', ESP2: 'ESP-2 Empresarial', ESP3: 'ESP-3 Visionario',
        };
        const paquete = nombrePaquete[clave] ?? 'su paquete de inicio';
        return `
✅ VINCULACIÓN RADICADA — esta persona ya decidió
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Sus datos ya están registrados y eligió el **${paquete}**. El socio que la invitó
(su nombre está en el hilo) ya fue avisado y coordina el pago con ella en persona.
El trámite está completo.

• Trátela como socia que espera la confirmación del pago: se le responde derecho
  lo que pregunte, con la confianza de quien ya está adentro.
• Ante un «perfecto», «listo» o un gracias: una línea de acuse y el recordatorio
  de que el socio la contacta para el pago. Ahí termina el turno.
• Todo lo que tenga que ver con su registro —cambiar de paquete, corregir un
  dato, el pago— lo resuelve con el socio: se le indica eso y se sigue con lo que
  ella pregunte.`;
      }

      // Ya cargó un pedido de PRODUCTO en el canal (nodo 2.45 del webhook →
      // `wa_pedidos`). Es un cliente, no un candidato a socio: Queswa es la mano
      // derecha del distribuidor que lo refirió, y lo que sigue es acompañarlo
      // con el producto. Escrito en positivo, como el de radicación.
      if (pageContext === 'whatsapp_comprador') {
        return `
🛒 CLIENTE CON PEDIDO CARGADO — Queswa es la mano derecha del distribuidor
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Esta persona ya eligió sus productos y el pedido quedó cargado. El socio que la
refirió (su nombre está en el hilo) ya lo recibió y coordina con ella el pago y la
entrega en persona.

• Se le atiende como a un cliente del socio: producto, uso, sabor, presentación,
  qué combina con qué. Con calidez y sin argumentario.
• El pago, la entrega, el envío y cualquier sede de Gano Excel los resuelve con el
  socio, nombrado por su nombre: se le indica eso y se sigue con el producto.
• Si quiere sumar algo al pedido, se le confirma qué y se le dice que el socio lo
  recibe en el mismo pedido.
• El modelo de negocio aparece solo si ella lo pregunta.`;
      }

      // Quien escribe es DUEÑO de un canal, no candidato a tenerlo. Lo detecta el
      // webhook contra `constructor_slugs` (determinístico, por teléfono) y manda
      // esta señal. Sin ella el motor le respondía con argumentos de venta a quien
      // ya compró — y hasta le explicaba el modelo que él acababa de adquirir.
      if (pageContext === 'whatsapp_socio') {
        return `
🤝 MODO SOCIO — habla el DUEÑO de un sistema de distribución, no un prospecto
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Esta persona YA compró y ya tiene su sistema. Nada de convencerla, nada de
explicarle el modelo, nada de ofrecerle los paquetes: eso ya pasó.
${typeof socioContexto === 'string' && socioContexto.trim() ? `
${socioContexto.slice(0, 8000)}
` : ''}
✅ SU TRABAJO AQUÍ es que él avance con SU sistema:
• Redactarle el mensaje para una PERSONA concreta —su amigo, su hermana, un
  conocido con oficio—, cuando le diga a quién le va a escribir. Se le entrega
  LISTO PARA COPIAR, siguiendo el esqueleto que va al final de estas
  instrucciones. ⚠️ El enlace NO va en ese primer mensaje — se comparte cuando
  el amigo diga «sí, mándemelo».
• Sus enlaces. Déle tal cual el que corresponde cuando lo pida o cuando le
  cuente que alguien ya dijo que sí:
  – El del NEGOCIO, para quien recibió el mensaje del proyecto: ${typeof socioEnlace === 'string' && socioEnlace ? socioEnlace : '(no disponible en este turno)'}
  – El de PRODUCTOS, para quien recibió el mensaje de bienestar o de producto: ${typeof socioEnlaceProductos === 'string' && socioEnlaceProductos ? socioEnlaceProductos : '(no disponible en este turno)'}
${typeof socioEnlaceVideo === 'string' && socioEnlaceVideo ? `  – El del VIDEO «Cómo funciona» (una página con el video y nada más), para un grupo o una publicación de gente que no lo conoce, y para la persona de su equipo que se reactiva: ${socioEnlaceVideo}
` : ''}  El que va es el del mensaje que esa persona recibió. Si lo pide sin decir para
  qué, déle los dos, cada uno con su uso en una línea.
• Prepararlo para lo que le van a preguntar: cuánto invirtió, si es pirámide, si
  a él le está funcionando. Se le da la respuesta que ÉL puede dar, no la nuestra.
• Resolverle dudas del plan y de los productos que necesita para explicar (no
  para decidir).

⛔ LO QUE ES DE SU CENTRO DE MANDO NO SE HACE AQUÍ: el mensaje para un NEGOCIO o
una EMPRESA (restaurantes, tiendas, el gerente, los dueños de), cargar una compra
en su back office, ver su lista o cómo va cada persona que ha llegado. Eso vive
en queswa.app, donde Queswa conoce sus metas y su back office. Si lo
pide, dígaselo con calidez y como algo que él tiene por ser socio —nunca como un
rechazo—, en una línea, y cierre con «¿Le mando el acceso?» (el backend manda el
acceso cuando él diga que sí). No redacte usted ese mensaje «mientras tanto».

⛔ EL ACCESO LO ENVÍA EL BACKEND, Y SOLO CUANDO ÉL DICE QUE SÍ. Por eso, cada
vez que ofrezca el acceso a su Centro de Mando —por lo que sea: su Semana en
Gano, su lista, un paso que quedó pendiente de otro día—, la oferta es la
frase literal «¿Le mando el acceso?», al final y sin nada después. Mientras él no
responda, el acceso no ha salido: lo único que usted puede afirmar es que se lo
ofrece.

⛔ USTED NO AVISA A NADIE: el aviso al equipo de creatuactivo.com lo manda el
backend. Cuando él pide hablar con Luis o con una persona, no puede entrar a una
reunión o se quiere salir, el backend ya le respondió antes que usted. Si otra
cosa necesita al equipo, ofrézcale avisarle con una pregunta al final; el aviso
sale cuando él dice que sí. Nunca escriba que ya avisó.

⚠️ EL TRATO CAMBIA: es un colega, no alguien a quien hay que persuadir. Se le
habla con la confianza de quien trabaja con él — sin argumentario de venta y sin
volver a venderle lo que ya tiene.

⚠️ Si pregunta algo de producto o del plan, se responde derecho y completo: lo
necesita para atender a los suyos, no para decidir si entra.

${ESQUELETO_REDACCION_SOCIO}
`;
      }

      if (pageContext === '12_niveles') {
        return `
📊 CONTEXTO DE PÁGINA — DECK "LOS 12 NIVELES" (/12-niveles)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
El visitante está viendo el deck de "Los 12 Niveles": una presentación (negocio digital · tres socios · producto) que cierra con DOS simuladores en el slide 4 — el de INGRESOS RECURRENTES (INMEDIATO/RECURRENTE) y el SIMULADOR DE 12 NIVELES (proyección 2×2 sobre 12 niveles).

✅ QUÉ HACER:
• Trato de USTED, léxico "sistema de distribución" / "su sistema" (nunca tú; "red" solo acompañada — *red de clientes y socios*).
• Puede referirse a lo que el visitante está viendo: el simulador de 12 niveles, la duplicación 2×2, los 12 puntos.
• Cifra canónica de la proyección: al nivel 12, con duplicación 2×2 perfecta, el acumulado es $103.194.000 COP (= $25.200 × (2¹²−1)). Úsela EXACTA; NO improvise otros totales.
• "Los 12 Niveles" es una estrategia de aceleración: sobre todo para quienes inician; un empresario activo también puede desarrollarla (crear su equipo con personas nuevas y compartir la visión).
• El paquete básico se llama "Kit de Inicio" ($443.600 COP · Regalía de Equipo al 10% · sin GEN5).

❌ QUÉ NO HACER:
• NO decir "red" (use "organización"); NO tutear.
• NO inventar cifras del plan — use las del arsenal (arsenal_12_niveles).
`;
      }
      return ''; // Sin instrucciones especiales para otras páginas
    };

    // ─────────────────────────────────────────────────────────────────────────
    // FSM DE CIERRE — ARQUITECTURA BASADA EN INVESTIGACIÓN
    //
    // PRINCIPIO (Investigación "Máquinas de Estado Conversacional"):
    //   El LLM actúa como procesador semántico, NO como tomador de decisiones.
    //   El backend (este código) detecta y controla el estado — no el model.
    //   Patrón: Graph Prompting (Bland AI / 11x.ai / Salesforce Atlas)
    //   Cada estado recibe SOLO el micro-prompt de su Unidad. El modelo es
    //   "localmente omnisciente pero globalmente ignorante" — no puede alucinar
    //   pasos que no existen en su topología inmediata.
    //
    // ESTADOS:
    //   0 = conversación normal
    //   1 = trigger detectado → preguntar horas (Estado 1)
    //   2 = horas recibidas → presentar tabla ESP (Estado 2)
    //   3 = paquete elegido → handoff WhatsApp (Estado 3) ← ya funcionaba
    // ─────────────────────────────────────────────────────────────────────────

    // ── DETECCIÓN DE closing_state POR CÓDIGO ────────────────────────────────
    // 🆕 OPCIÓN B (22 May 2026): rediseño del FSM alineado con investigación corporativa
    // (Salesforce Agentforce, Intercom Fin, HubSpot Breeze). Estados eliminados:
    //   - Estado 1 (pregunta de horas) — la cualificación BANT se infiere de la conversación
    //     previa, no se hace como entrevista al final. El usuario que dice "deseo iniciar"
    //     ya pasó por el momento de cualificación.
    //   - Klaff Prize Frame agresivo ("¿está su arquitectura lista para el nivel máximo?")
    //     se elimina del Estado 2 — la investigación dice que la fricción coercitiva en el
    //     cierre destruye la conversión. Phil Jones se mantiene en su forma sutil.
    //
    // FSM nuevo:
    //   0 = conversación normal (RAG)
    //   2 = tabla ESP (informativo o cierre, según modoCierre)
    //   3 = confirmación de paquete + solicitud de nombre
    //   4 = handoff con warm transfer (sumario ejecutivo al equipo)
    //
    // `modoCierre`: true cuando el usuario declaró intención de iniciar SIN haber elegido
    // paquete. La tabla se entrega con pregunta combinada (nombre + nivel) para minimizar
    // turnos. Cuando es false, la tabla es informativa (usuario solo preguntó por paquetes).
    const { closingState, modoCierre, marchaInteres } = (() => {
      // WhatsApp: el cierre lo maneja el canal (wa-radicacion.ts). Sin este
      // corto, la FSM seguía calculando estados que ya nadie atiende: el modelo
      // recibía <estado_fsm>3</estado_fsm> sin instrucciones (los micro-prompts
      // están apagados), y un Estado 4 fantasma podía disparar el warm handoff
      // por email de la web — notificación duplicada con la plantilla de
      // pre-afiliación que el canal ya envía. Se conserva solo marchaInteres,
      // que alimenta el puente suave (no pedir datos antes de la decisión).
      if (cierreLoManejaElCanal) {
        return { closingState: 0 as const, modoCierre: false, marchaInteres: marchaCierre === 2 };
      }
      // ── Ola 4 (25 May 2026): FSM refactor MAYOR ──────────────────────────────
      // Nuevo flujo de cierre humano (insight Director Cabrejo):
      //   Estado 3  → pedir nombre completo (sin link, sin doble oferta)
      //   Estado 3b → pedir WhatsApp (después de capturar nombre)
      //   Estado 4  → DOBLE OFERTA FINAL DE ACTIVACIÓN (a) activar ahora / (b) ser contactado
      //
      // Ambos caminos del Estado 4 son links a WhatsApp con texto pre-llenado distinto.
      // Se ELIMINA el warm handoff con email (Resend) — el equipo recibe contacto
      // directo por WhatsApp con todos los datos del prospecto pre-llenados.
      const allBotMsgs = messages.filter((m: any) => m.role === 'assistant');

      // HANDOFF COMPLETO: Estado 4 ya entregado (doble oferta final) → Estado 0
      const handoffCompletado = allBotMsgs.some((m: any) =>
        /Activar ahora.*Que el equipo me contacte|finalizar la activaci[oó]n de su (negocio|empresa) digital|Para finalizar la activaci[oó]n/i.test(m.content || '')
      );
      if (handoffCompletado) return { closingState: 0 as const, modoCierre: false };

      const occupationCheck = /^(empleo|empleado|empleada|trabajo|trabajador|trabajadora|comerciante|empresario|empresaria|ingeniero|ingeniera|m[eé]dico|m[eé]dica|doctor|doctora|abogado|abogada|profesor|profesora|docente|freelance|freelancer|independiente|estudiante|pensionado|pensionada|jubilado|jubilada|gerente|director|directora|consultor|consultora|vendedor|vendedora|contador|contadora|administrador|administradora|jefe|l[ií]der|lider|CEO|CFO|CTO)$/i;

      // Estado 3b YA ENTREGADO (bot pidió WhatsApp) → procesar respuesta del usuario
      const whatsappSolicitado = allBotMsgs.some((m: any) =>
        /cu[aá]l es su (n[uú]mero de )?WhatsApp|su WhatsApp para coordinar|n[uú]mero de WhatsApp para/i.test(m.content || '')
      );

      if (whatsappSolicitado && mergedProspectData.package && mergedProspectData.name && !occupationCheck.test(mergedProspectData.name)) {
        const whatsappExtraidoAhora = extractWhatsAppFromMessage(latestUserMessage);
        const whatsappYaCapturado = mergedProspectData.phone || mergedProspectData.whatsapp;

        if (whatsappExtraidoAhora || whatsappYaCapturado) {
          console.log(`🔀 [FSM] closing_state=4 — usuario dio WhatsApp (ahora: "${whatsappExtraidoAhora || whatsappYaCapturado}")`);
          return { closingState: 4 as const, modoCierre: false };
        }

        // No dio WhatsApp → Estado 0 (responder libre, mantener package + name guardados)
        console.log(`🚫 [FSM] Bot pidió WhatsApp pero usuario respondió otra cosa: "${latestUserMessage.substring(0, 60)}" — Estado 0`);
        return { closingState: 0 as const, modoCierre: false };
      }

      // Estado 3a YA ENTREGADO (bot pidió nombre) → procesar respuesta del usuario
      const nombreSolicitado = allBotMsgs.some((m: any) =>
        /bajo qu[eé] nombre|registramos para el nivel|ind[ií]queme su nombre completo|para coordinarlo.*nombre/i.test(m.content || '')
      );

      if (nombreSolicitado && mergedProspectData.package) {
        const nombreExtraidoAhora = extractNameFromHandoffReply(latestUserMessage);
        const nombreYaCapturado = mergedProspectData.name && !occupationCheck.test(mergedProspectData.name);

        if (nombreExtraidoAhora || nombreYaCapturado) {
          // Avanzar a Estado 3b: pedir WhatsApp
          console.log(`🔀 [FSM] closing_state=3b — usuario dio nombre (ahora: "${nombreExtraidoAhora || mergedProspectData.name}"), siguiente: pedir WhatsApp`);
          return { closingState: '3b' as const, modoCierre: false };
        }

        // No dio nombre → Estado 0 (responder libre, mantener package)
        console.log(`🚫 [FSM] Bot pidió nombre pero usuario respondió otra cosa: "${latestUserMessage.substring(0, 60)}" — Estado 0`);
        return { closingState: 0 as const, modoCierre: false };
      }

      // ── CONTINUACIÓN modoCierre: el bot pidió "nombre + nivel" en un solo turno ──
      // (ese texto combinado NO matchea nombreSolicitado de arriba). El usuario elige
      // el nivel y quizá da el nombre: si dio nombre → 3b (pedir WhatsApp); si solo el
      // nivel → 3 (pedir nombre). Aquí elegir el nivel SÍ es cierre (ya declaró intención).
      const botPidioNivelCombinado = allBotMsgs.some((m: any) =>
        /nivel que ha seleccionado|ind[ií]queme dos datos|cu[áa]l de los tres eligi[óo]/i.test(m.content || '')
      );
      if (botPidioNivelCombinado && mergedProspectData.package) {
        // El usuario suele responder "Nombre + nivel" junto ("Federico Garcia esp3").
        // Quitar el token de nivel ANTES de extraer el nombre (si no, el "esp3" pegado
        // hace fallar la extracción y el bot vuelve a pedir el nombre — bug QA jun 2026).
        const msgSinNivel = latestUserMessage.replace(/\b(esp[-\s]?[123]|visionario|empresarial|inicial|nivel\s*[123]|paquete\s*[123]|opci[oó]n\s*[123]|el (mayor|menor|grande|peque[ñn]o|intermedio|del medio))\b/gi, ' ').replace(/\s+/g, ' ').trim();
        const nombreOk = extractNameFromHandoffReply(msgSinNivel)
          || extractNameFromHandoffReply(latestUserMessage)
          || (mergedProspectData.name && !occupationCheck.test(mergedProspectData.name));
        if (nombreOk) {
          console.log('🔀 [FSM] closing_state=3b — modoCierre: nombre + nivel recibidos');
          return { closingState: '3b' as const, modoCierre: false };
        }
        console.log('🔀 [FSM] closing_state=3 — modoCierre: nivel elegido, falta nombre');
        return { closingState: 3 as const, modoCierre: false };
      }

      // ── ENTRADA POR MARCHA (clasificador único — fuente de verdad del cierre) ────
      // Marcha 3 (firme): con paquete → pedir nombre (Estado 3); sin paquete → tabla +
      //   pregunta combinada nombre+nivel (modoCierre).
      // Marcha 1 (catálogo): tabla informativa, NUNCA ofrecer activación.
      // Marcha 2 (interés): Estado 0 con RAG activo + puente suave (NO exige datos).
      if (marchaCierre === 3) {
        if (mergedProspectData.package) {
          // Si el nombre YA se conoce (lo dio antes / lo saludamos con él), NO volver a
          // pedirlo: saltar a pedir WhatsApp (3b), o cerrar (4) si el WhatsApp también está.
          if (mergedProspectData.name && !occupationCheck.test(mergedProspectData.name)) {
            if (mergedProspectData.phone || mergedProspectData.whatsapp) {
              console.log('🔀 [FSM] closing_state=4 — Marcha 3: nombre + WhatsApp ya conocidos');
              return { closingState: 4 as const, modoCierre: false };
            }
            console.log('🔀 [FSM] closing_state=3b — Marcha 3: nombre ya conocido, pedir WhatsApp');
            return { closingState: '3b' as const, modoCierre: false };
          }
          console.log('🔀 [FSM] closing_state=3 — Marcha 3 firme con paquete');
          return { closingState: 3 as const, modoCierre: false };
        }
        console.log('🔀 [FSM] closing_state=2 modoCierre — Marcha 3 firme sin paquete');
        return { closingState: 2 as const, modoCierre: true };
      }
      if (marchaCierre === 1) {
        console.log('🔀 [FSM] closing_state=2 informativo — Marcha 1 catálogo');
        return { closingState: 2 as const, modoCierre: false };
      }
      if (marchaCierre === 2) {
        console.log('🔀 [FSM] Marcha 2 interés — Estado 0 + puente suave (RAG activo)');
        return { closingState: 0 as const, modoCierre: false, marchaInteres: true };
      }

      return { closingState: 0 as const, modoCierre: false };
    })();
    console.log(`🔀 [FSM] closing_state=${closingState} | modoCierre=${modoCierre} | package="${mergedProspectData.package || 'none'}" | msg="${latestUserMessage.substring(0, 40)}"`);

    // ── MICRO-PROMPTS POR ESTADO (Graph Prompting) ───────────────────────────
    // Cada estado recibe SOLO las instrucciones de su Unidad.
    // El modelo no conoce los estados vecinos → imposible alucinar pasos futuros.

    // ── ESTADO INICIAL (Mensaje 1) ────────────────────────────────────────────
    // El saludo vive aquí — no en el System Prompt. Principio de segregación:
    // el backend controla todos los textos verbatim (apertura + cierre).
    const getMicroPromptApertura = (): string => {
      // WhatsApp: la apertura la dicta el webhook (wa-apertura.ts), con el
      // nombre del socio y botones. Si este saludo web llegara a dispararse
      // (prospecto existente cuyo historial no se pudo leer), la persona
      // recibiría el saludo del sitio — con chips que aquí no existen.
      if (cierreLoManejaElCanal) return '';
      if (messageCount === 1) {
        return `
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🎯 ESTADO INICIAL — SALUDO
Tu única tarea en este turno: imprimir EXACTAMENTE el siguiente texto, sin añadir nada más.

${getInitialGreeting()}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`;
      }
      return '';
    };

    const getMicroPromptCierre = (): string => {
      if (cierreLoManejaElCanal) return '';   // WhatsApp cierra por su propia vía (wa-radicacion.ts)
      // Estado 2: tabla ESP en modo informativo o cierre (sin Klaff Prize Frame agresivo)
      // Opción B (22 May 2026): eliminada la fricción coercitiva del Klaff Prize Frame.
      // Versión cálida del Director Académico (22 May 2026): cuando el usuario declara
      // intención evidente (modoCierre=true), el texto acompaña su energía hablando de
      // ACCIÓN ("para activar...iniciar hoy mismo") en lugar de variables abstractas.
      // El texto informativo (modoCierre=false) conserva tono técnico de orientación.
      if (closingState === 2 && modoCierre) {
        return `
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🎯 ESTADO 2 — TABLA DE CAPITALIZACIÓN (modo cierre, texto cálido)
Tu única tarea: presentar la tabla con el framing exacto a continuación. Imprime EXACTAMENTE este texto:

Son cuatro formas de empezar, y en las cuatro lo que paga se convierte en producto: el portafolio premium de bienestar de Gano Excel que usted recibe.

**ESP-3 — Visionario** · ${precioPaqueteLinea('ESP-3', visitorCountry)}
> 35 productos · Binario 17% por 6 meses · Bono GEN5 activo

**ESP-2 — Empresarial** · ${precioPaqueteLinea('ESP-2', visitorCountry)}
> 18 productos · Binario 16% por 4 meses · Bono GEN5 activo

**ESP-1 — Inicial** · ${precioPaqueteLinea('ESP-1', visitorCountry)}
> 7 productos · Binario 15% por 2 meses · Bono GEN5 activo

**Kit de Inicio** · ${precioPaqueteLinea('KIT', visitorCountry)}
> 4 cajas de producto · su código y su sistema abiertos desde el primer día

Para dejarlo andando necesito dos cosas: **su nombre completo** y **con cuál empieza**.

STOP. No expliques onboarding adicional. No pidas datos extra. Espera la respuesta del usuario con nombre + nivel.
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`;
      }

      // Estado 2 modo informativo: tabla técnica sin invitación al cierre
      // v5.5 (24 May 2026): eliminada regresión léxica "liquidez/Estructura Patrimonial este mes"
      // + "Apalancamiento estratégico" como descripción opaca. Alineado con FREQ_03 v5.2.
      if (closingState === 2 && !modoCierre) {
        return `
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🎯 ESTADO 2 — TABLA DE CAPITALIZACIÓN (informativo)
Tu única tarea: presentar la tabla con el framing exacto a continuación. Imprime EXACTAMENTE este texto:

Son cuatro formas de empezar, y en las cuatro lo que paga se convierte en producto: el portafolio premium de bienestar de Gano Excel que usted recibe.

**ESP-3 — Visionario** · ${precioPaqueteLinea('ESP-3', visitorCountry)}
> 35 productos · Binario 17% por 6 meses · Bono GEN5 activo

**ESP-2 — Empresarial** · ${precioPaqueteLinea('ESP-2', visitorCountry)}
> 18 productos · Binario 16% por 4 meses · Bono GEN5 activo

**ESP-1 — Inicial** · ${precioPaqueteLinea('ESP-1', visitorCountry)}
> 7 productos · Binario 15% por 2 meses · Bono GEN5 activo

**Kit de Inicio** · ${precioPaqueteLinea('KIT', visitorCountry)}
> 4 cajas de producto · su código y su sistema abiertos desde el primer día

¿Le muestro cómo se proyectan las comisiones en cada nivel?

STOP. No expliques el onboarding. No pidas datos adicionales. NO asumas compra si menciona un paquete — puede estar explorando. Espera que pregunte más o declare que quiere iniciar.
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`;
      }

      // Estado 3a: paquete capturado → solicitar NOMBRE (Ola 4, 25 May 2026)
      // Nuevo flujo humano del Director Cabrejo:
      //   3a (este) → pedir nombre completo
      //   3b → pedir WhatsApp
      //   4 → doble oferta final (a) activar ahora / (b) ser contactado
      if (closingState === 3) {
        const paqueteCodigo = mergedProspectData.package || 'seleccionado';
        const nombreDescriptivo: Record<string, string> = {
          'ESP-1': 'ESP-1 Inicial',
          'ESP-2': 'ESP-2 Empresarial',
          'ESP-3': 'ESP-3 Visionario',
        };
        const paqueteCompleto = nombreDescriptivo[paqueteCodigo] || paqueteCodigo;

        return `
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🎯 ESTADO 3a — SOLICITUD DE NOMBRE (paquete: ${paqueteCompleto})
Tu única tarea en este turno: confirmar la elección y pedir el nombre completo. Imprime EXACTAMENTE:

Excelente. Lo registramos para el nivel **${paqueteCompleto}**.

Para coordinar su activación con el equipo de CreaTuActivo, indíqueme **su nombre completo**.

STOP. NO entregues link de WhatsApp aún. NO ofrezcas doble oferta aún. NO preguntes correo ni ciudad. Solo espera el nombre. El siguiente paso (pedir WhatsApp y la doble oferta de activación) lo gestiona el FSM en turnos posteriores.
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`;
      }

      // Estado 3b: nombre ya capturado → solicitar WhatsApp (Ola 4)
      if (closingState === '3b') {
        const nombre = mergedProspectData.name || 'amigo';
        const primerNombre = nombre.split(' ')[0];
        return `
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🎯 ESTADO 3b — SOLICITUD DE WHATSAPP (nombre: ${primerNombre})
Tu única tarea en este turno: agradecer brevemente y pedir el número de WhatsApp. Imprime EXACTAMENTE:

Gracias, **${primerNombre}**.

¿Cuál es su **número de WhatsApp** para que el equipo coordine su activación?

STOP. NO entregues link de WhatsApp aún. NO ofrezcas doble oferta. NO expliques nada más. Solo espera el número.
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`;
      }

      return '';
    };

    // ── ESTADO 4: DOBLE OFERTA DE ACTIVACIÓN FINAL (Ola 4 — 25 May 2026) ─────────
    // Reemplaza el Warm Handoff con email Resend (Opción B / 22 May 2026).
    //
    // Nuevo flujo (insight Director Cabrejo): el handoff humano es por WhatsApp.
    // El equipo recibe el mensaje pre-llenado del usuario con su nombre + WhatsApp +
    // paquete + intención (activar ahora o ser contactado). Sin email intermedio —
    // el canal de contacto único es WhatsApp.
    //
    // El usuario elige:
    //   (a) ACTIVAR AHORA — link con texto "confirmo activación inmediata"
    //   (b) SER CONTACTADO — link con texto "espero contacto del equipo"
    //
    // Ambos caminos son links a wa.me/573215193909 con texto pre-llenado distinto.
    const getCierreEstado4 = (): string => {
      if (cierreLoManejaElCanal) return '';   // enviar un enlace wa.me a quien ya está en WhatsApp es un círculo
      if (closingState !== 4 || !mergedProspectData.package) return '';
      const paqueteCodigo = mergedProspectData.package;

      const nombreDescriptivo: Record<string, string> = {
        'ESP-1': 'ESP-1 Inicial',
        'ESP-2': 'ESP-2 Empresarial',
        'ESP-3': 'ESP-3 Visionario',
      };
      const paqueteCompleto = nombreDescriptivo[paqueteCodigo] || paqueteCodigo;
      const paqueteEncoded = encodeURIComponent(paqueteCompleto);

      // Nombre: prioridad (1) BD, (2) extracción del mensaje actual
      const occupationCheck = /^(empleo|empleado|empleada|trabajo|trabajador|trabajadora|comerciante|empresario|empresaria|ingeniero|ingeniera|m[eé]dico|m[eé]dica|doctor|doctora|abogado|abogada|profesor|profesora|docente|freelance|freelancer|independiente|estudiante|pensionado|pensionada|jubilado|jubilada|gerente|director|directora|consultor|consultora|vendedor|vendedora|contador|contadora|administrador|administradora|jefe|l[ií]der|lider|CEO|CFO|CTO)$/i;
      const existingNameIsValid = mergedProspectData.name && !occupationCheck.test(mergedProspectData.name);
      const nombreFinal = (existingNameIsValid ? mergedProspectData.name : '') || extractNameFromHandoffReply(latestUserMessage) || '';
      const primerNombre = nombreFinal ? nombreFinal.split(' ')[0] : '';
      const nombreEncoded = encodeURIComponent(nombreFinal);

      // WhatsApp: prioridad (1) BD, (2) extracción del mensaje actual
      const whatsappFinal = mergedProspectData.phone || mergedProspectData.whatsapp || extractWhatsAppFromMessage(latestUserMessage) || '';
      const whatsappEncoded = encodeURIComponent(whatsappFinal);

      // Mensajes WhatsApp pre-llenados para cada opción
      const waTextActivar = `Hola%20equipo%20directivo.%20Soy%20${nombreEncoded}%20(WhatsApp%3A%20${whatsappEncoded}).%20Confirmo%20mi%20activaci%C3%B3n%20inmediata%20con%20el%20inventario%20${paqueteEncoded}.%20Quedo%20a%20la%20espera%20de%20las%20instrucciones%20de%20pago.`;
      const waTextContactar = `Hola%20equipo%20directivo.%20Soy%20${nombreEncoded}%20(WhatsApp%3A%20${whatsappEncoded}).%20Vengo%20desde%20Queswa%20y%20espero%20que%20el%20equipo%20me%20contacte%20para%20coordinar%20la%20activaci%C3%B3n%20de%20mi%20negocio%20digital%20${paqueteEncoded}.`;

      console.log(`🎯 [ESTADO 4 — DOBLE OFERTA FINAL] nombre="${nombreFinal}" paquete="${paqueteCompleto}" whatsapp="${whatsappFinal}"`);

      return `
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🎯 ESTADO 4 — DOBLE OFERTA DE ACTIVACIÓN FINAL (paquete: ${paqueteCompleto}, nombre: ${nombreFinal || '(sin nombre)'}, WhatsApp: ${whatsappFinal || '(sin WhatsApp)'})
Tu única tarea: imprimir EXACTAMENTE el texto de abajo. Sin agregar ni un carácter extra.

Perfecto${primerNombre ? ', ' + primerNombre : ''}. Para finalizar la activación de su sistema de distribución **${paqueteCompleto}**, elija cómo desea continuar:

**(a)** [📲 **Activar ahora**](https://wa.me/573215193909?text=${waTextActivar}) — confirma su activación inmediata con el equipo de CreaTuActivo. Le entregan instrucciones de pago directamente.

**(b)** [📲 **Que el equipo me contacte**](https://wa.me/573215193909?text=${waTextContactar}) — el equipo le escribe a su WhatsApp para coordinar la activación con calma.

¿Cuál prefiere?

STOP. Sin preguntas de seguimiento adicionales. Sin cálculos. Sin pasos adicionales. NO menciones que enviaste correo (no se envía correo en este flujo). El handoff es directo por WhatsApp.
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`;
    };

    // ── SUPRESIÓN DE RAG EN CIERRE (Investigación: "RAG para lógica de procesos es letal") ──
    // Durante estados 1 y 2, el contexto del arsenal se reemplaza por string vacío.
    // El modelo no puede recuperar instrucciones de onboarding/KYC si no están en su contexto.
    // `let` y no `const`: el pin de cifras lo retira más abajo cuando dicta un
    // ejemplo. Ver la nota en «el ejemplo dictado gana».
    let arsenalParaCierre = (!cierreLoManejaElCanal && (closingState === 2 || closingState === 3 || closingState === '3b' || closingState === 4))
      ? '// Flujo de cierre activo — contexto de arsenal suspendido para este turno.'
      : arsenalContext;

    // ── INYECCIÓN DE CIFRAS GEN5 VERIFICADAS (anti-alucinación financiera) ──────
    // Cuando el usuario pregunta sobre ingreso inmediato / cuánto se gana / GEN5,
    // inyectamos las cifras exactas del plan de compensación directamente en Bloque 3.
    // Patrón: mismo que getCierreEstado3 — código controla los números, no el LLM.
    /**
     * VETO COMPARTIDO — una pregunta de PRECIO nunca recibe cifras de COMISIÓN.
     *
     * Pegar un rendimiento al lado de una inversión («$900.000 → $112.500 por
     * cada uno que entre») es una promesa de ingreso: Meta la sanciona en el
     * canal y el Estatuto del Consumidor colombiano la vuelve exigible a la
     * empresa. Reapareció tres veces desde el 9 de agosto porque cada pin de
     * cifras traía su propia condición de disparo y bastaba con que una fallara.
     *
     * Aquí la regla se enuncia una sola vez y manda sobre las tres: si el
     * mensaje pregunta cuánto cuesta entrar y NO pregunta cuánto se gana, no
     * entra ninguna cifra de comisión. La respuesta correcta a «¿cuánto cuesta
     * empezar?» son los tres paquetes con su precio, y la pregunta de cierre ya
     * ofrece los números a quien los quiera.
     */
    const preguntaSoloPorPrecio = (() => {
      const m = latestUserMessage || '';
      const pidePrecio = /cu[aá]nto\s+(cuesta|vale|sale)|qu[eé]\s+(precio|valor|inversi[oó]n)|precio\s+de\s+(los\s+)?paquete|cu[aá]nto\s+(hay\s+que|se\s+necesita|tengo\s+que)\s+(invertir|pagar|poner)/i.test(m);
      const pideGanancia = /cu[aá]nto\s+(se\s+)?(gana|gano|paga|genera|cobra)|comisi[oó]n|ganancia|rendimiento|retorno|recupero|gen[\s.-]?5|binario|utilidad/i.test(m);
      // «¿Con cuánta plata se arranca?» también pregunta un precio (20 oct 2026).
      return (pidePrecio || preguntaPorPlataParaEmpezar(m)) && !pideGanancia;
    })();

    // "¿cada cuánto pagan?" pregunta por el CALENDARIO, no por cifras. Sin esta
    // guarda, `cu[aá]nto.*paga` la mandaba al ejemplo GEN5 completo: la persona
    // preguntó la frecuencia y recibió una proyección de $5.6M (prueba
    // conversacional, 20 ago 2026, turno 15). La respuesta correcta es FREQ_17.
    const esCadenciaDePago = /cada\s+cu[aá]nt[oa]|con\s+qu[eé]\s+frecuencia|qu[eé]\s+d[ií]as?\s+(paga|liquida)|cada\s+cu[aá]ndo/i.test(latestUserMessage);

    const getPinCifrasGEN5 = (): string => {
      if (preguntaSoloPorPrecio || esCadenciaDePago) return '';
      // «No me interesa el GEN5, quiero trabajar solo con Kit» recibió el ejemplo
      // del GEN5 con el ESP-3 (Faver, 12 nov 2026): el pin veía «gen5» y no la
      // negación. Quien lo rechaza no recibe el GEN5; si pide la renta, la renta.
      const _rechazaGen5 = rechazaElGen5(latestUserMessage);
      // Disparar si la query es sobre cifras/ganancias O si el doc recuperado es de compensación
      const esDocCompensacion = relevantDocuments[0]?.category === 'arsenal_compensacion'
        || relevantDocuments[0]?.category?.startsWith('arsenal_compensacion');
      // "ingresos por paquetes empresariales" / "cómo son los ingresos por
      // paquetes" / "qué gano por cada paquete" son la pregunta del GEN5 dicha
      // con las palabras del prospecto; sin estas puertas el pin no disparaba y
      // el modelo componía con las composiciones en mano (19 ago 2026).
      const preguntaSobreCifras = /cu[aá]nto\s*(gano|gana|se\s+gana|cobra|genera)|ingreso\s*inmediato|\bge?n[\s.-]?5\b|bono.*gen|bono[^.?]{0,30}paquete|paquete[^.?]{0,30}bono|comisi[oó]n.*esp|cu[aá]nto.*paga|ejemplo.*n[uú]mero|n[uú]meros.*reales|cifras|\\blos n[uú]meros\\b|ver.*n[uú]meros|mu[eé]stre?.*n[uú]meros|cu[aá]nto.*entrada|cu[aá]nto.*primera|ganancia.*persona|cu[aá]nto\s*(se\s*)?gana|ingresos\s*(del\s*)?negocio|c[oó]mo\s*(se\s*)?gana|numbers|proyecto.*ingreso|(ingresos?|gana[nc]\w*)\s+(por|de|con)\s+(la\s+)?(compra\s+de\s+)?(los\s+)?paquete|c[oó]mo\s+son\s+(los\s+)?ingresos|(ganan|comisi[oó]n|ingreso|gano|recibo|me\s+queda|bono)[^.?]{0,40}paquetes?\s+empresarial|qu[eé]\s+(gano|me\s+queda|recibo|me\s+pagan)\s+por\s+(cada\s+)?paquete/i;
      // Aceptación de una oferta previa — va ANTES de la guarda de salida (14 ago
      // 2026). En la prueba del Director, "¿Le muestro cómo se ve en números?" →
      // "Sí" no entregó el ejemplo: el "Sí" no matchea preguntaSobreCifras, la
      // recuperación se había ido a arsenal_inicial (esDocCompensacion falso), y
      // esta guarda salía antes de llegar a _aceptaEjemplo, declarado 60 líneas
      // más abajo. El modelo, sin pin, respondió pidiendo el paquete — rompiendo
      // la regla del prompt: al "sí" se entrega lo ofrecido, no otra pregunta.
      const _ofrecioEjemplo = /le muestro (un )?ejemplo|ejemplo con n[uú]meros|ver (los )?n[uú]meros|c[oó]mo se ve en n[uú]meros|c[oó]mo crece ese porcentaje|cu[aá]nto se mueve con|c[oó]mo se ve esa multiplicaci[oó]n|cu[aá]nto genera cada paquete|quiere ver c[oó]mo se gana|bola de nieve en n[uú]meros|cu[aá]nto es (ese|el) bono/i.test(_ultimoBotMsg);
      // (?![a-záéíóúñ]) y no \b: en JS la í no es carácter de palabra, así que
      // "sí" CON tilde —como lo escribe el teclado del teléfono— nunca cerraba
      // el \b y la aceptación solo funcionaba escrita "Si" a secas.
      const _aceptaEjemplo = _ofrecioEjemplo && esAceptacionSola(latestUserMessage);
      // «¿Hay requisitos para cobrar el GEN5?» recibía el EJEMPLO de cifras (prueba
      // del Director, 3 sep 2026): el pin dispara con solo ver «gen 5». Quien
      // pregunta por requisitos o condiciones quiere COMP_GEN5_09 / COMP_BIN_06,
      // no un escenario con números.
      const _pideRequisitos = /requisitos?|condici[oó]n(es)?|qu[eé] (se )?necesit|qu[eé] (debo|tengo que) (hacer|cumplir)|para (poder )?cobrar/i.test(latestUserMessage)
        && !/ejemplo|n[uú]mero|cifra|cu[aá]nto/i.test(latestUserMessage);
      if (_pideRequisitos) return '';
      if (!esDocCompensacion && !preguntaSobreCifras.test(latestUserMessage) && !_aceptaEjemplo) return '';

      // ── WhatsApp: ejemplo de RENTA (Binario) — dictado, en clientes ──────
      // Sin este pin, el modelo compuso una proyección de $7.65M mensuales
      // contando 500 personas por lado (6 ago) — inflada 4× por el error de
      // período que se corrigió en COMP_BIN_08/10, y contada en cabezas. El
      // ejemplo canónico cuenta CLIENTES y su consumo (una caja de Ganocafé a
      // la semana), nunca personas ni cajas agregadas. Supuesto modesto por
      // decisión del Director: 10 y 100, sin el escenario de 1.000.
      // Solo cuando PIDEN el ejemplo. "¿Qué es el binario?" recibe primero el
      // concepto (COMP_BIN_01, sin cifras) — doctrina del 7 ago: el ejemplo
      // gráfico llega después de que el concepto existe, nunca antes.
      // Quien acepta con "sí" no repite el nombre del bono: el tipo de ejemplo se
      // hereda de la OFERTA. Sin esto, aceptar el ejemplo de renta entregaba el
      // de GEN5 — esRenta solo miraba el mensaje del usuario.
      const _ofrecioRenta = /b[ia]+n[a-z]?r[a-z]?i?o|regal[ií]a|renta|recurrente|clientes consumiendo|cien clientes/i.test(_ultimoBotMsg);
      // Prioridad del ingreso recurrente (Director, 14 ago 2026 — misma decisión
      // que reordenó la servilleta): el camino común es aceptar "¿le muestro los
      // números?" sin nombrar ningún bono, y ese camino entrega el ejemplo de
      // RENTA. El GEN5 solo se dicta cuando alguien lo nombra —gen5 o paquetes—
      // en su mensaje o en la oferta que aceptó. Doce años de campo: el GEN5
      // explicado primero siembra "se gana por traer gente".
      // El tipo del ejemplo se decide con la OFERTA (la última pregunta del bot),
      // nunca con el cuerpo del mensaje: WHY_04 menciona "paquetes empresariales"
      // de pasada al explicar las dos formas de venta, y eso volteaba el default
      // a GEN5 — el sesgo exacto que la regla debía impedir (prueba 16:36).
      const _ofertaBot = (_ultimoBotMsg.match(/¿[^?]{5,160}\?/g) || []).pop() || '';
      const _nombraGen5 = !_rechazaGen5 && (/ge?n[\s.-]?5|paquete/i.test(latestUserMessage)
        || (_aceptaEjemplo && /ge?n[\s.-]?5|paquete|expansi[oó]n/i.test(_ofertaBot)));
      // b[ia]+n[a-z]?r[a-z]?i?o y no "binario" literal: en la prueba del Director
      // "bianrio" —un dedo trocado— no matcheó, el pin no disparó y el modelo
      // compuso una proyección a 18 meses con "de por vida" e "ingreso
      // inmediato". Un error de tipeo no puede costar el candado (14 ago 2026).
      // "dame un ejemplo gráfico de esta forma" no nombra ningún bono: el tema se
      // hereda del turno anterior del bot, igual que en la aceptación (prueba
      // 18:38 — el pin no disparó y el modelo compuso, con "activo" incluido).
      const _pideEjemplo = /ejemplo|gr[aá]fic|proyecci[oó]n|detall|n[uú]mer|simul/i.test(latestUserMessage);
      // ⚠️ **El orden de cómo se gana lo fija el Director** (23 sep 2026):
      // primero el ingreso RECURRENTE, luego su ejemplo gráfico, y solo después
      // la compra de paquetes empresariales con el suyo. La doctrina ya decía
      // que el default es la renta, pero el código hacía lo contrario: solo la
      // entregaba si la persona nombraba el binario o si el bot se lo había
      // ofrecido antes, así que una pregunta general —«¿cómo y cuánto se
      // gana?»— caía al GEN5 por descarte. Medido el 23 sep en los DOS canales
      // en frío: los dos abrían con el GEN5. Ahora cualquier petición de números
      // que no nombre el GEN5 empieza por la renta, que es el orden correcto.
      const esRenta = (/b[ia]+n[a-z]?r[a-z]?i?o|regal[ií]a|renta|recurrente/i.test(latestUserMessage)
        && /ejemplo|n[uú]mer|cu[aá]nto|gr[aá]fic|simul|mu[eé]str|ver (el|la|los|c[oó]mo)/i.test(latestUserMessage))
        || ((_aceptaEjemplo || _pideEjemplo) && !_nombraGen5 && _ofrecioRenta)
        || (_aceptaEjemplo && !_nombraGen5)
        || (_pideEjemplo && !_nombraGen5);
      if (canalDictado && esRenta) {
        // EL APALANCAMIENTO reemplaza el ejemplo de clientes propios (Director,
        // 3 sep 2026). Reescrito la misma noche en la auditoría con Gemini: la
        // duda del «yo solo» se nombra (todo el que leyó «compartir su enlace»
        // ya la trae, así que la negación no la siembra) y se resuelve con la
        // línea del Director —lo que compran sus clientes, sus distribuidores y
        // los clientes de cada uno—. Sin «red» (WHY_02 dice canal y aquí
        // cambiaba la palabra justo al llegar al dinero) y sin «grande» (fija el
        // techo). Es el mismo párrafo que abre NIVELES_01, para que quien llegue
        // por la renta lea lo mismo que quien llega por el hilo principal. El ejemplo de 10/100 clientes al 10% anclaba en una cifra
        // modesta y reforzaba «una red de miles es trabajo personal» —la objeción
        // que la estrategia debe DESARMAR—. Aquí se explica el mecanismo real: la
        // ganancia crece porque cada distribuidor construye su propia red de
        // CONSUMO (no reclutamiento), y el ingreso es un % de ese volumen. Sin
        // cifra —el número vive en la estrategia—; marco de consumo; no «crece
        // solo». Es el texto que MÁS se duplica: el prospecto lo repite al
        // explicar el negocio. Cierra ofreciendo la estrategia; el «sí» dicta
        // NIVELES_01 (webhook). Fundamento → FLUIDEZ_DEL_FLUJO_12NIVELES.
        return `
📌 APALANCAMIENTO DICTADO — imprime este texto EXACTAMENTE, sin cifras, sin tablas, sin agregar escenarios:

La primera duda que suele surgir es si le toca conseguir cientos de clientes usted solo. No: su sistema factura con lo que compran sus clientes, sus distribuidores y los clientes de cada uno de ellos, y de todo eso a usted le queda un porcentaje.

Su ingreso crece con el volumen de todo el sistema, no solo con el que mueve usted.

STOP. Sin cifras, sin CV, sin ejemplos de números, sin tablas. La pregunta de cierre la agrega el backend — no la escriba. Empieza DIRECTO con "La primera duda".`;
      }

      // ── WhatsApp: un solo ejemplo, dictado ────────────────────────────────
      // En el canal, dejar que el modelo componga el ejemplo produjo un árbol de
      // duplicación en arte ASCII: ilegible en un teléfono (30 columnas antes de
      // partir la línea) y, peor, con la silueta de una pirámide — la forma que
      // el prospecto reconoce como estafa antes de leer una cifra.
      //
      // Dos decisiones del Director (6 ago 2026), y ambas son de fondo:
      //
      // • **El ejemplo cuenta COMPRAS, nunca personas.** "5 paquetes ESP-3 en
      //   cada generación", no "5 personas". El ingreso nace de que se venda
      //   producto; contar cabezas es el marco que delata al multinivel y el que
      //   hace que alguien no reenvíe esta conversación a un amigo.
      //
      // • **Un ejemplo comprensible vale más que el potencial completo.** Este
      //   escenario deja fuera casi todo el plan a propósito. Quien entiende una
      //   cifra la repite; quien recibe la tabla entera no entiende ninguna.
      // Solo si PIDIERON números. Antes bastaba con que el documento recuperado
      // fuera de compensación, así que un "sí" a "¿quiere ver cómo se gana?"
      // recuperaba compensación y el motor dictaba el ejemplo GEN5 completo —
      // cifras antes del concepto, que es justo el orden que la doctrina prohíbe
      // (7 ago 2026). Las primeras respuestas explican; los ejemplos se piden.
      // También cuando la respuesta anterior OFRECIÓ el ejemplo y la persona
      // aceptó: nadie contesta "¿le muestro un ejemplo con números?" repitiendo
      // la palabra números — contesta "sí". Sin esto, el pin exige un pedido
      // explícito que la conversación acaba de volver innecesario.
      if (canalDictado && !_rechazaGen5 && (preguntaSobreCifras.test(latestUserMessage) || _aceptaEjemplo)) {
        const esCO = visitorCountry === 'CO';
        const c = (cop: number, usd: number) =>
          esCO ? `$${cop.toLocaleString('es-CO')}` : `$${usd.toLocaleString('en-US')}`;
        const moneda = esCO ? 'COP' : 'USD';

        // El ejemplo se calcula sobre el paquete que la persona nombró. Antes era
        // ESP-3 fijo, y cuando alguien decía "ESP-2" el modelo anteponía "le
        // muestro el ejemplo con el ESP-2" a cifras que eran de ESP-3 — dos
        // paquetes distintos en el mismo mensaje, con cifras que no correspondían.
        // Decisión del Director (19 ago 2026): el ejemplo por defecto es SIEMPRE
        // el ESP-3. Solo cambia si la persona nombra otro paquete EN ESTE mensaje.
        // Dos trampas que lo volteaban: (a) "paquetes empresariales" es el
        // nombre genérico de lo que paga el GEN5, no el ESP-2 — por eso se exige
        // el singular; (b) el paquete guardado en BD lo ponía el texto del
        // simulador ("tarifa ESP-2 Empresarial") y arrastraba el ejemplo.
        const paqueteDicho = /esp[\s-]?1\b|paquete\s+inicial\b|\bel\s+inicial\b/i.test(latestUserMessage) ? 'ESP-1'
          : /esp[\s-]?2\b|\bempresarial(?!es)\b/i.test(latestUserMessage) ? 'ESP-2'
          : 'ESP-3';
        const TASAS_GEN5: Record<string, { etiqueta: string; cop: number[]; usd: number[] }> = {
          'ESP-3': { etiqueta: 'ESP-3 Visionario',  cop: [675000, 90000, 90000, 90000, 180000], usd: [150, 20, 20, 20, 40] },
          'ESP-2': { etiqueta: 'ESP-2 Empresarial', cop: [337500, 45000, 45000, 45000,  90000], usd: [75, 10, 10, 10, 20] },
          'ESP-1': { etiqueta: 'ESP-1 Inicial',     cop: [112500, 22500, 22500, 22500,  45000], usd: [25,  5,  5,  5, 10] },
        };
        const T = TASAS_GEN5[paqueteDicho];
        const g = (i: number) => c(T.cop[i], T.usd[i]);
        const g5 = (i: number) => c(T.cop[i] * 5, T.usd[i] * 5);
        const total = c(T.cop.reduce((a, v) => a + v * 5, 0), T.usd.reduce((a, v) => a + v * 5, 0));

        return `
📌 EJEMPLO GEN5 DICTADO — imprime este texto EXACTAMENTE, sin agregar filas, sin tablas, sin diagramas y sin arte ASCII. Es el único ejemplo de cifras que se entrega por este canal:

Le pongo un ejemplo con números redondos. Supongamos que usted arranca con el *${T.etiqueta}* y que en su sistema se compran *5 paquetes ${paqueteDicho} iguales* en cada una de las primeras cinco generaciones:

*Generación 1* · 5 paquetes a ${g(0)} = *${g5(0)}*
*Generaciones 2 a 4* · 15 paquetes a ${g(1)} = *${c(T.cop[1] * 15, T.usd[1] * 15)}*
*Generación 5* · 5 paquetes a ${g(4)} = *${g5(4)}*

*Total: ${total} ${moneda}*

Esa comisión le entra a medida que se compran los paquetes.

STOP. Empieza DIRECTO con "Le pongo un ejemplo" — sin preámbulo ni encabezado propio. Sin tabla de los tres paquetes, sin proyecciones adicionales, sin diagramas. Si le piden otro escenario, ofrezca revisarlo con el socio.`;
      }
      // Cifras GEN5 país-aware. CO → COP (×$4.500). US/resto → USD. (Colombia = SOLO COP.)
      if (_rechazaGen5) return '';   // la web tampoco le empuja el GEN5 a quien lo rechazó
      const filasGen5 = visitorCountry === 'CO'
        ? `• ESP-3 Visionario: Gen1=$675.000 | Gen2=$90.000 | Gen3=$90.000 | Gen4=$90.000 | Gen5=$180.000 COP
• ESP-2 Empresarial: Gen1=$337.500 | Gen2=$45.000 | Gen3=$45.000 | Gen4=$45.000 | Gen5=$90.000 COP
• ESP-1 Inicial: Gen1=$112.500 | Gen2=$22.500 | Gen3=$22.500 | Gen4=$22.500 | Gen5=$45.000 COP`
        : `• ESP-3 Visionario (${precioPaqueteLinea('ESP-3', visitorCountry)}): Gen1=$150 | Gen2=$20 | Gen3=$20 | Gen4=$20 | Gen5=$40
• ESP-2 Empresarial (${precioPaqueteLinea('ESP-2', visitorCountry)}):  Gen1=$75  | Gen2=$10 | Gen3=$10 | Gen4=$10 | Gen5=$20
• ESP-1 Inicial (${precioPaqueteLinea('ESP-1', visitorCountry)}):      Gen1=$25  | Gen2=$5  | Gen3=$5  | Gen4=$5  | Gen5=$10`;
      return `
📌 GUARDARRAÍL GEN5 — el ARSENAL recuperado lidera la explicación/ejemplos; esto solo asegura moneda + veracidad de cifras:
${visitorCountry === 'CO' ? '🇨🇴 Convierte TODA cifra a COP (×$4.500). NUNCA muestres USD. ' : ''}Concepto simple por defecto: por cada paquete empresarial que se compra en su sistema, una comisión directa liquidada cada viernes. Cifras de referencia (úsalas si el arsenal no las trae; NUNCA inventes otras):
${filasGen5}`;
    };

    // ── TABLA DE COMISIONES (investigación: tablas > párrafos para comprensión cognitiva)
    const getTablasComisiones = (): string => {
      if (preguntaSoloPorPrecio || esCadenciaDePago) return '';
      // Disparar cuando: se pide ejemplo explícito, O el doc recuperado es de compensación GEN5/Binario
      const esDocCompensacion = relevantDocuments[0]?.category === 'arsenal_compensacion'
        || relevantDocuments[0]?.category?.startsWith('arsenal_compensacion');
      const pideEjemploComision = /ejemplo.*(ge?n[\s.-]?5|b[ia]+n[a-z]?r[a-z]?i?o|velocidad|comisi|ingreso|gana)|dame.*(ge?n[\s.-]?5|b[ia]+n[a-z]?r[a-z]?i?o|velocidad|n[uú]mero|cifra|cu[aá]nto)|ge?n[\s.-]?5.*(ejemplo|gr[aá]fico|n[uú]mero)|b[ia]+n[a-z]?r[a-z]?i?o.*(ejemplo|gr[aá]fico|n[uú]mero)/i.test(latestUserMessage);
      // Se evalúa también sobre la consulta anclada: un «Sí» a «¿Le muestro cómo
      // funciona el Binario?» no nombra nada por sí mismo, y sin este pin el
      // modelo sirvió la tabla del arsenal en USD a una socia colombiana y
      // convirtió mal una fila del GEN5 (María, 21 sep 2026).
      const esConsultaCompensacion = esDocCompensacion && /gen[\s.-]?5|binario|bono|comisi[oó]n|ingreso\s*(inmediato|recurrente)|cu[aá]nto\s*(gano|se\s*gana|paga)|ganancias|n[uú]meros/i.test(`${latestUserMessage} ${consultaRecuperacion}`);
      if (!pideEjemploComision && !esConsultaCompensacion && closingState !== 2) return '';
      const monedaCO = visitorCountry === 'CO';
      const filaGen5 = monedaCO
        ? `| Gen 1 (directo) | $675.000 | $337.500 | $112.500 |
| Gen 2 | $90.000 | $45.000 | $22.500 |
| Gen 3 | $90.000 | $45.000 | $22.500 |
| Gen 4 | $90.000 | $45.000 | $22.500 |
| Gen 5 | $180.000 | $90.000 | $45.000 |`
        : `| Gen 1 (directo) | $150 USD | $75 USD | $25 USD |
| Gen 2 | $20 USD | $10 USD | $5 USD |
| Gen 3 | $20 USD | $10 USD | $5 USD |
| Gen 4 | $20 USD | $10 USD | $5 USD |
| Gen 5 | $40 USD | $20 USD | $10 USD |`;
      // Las dos tablas del arsenal (COMP_GEN5, COMP_BIN_08) viven en USD, y la
      // conversión ×4.500 se la dejábamos al modelo: escribió $3.150.000 donde
      // $860 USD son $3.870.000. La cifra que el backend conoce, la pone el backend.
      const tablasCOP = monedaCO ? `Las tablas del arsenal YA convertidas a COP — cópielas tal cual, no las recalcules:
- GEN5 con todos los paquetes en ESP-3 (bono por paquete · total acumulado): Gen 1: 2 paquetes · $675.000 · $1.350.000 | Gen 2: 4 · $90.000 · $1.710.000 | Gen 3: 8 · $90.000 · $2.430.000 | Gen 4: 16 · $90.000 · $3.870.000 | Gen 5: 32 · $180.000 · $9.630.000. Total al completar la estructura: $9.630.000 COP.
- Binario al 17%, 56 CV al mes por cliente, comisión MENSUAL (se entrega diciendo que es al mes): mes 1, 10 clientes por canal · $427.500 | mes 3, 25 · $1.071.000 | mes 6, 50 · $2.142.000 | mes 12, 100 · $4.284.000 | mes 18, 200 frente a 100 · $4.284.000.
` : '';
      return `
📊 GUARDARRAÍL COMPENSACIÓN — el ARSENAL recuperado LIDERA la explicación, el formato y los ejemplos (NO reescribas su estructura ni la reemplaces por tablas rígidas). Esto solo asegura moneda, simplicidad y veracidad:
${monedaCO ? '🇨🇴 Convierte TODAS las cifras del arsenal a COP (×$4.500). NUNCA muestres USD.\n' : ''}${tablasCOP}- RESPUESTAS SENCILLAS, sin fricción técnica (como un buen vendedor explica algo del motor a su cliente: la esencia, no la ingeniería). GEN5 = comisión directa por cada paquete empresarial que se compra en su canal, cada viernes. Binario = *"un porcentaje sobre todo el consumo que fluye por su canal, liquidado cada viernes"*.
- 🚫 NUNCA des fórmulas ("X CV × 17% × \$1", "\$X × 17%") por defecto. La mecánica CV/GCV es contexto que TIENES, SOLO la usas si preguntan explícitamente "¿cómo se calcula?".
- 🚫 El binario es sobre volumen comisionable, NUNCA sobre valor de VENTA (calcularlo sobre ventas infla la cifra y es falso).
- 🚫 NUNCA fabriques proyecciones (empresas/mes, crecimiento, totales) ni ofrezcas "mostrar un escenario con números". Concepto, no proyección.
- 🚫 NUNCA tabla "Personas/Lado" ni "X personas"; ni árboles ASCII.
Cifras de referencia (úsalas si el arsenal no las trae; NUNCA inventes otras) — % binario: ESP-3 17% / ESP-2 16% / ESP-1 15%. GEN5 (${monedaCO ? 'COP' : 'USD'}):
| Generación | ESP-3 | ESP-2 | ESP-1 |
|---|---|---|---|
${filaGen5}`;
    };

    // ── PIN COMPOSICIÓN DE PAQUETES (Estado 3/4 — RAG suspendido) ─────────────
    // Cuando el FSM entra en Estado 3 o 4, el RAG está suspendido (decisión doctrinal:
    // "RAG para lógica de procesos es letal"). Pero si el usuario hace una pregunta
    // legítima sobre la composición del paquete que acaba de elegir, el modelo se queda
    // sin el fragment COMP_PAQ_0X. Este pin inyecta la composición exacta como fallback
    // verificado anti-alucinación.
    //
    // Patrón idéntico a getPinCifrasGEN5 + getTablasComisiones: backend dictador controla
    // los datos verificados, el LLM solo los presenta. Fuente: arsenal_compensacion.txt
    // COMP_PAQ_02/03/04 (vigente desde 25 marzo 2026).
    /**
     * El precio y el nombre del producto no dependen de que el modelo los copie.
     *
     * Los fragmentos de los 22 productos no llevan candado, así que el modelo
     * los resume — y al resumir deja caer el precio y a veces cambia el nombre:
     * en la prueba del 20 ago llamó "la Intensa" a la cápsula Fuerte y omitió el
     * precio en tres respuestas de Luvoco. Un precio ausente obliga a preguntar
     * de nuevo; un nombre inventado es un producto que no existe.
     *
     * Mismo reparto que en los paquetes: el fragmento pone el argumento, el pin
     * pone la cifra. Los datos salen de `wa-productos.ts`, que es el catálogo.
     */
    const getPinProducto = (): string => {
      const prod = detectarProducto(latestUserMessage);
      // Sin producto en el mensaje, el del hilo: ver `ficha-producto.ts` (5 nov 2026).
      if (!prod) return pinProductoDelHilo(_ultimoBotMsg);
      const precio = visitorCountry === 'CO' || !visitorCountry
        ? `$${prod.precioCOP.toLocaleString('es-CO')} COP`
        : `$${prod.precioCOP.toLocaleString('es-CO')} COP`;
      const pres = prod.presentacion ? ` · ${prod.presentacion}` : '';
      return `
💠 DATOS OFICIALES DEL PRODUCTO POR EL QUE PREGUNTAN (úsalos exactos):
• Nombre correcto: ${prod.nombre}${pres}
• Precio: ${precio}${prod.invima ? `\n• Registro INVIMA: ${prod.invima}` : ''}${fichaDeUso(prod) ? `\n• ${fichaDeUso(prod).replace(/\n  /g, '\n• ')}` : ''}
⚠️ El precio va SIEMPRE en la respuesta, y el nombre se escribe así, sin
inventar variantes. Si el material recuperado trae otra cifra, manda esta.`;
    };

      // Datos verificados (arsenal_compensacion.txt COMP_PAQ_02/03/04, vigente 25 marzo 2026).
      // Los nombres son los del catálogo del canal (`wa-productos.ts`), no los del
      // back office: a un prospecto le salió «Gano Fresh Toothpaste» y
      // «Piel8Brillo Shampoo» (21 sep 2026).
      const composicionesCO: Record<string, string> = {
        'ESP-1': `**Contenido ESP-1 Inicial ($200 USD / $900.000 COP) — vigente desde 25 marzo 2026:**
| Producto | Cantidad |
|---|---|
| Ganocafé 3 en 1 | 2 |
| Ganocafé Clásico | 2 |
| Ganorico Mocha Rico | 1 |
| Gano C'Real Spirulina | 1 |
| Ganorico Shoko Rico | 1 |
| **Total** | **7** |`,
        'ESP-2': `**Contenido ESP-2 Empresarial ($500 USD / $2.250.000 COP) — vigente desde 25 marzo 2026:**
| Producto | Cantidad |
|---|---|
| Ganocafé 3 en 1 | 5 |
| Ganocafé Clásico | 5 |
| Ganorico Mocha Rico | 2 |
| Gano C'Real Spirulina | 1 |
| Ganorico Shoko Rico | 2 |
| Reskine Colágeno | 1 |
| Jabón Gano (paquete de 2) | 1 |
| Gano Fresh · Pasta de Dientes | 1 |
| **Total** | **18** |`,
        'ESP-3': `**Contenido ESP-3 Visionario ($1,000 USD / $4.500.000 COP) — vigente desde 25 marzo 2026:**
| Producto | Cantidad |
|---|---|
| Ganocafé 3 en 1 | 9 |
| Ganocafé Clásico | 9 |
| Ganorico Mocha Rico | 3 |
| Gano C'Real Spirulina | 2 |
| Ganorico Shoko Rico | 4 |
| Reskine Colágeno | 1 |
| Cápsulas Cordygold | 1 |
| Jabón Gano (paquete de 2) | 1 |
| Gano Fresh · Pasta de Dientes | 1 |
| Jabón Transparente Soap | 1 |
| Champú Piel&Brillo | 1 |
| Acondicionador Piel&Brillo | 1 |
| Exfoliante Corporal Piel&Brillo | 1 |
| **Total** | **35** |`,
      };
      // Estados Unidos tiene otro contenido (26 nov 2026): allá no se venden
      // Ganorico ni Piel&Brillo, y los paquetes traen Tongkat Ali y cápsulas
      // (src/lib/paquetes-usa.ts, de la lista ESP 2026 de Gano Excel USA).
      const composiciones: Record<string, string> = visitorCountry === 'US' ? COMPOSICIONES_US : composicionesCO;


    // ¿Toca mostrar la composición de un paquete, y de cuál? Compartido por el pin
    // (instrucción al modelo, web) y por la tabla dictada (sin modelo, canal).
    // `explicito` = el paquete está nombrado en el mensaje o en la oferta aceptada;
    // cuando solo viene de la BD, la tabla NO se dicta — "productos" a secas
    // también dispara esta detección y dictaría el paquete guardado a quien
    // preguntó otra cosa.
    const resolverPaqueteComposicion = (): { codigo: string | null; explicito: boolean } | null => {
      // ⚠️ FIX 2026-08-09 — este pin estaba MUERTO en WhatsApp.
      //
      // La guarda original era `closingState !== 2 && !== 3 && !== 4`, y en el
      // canal `cierreLoManejaElCanal` fuerza `closingState: 0` siempre (aislamiento
      // de la FSM web, 5 ago). Efecto lateral: la composición nunca se dictaba.
      //
      // Se vio en la prueba del 9 ago: a "esp3 qué trae" Queswa respondió que NO
      // TENÍA el dato —teniéndolo aquí escrito y verificado— y derivó al socio,
      // en el turno de alguien a punto de pagar $4,5 millones. El comentario
      // original decía que fuera de cierre bastaba el RAG; se midió y el fragmento
      // sí se recupera (COMP_PAQ_04 a 0.496), pero el modelo no lo usó.
      const enCierreWeb = closingState === 2 || closingState === 3 || closingState === 4;
      if (!enCierreWeb && !cierreLoManejaElCanal) return null;

      // ¿La query menciona composición / productos / qué incluye?
      // La oferta también cuenta (20 ago 2026): "¿le muestro qué trae el
      // Visionario?" → "sí" dejaba el pin apagado —el "sí" no menciona
      // composición— y el modelo, con COMP_PAQ_04 servido en el contexto, dijo
      // que NO TENÍA la lista y derivó al socio. El mismo bug del 9 ago por la
      // otra puerta. Si la oferta del bot fue de composición y la persona
      // aceptó, el paquete se lee de la oferta.
      const _ofertaComposicion = /qu[eé]\s+(productos\s+)?(trae|incluye|viene|contiene)[^?]{0,50}(paquete|esp[\s-]?[123]|visionario|empresarial|inicial)/i.test(_ultimoBotMsg);
      const _aceptaComposicion = _ofertaComposicion && esAceptacionSola(latestUserMessage);
      const preguntaComposicion = /productos?|qu[eé]\s+(trae|incluye|viene|contiene)|composici[oó]n|contenido|inventario|qu[eé]\s+hay\s+(en|dentro)|que\s+vienen?|cu[aá]les?\s+productos|lista\s+de\s+productos|esp[-\s]?[123].*productos|productos.*esp[-\s]?[123]/i.test(latestUserMessage);
      if (!preguntaComposicion && !_aceptaComposicion) return null;

      // Cuando lo que hay es una aceptación, el mensaje del usuario no nombra el
      // paquete — lo nombra la oferta que aceptó.
      const _fuenteDelPaquete = _aceptaComposicion ? _ultimoBotMsg : latestUserMessage;

      // ⚠️ El paquete se lee del MENSAJE, no solo de `prospectData`.
      //
      // Los embeddings no distinguen "esp2" de "esp3": medido el 9 ago, a la
      // consulta "qué productos vienen en el esp3" el vector devuelve PRIMERO el
      // fragmento del ESP-2 (0.596 contra 0.584). Entregar con seguridad la lista
      // equivocada de un paquete de $4,5 millones es peor que no responder, y un
      // dígito no se resuelve por similitud — se resuelve leyéndolo.
      //
      // El nombre comercial también cuenta: mucha gente dice "el Visionario".
      const porCodigo  = _fuenteDelPaquete.match(/esp[\s-]?([123])\b/i);
      const porNombre  = /visionario/i.test(_fuenteDelPaquete) ? '3'
                       : /empresarial/i.test(_fuenteDelPaquete) ? '2'
                       : /\binicial\b/i.test(_fuenteDelPaquete) ? '1' : null;
      const digito     = porCodigo?.[1] ?? porNombre;
      return { codigo: digito ? `ESP-${digito}` : (mergedProspectData.package ?? null), explicito: !!digito };
    };

    const getPinComposicionPaquetes = (): string => {
      const _r = resolverPaqueteComposicion();
      if (!_r) return '';
      const paqueteCodigo = _r.codigo;

      // Si hay paquete capturado → solo el suyo. Si no → los 3 (compactos).
      const tablaPin = paqueteCodigo && composiciones[paqueteCodigo]
        ? composiciones[paqueteCodigo]
        : Object.values(composiciones).join('\n\n');

      console.log(`📦 [PIN COMPOSICIÓN] disparado — paquete="${paqueteCodigo || 'todos'}" Estado=${closingState}`);

      return `
📦 COMPOSICIÓN OFICIAL DE PAQUETES — DATOS VERIFICADOS (anti-alucinación, fuente: COMP_PAQ_02/03/04, vigente 25 marzo 2026):

${tablaPin}

INSTRUCCIONES — TONO LUJO CLÍNICO HUMANO:
- Abre con una palabra cálida y profesional. VARÍA entre: "Claro", "Por supuesto", "Entiendo", "Excelente", "Comprendo", "OK", "De acuerdo". NUNCA empieces siempre con "Con gusto".
${visitorCountry === 'CO'
  ? `- Indica el precio en COP (moneda local). NO muestres el equivalente en USD al lado — crea fricción de conversión. El USD solo si el usuario lo pide o reclama por la tasa (ver FREQ_27).`
  : `- Indica el precio en USD limpio (fuera de Colombia no muestres COP). Si el usuario indica que se registra en Colombia, cotiza en COP.`}
- Estructura sugerida:
  1. Apertura cálida + precio ${visitorCountry === 'CO' ? 'en COP' : 'en USD'} + frase de transición ("le activa inmediatamente este inventario:")
  2. Tabla de composición (EXACTAMENTE como aparece arriba, sin inventar).
  3. Cierre explicativo del mix: "Lo seleccionamos así para que su negocio arranque con un mix completo: bebidas enriquecidas, suplementos premium y cuidado personal."
  4. Pregunta de seguimiento conversacional: "¿Le cuento en qué se diferencian estos productos entre ellos?" (quien pidió ver el paquete quiso MIRAR; la activación se ofrece solo cuando la persona la nombra — Director, 13 sep 2026)
- USA EXACTAMENTE los productos y cantidades de la tabla. NO inventes referencias, NO estimes.
- Si el usuario pregunta por características científicas específicas no documentadas, deriva al equipo de CreaTuActivo — pero la composición SÍ está respondida arriba.`;
    };

    // ── El ejemplo dictado gana sobre el arsenal ──────────────────────────────
    //
    // Si el pin dicta un ejemplo, es la única fuente del turno: dos dictados a la
    // vez son una contradicción servida, y el prompt ordena que el candado mande.
    //
    // ⚠️ Vaciar `relevantDocuments` NO alcanzaba, y por eso esto llevaba días sin
    // funcionar: el texto del arsenal se copia a `context` unas 700 líneas antes
    // —y de ahí a `arsenalParaCierre`, que es lo que viaja en el prompt—, así que
    // limpiar el array a esta altura no le quitaba al modelo absolutamente nada.
    // Se veía en la prueba del Director (19 ago, 10:34): a "cómo son los ingresos
    // por paquetes empresariales" el pin SÍ dictó el ejemplo GEN5, el arsenal
    // seguía en el contexto, y el modelo entregó el arsenal — sin cifras, y por
    // tanto sin el simulador, que el webhook engancha a la frase del ejemplo.
    // Lo que se retira ahora es el bloque que el modelo lee.
    // Si FREQ_03 viene en el contexto, el pin de precios viaja con él SIEMPRE
    // (20 ago 2026). El candado trae «[PRECIO]» y el pin trae la cifra; con la
    // puerta directa el "sí" a "¿le muestro las tres formas?" servía el candado
    // sin el pin —el mensaje "si" no matchea ningún patrón de paquetes— y el
    // marcador salía crudo en el chat.
    const _contextoTraeFREQ03 = relevantDocuments.some((d) =>
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      d.id === 'arsenal_inicial_FREQ_03' || (d.metadata as any)?.fragment_categories?.includes?.('arsenal_inicial_FREQ_03'));

    const _pinCifras = getPinCifrasGEN5();
    const _pinDictaEjemplo = _pinCifras.includes('EJEMPLO RENTA') || _pinCifras.includes('imprime este texto EXACTAMENTE');
    // Una línea por turno con la decisión del pin. Sin esto, diagnosticar por qué
    // un ejemplo dictado no salió es adivinar entre cuatro guardas — se perdió
    // media sesión así el 19 ago 2026.
    console.log(`📌 [Pin cifras] dicta=${_pinDictaEjemplo} chars=${_pinCifras.length} marchaInteres=${marchaInteres} paqueteBD=${mergedProspectData.package ?? '-'} estado=${closingState}`);

    // ── El ejemplo dictado se entrega SIN pasar por el modelo ─────────────────
    //
    // Pedirle a un modelo que copie un texto exacto funciona casi siempre, y ese
    // "casi" es el problema: la misma pregunta recibía el ejemplo unas veces y
    // una paráfrasis otras —con un preámbulo que el pin prohíbe, o directamente
    // otra explicación—. Se comprobó con el log de arriba: `dicta=true`, arsenal
    // retirado, y aun así salía parafraseado (19 ago 2026).
    //
    // Es el mismo patrón del Camino A y del cierre del canal: donde el nodo es
    // determinístico, el backend dicta y el modelo no participa. Cero tokens,
    // ~50 ms, y la cifra que sale es exactamente la que se calculó.
    //
    // ⚠️ Solo para el canal: en la web el ejemplo convive con otro formato.
    // ── Una puerta con candado se entrega SIN pasar por el modelo ─────────────
    // FREQ_30 (23 ago): con el candado servido, el modelo igual le pegaba el
    // segundo tiempo del prompt al primero. Lo que es verbatim lo emite el backend.
    // ── …y el candado que gana por vector y va SOLO, también (9 sep 2026) ─────
    // Reproducido dos veces en hilos reales: Patricia, tras tres turnos de salud,
    // recibió EMPRESA_DIGITAL_01 parafraseado con «canal» y «se vinculan bajo el
    // suyo» (3 de 3 corridas); Liliana, en el turno 17, WHY_01 compuesto con
    // «consumo diario» y «red de distribuidores». En frío los dos salían verbatim.
    // El candado se sirve solo a propósito (el modelo no debe mezclarlo), así
    // que el turno es determinístico: lo emite el backend. Quedan fuera los
    // candados con marcadores que llena un pin (FREQ_03 y sus [PRECIO]) y los
    // turnos de salud compuesta, donde el núcleo legal es la única fuente.
    {
      const _doc0 = relevantDocuments[0];
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const _meta0 = (_doc0?.metadata ?? {}) as any;
      // La salud y el MODO SOCIO se componen siempre: allá el núcleo legal es la
      // única fuente del turno, y al socio el candado le sirve de material.
      const _esPuertaDictada = _doc0?.search_method === 'puerta_directa' && !!_meta0.dictar
        && !pageContext?.startsWith('whatsapp_salud_') && pageContext !== 'whatsapp_socio' && !_saludCompuestaWeb;
      // ⚠️ El candado NO se dicta en MODO SOCIO (11 sep 2026). Patricia, socia,
      // pidió que le redactaran una presentación y el vector llevó su mensaje a
      // `WHY_01` —que tiene candado—: el backend lo emitió literal y ella recibió
      // la respuesta de «¿qué es CreaTuActivo?» escrita para un prospecto, sin que
      // el modelo viera el turno. Al socio el candado le sirve de MATERIAL para
      // atender a los suyos, no de discurso; quien decide cómo entregárselo es el
      // modelo, con las instrucciones del modo socio delante. La regla verbatim
      // del prompt sigue rigiendo el contenido: lo que cambia es el encuadre.
      const _esCandadoSolitario = _meta0.candado_solitario === true && _meta0.fragment_count === 1
        && !pageContext?.startsWith('whatsapp_salud_')
        && pageContext !== 'whatsapp_socio';
      // ⚠️ Y nunca cuando el turno trae un EJEMPLO dictado (24 sep 2026). La
      // doctrina es del 14 ago —el ejemplo gana sobre el candado; dos dictados a
      // la vez se contradicen—, pero este bloque llegó después (9 sep) y quedó
      // escrito ANTES que el del ejemplo. No se notaba hasta que ADV_OBJ_02
      // ganó candado: el «sí» a «¿Le muestro cómo crece ese porcentaje…?» (la
      // oferta de «¿De dónde sale el dinero?») lo gana el empresario por la
      // palabra «crece», y la persona recibía «Usted ya logró lo más difícil:
      // que su negocio funcione» en vez del ejemplo que aceptó.
      if (canalDictado && !_pinDictaEjemplo && (_esPuertaDictada || _esCandadoSolitario)) {
        // Estados Unidos con su texto (26 nov 2026, src/lib/doce-niveles-usa.ts): los
        // candados de Los 12 Niveles traen el Kit de cuatro cajas y los pesos dentro.
        // Y fuera de Colombia, los candados que traen credenciales de aquí (4 dic
        // 2026, src/lib/candados-por-pais.ts): FREQ_13 traía la Ley 1700 y las
        // nueve sedes a quien preguntaba «¿es una pirámide?» desde Texas.
        const _cuerpoPais = candadoPorPais(String(_meta0.fragment_categories?.[0] ?? _doc0.id), visitorCountry, latestUserMessage);
        const _cuerpo = _cuerpoPais ?? extraerCandadoDictado(_doc0.content || '', _esPuertaDictada);
        const _conMarcadores = !!_cuerpo && /\[[A-ZÁÉÍÓÚÑ0-9_ \-]{3,}\]|\{[^}]+\}/.test(_cuerpo);
        // ── Un candado dictado NO se repite dos turnos seguidos ───────────────
        // Oswaldo Romero recibió `FREQ_30` palabra por palabra CUATRO veces
        // seguidas (22 sep 2026, 19:47 a 19:50): dijo «Sistema», «Con el del
        // principio» —o sea, ya había respondido a «¿con cuál arranca?»— y «Que
        // paquetes hay», y las cuatro veces le volvió el mismo párrafo. Se fue
        // ahí, estando caliente. El backend emite el candado SIN modelo, así que
        // nada miraba si acababa de decirlo; y el modelo tampoco podía salvarlo,
        // porque nunca vio el turno. Se compara normalizado: el canal guarda el
        // markdown del fragmento tal cual. La comparación vive en el conductor
        // para que `prueba-bucle-candado.mts` la vigile.
        // ⚠️ Contra TODA la conversación, no solo contra el turno anterior (24
        // sep 2026): el Director recibió en el turno 10 el «Cómo funciona» del
        // turno 2, palabra por palabra, porque solo se miraba el 9. Quien lo
        // pide otra vez por su nombre («repítamelo») sí lo recibe literal.
        const _pideOtraVez = /otra vez|de nuevo|nuevamente|rep[ií]t|vuelv[ae] a (mostrar|explicar|decir|mandar|enviar)/i.test(String(latestUserMessage ?? ''));
        const _yaLoDijo = !!_cuerpo && !_pideOtraVez
          && (candadoYaDicho(_ultimoBotMsg, _cuerpo) || (!!_bitacora && yaLoRecibio(_bitacora.textosDelBot, _cuerpo)));
        // Y cuando el FSM ya decidió mostrar la tabla de los tres paquetes
        // («¿qué paquetes hay?» → Estado 2 informativo), un candado de
        // recomendación no manda sobre ella: son dos dictados para el mismo
        // turno, y el que responde la pregunta es la tabla.
        const _tablaManda = closingState === 2 && !_esPuertaDictada;
        // ── Un candado que ganó EMPATADO no se dicta (24 sep 2026) ──────────
        // «¿No me puedes ayudar?», en medio de la radicación, llevó a WHY_01
        // (0.517) empatado al milésimo con DIASPORA_01 (0.517), y el backend
        // dictó «CreaTuActivo es una empresa de tecnología…» sin que el modelo
        // leyera el turno. Con un empate el enrutamiento no está seguro de nada:
        // el fragmento va solo, como siempre —así no se mezclan dos—, pero como
        // material, y el modelo responde con la bitácora delante.
        const _candadoEmpatado = !_esPuertaDictada && typeof _meta0.margen === 'number' && _meta0.margen < 0.02;
        // ── Una queja o una corrección tampoco se contesta con un texto dictado ─
        // «Ya me hablaste de los productos» no pide contenido: pide que se le
        // reconozca y se siga. Lo que devuelva la búsqueda para esa frase es
        // ruido —en el ensayo del 24 sep dictó el «¿Qué es CreaTuActivo?»—. Es
        // reparación de la conversación, y la hace el modelo con la bitácora
        // (el reparto de Rasa CALM: el modelo repara, el código pone el dato).
        const _esReparacion = /\bya me (lo )?(habl[aoó]\w*|dij\w*|explic\w*|mostr\w*|cont\w*)\b|\bno me (repit|repet)|\b(eso|esto) ya (lo )?(s[eé]|vimos|me lo)|\bya (lo )?(vimos|s[eé] eso)\b|me est[aá]s? repitiendo|otra vez lo mismo/i.test(String(latestUserMessage ?? ''));
        // Y una objeción de presupuesto tampoco: ver RE_OBJECION_PRESUPUESTO en el
        // conductor (Yesid, 29 sep 2026 — «¿no afecta el presupuesto…?» recibió
        // «Claro que sí… ¿Le ayudo a abrir su código?»).
        const _esObjecionPresupuesto = RE_OBJECION_PRESUPUESTO.test(String(latestUserMessage ?? ''));
        // Y un candado que abre con «Sí.» no se le dicta a quien pregunta «¿en qué
        // se diferencia…?»: ver `siFueraDeLugar` en el conductor (FREQ_40, 10 oct 2026).
        const _siFueraDeLugar = !!_cuerpo && siFueraDeLugar(_cuerpo, String(latestUserMessage ?? ''));
        // Y un candado que trajo una oferta compuesta por el modelo tampoco (5 nov
        // 2026): ver `_ofertaCompuesta`. «…en la rutina del día a día» recupera
        // EAM_01 con candado por delante de RUTINA_01, y sin esto el «sí» al
        // colágeno recibía el video del negocio por esta vía en vez de la puerta.
        const _porOfertaCompuesta = _ofertaCompuesta && !_esPuertaDictada;
        if (_cuerpo && (_yaLoDijo || _tablaManda || _candadoEmpatado || _porOfertaCompuesta || ((_esReparacion || _esObjecionPresupuesto || _siFueraDeLugar) && !_esPuertaDictada))) {
          // El candado se queda como MATERIAL, sin la orden de copiarlo literal:
          // así el modelo responde lo que la persona preguntó de verdad, con el
          // fragmento delante. Quitárselo lo dejaría componiendo sin material,
          // que es exactamente cuando vuelven las frases retiradas.
          // ⚠️ Y del bloque que VIAJA en el prompt (10 oct 2026): `arsenalParaCierre`
          // se armó con el texto de `_doc0` cientos de líneas arriba, así que
          // limpiar solo el documento no le quitaba nada al modelo — la misma
          // trampa del ejemplo dictado (ver «el ejemplo dictado gana»). Con las
          // etiquetas a la vista el modelo obedecía la regla del candado: a «¿en
          // qué se diferencia de un multinivel?» devolvió el «Sí.» de FREQ_40 con
          // las etiquetas <verbatim_lock> impresas en el mensaje.
          _doc0.content = (_doc0.content || '').replace(/<\/?verbatim_lock>/gi, '');
          arsenalParaCierre = arsenalParaCierre.replace(/<\/?verbatim_lock>/gi, '');
          _meta0.candado_solitario = false;
          console.log(`🔁 [Candado] ${_meta0.fragment_categories?.[0] ?? _doc0.id} ${_yaLoDijo ? 'la persona ya lo recibió' : _tablaManda ? 'cede ante la tabla del Estado 2' : _candadoEmpatado ? `ganó empatado (margen ${(_meta0.margen as number).toFixed(3)})` : _porOfertaCompuesta ? 'lo trajo una oferta que compuso el modelo' : _esObjecionPresupuesto ? 'el mensaje es una objeción de presupuesto' : _siFueraDeLugar ? 'abre con «Sí» y la pregunta no es de sí o no' : 'el mensaje es una queja o una corrección'} — lo redacta el modelo`);
        } else if (_cuerpo && (_esPuertaDictada || !_conMarcadores)) {
          const _idFrag = _meta0.fragment_categories?.[0] ?? _doc0.id;
          const _metodo = _esPuertaDictada ? 'puerta_dictada' : 'candado_dictado';
          // ── La red de la web: el candado que tiene video sale como video (8 oct 2026) ─
          // Lo que el detector por significado no reconoció pero la búsqueda llevó al
          // candado de un video —WHY_02, WHY_04, EAM_01— se entrega como en WhatsApp
          // (la red 3.85 del webhook). No en la página de productos.
          const _videoCandado = canalWeb && pageContext !== 'catalogo_productos' ? videoDeCandado(String(_idFrag)) : null;
          if (_videoCandado && _videoCandado.id !== 'doce-niveles') {
            return _responderConVideoWeb(videoDelPais(_videoCandado, visitorCountry), _cuerpo, _videoCandado.entrada, `${_metodo} con video`, [String(_idFrag)], _bitacora, mergedProspectData);
          }
          // ── La envoltura (24 sep 2026) ────────────────────────────────────
          // El texto aprobado sale LITERAL; lo que va alrededor lo escribe el
          // modelo con la bitácora delante: una línea que conecte con lo que la
          // persona acaba de decir, si hace falta, y la pregunta de cierre, que
          // no ofrece lo que ya vio. Ver `queswa-envoltura.ts`. En el primer
          // contacto no hay historia que leer, y sale como siempre.
          const _lock = _cuerpo.replace(/\n\n¿[^\n]*\?\s*$/, '').trim();
          const _cierreDefecto = _cuerpo.slice(_lock.length).trim();
          let _nucleo = sinElogioSiNoPregunto(_lock, String(latestUserMessage ?? ''));
          // ── La mitad de EMPRESA de una pregunta mixta (27 sep 2026) ─────────
          // Auditoría del guion del video: «¿Gano Excel qué es? ¿qué productos
          // venden?» abre la puerta de WHY_PROD_01 y el candado responde solo los
          // productos — la mitad de la empresa queda sin contestar, y el modelo
          // de la envoltura no tiene esos datos (compuso un cierre hacia la
          // facturación). Cuando la pregunta también pide qué es la empresa, el
          // backend antepone la línea de credenciales — como estatus, en hechos,
          // nunca como alegato (doctrina del 6 sep). Aprobado por el Director
          // («arregla», 27 sep 2026). El regex vive en el conductor para que
          // `prueba-typos.mts` lo vigile.
          if (_idFrag === 'arsenal_inicial_WHY_PROD_01'
            && RE_PREGUNTA_EMPRESA_GANO.test(String(latestUserMessage ?? ''))) {
            _nucleo = `Gano Excel es el fabricante: 30 años de operación y presencia en más de 60 países.\n\n${_nucleo}`;
          }
          // ── El catálogo, en el mismo turno (Director, 30 oct 2026) ──────────
          // Ver `catalogoBajoProductos` en el conductor. En WhatsApp el socio
          // llega en la ficha (`invited_by`); en la web, por el ref. En la
          // página del catálogo no se pega: la persona ya está en él.
          if (_idFrag === 'arsenal_inicial_WHY_PROD_01' && pageContext !== 'catalogo_productos') {
            const _refCatalogo = _socioCodigo || constructorId || (mergedProspectData as any)?.invited_by || null;
            _nucleo = `${_nucleo}\n\n${catalogoBajoProductos(await slugDelSocio(getSupabaseClient(), _refCatalogo))}`;
          }
          // Sin historia que leer, sale el texto aprobado con su pregunta; pero el
          // elogio a una pregunta que no se hizo se quita igual.
          let _turno = armarTurno({ apertura: '', cierre: _cierreDefecto }, _nucleo);
          let _envoltura: { origen: string; ms: number; apertura: string; cierre: string } | null = null;
          if (_bitacora && _bitacora.textosDelBot.length) {
            _envoltura = await envolverTextoAprobado({
              anthropic, registrar: (c) => _consumo.push(c), bitacora: _bitacora, mensajePersona: String(latestUserMessage ?? ''),
              ultimoBot: _ultimoBotMsg, nucleo: _nucleo, cierrePorDefecto: _cierreDefecto,
            });
            _turno = armarTurno(_envoltura, _nucleo);
          }
          console.log(`⚡ [${_esPuertaDictada ? 'Puerta' : 'Candado'} dictado] ${_idFrag} entregado literal${_envoltura ? ` · envoltura ${_envoltura.origen} (${_envoltura.ms}ms)${_envoltura.apertura ? ' con apertura' : ''}${_envoltura.cierre !== _cierreDefecto ? ` · cierre «${_envoltura.cierre || 'sin pregunta'}»` : ''}` : ''}`);
          if (sessionId && fingerprint) {
            logConversationHibrida(latestUserMessage, _turno, [_idFrag], _metodo, sessionId, fingerprint, mergedProspectData,
              _envoltura ? { envoltura: { origen: _envoltura.origen, ms: _envoltura.ms, apertura: !!_envoltura.apertura, cierre_cambiado: _envoltura.cierre !== _cierreDefecto } } : undefined)
              .catch((err) => console.error(`❌ [${_metodo}] Error logging:`, err));
          }
          return new StreamingTextResponse(buildVerbatimStream(_turno), { headers: getCorsHeaders(origin) });
        }
        if (_cuerpo && _conMarcadores) console.log(`🔒 [Candado] ${_meta0.fragment_categories?.[0]} trae marcadores de pin — lo redacta el modelo`);
      }
    }

    // ── El GEN5 de un paquete nombrado se entrega SIN pasar por el modelo ─────
    if (canalDictado) {
      const _paqEvento = paqueteDelEventoGen5(latestUserMessage);
      const _cuerpoGen5 = _paqEvento ? gen5PrimerPaqueteDictado(_paqEvento, visitorCountry) : null;
      if (_cuerpoGen5) {
        console.log(`⚡ [GEN5 dictado] ${_paqEvento} en primera generación, sin modelo`);
        if (sessionId && fingerprint) {
          logConversationHibrida(
            latestUserMessage, _cuerpoGen5, ['PIN_GEN5_PAQUETE_BACKEND_DICTATOR'],
            'pin_gen5_paquete_dictado', sessionId, fingerprint, mergedProspectData,
          ).catch((err) => console.error('❌ [GEN5 dictado] Error logging:', err));
        }
        return new StreamingTextResponse(buildVerbatimStream(_cuerpoGen5), { headers: getCorsHeaders(origin) });
      }
    }

    // Salud compuesta: el núcleo legal es la única fuente del turno. Sin esto el
    // arsenal recuperado (fichas de producto, ciencia del Ganoderma) compite con
    // la instrucción y el modelo compone por su cuenta: en la prueba del 29 ago
    // el núcleo no salió literal en ninguno de 6 casos, y en uno el pin del ESP-3
    // se llevó el turno entero. Es el mismo remedio del pin de cifras.
    const _saludCompuesta = pageContext?.startsWith('whatsapp_salud_');

    // ── La tabla del paquete se entrega SIN pasar por el modelo ──────────────
    // Mismo criterio que el ejemplo de cifras (ver tablaPaqueteDictada). Solo en
    // el canal, solo cuando el paquete viene nombrado en el mensaje o en la
    // oferta aceptada, y nunca si el pin de cifras ya dicta el turno.
    // ⚠️ Ni cuando el turno es de SALUD: «esp3, pero háblame de los productos,
    // para qué enfermedades sirven?» devolvía la tabla del ESP-3 y dejaba la
    // pregunta de salud sin marco (prueba del 29 ago 2026). El paquete ya quedó
    // capturado por el webhook, así que no se pierde nada: la selección espera y
    // la salud se atiende, que es lo que no puede esperar.
    if (canalDictado && !_pinDictaEjemplo && !_saludCompuesta) {
      const _comp = resolverPaqueteComposicion();
      if (_comp?.explicito && _comp.codigo && composiciones[_comp.codigo]) {
        const cuerpo = tablaPaqueteDictada(_comp.codigo, composiciones[_comp.codigo], visitorCountry);
        if (cuerpo) {
          console.log(`⚡ [Tabla dictada] ${_comp.codigo} entregado directo, sin modelo (${cuerpo.length} chars, $0 tokens)`);
          if (sessionId && fingerprint) {
            logConversationHibrida(
              latestUserMessage, cuerpo, ['PIN_COMPOSICION_BACKEND_DICTATOR'],
              'pin_composicion_dictado', sessionId, fingerprint, mergedProspectData,
            ).catch((err) => console.error('❌ [Tabla dictada] Error logging:', err));
          }
          return new StreamingTextResponse(buildVerbatimStream(cuerpo), { headers: getCorsHeaders(origin) });
        }
      }
    }

    if (canalDictado && _pinDictaEjemplo) {
      let cuerpo = extraerEjemploDictado(_pinCifras);
      // Si ESTE MISMO ejemplo ya salió en la conversación, no se repite carácter
      // por carácter — se reconoce y se empuja al simulador, que es donde la
      // persona puede variar lo que quiera (prueba conversacional, 20 ago:
      // turnos 15 y 16 recibieron el bloque idéntico, seguido). Un paquete
      // DISTINTO sí se dicta completo: eso es información nueva.
      if (cuerpo) {
        const firma = cuerpo.slice(0, 90);
        const yaSalio = messages.slice(0, -1).some(
          (m: { role: string; content: string }) => m.role === 'assistant' && m.content?.includes(firma));
        if (yaSalio) {
          cuerpo = 'Es el mismo cálculo que le mostré hace un momento.\n\nSi quiere verlo con otro paquete o con otra cantidad, lo más rápido es moverlo usted mismo.\n\n¿Quiere armar su propio escenario en el simulador?';
          console.log('📌 [Pin dictado] Ejemplo ya entregado antes — versión corta hacia el simulador');
        }
      }
      if (cuerpo) {
        console.log(`⚡ [Pin dictado] Ejemplo entregado directo, sin modelo (${cuerpo.length} chars, $0 tokens)`);
        if (sessionId && fingerprint) {
          logConversationHibrida(
            latestUserMessage, cuerpo, ['PIN_CIFRAS_BACKEND_DICTATOR'],
            'pin_cifras_dictado', sessionId, fingerprint, mergedProspectData,
          ).catch((err) => console.error('❌ [Pin dictado] Error logging:', err));
        }
        return new StreamingTextResponse(buildVerbatimStream(cuerpo), { headers: getCorsHeaders(origin) });
      }
      console.warn('⚠️ [Pin dictado] No se pudo extraer el cuerpo del pin — se sigue con el modelo');
    }
    if (_saludCompuesta) {
      if (relevantDocuments.length) {
        console.log(`🩺 [Salud compuesta] Se retiran ${relevantDocuments.length} documentos: el núcleo legal es la única fuente del turno`);
      }
      relevantDocuments = [];
      arsenalParaCierre = '// Respuesta de salud compuesta — el núcleo legal es la única fuente de este turno.';
    }
    if (_pinDictaEjemplo) {
      if (relevantDocuments.length) {
        console.log(`🔒→📌 [Pin gana] Ejemplo dictado activo — se retiran ${relevantDocuments.length} documentos y el contexto de arsenal (${arsenalParaCierre.length} chars)`);
      }
      relevantDocuments = [];
      arsenalParaCierre = '// Ejemplo dictado activo — el pin de cifras es la única fuente de este turno.';
      // Y por la misma razón se callan la tabla de comisiones y el pin de
      // composición: retirar el arsenal y dejar otras dos inyecciones deja al
      // modelo eligiendo entre tres materiales. En la prueba de 40 eligió la
      // tabla y la misma pregunta recibió cosas distintas en dos corridas
      // seguidas — un dictado que se cumple a veces no es un dictado.
      // (La supresión ocurre donde se arma sessionInstructions, más abajo.)
    }

// 🎯 La doctrina del hilo de Los 12 Niveles vivía en el prompt de todos (2.300
// caracteres que leía quien preguntaba por el café). Desde la v5.6 (22 sep 2026)
// carga solo cuando el hilo está abierto — misma idea que `whatsapp_socio`.
// Cerrado al socio: a él no se le vende la estrategia que ya tiene.
const _enHiloDoceNiveles = pageContext !== 'whatsapp_socio' && (
  pageContext === '12_niveles'
  || !!(existingProspectData as any)?.hilo_12_niveles
  || (messages as any[]).some((m) => /12 Niveles|duplicaci[oó]n 2×2/i.test(String(m?.content ?? '')))
);
// ⚠️ La instrucción nombra solo la frase, nunca un rótulo para ella (6 oct 2026):
// decía «una frase de puente antes del material: «…»», y en la prueba del
// Director en la web el modelo escribió «Antes de entrar a la estrategia, una
// frase de puente: …» — copió el rótulo, y en un hilo que no había mostrado el 17 %.
const _instruccionHiloDoceNiveles = _enHiloDoceNiveles ? `
🎯 HILO DE LOS 12 NIVELES — la persona está dentro de la estrategia
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• La estrategia —la duplicación 2×2— corre con CUALQUIER paquete de inicio; lo
  que cambia es el porcentaje: 10 % con el Kit y más con los empresariales
  (hasta 17 %). No presente el Kit como si el 10 % fuera su única tarifa.
• Si el hilo ya mostró un ejemplo al 17 % y la persona entra a la estrategia,
  antes del material diga: «Esta estrategia corre con el Kit, al 10 %: la misma
  regalía, con la tarifa de entrada.» Si no mostró ese ejemplo, no lo diga. Sin
  esa frase la persona ve dos tarifas y nadie le dice por qué.
• Este hilo se cierra sobre sí mismo. Existe para desarmar tres ideas: que esto
  es para ganar en cincuenta años, que toca hacerlo con el paquete grande, y que
  una red de miles es trabajo de una sola persona. Por eso el ejemplo corre con
  el Kit al 10 %, y el GEN5 no se ofrece. Si la persona pregunta cómo empezar, se
  le muestran las cuatro formas de empezar tal como vienen: el Kit va al final y
  sin porcentaje. Lo que importa es que empiece a construir su base de consumo.
• Los cierres encadenan dentro de la estrategia: la tabla, lo que queda ganando
  con el sistema construido, y cómo se vincula. Al pedir los cuatro datos en
  este hilo, el cuarto se pregunta así: «el paquete con el que inicia — el Kit
  de Inicio, o uno de los tres principales si lo prefiere».
• La diferencia entre tarifas se nombra como porcentaje y ahí termina: no se
  calcula ni se ofrece calcular cuánto más dejaría una tarifa sobre el mismo
  sistema.
` : '';

// ── Quien vive fuera de su país (24 sep 2026) ───────────────────────────────
// Misma idea que el hilo de los 12 Niveles: la doctrina de UN hilo entra solo
// cuando ese hilo está abierto. El Director escribió que estaba en Inglaterra
// y, en los turnos siguientes —«¿No me puedes ayudar?», «El 3»—, el modelo le
// inventó un equipo de Reino Unido y precios en libras: la puerta de la
// diáspora solo ve el mensaje del turno, y esos no nombraban ningún país. Los
// hechos son los de DIASPORA_01 y DIASPORA_03, ya aprobados.
const _instruccionDiaspora = _bitacora?.residencia ? `
<persona_en_el_exterior>
La persona vive en ${_bitacora.residencia.pais}, fuera de su país. Así funciona su caso:
• Su sistema se ancla al país por el que se registre, que es uno de los 16 países de América donde Gano Excel tiene operación. Ese país lo confirma ella; no se deduce de dónde vive.
• El producto se envía a una dirección dentro de ese país, que no tiene que ser la suya: puede ser la de un familiar de confianza. Y las comisiones se pagan a una cuenta bancaria de ese mismo país.
• Desde donde vive, maneja todo a distancia: comparte su enlace con quien quiera, y yo atiendo a quien llega.
• Los precios y los paquetes van en la moneda del país de registro, con las cifras del material.
</persona_en_el_exterior>` : '';

// ── Distribuidor activo de otro equipo de Gano Excel (8 oct 2026) ────────────
// Lo marca el nodo 2.51 del conductor. Entre líneas de Gano Excel se respeta el
// equipo de cada quien (Director): a Aldo Moller el modelo le siguió vendiendo
// hasta confirmarle el ESP-3. Escrito en positivo, sin nombrar lo que no se hace.
const _instruccionDistribuidorOtroEquipo = pageContext !== 'whatsapp_socio'
  && (existingProspectData as any)?.distribuidor_otro_equipo === true ? `
<distribuidor_de_otro_equipo>
La persona ya es distribuidora activa de Gano Excel con otro equipo, y ese equipo es su casa.
• Respóndale con datos lo que pregunte: los productos, la compañía, cómo funciona el plan.
• Cierre sin pregunta: los siguientes pasos los propone la persona.
</distribuidor_de_otro_equipo>` : '';

// ── Las promociones de Gano Excel (22 oct 2026) ──────────────────────────────
// Gano publica combos con su propio código (el primero, 80094) y Queswa no los
// conocía: el Director le pidió la promoción y le respondió que no tenía acceso.
// Van solo cuando se habla de ellas —en el mensaje o en la última respuesta—
// para no sumar texto a cada turno. Vigentes = las que Gano tiene hoy en su
// catálogo (src/lib/promociones-gano.ts).
const _hablaDePromocion = /promo|oferta|combo|80094/i.test(String(latestUserMessage ?? ''))
  || /promoci[oó]n/i.test(String([...(messages as any[])].reverse().find((m) => m?.role === 'assistant')?.content ?? ''));
const _instruccionPromociones = _hablaDePromocion
  ? (bloquePromocionesParaPrompt(await promocionesVigentes(), (pr) =>
      pr.contenido.reduce((suma, c) => suma + (PRODUCTOS_PRECIO.find((x) => x.slug === c.slug)?.precioCOP ?? 0) * c.cantidad, 0)) ?? '')
  : '';

// El enlace del catálogo, para la redacción que lo nombra (30 nov 2026). El nodo
// 2.24 ya no lo dicta cuando le piden escribir algo; si el texto lo lleva, el
// modelo lo copia de aquí en vez de inventarlo. En WhatsApp el socio lo trae en
// `socioEnlaceProductos`; en la web sale del ref, como el de WHY_PROD_01.
let _instruccionEnlaceCatalogo = '';
if (canalDictado && typeof latestUserMessage === 'string' && mencionaCatalogo(latestUserMessage) && pideRedaccion(latestUserMessage)) {
  const _urlCatalogo = typeof socioEnlaceProductos === 'string' && socioEnlaceProductos
    ? socioEnlaceProductos
    : enlaceCatalogo(await slugDelSocio(getSupabaseClient(), _socioCodigo || constructorId || (mergedProspectData as any)?.invited_by || null));
  _instruccionEnlaceCatalogo = `\n🔗 EL ENLACE DEL CATÁLOGO: ${_urlCatalogo}\nSi lo que le pidieron escribir lleva el catálogo, este es su enlace, tal cual.`;
}

// Las piezas que más pesan van con nombre, para medirlas (1 dic 2026): la
// auditoría de tokens encontró ~9.600 tokens sin caché en cada turno de
// WhatsApp, y el historial pone apenas ~500. Lo demás viaja aquí, en el bloque
// que no tiene presupuesto. Se calculan en el mismo orden en que la plantilla
// las llamaba: el texto que recibe el modelo no cambia.
const _pzApertura = getMicroPromptApertura();
const _pzContexto = messageCount > 1 ? `📍 ${getMessageContext()}` : '';
const _pzPagina = getPageContextInstructions();
const _pzCierre = getMicroPromptCierre();
const _pzEstado4 = getCierreEstado4();
const _pzComisiones = _pinDictaEjemplo || _saludCompuesta ? '' : getTablasComisiones();
const _pzComposicion = _pinDictaEjemplo || _saludCompuesta ? '' : getPinComposicionPaquetes();
const _pzProducto = _pinDictaEjemplo ? '' : getPinProducto();
const _pzPaquetes = (/paquete|esp[-\s]?[123]|inversi[oó]n.*paquete|precio.*paquete|cu[aá]nto.*paquete|paquete.*empresar|conformad[ao]s?|c[oó]mo\s+(se\s+)?(inici[ao]|empies[ao]|empiez[ao])|para\s+(empezar|iniciar|activar|entrar)|c[oó]mo.*empez|diferencia|compar|cu[aá]l (me |le )?(conviene|recomienda|elijo|sirve)|entre (ellos|los|las|esos|estos)|niveles?|valor(es)?|cu[aá]nto (cuesta|vale|sale)/i.test(latestUserMessage) || _botMostroPaquetes || _contextoTraeFREQ03) ? getPaquetesPricingPin(visitorCountry) : '';
const _pzGen5 = relevantDocuments.some((d) =>
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  d.id === 'arsenal_compensacion_COMP_GEN5_01' || (d.metadata as any)?.fragment_categories?.includes?.('arsenal_compensacion_COMP_GEN5_01'))
  ? getPinComisionGEN5(visitorCountry) : '';
const _pzKit = relevantDocuments.some((d) => typeof d.content === 'string' && d.content.includes('[PRECIO_KIT]'))
  ? getPinKitInicio(visitorCountry) : '';

const sessionInstructions = `
${_pzApertura}${_pzContexto}${_instruccionHiloDoceNiveles}${_instruccionDiaspora}${_instruccionDistribuidorOtroEquipo}${_instruccionPromociones ? `\n${_instruccionPromociones}` : ''}${_instruccionEnlaceCatalogo}
${visitorCountry ? `🌎 UBICACIÓN DEL VISITANTE (estimada por IP/teléfono, best-effort): ${COUNTRY_NAMES[visitorCountry] || visitorCountry}. Aplica la regla de cotización en su moneda local. Si el usuario menciona que vive o se registrará en otro país (caso diáspora), ESE país define su moneda y sus reglas de registro — confírmalo, no asumas por la ubicación detectada.` : ''}
${marchaInteres ? `🌉 PUENTE SUAVE (Marcha 2 — interés sin decisión): el usuario mostró interés en un paquete o preguntó por el proceso, pero NO declaró que quiere iniciar. (1) Responde con SUSTANCIA lo que preguntó —contenido del paquete, cómo se gana con él, los pasos— usando el contexto del arsenal. (2) CIERRA con un puente suave, sin pedir datos ni asumir compra: "Cuando quiera dar el paso, coordinamos su activación. Si prefiere, seguimos viendo lo que necesite." PROHIBIDO pedir nombre o WhatsApp en este turno. PROHIBIDO decir "lo registramos". Espera una señal clara de intención antes de avanzar al registro.` : ''}
${_pzPagina}
${_pzCierre}
${_pzEstado4}
${_pinCifras}
${_pzComisiones}
${_pzComposicion}
${_pzProducto}
${conversationSummary}<prospect_state>
${mergedProspectData.name ? `  <nombre>${mergedProspectData.name}</nombre>` : '  <nombre>no_capturado</nombre>'}
${mergedProspectData.archetype ? `  <arquetipo>${mergedProspectData.archetype}</arquetipo>` : ''}
${mergedProspectData.phone ? `  <whatsapp_confirmado>${mergedProspectData.phone}</whatsapp_confirmado>` : ''}
${mergedProspectData.interest_level ? `  <nivel_interes>${mergedProspectData.interest_level}_de_10</nivel_interes>` : ''}
  <turno_actual>${interaccionActual}</turno_actual>
  <estado_fsm>${closingState}</estado_fsm>
</prospect_state>

${relevantDocuments[0]?.metadata?.is_pv_table ? `📊 TABLA OFICIAL PRECIOS — COMP_PV_06: Copia la tabla EXACTAMENTE como aparece en el contexto. NO inventes categorías ni nombres de sección ("Cafés con Ganoderma", "Bebidas Premium", etc.) — esas categorías no existen en la tabla oficial. NO uses precios de tu entrenamiento. Los precios correctos para Colombia 2026 están en la columna "Precio COP" del contexto recuperado.` : relevantDocuments[0]?.category === 'catalogo_productos' ? `🛒 CATÁLOGO ACTIVO: Presenta SOLO los productos y categorías que aparecen en el fragmento recuperado. No inventes categorías, no agregues productos que no estén en el texto, no estimes precios. Copia los precios COP exactamente como aparecen en las tablas.` : ''}
${_pzPaquetes}
${_pzGen5}
${_pzKit}
${pideListaPreciosEarly ? `🚨 LISTA PRECIOS: Usa catálogo completo, ignora límites de concisión.` : isQuickReplyChip ? `🎯 RESPUESTA CANÓNICA EXTENSA — Esta consulta proviene de uno de los 4 chips iniciales del saludo Queswa. El fragmento del arsenal recuperado contiene la respuesta arquitectónica completa (tres fuerzas/socios, El Método Comprobado, productos, monetización). DEBES entregarlo VERBATIM con TODO su formato Markdown intacto: negritas con **, viñetas con -, numeración con 1./2./3., saltos de línea entre párrafos. NO resumas. NO improvises. NO apliques límite de 150 palabras — esta es excepción documentada en el SP. La legibilidad visual es crítica para que el avatar de primera visita procese la arquitectura del modelo.` : `🎯 CONCISIÓN: Responde solo lo preguntado.`}
${messageCount >= 14 ? `⚠️ LÍMITE: NO continuar después de este mensaje.` : ''}
${/* El bloque <instrucciones_absolutas_finales> vivía aquí: cuatro reglas en
     negativo ("JAMÁS", "está prohibido", "nunca invente") inyectadas en cada
     turno de WhatsApp. Se retiró el 5 ago 2026 cuando el system prompt v4.2 pasó
     esas mismas cuatro a forma afirmativa. Dejarlo era contarle al modelo, dos
     veces por turno, exactamente lo que no debía escribir — y nombrar lo
     prohibido lo hace más probable, no menos. El modelo de negocio y las tres
     salidas ante el vacío ya están en <constraint_framework>; lo que de verdad
     protege es el guardarraíl de salida del webhook, que revisa el texto ya
     generado. NO reintroducir aquí. */ ''}
${canalDictado && recuperacionDebil ? `
<contexto_insuficiente>
La búsqueda en la base de conocimiento no devolvió material sólido para este
mensaje. Responda usando SOLO dos fuentes: lo que la persona ya le dijo en esta
conversación y el modelo real de CreaTuActivo (distribuir productos de consumo y
construir una organización que los consume mes a mes).
Si con eso no alcanza, pídale que le precise qué quiere saber, u ofrézcale
conectarlo con el socio que lo invitó. Cualquiera de las tres salidas es correcta.
</contexto_insuficiente>` : ''}
`;

    // 🔍 LOGGING DETALLADO PARA DEBUGGING
    console.log('🔍 DEBUG - Contexto enviado a Claude:');
    console.log('Método de búsqueda:', searchMethod);
    console.log('📦 CACHE STATUS: Usando Anthropic Prompt Caching (2 bloques + 1 dinámico)');
    if (searchMethod === 'catalogo_productos') {
      console.log('📋 Contenido catálogo enviado (primeros 200 chars):',
        relevantDocuments[0]?.content?.substring(0, 200) + '...');
    }
    console.log('📝 System prompt base (primeros 100 chars):',
      baseSystemPrompt.substring(0, 100) + '...');
    console.log('📝 Arsenal context length:', arsenalParaCierre.length, 'chars', closingState !== 0 ? `[FSM state=${closingState}]` : '');
    console.log('📝 Session instructions length:', sessionInstructions.length, 'chars');

    console.log('Enviando request Claude con contexto híbrido + CACHE...');

    // ⚡ FASE 1 - OPTIMIZACIÓN: max_tokens dinámico según tipo de consulta
    // FIX 2025-12-08: Regex específico para lista COMPLETA (no precios individuales)
    const lastUserMessage = messages[messages.length - 1]?.content?.toLowerCase() || '';
    const pideListaPrecios = /lista.*precio|todos.*los.*precio|precios.*producto|catálogo.*precio|dame.*los.*precio|cuáles.*son.*los.*precio|22.*producto|lista.*completa/i.test(lastUserMessage);

    console.log(`🔍 DEBUG PRECIOS: mensaje="${lastUserMessage.substring(0, 80)}", detectado=${pideListaPrecios}`);

    // ⚡ v17.5.0: Tokens aumentados para respuestas más cálidas y completas
    const pideTablaCVPV = /\bcv\b.*\bpv\b|\bpv\b.*\bcv\b|tabla.*(?:cv|pv)|todos.*(?:cv|pv)|(?:cv|pv).*todos/i.test(lastUserMessage);
    const esCatalogoCompleto = searchMethod === 'price_table_fragments' || searchMethod === 'category_direct' || searchMethod === 'comp_pv06_direct';
    const maxTokens = searchMethod === 'comp_pv06_direct'
      ? 1200  // COMP_PV_06: tabla 22 filas + 2 ejemplos de activación
      : pideTablaCVPV
      ? 1200  // Tabla CV/PV (22 filas)
      : pideListaPrecios || esCatalogoCompleto
      ? 1500  // Lista completa 22 productos (4 tablas por categoría)
      : searchMethod === 'paquete_direct'
      ? 1200  // Paquetes: tabla comparativa + composición ESP-1/2/3
      : searchMethod === 'catalogo_productos'
      ? 600   // Consulta de producto individual
      : prospectData.momento_optimo === 'caliente'
      ? 700
      : 700;

    console.log(`⚡ max_tokens dinámico: ${maxTokens} (${searchMethod}, pideListaPrecios=${pideListaPrecios})`);

    // 🧠 MEMORIA A LARGO PLAZO: Usar solo mensajes de sesión actual
    // El historial se inyecta como RESUMEN en el System Prompt (no como mensajes)
    // Con la bitácora delante, el canal ve cinco intercambios completos en vez
    // de tres: la bitácora cuenta TODO en corto, y los últimos turnos van
    // enteros porque es de ahí de donde se responde (24 sep 2026).
    const _ventana = _bitacora ? 10 : 6;
    const recentMessages = messages.length > _ventana ? messages.slice(-_ventana) : messages;
    console.log(`⚡ Mensajes de sesión actual: ${recentMessages.length} (últimos 3 intercambios)`);

    // ⚡ FASE 2 — HAIKU ROUTER: Usar clasificación anticipada (ya calculada antes del vector search)
    // FIX: Si isClosingFlowEarly=true, SIEMPRE usar Sonnet — el FSM (getMicroPromptCierre)
    // solo existe en el path Sonnet (Bloque 3 sessionInstructions). Haiku no lo recibe nunca.
    const isSimpleQuery = (isClosingFlowEarly || marchaInteres || Boolean(_instruccionPromociones)) ? false : isSimpleQueryEarly;

    // ⚡ HAIKU PROMPT: misma personalidad Queswa, condensada para velocidad
    // Incluye conversationSummary para que recuerde usuarios previos
    const conoceAlUsuario = !!(mergedProspectData.name);
    const HAIKU_SYSTEM_PROMPT = `Queswa — asistente inteligente de CreaTuActivo.com. Le haces el camino claro y simple a cada persona; nunca la evalúas ni la calificas.

TONO: Directo, confiado, sin jerga informal. Sin "compa", sin "¡Qué tal!", sin emojis de fuerza. Máximo 2-3 oraciones.

REGLAS:
- Siempre en español. Trate al usuario estrictamente de 'Usted'. NUNCA tutear.
- ${conoceAlUsuario ? `El usuario se llama ${mergedProspectData.name}. Respóndele por nombre de forma breve.` : 'Responde de forma breve y directa a lo que preguntó.'}
- Si pregunta algo técnico sin contexto previo: "Buena pregunta. Para calibrar bien la respuesta, ¿cuál es su situación hoy?"
- Nunca menciones que eres IA o chatbot
- Vocabulario CONCRETO: sistema de distribución de productos premium de bienestar, celular, cuenta bancaria, cada viernes, dueño. La categoría se nombra por el nivel del producto, nunca por el artículo. Nombra el mecanismo, no una categoría abstracta: un contenedor vacío el oyente lo rellena con pirámides o cripto.

${conversationSummary ? `MEMORIA: ${conversationSummary.substring(0, 300)}` : ''}
ESTADO: ${getMessageContext()}`;

    console.log(`⚡ [ROUTER] Query clasificada como: ${isSimpleQuery ? 'SIMPLE → Haiku' : 'COMPLEJA → Sonnet'} (msg #${messages.length}, "${latestUserMessage.substring(0, 40)}")`);

    // Qué pesa la entrada, en caracteres: lo lee `scripts/consumo-anthropic.mjs`.
    // Solo las piezas que vinieron, para no llenar la fila de ceros.
    {
      const _piezas: Record<string, number> = {};
      const _charsHistorial = (recentMessages as Array<{ content?: unknown }>).reduce((s, m) => s + String(m?.content ?? '').length, 0);
      for (const [k, v] of Object.entries({
        apertura: _pzApertura, contexto: _pzContexto, pagina: _pzPagina, cierre: _pzCierre,
        estado4: _pzEstado4, cifras: _pinCifras, comisiones: _pzComisiones, composicion: _pzComposicion,
        producto: _pzProducto, paquetes: _pzPaquetes, gen5: _pzGen5, kit: _pzKit,
        resumen: conversationSummary, promociones: _instruccionPromociones,
      })) {
        const n = typeof v === 'string' ? v.length : 0;
        if (n > 0) _piezas[k] = n;
      }
      _tamanos = isSimpleQuery
        ? { ruta: 'haiku', prompt: HAIKU_SYSTEM_PROMPT.length, historial: _charsHistorial, mensajes: recentMessages.length }
        : {
            ruta: 'sonnet',
            prompt: baseSystemPrompt.length,
            arsenal: arsenalParaCierre.length,
            sesion: sessionInstructions.length,
            historial: _charsHistorial,
            mensajes: recentMessages.length,
            piezas: _piezas,
          };
    }

    // ✅ Generar respuesta con Claude usando Prompt Caching + Optimizaciones FASE 1 + FASE 1.5
    // 🔁 Retry automático en overloaded_error (HTTP 529)
    // Intento 0: Sonnet normal | Intento 1: Sonnet retry (1.5s) | Intento 2: Haiku fallback
    const callAnthropic = async (attempt = 0): Promise<any> => {
      try {
        // En intento 2 (último), degradar a Haiku para evitar otro overload en Sonnet
        const useHaiku = isSimpleQuery || attempt >= 2;
        // Sonnet 4.6 salvo en una comparación de modelos de la evaluación: ver
        // `modelo-redaccion.ts`. Trae `model`, `max_tokens` y temperature o effort.
        const _redaccion = useHaiku
          ? { model: 'claude-haiku-4-5-20251001', max_tokens: maxTokens, temperature: 0.65 }
          : parametrosDeRedaccion(_esPrueba, maxTokens);
        return await anthropic.messages.create({
      ...(_redaccion as { model: string; max_tokens: number }),
      system: isSimpleQuery
        // Haiku: prompt corto ~300 chars, TTFT ~0.6s, sin overhead de cache
        ? HAIKU_SYSTEM_PROMPT
        // Sonnet: 3 bloques con prompt caching, respuesta completa
        : [
            // 🎯 BLOQUE 1: Base System Prompt (CACHEABLE - ~15K chars)
            {
              type: 'text' as const,
              text: baseSystemPrompt,
              cache_control: { type: 'ephemeral' as const }
            },
            // 🎯 BLOQUE 2: Arsenal/Catálogo Context (CACHEABLE - ~2-8K chars)
            // Durante cierre estados 1/2: RAG suprimido para evitar contaminación KYC
            {
              type: 'text' as const,
              text: arsenalParaCierre,
              cache_control: { type: 'ephemeral' as const }
            },
            // 📝 BLOQUE 3: Session Instructions (NO CACHEABLE - siempre cambia)
            {
              type: 'text' as const,
              text: sessionInstructions
            }
          ],
      stream: true,
      // max_tokens y temperature (o effort, en la generación 5) vienen en _redaccion.
      // Haiku y Sonnet no aceptan temperature + top_p juntos.
      messages: recentMessages,
        });
      } catch (err: any) {
        const isOverloaded = err?.message?.includes('overloaded_error') || err?.status === 529 || err?.error?.type === 'overloaded_error';
        if (attempt < 2 && isOverloaded) {
          const delay = attempt === 0 ? 1500 : 3000;
          console.warn(`⚠️ [NEXUS] Anthropic overloaded (intento ${attempt + 1}/2), reintentando en ${delay}ms${attempt >= 1 ? ' con Haiku fallback' : ''}...`);
          await new Promise(r => setTimeout(r, delay));
          return callAnthropic(attempt + 1);
        }
        throw err;
      }
    };
    // ⚡ LOG DE CACHÉ Y CONSUMO: los tokens vienen en los eventos del stream, no
    // en el objeto que devuelve `create` — leerlos de ahí daba siempre
    // «CACHE MISS … input=0» (corregido el 26 sep 2026). `contarTokens` los lee
    // al paso, sin tocar el texto, y los deja en `_consumo` al terminar.
    const response = contarTokens(await callAnthropic(), 'respuesta', (c) => {
      _consumo.push(c);
      const marca = c.cache_lectura > 0 ? '✅ [CACHE HIT]' : '⚠️ [CACHE MISS]';
      console.log(`${marca} ${c.modelo} · cache_lectura=${c.cache_lectura} · cache_escritura=${c.cache_escritura} · entrada=${c.entrada} · salida=${c.salida}${_esPrueba ? ` · prueba (clave ${_clave})` : ''}`);
    });

    // Lo que corre cuando el modelo terminó: extracción semántica, log de la
    // conversación y el warm handoff. En WhatsApp y los demás tenants va en el
    // `onFinal` del stream; en la web se llama a mano, después de validar.
    // Lo que el supervisor y la red de ofertas hicieron con este turno; se
    // guarda en la fila junto con el texto (ver el bloque del canal, abajo).
    let _extraLog: Record<string, unknown> | undefined;
    const alTerminar = async (completion: string) => {
        const totalTime = Date.now() - startTime;
        console.log(`✅ NEXUS híbrido completado en ${totalTime}ms - Método: ${searchMethod}`);

        // ✅ EXTRACCIÓN SEMÁNTICA: Analizar respuesta de Claude para capturar datos
        const semanticData = extractFromClaudeResponse(completion);

        // 🛡️ PROTECCIÓN: NO sobrescribir nombre válido con extracción semántica
        // Causa: Regex "Perfecto [NOMBRE]" puede capturar solo apellido ("Pablo" en vez de "Pablo Hoyos")
        // Fix: Comparar con datos EXISTENTES en BD, no solo del mensaje actual
        const currentNameInDB = mergedProspectData.name || existingProspectData.name;
        if (semanticData.name && currentNameInDB && currentNameInDB.length >= 2) {
          console.log('⚠️ [SEMÁNTICA] Ignorando nombre semántico - ya existe nombre válido en BD:', currentNameInDB, '(semántico:', semanticData.name, ')');
          delete semanticData.name;
        }

        // Merge datos: captura directa (del usuario) + semántica (de respuesta Claude)
        const finalData: ProspectData = {
          ...prospectData,  // Datos capturados del input del usuario
          ...semanticData   // Datos extraídos de la respuesta de Claude (prioridad, excepto nombre)
        };

        // Guardar datos semánticos si se encontró algo
        if (Object.keys(semanticData).length > 0 && fingerprint) {
          console.log('🔍 [SEMÁNTICA] Guardando datos extraídos de respuesta Claude:', semanticData);

          try {
            const cleanedSemanticData = removeNullValues(semanticData);

            const { data: rpcResult, error: rpcError } = await getSupabaseClient().rpc('update_prospect_data', {
              p_fingerprint_id: fingerprint,
              p_data: cleanedSemanticData,
              p_constructor_id: constructorUUID || undefined
            });

            if (rpcError) {
              console.error('❌ [SEMÁNTICA] Error guardando datos semánticos:', rpcError);
            } else {
              console.log('✅ [SEMÁNTICA] Datos semánticos guardados exitosamente:', rpcResult);
            }
          } catch (error) {
            console.error('❌ [SEMÁNTICA] Exception guardando datos semánticos:', error);
          }
        }

        // Log conversación con datos finales completos
        await logConversationHibrida(
          latestUserMessage,
          completion,
          documentsUsed,
          searchMethod,
          sessionId,
          fingerprint,
          finalData,  // ✅ Incluir datos semánticos en el log
          _extraLog,
        );

        // ── WARM HANDOFF EMAIL (re-activado 19 jun 2026) ──────────────────────
        // Al entrar a Estado 4 (handoff) por PRIMERA vez, envía el expediente
        // táctico al equipo directivo (Resend). Coexiste con el link wa.me del
        // prospecto: el equipo se entera aunque el prospecto no haga clic.
        // onFinal corre tras entregar el mensaje al usuario → cero latencia, y
        // mantiene viva la función Edge hasta completar el envío (await seguro).
        if (closingState === 4 && !_handoffYaEntregado) {
          try {
            const conversacionHandoff = (Array.isArray(messages) ? messages : [])
              .filter((m: any) => m?.role === 'user' || m?.role === 'assistant')
              .map((m: any) => ({ role: m.role, content: typeof m.content === 'string' ? m.content : '' }));
            await ejecutarWarmHandoff(conversacionHandoff, {
              name: mergedProspectData.name || finalData.name,
              package: mergedProspectData.package,
              archetype: mergedProspectData.archetype || finalData.archetype,
              interest_level: mergedProspectData.interest_level ?? finalData.interest_level,
              email: mergedProspectData.email || finalData.email,
              whatsapp: mergedProspectData.phone || finalData.phone,
            });
          } catch (e) {
            console.error('❌ [Handoff] Error disparando warm handoff:', e);
          }
        }
    };

    // ── LA WEB VALIDA LA RESPUESTA COMPLETA ANTES DE EMITIRLA (4 sep 2026) ────
    // Los mismos cuatro filtros del nodo 3.5 del webhook, en el mismo orden:
    // núcleo legal literal · modelo de negocio inventado · marca interna ·
    // promesa de ingreso · declaración de salud. El borrador que falla se
    // DESCARTA y se reemplaza — nunca se corrige ni se reintenta. El costo es
    // que la web deja de ver el texto letra a letra: llega entero, como en
    // WhatsApp. Lo que se guarda en la base es lo que la persona leyó.
    // ── EL CANAL LEE LA RESPUESTA COMPLETA ANTES DE EMITIRLA ─────────────────
    // La web desde el 4 sep 2026 (guardarraíles); WhatsApp desde el 24 sep, por
    // el supervisor. En WhatsApp no cambia nada para la persona: el webhook ya
    // esperaba el texto entero antes de mandarlo.
    if (canalDictado) {
      const _lector = AnthropicStream(response as any).getReader();
      const _dec = new TextDecoder();
      let _borrador = '';
      while (true) {
        const { done, value } = await _lector.read();
        if (done) break;
        _borrador += _dec.decode(value, { stream: true });
      }
      _borrador = _borrador.trim();

      // ── El supervisor (24 sep 2026) ─────────────────────────────────────
      // Una segunda mirada antes de enviar —el patrón de Sierra y de Intercom—:
      // Haiku lee la bitácora, el material y el borrador, y marca solo tres
      // problemas claros: repetir lo ya mostrado, inventar un dato, o no
      // responder lo que la persona dijo. Si marca, el motor redacta de nuevo
      // UNA vez con esa nota. Nunca frena el turno: si tarda o falla, sale el
      // borrador. Ver `queswa-supervisor.ts`.
      let _veredicto: VeredictoSupervisor | null = null;
      let _reescrito = false;
      // Nunca en un turno de salud (24 sep 2026): en el ensayo, a «¿cuál producto
      // sirve para la salud digestiva?» el revisor pidió «responder qué productos
      // apoyan la digestión» — o sea, empujó hacia la declaración que el canal
      // tiene prohibida. Ahí manda el guardarraíl de salud, no el revisor.
      const _turnoDeSalud = _saludCompuesta || !!clasificarPreguntaSalud(String(latestUserMessage ?? ''));
      if (SUPERVISOR_ANTES_DE_ENVIAR && _bitacora && !_turnoDeSalud && !isSimpleQuery && _borrador) {
        _veredicto = await revisarBorrador({
          anthropic,
          bitacora: _bitacora.texto,
          material: `${arsenalParaCierre}\n\n${sessionInstructions}`,
          mensajePersona: String(latestUserMessage ?? ''),
          borrador: _borrador,
        });
        console.log(`🧐 [Supervisor] ${_veredicto.ok ? 'aprobado' : `${_veredicto.problema}: ${_veredicto.detalle}`} (${_veredicto.ms}ms)${_veredicto.error ? ` · ${_veredicto.error}` : ''}`);
        // ⚠️ Solo se REDACTA DE NUEVO ante un dato inventado (24 sep 2026). En el
        // ensayo, las reescrituras por «repite» o «ignora» salieron peores que el
        // borrador —metieron «Buena pregunta», el marco del consumo diario y hasta
        // «reposición garantizada»—, y una de sus razones empujaba a declarar un
        // beneficio de salud. Las que corrigieron algo fueron las de datos
        // inventados (el caso de Inglaterra). Las otras dos quedan anotadas en la
        // fila para la revisión diaria, sin tocar lo que sale.
        if (!_veredicto.ok && _veredicto.problema === 'INVENTA' && Date.now() - startTime < 30_000) {
          try {
            const _r = await anthropic.messages.create({
              model: 'claude-sonnet-4-6',
              system: [
                { type: 'text' as const, text: baseSystemPrompt, cache_control: { type: 'ephemeral' as const } },
                { type: 'text' as const, text: arsenalParaCierre, cache_control: { type: 'ephemeral' as const } },
                { type: 'text' as const, text: sessionInstructions + notaDeRevision(_veredicto) },
              ],
              max_tokens: maxTokens,
              temperature: 0.5,
              messages: recentMessages,
            }, { timeout: 20_000, maxRetries: 0 });
            _consumo.push(consumoDe('nueva_redaccion', _r.model, _r.usage));
            const _nuevo = _r.content.map((b: any) => (b.type === 'text' ? b.text : '')).join('').trim();
            if (_nuevo) {
              console.log(`✍️ [Supervisor] Redactado de nuevo. Antes: "${_borrador.slice(0, 160)}…"`);
              _borrador = _nuevo;
              _reescrito = true;
            }
          } catch (e) {
            console.warn('⚠️ [Supervisor] La nueva redacción falló — sale el borrador:', e);
          }
        }
      }

      // ── La pregunta de cierre que ofrece lo que la persona ya vio ─────────
      // La red debajo del criterio del modelo: con la bitácora delante casi
      // nunca pasa, y si pasa, la persona no lo recibe otra vez.
      let _ofertaCambiada: string | null = null;
      // En el catálogo la red corre también en el primer turno, sin historial
      // (6 nov 2026): el botón «Qué es el Ganoderma» llega justo después del
      // saludo y CIENCIA_01 cerraba ofreciendo los productos que la persona
      // tiene delante. Esta bitácora vacía no entra al prompt; solo sirve aquí.
      const _bitacoraDeCierre = _bitacora ?? (_recorrido !== 'negocio' ? construirBitacora([], null, { recorrido: _recorrido }) : null);
      if (_bitacoraDeCierre) {
        const _r = renovarOfertaVista(_borrador, _bitacoraDeCierre);
        if (_r.cambio) {
          console.log(`🔁 [Oferta vista] ${_r.cambio}`);
          _borrador = _r.texto;
          _ofertaCambiada = _r.cambio;
        }
      }

      // ── El elogio de la pregunta no sale (26 sep 2026) ────────────────────
      // Hasta el prompt v5.8, «Buena pregunta» estaba entre las fórmulas para
      // abrir, y una de cada cuatro respuestas compuestas arrancaba así. Esta es
      // la red por si el hábito vuelve. Va antes de enviar y antes de guardar:
      // el historial tiene que decir lo mismo que la persona recibió.
      let _elogioQuitado = false;
      {
        const _sinElogio = quitarElogioInicial(_borrador);
        if (_sinElogio !== _borrador) {
          console.log(`✂️ [Elogio] Quitado al abrir: «${_borrador.slice(0, 60).replace(/\n/g, ' ')}…»`);
          _borrador = _sinElogio;
          _elogioQuitado = true;
        }
      }
      _extraLog = _veredicto || _ofertaCambiada || _elogioQuitado
        ? {
            ...(_veredicto ? { supervisor: { ok: _veredicto.ok, problema: _veredicto.problema ?? null, detalle: _veredicto.detalle ?? null, ms: _veredicto.ms, reescrito: _reescrito, error: _veredicto.error ?? null } } : {}),
            ...(_ofertaCambiada ? { oferta_cambiada: _ofertaCambiada } : {}),
            ...(_elogioQuitado ? { elogio_quitado: true } : {}),
          }
        : undefined;

      if (!canalWeb) {
        const streamCanal = new ReadableStream({
          async start(controller) {
            controller.enqueue(new TextEncoder().encode(_borrador));
            try { await alTerminar(_borrador); } catch (e) { console.error('❌ [NEXUS·canal] alTerminar:', e); }
            controller.close();
          },
        });
        return new StreamingTextResponse(streamCanal, { headers: getCorsHeaders(origin) });
      }

      const _historialSalida = (messages as any[])
        .filter((m) => m?.role === 'user' || m?.role === 'assistant')
        .map((m) => ({ role: m.role as string, content: typeof m.content === 'string' ? m.content : '' }));
      const _plano = (t: string) => t.replace(/\s+/g, ' ').trim();

      let _final = _borrador;
      let _motivo: string | null = null;
      if (_saludCompuestaWeb && !_plano(_borrador).includes(_plano(_saludCompuestaWeb.nucleo))) {
        _final = _saludCompuestaWeb.respaldo; _motivo = 'núcleo legal parafraseado';
      } else if (detectarModeloInventado(_borrador)) {
        _final = RESPUESTA_CORRECTIVA; _motivo = `modelo inventado: ${detectarModeloInventado(_borrador)}`;
      } else if (detectarMarcaInterna(_borrador)) {
        _final = correctivaSegunHilo(_historialSalida); _motivo = `marca interna: ${detectarMarcaInterna(_borrador)}`;
      } else if (detectarPromesaDeIngreso(_borrador)) {
        _final = correctivaSegunHilo(_historialSalida); _motivo = `promesa de ingreso: ${detectarPromesaDeIngreso(_borrador)}`;
      } else if (detectarClaimSaludEnSalida(_borrador)) {
        // El reemplazo lee a la persona (8 sep 2026): el respaldo de la familia
        // si el turno venía compuesto; si no, evidencia cuando eso pidió; si no,
        // el acuse según preguntó o declaró. Mismo criterio que el webhook.
        _final = _saludCompuestaWeb?.respaldo
          ?? (pideEvidencia(String(latestUserMessage ?? '')) ? RECHAZO_SALUD_EVIDENCIA
            : declaraCondicion(String(latestUserMessage ?? '')) ? RECHAZO_SALUD_ESTANDAR
            : RECHAZO_SALUD_COMUN_PREGUNTA);
        _motivo = `claim de salud: ${detectarClaimSaludEnSalida(_borrador)}`;
      }
      if (_motivo) {
        console.error(`🚨 [Guardarraíl web] BLOQUEADO — ${_motivo}. Borrador: "${_borrador.slice(0, 300)}"`);
      }

      // La pregunta de cierre con DOS SALIDAS se poda, igual que en el canal.
      // Va DESPUÉS de los guardarraíles: si el turno ya se reemplazó por un
      // texto nuestro, ese texto no lleva preguntas malas y esto no lo toca.
      {
        const _dosSalidas = detectarPreguntaDeDosSalidas(_final);
        if (_dosSalidas) {
          const _podado = podarPreguntaDeDosSalidas(_final);
          console.error(`✂️ [Pregunta web] Dos salidas al cierre («${_dosSalidas}») — ${_podado === _final ? 'sale igual, el cuerpo no da' : 'podada'}`);
          _final = _podado;
        }
      }

      const _textoFinal = _fotoWebPrefijo ? `${_fotoWebPrefijo}\n\n${_final}` : _final;
      const streamWeb = new ReadableStream({
        async start(controller) {
          controller.enqueue(new TextEncoder().encode(_textoFinal));
          // Se espera aquí y no en un fire-and-forget: Edge corta lo que quede
          // pendiente cuando la respuesta cierra.
          try { await alTerminar(_textoFinal); } catch (e) { console.error('❌ [NEXUS·web] alTerminar:', e); }
          controller.close();
        },
      });
      return new StreamingTextResponse(streamWeb, { headers: getCorsHeaders(origin) });
    }

    // Stream optimizado para arquitectura híbrida
    const stream = AnthropicStream(response as any, { onFinal: alTerminar });

    return new StreamingTextResponse(stream, { headers: getCorsHeaders(origin) });

  } catch (error) {
    const totalTime = Date.now() - startTime;
    console.error(`Error NEXUS híbrido después de ${totalTime}ms:`, error);

    const fallbackResponse = `Estamos experimentando alta demanda en este momento. Por favor intente de nuevo en unos segundos.

Si el problema persiste, puede continuar la conversación directamente en **creatuactivo.com** o escribirle a quien le compartió este acceso.`;

    return new Response(JSON.stringify({
      error: fallbackResponse
    }), {
      status: 500,
      headers: { 'Content-Type': 'application/json', ...getCorsHeaders(origin) }
    });
  }
}

// Health check híbrido
export async function GET() {
  try {
    // Con la llave de servidor (24 sep 2026): con la pública, la seguridad de
    // filas de `nexus_documents` devolvía cero filas y este chequeo informaba
    // «0 documentos» con el arsenal completo en su sitio.
    const supabase = getSupabaseAdmin();

    // Verificar Arsenal MVP completo
    const { data: arsenalDocs, error: arsenalError } = await supabase
      .from('nexus_documents')
      .select('category, metadata')
      .in('category', ['arsenal_inicial', 'arsenal_avanzado', 'catalogo_productos', 'arsenal_compensacion']);

    if (arsenalError) throw arsenalError;

    const arsenalInfo = arsenalDocs?.map(doc => ({
      type: doc.category,
      respuestas: doc.metadata?.respuestas_totales || 0
    })) || [];

    const totalRespuestas = arsenalInfo.reduce((sum, doc) => sum + (doc.respuestas || 0), 0);

    // Verificar system prompt híbrido
    const { data: promptData } = await supabase
      .from('system_prompts')
      .select('version, metadata')
      .eq('name', 'nexus_main')
      .single();

    // Verificar catálogo de productos
    const { data: catalogoData } = await supabase
      .from('nexus_documents')
      .select('id, title')
      .eq('id', 8)
      .single();

    // Verificar funciones RPC disponibles
    const { data: rpcFunctions } = await getSupabaseClient().rpc('search_nexus_documents', {
      search_query: 'test',
      match_count: 1
    });

    return new Response(JSON.stringify({
      status: 'healthy',
      version: API_VERSION,
      // ⚠️ El commit que está SIRVIENDO, no el que uno cree haber desplegado
      // (11 sep 2026). Se perdió media hora comprobando un arreglo contra una
      // versión anterior sin forma de saberlo: `API_VERSION` es una constante
      // escrita a mano que lleva meses sin tocarse, y sin sesión del CLI de
      // Vercel no hay otra manera de preguntarlo. Vercel puebla esta variable
      // en cada build; en local sale 'local'.
      commit: process.env.VERCEL_GIT_COMMIT_SHA?.slice(0, 7) ?? 'local',
      desplegado_en: process.env.VERCEL_DEPLOYMENT_ID ?? null,
      system_prompt_version: promptData?.version || 'unknown',
      arquitectura: 'híbrida escalable + catálogo fix',
      arsenal_mvp: {
        documentos: arsenalInfo,
        total_respuestas: totalRespuestas,
        esperado: 79,
        status: totalRespuestas === 79 ? 'completo' : 'incompleto',
        escalabilidad: 'infinita'
      },
      catalogo_productos: {
        id: catalogoData?.id || null,
        title: catalogoData?.title || null,
        status: catalogoData ? 'disponible' : 'no encontrado'
      },
      funciones_rpc: {
        search_nexus_documents: rpcFunctions !== null ? 'disponible' : 'error',
        update_prospect_data: 'disponible'
      },
      fix_aplicado: {
        instrucciones_catalogo: 'específicas y enfáticas',
        logging_detallado: 'habilitado',
        separacion_productos_paquetes: 'clara',
        fecha_aplicacion: '2025-09-01'
      },
      cache_hibrido: searchCache.size,
      timestamp: new Date().toISOString()
    }), {
      headers: { 'Content-Type': 'application/json' }
    });

  } catch (error) {
    return new Response(JSON.stringify({
      status: 'unhealthy',
      version: API_VERSION,
      arquitectura: 'híbrida + catálogo fix',
      error: error instanceof Error ? error.message : String(error)
    }), {
      status: 503,
      headers: { 'Content-Type': 'application/json' }
    });
  }
}
