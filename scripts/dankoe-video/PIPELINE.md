# Pipeline de Post-Producción de Reels — `scripts/dankoe-video/`

> Extraído de CLAUDE.md (3 jul 2026) para vivir junto al código que documenta.
> CLAUDE.md conserva el resumen + puntero. Este es el documento completo y la fuente viva.

### Reel Post-Production Pipeline (`scripts/dankoe-video/`)

Acabado cinematográfico de reels (estilo Dan Koe/Naval) en M1, todo por código. Entrada: export de CapCut ya graduado (LUT Osmo Pocket 3 + ajustes); salida: 1080×1920·24fps con subtítulos + motion graphics de marca + SFX + atmósfera + música, mezclado a −14 LUFS. **La música ahora vive en el pipeline (no en CapCut).**

> 🎙️ **LA VOZ DE LOS REELS ES «Andres Felipe»** (ElevenLabs, masculina, colombiana —
> `d2Cxiyh5zS7CQNTlRrdT`, en la cuenta de `ELEVENLABS_API_KEY`; ajustes de los videos:
> stability 0.5 · similarity 0.75 · speed 1.05 · multilingual_v2, calibrados el 27 sep 2026
> contra las tomas del video «Cómo funciona»). ⛔ **`ELEVENLABS_VOICE_ID` del .env NO es
> esta voz: es Sarah, la voz femenina del TTS de Queswa en la web** — una tanda entera
> salió con ella el 27 sep por usar esa variable como default, y una coincidencia de
> duración la disfrazó de calibración buena. La voz se confirma por NOMBRE contra
> `/v1/voices`. Generador reproducible: `captions/work/como-funciona/generar-vo.mjs`.
>
> **Variante b-roll 100% IA (jun 2026):** algunos reels no tienen talking-head — son **clips Gemini/Veo** (ya graduados, estética bimetálica/orbe-héroe) secuenciados bajo un **VO de ElevenLabs**. Mismo pipeline (forced alignment **sobre el VO** → subtítulos · música suspense→corporativa con el cambio en el giro narrativo · SFX · outro), con tres particularidades: (1) **logo-bug** (`emblema.png` ~170px abajo-derecha + `drawbox` negro debajo) que **tapa la marca de agua ✦ de Gemini**; (2) los clips de 10s se **retiman** (`setpts=PTS*factor`) para calzar la duración de cada beat del VO; (3) **sin atmósfera** (los clips ya vienen graduados — misma regla que los reels de CapCut). Caso de referencia: reel **"Bezos / dueño del sistema"** (`masters/bezos-3d.mp4`, serie de documentación, entregado para Stories — CTA a Queswa/home, no deploy). ⚠️ **Gotcha zsh:** el Bash tool corre con semántica zsh → **arrays indexados desde 1** (no 0) y, peor, **las variables de un `filter_complex` se vacían dentro de una función de shell** (`...,$F[v]` → `No such filter: ''`). Para ffmpeg con filtros: comandos **explícitos e inline**, sin función ni variables para el filtergraph.

> ⚠️ **El base de CapCut debe exportarse SIN música (pista de música en MUTE)** — solo voz + grade. Si trae la música de CapCut bakeada, el pipeline la trata como "voz" y nuestra música queda enterrada (doble música). Verificar con `silencedetect`/`volumedetect`: en una pausa del habla un base limpio mide ~−60 dB; con música bakeada ~−30 dB. Si el video ya viene con música y no se puede re-exportar, separar la voz con Demucs (IA) — imperfecto.

**Estructura del reel (los 5 producidos en 3D, jun 2026):** **Hook+Diagnóstico** (base grabada por nicho, 24–34s) + **Solución+CTA** (módulo compartido `captions/work/solucion_module.mp4` — el mismo en los 5, extraído del corte de corporativo). El módulo se concatena tras la base. **Excepción `empresarios`:** graba su propia intro de solución (variante "…otro negocio tradicional"), así que su base llega hasta "CreaTuActivo.com" y se le anexa el módulo **desde los 3 pilares** (corte en módulo-t **16.0s**, justo en "Todo el trabajo pesado", evitando el "de creatuactivo.com" duplicado); en ese caso la corporativa del segmento A se posiciona con `atrim` para empatar la posición-de-pista del módulo en la costura. Los otros 4 anexan el módulo **completo** (desde "La respuesta").

- **`captions/`** — subtítulos word-level por **forced alignment** (`ctc-forced-aligner`, modelo MMS onnx, **sin torch**; toma el guion exacto y resuelve el *cuándo*, sin drift). Se queman con **Pillow PNG overlay** (Montserrat Black), **NO con libass** (el libass de este ffmpeg antepone una `,` espuria a cada línea — ver `align.py`/`render_captions.py`). `render_captions.py --display-map` mapea lo hablado→escrito (`setenta`→`70`, `cien por ciento`→`100%`, `creatuactivo punto com`→`CreaTuActivo.com`). ⚠️ El `collapse` matchea por token exacto tras `strip()` (no quita puntuación): si la última palabra alineada es `com.` con punto, el `from` debe ser `["creatuactivo","punto","com."]` o no colapsa. venv py3.12 en `captions/.venv`. Orquestador: `caption-reel.sh` (pero el ensamble real va inline — ver abajo).
- **`motion/`** — inserts 3D de marca en **Remotion + @remotion/three (React Three Fiber)**, tokens Bimetálicos en `src/brand.ts`, todos bajo el motivo del **orbe-héroe dorado**. Render headless en M1 requiere `--gl=angle` (`npx remotion render <id> out/<x>.mp4 --gl=angle`). **Relabel por nicho vía `--props='{...}'`** (no se duplica composición salvo que cambie duración/comportamiento). Biblioteca de inserts (componentes en `motion/src/`, registrados en `Root.tsx`):
  - **Pilares (módulo solución):** `Matriz3D` (globo punteado, América al frente, 70 países), `IAOnda3D` (orbe + ecualizador horizontal = asistente IA), `Checklist3D` (3 tarjetas con ✓ dorado en cascada = método).
  - **Villanos (diagnóstico, por nicho):** `Ciclo3D` (bucle TRABAJAR·PAGAR·REPETIR), `Metricas3D` (barras divergentes años/patrimonio), `Sever3D` (hilo que se corta, orbe cae), `Dependencia3D` (bases→nudo→hilo→UN TERCERO, flip a rojo), `PrisionOperativa3D` (torre sobre el orbe-clave que **se queda tambaleando** al retirarlo — relabel `towerLabel`: "SU EMPRESA" / "SU ESTILO DE VIDA"), `TresFallas3D` (3 tarjetas con ✗ rojo — espejo invertido del checklist), `MotorCongela3D` (engranajes movidos por el orbe; congela en rojo en una palabra de "parar"; props `freezeAt`/`titleAt`; variantes registradas `MotorGira3D` = gira sin congelar / `MotorFrena3D`), `RemesasFuga3D` (embudo con fuga: entra plata, drena a CUENTAS/CASA, frasco "LO SUYO" vacío), `PuntoCritico3D` (SU INGRESO sobre **un solo pilar = USTED de pie**; estrés escala a rojo "VULNERABILIDAD CRÍTICA" — para informales, donde el villano es ser uno la única pieza, NO un tercero), `Pulso3D` (**networkers** — cadena de relevo horizontal del equipo: usted convierte "a pulso" con esfuerzo, el chispazo se debilita en cada relevo y se **rompe en rojo** a media cadena = la conversión manual no se duplica; orbes idénticos, NO pirámide/downline).
  - **`sfx.py`** sintetiza el kit de SFX (whoosh/boom/riser/shimmer/finale_boom) por numpy → `out/kit/*.wav` (cero licencias). Colocar cada insert con `enable='between(t,…)'` y un whoosh de entrada/salida; dejar ≥~1.5s de talking-head entre cutaways (gaps <1s = "parpadeo", se nota).
