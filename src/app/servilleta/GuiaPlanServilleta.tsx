/**
 * Copyright © 2026 CreaTuActivo.com
 *
 * La explicación en texto de /servilleta (8 oct 2026, Director). Reescrita el
 * 10 oct 2026 para la presentación ÚNICA (la columna de /presentacion, mudada
 * aquí): de «las cuatro pantallas» a lo que cuentan las diez, con el encuadre de
 * los tres elementos de WHY_02 (desde el 27 nov 2026: un fabricante · un asistente en
 * línea · saber qué hacer, en una sola aplicación).
 *
 * POR QUÉ EXISTE. Hasta este día Google sabía de qué trataba /servilleta solo por
 * sus metadatos: el cuerpo tenía unas 260 palabras, no decía «servilleta» ni una
 * vez y la página no tenía <h1> desde el 16 jun 2026 (commit 451f59c). Con eso se
 * sostenía en el puesto 6–7 de «plan servilleta gano excel», detrás de cinco
 * resultados que ni siquiera explican el plan. El deck sigue siendo la pieza del
 * 1-a-1; esta sección es lo que Google, y su respuesta de IA, tienen para leer.
 * Investigación completa: reports/Plan servilleta top 3 Google.md
 *
 * ⚠️ AQUÍ VIVE EL ÚNICO <h1> DE LA PÁGINA. El deck no usa IndustrialHeader y sus
 * portadas son <h2>; si alguien vuelve a poner un <h1> en una diapositiva, la
 * página queda con dos.
 *
 * ⚠️ CUMPLIMIENTO, que es la razón de cada frase:
 *  · Nunca «oficial»: la línea de distribuidores independientes va pegada al H1,
 *    porque Gano Excel Colombia usa el mismo nombre para su presentación.
 *  · Sin cifras de comisión y sin precios: los precios viven en /paquetes y las
 *    cifras en el simulador, que lleva aquí su nota («un ejemplo del cálculo, no un
 *    ingreso esperado»). En el panel del simulador NO va nota: el Director retiró
 *    esa letra pequeña el 2 ago 2026 porque competía con la cifra.
 *  · El GEN5 se cuenta en COMPRAS de paquetes, nunca en personas, y lleva la
 *    cláusula del Kit («si usted inicia con un paquete empresarial»): el Kit no
 *    tiene GEN5.
 *  · Las formas de ganar no se numeran: el plan tiene doce.
 *  · Sin pregunta de «¿es legal?»: nombrar la duda la siembra en quien no la traía.
 *
 * Se oculta en pantalla completa y en el modo kiosco (el iframe del modo vertical):
 * ahí la página es solo el deck que se presenta.
 *
 * SE ALCANZA DESDE LA ÚLTIMA PANTALLA (13 oct 2026, Director): en la portada,
 * deslizar hacia arriba mostraba este texto y la persona creía que la
 * presentación era esto. La página no baja hasta la última pantalla (`guiaAbierta`
 * en page.tsx). La sección sigue en el HTML desde el principio: es lo que lee
 * Google. El id lo usa la señal de la última pantalla.
 */

'use client';

import { abrirConversacionQueswa, leerRefSocio } from '@/lib/orbe-config';
import type { PaisServilleta } from '@/lib/servilleta-pais';

// Se cambia SOLO cuando la página cambia de verdad. Poner la fecha al día sin
// cambios reales es, para Google, una señal de contenido hecho para buscadores.
const ACTUALIZADA = { iso: '2026-11-27', texto: 'noviembre de 2026' };
/** La versión de Estados Unidos (/servilleta/estados-unidos) se publicó el 26 nov 2026. */
const ACTUALIZADA_US = { iso: '2026-11-27', texto: 'noviembre de 2026' };
/** La versión de Bolivia (/servilleta/bolivia) se publicó el 6 dic 2026. */
const ACTUALIZADA_BO = { iso: '2026-12-06', texto: 'diciembre de 2026' };

