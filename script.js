{
  const header = document.querySelector('.top');
  const menu = document.querySelector('.menu');
  const links = document.getElementById('nav-links');
  const navLinks = [...links.querySelectorAll('a')];
  const AZ = window.I18N_AZ || { TEXT: {}, HTML: {}, UI: {} };
  const UI_EN = { menuOpen: 'Open menu', menuClose: 'Close menu', language: 'Language', copied: 'Email address copied.' };
  let lang = 'en';
  const t = (key) => (lang === 'az' && AZ.UI[key]) || UI_EN[key];

  // Header background once the page scrolls
  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 12);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // Mobile menu
  const setMenu = (open) => {
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', t(open ? 'menuClose' : 'menuOpen'));
    links.classList.toggle('open', open);
  };
  menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
  navLinks.forEach((a) => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });
  document.addEventListener('click', (e) => {
    if (links.classList.contains('open') && !header.contains(e.target)) setMenu(false);
  });

  // Reveal on scroll, with a small stagger inside each section
  document.querySelectorAll('.sec').forEach((sec) => {
    sec.querySelectorAll('.reveal').forEach((el, i) => el.style.setProperty('--i', Math.min(i, 6)));
  });
  const revealer = 'IntersectionObserver' in window
    ? new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            revealer.unobserve(entry.target);
          }
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 })
    : null;
  document.querySelectorAll('.reveal').forEach((el) => (revealer ? revealer.observe(el) : el.classList.add('in')));

  // Highlight the nav link of the section in view
  const sections = navLinks.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  if ('IntersectionObserver' in window) {
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((a) => {
          const on = a.getAttribute('href') === '#' + entry.target.id;
          a.classList.toggle('active', on);
          if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach((s) => spy.observe(s));
  }

  // Copy email address
  const copyBtn = document.getElementById('copy-email');
  const status = document.getElementById('copy-status');
  copyBtn.addEventListener('click', async () => {
    const email = copyBtn.dataset.email;
    try {
      await navigator.clipboard.writeText(email);
      status.textContent = t('copied');
    } catch {
      status.textContent = email;
    }
    clearTimeout(copyBtn._t);
    copyBtn._t = setTimeout(() => (status.textContent = ''), 3500);
  });

  document.getElementById('year').textContent = new Date().getFullYear();

  // Language switch (English text lives in the HTML; Azerbaijani in i18n.js)
  const htmlNodes = [...document.querySelectorAll('[data-i18n]')].map((el) => [el, el.innerHTML]);
  const textNodes = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode: (n) => {
      const p = n.parentElement;
      if (!p || p.closest('script, style, [data-i18n]') || !n.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT;
    }
  });
  for (let n = walker.nextNode(); n; n = walker.nextNode()) {
    if (AZ.TEXT[n.nodeValue.trim()]) textNodes.push([n, n.nodeValue]);
  }
  const langButtons = [...document.querySelectorAll('.lang button')];
  const langGroup = document.querySelector('.lang');

  const setLang = (next, remember) => {
    lang = next === 'az' ? 'az' : 'en';
    const az = lang === 'az';
    textNodes.forEach(([n, en]) => { n.nodeValue = az ? AZ.TEXT[en.trim()] : en; });
    htmlNodes.forEach(([el, en]) => { el.innerHTML = az && AZ.HTML[el.dataset.i18n] ? AZ.HTML[el.dataset.i18n] : en; });
    document.documentElement.lang = lang;
    langButtons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    langGroup.setAttribute('aria-label', t('language'));
    menu.setAttribute('aria-label', t(menu.getAttribute('aria-expanded') === 'true' ? 'menuClose' : 'menuOpen'));
    status.textContent = '';
    if (remember) {
      try { localStorage.setItem('lang', lang); } catch (e) {}
      try {
        const url = new URL(location.href);
        if (az) url.searchParams.set('lang', 'az'); else url.searchParams.delete('lang');
        history.replaceState(null, '', url);
      } catch (e) {}
    }
  };
  langButtons.forEach((b) => b.addEventListener('click', () => setLang(b.dataset.lang, true)));

  let start = 'en';
  try {
    const q = new URLSearchParams(location.search).get('lang');
    start = q === 'az' || q === 'en' ? q : (localStorage.getItem('lang') || ((navigator.language || '').slice(0, 2) === 'az' ? 'az' : 'en'));
  } catch (e) {}
  setLang(start, false);
  document.documentElement.classList.remove('az-pending');
}
