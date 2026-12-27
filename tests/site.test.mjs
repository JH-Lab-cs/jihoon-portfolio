import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';
import { parseHTML } from 'linkedom';
import { renderAll, renderHome, renderProject, escapeHtml, pagePath, normalizeBasePath } from '../scripts/render.mjs';
import { projects } from '../content/projects.mjs';
import { copy, contactEmail, github } from '../content/site.mjs';
import { capabilities, investigations } from '../content/engineering.mjs';
import { productProfiles } from '../content/products.mjs';
import { walkthroughs } from '../content/walkthroughs.mjs';
import { projectMedia, publicAssets, mp4Trials, performanceTrials } from '../content/media.mjs';
import { highlights } from '../content/highlights.mjs';
import { implementationEvidence, previewEvidence } from '../content/evidence.mjs';

const pages = renderAll();
const documents = new Map([...pages].map(([path, html]) => [path, parseHTML(html).document]));
const assets = new Set(publicAssets);
const featured = ['pack-job', 'forma', 'placia'];
const editorSlugs = ['forma-photo', 'forma-slides', 'forma-write'];
const earlier = ['resol-routine', 'whiskory', 'folder-preview', 'quant-research', 'resol-math'];

function isContactLink(element, value) {
  if (value !== 'https://github.com/JH-Lab-cs' && value !== `mailto:${contactEmail}`) return false;
  assert.equal(element.localName, 'a');
  if (value === github) {
    assert.equal(element.getAttribute('target'), '_blank');
    assert.equal(element.getAttribute('rel'), 'noopener noreferrer');
  }
  return true;
}

test('both languages include every project and the existing public routes', () => {
  assert.equal(pages.size, 30);
  assert.deepEqual(projects.map((project) => project.slug), [...featured, ...earlier.slice(0, 3), ...editorSlugs, ...earlier.slice(3)]);
  for (const locale of ['en', 'ko']) {
    for (const page of ['home', 'projects', 'contact', 'not-found', ...projects.map((project) => project.slug)]) {
      const doc = documents.get(pagePath(locale, page));
      assert.ok(doc);
      assert.equal(doc.documentElement.lang, locale);
      assert.equal(doc.querySelectorAll('h1').length, 1);
      assert.ok(doc.querySelector('main#main'));
      assert.ok(doc.querySelector('title').textContent.includes('JIHOON'));
      assert.ok(doc.querySelector('meta[name="description"]').content.length > 30);
    }
    const home = documents.get(pagePath(locale, 'home'));
    assert.equal(documents.get(pagePath(locale, 'projects')).querySelectorAll('.project-card').length, 11);
    assert.equal(home.querySelectorAll('.note-preview').length, 3);
    assert.equal(home.querySelectorAll('.archive tbody tr').length, 5);
    assert.deepEqual([...home.querySelectorAll('.note-links a, .editor-links a, .archive a')].map((link) => link.getAttribute('href')),
      [...featured, ...earlier, ...editorSlugs].map((slug) => `projects/${slug}/index.html`));
  }
});

test('every local link, asset, and fragment resolves in the generated site', () => {
  for (const [path, doc] of documents) {
    const ids = [...doc.querySelectorAll('[id]')].map((element) => element.id);
    assert.equal(new Set(ids).size, ids.length, `Duplicate id in ${path}`);
    for (const element of doc.querySelectorAll('[href], [src]')) {
      const value = element.getAttribute('href') ?? element.getAttribute('src');
      if (isContactLink(element, value)) continue;
      assert.ok(!/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(value), `Unexpected remote or executable URL: ${value}`);
      const [file, fragment] = value.split('#');
      const destination = file ? new URL(file, `https://portfolio.test/${path}`).pathname.slice(1) : path;
      assert.ok(documents.has(destination) || assets.has(destination), `${path} -> ${value}`);
      if (fragment) assert.ok(documents.get(destination)?.getElementById(fragment), `${path}: broken #${fragment}`);
    }
  }
});

test('deployment base paths accept safe directories and reject executable or ambiguous values', () => {
  assert.equal(normalizeBasePath('/'), '/');
  assert.equal(normalizeBasePath('/jihoon-portfolio'), '/jihoon-portfolio/');
  assert.equal(normalizeBasePath('/team/portfolio.v2/'), '/team/portfolio.v2/');
  for (const path of ['', 'portfolio', '//elsewhere.test/', '/a//b/', '/a/../b/', '/a/./b/', '/a?b/', '/a#b/', '/%2e%2e/', '/a\\b/', '/<script>/']) {
    assert.throws(() => renderAll(path), /SITE_BASE_PATH/);
  }
});

test('all links remain in the deployment directory, including 404s served at unknown nested URLs', () => {
  for (const basePath of ['/', '/jihoon-portfolio/', '/team/portfolio/']) {
    const mountedPages = renderAll(basePath);
    for (const [file, html] of mountedPages) {
      const doc = parseHTML(html).document;
      const requestPath = doc.body.dataset.page === 'not-found' ? `${basePath}unknown/deep/page` : `${basePath}${file}`;
      for (const element of doc.querySelectorAll('[href], [src]')) {
        const value = element.getAttribute('href') ?? element.getAttribute('src');
        if (isContactLink(element, value)) continue;
        if (value.startsWith('#')) {
          assert.ok(doc.getElementById(value.slice(1)));
          continue;
        }
        const destination = new URL(value, `https://portfolio.test${requestPath}`);
        assert.equal(destination.origin, 'https://portfolio.test');
        assert.ok(destination.pathname.startsWith(basePath), `${requestPath} escapes through ${value}`);
        const target = destination.pathname.slice(basePath.length);
        assert.ok(mountedPages.has(target) || assets.has(target), `${requestPath} -> ${value}`);
        if (destination.hash) {
          assert.ok(parseHTML(mountedPages.get(target)).document.getElementById(destination.hash.slice(1)));
        }
      }
    }
  }
});

test('language switches preserve the selected page and point back symmetrically', () => {
  for (const [path, doc] of documents) {
    const page = doc.body.dataset.page;
    const links = doc.querySelectorAll('.language-switch a');
    assert.equal(links.length, 2);
    for (const link of links) {
      const destination = new URL(link.getAttribute('href'), `https://portfolio.test/${path}`).pathname.slice(1);
      assert.equal(destination, pagePath(link.lang, page));
      assert.equal(documents.get(destination).body.dataset.page, page);
      assert.equal(link.hasAttribute('aria-current'), link.lang === doc.documentElement.lang);
    }
  }
});

test('share cards use the published route, localized copy and a public landscape image', () => {
  const base = 'https://jh-lab-cs.github.io/jihoon-portfolio/';
  for (const [path, doc] of documents) {
    const locale = doc.documentElement.lang;
    const meta = (key) => doc.querySelector(`meta[property="og:${key}"]`)?.content;
    const card = (key) => doc.querySelector(`meta[name="twitter:${key}"]`)?.content;
    if (doc.body.dataset.page === 'not-found') {
      assert.equal(doc.querySelector('meta[name="robots"]').content, 'noindex');
      assert.equal(meta('url'), undefined);
      continue;
    }
    assert.equal(meta('url'), base + path.replace(/index\.html$/, ''));
    assert.equal(meta('locale'), locale === 'ko' ? 'ko_KR' : 'en_US');
    assert.equal(meta('locale:alternate'), locale === 'ko' ? 'en_US' : 'ko_KR');
    assert.ok(meta('title').includes(locale === 'ko' ? '이지훈' : 'Jihoon Lee'));
    assert.ok(meta('title').includes(doc.title.split(' — ')[0]));
    assert.equal(meta('description'), doc.querySelector('meta[name="description"]').content);
    assert.ok(meta('image').startsWith(base));
    assert.ok(assets.has(meta('image').slice(base.length)));
    assert.ok(Number(meta('image:width')) > Number(meta('image:height')));
    assert.ok(Number(meta('image:height')) > 0);
    assert.ok(meta('image:alt').length > 10);
    assert.equal(meta('image:type'), meta('image').endsWith('.png') ? 'image/png' : 'image/webp');
    assert.equal(card('card'), 'summary_large_image');
    for (const key of ['title', 'description', 'image', 'image:alt']) assert.equal(card(key), meta(key));
    if (doc.body.dataset.page === 'pack-job') assert.equal(meta('image'), base + 'assets/pack-job-g5-header.png');
    if (doc.body.dataset.page === 'forma') assert.equal(meta('image'), base + 'assets/screens/formelt-preview.png');
  }
});

test('translation schemas match and all case studies include decision, evidence, and scope', () => {
  assert.deepEqual(Object.keys(copy.en).sort(), Object.keys(copy.ko).sort());
  for (const project of projects) {
    assert.deepEqual(Object.keys(project.en).sort(), Object.keys(project.ko).sort());
    for (const locale of ['en', 'ko']) {
      for (const value of Object.values(project[locale])) assert.ok(value.trim().length > 0);
      const doc = documents.get(pagePath(locale, project.slug));
      assert.ok(doc.querySelector('#verification'));
      assert.ok(doc.querySelector('#boundary'));
      if (project.kind === 'case') {
        for (const id of ['problem', 'decision', 'implementation', 'tradeoff']) assert.ok(doc.getElementById(id));
      }
    }
  }
  assert.equal(projects.find((project) => project.slug === 'resol-math').kind, 'archive');
});

test('HTML text escaping prevents content from creating executable elements', () => {
  assert.equal(escapeHtml('<script>"x" & \'y\'</script>'), '&lt;script&gt;&quot;x&quot; &amp; &#39;y&#39;&lt;/script&gt;');
  const malicious = structuredClone(projects[0]);
  malicious.name = '<img src=x onerror=alert(1)>';
  malicious.en.title = '<img src=x onerror=alert(1)>';
  malicious.en.contribution = '<script>alert(2)</script>';
  malicious.languages = ['<img src=x onerror=alert(1)>'];
  malicious.en.overview = '<script>alert(1)</script>';
  const { document } = parseHTML(renderProject('en', malicious));
  assert.equal(document.querySelectorAll('script:not([src])').length, 0);
  assert.equal(document.querySelectorAll('[onerror]').length, 0);
  assert.ok(document.querySelector('h1').textContent.includes('<img'));
  assert.ok(document.querySelector('.case-sidebar dd').textContent.includes('<img'));
  assert.equal(document.querySelector('.case-role dd').textContent, malicious.en.contribution);
  assert.equal(document.querySelector('.lead-role dd').textContent, malicious.en.contribution);
  assert.ok(document.querySelector('meta[property="og:title"]').content.startsWith(malicious.name));
});