const FORMAS_DE_EMPEZAR = [
  { nombre: 'ESP-3 Visionario', detalle: '35 productos · Binario 17 % por 6 meses · Bono GEN5 activo' },
  { nombre: 'ESP-2 Empresarial', detalle: '18 productos · Binario 16 % por 4 meses · Bono GEN5 activo' },
  { nombre: 'ESP-1 Inicial', detalle: '7 productos · Binario 15 % por 2 meses · Bono GEN5 activo' },
  { nombre: 'Kit de Inicio', detalle: '4 cajas de producto · su código y su sistema abiertos desde el primer día' },
];

/** En Estados Unidos son tres: no hay Kit de Inicio. Las unidades de cada paquete,
 *  de la lista ESP 2026 de Gano Excel USA (knowledge_base/paises/USA_2026.md §3.1). */
const FORMAS_DE_EMPEZAR_US = [
  { nombre: 'ESP-3 Visionario', detalle: '40 productos · Binario 17 % por 6 meses · Bono GEN5 activo' },
  { nombre: 'ESP-2 Empresarial', detalle: '19 productos · Binario 16 % por 4 meses · Bono GEN5 activo' },
  { nombre: 'ESP-1 Inicial', detalle: '9 productos · Binario 15 % por 2 meses · Bono GEN5 activo' },
];

/** En Bolivia son cuatro, como en Colombia (Director, 12 dic 2026: «entrada kit de
 *  inicio igual que colombia, el minimo es 50pv pero para los ejemplo manejamos 4
 *  cajas de pioir café»). Precios, PV y cajas de cada paquete: la lista oficial de
 *  Gano Itouch Bolivia (mayo 2026) y su comunicado de la combinación de los ESP (7 sep
 *  2026), en queswa.app docs/gano/bolivia. El Kit son 4 cajas de PIOIR Café (3 en 1 o
 *  Negro, Bs 245 cada una): Bs 980, 60 PV. La Ley 453 pide el precio total en moneda
 *  nacional, por eso cada forma lleva el suyo. El One to One no se usa (Director). */
const FORMAS_DE_EMPEZAR_BO = [
  { nombre: 'ESP-3 Visionario', detalle: '34 productos · Bs 10.000 · Binario 17 % por 6 meses · Bono GEN5 activo' },
  { nombre: 'ESP-2 Empresarial', detalle: '18 productos · Bs 5.000 · Binario 16 % por 4 meses · Bono GEN5 activo' },
  { nombre: 'ESP-1 Inicial', detalle: '7 productos · Bs 2.000 · Binario 15 % por 2 meses · Bono GEN5 activo' },
  { nombre: 'Kit de Inicio', detalle: '4 cajas de PIOIR Café · Bs 980 · su código y su sistema abiertos desde el primer día' },
];

/** CHILE, PERÚ, ECUADOR Y PANAMÁ (13 dic 2026): lo que cambia de la guía en cada uno.
 *  Productos por paquete y catálogo: queswa.app docs/gano/<país> y los catálogos de
 *  creatuactivo.com (src/app/productos/catalogo-*.ts). Sin precios en las formas de
 *  empezar, como Colombia: el precio lo da Queswa. El Kit son 4 cajas, como Colombia
 *  y Bolivia; en Chile, de Ganocafé (su café no es PIOIR). */
