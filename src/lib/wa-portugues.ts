/**
 * Copyright © 2026 CreaTuActivo.com
 * Todos los derechos reservados.
 *
 * 1.395 · Queswa atiende en portugués (Director, 17 dic 2026).
 *
 * El canal es una cadena de nodos con textos dictados en español, y el motor lee
 * un arsenal de Colombia. A quien escribía desde Brasil le contestaba en español,
 * en pesos y con productos que allá no existen. Este nodo atiende esos turnos
 * completos, con `queswa-brasil.ts`, y el webhook corta ahí: ningún nodo de abajo
 * ve el mensaje.
 *
 * Lo que no decide el modelo: la emergencia, la salud, quien pide que no le
 * escriban y el saludo de la llegada. Lo demás lo redacta con su doctrina, y
 * avisa a una persona con una herramienta, no con una promesa.
 *
 * ⚠️ No usa `wa-pedido.ts`: leería «3 em 1» como el de Colombia, en pesos.
 * Al socio lo atiende su nodo de siempre, en español: esto es solo del prospecto.
 * Prueba: npx tsx scripts/prueba-portugues.mts
 */

import Anthropic from '@anthropic-ai/sdk';
import { clienteParaPruebas, consumoDe, type Consumo } from '@/lib/consumo-anthropic';
import { MODELO_REDACCION } from '@/lib/modelo-redaccion';
import { paisDeContactoWA } from '@/lib/paises';
import { doctrinaBrasil, enlacesBR, totalBR } from '@/lib/queswa-brasil';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Supa = any;

// ─── ¿En qué idioma se atiende? ──────────────────────────────────────────────

const plano = (t: string) => t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

/** Palabras que existen en un idioma y no en el otro, o que nadie escribe igual. */
const SOLO_PT = /(?:^|[^\p{L}])(voc[eê]s?|vcs?|não|nao|obrigad[oa]|olá|oi|oie|bom dia|boa tarde|boa noite|tudo bem|quero saber mais|gostaria|preciso|preços?|quais|qual é|isso|também|tambem|meu|minha|estou|tô|sou|posso|então|entao|fazer|ganhar dinheiro com|trabalhar com|brasil(?:eir[oa])?|português|portugues|muito|uma|como funciona isso|caixas?|frete|cadastr\w+|apresentação|acabei|pedir pra|pra|com você|r\$)(?![\p{L}])/giu;
const SOLO_ES = /(?:^|[^\p{L}])(usted(?:es)?|hola|buen[oa]s (?:d[ií]as|tardes|noches)|gracias|quiero|quisiera|cu[aá]nto cuesta|cu[aá]nto vale|precios?|del|c[oó]mo|qu[eé]|cu[aá]l(?:es)?|soy|estoy|puedo|necesito|tambi[eé]n|muy|el|los|las|una|y|pero|mucho|hacer|ganar|dinero|es|informaci[oó]n|env[ií]o|yo|se puede|espa[nñ]ol)(?![\p{L}])/giu;
const LETRAS_PT = /[ãõ]|ç|lh(?=[aeiou])|nh(?=[aeo])|ê|ô/i;

/** El texto que escribe el enlace o el botón, no la persona: no dice en qué idioma habla. */
const PRELLENADO = /vengo del? (?:enlace|cat[aá]logo|video|v[ií]deo|sistema)|vengo de creatuactivo|ref:|^\s*hola,? queswa[.!]?\s*$/i;

export type Idioma = 'pt' | 'es' | null;

export function idiomaDe(texto: string): Idioma {
  const t = texto.replace(/https?:\/\/\S+/g, ' ');
  const pt = (t.match(SOLO_PT) ?? []).length + (LETRAS_PT.test(t) ? 1 : 0);
  const es = (t.match(SOLO_ES) ?? []).length + (/[ñ¿¡]/.test(t) ? 1 : 0);
  if (pt > es) return 'pt';
  if (es > pt) return 'es';
  return null;
}

/**
 * ¿Este turno se atiende en portugués?
 * Manda lo que la persona escribe. Si no alcanza a decirlo («ok», «3 em 1»), lo
 * que ya se sabía de ella; y si no se sabía nada, el país de su número.
 */
