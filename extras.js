'use strict';
/* Project filters and project viewer. */
(() => {
  const html = document.documentElement;
  const reduce = {get matches() { return html.classList.contains('motion-paused'); }};
  // Projects: filter the cards, and open each one in a larger view with next and previous.
  const cards = [...document.querySelectorAll('.project-card')], viewer = document.querySelector('#viewer'), view = id => document.querySelector('#viewer-' + id);
  const filters = document.querySelector('.filters');
  filters.hidden = false;
  let open = 0;
  const shown = () => cards.filter(card => !card.hidden);
  filters.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    const apply = () => {
      filters.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b === button)));
      cards.forEach(card => { card.hidden = button.dataset.show !== 'all' && card.dataset.group !== button.dataset.show; card.classList.add('is-visible'); });
      document.querySelector('.project-grid').classList.toggle('is-filtered', button.dataset.show !== 'all');
      document.querySelector('#filter-status').textContent = shown().length + ' projects shown';
    };
    if (document.startViewTransition && !reduce.matches) document.startViewTransition(apply); else apply();
  });
  function fill(card) {
    open = cards.indexOf(card);
    const img = card.querySelector('.project-pic img'), list = shown();
    view('img').src = img.src; view('img').alt = img.alt; view('cap').textContent = img.dataset.caption;
    view('cat').textContent = card.querySelector('.project-category').textContent;
    view('title').textContent = card.querySelector('h3').textContent;
    view('desc').textContent = card.querySelector('.project-description').textContent;
    view('more').replaceChildren(card.querySelector('.details-body').cloneNode(true), card.querySelector('.project-tags').cloneNode(true));
    view('count').textContent = 'Project ' + (list.indexOf(card) + 1) + ' of ' + list.length;
    const first = viewer.querySelector('.shots button'); if (first) first.setAttribute('aria-current', 'true');
    viewer.querySelector('.viewer-scroll').scrollTop = 0;
  }
  const show = card => { fill(card); if (!viewer.open) { viewer.showModal(); html.classList.add('viewer-open'); } };
  const step = n => {
    const list = shown(), next = list[(list.indexOf(cards[open]) + n + list.length) % list.length];
    const body = viewer.querySelector('.viewer-scroll');
    fill(next);
    if (!reduce.matches) body.animate([{opacity:0, transform:`translateX(${n * 28}px)`}, {opacity:1, transform:'none'}], {duration:420, easing:'cubic-bezier(.16,1,.3,1)'});
  };
  cards.forEach(card => {
    card.classList.add('is-clickable');
    card.querySelector('summary').setAttribute('aria-label', 'View project: ' + card.querySelector('h3').textContent);
    card.querySelector('summary').setAttribute('role', 'button');
    card.addEventListener('click', event => { if (window.getSelection().toString()) return; event.preventDefault(); show(card); });
  });
  document.querySelectorAll('[data-open]').forEach(link => link.addEventListener('click', event => {
    event.preventDefault(); event.stopImmediatePropagation();
    if (cards[link.dataset.open].hidden) filters.querySelector('[data-show=all]').click();
    show(cards[link.dataset.open]);
  }, true));
  viewer.addEventListener('close', () => html.classList.remove('viewer-open'));
  viewer.addEventListener('click', event => {
    const shot = event.target.closest('.shots button'), move = event.target.closest('[data-step]');
    if (event.target === viewer || event.target.closest('.viewer-close')) viewer.close();
    else if (move) step(Number(move.dataset.step));
    else if (shot) {
      view('img').src = shot.dataset.src; view('img').alt = shot.dataset.alt; view('cap').textContent = shot.dataset.alt;
      viewer.querySelectorAll('.shots button').forEach(b => b === shot ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current'));
      if (!reduce.matches) view('img').animate([{opacity:.2}, {opacity:1}], {duration:350});
    }
  });
  viewer.addEventListener('keydown', event => { if (event.key === 'ArrowRight') step(1); if (event.key === 'ArrowLeft') step(-1); });

})();
