# Jihoon Lee

A bilingual software portfolio featuring PACK JOB, Formelt and Placia.
The site connects performance and reliability decisions to playable footage,
measurements and database integration tests. English is the default. The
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

- `content/site.mjs` holds navigation, contact details, the published URL,
  project filter labels and interface copy. About describes how I use AI
  and how I verify changes.
- `content/projects.mjs` and `content/products.mjs` pair product introductions
  with engineering decisions, trade-offs, results and limits by slug.
  List the main programming languages in `languages` and keep engines,
  frameworks, platforms and topics in `tags`. The earlier projects table,
  project list and case studies share the same language list. Case studies
  display languages and other technologies separately. Each project's
  localized `category` appears in the index and article. Featured projects
  also show the same category beside the name on the homepage.
  Use `field` to group projects in the index and `contribution` to
  describe the work I did on each project in both languages.
- `content/walkthroughs.mjs` and `content/evidence.mjs` provide execution
  steps, edge cases and source references for the ten main case studies.
  The archive has its own verification and reuse notes.
- `content/engineering.mjs` links six backend topics and thirteen shorter
  investigations to the corresponding sections of each project.
- `content/highlights.mjs` sets the featured order, result, scope, evidence link
  and verification date shared by the home, project and About pages. Use
  `preview` for the problem and outcome on Home and `decision` for the
  reasoning behind the implementation on the project page. Keep test
  conditions and raw measurements in the corresponding study. Dates
  identify evidence checkpoints, not employment periods. Keep the project
  index in `content/projects.mjs` in the same order for these three entries.
- `content/media.mjs` lists the assets, image dimensions, screenshots and video.
  The index uses the PACK JOB capsule, the Formelt WebP preview and the first
  Placia screenshot. Social previews use the published URL and a landscape
  image. The desk illustration covers pages without a landscape preview.
- `scripts/render.mjs` generates routes, shared layouts and articles.
  `scripts/figures.mjs` and `scripts/icons.mjs` supply the inline figures and icons.
- `style.css` defines the responsive layouts. `script.js` adds keyboard
  navigation, note selection, the desk toggle, the reading guide and the
  interactive packet and rehearsal examples.

All three results are visible before selecting a project. The selector runs
horizontally on desktop and vertically on narrow screens. With JavaScript
disabled, each result links to its article. The language switch keeps the
current page and, with JavaScript, the selected note, section or project
filter. The index shows every project when scripts are disabled. The packet
calculator still displays the maximum four-player calculation without scripts.
On phones, selecting a featured project brings its preview into view if the
title would fall below the screen. Reduced motion uses an instant scroll.
On project pages up to 760px wide, the role appears below the introduction.
Wider layouts keep the same text in the sidebar.
The detailed execution steps, edge cases and related engineering notes use
native disclosures. Links to individual notes expand the matching section.
Opening a disclosure in a case study updates the language switch so it can
open the same section in the other language.
Home and About share one greeting per language in `content/site.mjs`.
Check the heading, project types, result labels and tables at narrow widths
in both languages. Expand the Formelt timing comparison at `#encoding-time`.

Keep `projects/forma/` and `#note-forma` for links to the converter after its
rename to Formelt. Forma Photo, Slides and Write retain their original names.
The Windows folder preview utility remains in the project index.

The converter page opens with a full-size link to the WebP preview.
The MP4 benchmarks at `#encoding` and `#encoding-time` are grouped under
`#verification`. The current Formelt 1.3.2 study includes
`#implementation-evidence`. The Forma 1.0 preview study starts at
`#engineering` and uses `#preview-verification` and `#preview-evidence`.
Keep each study's measurements, scope and references together.

The desktop checks at `#device-checks` cover a separate run of the packaged
app on an M4 Mac with macOS 27.3.1 on December 27, 2026. Each row reports
the largest sampled sum of resident memory for the app and its children,
at roughly 0.3-second intervals. The MOV and MP4 had matching audio and
video stream hashes. The 106-byte difference in container size exposed a
rounding issue in the UI. The corrected labels were checked with the same
clip in Korean, English and Simplified Chinese.

The Formelt 1.3.2 results at `#performance` use [40 paired measurements](assets/formelt-1.3.2-performance.csv)
from December 27, 2026. Each pair compares two release builds on the same
synthetic input on an M4 Mac. The tables show medians per build after
warm-up. Each test has five pairs except WebP, which includes ten more
because the initial timings varied widely. The time columns use milliseconds.
For the batch and single-file tests, `with_check` includes file inspection.
The 96-file result (4.66 to 1.80 seconds) uses this total time. Preview
and AI timings cover the worker process, with peak RSS in MiB. Blank cells
indicate metrics outside that test. The output files matched byte for byte
in all pairs. The separate 2,000-file run only tested the updated build.

