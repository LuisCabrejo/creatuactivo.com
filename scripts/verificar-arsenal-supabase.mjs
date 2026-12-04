#!/usr/bin/env node
/**
 * ¿Lo desplegado corresponde al .txt?
 *
 *   node scripts/verificar-arsenal-supabase.mjs <arsenal>            un arsenal
 *   node scripts/verificar-arsenal-supabase.mjs --todos              los nueve
 *   … --voyage     además re-embebe título + [Índice] y compara con el vector guardado
 *   … --sellar     (con --voyage) escribe el sello embed_sha256 donde el vector probó estar vigente
 *
 * Reescrito el 3 dic 2026. La versión anterior imprimía la cabecera del
 * documento padre y nada más. Esta compara, por tenant:
 *   - conteo contra el .txt (faltan, sobran, repetidos, restos `_old`, sin vector);
 *   - el cuerpo servido y el título de cada fragmento;
 *   - el sello `metadata.embed_sha256` del texto embebido (título + índice): el
 *     índice no vive en ninguna columna, así que sin sello la base no puede decir
 *     si el vector corresponde al [Índice] actual. Los fragmentos desplegados
 *     antes del sello salen como «sin sello»; `--voyage --sellar` los sella si el
 *     vector re-embebido coincide (coseno ≥ 0,995);
 *   - `metadata.embed_model` contra el modelo del motor;
 *   - que los clones (whatsapp, dashboard) sean iguales al origen, vector incluido.
 * Termina en exit 1 si algo difiere. «Sin sello» es aviso, no fallo.
 */
import { readFileSync } from 'fs';
import { createClient } from '@supabase/supabase-js';
import { parseArsenalIntoResponses, textoEmbebido, sha256, MODELO_VOYAGE } from './lib/parsear-arsenal.mjs';

const env = readFileSync('.env.local', 'utf8');
const g = k => env.match(new RegExp(`^${k}=(.+)$`, 'm'))?.[1]?.trim();
const supabase = createClient(g('NEXT_PUBLIC_SUPABASE_URL'), g('SUPABASE_SERVICE_ROLE_KEY'));
const VOYAGE_KEY = g('VOYAGE_API_KEY');

// Dónde nace cada arsenal y a qué tenants se propaga (igual que desplegar-arsenal.mjs,
// más los dos que viven solo en el Dashboard y despliegan con su propio script).
const MAPA = {
  arsenal_inicial:        { origen: 'creatuactivo_marketing', clones: ['whatsapp', 'dashboard'] },
  arsenal_avanzado:       { origen: 'creatuactivo_marketing', clones: ['whatsapp', 'dashboard'] },
  arsenal_compensacion:   { origen: 'creatuactivo_marketing', clones: ['whatsapp', 'dashboard'] },
  arsenal_12_niveles:     { origen: 'creatuactivo_marketing', clones: ['whatsapp', 'dashboard'] },
  catalogo_productos:     { origen: 'creatuactivo_marketing', clones: ['whatsapp', 'dashboard'] },
  arsenal_ganocafe:       { origen: 'ecommerce',              clones: [] },
  arsenal_marca_personal: { origen: 'marca_personal',         clones: [] },
  arsenal_socio:          { origen: 'dashboard',              clones: [] },
  arsenal_ciencia_socio:  { origen: 'dashboard',              clones: [] },
};

const args = process.argv.slice(2);
const voyage = args.includes('--voyage');
const sellar = args.includes('--sellar');
const pedidos = args.includes('--todos') ? Object.keys(MAPA) : args.filter(a => !a.startsWith('--'));
if (!pedidos.length || pedidos.some(a => !MAPA[a])) {
  console.error(`Uso: node scripts/verificar-arsenal-supabase.mjs <arsenal>|--todos [--voyage] [--sellar]\nArsenales: ${Object.keys(MAPA).join(', ')}`);
  process.exit(1);
}
if (sellar && !voyage) { console.error('--sellar exige --voyage: solo se sella lo que el vector probó.'); process.exit(1); }
if (voyage && !VOYAGE_KEY) { console.error('VOYAGE_API_KEY no está en .env.local'); process.exit(1); }

const norm = t => t.replace(/\s+/g, ' ').trim();
const cos = (a, b) => { let d = 0, x = 0, y = 0; for (let i = 0; i < a.length; i++) { d += a[i] * b[i]; x += a[i] * a[i]; y += b[i] * b[i]; } return d / Math.sqrt(x * y); };
const parseV = v => (typeof v === 'string' ? JSON.parse(v) : v);