test('project lists introduce each product and details separate the product from its engineering case', () => {
  assert.equal(productProfiles.length, projects.length);
  assert.equal(new Set(productProfiles.map((profile) => profile.slug)).size, projects.length);
  for (const locale of ['en', 'ko']) {
    const listing = documents.get(pagePath(locale, 'projects'));
    for (const [index, project] of projects.entries()) {
      const profile = productProfiles.find((item) => item.slug === project.slug);
      assert.ok(profile);
      assert.deepEqual(Object.keys(profile.en).sort(), Object.keys(profile.ko).sort());
      const card = listing.querySelectorAll('.project-card')[index];
      assert.equal(card.querySelector('h4').textContent, profile[locale].title);
      assert.ok(card.textContent.includes(profile[locale].summary));
      assert.ok(!card.textContent.includes(project[locale].title));
      assert.equal(card.querySelectorAll('.project-features li').length, 3);
      const detail = documents.get(pagePath(locale, project.slug));
      assert.equal(detail.querySelector('h1').textContent, project.name);
      assert.equal(detail.querySelector('.case-product-title').textContent, profile[locale].title);
      assert.equal(detail.querySelector('#engineering h2').textContent, project[locale].title);
      assert.equal(detail.querySelector('#overview p:not(.eyebrow)').textContent, profile[locale].context);
      assert.equal(detail.querySelectorAll('.product-workflow li').length, 3);
      const articleSections = [...detail.querySelectorAll('.case-article > section')].map((section) => section.id);
      assert.ok(articleSections.indexOf('overview') < articleSections.indexOf('engineering'));
      assert.ok(articleSections.indexOf('engineering') < articleSections.indexOf('problem'));
    }
  }
});

test('each main case includes a bilingual execution sequence, invariant, and accessible verification table', () => {
  assert.deepEqual(walkthroughs.map((item) => item.project).sort(), projects.filter((project) => project.kind === 'case').map((project) => project.slug).sort());
  for (const entry of walkthroughs) {
    assert.deepEqual(Object.keys(entry.en).sort(), Object.keys(entry.ko).sort());
    for (const locale of ['en', 'ko']) {
      const doc = documents.get(pagePath(locale, entry.project));
      const flow = doc.querySelector('#implementation #execution-flow');
      assert.equal(flow.localName, 'details');
      assert.equal(flow.hasAttribute('open'), false);
      assert.equal(flow.querySelector('summary').textContent, copy[locale].showSteps);
      assert.equal(flow.querySelector('.invariant-note p').textContent, entry[locale].invariant);
      assert.equal(flow.querySelectorAll('.execution-steps li').length, 4);
      assert.equal(flow.querySelectorAll('tbody tr').length, 3);
      assert.equal(flow.querySelectorAll('thead th[scope="col"]').length, 2);
      assert.equal(flow.querySelectorAll('tbody th[scope="row"]').length, 3);
      assert.equal(flow.querySelector('caption').textContent, copy[locale].scenariosLabel);
      assert.equal(flow.querySelector('.walkthrough-scope').textContent, entry[locale].scope);
    }
  }
});

test('product and walkthrough content cannot inject markup into new rendering surfaces', () => {
  const project = projects.find((item) => item.slug === 'placia');
  const profile = productProfiles.find((item) => item.slug === project.slug).en;
  const walk = walkthroughs.find((item) => item.project === project.slug).en;
  const originalTitle = profile.title;
  const originalCategory = project.en.category;
  const originalDetail = profile.workflow[0].detail;
  const originalInvariant = walk.invariant;
  const originalCheck = walk.checks[0][1];
  const payload = '<img src=x onerror=alert(1)>';
  try {
    profile.title = payload;
    project.en.category = payload;
    profile.workflow[0].detail = payload;
    walk.invariant = payload;
    walk.checks[0][1] = payload;
    for (const html of [renderHome('en'), renderProject('en', project)]) {
      const doc = parseHTML(html).document;
      assert.equal(doc.querySelectorAll('[onerror], script:not([src])').length, 0);
      assert.ok(doc.body.textContent.includes(payload));
    }
  } finally {
    profile.title = originalTitle;
    project.en.category = originalCategory;
    profile.workflow[0].detail = originalDetail;
    walk.invariant = originalInvariant;
    walk.checks[0][1] = originalCheck;
  }
});

test('one design is published and retired edition links are removed', () => {
  assert.ok(!assets.has('studio.css'));
  assert.ok(!assets.has('assets/profile-train.jpeg'));
  assert.ok(!pages.has('studio/index.html'));
  assert.ok(!pages.has('ko/studio/index.html'));
  for (const [path, doc] of documents) {
    assert.equal(doc.querySelectorAll('link[rel="stylesheet"]').length, 1, path);
    assert.doesNotMatch(doc.body.textContent, /undefined|\[object Object\]|\/Users\/|\/Volumes\/|profile-train/);
    assert.equal(doc.querySelector('.edition-link'), null, path);
    for (const element of doc.querySelectorAll('[href], [src]')) {
      assert.ok(!/studio/i.test(element.getAttribute('href') ?? element.getAttribute('src')), path);
    }
  }
});

test('product screens have local assets, dimensions, captions, and explicit image links', async () => {
  assert.deepEqual(projectMedia.flatMap((item) => item.images.map((image) => image.src)), [
    'assets/screens/formelt.png', 'assets/screens/forma-queue.png', 'assets/screens/folder-preview.png',
    'assets/screens/forma-photo.png', 'assets/screens/forma-slides.png', 'assets/screens/forma-write.png',
    'assets/screens/placia-atlas.webp', 'assets/screens/placia-capsules.webp', 'assets/screens/whiskory-collection.png',
  ]);
  for (const group of projectMedia) {
    for (const screen of group.images) {
      assert.ok((await readFile(new URL(`../${screen.src}`, import.meta.url))).length > 1000);
      assert.ok(screen.width > 0 && screen.height > 0);
      assert.ok(publicAssets.includes(screen.src));
    }
    for (const locale of ['en', 'ko']) {
      const doc = documents.get(pagePath(locale, group.project));
      const gallery = doc.querySelector('#product-screens');
      assert.ok(gallery);
      const screenLink = doc.querySelector('.case-meta a[href="#product-screens"]');
      assert.equal(screenLink.textContent.trim(), copy[locale].viewScreens + ' ↓');
      assert.ok(doc.querySelector('.case-toc a[href="#product-screens"]'));
      const sectionIds = [...doc.querySelectorAll('.case-article > section')].map((section) => section.id);
      assert.ok(sectionIds.indexOf('overview') < sectionIds.indexOf('product-screens'));
      assert.ok(sectionIds.indexOf('product-screens') < sectionIds.indexOf('engineering'));
      assert.equal(gallery.querySelectorAll('figure').length, group.images.length);
      for (const [index, figure] of [...gallery.querySelectorAll('figure')].entries()) {
        const screen = group.images[index];
        assert.equal(figure.querySelector('img').getAttribute('alt'), screen[locale].alt);
        assert.equal(figure.querySelector('img').getAttribute('width'), String(screen.width));
        assert.equal(figure.querySelector('img').getAttribute('height'), String(screen.height));
        assert.ok(figure.querySelector('figcaption').textContent.includes(screen[locale].caption));
        assert.equal(figure.querySelector('a').getAttribute('rel'), 'noopener');
      }
    }
  }
});

test('main case studies include specific source and test references without exposing private repository links', () => {
  assert.deepEqual(implementationEvidence.map((item) => item.project).sort(),
    projects.filter((project) => project.kind === 'case').map((project) => project.slug).sort());
  for (const evidence of implementationEvidence) {
    for (const locale of ['en', 'ko']) {
      const doc = documents.get(pagePath(locale, evidence.project));
      const reference = doc.querySelector('#verification #implementation-evidence');
      assert.ok(reference);
      assert.equal(reference.querySelectorAll('code').length, evidence[locale].references.length);
      assert.equal(reference.querySelectorAll('a').length, 0);
      for (const file of evidence[locale].references) {
        assert.ok(reference.textContent.includes(file.path));
        assert.ok(reference.textContent.includes(file.detail));
      }
    }
  }
});

test('image captions and source references are escaped in both languages', () => {
  const payload = '<img src=x onerror=alert(1)>';
  for (const locale of ['en', 'ko']) {
    const project = projects.find((item) => item.slug === projectMedia[0].project);
    const screen = projectMedia[0].images[0][locale];
    const evidence = implementationEvidence.find((item) => item.project === project.slug)[locale].references[0];
    const previous = { alt: screen.alt, caption: screen.caption, path: evidence.path, detail: evidence.detail };
    try {
      screen.alt = payload;
      screen.caption = payload;
      evidence.path = payload;
      evidence.detail = payload;
      const doc = parseHTML(renderProject(locale, project)).document;
      assert.equal(doc.querySelectorAll('[onerror], script:not([src])').length, 0);
      assert.ok([...doc.querySelectorAll('img')].some((image) => image.getAttribute('alt') === payload));
      assert.ok(doc.querySelector('#product-screens figcaption').textContent.includes(payload));
      assert.ok(doc.querySelector('#implementation-evidence').textContent.includes(payload));
    } finally {
      screen.alt = previous.alt;
      screen.caption = previous.caption;
      evidence.path = previous.path;
      evidence.detail = previous.detail;
    }
  }
});

test('contact links use the public profile and requested email in both language versions', () => {
  assert.equal(contactEmail, 'dev.wlgns@gmail.com');
  assert.equal(github, 'https://github.com/JH-Lab-cs');
  for (const [path, doc] of documents) {
    for (const link of doc.querySelectorAll('a[href^="mailto:"]')) {
      assert.equal(link.getAttribute('href'), `mailto:${contactEmail}`, path);
      assert.ok(link.textContent.includes(contactEmail));
    }
    if (['home', 'contact'].includes(doc.body.dataset.page)) {
      assert.ok(doc.querySelector(`a[href="${github}"]`), path);
      assert.ok(doc.querySelector(`a[href="mailto:${contactEmail}"]`), path);
    }
    assert.ok(!doc.body.textContent.includes('atomwlgns8@gmail.com'));
  }
});

test('engineering topics link to substantive bilingual implementation notes', () => {
  assert.equal(capabilities.length, 6);
  assert.equal(investigations.length, 13);
  for (const locale of ['en', 'ko']) {
    const home = documents.get(pagePath(locale, 'home'));
    assert.equal(home.querySelectorAll('.capability').length, 6);
    assert.equal(home.querySelector('.system-board'), null);
    assert.equal(home.querySelector('.project-visual'), null);
    assert.ok(home.querySelector('.reuse-practice a'));
    for (const item of investigations) {
      const note = documents.get(pagePath(locale, item.project)).getElementById(item.id);
      assert.ok(note, `${locale}: ${item.id}`);
      assert.equal(note.localName, 'details');
      assert.equal(note.hasAttribute('open'), false);
      assert.equal(note.querySelector('summary h3').textContent, item[locale].title);
      assert.equal(note.querySelectorAll('dt').length, 3);
      assert.equal(note.querySelectorAll('dd').length, 3);
      assert.deepEqual([...note.querySelectorAll('dd')].map((row) => row.textContent),
        [item[locale].scenario, item[locale].solution, item[locale].check]);
      for (const value of Object.values(item[locale])) assert.ok(value.trim().length > 15);
    }
    const archive = documents.get(pagePath(locale, 'resol-math'));
    assert.ok(archive.querySelector('#implementation'));
    assert.ok(archive.querySelector('#tradeoff'));
  }
});

