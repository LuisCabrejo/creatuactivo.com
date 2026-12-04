#!/usr/bin/env node
/**
 * Despliegue de UN arsenal: aparta los viejos (_old) → re-fragmenta → clona →
 * verifica → borra los _old.
 *
 * Existe porque la receta de CLAUDE.md son cinco pasos que hay que dar
 * completos y en orden, y omitir uno falla en SILENCIO: sin purgar, el
 * fragmentador salta lo existente y no pasa nada; sin clonar, la web queda
 * al día y WhatsApp no — que es donde está el tráfico.
 *
 * SIN VENTANA (3 dic 2026): antes borraba el arsenal entero y lo regeneraba, y
 * mientras Voyage trabajaba Queswa no tenía esas respuestas en ningún canal.
 * Ahora renombra los viejos a `<categoría>_old` (el fragmentador solo salta lo
 * que coincide exacto), así que se siguen sirviendo hasta el final. Si algo
 * falla, deshace: borra lo nuevo y devuelve los _old a su nombre. Es el orden
 * que QUESWA.md adoptó el 13 sep 2026 tras la caída de WHY_02.
 *
 * Se despliega UN arsenal por corrida a propósito: si algo se rompe, el daño
 * queda acotado a ese arsenal y se restaura desde su .txt.
 *
 *   node scripts/desplegar-arsenal.mjs arsenal_inicial [--dry]
 */
import { readFileSync } from 'fs';
import { createClient } from '@supabase/supabase-js';
import { execSync } from 'child_process';
import { parseArsenalIntoResponses } from './lib/parsear-arsenal.mjs';

const env = readFileSync('.env.local', 'utf8');
const g = k => env.match(new RegExp(`${k}=(.+)`))?.[1]?.trim();
const supabase = createClient(g('NEXT_PUBLIC_SUPABASE_URL'), g('SUPABASE_SERVICE_ROLE_KEY'));

// Dónde nace cada arsenal y a qué tenants se propaga.
const MAPA = {
  arsenal_inicial:        { origen: 'creatuactivo_marketing', clones: ['whatsapp', 'dashboard'], padre: 'deploy-arsenal-inicial.mjs' },
  arsenal_avanzado:       { origen: 'creatuactivo_marketing', clones: ['whatsapp', 'dashboard'], padre: 'deploy-arsenal-avanzado.mjs' },
  arsenal_compensacion:   { origen: 'creatuactivo_marketing', clones: ['whatsapp', 'dashboard'], padre: 'deploy-arsenal-compensacion.mjs' },
  arsenal_12_niveles:     { origen: 'creatuactivo_marketing', clones: ['whatsapp', 'dashboard'], padre: 'deploy-arsenal-12-niveles.mjs' },
  catalogo_productos:     { origen: 'creatuactivo_marketing', clones: ['whatsapp', 'dashboard'], padre: 'actualizar-catalogo-productos.mjs' },
  arsenal_ganocafe:       { origen: 'ecommerce',              clones: [],                        padre: 'deploy-arsenal-ganocafe.mjs' },
  arsenal_marca_personal: { origen: 'marca_personal',         clones: [],                        padre: 'deploy-arsenal-marca-personal.mjs' },
};

const arsenal = process.argv[2];
const dry = process.argv.includes('--dry');
if (!MAPA[arsenal]) { console.error(`Arsenal desconocido: ${arsenal}\nOpciones: ${Object.keys(MAPA).join(', ')}`); process.exit(1); }
const { origen, clones, padre } = MAPA[arsenal];

const contar = async () => {
  const { data } = await supabase.from('nexus_documents')
    .select('tenant_id,category').eq('metadata->>parent_arsenal', arsenal);
  const c = {};
  for (const d of (data || [])) {
    if (d.category.endsWith('_old')) continue;
    c[d.tenant_id] = (c[d.tenant_id] || 0) + 1;
  }
  return c;
};

// Las categorías de fragmento de este arsenal, en SQL. El `\_` hace literal el
// guion bajo (en LIKE, `_` es comodín).
const FRAG = `category like '${arsenal.replace(/_/g, '\\_')}\\_%' and (metadata->>'is_fragment')::boolean is true`;
const sql = (q) => execSync(`node scripts/sql.mjs -e ${JSON.stringify(q)}`, { stdio: 'pipe' }).toString();

// Deshace una corrida a medias: borra lo nuevo y devuelve los _old a su nombre.
const deshacer = (motivo) => {
  console.error(`\n❌ ${motivo}\n↩️  deshaciendo: se borra lo nuevo y vuelven los viejos…`);
  try {
    sql(`delete from nexus_documents where ${FRAG} and category not like '%\\_old'`);
    sql(`update nexus_documents set category = left(category, -4) where ${FRAG} and category like '%\\_old'`);
    console.error('↩️  restaurado: quedan los fragmentos de antes.');
  } catch (e) {
    console.error(`🚨 NO se pudo deshacer: ${e.stdout?.toString() || e.message}\n   Revise a mano las categorías que terminan en _old.`);
  }
  process.exit(1);
};

