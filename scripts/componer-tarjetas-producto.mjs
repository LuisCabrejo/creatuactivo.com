/**
 * Copyright © 2026 CreaTuActivo.com
 *
 * Compone la tarjeta de cada producto para el enlace directo
 * /productos/{slug}/{producto} (29 oct 2026): la que sale debajo del enlace en
 * WhatsApp, Facebook o una historia de Instagram. 1200×630, JPG.
 *
 * Es la foto real del producto (el recorte limpio de la vitrina,
 * public/productos/_set/limpios) sobre el crema de la tienda, con una sombra de
 * contacto para que no flote. Centrada: WhatsApp a veces recorta la vista previa
 * a un cuadrado del centro (x 285–915), y el producto cabe ahí.
 *
 * ⚠️ SIN TEXTO NI PRECIO, como la tarjeta del catálogo (componer-tarjeta-catalogo.mjs):
 * el nombre y la descripción viajan debajo de la imagen, y un precio viejo en
 * una imagen que circula no se puede retirar.
 *
 * Las promociones de Gano no llevan tarjeta: son temporales y no tienen enlace directo.
 * La versión del nombre sale de src/app/productos/og.ts.
 *
 * node scripts/componer-tarjetas-producto.mjs           (todas)
 * node scripts/componer-tarjetas-producto.mjs brasil    (solo las de una carpeta: usa, brasil, bolivia, chile, peru, ecuador, panama, mexico)
 */
import sharp from 'sharp';
import { readFileSync, readdirSync, mkdirSync, statSync, existsSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), '..');
const LIMPIOS = join(RAIZ, 'public/productos/_set/limpios');
const DESTINO = join(RAIZ, 'public/productos/tarjetas');
const W = 1200, H = 630;
const FONDO = { r: 0xF7, g: 0xF2, b: 0xEA };  // --t-fondo de la tienda
const ALTO = 470, ANCHO = 600;                // el producto, sin pasar de aquí
const BASE = 560;                             // donde apoya

function version() {
  const m = readFileSync(join(RAIZ, 'src/app/productos/og.ts'), 'utf8').match(/VERSION_TARJETAS_PRODUCTO = '(v\d+)'/);
  if (!m) throw new Error('No encontré VERSION_TARJETAS_PRODUCTO en src/app/productos/og.ts');
  return m[1];
}