- **Assets de audio versionados en git** (aunque `out/` esté gitignored para los `.mp4`): el **kit de SFX** (`motion/out/kit/*.wav`) y **`motion/sfx.py`** sí están commiteados; si se borran los wavs, regenerarlos con `python sfx.py`. La **música** también (ver abajo). Así un clon fresco re-ensambla cualquier reel sin assets externos.
- **`music/`** — camas de fondo (royalty-free, **commiteadas**): `hook-diagnostico_suspense.mp3` (acto 1; ~144s) + `solucion-cta_calm-corporate.mp3` (acto 2; ~29s). ⚠️ **La del acto 2 quedó RETIRADA el 5 sep 2026** (Director): la vigente es **`solucion-cta_pulse-corporate.mp3`** ("Pulse — Corporate Technology Ambient Background", 223s — sin `stream_loop`, alcanza cualquier acto 2), la misma que Luis usa en todos sus proyectos de CapCut. La fuente canónica de ambas pistas vive en `~/Downloads/reels-equipo/audios/` (`suspense-in-piano.MP3` + `pulse-corporate-technolofy.MP3`); el `hook-diagnostico_suspense.mp3` del repo es el mismo tema con otro encode — ante la duda, usar los archivos de esa carpeta. **Convención de audio — se calibra POR PIEZA, no por regla fija** (corregido 6 sep 2026). ⚠️ Aquí decía *«Luis la calibra al alza — nunca bajar»* y el 5 sep pidió lo contrario: **bajarla al 50%** en el video ancla del reto (intro 0.325 · solución 0.50), después de dos rondas de ajuste a la baja. La regla vieja venía de una sesión de junio y se generalizó de más. **Los niveles de abajo son el punto de partida; el Director ajusta y ese ajuste manda.** Nivel por formato: reels de **nicho** (módulo) = `volume=0.80` (`networkers` = 0.90); reels **reflexivos de documentación** (talking-head, serie diaria) = **`volume=1.00`** en AMBAS camas (subido de 0.80 el 23 jun 2026, Día 11, por pedido del Director). El **cambio suspense→corporativa cae exacto en el pivot narrativo diagnóstico→solución**: en los reels de nicho es "La respuesta a este sistema…" (en los 4 normales coincide con la costura del módulo; en `empresarios` la corporativa entra en "La respuesta" dentro del segmento A); en los reflexivos es la frase-bisagra del guion (Día 9 "Por eso esta semana…" 31.1s · Día 10 "Ahora imagine su propia empresa digital" 33.0s · Día 11 "Pero cambió una cosa: la inteligencia artificial" 22.0s) — el timestamp se lee del `*_stamps.json` del forced alignment. ⚠️ Si el pivot cae temprano (Día 11 a 22.0s) la corporativa de 29s no cubre el acto 2 (37.8s) → **`-stream_loop 1`** en el input corporativo + `atrim` a la duración exacta. Camas **ducked bajo la voz** (`sidechaincompress`).
> ⭐ **Retoque facial — `blanquear_dientes.py`** (8 sep 2026 · piel y calibración el 11 sep).
> Máscara por el contorno INTERNO de los labios (mediapipe FaceLandmarker, modelo en
> `modelos/face_landmarker.task`); dentro de ella los dientes se separan del interior oscuro por
> percentil de luminancia, y sobre esa zona se sube **L\*** y se lleva **b\*** al neutro — que es
> literalmente lo que hace un blanqueamiento: más luz y menos amarillo. Desde el 11 sep también
> **suaviza la piel** sobre el óvalo facial menos ojos, cejas, boca y nariz, con filtro bilateral
> mezclado. Bordes difuminados. **Corre sobre el montaje curado, ANTES del color**, y conserva el
> audio del original.
>
> ```bash
> captions/.venv/bin/python blanquear_dientes.py curado.mov retocado.mov      # usa los valores buenos
> captions/.venv/bin/python blanquear_dientes.py curado.mov /tmp/x --medir 9.0,35.4,33.8
> ```
>
> **⭐ Los niveles óptimos, y cómo se comprueban.** `--medir t1,t2` imprime los dos números que
> deciden si quedó natural o cargado. No se juzga de memoria ni en la miniatura:
>
> | Qué | Natural | Cargado | Dónde se lee |
> |---|---|---|---|
> | separación dientes−piel (L\*) | **30 a 42** | > 50 | `--medir`, «separación después» |
> | textura de piel conservada | **65 a 80 %** | < 55 % | `--medir`, «textura conservada» |
>
> **Valores por defecto, ya calibrados: `--fuerza 0.85` y `--piel 0.45`** — dan separación ~35 y
> ~80 % de textura en el rodaje del día 4. El suavizado es discreto a propósito: en un reel de
> documentación una cara sin poro se lee como filtro de teléfono y contradice la pieza.
>
> ⛔ **En OpenCV L\* va de 0 a 255, NO de 0 a 100.** La primera versión apuntaba a 92 creyendo la
> escala de 100 y **oscurecía los dientes**.
>
> ⛔ **Y el objetivo NO puede ser una constante.** Quedó fijo en 140 —medido el 8 sep sobre un
> rodaje con los dientes en L\*=106— y el 11 sep **no hizo absolutamente nada**: en el día 4 los
> dientes ya salían entre 150 y 194, así que el margen daba cero y `--fuerza` no cambiaba una coma.
> Hoy el objetivo se deriva de la **piel de la cara** del propio fotograma (`SEPARACION_OBJETIVO`,
> 46 puntos). ⚠️ La referencia es la piel de la CARA, no el interior de la boca: con el interior
> como referencia el objetivo volvía a caer por debajo de los dientes y el efecto desaparecía otra
> vez. Una constante de exposición ajena es una constante equivocada.

> **Rótulo del día — `rotulo_dia.py`.** Genera el PNG de «JUEVES · DÍA 4» en Montserrat Black sobre
> oro de marca, centrado al 15.5 % de altura: por encima de los subtítulos (76 %) y por debajo de la
> interfaz de historias. **El cuerpo se ajusta solo** hasta que el texto quepa en el 84 % del ancho —
> «DÍA 4» a 96 px ocupa 287 px, pero «JUEVES · DÍA 4» al mismo cuerpo se sale del cuadro. Se compone
> al final, sobre el video ya acabado:
>
> ```bash
> captions/.venv/bin/python rotulo_dia.py /tmp/rotulo.png "VIERNES · DÍA 5"
> ffmpeg -i listo.mp4 -loop 1 -t 3.8 -i /tmp/rotulo.png -filter_complex \
>   "[1:v]format=rgba,fade=t=in:st=0:d=0.45:alpha=1,fade=t=out:st=3.1:d=0.7:alpha=1[l];\
>    [0:v][l]overlay=0:0:enable='lt(t,3.8)'[v]" -map "[v]" -map 0:a -c:a copy entrega.mp4
> ```

>
> ⚠️ **Va DESPUÉS del color y de la atmósfera, sobre el máster ya montado.** Y el escritor de OpenCV
> se canaliza a x264: `VideoWriter` con `mp4v` es MPEG-4 Parte 2 y degrada el máster.

