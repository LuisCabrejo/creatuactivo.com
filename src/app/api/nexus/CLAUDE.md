# El motor de Queswa (`/api/nexus`)

> Movido tal cual desde el `CLAUDE.md` raíz el 6 dic 2026, cuando el raíz se recortó a lo que sirve en cualquier tarea. Este archivo lo carga Claude Code solo al trabajar en esta carpeta.

#### El prompt y el motor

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

| Sitio | Tenant | Prompt | Nota |
|---|---|---|---|
| creatuactivo.com | `creatuactivo_marketing` | `nexus_main` | La web; respaldo del canal |
| WhatsApp (WABA) | `whatsapp` | `queswa_whatsapp` | Webhook `/api/whatsapp/webhook` → motor |
| queswa.app (otro repo) | `dashboard` | `queswa_dashboard` | El Dashboard del socio; suma sus bloques en `buildSystemBlocks()` |
| luiscabrejo.com (otro repo) | `marca_personal` | `marca_personal_v1.0` | Su propio `/api/nexus` |
| ganocafe.online | `ecommerce` | `ganocafe_main` | Widget que llama a este `/api/nexus` con `x-tenant-id: ecommerce` |

Todos comparten el mismo Supabase; los tres primeros prompts salen del mismo archivo.

**El motor**: [src/app/api/nexus/route.ts](src/app/api/nexus/route.ts) (Edge, `maxDuration = 60`, streaming). El chat web ([useNEXUSChat.ts](src/components/nexus/useNEXUSChat.ts)) y el webhook lo llaman directo; `/api/nexus/producer` y la cola existen sin que nadie los alimente. En cada turno: (1) **Camino A**: botones y algunas preguntas libres salen verbatim de [respuestas-maestras.ts](src/lib/respuestas-maestras.ts) o como video ([queswa-videos-web.ts](src/lib/queswa-videos-web.ts)), sin modelo · (2) **Conductor** ([queswa-conductor.ts](src/lib/queswa-conductor.ts)): los nodos dictados iguales en los dos canales · (3) **CQR** ([query-rewrite.ts](src/lib/query-rewrite.ts), bajo `canalDictado`) · (4) **Clasificación**: patrones (`clasificarDocumentoHibrido()`; el orden de los arrays importa), luego Voyage sobre fragmentos (0.40 para el arsenal, 0.30 para traer fragmentos), luego el override crítico; un candado que encabeza la recuperación se entrega solo · (5) **Pines**, **bitácora** y **envoltura**; Sonnet con prompt caching en tres bloques · (6) **Guardarraíles de salida** y captura de datos (`captureProspectData()` → RPC `update_prospect_data`).
