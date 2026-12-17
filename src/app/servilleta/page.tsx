'use client';

/**
 * Copyright © 2026 CreaTuActivo.com
 *
 * /servilleta — LA presentación única de CreaTuActivo (consolidada el 10 oct
 * 2026, Director). Nació como /presentacion (antes /pitch-deck, 23 sep 2026) y
 * se mudó a esta URL porque es la que tiene el SEO de «plan servilleta». El deck
 * viejo de la servilleta (4 pantallas) y /12-niveles se retiraron (viven en git);
 * /presentacion, /pitch-deck, /presentacion-empresarial y /12-niveles redirigen
 * aquí conservando el ?ref (y /12-niveles abre en ?pantalla=8). Debajo del deck
 * va la guía en texto (GuiaPlanServilleta.tsx) con el ÚNICO h1 de la página.
 *
 * SE PRESENTA EN VIVO (Director, 30 sep 2026): el socio conduce el deck delante
 * de la persona y solo DESPUÉS le comparte el enlace, así que puede apoyarse en
 * su voz.
 *
 * CONSOLIDACIÓN (Director, 10 oct 2026): quien busca «plan servilleta» es un
 * distribuidor buscando una herramienta (reports/Plan servilleta top 3
 * Google.md), así que la presentación que se usa y la que se encuentra son la
 * misma. TODO apunta aquí, incluido el simulador que Queswa ofrece en la web
 * (textoSimuladorWeb → ?pantalla=8). Pendiente: Fase 3, el video-herramienta del
 * socio (doble destino: WhatsApp y el carrusel de YouTube de «plan servilleta»).
 *
 * LA PÁGINA TIENE DOS PISOS: el deck ocupa la primera pantalla (100dvh) y debajo
 * va la guía. Al presentar, la guía no existe (en pantalla completa se oculta) y
 * mientras alguien la lee el deck no escucha el teclado ni reproduce videos.
 * La página no baja hasta la última pantalla (13 oct 2026): ver `guiaAbierta`.
 * Desde el 18 oct 2026 el dedo no la abre ni si el navegador deja pasar el gesto:
 * el desplazamiento de la persona se devuelve al deck (`huboGesto`).
 *
 * COLUMNA NUEVA (30 sep 2026). La del 23 sep se construyó pantalla por pantalla y
 * tenía disonancias: revelaba la solución tres veces antes del clímax, contaba el
 * negocio distinto a WHY_02 y la pantalla del dinero discutía consigo misma. Esa
 * versión queda navegable en /presentacion/anterior (commit 7e5cc61).
 *
 * REGLA: cada pantalla responde UNA pregunta del prospecto, y el titular es la
 * respuesta. Cada idea se dice una vez.
 *
 * Las pantallas 2 a 5 son la columna del Director, probada en sus conversaciones:
 * modernizar dos sectores. Nombrar «network marketing» dentro de la ola de
 * modernización resolvió el «ah, es como Herbalife»: el enfoque queda en la
 * oportunidad. Tiene la forma de la narrativa estratégica de Andy Raskin: un
 * cambio en el mundo → quién se queda atrás → la tierra prometida → las
 * herramientas.
 *
 *  1 EN QUÉ CREEMOS  · la primera mitad del credo (el ciclo) de titular y, desde el
 *                      7 nov 2026 (Director, del ejercicio de Vélez «Del estrés
 *                      crónico al activo familiar»), dos tarjetas: HOY (el dinero
 *                      que ya tiene dueño · trabajar más es la bicicleta estática) y LO
 *                      QUE CREEMOS (construir sin quemar los barcos · que el
 *                      trabajo se convierta en un activo). Sin el mecanismo del
 *                      activo: eso es la pantalla 5. Y el botón VER LA
 *                      PRESENTACIÓN EN VIDEO (30 oct 2026, Director): el deck
 *                      entero en voz —al terminar salta a la 9— o lo presenta el
 *                      socio. Es el ÚNICO video en ventana del deck.
 *  2 EL DOLOR,       · (la 4 hasta el 7 nov 2026, Director: primero el dolor,
 *    EN CIFRAS         después la oportunidad, y entonces la solución). Dos
 *                      cifras verificadas en fuente primaria (el ingreso que
 *                      no alcanza · la pensión que no llega; la informalidad salió el 29 nov 2026) y,
 *                      debajo, la frase en la que la gente asiente: «Hoy, la
 *                      mayoría de las personas siente que tiene que hacer algo»
 *                      (Director, 18 oct 2026), sin mayúscula sostenida desde el
 *                      6 dic 2026 (`pd-bisagra--suave`). El beat de «dos caminos» se
 *                      eliminó el 9 oct 2026: ese contexto lo da el socio en vivo.
 *  3 LA OPORTUNIDAD  · «Muchas industrias se modernizaron frente a nuestros ojos.»
 *                      Desde el 6 dic 2026, solo los tres pares que dice la voz
 *                      del video (taxis → Uber, hoteles → Airbnb y, por país,
 *                      llamar al exterior → WhatsApp o Blockbuster → Netflix).
 *  4 DOS SECTORES    · la industria del network marketing y el sector laboral.
 *                      ⚠️ SOLO el nombre del sector, sin describir cómo se hace
 *                      hoy: el contexto lo da el socio en vivo, y una pieza no
 *                      concede (memoria feedback_pieza_no_concede).
 *                      ⚠️ Se intercambiaron pantallas, no se fundieron: de la 5 a
 *                      la 9 los números no se mueven (`?pantalla=8` vive en
 *                      Queswa, el webhook, /paquetes, los enlaces del socio y el
 *                      Dashboard).
 *  5 LA SOLUCIÓN     · beat 0: «Ser dueño de un sistema de distribución que cabe en
 *    Y CÓMO FUNCIONA   su celular.» —«Ser dueño» lo más grande y el único oro— y, en
 *                      gris, «Usted no construye las piezas: se apoya en tres que ya
 *                      existen.» (26 nov 2026; hasta ese día, «Un activo: una empresa
 *                      de distribución moderna a su nombre.»), con aire entre las dos
 *                      frases. El botón del video «Cómo funciona» (13-30 oct 2026)
 *                      SALIÓ: el video de la presentación entera vive en la 1.
 *                      Desde el 7 nov 2026 (Director: «una idea en una sola imagen
 *                      es mucho más sencillo y potente») son 4 beats y no 10:
 *                      beat 1, «Tres elementos en Queswa.app», las tres tarjetas
 *                      con la unión en el titular (antes: cada pieza a solas, las
 *                      tres quietas y la unión con el clip del celular, cinco
 *                      beats) · beat 2, «Lo suyo son dos pasos» (hasta el 29 nov 2026,
 *                      «Experiencia sin fricción en dos pasos»): Compartir y
 *                      Recibir como títulos, y Queswa angosto en medio como el
 *                      conector (6 dic 2026), con una luz que recorre el flujo (antes: la escena de los dos teléfonos,
 *                      tres toques) · beat 3, la propiedad con su porcentaje: la
 *                      cadena del modelo completa, como WHY_02. Ver ELEMENTOS y
 *                      ACCIONES.
 *                      → ENCUADRE_CLIMAX_TRES_ELEMENTOS_OCT2026.md
 *  6 EL PRODUCTO     · la del deck del 23 sep, sin cambios. Gano se nombra aquí
 *                      por primera vez, como quien lo fabrica.
 *  7 LA PREGUNTA     · «¿Y usted, qué plan tiene para que trabajar, pagar cuentas y
 *                      repetir no sea su vida entera?» sola (caso Marlon; 29 nov 2026).
 *                      Desde el 6 dic 2026, como en el video: Playfair en blanco,
 *                      escrita a máquina y el ciclo en oro (PREGUNTA_PALABRAS).
 *  8 CÓMO SE GANA    · beat 0 (1 nov 2026), la respuesta corta del Director: «Se
 *                      gana por las compras que hacen sus clientes y
 *                      distribuidores: de producto y de paquetes
 *                      empresariales.» (7 nov 2026) Beat 1 (6 dic 2026): «Los
 *                      mismos tres elementos», Usted y dos «Quien inicia» con los
 *                      tres íconos de la 5.1. Beat 2, lo principal: «Así se ve
 *                      su activo si crece de a dos.», los 12 niveles desde el Kit
 *                      y la línea del ejemplo. `?pantalla=8` abre aquí, en el
 *                      simulador (BEAT_DEL_ENLACE). Beat 3: el bono por paquetes
 *                      empresariales (Director, 30 sep 2026: quien inicia muchas
 *                      veces necesita ganar pronto, y la industria lo tiene; no
 *                      puede parecer olvidado). Se nombra por lo que lo mueve —la
 *                      compra de un paquete—, nunca por su velocidad ni por una
 *                      etapa: se paga igual al que inicia y al que lleva décadas
 *                      (Director, 2 nov 2026). Gano paga, al final. Desde el 6 dic
 *                      2026 abre con la escena (paquete → su sistema → bono →
 *                      usted) y la tabla GEN5 va detrás de «Ver la tabla».
 *  9 EL SIGUIENTE    · la segunda mitad del credo (escrita a máquina, «activo.» en
 *                      oro, 6 dic 2026), el acompañamiento «desde el
 *    PASO              día en que empieza a construir su activo» y la
 *                      conversación con el socio del ?ref (nombre y WhatsApp).
 *                      En el 1-a-1, el socio toca el nombre y escribe el de la
 *                      persona: ve cómo termina SU presentación cuando la comparta.
 *                      ⛔ La lista de espera SALIÓ el 1 nov 2026 (Director, caso
 *                      Daniela): en una reunión para decidir, la fila le da
 *                      permiso para aplazar, y se contradice cuando el socio
 *                      puede iniciarla ese mismo día. La línea repite la pregunta
 *                      de cierre del socio («¿Cómo se siente para empezar a
 *                      construir su propio activo?»): el verbo de lo propio en
 *                      lugar de «entrar».
 *
 *  EL ACTIVO, EN TRES MOMENTOS (Director, 1 nov 2026): la solución abre con «Un
 *  activo:» (beat 0 de la 5), la propiedad lo define pegado a su causa («Eso es un
 *  activo: sigue produciendo aunque usted no esté presente», beat 6) y la 9
 *  cierra con él. Es el hilo que el Director abre en vivo con Buenavista.
 *
 *  ⛔ «QUÉ HACE USTED» (las dos acciones, EAM_01) SALIÓ DEL DECK el 18 oct 2026
 *     (Director, tras presentarlo): en vivo las dos acciones se MUESTRAN —el
 *     socio comparte su enlace delante de la persona y recibe el aviso en
 *     queswa.app— y la pantalla se sentía redundante. Sobreviven en una línea
 *     de la multiplicación («comparte su enlace y recibe a quien llega»), en la
 *     guía de abajo (Google) y en Queswa (EAM_01). Era una recomendación del
 *     30 sep que nunca se confirmó. No la reponga.
 *
 * REGLAS QUE ROMPEN ALGO SI SE TOCAN
 * ----------------------------------
 *  · El botón «PREGÚNTELE ALGO AHORA» (pieza 2 de la pantalla 5) convierte la
 *    tecnología en experiencia. Por eso /presentacion está en RUTAS_ORBE_QUESWA_WEB
 *    (orbe-config.ts) y en `isDeck` de UnifiedQueswaOrb: mandar esa demo a
 *    WhatsApp la rompe, porque saca al prospecto de la reunión.
 *  · «Network marketing» va SOLO como nombre del sector (pantalla 4). Cómo se hace
 *    hoy lo cuenta el socio en vivo: una pieza no concede, y describirlo aquí sería
 *    un juicio sin voz sobre el método de otros.
 *  · El bono por paquetes se nombra por lo que lo mueve (la compra de un paquete),
 *    NUNCA por su velocidad ni por una etapa («financia el crecimiento al inicio» se
 *    retiró el 2 nov 2026: se paga igual al que inicia y al que lleva décadas). Se
 *    cuentan paquetes comprados, nunca personas.
 *  · Sin socio (visita orgánica o ?ref que no se encuentra), la conversación es con
 *    el equipo, por el WhatsApp Business (Director, 1 oct 2026).
 *  · La presentación reporta hasta dónde llegó cada persona en tres hitos, si llegó
 *    al final y si tocó el WhatsApp (/api/track/presentacion → avisos del Dashboard).
 *  · La última pantalla nombra al socio del ?ref y trae su WhatsApp. El socio toca
 *    su nombre y escribe el del prospecto: la prueba en vivo de la personalización
 *    de Queswa.app, la aplicación que el remate nombra. «En su caso, esta pantalla
 *    dirá el suyo» es frase de
 *    la voz del socio: no va escrita.
 *  · Moneda: pesos con PUNTO de miles, dólares con COMA. Por eso los locales van
 *    explícitos ('es-CO' / 'en-US') y no un toLocaleString() pelado, que depende
 *    del navegador de quien presenta.
 *  · En el deck NO conviven precio de entrada y comisión: eso es promesa de
 *    ingreso. Aquí solo hay comisiones; los precios viven en /paquetes.
 *  · Swipe: solo los <input> (sliders y el nombre) exoneran el gesto. No añadir
 *    paneles ni botones a esa lista: bloquea el swipe-back de la última pantalla.
 *  · Nada de acentos graves en los comentarios del CSS: cierran la plantilla de JS
 *    que lo envuelve (rompió el build el 28 sep 2026).
 */

import { useState, useEffect, useCallback, useRef } from 'react';
import { usePathname } from 'next/navigation';
import GuiaPlanServilleta from './GuiaPlanServilleta';
import { WHATSAPP_QUESWA } from '@/lib/telefonos-equipo';
import { paisDeRuta, RUTA_SERVILLETA, PAISES_SERVILLETA, NOMBRE_PAIS_SERVILLETA, type PaisServilleta } from '@/lib/servilleta-pais';
import CicloPropiedad from './CicloPropiedad';
import ImagenAmpliable from './ImagenAmpliable';
import GuiaPlanServilletaBR from './GuiaPlanServilletaBR';
import { VIDEO_PLAN_SERVILLETA, VIDEO_PLAN_SERVILLETA_US, VIDEO_PLAN_SERVILLETA_PE, VIDEO_PLAN_SERVILLETA_EC, VIDEO_PLAN_SERVILLETA_BR } from '@/lib/reels';
import { marcarVioComoFunciona } from '@/lib/orbe-config';
import { dispositivoDe } from '@/lib/dispositivo';

const TOTAL_SLIDES = 9;
/** El recorrido (9 nov 2026, Director): «Dos sectores por modernizar» (la 4) salió;
 *  la oportunidad cierra con «Ahora le toca a la forma de hacer empresa». ⚠️ Los
 *  números NO se corren: `?pantalla=8` vive en Queswa, el webhook, /paquetes, los
 *  enlaces del socio y el Dashboard, y la medición del avance guarda estos números.
 *  La navegación salta la 4; el contador y los puntos cuentan las que quedan. */
const PANTALLAS = [1, 2, 3, 5, 6, 7, 8, 9];
const siguienteDe = (n: number) => PANTALLAS[PANTALLAS.indexOf(n) + 1];
const anteriorDe = (n: number) => PANTALLAS[PANTALLAS.indexOf(n) - 1];
/** Pantallas que se reportan a la ficha: un tercio, dos tercios y la última. */
const HITOS_PRESENTACION = [4, 6, TOTAL_SLIDES];
/** Quien llega a la presentación sin el enlace de un socio le escribe a Queswa,
 *  que conversa y madura la decisión (Director, 28 nov 2026): el único número
 *  público del proyecto es el suyo (src/lib/telefonos-equipo.ts). */
const WHATSAPP_SIN_SOCIO = WHATSAPP_QUESWA;

/** Beats internos por pantalla. */
/** La 8 tiene cuatro desde el 6 dic 2026: 0 la respuesta corta, 1 los mismos tres
 *  elementos, 2 el simulador, 3 el bono. ⚠️ Si cambian, se actualiza PASOS en
 *  scripts/medir-avance-presentacion.mjs (un 8.2 de antes de ese día era el bono). */
const BEATS: Record<number, number> = { 5: 4, 8: 4 };
const beatsOf = (slide: number) => BEATS[slide] ?? 1;
/** El beat donde abre `?pantalla=N`: la 8 abre en el simulador (beat 2), no en la
 *  respuesta corta, porque ese enlace es «Abrir el simulador» (Queswa y el webhook). */
const BEAT_DEL_ENLACE: Record<number, number> = { 8: 2 };

/** Los tres elementos, en UNA diapositiva con su unión (Director, 7 nov 2026: «una idea
 *  en una sola imagen es mucho más sencillo y potente»). Hasta ese día eran cinco beats
 *  —cada pieza a solas con su loop, las tres quietas y la unión con el clip del
 *  celular—, y la pantalla 5 tenía 10 toques: entre los hitos 4 y 6 era donde más se iba
 *  la gente que la veía sola. Sencillo en la explicación, como lo que se vende: lo
 *  complejo da cortisol; lo sencillo, la sensación de «yo puedo».
 *  Los NOMBRES son el canon de todas partes (WHY_02, el video, Queswa). Los subtítulos
 *  los eligió el Director entre dos ejercicios de primeros principios (Musk y Vélez):
 *  cortos, que pinten y le den al socio de qué hablar.
 *  27 nov 2026 (Director): «una máquina de ventas» y «una herramienta para multiplicar»
 *  pasan a «un asistente en línea» y «saber qué hacer», como en el video «Cómo funciona»
 *  v8. El asistente enseña el modelo y explica los productos: no se escribe como «ahí
 *  compra». El mecanismo lo dice la diapositiva siguiente (usted envía, Queswa conversa,
 *  usted recibe). */
const ELEMENTOS: { label: string; sub: string; icono: 'fabrica' | 'conversa' | 'celular'; boton?: 'queswa' | 'app' }[] = [
  // 6 dic 2026 (Director): lo que hace el fabricante, dicho en concreto y con su nombre (el deck
  // nombra a Gano Excel en los tres países). Decía «Respaldo operativo directo al cliente y al distribuidor.».
  { label: 'Un fabricante', sub: 'Gano Excel produce y despacha cada pedido hasta la casa del cliente.', icono: 'fabrica' },
  // El asistente: lo que ve quien usted envía (el chat se abre en la misma
  // página, así que en Meet sí se ve).
  { label: 'Un asistente en línea', sub: 'Atiende y orienta a cada interesado a toda hora.', icono: 'conversa', boton: 'queswa' },
  // queswa.app por dentro, en una ventana del tamaño de un celular (en el teléfono, pestaña nueva).
  // «Como Waze» (28 nov 2026, Director): cada día, el siguiente paso, como en el video «Cómo funciona» v15.
  { label: 'Saber qué hacer', sub: 'Cada día, el siguiente paso.', icono: 'celular', boton: 'app' },
];

/** Las dos acciones (Director, 7 nov 2026; título y textos suyos, tomados del ejercicio
 *  de Vélez: «Experiencia sin fricción en dos pasos»; desde el 29 nov 2026, «Lo suyo son dos pasos»,
 *  lo que dice la voz), en tarjetas en lugar de la escena animada
 *  de los dos teléfonos (3-6 nov 2026, tres toques): quien entiende que son dos pasos
 *  siente que puede, y le da curiosidad de verlo en la app. La del centro es el trabajo
 *  que no hace usted, en el cian de «Queswa en línea»; una luz recorre el flujo. */
// 6 dic 2026 (Director, auditoría contra el video v34): los dos pasos son los títulos,
// Compartir y Recibir, como en el video («PASO 1 · COMPARTIR»), y Queswa queda como el
// conector entre los dos, no como un tercer paso del mismo peso. Hasta ese día los
// títulos eran «Invitación natural» y «Notificación en su celular», y Queswa una
// tarjeta más.
const ACCIONES: { rotulo: string; titulo: string; sub: string; queswa?: boolean; campana?: boolean }[] = [
  { rotulo: 'Paso 1', titulo: 'Compartir', sub: 'Su enlace, a quien usted quiera.' },
  { rotulo: 'Queswa', titulo: 'Queswa', sub: 'Queswa conversa y resuelve dudas, sin presión.', queswa: true },
  // La campana con su «1» (Director, 9 nov 2026): la notificación se ve, no se lee.
  { rotulo: 'Paso 2', titulo: 'Recibir', sub: 'La recibe informada y con interés.', campana: true },   // «recibe», no «saluda» (28 nov 2026)
];

/** «La diferencia» en tres puntos (9 nov 2026, Director). El 02 va en oro: es el dinero. */
const PUNTOS_DIFERENCIA: { t: string; s: string; oro?: boolean }[] = [
  { t: 'Cada cliente queda a su nombre', s: 'El cliente que llega por su enlace queda registrado en su sistema.' },
  { t: 'Un porcentaje en cada recompra', s: 'Cada vez que vuelve a comprar, a usted le queda un porcentaje.', oro: true },
  { t: 'Eso es un activo', s: 'Sigue produciendo aunque usted no esté presente.' },
];

/** BRASIL (6 dic 2026; aprobada el 10 dic): los mismos textos en portugués de Brasil, con «você»
 *  (BRASIL_2026.md, decisión del 5 dic). ⛔ El fabricante NO promete despacho: en Brasil
 *  el pago y la entrega los acuerda el distribuidor hasta saber cómo compra el cliente.
 *  Queswa es masculino: «o Queswa». */
const ELEMENTOS_BR: typeof ELEMENTOS = [
  { label: 'Um fabricante', sub: 'A Gano Excel fabrica os produtos e paga as comissões.', icono: 'fabrica' },
  { label: 'Um assistente online', sub: 'Atende e orienta cada interessado a qualquer hora.', icono: 'conversa', boton: 'queswa' },
  { label: 'Saber o que fazer', sub: 'A cada dia, o próximo passo.', icono: 'celular', boton: 'app' },
];
const ACCIONES_BR: typeof ACCIONES = [
  { rotulo: 'Passo 1', titulo: 'Compartilhar', sub: 'Seu link, para quem você quiser.' },
  { rotulo: 'Queswa', titulo: 'Queswa', sub: 'O Queswa conversa e tira as dúvidas, sem pressão.', queswa: true },
  { rotulo: 'Passo 2', titulo: 'Receber', sub: 'Você recebe a pessoa informada e com interesse.', campana: true },
];
const PUNTOS_DIFERENCIA_BR: typeof PUNTOS_DIFERENCIA = [
  { t: 'Cada cliente fica no seu nome', s: 'O cliente que chega pelo seu link fica registrado no seu sistema.' },
  { t: 'Uma porcentagem em cada recompra', s: 'Cada vez que ele volta a comprar, uma porcentagem fica para você.', oro: true },
  { t: 'Isso é um ativo', s: 'Continua produzindo mesmo quando você não está presente.' },
];

/** Los íconos de las tarjetas, dibujados aquí (trazo de 1,5, como el resto del deck). */
function IconoElemento({ cual }: { cual: 'fabrica' | 'conversa' | 'celular' }) {
  const comun = { width: 30, height: 30, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, 'aria-hidden': true };
  if (cual === 'fabrica') return (
    <svg {...comun}><path d="M3 21V10l5 3V10l5 3V10l5 3V5h3v16Z" /><path d="M7 17h2M12 17h2M17 17h1" /></svg>
  );
  if (cual === 'conversa') return (
    <svg {...comun}><path d="M4 5h11a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H9l-4 3v-3H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z" /><path d="M19 9h1a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-1v3l-4-3h-3" /></svg>
  );
  return (
    <svg {...comun}><rect x="6" y="2" width="12" height="20" rx="2.5" /><path d="M10.5 18.5h3" /></svg>
  );
}

/** La ola de modernización (Director, 30 sep 2026): lo que antes era una
 *  industria a la antigua, hoy es una aplicación. */
// Universales (Director, 7 nov 2026): presentando en vivo a mexicanos y a latinos en
// Estados Unidos, Rappi, Nequi y Adpostal no se reconocían. Los tres primeros son los
// que dice la voz del video. Hasta ese día: Domicilios → Rappi, Taxis → Uber, La fila
// del banco → Nequi, Comprar DVDs → Netflix, Adpostal → WhatsApp. ⚠️ La columna de la
// izquierda no parte línea: rótulos de 18 caracteres como máximo.
// 28 nov 2026 (Director): Hoteles → Airbnb pasa al segundo lugar, porque la voz dice «Uber no compró
// los carros, ni Airbnb construyó los hoteles: se apoyaron en lo que ya existía» (el eco de «se apoya
// en tres que ya existen» en la 5.0). Netflix sigue en pantalla.
// 6 dic 2026 (Director, auditoría contra el video v34): solo los tres que dice la voz; Netflix y
// Amazon salieron (el ojo leía cinco mientras el oído oía tres).
const PARES_MODERNIZACION: [string, string][] = [
  ['Taxis', 'Uber'],
  ['Hoteles', 'Airbnb'],
  ['Llamar al exterior', 'WhatsApp'],
];

/** En ESTADOS UNIDOS (Director, 26 nov 2026): Blockbuster es el nombre que allá todos
 *  recuerdan, y el centro comercial que pasó a Amazon pesa más que la llamada al exterior. Los
 *  tres primeros son los que dice la voz del video de allá. */
// 28 nov 2026 (Director): Hoteles → Airbnb segundo, como en Colombia: la voz dice «Uber no compró los carros, ni
// Airbnb construyó los hoteles». Los tres primeros siguen siendo los que dice la voz (taxis, hoteles, Blockbuster).
// 6 dic 2026: solo los tres de la voz, como en Colombia.
const PARES_MODERNIZACION_US: [string, string][] = [
  ['Taxis', 'Uber'],
  ['Hoteles', 'Airbnb'],
  ['Blockbuster', 'Netflix'],
];

/** En BRASIL (6 dic 2026; aprobada el 10 dic): los tres de la voz de Colombia y Estados Unidos, con
 *  la locadora de vídeo, que allá todos recuerdan, en el lugar de la llamada al exterior. */
const PARES_MODERNIZACION_BR: [string, string][] = [
  ['Táxis', 'Uber'],
  ['Hotéis', 'Airbnb'],
  ['Locadoras de vídeo', 'Netflix'],
];

/** LAS CUATRO LÍNEAS, CADA UNA CON SU FICHA (Director, 9 nov 2026: «quitémosle
 *  densidad… que al dar clic en cada categoría se explique la imagen»). La pantalla
 *  queda con la taza, la recompra y los cuatro botones; lo que hace valiosa a cada
 *  línea se abre con el botón «Ver las cuatro líneas» (sin miniaturas en la pantalla,
 *  por decisión del Director el mismo día). Orden y conteos de PROD_OVERVIEW.
 *  ⚠️ Cada texto sale del catálogo aprobado: BEB_01/BEB_07, LUV_00, SUP_01-04 y
 *  PERS_01/PROD_03. El oficio del Ganoderma (seis variedades, hidrosoluble, 1983) va
 *  en la pantalla misma, no aquí: no se repite.
 *  ⛔ Salió «El mismo extracto va en toda la línea»: el Cordygold no lleva Ganoderma.
 *  Por eso su fila nombra el Cordyceps, y nunca se dice «con» ni «sin» Ganoderma. */
const CATEGORIAS: {
  label: string; img: string; n: number; titulo: string; texto: string;
  rasgos: [string, string][];
}[] = [
  {
    label: 'BEBIDAS', img: '/productos/compuestas/categoria-bebidas.jpg', n: 9,
    titulo: 'La taza de cada momento',
    texto: 'Café de cuerpo, aroma y el amargo justo de una buena cafetería, con el extracto de Ganoderma de Gano Excel.',
    rasgos: [
      ['Cuatro cafés', 'Clásico, 3 en 1, Latte y Mocha'],
      ['Sin café', 'Dos chocolates, té rooibos y un cereal con spirulina'],
      ['Colágeno', 'Reskine, para la piel y las articulaciones'],
    ],
  },
  {
    label: 'LUVOCO', img: '/productos/compuestas/categoria-luvoco.jpg', n: 4,
    titulo: 'El espresso de la casa',
    texto: 'Una máquina italiana de 15 bares y cápsulas propias de café infundido con los betaglucanos del Ganoderma. A presión, el aroma se concentra y la taza tiene el cuerpo de una cafetería.',
    rasgos: [
      ['Tres intensidades', 'Suave, medio y fuerte, por paladar'],
      ['La máquina, una vez', 'Las cápsulas son las que se repiten'],
    ],
  },
  {
    label: 'SUPLEMENTOS', img: '/productos/compuestas/categoria-suplementos.jpg', n: 3,
    titulo: 'Concentrados en cápsula',
    texto: 'Una cápsula al día, sin café de por medio. Para quien quiere el hongo solo, o sumarlo al café de la mañana.',
    rasgos: [
      ['Ganoderma', 'El extracto concentrado, apoyo inmune'],
      ['Excellium', 'El micelio joven del hongo, para el enfoque'],
      ['Cordygold', 'Cordyceps: energía natural y rendimiento físico'],
    ],
  },
  {
    label: 'CUIDADO PERSONAL', img: '/productos/compuestas/categoria-cuidado-personal.jpg', n: 6,
    titulo: 'Para quien no toma café',
    texto: 'La línea entra a la casa por el baño: pasta dental, dos jabones, champú, acondicionador y exfoliante, con el extracto de Ganoderma.',
    rasgos: [
      ['Gano Fresh', 'Pasta dental sin flúor'],
      ['Jabón Transparente', 'Para pieles sensibles'],
      ['Piel&Brillo', 'Champú, acondicionador y exfoliante'],
    ],
  },
];

/** LAS TRES LÍNEAS DE ESTADOS UNIDOS (Director, 26 nov 2026). Las de Colombia sin
 *  Luvoco, que allá no existe: los 17 productos de la lista 2026 de Gano Excel USA
 *  (knowledge_base/paises/USA_2026.md §2). Las imágenes se componen con
 *  `scripts/componer-imagenes-categoria-usa.mjs` sobre las fotos de ganoexcel.us.
 *  ⛔ Solo hechos de la etiqueta (ingrediente, miligramos, presentación): en Estados
 *  Unidos manda la FTC, y las declaraciones aprobadas por el INVIMA para Colombia
 *  no viajan. Por eso las cápsulas dicen lo que traen, no para qué sirven. */
const CATEGORIAS_US: typeof CATEGORIAS = [
  {
    label: 'BEBIDAS', img: '/productos/compuestas/usa/categoria-bebidas-v1.jpg', n: 10,
    titulo: 'La taza de cada momento',
    texto: 'Café de cuerpo, aroma y el amargo justo de una buena cafetería, con el extracto de Ganoderma de Gano Excel.',
    rasgos: [
      ['Seis cafés', 'Clásico, 3 en 1, Mocha, Tongkat Ali, Latte Light y Mocha Light'],
      ['Sin café', 'Un chocolate, té rooibos y un cereal'],
      ['Colágeno', 'Reskine, en sobres para beber'],
    ],
  },
  {
    label: 'SUPLEMENTOS', img: '/productos/compuestas/usa/categoria-suplementos-v1.jpg', n: 4,
    titulo: 'Concentrados en cápsula',
    texto: 'Sin café de por medio. Para quien quiere el hongo solo, o sumarlo al café de la mañana.',
    rasgos: [
      ['Spirit', 'Ganoderma, 275 mg por cápsula'],
      ['Mind', 'Excellium, el micelio del Ganoderma, 425 mg por cápsula'],
      ['Body', 'Cordyceps, 450 mg por cápsula'],
      ['Gano Plus', '90 cápsulas vegetales'],
    ],
  },
  {
    label: 'CUIDADO PERSONAL', img: '/productos/compuestas/usa/categoria-cuidado-personal-v1.jpg', n: 3,
    titulo: 'Para quien no toma café',
    texto: 'La línea entra a la casa por el baño: un jabón, una pasta dental y una loción corporal, con el extracto de Ganoderma.',
    rasgos: [
      ['Sense', 'Jabón con leche de cabra y vitamina E'],
      ['Gano Fresh', 'Pasta dental sin flúor'],
      ['Reishi Touch', 'Loción corporal con karité y jojoba'],
    ],
  },
];

/** LAS DOS LÍNEAS DE BOLIVIA (6 dic 2026): los cinco productos que Gano Itouch
 *  Bolivia ofrecía ese día, los mismos del catálogo (LINEAS_BO en
 *  src/app/productos/catalogo-bolivia.ts). Las imágenes se componen con
 *  `scripts/componer-imagenes-categoria-bolivia.mjs` sobre las fotos del back office.
 *  ⛔ SIN DECLARACIONES DE SALUD: en Bolivia AGEMED y SENASAG no las permiten en la
 *  publicidad, y la Ley 453 hace responsable al distribuidor de lo que dice. Se
 *  cuenta el sabor, la presentación y el momento; las cápsulas, lo que traen. */
const CATEGORIAS_BO: typeof CATEGORIAS = [
  {
    label: 'BEBIDAS', img: '/productos/compuestas/bolivia/categoria-bebidas-v1.jpg', n: 3,
    titulo: 'La taza de cada momento',
    texto: 'Café de cuerpo, aroma y el amargo justo de una buena cafetería, con el extracto de Ganoderma de Gano Excel.',
    rasgos: [
      ['Café 3 en 1', 'Café, crema no láctea y endulzante en un sobre'],
      ['Café Negro', 'Café y Ganoderma'],
      ['Chocolate', 'Sin café: lo toma toda la familia'],
    ],
  },
  {
    label: 'CÁPSULAS', img: '/productos/compuestas/bolivia/categoria-capsulas-v1.jpg', n: 2,
    titulo: 'El hongo solo, en cápsula',
    texto: 'Sin café de por medio. Para quien quiere el Ganoderma solo, o sumarlo al café de la mañana.',
    rasgos: [
      ['Ganoderma', 'El cuerpo del hongo, 275 mg por cápsula'],
      ['Excellium', 'El micelio, el Ganoderma joven, 425 mg por cápsula'],
    ],
  },
];

/** LA LÍNEA DE BRASIL (6 dic 2026; aprobada el 10 dic): los cuatro Trufado del catálogo de Gano
 *  Excel Brasil (BRASIL_2026.md §2 y src/app/productos/catalogo-brasil.ts). La imagen se
 *  compone con `scripts/componer-imagenes-categoria-brasil.mjs`.
 *  ⛔ SIN GANODERMA: ningún producto de Brasil lo nombra; el ingrediente es «trufa em pó».
 *  ⛔ Sin declaraciones de salud (ANVISA): sabor, presentación y momento. La trufa se
 *  aclara una vez, como la presenta Gano Brasil: un hongo comestible, no el bombón. */
