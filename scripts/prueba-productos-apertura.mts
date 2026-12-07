/**
 * Copyright © 2026 CreaTuActivo.com
 *
 * La página de productos abre como asesora, y Queswa no redacta piezas
 * publicitarias desde el canal (decisiones del Director, 9 sep 2026). `npx tsx`.
 *
 *   npx tsx scripts/prueba-productos-apertura.mts        (exit 1 si falla)
 *
 * Reproduce los primeros mensajes reales de Liliana y Patricia (el texto del
 * orbe de /productos con el ref de ganocafe-online), los dos copys aprobados,
 * el «sí» a la oferta del portafolio, y los cuatro pedidos de piezas de Patricia
 * contra lo que NO es una pieza: la presentación del producto y el mensaje
 * personal que el socio le pide a Queswa para un amigo.
 */
import {
  vieneDeProductos, preguntaTrasOrbeProductos, construirAperturaProductos, aperturaRetornoProductos,
  APERTURA_PRODUCTOS_OPCIONES,
} from '../src/lib/wa-apertura.ts';
import { readFileSync } from 'node:fs';
import { atenderFoto, atenderPidePieza, atenderPiezaDeProductosSocio, centroDeMandoEnLugarDeFoto, detectarPidePieza, detectarPidePiezaPublico, TEXTO_NO_PIEZAS, TEXTO_NO_PIEZAS_OTRA_VEZ, TEXTO_NO_PIEZAS_SOCIO, TEXTO_PIEZAS_SOCIO_INSISTE } from '../src/lib/queswa-conductor.ts';
import { familiaOfrecida, pideImagen, detectarFamilia } from '../src/lib/wa-productos.ts';
import { detectarClaimSaludEnSalida } from '../src/lib/wa-guardarrail-salud.ts';

let fallos = 0;
const es = (cond: boolean, m: string) => { console.log(`${cond ? '✅' : '❌'} ${m}`); if (!cond) fallos++; };

console.log('\n── 1. Llegar desde /productos ──');
const LILIANA = 'Hola Queswa, vengo del enlace de ganocafe-online-1716. Quiero preguntar por los productos.';
const PATRICIA = 'Hola Queswa, vengo del enlace de ganocafe-online-1716. Quiero preguntar por los productos. quiero saber qué producto me rcomendarías para hacer una limpieza a mi organismo con los productos, ¿qué me recomiendas hacer? Gracias';
const SIN_REF = 'Hola Queswa, quiero preguntar por los productos';
es(vieneDeProductos(LILIANA) && vieneDeProductos(PATRICIA) && vieneDeProductos(SIN_REF), 'los tres textos del orbe se reconocen');
es(!vieneDeProductos('Hola Queswa, vengo del enlace de luis-cabrejo'), 'el enlace general NO es la página de productos');
es(preguntaTrasOrbeProductos(LILIANA) === '', 'Liliana no trae pregunta detrás → apertura dictada');
es(preguntaTrasOrbeProductos(PATRICIA).startsWith('quiero saber qué producto'), 'Patricia trae pregunta detrás → responde el motor en modo asesora');

console.log('\n── 2. Los copys aprobados ──');
const APERTURA = construirAperturaProductos('Luis Cabrejo Parra', undefined);
es(APERTURA === 'Hola. Un gusto saludarle.\n\nSoy Queswa, la inteligencia artificial que asiste a Luis Cabrejo.\n\nAquí puede preguntar lo que quiera de los productos: qué lleva cada uno, cómo se prepara, en qué presentación viene y cuánto cuesta. La línea es de Gano Excel, con extracto propio de Ganoderma y registro sanitario en cada producto.\n\n¿Le muestro el portafolio completo?', 'apertura nueva = copy aprobado');
es(aperturaRetornoProductos('Liliana') === 'Qué bueno que vuelva, Liliana. Aquí sigo con su conversación, y ahora vamos con los productos. ¿Le muestro el portafolio completo?', 'retorno = copy aprobado');
es(APERTURA_PRODUCTOS_OPCIONES.length === 2 && APERTURA_PRODUCTOS_OPCIONES.every((o) => o.title.length <= 20), 'dos botones, cada título cabe en los 20 caracteres de Meta');
es(!detectarClaimSaludEnSalida(APERTURA) && !detectarClaimSaludEnSalida(TEXTO_NO_PIEZAS), 'los textos pasan el filtro de salud');