> ⚠️ **Una toma subexpuesta se levanta ANTES del LUT y con GAMMA, nunca después y con brillo**
> (8 sep 2026). El Día 2 se grabó casi a las 6 de la tarde y salió a media exposición. El primer
> intento subió `eq=brightness=0.20` **después** del LUT y quedó turbio: un desplazamiento lineal
> **lava los negros** y comprime la imagen en una banda estrecha —mediana 87, negros en 53, altos en
> 110—. Corregido a `eq=gamma=1.75` **antes** del LUT (y solo contraste/saturación después): mediana
> **103**, negros de vuelta en **43** y altos en 123. Más luz en la cara **y** más contraste, con el
> ruido casi igual (dispersión 19 → 21 en una zona plana; el material de 10 bits aguanta).
> **El motivo es de orden:** el LUT es una curva calibrada para cierto nivel de entrada; alimentarlo
> subexpuesto y arreglar la salida amplifica lo que el LUT ya había aplastado.
>
> **Cómo se audita antes de tocar nada** — tres cifras, y las tres se miden:
> ```bash
> # ¿queda rango libre? ¿cuánto se recortó?  ¿dónde está la cara?
> ffmpeg -v error -ss T -i X -frames:v 1 -vf scale=540:960,format=gray -f rawvideo - | \
>   python3 -c "import sys;d=sys.stdin.buffer.read();s=sorted(d);n=len(d);\
> print(f'negro {100*sum(1 for b in d if b<16)/n:.1f}% · quemado {100*sum(1 for b in d if b>235)/n:.1f}% · mediana {s[n//2]}')"
> ```
> **Una cara bien expuesta tiene mediana entre 90 y 130.** El Día 2 llegó con **50** y **0.00 % quemado**
> — o sea, todo el rango alto vacío y muchísimo margen. Si el quemado fuera alto, no habría nada que
> recuperar y la respuesta correcta sería volver a grabar.

> ⚠️ **La atmósfera asume material YA GRADUADO. Con material crudo, hunde el video** (7 sep 2026).
> Los valores de casa —viñeta `angle=PI/4`, grano `alls=7`— se calibraron sobre exports de CapCut, que
> vienen con exposición y contraste empujados. Aplicados sobre un archivo neutro de cámara, la luma
> media cayó de **80 a 53** (−33%): cara apagada y pared sucia. Ajuste para material sin graduar:
> `eq=brightness=0.06:contrast=1.10:saturation=1.10` antes de la atmósfera, viñeta a **`PI/6`** y grano
> a **`alls=6`** → luma 71, que es la caída natural de una viñeta bien puesta. **Se mide, no se
> supone:** `ffmpeg -ss T -i X -frames:v 1 -vf signalstats,metadata=print:file=- -f null -`.
>
> ⚠️ **Que el material no sea log NO descalifica al LUT: la pregunta es si RECORTA.** El 7 sep el Día 1
> se grabó creyendo que estaba en D-Log M y salió en Rec.709 (`YMAX` 920–948 de 1023; en log los altos
> hacen rodillo mucho antes). La primera lectura fue descartar el LUT porque «tapaba los negros» — y
> era falso: medido en cinco instantes, baja los negros de 29 a **17**, que es negro legal, y **protege
> los altos**, que sin él se quemaban en 255. Lo que sí hace es oscurecer la media (87 → 69), y eso se
> corrige con exposición **después** del LUT (`eq=brightness=0.085:contrast=1.02:saturation=1.05`).
> **El criterio es YMIN/YMAX, no la impresión de un fotograma**, y el fotograma que se mire debe ser
> de los claros: sobre uno oscuro cualquier curva parece que aplasta.
>
> ⚠️ **Ruidos de silla, teclado o roce: se atenúan las PAUSAS, no se denoisa la voz.** Envolvente
> derivada de los `stamps` —ganancia plena a ±0.14 s de cada palabra, −24 dB fuera, rampas de 30 ms—
> aplicada al wav antes de la mezcla. Con la cama musical encima el hueco no se nota. Antes de tocar
> nada, **separe el ruido de la sibilancia**: filtre en dos bandas (`highpass=3000` y `lowpass=1200`) y
> marque solo las ventanas donde la alta domina **y** caen fuera de palabra. En el Día 1, de 44 eventos
> agudos solo **uno** era la silla; los otros 43 eran eses y ches, y denoisar los habría estropeado.