export function atiendeEnPortugues(args: { contacto: string; texto: string; guardado?: string | null }): boolean {
  const desdeBrasil = paisDeContactoWA(args.contacto) === 'BR';
  const visto = PRELLENADO.test(args.texto) ? null : idiomaDe(args.texto);
  if (visto === 'pt') {
    // Fuera de Brasil, una sola palabra parecida no cambia el idioma de quien ya habla español.
    return desdeBrasil || args.guardado === 'pt' || (args.texto.match(SOLO_PT) ?? []).length >= 2
      || /voc[eê]|não|obrigad|portugu[eê]s/i.test(args.texto) || /^\s*(olá|oi)\b/i.test(args.texto);
  }
  if (visto === 'es') {
    // «Quiero» o «el» sueltos se cuelan en un portugués rápido: hacen falta dos señas.
    return (desdeBrasil || args.guardado === 'pt') && (args.texto.match(SOLO_ES) ?? []).length < 2 && args.guardado !== 'es';
  }
  if (args.guardado === 'pt') return true;
  if (args.guardado === 'es') return false;
  return desdeBrasil;
}

// ─── Lo que no decide el modelo ──────────────────────────────────────────────

const RE_EMERGENCIA = /\b(me matar|suicid\w*|tirar (a )?minha vida|acabar com (a )?minha vida|nao quero mais viver|infart\w*|avc|derrame|nao consigo respirar|falta de ar (forte|agora)|desmai(ou|ei|ando)|convuls\w*|overdose|sangr(ando|amento) muito|dor (forte )?no peito)\b/;
export const EMERGENCIA_PT = 'O que você me conta precisa de ajuda agora, e não por aqui. Ligue para o SAMU no *192*; a ligação é gratuita e atende 24 horas. Se estiver passando por um momento muito difícil, o CVV atende no *188*, também gratuito e a toda hora. Se puder, peça a alguém que fique com você.';

const RE_SALUD = /\b(diabet\w*|glicemi\w*|glicose|pressao (alta|baixa|arterial)|hipertens\w*|cancer\w*|tumor\w*|quimio\w*|gravid\w*|gestante\w*|amament\w*|colesterol|triglicer\w*|ansiedade|depress(ao|ivo|iva)|insonia|gastrit\w*|refluxo|ulcera|artrit\w*|artrose|fibromialg\w*|lupus|tireoid\w*|hipotireoid\w*|doencas?|doente|enfermidades?|remedios?|medicament\w*|tratamentos?|curar?|curam|emagrec\w*|perder peso|perda de peso|imunidade|celiac\w*|alergic\w*|alergia|rins|renal|figado|cardiac\w*|coracao|enxaqueca|dor(es)? (de|na|no|nas|nos)|faz(em)? bem (para a |pra |a |à )?saude|faz(em)? mal|benefici\w+ (para a|pra|a|da|de) saude|propriedades medicinais|medicinal|bom para a saude|boa para a saude|efeitos? colatera\w*|contraindica\w*|potencia sexual|impotencia|autis\w*|alzheimer|parkinson)\b/;
export const SALUD_PT = 'Sobre saúde eu não posso orientar você, nem dizer que um produto ajuda ou que pode ser tomado num caso específico: são bebidas, não remédios. Quem responde isso é o seu médico, que conhece a sua história.\n\nO que eu posso passar é a lista de ingredientes de cada produto, para você mostrar na consulta. Quer que eu envie?';
export const SALUD_PT_OUTRA_VEZ = 'Nisso continua valendo o que eu disse: quem responde é o seu médico. Com os ingredientes, os preços ou como funciona, eu ajudo você por aqui.';

const RE_PARAR = /^\s*(stop|parar|pare|sair|cancelar)\s*[.!]*\s*$|\b((nao|par[ae]m? de|deix[ea]m? de) (me )?(mand\w+|escrev\w+|envi\w+)( mais)?( mais)? ?(mensage\w+)?|nao quero (mais )?receber (mais )?(mensage\w+|nada)|me tir\w+ da lista|nao me (mand\w+|escrev\w+|envi\w+|chame\w*))\b/;
// «não envia para Manaus?» y «vocês não mandam foto?» son preguntas, no una pausa.
const esParar = (p: string) => RE_PARAR.test(p) && !/\?/.test(p) && (!/\bnao (mand|envi|escrev)\w+/.test(p) || /\b(mais|mensage\w+|nao me)\b/.test(p));
const PARAR_PT = 'Feito. A partir de agora só escrevo quando você me escrever.';

