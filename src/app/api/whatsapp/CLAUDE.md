# El canal de WhatsApp (`/api/whatsapp`, `src/lib/wa-*.ts`)

> Movido tal cual desde el `CLAUDE.md` raíz el 6 dic 2026, cuando el raíz se recortó a lo que sirve en cualquier tarea. Este archivo lo carga Claude Code solo al trabajar en esta carpeta.

#### El canal de WhatsApp

- ⛔ **[wa-channel.ts](src/lib/wa-channel.ts) es lo único que habla con graph.facebook.com** y conoce `WHATSAPP_SYSTEM_TOKEN`. El Dashboard opera el canal por el puente `/api/wa/*`, que **deniega** si falta `WA_BRIDGE_SECRET`.
- ⛔ **Quien escribe con nombre de usuario va en `recipient`, nunca en `to`**: un BSUID en `to` responde 200 y Meta lo descarta después (#131026). Se diagnostica en `wa_envios_fallidos`.
- ⚠️ **El webhook responde a Meta antes de trabajar** (`waitUntil`, `maxDuration = 150`); `wa_mensajes_procesados` guarda contra reenvíos y falla hacia procesar.
- ⚠️ **Un fallo de la CUENTA avisa al instante por push al celular del Director y por correo** (3-4 dic 2026, [wa-alerta-cuenta.ts](src/lib/wa-alerta-cuenta.ts)): #131042 (pago), #131031/#368 (bloqueo), #130429/#131048/#131056 (límites), #133010 (número sin registrar); una vez por código y día, nunca por WhatsApp (la plantilla tampoco saldría). Meta acepta con 200 y tumba después, y `health_status` no ve el pago: la verdad está en `wa_envios_fallidos`, que el Dashboard también lee para mandar el código de acceso al correo.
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
- ⚠️ **En portugués atiende el nodo 1.395** (17 dic 2026, [wa-portugues.ts](src/lib/wa-portugues.ts) + [queswa-brasil.ts](src/lib/queswa-brasil.ts)), completo y antes de los demás: quien escribe desde Brasil, o en portugués desde donde sea. No usa el arsenal ni `wa-pedido.ts` (son de Colombia). Los totales los suma `totalBR`, nunca el modelo; no confirma entregas. Prueba: `npx tsx scripts/prueba-portugues.mts [--modelo N]`.
- ⚠️ **Antes de bloquear un número**, compruebe que no sea socio ni prospecto real.

**El canal**: el [webhook](src/app/api/whatsapp/webhook/route.ts) (Node, 150 s) entrega botones, el Flow del simulador, fotos, la radicación y los avisos al socio. Su lógica vive en `src/lib/wa-*.ts`.

| Tarea | Comando | Lo que hay que saber |
|---|---|---|
| Ensayar una conversación por el webhook sin enviar nada | `NEXT_PUBLIC_SITE_URL=http://localhost:3055 WA_DRY_RUN=1 npx next dev -p 3055` y luego `npx tsx scripts/repetir-por-webhook.mts --log <log>` | La única prueba que ve webhook, conductor y motor juntos; en una **copia** si ya hay un `next dev` aquí |
| Categoría real de las plantillas del WABA | `node scripts/auditar-plantillas-whatsapp.mjs` | Meta recategoriza sin avisar |
