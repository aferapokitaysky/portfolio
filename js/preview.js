(() => {
  const supported = ['en', 'ru', 'uk'];
  const langButtons = [...document.querySelectorAll('[data-lang]')];
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let language = 'ru';

  try {
    language = localStorage.getItem('portfolio-language') || 'ru';
  } catch {
    // Allow local viewing without storage access.
  }

  // Split text into animated per-glyph spans inside words so wrapping stays natural
  function splitGlyphs(element) {
    if (reducedMotion || !element) return;
    const text = element.textContent || '';
    const words = text.trim().split(/\s+/);
    const frag = document.createDocumentFragment();
    let index = 0;

    words.forEach((word, wi) => {
      const wordSpan = document.createElement('span');
      wordSpan.className = 'glyph-word';
      for (const ch of word) {
        const charSpan = document.createElement('span');
        charSpan.className = 'glyph-char';
        charSpan.style.setProperty('--gi', String(Math.min(index, 28)));
        charSpan.textContent = ch;
        wordSpan.appendChild(charSpan);
        index++;
      }
      frag.appendChild(wordSpan);
      if (wi < words.length - 1) {
        frag.appendChild(document.createTextNode(' '));
      }
    });

    element.textContent = '';
    element.appendChild(frag);
    element.classList.add('glyph-split');
    requestAnimationFrame(() => {
      if (element.dataset.glyphVisible === 'true') {
        element.classList.add('glyph-in');
      }
    });
  }

  function setLanguage(next) {
    const selected = supported.includes(next) ? next : 'ru';
    document.documentElement.lang = selected;

    document.querySelectorAll('[data-en][data-ru][data-uk]').forEach((element) => {
      element.textContent = element.dataset[selected];
      if (element.hasAttribute('data-glyph-reveal')) {
        element.classList.remove('glyph-in');
        splitGlyphs(element);
      }
    });

    langButtons.forEach((button) => {
      const active = button.dataset.lang === selected;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
    });

    try {
      localStorage.setItem('portfolio-language', selected);
    } catch {
      // Non-critical.
    }

    window.dispatchEvent(new CustomEvent('portfolio:langchange', { detail: { lang: selected } }));
  }

  setLanguage(language || 'ru');
  langButtons.forEach((button) => {
    button.addEventListener('click', () => setLanguage(button.dataset.lang));
  });

  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Trigger per-glyph reveals when elements enter viewport
  const glyphTargets = [...document.querySelectorAll('[data-glyph-reveal]')];
  if (!reducedMotion && 'IntersectionObserver' in window) {
    const glyphObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.dataset.glyphVisible = 'true';
          entry.target.classList.add('glyph-in');
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.15 },
    );
    glyphTargets.forEach((el) => glyphObserver.observe(el));
  } else {
    glyphTargets.forEach((el) => {
      el.dataset.glyphVisible = 'true';
      el.classList.add('glyph-in');
    });
  }

  // Certificates typographic catalog hover preview
  const catalogRows = [...document.querySelectorAll('.catalog-row')];
  const stage = document.getElementById('catalog-stage');
  const stageImg = document.getElementById('catalog-stage-img');
  const stageIssuer = document.getElementById('catalog-stage-issuer');
  const stageTitle = document.getElementById('catalog-stage-title');

  function activateCatalogRow(row) {
    if (!row || !stage || !stageImg) return;
    catalogRows.forEach((r) => r.classList.toggle('is-active', r === row));
    const src = row.dataset.previewSrc;
    if (stageImg.getAttribute('src') !== src) {
      stageImg.style.opacity = '0';
      stageImg.src = src;
      stageImg.alt = row.dataset.previewAlt || '';
      stageImg.onload = () => {
        stageImg.style.opacity = '1';
      };
      if (stageImg.complete) stageImg.style.opacity = '1';
    }
    if (stageIssuer) stageIssuer.textContent = row.dataset.previewIssuer || '';
    if (stageTitle) stageTitle.textContent = row.dataset.previewTitle || '';
    stage.classList.add('is-shown');
  }

  if (catalogRows.length) {
    activateCatalogRow(catalogRows[0]);
    catalogRows.forEach((row) => {
      row.addEventListener('pointerenter', () => activateCatalogRow(row));
      row.addEventListener('focusin', () => activateCatalogRow(row));
      row.addEventListener('toggle', () => {
        if (row.open) {
          activateCatalogRow(row);
          catalogRows.forEach((other) => {
            if (other !== row && other.open) other.open = false;
          });
        }
      });
    });
  }

  // Progress bar & header scroll state
  const progress = document.querySelector('.progress');
  const header = document.querySelector('.header');
  const navLinks = [...document.querySelectorAll('.nav a')];
  let frame = 0;

  function updateScroll() {
    const distance = document.documentElement.scrollHeight - innerHeight;
    if (progress) {
      progress.style.transform = `scaleX(${distance > 0 ? scrollY / distance : 0})`;
    }
    if (header) {
      header.classList.toggle('is-scrolled', scrollY > 40);
    }
    frame = 0;
  }

  addEventListener(
    'scroll',
    () => {
      if (!frame) frame = requestAnimationFrame(updateScroll);
    },
    { passive: true },
  );
  updateScroll();

  if ('IntersectionObserver' in window) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          navLinks.forEach((link) => {
            link.classList.toggle('active', link.hash === `#${entry.target.id}`);
          });
        });
      },
      { rootMargin: '-25% 0px -60% 0px' },
    );
    navLinks.forEach((link) => {
      const section = document.querySelector(link.hash);
      if (section) sectionObserver.observe(section);
    });
  }
})();