test('rendered content works without JavaScript and restricts active resources', () => {
  for (const [, doc] of documents) {
    assert.ok(doc.querySelector('main h1').textContent.trim().length > 0);
    assert.ok(doc.querySelector('main p').textContent.trim().length > 0);
    assert.ok(doc.querySelector('.site-nav a'));
    assert.equal(doc.querySelectorAll('script').length, 1);
    assert.ok(doc.querySelector('script').hasAttribute('defer'));
    assert.equal(doc.querySelectorAll('[onclick], [onload], [style], iframe, form').length, 0);
    const csp = doc.querySelector('meta[http-equiv="Content-Security-Policy"]').content;
    assert.ok(csp.includes("script-src 'self'"));
    assert.ok(csp.includes("object-src 'none'"));
    assert.ok(!csp.includes('unsafe-inline'));
  }
});

async function uiFixture(locale, page = 'home', hash = '', media = []) {
  const { window, document } = parseHTML(pages.get(pagePath(locale, page)));
  const callbacks = [];
  const location = { hash };
  const frames = [];
  const history = { replaceState(_state, _title, value) { location.hash = value; } };
  const context = {
    document,
    window: {
      location, history, addEventListener: window.addEventListener.bind(window),
      requestAnimationFrame: (callback) => frames.push(callback),
      innerHeight: 800, scrollY: 0,
      matchMedia: (query) => ({ matches: media.includes(query), addEventListener: (_name, callback) => callbacks.push(callback) }),
    },
    HTMLInputElement: window.HTMLInputElement,
    HTMLButtonElement: window.HTMLButtonElement, HTMLElement: window.HTMLElement,
    Element: window.Element, Node: window.Node, Date,
  };
  let focused = false;
  const toggle = document.querySelector('.menu-toggle');
  toggle.focus = () => { focused = true; };
  vm.runInNewContext(await readFile(new URL('../script.js', import.meta.url), 'utf8'), context);
  return { document, window, location, history, frames, toggle, callbacks, focused: () => focused };
}

test('mobile menu opens, closes on Escape, restores focus, and uses localized labels', async () => {
  for (const locale of ['en', 'ko']) {
    const f = await uiFixture(locale);
    assert.ok(f.document.documentElement.classList.contains('js'));
    f.toggle.click();
    assert.equal(f.toggle.getAttribute('aria-expanded'), 'true');
    assert.equal(f.toggle.getAttribute('aria-label'), copy[locale].closeMenu);
    assert.ok(f.document.querySelector('.site-nav').classList.contains('is-open'));
    const event = new f.window.Event('keydown');
    Object.defineProperty(event, 'key', { value: 'Escape' });
    f.document.dispatchEvent(event);
    assert.equal(f.toggle.getAttribute('aria-expanded'), 'false');
    assert.equal(f.toggle.getAttribute('aria-label'), copy[locale].menu);
    assert.ok(f.focused());
  }
});

test('mobile menu closes on navigation, outside clicks, and desktop breakpoint changes', async () => {
  const f = await uiFixture('en');
  for (const close of [
    () => f.document.querySelector('.site-nav a').click(),
    () => f.document.querySelector('h1').dispatchEvent(new f.window.Event('click', { bubbles: true })),
    () => f.callbacks[0]({ matches: false }),
  ]) {
    f.toggle.click();
    assert.equal(f.toggle.getAttribute('aria-expanded'), 'true');
    close();
    assert.equal(f.toggle.getAttribute('aria-expanded'), 'false');
  }
  assert.equal(f.document.querySelector('[data-current-year]').textContent, String(new Date().getFullYear()));
});

