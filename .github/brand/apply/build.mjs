#!/usr/bin/env node
/* build.mjs: the reference app, re-themed by three systems from the library.
 *
 * Each page is examples/sample-app/preview.html byte for byte, plus one <style>
 * block that redefines the token layer. No component rule changes. Every value
 * in that block is read here from design-systems/library/<slug>/DESIGN.md: the
 * MAP below names which measured key feeds which kit token, and no hex is typed
 * into this file. A kit token the spec does not measure keeps the kit's value
 * (the destructive red, the feedback icons, shadows), and the spec's own font
 * stack is followed by the kit's, because the brand faces are not installed.
 *
 *   node .github/brand/apply/build.mjs
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';

const HERE = dirname(new URL(import.meta.url).pathname);
const ROOT = resolve(HERE, '..', '..', '..');
const BASE = readFileSync(join(ROOT, 'examples/sample-app/preview.html'), 'utf8');

/* kit token -> DESIGN.md colour key. `dark` marks a system whose measured
   canvas is dark, so its feedback icons take the kit's dark-theme values. */
const MAP = {
  'linear-app': {
    dark: true,
    colors: {
      'surface-page': 'canvas', 'surface-card': 'surface-panel', 'surface-raised': 'brand-nordic-gray',
      'text-primary': 'ink-strong', 'text-secondary': 'ink-secondary', 'text-on-action': 'on-primary',
      'action-primary': 'primary', 'action-primary-hover': 'primary-hover',
      'border-default': 'hairline', 'border-strong': 'ink-tertiary', 'text-link': 'accent',
    },
  },
  stripe: {
    colors: {
      'surface-page': 'canvas', 'surface-card': 'canvas', 'surface-raised': 'surface-quiet',
      'text-primary': 'ink', 'text-secondary': 'ink-body', 'text-on-action': 'on-primary',
      'action-primary': 'primary', 'action-primary-hover': 'primary-hover',
      'border-default': 'surface-border', 'border-strong': 'ink-muted', 'text-link': 'primary',
    },
  },
  vercel: {
    colors: {
      'surface-page': 'canvas', 'surface-card': 'canvas', 'surface-raised': 'canvas',
      'text-primary': 'primary', 'text-secondary': 'ink-muted', 'text-on-action': 'on-primary',
      'action-primary': 'primary', 'action-primary-hover': 'primary-hover',
      'border-default': 'ink-faint', 'border-strong': 'ink-subtle', 'text-link': 'primary',
    },
  },
};

/** The lines of one top-level YAML block, `name:` up to the next top-level key. */
function block(md, name) {
  const lines = md.split('\n');
  const start = lines.findIndex(l => l === `${name}:`);
  if (start < 0) throw new Error(`no ${name}: block`);
  const out = [];
  for (const l of lines.slice(start + 1)) { if (/^\S/.test(l)) break; out.push(l); }
  return out;
}
const unquote = v => v.trim().replace(/^"(.*)"$/, '$1').replace(/\\"/g, '"');
function flat(md, name) {
  return Object.fromEntries(block(md, name).map(l => l.match(/^  ([\w-]+):\s*(.+)$/)).filter(Boolean).map(m => [m[1], unquote(m[2])]));
}
/** One field of one entry in a nested block (components.card.rounded). */
function field(md, name, entry, key) {
  const lines = block(md, name);
  const i = lines.findIndex(l => l === `  ${entry}:`);
  if (i < 0) throw new Error(`no ${name}.${entry}`);
  for (const l of lines.slice(i + 1)) {
    if (/^  \S/.test(l)) break;
    const m = l.match(new RegExp(`^    ${key}:\\s*(.+)$`));
    if (m) return unquote(m[1]);
  }
  throw new Error(`no ${name}.${entry}.${key}`);
}
const KIT_FONT = BASE.match(/--font-sans:([^;]+);/)[1];
const KIT_DARK = BASE.match(/:root\[data-theme="dark"\]\{([^}]+)\}/)[1];
const kitDark = key => KIT_DARK.match(new RegExp(`--color-${key}:([^;]+);`))[1];

for (const [slug, spec] of Object.entries(MAP)) {
  const md = readFileSync(join(ROOT, 'design-systems/library', slug, 'DESIGN.md'), 'utf8');
  const colors = flat(md, 'colors');
  const rounded = flat(md, 'rounded');
  const radius = ref => { const k = ref.match(/^\{rounded\.([\w-]+)\}$/)[1]; return rounded[k]; };
  const name = unquote(md.match(/^name:\s*(.+)$/m)[1]);
  const font = field(md, 'typography', 'display', 'fontFamily');

  const decl = [];
  for (const [token, key] of Object.entries(spec.colors)) {
    if (!(key in colors)) throw new Error(`${slug}: DESIGN.md has no colors.${key}`);
    decl.push(`--color-${token}:${colors[key]}`);
  }
  if (spec.dark) for (const k of ['feedback-error-icon', 'feedback-success-icon']) decl.push(`--color-${k}:${kitDark(k)}`);
  decl.push(`--font-sans:${font},${KIT_FONT}`);
  decl.push(`--radius-button:${radius(field(md, 'components', 'button-primary', 'rounded'))}`);
  decl.push(`--radius-lg:${radius(field(md, 'components', 'card', 'rounded'))}`);

  const style = `<style id="applied">
/* Applied: ${name}, from design-systems/library/${slug}/DESIGN.md by
   .github/brand/apply/build.mjs. Only the token layer changes. */
:root,:root[data-theme]{
  ${decl.join(';\n  ')};
}
</style>
</head>`;
  const html = BASE
    .replace(/<title>[^<]*<\/title>/, `<title>Sample App, applied: ${name}</title>`)
    .replace(/(<html[^>]*data-theme=")[^"]*"/, `$1${spec.dark ? 'dark' : 'light'}"`)
    .replace('</head>', style);
  if (html === BASE) throw new Error('nothing replaced');
  writeFileSync(join(HERE, `${slug}.html`), html);
  console.log(`${slug}.html  <- ${name}: ${decl.length} tokens`);
}
