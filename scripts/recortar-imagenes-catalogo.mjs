/**
 * Recorta el margen vacío de las fotos del catálogo de cada país (16 dic 2026).
 *
 * POR QUÉ: la tarjeta pinta la foto con `object-fit: contain` y un 14 % de aire
 * (estilos-tienda.ts). Colombia usa fotos recortadas al borde del producto
 * (`public/productos/_set/limpios/`), y ese es el tamaño bueno. Las de Gano iTouch
 * (Perú, Chile, Ecuador, Panamá, Bolivia) llegan en lienzos de 800×800 con un 10 %
 * de margen transparente, y las cápsulas y el Luvoco con un 30 %: sumado al aire de
 * la tarjeta, el producto se veía pequeño.
 *
 * Recorta solo el fondo transparente (nunca la foto) y deja el archivo en su sitio.
 * Correrlo otra vez no cambia nada. Imprime el desplazamiento de cada recorte: si un
 * guion toma una foto con coordenadas fijas (componer-fondo-hablador.mjs, `recorte`),
 * hay que restarle ese desplazamiento.
 *
 * node scripts/recortar-imagenes-catalogo.mjs [--dry] [carpeta…]
 *   sin carpetas: peru chile ecuador panama bolivia usa brasil
 */
import sharp from 'sharp';
import { readdirSync, writeFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const dry = args.includes('--dry');
const carpetas = args.filter((a) => !a.startsWith('--'));
const PAISES = carpetas.length ? carpetas : ['peru', 'chile', 'ecuador', 'panama', 'bolivia', 'usa', 'brasil'];

/** La caja del contenido: píxeles con algo de opacidad (alfa > 8). */
async function cajaVisible(ruta) {
  const { data, info } = await sharp(ruta).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width: w, height: h } = info;
  let x0 = w, y0 = h, x1 = -1, y1 = -1;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      if (data[(y * w + x) * 4 + 3] > 8) {
        if (x < x0) x0 = x; if (x > x1) x1 = x;
        if (y < y0) y0 = y; if (y > y1) y1 = y;
      }
    }
  }
  return { w, h, left: x0, top: y0, width: x1 - x0 + 1, height: y1 - y0 + 1 };
}

let cambiadas = 0;
for (const pais of PAISES) {
  const dir = join(RAIZ, 'public/productos', pais);
  for (const f of readdirSync(dir).filter((n) => n.endsWith('.png'))) {
    const ruta = join(dir, f);
    const c = await cajaVisible(ruta);
    if (c.width <= 0) continue;
    if (c.left === 0 && c.top === 0 && c.width === c.w && c.height === c.h) continue;
    console.log(`✂️  ${pais}/${f}  ${c.w}×${c.h} → ${c.width}×${c.height}  (desplazamiento left ${c.left}, top ${c.top})`);
    cambiadas++;
    if (dry) continue;
    const buf = await sharp(ruta)
      .extract({ left: c.left, top: c.top, width: c.width, height: c.height })
      .png({ compressionLevel: 9 })
      .toBuffer();
    writeFileSync(ruta, buf);
  }
}
console.log(cambiadas ? `✅ ${cambiadas} ${dry ? 'por recortar' : 'recortadas'}` : '✅ Nada que recortar');
