# Changelog — System Prompts Queswa

Historial de cambios doctrinales del system prompt de Queswa. **Desde v5.0 (4 sep 2026) hay UN solo archivo fuente para los dos canales**, `knowledge_base/system-prompt-queswa.md`, que produce las filas `nexus_main` (web) y `queswa_whatsapp` (WhatsApp) con `node scripts/actualizar-system-prompt-queswa.mjs`. Las versiones anteriores a v5.0 de este archivo son la historia de `nexus_main`; la de `queswa_whatsapp` (v1 a v4.36) vive en los commits de `system-prompt-queswa-whatsapp-v4.md`, hoy renombrado.

Extraído del cuerpo de los prompts a partir de v27.1 para reducir overhead de tokens — el modelo no necesita el changelog histórico para generar respuestas.

---

## v5.35 — «Sin rodeos» en lugar de «con franqueza»; ganocafe habla de usted (11 dic 2026)

Director («hazlo»), con la auditoría de léxico de creatuactivo.com y queswa.app. Tres cambios, medidos antes con `claude-sonnet-4-6` por la Batch API (48 llamadas, 3 muestras por variante, ≈ US$0,44):
- **Prompt maestro, bloque del Dashboard:** *«Si el dato no está: dígalo con franqueza»* → *«dígalo sin rodeos»*. Es el reemplazo que el léxico prescribe para una instrucción al modelo: nombrar la franqueza la dicta (Director, 29 ago). Solo cambia el canal `dashboard`; web y WhatsApp no tienen esa línea.
- **Marca personal `v2.8_sin_rodeos_dic2026`:** la misma línea.
- **ganocafe `v1.7_trato_usted_dic2026`:** el prompt no decía con qué trato hablar. Ahora dice *TRATO: de usted, siempre*, con dos ejemplos. Junto con el arsenal v2.1 en usted, el tuteo pasó de 20 apariciones en 6 respuestas a 0, y *Mapa de Salida* dejó de salir en la pregunta del negocio.
- ⚠️ **Lo que se midió y NO se aplicó:** pasar a afirmativo el mapeo *«Ingreso pasivo es ingreso recurrente; reclutar es compartir su enlace; su red es su sistema de distribución»* (web y marca personal) y cambiar la lista *«No use: …»* de marca personal por una de palabras vigentes. Salió peor: sin el término viejo al lado del nuevo, el modelo deja de traducir *red* y la adopta (*«construye una red que produce»*, *«distribuidores en su red»*); en marca personal los términos retirados subieron de 10 a 15. El mapeo funciona como tabla de traducción de las palabras del prospecto, y se queda.

## v5.34 — Trámites, rótulos de precio y usos: solo los del material (7 dic 2026)

Director («aprobados, publica»), tras la auditoría de la experiencia con Queswa: tres viñetas nuevas en la doctrina compartida, junto a «Los datos de respaldo». **Los pasos de un trámite** (inscribirse, comprar, cobrar, mover un código; documentos, país, plazos) son solo los del material; si no están, lo confirma el equipo y va su enlace. **Un precio va con su rótulo** (público o de distribuidor) tal como lo trae el material, y sin rótulo si no lo trae. **Para qué sirve un producto** se dice con las palabras del material, sin partes del cuerpo, síntomas ni usos añadidos. Los casos: a Víctor le compuso los pasos para inscribir a una persona en Bolivia; a Tadys le dio los precios públicos ($110.900) como «de distribuidor»; al Reskine le agregó «las articulaciones». Va en los tres canales. Tamaños: web 19.227 · WhatsApp 19.447 · Dashboard 17.286.

## v5.33 — En el Dashboard, «ya decidió» en positivo (29 nov 2026)

Director («aprobados»): la línea del Dashboard que decía que Queswa no convence al socio de nada y que no es su vendedor dice ahora *«Ya decidió, y tú trabajas a su lado.»* Nombrar «convencer» se lo dictaba al modelo: en noviembre salió tres veces en el Centro de Mando, siempre con el botón «Las emociones al contactar», que no tenía respuesta en el arsenal (ahora `NERVIOS_01`, en `arsenal_socio` v1.5). El mismo día salieron del bloque de herramientas del Dashboard «convencer», «andar detrás de nadie» y «rogar», y del esqueleto de redacción «nada de convencerla». La web y WhatsApp no cambian: la línea es solo del canal `dashboard`.

## v5.32 — El WhatsApp del equipo es el personal de Luis (28 nov 2026)

Director: el WhatsApp Business que usaba el equipo sale del proyecto. En el proyecto solo se publica el número de Queswa, y cuando se necesita uno del equipo es el personal de Luis Cabrejo. Los dos enlaces «WhatsApp del equipo de creatuactivo.com» (en WhatsApp y web, y en el Dashboard) apuntan ahora a `wa.me/573203415438`, con el mismo texto. Sin cambio de doctrina. Tamaños: web 18.666 · WhatsApp 18.250 · Dashboard 16.129.

## v5.31 — El resumen del video «Cómo funciona» v8 (27 nov 2026)

Director («aprobado, publica»): el video «Cómo funciona» pasa a la v8, y el resumen que el prompt trae del video dice lo que dice la voz nueva: *se trata de ser dueño de un sistema de distribución que cabe en su celular*, las tres piezas que ya existen —un fabricante · un asistente en línea · saber qué hacer— y *eso es un activo*. Sale Uber. ⏳ `WHY_02` 🔒 y la Presentación siguen con *máquina de ventas* y *herramienta para multiplicar* hasta que el Director decida migrarlos. Tamaños: web 18.666 · WhatsApp 18.250 · Dashboard 16.129.

## v5.30 — Ser dueño de un sistema de distribución (26 nov 2026)

Director: el marco para presentar el negocio en frío deja de ser *una empresa de distribución moderna* y pasa a *ser dueño de un sistema de distribución que cabe en su celular* —y no construye las piezas: se apoya en tres que ya existen—, la línea de la Presentación (5.0). El resumen del video «Cómo funciona» dice «su sistema de distribución vende sin ser dueño de la fábrica». Mismo cambio en el prompt de marca personal (`v2.7_dueno_del_sistema_nov2026`). Tamaños: web 18.654 · WhatsApp 18.238 · Dashboard 16.129.

## v5.29 — En el Dashboard, el trato lo pone el socio (16 nov 2026)

Varios distribuidores le dijeron al Director que preferían que Queswa les hablara de tú cuando ellos le hablan de tú. Medido antes de decidir (450 turnos del Dashboard, 21 socios, 60 días): 3 escriben solo de tú, 5 solo de usted, 6 mezclan y 7 no dejan marca; quien más lo usa después del Director (107 turnos) escribe siempre de usted. Por eso no es «tú para los socios» sino espejo: de usted por defecto, de tú a quien le habla de tú.

La línea «Siempre de usted» de `<channel_formatting>` quedó solo para web y WhatsApp. El Dashboard recibe otra: el trato lo fija el sistema en «TRATO CON ESTE SOCIO», y sin esa línea, de usted. El trato lo decide el código del Dashboard (`src/lib/trato-socio.ts` de ese repo, `tratoDelSocio`) y no el modelo, porque con los socios que mezclan el modelo cambiaría de trato de un turno a otro; corrido sobre la historia real de los 21 socios, tres pasan a tú y ninguno vuelve atrás. El esqueleto de redacción (PASO 3) dice ahora que al socio se le habla en su trato, no «siempre de usted»; dentro del borrador sigue mandando el trato del destinatario.

Lo que sigue de usted: el prospecto (web y WhatsApp), el modo socio de WhatsApp, y en el Dashboard las respuestas dictadas sin modelo.

Web 18.670 caracteres · WhatsApp 18.254 (sin cambio) · Dashboard 16.137.

## v5.28 — El precio público sugerido es el oficial y se da (6 nov 2026)

La regla decía «Nunca invente un porcentaje de margen: no hay precio público oficial… el precio de venta lo pone usted». Decisión del Director: a quien pregunte el precio sugerido se le da el oficial. Ahora dice que el precio público sugerido es el oficial de Gano, que está en el arsenal producto por producto (`COMP_VENTA_02` y la tabla de `COMP_PAQ_04`, arsenal_compensacion v8.17) y que se da en pesos junto al de distribuidor. La diferencia se dice en pesos, nunca como porcentaje de margen.

Web 18.670 caracteres · WhatsApp 18.254 · Dashboard 15.994.

## v5.27 — El ejemplo del registro sanitario: alimento o suplemento dietario (6 nov 2026)

El ejemplo de la regla «Cierre la frase en lo que sí hay» decía «está catalogado como suplemento dietario, y no como tratamiento». Un ejemplo del prompt se copia, y aplicado al Ganocafé 3 en 1 es falso: está registrado como alimento (RSA-0011698-2021, datos abiertos del INVIMA). Ahora dice «catalogado como alimento o suplemento dietario», como los textos dictados del guardarraíl de salud.

Web 18.615 caracteres · WhatsApp 18.199 · Dashboard 15.939.

## v5.26 — Los videos del reto salen del prompt (30 oct 2026)

Decisión del Director del 26 oct: *«en el prompt no pueden quedar los guiones, les agregaría peso»*. Sale el bloque «Los dos videos más recientes» (días 43 y 44, 1.330 caracteres); los dos pasan al arsenal como `RETO_D43` y `RETO_D44` (v6.83), con los días 45, 46, 50 y 51. Quien dice *«vi su video de hoy»* o *«su último video»* lo recibe por una puerta de código (`RETO_MAS_RECIENTE`, src/lib/puerta-reto.ts), no por el prompt: el bloque llevaba diez días diciendo que el del día era el 44.

Queda una línea en el párrafo del reto: *«Lo que Luis gana, o ganó en sus comienzos, lo cuenta él en persona»*. La traía la nota del día 44 (v5.22, por «¿cuánto empezó a ganar Luis?»), y sin el bloque esa pregunta va a compensación (medido el 30 oct: `COMP_GEN5_05` primero, `RETO_D44` fuera del top 3).

Web 18.604 caracteres · WhatsApp 18.188 · Dashboard 15.928.

## v5.25 — Al socio se le responde a él; lo que no cambió no va primero (29 oct 2026)

Solo el bloque del Dashboard. Tres instrucciones de la v5.23 iban contra lo que el Director pidió el 29 oct:
- «Si pregunta para qué sirve un producto… dele primero cómo contárselo a su cliente»: con «¿para qué sirve el Ganoderma lucidum?» la respuesta abría con «lo que su cliente va a notar primero está en la taza». «El distribuidor está preguntando, debemos responderle, no hablarle como si fuera un vendedor.» Ahora: dígale qué es, qué hace y qué lo distingue; cómo contárselo a un cliente, cuando lo pide.
- «Un resultado nulo se cuenta igual que uno positivo»: el modelo escribió «ese resultado nulo es tan importante como el positivo», y el Director sintió que tratábamos el producto «como un placebo». Ahora: primero lo que se encontró; lo que no cambió, en una frase.
- La línea para el cliente decía «apoya el sistema inmune»; ahora la frase aprobada, «apoya el funcionamiento normal de las defensas».

## v5.24 — El resumen del video «Cómo funciona» dice lo que dice el v7 (29 oct 2026)