type DatosGuia = {
  nombre: string;
  actualizada: { iso: string; texto: string };
  formas: typeof FORMAS_DE_EMPEZAR;
  /** Lo que se le va al sueldo, con la palabra de cada país. */
  gastos: string;
  /** Las dos cifras del dolor con su fuente (las mismas de CIFRAS_PROBLEMA_* del deck). */
  cifras: string | null;
  producto: string;
  moneda: string;
  faq: string;
};
const forma = (n: string, pct: number, meses: number, productos: number) => ({
  nombre: n,
  detalle: `${productos} productos · Binario ${pct} % por ${meses} meses · Bono GEN5 activo`,
});
const DATOS_GUIA: Partial<Record<PaisServilleta, DatosGuia>> = {
  CL: {
    nombre: 'Chile',
    actualizada: { iso: '2026-12-13', texto: 'diciembre de 2026' },
    formas: [
      forma('ESP-3 Visionario', 17, 6, 36), forma('ESP-2 Empresarial', 16, 4, 18), forma('ESP-1 Inicial', 15, 2, 6),
      { nombre: 'Kit de Inicio', detalle: '4 cajas de Ganocafé · su código y su sistema abiertos desde el primer día' },
    ],
    gastos: 'el arriendo, las cuotas, las cuentas',
    cifras: '8 de cada 10 hogares chilenos dicen que su ingreso no les deja ahorrar (Latinobarómetro 2024), y 7 de cada 10 pensiones no llegan al sueldo mínimo, aun con la ayuda del Estado (Fundación SOL, con datos de la Superintendencia de Pensiones, 2025).',
    producto: 'Café y chocolate con trufa en polvo, y una línea de cuidado personal con extracto de Ganoderma: en Chile, 8 productos premium en dos líneas.',
    moneda: 'pesos chilenos',
    faq: 'Sí, como Gano iTouch Chile, desde 2023. Hoy se pueden pedir 8 productos.',
  },
  PE: {
    nombre: 'Perú',
    actualizada: { iso: '2026-12-13', texto: 'diciembre de 2026' },
    formas: [
      forma('ESP-3 Visionario', 17, 6, 37), forma('ESP-2 Empresarial', 16, 4, 18), forma('ESP-1 Inicial', 15, 2, 7),
      { nombre: 'Kit de Inicio', detalle: '4 cajas de PIOIR Café · su código y su sistema abiertos desde el primer día' },
    ],
    gastos: 'el alquiler, las cuotas, los recibos',
    cifras: '8 de cada 10 hogares peruanos dicen que su ingreso no les deja ahorrar (Latinobarómetro 2024), y 2 de cada 3 personas que trabajan lo hacen sin aportar para su jubilación (INEI, Encuesta Permanente de Empleo, 2026).',
    producto: 'Café y chocolate con Ganoderma, bebidas sin café y una línea de cuidado personal: en Perú, 12 productos premium en tres líneas.',
    moneda: 'dólares',
    faq: 'Sí, desde 2013. Hoy se pueden pedir 12 productos, y cada alimento tiene su registro sanitario de DIGESA.',
  },
  EC: {
    nombre: 'Ecuador',
    actualizada: { iso: '2026-12-13', texto: 'diciembre de 2026' },
    formas: [
      forma('ESP-3 Visionario', 17, 6, 35), forma('ESP-2 Empresarial', 16, 4, 19), forma('ESP-1 Inicial', 15, 2, 7),
      { nombre: 'Kit de Inicio', detalle: '4 cajas de PIOIR Café · su código y su sistema abiertos desde el primer día' },
    ],
    gastos: 'el arriendo, las cuotas, las cuentas',
    cifras: '8 de cada 10 hogares ecuatorianos dicen que su ingreso no les deja ahorrar (Latinobarómetro 2024), y 6 de cada 10 personas que trabajan lo hacen sin aportar al IESS para su jubilación (INEC, Registro de Empleo en la Seguridad Social, 2026).',
    producto: 'Café, bebidas y suplementos con Ganoderma, el espresso Luvoco con su máquina y una línea de cuidado personal: en Ecuador, 17 productos premium en cuatro líneas.',
    moneda: 'dólares',
    faq: 'Sí, como Gano iTouch Ecuador, desde 2016. Hoy se pueden pedir 17 productos.',
  },
  PA: {
    nombre: 'Panamá',
    actualizada: { iso: '2026-12-13', texto: 'diciembre de 2026' },
    formas: [
      forma('ESP-3 Visionario', 17, 6, 34), forma('ESP-2 Empresarial', 16, 4, 18), forma('ESP-1 Inicial', 15, 2, 7),
      { nombre: 'Kit de Inicio', detalle: '4 cajas de PIOIR Café · su código y su sistema abiertos desde el primer día' },
    ],
    gastos: 'el alquiler, las cuotas, las cuentas',
    cifras: '3 de cada 4 hogares panameños dicen que su ingreso no les deja ahorrar (Latinobarómetro 2024), y 1 de cada 2 personas que trabajan lo hacen sin aportar para su jubilación (OIT, con la Encuesta de Mercado Laboral del INEC, 2025).',
    producto: 'Café, bebidas y suplementos con Ganoderma, y las cápsulas Luvoco: en Panamá, 14 productos premium en tres líneas.',
    moneda: 'dólares',
    faq: 'Sí, desde 2015, con sucursales en Ciudad de Panamá, Santiago de Veraguas y David. Hoy se pueden pedir 14 productos.',
  },
};

