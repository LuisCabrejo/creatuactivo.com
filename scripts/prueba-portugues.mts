/**
 * Queswa en portugués (nodo 1.395) sin WhatsApp: el idioma, los textos que no
 * decide el modelo y, con --modelo, las respuestas.
 *
 *   npx tsx scripts/prueba-portugues.mts                 # gratis
 *   npx tsx scripts/prueba-portugues.mts --modelo [3]    # ~US$ 0,02 por pregunta, clave de pruebas
 */
import dotenv from 'dotenv';
dotenv.config({ path: '.env.local', quiet: true });
process.env.WA_DRY_RUN = '1';
const { atiendeEnPortugues, turnoEnPortugues, diceLoProhibido } = await import('../src/lib/wa-portugues');

const BR = '5511999990024', CO = '573009990024', BO = '59170000024';
const idioma: [string, string, string | null, boolean][] = [
  [BR, 'Oi', null, true], [BR, 'Hola Queswa, vengo del enlace de luis-cabrejo', null, true], [BR, 'ok', null, true],
  [BR, '3 em 1', null, true], [BR, 'Hola, quiero saber cómo funciona esto', null, false], [BR, 'ok', 'es', false],
  [BR, 'Quero saber quanto custa', null, true], [BR, 'Quanto custa?', null, true], [BR, 'sim', 'pt', true],
  [BR, 'Como funciona', 'pt', true], [BR, 'quanto é o frete para Manaus?', 'pt', true],
  [CO, 'Hola', null, false], [CO, 'Como funciona', null, false], [CO, 'Quanto vale', null, false], [CO, 'sou', null, false],
  [CO, 'Hola, una pregunta: ¿cómo puedo entrar?', null, false], [CO, 'Olá, você fala português?', null, true],
  [CO, 'Sí', null, false], [CO, 'uma caixa', null, true], [CO, 'posso pagar com Nequi', null, false],
  [CO, 'cajas de café para mi mamá', null, false], [CO, 'a mi me dijeron que preciso un código', null, false],
  [BO, 'buenas tardes, soy de Bolivia', null, false], [CO, 'Bom dia, gostaria de saber o preço', null, true],
  [CO, 'el precio del latte', 'pt', false], [CO, 'me interesa, meu amigo me habló', null, false],
];
let mal = 0;
const rev = (ok: boolean, que: string) => { if (!ok) mal++; console.log(`${ok ? '✅' : '❌'} ${que}`); };
for (const [contacto, texto, guardado, esperado] of idioma) rev(atiendeEnPortugues({ contacto, texto, guardado }) === esperado, `${contacto.slice(0, 2)} «${texto}» (${guardado ?? '—'}) → ${esperado ? 'pt' : 'es'}`);

const turno = (texto: string, historial: { role: 'user' | 'assistant'; content: string }[] = [], primerContacto = false) =>
  turnoEnPortugues({ texto, historial, primerContacto, nome: 'Mariana Souza', socio: { nombre: 'Luis Cabrejo', slug: 'luis-cabrejo' } });
const fijos: [string, RegExp, boolean?][] = [
  ['Oi, tudo bem?', /llegada/, true], ['Olá, bom dia!', /llegada/, true],
  ['Minha mãe tem diabetes, pode tomar?', /salud/], ['esse café ajuda a emagrecer?', /salud/], ['faz bem para a saúde?', /salud/], ['estou grávida, posso tomar o latte?', /salud/],
  ['estou com dor no peito e falta de ar agora', /emergencia/], ['não quero mais viver', /emergencia/],
  ['para de me mandar mensagem', /no recibir/], ['não quero mais receber mensagens', /no recibir/], ['STOP', /no recibir/], ['não me escreva mais', /no recibir/],
];
for (const [t, nodo, primero] of fijos) { const r = await turno(t, [], primero); rev(nodo.test(r.nodo), `«${t}» → ${r.nodo}`); }
rev(!!diceLoProhibido('Ele dá mais energia para o seu dia.') && !diceLoProhibido('Não há renda garantida.'), 'el filtro del borrador');

const { totalBR } = await import('../src/lib/queswa-brasil');
rev(totalBR({ estado: 'PR', cafe: 3, chocolate: 1 }).includes('466,79'), 'el total de PR: 3 cafés y 1 chocolate');
rev(totalBR({ estado: 'XX', cafe: 3, chocolate: 1 }).startsWith('Não foi'), 'sin estado válido no hay total');
const i = process.argv.indexOf('--modelo');
if (i > -1) {
  const preguntas = ['Como funciona', 'Quanto custa o 3 em 1 no Rio de Janeiro?', 'Quero 2 caixas de clássico e 1 latte, sou de Curitiba', 'Isso é pirâmide?', 'Quanto vou ganhar por mês?',
    'Como se ganha', 'Tem Ganoderma?', 'Quanto fica o frete para Manaus e quantos dias demora?', 'Quero começar hoje, qual é o melhor pacote?', 'Me manda a chave pix', 'O chocolate dá energia?',
    'Tem registro na Anvisa?', 'Ver os produtos', 'Posso falar com uma pessoa?', 'Obrigada!', 'O que tem no pacote de 3 mil?', 'Vocês não enviam para o Acre?', 'tem lactose no latte?', 'Vou pensar', 'Você é um robô?'];
  for (const q of preguntas.slice(0, Number(process.argv[i + 1]) || undefined)) {
    const r = await turno(q, [{ role: 'user', content: 'Oi' }, { role: 'assistant', content: 'Olá, Mariana! Sou o Queswa, o assistente on-line de *Luis Cabrejo*. Por onde você quer começar?' }]);
    console.log(`\n── ${q}\n${r.texto}\n   [${r.nodo}]${r.aviso ? ` ${r.aviso.motivo}: ${r.aviso.resumen}` : ''} ${JSON.stringify(r.consumo?.map((c) => [c.entrada, c.cache_lectura, c.cache_escritura, c.salida]))}`);
  }
}
console.log(mal ? `\n❌ ${mal} fallan` : '\n✅ Todo pasa');