- **Atmósfera** (ffmpeg, sobre el grade existente, NO re-graduar): grano + halation + viñeta. Valores de casa (mismos que `grade.py`, aplicados DESPUÉS del overlay de subtítulos para no engranar el texto): halation `format=gbrp,split` → highlights `curves=all='0/0 0.70/0 1/1'` → `gblur=sigma=18` → `blend=screen:opacity=0.16`; `vignette=angle=PI/4:x0=w/2:y0=h*0.42`; grano `noise=alls=7:allf=t+u`. **Outro** (`motion/assets/emblema.png` + texto Pillow): emblema + `CreaTuActivo.com` (3s) con `finale_boom` — outro canónico ya renderizado en `motion/out/outro.mp4` (3s, con audio del boom); reusar y normalizar a 1080×1920·24fps·yuv420p·48k antes de concatenar.
- **Mezcla de audio — VOZ ANCLADA** (clave, no usar loudnorm sobre toda la mezcla → diluye la voz): `[voz]loudnorm=I=-14` como ancla protagonista → `asplit` (mezcla + key de sidechain); música/SFX/boom **por debajo** a niveles fijos; cierre con `alimiter` (sin loudnorm final). Niveles calibrados por LUFS medido de cada pista.
- **Cómo ensamblar un reel:** correr `align.py`→`render_captions.py` (frames de subtítulos), luego una pasada ffmpeg de video (scale + overlays de subtítulos + cutaways de inserts con `enable='between(t,…)'` + atmósfera) y una de audio (voz+SFX+música+loudnorm). Los masters a CRF20 con grano pesan mucho → entregar comprimido (CRF23 + faststart).
- **Receta — reel REFLEXIVO de documentación** (talking-head sin inserts 3D; Días 9, 10, 11 de la serie diaria). El ensamble es **inline**, no hay script único; el orquestador `caption-reel.sh` solo cubre el paso de subtítulos. Entrada = talking-head **ya graduado en CapCut** (`~/Downloads/<dia>/<dia>.mp4`, 1080×1920·24fps) → por eso **solo atmósfera, NO `grade.py`**. Pasos (todos desde `scripts/dankoe-video`, work dir `work-doc<NN>` + base `doc<NN>` en `captions/work`):
  1. **Subtítulos:** `ffmpeg -i in.mp4 -vn -ac 1 -ar 16000 doc<NN>_16k.wav` → `python align.py …_16k.wav guion.txt …_stamps.json spa` (el `guion.txt` es el texto EXACTO hablado; sin `—` sueltos ni `…` que generen tokens basura). El nombre-app `sonrisaslindas.app` alinea como **un solo token** si va pegado en el guion (no necesita display-map). Leer el pivot diagnóstico→solución del `…_stamps.json`. Luego `render_captions.py …_stamps.json frames --fps 24 --dur <dur_video> --mode karaoke --maxwords 3 --y 0.64`.
  2. **Cama musical** (`musicbed.m4a`, = dur del talking-head): suspense `atrim=0:<pivot>,volume=1.00,afade out 0.5s` ++ corporativa (`-stream_loop 1` si el acto 2 > 29s) `atrim=0:<acto2>,volume=1.00,afade in 0.5s/out 1.2s`, `concat`.
  3. **Mezcla VOZ-ANCLADA** (`full_audio.m4a`): `[0:a]loudnorm=I=-14:TP=-1.5:LRA=11 → asplit[vmix][vkey]`; `[musicbed][vkey]sidechaincompress=threshold=0.06:ratio=6:attack=20:release=400[duck]`; SFX `whoosh_up` con `adelay` ~0.3s antes del pivot (`volume~0.5`) + `shimmer` en una analogía memorable (`volume~0.32`); `amix=inputs=4:duration=first:normalize=0,alimiter=limit=0.95`. Resultado medido ≈ −14 LUFS mean, picos a techo.
  4. **Video** (`full_video.mp4`, sin audio): `scale=1080:1920:lanczos` → **atmósfera** (halation/viñeta/grano, valores de casa arriba) → `overlay` de los frames PNG de subtítulos ENCIMA (texto nítido, no engranado). `libx264 -crf 19 -an`.
  5. **Master:** mux `full_video`+`full_audio` (`-c copy`) → `main.mp4`; normalizar `motion/out/outro.mp4` a los mismos params → `outro.mp4`; concat-demuxer (`-c copy`) → `masters/doc-<NN>.mp4`. **Web:** `-crf 23 -preset slow -maxrate 6M -bufsize 12M -movflags +faststart` → `~/Downloads/<dia>/doc-<NN>-final.mp4` (~21MB, para Stories; estos reflexivos NO van a Blob, se entregan directo).
  6. Documentar en [REELS_DIARIOS_DOCUMENTACION.md](../../public/contexto/produccion/guiones/reels/REELS_DIARIOS_DOCUMENTACION.md) con la línea `*Producción: …*` (pivot + master) y limpiar los intermedios pesados (`captions/work/doc<NN>_frames` = ~1.4k PNGs, `full_video.mp4`, `main.mp4`).
  - ⚠️ **Si solo cambia el audio** (ej. "súbele la música"): NO re-renderizar video. Reconstruir `full_audio` → concatenarlo con el audio del outro → remux contra el **video del master existente** (`-c:v copy`). Re-encode solo el AAC.
  - 🎬 **Desenfoque de fondo tipo retrato** (si el talking-head se grabó al aire — centro comercial, calle — con peatones/TV distrayendo): `work-doc<NN>/seg_blur.py` (creado en Día 13/doc-27-06, reutilizable). Segmenta la persona con `u2net_human_seg` (onnx + CoreML, **sin cv2** — solo PIL/numpy/onnxruntime, que sí están en `captions/.venv`) y compone la figura nítida sobre el fondo con `GaussianBlur`; **EMA temporal** (`--ema 0.6`) contra el flicker del mask + `--feather 4` + leve expansión de la figura. Flujo: extraer frames del input → `python seg_blur.py src_frames blur_frames --blur 16 --feather 4` → usar `blur_frames` como entrada del pase de video (atmósfera + subtítulos encima). Modelos en `~/.u2net/` (`u2net_human_seg` 168MB rápido / `birefnet-general` 928MB más fino pero **tarda minutos en compilar en CoreML** — usar u2net). ~1056 frames ≈ 10 min en M1; correr en background. **Nivel preferido validado por el Director: `--blur 10`** (Día 13/doc-27-06 — profundidad de campo natural que disuelve la distracción sin bokeh pesado; ESTE es el default cuando pida desenfoque de fondo). `--blur 16` = bokeh marcado (probado y descartado por muy fuerte). **Cachear máscaras** con `--save-masks <dir>` en la primera pasada → re-ajustar el nivel después es instantáneo con `--from-masks <dir>` (omite la segmentación, solo recompone).
  - 🔔 **SFX puntual sintetizado**: efectos a medida (ej. un "ding" de notificación para **tapar un tropiezo de pronunciación** — Día 13: blend de "WhatsApp") se generan con numpy en `captions/.venv` (mismo enfoque que `motion/sfx.py`: blip + campana con decay exponencial → wav estéreo) y se colocan con `adelay=<ms>:all=1` en el pase de audio, justo sobre la palabra (leer el timestamp del `*_stamps.json`). Cuando el base ya trae **música propia de CapCut**, NO se aplica el arco suspense→corporativa: se hace `loudnorm` del base a −14, se mezclan los SFX encima a nivel fijo y se cierra con `alimiter`.
- **Receta — MONTAJE POR ISLAS DE HABLA** (video ancla del reto de 90 días, 5 sep 2026). Para cuando el Director graba **un solo máster largo con las frases sueltas y pausas de varios segundos entre ellas** (no un take corrido), y de ahí salen **dos versiones de un mismo rodaje**. Work dir de referencia: `captions/work/work-reto01`.
  1. **Transcribir con tiempos**: `faster-whisper` (instalado en `captions/.venv` el 5 sep) sobre el audio a 16 kHz mono → `master_words.json` con timestamps por palabra.
  2. **Detectar las islas**: agrupar palabras con `islas.py` cortando donde la pausa supera **0.8 s**. En el máster del reto salieron **32 islas** de 4:28 → 71 s de habla neta. Cada isla es una frase (o una retoma de ella).
  3. **Armar el EDL**: `ensamblar.py` marca las islas a descartar (falso arranque, retomas malas) y las que son **solo de la versión larga**; produce el `filter_complex` de ffmpeg (trim+concat) y el `edl_<version>.json`. **Dos versiones de un rodaje** = dos listas de exclusión, no dos ediciones. Gaps al unir: ~0.26 s dentro de una misma frase, ~0.42 s entre frases (más apretados en la versión corta). **Zoom alternado 1.06×** en islas impares para que los cortes lean como intención y no como pegote.
  4. **Subtítulos**: `stamps_gen.py` reproyecta `master_words.json` sobre la línea de tiempo del EDL → `stamps_<version>.json` en formato `render_captions.py`. Ahí mismo van las correcciones de texto (lo que Whisper oyó mal) y los merges de palabras partidas.
  5. De ahí en adelante, la receta reflexiva normal (camas, mezcla voz-anclada, atmósfera, outro).
  - ⛔ **LOS BORDES DE PALABRA SE TOMAN DEL ALINEADOR FORZADO, NUNCA DE LA TRANSCRIPCIÓN** (costó tres rondas el 5 sep). Whisper reportaba que una retoma empezaba en 258.99; `silencedetect` mostró que de 258.5 a **259.9 hay silencio puro** — el corte arrancaba con un segundo muerto y el subtítulo aparecía antes de que se hablara. `align.py` sobre el fragmento aislado, con el texto exacto, dio los bordes reales (`nuestra` 259.92–260.16). **Al reemplazar una toma por otra hay que re-medir los tiempos sobre la toma que quedó** — arrastrar los de la descartada es el error que se repite.
  - ⚠️ Y **verificar el silencio antes de creerle a cualquier borde**: `ffmpeg -ss <t> -t <d> -i audio.wav -af silencedetect=noise=-40dB:d=0.15 -f null -` cuesta un segundo y desmiente a la transcripción.
  - **Dos versiones bajo el mismo techo**: la de historias debe caber en **una sola tarjeta** (60 s en IG/FB) — apuntar a ~58 s, no a 60 clavados. La versión de muro lleva outro; la de historias cierra en la última frase para no gastar segundos.

