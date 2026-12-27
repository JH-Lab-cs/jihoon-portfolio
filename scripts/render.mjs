import { hash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { posix } from 'node:path';
import { copy, contactEmail, github, locales, projectFilters, publicSite, role } from '../content/site.mjs';
import { capabilities, investigations } from '../content/engineering.mjs';
import { projects } from '../content/projects.mjs';
import { productProfiles } from '../content/products.mjs';
import { walkthroughs } from '../content/walkthroughs.mjs';
import { icon } from './icons.mjs';
import { engineeringFigure, mimicFigure, gameplayFigure, encodingFigure, fileSizeStudy, performanceStudy, deviceChecks, retryFigure } from './figures.mjs';
import { covers, desk, editors, projectMedia, formeltPreview, mp4Trials, performanceTrials } from '../content/media.mjs';
import { encodingStudy, highlights } from '../content/highlights.mjs';
import { implementationEvidence, previewEvidence } from '../content/evidence.mjs';

/** @typedef {'en' | 'ko'} Locale */
/** @typedef {typeof projects[number]} Project */
const illustratedProjects = [...covers, ...editors];

// The pages share presentation and behavior, including the linked project panels.
const assetVersion = hash('sha256', ['style.css', 'script.js'].map((file) =>
  readFileSync(new URL(`../${file}`, import.meta.url), 'utf8')).join('\n')).slice(0, 12);

/** @param {string} value */
export function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (character) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character] ?? character);
}
/** @param {Locale} locale @param {string} page */
export function pagePath(locale, page) {
  const prefix = locale === 'ko' ? 'ko/' : '';
  if (page === 'home') return `${prefix}index.html`;
  if (page === 'not-found') return `${prefix}404.html`;
  return `${prefix}${['projects', 'contact'].includes(page) ? page : `projects/${page}`}/index.html`;
}
/** @param {string} from @param {string} to */
export function relativeLink(from, to) {
  return posix.relative(posix.dirname(from), to) || posix.basename(to);
}
/** @param {string} value */
export function normalizeBasePath(value) {
  const path = value.endsWith('/') ? value : `${value}/`;
  if (!value.startsWith('/') || !/^\/(?:[A-Za-z0-9_-][A-Za-z0-9._-]*\/)*$/.test(path)) {
    throw new Error('SITE_BASE_PATH must be an absolute path with safe directory segments.');
  }
  return path;
}
/** @param {Locale} locale @param {string} page @param {string} basePath */
function helpers(locale, page, basePath = '/') {
  const path = pagePath(locale, page);
  return {
    c: copy[locale],
    /** @param {string} target */
    href: (target) => page === 'not-found' ? `${basePath}${pagePath(locale, target)}` : relativeLink(path, pagePath(locale, target)),
    /** @param {string} asset */
    asset: (asset) => page === 'not-found' ? `${basePath}${asset}` : relativeLink(path, asset),
  };
}
/** @param {Project} project @param {Locale} locale */
function productProfile(project, locale) {
  const profile = productProfiles.find((item) => item.slug === project.slug);
  if (!profile) throw new Error(`Missing product profile: ${project.slug}`);
  return profile[locale];
}

/** @param {string} slug */
function findProject(slug) {
  const project = projects.find((item) => item.slug === slug);
  if (!project) throw new Error(`Missing project: ${slug}`);
  return project;
}

/** @param {Locale} locale @param {string} slug */
function projectPreview(locale, slug) {
  if (slug === 'pack-job') {
    const capsule = covers.find((item) => item.slug === slug);
    if (capsule) return { ...capsule, alt: copy[locale].gameAlt };
  }
  const screen = slug === 'forma' ? formeltPreview : projectMedia.find((item) => item.project === slug)?.images[0];
  if (screen) return { ...screen, alt: screen[locale].alt };
}