The file size check at `#mp4-limits` uses the [36-run measurement log](assets/formelt-1.3.2-mp4.csv).
The Formelt 1.3.2 worker encoded FFmpeg testsrc and testsrc2 MOV clips with
mono audio on an M4 Mac with 16 GB of memory and macOS 27.0.1. Each input
had two size limits and three runs per limit. The table shows the largest
MP4 per resolution and limit. File sizes are in decimal bytes. The CSV
records elapsed milliseconds from starting the encode worker through exit.
It excludes input inspection and output verification. Times varied widely.
The audio check verifies a nonzero decoded signal. The source check compares
SHA-256 before and after conversion. The test did not rate visual or audio
quality. Keep only synthetic measurements in the public log.

## Verification and deployment

```sh
npm test
npm run lint
npm run typecheck
SITE_BASE_PATH=/jihoon-portfolio/ npm run build
git diff --check
```

Tests cover both languages, the eleven product routes, both 404 pages, static
asset boundaries, share cards, local links, project filters, keyboard
behavior, all 1,392 sizes in the
PACK JOB figure and the 49 selectable reading speeds in Forma Slides. The HTTP test starts a temporary server on `127.0.0.1:4174`.
For visual review, check both homepages at a desktop width and a phone width,
switch notes and languages, and follow each featured link. Check that the
gameplay clip plays and seeks on demand, the cargo example expands, the
packet calculator updates, and each project links to the matching evidence.
Check the GitHub and email links on Home and About in each language.
Check the project filters at phone width and switch languages with
a filter active. Check the three thumbnail crops and the role and
upstream credits on the editor pages.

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

The PACK JOB homepage uses the supplied G5 Night B header (920 × 430).
The video poster uses the matching main capsule (1232 × 706). Both PNGs
are artwork. The video itself is a silent 30.8-second edit of local Unity
review captures from December 6–14, 2026. It shows the mimic taking cargo,
mop and sponge actions from player and teammate viewpoints, the pressure
washer, a monster encounter and a passenger launch. The final close-up is a
half-speed replay. These are scripted development scenes, not a continuous
round or a live Steam session. Replace the clip and its description together.
The local server supports seeking with single byte ranges.

The Formelt 1.3.2 screens use an original lake illustration, a sample icon
and a multilingual filename. Media formats use locally installed tools.
The historical encoder measurements below used an earlier bundled build.
The Forma 1.0 queue and folder preview captures show Windows x64 builds
under Wine. The Placia and Formelt covers use the apps' own artwork.

The original site provided three more screenshots.

- `assets/screens/placia-atlas.webp` and `placia-capsules.webp` are English
  exports from the iOS simulator. The Placia release screenshot README and
  `Placia/App/StoreScreenshotFixture.swift` describe the fixed Tokyo, Jeju
  and Taipei sample data used by the in-development app.
- `assets/screens/whiskory-collection.png` shows the signed-out local web
  app on September 5, 2026. The empty collection and development badge are
  visible. The screenshot contains no personal collection or account details.

## Engineering evidence

Evidence comes from separate dated reviews of the game, apps and editors.

- PACK JOB covers the co-op cleanup mode and the secondary prop hide-and-seek
  mode. The maximum packet size is calculated from the layout and wire format.
  The local PlayMode sample covers 128 seeds. Live network performance remains
  outside the scope of that test.
- Formelt 1.3.2 (December 21, 2026) compares two-pass MP4 settings on
  Apple Silicon. Three alternating runs per setting used the same FFmpeg
  and synthetic inputs. Median peak encoder RSS changed from 126.2 to
  115.6 MiB for 1080p and 369.5 to 344.8 MiB for 4K. The files matched
  byte for byte. This excludes the UI, Rust worker and Windows runtime.
- A separate Formelt 1.3.2 comparison on December 26, 2026 timed both
  passes of the bundled FFmpeg 9.1 on an M4 Mac. The input was a silent
  five-second 3840 × 2160 H.264 test pattern at 24 fps (FFmpeg `testsrc2`,
  libx264, veryfast, CRF 18). The output used the app's 4K two-pass
  settings at 8 Mbps. Only decoder and filter thread counts changed.
  The encoder kept two threads. After one warm-up per setting, I ran
  the sequence 2, 1, 1, 2 three times. The medians for two threads each
  and one each were 9.56 and 9.42 seconds of wall time and 430.1 and
  395.4 MiB of peak RSS, respectively. The higher RSS of the two processes
  was used for each run. All twelve files matched byte for byte. The run
  times ranged from 8.44 to 11.86 seconds and 6.81 to 11.86 seconds,
  respectively. The timing difference is inconclusive. Peak RSS ranged
  from 430.0 to 430.6 MiB and 384.5 to 396.6 MiB, respectively.
- The earlier Forma 1.0 benchmark uses two recorded runs with 100 hard links to the same PNG on Apple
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

The projects below retain the scope of the September 2026 review. Independent development with AI assistance is disclosed on the site.

- Placia — identity/session checkpoint at commit `159b25c`, transaction migration,
  email-exchange concurrency regression tests, and the September 6 device-recovery
  checkpoint. Additional notes cover refresh-token replay, authenticated encrypted
  retries, and recovery-root succession. The newer checkpoint records 241 unit/HTTP
  tests and 113 PostgreSQL tests for the full backend suite. The highlighted
  test checks 12 concurrent identical sign-in exchanges using the same
  idempotency key, identical responses, one new account and one session.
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