async function embeber(textos) {
  const out = [];
  for (let i = 0; i < textos.length; i += 64) {
    const r = await fetch('https://api.voyageai.com/v1/embeddings', {
      method: 'POST', headers: { Authorization: `Bearer ${VOYAGE_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ model: MODELO_VOYAGE, input: textos.slice(i, i + 64).map(t => t.substring(0, 8000)), input_type: 'document' }),
    });
    if (!r.ok) throw new Error(`Voyage ${r.status}: ${(await r.text()).slice(0, 200)}`);
    const j = await r.json();
    out.push(...j.data.sort((a, b) => a.index - b.index).map(d => d.embedding));
    if (i + 64 < textos.length) await new Promise(res => setTimeout(res, 250));
  }
  return out;
}

let fallas = 0, avisos = 0, sellados = 0;
const falla = m => { fallas++; console.log(`   ❌ ${m}`); };
const aviso = m => { avisos++; console.log(`   ⚠️  ${m}`); };

for (const arsenal of pedidos) {
  const { origen, clones } = MAPA[arsenal];
  console.log(`\n${'═'.repeat(64)}\n📦 ${arsenal}  (origen ${origen}${clones.length ? ` → ${clones.join(', ')}` : ''})\n${'═'.repeat(64)}`);

  const esperados = parseArsenalIntoResponses(readFileSync(`knowledge_base/${arsenal}.txt`, 'utf8'), arsenal);
  const porId = Object.fromEntries(esperados.map(r => [r.id, r]));
  console.log(`el .txt trae ${esperados.length} respuestas · sin [Índice]: ${esperados.filter(r => !r.indice).length}`);

  const { data: filas, error } = await supabase.from('nexus_documents')
    .select('id,tenant_id,category,title,content,metadata,embedding_512')
    .eq('metadata->>parent_arsenal', arsenal).limit(3000);
  if (error) { falla(`al leer la base: ${error.message}`); continue; }

  const porTenant = {};
  for (const f of filas) (porTenant[f.tenant_id] ||= []).push(f);
  const tenants = [origen, ...clones];
  for (const t of Object.keys(porTenant)) if (!tenants.includes(t)) aviso(`${t}: ${porTenant[t].length} filas de este arsenal en un tenant que no le corresponde`);

  // Lo que debería estar embebido, por id (y su sello).
  const selloEsperado = Object.fromEntries(esperados.map(r => { const te = textoEmbebido(r); return [r.id, { texto: te, sha: sha256(te) }]; }));

  // Vectores del origen, para comparar con los clones y con Voyage.
  const origenPorCat = Object.fromEntries((porTenant[origen] || []).map(f => [f.category, f]));

  for (const t of tenants) {
    const rows = porTenant[t] || [];
    const vivos = rows.filter(r => !r.category.endsWith('_old'));
    const ids = vivos.map(r => r.category.replace(`${arsenal}_`, ''));
    const old = rows.length - vivos.length;
    const rep = ids.filter((x, i) => ids.indexOf(x) !== i);
    const faltan = esperados.map(r => r.id).filter(id => !ids.includes(id));
    const sobran = ids.filter(id => !porId[id]);
    const sinVector = vivos.filter(r => !r.embedding_512).length;
    console.log(`\n▸ ${t}: ${vivos.length} fragmentos${old ? ` + ${old} _old` : ''}`);
    if (vivos.length !== esperados.length) falla(`${t}: hay ${vivos.length} y el .txt trae ${esperados.length}`);
    if (old) falla(`${t}: quedan ${old} fragmentos _old de un despliegue que no terminó`);
    if (rep.length) falla(`${t}: categorías repetidas: ${[...new Set(rep)].join(', ')}`);
    if (faltan.length) falla(`${t}: faltan ${faltan.join(', ')}`);
    if (sobran.length) falla(`${t}: sobran ${sobran.join(', ')}`);
    if (sinVector) falla(`${t}: ${sinVector} sin vector`);

    let cuerpoDif = [], tituloDif = [], sinSello = [], selloDif = [], modeloDif = [], clonDif = [];
    for (const r of vivos) {
      const id = r.category.replace(`${arsenal}_`, '');
      const e = porId[id]; if (!e) continue;
      if (norm(r.content) !== norm(e.fullSection)) cuerpoDif.push(id);
      if (r.title !== e.question) tituloDif.push(id);
      const sello = r.metadata?.embed_sha256;
      if (!sello) sinSello.push(id); else if (sello !== selloEsperado[id].sha) selloDif.push(id);
      if (r.metadata?.embed_model && r.metadata.embed_model !== MODELO_VOYAGE) modeloDif.push(`${id} (${r.metadata.embed_model})`);
      if (t !== origen) {
        const o = origenPorCat[r.category];
        if (!o || o.content !== r.content || o.embedding_512 !== r.embedding_512) clonDif.push(id);
      }
    }
    if (cuerpoDif.length) falla(`${t}: el cuerpo servido difiere del .txt en ${cuerpoDif.join(', ')}`);
    if (tituloDif.length) falla(`${t}: el título difiere en ${tituloDif.join(', ')}`);
    if (selloDif.length) falla(`${t}: el sello del texto embebido NO coincide con título + índice actual en ${selloDif.join(', ')} → el vector es de otro índice`);
    if (modeloDif.length) falla(`${t}: vectores de otro modelo: ${modeloDif.join(', ')}`);
    if (clonDif.length) falla(`${t}: distinto del origen (cuerpo o vector) en ${clonDif.join(', ')}`);
    if (sinSello.length) aviso(`${t}: ${sinSello.length} sin sello embed_sha256 (desplegados antes del 3 dic 2026)${voyage ? '' : ' — con --voyage se comprueba el vector; con --sellar se sella'}`);
    if (!cuerpoDif.length && !tituloDif.length && !selloDif.length && !modeloDif.length && !clonDif.length && !faltan.length && !sobran.length && !rep.length && !old && !sinVector) {
      console.log(`   ✅ ${vivos.length} iguales al .txt${sinSello.length ? '' : ' y con sello'}`);
    }
  }

  // ── Voyage: ¿el vector guardado corresponde al título + índice actual? ──
  if (!voyage) continue;
  const vivosOrigen = (porTenant[origen] || []).filter(r => !r.category.endsWith('_old') && porId[r.category.replace(`${arsenal}_`, '')]);
  if (!vivosOrigen.length) continue;
  const idsO = vivosOrigen.map(r => r.category.replace(`${arsenal}_`, ''));
  console.log(`\n🔎 Voyage: re-embebiendo ${idsO.length} textos (título + índice) para compararlos con el vector guardado…`);
  const nuevos = await embeber(idsO.map(id => selloEsperado[id].texto));
  const desviados = [], vigentes = [];
  idsO.forEach((id, i) => {
    const c = cos(nuevos[i], parseV(vivosOrigen[i].embedding_512));
    (c >= 0.995 ? vigentes : desviados).push({ id, c });
  });
  if (desviados.length) falla(`vector guardado ≠ título + índice actual (coseno < 0,995): ${desviados.map(d => `${d.id} ${d.c.toFixed(3)}`).join(', ')}`);
  else console.log(`   ✅ los ${vigentes.length} vectores corresponden al índice actual (coseno mínimo ${Math.min(...vigentes.map(v => v.c)).toFixed(4)})`);

  // ── Sellar: escribir embed_sha256/embed_model/embed_chars donde el vector probó estar vigente ──
  if (!sellar) continue;
  const vigentesSet = new Set(vigentes.map(v => v.id));
  const porSellar = filas.filter(r => {
    if (r.category.endsWith('_old')) return false;
    const id = r.category.replace(`${arsenal}_`, '');
    if (!vigentesSet.has(id) || !porId[id]) return false;
    if (norm(r.content) !== norm(porId[id].fullSection)) return false;
    // Un clon se sella solo si trae el mismo vector que el origen probado.
    const o = origenPorCat[r.category];
    if (r.tenant_id !== origen && (!o || o.embedding_512 !== r.embedding_512)) return false;
    return r.metadata?.embed_sha256 !== selloEsperado[id].sha || r.metadata?.embed_model !== MODELO_VOYAGE;
  });
  if (!porSellar.length) { console.log('   sello: nada que sellar'); continue; }
  console.log(`   sellando ${porSellar.length} filas…`);
  for (let i = 0; i < porSellar.length; i += 10) {
    await Promise.all(porSellar.slice(i, i + 10).map(async r => {
      const id = r.category.replace(`${arsenal}_`, '');
      const { error: e } = await supabase.from('nexus_documents')
        .update({ metadata: { ...r.metadata, embed_sha256: selloEsperado[id].sha, embed_model: MODELO_VOYAGE, embed_chars: selloEsperado[id].texto.length } })
        .eq('id', r.id);
      if (e) falla(`al sellar ${r.tenant_id}/${r.category}: ${e.message}`); else sellados++;
    }));
  }
  console.log(`   ✅ ${sellados} filas selladas hasta ahora`);
}

console.log(`\n${'─'.repeat(64)}\n${fallas ? `❌ ${fallas} fallas` : '✅ sin fallas'} · ${avisos} avisos${sellados ? ` · ${sellados} filas selladas` : ''}`);
process.exit(fallas ? 1 : 0);
