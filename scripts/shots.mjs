// Captures d'aperçu à la taille de l'écran (accueil + une fiche) dans verification/previews/.
// Usage : npm run shots [-- http://localhost:4321]
import { chromium } from 'playwright-core';
import { mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const BASE = (process.argv[2] ?? 'http://localhost:4321').replace(/\/$/, '');
const OUT = fileURLToPath(new URL('../verification/previews/', import.meta.url));
await mkdir(OUT, { recursive: true });

let browser;
for (const channel of ['msedge', 'chrome']) { try { browser = await chromium.launch({ channel }); break; } catch { /* suivant */ } }
if (!browser) throw new Error('Edge ou Chrome requis');

const vps = [{ n: 'bureau', w: 1440, h: 900 }, { n: 'tablette', w: 768, h: 1024 }, { n: 'mobile', w: 360, h: 780 }];
const stops = [
  ['01-hero', '/', 0],
  ['02-projets', '/', '#projets'],
  ['03-carte-2', '/', '#dom-ai-engineering'],
  ['04-carte-3', '/', '#dom-optimisation'],
  ['05-experience', '/', '#experience'],
  ['06-contact', '/', '#contact'],
  ['07-fiche', '/projets/intention-achat-ecommerce/', 0],
  ['08-fiche-visuel', '/projets/intention-achat-ecommerce/', '#h-visuel'],
];
for (const vp of vps) {
  const ctx = await browser.newContext({ viewport: { width: vp.w, height: vp.h }, locale: 'fr-FR' });
  const page = await ctx.newPage();
  for (const [name, path, anchor] of stops) {
    await page.goto(BASE + path, { waitUntil: 'networkidle' });
    if (anchor) {
      await page.evaluate((a) => { const el = document.querySelector(a); if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 80, behavior: 'instant' }); }, anchor);
    }
    await page.waitForTimeout(1500);
    await page.screenshot({ path: `${OUT}${vp.n}-${name}.png` });
  }
  await ctx.close();
}
await browser.close();
console.log('Aperçus écrits dans', OUT);