const CATEGORIAS_BR: typeof CATEGORIAS = [
  {
    label: 'TRUFADO', img: '/productos/compuestas/brasil/categoria-trufado-v1.jpg', n: 4,
    titulo: 'A xícara de cada momento',
    texto: 'Três cafés e um chocolate com trufa em pó. A trufa é um cogumelo comestível, uma iguaria muito valorizada, e não o bombom.',
    rasgos: [
      ['3 em 1', 'Café, creme e açúcar em um sachê'],
      ['Clássico', 'Café preto solúvel com trufa'],
      ['Latte', 'Café com leite, levemente cremoso'],
      ['Chocolate', 'Sem café: frio ou quente'],
    ],
  },
];

/** LAS DOS LÍNEAS DE CHILE (13 dic 2026): los ocho productos de Gano iTouch Chile,
 *  los mismos del catálogo (LINEAS_CL en src/app/productos/catalogo-chile.ts). Las
 *  imágenes, de `scripts/componer-imagenes-categoria-chile.mjs`.
 *  ⛔ La línea de café de Chile NO lleva Ganoderma: es trufa en polvo, como en Brasil.
 *  El extracto de Ganoderma va solo en el cuidado personal (lo dice el envase).
 *  ⛔ Sin declaraciones de salud: sabor, presentación y momento. */
const CATEGORIAS_CL: typeof CATEGORIAS = [
  {
    label: 'GANOCAFÉ', img: '/productos/compuestas/chile/categoria-ganocafe-v1.jpg', n: 3,
    titulo: 'La taza de cada momento',
    texto: 'Dos cafés y un chocolate con trufa en polvo. La trufa es un hongo comestible muy apreciado en la cocina, no el bombón.',
    rasgos: [
      ['ClassiRico', 'Café negro con trufa; el azúcar y la leche los pone usted'],
      ['LatteRico', 'Café con leche en un sobre: solo pide agua caliente'],
      ['ShokoRico', 'Sin café: cacao y leche, lo toma toda la familia'],
    ],
  },
  {
    label: 'CUIDADO PERSONAL', img: '/productos/compuestas/chile/categoria-cuidado-personal-v1.jpg', n: 5,
    titulo: 'Para quien no toma café',
    texto: 'La línea entra a la casa por el baño: crema dental, jabón, shampoo, acondicionador y exfoliante, con extracto de Ganoderma.',
    rasgos: [
      ['Gano Fresh', 'Crema dental con menta, tubo de 150 g'],
      ['Jabón Transparente', 'Jabón facial con papaya y aloe vera'],
      ['Piel&Brillo', 'Shampoo, acondicionador y exfoliante corporal'],
    ],
  },
];

/** LAS TRES LÍNEAS DE PERÚ (13 dic 2026): los doce productos de Gano iTouch Perú, los
 *  del catálogo (LINEAS_PE en src/app/productos/catalogo-peru.ts). Imágenes de
 *  `scripts/componer-imagenes-categoria-pioir.mjs peru`.
 *  ⛔ Sin declaraciones de salud (DIGESA registra alimentos, no beneficios). */
const CATEGORIAS_PE: typeof CATEGORIAS = [
  {
    label: 'CAFÉ Y CHOCOLATE', img: '/productos/compuestas/peru/categoria-cafe-v1.jpg', n: 5,
    titulo: 'La taza de cada momento',
    texto: 'Café de cuerpo, aroma y el amargo justo de una buena cafetería, con el extracto de Ganoderma de Gano Excel.',
    rasgos: [
      ['Café 3 en 1', 'Café, crema y endulzante en un sobre'],
      ['Café Negro', 'Café y Ganoderma'],
      ['LatteRico y MochaRico', 'Café con leche, y café con chocolate'],
      ['Chocolate', 'Sin café: lo toma toda la familia'],
    ],
  },
  {
    label: 'ROOIBOS, CEREAL Y COLÁGENO', img: '/productos/compuestas/peru/categoria-bebidas-v1.jpg', n: 3,
    titulo: 'Sin café de por medio',
    texto: 'Para la noche, el desayuno o quien no toma café.',
    rasgos: [
      ['Rooibos', 'Té rooibos en bolsitas'],
      ["C'real Spirulina", 'Cereal con espirulina, en sobres'],
      ['RESkINE', 'Colágeno para beber, en sobres de 25 ml'],
    ],
  },
  {
    label: 'CUIDADO PERSONAL', img: '/productos/compuestas/peru/categoria-cuidado-personal-v1.jpg', n: 4,
    titulo: 'Para quien no toma café',
    texto: 'La línea entra a la casa por el baño: crema dental, shampoo, acondicionador y exfoliante, con extracto de Ganoderma.',
    rasgos: [
      ['Kibnabalu', 'Crema dental, tubo de 150 g'],
      ['Piel & Brillo', 'Shampoo, acondicionador y exfoliante corporal'],
    ],
  },
];

/** EL CAFÉ, EL CEREAL Y LAS CÁPSULAS, Y LUVOCO: iguales en Ecuador y en Panamá, que
 *  comparten las cajas (los catálogos de los dos, 13 dic 2026). */
const CAFE_PIOIR_6: (typeof CATEGORIAS)[number] = {
  label: 'CAFÉ Y CHOCOLATE', img: '', n: 6,
  titulo: 'La taza de cada momento',
  texto: 'Café de cuerpo, aroma y el amargo justo de una buena cafetería, con el extracto de Ganoderma de Gano Excel.',
  rasgos: [
    ['Café 3 en 1', 'Café, crema y endulzante en un sobre'],
    ['Café Negro', 'Café y Ganoderma'],
    ['LatteRico y MochaRico', 'Café con leche, y café con chocolate'],
    ['Sin café', 'Dos chocolates: el Chocolate y el ShokoRico'],
  ],
};
const CEREAL_CAPSULAS_PIOIR: (typeof CATEGORIAS)[number] = {
  label: 'CEREAL, COLÁGENO Y CÁPSULAS', img: '', n: 4,
  titulo: 'Sin café de por medio',
  texto: 'Para el desayuno, o para quien quiere el Ganoderma solo, en cápsula.',
  rasgos: [
    ["C'real Spirulina", 'Cereal con espirulina, en sobres'],
    ['RESkINE', 'Colágeno para beber, en sobres de 25 ml'],
    ['Ganoderma', 'El cuerpo del hongo, 275 mg por cápsula'],
    ['Excellium', 'El micelio, el Ganoderma joven, 425 mg por cápsula'],
  ],
};
const LUVOCO_PIOIR: (typeof CATEGORIAS)[number] = {
  label: 'LUVOCO', img: '', n: 3,
  titulo: 'El espresso de la casa',
  texto: 'Cápsulas de café Arábica y Robusta con extracto de Ganoderma, para preparar en casa un espresso con el cuerpo de una cafetería.',
  rasgos: [
    ['Tres intensidades', 'Suave, medio y fuerte, por paladar'],
    ['Quince por caja', 'Para la máquina Luvoco'],
  ],
};

/** LAS CUATRO LÍNEAS DE ECUADOR (13 dic 2026): los diecisiete productos de Gano iTouch
 *  Ecuador (LINEAS_EC en src/app/productos/catalogo-ecuador.ts); la máquina Luvoco, desde el 16 dic. Imágenes de
 *  `scripts/componer-imagenes-categoria-pioir.mjs ecuador`.
 *  ⛔ Sin declaraciones de salud (ARCSA): sabor, presentación y lo que trae. */
const CATEGORIAS_EC: typeof CATEGORIAS = [
  { ...CAFE_PIOIR_6, img: '/productos/compuestas/ecuador/categoria-cafe-v1.jpg' },
  { ...CEREAL_CAPSULAS_PIOIR, img: '/productos/compuestas/ecuador/categoria-cereal-capsulas-v1.jpg' },
  {
    ...LUVOCO_PIOIR, n: 4,
    rasgos: [...LUVOCO_PIOIR.rasgos.slice(0, 1), ['Quince por caja', 'Una cápsula por espresso'], ['La máquina', 'De 15 bares, para las tres cápsulas']],
    img: '/productos/compuestas/ecuador/categoria-luvoco-v2.jpg',
  },
  {
    label: 'CUIDADO PERSONAL', img: '/productos/compuestas/ecuador/categoria-cuidado-personal-v1.jpg', n: 3,
    titulo: 'Para quien no toma café',
    texto: 'La línea entra a la casa por el baño: un jabón, un acondicionador y un exfoliante, con extracto de Ganoderma.',
    rasgos: [
      ['Jabón Transparente', 'Con aloe vera'],
      ['Piel & Brillo', 'Acondicionador y exfoliante corporal'],
    ],
  },
];

/** LAS TRES LÍNEAS DE PANAMÁ (13 dic 2026): los catorce productos de Gano iTouch Panamá
 *  que hoy se consiguen, con el Gano Plus en la de cereal y cápsulas (LINEAS_PA en src/app/productos/catalogo-panama.ts). El
 *  Rooibos no va: está «No disponible» y queda fuera de lo que comparte el socio
 *  (Director, 13 dic 2026). Imágenes de `scripts/componer-imagenes-categoria-pioir.mjs panama`.
 *  ⛔ Sin declaraciones de salud (MINSA): sabor, presentación y lo que trae. */
const CATEGORIAS_PA: typeof CATEGORIAS = [
  { ...CAFE_PIOIR_6, img: '/productos/compuestas/panama/categoria-cafe-v1.jpg' },
  {
    ...CEREAL_CAPSULAS_PIOIR, n: 5,
    rasgos: [...CEREAL_CAPSULAS_PIOIR.rasgos, ['Gano Plus', 'Extracto de Ganoderma, en sobres de dos cápsulas']],
    img: '/productos/compuestas/panama/categoria-cereal-capsulas-v2.jpg',
  },
  { ...LUVOCO_PIOIR, img: '/productos/compuestas/panama/categoria-luvoco-v1.jpg' },
];

/** Proyección 2×2 sobre 12 niveles — misma tabla que NIVELES_02 del arsenal
 *  (v6.8: 10% del CV emparejado, cada distribuidor consumiendo 56 CV al mes).
 *  `people` = distribuidores NUEVOS en ese nivel. Copiada de /12-niveles: si allá
 *  cambia, aquí también. */
/** EN ESTADOS UNIDOS, 6 CAJAS POR DISTRIBUIDOR (Director, 26 nov 2026): el ejemplo
 *  del liderazgo de allá es un autoenvío de 6 cajas = 102 PV, unos 115,20 CV al mes
 *  (USA_2026.md §7). La tabla de arriba supone 56 CV (Colombia), así que en Estados
 *  Unidos cada nivel se escala por 115,2 / 56. El supuesto va dicho en la nota de la
 *  pantalla: con 6 cajas la cifra es el doble de la de la compra mínima (50 PV), y
 *  en Estados Unidos una proyección con un supuesto que no se dice es lo que mira la
 *  FTC. Comprobado con su cifra: 10 y 10 al 17 % = $195.84. */
/*  BOLIVIA (6 dic 2026): la misma tabla de Colombia. Allá la caja de PIOIR Café (3 en 1
 *  o Negro) vale 15 PV y 14 CV, y los paquetes 100, 250 y 500 PV (lista oficial de Gano
 *  Itouch Bolivia, mayo 2026): 4 cajas = 60 PV y 56 CV, el mismo ejemplo de Colombia
 *  (Director, 12 dic 2026). */
/*  BRASIL (10 dic 2026): la compra mínima, 5 cajas = 46,5 CV al mes. Allá la caja vale
 *  10,5 PV y 9,3 CV (10,9 PV el Latte), no 15 PV como en Colombia: lista oficial de
 *  Gano Excel Brasil, queswa.app docs/gano/brasil. El «52,5 PV · 46,5 CV» del folleto
 *  son esas cinco cajas. Como en Estados Unidos, la nota de la pantalla lo dice. */
/*  CHILE (13 dic 2026): 4 cajas de Ganocafé ClassiRico = 64 PV y 60,4 CV (15,1 CV la
 *  caja en el back office de Gano iTouch Chile; tres cajas, 48 PV, no alcanzan los 50).
 *  PERÚ, ECUADOR Y PANAMÁ: 4 cajas de PIOIR Café 3 en 1 = 60 PV y 56 CV, el ejemplo de
 *  Colombia (queswa.app docs/gano/<país>/productos-2026.json). */
const CV_POR_DISTRIBUIDOR: Record<PaisServilleta, number> = { CO: 56, US: 115.2, BO: 56, BR: 46.5, CL: 60.4, PE: 56, EC: 56, PA: 56 };

const PROYECCION_12: { level: number; people: number; income: number }[] = [
  { level: 1, people: 2, income: 25200 },
  { level: 2, people: 4, income: 75600 },
  { level: 3, people: 8, income: 176400 },
  { level: 4, people: 16, income: 378000 },
  { level: 5, people: 32, income: 781200 },
  { level: 6, people: 64, income: 1587600 },
  { level: 7, people: 128, income: 3200400 },
  { level: 8, people: 256, income: 6426000 },
  { level: 9, people: 512, income: 12877200 },
  { level: 10, people: 1024, income: 25779600 },
  { level: 11, people: 2048, income: 51584400 },
  { level: 12, people: 4096, income: 103194000 },
];

/** El porcentaje del Binario según la forma de iniciar (COMP_BIN_02 del arsenal de
 *  compensación). ⚠️ Solo el 10% del Kit es permanente: el 15, 16 y 17% rigen 2, 4
 *  y 6 meses, y después el sistema aplica el más alto entre el 10% base y el del
 *  rango. Por eso la pantalla lo dice cada vez que se elige uno de los tres — sin
 *  esa línea, el nivel 12 al 17% sería una cifra que el plan no paga. */
const TARIFAS_12 = [
  // `nombreBR` y `paqueteBR`: Brasil los nombra como su folleto 2026 (ESP 1, 2, 3 y Kit
  // Inicial). ⚠️ Los meses de cada porcentaje no están confirmados para Brasil.
  { pct: 10, nombre: 'Kit', paquete: 'Kit de Inicio', nombreBR: 'Kit', paqueteBR: 'Kit Inicial', meses: 0 },
  { pct: 15, nombre: 'Inicial', paquete: 'paquete Inicial', nombreBR: 'ESP 1', paqueteBR: 'ESP 1', meses: 2 },
  { pct: 16, nombre: 'Empresarial', paquete: 'paquete Empresarial', nombreBR: 'ESP 2', paqueteBR: 'ESP 2', meses: 4 },
  { pct: 17, nombre: 'Visionario', paquete: 'paquete Visionario', nombreBR: 'ESP 3', paqueteBR: 'ESP 3', meses: 6 },
] as const;

/** El titular del credo, en palabras para escribirlo a máquina (pantalla 1). */
const CREDO_PALABRAS = 'Creemos que nadie debería entregar su vida entera al ciclo de trabajar, pagar cuentas y repetir.'.split(' ');

/** Una frase en palabras para escribirla a máquina; lo del medio va en oro. */
const palabrasConOro = (antes: string, oro: string, despues = '') => [
  ...antes.split(' ').filter(Boolean).map((w) => ({ w, oro: false })),
  ...oro.split(' ').filter(Boolean).map((w) => ({ w, oro: true })),
  ...despues.split(' ').filter(Boolean).map((w) => ({ w, oro: false })),
];
/** La pregunta de la 7 y el credo de la 9 (Director, 6 dic 2026, auditoría contra el video
 *  v34): como en el video, Playfair en blanco escrita palabra por palabra, y en oro solo lo
 *  que el ojo tiene que llevarse —el ciclo en la pregunta, «activo.» en el cierre—. Hasta ese
 *  día la pregunta iba en Inter negrita, mayúscula sostenida y toda en oro (`pd-bisagra`). */
const PREGUNTA_PALABRAS = palabrasConOro('¿Y usted, qué plan tiene para que', 'trabajar, pagar cuentas y repetir', 'no sea su vida entera?');
const CIERRE_PALABRAS = palabrasConOro('Creemos que el trabajo de cada persona debería convertirse en un', 'activo.');
/** Las tres, en portugués de Brasil (6 dic 2026; aprobada el 10 dic). */
const CREDO_PALABRAS_BR = 'Acreditamos que ninguém deveria entregar a vida inteira ao ciclo de trabalhar, pagar contas e repetir.'.split(' ');
const PREGUNTA_PALABRAS_BR = palabrasConOro('E você, que plano tem para que', 'trabalhar, pagar contas e repetir', 'não seja a sua vida inteira?');
const CIERRE_PALABRAS_BR = palabrasConOro('Acreditamos que o trabalho de cada pessoa deveria se transformar em um', 'ativo.');

/** Escrita a máquina: cada palabra a su turno, el cursor cian en la que se escribe (`.pd-tw`). */
function Escrita({ palabras }: { palabras: { w: string; oro: boolean }[] }) {
  return (
    <>
      {palabras.map(({ w, oro }, i) => (
        <span key={i}>
          <span className={`pd-tw ${oro ? 'pd-gold' : ''} ${i === palabras.length - 1 ? 'fin' : ''}`}
            style={{ ['--i' as string]: i } as React.CSSProperties}>{w}</span>{i < palabras.length - 1 ? ' ' : ''}
        </span>
      ))}
    </>
  );
}

/** Las cifras del dolor en Colombia: DOS desde el 29 nov 2026 (Director, auditoría de la
 *  Presentación con las investigaciones). Cuentan una sola historia: el ingreso de hoy no
 *  alcanza → así termina. La de la informalidad (DANE, GEIH, 54,6 %) salió: habla de otros
 *  y el espectador no se reconoce en ella; la de la pensión se queda porque preocupa, y el
 *  mercado natural del Director tiene más de la mitad de 40 años hacia arriba. Cada una se
 *  verificó en su fuente primaria; si se cambia una, se vuelve a la fuente — no a un
 *  artículo que la cite.
 *  · DANE, Encuesta Nacional de Calidad de Vida 2025 (anexo, cuadro 35): el 31,3 %
 *    de los hogares dice que su ingreso «no alcanza para cubrir los gastos mínimos»
 *    y el 61,0 % que «alcanza para cubrir los gastos mínimos»; solo el 7,7 % que
 *    «cubre más». Se usa la SUMA (92,3 %) a propósito: el «no alcanza» solo viene
 *    bajando desde 2022, mientras que el «cubre más» lleva entre 7 y 8 % desde 2019.
 *    https://www.dane.gov.co/files/operaciones/ECV/anex-ECV-2025.xlsx
 *  · Colpensiones + U. Javeriana, primer estudio de Silver Economy en Colombia
 *    (presentado jul. 2022, datos 2021): de 7,1 millones de personas en edad de
 *    retiro (hombres 62+, mujeres 57+), 1,6 millones reciben alguna pensión —
 *    cobertura del 23 %. «3 de cada 4» sin pensión es la versión CONSERVADORA
 *    (el real es 77 %): solo puede sorprender hacia arriba. Reemplazó el 27 sep
 *    2026 (Director) a la cifra del GEM de «buenas oportunidades» (60 %): la
 *    pensión es el destino del ciclo y cierra mejor el arco hoy → final → los
 *    demás ya se mueven.
 *    https://www.larepublica.co/finanzas/cobertura-pensional-es-de-apenas-23-segun-estudio-de-colpensiones-y-unijaveriana-3398629
 *  ⛔ Descartadas: la del GEM (TEA 23,6 %, «casi 1 de cada 4 montando un negocio»)
 *  la descartó el Director el 9 oct 2026 — «casi uno de cada cuatro» produce
 *  disonancia aritmética en vivo («¿cómo así, casi uno?»), y prefirió un porcentaje
 *  exacto y de dolor puro (la informalidad); el «9 de cada 10 quieren emprender /
 *  63 % sin recursos» es un estudio de Amway (2021) — la fuente confirma la
 *  categoría que no se nombra —; la «intención emprendedora» del GEM es
 *  inconsistente; y la carga financiera del Banco de la República (31 %, feb. 2026)
 *  cubre solo a los hogares con créditos. */
/*  Cada cifra lleva su proporción en imagen (2 nov 2026): diez casas con nueve
 *  encendidas, la barra que pasa la marca de la mitad (la voz del video dice «más de
 *  la mitad»; la pantalla, el porcentaje exacto que eligió el Director) y cuatro
 *  personas con tres encendidas. Con íconos se entiende y se recuerda más la
 *  proporción, sobre todo quien tiene poca costumbre de leer cifras (revisión de
 *  García-Retamero y Cokely, 2013). Encendido en blanco, no en oro: el oro es el premio. */
const CIFRAS_PROBLEMA: {
  n: string; texto: string; fuente: string;
  icono: { tipo: 'casa' | 'persona'; de: number; en: number } | { tipo: 'barra'; pct: number };
}[] = [
  {
    n: '9 de cada 10',
    texto: 'Hogares a los que no les sobra al final del mes',
    fuente: 'DANE · Encuesta de Calidad de Vida 2025',
    icono: { tipo: 'casa', de: 10, en: 9 },
  },
  {
    n: '3 de cada 4',
    texto: 'Adultos mayores sin pensión',
    fuente: 'Colpensiones · U. Javeriana, 2022',
    icono: { tipo: 'persona', de: 4, en: 3 },
  },
];

/** Las cifras del dolor en ESTADOS UNIDOS (Director, 26 nov 2026): DOS desde el 29 nov
 *  2026, como Colombia (Director: «mantén solo 2»), y la misma historia: hoy no hay
 *  colchón → así termina. Salió «3 de cada 10, con trabajo de tiempo completo, pasaron
 *  apuros para pagar la renta»: es la única de las tres que describe a una minoría (el
 *  30 %), y el que no se ve en ella se excluye («ese no es mi caso»), justo en la
 *  pantalla que abre «Y no le pasa solo a usted»; las otras dos son mayorías (2 de 3 y
 *  3 de 4), que son las que validan por consenso. Lo que decía —trabajar más no basta—
 *  ya lo cuenta la 1 como escena (la bicicleta estática). Se quedan el presente y el
 *  final, como en Colombia (9 de cada 10 y la pensión). Investigación y candidatas
 *  descartadas: docs/investigaciones/resultados/DOLOR_LATINO_USA_NOV2026.md. Las dos,
 *  verificadas en la fuente primaria el 24 nov 2026 (la de la renta, con su cita, queda
 *  abajo por si vuelve):
 *  · Pew Research Center, «The state of Latinos' finances» (National Survey of
 *    Latinos, 6-16 oct 2025, bilingüe, 4.923 adultos): «One-in-three Latinos (33%)
 *    say they have emergency or rainy-day funds that would cover their expenses for
 *    three months…» y «30% of full-time workers have had trouble paying their rent
 *    or mortgage in the last year, as have 33% of unemployed Latinos».
 *    https://www.pewresearch.org/race-and-ethnicity/2025/11/24/the-state-of-latinos-finances-outlook-experiences-preparedness-for-a-financial-downturn/
 *  · Federal Reserve, Economic Well-Being of U.S. Households in 2025 (SHED, mayo
 *    2026), tabla 29: el 24 % de los hispanos no jubilados dice que su ahorro para
 *    el retiro va por buen camino («Retirement savings on track»).
 *    https://www.federalreserve.gov/publications/files/2025-report-economic-well-being-us-households-202605.pdf
 *  ⛔ Lo que NO traslada de Colombia: la informalidad (la participación laboral
 *  latina allá es mayor que la del promedio), «sin pensión» (casi todo el que
 *  cotiza recibe Seguro Social) y «dos trabajos» (el BLS lo desmiente: los
 *  hispanos son el grupo con menos personas en dos empleos). Lo migratorio nunca
 *  entra a la pantalla. La renta con trabajo de tiempo completo (30 % contra el 33 %
 *  del desempleado) queda para la voz del socio en la mesa, no en la tarjeta. */
const CIFRAS_PROBLEMA_US: typeof CIFRAS_PROBLEMA = [
  {
    n: '2 de cada 3',
    texto: 'Latinos sin ahorros para cubrir tres meses de gastos',
    fuente: 'Pew Research Center · Encuesta Nacional de Latinos, 2025',
    icono: { tipo: 'persona', de: 3, en: 2 },
  },
  {
    n: '3 de cada 4',
    texto: 'Latinos no jubilados que no ven su ahorro para el retiro por buen camino',
    fuente: 'Reserva Federal · SHED 2025',
    icono: { tipo: 'persona', de: 4, en: 3 },
  },
];

/** Las cifras del dolor en BOLIVIA (Director, 6 dic 2026: «deja 8 de cada 10»). La
 *  misma historia que Colombia y Estados Unidos: hoy no alcanza → así termina. Las dos
 *  dan «8 de cada 10», y el Director las dejó así: la coincidencia no estorba.
 *  · Latinobarómetro 2024, Bolivia: solo el 17,4 % dice que su salario y el ingreso
 *    total de su familia «les alcanza bien, pueden ahorrar»; el 79,7 % del total
 *    (82,1 % de los que respondieron) dice que alcanza justo o que no alcanza.
 *    https://www.latinobarometro.org
 *  · OIT (ILOSTAT), con la Encuesta Continua de Empleo del INE: la informalidad del
 *    empleo fue del 85,6 % en 2025 (83,9 % en 2024). Trabajo informal = sin aporte a
 *    la seguridad social de largo plazo. «8 de cada 10» es la versión CONSERVADORA.
 *    https://rplumber.ilo.org
 *  ⛔ «Sin pensión» NO va: la Renta Dignidad es universal (Bs 350 al mes a quien no
 *  tiene jubilación, Bs 300 a quien sí), y la tarjeta diría algo falso. Que con la
 *  Renta Dignidad no se vive queda para la voz del socio en la mesa. */
const CIFRAS_PROBLEMA_BO: typeof CIFRAS_PROBLEMA = [
  {
    n: '8 de cada 10',
    texto: 'Hogares a los que el ingreso no les deja ahorrar',
    fuente: 'Latinobarómetro 2024',
    icono: { tipo: 'casa', de: 10, en: 8 },
  },
  {
    n: '8 de cada 10',
    texto: 'Trabajan sin aportar para su jubilación',
    fuente: 'OIT · Encuesta Continua de Empleo 2025 (INE)',
    icono: { tipo: 'persona', de: 10, en: 8 },
  },
];

/** Las cifras del dolor en BRASIL (6 dic 2026; aprobada el 10 dic): la misma historia, hoy no
 *  alcanza → así termina. Las dos verificadas en la fuente primaria el 6 dic 2026:
 *  · ANBIMA y Datafolha, Raio X do Investidor Brasileiro, 9.ª edición (23 abr 2026;
 *    5.832 personas de 16 años o más): «um terço dos brasileiros (33%) conseguiu
 *    poupar em 2025». «2 em cada 3» no lo lograron.
 *  · Boletim Estatístico da Previdência Social, vol. 30 n.º 12 (dic 2025), cuadro 16:
 *    de 41.641.941 beneficios, el 2,36 % paga menos de un piso y el 68,24 % un piso
 *    (un salario mínimo): 70,60 % hasta un salario mínimo. Solo el RGPS da ≈65 %; «7 em
 *    cada 10» cuenta todos los beneficios del INSS, como dice la tarjeta.
 *  ⛔ Sin «sem aposentadoria»: el BPC y la rural cubren a buena parte, y la tarjeta
 *  diría algo que no es. */
const CIFRAS_PROBLEMA_BR: typeof CIFRAS_PROBLEMA = [
  {
    n: '2 em cada 3',
    texto: 'Brasileiros que não conseguiram poupar em 2025',
    fuente: 'ANBIMA · Datafolha, Raio X do Investidor 2026',
    icono: { tipo: 'persona', de: 3, en: 2 },
  },
  {
    n: '7 em cada 10',
    texto: 'Benefícios do INSS que pagam até um salário mínimo',
    fuente: 'Previdência Social · Boletim Estatístico, dez. 2025',
    icono: { tipo: 'persona', de: 10, en: 7 },
  },
];

/** CHILE, PERÚ, ECUADOR Y PANAMÁ (13 dic 2026), verificadas en la fuente y redondeadas
 *  a la baja. La primera, la misma pregunta de Bolivia: Latinobarómetro 2024, S5 («el
 *  ingreso… ¿le permite cubrir satisfactoriamente sus necesidades?»), sin quienes dicen
 *  «les alcanza bien, pueden ahorrar»: Chile 89,4 %, Perú 84,3 %, Ecuador 87,0 %, Panamá
 *  79,8 % (por eso «3 de cada 4»: 8 de cada 10 lo pasaría).
 *  La segunda:
 *   · Chile: Fundación SOL, «Pensiones bajo el mínimo» 2025, con datos de la
 *     Superintendencia de Pensiones: el 74 % de las pensiones, con los subsidios del
 *     Estado, no llega al sueldo mínimo. ⛔ «Sin pensión» no: la PGU cubre a casi todos.
 *   · Perú: INEI, mercado laboral III trim. 2026, cuadro 1.20: 69,1 % con empleo informal,
 *     sin protección social.
 *   · Ecuador: INEC, boletín REESS de junio 2026: el empleo registrado en el IESS es el
 *     38,13 % de la PEA; queda fuera el 61,9 %.
 *   · Panamá: OIT (ILOSTAT), empleo informal 2025: 55,7 %. ⚠️ El INEC publica 45,8 %
 *     (solo empleo no agrícola): la decide el Director.
 *  ⛔ Sin cifras de salud. */
const CIFRA_AHORRO_LB = (de: number, en: number, n: string): (typeof CIFRAS_PROBLEMA)[number] => ({
  n,
  texto: 'Hogares a los que el ingreso no les deja ahorrar',
  fuente: 'Latinobarómetro 2024',
  icono: { tipo: 'casa', de, en },
});
const CIFRAS_PROBLEMA_CL: typeof CIFRAS_PROBLEMA = [
  CIFRA_AHORRO_LB(10, 8, '8 de cada 10'),
  {
    n: '7 de cada 10',
    texto: 'Pensiones que no llegan al sueldo mínimo, aun con la ayuda del Estado',
    fuente: 'Fundación SOL con datos de la Superintendencia de Pensiones, 2025',
    icono: { tipo: 'persona', de: 10, en: 7 },
  },
];
const CIFRAS_PROBLEMA_PE: typeof CIFRAS_PROBLEMA = [
  CIFRA_AHORRO_LB(10, 8, '8 de cada 10'),
  {
    n: '2 de cada 3',
    texto: 'Trabajan sin aportar para su jubilación',
    fuente: 'INEI · Encuesta Permanente de Empleo 2026',
    icono: { tipo: 'persona', de: 3, en: 2 },
  },
];
const CIFRAS_PROBLEMA_EC: typeof CIFRAS_PROBLEMA = [
  CIFRA_AHORRO_LB(10, 8, '8 de cada 10'),
  {
    n: '6 de cada 10',
    texto: 'Trabajan sin aportar al IESS para su jubilación',
    fuente: 'INEC · Registro de Empleo en la Seguridad Social 2026',
    icono: { tipo: 'persona', de: 10, en: 6 },
  },
];
const CIFRAS_PROBLEMA_PA: typeof CIFRAS_PROBLEMA = [
  CIFRA_AHORRO_LB(4, 3, '3 de cada 4'),
  {
    n: '1 de cada 2',
    texto: 'Trabajan sin aportar para su jubilación',
    fuente: 'OIT · Encuesta de Mercado Laboral 2025 (INEC)',
    icono: { tipo: 'persona', de: 2, en: 1 },
  },
];

/** Las líneas del producto de cada país (la pantalla del producto). */
const LINEAS_POR_PAIS: Record<PaisServilleta, typeof CATEGORIAS> = {
  CO: CATEGORIAS, US: CATEGORIAS_US, BO: CATEGORIAS_BO, BR: CATEGORIAS_BR,
  CL: CATEGORIAS_CL, PE: CATEGORIAS_PE, EC: CATEGORIAS_EC, PA: CATEGORIAS_PA,
};

/** Las cifras del dolor de cada país. */
const CIFRAS_POR_PAIS: Record<PaisServilleta, typeof CIFRAS_PROBLEMA> = {
  CO: CIFRAS_PROBLEMA,
  US: CIFRAS_PROBLEMA_US,
  BO: CIFRAS_PROBLEMA_BO,
  BR: CIFRAS_PROBLEMA_BR,
  CL: CIFRAS_PROBLEMA_CL,
  PE: CIFRAS_PROBLEMA_PE,
  EC: CIFRAS_PROBLEMA_EC,
  PA: CIFRAS_PROBLEMA_PA,
};

/** Las credenciales de Gano Excel al pie de los números, por país. Las de Estados
 *  Unidos salen de la presentación del liderazgo de EE. UU. (mar 2026, con las
 *  mismas cifras que la de Gano Excel USA): en el país desde 2003, sede corporativa
 *  en el sur de California (Pomona). «Más de 60 países» se queda igual en los dos:
 *  ese material dice «más de 70», y la cifra se cambia en todas partes o en ninguna. */
/*  En Bolivia desde 2018: lo dice el One to One de Gano Itouch Bolivia (mayo 2026, p. 2; queswa.app
 *  docs/gano/bolivia). Las oficinas (Santa Cruz y La Paz) son de recogida: no se cuentan. */
const CREDENCIALES: Record<PaisServilleta, string> = {
  CO: '30 años · Más de 60 países · Nueve sedes en Colombia',
  US: '30 años · Más de 60 países · En Estados Unidos desde 2003',
  BO: '30 años · Más de 60 países · En Bolivia desde 2018',
  // «Presença no Brasil desde 2025» (folleto de Gano Excel Brasil, 2026).
  BR: '30 anos · Mais de 60 países · No Brasil desde 2025',
  // El año de llegada de cada uno, de los catálogos de creatuactivo.com (HISTORIA_*)
  // y queswa.app docs/gano/<país>: Chile 2023, Perú 2013, Ecuador 2016, Panamá 2015.
  CL: '30 años · Más de 60 países · En Chile desde 2023',
  PE: '30 años · Más de 60 países · En Perú desde 2013',
  EC: '30 años · Más de 60 países · En Ecuador desde 2016',
  PA: '30 años · Más de 60 países · En Panamá desde 2015',
};

/** Tasa fija del fabricante para más de 60 países. No es la TRM del mercado. */
const TRM = 4500;
/** BOLIVIANOS POR DÓLAR en los precios de Gano Bolivia (6 dic 2026): el ESP1 vale
 *  Bs 2.000 y USD 200 en el resto del plan, el ESP3 Bs 10.000 y USD 1.000. No es el
 *  tipo de cambio del mercado (unos Bs 11,7). Los bonos también se liquidan a Bs 10 por
 *  dólar: lo confirman las cuentas del One to One de Gano Itouch Bolivia (mayo 2026; queswa.app
 *  docs/gano/bolivia). */
const BS_POR_USD = 10;
/** REAIS POR DÓLAR en el folleto de Gano Excel Brasil 2026 («US$ 1 = R$ 6»): el ESP 3
 *  vale R$ 6.000 y USD 1.000, y el GEN 1 del ESP 3 R$ 900 y USD 150. No es el cambio del
 *  mercado: el plan paga en dólares y se convierte. */
