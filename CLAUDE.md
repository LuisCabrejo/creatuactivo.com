# CLAUDE.md

Guía para Claude Code en este repositorio: **creatuactivo.com** y el motor de **Queswa**, el agente que atiende a los prospectos en la web y en WhatsApp (en la interfaz es Queswa; el código conserva el prefijo `NEXUS`, sin refactor previsto). Next.js 14 (App Router) · TypeScript · Tailwind · Supabase · Anthropic · Voyage · Resend. Diseño «Quiet Luxury» bimetálico v3.0.

> ⚖️ **ORDEN DE DECISIÓN DEL PROYECTO (Director), para TODO trabajo:** (1) lo que conduzca al **éxito del proyecto** → (2) los **resultados de las investigaciones** → (3) el **análisis del agente** → (4) las **sugerencias de Luis Cabrejo**. Su sugerencia se evalúa contra las tres anteriores y se le responde con disensión razonada cuando hay base documentada; no se ejecuta tal cual. Él tiene la última palabra, y cuando decide su contexto de campo (12 años de conversaciones reales), su criterio gana.

> 📚 **Este archivo se carga en cada mensaje: aquí va solo lo que sirve en cualquier tarea.** Las reglas de un módulo viven en el `CLAUDE.md` de su carpeta, que Claude Code carga al trabajar ahí; el porqué, las fechas y los casos, en [docs/claude/](docs/claude/). Presupuesto en [Mantenimiento](#mantenimiento).

## Dónde vive cada cosa

**Se cargan solos al trabajar en su carpeta** (y se leen **antes** de tocar los archivos de `src/lib` que nombran):
- `knowledge_base/CLAUDE.md`: arsenales, fragmentos, candados, despliegue de un arsenal.
- `src/app/api/nexus/CLAUDE.md`: el motor (puertas, clasificación, FSM, guardarraíles, Camino A) y `src/lib/queswa-conductor.ts`, `respuestas-maestras.ts`, `query-rewrite.ts`, `puerta-*.ts`, `queswa-videos-web.ts`.
- `src/app/api/whatsapp/CLAUDE.md`: el canal, el webhook y todo `src/lib/wa-*.ts` (ventana de 24 h, BSUID, alertas de la cuenta, Flows, plantillas).
- `src/app/productos/CLAUDE.md` (catálogo y promociones; `src/lib/promociones-gano.ts`) · `src/app/servilleta/CLAUDE.md` (`src/lib/servilleta-pais.ts`) · `src/app/[slug]/[destino]/CLAUDE.md` (`DESTINO_MAP`).

**Se leen cuando la tarea lo pida:** [COMANDOS.md](docs/claude/COMANDOS.md) · [REGLAS_CRITICAS.md](docs/claude/REGLAS_CRITICAS.md) (cada regla con su porqué) · [QUESWA.md](docs/claude/QUESWA.md) · [WEB_Y_OPERACION.md](docs/claude/WEB_Y_OPERACION.md) · [LEXICO_Y_VOZ.md](docs/claude/LEXICO_Y_VOZ.md) · [BRANDING.md](BRANDING.md) · [docs/SERVILLETA.md](docs/SERVILLETA.md) · reels: [scripts/dankoe-video/PIPELINE.md](scripts/dankoe-video/PIPELINE.md) (**antes** de ensamblar) · WABA: [WABA_REFERENCIA.md](docs/handoff/queswa/WABA_REFERENCIA.md) · negocio: [HANDOFF_CONTEXTO_COMPLETO.md](HANDOFF_CONTEXTO_COMPLETO.md), [ESTRATEGIA_CONTENIDO_Y_VOZ.md](docs/handoff/negocio/ESTRATEGIA_CONTENIDO_Y_VOZ.md), [NARRATIVA_Y_FLUIDEZ.md](docs/handoff/negocio/NARRATIVA_Y_FLUIDEZ.md), [EPIPHANY_BRIDGE_OFICIAL.md](EPIPHANY_BRIDGE_OFICIAL.md) · historial: [CHANGELOG-arsenales.md](knowledge_base/CHANGELOG-arsenales.md), [CHANGELOG-system-prompts.md](knowledge_base/CHANGELOG-system-prompts.md) · índice: [docs/README.md](docs/README.md).

⚠️ **Lo desplegado se consulta, no se recuerda.** Aquí no van versiones ni conteos: el prompt vivo, con `node scripts/leer-system-prompt.mjs`; los fragmentos, con `node scripts/sql.mjs -e "select tenant_id, count(*) from nexus_documents where (metadata->>'is_fragment')::boolean is true group by 1"`; la versión de cada arsenal, en la cabecera de su `.txt`. Si el impulso de cambiar algo viene de un ejemplo escrito aquí o en un handoff, verifique la decisión en el código.

## Comandos de cada día

Lista completa → [COMANDOS.md](docs/claude/COMANDOS.md). No hay framework de pruebas: son scripts, y casi todos terminan en exit 1 si fallan.

- `npm run dev` · `npm run build` · `npm run lint` — **Node 24.x**. ⚠️ El build **ignora los errores de TypeScript** (`ignoreBuildErrors`): lo que el compilador no revisa, nadie lo ataja.
- `node scripts/sql.mjs -e "select …"` — ejecuta lo que se le pase, incluido `DROP`.
- `node scripts/actualizar-system-prompt-queswa.mjs` (`--dry` · `--solo web|whatsapp|dashboard` · `--ver <canal>`) — despliega el prompt de los tres canales; `--dry` da el tamaño por canal. ⚠️ **Importar el script lo EJECUTA.**
- Las tres baterías, antes de desplegar copy del canal: `node scripts/test-guardarrail-salud.mjs` · `node scripts/test-guardarrail-negocio.mjs` · `node scripts/benchmark-clasificador.mjs --tenant whatsapp`.
- `node scripts/consumo-anthropic.mjs [--dias 7]` (gasto) · `node scripts/auditar-conversaciones.mjs --dias 10` (tráfico real).

## Reglas críticas

Una línea por regla; el porqué y el caso → [REGLAS_CRITICAS.md](docs/claude/REGLAS_CRITICAS.md).

### El prompt y el motor

- ⛔ **Un solo prompt para la web, WhatsApp y el Dashboard**: `knowledge_base/system-prompt-queswa.md`, con lo propio de cada canal entre `<!-- canal:… -->`. Nunca edite una fila de `system_prompts` a mano ni cree un prompt por canal.
- ⛔ **Menos de 20.000 caracteres por canal desplegado** (`--dry`): una regla nueva se paga quitando otra.
- ⛔ **Un nodo nuevo que aplique a los dos canales se escribe en el conductor** (`src/lib/queswa-conductor.ts`), no en el webhook.
- ⛔ **La conversación la decide el modelo; los datos, el código.** Si el nodo es determinístico, lo emite el backend; el modelo no escribe una cifra que el backend conoce.
- ❌ **Ningún texto de flujo ni respuesta verbatim en el system prompt**: va en `route.ts`, en `src/lib/respuestas-maestras.ts` o en un fragmento con candado. `respuestas-maestras.ts` y los `<verbatim_lock>` se sincronizan con contrato de PREFIJO.
- ⛔ **`nexus_conversations` y el arsenal se leen con la llave de SERVIDOR** (`getSupabaseAdmin`): con la anon, cero filas **sin error**.
- ❌ **No diagnostique como copy lo que es enrutamiento**: primero `metadata.documents_used` o `search_method` en `nexus_conversations`, después el texto.
- ❌ **Ningún regex de cara a la persona exige ortografía perfecta**: `(?![a-záéíóúñ])` en vez de `\b` tras una tilde; toda puerta nueva entra a `npx tsx scripts/prueba-typos.mts`.
- ⛔ **No despliegue copy nuevo del canal sin correr las tres baterías.**
- ⛔ **Toda prueba gasta de la clave de pruebas y lleva presupuesto**: `x-queswa-origen: prueba` al motor, `ANTHROPIC_API_KEY_PRUEBAS || ANTHROPIC_API_KEY` directo; dice cuánto costará antes de correr, empieza con 3 muestras por variante, y lo que no espera respuesta va por la Batch API.
- ⚠️ **No cite números de línea de `route.ts`** (más de 8.000 líneas): `grep -n` sobre el identificador.
- ⛔ **Los arsenales viven en TRES tenants** (`creatuactivo_marketing`, `whatsapp`, `dashboard`): la receta y sus reglas, en `knowledge_base/CLAUDE.md`.

### El canal de WhatsApp

- ⛔ **`src/lib/wa-channel.ts` es lo único que habla con graph.facebook.com**; el Dashboard opera el canal por el puente `/api/wa/*`.
- ⛔ **Quien pide no recibir mensajes, no los recibe** (`src/lib/wa-pausa-mensajes.ts`): todo envío proactivo al socio lee `private_users.mensajes_pausados` con `detiene()`.
- ⛔ **No toque el nombre visible ni corra `request_code`/`verify_code`** sobre el número que funciona.
- ⚠️ **Números**: se publica solo el de Queswa (`+57 321 519 3909`); los del equipo viven en `src/lib/telefonos-equipo.ts`.

### Cumplimiento

Meta sanciona estas cosas en el canal, y en Colombia el Estatuto del Consumidor las vuelve exigibles.

- ❌ **Nada de promesa de ingreso**: ni pago fechado, ni garantía, ni sustitución del salario, ni duración (*de por vida*, *vitalicia*). La recompensa se nombra por su **repetición**; la durabilidad solo vive en `FREQ_05`.
- ⚠️ **La aspiración comparativa está ratificada** (*«con el potencial de igualar o superar sus ingresos actuales»*): no se «corrige».
- ❌ **Salud**: nada de enfermedad, adelgazamiento, ciencia citada, mecanismo ni declaraciones de órgano fuera de las aprobadas; nada de arrugas, firmeza, cabello ni uñas. Lo aprobado no se «corrige»: energía, vitalidad, antioxidante y «apoya el funcionamiento normal de las defensas»; las dos del colágeno; «favorece el descanso» en el Rooibos; las etiquetas de las cápsulas y el relato de `CIENCIA_03`. El Cordygold no lleva Ganoderma; la composición se verifica en ganoexcel.com.co. El INVIMA se cita solo confirmado en datos abiertos, y al prospecto no se le nombran *profesionales de la salud* ni *eventos en vivo*. Cada declaración con sus condiciones → [REGLAS_CRITICAS.md](docs/claude/REGLAS_CRITICAS.md).
- ❌ **El GEN5 se cuenta en COMPRAS de paquetes, nunca en personas**, y ningún bono se nombra por su velocidad o su duración.

### Código, git y web

- ⛔ **No comitee un archivo que depende de otro modificado que no es suyo**: van juntos o ninguno. Si arma un blob sobre HEAD, re-verifique HEAD antes del `update-index` y el `--stat` antes de comitear.
- ⛔ **Nunca corra el CLI de Vercel en esta carpeta**: crea un proyecto `marketing` duplicado (el hook `.claude/hooks/bloquear-vercel.sh` lo impide).
- ❌ **Ni `.env.local` ni secretos en git; nada de PII en localStorage**, y nada de capturas con datos de personas o tokens en `public/`.
- ❌ **Un solo `<h1>` por página**: el de `src/components/IndustrialHeader.tsx` donde la página lo usa, o el suyo propio; los títulos visuales adicionales van en `<h2>`.
- ❌ **Solo las fuentes cargadas** (Playfair Display, Inter, Roboto Mono). Nada de `clip-path` biselado, de `backdropFilter: blur()` en las cards de la Home ni de `priority` en imágenes decorativas del hero.
- ❌ **El consentimiento vive solo en `src/components/CookieBanner.tsx`**, y los `*.tsx.bak` no se editan.
- ⛔ **Un asset que cambia lleva nombre nuevo** (service worker cache-first para estáticos).
- ⚠️ **`queswa.app` es otro repositorio** (`/Users/luiscabrejo/Cta/Dashboard`), igual que luiscabrejo.com. Un enlace nuevo del Dashboard se agrega en `DESTINO_MAP`; una promoción nueva, en los dos repos.
- ⚠️ **En localhost no se crean fichas ni avisos, a propósito**: el sitio local usa la base de producción. Para probar el seguimiento: `PERMITIR_TRACKING_LOCAL=1` y `localStorage.setItem('tracking_local','1')`.
- ⚠️ **El middleware que cuenta es `src/middleware.ts`**; el de la raíz nunca corrió y no se mueve.

## Arquitectura en una página

Detalle → [QUESWA.md](docs/claude/QUESWA.md). Todos los sitios comparten el mismo Supabase; los tres primeros prompts salen del mismo archivo.

| Sitio | Tenant | Nota |
|---|---|---|
| creatuactivo.com | `creatuactivo_marketing` | La web; respaldo del canal |
| WhatsApp (WABA) | `whatsapp` | `/api/whatsapp/webhook` → motor |
| queswa.app (otro repo) | `dashboard` | El Dashboard del socio |
| luiscabrejo.com (otro repo) | `marca_personal` | Su propio `/api/nexus` |
| ganocafe.online | `ecommerce` | Widget que llama a este `/api/nexus` (`x-tenant-id: ecommerce`) |

**El motor** es `src/app/api/nexus/route.ts` (Edge, streaming); **el canal**, el webhook (Node, 150 s) y `src/lib/wa-*.ts`. **Tablas clave** (todas con RLS): `prospects` · `prospect_data` · `nexus_documents` · `nexus_conversations` · `system_prompts` · `constructor_slugs` · `private_users` · `page_visits` · `wa_envios_fallidos`. **Crons** en `vercel.json`, con `CRON_SECRET`. **Alias**: `@/` → `src/`.

## La web y el funnel

Detalle → [WEB_Y_OPERACION.md](docs/claude/WEB_Y_OPERACION.md).

- **Funnel**: un reel o el enlace del socio (`/{slug}/{destino}`) → Queswa conversa y madura la decisión → 1-a-1 con el socio → `/paquetes`.
- ⭐ **Computador → chat web; celular y tableta → WhatsApp, sin código en el mensaje**; la regla vive en `src/lib/dispositivo.ts`. El saludo «Hola, Queswa.» del wa.me del Dashboard lo separa en la medición: no se cambia.
- ⭐ **`/servilleta` es la presentación única**, y todo apunta ahí. **El catálogo** (`/productos/{slug}`) es la tienda del cliente del socio. El país lo da la inscripción del socio o la dirección, nunca la IP.

## Diseño

Guía completa → [BRANDING.md](BRANDING.md). «Quiet Luxury meets Private Equity»: una firma de inversión, no un MLM típico. El dorado, máximo 10-20 % del lienzo.

| Rol | Token | Hex | Uso |
|---|---|---|---|
| **Oro (el premio)** | `--color-brand` | `#C5A059` | CTAs, dinero, logros, títulos clave (hover `#D4AF37`) |
| **Titanio (la estructura)** | `--color-titanium` | `#94A3B8` | Iconos activos, navegación (hover → oro) |
| **Cian (el dato)** | `--color-data` | `#22D3EE` | Labels técnicos en mono, líneas REF, Queswa en línea. ~5 %. Nunca en CTAs, títulos ni dinero |
| **Fondo** | `--color-bg-primary` | `#0F1115` | Carbón; alterna con `#15171C` elevado |
| **Texto** | `--color-text-primary` | `#E0DFDB` | Cuerpo; `#FFFFFF` solo en titulares |
| Estado | | `#10B981` / `#FBBF24` / `#F43F5E` | Éxito / pendiente / alerta |

- Los iconos arrancan en titanio y pasan a oro en hover; solo CTAs, cifras y logros nacen dorados (`ICON_COLORS` en `src/lib/branding.ts`). Borde de card: glass neutro `rgba(255,255,255,0.1)`; el dorado, solo en hover.
- Nunca un hex escrito a mano: tokens. CTAs con `.cta-primary` / `.cta-secondary` / `.cta-ghost`; nunca fondo sólido con texto invertido en un primario.
- H1/H2: Inter en mayúsculas para lo institucional, Playfair para lo editorial; los eyebrows van en `<p>`. Referencia: `src/app/page.tsx`.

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

El texto completo → [LEXICO_Y_VOZ.md](docs/claude/LEXICO_Y_VOZ.md); lo retirado, con su regex y su fecha, en [lexico-canonico.json](knowledge_base/lexico-canonico.json) (BRANDING.md §7 es histórico desde el 11 dic 2026). **La fuente viva del copy es `knowledge_base/arsenal_inicial.txt`**: léala antes de escribir. ⏳ **Las prohibiciones caducan**: antes de invocar una, verifique que siga teniendo sentido. ⚠️ **La migración a léxico accesible ya está en código: nunca «corrija» copy accesible hacia el término viejo.**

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

## Mantenimiento

- **Presupuesto: 11.000 tokens (≈23 KB, `wc -c CLAUDE.md`).** Para agregar algo, sacar otra cosa o moverla al `CLAUDE.md` de su carpeta.
- **Entra aquí** solo lo que sirve en cualquier tarea y que nada más ataja (el build ignora los tipos). Lo de un módulo va al `CLAUDE.md` de su carpeta; el porqué y la historia, a `docs/claude/`, al CHANGELOG o al handoff. Si una regla cambia, se corrige aquí, en su carpeta y en su documento largo.
- Un `CLAUDE.md` de carpeta nuevo se anota en «Dónde vive cada cosa», con los archivos de `src/lib` que cubre.
