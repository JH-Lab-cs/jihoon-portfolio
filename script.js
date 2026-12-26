// @ts-check
(() => {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.site-nav');
  const header = document.querySelector('.site-header');

  if (toggle instanceof HTMLButtonElement && nav instanceof HTMLElement && header instanceof HTMLElement) {
    const breakpoint = window.matchMedia('(max-width: 359px)');
    /** @param {boolean} open */
    const setOpen = (open) => {
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', (open ? toggle.dataset.closeLabel : toggle.dataset.openLabel) || 'Menu');
      nav.classList.toggle('is-open', open);
    };
    document.documentElement.classList.add('js');
    toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
    nav.addEventListener('click', (event) => {
      if (event.target instanceof Element && event.target.closest('a')) setOpen(false);
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setOpen(false);
        toggle.focus();
      }
    });
    document.addEventListener('click', (event) => {
      if (event.target instanceof Node && !header.contains(event.target)) setOpen(false);
    });
    breakpoint.addEventListener('change', (event) => {
      if (!event.matches) setOpen(false);
    });
  }
  document.querySelectorAll('[data-current-year]').forEach((element) => {
    element.textContent = String(new Date().getFullYear());
  });

  /** @param {Element} field */
  function paintAscii(field) {
    // Adjacent characters share an ink span. Untinted text stays in plain text nodes.
    /** @type {Map<string, string>} */
    const inks = new Map();
    const palette = { sky: 'O%#@|/\\', dusk: 'vwBXH', copper: '!?iua', gold: '8MW' };
    for (const [name, symbols] of Object.entries(palette)) {
      for (const symbol of symbols) inks.set(symbol, name);
    }
    for (const grid of field.querySelectorAll('[data-rows]')) {
      const rows = grid.getAttribute('data-rows') || '';
      const runs = document.createDocumentFragment();
      for (let start = 0; start < rows.length;) {
        const ink = inks.get(rows[start]);
        let end = start + 1;
        while (end < rows.length && inks.get(rows[end]) === ink) end++;
        const text = rows.slice(start, end);
        if (ink) {
          const span = document.createElement('span');
          span.className = ink;
          span.textContent = text;
          runs.append(span);
        } else {
          runs.append(text);
        }
        start = end;
      }
      grid.append(runs);
    }
  }

  const art = document.querySelector('.pixel-art');
  const mode = art?.querySelector('.art-mode');
  const field = art?.querySelector('.ascii');
  if (art && mode instanceof HTMLButtonElement && field instanceof HTMLElement && field.querySelector('[data-rows]')) {
    mode.hidden = false;
    const image = art.querySelector('img');
    // A completed tap reveals the control without activating it during a scroll.
    document.addEventListener('click', (event) => {
      const onPicture = event.target === image || (event.target instanceof Node && field.contains(event.target));
      const tapped = onPicture && (event.pointerType === 'touch' || window.matchMedia('(hover: none)').matches);
      mode.classList.toggle('tap-revealed', tapped);
    });
    mode.addEventListener('click', () => paintAscii(field), { once: true });
    mode.addEventListener('click', () => {
      const active = art.classList.toggle('ascii-mode');
      mode.setAttribute('aria-pressed', String(active));
    });
  }

  // Without JavaScript the project titles remain ordinary links to complete pages.
  const list = document.querySelector('.note-links');
  const tabs = Array.from(document.querySelectorAll('.note-links a[data-note]'));
  const panels = tabs.map((tab) => document.getElementById(tab.getAttribute('data-note') || ''));
  const translations = document.querySelectorAll('.language-switch a');
  /** @param {string} hash */
  function linkTranslations(hash) {
    for (const link of translations) {
      const base = link.getAttribute('href')?.split('#')[0];
      if (base) link.setAttribute('href', base + hash);
    }
  }

  /** @param {string} hash */
  function rememberSelection(hash) {
    try {
      window.history.replaceState(window.history.state, '', hash);
    } catch {
      // Local file previews can block history changes. Keep the language links usable.
    }
    linkTranslations(hash);
  }

  const filters = document.querySelector('.project-filters');
  const buttons = Array.from(document.querySelectorAll('.project-filters button[data-filter]'));
  const cards = document.querySelectorAll('.project-card');
  const count = document.querySelector('[data-project-count]');
  /** @param {Element} selected */
  function filterProjects(selected) {
    const area = selected.getAttribute('data-filter');
    let total = 0;
    for (const button of buttons) button.setAttribute('aria-pressed', String(button === selected));
    for (const card of cards) {
      const visible = area === 'all' || card.getAttribute('data-field') === area;
      card.toggleAttribute('hidden', !visible);
      if (visible) total++;
    }
    if (count) {
      count.textContent = document.documentElement.lang === 'ko'
        ? `프로젝트 ${total}개` : `${total} ${total === 1 ? 'project' : 'projects'}`;
    }
  }
  if (filters instanceof HTMLElement && buttons.length && cards.length) {
    for (const button of buttons) {
      button.addEventListener('click', () => {
        filterProjects(button);
        rememberSelection('#' + button.getAttribute('data-filter'));
      });
    }
    filters.hidden = false;
  }

  function syncPage() {
    const hash = window.location.hash;
    const anchor = document.getElementById(hash.slice(1));
    if (buttons.length) {
      const match = buttons.find((button) => button.getAttribute('data-filter') === hash.slice(1));
      // Skip links and Back to top should leave the current selection in place.
      if (!anchor) {
        filterProjects(match || buttons[0]);
        linkTranslations(match ? hash : '');
      }
      return;
    }
    if (anchor?.tagName === 'DETAILS') anchor.setAttribute('open', '');
    linkTranslations(anchor && /^[a-z][a-z0-9-]+$/.test(anchor.id) ? hash : '');
    if (!list || !panels.length || panels.some((panel) => !panel)) return;
    const active = panels.findIndex((panel) => panel === anchor);
    if (active >= 0) selectTab(active);
  }

  /** @param {number} selected */
  function selectTab(selected) {
    tabs.forEach((tab, index) => {
      tab.setAttribute('aria-selected', String(index === selected));
      tab.setAttribute('tabindex', index === selected ? '0' : '-1');
      const panel = panels[index];
      if (panel) panel.hidden = index !== selected;
    });
  }

  if (list && tabs.length && panels.every(Boolean)) {
    list.setAttribute('role', 'tablist');
    const compact = window.matchMedia('(max-width: 670px)');
    /** @param {number} index */
    function openTab(index) {
      const panel = panels[index];
      if (!panel) return;
      selectTab(index);
      rememberSelection('#' + panel.id);
      // Keep the tabs in view when the newly selected project starts below the fold.
      if (!compact.matches) return;
      const heading = panel.querySelector('h3');
      if (!heading || heading.getBoundingClientRect().bottom <= window.innerHeight) return;
      panel.scrollIntoView({
        block: 'start',
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
      });
    }
    const orientList = () => list.setAttribute('aria-orientation', compact.matches ? 'vertical' : 'horizontal');
    orientList();
    compact.addEventListener('change', orientList);
    tabs.forEach((tab, index) => {
      const panel = panels[index];
      if (!panel || !(tab instanceof HTMLElement)) return;
      tab.setAttribute('role', 'tab');
      tab.setAttribute('aria-controls', panel.id);
      panel.setAttribute('role', 'tabpanel');
      panel.setAttribute('aria-labelledby', tab.id);
      tab.addEventListener('click', (event) => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        openTab(index);
      });
      tab.addEventListener('keydown', (event) => {
        const last = tabs.length - 1;
        let next;
        switch (event.key) {
          case 'ArrowUp': case 'ArrowLeft': next = index === 0 ? last : index - 1; break;
          case 'ArrowDown': case 'ArrowRight': next = (index + 1) % tabs.length; break;
          case 'Home': next = 0; break;
          case 'End': next = last; break;
          case ' ': next = index; break;
          default: return;
        }
        event.preventDefault();
        openTab(next);
        const target = tabs[next];
        if (target instanceof HTMLElement) target.focus();
      });
    });
    selectTab(0);
  }
  syncPage();
  window.addEventListener('hashchange', syncPage);

  // Native disclosures can open without changing the URL fragment.
  for (const section of document.querySelectorAll('.case-heading details[id], .case-article details[id]')) {
    section.addEventListener('toggle', () => {
      const hash = '#' + section.id;
      if (section.hasAttribute('open')) {
        linkTranslations(hash);
      } else if (translations[0]?.getAttribute('href')?.endsWith(hash)) {
        const parent = section.parentElement?.closest('[id]');
        linkTranslations(parent ? '#' + parent.id : '');
      }
    });
  }

  const toc = Array.from(document.querySelectorAll('.case-toc a'));
  if (toc.length) {
    const sections = toc.map((link) => document.getElementById(link.getAttribute('href')?.slice(1) || ''));
    let current = -1;
    let queued = false;
    const indicateSection = () => {
      queued = false;
      let index = -1;
      // At the end, the last section can be too short to reach the reading line.
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1;
      const line = atEnd ? window.innerHeight : window.innerHeight * 0.24;
      sections.forEach((section, i) => {
        if (section && section.getBoundingClientRect().top <= line) index = i;
      });
      if (index === current) return;
      toc[current]?.removeAttribute('aria-current');
      toc[index]?.setAttribute('aria-current', 'location');
      current = index;
    };
    const schedule = () => {
      if (!queued) window.requestAnimationFrame(indicateSection);
      queued = true;
    };
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    schedule();
  }

  const rehearsal = document.getElementById('rehearsal');
  const rate = rehearsal?.querySelector('input');
  const controls = rehearsal?.querySelector('.reading-rate');
  const speedLabel = controls?.querySelector('span');
  const duration = rehearsal?.querySelector('output');
  if (rehearsal && rate instanceof HTMLInputElement && controls instanceof HTMLElement && speedLabel && duration) {
    const characters = Number(rehearsal.dataset.characters);
    const updateTime = () => {
      const speed = rate.valueAsNumber;
      if (!Number.isInteger(speed) || speed < 120 || speed > 600 || speed % 10 !== 0) return;
      const total = Math.ceil(characters * 60 / speed);
      const minutes = Math.floor(total / 60);
      const seconds = total % 60;
      const ko = document.documentElement.lang === 'ko';
      const prefix = minutes ? minutes + (ko ? '분 ' : ' min ') : '';
      speedLabel.textContent = String(speed);
      duration.textContent = prefix + seconds + (ko ? '초' : ' sec');
    };
    if (Number.isSafeInteger(characters) && characters > 0) {
      updateTime();
      controls.hidden = false;
      rate.addEventListener('input', updateTime);
    }
  }

  const budget = document.getElementById('packet-budget');
  const tiles = budget?.querySelector('input');
  const control = budget?.querySelector('.budget-controls');
  if (budget && control instanceof HTMLElement && tiles instanceof HTMLInputElement) {
    const meters = budget.querySelectorAll('meter');
    const sizes = budget.querySelectorAll('.budget-row strong');
    const total = budget.querySelector('output');
    const delta = budget.querySelector('.difference');
    if (!total || !delta || sizes.length !== 2 || meters.length !== 2) return;
    const render = () => {
      const count = tiles.valueAsNumber;
      if (!Number.isInteger(count) || count < 1 || count > 1392) return;
      // Five base-21 digits need 22 bits. Only round the entire stream to bytes.
      const tail = [0, 5, 9, 14, 18][count % 5];
      const fixed = 258 + Math.ceil(5 * count / 8);
      const grouped = 258 + Math.ceil((22 * Math.floor(count / 5) + tail) / 8);
      total.textContent = count.toLocaleString('en-US');
      [fixed, grouped].forEach((bytes, i) => {
        meters[i].value = bytes;
        sizes[i].textContent = `${bytes.toLocaleString('en-US')} B`;
      });
      delta.textContent = document.documentElement.lang === 'ko'
        ? `${fixed - grouped}바이트 절약 · 한도까지 ${1024 - grouped}바이트`
        : `${fixed - grouped} B saved · ${1024 - grouped} B left`;
    };
    render();
    control.hidden = false;
    tiles.addEventListener('input', render);
  }
})();
