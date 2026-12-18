/**
 * Copyright © 2026 CreaTuActivo.com
 *
 * La tarjeta del catálogo de CADA país (16 dic 2026, Director): la que sale al
 * compartir /productos/{slug}?pais=… en WhatsApp o Facebook. 1200×630, JPG.
 *
 * Estilo de los habladores (/hablador/{slug}): negro, la ceja en oro, el título en
 * Inter y los productos reales con luz cálida detrás. El título es el PAÍS: es lo
 * que distingue una tarjeta de otra en el teléfono. ⛔ Sin la taza en la mesa de las
 * anteriores: el Director la vio ficticia, «hecha con IA».
 *
 * ⚠️ Todo lo que importa va en el cuadrado del centro (x 285–915): WhatsApp recorta
 * la tarjeta casi en cuadrado.
 * ⚠️ Si una cambia, lleva nombre nuevo aquí y en src/app/productos/og.ts.
 *
 * Dibuja con el Chrome del Mac, por la fuente (public/fonts, sin instalarla).
 *
 * node scripts/componer-tarjetas-catalogo-pais.mjs [--a carpeta] [co us …]
 */
import sharp from 'sharp';
import { execFileSync } from 'child_process';
import { mkdtempSync, writeFileSync, statSync, rmSync } from 'fs';
import { tmpdir } from 'os';
import { fileURLToPath, pathToFileURL } from 'url';
import { dirname, join } from 'path';

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), '..');
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const BASE = 566;            // donde apoyan los productos

// Cada pieza: foto, alto en px, centro en x (entre sí: el grupo se centra solo) y z (1 = el protagonista, delante).
const PAISES = {
  co: { archivo: 'tarjeta-catalogo-co-v3.jpg', ceja: 'Catálogo Gano Excel', pais: 'Colombia', carpeta: '_set/limpios',
    piezas: [['gano-schokoladde', 150, 432, 0], ['capsulas-ganoderma', 215, 790, 0], ['ganocafe-3-en-1', 350, 612, 1]] },
  us: { archivo: 'tarjeta-catalogo-us-v2.jpg', ceja: 'Catálogo Gano Excel', pais: 'Estados Unidos', carpeta: 'usa',
    piezas: [['schokolade', 285, 425, 0], ['ganoderma', 270, 800, 0], ['3-in-1', 350, 612, 1]] },
  bo: { archivo: 'tarjeta-catalogo-bo-v2.jpg', ceja: 'Catálogo Gano iTouch', pais: 'Bolivia', carpeta: 'bolivia',
    piezas: [['chocolate', 125, 435, 0], ['capsulas-ganoderma', 225, 775, 0], ['cafe-3-en-1', 350, 608, 1]] },
  br: { archivo: 'tarjeta-catalogo-br-v2.jpg', ceja: 'Catálogo Gano Excel', pais: 'Brasil', carpeta: 'brasil',
    piezas: [['clasico', 280, 420, 0], ['chocolate', 270, 788, 0], ['3em1', 350, 604, 1]] },
  cl: { archivo: 'tarjeta-catalogo-cl-v2.jpg', ceja: 'Catálogo Gano iTouch', pais: 'Chile', carpeta: 'chile',
    piezas: [['shokorico', 215, 455, 0], ['champu-piel-brillo', 320, 862, 0], ['latterico', 225, 690, 1]] },
  pe: { archivo: 'tarjeta-catalogo-pe-v2.jpg', ceja: 'Catálogo Gano iTouch', pais: 'Perú', carpeta: 'peru',
    piezas: [['latterico', 180, 420, 0], ['champu-piel-brillo', 320, 770, 0], ['cafe-3-en-1', 350, 625, 1]] },
  ec: { archivo: 'tarjeta-catalogo-ec-v2.jpg', ceja: 'Catálogo Gano iTouch', pais: 'Ecuador', carpeta: 'ecuador',
    piezas: [['creal-spirulina', 170, 425, 0], ['capsulas-ganoderma', 225, 785, 0], ['cafe-3-en-1', 350, 615, 1]] },
  pa: { archivo: 'tarjeta-catalogo-pa-v2.jpg', ceja: 'Catálogo Gano iTouch', pais: 'Panamá', carpeta: 'panama',
    piezas: [['shokorico', 200, 430, 0], ['reskine', 265, 795, 0], ['cafe-3-en-1', 350, 618, 1]] },
  mx: { archivo: 'tarjeta-catalogo-mx-v1.jpg', ceja: 'Catálogo Gano Excel', pais: 'México', carpeta: 'mexico',
    piezas: [['schokolade', 285, 425, 0], ['ganosoap', 270, 800, 0], ['3-in-1', 350, 612, 1]] },
  sv: { archivo: 'tarjeta-catalogo-sv-v2.jpg', ceja: 'Catálogo Gano iTouch', pais: 'El Salvador', carpeta: 'el-salvador',
    piezas: [['ganocafe-clasico', 140, 445, 0], ['gano-schokoladde', 140, 778, 0], ['ganocafe-3-en-1', 350, 612, 1]] },
};