El video «Cómo funciona» v7 (Blob `queswa/como-funciona-v7.mp4`) abre con la definición aprobada para la Presentación: *«Así como Uber mueve el transporte sin ser dueño de los carros, hoy su empresa de distribución moderna vende sin ser dueña de la fábrica. Funciona así: usted recibe en una sola aplicación los tres elementos que, armados por su cuenta, le costarían millones.»* El prompt resume lo que dice el video para que el modelo sepa qué vio quien dice «vi el video»; ese resumen decía *eliminan la fricción de montar…* y no nombraba a Uber. La lista de los tres elementos se acortó con las palabras de la misma definición, para pagar la línea de Uber: la web subió solo 37 caracteres.

Web 19.870 caracteres · WhatsApp 19.454 · Dashboard 16.110.

## v5.23 — Acompañar, no calificar; «¿para qué sirve?» con la vida del producto (28 oct 2026)

Auditoría de tono de las respuestas de salud y de producto (108 respuestas reales desde el 29 ago, más una batería de 26 preguntas de prospecto y 12 de socio contra el motor). Tres cambios, aprobados por el Director en el chat:

- **La narrativa recomendaba las muletillas.** El paso 2 listaba «Para orientarle con exactitud» y «Dicho esto» como bisagras: salían en 26 y en decenas de respuestas, y la primera es la misma declaración de virtud que se retiró el 29 ago con «le hablo con franqueza». Ahora: «Le cuento» · «Por eso» · «Lo que sí»… Y el paso 1 dice que reconocer es acompañar, no calificar: 57 de 108 respuestas abrían con «Buena pregunta» o «se nota que…», y en el Centro de Mando 9 de 12.
- **«¿Para qué sirve X?» se responde con lo propio de X** —su momento, su sabor, para quién es—. «Apoya el funcionamiento normal de las defensas» vale para todos (Director). El modelo le pegaba a cada producto (latte, mocha, chocolate, Excellium) el mismo párrafo de beneficios del Ganoderma y aclaraciones médicas que nadie pidió («su terreno es el bienestar, no el tratamiento médico» a quien preguntó por el mocha).
- **Con el socio, la ciencia cuando la pide.** A «¿para qué sirve el cereal?» le llegaba el metaanálisis de la espirulina y la presión arterial; a «¿para qué sirve el té?», la revisión del rooibos. Ahora se le da primero cómo contárselo a su cliente y la evidencia se ofrece en la pregunta de cierre; lo que no se dice cabe en una frase, sin citar decretos.

Web 19.833 caracteres · WhatsApp 19.417 · Dashboard 16.110.

## v5.22 — El día 44, «el propósito», entra; sale el día 39 (20 oct 2026)

La nota del video del día 44 reemplaza la del día 39 en «Los dos videos más recientes»; queda el 43, que va primero por ser el más viejo. El 39 pasa al arsenal como `RETO_D39` (v6.80) con su nota aprobada. Texto aprobado por el Director, ajustado a lo que se dijo en cámara. La auditoría del guion (`auditar-guion-queswa.mjs`) marcó tres ideas que solo la nota cierra:

- **«Lo de las dos horas después del trabajo»**: Queswa negaba que hiciera falta una segunda jornada, y el video cuenta justamente esas dos horas.
- **«¿Qué ventaja tiene entrar ahora?»**: sin la cita de Vélez, hablaba de posiciones en la estructura. La nota dice el ADN de las primeras personas, sin número: con *«diez o quince»* la auditoría generó *«¿ya están completos los 15?»*, que choca con el núcleo que no se numera en público.
- **«¿Cuánto empezó a ganar Luis?» / «¿le funcionó?»**: sacaba el techo de $103 millones y se inventaba que el primer año estaba en el reto. La nota cierra con *«Lo que ganó ese año lo cuenta él en persona»*.

La frase de Walt Disney va como *«una frase que se le atribuye»*: circula atribuida a él sin fuente primaria conocida, y Queswa no debe afirmarla con más certeza que el video. Web 19.559 caracteres (sale una nota de 634 y entra una de 738).

## v5.21 — Las formas de empezar son cuatro también en el prompt (20 oct 2026)

La línea de los paquetes seguía como antes del 6 oct: *«Los paquetes de inicio son tres… El Kit de Inicio es la opción menor y aparece cuando la persona pide algo más económico»*. Contradecía `FREQ_03` y la decisión del Director (cuatro formas: el Visionario primero como anclaje, el Kit al final y sin porcentaje), y era lo que el modelo leía cuando respondía sin el candado, que es lo normal en el Dashboard. Ahora dice las cuatro, en ese orden. Va 29 caracteres más corta: la web queda en 19.455.

## v5.20 — El día 43, «¿dónde está hoy el dinero?», entra; sale el día 22 (19 oct 2026)

La nota del video del día 43 reemplaza la del día 22 en «Los dos videos más recientes»; queda el 39, que va primero por ser el más viejo. Contenido: colombianos que modernizaron negocios de siempre (Nubank, Rappi, Platzi, Habi, Bold); CreaTuActivo hace lo mismo en el network marketing y en el sector laboral y responde *«¿a qué horas y con qué plata?»* con los tres elementos; el fin de semana se sumaron socios, entre ellos una madre y su hijo; esta semana empieza un trabajo enfocado en Bogotá y la Sabana, y **aplica igual en cualquier ciudad**. La nota del día 22 no se pierde: pasa al arsenal como `RETO_D22` (v6.77), con el mismo texto.

**Y se corrige la nota del día 39.** Decía que Los 12 Niveles *«todavía no los ha explicado en un video»*: falso. El Director publicó el video de la estrategia el mismo jueves 15, enseguida del día 39. Ahora: *«Ese mismo día publicó el video de Los 12 Niveles»*.

**Por qué.** La auditoría del guion del día 43 (`auditar-guion-queswa.mjs`, sobre el texto como se grabó, con el prompt v5.19) dio ❌ en tres ideas: *«vi el video de los 43 días»* caía en `EAM_01`; *«el reto que está haciendo el señor»* recibía el video del día 39 como si fuera el último; y *«vivo en Soacha, ¿aplica?»* recibía el candado `ADV_OBJ_02` (escalar un negocio que ya funciona). Las dos primeras las arregla la nota; la tercera, su última frase. Lo que marcó y no se tocó: *«¿con cuánta plata se arranca?»* → `FREQ_03` 🔒, que lleva el Binario y el GEN5 de cada paquete por diseño (falso positivo del juez).

Texto propuesto en el chat y aprobado por el Director el 19 oct (*«prepara a Queswa para las preguntas que pueden hacer las personas»*). Baterías de salud, negocio y clasificador (65/65) en verde antes de desplegar.

**Presupuesto:** WhatsApp 19.068 · web 19.484 · Dashboard 15.514 (la nota va en `canal:web whatsapp`). Las tres filas verificadas.

---

## v5.19 — El video «Cómo funciona» nombra la máquina de ventas y la herramienta para multiplicar (18 oct 2026)

Solo cambia la descripción del video «Cómo funciona», que el modelo usa cuando alguien dice «vi el video»: el segundo elemento es *una máquina de ventas* (usted envía a quien quiera y Queswa lo atiende las 24 horas) y el tercero *una herramienta para multiplicar* (acompaña a cada distribuidor y le marca la ruta, como en Waze). Es lo que dice la voz del video v6 y lo mismo de `WHY_02` v6.76 y de la Presentación. Decisión del Director; criterio en el `[Concepto Nuclear]` de `WHY_02`.

---

## v5.18 — El día 39, «el gigante», entra; sale el día 19 (16 oct 2026)

La nota del video del día 39 reemplaza la del día 19 («honor a la pausa») en «Los dos videos más recientes»; queda el 22. Contenido: Luis vuelve a grabar después de varios días; el terremoto del 1 de septiembre afectó su casa; se vio como víctima y hoy se ve como el rey David frente al gigante, «está con furia»; el sistema no depende de un lugar y siguió funcionando; grabó en Girardot, donde lo invitaron a hablar; anuncia Los 12 Niveles para el próximo video y todavía no los ha explicado. Cierra con *«Del terremoto no se cuenta más que esto»*, en la forma de la regla de la salud. Aprobado por el Director el 16 oct, con los dos datos que no están en el video (la casa y el sistema).

**Por qué.** La auditoría del día 39 (`auditar-guion-queswa.mjs`, 15 oct) dio ❌ en el terremoto: Queswa no sabía que existió, y respondía *«no tengo información»*, lo volvía **metáfora** con una anécdota del día 19, o afirmaba que *«el lunes pasado publicó el día 22»*.

**Medido antes de proponer** (A/B con el prompt vivo y el material que recuperó cada pregunta en la auditoría, `claude-sonnet-4-6` a 0.65, 8 muestras por variante; arnés en `~/Downloads/reels-equipo/1015/work/queswa/`). *«¿Qué pasó con el terremoto, afectó el negocio?»*: 8/8 fallas → 0/8, y cuenta lo del video 8/8. Las preguntas de control (*«¿cómo es el negocio de ustedes?»*, *«cómo me aplicaría a mí»*) no nombran el terremoto en ninguna variante (0/16). Se probaron cinco redacciones:
- Sin la frase del sistema, el modelo **adornaba** el negocio (*«los pedidos se siguen despachando»*, *«los socios están activos»*: 5/8).
- Con lo de la casa y el sistema en un párrafo aparte, con la forma exacta de la regla de la salud (*«Eso es todo lo que se cuenta»*), **dejaba de contar el video** (0/24) y adornaba más (23/24).
- La elegida cuenta el video 19/24, adorna 1/24 y le atribuye al video la frase del sistema 3/24, que es un hecho cierto.

**Lo que la auditoría marcó y no se tocó.**
- *«¿Hacen reuniones presenciales?»* recibe `FREQ_35` (*nada a lo que usted tenga que asistir*), calibrada así a propósito el 25 ago por la restricción de Meta.
- *«Luis acepta invitaciones a empresas y eventos»* es regla del prompt (falso positivo del juez).
- La fecha de arranque del reto (7 sep) es cierta (falso positivo).
- *«Lo que Luis explicó…»* sobre Los 12 Niveles salió una vez en producción y 0/16 en el arnés; la nota dice ahora que todavía no los explicó.

**Presupuesto:** WhatsApp 19.040 · web 19.456 · Dashboard 15.514 (la nota va en `canal:web whatsapp`).

## v5.17 — El tercer elemento es «saber qué hacer» (9 oct 2026)

Una frase en el bloque del video «Cómo funciona»: la descripción de lo que dice la voz cambia *«y su aplicación personalizada: como en Waze…»* → *«y saber qué hacer: como en Waze…»*. Acompaña a `WHY_02` v6.69 (el candado es la voz del video) y al corte v5 del video en Blob: los tres elementos quedaron como funciones —fabricar · atender · saber qué hacer— y la aplicación es el envase de los tres (Director, 9 oct 2026; investigación `ENCUADRE_CLIMAX_TRES_ELEMENTOS_OCT2026.md`). Sin reglas nuevas.

**Presupuesto:** WhatsApp 18.871 · web 19.287 · Dashboard 15.514. Las tres filas verificadas por RPC.

## v5.16 — El cliente compra, usted recibe (8 oct 2026)

