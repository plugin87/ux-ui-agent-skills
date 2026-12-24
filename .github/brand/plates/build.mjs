#!/usr/bin/env node
/* build.mjs: the README's figures, as plates in the cover's language.
 *
 * GitHub draws a markdown table around README images: cell borders, zebra rows,
 * bold captions that wrap to uneven heights. None of it can be styled. So each
 * figure is one image instead: the real screenshots from .github/images and
 * examples/thumbs, set on the cover's canvas with one gutter, one crop ratio per
 * row, and a two-line caption on every tile. render.mjs draws each plate dark
 * and light.
 *
 *   node .github/brand/plates/build.mjs && node .github/brand/plates/render.mjs
 */
import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

const HERE = dirname(new URL(import.meta.url).pathname);
const I = n => `../../images/${n}`;
const T = n => `../../../examples/thumbs/${n}`;

/* rows of tiles: [src, label, note]; `ratio` is the crop of every tile in the row */
const PLATES = {
  atlas: [{ ratio: '1440 / 1240', tiles: [
    [I('dashboard-light.png'), 'Atlas revenue console', 'examples/showcase/index.html'],
    [I('dashboard-dark.png'), 'The same file, dark theme', 'examples/showcase/index.html'],
  ] }],
  terminal: [{ ratio: '1600 / 1000', tiles: [
    [I('terminal-dark.png'), 'Meridian Terminal', 'examples/terminal/index.html'],
  ] }],
  reference: [
    { ratio: '1100 / 1000', tiles: [
      [I('reference-app-light.png'), 'Reference app', 'examples/sample-app/preview.html'],
      [I('reference-app-dark.png'), 'The same screen, dark theme', 'examples/sample-app/preview.html'],
    ] },
    { ratio: '1280 / 520', tiles: [
      [I('button-states-light.png'), 'Button states', 'examples/component-states/button.html'],
      [I('button-states-dark.png'), 'The same states, dark theme', 'examples/component-states/button.html'],
    ] },
  ],
  gallery: [
    { ratio: '1100 / 700', tiles: [
      [T('site-store.png'), 'Pellwood', 'furniture store'],
      [T('site-journal.png'), 'แผ่นดินต่ำ', 'Thai long-form journal'],
      [T('site-gov.png'), 'Permit renewal', 'Thai government service'],
      [T('site-launch.png'), 'Plinth by Nordun', 'product launch'],
    ] },
    { ratio: '1100 / 700', tiles: [
      [T('site-local.png'), 'Ton Makham', 'restaurant'],
      [T('tpl-banking.png'), 'Harbor Bank', 'accounts'],
      [T('tpl-crm.png'), 'Cadence CRM', 'sales pipeline'],
      [T('tpl-emr.png'), 'Meridian Health', 'patient chart'],
    ] },
    { ratio: '1100 / 700', tiles: [
      [T('tpl-atc.png'), 'Nordvik Control', 'air traffic approach'],
      [T('tpl-genomics.png'), 'Helix Genomics', 'variant review'],
      [T('tpl-daw.png'), 'Verge Audio', 'music session'],
      [T('tpl-weather.png'), 'Aldren Head', 'forecast desk'],
    ] },
  ],
  /* 1100 / 1000 is narrower than the 1280 x 1000 shot, so the crop takes the
     empty side margins off and the page's own content column fills the tile */
  apply: [
    { ratio: '1100 / 1000', tiles: [
      [I('reference-app-light.png'), 'Before: the kit default', 'tokens/colors.json'],
      [I('applied-linear-app.png'), 'After: Linear', 'library/linear-app/DESIGN.md'],
    ] },
    { ratio: '1100 / 1000', tiles: [
      [I('applied-stripe.png'), 'After: Stripe', 'library/stripe/DESIGN.md'],
      [I('applied-vercel.png'), 'After: Vercel', 'library/vercel/DESIGN.md'],
    ] },
  ],
  gates: [{ ratio: '1100 / 1000', tiles: [
    [I('before-slop.png'), 'Statistical defaults', 'tests/fixtures/bad/slop-screen.html'],
    [I('reference-app-light.png'), 'Built to the rules', 'examples/sample-app/preview.html'],
  ] }],
};

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

for (const [name, rows] of Object.entries(PLATES)) {
  const body = rows.map(r => `  <div class="row" style="--cols:${r.tiles.length};--ratio:${r.ratio}">
${r.tiles.map(([src, label, note]) => `    <figure>
      <img src="${src}" alt="${esc(label)}">
      <figcaption><span class="label">${esc(label)}</span><span class="note">${esc(note)}</span></figcaption>
    </figure>`).join('\n')}
  </div>`).join('\n');
  writeFileSync(join(HERE, `${name}.html`), `<!doctype html>
<html lang="en" data-theme="dark">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>README plate: ${name}</title>
<link rel="stylesheet" href="plate.css">
</head>
<body>
<main>
${body}
</main>
</body>
</html>
`);
  console.log(`${name}.html: ${rows.reduce((n, r) => n + r.tiles.length, 0)} tiles`);
}
