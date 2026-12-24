// Renders every plate (build.mjs) dark and light to .github/images/plate-<name>-<theme>.png.
//   node .github/brand/plates/render.mjs [name ...]
// A plate with a screenshot that did not load stops instead of writing a PNG.
import { chromium } from 'playwright';
import { readdirSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { join } from 'node:path';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = join(here, '..', '..', 'images');
const only = process.argv.slice(2);
const names = readdirSync(here).filter(f => f.endsWith('.html')).map(f => f.slice(0, -5))
  .filter(n => !only.length || only.includes(n));

const browser = await chromium.launch({ channel: 'chrome' }).catch(() => chromium.launch());
for (const name of names) {
  for (const theme of ['dark', 'light']) {
    const page = await browser.newPage({ viewport: { width: 1920, height: 1000 }, deviceScaleFactor: 1.5 });
    await page.goto(pathToFileURL(join(here, `${name}.html`)).href);
    await page.evaluate(t => { document.documentElement.dataset.theme = t; }, theme);
    await page.evaluate(() => document.fonts.ready);
    await page.waitForFunction(() => [...document.images].every(i => i.complete));
    const r = await page.evaluate(() => ({ broken: [...document.images].filter(i => !i.naturalWidth).map(i => i.getAttribute('src')), total: document.images.length }));
    if (!r.total || r.broken.length) throw new Error(`${name}: did not load ${r.broken.join(', ')}`);
    const file = join(out, `plate-${name}-${theme}.png`);
    await page.locator('main').screenshot({ path: file });
    console.log(`plate-${name}-${theme}.png  (${r.total} screenshots)`);
    await page.close();
  }
}
await browser.close();
