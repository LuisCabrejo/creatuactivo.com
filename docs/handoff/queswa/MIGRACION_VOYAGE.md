# Voyage: estado del modelo y plan de migración

**Escrito el 3 dic 2026**, al auditar la infraestructura de recuperación de Queswa hasta Voyage. Es un plan, no una orden: la migración se hace cuando el Director la programe, con los arneses, y nunca como reacción a un error en producción.

## Dónde estamos

- El motor, el fragmentador y el Dashboard embeben con **`voyage-3-lite`** (512 dimensiones fijas, contexto 32.000 tokens, $0,02 por millón de tokens, sin tokens gratis). Columna `nexus_documents.embedding_512 vector(512)`; búsqueda por la RPC `match_fragments_512` con `input_type: query`; los fragmentos se embeben con `input_type: document`. Los dos tipos son compatibles entre sí.
- En docs.voyageai.com (leído el 3 dic 2026), `voyage-3-lite` está en la tabla **«Older models»**: sigue disponible y **no tiene fecha de retiro anunciada**. Pero `voyage-3.5-lite`, su sucesor directo, ya es **Legacy** desde el 15 ene 2026, con deprecación el 1 jun 2027 y **retiro el 1 dic 2027**. La línea vigente es **`voyage-4-lite`** (contexto 32K, `output_dimension` 256/512/1024/2048, 200 millones de tokens gratis, 16M tokens por minuto). Fuentes: `/docs/embeddings`, `/docs/pricing`, `/docs/rate-limits`, `/docs/choose-a-model`.
- Lo que eso significa: el día que Voyage ponga fecha a la familia 3, las consultas dejan de poder embeberse y la búsqueda muere **en el acto**, porque el vector de la consulta tiene que salir del mismo modelo que los vectores guardados. No hay degradación suave: por eso el plan existe antes de la fecha.
- Detector: desde el 3 dic 2026 cada fragmento lleva en `metadata` el modelo con que se embebió (`embed_model`) y el sello del texto embebido (`embed_sha256`). `node scripts/verificar-arsenal-supabase.mjs --todos` avisa si algún vector es de otro modelo.

## La restricción que manda

**Los vectores de modelos distintos no se comparan.** Un coseno entre un vector de `voyage-3-lite` y uno de `voyage-4-lite` es ruido. Por eso la migración no es «cambiar una cadena»: el modelo de la consulta (en Vercel, dos repositorios) y los vectores de TODOS los fragmentos (cinco tenants) tienen que cambiar **en el mismo instante**, o la búsqueda queda rota mientras tanto. Y los umbrales del motor están calibrados sobre la distribución de similitud de `voyage-3-lite` (la media entre fragmentos del arsenal inicial es 0,555): un modelo nuevo mueve esa distribución y los umbrales se recalibran, no se heredan.

## Inventario de lo que embebe

| Dónde | Archivo | Qué hace |
|---|---|---|
| marketing · motor | `src/lib/vectorSearch.ts` | vector de cada consulta (`generateVoyageEmbedding`) |
| marketing · motor | `src/lib/queswa-videos-intencion.ts` | tabla de ejemplos por instancia + la consulta; umbral `UMBRAL = 0.66`, márgenes 0,03 y 0,02 |
| marketing · vigilante | `src/lib/vigilar-motor.ts` | sonda de un vector cada 15 min (`MODELO_VOYAGE`) |
| marketing · scripts | `scripts/lib/parsear-arsenal.mjs` | **la constante `MODELO_VOYAGE`** que usan `fragmentar-arsenales-voyage.mjs`, `desplegar-arsenal.mjs` y `verificar-arsenal-supabase.mjs` |
| marketing · scripts | `desplegar-arsenal-socio.mjs` · `desplegar-arsenal-ciencia-socio.mjs` | los dos arsenales que viven solo en `dashboard` |
| marketing · arneses | `medir-recuperacion-voyage.mjs` · `medir-40-produccion.mjs` · `experimento-indice-recuperacion.mjs` · `benchmark-clasificador.mjs` | miden; cada uno trae el modelo escrito |
| marketing · legado | `generar-embeddings-voyage.mjs` · `regenerar-embeddings-voyage.mjs` · `refragmentar-3-arsenales.mjs` · `regenerar-12-niveles-fragments.mjs` | caminos viejos; se actualizan o se borran |
| Dashboard | `src/lib/vectorSearch.ts` · `scripts/populate-embeddings-512.mjs` | copia del cliente y poblado propio; comparten la tabla y la RPC |
| Supabase | `match_fragments_512` | lee `embedding_512`; una columna nueva necesita su variante |

Umbrales que dependen del modelo: 0,30 (fragmentos, RPC y respaldo) · 0,35 y 0,40 (clasificación del arsenal por fragmento) · 0,42 (piso de pertinencia del CRAG) · 0,66 / 0,03 / 0,02 (intención de video) · los márgenes del «candado solitario» (Δ0,017 → 0,048 en los casos documentados en `route.ts`).

## El plan, en orden

1. **Laboratorio, sin tocar producción.** Parametrizar el modelo en `experimento-indice-recuperacion.mjs` y `medir-40-produccion.mjs` y correr las 40 consultas con `voyage-3-lite` y con `voyage-4-lite` (`output_dimension: 512`, para conservar la columna). Lo que se compara: acierto en el puesto 1, top-3 y **margen sobre el segundo**, que es lo que decide los casi-empates. Si el 4-lite no mejora el margen, no hay migración: la quietud también es una decisión.
2. **Columna paralela, no reemplazo.** `alter table nexus_documents add column embedding_v4 vector(512)` y una RPC `match_fragments_v4` idéntica a la de hoy sobre la columna nueva. Poblar `embedding_v4` para todos los fragmentos de los cinco tenants con el fragmentador apuntando al modelo nuevo (el corpus completo son unos 700 fragmentos de ~80 tokens: cabe en los tokens gratis). Producción no se entera: sigue leyendo `embedding_512`.
3. **Recalibrar con la columna nueva.** Correr `benchmark-clasificador.mjs --tenant whatsapp`, las tres baterías y `prueba-typos.mts` contra la RPC nueva, y fijar los umbrales de la lista de arriba. Documentar cada cifra nueva al lado de la vieja en `route.ts`.
4. **El cambio atómico.** Un solo despliegue en marketing (modelo + columna + RPC + umbrales) y el mismo día en el Dashboard (su `vectorSearch.ts` y su poblado). El vigilante cambia `MODELO_VOYAGE` en el mismo commit. Volver atrás es volver a desplegar la versión anterior: la columna vieja sigue ahí.
5. **Limpieza, semanas después.** Borrar `embedding_512` y su RPC cuando el tráfico real (`auditar-conversaciones.mjs`) no muestre regresión; actualizar `MIGRACION_VOYAGE.md` y la cabecera de `vectorSearch.ts`.

## Lo que NO se hace

- Cambiar la cadena del modelo en `vectorSearch.ts` «para probar»: deja la consulta en un espacio y los fragmentos en otro, y la búsqueda devuelve basura con la misma cara que un acierto.
- Re-embeber sobre la misma columna por tenants o por arsenales: mientras avanza, la mitad del corpus es incomparable con la consulta.
- Heredar los umbrales.

## Cuándo

Sin fecha de retiro anunciada para `voyage-3-lite`, no es urgente. Dispara el plan cualquiera de estas tres: Voyage anuncia una fecha para la familia 3, el laboratorio del paso 1 muestra una ganancia clara de margen, o la cuenta de Voyage cambia de condiciones (hoy `voyage-3-lite` no aparece en la tabla de límites por minuto ni en el tokenizador oficial).