/** @param {Locale} locale @param {string} page @param {string} title @param {string} description */
function shareMetadata(locale, page, title, description) {
  if (page === 'not-found') return '<meta name="robots" content="noindex">';
  const preview = projectPreview(locale, page);
  // A landscape image stays readable when a social platform crops the card.
  const image = preview && preview.width > preview.height ? preview : { ...desk, alt: copy[locale].shareAlt };
  const src = new URL(image.src, publicSite).href;
  const url = new URL(pagePath(locale, page).replace(/index\.html$/, ''), publicSite).href;
  const name = locale === 'ko' ? '이지훈' : 'Jihoon Lee';
  const heading = page === 'home' ? title.replace(' | JIHOON', '') : title.replace(/JIHOON$/, name);
  const type = projects.some((project) => project.slug === page) ? 'article' : 'website';
  return `<meta property="og:type" content="${type}">
  <meta property="og:site_name" content="${name}">
  <meta property="og:locale" content="${locale === 'ko' ? 'ko_KR' : 'en_US'}">
  <meta property="og:locale:alternate" content="${locale === 'ko' ? 'en_US' : 'ko_KR'}">
  <meta property="og:url" content="${escapeHtml(url)}">
  <meta property="og:title" content="${escapeHtml(heading)}">
  <meta property="og:description" content="${escapeHtml(description)}">
  <meta property="og:image" content="${escapeHtml(src)}">
  <meta property="og:image:type" content="${image.src.endsWith('.png') ? 'image/png' : 'image/webp'}">
  <meta property="og:image:width" content="${image.width}">
  <meta property="og:image:height" content="${image.height}">
  <meta property="og:image:alt" content="${escapeHtml(image.alt)}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeHtml(heading)}">
  <meta name="twitter:description" content="${escapeHtml(description)}">
  <meta name="twitter:image" content="${escapeHtml(src)}">
  <meta name="twitter:image:alt" content="${escapeHtml(image.alt)}">`;
}

/** @param {Locale} locale @param {string} page @param {string} content @param {string} title @param {string} description @param {string} basePath */
function layout(locale, page, content, title, description, basePath = '/') {
  const { c, href, asset } = helpers(locale, page, basePath);
  const languageLink = /** @param {Locale} lang */ (lang) => page === 'not-found'
    ? `${basePath}${pagePath(lang, page)}` : relativeLink(pagePath(locale, page), pagePath(lang, page));
  const workActive = !['home', 'contact', 'not-found'].includes(page);
  const version = `?v=${assetVersion}`;
  return `<!DOCTYPE html>
<html lang="${locale}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="${escapeHtml(description)}">
  ${shareMetadata(locale, page, title, description)}
  <meta name="theme-color" content="#171823">
  <meta name="referrer" content="strict-origin-when-cross-origin">
  <meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self'; font-src 'self'; connect-src 'none'; object-src 'none'; base-uri 'none'; form-action 'none'">
  <title>${escapeHtml(title)}</title>
  <link rel="alternate" hreflang="en" href="${languageLink('en')}">
  <link rel="alternate" hreflang="ko" href="${languageLink('ko')}">
  <link rel="icon" href="${asset('assets/favicon.svg')}" type="image/svg+xml">
  <link rel="stylesheet" href="${asset('style.css')}${version}">
  <script src="${asset('script.js')}${version}" defer></script>
</head>
<body id="top" data-page="${escapeHtml(page)}">
  <a class="skip-link" href="#main">${c.skip}</a>
  <header class="site-header container">
    <a class="brand" href="${href('home')}" aria-label="Jihoon Lee — ${c.home}">${icon.cursor}Jihoon Lee</a>
    <nav class="site-nav" id="site-nav" aria-label="${locale === 'en' ? 'Main navigation' : '주요 메뉴'}">
      <a href="${href('projects')}"${workActive ? ' class="is-active"' : ''}${page === 'projects' ? ' aria-current="page"' : ''}>${c.nav[0]}</a>
      <a href="${href('contact')}"${page === 'contact' ? ' aria-current="page"' : ''}>${c.nav[1]}</a>
    </nav>
    <div class="language-switch" aria-label="${locale === 'en' ? 'Language' : '언어'}">
      ${locales.map((lang) => `<a href="${languageLink(lang)}" lang="${lang}" hreflang="${lang}" aria-label="${lang === 'ko' ? '한국어' : 'English'}"${locale === lang ? ' aria-current="true" hidden' : ''}>${lang.toUpperCase()}</a>`).join('')}
    </div>
    <button class="menu-toggle" type="button" aria-controls="site-nav" aria-expanded="false" aria-label="${c.menu}" data-open-label="${c.menu}" data-close-label="${c.closeMenu}"><span></span><span></span></button>
  </header>
  <main id="main" tabindex="-1">${content}</main>
  <footer class="site-footer container">
    <span>© <span data-current-year>2026</span> Jihoon Lee</span>
    <a href="mailto:${contactEmail}">${contactEmail}</a>
    <a href="#top">${c.backTop} <span aria-hidden="true">↑</span></a>
  </footer>
</body>
</html>
`.replace(/^[ \t]+\n/gm, '');
}

