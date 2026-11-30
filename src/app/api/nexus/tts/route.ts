/**
 * /api/nexus/tts — Text-to-Speech con ElevenLabs + fallback OpenAI
 * Queswa Ecosystem — Voz pública en creatuactivo.com
 *
 * POST { text: string }
 * Devuelve: audio/mpeg
 *
 * Cadena: ElevenLabs (primario) → OpenAI tts-1 (fallback si quota/error)
 */

import { normalizarParaVoz } from '@/lib/tts-normalize';
import { VOZ_QUESWA_ID } from '@/lib/voz-queswa';

export const runtime     = 'edge';
export const maxDuration = 30;

// La voz de Queswa (Mauricio, latino neutro, 30 nov 2026): src/lib/voz-queswa.ts.
const OPENAI_TTS_VOICE    = 'onyx';

// ─── Caché en memoria — evita llamadas duplicadas a ElevenLabs ────────────────
const CACHE_TTL = 60 * 60 * 1000 // 1 hora
const CACHE_MAX = 50              // máx entradas (evita memory leak)

const ttsCache = new Map<string, { buf: ArrayBuffer; ts: number }>()

function djb2(str: string): string {
  let h = 5381
  for (let i = 0; i < str.length; i++) h = (((h << 5) + h) ^ str.charCodeAt(i)) >>> 0
  return h.toString(36)
}

function cacheGet(key: string): ArrayBuffer | null {
  const entry = ttsCache.get(key)
  if (!entry) return null
  if (Date.now() - entry.ts > CACHE_TTL) { ttsCache.delete(key); return null }
  return entry.buf
}

function cacheSet(key: string, buf: ArrayBuffer) {
  if (ttsCache.size >= CACHE_MAX) {
    // Elimina la entrada más antigua
    ttsCache.delete(ttsCache.keys().next().value!)
  }
  ttsCache.set(key, { buf, ts: Date.now() })
}

// Limpia markdown antes de enviar a TTS
function stripMarkdown(text: string): string {
  return text
    .replace(/\*\*(.*?)\*\*/g, '$1')
    .replace(/\*(.*?)\*/g, '$1')
    .replace(/#{1,6}\s/g, '')
    .replace(/`{1,3}[^`]*`{1,3}/g, '')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    // Tablas: fila separadora |---|---| se elimina; filas de datos se leen
    // como oración ("ESP-1, Inicial, 250 dólares.") en vez de pipes crudos
    .replace(/^\s*\|[\s:|-]+\|\s*$/gm, '')
    .replace(/^\s*\|(.+)\|\s*$/gm, (_, row: string) =>
      row.split('|').map(c => c.trim()).filter(Boolean).join(', ') + '.')
    // Separadores horizontales --- del formato Lujo Clínico
    .replace(/^\s*-{3,}\s*$/gm, '')
    .replace(/^\s*[-*+]\s/gm, '')
    .replace(/\n{2,}/g, '. ')
    .replace(/\n/g, ' ')
    .replace(/\.\s*\./g, '. ')  // ".." generado por líneas vacías tras limpiar
    .replace(/ {2,}/g, ' ')
    .trim();
}

// Trunca respetando el límite de oración — cortar a media palabra suena a falla
function truncarEnFrase(text: string, max = 600): string {
  if (text.length <= max) return text;
  const cut = text.substring(0, max);
  const lastEnd = Math.max(cut.lastIndexOf('. '), cut.lastIndexOf('? '), cut.lastIndexOf('! '));
  if (lastEnd > max * 0.4) return cut.substring(0, lastEnd + 1);
  // Sin frontera de oración razonable → cortar en la última palabra completa
  const lastSpace = cut.lastIndexOf(' ');
  return (lastSpace > 0 ? cut.substring(0, lastSpace) : cut) + '.';
}

async function elevenLabsTTS(text: string, apiKey: string): Promise<ArrayBuffer | null> {
  const res = await fetch(
    `https://api.elevenlabs.io/v1/text-to-speech/${VOZ_QUESWA_ID}`,
    {
      method: 'POST',
      headers: {
        'xi-api-key': apiKey,
        'Content-Type': 'application/json',
        Accept: 'audio/mpeg',
      },
      body: JSON.stringify({
        text,
        // Flash v2.5: ~50% más barato y menor latencia que Multilingual v2, español sólido
        model_id: 'eleven_flash_v2_5',
        voice_settings: {
          stability: 0.55,
          similarity_boost: 0.80,
          style: 0.0,
          use_speaker_boost: true,
        },
      }),
    }
  );

  if (!res.ok) {
    const err = await res.text();
    console.warn('[TTS] ElevenLabs fallback activado:', res.status, err.substring(0, 120));
    return null; // señal para usar fallback
  }
  return res.arrayBuffer();
}

async function openAITTS(text: string, apiKey: string): Promise<ArrayBuffer> {
  const res = await fetch('https://api.openai.com/v1/audio/speech', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: 'tts-1',
      voice: OPENAI_TTS_VOICE,
      input: text,
      response_format: 'mp3',
    }),
  });

  if (!res.ok) {
    const err = await res.text();
    throw new Error(`OpenAI TTS ${res.status}: ${err.substring(0, 120)}`);
  }
  return res.arrayBuffer();
}

export async function POST(req: Request) {
  let text: string;
  try {
    const body = await req.json();
    text = String(body.text ?? '').trim();
  } catch {
    return new Response(JSON.stringify({ error: 'Body inválido' }), {
      status: 400, headers: { 'Content-Type': 'application/json' },
    });
  }

  if (!text) {
    return new Response(JSON.stringify({ error: 'Campo text requerido' }), {
      status: 400, headers: { 'Content-Type': 'application/json' },
    });
  }

  // stripMarkdown limpia formato; normalizarParaVoz convierte "$200 USD"/"%" a palabras
  const cleanText = truncarEnFrase(normalizarParaVoz(stripMarkdown(text)));
  const cacheKey  = djb2(cleanText);

  // ── Caché hit — sin llamada a ElevenLabs ──────────────────────────────────
  const cached = cacheGet(cacheKey);
  if (cached) {
    console.log(`[TTS] cache hit (${cacheKey})`);
    return new Response(cached, {
      status: 200,
      headers: { 'Content-Type': 'audio/mpeg', 'Content-Length': String(cached.byteLength), 'Cache-Control': 'no-store' },
    });
  }

  const elevenKey = process.env.ELEVENLABS_API_KEY ?? '';
  const openaiKey = process.env.OPENAI_API_KEY     ?? '';

  try {
    let audioBuffer: ArrayBuffer | null = null;

    // Intento primario: ElevenLabs
    if (elevenKey) {
      audioBuffer = await elevenLabsTTS(cleanText, elevenKey);
    }

    // Fallback: OpenAI TTS
    if (!audioBuffer) {
      if (!openaiKey) {
        return new Response(JSON.stringify({ error: 'Sin proveedor TTS disponible' }), {
          status: 503, headers: { 'Content-Type': 'application/json' },
        });
      }
      audioBuffer = await openAITTS(cleanText, openaiKey);
    }

    cacheSet(cacheKey, audioBuffer);

    return new Response(audioBuffer, {
      status: 200,
      headers: {
        'Content-Type': 'audio/mpeg',
        'Content-Length': String(audioBuffer.byteLength),
        'Cache-Control': 'no-store',
      },
    });

  } catch (err) {
    console.error('[TTS] Exception:', err);
    return new Response(JSON.stringify({ error: 'Error de síntesis' }), {
      status: 500, headers: { 'Content-Type': 'application/json' },
    });
  }
}
