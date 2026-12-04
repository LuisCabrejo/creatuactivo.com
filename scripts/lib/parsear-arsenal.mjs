/**
 * El analizador de arsenales, compartido (3 dic 2026).
 *
 * Antes vivía solo dentro de fragmentar-arsenales-voyage.mjs, y cada script que
 * necesitaba contar o comparar fragmentos (desplegar-arsenal.mjs, la auditoría)
 * traía su propia copia simplificada del split, que podía discrepar del
 * fragmentador en los bordes. Ahora hay uno solo, y lo que se EMBEBE y lo que
 * se SELLA salen de la misma función.
 *
 * Un fragmento tiene tres piezas con tres destinos:
 *   [Índice]           → SOLO al embedding, junto al título (`textoEmbebido`).
 *   [Concepto Nuclear] → SOLO al .txt: doctrina para quien edita el archivo.
 *   cuerpo             → lo que se sirve al modelo (`fullSection`).
 * Ver docs/investigaciones/resultados/CABECERAS_RAG_INVESTIGACION_AGO2026.md
 */
import { createHash } from 'crypto';

/** El modelo de Voyage del motor (src/lib/vectorSearch.ts). Si cambia, cambia aquí y allá a la vez. */
export const MODELO_VOYAGE = 'voyage-3-lite';

/**
 * Parsea un arsenal en respuestas individuales.
 * Detecta headers ### y extrae ID y contenido.
 *
 * Soporta MULTIPLES formatos:
 * - arsenal_compensacion v1: ### **RETO_01: "Pregunta"**
 * - arsenal_compensacion v2: ### COMP_GEN5_01: "Pregunta" (con alphanumeric middle)
 * - arsenal_avanzado v6.0: ### ADV_OBJ_01: "Pregunta"
 * - arsenal_inicial: ### FREQ_01: "Pregunta"
 */