/** Lo que el borrador no puede decir. Si aparece, se reescribe una vez; si insiste, sale el texto seguro. */
const RE_PROHIBIDO = /\b(imunidade|antioxidant\w*|anti-?inflamat\w*|emagrec\w*|bem-estar|mais (energia|disposicao|foco)|da energia|melhora (o|a|seu|sua) (humor|sono|saude|digestao|pele)|faz bem|saudave(l|is)|renda passiva|liberdade financeira|renda garantida|ganhos? garantid\w+|enriquec\w+)\b|\bchave pix (e|eh|:)/;
/** Nombrar lo que no hay está bien («não há renda garantida»); la frase con negación no cuenta. */
export function diceLoProhibido(texto: string): string | null {
  for (const frase of plano(texto).split(/(?<=[.!?\n])\s+/)) {
    const m = frase.match(RE_PROHIBIDO);
    if (m && !/\b(nao|nem|nunca|sem|nenhum\w*)\b/.test(frase)) return m[0];
  }
  return null;
}

// ─── El saludo de la llegada ─────────────────────────────────────────────────

const SOLO_SALUDO = /^\s*(oi+e?|ola|opa|e ai|bom dia|boa tarde|boa noite|hola|hello|hi|tudo bem|tudo bom|blz|queswa|[\s,.!?👋🙂😊])+\s*$/iu;
export const BOTONES_PT = [
  { id: 'pt_como_funciona', title: 'Como funciona' },
  { id: 'pt_como_se_ganha', title: 'Como se ganha' },
  { id: 'pt_produtos', title: 'Ver os produtos' },
];
const primeiro = (n?: string | null) => {
  const p = (n ?? '').trim().split(/\s+/)[0] ?? '';
  return /^\p{L}{2,}$/u.test(p) && !/^constructor$/i.test(p) ? p[0].toUpperCase() + p.slice(1).toLowerCase() : '';
};

export function saludoPT(nome?: string | null, socio?: string | null): string {
  const n = primeiro(nome);
  return `Olá${n ? `, ${n}` : ''}! Que bom ter você por aqui. Sou o Queswa, o assistente on-line ${socio ? `de *${socio}*` : 'da CreaTuActivo'}.\n\nEu explico, com calma, como ser dono de um sistema de distribuição que cabe no seu celular, e tiro as suas dúvidas a qualquer hora.\n\nPor onde você quer começar?`;
}

// ─── El turno ────────────────────────────────────────────────────────────────

export interface AvisoPT { motivo: 'pedido' | 'comecar' | 'pessoa'; resumen: string }
export interface TurnoPT {
  texto: string;
  nodo: string;
  botones?: { id: string; title: string }[];
  pausar?: boolean;
  aviso?: AvisoPT;
  consumo?: Consumo[];
}

const HERRAMIENTA: Anthropic.Tool = {
  name: 'avisar_distribuidor',
  description: 'Avisa de verdade a la persona que atiende (el distribuidor, o el equipo) que debe escribirle a este contacto. Se usa antes de decir que se avisó.',
  input_schema: {
    type: 'object',
    properties: {
      motivo: { type: 'string', enum: ['pedido', 'comecar', 'pessoa'] },
      resumen: { type: 'string', description: 'EN ESPAÑOL, máximo 140 caracteres, para el distribuidor: qué quiere, con productos, cantidades, ciudad y estado si los dijo.' },
    },
    required: ['motivo', 'resumen'],
  },
};

const CALCULAR: Anthropic.Tool = {
  name: 'calcular_total',
  description: 'Calcula o total de um pedido de caixas avulsas num estado do Brasil. Use sempre que houver duas ou mais caixas; nunca some de cabeça.',
  input_schema: {
    type: 'object',
    properties: {
      estado: { type: 'string', description: 'Sigla do estado, por exemplo PR.' },
      cafe: { type: 'integer', description: 'Caixas de 3 em 1, Clássico e Latte, somadas (têm o mesmo preço).' },
      chocolate: { type: 'integer', description: 'Caixas de Chocolate.' },
    },
    required: ['estado', 'cafe', 'chocolate'],
  },
};

let _cliente: Anthropic | null = null;
function cliente(): Anthropic {
  if (process.env.WA_DRY_RUN === '1') { const p = clienteParaPruebas(); if (p) return p; }
  return (_cliente ??= new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY, timeout: 45_000, maxRetries: 2 }));
}

export type Mensaje = { role: 'user' | 'assistant'; content: string };

