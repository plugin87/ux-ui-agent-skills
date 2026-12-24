// Renders cover.html to the README cover PNGs (1920x1000, dark and light) and
// xias-social.png (1280x640), and refreshes .github/images/hero.png, the <img> fallback. Run from the repo root:
//   node .github/brand/cover/render.mjs [source.html] [--out <dir>]
// The source defaults to cover.html; --out writes the PNGs elsewhere for a
// comparison without touching the committed covers.
import { chromium } from 'playwright';
import { copyFileSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { join } from 'node:path';

const here = fileURLToPath(new URL('.', import.meta.url));
const args = process.argv.slice(2);
const outAt = args.indexOf('--out');
const outDir = outAt > -1 ? args[outAt + 1] : null;
const source = args.find((a, i) => a.endsWith('.html') && i !== outAt + 1) || 'cover.html';
const brand = outDir || join(here, '..');
const url = pathToFileURL(join(here, source)).href;


// Every tile on the wall is a real capture, so a render with a tile that did
// not load (a broken image) stops instead of writing the PNG.
async function assertIndexFits(page, label) {
  await page.waitForFunction(() => [...document.images].every((i) => i.complete));
  const r = await page.evaluate(() => ({ broken: [...document.images].filter((i) => !i.naturalWidth).length, total: document.images.length }));
  if (!r.total || r.broken) throw new Error(`${label}: ${r.broken} of ${r.total} site captures did not load`);
  console.log(`${label}: ${r.total} site captures loaded`);
}

const browser = await chromium.launch({ channel: 'chrome' }).catch(() => chromium.launch());
for (const theme of ['dark', 'light']) {
  // 2x, so the site captures stay sharp when the README image is zoomed.
  const page = await browser.newPage({ viewport: { width: 1920, height: 1000 }, deviceScaleFactor: 2 });
  await page.goto(url);
  await page.evaluate(t => { document.documentElement.dataset.theme = t; }, theme);
  await page.evaluate(() => document.fonts.ready);
  await page.waitForLoadState('networkidle');
  await assertIndexFits(page, `cover ${theme}`);
  const out = join(brand, `xias-cover-${theme}.png`);
  await page.screenshot({ path: out });
  console.log('wrote', out);
  await page.close();
}
// The social card: GitHub shows it at a fixed 2:1, so the canvas is 1920x960
// scaled by 2/3 to exactly 1280x640, on paper (light).
{
  const page = await browser.newPage({ viewport: { width: 1920, height: 960 }, deviceScaleFactor: 2 / 3 });
  await page.goto(url);
  await page.evaluate(() => { document.documentElement.dataset.theme = 'light'; document.documentElement.dataset.format = 'social'; });
  await page.evaluate(() => document.fonts.ready);
  await assertIndexFits(page, 'social card');
  const out = join(brand, 'xias-social.png');
  await page.screenshot({ path: out });
  console.log('wrote', out);
  await page.close();
}
await browser.close();
// The cover prints the pinned install command, and pin_version.mjs rewrites the
// HTML on a release but cannot redraw a PNG. rendered.json records the version
// the PNGs were drawn at, and npm test fails once package.json moves past it.
if (!outDir) {
  const { version } = JSON.parse(readFileSync(join(here, '..', '..', '..', 'package.json'), 'utf8'));
  writeFileSync(join(here, 'rendered.json'), JSON.stringify({ version }, null, 2) + '\n');
}
if (!outDir) {
  copyFileSync(join(brand, 'xias-cover-dark.png'), join(brand, '..', 'images', 'hero.png'));
  console.log('copied dark cover to .github/images/hero.png');
}
