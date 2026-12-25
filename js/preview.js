if (window.location.pathname.endsWith("/index.html")) {
  const cleanPath = window.location.pathname.slice(0, -"index.html".length);
  window.history.replaceState(window.history.state, "", cleanPath + window.location.search + window.location.hash);
}

(() => {
  const supported = ['en', 'ru', 'uk'];
  const buttons = [...document.querySelectorAll('[data-lang]')];
  let language = 'ru';
  try {
    language = localStorage.getItem('portfolio-language') || 'ru';
  } catch {
    // Локальный просмотр должен работать и без доступа к хранилищу браузера.
  }

  function setLanguage(next) {
    const selected = supported.includes(next) ? next : 'ru';
    document.documentElement.lang = selected;
    document.querySelectorAll('[data-en][data-ru][data-uk]').forEach((element) => {
      element.textContent = element.dataset[selected];
    });
    document.querySelectorAll('[data-en-label][data-ru-label][data-uk-label]').forEach((element) => {
      element.setAttribute('aria-label', element.dataset[`${selected}Label`]);
    });
    buttons.forEach((button) => {
      const active = button.dataset.lang === selected;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    document.dispatchEvent(new CustomEvent('portfolio:language', { detail: selected }));
    try {
      localStorage.setItem('portfolio-language', selected);
    } catch {
      // Переключение языка не зависит от сохранения настройки.
    }
  }

  setLanguage(language || 'ru');
  buttons.forEach((button) => button.addEventListener('click', () => setLanguage(button.dataset.lang)));
  document.getElementById('year').textContent = new Date().getFullYear();

  const progress = document.querySelector('.progress');
  const links = [...document.querySelectorAll('.nav a')];
  let frame = 0;
  function updateProgress() {
    const distance = document.documentElement.scrollHeight - innerHeight;
    progress.style.transform = `scaleX(${distance > 0 ? scrollY / distance : 0})`;
    frame = 0;
  }
  addEventListener('scroll', () => {
    if (!frame) frame = requestAnimationFrame(updateProgress);
  }, { passive: true });
  updateProgress();

  if ('IntersectionObserver' in window) {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduceMotion) document.documentElement.classList.add('has-reveal');
    const reveal = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: .08 });
    document.querySelectorAll('.reveal').forEach((element) => {
      if (reduceMotion) element.classList.add('visible');
      else reveal.observe(element);
    });

    const sections = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((link) => link.classList.toggle('active', link.hash === `#${entry.target.id}`));
      });
    }, { rootMargin: '-25% 0px -60% 0px' });
    links.forEach((link) => {
      const section = document.querySelector(link.hash);
      if (section) sections.observe(section);
    });
  } else {
    document.querySelectorAll('.reveal').forEach((element) => element.classList.add('visible'));
  }
})();