/** @param {Locale} locale @param {string} page @param {Project} project */
function coverImage(locale, page, project) {
  const { c, asset } = helpers(locale, page);
  const cover = illustratedProjects.find((item) => item.slug === project.slug);
  if (!cover) return '';
  const isGame = project.slug === 'pack-job';
  const caption = escapeHtml(cover[locale]);
  return `<div class="cover-art ${isGame ? 'capsule' : 'app-cover'}" data-cover="${escapeHtml(project.slug)}">
    <img src="${asset(cover.src)}" width="${cover.width}" height="${cover.height}" alt="${isGame ? c.gameAlt : ''}">
    ${isGame ? '' : `<div><strong>${escapeHtml(project.name)}</strong><span>${caption}</span></div>`}
  </div>`;
}

const deskText = ['wide', 'compact'].map((size) => {
  const text = readFileSync(new URL(`../content/desk-${size}.txt`, import.meta.url), 'utf8').trimEnd();
  return `<span class="ascii-${size}" data-rows="${escapeHtml(text)}"></span>`;
}).join('');

/** @param {Locale} locale @param {string} page */
function deskImage(locale, page) {
  const { c, asset } = helpers(locale, page);
  return `<div class="pixel-art">
    <img src="${asset(desk.src)}" width="${desk.width}" height="${desk.height}" fetchpriority="high" alt="${c.deskAlt}">
    <svg class="desk-mimic" viewBox="0 0 ${desk.width} ${desk.height}" preserveAspectRatio="xMidYMid slice" shape-rendering="crispEdges" aria-hidden="true">
      <path fill="#100a2c" opacity=".68" d="M228 642h12v-4h30v2h19v2h10v2h8v4h-8v3h-15v2h-22v-2h-15v-3h-15v-2h-4z"/>
      <path fill="#090520" opacity=".72" d="M237 642h32v2h25v2h-7v2h-35v-2h-12v-2h-3z"/>
      <image href="${asset(desk.mimic.src)}" x="${desk.mimic.x}" y="${desk.mimic.y}" width="${desk.mimic.size}" height="${desk.mimic.size}"/>
    </svg>
    <span class="ascii" aria-hidden="true">${deskText}</span>
    <button class="art-mode" type="button" aria-label="${c.ascii}" aria-pressed="false" hidden>${icon.ascii}</button>
  </div>`;
}

/** @param {Locale} locale */
function socials(locale) {
  return `<div class="socials">
    <a href="${github}" rel="noopener noreferrer" target="_blank">${icon.git}GitHub ${icon.arr}</a>
    <a href="mailto:${contactEmail}">${icon.letter}${copy[locale].contact}<span class="sr-only"> ${contactEmail}</span></a>
  </div>`;
}

/** @param {Locale} locale @param {Project} project */
function projectLanguages(locale, project) {
  const label = copy[locale].languageLabel;
  return `<span class="language-line"><span class="language-label">${label}</span><small class="project-languages">${project.languages.map(escapeHtml).join(' · ')}</small></span>`;
}

/** @param {Project} project */
function projectStack(project) {
  return [...project.languages, ...project.tags].map(escapeHtml).join(' · ');
}

/** @param {Locale} locale */
function notes(locale) {
  const { c, href } = helpers(locale, 'home');
  return `<section class="dev-notes container" id="selected-work" aria-labelledby="notes-title">
    <div class="section-heading">
      <h2 id="notes-title">${c.notes}</h2>
      <a class="text-link" href="${href('projects')}">${c.allWork} ${icon.arr}</a>
    </div>
    <div class="note-links" aria-labelledby="notes-title">
      ${highlights.map((item) => {
        const project = findProject(item.slug);
        return `<a id="topic-${item.slug}" href="${href(item.slug)}" data-note="note-${item.slug}">
          <span class="note-title">
            <span class="note-name">${escapeHtml(project.name)}</span>
            <span class="note-type">${escapeHtml(project[locale].category)}</span>
          </span>
          <strong>${escapeHtml(item[locale].metric)}</strong>
          <span class="note-label">${escapeHtml(item[locale].label)}</span>
        </a>`;
      }).join('')}
    </div>
    ${highlights.map((item, index) => {
      const { slug, anchor } = item;
      const project = findProject(slug);
      const product = productProfile(project, locale);
      const proof = item[locale];
      return `<article id="note-${slug}" class="note-preview"${index ? ' hidden' : ''}>
        <a class="preview-art" href="${href(slug)}" aria-label="${escapeHtml(project.name)} — ${c.viewProject}">${coverImage(locale, 'home', project)}</a>
        <div class="note-body">
          <p class="meta">${projectStack(project)}</p>
          <h3>${escapeHtml(product.title)}</h3>
          <p>${escapeHtml(proof.preview)}</p>
          <div class="case-meta">
            <a class="text-link" href="${href(slug)}${slug === 'pack-job' ? '#gameplay' : ''}">${slug === 'pack-job' ? c.meetGame : c.viewProject} ${icon.arr}</a>
            <a class="text-link" href="${href(slug)}#${anchor}">${escapeHtml(proof.action)} ${icon.arr}</a>
          </div>
        </div>
      </article>`;
    }).join('')}
  </section>`;
}

