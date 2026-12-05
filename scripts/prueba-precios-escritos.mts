/**
 * Copyright © 2026 CreaTuActivo.com
 * Todos los derechos reservados.
 *
 * ¿Los precios escritos a mano siguen iguales a los del código? (5 dic 2026)
 *
 * El Concepto Nuclear de `CLIENTE_VIP_01` lo dice desde septiembre: el día que
 * cambie un precio, el fragmento «queda mintiendo sin que nadie lo note». El
 * precio del Ganocafé vive en el código (`PRODUCTOS_WA`, la ficha del catálogo)
 * y, escrito a mano, en el arsenal inicial, el de compensación, el catálogo de
 * productos, ganocafe.online (arsenal y prompt) y las pistas de búsqueda del
 * motor. Aquí se cotejan todos contra el código. Si cambia un precio: cámbielo
 * en `wa-productos.ts` y en `catalogo-datos.ts`, corra esto, y lo que salga en
 * rojo es la lista de lo que falta.
 *
 * No llama a ningún modelo: no cuesta nada.
 *
 *   npx tsx scripts/prueba-precios-escritos.mts
 */

import { readFileSync } from 'node:fs';
import { PRODUCTOS_WA } from '../src/lib/wa-productos.ts';
import { productData } from '../src/app/productos/catalogo-datos.ts';
import { productDataUS } from '../src/app/productos/catalogo-usa.ts';
import { CLIENTE_VIP_01_US } from '../src/lib/candados-por-pais.ts';

let fallas = 0;
const falla = (m: string) => { fallas++; console.log(`  ❌ ${m}`); };
const bien = (m: string) => console.log(`  ✅ ${m}`);
const aNumero = (s: string) => Number(s.replace(/[$.]/g, ''));
const pesos = (n: number) => '$' + n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');

// ── 1. Las dos fuentes del código dicen lo mismo ────────────────────────────
console.log('\n1. PRODUCTOS_WA contra la ficha del catálogo');
let iguales = 0;
for (const p of PRODUCTOS_WA) {
  const ficha = productData[p.slug];
  if (!ficha || !p.precioCOP) continue;
  if (ficha.price !== p.precioCOP) falla(`${p.slug}: PRODUCTOS_WA ${pesos(p.precioCOP)} · catálogo ${pesos(ficha.price)}`);
  else iguales++;
}
bien(`${iguales} productos con el mismo precio en los dos`);

// ── 2. Los textos que nombran el Ganocafé con su precio ─────────────────────
const tres = PRODUCTOS_WA.find((p) => p.slug === 'ganocafe-3-en-1')!;
const clasico = PRODUCTOS_WA.find((p) => p.slug === 'ganocafe-clasico')!;
const GANOCAFES = [
  { p: tres, nombre: /3 en 1|tres en uno/i },
  { p: clasico, nombre: /cl[aá]sico|classic/i },
];
const ARCHIVOS = [
  'knowledge_base/arsenal_inicial.txt',
  'knowledge_base/arsenal_compensacion.txt',
  'knowledge_base/catalogo_productos.txt',
  'knowledge_base/arsenal_ganocafe.txt',
  'knowledge_base/system-prompt-ganocafe-v1.3.md',
  'src/app/api/nexus/route.ts',
];
const RE_PESOS = /\$\d{1,3}(?:\.\d{3})+(?!\d)/g;

console.log('\n2. Las líneas que nombran un solo Ganocafé y traen pesos');
for (const archivo of ARCHIVOS) {
  const lineas = readFileSync(archivo, 'utf8').split('\n');
  let revisadas = 0;
  lineas.forEach((linea, i) => {
    const nombrados = GANOCAFES.filter((g) => g.nombre.test(linea));
    if (nombrados.length !== 1) return;
    // Una línea que también nombra otros productos (Luvoco, Ganorico…) mezcla precios.
    if (/luvoco|ganorico|rooibos|spirulina|schokolade|c[aá]psulas|m[aá]quina|rango/i.test(linea)) return;
    // La cabecera de un arsenal resume versiones con cifras de otros productos.
    if (linea.length > 600 || /^\*\*Versi[oó]n actual/.test(linea)) return;
    const precios = linea.match(RE_PESOS);
    if (!precios) return;
    const { p } = nombrados[0];
    const publico = p.precioPublicoCOP ?? 0;
    // «3x Ganocafé 3 en 1 … $332.700», «4 × … $443.600 (ahorro $148.000)»: las
    // tablas de compra multiplican la caja; se acepta hasta una docena.
    const validos = new Set<number>();
    for (let k = 1; k <= 12; k++) for (const base of [p.precioCOP, publico, publico - p.precioCOP]) validos.add(base * k);
    revisadas++;
    for (const precio of precios) {
      if (!validos.has(aNumero(precio))) {
        falla(`${archivo}:${i + 1} · ${p.nombre} dice ${precio}; el código: ${pesos(p.precioCOP)}, público ${pesos(publico)}`);
      }
    }
  });
  bien(`${archivo}: ${revisadas} líneas revisadas`);
}

// ── 3. El porcentaje de CLIENTE_VIP_01 ──────────────────────────────────────
console.log('\n3. El ahorro de CLIENTE_VIP_01');
const arsenal = readFileSync('knowledge_base/arsenal_inicial.txt', 'utf8');
const vip = arsenal.match(/precio público de (\$[\d.]+)\. Como Cliente Preferencial usted lo paga a \*\*(\$[\d.]+)\*\* — \*\*(\$[\d.]+) menos por caja, un (\d+)%/);
if (!vip) falla('no encontré la línea de los pesos en CLIENTE_VIP_01');
else {
  const [, pub, pref, dif, pct] = vip;
  const publico = tres.precioPublicoCOP ?? 0;
  const esperado = Math.round(((publico - tres.precioCOP) / publico) * 100);
  if (aNumero(pub) !== publico || aNumero(pref) !== tres.precioCOP || aNumero(dif) !== publico - tres.precioCOP) {
    falla(`CLIENTE_VIP_01 dice ${pub} · ${pref} · ${dif}; el código: ${pesos(publico)} · ${pesos(tres.precioCOP)} · ${pesos(publico - tres.precioCOP)}`);
  } else if (Number(pct) !== esperado) {
    falla(`CLIENTE_VIP_01 dice un ${pct}%; con los precios del código es un ${esperado}%`);
  } else bien(`${pub} · ${pref} · ${dif} · ${pct}%`);
}

// ── 4. Estados Unidos ───────────────────────────────────────────────────────
console.log('\n4. CLIENTE_VIP_01 en Estados Unidos');
const retail = productDataUS['3-in-1']?.price;
const us = CLIENTE_VIP_01_US.match(/cuesta \$(\d+) al por menor\. Con su código lo paga a \*\*\$(\d+)\*\*: \*\*\$(\d+) menos por caja, un (\d+)%/);
if (!us) falla('no encontré la línea de los dólares');
else {
  const [, r, c, d, pct] = us.map(Number);
  if (r !== retail) falla(`dice $${r} al por menor; el catálogo de allá: $${retail}`);
  else if (r - c !== d || Math.round((d / r) * 100) !== pct) falla(`$${r} − $${c} no da $${d} ni un ${pct}%`);
  else bien(`$${r} · $${c} · $${d} · ${pct}% (el $${c} con código sale de USA_2026.md, no del código)`);
}

console.log(fallas ? `\n❌ ${fallas} precio(s) escrito(s) a mano no coinciden con el código` : '\n✅ Los precios escritos a mano coinciden con el código');
process.exit(fallas ? 1 : 0);
