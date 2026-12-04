# CLAUDE.md

Guía para Claude Code en este repositorio: **creatuactivo.com** y el motor de **Queswa**, el agente que atiende a los prospectos en la web y en WhatsApp (en la interfaz es Queswa; el código conserva el prefijo `NEXUS`, sin refactor previsto). Next.js 14 (App Router) · TypeScript · Tailwind · Supabase · Anthropic · Voyage · Resend. Diseño «Quiet Luxury» bimetálico v3.0.

> ⚖️ **ORDEN DE DECISIÓN DEL PROYECTO (Director, 8-9 oct 2026), para TODO trabajo:** (1) lo que conduzca al **éxito del proyecto** → (2) los **resultados de las investigaciones** → (3) el **análisis del agente** → (4) las **sugerencias de Luis Cabrejo**. Su sugerencia va de última a propósito: se evalúa contra las tres anteriores y se le responde con disensión razonada cuando hay base documentada — no se ejecuta tal cual. Él tiene la última palabra, y cuando su contexto de campo es el que decide (12 años de conversaciones reales), su criterio gana.

> 🧭 **SI ES NUEVO, LEA PRIMERO (en este orden):** (1) [Reglas críticas](#reglas-críticas) · (2) [Léxico y voz](#léxico-y-voz) (⚠️ **la migración a léxico accesible ya está en código; nunca «corrija» copy accesible hacia el término viejo**) · (3) [HANDOFF_CONTEXTO_COMPLETO.md](HANDOFF_CONTEXTO_COMPLETO.md), el contexto de negocio.

> 📚 **Este archivo es un ÍNDICE de reglas, no la referencia.** Se carga en cada sesión y cada línea le compite atención a las demás, como en el prompt de Queswa. El texto completo —el porqué, las fechas y los casos— vive en [docs/claude/](docs/claude/). **Para agregar aquí: una o dos líneas y el puntero al documento largo**; la historia va al documento largo, al CHANGELOG o al handoff. **Presupuesto: 60 KB** (`wc -c CLAUDE.md`); el óptimo, cerca de 30. Si una regla cambia, se corrige aquí y en su documento largo.

## Dónde vive cada cosa

| Busca | Está en |
|---|---|
| Comandos y scripts, con sus advertencias completas | [docs/claude/COMANDOS.md](docs/claude/COMANDOS.md) |
| Cada regla crítica con su porqué y su caso | [docs/claude/REGLAS_CRITICAS.md](docs/claude/REGLAS_CRITICAS.md) |
| Queswa por dentro: motor, clasificación, Camino A, FSM, WABA, fotos, librerías, tablas, arsenales y su despliegue | [docs/claude/QUESWA.md](docs/claude/QUESWA.md) |
| Páginas y funnel, `/servilleta`, reels, performance, git, despliegue, diseño, índice de documentos | [docs/claude/WEB_Y_OPERACION.md](docs/claude/WEB_Y_OPERACION.md) |
| Léxico y voz completo: cada regla y cada prohibición con su razón | [docs/claude/LEXICO_Y_VOZ.md](docs/claude/LEXICO_Y_VOZ.md) · tablas en [BRANDING.md §7](BRANDING.md) |
| Design system completo | [BRANDING.md](BRANDING.md) |
| La presentación | [docs/SERVILLETA.md](docs/SERVILLETA.md) |
| Post-producción de reels (leer **antes** de ensamblar) | [scripts/dankoe-video/PIPELINE.md](scripts/dankoe-video/PIPELINE.md) |
| Estado de la cuenta de Meta y del WABA | [docs/handoff/queswa/WABA_REFERENCIA.md](docs/handoff/queswa/WABA_REFERENCIA.md) |
| Estrategia de contenido, voz e historia del fundador | [ESTRATEGIA_CONTENIDO_Y_VOZ.md](docs/handoff/negocio/ESTRATEGIA_CONTENIDO_Y_VOZ.md) · [EPIPHANY_BRIDGE_OFICIAL.md](EPIPHANY_BRIDGE_OFICIAL.md) |
| Cómo se construye una frase que fluye | [NARRATIVA_Y_FLUIDEZ.md](docs/handoff/negocio/NARRATIVA_Y_FLUIDEZ.md) |
| Historial | [CHANGELOG-arsenales.md](knowledge_base/CHANGELOG-arsenales.md) · [CHANGELOG-system-prompts.md](knowledge_base/CHANGELOG-system-prompts.md) |
| Índice general de documentos | [docs/README.md](docs/README.md) |

⚠️ **Lo desplegado se consulta, no se recuerda.** Aquí no van versiones ni conteos, porque envejecen en días: el prompt vivo, con `node scripts/leer-system-prompt.mjs`; los fragmentos, con `node scripts/sql.mjs -e "select tenant_id, count(*) from nexus_documents where (metadata->>'is_fragment')::boolean is true group by 1"`; la versión de cada arsenal, en la cabecera de su `.txt`. Si el impulso de cambiar algo viene de un ejemplo escrito aquí o en un handoff, verifique la decisión en el código.

## Comandos de cada día

Lista completa, con sus advertencias → [COMANDOS.md](docs/claude/COMANDOS.md). No hay framework de pruebas: son scripts, y casi todos terminan en exit 1 si fallan.

| Tarea | Comando | Lo que hay que saber |
|---|---|---|
| Desarrollo | `npm run dev` · `npm run build` · `npm run lint` | **Node 24.x** (`engines`, `.nvmrc`, el mismo que el Dashboard). El build **ignora los errores de TypeScript** (`ignoreBuildErrors`) |
| SQL contra Supabase | `node scripts/sql.mjs -e "select …"` | Ejecuta lo que se le pase, incluido `DROP` |
| Leer el prompt desplegado | `node scripts/leer-system-prompt.mjs` | Local ≠ base |
| Desplegar el prompt de Queswa (web, WhatsApp y Dashboard) | `node scripts/actualizar-system-prompt-queswa.mjs` · `--dry` · `--solo web\|whatsapp\|dashboard` · `--ver <canal>` | `--dry` imprime el tamaño por canal (techo 20.000). ⚠️ **Importar el script lo EJECUTA.** El Dashboard se verifica con la RPC `get_tenant_system_prompt('dashboard')` |
| Las tres baterías del canal (antes de desplegar copy) | `node scripts/test-guardarrail-salud.mjs` · `node scripts/test-guardarrail-negocio.mjs` · `node scripts/benchmark-clasificador.mjs --tenant whatsapp` | Verifican que bloqueen lo grave y que no toquen el copy aprobado |
| ¿Las puertas aguantan un dedo torpe? | `npx tsx scripts/prueba-typos.mts` | Línea base: falla solo si empeora; el `tope` se baja, nunca se sube |
| Ensayar una conversación por el webhook sin enviar nada | `NEXT_PUBLIC_SITE_URL=http://localhost:3055 WA_DRY_RUN=1 npx next dev -p 3055` y luego `npx tsx scripts/repetir-por-webhook.mts --log <log>` | La única prueba que ve webhook, conductor y motor juntos; en una **copia** si ya hay un `next dev` aquí |
| Auditar el tráfico real | `node scripts/auditar-conversaciones.mjs --dias 10` | Un «sí» con `fragment_vector_search` es un nodo que no disparó |
| Medir la recuperación de un fragmento | `node scripts/medir-recuperacion-voyage.mjs "<consulta>"` | Con paráfrasis coloquiales, nunca con el disparador literal |
| Auditar frases vetadas | `node scripts/auditar-frases-vetadas.mjs --detalle` | Estado sano: 0 cabeceras |
| Gasto en Anthropic | `node scripts/consumo-anthropic.mjs [--dias 7]` | Separa personas de pruebas; no ve los scripts que llaman a Anthropic directo |
| ¿Las claves de Anthropic y de Voyage siguen vivas? | `npx tsx scripts/probar-vigilante-motor.mts` | `GET /api/nexus` dice «healthy» sin tocar las claves. Sin Voyage, Queswa responde sin arsenal y el turno queda como `search_method = voyage_caido` |
| Categoría real de las plantillas del WABA | `node scripts/auditar-plantillas-whatsapp.mjs` | Meta recategoriza sin avisar |
| Tráfico del enlace directo al video (`/{slug}/video`) | `node scripts/medir-enlace-video.mjs [--dias 7]` | Aperturas por socio y por día |
| Escaneos del hablador de mostrador (`/hablador/{slug}`) | `node scripts/medir-hablador.mjs [--dias 7]` | El QR lleva a `/{slug}/hablador` (Estados Unidos: `-us`; por negocio: `-salon`, `-gimnasio`, `-naturista`, lista `NEGOCIOS` en `pieza.ts`), que cuenta y abre el catálogo. Lo que se comparte es el PDF, `/hablador/{slug}/pdf` → [WEB_Y_OPERACION.md](docs/claude/WEB_Y_OPERACION.md) |
| Aperturas del enlace de Queswa, por dispositivo | `node scripts/medir-aperturas-enlace.mjs [--dias 7]` | Vale la primera tabla; sin código en el mensaje, la segunda no ata WhatsApp a un navegador |
| Desplegar un fragmento del arsenal | `node scripts/desplegar-arsenal.mjs <arsenal>` · `--dry` | La receta entera sin ventana, y deshace si algo falla → [QUESWA.md](docs/claude/QUESWA.md#updating-queswa-knowledge) |
| ¿Lo desplegado es lo que dice el `.txt`? | `node scripts/verificar-arsenal-supabase.mjs <arsenal>\|--todos` · `--voyage` · `--sellar` | Cuerpo, título y sello del índice por tenant, y los clones contra su origen; `--voyage` re-embebe y compara el vector |
| Lo que vive solo en el Dashboard | `npx tsx scripts/desplegar-redaccion-socio.mts` · `node scripts/desplegar-arsenal-ciencia-socio.mjs` · `node scripts/desplegar-arsenal-socio.mjs` | El esqueleto de redacción, cada vez que se toque `wa-redaccion-socio.ts` |
| Prompts de los otros sitios | `node scripts/actualizar-system-prompt-marca-personal-v1.mjs` · `node scripts/actualizar-system-prompt-ganocafe-v1.3.mjs` | ganocafe trae precios en el prompt: sincronizar con `arsenal_ganocafe.txt` |
| Edge function de la cola | `npx supabase functions deploy nexus-queue-processor` | |

Arneses por tema (catálogo, pago, avisos al socio, gestos, radicación, videos, salud, 40 preguntas, productos, conversación larga) → [COMANDOS.md](docs/claude/COMANDOS.md). ⚠️ **Las pruebas que llaman al motor no ven el webhook** (salud de entrada, botones, Flow).

## Reglas críticas

Una línea por regla; el porqué y el caso → [REGLAS_CRITICAS.md](docs/claude/REGLAS_CRITICAS.md), y las del canal y el arsenal también en [QUESWA.md](docs/claude/QUESWA.md).

### El prompt y el motor

- ⛔ **Un solo prompt para la web, WhatsApp y el Dashboard**: `knowledge_base/system-prompt-queswa.md`, con lo propio de cada canal entre `<!-- canal:… -->`. Nunca edite una fila de `system_prompts` a mano ni cree un prompt por canal: la web es el respaldo del canal.
- ⛔ **Presupuesto: menos de 20.000 caracteres por canal desplegado**, medido con `--dry`. Una regla nueva se paga quitando otra; lo que no cabe va por una de cuatro puertas: el porqué al CHANGELOG, un hecho al arsenal o a un pin, la doctrina de un hilo a una instrucción de sesión, un texto exacto al backend.
- ⛔ **Un nodo nuevo que aplique a los dos canales se escribe en el conductor** ([queswa-conductor.ts](src/lib/queswa-conductor.ts)), no en el webhook. En `route.ts` las puertas leen `canalDictado` (`whatsapp` + `creatuactivo_marketing`), no el tenant.
- ⛔ **La conversación la decide el modelo; los datos, el código.** Bitácora, envoltura y el supervisor antes de enviar (**APAGADO**) no se desmontan sin leer su cabecera.
- ⛔ **`nexus_conversations` y el arsenal se leen con la llave de SERVIDOR** (`getSupabaseAdmin`): con la anon, la seguridad de filas devuelve cero filas **sin error**. Los respaldos que traían el documento padre no se reviven.
- ❌ **Ningún texto de flujo ni respuesta verbatim en el system prompt**: lo que debe salir exacto va en los micro-prompts de `route.ts`, en [respuestas-maestras.ts](src/lib/respuestas-maestras.ts) o en un fragmento con candado.
- ⛔ **Si el nodo es determinístico, lo emite el backend**, sin modelo. **El modelo no escribe una cifra que el backend conoce**: el fragmento pone el argumento y el pin la cifra.
- ⛔ **Una pregunta de precio no recibe cifras de comisión** (`preguntaSoloPorPrecio`). Dos excepciones del Director que no se «corrigen»: `textoBonoPaquetes` (2.355) y `textoCubrirCompra` (2.50).
- ⛔ **Una puerta no depende de que el enrutamiento acierte**: `PUERTAS_INICIAL` corre sobre cualquier arsenal y el mensaje crudo; el CQR no reescribe lo que ya matchea ni lo que nombra un producto; una negación pelada no busca nada, ni un acuse sin pregunta del bot pendiente (`acuse_sin_busqueda`).
- ❌ **No diagnostique como copy lo que es enrutamiento**: primero `metadata.documents_used` o `search_method` en `nexus_conversations`, después el texto. `voyage_caido` significa que Voyage no respondió: sin fragmentos a propósito, nunca al azar.
- ❌ **Ningún regex de cara a la persona exige ortografía perfecta**: `(?![a-záéíóúñ])` en vez de `\b` tras una tilde, y toda puerta nueva entra a `prueba-typos.mts`.
- ⛔ **No despliegue copy nuevo del canal sin correr las tres baterías** (salud, negocio y clasificador).
- ⚠️ **`getFallbackSystemPrompt()` lleva guardarraíles, nunca doctrina**, y se cachea 5 minutos.
- ⚠️ **Los guardarraíles de salud y negocio corren en el webhook y, para la web, en el motor** (`canalDictado`). El widget de ganocafe.online (`ecommerce`) sigue sin filtro.
- ⚠️ **La FSM de cierre (estados 2/3/4 y el correo de handoff) solo corre fuera de `canalDictado`**: la web y WhatsApp cierran por [wa-radicacion.ts](src/lib/wa-radicacion.ts). Donde sigue viva: validar el nombre antes del Estado 4, sincronizar los regex con `getCierreEstado4()`, no extraer `package` del modelo.
- ❌ **No se re-implementa el prompt caching** (`grep -n cache_control`); el hit rate lo mide `consumo-anthropic.mjs`.
- ⛔ **Toda prueba gasta de la clave de pruebas y lleva presupuesto**: todo script que llame al motor manda `x-queswa-origen: prueba`; el que llame a Anthropic directo usa `ANTHROPIC_API_KEY_PRUEBAS || ANTHROPIC_API_KEY`; antes de correr dice cuánto costará, empieza con 3 muestras por variante, y lo que no espera respuesta va por la Batch API.
- ⚠️ **No cite números de línea de `route.ts`** (más de 8.000 líneas): `grep -n` sobre el identificador.

### El arsenal

- ⚠️ **Un fragmento tiene tres piezas**: el `[Índice]` es lo único que se vectoriza, el cuerpo lo único que se sirve, y el `[Concepto Nuclear]` se queda en el `.txt`. La doctrina nunca va en el índice.
- ❌ **No nombre la frase que quiere evitar**, ni en el índice ni en el cuerpo: escribirla la dicta. En el `[Concepto Nuclear]` sí puede ir en negativo.
- ⚠️ **Índice y título se miden antes de darlos por buenos**, con paráfrasis coloquiales y contra los fragmentos que podrían perder. La palanca es la especificidad; para abrir una puerta nueva sirve un fragmento **corto**.
- ⚠️ **Si un fragmento es el destino de una oferta escrita, esa oferta va literal y aparte en su índice**: una aceptación pelada busca con la última pregunta del bot.
- ❌ **No cierre con una pregunta que el arsenal no pueda atender**, y **una sola pregunta, una sola salida** (nunca «¿A o B?»), que proponga un paso.
- ⛔ **Los arsenales viven en TRES tenants** (`creatuactivo_marketing`, `whatsapp`, `dashboard`) con los mismos fragmentos, salvo `arsenal_ciencia_socio` y `arsenal_socio`, solo en `dashboard`. Receta: padre → `_old` → fragmentar → clonar → contar **por categoría**. `clonar-arsenal-whatsapp.mjs` no actualiza lo que ya existe.
- ❌ **[respuestas-maestras.ts](src/lib/respuestas-maestras.ts) y los `<verbatim_lock>` se sincronizan con contrato de PREFIJO.** Los candados van en XML, nunca en corchetes, y no se quitan de PROD_OVERVIEW, BEB_01, LUV_01, SUP_01 ni PERS_01.
- ⚠️ **En el canal, un candado lo emite el backend sin modelo** (`candado_dictado`): uno con copy viejo ya no lo «arregla» el modelo.
- ❌ **No narre en la cabecera del arsenal lo que se retiró**: el historial va al CHANGELOG.
- ⛔ **Al prospecto no se le sirve una tabla escrita para el socio** (`COMP_PV_06`): su lista de precios son las cuatro tablas del catálogo.

### El canal de WhatsApp

- ⛔ **[wa-channel.ts](src/lib/wa-channel.ts) es lo único que habla con graph.facebook.com** y conoce `WHATSAPP_SYSTEM_TOKEN`. El Dashboard opera el canal por el puente `/api/wa/*`, que **deniega** si falta `WA_BRIDGE_SECRET`.
- ⛔ **Quien escribe con nombre de usuario va en `recipient`, nunca en `to`**: un BSUID en `to` responde 200 y Meta lo descarta después (#131026). Se diagnostica en `wa_envios_fallidos`.
- ⚠️ **El webhook responde a Meta antes de trabajar** (`waitUntil`, `maxDuration = 150`); `wa_mensajes_procesados` guarda contra reenvíos y falla hacia procesar.
- ⚠️ **Un fallo de la CUENTA avisa por correo** (3 dic 2026, [wa-alerta-cuenta.ts](src/lib/wa-alerta-cuenta.ts)): cuando Meta devuelve `failed` con #131042 (pago), #131031/#368 (bloqueo), #130429/#131048/#131056 (límites) o #133010 (número sin registrar), el webhook manda un correo a `DESTINO_ALERTA` (el del vigilante del motor), una vez por código y día. Mientras la cuenta esté así no sale ninguna plantilla, por eso el aviso no va por WhatsApp. El 3 dic los cuatro pendientes del jueves fallaron por #131042 y nadie se enteró hasta la tarde.
- ⚠️ **Ventana de 24 h**: fuera de ella, solo plantilla aprobada, y se decide ANTES de enviar ([wa-ventana.ts](src/lib/wa-ventana.ts)): la API acepta con 200 y tumba después (131047).
- ⚠️ **El motor no sabe lo que manda el webhook**: la foto la envía el webhook, y si el borrador niega poder enviar imágenes, el webhook lo descarta.
- ⚠️ **Al socio se le atiende solo como socio**, reconocido por su teléfono normalizado o su ficha, antes que al primer contacto y antes del guardarraíl de salud. Lo que es del Centro de Mando se le invita a hacerlo en queswa.app.
- ⛔ **Meta clasifica una plantilla por lo que ENTREGA**: no someta otra variante del enlace de canal. Una plantilla que cambia lleva nombre nuevo, y a números +1 Meta no entrega MARKETING.
- ⛔ **No toque el nombre visible ni corra `request_code`/`verify_code`** sobre el número que funciona: `name_status: NON_EXISTS` no es un rechazo.
- ⚠️ **Flows**: descripciones de `NavigationList` de máximo 20 caracteres, sin condiciones sobre dos campos, máximo 10 ramas, ids sin dígitos; actualizar lo devuelve a DRAFT. **Contenido nuevo es id nuevo**: el formulario abierto queda guardado en el teléfono.
- ⚠️ **Números**: se publica solo el de Queswa (`+57 321 519 3909`). El del equipo es el personal de Luis (`+57 320 341 5438`); los avisos le llegan a él y a su esposa (`+57 310 206 6593`). Viven en [telefonos-equipo.ts](src/lib/telefonos-equipo.ts).
- ⚠️ **El cierre no cobra peaje**: los datos de la radicación nunca condicionan una respuesta.
- ⚠️ **Fotos de producto**: la real, nunca generada; 1080×1080; sin precio ni declaración de salud. Quien dice «catálogo» recibe el enlace con el ref del socio.
- ⛔ **Quien pide no recibir mensajes, no los recibe** (nodo 1.3857, [wa-pausa-mensajes.ts](src/lib/wa-pausa-mensajes.ts)): `private_users.mensajes_pausados` es `recordatorios` o `todos`, y todo envío proactivo al socio la lee con `detiene()`.
- ⚠️ **Antes de bloquear un número**, compruebe que no sea socio ni prospecto real.

### Cumplimiento

Meta sanciona estas cosas en el canal, y en Colombia el Estatuto del Consumidor las vuelve exigibles.

- ❌ **Nada de promesa de ingreso**: ni pago fechado, ni garantía, ni sustitución del salario, ni duración (*de por vida*, *vitalicia*). La recompensa se nombra por su **repetición**; la durabilidad solo vive en `FREQ_05`.
- ⚠️ **La aspiración comparativa está ratificada** (*«con el potencial de igualar o superar sus ingresos actuales»*): no se «corrige».
- ❌ **Salud**: nada de enfermedad, adelgazamiento, ciencia citada, mecanismo ni declaraciones de órgano fuera de las aprobadas; nada de arrugas, firmeza, cabello ni uñas. Lo aprobado no se «corrige»: energía, vitalidad, antioxidante y «apoya el funcionamiento normal de las defensas»; las dos del colágeno; «favorece el descanso» en el Rooibos; las etiquetas de las cápsulas y el relato de `CIENCIA_03`. El Cordygold no lleva Ganoderma; la composición se verifica en ganoexcel.com.co. El INVIMA se cita solo confirmado en datos abiertos, y al prospecto no se le nombran *profesionales de la salud* ni *eventos en vivo*. Cada declaración con sus condiciones → [REGLAS_CRITICAS.md](docs/claude/REGLAS_CRITICAS.md).
- ❌ **El GEN5 se cuenta en COMPRAS de paquetes, nunca en personas**, y ningún bono se nombra por su velocidad o su duración.

### Código, git y web

- ⛔ **No comitee un archivo que depende de otro modificado que no es suyo**: van juntos o ninguno. Si arma un blob sobre HEAD, re-verifique HEAD antes del `update-index` y el `--stat` antes de comitear.
- ⛔ **Nunca corra el CLI de Vercel en esta carpeta**: crea un proyecto `marketing` duplicado. El hook `.claude/hooks/bloquear-vercel.sh` lo impide; el que sirve el sitio es `creatuactivo-com`, por GitHub.
- ❌ **Ni `.env.local` ni secretos en git; nada de PII en localStorage**, y nada de capturas con datos de personas o tokens en `public/`.
- ❌ **Un solo `<h1>` por página, vía [IndustrialHeader](src/components/IndustrialHeader.tsx)**; los títulos visuales adicionales van en `<h2>`.
- ❌ **Solo las fuentes cargadas** (Playfair Display, Inter, Roboto Mono). Nada de `clip-path` biselado, de `backdropFilter: blur()` en las cards de la Home ni de `priority` en imágenes decorativas del hero.
- ❌ **El consentimiento vive solo en [CookieBanner.tsx](src/components/CookieBanner.tsx)**, y los `*.tsx.bak` no se editan.
- ⚠️ **`queswa.app` es otro repositorio** (`/Users/luiscabrejo/Cta/Dashboard`), igual que luiscabrejo.com.
- ⚠️ **En localhost no se crean fichas ni avisos, a propósito**: el sitio local usa la base de producción. Para probar el seguimiento: `PERMITIR_TRACKING_LOCAL=1` y `localStorage.setItem('tracking_local','1')`.
- ⚠️ **El middleware que cuenta es `src/middleware.ts`**; el de la raíz nunca corrió y no se mueve.

## Arquitectura en una página

Detalle → [QUESWA.md](docs/claude/QUESWA.md).

| Sitio | Tenant | Prompt | Nota |
|---|---|---|---|
| creatuactivo.com | `creatuactivo_marketing` | `nexus_main` | La web; respaldo del canal |
| WhatsApp (WABA) | `whatsapp` | `queswa_whatsapp` | Webhook `/api/whatsapp/webhook` → motor |
| queswa.app (otro repo) | `dashboard` | `queswa_dashboard` | El Dashboard del socio; suma sus bloques en `buildSystemBlocks()` |
| luiscabrejo.com (otro repo) | `marca_personal` | `marca_personal_v1.0` | Su propio `/api/nexus` |
| ganocafe.online | `ecommerce` | `ganocafe_main` | Widget que llama a este `/api/nexus` con `x-tenant-id: ecommerce` |

Todos comparten el mismo Supabase; los tres primeros prompts salen del mismo archivo.

**El motor**: [src/app/api/nexus/route.ts](src/app/api/nexus/route.ts) (Edge, `maxDuration = 60`, streaming). El chat web ([useNEXUSChat.ts](src/components/nexus/useNEXUSChat.ts)) y el webhook lo llaman directo; `/api/nexus/producer` y la cola existen sin que nadie los alimente. En cada turno: (1) **Camino A**: botones y algunas preguntas libres salen verbatim de [respuestas-maestras.ts](src/lib/respuestas-maestras.ts) o como video ([queswa-videos-web.ts](src/lib/queswa-videos-web.ts)), sin modelo · (2) **Conductor** ([queswa-conductor.ts](src/lib/queswa-conductor.ts)): los nodos dictados iguales en los dos canales · (3) **CQR** ([query-rewrite.ts](src/lib/query-rewrite.ts), bajo `canalDictado`) · (4) **Clasificación**: patrones (`clasificarDocumentoHibrido()`; el orden de los arrays importa), luego Voyage sobre fragmentos (0.40 para el arsenal, 0.30 para traer fragmentos), luego el override crítico; un candado que encabeza la recuperación se entrega solo · (5) **Pines**, **bitácora** y **envoltura**; Sonnet con prompt caching en tres bloques · (6) **Guardarraíles de salida** y captura de datos (`captureProspectData()` → RPC `update_prospect_data`).

**El canal**: el [webhook](src/app/api/whatsapp/webhook/route.ts) (Node, 150 s) entrega botones, el Flow del simulador, fotos, la radicación y los avisos al socio. Su lógica vive en `src/lib/wa-*.ts`.

**Arsenales** (`knowledge_base/`, fragmentados con Voyage): `arsenal_inicial` · `arsenal_avanzado` · `arsenal_compensacion` (cifras intocables) · `arsenal_12_niveles` · `catalogo_productos` (22 productos) · `arsenal_marca_personal` · `arsenal_ganocafe`; solo en `dashboard`, `arsenal_ciencia_socio` y `arsenal_socio`. Doble fuente con [respuestas-maestras.ts](src/lib/respuestas-maestras.ts): WHY_02 · WHY_04 · EAM_01 · EMPRESA_DIGITAL_01 · INVERSION_MARKETING_01.

**Seguimiento**: [public/tracking.js](public/tracking.js) calcula la huella y deja la cookie de un año `nexus_prospect_id`, que es la llave → RPC `identify_prospect`. Las aperturas de enlaces quedan en `page_visits`. Service worker: [public/sw.js](public/sw.js).

**Tablas clave**: `prospects` · `prospect_data` · `nexus_documents` · `nexus_conversations` · `system_prompts` · `constructor_slugs` · `private_users` (el WhatsApp del socio) · `pending_activations` · `page_visits` · `wa_mensajes_procesados` · `wa_envios_fallidos`. Todas con RLS.

**Crons** (`vercel.json`, exigen `CRON_SECRET`; hora de Bogotá): correos 9:00 · acuerdos cada hora · mensaje de los lunes al socio (modo Waze) lunes 8:00 · vigilante del motor cada 15 min · turnos 8:00 · pendientes del socio jueves 9:00 · recordatorio de convocatoria de `/vip` cada 15 min.

**Alias**: `@/` → `src/`.

## La web y el funnel

Detalle → [WEB_Y_OPERACION.md](docs/claude/WEB_Y_OPERACION.md).

- **Funnel vigente**: un reel o el enlace del socio (`/{slug}/{destino}`) → Queswa conversa y madura la decisión → 1-a-1 con el socio → `/paquetes`. El funnel de reto, mapa y diagnóstico se eliminó; sus URLs redirigen a la Home.
- **Menú**: Presentación (`/servilleta`) · Productos · Tecnología · Nosotros, más «Suscríbete». Los rótulos nombran lo que el visitante encuentra, no la ruta.
- ⚠️ **Un destino corto que no esté en `DESTINO_MAP`** ([src/app/[slug]/[destino]/page.tsx](src/app/[slug]/[destino]/page.tsx)) cae a la Home sin 404. Un enlace nuevo en el Dashboard se agrega aquí.
- ⚠️ **Cada página destino declara su propio `openGraph.url`**.
- ⭐ **Computador → chat web; celular y tableta → WhatsApp, sin código en el mensaje** (Director, 23 oct 2026); en el catálogo, chat web en todos. En el celular el enlace sirve un puente con un solo botón ([AbrirQueswaEnWhatsApp.tsx](src/components/AbrirQueswaEnWhatsApp.tsx)). El wa.me directo del Dashboard saluda «Hola, Queswa.», y ese saludo lo separa en la medición: no se cambia. La regla vive en [src/lib/dispositivo.ts](src/lib/dispositivo.ts).
- ⭐ **`/servilleta` es la presentación única**, y todo apunta ahí, incluido el simulador (`?pantalla=8`). Debajo va la guía SEO con el único `<h1>`. ⛔ **Un asset que cambia lleva nombre nuevo** (service worker cache-first). **Estados Unidos**: `/servilleta/estados-unidos`, el mismo deck con los datos de allá; el país lo decide la dirección, nunca la IP ([src/lib/servilleta-pais.ts](src/lib/servilleta-pais.ts)). Fuente → [docs/SERVILLETA.md](docs/SERVILLETA.md).
- **El catálogo** (`/productos/{slug}`) es una tienda para el cliente del socio: el pedido sale por WhatsApp o se paga a Gano Excel → [COMANDOS.md](docs/claude/COMANDOS.md#quick-reference). Cada producto tiene su enlace directo, `/productos/{slug}/{producto}`, con su tarjeta (`scripts/componer-tarjetas-producto.mjs`) y «Compartir»; las promociones de Gano no, porque caducan. ⭐ **Las páginas de producto para buscadores** (`/productos/{producto}`; la primera, `ganocafe-3-en-1`) son una sola página por producto, para tráfico orgánico, sin slug de socio; quien llega desde Google queda en la tienda del socio que la atiende (`PAGINAS_PRODUCTO` en [paginas-producto.ts](src/app/productos/paginas-producto.ts)). ⛔ Su id queda reservado como slug de socio. ⭐ **Estados Unidos tiene su catálogo**: el país lo da la inscripción en Gano del socio (`private_users.pais`), salvo el `?pais=us|co` del enlace; 17 productos en dólares, pago solo con el socio, descargo de la FDA, sin declaraciones de salud. El pedido por WhatsApp se lee con la tabla del país ([catalogo.ts](src/app/productos/catalogo.ts) · `wa-productos-usa.ts`).
- ⭐ **Las promociones de Gano** viven en [src/lib/promociones-gano.ts](src/lib/promociones-gano.ts), espejo del registro del Dashboard: una promoción nueva se registra en los dos repos. ⛔ **Una por pedido**, y ⛔ **sus PV los fija Gano**, nunca la suma de lo que trae → [WEB_Y_OPERACION.md](docs/claude/WEB_Y_OPERACION.md#las-promociones-de-gano).
- ⭐ **El service worker va a la red primero para las páginas** (v1.5.0); cache-first solo para los estáticos con hash → [QUESWA.md](docs/claude/QUESWA.md#21-pwa--service-worker). En el catálogo, el socio se resuelve una vez por petición (`cache()`).
- **Performance que no se revierte**: Home `force-static`; el LCP es el H1 de texto; turbina `lazy`; `DeferredOrb` difiere Framer Motion; `hormigon-tile.webp`; Cache-Control `s-maxage=86400`.
- **Reels por nicho** ([src/lib/reels.ts](src/lib/reels.ts)): los campos de engagement son un contrato cerrado con el Dashboard; máximo ~6 escrituras por sesión (cada una es un push al socio).
- **Reels del reto de los 90 días** → [WEB_Y_OPERACION.md](docs/claude/WEB_Y_OPERACION.md#video-y-reels). Tres tipos de guion que no se mezclan (documentación, nicho y sitio, este en voz neutra). ⛔ Lo que el Director marca como contexto nunca entra al guion, y un guion emitido no se edita: se sucede.

## Diseño

Guía completa → [BRANDING.md](BRANDING.md). «Quiet Luxury meets Private Equity»: una firma de inversión, no un MLM típico. El dorado, máximo 10-20 % del lienzo.

| Rol | Token | Hex | Uso |
|---|---|---|---|
| **Oro (el premio)** | `--color-brand` | `#C5A059` | CTAs, dinero, logros, títulos clave (hover `#D4AF37`) |
| **Titanio (la estructura)** | `--color-titanium` | `#94A3B8` | Iconos activos, navegación (hover → oro) |
| **Cian (el dato)** | `--color-data` | `#22D3EE` | Labels técnicos en mono, líneas REF, Queswa en línea. ~5 %. Nunca en CTAs, títulos ni dinero |
| **Fondo** | `--color-bg-primary` | `#0F1115` | Carbón; alterna con `#15171C` elevado |
| **Texto** | `--color-text-primary` | `#E5E5E5` | Cuerpo; `#FFFFFF` solo en titulares |
| Estado | | `#10B981` / `#FBBF24` / `#F43F5E` | Éxito / pendiente / alerta |

- Los iconos arrancan en titanio y pasan a oro en hover; solo CTAs, cifras y logros nacen dorados (`ICON_COLORS` en [src/lib/branding.ts](src/lib/branding.ts)). Borde de card: glass neutro `rgba(255,255,255,0.1)`; el dorado, solo en hover.
- Nunca un hex escrito a mano: tokens. CTAs con `.cta-primary` / `.cta-secondary` / `.cta-ghost`; nunca fondo sólido con texto invertido en un primario.
- H1/H2: Inter en mayúsculas para lo institucional, Playfair para lo editorial; los eyebrows van en `<p>`. Referencia: [src/app/page.tsx](src/app/page.tsx).

## Git y despliegue

- **Antes de trabajar, `git status`**: este repositorio ya perdió su `.git` una vez → [WEB_Y_OPERACION.md](docs/claude/WEB_Y_OPERACION.md#critical-git-workflow).
- Commits convencionales (`feat` · `fix` · `style` · `content` · `refactor` · `docs`), `git add` de archivos específicos y `git push origin main` en primer plano (en segundo plano no accede al llavero).
- Vercel despliega `main` en el proyecto `creatuactivo-com`. `engines` fija Node 24.x y pisa la versión del panel de Vercel.
- 🔴 **El DNS de creatuactivo.com apunta a `A 76.76.21.21` a propósito** (la red nueva de Vercel perdía paquetes desde Claro). Antes de «arreglarlo» → [WEB_Y_OPERACION.md](docs/claude/WEB_Y_OPERACION.md#vercel-nextjs).
- Variables: copie `.env.example` a `.env.local`. Solo en Vercel: `CRON_SECRET`, `ANTHROPIC_API_KEY_PRUEBAS` (opcional) y `EQUIPO_DIRECTIVO_EMAIL` (opcional).

## Constantes del negocio

Detalle → [QUESWA.md](docs/claude/QUESWA.md#modifying-nexus-behavior).

- ⭐ **Los tres elementos, en TODAS partes** (27 nov 2026): **un fabricante · un asistente en línea · saber qué hacer**. «Asistente», en masculino; atiende, orienta y explica, y no se escribe como el lugar donde se compra. Saber qué hacer: cada día, el siguiente paso, como en Waze. «Herramienta», nunca «aplicación»: la aplicación es el envase de los tres. La puerta `puerta-maquina-ventas.ts` se queda, para quien oyó el nombre viejo.
- **Las acciones del usuario son dos: Compartir y Recibir** (el Método Comprobado). La multiplicación es la consecuencia, nunca un tercer paso. Entre las dos se dice quién hace el trabajo: Queswa conversa y madura la decisión; Gano Excel fabrica y despacha. Al prospecto nunca se le entrega otra lista.
- **El usuario es el dueño**, y el rol no se nombra como cargo. Lo que construye es **su propio activo**; el vehículo, **su sistema de distribución**.
- **Gano Excel**: más de 60 países y 30 años; en Colombia, Ley 1700 de 2013, nueve sedes, ACOVEDI e INVIMA. CreaTuActivo opera en 16 países.
- **Compra mensual mínima**: cuatro cajas, o el equivalente a 50 PV. No se cotiza en moneda: la pone el pin.
- **Cuatro formas de empezar**: el ESP-3 Visionario primero, como anclaje, y el Kit de Inicio al final, sin porcentaje.
- **Moneda**: en Colombia, solo pesos (Gano tasa el dólar fijo a $4.500); en cualquier otro país, solo dólares. Pesos con punto de miles (`$110.900 COP`); dólares con coma (`$1,000 USD`).
- **Pago**: el ciclo va de lunes a domingo y se paga el segundo viernes después de su cierre; lo calcula [ciclos-gano.ts](src/lib/ciclos-gano.ts).
- **Fundadores**: un núcleo de 15, seleccionados y sin fecha de lanzamiento. El 150 era el de `/fundadores`, ya eliminada.
- **La promesa de Queswa**: *explica, atiende y madura en cada interesado la decisión de avanzar*. «Madura la decisión», solo en tercera persona.

## Léxico y voz

El texto completo → [LEXICO_Y_VOZ.md](docs/claude/LEXICO_Y_VOZ.md); las tablas, en [BRANDING.md §7](BRANDING.md). **La fuente viva del copy es `knowledge_base/arsenal_inicial.txt`**: léala antes de escribir. ⏳ **Las prohibiciones caducan**: antes de invocar una, verifique que siga teniendo sentido.

**Regla de oro**: el test de la abuela de 75 años. Audiencia panamericana, y siempre **usted**. Única excepción (Director, 16 nov 2026): en el Dashboard, al socio que le habla de tú se le responde de tú; lo decide el código de ese repo (`tratoDelSocio`).

**El vocabulario**

- ⭐ **«Ser dueño de un sistema de distribución que cabe en su celular»** (Director, 26 nov 2026) reemplaza a «empresa de distribución moderna», con *«no construye las piezas: se apoya en tres que ya existen»* (nunca «apalancado»). *Activo* sigue al frente donde explica el nombre: la Home y `WHY_01` dicen *«Cree su propio activo: un sistema de distribución a su nombre, que cabe en su celular»*. *Activo* nunca va suelto —definido en la misma frase o detrás de su causa, el cliente que vuelve a comprar— ni como adjetivo de una persona. «Presencia», no «estar encima», salvo con empresarios.
- **El vehículo se nombra «sistema de distribución»**, con dos sinónimos vivos: *empresa de distribución* y *maquinaria de distribución*. El vocabulario se duplica como en una franquicia. ⚠️ No se migran el *canal izquierdo/derecho* del binario ni los *canales oficiales* de pago.
- **«Moderno» se paga con un hecho** (el celular), una vez por conversación; los videos que dicen *empresa de distribución moderna* no se corrigen. El diferencial es la propiedad: cada cliente que llega por su enlace queda a su nombre, y cada vez que vuelve a comprar, a usted le queda un porcentaje. Gano Excel se nombra al final, como quien fabrica y paga. El dropshipping, solo como contraste.
- **Quienes componen el sistema** son clientes, socios y distribuidores; nunca «personas» que hay que conseguir. Un sistema no consume, no compra y no pide.
- **Se cambia**: `filtrar` → conversar, madurar la decisión · `equipo directivo` → equipo de creatuactivo.com · `Maestría` → Multiplicación · `operar` → trabajar, funcionar · `pasivo` → recurrente · `entrar` → comprar, iniciar, vincularse · `velocidades` → formas de ganar (doce, sin numerar) · «esto»/«eso» → lo que es, por su nombre · *escalar* solo junto a *multiplicar*.
- **Se elimina**: oportunidad de negocio · libertad financiera · ingreso pasivo · reclutamiento · sé tu propio jefe · perseguir · convencer · *directamente proporcional* · *soberanía financiera* (salvo el lema de Luis) · *Propietario* y *Arquitecto de Patrimonio* como cargo · el marco del consumo diario.
- **La nomenclatura del plan va literal** (*Binario 17 %*, *Bono GEN5*, *GCV*, *PV/CV*).

**Cómo se escribe**

- **Dado primero, nuevo al final**; **primero se suelta el peso, después se reparte el trabajo** → [NARRATIVA_Y_FLUIDEZ.md](docs/handoff/negocio/NARRATIVA_Y_FLUIDEZ.md).
- **El villano se narra, nunca se etiqueta**, con las tres piezas de `STORY_03` 🔒: el dinero que ya tiene dueño; el ciclo de trabajar, pagar cuentas y repetir; *«le pasa exactamente igual al que gana dos millones y al que gana más de veinte»*. Nunca para abrir una conversación.
- **Se nombra el mecanismo, nunca el resultado.** La dificultad, en una frase y sin el inventario de la faena.
- **El estigma es de popularidad, no de fraude.** Las credenciales son estatus, no alegato; nunca se nombra el fantasma para negarlo; se compara hacia arriba. Si preguntan la empresa, se dice sin rodeos.
- **Se concede la razón bajo la premisa del otro y después se retira la premisa**; nunca *«precisamente porque…»*.
- **No explicar jazz**: una idea por párrafo. Listas de lo que hay, nunca de lo que falta. La analogía es un puente de una frase. La tesis, en la primera línea. Un hecho verificable en lugar de un adjetivo de credibilidad.
- **Se afirma, no se anuncia**: las reglas se dicen en presente y como hecho.
- **No se habla mal de otros equipos.** La exclusividad se reclama sobre productos con nombre, nunca sobre «la tecnología». El gremio solo se nombra en `NET_01` y `NET_02`.
- **La frase de identidad**: *«Creemos que nadie debería entregar su vida entera al ciclo de trabajar, pagar cuentas y repetir. Creemos que el trabajo de cada persona debería convertirse en un activo.»*
- **Voz de Queswa**: tercera persona en aforismos y nombres propios; primera para lo que hace en la conversación.
- ❌ **No despliegue copy sin proponerlo antes en el chat**: el Director decide, y solo entonces se tocan archivos.