/** Los últimos turnos, alternados y empezando por la persona, como los pide la API. */
export async function historialDe(supabase: Supa, fingerprint: string): Promise<{ mensajes: Mensaje[]; avisado: boolean }> {
  const { data, error } = await supabase
    .from('nexus_conversations').select('messages, metadata')
    .eq('fingerprint_id', fingerprint).order('created_at', { ascending: false }).limit(12);
  if (error) console.error('❌ [WA Portugués] No se pudo leer el historial:', error.message);
  const salida: Mensaje[] = [];
  for (const fila of (data ?? []).reverse()) {
    for (const m of (fila.messages ?? []) as Mensaje[]) {
      const content = String(m.content ?? '').trim();
      if (!content || (m.role !== 'user' && m.role !== 'assistant')) continue;
      const ultimo = salida[salida.length - 1];
      if (ultimo?.role === m.role) ultimo.content += `\n\n${content}`;
      else if (salida.length || m.role === 'user') salida.push({ role: m.role, content });
    }
  }
  // El historial no muestra que la herramienta ya se usó: sin esta seña, un «ok»
  // volvía a avisar el mismo pedido (ensayo del 17 dic 2026).
  const avisado = (data ?? []).some((f: { metadata?: unknown }) => /1\.395 pt: aviso /.test(JSON.stringify(f.metadata ?? {})));
  return { mensajes: salida, avisado };
}

const SOLO_CORTESIA = /^\s*(ok(ay)?|ta( bom)?|certo|beleza|blz|perfeito|otimo|legal|sim?|isso|show|combinado|obrigad[oa]|valeu|vlw|muito|por favor|[\s,.!👍🙏😊🙂❤️])+\s*$/u;
const RE_PROMETE_AVISO = /\b(ja avisei|avisei|vou avisar|acabei de avisar|aviso (o|a) |(vai|ira) (te |lhe )?(escrever|entrar em contato|chamar|falar com voce))/;