export const CSS_GUIA = `
  .guia-servilleta {
    position: relative;
    background: var(--color-bg-primary);
    border-top: 1px solid rgba(255, 255, 255, 0.1);
    color: var(--color-text-body);
    font-family: var(--font-sans);
    padding: 88px 16px 112px;
  }
  .kiosk .guia-servilleta, :fullscreen .guia-servilleta { display: none; }
  .guia-servilleta .guia-wrap { max-width: 720px; margin: 0 auto; }
  .guia-servilleta h1 {
    font-family: var(--font-serif); font-weight: 600;
    font-size: clamp(1.9rem, 5vw, 2.8rem); line-height: 1.15;
    color: #FFFFFF; margin: 0 0 18px;
  }
  .guia-servilleta .guia-firma {
    font-size: 0.95rem; line-height: 1.6; color: var(--color-text-muted);
    margin: 0 0 56px; padding-left: 14px;
    border-left: 2px solid rgba(197, 160, 89, 0.5);
  }
  .guia-servilleta h2 {
    font-family: var(--font-serif); font-weight: 600;
    font-size: clamp(1.45rem, 3.6vw, 1.9rem); line-height: 1.25;
    color: var(--color-text-primary); margin: 56px 0 16px;
  }
  .guia-servilleta h3 {
    font-family: var(--font-sans); font-weight: 600;
    font-size: 1.08rem; line-height: 1.4;
    color: var(--color-text-primary); margin: 30px 0 8px;
  }
  .guia-servilleta p { font-size: 1.05rem; line-height: 1.72; margin: 0 0 16px; }
  .guia-servilleta ul { list-style: none; padding: 0; margin: 0 0 18px; }
  .guia-servilleta li {
    position: relative; padding-left: 22px; margin: 0 0 12px;
    font-size: 1.05rem; line-height: 1.65;
  }
  .guia-servilleta li::before {
    content: ''; position: absolute; left: 2px; top: 0.72em;
    width: 7px; height: 7px; background: var(--color-brand);
  }
  .guia-servilleta strong { color: var(--color-text-primary); font-weight: 600; }
  .guia-servilleta a { color: var(--color-brand); text-underline-offset: 4px; }
  .guia-servilleta a:hover { color: var(--color-brand-hover); }
  .guia-servilleta .guia-faq { border-top: 1px solid rgba(255, 255, 255, 0.1); padding-top: 4px; }
  .guia-servilleta .guia-cta { margin-top: 28px; }
`;