console.log('\n── 3. El «sí» a la oferta del portafolio ──');
for (const oferta of [APERTURA, aperturaRetornoProductos('Liliana'), TEXTO_NO_PIEZAS]) {
  es(familiaOfrecida(oferta) === 'portafolio', `la oferta se reconoce: «${oferta.trim().split('\n').pop()}»`);
  const foto = atenderFoto('Sí', [{ role: 'assistant', content: oferta }]);
  es(!!foto && /portafolio/i.test(foto.url) && foto.cierraTurno, '«Sí» → imagen del portafolio, turno cerrado');
}
es(familiaOfrecida('¿Le muestro el catálogo completo con precios?') === null, 'la oferta del catálogo NO es el portafolio');
// 14 oct 2026: la aceptación tiene que venir sola. Con una pregunta o un pedido
// nuevo detrás, la imagen sola tapaba lo que la persona preguntó.
for (const t of ['Si mi diamante', 'quiero verlo', 'Ver el portafolio', 'claro que sí'])
  es(atenderFoto(t, [{ role: 'assistant', content: APERTURA }])?.cierraTurno === true, `«${t}» acepta el portafolio`);
for (const t of ['Quiero algo para bajar de peso', 'Quiero saber el precio del Cordygold', 'bueno, qué lleva el café'])
  es(!atenderFoto(t, [{ role: 'assistant', content: APERTURA }]), `«${t}» no es un «sí»: responde el motor`);
{
  const f = atenderFoto('Sí, ¿y cuánto cuesta el Cordygold?', [{ role: 'assistant', content: APERTURA }]);
  es(!!f && /portafolio/i.test(f.url) && !f.cierraTurno, '«Sí, ¿y cuánto cuesta…?» → la imagen sale y el motor responde la pregunta');
}

console.log('\n── 4. Las piezas publicitarias ──');
for (const t of [
  'puedes  hacerme un video publicitario para poner en mis estados de whats app, que suene atractivo y ganador para que la gente se una al proyecto?',
  'armeme el guión',
  'puedes crear una diapositiva?',
  'armeme ese contenido por favor',
  'necesito un flyer de los productos',
  'hazme un post para instagram',
]) es(detectarPidePieza(t), `pieza: «${t.slice(0, 60)}»`);
for (const t of [
  '¿en qué presentación viene?',
  'redáctame un mensaje para mi amigo Andrés, tiene una ferretería',
  'quiero ver el video del reel',
  '¿hay un video que explique el negocio?',
  'me interesa el café, ¿cuánto vale?',
  'Cómo funciona',
]) es(!detectarPidePieza(t), `NO es pieza: «${t}»`);
es(atenderPidePieza('armeme el guión')?.texto === TEXTO_NO_PIEZAS, 'el nodo dicta el texto aprobado');

// 10 sep 2026 — lo que Patricia pidió el 9 sep y se coló al motor.
for (const t of [
  'redacta una tarjeta de presentación atractiva, única y ganadora como agente especializada en la distribución de productos gourmet',
  'necesito un folleto de la línea',
]) es(detectarPidePieza(t), `pieza (10 sep): «${t.slice(0, 60)}»`);
for (const t of [
  'redáctame una invitación atractiva, ganadora y altamente creativa, que llame la atención a dueños de restaurantes y tiendas naturistas',
  'un texto para mis estados que haga que la gente se una al proyecto',
]) es(detectarPidePiezaPublico(t), `pieza para un público: «${t.slice(0, 60)}»`);
for (const t of [
  'redacta una invitación a conocer una propuesta de negocio efectiva, sencilla y ganadora, para alguien esquivo, que dilata permanentemente',
  'redáctame un mensaje para mi amigo Andrés, tiene una ferretería',
  'tengo varias personas en mente, deme algo que me sirva',
]) es(!detectarPidePiezaPublico(t) && !detectarPidePieza(t), `NO es pieza, es el esqueleto: «${t.slice(0, 60)}»`);
// La repregunta sin verbo, justo después de la negativa
es(atenderPidePieza('un guión general que hable de los beneficios del consumo de ganoderma', TEXTO_NO_PIEZAS)?.texto === TEXTO_NO_PIEZAS_OTRA_VEZ, 'repregunta tras la negativa → segunda negativa, sin repetir el texto');
es(atenderPidePieza('un guión general que hable de los beneficios del consumo de ganoderma', 'Claro, Patricia. ¿Le muestro el catálogo?') === null, 'la misma frase sin la negativa antes NO dispara');
es(atenderPidePieza('Sí', TEXTO_NO_PIEZAS) === null, 'el «sí» tras la negativa sigue libre para 2.25a (portafolio)');
es(atenderPidePieza('armeme el guión', TEXTO_NO_PIEZAS)?.texto === TEXTO_NO_PIEZAS_OTRA_VEZ, 'insistir con verbo tras la negativa → segunda negativa');