- **Limpieza de intermedios** (`scripts/dankoe-video/clean-pipeline.sh`, commiteado): tras cerrar/desplegar un reel, purga los intermedios regenerables (`captions/work/*` + `motion/out/*` excepto `kit/`) que crecen sin control. `bash clean-pipeline.sh` (estándar) · `--deep` (además borra `motion/node_modules` → reinstalar con `cd motion && npm install`). **NUNCA toca** `masters/`, `music/`, `motion/out/kit/`, `motion/src/`, ni el código. Recuperó ~9 GB en la última limpieza.

> ⚠️ Esto **reemplaza** la "Fase 2 (subtítulos) manual en CapCut / pendiente WhisperX" descrita más abajo en Utility Scripts — los subtítulos ya están automatizados por forced alignment.


## Reels de prospección con keyword — patrón "PROPIO" (jul 2026)

> Movido desde CLAUDE.md el 4 ago 2026. Detalle técnico → [INFORME_REEL_PROPIO_SOLUCIONES.md](../../public/contexto/produccion/INFORME_REEL_PROPIO_SOLUCIONES.md) · negocio (agente del Dashboard) → [HANDOFF_REEL_PROPIO_DASHBOARD.md](../../docs/handoff/reels/HANDOFF_REEL_PROPIO_DASHBOARD.md). Los socios disponen los reels desde queswa.app; el keyword = intención entrante.

1. **REUSO primero** — un reel nuevo se arma casi 100% de clips 3D de archivo (`~/Downloads/clips-reel-home/`, `masters/`, `public/videos/servilleta/`). Inventaríe **extrayendo un frame de cada clip y mirándolo**; NO adivine por el nombre del archivo. Genere solo lo que falte.
2. **Subtítulos desde el `stamps.json` LIMPIO** (VO pura) con `render_captions.py` — NO re-alinear sobre la mezcla con música/SFX.
3. **CTA y textos por Pillow PNG + overlay** — el ffmpeg de esta máquina **no trae `drawtext`** (compilado sin libfreetype). Keyword en dorado `#C5A059`, en **banda despejada, nunca sobre el visual 3D**. Léxico: **"ESCRIBA"** (usted, jamás "ESCRIBE").
4. **Marca de agua canónica de TODOS los reels**: `captions/work/_assets/watermark.png` → `scale=330:-1,colorchannelmixer=aa=0.22,overlay=W-w-38:H-h-46`, sobre el cuerpo (el outro trae su propio branding).
5. **Bloques que caen deben ser indestructibles** — en el prompt de Veo: "solid granite, keeps its shape, stay whole". `debris` → use `surface dust`, o Veo los rompe.

---

## Reel hablado de varias tomas — `armar-curado.py` va ANTES de la píldora (sep 2026)

`pildora.py` toma UN archivo y lo acaba. Cuando el día trae **tres clips, el audio del micrófono
aparte y tomas que se descartan**, el corte se arma primero:

**EL ORDEN COMPLETO DE UN DÍA DEL RETO**, que es lo único que hay que recordar:

```bash
# 1 · corte curado: sincronía, niveles, tomas buenas, frontera de cuadro  (+ verificación)
captions/.venv/bin/python armar-curado.py corte-diaN.json --salida curado.mov
# 2 · retoque facial ANTES del color (dientes + piel; conserva el audio)
#     el reto arranca en --fuerza 0.35 (Director, 20 oct 2026): el 0.85 por defecto le quedó fuerte
captions/.venv/bin/python blanquear_dientes.py curado.mov retocado.mov --fuerza 0.35 --piel 0.45
# 3 · color, subtítulos, atmósfera, marca de agua, música y outro
captions/.venv/bin/python pildora.py retocado.mov --lut --guion texto.txt --sin-recorte --sin-compuerta --outro
#     reel hablado casi sin pausas: añadir --musica-lufs -22 --musica-vol 1.20 (día 9; con el default la música no se oye)
# 4 · rótulo del día, encima del video ya acabado
captions/.venv/bin/python rotulo_dia.py /tmp/rotulo.png "VIERNES · DÍA 5"   # overlay + outro corto → «Cerrar el día», abajo
```

⚠️ **Si los clips del día se grabaron con luces incompatibles, el color va POR CLIP** (campo
`color` del `corte.json`) **y el paso 3 corre SIN `--lut`.** El 11 sep un clip se grabó en la calle
—cara en luma **202**, 24 % de píxeles quemados— y el otro bajo techo —cara en **99**—; un corte
entre ellos sin igualar es un fogonazo. Se recuperó porque **solo el 2 % de la CARA estaba quemado**:
el resto era el edificio y el cielo. Las dos quedaron en ~113.

- **Se iguala la luma de la CARA**, no la media del cuadro ni la saturación: el fondo de dos sitios
  distintos nunca va a coincidir, y el ojo va a la cara. Rango bueno: **90 a 130**.
- **La corrección va antes del LUT y con gamma** (`eq=brightness=…:gamma=…`), nunca con un
  desplazamiento después — eso lava los negros (lección del día 2).
- ⛔ **Antes de corregir un tono, se mide el tono.** La piel del clip de la calle *se veía gris* y
  estuvo a punto de calentarse; medida en Lab estaba **más cálida** que la del otro (+11.3 de rojo
  contra +8.0). Se veía gris por contraste con el fondo blanco. El ojo se equivoca con el contraste
  simultáneo; el número no.
- ⚠️ Un percentil de negros en 0 **no siempre es un defecto**: en estos rodajes es la chaqueta negra.
  No perseguir ese número.

⭐ **CUÁNTO SE PUEDE APRETAR UN CORTE — se mide, no se supone** (12 sep 2026, día 6). El Director
pidió bajar de 67 s a 60 y listó cinco espacios para eliminar. Cuatro de los cinco ya no existían:
midiendo los cuadros por encima del piso, el cuerpo tenía **59.4 s de VOZ REAL**. Por debajo de
~62 s ya no se quitan silencios — se quitan palabras, y esa decisión es del Director, no del montaje.
**Antes de prometer una duración, medir el habla**: suma de cuadros por encima de `piso+5 dB` dentro
de las islas detectadas con umbral generoso. Ese número es el suelo físico de la pieza.

⛔ **CORRECCIÓN del mismo día: esos «59.4 s de voz real» estaban mal medidos.** Con ruido de centro
comercial, `piso+5` cuenta el MURMULLO como voz (ver el umbral de apertura, abajo). Con el umbral por
encima del murmullo salieron **7.5 s de nada**, y el guion entero —con las tres frases que se habían
quitado— cupo en **59.0 s**. Lección: **no se le propone al Director quitar frases hasta haber medido
el habla con el umbral correcto**; él oyó los huecos y tenía razón.

⛔ **DOS ISLAS CASI PEGADAS SON UNA SOLA PALABRA PARTIDA.** Una sílaba átona puede vivir en el hueco
entre dos islas y desaparecer sin que ningún aviso salte. Pasó tres veces el mismo día con *«sin la
**ayuda** de mis hijos»*, cuya primera sílaba toca el piso (−1.7 dB): el detector cerraba en 30.39 y
reabría en 30.71. **Se unen las islas separadas por menos de 0.40 s**, y no cuesta duración porque se
ahorran el margen de entrada y el de cola de la isla que desaparece. ⚠️ Dos intentos fallaron por
centésimas —0.26 y 0.30— y el segundo porque los tiempos que estaba comparando **ya llevaban los
márgenes sumados**: el hueco real era 0.32 s, no 0.19. Se compara isla contra isla, antes de márgenes.

