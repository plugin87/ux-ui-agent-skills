// Builds cover.html, the README cover and the social card: a wall of the live
// sites the library's design systems were measured from. Each tile is the
// first viewport (960x600) of a real capture taken when the system was
// measured. Tiles are picked by a fixed hash of the slug, not by hand, and a
// capture whose first viewport is close to one flat colour (a blank loader, a
// black intro) is skipped, because it shows nothing.
//
//   node .github/brand/cover/build.mjs [--refs <dir of captures>]
//   node .github/brand/cover/render.mjs
//
// The captures live outside the repo (default: the design-taste skill's ref/
// folder). The chosen tiles are written, cropped and downscaled, to
// cover/sites/, so the cover renders from the repo alone.
import { chromium } from 'playwright';
import { readFileSync, readdirSync, writeFileSync, mkdirSync, rmSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { homedir } from 'node:os';
import { createHash } from 'node:crypto';

const here = fileURLToPath(new URL('.', import.meta.url));
const root = join(here, '..', '..', '..');
const args = process.argv.slice(2);
const refsAt = args.indexOf('--refs');
const refs = refsAt > -1 ? args[refsAt + 1] : join(homedir(), '.claude', 'skills', 'design-taste', 'ref');
const { systems } = JSON.parse(readFileSync(join(root, 'design-systems', 'library.json'), 'utf8'));
const stats = JSON.parse(readFileSync(join(root, 'stats.json'), 'utf8'));
const fmt = (n) => n.toLocaleString('en-US');

const TILES = 84; // 7 columns x 12 rows on the wall, enough to fill it with the bleed
const sitesDir = join(here, 'sites');

const captured = existsSync(refs)
  ? readdirSync(refs).filter((f) => f.endsWith('.jpg')).map((f) => f.slice(0, -4)).filter((s) => systems[s])
  : [];
if (!captured.length) throw new Error(`no captures found in ${refs}; pass --refs <dir>`);
const order = captured
  .map((slug) => ({ slug, h: createHash('sha256').update(slug).digest('hex') }))
  .sort((a, b) => a.h.localeCompare(b.h))
  .map((x) => x.slug);

// Crop each candidate to its first viewport in a browser (portable, no image
// library), measure how flat it is, and keep the first TILES that show a page.
rmSync(sitesDir, { recursive: true, force: true });
mkdirSync(sitesDir, { recursive: true });
const browser = await chromium.launch({ channel: 'chrome' }).catch(() => chromium.launch());
const page = await browser.newPage({ viewport: { width: 480, height: 300 } });
const chosen = [];
let skipped = 0;
for (const slug of order) {
  if (chosen.length === TILES) break;
  // A data URL, because a file:// image taints the canvas the flatness check reads.
  const src = `data:image/jpeg;base64,${readFileSync(join(refs, `${slug}.jpg`)).toString('base64')}`;
  await page.setContent(`<body style="margin:0"><img id="i" src="${src}" style="display:block;width:480px;height:300px;object-fit:cover;object-position:top"></body>`);
  await page.waitForFunction(() => document.getElementById('i').complete);
  const spread = await page.evaluate(() => {
    const img = document.getElementById('i');
    if (!img.naturalWidth) return 0;
    const c = document.createElement('canvas');
    c.width = 96; c.height = 60;
    const x = c.getContext('2d');
    x.drawImage(img, 0, 0, img.naturalWidth, img.naturalWidth * 0.625, 0, 0, 96, 60);
    const d = x.getImageData(0, 0, 96, 60).data;
    let s = 0, s2 = 0;
    const n = d.length / 4;
    for (let i = 0; i < d.length; i += 4) { const l = 0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2]; s += l; s2 += l * l; }
    return Math.sqrt(s2 / n - (s / n) ** 2);
  });
  if (spread < 18) { skipped++; continue; }
  await page.screenshot({ path: join(sitesDir, `${slug}.jpg`), type: 'jpeg', quality: 82 });
  chosen.push(slug);
}
await browser.close();
if (chosen.length < TILES) throw new Error(`only ${chosen.length} of ${TILES} tiles found a capture that shows a page`);

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const label = (slug) => esc(systems[slug].name.replace(/\s*[\u2013\u2014]\s*/g, ': '));
const COLS = 7;
const columns = Array.from({ length: COLS }, (_, c) => chosen.filter((_, i) => i % COLS === c));
const wall = columns
  .map((col) => `<div class="col">${col.map((s) => `<img src="sites/${s}.jpg" alt="${label(s)}" width="480" height="300">`).join('')}</div>`)
  .join('\n      ');