// Los mismos archivos que usa imagenVitrina() en catalogo-datos.ts.
const fuentes = readdirSync(LIMPIOS).filter((f) => f.endsWith('.png')).map((f) => [f.replace(/\.png$/, ''), join(LIMPIOS, f), DESTINO]);
fuentes.push(['maquina-luvoco', join(RAIZ, 'public/productos/luvoco/luvoco55-1-1024x1024.png'), DESTINO]);
// Estados Unidos (27 nov 2026): las fotos de ganoexcel.us del catálogo de allá, en tarjetas/usa/.
const USA = join(RAIZ, 'public/productos/usa');
for (const f of readdirSync(USA).filter((f) => f.endsWith('.png'))) fuentes.push([f.replace(/\.png$/, ''), join(USA, f), join(DESTINO, 'usa')]);
// Brasil (5 dic 2026): las fotos de ganoexcel.com.br, en tarjetas/brasil/.
const BRASIL = join(RAIZ, 'public/productos/brasil');
for (const f of readdirSync(BRASIL).filter((f) => f.endsWith('.png'))) fuentes.push([f.replace(/\.png$/, ''), join(BRASIL, f), join(DESTINO, 'brasil')]);
// Bolivia (6 dic 2026): las fotos del back office de Gano iTouch Bolivia, en tarjetas/bolivia/.
const BOLIVIA = join(RAIZ, 'public/productos/bolivia');
for (const f of readdirSync(BOLIVIA).filter((f) => f.endsWith('.png'))) fuentes.push([f.replace(/\.png$/, ''), join(BOLIVIA, f), join(DESTINO, 'bolivia')]);
// Chile (7 dic 2026): las cajas de ganoitouch.cl y el cuidado personal, en tarjetas/chile/.
const CHILE = join(RAIZ, 'public/productos/chile');
for (const f of readdirSync(CHILE).filter((f) => f.endsWith('.png'))) fuentes.push([f.replace(/\.png$/, ''), join(CHILE, f), join(DESTINO, 'chile')]);
// Perú (12 dic 2026): las cajas de la línea PIOIR y el cuidado personal de Gano iTouch Perú, en tarjetas/peru/.
const PERU = join(RAIZ, 'public/productos/peru');
for (const f of readdirSync(PERU).filter((f) => f.endsWith('.png'))) fuentes.push([f.replace(/\.png$/, ''), join(PERU, f), join(DESTINO, 'peru')]);
// Ecuador (13 dic 2026): las cajas PIOIR, las mismas de Perú y Bolivia, en tarjetas/ecuador/.
const ECUADOR = join(RAIZ, 'public/productos/ecuador');
for (const f of readdirSync(ECUADOR).filter((f) => f.endsWith('.png'))) fuentes.push([f.replace(/\.png$/, ''), join(ECUADOR, f), join(DESTINO, 'ecuador')]);
// Panamá (13 dic 2026): las mismas cajas de Ecuador, en tarjetas/panama/.
const PANAMA = join(RAIZ, 'public/productos/panama');
for (const f of readdirSync(PANAMA).filter((f) => f.endsWith('.png'))) fuentes.push([f.replace(/\.png$/, ''), join(PANAMA, f), join(DESTINO, 'panama')]);
// México (17 dic 2026): las cajas de Estados Unidos, en tarjetas/mexico/.
const MEXICO = join(RAIZ, 'public/productos/mexico');
for (const f of readdirSync(MEXICO).filter((f) => f.endsWith('.png'))) fuentes.push([f.replace(/\.png$/, ''), join(MEXICO, f), join(DESTINO, 'mexico')]);
// El Salvador (17 dic 2026): las cajas de Gano Excel de Colombia, en tarjetas/el-salvador/.
const EL_SALVADOR = join(RAIZ, 'public/productos/el-salvador');
for (const f of readdirSync(EL_SALVADOR).filter((f) => f.endsWith('.png'))) fuentes.push([f.replace(/\.png$/, ''), join(EL_SALVADOR, f), join(DESTINO, 'el-salvador')]);

const v = version();
const solo = process.argv[2];

const elegidas = fuentes.filter(([, , d]) => !solo || d === join(DESTINO, solo));

for (const [id, archivo, destino] of elegidas) {
  mkdirSync(destino, { recursive: true });
  if (!existsSync(archivo)) throw new Error(`Falta la foto de ${id}: ${archivo}`);
  const producto = await sharp(archivo).trim().resize({ width: ANCHO, height: ALTO, fit: 'inside' }).png().toBuffer();
  const { width: pw, height: ph } = await sharp(producto).metadata();

  // La sombra: una elipse difusa bajo la base, un poco más ancha que el producto.
  const sw = Math.round(pw * 1.15), sh = 46;
  const sombra = await sharp(Buffer.from(
    `<svg width="${sw + 80}" height="${sh + 80}" xmlns="http://www.w3.org/2000/svg">
       <ellipse cx="${(sw + 80) / 2}" cy="${(sh + 80) / 2}" rx="${sw / 2}" ry="${sh / 2}" fill="rgb(70,50,30)" fill-opacity="0.22"/>
     </svg>`,
  )).blur(14).png().toBuffer();

  const salida = join(destino, `${id}-${v}.jpg`);
  await sharp({ create: { width: W, height: H, channels: 3, background: FONDO } })
    .composite([
      { input: sombra, left: Math.round(W / 2 - (sw + 80) / 2), top: Math.round(BASE - (sh + 80) / 2) },
      { input: producto, left: Math.round(W / 2 - pw / 2), top: BASE - ph },
    ])
    .jpeg({ quality: 84, mozjpeg: true })
    .toFile(salida);
  console.log(`✅ ${salida.replace(RAIZ + '/', '')}  ${(statSync(salida).size / 1024).toFixed(0)} KB`);
}
console.log(`\n${elegidas.length} tarjetas en public/productos/tarjetas/ (las de Estados Unidos y Brasil, en tarjetas/usa/ y tarjetas/brasil/)`);