/** @param {Locale} locale @param {'home' | 'forma'} page */
function editorLinks(locale, page) {
  const { c, asset, href } = helpers(locale, page);
  const home = page === 'home';
  const heading = home ? 'h2' : 'h3';
  return `<nav class="editor-strip${home ? ' container' : ''}" id="forma-editors" aria-labelledby="editors-title">
    <div>
      <${heading} id="editors-title">${escapeHtml(c.editors)}</${heading}>
      <p>${escapeHtml(c.editorsIntro)}</p>
    </div>
    <ul class="editor-links">
      ${editors.map((item) => `<li><a href="${href(item.slug)}">
        <img src="${asset(item.src)}" loading="lazy" alt="" width="${item.width}" height="${item.height}">
        <div><strong>${escapeHtml(findProject(item.slug).name)}</strong><span>${escapeHtml(item[locale])}</span></div>
        ${icon.arr}
      </a></li>`).join('')}
    </ul>
  </nav>`;
}

/** @param {Locale} locale */
function earlierWork(locale) {
  const { c, href } = helpers(locale, 'home');
  const others = projects.filter((p) => !highlights.some((item) => item.slug === p.slug) && !editors.some((item) => item.slug === p.slug));
  return `<section class="more-work container" aria-labelledby="more-title">
    <div class="section-heading">
      <h2 id="more-title">${c.other}</h2>
    </div>
    <table class="archive" aria-labelledby="more-title">
      <thead><tr>
        <th scope="col">${c.projectColumn}</th>
        <th scope="col">${c.summaryColumn}</th>
        <th scope="col">${c.languageLabel}</th>
      </tr></thead>
      <tbody>${others.map((project) => `<tr>
        <th scope="row"><a href="${href(project.slug)}">${escapeHtml(project.name)}${icon.arr}</a></th>
        <td>${escapeHtml(productProfile(project, locale).title)}</td>
        <td>${projectLanguages(locale, project)}</td>
      </tr>`).join('')}</tbody>
    </table>
  </section>`;
}

/** @param {Locale} locale */
function greeting(locale) {
  const [hello, name] = copy[locale].headline;
  return `<h1>${escapeHtml(hello)} <span class="profile-name">${escapeHtml(name)}<span>.</span></span></h1>`;
}

/** @param {Locale} locale */
export function renderHome(locale) {
  const c = copy[locale];
  return layout(locale, 'home', `
    <section class="hero container">
      ${deskImage(locale, 'home')}
      <div class="hero-copy">
        <p class="kicker">${escapeHtml(role)}</p>
        ${greeting(locale)}
        <p class="intro">${escapeHtml(c.intro)}</p>
        ${socials(locale)}
      </div>
    </section>
    ${notes(locale)}
    ${topics(locale)}
    ${earlierWork(locale)}
    ${editorLinks(locale, 'home')}`, c.siteTitle, c.description);
}

/** @param {Locale} locale */
function topics(locale) {
  const { c, href } = helpers(locale, 'home');
  return `<details class="topics container" id="approach">
    <summary>${c.approachTitle}</summary>
    <div class="capability-grid">
      ${capabilities.map((item) => `<a class="capability" href="${href(item.project)}#${item.anchor}">
        <span class="meta">${escapeHtml(findProject(item.project).name)}</span>
        <h3>${escapeHtml(item[locale].title)}</h3><p>${escapeHtml(item[locale].detail)}</p>
      </a>`).join('')}
    </div>
    <div class="reuse-practice"><h3>${c.reuseTitle}</h3><p>${c.reuseText}</p><a class="text-link" href="${href('resol-math')}#implementation">${c.reuseLink} ${icon.arr}</a></div>
  </details>`;
}

