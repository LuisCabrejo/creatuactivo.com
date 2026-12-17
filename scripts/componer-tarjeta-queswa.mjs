/**
 * Copyright © 2026 CreaTuActivo.com
 *
 * La tarjeta de Queswa (16 dic 2026, Director): la que sale al compartir
 * /{slug}/queswa, /acceso y los enlaces de los cuatro videos (/como-funciona, /estrategia,
 * /como-entra-el-dinero, /que-debo-hacer-yo). 1200×630, JPG. Reemplaza la de los pares
 * (Taxis → Uber…). Mismo estilo y misma luz que componer-tarjetas-presentacion.mjs.
 *
 * ⚠️ Todo lo que importa va en el cuadrado del centro (x 285–915): WhatsApp recorta
 * la tarjeta casi en cuadrado.
 * ⚠️ Si cambia, lleva nombre nuevo aquí y en OG_QUESWA (src/app/[slug]/[destino]/page.tsx).
 *
 * node scripts/componer-tarjeta-queswa.mjs [--a carpeta]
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
const destino = i >= 0 ? process.argv[i + 1] : join(RAIZ, 'public/images/queswa');
const fuente = pathToFileURL(join(RAIZ, 'src/app/hablador/[slug]/pdf/Inter-SemiBold.ttf')).href;

const ARCHIVO = 'tarjeta-queswa-v1.jpg';

const tmp = mkdtempSync(join(tmpdir(), 'tarjetas-'));
try {
  const html = `<!doctype html><meta charset=utf-8><style>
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
.tel{left:435px;width:330px;top:314px;border-radius:48px}.pan{border-radius:45px}.ver{border-radius:37px;padding:46px 16px 0;text-align:left}
.cab{display:flex;align-items:center;gap:10px;color:#F5F5F7;font-size:21px;font-weight:600;padding:0 2px 12px;border-bottom:1px solid rgba(255,255,255,.1);margin-bottom:14px}.cab svg{width:34px;height:34px}
.g{font-size:18.5px;line-height:1.28;font-weight:600;padding:10px 14px;white-space:nowrap;border-radius:19px;width:fit-content}
.u{margin:0 0 11px auto;background:#C5A059;color:#14110a;border-bottom-right-radius:6px}.q{background:#2a2d35;color:#F5F5F7;border-bottom-left-radius:6px}</style><div class=luz></div><div class=tel><div class=pan><div class=ver><div class=cab><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><g fill="none" stroke="#C5A059" stroke-width="36"><circle cx="256" cy="256" r="222"/></g><g fill="none" stroke="#C5A059" stroke-width="28"><circle cx="256" cy="256" r="148"/></g><polygon points="256,156 343,206 343,306 256,356 169,306 169,206" fill="#C5A059"/></svg>Queswa</div><div class="g u">¿Cómo funciona?</div><div class="g q">Usted comparte su enlace.<br>Yo atiendo a quien llega.</div></div><div class=isla></div></div></div><p class=c>CreaTuActivo</p><p class=a>Queswa</p><p class=b>le explica y le responde<br>a cualquier hora</p>`;
  const pagina = join(tmp, 'tarjeta.html'), png = join(tmp, 'tarjeta.png');
  writeFileSync(pagina, html);
  execFileSync(CHROME, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--allow-file-access-from-files', `--user-data-dir=${join(tmp, 'perfil')}`,
    '--force-device-scale-factor=2', '--window-size=1200,630', '--virtual-time-budget=3000', `--screenshot=${png}`, pathToFileURL(pagina).href], { stdio: 'ignore' });
  await sharp(png).resize(1200, 630).jpeg({ quality: 88 }).toFile(join(destino, ARCHIVO));
  console.log(`✅ ${ARCHIVO}`);
} finally {
  rmSync(tmp, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
}
