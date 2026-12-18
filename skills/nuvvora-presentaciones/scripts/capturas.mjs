// Saca una captura de cada diapositiva, en computadora y en celular, y avisa si la página tiró errores.
// Sirve para revisar la presentación antes de enviarla.
//
// Uso: node scripts/capturas.mjs presentacion.html [carpeta-de-salida]
// Necesita Playwright (require('playwright')). Si no está instalado, revisar la presentación abriéndola en el navegador.
import { createRequire } from 'node:module';
import { mkdirSync } from 'node:fs';
import { resolve, basename } from 'node:path';
import { pathToFileURL } from 'node:url';

const require = createRequire(import.meta.url);
let playwright;
try { playwright = require('playwright'); } catch {
  try { playwright = require(require.resolve('playwright', { paths: [process.cwd(), '/usr/lib/node_modules', '/usr/local/lib/node_modules'] })); }
  catch { console.error('No encuentro Playwright. Abrí el HTML en el navegador para revisarlo.'); process.exit(2); }
}

const archivo = resolve(process.argv[2] || '');
const salida = resolve(process.argv[3] || 'capturas');
mkdirSync(salida, { recursive: true });
const url = pathToFileURL(archivo).href;
const nombre = basename(archivo, '.html');
const tamaños = [
  { id: 'compu', viewport: { width: 1440, height: 900 } },
  { id: 'celular', viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }
];

const navegador = await playwright.chromium.launch();
let problemas = 0;
for (const t of tamaños) {
  const ctx = await navegador.newContext({ viewport: t.viewport, deviceScaleFactor: 1, isMobile: !!t.isMobile, hasTouch: !!t.hasTouch, reducedMotion: 'reduce' });
  const pag = await ctx.newPage();
  pag.on('pageerror', e => { problemas++; console.log(`[${t.id}] Error de script: ${e.message}`); });
  pag.on('console', m => { if (m.type() === 'error') { problemas++; console.log(`[${t.id}] Consola: ${m.text()}`); } });
  await pag.goto(url, { waitUntil: 'load' });
  await pag.waitForTimeout(600);
  const total = await pag.$$eval('.diapo', d => d.length);
  for (let i = 0; i < total; i++) {
    await pag.evaluate(i => { const m = document.getElementById('mazo'); m.scrollTo({ left: i * m.clientWidth, behavior: 'auto' }); }, i);
    await pag.waitForTimeout(450);
    // Avisos de cosas que se salen de su lugar.
    const info = await pag.evaluate(i => {
      const d = document.querySelectorAll('.diapo')[i];
      const r = { desborde: d.scrollHeight > d.clientHeight + 4, errores: d.querySelectorAll('.aviso-error').length, horizontal: document.documentElement.scrollWidth > innerWidth + 1 };
      return r;
    }, i);
    if (info.errores) { problemas++; console.log(`[${t.id}] Diapositiva ${i + 1}: tiene un error de datos visible.`); }
    if (info.desborde && t.id === 'compu') console.log(`[${t.id}] Diapositiva ${i + 1}: el contenido no entra en la pantalla y hay que bajar (revisar si es mucho texto).`);
    await pag.screenshot({ path: `${salida}/${nombre}-${t.id}-${String(i + 1).padStart(2, '0')}.png` });
  }
  console.log(`[${t.id}] ${total} capturas en ${salida}`);
  await ctx.close();
}
await navegador.close();
console.log(problemas ? `Atención: ${problemas} problema(s).` : 'Sin errores.');
