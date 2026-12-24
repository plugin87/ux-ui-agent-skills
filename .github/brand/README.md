# XIAS brand marks

Generated rather than drawn, so the geometry is exact and reproducible.

## Stacked rainbow: the primary set

| File | Use |
|---|---|
| `xias-90s.png` / `.svg` | wordmark on dark, 1100x520 |
| `xias-90s-light.png` / `.svg` | the same on white |
| `xias-mark-90s.png` / `.svg` | square mark, the X alone |

The 90s poster trick: one word drawn seventy-two times, each copy a step
further down, with a flat white face on top.

Two things decide whether it works, and both were wrong first:

**Draw order is the whole job.** The deepest, palest copy goes down FIRST. The
first attempt reversed the array, which put the pale blue on top and printed a
second ghost word beneath the real one.

**Bands, not a gradient.** The effect is contour lines - thirteen solid steps
with a hard edge between them. Interpolating smoothly across seventy-two layers
makes a gradient wash and the look is gone. So the layer count stays high
enough that copies overlap without gaps, and the *colour* is quantised to
thirteen steps. Many layers, few colours.

The form is centred on caps-plus-stack, not on the baseline. Centring the
baseline hangs the extrusion off the bottom edge.

Two directions, both generated from `tokens/colors.json` rather than drawn by
hand, so the geometry is exact and the colours trace to the token source.

## Y2K chrome: alternate

| File | Use |
|---|---|
| `xias-y2k-silver.svg` | wordmark, 900x420, dark background |
| `xias-y2k.svg` | the same in the kit's action blue |
| `xias-mark-y2k.svg` | square mark, 512, for an avatar |
| `xias-mark-y2k-blue.svg` | the same in blue |

The look is specific enough to name so it can be judged: a metal wordmark the
way it was done between roughly 1996 and 2004. A **hard horizon line** across
the middle of every letter, sky above and ground below, a blown-out specular
band, a dark keyline, and a stepped extrusion underneath. The horizon is the
whole effect: a smooth ramp reads as a modern gradient, a break at 50% reads as
metal.

The perspective grid converges on one vanishing point, and its rows crowd toward
the horizon rather than spacing evenly, which is what makes a flat plane recede.
The first version fanned its lines from the wrong origin and read as a starburst.

Legible down to **32px**. At 16 it is a smudge, as any mark with a horizon
would be; use a flat glyph at that size.

## Isometric blocks: the alternate

| File | Use |
|---|---|
| `xias-logo.svg`, `xias-logo-dark.svg` | wordmark lockup |
| `xias-mark.svg`, `xias-mark-dark.svg` | square mark |

Five cubes in an X with a sixth stacked at the crossing, in true 2:1 isometric.
Two things in it are easy to get wrong and were, at first:

**Isometric sends the grid axes to the screen diagonals.** A diagonal in grid
space projects to an upright plus. The X you see is a grid-aligned cross.

**Cubes placed edge to edge fuse into one mass**: adjacent top faces share a
value and the eye reads a blob. The gap between them is what makes the shape
legible.

The accent cube is stacked above the crossing so nothing occludes it. On the
flat version it sat behind the front cube and the idea was lost. That is the
kit's own composition rule (one thing leads) applied to its own mark.

## No indigo-to-blue gradient

`scripts/slop_tells.mjs` calls that "the single most common generated-UI tell"
and fails a build for it. A logo built from one would be the project
contradicting itself on its own front page.

The isometric set uses **flat faces at three distinct values**, which is how
isometric light actually works. The chrome set uses a gradient on purpose, and
it is a metal ramp with a hard horizon, not a two-stop violet wash.

## Cover, social card and wallpaper

| File | Size | Use |
|---|---|---|
| `xias-cover-dark.png` | 3840x2000 | README header, dark theme |
| `xias-cover-light.png` | 3840x2000 | README header, light theme |
| `xias-social.png` | 1280x640 | GitHub social preview, exact size GitHub wants |
| `wallpaper/xias-macbook-air-13.png` | 2560x1664 | desktop |
| `wallpaper/xias-macbook-pro-14.png` | 3024x1964 | desktop |
| `wallpaper/xias-macbook-pro-16.png` | 3456x2234 | desktop |
| `wallpaper/xias-studio-display.png` | 5120x2880 | desktop |
| `wallpaper/xias-dell-u3219q-4k.png` | 3840x2160 | desktop |

`.github/images/hero.png` is a copy of the dark cover, and exists only as the
`<img>` fallback for a reader whose client ignores `<picture>`.

Every size in that table is checked against the file by
`tests/meta/counts.test.mjs`, because a table of dimensions typed by hand goes
stale the first time an image is re-rendered at another size - which is what
happened to the row this one replaced: it still said 1920x945 for a cover that
had been 1920x1000 for two commits, and named a file that no longer existed.

The cover is a wall of the live sites the library was measured from, and a
page rather than a drawing. `cover/build.mjs` writes `cover/cover.html` from
`design-systems/library.json`, `stats.json` and the site captures taken when
each system was measured; `cover/render.mjs` renders it to the two covers at 2x
and to the social card, and refreshes `hero.png`:

    node .github/brand/cover/build.mjs [--refs <dir of captures>]
    node .github/brand/cover/render.mjs