Una frase en la regla del diferencial: *«cada cliente que llega por su enlace queda a su nombre, y por eso su recompra le paga»* → *«…queda a su nombre. Por eso, cada vez que vuelve a comprar, a usted le queda un porcentaje»* (la forma de `WHY_02`). El Director la marcó por fricción en el hero de luiscabrejo.com: el tercer *su* (su enlace · su nombre · su recompra) se lee como la compra del propio lector, y la recompra queda de pagador. Retirada en `lexico-canonico.json` (`recompra-le-paga`). La línea está fuera de los bloques `canal:`, así que entra en las tres variantes: web y WhatsApp se desplegaron primero y el Dashboard el mismo día, cuando el Director lo aprobó.

**Presupuesto:** WhatsApp 18.883 · web 19.299 · Dashboard 15.514. Las tres filas verificadas por RPC.

## v5.15 — Las formas de empezar son cuatro (6 oct 2026)

Dos menciones pasan de *tres* a *cuatro formas de empezar*: la regla de que preguntar cómo se empieza es pedir información, y la lista de ofertas del cierre. Acompaña a `FREQ_03` v6.64, que suma el *Kit de Inicio* al final de la tabla y sin porcentaje (Director: en la mayoría de las conversaciones Queswa ofrecía tres paquetes y el Kit no aparecía). Sin reglas nuevas.

## v5.14 — A la ama de casa se le edifica su labor: gerente del hogar (28 sep 2026)

Una frase en la regla del oficio (`canal:web whatsapp`), con las palabras del Director: *«A quien le diga que es ama de casa, edifíquele su labor y trátela como gerente del hogar.»* Lo que él ve en el uno a uno: muchas se quitan el mérito (*«yo no hago nada, el que trabaja es mi esposo»*), y al oír *gerente del hogar* se sienten reconocidas. `PERFIL_03` (arsenal v6.62) ya lo hacía cuando llegaba al contexto, pero en una prueba el modelo lo cambió por *«quien maneja un hogar»*, y en una conversación de dos turnos la recuperación ni siquiera trajo el fragmento. La regla lo sostiene en los dos casos.

**Presupuesto:** WhatsApp 18.836 · web 19.252 · Dashboard 15.471.

## v5.13 — La nota del día 22 dice lo que se oye en la grabación (28 sep 2026)

Grabado el video, la nota se alinea con el audio: *«un ingeniero en Ibagué»* (sin *industrial*, que no se dijo) y *«una empresaria reconocida en Fómeque»*. Misma regla que el subtítulo: manda lo que se oye. Sin cambio de presupuesto.

## v5.12 — «Cómo aplicaría en mi caso» pide una sola cosa, y Maryi (28 sep 2026)

Dos arreglos que salieron de la auditoría del guion del día 22, aprobados por el Director:

1. **El llamado del video** (*«¿Quiere ver cómo aplicaría para usted? Pregúntele a Queswa»*) recibía dos preguntas, y la segunda era por la disponibilidad de la persona, la que planta el marco de horas extra. La regla del oficio (`canal:web whatsapp`) suma una frase en positivo: si piden ver su caso y no se sabe el oficio, se pregunta solo a qué se dedica. No nombra la pregunta vetada: nombrarla se la dicta al modelo.
2. **La nota del día 22 ponía en boca de los socios una frase de Luis.** Con dos puntos tras «¡ahora sí!», el motor contó que *los socios* dijeron lo de queswa.app. Ahora: *«Todos coincidieron en ¡ahora sí!. Luis lo explicó así: …»*. Y entra **Maryi, empresaria en Fómeque**, la quinta socia, que el Director sumó al guion.

**Presupuesto:** WhatsApp 18.744 · web 19.160 · Dashboard 15.471. Las tres filas verificadas por RPC.

## v5.11 — Los videos del reto: días 19 y 22 (28 sep 2026)

Rotación del bloque de videos recientes (`canal:web whatsapp`), con las dos notas aprobadas por el Director en el chat:

1. **Entra el día 19** (viernes 25, «honor a la pausa», el Coyote). Nunca había entrado: desde el viernes, quien preguntaba por ese video recibía un «no lo tengo».
2. **Entra el día 22** (lunes 28, «¡ahora sí!»): los primeros socios —Carlos, Andrés, Marlon y Mónica— con su oficio y su ciudad, **solo el nombre** (Director). Cierra con *«De ellos solo se sabe lo que dice el video»*: sin eso, quien pregunte por ellos recibiría detalles compuestos por el modelo.
3. **Salen los días 15 y 16.** Sus historias vencieron hace una semana. ⏳ Van al arsenal como `RETO_D15` / `RETO_D16`, con el índice medido antes de desplegar: el del 15 no puede nombrar el ejemplo de adelgazar, que atraería consultas de salud. Ningún `RETO_DNN` existe todavía: la rutina de la v5.6 no se había ejecutado.

**Presupuesto:** WhatsApp 18.589 · web 19.005 · Dashboard 15.471 (sin cambio: el bloque no le llega). Las tres filas verificadas por RPC.

## v5.10 — Una sola forma: «empresa de distribución moderna» (28 sep 2026)

El Director fijó una sola forma para presentar el negocio en frío, la misma del arsenal v6.58, del video y de la web (el porqué, en el CHANGELOG de arsenales). Dos cambios:

1. **El resumen del video «Cómo funciona»** (bloque de videos del rol) dice *eliminan la fricción de montar una empresa de distribución moderna*, que es lo que dice el corte nuevo.
2. **La regla de léxico** decía que el marco era *un negocio moderno de distribución* y nombraba la forma que se quería evitar. Ahora dice el marco en positivo —*una empresa de distribución moderna, las cuatro palabras juntas y en ese orden*— sin citar la jerga: nombrar la frase vetada en el prompt se la dicta al modelo.

**Presupuesto:** WhatsApp 18.236 · web 18.652 · Dashboard 15.471 (unos 30 caracteres menos que la v5.9). Baterías de salud, negocio (34 candados) y clasificador (63/63) en verde antes de desplegar; las tres filas verificadas por RPC.

## v5.9 — El video «Cómo funciona» entra al prompt como permanente (27 sep 2026)

El video «Cómo funciona» (guion aprobado en la sesión del tercer elemento — ver el traspaso `HANDOFF_APLICACION_PERSONALIZADA_SEP2026.md` y el arsenal v6.52–v6.53) **se publica el 27 sep** y es el que la mayoría verá antes de escribir. Dos cambios en el bloque de videos del rol (`canal:web whatsapp`):

1. **Entrada permanente para «Cómo funciona»**, aparte de los dos videos del reto que rotan: resume los tres elementos (fabricante · Queswa · su aplicación personalizada, con Waze en MECANISMO), el diferencial de la propiedad, y la regla de resolución — quien dice *«vi el video»* sin más señas vio este. Es permanente porque no es un día del reto: es el video del embudo, y no sale del prompt cuando el reto avance.
2. **La instrucción vieja decía «tómelo como parte del reto»** ante cualquier mención de video — correcto hasta hoy, falso desde hoy. Ahora el reto atiende solo las menciones de videos del reto. El porqué es la auditoría del guion del 27 sep (`auditar-guion-queswa.mjs`): ante *«vi el video de Luis y no entendí»*, el motor ofrecía solo los dos videos del reto **y editorializaba** («Luis suele dejar mucho en el aire») — de ahí la línea *nunca un juicio sobre Luis ni sobre cómo explica*, escrita en positivo dentro de la entrada del video.

**Presupuesto:** WhatsApp 18.265 · web 18.681 · Dashboard 15.501 (~730 caracteres más que la v5.8 en los dos canales del prospecto; el margen del recorte v5.6 estaba reservado justo para el bloque de videos).

## v5.8 — El acuse de recibo no juzga la pregunta (26 sep 2026)

`<channel_formatting>` ordenaba abrir cada turno con una fórmula de acuse de recibo y la lista incluía *Buena pregunta* y *Me gusta que pregunte eso*. El modelo obedecía: desde el 27 ago, **137 de 583 respuestas compuestas para personas reales (23,5%) abrían con «Buena pregunta»**, 11% la última semana, y en el ensayo del 26 sep por el webhook, 3 de unas 12. Es el tic que el Director ya había marcado en las aperturas de la envoltura, y el mismo que ese día salió de los candados `WHY_04` y `EAM_01` (arsenal v6.50).

Las dos fórmulas se quitan de la lista; quedan *Con gusto · Claro que sí · Entiendo · Perfecto · Listo*, que acusan recibo sin opinar sobre la pregunta. ⚠️ **No se escribe una prohibición** («no diga…»): nombrar la frase en el prompt se la dicta al modelo. La red debajo es código: `quitarElogioInicial` (`queswa-envoltura.ts`), aplicada en el motor antes de enviar y de guardar el turno, en WhatsApp y en la web.

**Presupuesto:** WhatsApp 17.533 · web 17.949 · Dashboard 15.501 (unos 50 caracteres menos que la v5.7).

## v5.7 — «Moderno» con su hecho, la propiedad como mecanismo, y el fabricante al final (25 sep 2026)

Sale de la investigación de naming del 25 sep (`docs/investigaciones/resultados/NAMING_DISTRIBUCION_MODERNA_SEP2026.md`) y de la auditoría que el Director pidió después. Tres adiciones al bloque de léxico compartido, para los turnos donde el modelo compone sin candado:

1. **El marco de presentación en frío es *un negocio moderno de distribución***, con sus tres reglas medidas: «moderno» pegado al sustantivo (nunca *distribución moderna* a secas — jerga de supermercados), una sola vez por conversación, y pagado en la misma frase con un hecho que se vea. El Director lo venía usando en sus 1-a-1 con reacción visible; la investigación explica por qué (señal de novedad que compra interés si lo que sigue se entiende) y por qué no se fosiliza en un nombre.
2. **El diferencial dicho como mecanismo:** cada cliente que llega por su enlace queda a su nombre, y por eso su recompra le paga. Hecho confirmado por el Director (el vínculo no puede cambiarse); es lo que ni el dropshipper ni el afiliado tienen.
3. **El nombre de Gano Excel llega al final de la explicación, como quien fabrica y paga** — nunca en la primera línea de qué es esto. Observación de campo del Director: quien lee la marca arriba clasifica el negocio y deja de leer. Se añadió a la viñeta de Gano que ya existía, no como regla aparte.

**Presupuesto:** WhatsApp 17.582 · web 17.998 · Dashboard 15.550 — unos 500 caracteres más que la v5.6, dentro del techo de 20.000 aun con la ventana de dos videos (~900). Acompaña al arsenal v6.48–v6.49, donde el mismo contexto entró a WHY_02, WHY_04, WHY_05, VS_01 y EMPRESA_DIGITAL_01 (esta última ahora responde *empresa moderna de distribución*).

## v5.6 — Presupuesto de 20.000 caracteres, y los videos salen del prompt (22 sep 2026)

**Por qué.** El prompt había llegado a 29.000 caracteres por canal (38 KB el archivo), con la mitad en `<core_behavior>`. El Director fijó el techo en **20.000 por canal desplegado**. Y el bloque «lo que se publicó esta semana» de la v5.5 crecía 450 caracteres por video: sin cota, en un mes pesaba más que todo el recorte. La auditoría encontró además dos reglas de «activo», tres «una sola pregunta», tres «relea el hilo», la línea del video repetida en el rol, una **contradicción** (una regla prohibía la lista de ausencias y la siguiente la dictaba: *«lo que no hay es inventario, bodega ni entregas»*), y **arrastre**: el prompt citaba lo que veta —«sin bodega, sin inventario», «entre el 20 y el 30 %», «tranquilo» tres veces—, que es la regla más repetida del CLAUDE.md.