console.log(`\n${'═'.repeat(64)}\n📦 ${arsenal}${dry ? '  (SIMULACRO)' : ''}\n${'═'.repeat(64)}`);
console.log('antes:', await contar());

// ── Cuántas respuestas DEBERÍA haber, según el .txt ──
// Con el MISMO analizador del fragmentador: así «esperadas» es exactamente lo
// que el paso 2 va a crear, bordes incluidos (3 dic 2026).
const esperadas = parseArsenalIntoResponses(readFileSync(`knowledge_base/${arsenal}.txt`, 'utf8'), arsenal).length;
console.log(`el .txt trae ${esperadas} respuestas`);

if (dry) { console.log('\n(simulacro: no se toca nada)'); process.exit(0); }

// ── 0. subir el documento padre ──
// El fragmentador NO lee el .txt: lee el documento padre de Supabase. Sin este
// paso re-fragmenta el texto VIEJO y reporta éxito — falla en silencio, que es
// justo lo que este script existe para evitar. Pasó el 26 ago 2026 con OBJ_01.
console.log(`📄 subiendo el documento padre (${padre})…`);
try {
  execSync(`node scripts/${padre}`, { stdio: 'pipe' });
} catch (e) { console.error('❌ documento padre:', e.stdout?.toString() || e.message); process.exit(1); }

// ── 1. apartar los viejos en TODOS los tenants (renombrar, no borrar) ──
// Si quedan _old de una corrida anterior que no terminó, no se sigue: mezclar
// dos generaciones de _old haría imposible deshacer bien.
const { data: restos } = await supabase.from('nexus_documents')
  .select('id').like('category', `${arsenal}\\_%\\_old`);
if ((restos || []).length) {
  console.error(`❌ hay ${restos.length} fragmentos _old de una corrida anterior. Revíselos antes de desplegar.`);
  process.exit(1);
}
try {
  sql(`update nexus_documents set category = category || '_old' where ${FRAG} and category not like '%\\_old'`);
} catch (e) { console.error('❌ al apartar los viejos:', e.stdout?.toString() || e.message); process.exit(1); }
console.log('📦 viejos apartados como _old (se siguen sirviendo)');

// ── 2. re-fragmentar (crea en el tenant de origen) ──
console.log('🔄 fragmentando con Voyage…');
try {
  execSync(`node scripts/fragmentar-arsenales-voyage.mjs 2>&1 | grep -E "❌|Error" || true`, { stdio: 'inherit' });
} catch (e) { deshacer(`fragmentador: ${e.message}`); }

const trasFragmentar = await contar();
if ((trasFragmentar[origen] || 0) !== esperadas) {
  deshacer(`el origen quedó en ${trasFragmentar[origen] || 0}, se esperaban ${esperadas}. NO se clona.`);
}

// ── 3. clonar a los derivados (solo lo nuevo, nunca los _old) ──
for (const t of clones) {
  const { data: src, error: e1 } = await supabase.from('nexus_documents')
    .select('category,title,content,embedding_512,metadata')
    .like('category', `${arsenal}\\_%`).eq('tenant_id', origen).eq('metadata->>is_fragment', 'true');
  if (e1) deshacer(`al leer el origen para clonar a ${t}: ${e1.message}`);
  const filas = src.filter(d => !d.category.endsWith('_old'))
    .map(d => ({ ...d, tenant_id: t, metadata: { ...d.metadata, cloned_from: origen } }));
  for (let i = 0; i < filas.length; i += 50) {
    const { error } = await supabase.from('nexus_documents').insert(filas.slice(i, i + 50));
    if (error) deshacer(`clon a ${t}: ${error.message}`);
  }
}

// ── 4. verificar: total por tenant Y ninguna categoría repetida ──
const final = await contar();
console.log('después:', final);
const tenants = [origen, ...clones];
const cuadra = tenants.every(t => final[t] === esperadas) && Object.keys(final).length === tenants.length;
const dup = sql(`select category, tenant_id, count(*) from nexus_documents where ${FRAG} and category not like '%\\_old' group by 1,2 having count(*) > 1`);
// sql.mjs imprime una tabla cuando hay filas y «(sin filas de retorno)» cuando no.
const hayDuplicados = !/sin filas de retorno/.test(dup);
if (!cuadra || hayDuplicados) {
  deshacer(hayDuplicados ? `hay categorías duplicadas:\n${dup}` : `los conteos NO cuadran con las ${esperadas} esperadas`);
}

// ── 5. ya está lo nuevo en los tres: borrar los _old ──
try {
  sql(`delete from nexus_documents where ${FRAG} and category like '%\\_old'`);
} catch (e) {
  console.error(`⚠️  lo nuevo quedó bien, pero no se borraron los _old: ${e.stdout?.toString() || e.message}`);
  process.exit(1);
}
console.log(`\n✅ ${arsenal}: ${esperadas} en cada uno de ${tenants.join(', ')}, sin duplicados y sin _old`);
console.log(`   para comprobarlo contra el .txt: node scripts/verificar-arsenal-supabase.mjs ${arsenal}`);
