<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/brand/xias-cover-dark.png">
  <source media="(prefers-color-scheme: light)" srcset=".github/brand/xias-cover-light.png">
  <img src=".github/images/hero.png" alt="XIAS. Design-system skills for coding agents. Your agent builds from any of 2,144 design systems, and 52 checks measure what it builds. One install line for Claude Code, Codex, Cursor, Copilot, Gemini CLI, Antigravity, Aider and MCP. To the right, a wall of 84 of the 2,075 live sites the library was measured from." width="100%">
</picture>

# XIAS: UX/UI Agent Skills

Design-system skills for coding agents. Your agent designs from the doctrine,
the tokens and any of 2,144 design systems (2,087 of them measured from the
live site), in any framework. Then **52 objective gates** measure what it built,
instead of taking its word for it.

[![Version](https://img.shields.io/badge/version-3.1.1-222?style=flat-square)](https://github.com/plugin87/ux-ui-agent-skills/releases)
[![npm](https://img.shields.io/npm/v/ux-ui-agent-skills?style=flat-square&color=222&label=npm)](https://www.npmjs.com/package/ux-ui-agent-skills)
[![License: MIT](https://img.shields.io/badge/license-MIT-222?style=flat-square)](#license)
![Skills](https://img.shields.io/badge/runnable_skills-26-222?style=flat-square)
![Gates](https://img.shields.io/badge/objective_gates-52-222?style=flat-square)
![Design Systems](https://img.shields.io/badge/design_systems-2144-222?style=flat-square)
![Adapters](https://img.shields.io/badge/framework_adapters-16-222?style=flat-square)

<a href="https://trendshift.io/repositories/24406"><img src="https://trendshift.io/api/badge/repositories/24406" alt="plugin87/ux-ui-agent-skills on Trendshift" width="250" height="55"></a>

**Current release [`v3.1.1`](https://github.com/plugin87/ux-ui-agent-skills/releases)** · [Changelog](CHANGELOG.md) · [Live demo](https://plugin87.github.io/ux-ui-agent-skills/) · [Install guide](docs/INSTALL.md)

---

## Install

In Claude Code, two lines, and every skill, hook and the critic is available in
any project you open:

```
/plugin marketplace add plugin87/ux-ui-agent-skills
/plugin install ux-ui-agent-skills@ux-ui-agent-skills
```

Every other agent:

| You use | Run | You get |
|---|---|---|
| Codex, Cursor, Copilot, Aider | `npx ux-ui-agent-skills@3.1.1 init --agent codex` | `AGENTS.md` and every gate |
| Gemini CLI, Antigravity | `npx ux-ui-agent-skills@3.1.1 init --agent gemini` | `GEMINI.md`, 23 ported skills and every gate |
| Any MCP client | `claude mcp add ux-ui-gates -- npx -y --package=ux-ui-agent-skills@3.1.1 ux-ui-mcp` | six tools that run the gates |
| A terminal | `brew install plugin87/tap/ux-ui-agent-skills` | the CLI and the MCP binary |
| Nothing yet | `npx ux-ui-agent-skills@3.1.1 demo` | the rendered examples, nothing installed |

You need **Node.js 20** or newer, **Python 3** for the gates that read files,
and **Chrome** for the ones that open a browser (`npx playwright install chrome`
if it is not installed). Before installing anything, [SECURITY.md](SECURITY.md)
lists every file `init` writes, what each hook does and the one network request
the kit makes; `npx ux-ui-agent-skills@3.1.1 init --dry-run` prints the file
list and changes nothing. Every route, and what each one leaves out:
[docs/INSTALL.md](docs/INSTALL.md).

**Where a skill finds the kit's files.** A plugin is unpacked outside your
project, so no skill names a kit file from the repo root. Every script, doc and
token it opens is written as `${CLAUDE_SKILL_DIR}/../../../<path>`, which is the
plugin root under `/plugin install` and your project root after `init`, the two
places the kit actually is. `python3 scripts/validate_instruction_surface.py`
and `python3 scripts/measure_install_paths.py --gate` fail the build if a bare
`scripts/...` path comes back (#9).

Then ask for what you want, and the right skill loads itself:

```text
"Build the billing settings screen, one shared theme, light and dark"
"Design a notification component with all states and accessibility"
"/grill-me"      interrogate the brief before anything is built
"/gate"          run all 52 checks and report the real N/N
"/critique"      hand the result to a critic that argues for rejection
```

---

## What is in it

| Part | What it does |
|---|---|
| **Doctrine** | `CLAUDE.md` and `.claude/rules/`: token by intent, one shared theme, eight states per control, one thing leads, mobile first, no emoji, no native select |
| **Tokens** | DTCG JSON in three tiers (primitive, semantic, component), light and dark, built to CSS, Tailwind, iOS and Android |
| **26 skills** | Fourteen the model reaches for when the work calls for them (`design-screen`, `design-component`, `design-tokens`, `a11y-audit`, `ux-writing` and more) and twelve you start yourself (`/gate`, `/critique`, `/redesign`, `/brandkit`, `/image-to-code`, `/observe` and more) |
| **Design systems** | 2,144 specs, each a `DESIGN.md` of measured tokens and art direction. A project fetches the one it picks, checked against a sha256 index |
| **Frameworks** | React with Tailwind, Next.js and SwiftUI in depth, sixteen adapters from Vue and Svelte to Flutter and Jetpack Compose, and a protocol for anything else |
| **Gates** | Plain Node and Python. Contrast on a real render in both themes and every state, axe, keyboard, focus traps, target size, responsive from 280 to 951px, reduced motion, overflow, token by intent, slop tells |
| **Critic** | `/critique` renders the work in a separate context and argues for rejection, with evidence per finding |
| **Hooks** | On Claude Code: no hardcoded values and no emoji on every write, and no ending a session that edited UI and measured none of it |

---

## The output, rendered

These are screenshots of the files in `examples/`, taken by
`node scripts/screenshot_docs.mjs` from the same HTML the 52 gates measure.
[Open all 56 pages live](https://plugin87.github.io/ux-ui-agent-skills/), with a
theme toggle: twenty product screens, five websites, every component harness and
an iPhone Duo simulator.

<table>
<tr>
<td width="50%"><img src=".github/images/dashboard-light.png" alt="Atlas revenue console in light theme: sidebar navigation, a hero net-recurring-revenue figure with a weekly bar chart, retention and churn cards, a donut of revenue by plan, an account ranking, regional sparklines, a sortable renewals table and an activity feed"></td>
<td width="50%"><img src=".github/images/dashboard-dark.png" alt="The same Atlas console in dark theme, rendered from the same token theme with no per-page palette"></td>
</tr>
</table>

**Atlas** is one HTML file built only from the kit's tokens and rules. The hero
figure leads at 3x the body size, the three breakdowns are three different
shapes rather than three identical cards, the range tabs move the numbers, and
the table headers really sort. [Open it.](https://plugin87.github.io/ux-ui-agent-skills/showcase/)

<img src=".github/images/terminal-dark.png" alt="Meridian Terminal: a trading desk screen with a market ticker, candlestick chart with volume and moving average, order book with depth bars, cumulative depth curve, time and sales tape, watchlist sparklines, stacked area allocation, waterfall attribution, bubble chart and a correlation matrix">

**Meridian Terminal** is the density test: ten chart types on one screen, every
one inline SVG drawn from the same tokens, with no chart library.
[Open it](https://plugin87.github.io/ux-ui-agent-skills/terminal/), or build one
with `/data-dashboard`.

<table>
<tr>
<td width="50%"><img src=".github/images/reference-app-light.png" alt="Reference app in light theme: an Analytics screen led by one hero revenue metric, three smaller stats beneath it, a settings form, and a red Delete account action"></td>
<td width="50%"><img src=".github/images/reference-app-dark.png" alt="The same Analytics screen in dark theme, rendered from the same token theme with no per-page palette"></td>
</tr>
<tr>
<td><img src=".github/images/button-states-light.png" alt="Button harness in light theme showing primary, disabled, loading, secondary, danger and toggle states side by side"></td>
<td><img src=".github/images/button-states-dark.png" alt="The same button states in dark theme, with the destructive action still wearing the danger variant"></td>
</tr>
</table>

One theme, two modes, no per-page palette. The destructive action wears the
danger variant everywhere, and loading keeps full strength with a spinner
instead of borrowing the disabled dimming. Each of those is a rule a gate or the
critic enforces.

### Pages built with it

Five websites and twenty product screens, each one HTML file on the same token
theme, each passing the same gates. Click any of them to open it live.

<table>
<tr>
<td width="33%" valign="top"><a href="https://plugin87.github.io/ux-ui-agent-skills/sites/store/index.html"><img src="examples/thumbs/site-store.png" alt="A furniture shop: product grid, filters and a repairs tile at the end of the row"></a><br><b>Pellwood</b>, furniture store</td>
<td width="33%" valign="top"><a href="https://plugin87.github.io/ux-ui-agent-skills/sites/journal/index.html"><img src="examples/thumbs/site-journal.png" alt="A Thai editorial article about homes built to let floodwater through"></a><br><b>แผ่นดินต่ำ</b>, Thai long-form journal</td>
<td width="33%" valign="top"><a href="https://plugin87.github.io/ux-ui-agent-skills/sites/gov/index.html"><img src="examples/thumbs/site-gov.png" alt="A Thai government page for renewing a small-shop licence, with the steps and documents listed"></a><br><b>Permit renewal</b>, Thai government service</td>
</tr>
<tr>
<td width="33%" valign="top"><a href="https://plugin87.github.io/ux-ui-agent-skills/sites/launch/index.html"><img src="examples/thumbs/site-launch.png" alt="A product launch page for a hardware product"></a><br><b>Plinth by Nordun</b>, product launch</td>
<td width="33%" valign="top"><a href="https://plugin87.github.io/ux-ui-agent-skills/sites/local/index.html"><img src="examples/thumbs/site-local.png" alt="A Northern Thai restaurant page with menu, hours and location"></a><br><b>Ton Makham</b>, restaurant</td>
<td width="33%" valign="top"><a href="https://plugin87.github.io/ux-ui-agent-skills/templates/banking.html"><img src="examples/thumbs/tpl-banking.png" alt="A bank accounts screen with balances and recent transactions"></a><br><b>Harbor Bank</b>, accounts</td>
</tr>
<tr>
<td width="33%" valign="top"><a href="https://plugin87.github.io/ux-ui-agent-skills/templates/crm.html"><img src="examples/thumbs/tpl-crm.png" alt="A CRM pipeline board of deals by stage"></a><br><b>Cadence CRM</b>, sales pipeline</td>
<td width="33%" valign="top"><a href="https://plugin87.github.io/ux-ui-agent-skills/templates/emr.html"><img src="examples/thumbs/tpl-emr.png" alt="A clinical patient chart with vitals, medications and notes"></a><br><b>Meridian Health</b>, patient chart</td>
<td width="33%" valign="top"><a href="https://plugin87.github.io/ux-ui-agent-skills/templates/atc.html"><img src="examples/thumbs/tpl-atc.png" alt="An air traffic control approach sector console"></a><br><b>Nordvik Control</b>, air traffic approach</td>
</tr>
<tr>
<td width="33%" valign="top"><a href="https://plugin87.github.io/ux-ui-agent-skills/templates/genomics.html"><img src="examples/thumbs/tpl-genomics.png" alt="A clinical genomics screen reviewing BRCA2 variants"></a><br><b>Helix Genomics</b>, variant review</td>
<td width="33%" valign="top"><a href="https://plugin87.github.io/ux-ui-agent-skills/templates/daw.html"><img src="examples/thumbs/tpl-daw.png" alt="A digital audio workstation session with tracks and a mixer"></a><br><b>Verge Audio</b>, music session</td>
<td width="33%" valign="top"><a href="https://plugin87.github.io/ux-ui-agent-skills/templates/weather.html"><img src="examples/thumbs/tpl-weather.png" alt="A weather forecaster desk with charts and warnings"></a><br><b>Aldren Head</b>, forecast desk</td>
</tr>
</table>

---

## Apply a design system: before and after

`/apply-aesthetic` changes one layer: the tokens. Each page below is the
reference app above, the same file with the same components and rules, plus one
style block. `.github/brand/apply/build.mjs` reads every value in that block from
`design-systems/library/<name>/DESIGN.md`, the spec measured from that brand's
live site, and types no colour of its own.

<table>
<tr>
<td width="50%" valign="top"><b>Before</b>: the kit's default theme<br><img src=".github/images/reference-app-light.png" alt="The reference Analytics screen in the kit's default theme: white page, blue primary button, gray borders, rounded cards"></td>
<td width="50%" valign="top"><b>After</b>: Linear<br><img src=".github/images/applied-linear-app.png" alt="The same Analytics screen with Linear's measured tokens: near-black canvas, light gray pill buttons with dark text, hairline borders, a red Delete account button with white text"></td>
</tr>
<tr>
<td valign="top"><b>After</b>: Stripe<br><img src=".github/images/applied-stripe.png" alt="The same Analytics screen with Stripe's measured tokens: navy ink, Stripe purple primary button and toggle, 4px button corners and pale blue borders"></td>
<td valign="top"><b>After</b>: Vercel<br><img src=".github/images/applied-vercel.png" alt="The same Analytics screen with Vercel's measured tokens: off-white canvas, near-black pill buttons and toggle, gray text and borders"></td>
</tr>
</table>

All three pass real-render contrast in every state, axe-core, token by intent,
spacing and responsive from 280px. The first Linear build did not: Linear's
primary button is light with dark text, and the kit took the Delete button's
text from the same token, so it came out dark on red at 4.13:1. Destructive text
now has its own token, `semantic.text.on-destructive`, and `validate_contrast.py`
requires it on the destructive colour in both themes.

Two things the swap does not do. The brand faces (Inter Variable, Söhne, Geist)
are not installed here, so each page falls back to the spec's own stack and then
the kit's. The input shares the button's radius token, so on Linear and Vercel
it comes out pill shaped. Neither spec measured an input corner, so whether the
real sites draw it that way is not verified.

---

## What the gates catch

Left: a dashboard written the way a model writes it when nothing stops it. Right:
the reference app in this repo.

<table>
<tr>
<td width="50%" valign="top"><b>Statistical defaults</b><br><img src=".github/images/before-slop.png" alt="A generated-looking analytics dashboard: purple gradient header with emoji, four identical stat cards, grey low-contrast labels, tiny icon buttons, and a blue Delete Account button"></td>
<td width="50%" valign="top"><b>Built to the rules</b><br><img src=".github/images/reference-app-light.png" alt="The same dashboard built to the kit's rules: one hero revenue metric leading, three smaller stats, a settings panel, and a red Delete account action"></td>
</tr>
</table>

The left page is `tests/fixtures/bad/slop-screen.html`. What the gates print
about it:

| Gate | Verdict on the left page |
|---|---|
| Real-render WCAG | `x <h1> "Analytics Dashboard" 1.00:1 (need 3)`: white text on a gradient has no measurable background |
| State-aware WCAG | `x default "Save Changes" 1.00:1 (need 4.5) [rgb(255,255,255) on rgb(255,255,255)]`: 6 states below AA |
| Target size (2.5.8) | `x button.icon-btn is 15.3x16 (min 24x24)` |
| Responsive | `x @280px overflow +820px (widest: div.card)` |
| axe-core | `SERIOUS target-size` |
| Slop tells | HIGH: hardcoded indigo-purple gradient, single radius, one flat shadow, `#000` on `#fff` |
| Taste audit | HIGH: biggest heading 24px vs 14px body = 1.7x, not a display scale |
| Token by intent | `x "Delete Account" is destructive but filled with rgb(99, 102, 241) (hue 239deg, not a danger colour)` |
| No emoji | `x slop-screen.html:55: emoji/pictograph`: a chart glyph in the `<h1>` |
| No hardcoded values | `FAIL: 63 hardcoded value(s)` |

Ten gates reject it, none on a matter of taste, and the right page passes all
52. `tests/meta/browser-gates.test.mjs` pins every row, so the table cannot rot.

---

## What the number covers, and what it does not

The kit ships **52 objective gates** behind one command:

```bash
node scripts/accuracy_report.mjs     # 52/52 or it fails, no partial credit
```

**34 of them open a real browser, so they need one installed.** In a clone, run
`npm install && npx playwright install chrome` once. Without a browser those 34 report `REQUIRED, FAILING`
under `accuracy_report.mjs`, which is the honest answer. Run on its own, a render
gate prints `SKIPPED` and exits 0, so run single gates through `scripts/gate.mjs`
(or with `DS_REQUIRE_BROWSER=1`) when you read the exit code. Every skill does.

Stated exactly: 34 of the 52 checks open a real browser and measure **rendered
HTML**: the component harnesses, the industry screens, the reference app, the
live demo, the starter template, and the React source compiled and
server-rendered. The other 18 read
files: token JSON and aliases, contrast math on the token source, component
specs, hardcoded values, theme references, emoji, hooks, the instruction surface
and destructive intent in framework source. `tests/meta/counts.test.mjs` derives
that split from the gates themselves and fails if this paragraph drifts.

**Vue and Swift get file-level checks only.** Nothing renders them, so no
contrast, state, axe, target-size or responsive gate has measured a `.vue` or
`.swift` file, and the 52/52 says nothing about them.

That is correctness, not quality:

| Question | Answer | How |
|---|---|---|
| Is it correct? | Measured, all or nothing | `node scripts/accuracy_report.mjs` gives a real `N/N` |
| Is it any good? | Judged, never scored | `/critique`: a critic in a separate context that renders the work, clicks every control and argues for rejection |
| Did the agent follow the rules? | Counted per session from the hooks | `/observe`: pages edited and measured, Stop-hook blocks, findings left open |
| Does it hold on a cold start? | Measured one brief at a time | `node evals/run.mjs <brief-id>` points 15 objective gates at what an agent produced from a brief |

The critic is scored too. `tests/fixtures/critic/` holds four pages with fourteen
seeded design defects, and every one of those pages passes all 52 gates, so
catching them takes judgement. `node evals/score_critic.mjs` scores a critique
against the key and says in its own output that the number is a floor.

**A cold start came back as rework.** Two subagents got a brief and a fresh
project with no example screens, and nothing else. Both scored 14/14 on the
objective eval. The critic still sent both back with eight findings, five Major,
none of them measurable: an empty state that reads as a failed load, a toast
claiming a project was created over a list that never changed. The outputs were
never edited; the findings were spent on the kit, and one became the gate
`verify_interactive.mjs`. The whole log, including what is still unproven:
[evals/RESULTS.md](evals/RESULTS.md).

---

## Other agents

The kit works with **Codex, Cursor, Copilot, Jules, Aider, VS Code** and about
twenty more through the open `AGENTS.md` convention, and with **Gemini CLI and
Antigravity** through `GEMINI.md` and `.agents/skills/`.

| | Claude Code | AGENTS.md | Gemini CLI, Antigravity |
|---|---|---|---|
| Tokens, components, taste, accessibility, design systems | yes | yes | yes |
| All 52 gates | yes | yes | yes |
| Doctrine | yes | yes | yes, in `GEMINI.md` |
| Skills that load on demand | 26 | no, the doctrine is inlined | 23 ported |
| Hooks that fire whether or not the model remembers | yes | no | no |
| `/critique` in a separate context | yes | no | no |

The hooks are the real difference. On Claude Code three rules hold without the
model choosing to follow them; elsewhere every rule is a request and the gates
run when you run them. Setup: [docs/AGENTS-SETUP.md](docs/AGENTS-SETUP.md).

---

## Documentation

| Where | What is in it |
|---|---|
| [docs/INSTALL.md](docs/INSTALL.md) | Every install route, what each one installs and what it leaves out |
| [docs/GUIDE.md](docs/GUIDE.md) | How the skills compose, the repo map, token architecture, frameworks, interop, starting a new product |
| [docs/MCP.md](docs/MCP.md) | The six MCP tools and their exit codes |
| [design-systems/catalog.md](design-systems/catalog.md) | All 2,144 design systems (GitHub's folder view lists only the first 1,000) |
| [CLAUDE.md](CLAUDE.md) and [.claude/rules/](.claude/rules/) | The brief the agent reads, and the depth behind it |
| [scripts/](scripts/) | Every gate, readable. [hooks/](hooks/), [mcp/](mcp/) and [bin/cli.js](bin/cli.js) hold the rest |
| [stats.json](stats.json) | Every count this README states, computed from the files. `npm test` fails if they disagree |
| [SECURITY.md](SECURITY.md) | What `init` writes, what each hook does, the one network request, no telemetry |
| [CHANGELOG.md](CHANGELOG.md) | Every release, newest first |

---

## Contributing

Pull requests are not merged here: every line is written by the maintainer. What
is wanted, and credited by name in the changelog, is a **gate gap** (a gate that
said yes to work it should have caught), a **reproduction**, or a **proposal**.
Forking is welcome. The bar for anything that ships is
`node scripts/accuracy_report.mjs` (52/52) and `npm run test:gates` (every gate
still rejects its broken fixture). Details in [CONTRIBUTING.md](CONTRIBUTING.md);
[CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) applies everywhere in the project.

## License

[MIT](LICENSE). Copyright (c) 2026 **Thientan Soparat** ([@plugin87](https://github.com/plugin87)).
