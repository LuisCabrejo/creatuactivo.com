/**
 * Copyright © 2026 CreaTuActivo.com
 *
 * Compone la tarjeta del catálogo de Bolivia (6 dic 2026): la que sale debajo de
 * /productos/{slug}?pais=bo en WhatsApp o Facebook. 1200×630, JPG.
 *
 * Las tres cajas PIOIR y los dos frascos de cápsulas (public/productos/bolivia), en fila sobre el
 * crema de la tienda, con su sombra de contacto, como las tarjetas de producto
 * (componer-tarjetas-producto.mjs). Sin texto ni precio. La de Colombia es una
 * foto de estilo de vida; Bolivia la tendrá cuando haya una de allá.
 *
 * ⚠️ Si cambia, lleva nombre nuevo (-v2…) aquí y en src/app/productos/og.ts.
 *
 * node scripts/componer-tarjeta-catalogo-bolivia.mjs
 */
import sharp from 'sharp';
import { statSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), '..');
const W = 1200, H = 630;
const FONDO = { r: 0xF7, g: 0xF2, b: 0xEA };  // --t-fondo de la tienda
const BASE = 540, HUECO = 28;
const SALIDA = join(RAIZ, 'public/productos/tarjeta-catalogo-bo-v1.jpg');

// Cada pieza con su tope: los frascos y la caja alta por alto, las dos cajas
// planas por ancho (con un tope de alto igual se veían diminutas).
const piezas = [
  ['capsulas-ganoderma', { height: 330 }],
  ['cafe-3-en-1', { height: 330 }],
  ['cafe-negro', { width: 230 }],
  ['chocolate', { width: 230 }],
  ['capsulas-excellium', { height: 330 }],
];
const imagenes = [];
for (const [id, tope] of piezas) {
  const buf = await sharp(join(RAIZ, `public/productos/bolivia/${id}.png`)).trim().resize({ ...tope, fit: 'inside' }).png().toBuffer();
  const { width, height } = await sharp(buf).metadata();
  imagenes.push({ buf, width, height });
}
const total = imagenes.reduce((s, im) => s + im.width, 0) + HUECO * (imagenes.length - 1);
let x = Math.round((W - total) / 2);
const capas = [];
for (const { buf, width: pw, height: ph } of imagenes) {
  const centro = x + pw / 2;
  const sw = Math.round(pw * 1.1), sh = 30;
  const sombra = await sharp(Buffer.from(
    `<svg width="${sw + 60}" height="${sh + 60}" xmlns="http://www.w3.org/2000/svg">
       <ellipse cx="${(sw + 60) / 2}" cy="${(sh + 60) / 2}" rx="${sw / 2}" ry="${sh / 2}" fill="rgb(70,50,30)" fill-opacity="0.22"/>
     </svg>`,
  )).blur(12).png().toBuffer();
  capas.push({ input: sombra, left: Math.round(centro - (sw + 60) / 2), top: Math.round(BASE - (sh + 60) / 2) });
  capas.push({ input: buf, left: x, top: BASE - ph });
  x += pw + HUECO;
}
if (total > W - 40) throw new Error(`No caben: ${total} px`);

await sharp({ create: { width: W, height: H, channels: 3, background: FONDO } })
  .composite(capas)
  .jpeg({ quality: 84, mozjpeg: true })
  .toFile(SALIDA);
console.log(`✅ ${SALIDA.replace(RAIZ + '/', '')}  ${(statSync(SALIDA).size / 1024).toFixed(0)} KB  (ancho ${total})`);