/** @param {Locale} locale */
export function renderProjects(locale) {
  const { c, href, asset } = helpers(locale, 'projects');
  return layout(locale, 'projects', `
    <section class="page-heading container">
      <h1>${c.workTitle}<span>.</span></h1><p>${c.workIntro}</p>
    </section>
    <section class="all-projects container" aria-label="${c.allWork}">
      <h2 class="sr-only">${c.allWork}</h2>
      <div class="project-filters" role="group" aria-label="${c.filterLabel}" hidden>
        ${projectFilters.map((filter) => {
          const suffix = filter.suffix ? `<span class="filter-extra">${escapeHtml(filter.suffix[locale])}</span>` : '';
          return `<button class="text-link" type="button" data-filter="${filter.id}" aria-pressed="${filter.id === 'all'}"><span>${escapeHtml(filter[locale])}${suffix}</span></button>`;
        }).join('')}
      </div>
      <span class="sr-only" role="status" data-project-count></span>
      ${projects.map((project, index) => {
        const product = productProfile(project, locale);
        const proof = highlights.find((item) => item.slug === project.slug)?.[locale];
        const preview = proof && projectPreview(locale, project.slug);
        return `<article class="project-card" data-field="${escapeHtml(project.field)}">
          <a class="project-link" href="${href(project.slug)}">
            <div class="identity">
              <p class="meta">${String(index + 1).padStart(2, '0')} / ${escapeHtml(project[locale].category)}</p>
              <h3>${escapeHtml(project.name)}</h3>
              <p class="status">${escapeHtml(project[locale].status)}</p>
              ${projectLanguages(locale, project)}
              ${preview ? `<img class="project-thumb" loading="lazy" decoding="async" src="${asset(preview.src)}" width="${preview.width}" height="${preview.height}" alt="">` : ''}
            </div>
            <div class="project-copy">
              <h4>${escapeHtml(product.title)}</h4>
              <p>${escapeHtml(product.summary)}</p>
              ${proof ? `<p class="list-result"><strong>${escapeHtml(proof.metric)}</strong> <span>${escapeHtml(proof.label)}</span></p>` : ''}
              <ul class="project-features">${product.workflow.map((item) => `<li>${escapeHtml(item.title)}</li>`).join('')}</ul>
            </div>
            ${icon.arr}
          </a>
        </article>`;
      }).join('')}
    </section>`, `${c.nav[0]} — JIHOON`, c.workIntro);
}
/** @param {Locale} locale @param {typeof investigations} notes @param {string} title */
function renderInvestigations(locale, notes, title) {
  const c = copy[locale];
  if (notes.length === 0) return '';
  return `<section class="related-engineering" id="related-engineering">
    <h2>${escapeHtml(title)}</h2>
    ${notes.map(({ id, [locale]: note }) => `<details class="engineering-note" id="${escapeHtml(id)}">
      <summary><h3>${escapeHtml(note.title)}</h3></summary>
      <dl>
        <dt>${c.challengeLabel}</dt><dd>${escapeHtml(note.scenario)}</dd>
        <dt>${c.solutionLabel}</dt><dd>${escapeHtml(note.solution)}</dd>
        <dt>${c.checkLabel}</dt><dd>${escapeHtml(note.check)}</dd>
      </dl>
    </details>`).join('')}
  </section>`;
}
/** @param {Locale} locale @param {Project} project */
function renderWalkthrough(locale, project) {
  const details = walkthroughs.find((item) => item.project === project.slug)?.[locale];
  if (!details) return '';
  const c = copy[locale];
  return `<details class="implementation-walkthrough" id="execution-flow"><summary>${c.showSteps}</summary><div class="invariant-note"><h3>${c.invariantLabel}</h3><p>${escapeHtml(details.invariant)}</p></div><h3>${c.flowLabel}</h3><ol class="execution-steps">${details.steps.map((step, index) => `<li><span aria-hidden="true">${String(index + 1).padStart(2, '0')}</span><div><h4>${escapeHtml(step.title)}</h4><p>${escapeHtml(step.detail)}</p></div></li>`).join('')}</ol><div class="scenario-table-wrapper"><table class="scenario-table"><caption>${c.scenariosLabel}</caption><thead><tr><th scope="col">${c.scenarioLabel}</th><th scope="col">${c.expectedLabel}</th></tr></thead><tbody>${details.checks.map(([scenario, expected]) => `<tr><th scope="row">${escapeHtml(scenario)}</th><td>${escapeHtml(expected)}</td></tr>`).join('')}</tbody></table></div><p class="walkthrough-scope">${escapeHtml(details.scope)}</p></details>`;
}

