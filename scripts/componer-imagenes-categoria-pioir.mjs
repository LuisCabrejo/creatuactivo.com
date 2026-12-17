/**
 * Copyright © 2026 CreaTuActivo.com
 *
 * Las imágenes de las líneas del producto para PERÚ, ECUADOR y PANAMÁ (13 dic 2026),
 * para la Presentación servilleta de cada país (CATEGORIAS_PE / _EC / _PA en
 * src/app/servilleta/page.tsx). Hermana de `componer-imagenes-categoria-chile.mjs`:
 * misma placa, mismo título, misma firma, 1080×1080, para que se lean como la misma
 * serie. Los tres países comparten las cajas PIOIR, Luvoco y RESkINE.
 *
 * LAS FOTOS son las del catálogo de cada país (`public/productos/{pais}/{id}.png`):
 * foto real del producto, nunca generada.
 *
 * LAS LÍNEAS: las del catálogo de cada país (LINEAS_PE, LINEAS_EC y LINEAS_PA en
 * src/app/productos/catalogo-*.ts). En Panamá sin el Rooibos: hoy no se consigue
 * (Director, 13 dic 2026) y queda fuera de lo que comparte el socio. Con el Gano Plus
 * (13 dic 2026), su línea de cereal y cápsulas lleva cinco y pasa a `-v2`.
 *
 * ⚠️ LA IMAGEN NO LLEVA PRECIO NI PROMESA: solo el nombre de la línea y cuántos
 * productos son. Una imagen que cambia lleva nombre nuevo (el service worker la
 * sirve cache-first): de ahí el `-v1`.
 *
 * node scripts/componer-imagenes-categoria-pioir.mjs peru|ecuador|panama
 */
