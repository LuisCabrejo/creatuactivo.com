/**
 * Búsqueda Vectorial para NEXUS
 *
 * Usa Voyage AI para generar embeddings de alta calidad.
 * Los embeddings de documentos se almacenan en Supabase (pgvector).
 *
 * Fecha: 25 Nov 2025 (actualizado 2026-12-03)
 * Modelo: voyage-3-lite (512 dimensiones) — el mismo en scripts/lib/parsear-arsenal.mjs
 *         y en el repo del Dashboard; los vectores de modelos distintos no se comparan.
 *         Estado del modelo y plan de migración → docs/handoff/queswa/MIGRACION_VOYAGE.md
 * Columna DB: embedding_512 vector(512) — ver scripts/migration-voyage-vector-512.sql
 *
 * ⛔ Sin «embedding local» (3 dic 2026). Hasta hoy, cuando Voyage no respondía,
 * `vectorSearch()` caía a un vector por hash de palabras con umbral 0,05 y
 * devolvía hasta cinco fragmentos al azar como si fueran pertinentes; la
 * conversación quedaba registrada como `fragment_vector_search` y una caída de
 * Voyage era invisible. Ahora, si Voyage falla, la búsqueda devuelve vacío, el
 * fallo se marca (`voyageCaidoReciente()`) y el motor lo registra como
 * `search_method = voyage_caido`. El vigilante (`vigilar-motor.ts`) sondea la
 * clave cada 15 minutos.
 */

import { normalizarSuave } from '@/lib/texto-normalizar';

// Keywords que indican objeciones (para enriquecer queries cortas)
// 10 oct 2026: «mlm» y «multinivel» salieron de la lista. Preguntar si esto es
// multinivel es preguntar la categoría (FREQ_40, se responde con un «sí»), no una
// objeción de legitimidad: el agregado de abajo la arrastraba a FREQ_13 (legalidad).
const OBJECTION_KEYWORDS = ['piramide', 'pirámide', 'estafa', 'scam', 'fraude', 'ponzi'];

/**
 * Enriquece queries cortas con contexto adicional para mejor matching
 */
function enrichQuery(query: string): string {
  const normalized = normalizarSuave(query);

  // Si la query menciona objeciones comunes, añadir contexto
  const hasObjection = OBJECTION_KEYWORDS.some(kw => normalized.includes(kw));
  if (hasObjection && query.length < 50) {
    return `${query} - objeción sobre legitimidad del negocio`;
  }

  return query;
}

// ============================================================================
// ESTADO DE VOYAGE EN ESTE PROCESO
//
// `generateVoyageEmbedding` marca aquí cada fallo y cada acierto. El motor lo
// consulta al cerrar el turno para registrar `voyage_caido` cuando la
// conversación salió sin fragmentos por culpa de Voyage y no porque la consulta
// no alcanzara el umbral. La ventana corta evita que un fallo aislado marque
// turnos posteriores; durante una caída real cada llamada lo vuelve a marcar.
// ============================================================================
const estadoVoyage = { caidoEn: 0, detalle: '' };

export function marcarVoyageCaido(detalle: string): void {
  estadoVoyage.caidoEn = Date.now();
  estadoVoyage.detalle = detalle.slice(0, 200);
}

/** ¿La última llamada a Voyage de este proceso falló hace menos de `ventanaMs`? */
export function voyageCaidoReciente(ventanaMs = 20_000): boolean {
  return estadoVoyage.caidoEn > 0 && Date.now() - estadoVoyage.caidoEn < ventanaMs;
}

export function detalleVoyageCaido(): string {
  return estadoVoyage.detalle;
}

/**
 * Genera embedding para una query usando Voyage AI
 * Requiere VOYAGE_API_KEY en variables de entorno
 *
 * Lanza si Voyage no responde o rechaza la petición; quien llama decide qué
 * hacer sin vector (en el motor: seguir sin fragmentos, nunca inventarlos).
 */
export async function generateVoyageEmbedding(
  text: string,
  apiKey: string,
  inputType: 'query' | 'document' = 'query'
): Promise<number[]> {
  // Enriquecer queries cortas para mejor contexto semántico
  const enrichedText = inputType === 'query' ? enrichQuery(text) : text;

  let response: Response;
  try {
    response = await fetch('https://api.voyageai.com/v1/embeddings', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: 'voyage-3-lite',
        input: enrichedText.substring(0, 8000),
        input_type: inputType
      })
    });
  } catch (err) {
    const detalle = `sin respuesta de api.voyageai.com: ${err instanceof Error ? err.message : String(err)}`;
    marcarVoyageCaido(detalle);
    throw new Error(`Voyage API ${detalle}`);
  }

  if (!response.ok) {
    const errorText = await response.text();
    const detalle = response.status === 429
      ? 'Voyage API rate limit exceeded. Retry in a few seconds.'
      : `Voyage API error: ${response.status} - ${errorText.substring(0, 100)}`;
    marcarVoyageCaido(detalle);
    throw new Error(detalle);
  }

  estadoVoyage.caidoEn = 0;
  const data = await response.json();
  return data.data[0].embedding;
}

/**
 * Calcula la similitud coseno entre dos vectores
 * Maneja vectores de diferentes longitudes (512 vs 1536 con padding)
 */
