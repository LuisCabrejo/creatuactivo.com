/**
 * Copyright © 2026 CreaTuActivo.com
 *
 * ¿Los detectores de ENTRADA aguantan un dedo torpe?
 *
 *   npx tsx scripts/prueba-typos.mts            (exit 1 si EMPEORA)
 *   npx tsx scripts/prueba-typos.mts --detalle  (lista cada deformación)
 *
 * ── POR QUÉ ES UNA LÍNEA BASE Y NO UN APROBADO/FALLIDO ───────────────────────
 *
 * La primera corrida midió **28 deformaciones** que rompen un detector, en 8 de
 * 11 casos. Exigirlos todos hoy dejaría la batería roja desde el primer día, y
 * una batería que siempre falla no la mira nadie. Así que registra el estado que
 * hay y **falla solo si aumenta**: el día que alguien escriba un patrón nuevo
 * que no tolera un typo, esta prueba lo caza en el mismo commit — que es
 * exactamente lo que no pasó con `aimgane` ni con `Redácta`.
 *
 * ⚠️ Al arreglar un detector, BAJE su número aquí. El tope no se sube nunca sin
 * una razón escrita al lado: subirlo es aceptar que una persona reciba silencio
 * por una letra.
 *
 * El generador y su fundamento → scripts/lib/typos.mts
 */
import { config } from 'dotenv'; config({ path: '.env.local' });
import { typosQueRompen } from './lib/typos.mts';
import { pideImagen, detectarProducto, detectarFamilia } from '../src/lib/wa-productos.ts';
import { pideLaEstrategia, detectarPidePieza, declaraPerfil, RE_PREGUNTA_EMPRESA_GANO, RE_PREGUNTA_ES_MULTINIVEL, RE_COMPARA_CON_MULTINIVEL, siFueraDeLugar, RE_OBJECION_PRESUPUESTO, RE_YA_SE_INSCRIBIO, preguntaCuantoCubreLaCompra, preguntaPorModoWaze, RE_TENGO_CODIGO, RE_ACTIVO_EN_GANO, RE_CAMBIO_DE_EQUIPO } from '../src/lib/queswa-conductor.ts';
import { mencionaElReto, preguntaPorElVideoReciente } from '../src/lib/puerta-reto.ts';
import { preguntaPorCostoDeTecnologia } from '../src/lib/puerta-costo-tecnologia.ts';
import { preguntaPorPlataParaEmpezar } from '../src/lib/puerta-plata-para-empezar.ts';
import { preguntaPorTiempoDeResultados } from '../src/lib/puerta-tiempo-resultados.ts';
import { preguntaPorLaMaquinaDeVentas } from '../src/lib/puerta-maquina-ventas.ts';
import { preguntaPorQueConUstedes } from '../src/lib/puerta-otro-equipo.ts';
import { paqueteParaNivelesSocio, pasoNivelesSocio } from '../src/lib/wa-simulador.ts';
import { detectarPideAcceso, detectarDistribuidorQuiereActivarse } from '../src/lib/wa-activacion-distribuidor.ts';
// ⚠️ `wa-onboarding` se importa con require: tsx lo compila como CommonJS y el
// lexer de Node se detiene en la «ñ» de `notificarDueño`, así que todo export
// posterior en orden alfabético «no existe» para un import con llaves.
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { pideEnlaceCatalogo, pideRedaccion, detectarPideFuncionDashboard, esSoloAgradecimiento } = require('../src/lib/wa-onboarding.ts') as typeof import('../src/lib/wa-onboarding.ts');
import { esAceptacion, detectarPidePersona, detectarPreguntaCharla, detectarIntencionCompra, detectarPreguntaEnvio, detectarSocioPideSede } from '../src/lib/wa-pedido.ts';
import { RE_ACEPTACION_PELADA, RE_VOLICION } from '../src/lib/wa-radicacion.ts';
import { afirmacionComoSi } from '../src/lib/texto-normalizar.ts';
import { paisDeLaPregunta } from '../src/lib/candados-por-pais.ts';
import { rechazaElGen5 } from '../src/lib/rechaza-gen5.ts';
import { detectarSocioNoEntraReunion, detectarSocioQuiereSalir, detectarSocioPidePersona } from '../src/lib/wa-socio-pide-equipo.ts';
import { socioPreguntaComoInstalar } from '../src/lib/wa-socio-app.ts';
import { pedidoDePausa, pideReanudar } from '../src/lib/wa-pausa-mensajes.ts';
import { esSoloSaludo, vieneDelVideoComoFunciona, vieneDelVideoDoceNiveles, videoDeReelVisto, niegaHaberVistoVideo } from '../src/lib/wa-apertura.ts';