test('the profile connects performance and data consistency to game, desktop and mobile work', () => {
  for (const locale of ['en', 'ko']) {
    const home = documents.get(pagePath(locale, 'home'));
    const about = documents.get(pagePath(locale, 'contact'));
    const listing = documents.get(pagePath(locale, 'projects'));
    const ko = locale === 'ko';
    assert.match(home.title, ko ? /소프트웨어 개발자/ : /Software Developer/);
    for (const page of [home, about]) {
      assert.equal(page.querySelector('.kicker').textContent, 'Software Developer');
      assert.doesNotMatch(page.documentElement.textContent, /Game & Rust Developer/);
    }
    const intro = home.querySelector('.hero .intro').textContent;
    assert.match(intro, ko ? /Unity.*협동 게임.*Rust.*데스크톱.*모바일 앱.*백엔드/ :
      /multiplayer games.*Unity.*desktop.*Rust.*backends for mobile apps/);
    assert.match(intro, ko ? /메모리 사용량을 줄이고.*연결이 복구되면.*데이터.*동기화/ :
      /reducing memory use.*recover from network interruptions/);
    assert.doesNotMatch(intro, ko ? /연결이 끊겨도.*유지/ : /in sync even when/);
    assert.match(listing.querySelector('.page-heading').textContent, ko ? /성능과 안정성/ : /performance and reliability/);
    assert.match(about.querySelector('#contact p').textContent,
      ko ? /궁금한 점.*프로젝트.*편하게 이메일/ : /Have a question or a project in mind\? I’d love to hear from you\./);
    for (const bio of [intro, about.querySelector('.about').textContent]) {
      assert.doesNotMatch(bio, /TypeScript|Python|Kotlin|Swift|Dart/);
    }
    assert.equal(home.querySelector('#more-title').textContent, ko ? '다른 프로젝트' : 'More projects');
    const bio = about.querySelector('.about').textContent.replace(/\s+/g, ' ');
    assert.match(bio, ko ? /폴더.*얼룩.*서버에 올리지 않고.*Formelt.*미리보기/ :
      /folder.*stain.*teammate.*Formelt.*without uploading.*preview/);
    assert.doesNotMatch(bio, /Placia|Resol Routine|PACK JOB/);
    const practice = about.querySelector('.about-section p').textContent;
    assert.match(practice, ko ? /개인.*AI.*직접.*Placia.*12건.*PostgreSQL.*하나/ :
      /independently.*AI.*myself.*12.*Placia.*PostgreSQL.*one session/);
    assert.match(listing.querySelector('.page-heading').textContent, ko ? /Unity.*C#.*Rust.*모바일.*백엔드/ : /Unity.*C#.*Rust.*backends.*mobile/);
    assert.equal(home.querySelector('.note-preview:not([hidden])').id, 'note-pack-job');
  }
});

test('both indexes keep all projects without scripts and preview only the three featured ones', () => {
  for (const locale of ['en', 'ko']) {
    const listing = documents.get(pagePath(locale, 'projects'));
    assert.ok(listing.querySelector('.project-filters[hidden]'));
    assert.equal(listing.querySelectorAll('.project-card:not([hidden])').length, projects.length);
    const previews = [...listing.querySelectorAll('.project-thumb')];
    assert.deepEqual(previews.map((img) => img.closest('a').getAttribute('href')), featured.map((slug) => slug + '/index.html'));
    for (const img of previews) {
      assert.equal(img.getAttribute('loading'), 'lazy');
      assert.equal(img.getAttribute('alt'), '');
      for (const key of ['width', 'height']) assert.ok(Number(img.getAttribute(key)) > 0);
    }
    assert.equal(new Set(projects.map((p) => p[locale].contribution)).size, projects.length);
    for (const project of projects) {
      const detail = documents.get(pagePath(locale, project.slug));
      assert.equal(detail.querySelector('.case-role dt').textContent, copy[locale].contribution);
      assert.equal(detail.querySelector('.case-role dd').textContent, project[locale].contribution);
      const lead = detail.querySelector('.case-summary + dl.lead-role');
      assert.equal(lead.querySelector('dt').textContent, copy[locale].contribution);
      assert.equal(lead.querySelector('dd').textContent, project[locale].contribution);
      assert.doesNotMatch(detail.body.textContent, /AI-assisted|AI 활용|Personal build|개인용 빌드/);
    }
  }
});

test('project filters handle shared links, language changes, unknown fragments and unavailable history', async () => {
  const groups = {
    all: projects.map((project) => project.slug),
    games: ['pack-job'],
    desktop: ['forma', 'folder-preview', ...editorSlugs],
    mobile: ['placia', 'resol-routine', 'whiskory', 'resol-math'],
    data: ['quant-research'],
  };
  for (const locale of ['en', 'ko']) {
    const f = await uiFixture(locale, 'projects', '#mobile');
    const group = f.document.querySelector('.project-filters');
    assert.equal(group.hidden, false);
    assert.equal(group.getAttribute('aria-label'), copy[locale].filterLabel);
    const buttons = [...group.querySelectorAll('button[type="button"]')];
    assert.deepEqual(buttons.map((button) => button.dataset.filter), Object.keys(groups));
    const lang = f.document.querySelector('.language-switch a:not([hidden])');
    const check = (field, hash = '#' + field) => {
      assert.deepEqual(buttons.filter((b) => b.getAttribute('aria-pressed') === 'true').map((b) => b.dataset.filter), [field]);
      const links = f.document.querySelectorAll('.project-card:not([hidden]) .project-link');
      assert.deepEqual([...links].map((a) => a.getAttribute('href')), groups[field].map((slug) => slug + '/index.html'));
      assert.ok(f.document.querySelector('[data-project-count]').textContent.includes(String(links.length)));
      assert.equal(new URL(lang.getAttribute('href'), 'https://portfolio.test').hash, hash);
    };
    check('mobile');
    for (const button of buttons) {
      button.click();
      check(button.dataset.filter);
      assert.equal(f.location.hash, '#' + button.dataset.filter);
    }
    for (const [hash, expected] of [['#top', 'data'], ['#games', 'games'], ['#unknown', 'all'], ['', 'all']]) {
      f.location.hash = hash;
      f.window.dispatchEvent(new f.window.Event('hashchange'));
      check(expected, expected === 'all' ? '' : '#' + expected);
    }
    f.history.replaceState = () => { throw new Error('History unavailable'); };
    buttons[2].click();
    check('desktop');
  }
});

test('Home and About share the localized greeting and keep the full name together', () => {
  for (const [locale, hello, name] of [['en', 'Hi, I’m', 'Jihoon Lee.'], ['ko', '안녕하세요,', '이지훈입니다.']]) {
    for (const page of ['home', 'contact']) {
      const heading = documents.get(pagePath(locale, page)).querySelector('main h1');
      assert.equal(heading.textContent, hello + ' ' + name);
      assert.equal(heading.querySelector('.profile-name').textContent, name);
      assert.equal(heading.querySelector('br'), null);
    }
  }
});

test('the profile offers only GitHub and email and publishes no PDF files', () => {
  assert.ok(!publicAssets.some((path) => /\.pdf$/i.test(path)));
  for (const locale of ['en', 'ko']) {
    for (const page of ['home', 'contact']) {
      const doc = documents.get(pagePath(locale, page));
      const links = [...doc.querySelectorAll('.socials a')];
      assert.deepEqual(links.map((link) => link.getAttribute('href')), [github, `mailto:${contactEmail}`]);
      assert.equal(doc.querySelector('a[download]'), null);
    }
  }
});

test('project language lists stay consistent and separate from frameworks and platforms', () => {
  const expected = {
    'pack-job': ['C#'], forma: ['Rust'], 'folder-preview': ['Rust'],
    'forma-photo': ['Rust'], 'forma-slides': ['Rust'], 'forma-write': ['Rust'],
    placia: ['Swift', 'Kotlin', 'TypeScript'], whiskory: ['TypeScript'],
    'resol-routine': ['Dart', 'Python'], 'quant-research': ['Python'], 'resol-math': ['Dart', 'Python'],
  };
  for (const locale of ['en', 'ko']) {
    const home = documents.get(pagePath(locale, 'home'));
    const listing = documents.get(pagePath(locale, 'projects'));
    const label = locale === 'ko' ? '사용 언어' : 'Languages used';
    const languageText = (slug) => expected[slug].join(' · ');
    const table = home.querySelector('table.archive[aria-labelledby="more-title"]');
    assert.deepEqual([...table.querySelectorAll('thead th[scope="col"]')].map((th) => th.textContent),
      locale === 'ko' ? ['프로젝트', '소개', label] : ['Project', 'Overview', label]);
    for (const [index, row] of [...table.querySelectorAll('tbody tr')].entries()) {
      const slug = earlier[index];
      assert.equal(row.querySelector('th[scope="row"] a').getAttribute('href'), 'projects/' + slug + '/index.html');
      assert.equal(row.querySelector('td').textContent, productProfiles.find((p) => p.slug === slug)[locale].title);
      assert.equal(row.querySelector('.language-label').textContent, label);
      assert.equal(row.querySelector('.project-languages').textContent, languageText(slug));
    }
    assert.deepEqual([...home.querySelectorAll('.archive .project-languages')].map((e) => e.textContent), earlier.map(languageText));
    for (const { slug, languages, tags } of projects) {
      assert.deepEqual(languages, expected[slug]);
      const allTags = [...languages, ...tags];
      assert.equal(new Set(allTags).size, allTags.length);
      const card = listing.querySelector(`.project-link[href="${slug}/index.html"]`);
      assert.equal(card.querySelector('.language-label').textContent, label);
      assert.equal(card.querySelector('.project-languages').textContent, languageText(slug));
      const detail = documents.get(pagePath(locale, slug));
      assert.equal(detail.querySelector('.case-languages dt').textContent, label);
      assert.equal(detail.querySelector('.case-languages dd').textContent, languageText(slug));
      assert.equal(detail.querySelector('.case-stack dt').textContent, copy[locale].stack);
      assert.equal(detail.querySelector('.case-stack dd').textContent, tags.join(' · '));
      if (featured.includes(slug)) assert.equal(home.querySelector(`#note-${slug} .meta`).textContent, allTags.join(' · '));
    }
  }
});

test('the train scene keeps a single decorative mimic on the windowsill in both languages', () => {
  for (const locale of ['en', 'ko']) {
    for (const page of ['home', 'contact']) {
      const path = pagePath(locale, page);
      const art = documents.get(path).querySelector('.pixel-art');
      const scene = art.querySelector('img');
      const overlay = art.querySelector('svg.desk-mimic');
      assert.ok(overlay, path);
      assert.equal(overlay.getAttribute('aria-hidden'), 'true');
      assert.equal(overlay.getAttribute('viewBox'), `0 0 ${scene.getAttribute('width')} ${scene.getAttribute('height')}`);
      assert.equal(overlay.getAttribute('preserveAspectRatio'), 'xMidYMid slice');
      assert.match(scene.getAttribute('alt'), locale === 'ko' ? /선로.*창가.*미믹/ : /railway.*mimic.*windowsill/i);
      const sprites = art.querySelectorAll('image');
      assert.equal(sprites.length, 1, path);
      const sprite = sprites[0];
      assert.equal(new URL(sprite.getAttribute('href'), `https://portfolio.test/${path}`).pathname, '/assets/windowsill-mimic.png');
      assert.deepEqual(['x', 'y', 'width', 'height'].map((key) => sprite.getAttribute(key)), ['233', '589', '68', '68']);
    }
  }
});

test('the developer desk and the three featured notes have working static links before enhancement', () => {
  for (const locale of ['en', 'ko']) {
    const home = documents.get(pagePath(locale, 'home'));
    const desk = home.querySelector('.hero .pixel-art img');
    assert.equal(desk.getAttribute('alt'), copy[locale].deskAlt);
    assert.match(desk.getAttribute('src'), /assets\/pixel-desk\.webp$/);
    assert.equal(home.querySelector('.art-mode').hidden, true);
    assert.equal(home.querySelector('.note-links').hasAttribute('role'), false);
    assert.ok(home.querySelector('details#approach .capability-grid'));
    for (const [index, slug] of featured.entries()) {
      const link = home.getElementById(`topic-${slug}`);
      const panel = home.getElementById(link.dataset.note);
      const url = `projects/${slug}/index.html`;
      assert.equal(link.getAttribute('href'), url);
      assert.equal(panel.hidden, index !== 0);
      const game = slug === 'pack-job';
      const story = productProfiles.find((item) => item.slug === slug);
      assert.equal(panel.querySelector('h3').textContent, story[locale].title);
      assert.equal(panel.querySelector('.preview-art').getAttribute('href'), url);
      assert.equal(panel.querySelector('.text-link').getAttribute('href'), game ? url + '#gameplay' : url);
    }
    const capsule = home.querySelector('#note-pack-job .capsule img');
    assert.match(capsule.getAttribute('src'), /assets\/pack-job-g5-header\.png$/);
    assert.equal(capsule.getAttribute('alt'), copy[locale].gameAlt);
    assert.equal(capsule.getAttribute('width'), '920');
    assert.equal(capsule.getAttribute('height'), '430');
    const game = documents.get(pagePath(locale, 'pack-job'));
    const clip = game.querySelector('.case-heading video[controls][playsinline]');
    assert.equal(clip.getAttribute('preload'), 'none');
    assert.equal(clip.hasAttribute('autoplay'), false);
    assert.match(clip.getAttribute('poster'), /assets\/pack-job-g5-main\.png$/);
    assert.match(clip.getAttribute('src'), /assets\/pack-job-play\.mp4$/);
    assert.equal(game.getElementById(clip.getAttribute('aria-describedby')).textContent, copy[locale].videoCaption);
    assert.equal(game.querySelector('.gameplay a').getAttribute('href'), clip.getAttribute('src'));
    assert.ok(assets.has(new URL(clip.getAttribute('poster'), `https://portfolio.test/${pagePath(locale, 'pack-job')}`).pathname.slice(1)));
    assert.match(game.querySelector('.case-summary').textContent, locale === 'ko' ? /1~4명/ : /one to four players/);
    assert.match(game.getElementById('overview').textContent, locale === 'ko' ? /협동/ : /co-op cleanup/);
    assert.match(game.getElementById('overview').textContent, /70%.*80%.*90%/);
    assert.doesNotMatch(game.body.textContent, /V8\.1/);
    assert.ok(documents.get(pagePath(locale, 'forma')).querySelector('#engineering .bench').textContent.includes('2.859 s'));
    assert.equal(documents.get(pagePath(locale, 'folder-preview')).querySelectorAll('.lifecycle li').length, 3);
  }
});

test('featured notes work with mouse, keyboard, deep links and the language switch', async () => {
  for (const locale of ['en', 'ko']) {
    const f = await uiFixture(locale, 'home', '#note-forma');
    const tabs = [...f.document.querySelectorAll('[role="tablist"] [role="tab"]')];
    assert.equal(tabs.length, 3);
    assert.equal(tabs[0].parentElement.getAttribute('aria-orientation'), 'horizontal');
    const selected = (index) => {
      tabs.forEach((tab, i) => {
        const panel = f.document.getElementById(tab.getAttribute('aria-controls'));
        assert.equal(tab.getAttribute('aria-selected'), String(index === i));
        assert.equal(tab.getAttribute('tabindex'), index === i ? '0' : '-1');
        assert.equal(panel.hidden, index !== i);
        assert.equal(panel.getAttribute('role'), 'tabpanel');
        assert.equal(panel.getAttribute('aria-labelledby'), tab.id);
      });
      const lang = f.document.querySelector('.language-switch a:not([hidden])');
      assert.ok(lang.getAttribute('href').endsWith(`#note-${featured[index]}`));
    };
    selected(1);
    tabs[2].click();
    selected(2);
    for (const [current, key, next] of [[2, 'ArrowDown', 0], [0, 'ArrowLeft', 2], [2, 'Home', 0], [0, 'End', 2], [2, 'ArrowUp', 1], [1, 'ArrowRight', 2], [2, ' ', 2]]) {
      const event = new f.window.Event('keydown', { cancelable: true });
      Object.defineProperty(event, 'key', { value: key });
      tabs[current].dispatchEvent(event);
      assert.ok(event.defaultPrevented);
      selected(next);
      assert.equal(f.location.hash, `#note-${featured[next]}`);
    }
    const newTab = new f.window.Event('click', { cancelable: true });
    Object.defineProperty(newTab, 'metaKey', { value: true });
    tabs[1].dispatchEvent(newTab);
    assert.equal(newTab.defaultPrevented, false);
    selected(2);
    f.history.replaceState = () => { throw new Error('History unavailable'); };
    tabs[0].click();
    selected(0);
    f.location.hash = '#approach';
    f.window.dispatchEvent(new f.window.Event('hashchange'));
    assert.ok(f.document.querySelector('#approach').hasAttribute('open'));
    f.location.hash = '#unknown';
    f.window.dispatchEvent(new f.window.Event('hashchange'));
    assert.ok(!f.document.querySelector('.language-switch a').getAttribute('href').includes('#'));
  }
});

test('only an offscreen mobile preview scrolls on selection and it respects reduced motion', async () => {
  const compact = '(max-width: 670px)';
  for (const locale of ['en', 'ko']) {
    for (const [media, expected] of [[[], null], [[compact], 'smooth'], [[compact, '(prefers-reduced-motion: reduce)'], 'instant']]) {
      const f = await uiFixture(locale, 'home', '#note-placia', media);
      const tab = f.document.querySelector('#topic-forma');
      const panel = f.document.querySelector('#note-forma');
      const calls = [];
      panel.scrollIntoView = ({ behavior, block }) => calls.push([behavior, block]);
      const heading = panel.querySelector('h3');
      heading.getBoundingClientRect = () => ({ bottom: 800 });
      tab.click();
      assert.deepEqual(calls, []);
      heading.getBoundingClientRect = () => ({ bottom: 801 });
      f.location.hash = '#note-forma';
      f.window.dispatchEvent(new f.window.Event('hashchange'));
      assert.deepEqual(calls, []);
      tab.click();
      assert.deepEqual(calls, expected ? [[expected, 'start']] : []);
      assert.equal(tab.getAttribute('aria-selected'), 'true');
      assert.equal(panel.hidden, false);
      assert.ok(f.document.querySelector('.language-switch a:not([hidden])').getAttribute('href').endsWith('#note-forma'));
    }
  }
});

test('leaving the artwork hides the control in both modes', async () => {
  const css = await readFile(new URL('../style.css', import.meta.url), 'utf8');
  const rules = [...css.matchAll(/([^{}]*\.art-mode[^{}]*)\{([^{}]*)\}/g)];
  const reveal = rules.filter(([, , body]) => /opacity:\s*1\b|pointer-events:\s*auto\b/.test(body))
    .map(([, selector]) => selector).join(',');
  assert.match(reveal, /\.pixel-art:hover\s+\.art-mode/);
  assert.match(reveal, /\.art-mode:focus-visible/);
  assert.match(reveal, /\.art-mode\.tap-revealed/);
  assert.doesNotMatch(reveal, /aria-pressed|ascii-mode/);
});

test('a tap reveals the desk control without toggling the artwork or pinning it for a mouse', async () => {
  for (const locale of ['en', 'ko']) {
    for (const page of ['home', 'contact']) {
      const { document, window } = await uiFixture(locale, page);
      const image = document.querySelector('.pixel-art img');
      const mode = document.querySelector('.art-mode');
      const revealed = () => mode.classList.contains('tap-revealed');
      const click = (target, pointerType) => {
        const event = new window.Event('click', { bubbles: true });
        Object.defineProperty(event, 'pointerType', { value: pointerType });
        target.dispatchEvent(event);
      };
      assert.equal(revealed(), false);
      click(image, 'mouse');
      assert.equal(revealed(), false);
      click(image, 'touch');
      assert.equal(revealed(), true);
      assert.equal(mode.getAttribute('aria-pressed'), 'false');
      assert.equal(document.querySelector('.ascii').textContent, '');
      click(document.querySelector('h1'), 'touch');
      assert.equal(revealed(), false);

      click(image, 'touch');
      click(mode, 'touch');
      assert.equal(revealed(), false);
      click(document.querySelector('h1'), 'touch');
      assert.equal(mode.getAttribute('aria-pressed'), 'true');
      click(document.querySelector('.ascii-compact .gold'), 'touch');
      assert.equal(revealed(), true);
      assert.equal(mode.getAttribute('aria-pressed'), 'true');
      click(mode, 'touch');
      assert.equal(mode.getAttribute('aria-pressed'), 'false');
      assert.equal(revealed(), false);
    }
  }
});

test('both desk sizes render the exact plain text without a picture behind the characters', async () => {
  const css = await readFile(new URL('../style.css', import.meta.url), 'utf8');
  assert.doesNotMatch(css, /background-clip:\s*text|pixel-desk\.webp/);
  assert.match(css, /\.ascii-mode :is\(img, \.desk-mimic\)\s*\{\s*opacity:\s*0;/);
  for (const [size, lines] of [['wide', 54], ['compact', 36]]) {
    const text = (await readFile(new URL(`../content/desk-${size}.txt`, import.meta.url), 'utf8')).trimEnd();
    const rows = text.split('\n');
    assert.equal(rows.length, lines);
    assert.equal(Math.max(...rows.map((row) => row.length)), lines * 3);
    assert.match(text, /^[\x20-\x7e\n]+$/);
    for (const locale of ['en', 'ko']) {
      for (const page of ['home', 'contact']) {
        const { document } = await uiFixture(locale, page);
        const grid = document.querySelector(`.ascii-${size}`);
        const mode = document.querySelector('.art-mode');
        assert.equal(mode.getAttribute('aria-label'), copy[locale].ascii);
        assert.equal(grid.textContent, '');
        mode.click();
        assert.equal(grid.textContent, text);
        assert.equal(grid.querySelectorAll('img, svg, canvas').length, 0);
        const first = grid.firstChild;
        mode.click();
        mode.click();
        assert.equal(grid.firstChild, first);
        assert.equal(grid.textContent, text);
      }
    }
  }
});

test('the pixel desk toggles a decorative character layer without losing its alternative text', async () => {
  const { document } = await uiFixture('ko');
  const toggle = document.querySelector('.art-mode');
  assert.equal(toggle.hidden, false);
  assert.equal(toggle.getAttribute('aria-pressed'), 'false');
  toggle.click();
  assert.equal(toggle.getAttribute('aria-pressed'), 'true');
  assert.ok(document.querySelector('.ascii-mode .ascii[aria-hidden="true"]').textContent.length > 0);
  toggle.click();
  assert.equal(document.querySelector('.ascii-mode'), null);
  assert.equal(document.querySelector('.pixel-art img').getAttribute('alt'), copy.ko.deskAlt);
});

test('PACK JOB leads with the game and co-op decisions before a dedicated network case', () => {
  for (const locale of ['en', 'ko']) {
    const ko = locale === 'ko';
    const game = documents.get(pagePath(locale, 'pack-job'));
    const home = documents.get(pagePath(locale, 'home'));
    const about = documents.get(pagePath(locale, 'contact'));
    const lead = home.querySelector('#note-pack-job .note-body');
    assert.match(home.querySelector('.hero .intro').textContent, ko ? /Unity.*협동 게임/ : /multiplayer games in Unity/);
    assert.equal(lead.querySelector('h3').textContent, game.querySelector('.case-product-title').textContent);
    assert.match(lead.textContent.replace(/\s+/g, ' '), ko ? /협동 청소 게임.*업데이트.*얼룩.*네 명.*최대 1,392칸.*패킷 하나/ :
      /co-op cleanup game.*miss an update.*next packet.*cleaned.*four players.*up to 1,392 floor tiles/);
    assert.match(game.querySelector('.case-decision').textContent, ko ? /재접속.*25비트.*22비트.*계산상.*104바이트/ :
      /rejoin.*22 bits.*25.*calculated.*104 bytes/);
    assert.match(game.querySelector('.case-summary').textContent, ko ? /1~4명.*미믹.*동료/ : /one to four.*mimic.*teammate/);
    assert.ok(game.querySelector('.case-decision').textContent.includes('1,128 → 1,024 B'));
    assert.equal(lead.querySelector('a').textContent.trim(), copy[locale].meetGame);
    const gameLink = about.querySelector('.reading-list a');
    assert.equal(gameLink.getAttribute('href'), '../projects/pack-job/index.html#packet-budget');
    assert.ok(gameLink.textContent.includes(highlights[0][locale].metric));
    assert.deepEqual([...game.querySelectorAll('.case-meta a')].map((a) => a.getAttribute('href')), ['#packet-budget', '#verification']);
    const story = ['overview', 'related-engineering', 'engineering'];
    assert.deepEqual([...game.querySelectorAll('.case-article > section')].slice(0, 3).map((s) => s.id), story);
    assert.deepEqual([...game.querySelectorAll('.case-toc a')].slice(0, 3).map((a) => a.getAttribute('href')), story.map((id) => '#' + id));
    assert.match(game.querySelector('#overview').textContent, ko ? /20초.*스펀지.*미믹.*탈출/ : /20 seconds.*sponge.*mimic.*escape/);
    for (const id of ['mimic-cargo', 'voice-doors', 'crew-bucket']) assert.ok(game.getElementById('related-engineering').querySelector('#' + id));
    assert.match(game.querySelector('#engineering').textContent, ko ? /22비트.*1,024바이트/ : /22 bits.*1,024-byte/);
    assert.ok(game.querySelector('#engineering #packet-budget'));
  }
});

test('the mimic example shows the five-slot trade-off with an accessible disclosure and deep link', async () => {
  for (const locale of ['en', 'ko']) {
    const example = documents.get(pagePath(locale, 'pack-job')).querySelector('#overview #mimic-load');
    const [before, after] = example.querySelectorAll('.cargo-slots[aria-hidden="true"]');
    assert.equal(before.children.length, 5);
    assert.equal(before.querySelectorAll('.cargo-item').length, 3);
    assert.equal(after.querySelectorAll('.cargo-item').length, 2);
    assert.equal(after.querySelector('.cargo-rider').textContent, locale === 'ko' ? '동료 1명' : '1 teammate');
    assert.match(example.querySelector('p').textContent, locale === 'ko' ? /다섯 칸.*두 칸.*동료.*세 칸/ : /five slots.*teammate.*three free slots/);
    assert.ok(example.querySelector('details:not([open]) > summary').textContent.endsWith('?'));
    const { document } = await uiFixture(locale, 'pack-job', '#mimic-seat');
    assert.ok(document.querySelector('#mimic-seat[open]'));
    assert.ok(document.querySelector('.language-switch a').getAttribute('href').endsWith('#mimic-seat'));
  }
});

test('the PACK JOB comparison uses whole-stream rounding for every valid floor size', async () => {
  for (const locale of ['en', 'ko']) {
    const fallback = documents.get(pagePath(locale, 'pack-job')).getElementById('packet-budget');
    const values = (figure) => [...figure.querySelectorAll('.budget-row strong')].map((field) => field.textContent);
    assert.equal(fallback.querySelector('.budget-controls').hidden, true);
    assert.deepEqual(values(fallback), ['1,128 B', '1,024 B']);
    const { document, window } = await uiFixture(locale, 'pack-job', '#engineering');
    assert.ok(document.querySelector('.language-switch a').getAttribute('href').endsWith('#engineering'));
    const figure = document.getElementById('packet-budget');
    assert.equal(figure.querySelector('.budget-controls').hidden, false);
    const input = figure.querySelector('input');
    const [single, packed] = figure.querySelectorAll('meter');
    assert.equal(input.getAttribute('min'), '1');
    assert.equal(input.getAttribute('max'), '1392');
    const update = (n) => {
      Object.defineProperty(input, 'valueAsNumber', { configurable: true, value: n });
      input.dispatchEvent(new window.Event('input'));
    };
    for (let n = 1; n <= 1392; n++) {
      update(n);
      const fixed = 258 + Math.ceil(5 * n / 8);
      const fullGroups = Math.floor(n / 5) * Math.ceil(Math.log2(21 ** 5));
      const remaining = Math.ceil(Math.log2(21 ** (n % 5)));
      const grouped = 258 + Math.ceil((fullGroups + remaining) / 8);
      assert.equal(single.value, fixed);
      assert.equal(packed.value, grouped);
      assert.ok(grouped <= 1024 && grouped <= fixed);
      assert.equal(figure.querySelector('output').textContent, n.toLocaleString('en-US'));
      assert.deepEqual(values(figure), [fixed, grouped].map((v) => v.toLocaleString('en-US') + ' B'));
    }
    assert.match(figure.querySelector('.difference').textContent, locale === 'ko' ? /104바이트/ : /104 B/);
    for (const invalid of [-1, 0, 1.5, 1393, NaN, Infinity]) {
      update(invalid);
      assert.deepEqual(values(figure), ['1,128 B', '1,024 B']);
    }
  }
});

test('a walkthrough deep link opens its steps and keeps the target in translation', async () => {
  const f = await uiFixture('en', 'placia', '#execution-flow');
  assert.ok(f.document.getElementById('execution-flow').hasAttribute('open'));
  assert.ok(f.document.querySelector('.language-switch a:not([hidden])').getAttribute('href').endsWith('#execution-flow'));
});

test('manual disclosure toggles update the language link without changing the current URL', async () => {
  for (const locale of ['en', 'ko']) {
    const f = await uiFixture(locale, 'forma', '#encoding');
    const target = () => f.document.querySelector('.language-switch a:not([hidden])').getAttribute('href').split('#')[1];
    const toggle = (id, open) => {
      const section = f.document.getElementById(id);
      section.toggleAttribute('open', open);
      section.dispatchEvent(new f.window.Event('toggle'));
    };
    assert.equal(target(), 'encoding');
    toggle('encoding-time', true);
    assert.equal(target(), 'encoding-time');
    toggle('encoding-time', false);
    assert.equal(target(), 'encoding');
    toggle('encoding-time', true);
    toggle('execution-flow', true);
    toggle('encoding-time', false);
    assert.equal(target(), 'execution-flow');
    toggle('execution-flow', false);
    assert.equal(target(), 'implementation');
    assert.equal(f.location.hash, '#encoding');
  }
});

test('each related case opens from its original link and keeps its destination across languages', async () => {
  for (const { project, id } of investigations) {
    for (const locale of ['en', 'ko']) {
      const f = await uiFixture(locale, project, '#' + id);
      const selected = f.document.querySelectorAll('.engineering-note[open]');
      assert.equal(selected.length, 1);
      assert.equal(selected[0].id, id);
      const language = f.document.querySelector('.language-switch a:not([hidden])');
      assert.ok(language.getAttribute('href').endsWith('#' + id));
    }
  }
});

test('the desktop reading guide marks one section and batches fast scroll events', async () => {
  const f = await uiFixture('ko', 'pack-job', '#implementation-evidence');
  assert.ok(f.document.querySelector('#implementation-evidence').hasAttribute('open'));
  const links = [...f.document.querySelectorAll('.case-toc a')];
  const active = () => [...f.document.querySelectorAll('.case-toc a[aria-current="location"]')].map((item) => item.getAttribute('href'));
  let offset = 0;
  for (const [i, link] of links.entries()) {
    const target = f.document.getElementById(link.getAttribute('href').slice(1));
    target.getBoundingClientRect = () => ({ top: (i + 1) * 400 - offset });
  }
  f.frames.shift()();
  assert.deepEqual(active(), []);
  offset = 730;
  f.window.dispatchEvent(new f.window.Event('scroll'));
  f.window.dispatchEvent(new f.window.Event('scroll'));
  assert.equal(f.frames.length, 1);
  f.frames.shift()();
  assert.deepEqual(active(), ['#related-engineering']);
  offset = 1220;
  f.window.dispatchEvent(new f.window.Event('scroll'));
  f.frames.shift()();
  assert.deepEqual(active(), ['#engineering']);
  offset = 1620;
  f.window.dispatchEvent(new f.window.Event('resize'));
  f.frames.shift()();
  assert.deepEqual(active(), ['#implementation']);
});

test('Formelt separates encoder measurements from the earlier Forma queue experiment in both languages', () => {
  for (const locale of ['en', 'ko']) {
    const ko = locale === 'ko';
    const home = documents.get(pagePath(locale, 'home'));
    const forma = documents.get(pagePath(locale, 'forma'));
    const summary = forma.querySelector('.case-summary').textContent;
    assert.match(summary, ko ? /사진.*서버에 올리지 않고.*Formelt.*PDF.*MP4/ : /Formelt.*photos.*without uploading.*PDF.*MP4/);
    assert.match(forma.querySelector('.case-product-title').textContent, /Windows.*macOS/);
    assert.match(forma.querySelector('#overview').textContent, /Windows x64.*(?:Apple Silicon Mac|Macs with Apple silicon).*Forma/);
    assert.match(forma.querySelector('#overview').textContent, ko ? /게임.*WebP.*HEIC.*JPG.*영어.*중국어/ : /game.*WebP.*HEIC.*JPG.*English.*Chinese/);
    const lead = forma.querySelector('.case-heading');
    assert.ok(!lead.querySelector('table'));
    assert.ok(lead.querySelector('.screen-image-link img').src.endsWith('assets/screens/formelt-preview.png'));
    assert.match(lead.querySelector('figcaption').textContent, /122\.5 KB.*40\.6 KB/);
    const encoder = forma.querySelector('#verification #encoding');
    assert.match(encoder.textContent, ko ? /1\.3\.2[\s\S]*Mac.*합성 영상.*3회.*FFmpeg.*중앙값/ : /1\.3\.2[\s\S]*three runs.*Mac.*synthetic.*FFmpeg.*median/);
    assert.deepEqual([...encoder.querySelectorAll('.encoding-bench td')].map((cell) => cell.textContent),
      ['126.2 MiB', '115.6 MiB', '369.5 MiB', '344.8 MiB']);
    assert.match(forma.querySelector('#engineering .bench caption').textContent, /Forma 1\.0/);
    assert.match(forma.querySelector('#engineering > p:not(.kicker)').textContent, /Forma 1\.0/);
    assert.match(home.querySelector('#note-forma .note-body').textContent.replace(/\s+/g, ' '), ko ?
      /Rust.*96장.*중앙값.*61\.5%.*바이트.*MP4 36개/ : /Rust.*median.*96 images.*61\.5%.*byte for byte.*36 MP4s/);
    assert.match(forma.querySelector('.case-decision').textContent, ko ?
      /최대 세 장.*동시에.*확인 창.*목록 순서.*저장/ : /up to three.*at once.*prompts.*saves files.*original order/);
    assert.match(forma.querySelector('#mp4-memory + p').textContent, ko ?
      /인코더 설정.*두 패스.*디코딩.*필터링.*스레드.*하나로/ : /encoder settings fixed.*decoding and filtering.*one thread each.*both passes/);
    assert.match(forma.querySelector('#implementation-evidence').textContent, /two_pass\.rs.*smoke\.py/);
    for (const [study, section, heading] of [['verification', 'local-files', 'localFiles'], ['engineering', 'why-rust', 'whyRust']]) {
      const label = forma.querySelector(`#${study} #${section}`);
      assert.equal(label.textContent, copy[locale][heading]);
      assert.equal(label.nextElementSibling.textContent, copy[locale][heading + 'Detail']);
    }
    assert.ok(forma.querySelector('.case-toc a[href="#why-rust"]'));
    assert.match(forma.querySelector('#implementation-evidence').textContent, /preferences\.rs.*codec\.sh/);
    assert.deepEqual([...forma.querySelectorAll('#engineering .bench td')].map((cell) => cell.textContent),
      ['11.061 s', '2.859 s', '247.7 MiB', '178.7 MiB']);
  }
});

test('Formelt links the current MP4 results and the earlier preview study to their own evidence', async () => {
  for (const locale of ['en', 'ko']) {
    const doc = documents.get(pagePath(locale, 'forma'));
    const current = doc.querySelector('#verification');
    const legacy = doc.querySelector('#preview-verification');
    const toc = (id) => doc.querySelector(`.case-toc a[href="#${id}"]`).textContent;
    assert.equal(toc('verification'), copy[locale].currentRelease);
    assert.equal(toc('engineering'), copy[locale].legacyQueue);
    assert.equal(toc('preview-verification'), copy[locale].previewResults);
    assert.deepEqual([...doc.querySelectorAll('.case-lead .case-meta a')].map(a => a.getAttribute('href')),
      ['#verification', '#product-screens']);
    assert.equal(toc('forma-editors'), copy[locale].editors);
    assert.equal(doc.querySelector('.case-article').lastElementChild.id, 'forma-editors');
    assert.equal(current.querySelector('h2').textContent, copy[locale].currentRelease);
    assert.match(current.querySelector('#mp4-memory + p + .result-note').textContent, /6\.7%.*369\.5.*344\.8.*24\.7 MiB.*1080p.*4K/);
    assert.match(current.querySelector('#mp4-memory ~ h3 + p').textContent, /FFmpeg/);
    assert.ok(current.querySelector('figure#encoding table.encoding-bench'));
    assert.ok(current.querySelector('#encoding details#encoding-time summary'));
    assert.doesNotMatch(current.textContent, /Forma 1\.0|8\.2|bench\.py/);
    assert.match(legacy.querySelector('p').textContent, locale === 'ko' ? /하드 링크 100개.*각 버전을 한 번씩/ : /each build once.*100 hard links/);
    const [before, after] = [...doc.querySelectorAll('#engineering .bench tbody tr:first-child td')].map((td) => parseFloat(td.textContent));
    const delta = (before - after).toFixed(1);
    const result = legacy.querySelector('.result-note strong').textContent.replace(/\s+/g, ' ');
    assert.ok(result.includes(locale === 'ko' ? `약 ${delta}초` : `about ${delta} seconds`));
    assert.doesNotMatch(legacy.textContent, /8\.202/);
    assert.doesNotMatch(legacy.textContent, /Formelt 1\.3\.2|two_pass\.rs|344\.8/);
    const refs = legacy.querySelector('#preview-evidence');
    assert.equal(refs.querySelectorAll('a').length, 0);
    assert.equal(refs.querySelectorAll('code').length, previewEvidence[locale].references.length);
    for (const file of previewEvidence[locale].references) {
      assert.ok(refs.textContent.includes(file.path));
      assert.ok(refs.textContent.includes(file.detail));
    }
    const f = await uiFixture(locale, 'forma', '#preview-evidence');
    assert.ok(f.document.querySelector('#preview-evidence[open]'));
    assert.ok(f.document.querySelector('.language-switch a:not([hidden])').getAttribute('href').endsWith('#preview-evidence'));
  }
});

test('Formelt separates the packaged app checks from the encoder and preview benchmarks', async () => {
  for (const locale of ['ko', 'en']) {
    const { document } = await uiFixture(locale, 'forma', '#device-checks');
    const check = document.querySelector('#verification details#device-checks[open]');
    assert.ok(check);
    assert.match(check.querySelector('caption').textContent, /Formelt 1\.3\.2.*M4 Mac.*macOS 27\.3\.1/);
    assert.deepEqual([...check.querySelectorAll('td')].map(cell => cell.textContent),
      ['423.1 MiB', '139.1 MiB', '137.9 MiB']);
    assert.match(check.textContent.replace(/\s+/g, ' '), /256.*1024.*120.*DOCX.*106.*0\.1%.*0\.3/);
    assert.ok(document.querySelector('.language-switch a').getAttribute('href').endsWith('#device-checks'));
    assert.doesNotMatch(check.textContent, /Windows/);
    assert.match(document.querySelector('#local-files + p').textContent, /FFmpeg.*AI/);
  }
});

test('Formelt reports the paired timings and preview worker memory in both languages', async () => {
  const csv = await readFile(new URL('../' + performanceTrials, import.meta.url), 'utf8');
  const [header, ...lines] = csv.trim().split(/\r?\n/);
  assert.equal(header, 'test,pair,before_ms,after_ms,before_with_check_ms,after_with_check_ms,before_peak_mib,after_peak_mib,output_identical');
  assert.equal(lines.length, 40);
  const groups = new Map();
  for (const line of lines) {
    const [name, pair, ...cells] = line.split(',');
    assert.equal(cells.length, 7);
    assert.equal(cells.pop(), 'yes');
    const queue = name === 'batch_96' || name === 'single_1';
    cells.forEach((value, i) => {
      if (i < 2 || (i < 4) === queue) assert.match(value, /^\d+(?:\.\d+)?$/);
      else assert.equal(value, '');
    });
    if (!groups.has(name)) groups.set(name, []);
    const rows = groups.get(name);
    assert.equal(pair, String(rows.length + 1));
    rows.push(cells.map(Number));
  }
  function medians(name, index) {
    const rows = groups.get(name);
    assert.equal(rows.length, name === 'preview_webp' ? 15 : 5);
    return [index, index + 1].map(col => rows.map(row => row[col]).sort((a, b) => a - b)[(rows.length - 1) / 2]);
  }
  const [before, after] = medians('batch_96', 2);
  const drop = ((1 - after / before) * 100).toFixed(1) + '%';
  const [oldPeak, newPeak] = medians('preview_png', 4);
  const peakDrop = ((1 - newPeak / oldPeak) * 100).toFixed(1) + '%';
  assert.equal(groups.get('preview_webp').filter(([a, b]) => b < a).length, 11);
  const highlight = highlights.find(item => item.slug === 'forma');
  assert.equal(highlight.date, '2026-12-27');
  for (const locale of ['en', 'ko']) {
    const ko = locale === 'ko';
    const sec = ko ? '초' : ' s';
    const seconds = n => (n / 1000).toFixed(2);
    const metric = seconds(before) + (ko ? '초' : '') + ' → ' + seconds(after) + sec;
    assert.equal(highlight[locale].metric, metric);
    assert.ok(highlight[locale].preview.includes(drop));
    const doc = documents.get(pagePath(locale, 'forma'));
    const result = doc.querySelector('#batch-results');
    assert.ok(result.querySelector('strong').textContent.includes(drop));
    assert.match(result.textContent, /M4 Mac.*96.*PNG.*4\.66.*1\.80.*0\.11/);
    assert.ok(doc.querySelector('#preview-memory + p').textContent.includes(peakDrop));
    const study = doc.querySelector('#verification details#performance');
    assert.ok(!study.hasAttribute('open'));
    assert.match(study.textContent, /384×216.*2,000.*36\.71/s);
    assert.match(study.textContent, /128×72.*66/);
    assert.match(study.textContent, /WebP.*1\.30.*1\.48.*15.*11/);
    assert.match(study.textContent, ko ? /1920×1080.*5회.*5회/ : /1920×1080.*five.*five/);
    const tables = [...study.querySelectorAll('table')];
    assert.deepEqual(tables.map(t => t.querySelectorAll('tbody tr').length), [7, 3]);
    const cells = (name, index, unit) => medians(name, index).map(n => (unit === sec ? seconds(n) : n.toFixed(2)) + unit);
    assert.deepEqual([...study.querySelectorAll('tbody tr')].map(row => [...row.querySelectorAll('td')].map(td => td.textContent)), [
      cells('batch_96', 2, sec), cells('batch_96', 0, sec), cells('single_1', 2, ' ms'),
      cells('preview_png', 0, ' ms'), cells('preview_jpg', 0, ' ms'), cells('preview_webp', 0, sec), cells('ai_2x', 0, sec),
      cells('preview_png', 4, ' MiB'), cells('preview_jpg', 4, ' MiB'), cells('preview_webp', 4, ' MiB'),
    ]);
    const url = new URL(study.querySelector('a[download]').getAttribute('href'), 'https://portfolio.test/' + pagePath(locale, 'forma'));
    assert.equal(url.pathname, '/' + performanceTrials);
    const { document } = await uiFixture(locale, 'forma', '#performance');
    assert.ok(document.querySelector('#performance[open]'));
    assert.ok(document.querySelector('.language-switch a').getAttribute('href').endsWith('#performance'));
  }
});

test('Formelt file size claims match the six synthetic inputs and all 36 public measurements', async () => {
  const csv = await readFile(new URL('../' + mp4Trials, import.meta.url), 'utf8');
  const [header, ...lines] = csv.trim().split(/\r?\n/);
  assert.equal(header, 'height,cap_bytes,output_bytes,order,repeat,pattern,width,fps,input_ms,input_bytes,input_frames,output_frames,output_ms,video_ms,audio_ms,audio_nonzero,source_unchanged,encode_ms');
  assert.equal(lines.length, 36);
  const groups = new Map();
  const trials = new Set();
  for (const [index, line] of lines.entries()) {
    const values = line.split(',');
    assert.equal(values.length, header.split(',').length);
    for (const value of values) assert.match(value, /^(?:\d+(?:\.\d+)?|testsrc2?|True)$/);
    const row = Object.fromEntries(header.split(',').map((key, i) => [key, values[i]]));
    assert.equal(Number(row.order), index + 1);
    assert.match(row.repeat, /^[123]$/);
    assert.match(row.pattern, /^testsrc2?$/);
    assert.equal(row.source_unchanged, 'True');
    assert.equal(row.audio_nonzero, 'True');
    assert.equal(row.input_frames, row.output_frames);
    assert.equal(Number(row.input_frames), Number(row.fps) * Number(row.input_ms) / 1000);
    for (const key of ['output_ms', 'video_ms', 'audio_ms']) assert.equal(row[key], row.input_ms);
    assert.ok(Number(row.encode_ms) > 0);
    assert.ok(Number(row.output_bytes) > 0 && Number(row.output_bytes) < Number(row.cap_bytes));
    assert.ok(Number(row.cap_bytes) < Number(row.input_bytes));
    const group = row.height + 'p/' + row.cap_bytes;
    trials.add([group, row.pattern, row.repeat].join('/'));
    groups.set(group, Math.max(groups.get(group) ?? 0, Number(row.output_bytes)));
  }
  assert.equal(trials.size, 36);
  assert.equal(groups.size, 6);
  assert.equal(groups.get('1080p/1000000'), 978662);
  for (const locale of ['en', 'ko']) {
    const doc = documents.get(pagePath(locale, 'forma'));
    const detail = doc.querySelector('#verification details#mp4-limits');
    assert.ok(!detail.hasAttribute('open'));
    assert.match(doc.querySelector('#file-size').textContent, /36/);
    assert.match(doc.querySelector('#file-size + p').textContent, /978,662.*SHA-256/);
    assert.match(doc.querySelector('meta[property="og:description"]').content, /36/);
    assert.match(documents.get(pagePath(locale, 'home')).querySelector('#note-forma .note-body').textContent, /36/);
    assert.match(detail.textContent, /M4 Mac.*16\u00a0GB.*macOS 27\.0\.1/);
    const url = new URL(detail.querySelector('a[download]').getAttribute('href'), 'https://portfolio.test/' + pagePath(locale, 'forma'));
    assert.equal(url.pathname, '/' + mp4Trials);
    const table = [...detail.querySelectorAll('tbody tr')].map(row => [...row.children].map(cell => cell.textContent));
    assert.deepEqual(table, [...groups].map(([key, bytes]) => {
      const [height, limit] = key.split('/');
      return [height, (Number(limit) / 1000).toLocaleString('en-US') + ' kB', bytes.toLocaleString('en-US') + ' B'];
    }));
    const { document } = await uiFixture(locale, 'forma', '#mp4-limits');
    assert.ok(document.querySelector('#mp4-limits[open]'));
    assert.ok(document.querySelector('.language-switch a').getAttribute('href').endsWith('#mp4-limits'));
  }
});

test('the separate M4 timing comparison keeps its conditions and opens across languages', async () => {
  for (const locale of ['en', 'ko']) {
    const ko = locale === 'ko';
    const test = documents.get(pagePath(locale, 'forma')).querySelector('#encoding details#encoding-time');
    assert.equal(test.hasAttribute('open'), false);
    assert.ok(test.querySelector('summary').textContent.endsWith('?'));
    assert.match(test.querySelector('caption').textContent, ko ? /별도 4K.*6회.*중앙값/ : /Separate 4K.*Median of six runs/);
    assert.equal(test.querySelectorAll('th[scope="col"]').length, 3);
    assert.equal(test.querySelectorAll('th[scope="row"]').length, 4);
    assert.deepEqual([...test.querySelectorAll('td')].map((cell) => cell.textContent),
      [...(ko ? ['9.56초', '9.42초'] : ['9.56 s', '9.42 s']), '8.44–11.86', '6.81–11.86',
        '430.1 MiB', '395.4 MiB', '430.0–430.6', '384.5–396.6']);
    const text = test.textContent.replace(/\s+/g, ' ');
    assert.match(text, ko ? /M4 Mac.*5초.*합성 영상.*24fps.*12개.*0.14초/ : /M4 Mac.*five-second synthetic.*24 fps.*12 files.*0.14-second/);
    const { document } = await uiFixture(locale, 'forma', '#encoding-time');
    assert.ok(document.querySelector('#encoding-time[open]'));
    assert.ok(document.querySelector('.language-switch a').getAttribute('href').endsWith('#encoding-time'));
  }
});

test('the editor group links to all three attributed editions with reviewed, local icons and captures', async () => {
  const upstream = ['PhotoCraft 0.24.6', 'DeckCraft 0.20.0', 'WordCraft 0.21.0'];
  const formats = ['PSD', 'PPTX', 'DOCX'];
  for (const locale of ['en', 'ko']) {
    for (const page of ['home', 'forma']) {
      const path = pagePath(locale, page);
      const links = [...documents.get(path).querySelectorAll('#forma-editors .editor-links a')];
      assert.equal(links.length, 3);
      for (const [index, slug] of editorSlugs.entries()) {
        const link = links[index];
        const url = new URL(link.getAttribute('href'), `https://portfolio.test/${path}`);
        assert.equal(url.pathname, '/' + pagePath(locale, slug));
        assert.ok(link.textContent.includes(formats[index]));
        const image = link.querySelector('img');
        assert.ok(image.getAttribute('src').endsWith(`assets/${slug}.png`));
        assert.equal(image.getAttribute('alt'), '');
        const detail = documents.get(pagePath(locale, slug));
        assert.ok(detail.querySelector('.case-sidebar').textContent.includes(upstream[index]));
        assert.ok(detail.querySelector('#overview').textContent.includes(upstream[index]));
        assert.ok(detail.querySelector('#product-screens img').getAttribute('src').endsWith(`assets/screens/${slug}.png`));
      }
    }
  }
  const pixels = new Map([
    ['assets/forma-sprite.png', [104, 138]], ...editorSlugs.map((slug) => [`assets/${slug}.png`, [128, 128]]),
    ['assets/screens/forma-photo.png', [1450, 930]], ['assets/screens/forma-slides.png', [1380, 900]],
    ['assets/screens/forma-write.png', [1440, 960]],
  ]);
  for (const [file, dimensions] of pixels) {
    const data = await readFile(new URL('../' + file, import.meta.url));
    assert.equal(data.subarray(0, 8).toString('hex'), '89504e470d0a1a0a');
    assert.deepEqual([data.readUInt32BE(16), data.readUInt32BE(20)], dimensions, file);
    for (let start = 8; start < data.length; start += data.readUInt32BE(start) + 12) {
      const chunk = data.subarray(start + 4, start + 8).toString('ascii');
      assert.ok(!['eXIf', 'tEXt', 'iTXt', 'zTXt'].includes(chunk), `Review metadata in ${file}`);
    }
  }
});

test('sprite and dialogue examples match the packaged data without requiring JavaScript', () => {
  for (const locale of ['en', 'ko']) {
    const photo = documents.get(pagePath(locale, 'forma-photo')).getElementById('sprite-example');
    assert.deepEqual([...photo.querySelectorAll('dd')].map((e) => e.textContent),
      ['192 × 192 px', '104 × 138 px', 'x = 44, y = 24']);
    assert.ok(photo.querySelector('label input[type="checkbox"][checked]'));
    assert.ok(photo.querySelector('img').getAttribute('src').endsWith('assets/forma-sprite.png'));
    const write = documents.get(pagePath(locale, 'forma-write')).getElementById('dialogue-example');
    assert.equal(write.querySelector('mark').textContent, 'garden.001');
    assert.deepEqual(JSON.parse(write.querySelector('details pre code').textContent),
      { id: 'bridge.002', speaker: '여울', text: '저건 우리 그림자야.' });
  }
});

test('slide rehearsal follows the source range, rounds up once and rejects invalid speeds', async () => {
  for (const locale of ['en', 'ko']) {
    const ko = locale === 'ko';
    const staticView = documents.get(pagePath(locale, 'forma-slides')).getElementById('rehearsal');
    assert.equal(staticView.querySelector('.reading-rate').hidden, true);
    assert.equal(staticView.querySelector('output').textContent, ko ? '39초' : '39 sec');
    const { document, window } = await uiFixture(locale, 'forma-slides', '#engineering');
    const figure = document.getElementById('rehearsal');
    assert.equal(figure.querySelector('.reading-rate').hidden, false);
    const input = figure.querySelector('input');
    const duration = figure.querySelector('output');
    assert.deepEqual(['min', 'max', 'step', 'value'].map((a) => input.getAttribute(a)), ['120', '600', '10', '300']);
    const update = (speed) => {
      Object.defineProperty(input, 'valueAsNumber', { configurable: true, value: speed });
      input.dispatchEvent(new window.Event('input'));
    };
    const noteCharacters = 39 + 43 + 32 + 45 + 34;
    for (let speed = 120; speed <= 600; speed += 10) {
      update(speed);
      const seconds = Math.ceil(60 * noteCharacters / speed);
      const expected = seconds < 60 ? (ko ? `${seconds}초` : `${seconds} sec`)
        : (ko ? `1분 ${seconds - 60}초` : `1 min ${seconds - 60} sec`);
      assert.equal(duration.textContent, expected);
      assert.equal(figure.querySelector('.reading-rate span').textContent, String(speed));
    }
    for (const invalid of [0, 100, 121, 300.1, 601, Infinity, NaN]) {
      update(invalid);
      assert.equal(duration.textContent, ko ? '20초' : '20 sec');
    }
  }
});

test('localized product types are visible before selection and shared across project pages', () => {
  for (const locale of ['en', 'ko']) {
    const home = documents.get(pagePath(locale, 'home'));
    const listing = documents.get(pagePath(locale, 'projects'));
    const types = locale === 'ko' ? ['협동 게임', '파일 변환 도구', '여행 기록 앱'] :
      ['Co-op game', 'File converter', 'Travel journal'];
    assert.deepEqual([...home.querySelectorAll('.note-links a .note-type')].map((type) => type.textContent), types);
    for (const project of projects) {
      const { category } = project[locale];
      assert.match(category, locale === 'ko' ? /[가-힣]/ : /[a-z]/);
      const doc = documents.get(pagePath(locale, project.slug));
      assert.equal(doc.querySelector('.case-lead .kicker').textContent, category);
      assert.ok(listing.querySelector(`.project-link[href="${project.slug}/index.html"] .identity .meta`).textContent.endsWith(' / ' + category));
      if (!featured.includes(project.slug)) continue;
      const link = home.getElementById('topic-' + project.slug);
      assert.equal(link.querySelector('.note-name').textContent, project.name);
      assert.equal(link.querySelector('.note-type').textContent, category);
      assert.equal(link.querySelector('.note-type').closest('[hidden], [aria-hidden="true"]'), null);
    }
  }
});

test('featured previews summarize outcomes and the case studies explain the design choices', () => {
  for (const locale of ['en', 'ko']) {
    const home = documents.get(pagePath(locale, 'home'));
    for (const item of highlights) {
      const preview = home.querySelector(`#note-${item.slug} .note-body p:not(.meta)`).textContent;
      const detail = documents.get(pagePath(locale, item.slug));
      const decision = detail.querySelector('.case-decision').textContent;
      assert.equal(preview, item[locale].preview);
      assert.ok(decision.startsWith(item[locale].decision));
      assert.ok(preview.length < item[locale].decision.length);
      for (const sentence of preview.split(/(?<=\.)\s+/)) {
        assert.ok(!decision.includes(sentence), `${item.slug} (${locale}) repeats "${sentence}"`);
      }
    }
    const placia = documents.get(pagePath(locale, 'placia'));
    assert.match(home.querySelector('#note-placia .note-body').textContent, locale === 'ko' ?
      /재시도.*통합 테스트.*12건.*동시에.*하나/ : /retry.*integration test.*12 identical requests.*same session/);
    assert.match(placia.querySelector('.case-decision').textContent, locale === 'ko' ?
      /같은 기기.*세션이 유효.*원래 응답.*암호화.*PostgreSQL 트랜잭션/ : /same device.*session is valid.*original response.*encrypted.*PostgreSQL transaction/);
  }
});

test('the same three scoped results lead the homepage, project index, detail and verification history', () => {
  assert.deepEqual(highlights.map((item) => item.slug), featured);
  for (const locale of ['en', 'ko']) {
    const home = documents.get(pagePath(locale, 'home'));
    const listing = documents.get(pagePath(locale, 'projects'));
    const about = documents.get(pagePath(locale, 'contact'));
    for (const item of highlights) {
      const proof = item[locale];
      const link = home.getElementById('topic-' + item.slug);
      const panel = home.getElementById(link.dataset.note);
      const detail = documents.get(pagePath(locale, item.slug));
      assert.ok(!link.closest('[hidden]'));
      if (item.slug === 'pack-job') {
        assert.match(proof.label, locale === 'ko' ? /4인.*최대 패킷 크기.*계산값/ : /Max 4-player packet\u00a0size\u00a0\(calculated\)/);
        const verification = detail.querySelector('#verification');
        assert.match(verification.querySelector('p').textContent, locale === 'ko'
          ? /로컬.*128개.*가장 큰 맵.*1,024바이트 이내.*일치/ : /128 seeds.*local.*largest.*within 1,024 bytes.*matched/);
        assert.match(verification.querySelector('.result-note').textContent, locale === 'ko'
          ? /계산.*1,392.*766.*258.*1,024.*1,128/ : /Calculated.*1,392.*766.*258.*1,024.*1,128/);
        assert.match(detail.querySelector('#boundary').textContent, locale === 'ko' ?
          /계산.*로컬.*Steam.*측정하지/ : /calculated.*locally.*haven’t measured.*Steam/);
      }
      if (item.slug === 'forma') {
        assert.match(proof.label, locale === 'ko' ? /M4 Mac.*JPG 96장.*PNG/ : /96 JPEGs.*PNG.*M4 Mac/);
        assert.match(detail.querySelector('#encoding > p').textContent, locale === 'ko' ?
          /Mac.*3회.*중앙값/ : /three runs.*Mac.*median/);
        assert.ok(detail.querySelector('#mp4-memory + p + .result-note').textContent.includes(((1 - 344.8 / 369.5) * 100).toFixed(1) + '%'));
      }
      assert.equal(link.querySelector('strong').textContent, proof.metric);
      assert.equal(link.querySelector('.note-label').textContent, proof.label);
      const target = `projects/${item.slug}/index.html#${item.anchor}`;
      assert.equal(panel.querySelector('.case-meta a:last-child').getAttribute('href'), target);
      const history = about.querySelector(`.reading-list a[href="../${target}"]`);
      assert.equal(history.querySelector('time').getAttribute('datetime'), item.date);
      const result = listing.querySelector(`.project-link[href="${item.slug}/index.html"] .list-result`);
      for (const entry of [history, result]) {
        assert.ok(entry.textContent.includes(proof.label));
        assert.equal(entry.querySelector('strong').textContent, proof.metric);
      }
      assert.ok(detail.getElementById(item.anchor));
    }
    const placia = documents.get(pagePath(locale, 'placia'));
    assert.deepEqual([...placia.querySelectorAll('#retries b')].map((item) => item.textContent), ['12', '1', '1']);
    assert.match(placia.querySelector('#retries').textContent.replace(/\s+/g, ' '), locale === 'ko' ? /멱등 키.*거부/ : /idempotency key.*fail/);
    const retryTable = placia.querySelector('#retries table');
    assert.equal(retryTable.querySelectorAll('th[scope="col"]').length, 2);
    assert.equal(retryTable.querySelectorAll('th[scope="row"]').length, 3);
    assert.match(retryTable.textContent.replace(/\s+/g, ' '), locale === 'ko'
      ? /기존 세션이 유효하면 그대로 반환.*12건.*1개.*다른 기기.*거부/ : /original session.*12 identical.*one session.*Different device.*fails/);
    assert.equal(home.querySelector('.archive a[href="projects/placia/index.html"]'), null);
  }
});

test('both G5 Night capsules and the current app assets use their native pixel sizes', async () => {
  for (const [file, size] of [
    ['pack-job-g5-header.png', [920, 430]], ['pack-job-g5-main.png', [1232, 706]],
    ['formelt.png', [64, 64]], ['placia.png', [180, 180]], ['screens/formelt.png', [890, 560]],
    ['screens/formelt-preview.png', [1120, 728]],
  ]) {
    const path = 'assets/' + file;
    assert.ok(assets.has(path));
    const png = await readFile(new URL('../' + path, import.meta.url));
    assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], size);
  }
  assert.ok(!assets.has('assets/pack-job.webp'));
  assert.ok(!assets.has('assets/forma.png'));
});
