# Changelog — Arsenales Queswa

Historial doctrinal de los arsenales (tenant `creatuactivo_marketing` salvo nota explícita). Extraído del cuerpo de CLAUDE.md a partir del 23 May 2026 para reducir overhead de tokens — un agente nuevo solo necesita la versión *actual* + la *previa*; el historial completo vive aquí.

Cada arsenal vive en `knowledge_base/<nombre>.txt`. Deploy, en un solo comando: `node scripts/desplegar-arsenal.mjs <arsenal>` (`--dry` cuenta sin tocar nada) sube el padre, aparta los fragmentos viejos como `_old`, re-fragmenta con Voyage, clona a `whatsapp` y `dashboard`, verifica y borra los `_old`; si algo falla, deshace. Después, `node scripts/verificar-arsenal-supabase.mjs <arsenal>` (o `--todos`, con `--voyage` y `--sellar`) compara lo desplegado con el `.txt`: cuerpo, título, sello del índice y clones. Lo que vive solo en el Dashboard: `desplegar-arsenal-socio.mjs` y `desplegar-arsenal-ciencia-socio.mjs`. Receta y porqués → [docs/claude/QUESWA.md](../docs/claude/QUESWA.md#updating-queswa-knowledge).

---

## arsenal_inicial

### v6.116 — Centro de Maestría con su nombre completo; el GEN5 sin el fantasma (11 dic 2026)

Pedido del Director: «para mis decisiones, audita y aplica el léxico». Lo resolvió el canon, no una regla nueva.
- **Centro de Maestría.** La regla «Maestría → Multiplicación» es para el tercer paso del método. *Centro de Maestría* es el nombre vivo de la academia de queswa.app (`Dashboard/src/app/centro-de-maestria/CLAUDE.md`, mapa del Director del 5 nov 2026). Los fragmentos que decían «la Maestría» sola ahora la nombran completa: `FREQ_35` (*…y la formación del Centro de Maestría está ahí cuando usted pueda*) y `FREQ_26` (*Y ahí tiene el Centro de Maestría, para su propia formación*). El encabezado `BLOQUE 8: METODOLOGÍA EAM` no se sirve y los IDs `EAM_*` son identificadores: se quedan.
- Mismo día, **arsenal_avanzado v14.12**: `ADV_SIST_03` *De esa parte nos encargamos el Centro de Maestría y yo*. `ADV_VAL_01` pasa de *Eso que le nombraron como ingreso inmediato es el **Bono GEN5**: una comisión…* a *El **Bono GEN5** es una comisión por cada paquete empresarial que se compra en su sistema, hasta la quinta generación.* Así nombra la vía por lo que la mueve (LEXICO_Y_VOZ) y no repite el fantasma para corregirlo. El Índice y la pregunta conservan *ingreso inmediato*, porque así llega la búsqueda.
  - **Medido** (`claude-sonnet-4-6`, canal web, N=3 por variante y pregunta, lote `msgbatch_01DWr9w9U5MfLYGmW3DnVgGE`, unos US$0,15 con la clave de pruebas). A *«Me hablaron del ingreso inmediato. ¿Qué es y cuánto paga?»*: con el texto anterior, Queswa dijo *ingreso inmediato* 3 de 3 veces; con el nuevo, 0 de 3. A *«¿Cómo se calcula el Bono GEN5 por cada paquete?»*: 0 de 3 con los dos textos, y el nuevo nombra el *paquete empresarial* 3 de 3 veces (el anterior, 1 de 3). Las cifras (150 USD en la primera generación, 20 USD de la segunda a la quinta) salieron iguales en las 12 respuestas.
- Mismo día, **arsenal_12_niveles v6.28**: `INV_03` *Formación continua en el Centro de Maestría de queswa.app*.

### v6.115 — Auditoría de léxico: multiplicar, Centro de Mando, respaldo (11 dic 2026)

Aprobado por el Director («hazlo»), con la auditoría de léxico de creatuactivo.com y queswa.app contra `lexico-canonico.json`. Solo palabras; cifras, índices y estructura sin tocar.
- `PERFIL_02` 🔒: *Eso es escalar.* → *Eso es multiplicar.* Dentro del candado; el fragmento ya decía *Las horas no se pueden multiplicar*, así que el remate cierra con la misma palabra. No tiene doble en `src/`. El Concepto Nuclear conserva *el eje es ESCALAR* (Director, 23 sep): es la idea, no la palabra, y no se sirve.
- `FREQ_24`: *en su Dashboard ve cómo va su consumo* → *en su Centro de Mando*.
- `FREQ_10`: *una infraestructura entera ya montada* → *todo un respaldo ya montado*, y *se apoya en esa infraestructura* → *en ese respaldo*.
- Mismo día, **arsenal_avanzado v14.11**: `ADV_TECH_03` *El Dashboard:* → *El Centro de Mando:*; `ADV_SIST_01` *se apalanca en el movimiento del producto* → *se apoya*.
- **arsenal_compensacion**, sin versión nueva ni despliegue: el Concepto Nuclear de la línea 1010 decía *Ganas el diferencial entre precio constructor y precio público*; queda *El socio gana el diferencial entre el precio de distribuidor y el precio público*. El Concepto Nuclear no se sirve; se corrige para quien edite.
- Se queda `RETO_D77` (*usted recibe la infraestructura para tener… su propio negocio digital*): es lo que dice el video, y el Director lo permitió solo para ese fragmento (su Concepto Nuclear lo anota).

### v6.114 — `RETO_D45` y `RETO_D50`: los tres elementos con su nombre de hoy (7 dic 2026)

Aprobado por el Director («a, b y c aprobados, publica»). Eran los dos últimos cuerpos del arsenal que decían *una máquina de ventas* y *una herramienta para multiplicar*, retirados del léxico desde el 26–27 nov.
- `RETO_D50`: *…un fabricante que empaca, despacha y recauda en todo el continente; un asistente en línea, Queswa, que atiende a sus clientes a cualquier hora; y saber qué hacer, que le marca la ruta.*
- `RETO_D45`: *…recibe los tres elementos: un fabricante, un asistente en línea y saber qué hacer.* Misma corrección, con el texto canónico.
- ⚠️ En los dos videos Luis dijo las palabras viejas: el resumen ya no las repite literal. El índice de cada uno no cambia.

### v6.113 — `FREQ_34`: la sede de la 104 y las oficinas de cada país (5 dic 2026)

Aprobado por el Director (*«si despliega los 2…»*).

- **Colombia.** *«Son nueve en el país»* → *«Son nueve abiertas al público»*, y al final, aparte: *«Y en Bogotá está la sede administrativa: Calle 104 # 23-41, Usaquén.»* Es la sede más grande, administrativa y de eventos, sin punto de venta (Director). No entra a la lista de recogida ni a la cuenta de *nueve sedes abiertas al público* de `FREQ_13` y la web, que siguen siendo ciertas. El Director quitó del borrador *la más grande* y *Ahí se hacen los eventos*.
- **Fuera de Colombia, las oficinas del país** (`OFICINAS` en `candados-por-pais.ts`), solo las que publica el sitio oficial de cada uno, verificadas ese día: México (3), Perú (5, una de ellas punto de recogida), Ecuador (6), Panamá (3), Guatemala (2), Bolivia (2), Chile, Costa Rica, Honduras y Brasil (1). Estados Unidos: la sede corporativa de Pomona, *«No es un punto de venta: los pedidos llegan por FedEx a la casa.»* Canadá (oficina virtual), Puerto Rico, República Dominicana y El Salvador (direcciones en conflicto): *«La dirección de la oficina en {país} se la confirma el equipo.»* Fuentes → `docs/investigaciones/resultados/OFICINAS_POR_PAIS_DIC2026.md`.
- **Quien nombra otro país recibe las de ese país** (Director: *«salvo la novedad de que alguien solicite la dirección de la oficina de otro país»*). `paisDeLaPregunta` lee el país que nombra el mensaje —uno solo; con dos, el de quien escribe—, y solo para `FREQ_34`: *«¿es legal en Perú?»* desde Colombia sigue recibiendo Colombia. *USA* cuenta solo en mayúsculas (en minúsculas es el verbo). El motor le pasa el mensaje a `fragmentoPorPais` y a `candadoPorPais`; queswa.app, la pregunta de `consultar_arsenal`. Entra a `prueba-typos.mts` (Perú, línea base 2; México, 3) y a `prueba-credenciales-por-pais.mts`.

**Y el mismo día, las direcciones solo en queswa.app** (Director: *«la dirección debe aplicar en el dashboard de cada distribuidor, no en el WhatsApp ni en Queswa de la web»*; *«retíralo»*, *«aplícalo y despliega»*). El cuerpo no cambia:
- Al prospecto ya no le llegaban (filtro del 27 ago 2026). Ahora tampoco al **socio que escribe por WhatsApp**: el motor retira `FREQ_34` para todos, y el conductor le dicta (2.48s): *«Las direcciones de las oficinas se las doy en queswa.app: pregúntemelo allá y le salen las de su país, o las del país que necesite.»* `detectarSocioPideSede` es más estrecho que el del prospecto (al socio, *¿dónde está mi enlace?* no le pregunta por una sede) y entra a `prueba-typos.mts` (línea base 4).
- **El nodo 2.48 del prospecto, en Estados Unidos:** *«En Estados Unidos, Gano Excel despacha los pedidos por FedEx a la casa. Su código lo abre {socio} con su primer pedido, y ahí mismo acuerdan lo que quiere recibir.»* Allá no hay sede abierta al público, y el texto de siempre decía que *las sedes atienden a quienes llegan con su código*.
- **En la web, el conductor no sabía el país**: `atenderSocio` se llamaba sin él, y el envío (2.47) y las sedes (2.48) salían siempre de Colombia aunque escribieran desde Texas. Ahora recibe `paisDeCodigo(visitorCountry)`; WhatsApp ya le pasaba el del pedido.

### v6.112 — `FREQ_34`: Villavicencio es Av. 40 # 27-37 (5 dic 2026)

Al investigar las oficinas por país, la página de contacto de ganoexcel.com.co daba **Av. 40 # 27-37, Barrio 7 de Agosto** para Villavicencio, y el candado decía *# 20-37*. El Director confirmó la de la página. Corregido en los cuatro lugares que la traían: este fragmento, `OFICINAS_GANO` (`gano-inventario.ts`), las mesas (`mesas.ts`, con su enlace al mapa) y el checkout del Dashboard (`gano-checkout-catalogos.ts`). El Concepto Nuclear anota también que **Neiva no tiene oficina** (Director), aunque la versión móvil del sitio la liste. Las otras ocho coinciden con el sitio.

### v6.111 — Credenciales por país, segundo paso (5 dic 2026)

Aprobado por el Director (*«aplícalo»*; *«los 9, confirma perú y chile y despliega»*). Los cuerpos del `.txt` no cambian: siguen siendo los de Colombia. Lo que cambia es lo que recibe quien está fuera.

- **El modelo ya no lee Colombia fuera de Colombia.** Hasta hoy, cuando un fragmento no se dictaba, el modelo recibía el cuerpo de Colombia aunque escribieran desde Texas o desde Lima. Ahora `fragmentoPorPais` (en `src/lib/candados-por-pais.ts`) cambia el cuerpo y la pregunta de seguimiento de `FREQ_07`, `CRED_04`, `FREQ_33`, `FREQ_39`, `FREQ_05`, `FREQ_40`, `FREQ_36`, `FREQ_13` y `CLIENTE_VIP_01` por su versión del país antes de armar el contexto del motor; el candado dictado (`candadoPorPais`) usa la misma versión. Estados Unidos, con lo verificado en `USA_2026.md`; los demás países, solo lo universal y *«se lo confirma el equipo»*.
- **`FREQ_39` da la sociedad de cada país.** Estados Unidos: **Gano Excel (U.S.A.) Inc.**, EIN 98-0372011 (Secretario de Estado de California, entidad 2440775, activa; el EIN, en el Form 5500 de abril de 2026). Perú (SUNAT) y Chile (SII), consultados en el registro oficial; Ecuador, Bolivia, Panamá, Guatemala, Costa Rica, Canadá y Brasil, en documentos de la empresa o en la página de oficinas de Gano iTouch Panamá. En casi toda Latinoamérica la sociedad local es **Gano iTouch**, y la línea la presenta como *la compañía que distribuye los productos de Gano Excel*. México, El Salvador, República Dominicana, Honduras y Puerto Rico: *«Los datos de la compañía en su país se los confirma el equipo.»* Ya no se le da a nadie de fuera el NIT de Colombia. Fuentes → `docs/investigaciones/resultados/RAZON_SOCIAL_POR_PAIS_DIC2026.md`.
- **El envío dictado** (nodo 2.47) a los demás países: *«Si no, Gano Excel se lo despacha a su dirección.»*, sin transportadora. Hasta hoy a México le salía Servientrega.
- **queswa.app** hace lo mismo en `consultar_arsenal`, con el país de la cuenta del socio (copia en `Dashboard/src/lib/candados-por-pais.ts`).
- **Prueba:** `npx tsx scripts/prueba-credenciales-por-pais.mts` arma cada fragmento como lo guarda el despliegue y comprueba que Colombia no cambie, que a Estados Unidos y a México no les llegue nada de Colombia, que el guardarraíl de negocio no bloquee ningún texto nuevo, la sociedad de los diez países y el envío por país.
- **Sin verificar, y por eso sin nombrar:** cómo se traspasa el código fuera de Colombia (`FREQ_05` no nombra la LLC); el registro sanitario de cada país fuera de Colombia y Estados Unidos.

### v6.110 — `FREQ_21` dice *precio de distribuidor* (5 dic 2026)

Aprobado por el Director: *«que compran al mismo precio mayorista»* → *«que compran al mismo precio de distribuidor»*. Las tres respuestas que se encadenan (`FREQ_21` → `FREQ_22` → `CLIENTE_VIP_01`) nombran el precio igual. Nada más cambia.

### v6.109 — `FREQ_08`, la formación, con el alivio que le faltaba (4 dic 2026)

Aprobado por el Director tras ver el candado servido. Índice y título intactos.

- *«Totalmente. El objetivo es que usted pueda hablar con cualquier persona sin quedarse sin respuestas.»* → *«Hay formación desde el primer día, y su objetivo es uno: que usted hable con cualquier persona con seguridad.»* *Totalmente* no respondía a *¿cómo aprendo?* ni a *¿qué pasa si no sé hacer esto?*, y la doble negación nombraba el miedo.
- *la sección Maestría* → *el Centro de Maestría*, como aparece en queswa.app.
- Nuevo: *«Y no tiene que saberlo todo para empezar: a quienes reciben su enlace los atiendo yo, y a usted le respondo a toda hora, sea una duda de producto o el mensaje que va a enviar.»* El Concepto Nuclear pedía las dos cosas —Queswa atiende a los prospectos y la formación es del socio— y el cuerpo solo decía la segunda. Reemplaza *«Yo estoy a toda hora para el resto — dudas técnicas, usos de producto…»*.

Efecto en la envoltura: el candado ya no abre con una entrada propia (`nucleoTraeSuEntrada`), así que puede llevar una apertura que comente lo que la persona dijo.

### v6.108 — `FREQ_36`, el envío: el mismo texto en el arsenal y en el dictado (4 dic 2026)

Aprobado por el Director tras ver los dos textos. El prospecto casi nunca recibía el del arsenal: en la web y en WhatsApp el conductor dicta el envío (nodo 2.47, `respuestaEnvio`), con el nombre del socio y según el país. Lo que se encontró:

- **El detector reconocía 3 de 10 formas de preguntar.** *¿Cuánto demora en llegar?* —la del propio título—, *¿me lo pueden mandar a Cali?*, *¿llega a Pasto?*, *¿en cuántos días me llega?*, *¿cuánto cobran por enviarlo?* y *¿lo mandan hasta mi casa?* caían al modelo con el cuerpo de Colombia: a quien escribía desde Texas le podía salir Servientrega. Ahora `detectarPreguntaEnvio` reconoce las preguntas por la llegada sin tildes y con letras repetidas, y deja fuera las del pago, la plata, la comisión, un enlace o un mensaje, y el *ya lo envié*. Entra a `prueba-typos.mts` con tres casos (línea base 4, 2 y 5).
- **Ninguno de los dos textos contestaba *¿cuánto vale el envío?***, también del título. Los dos abren ahora con *«La entrega y su costo los acuerda con…»*.
- **El dictado abría con «Eso»** y era una frase de 50 palabras. Ahora son dos párrafos; Colombia lleva el plazo de uno a tres días, y Estados Unidos, *«Si no, Gano Excel lo despacha por FedEx desde California.»*, sin plazo, porque no está verificado.

Fuera de alcance: los otros textos de envío del catálogo y de la confirmación del pedido (`page.tsx`, `catalogo-datos.ts`, `confirmarPedido`) no se tocaron.

### v6.107 — `FREQ_22` con las mismas palabras que sus vecinos (4 dic 2026)

Aprobado por el Director tras ver el cuerpo servido. Solo cambia el cuerpo (índice y título intactos, así que la búsqueda no se mueve):

- *«al mismo precio mayorista que un distribuidor»* → *«al mismo precio que un distribuidor»*: `CLIENTE_VIP_01` y el disparador dicen *precio de distribuidor*, y dos palabras para el mismo precio en turnos seguidos confunden.
- *«sin asumir ninguna responsabilidad comercial»* → *«sin compromiso de distribuidor»*. La propuesta era *«sin ningún compromiso de vender»*; el Director la cambió porque da a entender que el distribuidor vende, y quitó el *ningún*.
- *«el cliente se enfoca en su bienestar y nada más»* → *«el cliente compra porque le gusta el producto»*, la forma de `FREQ_21`, que no lo define por lo que le falta.
- *«Para el sistema, el consumo… cuenta exactamente igual»* → *«En su sistema, el consumo de los dos cuenta igual»*, y la entrada tiene sujeto: *el cliente suele ser la puerta de entrada más natural… con los meses se vuelven distribuidores*.

Fuera de alcance: `FREQ_21` sigue diciendo *precio mayorista*; quedó propuesto alinearlo y el Director no lo ha decidido.

### v6.106 — `CLIENTE_VIP_01` por país, y la cuarta forma de empezar en Estados Unidos (4 dic 2026)

Aprobado por el Director tras ver el cuerpo servido y auditar los documentos de Estados Unidos.

- **`CLIENTE_VIP_01` le dictaba pesos a todo el mundo.** Es un candado, así que el backend lo emite sin modelo, y a quien escribía desde Texas le llegaba el Ganocafé a $147.900 y $110.900. Ahora `candados-por-pais.ts` dicta dos versiones:
  - **A Estados Unidos, en dólares:** el 3-in-1 a $33 al por menor y a $25 con código (`catalogo-usa.ts`). El código se abre con el **Smart Start Pack**, con un primer pedido mínimo de 50 PV.
  - **A los demás países, sin cifras**, porque su precio no está verificado. El precio se lo confirma el equipo.
- **El título se recortó a dos preguntas:** *«Yo solo quiero el producto, no el negocio / ¿Cuánto me ahorro si me registro?»*. Con las seis preguntas, una paráfrasis coloquial encontraba el fragmento primero 1 de 6 veces; con dos, 4 de 6, sin quitarle consultas a `FREQ_21`, `FREQ_22` ni `OBJ_02`.
- **«Lo que eso significa en pesos»** pasa a **«En pesos:»**, por la regla de «esto/eso».
- **La cuarta forma de empezar en Estados Unidos es el Smart Start Pack, con un mínimo de 50 PV**, igual que el Kit de Inicio de Colombia. Las cuatro formas son 50 PV, ESP-1, ESP-2 y ESP-3.
  - Reemplaza la Personalización Propia del 30 nov, que cotizaba $175 sumando la afiliación de $25.
  - **En nuestro contexto, los $25 no se cobran nunca.** Son solo para quien empieza sin productos, y esa opción no se ofrece. Lo confirman los textos oficiales del formulario: ni el Smart Start Pack ni el Plus cobran la afiliación.
  - **La compra mínima para iniciar es de 50 PV en toda América.**
  - La estrategia de los 12 Niveles y el simulador de Estados Unidos siguen con 6 cajas por persona: 102 PV, $150.
  - Cambió en el pin, en las formas de empezar, en el cierre de WhatsApp y en la respuesta del socio a «¿con cuánta plata se arranca?», en los dos repositorios. Fuente: `KIT_US` en `paquetes-usa.ts` y USA_2026.md §1.3.
- **El cierre por WhatsApp le listaba a Estados Unidos los ESP con las cantidades de Colombia** (35, 18 y 7 productos). Ahora lleva las de allá: 40, 19 y 9.
- **Fuera de alcance, sin cambiar:**
  - Cuando el candado no se dicta, el modelo recibe el cuerpo de Colombia, igual que con `FREQ_13`.
  - Los $147.900 también viven en `wa-pedido.ts` y en los archivos de ganocafe.
  - El FAQ del catálogo de Estados Unidos dice «más de 60 países».

### v6.105 — Credenciales por país, primer paso: `FREQ_07` y `FREQ_13` (4 dic 2026)

Auditoría del Director antes de abrir países: siete fragmentos sirven credenciales que solo valen en Colombia (`FREQ_07`, `FREQ_13`, `FREQ_40`, `CRED_04`, `FREQ_33`, `FREQ_39`, `FREQ_05`), y dos son candados que el backend dicta sin modelo: a quien preguntaba «¿es una pirámide?» desde Estados Unidos le llegaban la Ley 1700 y las nueve sedes de Colombia.

- **`FREQ_07`**: título recortado a dos preguntas (*«¿Los productos tienen registro sanitario? / ¿Eso sí sirve o es puro cuento?»*) e índice nuevo, medidos: 2/6 → 5/6 paráfrasis propias primero, sin robar a FREQ_13, CRED_01, CRED_02, CIENCIA_02 ni WHY_PROD_01. El cuerpo abre con *«Sí, y es lo más fácil de comprobar»* (sin el «esto») y deja de nombrar a ACOVEDI: la persona preguntó por los productos, no por la industria. El registro de ejemplo, NSA-0010766-2021, se verificó en los datos abiertos del INVIMA: Gano Excel S.A., vigente hasta 2031, crema no láctea con cacao sin café, o sea el Shoko Rico.
- **`FREQ_13`** (Colombia): ACOVEDI se nombra sin *«el gremio de la venta directa»*, que le pone a la conversación una etiqueta que la persona no trajo. La afiliación se verificó en ganoexcel.com.co («Miembros de ACOVEDI»).
- **`FREQ_13` fuera de Colombia** (`src/lib/candados-por-pais.ts`, lo dicta el backend): sin «Es legal» —donde no hay ley propia ni sello, la frase promete lo que nadie respalda; en Estados Unidos la FTC no aprueba a ninguna empresa—, con la prueba de dónde sale el pago, que es también la de la FTC, y *«Los fabrica Gano Excel desde 1995»*, sin conteo de países (lo prohíbe su Concepto Nuclear). En Estados Unidos, además, la oficina corporativa de Pomona. **La DSA no se cita**: su lista pública de miembros (51 compañías, 4 dic 2026) no incluye a Gano Excel USA, y ganoexcel.us no la menciona. Contexto que el Director pidió conocer: en enero de 2021 el DSSRC (BBB National Programs) remitió a Gano Excel USA a la FTC por publicaciones de distribuidores con declaraciones de enfermedad e ingresos que la empresa no sustentó.
- **El motor detecta el país con `src/lib/paises.ts`**: su tabla propia tomaba todo +1 por Estados Unidos (Canadá, Puerto Rico y República Dominicana recibían precios y candados de allá) y no conocía el +55 (un brasileño caía a Colombia y se le cotizaba en pesos).

Pendiente: el hueco por país en el fragmento y la ficha de cada país (oficinas, registro, ley, gremio), para los cinco fragmentos que compone el modelo y para el Dashboard.

### v6.104 — `FREQ_16`: sin país y sin cifra (4 dic 2026)

El Director, sobre la v6.103: a quien escribe desde Estados Unidos no le sirve un dato de Colombia; o una cifra por país, o el argumento planteado desde otro ángulo, sin decir país. Se eligió el ángulo: *«…la gente no está tomando más café, se está pasando a uno mejor. Piense en cuántas cafeterías de especialidad hay hoy cerca de usted, y cuántas había hace diez años.»* Sirve en los 16 países, no envejece y la persona saca la conclusión sola. La cifra por país se descartó por ahora: el fragmento no sabe el país (tendría que ponerla el backend, como los precios) y solo hay dato sostenible para dos países — Colombia (Nielsen: premium +13,8 % en ventas, primer trimestre de 2025) y Estados Unidos ([National Coffee Association](https://ncausa.org/Newsroom/Specialty-coffee-consumption-hits-14-year-high): 46 % de adultos tomó café de especialidad el día anterior contra 42 % de tradicional, enero de 2025; 48 % contra 41 % en otoño). Los dos datos quedan en el Concepto Nuclear como respaldo. El resto del cuerpo, el índice y la pregunta de seguimiento no cambian.

### v6.103 — `FREQ_16`: el cambio va a pasar igual (4 dic 2026)

El Director rechazó los dos cierres anteriores (*«a cuántos alcanza usted a atender»* y *«cuántas de las personas que usted conoce le compran hoy a usted»*): *«no promovemos la venta. Cuando me contaron del proyecto, entendí que el mercado iba a consumir y que yo me estaba quedando por fuera. Ese es el mensaje que tiene que llegar: que igual va a pasar y que va a seguir creciendo»*. Pidió investigar datos; él recordaba que «cada año un 14 % de personas se pasan a café premium».

**El dato, corregido antes de escribirlo:** el 13,8 % existe, pero es crecimiento de **ventas** del segmento premium en Colombia (Nielsen, primer trimestre de 2025 frente al de 2024, citado por Germán Bahamón, gerente de la Federación Nacional de Cafeteros), no personas que se cambian; el segmento ya es el 11,7 % del mercado, y el café en general creció 2,6 % en volumen en ese trimestre. Fuera de Colombia, las proyecciones para el café de especialidad van de 6 % a 11 % anual hasta 2030 (Grand View Research, Mordor Intelligence) y las del café con hongos de 3 % a 12 %, sin separar el ganoderma: demasiado dispersas para escribirlas como hecho. No hay cifra de crecimiento de Gano Excel con fuente; por eso «nosotros seguimos creciendo» no entra.

**Antes:** *La saturación es un problema real cuando se vende algo de moda o de un solo uso. Nosotros estamos en dos industrias que no funcionan así… Todo eso se consume y se vuelve a pedir, así que la necesidad se renueva sola, sin importar la economía ni cuántos distribuidores haya. La pregunta no es si el mercado se satura; es cuántas de las personas que usted conoce le compran hoy a usted.*

**Ahora:** *Distribuidores hay muchos, es cierto. Pero lo que se mueve es el consumo, y ese no se detiene: en Colombia el café premium es el que más crece. Según Nielsen, sus ventas subieron 13,8 % a comienzos de 2025, mientras el café en general creció menos de 3 %. / La gente no está tomando más café: se está pasando a uno mejor. Y a eso se suma la industria del bienestar, donde están las otras líneas de los 22 productos. / Ese cambio va a pasar con usted o sin usted. Lo que se decide no es si el mercado crece, sino si una parte de ese crecimiento queda a su nombre.*

La regla del Concepto Nuclear *«sin cifras de tamaño de mercado»* pasa a *«una sola cifra, con fuente y fecha»*, y la cifra queda marcada para revisión: envejece. Índice y pregunta de seguimiento sin cambio.

Fuentes: [Portafolio](https://www.portafolio.co/tendencias/sociales/transformacion-del-mercado-cafetero-colombiano-impulsa-el-consumo-premium-482452) · [RTVC Noticias](https://www.rtvcnoticias.com/economia/sectores/consumo-de-cafe-en-colombia-impulsa-la-tendencia-del-cafe-premium) · [Agronegocios](https://www.agronegocios.co/agricultura/consumo-interno-de-cafe-4272357) · [Grand View Research](https://www.grandviewresearch.com/press-release/us-specialty-coffee-market-analysis) · [Mordor Intelligence](https://www.mordorintelligence.com/industry-reports/specialty-coffee-market).

### v6.102 — `FREQ_16`: el cierre dice qué parte del mercado ya es suya (4 dic 2026)

El Director, al leer la respuesta a «eso ya está muy quemado»: *«a cuántos alcanza usted a atender»* no se entendía; la idea es qué porcentaje de ese mercado tiene usted hoy, y ni él la había captado. Ahora: *«La pregunta no es si el mercado se satura; es cuántas de las personas que usted conoce le compran hoy a usted.»* El resto del cuerpo se conserva (prefirió la versión vigente a una reescritura que entraba por la propiedad del cliente). Índice sin cambio.

### v6.101 — cinco índices medidos, sin cambio de copy (4 dic 2026)

El Director aprobó en el chat («apruebo») las propuestas que salieron de los pendientes de la auditoría del 3 dic. Ningún cuerpo cambia: cambia cuándo se encuentra cada fragmento. Todo se midió en laboratorio contra el corpus real del tenant `whatsapp` con paráfrasis nuevas (nunca el disparador literal) y con consultas de guardia que deben seguir cayendo en su fragmento.

| Fragmento | Cambio | Propias en puesto 1 | Roba de guardia |
|---|---|---|---|
| `FREQ_16` | índice: *El mercado ya está saturado de distribuidores, ya hay demasiada gente vendiendo esto, llegué tarde, ya no queda mercado para mí.* (antes *…ya hay mucha gente en esto, no llegué tarde, queda mercado por atender.*) | 5/6 → 6/6 | 1/7 → 0/7 |
| `PERFIL_01` | título de siete preguntas a dos: *¿Esto es para alguien como yo? / Yo no sé vender*; índice igual | 4/6 → 6/6 | 1/6 → 1/6 |
| `FREQ_33` | índice sin las preguntas de inventario (son de `LOCAL_01`): *Mis clientes me compran a mí o a la empresa, y quién les despacha. Quién le cobra al cliente, quién paga el envío, si yo tengo que entregarles el producto o llevarles el pedido.* | 5/6 → 6/6 | 0/6 → 0/6 |
| `DUDAS_01` | índice en frase: *Tengo muchas dudas con esto. No estoy seguro, no me termina de convencer, no sé si meterme, me genera desconfianza y tengo mis reservas; déjeme pensarlo.* | 1/6 → 3/6 | 0/5 → 0/5 |
| `EMPRESA_DIGITAL_01` | se quita *«Para quien oyó el término y quiere que se lo aterricen»* | 6/6 → 6/6 | 0/4 → 0/4 |

- `FREQ_16` deja de ser segundo en *«yo tengo que entregarle el café a la gente»* (puesto 2 → 11) y gana *«ya hay demasiados distribuidores»*.
- `PERFIL_01` gana *«soy muy tímido para esto»* y *«yo no sirvo para vender»*; esta la ganaba `EAM_03` por un pelo (0,564 contra 0,548) y el Director decidió que la responda `PERFIL_01`, porque es la pregunta de autoeficacia. La única guardia que sigue robando, *«y esto cómo es que funciona»*, es un empate de dos índices débiles (0,514 contra 0,505 de `WHY_02`); en producción esa pregunta la dictan los patrones y el webhook.
- `FREQ_33`: en *«no tengo que guardar producto en la casa»* baja del puesto 4 al 44.
- `DUDAS_01`: la protección real es la puerta de `PUERTAS_INICIAL`, que desde hoy reconoce también *no me termina de convencer*, *no estoy convencido*, *me da desconfianza*, *no me da confianza*, *no me cuadra* y *estoy indeciso* (medidas: sin puerta caían en `OBJ_01` y `TECNOLOGIA_01` con cualquier índice). La puerta de `WHY_05` suma *qué saco yo*, *en qué me beneficia*, *qué me deja* y *por qué me convendría*. Las tres entran a `prueba-typos.mts` con su tope medido (8, 4 y 3).

**No se tocaron**, con medición: `WHY_01` (la frase «para quien está midiendo si es algo serio» carga señal: sin ella *«esto es serio»* cae del puesto 1 al 43), `WHY_02` (vector débil, 1/6 en todas las variantes, pero 20 de los 24 «cómo funciona» del mes salieron dictados), `WHY_05` (el índice actual gana más que tres alternativas) y los cuatro fragmentos sin pregunta de seguimiento (`SOLICITUD_01`, `LOCAL_01`, `POCA_GENTE_01`, `TECNOLOGIA_01`: textos dictados por puerta, aprobados el 23 nov).

**Hallazgo del tráfico, resuelto en el motor** (sin cambio de copy): el «atractor» `FREQ_16` no existía como pregunta. Sus doce apariciones reales del mes fueron «Ok», «Si por favor», «Gracias», una dirección y mensajes reenviados de otros bots; en 30 días, 47 de los 117 mensajes distintos que fueron a vector eran acuses de ese tipo, con el mismo coseno que una pregunta real (mediana ~0,50: un piso no los separa). Desde hoy un acuse o una aceptación sin pregunta del bot pendiente no busca fragmentos (`search_method = acuse_sin_busqueda`), como ya pasaba con la negación pelada.

Desplegado en los tres tenants sin ventana y verificado contra el `.txt`.

### v6.100 — `CRED_04`: el índice dice el miedo a perder la plata (3 dic 2026)

Salió de la auditoría del arsenal, de sus encabezados y de la infraestructura hasta Voyage; el Director aprobó las siete propuestas en el chat («avanza con las propuestas»). Solo cambia el `[Índice]`: cuerpo, título y pregunta de seguimiento quedan iguales, así que lo que Queswa dice no cambia; cambia cuándo lo encuentra.

- **Antes:** *Qué pasa si pierdo la plata que puse. Qué garantía hay, qué recibo a cambio del dinero, quién responde si esto no funciona.* Con tres paráfrasis coloquiales ganaba 0 de 3: *«y si meto la plata y no pasa nada»* caía en `WHY_04` y *«me da miedo quedar sin ese dinero»* en `FREQ_28`. Por coseno entre los vectores guardados era el par más parecido de todo el arsenal (0,836 con `WHY_04`): *qué recibo a cambio del dinero* es la pregunta del dinero, no la del miedo.
- **Ahora:** *Me da miedo perder la plata, es un riesgo meter mi dinero aquí. Y si pierdo lo que invertí, si no me funciona y me quedo sin nada, qué garantía tengo y quién me responde.* En laboratorio contra el corpus real del tenant `whatsapp` (seis paráfrasis propias y ocho de guardia que deben seguir cayendo en `WHY_04`, `OBJ_02`, `FREQ_17`, `FREQ_13` y `FREQ_03`), de cuatro candidatos fue el único que ganó 5 de 6 propias en el puesto 1 sin robar ninguna de guardia (los otros tres: 0/6, 3/6 y 1/6). Ya desplegado, en el tenant vivo: 4 de 5 paráfrasis en el puesto 1; *«y si esto se cae y pierdo lo que puse»* queda segunda detrás de `COMP_BIN_09`, como en el laboratorio, y *«de dónde sale el dinero»* y *«es mucha plata, no me alcanza»* siguen en `WHY_04` y `OBJ_02`.

Desplegado en los tres tenants con `desplegar-arsenal.mjs` (sin ventana) y comprobado contra el `.txt` con el verificador nuevo (los 92 vectores corresponden al índice actual). Baterías de salud, negocio y clasificador (65/65) en verde.

### Mantenimiento del archivo, sin cambio de copy (3 dic 2026)

**La cabecera volvió a su regla.** Narraba 21 versiones (la regla del propio archivo son la actual y las dos previas) y la doctrina de julio nombraba lo retirado —*la gente*, *registrado*, *profesionales de la salud*, *normalmente Colombia*, la formulación vieja del villano y la regla del primer contacto para «empresa digital»—, que es justo lo que la cabecera no debe hacer: es lo primero que lee el próximo agente, de ahí saca el vocabulario que cree vigente, y escribir la frase que se quiere evitar la dicta. Quedan v6.100, v6.99 y v6.98; los párrafos de v6.77, v6.75 y v6.74 ya estaban aquí.

**Quince `[Concepto Nuclear]` quedaron en presente.** El Concepto Nuclear es doctrina para quien edita —no se indexa ni se sirve— y era el 52 % del archivo; quince traían historial fechado («v6.38 (13 sep 2026): el cierre decía…», «estuvo desplegado», «vivió en WHY_02 hasta la v6.37») que obligaba a leer la decisión vieja antes que la vigente. La regla vigente se conservó en cada uno; lo retirado queda abajo, verbatim, por si alguien necesita la fecha. Tres se reescribieron enteros (`WHY_01`, `WHY_02`, `EMPRESA_DIGITAL_01`) y doce con recortes puntuales. En `FREQ_33` se corrigió además una afirmación vencida —decía que no existía un fragmento de inventario aparte, y `LOCAL_01` existe desde el 23 nov 2026— y se anotó el resultado de la medición.

<details><summary>Los quince textos anteriores, verbatim</summary>

**WHY_01** (hasta la v6.99):

**[Concepto Nuclear]:** Quien pregunta «¿qué es CreaTuActivo?» está **midiendo legitimidad**, no pidiendo un diagnóstico de su vida. Se responde con la palabra llana —**empresa de tecnología**, la misma que usó Nubank («somos una empresa de tecnología… no un banco»)— y sola en su línea. El **por qué existimos** se cuenta como **creencia sobre la vida de las personas**, en la forma de Nu (David Vélez): se nombra el ciclo y se absuelve. ⚠️ **En tercera persona y universal** —*nadie*, *las personas*—, nunca como diagnóstico de la vida de quien pregunta. ⛔ **La creencia NO lleva un juicio de CANTIDAD** (*«y recibir tan poco a cambio»*, descartada): el remate de `STORY_03` existe justo para cerrar esa salida. ⛔ Y **sin *absoluto*** (que sí dice Nu): aquí sería una promesa. **v6.36 (13 sep 2026) — la sencillez se modela en el texto.** La versión anterior tenía cuatro párrafos: la tesis con el cobro en la primera línea, el credo, la deuda y los tres elementos completos —que `WHY_02` vuelve a dar enteros en el turno siguiente—. El Director la retiró por **carga cognitiva**: *si queremos que la gente vea que es sencillo, los primeros que tienen que hacer las cosas sencillas somos nosotros, y eso incluye cómo lo decimos*. Se reescribió como la escribiría Vélez, en la misma forma del perfil del WABA y de la apertura del canal: *«hicimos sencillo lo que antes era complicado»* es la columna del 26 ago en una frase; el sustantivo completo **sí** se queda aquí —quien pregunta *qué es exactamente* merece la categoría—; *«lo maneja todo desde el celular»* es la prueba de sencillez como hecho. **Lo que salió, a propósito:** *«cobra cada vez que mueve producto»* en la primera línea —el origen del dinero, la silueta que el 5 sep costó 2 de 4 personas—; *«no es culpa de nadie… saldar esa deuda»*, que sobrevive en la Home; los tres elementos ensamblados, que son de `WHY_02`; y *«con Ganoderma»*. Gano Excel queda como **estatus, nunca alegato**, en una línea. **v6.59 (28 sep 2026, Director) — los 3 elementos se NOMBRAN, no se listan.** Salió el marco anterior al 27 sep: la categoría del producto (llega con la oferta de productos, como en `WHY_02`) y las tres frases cortas de las dos acciones, que desde el criterio de `WHY_02` v6.52 responden qué HACE la persona y viven solo en `EAM_01`. En su lugar, *«Usted recibe los 3 elementos en una sola aplicación»*: nombra el entregable sin enumerarlo, para no deshacer la decisión del 13 sep —`WHY_02` los da completos, y ahora con su video, en el turno siguiente—. ⚠️ **No volver a listarlos aquí**: el Director eligió esta forma precisamente frente a la que los listaba. *«Tener su propia empresa de distribución»*: la frase trata de propiedad → *empresa* (regla del 10 sep), y **sin «moderna»**, que dice `WHY_02` en el turno siguiente (una vez por conversación). El «3» en número (Director). Gano Excel cierra como el fabricante, con sus credenciales. Registro: sustantivos que se ven y verbos llanos; **nada de anunciar la propia franqueza**. Cierra con pregunta única hacia `WHY_02`. Historia: reescrito el 9 sep con el Director (v6.29), el credo desde adentro el 10 sep (v6.31). **v6.85 (1 nov 2026, Director) — el nombre se explica solo:** a «¿qué es CreaTuActivo?» se responde con lo que dice el nombre, *crear su propio activo*, definido en la misma frase (*una empresa de distribución que no depende de su presencia*) para que nunca quede suelto — la misma forma del H1 de la Home. ⚠️ **«Presencia», no «estar encima»:** «estar encima» es el dolor del empresario y le habla poco al empleado, cuyo miedo es otra jornada; «presencia» cubre a los dos. «Encima» se conserva solo donde la respuesta es para empresarios o independientes (`PERFIL_02`, `ADV_OBJ_02`).

**WHY_02** (hasta la v6.99):

**[Concepto Nuclear]:** ⭐ **v6.94 (26 nov 2026, Director) — la primera línea es la de la Presentación (5.0):** *usted es dueño de un sistema de distribución que cabe en su celular* + *no construye las piezas: se apoya en tres que ya existen*. «Empresa» no tenía calado (se confundía con local y empleados, o con «trabajarle a otro»), y «que cabe en su celular» paga «moderno» con un hecho y hace de envase de los tres. Lo que sigue abajo sobre la forma anterior es historia. La pregunta literal es «cómo funciona»; la real es **«¿cómo voy yo? ¿cómo se gana?»**, y debajo está la sospecha de que un ingreso que no dependa de su presencia es imposible. Se desarma **mostrando la máquina armada**: la primera línea nombra el obstáculo con su precio —una empresa de distribución moderna necesita tres elementos que, armados por su cuenta, le costarían millones— y lo nuevo va de último: los recibe en una sola aplicación. Cada elemento se dice por lo que HACE, en presencias. ⚠️ **El obstáculo lleva precio, no jerga** (Director, 29 oct 2026): *eliminan la fricción de montarla* era vocabulario de startups y no pasaba el test de la abuela; *le costarían millones* es algo que la persona ya siente. Es la misma línea de la Presentación (pantalla 5) y del video v7, donde la analogía de Uber va delante; aquí no, porque la analogía es de la voz del socio y del video. ⚠️ **«Moderna» insinúa lo de antes sin nombrarlo**, y los tres elementos lo pagan en el acto; no se le suma otro adjetivo de novedad. ⚠️ **La forma es una sola: *empresa de distribución moderna*** (Director, 28 sep 2026) — la misma de `EMPRESA_DIGITAL_01`, del video y del pitch deck. El adjetivo va al final, donde cae el acento, y deja entero el sinónimo *empresa de distribución*. *Distribución moderna* nunca queda sola ni partida en un título: es la jerga del canal de supermercados. ⚠️ **El fabricante va sin nombre hasta la última línea** (Director, 25 sep 2026): quien lee el nombre arriba clasifica el negocio antes de entender la lógica y deja de leer. **No se omite** —ocultarlo deja peor impresión que decirlo (PNAS 2016)—: llega al final, en su mejor papel, el de quien paga las comisiones, con sus credenciales como estatus. ⚠️ **La tecnología se demuestra**: *esta conversación es una muestra*. La IA no se nombra como etiqueta. ⚠️ **La propiedad es la tesis del párrafo del dinero**: cada cliente que llega por el enlace queda a nombre del socio —el vínculo es permanente, confirmado por el Director— y **por eso** cada recompra le deja un porcentaje. El pago se nombra por su REPETICIÓN, sin plazo, duración ni cifra; la permanencia se dice del cliente, nunca del pago. ⚠️ **El crecimiento se dice abiertamente**: quien quiere distribuir recibe las mismas herramientas y hace lo mismo que el socio. La red no se esconde en la respuesta que explica cómo funciona. ⚠️ El dinero va **después** de los tres elementos: una versión que ponía su origen en la segunda línea perdió a dos de cuatro personas (5 sep 2026). ⭐ **v6.96 (27 nov 2026, Director) — los tres son *un fabricante · un asistente en línea · saber qué hacer*, los del video «Cómo funciona» v8.** «Asistente», en masculino. El 2 enseña el modelo y explica los productos: no se escribe como el lugar donde se compra, que lo sesga a vender producto. El 3 es el canon del 9 oct, y su mecanismo es el siguiente paso de cada día. Historia → CHANGELOG. ⚠️ **El tercer elemento es SABER QUÉ HACER, y la aplicación es el ENVASE de los tres** (Director, 9 oct 2026; vigente otra vez desde el 27 nov — reemplaza a *su aplicación personalizada* del 27 sep; investigación → ENCUADRE_CLIMAX_TRES_ELEMENTOS_OCT2026.md). Los tres elementos son FUNCIONES —fabricar · atender · saber qué hacer— y así se deshace la circularidad que tenía el candado: la aplicación era a la vez el elemento 3 y el envase («recibe en una sola aplicación… 3. su aplicación personalizada»). La decisión del 27 sep no se revierte, se amplifica: la aplicación sube de rango — deja de ser ⅓ de la oferta y pasa a ser donde llegan las tres, con nombre en `WHY_APP_02` (queswa.app) y en el clímax de la Presentación. Y *saber qué hacer* ataca la pregunta de fondo del prospecto —¿seré capaz?—, que es la palanca más fuerte de la intención de emprender (control percibido, β=0,39, meta-análisis TPB 2025). Las dos acciones siguen respondiendo qué HACE — viven en `EAM_01`, no aquí. La imagen es Waze y se queda en MECANISMO: *le marco el siguiente paso* — nunca *lo llevo a donde quiere estar* (voz de coach, vetada en el pitch deck el 24 sep; y prometer la llegada es la promesa de ingreso con otra ropa). Es cierta hoy: en Ajustes de Cuenta el socio escribe sus referencias y Queswa lo guía con ellas. ⚠️ El envío se presenta en el elemento 2 —*usted envía a quien quiera*—, para que el párrafo de la propiedad («cada cliente que llega por su enlace») lo reciba ya explicado. ⏳ La categoría del producto no se nombra aquí; llega con la oferta de productos. ⛔ La pregunta de cierre no se toca: el conductor reconoce el «sí» por *«estrategia con la que se construye»* y con ella dicta NIVELES_01. ⚠️ Si cambia el arranque, se actualiza la firma `como_funciona` de `queswa-bitacora.ts`. ⚠️ **v6.85 (1 nov 2026, Director) — el activo, nombrado DESPUÉS de su causa:** *«Eso es un activo: sigue produciendo aunque usted no esté presente.»* cierra el párrafo de la propiedad, la misma línea de la Presentación (pantalla 5), del video y de la Home. Va detrás de la recompra porque la causa es lo que la separa de «ingreso pasivo»; nombrada sola sería una promesa. Historia de las versiones anteriores → CHANGELOG. ⭐ **v6.98 (28 nov 2026, Director) — como el video v16 y la Presentación v24:** el enlace se presenta en el elemento 2 (sin él, «cada cliente que llega por su enlace» nombraba algo que nunca apareció); Waze, que es lo conocido, va delante, y lo nuevo —el paso también para quien inicie con usted— cae al final; la acumulación va DESPUÉS del activo, porque la diferencia es la propiedad y sumarse es la ventaja que le sigue (la 5.3); y quien distribuye recibe *los mismos tres elementos* (la 8.1), no «herramientas», que nombra a cada uno de los tres.

**WHY_03** (hasta la v6.99):

**[Concepto Nuclear]:** ⚠️ **Es para quien vive de un SALARIO** — su villano son las decisiones que se toman en otra oficina. A quien tiene negocio propio le responde **FREQ_10**, con otro villano: los costos que se comen el margen. Ponerle a un independiente el recorte y la reestructuración le dice que no lo estamos escuchando. ⚠️ **Se responde por upgrade, no por miedo:** a quien dice que gana bien no se le diagnostica fragilidad —se defiende y se acabó la conversación—; se le dice que ganar bien es lo que lo pone en posición de construir en vez de solo cubrir el mes. ⚠️ **El riesgo es que lo detengan a él, no que él se detenga** (Director, 8 ago 2026): hacerlo imaginar que él mismo frena le pide algo que no piensa hacer, descarta el escenario y con él la respuesta entera. Lo que sí le pesa es la **inestabilidad por variables que no controla**. ⚠️ El riesgo se nombra **del salario**, nunca de su vida: un veredicto sobre cómo vive le da permiso para defenderse en vez de escuchar. ⚠️ **El remate de la analogía es la petición, no el pago** — el día que le piden la casa se va, y no hizo nada mal: simplemente no era suya. Eso prepara el pago de la respuesta, que *nadie le puede pedir de vuelta* el sistema. ⚠️ **El horizonte temporal se omite:** nombrarlo refuerza que la ganancia es lejana, que es lo que más frena a este perfil. ⚠️ La **herencia** va en una palabra; la respuesta completa es FREQ_05. ⚠️ Registro de finanzas (*riesgo · activos · ensamblar*). **v6.38 (13 sep 2026):** el cierre decía *«que nadie le puede pedir de vuelta, y que se convierte en un activo heredable»* — el activo sin su causa, y la durabilidad fuera de `FREQ_05`, su única casa. Ahora: *«le permite ser dueño de un activo: no requiere de que usted esté encima para generar»*, la frase del Director. **v6.86 (2 nov 2026):** → *«…sigue produciendo aunque usted no esté presente»*: esta respuesta es para quien vive de un salario, y «estar encima» es el dolor del empresario. ⏳ La apertura *«Precisamente porque ya tiene un buen ingreso»* sigue siendo la forma de rebatir que el protocolo OBJ prohíbe; se registró y no se tocó.

**WHY_04** (hasta la v6.99):

**[Concepto Nuclear]:** Responde la **transacción**, no el modelo: qué se vende, a quién, quién paga y cuándo llega. **NO confundir con WHY_02** (que explica el modelo completo: apalancamiento, ecuación, ciclo y reparto del trabajo) **ni con arsenal_compensacion** (que da las cifras del plan). El desglose *al detal / paquetes empresariales* vive AQUÍ y por eso WHY_02 dice "el producto que se mueve por su sistema" sin desglosar — las dos son botones de la apertura de WhatsApp y antes se pisaban casi frase por frase. ⚠️ Gano Excel va al FINAL y como **quien consigna**, nunca como la fuente: el dinero sale del producto que se vende por el sistema del prospecto (invertir ese orden dispara el fantasma del multinivel). ⚠️ El candado de confianza se **afirma**: se dice de dónde sale el producto y a dónde llega la plata. Negar el fantasma lo invoca, así que el trabajo lo hace el ancla física del último párrafo: fábrica → dirección, empresa de 30 años → su banco. ⚠️ **v6.41 (21 sep 2026) — la pregunta de cierre promete lo que de verdad llega.** Cerraba con *«¿Le muestro cómo se ve en números?»* desde antes del 3 sep, cuando el «sí» entregaba el ejemplo de clientes con cifras. Ese día el ejemplo se reemplazó por el APALANCAMIENTO (sin cifra, a propósito: el número vive en la estrategia) y la pregunta no se cambió con él: la persona decía «sí», no veía un solo número y tenía que decir «sí» otra vez (prospecto del 20 sep 2026, turnos 3 a 5). Ahora la pregunta nombra lo que el apalancamiento responde —cómo crece el porcentaje sin conseguir a todos los clientes uno mismo—, con el mismo principio que el 6 sep se aplicó a WHY_02. El «sí» lo reconoce `_ofrecioEjemplo` (`route.ts`) por *«cómo crece ese porcentaje»*.

**EMPRESA_DIGITAL_01** (hasta la v6.99):

**[Concepto Nuclear]:** ⭐ **v6.94 (26 nov 2026, Director):** se responde con el canónico, **sistema de distribución**, y «moderno» se paga con el celular; la forma anterior de abajo es historia. Quien pregunta esto oyó el término en otra parte: se **aterriza, se traduce al canónico y se sigue**. ⚠️ *Empresa digital* no es vocabulario nuestro y no se enseña — la información de este negocio se duplica como en una franquicia, así que el término que le enseñemos hoy es el que él le va a enseñar mañana al que entre con él. Aquí se responde con **empresa de distribución moderna** (Director, 28 sep 2026: la forma única, la misma de `WHY_02` y del video), con el puente a *sistema de distribución* en la misma línea para que el vocabulario duplicable no se parta —las dos se construyen igual, así que la equivalencia se ve—; «moderna» se paga dos frases después con hechos —cabe en el celular, atención a toda hora—, y *distribución moderna* nunca queda sola ni partida en un título (jerga de supermercados). Arco: contraste con el negocio de siempre → quién asume esa carga → por qué es moderna y de quién queda el cliente → el banco. ⚠️ **El fabricante va sin nombre hasta el final, donde aparece como quien liquida** (patrón WHY_02 v6.48). ⚠️ Se enumeran **presencias, no ausencias**: *arriendo, nómina, inventario, transporte* son cosas que ya existen en la cabeza del lector y se transfieren en una frase; una lista de lo que aquí no hay lo obliga a construir cada cosa para después borrarla. ⚠️ El anclaje es el **objeto físico y la cuenta bancaria**: sin producto que sale de una fábrica y llega a una casa, el negocio queda del lado de lo intangible, que es el patrón que el prospecto lee como fraude. ⚠️ **Quien factura es Gano Excel**; el usuario recibe comisiones. Atribuirle a él la facturación es falso, y en Colombia lo que se le afirma al consumidor obliga a la empresa.

**VS_01** (hasta la v6.99):

**[Concepto Nuclear]:** La diferencia es **qué queda a su nombre**, no la logística — esa el dropshipping también la resuelve, y decir que ahí está el diferencial invita al «entonces lo hago directo» (investigación de naming, 25 sep 2026: el dropshipper paga un anuncio por cada venta y el cliente no es suyo; y los riesgos de contenedor y aduana que esta respuesta enumeraba eran de Amazon FBA, no del dropshipping). Se abre **validando el método**: quien pregunta esto muchas veces ya lo intentó, y decirle que se equivocó lo pone a defenderse antes de escuchar. ⚠️ El costo del otro modelo se dice con **presencias concretas** —el anuncio por cada venta, arrancar de cero cada mes—, nunca con una etiqueta ni hablando mal de nadie. ⛔ **El término va SIEMPRE en forma de contraste que el guardarraíl acepta** (*comparado con el dropshipping*, *la diferencia con el dropshipping*): `detectarModeloInventado` corre sobre toda salida sin mirar si la persona trajo la palabra, y una oración que abra *«En dropshipping usted…»* se reemplaza por la correctiva — así estuvo el cuerpo viejo de esta respuesta, y cuando el modelo lo calcaba, la persona recibía la correctiva en vez de la comparación. ⚠️ **El fabricante va sin nombre** (patrón WHY_02 v6.48): quien compara modelos es quien más rápido clasifica al leer la marca. ⚠️ La permanencia se dice del CLIENTE (queda a su nombre — hecho verificado: el vínculo no puede cambiarse), nunca del pago. ⚠️ Cierra en **propiedad**: lo suyo es el sistema.

**FREQ_33** (hasta la v6.99):

**[Concepto Nuclear]:** Responde el **alivio operativo**, que antes solo existía como una cláusula de paso en WHY_02. Quien pregunta esto se imagina cargando cajas y persiguiendo pagos —la imagen del vendedor de catálogo— y lo que lo desarma es saber **quién hace cada cosa**. ⚠️ **Se dice en afirmativo:** la empresa cobra, empaca y despacha. Enumerar lo que él NO hace le mete en la cabeza las tres tareas para después tacharlas. ⚠️ **Las vías de compra son verificables** y por eso convencen: las nueve oficinas, con su dirección, están en FREQ_34; los teléfonos de Gano viven solo para el socio (`arsenal_socio`, GANO_CONTACTO_01). El acceso de los clientes a queswa.app para hacer su pedido está vigente (Director, 25 ago 2026). ⚠️ **La fidelización se nombra por lo que el cliente RECIBE y por lo que el dueño DEJA de hacer:** promociones, beneficios del código y recordatorio de compra, *sin que usted les escriba*. Ese *sin que usted les escriba* es el valor entero; el mecanismo interno no le interesa a quien pregunta. ⚠️ **El plazo del recordatorio no se escribe aquí** — son cinco meses y viven en `COMP_VIP_01`; quien pregunta por el alivio operativo no necesita el calendario. ⚠️ **La tarifa de envío va como la dijo el Director** —*vale lo mismo si pide un producto o si pide veinticinco*—; el envío gratis es eventual, así que no se promete. ⚠️ **El envío lo paga QUIEN COMPRA, dentro de su propio pedido** (hecho confirmado por el Director, 27 sep 2026; copy aprobado en el chat) — la auditoría del guion del video encontró que la binaria *«¿quién paga el envío, el cliente o yo?»* recibía una evasiva compuesta. Aquí vive también el destino de *«¿tengo que guardar producto en la casa?»* y *«¿cómo es la vuelta del despacho?»*: no existe (ni hace falta) un fragmento de inventario aparte — este es el alivio operativo, y mandarlas a los INV_* del 12 Niveles les metía el paquete y la recompra que nadie preguntó. ⚠️ «Su Dashboard» → **su aplicación personalizada** (criterio v6.54: el nombre interno no se enseña). ⚠️ **El título se recortó de seis preguntas a dos** (v6.55): con seis, la señal se repartía tanto que la paráfrasis negada de la auditoría empataba a 0.50 con FREQ_25 e INV_05 aunque estuviera LITERAL en el índice; con dos, ganó a 0.506–0.699. Es el mismo lever de INV_00/EAM_01 — las preguntas retiradas del título viven como oraciones del índice. ⚠️ **La pregunta de cierre engancha el pin del motor** (`cuánto se mueve con`), cuyo ejemplo por defecto es el de renta — el que corresponde a un sistema de puros clientes. No se reescribe a la ligera.

**FREQ_38** (hasta la v6.99):

**[Concepto Nuclear]:** La disponibilidad dicha como HECHO del mecanismo, sin adjetivos. Nace de la auditoría del guion del video «Cómo funciona» (27 sep 2026): *«¿y si un cliente escribe a las 2 am usted le responde?»* caía en el candado de `FREQ_37` —que en el canal se emite literal, sin que el modelo vea el turno— y la persona recibía el vínculo del cliente en vez de la disponibilidad. La respuesta es corta a propósito (la consulta domina la señal — lección `FAQ_05`) y **sin candado**: no hay cifra ni frase legal que proteger, y el modelo puede acomodarla al hilo. ⚠️ La segunda línea le devuelve la escena al dueño y dice **su aplicación** (criterio v6.54: el nombre interno no se enseña). ⚠️ Se dice *recibe respuesta*, nunca lo que esa respuesta logra — la disponibilidad es mecanismo, el resultado sería promesa. Cierra hacia `FREQ_37`: de la atención a la propiedad, que es la continuación natural. Copy aprobado por el Director en el chat (27 sep 2026). Índice medido contra los rivales de producción antes de desplegar: gana sus paráfrasis (0.536–0.741) sin robarle a `FREQ_37` —las suyas re-medidas—, a `WHY_APP_01`, a `FREQ_09` ni a `FREQ_33`; *«¿usted es la misma IA que atiende a mis clientes?»* migra aquí desde FREQ_37, y es mejor casa: la palabra de la persona es *atiende*.

**WHY_05** (hasta la v6.99):

**[Concepto Nuclear]:** Es la persona que VALIDA (Director, 24 ago 2026): se le responde la pregunta y no se le habla de dudas que no manifestó. La razón se dice en frío, sin perfil: el ingreso depende de variables que la persona no controla —tres ejemplos concretos que cubren empleo, negocio e informalidad sin atribuir ninguno— y, cuando llega, ya tiene dueño (el villano de STORY_03, en una sola frase). El sistema es *un plan para eso*: un ingreso que corre en paralelo a lo suyo y sale del consumo que se repite en su sistema —clientes y distribuidores—. ⚠️ El ingreso se nombra por su relación con lo que la persona ya tiene: **corre en paralelo**. WHY_03 usa el mismo marco, y las dos se refuerzan. Registro del upgrade, no del rescate. Sin cifra, sin plazo. ⚠️ Desde v6.96 (27 nov 2026) la lista dice **un asistente en línea** y **saber qué hacer**, como `WHY_02` y el video v8. Waze en MECANISMO: marca la ruta, nunca «lo lleva». Cierra proponiendo el paso natural; si ya lo vio, el cierre se adapta. AUTOSUFICIENTE. **v6.38 (13 sep 2026) — el orden del uno a uno del Director:** credo → los tres elementos ensamblados con nombre (fabricante · yo · metodología) → el activo. Aquí entra **maquinaria de distribución** por primera vez en un arsenal: como eco de *sistema* en la frase anterior, donde la regla la pone —cuando la frase trata de que funciona sola—, nunca en su lugar. *«Le permite ser dueño de un activo»* es la frase del Director; la causa (el consumo que se repite entre sus clientes y sus distribuidores) va en la frase siguiente, que es lo que la separa de una promesa. Salieron *«un sistema de distribución es la manera de recuperar ese control»* y las dos acciones: las dijo la apertura y las entrega `EAM_01`; esta respuesta contesta *por qué*, no *qué hago*.

**FREQ_10** (hasta la v6.99):

**[Concepto Nuclear]:** La diferencia es la **asimetría**: quién asume el riesgo y de qué tamaño es la recompensa. En el negocio tradicional el dueño arriesga sus ahorros y **vender no significa ganar** — primero se cubren los costos. Aquí esos costos de operación son de Gano Excel, así que la ganancia es directa: un porcentaje de lo que se mueve por su sistema. ⚠️ **CUMPLIMIENTO — la recompensa se nombra por su REPETICIÓN, no por su duración:** *el cliente que nota la diferencia vuelve a comprar, y esa recompra es la que le sostiene el ingreso*. Atribuirle al pago una duración garantizada es una promesa de ingreso — Meta la sanciona en el sistema y en Colombia el Estatuto del Consumidor la vuelve exigible a la empresa. La durabilidad tiene su casa en **FREQ_05**, donde el activo se hereda. ⚠️ Lo que no corre por su cuenta son los **costos de la operación** (fábrica, bodega, despacho); la compra mensual de 50 PV sí existe y es **FREQ_09**. ⚠️ **Sin cadencia:** el consumo es mensual pero Gano liquida semanal, y mezclar los dos ritmos en una frase obliga a desenredarlo después. ⚠️ *El cliente que nota la diferencia* se repite igual en **WHY_04** a propósito, para que las dos respuestas se refuercen (vivió en WHY_02 hasta la v6.37). ⚠️ **VS_01** responde por dropshipping y Amazon FBA. ⚠️ Las viñetas van separadas por línea en blanco. ⚠️ Cierra hacia **WHY_04**, contenido servido y verbatim.

**FREQ_14** (hasta la v6.99):

**[Concepto Nuclear]:** La respuesta reencuadra la pregunta: **no está eligiendo un equipo, está eligiendo herramientas.** Lo que Gano Excel entrega —producto, plan, respaldo— es idéntico entre con quien entre; lo que cambia es lo que cada equipo construye encima, y **lo nuestro es la inteligencia artificial**. ⛔ **NO se habla mal de los otros equipos** (Director, 25 ago 2026). La versión anterior decía *«cualquiera puede darle acceso a Gano Excel, pero ahí termina el favor: usted queda solo»*: eso desprecia a distribuidores reales, que pueden ser conocidos del prospecto, y **es normal que cada equipo desarrolle sus propias estrategias**. El villano siempre es sistémico. Además tiene costo práctico: quien desprecia a otros invita a que lo midan con la misma vara. ⛔ **La exclusividad se reclama sobre los PRODUCTOS con nombre propio, nunca sobre la tecnología** (Director, 25 ago 2026). *«El único equipo que le da acceso a inteligencia artificial»* es falso hoy —cualquiera accede a la IA— y además suena a fanfarronada. *«El único equipo que le da acceso a **creatuactivo.com** y **queswa.app**»* es un hecho verificable, no envejece, y no incomoda a nadie: no dice que los otros sean peores, dice que estas dos herramientas se entran por aquí. **Nombrarlas es lo que hace la diferencia** — una categoría abstracta no distingue a nadie; un producto con nombre sí. ⚠️ **Lo que hace Queswa se dice en AFIRMATIVO y en primera persona** —*yo explico, resuelvo dudas y doy seguimiento*—, no como una lista de cargas que se le quitan al lector: enumerar el trabajo duro se lo mete en la cabeza antes de decirle que no le toca. ⛔ **Sin lista de espera** (Director, 2 nov 2026): la selección en las dos direcciones es real y se conserva; la fila salió con la de `EAM_02`. *Quien se una* pasó a *quien inicie con nosotros*: «unirse» tiene la silueta de «entrar». **v6.87 (2 nov 2026, Director) — la diferencia son los dos productos con nombre:** *«Ninguna otra forma de iniciar con Gano Excel le entrega las dos»* (creatuactivo.com y queswa.app), y su propósito —**una experiencia excepcional en los dos lados**— se prueba en la frase siguiente con hechos de cada lado: el cliente compra en su tienda, desde el enlace del socio, y Queswa lo atiende a toda hora; el socio y sus distribuidores trabajan desde queswa.app (la ruta y cómo va su sistema). «Excepcional» va UNA vez y como propósito, nunca como adjetivo de credibilidad. Salió *«una metodología de dos pasos»* (tres cosas cuando el argumento son dos productos; el método es `EAM_01`) y el remate del catálogo, que el párrafo de la experiencia reemplaza. *Construye lo suyo encima* → *construye alrededor*.

**OBJ_01** (hasta la v6.99):

**[Concepto Nuclear]:** ⚠️ **El título dice "para otro proyecto" a propósito** (26 ago 2026). Con solo *"No tengo tiempo"* el vector quedaba tan corto y tan denso que este fragmento **ganaba consultas ajenas**: *"ya gano bien en mi trabajo"* (de WHY_03), *"qué tengo que hacer yo"* (de EAM_01) y *"yo qué soy en esto"*. Se probaron cuatro redacciones del índice y **ninguna lo movió** — el atractor venía del título. Con el título acotado pasa de 5/8 a 6/8 y suelta una de las tres. ⚠️ **El título tiene un ÓPTIMO, no una dirección:** alargarlo más (*"/ ¿cuánto tiempo hay que dedicarle?"*) lo desploma a 3/8, porque pierde sus propias consultas contra STORY_03 y FREQ_16. La palanca es la **especificidad**, no la longitud. ⚠️ **El índice se ancla al TIEMPO y nada más** (26 ago 2026). Con *"no me cabe nada"* y *"no me queda margen"* dentro, este fragmento se volvió un **atractor de escasez genérica** y le robó a OBJ_02 tres consultas de plata —*margen* es además palabra de dinero—. Medido con el arnés de índices; ver el CHANGELOG v6.11. ⚠️ Queda un hueco conocido y **irreducible**: *"no me alcanza para eso ahorita"* llega aquí, con OBJ_02 en el puesto 4. La frase es ambigua en español y ninguna de las siete variantes probadas la recupera sin romper algo más. **Esto NO es una objeción al negocio: es una pregunta sobre el TAMAÑO.** La persona no sabe en qué se está metiendo, calcula alto por precaución, y lo dice en la forma cortés que no la compromete. No hay nada que rebatir — hay que contestar la magnitud. ⚠️ **El ORDEN es lo que produce el alivio, no las palabras** (26 ago 2026): primero se le suelta el peso, después se reparte el trabajo. Enumerar quién hace qué antes de haberlo liberado suena a más trabajo, aunque sea trabajo ajeno. ⚠️ **Se le CONCEDE la razón bajo su premisa** (*"si el trabajo dependiera de sus horas, tendría razón"*) y después se le quita la premisa: así nadie pierde una discusión. Voltearle el argumento (*"precisamente porque no tiene tiempo…"*) es el movimiento de mayor reactancia que existe, y estuvo desplegado. ⚠️ **La jornada entera SÍ se nombra**, aunque sea una negación: quien dice esto ya llegó con esa imagen puesta, y negar lo que el lector ya esperaba es gratis — ahí es donde nace el alivio. ⚠️ **Una sola imagen física** —abrir la puerta— hace lo que ningún procedimiento hace; los dos verbos concretos aterrizan detrás. ⚠️ Prohibido el costo de no hacer nada y toda hipótesis de *"¿y si le toca parar?"*: en una persona ambivalente el arrepentimiento anticipado aumenta la ambivalencia y vuelve más atractivo aplazar (meta-análisis; ver la investigación de agosto). ⚠️ **Al ocupado no se le compadece**: de quien está lleno se infiere competencia y demanda, así que la agenda saturada se valida como señal de persona productiva, jamás se diagnostica. ⚠️ El cierre va al dinero a propósito: quien mide tiempo está midiendo si compensa. ⚠️ *Estructura que ya existe* — nunca *un sistema que ya funciona solo*, que es donde empieza la promesa de esfuerzo mínimo.

**EAM_03** (hasta la v6.99):

**[Concepto Nuclear]:** Nace de la auditoría del video del día 43 (19 oct 2026): *«¿entonces yo no tengo que vender nada?»* no tenía destino propio. Caía en el candado `ADV_OBJ_02` (escalar un negocio con nómina e inventario, a quien no tiene negocio) y, al soltarlo, en `CLIENTE_VIP_01` 🔒, que arranca con *«Claro que sí, y es la puerta más sencilla»*: le contestaba a otra pregunta. `EAM_01` no la alcanzaba con una cláusula en el índice (puesto 16): una puerta nueva se abre con un fragmento corto. Son las dos acciones del Método Comprobado —compartir arriba, recibir al final— y en medio quién hace el trabajo, en positivo: lo que Queswa SÍ hace, nunca *«usted no explica»* (retirado el 29 jun) ni cómo se hace en otros equipos. ⚠️ *«Saludar a quien ya tiene interés»*, no *«a quien llega»*: el Director marcó el 19 oct que *llegar* carga la silueta de *meter gente*. Índice medido en laboratorio contra el corpus real: gana sus seis consultas en el puesto 1 (*«me toca salir a vender»* 0.700) y no le quita ninguna a `FREQ_21`, `EAM_01`, `FREQ_42`, `WHY_02` ni `OBJ_01`. Texto aprobado por el Director el 19 oct. ⚠️ **v6.89 (5 nov 2026):** el índice abre con *«los clientes los tengo que conseguir yo»*: en la evaluación del canal, «Yo debo conseguir los clientes cierto para vender esto?» lo ganaba `FREQ_21` (0.618 contra 0.572) y el modelo componía sin nombrar a Gano Excel. Con la frase al frente gana 0.653, y `FREQ_21` conserva las suyas (*«¿Puedo ganar solo con clientes?»* 0.702 contra 0.535).

**RETO_D15** (hasta la v6.99):

**[Concepto Nuclear]:** Archivo de un video del reto que salió de «Los dos videos más recientes» del prompt sin archivarse (los días 15 y 19 salieron antes de que la rutina se cumpliera; se archivaron el 19 oct 2026, v6.77). El cuerpo es la nota aprobada del prompt, sin cambios de fondo. ⚠️ El índice no dice «video» ni «reto»: con esas palabras al frente, `RETO_D22` salía 1.º en cualquier «vi el video…» y quien vio el video del día recibía uno viejo. Va anclado a lo que la persona recuerda de la anécdota, con un título de sustantivos concretos: con *«¿Qué es lo de…?»* el título sonaba a conversación y atraía *«vi su video de hoy»*.

**RETO_D19** (hasta la v6.99):

**[Concepto Nuclear]:** Archivo de un video del reto que salió de «Los dos videos más recientes» del prompt sin archivarse (los días 15 y 19 salieron antes de que la rutina se cumpliera; se archivaron el 19 oct 2026, v6.77). El cuerpo es la nota aprobada del prompt, sin cambios de fondo. ⚠️ El índice no dice «video» ni «reto»: con esas palabras al frente, `RETO_D22` salía 1.º en cualquier «vi el video…» y quien vio el video del día recibía uno viejo. Va anclado a lo que la persona recuerda de la anécdota, con un título de sustantivos concretos: con *«¿Qué es lo de…?»* el título sonaba a conversación y atraía *«vi su video de hoy»*.

</details>

**Medición con paráfrasis** (`medir-recuperacion-voyage.mjs`, 48 consultas coloquiales, tenant `whatsapp`, antes del cambio). Se midieron los seis pares de índices más parecidos entre sí y los cinco fragmentos que ningún turno real sirvió en 30 días. Aciertos en el puesto 1:

| Fragmento | Puesto 1 | Fragmento | Puesto 1 |
|---|---|---|---|
| `CRED_04` | 0/3 → corregido en esta versión | `FREQ_33` | 0/3 |
| `WHY_04` | 2/3 | `FREQ_36` | 2/3 |
| `FREQ_14` | 1/3 | `DUDAS_01` | 0/3, ni con paráfrasis casi literales |
| `WHY_01` | 1/3 | `FREQ_04_PUENTE` | 3/3 |
| `WHY_02` | 0/3 (en producción lo atrapan los patrones y el conductor) | `FREQ_07` | 1/3 |
| `FREQ_31` · `FREQ_32` | 2/3 cada uno | `FREQ_08` | 0/3 |
| `FREQ_21` | 2/3 | `FREQ_22` | 2/3 |
| `CLIENTE_VIP_01` | 3/3 | | |

**Hallazgos que no se tocaron**, pendientes de decisión del Director: `FREQ_16` (índice de 134 caracteres) hace de atractor de consultas vagas —servido 25 veces en 30 días, y segundo en consultas que no son suyas, como *«yo tengo que entregarle el café a la gente»* y *«cuánto demora en llegarme el pedido»*—; `PERFIL_01` (título con siete variantes) atrae *«y esto cómo es que funciona»*; `FREQ_33` pierde sus tres paráfrasis ante `FREQ_21`, `EAM_03`, `PROD_03`, `FREQ_16` y `FREQ_37`, con los que su índice de 301 caracteres comparte vocabulario; `DUDAS_01` no gana ni paráfrasis casi literales de su propio índice; los pares con coseno por encima de 0,80 que siguen sin tocar son `FREQ_14`↔`WHY_01` (0,824), `WHY_02`↔`WHY_04` (0,820), `FREQ_31`↔`FREQ_32` (0,818), `FREQ_21`↔`CLIENTE_VIP_01` (0,815) y `FREQ_33`↔`FREQ_36` (0,810); cuatro índices describen a la persona en tercera («para quien…») en vez de hablar con sus palabras: `WHY_01`, `WHY_02`, `EMPRESA_DIGITAL_01` y `WHY_05`; y cuatro fragmentos cierran sin pregunta de seguimiento (`SOLICITUD_01`, `LOCAL_01`, `POCA_GENTE_01`, `TECNOLOGIA_01`). Los documentos padre y los dos índices HNSW de `embedding_512` (que el planificador no usa: recorre las ~220 filas del tenant en 3 ms) tampoco se tocaron.

**Infraestructura, el mismo día** (sin cambio de copy): si Voyage no responde, el motor ya no cae a un vector por hash que servía hasta cinco fragmentos al azar bajo `fragment_vector_search`; devuelve vacío y registra `search_method = voyage_caido`, y el vigilante de cada 15 minutos sondea también la clave de Voyage. Cada fragmento guarda ahora en `metadata` el sello de lo que se embebió (`embed_sha256`, `embed_model`, `embed_chars`) y `verificar-arsenal-supabase.mjs` lo compara con el `.txt`; los nueve arsenales se verificaron re-embebiendo (coseno mínimo 0,995) y se sellaron. El analizador del `.txt` es uno solo (`scripts/lib/parsear-arsenal.mjs`) para el fragmentador, el desplegador y el verificador. Se borró `actualizar-fragmentos-modificados.mjs` (pedía un modelo de 1.536 dimensiones y no escribía el vector). El estado de `voyage-3-lite` y el plan de migración a `voyage-4-lite` → `docs/handoff/queswa/MIGRACION_VOYAGE.md`.

### v6.99 — `WHY_MOD_01` y `FREQ_40`: la forma de hacer empresa, como la Presentación (29 nov 2026)

El Director aprobó los cinco cambios en el chat («aprobados los 5»). Quedaron pendientes desde el 9 nov, cuando la Presentación sacó la pantalla de los dos sectores y cerró la oportunidad con *«Ahora le toca a la forma de hacer empresa»* (*«yo no me siento dentro de la industria del network marketing, me siento haciendo empresa»*):

- **`WHY_MOD_01`** responde *«Son dos: la forma de hacer empresa y la forma de ganarse la vida»*. La primera va con la frase canónica del 26 nov (*ser dueña de un sistema de distribución que cabe en su celular*); la segunda conserva el relato del sector laboral (los dos caminos, la inestabilidad, *«al que gana dos millones y al que gana más de veinte»*). Antes: *«Son dos: la industria del network marketing y el sector laboral»*, con el párrafo de la fama de difícil. El índice no cambia, así que la recuperación tampoco: el fragmento sigue atendiendo a quien recibió el mensaje viejo y pregunta «¿cuáles?».
- **`FREQ_40` 🔒** cierra en *«En CreaTuActivo hacemos lo mismo con el mercadeo en red.»* (antes: *«…, uno de los dos sectores que estamos modernizando»*). El «sí» en la primera palabra no cambia.
- Fuera del arsenal, el mismo día: el tiempo 3 del mensaje que Queswa le redacta al socio dice *«Veo una oportunidad enorme en modernizar la forma de hacer empresa, como hizo Rappi con los domicilios, o como cuando pasamos de hacer fila en el banco a usar una aplicación.»*; la línea que se le deja al socio responde *«¿de qué se trata?»* (`wa-redaccion-socio.ts`; en el Dashboard, `trato-socio.ts`), y la guía en texto de la Presentación cierra con *«Ahora le toca a la forma de hacer empresa.»*.

### v6.98 — `WHY_02`: como el video «Cómo funciona» v16 y la Presentación v24 (28 nov 2026)

El Director aprobó los cuatro cambios en el chat: el elemento 2 dice *«Usted le envía su enlace a quien quiera»* (antes «Usted envía a quien quiera», sin objeto, y el enlace aparecía dos párrafos después sin haberse presentado); el 3 abre con Waze (*«como en Waze, cada día le marco el siguiente paso, a usted y a quien inicie con usted»*); el párrafo de la propiedad cierra con *«Y los clientes de hoy se suman a los de mañana»* (la 5.3), después del activo; y quien distribuye recibe *«los mismos tres elementos»* (la 8.1), no «estas mismas herramientas». Y *«clientes comprando en varios países de América»* (antes «en América», que para quien escribe desde Estados Unidos es su país). Sincronizado con `MASTER_WHY_02` (contrato de prefijo verificado). Baterías de salud, negocio y clasificador (65/65) en verde; desplegado sin ventana (`_old`) en los tres tenants; el índice no cambió.

### v6.97 — `EAM_01`: la cadena en el orden en que pasa (27 nov 2026)

El Director, al ver el video «Qué debo hacer yo» v2: nombrar las dos acciones y después volver por el medio («Entre las dos estoy yo…») le causaba fricción y no se entendía del todo; el video «Cómo funciona» lo dice claro porque va en orden. El candado pasa a: *Compartir: usted le envía su enlace a quien quiera, y yo atiendo y oriento a esa persona, a cualquier hora. Recibir: cuando esa persona está lista para avanzar, le aviso, y usted la recibe informada y con interés.* La línea de la multiplicación no cambia. Cambia con `MASTER_EAM_01` (contrato de prefijo) y el Dashboard deja de llevar su copia a mano: su FAQ_04 sale del candado, como FAQ_01 del de `WHY_02`.

## arsenal_socio (solo tenant `dashboard`)

### v1.5 — `NERVIOS_01`: la respuesta del botón «Las emociones al contactar» (29 nov 2026)

El Director aprobó el texto en el chat («aprobados»). El botón del Centro de Mando pregunta *«¿Cómo manejo las emociones a la hora de contactar — mis nervios y la reacción de la otra persona?»* y el arsenal no tenía nada para él: del 5 al 29 nov se tocó cuatro veces y recibió cuatro respuestas distintas, compuestas por el modelo, que abrían diciendo que el arsenal no traía nada. De ahí salieron *«lo tercero ya es perseguir»* (Adriana), *«muchos sienten que tienen que convencer»* y *«el esquema funciona con volumen, no con convencer a una persona puntual»* (Edwin). La respuesta suelta primero el peso (el resultado no depende de él) y después reparte el trabajo (usted comparte; Queswa explica y madura la decisión; cuando la persona decide, usted la recibe), y cierra con el mensaje para la primera persona. Sin candado, para que el modelo pueda nombrar los contactos del plan del socio. El mismo día, el prompt del Dashboard y el esqueleto de redacción dejaron de nombrar «convencer», «andar detrás» y «rogar».

### v1.4 — `GANO_USA_CONTACTO_01`: el teléfono de Gano Excel en Estados Unidos, con el prefijo de cada operador (28 nov 2026)

El Director pidió el (626) 338-8081 de Gano Excel USA, que se pueda tocar para llamar, y ayudar al socio en Colombia a usar los minutos a Estados Unidos que trae su plan. Fuente: ganoexcel.us/contact, leída el 28 nov: servicio al cliente de lunes a viernes, de 6 a. m. a 5 p. m., hora del Pacífico, y el correo support@ganoexcel.us. Cada operador descuenta esos minutos solo si se marca con su prefijo: Claro 00444 (claro.com.co, paquetes LDI y términos de los planes), Movistar 009 (cobra aparte otros códigos) y Tigo 00414 (su ayuda oficial). Movistar pasa a llamarse Tigo desde octubre de 2026, y conserva los beneficios del plan. Ninguna fuente confirma que marcar «+1» descuente los minutos, por eso cada enlace lleva el prefijo escrito. El Director pidió primero preguntarle al socio por su operador. Se dejaron las cuatro opciones juntas porque la respuesta «Claro» se lee como asentimiento, y porque así el socio no pierde un turno. El Director lo aprobó y pidió sumar Tigo. Los números van como enlaces `tel:`, y queswa.app los deja pasar desde este mismo día (`src/lib/enlaces-markdown.ts` en el Dashboard), porque react-markdown los borraba. `GANO_CONTACTO_01` también pasa a enlaces `tel:` y suma «en Colombia» al título y al índice. Sin eso perdía «quiero llamar a gano de colombia» frente al de Estados Unidos. Medido en el tenant `dashboard`: el de Estados Unidos gana sus seis paráfrasis, el de Colombia gana la suya, y ante «teléfono de Gano Excel», sin país, los dos salen primero y segundo. El control de los PV del ESP-3 no los trae.

El mismo día, el Director pidió el horario en la hora local del socio. Había llamado a las 10 a. m. de Colombia, que en California eran las 7 a. m. El horario va en una tabla por lugar: Colombia y las costas este, centro y oeste de Estados Unidos. Colombia no cambia la hora y California sí, así que la diferencia es de tres horas de noviembre a marzo y de dos de marzo a noviembre. Entre las zonas de Estados Unidos no varía, porque todas cambian la hora juntas. El índice suma «a qué hora atiende Gano USA».

### v1.3 — `GANO_CONTACTO_01`: los canales de atención de Gano Excel en Colombia (28 nov 2026)

El Director pidió verificar y actualizar el celular de Gano Excel, 316 999 9901. Ningún arsenal traía un teléfono de Gano: el 30 ago se sacaron de `FREQ_24` la línea nacional y las oficinas, porque al prospecto solo le sirven para rodearnos, y esa decisión sigue en pie. Por eso los teléfonos viven solo para el socio. Fuente: ganoexcel.com.co (portada y `/contacto`), leída el 28 nov. Allí el 316 999 9901 figura como «En Bogotá D.C.», y el Director confirmó que no recibe WhatsApp: va como «solo llamadas». La línea fija (601) 742 3399 no va porque el Director confirmó que ya no está habilitada. El horario es el que publica el pie de la página. **Sin candado**, igual que `FREQ_39`: queswa.app toma el primer candado entre los cinco fragmentos que recupera, y este aparece cerca de las preguntas de pedidos. Sin `[Concepto Nuclear]`, porque `desplegar-arsenal-socio.mjs` no lo recorta y se serviría. Medido en el tenant `dashboard` con paráfrasis: gana 5 de 7 (el «me pasa el número de gano?» suelto lo jala `COMP_BIN_08`), sale segundo en «poner una queja», y no aparece en el control de los PV del ESP-3. En `arsenal_inicial` se corrigen dos referencias internas que apuntaban a `FREQ_24` como dueño de los teléfonos (`FREQ_33` y `FREQ_34`, solo en el `[Concepto Nuclear]`, que no se sirve).

### v1.2 — `WAZE_01`: dos cosas, y la contraseña para la experiencia completa (31 oct 2026)

El Director, al revisar el guion de la guía en video: «Su destino» pide dos cosas —de dónde inicia y a dónde va—, no tres. «Por dónde va» sobraba como tercer dato del viaje. La contraseña de Gano queda como lo que completa la experiencia, con su para qué en una línea (ver cómo avanza su sistema y cargarle la compra), porque el índice responde «por qué me pide mi contraseña de Gano». Se suma el acompañamiento: «lo acompaño en todo el camino y le indico el próximo paso». Texto aprobado por el Director.

### v1.1 — `WAZE_01`: «de dónde inicia», no «de dónde sale» (31 oct 2026)

Corrección del Director al revisar la guía en video del modo Waze: en Colombia «de dónde sale» no se entiende como «de dónde inicia», que es lo que se quiere decir. Cambia en el texto y en el índice (*«De dónde inicio, a dónde voy y por dónde voy»*); lo demás de la pieza queda igual. El mismo cambio, el mismo día, en queswa.app: la tarjeta «Su destino» de Ajustes de Cuenta, la guía en video, su descripción en Ayuda y la instrucción del modo Waze en `dashboard-ai`. La plantilla de los lunes ya decía «de dónde parte» y no se toca.

### v1.0 — Nace con `WAZE_01`: qué es el modo Waze (5 oct 2026)

El mensaje de los lunes del 5 oct presentó el **modo Waze** a los distribuidores, y la Queswa del Dashboard no sabía qué responder cuando le preguntaban qué era. El Director quiso la explicación en el arsenal, pero **solo para el distribuidor**: al prospecto lo mismo ya se le cuenta, como lo que recibiría, en `WHY_APP_01` (que él ratificó como correcto para prospectos). Si las dos versiones vivieran en `arsenal_inicial` competirían por la palabra «Waze», y a un prospecto le podría llegar la contraseña de Gano y sus Ajustes de Cuenta. Por eso es el **segundo arsenal que no se clona** a los tres tenants, tras `arsenal_ciencia_socio`.

- **WAZE_01** — tres cosas que necesita Waze: de dónde sale (lo que necesita hoy al mes), a dónde va (la vida que quiere y su razón) y por dónde va (la contraseña de Gano: cómo avanza su sistema). *«Usted maneja y yo le marco la ruta»* — nunca «lo llevo».
- Medido contra los fragmentos reales del Dashboard: «qué es el modo waze» 0.663 frente a `WHY_APP_01` 0.533; con typo («modo wase») y suelto también gana. «Cómo funciona lo del waze» queda en casi empate y lo gana `WHY_APP_01`, que al socio también le sirve. Ninguna consulta de control se movió (aplicación personalizada, cómo funciona el negocio, Binario). Un índice con «y cómo funciona» empataba esa por 0.001 y perdía en el typo: se dejó el corto.
- El motor del Dashboard (`dashboard-ai`) recibió una línea en «SUS DOS REFERENCIAS» para buscarlo y agregar lo que le falta a cada socio.

---

## arsenal_inicial — v6.95: `RETO_D79`, «El tablero del rey» (26 nov 2026)

Archivo del video del día 79 (martes 24 nov), aprobado por el Director. La leyenda del inventor del ajedrez (el doble de muy poquito se ve muy poco), el negocio de lavadoras (un cliente, casi 1.500 en dos años) y ayudar a dos hasta la casilla doce: 8.190 familias. Sin plazo y sin pesos, como el video. Cierra con la oferta literal del índice de `NIVELES_01`. `RETO_MAS_RECIENTE` deja el 77, y con eso se apagan solas las puertas del 77 (`noConoceMuchaGenteDel77`, Rappi y Nubank).

## arsenal_inicial — v6.96: los tres elementos del video «Cómo funciona» v8 (27 nov 2026)

Director: sale «una máquina de ventas» («ni yo entiendo bien»): «ventas» activa el miedo a vender y choca con «resuelve dudas sin presión», y nombra el resultado, no la cosa. Sale «una herramienta para multiplicar»: en Colombia «multiplicar» suena a «multiplicar su dinero». Los tres quedan *un fabricante · un asistente en línea · saber qué hacer*, como en el video v8. `WHY_02` 🔒 (sincronizado con `MASTER_WHY_02`): el 2 deja de decir «aquí conoce los productos y los compra» y dice que Queswa atiende, orienta y explica los productos y el negocio; el 3, «cada día le marco el siguiente paso». `WHY_05` 🔒, la misma lista. La firma `como_funciona` de la bitácora no cambia (el arranque es el mismo). La Home se migró el mismo día.

## arsenal_inicial — v6.94: la solución se nombra como en la Presentación (26 nov 2026)

Director: «empresa de distribución moderna» no tenía calado (se confundía con local y empleados, con «empresa digital» o con «trabajarle a otro»). La forma nueva es la de la pantalla 5.0: *ser dueño de un sistema de distribución que cabe en su celular* + *no construye las piezas: se apoya en tres que ya existen*. Cambian los candados de `WHY_01` (*crear su propio activo, un sistema de distribución a su nombre que cabe en su celular*; sale «y lo maneja todo desde el celular», que repetía), `WHY_02` (primera línea; sale «Usted los recibe en una sola aplicación»: el celular es el envase) y `EMPRESA_DIGITAL_01` (*Aquí lo llamamos un sistema de distribución*; *es moderno porque el sistema entero cabe en su celular*), con su espejo en `respuestas-maestras.ts` (prefijo verificado) y la firma de la bitácora (`una? `). `OBJ_01`: «apalancarse» → «apoyarse» (en Colombia apalancarse es endeudarse). `RETO_D22`, `RETO_D58` y `RETO_D74` dicen «sistema de distribución» en el relato (Director). Baterías en verde (salud, negocio 43 candados, clasificador 65/65). Desplegado en los tres tenants con el orden sin ventana (`_old`); 91 fragmentos de `arsenal_inicial` en cada uno.

## arsenal_inicial — v6.93: el miedo a la tecnología (23 nov 2026)

Lo aprobó el Director el 23 nov, junto con dejar `POCA_GENTE_01` como regla general (su índice no cambia) y dar por buenas las dos marcas del juez sobre `RETO_01` y la solicitud.

- Nace `TECNOLOGIA_01`, dictado por puerta antes que `FREQ_43`: «Sí puede. Lo que le toca es compartir un enlace por WhatsApp y saludar a quien llega con interés. Lo técnico lo hago yo.». La puerta toma «no sé (nada) de tecnología», «no soy bueno con el celular», «me enredo con el celular» y se aparta si el mensaje pregunta un costo.
- Vector en `whatsapp`: «yo no sé nada de tecnología, ¿igual puedo?» → `TECNOLOGIA_01` (0.769) por encima de `FREQ_43` (0.592). «¿La tecnología tiene costo?» sigue en `FREQ_43` (0.605). 91 fragmentos en cada tenant.

---

## arsenal_inicial — v6.92: segunda y tercera auditoría del día 77 (23 nov 2026)

Lo aprobó el Director el 23 nov.

- Nace `LOCAL_01`, dictado por puerta: «No. No necesita local ni guardar productos…». Antes la palabra «productos» abría `WHY_PROD_01` y la persona recibía el catálogo. Ni el título ni el índice dicen «local»: con esa palabra, «ya tengo mi local» lo ponía primero (0.646) por encima de `FREQ_10`. Sin ella gana `FREQ_10` (0.586).
- Nace `POCA_GENTE_01`, dictado por puerta mientras el 77 sea el más reciente: «Sí puede. Basta con una de las tres condiciones…». Estuvo un rato dentro de `RETO_D77`, pero el modelo le atribuyó la frase a Luis, que en el video no la dice. ⚠️ Gana en el vector «no conozco mucha gente, ¿puedo empezar?» (0.696) también sin la puerta, así que seguirá respondiendo después del 77.
- «Lo que dijo de Rappi y Nubank» va a `RETO_D77` mientras sea el más reciente (antes `RETO_D43`).
- Medido en producción: «lo de las tres condiciones que dijo en el video» → `RETO_D77`, con las tres correctas. La poca gente → `POCA_GENTE_01`. El local → `LOCAL_01`. 90 fragmentos en cada tenant.
- Quedó abierta: «yo no sé nada de tecnología, ¿igual puedo?» la recibía dictada `FREQ_43`. Se cerró en v6.93.

---

## arsenal_inicial — v6.91: lo que la auditoría del día 77 encontró (23 nov 2026)

La primera auditoría del día 77 dio 5 ideas en ❌. Los textos los aprobó el Director el 23 nov.

- Nace `SOLICITUD_01` («quiero hacer mi solicitud»), dictado por puerta (`quiereHacerLaSolicitud`, src/lib/puerta-reto.ts): primero se pregunta cuál de las tres condiciones tiene. Antes se lo llevaba `ADV_ESC_02` y saltaba a los paquetes.
- `FREQ_15`: «No hay un número fijo de horas…». Tiene puerta para «cuántas horas toca dedicarle» y «solo tengo las noches», que antes se llevaba `EAM_01` por candado.
- `DIASPORA_01` lleva la lista de los 16 países, y «cuáles son los países» va a `FREQ_29`. El modelo había inventado una lista con Venezuela y Argentina.
- Código (route.ts): una puerta lleva «tres condiciones» (o «lo de las condiciones esas») a `RETO_D77` cuando el mensaje no nombra el reto. `ADV_OBJ_02` ya no toma «tener el negocio propio» como si la persona lo tuviera. El resultado de una puerta ya no va al caché de búsqueda: con la clave de la consulta reescrita, «cuánto cuesta lo del negocio» heredó dictado el texto del empresario.
- Desplegado: 88 fragmentos en cada tenant. Vector en `whatsapp`: `SOLICITUD_01` gana solo «quiero hacer mi solicitud» (0.660). «Qué necesito para empezar» sigue en `FREQ_41`, «quiero empezar, qué necesito» en `ADV_ESC_02` y «cuánto cuesta empezar» en `FREQ_03`.
- Segunda auditoría, contra producción: la solicitud y el tiempo pasan. Quedan abiertas, para el Director: «no necesito local ni tener los productos en mi casa» (cae en `WHY_PROD_01` dictado), «lo que dijo de Rappi y Nubank» (`RETO_D43` lo explica como el modelo sin activos, y en el día 77 es la tercera condición) y «no conozco mucha gente, ¿puedo?» (`PERFIL_01`, que no dice que basta una condición). Las dos ❌ de `RETO_01` (fecha de inicio y condiciones del reto) son del juez: esos datos están en el arsenal y el video no los dice.

---

## arsenal_inicial — v6.90: `RETO_D74` y `RETO_D77` (23 nov 2026)

Los archivos de los videos del día 74 («Amapola», jueves 19 nov) y del día 77 («El Ranchero», domingo 22 nov), aprobados por el Director el 23 nov, con el texto escrito desde el guion grabado. `RETO_MAS_RECIENTE` (src/lib/puerta-reto.ts) pasa del día 58 al 77. Los días 59 a 73 no se archivaron con esta entrada.

- `RETO_D74`: el índice se ancla a «¿es que usted no trabaja o qué?» y a la pastelería; no dice «fabricante» ni «máquina de ventas», que es la pregunta de `WHY_02`. El cuerpo dice «empresa de distribución moderna», aunque en el video sale «la empresa moderna».
- `RETO_D77`: «negocio digital» va en el cuerpo por decisión del Director solo para este video. El índice no dice Rappi ni Nubank (`RETO_D43`) ni «en paralelo». Sin Gano Excel y sin el desglose de los tres elementos, como el video.
- Desplegado el 23 nov (los dos en los tres tenants, con vector, sin duplicados). Con el título del lugar, *«cuáles son las tres condiciones para empezar»* se la llevaba `RETO_01` (0.539; las condiciones del reto, que son otras) y `RETO_D77` no salía en el top 3. El título y el índice pasaron a abrir con «las tres condiciones para empezar» (laboratorio: 0.597). No le quita *«las condiciones del reto»* a `RETO_01` ni *«qué necesito para empezar»* / *«quiero empezar, qué necesito»* a `ADV_ESC_02`, `FREQ_03` y `FREQ_41`.
- Medido en `whatsapp`, ya desplegado: `RETO_D77` sale primero en *«el video del restaurante en Armenia»* (0.627), *«lo de las tres cuadras del restaurante»* (0.563) y *«montar el negocio en internet sin local»* (0.595). `RETO_D74` sale primero en *«usted no trabaja o qué»* (0.574), *«cómo así que delegar»* (0.586) y *«el de la pastelería en Villavicencio»* (0.612). *«Lo que dijo de Rappi y Nubank»* sigue en `RETO_D43`; *«cómo funciona el negocio»* en `WHY_02` y *«cuánto cuesta empezar»* en `FREQ_03`. *«No conozco mucha gente, ¿puedo?»* va a `FREQ_03`/`FREQ_41`/`PERFIL_01`, no a este.

---

## catalogo_productos v7.20: el registro sanitario, por producto y verificado (Director, 6 nov 2026)

La referencia interna del descargo final decía que el Ganocafé 3 en 1, el Ganocafé Clásico y las Cápsulas de Ganoderma estaban registrados como suplemento dietario (SD), y el descargo decía que «cada producto Gano Excel tiene su propio registro» y que «las bebidas y suplementos» eran alimento o SD. Contrastado el 6 nov 2026 con los datos abiertos del INVIMA (datos.gov.co, conjunto `ui32-p9f2`, titular Gano Excel):

- **Ganocafé 3 en 1**: alimento, RSA-0011698-2021 (vigente hasta el 12 sep 2030, «mezcla en polvo para preparar bebida instantánea con café y betaglucanos de Ganoderma lucidum»). No es suplemento dietario.
- **Ganocafé Clásico**: sin registro confirmado. NSA-0013061-2022 («mezcla de café instantáneo con B-glucanos de Ganoderma lucidum», alimento) es probablemente el suyo, pero no está confirmado; `wa-productos.ts` lo deja vacío.
- **Cápsulas de Ganoderma y Excellium**: no aparecen con un registro vigente en los datos abiertos.
- **Suplemento dietario vigente**: solo el Cordygold (SD2017-0004056) y el Oleaf Gano Rooibos (SD2017-0004109). SD2021-0004591 («premezcla de café con cacao y extracto de Ganoderma») está vigente y no se ha identificado con un producto del catálogo.

Cambia el descargo (la categoría depende del producto; las bebidas, alimento o SD según cuál sea; los de cuidado personal, cosmético) y su referencia interna, que ahora lista por categoría solo lo confirmado y dice que del Clásico, el Ganoderma y el Excellium no se afirma categoría ni número. Ninguno de los dos bloques es un fragmento: ningún fragmento servido cambió (49 en los tres tenants, idénticos al `.txt`). Se subió solo el documento padre.

---

## catalogo_productos v7.19: el CordyGold con sus declaraciones (Director, 6 nov 2026)

El Director auditó el CordyGold contra las dos páginas de Gano Excel. La colombiana (ganoexcel.com.co) solo dice «bienestar» y declara Cordyceps sinensis, 500 mg; la de Estados Unidos es otro producto (Body Cordyceps: *militaris*, 450 mg, 60 cápsulas) y anuncia energía natural, apoyo a la resistencia, equilibrio inmunológico y adaptógeno. El Director aplicó esas cuatro al CordyGold colombiano, con la frase aprobada de las defensas en lugar de «equilibrio inmunológico» (que suena a regular el sistema inmune).

- **`SUP_02`**: *«El Cordyceps es un hongo adaptógeno, que se asocia con la energía natural, el rendimiento físico y la resistencia, y apoya el funcionamiento normal de las defensas.»* Sale *«el único de la línea que no gira alrededor del Ganoderma»*: el CordyGold no lleva Ganoderma, y no hace falta decirlo. Sale también *«el aguante»*, que no se ratificó.
- El filtro de salud deja pasar «resistencia» junto al Cordyceps; «aguante» sigue bloqueado.

---

## catalogo_productos v7.18: quien no toma café tiene su respuesta de cliente (Director, 6 nov 2026)

Liliana revisó el chat del catálogo web y el Director aprobó sus comentarios: el botón «Opciones sin café» llevaba a `PROD_03`, escrita para el vendedor (el mercado que no toma café, «cosas que se acaban en cualquier casa y se vuelven a comprar»), y que además nombraba tres bebidas cuando el catálogo tiene cuatro.

- **Nace `BEB_SIN_CAFE_01`**: Shoko Rico, Schokolade, Rooibos y C'Real, cada una con la línea de su ficha en `catalogo-datos.ts`, sin precios (los pone el pin). Cierra en `RUTINA_01`.
- **Medido con Voyage contra los rivales reales del tenant `whatsapp`, sin desplegar:** gana 4 de 5 paráfrasis de cliente y deja las 3 de vendedor en `PROD_03` (*«si a alguien no le gusta el café qué le ofrezco»* 0,775 contra 0,709). Cinco variantes de título e índice; la palanca fue el título en primera persona (*«Yo no tomo café: ¿qué bebidas tienen?»*). El botón entra expandido con ese título: 0,815 contra 0,699.
- `PROD_03` no cambia.

---

## catalogo_productos v7.17 y arsenal_inicial v6.89: las ofertas llegan a su destino (Director, 5 nov 2026)

La evaluación del canal (`scripts/eval-queswa/`) mostró tres ofertas aprobadas que el «sí» no llevaba a donde prometían. Medido con Voyage sobre el tenant `whatsapp`, sin desplegar, antes de proponerlo.

- **`BEB_06` y `BEB_06B`** cerraban con «¿Le muestro cómo se integra en la rutina?», que recuperaba `EAM_01` 🔒 (0.495) por encima de su destino: la rutina sin producto se parece al día del negocio, y el «sí» al colágeno recibía el video de las dos acciones. Ahora cierran con «¿Le muestro cómo se toma a lo largo del día?» → `RUTINA_01` 0.682 contra 0.598. El índice de `RUTINA_01` no se tocó: sumarle la oferta lo diluía.
- **`RUTINA_01`** nombra el Reskine con los hechos del catálogo web: *mañana o después de entrenar, directo del sachet, bien frío; uno al día, la caja rinde diez días*.
- **Nace `BEB_DIF_01`**: en qué se diferencian las bebidas, por momento del día y sin precios. Es el destino del pie de la foto de las bebidas y de la tabla del ESP-1 (nodo 2.37 del conductor), que antes entregaban `BEB_01`, la misma lista que la persona acababa de ver. Cierra en `BEB_02`. El chocolate va *en la mañana o al final del día, para grandes y chicos* (Director): lo del descanso es solo del Rooibos.
- **`EAM_03`**: su índice abre con *«Los clientes los tengo que conseguir yo para vender»*. La pregunta real la ganaba `FREQ_21` (0.618 contra 0.572); ahora `EAM_03` 0.653, sin quitarle consultas a `FREQ_21`.

---

## arsenal_inicial — v6.88: `RETO_D58`, «en qué estuvo equivocado, y los dos aciertos» (3 nov 2026)

El archivo del video del día 58 (martes 3 nov), aprobado por el Director el 3 nov, con el texto escrito desde el guion grabado. `RETO_MAS_RECIENTE` (src/lib/puerta-reto.ts) pasa del día 51 al 58.

- Las cifras van con su fuente, como en la Presentación: DANE ECV 2025 (nueve de cada diez hogares), DANE GEIH may–jul 2026 (54,6 % de informalidad), Colpensiones y U. Javeriana 2022 (tres de cada cuatro sin pensión).
- El activo va definido y con su causa en el cuerpo: cada cliente que llega por su enlace queda a su nombre, y cada vez que vuelve a comprar, a usted le queda un porcentaje.
- El índice no dice «con qué plata» ni «a qué horas» (es de `RETO_D43`) ni «qué es un activo» (es de `WHY_01`).
- Medido ya desplegado (`medir-recuperacion-voyage.mjs`, tenant `whatsapp`): sale primero en *«en qué dijo Luis que estaba equivocado»* (0.471), *«la casa y el carro no son un activo?»* (0.524) y *«lo de la recta final del año»* (0.510); 2.º en *«de dónde sale eso de 9 de cada 10 hogares»* (0.404, detrás de `RETO_D50`); 3.º en *«cuántos trabajan en la informalidad»*; fuera del top 6 en *«cuántos no tienen pensión»* y *«cómo la tecnología baja la barrera para empezar»* (`RETO_D43`, `FREQ_43`). No le quita nada a los dueños: *«qué es un activo»* sigue en `WHY_01` (0.555), *«con qué plata y a qué horas»* en `WHY_04` y `RETO_D43`, y *«cómo funciona el negocio»* y *«cuánto cuesta empezar»* no lo traen al top 6.
- ⚠️ La medición previa al despliegue daba más (5 de 7 primero) porque el arnés embebió el título con el prefijo `RETO_D58:`, que el fragmentador no pone. Para medir un índice sin desplegar, el texto es `título\n\níndice`, sin el código.

---

## arsenal_compensacion v8.18: el Kit de Inicio tiene su respuesta (29 nov 2026)

En la auditoría de las conversaciones del 5 al 29 nov, Faver preguntó por WhatsApp si «el paquete de cuatro productos» le dejaba generar ingresos y cobrar bonos. El buscador trajo `COMP_BIN_05` (el calendario de pagos) y el modelo compuso que el Kit no lleva Binario; tres turnos después le dijo que sí, con «lado menor». El arsenal tenía el dato, pero solo en tablas (`COMP_BIN_02`, `COMP_PAQ_01`) y en el título de `COMP_GEN5_09`.

- **`COMP_KIT_01`** (nuevo, en los tres tenants), aprobado por el Director en el chat: *«Sí. Con el Kit de Inicio su código queda abierto y usted cobra la Regalía de Equipo al 10 %, que es el Bono Binario…»*, y el GEN5 desde el ESP-1. Cierra con la pregunta del simulador con la tarifa del Kit, la misma de `NIVELES_06`.
- Medido antes de desplegar, con el arnés de borrador contra los fragmentos de WhatsApp: gana las seis paráfrasis de «¿con el Kit se gana?» (margen 0,03–0,10) y no se lleva «cuánto cuesta el kit», «qué trae el kit» ni «con el kit cobro el gen5».
- Cifras del plan sin tocar.

## arsenal_compensacion v8.17: el precio público sugerido es el oficial y se da (6 nov 2026)

El Director le pidió a la Queswa del Dashboard el valor consolidado de los productos del ESP-3, y ella respondió dos veces que «Gano no publica precio individual de cada ítem del paquete». Recuperó `COMP_PAQ_04`, que traía solo cantidades, y no volvió a buscar los precios. Decisión del Director: el precio público sugerido es el oficial y se da a quien lo pregunte.

- **`COMP_PAQ_04`**: la tabla trae, por unidad, el precio de distribuidor (catálogo de Gano, 6 nov) y el público sugerido, con los dos totales: **$4.106.100** a precio de distribuidor y **$5.404.500** a precio público. Las dos diferencias con los $4.500.000 del paquete van escritas en pesos (+$393.900 y −$904.500): en la prueba, sin ellas, el modelo dijo que el paquete daba más producto del que se paga y que quedaba «casi un millón cuatrocientos mil» por debajo del precio público.
- **`COMP_VENTA_01`**: el precio público del Ganocafé 3 en 1 decía $140.000 y la ganancia $29.100. Ahora dice $147.900 y $37.000, como `CLIENTE_VIP_01`.
- **`COMP_VENTA_02`** (nuevo, en los tres tenants): la lista oficial de los 21 productos con las dos columnas. Los precios públicos son los de la lista de ganocafe.online, que el Director confirmó vigentes ese día. Medido con voyage-3-lite contra el tenant `dashboard`: gana en primer puesto con «precio sugerido de venta» (0.572 frente a 0.470 de `COMP_VENTA_01`), «precio de lista de los productos» y «precio al público del colágeno». Cuando la pregunta nombra un producto («Excellium al público», «Cordygold»), gana la ficha de ese producto y este fragmento queda tercero o más abajo.
- El prompt de Queswa (v5.28) cambia la regla que decía «no hay precio público oficial».

## arsenal_compensacion v8.16 y arsenal_avanzado v14.10: el GEN5 ya no «financia el inicio» (2 nov 2026)

Al auditar la pantalla «Cómo se gana» de `/servilleta`, el Director corrigió la línea *«Es lo que financia el crecimiento al inicio»*: el Bono GEN5 se paga igual a quien inicia y a quien lleva décadas; no es un bono de etapa. La misma idea vivía en el arsenal desde que la familia GEN5 se reescribió el 9 ago (*«la función sí se conserva: es la plata que financia el crecimiento en la etapa temprana»*), y sale de todas partes:

- **`COMP_GEN5_08`**: *«…le entra como comisión, y es la que financia el crecimiento temprano»* → *«…le entra como comisión»*. Y el párrafo que lo contrastaba con el Binario por etapas → *«El GEN5 le entra con cada paquete que se compra; el Binario, con el consumo que se repite. Las dos corren en paralelo»*.
- **`ADV_VAL_01`** (arsenal_avanzado): *«…y su función es financiar el crecimiento en la etapa temprana»* → *«…hasta la quinta generación»*.
- La nomenclatura canónica interna y la nota para Queswa del arsenal de compensación pierden la coletilla *«la plata que financia el crecimiento»*.

El bono sigue nombrado por lo que lo mueve —la compra de un paquete— y por su alcance —cinco generaciones—, nunca por su velocidad, su duración ni una etapa. Cifras, porcentajes y nombres del plan intactos. Desplegado en los tres tenants actualizando el cuerpo de los dos fragmentos en sitio (el índice no cambia, así que el vector tampoco). El deck y el simulador del Dashboard se corrigieron el mismo día (marketing `65a3974`, Dashboard `be20bff`).

## arsenal_inicial v6.86 y arsenal_compensacion v8.15: sale la lista de espera; «presencia» en vez de «estar encima» (2 nov 2026)

Aprobado por el Director. Auditoría previa: la lista de espera solo vivía en `EAM_02` y `FREQ_14` (ni el prompt, ni el código, ni el Dashboard, ni la apertura); ninguna persona la preguntó nunca en las conversaciones. Rastro que no se toca: el video del reto del día 4 la anunció en público.

- **`EAM_02`** («¿por qué ahora?») — sale la fila (*«no alcanza para todos a la vez… lista de espera… tómelo con calma»*), que en una conversación para decidir daba permiso para aplazar (caso Daniela). Responde con la acumulación del activo: *«Los clientes de hoy se suman a los de mañana, y nada de eso se reinicia. Por eso la fecha la pone usted: el día en que empieza a construirlo.»* El permiso (*nadie lo va a apurar*) se queda al principio.
- **`FREQ_14`** («¿por qué con ustedes?») — ✅ v6.87, el mismo día: *«Lo nuestro tiene nombre: creatuactivo.com y queswa.app. Ninguna otra forma de iniciar con Gano Excel le entrega las dos. Las dos existen para que la experiencia sea excepcional en los dos lados…»*, con el cliente (su tienda, desde el enlace; atención a toda hora) y el socio y sus distribuidores (queswa.app: la ruta y cómo va su sistema). Salen *«una metodología de dos pasos»* y el remate del catálogo. — Antes, en la v6.86: sale la fila; se queda *«la elección va en las dos direcciones»*. *Quien se una* → *quien inicie con nosotros* («unirse» tiene la silueta de «entrar»). ⏳ El Director pidió sumar aquí creatuactivo.com y queswa.app como lo que nos diferencia de cualquier otra forma de iniciar con Gano Excel, y la experiencia de clientes y distribuidores: propuesta en el chat.
- **Barrido de «encima»** con la regla del nicho: `WHY_03` (empleado), `WHY_04` 🔒 (con `MASTER_DINERO_01` y el video «Cómo entra el dinero»), `WHY_05` 🔒 y `COMP_BIN_01` pasan a *aunque usted no esté presente* / *no depende de su presencia*. Se quedan `PERFIL_02` 🔒 y `ADV_OBJ_02` (empresario/independiente), `RETO_01` (lo que dijo el video del reto) y el índice de `arsenal_avanzado` (palabras de la persona). Las demás apariciones eran «por encima de».

## arsenal_inicial — v6.85: el activo en las dos preguntas clave (1 nov 2026)

Aprobado por el Director el mismo día que la Home y la Presentación pasaron a abrir con el activo (caso Daniela: la persona se llevó a casa «entrar al negocio»; lo que se retiene es la idea central, y el nombre de la marca ya dice «activo»).

- **`WHY_01` 🔒** — *«Por eso hicimos sencillo lo que antes era complicado: tener su propia empresa de distribución»* → *«…crear su propio activo, una empresa de distribución que no depende de su presencia»*. A «¿qué es CreaTuActivo?» se responde con el nombre, definido en la misma frase.
- **`WHY_02` 🔒** (doble fuente con `MASTER_WHY_02`) — el párrafo de la propiedad cierra con *«Eso es un activo: sigue produciendo aunque usted no esté presente.»*, detrás de su causa (la recompra). El arranque y la pregunta de cierre no cambian.
- **«Presencia», no «estar encima»** (investigación del mismo día): «estar encima» se entiende en todo el español (DLE: *vigilar con atención*), pero es el verbo de quien vigila — el dolor del empresario—; el empleado trae el tiempo (*«No tengo tiempo para otra cosa»*, 29 conversaciones; *«¿cuánto tiempo al día hay que meterle?»*) y para él *estar encima* es lo que le hace su jefe. «Encima» queda solo en `PERFIL_02` y `ADV_OBJ_02`, que les hablan a empresarios o independientes (corregido en la v6.86: `FREQ_10` nunca lo tuvo).

## arsenal_inicial — v6.84: `WHY_PROD_01` entrega el catálogo en el mismo turno (30 oct 2026)

Aprobado por el Director tras auditar la conversación de Juanma en WhatsApp (29 oct). Dijo «sí» a *«¿Le muestro los productos que mueven todo esto?»* y recibió el candado, que describía las cuatro líneas y cerraba con *«¿Le muestro el catálogo completo con precios?»*: tenía que decir «sí» otra vez para ver lo que ya había aceptado ver. No lo dijo. Fue además el único bloque largo de texto después de tres videos.

- **El candado abre con «Son 22 productos en cuatro líneas»**. Sale la línea de postura de la v6.46: escrita para quien pregunta con recelo si esto es vender café, después de una oferta del propio Queswa sonaba a que la persona se estaba yendo por las ramas, y su verbo final no pasa la prueba de la abuela. Sin ella, la primera línea sigue respondiendo la pregunta.
- **El backend pega el catálogo debajo del candado** (`catalogoBajoProductos` en el conductor, usado en `route.ts`): la línea del nodo 2.24 y el enlace con el ref del socio (en WhatsApp, `invited_by` de la ficha; en la web, el ref). En la página del catálogo no se pega.
- **La pregunta de seguimiento pasa a *«¿Le muestro las cuatro formas de empezar?»***, la siguiente del `RECORRIDO` de la bitácora después del catálogo, con destino escrito en `FREQ_03`. Índice y título, intactos: la recuperación no se mueve.
- No es un precipicio: en los 45 días previos, 17 de 21 personas siguieron conversando después de este candado. Se corrige porque pedir dos veces lo mismo es fricción, no por el caso suelto.
- Baterías en verde: salud, negocio (42 candados), clasificador 65/65, typos (106 = línea base), bitácora, productos, tráfico 25 oct y gestos.

---

## arsenal_inicial — v6.83: los videos del reto viven solo aquí (30 oct 2026)

Nacen `RETO_D43`, `RETO_D44`, `RETO_D45`, `RETO_D46`, `RETO_D50` y `RETO_D51`, aprobados por el Director el 30 oct. Los dos primeros son las notas del prompt (v5.20 y v5.22), que sale ese día (prompt v5.26); los otros cuatro, textos nuevos desde el guion grabado. El día 48 («No llegué solo») no se archiva: nada que un prospecto pregunte, y nombra a una persona.

- Sin precio en `RETO_D50` (el video dice «menos de 500.000 pesos»): la cifra la pone el pin.
- Sin el terremoto en `RETO_D46`: del terremoto solo se cuenta lo de `RETO_D39`.
- `RETO_D51` sin «jornada» (es de `RETO_D15`) ni «Nubank» en el índice: con «el fundador de Nubank», *«lo que dijo de Nubank y Rappi»* le salía a él (0.488) antes que a `RETO_D43` (0.468). Sin la palabra, `D43` 0.468 y `D51` fuera del top 3.
- Medido con paráfrasis (`medir-recuperacion-voyage.mjs`): cada uno sale primero en las suyas —*«lo de walt disney»*, *«lo de las dos horas después del trabajo»*, *«lo de amazon y los libros»*, *«la muchacha de los 3 hijos que madruga»*, *«lo de frisby»*, *«lo de las prioridades, Dios y la familia»*—. En once consultas de control (*cómo funciona el negocio*, *cuánto cuesta empezar*, *quiero ser socio*…) ninguno entra al top 3, salvo *«vi el video»* pelado, donde todo puntúa ~0,42 y `RETO_D51` sale 2.º detrás de `LUV_02`.

---

## arsenal_compensacion

### v8.13 — El GEN5 y el Binario dejan de comparar paquetes, y la vigencia del porcentaje se dice como hecho (2 oct 2026)

Aprobado por el Director tras auditar su prueba en el Dashboard. A «¿Le muestro cómo se suman las ganancias por la compra de paquetes…?» → «sí», el modelo compuso: *«es lo que produce ingreso desde los primeros días»* y *«Si usted tuviese ESP-1… solo cobraría $25 USD de esos $150 — los $125 restantes se van. Por eso el nivel con que usted abrió su sistema importa tanto»*. Las dos salían de material servido:

- **COMP_GEN5_08** cerraba con una *«Comparativa por paquete, sobre los mismos 62 paquetes comprados»* (ESP-3 $2,140 · ESP-2 –$1,070 · ESP-1 –$1,630) — la misma construcción de los tres empujones al ESP-3 que la familia retiró el 26 ago — y con *«se cobra desde el primero… Las dos corren en paralelo desde el primer día»*. Sale la comparativa; *«Esa comisión le entra a medida que se compran los paquetes.»* (la frase aprobada de `textoBonoPaquetes`) reemplaza la de los viernes, y el paralelo queda sin la marca de tiempo. La tabla del ejemplo y su total, intactos. En el `[Concepto Nuclear]`, *«Cada vinculación = un pago»* → *«Cada paquete que se compra = un pago»*.
- **COMP_BIN_02** traía un ejemplo con 10.000 CV (Kit $1,000 · ESP-3 $1,700 · *«Diferencia +$700 USD»*) y remataba *«sobre el mismo volumen la diferencia se nota en cada liquidación»*, que además es falso: el 17% rige seis meses. Sale el ejemplo; la frase final dice que el porcentaje de arranque rige el tiempo de la tabla y que después el sistema aplica el más alto entre la base del 10%, el rango y las promociones de Gano (lo mismo que COMP_BIN_11 y la pantalla 9 de la presentación).

**Revisado y NO tocado:** COMP_PAQ_04 dice *«El GEN5 queda activo desde el primer día, sin término»* — habla de la activación del bono, no del ritmo del pago; queda anotado por si el Director lo quiere revisar.

### v8.12 — Cuatro preguntas de cierre dejan de mandar el «sí» a otra parte (23 sep 2026)

Nace de la auditoría del tráfico real. María Angel, socia, dijo «Si» ocho veces seguidas entre las 8:03 y las 9:03 del 21 sep y recorrió un **anillo**: el ejemplo del GEN5 ofrecía el Binario, el Binario ofrecía las condiciones de cobro, y seis turnos después estaba de vuelta en el GEN5. Los turnos 10 y 11 fueron los turnos 4 y 5.

El anillo no lo causa una pregunta mal escrita. Lo causa que **cada fragmento lleva su oferta pegada al cuerpo y no puede saber de dónde viene la persona**. Medido sobre los 40: siete ofertas están repetidas en dos, tres o cuatro fragmentos distintos, y **solo dos de las cuarenta ofrecen algo fuera del plan de compensación**. Es un mundo cerrado con dos puertas.

Lo corregido, con el texto de cada oferta medido contra los 177 fragmentos reales **antes** de escribirse:

- **`COMP_GEN5_08`** ofrecía *el Binario* y el «sí» entregaba `COMP_BIN_08`, la tabla con cifras, cuando la cabecera de ese mismo fragmento manda entregarlo **después** del concepto y nunca como primera respuesta. Ahora ofrece la Regalía de Equipo y aterriza en `COMP_BIN_01` (0.593, puesto 1, margen 0.157).
- **`COMP_BIN_01`** y **`COMP_GEN5_04`** cerraban las dos con *un ejemplo con números*, texto que vivía en cuatro fragmentos con tres destinos posibles: lo elegía el azar del vector. Cada una nombra ahora el suyo — el Binario creciendo (`COMP_BIN_08`, 0.759) y los paquetes de la primera generación (`COMP_GEN5_05`, 0.711).
- **`COMP_BIN_10`** ofrecía *qué necesita para cobrarlo* sin decir cuál de las dos vías. Ahora nombra las tres condiciones del Binario (`COMP_BIN_06`, 0.663).

⏳ **Quedan seis ofertas repetidas** (la recompra semanal, el porcentaje alto, las tres formas de empezar, el ejemplo con números en otros dos fragmentos, los 50 PV y los rangos). No se tocaron: la salida de fondo es que la oferta se **elija** de un catálogo según el hilo en vez de ir pegada al fragmento, y eso está en diseño. Cifras, %, GCV, PV/CV y nombres del plan intactos.


### v8.11 — Las instrucciones para el modelo salen del cuerpo servido, y «activo» pasa al código (13 sep 2026)

Auditoría de las cuarenta respuestas con los lentes del día. Lo que el pie del archivo llevaba —«Reglas críticas para Queswa», el diccionario técnico y la tabla de bonos pendientes— **no se sirve** (el fragmentador corta antes) y se conserva como doctrina para quien edita. Lo que sí llegaba al modelo:

- **Tres *«Referencia interna — NO mostrar al prospecto»*** después de la pregunta de cierre de `COMP_MODELO_01`, `COMP_GEN5_01` y `COMP_BIN_01` → movidas verbatim al `[Concepto Nuclear]`, que el fragmentador recorta.
- **Cuatro instrucciones que narraban el error a evitar** —`COMP_BIN_08` (*«el período estaba mal… semanal… inflando al cuádruple»*, *«a mes 12 con 10% son $2.520.000»*), `COMP_BIN_10` (*«~$428K cada viernes»*), `COMP_GEN5_08` (*«COPIAR ESTA TABLA EXACTAMENTE… NO inventar»*) y `COMP_PAQ_04` (*«NUNCA digas "X meses de GEN5"»*)— → en el cuerpo queda **una línea en positivo** (*esta tabla se entrega tal cual, con sus rótulos y sus cifras, y toda cifra es mensual* · *los meses son del Binario; el GEN5 no tiene término*), y la narración va al concepto. La protección real de la tabla la dan el candado solitario y el pin de cifras del motor, no una advertencia dentro del texto.

**Léxico.** *Activo* dicho de la persona → del código, en `GEN5_09`, `PV_01`, `PV_04`, `CV_01`, `PV_09`, `BIN_06` (×2) y `BIN_09` (×2); *«le falta un activo en un canal»* se queda (plan). Candados: `COMP_BIN_05` *«acaba de entrar»* → *«acaba de vincularse»*; `COMP_MODELO_01` *«su propia red»* → *«sus propios clientes»* (Director, 13 sep). `BIN_10` *«por frente»* → *«por canal»* (el rótulo fijado en BIN_08). `GEN5_02` *«el paquete del nuevo… GENERA»* → *«el paquete que se compra determina lo que genera»*. `BIN_06` *«patrocinado»* → *«vinculado»*. `VIP_01` *«cuenta operativa»* → *«siga abierta»*, y sin *NO* en mayúsculas. `BIN_08` sin *CADA SEMANA / TODO / MISMO / UN / NO*, *«sin límite de profundidad»* → *«sin importar a qué profundidad esté cada compra»*, *«56 CV/persona»* → *«por cliente»*. Tildes en cuerpos (*valoración, liquidación, cómo funciona, jabón, sábado, café, cápsulas, activación mínima*) y un `**` suelto tras *dólar*.

**Cabecera y pie.** Tenía dos versiones a la vez (*Version 8.10* y *Versión actual v8.9*): queda una. *Enfoque* sin *«(No MLM tradicional)»*. El CHANGELOG viejo del pie (v6.1 · v6.0 · v5.2, que cerraba con *«38 respuestas»* cuando son 40) se movió aquí abajo. Índices sin cambio; despliegue con el orden sin ventana.

#### Historial movido del pie del archivo (verbatim, 13 sep 2026)


### v6.1 (03 May 2026) — Léxico Canónico
* Header: "Arquitectura de Activos" → "Arquitectura Patrimonial"
* Tuteo residual corregido (5 instancias): "Te pagan" → "Le pagan", "pierdes" → "pierde", "estes" → "esté", "pregunta/dame" → "pregunte/deme" (x2)
* "equipo de liderazgo" → "Dirección Estratégica" (2 instancias — Reglas Críticas + Formas de Ganar)
* Diccionario: "Lado de Mayor Tracción" → "Centro de negocios de Mayor Volumen Acumulado"

### v6.0 (12 Abr 2026) — Lujo Clinico / Usted
* Tuteo eliminado en los 38 fragmentos → Usted consistente
* COMP_MONEDA_01: "Estandar Financiero Global" + "tasa blindada" + "friccion logistica"
* COMP_MODELO_01: Reescrito — "Monetizacion de Doble Velocidad" (Velocidad 1 GEN5 / Velocidad 2 Binario). Sin Spotify/Netflix.
* "Piensalo asi:" → "Analogia:" en todos los fragmentos
* "Pierna Fuerte/Debil" → "Lado de Mayor Traccion / Lado de Compensacion"
* "ingreso residual" → "ingreso recurrente"
* Insight COMP_BIN_01: "verdadero ingreso residual" → "verdadero ingreso recurrente"

### v5.2 (19 Enero 2026)
* Protocolo Arquitecto + Respuestas Canonicas

**Fin del Arsenal de Compensacion v6.2**
**Total:** 38 respuestas documentadas + Diccionario Tecnico


### v8.10 — COMP_BIN_06 y COMP_BIN_09: cuatro cajas al mes, el equivalente a 50 PV (3 sep 2026)

*«Unas tres o cuatro cajas al mes, una a la semana»* dejaba creer que con menos alcanza (Director, sobre la prueba del 3 sep). Ahora: *cuatro cajas al mes, el equivalente a 50 PV*. Cifras del plan intactas. `COMP_GEN5_09` ya decía lo correcto —haber comprado un paquete empresarial y estar activo con la recompra—; lo que fallaba era el pin de cifras del motor, que le robaba la pregunta con solo ver «gen 5» (corregido en `route.ts`).

### v8.9 — Se probó y se descartó: la oferta del bono en el índice de COMP_GEN5_01 (3 sep 2026)

Sin cambios en el arsenal; queda el registro de lo medido. Las formas de ganar dejaron de numerarse (ver arsenal_12_niveles v6.17) y la tabla de los 12 Niveles cierra ahora con *¿Le muestro las ganancias por la compra de paquetes empresariales en su canal?*. En WhatsApp ese «sí» lo dicta el webhook; en la web buscaría con la pregunta y caía en `INV_05`. Se probó meter la oferta **literal y aparte** en el índice de `COMP_GEN5_01`: la oferta pasó a ganar (0.591), pero **el propio disparador se diluyó** — *qué es el bono gen5* bajó de 0.602 a 0.554 y pasó a perder contra `COMP_GEN5_02` (la tabla de cifras), que es el orden exacto que la doctrina prohíbe: cifras antes del concepto. Medido en laboratorio con el texto tal como lo embebe el fragmentador (`title\n\níndice`), validado contra producción (0.554 y 0.591 exactos). **Se revirtió el índice.** ⏳ Pendiente: en la web, un «sí» a esa oferta no tiene destino escrito; la salida correcta es un fragmento corto propio, no alargar uno existente.

### v8.8 — Paquetes y los sueltos: cierra la auditoría de los 40 (26 ago 2026)

Quinta y última fase. **Cifras, porcentajes, GCV, PV/CV y nombres del plan intactos.**

⚠️ **Un error de hecho, y era el más visible.** `COMP_MONEDA_01` abría diciendo que *"el ecosistema corporativo **opera** en más de **70 jurisdicciones**"*. La constante canónica es **más de 60 países** —fijada el 8 ago 2026 contra los sitios oficiales de Gano Excel, porque la cifra de 70 no la sostiene ninguna fuente—, y el fragmento la contradecía en su primera línea.

**Y era también el peor párrafo de jerga del corpus:** *"moneda de reserva estándar para valorar su infraestructura"*, *"para anular su exposición al riesgo de volatilidad cambiaria local"*, y un remate sobre *"la fricción logística de bancarizar sus regalías"*. Ninguna de las tres pasa el test Beto. Hoy dice lo mismo en llano: el plan se valora en dólares para que sea igual en todos los países, y la conversión la asume Gano Excel.

**Un empujón más contra el Kit**, el cuarto del arsenal: *"el Kit NO tiene GEN5. Si desea ganar por **expansión de red**, necesita mínimo ESP-1"* — con la doble falta de menospreciar el paquete pequeño y de nombrar el crecimiento como **expansión de red**, que es gente y no producto.

**`COMP_VIP_01` estaba escrito en consultor:** *"posicionar su canal con **apalancamiento estratégico**"*, *"esta **flexibilidad operativa** convierte al VIP en una **vía de entrada accesible**"*, *"cuando el **perfil madura**"*. Reescrito en llano.

**Cuatro títulos de 332 a 345 caracteres** —los de composición de paquetes, con once y doce variantes de disparador cada uno— recortados a dos preguntas, y las tildes de todo el tramo.

---

**El cambio estructural de todo el arsenal: de 6 preguntas de cierre a 40 de 40.**

Este arsenal se comportaba como un manual — entregaba el dato y paraba, casi siempre bajo un rótulo **«Insight:»** que era conclusión de informe, no conversación. **Los 22 «Insight:» desaparecieron**; cada uno pasó a prosa con una pregunta de seguimiento medida contra el corpus. ⚠️ Dos de ellos, además, eran donde vivía el problema: la cifra de rango Diamante presentada como alcanzable, y el empujón del ESP-3 contra el Kit.

Y **tres preguntas de cierre vivían DENTRO de un `<verbatim_lock>`** (`COMP_MODELO_01` no, pero sí `COMP_BIN_01`, `COMP_BIN_05` y `COMP_GEN5_01`), contra el contrato de prefijo: el candado protege el argumento, la pregunta tiene que poder adaptarse.

**Balance de la auditoría completa del arsenal (v8.4 → v8.8):**

| | Antes | Ahora |
|---|---|---|
| Fragmentos con pregunta de cierre | 6 / 40 | **40 / 40** |
| Rótulos «Insight:» | 22 | **0** |
| Títulos truncados por el fragmentador | 5 (cuatro con candado) | 0 |
| Títulos de más de 90 caracteres | 11 | 0 |
| Cuerpos con palabras sin tilde | 22 | 0 |
| Tablas de ciclos congeladas en enero | 2 | 0 |
| Empujones contra el Kit / el paquete pequeño | 4 | 0 |

⏳ **Lo que queda anotado y sin resolver:** el choque de `COMP_GEN5_01` con `GEN5_02`/`GEN5_08` (se resuelve consolidando la familia, no retocando índices) · · y los precios en COP duros de `COMP_PV_06`, `COMP_PAQ_01` y `COMP_MONEDA_01`, que van con el pendiente general de moneda por producto.

Verificación: clasificador 58/58 · guardarraíles de salud y negocio en verde · 0 frases vetadas sobre 172 fragmentos · benchmark 37/40 puesto 1, 40/40 top 3.

---

### v8.7 — La familia PV/CV, y una contradicción de cifras entre fragmentos (26 ago 2026)

Cuarta fase. Léxico y narrativa — **salvo una excepción que hay que mirar de frente.**

⚠️ **DOS FRAGMENTOS DABAN CV DISTINTO PARA EL MISMO PRODUCTO.** `COMP_PV_08` traía *Cápsulas Ganoderma 41/**30*** y *Jabón Gano **10/8***, mientras `COMP_PV_06` y `COMP_CV_01` —que **coinciden entre sí** y traen el **código de producto** del back office (801, 301)— dan **41/34,5** y **10,4/8,9**. Se alineó `COMP_PV_08` a esas dos.

✅ **Confirmado por el Director el 26 ago 2026:** los valores correctos son **41 / 34,5** y **10,4 / 8,9**. La tabla que discrepaba era la de `COMP_PV_08`, rotulada *"de referencia"* y escrita con nombres comerciales en vez de códigos — retecleada a mano, con los dos decimales caídos al copiar (34,5 → 30 · 10,4/8,9 → 10/8).

⚠️ **Las tres tablas tienen que moverse juntas.** Si algún día cambia un PV o un CV, se toca en `COMP_PV_06`, `COMP_CV_01` **y** `COMP_PV_08`. Anotado en la cabecera de la que se desincronizó.

**Un ejemplo que cruzaba dos ciclos.** `COMP_PV_02` acumulaba PV empezando el **domingo** y terminando el **sábado**, con el remate *"lo que importa es su PV total al cierre del ciclo (domingo)"*. Pero el ciclo va de lunes a domingo, así que esa primera compra caía en el ciclo anterior y el ejemplo se desmentía solo. Cambió el día de arranque a **lunes**; ninguna cifra se tocó.

**`COMP_CV_01` decía «su equipo»** en la columna que explica quién genera el CV — el colectivo es **su canal**.

**Siete «Insight:» más** convertidos en prosa con pregunta de seguimiento. Con esta fase, la familia PV/CV pasa de **cero** preguntas de cierre a diez.

**Nueve títulos** reescritos en forma de pregunta y con tildes —los de `COMP_PV_08` y `COMP_PV_09` tenían cuatro y cinco preguntas— y las tildes de los diez cuerpos.

**Lo que se midió y se dejó, con su motivo:**
- *"¿Qué son los PV?"* la gana `COMP_CV_01` (0.567) sobre `COMP_PV_01` (0.555), y *"¿qué productos compro para mis 50 PV?"* la gana `INV_06` de arsenal_12_niveles (0.631) sobre `COMP_PV_08` (0.619). **Los dos márgenes son de una centésima y los dos correctos quedan en puesto 2**, dentro del top-3 que entrega el motor. La lección del día es que estos desvíos rara vez se arreglan retocando el índice; se anotan y se miden en bloque.
- **`COMP_PV_06` conserva sus precios en COP duros.** Es la tabla interna del socio —la que `route.ts` protege con tres guardas que exigen PV/CV/puntos— y su localización va con el pendiente general de moneda por producto, aplazado por el Director hasta tener la lista en USD.

Verificación: clasificador 58/58 · guardarraíl de negocio verde · 0 frases vetadas sobre 172 fragmentos.

---

### v8.6 — La familia GEN5 contaba personas, no compras (26 ago 2026)

Tercera fase. **Ninguna cifra cambió** — lo que cambió es **qué se cuenta**.

**El defecto era sistemático.** La regla lleva meses escrita —*el GEN5 se cuenta en COMPRAS, nunca en personas; «por cada paquete empresarial que se compra», jamás «cada vez que un socio nuevo entra»*— y toda la familia la incumplía:

| Dónde | Qué decía |
|---|---|
| Título de `GEN5_04` | *"cuando alguien se vincula"* |
| Título de `GEN5_08` | *"cuánto gano si conecto 2 personas"* |
| Cuerpo de `GEN5_08` | *"usted conecta 2 → ellos conectan 2 cada uno"*, columna **Vinculaciones**, *"las 62 vinculaciones"* |
| Tablas de `GEN5_05` | filas **Socio 1**, **Socio 2** |
| `GEN5_06` | *"por cada vinculación en su quinta generación"* |
| `BIN_08` | *"GEN5 — una vez por vinculación"* |

Es la escalera de gente: la silueta exacta que el prospecto reconoce como pirámide, dibujada en las tablas del bono que más se consulta. Hoy todo se cuenta en **paquetes comprados**, con los mismos números.

⚠️ **Y la progresión geométrica en dígitos seguía viva.** La v7.9 de este arsenal dice que salió del corpus; `GEN5_08` la conservaba entera en prosa (*"usted conecta 2 → cobra 2 bonos; ellos conectan 2 cada uno → 4 bonos más"*). Sobrevivió al barrido igual que *"toda una organización"* en avanzado.

**Tres empujones al ESP-3 contra el paquete pequeño**, la misma construcción del *"41% sobre la mesa"*: *"con ESP-1 siempre deja dinero en la mesa"* · *"la diferencia es 6x en Gen 1"* · *"ESP-3 captura $300 USD, ESP-1 captura $50"*. El motivo de retirarlos es **de campo, no de cumplimiento**: doce años del Director muestran que matizar los bonos hace que la gente pregunte *"o sea que si yo arranco usted se gana 675.000 pesos"*. El techo se explica; no se usa para hacer sentir mal a quien mira el paquete pequeño.

**Dos tablas congeladas en enero.** `COMP_GEN5_07` y `COMP_PV_03` imprimían *Ciclo 893 (13-19 Ene)* con su calendario del mes. CLAUDE.md ya tenía señalada la de PV_03 —*"una tabla escrita se congela"*— y seguía ahí. **El ciclo se calcula, no se recuerda:** `respuestaCiclo()` lo dicta desde el motor; los fragmentos ahora explican **la regla**, y el número y las fechas los pone el código.

**Y una fórmula expuesta al prospecto:** `COMP_GEN5_02` servía `Cobro = min(mi_techo, lo_que_genera_nuevo)` en notación de código, contra la doctrina de que la matemática se demuestra con números y no con fórmulas.

**Seis «Insight:» más** convertidos en prosa con pregunta de seguimiento, y las tildes de toda la familia.

⏳ **CHOQUE ABIERTO, medido y sin resolver.** *"¿Qué es el bono GEN5?"* la gana `COMP_GEN5_02` (0.624) y *"explíqueme el Gen5"* la gana `COMP_GEN5_08` (0.644): `COMP_GEN5_01` —la canónica, con candado— queda en **puesto 2**. Se probaron tres redacciones del índice y **ninguna lo movió**; el atractor no está en el índice, igual que en `OBJ_01`. La causa probable es que `GEN5_02` y `GEN5_03` responden casi lo mismo —el techo— y entre las dos concentran el vocabulario del bono. **Se resuelve consolidando la familia, no retocando índices.** Queda en top-3, así que el motor sí la entrega.

Verificación: clasificador 58/58 · guardarraíl de negocio verde · 0 frases vetadas · benchmark 37/40 puesto 1, 40/40 top 3, margen medio 0.064.

---

### v8.5 — La familia Binario: la bola de nieve contaba gente (26 ago 2026)

Segunda fase. **Cifras, porcentajes, GCV, PV/CV y nombres del plan intactos** — solo léxico y narrativa, por instrucción del Director.

**Lo más grave iba bajo candado.** `COMP_BIN_01` decía:

> *"Piénselo como una bola de nieve rodando montaña abajo: usted arranca con unos pocos socios, y **cada uno de ellos arma su propia red** de clientes y socios. **La bola crece sola**, y todo lo que se mueve ahí adentro le paga a usted."*

Dos defectos graves en una sola analogía, entregada carácter por carácter: **cuenta la escalera de personas** —la silueta exacta que el prospecto reconoce como pirámide— y **crece sola**, promesa de esfuerzo mínimo. Y encima era una mini-tesis de tres frases con remate propio, no un puente.

En su lugar, el crecimiento **por acumulación**: *"cada vez que alguien vuelve a pedir, ese consumo se suma al que ya venía moviéndose. No se arranca de nuevo cada mes."*

⚠️ **La bola de nieve de `COMP_MODELO_01` se conserva, y no es contradicción.** Allá acumula **compras** —*"el volumen crece con cada compra que se repite"*—, que es la forma correcta. **El defecto nunca fue la analogía: era contar personas con ella.** Anotado en la cabecera para que nadie la borre por simetría.

**Una tabla correcta convertida en promesa.** El *Insight* de `COMP_BIN_08` decía *"un Diamante puede generar $36 millones COP/mes de forma recurrente mientras su canal esté activo"*: toma una cifra **condicionada a rango** —Diamante pide 12.000 CV semanales— y la presenta como alcanzable con solo estar activo, justo en la frase más citable del fragmento. La tabla no se tocó; el remate ahora dice que esas cifras son **el techo de la tabla, no el punto de partida**.

**Y el empujón del ESP-3 contra el Kit.** *"Mismo equipo, mismo volumen. ESP-3 captura $700 USD MÁS por semana que Kit"* es el mismo defecto del *"41% sobre la mesa"* retirado hoy de `NIVELES_03`: le dice a quien mira el Kit que está perdiendo — lo contrario de lo que muestran doce años de campo del Director. Además *captura $700 por semana* presupone el ingreso.

**El patrón de la familia era «Insight:».** Seis de los once terminaban con ese rótulo de informe, sin proponer paso. Los seis pasan a prosa con pregunta de seguimiento medida contra el corpus.

**Más:** *operar* retirado de `COMP_BIN_11` (*"el ingreso recurrente opera mediante…"* → *funciona por emparejamiento*) · su cierre dejó de pedir acuerdo · cuatro títulos de cinco y seis preguntas recortados a dos · *"cuánto gano si mi **equipo** crece"* → **su canal** · y las tildes de los seis cuerpos que no las tenían.

⚠️ **Las preguntas de cierre de los dos candados salieron del candado.** Vivían dentro, contra el contrato de prefijo: el candado protege el argumento y la pregunta tiene que poder adaptarse.

Verificación: clasificador 58/58 · guardarraíl de negocio verde · 0 frases vetadas · cada fragmento de la familia encabeza su consulta (0.600 · 0.647 · 0.593 · 0.659).

---

### v8.4 — Los cinco títulos que el fragmentador cortaba, y cuatro eran los candados (26 ago 2026)

Primera fase de la auditoría del arsenal de compensación. **Diagnóstico estructural de los 40 antes de tocar nada:**

| Hallazgo | Alcance |
|---|---|
| **Sin pregunta de cierre** | **34 de 40** |
| Títulos truncados por el formato de comillas | 5 — y **cuatro son los fragmentos con candado** |
| Títulos largos (>90 car.) | 11, cuatro por encima de 320 |
| Palabras sin tilde en el cuerpo | 22 de 40 — los cuatro candados, limpios |
| Léxico retirado en cuerpos servidos | 1 (*escalar*, COMP_VIP_01) |

⚠️ **La nota de CLAUDE.md que daba este arsenal como pendiente de migrar a índices está vencida:** los 40 ya lo tienen.

**Lo aplicado en esta fase — solo los bugs, sin tocar copy ni cifras.** Cinco cabeceras usaban `### ID: "A" / "B" / "C"`, y el regex del fragmentador corta en la primera comilla de cierre: en la base solo llegaba la primera pregunta. Es el mismo bug de `ADV_VAL_05` y de `FREQ_04_PUENTE`, aquí multiplicado por cinco — y **cuatro de los cinco son `COMP_MODELO_01`, `COMP_GEN5_01`, `COMP_BIN_01` y `COMP_BIN_05`, los que van bajo candado**. `COMP_BIN_05` servía con el título *"Cuándo me pagan?"* a secas: sus otros cuatro disparadores nunca llegaron al embedding. De paso ganaron las tildes, que tampoco tenían.

**Y un desvío que el arreglo destapó.** *"¿Qué es la Regalía de Equipo?"* la ganaba `ADV_SIST_03` —que habla de enseñarle a su equipo— por **0.002**, solo por la palabra *equipo*. La causa era que el índice de `COMP_BIN_01` **repetía el título** y no aportaba una sola palabra del prospecto. Con la comisión del consumo dicha en llano pasa de 3/6 a **5/6** en el arnés, y en producción encabeza sus dos consultas canónicas (0.473 · 0.616).

**El camino acordado para lo que sigue:** las 34 preguntas de cierre **por familias** —GEN5, PV, Binario, Paquetes—, midiendo cada destino contra el corpus; después los once títulos largos uno por uno; y al final el contenido fragmento por fragmento, con **cifras, porcentajes, GCV, PV/CV y nombres del plan intactos**.

---

### v8.3 — La comisión del GEN5 se cotiza en la moneda del visitante (25 ago 2026)

La v8.2 le dio cifras a COMP_GEN5_01, y quedaron escritas en **pesos colombianos dentro de un `<verbatim_lock>`** — un texto que se entrega carácter por carácter. La regla de moneda por país dice que a un visitante de Estados Unidos se le cotiza en dólares, y el pin que resuelve eso (`getPinCifrasGEN5`) solo dicta cuando la persona **pide el ejemplo**, no cuando pregunta *«¿qué es el GEN5?»* en frío. Un prospecto con número +1 recibía COP.

Se aplica el mismo reparto que ya usaba FREQ_03: **el candado pone el texto, el pin pone la cifra.** El candado trae `[GEN1]` y `[GEN2_5]`; los llena `getPinComisionGEN5(country)` en `route.ts`, que se inyecta cuando el contexto trae este fragmento. Colombia → solo COP · Estados Unidos → USD limpio · resto → USD con COP entre paréntesis.

⚠️ **La regla general:** una cifra que depende del país **no puede vivir dentro de un candado**. Al escribir un fragmento con cifras y `<verbatim_lock>`, el hueco va en el candado y la cifra en un pin.

Cifras del plan intactas.

### v8.2 — El GEN5 lleva su rango en la primera respuesta (24 ago 2026)

Trabajo de otra sesión, documentado aquí el 25 ago al encontrarlo sin entrada en el CHANGELOG. **Verificado antes de desplegarlo:** las cifras cuadran con la tabla del propio arsenal (Gen 1 $675.000 · Gen 2-4 $90.000 · Gen 5 $180.000 para Visionario) y con el pin del motor en `route.ts`; el techo de $112.500 para Inicial también. La batería del guardarraíl de negocio trae un caso para el copy nuevo y pasa.

**COMP_GEN5_01 pasa a llevar el rango por generación**, anclado al paquete propio (decisión del Director). El razonamiento: quien pregunta cómo gana pronto está preguntando **cómo recupera lo que puso**, y en abstracto esa cuenta se la hace el prospecto solo, casi siempre hacia arriba. Acota la doctrina del 7 ago, que dejaba la primera respuesta sin cifras.

⚠️ **La compra se nombra sin persona** —*comprado en su canal de distribución*—, que es registro de gran distribución; nombrar a quien compró devuelve la escalera de gente. ⚠️ **Sin precio de entrada en el mismo mensaje**: una inversión al lado de un rendimiento es una proyección de retorno.

⚠️ **La pregunta de cierre nombra el paquete a propósito**: el pin del motor decide el tipo de ejemplo por la oferta y su default es la renta, así que un cierre que no nombraba la vía hacía que el «sí» entregara el ejemplo del Binario después de haber explicado el GEN5.

Cifras, %, CV/PV y tasas intactas.

### v8.1 — El Binario se explica por emparejamiento (23 ago 2026)

Lo que dijo el Director: en la práctica «compensados» siempre hay que explicarlo, y «lado menor» produce en muchas personas una sensación de injusticia —*«¿por qué la compañía me paga solo por un lado?»*—, cuando el problema real es que el léxico no pinta lo que ocurre: la compañía toma puntos de LOS DOS lados. La palabra es **emparejar** (sola: sin «pares», sin «compensados»), y los dos frentes se nombran **canal izquierdo y canal derecho** —no «sus dos lados» ni «centros de negocio», porque estas preguntas llegan cuando la persona aún no sabe que hay dos centros, y «canal» le dibuja producto moviéndose, no personas—. «Opera» y «mecánica» valen en este contexto: el léxico vigente manda sobre la prohibición vieja. Párrafo canónico construido con Gemini y el Director, ejemplo 1.000 / 5.000 (con 2.000, sobrante y emparejado eran ambos 1.000 y se confundían).

Barrido en nueve lugares: BIN_01 (referencia interna, que se indexa), BIN_02, BIN_06, BIN_08 (bullets, regla crítica, tabla, nota del mes 18, instrucción interna — y de paso «retiro semanal de por vida» e «ingreso inmediato», dos frases vetadas que seguían ahí), BIN_09, BIN_11, y el glosario (*«Lado de Compensación: el lado con MENOS puntos. Este es sobre el que le pagan»* era la frase de la injusticia, literal).

**Corrección de doctrina:** BIN_09 y el glosario afirmaban que el CV «NUNCA se pierde… se congela, no se borra». Falso: los puntos guardados se pierden si la persona deja de estar activa con su recompra mensual (50 PV). Reescrito con el ejemplo 1.050 / 5.070 y la observación del Director de que una caja a la semana se queda corta en la práctica.

**Nuevos:** BIN_06 reescrito con los tres requisitos en llano (activo con recompra · un cliente o distribuidor activo *patrocinado directamente* en cada canal · 100 puntos emparejados, se paga por centenas), separando lo que pausa el pago de lo que borra los puntos · GEN5_09 (las dos condiciones del GEN5, que estaban regadas en tres fragmentos) · PV_09 («¿cómo así una caja a la semana?» → cuatro cajas en el ciclo de cuatro semanas → 60 PV).

### v8.0 — Los productos se nombran como los ve el cliente (22 ago 2026)

Prueba del Director, 22 ago: la persona dijo «sí» a *"¿le muestro el catálogo completo con precios?"* y recibió **la tabla de puntos del plan** — 22 filas con código interno, PV, CV y precio, con los nombres en inglés del back office (*Gano Fresh Toothpaste*, *Gano Transparent Soap*, *Reskine Collagen Drink*) y *Piel8Brillo*, que es Piel&Brillo con el «&» corrompido. Esa tabla existe para el socio que calcula su recompra; servida a un prospecto como catálogo, le dice que el negocio no sabe ni el nombre de sus productos.

**Dos causas, dos arreglos.** (1) En el motor, la PRIORIDAD 1.5 del clasificador mandaba *"catálogo con precios"* a compensación a propósito, por un motivo de abril que dejó de existir en mayo cuando las tablas del catálogo recibieron su `<verbatim_lock>`; ahora la lista de precios va al catálogo y COMP_PV_06 queda para quien pregunta por **puntos**. La puerta directa a COMP_PV_06 exige PV/CV/puntos en el mensaje. (2) En este arsenal, **57 ocurrencias** renombradas en COMP_CV_01 · COMP_PAQ_02–05 · COMP_PV_06 · COMP_PV_08: los nombres son los del catálogo —Ganocafé Clásico, Jabón Gano, Jabón Transparente, Gano Fresh (pasta dental), Shampoo/Acondicionador/Exfoliante Piel&Brillo, Reskine Colágeno, Cápsulas Ganoderma/Excellium/Cordygold, Cápsulas Luvoco Suave/Medio/Fuerte, Máquina LUVOCO—. Ninguna cifra del plan cambia. ⚠️ `arsenal_ganocafe` (tenant ecommerce) conserva dos nombres en inglés; pendiente, no es de este canal.


### v7.7 — Cada vía se nombra por lo que la mueve (9 ago 2026)

Decisión del Director, después de que la investigación encargada a Gemini devolviera pensamiento útil y copy inservible (ocho nombres tipo *Bono de Habilitación de Nodos Comerciales*, y las tres frases propuestas en tuteo). Lo que sí se rescató de ese informe: **el criterio del artículo 2 de la Ley 1700** —cuando el discurso se centra en intermediar personas en vez de productos, cruza la línea regulatoria— y la lógica de preparación del canal.

**El problema era de hecho, no de tono.** El GEN5 se presentaba por su **velocidad** y el Binario por su **duración**, y las dos etiquetas estaban mal. La de velocidad además era **falsa**: la compra de un paquete empresarial es **esporádica**. Lo único que se puede afirmar es *cada vez que ocurre* — sin ritmo prometido y sin plazo. La de duración estaba vetada desde el 8 ago por ser promesa de perpetuidad.

**El daño que esto corrige ocurre aguas arriba, y es dato de campo.** Doce años de observación del fundador:

> *"Aún las personas que llevan años siguen viendo más llamativo el GEN5 que el ingreso recurrente. Es algo que daña. La gente piensa: rápido traigo a 5, que traen 5, que traen 5 — y solo con esa idea le inyecta la idea de la pirámide a su prospecto."*

No se deforma la cabeza del prospecto: se deforma la de **quien explica el negocio**. La prueba del canal del 9 ago lo documenta — el prospecto salió con una sola cifra en la cabeza, la del GEN5, cero cifras del recurrente, y dos frases nuestras diciéndole que esa es la rápida.

**Vocabulario canónico:** `GEN5 = compra de paquetes empresariales` · `Binario = consumo recurrente` · `colectivo = su canal`.

⚠️ **La función se conserva**, porque sin ella no se entiende para qué hay dos vías: el GEN5 es la plata que financia el crecimiento temprano. **Decir para qué sirve no es decir qué tan rápido llega.** Se conserva también la distinción que ya existía y no tiene adjetivo: *esta le paga mientras construye, y la otra le paga por lo que ya construyó*.

⚠️ **`colectivo = su canal`, y cuando el colectivo hace algo humano se nombra a quién** (*sus clientes*, *sus socios*). Un canal es un conducto y no consume — se vio al probar el reemplazo contra las frases reales: aguantaba en 6 de 7, y la que rompía era *"su organización sigue consumiendo"*. Y una sola palabra no puede cargar a la vez la red de clientes y la de dueños de canal. Nombrar a quién sí puede, es más concreto, y **mete al consumidor dentro de la frase, que es donde la Ley 1700 quiere verlo**. Se descartó *red de consumo* (propuesta de Gemini como «la más segura jurídicamente») porque **describe mal la mitad del modelo**: el GEN5 no paga por consumo.

⚠️ **Los disparadores conservan las palabras del prospecto** — *"¿cómo se gana rápido?"* sigue siendo trigger de COMP_GEN5_01. Son su vocabulario, no el nuestro; sin ellos la pregunta deja de encontrar respuesta. Es la distinción que ya aplica `auditar-frases-vetadas.mjs`.

**Retrieval medido antes y después** (línea base capturada ANTES de purgar, corrigiendo el método que falló en v7.6): **7 de 9 consultas conservan el mismo ganador**. Los dos cambios no son regresiones — *"¿se gana por las compras de paquetes?"* pasó de COMP_GEN5_04 a **COMP_MODELO_01**, que es mejor porque explica las dos vías y abre por el recurrente; y *"¿cómo funciona el plan de compensación?"* cambió entre dos fragmentos **ambos bajo el umbral de 0.4**, hueco preexistente. Mejora principal: *"¿qué es el Bono GEN5?"* de 0.618 a **0.643**.

**Alcance:** COMP_MODELO_01 (frase puente), COMP_GEN5_01 (apertura + cabecera), COMP_GEN5_08, COMP_PAQ_04, COMP_VIP_01 (cinco instancias, la peor: negaba *«No es Renta Vitalicia»*, que nombra el elefante para descartarlo), la REGLA DE ORO, y la pestaña visible de la servilleta (`INGRESO INMEDIATO` → `INGRESO POR PAQUETES`). ⚠️ **No se tocó el fallback de `route.ts`** — la regla del proyecto lo prohíbe y los dos prompts vivos en Supabase ya están limpios, verificado.

**Estado: 0 apariciones del léxico retirado en fragmentos · 38 fragmentos por tenant, iguales · 0 hits del auditor · 42/42 en la batería.** Queda `dashboard/arsenal_cierre`, que es de queswa.app y repositorio aparte.

**Pendientes anotados:** las **51 apariciones de *su organización*** en tres arsenales (barrido aparte, decidido hacerlo después de este para poder atribuir regresiones) · la progresión **«1, 2, 4, 8»** de `arsenal_avanzado`, que es el mismo inyector de pirámide escrito por nosotros · el bloque *LENGUAJE APROBADO* del fallback, que todavía lista *«estructura de ingresos recurrentes»*, jerga que los arsenales ya retiraron.

### v7.6 — La unidad del GEN5 es la generación (9 ago 2026)

Lo detectó el Director revisando la prueba del canal: recordaba que el marco desarrollado con el agente anterior era otro. El conteo lo confirmó — **`COMP_GEN5_01` era el único fragmento GEN5 que contaba en niveles**:

```
COMP_GEN5_01     niveles: 3   generaciones: 2   ← el único
COMP_GEN5_03     niveles: 0   generaciones: 2
COMP_GEN5_04     niveles: 0   generaciones: 1
COMP_GEN5_06     niveles: 0   generaciones: 2
```

Más el ejemplo dictado por `route.ts` (*"Generación 1 — 5 paquetes"*) y **la referencia interna del propio COMP_GEN5_01**, que ya decía *generaciones 2 a 4*. El fragmento se contradecía consigo mismo, y es el primero que se entrega sobre el bono: el que fija el marco antes de que lleguen las cifras. En la prueba del 9 ago el prospecto oyó las dos versiones en turnos consecutivos.

⚠️ **No es una traducción a lenguaje llano — es lo contrario.** *Generación* es la nomenclatura del propio plan (GEN5 = cinco generaciones), así que el cambio **restaura** la regla de que la nomenclatura va literal. Y la generación es una unidad **horizontal**: dice quién vino después, no cuánto se baja. La imagen vertical es la del esquema que el prospecto teme, y esta respuesta suele llegar uno o dos turnos después de esa objeción.

⚠️ **El Binario conserva su descriptor.** En `COMP_BIN_08` y `COMP_BIN_10`, *sin límite de profundidad* es el término propio de ese bono y no tiene equivalente en generaciones. Barrer por barrer habría sido el error opuesto. Verificado: 0 apariciones de *niveles de profundidad* en todo el corpus, y las del Binario intactas.

**Trade-off medido, y la decisión.** La cabecera creció ~460 caracteres y eso mueve la recuperación en las dos direcciones:

| Consulta | cabecera larga | recortada |
|---|---|---|
| *"¿Qué es el Bono GEN5?"* (disparador primario) | **0.621 · #1** | 0.505 · #4 |
| *"explícame el Gen5"* | 0.616 · #1 | 0.592 · #1 |
| *"¿cómo se gana rápido?"* | 0.429 · #9 | 0.499 · #3 |

Se conserva la larga: optimiza el fragmento para su propia pregunta primaria. La que pierde la gana `COMP_MODELO_01`, que responde *cómo se gana* y **cierra puenteando al GEN5** — verificado en la conversación real del 9 ago, donde ese puente funcionó.

Cifras, %, CV/PV y tasas INTACTAS.

⚠️ **Anotado, sin tocar:** la REGLA DE ORO de la cabecera del arsenal todavía dice *"Binario=Renta Vitalicia"*. *Renta vitalicia* es promesa de perpetuidad — la regla del 8 ago es que la recompensa se nombra por su **repetición**, no por su duración. Es de cara interna, pero conviene resolverlo en la revisión de `arsenal_compensacion`.

## Barridos transversales

### Vocabulario del colectivo, del rol y del fabricante (9 ago 2026)

Un solo pase sobre `arsenal_inicial`, `arsenal_compensacion`, `arsenal_avanzado` y `arsenal_12_niveles`, decidido junto tras la pregunta del Director: *"¿cómo vamos a llamar a nuestros dueños de canal?"*.

**Los tres registros del rol quedaron así:** a él, en segunda persona, **sin título** — *usted es el dueño* (decisión del 8 ago; un cargo evoca hojas de cálculo y le pide una identidad que no se atribuye). A los suyos, en tercera, **socios** — ya era lo dominante con 81 usos, y convive con *clientes preferenciales* para quienes solo consumen. En el código, **constructor** (`constructor_id`, `constructor_slugs`), que **no se migra**: es una migración de base de datos sin beneficio de cara al prospecto.

| Barrido | Instancias | A |
|---|---|---|
| *su organización* | 67 | **su canal** |
| …donde el colectivo actúa | 8 | **se nombra a quién** (*sus clientes*, *sus socios*) |
| *Propietario* | 31 | **socio** |
| *su socio logístico/financiero/digital* | 12 | **Gano Excel** / **Queswa** |

⚠️ **«Organización» no era un residuo.** La eligió deliberadamente el barrido del 20 jul para reemplazar *red*, conservando *canal de distribución* aparte. Esta es la tercera iteración sobre la misma palabra. El modelo nuevo es más limpio porque **elimina el término intermedio ambiguo**: el canal es la estructura y su volumen; cuando hacen falta las personas, se nombran.

⚠️ **La colisión de «socio» se resolvió sola.** Medida antes del barrido: *socio* significaba Gano/Queswa en 9 fragmentos y la gente del canal en 1. Pero los 9 eran todos de fragmentos **sin revisar** — los revisados ya decían *Gano Excel* por su nombre desde v5.60, cuyo argumento se aplicó aquí: *un rótulo interno le confirma la duda a quien duda*.

**Usos legítimos conservados:** *la organización dirigida por Luis Cabrejo* (es CreaTuActivo, la empresa) · *no es mala organización* en OBJ_01 (otro significado) · *extracto propietario de Ganoderma* · *"Total organización"* como rótulo de la tabla de `arsenal_12_niveles`, que está alineado con el simulador del deck y desincronizarlo rompería el funnel ([[project_reto_12niveles_no_migrar]]).

**Medición.** Línea base capturada **antes** de purgar: **21 de 23 consultas conservan el mismo fragmento ganador**. Los dos cambios son empates de milésimas — *"¿qué son los 12 niveles?"* pasa de la tabla a la definición (mejora) y *"¿el consumo de mi hogar cuenta?"* cruza por 0.001, mientras la pregunta principal de ese fragmento sigue resolviendo a 0.620. Se decidió **no** empujar el embedding para ganar un empate de milésimas: eso es afinar contra la propia prueba, y FREQ_25 ya tiene reescritura pendiente por otras razones.

**Hueco preexistente destapado:** `PERFIL_01` tenía el disparador *"yo no sirvo para vender"* pero no *"no sé vender"* — la mudanza de v5.65 cubrió una forma y no la otra. Se sumaron las dos variantes.

**Estado: 0 apariciones de los tres términos en fragmentos · 145 por tenant, idénticos · 0 hits del auditor · 42/42 en la batería, en los dos tenants.**

### Progresión geométrica retirada y concordancia corregida (10 ago 2026)

*(transversal: `arsenal_inicial` v5.79 · `arsenal_compensacion` v7.9 · `arsenal_avanzado` v13.2)*

⚠️ **El `1, 2, 4, 8` era el inyector de pirámide, escrito por nosotros.** Es exactamente lo que el Director describió el 9 ago —*"la gente piensa: rápido traigo a 5, que traen 5, que traen 5, y solo con esa idea le inyecta la pirámide a su prospecto"*— puesto en dígitos, y contando **socios**, no compras. Vivía en dos respuestas: `METH_01` de avanzado y `NET_01` de inicial.

**Se retiró solo el inciso.** Las dos frases quedan completas y más fuertes sin él — *"hace exactamente lo mismo que usted"* y *"su canal se multiplica sin depender del talento de cada quien"* — porque el mecanismo se dice entero **sin dibujarlo**. La duplicación transferible sigue siendo el argumento; lo que sale es su representación numérica.

⚠️ **Concordancia rota por el barrido del 9 ago.** Cambiar *organización* (femenino) por *canal* (masculino) dejó cuatro *"toda su canal"*. Error del agente. **Y una lección de despliegue:** corregir el `.txt` no basta — los fragmentos que no se purgan conservan el texto viejo en la base. La primera verificación dio 0 en el archivo y **6 en el corpus indexado**; hubo que purgar y regenerar `COMP_BIN_10`, `COMP_VIP_01` y `NET_02` aparte.

⚠️ **Y la nota de versión de la v7.8 citaba la progresión literalmente**, lo que la devolvía al documento padre indexado — la misma trampa que la regla del proyecto advierte. Reescrita por criterio.

**Estado: 0 apariciones de la progresión · 0 de concordancia rota · 143 fragmentos por tenant, idénticos · 0 hits del auditor · 42/42.**

**Pendientes de este frente:** el cierre de `METH_01` sigue ofreciendo *"¿le muestro cómo se ve esa multiplicación en números?"*, que lleva a la aritmética que acabamos de retirar del cuerpo — falta decidir a dónde debe llevar. Y **el verbo *dirigir*, retirado el 8 ago, sobrevive 14 veces de cara al prospecto** (6 en inicial, 7 en avanzado, 1 en compensación): barrido aparte.

### La multiplicación se cuenta en cajas, y la escala se hace visible (10 ago 2026)

*(`arsenal_avanzado` v13.3 · pines dictados de `route.ts`)*

**Aporte del Director que reencuadra el problema.** El agente había planteado que el ejemplo con números era peligroso por acercarse a la aritmética de la pirámide. La corrección:

> *"No lo veo negativo. Las personas no ven el crecimiento potencial: cuando piensan en una red donde se mueven mil cajas a la semana, lo que piensan es que **él** debe moverlas. No tienen en cuenta que mil cajas pueden ser movidas por diez distribuidores donde cada uno tiene cien consumidores. El punto es que se vea que la multiplicación no está relacionada a personas sino al **movimiento de un producto**."*

Es decir: hay **dos** problemas opuestos, y el ejemplo numérico resuelve el segundo si está bien contado. `COMP_BIN_10` ya tenía los números —10 / 100 / **1.000** clientes con el marco de las cajas— pero **mostraba el destino sin mostrar quién mueve**, y el prospecto leía *"1.000 clientes"* como *"tengo que conseguir mil personas"*.

⚠️ **El cierre de METH_01 era circular.** *"¿Le muestro cómo se ve esa multiplicación en números?"* recuperaba **el propio METH_01** (0.529): la persona decía que sí y recibía la misma respuesta. Ahora es **"¿Le muestro cuánto se mueve con cien clientes consumiendo?"**, que llega a `COMP_BIN_10` como #1 (0.558) — y planta *cien clientes* como un número normal, que es la capa invisible.

⚠️ **La cuenta que destapa la escala entra en el ejemplo dictado de renta** (`route.ts`): *"esos clientes no los consigue usted solo. Son los de sus socios, sumados — diez distribuidores con diez clientes cada uno ya llegan a cien."* Antes solo decía, de pasada, que *"esa red no la construye usted solo"*: la semilla sin la aritmética.

⚠️ **Y el barrido de vocabulario del 9 ago había quedado incompleto:** los pines dictados viven en `route.ts`, no en los arsenales. Quedaban tres *"su organización"* — y uno era **una instrucción que le ordenaba al modelo usar el término retirado** (*«léxico "negocio digital" / "su organización"»*). Corregidos, más dos *"por cada persona que arranca"* → **por cada paquete empresarial que se compra** (se cuentan compras, no personas), y una línea que decía *"mes tras mes, incluso mientras usted duerme"* — cadencia equivocada (Gano liquida los viernes) y la fórmula del ingreso pasivo mágico, que está vetada. Ahora: *"liquidado cada viernes"*.

**Verificado en `route.ts`: 0 de cada uno.** 143 fragmentos por tenant, idénticos · 0 hits del auditor · 42/42 · sin errores tsc nuevos.

## arsenal_12_niveles

### v6.29 — Primero los paquetes empresariales, al final el Kit de Inicio (13 dic 2026)

Director: «lo correcto al hablar de la forma de inicio es mencionar primero los paquetes empresariales e incluir el kit de inicio… el kit es para quien desea sólo consumir los productos… así en todos los países». Aprobó corregir estos tres lugares, el candado incluido, y desplegar.
- `NIVELES_01` 🔒: *«La forma más pequeña de iniciar es el Kit de Inicio ([PRECIO_KIT]):…»* → *«Se puede iniciar con uno de los tres paquetes empresariales —ESP-3, ESP-2 o ESP-1— o con el Kit de Inicio ([PRECIO_KIT]), la forma más pequeña:…»*. El resto del candado no cambia. Desde aquí el candado ya no repite la voz del video v4, que abre con el Kit; `notaVideoDoceNivelesVisto()` (wa-apertura.ts) sigue diciendo lo que dice el video.
- `NIVELES_04`: *«el Kit de Inicio o uno de los tres paquetes empresariales»* → *«uno de los tres paquetes empresariales o el Kit de Inicio»*. El canal ya no pide el paquete así: `pedirDatos()` dice *«Con cuál de las cuatro formas quiere empezar»*.
- `INV_05`: *«(Kit de Inicio, ESP-1, ESP-2 o ESP-3)… compra mínima mensual de 50 PV»* → *«(ESP-3, ESP-2, ESP-1 o Kit de Inicio)… compra mínima de 50 PV cada cuatro semanas»*.
- El prompt del socio ya decía *«ESP-3 Visionario, ESP-2 Empresarial, ESP-1 Inicial y el Kit de Inicio»*. En el Dashboard, el mismo orden quedó en los datos de Bolivia, Perú y Brasil (`precios-pais.ts`, a6e19c9).

Desplegado con `desplegar-arsenal.mjs`; `verificar-arsenal-supabase.mjs`: 16 iguales al .txt en los tres tenants.

### v6.27 — `NIVELES_01` 🔒 dice lo mismo que el video «Los 12 Niveles» v4 (29 nov 2026)

La auditoría de los reels del Dashboard con las investigaciones (la misma vara de la Presentación v28-v34; Director: «de acuerdo con todo»). Tres cambios en el candado, los mismos de la voz del video:
- *«La entrada es el Kit de Inicio ([PRECIO_KIT]), la más baja de todas:»* → *«La forma más pequeña de iniciar es el Kit de Inicio ([PRECIO_KIT]):»*. A una cadena se *entra*; el verbo que quedó del veto del 3 sep es *iniciar*.
- *«Al nivel 12, su sistema llega a 8.190 distribuidores consumiendo…»* → *«En el ejemplo del plan, al nivel 12 su sistema llega a 8.190 distribuidores, con cuatro cajas al mes cada uno…»*: la cifra queda como ejemplo (como la nota de la Presentación desde la v28) y el supuesto se cuenta en compras, no en cabezas que consumen. Los 8.190 se quedan: responden el «¿usted solo?» del arranque.
- Sale *«Y ese nivel es la base, no el techo.»*: dicha después de los $103 millones, sugiere ganar más que eso; era la insinuación de ingreso más fuerte de los tres reels (la investigación de reels pone el ajá pegado a una cifra entre lo que más daña, y la FTC cuenta las afirmaciones implícitas).

Lo mismo en `notaVideoDoceNivelesVisto()` (`src/lib/wa-apertura.ts`, lo que dice la voz del video) y, para Estados Unidos, en `NIVELES_01_US` (`src/lib/doce-niveles-usa.ts`: sin «consumiendo» ni «la base, no el techo»). Desplegado con el orden sin ventana.

### v6.26 — `INV_00` sin «Buena pregunta» (29 oct 2026)

*«Buena pregunta, y de buen criterio: en cualquier negocio la primera decisión es con cuánto se empieza.»* → *«Cuidar con cuánto se empieza es lo correcto: en cualquier negocio es la primera decisión.»* El prompt prohíbe calificar la pregunta y, desde el 28 oct, `quitarElogioInicial` (creatuactivo.com y el Dashboard) quita del envío la primera frase que empiece con «Buena pregunta». En este fragmento esa frase traía también la validación que pide el Concepto Nuclear, así que la red la borraba con el elogio. Texto aprobado por el Director en el chat. Con la red, la respuesta arrancaba en seco con «Lo estándar son los tres paquetes».

### v6.25 — `INV_02`: la tecnología viene sin costo (16 oct 2026)

*«creatuactivo.com y queswa.app vienen incluidos con cualquiera de los cuatro»* → *«…vienen con cualquiera de los cuatro, sin costo»*. «Incluidos» dejaba creer que la tecnología hace parte del precio del paquete (decisión del Director, misma sesión que `FREQ_43`). Desplegado con el orden sin ventana (renombrar a `_old`, fragmentar, clonar, borrar).

### v6.24 — `INV_03` deja de ser un atractor (27 sep 2026)

Su índice decía *«qué me llega cuando compro»* y con eso ganaba las preguntas de la entrega, del inventario en casa y hasta *«quién paga el envío»* — todas de `FREQ_33`. Acotado al paquete (*qué incluye cada paquete además del producto, la diferencia entre el Kit y los ESP*). Cuerpo intacto; su canónica sigue en el puesto 1 (0.669). Ver arsenal_inicial v6.55 para la matriz completa.

### v6.23 — `NIVELES_01` 🔒: el 10 % corre sobre el GCV (26 sep 2026)

El candado decía *«empieza a cobrar el 10% sobre las compras que facture su sistema»* y cerraba el $103M con *«exactamente el 10% del volumen facturado»*. El Director lo detectó al revisar el video de Los 12 Niveles: alguien puede asumir que el porcentaje se calcula sobre la venta bruta, y la Regalía de Equipo corre sobre el GCV (volumen comisionable grupal). Quedó *«…el 10% del volumen comisionable de su sistema»* y *«exactamente el 10% del GCV, el volumen comisionable grupal»*, las mismas frases del video. La misma corrección se hizo en la línea del pie de los dos simuladores (pitch deck y `/12-niveles`), que decía *«el 10% de lo que consumen sus distribuidores»*.

### v6.22 — `NIVELES_06` dice el precio del Kit (24 sep 2026)

`NIVELES_06` («¿Por qué es tan accesible el Kit?») cerraba remitiendo el precio al sistema en vez de decirlo. En la prueba del Director del 24 sep, al preguntar «¿Qué paquetes hay?», Queswa listó los tres paquetes con su precio y dejó el Kit sin cifra, con esa misma fórmula, aunque el precio se conoce ($443.600 COP · $98 USD). La frase pasa a *«Eso es todo lo que trae, por [PRECIO_KIT]»*: el pin `getPinKitInicio` llena el marcador en la moneda del país, el mismo mecanismo que ya usa `NIVELES_01`. Propuesto y aprobado en el chat el mismo día.

### v6.21 — `NIVELES_06` nombra lo que trae el Kit (22 sep 2026)

Cuatro cajas de Ganocafé 3 en 1 y el material de inicio, My Gano Plan, y nada más. El dato vivía solo en el system prompt y el modelo había compuesto un Kit de siete productos con precio redondeado.

### v6.20 — Auditoría con el Director: «activo» con su causa, sin léxico del gremio (13 sep 2026)

Auditoría de las dieciséis respuestas con los lentes del día: la regla del *activo* (12 sep), el léxico vigente y la carga cognitiva. Las del hilo principal reescritas en septiembre (`NIVELES_01`, `02`, `04`, `08`, `09`, `INV_00`) pasaron limpias; las demás conservaban el registro anterior. Cifras del plan intactas; verificado que `NIVELES_08` y `NIVELES_02` cuadran (458.640 CV = 2 × 229.320).

**Rompían una regla.** `INV_05`: *«El activo es su sistema, en acción»* —el activo como otro nombre del sistema— → *«Lo que se compra una vez, y lo que se repite»*; y *«su "costo operativo"»* → *«lo que mantiene su código activo, y la recibe en producto: no es una cuota»*. `INV_03`: *«Posición heredable (es un ACTIVO)»* → *«Su código, a su nombre»* (sin causa, y la herencia fuera de `FREQ_05`); *«donde opera el sistema»* → *«donde está»*; *«Sistema de duplicación automatizado»* → *«La estrategia de Los 12 Niveles»*. `NIVELES_07`: fuera *«los expertos recomiendan»* y el cierre *«¿cuántos nombres tiene en su lista para invitar?»* (la lista de nombres, marcador del gremio, y pregunta sin fragmento que la atienda) → *«¿Le muestro con cuánto se empieza?»*. `NIVELES_06` **reescrita entera**: encadenaba cuatro pasos a un ingreso, compadecía (*«no cuando "tenga más dinero"»*) y cerraba con presión (*¿Arrancamos hoy?*); ahora el Kit existe para que empezar no dependa del presupuesto, y cierra al simulador con la tarifa del Kit.

**Léxico.** *Activo* dicho de la persona pasa al código en `INV_01` (*abrir su código*), `INV_04` (*mantiene su código activo*) e `INV_06`. *«El Kit entra al plan»* → *«da acceso al plan»* (`NIVELES_03`, `INV_00`). `INV_02`: *«la tecnología es GRATIS para todos»* → *«creatuactivo.com y queswa.app vienen incluidos con cualquiera de los cuatro»*. `INV_04` pierde la negación *«no es conectar sin parar»*. Las dos negaciones del candado de `NIVELES_02` (*no los regala nadie* · *no paga por gente vinculada*) **se conservan a criterio del Director**: ahí el lector ya trae la sospecha.

**Registro.** Mayúsculas de urgencia a minúscula en `NIVELES_03`, `05`, `07` e `INV_02`; `NIVELES_05` cambia el bloque *«lo que sí es crítico es que arranque HOY»* por una frase. `NIVELES_02` liquidaba dos veces; sobra la línea aparte. La cabecera pasa de veinte versiones a la actual y las dos previas (el historial se movió aquí abajo, verbatim), el título deja de decir *BAUTIZO EMPRESARIAL*, y el conteo dice 16 respuestas (INV son siete, no seis). Índices sin cambio salvo ninguno; despliegue con el orden sin ventana.

#### Historial movido desde la cabecera (verbatim, 13 sep 2026)

**v6.16 (3 sep 2026):** **El apalancamiento reemplaza el ejemplo de clientes propios, y el GEN5 pasa a ser un SEGUNDO botín tras la estrategia** (Director). El ejemplo de recurrentes al 10% ($2.520.000 por 200 clientes) anclaba modesto y reforzaba «una red de miles es trabajo personal» —la objeción que la estrategia debe DESARMAR—. En su lugar, el **apalancamiento**: sin cifra, explica que la ganancia crece porque cada distribuidor construye su propia red de consumo y el ingreso es un % de todo ese volumen; cierra ofreciendo la estrategia. Y el **reorden del cierre**: la tabla NIVELES_02 (y el simulador de renta) ya no cierra ofreciendo la vinculación sino **«¿Le muestro la segunda forma de ganar en este negocio?»** → el «sí» dicta el GEN5 como bono directo por paquete (webhook 2.355), su «sí» dicta el ejemplo de cifras GEN5, y ese cierra con «¿cómo se vincula?». El GEN5 queda **después** de la estrategia, nunca antes, y solo lo ve quien recorre la avenida completa. El texto del apalancamiento es el que MÁS se duplica —el prospecto lo repite al explicar el negocio—. Fundamento → `FLUIDEZ_DEL_FLUJO_12NIVELES_SEP2026.md`.

**v6.15 (3 sep 2026):** **El ejemplo de recurrentes pasa al 10% — una sola tarifa en toda la avenida.** Corría al 17% del Visionario ($428.000 / $4.3M) y luego la estrategia al 10% del Kit: dos tarifas, un salto, un número que se encogía a mitad de camino, y un puente-parche para explicarlo. Ahora el ejemplo corre al **10%** ($252.000 / $2.520.000), que es la tasa base real de Gano Excel —donde arranca todo distribuidor— y la misma de la estrategia; se retiró la coletilla «la tarifa con la que arranca todo distribuidor» (sobra: el desinterés en venderle el paquete grande es lo que da la confianza). Fundamento conductual (reactancia, anclaje, processing fluency, vacío de curiosidad) → `docs/investigaciones/resultados/FLUIDEZ_DEL_FLUJO_12NIVELES_SEP2026.md`. Los paquetes empresariales quedan solo por pull; el upgrade lo maneja el Director en el 1-a-1.

**v6.14 (3 sep 2026):** **La estrategia pasa a la avenida principal — el ejemplo de INGRESOS RECURRENTES también cierra ofreciéndola** (Director). El camino usual es cómo funciona → recurrentes, y ese nodo lo toca todo el mundo; con la estrategia solo tras el GEN5, quien iba por defecto nunca la veía (recorrido de Edilberto: 8 turnos sin ella). Ahora **los dos ejemplos —renta y GEN5— y el simulador de renta cierran con «¿Le muestro la estrategia de los 12 Niveles…?»**; el «sí» dicta NIVELES_01 con su simulador de niveles. Se retiró el puente renta→GEN5 (era el último empujón a GEN5 sin que nadie lo pidiera); el GEN5 sigue respondiéndose por pull.

**v6.13 (2 sep 2026):** La estrategia entra al camino usual por el GEN5 (superado por v6.14, que la lleva también a los ingresos recurrentes). Se descartó ponerla en los botones de la apertura: silueta ante Meta y WhatsApp solo permite tres botones.

**v6.12 (1 sep 2026):** El Director presenta la estrategia en su 1-a-1 como *el plan estratégico que se lanza el 1 de septiembre* y manda a sus prospectos a preguntarle a Queswa por ella. Entran los nombres con que van a llegar —plan de septiembre, plan estratégico, plan nuevo, el que están lanzando— al índice de NIVELES_01 (y al clasificador, al dictado del webhook y al prompt). Nace `NIVELES_09` para la pregunta que ese encuadre provoca: ¿hasta cuándo va? **No tiene fecha de cierre: nace hoy para quedarse.** Queswa no habla de lanzamiento — eso lo dice el Director en su chat. NIVELES (9) + INV (6) = 15 respuestas.

**v6.11 (1 sep 2026):** El índice de `NIVELES_04` carga la oferta literal con que cierran la tabla y el simulador («¿Le muestro cómo se vincula a la estrategia?»). Medido: puesto 1 por vector (0.517). ⚠️ En el canal ese «sí» además se dicta desde el webhook (bloque 2.36) porque un patrón del clasificador se lo llevaba a arsenal_inicial antes de llegar al vector.

**v6.10 (1 sep 2026):** El índice de `NIVELES_01` carga las formas en que se oye mal el nombre —plan de dos ciclos, de dos niveles, de 12 días / semanas / meses—. El clasificador ya las enrutaba aquí, pero el modelo, al no reconocer el nombre, componía un «no es un término que manejemos» en vez de entregar el candado. El prompt del canal (v4.32) las nombra también.

**v6.9 (1 sep 2026) — EL HILO SE CIERRA SOBRE SÍ MISMO (doctrina del Director).** Este plan existe para desarmar tres objeciones mentales: *«esto es para ganar en 50 años»*, *«toca hacerlo con el paquete de $1.000»* y *«una red de miles es trabajo personal»*. El ejemplo demuestra lo contrario: una organización de más de 8.000 puede empezar con dos distribuidores, las ganancias vienen de crecer en escala, y se puede iniciar desde el paquete más pequeño. Observación de campo: **mostrar el paquete grande produce procrastinación, y de 50 que procrastinan vuelve uno**; si 50 ven que es estratégico iniciar ya en el Kit, ocurre lo importante — se construye la base de consumo y distribución, que es el objetivo (las ganancias recurrentes, no los bonos de inicio). Quien inicia con el Kit y desarrolla el proyecto luego se pasa a un paquete empresarial por su cuenta. **Por eso en este hilo NO se muestran las otras opciones salvo que la persona las pida:** sale la tabla de tarifas de NIVELES_02 y la frase de los empresariales de NIVELES_03; los cierres encadenan dentro de la estrategia (tabla → después → vinculación). Misma regla en el prompt del canal.

**v6.8 (1 sep 2026):** **La proyección pasa a MENSUAL, y la cuenta queda coherente con el consumo** (corrección del Director). La tabla ponía $51.609.600 «a la semana» en el nivel 12: era la semana en que se compran los 4.096 kits de ese nivel —un evento de construcción—, no el ingreso del sistema consumiendo, que con 8.190 distribuidores a 4 cajas al mes es 229.320 CV por lado → **$103.194.000 al mes** (lo que NIVELES_08 ya decía). Y la vieja columna «acumulado» ($25.200 × (2ⁿ−1)) era exactamente el mensual del sistema con ese tamaño (T × $12.600), mal rotulada durante meses. NIVELES_01 y NIVELES_02 lo dicen ahora como regalía mensual; el Flow y `respuestaNiveles()` calculan igual. Cifras del plan (CV por caja, tasa, 10%) intactas.

**v6.7 (1 sep 2026):** `NIVELES_01` y `NIVELES_02` pasan bajo **candado** `<verbatim_lock>` (cierre afuera, como manda el contrato). Ejercicio de punta a punta contra producción: sin candado, el modelo reescribía NIVELES_01 degradando el sistema a «café y suplementos», y ante el «sí» a la tabla —cuyo cierre compuesto se fue a COMP_BIN_08— inventó una tabla entera con cifras que no existen. El candado se entrega tal cual y solo. El índice de NIVELES_02 carga además el cierre literal de NIVELES_01 (medido: 0.533, puesto 1). Cifras intactas.

**v6.6 (1 sep 2026):** `NIVELES_01` se simplifica a los conceptos nucleares (texto del Director): tres párrafos cortos, cierre hacia la tabla, y el $103M vuelve a la primera respuesta — pegado a su origen en la misma frase. Y **«mínimo dos»** entra como forma canónica de la duplicación (aquí y en NIVELES_02): *conecta dos* es la geometría rígida de la pirámide; *mínimo dos* es un piso, como habla un negocio, y vuelve la proyección un escenario base.

**v6.5 (31 ago 2026):** Nace `NIVELES_08` — el «después»: cuánto queda ganando cuando el sistema ya está construido. No tenía puerta, y la cuenta se verificó antes de escribirla: con los 8.190 consumiendo sus cuatro cajas, el mensual del sistema completo es el mismo $103M del recorrido — la misma aritmética (4.095 unidades de 56 CV al 10%). NIVELES (8) + INV (6) = 14 respuestas.

**v6.4 (31 ago 2026):** La tabla de `NIVELES_02` pivota al consumo (Director): las filas cuentan **distribuidores consumiendo → regalía semanal**, y salen las columnas de nivel, entrantes por nivel y acumulado — la escalera con columnas. La duplicación 2×2 baja a prosa como lo que construye el tamaño, y el $103M queda junto a su origen. Misma decisión aplicada en la pantalla REGALIA_EQUIPO del Flow y en `respuestaRegalia()`. Cifras intactas.

**v6.3 (31 ago 2026):** El índice de `NIVELES_02` gana la pregunta por las ganancias mensuales dentro del hilo («cuáles serían las ganancias mensuales en esta estrategia») — en la prueba del Director esa consulta caía en compensación y el modelo pivotaba al GEN5, que el Kit ni incluye. Medido: con el hilo anclado gana 0.525 contra 0.402; la consulta sin hilo se queda en compensación (su dueño correcto) y COMP_BIN_08 conserva las suyas. El marco de la respuesta —las ganancias las determina el movimiento de producto, no el calendario— vive en el prompt v4.27.

**v6.2 (31 ago 2026):** `NIVELES_05` y `NIVELES_07` dejan de definir «su rol» con fórmula propia (Director): el rol de cara al prospecto son siempre las dos acciones —Compartir y Recibir— y las dicta EAM_01. En este arsenal, *conectar* queda solo como descripción del mecanismo 2×2, nunca como definición del rol.

**v6.1 (31 ago 2026):** `NIVELES_04` deja de mandar afuera a quien quiere vincularse: la vinculación se radica en el canal con los cuatro datos, la misma condición de quien inicia con paquete empresarial (Director). Sus «dos vías» eran la misma vía escrita dos veces. El bloque de datos coincide con `pedirDatos()` de wa-radicacion.ts a propósito — red de respaldo del detector de volición.

**v5.6 (31 ago 2026):** `NIVELES_02` carga en su índice las ofertas de cierre literales — la escrita en NIVELES_01 y la de la tabla nivel a nivel. En WhatsApp una aceptación pelada busca con la última pregunta del bot, y sin la oferta en el índice el «sí» a la tabla de los niveles se iba al ejemplo mensual del Binario (prueba del Director, 31 ago). Medido con arnés antes de desplegar: las dos ofertas de cadena pasan al puesto 1 y COMP_BIN_08 mantiene las suyas.

**v5.5 (29 ago 2026):** `INV_00` reescrita con el Director. Sale el marco de escasez (compadece, y compadecer baja el estatus de quien pregunta) y sale el párrafo que pedía disculpas. ⚠️ **Anclaje:** no se nombra *el paquete más grande* —mide por el precio y valida el costo como obstáculo—; se nombra **la entrada estándar / los tres paquetes principales**, y el Kit queda como *una puerta más liviana*. La diferencia del plan se da como hecho neutro.

### v6.19 — INV_04: cuatro cajas, no tres o cuatro (3 sep 2026)

La recompra mensual son **cuatro cajas de producto**, el equivalente a 50 PV (Director).

### v6.18 — «Entrar» sale de NIVELES_01 (3 sep 2026)

*Abre su código y entra a cobrar el 10%* → *empieza a cobrar el 10%*. Sin más cambios.

### v6.17 — El apalancamiento se pliega en NIVELES_01; una oferta por turno; las formas de ganar no se numeran (3 sep 2026)

Auditoría de la narrativa del canal con el Director. Tres decisiones:

**1. El apalancamiento entra a `NIVELES_01` 🔒.** Entre *cómo funciona* y la estrategia había un mensaje de puro concepto con una pregunta en medio. Ahora la respuesta de la estrategia abre con la duda que todo el mundo trae al leer *compartir su enlace* —si le toca conseguir cientos de clientes solo— y la resuelve por mecanismo, con la línea del Director: *su canal factura con lo que compran sus clientes, sus distribuidores y los clientes de cada uno de ellos*. Nombrar esa duda es gratis porque el lector ya la traía; lo que no se hace es anunciar *la buena noticia*. El mismo párrafo abre el pin del apalancamiento en el motor, para quien llegue por la renta.

**2. Cuatro criterios de redacción, del Director.** *Ningún adjetivo de tamaño*: «grande» junto a 8.190 fija el techo justo donde hay que abrir la mente (para muchos diez ya es grande; él piensa en millones), así que el nivel 12 se nombra como *la base, no el techo*. *La parte del socio se dice explícita*: «su parte empieza con esos dos», porque el obstáculo no es imaginar el canal sino imaginarse consiguiendo a todos; «empieza» y no «son», para no contradecir el *mínimo dos*. *El Kit lleva su razón*: la entrada más baja de todas, para que nadie se frene. Y *sin «red»*: el texto anterior la usaba tres veces desnuda mientras WHY_02 y la pregunta final decían «canal» — la palabra cambiaba justo al llegar al dinero, en el texto que más se duplica. Salieron también *estrategia de aceleración*, *el sistema se multiplica* (→ el canal), *lo que hace poderosa la estrategia es ese efecto exponencial* (redundante tras el apalancamiento, con adjetivo y jerga) y el *todas* de «todas las compras» (la tabla siguiente explica que se paga sobre lo emparejado).

**3. Una oferta por turno, y el «sí» trae la tarjeta.** `NIVELES_01` cerraba preguntando por la tabla Y el webhook pegaba la tarjeta del simulador sin que nadie la pidiera: dos ofertas en un turno. Ahora la pregunta de seguimiento es *¿Quiere verlo en el simulador, con la cifra de cada nivel?* —sin «nivel por nivel», «tabla» ni «proyección», que disparan la tabla en texto—, el «sí» manda la tarjeta abierta en la pantalla de niveles, y el mensaje tras el Flow deja de repetir la pantalla: fija la cifra una vez (la tarjeta se sella) y sigue. La tabla en texto (`NIVELES_02`) queda de respaldo. Mismo patrón para el ejemplo del GEN5: cierra ofreciendo el simulador de paquetes, sin tarjeta automática; la vinculación se ofrece tras la composición.

**Las formas de ganar no se numeran** (Director): hay doce; las dos que se muestran al inicio se nombran por su mecanismo. *¿Le muestro la segunda forma de ganar en este negocio?* pasa a *¿Le muestro las ganancias por la compra de paquetes empresariales en su canal?* en `NIVELES_02`, en el mensaje tras el Flow y en el texto del bono, que además lleva la **cláusula del Kit**: *si usted entra con un paquete empresarial* — el Kit no tiene GEN5, y sin la cláusula quien entró por el Kit esperaba un bono que no le llega.

### v6.0 — Barrido de coherencia: el arsenal estaba a medio migrar (31 ago 2026)

Auditoría general con el Director tras la prueba del canal. Las decisiones del 26 y 29 de agosto (INV_00: el Kit se ofrece con empatía, alcance en afirmativo, sin empujón hacia el paquete mayor) vivían en un solo fragmento; los vecinos las contradecían.

- **NIVELES_01** reescrita al estilo trabajado, texto aprobado por el Director: tesis primero, el conteo en compras (antes decía que cada distribuidor *vinculado* genera puntos), el $103M sale de la primera respuesta (queda en NIVELES_02 junto a su origen — suelto se lee como magia), y la ficha del Kit deja de duplicarse. La subida de paquete es *cuando desee*, sin condición (frase del Director).
- **NIVELES_03**: fuera la lista de ❌ y el *«no es la opción más rentable»* — la disculpa que INV_00 ya había retirado.
- **NIVELES_06**: fuera la Advertencia con el marco *«construir en serio»* y el *«costo de oportunidad»* — el empujón del bono, retirado el 26 ago de INV_00 y sobreviviendo aquí.
- **INV_02 y NIVELES_02**: fuera el cálculo comparativo de comisión entre paquetes (el «+X% más» y el ejemplo a 10.000 CV) — matizar los bonos hace que la persona calcule lo que gana quien la invita.
- **INV_03**: *«todos los países»* → **los 16 de América** · las cifras del GEN5 salen de la tabla (viven en COMP_GEN5_01 con su pin) · *«comunidad privada»* → formación en la sección Maestría (marcador de industria en canal Meta) · el cierre-encuesta (*«¿qué preguntas tiene?»*) → oferta concreta.
- **INV_02 e INV_06**: los precios hardcodeados en COP salen de los cuerpos — los pone `getPaquetesPricingPin`/`getPinKitInicio` por país.
- **NIVELES_02**: *«estructura de negocios»* → *su canal* · *«Se paga: semanalmente los viernes»* → *«Se liquida: por ciclos semanales»* (el ciclo se paga el segundo viernes tras su cierre; la ventana corta decepciona en la primera semana).
- **NIVELES_05**: el Concepto deja la fórmula del sistema que trabaja; Queswa se nombra por su promesa canónica.
- **Cabecera consolidada a un solo riel**: convivían dos numeraciones en paralelo (el título en v5.x con notas del 29-31 ago, y un campo «Versión: 5.7» del 23 ago con las suyas), así que existían dos «5.6» distintas. Se saltó a v6.0 para zanjar. Historial que salió de la cabecera: v5.7/5.6/5.5 del riel viejo (emparejamiento canónico del Binario; la cifra del nivel 12 explicada por su origen; léxico a la actividad comercial), v5.1 (columnas Nuevos/Total en NIVELES_02, 2ⁿ y 2⁽ⁿ⁺¹⁾−2), v5.0 (tú→usted en las 13; corrección de sumas del Acumulado: nivel 8 = 6.426.000 · nivel 10 = 25.779.600 · nivel 12 = 103.194.000 = $25.200 × (2¹²−1); NIVELES_04 sin el formulario roto) y v4.x (Concepto Nuclear en las 13; Regalía de Equipo; advertencias del Kit; 50 PV).

Cifras del plan, PV/CV y nombres de producto intactos.

## arsenal_ciencia_socio (solo tenant `dashboard`)

### v1.6 — CS_00 y CS_08: alimento o suplemento dietario (6 nov 2026)

Las dos le daban al socio una línea para su cliente que decía que el producto «está registrado como suplemento dietario». Es falso para el producto que más se vende: el Ganocafé 3 en 1 es alimento (RSA-0011698-2021, datos abiertos del INVIMA), y solo el Cordygold y el Rooibos tienen SD vigente. Ahora dicen «alimento o suplemento dietario», la forma que no le asigna a ningún producto una categoría que no tiene. Mismo índice: la recuperación no cambia. Desplegado con `desplegar-arsenal-ciencia-socio.mjs` (11 fragmentos en `dashboard`).

### v1.5 — Nace CS_10: «¿para qué sirve el Ganoderma lucidum?» (29 oct 2026)

El 28 oct esa pregunta se mandó a `CS_09` (sumando la frase a su índice), que cuenta los productos como se le cuentan a un cliente. El Director la probó: la respuesta empezaba por «lo que su cliente va a notar primero está en la taza», le hablaba como a un vendedor y parecía hablar del Ganocafé. «El distribuidor está preguntando, debemos responderle.» `CS_10` le responde a él: qué es el hongo, que su función principal y la más medida en personas es apoyar el funcionamiento normal de las defensas, los compuestos, el ensayo en adultos sanos y el extracto de Gano Excel; la ciencia completa queda ofrecida en la pregunta de cierre. `CS_09` vuelve a su índice sin el Ganoderma. Medido antes de desplegar: `CS_10` primero en las cinco formas de la pregunta (0,59–0,64 contra 0,51–0,55 del segundo); «qué dice la ciencia» y «hay estudios en humanos» siguen en `CS_01`; «para qué sirven los productos» sigue en `CS_09`. En el Dashboard, con `CS_10` primero no viajan los demás fragmentos de ciencia.

### v1.4 — CS_01: las defensas primero (29 oct 2026)

El Director leyó la respuesta de «¿qué dice la ciencia del Ganoderma?» y dijo que «casi pareciera que tratamos nuestro producto como un placebo». CS_01 abría con el metaanálisis por lo que NO encontró (índice de masa corporal, creatinina y una lista larga de «no encontró efecto»), le daba párrafo propio al ensayo nulo de diabetes, y cerraba con «ahí la evidencia en personas dice que no», que exagera: un estudio sin efecto no prueba que no lo haya. Ahora abre con lo que más se ha medido en personas, que es lo que el socio le dice a su cliente: el ensayo en adultos sanos (PMID 36766186) y la revisión Cochrane CD007731 (2016; cinco ensayos aleatorizados; sumado al tratamiento, subieron CD3, CD4 y CD8, cuatro de cinco reportaron mejor calidad de vida, buena tolerancia), con la reseña de Sohretoglu y Huang (2018; PMID 29141563) que trajo el Director. Lo de pacientes va marcado como formación del socio, nunca para un cliente. El metaanálisis queda como panorama. Texto aprobado por el Director.

### v1.3 — Las defensas con la frase aprobada (29 oct 2026)

`CS_00` (lo que sí puede decir) y `CS_01` (lo que usted puede decirle a su cliente) decían «apoya el sistema inmune», y `CS_09` y la ficha del catálogo dicen «apoya el funcionamiento normal de las defensas», la frase que el Director aprobó para todos los productos (28 oct). En la auditoría del 29 oct el socio recibía las dos en la misma respuesta. Ahora es una sola (Director).

### v1.2 — El rooibos con nombre y fecha; «¿para qué sirve el Ganoderma?» va a CS_09 (29 oct 2026)

`CS_04` deja de decir «estudios de laboratorio» en general y nombra lo que hay: el ensayo de Marnewick (Journal of Ethnopharmacology, 2011; PMID 20833235: 40 adultos, seis tazas al día por seis semanas; bajaron el LDL, los triglicéridos y la oxidación de las grasas, sin cambio en la capacidad antioxidante del plasma); el trabajo de Stellenbosch sobre el cortisol (Mol Nutr Food Res, 2014; doi 10.1002/mnfr.201300463: células y ratas; en personas cambió la proporción cortisol/cortisona, no el cortisol en sangre; financiado en parte por el consejo del rooibos, como señaló Africa Check); y el ensayo REAL de la Universidad de Canberra (60 adultos con ansiedad, extracto verde, sueño medido con actigrafía; solo el protocolo publicado, julio de 2026, financiado por ADM). Búsqueda del 29 oct 2026: ningún ensayo en personas con resultados sobre el sueño. Lo que el socio puede decir no cambia (decisión del Director del 28 oct).

`CS_09` suma «¿para qué sirve el Ganoderma?» al título y al índice. Medido contra los fragmentos del tenant antes de desplegar: para «¿para qué sirve el Ganoderma?», «…lucidum?» y «qué beneficios tiene el ganoderma» pasa al primer puesto (antes 4.º, 5.º y 3.º, detrás de CS_01, CIENCIA_02 y SUP_03); «qué dice la ciencia del ganoderma» y «hay estudios en humanos» siguen en CS_01.

### v1.1 — CS_08 le habla como colega; nace CS_09 (28 oct 2026)

`CS_06` suma la declaración aprobada de la piel junto a las de las articulaciones (Director). `CS_04` deja dicho qué hay sobre el rooibos y el descanso —laboratorio sobre el cortisol y que no tiene cafeína; un ensayo en personas sobre el sueño no se encontró publicado— y que el socio puede decir que favorece el descanso, sin cifras ni condiciones.

`CS_08` se dicta entero cuando el socio nombra una enfermedad, y sonaba a manual: «Le va a pasar, y la respuesta es una sola, en dos partes… No se repite el nombre… no se cita un estudio… no se pregunta… el carril de la etiqueta». Ahora le da la frase para su cliente y la de «a un amigo le sirvió», y nada más; las reglas viven en `CS_00`. `CS_09` responde «¿para qué sirven los productos?» como se le cuenta a un cliente —la taza, la constancia, las defensas dichas tal cual, los momentos del día— y ofrece la ciencia al final. Texto aprobado por el Director en el chat. En el Dashboard, la condición escrita sola («Hipertensión») ya no recibe `CS_08`: primero se le pregunta para quién es (`salud-socio.ts`).

### v1.0 — Nace el arsenal de ciencia para el socio (13 sep 2026)

**Por qué.** Antes de la aplicación ante Meta, el catálogo traía «ciencia» (*2.000+ estudios en PubMed*, *Fuente: PubMed (2023)*, y claims de enfermedad como *alivia hiperglucemia*) que se retiró el 17 ago 2026. Los distribuidores la usaban como guía. El Director (13 sep) pidió que el canal conserve sus guardarraíles y que **Queswa en el Dashboard —privado, no indexado— sí pueda hablar de la evidencia y citar PubMed**. Auditado: la ciencia vieja no estaba en Supabase y no era citable (sin identificadores); se construyó de nuevo con referencias verificadas contra la API de PubMed.

**Hasta dónde, y por qué.** Decreto 3249 de 2006 (Colombia): en rótulo y publicidad de suplementos, ninguna indicación preventiva ni terapéutica, y la publicidad la aprueba INVIMA. FTC (EE. UU.): la empresa responde por lo que afirman sus distribuidores en cualquier medio, y la sustentación son ensayos controlados en humanos, no in vitro ni animales. Conclusión: explicarle la evidencia a un socio en una herramienta privada no es publicidad; lo que el socio repita a un cliente sí lo es. Por eso **cada respuesta termina en «lo que usted sí puede decirle a su cliente»** en el registro de la etiqueta, y ese puente es el guardarraíl del Dashboard, por diseño.

**Nueve respuestas.** `CS_00` la línea (dos registros) · `CS_01` Ganoderma: metaanálisis GRADE 17 ECA/971 (PMID 40510787, con lo que NO cambió), betaglucanos en adultos sanos (PMID 36766186), nulo en síndrome metabólico (PMID 27511742) · `CS_02` Cordyceps: piloto Cs-4 n=20 (PMID 20804368), militaris n=20 (PMID 38580687) como indicio · `CS_03` espirulina: lípidos GRADE 20 estudios/1.076 (PMID 37263369), presión 5 ECA/230 (PMID 34578932) — y por qué es la que más cuidado pide · `CS_04` rooibos: 8 estudios/175, insuficiente (doi 10.3390/beverages10040113) · `CS_05` Excellium: casi sin ensayos con micelio · `CS_06` colágeno: las declaraciones INVIMA del Acta 10 de 2017, con sus condiciones · `CS_07` cómo leer un estudio · `CS_08` qué responder cuando un cliente pregunta por una enfermedad.

**Arquitectura.** Parent + fragmentos solo en `dashboard` (`desplegar-arsenal-ciencia-socio.mjs`); bloque `canal:dashboard` en el prompt maestro (desplegado `--solo dashboard`); el arsenal como cuarto bucket en el `route.ts` del Dashboard (otro repo, traspasado a su agente). El `.txt` va sin `[Concepto Nuclear]`: el Dashboard sirve el padre entero.

## arsenal_inicial

### v6.82 — `WHY_02` abre con el obstáculo con precio (29 oct 2026)

*«Funciona así: usted recibe en una sola aplicación los tres elementos que eliminan la fricción de montar una empresa de distribución moderna.»* → *«Funciona así: una empresa de distribución moderna necesita tres elementos que, armados por su cuenta, le costarían millones. Usted los recibe en una sola aplicación.»* Sale de la definición aprobada el 28 oct para la Presentación (pantalla 5: «Tres elementos que le costarían millones:»): *fricción* era vocabulario de startups y no pasaba el test de la abuela, y un requisito es una lista que aprender, mientras que un obstáculo con precio es algo que la persona ya siente. En el texto la línea conserva el referente —«una empresa de distribución moderna» va primero, y lo nuevo, «en una sola aplicación», de último (Director, 29 oct): sin él, «los tres elementos» quedaba sin decir de qué, y *moderna* desaparecía de la conversación. El video v7 abre con la analogía de Uber, que aquí no va: es de la voz del socio y del video. Propagado a `MASTER_WHY_02` (contrato de prefijo verificado), a la firma `como_funciona` de la bitácora (la vieja se conserva), a la Home, a `/prueba` y a la sección 3 de la guía de `/servilleta`. Desplegado sin ventana (`_old`) en los tres tenants; salud, negocio, clasificador (65/65) y bitácora en verde.

### v6.81 — `VS_01` sin «Buena pregunta» (29 oct 2026)

*«Buena pregunta, porque son modelos que sí funcionan. La diferencia está en qué queda a su nombre.»* → *«Son modelos que sí funcionan, y la diferencia está en qué queda a su nombre.»* El prompt prohíbe calificar la pregunta y, desde el 28 oct, `quitarElogioInicial` (creatuactivo.com y el Dashboard) quita del envío la primera frase que empiece con «Buena pregunta». En este fragmento esa frase traía también la validación que pide el Concepto Nuclear, así que la red la borraba con el elogio. Texto aprobado por el Director en el chat. Con la red, la respuesta perdía «son modelos que sí funcionan».

### v6.80 — Nace `RETO_D39`, «el gigante» (20 oct 2026)

El video del día 39 sale de «Los dos videos más recientes» del prompt cuando entra el 44 (v5.22), como manda la rutina del reto, y queda aquí como fragmento. El cuerpo es la nota aprobada del prompt, con la corrección del 19 oct (Los 12 Niveles se publicaron ese mismo día). El índice se ancla a lo que la persona recuerda —el gigante y el rey David, la furia, el terremoto y su casa, Girardot— y no dice «video» ni «reto», por la misma razón que `RETO_D19`. Del terremoto solo se cuenta lo que dice la nota (Director).

### v6.79 — `FREQ_03` 🔒 abre con dónde va el dinero, y «¿con qué plata?» tiene puerta (20 oct 2026)

El video del día 43 preguntó *«¿a qué horas y con qué plata?»* y respondió *«su plata no se va a montar una empresa»*. La auditoría del guion marcó *«¿Con cuánta plata se arranca?»* con ❌: llegaba a `FREQ_03` solo porque el vector acertó (`fragment_vector_search`), sin puerta, y `preguntaSoloPorPrecio` no la reconocía. El juez también objetó la línea *«Binario 17 % por 6 meses · Bono GEN5 activo»* de cada nivel, pero esa línea es el diseño aprobado el 6 oct y se queda.

- **La primera línea del candado, aprobada por el Director:** *«El fabricante despacha cada pedido y la tecnología no tiene costo, así que su dinero no se va en montar una empresa: se convierte en producto, el portafolio premium de bienestar de Gano Excel que usted recibe. Son cuatro formas de empezar:»*. Antes decía *«Son cuatro formas de empezar, y en las cuatro lo que paga se convierte en producto…»*. Va *dinero* y no *plata*, porque el texto se lee en dieciséis países (Director). Sirve igual para *«¿cómo me uno?»* y *«quiero empezar»*, que también llegan aquí.
- **La compra mensual no se nombra** (Director, 20 oct 2026): en este modelo se da por sentada.
- **La puerta** vive en `src/lib/puerta-plata-para-empezar.ts`. La llave es dinero (o un *cuánto*) más arranque, tolerante a typos (`prueba-typos.mts`, tope 0), y se aparta si preguntan por ganancia, tiempo o personas. `preguntaSoloPorPrecio` la cuenta como pregunta de precio.
- **El texto para el distribuidor** (*«¿qué le respondo a quien me pregunta con cuánta plata se arranca?»*) también lo aprobó el Director hoy. En WhatsApp lo dicta el webhook al socio (nodo 2.227, `src/lib/wa-plata-socio.ts`), en burbuja aparte para copiar y con las cifras de su país; antes el modelo le reenviaba la tabla del prospecto. En el Dashboard lo maneja su agente, que recibió el texto literal.

### v6.78 — Nace `EAM_03`: «¿Me toca salir a vender?» tiene destino propio (19 oct 2026)

*«¿Entonces yo no tengo que vender nada?»* (auditoría del video del día 43) no tenía casa: caía en `ADV_OBJ_02` 🔒 y, después de la v14.9 del avanzado, en `CLIENTE_VIP_01` 🔒, que arranca con *«Claro que sí, y es la puerta más sencilla»*. Ninguno contestaba esa pregunta, y `EAM_01` no la alcanzaba con una cláusula en el índice (puesto 16). Fragmento corto nuevo, con candado y texto aprobado por el Director: compartir arriba, recibir al final, y en medio lo que hacen Queswa y Gano Excel, en positivo. *«Saludar a quien ya tiene interés»* en lugar de *«a quien llega»* (Director, 19 oct: *llegar* carga la silueta de *meter gente*). Cierra hacia `WHY_PROD_01`.

**Medido** en laboratorio (`lab-indice.mjs`, tres índices) y confirmado en producción: gana en el puesto 1 *«¿entonces yo no tengo que vender nada?»* 0.666 (el 2.º, 0.563), *«¿me toca salir a vender?»* 0.697, *«y si yo no sé vender»* 0.572, *«o sea que yo no vendo nada»*, *«¿tengo que andar ofreciendo productos?»* y *«no me gusta vender»*; `CLIENTE_VIP_01`, `EAM_01`, `FREQ_21`, `FREQ_42`, `WHY_02` y `OBJ_01` conservan las suyas. Pasa los detectores de negocio, salud y pregunta de dos salidas; baterías en verde (clasificador 65/65); frases vetadas 0.

### Avanzado v14.9 y compensación v8.14 — un imán menos y las cuatro formas de empezar (19 oct 2026)

- **`ADV_OBJ_02` 🔒: título e índice sin «¿para qué quiero esto?».** La frase era tan genérica que el candado ganaba *«¿entonces yo no tengo que vender nada?»* y se entregaba solo, hablándole de nómina e inventario a quien no tiene negocio (auditoría del día 43; ahí mismo, por la reescritura con el hilo, se llevó *«vivo en Soacha, ¿aplica?»*). Siete variantes en laboratorio; la elegida, *«Ya tengo un negocio que me va bien, ¿para qué otro?»*, suelta esa consulta (1.º → 4.º), gana sus cuatro (*ya tengo una tienda / una ferretería / un restaurante que funciona*), no le quita nada a `FREQ_10` y le devuelve *«¿para qué esto si ya tengo mi local?»*, que está literal en su título. ⚠️ Con *«propio negocio»* en el título le robaba a `FREQ_10` *«¿por qué no montar un negocio propio?»*, que pregunta quien NO tiene negocio: descartada. ⏳ *«¿No tengo que vender nada?»* cae ahora en un empate a tres (0.563) que encabeza `CLIENTE_VIP_01` 🔒; su destino bueno es lo de `EAM_01`, que no la alcanza con una cláusula en el índice (puesto 16). Hace falta un fragmento corto propio: copy nuevo, a proponer al Director.
- **Las cinco ofertas de cierre que decían *«¿Le muestro las tres formas de empezar?»* dicen cuatro** (`ADV_VAL_03`, `COMP_MONEDA_01`, `COMP_GEN5_05`, `COMP_BIN_02` y `EAM_02` del inicial). Son cuatro desde el 6 oct (Director), y la oferta tiene que calzar literal con el índice de `FREQ_03`, su destino: con una aceptación pelada, la búsqueda usa la última pregunta del bot. La bitácora ya aceptaba *tres* o *cuatro* (`queswa-bitacora.ts`). Los *«tres puntos de entrada»* que el juez de la auditoría vio no están escritos en ningún arsenal: los compuso el modelo.

### v6.77 — Los videos del reto se archivan: `RETO_D22`, `RETO_D15` y `RETO_D19` (19 oct 2026)

Los primeros fragmentos de archivo de los videos del reto. La rutina lo pedía desde la v5.6 del prompt (22 sep: en el prompt solo viven los dos últimos videos; los anteriores pasan al arsenal, donde solo cuestan cuando alguien pregunta), pero los días 15, 16 y 19 salieron del prompt **sin** archivarse. Hoy entran `RETO_D22` (sale del prompt con la v5.20), `RETO_D15` («la jornada») y `RETO_D19` («honor a la pausa»), con el texto de sus notas recuperado de la historia de git del prompt.

- ⛔ **El día 16 («diez cosas fantásticas») NO se archiva.** Seis redacciones de título e índice, medidas en laboratorio contra el corpus real (`lab-indice.mjs`, réplica validada contra producción a ±0.001): todas ganaban sus consultas, pero también *«vi su video de hoy»* (0.455–0.517) y casi siempre *«vi el video»*. Quien vio el video del día recibiría uno de hace un mes; eso pesa más que responder por una anécdota vieja. Su texto sigue en la historia de git del prompt (commit `e653068^`).
- **Títulos de sustantivos concretos, no «¿Qué es lo de…?»**: con esa fórmula, `RETO_D16` y `RETO_D19` encabezaban *«vi su video de hoy»* y *«lo que dijo de David Vélez»*. Con *«El Coyote, el Correcaminos y el honor a la pausa»* y *«La jornada, no el destino: dos o tres acciones cada día»* sueltan todas las genéricas y ganan las suyas (0.548 y 0.492, puesto 1).
- **`RETO_D15` no nombra a David Vélez ni a Nubank en el índice**: el video del día 43 también los nombra, y quien pregunte por Nubank debe quedarse con el de hoy, que vive en el prompt. El cuerpo sí lo dice.

- **Cuerpo:** la nota aprobada del día 22 (prompt v5.13), sin cambios: los cinco primeros socios por nombre de pila, oficio y ciudad, el *«¡ahora sí!»*, la frase de queswa.app y *«De ellos solo se sabe lo que dice el video»*.
- **Ni el título ni el índice dicen «socios».** Medido con `medir-recuperacion-voyage.mjs`: con la palabra, el fragmento salía 2.º en *«cómo me hago socio»* (0.461 contra 0.471 de `PERFIL_01`), 3.º en *«quiero ser socio, qué hago»* y 1.º en *«¿hay socios en mi ciudad?»* y *«¿cuántos socios tienen ya?»*. El motor sirve los tres primeros, así que se colaba en preguntas ajenas. Anclado al video y a cada persona con su oficio, sale de las cuatro y conserva las suyas.
- **Ni «video» ni «reto» tampoco** (segunda medición, el mismo día). Con *«El video del día 22 del reto»* al frente del índice, el fragmento salía 1.º en cualquier *«vi el video…»*: *«vi su video de hoy»* 0.562, *«vi el video del reto»* 0.533, *«vi el video de Nubank y Rappi»* 0.428. Lo cazó la auditoría del día 43: a *«vi el video de los 43 días»* le llegaba `RETO_D22`. Con el índice anclado al *«¡ahora sí!»* y a las cinco personas, sale de las cinco consultas genéricas y mejora en la suya: *«quiénes son los que dijeron ahora sí»* 0.599 (1.º); *«vi el video de los primeros socios»* queda 2.º (0.424), dentro del top-3 que sirve el motor.
- ⚠️ **Límite conocido:** la pregunta por una sola persona (*«el ingeniero de Ibagué»*, *«quién es Maryi»*) no lo recupera; los nombres y las ciudades pesan poco en el vector.

Desplegado con el orden sin ventana (renombrar a `_old` → fragmentar → clonar a `whatsapp` y `dashboard` → borrar `_old`). Tres tenants con un `RETO_D22` cada uno, sin duplicados.

### v6.76 — `WHY_02` 🔒 y `WHY_05` 🔒: «una máquina de ventas» y «una herramienta para multiplicar» (18 oct 2026)

Decisión del Director tras presentar la Presentación en vivo con esos nombres: el segundo elemento es **una máquina de ventas** y el tercero **una herramienta para multiplicar**. Los tres quedan como las funciones de cualquier empresa —fabricar · vender · multiplicar— y la multiplicación, que es lo más difícil, deja de ir suelta después de los tres.

- **El 2** se paga con el mecanismo en la misma frase: *usted envía a quien quiera, y aquí conoce los productos y los compra, o ve cómo participar. Yo atiendo a cada uno, las 24 horas.* Es concreto y verificable desde el 17 oct (el catálogo es una tienda), pero «máquina de ventas» es también el nombre de marca de los cursos de Hotmart: sin el mecanismo, sería promesa de gurú.
- **El 3** conserva *saber qué hacer* como mecanismo: *acompaño a cada distribuidor de su sistema, a usted y a quien inicie con usted, y como en Waze le voy marcando la ruta, paso a paso.* El «¿seré capaz?» que atacaba la etiqueta vieja lo responde ahora la demostración en vivo de queswa.app.
- **«Herramienta», no «aplicación»** (auditado con el Director el mismo día): la primera línea dice que los tres llegan *en una sola aplicación*, y un tercer elemento llamado aplicación devolvía la circularidad del 9 oct.
- Sin dinero en el 3: plata junto a «quien inicie con usted» es la silueta de pirámide.

Cambian solo los dos candados; índices y títulos son los mismos, así que la recuperación no se mueve. Contrato de prefijo con `MASTER_WHY_02` verificado (1.065 caracteres). La voz del video «Cómo funciona» v6 dice lo mismo.

### Medido y NO tocado — «la máquina de ventas» no va en el índice de `WHY_02` (18 oct 2026)

Desde ese día la Presentación llama «una máquina de ventas» al segundo elemento (Director, en prueba). Quien le pregunte a Queswa por ella caía en `WHY_PROD_01` (0,496) o en `COMP_VENTA_01` (0,510); `WHY_02` quedaba tercero o cuarto. Se probó sumarle al índice *«Qué es la máquina de ventas que me mostraron, cómo funciona esa máquina de ventas»*: ganaba las tres preguntas de la máquina (0,572 · 0,589 · 0,627) **pero perdía dos de las suyas** en `medir-40-produccion` — *«pero bueno y esto en qué consiste, cómo es que funciona»* bajó de 0,543 a 0,503 (gana PERFIL_02 con 0,523) y *«no entiendo bien de qué se trata el negocio»* de 0,597 a 0,550 (gana FREQ_21 con 0,589). La versión corta (*«Qué es la máquina de ventas.»*) también perdía (0,516 · 0,567). Es la regla de siempre: alargar el índice diluye. Se desplegó, se midió, y **se revirtió el mismo día**: el fragmento quedó con su índice original en los tres tenants. El término entra por una **puerta directa** a `WHY_02` (`src/lib/puerta-maquina-ventas.ts`, en `PUERTAS_INICIAL`, dictada), con su caso en `prueba-typos.mts`.

### v6.75 — `FREQ_43`: la tecnología no tiene costo (16 oct 2026)

Decisión del Director: la tecnología no se cobra, y no está en sus planes cobrarla en los próximos meses. Una conversación del 15 oct con alguien que creía que sí se cobraba lo mostró: el sitio decía lo contrario (`/paquetes` prometía meses de «plan tecnológico» incluidos y, después, una cuota; `/planes` listaba dos planes pagos). Esas dos páginas se corrigieron el mismo día; en el arsenal faltaba la respuesta.

**No existía ningún fragmento que la diera.** El 11 jul una persona real preguntó *«¿Qué valor cuesta adquirir la membresía de Queswa?»* y el modelo compuso. Medido antes del cambio: *«cuánto cuesta queswa»* traía `COMP_GEN5_04` y `LUV_02`; *«me toca pagar algo por la plataforma»*, el candado de `WHY_04`.

`FREQ_43` es corta y con candado: *No tiene costo* y lo que se paga es producto, en presente. Nunca *para siempre* (sería una promesa) ni *incluida en el paquete* (deja creer que hace parte del precio). Cierra hacia `FREQ_03`.

**Medido con paráfrasis** (`medir-recuperacion-voyage.mjs`, tenant whatsapp): 7 de 8 en el puesto 1 (0.497 a 0.612); *«y la app cuánto vale»* queda segunda a 0.002 de `WHY_APP_02`. Los vecinos conservan las suyas: `FREQ_09` (pagar todos los meses, cuota de mantenimiento), `FREQ_03` (cuánto cuesta empezar), `WHY_APP_02` (una sola aplicación, cómo entro), `NIVELES_06` (el Kit), `BEB_03` (el café), `FREQ_01` (qué es Queswa). La oferta *«¿Le muestro las cuatro formas de empezar?»* lleva a `FREQ_03` (0.698).

**Y una puerta, porque el vector no bastaba.** *«¿Cuánto cuesta Queswa?»* nunca llegaba a buscar: `pideListaPreciosEarly` atrapa todo *cuánto cuesta…* y servía las tablas de precios del catálogo; el modelo compuso *«queda incluido en el paquete»*. Hoy `preguntaPorCostoDeTecnologia` ([src/lib/puerta-costo-tecnologia.ts](../src/lib/puerta-costo-tecnologia.ts)) abre `FREQ_43` dictada en `PUERTAS_INICIAL` y el detector de precios le cede el paso. Tolera typos (en `prueba-typos.mts`, 0 deformaciones rotas) y no se abre con *cuenta*, *Costa Rica*, *«Hola Queswa, ¿cuánto cuesta el Cordygold?»*, el envío ni las preguntas por paquete o producto. Comprobado en el motor local, en WhatsApp y en la web, y el «sí» posterior entrega las cuatro formas de empezar.

### v6.74 — `FREQ_40`: el «sí» con Uber y Rappi; la tecnología primero y Gano Excel al final (16 oct 2026)

Aprobado por el Director en el chat («procede»), a partir de su pregunta: ¿cómo respondería Rappi si le preguntan si es una empresa de domicilios? Él ve a CreaTuActivo igual que Rappi se ve a sí misma: una empresa de tecnología que se apalanca en una industria que ya existía. Rappi se presenta como empresa de tecnología y nunca negó los domicilios, y el regulador clasifica por la actividad (Ley 2466 de 2025 con los repartidores; TJUE C-434/15 con Uber); la investigación del estigma ya lo advertía: «"somos tecnología" sirve para vender; no resiste a un regulador». De ahí la forma: el «sí» se queda en la primera palabra y se ancla en la modernización. El Director pidió además un ejemplo que se entienda en toda Latinoamérica y en Estados Unidos: Uber va primero por eso; Rappi, por Colombia. Gano Excel pasa de la primera línea al final, como fabricante y operador del modelo, que es la regla del canon. «Uno de los dos sectores que estamos modernizando» enlaza con `WHY_MOD_01`.

- **Antes:** «Sí. Gano Excel distribuye con el modelo de mercadeo en red desde hace 30 años, en más de 60 países, y en Colombia lo regula la Ley 1700. / En CreaTuActivo hacemos la parte de tecnología: modernizamos el modelo para que sea sencillo de hacer. Aquí la conversación la empieza quien se interesa: […] como usted ahora.»
- **Después:** «Sí, en el mismo sentido en que Uber es transporte y Rappi es domicilios. Ninguno de los dos inventó su industria: la modernizaron con tecnología. En CreaTuActivo hacemos lo mismo con el mercadeo en red, uno de los dos sectores que estamos modernizando. / Aquí la conversación la empieza quien se interesa: […] como usted ahora. Gano Excel fabrica los productos y opera el modelo desde hace 30 años, en más de 60 países; en Colombia lo regula la Ley 1700.»

Medición antes de desplegar. Solo cambia el candado: el embedding se arma con título + índice, que no cambian, así que la recuperación no se mueve. creatuactivo.com y WhatsApp lo dictan sin modelo (puerta `RE_PREGUNTA_ES_MULTINIVEL`, `dictar`). En luiscabrejo.com, que no tiene la puerta, se midió su recuperación (voyage-3-lite + `enrichQuery`, 184 fragmentos): 6 de 8 formulaciones llegan a `FREQ_40`; «¿es mercadeo en red?» empata con `NET_01`; «¿es una pirámide?» sigue en `FREQ_13`; «lo de Rappi con los domicilios» y «las dos industrias» siguen en `WHY_MOD_01`. A/B con el prompt vivo `v2.6_cortesia_valida_oct2026`, `claude-sonnet-4-6`, temp 0.65, en «¿Esto es multinivel?» y «¿Eso es un MLM?»: candado literal 16/16 con el texto viejo y 16/16 con el nuevo; pregunta de seguimiento 16/16 en los dos. De paso: en luiscabrejo.com el modelo antepone «Tiene sentido aclararlo antes que nada.» en las 32 muestras, con el candado viejo y con el nuevo; viene de ese prompt, no de este cambio.

### v6.73 — `FREQ_03`: el precio de entrada se pregunta con «invertir» (16 oct 2026)

La auditoría del video del día 39 lo cazó. *«¿Cuánto hay que invertir para arrancar?»* recibía el candado de `FREQ_04`, que responde cuándo se recupera la inversión, y la persona nunca oía el precio. En WhatsApp esa pregunta solo sube la temperatura en el webhook y sigue al motor, y el cierre lo maneja el canal (`closingState` 0), así que la señal de catálogo del motor no la ataja.

El índice de `FREQ_03` decía *cuesta* y *vale*, nunca *invertir*, y el encabezado de `FREQ_04` dice *inversión* dos veces. Solo cambia el índice (lo que se embebe junto con la pregunta del encabezado); el texto de la respuesta es el mismo.

**Medido contra el corpus vivo de WhatsApp** (`~/Downloads/reels-equipo/1015/work/queswa/sim-indice.mjs`), reemplazando solo el vector de `FREQ_03`. Se probaron tres redacciones y quedó la tercera:

| Pregunta | Antes | Ahora |
|---|---|---|
| «invertir para arrancar» | `FREQ_04` 0.506 sobre `FREQ_03` | `FREQ_03` 0.514 sobre `FREQ_04` 0.506 |
| «invertir para empezar» | — | `FREQ_03` 0.529 sobre 0.507 |
| «inversión para iniciar» | — | `FREQ_03` 0.508 sobre 0.467 |
| «cuánta plata hay que meter para entrar» | — | `FREQ_03` primero (0.509) |
| «cuánto cuesta empezar» | `FREQ_03` 0.679 | `FREQ_03` 0.691 |

- `INV_01` («la inversión mínima», que lleva al Kit) sigue primero en las de *invertir*, y está bien: también responde el precio.
- `FREQ_04` conserva sus cuatro preguntas de retorno, sin cambio.
- *«¿De cuánto es la inversión?»* a secas sigue cayendo en `FREQ_04` (0.421): queda para una puerta si vuelve a aparecer.
- ⚠️ El margen sobre `FREQ_04` es corto (0.008) en *arrancar*, y en producción la consulta se reescribe antes de buscar. Lo que decide es la auditoría después del despliegue, no el laboratorio.

### v6.72 — `FREQ_42`: «¿cómo me dan el enlace?» y lo que pasa cuando alguien lo abre (11 oct 2026)

La tercera respuesta de la auditoría del video «Cómo funciona». La primera propuesta cerraba con *«Quien lo abre llega a conversar conmigo, y yo le aviso a usted»*, y el Director la marcó como difícil de digerir: *«como cuando David Vélez vendía la idea de abandonar la fila al banco por una aplicación, es algo que se debe explicar con plastilina»*. Aportó su observación de campo: con un prospecto, primero algo despierta la emoción y enseguida tiene que venir algo que la valide; y la ventaja que él vive es que ya no lleva a nadie de cero a diez, porque los encuentra en siete u ocho. Aprobó la versión con el número.

- **FREQ_42** 🔒 — lo literal en una línea (se crea el día que se vincula, lleva su nombre, está en queswa.app); la emoción (*lo valioso es lo que pasa cuando alguien lo abre*); la validación que se comprueba al leer (*como estoy haciendo ahora con usted*); y el resultado con su dato de campo. Fuera, a propósito: «si es legal» entre las preguntas de ejemplo, y cualquier frase que le reste peso a la parte del socio.
- **El índice no dice «abrir».** `FREQ_37` es dueña de *«si con abrir mi enlace ya queda conmigo»*, y en el laboratorio las cuatro primeras redacciones se la quitaban (0.593–0.615 contra 0.583). La elegida gana 7/7 paráfrasis propias y deja a `FREQ_37` primera en sus cinco preguntas, con un margen corto en esa (0.583 contra 0.568). Si alguna vez se voltea, el arreglo es una puerta fija para `FREQ_37`, no alargar este índice.
- **Verificado antes de publicar** que el texto es cierto: el enlace nace en el mismo paso que la cuenta (el comando de activación del canal crea los dos), los 26 socios activos lo tienen, y queswa.app lo muestra para copiar.
- **En producción:** «¿Cómo me dan mi enlace?» → `FREQ_42` (`candado_dictado`); «Sí» → `EAM_01`. Las preguntas de `FREQ_37` siguen allá, la del margen corto como material redactado por el modelo («abrir el enlace no es suficiente: lo que vincula es el registro con su código»).

### v6.71 — `FREQ_41`: «¿qué es lo primero que tengo que hacer?» se responde con el destino (11 oct 2026)

Nace de la auditoría del video «Cómo funciona». La primera propuesta del agente respondía con el destino y enseguida con *«el primer paso es compartir su enlace con las personas que tiene en mente»*. El Director la rechazó: *«quisiera que Queswa dijera algo más inspirador antes de decirle que vamos a empezar a saludar prospectos, que es precisamente el mayor temor de las personas»*. Escribió el núcleo (dónde está y a dónde quiere llegar, primeras metas, una ruta a su medida) y aprobó la versión pulida con un ajuste suyo (*«Con los datos del tamaño de sus metas»*).

- **FREQ_41** 🔒 — el modo Waze en tres pasos: dónde está y a dónde quiere llegar, para que su esfuerzo se convierta en un activo · las metas (un ingreso que cubra sus gastos básicos; luego la vida que quiere, con su razón) · la ruta a su medida y al ritmo que decida. Tres cambios sobre el borrador del Director, con su motivo: *capital real* → *un activo* (el credo del 9 oct; *capital* suena a inversión en un primer contacto); *según el tiempo que pueda dedicar* → *al ritmo que usted decida* (nombrar el tiempo planta «esto son más horas»); y el *«luego iremos por ingresos que le den…»* que dejó abierto se completó con el destino del formulario «Su destino».
- **El orden queda: destino → aplicación → acciones.** El cierre, *«¿Le cuento cómo le marco la ruta?»*, lleva a `WHY_APP_01` (el Centro de Mando), y ese a `EAM_01`. Compartir y recibir llegan terceros.
- **`WHY_APP_01`: su índice suma esa oferta, literal y en línea aparte.** El «sí» busca con la última pregunta del bot, y con el índice viejo esa pregunta caía en `NIVELES_04` (0.545), con `EAM_01` segundo y `WHY_APP_01` fuera de los dos primeros. Con la oferta aparte: `WHY_APP_01` 0.589 · `NIVELES_04` 0.545. Fundida en la línea del índice quedaba en 0.571, con menos margen. El cuerpo no cambia.
- **Medido antes de desplegar** con un laboratorio que enfrenta el índice candidato contra los 186 fragmentos reales del canal: de cuatro redacciones, la elegida gana 7/7 paráfrasis («y apenas me vincule qué hago primero», «cuál sería el primer paso», «lo primero q tengo q hacer cual es»…) sin quitarle una consulta a `EAM_01`, `FREQ_03`, `ACTIVACION_01` ni `WHY_APP_01`. Dos redacciones más cortas le robaban «¿qué tengo que hacer?» a `EAM_01`. Después del despliegue, la medición con los vectores reales coincide (0.721 frente a 0.632 del segundo).
- **En producción:** «¿Qué es lo primero que tengo que hacer?» → `FREQ_41` (`candado_dictado`); «Sí» → `WHY_APP_01` (`candado_dictado`).

**Revisado y NO tocado:** la respuesta del enlace (*«¿cómo me dan mi enlace?»*), la tercera de la auditoría, sigue en espera del Director. Los ⚠️ del laboratorio que ya existían antes —*«quiero empezar»* y *«¿qué tengo que hacer?»* ganan `ADV_ESC_02` por vector, y *«ya elegí el paquete, cuál es el proceso»* gana `FREQ_30`— los atienden en producción las puertas fijas de `FREQ_03`, `EAM_01` y `ACTIVACION_01`; no se tocaron.

### v6.70 — `FREQ_40`: «¿esto es multinivel?» se responde con un «sí» (10 oct 2026)

Aprobado por el Director en el chat, tras dos rondas: el ejercicio «cómo lo diría David Vélez / Simón Borrero» y la corrección del cuello de botella (no es «explicar»: es el estigma que hacía poco atractivo un negocio que financieramente siempre fue bueno). Lo cazó la auditoría del video «Cómo funciona»: «¿esto es multinivel o qué?» caía en `FREQ_13` (legalidad), que respondía «Es legal…» y le nombraba la pirámide a quien no la traía; «¿es de esas redes de mercadeo?» caía en `NET_01`, escrita para quien ya hizo mercadeo en red. Diagnóstico medido con Voyage: enrutamiento, no copy — no existía respuesta para la pregunta. Criterio, de las investigaciones del estigma (6 sep 2026): si preguntan, se dice sin rodeos; el estigma es de popularidad (el motivo n.º 1 de abandono es la incomodidad con los conocidos, AARP 39 %); no se nombra el fantasma; el papel verdadero (Gano opera el modelo, CreaTuActivo hace la tecnología) y no un escape de categoría; el cuello de botella se resuelve cambiando quién habla primero («la conversación la empieza quien se interesa… como usted ahora»). Las creencias falsas (largo plazo, quemar los barcos, solo con el paquete caro) no se listan: el cierre lleva a Los 12 Niveles, que las desarma.

Cambios que la acompañan, en código: puerta fija `RE_PREGUNTA_ES_MULTINIVEL` (conductor) → `FREQ_40` en `route.ts`, después de la de `NET_01`; `NET_01` se queda con quien YA estuvo («ya hice multinivel», «trabajé en Herbalife») y las marcas sueltas pasan a `FREQ_40`; «mlm» y «multinivel» salen de la lista de objeciones de `vectorSearch.ts` y del mapa de expansión (los dos arrastraban la pregunta a la legalidad). `FREQ_13` deja «es multinivel o MLM» de su índice; su texto no cambia. Laboratorio contra los rivales reales: 14/14 con los dos cambios de motor (12/14 sin ellos). Batería de typos: la puerta tolera múltinivel, mulinivel, mlutinivel y mulltinivel (tope 0).

### v6.69 — El tercer elemento es «saber qué hacer»; la aplicación es el envase (9 oct 2026)

Aprobado por el Director en el chat («procede»), con investigación previa: [docs/investigaciones/resultados/ENCUADRE_CLIMAX_TRES_ELEMENTOS_OCT2026.md](../docs/investigaciones/resultados/ENCUADRE_CLIMAX_TRES_ELEMENTOS_OCT2026.md). El Director sintió la disonancia presentando `/presentacion` en vivo y la circularidad resultó estar en el propio canon: el candado de `WHY_02` decía *«recibe **en una sola aplicación** los tres elementos… 3. **Su aplicación personalizada**»* — la aplicación se contenía a sí misma. Su reformulación: *«el negocio moderno requiere tres elementos: un fabricante, algo que atienda, y que la gente sepa qué tiene que hacer»*. Los elementos quedan como **funciones** (fabricar · atender · saber qué hacer) y la aplicación **sube de rango**: es el envase donde llegan los tres, con nombre en `WHY_APP_02` (queswa.app) y en el clímax de la Presentación (un teléfono + «Queswa.app»). No revierte la decisión del 27 sep (la aplicación como el objeto del deseo): la amplifica. La evidencia externa: el control percibido —¿seré capaz?— es el predictor más fuerte de la intención de emprender (β=0,39, meta-análisis TPB 2025, 39 estudios), y *saber qué hacer* es su forma en palabras del prospecto; lo concreto convence más que lo abstracto (Packard & Berger, JCR 2020). Cambian el punto 3 del candado de `WHY_02` 🔒 (sincronizado con `respuestas-maestras.ts`, contrato de prefijo verificado), la lista de los tres en `WHY_05` 🔒, la nota del Concepto Nuclear de `WHY_APP_01`, el bloque del video en el prompt, la Home, `/prueba`, la bitácora (`como_funciona`) y la voz del video «Cómo funciona» (bloque b05 regenerado, Blob nombre nuevo). Los índices y los títulos no cambian — la recuperación no se mueve.

### v6.68 — La segunda frase del credo (9 oct 2026)

Aprobado por el Director en el chat, tras auditar la apertura del canal. La frase de identidad remataba en *«Creemos en empoderar a las personas para que recuperen el control de su tiempo y de su dinero»*; desde hoy remata en *«Creemos que el trabajo de cada persona debería convertirse en un activo»*. La nueva le responde a la primera —el trabajo que hoy se va en el ciclo de trabajar, pagar cuentas y repetir debería volverse un activo— y le da sentido al nombre de la marca. Se eligió *activo* y no *capital real*: *capital*, en un primer mensaje, suena a inversión, y *real* sugiere que hay otro falso. *Activo* va sin su causa porque es una creencia, no una promesa; la causa la dice el video «Cómo entra el dinero» (*«Esa repetición es la que vuelve su sistema un activo»*). Cambia en `WHY_01` 🔒, `WHY_05` 🔒 y `CRED_01`, igual que en la Home, en la apertura del canal (`wa-apertura.ts`) y en el saludo de la web (`queswa-greeting.ts`). La Presentación conserva su propia segunda mitad (*«…la gente que sabe trabajar… capital real»*, Director, 24-26 sep 2026). Los índices y los títulos no cambian.

### v6.67 — `NET_01` da la bienvenida a quien viene de otra compañía (8 oct 2026)

Aprobado por el Director en el chat. Caso Aldo Moller (6 oct 2026): escribió *«ya soy distribuidor o socio. tengo mi codigo»* y Queswa no supo si era de otro equipo de Gano Excel, de otra compañía o alguien que tuvo código. Quedan tres respuestas distintas: quien es de **otra compañía** es bienvenido y recibe `NET_01`, que ahora abre *«Usted ya conoce el mercadeo en red, y aquí eso suma»*; quien **tuvo** código de Gano Excel recibe `NET_02`; y quien está **activo en Gano Excel con otro equipo** lo atiende el nodo 2.51 del conductor (`src/lib/queswa-conductor.ts`) con el texto aprobado, sin capacitarlo, sin guiarlo y sin venderle: entre líneas de Gano Excel se respeta el equipo de cada quien. Si no dice de qué compañía es, el nodo le pregunta *«¿Su código es de Gano Excel?»*. El índice y el título de `NET_01` no cambian.

### v6.66 — `WHY_PROD_01` afirma la composición sin cifra (8 oct 2026)

Aprobado por el Director en el chat, tras auditar el inicio de `/productos`. El candado de `WHY_PROD_01` —Queswa lo sirve literal, sin modelo, a quien pregunta qué se vende— llevaba la cifra del Ganoderma como *nutrientes*. `CIENCIA_02` fija la única forma en que esa cifra se dice (variantes de triterpenos identificadas en el hongo: dato de composición), porque la categoría nutricional está regulada y exige tabla que la respalde; y en una respuesta de negocio la cifra no hace falta.

- **WHY_PROD_01** 🔒 — *«Ahí está la diferencia, en la extracción que Gano Excel protege: un producto premium que su cliente incorpora a su rutina.»* El resto del candado, el índice y el título, intactos.
- El mismo día salieron de `/productos` la absorción («su cuerpo lo aprovecha», «100% fácil de absorber») y la cifra como nutrientes; las tarjetas quedaron en la forma de `CIENCIA_01`/`CIENCIA_02`.

### v6.65 — `VS_01` dice la recompra como `WHY_02` (8 oct 2026)

Aprobado por el Director en el chat, tras la auditoría de la Home. El mismo día se retiró en el prompt, en la marca personal y en la Home la forma que ponía a la compra como la que paga (`lexico-canonico.json`, `recompra-le-paga`); `VS_01` la conservaba con otras palabras y el detector no la veía, porque busca la cadena exacta.

- **VS_01** — la línea del cliente a su nombre cierra igual que `WHY_02`: *«cada vez que vuelve a comprar, a usted le queda un porcentaje»*. El cliente es quien compra; usted, quien recibe. Índice, título y el resto del cuerpo, intactos.
- Desplegado en orden sin ventana (renombrar a `_old`, fragmentar, clonar a `whatsapp` y `dashboard`, borrar `_old`).

### v6.64 — Las formas de empezar son cuatro (6 oct 2026)

Decisión del Director tras auditar su prueba en la web: *«queswa en la mayoría de casos responde con los tres paquetes y no da la opción del kit de inicio… la mejor solución puede ser aplicar por defecto las cuatro opciones»*. Reemplaza la decisión del 3 sep, que nombraba el Kit solo dentro del hilo de Los 12 Niveles.

- **FREQ_03** 🔒 — cuatro formas: el Visionario primero, como anclaje, y el *Kit de Inicio* al final, **sin porcentaje** (Director: mostrar la diferencia de ganancia hace que la persona aplace; se quiere que empiece, y la tarifa se mejora después). `[PRECIO_KIT]` lo llena `getPinKitInicio()`. Índice y oferta literal pasan a *cuatro*; medido contra el canal: la oferta nueva llega a FREQ_03 con 0.750 (la vieja, en hilos abiertos, 0.700) y ninguna consulta del Kit (precio, inversión mínima, algo más barato) cambió de fragmento.
- **ACTIVACION_01** 🔒 — nombra el Kit entre las opciones y cierra hacia FREQ_03 con *«¿Le muestro las cuatro formas de empezar?»*.
- **Acompañan** (código): la toma de datos acepta y pide el Kit (`KIT`, plan_type `kit` del Dashboard), la puerta de FREQ_03 y el detector del conductor reconocen *cuatro*, la lista de cierres aprobados, las dos copias del Estado 2 en route.ts y el prompt v5.15.


### v6.63 — Nace `WHY_MOD_01`: cuáles son las dos industrias (1 oct 2026)

El mensaje que Queswa le redacta al socio (`src/lib/wa-redaccion-socio.ts`) cambió ese día a la columna del Director: *«Veo una oportunidad enorme en modernizar dos industrias, como hizo Rappi con los domicilios, o como cuando pasamos de hacer fila en el banco a usar una aplicación»*. **No nombra las industrias, a propósito**: así lo usa el Director, y genera la expectativa. La respuesta más probable es *«¿cuáles?»*, y hasta ese día ningún fragmento la tenía: `WHY_02` no las nombra, la tarjeta de la Presentación dice *«los dos sectores»* sin decir cuáles, y la única respuesta con «dos industrias» era `FREQ_16` (café premium y bienestar, la objeción de saturación), que habría contestado otra cosa.

`WHY_MOD_01` responde de frente —**el network marketing y el sector laboral**— con las palabras de la Presentación (pantallas 3 y 4) y la línea de `NET_01` sobre la fama de difícil. No describe cómo se hace hoy el network marketing. Remata en la propuesta sin «moderna», que dice `WHY_02` en el turno siguiente. Sin candado. Cierra con *«¿Le cuento cómo funciona el negocio?»*, la misma oferta de `WHY_01` hacia `WHY_02`.

### v6.62 — `PERFIL_03` habla con las palabras de ella (28 sep 2026)

El Director, al ver la v6.61: *gerente del hogar* es su forma de elevarles la autoestima, pero **ninguna ama de casa se presenta así**. Escriben *ama de casa*, y muchas veces se quitan el mérito: *«yo no hago nada, el que trabaja es mi esposo»*. Medido en producción, justo esa frase caía en `PERFIL_02` 🔒 (dictada literal, la del independiente) y *«no trabajo, mi esposo es el que trabaja»* en `FREQ_15`.

**Cambia el título y el índice; el cuerpo no.** Título: *«Soy ama de casa, ¿esto me sirve?»*. Índice: *«Soy ama de casa, yo no hago nada, yo no trabajo: me quedo en la casa con los niños. Esto me sirve a mí, lo puedo hacer yo.»* *Gerente del hogar* se queda en el cuerpo, que es donde trabaja: le responde a quien dijo *«no hago nada»* con lo que sí hace.

**Medido en el arnés contra los embeddings reales del canal** (catorce paráfrasis propias, doce ajenas). Tres variantes que decían *esposo* ganaban las catorce pero le quitaban el primer puesto a *«lo tengo que consultar con mi esposo»* y a *«mi esposo no me deja»*; la elegida no dice *esposo* y aun así gana *«el que trabaja es mi esposo»* (0,604 contra 0,579 de `PERFIL_02`). Márgenes más justos: *no trabajo, mi esposo es el que trabaja* +0,009 sobre `FREQ_15`, *soy gerente del hogar* +0,024. Sin robos a `PERFIL_01`, `PERFIL_02`, `FREQ_15`, `FREQ_25` ni `OBJ_01`.

### v6.61 — Nace `PERFIL_03`: la gerente del hogar (28 sep 2026)

El video del día 22 del reto cierra con *«¿Quiere ver cómo aplicaría para usted, sea empleado, empresario o gerente del hogar? Pregúntele a Queswa»*. Medido con Voyage antes de publicarlo: tres de cuatro formas en que una ama de casa pregunta si esto le sirve llegaban a `PERFIL_02` 🔒, la respuesta del independiente (*cada mes arranca en cero, y lo que entra depende de las horas que alcance a trabajar*), que el backend emite literal sin pasar por el modelo. Una línea en el prompt no la habría corregido.

**El texto** lo aprobó el Director en el chat: lo que ella ya tiene (organiza, decide, tiene la confianza de quienes la rodean — el mismo movimiento de `PERFIL_01`), todo desde el celular con Gano Excel y Queswa haciendo el trabajo, y la propiedad como mecanismo (*cada cliente que llega por su enlace queda a su nombre*). *Gerente del hogar* es su término para elevar el oficio; el disparador conserva *ama de casa* porque es como ella escribe. Sin candado, para que el modelo conecte la apertura con lo que ella dijo. Cierra hacia `EAM_01`.

**El índice**, medido en un arnés que embebe el candidato como documento y lo enfrenta con los embeddings reales del tenant `whatsapp`: de tres variantes, las tres ganaban 7/7 paráfrasis (ama de casa · gerente del hogar · me dedico a mi casa y a mis hijos · yo no trabajo, cuido a mis hijos · yo solo estoy en la casa · mi esposo trabaja y yo me quedo en la casa · mamá de tiempo completo) sin quitarle el primer puesto a `PERFIL_01`, `PERFIL_02`, `FREQ_15` ni `FREQ_25`. Se eligió la más fuerte en *gerente del hogar* (0,636 contra 0,494 del segundo), que es la palabra que la gente trae del video.

### v6.60 — Nace `FREQ_39`: la razón social y el NIT de Gano Excel (28 sep 2026)

El Director le preguntó a Queswa en queswa.app *«queswa sabes el nit de Gano Excel»* y la respuesta fue que no le aparecía en el material. Era cierto: ningún arsenal traía la razón social ni el NIT.

- **El dato:** *Gano Excel S.A.*, NIT *900296200-1*. Lo dio el Director; contrastado con los directorios que publican el RUES (NIT 900296200, Bogotá) y con el dígito de verificación de la DIAN (da 1).
- **El copy, aprobado en el chat:** una línea, *«En Colombia, la compañía está registrada como Gano Excel S.A., con NIT 900296200-1.»* *En Colombia* porque es la sociedad de este país y a quien está fuera no se le da como suyo. Se le ofreció una segunda línea que remitía al RUES para consultarla, y quedó fuera: quien pide el NIT ya sabe para qué lo quiere.
- **Sin candado, a propósito.** `consultar_arsenal` del Dashboard conserva como candado el primer fragmento con candado de los cinco que trae, **aunque llegue tercero**. Este aparece en el top 5 de *«¿tengo que declarar renta por las comisiones?»* y de *«cómo me registro en Gano Excel»*: con candado, a esas preguntas les habría respondido el NIT.
- **Índice medido en laboratorio** (nueve redacciones contra los fragmentos de producción del tenant `whatsapp`): la elegida pone 10 de 14 paráfrasis en el puesto 1 —la pregunta real del Director, *razón social* en tres formas, *datos para una factura*, *nombre legal*, *número de identificación tributaria*— y no le quita el primer puesto a `FREQ_13`, `FREQ_34`, `FREQ_31`, `CRED_01`, `CRED_02` ni `CRED_05`. ⚠️ **Lo que no alcanza:** *«nit»* suelto y *«me pasa el nit de gano»*; el embedding entiende mal la palabra sola. En WhatsApp el CQR reescribe el mensaje corto y en queswa.app el modelo redacta la búsqueda, y las dos formas completas llegan al puesto 1. Si hiciera falta, la salida es una puerta por patrón, no más índice.
- **La pregunta de cierre** se midió antes de escribirla: *«¿Le muestro dónde quedan las oficinas de Gano Excel en Colombia?»* lleva a `FREQ_34` en 0.728 (margen 0.06). *«¿Le paso la dirección de la sede más cercana?»* no llegaba (0.399, Δ0.021).
- **Cabecera:** salieron v6.57 y v6.56, que viven abajo; quedan la actual y las dos previas.

### v6.59 — `WHY_01` nombra los 3 elementos sin listarlos (28 sep 2026)

El Director preguntó en el Centro de Mando «Queswa cómo funciona el negoció» y recibió `WHY_01` (el detector del video descartaba el pedido por el vocativo; corregido en el Dashboard, `8dd2694`). Al leerlo lo vio con **contexto viejo**: el marco anterior al 27 sep.

- **Salió:** *«tener su propio sistema de distribución de productos premium de bienestar. Usted comparte un enlace. Yo converso con quien llega. Usted recibe.»* — la categoría del producto (llega con la oferta, como en `WHY_02`) y las dos acciones, que desde el criterio de `WHY_02` v6.52 responden qué HACE la persona y viven solo en `EAM_01`.
- **Entró:** *«tener su propia empresa de distribución. Usted recibe los 3 elementos en una sola aplicación, y lo maneja todo desde el celular.»* y *«El fabricante es **Gano Excel**: 30 años, más de 60 países.»*
- **Por qué nombrarlos y no listarlos:** el 13 sep (v6.36) el Director sacó de aquí los tres elementos por carga cognitiva —`WHY_02` los da completos en el turno siguiente, y ahora con su video—. Se le propusieron las dos formas y eligió esta. No volver a listarlos aquí.
- *Empresa* porque la frase trata de propiedad (regla del 10 sep); **sin «moderna»**, que dice `WHY_02` en el turno siguiente (una vez por conversación); el «3» en número (Director).
- Referencias cruzadas corregidas: `WHY_02` y `WHY_05` decían que las dos acciones viven «en EAM_01 y WHY_01».
- **Despliegue sin ventana:** índice y título intactos → embedding intacto. Reemplazo atómico en los tres tenants + documento padre.

### v6.58 — Una sola forma: «empresa de distribución moderna» (28 sep 2026)

Convivían tres formas del mismo adjetivo: *un negocio moderno de distribución* (`WHY_02`, el prompt, la Home y el guion del video «Cómo funciona»), *empresa moderna de distribución* (`EMPRESA_DIGITAL_01` y el pitch deck, desde el 25-26 sep) y *empresa de distribución moderna* (el ideal del Director del 27 sep, y la tarjeta del pitch deck desde el 24). El vocabulario de este negocio se duplica, y tres formas casi iguales se degradan tres eslabones abajo. El Director fijó la tercera, en todas partes.

- **Por qué esa.** *Empresa de distribución* ya es sinónimo vivo del sistema —*negocio de distribución* no lo es— y se construye igual que *sistema de distribución*, así que el puente de `EMPRESA_DIGITAL_01` se ve. Y el adjetivo al final lleva el acento: con *moderna* en medio, la frase terminaba en *distribución*, la palabra más plana.
- **El costo, medido en las notas de la investigación de naming:** *distribución moderna* es la jerga del canal de supermercados en España; en Colombia y México el gremio dice *canal moderno*. Dentro de la frase llega la lectura llana (distribuir de forma moderna), que favorece. **Condición:** las cuatro palabras van juntas; las dos últimas nunca quedan solas a la vista.
- **Cambió una frase en dos candados**, con su espejo en `respuestas-maestras.ts` (contrato de prefijo verificado): `WHY_02` 🔒 (*…de montar una empresa de distribución moderna.*) y `EMPRESA_DIGITAL_01` 🔒 (*Aquí lo llamamos una **empresa de distribución moderna***). La firma `que_es` de `queswa-bitacora.ts` reconoce la forma nueva y conserva las dos viejas para el historial.
- **Despliegue sin ventana:** el índice y el título no cambiaron, así que el embedding tampoco. En vez de purgar y regenerar, un `update … replace()` atómico en los tres tenants; verificado con `content like` sobre lo nuevo y lo viejo en toda la tabla (cero residuos, padre incluido).
- **La nota de versión de la cabecera** se escribió primero citando las tres formas y se corrigió antes de desplegar: nombra el criterio, no las formas retiradas.

### v6.57 — Nace `WHY_APP_02`: una sola aplicación, y cómo se entra (27 sep 2026)

De la auditoría del guion del video «Cómo funciona»: *«¿todo viene en una sola app o toca descargar varias?»* recibía una composición que **contradecía el video** —*«todo vive en creatuactivo.com»*, con queswa.app como cosa aparte— y disparaba el guardarraíl de negocio («funciona solo»). La pregunta no tenía dueño.

- **Doctrina del Director (27 sep, en el chat):** queswa.app es el **lugar por defecto del distribuidor** — el acceso llega por enlace al correo (magic link); ahí viven las notificaciones, las compras, la formación, el material para compartir y el seguimiento del negocio con acceso directo a su **back office de Gano Excel** (*back office* se queda con su nombre — se le propuso «su cuenta» y lo descartó). El enfoque de Queswa en WhatsApp es atender a los prospectos.
- **Copy aprobado en el chat**, lista de presencias, sin candado. La última línea dice *por ahí* (no *por aquí*) para que el fragmento sea igual de cierto en la web; el *«como estamos conversando usted y yo ahora»* vale en los dos canales. Cierra hacia `EAM_01` con la misma pregunta de `WHY_APP_01`.
- **Índice medido en laboratorio contra los rivales de producción:** gana sus seis paráfrasis (una sola app / descargar / instalar / cómo entro / aparte de WhatsApp / qué app dan) en 0.511–0.714, sin robarle a `WHY_APP_01` (canónicas re-medidas en puesto 1), a `FREQ_09` (el costo mensual sigue suyo) ni a `FREQ_33`.

### v6.56 — Nace `FREQ_38`: la disponibilidad a toda hora (27 sep 2026)

De la auditoría del guion del video «Cómo funciona» (agente de creatuactivo.com, 27 sep): *«¿y si un cliente escribe a las 2 am usted le responde?»* caía en el candado de `FREQ_37` —`candado_dictado`, emitido literal sin que el modelo viera el turno— y la persona recibía el vínculo del cliente en vez de la disponibilidad. La pregunta no tenía dueño: la atención 24 horas vivía solo como cláusula dentro de `WHY_02`, y un fragmento largo no gana una consulta corta.

- **Cuerpo de dos líneas, aprobado por el Director en el chat:** la disponibilidad como hecho (*atiendo a toda hora, todos los días*) y la escena devuelta al dueño (*usted ve después, en su aplicación, quién llegó*). Sin candado: no hay cifra ni frase legal que proteger.
- **Cierra hacia `FREQ_37`** — de la atención a la propiedad, la continuación natural.
- **Índice medido en laboratorio contra los rivales de producción** (arnés de candidatos, mismo texto que embebe el fragmentador): gana sus paráfrasis de madrugada/festivos/toda hora en 0.536–0.741, sin robarle a `FREQ_37`, `WHY_APP_01`, `FREQ_09` ni `FREQ_33`. *«¿Usted es la misma IA que atiende a mis clientes?»* migra de FREQ_37 aquí (0.593 vs 0.546) — mejor casa: la palabra de la persona es *atiende*. *«¿Usted trabaja de noche?»* queda en PERFIL_02 por 0.007, a propósito: pelearla arriesgaba las consultas de quien habla de su propio turno nocturno.
- **Preexistentes que el arnés destapó y NO son de esta versión** (anotados para el Dashboard): *«me lo pueden quitar después?»* → FREQ_15 (FREQ_37 en puesto 5) · *«en el video hablaban de una ruta paso a paso»* → EAM_01 sobre WHY_APP_01 por 0.008.

### v6.55 — `FREQ_33` responde quién paga el envío y recibe las preguntas del inventario y del despacho (27 sep 2026)

De la auditoría del guion del video (agente de creatuactivo.com, 27 sep): la binaria *«¿quién paga el envío, el cliente o yo?»* recibía una evasiva compuesta, y *«¿tengo que guardar producto en la casa?»* caía en los INV_* del 12 Niveles, que le metían el paquete y la recompra que nadie preguntó.

- **La línea del pagador es copy del Director:** *«El envío lo paga quien compra, dentro de su propio pedido: Gano Excel despacha desde sus bodegas hasta la puerta del cliente.»* — integrada en el párrafo del envío, delante de la tarifa.
- **El arreglo de recuperación tuvo DOS mitades, y la primera sola no bastó:** (1) `INV_03` (12 Niveles v6.24) era un atractor — *«qué me llega cuando compro»* en su índice le ganaba todo lo que oliera a entrega; (2) aun sin el atractor, la paráfrasis negada de la auditoría empataba a 0.50 con FREQ_25 e INV_05 **aunque estuviera literal en el índice** — el título de FREQ_33 tenía seis preguntas y repartía la señal. Recortado a dos (el lever documentado de INV_00/EAM_01), ganó a 0.506–0.699. Matriz final: **17/17** — FREQ_33 gana sus diez formas de preguntar; INV_03, INV_05, FREQ_37, FREQ_25, FREQ_30, PROD_02 y FAQ_03 conservan las suyas.
- **«Su Dashboard» → su aplicación personalizada** en el cuerpo (criterio v6.54: el nombre interno no se enseña).
- Hallazgo lateral de la auditoría, sin cambio de archivo: la frase *«a la dirección que usted registre»* que contradijo el despacho **no vive en ningún fragmento** — la compuso el modelo; con FREQ_33 ganando la pregunta, recibe la respuesta correcta (la puerta del cliente).

### v6.54 — `WHY_05` 🔒 y `FREQ_14` entregan la aplicación personalizada (27 sep 2026)

Cierre del criterio de la v6.52 en sus otros dos puntos (aprobado por el Director en el chat). `WHY_05` listaba *«una metodología sencilla, de dos pasos»* como tercer elemento entregado → ahora *«su aplicación personalizada, que le va marcando la ruta»*. `FREQ_14` decía *«su Dashboard para ver cómo va su sistema»* —nombre interno— → *«su aplicación personalizada, que le va marcando la ruta y le muestra cómo va su sistema»*; su lista de herramientas conserva *«una metodología de dos pasos»* a propósito, porque ahí responde qué hace la persona junto a lo que recibe. Índices y preguntas de cierre sin tocar; recuperación verificada tras desplegar (los dos conservan su pregunta canónica en el puesto 1).

### v6.53 — Nace `WHY_APP_01` 🔒: qué es la aplicación personalizada (27 sep 2026)

Es la respuesta que el video «Cómo funciona» a 60 s estrena — el tercer elemento de `WHY_02` v6.52. Texto del Director (aprobado en el chat, sesión del guion): el Centro de Mando dicho en MECANISMO —*usted me dice a dónde quiere llegar, y yo le voy marcando la ruta: le digo el paso que sigue, le redacto los mensajes, le aviso cuando alguien llega por su enlace*—, nunca en resultado («lo lleva» es voz de coach y silueta de promesa de ingreso). Cada frase es verificable hoy en queswa.app. Sin cifras. Cierra hacia `EAM_01` (qué hace la persona en el día a día).

Índice medido en laboratorio antes de desplegar (arnés candidato-como-documento contra los 179 rivales reales): **gana sus 6 paráfrasis en el puesto 1** («qué es la aplicación personalizada» 0.512 · «cómo me guía» 0.612 · «lo de Waze» 0.515 · «cómo funciona la aplicación» 0.517, con WHY_02 segundo a 0.507) **y no le roba ninguna** a WHY_02, WHY_01, EAM_01, FREQ_14 ni EMPRESA_DIGITAL_01.

### v6.52 — `WHY_02` 🔒: el tercer elemento pasa a ser su aplicación personalizada (27 sep 2026)

Sale de la sesión del guion del video «Cómo funciona» a 60 segundos (Director + agente del Dashboard). El Director lo dijo así: *«aquí no le está volviendo el valor a lo construido, y sé que cualquier persona que quiera montar una empresa quiere una aplicación»*. El diagnóstico técnico coincide: la versión anterior listaba las dos acciones como tercer elemento — respondía **qué hace la persona** dentro de la respuesta que promete decir **qué recibe** — y con eso el elemento de más valor (la aplicación que la acompaña) no aparecía en «cómo funciona».

- **El arranque nombra la fricción**: *usted recibe en una sola aplicación los tres elementos que eliminan la fricción de montar un negocio moderno de distribución*. «Moderno» sigue yendo una sola vez y los tres elementos lo pagan en el acto.
- **El enlace sube al elemento 2** (*yo atiendo, las 24 horas, a quien llega por su enlace*): así el párrafo de la propiedad lo recibe ya explicado, en vez de estrenarlo.
- **El tercer elemento es la aplicación personalizada**, con la imagen de Waze dicha en MECANISMO: *usted me dice a dónde quiere llegar, y yo le voy marcando la ruta*. Nunca «lo lleva a donde quiere estar» — voz de coach (vetada en el pitch deck el 24 sep) y silueta de promesa de ingreso. Es cierta hoy: en el Centro de Mando el socio escribe sus referencias y Queswa lo guía con ellas.
- **Las dos acciones no desaparecen**: viven donde se responde qué hace la persona — `EAM_01` y la línea de `WHY_01` (*Usted comparte un enlace. Yo converso con quien llega. Usted recibe*). `WHY_05` y la respuesta de «¿por qué con ustedes?» siguen listando la metodología entre lo que se entrega — revisarlas es decisión aparte del Director, igual que las tarjetas del pitch deck y la servilleta.
- **Pregunta de cierre intacta** (el conductor reconoce el «sí» por ella). Firma `como_funciona` de `queswa-bitacora.ts` ampliada con el arranque nuevo, conservando las viejas. `respuestas-maestras.ts` sincronizado carácter por carácter.
- ⚠️ **Ventana de desfase conocida**: el video del chat (`queswa/como-funciona-v1.mp4`) sigue diciendo la voz anterior hasta que se produzca el corte nuevo de 60 s (guion aprobado el 27 sep, con cierre propio para el chat: *«Usted ya está viendo esta tecnología en vivo: pregúnteme cómo aplicaría para usted»*). Mientras tanto, la fila que el webhook guarda como «lo que dice la voz» sale del texto nuevo. Prioridad: producir y subir los dos cortes.

### v6.51 — Nace `FREQ_37`: en qué momento el cliente queda a nombre del socio (26 sep 2026)

`WHY_02` 🔒 y el video «Cómo funciona», que Queswa manda desde ese mismo día al tocar el botón, dicen que cada cliente que llega por el enlace queda a nombre del socio. Ninguna respuesta decía **cuándo**. La auditoría del guion del video (`auditar-guion-queswa.mjs`) lo destapó: *«como es lo de que el cliente queda a mi nombre»* cayó en fichas de producto y el modelo compuso su propia versión del vínculo.

El dato es del Director: el vínculo nace cuando la persona se registra en Gano Excel con el código del socio, y vale igual para el cliente y para el distribuidor nuevo, que queda bajo su patrocinador; el registro se hace con el acompañamiento de quien compartió la información. La persona puede comprar con código propio, a precio de distribuidor, o comprarle directamente al socio, y el equipo recomienda lo primero: al distribuidor le construye independencia y al cliente le da el precio preferencial y los beneficios de su código. Texto del Director, aprobado en el chat.

Va bajo candado, sin cifras (el ahorro lo da `CLIENTE_VIP_01` 🔒) y con la pregunta de cierre hacia `FREQ_24`. Índice medido en laboratorio antes de desplegar, contra los fragmentos reales del tenant `whatsapp`: gana 8/8 paráfrasis coloquiales y no le quita ninguna de sus preguntas a `FREQ_33`, `FREQ_22`, `CLIENTE_VIP_01`, `FREQ_24`, `FREQ_21`, `WHY_02` ni `WHY_04`. Fragmento nuevo: se desplegó sin purgar nada (documento padre, fragmentar, clonar a `whatsapp` y `dashboard`).

### v6.50 — `WHY_04` y `EAM_01` arrancan en la respuesta; `WHY_PROD_01` deja fuera a la máquina (26 sep 2026)

Sale de auditar dos pruebas del canal. Los botones «Cómo entra el dinero» y «Qué debo hacer yo» son seguidos en la apertura, y la persona recibió uno tras otro *«Buena pregunta, y la más importante.»* y *«Me gusta esa pregunta — es la que de verdad importa.»*: dos elogios en dos turnos, y cada uno declarando que su pregunta era la que importaba. Es el tic que el Director ya había marcado en las aperturas que escribe el modelo. Se quita el párrafo de los dos candados (Director, 26 sep); `sinElogioSiNoPregunto` de `queswa-envoltura.ts` queda sin trabajo sobre ellos, pero se conserva para cualquier texto futuro.

`WHY_PROD_01`: *«Todos llevan el mismo extracto propio de Ganoderma»* venía justo después de nombrar la máquina Luvoco, que es un aparato con certificado CE. Pasa a *«Todos, salvo la máquina, llevan…»* — el mismo criterio que corrigió el disclaimer del catálogo el 26 ago: una afirmación en bloque que no vale para todos no se hace.

Índices y preguntas de cierre sin tocar. `respuestas-maestras.ts` sincronizado (contrato de prefijo verificado: 718 y 462 caracteres idénticos). Desplegado con el orden sin ventana (renombrar a `_old`, fragmentar, clonar a `whatsapp` y `dashboard`, borrar `_old`).

### v6.49 — El contexto de la v6.48 llega a sus otros puntos: WHY_04, WHY_05, VS_01 y EMPRESA_DIGITAL_01 (25 sep 2026)

Auditoría pedida por el Director tras aprobar la v6.48: dónde más aplican el fabricante al final, el cliente a su nombre y «moderno».

- **`WHY_04` 🔒 (el botón «Cómo entra el dinero»):** la recompra decía que el producto *se consume y se vuelve a pedir* — el marco del agotamiento que la propia doctrina de WHY_02 prohíbe — y no decía de quién es el cliente. Ahora: *cada cliente queda a su nombre, y el que nota la diferencia vuelve a pedir*. Gano al final como quien consigna ya estaba: ese patrón nació aquí.
- **`WHY_05` 🔒:** el fabricante pierde el nombre dentro de la lista de los tres elementos — la línea exacta donde el Director vio que la gente deja de leer. El hueco queda abierto a propósito; su pregunta de cierre lleva a WHY_04, donde el nombre aparece como quien consigna.
- **`VS_01`:** cambia de diferencial. Decía que la diferencia con el dropshipping es quién carga la parte física — que es justo lo que el dropshipping también resuelve (invitaba al «lo hago directo») — y le atribuía riesgos de Amazon FBA (contenedor, aduana). Ahora el diferencial es la propiedad: el cliente del dropshipper no es suyo y cada mes arranca de cero; aquí queda a su nombre y su recompra le paga. ⛔ **Hallazgo del despliegue:** `detectarModeloInventado` corre sobre toda salida sin mirar si la persona trajo la palabra, y una oración que abra *«En dropshipping usted…»* se reemplaza por la correctiva — **así estaba el cuerpo viejo**, y cuando el modelo lo calcaba, quien preguntaba por dropshipping recibía la correctiva en vez de la comparación. El cuerpo nuevo usa la forma que el filtro acepta (*comparado con el dropshipping*), verificado contra la función real.
- **`EMPRESA_DIGITAL_01` 🔒:** responde con **empresa moderna de distribución** (Director: «es mejor empresa moderna»), con el puente a *sistema de distribución* para que el vocabulario duplicable no se parta; «moderna» pagada dos frases después con hechos (cabe en el celular, atención a toda hora); el fabricante sin nombre hasta el final, donde **Gano Excel aparece como quien liquida**; y entra el mecanismo de la propiedad. Firma `que_es` de la bitácora actualizada (conserva la vieja).
- **`FREQ_10`:** su nota decía que *el cliente que nota la diferencia* «es la frase canónica de WHY_02» — vieja desde la v6.37 (13 sep). Ahora la frase compartida vive entre FREQ_10 y WHY_04.

Índices y preguntas de cierre sin tocar (recuperación verificada: los cuatro ganan su paráfrasis en el puesto 1). Dobles fuentes WHY_04 y EMPRESA_DIGITAL_01 sincronizadas por prefijo. Desplegado a los tres tenants (178/178/187, sin duplicados). Acompaña al prompt **v5.7** (ver CHANGELOG-system-prompts.md).

### v6.48 — `WHY_02` 🔒 responde cómo funciona con los tres elementos y el cliente a su nombre (25 sep 2026)

Sale de la investigación de naming del 25 sep (`docs/investigaciones/resultados/NAMING_DISTRIBUCION_MODERNA_SEP2026.md`). El Director sentía la respuesta muy larga y con demasiado contexto; la auditoría encontró además que en WhatsApp repetía un tercio de lo que el saludo acababa de decir, y que en la línea del dinero decía *«cada vez que alguien compra»* sin decir de quién es el cliente: el mismo hueco por el que el 10 sep se retiró la viñeta del consumo.

**El texto es del Director**, pulido en tres rondas en el chat. Se probaron antes un proceso en cinco pasos, un híbrido con la pregunta del fundador de Amazon (su ejemplo del 1-a-1) y una versión al estilo de Vélez; él escribió la suya con los tres elementos ensamblados, y la versión final toma de un borrador de Gemini el fabricante sin nombre y la propiedad como tesis.

**Decisiones:**
- **Primera línea = la respuesta:** recibe, ensamblados en una sola aplicación, los tres elementos de un negocio **moderno** de distribución. «Moderno» insinúa lo de antes sin nombrarlo; los tres elementos lo pagan en el acto.
- **El fabricante sin nombre hasta la última línea** (Director): quien lee el nombre arriba clasifica el negocio y deja de leer. No se omite, porque ocultarlo deja peor impresión que decirlo: llega como quien paga las comisiones, con sus credenciales.
- **«Esta conversación es una muestra»:** la tecnología se demuestra mientras se lee.
- **La propiedad como tesis y la recompra como consecuencia:** cada cliente queda a nombre del socio (permanente, confirmado por el Director) → por eso cada recompra le deja un porcentaje. Sin plazo ni duración.
- **El crecimiento, abierto:** quien quiere distribuir recibe las mismas herramientas y hace lo mismo.

**Del borrador de Gemini NO se tomaron:** los tres mensajes, la lista de lo que el socio no tiene que hacer, la jerga de *fricción operativa* y *ecosistema*, *la maquinaria hace el resto* (esfuerzo mínimo), *codificado* y su pregunta de cierre hacia un ejemplo con números, que rompe el paso que dicta el conductor.

**Técnico:** doble fuente con `respuestas-maestras.ts` (919 caracteres, prefijo idéntico). La firma `como_funciona` de `queswa-bitacora.ts` reconoce el texto nuevo y conserva la vieja para el historial anterior. Índice y pregunta de cierre sin tocar. ⏳ La categoría del producto ya no aparece ni en la apertura del canal ni aquí: llega con la oferta de productos.

### v6.47 — `PERFIL_02` va con candado (24 sep 2026)

En la prueba del Director del 24 sep, a *«yo soy independiente y me va bien, ¿por qué debería hacer este negocio?»* la puerta llevó a `PERFIL_02`, pero el fragmento no tenía candado y el modelo lo reescribió: se perdieron *«Esa es la tecnología: creatuactivo.com y queswa.app, ya armados»* y el remate de escalar, las dos líneas que el Director había pedido, y entró *«Buena pregunta, y tiene toda la razón en hacerla»*. Ahora el cuerpo va con candado y la puerta dicta; la apertura y la pregunta de cierre las escribe el modelo con la bitácora delante, para que conecte con lo que la persona dijo y no ofrezca lo que ya vio. Texto e índice sin tocar.

### v6.46 — `WHY_PROD_01` responde la pregunta en la primera línea (23 sep 2026)

Auditoría del pitch deck. Quien preguntaba cuáles son los productos recibía primero una distinción que no había pedido —el café no es el producto, lo es el Ganoderma— y las categorías llegaban de corrido en el segundo párrafo. Director: *«la respuesta no es consecuente a la pregunta… el primer párrafo prácticamente sobra»*.

Ahora abre con la **postura** —*«Vamos al punto, porque ningún modelo funciona si el producto no rota»*, línea del agente Gemini que el Director aprobó— y sigue con las cuatro líneas en viñetas y sus conteos, verificados uno por uno contra `wa-productos.ts`. El Ganoderma y la extracción quedan después.

⚠️ **Del borrador de Gemini NO se tomaron tres cosas**, y conviene que quede escrito porque volverán a aparecer:

- *canal de distribución* y *su canal* — término retirado en septiembre.
- *hábitos que la gente ya tiene* — es el marco prohibido del consumo que iba a ocurrir igual, el que planta la comparación con el estante del supermercado justo antes de hablar de precio.
- *no nos movemos en la industria de los medicamentos* — niega un fantasma que quien pregunta por productos no traía. Los guardarraíles la dejan pasar; la regla de copy no.

Los cuatro guardarraíles en verde y el **índice sin tocar**, así que la recuperación no se mueve: *«qué es lo que venden»* sigue ganándolo en 0.582.

⚠️ Nota sobre el chip: *«¿Cuáles son los productos y para qué sirven?»* lo gana `PROD_OVERVIEW` (0.544), no este fragmento, y está bien — ese chip pide la lista con precios. `WHY_PROD_01` responde *qué es lo que se vende*, que es otra pregunta.

### v6.45 — Las dos acciones de `EAM_01` se leen una sobre otra (23 sep 2026)

**Las dos acciones de `EAM_01` se leen una sobre otra.** Llevaban un solo salto de línea entre Compartir y Recibir, y el formato lo colapsaba en un renglón: en el pitch deck salían pegadas (Director, 23 sep). Ahora van con línea en blanco, como viñetas de verdad. Cambiado a la vez en el candado y en `respuestas-maestras.ts`, que son fuente dual con contrato de prefijo. Texto idéntico por lo demás.

### v6.44 — Nace `PERFIL_02`: el independiente y el freelance tienen respuesta propia (23 sep 2026)

La auditoría del tráfico mostró que **«soy independiente, ¿esto para qué me sirve?» y «ya tengo un negocio propio, ¿por qué haría esto?» recibían el MISMO texto, palabra por palabra**. Una puerta directa los mandaba a `WHY_05`, que responde en frío y sin perfil, y el candado lo dictaba el backend sin que el modelo viera la pregunta. A un empresario se le respondía como si no tuviera negocio.

`PERFIL_02` responde al independiente en su propio eje. **Decirle que aquí será su propio jefe no le dice nada, porque ya lo es**: su techo son sus horas, y cada mes arranca en cero. El alivio se nombra en dos mitades, Gano Excel para la logística y la tecnología para la atención, y el remate es que el sistema sigue corriendo sin que él esté encima.

**Índice medido en laboratorio** contra los 177 fragmentos reales, en tres variantes. La que quedó ancla solo en la identidad (*soy independiente, soy freelance, trabajo por mi cuenta, trabajo por proyectos*): 10 de 11 consultas en el puesto 1, y la única que no gana cae donde ya caía hoy. Las otras dos se descartaron por volverse atractores: con *«cada mes arranco en cero»* en el índice, el fragmento le robaba consultas a `OBJ_01` y al dueño de local.

⚠️ La puerta de `WHY_05` **se hace a un lado cuando la persona nombra su situación** (`declaraPerfil` en el conductor, con segunda pasada por distancia de edición para que un typo no cambie la respuesta; vigilado en `prueba-typos.mts`).


### v6.43 — `FREQ_03` recupera la oferta que lo nombra (23 sep 2026)

*«¿Le muestro las tres formas de empezar?»* cierra tres fragmentos de compensación, y el «sí» que la sigue **no llegaba a la tabla de precios**: ganaba `ADV_ESC_02`, cuyo cuerpo es la frase puente de la radicación. A quien pedía ver las opciones se le abría el trámite de los cuatro datos, que es un cierre servido a alguien que está explorando.

Se aplicó la regla conocida —**un fragmento que es destino de una oferta escrita lleva esa oferta literal y aparte en su índice**— y, para no pagarla con dilución, el índice se podó a cambio. Las cuatro variantes se midieron en laboratorio contra los 177 fragmentos reales antes de desplegar:

| Variante | La oferta | Cobertura en top-3 |
|---|---|---|
| Hoy | puesto 3 | 9 de 10 |
| Hoy + la oferta | puesto 1 | 8 de 10 |
| **Podada + la oferta** (elegida) | **puesto 1** | **9 de 10** |
| Sin *proceso / me uno* | puesto 1 | 8 de 10 |

En producción la oferta queda en 0.723 con margen de 0.100 sobre el segundo. *«Cómo se inicia»* sigue perdiendo contra `ADV_ESC_02` a nivel vectorial, igual que antes de este cambio: lo atiende el clasificador por patrón, y queda anotado como pendiente propio.

Cuerpo y candado intactos.


### v6.40 — `FREQ_04` 🔒 recibe las preguntas de plazo que llegaban al catálogo (16 sep 2026)

La auditoría del video del día 9 del reto preguntó *«¿esto da resultados rápido o toca esperar años?»* y Queswa contestó con beneficios de salud del producto: la consulta la ganaba `catalogo_productos_FAQ_02` (*«¿Cuánto tiempo para notar beneficios?»*, 0.528) y `FREQ_04`, que tiene la respuesta correcta con candado, quedaba segunda (0.408). Era enrutamiento, no copy.

**Qué cambió:** dos frases aparte al final del índice de `FREQ_04` —*«Si esto da resultados rápido o toca esperar años.»* y *«En cuánto tiempo se empieza a ver la plata.»*—. El cuerpo no se toca.

**Medido antes de desplegar** (laboratorio que reemplaza solo el vector de `FREQ_04` y enfrenta los rivales reales del tenant `whatsapp`; validado: vector recalculado contra el guardado, similitud 0.9997):

| | Hoy | Dos frases aparte | Fundido en la línea |
|---|---|---|---|
| 7 paráfrasis de plazo en el puesto 1 | 0 | **4** | 0 |
| En el top 3 | 2 | 5 | 2 |
| Consultas vecinas que cambian de fragmento (10 + las 40 del arnés general) | — | **0** | 0 |

Dos de las siete están casi literales en el índice; la prueba real son *«cuánto se demora uno en ver ganancias con esto»* y *«esto es de largo plazo o se gana pronto»*, que no están escritas en ningún lado y pasan al puesto 1. Siguen fuera *«a los cuántos meses ya uno está ganando»* (2.º, detrás de `NIVELES_08`) y *«cuándo empieza a producir el negocio»* (`WHY_02`); ninguna cae en salud. **Fundir las frases dentro de la línea existente no mueve nada**, como ya se había visto con otros índices.

### v6.39 — Nace el bloque del reto: `RETO_01` responde las tres condiciones (14 sep 2026)

El video del día 8 del reto de los 90 días (la intro semanal) se publicó nombrando las tres condiciones de la empresa que Luis construye en público, y Queswa no tenía respuesta propia. Medido antes de escribirla: *«¿cuáles son las tres condiciones?»* se repartía entre seis fragmentos ajenos (`NIVELES_09`, `FREQ_02`, `WHY_05`…), con `COMP_MODELO_01` en el top 6 y `COMP_BIN_06` —las condiciones de cobro del Binario— como colisión léxica directa. Un primer contacto recibiendo el plan de compensación es el fallo que más cuesta.

- **`RETO_01`, bloque 11 nuevo.** Las tres condiciones tal como se dijeron en cámara, la tercera formulada como lo que el reto pone a prueba (nunca como resultado), sin precio, las dos acciones con quién hace el trabajo y cierre hacia `WHY_02` con la misma oferta de `WHY_01`. Nombra la recompra como origen del ingreso por decisión explícita del Director: la persona preguntó por esa condición.
- **Índice medido contra el corpus real sin desplegar** (arnés validado: reembebe `WHY_01`, `PERFIL_01` y `FREQ_14` con 0.9998–1.0000 contra lo guardado). Siete paráfrasis del reto → 7/7 en el puesto 1. Vecinos intactos: *«qué necesito para cobrar el binario»* sigue en `COMP_BIN_06`, *«de qué se trata el plan de los 90 días»* en `NIVELES_01`, *«cómo funciona el negocio»* en `WHY_02`, *«cuánto cuesta empezar»* en `FREQ_03`. Un índice más corto se descartó: perdía *«la empresa que se inicia con poco capital y sin estar encima»* (puesto 15).
- Guardarraíl de negocio sobre el cuerpo antes de desplegar: promesa de ingreso, precio con comisión, modelo inventado y marca interna, los cuatro sin disparar.

⏳ **Pendiente, a pedido del Director:** una solución general para que lo que se estrene en un video del reto tenga respuesta en Queswa antes de publicarse (la séptima regla del plan, que sigue sin confirmar).

### v6.38 — «Activo» con su causa, y *maquinaria* entra al arsenal (13 sep 2026)

Auditoría de las diecisiete apariciones de *activo* en lo que se sirve del arsenal inicial, a pedido del Director. Once son verbo o nomenclatura (*se activa*, *Bono GEN5 activo*, *acceso queda activo*, *mantiene el sistema activo*) y no tocan la regla. `WHY_04` 🔒 y `FREQ_05` la aplican de manual (causa delante, el activo definido por lo que produce). Tres se corrigieron:

- **`WHY_03`:** *«que nadie le puede pedir de vuelta, y que se convierte en un activo heredable»* → *«y que le permite ser dueño de un activo: no requiere de que usted esté encima para generar»*. El activo iba sin causa, y *heredable* sacaba la durabilidad de `FREQ_05`. La cláusula *«nadie le puede pedir de vuelta»* sobraba (Director).
- **`WHY_05` 🔒:** los dos últimos párrafos siguen ahora el orden del uno a uno del Director —credo → *«le entregamos ensamblados los tres elementos que hacen falta para crear un sistema de distribución: el fabricante, Gano Excel…; yo…; y una metodología sencilla, de dos pasos»* → *«Esa maquinaria le permite ser dueño de un activo»* con su causa en la frase siguiente—. **Primera aparición de *maquinaria de distribución* en un arsenal**: el Director la usa en el uno a uno y el prompt la reconoce como sinónimo vivo, pero ningún arsenal la decía. Entra como eco de *sistema*, donde la frase trata de que funciona sola. Salen las dos acciones (las dijo la apertura y las entrega `EAM_01`).
- **`FREQ_33`:** *«el sistema los mantiene activos por usted»* → *«hace que sigan pidiendo, por usted»*: *activos* dicho de personas es el sentido del gremio, que el prospecto no conoce.

Registrado y no tocado: la apertura de `WHY_03` (*«Precisamente porque ya tiene un buen ingreso»*) sigue siendo la forma de rebatir que el protocolo OBJ prohíbe. Índices sin cambio; recuperación medida antes y después.

### v6.42 — `FREQ_30` lleva su segundo tiempo (22 sep 2026)

**`FREQ_30` lleva su segundo tiempo.** Fuera del candado y solo si la persona insiste: *«Si fuera yo, el Visionario…»*, el texto que hasta hoy vivía verbatim en el system prompt contra la regla del CLAUDE.md (salió en la v5.6). El primer tiempo —el candado— no cambia. Sin más cambios.

### v6.41 — WHY_04 cierra prometiendo lo que de verdad llega (21 sep 2026)

Auditoría del tráfico del 20 sep 2026 (prospecto `wa_573103381227`, 10 turnos por el enlace del Director). En «¿cómo entra el dinero?» → «sí» → «sí», la persona dijo «sí» a *«¿Le muestro cómo se ve en números?»* y recibió el párrafo de apalancamiento **sin un solo número**, con otra pregunta al final; los números llegaron un «sí» después, en `NIVELES_01`.

**Por qué pasaba:** hasta el 3 sep ese «sí» entregaba el ejemplo de clientes con cifras, y la pregunta prometía eso. La v6.16 reemplazó el ejemplo por el apalancamiento (sin cifra, a propósito) y **la pregunta de cierre no se cambió con él**. El 6 sep el principio *la pregunta promete lo que de verdad llega* se aplicó a `WHY_02` (y «12 Niveles» salió de su cierre por ser nomenclatura interna), pero no a `WHY_04`. Ningún commit posterior tocó el pin: no era una respuesta vieja sino una pregunta desfasada.

**Queda:** `WHY_04` cierra con *«¿Le muestro cómo crece ese porcentaje sin que le toque conseguir a todos los clientes usted?»* — nombra lo que el apalancamiento responde. Doble fuente sincronizada (`respuestas-maestras.ts` + este arsenal). En `route.ts`, `_ofrecioEjemplo` reconoce el «sí» por *«cómo crece ese porcentaje»* (la forma vieja se conserva para los hilos en curso). Y los tres cierres que todavía decían *«la estrategia de los 12 Niveles, con la que se construye…»* —el del apalancamiento, el del ejemplo GEN5 y el del simulador de renta— pasan a la pregunta ya aprobada para `WHY_02`: *«¿Le muestro la estrategia con la que se construye ese sistema, paso a paso?»*, que el conductor reconoce por *«estrategia con la que se construye»* desde el 6 sep. Efecto colateral correcto: `hilo_12_niveles` deja de encenderse por una OFERTA y se enciende cuando `NIVELES_01` de verdad se entregó.

### v6.37 — WHY_02 🔒 pierde el argumento que le sobraba a la analogía (13 sep 2026)

Segundo texto del día con el mismo ejercicio —¿cómo lo diría Vélez?— tras `WHY_01` (v6.36), la apertura del canal y el perfil del WABA. `WHY_02` responde al botón «Cómo funciona» y al primer chip de la web por Camino A (`respuestas-maestras.ts`), y en el canal lo emite el backend como candado dictado.

**Lo que pesaba:** la analogía de la franquicia ocupaba tres párrafos y traía tesis propia (*lo difícil no es abrirlo, es multiplicarlo · un buen restaurante lo saca adelante mucha gente; una cadena, muy pocos*) — la analogía es un puente, no un argumento. Y dos precisiones para quien no sabe música: *«sea que le interese el producto o el modelo de negocio»* y la repetición de *«sean diez clientes o sean mil»*.

**Queda:** la franquicia en una frase que compara hacia arriba —*«Vender hamburguesas lo puede hacer cualquiera; ser dueño de un McDonald's, casi nadie. La diferencia no está en el local ni en la venta: está en ser dueño del sistema que distribuye.»*—; el sistema con su categoría y su cualidad pegadas al sustantivo; los tres elementos apilados en líneas propias; el cobro al final, por su repetición y sin cifra; *«todo desde el celular»*. De 1.109 a 830 caracteres, mismo orden.

⚠️ La categoría (*productos premium de bienestar*) entra aquí porque salió de la apertura contando con esto. ⚠️ Las tres frases del Método no se repiten: las dijo la apertura y las entrega `EAM_01`. ⛔ La pregunta de cierre no cambia: el conductor reconoce el «sí» por *«estrategia con la que se construye»*. Prefijo TS ↔ candado verificado (830 = 830). Recuperación medida antes y después con tres paráfrasis. Dato previo, no de este cambio: *«y esto cómo es que funciona»* la gana `PERFIL_01` por 0.012; el chip exacto no pasa por el vector.

### v6.36 — WHY_01 🔒 se escribe como lo escribiría Vélez (13 sep 2026)

La respuesta a *«¿qué es CreaTuActivo?»* tenía cuatro párrafos: la tesis con *«cobra cada vez que mueve producto»* en la primera línea, el credo, *«no es culpa de nadie… saldar esa deuda»*, y los tres elementos ensamblados completos, que `WHY_02` vuelve a dar enteros en el turno siguiente. El Director la retiró por **carga cognitiva**, con un paradigma que aplica a todo el copy: *«si yo quiero que la gente vea que es sencillo, los primeros que tienen que hacerse así las cosas somos nosotros, eso incluye cómo lo decimos»*.

El ejercicio fue escribirla como la escribiría David Vélez —frases de una idea, el lector como sujeto, sustantivos que se ven, cero adjetivos de credibilidad—, y es la misma forma que el mismo día tomaron el **perfil del WABA** (de 512 a 382 caracteres; ver `docs/handoff/queswa/WABA_REFERENCIA.md`) y la **apertura del canal** (`wa-apertura.ts`). Queda: la palabra llana sola en su línea · el credo · *«Por eso hicimos sencillo lo que antes era complicado: tener su propio sistema de distribución de productos premium de bienestar. Usted comparte un enlace. Yo converso con quien llega. Usted recibe. Todo desde el celular.»* · Gano Excel como estatus en una línea.

**Se cayeron a propósito:** el cobro en la primera línea (el origen del dinero, la silueta que el 5 sep costó 2 de 4 personas), la deuda (sobrevive en la Home), los tres elementos (son de `WHY_02`) y *«con Ganoderma»*. La categoría **sí** se queda aquí, porque quien pregunta *qué es exactamente* mide legitimidad; en la apertura del canal, en cambio, salió: estaba para que *«le paga cada vez que hay consumo»* no dejara abierto *consumo de qué*, y esa viñeta se retiró el 10 sep. ⚠️ Las dos acciones ahora se dicen antes de `EAM_01`; el hueco sin responder se muda a *de dónde sale la plata*. Índice y título sin cambios; recuperación medida antes y después (ver la sesión del 13 sep). Pendiente declarado: la Home tiene la misma silueta (*«una infraestructura»*, *«saldarla»*, el cobro) y su descripción OG también.

### v6.33 — WHY_02 🔒 le pega la cualidad al sustantivo (10 sep 2026)

Lo pidió el Director con su propio recuerdo, y es el hallazgo de la sesión: *«me voy mentalmente a hace doce años; si me hubieran dicho que aquí yo iba a ser dueño de mi propio sistema de distribución de productos de bienestar, yo habría pensado: para distribuir productos sigo con lo mío. Lo ganador estuvo cuando entendí que aquí podía quedarme un sistema que funcionaba sin que yo tuviera que estar encima»*.

`WHY_02` decía exactamente la frase que él habría rechazado: *«Eso es lo que usted arma acá: su propio sistema de distribución.»* — y ahí cortaba. **El lector decide sobre el sustantivo antes de llegar a la cualidad**, y la cualidad no aparecía en ninguna parte del fragmento. Es el de más tráfico del sistema (~80 % del inicial entra por su chip).

**Lo que cambió, en una sola frase:** *«su propio sistema de distribución, **que no depende de que esté encima para que funcione**. Y no depende, porque acá **lo recibe ensamblado** — las tres cosas que hacen falta ya están puestas.»*

Dos movimientos dentro de ese cambio:
- **La cualidad va pegada al sustantivo**, no suelta al final. La frase no le da tiempo al lector de decidir sin ella.
- **Las tres cosas dejan de ser una lista de requisitos y pasan a ser la RAZÓN de la cualidad.** Antes decían *qué hace falta*; ahora responden *por qué usted no tiene que cargarlo*. El *«Y no depende, porque…»* hace explícito el nexo.

**Y entró la epifanía concreta, puesta donde corresponde:** *«Fabrica y despacha cada pedido directo a la casa del cliente, **sean diez clientes o sean mil**»*. Es la imagen que le hizo entender el modelo —*atender mil clientes en mi trabajo tradicional sería titánico; aquí sí podría, porque los atiende Gano Excel*—, dicha como **capacidad del fabricante**, nunca como promesa al lector: no dice que vaya a tener mil, dice que el número no lo limita a él. Es el detalle que vuelve creíble todo lo anterior.

⚠️ **Señalética, corregida por el Director:** *«para que funcione»*, no *«para generar»*. Y ⛔ **no lleva la creencia**: `WHY_02` responde *cómo funciona* —la pregunta del mecanismo—, el porqué ya vive en `WHY_01`, `WHY_05` y `CRED_01`, y la apertura del canal lo pone en contexto antes. **Si la creencia abre todos los fragmentos, deja de pesar en cualquiera.**

⚠️ **«Cadena de restaurantes» se conserva**, y el criterio importa porque cierra una duda recurrente: *cadena* solo estorba desnuda; **dentro de un contexto que la desambigua no causa disonancia** (Director, 10 sep). Misma regla que resolvió la personificación de *sistema*.

**Doble fuente:** `src/lib/respuestas-maestras.ts` sincronizado en el mismo paso — candado 1.126 car = master sin la pregunta de cierre, **idénticos**.

**Verificado:** tres baterías en verde (clasificador 58/58) · build limpio · Camino A dispara con el texto nuevo (1.203 car) · los tres tenants idénticos · *«cómo funciona el negocio»* → **WHY_02 primero, 0.607**.

### v6.32 — La lista de espera entra al arsenal (10 sep 2026)

Auditoría de los 57 fragmentos con los seis criterios de la sesión. El escaneo mecánico salió limpio —cero personificación, cero dinero sin sujeto, cero juicio de cantidad, cero ingreso por tamaño— y el hallazgo fue **doctrinal**: la palabra *cupo*, *selección* o *lista de espera* **no aparecía ni una vez**, mientras el video del día 4 ya decía en público que el acceso es limitado.

**`EAM_02` era una contradicción viva.** Respondía *«¿por qué entrar ahora? ¿la urgencia es real o es marketing?»* con *«la puerta está abierta y sigue abierta»*, que es exactamente lo contrario de lo publicado. Hoy dice la restricción **como hecho en presente** —acompañar uno a uno toma tiempo y no alcanza para todos a la vez— y cierra convirtiendo la fila en un paso concreto. ⚠️ La doctrina ya lo autorizaba desde mayo (*«la urgencia es la banda directiva finita, NO un calendario»*): **faltaba el copy, no el criterio**. Salió también el párrafo del apalancamiento, que apilaba tres abstracciones y definía una palabra (Director: *«ni yo lo entiendo»*).

**`FREQ_14`** suma *«la elección va en las dos direcciones»* —la ecuación invertida en una frase, y cae donde el fragmento ya hablaba de elegir— y lo que se pide: *que quien se una quiera hacerle bien a las personas con las que va a trabajar*. De paso corrige un vetado vivo: *entre con quien entre* → **sea con quien sea**.

**`PERFIL_01`** gana una sola línea con esa misma condición. Sin ella, ese fragmento iba a decir *«usted cabe»* mientras el video decía *«no todos caben»*.

**`WHY_05` 🔒** abre con la creencia y el diagnóstico pasa a servirla (*«Porque hoy…»*) en vez de ir suelto; *«un plan para protegerse»* → *«la manera de recuperar ese control»*, que es restitución y no seguro; y entra *«no depende de que usted esté encima para generarse»* (Director). ⚠️ **Salió *ver crecer*** — la tríada interna *decidir · conectar · ver crecer* seguía viva aquí como copy al prospecto, un año después de que se prohibiera. Hoy cierra con **Compartir y Recibir**.

**`CRED_01`** se reescribió entera. El origen era de interés propio (*crearon Queswa para quitarse el trabajo de encima*); hoy es quién responde, en qué creemos —incluida la tercera creencia, *lo complejo tiene que volverse sencillo para estar al alcance de cualquiera*— y qué salió de ahí. ⚠️ Se retiró *«llevan años construyendo su propio sistema de distribución»* (Director): los pone de distribuidores con antigüedad, cuando lo que construyeron fue **la tecnología** — *«es como decir que el fundador de Rappi lleva años construyendo su propia empresa de domicilios»*. Y *«la misma herramienta que ellos usan»* dejó de ser una frase pegada al final: ahora cuelga de la anterior.

⛔ **Ninguna de las cinco lleva número** (15 y 150 se confunden; se confirman antes de citarlos) **ni describe la mecánica de la selección**, que por doctrina no se escribe en los arsenales.

**Lo que se revisó y NO se tocó,** para que nadie lo trabaje dos veces: `WHY_02` 🔒 (abre con la comparación hacia arriba y cierra con el mecanismo — *«cada vez que alguien compra a través de su sistema»* tiene sujeto y es compra, no consumo) · `FREQ_15` (*«no se trata de reemplazar su ingreso actual»* es el marco aprobado) · los siete casos de personificación, que viven en `arsenal_12_niveles` y `arsenal_compensacion`, **ninguno aquí**.

**Verificado:** tres baterías en verde, tres tenants idénticos, recuperación medida con paráfrasis.

### v6.31 — WHY_01 🔒 dice por qué existimos desde adentro (10 sep 2026)

El párrafo del **por qué existimos** deja de contarse en clave de mercado —*montar un negocio que requiere que usted esté encima no es difícil; lo difícil es multiplicarlo*— y pasa a ser una **creencia sobre la vida de las personas**, en la forma de Nu (David Vélez): se nombra el ciclo, se absuelve, y se nombra la deuda que existimos para saldar. Es la misma frase que ese mismo día entró en la Home v16 y en la apertura del canal, de modo que los tres sitios dicen por primera vez lo mismo.

**Lo que entró:** *«Creemos que nadie debería entregar su vida entera al ciclo de trabajar, pagar cuentas y repetir. Creemos en empoderar a las personas para que recuperen el control de su tiempo y de su dinero. No es culpa de nadie: ni el empleo ni el emprendimiento le garantizan hoy a una persona que su trabajo termine asegurándole el futuro. Nosotros existimos para saldar esa deuda: le entregamos ensamblados los tres elementos con los que el suyo se multiplica, y no depende de que usted esté encima.»*

**La regla que lo prohibía se retiró A MEDIAS, y la mitad que queda importa.** La cabecera decía *«el porqué se cuenta en clave de lo que cambió en el mundo, no de lo que anda mal en su vida»*. Tenía dos cosas adentro: **no diagnosticarle la vida a quien pregunta** —que se conserva, y por eso la creencia va en **tercera persona y universal** (*nadie*, *las personas*)— y **no hablar de la vida en absoluto**, que es lo que dejaba el porqué correcto y dicho desde afuera. Doctrina del Director: los descubrimientos ajustan las normas, no al revés.

**Dos cosas que NO entraron, y por qué:**
- ⛔ **El juicio de cantidad.** El borrador decía *«y recibir tan poco a cambio»*. Es una afirmación sobre **cuánto** se recibe, y el remate de `STORY_03` existe justo para cerrar esa salida: quien gana bien se exime con un *«ese no es mi caso»* y se acabó la conversación. El ciclo no se discute; la cantidad sí.
- ⛔ **El «absoluto» de Nu** (*«el control absoluto sobre su dinero y su tiempo»*): en un banco es la cuenta del propio cliente; aquí sería una promesa.

⚠️ **La anáfora es deliberada.** Dos frases que abren igual (*Creemos que… Creemos en…*) son recurso de manifiesto y ganan fuerza. Lo que sí era defecto —y se corrigió antes de desplegar— era unirlas con una coma en una sola frase: ahí se leían como una lista.

**La comparación de Ray Kroc sale de este fragmento y no se pierde:** vive en `WHY_02` y en la sección «Por qué ahora sí» de la Home.

**Verificado antes y después:** las tres baterías en verde (salud, negocio, clasificador 58/58); los tres tenants con 176 fragmentos y contenido idéntico; y la recuperación intacta —solo cambió el cuerpo, y lo que se vectoriza es `title` + `[Índice]`—: `WHY_01` sigue en el top 3 de sus tres paráfrasis (1º en *«de qué se trata esto»*).

### v6.30 — NET_01 y NET_02 dejan de anunciar su franqueza (9 sep 2026)

Mismo criterio que sacó «se lo digo sin rodeos» de WHY_01 en la v6.29: quien se declara franco posiciona al otro como el que espera rodeos. NET_01 abría con *«Usted ya conoce el mercadeo en red, así que le hablo sin rodeos»* → *«…así que voy a lo que cambió»*, que abre con lo que la persona tiene y termina con lo que el párrafo siguiente desarrolla. NET_02 decía *«Así que seré directo: si en su momento no despegó…»* → *«Y si en su momento no despegó…»*, enganchado al párrafo anterior. Ninguno lleva candado; el resto de los dos cuerpos queda igual.


### v6.29 — WHY_01 🔒 reescrito con el Director (9 sep 2026)

Auditoría a pedido del Director sobre la respuesta a «¿qué es CreaTuActivo?». Lo que salió: el marco del consumo diario (*«productos que las personas consumen todos los días»*, retirado de WHY_02 el 8 ago y sobreviviente aquí), el listado de la faena vieja (*explicarle a cada persona, responder a toda hora, estar pendiente de cada uno*), «negocio de distribución de café y suplementos» como sustantivo (el sistema se nombra por su categoría), y «se lo digo sin rodeos», que anuncia la propia franqueza. Lo que entró: la tesis del hero en el primer párrafo (dueño de su sistema de distribución de productos premium de bienestar con Ganoderma, desde el celular, cobra cada vez que mueve producto), el porqué a la manera de Ray Kroc —montar un negocio que requiere estar encima no es lo difícil, multiplicarlo sí, y ahí se quedaba casi todo el mundo— y los tres elementos ensamblados en un solo párrafo (fabricante · quien atiende · metodología de dos pasos, que no se nombran: es el hueco que entrega EAM_01). La tesis se dice una sola vez; en el «por qué existimos» el sujeto es el problema, y el sistema vuelve como «el suyo». ⚠️ El remate de ese párrafo iba a decir *«funciona sin que usted tenga que estar encima»* y la batería de negocio lo bloqueó (patrón de esfuerzo mínimo: *funciona … sin que usted*); en WhatsApp habría salido la correctiva en vez del candado. Quedó *«no depende de que usted esté encima»*, la forma aprobada de *no depende de su presencia*. Las tres baterías se corren ANTES de clonar, no después. Pregunta de seguimiento: «¿Le cuento cómo funciona el negocio?» → WHY_02 a 0.674, medido; la anterior («¿Le cuento cómo se gana?») caía en compensación. La cabecera dejó de decir que la categoría se bautiza después (criterio retirado el 25 ago) y recoge las reglas del estatus y de la faena en una frase. Desde el 9 sep el candado solitario lo emite el backend, así que este texto sale literal siempre.


### v6.28 — Auditoría de la prueba del Director: FREQ_04, WHY_05 y las cuatro cajas (3 sep 2026)

`FREQ_04` 🔒 abría con *«Le respondo con total transparencia»* —anunciar la honestidad propia posiciona al otro como el que desconfía— y prometía *«cada semana se suman clientes nuevos»*: ahora abre con el hecho (no hay fecha fija de retorno; el tiempo lo pone el volumen) y la base *se va consolidando*. `WHY_05` gana `<verbatim_lock>`: en la prueba el modelo lo parafraseó y le agregó el remate del villano **sin el *más de veinte*** que es lo deliberado, más un *antídoto*; el fragmento mismo decía *sin adornos* (prima de la franqueza anunciada) y *consumo que se repite semana a semana* (el consumo es mensual). **Cuatro cajas, no tres o cuatro** (Director): *«alguien puede asumir que con una caja al mes es suficiente; el contexto es cuatro cajas al mes o el equivalente a 50 PV»* — corregido en CLIENTE_VIP_01, FREQ_09 y FREQ_22, y en CLAUDE.md, donde vivía la constante que lo propagó.

### v6.27 — «Entrar» sale de EAM_01 (3 sep 2026)

*Quien entra con usted* → *quien inicia con usted*, en el candado y en `respuestas-maestras.ts` (contrato de prefijo verificado). Regla del Director: «entrar» está vetado cuando nombra comprar el paquete o iniciar el proyecto, porque es el verbo de la pirámide. ⏳ La misma frase vive en cuatro páginas web (`page.tsx`, `fundadores`, `prueba`, `planes`), fuera de este barrido.

### v6.26 — WHY_02 cierra hacia la estrategia; cuatro giros de la auditoría con Gemini (3 sep 2026)

Auditoría de la narrativa del canal, respuesta por respuesta, con el Director y con borradores del agente Gemini como contraste. En `WHY_02` 🔒 entraron cuatro giros de ese borrador: el párrafo de la recompra abre anunciando su tesis —*la clave de la estabilidad*, que es la aspiración real del lector—; *la marca genérica* y *vuelve a pedir* en vez de *el genérico* y *pide más*; el despacho termina *directo a la casa del cliente*, imagen concreta que mete al consumidor en la frase; y *desde el celular* pasa del párrafo de Gano a la línea de las dos acciones, que son lo que hace el socio. Las credenciales de Gano (30 años, más de 60 países) van ahora antes de lo que pone, para que la línea termine en la imagen y no en la cifra.

**Lo que se revisó del borrador y NO entró, con el motivo:** *la matemática es directa* (vetada en ese párrafo desde el 6 ago: el dato apaga la emoción donde se enciende la confianza) · *mes a mes* pegado al ingreso (la cadencia del pago es semanal) · *para que esto no se convierta en un segundo empleo que le consuma la vida* y *usted no compra cajas para revender ni hace entregas* (fantasmas invocados para negarlos, y lista de ausencias) · *la guío* (la palabra retirada por *madura*) · *tal como lo estoy haciendo hoy con usted* (la apertura lo acaba de decir) · *solo dos acciones* (minimiza su parte; la fricción se dice con verbos, no con adjetivos que la achiquen).

**El cierre cambia de destino.** Cerraba con *¿Quiere ver cómo se gana?* y el turno siguiente repetía el porcentaje que WHY_02 ya había dicho: relleno, en palabras del Director. Ahora cierra con *¿Le muestro la estrategia de los 12 Niveles, con la que se construye ese canal paso a paso?* — nombrando el plan, porque el webhook reconoce el «sí» por ese nombre y dicta `NIVELES_01` (medido con Voyage: 0.742 en el puesto 1 con el nombre, 0.564 sin él). El apalancamiento que antes vivía en el turno intermedio se plegó dentro de `NIVELES_01` (ver arsenal_12_niveles v6.17). Sincronizado con `respuestas-maestras.ts` por contrato de prefijo.

### v6.25 — DIASPORA_01: los 16 se dicen con el continente (31 ago 2026)

En la prueba del canal, a *«yo vivo en Inglaterra pero soy colombiano»* el modelo respondió *«maneja su canal en los 16 países donde opera Gano Excel»*. Es una paráfrasis fiel del candado —que decía *«los 16 donde Gano Excel tiene operación»*— pero al soltar el continente la cifra quedó atribuida a Gano Excel a secas, y minutos antes la misma conversación había dicho *más de 60 países*: contradicción servida a un prospecto atento.

El hecho, confirmado por el Director: Gano Excel tiene presencia en **más de 60 países del mundo**; el canal del socio opera en **los 16 países de América** donde la compañía tiene operación en el continente. El candado ancla ahora *«uno de los 16 **países de América** donde Gano Excel tiene operación»* en su primera mención, para que ninguna paráfrasis pueda soltar el continente. Contexto estratégico que motiva el cuidado: la diáspora latina en el mundo —más de 400 millones de personas— es audiencia que el Director quiere trabajar, y este fragmento es su puerta de entrada.

### v6.24 — WHY_02: el canal es el sustantivo, el producto es el respaldo (31 ago 2026)

El Director auditó la respuesta a *«¿cómo funciona?»* en la prueba del canal de WhatsApp y marcó dos cosas.

**La primera frase definía el canal por la mercancía** —*canal de distribución de café y suplementos premium*— y eso lo degradaba: *«es como si Steve Jobs dijera que estamos en el negocio de los celulares»*. El café no se retira —el ancla física frente a la nube sigue siendo doctrina—, se **subordina**: *usted monta su propio canal de distribución, apoyado en una línea premium de café y suplementos con Ganoderma*. El canal es el sustantivo; el producto, el respaldo. El Ganoderma dicho ahí le da causa al *premium* antes de que el lector la pida, y por eso el párrafo de la recompra ya no lo repite: arranca en *quien los prueba nota la diferencia*.

**La cola de la línea de Queswa** —*sin que usted repita lo mismo a cada interesado*— era peso, no valor: una lista de ausencias en miniatura que le hacía construir al lector la imagen de él repitiendo el discurso, para después tacharla. Se corta.

**Y en la línea de Gano Excel, *la investigación* pasa a *el inventario*:** es un sustantivo que se ve, y dice en presencia lo que la propuesta del Director quería decir con *sin comprar inventario ni hacer entregas* — la forma de ausencias, que la v6.22 ya había sacado de este mismo fragmento.

**Lo que la propuesta traía y NO entró**, con el motivo: la lista de ausencias (regla de presencias), la caída de *30 años* (evidencia verificable sobre adjetivo), *dos cosas* en lugar de *dos acciones*, y *le construye un ingreso recurrente* en lugar del canónico *le sostiene el ingreso*. Sincronizado con `respuestas-maestras.ts`; contrato de prefijo verificado. Este candado también lo sirve el chip 1 de la web por Camino A, así que el cambio no es solo del canal.

### v6.23 — FREQ_24 deja de responder un trámite (30 ago 2026)

Auditoría del fragmento entero —pregunta, cabecera y cuerpo— pedida por el Director.

**La cabecera decía lo contrario de lo que pasa.** Afirmaba *«quien pregunta esto ya está adentro»*; en WhatsApp es al revés, porque Queswa es el **primer canal del prospecto**, y la pregunta aparece justo cuando entiende que el ingreso recurrente sale de una base de consumidores. No pide un instructivo: está midiendo si conseguir un cliente es fácil. El eje del cuerpo pasa del trámite a **quién lo hace** — *usted no diligencia nada*.

**Salen la línea nacional de Gano (018000) y las oficinas abiertas al público.** A un socio le sirven; a un prospecto lo invitan a rodearnos —le pasó a Milena el 27 ago— y además contradicen lo que decimos de las sedes desde el 29, que atienden a quien ya tiene código. En la prueba del 29 las dos cosas salieron **dos turnos después** de haberle dicho a la persona justo lo contrario.

**Un solo fragmento para dos intenciones, y medido.** *Inscribo a otro* e *inscribo a mí mismo* conviven aquí, y la línea *«da igual si es el suyo o el de alguien que usted trae»* sirve a las dos — de paso responde la ansiedad de *«no soy bueno con la tecnología»* sin nombrarla. ⚠️ La propuesta inicial era mover esos disparadores a `ACTIVACION_01`; **la medición la tumbó**: `ACTIVACION_01` no aparece en el top 6 de ninguna de las tres consultas, y *«qué opciones tengo para registrarme»* habría caído en `FREQ_30`, que tiene candado y habla de otra cosa. Ningún disparador se movió; solo salió del título *«¿dónde se diligencia el formulario?»*, que hoy no gana `FREQ_24` de todos modos. Después del cambio conserva las tres consultas con el mismo margen (0,580 · 0,658 · 0,578).

**La diáspora no entra aquí:** quien vive fuera no puede recibir producto en su país, así que su entrada es la empresarial y no el código de cliente (Director).

### v6.22 — Sesión de reescritura sobre la prueba del canal (29 ago 2026)

Trabajada respuesta por respuesta con el Director, contrastando cada una con la propuesta del agente Gemini. El criterio que se repitió: **se toma su arquitectura, nunca su contenido** — sus textos cruzan la línea INVIMA o inventan nomenclatura del plan (*margen*, *nivel*, *frentes*, *comisión por expansión*) justo donde suenan mejor.

- **`WHY_02`** 🔒: apertura concreta (*café y suplementos premium* en vez de la categoría abstracta), *«por cada producto que se compra a través de su canal»* en lugar de *«por cada movimiento»* —que sonaba logístico—, y la lista de ausencias (*sin comprar inventario ni entregar pedidos*) convertida en presencias: *ellos fabrican, almacenan y despachan cada pedido*. Sincronizado con `respuestas-maestras.ts`, contrato de prefijo verificado.
- **`DIASPORA_01`** 🔒 gana candado sobre las tres reglas —registro, dirección de envío y cuenta bancaria en el **país natal**—. Medido: `FREQ_29` le ganaba por **0,017** a la pregunta real de la prueba (*«canal de distribución en América»* es su tema), y el modelo se quedó con la lista de países y perdió la logística; al turno siguiente improvisó *«una cuenta bancaria local»*. Con paráfrasis normales `DIASPORA_01` gana sin problema (0,472 vs 0,412), así que **no se tocó su índice**: el arreglo es el candado, que la sirve sola cuando encabeza. Su cierre pasa a ofrecer la documentación (`DIASPORA_03`), que sirve también cuando la persona ya dijo su país.
- **`FREQ_29`**: *«se registra una sola vez, en su país»* → *«en su país **natal**»*. Para quien vive fuera, *su país* era ambiguo y habilitaba justo el error de la cuenta local.

### v6.21 — WHY_05 deja de suponer la ocupación (29 ago 2026)

Prueba del Director, 29 ago 15:58: *«¿por qué uno debería hacer este negocio?»* recibió *«un despido que nadie avisó, un mal trimestre de ventas, una semana en que no salió trabajo»* — tres oficios adivinados para una persona de la que no sabemos nada. Redacción del Director: *«Hoy, la estabilidad económica de la mayoría depende de variables que no controla, donde basta un recorte de personal, un mal trimestre en su sector o una semana de poco trabajo para que todo tambalee. Y para rematar, cuando el ingreso sí llega, usualmente ya tiene dueño: el banco, las cuotas, los recibos. Un canal de distribución es un plan para protegerse de eso…»*. El villano pasa de la segunda persona con oficio a *la mayoría* con variables: cabe el empleado, el independiente y el empresario, y nadie se exime. El segundo párrafo (Gano fabrica, Queswa conversa, usted decide) y la pregunta de cierre no cambian.

### v6.20 — Las sedes son información de socio, y el envío tiene dueño (27 ago 2026)

Sale de la conversación de Milena (27 ago): quiso una caja, preguntó por la oficina de Bogotá y el modelo le inventó una dirección (*Carrera 13 # 32-23, Chapinero*) — el directorio con candado no se recuperó, y la persona pudo haber viajado.

**Decisión del Director:** las direcciones de las sedes son información **de socio**. Las sedes atienden a quien ya tiene código; a un prospecto que llega con una dirección lo atiende y lo afilia cualquiera, y el equipo pierde a la persona que refirió. Al prospecto se le dan las **ciudades** —siguen siendo la prueba de legalidad— y la puerta real: su código lo abre quien le compartió el enlace, y con él coordina si recoge en la sede o se lo envían.

- **`FREQ_13`** 🔒: *«con horario de atención. Usted puede entrar a cualquiera»* → *«abiertas al público con horario de atención»*. La prueba (Ley 1700, nueve sedes, ACOVEDI) queda entera; se suelta solo la invitación a ir, que prometía lo que la sede no le da a quien no tiene código.
- **`FREQ_07`**: se retira *«Si quiere, va y los recoge en persona»*. Mismo criterio.
- **`FREQ_36`** (nueva): cómo llega el pedido. La entrega la coordina quien le compartió el enlace —la mitad del mercado orgánico vive en la misma ciudad del socio y se resuelve en persona—; el resto lo despacha Gano Excel por Servientrega desde su sede más cercana, normalmente de un día para otro. El flete no se cotiza. Antes no había fragmento dueño: a Milena la mandaron a llamar a la línea nacional.
- **`FREQ_34`** (directorio) no cambia de texto, pero **el motor lo retira del contexto salvo en modo socio** (`route.ts`, junto al candado solitario). En WhatsApp, además, la pregunta por la sede la dicta el webhook (`wa-pedido.ts`) antes de llegar al motor.

**Lo que se revisó y no se tocó:** `FREQ_33` («¿cómo compran mis clientes?») conserva *«en cualquiera de las nueve oficinas del país»* — está escrito para el dueño del canal hablando de SUS clientes, y es correcto.

### v6.19 — La columna: hacer sencillo lo que era difícil, sin describir la faena (26 ago 2026)

**Corrección del Director sobre `NET_02`, y es doctrina de proyecto, no un ajuste de párrafo.**

La respuesta decía: *«Era que desarrollarlo pedía un desgaste que pocos sostienen — buscar, presentar, explicar y dar seguimiento, persona por persona.»*

> *"Si nos planteamos como la herramienta que hace por la persona las cosas que antes debía hacer él —enviar las cartas, ir a alquilar las películas, tomar el taxi— es aburrido, a nadie le interesa."*

**La categoría a la que pertenecemos es la de las apps que la gente ya entiende: del taxi a Uber · de las cartas físicas a WhatsApp · de la videotienda a Netflix.** Y ninguna de las tres se presenta como *«hacemos por usted lo que antes le tocaba»*: **Uber no dice «pedimos el taxi por usted», dice que el carro llega con tocar.**

Enumerar la faena vieja tiene dos costos: es **aburrido** —a nadie le interesa el trámite— y **la vuelve vívida y pesada** justo antes de invitar a la persona. De paso nos coloca de sirvientes en vez de herramienta.

**La forma correcta:** la dificultad se nombra en **una frase y sin inventario**, y se remata hacia adelante.

> *«Era que en ese entonces esto era complicado de desarrollar. **Hoy no lo es.**»*

Y la prueba de que hoy no lo es va como **hecho verificable** —*todo se maneja desde una aplicación, y buena parte desde WhatsApp*—, nunca como adjetivo ni como analogía.

**Lo que se revisó y NO se tocó:** `OBJ_01` dice *«distribuir producto a pulso es una jornada entera»*. **No es el mismo defecto**: nombra la dificultad en una frase comprimida —que es exactamente lo que la regla pide— y ahí hace el trabajo de concederle la razón al lector bajo su premisa. El defecto es el **inventario** de la faena, no mencionarla. En `arsenal_avanzado` queda la analogía del director de orquesta (*«uno por uno»*), que es otro uso y se revisa en la auditoría de ese arsenal.

Doctrina registrada en CLAUDE.md (§ léxico y voz) y en la memoria `feedback_hacer_sencillo_no_la_faena`.

---

### v6.18 — NET_02 responde por fin lo que su título promete (26 ago 2026)

**Cierra el hueco que la auditoría dejó abierto a propósito.** El título y el índice de `NET_02` ofrecían *"quiero reactivar mi código"* y *"¿tengo que empezar de cero?"*, y el cuerpo contestaba que **su experiencia suma** — que es otra cosa. Quien pregunta eso no está midiendo su aprendizaje: está midiendo si perdió lo que construyó. Ningún fragmento del corpus tenía el dato, así que se pidió en vez de inventarlo.

**Dato del Director:** el código **se reactiva —es el mismo—**, y **lo que tenía debajo sigue en su posición**. Va en el segundo párrafo, temprano, porque es el peso de la pregunta.

⛔ **La regla de los seis meses NO se nombra, y el motivo hay que entenderlo antes de "completar" la respuesta.** Es cierta: pasados seis meses sin compra, la persona queda libre para trasladarse de equipo. Y **decirla nos juega en contra**, porque buena parte de quienes van a recibir este mensaje son **gente nuestra que lleva más de seis meses inactiva** — enunciarla es informarles que pueden irse. La válvula es *"los detalles de su caso se los confirma el equipo"*: cubre a quien viene de otro equipo, donde la respuesta sí cambia, sin abrirle la puerta a nadie.

⚠️ **Lo que se matiza es la TECNOLOGÍA.** Es lo único que él no tenía la vez pasada; el respaldo de Gano Excel ya lo conoce y repetírselo no le mueve nada. Por eso el párrafo del cambio ahora dice *"lo nuevo es la tecnología"* en vez de reintroducir la empresa.

**Salió el remate viejo** (*"su experiencia no se pierde… entra con ventaja sobre alguien que parte de cero"*): era la versión vaga de lo que ahora dice el segundo párrafo con un hecho.

Recuperación: *"quiero reactivar mi código"* 0.585 · *"tengo que empezar de cero"* 0.544 · *"ya tuve código de Gano Excel"* 0.541, primera las tres. Benchmark 37/40 puesto 1 · 40/40 top 3.

---

### v6.17 — INVERSION_MARKETING_01 gana pregunta de cierre, y dos supuestos que no se sostenían (26 ago 2026)

**El único fragmento sin pregunta de cierre ya la tiene.** Su invitación vivía **dentro** del candado como afirmación —*"cuando quiera, dígamelo y lo conecto"*—, así que no proponía un paso: dejaba al lector a cargo de pedirlo. Hoy cierra con *"¿Quiere que el equipo lo contacte para ver su caso?"*, fuera del candado, como manda el contrato de prefijo.

⚠️ **La redacción de ese cierre NO es libre.** `_botOfrecioConectar` en route.ts detecta la oferta de conexión y, con una aceptación, dispara la **Marcha 3** del cierre. La frase vieja la disparaba por *"lo conecto"*; al retirarla del candado, la nueva tenía que seguir matcheando el regex o se rompía la cadena en silencio. Verificado: dispara. Contrato de prefijo verificado también (candado 261, master 314).

---

**Dos supuestos del Director que la revisión no confirmó.** Los dejo escritos porque son exactamente el tipo de cosa que se da por cierta y nadie vuelve a mirar.

**1. No existe ninguna condición que evite repetir la pregunta de cierre.** Se buscó en `route.ts`, en el webhook y en `src/lib/`: no hay nada que recuerde qué pregunta ya se hizo. La pregunta viaja **dentro del fragmento servido**, y nada lleva registro entre turnos. Hoy cinco fragmentos cierran con *"¿Le muestro qué hace usted en el día a día?"* y cuatro pares más comparten la suya.

⚠️ El daño está **acotado**: se sirve un fragmento por turno —y los que llevan candado se sirven solos—, así que la repetición solo se oye si la persona recorre justo esa secuencia. Pero cuando pasa, suena a formulario. Construirlo es una pieza nueva: guardar las últimas preguntas del bot y pedirle al modelo que varíe.

**2. `CLIENTE_VIP_01` 🔒 no convierte moneda, y el pin de productos tampoco.** Sus precios están escritos en COP **dentro del candado** ($147.900 · $110.900 · $37.000), sin marcador ni pin.

⚠️ **Y `getPinProducto` tiene las dos ramas del ternario idénticas** — ambas devuelven COP:

```js
const precio = visitorCountry === 'CO' || !visitorCountry
  ? `$${prod.precioCOP...} COP`
  : `$${prod.precioCOP...} COP`;   // ← la misma
```

Alguien escribió la bifurcación por país y las dos ramas quedaron iguales. **Todo prospecto recibe COP para cualquier producto**, y el código *parece* estar resolviéndolo. Es peor que no tenerlo: un lector del código concluye que está cubierto.

⚠️ **No se arregla convirtiendo.** `wa-productos.ts` solo tiene `precioCOP`, y la lección del Kit vale aquí: $443.600 COP a la tasa corporativa daría ~$98,6 USD y el precio real allá es otro — **son listas independientes**. Convertir inventaría cifras. Lo honesto es conseguir la lista de precios de producto en USD, o decir lo que ya dice el pin de paquetes para el resto del mundo: que el precio en su país lo confirma la oficina local.

---

### v6.16 — Auditoría general: el título tiene un óptimo, y la cabecera deja de repetir lo retirado (26 ago 2026)

Barrido estructural de las 59 respuestas y de la cabecera del archivo, pedido por el Director.

**`OBJ_01` era un atractor, y la causa era el título.** Con solo *«No tengo tiempo»* el vector quedaba tan corto y tan denso que ganaba consultas ajenas: *«ya gano bien en mi trabajo»* (de WHY_03), *«qué tengo que hacer yo»* (de EAM_01) y *«yo qué soy en esto»*. **Se probaron cuatro redacciones del índice y ninguna lo movió** — quitarle *trabajo* incluso le subía el puntaje. Acotado a *«No tengo tiempo para otro proyecto»*: de 5/8 a 6/8.

⚠️ **De ahí sale la regla corregida: el título tiene un ÓPTIMO, no una dirección.** Alargarlo más —*«/ ¿cuánto tiempo hay que dedicarle?»*— lo desploma a 3/8 porque pierde sus propias consultas contra STORY_03 y FREQ_16. **La palanca es la especificidad, no la longitud.**

**El benchmark de producción estaba tapado.** Uno de sus 40 casos apuntaba a `WHY_ROL_01`, borrado esa mañana, así que el marcador no podía pasar de 39/40 y una regresión real habría quedado escondida detrás de ese fallo permanente. Repuntado a `PERFIL_01`, que es donde cae la consulta hoy: **37/40 en puesto 1 · 40/40 en top 3 · margen medio 0.063** (venía de 0.049).

**La cabecera del archivo acumulaba veinticinco entradas de versión** que citaban entrecomillada cada frase retirada —*la gente*, *registrado*, *profesionales de la salud*, *normalmente Colombia*, *ahí termina el favor*—. Quedan la actual y las dos previas; el resto ya vivía aquí.

⚠️ **Y el motivo de esa regla cambió.** CLAUDE.md decía que la cabecera *«vive dentro del documento padre que se indexa en Supabase»*. **Ya no es cierto:** el padre no tiene `embedding_512` y `route.ts` filtra el contexto a `is_fragment === true`, así que **nunca llega al modelo**. El daño real es otro y es peor de vigilar: esa cabecera es **el primer texto que lee el próximo agente**, y de ahí saca vocabulario que cree vigente — pasó ese mismo día con *decidir · conectar · ver crecer*.

**Lo que el barrido encontró y NO se tocó, con su motivo:**
- **41 de 59 títulos superan los 90 caracteres**, pero *largo* solo duele donde el fragmento pierde: el benchmark dice que **solo tres** pierden consultas, y dos de esos tres son problemas de atractor ajeno, no de longitud propia. **Se mide antes de cortar.**
- **Cuatro índices llevan doctrina al final** —`WHY_01`, `WHY_02`, `EMPRESA_DIGITAL_01`, `WHY_05`, todos con un *«Para quien…»*—, el mismo defecto que se corrigió en EAM_01. Los cuatro ganan hoy sus consultas, así que se anotan y se tocarán midiendo, uno por uno.
- **`CLIENTE_VIP_01` 🔒 trae precios en COP dentro del candado** ($147.900 · $110.900 · $37.000). Un prospecto de Estados Unidos recibe pesos, igual que pasaba con el Kit. Necesita marcador y pin, como `[PRECIO_KIT]`.
- **Cinco fragmentos cierran con la misma pregunta** (*«¿Le muestro qué hace usted en el día a día?»*) y otros cuatro pares comparten la suya. Es legítimo —son puertas distintas al mismo destino— pero quien recorra varios oye un formulario.
- **`INVERSION_MARKETING_01` 🔒 no tiene pregunta de cierre.** Verificar si es deliberado.
- **17 de 59 llevan candado.** Con la regla del candado solitario, muchas conversaciones reciben un solo fragmento de contexto. No es un error, pero conviene tenerlo presente.
- **El documento padre falta en el tenant `dashboard`** (está en `creatuactivo_marketing` y `whatsapp`). Hoy es inocuo —solo lo usa el fragmentador— pero es una asimetría que nadie declaró.

---

### v6.15 — El villano del networker es la CREENCIA de que es difícil (26 ago 2026)

Corrección de enfoque del Director sobre el bloque NET. La versión anterior decía que el cuello de botella era *el cómo: convencer y dar seguimiento a pulso* — eso describe **el trabajo**, y se queda corta.

Lo que frena al mercado es que el modelo **se ganó fama de negocio difícil de desarrollar**, y de esa creencia salen las otras tres: que es a muy largo plazo, que hay que dejar la actividad actual, y la **prueba social baja** que resulta de todo eso.

En palabras del Director, la raíz: *"al mercado no lo educaron para crear sistemas, solo para ser parte de uno — nos enseñaron a remar, no a construir el barco; a trabajar por la leche, no a tener la vaca."* Eso es el diagnóstico, no el texto: al prospecto se le entrega traducido.

**Tres cambios de fondo:**

1. **La prueba de que hoy es sencillo es un HECHO, no un adjetivo ni una analogía:** *"el proceso se maneja desde una aplicación, y buena parte desde WhatsApp"*. No se discute — la persona lo está comprobando mientras lo lee. **Por eso salió Waze**, que era el eje declarado de NET_01: una analogía es un puente, y aquí ya no hace falta puente porque el hecho está a la mano. Salió también *"lo mejor de los dos mundos"*: lo que él conserva ya lo dice *"el modelo siempre ha funcionado"*.
2. **La estructura es UNA causa y sus consecuencias**, no tres viñetas paralelas. Al volverse sencillo el proceso, se vuelve sencillo lo demás.
3. **Cierra con las mismas dos acciones de EAM_01** — una sola directriz en todo el corpus.

⛔ **La prueba social baja NO se nombra en el cuerpo.** Es diagnóstico correcto y es exactamente lo que no se le dice a alguien que viene de ahí: nombrarlo es decirle que a poca gente le funcionó, justo antes de proponerle entrar.

**Lo que se revisó y NO se tocó, con su motivo:**
- **`NIVELES_05` le gana a `NET_01` la consulta *"ya estuve en un multinivel y no me funcionó"*** (0.534 contra 0.510) por la cercanía entre *"no me funcionó"* y su *"no logro invitar a mis dos"*. **NET_01 queda en el puesto 2**, así que el motor sí la entrega. Se probaron dos podas del índice de NIVELES_05 y **las dos empeoran**: de 5/6 a 2/6 y 3/6, porque pierde sus propias consultas. Podar tiene el mismo riesgo que alargar, y aquí el arnés lo confirmó.
- Se retiró el marcador `FIN DEL ARSENAL INICIAL v5.90`, que llevaba veinticinco versiones desactualizado.

⏳ **HUECO ABIERTO en `NET_02`, documentado a propósito y sin inventar.** Su título y su índice prometen *"quiero reactivar mi código"* y *"¿tengo que empezar de cero?"*, y **el cuerpo no responde ninguna de las dos** — habla de que su experiencia suma, que es otra cosa. Ningún fragmento del corpus dice qué pasa con un código inactivo ni con la organización que la persona tenía. Es dato de Gano Excel: hay que pedírselo al Director antes de escribir una palabra.

---

### v6.14 — El café baja a presentación, y la Diáspora deja de prescribir un país (26 ago 2026)

**`WHY_PROD_01` 🔒 renombra la categoría en vez de anclarse al café.** Abría con *"el ancla es el café, pero en una categoría propia"*: admitía y elevaba —correcto— pero dejaba el café de titular, y ahí la comparación con el estante del supermercado ya está servida antes de la segunda línea.

El matiz que lo resuelve es del Director, y es la analogía de Apple: **no niegan que sea un teléfono, rechazan el sustantivo genérico** —*"no vendemos celulares, vendemos iPhone"*—. Es un renombramiento, no un desmentido, y por eso no tensiona. Hoy: *"El café es una de las presentaciones; lo que se distribuye es **Ganoderma**, con extracto propio."*

⚠️ **La analogía no va en el texto** — es el puente que trajo la decisión, y nombrar a Apple invita a que nos midan con esa vara. ⚠️ **Negarlo de plano sigue prohibido**: quien pregunta *"¿es vender café?"* lo desmiente solo con mirar el catálogo. ⚠️ Dato que respalda el orden: en 1.538 mensajes reales **29 personas nombran «Ganoderma»** y ninguna pregunta literalmente si es un negocio de vender café. La palabra que ellos traen no es *café*. Recuperación intacta (0.600 · 0.557).

---

**El bloque Diáspora tenía tres defectos, y el tráfico real no era el criterio.** Un solo mensaje de 1.538 toca el tema, pero aquí eso **no** se lee como señal de borrar: a diferencia de `WHY_ROL_01`, ninguna otra respuesta cubre esto, y el tráfico de hoy es colombiano por construcción.

1. **`DIASPORA_02` preguntaba el país que la persona acababa de decir.** Cerraba con la misma frase de `DIASPORA_01` —*"¿me cuenta cuál es su país natal?"*— y este fragmento dispara **porque** ella dijo Venezuela. Es el fallo que más rápido destruye la confianza en un chat. Hoy encadena a `DIASPORA_03`.
2. **Una referencia cruzada a un fragmento que nadie vio:** *"el registro es directo (como en el caso anterior)"*. Los fragmentos se sirven de a uno. La línea condicional se conserva —un mexicano que vive en Venezuela necesita saber que se registra por México— pero sin el paréntesis vacío.
3. **Prescribía Colombia.** Decía *"normalmente Colombia"* con el trámite colombiano escrito (RUT ante la DIAN). El Director corrige: el país más sencillo para vincularse es **Estados Unidos**, donde no piden documentación y basta una llamada con patrocinador. Nombrar uno solo es a la vez inexacto y una invitación a buscar el atajo — **el país lo resuelve el equipo caso por caso**, y eso ya no se escribe en el cuerpo.

**`DIASPORA_03` gana el trámite real, en el nivel que se puede sostener:** documento, dirección de envío y formulario; y una cuenta del país de registro para cobrar. **La variación se nombra sin detallarla** —*"algunos países piden un soporte adicional y otros son todavía más sencillos"*— y se remite al equipo, que además es cierto y es el argumento más fuerte: el trámite lo hacemos nosotros. El detalle por país vive en el `[Concepto Nuclear]`, que el modelo no lee.

⚠️ **Y un índice genérico que costaba una consulta:** `DIASPORA_02` decía *"puedo participar igual desde allá"* y con eso le robaba a `DIASPORA_01` la consulta *"vivo en España, ¿puedo hacer esto?"* por 0.013. Para un colombiano el resultado coincidía por casualidad; para un mexicano en España era **falso**. Anclado a *"donde no operan"*: 8/8 en el arnés, y en producción cada una recupera lo suyo.

---

### v6.13 — Una sola directriz de acciones, y `WHY_ROL_01` se elimina (26 ago 2026)

**El Director detectó tres vocabularios para la misma cosa** y pidió auditarlo: *"no queremos confundir a los usuarios; es mejor que tengan una directriz clara sobre cuáles son las acciones que deben hacer."*

**Se midió contra tráfico real** — 1.538 mensajes de usuarios en `nexus_conversations`:

| Preguntan por… | Mensajes |
|---|---|
| el rol (*mi rol · qué soy · qué posición · qué papel*) | **0** |
| la acción (*qué tengo que hacer · qué hago · qué me toca*) | **46** |

`WHY_ROL_01` respondía una pregunta que **nadie ha hecho nunca**, y para responderla repetía el candado de `EAM_01`. Se elimina; el arsenal queda en **59 respuestas**.

⚠️ **Y al mirar esos 46, no son una sola intención.** Un puñado es la pregunta del chip (*"¿cómo lo haría yo? ¿qué hago en el día a día?"*), pero **la mayoría es volición**: *"quiero iniciar, qué hago"*, *"me interesa, qué hago"*. **«Qué hago» casi nunca pregunta por tareas: pregunta dónde firmo**, y eso lo atiende el cierre, no el arsenal. Vale tenerlo presente antes de optimizar un índice hacia esa frase.

**El tercer vocabulario lo introduje yo el mismo día.** *"Decide, conecta y ve crecer"* existía en **un solo sitio** del corpus: la línea que escribí esa mañana en WHY_ROL_01. Antes vivía solo en CLAUDE.md, donde es doctrina para hablar del dueño **sin darle un cargo** — no una lista de acciones para entregarle al prospecto. El resto del corpus estaba sano y coincidía con el Director: `METH_01` dice explícito que son **dos acciones, Compartir · Recibir**, y que la Multiplicación es la consecuencia, no un tercer paso. No había ningún "tres pasos" desplegado.

CLAUDE.md quedó amarrado en sus dos ocurrencias para que el próximo agente no repita el error.

**Lo que se revisó y NO se tocó, con su motivo:**
- **La oferta *"¿Le muestro qué hace usted en el día a día?"* se queda en el índice de `EAM_01`**: la mandan **seis** fragmentos que cierran con ella, no solo el eliminado.
- **Hueco medido y aceptado:** las consultas de identidad ahora caen en `PERFIL_01` (*"¿esto es para alguien como yo?"*, razonable) y una —*"yo qué soy en esto"*— en `OBJ_01`, que sí es un desvío. Con **cero** demanda real medida, sumarle esas formulaciones al índice de EAM_01 costaría sus victorias medidas a cambio de nada. Se deja anotado en vez de perseguirlo.

---

**`WHY_PROD_01` 🔒 se auditó por lo mismo y se CONSERVA — el caso es el opuesto.**

| Señal | WHY_ROL_01 | WHY_PROD_01 |
|---|---|---|
| Preguntas reales | 0 de 1.538 | **29** preguntan qué se vende · 79 nombran el café · 94 nombran producto |
| Recuperación | competía con EAM_01 | gana limpio: *"esto es vender café"* 0.601 · *"qué productos venden"* 0.557 |
| Ángulo propio | ninguno | los productos **desde el negocio**, no desde la salud — que es lo que dan `PROD_OVERVIEW` y el catálogo |

No hay colisión de recuperación con `FREQ_16`: los índices están limpiamente separados y FREQ_16 gana saturación con 0.716.

⚠️ **Sí hay solape de CONTENIDO, y también es mío**: la v6.09 le puso a FREQ_16 la enumeración del catálogo —*"22 productos en cuatro líneas"*— que es materia de WHY_PROD_01. Ahí funciona como **evidencia** del argumento contra la saturación, así que se conserva; pero quien lea las dos seguidas verá el catálogo dos veces. Anotado por si conviene apoyarse más en el argumento y menos en la enumeración.

---

### v6.12 — Los bloques 7 y 8 dejan de repetirse, y EAM_01 recupera su pregunta (26 ago 2026)

Auditoría pedida por el Director sobre los bloques VOICE y EAM: *"gran parte de estas respuestas ya se han tocado en otros bloques"*. Era cierto, y debajo había algo peor.

**Lo grave: `EAM_01` 🔒 no defendía su propia pregunta.** Es la respuesta canónica a *"¿qué hago yo?"* —la segunda pregunta más frecuente del avatar— y ganaba **una de cuatro** formulaciones, esa por **0.002** sobre `METH_01` (arsenal_avanzado, sin candado, con el rol nombrado como cargo).

La causa vuelve a ser el título: **cinco preguntas, 145 caracteres**, contra los 65 de METH_01. El título se vectoriza, así que la señal quedaba repartida mientras su rival estaba concentrado. Es exactamente la misma enfermedad que mató a `INV_00` (v5.8 de arsenal_12_niveles), en un fragmento distinto y el mismo día. **Vale la pena barrer los títulos largos del corpus entero.**

Segunda causa, más sutil: el índice terminaba en **"Para quien mide si sería capaz"** — doctrina para quien edita, escrita dentro de lo único que se vectoriza. La doctrina va en el `[Concepto Nuclear]`, que no se indexa.

Con dos preguntas en el título e índice sin nota editorial: **5/11 → 9/11** en el arnés, y en producción de 0.591 a **0.647**, con el margen sobre METH_01 de 0.002 a **0.056**.

**La duplicación que vio el Director:**

- **`WHY_ROL_01` repetía a `EAM_01`.** Su cabecera decía *identidad, no tareas*, y sus párrafos segundo y tercero eran las dos acciones y el reparto del trabajo, casi palabra por palabra con el candado. Hoy responde solo lo que EAM_01 no responde —**qué ES suyo**— y las tareas las entrega su pregunta de cierre, que apunta a EAM_01.
- **`EAM_02` y `EAM_03` eran la misma respuesta.** Las dos decían: la puerta está abierta, nadie lo apura, lo que cambia es el apalancamiento. EAM_03 era EAM_02 comprimida, y competían: *"la urgencia es real"* traía EAM_03 primera y EAM_02 segunda. **EAM_02 absorbió a EAM_03**, con el orden del alivio bien puesto —primero se suelta la presión, después viene el dato—. El arsenal queda en **60 respuestas**.
- Y **EAM_02 perdía su propia pregunta**: *"por qué entrar ahora"* devolvía `FREQ_16`, la de la saturación. Hoy gana 0.562 contra 0.511.

**La cadena WHY_ROL_01 → EAM_01 quedó cableada por el índice.** Aplicando la regla de la v5.9 de arsenal_12_niveles, la oferta literal del cierre —*"¿Le muestro qué hace usted en el día a día?"*— va como frase propia en el índice de EAM_01: la aceptación recupera con **0.752**, la más alta medida en el arsenal.

**Lo que se revisó y NO se tocó, con su motivo:**
- **`WHY_PROD_01` 🔒 está sano** y hace un trabajo que ningún otro fragmento hace —los productos vistos desde el negocio, no desde la salud—. Gana su pregunta con 0.582. Se solapa con FREQ_16 en el catálogo, pero se comprobó que FREQ_16 no le disputa la consulta.
- **El cuerpo de EAM_01 no se tocó**: es doble fuente con `respuestas-maestras.ts` y el contrato de prefijo se verificó intacto tras el despliegue (candado 517, master 566).
- **Hueco medido y aceptado:** *"qué tengo que hacer yo"* la gana `OBJ_01`. En el arnés EAM_01 quedaba en el puesto 3; en producción, con todos los rivales, sale del top-3. Es el precio de haberle sumado al índice la frase de la oferta, que a cambio dio el 0.752 de la cadena. Se prefirió el camino diseñado —que es el de tráfico— sobre una formulación suelta que ya tiene otras cuatro que funcionan.
- **`METH_01` sigue disputándole la pregunta** desde arsenal_avanzado, sin candado. Queda para la auditoría de ese arsenal: o se retira o pierde los disparadores que le compiten al candado.

---

### v6.11 — OBJ_02 contesta el monto con la forma, y los dos índices dejan de pelearse (26 ago 2026)

**La respuesta.** *«Es mucho dinero»* es la misma pregunta sobre el tamaño que OBJ_01: la persona mira el paquete de arriba y asume una cifra única. La versión vieja explicaba en qué se convierte el dinero pero **nunca decía que no hay una sola cifra**, y cerraba con costo de no hacer nada —*«un socio mira cuánto le cuesta, mes a mes, no tenerlo»*—, que es la regla 2 del protocolo OBJ incumplida.

El ángulo lo eligió el Director sobre una propuesta de Gemini: **proteger la plata que necesita mes a mes**. Trata al prospecto como alguien que administra, no como alguien que no tiene — la misma devolución de estatus que OBJ_01 le hace al ocupado. Y el orden: primero se le quita el paquete de mayor volumen, después viene el reencuadre.

**El reencuadre canónico es INVENTARIO**, no *producto* a secas. El cerebro procesa gasto como dolor e inventario como activo, y aquí es literal: ESP-1/2/3 traen 7, 18 y 35 productos, y el candado de FREQ_03 ya dice que *lo que paga se convierte en producto*. El permiso queda como **afirmación** —*usted decide con cuánto abre*— y no dentro de la pregunta, que rompería la regla de una salida.

**Lo que se rechazó de la propuesta y por qué:** las tres variantes enumeraban los destinos que el dinero NO tiene (*inscripción · membresía vacía · derecho de piso*), que es el defecto que la cabecera de OBJ_02 prohíbe desde hace meses — quien pregunta por el monto no estaba sospechando ningún fraude, y describírselos se los mete. También *asignación de capital* (retirada con la entrevista BANT en la v5.2), *escalar a medida que su facturación crezca* (junta dinero con plazo) y dos cierres de dos salidas, uno de ellos con el «no» ya puesto en la boca.

**«Flujo de caja» la cazó el auditor.** Está vetada desde el 7 ago como jerga contable. *La plata que necesita mes a mes* dice lo mismo y pasa el test Beto sin perder el marco.

---

**Los índices — y una falla propia.** Al reescribir OBJ_01 (v6.10) le agregué *«no me cabe nada»* y *«no me queda margen»*: escasez genérica, y *margen* es palabra de dinero. **OBJ_01 se volvió un atractor** y le robó a OBJ_02 tres consultas de plata. Es la regla del índice que ya estaba escrita —*corto y genérico se vuelve un atractor*— y la incumplí el mismo día que la apliqué.

Se resolvió con un arnés de índices que **no toca producción**: embebe candidatos como documento, las consultas como consulta, y los enfrenta contra los rivales reales sacados de Supabase. ⚠️ **Reproducir el texto que se vectoriza es la mitad del trabajo:** el fragmentador embebe `title\n\níndice`, donde *title* es solo la pregunta entrecomillada. Reconstruirlo con la línea `###` completa da números que no se parecen a producción, y el primer diagnóstico salió al revés por eso.

Resultado: **10 de 12** consultas en el puesto 1. Dos variantes empataban en 10/12 pero **le robaban *«cuánto vale entrar»* a FREQ_03** —la tabla de precios con candado y con pin de moneda—, que es una pérdida mucho peor que ganar una paráfrasis de plata. Por eso ganó la corta.

**Lo que se revisó y se dejó como está, con su motivo:**
- *«No me alcanza para eso ahorita»* llega a OBJ_01, con OBJ_02 en el puesto 4. La frase es ambigua en español —sirve para tiempo y para plata— y ninguna de las siete variantes probadas la recupera sin romper algo. Hueco conocido.
- *«No tengo con qué pagarlo»* también encabeza en OBJ_01, pero **OBJ_02 queda segunda**: el motor entrega top-3, así que el fragmento correcto sí llega al contexto.
- El margen de OBJ_01 sobre `STORY_03` 🔒 quedó en 0.015 en una consulta (antes 0.032). Es el precio de haberle quitado lo genérico, y se aceptó a propósito. Una variante lo subía metiéndole al índice la frase literal de la consulta — eso es medir en círculo y se descartó.

---

### v6.10 — OBJ_01 deja de rebatir y contesta la magnitud (26 ago 2026)

La respuesta a *"no tengo tiempo"* estaba construida como refutación, y cada uno de sus cuatro movimientos iba contra la evidencia que este proyecto ya tenía en la casa. Abría contradiciendo (*"esa sensación no es un problema de organización"*), le anunciaba que iba a incomodarlo, le diagnosticaba la vida con una etiqueta del villano, y remataba volteándole su propia razón (*"precisamente porque no tiene tiempo…"*). Cero reconocimiento en toda la respuesta; OBJ_02 al menos abría con *"entiendo"*.

**El reencuadre:** *"no tengo tiempo"* no es una objeción al negocio, es una **pregunta sobre el tamaño**. La persona calcula alto por precaución y lo dice en la forma cortés que no la compromete. No hay nada que rebatir — hay que contestar la magnitud, y la nuestra es buena.

**La lección de narrativa, que es lo que más va a servir después.** La primera versión reescrita cumplía las cinco reglas del protocolo y el Director la devolvió: *"sigue sonando a trabajo"*. Enumeraba quién hace qué —seis verbos de esfuerzo— **antes de haber liberado de nada**. La versión que sí produce tranquilidad invierte el orden: primero suelta el peso (*"si el trabajo dependiera de sus horas, tendría razón"*), después reparte, y la palabra **delega** reencuadra la lista entera como trabajo que salió de su escritorio. Añade una imagen física —*abrir la puerta*— donde antes había procedimiento, y cierra relevándolo de la tarea imposible: *usted no necesita fabricar horas*. Quedó en §5 de [NARRATIVA_Y_FLUIDEZ.md](../docs/handoff/negocio/NARRATIVA_Y_FLUIDEZ.md).

**Y una corrección propia:** marqué como *fantasma invocado* la línea que nombra la jornada entera. Estaba mal. Quien dice *no tengo tiempo* **ya llegó con esa imagen puesta**, y negar lo que el lector ya esperaba es gratis — es justo donde nace el alivio.

**Lo que se revisó y NO se tocó:** el `[Índice]` (recuperaba 0.654 y 0.611 con paráfrasis, primera las dos; quedó en 0.664 · 0.656 · 0.591 solo por sumarle tres formulaciones coloquiales). Y **OBJ_02 queda señalada sin corregir**: *"hay un costo del que pocos hablan: el de quedarse igual"* es costo de no hacer nada, el mismo mecanismo que se retiró de OBJ_01, más suave.

El protocolo de las cinco reglas para todo el bloque OBJ vive en §5.4 de [CIENCIA_CONDUCTUAL_SEGUIMIENTO_Y_ACUERDO_AGO2026.md](../docs/investigaciones/resultados/CIENCIA_CONDUCTUAL_SEGUIMIENTO_Y_ACUERDO_AGO2026.md), con las fuentes.

⚠️ **Bug del desplegador, arreglado en la misma sesión.** `desplegar-arsenal.mjs` no subía el documento padre: el fragmentador **no lee el `.txt`**, lee el padre de Supabase, así que re-fragmentó el texto viejo y **reportó éxito**. Falla en silencio, que es exactamente lo que ese script existe para evitar. Se le añadió el paso 0.

---

### v6.09 — FREQ_16 responde con dos industrias, y la apertura nombra la categoría (25 ago 2026)

**El argumento de la saturación ya no descansa en el café.** Decía *«el café se repite: el mercado se lo vuelve a tomar mañana»*, y eso le deja al escéptico una réplica servida — *«pero café hay en todas partes»*. Ahora: **«estamos en dos industrias que no funcionan así: la del café premium y la del bienestar»**, con 22 productos en cuatro líneas.

⚠️ **Son DOS industrias, no una** (Director). Una versión intermedia decía *«no estamos en la industria del café, estamos en la del bienestar»* — y **negar el café tensiona**, porque es obviamente falso que no lo vendamos. El movimiento correcto es el que ya usa `WHY_PROD_01`: se admite en la primera línea y se le cambia de estante en la misma frase. Dos industrias además **suman**: la respuesta crece en vez de encogerse.

⚠️ **La categoría entra como HECHO, no como adjetivo:** no se dice *somos superiores*, se dicen los 22 productos y las cuatro líneas. ⚠️ **Y salen dos cifras de tamaño de mercado que nadie podía sostener** — *«menos del 1% del mercado»* y *«la bebida más consumida del continente después del agua»*, esta última introducida al retirar la primera. Con este encuadre el argumento no necesita ninguna.

**La apertura del canal nombra la categoría** (`src/lib/wa-apertura.ts`). El saludo no mencionaba ningún producto, así que *«le paga cada vez que hay consumo»* dejaba sin responder **consumo de qué**. Pasa a *«un canal de distribución de productos de bienestar»*: ubica la conversación en una industria antes de que el lector la ubique él en otra. Va en la línea que presenta el activo y **no en la cascada** de tres golpes, cuyas líneas tienen cuatro y cinco palabras — meterle la categoría a la del ciclo la lleva a nueve y la pila deja de leerse de un golpe.

⚠️ **Auditoría del sesgo, para que no se repita el temor:** medido en los siete arsenales, los prompts y `route.ts`. En cuerpos servidos hay **11 menciones de café contra 18 de las otras líneas**, y casi siempre juntas —*«café y suplementos»*, *«café, bebidas y suplementos»*—. Las dos que hablan solo de café son legítimas: `CLIENTE_VIP_01` necesita un producto concreto para mostrar el ahorro, y `FREQ_07` cita un registro INVIMA. **El problema estaba concentrado en FREQ_16 y en la apertura, no repartido.** ⏳ `arsenal_avanzado` no menciona producto en ninguna de sus 16 respuestas — puede ser correcto por diseño, pero conviene mirarlo.

Recuperación tras el cambio: 0.771, de las más altas del arsenal.


### v6.08 — Cierra la auditoría del arsenal inicial (25 ago 2026)

Barrido final de los 61 cuerpos servidos con todas las lentes del día. **Cero ocurrencias de *gente* en cuerpo servido**: WHY_01 pasa a *«productos que las personas consumen»* y NET_01 a *«eso sí lo busca el mercado»*.

⚠️ **NET_01 le repetía al networker su propio pitch.** Decía *«las personas siempre van a estar abiertas a una oportunidad que les mejore la vida»* — la cadencia exacta del reclutamiento que él ya oyó cien veces, y dicha justo antes de decirle que esto es otra cosa. La demanda se afirma sin el molde: *«siempre va a haber personas buscando otra entrada»*.

**LO QUE SE REVISÓ Y NO SE TOCÓ, con su motivo:**

⚠️ **`WHY_02` — *«productos funcionales con resultados reales para el bienestar y la vitalidad diaria, gracias al Ganoderma»* se conserva.** El guardarraíl de salud v2 está calibrado sobre la línea roja **verificada** (norma colombiana + políticas de Meta + sanciones de la SIC del período), y su doctrina dice explícitamente que **bienestar, vitalidad, energía, antioxidante y adaptógeno PASAN** — los usa el propio fabricante y ninguna sanción se debió a ellos. Lo que se bloquea es enfermedad, adelgazamiento, ciencia citada, mecanismo, biomarcadores y clases farmacológicas. Esta frase no es mecanismo: atribuye sin explicar cómo. **Recortarla sería bloquear copy bueno, que también es daño.**

⚠️ **Los «absolutos» del barrido automático son hechos legítimos**, no excesos: *siempre cae en viernes* (cadencia real), *siempre sobre el mismo número de orden* (regla de pago), *todos los distribuidores del mundo* (el back office lo es), *el mes siempre vuelve a empezar* (villano narrado).

⚠️ **`PERFIL_01` — *«lo único que de verdad hace falta usted ya lo tiene»*** no es la silueta de esfuerzo mínimo: no achica lo que él hace, afirma lo que él **ya posee**, que es el eje entero de esa respuesta.

⚠️ **`FREQ_18`, `FREQ_09`, `FREQ_13`, `FREQ_15`, `EAM_02`, `EAM_03`, `NET_02`, `DUDAS_01`, `CRED_02`, `CRED_05`, `FREQ_26`, `FREQ_29`, `FREQ_30`, `FREQ_32`, `DIASPORA_03`** — revisados con las cinco lentes, sin hallazgos.


### v6.07 — Tres fantasmas que invocábamos nosotros (25 ago 2026)

**DIASPORA_01 le revelaba el gremio a quien preguntaba por logística.** Decía *«no podían construir algo así porque **el viejo marketing de redes** exigía reuniones presenciales»*. Es el mismo error que se corrigió en `FREQ_35` veinte minutos antes, y aquí pesa más por la audiencia: quien pregunta *«¿puedo hacerlo si vivo en España?»* pregunta por trámite, y esa frase le informa que esto es multinivel — además de ubicarnos dentro de esa industria como su versión mejorada. `NET_01` y `NET_02` sí pueden compararse: allá el tema lo trajo la persona. La barrera se cuenta sin etiqueta — *tocaba estar cerca y reunirse en persona*.

**CRED_01 invocaba al gurú de internet para negarlo.** Abría con *«personas con resultados verificables, no gurús de internet»*, y esa es la respuesta a *«¿quién está detrás?»* — le mete la imagen a quien no la traía. Y *resultados verificables* es un adjetivo de credibilidad donde la frase siguiente ya trae el hecho: construyeron su propio canal y usan la herramienta a diario. Ahora arranca directo en el hecho.

**WHY_PROD_01 afirmaba absorción, no composición.** *«Más de 200 nutrientes **que el cuerpo aprovecha fácilmente**»*: lo primero es composición y se sostiene; lo segundo es fisiología, y eso pertenece a la etiqueta, no a una conversación de negocio. ⚠️ **Y su cabecera citaba `/sistema/productos` como respaldo** — una página que la auditoría del 17 ago halló con **catorce de veintidós productos en discrepancia grave** contra la ficha del fabricante, y que se reescribió el 22 ago por sus declaraciones de salud. El propio corpus la había marcado como no citable.

⚠️ **Lo que se revisó y NO se tocó:** `FREQ_18` usa la analogía del streaming como puente de una sola frase, bien aplicada; `FREQ_09` compara con una franquicia, que es una categoría y no un competidor con nombre; y `FREQ_13` nombra la pirámide porque la pregunta la trae.


### v6.06 — FREQ_14 deja de hablar mal de los otros equipos (25 ago 2026)

⛔ **Salió el desprecio.** Decía: *«Cualquiera puede darle acceso a Gano Excel. Pero ahí termina el favor: le entregan el producto y usted queda solo, haciendo todo a mano —buscar, presentar, explicar, dar seguimiento, formar a su grupo—»*. Eso desprecia a distribuidores **reales**, que además pueden ser conocidos del prospecto, y —palabras del Director— **es normal que cada equipo desarrolle sus propias estrategias**. El villano siempre es sistémico. Tiene además un costo práctico: quien desprecia a otros invita a que lo midan con la misma vara.

⛔ **Y la exclusividad se reclama sobre los PRODUCTOS con nombre propio, nunca sobre la tecnología.** Una versión intermedia decía *«el único equipo que le suma inteligencia artificial»*: hoy eso es **falso** —cualquiera accede a la IA— y suena a fanfarronada. Lo cierto y verificable es *«el único equipo que le da acceso a **creatuactivo.com** y **queswa.app**»*. No dice que los otros sean peores; dice que estas dos herramientas se entran por aquí. **Nombrarlas es lo que hace la diferencia:** una categoría abstracta no distingue a nadie, un producto con nombre sí.

⚠️ **Lo que hace Queswa va en afirmativo y en primera persona** — *yo explico, resuelvo dudas y doy seguimiento*—, no como una lista de cargas que se le quitan al lector: enumerar el trabajo duro se lo mete en la cabeza antes de decirle que no le toca. La lista bajó de cinco tareas a ninguna.

Cuerpo 546 → 508 caracteres, con el Dashboard nombrado por primera vez en esta respuesta.


### v6.05 — Nace FREQ_35: la pregunta de las reuniones (25 ago 2026)

**Es la pregunta más cargada del multinivel y no tenía dueño.** Medido antes de escribirla: *«¿hacen reuniones?»* devolvía `BEB_04` —el té Rooibos— y `FAQ_03`. El hueco se destapó al retirar de FREQ_08 la mención de eventos en vivo: quitar la frase sin darle casa a la pregunta habría dejado al modelo improvisando justo donde más cuesta.

**Está calibrada para dos personas a la vez.** Quien la hace con miedo —la mayoría— necesita oír *nada obligatorio*; quien la hace buscando respaldo necesita oír *no queda solo*. Las dos frases van, y en ese orden.

⚠️ **Se dice *nada obligatorio*, nunca *no hay reuniones*.** Gano Excel hace dos eventos internacionales al año pagados por la empresa — son premio, no deber, y viven en `ADV_VAL_05`. Negarlos aquí nos dejaría en contradicción con nuestro propio corpus, y el prospecto lo descubriría después.

⛔ **NO se compara con «el modelo de antes»** (Director, 25 ago 2026). Una versión intermedia cerraba con *«el modelo de antes pedía cuadrar agendas y llenar salones; aquí lo explico yo»*. Suena bien y es un error de posicionamiento: **nos mete dentro de esa industria como su versión mejorada**, y se lo cuenta a alguien que no lo sabía. `NET_01` y `DIASPORA_01` sí pueden hacer esa comparación porque allá el tema lo trajo la persona; en primer contacto, no.

**Y se arregló un daño en `ADV_VAL_05`:** su cuerpo tenía un fragmento de otro disparador incrustado a mitad de frase —*«Son con Gano Excel y CreaTuActivo?"una forma de mantener motivada…»*—, con comillas y todo. Era texto servido: quien preguntara por los eventos recibía eso.

Recuperación tras el cambio: 0.632 y 0.645 en sus dos consultas, contra 0.486 del segundo. El arsenal pasa a 61 respuestas.


### v6.04 — FREQ_08 entrega los temas, y sale la alusión médica (25 ago 2026)

**La cabecera tenía la mercancía y el cuerpo entregaba etiquetas.** La cabecera listaba el contenido de Maestría —liderazgo, comunicación, administrar los recursos, detalle de producto— y el cuerpo le daba al lector tres rótulos de categoría: *Espacios en vivo · Asistencia IA · Plataforma propia*, más *«el material para iniciar su desarrollo»*, que es el sustantivo más vago posible. **Los sustantivos concretos son los que hacen pensar «esto es serio», y estaban del lado que el modelo dejó de leer** cuando las cabeceras salieron del fragmento. Mismo hallazgo que en FREQ_28: la respuesta nunca nombraba la cosa.

⛔ **NO se nombran *profesionales de la salud* ni *eventos en vivo*** (Director, 25 ago 2026). Son dos riesgos distintos en la misma frase: *profesionales de la salud* **le presta respaldo médico a un suplemento**, que es la línea exacta que defiende `wa-guardarrail-salud.ts`; y *encuentros o eventos en vivo* es **marcador de la industria del multinivel**, con restricción de Meta encima — un recorte que ya se había hecho antes y que este fragmento no había recibido. La experiencia de quienes ya recorrieron el camino **se conserva como contenido de Maestría**, no como evento: dice lo mismo —que no será el primero— sin ninguno de los dos costos.

⚠️ **Se responde en prosa.** Las tres viñetas con rótulo en negrita convertían el chat en una diapositiva, y lo que hay que entregar son los temas, no una tabla de contenidos.

⚠️ **Y tres excesos menores:** *«seguridad absoluta»* promete un estado personal con un adjetivo que nadie puede garantizar; *«sin temor a quedarse sin respuestas»* nombraba el miedo para descartarlo; y *«nosotros le damos los argumentos»* planta el marco de convencer, que es justo lo que él no tiene que hacer — pasa a *«lo que hay que saber»*.

**La constante de formación en CLAUDE.md queda acotada** con la misma prohibición, porque era la fuente que habría hecho a un agente futuro restaurar la frase.


### v6.03 — Auditoría de los 35 primeros fragmentos (25 ago 2026)

**FREQ_27 prometía perpetuidad.** *«Usted queda cobrando en moneda fuerte —a una tasa superior a la del mercado— **de forma permanente**»*. Sin fecha es peor que con fecha, y encima daba el ingreso por hecho. El guardarraíl no lo veía: no hay conjunción de dinero con **plazo**, hay dinero con **permanencia**, que es otra silueta. La tasa fija es verificable y se sostiene sola: *«cada comisión que cobre se liquida a esa misma tasa»*.

**Dos promesas de esfuerzo mínimo se habían colado después del barrido**, y una de ellas en el sitio donde no se estaban buscando: **la pregunta de cierre de FREQ_22** decía *«¿le muestro cómo compran sus clientes, sin que usted tenga que hacer nada?»* — escrita el mismo día en que se sacó esa construcción de todos los cuerpos. Y **FREQ_02** decía *«y ahí termina su parte»*: su parte no termina, comparte y recibe.

**Los disparadores se podan, y con medición antes y después.** ACTIVACION_01 tenía **once**, siete de ellos variantes de dos preguntas, y uno era **la oferta del propio bot** —*«¿Le explico cómo se inicia con este paquete?»*—, que no es la voz de una persona; de eso ya se encarga el mecanismo de aceptación del motor. FREQ_27 baja de nueve a cinco, PERFIL_01 de ocho a siete.

⚠️ **Podar tiene el mismo riesgo que alargar, y hay que medirlo igual.** La primera poda **rompió dos puertas**: *«yo no sirvo para vender»* pasó de ganarla PERFIL_01 a perderla, y *«ya elegí el ESP-2»* dejó a ACTIVACION_01 fuera del top 2 — un disparador que la v5.80 había añadido a propósito. Comprobado contra los embeddings del respaldo y restaurados los dos. Tras la restauración ACTIVACION_01 gana con **0.528**, mejor que el 0.478 que tenía antes de todo.

⚠️ **Y una colisión que causó un índice mío:** el de `COMP_VENTA_01` decía *«gano por vender»* y le robaba la objeción *«no sirvo para vender»* a PERFIL_01. Se ancló al **margen** en vez de al verbo; ahora PERFIL_01 gana con 0.552 y COMP_VENTA_01 gana lo suyo con 0.646.

**Lo que quedó bien en el rango:** ninguna pregunta de cierre encuesta ni tiene dos salidas, y el léxico está limpio en los 35. ⏳ **Anotado:** veinte de treinta y cuatro cierres empiezan con *«¿Le muestro…»* — no es error de doctrina, es de oído, y hace que la conversación suene a formulario.


### v6.02 — FREQ_28 dice por fin qué es la estructura (25 ago 2026)

**El hueco que la auditoría de cumplimiento no vio.** Tras corregirla por promesa de resultado, la respuesta seguía teniendo un defecto de otra clase: **nunca nombraba la cosa**. Decía lo que *no* es resolver de raíz, decía que hay que cambiar la estructura, y saltaba a las herramientas. El lector salía con una sensación en vez de una idea, y ese vacío es exactamente donde el modelo improvisa. Ahora aparece el sustantivo: **un canal de distribución**.

**Y la abstracción se traduce en la misma frase.** *«De raíz significa cambiar la estructura, y en llano eso es cambiar de dónde viene el dinero — no cuánto le saca a lo que ya tiene.»* Un disparador pregunta literalmente por *estructura*, así que la palabra se responde; pero seguida de su versión llana, que es la que pasa el test Beto. **El Director la calificó de *lindo y confrontante***: confronta porque le dice al lector que ha estado optimizando la variable equivocada, sin acusarlo de nada.

⚠️ **La analogía es un PUENTE.** *«Exprimir la misma fuente»* ocupa media frase y no lleva remate propio. Regla fijada el mismo día con ADV_SIST_01: si la analogía trae su propia conclusión, el lector procesa dos tesis y se pierde el hilo.

El bloque de cumplimiento de la v5.99 queda intacto — no se atribuye el resultado ni se promete facilidad —, y las tres piezas siguen nombradas por su nombre, no como *ecosistema*. Recuperación medida tras el cambio: 0.715 contra 0.482 del segundo.


### v6.01 — Su parte se nombra con verbos, y el resultado se atribuye al mecanismo (25 ago 2026)

Cierra la lista de doce del barrido a mano. **Cinco achicaban su parte con un adverbio** donde la regla pide un verbo — su parte se dice por lo que hace, nunca con palabras que la minimicen, porque quien va a invertir espera trámite:

| | antes | ahora |
|---|---|---|
| FREQ_01 | *le queda **solo** lo importante* | *lo suyo es **decidir**: conecta… y ve cómo crece* |
| FREQ_14 | *un sistema completo **que trabaja por usted*** | *un sistema que **conversa, explica y forma** por usted* |
| OBJ_01 | *necesita algo **que trabaje por usted*** | *necesita que **las horas las ponga otro*** |
| WHY_04 🔒 | *se repite **sin que usted tenga que volver a hacer nada*** | *se repite **sin que haya que volver a venderla*** |
| NET_01 | *llega a todo el continente **en un clic*** | *su alcance llega a todo el continente* |

⚠️ **La corrección de WHY_04 es precisión, no solo cumplimiento:** lo que no hay que repetir es **la venta**, no el trabajo del dueño. La versión anterior decía que él no hace nada, que además es falso.

**Dos atribuían el resultado a la facilidad.** EAM_01 🔒 y WHY_ROL_01 decían *«como es así de sencillo / de esa sencillez **salen** la multiplicación de su negocio y el aumento de su facturación»*. El resultado estaba bien encuadrado —es del negocio, no un pago a él— pero la **causa** era literalmente *fácil → resultado*. La causa real es el mecanismo: **quien entra hace exactamente lo mismo**.

**Y tres más que destapó el re-barrido:**

⚠️ **FREQ_10 afirmaba que no hay riesgo.** *«Usted no pone en riesgo su patrimonio»* es una afirmación absoluta sobre riesgo financiero, y es falsa: él paga un paquete. El párrafo anterior ya explica que los costos de operación no son suyos; la frase sobraba.

⚠️ **INV_04 (12 niveles) decía que la recompra GENERA el ingreso.** Es incorrecto mecánicamente y es una promesa: lo que la recompra hace es **conservarle el derecho a cobrar** las comisiones que genera su canal. Corregido, y *«sin actividad no fluye su ingreso»* pasa a *«ese derecho queda suspendido hasta que la retome»*.

⚠️ **FREQ_33 usaba *«en dos toques»***, retirado el 8 ago junto con el resto del vocabulario que minimiza.

**Los dos candados quedaron sincronizados** con `respuestas-maestras.ts`; los cinco contratos de prefijo verifican.

⚠️ **Lo que NO se tocó, y por qué:** `ADV_SIST_01` dice *«un activo que sigue produciendo aunque usted no esté presente»*. El barrido automático lo marca, pero **esa es la promesa canónica aprobada** — *un ingreso que no depende de su presencia*—, no un exceso. La diferencia entre la promesa y la promesa prohibida es el plazo, la garantía y la sustitución del salario.


### v6.00 — Los cuatro testimonios y afirmaciones de ingreso que el guardarraíl no veía (25 ago 2026)

Barrido a mano de los 60 cuerpos servidos buscando la silueta que destapó FREQ_28: **resultado personal prometido + esfuerzo mínimo**. Doce candidatos, y **los doce pasan invisibles** por `wa-guardarrail-negocio`, que vigila conjunciones de dinero con plazo, garantía o personas. Confirma que la herramienta mide una cosa y esta silueta es otra.

**STORY_01 era el peor del arsenal, y por dos motivos a la vez.** Decía *«encontró en Gano Excel la manera de construir independencia financiera. Le funcionó: llegó a Diamante en dos años y medio»*. El vocabulario de estado patrimonial absoluto está vetado en el léxico desde que se escribió. Y **un rango con plazo es la forma de promesa de ingreso que más se vigila**: el testimonio comunica *esto le puede pasar a usted* sin decirlo, y el plazo le pone calendario. Ahora: *«encontró un camino que sí le funcionó: llegó al rango Diamante»*. El rango solo, sobre una persona real y verificable, sostiene la credibilidad sin prometer. ⚠️ **Se pierde la velocidad como argumento, y es a propósito** — la velocidad es justo lo que lo convertía en promesa.

**DIASPORA_02 usaba el rango como prueba de algo que no necesitaba probarlo.** Lo que ahí hay que demostrar es que el trámite legal en Colombia funciona para quien viene de un país sin operación; que además hayan llegado a Diamante era decoración con costo. Sale el rango, queda la prueba.

**FREQ_17 daba el ingreso por hecho.** *«Así usted tiene dinero entrando semana tras semana»* presupone que hay dinero entrando. La cadencia ya la establece el párrafo anterior —el viernes, doce días tras el cierre—, así que el cierre pasa a decir solo el mecanismo: *«el ingreso sigue el ritmo de su canal»*. Condicional, no afirmativo.

**FREQ_18 afirmaba que el negocio genera ingreso**, con prueba social encima: *«nuestros socios siguen ahí porque el negocio les genera ingreso de verdad»*. La respuesta trata de contratos de permanencia, así que lo que importa es la volición: *«siguen ahí porque quieren»*. Dice lo mismo y aterriza más fuerte.

⏳ **Quedan ocho de la lista, en dos grupos.** Cinco minimizan su parte con adverbios en vez de nombrarla con verbos —FREQ_01, FREQ_14, OBJ_01, WHY_04 🔒 y NET_01—; dos atribuyen el resultado a *la sencillez* en vez de al mecanismo —EAM_01 🔒 y WHY_ROL_01—; y FREQ_16 cita un *«menos del 1% del mercado»* sin fuente. **Los dos con candado son fuente dual: exigen sincronizar `respuestas-maestras.ts`.**


### v5.99 — FREQ_28 describe el mecanismo y deja de atribuirse el resultado (25 ago 2026)

**Auditoría de cumplimiento pedida por el Director.** El guardarraíl la dejaba pasar, y eso no era un certificado de salud: `wa-guardarrail-negocio` vigila **conjunciones** —dinero con plazo, con garantía o con personas— y FREQ_28 no tenía ninguna. Hacía una promesa de otra clase.

**Uno: un resultado personal.** El fragmento aceptaba el marco de la pregunta y afirmaba que cambiar la estructura *es* resolver el tema financiero de raíz. Encadenado, eso dice que este negocio le resuelve la vida financiera al lector — y esa es una categoría que se sanciona **sin necesidad de cifra ni de fecha**. Choca además con la doctrina fijada: la consecuencia que se nombra es del negocio, nunca un resultado personal del usuario. Ahora la respuesta describe el mecanismo y el lector saca la conclusión solo, que persuade más.

**Dos, y peor combinado: prometía que es fácil.** Salieron *«la buena noticia es que armarlo es más directo de lo que parece»*, *«sin necesidad de experiencia digital»* y *«usted no las arma; las enciende»*. Esa última era la frase más expuesta del arsenal, y contradice la regla del 8 ago —**«Nubank no multiplica su dinero; hay cosas que usted tiene que hacer, así sean sencillas»**—: quien va a invertir espera trámite, y minimizar su parte le quita seriedad a una decisión que él toma como patrimonio.

Sumadas, las dos componían la silueta que dispara alarmas: **el problema financiero resuelto, y un interruptor que encender.**

**Su parte vuelve a decirse con verbos** —decidir, compartir, recibir—. Cuerpo 792 → 712 caracteres.

⏳ **Pendiente anotado: el guardarraíl no vigila *resultado personal prometido* ni *promesa de esfuerzo mínimo*.** Añadir esos patrones es tentador y riesgoso — *«no depende de su presencia»* es léxico aprobado y caería en cualquier regla ingenua. Se calibra con backtest sobre respuestas reales, como se hizo con el actual, o no se toca.


### v5.98 — La migración a índices se completa en los cinco arsenales (25 ago 2026)

`arsenal_12_niveles` (14), `arsenal_compensacion` (40) y `catalogo_productos` (43) ganan su `[Índice]`. Con los 58 de `arsenal_inicial` y los 16 de `arsenal_avanzado`, son **519 fragmentos indexados en los tres tenants**, con cero doctrina servida.

**Y la asimetría desaparece.** Mientras solo dos arsenales tenían índice, sus vectores cortos ganaban casi siempre; el clasificador pasa a **58/58**, limpio por primera vez.

⚠️ **El top-1 baja de 38/40 a 36/40 y eso es correcto, no una regresión.** Ahora los 177 fragmentos compiten en igualdad, así que el número de antes estaba inflado por competidores desafilados. **El top-3 se mantiene en 40/40**, que es lo que decide: el motor entrega tres.

⚠️ **De las cuatro que no ganan el primer puesto, tres no son errores.** *«Tengo que comprar todos los meses»* la gana `INV_04`, cuyo disparador literal es *¿todos los meses debo hacer recompra?*; *«cuál es mi trabajo día a día»* la gana `METH_01`, que responde *qué tengo que hacer exactamente*. Ninguna lleva candado, así que el fragmento esperado llega igual al modelo.

⚠️ **El único defecto real se corrigió: `COMP_BIN_05` lleva candado** y le robaba *«quién me paga a mí»* a WHY_04 — servida sola, respondía *cuándo* a quien preguntaba *quién*. Su índice se ancló al calendario y el de WHY_04 pasa a abrir con *«quién me paga a mí»*. **Regla que confirma: un índice con candado hay que vigilarlo distinto**, porque cuando gana descarta a los demás.

⚠️ **Y otra negación propia, cazada al medir:** el índice de WHY_04 terminaba en *«la fuente, no la fecha»* — nombrando el territorio del competidor dentro del índice. Tercera vez en la sesión que el mismo error aparece un nivel más abajo.


### v5.97 — Nace FREQ_34: las nueve oficinas con dirección exacta (25 ago 2026)

**El arsenal invitaba a comprobar algo que no podía sostener.** FREQ_13 usa las oficinas como prueba de legalidad y cierra con *«usted puede entrar a cualquiera»*; FREQ_07 y FREQ_33 también las mencionan. Pero el corpus solo tenía las **ciudades** — ninguna dirección, en ningún arsenal. Si alguien preguntaba *«¿dónde queda la de Cali?»*, el modelo no tenía con qué responder, que es exactamente la condición en la que improvisa.

Las nueve, con barrio, aportadas por el Director: **Bogotá Cedritos** y **Bogotá Santa Isabel**, **Medellín**, **Cali**, **Barranquilla**, **Bucaramanga**, **Pereira** (barrio Alpes), **Cúcuta** y **Villavicencio**.

⚠️ **Va bajo `<verbatim_lock>`.** Una dirección parafraseada es una dirección equivocada, y alguien puede viajar hasta allá. Es el uso más literal que tiene el candado en todo el corpus.

⚠️ **Cada línea va separada por línea en blanco.** Con salto simple el render de Queswa las colapsa en un párrafo y el directorio se vuelve ilegible — mismo cuidado que las viñetas de FREQ_08.

⚠️ **No le roba consultas a FREQ_13.** Medido: *«es una pirámide?»* y *«es legal esto en Colombia»* siguen resolviendo a FREQ_13. FREQ_34 gana lo suyo con margen amplio — *«dónde queda la oficina de Cali»* con 0.449 contra 0.305 del segundo.

⚠️ **Reparto:** los teléfonos son FREQ_24, la prueba de legalidad es FREQ_13, y aquí solo van las direcciones.

### v5.96 — Nace FREQ_33 (el alivio operativo) y el par de perfiles se unifica en distribuidor (25 ago 2026)

**FREQ_33 responde algo que nadie respondía.** *¿Me toca empacar, cobrar, entregarle el pedido a cada cliente?* existía solo como una cláusula de paso dentro de WHY_02 —*«sin comprar inventario ni entregar pedidos»*— y no tenía fragmento propio. Quien hace esa pregunta se está imaginando de vendedor de catálogo, cargando cajas y persiguiendo pagos, y lo que lo desarma es saber **quién hace cada cosa**: la empresa cobra, empaca y despacha; a él le queda la comisión.

⚠️ **Se dice en afirmativo.** Enumerar las tres tareas que él NO hace se las mete en la cabeza para después tacharlas.

⚠️ **Las vías de compra son verificables y por eso convencen:** por internet, por la línea nacional gratuita (documentada en FREQ_24) o en cualquiera de las nueve oficinas (FREQ_13). El acceso de los clientes a **queswa.app** para armar y hacer su pedido está vigente, confirmado por el Director.

⚠️ **La fidelización se nombra por lo que el cliente RECIBE y por lo que el dueño DEJA de hacer** (confirmado por el Director el mismo día): promociones, beneficios del código y recordatorio de compra, **sin que usted les escriba**. Ese *sin que usted les escriba* es el valor entero; el mecanismo interno no le interesa a quien pregunta. Y el dueño lo ve desde su Dashboard.

⚠️ **El plazo del recordatorio queda en CINCO meses** (resuelto por el Director el mismo día). Es el que `COMP_VIP_01` ya tenía, y se conserva a propósito: **se trata de una notificación, no de una sanción**, y doce años de campo dicen que el recordatorio la gente lo recibe bien. La cifra vive en `COMP_VIP_01`; FREQ_33 nombra el recordatorio sin plazo, porque quien pregunta por el alivio operativo no necesita el calendario.

⚠️ **La tarifa de envío se dice con el dato comprobable:** las tarifas están por debajo del mercado y **mandar veinticinco productos cuesta lo mismo que mandar uno**. El envío gratis es eventual y no constante, así que no se promete.

**El par de perfiles se unifica: cliente preferencial ↔ DISTRIBUIDOR.** Revisa la decisión del 8 ago, que hacía el contraste contra *socio de negocio*. **La regla que queda fijada: distribuidor es el rol formal** —son los dos tipos de código que existen, y el disparador de FREQ_22 ya pregunta por el *precio de distribuidor*— **y socio es el relacional**, para hablar de los suyos y del equipo. Mezclarlos le entregaba al prospecto dos palabras para un concepto en turnos seguidos, porque FREQ_21 cierra hacia FREQ_22. Barrido en FREQ_21, FREQ_22 y FREQ_25; los otros siete usos de *socio* son relacionales y se conservan (FREQ_01, FREQ_18, OBJ_02, EAM_02, DIASPORA_02, NET_01).

**FREQ_21 y FREQ_22 reescritas sobre borradores del Director.** Lo que entró de ellos: *«Esa es la base de la estabilidad»*, que le pone nombre al beneficio; *«porque les gusta el producto»*, que le devuelve dignidad al que solo consume —la versión vieja lo definía por lo que le falta, *no desarrolla nada*—; *«sin asumir ninguna responsabilidad comercial»*; y *«precio mayorista»*, más digerible que *precio de distribuidor* para quien llega nuevo. Lo que se les corrigió: *facturación* (es de Gano, a él le quedan comisiones), *su red* (→ su canal), *la persona* (→ quien lo consume), y tres adverbios de consultoría — *radica estrictamente en*, *puramente*, *estratégicamente*.

**La cadena de cierre queda encadenada:** FREQ_21 → FREQ_22 (qué es un cliente preferencial) → FREQ_33 (cómo compran) → el ejemplo con cifras.

⚠️ **FREQ_33 cierra con *«¿cuánto se mueve con un canal de puros clientes?»*, y esa forma engancha el pin del motor** (`cu[aá]nto se mueve con`), cuyo ejemplo por defecto es el de **renta** — el del consumo que se repite, que es exactamente el que corresponde a un canal sin distribuidores. El Director pidió un Flow nuevo para ese escenario; la máquina que ya existe lo responde, así que el Flow queda como mejora y no como bloqueante.

### v5.95 — FREQ_20 aísla la variable en vez de usar un espantapájaros (25 ago 2026)

**El ejemplo anterior no le pasa a nadie.** *«Mil clientes y ninguno compra da cero»* es cierto y es inútil: nadie tiene mil clientes que no compran, y quien examina el argumento lo nota. Servía con el que no lo examinaba.

**El nuevo aísla la variable** (idea del Director): deja fijas las personas —mil en los dos casos— y mueve solo el producto. *«Usted puede tener mil clientes que piden poco, o mil que piden cuatro veces más. Las mismas personas, y un ingreso que no se parece.»* El lector saca la conclusión solo, que es lo que hace que se la crea.

⚠️ **El múltiplo se le pega al PRODUCTO, no a la comisión.** Cuatro veces más producto es aritmética indiscutible; afirmar cuatro veces más comisión comprometería una mecánica que el Binario complica, porque paga sobre puntos emparejados. *Un ingreso que no se parece* dice la relación sin comprometer el múltiplo.

⚠️ **Sin unidad de empaque.** La primera versión contaba cajas, y el catálogo tiene máquinas y suplementos. Se mide en *producto que se mueve*, que además es el verbo canónico de WHY_02.

⚠️ **Y se nombran las dos vías del movimiento** — consumo recurrente y paquetes empresariales—, porque un ejemplo que solo cuenta consumo deja fuera la mitad. **Que el paquete genere más comisión se DEDUCE del primer párrafo y no se afirma:** dicho, pone el GEN5 por encima del Binario justo en el remate, que es el encuadre retirado el 9 ago.

⚠️ **Lo que se decidió no decir:** que una organización con diez distribuidores mueve más que una red de cien clientes. Es el argumento más potente y también el que más rápido dibuja la escalera de gente (decisión del Director).

⚠️ **Redacción:** la versión intermedia decía *«dos canales con mil clientes cada uno no le dejan lo mismo si en uno se mueve cuatro veces más producto»* y el Director tuvo que descifrarla. Apilaba una negación y una condicional antes del resultado, y su sujeto —*dos canales*— es una abstracción. La versión final pone al lector en la escena y deja el resultado al final.

### v5.94 — FREQ_20 habla como una empresa, no como un multinivel (25 ago 2026)

**La unidad pasa a ser el cliente.** Decía *«si en su canal se registran mil y ninguno compra»*, y **registrado es vocabulario del multinivel** — nombra a alguien por el acto de inscribirlo, no por lo que hace. Usarlo justo en la respuesta que niega el multinivel se lo confirma al que vino a sospechar. Ahora dice *«si en su canal hay mil clientes y ninguno compra»*: la misma aritmética, dicha como la diría cualquier empresa. Detectado por el Director.

**Y la respuesta termina en la cuenta.** Se retira el remate *«Por eso lo que cuenta son las compras, no los nombres»*. La cabecera del propio fragmento decía que el argumento se sostiene solo y que **todo lo demás sobra**; esa línea era todo lo demás — repetía en abstracto lo que el ejemplo acababa de demostrar con números, y encima terminaba en una negación. Cuerpo 411 → 285 caracteres.

⚠️ **Este sigue siendo el único fragmento donde la unidad es la persona y no la compra**, y es legítimo precisamente porque el resultado es cero: contar personas aquí sirve para demostrar que contar personas no paga.

⚠️ **La pregunta de cierre no se toca**: su forma engancha el pin del ejemplo dictado por el motor (`c[oó]mo se`), y reescribirla dejaría al «sí» del prospecto sin cifras.

### v5.93 — Cuatro ajustes quirúrgicos de narrativa (25 ago 2026)

**FREQ_04 — la ausencia de fecha se dice como criterio, no como límite nuestro.** Decía *«no hay una fecha fija, porque depende…»*, que suena a excusa. Ahora abre con **«en un negocio real no existe una fecha fija de retorno»**: la misma información con el signo cambiado — lo que parecía evasiva se vuelve prueba de seriedad, y de paso inocula contra quien sí promete plazos. Hallazgo de un borrador de Gemini que el Director trajo; su léxico se descartó entero (*garantizado*, *velocidad del sistema*, *apertura de cada nuevo canal en su red*, *siguiente liquidación semanal*, *métrica*, *volumen de facturación*) y se conservó solo la narrativa.

⚠️ **Y el ingreso crece por ACUMULACIÓN, no por repetición** (corrección del Director). Decía que crecía *«a medida que sus clientes vuelven a pedir»*, y eso es falso: si los mismos clientes repiten, el ingreso es el mismo mes tras mes. La recompra sostiene el piso; lo que levanta el techo es que **la base no se reinicia** — se suman los clientes nuevos de cada semana y los de sus distribuidores.

⚠️ **Las dos vías van fundidas en una idea.** El *cuándo* ya lo responde el párrafo del calendario de pago, así que la frase siguiente solo tiene que decir si el ingreso crece o se queda plano. Separarlas obligaba a nombrar dos mecánicas que el lector no pidió.

⚠️ **Y se retiró *«cuándo entra cada cosa»* y *«entra en la liquidación de ese ciclo»***: le producían fricción hasta a quien tiene el contexto completo del proyecto, y *liquidación de ese ciclo* se lee como que le pagan esa semana.

**Los clientes se SUMAN, no entran.** En esta industria *entrar* es el verbo de vincularse, así que aplicado a clientes importa el marco de reclutamiento justo donde la frase debía ser comercial. Corregido en FREQ_04 y en FREQ_22; en `arsenal_compensacion`, *«cada vez que alguien de su canal compra»* pasa a *«cada vez que se compra un paquete empresarial en su canal»*, que además cuenta compras y no personas. **Se conservan los usos legítimos:** los disparadores que traen la palabra del prospecto, y EAM_01, donde *quien entra con usted* habla de socios vinculándose, que es lo que el verbo significa.

⚠️ **Corrección del mismo día:** la versión intermedia decía *«son las dos principales»* a secas, borrando el *al inicio* del borrador del Director con el argumento de que degradaba al Binario. **El argumento era un error de lectura**: *estar activas desde el día uno* es cuándo se encienden, y *ser las principales al inicio* es cuáles producen mientras las otras diez todavía piden volumen o rango. Son dos hechos distintos y compatibles, y hay que decir los dos. Con el *al inicio* de vuelta, además, el primer párrafo prepara el segundo — el escalón que la versión intermedia había aplanado.

**FREQ_04_PUENTE — las 12 formas se reparten por horizonte:** cinco a corto plazo, tres a mediano y cuatro a largo (dato de campo del Director, doce años), y la explicación de las doce viene **en físico dentro del kit de inicio**. ⚠️ **El GEN5 y el Binario corren en paralelo desde el primer día**: presentarlas como las de *la etapa de inicio* degradaba al Binario, que es justamente el ingreso de largo plazo. La referencia interna de compensación ya lo decía así y ahora gana también el 5/3/4.

**PERFIL_01 deja de cobrar peaje.** Cerraba con *«Cuénteme a qué se dedica hoy, y le muestro…»*, que condiciona la respuesta a un dato. Quien duda de encajar —justo quien hace esta pregunta— muchas veces no lo entrega, y la conversación se queda sin paso siguiente. Además contradecía al propio cuerpo, que cubre a todos sin pedirles que se clasifiquen. Ahora propone el paso y sigue. De paso, *«alguien con su trayectoria»* pasa a *«alguien a quien le tienen confianza»*: la trayectoria presupone carrera y le habla mal a quien va empezando.

### v5.92 — Afinado de índices con datos de producción (25 ago 2026)

Los índices de la v5.91 se midieron primero contra los 58 de `arsenal_inicial`. En producción compiten **175 fragmentos de cinco arsenales**, y ahí aparecen colisiones que el laboratorio no ve. Seis consultas de las cuarenta no ganaban el primer puesto; dos de ellas las perdía contra un fragmento **con candado**, que se sirve solo y descarta a los demás — esos eran los defectos reales, porque el motor entrega top-3 y un segundo puesto sin candado enfrente llega igual al modelo.

**Resultado final en producción: 38/40 en el puesto 1 y 40/40 en el top 3.** Las cuarenta consultas alcanzan su fragmento.

**Tres cosas que enseñó el afinado, y las tres son contraintuitivas:**

1. **Alargar diluye.** Al añadirle disparadores a FREQ_17 para que ganara *«cada cuánto me consignan»*, su score BAJÓ (0.471 → 0.466). El texto indexado es corto a propósito; sumarle palabras reparte la señal. El lever es **acortar**, y así se resolvió: FREQ_17 y CRED_04 pasaron a juegos de disparadores mínimos y ganaron sus consultas.
2. **Corto y genérico se vuelve un atractor.** OBJ_01 quedó tan corto que empezó a ganar *tres* consultas ajenas sobre trabajo y día a día. Corto **sí**; genérico **no** — el índice se ancla a la formulación concreta de la objeción.
3. **Nombrar lo que no es, atrae lo que no es — también dentro del índice.** A OBJ_01 le escribí *«no la descripción de las tareas»* y se hizo MÁS fuerte en las consultas de tareas. Es la tesis de la investigación aplicada un nivel más abajo.

⚠️ **Un disparador ambiguo le cuesta la consulta a otro fragmento.** *«¿Me enseñan?»* vivía en FREQ_08 y significa dos cosas opuestas según quién enseñe a quién; se retiró, y *«¿Quién me consigna?»* se mudó de WHY_04 a FREQ_17, porque es mecánica de pago y no fuente del dinero.

⚠️ **Laguna del método:** el índice de FREQ_13 no traía *multinivel* ni *MLM*, palabras que sí estaban en su cuerpo (Ley 1700). Al dejar de indexar el cuerpo, la consulta *«¿esto es MLM?»* se fue al catálogo. **Al escribir un índice hay que barrer las palabras clave que el cuerpo tenía y él no.**

### v5.91 — El índice se separa del contenido servido, y la doctrina sale del contexto del modelo (25 ago 2026)

**Cada fragmento pasa a tener tres piezas con tres destinatarios distintos**, y por eso tres destinos:

| Pieza | Dónde vive | Quién la lee |
|---|---|---|
| `**[Índice]:**` — disparadores + 2-3 líneas escritas con las palabras de la persona | solo en el **embedding** | el buscador vectorial |
| Cuerpo | solo en el **contenido servido** | el modelo, y de ahí el prospecto |
| `**[Concepto Nuclear]:**` | solo en el **`.txt`** — el fragmentador lo recorta | los agentes que editan el archivo |

**Por qué.** La cabecera era el **47% de lo que se vectorizaba y se servía**. Eso tenía dos costos distintos y solo uno era el que parecía. El de recuperación resultó **marginal** —quitarla sin más casi no mueve la aguja, porque no es ruido fuera de tema sino verbosidad en la misma dirección—. El caro era el otro: instrucciones internas dentro del contexto del modelo, que él copia (*contextual entrainment*: un LLM sube la probabilidad de cualquier token presente en el prompt, y las instrucciones de ignorarlo apenas lo mitigan), y prohibiciones que le dictan justo lo que niegan. Ese fue el incidente de `COMP_GEN5_01`, y no fue mala suerte.

**Medido sobre este corpus**, 40 consultas coloquiales, `voyage-3-lite` 512d: acierto en el puesto 1 de **24/40 a 34/40**, top 3 de **31 a 38**, y el margen sobre el segundo de **0,023 a 0,082** — por 3,6. Mejoran 15, empatan 24, empeora 1. Arnés: `node scripts/experimento-indice-recuperacion.mjs`.

⚠️ **Añadirle el cuerpo al índice EMPEORA el resultado** (34 → 29). Lo que ahoga la señal no era solo la cabecera: era el texto largo. El índice se indexa solo.

**Efectos secundarios medibles.** El corpus servido baja de 88.493 a 47.090 caracteres, −47%. El texto indexado promedio queda en 272 caracteres, dentro del rango de 175-400 que recomienda Anthropic para el contexto prependido y que la cabecera de 739 duplicaba. Y las negaciones que el modelo lee pasan a **cero**, no por reescribirlas sino por sacarlas: una prohibición se lee mejor en negativo, y ahora puede estarlo sin costo porque el modelo no la ve.

⚠️ **Bug del fragmentador, anterior a este trabajo: `FREQ_04_PUENTE` nunca estuvo indexada.** El identificador se extraía sin exigir `:` al final, así que la alternativa `_\d+` casaba primero y devolvía `FREQ_04` — el mismo `fragmentCategory` que la respuesta anterior. El fragmentador la saltaba por «ya existe». Comprobado en Supabase: solo existe `arsenal_inicial_FREQ_04`, en los tres tenants. Arreglado y verificado contra los siete arsenales: mismos conteos, cero duplicados, y la respuesta recuperada.

⚠️ **Los otros seis arsenales heredan el recorte de la cabecera** (su doctrina sale del contenido servido) pero **todavía no tienen índice**, así que caen al comportamiento anterior para el embedding. Conviene re-fragmentarlos en el mismo despliegue: ganan el contenido limpio sin arriesgar la recuperación.

### v5.90 — El activo se nombra con una sola palabra, y la cadencia de pago se dice completa (25 ago 2026)

**El criterio nuevo lo puso el Director, y es de duplicación, no de estilo.** La información de este negocio se duplica como la de una franquicia: el término que se le enseña a un socio es exactamente el que él le va a enseñar al siguiente. Un vocabulario doble no se degrada en el arsenal — se degrada tres eslabones más abajo, en la boca de alguien que nunca leyó esto. Por eso el bautizo diferido *empresa digital* queda retirado y el activo se nombra **canal de distribución** en cuerpo y en cabecera, en los quince lugares donde no lo hacía. Sinónimo válido: *empresa de distribución*. Se conservan solo los **disparadores** que traen el término, porque son las palabras del prospecto: `EMPRESA_DIGITAL_01` sigue existiendo para aterrizar a quien lo oyó en otra parte, y ahora traduce al canónico en la primera línea.

**Los cuatro errores de hecho.**

1. **FREQ_17 decía mal la cadencia de pago.** Afirmaba que cada viernes Gano Excel suma «el consumo que se movió en esos días» y transfiere — que insinúa pago de la misma semana. Lo real: el ciclo corre de lunes a domingo y se liquida el **segundo viernes tras el cierre, doce días**. La semana intermedia es de conciliación —confirmaciones de pago, formularios, registros—, y decirlo así no es excusa: es lo que hace creíble el plazo. Este era el pendiente que CLAUDE.md dejó abierto («⏳ auditar si algún fragmento lo insinúa»). Fuente de verdad: `respuestaCiclo()` en `src/lib/ciclos-gano.ts`.
2. **La cifra de países quedó en 16** en las tres respuestas de diáspora. DIASPORA_01 se contradecía dentro del mismo párrafo: decía «los 15 donde Gano Excel opera» y tres líneas abajo «los 16 países de América».
3. **FREQ_28 servía una instrucción interna al prospecto.** Su cuerpo abría un párrafo dirigido al operador sobre una meta de fin de año que además ya no aplica. Fuera el párrafo, fuera los dos disparadores que lo llamaban, y la cabecera enuncia en afirmativo lo único que sigue vigente: la fase se cierra por cupos.
4. **WHY_PROD_01 explicaba la recompra por agotamiento**, contra lo que manda su propia cabecera. Pasa a explicarla por resultado, con la frase canónica de WHY_02 —*el cliente que nota la diferencia*—, que las dos comparten a propósito.

**Barrido de léxico.** Las vías del plan se nombran **formas de ganar**, doce en total (FREQ_04_PUENTE). *Dirigir*, retirado el 8 ago, salía todavía en NET_01 y DIASPORA_03. WHY_05, escrita el día anterior, había reintroducido *segundo ingreso* — el mismo término que FREQ_15 pide evitar y que WHY_03 contradice de frente. *Sus organizaciones* salía en DIASPORA_02.

**Dos listas de ausencias convertidas en presencias.** NET_01 remataba un bullet con tres cosas que no hay, y OBJ_02 abría enumerando tres destinos que el dinero no tiene — o sea, describiéndole tres fraudes para negarlos, justo en la respuesta sobre el monto. Es el mismo defecto que se corrigió en CRED_04 en la v5.78; la hermana había quedado intacta.

**Cuatro fallas estructurales.** NET_01 tenía **dos cabeceras `[Concepto Nuclear]` consecutivas**, las dos embebidas. FREQ_16 arrastraba la concordancia rota de un barrido anterior —género y número—, misma familia que los cuatro «toda su canal» de la v5.79. FREQ_31 y FREQ_32 compartían **dos disparadores idénticos**, así que el vector echaba suerte entre ambas. Y el pie del archivo seguía anunciando la v5.8.

**Cuatro cabeceras pasan a afirmativo.** FREQ_04_PUENTE, WHY_05, FREQ_15 y FREQ_21 nombraban el término vetado para prohibirlo — que es dictarlo, porque la cabecera viaja dentro del fragmento. Total de negaciones en cabeceras: 31 → 21; cabeceras afectadas: 20 → 15.

**Medición que acompaña este cambio** → `docs/investigaciones/resultados/CABECERAS_RAG_INVESTIGACION_AGO2026.md`. Dos hallazgos con consecuencias: las cabeceras son el **47% de lo que se vectoriza y se sirve** (no el 24% que decía CLAUDE.md), y **medir la recuperación con el disparador literal es circular** — el disparador está dentro del texto embebido. Toda medición se hace con paráfrasis coloquiales.


### v5.89 — WHY_05 y DUDAS_01: dos personas, dos respuestas (24 ago 2026)

Prueba del Director: *«no hace falta, sólo consultaba y tengo muchas dudas, ¿por qué uno debería desarrollar este negocio?»* recuperó ADV_OBJ_02 —escrito para quien ya tiene negocio— y el modelo le dijo *«lo demuestra su negocio actual»* a alguien que nunca lo dijo, y cerró ofreciendo lo ya visto. Mi primer borrador juntó en una respuesta al que valida y al que está incómodo y cerró con *«dígame cuál duda pesa más»*; el Director lo descartó: son dos personas, y esa pregunta examina. **WHY_05** responde la pregunta en frío: el ingreso depende de variables que no se controlan —un despido que nadie avisó, un mal trimestre de ventas, una semana en que no salió trabajo (el tercero, para el 30 % informal que vive al día)— y, cuando llega, ya tiene dueño; el canal es un plan para eso. Sin perfil, sin cifra, sin plazo; «clientes y distribuidores», no «socios» (actividad comercial, no gente que vinculo). **DUDAS_01** normaliza la duda, quita la presión de decidir hoy y cierra con una pregunta abierta que facilita seguir. Puertas para las dos (WHY_05 antes); prompt v4.22 con la separación.

### v5.88 — FREQ_32: «¿puedo pagar en partes?» empieza por el sí (23 ago 2026)

Prueba del Director: a *«me interesa iniciar, ¿puedo pagar en dos partes?»* FREQ_31 respondió primero los canales oficiales y al final el «sí». Regla del Director: los seres humanos queremos que nos respondan rápido lo que preguntamos; el contexto va después. FREQ_32 abre con «Sí, se puede», dice cómo en la misma frase y deja las formas en una línea; puerta directa antes de la de FREQ_31. También en esta pasada: las puertas del motor se evalúan antes del caché de búsqueda (dos veces FREQ_30 no disparó en vivo y sí en repro), FREQ_30 se entrega sin modelo (el modelo le pegaba el segundo tiempo al primero), el cierre del simulador de renta lleva al ejemplo del GEN5, «voy a consultarlo con mi esposa» en plena radicación vuelve al motor, y el prompt v4.21 ordena que ante «tengo dudas» la pregunta de cierre invite a nombrarlas sin atribuir perfil.

### v5.87 — FREQ_31, las formas de pago (23 ago 2026)

Prueba del Director, 23 ago: *«¿puedo pagar en dos partes?»* y *«¿qué opciones hay para la forma de pago?»* derivaban al socio «porque las condiciones varían según la región». No existía la respuesta. Hechos del Director: el pago va directo a Gano Excel por sus canales oficiales —consignación o transferencia, tarjeta de crédito; en la oficina débito o crédito, QR o llave; el efectivo solo por consignación en banco—, y se puede repartir en dos o hasta tres formas sobre el mismo número de orden. Cierra hacia la activación. Puerta directa en el motor.

### v5.86 — FREQ_30, la recomendación de paquete en dos tiempos (22 ago 2026)

Prueba del Director, 22 ago: a *"¿y cuál me recomiendas?"* el modelo respondió *"para un emprendedor que ya tiene negocio y círculo propio, el ESP-2"* — un perfil inventado, y sobre él bajó a la persona del ESP-3 que ella misma había nombrado. La doctrina del Director, de doce años de campo: **el negocio es el canal, no la venta de paquetes.** De diez que salen a buscar la plata del Visionario vuelven dos; de diez que ven que pueden arrancar con $900.000 —o con el Kit— arrancan ocho. Y lo que se duplica dentro del canal es la frase misma: *lo importante es iniciar*.

**Dos tiempos.** El primero es FREQ_30, con candado y puerta directa en `route.ts` (la clasificación se iba a compensación por "paquete"): *el que le resulte cómodo hoy; más allá del tamaño, lo importante es iniciar, y de paquete se puede subir después. ¿Con cuál arranca?* El segundo vive en el prompt (v4.20), porque depende del hilo: si la persona insiste —*"si fuera usted, ¿con cuál?"*— se le da el dato, el Visionario, y que decida. Quien insiste normalmente puede pagar cualquiera de los tres.


### v5.85 — WHY_PROD_01 deja el marco del consumo diario (22 ago 2026)

Prueba del Director, 22 ago: al «sí» de *"¿le muestro los productos?"* salió el candado de WHY_PROD_01 con su remate *"dentro de algo que su cliente ya toma todas las mañanas"*. Es el marco vetado desde el 8 ago —el café que ya iba a tomar igual—, que planta la comparación con el estante del supermercado antes de que la persona vea un precio; y estaba dentro de un fragmento cuya propia cabecera dice *"jamás en el estante del supermercado"*. Queda: *"en un producto premium que su cliente incorpora a su rutina"*. El párrafo siguiente ya explica la recompra por el resultado. Desplegado y clonado a whatsapp y dashboard.


### v5.84 — La condición de uso de STORY_03, enunciada por lo que la habilita (22 ago 2026)

La cabecera decía **"NO abrir con esto"** y explicaba el porqué en la misma línea: *en frío es un diagnóstico entregado como veredicto a alguien de quien no sabemos nada*. Son dos reglas distintas metidas en una — una habla de **posición** en el mensaje, la otra de **conocimiento**— y la que manda es la segunda. Esa confusión costó una vuelta completa de trabajo.

**Cómo se descubrió.** Al diseñar la prospección 1-a-1 del fundador a contactos que él conoce hace años, un agente citó la prohibición para descartar la narración del villano en el primer mensaje. El Director corrigió: *"los contactos van a ser a personas que conozco y de las cuales tengo contexto"*. Tenía razón, y no por la vía de que las prohibiciones caducan — **la regla, leída completa, nunca aplicó a ese caso**: su condición es el desconocimiento, y ahí no lo hay. La advertencia se escribió para Queswa, que recibe desconocidos llegados de un reel, y se leyó como si valiera para cualquiera que escriba.

**Qué cambia.** La condición se enuncia en afirmativo, como manda la doctrina de cabeceras: *se usa cuando ya se sabe de su situación — sea porque la contó en la conversación, sea porque quien escribe la conoce de antes*. Se agrega el supuesto que el arsenal no contemplaba, porque fue escrito para el trato con desconocidos: **que el emisor sea un humano con contexto previo**.

**Y se corrige un conteo.** La cabecera decía "dos piezas" y el candado tiene **tres**: falta contar *"es un ciclo de trabajar, pagar cuentas y repetir"*, que es lo que convierte el villano en estructura y no en un mal mes. El cuerpo no se tocó — el `<verbatim_lock>` está intacto.

⚠️ **Clonado a `whatsapp` Y a `dashboard`.** Este arsenal vive en **tres** tenants, no en dos; la receta de CLAUDE.md solo nombra `whatsapp`.


### v5.78 — CRED_04 deja de describir un fraude para negarlo (10 ago 2026)

**Estaba construida sobre tres negaciones**, y la última era la grave:

> *"**No** es como esos esquemas donde usted pone plata y, si la cosa se cae, **no** le queda nada en la mano."*

Eso **le describe un fraude para negarlo, en la respuesta sobre si va a perder su dinero** — el elefante nombrado en el peor momento posible, contra la regla de que el candado de confianza se afirma. Ahora responde con **lo que queda en la mano** (cajas que se despachan a su dirección, que puede tocar, consumir y vender) y con **hechos verificables**: 30 años, INVIMA, más de 60 países — el mismo criterio que funciona en FREQ_13 y FREQ_07.

**Cuerpo 611 → 457 caracteres. Retrieval al alza:** su pregunta principal sube de 0.629 a **0.668**, y *"¿qué respaldo tengo?"* —que se iba a STORY_01 con 0.435— ahora llega a CRED_04 con 0.457.

⚠️ **CRED_04 y OBJ_02 quedan diferenciadas, no fusionadas.** Comparten el argumento del producto físico porque sirve a las dos objeciones, pero **CRED_04 responde riesgo** (qué recibe y quién responde) y **OBJ_02 responde cuánto** (el monto y las tres formas de empezar). El vector las distingue: *es mucho dinero* 0.508 y *está muy caro para mí* 0.496 van a OBJ_02.

⚠️ **OBJ_02 pierde el marco del gasto doméstico.** Decía *"es plata que usted ya gastaba en consumo"* — misma familia que *"el café que ya iba a tomar"*, retirado el 8 ago y sacado de FREQ_09 en la v5.62. Había sobrevivido aquí. **Barrido verificado: 0 apariciones en todo el corpus.**

⚠️ **Hueco anotado, sin línea base para atribuirlo:** *"no puedo pagarlo"* —disparador literal de OBJ_02— lo gana `COMP_BIN_05` con 0.478, que responde *"¿cuándo me pagan?"*. Alguien que dice que no le alcanza recibiría el ciclo de liquidación. Es confusión léxica alrededor de *pagar* y probablemente es previa, pero no se puede afirmar sin medición anterior.

143 fragmentos por tenant, idénticos · 0 hits del auditor · 42/42 en la batería.

### v5.77 — FREQ_15 deja de cobrar 60 a 90 minutos al día (10 ago 2026)

El Director la daba por buena, y el argumento lo era: la analogía de *"igual que una empresa no cierra para abrir una nueva línea"* es de las mejores del arsenal —registro de negocios, eleva sin reclamar nada— y **se conserva íntegra**. Lo que estaba mal era otra cosa.

⚠️ **Cuantificar tiempo diario planta el marco de *"esto es más trabajo"***. Es el mismo por el que la **v5.34 le quitó a este fragmento la pregunta** de cuánto tiempo tenía — pero el cuerpo siguió **afirmando** el costo: *"unos 60 a 90 minutos al día"*. Contradice además la doctrina del 8 ago (el día a día son **dos acciones**, con la ligereza de abrir una app), y era una cifra que nadie puede sostener si la piden. En su lugar va la respuesta real: **compartir y recibir**.

⚠️ **Contradicción interna resuelta.** Decía *"un segundo ingreso"* tres veces mientras **WHY_03 afirma literalmente que esto NO es buscarse un segundo trabajo**. Quien recorriera las dos oía la negación y después su eco. Ahora dice *otro en paralelo* — y el término está en la lista de lo quemado por el multinivel: el ingreso en paralelo se vende como **actualizar**, no como conseguir otro empleo.

Salen los dos *dirigir*, retirados el 8 ago, y *"El sistema le pide que NO suelte su ingreso actual"* se vuelve afirmativo: *"sin soltar lo que gana hoy"*.

**Cuerpo 635 → 520 caracteres. Retrieval 4/4, sin dilución** — *"¿tengo que dejar mi trabajo?"* sube de 0.553 a **0.607**. La cabecera creció pero con vocabulario propio del fragmento, que es la diferencia con el caso de FREQ_24.

### v5.76 — FREQ_24: las opciones son para tranquilizar, no para repartir trabajo (10 ago 2026)

Dos correcciones del Director sobre la propuesta del agente, y la segunda es doctrina.

⚠️ **NOSOTROS lo registramos, y va primero.** Tanto la versión anterior como la propuesta ofrecían que la otra persona llenara el formulario. **Trasladarle la fricción a quien acaba de decidir es lo contrario de todo lo que promete el modelo.** Las vías alternativas existen para dar seguridad, no para devolverle el trámite.

⚠️ **La llamada se conserva a propósito.** El agente proponía retirar los teléfonos por no poder verificarlos y por ser de Colombia. El Director corrigió con un dato de campo: **para quien siente temor por lo tecnológico, poder hablar con una persona es lo que destraba la decisión** — no es un canal de segunda. Es el tipo de criterio que no se deduce del corpus.

⚠️ **Y la audiencia no era la supuesta.** No solo alguien ya adentro: también **alguien decidiendo, que quiere saber qué opciones tiene**. Eso la convierte en pregunta de **seguridad**, no de trámite, y cambia el tono entero.

Sale la diapositiva de tres bloques con viñetas; sale *Cliente VIP* del cuerpo (el canónico es **cliente preferencial** desde v5.53); el cierre pasa a los 50 PV. Las nueve ciudades salen de FREQ_13, donde están verificadas. **Cuerpo 1.006 → 655 caracteres.**

**Disparadores: se sumaron dos, no cuatro.** Se probaron cuatro y la medición mostró dilución — el principal caía de 0.704 a 0.685 y una formulación dejaba de resolver. Recortados a *¿qué opciones tengo para registrarme?* y *no soy bueno con la tecnología, ¿cómo me registro?*, queda en **7 de 7**, con el principal en 0.686 y la formulación del temor tecnológico —la persona que el Director describió— pasando de no existir a **0.573**.

⚠️ **Nota de método:** al medir esto el agente aplicó el umbral equivocado (0.4, que es el del **clasificador de arsenal**) cuando la búsqueda de fragmentos usa **0.30**. Los dos umbrales existen y no son intercambiables; confundirlos hace declarar rota una recuperación que funciona.

143 fragmentos por tenant, idénticos · 0 hits del auditor · 42/42 en la batería.

### v5.75 — CTA_01 eliminada, y las otras cinco redundancias resultaron falsas (10 ago 2026)

Aplicando el criterio que quedó de la v5.74 —*la pregunta útil no es "¿dicen lo mismo?" sino "¿el vector los distingue?"*— se midieron las seis candidatas a eliminación. **La medición confirmó una.**

| Candidato | Gana sus propios disparadores | Veredicto |
|---|---|---|
| `FREQ_24` | 3/4 — 0.702 · 0.608 · 0.497 | conservar |
| `FREQ_15` | 3/3 — 0.587 · 0.475 · 0.553 | conservar |
| `CRED_04` | 1/3, pero su pregunta literal con **0.629** | conservar |
| `FREQ_17` | 2/3 — *"¿cómo me pagan las comisiones?"* con **0.656** | conservar |
| `CTA_01` | **0/4** | **eliminada** |

**CTA_01 no tenía territorio propio.** Sus cuatro disparadores llegaban ya a fragmentos que responden mejor: *me interesa, ¿cómo empiezo?* → **FREQ_03** (0.583, la canónica del *cómo se inicia*, con candado) · *¿qué hago ahora?* → EAM_01 · *quiero saber más* → STORY_01 · *¿cuál es el siguiente paso?* → ADV_ESC_02. **No hubo disparadores que mudar: ya estaban donde debían.** Competía con el nodo de cierre desviando a *"una conversación sin compromiso"* justo donde la persona pedía los niveles.

⚠️ **Las otras cuatro salen de la lista de eliminación y pasan a la de *revisar contenido*, que es otra cosa.** Los dictámenes anteriores —hechos por parecido de contenido, sin medir— estaban equivocados: `PERFIL_01`, que se daba como duplicado de `FREQ_15`, **no aparece ni en el top 2** de ninguno de sus disparadores; `WHY_04`, dado como duplicado de `FREQ_17`, aparece segundo en una sola consulta. Lo que sí es real en `CRED_04` es que **comparte cuerpo** con `OBJ_02` —la misma frase del producto físico—, y eso se arregla diferenciando los textos, no borrando el fragmento.

**De seis redundancias declaradas por lectura, la medición confirmó una.** Es el argumento más fuerte que ha producido este método hasta ahora.

600 caracteres fuera · 51 → 50 respuestas · 143 fragmentos por tenant, idénticos · 0 hits del auditor · 42/42 en la batería.

### v5.74 — FREQ_23 eliminada; FREQ_27 abre con el hecho, no con el reclamo (10 ago 2026)

El motivo terminó siendo distinto del que parecía, y el recorrido vale la pena registrarlo porque es un caso de manual.

**Primera lectura:** *"FREQ_27 ya contiene a FREQ_23, sobra"*. **Segunda:** *"no — son audiencias distintas: una pregunta neutro y la otra reclama, y responderle a la neutra con «tiene razón en que la TRM es más baja» le planta una objeción que no trajo"*. **La medición decidió, y contra las dos:**

```
NEUTRAS → FREQ_23    1 de 4
   "¿cuánto vale el dólar para mis pagos?"  → FREQ_27 0.575   ← disparador literal de FREQ_23
   "¿la tasa es de mercado?"                → FREQ_27 0.507   ← disparador literal de FREQ_23
   "¿a cómo me pagan el dólar?"             → FREQ_27 0.615
```

La distinción que se estaba defendiendo **ya estaba colapsada en la práctica**: tres de cada cuatro formulaciones neutras llegaban a FREQ_27, incluidos dos disparadores propios de FREQ_23. Y con eso, **el defecto de plantar la objeción ya estaba ocurriendo** — eliminar FREQ_23 solo lo llevaba de 3 de 4 a 4 de 4.

⚠️ **Por eso el arreglo real no era eliminar, era la apertura.** Ahora abre con el dato —*la tasa es fija: $4.500 COP por dólar, sin importar la TRM del día*— y el reencuadre viene después, sirviendo igual a quien reclama y a quien solo pregunta. **158 → 104 caracteres**, y desaparece la repetición de la cifra en dos párrafos seguidos.

⚠️ **Lo que se pierde es una ganancia.** El ejemplo de FREQ_23 ilustraba *"$1.000 USD en comisiones semanales → $4.500.000 COP"*: una cifra de ingreso semanal sin condicionar, y encima mostrando USD a un colombiano — justo lo que dispara el reclamo que este fragmento atiende.

**Resultado: 8 de 8 formulaciones llegan a FREQ_27, y las neutras SUBIERON** (0.575→0.584, 0.507→0.522, 0.615→0.630). Los reclamos bajan una pizca (0.659→0.643), lo esperable al retirar la frase que los reconocía, y siguen dominando.

1.103 caracteres fuera · 52 → 51 respuestas · 144 fragmentos por tenant, idénticos · 0 hits del auditor · 42/42 en la batería.

**Lección de método:** cuando dos fragmentos parecen redundantes, la pregunta útil no es *"¿dicen lo mismo?"* sino *"¿el vector los distingue?"*. Aquí la respuesta era que no, y eso cambió el diagnóstico completo.

### v5.73 — STORY_03 conserva "¿Le suena conocido?" (10 ago 2026)

Revertida del barrido de cierres, por decisión del Director y con dos razones que apuntan al mismo lado.

**La de oficio:** STORY_03 es el villano narrado en segunda persona. *"¿Le suena conocido?"* **invita a la persona a contar lo suyo**, que es exactamente lo que uno quiere después de narrar el villano — y lo que un *"¿le muestro…?"* cierra. El criterio general del barrido (una pregunta que proponga un paso) **aquí se cumple de otra forma: el paso es que la persona hable.** Por eso este sí/no no encuesta, abre.

**La medida:** el reemplazo le costaba su propio disparador. *"No me alcanza, siempre estoy en lo mismo"* pasaba a OBJ_01 por 0.002; al revertir vuelve a STORY_03 con **0.517**, y el fragmento pasa de tres a **cuatro de sus cinco disparadores** resolviendo bien.

⚠️ **Anotado sin medir:** *"trabajo mucho y no veo resultados"*, disparador de STORY_03, lo gana OBJ_01 con 0.523. No hay línea base previa de esa frase, así que no se puede afirmar si es de ahora o preexistente.

Es la única de las 20 que se revierte. 42/42 en la batería · 0 hits del auditor.

### v5.72 — La pregunta de cierre sale del candado (10 ago 2026)

Inquietud del Director, y resultó estructural: *"cuando la pregunta de cierre es una que ya se resolvió antes, el usuario lo siente como un error nuestro"*.

**Y con el candado puesto, el modelo no podía evitarlo aunque se diera cuenta** — la regla del `verbatim_lock` dice que manda sobre todo lo demás. Estaba en **13 de los 15 candados**, justo los de más tráfico. El caso demostrable: `WHY_01`, `WHY_02`, `FREQ_10` y `WHY_ROL_01` **ofrecían los cuatro lo mismo** (*cómo se gana*); quien recorriera dos recibía dos veces la misma oferta.

⚠️ **El candado protege el argumento, no la pregunta.** El cuerpo sigue bloqueado carácter por carácter — es lo calibrado y lo que no admite paráfrasis. La pregunta queda afuera como **valor por defecto**, y los dos system prompts (`nexus_main` v29.8, `queswa_whatsapp` v4.8) instruyen reemplazarla cuando ofrezca algo ya entregado.

⚠️ **Se le dio el mapa de destinos servibles**, para que "elegir el siguiente paso" sea escoger de una lista y no improvisar — que es exactamente como entró el trámite de sucesión inventado en FREQ_05: *de dónde sale la plata · los números del plan · el catálogo · qué hace usted en el día a día · las tres formas de empezar · cómo se comprueba la legalidad · qué trae cada paquete · cuánto ahorra un cliente preferencial*. Verificado que el último está servido con cifra exacta en CLIENTE_VIP_01.

⚠️ **El contrato de doble fuente cambia de igualdad a PREFIJO.** `respuestas-maestras.ts` conserva el texto **completo con su pregunta**, porque Camino A lo sirve directo y ahí no hay adaptación posible; el candado del arsenal es ahora su prefijo exacto. Verificado en los cinco — **no hizo falta tocar el módulo TS**. La verificación pasa de *"longitudes idénticas"* a *"la constante empieza con el candado, y lo que sobra es la pregunta"*.

**20 preguntas reescritas — 1.888 → 1.009 caracteres.** Diez pedían asentimiento sin proponer nada (*¿le da tranquilidad…?*, *¿le parece sólido…?*, *¿le hace sentido…?*); cinco prometían lo que ningún fragmento atiende (*cómo se ensambla en su caso*, *cómo se encienden esas tres piezas*); cuatro daban dos o tres salidas; y una —`FREQ_27`— ofrecía *una proyección de su ingreso recurrente*, que es promesa de ingreso. Todos los destinos verificados como contenido servido.

⚠️ **LECCIÓN — el vocabulario genérico en el cierre diluye el fragmento.** Medido: 25 de 27 consultas conservan ganador, y los dos cambios son empates de 0.002. Pero la causa es instructiva: los reemplazos usaron palabras de alta frecuencia en todos los arsenales (*ingreso*, *canal*, *ciclo*), y eso **acerca el fragmento al centro del corpus en vez de anclarlo a su propio territorio**. `WHY_03` terminó tirando hacia compensación por culpa de su propia pregunta de cierre. Al escribir un cierre conviene preferir la palabra que solo tiene sentido en ESA respuesta.

**Estado: 145 fragmentos por tenant, idénticos · 0 hits del auditor · 42/42 en la batería · prompts v29.8 y v4.8 desplegados con etiqueta nueva** (la anterior no cambiaba de número y el despliegue quedaba invisible en `leer-system-prompt.mjs`).

### v5.71 — FREQ_25 deja de afirmar algo incorrecto sobre el pago (10 ago 2026)

Lo que parecía una limpieza de jerga resultó ser un **error de mecánica**. FREQ_25 decía que el consumo de la familia *"fluye como CV hacia su Centro de Negocios de Cobro"* — como si cayera automáticamente en el lado que paga. No es así: dónde queda ubicado cada código lo define la **Colocación**, y el centro que paga es el de **menor volumen acumulado**, que lo determina el ciclo. Afirmarle a alguien cómo le van a pagar, y que no sea cierto, cuesta más que cualquier palabra mal elegida — y estaba en una respuesta de dinero.

⚠️ **El término se conserva donde sirve.** *Centro de Negocios de Cobro* no es jerga heredada: es **nuestro reemplazo de "pierna débil"**, y en `arsenal_compensacion` está definido y el lector ya tiene contexto. Verificado tras el cambio: sobrevive en COMP_BIN_08 y COMP_BIN_11, cero en primer contacto. Lo que no tenía sentido era usarlo donde alguien pregunta si el café de su esposa cuenta.

Salen también *CV*, *volumen comisional*, *bajo su patrocinio*, y el marco del **gasto del hogar** —retirado el 8 ago— que seguía vivo aquí.

**FREQ_26** pasa de lista con viñetas y rótulos en negrita —que convierten el chat en una diapositiva— a prosa de cuatro frases. Pierde los nombres legales completos de los fundadores, que en una respuesta operativa suenan a escritura pública.

**Los dos cierres salen de la auditoría de los 19.** El de FREQ_25 pedía *"explorar cómo se planifica una expansión familiar como punto de anclaje inicial"* y ahora lleva a **FREQ_24** (cómo se inscribe un código); el de FREQ_26 preguntaba si le interesa *"ver cómo Queswa absorbe el 90%…"* y ahora lleva a **EAM_01**, con candado.

**Medición — y cierra un pendiente del barrido anterior.** Los dos cambios de ganador son **mejoras**:

| Consulta | Antes | Ahora |
|---|---|---|
| *"¿el consumo de mi hogar cuenta?"* | FREQ_09 · 0.502 | **FREQ_25 · 0.570** |
| *"¿mi esposa puede comprar bajo mi código?"* | CLIENTE_VIP_01 · 0.496 | **FREQ_25 · 0.523** |

La primera era el empate de 0.001 que dejamos sin tocar en el barrido de vocabulario, con el criterio de que empujar un embedding para ganarle a la propia prueba es afinar contra el examen. Se resolvió sola **al arreglar el fragmento**, que era el diagnóstico correcto.

668 → 521 y 1.575 → 1.267 caracteres · 145 fragmentos por tenant, idénticos · 0 hits del auditor · 42/42 en la batería, en los dos tenants.

### v5.69 — Dos eliminadas, dos corregidas, y una lección de despliegue (9 ago 2026)

Auditoría de redundancia pedida por el Director antes de subir el tráfico. Se separó lo que **produce una respuesta mala** de lo que solo produce una respuesta **redundante**, y solo se tocó lo primero: la víspera de multiplicar el tráfico por 25 no es el momento de mover seis fragmentos que funcionan.

**Antes de borrar se midió quién hereda la pregunta**, y la medición cambió el plan en dos de cuatro casos:

| Candidata | Hereda | Decisión |
|---|---|---|
| `FREQ_19` | `DIASPORA_01` 0.572 / 0.471 | ✅ eliminada |
| `CRED_03` | `ADV_OBJ_01` 0.496 · `FREQ_07` 0.481 | ✅ eliminada |
| `CRED_02` | `EMPRESA_DIGITAL_01` 0.481 ⚠️ | ❌ **editada**, no eliminada — lo que heredaba explica qué es un negocio digital, no cuántos años lleva la empresa |
| `FREQ_17` | `COMP_GEN5_01` 0.522 ⚠️ | ❌ **editada** — habría mandado *"¿cómo me pagan?"* a las tablas del plan en vez de al *cada viernes en su cuenta* |

**`FREQ_19` no era redundancia, era contradicción.** Sobre qué pasa al mudarse de país decía que el negocio se actualiza al país nuevo; `DIASPORA_01` dice que **se ancla al país de registro**. La respuesta dependía del azar del vector, en la pregunta que un migrante sí verifica. Manda DIASPORA_01, que es la doctrina confirmada por el Director.

**`CRED_03` se eliminó porque su premisa dejó de ser cierta.** Construía la prueba sobre cómo había llegado el prospecto — sin que nadie lo contactara. El tráfico de esta fase llega **porque un socio le escribe por WhatsApp**, así que la respuesta le afirmaba a la persona algo que ella sabe que no ocurrió, justo donde se pide confianza. La prueba que sí se sostiene —quienes construyeron la herramienta primero construyeron el negocio con ella— ya vivía en `CRED_01`.

**Los disparadores se mudaron, y se verificó que llegaran:** DIASPORA_01 suma *qué pasa si me mudo de país · me voy a vivir a otro país · el negocio se va conmigo* (medido después: 0.572 y **0.537**, mejor que el 0.471 de antes de la mudanza); CRED_01 suma *¿esto realmente funciona? · ¿hay pruebas? · ¿esto sí sirve?*.

**Las dos ediciones quirúrgicas.** `CRED_02` cambia una afirmación sobre la estructura financiera del fabricante —que no podemos sustentar si la piden, del mismo tipo que la retirada en v5.55— por lo verificable, y pierde la negación final que introducía el escenario que quería descartar; de paso el fabricante se nombra por su nombre. Su recuperación subió de competir a 0.481 a ganar con **0.593**. `FREQ_17` deja de enumerar monedas: listarlas le mostraba dólares a un colombiano, que es lo que dispara el reclamo de la tasa atendido por FREQ_27. Ahora gana su propia pregunta con **0.675**.

⚠️ **LA LECCIÓN CARA — borrar en Supabase sin borrar en el `.txt` no sobrevive un despliegue.** `CIERRE_03` y `CIERRE_04` se habían borrado de la base ese mismo día; al re-fragmentar, **el fragmentador los recreó** desde el archivo fuente, con sus enlaces `wa.me` incluidos. Ahora el bloque completo salió del `.txt` y en su lugar queda una nota explicando por qué no debe volver: ese texto es de la máquina de estados de la **web**, el motor ya lo dicta desde `getCierreEstado4()`, y en WhatsApp entregar un `wa.me` a quien ya escribe desde WhatsApp es un círculo — ese cierre lo maneja `wa-radicacion.ts`.

**Estado: 57 → 52 respuestas · 52 fragmentos por tenant, iguales · 0 hits del auditor · 0 fragmentos con `wa.me` · 42/42 en la batería del clasificador, en los dos tenants.**

**Sobre las cabeceras —medido, y va contra la intuición.** El Director notó que se ven exageradas y preguntó si estorban. Son el **39% del corpus indexado**, y las respuestas más trabajadas son las que más cargan: WHY_03 tiene 2.001 caracteres de cabecera para 697 de respuesta (2,9×), WHY_02 2,1×, EAM_01 1,9×; las que nadie ha tocado van en 0,1×. Pero re-embeber los 54 fragmentos **sin** cabecera y volver a medir da: **mejora 0 · empeora 3 · igual 11**, con caídas de hasta 0.107 (*"¿cómo se inicia?"*, que baja del puesto 1 al 3) y 0.062 (*"¿es esto legal?"*). La cabecera trae el vocabulario que la pregunta del prospecto también usa, así que **hace al fragmento encontrable**. No se tocan. Si algún día pesan, lo que se recorta es la parte histórica, no la que describe el concepto.

**Queda para la sesión con calma:** seis redundancias que no producen respuestas malas (`FREQ_23` contenida en FREQ_27 · `CRED_04` casi literal a OBJ_02 · `FREQ_15` que PERFIL_01 dice en su primera línea · `CTA_01` compitiendo con FREQ_03 · `FREQ_24` repartida en tres · `FREQ_04_PUENTE`, que además nunca se indexó), más los 19 cierres de la auditoría de preguntas finales.

### v5.68 — Candado en FREQ_13 y FREQ_08, y la causa real estaba en el enrutamiento (9 ago 2026)

Salió de la prueba de las seis preguntas en el canal, la primera antes de subir el tráfico de 4 a 50–100 personas. **Pasaron 2 de 6.** El diagnóstico obligó a mirar el motor, no el copy.

**Lo primero: la prueba se corrió sobre un número contaminado.** Entró por `wa_573203415438` —el número personal del Director—, que ya tenía 17 turnos desde el 8 ago. Dos consecuencias que invalidan parte de lo medido:

- El nodo 1.5 del webhook solo dispara `if (!existingProspect)`, así que **`construirApertura()` nunca corrió** y el modelo improvisó el saludo. El recorrido real de un prospecto nuevo —apertura dictada + tres botones— quedó **sin probar**.
- La respuesta 1 se leyó a las 20:41; el clon de v5.67 al tenant `whatsapp` entró a las 20:51. La cifra vieja de países que apareció ahí es un **falso negativo**: se corrigió sola diez minutos después.

**La causa de las tres fallas reales no era el arsenal.** El clasificador de `route.ts` corre **antes** que Voyage y lo cortocircuita: el vector solo opina si ningún regex dispara. Medido con Voyage sobre el corpus del tenant `whatsapp`, el fragmento correcto gana con holgura en los tres casos — **FREQ_13 0.493 · FREQ_03 0.618 · FREQ_08 0.539**, todos sobre el umbral de 0.4. Nunca fueron candidatos:

| Pregunta | Enrutaba a | Por qué |
|---|---|---|
| ¿Esto es una pirámide? | `arsenal_avanzado` | `/es.*pirámide/i` vivía en `patrones_manejo`, y **`esManejo` VETA a `esInicial`** en el retorno |
| ¿Cuánto cuesta empezar? | `arsenal_compensacion` | `empezar` estaba dentro de tres regex de precio; disparaba el pin de cifras GEN5 |
| ¿Hay capacitación? | `null` → vector | Sin regex; el vector tampoco pudo (ver abajo) |

⚠️ **HALLAZGO MAYOR — el clasificador vectorial no puede devolver `arsenal_inicial`, para ninguna consulta.** `clasificarDocumentoVectorial()` compara contra los documentos **padre** vía `getDocumentsWithEmbeddings()`, y el padre de `arsenal_inicial` es **el único de los cinco sin `embedding_512`** en la base, en los dos tenants. Carga 3 documentos, no 4. Con 124.017 caracteres es también el más grande con diferencia (el resto va de 20K a 54K), que es la explicación probable de que el embedding nunca se generara. Consecuencia operativa: **todo lo que deba llegar al arsenal principal entra por patrón; el vector no es red de respaldo, es un camino cerrado.** El `FIX 2026-07-09` de `INVERSION_MARKETING_01` ya había chocado con la misma pared y la parchó con regex sin nombrar la causa.

**La corrección de fondo se hizo el mismo día**, con el Director decidiendo postergar los contactos antes que salir con esto a medias. `clasificarDocumentoVectorial()` pasa a clasificar sobre **fragmentos** y a mapear el ganador a su arsenal padre por prefijo más largo, con alcance por tenant (`getArsenalFragments()` no filtra por tenant, así que sin eso una consulta de creatuactivo competía contra los fragmentos de ganocafe y marca personal). Se midieron **top-1 contra voto entre los primeros 3 y 5: votar EMPEORA** (24 aciertos contra 22 y 21) — el fragmento correcto gana limpio, pero sus vecinos suelen ser de otro arsenal y diluyen el voto. Umbral sin cambio en 0.40.

**Y `patrones_manejo` quedó vacío a propósito.** Enrutaba a `arsenal_avanzado` por la consolidación de los arsenales `manejo` y `cierre`, pero 7 de sus 9 destinos viven hoy en `arsenal_inicial` (OBJ_01, PERFIL_01, FREQ_18, FREQ_17, FREQ_19, FREQ_08, FREQ_13/NET_01). Hacía daño doble: enrutaba mal **y** `esManejo` VETA a `esInicial` en el retorno, así que esas preguntas no podían llegar a inicial ni aunque `patrones_inicial` las reconociera. Medido: con el array 30/42, sin él 37/42. ⚠️ `patrones_cierre` **sí hace trabajo útil y se conserva** — quitarlo baja a 32/42; solo se le sumó a `patrones_compensacion` la nomenclatura del plan (*binario · GCV · CV · PV · volumen comisional*), que vivía solo allá y terminaba en avanzado cuando sus respuestas están en compensación.

Marcador final, **42/42 en los dos tenants, 0 `null`**, con `node scripts/benchmark-clasificador.mjs`. Dos de las 42 no llevan expectativa porque el clasificador nunca las ve: el chip 1 lo intercepta Camino A y *"quiero iniciar"* lo intercepta `wa-radicacion`. Y una etiqueta se corrigió **a favor del motor**: *"¿puedo pausar?"* iba a `arsenal_avanzado` y yo lo daba por error, hasta ver que `ADV_TECH_01` se titula exactamente *"¿Puedo pausar mi negocio si me enfermo o viajo?"*.

**Lo que sí se cambió, en `route.ts`:** `empezar` sale de `patrones_compensacion` y de las dos entradas de `patrones_paquetes`; `/es.*pirámide/i` sale de `patrones_manejo`; y `patrones_inicial` suma pirámide/esquema piramidal, cuánto cuesta empezar, y capacitación/formación/entrenamiento/me enseñan. Verificado con una simulación del orden de prioridades sobre los arrays reales del archivo: **6 de 6 enrutan a `arsenal_inicial`, 0 regresiones** en paquetes, GEN5, catálogo, 12 niveles y "cómo funciona el negocio".

**En el arsenal:** FREQ_13 y FREQ_08 pasan a `<verbatim_lock>`. Las dos se entregaban parafraseadas y los hechos institucionales **largos** —el número de la ley, las nueve ciudades, el gremio, el nombre de la sección de formación— se normalizaban hacia formulaciones de manual que ningún arsenal contiene. Mismo comportamiento que el candado erradicó en `catalogo_productos` v7.2 con los nombres de producto. El texto no cambia una palabra; sale el rótulo *Pregunta de seguimiento* de FREQ_13, que dentro de un candado se imprimiría literal al prospecto. 1.865 → 1.869 y 2.106 → 2.139 caracteres (solo las etiquetas). El prompt `queswa_whatsapp` v4.7 ya trae la regla del candado, verificado antes de aplicarlo.

**`CIERRE_03` y `CIERRE_04` retirados del tenant `whatsapp`** — texto de la FSM web con `wa.me/573206805737` incrustado y el rótulo *Equipo Directivo*, que el barrido de v5.59 no alcanzó. ⚠️ **Divergencia deliberada entre tenants: 56 fragmentos en `creatuactivo_marketing`, 54 en `whatsapp`.** No es un despliegue a medias — no re-clonar. ⚠️ **Y es insuficiente por sí sola:** `getArsenalFragments()` carga fragmentos **sin filtro de tenant** y filtra después por prefijo de `category`, así que la copia de `creatuactivo_marketing` sigue siendo candidata en una conversación de WhatsApp. Retirarlas de los dos tenants queda pendiente de decisión del Director.

**Pendientes anotados:** `FREQ_04_PUENTE` está en el `.txt` y **nunca se indexó** (56 fragmentos para 57 respuestas) · el padre `arsenal_inicial` se titula *"Arsenal Inicial vunknown PEAJE"*, señal de que `deploy-arsenal-inicial.mjs` no parsea la versión · `getDocumentsWithEmbeddings()` tiene `tenant_id='creatuactivo_marketing'` **hardcodeado**.

### v5.34 — Barrido pregunta única + bautizo empresarial (7 ago 2026)

Barrido transversal aprobado por el Director (afectó también avanzado v12.6, compensación v7.4, 12-niveles v5.2, catálogo v7.3). Tres frentes:

1. **Pregunta única (27 reescritas en total; 20 aquí).** Toda pregunta de cierre con dos salidas ("¿le muestro A, o B?") pasó a UNA — el lector retiene la última opción, responde "sí" pensando en la otra, y repreguntar convierte el avance en trámite. La pregunta ahora **propone la continuación natural de lo explicado**, no encuesta. Incluye 5 locks sin sync TS (WHY_01, ACTIVACION_01, FREQ_04, FREQ_04_PUENTE, CLIENTE_VIP_01). FREQ_15 además dejó de preguntar cuánto tiempo tiene (plantaba "esto es más trabajo" — [[feedback_nunca_preguntar_tiempo_disponible]]) → ofrece mostrar un día normal.
2. **Bautizo empresarial** ([[feedback_vocabulario_empresarial]]): quienes componen la estructura → **clientes · socios** (FREQ_01/06/10/11/13/14/21, CRED_02/04, EAM_02, NET_01). Excepciones intactas: a quién atiende Queswa, consumo de mercado, villano narrado, disparadores con las palabras del prospecto.
3. **Negaciones que invocaban el fantasma:** FREQ_11 ("¿cómo se genera el dinero?") decía *"La empresa no le paga por meter personas"* ante alguien que NO mencionó pirámides → ahora afirma: *"le paga por una sola cosa: el producto que se mueve"*. FREQ_13/FREQ_20 conservan su negación porque ahí el prospecto SÍ trajo la pregunta. FREQ_02 reescrita completa: "personas" → **interesados**, "la empresa digital ya está armada" → "el negocio ya está armado".

**Del deploy:** se reparó el fragmentador (`'catalogo_productos'` llevaba tiempo pegado DENTRO de un comentario del array → el catálogo no se re-fragmentaba; y el regex no aceptaba `PROD_OVERVIEW`, que solo existía por un insert manual — ahora ambos son reproducibles). El padre de `arsenal_avanzado` tenía `is_fragment: true` en metadata (habría contaminado `match_fragments_512` con 20K chars) → corregido. Ambos tenants quedaron idénticos: 59+18+38+13+24 = 152 fragments.

### v5.33 — WHY_04: la respuesta del dinero tiene candado (7 ago 2026)

**El problema:** la mejor explicación del dinero que teníamos vivía **hardcodeada en `wa-apertura.ts`** y solo se alcanzaba tocando el botón de la apertura — un botón que aparece una vez, en el primer mensaje. Quien escribiera *"¿de dónde sale la plata?"* con sus palabras nunca la veía: la búsqueda lo mandaba a WHY_02 o a un FREQ. Ahora es **WHY_04**, con los dos caminos (chip/regex → `MASTER_DINERO_01`, y vector search → fragmento con `<verbatim_lock>`).

**Y el problema que destapó:** al reescribir WHY_02 (v5.32) las dos respuestas quedaron casi idénticas — *"usted arma un canal de distribución y lo dirige desde el celular: ni inventario, ni entregas"* contra *"usted dirige su propio canal de distribución desde el celular, sin comprar inventario ni entregar pedidos"*, más Gano/30 años/70 países, más el porcentaje, más el viernes, más el café que se acaba. Son los dos botones que más se tocan; quien toca los dos leía lo mismo dos veces.

**División de trabajo, ahora explícita en ambos [Concepto Nuclear]:** WHY_02 explica el **modelo** (apalancamiento · ecuación · ciclo · reparto del trabajo). WHY_04 responde la **transacción** (qué se vende, a quién, quién paga, cuándo llega). Por eso WHY_02 dice "el producto que se mueve por su canal" sin desglosar: el desglose *al detal / paquetes empresariales* vive en WHY_04 — y ahí gana precisión, porque ahora dice **a quién** se le vende cada uno (a quien solo quiere consumirlo · a quien arranca su propio canal).

Dos correcciones doctrinales en el texto:
- **Gano Excel va al final y como quien CONSIGNA, no como la fuente.** El dinero sale del producto que se vende por el canal del prospecto; invertir ese orden dispara el fantasma del multinivel ([[feedback_gano_respaldo_no_titular]]).
- **Fuera *"No es humo en la nube"***: violaba nuestra propia regla de que el candado de confianza **se afirma, nunca se niega** — nombrar el elefante lo invoca. Lo reemplaza el ancla física: *"Producto que sale de una fábrica y llega a una dirección; plata que sale de una empresa de 30 años y llega a su banco."*

⚠️ La regex `RE_DE_DONDE_SALE_EL_DINERO` **no captura "cómo se gana" a secas** a propósito: esa es la pregunta por las cifras del plan y le corresponde a `arsenal_compensacion`.

### v5.32 — WHY_02 como ecuación (6 ago 2026)

Sesión Director + Gemini sobre el transcript real del canal. **De 1.353 a 921 caracteres**: dos mensajes en vez de tres, con la pregunta a la vista. Sincronizado carácter por carácter con `MASTER_WHY_02`; purgado, re-embebido y clonado al tenant whatsapp.

Seis decisiones, en orden de importancia:

1. **El mecanismo es un sustantivo, no una categoría.** *"El producto que se mueve por su canal"*, no *"las ventas"*. "Ventas" obliga al prospecto a imaginarse **a él vendiendo** justo en el párrafo donde está midiendo si esto es para él. No niega que haya venta (eso sería mentir); el desglose *"producto al detal o paquetes empresariales"* vive en la respuesta hermana del botón "De dónde sale el dinero" — repetirlo aquí interrumpe la ecuación.
2. **La recompra es un ciclo con la cadencia del villano invertida.** *"Se consume, se acaba, se vuelve a pedir"* contra *"trabajar, pagar cuentas y repetir"* (STORY_03): tres tiempos, misma métrica, sentido contrario. Impersonal a propósito — el producto hace el ciclo, no la gente (ver [[feedback_ejemplos_compras_no_personas]]).
3. **Dos regresiones retiradas de la misma oración:** *"deja de depender de sus horas"* (al latino trabajar no le duele — el villano es la dependencia, ver [[feedback_horas_no_son_el_villano]]) y *"cuántas personas ya están consumiendo"* (contaba cabezas).
4. **El viernes se movió al cierre.** Arriba solo informaba; al final, después de "compartir", es la **recompensa de haber compartido**. La cuenta bancaria sigue siendo el candado anti-nube, ahora en el remate.
5. **Sin meta-frase de apertura.** *"Le respondo con el dinero primero, que es lo que uno de verdad se está preguntando"* le avisaba al prospecto que le íbamos a manejar la conversación. El dinero sigue llegando en el segundo párrafo, sin anunciarlo. Abre con saludo: un texto que entra en frío se lee como manual.
6. **Elevación por apalancamiento, no por adjetivos:** *"Usted no arranca desde cero: se apoya en una operación de 30 años que ya funciona en 70 países"*. Y el cierre cambia el vacío *"lo suyo es dirigir"* por **dos verbos contables** — el alivio viene de poder contar lo que queda por hacer.

⚠️ Efecto colateral aceptado: la bienvenida humana (*"recibir al que ya dijo que sí"*) sale de WHY_02 y queda solo en EAM_01, que es donde vive el día a día.

### v5.31 — EAM_01 en formato WhatsApp (6 ago 2026)

Decisión del Director tras auditar la primera conversación real por el canal: **la mayor parte de la comunicación es por WhatsApp**, y el orbe del sitio se va a reemplazar por WhatsApp, así que **las respuestas se calibran para WhatsApp en todas partes**. La excepción es el Dashboard (`queswa.app`), donde sí se quieren respuestas largas porque es el espacio de formación de los empresarios — y no le afecta: tiene tenant propio (`dashboard`, con `arsenal_cierre` + `arsenal_manejo`) y no lee `arsenal_inicial`.

**EAM_01**: de 1.350 a **818 caracteres**. Los tres movimientos pasan a nombrarse por el Tridente —**Comparte · Recibe · Multiplica**— en vez de "Usted comparte / Yo me encargo del resto / Usted pone lo humano". El tercero **no existía**: la respuesta describía dos movimientos del héroe y uno de Queswa, y la Multiplicación —el 3er Comando— quedaba fuera de la única respuesta que explica el día a día. Se retira además *"le llega la misma empresa digital"* (bautizo diferido a la Academia, ver [[feedback_bautizo_empresa_digital_diferido]]) → *"recibe lo mismo que usted tiene, ya montado"*. Sincronizado carácter por carácter con `MASTER_EAM_01`; fragmento purgado, re-embebido y re-clonado al tenant whatsapp.

⚠️ El formato Markdown ya **no se instruye, se traduce**: `src/lib/wa-formato.ts` convierte tablas, `**` y viñetas en la capa de canal. Los arsenales pueden seguir escribiéndose en Markdown.

### v5.30 — Método renombrado en el encabezado (2 ago 2026)

Línea Estrategia del doc padre: "(Comando Expandir · Activar · Multiplicación)" → **"(Compartir · Recibir · Multiplicar)"** — propagación del rename de servilleta v6.5. Solo doc padre (ningún fragmento contenía los nombres viejos; EAM_01 ya narraba los movimientos sin nombres). Padre re-desplegado + re-clonado al tenant whatsapp.

### v5.29 — Barrido del villano viejo (2 ago 2026)

Cierre de los pendientes del `docs/handoff/queswa/HANDOFF_LEXICO_MOTOR_AGO2026.md` §3.2 y §3.3. (1) **WHY_02**: *"cuánta gente ya está consumiendo"* → **"cuántas personas ya están consumiendo"** (registro vetado, ver [[feedback_evitar_gente_despectivo]]; se coló en la redacción del 31 jul y llegó a producción). El `<verbatim_lock>` pasa de 1349 a 1354 chars, sincronizado carácter por carácter con `MASTER_WHY_02` en `respuestas-maestras.ts`. (2) **STORY_01**: retirada la etiqueta *"un sistema diseñado para la asfixia mensual, no para construir verdadera soberanía financiera"* — villano etiquetado + "asfixia mensual" no es universal + "soberanía financiera" fuera del lema. Ahora narrado con el trancón 1 (*"la plata llegaba y al día siguiente ya tenía dueño"*) y el ancla del patrimonio concreto (*"nada de eso dejaba algo construido a su nombre"*). (3) Barrido verificado en `arsenal_avanzado`, `arsenal_12_niveles`, `arsenal_compensacion` y `catalogo_productos`: sin más ocurrencias de "mejores años", "consecuencia matemática" o "asfixia" de cara al prospecto. Sincroniza con system prompt **v29.4**.

### v5.28 — Lenguaje concreto: WHY_01, WHY_02 y EMPRESA_DIGITAL_01 (31 jul 2026)

Origen: dato de campo del Director tras dos meses de conversaciones 1-a-1 — *"nadie parece entender el concepto empresa digital, nadie me ha dicho sí wooow"*. Tres pasadas de investigación independientes (dos Gemini, una Claude Code) coincidieron: la categoría es abstracta y el prospecto rellena el vacío con pirámides, cripto o cursos — la misma causa por la que el propio modelo alucinaba infoproductos.

(1) **WHY_02** (>50% de las primeras preguntas) ahora dice **de dónde sale la plata en el segundo párrafo** — ventas de producto y de paquetes empresariales → un porcentaje → cuenta bancaria cada viernes — y explica la recurrencia con el café que se acaba. La arquitectura baja al final, reducida a **dos fuerzas** (quien fabrica · quien atiende); el método pasa a EAM_01. Se retiran la apertura por apalancamiento, la definición de "empresa digital", la analogía Amazon/MercadoLibre y la figura del "puente".
(2) **WHY_01** responde *qué hacemos* con sustantivos concretos (negocio de distribución de café y suplementos · celular · inteligencia artificial) y el *por qué ahora* en clave de lo que cambió en el mundo, no de lo que anda mal en la vida del prospecto. Se retira el diagnóstico "un sistema que le toma sus mejores años y su salud" (victimiza, roza retórica ideológica, activa reactancia). **"Empresa de tecnología" se conserva** deliberadamente contra la propuesta de cambiarla por "ecosistema/plataforma": es la palabra llana, la misma que usó Nubank ("somos una empresa de tecnología… no un banco").
(3) **EMPRESA_DIGITAL_01** abría con *"funciona sobre internet, **no sobre activos físicos**"*, que contradice de frente el candado de confianza de WHY_02 y ubica el negocio del lado de "la nube" — el patrón que el prospecto reconoce como fraude. Ahora aterriza: lo digital es la forma de dirigirlo; lo que se mueve es físico. El candado **se afirma, nunca se niega**.
(4) **El bautizo de la categoría sale del primer contacto.** Las categorías se ganan, no se anuncian: Nubank nunca le pidió a un cliente entender "neobanco" — el término lo pusieron los analistas años después. "Empresa digital" sigue vivo a nivel de marca, manifiesto y flujo de cierre.

57 fragments. Desplegado + re-fragmentado (Voyage) + purgado y clonado al tenant whatsapp. Sincroniza con system prompt **v29.3**. Base: `docs/handoff/negocio/HANDOFF_HOOK_Y_LENGUAJE_CONCRETO_JUL2026.md` + `docs/investigaciones/posicionamiento-categoria/`.

### v5.27 — Cliente Preferencial: rename + fragmento de cara al cliente (26 jul 2026)

(1) **"Consumidor VIP" → "Cliente VIP"** en todo el arsenal (24 ocurrencias) + `arsenal_compensacion` — decisión Luis: *cliente* es mejor que *consumidor*. "Cliente Preferencial" queda como sinónimo pleno, declarado en FREQ_22 y en los triggers. (2) **Fragmento nuevo CLIENTE_VIP_01** (`<verbatim_lock>`, tras FREQ_22): responde *"yo solo quiero el producto, no el negocio"* **de cara al cliente**, con cifras — precio sugerido $147.900 vs $110.900 de distribuidor = $37.000 por caja, 25% de ahorro, ~$1.776.000 al año para quien toma un café diario; acceso con compra inicial de 50 PV acompañada por el patrocinador; sin cuota mensual ni obligación de mover producto. Cierra dos huecos: el 25% no existía en ningún fragmento, y FREQ_22 respondía esa pregunta **desde el ángulo del Propietario** ("usted percibe regalías por el consumo de cada Cliente VIP") — al prospecto que preguntaba por el precio se le explicaba cómo otro gana con él.

### v5.26 — INVERSION_MARKETING_01 (9 jul 2026)

Fragmento nuevo para *"me dijeron que me pueden ayudar con marketing / invierten en marketing para armar la estructura"*. Cubre una oferta 1-a-1 no pública (Luis apoya con marketing casos puntuales para acelerar uno de sus dos lados de estructura): Queswa **confirma que existe** sin explicar mecánica, cifras ni por qué es selectiva, y remite al equipo de creatuactivo.com. Cierra el hueco donde la consulta caía en FREQ_03/FREQ_04 por colisión semántica con "inversión" y el modelo llegó a **negar que la oferta existiera**. `<verbatim_lock>`, tras FREQ_02. Ver [[project_inversion_marketing_selectiva]].

### v5.25 — Historia de la mesa + resolver de raíz (4 jul 2026)

Cobertura para las 2 historias de Instagram que promueven el reel Home (auditoría anti-alucinación — el CTA de ambas es "pregúntele a Queswa"). (1) **STORY_02**: la historia de la mesa en dos patas (evento de liderazgo en Mocoa, ~300 personas) — canónica y atribuida a Luis, con instrucción de NO inventar detalles adicionales; puentea al "¿cómo lo armo? ¿qué piezas necesito?" → las 3 cosas. (2) **FREQ_28**: "resolver el tema financiero de raíz" = estructura (ingresos que no dependen de su presencia), no acumulación ni paños de agua tibia; mapea "ideas y herramientas exactas" a fabricante/plataforma/método; **GUARD diciembre**: la "meta a diciembre" es meta personal de Luis — NO existe fecha de lanzamiento/cierre (cupos, no calendario), NUNCA mencionar fecha. 53→55 fragments; clonado al tenant whatsapp (solo inserción de categorías nuevas, sin purga).

### v5.24 — Tríada sin pronombre ambiguo (3 jul 2026)

WHY_02: "la idea es simple" → "la regla es sencilla"; "Alguien **la** fabrica / Algo **la** atiende" → **"Alguien fabrica / Una plataforma atiende a las personas"** (el pronombre era ambiguo — nadie "fabrica" una empresa; "una plataforma" mapea limpio con Queswa). Sync char-by-char con `MASTER_WHY_02`. Desplegado + re-fragmentado + clonado a whatsapp, incluyendo todo lo pendiente desde v5.20. *(Marco retirado en v5.28.)*

### v5.23 — WHY_02 a primeros principios + bisagra "se usa, no se entra" (30 jun 2026)

"Tres fuerzas que trabajan a su favor" → primeros principios en columna (*"tres cosas tienen que ser ciertas…"*, apilado con líneas en blanco porque el widget usa ReactMarkdown+remarkGfm y colapsa el salto simple). Bisagra **"Usted no entra a Gano Excel; Gano Excel trabaja para usted"**. Cierre "el trabajo pesado corre por cuenta de sus socios" → "Lo pesado ya está resuelto" ("sus socios" como sujeto suelto lee MLM). Labels "socio de infraestructura/de tecnología" → **"socio logístico y financiero / socio digital"**. WHY_01: "le entregamos el control" → "usted toma el control" (voz fundador). Ver [[feedback_gano_socio_primeros_principios]]. *(La tríada se retira como apertura canónica en v5.28.)*

### v5.22 — WHY_01 por ritmo (Puig) + purga del aforismo "Usted no explica" (29 jun 2026)

WHY_01: apertura que responde "qué es" (definición Waze), viñetas → prosa enumerada, sin guiones de freno. **Aforismo "Usted no explica — Queswa explica" retirado de TODA superficie viva** (arsenales, system prompt, home, servilleta); slot EXPANDIR → "Usted comparte; su alcance se vuelve masivo". Ver [[feedback_usted_no_explica_retirar]].

### v5.21 — WHY_02 por ritmo (Puig) desde el guion del reel Home (29 jun 2026)

Narrativa fluida en prosa enumerada, apertura cálida, apalancamiento como concepto-ancla, promesa completa "explico, atiendo y maduro". Retirados: el aforismo "Usted no explica" (al latino le gusta hablar), "a su escala", y la línea del ingreso "consumo se repite… recibe una parte" (se adelantaba al CTA de números y rozaba el fantasma MLM). Doctrina: [[feedback_ritmo_narrativo_puig]].

### v5.20 — Reframe socios / tres fuerzas estratégicas (28 jun 2026)

"Tres pilares / tres partes" → **tres fuerzas que trabajan para usted**, con dirección del poder explícita ("de su lado", "a su favor") → resuelve el colapso "¡ahh, es meterse a Gano!". Gano y Queswa pasan a **socio logístico y financiero** / **socio digital**. "Sistema" → "puente" en WHY_02 (el villano no se reusa en positivo). Barrido de TODOS los "(el Pilar 1/2)" residuales en CRED/FREQ/OBJ/VOICE — cero "Pilar" de cara al prospecto (decisión Director 28 jun: socios reemplaza pilares aunque tenga toque MLM, excepción aceptada). "Ingresos recurrentes" → "ingresos una y otra vez" (test abuela).

### v5.19 — Promesa Queswa: "guía" → "madura" (25 jun 2026)

WHY_01/WHY_02 + EAM_01 → *"madura en cada interesado la decisión de avanzar"*: el objeto es **la decisión**, no la persona → activo sin presionar. **Regla del espejo:** en CTA o interpelación al lector NO se usa verbo sobre *su* decisión (expone la persuasión); el verbo solo describe lo que Queswa hace con los prospectos del usuario. La calidez humana conserva "acompaña". Ver [[feedback_promesa_canonica_queswa]].

### v5.18 — EMPRESA_DIGITAL_01 a Camino A + "sistema" → "puente" (23 jun 2026)

Bug de recuperación: *"¿qué es una empresa digital?"* traía WHY_01 por similitud vectorial y el modelo sintetizaba pilares. Se sirve verbatim por **Camino A** (regex en `respuestas-maestras.ts`, tras el match exacto de chips) → $0 tokens. "Sistema" evitado en positivo por ser el villano.

### v5.17 — Fragmento EMPRESA_DIGITAL_01 + WHY_01 pulido (22 jun 2026)

EMPRESA_DIGITAL_01 responde la pregunta directa que el encuadre "empresa digital" dispara, con definición accesible y puente a "en el caso de CreaTuActivo". WHY_01: "monetiza" → "produce ingresos de", "protocolo paso a paso" → "paso a paso exacto", retirado el rótulo clínico "Pregunta de seguimiento". *(Ambos reescritos en v5.28.)*

### v5.16 — WHY_02 + EAM_01 al norte "empresa digital" + chips nuevos (22 jun 2026)

Chips 1 y 2 reescritos para empatizar con el pensamiento real: *"¿Y esto cómo funciona, exactamente?"* · *"¿Cómo lo haría yo? ¿Qué hago en el día a día?"* (sincronizados en `queswa-greeting.ts` + `respuestas-maestras.ts`). WHY_02 presenta los 3 pilares como **alivio** y nombra a Gano con orgullo (respaldo, **NUNCA titular del ingreso** — retirada la cláusula "ingresos cada vez que consumen productos Gano Excel"). EAM_01 alivia los miedos del "qué hago": minutos, no vender, no andar detrás de nadie, no responder a medianoche.

### v5.15 — Calidez en Activar + diagnóstico retirado (jun 2026)

"Usted revisa / da el sí" → *"cuando alguien ya decidió, usted lo recibe — la calidez que solo un humano puede dar"* (nadie audita). **CTA_01** deja de ofrecer el Diagnóstico de 5 Días → "una conversación sin compromiso, de persona a persona" (la Home lo desconectó como gancho).

### v5.14 — ACTIVACION_01 (19 jun 2026)

Fragmento nuevo para *"cómo se activa mi empresa digital"*: proceso de arranque concreto en `<verbatim_lock>` — capitalización → paquete en oficina Gano o a domicilio → formulario sencillo con cuenta bancaria → Centro de Mando activo de inmediato → acompañamiento del equipo por llamada. Cierra el vacío donde el modelo improvisaba con los 3 Comandos. Trigger de FREQ_03 limpiado para que no compitan.

### v5.13 — EAM_01 cierre humano (17 jun 2026)

Rol del héroe = recibir de persona a persona a quien decidió avanzar: calidez/confianza/apretón de manos. Nadie audita — ni Queswa ni el constructor. Cierra el giro de "filtro/auditoría" hacia un cierre humano. Sincronizado carácter por carácter con `respuestas-maestras.ts` (EAM_01). Alineado con system prompt v28.5.

### v5.12 — EAM_01 simple + "filtrar" desterrado + Maestría→Multiplicación (17 jun 2026)

(1) **EAM_01 versión simple**: 3 pasos Expandir/Activar/Multiplicación, Activar = conversión, sin la lista "no requiere" ni el "Protocolo de Validación". (2) **"filtrar" desterrado** → conversar/acompañar/reconocer quién está listo (reencuadre a conversión, ver [[feedback_filtrar_prohibido]]). (3) **3er Comando Maestría → Multiplicación** (ver [[project_rename_maestria_multiplicacion]]). WHY_02 + EAM_01 re-sincronizados carácter por carácter con `respuestas-maestras.ts`.

### v5.11 — Villano = el sistema que toma sus mejores años y su salud (13 jun 2026)

Reubica el villano de WHY_01 y WHY_02. "Asfixia mensual" NO es universal (hay quien está mal económicamente pero se siente relajado); el villano más potente e identificable (12 años de campo de Luis) es **un sistema diseñado para tomar sus mejores años y su salud a cambio de casi nada**. Antítesis deliberada: usted *entrega* sus años/salud / el sistema los *toma*.

- **WHY_02:** "sistema diseñado para la asfixia mensual, no para crear independencia financiera" → "…para tomar sus mejores años y su salud, no para darle seguridad financiera". Chip sincronizado (`respuestas-maestras.ts`).
- **WHY_01:** se retira el villano de **ausencia + patrimonio** ("un mes que no pueda trabajar… sus bienes más del banco que suyos") — doble problema: futuro/ausencia (cabeza del americano) + "patrimonio" que el latino ya cree tener. Reemplazo: "vive dentro de un sistema diseñado para tomar sus mejores años y su salud, sin devolverle nunca verdadera seguridad financiera".

Alineado con system prompt v28.3 (sección EL VILLANO) + servilleta Slide 1 + reel Home. Ver [[feedback_villano_anos_salud]]. ⏳ Pendiente: STORY_01 y Manifiesto aún citan "asfixia mensual".

### v5.10 — Villano narrado sin atacar el esfuerzo: WHY_01 + WHY_02 (12 jun 2026)

WHY_02 (chip 1) y WHY_01 reescritos para reubicar el villano. Fundamento: investigaciones `El Statu Quo_ Anatomía y Escape` + `Léxico CreaTuActivo_ Comprensión y Duplicabilidad` — atacar la "dependencia del trabajo" / la presencia obligada genera disonancia en el latino promedio, que valora su empleo como digno. El villano correcto es el **sistema de asfixia mensual** (vejez sin pensión, edadismo, deuda), narrado sin etiqueta abstracta.

- **WHY_02**: abre con reencuadre ("destapemos el verdadero problema") + reconocimiento del esfuerzo ("Usted trabaja duro, entrega sus mejores años y su salud"). Nombra Gano Excel + productos + "toda América" + "dirige desde su celular". Pilares presentados como alivio entregado (infraestructura/tecnología/método ya construidos). Se eliminó el villano "depende de su presencia". Léxico: "Operar" → "Llevar" (regla operar/operador).
- **WHY_01**: apertura reconoce el esfuerzo antes de la vulnerabilidad ("Usted ha trabajado duro y ha hecho las cosas bien. Aun así…"); "ingresos que no dependen de su trabajo físico" → "que siguen produciendo aunque usted no esté presente".

Sincronizado carácter por carácter con `src/lib/respuestas-maestras.ts` (MASTER_WHY_02). ⏳ Deploy a Supabase + re-fragmentar pendiente.

### v5.9 — Swap "empresa digital" (12 jun 2026)

El activo que entregamos: "negocio digital" → **"empresa digital"** (decisión Luis, alineado con Home v13.6 — eleva el estatus de propiedad). Concordancias de género corregidas. Se conserva "negocio" en el chip canónico ("¿Cómo funciona el negocio?"), en el negocio actual del prospecto y en "Centro de Negocios" (Binario). WHY_02 re-sincronizado con `respuestas-maestras.ts`.

### v5.8 — Swap léxico "negocio digital" (jun 2026, HANDOFF_AGENTE_LEXICO_ARSENALES.md)

"Base Operativa" → **"negocio digital"** (a secas — NO "de Gano Excel": la corona es de CreaTuActivo; Gano Excel solo se nombra como Respaldo Operativo / Pilar 1). Rol "Propietario de Base Operativa" → "Propietario". `operar/operador` del usuario/sistema → dirige/funciona/trabaja (se conserva "opera" de Gano Excel). `escalar` → **multiplicar** (incl. aforismo "Queswa multiplica"). Conservado: lema de Luis "soberanía financiera" en STORY_01. 48 fragments.

### v5.7 — Recalibración a Registro Accesible (Beto) (jun 2026)

WHY_01, WHY_02 y EAM_01 reescritos al léxico accesible: "Estructura Patrimonial" → estructura de ingresos recurrentes · "La Matriz Física" → El Respaldo Operativo · "El Tridente EAM" → El Método Comprobado · "Arquitecto de Patrimonio" → Propietario. WHY_01 con concepto nuclear modelo Waze + vulnerabilidad en autopersuasión ("un mes que no pueda trabajar, un despido… y en cuestión de meses sus bienes son más del banco que suyos"). Villano narrado sin etiqueta (NuBank). Camino A sincronizado.

### v5.6 / v5.6.1 — 4 nuevas FREQ + 2 nuevas COMP (tasa Gano, VIP, familia, back office, inscripción, 50 PV) (29 May 2026)

Causa: meta-auditoría del chat real identificó 7 gaps prioritarios. 4 aplicados en arsenal_inicial + 2 en arsenal_compensacion. Un pendiente (COMP_CV_02 sobre PVP) descartado tras audit — PV/CV/GCV ya cubiertos por COMP_PV_01/04/05 + COMP_CV_01.

**Nuevas respuestas en arsenal_inicial:**
- **FREQ_23** *"¿A qué tasa me paga Gano Excel?"* — tasa FIJA $4,500 COP/USD vigente independiente de TRM. Cierra malentendido "$1,000 USD a tasa de mercado = $3,631,020 COP" — la realidad es $4,500,000 COP. Ventaja estructural en contextos de devaluación.
- **FREQ_24** *"¿Cómo inscribo un Consumidor VIP?"* — proceso idéntico a Arquitecto. Documentos (ID/email/dirección/contacto). Canales (línea CO 018000 184266 / fija (601) 742 3399 / oficinas / back office). Formulario físico con presentador o digital enviado al correo tras finiquitar pago.
- **FREQ_25** *"¿El consumo familiar cuenta?"* — sí, abrir códigos VIP a familia directa (cónyuge/hijos/padres). Consumo familiar = CV al Centro de Negocios de Cobro. Upgrade futuro a Arquitecto posible.
- **FREQ_26** *"¿Back office vs Queswa.app?"* — distinción clave. Back office = sistema administrativo Gano Excel universal. Queswa.app = Centro de Mando exclusivo CreaTuActivo.com (Luis Cabrejo Parra + Liliana Patricia Moreno). El primero gestiona, el segundo orquesta.

**Nuevas respuestas en arsenal_compensacion:**
- **COMP_VIP_01** *"¿VIP requiere paquete / compras mensuales?"* — NO a ambas. Activación con 50 PV iniciales. Sin recompra mensual obligatoria. Sugerencia: mínimo 1 producto cada 5 meses para mantener cuenta operativa. Diferencia operativa explícita con Arquitecto (50 PV mensuales para conservar derecho de cobro de comisiones).
- **COMP_PV_08** *"¿Qué productos para mis 50 PV mensuales?"* — portado desde INV_06 (arsenal_12_niveles, vigente 2026). 4 opciones de combinación (café solo / café + suplemento / suplementos / mix) + tabla PV/CV oficial por producto. Resuelve el gap del chat principal que antes solo tenía la tabla en arsenal_12_niveles (no recuperable desde chat creatuactivo.com).

**Pendientes auditados y descartados:**
- COMP_CV_02 (CV vs precio) — NO crear. Auditoría confirmó que PV/CV/GCV ya están completamente cubiertos por COMP_PV_01/04/05 + COMP_CV_01 + COMP_PV_07. La distinción CV vs precio se mantiene implícita en COMP_BIN_11 sin necesidad de respuesta dedicada.

**Versiones finales tras v5.6.1:** arsenal_inicial 48 fragments + arsenal_compensacion 41 fragments = 89 respuestas en producción. Total Supabase: 179 fragments.

### v5.5 — Anti-alucinación Binario, 3 nuevas FREQ (personas/bases/VIP), banco aperturas (29 May 2026)

Causa: feedback de campo (Director Cabrejo) identificó tres focos:
1. Queswa improvisó tabla con encabezado *"Personas/Lado"* en respuesta de Binario — alucinación que refuerza paradigma MLM tradicional ("ganas por meter gente").
2. Repetición de la apertura *"Con gusto"* sonaba a guion comercial; necesitaba banco de aperturas para variar.
3. Errores semánticos repetidos por agentes Claude: *"paga 17% sobre el centro de negocios de cobro"* → el usuario malinterpreta como "17% sobre $100M de venta = $17M". La forma correcta es *"17% del GCV sobre el Centro de Negocios de Cobro"*. Y al decir *"ganas por consumo de Bases Operativas"*, muchos asumen que NO ganan por consumidores VIP que solo compran producto.

**Cambios léxicos en system prompt (v27.2):**
- *"Hoy analicemos las dos principales"* → *"Su Base Operativa genera ganancias en 12 velocidades que cubren su flujo de corto, mediano y largo plazo. Analicemos dos:"* (sincronizado con FREQ_04 verbatim_lock del arsenal). Doctrina: "las dos principales" implica jerarquía falsa sobre las otras 10.
- *"pierna débil/fuerte"* → *"Centro de Negocios de Cobro"* / *"Centro de Negocios de Mayor Tracción"* (doctrina canónica arsenal_compensacion:1010).
- *"17% sobre la pierna débil"* → *"17% del GCV sobre el Centro de Negocios de Cobro"* (el GCV vs PVP es la distinción clave).
- Nuevo banco de aperturas Lujo Clínico humano: *Claro / Por supuesto / Entiendo / Excelente / OK / Comprendo / De acuerdo* — antipatrón documentado: NUNCA empezar siempre con *"Con gusto"*.

**Cambios anti-alucinación en route.ts (getTablasComisiones):**
- Tabla Binario blindada con encabezado canónico *"Rentabilidad sobre GCV del Centro de Negocios de Cobro"*.
- Prohibición ABSOLUTA: nunca generar tablas con *"Personas/Lado"* — alucinación reincidente del modelo. Unidad correcta: *"Bases Operativas"*.
- Si el usuario pide proyección concreta, contextualizar estimado: *"con consumo de 4 cajas Ganocafé por Base Operativa por mes"*.
- USD + COP SIEMPRE entre paréntesis. Tasa Gano Excel fija: $1 USD = $4,500 COP (NO tasa de mercado).

**3 nuevas respuestas en arsenal_inicial:**
- **FREQ_04_PERSONAS** *"¿Gano Excel paga por meter personas?"* — filtro doctrinal anti-MLM tradicional. NO premia inscripciones; premia movimiento de inventario.
- **FREQ_04_BASES** *"¿Las ganancias son generadas únicamente por las Bases Operativas?"* — aclara que cada Base Operativa contiene Arquitectos Y Consumidores VIP. El sistema audita el consumo TOTAL.
- **FREQ_04_VIP** *"¿Qué es un Consumidor VIP?"* — define perfil (acceso a precio distribuidor sin compromiso de desarrollo). El usuario gana por su consumo recurrente igual que por el de un Arquitecto.

**Nueva respuesta en arsenal_compensacion:**
- **COMP_BIN_LIQUIDACION** *"¿Cómo liquida Gano Excel las comisiones binarias?"* — explica la matemática real: GCV (Volumen Comisionable Grupal) del Centro de Negocios de Cobro × porcentaje del paquete/rango activo. Tabla de orígenes de % (ESP-1/2/3 + escala de rangos Bronce-Diamante + promociones corporativas).

**Frontend (NEXUSWidget.tsx):**
- Custom `hr` component agregado al ReactMarkdown: `my-6` (24px vertical) + borde sutil. El default `<hr>` del browser dejaba el texto siguiente "pegado" al separador, rompiendo la respiración del Lujo Silencioso.

Doctrina aplicada: **cuando se detectan errores repetidos del modelo, no basta con ajustar el system prompt — hay que añadir respuestas explícitas al arsenal**. Las preguntas que el usuario va a hacer N veces deben tener fragment dedicado en el RAG, para que el modelo recupere doctrina verificada en lugar de improvisar.

### v5.4 — UX (FREQ_02 + FREQ_06), híbrido contextual de voz Queswa, limpieza léxico residual (24 May 2026)

Causa: feedback de campo identificó (a) respuestas demasiado técnicas en FREQ_02 y FREQ_06; (b) disonancia conversacional por uso sistemático de tercera persona ("Queswa hace X") cuando el agente habla con el usuario; (c) léxico residual no purgado en v5.3 (plusvalía, ancho de banda, vector); (d) inconsistencia "global" cuando se refiere al activo del usuario vs descripción factual de Gano Excel.

**Cambios:**

**FREQ_02 — reescrita completa** (sugerencia Gemini): Los 3 modos de tráfico ahora son "**Conexión Directa / Conexión Asistida / Conexión Automatizada**" en lugar de "Modo Relacional / Híbrido / Escalabilidad". Los nuevos nombres son auto-explicativos (cada uno indica QUÉ hace), eliminan "vector de tráfico"/"inyección de prospectos"/"protocolo de evaluación", y resuelven la inconsistencia con el header (que pregunta por "Análoga, Híbrida y Digital").

**FREQ_06 — reescrita completa**: elimina "Plusvalía Estructural" (→ "Ventaja Estructural"), "ancho de banda en la Dirección" (→ "disponibilidad de la Dirección"), "calibración personalizada" (→ "acompañamiento directo"). Nueva pregunta de cierre proyecta el "impacto financiero de asegurar esta posición de ventaja". Fecha corregida a "lunes 25 al domingo 31 de mayo" (ventana operativa real, no la histórica "04 al 09").

**Híbrido contextual de voz Queswa — doctrina de 3 niveles** (decisión arquitectónica documentada en CLAUDE.md):
- **Nivel 1 — Aforismos canónicos**: tercera persona PRESERVADA ("Usted no explica — Queswa explica", "Usted no enseña; Queswa escala"). Son frases-marca; cambiarlas rompe su fuerza retórica.
- **Nivel 2 — Sustantivos/componentes**: tercera persona PRESERVADA ("Centro de Mando Queswa", "Academia Queswa", "plataforma Queswa", "Pilar 2 (Queswa)" en referencias arquitectónicas). Son nombres propios o nombran componentes del ecosistema.
- **Nivel 3 — Acciones del agente AHORA**: CAMBIO a primera persona ("yo proceso", "yo asumo", "yo opero"). Antes el agente decía "Queswa filtra"; ahora dice "yo filtro".

Razón doctrinal: la disonancia conversacional ("¿acaso él no es Queswa?") quema atención del usuario. La regla híbrida resuelve la disonancia en chat sin perder la fuerza de los aforismos ni la precisión de los nombres propios. Aplicada a 9 instancias cross-arsenal: arsenal_inicial (5 cambios incluyendo WHY_01 verbatim_lock L34 + FREQ_01 L123 + FREQ_02 L153 + FREQ_04 L197 + DIASPORA L642), arsenal_avanzado (4 cambios L17, L69, L244, L246). arsenal_reto y respuestas-maestras.ts no requirieron cambios (ya alineados).

**Limpieza léxico residual:**
- "plusvalía" → "ventaja"/"valor patrimonial" según contexto (arsenal_avanzado:233 + arsenal_reto:32)
- "ancho de banda" → "disponibilidad"/"agenda" según contexto (4 instancias: arsenal_inicial L350, L437, L463 + arsenal_reto L55)
- "vector de tráfico"/"vector de adquisición" → absorbido en reescritura de FREQ_02 ("camino de expansión"/"ruta")
- "global" → "internacional" solo cuando refiere al activo del usuario (consumo internacional, Base Operativa internacional). "global" PRESERVADO cuando describe factualmente Gano Excel (70 países, distribución global) o el despliegue público del 1 de junio.

**Catálogo Bilingüe Verbal:**
- Cuando se hable de **acciones del agente conversacional**, usar primera persona ("yo")
- Cuando se citen **aforismos doctrinales**, mantener tercera persona ("Queswa")
- Cuando se nombren **componentes con nombre propio** (Centro de Mando Queswa, queswa.app, Academia Queswa, "Pilar 2 (Queswa)"), mantener tercera persona

### v5.3 — Propagación al backend dictador + léxico "arquitectura actual" → "modelo de ingresos" (24 May 2026)

Causa: el backend dictador en `route.ts` Estado 2 informativo (texto verbatim que se imprime cuando el usuario pide "háblame de los paquetes" en modo informativo) seguía usando vocabulario v5.1 prohibido — "Asignación de Capital para la Activación de Infraestructura", "tecnología nutricional", "apalancamiento asimétrico máximo". La purga v5.2 limpió el arsenal pero **no propagó al backend**, así que el modelo imprimía el preámbulo viejo verbatim.

**Cambios:**
- **`route.ts` Estado 2 informativo** (`getMicroPromptCierre` con `modoCierre=false`): preámbulo simple + bullets ESP simplificados ("Apalancamiento estratégico" sin "asimétrico/máximo") + pregunta de cierre canónica nueva.
- **`route.ts` Tabla Binario** (`getTablasComisiones`): eliminada columna técnica `CV × % × $1` (fricción innecesaria) + eliminada fila "Kit Inicio". Solo Paquete + Rentabilidad %. La fórmula técnica se sirve únicamente si el usuario pregunta "¿cómo se calcula la comisión semanal?".
- **PERFIL_01**: "su arquitectura actual" → "su modelo de ingresos".
- **OBJ_02 pregunta de cierre**: nueva canónica "¿Cuál de estas tres opciones (ESP-1/2/3) se alinea mejor con la liquidez que desea inyectar a su Estructura Patrimonial este mes?".
- **FREQ_04 (Doble Velocidad)**: "matemática" / "proyección estructural" → "(cómo se genera la liquidez semanal)" / "(cómo se consolida el flujo recurrente)".
- **FREQ_03 verbatim_lock**: (a) eliminada frase "No existen cuotas de inscripción ni cobros por afiliación" — en México sí hay un cobro de afiliación pequeño (~$10 USD); afirmar lo contrario es impreciso. (b) Pregunta de cierre alineada a la canónica de OBJ_02.
- **Limpieza léxico v5.2 residual**: 6 instancias de "tecnología nutricional" en `arsenal_inicial.txt` + 1 en `arsenal_avanzado.txt` → "productos físicos" / "bebidas enriquecidas y suplementos Gano Excel" / "este mercado" según contexto.
- **Afirmaciones "100%" eliminadas en CRED_04 y OBJ_02**: "El 100% de los fondos se transfiere" → "Su capital se transfiere a productos físicos". Mismo razonamiento que la regla México (cobros pequeños existentes; afirmar 100% genera riesgo de inconsistencia auditable).

Doctrina aplicada: **el backend dictador es la fuente de verdad ejecutable**. Si el arsenal tiene léxico v5.2 pero el backend imprime verbatim v5.1, el usuario ve v5.1. Cada vez que se purga vocabulario del arsenal, hay que auditar `route.ts` por reaparición en bloques `getMicroPromptApertura/Cierre/Estado4` y en las strings de inyección "📊 FORMATO TABLA".

### v5.2 — Cierre simplificado (22 May 2026, paralelo a system prompt v27.1)

Causa: ante "¿cómo se inicia?" el modelo alucinaba "equipo de Dirección Estratégica con disponibilidad de inventario en su zona" (texto inexistente en el arsenal); paralelamente CIERRE_01 aún disparaba el Klaff Prize Frame "7-10 horas semanales" — código zombi de antes de Opción B.

**Cambios:**
- **FREQ_03** reescrito con copy v5.2 + `<verbatim_lock>` para delivery exacto.
- Triggers ampliados: absorbe "cómo se inicia / quiero empezar / cómo me uno / cuáles son los pasos" además de los originales.
- Vocabulario simplificado: fuera "Asignación de Capital", "apalancamiento estratégico máximo", "tecnología nutricional"; adentro "su capital se convierte en los productos físicos" (sin afirmar 100% — no siempre exacto).
- Datos tangibles por nivel: productos + Binario + GEN5 (anchoring ESP-3 primero).
- **CIERRE_01 eliminado** del arsenal (Klaff Prize Frame BANT horas, contrario a Opción B).
- **CIERRE_02 eliminado** del arsenal (follow-up del Estado 1, ya no existe).
- BLOQUE CIERRE: header "4 respuestas" → "2 respuestas" + nota operativa que documenta el colapso.

Doctrina aplicada (insight del Director Cabrejo): *"el arquitecto no puede precipitar el cierre pero debe esperar que pase, y cuando pasa los procesos son sencillos"*. Cuando el prospecto pregunta cómo se inicia se sirven los 3 niveles + pregunta de selección, el FSM avanza a Estado 3 (nombre) y Estado 4 (warm handoff automático). Sin entrevista BANT prematura.

### v25.9 — Markdown enriquecido en chips canónicos (19 May 2026)

WHY_02 + EAM_01 reescritos con numeración explícita (1./2./3.), negritas en frases-ancla, cursivas en reencuadres psicológicos, separador `---` antes del cierre. Sincronizado con system prompt v26.9 (nueva sección "RECURSOS DE LEGIBILIDAD COGNITIVA").

### v25.8 — Migración XML verbatim_lock (18 May 2026)

`[VERBATIM_LOCK]...[/VERBATIM_LOCK]` → `<verbatim_lock>...</verbatim_lock>` en WHY_01, WHY_02, EAM_01. Razón: investigación Gemini Hipótesis C confirmó que Claude Sonnet 4.6 reconoce XML tags como señal de máxima prioridad post-entrenada; los corchetes planos son texto inerte. Paralela a system prompt v26.8.

### v25.7 — Respuestas Master del Director Académico (18 May 2026)

WHY_01, WHY_02, EAM_01 calibrados al estándar Director Académico de Élite (v5.0/v6.0/v5.1). Preservan recategorizaciones v25.3 (Pilar 3 = Metodología Automatizada) + v25.5 (jerarquía causal Modelo→Inestabilidad→Déficit).

### v25.6 — DIASPORA + verbos paridad (Abr 2026)

Bloque DIASPORA_01-03 (latinos en USA/Europa), verbos de paridad ("dirige", "orquesta", "ejecuta") aplicados en WHY_02 y CIERRE_03. Cifra cupos Fundadores 15.

### v25.5 — Jerarquía causal corregida (17 May 2026)

WHY_01 + STORY_01 + PERFIL_01 reescriben Déficit Estructural de Ingresos como CAUSA RAÍZ (no consecuencia). Modelo de presencia obligada = MANIFESTACIÓN. Sincronizado con system prompt v26.6.

### v25.3 — Pilar 3 recategorizado (15 May 2026)

WHY_02 reescrito: Pilar 3 = La Metodología Automatizada (El Tridente EAM), no "Su Rol como Arquitecto de Patrimonio". El Arquitecto queda elevado como director de los 3 pilares. Sincronizado con system prompt v26.5.

---

## arsenal_avanzado

### v14.8 — `ADV_SIST_02` va con candado (8 oct 2026)

Mismo motivo que `ADV_OBJ_02` (v14.5): el texto aprobado salía parafraseado. Medido con el modelo real —`claude-sonnet-4-6`, temperatura 0.65, prompt `marca_personal` vivo y el fragmento recuperado, 8 muestras por lado—, sin candado la frase de los cuatro millones salía literal 0/8: *«clientes VIP»* 0/8, *«distribuidores»* 2/8, y en 6/8 los distribuidores pasaban a *«personas»*. Con la meta y la apuesta dentro de `<verbatim_lock>`: literal 8/8, *«personas»* 0/8; la fecha (2032, tres a siete años) ya salía bien en los dos. El modelo sigue escribiendo la entrada y la pregunta de cierre. Aprobado por el Director.

### v14.7 — `ADV_SIST_02` dice quiénes son los cuatro millones (8 oct 2026)

Aprobado por el Director el mismo día que la v14.6. El cuerpo servido todavía decía *«ayudar a 4 millones de familias en América, entregándoles un sistema de distribución para que construyan su tranquilidad financiera»*: presentaba a los cuatro millones como dueños de un sistema. Ahora la meta los nombra como el Director los piensa: **clientes VIP con los productos y distribuidores con su propio sistema de distribución moderna**, la misma frase que la imagen OG de luiscabrejo.com/vision.

### v14.6 — `ADV_SIST_02`: la Visión 4M es a 2032, en un horizonte de tres a siete años (8 oct 2026)

Decisión del Director. El ecosistema decía tres cosas distintas sobre la misma meta: esta ficha, *«la meta a cinco años»* y *«para 2030»*; luiscabrejo.com/vision, un plan por etapas hasta **2032**; el Queswa del Dashboard, *«un horizonte de 3 a 7 años»*. El Director: *«el horizonte es de tres a siete años, es correcto aplicar 2032»*. La respuesta servida cambia solo en esas dos piezas; la pregunta (*«¿Cuál es la visión a 5 años?»*) y el índice se quedan porque así preguntan las personas.

⚠️ **Quiénes son los cuatro millones.** El Concepto Nuclear decía *«comprando por este sistema»*. El Director no piensa la cifra como compradores sino como familias que se benefician de los productos y de la oportunidad: **clientes VIP con los productos y distribuidores con su propio sistema de distribución moderna** (la misma frase quedó en la imagen OG de luiscabrejo.com/vision).

### v14.5 — `ADV_OBJ_02` va con candado (24 sep 2026)

Mismo motivo que `PERFIL_02` (arsenal inicial v6.47): el texto del empresario, aprobado el 23 sep, salía parafraseado porque el fragmento no tenía candado. Ahora sale literal por la puerta, con la envoltura del modelo alrededor. Texto e índice sin tocar.

### v14.4 — `ADV_OBJ_02` cambia de eje: del riesgo de una sola fuente a no poder escalar (23 sep 2026)

Decisión del Director. La versión anterior argumentaba **diversificación**: su negocio funciona, pero depender de una sola fuente es el riesgo, y cerraba con la imagen del dueño del edificio cuyos otros pisos rentan aparte. Le hablaba a un miedo que el empresario no siempre tiene.

El eje nuevo es el **techo**. Su negocio funciona y no puede crecerlo sin crecer la operación. ⚠️ Y el techo tiene **dos causas**, así que la respuesta nombra las dos mitades del alivio: la logística la quita **Gano Excel**, las horas las quita **la tecnología**. Nombrar solo al fabricante dejaba la impresión de que lo grandioso es Gano Excel — corrección del Director sobre el primer borrador.

⚠️ **Nunca comparar de lado.** El Director lo vivió antes de Gano Excel: le presentaban algo parecido a lo que ya hacía y pensaba *«para vender, vendo lo mío»*. La comparación va hacia arriba, al dueño del sistema.

La exclusividad se reclama sobre **creatuactivo.com y queswa.app**, con nombre; nunca sobre «la inteligencia artificial», que hoy es falso y suena a fanfarronada. Y se nombra el **mecanismo** —converso, resuelvo dudas, maduro la decisión—, nunca el resultado *«hago la parte comercial por usted»*, que es una deuda que alguien cobra después.

**Narrativa.** Dos borradores míos se cayeron por carga cognitiva: *«Lo que se atraviesa después es que crecer cuesta operación»*, *«Aquí esa parte ya está resuelta, y no es suya»*. Sujeto abstracto y frases encadenadas con dos puntos. La versión final tiene sujeto concreto en cada frase y una idea por frase.


### v14.3 — Auditoría con el Director: los cierres dejan de pedir datos, y sin encuentros (13 sep 2026)

Cuarto arsenal del día con los mismos lentes. Lo que rompía una regla: `ADV_ESC_01` y `ADV_ESC_02` llevaban *«[INSTRUCCIÓN PARA QUESWA: Ejecutar Protocolo Handoff Guante Blanco. Pedir Nombre y Ciudad]»* dentro del cuerpo servido y pedían nombre y ciudad, contra la regla del 9 sep (el modelo no pide datos; la radicación la abre el backend). Ahora `ESC_01` dice el mismo texto que dicta el conductor en 2.46 (`respuestaPersona`) y `ESC_02` la frase puente `OFERTA_RADICAR_MODELO`. `ADV_VAL_05` describía dos encuentros internacionales con sede y fábricas: responde sin nombrar eventos (regla del 25 ago, Meta). `METH_01` pierde *«Usted no enseña; Queswa multiplica. Usted crece.»* (fórmula retirada) y *«entra al final»*.

**Léxico.** `ADV_TECH_03` *«Queswa, su Centro de Mando»* → *«Queswa»*; `ADV_VAL_02` *«dueño del camino»* → *«dueño del sistema»*; `ADV_SIST_02` *«bebidas y suplementos premium»* → *«productos premium de bienestar»*; `ADV_SIST_03` *«persona que entra»* → *«socio que se vincula»* y el doble remate de la agenda en una frase; `ADV_OBJ_01` *«nosotros le quitamos ese peso de encima… para siempre»* → *«El modelo viejo lo amarra a estar presente; este no.»*

**Cabecera:** una sola versión (tenía *13.5* y *v14.2* a la vez) y el rótulo de valor cuenta cinco. Revisadas y sin cambio: `ADV_OBJ_02`, `ADV_TECH_01`, `ADV_TECH_02`, `ADV_VAL_01`, `VAL_03`, `VAL_04`, `ADV_SIST_01`. Índices sin cambio; despliegue con el orden sin ventana. Nota de la v13.5 que salió de la cabecera, verbatim: **Versión:** 13.5 (25 ago 2026) — **Los 16 fragmentos ganan su `[Índice]`.** Es lo único que se vectoriza; el cuerpo se sirve y el `[Concepto Nuclear]` se queda en este archivo, recortado por el fragmentador. Sin índice, este arsenal competía con su cuerpo largo contra los índices cortos de `arsenal_inicial` y perdía consultas que le pertenecían — *«¿yo tengo que enseñarles?»* se iba a la respuesta de capacitación, que además lleva candado y se sirve sola. Detalle en el CHANGELOG.

### v14.2 — ADV_VAL_03 sin el empujón contra el paquete pequeño; cuatro cajas en ADV_VAL_04 (3 sep 2026)

En la prueba, *«¿con cuál paquete me recomiendas iniciar?»* recibió `ADV_VAL_03` (la defensa del ESP-3 al 17%) dentro de un hilo que acababa de explicar el Kit al 10%: dos tarifas otra vez, el Kit ausente, y el remate *«arrancar en un nivel más bajo significa hacer exactamente el mismo trabajo con un porcentaje menor»*, el empujón que ya se había retirado de compensación. La recomendación es `FREQ_30` 🔒 —*con el que le resulte cómodo hoy*— y así lo dice ahora el concepto de ADV_VAL_03; salió el remate y *entrando* del índice. `ADV_VAL_04`: cuatro cajas (50 PV).

### v14.1 — «Entrar» sale de ADV_VAL_03 (3 sep 2026)

*Si entra en el nivel inicial (ESP-1) … si entra en el nivel Visionario (ESP-3)* → *si compra el ESP-1 Inicial … si compra el ESP-3 Visionario*. Cifras y porcentajes intactos.

### v14.0 — Auditoría completa de los 16 (26 ago 2026)

Auditoría encargada a un agente en paralelo, verificada contra producción antes de aplicar. Los cinco hallazgos comprobables se confirmaron uno por uno con `sql.mjs`.

**Dos bugs del fragmentador que llevaban tiempo sirviendo texto roto:**

- **`ADV_SIST_01` tenía el título cortado a mitad de frase** — *"¿Cuál es la diferencia entre un trabajo tradicional y construir"*, así, sin final. Y no es cosmético: el fragmentador embebe `title + índice` y **sirve el cuerpo precedido del título**, así que media frase iba al vector y media frase le llegaba al modelo. Hoy: *"¿Cuál es la diferencia entre un empleo y construir un canal de distribución?"*
- **`ADV_VAL_05` perdía dos de sus tres disparadores.** Su cabecera usaba `### **ID:** "A" / "B" / "C"` y el regex corta en la primera comilla de cierre, así que en la base el título era solo la primera pregunta. Los otros quince fragmentos usan una sola pareja de comillas y no pierden nada. **Misma clase de salto silencioso que `FREQ_04_PUENTE`.**

**Un cuerpo que nunca alcanzó a su propia cabecera.** La cabecera de `ADV_TECH_03` decía desde el 25 de agosto *"son CUATRO apoyos, no tres: se sumó el Dashboard"* y condenaba su pregunta de cierre por pedir acuerdo. El cuerpo seguía diciendo *"tiene tres respaldos independientes"*, listaba tres, no mencionaba el Dashboard, y cerraba con exactamente la pregunta condenada. **Reescribir la cabecera no es reescribir la respuesta.**

**Dos de exposición legal:**

- **`ADV_SIST_02` tenía la silueta de pirámide escrita con todas las letras:** *"hoy lo importante no es buscar al consumidor final: es montar y dejar listos los canales que serán el centro de todo"*. Eso es, literalmente, la definición operativa que la Ley 1700 separó del comercio legítimo — estructura primero, consumidor después —, y es la silueta que el prospecto está buscando cuando pregunta si esto es pirámide. Además decía *"para 2030 el grueso del mercado va a comprar por este sistema"* como **hecho futuro**, que sumado a *"asegure su posición antes de esa ola"* compone el argumento de entrar temprano antes de la valorización. La meta corporativa se puede decir; la certeza no.
- **`ADV_VAL_05` prometía dos viajes internacionales sin su condición.** *"Pagados completamente por la empresa"* a *"socios activos"*: cualquiera al día con sus 50 PV entendía que tenía dos viajes al año. **Un premio material prometido sin condición es exigible bajo el Estatuto del Consumidor igual que un ingreso**, y el guardarraíl no lo ve —no hay conjunción de dinero con plazo ni con garantía—. Hoy nombra el mecanismo sin detallarlo: *"cubre el viaje completo a los socios que alcanzan la calificación de cada uno"*. ⏳ **El criterio exacto de calificación no está en el corpus: falta pedírselo al Director.**

**Seis siluetas más que el guardarraíl no ve**, todas de la misma familia —dar el ingreso por hecho o prometer esfuerzo mínimo—: *"usted sigue cobrando por él"* · *"el negocio corre solo"* · *"los demás pisos siguen generando renta solos"* · *"el sistema carga la operación"* · *"la multiplicación viene sola"* · *"puede crecer sin techo"* (ingreso ilimitado dicho con otras palabras). Y *"es dinero que usted deja sobre la mesa"*, que presupone que el dinero existe.

**Y cinco de posicionamiento y narrativa:**

- **`ADV_SIST_03` abría con un director de orquesta** de cinco frases —pregunta retórica, negación, explicación y remate—: una mini-tesis, no un puente. Y *dirigir* es el léxico retirado el 8 ago. De paso decía *"lo convertiría en esclavo de su propio negocio"*: quien pregunta *"¿yo tengo que enseñarles?"* teme trabajo, no esclavitud — nombrárselo se lo instala.
- **`ADV_ESC_01` y `ADV_ESC_02` decían *"no es una llamada de ventas"***, idéntico en los dos. Quien pide hablar con un humano no dijo nada de ventas: la frase le entrega la sospecha y después la niega.
- **`ADV_OBJ_02` nunca nombraba el sustantivo.** En 250 palabras no aparecía *canal de distribución* ni una vez, y en su lugar había tres *"Esto"*. Es el hallazgo de `FREQ_28` (v6.02) repetido entero.
- **`ADV_VAL_02` traía una lista de ausencias** —*"no fabrica, no los empaca ni los transporta; solo es el dueño del camino"*— y ese *solo* achicaba lo único que él sí es.
- **`ADV_VAL_02` conservaba *"toda una organización"***, único superviviente del barrido de la v13.1, en la última línea de la respuesta del dinero. Y **`ADV_SIST_03` era el último *"la Academia"* de todo el corpus** — verificado: los demás dicen *Maestría*, así que al prospecto le cambiaba el nombre de la formación según qué fragmento ganara.

**Nueve cierres pedían acuerdo en vez de proponer un paso** (*"¿Imagina el alivio…?"*, *"¿Le da más confianza…?"*, *"¿Ve la diferencia…?"*). Ninguno tenía dos salidas — eso estaba limpio —, pero todos terminaban el turno pidiendo un *sí* que no mueve nada y que el modelo tiene que improvisar. Reemplazados por ofertas medidas contra el corpus.

**La cabecera del archivo mentía en tres cosas:** decía v12.8 arriba y 13.5 abajo, cerraba con `FIN DEL ARSENAL AVANZADO v12.5 — LÉXICO "NEGOCIO DIGITAL"` —versión vencida y término retirado, en mayúsculas— y contaba **18 respuestas** cuando son 16. Sus notas de versión citaban entrecomillada cada frase retirada; quedan la actual y la previa.

⚠️ **Una corrección al informe:** decía que esas notas *"viven en el documento padre, que se indexa en Supabase"*. **No es cierto** — verificado hoy: el padre no tiene `embedding_512` y `route.ts` filtra el contexto a `is_fragment === true`. El motivo real para podarlas es otro y es suficiente: **la cabecera es el primer texto que lee quien vaya a editar.**

**Lo que queda anotado y sin aplicar:** el índice de `ADV_ESC_02` es un atractor que asoma en el top-6 de cuatro consultas ajenas, y `ADV_ESC_01` le roba a `ADV_TECH_03` la consulta de soporte. Y la instrucción `[INSTRUCCIÓN PARA QUESWA: Protocolo Handoff Guante Blanco…]` viaja **dentro del cuerpo servido** —está fuera del `[Concepto Nuclear]`, así que el fragmentador no la recorta— y pide **dos** datos donde `wa-radicacion.ts` pide cuatro. Las dos cosas se miden y se tocan en bloque.

Verificación: clasificador 58/58 · guardarraíles de salud y negocio en verde · 0 frases vetadas sobre 172 fragmentos · benchmark 37/40 puesto 1, 40/40 top 3.

---


### v13.6 — ADV_SIST_01: la tesis es la propiedad, y la analogía es un puente (25 ago 2026)

**El villano estaba mal elegido.** La respuesta decía que el ingreso se frena el día que usted para, y ese es un síntoma. La tesis, según el Director, es la **propiedad**: en un empleo usted construye la empresa de otro. El villano es la **presencia obligada**, y la palanca es el movimiento de producto.

**Y la analogía se usa como puente, no como argumento aparte.** Una versión intermedia le dio remate propio —*«la cuota se parece; lo que queda no: de un lado recibos, del otro una casa»*— y eso obliga al lector a procesar una tesis completa antes de volver al hilo. Quedan dos líneas narrativas compitiendo. *«Funciona igual que la diferencia entre pagar arriendo y tener vivienda propia»* engancha y sigue de largo.

⚠️ **El contraste es entre dos empresas, no entre dos abstracciones.** *La empresa de otro* contra *la suya* se ve; *la propiedad de otro* hay que descifrarlo.

⚠️ **La independencia se predica del MOVIMIENTO, no del ingreso.** Decir *«el ingreso sigue aunque usted no esté»* lo afirma; decir *«ese movimiento no depende de que usted esté»* describe el mecanismo. Y se dice **por qué** —Gano fabrica y despacha, Queswa conversa—: sin la causa, la pregunta obvia queda viva y el modelo la improvisa.

⚠️ **La pregunta de cierre propone un paso.** La anterior pedía estar de acuerdo: *«¿quiere ver cómo se construye un ingreso que siga produciendo aunque usted descanse?»*.

Cuerpo 620 → 465 caracteres. Construida sobre dos borradores del Director; el vocabulario de *ecosistema* y de ingresos continuos se descartó — Gano Excel y Queswa se nombran por su nombre, y la continuidad del ingreso no se afirma.



### v13.5 — Los 16 fragmentos ganan su índice (25 ago 2026)

Mismo modelo que `arsenal_inicial` v5.91: `[Índice]` al embedding, cuerpo al contenido servido, `[Concepto Nuclear]` recortado y solo para quien edita.

**El motivo lo destapó la medición, no la teoría.** Al indexar `arsenal_inicial` por índice corto y dejar los demás compitiendo con su cuerpo largo, la competencia quedó **asimétrica**: los índices cortos producen vectores concentrados que ganan casi siempre. Dos consultas del benchmark se desviaron —*«¿yo tengo que enseñarles?»*, que es de ADV_SIST_03, se fue a FREQ_08, **que lleva candado y por tanto se sirve sola**—. Comprobado contra el respaldo de embeddings previos: antes ganaba ADV_SIST_03; el desvío lo introdujo el cambio.

⚠️ **Regla que se desprende: un corpus no puede estar medio migrado.** Mientras `arsenal_compensacion`, `catalogo_productos` y `arsenal_12_niveles` sigan sin índice, compiten en desventaja contra los dos que sí lo tienen.

### v12.5 — METH_01: Compartir · Recibir · Multiplicar (2 ago 2026)

Propagación del rename del método (servilleta v6.5, decisión del Director: *"si hay que explicar la palabra, la palabra falló"* — Expandir → **Compartir** · Activar → **Recibir** · Multiplicar sin cambio, "Recibir" además desambigua "activar" que ya significa comprar el paquete). METH_01: "tres comandos" → "tres movimientos"; bajo el rótulo Recibir, Queswa dice "yo **converso** con esas personas" (no "yo recibo" — recibir es el movimiento del Propietario, el apretón de manos al final); *"las guío hasta su decisión"* → *"maduro su decisión"* (verbo vetado, [[feedback_promesa_canonica_queswa]]); *"su empresa digital se multiplica"* → *"su negocio se multiplica"*. Cifras intactas. Purga METH_01 + re-fragmentación. Sincroniza con system prompt **v29.5**, Home, Manifiesto, `/fundadores` y voice-command. *(v12.4 documentada en el header del .txt — no tuvo entrada aquí.)*

### v12.3 — "filtrar" desterrado + Maestría→Multiplicación (17 jun 2026)

"filtrar" desterrado (5 hits → conversar/acompañar/reconocer) + 3er Comando Maestría → Multiplicación (Comando Multiplicación reescrito: la formación enlaza con multiplicación 1·2·4·8). Cifras intactas.

### v12.2 — Swap "empresa digital" (12 jun 2026)

"negocio digital" → "empresa digital" para el activo que entregamos. Cifras intactas.

### v12.1 — Swap léxico "negocio digital" (jun 2026)

Base Operativa → negocio digital · "Operando en el nivel" → "En el nivel" · aforismo "Queswa escala" → "Queswa multiplica" · "Calibre ESP-3" → "nivel ESP-3". Cifras intactas.

### v12.0 — Migración al registro accesible (Beto) (jun 2026)

Léxico canónico → accesible. "Capas" → "respaldos independientes" (ADV_TECH_03), "calibre" → "nivel", GCV correcto ("17% compensado sobre el volumen comisionable", "hasta 15/17% del GCV"), 50 PV como compra personal mínima, ADV_SIST_03 reescrito con técnica Mario Puig (analogía director de orquesta). Cifras del plan intactas. Aforismos canónicos preservados (Activar suavizado: "revisa y da el sí").

### v10.0 — ADV_VAL_05 + Tridente Comandos (May 2026)

Nueva respuesta ADV_VAL_05 (incentivos corporativos Gano Excel). METH_01 con Comandos canónicos del Tridente EAM (Expandir/Activar/Maestría + aforismos). Patrimonio Paralelo en OBJ_02. Queswa nombrado en OBJ_01. USD/COP unificado VAL_01/VAL_04. ADV_TECH_03 con "Queswa, el Centro de Mando" + "sistemas de contingencia" (Capas — no Pilares). ADV_SIST_02 "Infraestructura Continental". ADV_SIST_03 reordenado.

---

## arsenal_reto (Auditoría Patrimonial)

### v4.7 — Swap "empresa digital" (12 jun 2026)

"negocio digital" → "empresa digital". Jerga clínica profunda intacta (ver v4.6). 7 fragments (días 1–5).

### v4.6 — Swap léxico "negocio digital" (jun 2026)

Solo swap de marca: Base Operativa → negocio digital + "WhatsApp operará" → "funcionará". ⚠️ La **jerga clínica profunda se conserva a propósito** (Déficit Estructural, Re-Arquitectura, Acoplamiento Híbrido, "Ancho de Banda Mental" — esta última permitida explícitamente en RETO_05) — ver [[project_reto_12niveles_no_migrar]]. Migración profunda + rename del producto ("El Diagnóstico de 5 Días") = pase cross-channel pendiente.

### v4.1 — Arquitecto de Patrimonio (May 2026)

7 respuestas calibradas: Arquitecto de Patrimonio, jerarquía causal Protocolo→Inestabilidad→Déficit, Pilares 1/2 en Día 3, Base Operativa digital.

---

## arsenal_compensacion

### v6.4 — Cobertura geográfica canónica (22 May 2026)

Nueva sección "REGLA CANÓNICA: COBERTURA GEOGRÁFICA" (70 países Gano Excel vs 15 países operativos CreaTuActivo). COMP_MODELO_01 corregido: "cualquier país" → "cualquiera de los 15 países operativos de América". COMP_PAQ_01 con Insight "NUNCA digas 'X meses de GEN5'" — corrige confusión entre duración Binario y GEN5.

### v6.2 — Doble velocidad + organización (May 2026)

Capitalización Inmediata (GEN5) / Renta Vitalicia (Binario). "Su organización" reemplaza "su equipo/red". Arquitectos de Patrimonio. Analogía del Acueducto eliminada. COMP_MODELO_01 "Monetización de Doble Velocidad".

**⚠️ NO modificar vocabulario ni cifras** sin autorización explícita — son cifras matemáticas del plan, no copy editorial.

---

## catalogo_productos

### v7.16 — Las defensas con la frase aprobada en CIENCIA_01, CIENCIA_02 y la tabla de suplementos (Director, 29 oct 2026)

El 28 oct el Director aprobó «apoya el funcionamiento normal de las defensas» para todos los productos que se toman, pero tres textos del catálogo seguían diciendo «sistema inmune», y el Centro de Mando le entregaba al socio las dos frases en la misma respuesta (auditoría del 29 oct). Cambian `CIENCIA_01`, `CIENCIA_02` (y su Concepto Nuclear) y la fila de las Cápsulas Ganoderma en la tabla de suplementos. «Y el equilibrio del cuerpo» sale a propósito: no es una frase aprobada.

### v7.15 — «¿Para qué sirve?» con la vida del producto, no con la ficha ni con la ley (28 oct 2026)

Batería de 26 preguntas de prospecto contra el motor (la auditoría de tono del Director). Lo que salió y lo que cambió:

- **«¿Para qué sirven los productos?» se iba al negocio** («ningún modelo funciona si el producto no rota»): recuperaba `PROD_01`. `CIENCIA_03` entra a esa pregunta por su índice y abre con la experiencia —«le cuento cómo se vive»— en vez de con el límite («no del tratamiento médico») que nadie preguntó. Las cuatro líneas se cuentan por momentos del día.
- **El colágeno dice sus dos declaraciones aprobadas** (Director: está aprobado y documentado, `docs/investigaciones/resultados/INVIMA_PROCLAMAS_APROBADAS_SEPFSD.md`): junto con una dieta saludable, ayuda a mantener la función de barrera de la piel; con dieta balanceada y actividad física, contribuye a una adecuada salud articular. Van en `BEB_01`, `BEB_06`, el nuevo `BEB_06B` («¿sirve para la piel?» → sí, con la declaración) y su propia fila de `FAQ_03` (sale de la de «piel y cabello»: el cabello no está aprobado). El filtro de salida deja pasar colágeno + piel y sigue atajando arrugas, firmeza, elasticidad, rejuvenecer, cabello, uñas y «desde adentro hacia afuera», que es lo que el modelo componía solo.
- **El té y el cereal sonaban a folleto** (viñetas de «¿Por qué elegirlo?», «la opción perfecta», «rica en hierro, vitamina B12» —declaración de contenido de nutrientes—). `BEB_04`: los beneficios son **los del rooibos** —sin cafeína, sus antioxidantes, favorece el descanso— y el Ganoderma se nombra como ingrediente (Director). `BEB_05`: la bebida de las mañanas de afán, sin presentarla como reemplazo de comida.
- **«Apoya el funcionamiento normal de las defensas» vale para todos los productos** (Director): sale el «nada de defensas» de `SUP_03`.
- **«El chocolate» y «el jabón» tienen dos productos cada uno**: el primero recuperaba solo el Schokolade y el segundo la tabla entera de cuidado personal. `BEB_10` y `PERS_03` son la puerta y nombran al hermano en una frase.
- **«¿Cuál me recomienda para el cansancio?» recibía los paquetes** (`FREQ_30`, con candado, a 0,43). `HAB_01` suma el cansancio al índice y el clasificador de `route.ts` lo manda al catálogo.

### v7.14 — El catálogo guía con hábitos (28 oct 2026)

El Director quiso que en el catálogo Queswa fuera de verdad asesora de bienestar: que a quien busca sentirse mejor le dé primero la base (hábitos, deporte) y después el producto, y que sepa desmentir con respeto mitos como el del pre-entreno. La investigación del mismo día está en [BIENESTAR_HABITOS_Y_MITOS_OCT2026.md](../docs/investigaciones/resultados/BIENESTAR_HABITOS_Y_MITOS_OCT2026.md).

- **HAB_01** — las cuatro pautas de mayor respaldo: moverse (OMS), dormir de siete a nueve horas, agua y comida que se cocina. Cierra en `BEB_02`.
- **HAB_02** — antes de entrenar: comida, sueño, agua y, si se quiere, una taza de café; y los pre-entrenos por su etiqueta (más de 250 mg de cafeína por porción, mezclas sin cantidades, ingredientes hoy prohibidos), con la señal de urgencias. Cierra en `BEB_07`. El Ganocafé se ofrece como café, no como pre-entreno, porque su cafeína no tiene cifra con fuente.
- **FAQ_01** — el «coméntelo con su médico» genérico pasa a nombrar las precauciones concretas: anticoagulantes, medicamentos para la presión o el azúcar, cirugía cercana, embarazo y lactancia.
- **BEB_02** y **BEB_07** — llevan en su índice, literal, la oferta con que cierran HAB_01 y HAB_02.

Quedan fuera del arsenal a propósito los mitos de detox, quemadores, tés adelgazantes, ayunos y «el reishi cura»: el filtro de entrada los desvía antes de llegar al modelo. La respuesta de peso de ese filtro cambió con esta versión (`HABITOS_PESO` en `wa-guardarrail-salud.ts`): después del marco van los hábitos, no el Ganocafé.

### v7.13 — `BEB_02` sale del estómago (25 sep 2026)

`BEB_02` (Ganocafé 3 en 1) pintaba el café común con «los nervios alterados y el estómago resentido a media mañana» y remataba con «amortigua la cafeína… Sin nervios, sin acidez, sin factura». La acidez es un síntoma del estómago: dicha como ausencia, al lado de ese villano, se lee como beneficio digestivo. El modelo lo generalizó a toda la línea («la energía pareja y sin acidez la tiene en los dos») y salió así en 28 respuestas en 30 días; el 24 sep el Dashboard se lo dio a una socia como ángulo para presentarlo a deportistas.

Ahora: *«Y a media mañana se la cobra con intereses: los nervios de punta y el bajón»* · *«Con el extracto de Ganoderma que Gano Excel cultiva y extrae desde hace 30 años, la energía entra pareja y se queda, sin factura a media mañana.»* El Director aprobó en el chat el cambio del estómago; «amortigua la cafeína» salió después, por la investigación del mismo día: ningún estudio en personas muestra que el Ganoderma amortigüe la cafeína ni cambie la acidez, Gano Excel ya no lo publica en sus sitios oficiales, y describe un mecanismo, que el guardarraíl de salud prohíbe.

Base (25 sep 2026, tres frentes): en Colombia «apoya la digestión» es una declaración de «otras funciones» que exige aprobación previa del INVIMA (Res. 3096/2007 art. 20 para suplementos; Res. 810/2021 arts. 24-26 para alimentos) y no hay ninguna para Ganoderma y digestión; «reduce la acidez» es alivio de un síntoma, prohibido en los dos regímenes (D. 3249 art. 25; Res. 810 arts. 6 y 25) y en EE. UU. es indicación de antiácido (21 CFR 331.30). El art. 5 del D. 3249 no vuelve vinculante a la FDA: ordena construir el listado, que es la Res. 3096. Meta no nombra la digestión ni la acidez en ninguna norma; el freno es INVIMA/SIC. Lo que sí es limpio en todos los canales es lo sensorial («taza suave, poco ácida al paladar»), y aun eso pide una medición propia de pH antes de afirmarlo.

### v7.12 — `PROD_01` deja el marco del café que ya se toma (24 sep 2026)

`PROD_01` («¿Por qué el café es el producto estrella?») era el único fragmento de los cinco arsenales que conservaba en su cuerpo el marco del consumo que iba a ocurrir igual: vendía el café porque la persona ya lo toma todos los días y solo tiene que cambiarlo por uno mejor. Es el marco que el léxico retiró el 8 ago —pone el producto en el estante del supermercado justo antes del precio— y en el ensayo de la prueba del Director el modelo lo compuso tres veces por su cuenta. Se barrió el corpus con el mismo patrón que ahora vigila la revisión diaria: `COMP_PV_08` y `FAQ_03` coinciden pero no son el marco (la compra del propio socio y la combinación de productos de la línea).

El texto nuevo, aprobado por el Director en el chat: el café es la puerta de entrada porque es la forma más sencilla de conocer la línea —una taza premium, con el extracto propio de Ganoderma—, y la recompra se explica por el resultado, con el mismo cierre que `WHY_PROD_01`. Índice y pregunta de seguimiento sin tocar.

### v7.11 — La línea roja de salud dentro de los candados, y el texto interno fuera de ellos (13 sep 2026)

Quinto y último arsenal auditado con el Director con los lentes del día (activo · léxico del gremio · texto interno servido · carga) más el de salud, que aquí es el que pesa. Comprobado en Supabase: las «secciones internas» y el bloque de FAQ_04 **no** se sirven; lo que sigue sí.

**Salud.** `CIENCIA_04` decía *«la tecnología de extracción dual elimina la barrera y garantiza asimilación completa por el sistema gastrointestinal»* —la afirmación de absorción con *garantiza* que el 26 ago se retiró del pie y sobrevivía en el cuerpo—; ahora en prosa: extracto, no polvo; seis variedades; cultivo de tejidos; hidrosoluble. `CIENCIA_01` pierde *«el cuerpo tiene que poder absorberlo»* y *«secreto industrial»*. `BEB_05` *«adaptógeno milenario»* y `FAQ_01` *«desde hace siglos»* salen por la regla del prompt (nunca situar el producto en la medicina). `BEB_03` tenía la cifra al revés (*13 tazas de café convencional = 1 de Ganocafé*), en tuteo y sin fuente: queda *«bastante menos que un café convencional»*. **Las columnas Beneficio de los candados**, que salen literales siempre: `BEB_01` *Claridad mental* → *Café negro puro*, *Satisface sin culpas* → *Café y chocolate*, *Piel, cabello, articulaciones* → *Colágeno para las articulaciones*; `SUP_01` y `PROD_OVERVIEW` *Claridad mental, enfoque* → *Para llegar despierto a la tarde* / *el micelio del hongo*; `PERS_01` *anti-inflamatorio* → *piel suave*, *Reduce caída* → *Brillo y limpieza suave*, *Renovación celular* → *Piel suave al tacto*. **Revisado y no tocado, a criterio del Director:** `BEB_02` (*amortigua la cafeína… sin acidez*), calibrado en agosto y validado por la investigación.

**Texto interno y léxico.** `PROD_OVERVIEW` servía dentro del candado *«La lógica operativa no es vender productos individuales — es reasignar el gasto que el hogar ya hace en bienestar hacia un activo con ingreso recurrente… sin persuasión comercial»* (marco retirado del gasto del hogar, *operativa*, *activo* como el negocio): fuera. *«del ecosistema»* → *«de Gano Excel»* (`PROD_OVERVIEW`, `BEB_01`), *«ecosistema cerrado»* → *«conjunto cerrado»* (`LUV_01`). `PROD_04` *«para mi canal»* → *«para mi negocio»* (título e índice: medido). `SUP_02` *«la gente»* → *«se asocia»*; `FAQ_04` *Atleta/Activo* → *Deportista*, *Schokoladde* → *Schokolade*, *Shampoo P&B* → *champú Piel&Brillo*; `BEB_04` *personas sensibles* → *quien es sensible a la cafeína*. `CIENCIA_05`: línea duplicada, *«Regulador más estricto»* → *«Regulador sanitario de Australia»*, fila *ISO 9001:2000* fuera (norma reemplazada en 2015, sin certificado que verificar).

**Cabecera y pie.** El título decía *Lujo Clínico* (etiqueta retirada); la cabecera pasa de nueve versiones a tres (las demás abajo, verbatim); el pie *«Versión 6.0 JOBS/NAVAL, 17 enero 2026»* se va. Precios intactos, todos con punto. Despliegue del arsenal entero con el orden sin ventana.

#### Historial movido desde la cabecera (verbatim, 13 sep 2026)

**v7.8 (22 ago 2026):** La pregunta de seguimiento de LUV_00 nombra el sistema Luvoco, para que el «sí» recupere la tabla de precios (LUV_01) y no vuelva al mismo fragmento. Sin cambios de precios ni CV/PV.

**v7.7 (22 ago 2026):** BEB_07 sitúa el Clásico en el registro premium del resto de la línea —cuerpo, aroma y amargo justo, el de una buena cafetería—, y la línea Luvoco gana una puerta corta, LUV_00, que responde la pregunta genérica por el café Luvoco como experiencia (extracción a presión, tres intensidades elegidas por paladar) con hechos del fabricante; la tabla de precios sigue en LUV_01. El detalle, en el CHANGELOG. Sin cambios de precios ni CV/PV.

**v7.6 (22 ago 2026):** La nota de versión y las cabeceras de BEB_09 y PERS_03 dejan de citar lo que rechazan — las dos viajan dentro de texto indexado, así que enunciarlo era dictarlo. El criterio queda en afirmativo; el motivo, en el CHANGELOG. Sin cambios de precios ni CV/PV.

**v7.5 (20 ago 2026):** **Los 22 productos tienen respuesta propia.** Faltaban 16 —entre ellos el Ganocafé Clásico, que al preguntarse devolvía la ficha del 3 en 1 con su composición, su presentación y su precio, todo incorrecto para el producto preguntado—. El deseo se construye desde lo SENSORIAL y el ritual (el amargo justo, la espuma de cafetería, la piel sin tirantez), no desde la salud: es lo que se puede prometer sin exponer a nadie y es lo que la persona comprueba el primer día. ⚠️ De la ficha del catálogo web se tomaron los HECHOS —ingredientes, preparación, presentación, precio— y se dejaron fuera sus `benefits`: la declaración de órgano y la de mecanismo viven fuera de este arsenal. El detalle, en el CHANGELOG. ⚠️ Cada respuesta dice por qué existe FRENTE A SUS HERMANAS, que es lo que decide una compra dentro de una misma línea. ⚠️ Cápsulas de Ganoderma: **una al día** (Director, 20 ago) — la ficha web decía dos y con eso el frasco duraría mes y medio, no tres. Sin cambios de precios ni CV/PV.

**v7.4 (19 ago 2026):** Los candados de las tablas por categoría dejan de enunciar lo que no existe — toda aclaración de nombres va en afirmativo, y el adjetivo de dosis se retira de los suplementos (criterio INVIMA: se describe la presentación, no el efecto). Sin cambios de precios ni CV/PV.

**v7.3 (7 ago 2026):** "Flujo de caja" retirado (decisión del Director): PROD_02 "estabilidad del ingreso" · PROD_OVERVIEW (verbatim_lock) "activo con ingreso recurrente". Sin cambios de precios ni CV/PV.

**v7.1 (10 May 2026):** Cleanup léxico "tecnología celular" → "tecnología propietaria de bioactivación" / "tecnología de bioactivación" (alineación servilleta v3 SLIDE 3)

### v7.10 — Nace RUTINA_01 (cómo se toman a lo largo de un día); las respuestas de bienestar cierran hacia él (3 sep 2026)

Auditoría de la prueba del Director. `CIENCIA_03`, `FAQ_01` y `FAQ_02` cerraban con *«¿Le muestro cómo se integra en el día a día?»*: sin fragmento destino, y con «día a día» como patrón del clasificador hacia `EAM_01`. En la prueba el «sí» recibió Compartir y Recibir como contexto y el modelo compuso: «en lugar del café de siempre» (marco de consumo diario retirado), «no lo compran a un tercero» (fantasma negado), «ese hábito mensual», una afirmación de cultivo propio que ningún fragmento respalda, y un producto inexistente (*Ganocelium*).

**Qué espera la persona al aceptar esa oferta** (investigación breve, base conductual): no más beneficios, que ya recibió, sino **verse un día**: en qué momentos, qué producto, cómo se prepara, cuántos al día, para quién de la casa. Intenciones de implementación (Gollwitzer): «cuando pase X, hago Y» multiplica el seguimiento frente a la intención abstracta; anclar el producto a un momento que ya existe (Fogg) es lo que lo vuelve rutina; un día que se puede imaginar se juzga fácil. Por eso `RUTINA_01` es un horario —mañana, almuerzo, noche— con hechos de las fichas y cero beneficios, y la oferta nueva —*¿Le muestro cómo se toman a lo largo de un día?*— va literal y aparte en su índice. Cierra hacia el catálogo con precios, que tiene candado.

**`CIENCIA_03` reescrito** (aprobado por el Director): nombra las cuatro líneas para que nadie salga pensando que esto es café —lo único que se tomó del borrador de Gemini—; se descartaron de ese borrador «operan» (palabra retirada), «sin tener que sugestionarse» (mete el placebo), «reemplaza sus productos diarios» y «un hábito que ya tiene» (marco de consumo diario), «la digestión es ligera» (declaración de órgano) y «lo mejor es que no tiene que obligarse» (fantasma negado). Sale «la diferencia entre un empujón y un hábito». Sin cambios de precios.

### v8.0 — Cierra la auditoría del catálogo: instrucciones internas que se le servían al modelo (26 ago 2026)

Cuarta y última fase. Aquí apareció un defecto **estructural**, no de copy, y explica por qué el archivo se degradaba solo.

⛔ **Cinco instrucciones internas viajaban DENTRO del cuerpo servido.** El fragmentador recorta el `[Concepto Nuclear]` y **nada más**, así que todo lo que esté fuera llega al modelo como texto:

- `PROD_01` y `PROD_02` traían *"**[CONTEXTO: Solo para preguntas sobre estrategia de negocio, NO para consultas de consumidor]**"* — una nota para quien edita, escrita **en negativo**, servida en cada turno en que ganaba el fragmento.
- Tres fragmentos de bebidas traían *"**[MODO CONSULTOR DE LIFESTYLE & BIENESTAR]**"*, que es el rótulo del modo del system prompt, no contenido.

Es el mismo defecto que el *Protocolo Guante Blanco* de `arsenal_avanzado`. **Toda nota para quien edita va dentro del `[Concepto Nuclear]`, que es lo único que se recorta.**

⛔ **Ocho encabezados de sección se servían pegados al fragmento anterior.** `## CATEGORÍA 1: BEBIDAS FUNCIONALES` cerraba el cuerpo de `PROD_OVERVIEW`; `## CATEGORÍA 4: CUIDADO PERSONAL` cerraba el de `SUP_01`; y `## RESUMEN EJECUTIVO` arrastraba tras `FAQ_04` una tabla de precios y la línea *"100% hidrosoluble (**absorción garantizada**)"*. El fragmentador toma todo hasta el siguiente `###`, así que un encabezado suelto entre dos respuestas se convierte en el remate de la primera.

**La cabecera del archivo también afirmaba la absorción:** su concepto nuclear terminaba en *"Biodisponibilidad 100%"*. No se sirve, pero es lo primero que lee quien vaya a editar — y hoy fue exactamente así como se propagó el error por todo el bloque viejo.

**Las 13 preguntas de cierre que faltaban.** El catálogo pasa de **6 a 43 de 43**. Las cuatro tablas por categoría —`BEB_01`, `LUV_01`, `SUP_01`, `PERS_01`, con candado— la reciben **fuera del candado**, y cierran ofreciendo el producto concreto: *"¿sobre cuál quiere que le cuente?"*, que es el paso que sigue a ver una lista.

---

**Balance de la auditoría completa del catálogo (v7.7 → v8.0):**

| | Antes | Ahora |
|---|---|---|
| Fragmentos con pregunta de cierre | 6 / 43 | **43 / 43** |
| Afirmaciones de categoría sanitaria falsas en bloque | 2 | 0 |
| Afirmaciones falsas sobre alérgenos | 1 | 0 |
| Consejo médico servido | 1 | 0 |
| Promesas de ingreso con garantía y plazo | 1 | 0 |
| Afirmaciones de absorción o biodisponibilidad | 4 | 0 |
| Instrucciones internas servidas al modelo | 5 | 0 |
| Encabezados de sección servidos como contenido | 8 | 0 |
| Títulos truncados por el fragmentador | 5 | 0 |

⏳ **Lo que queda anotado:** los precios en COP de 29 cuerpos, que van con el pendiente general de moneda · los 25 títulos largos, que cargan los nombres coloquiales del prospecto y se miden antes de cortar · y la composición del resto de productos contra la ficha del fabricante, de la que se verificaron los ocho que afirmaban algo.

Verificación: clasificador 58/58 · guardarraíles de salud y negocio en verde · 0 frases vetadas sobre 172 fragmentos · benchmark 37/40 puesto 1, 40/40 top 3.

---

### v7.9 — El catálogo tenía dos generaciones de texto, y la vieja no la tocó nadie (26 ago 2026)

Tercera fase, y la de más riesgo del corpus entero.

**El diagnóstico:** la reescritura del 22 de agosto —la que retiró las declaraciones de salud— tocó la página `/sistema/productos` y los 22 productos. **Los bloques `PROD_*`, `CIENCIA_*` y `FAQ_*` quedaron en su versión de enero**, la que el propio archivo rotula *"v6.0 JOBS/NAVAL"*: jerga de consultoría, mecanismo fisiológico, *"el Director"* (retirado el 8 ago) y `FAQ_04` sirviendo una línea de changelog como contenido.

⚠️ **Y mi primer barrido no los vio.** Pasé el criterio del guardarraíl —enfermedad, órgano, adelgazamiento, clase farmacológica— y dio cero. Estos fragmentos usan **el vocabulario del mecanismo**: *metabólico · biológico · absorción · biodisponibilidad · inmunológico*, que no estaba en el patrón. **El guardarraíl de producción tiene el mismo hueco**, y por eso ninguna de estas frases habría sido bloqueada.

**Lo que estaba desplegado:**

- **`FAQ_01` daba consejo médico.** *"Consultar médico si: toma **anticoagulantes**, usa **inmunosupresores**, tiene **cirugía programada (suspender 2 semanas antes)**"*. Dos clases farmacológicas —que el guardarraíl bloquea por nombre— y una **instrucción clínica**. Más *"2.000+ años sin toxicidad reportada"* y *"efectos secundarios <5% usuarios"*, dos afirmaciones de seguridad con cifra.
- **`PROD_02` prometía ingreso con garantía y plazo:** *"esto **garantiza** que el Director perciba **regalías ininterrumpidas** (Lifetime Value **superior a 36 meses**) por un esfuerzo ejecutado **una sola vez**"*. Garantía, duración, esfuerzo mínimo y léxico retirado, en una frase. Más *"el sistema metabólico del usuario experimenta la diferencia biológica"* y una retención del 85% sin fuente.
- **`FAQ_02` era una tabla de efectos fisiológicos por plazo:** *"Proceso Biológico · optimización del ciclo de sueño · Soporte inmunológico documentado · optimización de procesos digestivos · Fortalecimiento de respuesta inmune"*, todo *"respaldado por la **absorción del 100%**"*.
- **`CIENCIA_04`** explicaba que *"la pared celular de quitina no digerida **bloquea la absorción**"*. La regla está escrita: **la composición se afirma; la absorción no.**
- **`FAQ_04` arrastraba un bloque entero** que se le sirve pegado por detrás, con *"100% hidrosoluble (**absorción garantizada**)"* — una garantía fisiológica — y *"proceso protegido por secretos industriales"*, que no aporta y suena a que hay algo que esconder.
- **`PROD_01`** hablaba de *"tecnología propietaria de bioactivación de **grado médico**"* en *"una bebida que el mercado consume por **necesidad biológica diaria**"*.
- **`PROD_03`** afirmaba *"**sin competencia**: nadie más ofrece pasta con Ganoderma"*, y **`PROD_05`** hablaba de *"validar la **respuesta biológica**"* y *"optimización de **dosis**"*, que es lenguaje farmacéutico.
- **`FAQ_03`** ofrecía una combinación para *"**inmunidad máxima**"*.

**Y `CIENCIA_05` no respondía su propia pregunta.** Se titula *"¿Quién fundó Gano Excel?"* y entregaba credenciales y una tabla de certificaciones. El dato estaba en el corpus —`CIENCIA_01` dice que es un micólogo malasio que estudia el hongo desde 1983— y ahora lo responde de frente.

**Los nueve reescritos con el criterio vigente:** sensorial y verificable, sin mecanismo ni absorción ni dosis, y con pregunta de seguimiento. `FAQ_02` quedó alineado con `CIENCIA_03`, que era la versión ya aprobada.

⚠️ **`FAQ_01` conserva la remisión al médico, sin nombrar fármacos:** *"si usted está en tratamiento médico o tiene alguna condición, coméntelo con su médico antes — igual que con cualquier alimento o suplemento nuevo"*. Se puede ser prudente sin dar indicaciones.

**Y cinco títulos más cortados por el fragmentador** —`CIENCIA_01`, `CIENCIA_02`, `CIENCIA_03`, `BEB_02`, `BEB_03`— por el formato de varios pares de comillas. Es el tercer arsenal con el mismo bug. `CIENCIA_03` había quedado con el título *"¿Qué beneficios tiene?"* a secas: tres palabras, en el fragmento de más riesgo del corpus.

**Lo que se revisó y NO se tocó, con su motivo:**
- **Los cierres repetidos por familia** —cinco fragmentos de cuidado personal ofrecen *"el resto de la línea"*— son **correctos por diseño**: son productos hermanos y el paso siguiente es el mismo. La repetición la maneja la regla del system prompt.
- **Los 25 títulos largos** cargan los nombres coloquiales del prospecto (*"el chocolate de los niños"*, *"schokoladde"*, *"choko rico"*), que son disparadores valiosos. Se miden antes de cortar.
- **Los precios en COP de 29 cuerpos** van con el pendiente general de moneda.

Verificación: los cinco vectores de riesgo a cero en producción · clasificador 58/58 · guardarraíles de salud y negocio en verde · 0 frases vetadas · los fragmentos reescritos encabezan sus consultas (0.672 · 0.597 · 0.692).

---

### v7.8 — Una afirmación falsa sobre un alérgeno, verificada contra el fabricante (26 ago 2026)

Segunda fase. El Director pidió **verificar antes de retirar**, con dos fuentes: `ganoexcel.com.co` y `ganoexcel.us`. Y puso el criterio: *"no quiero dar una respuesta técnica; nuestra respuesta tiene que generar el deseo de tomar o utilizar, no fricción. Además en doce años nadie me ha preguntado por los alérgenos."*

**Primero se miró qué afirma el catálogo**, para verificar solo eso: de 43 fragmentos, **ocho** hacen una afirmación de composición. El resto construye desde lo sensorial, que es la doctrina.

⛔ **`BEB_11` decía algo FALSO sobre un alérgeno.** El texto era *"cacao suizo puro, **sin leche**, con el extracto de Ganoderma adentro. **Tres ingredientes y nada más**"*. La ficha del fabricante en ganoexcel.com.co lista **cacao, azúcar refinada, crema no láctea y leche desnatada en polvo**.

**Sí lleva leche.** Alguien que la evite la habría tomado por lo que nosotros escribimos — y eso no depende de que pregunte por alérgenos: se lo estábamos afirmando sin que preguntara. Salió también *"cacao suizo"*: el nombre del producto es alemán y ningún material del fabricante declara ese origen.

**Dos correcciones menores del mismo barrido:**
- `BEB_08` decía *"no lleva endulzante — el dulce sale de la leche"*. La leche está confirmada; **el endulzante no lo dice ninguna fuente**, lo estábamos afirmando por nuestra cuenta. Reescrito hacia lo cremoso, que sí es verificable y vende igual.
- `BEB_02` repetía el término del fabricante *"crema no láctea"* — que en la ficha aparece con **caseinato de sodio (proteína de la leche)** entre paréntesis. Repetirlo era técnicamente fiel y prácticamente engañoso. Hoy dice *"café premium con crema y azúcar"*: menos técnico, más apetecible y sin el término que induce a error.

**Lo que se verificó y estaba BIEN, con su fuente:**
- `PERS_03` — *"leche de cabra"* ✅ confirmado: la ficha dice *"enriquecido con Ganoderma lucidum y leche de cabra"*.
- `SUP_02` — *"Cordyceps sinensis, 500 mg por cápsula"* ✅ confirmado por la ficha colombiana.

⚠️ **Y de ahí sale la regla de método, que es lo que más va a servir: la composición se verifica contra `ganoexcel.com.co`, NUNCA contra `ganoexcel.us`.** Son formulaciones distintas por mercado, y se comprobó el mismo día: el Cordygold estadounidense es **Cordyceps militaris 450 mg** y el colombiano **sinensis 500 mg**. Usar el sitio de Estados Unidos —que es el que sí publica listas completas de ingredientes— habría metido un error donde hoy no lo hay.

⚠️ **El criterio del Director queda escrito en la cabecera de BEB_11:** el deseo no se construye con la ficha, se construye con el momento. La composición se dice solo cuando aporta al deseo — y entonces tiene que ser cierta.

Verificación: clasificador 58/58 · guardarraíl de salud verde · 0 frases vetadas · `BEB_11` sigue encabezando su consulta (0.660).

---

### v7.7 — La categoría sanitaria dejaba de ser cierta en bloque (26 ago 2026)

Primera fase de la auditoría del catálogo. Cierra el pendiente más viejo del archivo: el que la auditoría del 17 de agosto dejó anotado como *"el disclaimer global falso para 7 de 19"*.

**Los 22 productos tienen TRES tipos de registro sanitario, no uno.** Los números reales están en `src/lib/wa-productos.ts`, que es la fuente que Queswa dicta por producto:

| Tipo | Qué es | Cuántos |
|---|---|---|
| **SD** | Suplemento dietario | **3** — Ganocafé 3 en 1, Ganocafé Clásico, Cápsulas de Ganoderma |
| **NSA** | Alimento | **12** — Ganoricos, Rooibos, Spirulina, Schokolade, Reskine, Excellium, Cordygold y las tres Luvoco |
| **NSOC / NSO** | Cosmético | **6** — pasta dental, dos jabones, champú, acondicionador, exfoliante |

Más la máquina Luvoco, que es dispositivo con certificado CE.

**Y el catálogo lo declaraba mal dos veces, en direcciones opuestas.** La tabla de certificaciones decía *"INVIMA Colombia · **Registros SD vigentes**"*, presentando los 22 como suplemento dietario cuando solo tres lo son. Y el disclaimer decía *"los productos Gano Excel son **alimentos funcionales**"* — los 22, **incluidos el champú, los dos jabones, el acondicionador, el exfoliante y la pasta de dientes**.

Las dos afirmaciones eran globales, y ninguna de las dos podía ser cierta para todo el catálogo. Hoy la tabla dice *"registro sanitario vigente para cada producto"* y el disclaimer distingue las tres categorías, conservando lo que protege: **ninguno es un medicamento**.

⚠️ **La categoría no se afirma en bloque nunca más:** se dice por producto, o se dice que depende del producto. Anotado junto al disclaimer.

---

**Lo que el barrido encontró y NO hizo falta tocar, con su motivo:**

Se pasó el criterio del guardarraíl de salud —la línea roja verificada contra INVIMA, SIC, Meta y FDA/FTC— sobre **los 43 cuerpos servidos**, buscando enfermedad, adelgazamiento, curar o prevenir, declaración de órgano, mecanismo celular, ciencia citada y clase farmacológica.

**Cero hallazgos reales.** El único match fue la palabra *curar* dentro del propio disclaimer, negándola. La reescritura del 22 de agosto —la que retiró las declaraciones de órgano y de mecanismo— hizo su trabajo y el catálogo está limpio en ese frente.

`CIENCIA_03`, que es el fragmento de mayor riesgo del corpus (*"¿qué beneficios tiene?"*), usa la forma aprobada por INVIMA —*"apoya el funcionamiento **normal** de sus defensas"*— y construye el resto desde lo sensorial y el ritual, que es la doctrina.

⏳ **Sigue abierto el otro pendiente del 17 de agosto:** la composición producto por producto contra la ficha del fabricante —**catorce de veintidós con discrepancia**, incluidos alérgenos omitidos—. Eso pide verificación externa contra ganoexcel.com.co, producto por producto, y no se resuelve con un barrido de texto.

---


### v7.9 — PROD_04 deja el registro viejo (22 ago 2026)

Era el único fragmento del catálogo que seguía hablando como hoja de cálculo: *«lógica financiera en dos niveles»*, *«terminal de activación»*, *«retorno sobre terminal: en 12 meses el consumo supera 2,3× el valor de la máquina»*, *«$110.900/mes × 12 = $1.330.800/año»*. Dos problemas: el léxico retirado, y una proyección de retorno con cifra anual que además asume una caja al mes como hecho. Le llega a quien pregunta *«cómo funciona el modelo Luvoco»* (0.586, primero). Reescrito desde el negocio y por mecanismo —la máquina se compra una vez, las cápsulas son las que se repiten, y son exclusivas de la máquina—, sin proyectar; cierra con la misma pregunta de LUV_00, que recupera la tabla LUV_01 (medida como aceptación). Aprobado por el Director.

### v7.8 — El «sí» al Luvoco llega a la tabla (22 ago 2026)

Segunda prueba del día. A *«¿Le muestro las tres intensidades con su precio?»* la persona dijo «sí», la aceptación buscó con esa pregunta, y el vector devolvió otra vez LUV_00 (0.525) — LUV_01, la tabla con los precios, ni aparecía en el top-6. Sin cifras el modelo rellenó: derivó al equipo y agregó una frase de margen de reventa que no existe en ningún arsenal. Era la regla de *no cerrar con una pregunta que el arsenal no pueda atender*, incumplida por medir la pregunta de entrada y no la aceptación de salida. La pregunta pasa a *«¿Le muestro el sistema Luvoco con sus precios?»* → LUV_01 a 0.644, y con candado se sirve sola. **Criterio nuevo para toda pregunta de seguimiento: se mide también como consulta de aceptación.**

### v7.7 — El Clásico es premium, y el Luvoco tiene puerta (22 ago 2026)

Dos hallazgos de la prueba del Director en el canal, el mismo día.

**BEB_07 (Ganocafé Clásico).** El párrafo sensorial decía *"en taza es el mismo café de siempre"* — escrito para honrar al purista que no quiere que le mejoren el tinto, pero ejecuta el marco del estante del supermercado que el resto del arsenal prohíbe (PROD en `arsenal_inicial`: *"jamás en el estante del supermercado"*), y el modelo lo copió textual en el chat. Queda: *"En taza es un café premium — cuerpo, aroma y el amargo justo, el que uno espera de una buena cafetería"*. La fidelidad al purista sigue en la primera línea.

**LUV_00 (nuevo).** *"¿Y los beneficios del café Luvoco?"* no tenía a dónde llegar: «luvoco» a secas enrutaba a LUV_01, que es la tabla bajo candado (máquina + tres cápsulas + compatibilidad), y el candado se sirve solo; LUV_02–04 son por cápsula y PROD_04 habla en el registro viejo (*"terminal de activación"*, *"retorno sobre terminal"*). El modelo compuso bien, pero admitió que *"no tenía detallados"* los beneficios. Fragmento **corto** a propósito —es lo que abre puertas, medido el 17 ago— que describe el café como experiencia: extracción a presión, tres intensidades por paladar, la máquina se compra una vez y las cápsulas se repiten. Hechos verificados en luvoco.ganoexcel.com.co: café molido tostado infundido con betaglucanos de Ganoderma lucidum, 8 g por cápsula, Suave de acidez pronunciada · Medio equilibrado · Fuerte amargo y ahumado. Por indicación del Director no se describe la crema. ⏳ PROD_04 sigue en registro viejo — pendiente.

**En el mismo día, fuera del arsenal:** el cierre de WhatsApp (`wa-radicacion.ts`) dejaba de reconocer como digresión una frase nominal corta sin signo ni verbo de pedido (*"Y LOS BENEFICIOS DEL CAFÉ LUVOCO"*, seis palabras) y pedía el nombre completo en vez de responder — ahora cuenta tema y producto nombrado; el texto dictado del simulador GEN5 y los pines de renta/GEN5 del motor decían *"el viernes de la semana siguiente a la compra"* / *"a medida que las compras ocurren"*, cadencia más rápida que la real (el ciclo se paga el segundo viernes tras su cierre) — ahora *"por ciclos semanales, cada viernes"*; y el enlace al catálogo (`/{slug}/productos`) lo emite el webhook en vez de improvisarlo el modelo.

### v7.6 — Lo que se rechaza deja de escribirse donde el modelo lo lee (22 ago 2026)

Salió de auditar `/sistema/productos`, la página web del catálogo, donde **22 declaraciones de salud llevaban meses publicadas**: mejora de circulación, funcionamiento de riñones y pulmones, prevención de placa dental, protección celular, desarrollo de huesos, función sexual. La vara es el catálogo de la Sala Especializada del INVIMA que se descifró el 17 ago: solo aprueba la forma *"contribuye al funcionamiento **normal** de X"*, exige el 100% del valor de referencia diario, y **no menciona Ganoderma ni una vez** — todo claim del hongo vive fuera del carril blindado. La página quedó reescrita desde lo sensorial y el ritual; se conservan energía, vitalidad, antioxidante, adaptógeno y defensas, que son la línea verificada.

**Lo que cambió aquí son dos líneas, y las dos son el mismo error nuestro.** La nota de versión de v7.5 explicaba qué se había dejado fuera **citando las frases textualmente**, y la cabecera `[Concepto Nuclear]` de BEB_09 prohibía nombrando: *"nunca una comparación con azúcares ni una promesa de control de peso"*. Las dos viajan dentro de texto que el modelo lee —el documento padre se indexa, y la cabecera va dentro del fragmento—, así que enunciarlas era dictarlas. Es el elefante rosado, y es la tercera vez que cae en este proyecto.

Las dos se reescriben en **afirmativo**, diciendo dónde SÍ vive el vocabulario: la nota remite a este CHANGELOG, y BEB_09 dice que la respuesta vive en el sabor y en el momento del día. El motivo puede escribirse aquí porque este archivo **no se indexa**; ese es todo el criterio de reparto.

**Del guardarraíl:** `wa-guardarrail-salud.ts` dejaba pasar las 22 — miraba enfermedad, mecanismo, adelgazamiento y ciencia citada, nunca la declaración de órgano. Cerrado con tres patrones, dejando fuera a propósito el **sistema inmune** (práctica de mercado que el fabricante usa y que ninguna sanción del período castigó) y las **articulaciones** (el colágeno sí tiene declaración aprobada, Acta 10 de 2017, ahora citada textual en el Reskine). Verificado en las dos direcciones: 0 de 114 declaraciones cruzan, y ninguna línea de los cuatro arsenales se bloquea por los patrones nuevos.


### v7.2 — Verbatim lock en tablas + PROD_OVERVIEW (22 May 2026)

Causa: ante "¿Cuál es el producto?" Queswa alucinaba nombres simplificados ("Ganotea" en lugar de **Oleaf Gano Rooibos**, "Gano Cocoa" en lugar de **Gano Schokolade**, "Gano Supreme" inexistente, "Ganocafé Negro" en lugar de **Ganocafé Clásico**) y omitía la categoría completa de **Suplementos** (mencionando solo 2 de 4 categorías reales).

Diagnóstico: el catálogo SÍ estaba fragmentado (25 fragments en Supabase + doc maestro de 17,664 chars). La nota previa en CLAUDE.md decía que "no está fragmentado" — era falsa. El problema real: las tablas canónicas no tenían `<verbatim_lock>`, así que el modelo parafraseaba con nombres simplificados aunque tuviera la tabla exacta en contexto.

**Cambios v7.2:**
- **PROD_OVERVIEW (NUEVO)**: vista global de las 4 categorías canónicas en `<verbatim_lock>` — responde "vista general del portafolio", "categorías de productos", "¿cuál es el producto?". **Crítico: NUNCA omitir Suplementos ni LUVOCO.**
- **BEB_01**: tabla 9 bebidas envuelta en `<verbatim_lock>` + triggers ampliados ("productos", "bebidas") + nota explícita de productos inexistentes (Ganotea/Gano Cocoa/Ganocafé Negro).
- **LUV_01**: tabla sistema LUVOCO (4 productos) en `<verbatim_lock>`.
- **SUP_01**: tabla 3 suplementos en `<verbatim_lock>` + nota "es 1 de 4 categorías — NUNCA omitir" + aclaración "no existe Gano Supreme".
- **PERS_01**: tabla 6 cuidado personal en `<verbatim_lock>`.

Deploy: `node scripts/actualizar-fragmentos-catalogo-v7.2.mjs`. 5/5 fragments actualizados con embeddings duales (voyage-large-2 + voyage-3-lite) y `metadata.is_fragment = true`.

**Bug pendiente parcial:** CV/PV todavía faltantes en respuestas individuales por producto (PROD_*, BEB_02-06). Ver `docs/handoff/queswa/HANDOFF-QUESWA-PRECIOS-CVPV.md`.

### v7.0 — Lujo Clínico (Abr 2026)

22 productos + ciencia (Ganoderma Lucidum, Cordyceps), audiencia premium pan-americana. ~20KB total. Estructura por categorías: Bebidas funcionales (9), LUVOCO (4), Suplementos (3), Cuidado Personal (6).

---

## arsenal_marca_personal (tenant `marca_personal`)

### v1.1 — Calibración Luis Cabrejo (Abr 2026)

11 respuestas: QUIEN, HIST, VISION, METOD, ACTIVO, OBJ, CONTACTO. Para `luiscabrejo.com`.

---

## arsenal_marca_personal

### v2.6 — `OPER_01` también responde el cobro al cliente (8 oct 2026)

*«¿Yo tengo que cobrarles?»* recuperaba `COMP_BIN_06` (*¿qué necesito para cobrar el Binario?*): *cobrar* tiene dos sentidos —cobrarle al cliente y recibir la comisión— y el índice de `OPER_01` lo nombraba de pasada. Sin respuesta aprobada, el motor improvisaba: *«la mayoría de los modelos que la gente conoce funcionan así: usted vende, usted cobra, usted persigue el pago»* y *«no hay factura que enviar, no hay dinero que recibir, no hay cobranza que hacer»* (habla de cómo lo hacen otros, lista de ausencias, y *no hay dinero que recibir* desmiente la comisión). El cuerpo de `OPER_01` ya lo respondía —*la empresa cobra, empaca y despacha*— y no cambia. Índice nuevo: *«Me toca guardar producto en la casa, tengo que tener inventario, empacar o hacer envíos. Yo tengo que cobrarles a mis clientes, quién les cobra, quién recibe la plata del pedido. Quién despacha y cómo les llega el pedido.»* Medido sobre el corpus real: las seis formas de *cobrarle al cliente* pasan de 2/6 a 6/6 (dos con Δ0.007); las del Binario, la comisión y los PV siguen en `COMP_BIN_06`, `COMP_GEN5_07`, `FREQ_17` y `COMP_PV_02`; `FREQ_33` y `ACTIVO_02` conservan las suyas (15/15). Con el modelo real, 8/8 por pregunta con el cuerpo exacto y 0/8 con lista. Aprobado por el Director en el chat.

### v2.5 — `ACTIVO_02` bajo candado (8 oct 2026)

Con el índice nuevo `ACTIVO_02` ya se recuperaba, pero sin candado el motor respondía en el orden de la pregunta: con 8 muestras, lista de ausencias 5/8 y Gano Excel primero 6/8. Bajo `<verbatim_lock>` (el cuerpo aprobado en v2.3, sin cambiar una palabra): 0/8, 0/8 y texto exacto 8/8. Meter la cortesía dentro del candado, como en `OPER_01`, salió peor (etiquetas visibles 4/10): el motor igual escribe la suya. Las etiquetas que a veces pega se quitan en el widget de luiscabrejo.com (`src/lib/queswa-videos.ts`, commit `8f413af`), en pantalla y en voz. ⚠️ El Concepto Nuclear de un fragmento viaja al modelo con el fragmento: se deja neutro y sin describir la falla, para no sembrarla. Aprobado por el Director en el chat.

### v2.4 — `ACTIVO_02` se encuentra y nace `OPER_01` (8 oct 2026)

Dos hallazgos de la prueba en vivo de v2.3, medidos contra el corpus real que lee luiscabrejo.com (marca_personal + los fragmentos de creatuactivo_marketing):

- **`ACTIVO_02` no se recuperaba** con *«¿Qué pone Gano Excel, qué pone Queswa y qué pongo yo?»*: ganaba `CRED_05` (Gano iTouch vs Gano Excel, 0.614), el atractor de toda pregunta que nombra al fabricante, y el motor improvisaba. Índice nuevo, con la voz del prospecto adelante: *«Qué pone Gano Excel, qué pone Queswa y qué pongo yo. Quién hace cada cosa y cómo se reparte el trabajo. Por qué la tecnología hace el noventa por ciento.»* → 0.652 (+0.04); *¿quién hace cada cosa?* +0.06 y *¿cómo se reparte el trabajo?* +0.07 sobre `EAM_01`. Se probaron seis índices; los que solo sumaban palabras quedaban en empate (Δ0.004).
- **`OPER_01` (nuevo, 12 fragmentos):** *«¿Me toca guardar producto o hacer envíos?»* recuperaba bien `FREQ_33`, cuyo cuerpo es afirmativo, y aun así el motor le agregaba la lista de lo que el socio no hace (4/4) y una apertura que pintaba la carga (*«nadie quiere convertir su sala en bodega»*). Ninguna instrucción del prompt lo corregía sin sembrar las tareas en otras respuestas. `OPER_01` es `FREQ_33` casi literal bajo `<verbatim_lock>`, con la cortesía dentro del candado: 6/6 la entregan exacta, 0/6 con lista o carga. Gana *¿me toca guardar producto…?* (0.692 vs 0.619), *¿tengo que tener inventario?* y *¿quién paga el envío?*; `FREQ_33` conserva *¿cómo compran mis clientes?* y *¿quién les despacha?*. Gano Excel en la primera línea es la excepción de `FREQ_33`. Aprobado por el Director en el chat.
- *«¿Yo tengo que cobrarles?»* recuperaba `COMP_BIN_06` (cobro del Binario) → resuelto en v2.6.
- ⚠️ **En vivo, pasada la caché:** `OPER_01` sale exacto. *«¿Qué pone Gano Excel, qué pone Queswa y qué pongo yo?»* ya recupera `ACTIVO_02`, pero el motor responde en el orden de la pregunta: con 8 muestras, lista de ausencias 5/8 y Gano primero 6/8 (las 4 muestras del primer A/B dieron 0/4 por azar). `ACTIVO_02` bajo `<verbatim_lock>` lo lleva a 0/8 y 0/8, pero el motor escribe su propia cortesía y pega el bloque con las etiquetas visibles (2/8; con la cortesía dentro del candado, 4/10). `OPER_01` no filtra etiquetas (0/18). Pendiente de decisión del Director: candado en `ACTIVO_02` + quitar las etiquetas en el código.

### v2.3 — `ACTIVO_02` en el orden de WHY_02 (8 oct 2026)

Abría con *«Gano Excel pone lo físico»* y el motor calcaba ese orden, contra la regla del prompt. Ahora: usted → Queswa → el fabricante sin nombre (*fabrica, cobra y despacha cada pedido hasta la puerta del cliente*) → la propiedad y el porcentaje → *«Las comisiones las paga el fabricante: Gano Excel, con 30 años en más de 60 países»* (última línea de WHY_02, literal). El título deja *«arquitectura de activos»* (vecino del retirado *Arquitecto de Activos*) por *«¿Quién hace cada cosa?»*, que es como la gente lo pregunta, y el índice suma *qué pone el fabricante, qué pone Queswa y qué pone uno*. Mismo despliegue sin ventana que v2.2; el tenant sigue en 11 fragmentos.

### v2.2 — `ACTIVO_02`: el cliente compra, usted recibe (8 oct 2026)

*«Cada cliente que llega por su enlace queda a su nombre, y por eso su recompra le paga»* → *«Cada cliente que llega por ese enlace queda a su nombre, y cada vez que vuelve a comprar, a usted le queda un porcentaje»* (forma de `WHY_02`; *ese enlace* evita el tercer *su* seguido). Aprobado por el Director en el chat. Despliegue sin ventana: padre actualizado, solo `ACTIVO_02` renombrado a `_OLD`, regenerado con el fragmentador limitado a `arsenal_marca_personal` (los otros 10 intactos) y `_OLD` borrado. El tenant queda en 11 fragmentos.

### v2.1 — Usted en los once cuerpos, y el activo con su adjetivo (6 oct 2026)

Auditoría completa de luiscabrejo.com contra `lexico-canonico.json` (sesión del 6 oct 2026, aprobada por el Director en el chat). La v2.0 había corregido la doctrina pero dejó los once cuerpos en tuteo («¿Te cuento…?», «pasas un enlace», «tú eres el dueño») y nombraba el activo como *canal de distribución* (retirado el 6 sep). Lo aplicado, 35 reemplazos:

- **Tuteo → usted** en los once cuerpos y en las once preguntas de seguimiento. Los `[Índice]` conservan la voz del prospecto («¿Cuál es tu historia?») porque se vectorizan.
- **El activo es «sistema de distribución moderna»** (Director, 6 oct 2026: *«es importante aplicar el adjetivo»*): `ACTIVO_01` (índice y cuerpo), `ACTIVO_02`, `OBJ_01`, `OBJ_02`, `PROYECTO_01`. Un sistema no consume: *«sus clientes siguen pidiendo sin que usted tenga que estar encima»*.
- `ACTIVO_02`: fuera la lista de ausencias («Tú no fabricas ni almacenas nada») → *«Gano Excel pone lo físico: fabrica, almacena y despacha, con 30 años y presencia en más de 60 países»*; el diferencial dicho como mecanismo (*cada cliente que llega por su enlace queda a su nombre, y por eso su recompra le paga*).
- `HIST_01`: «Plan por Defecto» como etiqueta → villano narrado. `HIST_02` y `VISION_01`: *vehículo* → modelo / sistema. `METOD_01`: *quien entra* → *quien inicia*.
- `PROYECTO_01`: `app.creatuactivo.com` no existe → **queswa.app, el Centro de Mando del socio**; creatuactivo.com es *la empresa de tecnología*; ganocafe.online *la tienda en línea*. Fuera *pipeline*, *constructores*, *vehículo*.
- `CONTACTO_01`: fuera la lista de ausencias («sin formularios, sin listas de espera…») → *Queswa conversa con usted en vivo… y el contacto humano llega cuando usted lo pida*.

**Lo que se revisó y no se tocó:** `VISION_01` conserva el lema de Luis; las cabeceras `[Concepto Nuclear]` no llegan al modelo. Desplegado al tenant `marca_personal` el mismo día (padre + 11 fragmentos regenerados con Voyage, sin ventana: los viejos se apartaron con sufijo `_OLD` y se borraron después). Verificado: cero términos retirados en los once cuerpos.

### v2.0 — Un arsenal entero congelado en el léxico de mayo (26 ago 2026)

Auditoría completa de los 11, y cierra la revisión de los siete archivos del corpus. Sirve a **luiscabrejo.com** desde el tenant `marca_personal`.

**Este archivo no era el caso de un fragmento desactualizado: era la generación completa.** Como vive en su propio tenant y no compite con nadie, ninguno de los barridos léxicos de los últimos meses lo alcanzó.

| Dónde | Qué decía | Retirado desde |
|---|---|---|
| `METOD_01` título y cuerpo | **El Tridente EAM**, con sus fases *Expansión · Activación · Maestría* | 8 ago |
| `METOD_01` | *"distribuir **el Mapa de Salida**"* | el embudo se **eliminó en julio**; la URL da 404 |
| `METOD_01` | *"**La Academia** es tu ventaja injusta"* | se llama **Maestría** |
| `METOD_01` | *"Queswa **califica** a los prospectos"* | *filtrar · calificar · evaluar* — **nadie filtra** |
| `ACTIVO_01` título y cuerpo | **activo empresarial** | el activo es **canal de distribución** (25 ago) |
| `ACTIVO_02` | *"tu rol es la **Dirección Ejecutiva**"* | el rol **no se nombra como cargo** (8 ago) |
| `ACTIVO_02` | la IA *"**educa** automáticamente"* | el verbo es **madura la decisión** |
| `QUIEN_01` | *"Constructor de Plataformas de Negocio y Activos Empresariales"* | título inventado; hoy **fundador**, alineado con `STORY_01` |
| `HIST_02` | *"**escalar** requería…"* | → **crecer** |

⛔ **Y el defecto más caro no era de léxico: `CONTACTO_01` mandaba a una página que no existe.** Decía *"ahí encontrarás **El Mapa de Salida** — una auditoría de 5 fases"*, y ese embudo se retiró en julio de 2026 tras meses sin conversión. **Era la llamada a la acción principal del sitio personal, apuntando al vacío.**

`QUIEN_01` decía además *"para que el constructor **administre en lugar de trabajar**"*: oponer administrar a trabajar es exactamente lo que la doctrina prohíbe — el trabajo es digno y señalarlo activa reactancia.

**Lo que se revisó y NO se tocó, con su motivo:**
- **`VISION_01` conserva *soberanía financiera***. El término está retirado en todo el corpus **con una excepción escrita: el lema de Luis**, y este fragmento *es* ese lema — *"la soberanía financiera no se trata de lujos; se trata de poder cumplir tu palabra"*. Es además la frase clave de `EPIPHANY_BRIDGE_OFICIAL.md`, el documento maestro del relato.
- **El registro es TUTEO** y se conservó en todo lo reescrito: es un sitio personal con otra audiencia, igual que ganocafe.

**Y lo estructural, idéntico a ganocafe: cero índices y cero preguntas de cierre, de once.** Se quedó fuera de la migración del 25 de agosto por la misma razón —tenant propio, sin competencia— así que se indexaba por el cuerpo entero. Hoy: **11 índices y 11 cierres**, con **10 de 11 en el puesto 1 y 11 de 11 en top 3**.

⏳ Queda un cruce menor anotado: *"¿cuál es su misión?"* la gana `ACTIVO_01` por poco y `VISION_01` cae al puesto 3 — dentro del top 3 que entrega el motor.

---

## arsenal_ganocafe (tenant `ecommerce`)

### v2.1 — De usted, y `NEGOCIO_01` sin el Mapa de Salida (11 dic 2026)

Aprobado por el Director («hazlo»), con la auditoría de léxico. El canon es *usted* en todas partes y ganocafe.online era el único arsenal que tuteaba al cliente.
- Todo el cuerpo pasa a *usted*: las preguntas de seguimiento (*¿Le muestro…?*, *¿Le cuento…?*, *¿Le ayudo…?*), el proceso de compra, la remisión al médico de `BENE_02` (*coméntelo con su médico*) y el código de distribuidor. Los `###` y los Índices se quedan con las palabras del cliente: solo sirven para la búsqueda.
- `NEGOCIO_01`: salen *El Mapa de Salida* (nombre retirado) y *la arquitectura*, y con ellos la línea del *canal de información*. Queda: *Si lo que le interesa es construir un negocio alrededor de estos productos, el punto de partida es creatuactivo.com: ahí Queswa le explica cómo funciona.*
- El prompt `ganocafe_main` no decía con qué trato hablar; desde hoy lo dice (ver CHANGELOG-system-prompts.md).
- La cabecera decía v1.0 desde marzo; ahora dice v2.1.

### v2.0 — El arsenal sin guardarraíl tenía las declaraciones de salud más graves del corpus (26 ago 2026)

Auditoría completa de los 16. ⚠️ **Contexto que cambia el peso de todo lo demás:** este arsenal sirve a **ganocafe.online** —tenant `ecommerce`, venta directa al consumidor con tráfico pagado de Google Ads— y **los guardarraíles de salud y negocio viven solo en el webhook de WhatsApp**. Lo que se escriba aquí sale tal cual.

⛔ **`BENE_02` afirmaba una interacción farmacológica.** *"Uso de **anticoagulantes** (el Ganoderma **puede potenciar su efecto**)"*, más *"trasplante de órganos o terapia inmunosupresora"* y un perfil de seguridad con porcentaje de efectos secundarios. Una interacción con un fármaco, afirmada como hecho, en un sitio de venta al consumidor. Es la frase de más riesgo que apareció en toda la auditoría del corpus.

⛔ **`BENE_01` era mecanismo celular puro:** *"activación de **células NK (Natural Killer)**"* · *"reducir la **fatiga adrenal**"* · *"los triterpenos han mostrado en **estudios preliminares** efectos moduladores sobre el **sistema nervioso**"* · *"**recuperación celular**"* · *"más de **400 estudios** publicados"*. Mecanismo, condición clínica, ciencia citada y declaración de órgano en cinco líneas.

⛔ **`OBJ_GC_01` tomaba prestada la autoridad de un centro oncológico:** *"instituciones como el **Memorial Sloan Kettering Cancer Center** mantienen bases de datos sobre su perfil de **eficacia** y seguridad"*. Citar estudios y apoyarse en un centro de cáncer es de lo primero que sanciona la SIC, y *eficacia* es término farmacológico.

**`PROD_02`** atribuía función a los compuestos (*"polisacáridos (soporte inmune) y triterpenos (modulación del estrés oxidativo)"*), y **`PROD_04`** daba posología de cápsulas contradiciendo el dato del Director del 20 de agosto: decía *"1 a 2 cápsulas"* donde la corrección dice **una al día**.

**Los cinco reescritos con el criterio verificado:** *adaptógeno*, *energía*, *antioxidante* y *"apoya el funcionamiento normal de tus defensas"* **se conservan** —son las formas que INVIMA aprueba y que el propio fabricante usa—; el mecanismo, la ciencia citada, los fármacos y los órganos salen. `BENE_01` quedó alineado con `CIENCIA_03` del catálogo, que es la versión ya aprobada. Y `BENE_02` conserva la remisión al médico **sin nombrar una sola condición clínica**: se puede ser prudente sin dar indicaciones.

⚠️ **El registro es TUTEO**, a diferencia del resto del corpus: es otro sitio y otra audiencia. Se conservó en todo lo reescrito.

---

**Y lo estructural: este arsenal no tenía índices ni preguntas de cierre — cero de dieciséis de cada cosa.**

Se quedó fuera de la migración a índices del 25 de agosto por vivir en su propio tenant, donde no compite con nadie, así que nadie lo notó. Eso significaba que **se indexaba por el cuerpo entero**, con la dilución que la investigación midió (el cuerpo es el ~47% de lo que se vectoriza y no aporta a la recuperación).

Hoy: **16 índices y 16 preguntas de cierre.** Medición con frases reales: **11 de 11 en el puesto 1.**

⚠️ **Y una lección de medición que costó una vuelta.** Con consultas de dos palabras —*"como compro"*, *"como se toma"*— el resultado bajaba a 7/11, y parecía un problema del arsenal. No lo era: se verificó que el embedding guardado es **exactamente** el reconstruido (coseno 1.0000), así que la causa era la consulta. **Una consulta de dos palabras produce un vector ruidoso y no discrimina**; las paráfrasis tienen que parecerse a lo que la gente escribe de verdad.

⚠️ **El documento padre de este arsenal SÍ tiene embedding**, a diferencia del de `arsenal_inicial`. No hace daño —`route.ts` filtra a `is_fragment === true` **antes** de la búsqueda, así que ni siquiera entra al conjunto de candidatos— pero es una asimetría que conviene conocer: mi primera medición lo incluyó y distorsionó el resultado.

⏳ **Pendiente conocido de este arsenal:** su system prompt `ganocafe_main` **tiene el catálogo de precios en duro**, así que al cambiar un precio hay que tocar los dos o quedan desincronizados.

---


### v1.5 — Alias coloquiales (Mar 2026)

16 respuestas (PROD_01–07, BENE, COMPRA, OBJ_GC, NEGOCIO, CODIGO). Para `ganocafe.online` (piloto Google Ads).

⚠️ El system prompt `ganocafe_main` tiene catálogo de precios hardcodeado. Al cambiar precios en el arsenal, **también** actualizar el system prompt con `node scripts/actualizar-system-prompt-ganocafe-v1.3.mjs`. Deben estar sincronizados.

---

## arsenal_12_niveles

### v5.4 — INV_00 remata en el simulador (29 ago 2026)

Prueba del Director: a *«¿hay una opción más económica para iniciar?»* la puerta respondió bien (Kit de Inicio, alcance en afirmativo) y cerró con *«¿le muestro qué recibe con cada opción?»*. El Flow del simulador ya tiene la tarifa del Kit (10%), así que el paso natural es que la persona vea su propia cifra: el cierre pasa a *«¿Quiere armar su propio escenario en el simulador con la tarifa del Kit?»*, con la frase que el webhook lee para reenviar el Flow. En `route.ts`, la puerta reconoce además *«inversión menor»* y *«entrada menor»* — *«hay una inversión menor»* caía en compensación y el modelo componía con dos salidas.


### v5.10 — El arsenal que le robaba consultas a los demás (26 ago 2026)

Auditoría completa de los 14. Se eligió este archivo por una razón medida: **las tres únicas consultas que el benchmark de producción no ganaba en primer puesto las ganaba este arsenal**, quitándoselas a `NET_01`, `FREQ_09` y `COMP_PV_08`.

**La causa de fondo no era el índice: era la duplicación.** Su bloque `INV_*` responde preguntas que pertenecen a `arsenal_compensacion` y a `arsenal_inicial`, con títulos casi calcados —*"¿Cuáles son los paquetes disponibles?"* es idéntico a `COMP_PAQ_01`, y *"¿Cómo completo mi recompra mensual?"* a `COMP_PV_08`—. Y como vive en los mismos tres tenants, compite con todo.

⚠️ **Y ganaba con la respuesta peor.** `INV_04` le sacaba **0.18** a `FREQ_09` en *"todos los meses debo hacer recompra"*, sirviendo la versión vieja: cinco encabezados de sección, jerga (*"la mecánica de sostenibilidad"*, *"actividad de expansión activa"*), un cierre que pedía acuerdo (*"¿tiene dudas?"*) y **una declaración de salud**. `FREQ_09`, la calibrada, quedaba tercera.

⛔ **Dos declaraciones de salud servidas:** *"productos que **benefician directamente su salud**"* (`INV_04`) y *"productos que **benefician su salud** y bienestar"* (`INV_05`).

⚠️ **Y salieron de un barrido que hice mal la primera vez.** Corrí el criterio del guardarraíl solo sobre el catálogo; al pasarlo por **el corpus entero** aparecieron estas dos, más tres en `arsenal_ganocafe` que quedan para su turno (`PROD_02` con *"cura"*, `OBJ_GC_01` con *"Cáncer"*, y una de mecanismo). **El guardarraíl de producción no ve ninguna de estas siluetas**, porque busca enfermedad, órgano y clase farmacológica, no *"beneficia su salud"*.

**Lo demás del barrido:**
- **`NIVELES_07` decía *"entre más distribuidores conecte, más **garantiza** su propio crecimiento"***. Garantía de resultado. Hoy lo dice por el mecanismo: *"entre más distribuidores tenga directamente, menos depende de lo que haga cada uno"*.
- ***"Organización"* sobrevivió al barrido de la v5.2 en tres sitios**, todos dentro de tablas y listas: la columna *"Total organización"*, *"su posición en la organización"* y *"Posición en la organización"*. Es el mismo patrón de `ADV_VAL_02` en avanzado — el vocabulario se limpia en la prosa y queda vivo en las tablas.
- **Cinco títulos** con varios pares de comillas (el bug del fragmentador, **cuarto arsenal**), **cuatro cierres que pedían acuerdo** y las tildes.

**Y el arreglo que resolvió la interferencia:** el título de `NIVELES_05` era *"¿Qué pasa si **no logro** invitar a 2 personas…"*, y ese *no logro* colisionaba con el *"no funcionó"* de quien viene de otro multinivel. Reformulado hacia la demora —*"¿qué pasa si me demoro en completar mis dos del primer nivel?"*—, que además deja de contar personas: **`NET_01` recupera su consulta y `NIVELES_05` gana la suya con más holgura** (0.581 contra 0.488).

**Benchmark de producción: de 37/40 a 38/40 en puesto 1**, 40/40 en top 3, margen medio 0.067.

⏳ **Lo que queda anotado:** `FREQ_09` sigue perdiendo por **0.012** contra `INV_05`, y `WHY_03` por 0.021 contra `OBJ_01`. Los dos correctos quedan en puesto 2 y **las respuestas ya dicen lo mismo**, así que gane quien gane el contenido es correcto. La duplicación de fondo entre `INV_*` y `arsenal_compensacion` se resuelve decidiendo quién es dueño de cada pregunta, no retocando índices.

---

### v5.9 — El Kit de Inicio deja de ser un consuelo: es el as, y ahora se juega (26 ago 2026)

**El hallazgo es de campo y le da vuelta a una recomendación mía.** Yo había argumentado que abrir el Kit en el cierre de `OBJ_02` costaba plata: al 10% frente al 17% del ESP-3, arrancar con el Kit deja el 41% de la comisión sobre la mesa. La aritmética es correcta y la conducta es la contraria. Doce años de 1-a-1 del Director:

> *"Cuando le muestro el paquete Kit de Inicio me gano su confianza de una forma enorme; lo que siente es que mi interés es ayudarlo de verdad, no ganarme un bono. Ahí no hay objeción sobre el dinero, y la mayoría inicia: 50% en el Kit y 50% en paquetes empresariales."*

Y el reverso, con sus palabras: matizar demasiado los bonos hace que la gente pregunte *"o sea que si yo arranco usted se gana 675.000 pesos"*. **El enfoque es construir mercado, no cobrar el GEN5.**

**Lo que cambió, en cuatro sitios:**

1. **`OBJ_02` cierra abriendo el Kit** — *"¿Le muestro la opción con la que puede empezar hoy mismo?"* en vez de la tabla de paquetes.
2. **`INV_00` se reescribió en la voz del 1-a-1**: se valida que cuidar el dinero es lo correcto **hoy** (*"las cosas están duras como para no cuidar el dinero"*), se dice lo que el Kit **no** trae para que decida con todo sobre la mesa —la honestidad es el motor de la confianza, no un costo—, y la subida se menciona sin fecha y sin presión.
3. **`NIVELES_03` perdió el empujón del bono.** Decía que el Kit es *"menos eficiente para un constructor serio"* y que deja *"el 41% de la comisión sobre la mesa"* — y ese fragmento le llega a quien pregunta por la inversión **mínima**, es decir justo a quien no puede pagar más. Le decía que su elección lo hace menos serio.
4. **`NIVELES_06` perdió la cifra del título** (*"¿Por qué solo $443.600?"*): el título se vectoriza **y se sirve**, así que a un visitante de Estados Unidos le llegaban pesos dentro de la propia pregunta.

**El pin de moneda del Kit** (`getPinKitInicio` en route.ts): CO → $443.600 COP · US → **$88 USD** · resto → USD con COP. ⚠️ **Son listas de precio independientes, no una conversión:** $443.600 a la tasa corporativa daría ~$98,6 USD, y `NIVELES_03` decía literalmente *"aproximadamente $98 USD"* — una cifra inventada por aritmética que llevaba tiempo desplegada. Quien actualice una debe traer la otra de su lista.

⚠️ **El pin se inyecta por el MARCADOR, no por una lista de fragmentos**: dispara cuando algún fragmento recuperado contiene `[PRECIO_KIT]`. Así el marcador se puede poner donde haga falta sin tocar route.ts, y nunca queda un `[PRECIO_KIT]` crudo servido al usuario.

---

**El hallazgo de recuperación: el índice está en voz del prospecto, pero una aceptación busca con la voz del BOT.**

En WhatsApp un *"sí"* pelado busca con **la última pregunta del bot**. `INV_00` tenía el índice escrito solo con las palabras de la persona (*"no me alcanza para el ESP-1, ¿hay algo más barato?"*), así que el «sí» al cierre de OBJ_02 la dejaba en el **puesto 3**, detrás de un fragmento de `arsenal_avanzado`.

Se añadió la oferta literal del bot como **frase propia** al final del índice: pasó de 7/8 a **8/8** en el arnés, y en producción encabeza con 0.653. ⚠️ **Fundida dentro de la línea del prospecto cae a 4/8** y arrastra las demás consultas — la frase tiene que ir sola.

**Regla que sale de aquí:** si un fragmento es el destino de una oferta escrita en otro fragmento, esa oferta va **literal y aparte** en su índice. Vale para toda pregunta de seguimiento que apunte a un destino concreto.

⏳ **Pendiente:** las dos tablas comparativas (`INV_06` y la de puntos de activación) siguen con los cuatro precios en COP duro. Su encabezado dice *"Inversión COP"*, así que no engañan, pero no se localizan. Necesitan cuatro marcadores y un pin propio.

---

### v5.8 — INV_00 estaba muerta: el título son 254 caracteres y el título se vectoriza (26 ago 2026)

`INV_00` es el **as bajo la manga** ante quien dice que no puede pagar un paquete: la puerta al Kit de Inicio. Y no aparecía **ni en el top 6 de su propio disparador** — *"¿hay algo más económico?"* devolvía NIVELES_06, y *"no me alcanza ni el más pequeño"* la dejaba en el puesto 8.

**La causa es estructural y aplica a cualquier fragmento.** El texto que se vectoriza es `title\n\níndice`, y el *title* de INV_00 eran **siete preguntas casi idénticas, 254 caracteres**. La señal quedaba repartida entre siete formulaciones del mismo pedido, así que ninguna consulta concreta la concentraba. Es la regla de *alargar diluye* operando **en el título**, donde nadie la estaba mirando: la migración a índices puso la atención en el índice y dejó los títulos como estaban.

Con **una sola pregunta** y un índice corto pasó de **5/10 a 8/10** en el arnés, y en producción encabeza sus tres disparadores (0.557 · 0.612 · 0.563) sin quitarle nada a `INV_01`.

**Lo que se revisó y se dejó:** las dos consultas que sigue sin recuperar —*"sigue siendo mucho para mí"*, *"no me alcanza ni el más pequeño"*— son **elípticas**: no nombran plata ni paquete y solo significan algo con el turno anterior. Eso es trabajo del CQR, no del índice, y ninguna variante probada las gana sin diluir el resto.

⏳ **Pendiente conocido:** `INV_00` e `INV_01` traen el precio del Kit en **COP duro**, contra la regla de moneda por país. Un prospecto con número +1 recibe pesos. Necesita pin, como el que ya resuelve FREQ_03 y COMP_GEN5_01.

---

### v5.7 — NIVELES_02 y NIVELES_07 pasan a emparejar (23 ago 2026)

«Los puntos compensados de ambos lados» y «paga sobre el lado de menor crecimiento» → cada punto del canal izquierdo se empareja con su equivalente en el canal derecho; conviene ayudar a crecer el canal que va más despacio porque cada punto que entra ahí encuentra su pareja de inmediato. Ver compensación v8.1.

### v5.6 — La cifra del nivel 12 se explica por su origen (23 ago 2026)

**El hallazgo, y es de aritmética.** Los $103.194.000 admiten DOS lecturas y la tabla no decía cuál:

- *"la suma de doce niveles"* → $25.200 × (2¹²−1)
- *"el 10% del volumen de un lado de la estructura completa"* → 4.095 × 56 CV × $4.500 × 10%

Dan el mismo número porque **son la misma multiplicación**: $25.200 = 56 CV × $4.500 × 10%, y 2¹²−1 = 4.095 = las personas de un lado. No es coincidencia, es álgebra.

Lo que lo vuelve genuinamente ambiguo es que **56 CV son dos cosas a la vez**: el Kit que cada quien compra al entrar (una vez) y las 4 cajas de la recompra mensual (todos los meses). Leído como entrada, es un acumulado; leído como recompra, es lo que ese canal produce **cada mes que consume**. Las dos lecturas son ciertas y el plan paga sobre los dos volúmenes.

**La salida no es elegir una lectura: es nombrar de qué volumen sale.** Dicho como *acumulado* subvende; dicho como *$103 millones mensuales* corona la pirámide. El fragmento ahora dice el origen: 10% de un lado, sobre una facturación de **más de $3.600 millones COP al mes** — la comisión es el **2,84%** de lo que ese canal vende.

Ese 2,84% es la pieza que faltaba. **Un número grande sin origen se lee como magia; el mismo número como tajada pequeña de una facturación enorme se lee como un negocio.** Y remata con el argumento del Director: *la compañía no paga por gente vinculada, paga un porcentaje de lo que se vende.*

**`ganancias` → `comisiones` en todo el cuerpo.** Una comisión dice de dónde viene; una ganancia, no. Se conserva en el DISPARADOR de NIVELES_02 (*"¿cómo funciona el plan de ganancias?"*), que lleva las palabras del prospecto.

⚠️ **Se descartó el ángulo del millón de dólares.** A la tasa del fabricante ($4.500) la facturación es USD 807.352 — no llega al millón; llega a USD 1.18M solo a la tasa de mercado. Usar la del mercado para la facturación y la del fabricante para la comisión es una mezcla que no se sostiene si alguien la revisa, y además choca con la regla de moneda (a Colombia, solo pesos). En pesos el número es **más grande**, no más pequeño.

⚠️ **Corrección a una cuenta previa de esta sesión:** el CV **no** es una conversión de moneda. El peso por CV depende del producto ($7.921 en el Ganocafé, $9.000 en el ESP-3); los $4.500 son la tasa de **liquidación**, no el valor del producto. La facturación real es $3.633.084.000 COP, no los $1.719.900.000 que se calcularon usando el CV como si fuera precio.


### v5.5 — El léxico pasa a la actividad comercial (23 ago 2026)

Revisión del Director sobre este arsenal en concreto. **La proyección de los 12 niveles es el mejor ejemplo que tenemos de apalancamiento y crecimiento a escala, y es también el que más fácil dibuja una pirámide.** La diferencia no está en las cifras —quedan intactas— sino en cómo se nombra a quien las produce.

**Quienes componen la estructura pasan de `socios` a `distribuidores`.** Las dos palabras incluyen personas; la segunda incluye además la **actividad**. Un distribuidor mueve producto, y ese es el hecho que sostiene la cifra.

**Y `empresario` sale de este arsenal**, aunque suene mejor. Criterio del Director: el mercadeo en red lo usó tanto que dejó de leerse como actividad comercial y pasa por muletilla del gremio — la gente no lo asocia con mover producto sino con hacer redes. ⚠️ **Esto vale para ESTE archivo**; en los demás se auditará aparte antes de tocar nada.

**Ningún conteo va en abstracto.** La columna `Nuevos` pasa a `Nuevos distribuidores`: un número sin sustantivo lo rellena el lector, y en una tabla de duplicación lo rellena con gente.

**El acumulado deja de llamarse ingreso recurrente.** Los $103.194.000 del nivel 12 son la **suma** de las regalías a lo largo de la construcción, no un flujo mensual. Presentarlos como recurrente promete un ingreso que esa cifra no describe.

⚠️ **La cabecera de versión se reescribió como criterio.** La anterior narraba cuatro bautizos citando sus términos retirados —*personas*, *red*, *empresario activo*— y este documento **se indexa entero**: cada término citado volvía al corpus por la puerta de atrás. El detalle histórico vive aquí, que no se indexa.

⏳ **Pendiente en INV_02:** *"el Kit gana $1,000 USD mientras ESP-3 gana $1,700 USD"* convive con la tabla de precios en el mismo fragmento. El Director lo dio por correcto de contenido; queda anotado que el guardarraíl de negocio bloquea esa coincidencia en la salida del modelo desde el 22 ago.


### v5.3 — INV_06 con los nombres del catálogo (22 ago 2026)

Misma corrección que compensación v8.0: la tabla de productos para completar los 50 PV usaba los nombres en inglés del back office. 13 ocurrencias renombradas; sin cambios de puntos.


### v5.4 — INV_00: la opción menor al ESP-1 tiene puerta (22 ago 2026)

Prueba del Director, 22 ago: *«me interesa iniciar, ¿hay una opción menor al paquete ESP-1?»*. La pregunta tenía respuesta (INV_01, el Kit de Inicio) y no la recibía: con «paquete» y «esp1» en el texto la clasificación iba a compensación y el routing directo devolvía la composición del ESP-1; por vector, INV_01 quedaba sexto (0.451). Decisión del Director: **los tres paquetes empresariales son la entrada estándar, y el Kit de Inicio es una opción menor válida cuando la piden.** INV_00 es corto y dice las dos cosas —qué es la entrada estándar, qué trae el Kit y qué habilita— y su pregunta de seguimiento abre FREQ_03 por puerta. En el motor: patrón en `patrones_12_niveles` + puerta directa a INV_00; caso nuevo en el benchmark del clasificador. En el canal, además, el cierre deja pasar al motor la volición que llega con pregunta (*«me interesa iniciar, ¿hay…?»* abría el trámite y la pregunta quedaba sin responder), y la tabla del paquete la dicta el backend sin modelo (la del 21 ago salió con Rooibos y Latte, que el ESP-3 no trae).

### Mayo 2026 — Aforismo Tridente canónico

Línea 164: aforismo corregido a "Usted no explica — Queswa explica". 13 fragmentos re-embebidos con voyage-large-2 + voyage-3-lite.

---

## Versiones anteriores

Para historial pre-v25.3, consultar `git log -- knowledge_base/<arsenal>.txt`. Las versiones explícitas tienen tag de fecha; las implícitas se infieren del commit.
