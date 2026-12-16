'use strict';
(() => {
  const root = document.documentElement;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  const small = window.matchMedia('(max-width: 700px)');
  const mobile = window.matchMedia('(max-width: 980px)');
  const header = document.querySelector('.site-header');
  const scene = document.querySelector('.hero-scene');
  const photo = document.querySelector('.hero-photo');
  const headlines = [...document.querySelectorAll('.hero-title')];
  const indicators = [...document.querySelectorAll('.hero-index span')];
  const motionButton = document.querySelector('#motion-toggle');
  let paused = reduce.matches;
  try { paused = paused || localStorage.getItem('dorcus-motion') === 'paused'; } catch {}
  let pointerX = 0, pointerY = 0, framePending = false;
  const loader = document.querySelector('.intro-loader');

  // Keep page content accessible if scripts or observers are unavailable.
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    }, {threshold: 0.06, rootMargin:'0px 0px -16px 0px'});
    document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
    if (!paused) root.classList.add('motion-ready');
  }

  const navLinks = [...document.querySelectorAll('.desktop-nav a, .mobile-nav a')];
  const sections = [...document.querySelectorAll('#home, #about, #expertise, #projects, #experience, #education, #contact')];
  const syncMotion = () => {
    root.classList.toggle('motion-paused', paused);
    motionButton.textContent = paused ? 'Enable motion' : 'Pause motion';
    motionButton.setAttribute('aria-pressed', String(paused));
    if (paused) loader.hidden = true;
    queueFrame();
  };
  const update = () => {
    const rect = scene.getBoundingClientRect();
    const distance = small.matches ? Math.max(scene.offsetHeight * .65, 1) : Math.max(scene.offsetHeight - window.innerHeight, 1);
    const progress = Math.min(1, Math.max(0, -rect.top / distance));
    const stage = paused ? 0 : Math.min(3, Math.floor(progress * 4));
    scene.classList.toggle('shows-name', stage > 0);
    headlines.forEach((el, i) => el.classList.toggle('is-active', i === stage));
    indicators.forEach((el, i) => el.classList.toggle('is-active', i === stage));
    photo.style.transform = paused ? 'translateX(-50%)' : `translateX(calc(-50% + ${pointerX * 8}px)) translateY(${progress * 20 + pointerY * 6}px) scale(${1 + progress * .085})`;
    header.classList.toggle('is-scrolled', window.scrollY > 24);
    let current = sections[0].id;
    for (const section of sections) if (section.getBoundingClientRect().top <= Math.max(125, window.innerHeight * .28)) current = section.id;
    navLinks.forEach(link => {
      if (link.hash === '#' + current) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
    framePending = false;
  };
  function queueFrame() {
    if (!framePending) { framePending = true; requestAnimationFrame(update); }
  }
  window.addEventListener('scroll', queueFrame, {passive:true});
  window.addEventListener('resize', queueFrame, {passive:true});
  scene.addEventListener('pointermove', event => {
    if (paused || event.pointerType !== 'mouse') return;
    pointerX = event.clientX / window.innerWidth - .5;
    pointerY = event.clientY / window.innerHeight - .5;
    queueFrame();
  });
  scene.addEventListener('pointerleave', () => { pointerX = 0; pointerY = 0; queueFrame(); });
  motionButton.addEventListener('click', () => {
    paused = !paused;
    try { localStorage.setItem('dorcus-motion', paused ? 'paused' : 'enabled'); } catch {}
    syncMotion();
  });
  reduce.addEventListener('change', event => { paused = event.matches; syncMotion(); });
  syncMotion();

  let introSeen = false;
  try { introSeen = sessionStorage.getItem('dorcus-intro-seen') === '1'; } catch {}
  if (!paused && !introSeen && (!location.hash || location.hash === '#home')) {
    loader.hidden = false; root.classList.add('has-intro');
    try { sessionStorage.setItem('dorcus-intro-seen', '1'); } catch {}
    setTimeout(() => loader.classList.add('is-leaving'), 1050);
    setTimeout(() => { loader.hidden = true; }, 1600);
  }

  const menu = document.querySelector('.mobile-nav');
  const toggle = document.querySelector('.menu-toggle');
  const resumeMenu = document.querySelector('.resume-menu');
  const setMenu = (open, returnFocus = false) => {
    menu.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    document.body.classList.toggle('menu-open', open);
    if (open) resumeMenu.open = false;
    if (returnFocus) toggle.focus();
  };
  toggle.addEventListener('click', () => setMenu(menu.hidden));
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('click', event => {
    if (!resumeMenu.contains(event.target)) resumeMenu.open = false;
    if (!menu.hidden && !header.contains(event.target)) setMenu(false);
  });
  resumeMenu.addEventListener('toggle', () => { if (resumeMenu.open) setMenu(false); });
  resumeMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { resumeMenu.open = false; }));
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    if (!menu.hidden) setMenu(false, true);
    if (resumeMenu.open) { resumeMenu.open = false; resumeMenu.querySelector('summary').focus(); }
  });
  mobile.addEventListener('change', event => { if (!event.matches) setMenu(false); });

  // Close all overlays before navigating and maintain usable keyboard focus.
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', event => {
      const target = document.querySelector(link.getAttribute('href'));
      if (!target) return;
      event.preventDefault();
      setMenu(false);
      resumeMenu.open = false;
      target.scrollIntoView({behavior: paused ? 'instant' : 'smooth', block:'start'});
      try { history.pushState(null, '', link.getAttribute('href')); } catch {}
      if (link.classList.contains('skip-link')) target.focus({preventScroll:true});
    });
  });

  const email = 'deedeefaith777@gmail.com';
  document.querySelector('#copy-email').addEventListener('click', async () => {
    const status = document.querySelector('#copy-status');
    try {
      if (!navigator.clipboard) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(email);
      status.textContent = 'Email address copied.';
    } catch {
      status.textContent = `Email: ${email} — select the address above to copy it.`;
      const selection = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(document.querySelector('.contact-email'));
      selection.removeAllRanges(); selection.addRange(range);
    }
  });

  const form = document.querySelector('#contact-form');
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const name = form.elements.name.value.trim();
    const reply = form.elements.email.value.trim();
    const message = form.elements.body.value.trim();
    const status = document.querySelector('#form-status');
    if (name.length < 2 || message.length < 10) {
      status.textContent = 'Please add your name and a message of at least 10 characters.';
      return;
    }
    const subject = 'Portfolio enquiry from ' + name;
    const body = 'Hi Dorcus Damaris,\n\n' + message + '\n\nFrom: ' + name + '\nReply to: ' + reply;
    const href = 'mailto:' + email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    status.replaceChildren(document.createTextNode('Your draft is ready. If your email app did not open, '));
    const fallback = document.createElement('a');
    fallback.href = href; fallback.textContent = 'open the email draft';
    status.append(fallback, document.createTextNode('. Nothing is sent automatically.'));
    window.location.href = href;
  });
  document.querySelector('#year').textContent = new Date().getFullYear();
  document.addEventListener('visibilitychange', () => root.classList.toggle('tab-hidden', document.hidden));
})();
