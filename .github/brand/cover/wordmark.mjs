// wordmark.mjs: the cover's logo files, derived from the primary set.
// xias-wordmark-dark.svg and -light.svg are xias-90s.svg and xias-90s-light.svg
// with only the background rect removed and the viewBox fitted to the ink
// (measured from a render), so the logo can sit on any canvas. The layers are
// copied untouched: never redraw the logo, derive it.
//   node .github/brand/cover/wordmark.mjs
import { chromium } from 'playwright';
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

const brand = join(fileURLToPath(new URL('.', import.meta.url)), '..');
const browser = await chromium.launch({ channel: 'chrome' }).catch(() => chromium.launch());
const page = await browser.newPage();
for (const [src, out] of [['xias-90s.svg', 'xias-wordmark-dark.svg'], ['xias-90s-light.svg', 'xias-wordmark-light.svg']]) {
  const svg = readFileSync(join(brand, src), 'utf8').replace(/\s*<rect width="\d+" height="\d+" fill="#[0-9a-f]+"\/>/i, '');
  const [x, y, w] = svg.match(/viewBox="([^"]+)"/)[1].split(' ').map(Number);
  await page.setContent(`<body style="margin:0">${svg}</body>`);
  await page.evaluate(() => document.fonts.ready);
  const png = await page.locator('svg').screenshot({ omitBackground: true });
  const ink = await page.evaluate(async (b64) => {
    const img = new Image(); img.src = 'data:image/png;base64,' + b64; await img.decode();
    const c = document.createElement('canvas'); c.width = img.width; c.height = img.height;
    const g = c.getContext('2d'); g.drawImage(img, 0, 0);
    const d = g.getImageData(0, 0, c.width, c.height).data;
    let x0 = c.width, y0 = c.height, x1 = 0, y1 = 0;
    for (let yy = 0; yy < c.height; yy++) for (let xx = 0; xx < c.width; xx++)
      if (d[(yy * c.width + xx) * 4 + 3] > 8) { x0 = Math.min(x0, xx); x1 = Math.max(x1, xx); y0 = Math.min(y0, yy); y1 = Math.max(y1, yy); }
    return [x0, y0, x1, y1, c.width];
  }, png.toString('base64'));
  if (ink[2] <= ink[0]) throw new Error(`${src}: no ink rendered`);
  const s = ink[4] / w, pad = 2;
  const box = [x + ink[0] / s - pad, y + ink[1] / s - pad, (ink[2] - ink[0] + 1) / s + 2 * pad, (ink[3] - ink[1] + 1) / s + 2 * pad].map(Math.round);
  writeFileSync(join(brand, out), svg.replace(/viewBox="[^"]+" width="\d+" height="\d+"/, `viewBox="${box.join(' ')}" width="${box[2]}" height="${box[3]}"`));
  console.log(`${out}  <- ${src}, ink box ${box.join(' ')}`);
}
await browser.close();