console.log('\n── 5. Lo del 12 sep: el typo de «imagen» y el síntoma ──');
// El Director escribió «aimgane» y recibió «eso no está en mis manos».
for (const t of ['dame un aimgane de todos los productos', 'mandame la imagem de los productos', 'pasame una fto del cordygold'])
  es(pideImagen(t), `pide imagen con typo: «${t}»`);
for (const t of ['cómo es eso, dame contexto', 'dame más información del negocio', 'cuánto cuesta el ganocafe'])
  es(!pideImagen(t), `NO pide imagen: «${t}»`);
es(detectarFamilia('dame un aimgane de todos los productos') === 'portafolio', 'y la familia sigue siendo el portafolio');
// MFernanda: un síntoma NO es una pregunta de paquete.
console.log('\n── 3b. La foto que pide el SOCIO lleva su enlace (11 nov 2026) ──');
{
  const SLUG = 'luis-cabrejo';
  const prod = atenderFoto('dame la foto del ganocafé 3 en 1', [], SLUG);
  es(!!prod && prod.pie.endsWith(`\nPídalo aquí: https://creatuactivo.com/productos/${SLUG}/ganocafe-3-en-1`), 'un producto → la ficha en el catálogo del socio');
  es(!!prod && !/\?/.test(prod.pie), 'sin la pregunta de seguimiento: el pie es para reenviar');
  const fam = atenderFoto('Sí', [{ role: 'assistant', content: TEXTO_NO_PIEZAS }], SLUG);
  es(!!fam && /portafolio/i.test(fam.url) && fam.pie.split('\n')[1] === `Catálogo y pedidos: https://creatuactivo.com/productos/${SLUG}`, 'el portafolio tras la negativa de piezas → el catálogo del socio, debajo del nombre');
  const linea = atenderFoto('mándeme la imagen de las bebidas', [], SLUG);
  es(!!linea && linea.pie.split('\n')[1] === `Catálogo y pedidos: https://creatuactivo.com/productos/${SLUG}`, 'una línea → el catálogo del socio, antes de la lista');
  const prospecto = atenderFoto('dame la foto del ganocafé 3 en 1', []);
  es(!!prospecto && !prospecto.pie.includes('/productos/') && /\?/.test(prospecto.pie), 'al prospecto, el pie de siempre');
  // Desde el 7 dic 2026 las piezas del socio viven en su Centro de Mando.
  const neg = atenderPidePieza('hazme una publicidad', '', true)?.texto ?? '';
  es(neg === TEXTO_NO_PIEZAS_SOCIO && neg.includes('queswa.app/centro-de-expansion?tab=bienestar'), 'al socio, B: su Centro de Mando');
  es(familiaOfrecida(TEXTO_NO_PIEZAS_SOCIO) === null && !detectarClaimSaludEnSalida(TEXTO_NO_PIEZAS_SOCIO), 'B no ofrece foto, y pasa el filtro de salud');
  es(atenderPidePieza('armeme el guión', TEXTO_NO_PIEZAS_SOCIO, true)?.texto === TEXTO_PIEZAS_SOCIO_INSISTE, 'insistir tras B → C');
  es(atenderPidePieza('armeme el guión', '', false)?.texto === TEXTO_NO_PIEZAS, 'al prospecto, la negativa de siempre');
  const tadys = atenderPiezaDeProductosSocio('quiero un flyer de ganas chocolate y de mocha rico');
  es(!!tadys && /producto=gano-schokoladde/.test(tadys.texto!) && /producto=ganorico-mocha-rico/.test(tadys.texto!) && !/https:\/\/creatuactivo/.test(tadys.texto!), 'Tadys → A, un enlace por producto, sin fotos');
  const uno = atenderPiezaDeProductosSocio('hazme un flyer del ganocafé 3 en 1')?.texto ?? '';
  es(uno.includes('producto=ganocafe-3-en-1') && uno.endsWith('Ábralo y compártalo desde ahí.'), 'un producto → A en singular');
  es(atenderPiezaDeProductosSocio('hazme un flyer de las bebidas')?.texto === TEXTO_NO_PIEZAS_SOCIO, 'una línea sin producto → B');
  es(atenderPiezaDeProductosSocio('mándemelos por aquí', tadys?.texto ?? '')?.texto === TEXTO_PIEZAS_SOCIO_INSISTE, 'tras A, «mándemelos por aquí» → C');
  es(atenderPiezaDeProductosSocio('gracias, ya lo abro', tadys?.texto ?? '') === null, 'tras A, un gracias sigue libre');
  es(atenderPiezaDeProductosSocio('cómo va mi semana') === null, 'sin pieza, nada');
  // «Córtalo» (7 dic 2026): la foto que pide el socio tampoco sale por WhatsApp.
  const fotoProd = centroDeMandoEnLugarDeFoto(prod!).texto ?? '';
  es(fotoProd.includes('producto=ganocafe-3-en-1') && !/creatuactivo\.com/.test(fotoProd), 'la foto de un producto al socio → A con su flyer');
  es(centroDeMandoEnLugarDeFoto(linea!).texto === TEXTO_NO_PIEZAS_SOCIO, 'la foto de una línea al socio → B');
  es(centroDeMandoEnLugarDeFoto({ nodo: 'botón: portafolio' }).texto === TEXTO_NO_PIEZAS_SOCIO, 'el portafolio al socio → B');
  console.log(`   A:\n${tadys?.texto}\n   B:\n${TEXTO_NO_PIEZAS_SOCIO}\n   C:\n${TEXTO_PIEZAS_SOCIO_INSISTE}`);
  console.log(`   pie del socio:\n${prod?.pie}`);
}