⚠️ **El umbral de CIERRE se baja por zona, no en toda la pieza.** Bajarlo globalmente para rescatar
una átona estira todos los bordes y le costó **8 segundos** a la pieza. Se baja a `piso+2.5` solo en
la zona donde vive la palabra floja y se deja en `piso+4.5` en el resto.

⭐ **Y la comprobación que de verdad decide: transcribir el montaje y comparar contra el guion.**
Los avisos del verificador se pueden discutir; una palabra que no está en la transcripción, no está.
Es lo único que cazó las tres pérdidas del día 6 —*ayuda*, *mentiría* y el *«Es»* de *«Es normal»*—.
⚠️ Whisper escribe *asiática* por **ciática** y *no soy de hacer* por **no soy de acero**: eso es la
transcripción, no el audio. Por eso el subtítulo va siempre del guion escrito (`--guion`).

⚠️ **El arnés de `--medir` mentía, y costó media hora perseguir un fantasma** (12 sep 2026). Usaba
**una sola malla de mediapipe en modo VÍDEO** para el fotograma original y el procesado; como el
modo vídeo arrastra el seguimiento del cuadro anterior y ahí se le alternan originales y procesados
de instantes distintos, colocaba la boca donde ya no estaba. El informe decía que el blanqueamiento
**oscurecía** los dientes 47 puntos (117 → 70). Con una malla limpia por medición, el mismo fotograma
da **88.8 → 103.2**: aclara, como debe. Ya está corregido en el script. ⚠️ Y una **separación
negativa no es un fallo**: es la boca cerrada, y entonces se está midiendo el brillo del labio. El
retoque se juzga solo en los cuadros de boca abierta — se localizan barriendo la pieza y quedándose
con los de mayor separación.

⚠️ **Cuando la comparación contra el guion marca VARIAS palabras seguidas como faltantes, primero se transcribe ese tramo AISLADO** (14 sep 2026, día 8). Transcrito entero, el montaje de 57 s «perdió» *«Queremos cambiar las reglas del juego, simplificar la vida»*. Transcrito solo el tramo de 22 a 36 s, la frase estaba completa y en su lugar: el modelo, con audio largo, **se salta frases enteras**. Una palabra suelta que falta suele ser un corte; un bloque contiguo que falta suele ser la transcripción. Se verifica antes de reconstruir el corte.

⚠️ **En sala silenciosa, los avisos de «segmento sin voz» y de «cola negativa» del verificador de `armar-curado.py` pueden ser falsos** (mismo día). Con el piso de ruido en −74 dB y las pausas al nivel del piso, marcó ocho segmentos «sin voz» y cuatro colas negativas, y la transcripción aislada mostró todas las palabras en su sitio. Con ruido de centro comercial (día 6) esos mismos avisos sí eran reales. **La regla del día 6 se corrige así: un aviso con cola negativa nunca se descarta sin mirar, pero lo que decide es la transcripción del tramo, no el aviso.** ⏳ Pendiente: calibrar el verificador contra el piso de ruido de cada fuente.

⭐ **EL UMBRAL DE APERTURA VA POR ENCIMA DEL MURMULLO, no «unos dB sobre el piso»** (12 sep 2026, día 6).
Medido en el centro comercial: el murmullo de fondo se sienta en **+5 a +13 dB** sobre el piso de
ruido y la voz en **+20 a +36**. Con la apertura en `piso+10` las islas se abrían sobre ruido: entraron
**4.2 s sin una palabra** antes de «hoy empecé a sentirme mejor» y 2.1 s detrás de «de mis hijos», y
ese era el vacío que el Director oyó y marcó. **Apertura en `piso+18`**; el cierre sigue bajo (+4.5 a
+8, y +2.5 a +5 donde vive una átona). En sala silenciosa (día 8, piso −74 dB) el mismo esquema
funciona sin retoques. **Antes de fijar la apertura, mirar el histograma de energía de un tramo sin
voz**: el murmullo es el primer bulto por encima del piso.

### Cómo se arman los `segmentos` del `corte.json` — el detector de islas

⚠️ **Este detector NO vive en ningún archivo del repo**: se escribió en línea durante los días 6 y 8.
Aquí queda el algoritmo con los parámetros que funcionaron, para rehacerlo en minutos. ⏳ Llevarlo a
`armar-curado.py` como opción es decisión pendiente.

1. **Energía** del WAV del micrófono ya limpio (RNNoise, 16 kHz, mono) en ventanas de **10 ms**, en dB.
   **Piso** = percentil 15.
2. **Zonas por línea del guion**: se transcribe el micrófono con tiempos por palabra y se declara una
   zona `(inicio, fin, nota, cierre_dB)` por frase buena, descartando tomas repetidas. El cierre es
   **+8** por defecto y **+5** (o menos) en la zona de una átona.
3. **Islas con histéresis**: se abre cuando la energía pasa `piso+18`; se retrocede mientras siga sobre
   el cierre; se avanza mientras siga sobre el cierre **o** haya voz de apertura en los próximos
   **0.26 s** (salta respiraciones cortas). Islas de menos de 0.20 s se descartan.
4. **Unir** islas separadas por menos de **0.40 s** (se compara isla contra isla, ANTES de márgenes).
5. **Pausas internas**: dentro de cada isla, un tramo de **0.38 s o más** por debajo de `piso+8` se
   recorta dejando **0.16 s** (mitad a cada lado).
6. **Márgenes y sincronía**: `de = inicio − 0.04 + desfase`, `a = fin + 0.09 + desfase`, redondeado a
   centésimas. Con esos márgenes la pieza respira sin arrastrarse: con 0.54 s entre frases, el día 6
   tenía **20 s de silencio en 79**.
7. Se escribe `segmentos` y un `_descartado` con lo que se quitó y **por qué** (tomas repetidas,
   alucinaciones de Whisper sobre silencio, reglas del Director).

**La comprobación que decide**, siempre al final: transcribir el curado con faster-whisper
`large-v3` (`vad_filter=False`, `condition_on_previous_text=False`, `beam_size=5`) y buscar una
palabra llave de cada frase del guion. Si falta un bloque contiguo, transcribir ESE tramo aislado
antes de tocar el corte (ver arriba).

### Cerrar el día — rótulo, outro corto y entrega

La historia de Instagram y Facebook entra en **una sola tarjeta de 60 s**: apuntar a **59–59.5 s en
total**. El outro canónico dura 3.1 s; el **outro corto dura 1.42 s** y se arma quitándole el logo
congelado del medio (el logo está quieto, así que el recorte no se nota):

```bash
cd scripts/dankoe-video; W=<carpeta de trabajo del día>
ffmpeg -y -v error -i motion/out/outro.mp4 -t 0.83 -c:v libx264 -crf 16 -pix_fmt yuv420p -r 24 -an $W/o_a.mp4
ffmpeg -y -v error -ss 2.46 -i motion/out/outro.mp4 -c:v libx264 -crf 16 -pix_fmt yuv420p -r 24 -an $W/o_b.mp4
printf "file '%s'\nfile '%s'\n" $W/o_a.mp4 $W/o_b.mp4 > $W/lista.txt
ffmpeg -y -v error -f concat -safe 0 -i $W/lista.txt -c copy $W/outro_mudo.mp4
ffmpeg -y -v error -i motion/out/outro.mp4 -vn -af "atrim=0:0.83,asetpts=N/SR/TB" -c:a pcm_s16le $W/oa_a.wav
ffmpeg -y -v error -i motion/out/outro.mp4 -vn -af "atrim=2.46,asetpts=N/SR/TB" -c:a pcm_s16le $W/oa_b.wav
ffmpeg -y -v error -i $W/oa_a.wav -i $W/oa_b.wav -filter_complex "[0:a][1:a]concat=n=2:v=0:a=1[a]" -map "[a]" $W/outro_audio.wav
ffmpeg -y -v error -i $W/outro_mudo.mp4 -i $W/outro_audio.wav -c:v copy -c:a aac -b:a 192k -shortest $W/outro_corto.mp4
```