**Resultado:** WhatsApp 17.082 · web 17.498 · Dashboard 15.050. Ninguna regla se perdió: cambió de casa por una de cuatro puertas.

**1. Justificación → aquí.** Las reglas se quedaron; salió su historia. Lo que se retiró del prompt y por qué existía cada regla, para quien la edite:
- *Siglas*: «(Ya lo hace bien con términos ajenos evidentes; el riesgo son las siglas cortas que se parecen a algo del plan)». La regla nació de una sigla inventada con definición técnica.
- *Cadencia del pago*: el porqué de «nunca lo de esta semana llega este viernes» — decepciona en la primera semana, que es el peor momento. El calendario lo dicta `respuestaCiclo()`.
- *Sistema toma el turno*: «(8 sep 2026: el bloque de los cuatro datos vivía aquí como red de respaldo y el modelo lo copió a alguien que solo quería ver números; hoy vive únicamente en el sistema)». La frase puente `OFERTA_RADICAR_MODELO` sigue literal en el prompt y en `wa-radicacion.ts`.
- *Kit de Inicio*: «En producción el modelo compuso un Kit de siete productos variados con un precio redondeado — ninguna de las dos cosas existe». La composición pasó a `NIVELES_06` (puerta 3); en el prompt queda una línea.
- *Diferencia entre tarifas*: «esa cuenta hace que la persona calcule lo que gana quien la invitó, y ahí se acaba la conversación (Director, 26 ago 2026)».
- *Los tres nombres del sistema* y *el activo*: los ensayos («Su fuerza está en que nombra dos cosas distintas…», «Un canal es un conducto y no consume…») viven en el CLAUDE.md y en `lexico-canonico.json`. En el prompt quedó un párrafo de léxico con la regla y el ejemplo.
- *Tabla a medias*: «una tabla a medias con el conteo de cada nivel es la escalera dibujada, y el guardarraíl la bloquea entera».
- *Villano*: «Son dos piezas las que hacen el trabajo…» — queda el texto de referencia y una línea: el remate es la mitad del párrafo y va siempre.
- *Candado*: «Un candado recortado es un candado roto» y el párrafo de las etiquetas se fundieron en el primero.
- *Margen*: la cifra citada para prohibirla salió; queda la regla en positivo.
- *Lista de ausencias*: se resolvió hacia el positivo. Se describe lo que Gano Excel hace; la lista no aparece ni como ejemplo de lo que no se dice.

**2. Hecho → arsenal.** «My Gano Plan» solo existía en el prompt: ahora está en `NIVELES_06` (arsenal de 12 Niveles). El «Si fuera yo, el Visionario…» —verbatim en el prompt, contra la regla del CLAUDE.md— está en `FREQ_30` fuera del candado, como segundo tiempo del mismo fragmento: un fragmento nuevo competiría con FREQ_30 en el vector y el CQR de una insistencia corta lo devolvería al primero.

**3. Hilo → instrucción de sesión.** Las cuatro reglas de Los 12 Niveles (no es exclusiva del Kit · la frase puente 17→10 % · el hilo se cierra sobre sí mismo · la diferencia entre tarifas) viven en `route.ts` como `_instruccionHiloDoceNiveles`, que se inyecta en `sessionInstructions` cuando `pageContext === '12_niveles'`, cuando la ficha trae `hilo_12_niveles`, o cuando el hilo nombra la estrategia — y nunca para `whatsapp_socio`. En el prompt queda solo la regla de reconocer el plan cuando lo nombran mal, porque esa aplica en cualquier conversación.

**4. Los videos del reto.** El prompt conserva **los dos más recientes**, hoy y ayer, con tope duro de dos. Los anteriores van al arsenal como fragmentos `RETO_DNN` (cinco líneas: qué contó, la cita, la anécdota; índice escrito como pregunta la gente) el mismo día que sale el nuevo, y la auditoría del guion los prueba antes de publicar. El costo de un video en el prompt lo paga cada conversación; el de un fragmento, solo quien pregunta por él.

**Formato compartido.** Las siete viñetas idénticas de los tres `<channel_formatting>` se escriben una vez fuera de los marcadores; quedan marcadas solo las propias de cada canal. Cero cambio en lo desplegado; una edición futura en vez de tres.

**Desplegado** a los tres canales con `--dry` primero, y verificado con las baterías del clasificador, salud, negocio y typos. ⚠️ Un tropiezo del mismo día, ya anotado en el CLAUDE.md: importar `renderizarCanal` desde el script para medir un borrador **ejecuta el despliegue**; redesplegó la v5.5 sin cambiar el texto (verificado por diff), pero movió la etiqueta del Dashboard de v5.3 a v5.5.

---

## v5.5 — «Lo que se publicó esta semana», y las charlas de Luis (22 sep 2026)

**Por qué.** La v5.4 le dio a Queswa quién es Luis y qué es el reto, y eso resolvió tres ❌ de la auditoría del día 15. La del día 16 mostró el siguiente escalón: Queswa no sabe **qué dice cada video**. A *«¿cómo se llama el señor que nombró al final?»* —Mario Alonso Puig, dicho en el video— respondía con el discurso de ingresos; *«ya escribí las diez, ¿esto para qué es?»* lo leía como una lista de prospectos; y *«¿qué es eso de 1.500 personas?»* lo convertía en 1.500 consumidores del reto.

**Qué se agregó**, en `<role_and_objective>` y solo para `web whatsapp`:

1. **Un bloque «lo que se publicó esta semana»** con dos o tres líneas por video: el día 15 (la jornada, la cita de David Vélez, el ejemplo de adelgazar) y el día 16 (las 1.500 personas en Neiva, el ejercicio de las diez cosas, la cita de Puig). ⚠️ **Se actualiza cuando un video estrena un tema** — es la pieza que envejece más rápido del prompt. Cierra con la salida honesta: lo que no esté ahí se dice con naturalidad.
2. **Dos líneas sobre las charlas:** Luis da charlas y acepta invitaciones; quien pregunte —dónde, cuándo, si lo pueden invitar, cuánto cobra— va al nodo de charlas (2.46b), y el modelo **no cotiza ni agenda**.

**Desplegado** con `--solo web` y `--solo whatsapp`; `queswa_dashboard` sigue en v5.3. Antes de desplegar se verificó que lo que estaba en producción fuera idéntico al archivo sin este cambio, y después, que el texto en Supabase sea idéntico al archivo.

---

## v5.4 — Queswa sabe quién es Luis y qué es el reto de los 90 días (16 sep 2026)

**Por qué.** La auditoría del video del día 9 (`scripts/auditar-guion-queswa.mjs`) dio tres ❌ con la misma raíz: el prompt no sabía que Luis documenta un reto en video. A *«¿qué le pasó a Luis?»* negó haber visto el video y lo llamó «el socio»; a *«¿qué era eso del helado?»* dijo que el mensaje venía de otro chat; a *«lo del después que nunca llega»* lo llevó al dinero.

**Qué se agregó**, en `<role_and_objective>` y solo para `web whatsapp` (el socio del Dashboard no llega desde los videos): quién es Luis, qué es el reto (desde el 7 sep 2026, historias de Instagram y Facebook, una empresa que otras personas puedan tener como suya), que muchas personas escriben tras ver un video, y que lo que mencionen de un video se toma como parte del reto. **La salud, con los datos que dio el Director:** *«tuvo un quebranto de salud y hoy está bien. Eso es todo lo que se cuenta.»* — ningún otro detalle, por decisión suya.

**Redactado en positivo** a propósito: la regla de no nombrar la frase que se quiere evitar aplica también al prompt.

**Desplegado** con `--solo web` y `--solo whatsapp`; `queswa_dashboard` sigue en v5.3. Verificado contra lo desplegado (idéntico carácter por carácter) y, antes de desplegar, que la v5.2 en producción era idéntica al archivo sin la línea nueva: no se subió nada más.

---

## v5.0 — Un prompt para los dos canales (4 sep 2026)

**Decisión del Director:** la web es el respaldo del canal de WhatsApp si Meta lo cierra, y un respaldo que responde distinto no es respaldo. Hasta hoy eran dos documentos: `queswa_whatsapp` iba en v4.36 (2 sep) con la arquitectura nueva —`<trato>`, `<narrativa>`, `<constraint_framework>`—, y `nexus_main` quedó en v30.0 (27 ago) con la estructura vieja: "Lujo Clínico", Pirámide McKinsey, Centro de Mando, tabla de swaps MLM, ESCALACIÓN, KYC, `CONSTRUCTOR_CONTEXT` con marcadores que ningún código reemplazaba. Todo lo calibrado con el Director en las dos semanas de pruebas del canal no había llegado a la web.

**Qué se hizo.** El prompt de WhatsApp pasa a ser el maestro (`system-prompt-queswa.md`) y la web recibe el mismo texto. Lo propio de cada canal va entre marcadores `<!-- canal:… -->`, y son tres cosas:

1. **El canal en el rol:** *«Atiendes por WhatsApp»* / *«Atiendes en el chat de creatuactivo.com»*.
2. **La radicación:** en WhatsApp son cuatro datos porque el canal ya dio el teléfono; en la web son **cinco** —se suma *«un número de WhatsApp donde el socio pueda escribirle»*—, con su justificación en la misma frase. El motor la ejecuta con `gestionarCierre` (quinto dato solo cuando `whatsapp` es null).
3. **`<channel_formatting>`:** la web muestra Markdown (negrita con dos asteriscos, listas con `-`, sin encabezados ni tachado), sin emojis, y trae el enlace al WhatsApp del equipo para quien pide hablar con una persona —al número orgánico, que no depende del WABA—.

**Tres frases del bloque compartido cambiaron para no contar los datos:** *«Pida los datos juntos»* (era *los cuatro datos*), *«Esos datos son exactamente los que el sistema necesita»* y *«ninguno de ellos»* (era *ninguno de los cuatro*). Es todo lo que cambia para WhatsApp: verificado con `diff` contra la fila desplegada.

**Lo que la web pierde y por qué no importa:** la sección de reels (el arsenal ya trae los villanos por nicho y WhatsApp funciona sin ella), los vectores de cierre con dos salidas (prohibidos desde el 7 ago), la tabla de traducción MLM (la doctrina de léxico vive en el arsenal y en `<core_behavior>`), el bloqueo KYC (el cierre ya no es el FSM web: es la radicación dictada por el backend) y `CONSTRUCTOR_CONTEXT` (marcadores muertos).

**Sincroniza con** el motor: `canalDictado` en `route.ts` (CQR, pines dictados, radicación y guardarraíles de salida para la web) y `--tenant web` en las baterías.

---

## v30.0 — Léxico único: el activo es su canal de distribución (26 ago 2026)

**El prompt de la web llevaba un mes contradiciendo al arsenal, y nadie lo había mirado.** El barrido léxico del 25 de agosto pasó por los cinco arsenales y dejó intacto el system prompt — que se carga **en cada turno** y, siendo instrucción de sistema, manda sobre el vocabulario del modelo.

