/**
 * Copyright © 2026 CreaTuActivo.com
 *
 * La tarjeta de la Presentación (16 dic 2026, Director): la que sale al compartir
 * /{slug}/presentacion en WhatsApp o Facebook. 1200×630, JPG, en español y en portugués.
 *
 * Mismo estilo y misma luz que las del catálogo (componer-tarjetas-catalogo-pais.mjs).
 * En el celular van las tres piezas como en los reels: fábrica, conversación y ruta.
 * ⛔ Sin el orbe dorado: el Director lo retiró, los reels ya no lo usan.
 *
 * ⚠️ Todo lo que importa va en el cuadrado del centro (x 285–915): WhatsApp recorta
 * la tarjeta casi en cuadrado.
 * ⚠️ Si cambia, lleva nombre nuevo aquí y en src/app/servilleta/og.ts.
 *
 * node scripts/componer-tarjetas-presentacion.mjs [--a carpeta]
 */
import sharp from 'sharp';
import { execFileSync } from 'child_process';
import { mkdtempSync, writeFileSync, rmSync } from 'fs';
import { tmpdir } from 'os';
import { fileURLToPath, pathToFileURL } from 'url';
import { dirname, join } from 'path';

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), '..');
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const i = process.argv.indexOf('--a');
const destino = i >= 0 ? process.argv[i + 1] : join(RAIZ, 'public/images/servilleta');
const fuente = pathToFileURL(join(RAIZ, 'src/app/hablador/[slug]/pdf/Inter-SemiBold.ttf')).href;

const TARJETAS = {
  'tarjeta-presentacion-es-v1.jpg': ['Ser dueño', 'de un sistema de distribución<br>que cabe en su celular'],
  'tarjeta-presentacion-pt-v1.jpg': ['Ser dono', 'de um sistema de distribuição<br>que cabe no seu celular'],
};

const tmp = mkdtempSync(join(tmpdir(), 'tarjetas-'));
try {
  for (const [archivo, [dueno, resto]] of Object.entries(TARJETAS)) {
    const html = `<!doctype html><meta charset="utf-8"><style>
@font-face{font-family:I;font-weight:600;src:url("${fuente}")}
*{margin:0;box-sizing:border-box}body{width:1200px;height:630px;background:#000;overflow:hidden;position:relative;font-family:I,sans-serif;text-align:center;-webkit-font-smoothing:antialiased}
.luz{position:absolute;inset:0;background:radial-gradient(ellipse 400px 230px at 600px 430px,rgba(255,214,140,.16),transparent),radial-gradient(ellipse 640px 350px at 600px 445px,rgba(212,158,70,.54),rgba(212,158,70,.41) 35%,rgba(212,158,70,.20) 65%,rgba(212,158,70,.05) 87%,transparent)}
.tel{position:absolute;left:484px;top:318px;width:232px;height:500px;border-radius:40px;background:linear-gradient(160deg,#8d8f96,#3b3d43 30%,#25262a 70%,#6d6f76);box-shadow:0 24px 70px rgba(0,0,0,.65)}
.pan{position:absolute;inset:3px;border-radius:37px;background:#000;padding:8px}
.ver{width:100%;height:100%;border-radius:30px;background:linear-gradient(180deg,#1d1f25,#101216 320px);padding-top:38px}
.isla{position:absolute;left:50%;top:18px;width:62px;height:17px;margin-left:-31px;border-radius:9px;background:#000}
.pz{width:150px;height:76px;margin:0 auto 10px;border-radius:17px;border:1.5px solid rgba(197,160,89,.5);background:rgba(197,160,89,.10);display:flex;align-items:center;justify-content:center;color:#E9CF98}
p{position:absolute;left:0;right:0}
.c{top:44px;font-size:21px;font-weight:600;letter-spacing:.16em;text-transform:uppercase;color:#C5A059}
.a{top:78px;font-size:100px;line-height:1.1;font-weight:600;letter-spacing:-.035em;color:#C5A059}
.b{top:198px;font-size:38px;line-height:1.22;font-weight:600;letter-spacing:-.02em;color:#F5F5F7}
</style><div class=luz></div><div class=tel><div class=pan><div class=ver><div class=pz><svg xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-factory" aria-hidden="true"><path d="M12 16h.01"></path><path d="M16 16h.01"></path><path d="M3 19a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V8.5a.5.5 0 0 0-.769-.422l-4.462 2.844A.5.5 0 0 1 15 10.5v-2a.5.5 0 0 0-.769-.422L9.77 10.922A.5.5 0 0 1 9 10.5V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2z"></path><path d="M8 16h.01"></path></svg></div><div class=pz><svg xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-message-square-text" aria-hidden="true"><path d="M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z"></path><path d="M7 11h10"></path><path d="M7 15h6"></path><path d="M7 7h8"></path></svg></div><div class=pz><svg xmlns="http://www.w3.org/2000/svg" width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-route" aria-hidden="true"><circle cx="6" cy="19" r="3"></circle><path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"></path><circle cx="18" cy="5" r="3"></circle></svg></div></div><div class=isla></div></div></div><p class=c>CreaTuActivo</p><p class=a>${dueno}</p><p class=b>${resto}</p>`;
    const pagina = join(tmp, 'tarjeta.html'), png = join(tmp, 'tarjeta.png');
    writeFileSync(pagina, html);
    execFileSync(CHROME, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--allow-file-access-from-files', `--user-data-dir=${join(tmp, 'perfil')}`,
      '--force-device-scale-factor=2', '--window-size=1200,630', '--virtual-time-budget=3000', `--screenshot=${png}`, pathToFileURL(pagina).href], { stdio: 'ignore' });
    await sharp(png).resize(1200, 630).jpeg({ quality: 88 }).toFile(join(destino, archivo));
    console.log(`✅ ${archivo}`);
  }
} finally {
  rmSync(tmp, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
}
