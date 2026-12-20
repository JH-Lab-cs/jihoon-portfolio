# Jihoon Lee

A bilingual static portfolio about building PACK JOB, a Rust file converter,
a Windows preview tool, three personal editor builds and earlier projects.
English is the default. The
[Korean edition](https://jh-lab-cs.github.io/jihoon-portfolio/ko/) uses the
same content structure and assets as the
[English edition](https://jh-lab-cs.github.io/jihoon-portfolio/).

## Development

Use Node.js 24 and npm. The published site has no package dependencies.

```sh
npm ci
npm run build
npm run dev
```

The preview serves `dist/` at `http://127.0.0.1:4173`. Rebuild after edits.
The build generates the tracked HTML files and the separate deployment tree
in `dist/`. It copies only assets listed in `content/media.mjs` and `_headers`.
Edit the source modules and commit the regenerated HTML together.

## Editing

- `content/site.mjs` holds navigation, contact details and interface copy.
- `content/projects.mjs` and `content/products.mjs` pair product introductions
  with engineering decisions, trade-offs, results and limits by slug.
  List the main programming languages in `languages` and keep engines,
  frameworks, platforms and topics in `tags`. The earlier projects table,
  project list and case studies share the same language list. Case studies
  display languages and other technologies separately.
- `content/walkthroughs.mjs` and `content/evidence.mjs` provide execution
  steps, edge cases and source references for the ten main case studies.
  The archive has its own verification and reuse notes.
- `content/engineering.mjs` links six backend topics and thirteen shorter
  investigations to the corresponding sections of each project.
- `content/media.mjs` defines the featured order, image dimensions and
  screenshot captions. Keep both languages in sync when adding a project.
- `scripts/render.mjs` generates routes, shared layouts and articles.
  `scripts/figures.mjs` and `scripts/icons.mjs` supply the inline figures and icons.
- `style.css` defines the responsive layouts. `script.js` adds keyboard
  navigation, note selection, the desk toggle, the reading guide and the
  interactive packet and rehearsal examples.

On desktop the developer introduction and the selected project sit in two
aligned rows. PACK JOB opens with the game itself on the homepage and About
page. Its project page shows a round, the mimic's five slots and the co-op
development notes before the network case study. Forma leads with the
privacy concern that prompted local conversion, then explains the Rust
implementation. On narrow screens the artwork and copy stack. With JavaScript
disabled, the project tabs link directly to full articles and the packet
comparison still shows the four-player calculation. The language switch
keeps the current page and, with JavaScript, the selected note or section.

## Verification and deployment

```sh
npm test
npm run lint
npm run typecheck
SITE_BASE_PATH=/jihoon-portfolio/ npm run build
git diff --check
```

Tests cover both languages, the eleven product routes, both 404 pages, static
asset boundaries, local links, keyboard behavior, all 1,392 sizes in the
PACK JOB figure and the 49 selectable reading speeds in Forma Slides. The HTTP test starts a temporary server on `127.0.0.1:4174`.
For visual review, check both homepages at a desktop width and a phone width,
switch notes and languages, and follow each featured link. Check that the
game opens at its introduction, the cargo example expands, and the tools
open their respective notes.

The `Verify and deploy portfolio` workflow runs the checks on pull requests
and pushes to `main`. Only pushes to `main` and manual runs on `main` publish
`dist/` to GitHub Pages. The deployment prefix keeps the error page inside the
project at unknown nested URLs. Running `npm run build` without a prefix
restores the localhost preview. GitHub Pages serves the English 404 with a
Korean language link. The pages include a meta CSP and referrer policy.
The local server also sends HTTP security headers.

## Artwork and product evidence

The home and About pages share a dusk illustration with a railway that
continues onto the developer's monitor. A separate pixel mimic sits beside
the plant on the left windowsill. The overlay uses the illustration's
1672 × 941 coordinates so both layers crop together on smaller screens.
Hover over the artwork to reveal the ASCII toggle in either view. Moving
the pointer away hides the button and keeps the current view. Keyboard
users can tab to the button. On touchscreens, tap the picture to reveal
the button each time.

The ASCII view renders plain characters on a solid background. The wide
and compact layouts use [162 × 54](content/desk-wide.txt) and
[108 × 36](content/desk-compact.txt) text grids. Character density follows
the brightness of each cell. Directional strokes trace strong edges.
The browser adds color to runs of characters on the first toggle.

After changing the artwork or the mimic's position, run
`node scripts/desk-ascii.mjs` with FFmpeg on your path, then run
`npm run build` and commit both text files and the regenerated pages.
FFmpeg decodes the local artwork and places the mimic for sampling.
Normal builds and tests read the checked-in grids without FFmpeg.

The PACK JOB project uses the game's supplied capsule art. Neither image
is gameplay evidence. The Rust tool covers use the apps' own icons. Their screenshots
show sample files in the Windows x64 builds running under Wine.

The original site provided three more screenshots.

- `assets/screens/placia-atlas.webp` and `placia-capsules.webp` are English
  exports from the iOS simulator. The Placia release screenshot README and
  `Placia/App/StoreScreenshotFixture.swift` describe the fixed Tokyo, Jeju
  and Taipei sample data used by the in-development app.
- `assets/screens/whiskory-collection.png` shows the signed-out local web
  app on September 5, 2026. The empty collection and development badge are
  visible. The screenshot contains no personal collection or account details.

## Engineering evidence

The December 20, 2026 review covers the featured projects and three editor adaptations.

- PACK JOB covers the co-op cleanup mode and the secondary prop hide-and-seek
  mode. The maximum packet size is calculated from the layout and wire format.
  The local PlayMode sample covers 128 seeds. Live network performance remains
  outside the scope of that test.
- Forma uses two recorded runs with 100 hard links to the same PNG on Apple
  Silicon. Time to list readiness includes a 0.6-second wait. Peak memory is
  a sampled sum over processes during the first scroll.
- folder preview documents shortcut focus changes and viewer exits under Wine.
  Native Explorer behavior still needs a separate check.

The editor pages document only the changes made to the upstream applications.
Their screenshots show the sample projects in the Korean interface.

- Forma Photo extends PhotoCraft 0.24.6 with sprite tools. The example uses
  the original exported 104 × 138 PNG and its trim offset from sprites.json.
- Forma Slides extends DeckCraft 0.20.0 with a rehearsal panel. Its sample
  includes 193 characters across five visible slides. The reading speed
  ranges from 120 to 600 characters per minute in increments of 10.
- Forma Write extends WordCraft 0.21.0 with dialogue validation and export.
  The example compares a deliberately repeated ID with the corrected last
  entry in the five-line JSON file.

The earlier projects retain the evidence and limitations of the September 2026
review. Independent development with AI assistance is disclosed on the site.

- Placia — identity/session checkpoint at commit `159b25c`, transaction migration,
  email-exchange concurrency regression tests, and the September 6 device-recovery
  checkpoint. Additional notes cover refresh-token replay, authenticated encrypted
  retries, and recovery-root succession. The newer checkpoint records 241 unit/HTTP
  tests and 113 PostgreSQL tests for the full backend suite.
- Whiskory — mobile stage 0 checkpoint dated September 5, 2026, route allowlist,
  deployment-environment validation, and HTTP boundary checks. Additional evidence
  comes from recommendation quota transactions and their recorded staging checks,
  canonical visibility validation in moderation transactions, and malformed-name
  recovery tests for existing moderation records.
- Resol Routine — local completion and vocabulary synchronization documents,
  synchronization schema and account/parent-report integration tests. Event keys
  are scoped to student, device, and idempotency key. Related notes cover aggregation
  after commit, relationship-plus-entitlement authorization, and account deletion.
- Quant Research — v10.66 research-repair archive, repair report, Linux test log,
  and mutation results. Recorded tests are not investment outcomes.
- Resol App — Math — recorded retirement and archive integrity checks.
  Its reuse catalog preserves six feature collections, dependency maps, tests,
  source hashes, and remaining Flutter dependencies. The archived snapshot records
  25 passing tests and an analyzer exit code of 1 with 91 informational findings.
  A Dart import-boundary CLI elsewhere in the archive includes usage examples
  and self-tests. Cross-project adoption has not been established.

Use project-relative references and sample data for published evidence.
Keep credentials, personal photos and private source files out of the repository.