export async function turnoEnPortugues(args: {
  texto: string;
  historial: Mensaje[];
  primerContacto: boolean;
  /** Ya se avisó a una persona en los últimos turnos. */
  avisado?: boolean;
  nome?: string | null;
  socio?: { nombre?: string | null; slug?: string | null } | null;
}): Promise<TurnoPT> {
  const { texto, historial, primerContacto, avisado, nome, socio } = args;
  const p = plano(texto);

  if (RE_EMERGENCIA.test(p)) return { texto: EMERGENCIA_PT, nodo: '1.395 pt: emergencia' };
  if (esParar(p)) return { texto: PARAR_PT, nodo: '1.395 pt: pidió no recibir mensajes', pausar: true };
  if (RE_SALUD.test(p)) {
    const dicho = historial.some((m) => m.role === 'assistant' && m.content.includes('Sobre saúde eu não posso orientar'));
    return { texto: dicho ? SALUD_PT_OUTRA_VEZ : SALUD_PT, nodo: '1.395 pt: salud' };
  }
  if (primerContacto && (SOLO_SALUDO.test(p) || PRELLENADO.test(texto))) {
    return { texto: saludoPT(nome, socio?.nombre), nodo: '1.395 pt: llegada', botones: BOTONES_PT };
  }

  const nomeSocio = socio?.nombre?.trim() || null;
  const system = doctrinaBrasil({ socio: nomeSocio, nome, enlaces: enlacesBR(socio?.slug) });
  const messages: Anthropic.MessageParam[] = [...historial];
  const anterior = messages[messages.length - 1];
  if (anterior?.role === 'user') messages.pop();
  messages.push({ role: 'user', content: texto });

  const AVISADO = 'O aviso sobre o que esta pessoa já pediu FOI ENVIADO. Não avise de novo pelo mesmo assunto nem repita o resumo do pedido. Só use a ferramenta se AGORA ela pedir algo diferente: outro produto, outra quantidade, começar, ou falar com uma pessoa.';
  // Una cortesía después del aviso no puede disparar otro: se responde sin la herramienta.
  // Salvo que conteste una pregunta: «Quer que eu avise?» — «sim» sí la necesita.
  // (Un 👍 llega aquí como «Sí».)
  const ultimoDicho = [...historial].reverse().find((m) => m.role === 'assistant')?.content ?? '';
  const sinHerramienta = !!avisado && SOLO_CORTESIA.test(p) && !/\?[^?]{0,12}$/.test(ultimoDicho);

  const consumo: Consumo[] = [];
  let aviso: AvisoPT | undefined;
  const pedir = async (etapa: string) => {
    const r = await cliente().messages.create({
      model: MODELO_REDACCION, max_tokens: 700, temperature: 0.5,
      system: [{ type: 'text', text: system, cache_control: { type: 'ephemeral' } }, ...(avisado ? [{ type: 'text', text: AVISADO }] : [])] as Anthropic.TextBlockParam[],
      tools: [HERRAMIENTA, CALCULAR], ...(sinHerramienta ? { tool_choice: { type: 'none' as const } } : {}), messages,
    });
    consumo.push(consumoDe(etapa, MODELO_REDACCION, r.usage));
    return r;
  };
  const textoDe = (r: Anthropic.Message) => r.content.map((b) => (b.type === 'text' ? b.text : '')).join('').trim();

  let borrador = '';
  try {
    let r = await pedir('respuesta');
    borrador = textoDe(r);
    // Hasta tres vueltas: calcular, avisar y responder.
    for (let v = 0; v < 3 && r.stop_reason === 'tool_use'; v++) {
      const resultados = r.content.filter((b): b is Anthropic.ToolUseBlock => b.type === 'tool_use').map((uso) => {
        let content: string;
        if (uso.name === 'calcular_total') {
          const e = uso.input as { estado?: string; cafe?: number; chocolate?: number };
          content = totalBR({ estado: String(e.estado ?? ''), cafe: Number(e.cafe ?? 0), chocolate: Number(e.chocolate ?? 0) });
        } else {
          const e = uso.input as Partial<AvisoPT>;
          aviso = { motivo: e.motivo ?? 'pessoa', resumen: String(e.resumen ?? texto).slice(0, 160) };
          content = 'Aviso enviado. Não chame esta ferramenta de novo. Se foi um pedido, comece repetindo o que anotou (quantidades, produtos e total dos produtos).';
        }
        return { type: 'tool_result' as const, tool_use_id: uso.id, content: `${content} A pessoa ainda não viu nada do que você escreveu neste turno: a próxima mensagem é a única que ela recebe, e tem que responder ao que ela perguntou.` };
      });
      messages.push({ role: 'assistant', content: r.content }, { role: 'user', content: resultados });
      r = await pedir('tras_herramienta');
      borrador = textoDe(r) || borrador;
    }
    const malo = diceLoProhibido(borrador);
    if (malo) {
      console.warn(`⛔ [WA Portugués] El borrador decía «${malo}» — se reescribe`);
      messages.push({ role: 'assistant', content: borrador });
      messages.push({ role: 'user', content: `[Nota interna, não é da pessoa] A resposta não pode dizer «${malo}». Reescreva a mensagem inteira sem essa ideia, e devolva só a mensagem.` });
      const r2 = textoDe(await pedir('reescritura'));
      borrador = r2 && !diceLoProhibido(r2) ? r2 : '';
    }
  } catch (err) {
    console.error('❌ [WA Portugués] El modelo no respondió:', err instanceof Error ? err.message : err);
    borrador = '';
  }

  const quien = primeiro(nomeSocio) || 'alguém da equipe';
  if (!borrador) {
    aviso ??= { motivo: 'pessoa', resumen: `Queswa no pudo responderle. Escribió: «${texto.slice(0, 100)}»` };
    return { texto: `Quero responder isso direito. Já avisei ${nomeSocio ? primeiro(nomeSocio) : 'a equipe'}, e ${quien} vai escrever para você por aqui.`, nodo: '1.395 pt: respaldo', aviso, consumo };
  }
  // Si prometió el aviso sin usar la herramienta, el aviso sale igual.
  if (!aviso && !avisado && RE_PROMETE_AVISO.test(plano(borrador)) && !/\?\s*$/.test(borrador)) aviso = { motivo: 'pessoa', resumen: texto.slice(0, 160) };
  return { texto: borrador.replace(/\*\*(.+?)\*\*/g, '*$1*'), nodo: `1.395 pt${aviso ? `: aviso ${aviso.motivo}` : ''}`, aviso, consumo };
}

// ─── Cuando no hay texto que leer ────────────────────────────────────────────

export const AUDIO_ILEGIBLE_PT = 'Desculpe, não consegui ouvir bem o seu áudio. Pode me escrever em uma mensagem?';
export const NO_PROCESABLE_PT = 'Recebi a sua mensagem, mas por aqui só consigo ler texto e ouvir áudios. Pode me contar em uma mensagem do que se trata?';
export const esBrasil = (contacto: string) => paisDeContactoWA(contacto) === 'BR';