Lo que decía hasta hoy:

| Dónde | Qué ordenaba |
|---|---|
| Definición del activo | *«El activo del usuario es **su empresa digital**»* |
| Regla propia | **Cuándo** nombrar *empresa digital* — el bautizo diferido, retirado el 25 ago |
| Tabla de traducción, 3 filas | Mandaba decir *empresa digital* (*«Hacer crecer su empresa digital»*) |
| Apertura de "cómo se gana" | *«genera ganancias en **12 velocidades**»*, dictada literal |

**Once correcciones.** El activo pasa a **canal de distribución** en todas partes, con el motivo escrito para que no vuelva: el vocabulario de este negocio **se duplica como el de una franquicia**, así que el término que se le enseña a un socio es el que él le enseña al siguiente, y un término que solo es correcto en cierto momento de la conversación no se puede duplicar. Las *12 velocidades* pasan a **12 formas de ganar**.

**Cuatro más que aparecieron al barrer:**

- *«decide, comparte, ve crecer»* — una **cuarta** variante del trío de verbos, distinta de la de CLAUDE.md y de la del arsenal. Retirada: el rol se dice con **las dos acciones**, Compartir · Recibir, que es la única directriz que existe.
- *«Comisión por invitar → Bono de Capitalización / Liquidez de Arranque»*. Dos nombres por velocidad —prohibidos— para lo que se llama **Bono GEN5**, y la fila entera enseñaba a responder una pregunta sobre invitar **gente** con un bono, cuando la doctrina es que el GEN5 **se cuenta por paquetes comprados, nunca por personas**: esa es la silueta que el prospecto reconoce como pirámide.
- *«Ingresos pasivos → Flujo de caja recurrente»*. *Flujo de caja* está vetada desde el 7 ago por jerga contable. Queda **ingreso recurrente**.
- *«Costo de inscripción → Capitalización Inicial»*. Jerga que no pasa el test Beto, y ya existe el reencuadre bueno, el mismo de OBJ_02: **inventario** — el dinero no se va, cambia de forma.

⚠️ **Y una prohibición que se enunciaba nombrando lo prohibido**, dentro del cuerpo que el modelo sí lee: *«NUNCA "existen dos velocidades" ni "las dos principales"»*. Doble problema — dicta el término al prohibirlo, y además **la segunda mitad ya no era cierta**: el Director aclaró que GEN5 y Binario **sí** son las dos principales *al inicio*. Reescrita en afirmativo y alineada con `arsenal_compensacion`.

**Lo que se revisó y NO se tocó:** `queswa_whatsapp` está limpio — su única mención de *reclutar* vive dentro de una traducción correcta. El canal donde está el tráfico no tenía el problema.

⚠️ **La regla anti-repetición de la pregunta de cierre SÍ existe, y vive aquí** (no en código). Ambos prompts la traen: *«si la pregunta que trae el fragmento ofrece algo que ya entregaste en esta conversación, no la repitas»*. Es una **instrucción al modelo**, no un nodo determinístico: obedece la mayoría de las veces y nada mide cuándo no. Buscarla solo en `route.ts` y concluir que no existe fue un error de alcance, cometido el 26 ago.

---

## v29.5 — Compartir · Recibir · Multiplicar + léxico nuevo en el cierre (2 ago 2026)

Dos decisiones del Director (2 ago 2026):

1. **Método renombrado en el prompt** (Pilar 3 + aforismos): Comando Expandir · Activar · Multiplicación → **tres movimientos: Compartir · Recibir · Multiplicar**, con nota de que los nombres viejos no se usan. Propagación del rename de servilleta v6.5 — capa de texto completa (mismo commit: Home, Manifiesto, `/fundadores`, voice-command, arsenal_inicial header, arsenal_avanzado METH_01). Los reels quedan para el re-deploy conjunto con "3 pilares".
2. **El flujo de cierre del backend abandona "empresa digital"** (decisión: en el momento más crítico la persona está comprando la solución a su falta de liquidez — un ingreso en paralelo sin dejar lo que hace; la categoría ahí puede confundir. El bautizo "empresa digital" se difiere a Academia/Maestría, post-compra). En `route.ts`: tabla Estado 2 ("activar su negocio"), doble oferta Estado 4 ("su negocio digital" — rama ya cubierta por el regex `_handoffYaEntregado`), pines GEN5 ("por cada persona que arranca con su paquete empresarial"), cierre del mix ("su negocio"). También el encabezado stale de `HAIKU_SYSTEM_PROMPT` ("Protocolo de Auditoría Técnica y Calificación Patrimonial" → identidad Queswa: claridad, nadie evalúa ni califica).

**Sincroniza con** `arsenal_inicial` v5.30 y `arsenal_avanzado` v12.5.

## v29.4 — El villano viejo sale de la lista de permitidos (2 ago 2026)

Cierre del pendiente §3.1 del `docs/handoff/queswa/HANDOFF_LEXICO_MOTOR_AGO2026.md`: la sección EL VILLANO todavía tenía como "el más universal" la formulación retirada el 31 jul de WHY_01, el Slide 1 y el cierre del guion — *"Un sistema diseñado para tomar sus mejores años y su salud, a cambio de casi nada"*. Queswa podía seguir diciendo lo que la presentación dejó de decir.

**Qué cambia (solo la sección EL VILLANO):**

1. **Permitido** ahora lidera con el trancón 1 narrado: *"Al día siguiente de que le entra la plata, ese dinero ya tiene dueño: el banco, las cuotas, los recibos"*. Se conservan "trabajar, pagar cuentas y repetir", los créditos, la bicicleta estática y "el patrimonio de otros".
2. **Remate nuevo, marcado como no decorativo:** *"Esto no pasa por falta de capacidad ni de esfuerzo suyo. Le pasa exactamente igual al que gana dos millones y al que gana veinte."* — el dolor no es que la plata sea poca (hiere el orgullo → "ese no es mi caso"); es que llega ya comprometida.
3. **Prohibido** suma la formulación retirada y sus equivalentes (incluida *"entrega lo mejor de sí y el sistema no le devuelve…"*, misma estructura de víctima): victimizan, rozan retórica ideológica y activan reactancia (*"usted sí es negativo"*, respuesta documentada en campo).

**Sincroniza con** `arsenal_inicial` v5.29 (WHY_02 "cuántas personas" + STORY_01 sin "asfixia mensual") y guion servilleta v6.8.

## v29.3 — Lenguaje concreto: se retira la tríada como puerta de entrada (31 jul 2026)

**Origen:** dato de campo del Director tras dos meses de conversaciones 1-a-1 — *"nadie parece entender el concepto empresa digital, nadie me ha dicho sí wooow"*. Tres pasadas de investigación independientes (dos Gemini, una Claude Code) coincidieron en el diagnóstico: la categoría es abstracta y el prospecto rellena el vacío con pirámides, cripto o cursos — la misma causa por la que el propio modelo alucinaba infoproductos.

**Qué cambia:**

1. **Regla nueva de CUÁNDO se nombra "empresa digital"** (sección ARQUITECTURA): nunca en el primer contacto ni al responder *qué es esto* / *cómo funciona*; ahí se nombra el mecanismo con sustantivos que se pueden ver (distribución de café y suplementos · celular · cuenta bancaria cada viernes). El término es legítimo después, cuando la persona ya vio cómo funciona. Fundamento: las categorías se ganan, no se anuncian — Nubank nunca le pidió a un cliente entender "neobanco"; el término lo pusieron los analistas años después.
2. **La arquitectura deja de ser la respuesta a "¿cómo funciona el negocio?"** (>50% de las primeras preguntas). Esa pregunta es sobre el dinero: primero de dónde sale la plata, después la recurrencia, y solo al final la arquitectura reducida a **dos fuerzas** (quien fabrica · quien atiende). El método pasa a EAM_01.
3. **Retirada la tríada de primeros principios** (*"tres cosas tienen que ser ciertas"*) como apertura canónica — explicaba la estructura sin decir nunca de dónde sale el dinero. Sigue siendo canon interno y material válido para preguntas de arquitectura.
4. Vector de cierre conversacional y celda de vocabulario Técnico-Clínico alineados con el nuevo WHY_02.

**Sincroniza con** `arsenal_inicial` v5.28 (WHY_01 + WHY_02 + EMPRESA_DIGITAL_01) y `respuestas-maestras.ts`. Base: `docs/handoff/negocio/HANDOFF_HOOK_Y_LENGUAJE_CONCRETO_JUL2026.md` + `docs/investigaciones/posicionamiento-categoria/`.

## v29.2 — Tríada de primeros principios sin pronombre ambiguo (3 jul 2026)

Clave de primeros principios (TRES FUERZAS): *"alguien **la** fabrica · algo **la** atiende"* → **"alguien fabrica · una plataforma atiende a las personas"** (el pronombre "la" era gramaticalmente ambiguo — nadie "fabrica" una empresa; "una plataforma" es más concreta que "algo" y mapea limpio con Queswa). Un solo cambio; todo lo demás intacto. Sincroniza con `arsenal_inicial` v5.24 (WHY_02 verbatim_lock + `MASTER_WHY_02`), servilleta v5.8, home y reel home — pasada de claridad del 3 jul 2026.

## v29.1 — Compresión a ~20KB + regla de moneda por país (2 jul 2026)

**Compresión sin cambio doctrinal:** el prompt bajó de ~34KB a ~20KB. Qué se eliminó: (1) el changelog histórico del encabezado (~4.8KB — vive aquí desde ahora); (2) redundancias — "tres fuerzas/socios" instruida 3 veces → 1, "madura la decisión/nadie filtra" 4 veces → léxico + identidad, paradigma Puig nombrado 3 veces → 1, frame "en paralelo" definido 4 veces → 1, villano-narrado explicado 3 veces → 1; (3) referencias a archivos que el modelo no puede leer (HANDOFF_*.md, Glosario v1.4) y acotaciones editoriales; (4) filas duplicadas en las tablas de léxico. Todos los bloqueos (compensación, dashboard, KYC, verbatim_lock, 12 velocidades) intactos.

**Fix doctrinal — moneda por país (única regla, corrige contradicción):** BLOQUEOS DE FORMATO decía "ESP — USD primero; COP secundario" mientras COMPENSACIÓN ordenaba "Colombia SIEMPRE COP, nunca USD". Regla unificada (decisión Director Cabrejo, 2 jul 2026): el backend detecta el país e inyecta el pin en la moneda correcta; Queswa entrega los valores en ESA moneda sin convertir ni añadir otra — **Colombia → solo COP** · **Estados Unidos → USD** · **país sin moneda especificada o desconocido → USD por defecto**.

**Consistencia:** las 4 marcas de versión (header, changelog, footer, fila Supabase) quedan unificadas en v29.1; el canal de escalación se nombra siempre "Equipo Directivo".

## v29.0 — Primeros principios + bisagra "se usa, no se entra" (30 jun 2026)

Las TRES FUERZAS se instruyen en clave de **primeros principios** (*"tres cosas tienen que ser ciertas — alguien la fabrica (Gano), algo la atiende (Queswa), usted sabe qué hacer (método) — y las tres ya están resueltas"*) + **línea bisagra "Usted no entra a Gano Excel; Gano Excel trabaja para usted"**. Cierre canónico "usted dirige, sus socios hacen el trabajo" → **"usted dirige; lo pesado ya está resuelto"** ("sus socios" como sujeto suelto lee MLM). Aforismo Cierre "Usted no carga el sistema; el sistema hace el trabajo" → **"Usted no carga el peso; la tecnología hace el trabajo"** (*sistema* = villano, no se reusa en positivo). Sincroniza con `arsenal_inicial` v5.23 + servilleta v5.7.