const BRL_POR_USD = 6;
/** PESOS CHILENOS POR DÓLAR DEL PLAN (13 dic 2026): el plan de Chile usa 1.000 pesos
 *  donde los otros países usan un dólar. El ESP 3 vale $1.000.000 y USD 1.000 en el
 *  resto del plan; el GEN 1 del ESP 3, $150.000; cada GCV del Binario paga 1.000
 *  pesos al porcentaje (Plan Servilleta de Gano iTouch Chile, mayo 2025; queswa.app
 *  docs/gano/chile). No es el cambio del mercado. */
const CLP_POR_USD = 1000;
/** Bono GEN5 por paquete, generación por generación (USD) — COMP_GEN5_04 del arsenal
 *  de compensación. Cada paquete que se compra deja bono en su generación y en las
 *  cuatro de arriba, y el paquete propio es el techo: el ejemplo supone el mismo
 *  paquete arriba y abajo. La quinta va con su valor completo (100 PV en el mes),
 *  igual que el simulador de WhatsApp (GEN5_POR_PAQUETE en wa-simulador.ts). El panel
 *  la muestra como la tabla del Flow —valor × paquetes = subtotal por generación— y
 *  cierra con el total atado a sus compras (Director, 1 nov 2026). */
const GEN5_POR_GENERACION: Record<'ESP1' | 'ESP2' | 'ESP3', number[]> = {
  ESP1: [25, 5, 5, 5, 10],
  ESP2: [75, 10, 10, 10, 20],
  ESP3: [150, 20, 20, 20, 40],
};

/** Las columnas de la tabla del bono: el Visionario primero, como anclaje. */
const PAQUETES_GEN5: { k: 'ESP1' | 'ESP2' | 'ESP3'; nombre: string; nombreBR: string }[] = [
  { k: 'ESP3', nombre: 'Visionario', nombreBR: 'ESP 3' },
  { k: 'ESP2', nombre: 'Empresarial', nombreBR: 'ESP 2' },
  { k: 'ESP1', nombre: 'Inicial', nombreBR: 'ESP 1' },
];

const enUSD = (n: number) => n.toLocaleString('en-US');
const enCOP = (n: number) => n.toLocaleString('es-CO');
/** Bolivia escribe los miles con punto, como Colombia: «Bs 2.000». Chile también. */
const enBOB = enCOP;
/** Lo que cada país ve en el botón de moneda: Colombia pesos o dólares, Estados
 *  Unidos solo dólares, Bolivia bolivianos o dólares. */
type Moneda = 'COP' | 'USD' | 'BOB' | 'BRL' | 'CLP';
/** Chile en pesos chilenos, con el botón para verlo en dólares; Perú, Ecuador y Panamá
 *  ya cobran en dólares (13 dic 2026). */
const MONEDAS: Record<PaisServilleta, readonly Moneda[]> = {
  CO: ['COP', 'USD'], US: ['USD'], BO: ['BOB', 'USD'], BR: ['BRL', 'USD'],
  CL: ['CLP', 'USD'], PE: ['USD'], EC: ['USD'], PA: ['USD'],
};
const ROTULO_MONEDA: Record<Moneda, string> = { COP: 'COP', USD: 'USD', BOB: 'Bs', BRL: 'R$', CLP: 'CLP' };