const args = process.argv.slice(2);
const i = args.indexOf('--a');
const destino = i >= 0 ? args.splice(i, 2)[1] : join(RAIZ, 'public/productos');
const lista = args.length ? args : Object.keys(PAISES);
const tmp = mkdtempSync(join(tmpdir(), 'tarjetas-'));
const fuente = (n) => pathToFileURL(join(RAIZ, 'src/app/hablador/[slug]/pdf', n)).href;

try {
  for (const cc of lista) {
    const p = PAISES[cc];
    if (!p) throw new Error(`País desconocido: ${cc}`);
    const fotos = [];
    for (const [id, alto, cx, z] of p.piezas) {
      const buf = await sharp(join(RAIZ, 'public/productos', p.carpeta, `${id}.png`)).trim().resize({ height: alto * 2 }).png().toBuffer();
      const { width } = await sharp(buf).metadata();
      fotos.push({ alto, z, izq: cx - width / 4, der: cx + width / 4, src: `data:image/png;base64,${buf.toString('base64')}` });
    }
    // El grupo entero queda en el eje del título.
    const izq = Math.min(...fotos.map((f) => f.izq)), der = Math.max(...fotos.map((f) => f.der));
    if (der - izq > 630) console.warn(`⚠️ ${cc}: el grupo mide ${Math.round(der - izq)} px y no cabe en el cuadrado de 630`);
    const corre = 600 - (izq + der) / 2;
    const productos = fotos.map((f) => `<img src="${f.src}" style="left:${f.izq + corre}px;top:${BASE - f.alto}px;height:${f.alto}px;z-index:${f.z + 1}">
        <img class="reflejo" src="${f.src}" style="left:${f.izq + corre}px;top:${BASE - 2}px;height:${f.alto}px">`).join('');
    const html = `<!doctype html><meta charset="utf-8"><style>
@font-face{font-family:I;font-weight:600;src:url("${fuente('Inter-SemiBold.ttf')}")}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;overflow:hidden;position:relative;background:#000;font-family:I;font-weight:600;text-align:center}
.luz{position:absolute;inset:0;background:radial-gradient(ellipse 400px 230px at 600px 370px,rgba(255,214,140,.16),rgba(255,214,140,0) 100%),radial-gradient(ellipse 640px 350px at 600px 385px,rgba(212,158,70,.54),rgba(212,158,70,.41) 35%,rgba(212,158,70,.20) 65%,rgba(212,158,70,.05) 87%,rgba(212,158,70,0) 100%)}
.piso{position:absolute;left:0;right:0;top:${BASE - 8}px;bottom:0;background:linear-gradient(rgba(0,0,0,.30),rgba(0,0,0,.82))}
.ceja{position:absolute;top:38px;width:100%;font-size:30px;letter-spacing:.01em;color:#C5A059}
.pais{position:absolute;top:78px;width:100%;font-size:80px;line-height:1.1;letter-spacing:-.03em;color:#F5F5F7}
img{position:absolute;filter:drop-shadow(0 6px 14px rgba(0,0,0,.55))}
.reflejo{transform:scaleY(-1);filter:none;opacity:.22;-webkit-mask-image:linear-gradient(to top,#000,transparent 18%)}
</style><div class="luz"></div><div class="piso"></div>${productos}<p class="ceja">${p.ceja}</p><p class="pais">${p.pais}</p>`;
    const pagina = join(tmp, `${cc}.html`), png = join(tmp, `${cc}.png`);
    writeFileSync(pagina, html);
    execFileSync(CHROME, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--allow-file-access-from-files', `--user-data-dir=${join(tmp, 'perfil')}`,
      '--force-device-scale-factor=2', '--window-size=1200,630', '--virtual-time-budget=3000', `--screenshot=${png}`, pathToFileURL(pagina).href], { stdio: 'ignore' });
    const salida = join(destino, p.archivo);
    await sharp(png).resize(1200, 630).jpeg({ quality: 86, mozjpeg: true }).toFile(salida);
    console.log(`✅ ${p.archivo}  ${(statSync(salida).size / 1024).toFixed(0)} KB`);
  }
} finally {
  rmSync(tmp, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
}
