// Vérification automatisée : rendu à 360 / 768 / 1440 px, débordements, menu, filtres, clavier, liens internes, erreurs console.
// Usage : npm run verify [-- http://localhost:4321]   (le serveur doit tourner ; Microsoft Edge ou Chrome requis)
import { chromium } from 'playwright-core';
import { mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const BASE = (process.argv[2] ?? 'http://localhost:4321').replace(/\/$/, '');
const OUT = fileURLToPath(new URL('../verification/screens/', import.meta.url));
await mkdir(OUT, { recursive: true });

const widths = [
  { name: 'mobile-360', width: 360, height: 780 },
  { name: 'tablette-768', width: 768, height: 1024 },
  { name: 'bureau-1440', width: 1440, height: 900 },
];
const pages = [
  '/', '/projets/intention-achat-ecommerce/', '/projets/risque-defaut-credit/', '/projets/segmentation-visage-unet/',
  '/projets/flotte-vehicules-autonomes/', '/projets/comportements-collectifs-netlogo/', '/projets/calculatrice-priorites/',
];

const results = [];
const ok = (name, pass, detail = '') => { results.push({ name, pass, detail }); console.log(`${pass ? 'OK  ' : 'FAIL'} ${name}${detail ? ' — ' + detail : ''}`); };

let browser;
for (const channel of ['msedge', 'chrome']) {
  try { browser = await chromium.launch({ channel }); console.log(`Navigateur : ${channel}`); break; } catch { /* essai suivant */ }
}
if (!browser) { console.error('Aucun navigateur Chromium (Edge/Chrome) trouvé.'); process.exit(2); }

for (const vp of widths) {
  const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height }, deviceScaleFactor: 1, locale: 'fr-FR' });
  const page = await ctx.newPage();
  const errors = [];
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', (e) => errors.push(String(e)));
  page.on('requestfailed', (r) => errors.push(`requête échouée : ${r.url()}`));

  for (const path of pages) {
    errors.length = 0;
    const resp = await page.goto(BASE + path, { waitUntil: 'networkidle' });
    ok(`[${vp.name}] ${path} répond 200`, resp?.status() === 200, String(resp?.status()));

    // Faire défiler pour déclencher les apparitions, puis revenir en haut.
    const h = await page.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < h; y += Math.round(vp.height * 0.7)) { await page.evaluate((v) => window.scrollTo(0, v), y); await page.waitForTimeout(60); }
    await page.waitForTimeout(1200);
    await page.evaluate(() => window.scrollTo(0, 0));

    const m = await page.evaluate(() => ({
      sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth,
      h1: document.querySelectorAll('h1').length,
      hidden: [...document.querySelectorAll('.reveal:not(.in)')].length,
      wide: [...document.querySelectorAll('body *')].filter((e) => { const r = e.getBoundingClientRect(); return r.right > document.documentElement.clientWidth + 1 && r.width > 0 && getComputedStyle(e).position !== 'fixed' && !e.closest('.table-wrap'); }).slice(0, 3).map((e) => e.tagName + '.' + e.className),
    }));
    ok(`[${vp.name}] ${path} sans débordement horizontal`, m.sw <= m.cw, `scrollWidth ${m.sw} / ${m.cw}${m.wide.length ? ' ; ' + m.wide.join(', ') : ''}`);
    ok(`[${vp.name}] ${path} un seul H1`, m.h1 === 1, String(m.h1));
    ok(`[${vp.name}] ${path} contenus révélés`, m.hidden === 0, `${m.hidden} masqués`);
    ok(`[${vp.name}] ${path} sans erreur console`, errors.length === 0, errors.slice(0, 2).join(' | '));

    const file = `${OUT}${vp.name}${path === '/' ? '-accueil' : '-' + path.replace(/\//g, '_').replace(/^_|_$/g, '')}.png`;
    await page.screenshot({ path: file, fullPage: true });
  }

  // Accueil : tests interactifs
  await page.goto(BASE + '/', { waitUntil: 'networkidle' });

  // Lien d'évitement : première tabulation
  await page.keyboard.press('Tab');
  const skip = await page.evaluate(() => document.activeElement?.className);
  ok(`[${vp.name}] premier Tab = lien d'évitement`, String(skip).includes('skip-link'), String(skip));
  await page.keyboard.press('Enter');
  const target = await page.evaluate(() => document.activeElement?.id);
  ok(`[${vp.name}] lien d'évitement mène au contenu`, target === 'contenu', String(target));

  // Menu mobile
  if (vp.width <= 860) {
    const toggle = page.locator('[data-menu-toggle]');
    ok(`[${vp.name}] bouton de menu visible`, await toggle.isVisible());
    ok(`[${vp.name}] menu fermé au départ`, !(await page.locator('[data-nav]').isVisible()));
    await toggle.click();
    ok(`[${vp.name}] menu s'ouvre (aria-expanded)`, (await toggle.getAttribute('aria-expanded')) === 'true' && (await page.locator('[data-nav]').isVisible()));
    await page.keyboard.press('Escape');
    ok(`[${vp.name}] Échap ferme le menu`, (await toggle.getAttribute('aria-expanded')) === 'false');
    await toggle.click();
    await page.locator('[data-nav] a', { hasText: 'Expérience' }).click();
    await page.waitForTimeout(500);
    ok(`[${vp.name}] lien du menu ferme le menu et navigue`, !(await page.locator('[data-nav]').isVisible()) && page.url().endsWith('#experience'));
    await page.screenshot({ path: `${OUT}${vp.name}-menu.png` });
  } else {
    ok(`[${vp.name}] navigation inline visible`, await page.locator('[data-nav]').isVisible() && !(await page.locator('[data-menu-toggle]').isVisible()));
  }

  // Filtres
  await page.goto(BASE + '/#projets', { waitUntil: 'networkidle' });
  const order = await page.$$eval('.card', (els) => els.map((e) => e.dataset.project));
  ok(`[${vp.name}] ordre des 6 projets`, JSON.stringify(order) === JSON.stringify(['intention-achat-ecommerce', 'risque-defaut-credit', 'segmentation-visage-unet', 'flotte-vehicules-autonomes', 'comportements-collectifs-netlogo', 'calculatrice-priorites']), order.join(','));
  ok(`[${vp.name}] « Tous » actif au départ`, (await page.locator('[data-filter="all"]').getAttribute('aria-pressed')) === 'true');
  const filters = await page.$$eval('[data-filter]', (els) => els.map((e) => e.dataset.filter));
  for (const f of filters) {
    await page.locator(`[data-filter="${f}"]`).click();
    const vis = await page.$$eval('.domain', (els) => els.filter((e) => !e.hidden).map((e) => e.dataset.domain));
    const expected = f === 'all' ? 5 : 1;
    ok(`[${vp.name}] filtre ${f}`, vis.length === expected && (f === 'all' || vis[0] === f), vis.join(','));
  }
  await page.locator('[data-filter="all"]').click();

  // Lien de carte et retour
  await page.locator('.card').first().locator('.btn--text').click();
  await page.waitForURL('**/projets/intention-achat-ecommerce/');
  await page.locator('.back-link').first().click();
  await page.waitForURL('**/#projets');
  ok(`[${vp.name}] carte → détail → retour à la liste`, page.url().endsWith('/#projets'));

  // Valeurs des barres : largeur calculée cohérente
  await page.goto(BASE + '/', { waitUntil: 'networkidle' });
  await page.locator('.hero-chart').scrollIntoViewIfNeeded();
  await page.waitForTimeout(1800);
  const bars = await page.$$eval('.hero-chart .bar-row', (rows) => rows.map((r) => {
    const t = r.querySelector('.bar-track').getBoundingClientRect().width;
    const f = r.querySelector('.bar-fill').getBoundingClientRect().width;
    return { v: r.querySelector('.bar-value').textContent.trim(), pct: Math.round((f / t) * 100) };
  }));
  const expectedPct = [90, 51, 82, 67];
  ok(`[${vp.name}] barres du comparatif proportionnelles aux valeurs`, bars.length === 4 && bars.every((b, i) => Math.abs(b.pct - expectedPct[i]) <= 1), JSON.stringify(bars));

  // Liens internes de l'accueil
  const hrefs = await page.$$eval('a[href^="/"]', (as) => [...new Set(as.map((a) => a.getAttribute('href').split('#')[0]))]);
  let bad = [];
  for (const h of hrefs) { const r = await page.request.get(BASE + h); if (r.status() !== 200) bad.push(`${h}:${r.status()}`); }
  ok(`[${vp.name}] liens internes de l'accueil valides`, bad.length === 0, `${hrefs.length} liens ; ${bad.join(', ')}`);
  await ctx.close();
}


