/**
 * The README's before/after claims each applied page is the reference app with
 * only its token layer swapped. That stays true only while the three pages are
 * rebuilt whenever preview.html changes, so this checks it: remove the one
 * <style id="applied"> block and the two attributes build.mjs rewrites, and
 * what is left must be preview.html byte for byte. It also checks that every
 * colour in the block is a value its DESIGN.md actually contains, so no hex was
 * typed in by hand.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT } from '../helpers/run.mjs';

const BASE = readFileSync(join(ROOT, 'examples/sample-app/preview.html'), 'utf8');
const SLUGS = ['linear-app', 'stripe', 'vercel'];
const norm = h => h
  .replace(/<title>[^<]*<\/title>/, '<title></title>')
  .replace(/(<html[^>]*data-theme=")[^"]*"/, '$1"');

for (const slug of SLUGS) {
  const page = readFileSync(join(ROOT, '.github/brand/apply', `${slug}.html`), 'utf8');
  const block = page.match(/<style id="applied">[\s\S]*?<\/style>\n/);

  test(`${slug}: the applied page is preview.html plus one token block`, () => {
    assert.ok(block, 'no <style id="applied"> block');
    assert.equal(norm(page.replace(block[0], '')), norm(BASE),
      'the page has drifted from examples/sample-app/preview.html: run node .github/brand/apply/build.mjs');
    assert.doesNotMatch(block[0].replace(/\/\*[\s\S]*?\*\//g, ''), /\{[^}]*[a-z-]+\s*\{/, 'the block holds a selector other than :root');
  });

  test(`${slug}: every colour in the block comes from its DESIGN.md`, () => {
    const md = readFileSync(join(ROOT, 'design-systems/library', slug, 'DESIGN.md'), 'utf8').toLowerCase();
    const kit = BASE.toLowerCase();
    for (const [, hex] of block[0].matchAll(/:(#[0-9a-f]{3,8});/gi)) {
      assert.ok(md.includes(`"${hex.toLowerCase()}"`) || kit.includes(hex.toLowerCase()),
        `${hex} is neither in ${slug}/DESIGN.md nor a kit theme value`);
    }
  });
}