Con la píldora corrida **sin `--outro`** (deja `<nombre>-listo.mp4` en `Mi unidad/videos/reto-90/salida`),
el rótulo entra con fundido durante 3.8 s y después se concatena el outro corto:

```bash
captions/.venv/bin/python rotulo_dia.py $W/rotulo.png "LUNES · DÍA 8"
ffmpeg -y -v error -i "$V/<nombre>-listo.mp4" -loop 1 -t 3.8 -i $W/rotulo.png -filter_complex \
  "[1:v]format=rgba,fade=t=in:st=0:d=0.45:alpha=1,fade=t=out:st=3.1:d=0.7:alpha=1[l];[0:v][l]overlay=0:0:enable='lt(t,3.8)'[v]" \
  -map "[v]" -map 0:a -c:v libx264 -preset slow -crf 18 -pix_fmt yuv420p -r 24 -c:a copy $W/cuerpo.mp4
ffmpeg -y -v error -i $W/cuerpo.mp4 -i $W/outro_corto.mp4 -filter_complex \
  "[0:v]scale=1080:1920,fps=24,setsar=1,format=yuv420p[v0];[1:v]scale=1080:1920,fps=24,setsar=1,format=yuv420p[v1];[0:a]aformat=fltp:48000:stereo[a0];[1:a]aformat=fltp:48000:stereo,loudnorm=I=-14:TP=-1.5:LRA=11[a1];[v0][a0][v1][a1]concat=n=2:v=1:a=1[v][a]" \
  -map "[v]" -map "[a]" -c:v libx264 -preset slow -crf 18 -pix_fmt yuv420p -r 24 -c:a aac -b:a 192k -movflags +faststart \
  ~/Downloads/reels-equipo/<MMDD>/entrega/reto-diaN-historia.mp4
```

Y se copia la entrega a `Mi unidad/videos/reto-90/salida/`. Se comprueba duración (`ffprobe`),
sonoridad (`ebur128`, alrededor de −14 LUFS) y tres fotogramas: el rótulo, el medio y el outro.

⛔ **CADA PASO SE COMPRUEBA POR SU SALIDA, no por el ✅ de un `grep`** (12 sep 2026). Una edición de
la documentación interna de `blanquear_dientes.py` dejó una cadena sin cerrar; el script murió con
`SyntaxError`, el `grep "✅"` que filtraba su salida escondió el error, y `pildora.py` procesó el
`retocado.mov` **de la corrida anterior**: salió una entrega sin el corte nuevo. Desde entonces:
filtrar con `grep -E "✅|Error|Traceback"`, confirmar que el archivo de salida es **más nuevo** que el
de entrada, y después de tocar un `.py` correr `python -m py_compile` antes de usarlo.

⚠️ **El retoque va en el paso 2 y no en otro sitio.** Antes del LUT la cara está sin grano ni
viñeta, que es donde mediapipe la encuentra mejor y donde el bilateral no pelea con la atmósfera;
después de los subtítulos sería peor todavía, porque el suavizado los tocaría.

El `corte.json` declara los clips con su **desfase de sincronía** y los segmentos que se usan, en
tiempo de video (el formato está en la cabecera del script). Un ejemplo real y comentado, con lo
descartado y por qué: [`~/Downloads/reels-equipo/0910/corte-dia4.json`].

**Las cuatro cosas que hace, y que a mano se equivocan.** Las cuatro salieron de fallas medidas el
10 sep 2026 en el reel del día 4, grabado en un centro comercial:

1. **Limpia el micrófono con `arnndn` (RNNoise), no con `afftdn`.** Con ruido de sala continuo
   RNNoise bajó el fondo **26 dB** y dejó la voz intacta; `afftdn` bajaba 4. El modelo vive en
   `rnnoise/sh.rnnn`.
2. ⚠️ **Normaliza el archivo ENTERO y en dos pasadas, ANTES de aplicar el desfase.** El orden no es
   cosmético: al normalizar cada tramo ya desplazado, `loudnorm` de una pasada es adaptativo y cada
   uno queda distinto. Medido: el segundo tramo del clip 1 quedó **16 dB por debajo** y esa frase
   «casi no se escuchaba».
   ⚠️ **Y la normalización es con GANANCIA FIJA + limitador, no con `loudnorm`** (15 sep 2026, día 9).
   El micrófono grabó a −42 LUFS; llevarlo a −16 pide +26 dB, el pico rebasa el techo y `loudnorm`
   **abandona el modo lineal sin avisar** y pasa al dinámico, que arranca con una rampa: las seis
   primeras frases salieron 12 dB abajo (−39 → −26 → −14 en 20 s) y el verificador solo lo marcó a
   medias. Ya está corregido en el script. **Se detecta midiendo el nivel por segmento del curado**,
   no la sonoridad global.
3. ⚠️ **Un mismo clip puede necesitar DOS desfases.** El micrófono DJI dio un **salto de 1.17 s** a
   mitad del clip 1 —−214 ms antes de una pausa, +956 ms después—. Se declara dos veces y se corta
   en esa pausa. **Por eso el desfase se mide con ventanas cortas a lo largo del clip, nunca con una
   sola correlación global**: la global cayó en el valor de la segunda mitad y dejó la primera
   corrida más de un segundo.
4. **Corta en frontera de cuadro.** `trim` corta el video al cuadro y el audio al instante exacto;
   con varios segmentos el error se SUMA. Medido: seis islas dejaron el video **222 ms** por delante
   del audio, y en pantalla eso son los labios fuera de sincronía.

⚠️ **En sala silenciosa, el clip va con `"rnnoise": false`** (18 nov 2026, día 73). Con el piso en −73 dB, RNNoise no tiene ruido que quitar y le bajó **11 dB** a una frase dicha suave, contra 4–6 dB al resto: el Director no la oyó. Antes de armar, compare el nivel de cada frase en el original y en el limpio. Si el piso de la toma está por debajo de −65 dB, no se limpia.

⚠️ **`pildora.py` revisa que la mezcla no salga corta** (mismo día). El `loudnorm` dinámico de la voz, puesto antes del `asplit` del sidechain, soltaba sus últimos ~3 s al cerrar, cuando `amix` ya había terminado. La v1 del día 73 perdió «le dejo el enlace para escribirle por WhatsApp» sin un solo aviso. Hoy la voz entra con ganancia fija y el script avisa si el audio dura menos que el video. **Antes de entregar, compare la duración del audio con la del video (`ffprobe`), no solo la sonoridad global**: −14 LUFS no delata 3 s de silencio al final.

⚠️ **Con un contraluz que se levanta mucho en color, el blanqueamiento va muy por debajo de lo habitual** (24 nov 2026, día 79). El retoque corre antes del color, y una curva que lleva la cara de luma 26 a ~80 multiplica también el aclarado de los dientes: a `--fuerza 0.35` el Director lo vio «exagerado» y quedó en **0.04**. Se juzga sobre el fotograma ya graduado, nunca sobre el retocado en bruto.