The captures live outside the repo (by default in the design-taste skill's
`ref/` folder), so `build.mjs` copies the tiles it uses, cropped to the first
viewport and downscaled to 480x300, into `cover/sites/`. `render.mjs` then
needs only the repo.

The wordmark on the cover is the logo, never retyped as text.
`node .github/brand/cover/wordmark.mjs` derives `xias-wordmark-dark.svg` and
`xias-wordmark-light.svg` from `xias-90s.svg` and `xias-90s-light.svg`: the same
layers, with only the background rect removed and the box fitted to the ink, so
it sits on the cover's canvas. The first site-wall cover replaced it with plain
type; that was a mistake, and this is why the cover now loads the file.

The left panel holds the wordmark, the one sentence, the install line, the
agents, and a note of how many sites the wall shows out of how many were
captured. The wall takes the rest, in seven staggered columns that bleed off
the edges. Tiles are picked by a fixed hash of the slug, not by hand, and a
capture whose first viewport is close to one flat colour (a blank loader, a
black intro) is skipped because it shows nothing. The social card keeps only
the wordmark, the sentence and the install line, which is what stays legible
at 1280x640.

Four guards keep it honest: `npm test` checks the counts it states against the
report and `stats.json`, checks that the site count matches the tiles drawn and
that every tile file is in the repo, and `render.mjs` refuses to write a PNG in
which any capture fails to load. The cover prints the pinned install command,
which a release rewrites in the HTML but cannot redraw in a PNG, so
`render.mjs` records the version it drew in `cover/rendered.json` and `npm test`
fails once `package.json` moves past it: re-run both scripts after a version bump. Being a page, the kit's own gates run on it
too (contrast in both themes, axe, states, slop tells, taste, spacing,
overflow, hardcodes, emoji and dashes). `taste_audit` notes 84 equal blocks;
the wall is a gallery by intent, and the wordmark is the one thing that leads.

It replaced a stacked-rainbow wordmark over five stat cards, which readers
called untrustworthy. Four rebuilds were turned down on the way: a terminal
receipt, a bento of five recreated sites, a typographic index of every system
name, and a grid of measured page and button colours. Each one described the
library; this one shows it.

The sites on the wall belong to their owners. They are shown as the sources
the library's specs were measured from.

Wallpapers are rendered at each panel's native resolution rather than one image
stretched, because a stretched stack turns its banding into stair-steps. The
mark sits slightly above centre: the menu bar takes the top and the Dock takes
the bottom.

The social card is 1280x640 exactly. GitHub serves it at a fixed 2:1 in every
link unfurl, and what it crops from a taller image is the bottom of the stack.

**The social preview cannot be set from here.** The REST API exposes no field
for it - checked, not assumed - so it is a drag and drop at
`github.com/plugin87/ux-ui-agent-skills/settings`.

## PNG beside every SVG, and why the README uses it

The SVGs are the source. The README embeds the **PNG**, because two things in
the SVG are not safe to rely on where it will be seen:

- **`font-family: Impact`.** The wordmark is live `<text>`, so a machine without
  Impact substitutes something else and the logo is a different logo. A mark has
  to render the same everywhere or it is not a mark.
- **`<use href>`.** GitHub sanitises SVG it serves in a README, and `<use>` is
  the kind of element that gets stripped. The extrusion and the wordmark are
  both built from it, so a strip leaves the background and nothing else.

The PNGs are rendered from the SVGs at 2x on a machine that has the font, so the
type is baked and nothing depends on the viewer. Use the SVG where you control
the renderer, the PNG everywhere else.

## Regenerating

The cover and social card come from `cover/render.mjs`, above. The marks
come out of generator scripts rather than an editor, so the maths is
reproducible and the colours cannot drift from the tokens. The generators are
not committed; the SVGs are small and readable enough to edit directly, and a
generator nobody runs is a file that rots.

## Before and after: `apply/`

The README's "Apply a design system" section shows the reference app
(`examples/sample-app/preview.html`) re-themed by three library specs.
`node .github/brand/apply/build.mjs` writes `apply/linear-app.html`,
`apply/stripe.html` and `apply/vercel.html`: each one is `preview.html` plus one
`<style id="applied">` block that redefines the token layer, with every value
read from `design-systems/library/<slug>/DESIGN.md` through the `MAP` in the
script. `node scripts/screenshot_docs.mjs --only=applied-linear-app.png,applied-stripe.png,applied-vercel.png`
shoots them. `tests/meta/applied-pages.test.mjs` fails if a page drifts from
`preview.html` or carries a colour its spec does not contain, so re-run the
build after any change to the reference app.

## README figures: `plates/`

Every figure in the README below the cover is one plate: real screenshots from
`.github/images` and `examples/thumbs` set on the cover's canvas, with one
gutter, one crop ratio per row and a two-line caption (name, then file path) on
every tile. GitHub draws a table around README images that cannot be styled
(cell borders, zebra rows, captions that wrap to uneven heights), so no README
image sits in a table. `node .github/brand/plates/build.mjs` writes the plate
pages from the `PLATES` list, and `node .github/brand/plates/render.mjs [name]`
draws each one dark and light to `.github/images/plate-<name>-<theme>.png`,
refusing to write a plate with a screenshot that did not load. Re-run both
after `scripts/screenshot_docs.mjs` refreshes a shot. `screenshot_docs --check`
counts a shot used by a plate the README shows as shown.