const html = `<!DOCTYPE html>
<html lang="en" data-theme="dark">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>XIAS: design-system skills for coding agents</title>
<style>
  :root {
    --bg: #0c0c0b;
    --panel: #0c0c0b;
    --ink: #edebe5;
    --ink-2: #a19d94;
    --rule: #2e2d29;
    --font: Inter, -apple-system, "SF Pro Display", "Helvetica Neue", system-ui, sans-serif;
    --mono: "JetBrains Mono", "SF Mono", ui-monospace, Menlo, monospace;
    --canvas-w: 1920px;
    --canvas-h: 1000px;
    --margin: 64px;
    --panel-w: 660px;
    --tile-w: 216px;
    --tile-gap: 12px;
    --stagger: 64px;
    --t-mark: 460px;
    --t-lede: 34px;
    --t-cmd: 26px;
    --t-meta: 22px;
    --stack: 24px;
  }
  [data-theme="light"] {
    --bg: #f2f0ea;
    --panel: #f2f0ea;
    --ink: #141412;
    --ink-2: #57534b;
    --rule: #d3cfc5;
  }
  [data-format="social"] { --canvas-h: 960px; }
  * { box-sizing: border-box; margin: 0; }
  html, body { background: var(--bg); }
  body { color: var(--ink); font-family: var(--font); -webkit-font-smoothing: antialiased; }
  main {
    position: relative;
    inline-size: var(--canvas-w);
    block-size: var(--canvas-h);
    overflow: hidden;
    display: grid;
    grid-template-columns: var(--panel-w) minmax(0, 1fr);
    grid-template-rows: var(--canvas-h);
  }
  .panel {
    position: relative;
    z-index: 1;
    background: var(--panel);
    padding: var(--margin);
    display: grid;
    grid-template-rows: auto auto minmax(0, 1fr) auto;
    row-gap: var(--stack);
  }
  /* The XIAS wordmark is the logo (.github/brand/xias-wordmark-*.svg), never
     retyped as text: one file per theme, shown by the cover's theme. */
  h1 { line-height: 0; }
  .mark { display: block; inline-size: var(--t-mark); block-size: auto; }
  .mark-light, [data-theme="light"] .mark-dark { display: none; }
  [data-theme="light"] .mark-light { display: block; }
  .lede { font-size: var(--t-lede); line-height: 1.22; letter-spacing: -0.015em; text-wrap: balance; }
  .meta { grid-row: 4; font-size: var(--t-meta); line-height: 1.4; color: var(--ink-2); text-wrap: balance; }
  .meta code { display: block; font-family: var(--mono); font-size: var(--t-cmd); color: var(--ink); margin-block-end: var(--stack); }
  .meta .note { display: block; margin-block-start: var(--stack); padding-block-start: var(--stack); border-block-start: 1px solid var(--rule); }
  .wall {
    display: flex;
    gap: var(--tile-gap);
    padding-inline-start: var(--tile-gap);
    margin-block-start: calc(var(--stagger) * -2);
    align-self: start;
  }
  .col { display: flex; flex-direction: column; gap: var(--tile-gap); flex: 0 0 var(--tile-w); }
  .col:nth-child(even) { margin-block-start: var(--stagger); }
  .col img {
    display: block;
    inline-size: 100%;
    block-size: auto;
    aspect-ratio: 16 / 10;
    outline: 1px solid var(--rule);
    outline-offset: -1px;
  }
  [data-format="social"] .agents, [data-format="social"] .note { display: none; }
</style>
</head>
<body>
<main>
  <div class="panel">
    <h1><img class="mark mark-dark" src="../xias-wordmark-dark.svg" alt="XIAS"><img class="mark mark-light" src="../xias-wordmark-light.svg" alt="XIAS"></h1>
    <p class="lede">Design-system skills for coding agents. Your agent builds from any of ${fmt(stats.designSystems.indexed)} design systems, and ${stats.gates.total} checks measure what it builds.</p>
    <p class="meta"><code>npx ux-ui-agent-skills@3.1.1 init</code><span class="agents">Claude Code, Codex, Cursor, Copilot, Gemini CLI, Antigravity, Aider and MCP</span><span class="note">${fmt(chosen.length)} of the ${fmt(captured.length)} live sites the library was measured from.</span></p>
  </div>
  <div class="wall" aria-label="${fmt(chosen.length)} captures of live sites from the library">
      ${wall}
  </div>
</main>
</body>
</html>
`;

writeFileSync(join(here, 'cover.html'), html);
console.log(`cover.html: ${chosen.length} tiles from ${captured.length} captures (${skipped} skipped as flat)`);