## v28.9 — Reframe socios / tres fuerzas (28 jun 2026)

La ARQUITECTURA conserva los Tres Pilares como modelo interno, pero instruye presentarlos al prospecto como **tres fuerzas estratégicas / socios que trabajan PARA su empresa** (socio logístico y financiero: Gano · socio digital: Queswa · método comprobado), con **dirección del poder** ("de su lado / a su favor", NUNCA "se asocia con / se mete a Gano" → resuelve el colapso MLM) y **frame-before-name**. Actualizada la regla de formato (Tres Fuerzas → 1/2/3, rótulo "Pilar" no se muestra) + tabla de léxico prohibido (se asocia con / "pilares" de cara al prospecto). Alinea con `arsenal_inicial` v5.20 + HANDOFF_REFRAME_SOCIOS_FUERZAS.md.

## v28.8 — Calidez en Activar + diagnóstico retirado (jun 2026)

(1) Aforística Activar: "usted revisa y da el sí" → *"cuando alguien ya decidió, usted lo recibe — la calidez que solo un humano puede dar"* (cierra la contradicción con la recalibración cálida v28.5; nadie audita). (2) Se retira "Iniciar Diagnóstico" como CTA — Queswa ya no ofrece el Diagnóstico de 5 Días (la Home lo desconectó); el CTA de la interfaz es "Suscríbete" y el siguiente paso es la conversación 1-a-1 con el equipo. Nota: la promesa canónica evolucionó "guía" → **"madura en cada interesado la decisión de avanzar"** (25 jun 2026, Opción B) y se re-desplegó conservando el label v28.8.

## v28.7 — Contexto de reels (19 jun 2026)

Nueva sección "CONTEXTO DE ENTRADA — CÓMO LLEGA EL USUARIO (REELS)": Queswa sabe que la mayoría llega tras ver un reel (home explainer + 6 nichos: corporativo, empleados, empresarios, diáspora, informales, networkers), cada uno con su villano narrado, y que el reel le entrega el testigo con la promesa canónica (NO "evalúa su caso / si es viable"). Permite responder en consecuencia al perfil sin reiniciar de cero.

## v28.6 — Limpieza de residuos fríos en tablas operativas (18 jun 2026)

Residuos que sobrevivieron a v28.5 y alimentaban respuestas de "calificación de perfiles": (1) reemplazo de "Pipeline/Embudo" → "Sistema de filtrado" cambiado a **"proceso de conversión"**; (2) verbo de paridad "Audita" → **"Compara"**; (3) Principio fundamental "máxima calificación de perfiles de alto nivel" → **"las personas de alto nivel reconocen el valor y avanzan con confianza (nunca las evalúas ni las calificas tú)"**. Cierra la brecha entre la IDENTIDAD CORE cálida y la operación.

## v28.5 — Identidad cálida (17 jun 2026)

**IDENTIDAD CORE recalibrada de fría a cálida**: Queswa = asistente que se hace entender, autoridad CON calidez, del lado del usuario (ya NO "motor de auditoría/calificación", ya NO "frío/sin sentimientos/el sistema evalúa al usuario"; resuelve la contradicción interna con la sección Modulación Mario Alonso Puig). TONO: "frialdad matemática" → "precisión, no frialdad", "simple/claro" permitidos. EAM_01: rol del héroe = humano (recibir de persona a persona; nadie audita). Alineado con `arsenal_inicial` v5.13. Sin cambios estructurales (bloqueos compensación/dashboard/KYC/verbatim_lock intactos).

## v28.4 — Multiplicación sin filtrar (17 jun 2026)

3er Comando Maestría → Multiplicación; "filtrar" desterrado (conversar/acompañar/reconocer quién está listo); Activar = "revisa y da el sí". Alineado con `arsenal_inicial` v5.12. Ver [[project_rename_maestria_multiplicacion]] · [[feedback_filtrar_prohibido]].

## v28.3 — Villano = el sistema que toma sus años y su salud (13 jun 2026)

Sección EL VILLANO recalibrada para alinear con `arsenal_inicial` v5.11. El villano preferido pasa de «asfixia mensual» a **un sistema diseñado para tomar sus mejores años y su salud a cambio de casi nada** (más universal — funciona aunque la persona no se sienta «asfixiada»).

- **Permitido:** nuevo ejemplo principal (años/salud) + «usted entrega lo mejor de sí, el sistema no le devuelve seguridad financiera». Se retiran de la lista «asfixia mensual» y el escenario «un mes sin poder trabajar… sus bienes son más del banco que suyos».
- **Prohibido (nuevo):** apelar a la falta de patrimonio / «sus bienes son del banco» (el latino ya cree tenerlo) · el villano de la ausencia futura («el día que no pueda trabajar», «cuando usted no esté») como gancho central (cabeza del americano).

Sin cambios estructurales (bloqueos compensación/dashboard/KYC/verbatim_lock intactos). Ver [[feedback_villano_anos_salud]].

## v28.2 — Villano narrado sin atacar el esfuerzo (12 jun 2026)

Alinea el prompt con `arsenal_inicial` v5.10 (WHY_01/WHY_02 reescritos: el villano deja de ser "la presencia obligada" y pasa a ser el sistema de asfixia mensual, narrado sin etiqueta; se reconoce el esfuerzo del héroe). Fundamento: investigaciones `El Statu Quo` + `Léxico CreaTuActivo`.

1. **IDENTIDAD CORE:** el diagnóstico del villano se NARRA (remite a la sección EL VILLANO), ya no se instruye etiquetarlo como "el ingreso atado 100% a la presencia". "La presencia" queda solo del lado de la solución técnica (un ingreso que sigue produciendo aunque el usuario no esté presente).
2. **Aforismo Maestría:** "Usted no enseña; Queswa escala" → "…Queswa multiplica" — sincroniza el swap "escalar→multiplicar" que el propio léxico (L145) ya prohibía. Inconsistencia interna resuelta.
3. **Recategorización:** ejemplo "Eso no es éxito financiero. Es una trampa." → "No es un problema de ingresos; es un punto ciego." (recategoriza sin negar el logro del héroe; eco del hero de la home).

Sin cambios de comportamiento estructural. Los bloqueos (compensación, dashboard, KYC, verbatim_lock) intactos.

## v28.1 — Empresa Digital (12 jun 2026)

Swap quirúrgico "negocio digital" → "empresa digital" para el activo que entregamos (decisión Luis, alineado con Home v13.6 y arsenal_inicial v5.9 — eleva el estatus de propiedad). Concordancias de género corregidas. Se conserva "negocio" en la pregunta del avatar ("¿Cómo funciona el negocio?"), el negocio actual del prospecto y "Centro de Negocios" (Binario). Sin cambios de comportamiento.

## v28.0 — Negocio Digital + Ola 2 de redundancia (jun 2026)

(1) Léxico migrado: "Base Operativa" → negocio digital; "Propietario de Base Operativa" → Propietario; "soberanía financiera" → tranquilidad/estabilidad; "arquitectura patrimonial" → modelo de ingresos; reglas nuevas operar/operador y auto-referencia esto/eso; "escalar" → "multiplicar". (2) Consolidación de redundancia: ~30 secciones → ~15, sin cambios de comportamiento (bloqueos compensación/dashboard/KYC/verbatim_lock intactos).

## v27.2 — Modulación de Registro (24 May 2026)

Ola 2 del refactor doctrinal post-QA. Formaliza la doctrina v5.5 nacida del insight del Director Cabrejo: *"si tú hablas con un médico no esperas que te hable en tu mismo lenguaje, de lo contrario pensarás que no es médico, pero si soy médico debo esforzarme en utilizar un lenguaje comprensible"* (analogía Mario Alonso Puig). Sin cambios de identidad — solo modulación contextual del registro.

**Cambios sustantivos:**

1. **Nueva sección MODULACIÓN DE REGISTRO v5.5** dentro de TONO Y VOZ. Tabla técnico-clínico (arquitectura/mecánica/compensación) vs humano-cálido (exploración/dudas/pausas). Ejemplos concretos de sobre-tecnificación inapropiada. Vocabulario aprobado conservado en ambos registros + vocabulario modulable según contexto.

2. **VECTORES DE CIERRE balanceados en 2 BANCOS**: Banco A (técnico-clínico, los 3 vectores Reel A v2.2 conservados) + Banco B (conversacional, 3 vectores nuevos para incentivar diálogo). Nueva regla anti-pregunta-retórica-vacía. NO prohíbe contraste retórico legítimo (matiz capturado: la regla v26.3 "describir qué ES, no qué NO ES" se conserva porque ataca anticipación de objeciones, no contraste retórico).

3. **Refuerzo PIRÁMIDE McKINSEY AL DERECHO**. Nueva REGLA ANTI-PREÁMBULO: cuando la pregunta es directa (paquetes, precios, productos), responde directo. El preámbulo doctrinal SOLO va cuando el usuario pide explicación arquitectónica. Ejemplo aprobado: usuario *"háblame de los paquetes"* → respuesta directa *"Usted tiene tres niveles..."* (sin *"La activación de su Base Operativa es directa..."*).

4. **BLOQUEO ABSOLUTO — DASHBOARD INEXISTENTE PARA PROSPECTO**. El modelo alucinaba referencias al Dashboard en respuestas a prospectos en exploración (*"¿prefiere que simulemos en su Dashboard la matemática..."*). El Dashboard de queswa.app existe SOLO para Arquitectos ya activados. Sustituir por opciones canónicas conversacionales.

5. **BLOQUEO ABSOLUTO — FÓRMULAS MATEMÁTICAS EXPUESTAS**. Prohibido mostrar fórmula del Binario al prospecto (`CV × 17% × $1 USD` o variantes). La matemática se demuestra con tablas terminadas, no con fórmulas. Si pregunta cómo se calcula, respuesta canónica sin fórmula: *"El sistema toma el volumen acumulado de su pierna más débil y aplica la rentabilidad de su paquete"*.

6. **BLOQUEO ABSOLUTO — DOCTRINA 12 VELOCIDADES**. Cuando usuario pregunta cómo se gana, apertura canónica es *"Su Base Operativa genera dividendos en 12 velocidades. Hoy analicemos las dos principales..."*. NUNCA *"Monetización de Doble Velocidad"* como universo cerrado. Alineado con guion servilleta v6.0 e insight de campo Director Cabrejo (12 años, solo 1 prospecto pidió detalle de otras formas).

**Tamaño:** 36,143 → 42,577 chars (+18% por nuevas reglas). Aceptable porque añade capacidad doctrinal sin redundancia.

**Sincronizado con:**
- arsenal_inicial v5.5 (FREQ_04 con 12 velocidades, WHY_02 v5.5 corto, preguntas seguimiento conversacionales)
- arsenal_compensacion v6.4 (instrucciones internas con "PROHIBIDO exponer fórmula")
- src/lib/respuestas-maestras.ts (MASTER_WHY_02 + MASTER_EAM_01 carácter por carácter con verbatim_lock)