// El patrón de la gerente del hogar vive en `patrones_inicial` de route.ts (el
// benchmark del clasificador solo lee literales de ahí); se lee por su comentario.
import { readFileSync } from 'node:fs';
const RE_HOGAR = (() => {
  const m = readFileSync('src/app/api/nexus/route.ts', 'utf8')
    .match(/PERFIL_03 — gerente del hogar[\s\S]*?\n\s*\/((?:[^/\\\n]|\\.)+)\/([gimsuy]*)\s*,/);
  if (!m) throw new Error('No se encontró el patrón PERFIL_03 en route.ts');
  return new RegExp(m[1], m[2]);
})();

// Las puertas de DUDAS_01 y WHY_05 también viven inline en route.ts (4 dic 2026):
// se leen del fuente, como RE_HOGAR.
const RUTA_SRC = readFileSync('src/app/api/nexus/route.ts', 'utf8');
const RE_DUDAS = (() => {
  const m = RUTA_SRC.match(/porque: 'manifiesta dudas sin tema',[\s\S]*?\n\s*cuando: \/((?:[^/\\\n]|\\.)+)\/([gimsuy]*),/);
  if (!m) throw new Error('No se encontró la puerta de DUDAS_01 en route.ts');
  return new RegExp(m[1], m[2]);
})();
const RE_POR_QUE = (() => {
  const m = RUTA_SRC.match(/const RE_PREGUNTA_POR_QUE = \/((?:[^/\\\n]|\\.)+)\/([gimsuy]*);/);
  if (!m) throw new Error('No se encontró RE_PREGUNTA_POR_QUE en route.ts');
  return new RegExp(m[1], m[2]);
})();

const DETALLE = process.argv.includes('--detalle');