export function parseArsenalIntoResponses(content, arsenalName) {
  const responses = [];

  // Split por headers - soporta múltiples formatos:
  // - Con asteriscos: ### **ID:
  // - Sin asteriscos: ### ID:
  // - Con prefijo ADV_: ### ADV_OBJ_01: (arsenal_avanzado v6.0)
  // - Con alphanumeric: ### COMP_GEN5_01: (arsenal_compensacion v2.0)
  // El sufijo del ID casi siempre es numérico (_01), pero PROD_OVERVIEW no lo es —
  // sin la alternativa OVERVIEW ese fragmento no se parsea y solo existía porque
  // alguien lo insertó a mano (se perdió en la purga del 7 ago 2026).
  // El ID DEBE ir seguido de ':' (25 ago 2026). Sin esa exigencia, la alternativa
  // `_\d+` casaba primero y `FREQ_04_PUENTE` colapsaba en `FREQ_04`: mismo
  // fragmentCategory, así que el segundo se saltaba por «ya existe» y la
  // respuesta de las 12 formas de ganar NUNCA llegó a indexarse. Comprobado
  // contra los siete arsenales: mismos conteos, cero duplicados, +FREQ_04_PUENTE.
  const sections = content.split(/(?=###\s+\*{0,2}[A-Z][A-Z0-9]*(?:_[A-Z0-9]+)+:)/);

  for (const rawSection of sections) {
    if (!rawSection.trim() || !rawSection.includes('###')) continue;

    // Opción B (jun 2026): el split parte en "### CODE", así que el CHANGELOG
    // (y cualquier sección de documentación al pie del arsenal, marcada con "## ")
    // se pega al ÚLTIMO fragmento. Lo cortamos para que esa metadata de dev
    // —con términos de léxico viejo en notas de mapeo— no contamine el embedding
    // ni el contenido servido al modelo. Las respuestas (### CODE) y sus tablas
    // internas (separadas por ---) quedan intactas.
    let section = rawSection;
    const changelogIdx = section.search(/\n##\s+CHANGELOG/i);
    if (changelogIdx > 0) section = section.slice(0, changelogIdx);

    // Extraer ID del header - soporta múltiples formatos
    // Formato 1: ### **RETO_01: "Pregunta"** (arsenal_compensacion v1, arsenal_inicial)
    // Formato 2: ### ADV_OBJ_01: "Pregunta" (arsenal_avanzado v6.0)
    // Formato 3: ### COMP_GEN5_01: "Pregunta" (arsenal_compensacion v2.0)
    const headerMatch = section.match(/###\s*\*{0,2}([A-Z][A-Z0-9]*(?:_[A-Z0-9]+)+):\*{0,2}\s*"?([^"\n*]+)/);
    if (!headerMatch) continue;

    const responseId = headerMatch[1].trim();
    const questionText = headerMatch[2].trim();

    // Limpiar contenido (remover el header para el contenido, pero mantenerlo para contexto)
    const contentStart = section.indexOf('\n');
    const responseContent = section.substring(contentStart).trim();

    // Solo incluir si tiene contenido sustancial
    if (responseContent.length < 50) continue;

    // Encontrar el final de la respuesta (siguiente --- o fin)
    const endMarker = responseContent.indexOf('\n---');
    const cleanContent = endMarker > 0
      ? responseContent.substring(0, endMarker).trim()
      : responseContent.trim();

    // ── Separación índice / doctrina / cuerpo (25 ago 2026) ──
    // Tres piezas con tres destinatarios distintos, y por eso tres destinos:
    //   [Índice]          → SOLO al embedding. Escrito con las palabras que usa la
    //                       persona, para que la búsqueda lo encuentre.
    //   [Concepto Nuclear]→ SOLO al .txt. Es doctrina para los agentes que editan
    //                       este archivo; el modelo no debe leerla nunca. Viajaba
    //                       dentro del fragmento y era el ~47% del corpus servido:
    //                       instrucciones que el modelo copiaba (contextual
    //                       entrainment) y prohibiciones que le dictaban justo lo
    //                       que negaban. Ver docs/investigaciones/resultados/
    //                       CABECERAS_RAG_INVESTIGACION_AGO2026.md
    //   cuerpo            → al contenido servido.
    const tomarBloque = (texto, etiqueta) => {
      const ls = texto.split('\n');
      const dentro = [], fuera = [];
      let en = false;
      for (const l of ls) {
        if (l.startsWith(etiqueta)) { en = true; dentro.push(l); continue; }
        if (en) {
          // El bloque cierra con una línea en blanco O con el inicio de otro
          // marcador **[...]. Sin lo segundo, un [Índice] pegado a un
          // [Concepto Nuclear] se traga la doctrina y la manda al embedding.
          if (l.trim() === '' || l.startsWith('**[')) { en = false; }
          else { dentro.push(l); continue; }
        }
        fuera.push(l);
      }
      return { dentro: dentro.join('\n').trim(), fuera: fuera.join('\n') };
    };

    const a = tomarBloque(cleanContent, '**[Índice]:**');
    const b = tomarBloque(a.fuera, '**[Concepto Nuclear]');
    const indice = a.dentro.replace(/^\*\*\[Índice\]:\*\*\s*/, '').trim();
    const cuerpo = b.fuera.replace(/\n{3,}/g, '\n\n').trim();

    // El contenido SERVIDO se reconstruye sin índice ni doctrina.
    const seccionServida = `### ${responseId}: "${questionText}"\n\n${cuerpo}`;

    responses.push({
      id: responseId,
      question: questionText,
      indice,                      // '' si el fragmento aún no tiene índice escrito
      content: cuerpo,
      fullSection: seccionServida,
      arsenal: arsenalName
    });
  }

  return responses;
}

/**
 * Lo que se INDEXA no es lo que se sirve (25 ago 2026).
 * Medido sobre este corpus con 40 consultas coloquiales: indexar
 * disparadores + índice sube el acierto en el puesto 1 de 25/40 a 34/40,
 * el top-3 de 32 a 38, y TRIPLICA el margen sobre el segundo (0.023 → 0.082).
 * Añadirle el cuerpo al índice lo empeora (29/40): el texto largo ahoga la señal.
 * Arnés: scripts/experimento-indice-recuperacion.mjs
 * Sin índice escrito se indexa título + cuerpo, para no romper un arsenal que
 * todavía no lo tenga.
 */
export function textoEmbebido(response) {
  return response.indice
    ? `${response.question}\n\n${response.indice}`
    : `${response.question}\n\n${response.content}`;
}

/** El sello que viaja en `metadata.embed_sha256`: identifica el texto exacto que se embebió. */
export function sha256(texto) {
  return createHash('sha256').update(texto, 'utf8').digest('hex');
}
