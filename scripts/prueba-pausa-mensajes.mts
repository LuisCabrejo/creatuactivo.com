/**
 * Copyright © 2026 CreaTuActivo.com
 *
 * 1.3857 · ¿La puerta de la pausa abre con lo que debe, y solo con eso?
 *
 *   npx tsx scripts/prueba-pausa-mensajes.mts      (exit 1 si algo falla)
 *
 * No llama a Anthropic ni a la base: son los detectores y los textos aprobados.
 * Los typos de las llaves viven en scripts/prueba-typos.mts.
 * Módulo → src/lib/wa-pausa-mensajes.ts
 */
import {
  pedidoDePausa, pideReanudar, detiene, textoPausaRecordatorios, textoPausaTodo, textoPausaProspecto, textoReanudar,
  llaveTelefono, primerNombre,
} from '../src/lib/wa-pausa-mensajes.ts';
import { socioPideEquipo } from '../src/lib/wa-socio-pide-equipo.ts';

let fallos = 0;
function ver(ok: boolean, etiqueta: string, detalle = '') {
  if (!ok) fallos++;
  console.log(`${ok ? '✅' : '❌'} ${etiqueta}${detalle ? `  → ${detalle}` : ''}`);
}

console.log('— Pausa de los recordatorios —');
for (const t of [
  'No me manden más los mensajes de los lunes',
  'no quiero más recordatorios',
  'Ya no quiero recibir los recordatorios',
  'quíteme los recordatorios por favor',
  'desactive los mensajes de los jueves',
  'dejen de mandarme los recordatorios',
  'No me envíe más mensajes de los lunes y los jueves',
  'basta de recordatorios',
  'cancelar los recordatorios',
  'No quiero recibir más el mensaje de los lunes',
]) ver(pedidoDePausa(t) === 'recordatorios', `«${t}»`, String(pedidoDePausa(t)));

console.log('\n— Pausa de todo —');
for (const t of [
  'STOP',
  'Stop',
  'stop por favor',
  'Dejen de escribirme',
  'deje de escribirme por favor',
  'No me escriban más',
  'no me escriba',
  'No me manden más mensajes',
  'no me envíen nada',
  'no quiero recibir más mensajes',
  'No deseo recibir mensajes',
  'no quiero que me escriban',
  'No quiero que me sigan escribiendo',
  'no me vuelvan a escribir',
  'cómo hago para dejar de recibir sus mensajes',
]) ver(pedidoDePausa(t) === 'todos', `«${t}»`, String(pedidoDePausa(t)));

console.log('\n— No es una pausa —');
for (const t of [
  'no',
  'ahora no',
  'no me interesa',
  'Dígale a mi prospecto que no le escribo más',
  'mi cliente no quiere que le manden nada',
  'Mi prospecto me dijo: no me escriban más',
  '¿Por qué ya no me mandan los mensajes de los lunes?',
  'No me han llegado los recordatorios',
  'ya no me mandan los recordatorios',
  'no me mande el catálogo todavía',
  'no me escriban por la noche que estoy trabajando, mejor mañana',
  'redácteme un mensaje para mi prospecto',
  'quiero salirme de queswa',
  '¿qué le digo a un cliente que no quiere recibir mensajes?',
  'stop loss',
]) ver(pedidoDePausa(t) === null, `«${t}»`, String(pedidoDePausa(t)));

console.log('\n— «Quiero salirme» sigue siendo el 2.228 —');
ver(socioPideEquipo('quiero salirme de queswa', '')?.motivo === 'salida', '«quiero salirme de queswa» → 2.228 salida');
ver(pedidoDePausa('cómo me doy de baja') === null, '«cómo me doy de baja» no es pausa (es 2.228)');

console.log('\n— La vuelta —');
for (const t of ['actívelos', 'Actívelos por favor', 'reactívelos', 'quiero volver a recibir los mensajes', 'vuelvan a mandarme los recordatorios', 'active los recordatorios', 'ya me pueden escribir'])
  ver(pideReanudar(t), `«${t}»`);
for (const t of ['active el kit', 'mi socio quiere volver a recibir los mensajes', 'hola', 'sí'])
  ver(!pideReanudar(t), `no: «${t}»`);

console.log('\n— Qué detiene cada nivel —');
ver(detiene('recordatorios', 'recordatorio') && !detiene('recordatorios', 'aviso'), 'recordatorios: detiene el lunes, no el aviso de prospecto');
ver(detiene('todos', 'recordatorio') && detiene('todos', 'aviso'), 'todos: detiene los dos');
ver(!detiene(null, 'recordatorio') && !detiene(undefined, 'aviso'), 'sin pausa: nada');

console.log('\n— Los textos aprobados (30 nov 2026) —');
ver(textoPausaRecordatorios('maría') === 'Hecho, María. No le vuelvo a enviar los recordatorios de los lunes y los jueves. Cuando quiera retomarlos, me escribe «actívelos».', 'pausa de recordatorios');
ver(textoPausaTodo('JUAN') === 'Hecho, Juan. Desde ahora le escribo solo cuando usted me escriba. A quien le escriba por su enlace lo sigue viendo en su Centro de Mando, en queswa.app. Cuando quiera volver a recibir mis mensajes, me escribe «actívelos».', 'pausa de todo');
ver(textoReanudar('Luis') === 'Listo, Luis: sus mensajes vuelven a llegarle.', 'la vuelta');
ver(textoPausaProspecto('Constructor') === 'Hecho. Desde ahora le escribo solo cuando usted me escriba.', 'prospecto sin nombre de perfil');
ver(primerNombre('🌻') === '' && primerNombre('ana maría') === 'Ana', 'primer nombre: sin emoji, solo la primera palabra');

console.log('\n— El teléfono —');
ver(llaveTelefono('+57 320 341 5438') === llaveTelefono('3203415438') && llaveTelefono('573203415438') === '3203415438', 'tres formas, una llave');
ver(llaveTelefono('123') === null, 'número corto: sin llave');

console.log(`\n${fallos ? `🔴 ${fallos} fallo(s)` : '✅ Todo en verde'}`);
process.exit(fallos ? 1 : 0);