/** `tope` = deformaciones que hoy rompen el detector. Se BAJA al arreglarlo. */
const CASOS: { nombre: string; fn: (t: string) => unknown; frase: string; llaves: string[]; tope: number; nota?: string }[] = [
  // Los dos que fallaron con personas reales van primero.
  { nombre: 'pideImagen · portafolio', fn: pideImagen, frase: 'dame una imagen de todos los productos', llaves: ['imagen', 'productos'], tope: 0,
    nota: 'el «aimgane» del Director (12 sep) — arreglado con distancia de edición' },
  { nombre: 'pideImagen · foto',       fn: pideImagen, frase: 'quiero la foto del ganocafe', llaves: ['foto'], tope: 1 },
  { nombre: 'detectarProducto · cordygold', fn: detectarProducto, frase: 'cuánto cuesta el cordygold', llaves: ['cordygold'], tope: 0,
    nota: 'arreglado el 12 sep con una segunda pasada por distancia' },
  { nombre: 'detectarProducto · ganocafe',  fn: detectarProducto, frase: 'precio del ganocafe 3 en 1', llaves: ['ganocafe'], tope: 0 },
  { nombre: 'detectarFamilia · bebidas',    fn: detectarFamilia,  frase: 'muéstreme las bebidas', llaves: ['bebidas'], tope: 3 },
  { nombre: 'detectarFamilia · portafolio', fn: detectarFamilia,  frase: 'muéstreme todos los productos', llaves: ['productos'], tope: 3 },
  { nombre: 'detectarPidePieza',       fn: detectarPidePieza,     frase: 'hazme un video para instagram', llaves: ['video', 'hazme'], tope: 7,
    nota: 'el «Redácta» de Patricia (11 sep) sí está cubierto; el verbo y el sustantivo, no' },
  { nombre: 'pideEnlaceCatalogo',      fn: pideEnlaceCatalogo,    frase: 'mándame el catálogo', llaves: ['catálogo'], tope: 0,
    nota: '«Catalago» de Sidney (29 oct): desde el 5 nov, distancia de edición ≤ 2 a «catalogo» (`mencionaCatalogo`)' },
  { nombre: 'pideRedaccion · invitación', fn: pideRedaccion, frase: 'haga una invitación para mirar el catálogo', llaves: ['haga', 'invitación'], tope: 0,
    nota: 'el pedido de redacción que nombra el catálogo no recibe el enlace solo (25 nov, web; auditoría del 29 nov)' },
  { nombre: 'pideRedaccion · invite a', fn: pideRedaccion, frase: 'invite a un distribuidor a ver el catálogo', llaves: ['invite'], tope: 0 },
  { nombre: 'esAceptacion',            fn: esAceptacion,          frase: 'sí, claro', llaves: ['claro'], tope: 0 },
  { nombre: 'volición · me quiero registrar', fn: (t) => RE_VOLICION.test(t), frase: 'me quiero registrar', llaves: ['quiero', 'registrar'], tope: 1,
    nota: 'el «Me quiero registrar» de Ruth (11 nov) no abrió el cierre: el pronombre iba antes del verbo (29 nov 2026); queda «rgeistrar»' },
  { nombre: 'aceptación pelada · porfavor', fn: (t) => RE_ACEPTACION_PELADA.test(t.trim()), frase: 'si porfavor', llaves: ['porfavor'], tope: 4,
    nota: 'el «Si porfavor» de Isabella (22 sep) cayó al CQR y recibió la tabla de suplementos — la cola `por\\s?fa[a-z]*` cubre porfa/porfavor/por favor; misma cola en `_aceptacionPelada` de route.ts' },
  { nombre: 'esSoloAgradecimiento', fn: esSoloAgradecimiento, frase: 'muchas gracias', llaves: ['gracias', 'muchas'], tope: 6,
    nota: 'nodo 1.393: el socio que agradece recibe una cortesía, no una tarea (6 oct 2026)' },
  { nombre: 'preguntaPorModoWaze', fn: preguntaPorModoWaze, frase: 'qué es el modo waze', llaves: ['waze', 'modo'], tope: 3,
    nota: 'nodos 1.392 (socio) y 2.235 (prospecto), 5 oct 2026' },
  { nombre: 'detectarPideFuncionDashboard', fn: detectarPideFuncionDashboard, frase: 'redáctame un mensaje para dueños de restaurantes', llaves: ['redáctame', 'restaurantes'], tope: 3,
    nota: 'el mensaje para un NEGOCIO va al Centro de Mando; el de una persona se queda (16 sep 2026)' },
  { nombre: 'esSoloSaludo',            fn: esSoloSaludo,          frase: 'buenas tardes', llaves: ['buenas'], tope: 4,
    nota: 'un saludo mal escrito se va al motor en vez de recibir la apertura con botones' },
  { nombre: 'declaraPerfil · empresario', fn: declaraPerfil, frase: 'ya tengo un negocio propio y me va bien', llaves: ['negocio'], tope: 0,
    nota: 'si no dispara, al empresario le sale la respuesta escrita para quien no tiene negocio (23 sep 2026)' },
  { nombre: 'declaraPerfil · freelance',  fn: declaraPerfil, frase: 'soy independiente, para qué me sirve', llaves: ['independiente'], tope: 0 },
  { nombre: 'mencionaElReto',          fn: mencionaElReto,        frase: 'cómo va el reto de Luis', llaves: ['reto'], tope: 0 },
  { nombre: 'preguntaPorElVideoReciente', fn: preguntaPorElVideoReciente, frase: 'vi su último video', llaves: ['último', 'video'], tope: 0,
    nota: '30 oct 2026: los videos del reto salieron del prompt; «su último video» va al más reciente (RETO_MAS_RECIENTE)' },
  { nombre: 'preguntaPorCostoDeTecnologia', fn: preguntaPorCostoDeTecnologia, frase: 'cuánto cuesta queswa', llaves: ['cuesta', 'queswa'], tope: 0 },
  { nombre: 'preguntaPorCostoDeTecnologia · tecnología', fn: preguntaPorCostoDeTecnologia, frase: 'la tecnología tiene costo', llaves: ['tecnología', 'costo'], tope: 0 },
  { nombre: 'preguntaPorPlataParaEmpezar', fn: preguntaPorPlataParaEmpezar, frase: 'con cuánta plata se arranca', llaves: ['plata', 'arranca'], tope: 0,
    nota: '20 oct 2026: «¿con qué plata?», del video del día 43, abre FREQ_03' },
  { nombre: 'preguntaPorTiempoDeResultados', fn: preguntaPorTiempoDeResultados, frase: 'en cuánto tiempo se ven resultados en el negocio', llaves: ['tiempo', 'resultados', 'negocio'], tope: 9,
    nota: '20 oct 2026: la pregunta de negocio no cae en la ficha de producto FAQ_02 (salud)' },
  { nombre: 'preguntaPorLaMaquinaDeVentas', fn: preguntaPorLaMaquinaDeVentas, frase: 'qué es la máquina de ventas', llaves: ['máquina', 'ventas'], tope: 0 },
  { nombre: 'preguntaPorQueConUstedes', fn: preguntaPorQueConUstedes, frase: 'por qué con ustedes y no con otro equipo de gano', llaves: ['ustedes', 'otro', 'equipo'], tope: 0,
    nota: '2 nov 2026: abre FREQ_14 aunque nombre a Gano Excel, y el nodo 2.51 se le aparta' },
  { nombre: 'detectarPidePersona · reunión', fn: detectarPidePersona, frase: 'quiero una reunión para saber cómo iniciar', llaves: ['reunión', 'quiero'], tope: 1,
    nota: 'pedir una reunión es pedir una persona — el video del día 15 dice que Luis se reúne con interesados (21 sep 2026)' },
  { nombre: 'detectarPidePersona · comunicarme', fn: detectarPidePersona, frase: 'quiero comunicarme con la persona que publicó esto', llaves: ['comunicarme', 'persona'], tope: 0,
    nota: 'Leandra (20 nov 2026) preguntó así, recibió el slug del socio como «contacto» y al día siguiente compró' },
  { nombre: 'detectarPidePersona · me comunique', fn: detectarPidePersona, frase: 'necesito que me comunique con luis cabrejo', llaves: ['comunique'], tope: 0,
    nota: 'Edwin (16 nov 2026): el modelo escribió «le aviso al equipo» y no salió aviso' },
  { nombre: 'detectarPreguntaEnvio · demora', fn: detectarPreguntaEnvio, frase: 'cuánto se demora en llegar', llaves: ['demora', 'llegar'], tope: 4,
    nota: 'FREQ_36 (4 dic 2026): se escapaba y caía al modelo con Servientrega aunque escribieran desde Texas' },
  { nombre: 'detectarPreguntaEnvio · mandar', fn: detectarPreguntaEnvio, frase: 'me lo pueden mandar a Cali', llaves: ['mandar', 'pueden'], tope: 2 },
  { nombre: 'detectarPreguntaEnvio · días', fn: detectarPreguntaEnvio, frase: 'en cuántos días me llega', llaves: ['cuántos', 'días', 'llega'], tope: 5 },
  { nombre: 'detectarSocioPideSede', fn: detectarSocioPideSede, frase: 'dónde queda la oficina de Cali', llaves: ['oficina'], tope: 4,
    nota: '2.48s (5 dic 2026): las direcciones al socio, solo en queswa.app' },
  { nombre: 'paisDeLaPregunta · Perú', fn: paisDeLaPregunta, frase: 'hay oficina en Perú', llaves: ['Perú'], tope: 2,
    nota: 'FREQ_34 (5 dic 2026): quien pregunta por las oficinas de otro país recibe las de ese país' },
  { nombre: 'paisDeLaPregunta · México', fn: paisDeLaPregunta, frase: 'donde quedan las oficinas de México', llaves: ['México'], tope: 3 },
  { nombre: 'detectarPreguntaCharla',   fn: detectarPreguntaCharla, frase: 'dónde da esas charlas', llaves: ['charlas', 'dónde'], tope: 0,
    nota: 'las charlas de Luis: dónde viven y aviso al socio (21 sep 2026)' },
  { nombre: 'pregunta · ¿es multinivel?', fn: (t) => RE_PREGUNTA_ES_MULTINIVEL.test(t), frase: 'esto es multinivel o que', llaves: ['multinivel'], tope: 0,
    nota: '10 oct 2026: la puerta de FREQ_40 (el «sí» llano); tolera múltinivel, mulinivel, mlutinivel y mulltinivel' },
  { nombre: 'candado «Sí» · comparación', fn: (t) => siFueraDeLugar('Sí. Gano Excel distribuye…', t), frase: 'es diferente a un multinivel', llaves: ['diferente'], tope: 0,
    nota: '10 oct 2026: un candado que abre con «Sí.» no se dicta a quien compara (FREQ_40 ganaba «¿es diferente a un multinivel?»)' },
  { nombre: 'compara con el multinivel', fn: (t) => RE_COMPARA_CON_MULTINIVEL.test(t), frase: 'en que se diferencia de un multinivel', llaves: ['diferencia', 'multinivel'], tope: 0,
    nota: '10 oct 2026: la comparación con la categoría va a NET_01 («qué cambió»), no al «Sí.» de FREQ_40' },
  { nombre: 'pregunta empresa · gano excel', fn: (t) => RE_PREGUNTA_EMPRESA_GANO.test(t), frase: 'gano excel que es? que productos venden', llaves: ['excel'], tope: 0,
    nota: 'la mitad de empresa de la pregunta mixta antepone las credenciales al candado de WHY_PROD_01 (27 sep 2026); tolera exel/ecxel' },
  { nombre: 'vieneDelVideoComoFunciona', fn: vieneDelVideoComoFunciona, frase: 'Hola Queswa, vengo del enlace de luis-cabrejo. Ya vi el video de cómo funciona.', llaves: ['video', 'funciona'], tope: 7,
    nota: 'el texto lo pre-llena el enlace del reel (28 sep 2026); solo importa si la persona lo edita' },
  { nombre: 'vieneDelVideoDoceNiveles', fn: vieneDelVideoDoceNiveles, frase: 'Hola Queswa, vengo del enlace de luis-cabrejo. Ya vi el video de los 12 niveles.', llaves: ['video', 'niveles'], tope: 7,
    nota: 'ídem, enlace del reel de los 12 Niveles (28 sep 2026)' },
  { nombre: 'videoDeReelVisto · dinero', fn: (t) => videoDeReelVisto(t) === 'apertura_dinero', frase: 'Hola Queswa, vengo del enlace de luis-cabrejo. Ya vi el video de cómo entra el dinero.', llaves: ['video', 'dinero'], tope: 7,
    nota: 'lo pre-llena el enlace del reel (28 sep 2026); solo importa si la persona lo edita' },
  { nombre: 'niegaHaberVistoVideo', fn: niegaHaberVistoVideo, frase: 'no he visto el video', llaves: ['visto', 'video'], tope: 0,
    nota: 'tras llegar por un reel sin ver el video (28 sep 2026): «no lo he visto», «¿cuál video?»' },
  { nombre: 'videoDeReelVisto · rol', fn: (t) => videoDeReelVisto(t) === 'apertura_rol', frase: 'Hola Queswa, vengo del enlace de luis-cabrejo. Ya vi el video de qué debo hacer yo.', llaves: ['video', 'hacer'], tope: 7,
    nota: 'lo pre-llena el enlace del reel (28 sep 2026); solo importa si la persona lo edita' },
  { nombre: 'clasificador · ama de casa', fn: (t) => RE_HOGAR.test(t), frase: 'soy ama de casa', llaves: ['casa', 'ama'], tope: 0,
    nota: 'PERFIL_03 (28 sep 2026): sin patrón, el CQR la mandaba a WHY_01' },
  { nombre: 'clasificador · gerente del hogar', fn: (t) => RE_HOGAR.test(t), frase: 'soy gerente del hogar', llaves: ['hogar', 'gerente'], tope: 0 },
  { nombre: 'puerta DUDAS_01 · no me termina de convencer', fn: (t) => RE_DUDAS.test(t), frase: 'no me termina de convencer', llaves: ['termina', 'convencer'], tope: 8,
    nota: '4 dic 2026: sin puerta, la duda sin tema cae en OBJ_01 o TECNOLOGIA_01 con cualquier índice' },
  { nombre: 'puerta DUDAS_01 · me da desconfianza', fn: (t) => RE_DUDAS.test(t), frase: 'me da desconfianza', llaves: ['desconfianza'], tope: 4 },
  { nombre: 'puerta WHY_05 · qué saco yo', fn: (t) => RE_POR_QUE.test(t), frase: 'qué saco yo con esto', llaves: ['saco'], tope: 3,
    nota: '4 dic 2026: el vector pone a WHY_05 tercero o peor en la familia «qué gano yo»' },
  { nombre: 'objeción de presupuesto', fn: (t) => RE_OBJECION_PRESUPUESTO.test(t), frase: 'eso afecta mi presupuesto', llaves: ['presupuesto', 'afecta'], tope: 0,
    nota: 'la objeción baja el candado a material (Yesid, 29 sep 2026); si no dispara, se dicta «Claro que sí… ¿Le ayudo a abrir su código?»' },
  { nombre: 'detectarIntencionCompra · montar', fn: detectarIntencionCompra, frase: 'quiero montar un pedido', llaves: ['montar', 'pedido'], tope: 8,
    nota: 'Ru, 28 sep 2026: si no dispara, quien vino a comprar recibe el video del negocio y nadie avisa al socio' },
  { nombre: 'ya se inscribió antes → NET_02', fn: (t) => RE_YA_SE_INSCRIBIO.test(t), frase: 'me inscribí en una ocasión pero no desarrollé el negocio', llaves: ['inscribí', 'ocasión'], tope: 6,
    nota: 'Eduardo, 29 sep 2026: si no dispara, se le dicta «usted ya logró que su negocio funcione»' },
  { nombre: 'cuánto cubre la compra (2.50)', fn: preguntaCuantoCubreLaCompra, frase: 'cuánto tengo que vender para pagar mi caja', llaves: ['vender', 'pagar', 'caja'], tope: 8,
    nota: 'Yesid, 29 sep 2026: si no dispara, el modelo inventa los sobres y la regla del ingreso' },
  { nombre: 'niveles a la tarifa del paquete (2.221, socio)', fn: (t) => paqueteParaNivelesSocio(t, ''), frase: 'la misma tabla con el visionario', llaves: ['tabla', 'visionario'], tope: 3,
    nota: 'Miguel Barahona, 1 oct 2026: si no dispara, el modelo compone la tabla y el guardarraíl la bloquea' },
  { nombre: 'la estrategia → el video (2.34, prospecto)', fn: pideLaEstrategia, frase: 'qué estrategia tienen', llaves: ['estrategia', 'tienen'], tope: 0,
    nota: '8 oct 2026: «¿qué estrategia tienen?» abre el video de Los 12 Niveles (2.34, los dos canales)' },
  { nombre: 'la estrategia · cuál es (2.34)', fn: pideLaEstrategia, frase: 'cuál es la estrategia', llaves: ['estrategia', 'cuál'], tope: 0 },
  { nombre: 'la estrategia → el video (2.222, socio)', fn: (t) => pasoNivelesSocio(t, '', false) === 'video', frase: 'dame la estrategia de los doce niveles', llaves: ['estrategia', 'doce', 'niveles'], tope: 0,
    nota: 'el Director, 2 oct 2026: pidió la estrategia y recibió el texto compuesto en vez del video' },
  { nombre: 'la estrategia en detalle (2.223, socio)', fn: (t) => pasoNivelesSocio(t, '', false) === 'detalle', frase: 'los doce niveles en detalle', llaves: ['doce', 'niveles', 'detalle'], tope: 0 },
  { nombre: 'el socio pide su acceso (2.226)', fn: detectarPideAcceso, frase: 'mándeme el acceso a queswa.app', llaves: ['mándeme', 'acceso'], tope: 0,
    nota: 'Miguel Barahona, 3 oct 2026: si no dispara, el modelo compone que el equipo ya se lo envió' },
  { nombre: 'el socio pregunta cómo instalar la app (2.2291)', fn: socioPreguntaComoInstalar, frase: 'cómo descargo la aplicación en mi celular', llaves: ['descargo', 'aplicación'], tope: 0,
    nota: 'Ruth Mabilia, 9 dic 2026: si no dispara, el vector le sirve el fragmento del prospecto («el acceso le llega a su correo»)' },
  { nombre: 'distribuidor del socio quiere activarse (2.225)', fn: (t) => detectarDistribuidorQuiereActivarse(t, ''), frase: 'tiene código conmigo y quiere trabajar', llaves: ['código', 'conmigo', 'quiere'], tope: 0,
    nota: 'Carolina, 3 oct 2026: si no dispara, su distribuidora recibe la invitación de frío con el enlace de prospecto' },
  { nombre: 'ya tiene su código (2.51)', fn: (t) => RE_TENGO_CODIGO.test(t), frase: 'ya soy distribuidor, tengo mi codigo', llaves: ['tengo', 'codigo'], tope: 0,
    nota: 'Aldo Moller, 6 oct 2026: si no dispara, Queswa supone la compañía y le vende el paquete' },
  { nombre: 'activo en Gano con otro equipo (2.51a)', fn: (t) => RE_ACTIVO_EN_GANO.test(t), frase: 'estoy en gano con otro equipo', llaves: ['estoy', 'gano', 'equipo'], tope: 0 },
  { nombre: 'cambiarse de equipo (2.51c)', fn: (t) => RE_CAMBIO_DE_EQUIPO.test(t), frase: 'me puedo pasar a su equipo', llaves: ['puedo', 'pasar', 'equipo'], tope: 0,
    nota: 'si no dispara, el modelo compone la regla de traslado' },
  { nombre: 'detectarPidePersona · rechaza la IA', fn: detectarPidePersona, frase: 'no me gusta la inteligencia artificial', llaves: ['gusta', 'inteligencia', 'artificial'], tope: 4,
    nota: 'Jhoan, 17 oct 2026: «Sin IA» y «No me gusta la IA» recibieron productos y WHY_01, sin aviso a nadie; los 4 son la frase escrita entera, la gente escribe «IA»' },
  { nombre: 'el «sí» de otra forma · detállame', fn: (t) => esAceptacion(afirmacionComoSi(t)), frase: 'detállame', llaves: ['detállame'], tope: 1,
    nota: 'Adry, 23 oct 2026: «Detallame» a «¿Le detallo… el Visionario?» recibió «Es el mismo cálculo»' },
  { nombre: 'el «sí» de otra forma · muéstremelas', fn: (t) => esAceptacion(afirmacionComoSi(t)), frase: 'muéstremelas', llaves: ['muéstremelas'], tope: 1 },
  { nombre: 'el «sí» de otra forma · por favor', fn: (t) => esAceptacion(afirmacionComoSi(t)), frase: 'por favor', llaves: ['favor'], tope: 1,
    nota: 'el «Por favor...» de Jose (20 nov) cayó al buscador (29 nov 2026); queda «fvaor»' },
  { nombre: 'rechazaElGen5', fn: rechazaElGen5, frase: 'no me interesa el gen5', llaves: ['interesa', 'gen5'], tope: 2,
    nota: 'Faver (12 nov) rechazó el GEN5 y recibió su ejemplo (29 nov 2026); quedan «itneresa» y «gne5»' },
  // 2.228 El socio pide al equipo (Edwin, 16 nov 2026): sus tres mensajes, por voz.
  { nombre: 'socio no puede entrar a la reunión (2.228)', fn: detectarSocioNoEntraReunion, frase: 'no me deja ingresar a la reunión', llaves: ['deja', 'ingresar', 'reunión'], tope: 0,
    nota: 'Edwin, 16 nov 2026: tenía su silla en el taller de las 8:00 y Queswa le dijo que lo resolviera quien lo organizó' },
  { nombre: 'socio se quiere salir (2.228)', fn: detectarSocioQuiereSalir, frase: 'cómo hago para no pertenecer más a queswa', llaves: ['pertenecer', 'queswa'], tope: 0,
    nota: 'Edwin, 16 nov 2026: el modelo le ofreció avisar y él no respondió; nadie se enteró' },
  { nombre: 'socio pide una persona (2.228)', fn: detectarSocioPidePersona, frase: 'necesito que me comunique con luis cabrejo', llaves: ['comunique', 'luis'], tope: 0 },
  // 1.3857 Pide no recibir más mensajes (Director, 30 nov 2026): la política de WhatsApp exige respetarlo.
  { nombre: 'pausa · recordatorios (1.3857)', fn: (t) => pedidoDePausa(t) === 'recordatorios', frase: 'no me manden más los mensajes de los lunes', llaves: ['manden', 'mensajes', 'lunes'], tope: 0 },
  { nombre: 'pausa · todo (1.3857)', fn: (t) => pedidoDePausa(t) === 'todos', frase: 'dejen de escribirme', llaves: ['dejen', 'escribirme'], tope: 0 },
  { nombre: 'pausa · no quiero recibir (1.3857)', fn: (t) => pedidoDePausa(t) === 'todos', frase: 'no quiero recibir más mensajes', llaves: ['recibir', 'mensajes'], tope: 0 },
  { nombre: 'pausa · stop (1.3857)', fn: (t) => pedidoDePausa(t) === 'todos', frase: 'stop', llaves: ['stop'], tope: 0 },
  { nombre: 'pausa · actívelos (1.3857)', fn: pideReanudar, frase: 'actívelos', llaves: ['actívelos'], tope: 0 },
];

