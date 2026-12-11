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
    const certificateLabel = {
      en: ['Certificates', 'Choose a certificate'],
      ru: ['Сертификаты', 'Выбрать сертификат'],
      uk: ['Сертифікати', 'Обрати сертифікат'],
    }[selected];
    document.documentElement.lang = selected;
    document.querySelectorAll('[data-en][data-ru][data-uk]').forEach((element) => {
      element.textContent = element.dataset[selected];
    });
    buttons.forEach((button) => {
      const active = button.dataset.lang === selected;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    document.querySelector('.credential-stage').setAttribute('aria-label', certificateLabel[0]);
    document.querySelector('.certificate-switcher').setAttribute('aria-label', certificateLabel[1]);
    try {
      localStorage.setItem('portfolio-language', selected);
    } catch {
      // Переключение языка не зависит от сохранения настройки.
    }
  }

  setLanguage(language || 'ru');
  buttons.forEach((button) => button.addEventListener('click', () => setLanguage(button.dataset.lang)));
  document.getElementById('year').textContent = new Date().getFullYear();

  const certificates = {
    'junior-cybersecurity': {
      issuer: 'Cisco Networking Academy',
      title: 'Junior Cybersecurity Analyst Career Path',
      image: 'https://images.credly.com/size/680x680/images/441578ec-c0f3-46cc-95fc-86b27e90cf4f/image.png',
      alt: 'Cisco Junior Cybersecurity Analyst Career Path badge',
      url: 'https://www.credly.com/earner/earned/badge/931dc900-4c0d-485c-9cfc-d1d644aea320',
    },
    cybersecurity: {
      issuer: 'Cisco Networking Academy',
      title: 'Introduction to Cybersecurity',
      image: 'https://images.credly.com/images/af8c6b4e-fc31-47c4-8dcb-eb7a2065dc5b/I2CS__1_.png',
      alt: 'Cisco Introduction to Cybersecurity badge',
      url: 'https://www.credly.com/badges/7800afc7-e6d6-420b-bafd-bdf39d00474f/public_url',
    },
    'ethical-hacker': {
      issuer: 'Cisco Networking Academy',
      title: 'Ethical Hacker',
      image: 'https://images.credly.com/images/242902b5-f527-42ad-865e-977c9e1b5b58/image.png',
      alt: 'Cisco Ethical Hacker badge',
      url: 'https://www.credly.com/users/danilo-korovaynyy',
    },
    forensics: {
      issuer: 'CENTRI',
      title: 'Introduction to Digital Forensics',
      image: 'assets/certifications/centri-digital-forensics.webp',
      alt: 'CENTRI Introduction to Digital Forensics certificate',
      url: 'https://elearning.centri.org/home/certificate/457622617',
    },
    'ai-fluency': {
      issuer: 'Claude Academy',
      title: 'AI Fluency: Framework and foundations',
      image: 'assets/certifications/claude-ai-fluency.webp',
      alt: 'Claude Academy AI Fluency certificate',
      url: 'https://academy.claude.com/verify/c036eb4de100413d9289e04bcec1dd8b',
    },
  };
  const certificateStage = document.querySelector('.credential-stage');
  const certificateImage = document.getElementById('featured-certificate-image');
  const certificateImageLink = document.getElementById('featured-certificate-image-link');
  const certificateIssuer = document.getElementById('featured-certificate-issuer');
  const certificateTitle = document.getElementById('featured-certificate-title');
  const certificateLink = document.getElementById('featured-certificate-link');
  const certificateButtons = [...document.querySelectorAll('[data-certificate]')];
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const canHover = window.matchMedia('(hover: hover)').matches;
  let certificateVisible = false;
  let certificateTimer;
  const scheduleCertificate = () => {
    clearTimeout(certificateTimer);
    if (reducedMotion || !certificateVisible || document.hidden || (canHover && certificateStage.matches(':hover')) || certificateStage.querySelector(':focus-visible')) return;
    certificateTimer = setTimeout(() => {
      const current = certificateButtons.findIndex((button) => button.getAttribute('aria-pressed') === 'true');
      selectCertificate(certificateButtons[(current + 1) % certificateButtons.length].dataset.certificate);
    }, 5000);
  };
  const selectCertificate = (key) => {
    const certificate = certificates[key];
    if (!certificate) return;
    certificateStage.dataset.activeCertificate = key;
    certificateImage.src = certificate.image;
    certificateImage.alt = certificate.alt;
    if (!reducedMotion && certificateImage.animate) {
      certificateImage.animate(
        [
          { opacity: 0.4, transform: 'translateY(8px) scale(.985)' },
          { opacity: 1, transform: 'translateY(0) scale(1)' },
        ],
        { duration: 260, easing: 'cubic-bezier(.2,.72,.25,1)' },
      );
    }
    certificateIssuer.textContent = certificate.issuer;
    certificateTitle.textContent = certificate.title;
    certificateLink.href = certificate.url;
    certificateImageLink.href = certificate.url;
    certificateButtons.forEach((option) => {
      option.setAttribute('aria-pressed', String(option.dataset.certificate === key));
    });
    scheduleCertificate();
  };
  certificateButtons.forEach((button) => {
    button.addEventListener('click', () => selectCertificate(button.dataset.certificate));
  });
  certificateStage.addEventListener('pointerenter', scheduleCertificate);
  certificateStage.addEventListener('pointerleave', scheduleCertificate);
  certificateStage.addEventListener('focusin', scheduleCertificate);
  certificateStage.addEventListener('focusout', () => setTimeout(scheduleCertificate, 0));
  document.addEventListener('visibilitychange', scheduleCertificate);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      certificateVisible = entry.isIntersecting;
      scheduleCertificate();
    }, { threshold: .2 }).observe(certificateStage);
  } else {
    certificateVisible = true;
    scheduleCertificate();
  }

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
    const reveal = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: .08 });
    document.querySelectorAll('.reveal').forEach((element) => reveal.observe(element));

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
