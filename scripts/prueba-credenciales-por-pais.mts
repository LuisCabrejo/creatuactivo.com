/**
 * Copyright © 2026 CreaTuActivo.com
 * Todos los derechos reservados.
 *
 * ¿A quien escribe fuera de Colombia le llegan credenciales de Colombia? (5 dic 2026)
 *
 * Los fragmentos de `arsenal_inicial` con datos de aquí (INVIMA, nueve oficinas,
 * línea nacional, SAS, NIT, Ley 1700, Servientrega) tienen su versión por país en
 * `src/lib/candados-por-pais.ts`. Esto arma cada fragmento como lo guarda el
 * despliegue —cabecera, cuerpo, pregunta de seguimiento—, lo pasa por
 * `fragmentoPorPais` (lo que el modelo lee) y por `candadoPorPais` (lo que se
 * dicta), y comprueba que Colombia no cambie y que Estados Unidos y México no
 * reciban nada de Colombia. Sin red ni modelo.
 *
 *   npx tsx scripts/prueba-credenciales-por-pais.mts
 */

import { readFileSync } from 'node:fs';
import { FRAGMENTOS_POR_PAIS, candadoPorPais, fragmentoPorPais } from '../src/lib/candados-por-pais.ts';
import { detectarPromesaDeIngreso, detectarModeloInventado } from '../src/lib/wa-guardarrail-negocio.ts';
import { respuestaEnvio } from '../src/lib/wa-pedido.ts';

let fallas = 0;
const falla = (m: string) => { fallas++; console.log(`  ❌ ${m}`); };

// El fragmento como lo guarda el despliegue: «### ID: título», el cuerpo y la pregunta.
const arsenal = readFileSync('knowledge_base/arsenal_inicial.txt', 'utf8');
function comoSeGuarda(id: string): string {
  const m = arsenal.match(new RegExp(`### \\*\\*${id}: ([^\\n]*?)\\*\\*\\n([\\s\\S]*?)\\n---\\n`));
  if (!m) throw new Error(`no encontré ${id} en el arsenal`);
  const cuerpo = m[2].split('\n').filter((l) => !/^\*\*\[(Índice|Concepto Nuclear)\]:\*\*/.test(l)).join('\n').trim();
  return `### ${id}: ${m[1]}\n\n${cuerpo}`;
}

// Lo que solo vale en Colombia.
const DE_COLOMBIA = /INVIMA|Ley 1700|nueve (oficinas|sedes)|l[ií]nea nacional|\bSAS\b|Servientrega|ACOVEDI|pesos|\bCOP\b|en Colombia|del pa[ií]s\b/i;

for (const id of FRAGMENTOS_POR_PAIS) {
  console.log(`\n${id}`);
  const original = comoSeGuarda(id);
  const conOtro = `${comoSeGuarda('FREQ_22')}\n\n---\n\n${original}`;

  if (fragmentoPorPais(conOtro, 'CO') !== conOtro) falla('Colombia cambió');
  if (fragmentoPorPais(conOtro, null) !== conOtro) falla('sin país (Colombia) cambió');

  for (const pais of ['US', 'MX']) {
    const leido = fragmentoPorPais(conOtro, pais);
    const [vecino, propio] = leido.split('\n\n---\n\n');
    if (vecino !== comoSeGuarda('FREQ_22')) falla(`${pais}: tocó el fragmento vecino`);
    if (!propio.startsWith(original.split('\n')[0])) falla(`${pais}: perdió la cabecera`);
    if (/<verbatim_lock>/.test(original) !== /<verbatim_lock>/.test(propio)) falla(`${pais}: el candado no se conservó`);
    const colombia = propio.match(DE_COLOMBIA);
    if (colombia) falla(`${pais}: el modelo lee «${colombia[0]}»`);

    const dictado = candadoPorPais(`arsenal_inicial_${id}`, pais);
    if (!dictado) falla(`${pais}: no hay texto para dictar`);
    else {
      const d = dictado.match(DE_COLOMBIA);
      if (d) falla(`${pais}: el dictado dice «${d[0]}»`);
      const promesa = detectarPromesaDeIngreso(dictado) ?? detectarModeloInventado(dictado);
      if (promesa) falla(`${pais}: el guardarraíl de negocio lo bloquea («${promesa}»)`);
    }
  }
  if (!fallas) console.log('  ✅ Colombia igual · Estados Unidos y México sin datos de Colombia');
}

console.log('\nLa razón social de cada país (FREQ_39)');
const SOCIEDAD: Record<string, RegExp> = {
  US: /Gano Excel \(U\.S\.A\.\) Inc\.\*\*, con número de identificación fiscal \(EIN\) \*\*98-0372011/,
  PE: /En Perú, la compañía que distribuye los productos de Gano Excel está registrada como \*\*Gano iTouch S\.A\.C\.\*\*, con RUC \*\*20550540968\*\*\./,
  CL: /En Chile, la compañía está registrada como \*\*Gano iTouch \/ Gano Excel SpA\*\*, con RUT \*\*76\.425\.116-4/,
  EC: /0992794151001/, BO: /313418027/, PA: /2659020-1-841931/, GT: /88044815/, CR: /3-101-669702/,
  CA: /867601015/, BR: /26\.509\.923\/0001-67/,
};
for (const [pais, re] of Object.entries(SOCIEDAD)) {
  const t = candadoPorPais('arsenal_inicial_FREQ_39', pais) ?? '';
  if (!re.test(t)) falla(`${pais}: ${t}`);
}
for (const pais of ['MX', 'SV', 'DO', 'HN', 'PR', 'VE']) {
  const t = candadoPorPais('arsenal_inicial_FREQ_39', pais);
  if (t !== 'Los datos de la compañía en su país se los confirma el equipo.') falla(`${pais}: «${t}»`);
}
if (!fallas) console.log('  ✅ Diez países con su sociedad; México, El Salvador, Rep. Dominicana, Honduras y Puerto Rico, al equipo');

console.log('\nEl envío dictado');
if (!respuestaEnvio(null, false, 'CO').includes('Servientrega')) falla('Colombia perdió Servientrega');
if (!respuestaEnvio(null, false, 'US').includes('FedEx')) falla('Estados Unidos perdió FedEx');
if (/Servientrega|FedEx/.test(respuestaEnvio(null, false, 'XX'))) falla('a los demás países les sale una transportadora');
else console.log('  ✅ Servientrega en Colombia, FedEx en Estados Unidos, ninguna en los demás');

console.log(fallas ? `\n❌ ${fallas} falla(s)` : '\n✅ Credenciales por país en verde');
process.exit(fallas ? 1 : 0);