let peor = 0, mejor = 0, base = 0, rotos = 0;
console.log(`🖐️  ¿Los detectores de entrada aguantan un dedo torpe?  (${CASOS.length} casos)\n`);
for (const c of CASOS) {
  if (!c.fn(c.frase)) { console.log(`⚠️  ${c.nombre} — la frase base NO dispara: el caso está mal escrito`); rotos++; continue; }
  const fallos = typosQueRompen(c.fn, c.frase, c.llaves);
  base += c.tope;
  const n = fallos.length;
  const señal = n > c.tope ? '🔴 EMPEORÓ' : n < c.tope ? '🟢 mejoró  ' : n === 0 ? '✅ tolera  ' : '·  igual   ';
  if (n > c.tope) peor++; if (n < c.tope) mejor++;
  console.log(`${señal} ${c.nombre.padEnd(30)} ${n}/${c.tope}${c.nota ? '   — ' + c.nota : ''}`);
  if (DETALLE) for (const f of fallos) console.log(`            · ${f.como.padEnd(16)} «${f.frase}»`);
}
const total = CASOS.reduce((a, c) => a + (c.fn(c.frase) ? typosQueRompen(c.fn, c.frase, c.llaves).length : 0), 0);
console.log(`\n${'─'.repeat(70)}`);
console.log(`deformaciones que rompen un detector: ${total} · línea base: ${base}`);
if (rotos) console.log(`⚠️  ${rotos} caso(s) con la frase base rota — arréglelos, no cuentan como tolerancia`);
if (peor) { console.log(`\n🔴 ${peor} detector(es) EMPEORARON. Un typo nuevo deja a alguien sin respuesta.`); process.exit(1); }
if (mejor) console.log(`\n🟢 ${mejor} detector(es) mejoraron — baje su \`tope\` en este archivo.`);
else console.log('\n✅ Nadie empeoró.');
process.exit(rotos ? 1 : 0);