import sharp from 'sharp';
import { mkdirSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const PAIS = process.argv[2];
const RAIZ = join(dirname(fileURLToPath(import.meta.url)), '..');
const PLACA = join(RAIZ, 'public/productos/_set/placa-1080.png');
const ORIGEN = join(RAIZ, `public/productos/${PAIS}`);
const DESTINO = join(RAIZ, `public/productos/compuestas/${PAIS}`);
const VERSION = 'v1';

const W = 1080;
const MESA = 735; // línea de la mesa en la placa (la misma de Colombia)

/** El café de los tres: atrás las cajas acostadas, adelante las paradas. */
const CAFE_5 = {
  slug: 'categoria-cafe', titulo: 'Café y chocolate',
  filas: [
    { sube: 170, gap: 18, productos: [['cafe-negro', 150, 300], ['chocolate', 150, 300]] },
    { sube: 0, gap: 16, productos: [['mocharico', 230, 290], ['cafe-3-en-1', 330, 220], ['latterico', 230, 290]] },
  ],
};
const CAFE_6 = {
  slug: 'categoria-cafe', titulo: 'Café y chocolate',
  filas: [
    { sube: 170, gap: 18, productos: [['cafe-negro', 140, 290], ['chocolate', 140, 290], ['shokorico', 180, 230]] },
    { sube: 0, gap: 16, productos: [['mocharico', 230, 290], ['cafe-3-en-1', 330, 220], ['latterico', 230, 290]] },
  ],
};
const LUVOCO = {
  slug: 'categoria-luvoco', titulo: 'Café en cápsula Luvoco',
  filas: [{ sube: 0, gap: 40, productos: [['luvoco-suave', 380, 200], ['luvoco-medio', 380, 200], ['luvoco-fuerte', 380, 200]] }],
};
/** Ecuador suma la máquina (16 dic 2026): las tres cajas y, a la derecha, la cafetera.
 *  El cuarto dato la baja: su foto trae una sombra tenue debajo y sin él flota sobre la mesa. */
const LUVOCO_EC = {
  slug: 'categoria-luvoco', titulo: 'Espresso Luvoco', version: 'v2',
  filas: [{ sube: 0, gap: 34, productos: [['luvoco-suave', 360, 190], ['luvoco-medio', 360, 190], ['luvoco-fuerte', 360, 190], ['maquina-luvoco', 440, 260, 17]] }],
};
const CEREAL_CAPSULAS = {
  slug: 'categoria-cereal-capsulas', titulo: 'Cereal, colágeno y cápsulas',
  filas: [
    { sube: 0, gap: 20, productos: [['creal-spirulina', 230, 300], ['capsulas-ganoderma', 330, 180], ['capsulas-excellium', 330, 180], ['reskine', 260, 220]] },
  ],
};

/** Panamá suma el Gano Plus (13 dic 2026): la caja al centro, las cápsulas a los lados. */
const CEREAL_CAPSULAS_PA = {
  slug: 'categoria-cereal-capsulas', titulo: 'Cereal, colágeno y cápsulas', version: 'v2',
  filas: [
    { sube: 0, gap: 14, productos: [['creal-spirulina', 210, 190], ['capsulas-ganoderma', 280, 140], ['gano-plus', 250, 300], ['capsulas-excellium', 280, 140], ['reskine', 230, 180]] },
  ],
};

const PAISES = {
  peru: {
    total: 12,
    familias: [
      CAFE_5,
      {
        slug: 'categoria-bebidas', titulo: 'Rooibos, cereal y colágeno',
        filas: [{ sube: 0, gap: 24, productos: [['rooibos', 230, 330], ['reskine', 340, 210], ['creal-spirulina', 230, 330]] }],
      },
      {
        slug: 'categoria-cuidado-personal', titulo: 'Cuidado personal',
        filas: [{ sube: 0, gap: 20, productos: [['kibnabalu-crema-dental', 150, 320], ['champu-piel-brillo', 420, 110], ['acondicionador-piel-brillo', 420, 110], ['exfoliante-piel-brillo', 420, 110]] }],
      },
    ],
  },
  ecuador: {
    total: 17,
    familias: [
      CAFE_6,
      CEREAL_CAPSULAS,
      LUVOCO_EC,
      {
        slug: 'categoria-cuidado-personal', titulo: 'Cuidado personal',
        filas: [{ sube: 0, gap: 30, productos: [['jabon-transparente', 220, 330], ['acondicionador-piel-brillo', 440, 115], ['exfoliante-piel-brillo', 440, 115]] }],
      },
    ],
  },
  panama: {
    total: 14,
    familias: [CAFE_6, CEREAL_CAPSULAS_PA, LUVOCO],
  },
};

if (!PAISES[PAIS]) { console.error('Uso: node scripts/componer-imagenes-categoria-pioir.mjs peru|ecuador|panama'); process.exit(1); }
const FAMILIAS = PAISES[PAIS].familias;

const xml = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

async function cargar(slug, alto, ancho = 620) {
  const buf = await sharp(join(ORIGEN, `${slug}.png`)).trim().resize({ width: ancho, height: alto, fit: 'inside' }).png().toBuffer();
  const { width, height } = await sharp(buf).metadata();
  return { buf, width, height };
}

async function reflejoDe(img, tope) {
  const grad = Buffer.from(
    `<svg width="${img.width}" height="${img.height}" xmlns="http://www.w3.org/2000/svg"><defs>`
    + '<linearGradient id="f" x1="0" y1="0" x2="0" y2="1">'
    + '<stop offset="0%" stop-color="#fff" stop-opacity="0.28"/>'
    + '<stop offset="35%" stop-color="#fff" stop-opacity="0.03"/>'
    + '<stop offset="100%" stop-color="#fff" stop-opacity="0"/>'
    + `</linearGradient></defs><rect width="${img.width}" height="${img.height}" fill="url(#f)"/></svg>`);
  const completo = await sharp(img.buf).flip().composite([{ input: grad, blend: 'dest-in' }]).png().toBuffer();
  return sharp(completo).extract({ left: 0, top: 0, width: img.width, height: Math.min(img.height, tope) }).png().toBuffer();
}

/** Orden de pintado de una fila: de los bordes hacia el centro, para que el del medio quede entero. */
function ordenCentro(n) {
  const centro = (n - 1) / 2;
  return [...Array(n).keys()].sort((a, b) => Math.abs(b - centro) - Math.abs(a - centro));
}

async function componer(fam) {
  const capas = [];
  const ultima = fam.filas.length - 1;
  for (let r = 0; r < fam.filas.length; r++) {
    const fila = fam.filas[r];
    const base = MESA - fila.sube;
    const imgs = await Promise.all(fila.productos.map(([slug, alto, ancho]) => cargar(slug, alto, ancho)));
    const bajas = fila.productos.map((p) => p[3] || 0);
    const desde = 60, hasta = W - 60, n = imgs.length;
    const total = imgs.reduce((a, i) => a + i.width, 0);
    const gap = n > 1 ? Math.min(fila.gap, (hasta - desde - total) / (n - 1)) : 0;
    let cursor = desde + (hasta - desde - (total + gap * (n - 1))) / 2;
    const pos = imgs.map((img, i) => { const x = Math.round(cursor); cursor += img.width + gap; return { img, x, y: base - img.height + bajas[i], baja: bajas[i] }; });
    console.log(`    ${fam.slug} fila ${r + 1}: ancho ${Math.round(total + gap * (n - 1))} sobre ${hasta - desde}`);
    const orden = ordenCentro(n);
    if (r === ultima) {
      for (const i of orden) capas.push({ input: await reflejoDe(pos[i].img, 1080 - base - 2), left: pos[i].x, top: base + 2 - pos[i].baja });
    }
    for (const i of orden) capas.push({ input: pos[i].img.buf, left: pos[i].x, top: pos[i].y });
  }

  const n = fam.filas.reduce((a, f) => a + f.productos.length, 0);
  const subtitulo = `${n} productos`;
  const titulo = Buffer.from(
    `<svg width="${W}" height="1080" xmlns="http://www.w3.org/2000/svg">`
    + `<text x="${W / 2}" y="140" text-anchor="middle" font-family="Playfair Display, Georgia, serif" `
    + `font-size="66" fill="#C5A059" letter-spacing="1">${xml(fam.titulo)}</text>`
    + `<line x1="${W / 2 - 60}" y1="172" x2="${W / 2 + 60}" y2="172" stroke="#C5A059" stroke-width="2" opacity="0.55"/>`
    + `<text x="${W / 2}" y="212" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="22" `
    + `letter-spacing="3" fill="#94A3B8" fill-opacity="0.85">${xml(subtitulo.toUpperCase())}</text>`
    + '</svg>');
  const isotipo = await sharp(join(RAIZ, 'public/images/logotipo.png'))
    .resize({ height: 46, fit: 'inside' })
    .composite([{ input: Buffer.from('<svg width="46" height="46"><rect width="46" height="46" fill="#fff" fill-opacity="0.62"/></svg>'), blend: 'dest-in' }])
    .png().toBuffer();
  const { width: iw } = await sharp(isotipo).metadata();
  const firma = Buffer.from(
    `<svg width="${W}" height="1080" xmlns="http://www.w3.org/2000/svg">`
    + `<text x="${72 + iw + 14}" y="1017" font-family="Helvetica, Arial, sans-serif" font-size="21" `
    + 'font-weight="600" letter-spacing="2.6" fill="#C5A059" fill-opacity="0.72">CREATUACTIVO.COM</text>'
    + `<text x="${W - 72}" y="1017" text-anchor="end" font-family="Helvetica, Arial, sans-serif" font-size="19" `
    + 'letter-spacing="2.2" fill="#94A3B8" fill-opacity="0.62">QUESWA.APP AI</text>'
    + '</svg>');

  const archivo = `${fam.slug}-${fam.version || VERSION}.jpg`;
  await sharp(PLACA)
    .composite([...capas, { input: titulo, left: 0, top: 0 }, { input: isotipo, left: 72, top: 976 }, { input: firma, left: 0, top: 0 }])
    .jpeg({ quality: 88, mozjpeg: true })
    .toFile(join(DESTINO, archivo));
  return { archivo, subtitulo };
}

mkdirSync(DESTINO, { recursive: true });
const total = FAMILIAS.reduce((a, f) => a + f.filas.reduce((b, r) => b + r.productos.length, 0), 0);
if (total !== PAISES[PAIS].total) { console.error(`✗ Son ${total} productos; la Presentación de ${PAIS} muestra ${PAISES[PAIS].total}.`); process.exit(1); }
console.log(`🎨 Componiendo las líneas de ${PAIS}…\n`);
for (const f of FAMILIAS) {
  const { archivo, subtitulo } = await componer(f);
  console.log(`  ✓ compuestas/${PAIS}/${archivo}  ${f.titulo} — ${subtitulo}`);
}