/** @param {Locale} locale @param {Project} project @param {string} title */
function renderOverview(locale, project, title) {
  const c = copy[locale];
  const isGame = project.slug === 'pack-job';
  const product = productProfile(project, locale);
  const steps = product.workflow.map((step, index) =>
    `<li><span aria-hidden="true">${String(index + 1).padStart(2, '0')}</span><div><h4>${escapeHtml(step.title)}</h4><p>${escapeHtml(step.detail)}</p></div></li>`
  ).join('');
  const example = isGame ? mimicFigure(locale) : '';
  return `<section id="overview" class="case-section product-overview"><h2>${escapeHtml(title)}</h2><p>${escapeHtml(product.context)}</p>` +
    `<h3>${isGame ? c.gameSystems : c.workflowLabel}</h3><ol class="product-workflow">${steps}</ol>${example}</section>` +
    renderProductScreens(locale, project);
}

/** @param {Locale} locale @param {typeof formeltPreview} screen @param {string} src @param {boolean} [lead] */
function renderScreen(locale, screen, src, lead = false) {
  const { title, alt, caption } = screen[locale];
  const label = escapeHtml(`${title} — ${copy[locale].fullImageLabel}`);
  const image = `<img src="${src}" width="${screen.width}" height="${screen.height}" alt="${escapeHtml(alt)}" ${lead ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
  return `<figure><a class="screen-image-link" href="${src}" target="_blank" rel="noopener" aria-label="${label}">${image}</a><figcaption><strong>${escapeHtml(title)}</strong><p>${escapeHtml(caption)}</p></figcaption></figure>`;
}

/** @param {Locale} locale @param {Project} project */
function renderProductScreens(locale, project) {
  const media = projectMedia.find((item) => item.project === project.slug);
  if (!media) return '';
  const { c, asset } = helpers(locale, project.slug);
  const frames = media.images.map((screen) => renderScreen(locale, screen, asset(screen.src)));
  return `<section class="product-screens case-section" id="product-screens"><h2>${c.screensTitle}</h2><div class="screen-gallery ${frames.length === 1 ? 'screen-gallery-wide' : ''}">${frames.join('')}</div></section>`;
}

/** @param {Locale} locale @param {typeof implementationEvidence[number][Locale] | undefined} evidence @param {string} id */
function renderEvidence(locale, evidence, id = 'implementation-evidence') {
  if (!evidence) return '';
  const c = copy[locale];
  return `<details class="implementation-evidence" id="${id}"><summary>${c.sourceEvidenceTitle}</summary><p>${escapeHtml(evidence.context)}</p><dl>${evidence.references.map((reference) => `<dt><code>${escapeHtml(reference.path)}</code></dt><dd>${escapeHtml(reference.detail)}</dd>`).join('')}</dl><p class="evidence-boundary">${escapeHtml(evidence.boundary)}</p></details>`;
}

/** @param {Locale} locale @param {string} evidence @param {(path: string) => string} asset */
function renderConversionStudy(locale, evidence, asset) {
  const c = copy[locale];
  const study = encodingStudy[locale];
  return `<section class="engineering-intro" id="verification">
    <h2>${c.currentRelease}</h2>
    ${performanceStudy(locale, asset(performanceTrials))}
    <h3 id="mp4-memory">${locale === 'ko' ? '4K MP4 인코딩' : '4K MP4 encoding'}</h3>
    <p>${escapeHtml(study.method)}</p>
    <div class="result-note"><strong>${escapeHtml(study.result)}</strong><p>${escapeHtml(study.comparison)}</p></div>
    <h3>${c.boundary}</h3><p>${escapeHtml(study.limits)}</p>
    ${encodingFigure(locale)}
    ${fileSizeStudy(locale, asset(mp4Trials))}
    <h3 id="local-files">${c.localFiles}</h3><p>${escapeHtml(c.localFilesDetail)}</p>
    ${deviceChecks(locale)}
    ${evidence}
  </section>`;
}
/** @param {Locale} locale @param {Project} project */
export function renderProject(locale, project) {
  const { c, href, asset } = helpers(locale, project.slug);
  const p = project[locale];
  const product = productProfile(project, locale);
  const sections = /** @type {const} */ (['problem', 'decision', 'implementation', 'tradeoff', 'verification', 'boundary']);
  const hasScreens = projectMedia.some((item) => item.project === project.slug);
  const related = investigations.filter((item) => item.project === project.slug);
  const editor = editors.find((item) => item.slug === project.slug);
  const isForma = project.slug === 'forma';
  const isGame = project.slug === 'pack-job';
  const roleFields = `<dt>${c.contribution}</dt><dd>${escapeHtml(p.contribution)}</dd>`;
  const evidence = renderEvidence(locale, implementationEvidence.find((entry) => entry.project === project.slug)?.[locale]);
  const verificationId = isForma ? 'preview-verification' : 'verification';
  const sectionNames = isForma ? { ...c, implementation: c.previewImplementation, verification: c.previewResults, boundary: c.previewLimits } : c;
  const relatedTitle = isGame ? c.gameNotes : c.investigationsTitle;
  const relatedNotes = renderInvestigations(locale, related, relatedTitle);
  const overviewTitle = isGame ? c.gameOverview : c.overview;
  const toc = [['overview', overviewTitle]];
  if (hasScreens) toc.push(['product-screens', c.screensTitle]);
  if (isGame && relatedNotes) toc.push(['related-engineering', relatedTitle]);
  if (isForma) toc.push(['verification', c.currentRelease]);
  toc.push(['engineering', isGame ? c.gameNetwork : isForma ? c.legacyQueue : c.technicalLabel]);
  if (isForma) toc.push(['why-rust', c.whyRust]);
  toc.push(['implementation', sectionNames.implementation], [verificationId, sectionNames.verification]);
  if (!isGame && relatedNotes) toc.push(['related-engineering', relatedTitle]);
  toc.push(['boundary', sectionNames.boundary]);
  if (isForma) toc.push(['forma-editors', c.editors]);
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  const proof = highlights.find((item) => item.slug === project.slug)?.[locale];
  const cover = isGame ? gameplayFigure(locale, asset)
    : isForma ? `<div class="case-proof screen-gallery screen-gallery-wide">${renderScreen(locale, formeltPreview, asset(formeltPreview.src), true)}</div>`
    : project.slug === 'placia' ? retryFigure(locale)
    : coverImage(locale, project.slug, project);
  const jump = (/** @type {string} */ id, /** @type {string} */ label) =>
    `<a class="text-link" href="#${id}">${escapeHtml(label)} <span aria-hidden="true">↓</span></a>`;
  return layout(locale, project.slug, `
    <div class="container">
      <a class="breadcrumb" href="${href('projects')}">${icon.arr} ${c.returnWork}</a>
      <section class="case-heading${cover ? ' with-cover' : ''}">
        <div class="case-lead">
          <p class="kicker">${escapeHtml(p.category)}</p>
          <h1>${escapeHtml(project.name)}</h1>
          <p class="case-product-title">${escapeHtml(product.title)}</p>
          <p class="case-summary">${escapeHtml(product.summary)}</p>
          <dl class="lead-role">${roleFields}</dl>
          ${proof ? `<p class="case-decision">${escapeHtml(proof.decision)}${isGame ? ` <strong>${escapeHtml(proof.metric)}</strong>` : ''}</p>` : ''}
          <div class="case-meta">
            ${isForma ? jump('verification', c.encodingResults) : ''}
            ${isForma ? '' : isGame && proof ? jump('packet-budget', proof.action) : jump('engineering', c.readNotes)}
            ${proof && !isForma ? jump('verification', c.verification) : ''}
            ${hasScreens ? jump('product-screens', c.viewScreens) : ''}
          </div>
        </div>
        ${cover}
      </section>
    </div>
    <div class="case-layout container">
      <aside class="case-sidebar">
        <div class="case-sidebar-inner">
          <strong>${escapeHtml(project.name)}</strong>
          <dl>
            <div class="case-languages"><dt>${c.languageLabel}</dt><dd>${project.languages.map(escapeHtml).join(' · ')}</dd></div>
            <div class="case-stack"><dt>${c.stack}</dt><dd>${project.tags.map(escapeHtml).join(' · ')}</dd></div>
            <div class="case-status"><dt>${c.status}</dt><dd>${escapeHtml(p.status)}</dd></div>
            <div class="case-role">${roleFields}</div>
            ${editor ? `<div><dt>${c.basedOn}</dt><dd>${escapeHtml(editor.upstream)}</dd></div>` : ''}
          </dl>
          <nav class="case-toc" aria-label="${c.inPage}">
            ${toc.map(([id, label]) => `<a href="#${id}">${escapeHtml(label)}</a>`).join('')}
          </nav>
        </div>
      </aside>
      <article class="case-article">
        ${renderOverview(locale, project, overviewTitle)}
        ${isForma ? renderConversionStudy(locale, evidence, asset) : ''}
        ${isGame ? relatedNotes : ''}
        <section class="engineering-intro" id="engineering">
          <p class="kicker"><a href="#top" aria-label="${escapeHtml(project.name)} — ${c.viewProject}">${escapeHtml(project.name)} <span aria-hidden="true">↑</span></a> / ${isForma ? c.legacyQueue : project.kind === 'case' ? c.caseLabel : c.projectLabel}</p>
          <h2>${escapeHtml(p.title)}</h2>
          <p>${escapeHtml(p.summary)}</p>
          ${isForma ? `<h3 id="why-rust">${c.whyRust}</h3><p>${escapeHtml(c.whyRustDetail)}</p>` : ''}
          ${engineeringFigure(project.slug, locale, asset)}
          ${!isGame && related.length ? `<div class="related-links">${related.map((item) => jump(item.id, item[locale].title)).join('')}</div>` : ''}
        </section>
        ${sections.map((section) => `<section id="${section === 'verification' ? verificationId : section}" class="case-section">
          <h2>${sectionNames[section]}</h2>
          <p>${escapeHtml(p[section])}</p>
          ${section === 'implementation' ? renderWalkthrough(locale, project) : ''}
          ${section === 'verification' ? `<div class="result-note">
            <strong>${escapeHtml(p.result)}</strong><p>${escapeHtml(p.resultDetail)}</p>
          </div>${isForma ? renderEvidence(locale, previewEvidence[locale], 'preview-evidence') : evidence}` : ''}
        </section>${!isGame && section === 'verification' ? relatedNotes : ''}`).join('')}${isForma ? editorLinks(locale, 'forma') : ''}
      </article>
    </div>
    <nav class="next-project container" aria-label="${c.nextProject}">
      <a class="breadcrumb" href="${href('projects')}">${icon.arr} ${c.returnWork}</a>
      <a href="${href(next.slug)}"><span>${c.nextProject}</span><strong>${escapeHtml(next.name)} ${icon.arr}</strong></a>
    </nav>`, `${project.name} — ${product.title} | JIHOON`, isForma ? encodingStudy[locale].description : product.summary);
}

/** @param {Locale} locale */
export function renderContact(locale) {
  const { c, href } = helpers(locale, 'contact');
  return layout(locale, 'contact', `
    <section class="about container">
      ${deskImage(locale, 'contact')}
      <div>
        <p class="kicker">${escapeHtml(role)}</p>
        ${greeting(locale)}
        <p class="intro">${escapeHtml(c.contactIntro)}</p>
        <p class="intro">${escapeHtml(c.contactRecent)}</p>
        ${socials(locale)}
      </div>
    </section>
    <section class="about-section container">
      <h2>${c.practiceTitle}</h2>
      <div><p>${c.practiceIntro}</p>
        <ul class="reading-list">
          ${highlights.map(({ slug, date, anchor, [locale]: result }) =>
            `<li><a href="${href(slug)}#${anchor}"><span>${escapeHtml(findProject(slug).name)}<time datetime="${date}">${date}</time></span><div>${escapeHtml(result.label)}<strong>${escapeHtml(result.metric)}</strong></div> ${icon.arr}</a></li>`
          ).join('')}
        </ul>
        <a class="text-link" href="${href('home')}#approach">${c.approachTitle} ${icon.arr}</a>
      </div>
    </section>
    <section class="about-section container" id="contact">
      <h2>${c.contact}</h2>
      <div><p>${c.contactNote}</p><a class="email" href="mailto:${contactEmail}">${contactEmail} ${icon.arr}</a></div>
    </section>`, `${c.nav[1]} — JIHOON`, c.contactIntro);
}

/** @param {Locale} locale @param {string} basePath */
export function renderNotFound(locale, basePath = '/') {
  const prefix = normalizeBasePath(basePath);
  const { c, href } = helpers(locale, 'not-found', prefix);
  return layout(locale, 'not-found', `<section class="page-heading container">
    <p class="kicker">404</p><h1>${c.notFoundTitle}</h1><p>${c.notFoundText}</p>
    <a class="text-link" href="${href('projects')}">${c.returnWork} ${icon.arr}</a>
  </section>`, '404 — JIHOON', c.notFoundText, prefix);
}
/** @param {string} basePath */
export function renderAll(basePath = '/') {
  const prefix = normalizeBasePath(basePath);
  /** @type {Map<string, string>} */
  const pages = new Map();
  for (const locale of locales) {
    pages.set(pagePath(locale, 'home'), renderHome(locale));
    pages.set(pagePath(locale, 'projects'), renderProjects(locale));
    pages.set(pagePath(locale, 'contact'), renderContact(locale));
    pages.set(pagePath(locale, 'not-found'), renderNotFound(locale, prefix));
    for (const project of projects) pages.set(pagePath(locale, project.slug), renderProject(locale, project));
  }
  return pages;
}
