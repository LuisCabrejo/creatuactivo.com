# Arsenales y prompt de Queswa (`knowledge_base/`)

> Movido tal cual desde el `CLAUDE.md` raíz el 6 dic 2026, cuando el raíz se recortó a lo que sirve en cualquier tarea. Este archivo lo carga Claude Code solo al trabajar en esta carpeta.

#### El arsenal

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

| Tarea | Comando | Lo que hay que saber |
|---|---|---|

| Desplegar un fragmento del arsenal | `node scripts/desplegar-arsenal.mjs <arsenal>` · `--dry` | La receta entera sin ventana, y deshace si algo falla → [QUESWA.md](docs/claude/QUESWA.md#updating-queswa-knowledge) |
| ¿Lo desplegado es lo que dice el `.txt`? | `node scripts/verificar-arsenal-supabase.mjs <arsenal>\|--todos` · `--voyage` · `--sellar` | Cuerpo, título y sello del índice por tenant, y los clones contra su origen; `--voyage` re-embebe y compara el vector |
| Lo que vive solo en el Dashboard | `npx tsx scripts/desplegar-redaccion-socio.mts` · `node scripts/desplegar-arsenal-ciencia-socio.mjs` · `node scripts/desplegar-arsenal-socio.mjs` | El esqueleto de redacción, cada vez que se toque `wa-redaccion-socio.ts` |

**Arsenales** (`knowledge_base/`, fragmentados con Voyage): `arsenal_inicial` · `arsenal_avanzado` · `arsenal_compensacion` (cifras intocables) · `arsenal_12_niveles` · `catalogo_productos` (22 productos) · `arsenal_marca_personal` · `arsenal_ganocafe`; solo en `dashboard`, `arsenal_ciencia_socio` y `arsenal_socio`. Doble fuente con [respuestas-maestras.ts](src/lib/respuestas-maestras.ts): WHY_02 · WHY_04 · EAM_01 · EMPRESA_DIGITAL_01 · INVERSION_MARKETING_01.
