/**
 * Copyright © 2026 CreaTuActivo.com
 *
 * Compone la tarjeta del catálogo de Brasil (5 dic 2026): la que sale debajo de
 * /productos/{slug}?pais=br en WhatsApp o Facebook. 1200×630, JPG.
 *
 * Las cuatro cajas de la línea trufada (public/productos/brasil), en fila sobre el
 * crema de la tienda, con su sombra de contacto, como las tarjetas de producto
 * (componer-tarjetas-producto.mjs). Sin texto ni precio. La de Colombia es una
 * foto de estilo de vida; Brasil la tendrá cuando haya una de allá.
 *
 * ⚠️ Si cambia, lleva nombre nuevo (-v2…) aquí y en src/app/productos/og.ts.
 *
 * node scripts/componer-tarjeta-catalogo-brasil.mjs
 */
import sharp from 'sharp';
import { statSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), '..');
const W = 1200, H = 630;
const FONDO = { r: 0xF7, g: 0xF2, b: 0xEA };  // --t-fondo de la tienda
const ALTO = 400, ANCHO = 250, BASE = 540, PASO = 270;
const SALIDA = join(RAIZ, 'public/productos/tarjeta-catalogo-br-v1.jpg');

const capas = [];
const ids = ['3em1', 'clasico', 'latte', 'chocolate'];
for (const [i, id] of ids.entries()) {
  const producto = await sharp(join(RAIZ, `public/productos/brasil/${id}.png`)).trim().resize({ width: ANCHO, height: ALTO, fit: 'inside' }).png().toBuffer();
  const { width: pw, height: ph } = await sharp(producto).metadata();
  const centro = Math.round(W / 2 + (i - (ids.length - 1) / 2) * PASO);
  const sw = Math.round(pw * 1.1), sh = 34;
  const sombra = await sharp(Buffer.from(
    `<svg width="${sw + 60}" height="${sh + 60}" xmlns="http://www.w3.org/2000/svg">
       <ellipse cx="${(sw + 60) / 2}" cy="${(sh + 60) / 2}" rx="${sw / 2}" ry="${sh / 2}" fill="rgb(70,50,30)" fill-opacity="0.22"/>
     </svg>`,
  )).blur(12).png().toBuffer();
  capas.push({ input: sombra, left: Math.round(centro - (sw + 60) / 2), top: Math.round(BASE - (sh + 60) / 2) });
  capas.push({ input: producto, left: Math.round(centro - pw / 2), top: BASE - ph });
}

await sharp({ create: { width: W, height: H, channels: 3, background: FONDO } })
  .composite(capas)
  .jpeg({ quality: 84, mozjpeg: true })
  .toFile(SALIDA);
console.log(`✅ ${SALIDA.replace(RAIZ + '/', '')}  ${(statSync(SALIDA).size / 1024).toFixed(0)} KB`);
