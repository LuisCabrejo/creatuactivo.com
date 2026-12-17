# Los enlaces del socio (`/{slug}/{destino}`)

> Movido tal cual desde el `CLAUDE.md` raíz el 6 dic 2026, cuando el raíz se recortó a lo que sirve en cualquier tarea. Este archivo lo carga Claude Code solo al trabajar en esta carpeta.

- ⚠️ **Un destino corto que no esté en `DESTINO_MAP`** ([src/app/[slug]/[destino]/page.tsx](src/app/[slug]/[destino]/page.tsx)) cae a la Home sin 404. Un enlace nuevo en el Dashboard se agrega aquí.
- ⚠️ **Cada página destino declara su propio `openGraph.url`**.
- ⚠️ **Lo que cambie la tarjeta va en la ruta, no después del «?»** (17 dic 2026): `/{slug}/catalogo-us`, `/{slug}/presentacion-br`, `video-xx`, `12-niveles-xx`. Con `?pais=us` WhatsApp mostraba la tarjeta de Colombia y Facebook la correcta. Al robot se le sirve la página mínima con la tarjeta (`src/lib/scraper-preview.ts`); a la persona se le redirige.