⚠️ **El 23 nov 2026 una limpieza de disco borró los binarios más pesados de `captions/.venv`** (`cv2.abi3.so`, mediapipe, onnxruntime, llvmlite) y el Playwright de `graficas/captura.js`, sin tocar los `dist-info`: `pip list` los muestra instalados y fallan al importar («recursion is detected during loading of cv2»). Se reinstalan en su misma versión con `pip install --force-reinstall --no-deps <paquete>==<versión>`. Para las gráficas sirve el Chrome del sistema con `playwright-core` (`chromium.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' })`).

⭐ **Una pausa más larga donde la toma no tiene silencio de sobra: `"lento": f` en el segmento** (18 nov 2026, día 73). Se declara un segmento que cubra SOLO el silencio entre dos frases y se estira f veces (video `setpts`, audio `atempo`). Con tomas a 120 fps, 1.75× se ve fluido y evita meter un tramo ajeno (dos cortes en menos de un segundo parpadean). ⛔ Nunca sobre voz.

**Y verifica antes de que usted publique.** Al terminar avisa de tres cosas: una frase que suene más
de 6 dB por debajo de las demás, un corte que deje menos de 0.25 s tras la última palabra (se oye
truncada), y video y audio de distinto largo. Si marca algo, se corrige antes de entregar.

## Píldoras diarias — la receta LIGERA (`pildora.py`, sep 2026)

Para el reto de los 90 días hay un video por día y no se puede curar cada uno a mano. `pildora.py`
hace sola la parte mecánica, de archivo crudo a reel publicable:

```bash
captions/.venv/bin/python pildora.py <entrada.mp4> [--lut] [--sin-musica] [--outro] [--guion <texto.txt>]
```

transcribe (faster-whisper) → alinea por forzado (`captions/align.py`, los tiempos de whisper no
son fiables) → recorta las pausas largas y arma el montaje por islas → subtítulos karaoke →
**gap-gating** (mata los chirridos de silla ENTRE frases, nunca denoise sobre la voz) → marca de
agua y atmósfera → música → `loudnorm` a −14 LUFS. `--lut` aplica el D-Log M de la Osmo — y se
aplica **aunque el archivo diga que no es de la Osmo**: la app de DJI reenvuelve y le deja la firma
del teléfono; la prueba es aplicar el LUT y medir la saturación, no leer el metadato.

⚠️ **Con un cielo grande detrás, `--sin-halo`** (8 nov 2026, balcón a contraluz): la halation toma los altos
por encima de 0.70, los desenfoca y los mezcla en screen; con el cielo ocupando un tercio del cuadro esa nube de luz
se mete en el pelo y lava los negros de toda la toma. Con `--sin-halo` quedan la viñeta y el grano. Y si la toma
necesita calentarse, la temperatura no va global: calentar solo fuera del cielo con `maskedmerge` por luminancia
(cadena en `~/Downloads/reels-equipo/1108/work/cadena-ads.sh`), porque el 4400 K global vuelve el cielo crema.

⭐ **Si la música «no se siente», no se sube: se atenúa menos — `--duck-suave`** (1 dic 2026, día 86). Con el
sidechain de siempre (ratio 12) la cama queda ~10 dB bajo la voz mientras se habla y solo asoma en las pausas; el
Director pidió +10 % y +15 % y siguió sin oírla, porque 1 dB no mueve nada contra 9 dB de atenuación. `--duck-suave`
(umbral 0.08 · ratio 2.5 · ataque 40 · suelta 600) la deja ~5 dB bajo la voz, sin bombeo, y la transcripción sigue
completa. Se mide la cama atenuada bajo un tramo de habla, no la sonoridad global: la final queda en −14 LUFS igual.

⭐ **El nivel aprobado de la música en los reels de voz IA es 0,18, fijo** (13 dic 2026, Director: «ese es el volumen
correcto, la música se siente pero no opaca la voz principal»). Con la voz a −14 LUFS, la cama queda en ≈ −27 LUFS. Se
probó en «Dos cosas»: 0,40 → 0,32 → 0,24 → 0,18. El mismo día: **«que el volumen no suba y baje»**. La causa era el
`loudnorm` de una pasada sobre la voz: es un control automático que la sube y la baja mientras avanza, y aun así dejaba
hasta 5 dB entre frases. La voz ahora se iguala frase por frase (`nivelar_reel.igualar`, como la Presentación v34) y se
lleva a −14 LUFS con una sola ganancia fija. Encima, un limitador de 2 ms solo sobre la voz y antes de la mezcla. Lo
hace `captions/work/audio_reel_ia.py <carpeta> <nombre> <versión>`, que rehace solo el audio y copia el video
(`-c:v copy`). Con él salieron las `-ia-v3` de los seis reels. Un reel nuevo arranca así. El piano de suspenso del
inicio de la Presentación (≈ −23 LUFS bajo la voz) está bien, según el Director. La Presentación v35 y la usa-v7 llevan la misma cama
(≈ −27 LUFS, fija, sin sidechain) desde «Nosotros creemos…»; el piano, con su sidechain, quedó igual.

⚠️ **El número del día va en LETRAS en el `--guion`** («ochenta y seis»): el alineador MMS no lee cifras y «86» corrió
toda la alineación. `pildora.py` lo devuelve en cifras al subtítulo (lista `FUSION`, del 86 al 90). Y **con gráficas en
la franja de abajo, los subtítulos suben con `--sub-y 0.60`** (por defecto 0.76) → `graficas/README.md`, día 86.

⚠️ **Fuente a 48 fps con `color` por clip: `fps=24000/1001` al final de la cadena de color** (día 86). Sin eso, la
conversión sobre la unión de los segmentos metió dos cuadros de más (video 83 ms más largo que el audio).

⚠️ **Con ruido de fondo, el subtítulo hay que dárselo escrito: `--guion <texto.txt>`.** Se salta a
whisper y la alineación forzada solo resuelve tiempos, así que en pantalla salen las palabras del
guion y no las que el modelo creyó oír. El día 4 se grabó en un centro comercial y whisper escribió
*«seguimos **arruinando** el equipo»*, *«y **crean** devolverle»*, y se comió *«me mueve»* de la
pregunta de apertura — cuatro errores que se habrían quemado en pantalla. ⚠️ El texto debe ser lo
que **se oye en el archivo de entrada**, no el guion aprobado completo: si al curar se descartó una
toma, su texto no va, y si el Director improvisó, manda lo improvisado.

**NO hace** curaduría de tomas ni arco musical con pivot — para
eso está el pipeline completo de arriba. Los guiones aprobados y su registro por día viven en
`public/contexto/produccion/guiones/reels/aprobados/`.

**El vigilante** (`watcher-pildoras.sh` + `~/Library/LaunchAgents/com.creatuactivo.pildoras.plist`,
envuelto en `~/Applications/PildorasCTA.app`): mira `Mi unidad/videos/reto-90/entrada` en Drive
cada minuto y deja el resultado en `…/salida`; un `.txt` con el mismo nombre del video lleva
instrucciones. ⛔ **Bloqueado hasta que el Director le dé Acceso completo al disco a
`PildorasCTA.app`**: macOS (TCC) no deja que un agente de launchd lea `~/Library/CloudStorage`, y
falla en silencio —`exit 0`, log vacío—. Hoy el script avisa con notificación en vez de callarse.
Mientras tanto la entrada es manual: `~/Downloads/reels-equipo/`.