// Mode « sans JavaScript » : le contenu reste lisible
{
  const ctx = await browser.newContext({ viewport: { width: 360, height: 780 }, javaScriptEnabled: false });
  const page = await ctx.newPage();
  await page.goto(BASE + '/', { waitUntil: 'networkidle' });
  const r = await page.evaluate(() => ({
    nav: getComputedStyle(document.querySelector('[data-nav]')).display !== 'none',
    cards: document.querySelectorAll('.card').length,
    op: getComputedStyle(document.querySelector('.card-visual')).opacity,
    filters: document.querySelector('[data-filters]').hidden,
  }));
  ok('Sans JavaScript : navigation, cartes et visuels visibles', r.nav && r.cards === 6 && r.op === '1' && r.filters === true, JSON.stringify(r));
  await ctx.close();
}

// Mouvement réduit
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  await page.goto(BASE + '/', { waitUntil: 'networkidle' });
  const r = await page.evaluate(() => ({ unrevealed: document.querySelectorAll('.reveal:not(.in)').length, tr: getComputedStyle(document.querySelector('.bar-fill')).transitionDuration }));
  ok('Mouvement réduit : tout visible, sans transition', r.unrevealed === 0 && /^0s(, 0s)*$/.test(r.tr), JSON.stringify(r));
  await ctx.close();
}

await browser.close();
const failed = results.filter((r) => !r.pass);
console.log(`\n${results.length - failed.length}/${results.length} contrôles réussis.`);
if (failed.length) { console.log('Échecs :'); failed.forEach((f) => console.log(' -', f.name, f.detail)); process.exit(1); }