export default function GuiaPlanServilleta({ pais = 'CO' }: { pais?: PaisServilleta }) {
  // ESTADOS UNIDOS (26 nov 2026): la misma guía con lo que cambia allá: las cifras
  // del dolor del latino, el catálogo, las formas de empezar y el día de pago.
  // BOLIVIA (6 dic 2026): sus cifras, sus dos líneas, sus paquetes en bolivianos.
  const enUS = pais === 'US';
  const enBO = pais === 'BO';
  // CHILE, PERÚ, ECUADOR Y PANAMÁ (13 dic 2026): DATOS_GUIA.
  const otro = DATOS_GUIA[pais];
  const actualizada = otro ? otro.actualizada : enUS ? ACTUALIZADA_US : enBO ? ACTUALIZADA_BO : ACTUALIZADA;
  const formas = otro ? otro.formas : enUS ? FORMAS_DE_EMPEZAR_US : enBO ? FORMAS_DE_EMPEZAR_BO : FORMAS_DE_EMPEZAR;
  const sinKit = enUS;
  return (
    <section id="guia-plan-servilleta" className="guia-servilleta" aria-labelledby="guia-servilleta-titulo">
      <style dangerouslySetInnerHTML={{ __html: CSS_GUIA }} />
      <div className="guia-wrap">
        <h1 id="guia-servilleta-titulo">
          {otro
            ? `Plan servilleta de Gano Excel en ${otro.nombre}: la presentación del negocio, paso a paso`
            : enUS
            ? 'Plan servilleta de Gano Excel en Estados Unidos: la presentación del negocio, paso a paso'
            : enBO
              ? 'Plan servilleta de Gano Excel en Bolivia: la presentación del negocio, paso a paso'
              : 'Plan servilleta de Gano Excel: la presentación del negocio, paso a paso'}
        </h1>
        <p className="guia-firma">
          Preparada por CreaTuActivo, un equipo de distribuidores independientes de Gano Excel. La
          presentación corporativa la publica Gano Excel en sus propios canales. Actualizada:{' '}
          <time dateTime={actualizada.iso}>{actualizada.texto}</time>.
        </p>

        <h2>Qué es el plan servilleta</h2>
        <p>
          Plan servilleta es el nombre de la forma más corta de explicar un negocio de distribución:
          en pocos minutos, sobre lo que haya a mano (muchas veces una servilleta), se dibuja quién
          fabrica, cómo llega el producto al cliente y cómo se gana. El formato lo popularizó Don
          Failla con sus presentaciones en servilleta
          {pais !== 'CO' ? '.' : ', y en Colombia Gano Excel usa ese mismo nombre para su presentación de negocio.'}
        </p>
        <p>
          Esta versión lo cuenta en las nueve pantallas de arriba, de la idea que la mueve a los
          números, y trae dos simuladores para hacer las cuentas.
        </p>

        <h2>Lo que cuenta la presentación servilleta</h2>

        <h3>1. El problema</h3>
        {/* ⚠️ La versión de Estados Unidos va sin «al que gana dos millones y al que gana
            más de veinte» (STORY_03 🔒, en pesos): su versión en dólares la decide el
            Director. Las cifras de allá: DOLOR_LATINO_USA_NOV2026.md. */}
        {/* Bolivia: las cifras y sus fuentes, en CIFRAS_PROBLEMA_BO del deck. «Sin
            pensión» no va: la Renta Dignidad es universal. */}
        {otro ? (
          <>
            <p>
              Usted trabaja el mes entero, pero al día siguiente de que le llega el pago, ese dinero
              ya tiene dueño: {otro.gastos}. Es un ciclo de trabajar, pagar cuentas y repetir.
            </p>
            {otro.cifras && <p>La presentación lo pone en cifras: {otro.cifras}</p>}
          </>
        ) : enBO ? (
          <>
            <p>
              Usted trabaja el mes entero, pero al día siguiente de que le llega el pago, ese dinero
              ya tiene dueño: el alquiler, las cuotas, las cuentas. Es un ciclo de trabajar, pagar
              cuentas y repetir.
            </p>
            <p>
              La presentación lo pone en cifras: 8 de cada 10 hogares bolivianos dicen que su ingreso
              no les deja ahorrar (Latinobarómetro 2024), y 8 de cada 10 personas que trabajan lo
              hacen sin aportar para su jubilación (OIT, con la Encuesta Continua de Empleo del INE,
              2025).
            </p>
          </>
        ) : enUS ? (
          <>
            <p>
              Usted trabaja el mes entero, pero al día siguiente de que le llega el pago, ese dinero
              ya tiene dueño: la renta, la tarjeta, las facturas. Es un ciclo de trabajar, pagar
              cuentas y repetir.
            </p>
            <p>
              La presentación lo pone en cifras: 2 de cada 3 latinos en Estados Unidos no tienen
              ahorros para cubrir tres meses de gastos (Pew Research Center, Encuesta Nacional de
              Latinos, 2025), y 3 de cada 4 latinos que aún no se jubilan no ven su ahorro para el
              retiro por buen camino (Reserva Federal, 2025).
            </p>
          </>
        ) : (
          <>
            <p>
              Usted trabaja el mes entero, pero al día siguiente de que le entra la plata, ese dinero ya
              tiene dueño: el banco, las cuotas, los recibos. Es un ciclo de trabajar, pagar cuentas y
              repetir, y le pasa exactamente igual al que gana dos millones y al que gana más de veinte.
            </p>
            <p>
              La presentación lo pone en cifras: 9 de cada 10 hogares colombianos dicen que su ingreso no
              alcanza o alcanza solo para lo mínimo (DANE, Encuesta de Calidad de Vida 2025), y 3 de
              cada 4 colombianos en edad de pensionarse no reciben una pensión (Colpensiones y Universidad
              Javeriana, 2022).
            </p>
          </>
        )}

        <h3>2. La oportunidad</h3>
        <p>
          Muchas industrias se modernizaron frente a nuestros ojos: los taxis pasaron a Uber,
          {enUS
            ? ' Blockbuster a Netflix y el centro comercial a Amazon.'
            : ' alquilar películas a Netflix y las llamadas al exterior a WhatsApp.'} Ahora le toca a la forma de
          hacer empresa.
        </p>

        <h3>3. La solución: los tres elementos</h3>
        <p>
          La solución es ser dueño de un sistema de distribución que cabe en su celular. Usted no
          construye las piezas: se apoya en tres que ya existen, y que armadas por su cuenta le
          costarían millones:
        </p>
        <ul>
          <li>
            <strong>Un fabricante:</strong> Gano Excel fabrica, empaca y despacha cada pedido hasta la
            casa del cliente.
          </li>
          <li>
            {/* El mismo nombre que la diapositiva (18 oct 2026; nombres del 27 nov 2026):
                quien vio el deck y lee aquí encuentra los tres elementos con los mismos
                nombres. El asistente enseña el modelo y explica los productos. */}
            <strong>Un asistente en línea:</strong> usted envía su enlace a quien quiera, y Queswa, la
            inteligencia artificial de CreaTuActivo, atiende y orienta a esa persona a toda hora: le
            explica los productos y cómo funciona el modelo, resuelve sus dudas y madura su decisión de
            avanzar.
          </li>
          <li>
            <strong>Saber qué hacer:</strong> cada día, Queswa le marca el siguiente paso a usted y a
            quien inicie con usted, con una ruta idéntica para todos.
          </li>
        </ul>
        <p>
          Los tres llegan armados en una sola aplicación, Queswa.app. Y cada cliente que llega a su
          empresa queda a su nombre. Cada vez que vuelve a comprar, a usted le queda un porcentaje.
          Eso es un activo: sigue produciendo aunque usted no esté presente.
        </p>

        {/* Desde el 18 oct 2026 el deck no tiene pantalla de «qué hace usted»
            (en vivo las dos acciones se muestran); aquí se siguen diciendo, porque
            quien lee desde Google no tiene al socio enfrente. */}
        <h3>4. Qué hace usted</h3>
        <p>
          Su día a día se resume en dos acciones: compartir su enlace con quien quiera y recibir a quien
          llega con interés. Entre las dos está Queswa, que conversa con cada persona y le avisa cuando
          alguien está listo. Solo se multiplica lo que es sencillo: quien inicia con usted recibe los
          mismos tres elementos y hace exactamente lo mismo.
        </p>

        <h3>5. El producto</h3>
        <p>
          {otro
            ? otro.producto
            : enUS
            ? 'Café, bebidas y suplementos con Ganoderma, y productos de cuidado personal: en Estados Unidos, 17 productos premium de bienestar en tres líneas.'
            : enBO
              ? 'Café, chocolate y cápsulas con Ganoderma: en Bolivia, 5 productos premium en dos líneas, bebidas y cápsulas.'
              : 'Café, bebidas y suplementos con Ganoderma, y una línea de cuidado personal: 22 productos premium de bienestar en cuatro líneas.'}{' '}
          El cliente los incorpora a su rutina, nota la
          diferencia y vuelve a pedir, y esa recompra es la que mueve el negocio.
        </p>

        <h3>6. Los números</h3>
        <p>
          Se gana por las compras que hacen sus clientes y distribuidores: de producto y de
          paquetes empresariales. La pantalla de los números muestra cada uno con
          su simulador, y aquí abajo va cada uno con su nombre en el plan.
        </p>

        <h2>Cómo se gana en el plan de compensación de Gano Excel</h2>
        <p>
          Todo lo que paga el plan sale del producto que se mueve por su sistema de distribución. El
          plan tiene doce formas de ganar, y al comenzar se explican dos, cada una por lo que la
          mueve.
        </p>

        <h3>Bono Binario: el consumo que se repite</h3>
        <p>
          Sale de las compras que se repiten en su red de clientes y distribuidores, y crece por
          acumulación: cada pedido se suma al volumen que ya venía. El sistema empareja los puntos de
          su canal izquierdo con los de su canal derecho y paga un porcentaje sobre lo emparejado.
          Por ejemplo, con 1.000 puntos en el canal izquierdo y 5.000 en el derecho, se emparejan
          1.000 de cada canal, y los 4.000 que sobran se guardan para el ciclo siguiente.
        </p>
        <p>
          La base es el 10 %. Con el paquete Visionario (ESP-3) el Binario arranca en el 17 % durante
          seis meses, y después el sistema aplica el más alto entre la base, su rango y las
          promociones de Gano Excel. El porcentaje corre sobre el GCV, la suma del volumen comisional
          (CV) que Gano Excel le asigna a cada producto, que es distinto del precio de venta.
        </p>

        <h3>Bono GEN5: la compra de paquetes empresariales</h3>
        <p>
          Si usted inicia con un paquete empresarial, cada vez que se compra uno en su sistema de
          distribución Gano Excel le paga una comisión directa, hasta la quinta generación. El monto
          lo fija el menor entre el tope de su propio paquete y lo que genera el paquete que se
          compró.
        </p>
        {/* Los viernes en todos los países (Director, 6 dic 2026). */}
        <p>Gano Excel liquida cada viernes, por ciclos semanales.</p>

        <h2>Las formas de empezar</h2>
        <p>
          {sinKit
            ? 'Son tres, y en las tres lo que se paga se convierte en producto:'
            : 'Son cuatro, y en las cuatro lo que se paga se convierte en producto:'}
        </p>
        <ul>
          {formas.map((f) => (
            <li key={f.nombre}>
              <strong>{f.nombre}:</strong> {f.detalle}
            </li>
          ))}
        </ul>
        {otro ? (
          <p>Los precios en {otro.moneda} se los da Queswa, a cualquier hora.</p>
        ) : enBO ? (
          <p>El precio de cada producto, en bolivianos, se lo da el distribuidor que le compartió esta presentación.</p>
        ) : enUS ? (
          <p>Los precios en dólares se los da Queswa, a cualquier hora.</p>
        ) : (
          <p>
            Los precios en pesos colombianos están en <a href="/paquetes">la página de paquetes</a>;
            para otro país, Queswa se los da en su moneda.
          </p>
        )}

        <h2>Cómo leer los simuladores</h2>
        <p>
          Los dos simuladores de la pantalla de los números aplican las tablas del plan. El primero
          proyecta el Bono Binario nivel por nivel, en la estrategia de los 12 niveles, con el
          porcentaje de la forma de empezar que usted elija. El segundo calcula el Bono GEN5 por los
          paquetes empresariales que se compran en su sistema.{enUS ? ' En Estados Unidos, el primero supone 6 cajas de producto al mes por distribuidor (102 PV).' : ''}{enBO ? ' En Bolivia, los montos se muestran en bolivianos.' : ''}{otro ? ` En ${otro.nombre}, los montos se muestran en ${otro.moneda}.` : ''} Las cifras son un ejemplo del cálculo
          del plan, no un ingreso esperado ni garantizado: lo que cada quien gana depende de las
          compras que de verdad ocurren en su sistema de distribución.
        </p>

        <h2>Si usted ya es distribuidor: cómo presentar el plan servilleta</h2>
        <p>
          Esta presentación está hecha para una conversación uno a uno. Avanza con un clic, con las
          flechas del teclado o deslizando el dedo, y la tecla F la pone en pantalla completa. El Bono GEN5 se muestra primero como escena; «Ver la tabla» abre la tabla y la X de su esquina (o la tecla Esc) la cierra. En la tabla, tocar una generación la resalta y tocar el total enciende la suma; desde el teclado, las teclas 1 a 5 resaltan la generación y la 0 enciende la suma.
          Algunas pantallas avanzan por partes, una idea por clic; el resto lo pone quien presenta.
          Si la comparte con su enlace, la última pantalla muestra su nombre y su WhatsApp.
        </p>

        <div className="guia-faq">
          <h2>Preguntas frecuentes</h2>

          <h3>¿Es la presentación oficial de Gano Excel?</h3>
          <p>
            No. Es la versión de CreaTuActivo, un equipo de distribuidores independientes. La
            presentación corporativa la publica Gano Excel en sus propios canales.
          </p>

          <h3>¿Qué tipo de empresa es Gano Excel?</h3>
          <p>
            Es la empresa que fabrica, empaca y despacha los productos, y la que liquida las
            comisiones. Tiene 30 años y presencia en más de 60 países.
          </p>

          <h3>¿En qué países está Gano Excel?</h3>
          <p>En más de 60. El catálogo y los precios cambian de un país a otro.</p>
          {otro && (
            <>
              <h3>¿Gano Excel está en {otro.nombre}?</h3>
              <p>{otro.faq}</p>
            </>
          )}
          {enBO && (
            <>
              <h3>¿Gano Excel está en Bolivia?</h3>
              <p>
                Sí, como Gano Itouch Bolivia, con oficinas en Santa Cruz y La Paz. Hoy se pueden
                pedir 5 productos, con su registro sanitario de SENASAG.
              </p>
            </>
          )}
          {enUS && (
            <>
              <h3>¿Gano Excel está en Estados Unidos?</h3>
              <p>
                Sí, desde 2003, con sede corporativa en el sur de California. El catálogo de allá
                tiene 17 productos, y la inscripción es para residentes en Estados Unidos.
              </p>
            </>
          )}

          <h3>¿Puedo preguntar algo que no esté aquí?</h3>
          <p>Sí. Queswa responde a cualquier hora.</p>
          {/* abrirConversacionQueswa decide por el dispositivo (13 oct 2026, en
              orbe-config.ts): en el CELULAR abre WhatsApp, el canal principal; en
              el COMPUTADOR abre el chat web aquí mismo, y solo cae a wa.me si
              nadie lo atiende. Hasta ese día abría WhatsApp siempre. */}
          <button
            type="button"
            className="cta-base cta-primary guia-cta"
            onClick={() => abrirConversacionQueswa(leerRefSocio(), 'general')}
          >
            Preguntarle a Queswa →
          </button>
        </div>
      </div>
    </section>
  );
}