// La regex se lee de route.ts (14 oct 2026): la copia que vivía aquí se había
// quedado atrás y probaba una puerta que ya no existía.
const _lineaFreq30 = readFileSync(new URL('../src/app/api/nexus/route.ts', import.meta.url), 'utf8')
  .split('\n').find((l) => l.includes('cuando: /^(?![\\s\\S]*(si fuera'))!;
const RE_FREQ30: RegExp = (0, eval)(_lineaFreq30.trim().replace(/^cuando:\s*/, '').replace(/,\s*$/, ''));
for (const t of ['Me siento cansada cual me recomienda', 'Me siento cansada cual producto me recomienda consumir', 'no duermo bien, cuál me recomienda'])
  es(!RE_FREQ30.test(t), `un síntoma NO abre la puerta de paquetes: «${t.slice(0,46)}»`);
// 14 oct 2026, página de productos: lo que se busca es de producto aunque no nombre ninguno.
for (const t of ['¿Cuál me recomienda para tener más energía?', '¿qué me recomienda para bajar de peso?', '¿Qué me recomienda de sabor suave?'])
  es(!RE_FREQ30.test(t), `lo que se busca de un producto NO abre la puerta de paquetes: «${t}»`);
for (const t of ['cuál paquete me recomienda', 'Con cuál paquetes me recomiendas iniciar', 'con cuál empiezo', 'cuál me conviene'])
  es(RE_FREQ30.test(t), `y la pregunta de paquete SÍ la abre: «${t}»`);

console.log(fallos ? `\n❌ ${fallos} fallo(s)` : '\n✅ Todo en verde');
process.exit(fallos ? 1 : 0);