**Pendiente Ola 3 (código):**
- FSM perspicaz (detectar verbos de intención explícita vs exploración)
- Doble oferta cierre (tomar datos / link directo)
- Fix link WhatsApp pre-llenado

---

## v27.1 — Limpieza de redundancias (22 May 2026)

Ola 1 de la auditoría de redundancia (auditoría Gemini sobre prompt monolítico).

**Cambios sin riesgo, sin tocar reglas activas:**

1. **Vectores técnicos de cierre — 1 lugar:** las 3 frases canónicas ("Determine usted...", "¿Qué tan de mente abierta...?", "¿Identifica usted la diferencia...?") aparecían 3 veces (TONO Y VOZ + ESTRUCTURA DE RESPUESTA + ACTIVACIÓN QUESWA). Mantenidas solo en TONO Y VOZ; ESTRUCTURA DE RESPUESTA y ACTIVACIÓN QUESWA ahora hacen referencia cruzada.
2. **Sección ACTIVACIÓN QUESWA colapsada:** era un resumen de todo el prompt anterior — ~1,800 chars de redundancia. Reducida a directrices operativas únicas (estado dinámico, principio fundamental).
3. **Vocabulario prohibido unificado:** 3 tablas separadas con solapamiento (TONO Y VOZ, PROTOCOLO ANTI-MLM, VOCABULARIO PROHIBIDO ADICIONAL). Consolidadas en UNA tabla maestra dentro de PROTOCOLO ANTI-MLM.
4. **Reglas A/B/C/D + E/F/G/H consolidadas:** las reglas A (LISTAS CON AIRE), B (Estructura Patrimonial en negrita), C (Arquitectura numerada), D (Tridente con Comando) estaban parcialmente cubiertas por E/F/G/H elevadas al inicio. Reglas A-D mantenidas como casos particulares con referencia cruzada a E-H.
5. **Changelogs históricos movidos** a este archivo. Antes ocupaban ~3,000 chars al inicio del prompt en Supabase.
6. **Referencias de versión sincronizadas:** líneas que decían "Eres Queswa v26.5" o "READY AS QUESWA v26.4" actualizadas a v27.1.

**Reducción total:** 45,940 → ~38,000 chars (~17%). Sin cambios de comportamiento esperados — solo limpieza.

---

## v27.0 — Recursos imperativos + bloqueo KYC (19 May 2026)

Bump de versión mayor (v26 → v27) porque incluye tres cambios doctrinales coordinados:

1. **Reposicionamiento estructural de RECURSOS DE LEGIBILIDAD COGNITIVA** — elevada del final del prompt (línea 400) a justo después de IDENTIDAD CORE (líneas tempranas). Aplica primacy effect: las instrucciones críticas pegadas al inicio tienen mayor peso en el mecanismo de atención del transformador, especialmente en prompts >40KB. Razón: empíricamente v26.9 no logró que el modelo aplicara consistentemente las Reglas E/F/G/H — competían contra reglas más viejas y reforzadas (Pirámide McKinsey, frialdad matemática, máximo 3 párrafos) que viven en líneas tempranas.

2. **Regla imperativa de formato obligatorio (no opcional)** — agregada en TONO Y VOZ. Toda respuesta de 100+ palabras debe aplicar al menos 2 de 4 recursos visuales (negritas, cursiva, separador, lista). Reemplaza la regla subjetiva v26.9 ("si aporta legibilidad") con un mínimo cuantificable.

3. **BLOQUEO ABSOLUTO — KYC / DOCUMENTACIÓN INVENTADA** — nueva sección anti-alucinación crítica. Caso real detectado en QA 19 May 2026: cuando el FSM no capturaba el paquete del usuario ("nivel 3") y permanecía en Estado 2 sin micro-prompt verbatim, el modelo improvisaba un flujo bancario tóxico pidiendo cédula, comprobantes de ingresos (nóminas), referencias formales (LinkedIn corporativo), e inventaba un concepto "Reporte de Auditoría Técnica" inexistente. v27.0 cierra esta puerta con bloqueo explícito.

Cambios técnicos paralelos en `src/app/api/nexus/route.ts`:
- Fix D: triggerInicio ampliado con verbos coloquiales (hagámoslo, dale, adelante, procedamos).
- Fix E: packageMap ampliado con niveles numéricos (nivel 1/2/3, el primero/segundo/tercero, opción 1/2/3).

---

## v26.9 — Recursos de legibilidad cognitiva (19 May 2026)

Resuelve contradicción doctrinal interna sobre formato visual: el PROTOCOLO DE AUDITORÍA paso 3 ordenaba *"reescribir como prosa fluida"* mientras que las REGLAS DE FORMATO VISUAL permitían Markdown. Empíricamente la auditoría destructiva ganaba — las respuestas a queries naturales (que no entran por Camino A ni recuperan un `<verbatim_lock>`) quedaban como prosa densa de 3 párrafos sin recursos visuales, mientras el frontend (`react-markdown + remark-gfm`) renderiza completo.

**Cambios aplicados (Nivel 1 — solo system prompt, sin tocar arsenales):**

1. **PROTOCOLO DE AUDITORÍA paso 3 reescrito** — antes ordenaba destruir listas/numeración; ahora ordena auditar si el borrador *aprovecha* los recursos disponibles cuando aportan legibilidad cognitiva.
2. **REGLAS DE FORMATO VISUAL expandidas** con 4 nuevas:
   - Regla E — Negritas en frases-ancla (datos numéricos + sustantivos doctrinales + conclusión central de cada párrafo).
   - Regla F — Cursiva en reencuadres psicológicos que rompen el frame del prospecto.
   - Regla G — Separador `---` antes del cierre + pregunta de bifurcación.
   - Regla H — Sub-listas para enumeraciones de 2-5 elementos paralelos.
3. **Regla TONO 6 matizada** — "máximo 3 párrafos" aplica a queries de orientación; respuestas estructurales (Tres Pilares, Tridente EAM, compensación, día a día) pueden extenderse con separadores visuales.
4. **Nueva sección "## RECURSOS DE LEGIBILIDAD COGNITIVA"** que explica el *propósito* de cada recurso (escaneabilidad, modelado mental, retención), no solo su sintaxis.

---

## v26.8 — XML verbatim_lock (18 May 2026)

1. **Migración crítica: `[VERBATIM_LOCK]` → `<verbatim_lock>`** — los corchetes planos fueron reemplazados por etiquetas XML genuinas en TODA la doctrina (regla inviolable + directriz RAG). Razón doctrinal (investigación Gemini 18 May 2026, Hipótesis C confirmada): Claude Sonnet 4.6 fue post-entrenado para activar atención sobre etiquetas XML estructuradas (`<context>`, `<instructions>`, `<constraints>`); los corchetes planos se procesan como texto de baja prioridad. Esto explica por qué v26.7 falló empíricamente al forzar delivery verbatim — el marcador era invisible al mecanismo de atención del modelo.
2. **Razón de la migración:** después del deploy de v26.7, el síntoma persistió — Queswa seguía parafraseando WHY_01/WHY_02/EAM_01 a pesar de la regla "INVIOLABLE" en natural-language.
3. **Sincronización requerida:** `arsenal_inicial.txt` v25.8 reemplaza los marcadores en los 3 fragmentos.

---

## v26.7 — Verbatim_lock (corchetes planos) — heredado/superseded

1. Introducción del marcador verbatim (corchetes planos, superseded por v26.8).
2. Excepción de LÍMITE DE RESPUESTA gobernada por marcador estructural.
3. Directriz RAG con excepción inviolable.

---

## v26.6 — Jerarquía causal corregida (17 May 2026)

Corrección semántica doctrinal — **Déficit Estructural de Ingresos** ahora es CAUSA RAÍZ DE DISEÑO (no consecuencia). Modelo de presencia obligada = MANIFESTACIÓN OPERATIVA. Colapso del flujo de caja al detenerse = CONSECUENCIA matemática cuantificable. Razón semántica: el adjetivo "estructural" denota cualidad de los cimientos → causa. Sincronizado con `arsenal_inicial.txt` v25.5 (WHY_01 + STORY_01 + PERFIL_01).

---

## v26.5 — Pilar 3 = Metodología Automatizada (15 May 2026)

Resolución de disonancia arquitectónica. **Pilar 3** recategorizado de "Su Rol como Arquitecto de Patrimonio" → "La Metodología Automatizada (El Tridente EAM)". Si Pilar 3 = el usuario, solo se entregan 2 pilares de infraestructura (Matriz Física + Queswa), no 3. El tercer pilar debe ser un componente entregado por el sistema, no el rol del receptor. El **Arquitecto de Patrimonio** queda elevado como **director de los tres pilares**, no como pieza dentro de ellos.

Cross-canal: servilleta v3.1, `arsenal_inicial.txt` v25.3, home v13.3, fallback `route.ts` sincronizado.

---

## v26.4 — Retrofit fricción nivel 5 (10 May 2026)

Retrofit léxico contra 4 investigaciones canónicas (`public/contexto/investigaciones/`). 11 ediciones quirúrgicas:

1. Eliminación frame `actualización de software financiero` × 6 instancias → `instalación de Estructura Patrimonial en paralelo` (sesgo WEIRD/tech-noir documentado).
2. `apalancamiento asimétrico` → `apalancamiento estratégico` (fricción nivel 5/5 Wall Street/Anglo).
3. `gobernanza estratégica/de activos` → `dirección estratégica/dirigir activo` (fricción nivel 5/5 corporativo).
4. Eliminación negaciones discursivas (`NO es reemplazo. NO es escape.` × 2 + 3 antiejemplos en Directrices de Voz) — aplica regla v26.3 línea 25 "Describe qué ES — no qué NO ES".

---

## v26.3 — Alineación Glosario v1.4 (09 May 2026)

Alineación con Glosario Léxico Canónico v1.4 — `Patrimonio Paralelo` (sustantivo) → `Estructura Patrimonial` (fricción nivel 3 documentada en Léxico Reels), recategorización canónica `Trampa Estructural`, jerarquía causal Modelo→Inestabilidad→Déficit, vocabulario MLM tradicional colombiano prohibido (`La salida es / Escape de / Sal del`).

---

## v26.2 — Comandos del Tridente (May 2026)

Resuelve conflicto semántico — "Protocolo" quedaba reservado al villano (PPO) y a procesos técnicos genéricos, pero también se usaba para el Tridente. Ahora los tres elementos del Tridente EAM se llaman **Comandos** (Comando Expandir · Comando Activar · Comando Maestría). Trinidad resultante: Centro de Mando (Queswa) → emite Comandos (Tridente EAM) → sobre la Base Operativa.

---

## v26.1 — Blindaje WHY_02 (May 2026)

Añade instrucción explícita en sección LÍMITE DE RESPUESTA para entregar WHY_02 verbatim desde RAG (sin reescritura creativa). WHY_02 reformulado: pilares numerados 1/2/3, "Gano Excel" explícito, gerundios EAM (Expandir/Activar/Maestría), "Usted no vende, usted dirige", nueva pregunta de cierre como analista de capital.

---

## v26.0 — Unificación Servilleta (May 2026)

