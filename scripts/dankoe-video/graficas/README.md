# Gráficas de los reels del reto, en el estilo del deck

Mismo vocabulario que `src/app/servilleta/CicloPropiedad.tsx` y los íconos de `ELEMENTOS` en `src/app/servilleta/page.tsx`.

- **Figuras:** la figura humana es una persona («Usted», los clientes); el cubo crema es «Su empresa»; el cian es Queswa.
- **Estilo:** trazos de 1,5 en titanio sobre tarjetas `#15171C` con borde de vidrio; rótulos en Roboto Mono, en mayúsculas y espaciados; titulares en Inter 700 blanco.
- **El oro, una sola vez:** lo que se multiplica.

Cada escena es un HTML con `window.pintar(t)` y `window.DUR`; desde el día 77 las piezas comunes (íconos, tarjeta, cubo, fondo, fundido) viven en `comun.js`. Los tiempos salen del `stamps.json` de la píldora (alineación forzada), en segundos del cuerpo del video.

```bash
node captura.js $PWD/dia74-delegar.html /ruta/cuadros todo     # PNG con alfa, 24 fps
node captura.js $PWD/dia74-delegar.html /ruta/cuadros claves   # 9 cuadros para revisar
# se montan sobre el retocado ANTES de la píldora, así los subtítulos quedan encima:
ffmpeg -framerate 24000/1001 -i cuadros/%04d.png -c:v qtrle -pix_fmt argb grafica.mov
ffmpeg -i retocado-sin-graf.mov -i grafica.mov \
  -filter_complex "[1:v]format=rgba,setpts=PTS-STARTPTS+T0/TB[g];[0:v][g]overlay=0:0:eof_action=pass[v]" \
  -map "[v]" -map 0:a -c:v libx264 -crf 16 -pix_fmt yuv420p -c:a copy retocado.mov
```

`captura.js` usa el Playwright instalado (`require('playwright')`); si falta (la limpieza de disco del 23 nov 2026 lo borró), cae a `playwright-core` con el Chrome del sistema: `NODE_PATH=<node_modules con playwright-core> node captura.js …` (hay uno en la caché de npx: `find ~/.npm/_npx -maxdepth 3 -name playwright-core`).

- **Día 74 («Amapola»):** la empresa normal (usted hace todo: fabrica, atiende, despacha, mil cosas) se convierte en la empresa moderna (alguien fabrica, alguien atiende, una herramienta digital, y su empresa se multiplica de 1 a 2 y de 2 a 4).

⚠️ **Los cuadros sueltos se empaquetan antes en un `.mov` con alfa** (`qtrle`). Montados directo como secuencia de PNG dentro de un `filter_complex` con varias entradas, ffmpeg los leyó a 25 fps aunque llevaran `-framerate 24000/1001`: la escena del día 77 terminaba medio segundo antes, cortada en seco.

- **Día 77 («El Ranchero»):** cuatro escenas. `dia77-a-negocio` (el local, la cocina, las mesas, la gente; ¿hasta dónde llega?: tres cuadras, y otro restaurante) · `dia77-b-internet` (el local físico se tacha; en internet, toda Colombia y toda América; sin local, sin abrir y cerrar, 24 horas) · `dia77-c-creatuactivo` (la infraestructura arma su negocio, a su nombre; el cliente compra y cada vuelta deja un % sobre usted, el ciclo del deck; 16 países; en paralelo con lo que hace hoy) · `dia77-d-condiciones` (al menos una de tres; con «si tiene al menos una» se encienden por turno). Los tres elementos no se desglosan: el Director no los quiere en este video.

- **Día 79 («El tablero del rey»):** dos escenas. `dia79-a-tablero` (el tablero de 8×8 se llena con la leyenda; en «no había trigo suficiente» sale el total de las 64 casillas y se sostiene unos 4,6 s para que se alcance a leer) · `dia79-b-casilla-doce` (usted ayuda a dos → cada una hace lo mismo → casilla doce: doce casillas en rejilla de 4×3, nunca en triángulo, cada una un celular con su cuenta, y el 8.190 en oro). Sin pesos.

- **Día 86 (recta final) — formato nuevo: la gráfica en la FRANJA DE ABAJO, sobre el saco negro** (`dia86-comun.js`: panel y = 1205…1715 que se funde arriba y abajo, sin el fondo de pantalla completa). La cara sigue a la vista; los subtítulos suben con `pildora.py --sub-y 0.60`. Cuatro escenas: `dia86-a-tres-piezas` (GUÍA · TECNOLOGÍA · ALIANZAS llegan apagadas con cada «sin» y en «nació» encajan en el emblema) · `dia86-b-mapa` (América en puntos con fronteras reales, Natural Earth 110m → `dia86-mapa-datos.js`; cada país en oro al nombrarlo, Brasil late en titanio «en preparación») · `dia86-c-recta-final` (90 casillas, llenas hasta la 86 en oro) · `dia86-d-satisfaccion` (JORNADA · EQUIPO · PUERTAS · TECNOLOGÍA, esta en cian con ondas). El cierre va sin gráfica, a propósito.

- **Reels con Luis a cámara (1 dic 2026), en el formato del día 86** (`reels-luis-comun.js`: íconos que faltaban —caja, casa, fábrica, nómina, recibo, escudo, camión, chat—, la figura humana con rótulo y la ficha de texto). Los tiempos son de la transcripción del curado, en segundos del cuerpo; la cadena está en `~/Downloads/reels-equipo/1201/cadena-reels-luis.sh`. «¿Hasta dónde llega su negocio?», cuatro escenas: `siguen-a-panaderia` (el radio de unas cuadras; el cliente camina, compra, y al mudarse sale del radio y el hilo se corta) · `siguen-b-las-que-siguen` (la 1.ª venta en titanio; la 2.ª a la 5.ª en oro) · `siguen-c-mapa` (la malla del día 86: su ciudad, y después los 12 de los 16 países que la malla alcanza; «un solo fabricante», «16 países de América», «Gano Excel») · `siguen-d-a-su-nombre` (usted y el cliente unidos por un hilo que no se corta aunque se mude; el % de la primera compra en titanio, el de las que siguen en oro). «Lo que nadie ve del dueño de negocio», seis: `dueno-a-pato` (arriba quieto, abajo las patas no paran) · `dueno-b-cargas` (proveedores, nómina, impuestos, garantías; se mecen en «tambalear») · `dueno-c-domingo` (la semana; el domingo de descanso se tacha en «ahora no») · `dueno-d-delega` (un fabricante de más de 30 años: fábrica, nómina, logística, y la caja que llega a la casa del cliente) · `dueno-e-queswa` (Queswa en cian, «en línea», «aunque usted no esté») · `dueno-f-a-su-nombre` (tres clientes a su nombre; con «porcentaje», un % en oro de cada uno hasta usted). El cierre va sin gráfica.