export default function PitchDeckPage() {
  const [slide, setSlide] = useState(1);
  const [beat, setBeat] = useState(0);
  // Lo que se escribe a máquina (el credo de la 1, la pregunta de la 7, el credo de la 9)
  // se escribe solo la primera vez que se ve la pantalla (26 nov 2026): al volver, el
  // socio ya lo leyó y no tiene que esperarlo. Una pantalla queda «escrita» al dejarla.
  const [escritas, setEscritas] = useState<number[]>([]);
  const slidePrevio = useRef(slide);
  useEffect(() => {
    const previa = slidePrevio.current;
    if (previa === slide) return;
    slidePrevio.current = slide;
    setEscritas((e) => (e.includes(previa) ? e : [...e, previa]));
  }, [slide]);
  const yaEscrita = (n: number) => (escritas.includes(n) ? 'pd-escrito' : '');
  const [isFullscreen, setIsFullscreen] = useState(false);
  // MODO VERTICAL PARA MEET (Director, 10 oct 2026 — portado de la servilleta
  // vieja). Un monitor horizontal no puede ir a pantalla completa en vertical,
  // así que se SIMULA: un iframe de esta misma página a tamaño de celular
  // (412×732 lógicos, que dispara el diseño de teléfono), escalado para llenar la
  // pantalla, centrado en negro y en pantalla completa nativa. `isKiosk` = esta
  // instancia corre DENTRO del iframe (?kiosk=1): sin guía, sin botones de modo,
  // sin reportar avance (lo reporta la página de afuera).
  const [isKiosk, setIsKiosk] = useState(false);
  const [verticalMode, setVerticalMode] = useState(false);
  const [vScale, setVScale] = useState(1);
  const vOverlayRef = useRef<HTMLDivElement | null>(null);
  const vIframeRef = useRef<HTMLIFrameElement | null>(null);
  const [refSocio, setRefSocio] = useState<string | null>(null);
  // La ficha de una línea del producto (índice en CATEGORIAS), o null si está cerrada.
  // En la tira caben cuatro miniaturas y ahí no se lee nada: cada una abre su imagen
  // en grande con lo que hace valiosa a esa línea.
  const [linea, setLinea] = useState<number | null>(null);

  // Simuladores
  // ⚠️ MONEDA: COP por defecto (Director, 26 sep 2026) — en Colombia se muestra solo
  // pesos, y cada cifra sale en UNA moneda, nunca las dos a la vez. Fuera de
  // Colombia arranca en dólares (Director, 11 oct 2026: «para quien está afuera
  // es mejor dólar»): el país lo da /api/pais, y si no llega se queda en pesos.
  // El botón sigue a un toque, y lo que la persona elija no se lo pisa nadie.
  // ESTADOS UNIDOS (26 nov 2026): su versión vive en /servilleta/estados-unidos
  // (src/lib/servilleta-pais.ts). Allá todo va en dólares y sin el botón de moneda.
  // BOLIVIA (6 dic 2026): /servilleta/bolivia, en bolivianos de entrada, con el botón
  // para verlo en dólares. Se entra con Kit de Inicio, como en Colombia (Director,
  // 12 dic 2026): el ejemplo son 4 cajas de PIOIR Café, y el 10 % es el del Kit.
  const pais = paisDeRuta(usePathname());
  const enUS = pais === 'US';
  const enBO = pais === 'BO';
  const sinKit = enUS;
  // BRASIL (6 dic 2026; aprobada el 10 dic): el mismo deck en portugués. Cada texto visible pasa
  // por `t(español, portugués)`; los datos tienen su versión _BR. Brasil sí tiene Kit
  // Inicial (el 10 %), así que no entra en `sinKit`.
  const pt = pais === 'BR';
  const t = (es: string, ptBR: string) => (pt ? ptBR : es);
  const elementos = pt ? ELEMENTOS_BR : ELEMENTOS;
  const acciones = pt ? ACCIONES_BR : ACCIONES;
  const puntosDiferencia = pt ? PUNTOS_DIFERENCIA_BR : PUNTOS_DIFERENCIA;
  const credoPalabras = pt ? CREDO_PALABRAS_BR : CREDO_PALABRAS;
  // El <html> de la raíz dice «es»: en Brasil el lector de pantalla y el traductor del
  // navegador deben saber que la página está en portugués.
  useEffect(() => {
    if (!pt) return;
    const antes = document.documentElement.lang;
    document.documentElement.lang = 'pt-BR';
    return () => { document.documentElement.lang = antes; };
  }, [pt]);
  // Tienen video Colombia, Estados Unidos, Perú, Ecuador (13 dic 2026) y Brasil (17 dic 2026, en portugués): cada uno dice
  // sus cifras y su moneda. Sin video, no va el botón ni se abre con `?video=1`.
  // Bolivia, Chile y Panamá esperan el suyo, con su voz (memoria «voz por país»).
  const hayVideo = pais === 'CO' || enUS || pais === 'PE' || pais === 'EC' || pt;
  // Las líneas del producto de cada país: cuatro en Colombia, tres en Estados Unidos,
  // dos en Bolivia, una en Brasil (Trufado), dos en Chile, tres en Perú, cuatro en
  // Ecuador y tres en Panamá.
  const lineas = LINEAS_POR_PAIS[pais];
  // Chile: su café no lleva Ganoderma (trufa en polvo, como Brasil).
  const enCL = pais === 'CL';
  // Quién paga el bono (Director, 13 dic 2026): en los países de Gano iTouch (Chile, Perú,
  // Ecuador y Panamá), Gano iTouch; en los demás, Gano Excel. Gano Excel sigue siendo el
  // fabricante en todos.
  const pagaElBono = pais === 'CL' || pais === 'PE' || pais === 'EC' || pais === 'PA' ? 'Gano iTouch' : 'Gano Excel';
  const [moneda, setMonedaEstado] = useState<Moneda>(MONEDAS[pais][0]);
  const monedaElegida = useRef(false);
  const setMoneda = (m: Moneda) => { monedaElegida.current = true; setMonedaEstado(m); };
  useEffect(() => {
    // Solo la de Colombia mira la conexión: Estados Unidos y Bolivia ya son su moneda.
    if (pais !== 'CO') return;
    fetch('/api/pais')
      .then((r) => r.json())
      .then(({ pais: paisConexion }: { pais: string | null }) => {
        if (paisConexion && paisConexion !== 'CO' && !monedaElegida.current) setMonedaEstado('USD');
      })
      .catch(() => {});
  }, [pais]);
  // PARA EXPLICAR EN VIVO (Director, 2 nov 2026): tocar una generación la enciende
  // (y apaga las otras); tocar el total enciende la suma de arriba abajo; las
  // teclas 1 a 5 encienden la generación y la 0 la suma. Las flechas ya cambian
  // de pantalla, por eso los números.
  const [gen5Activa, setGen5Activa] = useState<number | null>(null);
  // La tabla del Bono GEN5 va detrás de un botón (6 dic 2026): primero la escena simple.
  const [verTablaGen5, setVerTablaGen5] = useState(false);
  // En el teléfono la tabla muestra un paquete a la vez, el Visionario de entrada.
  const [gen5Paq, setGen5Paq] = useState<'ESP1' | 'ESP2' | 'ESP3'>('ESP3');
  const [gen5Sumando, setGen5Sumando] = useState(false);
  const gen5SumaTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const encenderSumaGen5 = useCallback(() => {
    setGen5Activa(null);
    if (gen5SumaTimer.current) clearTimeout(gen5SumaTimer.current);
    setGen5Sumando(false);
    // Un cuadro después, para que la animación arranque de cero si ya corría.
    requestAnimationFrame(() => {
      setGen5Sumando(true);
      gen5SumaTimer.current = setTimeout(() => setGen5Sumando(false), 1500);
    });
  }, []);
  const [nivel12, setNivel12] = useState(12);
  const [tarifa12, setTarifa12] = useState(0); // índice en TARIFAS_12: el Kit, al 10%

  // El socio del ?ref: la última pantalla lo nombra y abre su WhatsApp. Sin ref,
  // o si la consulta falla, la pantalla queda genérica.
  const [socio, setSocio] = useState<{ nombre: string; whatsapp: string | null } | null>(null);
  // Sin socio —visita orgánica, o un ?ref que no se encuentra— la conversación es
  // con el equipo, por el WhatsApp Business (Director, 1 oct 2026). Hasta ese día
  // la pantalla quedaba sin botón y quien la abría solo no tenía a quién escribir.
  // Se espera a la consulta: con ?ref, el equipo no asoma mientras carga el socio.
  const [sinSocio, setSinSocio] = useState(false);
  useEffect(() => {
    let ref: string | null = null;
    try { ref = new URL(window.location.href).searchParams.get('ref'); } catch { /* sin ref */ }
    // Desde el menú se llega sin ?ref (1 oct 2026): quien entró antes por el enlace
    // de un socio lo trae guardado (tracking.js lo deja en `constructor_ref`, y el
    // catálogo ya lo lee así). Esa persona ve a su socio, no al equipo.
    if (!ref) { try { ref = localStorage.getItem('constructor_ref'); } catch { /* sin almacenamiento */ } }
    if (!ref) { setSinSocio(true); return; }
    setRefSocio(ref);
    fetch(`/api/constructor/${encodeURIComponent(ref)}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => { if (d?.nombre) setSocio({ nombre: d.nombre, whatsapp: d.whatsapp ?? null }); else setSinSocio(true); })
      .catch(() => setSinSocio(true));
  }, []);
  const waEquipo = `https://wa.me/${WHATSAPP_SIN_SOCIO}?text=${encodeURIComponent(t('Hola, acabo de ver la presentación de CreaTuActivo.', 'Olá, acabei de ver a apresentação da CreaTuActivo.'))}`;

  // ── Hasta dónde llegó (1 oct 2026) ─────────────────────────────────────────
  // De quien abría la presentación solo se sabía la página: no si pasó de la
  // primera pantalla ni si llegó al botón del final. Se guarda la pantalla más
  // lejana, si llegó al final y si tocó el WhatsApp (/api/track/presentacion).
  // ⚠️ Cada escritura dispara un webhook: solo en hitos, nunca en cada pantalla.
  // ⚠️ En FILA, una después de otra: la ruta lee la ficha y escribe encima, así
  // que dos peticiones cruzadas se pisan. Probado en producción el 1 oct 2026:
  // pasando rápido, la de la pantalla 7 llegó después de la de la 10 y la ficha
  // quedó «completa» en la pantalla 7.
  const colaAvance = useRef<Promise<unknown>>(Promise.resolve());
  const reportarAvance = useCallback((datos: {
    pantalla?: number; completa?: boolean; whatsapp?: boolean; en_vivo?: boolean;
    video?: { v: string; seg: number; dur: number; enlace?: boolean }; paso?: { pantalla: number; beat: number };
  }) => {
    const fingerprint = (window as any).FrameworkIAA?.fingerprint;
    if (!fingerprint) return;
    if (new URLSearchParams(window.location.search).get('kiosk') === '1') return;
    colaAvance.current = colaAvance.current.then(() => fetch('/api/track/presentacion', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ fingerprint, ...datos }),
      keepalive: true,
    })).catch(() => {});
  }, []);
  const primerNombre = socio?.nombre?.trim().split(/\s+/)[0] ?? null;
  const waSocio = socio?.whatsapp && primerNombre
    ? `https://wa.me/${socio.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(t(`Hola ${primerNombre}, acabo de ver la presentación de CreaTuActivo.`, `Olá ${primerNombre}, acabei de ver a apresentação da CreaTuActivo.`))}`
    : null;

  // EL NOMBRE DEL PROSPECTO, EN VIVO (Director, 30 sep 2026). El socio presenta a
  // su nombre y, en la última pantalla, toca su nombre y escribe el de la persona
  // que tiene enfrente: «en su caso, esta pantalla dirá el suyo». Es la prueba en
  // vivo de la personalización de Queswa.app. Solo cambia lo que se VE: el
  // botón queda sin enlace mientras se muestra otro nombre, porque abriría el
  // WhatsApp del socio con el nombre del prospecto. Al salir de la pantalla vuelve
  // el nombre del socio.
  const [nombreDemo, setNombreDemo] = useState<string | null>(null);
  const [editandoNombre, setEditandoNombre] = useState(false);
  const [nombreEscrito, setNombreEscrito] = useState('');
  const nombreVisible = nombreDemo ?? primerNombre;
  useEffect(() => {
    if (slide !== TOTAL_SLIDES) { setNombreDemo(null); setEditandoNombre(false); }
  }, [slide]);
  // Quien escribe un nombre en la demo es el socio presentando: esa ficha deja de
  // generarle avisos (`dispositivo_del_socio`), o cada reunión le sonaría a él.
  const demoReportada = useRef(false);
  const confirmarNombre = (valor: string) => {
    const v = valor.trim();
    const otro = !!v && v.toLowerCase() !== (primerNombre ?? '').toLowerCase();
    setNombreDemo(otro ? v : null);
    setEditandoNombre(false);
    if (otro && !demoReportada.current) { demoReportada.current = true; reportarAvance({ en_vivo: true }); }
  };

  // Los hitos: un tercio, dos tercios y el final. Un salto (teclado, retroceso)
  // reporta el hito más alto que alcanzó, una sola vez cada uno.
  // EL PASO MÁS LEJANO, BEAT INCLUIDO (6 nov 2026): los hitos no ven dentro de la
  // pantalla 5 (10 beats) ni de la 8 (3), y entre los hitos 4 y 6 era donde se iba
  // la gente. Viaja con cada hito y, si avanzó desde el último envío, al salir de la
  // página o cambiar de app (en el teléfono `pagehide` no siempre llega). Una o dos
  // escrituras más por visita, y el campo no dispara avisos en el Dashboard.
  // Lo lee scripts/medir-avance-presentacion.mjs.
  const pasoMax = useRef({ pantalla: 0, beat: 0 });
  const pasoEnviado = useRef({ pantalla: 0, beat: -1 });
  const pasoDespues = (a: { pantalla: number; beat: number }, b: { pantalla: number; beat: number }) =>
    a.pantalla > b.pantalla || (a.pantalla === b.pantalla && a.beat > b.beat);
  useEffect(() => {
    const p = { pantalla: slide, beat };
    if (pasoDespues(p, pasoMax.current)) pasoMax.current = p;
  }, [slide, beat]);
  const enviarPaso = useCallback(() => {
    if (!pasoMax.current.pantalla || !pasoDespues(pasoMax.current, pasoEnviado.current)) return;
    pasoEnviado.current = { ...pasoMax.current };
    reportarAvance({ paso: pasoEnviado.current });
  }, [reportarAvance]);
  useEffect(() => {
    const alOcultar = () => { if (document.visibilityState === 'hidden') enviarPaso(); };
    window.addEventListener('pagehide', enviarPaso);
    document.addEventListener('visibilitychange', alOcultar);
    return () => {
      window.removeEventListener('pagehide', enviarPaso);
      document.removeEventListener('visibilitychange', alOcultar);
    };
  }, [enviarPaso]);

  const hitosReportados = useRef(new Set<number>());
  useEffect(() => {
    const hito = [...HITOS_PRESENTACION].reverse().find((h) => slide >= h);
    if (!hito || hitosReportados.current.has(hito)) return;
    hitosReportados.current.add(hito);
    const paso = pasoDespues(pasoMax.current, pasoEnviado.current) ? { ...pasoMax.current } : undefined;
    if (paso) pasoEnviado.current = paso;
    reportarAvance({ pantalla: slide, completa: slide === TOTAL_SLIDES || undefined, paso });
  }, [slide, reportarAvance]);

  const tarifa = TARIFAS_12[tarifa12];
  // Los montos viven en pesos (las tablas del plan de Colombia) y se convierten a la
  // tasa fija de Gano: pesos → dólares (TRM) → bolivianos (BS_POR_USD).
  const monto = (cop: number) => moneda === 'COP'
    ? <>${enCOP(cop)}<span className="u"> COP</span></>
    : moneda === 'BOB'
      ? <><span className="u">Bs </span>{enBOB(Math.round(cop / TRM * BS_POR_USD))}</>
      : moneda === 'BRL'
        ? <><span className="u">R$ </span>{enBOB(Math.round(cop / TRM * BRL_POR_USD))}</>
        : moneda === 'CLP'
          ? <>${enBOB(Math.round(cop / TRM * CLP_POR_USD))}<span className="u"> CLP</span></>
          : <>${enUSD(Math.round(cop / TRM))}<span className="u"> USD</span></>;
  const montoCorto = (cop: number) =>
    moneda === 'COP' ? `$${enCOP(cop)}`
      : moneda === 'BOB' ? `Bs ${enBOB(Math.round(cop / TRM * BS_POR_USD))}`
        : moneda === 'BRL' ? `R$ ${enBOB(Math.round(cop / TRM * BRL_POR_USD))}`
          : moneda === 'CLP' ? `$${enBOB(Math.round(cop / TRM * CLP_POR_USD))}`
            : `$${enUSD(Math.round(cop / TRM))}`;

  // Bola de nieve: el thumb crece con el nivel (la metáfora, literal).

  // ¿La persona bajó a leer la guía? Con el deck casi fuera de vista, el teclado
  // deja de pasar diapositivas (las flechas y la barra espaciadora vuelven a
  // desplazar la página) y los videos se pausan.
  const deckRef = useRef<HTMLDivElement | null>(null);
  const [leyendoGuia, setLeyendoGuia] = useState(false);
  useEffect(() => {
    const deck = deckRef.current;
    if (!deck || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      ([entry]) => setLeyendoGuia(entry.intersectionRatio < 0.25),
      { threshold: [0, 0.25, 0.5] }
    );
    observer.observe(deck);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (!leyendoGuia) return;
    deckRef.current?.querySelectorAll('video').forEach((v) => v.pause());
  }, [leyendoGuia]);

  // LA GUÍA SE ABRE EN LA ÚLTIMA PANTALLA (Director, 13 oct 2026). En la portada,
  // el gesto natural en un teléfono es deslizar hacia arriba, y eso sacaba el deck
  // de la vista y mostraba la guía: la persona creía que la presentación era ese
  // texto (le pasó al propio Director, que sabe que el deck se pasa de lado). Por
  // eso la página no baja hasta la última pantalla, cuando ya se sabe que el deck es
  // lateral; ahí la guía queda debajo, con su señal (.pd-a-la-guia).
  // ⚠️ La guía NO se quita del HTML ni se oculta: Google la lee con un viewport
  // tan alto como la página, y es lo que la posiciona. Solo se bloquea el
  // desplazamiento (html:has(.pd-root[data-guia="cerrada"]) en el CSS).
  // También cierra el otro escape: en las pantallas que se desplazan por dentro
  // (el producto, los números), el final del desplazamiento seguía hacia la página.
  // Si la página llega YA desplazada —un enlace de Google con #:~:text=, la
  // posición que el navegador restaura al recargar, el tabulador que enfoca el
  // botón de la guía—, la persona vino a leer: la guía queda abierta.
  const [guiaPorEnlace, setGuiaPorEnlace] = useState(false);
  const guiaAbierta = slide === TOTAL_SLIDES || guiaPorEnlace;
  const guiaBloqueada = useRef(true);
  // ¿La persona ya tocó la pantalla, giró la rueda o usó el teclado? Un
  // desplazamiento que llega DESPUÉS de un gesto es suyo; uno que llega antes lo
  // hizo el navegador (el enlace de Google con #:~:text=, la posición que
  // restaura al recargar).
  const huboGesto = useRef(false);
  useEffect(() => {
    if (guiaAbierta) { guiaBloqueada.current = false; return; }
    // Volvió a una pantalla anterior con la página a medio bajar: sube al deck.
    if (!guiaBloqueada.current) window.scrollTo(0, 0);
    guiaBloqueada.current = true;
  }, [guiaAbierta]);
  useEffect(() => {
    // LA GUÍA NO SE ABRE CON EL DEDO (Director, 18 oct 2026: «las personas en la
    // primera diapositiva tienden a hacer scroll hacia abajo, perdiéndose la
    // presentación»). Hasta este día, CUALQUIER desplazamiento con la guía
    // bloqueada la abría para siempre: si un navegador dejaba pasar el gesto
    // (sin soporte de :has, un WebView viejo), el dedo en la portada era justo
    // lo que el bloqueo existe para impedir. Ahora el desplazamiento de la
    // persona se devuelve al deck, y solo el del navegador abre la guía.
    // ⚠️ No se fija el body con position: fixed: el documento quedaría del alto
    // de la pantalla y Google, que renderiza con una ventana tan alta como la
    // página, dejaría de ver la guía entera.
    const marcar = () => { huboGesto.current = true; };
    const opciones: AddEventListenerOptions = { passive: true, capture: true };
    const gestos = ['touchstart', 'wheel', 'keydown', 'pointerdown'] as const;
    gestos.forEach((g) => window.addEventListener(g, marcar, opciones));
    const revisar = () => {
      if (!guiaBloqueada.current || window.scrollY <= 0) return;
      // El de la persona vuelve entero, sin umbral: 39 px corridos ya le cortan
      // el HUD. El del navegador abre la guía solo pasados 40 px.
      if (huboGesto.current) window.scrollTo(0, 0);
      else if (window.scrollY > 40) setGuiaPorEnlace(true);
    };
    revisar();
    window.addEventListener('scroll', revisar, { passive: true });
    // El tabulador que llega a la guía (un enlace, el botón de Queswa): vino a
    // leer. Se desbloquea en el acto, antes del desplazamiento que provoca el
    // foco, para que ese desplazamiento no se devuelva al deck.
    const guia = document.getElementById('guia-plan-servilleta');
    const alEnfocar = () => {
      if (!guiaBloqueada.current) return;
      guiaBloqueada.current = false;
      setGuiaPorEnlace(true);
    };
    guia?.addEventListener('focusin', alEnfocar);
    return () => {
      gestos.forEach((g) => window.removeEventListener(g, marcar, opciones));
      window.removeEventListener('scroll', revisar);
      guia?.removeEventListener('focusin', alEnfocar);
    };
  }, []);
  const irALaGuia = (e: React.MouseEvent) => {
    e.preventDefault();
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    document.getElementById('guia-plan-servilleta')
      ?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  };

  const touchStartX = useRef(0);
  const touchStartY = useRef(0);
  const touchLastX = useRef(0);
  const touchLastY = useRef(0);
  const swipeIgnore = useRef(false);

  // ⚠️ Las dos transiciones se calculan con los valores actuales y NO anidando un
  // setSlide dentro del updater de setBeat: un updater debe ser puro, React lo
  // ejecuta dos veces en desarrollo y el efecto colateral se pierde — con esa
  // versión el deck no pasaba de la primera pantalla (bug real, 23 sep 2026).
  const avanzar = useCallback(() => {
    if (beat < beatsOf(slide) - 1) { setBeat(beat + 1); return; }
    const sig = siguienteDe(slide);
    if (sig) { setSlide(sig); setBeat(0); }
  }, [slide, beat]);

  const retroceder = useCallback(() => {
    if (beat > 0) { setBeat(beat - 1); return; }
    const destino = anteriorDe(slide);
    if (destino) {
      setSlide(destino);
      // El retroceso aterriza en el ÚLTIMO beat de la pantalla destino: quien
      // vuelve quiere ver de nuevo el remate, no empezar esa pantalla otra vez.
      setBeat(beatsOf(destino) - 1);
    }
  }, [slide, beat]);

  const irA = useCallback((n: number) => {
    setSlide(n);
    setBeat(0);
  }, []);

  // LA PRESENTACIÓN EN VIDEO (Director, 30 oct 2026): el botón de la pantalla 1
  // rueda el deck entero en voz (VIDEO_PLAN_SERVILLETA, 3 min). El socio elige si
  // lo rueda o si presenta él, igual que con el «Cómo funciona» que vivió en la
  // pantalla 5 del 13 al 30 oct 2026 y salió de ahí. Al terminar, el deck salta a
  // la 9: el video cierra con «el siguiente paso es una conversación con quien le
  // compartió este video», y la 9 pone el nombre y el WhatsApp de ese socio. Si se
  // cierra antes, se queda en la 1. Va en ventana, no en la diapositiva, para que
  // la pantalla siga igual para quien presenta. Visto al 80 %, Queswa no le vuelve
  // a ofrecer el «Cómo funciona»: el video ya lo contó.
  const [videoPresentacion, setVideoPresentacion] = useState(false);
  // En qué punto va el ciclo de «La diferencia» (CicloPropiedad lo avisa): enciende sus números.
  const [etapaDif, setEtapaDif] = useState(-1);
  // EL VIDEO COMO ACCIÓN PRINCIPAL PARA QUIEN LA VE SOLO (6 nov 2026, Director): el
  // deck se apoya en la voz del socio (la 3 solo nombra los sectores, la definición
  // con Uber va hablada, «Su día» va sin voz), pero quien la ve en su teléfono con el
  // enlace de un socio casi siempre la ve sin él: en los 60 días hasta el 5 nov, unas
  // 22 fichas pasaron el deck, y en los últimos 30 solo 2 empezaron el video. Con
  // socio, en el celular y la tableta el botón crece y es lo que se ve primero. En el computador no
  // cambia: ahí presenta el socio, por Meet o en el modo vertical (kiosco), que va
  // en computador. El texto del botón es el mismo. Se mide comparando cuántos
  // empiezan el video antes y después del 6 nov (medir-video-presentacion.mjs).
  const [videoPrincipal, setVideoPrincipal] = useState(false);
  useEffect(() => {
    if (!refSocio || isKiosk) { setVideoPrincipal(false); return; }
    const nav = navigator as Navigator & { userAgentData?: { mobile?: boolean } };
    setVideoPrincipal(dispositivoDe(nav.userAgent, nav.userAgentData?.mobile) !== 'computador');
  }, [refSocio, isKiosk]);
  const alTerminarVideoPresentacion = () => {
    // Se lee antes de cerrar: al cerrarse la ventana la marca se limpia.
    const porEnlace = videoPorEnlace.current;
    setVideoPresentacion(false);
    irA(TOTAL_SLIDES);
    // QUIEN LLEGÓ POR EL ENLACE DIRECTO TERMINA EN QUESWA (13 nov 2026, Director):
    // viene de una publicación, casi siempre sin haber hablado con el socio, y el
    // paso que sigue en el funnel es la conversación con Queswa. El chat se abre
    // con el cursor listo, sobre la última pantalla, que conserva el nombre y el
    // WhatsApp del socio para cuando lo cierre. En /servilleta el chat es el web en
    // todos los dispositivos (DeferredOrb), así que no hay salto a otra app. Con el
    // botón de la pantalla 1 no se abre: ahí suele presentar el socio en vivo.
    // En Brasil no se abre: el chat de la web atiende en español; el de WhatsApp sí habla portugués.
    if (porEnlace && !pt) {
      setTimeout(() => window.dispatchEvent(new CustomEvent('open-queswa', { detail: { origen: 'video', enfocar: true } })), 350);
    }
  };
  // EL VIDEO DIRECTO DESDE UN ENLACE (12 nov 2026, Director): `?video=1` —y el
  // enlace corto `/{slug}/video`— abre esta misma ventana al cargar, para quien
  // llega de una publicación a «ver el video». El navegador no deja arrancar con
  // voz un video que la persona no ha tocado, así que la ventana espera con un
  // solo botón encima; si el navegador sí lo deja arrancar (computador con
  // permiso), el botón se quita solo. Es la misma ventana del botón de la
  // pantalla 1: la medición y el salto a la última pantalla no cambian.
  const [videoEsperaToque, setVideoEsperaToque] = useState(false);
  const videoPresentacionRef = useRef<HTMLVideoElement | null>(null);
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    if (!hayVideo || q.get('video') !== '1' || q.get('kiosk') === '1') return;
    videoPorEnlace.current = true;
    setVideoEsperaToque(true);
    setVideoPresentacion(true);
  }, [hayVideo]);
  useEffect(() => {
    if (videoPresentacion && videoEsperaToque) {
      videoPresentacionRef.current?.play().catch(() => { /* espera el toque */ });
    }
  }, [videoPresentacion, videoEsperaToque]);
  // Al cerrar la ventana, el botón de la pantalla 1 vuelve a arrancar con voz, y
  // lo que se vea después ya no cuenta como llegado por el enlace.
  useEffect(() => {
    if (!videoPresentacion) return;
    return () => { setVideoEsperaToque(false); videoPorEnlace.current = false; };
  }, [videoPresentacion]);
  // HASTA DÓNDE SE VE EL VIDEO (2 nov 2026, fase 2 de la auditoría visual): el segundo
  // más lejano y la versión, para comparar la retención de una versión con la de la
  // siguiente. Se reporta al empezar, al cruzar el 25, 50, 75 y 95 %, al cerrar y al
  // salir de la página; la ruta guarda el máximo, y el campo no dispara avisos.
  const videoVisto = useRef({ seg: 0, dur: 0, enviado: -1, cuartos: 0 });
  // ¿Llegó por el enlace directo (?video=1)? Viaja con el reporte, para separar su
  // tráfico del botón de la pantalla 1 (medir-enlace-video.mjs).
  const videoPorEnlace = useRef(false);
  // Cada país rueda su video (26 nov 2026): el de Estados Unidos se mide como `usa-v7`,
  // el de Perú como `pe-v1` y el de Ecuador como `ec-v1`.
  const videoPlan = enUS ? VIDEO_PLAN_SERVILLETA_US
    : pais === 'PE' ? VIDEO_PLAN_SERVILLETA_PE
    : pais === 'EC' ? VIDEO_PLAN_SERVILLETA_EC
    : pt ? VIDEO_PLAN_SERVILLETA_BR
    : VIDEO_PLAN_SERVILLETA;
  const versionVideo = videoPlan.match(/-((?:usa-|pe-|ec-|br-)?v\d+)\.mp4$/)?.[1] ?? 'v0';
  const enviarVideoVisto = useCallback(() => {
    const r = videoVisto.current;
    if (!r.dur || r.seg <= r.enviado) return;
    r.enviado = r.seg;
    reportarAvance({ video: { v: versionVideo, seg: r.seg, dur: Math.round(r.dur), ...(videoPorEnlace.current ? { enlace: true } : {}) } });
  }, [reportarAvance, versionVideo]);
  useEffect(() => {
    if (!videoPresentacion) return;
    videoVisto.current = { seg: 0, dur: 0, enviado: -1, cuartos: 0 };
    window.addEventListener('pagehide', enviarVideoVisto);
    return () => { window.removeEventListener('pagehide', enviarVideoVisto); enviarVideoVisto(); };
  }, [videoPresentacion, enviarVideoVisto]);

  // LA HERRAMIENTA POR DENTRO (Director, 18 oct 2026): queswa.app en una ventana del
  // tamaño de un celular sobre el deck. Desde el 2 nov 2026 el botón vive en la pieza
  // de la herramienta y abre la portada, donde Queswa acompaña al socio y le marca la
  // ruta; hasta ese día vivía en la máquina de ventas y abría en Enlaces, que sigue a
  // un toque en la barra de abajo. El socio ya tiene la sesión abierta en su
  // navegador. En el teléfono (o si el navegador no abre ventanas) cae a pestaña
  // nueva. ⚠️ Nombre fijo de ventana: un segundo toque la reutiliza en vez de abrir otra.
  const abrirQueswaAppPorDentro = () => {
    window.open(
      'https://queswa.app/',
      'queswa-app-por-dentro',
      'popup=yes,width=412,height=780,noopener',
    );
  };

  // ── Los videos del deck (10 oct 2026) ──────────────────────────────────────
  // Cada <video> declara su beat en data-beat="pantalla-beat". Solo el activo
  // reproduce; el abandonado se pausa y rebobina — el control central de media
  // de la servilleta, adaptado. Con movimiento reducido del sistema, el video no
  // arranca y queda el poster.
  useEffect(() => {
    const reduce = typeof window !== 'undefined'
      && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const activo = `${slide}-${beat}`;
    document.querySelectorAll<HTMLVideoElement>('video[data-beat]').forEach((v) => {
      if (v.dataset.beat === activo && !reduce) {
        v.play().catch(() => { /* autoplay bloqueado: queda el poster */ });
      } else {
        v.pause();
        try { v.currentTime = 0; } catch { /* sin metadata todavía */ }
      }
    });
  }, [slide, beat]);

  // Enlace a una pantalla (2 oct 2026): `?pantalla=8` abre en la de los números
  // (fue la 9 hasta el 18 oct 2026, cuando salió «Qué hace usted»).
  // Queswa se lo da al socio que quiere estudiar Los 12 Niveles y mover el
  // porcentaje él mismo; sin el parámetro se entra por la portada, como siempre.
  useEffect(() => {
    try {
      const p = Number(new URL(window.location.href).searchParams.get('pantalla'));
      if (Number.isInteger(p) && p >= 1 && p <= TOTAL_SLIDES) {
        // Un enlace viejo a la 4 («Dos sectores», retirada) abre en la oportunidad.
        if (p === 4) { irA(3); return; }
        irA(p);
        if (BEAT_DEL_ENLACE[p]) setBeat(BEAT_DEL_ENLACE[p]);
      }
    } catch { /* sin parámetro */ }
  }, [irA]);

  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) document.documentElement.requestFullscreen?.().catch(() => {});
    else document.exitFullscreen?.().catch(() => {});
  }, []);

  useEffect(() => {
    const onFs = () => setIsFullscreen(!!document.fullscreenElement);
    document.addEventListener('fullscreenchange', onFs);
    return () => document.removeEventListener('fullscreenchange', onFs);
  }, []);

  // ¿Esta instancia es el iframe del modo vertical? La clase va en <html> porque
  // la guía es hermana del deck, no hija, y también tiene que ocultarse.
  useEffect(() => {
    if (new URLSearchParams(window.location.search).get('kiosk') !== '1') return;
    setIsKiosk(true);
    document.documentElement.classList.add('kiosk');
    return () => document.documentElement.classList.remove('kiosk');
  }, []);

  // El marco de 412×732 escala para llenar la pantalla sin deformarse.
  useEffect(() => {
    if (!verticalMode) return;
    const W = 412, H = 732;
    const calc = () => setVScale(Math.min(window.innerHeight / H, window.innerWidth / W));
    calc();
    window.addEventListener('resize', calc);
    return () => window.removeEventListener('resize', calc);
  }, [verticalMode]);

  // El modo vertical es también pantalla completa NATIVA del marco; salir de ella
  // (Esc del navegador) cierra el modo, y cerrar con ✕ sale de los dos. Los
  // videos de afuera se pausan: el que se presenta es el de adentro.
  useEffect(() => {
    if (!verticalMode) return;
    deckRef.current?.querySelectorAll('video').forEach((v) => v.pause());
    vOverlayRef.current?.requestFullscreen?.().catch(() => {});
    const onFs = () => { if (!document.fullscreenElement) setVerticalMode(false); };
    const onEsc = (e: KeyboardEvent) => { if (e.key === 'Escape') setVerticalMode(false); };
    document.addEventListener('fullscreenchange', onFs);
    window.addEventListener('keydown', onEsc);
    return () => {
      document.removeEventListener('fullscreenchange', onFs);
      window.removeEventListener('keydown', onEsc);
      if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    };
  }, [verticalMode]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (t && /^(INPUT|TEXTAREA)$/.test(t.tagName)) return;
      // Con la ficha de una línea abierta, las flechas pasan a la línea vecina y Esc
      // la cierra: el deck no se mueve por debajo.
      if (linea !== null) {
        if (e.key === 'Escape') setLinea(null);
        else if (e.key === 'ArrowRight') setLinea((linea + 1) % lineas.length);
        else if (e.key === 'ArrowLeft') setLinea((linea + lineas.length - 1) % lineas.length);
        return;
      }
      // Con el video de la presentación abierto, el teclado no mueve el deck: Esc lo
      // cierra y la barra espaciadora queda para el reproductor.
      if (videoPresentacion) { if (e.key === 'Escape') setVideoPresentacion(false); return; }
      if (leyendoGuia || verticalMode) return;
      // En el bono, los números encienden una generación (1-5) o la suma (0); si la tabla
      // está cerrada, la abren.
      // Esc la cierra y vuelve a la escena (Director, 6 dic 2026).
      if (slide === 8 && beat === 3 && verTablaGen5 && e.key === 'Escape') {
        e.preventDefault();
        setVerTablaGen5(false);
        return;
      }
      if (slide === 8 && beat === 3 && /^[0-5]$/.test(e.key)) {
        e.preventDefault();
        setVerTablaGen5(true);
        if (e.key === '0') encenderSumaGen5();
        else setGen5Activa((g) => (g === Number(e.key) - 1 ? null : Number(e.key) - 1));
        return;
      }
      if (['ArrowRight', 'ArrowDown', ' ', 'PageDown'].includes(e.key)) { e.preventDefault(); avanzar(); }
      else if (['ArrowLeft', 'ArrowUp', 'PageUp'].includes(e.key)) { e.preventDefault(); retroceder(); }
      else if (e.key === 'f' || e.key === 'F') toggleFullscreen();
      else if (e.key === 'Home') irA(1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [avanzar, retroceder, toggleFullscreen, irA, linea, leyendoGuia, verticalMode, videoPresentacion, slide, beat, encenderSumaGen5, verTablaGen5]);

  // La tabla del bono se cierra al salir de su beat: al volver se ve la escena.
  useEffect(() => { if (!(slide === 8 && beat === 3)) setVerTablaGen5(false); }, [slide, beat]);

  // El clic avanza, salvo sobre controles. La lista es amplia a propósito: un
  // clic dentro del simulador que cambiara de pantalla sería un caos en vivo.
  const onClickSlide = (e: React.MouseEvent) => {
    const t = e.target as HTMLElement;
    if (t.closest('button, a, input, label, .panel, .no-advance')) return;
    avanzar();
  };

  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
    touchLastX.current = e.touches[0].clientX;
    touchLastY.current = e.touches[0].clientY;
    // SOLO los <input>: arrastrar el thumb de un slider es horizontal legítimo.
    swipeIgnore.current = !!(e.target as HTMLElement).closest('input');
  };

  const onTouchMove = (e: React.TouchEvent) => {
    touchLastX.current = e.touches[0].clientX;
    touchLastY.current = e.touches[0].clientY;
  };

  const evaluarSwipe = (endX: number, endY: number) => {
    if (swipeIgnore.current) { swipeIgnore.current = false; return; }
    // La ventana del video vive dentro del deck: un gesto sobre ella no pasa
    // diapositivas por debajo.
    if (videoPresentacion) return;
    // Tampoco la ficha de una línea: se cierra con ×, no pasando la pantalla.
    if (linea !== null) return;
    const dx = touchStartX.current - endX;
    const dy = touchStartY.current - endY;
    // Guard de eje: un scroll vertical que derive en X no debe navegar.
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      if (dx > 0) avanzar(); else retroceder();
    }
  };

  const nivelSel = PROYECCION_12[nivel12 - 1];
  const totalDistribuidores = Math.pow(2, nivelSel.level + 1) - 2;

  return (
    <>
      {/* El CSS va por dangerouslySetInnerHTML y NO como hijo de <style> (30 sep 2026):
         como hijo, React lo escapa en el servidor (' → &#x27;, > → &gt;) y dentro de
         <style> el navegador no decodifica entidades, así que el CSS llegaba roto
         y la hidratación fallaba en toda la página. */}
      <style dangerouslySetInnerHTML={{ __html: `
        .pd-root {
          --pd-gold: var(--color-brand, #C5A059);
          --pd-data: var(--color-data, #22D3EE);
          --pd-bg: var(--color-bg-primary, #0F1115);
          --pd-elev: var(--color-bg-elevated, #15171C);
          --pd-text: var(--color-text-primary, #E0DFDB);
          --pd-muted: var(--color-text-muted, #878681);
          /* Primer piso de la página (10 oct 2026): antes era una capa fija; ahora
             ocupa la primera pantalla y debajo va la guía (GuiaPlanServilleta). */
          position: relative; width: 100%; height: 100vh; height: 100dvh;
          background: var(--pd-bg);
          color: var(--pd-text);
          font-family: var(--font-sans);
          overflow: hidden;
          touch-action: pan-y;
        }
        .pd-root * { box-sizing: border-box; }

        /* ── HUD ─────────────────────────────────────────────────────────── */
        .pd-hud {
          position: absolute; top: 0; left: 0; right: 0; height: 56px;
          display: flex; align-items: center; justify-content: space-between;
          padding: 0 clamp(16px, 4vw, 40px);
          z-index: 40; pointer-events: none;
        }
        .pd-brand {
          font-family: var(--font-mono); font-size: 0.62rem; letter-spacing: 0.28em;
          color: var(--pd-muted); text-transform: uppercase;
        }
        .pd-hud-right { display: flex; align-items: center; gap: 14px; pointer-events: auto; }
        .pd-hud-left { display: flex; align-items: center; gap: 14px; margin-right: 14px; }
        .pd-pais { display: flex; pointer-events: auto; position: relative; }
        .pd-pais .sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
        .pd-pais select {
          appearance: none; -webkit-appearance: none;
          background: transparent; border: 1px solid rgba(255,255,255,0.14); border-radius: 4px;
          color: var(--pd-text); font-family: var(--font-mono); font-size: 0.6rem;
          letter-spacing: 0.12em; text-transform: uppercase;
          padding: 4px 20px 4px 8px; cursor: pointer; transition: border-color 0.2s;
          background-image: linear-gradient(45deg, transparent 50%, #94A3B8 50%), linear-gradient(135deg, #94A3B8 50%, transparent 50%);
          background-position: calc(100% - 10px) 50%, calc(100% - 6px) 50%;
          background-size: 4px 4px; background-repeat: no-repeat;
        }
        .pd-pais select:hover, .pd-pais select:focus-visible { border-color: rgba(197,160,89,0.45); outline: none; }
        .pd-pais option { background: #15171C; color: #E5E5E5; text-transform: none; }
        .pd-dots { display: flex; gap: 7px; }
        .pd-dot {
          width: 7px; height: 7px; border-radius: 50%; padding: 0;
          border: 1px solid rgba(255,255,255,0.22); background: transparent;
          cursor: pointer; transition: all 0.25s;
        }
        .pd-dot.done { border-color: rgba(197,160,89,0.45); background: rgba(197,160,89,0.28); }
        .pd-dot.active { border-color: var(--pd-gold); background: var(--pd-gold); transform: scale(1.35); }
        .pd-fs {
          background: transparent; border: 1px solid rgba(255,255,255,0.14);
          color: var(--pd-muted); font-family: var(--font-mono); font-size: 0.6rem;
          letter-spacing: 0.18em; padding: 7px 11px; cursor: pointer; transition: all 0.25s;
        }
        .pd-fs:hover { color: var(--pd-gold); border-color: rgba(197,160,89,0.45); }
        .pd-fs-corto { display: none; }
        .pd-vertical { display: flex; align-items: center; padding: 6px 9px; }
        /* Dentro del kiosco no hay pantalla completa propia: la pone el marco. */
        .kiosk .pd-fs-principal { display: none; }
        /* El aviso de cookies lo muestra la página de afuera (mismo origen, misma
           decisión guardada); dentro del marco solo taparía la diapositiva. */
        .kiosk [data-cookie-banner] { display: none !important; }
        /* En el marco de 732px de alto alguna pantalla se pasa por poco: se puede
           desplazar, pero sin la barra dorada a la vista de Meet. */
        .kiosk, .kiosk * { scrollbar-width: none; }
        .kiosk ::-webkit-scrollbar { display: none; }
        /* Modo vertical: marco portrait centrado en negro, encima de todo. */
        .pd-vertical-overlay {
          position: fixed; inset: 0; z-index: 10000; background: #000;
          display: flex; align-items: center; justify-content: center; overflow: hidden;
        }
        .pd-vertical-marco { flex: none; transform-origin: center center; }
        .pd-vertical-marco iframe { width: 100%; height: 100%; border: 0; display: block; background: #0F1115; }
        .pd-vertical-salir {
          position: fixed; top: 16px; right: 16px; z-index: 10001;
          width: 44px; height: 44px; cursor: pointer;
          display: flex; align-items: center; justify-content: center;
          background: rgba(8,9,12,0.8); border: 1px solid rgba(197,160,89,0.5);
          color: var(--color-brand, #C5A059); font-size: 20px; line-height: 1;
        }
        .pd-vertical-salir:hover { background: rgba(197,160,89,0.16); border-color: rgba(197,160,89,0.85); }
        .pd-counter {
          position: absolute; bottom: 14px; right: clamp(16px, 4vw, 40px);
          font-family: var(--font-mono); font-size: 0.6rem; letter-spacing: 0.2em;
          color: #3d4048; z-index: 40;
        }

        /* La guía se abre en la última pantalla (13 oct 2026): antes, la página no
           baja. Va desde el primer HTML, sin esperar a React, para que el primer
           gesto en la portada tampoco la descubra. Ver guiaAbierta en el código.
           ⚠️ SOLO en html, nunca en body: el body del sitio mide la pantalla
           (h-full), y con overflow hidden se vuelve su propio contenedor — un
           enlace directo a la guía la desplazaba dentro del body, fuera del alcance
           de la ventana, y la persona quedaba viendo la guía sin poder bajar. */
        html:has(.pd-root[data-guia="cerrada"]) { overflow: hidden; }

        /* La señal: discreta, por debajo del botón de WhatsApp en peso. */
        .pd-a-la-guia {
          display: inline-flex; align-items: center; gap: 8px;
          margin-top: 2.2rem; padding: 6px 0; white-space: nowrap;
          font-family: var(--font-mono); font-size: 0.6rem; letter-spacing: 0.2em;
          color: var(--pd-muted); text-decoration: none;
          animation: pdGuiaEntra 0.6s ease 0.8s both;
          transition: color 0.25s;
        }
        .pd-a-la-guia:hover { color: var(--pd-gold); }
        .pd-a-la-guia .flecha { display: inline-block; font-size: 0.8rem; animation: pdGuiaFlecha 2.4s ease-in-out 1.4s infinite; }
        :fullscreen .pd-a-la-guia { display: none; }
        @keyframes pdGuiaEntra { from { opacity: 0; } to { opacity: 1; } }
        @keyframes pdGuiaFlecha { 0%, 60%, 100% { transform: translateY(0); } 30% { transform: translateY(3px); } }
        @media (prefers-reduced-motion: reduce) {
          .pd-a-la-guia, .pd-a-la-guia .flecha { animation: none; }
        }

        /* ── Pantallas ───────────────────────────────────────────────────── */
        /* margin:auto en el hijo centra cuando sobra espacio y NO recorta por
           arriba cuando falta — con justify-content: center, el contenido alto se
           salía de la pantalla por el borde superior y quedaba inalcanzable. */
        .pd-slide {
          position: absolute; inset: 0;
          display: flex; flex-direction: column;
          padding: 74px clamp(20px, 6vw, 80px) 56px;
          opacity: 0; visibility: hidden; pointer-events: none;
          transition: opacity 0.5s ease;
          overflow-y: auto; cursor: pointer;
        }
        .pd-slide.on { opacity: 1; visibility: visible; pointer-events: auto; }
        .pd-wrap { width: 100%; max-width: 980px; margin: auto; }

        .pd-eyebrow {
          font-family: var(--font-mono); font-size: 0.62rem; letter-spacing: 0.32em;
          color: var(--pd-data); text-transform: uppercase; margin: 0 0 1.6rem;
        }
        .pd-h2 {
          font-family: var(--font-sans); font-weight: 700; text-transform: uppercase;
          letter-spacing: 0.02em; line-height: 1.08;
          font-size: clamp(1.7rem, 4.6vw, 3.1rem); margin: 0 0 1.5rem;
          color: #FFFFFF;
        }
        .pd-p {
          font-size: clamp(1rem, 2.1vw, 1.32rem); line-height: 1.62;
          color: var(--color-text-body, #C8C7C2); margin: 0 0 1.1rem; max-width: 46ch;
        }
        /* Viñetas del deck (Director, 28 sep 2026): mismo cuerpo que .pd-p, marcador
           dorado sobrio. Nacieron para despiezar «Por qué ahora». */
        .pd-vinetas {
          list-style: none; margin: 0 0 1.1rem; padding: 0; max-width: 46ch;
        }
        .pd-vinetas li {
          font-size: clamp(1rem, 2.1vw, 1.32rem); line-height: 1.62;
          color: var(--color-text-body, #C8C7C2);
          position: relative; padding-left: 1.15rem;
        }
        .pd-vinetas li::before {
          content: '·'; position: absolute; left: 0;
          color: var(--pd-gold); font-weight: 700;
        }
        .pd-gold { color: var(--pd-gold); }
        /* La bisagra: la línea más grande de la pantalla después del titular.
           Es el giro del deck entero, así que pesa como tal. */
        .pd-bisagra {
          font-family: var(--font-sans); font-weight: 700; text-transform: uppercase;
          font-size: clamp(1.5rem, 3.8vw, 2.5rem); line-height: 1.1; letter-spacing: 0.01em;
          color: var(--pd-gold); margin: 2rem 0 1.2rem;
        }
        /* La de la pantalla 2 (6 dic 2026): en minúsculas y con menos peso, como quien lo dice. */
        .pd-bisagra.pd-bisagra--suave { text-transform: none; font-weight: 500; letter-spacing: 0; line-height: 1.2; }
        .pd-kicker {
          font-family: var(--font-mono); font-size: 0.72rem; letter-spacing: 0.16em;
          color: var(--pd-muted); text-transform: uppercase; margin-top: 2rem;
        }

        /* ── 1 · El credo ────────────────────────────────────────────────── */
        /* Playfair se pide por su variable propia. Hasta el 8 oct 2026 era
           obligatorio: --font-serif se declara en :root y --font-playfair vivía en
           el <body>, así que el token llegaba vacío y el titular caía a Inter. Hoy
           las variables de next/font están en <html> y var(--font-serif) también
           sirve; esto se deja como está porque funciona igual. */
        .pd-credo .pd-credo-titulo, .pd-credo .pd-credo-linea {
          font-family: var(--font-playfair), Georgia, serif; font-weight: 400;
          font-size: clamp(1.55rem, 4.2vw, 3rem); line-height: 1.3;
          margin: 0 0 1.4rem; color: #FFFFFF; max-width: 22ch;
        }
        .pd-credo .segunda { color: var(--pd-gold); max-width: 26ch; }
        /* A máquina: cada palabra aparece a su turno y el cursor cian va en la que se escribe. */
        .pd-tw { position: relative; }
        .pd-slide.on .pd-tw { animation: pdTw 0.01s both; animation-delay: calc(0.15s + var(--i) * 0.11s); }
        @keyframes pdTw { from { opacity: 0; } to { opacity: 1; } }
        .pd-tw::after { content: ''; position: absolute; right: -0.14em; top: 0.12em; bottom: 0.08em;
          width: 0.07em; background: var(--pd-data, #22D3EE); opacity: 0; }
        .pd-slide.on .pd-tw::after { animation: pdTwCursor 0.11s linear; animation-delay: calc(0.15s + var(--i) * 0.11s); }
        .pd-slide.on .pd-tw.fin::after { animation: pdTwParpadeo 0.5s step-end 4; animation-delay: calc(0.15s + var(--i) * 0.11s); }
        @keyframes pdTwCursor { from, to { opacity: 1; } }
        @keyframes pdTwParpadeo { 0% { opacity: 1; } 50% { opacity: 0; } }
        .pd-escrito .pd-tw, .pd-escrito .pd-tw::after { animation: none !important; }
        @media (prefers-reduced-motion: reduce) { .pd-slide.on .pd-tw, .pd-slide.on .pd-tw::after { animation: none; } }
        .pd-credo-rule {
          width: 56px; height: 1px; background: var(--pd-gold); margin: 2.4rem 0 1.2rem;
        }

        /* ── 5 · La propuesta y la oscilación ───────────────────────────────────────────── */
        .pd-beat { position: absolute; inset: 0; display: flex; flex-direction: column;
          padding: 74px clamp(20px, 6vw, 80px) 56px; overflow-y: auto;
          opacity: 0; visibility: hidden; transition: opacity 0.45s ease; }
        .pd-beat > * { margin-block: auto; }
        .pd-beat.on { opacity: 1; visibility: visible; }
        .pd-demo {
          margin-top: 1.6rem; background: transparent; border: 1px solid var(--pd-gold);
          color: var(--pd-gold); font-family: var(--font-mono); font-size: 0.68rem;
          letter-spacing: 0.2em; padding: 13px 22px; cursor: pointer; transition: all 0.25s;
        }
        .pd-demo:hover { background: var(--pd-gold); color: #0F1115; }

        /* ── 5 · Las tarjetas (Director, 7 nov 2026) ─────────────────────────
           Los tres elementos en Queswa.app y las dos acciones: una idea por
           diapositiva, título corto y tarjetas con título y subtítulo cortos. El
           borde es el vidrio neutro de la marca; el oro, solo en hover. */
        .pd-tarjetas-wrap { width: 100%; max-width: 1080px; margin: auto; text-align: center; }
        .pd-tarjetas-wrap .pd-eyebrow { text-align: center; margin-bottom: 1rem; }
        .pd-tarjetas-titulo {
          font-family: var(--font-sans); font-weight: 700; text-transform: uppercase;
          font-size: clamp(1.45rem, 3.8vw, 2.7rem); line-height: 1.1; letter-spacing: 0.01em;
          color: #FFFFFF; margin: 0 auto clamp(1.6rem, 5vh, 3rem); text-wrap: balance;
        }
        .pd-tarjetas, .pd-flujo {
          display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); text-align: left;
        }
        .pd-tarjetas { gap: clamp(12px, 2vw, 24px); }
        .pd-tarjeta {
          display: flex; flex-direction: column; flex: 1;
          background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.1);
          border-radius: 14px; padding: clamp(18px, 2.4vw, 30px);
          transition: border-color 0.3s ease;
        }
        .pd-tarjeta:hover { border-color: rgba(197,160,89,0.45); }
        .pd-tarjeta-icono { display: block; color: var(--color-titanium, #94A3B8); margin-bottom: 1.1rem; }
        .pd-tarjeta--queswa-icono .pd-tarjeta-icono { color: var(--pd-data); }
        .pd-tarjeta-rotulo {
          font-family: var(--font-mono); font-size: 0.62rem; letter-spacing: 0.24em;
          text-transform: uppercase; color: var(--color-titanium, #94A3B8); margin: 0 0 0.9rem;
        }
        .pd-tarjeta-titulo {
          font-family: var(--font-sans); font-weight: 700; color: #FFFFFF;
          font-size: clamp(1.05rem, 1.9vw, 1.45rem); line-height: 1.2; margin: 0 0 0.55rem;
        }
        .pd-tarjeta-sub {
          color: var(--color-text-body, #C8C7C2); font-size: clamp(0.95rem, 1.5vw, 1.1rem);
          line-height: 1.5; margin: 0;
        }
        .pd-demo.pd-demo--tarjeta {
          margin-top: auto; align-self: flex-start; padding: 10px 14px;
          font-size: 0.6rem; letter-spacing: 0.16em;
        }
        .pd-tarjeta-sub:has(+ .pd-demo--tarjeta) { padding-bottom: 1.3rem; }
        /* Entran una tras otra: el ritmo de tres, sin pedirle un toque a nadie. */
        .pd-beat.on .pd-tarjetas > *, .pd-beat.on .pd-flujo > * { animation: pdEntra 0.6s ease-out both; }
        .pd-beat.on .pd-tarjetas > :nth-child(1), .pd-beat.on .pd-flujo > :nth-child(1) { animation-delay: 0.15s; }
        .pd-beat.on .pd-tarjetas > :nth-child(2), .pd-beat.on .pd-flujo > :nth-child(2) { animation-delay: 0.85s; }
        .pd-beat.on .pd-tarjetas > :nth-child(3), .pd-beat.on .pd-flujo > :nth-child(3) { animation-delay: 1.55s; }

        /* Las dos acciones. La del centro es el trabajo que no hace usted: carbón
           elevado y el cian de «Queswa en línea». Una luz recorre el flujo
           (Compartir → Queswa → Recibir); cuando llega al centro, el halo late, y
           cuando llega a Recibir, el borde se enciende en oro: ahí está el premio. */
        .pd-flujo { --hueco: clamp(30px, 4vw, 56px); gap: var(--hueco); }
        .pd-flujo-paso { position: relative; display: flex; }
        .pd-tarjeta--queswa {
          background: #15171C; border-color: rgba(34,211,238,0.4);
          box-shadow: 0 0 34px rgba(34,211,238,0.08);
        }
        .pd-tarjeta--queswa .pd-tarjeta-rotulo { color: var(--pd-data); }
        /* Los dos pasos (6 dic 2026): Compartir y Recibir grandes, Queswa angosto en medio. */
        .pd-flujo--pasos { grid-template-columns: minmax(0, 1fr) minmax(0, 0.62fr) minmax(0, 1fr); align-items: center; }
        .pd-flujo--pasos .pd-flujo-paso { align-self: stretch; align-items: center; }
        .pd-flujo--pasos .pd-tarjeta:not(.pd-conector) { align-self: stretch; }
        .pd-flujo--pasos .pd-tarjeta-titulo {
          font-size: clamp(1.7rem, 3.4vw, 2.7rem); text-transform: uppercase;
          letter-spacing: 0.01em; line-height: 1.05; margin-bottom: 0.7rem;
        }
        .pd-conector { align-items: center; text-align: center; padding: clamp(14px, 1.8vw, 22px) clamp(12px, 1.4vw, 18px); }
        .pd-conector-icono { color: var(--pd-data); line-height: 0; margin-bottom: 0.6rem; }
        .pd-conector-texto { margin: 0; font-size: clamp(0.88rem, 1.3vw, 1rem); line-height: 1.45;
          color: var(--color-text-body, #C8C7C2); text-wrap: balance; }
        .pd-luz {
          position: absolute; top: 50%; left: calc(-1 * var(--hueco)); width: var(--hueco);
          height: 1px; background: rgba(197,160,89,0.35);
        }
        .pd-luz::before {
          content: ''; position: absolute; right: 1px; top: -3px; width: 7px; height: 7px;
          border-top: 1px solid rgba(197,160,89,0.6); border-right: 1px solid rgba(197,160,89,0.6);
          transform: rotate(45deg);
        }
        .pd-luz::after {
          content: ''; position: absolute; top: -3px; left: 0; width: 7px; height: 7px;
          border-radius: 50%; background: #F1E3BE; opacity: 0;
          box-shadow: 0 0 10px 3px rgba(197,160,89,0.7);
        }
        .pd-beat.on .pd-luz--1::after { animation: pdLuz1 6s 2.4s infinite; }
        .pd-beat.on .pd-luz--2::after { animation: pdLuz2 6s 2.4s infinite; }
        .pd-beat.on .pd-tarjeta--queswa { animation: pdHalo 6s 2.4s infinite; }
        .pd-beat.on .pd-flujo-paso:nth-child(3) .pd-tarjeta { animation: pdLlega 6s 2.4s infinite; }
        @keyframes pdLuz1 {
          0% { left: 0; opacity: 0; } 3% { opacity: 1; }
          15% { left: calc(100% - 7px); opacity: 1; } 18%, 100% { left: calc(100% - 7px); opacity: 0; }
        }
        @keyframes pdLuz2 {
          0%, 38% { left: 0; opacity: 0; } 41% { opacity: 1; }
          53% { left: calc(100% - 7px); opacity: 1; } 56%, 100% { left: calc(100% - 7px); opacity: 0; }
        }
        @keyframes pdHalo {
          0%, 15% { box-shadow: 0 0 34px rgba(34,211,238,0.08); border-color: rgba(34,211,238,0.4); }
          23% { box-shadow: 0 0 60px rgba(34,211,238,0.28); border-color: rgba(34,211,238,0.85); }
          40%, 100% { box-shadow: 0 0 34px rgba(34,211,238,0.08); border-color: rgba(34,211,238,0.4); }
        }
        /* La campana de Recibir: suena cuando la luz llega y su «1» aparece la primera
           vez y se queda. Rojo de alerta del sistema: es el globo de una notificación. */
        .pd-flujo-paso .pd-tarjeta { position: relative; }
        .pd-campana { position: absolute; top: 14px; right: 16px; color: var(--pd-gold); line-height: 0; }
        .pd-campana svg { transform-origin: 50% 8%; }
        .pd-campana-n { position: absolute; top: -6px; right: -8px; min-width: 18px; height: 18px;
          padding: 0 5px; border-radius: 9px; background: #F43F5E; color: #FFFFFF;
          font-family: var(--font-sans); font-size: 0.68rem; font-weight: 700; line-height: 18px;
          text-align: center; box-shadow: 0 0 0 2px var(--pd-bg); }
        .pd-beat.on .pd-campana svg { animation: pdTimbre 6s 2.4s infinite; }
        .pd-beat.on .pd-campana-n { animation: pdGlobo 0.45s 5.8s both; }
        @keyframes pdTimbre {
          0%, 56% { transform: rotate(0); } 59% { transform: rotate(16deg); }
          62% { transform: rotate(-14deg); } 65% { transform: rotate(9deg); }
          68% { transform: rotate(-5deg); } 71%, 100% { transform: rotate(0); }
        }
        @keyframes pdGlobo { 0% { transform: scale(0); } 70% { transform: scale(1.25); } 100% { transform: scale(1); } }
        @keyframes pdLlega {
          0%, 53% { border-color: rgba(255,255,255,0.1); }
          60% { border-color: rgba(197,160,89,0.75); }
          80%, 100% { border-color: rgba(255,255,255,0.1); }
        }
        @media (prefers-reduced-motion: reduce) {
          .pd-beat.on .pd-tarjetas > *, .pd-beat.on .pd-flujo > *,
          .pd-beat.on .pd-luz::after, .pd-beat.on .pd-tarjeta--queswa,
          .pd-beat.on .pd-flujo-paso:nth-child(3) .pd-tarjeta,
          .pd-beat.on .pd-campana svg, .pd-beat.on .pd-campana-n { animation: none; }
        }
        /* En el teléfono, una debajo de otra; en el flujo, la luz baja. */
        @media (max-width: 860px) and (min-height: 561px) {
          .pd-tarjetas, .pd-flujo { grid-template-columns: 1fr; }
          .pd-tarjetas { gap: 10px; }
          .pd-flujo { --hueco: 26px; }
          .pd-tarjeta { padding: 14px 16px; border-radius: 12px; }
          .pd-tarjetas .pd-tarjeta {
            display: grid; grid-template-columns: auto minmax(0, 1fr); column-gap: 14px; align-items: start;
          }
          .pd-tarjetas .pd-tarjeta-icono { grid-row: span 2; margin: 2px 0 0; }
          .pd-tarjetas .pd-demo--tarjeta { grid-column: 2; margin-top: 0.7rem; }
          .pd-tarjeta-sub:has(+ .pd-demo--tarjeta) { padding-bottom: 0; }
          .pd-tarjeta-rotulo { margin-bottom: 0.4rem; }
          .pd-tarjeta-titulo { font-size: 1.05rem; margin-bottom: 0.3rem; }
          .pd-tarjeta-sub { font-size: 0.92rem; }
          .pd-tarjetas-titulo { font-size: clamp(1.3rem, 6vw, 1.8rem); margin-bottom: 1.2rem; }
          .pd-luz { top: calc(-1 * var(--hueco)); left: 50%; width: 1px; height: var(--hueco); }
          .pd-luz::before { right: auto; left: -3px; top: auto; bottom: 1px; transform: rotate(135deg); }
          .pd-luz::after { left: -3px; top: 0; }
          .pd-beat.on .pd-luz--1::after { animation-name: pdLuzV1; }
          .pd-beat.on .pd-luz--2::after { animation-name: pdLuzV2; }
          .pd-flujo--pasos { grid-template-columns: 1fr; }
          .pd-flujo--pasos .pd-tarjeta-titulo { font-size: clamp(1.5rem, 7vw, 2rem); margin-bottom: 0.35rem; }
          .pd-flujo--pasos .pd-flujo-paso:nth-child(2) { justify-content: center; }
          .pd-conector { flex: 0 1 auto; width: min(100%, 300px); flex-direction: row; gap: 12px;
            text-align: left; padding: 10px 14px; }
          .pd-conector-icono { margin: 0; }
        }
        @keyframes pdLuzV1 {
          0% { top: 0; opacity: 0; } 3% { opacity: 1; }
          15% { top: calc(100% - 7px); opacity: 1; } 18%, 100% { top: calc(100% - 7px); opacity: 0; }
        }
        @keyframes pdLuzV2 {
          0%, 38% { top: 0; opacity: 0; } 41% { opacity: 1; }
          53% { top: calc(100% - 7px); opacity: 1; } 56%, 100% { top: calc(100% - 7px); opacity: 0; }
        }
        /* Teléfono girado: las tres a lo ancho, más compactas. */
        @media (max-height: 560px) {
          .pd-tarjetas-wrap .pd-eyebrow { display: none; }
          .pd-tarjetas-titulo { font-size: 1.25rem; margin-bottom: 0.9rem; }
          .pd-tarjeta { padding: 12px 14px; }
          .pd-tarjeta-icono { margin-bottom: 0.5rem; }
          .pd-tarjeta-titulo { font-size: 0.98rem; }
          .pd-tarjeta-sub { font-size: 0.85rem; }
        }

        /* ⚠️ margin:auto en los cuatro lados y NO 0 auto: el cero pisaba el
           margin-block:auto con el que .pd-beat centra a su hijo, y este beat era el
           único que se quedaba pegado arriba con media pantalla vacía debajo. */
        .pd-remate { text-align: center; max-width: 760px; margin: auto; }

        .pd-remate .grande {
          font-family: var(--font-sans); font-weight: 700; text-transform: uppercase;
          font-size: clamp(1.6rem, 4.6vw, 3.1rem); line-height: 1.1;
          color: var(--pd-gold); margin: 2rem 0 1.5rem;
        }
        .pd-remate .pd-cierre-linea {
          margin: 0 auto 0.5rem; text-align: center; max-width: 42ch; text-wrap: balance;
        }
        .pd-remate .pd-cierre-linea:last-of-type { margin-bottom: 0; }
        /* La definición del activo es otra idea, no la segunda mitad del porcentaje. */
        .pd-remate .pd-activo-linea { margin-top: 1.4rem; }
        /* Con el ciclo dibujado (2 nov 2026): en el teléfono el ciclo va debajo del texto;
           en el computador, a su derecha. */
        .pd-remate.pd-con-ciclo { max-width: 1120px; display: grid; justify-items: center; gap: 1.4rem; }
        .pd-con-ciclo-texto { text-align: center; }
        .pd-con-ciclo-texto .pd-eyebrow { text-align: center; }
        .pd-ciclo { display: block; width: min(360px, 88vw); height: auto; overflow: visible; }
        .pd-remate p.grande.pd-grande-blanco { color: #FFFFFF; margin-top: 0; }
        .pd-remate .pd-linea-fuerte { font-size: clamp(1.08rem, 2.2vw, 1.5rem); font-weight: 600; line-height: 1.4; }
        .pd-remate .pd-activo-linea.pd-linea-fuerte { color: #FFFFFF; }
        /* Los 12 niveles en barras (9 nov 2026); el alto, en el JSX. */
        .pd-barras { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); gap: clamp(3px, 0.8vw, 8px);
          height: clamp(96px, 17vh, 160px); margin: 0.4rem 0 1.1rem; }
        .pd-barra { display: grid; grid-template-rows: 1fr auto; gap: 6px; height: 100%; padding: 0;
          background: none; border: 0; cursor: pointer; }
        .pd-barra .c { position: relative; border-bottom: 1px solid rgba(255,255,255,0.14); }
        .pd-barra .b { position: absolute; left: 0; right: 0; bottom: 0; min-height: 2px; border-radius: 2px 2px 0 0;
          background: rgba(255,255,255,0.12); transition: background 0.3s ease; }
        .pd-barra.done .b { background: rgba(148,163,184,0.6); }
        .pd-barra.active .b { background: var(--pd-gold); }
        .pd-barra .l { font-family: var(--font-mono); font-size: 0.66rem; color: var(--pd-muted); text-align: center; }
        .pd-barra.active .l { color: var(--pd-gold); }
        .pd-barra:focus-visible { outline: 1px solid var(--pd-gold); outline-offset: 3px; }
        /* «La diferencia» (9 nov 2026): tres puntos numerados que se encienden con el ciclo. */
        .pd-dif-puntos { list-style: none; padding: 0; margin: 0 auto; max-width: 34rem; text-align: left;
          display: flex; flex-direction: column; gap: 0.85rem; }
        .pd-dif { display: grid; grid-template-columns: auto 1fr; column-gap: 0.9rem; align-items: baseline;
          opacity: 0.18; transition: opacity 0.5s ease; }
        .pd-dif .n { font-family: var(--font-mono); font-size: 0.8rem; letter-spacing: 0.08em; color: var(--pd-muted); }
        .pd-dif .t { font-family: var(--font-sans); font-weight: 700; font-size: clamp(1rem, 1.9vw, 1.3rem); color: #FFFFFF; line-height: 1.25; }
        .pd-dif .s { grid-column: 2; font-size: clamp(0.85rem, 1.4vw, 1rem); color: var(--pd-muted); line-height: 1.4; }
        .pd-dif.oro .t { color: var(--pd-gold); }
        .pd-dif.on { opacity: 1; }
        .pd-dif.on .n { color: var(--pd-gold); }
        .pd-dif.antes { opacity: 0.35; }
        .pd-dif-suma { margin: 1.1rem auto 0; max-width: 34rem; text-align: left; padding-top: 0.9rem;
          border-top: 1px solid rgba(255,255,255,0.1); font-family: var(--font-sans); font-weight: 700;
          font-size: clamp(1rem, 1.9vw, 1.3rem); color: #FFFFFF; opacity: 0.18; transition: opacity 0.6s ease; }
        .pd-dif-suma.on { opacity: 1; }
        /* En el computador y en el teléfono girado, dos columnas: apilado, el ciclo
           quedaba debajo del borde. */
        @media (min-width: 861px), (max-height: 560px) and (min-width: 600px) {
          .pd-remate.pd-con-ciclo { grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr); align-items: center; gap: 3rem; }
          .pd-con-ciclo-texto, .pd-con-ciclo-texto .pd-eyebrow { text-align: left; }
          .pd-con-ciclo-texto .pd-cierre-linea, .pd-con-ciclo-texto .pd-propuesta { margin-left: 0; text-align: left; }
          .pd-con-ciclo-texto .pd-dif-puntos, .pd-con-ciclo-texto .pd-dif-suma { margin-left: 0; }
          .pd-con-ciclo .grande.pd-grande-blanco { font-size: clamp(1.4rem, 3.3vw, 2.6rem); margin-bottom: 1.2rem; }
          .pd-ciclo { width: min(480px, 100%); }
        }
        @media (max-height: 560px) and (min-width: 600px) {
          .pd-remate.pd-con-ciclo { gap: 1.6rem; }
          .pd-con-ciclo .pd-eyebrow { margin-bottom: 0.8rem; }
          .pd-remate .pd-linea-fuerte { font-size: 1rem; }
          .pd-ciclo { width: min(330px, calc((100vh - 90px) * 1.56)); }
        }
        /* ── 6 · Producto ────────────────────────────────────────────────── */
        .pd-foto {
          position: absolute; inset: 0; background-size: cover; background-position: center;
          opacity: 0.3;
        }
        /* La taza a la vista (9 nov 2026): la foto entera a la derecha y un velo de
           carbón que solo cubre el lado del texto. */
        .pd-foto--cafe {
          opacity: 1; background-image: url(/images/servilleta/producto-cafe-wide.webp);
          background-position: 72% center;
        }
        .pd-foto--cafe::after {
          content: ''; position: absolute; inset: 0;
          background: linear-gradient(90deg, rgba(15,17,21,0.97) 0%, rgba(15,17,21,0.9) 34%,
            rgba(15,17,21,0.35) 62%, rgba(15,17,21,0.1) 100%);
        }
        .pd-producto { display: grid; grid-template-columns: minmax(0, 520px);
          position: relative; z-index: 2; }
        /* El Ganoderma en tres hechos: la cifra grande y su porqué debajo. */
        .pd-gano { margin-top: 2.2rem; border-top: 1px solid rgba(255,255,255,0.12); padding-top: 1.3rem; }
        .pd-gano-titulo { font-family: var(--font-mono); font-size: 0.6rem; letter-spacing: 0.2em;
          color: var(--pd-data); text-transform: uppercase; margin: 0 0 1.2rem; }
        .pd-gano-datos { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: clamp(14px, 2.4vw, 28px); }
        .pd-gano-dato .n { font-family: var(--font-sans); font-weight: 700; color: #FFFFFF;
          font-size: clamp(1.6rem, 3vw, 2.3rem); line-height: 1; margin: 0 0 0.55rem; }
        .pd-gano-dato .t { font-size: 0.86rem; line-height: 1.45;
          color: var(--color-text-body, #C8C7C2); margin: 0; }
        .pd-gano-colores { display: flex; gap: 5px; margin-top: 0.7rem; }
        .pd-gano-colores i { width: 11px; height: 11px; border-radius: 50%;
          border: 1px solid rgba(255,255,255,0.25); }
        .pd-producto .pd-demo { margin-top: 2rem; }

        /* La ficha de cada línea: la imagen y lo que la hace valiosa. */
        .pd-modal.pd-linea { width: min(94vw, 1040px); max-width: none; max-height: 90vh;
          overflow-y: auto; background: var(--pd-elev); border: 1px solid rgba(255,255,255,0.1);
          padding: 20px 28px 28px; }
        .pd-linea .pd-close { top: 10px; right: 16px; }
        .pd-linea-tabs { display: flex; flex-wrap: wrap; gap: 6px 22px; margin: 0 40px 20px 0;
          border-bottom: 1px solid rgba(255,255,255,0.08); }
        .pd-linea-tabs button { background: transparent; border: none; cursor: pointer;
          padding: 8px 0 10px; margin-bottom: -1px; border-bottom: 1px solid transparent;
          font-family: var(--font-mono); font-size: 0.6rem; letter-spacing: 0.16em;
          color: var(--pd-muted); transition: color 0.2s, border-color 0.2s; }
        .pd-linea-tabs button:hover { color: var(--pd-text); }
        .pd-linea-tabs button.on { color: var(--pd-gold); border-bottom-color: var(--pd-gold); }
        .pd-linea-cuerpo { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
          gap: clamp(20px, 3.5vw, 40px); align-items: center; animation: pdLineaIn 0.35s ease both; }
        @keyframes pdLineaIn { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }
        /* La imagen se amplía con los dedos (ImagenAmpliable.tsx): el marco recorta
           y no deja pasar el gesto al navegador, que aquí no puede hacer zoom. */
        .pd-linea-cuerpo .pd-zoom { width: 100%; max-height: 68vh; aspect-ratio: 1 / 1;
          overflow: hidden; touch-action: none; cursor: zoom-in; user-select: none;
          -webkit-user-select: none; -webkit-touch-callout: none; }
        .pd-linea-cuerpo .pd-zoom.ampliada { cursor: grab; }
        .pd-modal .pd-linea-cuerpo .pd-zoom img { width: 100%; height: 100%; max-height: none;
          object-fit: cover; transform-origin: center; will-change: transform;
          pointer-events: none; }
        .pd-linea-n { font-family: var(--font-mono); font-size: 0.6rem; letter-spacing: 0.24em;
          color: var(--pd-data); text-transform: uppercase; margin: 0 0 0.8rem; }
        .pd-linea-titulo { font-family: var(--font-playfair), Georgia, serif; font-weight: 400;
          font-size: clamp(1.5rem, 2.8vw, 2.2rem); line-height: 1.2; color: #FFFFFF; margin: 0 0 1rem; }
        .pd-linea-texto { font-size: clamp(0.95rem, 1.4vw, 1.08rem); line-height: 1.6;
          color: var(--color-text-body, #C8C7C2); margin: 0 0 1.3rem; }
        .pd-linea-rasgos { list-style: none; margin: 0; padding: 0; }
        .pd-linea-rasgos li { display: grid; grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr);
          gap: 14px; padding: 0.7rem 0; border-top: 1px solid rgba(255,255,255,0.08); }
        .pd-linea-rasgos .k { font-weight: 600; color: #FFFFFF; font-size: 0.95rem; }
        .pd-linea-rasgos .v { color: var(--pd-text); font-size: 0.95rem; line-height: 1.45; }

        /* ── 2 · El dolor, en cifras ────────────────────────────────────── */
        .pd-cifras-lista { display: grid; grid-template-columns: repeat(3, 1fr);
          gap: clamp(16px, 3vw, 32px); margin-top: 0.4rem; }
        /* Colombia y Estados Unidos llevan dos cifras desde el 29 nov 2026. */
        .pd-cifras-lista--dos { grid-template-columns: repeat(2, 1fr); }
        .pd-cifra { border-top: 1px solid rgba(255,255,255,0.14); padding-top: 1.1rem; }
        .pd-cifra .n { font-family: var(--font-sans); font-weight: 700; color: #FFFFFF;
          font-size: clamp(1.5rem, 3.2vw, 2.3rem); line-height: 1.1; margin: 0 0 0.6rem; }
        .pd-cifra .t { font-size: clamp(0.95rem, 1.6vw, 1.08rem); line-height: 1.5;
          color: var(--color-text-body, #C8C7C2); margin: 0 0 0.8rem; }
        /* La pregunta del cierre: en computador partía en «…SALIR DEL / CICLO?» y
           dejaba huérfana la palabra que la amarra al credo. */
        .pd-cifras .pd-bisagra { text-wrap: balance; }
        .pd-cifra .f { font-family: var(--font-mono); font-size: 0.58rem; letter-spacing: 0.14em;
          color: var(--pd-muted); text-transform: uppercase; margin: 0; }
        /* La proporción en imagen: lo encendido es lo que la cifra cuenta. */
        .pd-cifra-iconos { display: flex; gap: 5px; margin: 0 0 0.75rem; }
        .pd-cifra-iconos svg { width: 21px; height: 21px; fill: rgba(255,255,255,0.13); flex: none; }
        /* EN ROJO DE ALERTA (Director, 26 nov 2026, como en el video v19): lo que la cifra
           cuenta se enciende en el rojo de estado de la paleta, una cifra tras otra, y late
           una vez. La cifra sigue en blanco: el rojo va solo en la proporción. */
        .pd-cifra { --d: calc(0.5s + var(--c, 0) * 1.1s); }
        .pd-cifra-iconos svg.on { fill: #F43F5E; }
        .pd-slide.on .pd-cifra-iconos svg.on {
          animation: pdIcono 0.3s ease-out both, pdLatido 0.7s ease-out both;
          animation-delay: calc(var(--d) + var(--k) * 0.07s), calc(var(--d) + var(--n) * 0.07s + 0.3s); }
        @keyframes pdIcono { from { fill: rgba(255,255,255,0.13); } to { fill: #F43F5E; } }
        @keyframes pdLatido {
          0%, 100% { transform: scale(1); filter: none; }
          40% { transform: scale(1.22); filter: drop-shadow(0 0 6px rgba(244,63,94,0.75)); } }
        .pd-cifra-barra { position: relative; height: 12px; margin: 0.45rem 0 1.05rem;
          background: rgba(255,255,255,0.13); }
        .pd-cifra-barra span { position: absolute; left: 0; top: 0; bottom: 0; background: #F43F5E; }
        .pd-slide.on .pd-cifra-barra span {
          animation: pdBarra 0.9s cubic-bezier(.2,.7,.2,1) both, pdLatidoBarra 0.7s ease-out both;
          animation-delay: var(--d), calc(var(--d) + 0.9s); }
        @keyframes pdLatidoBarra { 0%, 100% { box-shadow: none; } 40% { box-shadow: 0 0 12px rgba(244,63,94,0.8); } }
        @keyframes pdBarra { from { transform: scaleX(0); } to { transform: scaleX(1); } }
        .pd-cifra-barra span { transform-origin: left center; }
        /* La marca de la mitad: el corte oscuro sobre la barra y «½» debajo. */
        .pd-cifra-barra i { position: absolute; left: 50%; top: -4px; bottom: -4px; width: 2px;
          margin-left: -1px; background: var(--pd-bg); }
        .pd-cifra-barra i::after { content: '½'; position: absolute; top: calc(100% + 2px); left: 50%;
          transform: translateX(-50%); font-family: var(--font-mono); font-size: 0.6rem;
          color: var(--pd-muted); }
        @media (prefers-reduced-motion: reduce) {
          .pd-slide.on .pd-cifra-iconos svg.on, .pd-slide.on .pd-cifra-barra span { animation: none; }
        }
        /* En el teléfono la proporción va en la línea de la cifra: debajo, las tres
           no cabían en la pantalla. Los íconos se encogen con el ancho que queda. */
        @media (max-width: 860px) {
          .pd-cifra { display: grid; grid-template-columns: auto minmax(0, 1fr); column-gap: 14px;
            align-items: center; }
          .pd-cifra .t, .pd-cifra .f { grid-column: 1 / -1; }
          .pd-cifra-iconos { margin: 0 0 0.35rem; gap: 3px; }
          .pd-cifra-iconos svg { width: auto; height: auto; flex: 1 1 0; max-width: 17px; aspect-ratio: 1; }
          /* Las diez casas no caben al lado de «9 de cada 10» (quedaban de 10 px): van debajo. */
          .pd-cifra-iconos--diez { grid-column: 1 / -1; gap: 5px; margin: 0.1rem 0 0.45rem; }
          .pd-cifra-iconos--diez svg { flex: none; width: 21px; height: 21px; max-width: none; }
          /* Y su fila se paga con aire: sin esto, a 375×667 la pantalla pasaba de largo. */
          .pd-cifras .pd-cifras-lista--tres { gap: 0.75rem; }
          .pd-cifras .pd-bisagra { margin-top: 0.6rem; }
          .pd-cifra-barra { margin: 0 0 0.85rem; }
        }

        /* ── 9 · Cómo se gana ─────────────────────────────────────────────────── */
        .pd-paneles { display: grid; grid-template-columns: 1fr 1fr; gap: clamp(16px, 3vw, 32px); }
        .panel { border: 1px solid rgba(255,255,255,0.1); background: var(--pd-elev);
          padding: 1.4rem 1.4rem 1.6rem; cursor: default; }
        .panel h3 {
          font-family: var(--font-mono); font-size: 0.6rem; letter-spacing: 0.22em;
          color: var(--pd-muted); text-transform: uppercase; text-align: center;
          margin: 0 0 1.2rem;
        }
        .pd-numeros-top { display: flex; justify-content: space-between; align-items: center;
          gap: 1rem; margin-bottom: 1.1rem; }
        .pd-numeros-top .pd-eyebrow { margin: 0; }
        .pd-moneda { display: flex; gap: 1px; background: rgba(255,255,255,0.08); }
        .pd-moneda button { background: var(--pd-bg); border: none; color: var(--pd-muted);
          font-family: var(--font-mono); font-size: 0.55rem; letter-spacing: 0.14em;
          padding: 6px 11px; cursor: pointer; }
        .pd-moneda button.active { background: rgba(197,160,89,0.12); color: var(--pd-gold); }
        .pd-numeros .pd-h2 { font-size: clamp(1.25rem, 2.6vw, 1.9rem); margin-bottom: 0.5rem; }
        .pd-numeros-lead { margin-bottom: 1.5rem; }
        /* LA TABLA DEL FLOW (Director, 1 nov 2026). Hasta ese día el panel traía cinco
           casillas con el subtotal de cada generación y la cifra total encima: no se
           veía ni el valor por paquete ni cuántas compras producían el total, y una
           cifra suelta se lee como el precio de los paquetes (Adazuni, 10 oct). Ahora
           cada generación es una fila con su operación —valor × paquetes = subtotal—,
           como en el simulador de WhatsApp, y el total cierra atado a sus compras. */
        /* LOS NÚMEROS MANDAN (Director, 2 nov 2026): el panel se ensancha, el subtotal
           de cada generación es la cifra grande de su fila, el total cierra la columna
           como una suma —alineado a la derecha, bajo una regla— y los controles
           (paquete y cantidad) bajan a una sola línea compacta. */
        .pd-paneles--gen5 { grid-template-columns: minmax(0, 840px); }
        /* EL BEAT USA EL ALTO ENTERO (Director, 2 nov 2026): sube hasta debajo del
           HUD y baja casi al borde, para que las filas respiren y el título no
           quede pegado a la tabla. */
        .pd-beat--gen5 { padding-top: 58px; padding-bottom: 34px; }
        .pd-numeros .pd-h2--gen5 { margin-bottom: 1.4rem; }
        .pd-beat--gen5 .pd-numeros-top { margin-bottom: 0.8rem; }
        .pd-beat--gen5 .pd-nota { margin-top: 1rem; }
        .pd-gen5-filas { display: grid; gap: 1px; background: rgba(255,255,255,0.08); }
        /* Alturas medidas para 1280×720 (proyector) y 375×667: la pantalla entera, con
           la nota de Gano, tiene que quedar sobre el borde. */
        .pd-gen5-fila { display: grid; grid-template-columns: minmax(0, 1.15fr) repeat(3, minmax(0, 1fr));
          gap: 0 20px; align-items: baseline; background: var(--pd-bg); padding: 13px 18px;
          font-family: var(--font-mono); line-height: 1.15; }
        .pd-numeros .panel--gen5 { padding: 1.1rem 1.3rem 1.2rem; }
        .pd-numeros .panel--gen5 h3 { margin-bottom: 0.9rem; }
        .pd-gen5-fila .g { color: var(--pd-muted); font-size: 0.6rem; letter-spacing: 0.1em;
          text-transform: uppercase; }
        .pd-gen5-fila .g .pd-gen5-corto { display: none; }
        .pd-gen5-fila .op { color: var(--pd-muted); font-size: 0.72rem; white-space: nowrap; }
        .pd-gen5-fila .st { color: var(--pd-text); font-size: clamp(0.82rem, 1.9vw, 1.3rem);
          white-space: nowrap; text-align: right; }
        /* ENCENDER PARA EXPLICAR (Director, 2 nov 2026): la fila tocada toma borde
           y cifra en oro y las otras bajan; el total, al tocarlo, enciende las cinco
           de arriba abajo y después a sí mismo: la suma se ve sumar. */
        .pd-gen5-fila[role="button"] { cursor: pointer; outline: none;
          transition: opacity 0.25s ease, background 0.25s ease, box-shadow 0.25s ease; }
        .pd-gen5-fila[role="button"]:focus-visible { box-shadow: inset 0 0 0 1px rgba(197,160,89,0.5); }
        .pd-gen5-fila.on { background: rgba(197,160,89,0.10); box-shadow: inset 3px 0 0 var(--pd-gold); }
        .pd-gen5-fila.on .st { color: var(--pd-gold); }
        .pd-gen5-fila.on .g, .pd-gen5-fila.on .op { color: var(--pd-text); }
        .pd-gen5-fila.off { opacity: 0.38; }
        .pd-gen5-filas.sumando .pd-gen5-fila { animation: pd-gen5-luz 0.55s ease both; }
        .pd-gen5-filas.sumando .pd-gen5-fila:nth-child(1) { animation-delay: 0s; }
        .pd-gen5-filas.sumando .pd-gen5-fila:nth-child(2) { animation-delay: 0.13s; }
        .pd-gen5-filas.sumando .pd-gen5-fila:nth-child(3) { animation-delay: 0.26s; }
        .pd-gen5-filas.sumando .pd-gen5-fila:nth-child(4) { animation-delay: 0.39s; }
        .pd-gen5-filas.sumando .pd-gen5-fila:nth-child(5) { animation-delay: 0.52s; }
        .pd-gen5-filas.sumando .pd-gen5-fila--total { animation: pd-gen5-luz-total 0.7s ease both; animation-delay: 0.72s; }
        @keyframes pd-gen5-luz {
          0% { background: var(--pd-bg); box-shadow: none; }
          45% { background: rgba(197,160,89,0.22); box-shadow: inset 3px 0 0 var(--pd-gold); }
          100% { background: var(--pd-bg); box-shadow: none; }
        }
        @keyframes pd-gen5-luz-total {
          0% { background: var(--pd-bg); }
          50% { background: rgba(197,160,89,0.26); }
          100% { background: var(--pd-bg); }
        }
        .pd-gen5-fila--total { border-top: 1px solid rgba(197,160,89,0.45); padding: 10px 18px; }
        .pd-gen5-fila--cab { padding: 8px 18px; }
        .pd-pkgs.pd-gen5-paqs { display: none; }
        @media (max-width: 860px) {
          .pd-pkgs.pd-gen5-paqs { display: flex; margin-bottom: 0.8rem; }
          .pd-gen5-paqs .pd-pkg { flex: 1; }
          .pd-gen5-fila--cab, .pd-gen5-fila .st:not(.sel) { display: none; }
        }
        .pd-gen5-fila--cab .v { font-size: 0.6rem; letter-spacing: 0.12em; text-transform: uppercase;
          color: var(--pd-muted); text-align: right; }
        .pd-gen5-fila--cab .v.oro { color: var(--pd-gold); }
        .pd-gen5-fila--total .g { color: var(--pd-text); }
        .pd-gen5-fila--total .st { color: var(--pd-gold); font-size: clamp(1rem, 2.4vw, 1.6rem); }
        .pd-gen5-fila--total .st .u { font-size: 0.42em; color: var(--pd-muted); letter-spacing: 0.1em; }
        .pd-gen5-controles { display: flex; justify-content: space-between; align-items: center;
          gap: 1.5rem; margin-top: 0.8rem; }
        .pd-gen5-controles .pd-pkgs { margin: 0; flex: none; }
        .pd-gen5-controles .pd-pkg { flex: none; padding: 5px 10px; font-size: 0.5rem; }
        .pd-gen5-cantidad { flex: 1; max-width: 380px; }
        .pd-gen5-cantidad .pd-label { margin-bottom: 0.2rem; }
        .pd-gen5-cantidad .pd-slider { margin: 0.4rem 0 0; }
        .pd-pkg b { display: block; font-weight: 400; margin-top: 3px; font-size: 0.62rem; }
        /* LA FORMA NO CAMBIA AL ELEGIR PORCENTAJE (Director, 26 sep 2026). La línea
           de vigencia existía solo con el 15, 16 y 17%: al pasar del Kit a otro, el
           panel crecía, la fila de paneles con él, y se reacomodaba la pantalla
           entera. Ahora las cuatro variantes ocupan la MISMA celda de una rejilla y
           solo se ve la elegida: la celda mide lo que la más larga, siempre. */
        .pd-tarifa-notas .pd-vigencias { display: grid; margin-top: 0.6rem; }
        .pd-tarifa-notas .pd-vigencias > p { grid-area: 1 / 1; visibility: hidden; }
        .pd-tarifa-notas .pd-vigencias > p.on { visibility: visible; }
        .pd-nota { text-align: center; font-size: 0.72rem; color: var(--pd-muted); margin: 1.4rem 0 0; }
        .pd-display { font-family: var(--font-mono); font-size: clamp(1.6rem, 4.6vw, 2.5rem);
          color: var(--pd-gold); text-align: center; letter-spacing: -0.02em; line-height: 1.1; }
        .pd-display .u { font-size: 0.42em; color: var(--pd-muted); letter-spacing: 0.1em; }
        .pd-sub { font-family: var(--font-mono); font-size: 0.72rem; color: var(--pd-muted);
          text-align: center; margin: 0.4rem 0 1.3rem; }
        .pd-pkgs { display: flex; gap: 1px; background: rgba(255,255,255,0.08); margin-bottom: 1.1rem; }
        .pd-pkg { flex: 1; background: var(--pd-bg); border: none; color: var(--pd-muted);
          font-family: var(--font-mono); font-size: 0.55rem; letter-spacing: 0.1em;
          padding: 9px 4px; cursor: pointer; text-transform: uppercase; }
        .pd-pkg.active { background: rgba(197,160,89,0.12); color: var(--pd-gold); }
        .pd-label { display: block; font-family: var(--font-mono); font-size: 0.58rem;
          letter-spacing: 0.14em; color: var(--pd-muted); text-transform: uppercase;
          margin-bottom: 0.7rem; }
        .pd-label b { color: var(--pd-gold); font-weight: 400; margin-left: 6px; }
        /* El margen inferior deja pasar el thumb grande del último nivel (50px):
           con 1rem, la bola se montaba encima del texto de abajo. */
        .pd-slider { -webkit-appearance: none; appearance: none; width: 100%; height: 2px;
          background: rgba(255,255,255,0.14); outline: none; margin: 0.9rem 0 2.6rem; }
        .pd-slider::-webkit-slider-thumb { -webkit-appearance: none; appearance: none;
          width: var(--thumb, 22px); height: var(--thumb, 22px); border-radius: 50%;
          background: var(--pd-gold); cursor: pointer; }
        .pd-slider::-moz-range-thumb { width: var(--thumb, 22px); height: var(--thumb, 22px);
          border-radius: 50%; background: var(--pd-gold); border: none; cursor: pointer; }
        .pd-insight { font-size: 0.78rem; line-height: 1.55; color: var(--pd-muted); margin: 0; }
        /* Los 12 niveles son CÍRCULOS, como en el deck de /12-niveles donde nacieron
           (Director, 2 oct 2026): van sincronizados con el deslizador, y a medida que
           se avanza se ve en qué nivel va y cuántos quedaron atrás. */
        .pd-niveles { display: flex; flex-wrap: wrap; gap: 6px; justify-content: center; margin-bottom: 1.1rem; }
        .pd-nivel { width: 28px; height: 28px; border-radius: 50%; padding: 0;
          display: flex; align-items: center; justify-content: center;
          border: 1px solid rgba(255,255,255,0.14);
          background: transparent; color: var(--pd-muted); font-family: var(--font-mono);
          font-size: 0.6rem; cursor: pointer; transition: all 0.2s; }
        .pd-nivel.done { border-color: rgba(197,160,89,0.4); color: var(--pd-gold);
          background: rgba(197,160,89,0.06); }
        .pd-nivel.active { border-color: var(--pd-gold); background: var(--pd-gold); color: #0F1115;
          box-shadow: 0 0 12px rgba(197,160,89,0.45); }

        /* ── 10 · El siguiente paso ───────────────────────────────────────── */
        /* El credo con la misma letra de la pantalla 1: se tiene que VER que el deck
           cierra donde abrió. Ver el aviso de Playfair en «1 · El credo». */
        .pd-final-credo {
          font-family: var(--font-playfair), Georgia, serif; font-weight: 400;
          font-size: clamp(1.4rem, 3.4vw, 2.5rem); line-height: 1.3;
          margin: 0 0 1.4rem; color: #FFFFFF; max-width: 26ch;
        }
        .pd-final .pd-bisagra { margin: 1.8rem 0 0; text-wrap: balance; }
        .pd-final .pd-p { text-wrap: pretty; }

        /* ── Modal catálogo ──────────────────────────────────────────────── */
        .pd-overlay { position: fixed; inset: 0; background: rgba(5,6,8,0.94); z-index: 200;
          display: flex; align-items: center; justify-content: center; padding: 24px; }
        .pd-modal { position: relative; max-width: min(92vw, 900px); max-height: 88vh; }
        .pd-modal img { width: 100%; height: auto; max-height: 88vh; object-fit: contain; display: block; }
        .pd-close { position: absolute; top: -40px; right: 0; background: transparent;
          border: none; color: var(--pd-muted); font-size: 1.7rem; cursor: pointer; line-height: 1; }
        /* El video de la propuesta: vertical, acotado por la altura de la pantalla
           (en un proyector manda la altura; en el teléfono, el ancho). */
        .pd-modal--video { width: min(92vw, calc((100dvh - 110px) * 0.5625)); max-height: none; }
        .pd-modal--video video { width: 100%; aspect-ratio: 9 / 16; display: block;
          background: #0F1115; border: 1px solid rgba(255,255,255,0.1); }
        /* Quien llega por el enlace directo (?video=1) ve un solo botón sobre la
           ventana: el navegador no arranca con voz sin un toque. */
        .pd-video-toque { position: absolute; inset: 0; z-index: 2; display: flex;
          flex-direction: column; align-items: center; justify-content: center; gap: 0.7rem;
          background: rgba(15,17,21,0.72); border: none; cursor: pointer;
          color: var(--color-brand); font-family: var(--font-mono);
          font-size: 0.95rem; letter-spacing: 0.18em; text-transform: uppercase; }
        .pd-video-toque-icono { display: flex; align-items: center; justify-content: center;
          width: 84px; height: 84px; border-radius: 50%; border: 1px solid var(--color-brand);
          font-size: 1.8rem; padding-left: 6px; }
        .pd-video-toque-sub { color: var(--pd-muted); font-size: 0.7rem; letter-spacing: 0.2em; }
        /* El botón de la presentación en video, bajo el kicker del credo. */
        .pd-credo .pd-ver-video { display: inline-block; margin-top: 2.2rem; }
        /* Para quien la ve solo en el teléfono (6 nov 2026): el mismo botón, a lo ancho,
           más grande y con un velo dorado. Borde y texto en oro, nunca fondo sólido con
           texto invertido (BRANDING: un primario no se invierte). */
        .pd-credo .pd-ver-video--principal {
          display: block; width: 100%; max-width: 420px; margin-top: 2.6rem;
          font-size: min(0.8rem, 3.4vw); letter-spacing: 0.14em; padding: 18px 16px;
          background: rgba(197,160,89,0.12); white-space: nowrap;
        }

        /* ── Móvil ───────────────────────────────────────────────────────── */
        @media (max-width: 860px) {
          .pd-producto, .pd-paneles { grid-template-columns: 1fr; }
          .pd-gano-dato .t { font-size: 0.78rem; }
          /* En el teléfono, la toma vertical: la taza queda abajo y el velo baja
             de arriba, donde va el texto. */
          .pd-foto--cafe { background-image: url(/images/servilleta/producto-cafe.webp);
            background-position: center bottom; }
          .pd-foto--cafe::after { background: linear-gradient(180deg, rgba(15,17,21,0.94) 0%,
            rgba(15,17,21,0.82) 55%, rgba(15,17,21,0.45) 100%); }
          .pd-modal.pd-linea { padding: 14px 16px 20px; max-height: 92dvh; }
          .pd-linea-tabs { gap: 4px 16px; margin-bottom: 14px; }
          .pd-linea-tabs button { font-size: 0.55rem; letter-spacing: 0.12em; }
          .pd-linea-cuerpo { grid-template-columns: 1fr; gap: 16px; }
          .pd-linea-cuerpo .pd-zoom { height: 34dvh; max-height: none; width: auto; max-width: 100%; margin: 0 auto; }
          .pd-linea-titulo { font-size: 1.4rem; margin-bottom: 0.7rem; }
          .pd-linea-rasgos li { grid-template-columns: 1fr; gap: 2px; padding: 0.55rem 0; }
          .pd-slide { padding: 68px 20px 48px; }
          .pd-beat { padding: 68px 20px 48px; }

          /* LOS NÚMEROS CABEN ENTEROS EN EL TELÉFONO (24 sep 2026). Desbordaban
             114px y el segundo simulador quedaba debajo del borde: quien presenta
             no se entera de que hay algo más abajo, y el prospecto tampoco. Se
             aprieta lo que no es la cifra; la cifra no se toca. */
          .pd-numeros .panel { padding: 1rem 1.1rem 1.2rem; }
          .pd-numeros .panel h3 { margin-bottom: 0.9rem; }
          .pd-numeros .pd-pkgs,
          .pd-numeros .pd-niveles { margin-bottom: 0.9rem; }
          .pd-numeros .pd-sub { margin-bottom: 0.9rem; }
          .pd-numeros .pd-slider { margin: 0.7rem 0 1.9rem; }
          .pd-numeros .pd-insight { font-size: 0.74rem; }
          .pd-numeros { padding-bottom: 28px; }
          .pd-cifras-lista { grid-template-columns: 1fr; gap: 1rem; }
          .pd-cifra { padding-top: 0.8rem; }
          .pd-cifra .n { margin-bottom: 0.35rem; }
          .pd-cifra .t { margin-bottom: 0.45rem; }
          /* LOS 12 CÍRCULOS VUELVEN AL TELÉFONO (Director, 2 oct 2026). El 26 sep se
             ocultaron para que la pantalla cupiera —el deslizador elige el mismo nivel
             y su rótulo lo dice—, pero lo que hace creíble el crecimiento es ver en
             qué nivel va, y el rótulo solo no lo muestra. Van en UNA fila de doce que
             se reparte el ancho: medido el 2 oct, en 375×667 sobraban 89 px y la fila
             ocupa unos 36; en 390×844 sobraban 182. */
          .pd-numeros .pd-niveles { display: grid; grid-template-columns: repeat(12, 1fr);
            gap: 3px; margin-bottom: 0.8rem; }
          .pd-numeros .pd-nivel { width: 100%; height: auto; aspect-ratio: 1; max-width: 26px;
            justify-self: center; font-size: 0.55rem; }
          .pd-numeros-top { margin-bottom: 0.7rem; }
          .pd-numeros .pd-h2 { font-size: 1.05rem; margin-bottom: 0.3rem; }
          .pd-numeros-lead { font-size: 0.9rem; margin-bottom: 0.9rem; }
          .pd-numeros .pd-nota { margin-top: 0.8rem; }
          .pd-final-credo { font-size: clamp(1.2rem, 5.2vw, 1.8rem); }
          /* En el teléfono el panel de paquetes se queda con su título y su rótulo,
             que ya dicen qué cuenta. Y cuando se elige un porcentaje temporal, su
             vigencia REEMPLAZA a la línea general en vez de sumarse: es la línea que
             no puede quedar debajo del borde. */
          .pd-numeros .panel--gen5 .pd-insight { display: none; }
          .pd-numeros .panel--gen5 .pd-slider { margin-bottom: 1.2rem; }
          /* En el teléfono la línea general y las tres de vigencia comparten UNA
             celda: la vigencia la reemplaza, y la celda mide lo que la más larga. */
          .pd-numeros .pd-tarifa-notas { display: grid; }
          .pd-numeros .pd-tarifa-notas > * { grid-area: 1 / 1; }
          .pd-numeros .pd-tarifa-notas .pd-vigencias { margin-top: 0; }
          .pd-numeros .pd-tarifa-notas.temporal .pd-tarifa-general { visibility: hidden; }
          /* La tira de las cinco generaciones sumó ~45px (26 sep 2026): se recuperan
             en márgenes y en el conteo de distribuidores, que cabe en una línea. */
          .pd-numeros .panel h3 { margin-bottom: 0.7rem; }
          /* LAS CINCO FILAS CABEN EN EL TELÉFONO (1 nov 2026): una línea por generación,
             con «Gen 1» en vez de «Generación 1» —a 375 px, «Generación 5 · 5 paquetes»,
             «$3.375.000 × 5» y «$3.375.000» juntos no caben en los 280 px de la fila—.
             Medido en 375×667: el panel con dos líneas por fila terminaba 22 px debajo
             del borde, y el deslizador quedaba fuera. */
          .pd-beat--gen5 { padding-top: 56px; padding-bottom: 30px; }
          .pd-numeros .pd-h2--gen5 { margin-bottom: 0.9rem; }
          /* Desde el 9 nov 2026 va una sola columna (el paquete elegido), así que
             «Generación» vuelve entero y la fila tiene aire. */
          .pd-numeros .pd-gen5-fila { grid-template-columns: minmax(0, 1fr) auto; gap: 0 8px; padding: 11px 12px; }
          .pd-numeros .pd-gen5-fila .g { font-size: 0.62rem; letter-spacing: 0.1em; white-space: nowrap; }
          .pd-numeros .pd-gen5-fila .op { text-align: right; }
          .pd-numeros .pd-gen5-fila--total { grid-template-columns: 1fr auto; }
          .pd-numeros .pd-gen5-fila--total .g { white-space: normal; max-width: 19ch; line-height: 1.25; }
          .pd-numeros .pd-gen5-fila .op { font-size: 0.58rem; }
          .pd-numeros .pd-gen5-fila .st { font-size: 1.05rem; }
          .pd-numeros .pd-gen5-fila--total { padding: 7px 10px; }
          .pd-numeros .pd-gen5-fila--total .st { font-size: 1.4rem; }
          .pd-numeros .panel--gen5 { padding: 0.9rem 1rem 1rem; }
          .pd-numeros .panel--gen5 h3 { margin-bottom: 0.7rem; }
          .pd-numeros .pd-gen5-controles { flex-direction: column; align-items: stretch; gap: 0.6rem;
            margin-top: 0.8rem; }
          .pd-numeros .pd-gen5-controles .pd-pkgs { display: flex; }
          .pd-numeros .pd-gen5-controles .pd-pkg { flex: 1; padding: 5px 4px; }
          .pd-numeros .pd-gen5-cantidad { max-width: none; }
          .pd-numeros .pd-gen5-cantidad .pd-slider { margin: 0.3rem 0 0.6rem; }
          .pd-numeros .panel--gen5 .pd-slider { margin-bottom: 0.8rem; }
          .pd-numeros .pd-sub { font-size: 0.64rem; margin-bottom: 0.8rem; }
          .pd-numeros-top { margin-bottom: 0.5rem; }
          .pd-numeros-lead { margin-bottom: 0.6rem; }
          .pd-numeros .pd-nota { margin-top: 0.5rem; }
          .pd-numeros .panel { padding-bottom: 0.9rem; }

          /* ANCLAJE DE DESPLAZAMIENTO — el patrón de la servilleta para las
             pantallas que no caben en un teléfono. En «el producto» no caben a la
             vez la historia (título, párrafo, las cuatro líneas, el portafolio) y
             la ficha del Ganoderma: son 985px contra 728 útiles. Sin anclaje la
             ficha queda debajo del borde y quien presenta ni se entera de que está.
             Con él, un deslizamiento la trae entera.
             ⚠️ proximity y NO mandatory: en la servilleta el obligatorio peleaba
             con el gesto horizontal. El guard de eje del swipe (|dx| > |dy| * 1.2)
             ya impide que bajar cambie de pantalla. */
          /* ⚠️ scroll-padding-top = el margen superior de la pantalla (26 sep 2026).
             Sin él, el anclaje alineaba la primera columna con el borde de arriba:
             la pantalla se desplazaba justo esos 68px al abrir y el rótulo
             quedaba debajo de la barra de puntos. */
          .pd-slide { scroll-snap-type: y proximity; scroll-padding-top: 68px; }
          .pd-producto > * { scroll-snap-align: start; }
          .pd-numeros .panel { scroll-snap-align: start; }
          /* En un teléfono la marca y los puntos se montaban encima del botón.
             La marca ya está en la pantalla 1 y en el remate: aquí sobra. */
          .pd-brand { display: none; }
          .pd-fs-largo { display: none; }
          .pd-vertical { display: none; }
          .pd-fs-corto { display: inline-flex; }
          /* PANTALLA COMPLETA EN LA ESQUINA (Director, 9 nov 2026): sin la marca, los
             puntos y el botón quedaban juntos a la izquierda y el botón era un
             cuadrito difícil de tocar. Ahora los puntos a la izquierda y el botón en
             la esquina superior derecha, de 44 px, el mínimo cómodo para un dedo. */
          .pd-hud-right { flex: 1; justify-content: space-between; }
          .pd-fs-principal { width: 44px; height: 44px; padding: 0; display: inline-flex;
            align-items: center; justify-content: center; color: var(--pd-text);
            border-color: rgba(255,255,255,0.22); }
        }

        /* PANTALLAS CORTAS (teléfonos de 640px de alto, y cualquiera en apaisado).
           No es un ancho distinto: es un ALTO distinto, y por eso va por max-height
           y no por max-width. Se aprieta el aire — titulares y cuerpo bajan un
           punto; las cifras no se tocan.
           El caso que lo obligó: la pantalla 4 se pasaba 77px en un teléfono de
           640, y es la única del deck que NO puede pedir desplazamiento — si la ley
           (solo se multiplica lo que es sencillo) queda debajo del borde, el giro
           del deck se pierde. */
        @media (max-height: 700px) {
          .pd-slide, .pd-beat { padding-top: 60px; padding-bottom: 34px; }
          .pd-slide { scroll-padding-top: 60px; }
          .pd-eyebrow { margin-bottom: 1rem; }
          .pd-h2 { font-size: clamp(1.4rem, 5.6vw, 2rem); margin-bottom: 1rem; }
          .pd-p { font-size: 0.95rem; line-height: 1.5; margin-bottom: 0.8rem; }
          .pd-vinetas { margin-bottom: 0.8rem; }
          .pd-vinetas li { font-size: 0.95rem; line-height: 1.5; }
          .pd-bisagra { font-size: clamp(1.3rem, 6vw, 1.9rem); margin: 1.2rem 0 0.8rem; }
          .pd-credo .pd-credo-titulo, .pd-credo .pd-credo-linea { font-size: clamp(1.3rem, 5.4vw, 2rem); margin-bottom: 1rem; }
          .pd-credo-rule { margin: 1.4rem 0 0.9rem; }
          .pd-remate .grande { font-size: clamp(1.4rem, 6vw, 2.2rem); margin: 0.8rem 0 1.1rem; }
        }

        /* TELÉFONO GIRADO. Ancho de sobra y altura mínima: exactamente lo contrario
           de lo que asume el bloque de móvil, que apila todo en una columna porque
           supone un teléfono vertical. Aquí apilar es el error — se vuelve a dos
           columnas y las figuras se achican, que es como se recupera el alto.
           Pasa de verdad: el socio gira el teléfono para mostrar los números. */
        @media (max-height: 560px) and (min-width: 600px) {
          .pd-producto, .pd-paneles { grid-template-columns: 1fr 1fr; }
          .pd-slide, .pd-beat { padding-top: 56px; padding-bottom: 26px; }
          /* El credo son dos bloques largos y en 390px de alto no caben: se leen a
             dos columnas, que además es la forma natural de una anáfora. */
          .pd-credo .pd-wrap { display: grid; grid-template-columns: 1fr 1fr;
            gap: 0 2.2rem; align-items: start; max-width: 1100px; }
          .pd-credo .pd-eyebrow,
          .pd-credo .pd-credo-rule,
          .pd-credo .pd-kicker { grid-column: 1 / -1; }
          .pd-credo .pd-credo-titulo, .pd-credo .pd-credo-linea { font-size: clamp(1.05rem, 2.4vw, 1.6rem);
            margin-bottom: 0; max-width: none; }
          .pd-credo-rule { margin: 1.1rem 0 0.7rem; }
        }

        /* ═══ Columna del 30 sep 2026 ══════════════════════════════════════ */
        .pd-credo--solo .pd-credo-titulo { font-size: clamp(1.9rem, 5vw, 3.7rem); max-width: 20ch; }
        /* El contraste de la pantalla 1 (7 nov 2026): HOY apagada, LO QUE CREEMOS
           encendida, con el oro que el credo ya usaba para su segunda mitad. Con las
           tarjetas, el credo baja un punto para que todo quepa en un teléfono. */
        .pd-credo--solo .pd-credo-titulo { font-size: clamp(1.5rem, 3.4vw, 2.6rem); max-width: 28ch; margin-bottom: 2rem; }
        .pd-contraste {
          display: grid; grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: clamp(12px, 2vw, 22px); max-width: 900px; margin: 0 0 1.6rem;
        }
        .pd-contraste .pd-tarjeta { padding: clamp(16px, 2vw, 24px); }
        .pd-contraste .pd-tarjeta-titulo { font-size: clamp(1.05rem, 1.7vw, 1.3rem); }
        .pd-contraste-hoy { background: rgba(255,255,255,0.02); }
        .pd-contraste-hoy .pd-tarjeta-titulo { color: #B9B8B3; }
        .pd-contraste-hoy .pd-tarjeta-sub { color: var(--pd-muted); }
        .pd-contraste-creemos { background: #15171C; border-color: rgba(197,160,89,0.35); }
        .pd-contraste-creemos .pd-tarjeta-rotulo { color: var(--pd-gold); }
        .pd-slide.on .pd-contraste > * { animation: pdEntra 0.6s ease-out both; }
        .pd-slide.on .pd-contraste > :nth-child(1) { animation-delay: 0.35s; }
        .pd-slide.on .pd-contraste > :nth-child(2) { animation-delay: 1.1s; }
        @media (prefers-reduced-motion: reduce) { .pd-slide.on .pd-contraste > * { animation: none; } }
        .pd-credo .pd-contraste ~ .pd-ver-video { margin-top: 0.4rem; }
        .pd-credo .pd-contraste ~ .pd-ver-video--principal { margin-top: 0.6rem; }
        @media (max-width: 860px) and (min-height: 561px) {
          .pd-contraste { grid-template-columns: 1fr; gap: 10px; margin-bottom: 1.4rem; }
          .pd-contraste .pd-tarjeta { padding: 12px 14px; border-radius: 12px; }
          .pd-contraste .pd-tarjeta-rotulo { margin-bottom: 0.45rem; }
          .pd-contraste .pd-tarjeta-titulo { font-size: 1.02rem; }
          .pd-credo--solo .pd-credo-titulo { font-size: clamp(1.3rem, 5.6vw, 1.9rem); margin-bottom: 1.1rem; }
        }
        @media (max-height: 560px) and (min-width: 600px) {
          .pd-credo .pd-contraste { grid-column: 1 / -1; margin: 0.8rem 0; }
          .pd-contraste .pd-tarjeta-sub { font-size: 0.85rem; }
        }
        .pd-p--grande { font-size: clamp(1.15rem, 2.6vw, 1.6rem); max-width: 40ch; }
        .pd-cifras-lista--tres { gap: clamp(20px, 4vw, 48px); }
        /* Sin partir la cifra (7 nov 2026): «9 de cada 10» se partía en dos líneas en el
           computador; el tope baja y la cifra va en una sola línea. */
        .pd-cifras-lista--tres .pd-cifra .n { font-size: clamp(1.9rem, 3.2vw, 2.6rem); white-space: nowrap; }
        .pd-cifras .pd-bisagra { margin-top: clamp(1.6rem, 4vh, 2.4rem); }
        .pd-cifras-lista--tres .pd-cifra .t { font-size: clamp(1rem, 1.8vw, 1.22rem); }
        /* El flujo de las dos acciones (10 oct 2026): tarjetas separadas con
           flechas doradas entre ellas — el orden se lee solo — y entrada
           escalonada cuando el beat se activa. */
        .pd-acciones {
          display: grid; grid-template-columns: 1fr auto 1.25fr auto 1fr;
          gap: clamp(10px, 1.6vw, 18px); align-items: stretch;
          margin-top: 1.2rem;
        }
        .pd-accion { background: var(--pd-bg); padding: 1.7rem 1.5rem;
          border: 1px solid rgba(255,255,255,0.08);
          display: flex; flex-direction: column; justify-content: center; }
        /* El glifo va en ::before y cambia a ↓ en columna — NO con rotate:
           la animacion de entrada anima transform y lo pisaria (fill both). */
        .pd-flecha {
          display: flex; align-items: center; justify-content: center;
          color: var(--pd-gold); font-size: clamp(1.3rem, 2.4vw, 1.9rem);
          font-weight: 700;
        }
        .pd-flecha::before { content: '→'; }
        /* ── 8.1 · Los mismos tres elementos (6 dic 2026) ─────────────────────
           Usted con los tres íconos de la 5.1 y, debajo, dos «Quien inicia» que reciben
           los mismos tres. El árbol se dibuja con bordes: las columnas son iguales y sin
           hueco, así que los centros caen en el 25 % y el 75 %. */
        .pd-mismos-wrap { max-width: 880px; text-align: center; }
        .pd-mismos-wrap .pd-eyebrow { text-align: center; }
        .pd-numeros .pd-mismos-titulo { font-size: clamp(1.45rem, 3.8vw, 2.7rem); margin: 0 auto 0.8rem; text-wrap: balance; }
        .pd-numeros .pd-mismos-lead { margin: 0 auto clamp(1.4rem, 4.5vh, 2.6rem); max-width: 40ch; text-wrap: balance; }
        .pd-mismos { display: flex; flex-direction: column; align-items: center; }
        .pd-mismos-nodo { position: relative; display: flex; flex-direction: column; align-items: center; gap: 0.7rem;
          padding: 14px clamp(14px, 2vw, 22px) 16px; border: 1px solid rgba(255,255,255,0.12);
          border-radius: 14px; background: rgba(255,255,255,0.03); }
        .pd-mismos-nodo--usted { border-color: rgba(197,160,89,0.6); background: rgba(197,160,89,0.05); }
        .pd-mismos-quien { margin: 0; font-family: var(--font-mono); font-size: 0.64rem; letter-spacing: 0.22em;
          text-transform: uppercase; color: var(--color-titanium, #94A3B8); }
        .pd-mismos-nodo--usted .pd-mismos-quien { color: var(--pd-gold); }
        .pd-mismos-iconos { display: flex; gap: clamp(10px, 1.6vw, 16px); }
        .pd-mismos-ico { color: var(--color-titanium, #94A3B8); line-height: 0; }
        .pd-mismos-ico--conversa { color: var(--pd-data); }
        .pd-mismos-ico svg { width: clamp(24px, 3vw, 30px); height: auto; }
        .pd-mismos-hijos { position: relative; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr));
          width: min(100%, 560px); padding-top: 52px; }
        .pd-mismos-hijos > * { justify-self: center; }
        .pd-mismos-hijos::before, .pd-mismos-hijos::after, .pd-mismos-nodo--hijo::before {
          content: ''; position: absolute; background: rgba(197,160,89,0.55); }
        .pd-mismos-hijos::before { top: 0; left: 50%; width: 1px; height: 26px; }
        .pd-mismos-hijos::after { top: 26px; left: 25%; right: 25%; height: 1px; }
        .pd-mismos-nodo--hijo::before { top: -27px; left: 50%; width: 1px; height: 26px; }
        .pd-mismos-leyenda { margin: clamp(1.2rem, 4vh, 2.2rem) 0 0; font-family: var(--font-mono); font-size: 0.6rem;
          letter-spacing: 0.18em; text-transform: uppercase; color: var(--pd-muted); }
        @keyframes pdMismosLinea { from { opacity: 0; } to { opacity: 1; } }
        .pd-beat.on .pd-mismos-nodo--usted { animation: pdEntra 0.6s ease-out 0.15s both; }
        .pd-beat.on .pd-mismos-hijos::before, .pd-beat.on .pd-mismos-hijos::after { animation: pdMismosLinea 0.4s ease 0.8s both; }
        .pd-beat.on .pd-mismos-nodo--hijo { animation: pdEntra 0.6s ease-out calc(1.1s + var(--k, 0) * 0.35s) both; }
        .pd-beat.on .pd-mismos-leyenda { animation: pdMismosLinea 0.6s ease 2s both; }
        @media (max-width: 860px) {
          .pd-numeros .pd-mismos-titulo { font-size: clamp(1.3rem, 6vw, 1.8rem); }
          .pd-numeros .pd-mismos-lead { font-size: 0.95rem; }
          .pd-mismos-hijos { padding-top: 44px; }
          .pd-mismos-hijos::before { height: 22px; }
          .pd-mismos-hijos::after { top: 22px; }
          .pd-mismos-nodo--hijo::before { top: -23px; height: 22px; }
          .pd-mismos-leyenda { font-size: 0.54rem; letter-spacing: 0.1em; }
        }

        /* ── 8.3 · El bono, en escena (6 dic 2026) ──────────────────────────
           Paquete empresarial → su sistema → bono → usted; la flecha va a la altura del
           centro de los círculos. La tabla, detrás de «Ver la tabla». */
        .pd-bono { --ico: clamp(58px, 7vw, 78px); display: flex; align-items: flex-start; justify-content: center;
          margin: clamp(0.6rem, 3vh, 2rem) auto 0; max-width: 900px; }
        .pd-bono-nodo { display: flex; flex-direction: column; align-items: center; gap: 0.7rem;
          flex: 0 1 150px; min-width: 0; text-align: center; }
        .pd-bono-ico { display: grid; place-items: center; width: var(--ico); aspect-ratio: 1; border-radius: 50%;
          border: 1px solid rgba(255,255,255,0.14); background: rgba(255,255,255,0.03);
          color: var(--color-titanium, #94A3B8); }
        .pd-bono-nodo--oro .pd-bono-ico { border-color: var(--pd-gold); color: var(--pd-gold);
          box-shadow: 0 0 34px rgba(197,160,89,0.2); }
        .pd-bono-nodo--usted .pd-bono-ico { color: #FFFFFF; border-color: rgba(255,255,255,0.35); }
        .pd-bono-t { font-family: var(--font-mono); font-size: 0.62rem; letter-spacing: 0.16em; line-height: 1.4;
          text-transform: uppercase; color: var(--pd-text); }
        .pd-bono-nodo--oro .pd-bono-t { color: var(--pd-gold); }
        .pd-bono-fl { position: relative; flex: 1 1 40px; max-width: 90px; min-width: 14px; height: 1px;
          margin-top: calc(var(--ico) / 2); background: rgba(197,160,89,0.55); }
        .pd-bono-fl::after { content: ''; position: absolute; right: 0; top: -3px; width: 6px; height: 6px;
          border-top: 1px solid var(--pd-gold); border-right: 1px solid var(--pd-gold); transform: rotate(45deg); }
        .pd-beat.on .pd-bono > * { animation: pdEntra 0.5s ease-out both; }
        .pd-beat.on .pd-bono > :nth-child(2) { animation-delay: 0.35s; }
        .pd-beat.on .pd-bono > :nth-child(3) { animation-delay: 0.55s; }
        .pd-beat.on .pd-bono > :nth-child(4) { animation-delay: 0.9s; }
        .pd-beat.on .pd-bono > :nth-child(5) { animation-delay: 1.1s; }
        .pd-beat.on .pd-bono > :nth-child(6) { animation-delay: 1.45s; }
        .pd-beat.on .pd-bono > :nth-child(7) { animation-delay: 1.65s; }
        .pd-bono-paga { text-align: center; margin: clamp(1.4rem, 4.5vh, 2.6rem) auto 0;
          font-family: var(--font-playfair), Georgia, serif; font-size: clamp(1.05rem, 2vw, 1.4rem);
          line-height: 1.4; color: #FFFFFF; }
        .pd-demo.pd-bono-ver { display: block; margin: 1.4rem auto 0; }
        .panel--gen5 { position: relative; }
        .pd-gen5-cerrar { position: absolute; top: 8px; right: 8px; width: 36px; height: 36px;
          display: flex; align-items: center; justify-content: center; background: transparent;
          border: 1px solid rgba(148,163,184,0.35); color: #94A3B8; cursor: pointer;
          transition: color 0.2s, border-color 0.2s; }
        .pd-gen5-cerrar:hover, .pd-gen5-cerrar:focus-visible { color: var(--pd-gold); border-color: var(--pd-gold); outline: none; }
        @media (max-width: 860px) {
          .pd-gen5-cerrar { top: 5px; right: 5px; width: 30px; height: 30px; }
          .panel--gen5 h3 { padding: 0 28px; }
        }
        .pd-beat--gen5 .pd-credenciales { margin-top: 1.4rem; }
        @media (max-width: 860px) {
          .pd-bono { --ico: 50px; }
          .pd-bono-t { font-size: 0.54rem; letter-spacing: 0.06em; }
          .pd-bono-fl { flex-basis: 12px; }
        }
        @media (prefers-reduced-motion: reduce) {
          .pd-beat.on .pd-mismos-nodo, .pd-beat.on .pd-mismos-hijos::before, .pd-beat.on .pd-mismos-hijos::after,
          .pd-beat.on .pd-mismos-leyenda, .pd-beat.on .pd-bono > * { animation: none; }
        }

        @keyframes pdEntra {
          from { opacity: 0; transform: translateY(14px); }
          to { opacity: 1; transform: none; }
        }
        .pd-beat.on .pd-acciones > * { animation: pdEntra 0.45s ease-out both; }
        .pd-beat.on .pd-acciones > :nth-child(1) { animation-delay: 0.1s; }
        .pd-beat.on .pd-acciones > :nth-child(2) { animation-delay: 0.5s; }
        .pd-beat.on .pd-acciones > :nth-child(3) { animation-delay: 0.75s; }
        .pd-beat.on .pd-acciones > :nth-child(4) { animation-delay: 1.3s; }
        .pd-beat.on .pd-acciones > :nth-child(5) { animation-delay: 1.55s; }
        @media (prefers-reduced-motion: reduce) {
          .pd-beat.on .pd-acciones > * { animation: none; }
        }
        .pd-accion .k { font-family: var(--font-mono); font-size: 0.62rem; letter-spacing: 0.26em;
          color: var(--pd-data); }
        .pd-accion .t { font-family: var(--font-sans); font-weight: 700; text-transform: uppercase;
          font-size: clamp(1.3rem, 3vw, 2rem); color: #FFFFFF; margin: 0.5rem 0 0.7rem; }
        .pd-accion .d { font-size: clamp(0.98rem, 1.7vw, 1.12rem); line-height: 1.55;
          color: var(--color-text-body, #C8C7C2); margin: 0; }
        .pd-accion--queswa { background: var(--pd-elev); align-items: center; text-align: center; }
        .pd-accion--queswa .img { width: clamp(96px, 15vh, 150px); aspect-ratio: 1 / 1;
          background-size: cover; background-position: center; object-fit: cover;
          display: block; border: 1px solid rgba(255,255,255,0.08); margin-bottom: 1rem; }
        .pd-accion--queswa .d { font-size: clamp(0.9rem, 1.5vw, 1rem); color: var(--pd-muted); }
        .pd-pregunta { text-align: center; max-width: 920px; }
        .pd-pregunta .pd-pregunta-texto {
          font-family: var(--font-playfair), Georgia, serif; font-weight: 400;
          font-size: clamp(1.7rem, 4.6vw, 3.2rem); line-height: 1.3; color: #FFFFFF;
          margin: 0 auto; max-width: 24ch; text-wrap: balance; }
        .pd-paneles--uno { grid-template-columns: minmax(0, 720px); justify-content: center; }
        /* Sin la barra (7 nov 2026): el panel es más ancho, la cifra más grande y las
           formas de iniciar se separan de la línea de abajo. */
        .pd-paneles--uno .pd-display { font-size: clamp(1.9rem, 5vw, 3.4rem); }
        .pd-paneles--uno .pd-pkgs { margin-bottom: 1.4rem; }
        .pd-credenciales { text-align: center; font-family: var(--font-mono); font-size: 0.6rem;
          letter-spacing: 0.2em; color: var(--pd-muted); text-transform: uppercase; margin: 0.5rem 0 0; }
        .pd-socio { display: inline-block; text-decoration: none; margin-top: 1.8rem; }
        /* Sin la línea ni la marca (7 nov 2026), la señal de la guía va en su propia línea. */
        .pd-final .pd-a-la-guia { display: flex; width: fit-content; margin: 2rem auto 0; flex: none; }
        .pd-nombre {
          font: inherit; letter-spacing: inherit; text-transform: inherit; color: inherit;
          background: none; border: none; padding: 0; cursor: text;
          border-bottom: 2px dotted rgba(197,160,89,0.45);
        }
        .pd-nombre-input {
          font: inherit; letter-spacing: inherit; text-transform: uppercase;
          color: var(--pd-gold); background: transparent; border: none; outline: none;
          border-bottom: 2px solid var(--pd-gold); padding: 0; min-width: 4ch;
        }
        .pd-nombre-input::placeholder { color: rgba(197,160,89,0.35); }
        @media (max-width: 860px) {
          .pd-cifras-lista--tres { grid-template-columns: 1fr; gap: 1.2rem; }
          .pd-acciones { grid-template-columns: 1fr; gap: 8px; }
          .pd-accion { padding: 1rem 1.1rem; }
          /* En columna el flujo baja. */
          .pd-flecha { font-size: 1.2rem; line-height: 1; }
          .pd-flecha::before { content: '↓'; }
          .pd-accion--queswa .img { width: 76px; margin-bottom: 0.6rem; }
        }

        /* ═══ Oportunidad, dos sectores y propuesta (30 sep 2026) ═══════════ */
        .pd-h2--media { font-size: clamp(1.45rem, 3.6vw, 2.5rem); max-width: 30ch; }
        .pd-pares { list-style: none; padding: 0; margin: 2rem 0 0; max-width: 720px;
          border-top: 1px solid rgba(255,255,255,0.1); }
        .pd-pares li { display: grid; grid-template-columns: minmax(0, 15rem) 2.6rem 1fr; align-items: baseline;
          padding: 0.85rem 0; border-bottom: 1px solid rgba(255,255,255,0.1); }
        .pd-pares .de { font-size: clamp(1.05rem, 2.4vw, 1.5rem); color: var(--pd-muted); white-space: nowrap; }
        .pd-pares .fl { color: var(--pd-gold); text-align: center; font-size: clamp(1rem, 2.2vw, 1.4rem); }
        .pd-pares .a { font-weight: 700; font-size: clamp(1.15rem, 2.8vw, 1.8rem); color: #FFFFFF; }
        /* El trazo (2 nov 2026): una línea dorada desde el final de lo viejo hasta lo nuevo.
           La flecha de texto queda para el lector de pantalla y se dibuja con CSS. El estado
           sin animación es el cuadro final. */
        .pd-pares .de, .pd-pares .fl { line-height: 1.3; font-size: clamp(1.05rem, 2.4vw, 1.5rem); }
        .pd-pares .de { display: flex; align-items: center; color: color-mix(in srgb, var(--pd-muted) 62%, transparent); }
        .pd-pares .de::after { content: ''; flex: 1; min-width: 0.6rem; height: 1.5px; margin-left: 0.7rem;
          background: var(--pd-gold); transform-origin: left center; }
        .pd-pares .fl { position: relative; color: transparent; }
        .pd-pares .fl::before { content: ''; position: absolute; left: 0; right: 10px; top: 50%; height: 1.5px;
          margin-top: -0.75px; background: var(--pd-gold); transform-origin: left center; }
        .pd-pares .fl::after { content: ''; position: absolute; right: 7px; top: 50%; width: 7px; height: 7px;
          border-top: 1.5px solid var(--pd-gold); border-right: 1.5px solid var(--pd-gold);
          transform: translateY(-50%) rotate(45deg); }
        @keyframes pdTrazo { from { transform: scaleX(0); } to { transform: scaleX(1); } }
        @keyframes pdPunta { from { opacity: 0; } to { opacity: 1; } }
        @keyframes pdApaga { from { color: var(--pd-muted); } to { color: color-mix(in srgb, var(--pd-muted) 62%, transparent); } }
        @keyframes pdNace { 0% { opacity: 0; color: var(--pd-gold); } 30% { opacity: 1; color: var(--pd-gold); } 100% { opacity: 1; color: #FFFFFF; } }
        .pd-slide.on .pd-pares li { --d: calc(0.35s + var(--k, 0) * 0.5s); }
        .pd-slide.on .pd-pares .de::after { animation: pdTrazo 0.45s cubic-bezier(.2,.7,.3,1) var(--d) both; }
        .pd-slide.on .pd-pares .fl::before { animation: pdTrazo 0.2s linear calc(var(--d) + 0.45s) both; }
        .pd-slide.on .pd-pares .fl::after { animation: pdPunta 0.12s linear calc(var(--d) + 0.6s) both; }
        .pd-slide.on .pd-pares .de { animation: pdApaga 0.5s ease calc(var(--d) + 0.3s) both; }
        .pd-slide.on .pd-pares .a { animation: pdNace 1.4s ease calc(var(--d) + 0.62s) both; }
        @media (prefers-reduced-motion: reduce) {
          .pd-slide.on .pd-pares .de, .pd-slide.on .pd-pares .a,
          .pd-slide.on .pd-pares .de::after, .pd-slide.on .pd-pares .fl::before,
          .pd-slide.on .pd-pares .fl::after, .pd-slide.on .pd-forma { animation: none; }
        }
        /* El remate de la oportunidad (9 nov 2026): entra después del quinto par. */
        .pd-forma { font-family: var(--font-sans); font-weight: 700; text-transform: uppercase;
          font-size: clamp(1.2rem, 2.9vw, 1.9rem); line-height: 1.15; color: #FFFFFF;
          margin: 1.8rem 0 0; max-width: 720px; text-wrap: balance; }
        .pd-slide.on .pd-forma { animation: pdNace 1.4s ease calc(0.35s + 3 * 0.5s + 0.5s) both; }  /* tras el último de los 3 pares */
        .pd-propuesta { font-family: var(--font-sans); font-weight: 700;
          font-size: clamp(1.35rem, 3.4vw, 2.3rem); line-height: 1.25; color: #FFFFFF;
          margin: 0 auto; max-width: 28ch; text-wrap: balance; }
        .pd-remate .pd-bisagra { text-align: center; }
        /* La solución (2 nov 2026): el activo encabeza y es el único oro de la pantalla. */
        .pd-activo-titular { display: block; color: var(--pd-gold); font-weight: 800;
          font-size: clamp(2.8rem, 7vw, 5.4rem); line-height: 1; letter-spacing: -0.015em;
          margin-bottom: 0.25em; }
        .pd-obstaculo { font-family: var(--font-sans); font-weight: 600; text-align: center;
          font-size: clamp(1.02rem, 1.9vw, 1.4rem); line-height: 1.35;
          color: var(--color-text-body, #C8C7C2); margin: 60px auto 0; max-width: 32ch; }
        @media (max-width: 860px) {
          .pd-sectores { grid-template-columns: 1fr; }
          .pd-pares li { grid-template-columns: minmax(0, 10.5rem) 1.8rem 1fr; padding: 0.7rem 0; }
          /* Las cuatro palabras van sin corte; en el teléfono la letra baja para que
             quepan en el ancho y no abran un desplazamiento lateral. */
          .pd-propuesta { font-size: min(1.2rem, 5.1vw); }
          /* La solución, a 4,6vw: con 5,1vw «empresa de distribución moderna» sin corte
             pasaba del borde (2 nov 2026). Desde el 26 nov el titular corta normal; se
             mantiene el tamaño probado en 375 px. */
          .pd-propuesta--solucion { font-size: min(1.2rem, 4.6vw); }
        }
        /* EN EL TELÉFONO, ARRIBA Y CON AIRE (Director, 7 nov 2026), pantallas 1 a 5. Centrado,
           el contenido quedaba en medio con un cuarto de pantalla vacío arriba y otro
           abajo. Ahora arranca debajo de los puntos y el alto que sobra se reparte entre
           los bloques, en vh: en un teléfono alto respira más, en uno bajo se aprieta. */
        @media (max-width: 860px) and (min-height: 600px) and (orientation: portrait) {
          .pd-slide.pd-movil-arriba { padding-top: 76px; padding-bottom: 28px; }
          .pd-movil-arriba > .pd-wrap { margin: 0 auto auto; }
          .pd-movil-arriba .pd-beat { padding-top: 76px; padding-bottom: 28px; }
          .pd-movil-arriba .pd-beat > * { margin-top: 0; margin-bottom: auto; }
          .pd-movil-arriba .pd-eyebrow { margin-bottom: clamp(1.1rem, 3.6vh, 2.2rem); }
          .pd-movil-arriba .pd-credo-titulo,
          .pd-movil-arriba .pd-h2,
          .pd-movil-arriba .pd-tarjetas-titulo { margin-bottom: clamp(1.6rem, 6.5vh, 3.8rem); }
          /* 1 · el contraste */
          .pd-movil-arriba.pd-credo--solo .pd-credo-titulo { font-size: clamp(1.45rem, 6.4vw, 2.1rem); line-height: 1.28; }
          .pd-movil-arriba .pd-contraste { gap: clamp(12px, 2.6vh, 24px); margin-bottom: clamp(1.8rem, 6.5vh, 3.8rem); }
          .pd-movil-arriba .pd-contraste .pd-tarjeta { padding: clamp(16px, 3vh, 28px) 18px; }
          .pd-movil-arriba .pd-contraste .pd-tarjeta-rotulo { margin-bottom: clamp(0.5rem, 1.4vh, 0.9rem); }
          .pd-movil-arriba .pd-contraste .pd-tarjeta-titulo { font-size: 1.1rem; margin-bottom: 0.4rem; }
          .pd-movil-arriba .pd-contraste .pd-tarjeta-sub { font-size: 0.98rem; }
          /* 2 · las cifras */
          .pd-movil-arriba .pd-cifras .pd-cifras-lista--tres { gap: clamp(1.1rem, 5vh, 2.8rem); }
          .pd-movil-arriba .pd-cifras .pd-cifra { padding-top: clamp(0.9rem, 2.4vh, 1.4rem); }
          .pd-movil-arriba .pd-cifras .pd-bisagra { margin-top: clamp(1.8rem, 7vh, 4rem); }
          /* 3 · los pares */
          .pd-movil-arriba .pd-pares { margin-top: clamp(1.2rem, 3vh, 2rem); }
          .pd-movil-arriba .pd-pares li { padding: clamp(0.8rem, 3.6vh, 1.7rem) 0; }
          .pd-movil-arriba .pd-pares .de, .pd-movil-arriba .pd-pares .fl { font-size: 1.12rem; }
          .pd-movil-arriba .pd-pares .a { font-size: 1.3rem; }
          /* 4 · los sectores */
          .pd-movil-arriba .pd-sectores { margin-top: clamp(1.2rem, 3vh, 2rem); }
          .pd-movil-arriba .pd-sector { padding: clamp(1.6rem, 8vh, 4.4rem) 1.5rem; }
          .pd-movil-arriba .pd-sector .t { font-size: 1.55rem; }
          /* 5 · la solución y las tarjetas */
          /* Más abajo (Director, 9 nov 2026): con poco texto, la tesis quedaba en el
             tercio de arriba. El rótulo sigue arriba, como en las otras pantallas;
             lo que baja es la frase, hasta cerca del centro óptico. */
          .pd-movil-arriba .pd-activo-titular { margin-top: clamp(2rem, 18vh, 9.5rem); }
          /* 60 px de la definición (Director, 9 nov 2026): con 24vh se leía como otra
             pantalla, no como la línea que sigue. */
          .pd-movil-arriba .pd-obstaculo { margin-top: 60px; }
          .pd-movil-arriba .pd-tarjetas { gap: clamp(12px, 2.8vh, 24px); }
          .pd-movil-arriba .pd-tarjetas .pd-tarjeta { padding: clamp(16px, 3vh, 26px) 16px; }
          .pd-movil-arriba .pd-flujo { --hueco: clamp(28px, 7.5vh, 64px); }
          .pd-movil-arriba .pd-flujo .pd-tarjeta { padding: clamp(16px, 3vh, 26px) 16px; }
          .pd-movil-arriba .pd-con-ciclo { gap: clamp(1.4rem, 5vh, 3rem); }
          .pd-movil-arriba .pd-con-ciclo .pd-grande-blanco { margin-bottom: clamp(1rem, 4vh, 2.4rem); }
        }
        /* 8 · cómo se gana y 9 · el siguiente paso, en el teléfono (7 nov 2026): arriba
           también, pero el titular de los números va pegado a su línea. */
        @media (max-width: 860px) and (min-height: 600px) and (orientation: portrait) {
          .pd-movil-arriba .pd-h2 { text-wrap: balance; }
          .pd-movil-arriba.pd-numeros .pd-h2 { margin-bottom: 0.6rem; }
          .pd-movil-arriba.pd-numeros .pd-h2--gen5 { margin-bottom: clamp(1rem, 3.5vh, 2rem); }
          .pd-movil-arriba.pd-numeros .pd-numeros-lead { margin-bottom: clamp(1rem, 3.5vh, 2rem); }
          .pd-movil-arriba.pd-final .pd-final-credo { margin-bottom: clamp(1.2rem, 4vh, 2.4rem); }
          .pd-movil-arriba.pd-final .pd-bisagra { margin-top: clamp(1.6rem, 6vh, 3.4rem); }
          .pd-movil-arriba.pd-final .pd-a-la-guia { margin-top: 2rem; }
        }
        /* Teléfonos bajos (≤ 760 px de alto): el mismo reparto, un punto más apretado. */
        @media (max-width: 860px) and (min-height: 600px) and (max-height: 760px) and (orientation: portrait) {
          .pd-movil-arriba.pd-credo--solo .pd-credo-titulo { font-size: clamp(1.3rem, 5.8vw, 1.8rem); }
          .pd-movil-arriba .pd-credo-titulo,
          .pd-movil-arriba .pd-h2,
          .pd-movil-arriba .pd-tarjetas-titulo { margin-bottom: clamp(1.4rem, 4.5vh, 3rem); }
          .pd-movil-arriba .pd-contraste .pd-tarjeta { padding: 14px 16px; }
          .pd-movil-arriba .pd-contraste { margin-bottom: clamp(1.4rem, 4.5vh, 3rem); }
          .pd-movil-arriba .pd-cifras .pd-cifras-lista--tres { gap: clamp(1rem, 3.4vh, 2rem); }
          .pd-movil-arriba .pd-cifras .pd-bisagra { margin-top: clamp(1.4rem, 4.5vh, 3rem); }
        }
      ` }} />

      <div
        className="pd-root"
        ref={deckRef}
        data-guia={guiaAbierta ? 'abierta' : 'cerrada'}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={(e) => evaluarSwipe(e.changedTouches[0].clientX, e.changedTouches[0].clientY)}
        onTouchCancel={() => evaluarSwipe(touchLastX.current, touchLastY.current)}
      >
        {/* ── HUD ─────────────────────────────────────────────────────── */}
        <div className="pd-hud">
          <div className="pd-hud-left">
            <span className="pd-brand">CreaTuActivo.com</span>
            {/* EL PAÍS (Director, 24 nov 2026: «un simple botón de cambiar país»). Cada
                país es su propia dirección (src/lib/servilleta-pais.ts); el botón lleva a
                la otra con el socio y la pantalla en la que va. En el kiosco no va: ahí
                manda la página de afuera. */}
            {/* Brasil entra al botón el 10 dic 2026, cuando el Director aprobó su versión. */}
            {!isKiosk && (
              <label className="pd-pais">
                <span className="sr-only">{pt ? 'País da apresentação' : 'País de la presentación'}</span>
                {/* Ocho países no caben como botones a 390 px (13 dic 2026): un selector
                    con el nombre corto del país y la flecha. */}
                <select
                  value={pais}
                  onClick={(e) => e.stopPropagation()}
                  onPointerDown={(e) => e.stopPropagation()}
                  onKeyDown={(e) => e.stopPropagation()}
                  onChange={(e) => {
                    const p = e.target.value as PaisServilleta;
                    if (p === pais) return;
                    const q = new URLSearchParams();
                    if (refSocio) q.set('ref', refSocio);
                    if (slide > 1) q.set('pantalla', String(slide));
                    const qs = q.toString();
                    window.location.href = `${RUTA_SERVILLETA[p]}${qs ? `?${qs}` : ''}`;
                  }}
                >
                  {PAISES_SERVILLETA.map((p) => (
                    <option key={p} value={p}>{NOMBRE_PAIS_SERVILLETA[p]}</option>
                  ))}
                </select>
              </label>
            )}
          </div>
          <div className="pd-hud-right">
            <div className="pd-dots">
              {PANTALLAS.map((n) => (
                <button
                  key={n}
                  type="button"
                  className={`pd-dot ${n === slide ? 'active' : ''} ${n < slide ? 'done' : ''}`}
                  onClick={() => irA(n)}
                  aria-label={`${t('Ir a la pantalla', 'Ir para a tela')} ${PANTALLAS.indexOf(n) + 1}`}
                />
              ))}
            </div>
            {!isKiosk && (
              <button
                type="button"
                className="pd-fs pd-vertical"
                onClick={() => setVerticalMode(true)}
                title={t('Modo vertical (para Meet)', 'Modo vertical (para o Meet)')}
                aria-label={t('Modo vertical, para presentar en Meet', 'Modo vertical, para apresentar no Meet')}
              >
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                  strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="7" y="2.5" width="10" height="19" rx="2" />
                  <line x1="10.5" y1="18.5" x2="13.5" y2="18.5" />
                </svg>
              </button>
            )}
            <button
              type="button"
              className="pd-fs pd-fs-principal"
              onClick={toggleFullscreen}
              aria-label={isFullscreen ? t('Salir de pantalla completa', 'Sair da tela cheia') : t('Pantalla completa', 'Tela cheia')}
            >
              <span className="pd-fs-largo">{isFullscreen ? t('SALIR', 'SAIR') : t('PANTALLA COMPLETA', 'TELA CHEIA')}</span>
              <span className="pd-fs-corto" aria-hidden="true">
                {isFullscreen ? (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5" />
                  </svg>
                ) : (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
                  </svg>
                )}
              </span>
            </button>
          </div>
        </div>

        {/* ── 1 · EN QUÉ CREEMOS (primera mitad) ─────────────────────── */}
        <section className={`pd-slide pd-movil-arriba pd-credo pd-credo--solo ${yaEscrita(1)} ${slide === 1 ? 'on' : ''}`} onClick={onClickSlide}>
          <div className="pd-wrap">
            <p className="pd-eyebrow">{t('En qué creemos', 'No que acreditamos')}</p>
            {/* h2 y no h1: el único h1 de la página es el de la guía de abajo
                (GuiaPlanServilleta.tsx) — dos h1 rompen SEO y accesibilidad. */}
            {/* A máquina (Director, 26 nov 2026, como en el video v19): palabra por palabra,
                con el cursor cian que va en la palabra que se escribe, en ~2 s. */}
            <h2 className="pd-credo-titulo">
              {credoPalabras.map((w, i) => (
                <span key={i}>
                  <span className={`pd-tw ${i === credoPalabras.length - 1 ? 'fin' : ''}`}
                    style={{ ['--i' as string]: i } as React.CSSProperties}>{w}</span>{' '}
                </span>
              ))}
            </h2>
            {/* Las tarjetas «Hoy» y «Lo que creemos» salieron el 26 nov 2026 (Director): el dolor
                se trabaja en la pantalla siguiente, y la pantalla 1 queda con el credo solo.
                En el video siguen (v19, escena «credo»). Su versión vive en git. */}
            {/* El rótulo «CreaTuActivo · Presentación» salió de aquí (7 nov 2026): con las
                tarjetas apiñaba la pantalla, y la marca ya va en el HUD. */}
            {/* La presentación entera en video (Director, 30 oct 2026): el socio
                elige si la rueda o si la presenta él (ver videoPresentacion). */}
            {/* Estados Unidos rueda su propio video desde el 26 nov 2026 (videoPlan). */}
            {hayVideo && (
              <button
                type="button"
                className={`pd-demo pd-ver-video ${videoPrincipal ? 'pd-ver-video--principal' : ''}`}
                onClick={(e) => { e.stopPropagation(); setVideoPresentacion(true); }}
              >
                {t('VER LA PRESENTACIÓN EN VIDEO →', 'VER A APRESENTAÇÃO EM VÍDEO →')}
              </button>
            )}
          </div>
        </section>

        {/* ── 2 · EL DOLOR, EN CIFRAS ─────────────────────────────────── */}
        {/* Va justo después del credo desde el 7 nov 2026 (Director): primero el dolor
            en cifras, después la oportunidad y los dos sectores, y entonces la
            solución. Hasta ese día era la 4, pegada a la solución. */}
        {/* El beat de «dos caminos para ganar» se ELIMINÓ el 9 oct 2026 (Director):
            la pantalla de los dos sectores ya aplica la regla — el contexto lo da el socio en vivo, y
            una pieza no concede. Las analogías (la fila del banco → Nequi, el taxi →
            Uber) tampoco se escriben: la paleta del orador es la pantalla de la oportunidad, y él
            aplica la que le sirva a su público. El ciclo ya abrió el deck (credo).
            El remate de los veinte lo cubre la cifra del DANE: 9 de cada 10 incluye
            al que gana bien (solo el 7,7 % dice que le sobra). */}
        <section className={`pd-slide pd-movil-arriba ${slide === 2 ? 'on' : ''}`} onClick={onClickSlide}>
          <div className="pd-wrap pd-cifras" style={{ maxWidth: 1040 }}>
            {/* Una historia en dos cifras: hoy no alcanza → así termina (Colombia y
                Estados Unidos, desde el 29 nov 2026). */}
            <p className="pd-eyebrow">{t('El dolor, en cifras', 'A dor, em números')}</p>
            <div className="pd-cifras-lista pd-cifras-lista--tres pd-cifras-lista--dos">
              {/* La llave es el texto: en Bolivia las dos cifras dicen «8 de cada 10». */}
              {CIFRAS_POR_PAIS[pais].map((c, ci) => (
                <div className="pd-cifra" key={c.texto}
                  style={{ ['--c' as string]: ci, ['--n' as string]: c.icono.tipo === 'barra' ? 0 : c.icono.en } as React.CSSProperties}>
                  <p className="n">{c.n}</p>
                  {c.icono.tipo === 'barra' ? (
                    <div className="pd-cifra-barra" aria-hidden="true">
                      <span style={{ width: `${c.icono.pct}%` }} />
                      <i />
                    </div>
                  ) : (
                    <div className={`pd-cifra-iconos ${c.icono.de >= 10 ? 'pd-cifra-iconos--diez' : ''}`} aria-hidden="true">
                      {Array.from({ length: c.icono.de }, (_, k) => (
                        <svg
                          key={k}
                          viewBox="0 0 24 24"
                          className={k < (c.icono as { en: number }).en ? 'on' : ''}
                          style={{ ['--k' as string]: k } as React.CSSProperties}
                        >
                          {c.icono.tipo === 'casa'
                            ? <path d="M2.5 11.2 12 3l9.5 8.2V21h-6.2v-5.6H8.7V21H2.5z" />
                            : <><circle cx="12" cy="6.8" r="4.3" /><path d="M3.2 22c0-5.2 3.9-8.6 8.8-8.6s8.8 3.4 8.8 8.6z" /></>}
                        </svg>
                      ))}
                    </div>
                  )}
                  <p className="t">{c.texto}</p>
                  <p className="f">{c.fuente}</p>
                </div>
              ))}
            </div>
            {/* La frase del asentimiento (Director, 18 oct 2026): cierra las tres
                cifras como el ciclo cierra el credo. Visible con las cifras, al
                tamaño de la pregunta del cierre, no en gris pequeño. */}
            {/* Sin la mayúscula sostenida (6 dic 2026, Director): en mayúsculas sonaba a grito;
                se queda el oro y el tamaño. */}
            <p className="pd-bisagra pd-bisagra--suave">{t('Hoy, la mayoría de las personas siente que tiene que hacer algo.', 'Hoje, a maioria das pessoas sente que precisa fazer alguma coisa.')}</p>
          </div>
        </section>

        {/* ── 3 · LA OPORTUNIDAD ──────────────────────────────────────── */}
        {/* Palabras del Director (30 sep 2026). Los pares van como lista: la lista
            es la imagen, y el patrón se entiende sin explicarlo. */}
        <section className={`pd-slide pd-movil-arriba ${slide === 3 ? 'on' : ''}`} onClick={onClickSlide}>
          <div className="pd-wrap">
            <p className="pd-eyebrow">{t('La oportunidad', 'A oportunidade')}</p>
            <h2 className="pd-h2 pd-h2--media">
              {/* Corto (Director, 7 nov 2026): decía «Hay una oportunidad enorme en
                  modernizar industrias…»; «oportunidad» ya la dice el rótulo. */}
              {/* 6 dic 2026 (Director): una frase completa, en pasado, como en el video. */}
              {t('Muchas industrias se modernizaron frente a nuestros ojos.', 'Muitas indústrias se modernizaram diante dos nossos olhos.')}
            </h2>
            <ul className="pd-pares">
              {/* El trazo (2 nov 2026, Director: «si»), como en el video v10: al entrar, un
                  trazo dorado lleva cada industria a lo que la modernizó, lo viejo se apaga
                  y lo nuevo nace en oro y asienta en blanco, una fila tras otra. Es solo
                  CSS: sin animación (movimiento reducido o la captura del video) queda el
                  cuadro final. */}
              {(enUS ? PARES_MODERNIZACION_US : pt ? PARES_MODERNIZACION_BR : PARES_MODERNIZACION).map(([de, a], k) => (
                <li key={a} style={{ '--k': k } as React.CSSProperties}>
                  <span className="de">{de}</span>
                  <span className="fl">→</span>
                  <span className="a">{a}</span>
                </li>
              ))}
            </ul>
            {/* El remate (9 nov 2026, Director): «no me siento dentro de la industria del
                network marketing; me siento haciendo empresa». Reemplaza a la pantalla
                «Dos sectores por modernizar». Entra después del último par, con el mismo
                nacimiento en oro que asienta en blanco. */}
            <p className="pd-forma">{t('Ahora le toca a la forma de hacer empresa.', 'Agora é a vez da forma de empreender.')}</p>
          </div>
        </section>

        {/* ── 4 · DOS SECTORES: retirada el 9 nov 2026 (Director). Decía «la industria
            del network marketing» y «el sector laboral»; la oportunidad cierra ahora con
            «Ahora le toca a la forma de hacer empresa». El número 4 queda sin pantalla
            a propósito: ver PANTALLAS. Su versión vive en git (antes de este cambio). */}

        {/* ── 5 · LA SOLUCIÓN Y CÓMO FUNCIONA ─────────────────────────── */}
        <section className={`pd-slide pd-movil-arriba ${slide === 5 ? 'on' : ''}`} onClick={onClickSlide} style={{ padding: 0 }}>
          {/* Beat 0: la solución, en palabras del Director (30 sep 2026). «Le vamos
              a dar» pasó a «le damos»: se afirma, no se anuncia. Se llama «La
              solución» desde el 18 oct 2026 (Director: así lo dice en vivo, y
              cierra el arco que abren las cifras); la frase de «hacer algo» que
              abría este beat se mudó a la del dolor (hoy la 2), y aquí se abre directo. */}
          <div className={`pd-beat ${slide === 5 && beat === 0 ? 'on' : ''}`}>
            <div className="pd-remate">
              <p className="pd-eyebrow" style={{ textAlign: 'center' }}>{t('La solución', 'A solução')}</p>
              {/* (Director, 28 oct 2026, probado en /servilleta/borrador): la pantalla lleva SOLO la
                  solución y el obstáculo. La definición completa —«todo lo que
                  necesita… desde el celular» y la analogía de Uber (su empresa vende
                  sin ser dueña de la fábrica, como Uber sin carros)— va en la voz del
                  socio. Sin «similar a Uber, Rappi o Nequi»: la ola ya la contó la
                  pantalla 3. «Moderna» lo pagan las tres piezas y el celular de la
                  unión. */}
              {/* La jerarquía dice lo mismo que el orden (2 nov 2026, Director: «hazlo»):
                  la palabra clave es lo más grande de la pantalla y el único oro. Se
                  recuerda lo que se aísla, y dos dorados se anulan. Del 1 al 25 nov 2026
                  esa palabra fue «Un activo:»; desde el 26, «Ser dueño». */}
              {/* «Ser dueño» (Director, 26 nov 2026): «empresa» no tenía calado —nadie la
                  repite y se confundía con local, empleados o «empresa digital»—, y en dos
                  presentaciones la gente concluyó que «le iban a trabajar a otro». El oro
                  va en «Ser dueño», que responde a esa duda de frente. «Que cabe en su
                  celular» paga «moderno» con algo que la persona tiene en la mano y retoma
                  la modernización de la pantalla 3. «Activo» ya no abre: remata en el beat
                  3 («Eso es un activo»), pegado a su causa —cada idea se dice una vez—.
                  Se descartó «ingresos apalancados»: en Colombia apalancarse es endeudarse,
                  «palanca» es rosca y nombra el resultado, no el mecanismo. */}
              <p className="pd-propuesta pd-propuesta--solucion">
                <span className="pd-activo-titular">{t('Ser dueño', 'Ser dono')}</span>{' '}
                {t('de un sistema de distribución que cabe en su celular.', 'de um sistema de distribuição que cabe no seu celular.')}
              </p>
              {/* El obstáculo con precio, en lugar de «Se requieren tres elementos»:
                  un requisito es una lista que aprender; un obstáculo es algo que la
                  persona ya siente. Lo cobra la frase de la unión («No son tres
                  elementos que usted tenga que conseguir»). Corta a propósito: «armados
                  por su cuenta…» va en la voz del socio. */}
              {/* El aire entre la solución y el obstáculo (Director, 30 oct 2026), en
                  lugar del botón del video «Cómo funciona», que se mudó a la pantalla 1
                  como la presentación entera. */}
              {/* El obstáculo es bisagra hacia las tres piezas, no la tesis: sin
                  mayúsculas y por debajo de la definición (2 nov 2026). En oro desde el
                  9 nov 2026 (Director); hasta ese día, gris claro. */}
              {/* «Dueña del sistema, no de las piezas» (Director, 7 nov 2026): en dos
                  presentaciones, independientes concluyeron que con Gano Excel «le iban a
                  trabajar a otro». La línea invierte la dirección antes de los tres
                  elementos; la unión la cobra con «los tres trabajan para usted». Hasta ese
                  día, «Tres elementos que le costarían millones:» (los millones van en la
                  voz, con lo que se paga tradicionalmente: fábrica, vendedores, tecnología). */}
              {/* Desde el 26 nov 2026 (Director): la palanca dicha en verbos llanos, sin
                  «empresa». Vuelve a gris: el único oro es «Ser dueño». */}
              <p className="pd-obstaculo">{t('Usted no construye las piezas: se apoya en tres que ya existen.', 'Você não constrói as peças: se apoia em três que já existem.')}</p>
            </div>
          </div>

          {/* Beat 1: LOS TRES ELEMENTOS EN QUESWA.APP, en una sola diapositiva (Director,
              7 nov 2026; ver ELEMENTOS). El titular es la unión: los tres, en una sola
              aplicación. Las tarjetas entran una tras otra, así que el ritmo de tres
              se conserva sin pedirle un toque a nadie. */}
          <div className={`pd-beat ${slide === 5 && beat === 1 ? 'on' : ''}`}>
            <div className="pd-tarjetas-wrap">
              <p className="pd-eyebrow">{t('Cómo funciona', 'Como funciona')}</p>
              <p className="pd-tarjetas-titulo">
                {t('Tres elementos en', 'Três elementos no')} <span className="pd-gold">Queswa.app</span>
              </p>
              <div className="pd-tarjetas">
                {elementos.map((el) => (
                  <div key={el.label} className={`pd-tarjeta ${el.icono === 'conversa' ? 'pd-tarjeta--queswa-icono' : ''}`}>
                    <span className="pd-tarjeta-icono"><IconoElemento cual={el.icono} /></span>
                    <p className="pd-tarjeta-titulo">{el.label}</p>
                    <p className="pd-tarjeta-sub">{el.sub}</p>
                    {el.boton === 'queswa' && (
                      <button
                        type="button"
                        className="pd-demo pd-demo--tarjeta"
                        onClick={(e) => {
                          e.stopPropagation();
                          window.dispatchEvent(new CustomEvent('open-queswa'));
                        }}
                      >
                        {t('PREGÚNTELE ALGO AHORA →', 'PERGUNTE ALGO AGORA →')}
                      </button>
                    )}
                    {el.boton === 'app' && (
                      <button
                        type="button"
                        className="pd-demo pd-demo--tarjeta"
                        onClick={(e) => { e.stopPropagation(); abrirQueswaAppPorDentro(); }}
                      >
                        {t('VERLA POR DENTRO →', 'VEJA POR DENTRO →')}
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Beat 2: LAS DOS ACCIONES (Director, 7 nov 2026; ver ACCIONES): Compartir y
              Recibir, y entre las dos, quién hace el trabajo. El título dice lo que dice la
              voz: «Lo suyo son dos pasos» (Director, 29 nov 2026; «sin fricción» era jerga
              y la sencillez se muestra, no se adjetiva). */}
          <div className={`pd-beat ${slide === 5 && beat === 2 ? 'on' : ''}`}>
            <div className="pd-tarjetas-wrap">
              <p className="pd-tarjetas-titulo">{t('Lo suyo son dos pasos', 'Da sua parte, são dois passos')}</p>
              <div className="pd-flujo pd-flujo--pasos">
                {acciones.map((ac, i) => (
                  <div key={ac.rotulo} className="pd-flujo-paso">
                    {i > 0 && <span className={`pd-luz pd-luz--${i}`} aria-hidden="true" />}
                    {ac.queswa ? (
                      // El conector: lo que pasa entre los dos pasos, sin que usted lo haga.
                      <div className="pd-tarjeta pd-tarjeta--queswa pd-conector">
                        <span className="pd-conector-icono"><IconoElemento cual="conversa" /></span>
                        <p className="pd-conector-texto">{ac.sub}</p>
                      </div>
                    ) : (
                    <div className="pd-tarjeta">
                      {ac.campana && (
                        <span className="pd-campana" aria-label={t('Una notificación nueva', 'Uma notificação nova')}>
                          <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
                            <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
                          </svg>
                          <span className="pd-campana-n">1</span>
                        </span>
                      )}
                      <p className="pd-tarjeta-rotulo">{ac.rotulo}</p>
                      <p className="pd-tarjeta-titulo">{ac.titulo}</p>
                      <p className="pd-tarjeta-sub">{ac.sub}</p>
                    </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Beat 3 (el último): la propiedad. Es el «ajá» de WHY_02, y explica el «a su
              nombre» de la propuesta. ⚠️ Sin «por su enlace» (Director, 9 oct
              2026): el enlace se presenta en la pantalla siguiente (Compartir) y
              aquí nombraba algo que el prospecto aún no conoce. «Su empresa» hace
              eco del golpe recién revelado. ⛔ No volver a «el mercado que se va
              creando»: en Colombia «el mercado» a secas es el de la casa, y la
              permanencia se dice del CLIENTE, nunca en abstracto. */}
          {/* Desde el 28 oct 2026 la propiedad cierra la cadena del modelo en el mismo beat,
              como WHY_02 — queda a su nombre → por eso cada recompra le deja un
              porcentaje. Sin cifra: la cifra es de la pantalla 8. */}
          {/* El ciclo dibujado y la jerarquía (2 nov 2026, Director: «si»): el mismo dibujo del
              video v9, y un solo oro, el del porcentaje, porque el oro es el premio. El titular
              va en blanco; «Eso es un activo» sube a blanco y al tamaño del porcentaje: hasta
              ese día era la línea más débil de la pantalla, en gris pequeño. */}
          <div className={`pd-beat ${slide === 5 && beat === 3 ? 'on' : ''}`}>
            <div className="pd-remate pd-con-ciclo">
              <div className="pd-con-ciclo-texto">
              <p className="pd-eyebrow">{t('La diferencia', 'A diferença')}</p>
              {/* «Crecimiento por acumulación» (9 nov 2026, Director): la frase que era el
                  titular («cada cliente que llega a su empresa queda a su nombre») pasó al
                  punto 01. Los tres puntos, numerados como los propuso Gemini, se encienden
                  con el dibujo; lo ya dicho baja al 35 %. La definición del activo va
                  DESPUÉS de su causa (Director, 1 nov 2026), y «aunque usted no esté
                  presente», no «sin estar encima»: «presente» cubre al empleado y al
                  empresario. */}
              {/* «La propiedad» (28 nov 2026, Director): la diferencia es la propiedad; la acumulación es una
                  ventaja adicional y va después, en la línea de la suma. */}
              <p className="grande pd-grande-blanco">{t('La propiedad', 'A propriedade')}</p>
              <ol className="pd-dif-puntos">
                {puntosDiferencia.map((p, i) => (
                  <li key={p.t} className={`pd-dif ${p.oro ? 'oro' : ''} ${etapaDif === i || etapaDif === 4 ? 'on' : ''} ${etapaDif > i && etapaDif !== 4 ? 'antes' : ''}`}>
                    <span className="n">{String(i + 1).padStart(2, '0')}</span>
                    <span className="t">{p.t}</span>
                    <span className="s">{p.s}</span>
                  </li>
                ))}
              </ol>
              <p className={`pd-dif-suma ${etapaDif >= 3 ? 'on' : ''}`}>{t('Los clientes de hoy se suman a los de mañana.', 'Os clientes de hoje se somam aos de amanhã.')}</p>
              </div>
              <CicloPropiedad modo="propiedad" activo={slide === 5 && beat === 3} onEtapa={setEtapaDif} pt={pt} />
            </div>
          </div>

          {/* «Solo se multiplica lo que es sencillo» (el remate de la
              multiplicación, 18 oct 2026) SALIÓ (Director, 28 oct 2026). La
              multiplicación la dicen la tercera pieza («a usted y a quien inicie
              con usted») y la pantalla 8 (los distribuidores); las dos acciones
              se muestran en vivo, al compartir el enlace delante de la persona. */}
        </section>

        {/* ── 6 · EL PRODUCTO ─────────────────────────────────────────── */}
        <section className={`pd-slide ${slide === 6 ? 'on' : ''}`} onClick={onClickSlide}>
          {/* LA TAZA A LA VISTA (Director, 9 nov 2026): la foto era un fondo al 30 %
              detrás de dos columnas de texto. Ahora es la imagen de la pantalla, con un
              velo de carbón solo del lado del texto. */}
          <div className="pd-foto pd-foto--cafe" />
          <div className="pd-wrap">
            <div className="pd-producto">
              <div>
                <p className="pd-eyebrow">{t('El producto', 'O produto')}</p>
                {/* LA TAZA ES LA PUERTA DE ENTRADA, NO EL CAFÉ DE SIEMPRE (Director, 26 sep
                    2026). Decía «Un hábito que no cambia» y «El café de siempre»: el marco
                    del consumo diario, vetado porque pone el producto en el estante del
                    supermercado. El «todo» anuncia que detrás viene más.
                    ⛔ Sin ciencia usada para vender (NUCLEO_EVIDENCIA): el 3 en 1 está
                    registrado como ALIMENTO. Lo sensorial (BEB_07) vive en la ficha de
                    Bebidas desde el 9 nov 2026. */}
                <h2 className="pd-h2">{t('Todo empieza con una taza premium.', 'Tudo começa com uma xícara premium.')}</h2>
                {/* LA RECOMPRA POR RESULTADO, verbatim de PROD_01 (aprobado 24 sep 2026).
                    Prepara la pantalla 8. ⚠️ Nunca «vuelve porque se le acaba»: vuelve
                    porque nota la diferencia. */}
                <p className="pd-p pd-gold">
                  {t('Su cliente lo incorpora a su rutina, nota la diferencia y vuelve a pedirlo el mes siguiente.',
                    'Seu cliente o incorpora à rotina, nota a diferença e volta a pedir no mês seguinte.')}
                </p>
                {/* EL GANODERMA EN TRES HECHOS (Director, 9 nov 2026: «darle realce a…
                    las seis variedades, etc., hidrosoluble»). Oficio, no ciencia (26 sep):
                    cómo se hace, nunca lo que hace en el cuerpo. De CIENCIA_01/04/05.
                    ⛔ La composición se afirma; la absorción no: «se disuelve por completo»
                    sí, «se absorbe» nunca. Los seis puntos son los seis colores del Reishi. */}
                {/* BRASIL: sin el bloque del Ganoderma (ningún producto de allá lo lleva).
                    Tres hechos de la línea Trufado, del folleto y del sitio de Gano Brasil. */}
                {pt ? (
                <div className="pd-gano">
                  <p className="pd-gano-titulo">Linha Trufado · com trufa em pó</p>
                  <div className="pd-gano-datos">
                    <div className="pd-gano-dato">
                      <p className="n">4</p>
                      <p className="t">bebidas: 3 em 1, Clássico, Latte e Chocolate</p>
                    </div>
                    <div className="pd-gano-dato">
                      <p className="n">1 sachê</p>
                      <p className="t">e água quente: assim se prepara cada xícara</p>
                    </div>
                    <div className="pd-gano-dato">
                      <p className="n">2025</p>
                      <p className="t">o ano em que a Gano Excel chegou ao Brasil</p>
                    </div>
                  </div>
                </div>
                ) : enCL ? (
                /* CHILE: su café no lleva Ganoderma (trufa en polvo); el extracto va en el
                   cuidado personal. Tres hechos de la línea, del catálogo de Gano iTouch Chile. */
                <div className="pd-gano">
                  <p className="pd-gano-titulo">Ganocafé · con trufa en polvo</p>
                  <div className="pd-gano-datos">
                    <div className="pd-gano-dato">
                      <p className="n">3</p>
                      <p className="t">bebidas: ClassiRico, LatteRico y ShokoRico</p>
                    </div>
                    <div className="pd-gano-dato">
                      <p className="n">1 sobre</p>
                      <p className="t">y agua caliente: así se prepara cada taza</p>
                    </div>
                    <div className="pd-gano-dato">
                      <p className="n">5</p>
                      <p className="t">productos de cuidado personal con extracto de Ganoderma</p>
                    </div>
                  </div>
                </div>
                ) : (
                <div className="pd-gano">
                  <p className="pd-gano-titulo">Ganoderma lucidum · cultivo y extracción propios</p>
                  <div className="pd-gano-datos">
                    <div className="pd-gano-dato">
                      <p className="n">6</p>
                      <p className="t">variedades del Reishi en un solo híbrido</p>
                      <span className="pd-gano-colores" aria-hidden="true">
                        {['#B3262E', '#6B3A86', '#3F7D4E', '#E8E4DA', '#D9A925', '#22232A'].map((c) => (
                          <i key={c} style={{ background: c }} />
                        ))}
                      </span>
                    </div>
                    <div className="pd-gano-dato">
                      <p className="n">100 %</p>
                      <p className="t">hidrosoluble: se disuelve por completo en la taza</p>
                    </div>
                    <div className="pd-gano-dato">
                      <p className="n">1983</p>
                      <p className="t">desde entonces lo estudia el Dr. Leow Soon Seng, su fundador</p>
                    </div>
                  </div>
                </div>
                )}
                {/* En Estados Unidos, sus tres líneas con las fotos de allá (CATEGORIAS_US). */}
                <button
                  type="button"
                  className="pd-demo"
                  onClick={(e) => { e.stopPropagation(); setLinea(0); }}
                >
                  {pt ? 'VER OS QUATRO PRODUTOS →' : `VER LAS ${['', 'UNA', 'DOS', 'TRES', 'CUATRO'][lineas.length]} LÍNEAS →`}
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* ── 7 · LA PREGUNTA ─────────────────────────────────────────── */}
        {/* Sola, justo antes del dinero (caso Marlon, 26 sep 2026): con los detalles
            el prospecto se oscurece, y lo que lo devuelve es una pregunta que él
            contesta. Las cifras ya se dieron con el problema, en la 2. */}
        <section className={`pd-slide ${yaEscrita(7)} ${slide === 7 ? 'on' : ''}`} onClick={onClickSlide}>
          <div className="pd-wrap pd-pregunta">
            {/* 29 nov 2026 (Director, tras la investigación «Pregunta bisagra y definición
                del activo»): la pregunta vuelve al villano de la pantalla 1 con las palabras
                del credo, y llega cuando la salida ya está a la vista, que es cuando confrontar
                mueve en vez de frenar. «Para construir un activo» (1 nov–29 nov) preguntaba
                por una meta nueva y abstracta, repetía «construir» después de «usted no
                construye las piezas» y dejaba «activo» suelto; «para salir del ciclo» (hasta
                el 1 nov) puede oírse como «dejar el trabajo», una promesa implícita para la
                FTC. Esta va igual en Colombia y en Estados Unidos. */}
            {/* 6 dic 2026 (Director): con el estilo del video, Playfair en blanco, escrita a
                máquina, y en oro solo el ciclo (ver PREGUNTA_PALABRAS). */}
            <p className="pd-pregunta-texto"><Escrita palabras={pt ? PREGUNTA_PALABRAS_BR : PREGUNTA_PALABRAS} /></p>
          </div>
        </section>

        {/* ── 8 · CÓMO SE GANA ────────────────────────────────────────── */}
        <section className={`pd-slide pd-movil-arriba pd-numeros ${slide === 8 ? 'on' : ''}`} onClick={onClickSlide} style={{ padding: 0 }}>
          {/* Beat 0 — LA RESPUESTA CORTA (Director, 1 nov 2026): el rótulo pregunta
              «Cómo se gana» y el titular responde, en sus palabras, nombrando cada
              fuente por lo que la mueve y en el orden en que llegan los dos beats
              siguientes. ⛔ Nunca «dos formas de ganar»: el plan tiene doce. */}
          <div className={`pd-beat ${slide === 8 && beat === 0 ? 'on' : ''}`}>
            {/* El ciclo con el paquete (2 nov 2026, Director: «si»), como en el video v11: el
                producto que vuelven a pedir es el ciclo de la propiedad, que la persona ya vio,
                y el paquete es una caja que entra a su empresa por su propio camino. */}
            <div className="pd-remate pd-con-ciclo">
              <div className="pd-con-ciclo-texto">
              <p className="pd-eyebrow">{t('Cómo se gana', 'Como se ganha')}</p>
              {/* Las dos compras, por su nombre (Director, 7 nov 2026): «lo que se compra en su
                  sistema» no dejaba claro que se gana por el producto y por los paquetes.
                  ⛔ Sin «sistema de consumo»: un sistema no consume ni compra. */}
              <p className="pd-propuesta">{t('Se gana por las compras que hacen sus clientes y distribuidores:', 'Ganha-se com as compras que seus clientes e distribuidores fazem:')}</p>
              <div style={{ marginTop: '1.4rem' }}>
                <p className="pd-p pd-cierre-linea pd-gold">{t('de producto', 'de produto')}</p>
                <p className="pd-p pd-cierre-linea pd-gold">{t('y de paquetes empresariales.', 'e de pacotes empresariais.')}</p>
              </div>
              </div>
              <CicloPropiedad modo="gana" activo={slide === 8 && beat === 0} pt={pt} />
            </div>
          </div>

          {/* Beat 1 — LOS MISMOS TRES ELEMENTOS (Director, 6 dic 2026, del video v34: «Y quien
              quiera distribuir recibe los mismos tres elementos y hace lo mismo que usted»).
              Va antes del simulador: el «crece de a dos» se entiende cuando ya se vio que
              cada uno recibe lo mismo. Se habla de quien inicia, nunca de reclutar. */}
          <div className={`pd-beat ${slide === 8 && beat === 1 ? 'on' : ''}`}>
            <div className="pd-wrap pd-mismos-wrap">
              <p className="pd-eyebrow">{t('Cómo se gana', 'Como se ganha')}</p>
              <h2 className="pd-h2 pd-mismos-titulo">{t('Los mismos tres elementos', 'Os mesmos três elementos')}</h2>
              <p className="pd-p pd-mismos-lead">
                {t('Quien quiera distribuir recibe los mismos tres elementos y hace lo mismo que usted.',
                  'Quem quiser distribuir recebe os mesmos três elementos e faz o mesmo que você.')}
              </p>
              <div className="pd-mismos" aria-hidden="true">
                <div className="pd-mismos-nodo pd-mismos-nodo--usted">
                  <p className="pd-mismos-quien">{t('Usted', 'Você')}</p>
                  <div className="pd-mismos-iconos">
                    {ELEMENTOS.map((el) => (
                      <span key={el.icono} className={`pd-mismos-ico pd-mismos-ico--${el.icono}`}><IconoElemento cual={el.icono} /></span>
                    ))}
                  </div>
                </div>
                <div className="pd-mismos-hijos">
                  {[0, 1].map((k) => (
                    <div key={k} className="pd-mismos-nodo pd-mismos-nodo--hijo" style={{ '--k': k } as React.CSSProperties}>
                      <p className="pd-mismos-quien">{t('Quien inicia', 'Quem começa')}</p>
                      <div className="pd-mismos-iconos">
                        {ELEMENTOS.map((el) => (
                          <span key={el.icono} className={`pd-mismos-ico pd-mismos-ico--${el.icono}`}><IconoElemento cual={el.icono} /></span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <p className="pd-mismos-leyenda">
                {elementos.map((el) => el.label).join(' · ')}
              </p>
            </div>
          </div>

          {/* Beat 2 — LO PRINCIPAL: el ingreso que se repite, con los 12 niveles
              desde el Kit. Es donde abre `?pantalla=8` (BEAT_DEL_ENLACE). */}
          <div className={`pd-beat ${slide === 8 && beat === 2 ? 'on' : ''}`}>
            <div className="pd-wrap" style={{ maxWidth: 1040 }}>
              <div className="pd-numeros-top">
                <p className="pd-eyebrow">{t('Cómo se gana', 'Como se ganha')}</p>
                <div className="pd-moneda" role="group" aria-label={t('Moneda', 'Moeda')}>
                  {/* En Estados Unidos queda solo el rótulo USD: allá no hay pesos. */}
                  {MONEDAS[pais].map((m) => (
                    <button
                      key={m}
                      type="button"
                      className={moneda === m ? 'active' : ''}
                      onClick={() => setMoneda(m)}
                    >
                      {ROTULO_MONEDA[m]}
                    </button>
                  ))}
                </div>
              </div>
              {/* El titular dice lo que el panel muestra: consumo que se repite, de
                  clientes y de distribuidores. La propiedad ya se dijo en la 5. */}
              {/* 28 oct 2026: el porcentaje ya lo dijo la propiedad (pantalla 5), así
                  que el titular pasa a ser lo nuevo —la proyección— y los
                  distribuidores, que la 5 no nombró, quedan en la línea de abajo. */}
              <h2 className="pd-h2">
                {t('Así se ve su activo si crece de a dos.', 'Seu ativo, se cresce de dois em dois.')}
              </h2>
              <p className="pd-p pd-numeros-lead">
                {t('Suma lo que vuelven a pedir sus clientes y sus distribuidores.', 'Soma o que seus clientes e distribuidores voltam a pedir.')}
              </p>
              <div className="pd-paneles pd-paneles--uno">
                {/* Panel B — los 12 niveles (2×2), de /12-niveles.
                    SE QUEDA EN EL DECK (Director, 26 sep 2026): quien oye esto no es un
                    inversionista acostumbrado al largo plazo, y trae tres creencias —que
                    esto es para ganar en 50 años, que hay que quemar los barcos, y que
                    para ganar de verdad hay que iniciar con el paquete grande—. Este
                    simulador desarma las tres.
                    EL PORCENTAJE SE ELIGE, y arranca en el 10% del Kit: la cifra por
                    defecto es la de la forma más pequeña de iniciar, que es justo la
                    tercera creencia desarmada. El 15, 16 y 17% son temporales, y la línea
                    de abajo lo dice cada vez que se elige uno (ver TARIFAS_12). */}
                <div className="panel">
                  {/* Sin «(2×2)» (Director, 7 nov 2026): era jerga; el titular ya dice «de a dos». */}
                  <h3>{t('Los 12 niveles', 'Os 12 níveis')}</h3>
                  {/* BARRAS (9 nov 2026, Director: «las barras se ven corporativas,
                      empresariales; nos alejan de los círculos»). Se tocan igual que los
                      círculos que reemplazan. ⚠️ NO van a escala real (Director, el mismo
                      día): a escala, del nivel 1 al 6 no se veía nada, y parecía que ahí
                      no pasaba nada. El alto es la regalía elevada a 0,35: cada nivel crece
                      a la vista y la curva sigue subiendo hacia el 12. La cifra exacta la
                      dice el número grande. */}
                  <div className="pd-barras" role="group" aria-label={t('Los 12 niveles', 'Os 12 níveis')}>
                    {PROYECCION_12.map((n) => (
                      <button
                        key={n.level}
                        type="button"
                        className={`pd-barra ${n.level === nivel12 ? 'active' : ''} ${n.level < nivel12 ? 'done' : ''}`}
                        onClick={() => setNivel12(n.level)}
                        aria-label={`${t('Nivel', 'Nível')} ${n.level}`}
                      >
                        <span className="c">
                          <span className="b" style={{ height: `${(Math.pow(n.income / PROYECCION_12[PROYECCION_12.length - 1].income, 0.35) * 100).toFixed(2)}%` }} />
                        </span>
                        <span className="l">{n.level}</span>
                      </button>
                    ))}
                  </div>

                  <div className="pd-display">{monto(Math.round(nivelSel.income * (CV_POR_DISTRIBUIDOR[pais] / CV_POR_DISTRIBUIDOR.CO) * tarifa.pct / 10))}</div>
                  <div className="pd-sub">
                    {(enUS ? enUSD : enCOP)(nivelSel.people)} {t('distribuidores nuevos', 'distribuidores novos')} · {(enUS ? enUSD : enCOP)(totalDistribuidores)} {t('en total', 'no total')}
                  </div>

                  <div className="pd-pkgs">
                    {TARIFAS_12.map((t, i) => (
                      <button
                        key={t.pct}
                        type="button"
                        className={`pd-pkg ${tarifa12 === i ? 'active' : ''}`}
                        onClick={() => setTarifa12(i)}
                      >
                        {/* En Estados Unidos (USA_2026.md) no hay Kit de Inicio: el 10 %
                            es la base, la que queda cuando vence el de cada paquete.
                            Bolivia sí lo tiene, como Colombia (Director, 12 dic 2026). */}
                        {sinKit && t.meses === 0 ? 'Base' : pt ? t.nombreBR : t.nombre}<b>{t.pct}%</b>
                      </button>
                    ))}
                  </div>

                  {/* La barra «Recorra los 12 niveles» salió (Director, 7 nov 2026): eran dos
                      controles para lo mismo. Quedan las 12 barras. */}
                  <div className={`pd-tarifa-notas ${tarifa.meses > 0 ? 'temporal' : ''}`}>
                    {/* Sin jerga (6 nov 2026, Director): decía «Cada nivel duplica su
                        sistema (2×2). Regalía mensual proyectada: el 10% del volumen
                        comisionable (GCV) de su sistema», tres términos técnicos en una
                        línea. Lo conocido primero y el nombre del plan al final. ⚠️ El
                        porcentaje es sobre lo EMPAREJADO, no sobre todo lo que se compra:
                        decir «el 10 % de lo que se compra» duplicaría la cifra en la cabeza
                        de quien lee. La mecánica, con las palabras de la guía y de
                        COMP_BIN_11. «Cada mes» porque la proyección es mensual (56 CV por
                        distribuidor al mes); Gano paga semanal, y eso lo dice la 8.2. */}
                    {/* Corta (Director, 7 nov 2026): decía «Cada nivel duplica su sistema. Lo que
                        se compra en su canal izquierdo se empareja con lo de su canal derecho, y
                        cada mes a usted le queda el X % de lo emparejado: la Regalía de Equipo.»
                        La duplicación ya la dice el titular («si crece de a dos»). */}
                    <p className="pd-insight pd-tarifa-general">
                      {pt
                        ? <>Todo mês fica com você {tarifa.pct}&nbsp;% do que se emparelha entre os seus dois lados: o Bônus Binário.</>
                        : <>Cada mes le queda el {tarifa.pct}&nbsp;% de lo que se empareja entre sus dos canales: la Regalía de Equipo.</>}
                    </p>
                    <div className="pd-vigencias">
                      {TARIFAS_12.map((t, i) => (
                        <p
                          key={t.pct}
                          className={`pd-insight ${tarifa12 === i && t.meses > 0 ? 'on' : ''}`}
                          aria-hidden={tarifa12 !== i || t.meses === 0}
                        >
                          {t.meses > 0 && (pt
                            ? `Com o ${t.paqueteBR}, os ${t.pct}% valem nos primeiros ${t.meses} meses; depois vale o maior entre os 10% base e o do seu nível.`
                            : `Con el ${t.paquete}, el ${t.pct}% rige los primeros ${t.meses} meses; después aplica el más alto entre el 10% base y el de su rango.`)}
                        </p>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              {/* Con «su activo» en el titular, la cifra va marcada como ejemplo
                  (1 nov 2026): hasta ese día la línea solo existía en el video. */}
              <p className="pd-nota">
                {enUS
                  ? 'Ejemplo del cálculo del plan con 6 cajas al mes por distribuidor, no un ingreso esperado ni garantizado.'
                  : t('Ejemplo del cálculo del plan, no un ingreso esperado ni garantizado.', 'Exemplo do cálculo do plano com a compra mínima de 5 caixas por distribuidor ao mês, não uma renda esperada nem garantida.')}
              </p>
            </div>
          </div>

          {/* Beat 2 — EL BONO POR PAQUETES (Director, 30 sep 2026). Va DESPUÉS de lo
              principal: quien inicia muchas veces necesita ganar pronto, y un deck que
              no lo muestra parece haberlo olvidado. ⚠️ Se nombra por lo que lo mueve
              —la compra de un paquete—, NUNCA por su velocidad («rápido», «inmediato»)
              ni por una etapa: «es lo que financia el crecimiento al inicio» se retiró
              el 2 nov 2026 (Director), porque el bono se paga igual al que inicia y al
              que lleva décadas. La velocidad la pone el socio en vivo con su propia
              historia, que tampoco va a la pantalla. Se cuentan PAQUETES COMPRADOS,
              nunca personas. */}
          {/* 6 dic 2026 (Director, auditoría contra el video v34): primero la escena simple
              —paquete empresarial → su sistema → bono → usted—, con lo que dice la voz, y la
              tabla detrás de «Ver la tabla» (se cierra al salir del beat). Hasta ese día la
              tabla era lo primero que se veía. */}
          <div className={`pd-beat pd-beat--gen5 ${slide === 8 && beat === 3 ? 'on' : ''}`}>
            <div className="pd-wrap" style={{ maxWidth: 1040 }}>
              <div className="pd-numeros-top">
                <p className="pd-eyebrow">{t('Cómo se gana', 'Como se ganha')}</p>
                <div className="pd-moneda" role="group" aria-label={t('Moneda', 'Moeda')}>
                  {/* En Estados Unidos queda solo el rótulo USD: allá no hay pesos. */}
                  {MONEDAS[pais].map((m) => (
                    <button
                      key={m}
                      type="button"
                      className={moneda === m ? 'active' : ''}
                      onClick={() => setMoneda(m)}
                    >
                      {ROTULO_MONEDA[m]}
                    </button>
                  ))}
                </div>
              </div>
              {/* Corto (Director, 7 nov 2026): decía «Y cada paquete empresarial que se compra
                  en su sistema le deja un bono.» La tabla ya dice «paquetes comprados». */}
              <h2 className="pd-h2 pd-h2--gen5">{t('Un bono por cada paquete empresarial', 'Um bônus por cada pacote empresarial')}</h2>
              {/* Sin línea de apoyo (Director, 2 nov 2026): «hasta la quinta generación»
                  ya lo muestran las cinco filas, y lo dice quien presenta. El espacio
                  se lo quedan las filas. */}
              {!verTablaGen5 && (
                <div className="pd-bono" aria-label={t('Un paquete empresarial que se compra en su sistema le deja un bono a usted', 'Um pacote empresarial comprado no seu sistema deixa um bônus para você')}>
                  <div className="pd-bono-nodo">
                    <span className="pd-bono-ico" aria-hidden="true">
                      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 8 12 3 3 8v8l9 5 9-5Z" /><path d="m3 8 9 5 9-5M12 13v8" /></svg>
                    </span>
                    <span className="pd-bono-t">{t('Paquete empresarial', 'Pacote empresarial')}</span>
                  </div>
                  <span className="pd-bono-fl" aria-hidden="true" />
                  <div className="pd-bono-nodo">
                    <span className="pd-bono-ico" aria-hidden="true">
                      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="5" r="2.2" /><circle cx="5" cy="18" r="2.2" /><circle cx="19" cy="18" r="2.2" /><path d="M12 7.2v4.3M12 11.5l-5.6 4.8M12 11.5l5.6 4.8" /></svg>
                    </span>
                    <span className="pd-bono-t">{t('Su sistema', 'Seu sistema')}</span>
                  </div>
                  <span className="pd-bono-fl" aria-hidden="true" />
                  <div className="pd-bono-nodo pd-bono-nodo--oro">
                    <span className="pd-bono-ico" aria-hidden="true">
                      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="8" width="18" height="13" rx="1.5" /><path d="M3 12h18M12 8v13" /><path d="M12 8c-1.5-3-5-3.5-5-1.2S10 8 12 8Zm0 0c1.5-3 5-3.5 5-1.2S14 8 12 8Z" /></svg>
                    </span>
                    <span className="pd-bono-t">{t('Bono', 'Bônus')}</span>
                  </div>
                  <span className="pd-bono-fl" aria-hidden="true" />
                  <div className="pd-bono-nodo pd-bono-nodo--usted">
                    <span className="pd-bono-ico" aria-hidden="true">
                      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="4" /><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" /></svg>
                    </span>
                    <span className="pd-bono-t">{t('Usted', 'Você')}</span>
                  </div>
                </div>
              )}
              {!verTablaGen5 && (
                <>
                  <p className="pd-bono-paga">{t(`Lo paga ${pagaElBono}, cada semana, los viernes.`, 'Quem paga é a Gano Excel, toda semana, às sextas-feiras.')}</p>
                  <button
                    type="button"
                    className="pd-demo pd-bono-ver"
                    onClick={(e) => { e.stopPropagation(); setVerTablaGen5(true); }}
                  >
                    {t('VER LA TABLA →', 'VER A TABELA →')}
                  </button>
                </>
              )}
              {verTablaGen5 && (
              <div className="pd-paneles pd-paneles--gen5">
                <div className="panel panel--gen5">
                  {/* Cerrar vuelve a la escena del bono (Director, 6 dic 2026: «es
                      importante que al abrir la tabla tenga una opción de cerrarla»). */}
                  <button
                    type="button"
                    className="pd-gen5-cerrar"
                    aria-label={t('Cerrar la tabla', 'Fechar a tabela')}
                    title={t('Cerrar la tabla', 'Fechar a tabela')}
                    onClick={(e) => { e.stopPropagation(); setVerTablaGen5(false); }}
                  >
                    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
                  </button>
                  {/* El bono por su nombre del plan, como la pantalla del Flow. */}
                  <h3>{t('Bono GEN5 · Paquetes comprados', 'Bônus GEN5 · Pacotes comprados')}</h3>
                  {/* LA TABLA LIMPIA (9 nov 2026, Director: «más comprensible que la que
                      tenemos, que se ve saturada»). Las tres formas de iniciar lado a lado,
                      el Visionario primero como anclaje, y UN paquete en cada generación:
                      sin multiplicar ni controles. Salieron el selector de paquete y la barra
                      de cantidad. La fila del total se queda (Director, 11 oct y 9 nov 2026):
                      la cifra va pegada a su origen, las compras, para que no se lea como lo
                      que valen los paquetes. Tocar una fila la enciende; tocar el total
                      enciende la suma. */}
                  {/* EN EL TELÉFONO, UN PAQUETE A LA VEZ (Director, 9 nov 2026: «un paquete
                      en cada generación… me había tomado tiempo entenderlo, es fricción»).
                      Sale la cabecera y queda una columna, la del Visionario de entrada;
                      Empresarial e Inicial se tocan. En el computador, las tres. */}
                  <div className="pd-pkgs pd-gen5-paqs" role="group" aria-label={t('Paquete', 'Pacote')}>
                    {PAQUETES_GEN5.map((p) => (
                      <button
                        key={p.k}
                        type="button"
                        className={`pd-pkg ${gen5Paq === p.k ? 'active' : ''}`}
                        aria-pressed={gen5Paq === p.k}
                        onClick={() => setGen5Paq(p.k)}
                      >
                        {pt ? p.nombreBR : p.nombre}
                      </button>
                    ))}
                  </div>
                  <div className={`pd-gen5-filas ${gen5Sumando ? 'sumando' : ''}`}>
                    <div className="pd-gen5-fila pd-gen5-fila--cab" aria-hidden="true">
                      <span className="g">{t('Un paquete en cada generación', 'Um pacote em cada geração')}</span>
                      {PAQUETES_GEN5.map((p) => <span key={p.k} className={`v ${p.k === 'ESP3' ? 'oro' : ''}`}>{pt ? p.nombreBR : p.nombre}</span>)}
                    </div>
                    {[0, 1, 2, 3, 4].map((i) => (
                      <div
                        key={i}
                        className={`pd-gen5-fila ${gen5Activa === i ? 'on' : ''} ${gen5Activa !== null && gen5Activa !== i ? 'off' : ''}`}
                        role="button"
                        tabIndex={0}
                        aria-pressed={gen5Activa === i}
                        aria-label={`${t('Generación', 'Geração')} ${i + 1}`}
                        onClick={() => setGen5Activa(gen5Activa === i ? null : i)}
                        onKeyDown={(e) => { if (e.key === 'Enter') setGen5Activa(gen5Activa === i ? null : i); }}
                      >
                        <span className="g">
                          <span className="pd-gen5-largo">{t('Generación', 'Geração')}</span>
                          <span className="pd-gen5-corto">{t('Gen', 'Ger')}</span> {i + 1}
                        </span>
                        {PAQUETES_GEN5.map((p) => <span key={p.k} className={`st ${gen5Paq === p.k ? 'sel' : ''}`}>{montoCorto(GEN5_POR_GENERACION[p.k][i] * TRM)}</span>)}
                      </div>
                    ))}
                    <div
                      className="pd-gen5-fila pd-gen5-fila--total"
                      role="button"
                      tabIndex={0}
                      aria-label={t('Encender la suma', 'Acender a soma')}
                      onClick={encenderSumaGen5}
                      onKeyDown={(e) => { if (e.key === 'Enter') encenderSumaGen5(); }}
                    >
                      <span className="g">{t('Su bono por esas 5 compras', 'Seu bônus por essas 5 compras')}</span>
                      {PAQUETES_GEN5.map((p) => (
                        <span key={p.k} className={`st ${gen5Paq === p.k ? 'sel' : ''}`}>{montoCorto(GEN5_POR_GENERACION[p.k].reduce((a, b) => a + b, 0) * TRM)}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              )}
              {/* Gano al final, como quien paga (WHY_02), con sus credenciales como
                  estatus y no como alegato. */}
              {/* Los viernes en todos los países (Director, 6 dic 2026). Con la escena, ya lo
                  dice su línea de abajo; con la tabla, esta. */}
              {verTablaGen5 && (
                <p className="pd-nota">
                  {t('Las comisiones las paga el fabricante, Gano Excel, cada semana, los viernes.', 'As comissões são pagas pelo fabricante, a Gano Excel, toda semana, às sextas-feiras.')}
                </p>
              )}
              <p className="pd-credenciales">{CREDENCIALES[pais]}</p>
            </div>
          </div>
        </section>

        {/* ── 9 · EL SIGUIENTE PASO ──────────────────────────────────── */}
        {/* La segunda mitad del credo cierra el deck: el cuerpo ya mostró cómo el
            esfuerzo se vuelve capital (el cliente a su nombre que vuelve a pedir).
            La conversación es con el socio del ?ref, para cuando el deck se envía. */}
        <section className={`pd-slide pd-movil-arriba pd-final ${yaEscrita(9)} ${slide === 9 ? 'on' : ''}`} onClick={onClickSlide}>
          <div className="pd-wrap">
            <p className="pd-eyebrow">{t('En qué creemos', 'No que acreditamos')}</p>
            {/* La frase de identidad vigente (Director, 30 oct 2026, la misma del video
                de la presentación): «un activo», no «capital real». */}
            {/* Escrito a máquina y con «activo.» en oro, como en el video (6 dic 2026). */}
            <p className="pd-final-credo"><Escrita palabras={pt ? CIERRE_PALABRAS_BR : CIERRE_PALABRAS} /></p>
            {/* Menos texto (9 nov 2026, Director: prefirió el cierre de la prueba). Salió
                «En 16 países de América,» que abría la línea (Director, 6 nov 2026); el
                hecho sigue en /nosotros y /paquetes. Las credenciales de Gano quedan en la 8. */}
            <p className="pd-p">
              {t('Acompañamos a cada socio nuevo uno a uno, desde el día en que empieza a construir su activo.',
                'Acompanhamos cada novo sócio, um a um, desde o dia em que ele começa a construir o seu ativo.')}
            </p>
            <p className="pd-bisagra">
              {t('El siguiente paso es una conversación', 'O próximo passo é uma conversa')}
              {nombreVisible && (
                <>
                  {t(' con ', ' com ')}
                  {editandoNombre ? (
                    <input
                      className="pd-nombre-input"
                      autoFocus
                      value={nombreEscrito}
                      maxLength={24}
                      placeholder={t('Nombre', 'Nome')}
                      aria-label={t('Escriba el nombre de la persona', 'Escreva o nome da pessoa')}
                      style={{ width: `${Math.max(6, nombreEscrito.length + 1)}ch` }}
                      onClick={(e) => e.stopPropagation()}
                      onChange={(e) => setNombreEscrito(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') confirmarNombre(nombreEscrito);
                        if (e.key === 'Escape') confirmarNombre('');
                      }}
                      onBlur={() => confirmarNombre(nombreEscrito)}
                    />
                  ) : (
                    <button
                      type="button"
                      className="pd-nombre"
                      title={t('Toque para escribir el nombre de la persona', 'Toque para escrever o nome da pessoa')}
                      onClick={(e) => {
                        e.stopPropagation();
                        setNombreEscrito('');
                        setEditandoNombre(true);
                      }}
                    >
                      {nombreVisible}
                    </button>
                  )}
                </>
              )}
              {!nombreVisible && sinSocio && t(' con Queswa', ' com o Queswa')}
              .
            </p>
            {!waSocio && sinSocio && (
              <a
                className="pd-demo pd-socio"
                href={waEquipo}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => { e.stopPropagation(); reportarAvance({ whatsapp: true }); }}
              >
                {t('ESCRIBIRLE A QUESWA POR WHATSAPP →', 'ESCREVER PARA O QUESWA PELO WHATSAPP →')}
              </a>
            )}
            {waSocio && (nombreDemo ? (
              <span className="pd-demo pd-socio" aria-hidden="true">
                {t('ESCRIBIRLE A', 'ESCREVER PARA')} {nombreDemo.toUpperCase()} {t('POR WHATSAPP →', 'PELO WHATSAPP →')}
              </span>
            ) : (
              <a
                className="pd-demo pd-socio"
                href={waSocio}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => { e.stopPropagation(); reportarAvance({ whatsapp: true }); }}
              >
                {t('ESCRIBIRLE A', 'ESCREVER PARA')} {primerNombre!.toUpperCase()} {t('POR WHATSAPP →', 'PELO WHATSAPP →')}
              </a>
            ))}
            {/* La línea y «CreaTuActivo.com» salieron (Director, 7 nov 2026): la marca va
                arriba, y el cierre tiene una sola salida, el WhatsApp. */}
          </div>
          {/* La señal de la guía, en la parte inferior de la última pantalla (Director,
              9 nov 2026; hasta ese día iba dentro del contenido, bajo el WhatsApp, para
              que no la tapara el aviso de cookies). Va fuera de .pd-wrap: el margen
              automático del contenido la empuja al pie sin posición absoluta, así que
              en un teléfono bajo no se monta sobre el botón. Es un enlace: tocarla no
              avanza. En pantalla completa y en el kiosco no aparece. */}
          {slide === TOTAL_SLIDES && !isKiosk && (
            <a className="pd-a-la-guia" href="#guia-plan-servilleta" onClick={irALaGuia}>
              {t('LA PRESENTACIÓN, EN TEXTO', 'A APRESENTAÇÃO, EM TEXTO')}
              <span className="flecha" aria-hidden="true">↓</span>
            </a>
          )}
        </section>

        <div className="pd-counter">
          {PANTALLAS.indexOf(slide) + 1} / {PANTALLAS.length}
        </div>


        {/* ── Ventana de la presentación en video ────────────────────── */}
        {/* El <video> se monta con el toque del socio, así suena: el navegador
            deja arrancar con voz lo que la persona acaba de pedir (el mismo
            patrón del video de la Home). */}
        {videoPresentacion && (
          <div
            className="pd-overlay"
            role="dialog"
            aria-modal="true"
            aria-label={t('Video: la presentación', 'Vídeo: a apresentação')}
            onClick={() => setVideoPresentacion(false)}
          >
            <div className="pd-modal pd-modal--video" onClick={(e) => e.stopPropagation()}>
              <button
                type="button"
                className="pd-close"
                onClick={() => setVideoPresentacion(false)}
                aria-label={t('Cerrar el video', 'Fechar o vídeo')}
              >
                ×
              </button>
              {videoEsperaToque && (
                <button
                  type="button"
                  className="pd-video-toque"
                  onClick={() => { videoPresentacionRef.current?.play().catch(() => { /* queda el botón */ }); }}
                >
                  <span className="pd-video-toque-icono" aria-hidden="true">▶</span>
                  {t('VER EL VIDEO', 'VER O VÍDEO')}
                  <span className="pd-video-toque-sub">4 minutos</span>
                </button>
              )}
              <video
                ref={videoPresentacionRef}
                src={videoPlan}
                autoPlay={!videoEsperaToque}
                preload="metadata"
                controls={!videoEsperaToque}
                playsInline
                onPlay={() => setVideoEsperaToque(false)}
                onTimeUpdate={(e) => {
                  const v = e.currentTarget;
                  if (v.duration && v.currentTime / v.duration >= 0.8) marcarVioComoFunciona();
                  if (!v.duration) return;
                  const r = videoVisto.current;
                  r.dur = v.duration;
                  r.seg = Math.max(r.seg, Math.floor(v.currentTime));
                  // El primer reporte (seg 0) cuenta quién lo empezó; después, cada cuarto.
                  const cuartos = [0, 0.25, 0.5, 0.75, 0.95].filter((c) => v.currentTime / v.duration >= c).length;
                  if (cuartos > r.cuartos) { r.cuartos = cuartos; enviarVideoVisto(); }
                }}
                onEnded={alTerminarVideoPresentacion}
              />
            </div>
          </div>
        )}

        {/* ── La ficha de cada línea del producto ─────────────────────── */}
        {/* La imagen y, al lado, lo que hace valiosa a la línea. Las pestañas pasan
            de una línea a otra sin cerrar: quien presenta recorre las cuatro. */}
        {linea !== null && (
          <div
            className="pd-overlay"
            role="dialog"
            aria-modal="true"
            aria-label={`${t('Línea', 'Linha')} ${lineas[linea].label}`}
            onClick={() => setLinea(null)}
          >
            <div className="pd-modal pd-linea" onClick={(e) => e.stopPropagation()}>
              <button
                type="button"
                className="pd-close"
                onClick={() => setLinea(null)}
                aria-label={t('Cerrar', 'Fechar')}
              >
                ×
              </button>
              <div className="pd-linea-tabs">
                {lineas.map((c, i) => (
                  <button
                    type="button"
                    key={c.label}
                    className={i === linea ? 'on' : ''}
                    aria-pressed={i === linea}
                    onClick={() => setLinea(i)}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
              <div className="pd-linea-cuerpo" key={linea}>
                <ImagenAmpliable src={lineas[linea].img} alt={`${t('Línea', 'Linha')} ${lineas[linea].label}`} />
                <div>
                  <p className="pd-linea-n">{lineas[linea].n} {t('productos', 'produtos')}</p>
                  <p className="pd-linea-titulo">{lineas[linea].titulo}</p>
                  <p className="pd-linea-texto">{lineas[linea].texto}</p>
                  <ul className="pd-linea-rasgos">
                    {lineas[linea].rasgos.map(([k, v]) => (
                      <li key={k}><span className="k">{k}</span><span className="v">{v}</span></li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* LA GUÍA EN TEXTO — segundo piso, fuera del deck a propósito: ahí no la
          alcanzan el clic que avanza ni el swipe, y Google la lee sin interacción.
          Lleva el único h1 de la página. En pantalla completa se oculta. */}
      {pt ? <GuiaPlanServilletaBR /> : <GuiaPlanServilleta pais={pais} />}

      {/* MODO VERTICAL — la presentación en un marco de celular, para Meet. Abre
          en la pantalla donde va el socio y con su ?ref; el teclado pasa al marco
          apenas carga. */}
      {verticalMode && !isKiosk && (
        <div className="pd-vertical-overlay" ref={vOverlayRef}>
          <div className="pd-vertical-marco" style={{ width: 412, height: 732, transform: `scale(${vScale})` }}>
            <iframe
              ref={vIframeRef}
              src={`${RUTA_SERVILLETA[pais]}?kiosk=1&pantalla=${slide}${refSocio ? `&ref=${encodeURIComponent(refSocio)}` : ''}`}
              title={t('Presentación en modo vertical', 'Apresentação no modo vertical')}
              onLoad={() => vIframeRef.current?.contentWindow?.focus()}
            />
          </div>
          <button
            type="button"
            className="pd-vertical-salir"
            onClick={() => setVerticalMode(false)}
            aria-label={t('Salir del modo vertical', 'Sair do modo vertical')}
            title={t('Salir (Esc)', 'Sair (Esc)')}
          >
            ✕
          </button>
        </div>
      )}
    </>
  );
}