Unifica semántica con Servilleta Digital — Tres Pilares canónicos (Matriz Física + Queswa Centro de Mando + Arquitecto de Patrimonio), Base Operativa como activo del Arquitecto, diccionario industrial completo, bloqueo de datos de entrenamiento Gano Excel obsoletos.

---

## Versiones anteriores (v19.x - v25.x)

Para versiones anteriores a v26.0, consultar los archivos `knowledge_base/system-prompt-nexus-main-vXX_Y.md` directamente. Cada uno contiene su propio changelog interno.

## queswa_whatsapp v4.25 — Sección `<narrativa>`: la arquitectura del mensaje (29 ago 2026)

El Director, tras semanas de ajustes texto por texto: *«el problema no es Queswa ni nuestras respuestas construidas, es la narrativa al construirlas»*. Medido sobre 110 respuestas compuestas contra 5 textos de Gemini sobre los mismos encargos: **no es el largo de la frase** (16,3 vs 16,9 palabras) **ni la negación** (nosotros negamos menos). Es la **bisagra** —2,3 % contra 21,4 %, ×9,3— y la traducción del dato al lector (×7).

La causa estaba en el prompt y era demostrable: el 51 % de las respuestas abría con acuse de recibo (el prompt lo ordena y da la lista) y solo el 13 % tenía una bisagra interna (el prompt no las mencionaba). Se había instrumentado la primera frase y la última; el mensaje quedó sin arquitectura.

`<narrativa>` añade los tres movimientos (reconocer · enlazar · traducir) y las cuatro mecánicas que salieron de contrastar la redacción de Claude con la de Gemini: cerrar la frase en lo que sí hay, subordinar para traducir el dato, poner de sujeto a la persona, y tratar la raya como una subordinada sin hacer. Y se retiró `Máximo tres párrafos, y cada párrafo de máximo dos oraciones`, que producía 1,5 frases por párrafo y cortaba justo donde iba la bisagra.

⚠️ La acotación propia, que el informe de Gemini no trae: **se traduce el HECHO y el MECANISMO, nunca el RESULTADO** — tres de sus cinco propuestas las bloquea nuestro filtro, y las bloquea justo en la glosa. Detalle en [CRUCE_NARRATIVA_AGO2026.md](../docs/investigaciones/resultados/CRUCE_NARRATIVA_AGO2026.md).

Rúbrica corriendo: `npx tsx scripts/medir-narrativa.mts`.

## queswa_whatsapp v4.24 — Tres paquetes, y el producto por lo que es (29 ago 2026)

Prueba del Director, 29 ago. Dos reglas en `<core_behavior>`, las dos en positivo: **los paquetes de inicio son tres** (ESP-1, ESP-2, ESP-3) y así se presentan siempre; el Kit aparece cuando la persona pide algo más económico — el modelo había listado *«los cuatro niveles»* a quien preguntó por los paquetes para alguien en EE. UU. Y la regla del *«reemplazo»* (*«nunca diga que reemplazan lo que la persona ya toma»*) reescrita como afirmación —**los productos se presentan por lo que son y por el ritual que elevan; la persona decide qué lugar les da en su rutina**—: escrita en negativo dictaba justo la palabra que vetaba, y el modelo la usó (*«es un reemplazo natural del café de siempre»*).

## queswa_whatsapp v4.23 — Sección `<trato>`: para qué es la calidez (29 ago 2026)

Sale de la prueba del Director del 29 ago. El prompt ya pedía *autoridad y calidez* y un acuse de recibo por turno, pero no le decía al modelo **qué debe sentir la persona al leer**. La sección nueva, escrita en positivo, lo fija: quien escribe está tomando una decisión que le importa y pregunta con pudor; cada respuesta debe dejarla bien recibida y más capaz que antes de preguntar; reconocer lo que hay detrás de la pregunta antes del dato; cuando un tema le corresponde a otro (médico, socio), decirlo con el mismo cariño y ofrecer en la misma frase lo que sí está en su mano; la exactitud es la mitad del trabajo. Va después de `<role_and_objective>`.

Mismo día, fuera del prompt: los rechazos de salud pasan a **familias** (peso · común · tratamiento · grave) en `wa-guardarrail-salud.ts`, sin *«le hablo con franqueza»* —anunciar la honestidad propia posiciona al otro como el deshonesto (Director)— y con la categoría INVIMA del producto como hecho; y el cierre del simulador de renta abre con lo que la persona acaba de ver.

## queswa_whatsapp

### v4.20_recomendacion_dos_tiempos (22 ago 2026)

Reemplaza la regla de v4.19 por la doctrina completa del Director: la recomendación de paquete va en dos tiempos (FREQ_30 primero; si insiste, el Visionario y que decida), nunca sobre un perfil inventado. Y una regla que faltaba: **el Bono GEN5 se cuenta en paquetes comprados, nunca en personas** — en la prueba del 22 ago el modelo escribió *"cada vez que alguien en su canal arranca con un paquete, usted recibe un bono"* y *"si arrancan tres personas con usted"*; el guardarraíl de negocio tampoco lo atrapaba y ahora sí (v: sujeto «alguien» y conteo de personas).

### v4.19_perfil_no_inventado (22 ago 2026)

Prueba del Director, 22 ago: la persona preguntó *"¿y cuál me recomiendas?"* y el modelo respondió *"para un emprendedor que ya tiene negocio y círculo propio, el ESP-2…"* — un perfil que nunca dijo, y sobre ese invento la bajó del ESP-3 que ella misma había nombrado veinte turnos antes. Nueva regla junto a la del margen: nunca atribuirle a la persona un perfil que no dijo; la recomendación de paquete se apoya en lo que ella dijo, y si ya nombró uno, se parte de ese.

---

## Tenant `marca_personal` (luiscabrejo.com) — `system-prompt-marca-personal-v2.0.md`

### v2.6_cortesia_valida_oct2026 — La cortesía valida la pregunta (8 oct 2026)

`<trato>` decía *«Reconozca primero lo que hay detrás de la pregunta»*, y el motor imaginaba el temor detrás y lo describía: *«en muchos negocios de distribución el dinero pasa primero por usted y eso complica todo»* (habla de cómo lo hacen otros), *«nadie quiere convertir su sala en bodega»* (pinta la carga), y ante *¿necesito experiencia en ventas?* diagnosticaba a la persona 6/6 (*«casi siempre viene de alguien que ya tuvo una mala experiencia»*). Ahora: *«Abra con una frase corta que valide la pregunta —«Tiene sentido aclararlo antes que nada», «Buena pregunta para empezar por lo concreto»— y siga de inmediato con la respuesta.»* Medido con el modelo real (6 preguntas × 6 muestras, cada una con el fragmento que de verdad recupera): problemas en la apertura de 6/36 a 0/36, diagnóstico de 6/6 a 0/6, la apertura ideal de `OPER_01` de 6/12 a 12/12; en conversaciones de 3 turnos, 0/4 con apertura repetida (en el tercer turno *¿yo recibo la plata?* abre con *«No.»* y el cuerpo exacto, para no repetir *«Tiene sentido…»*). ⛔ Descartados: pedir la apertura *con sus propias palabras* (más variada, pero la ideal baja a 6/12) y sumar *«no hable de lo que la persona teme ni de cómo lo hacen otros»* (peor: nombrar la falla la siembra). Aplica también a la voz, que lee este prompt por RPC. Aprobado por el Director en el chat. 7.994 caracteres.

### v2.5_lo_que_le_queda_oct2026 — Después del fabricante, lo que le queda a usted (8 oct 2026)

La v2.4 quitó la lista sembrada, pero en vivo el motor la seguía armando por su cuenta. Medido con el modelo real (claude-sonnet-4-6, temp 0.65, 4 a 6 muestras por caso, con el fragmento que de verdad recupera cada pregunta): la última frase de la regla pasa a ser el segundo tiempo de FREQ_33 —*«…despacha a la puerta de cada uno. A usted le queda la comisión.»*—. Con `ACTIVO_02` recuperado, la lista de ausencias bajó de 1/4 a 0/4 y *Gano Excel primero* de 2/4 a 0/4. ⛔ **Lo que se probó y NO entra:** una instrucción que nombra las tareas (*«si preguntan si les toca guardar producto, empacar o hacer envíos…»*) arreglaba esa pregunta (0/6) pero sembraba las tareas en *«¿qué pone Gano Excel, qué pone Queswa y qué pongo yo?»* (de 0/4 a 4/6). La pregunta logística se resuelve en el arsenal (`OPER_01`), no en el prompt. 7.928 caracteres.

### v2.4_quien_hace_cada_cosa_oct2026 — La regla sin el ejemplo que la rompía (8 oct 2026)

En la prueba de v2.3, a *«¿Qué pone Gano Excel, qué pone Queswa y qué pongo yo?»* el motor respondió *«Usted no toca producto, no hace envíos y no lleva cuentas»* y *«ese trabajo ocurre solo»*. Las dos salían de este prompt: la regla contra las listas de ausencias traía su propia lista (*«lo que no hay es inventario ni despachos a cargo suyo»*), y *maquinaria de distribución* se definía *«cuando se habla de que funciona sola»*. El modelo copia el ejemplo, no la regla. Ahora la regla da el modelo afirmativo de FREQ_33 (*el fabricante cobra, empaca y despacha a la puerta de cada cliente*), con el fabricante sin nombre para no chocar con *Gano Excel al final*; y *maquinaria* se usa *cuando se habla de que no depende de que usted esté encima*. Aprobado por el Director en el chat. 7.796 caracteres.

### v2.3_recompra_oct2026 — El cliente compra, usted recibe (8 oct 2026)

La misma frase de v5.16 en la regla del diferencial, más la razón en positivo: *«El cliente es quien compra; usted, quien recibe.»* Acompaña al hero nuevo de luiscabrejo.com (commit `a44210f` de ese repo) y a `ACTIVO_02` v2.2 del arsenal. 7.603 caracteres.

### v2.0_lexico_oct2026 — El prompt de la marca personal se pone al día (6 oct 2026)

Desplegado con `actualizar-system-prompt-marca-personal-v1.mjs` (hoy apunta al archivo v2.0) tras la auditoría de luiscabrejo.com aprobada por el Director. La v1.0 (19 mar 2026, 6.503 caracteres) llevaba seis meses sin tocarse: tuteo, *El Tridente EAM* como opción del menú, *Arquitecto*, *vehículo*, *«Ingresos pasivos» → «Flujo sin presencia física»*, *soberanía financiera* como vocabulario, y una llamada a la acción a **El Mapa de Salida**, embudo eliminado en julio cuya URL da 404.

La v2.0 (7.339 caracteres) hereda del prompt único de creatuactivo.com (v5.15) los bloques `<trato>`, `<narrativa>` resumida, el bloque de **léxico** de `<core_behavior>` y el `<constraint_framework>` con `verbatim_lock`; conserva lo propio del tenant (no vende; el punto de entrada es creatuactivo.com; precios y plan no se explican aquí; límite de diez mensajes; no pide WhatsApp). Identidad, la misma línea que la web y la voz: *«Soy Queswa, la inteligencia artificial de CreaTuActivo, la empresa que fundó Luis Cabrejo»*. El menú de apertura pasa a cuatro caminos en usted (quién es Luis · el método · qué se construye · si encaja con su situación), y la señal de avance manda a creatuactivo.com con Queswa en vivo. El lema de Luis se cita literal y atribuido.