export function cosineSimilarity(a: number[], b: number[]): number {
  const len = Math.min(a.length, b.length);
  let dot = 0, magA = 0, magB = 0;
  for (let i = 0; i < len; i++) {
    dot += a[i] * b[i];
    magA += a[i] * a[i];
    magB += b[i] * b[i];
  }
  if (magA === 0 || magB === 0) return 0;
  return dot / (Math.sqrt(magA) * Math.sqrt(magB));
}

/**
 * Parsea un embedding string de PostgreSQL a array de números
 */
export function parseEmbedding(embeddingStr: string): number[] {
  return embeddingStr.slice(1, -1).split(',').map(parseFloat);
}

export interface VectorSearchResult {
  category: string;
  title: string;
  content: string;
  similarity: number;
  metadata?: Record<string, unknown>;
}

// ============================================================================
// CAMINO RPC (match_documents) — RETIRADO el 7 ago 2026
//
// Aquí vivían `matchDocumentsRPC()` y `voyageMatchDocuments()`. Nadie las
// importaba, y no podían funcionar: llamaban al RPC con el vector Voyage de 512
// dimensiones, mientras la función de Postgres compara contra la columna
// `embedding` de 1536. Toda invocación devolvía
// "different vector dimensions 1536 and 512".
//
// La búsqueda real del motor hoy es la RPC `match_fragments_512` sobre
// `embedding_512` (ver searchArsenalFragments en api/nexus/route.ts), con la
// comparación en memoria de `searchSimilarDocuments()` como respaldo.
// ⚠️ El repositorio del Dashboard tiene su propia copia de este archivo.
// ============================================================================

export interface DocumentWithEmbedding {
  category: string;
  title: string;
  content: string;
  embedding: string;
  metadata?: Record<string, unknown>;
}

/**
 * Busca documentos similares usando un embedding pre-generado
 *
 * @param queryEmbedding - Embedding de la query (generado con generateVoyageEmbedding)
 * @param documents - Documentos con embeddings de Supabase
 * @param threshold - Umbral mínimo de similitud (default: 0.3 para Voyage)
 * @param maxResults - Número máximo de resultados
 */
export function searchSimilarDocuments(
  queryEmbedding: number[],
  documents: DocumentWithEmbedding[],
  threshold = 0.3,
  maxResults = 3
): VectorSearchResult[] {
  const results = documents
    .map(doc => {
      const docEmbedding = parseEmbedding(doc.embedding);
      const similarity = cosineSimilarity(queryEmbedding, docEmbedding);
      return {
        category: doc.category,
        title: doc.title,
        content: doc.content,
        similarity,
        metadata: doc.metadata,
      };
    })
    .filter(r => r.similarity >= threshold)
    .sort((a, b) => b.similarity - a.similarity)
    .slice(0, maxResults);

  return results;
}

/**
 * Búsqueda vectorial completa con Voyage AI
 *
 * @param query - Texto de búsqueda del usuario
 * @param documents - Documentos con embeddings de Supabase
 * @param voyageApiKey - API key de Voyage AI
 * @param threshold - Umbral mínimo de similitud (default: 0.3)
 * @param maxResults - Número máximo de resultados
 */
export async function vectorSearchVoyage(
  query: string,
  documents: DocumentWithEmbedding[],
  voyageApiKey: string,
  threshold = 0.3,
  maxResults = 3
): Promise<VectorSearchResult[]> {
  // Generar embedding para la query
  const queryEmbedding = await generateVoyageEmbedding(query, voyageApiKey, 'query');

  // Buscar documentos similares
  return searchSimilarDocuments(queryEmbedding, documents, threshold, maxResults);
}

export interface VectorSearchOptions {
  threshold?: number;
  maxResults?: number;
  debug?: boolean;
}

/**
 * Búsqueda vectorial con Voyage AI. Sin clave o sin respuesta de Voyage
 * devuelve vacío: nunca un resultado inventado.
 *
 * @param query - Texto de búsqueda
 * @param documents - Documentos con embeddings
 * @param voyageApiKey - API key
 * @param options - threshold (0.3), maxResults (3), debug (false)
 */
export async function vectorSearch(
  query: string,
  documents: DocumentWithEmbedding[],
  voyageApiKey?: string,
  options: VectorSearchOptions = {}
): Promise<VectorSearchResult[]> {
  const { threshold = 0.3, maxResults = 3, debug = false } = options;

  if (!voyageApiKey) {
    console.warn('[VectorSearch] Sin VOYAGE_API_KEY: no hay búsqueda vectorial');
    return [];
  }

  try {
    const results = await vectorSearchVoyage(query, documents, voyageApiKey, threshold, maxResults);

    if (debug) {
      console.log(`[VectorSearch] Query: "${query}"`);
      console.log(`[VectorSearch] Engine: Voyage AI`);
      console.log(`[VectorSearch] Results: ${results.length}`);
      results.forEach((r, i) => console.log(`  ${i+1}. ${r.category} (${r.similarity.toFixed(3)})`));
    }

    return results;
  } catch (error) {
    console.error('🪫 [VectorSearch] Voyage no respondió; se sigue sin resultados vectoriales:', error instanceof Error ? error.message : error);
    return [];
  }
}
