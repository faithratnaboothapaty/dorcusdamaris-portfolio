'use strict';
/* Sample project schedule: delay a task, see the finish move, then test it 1,000 times. Durations are made-up examples, in weeks. */
(() => {
  const box = document.querySelector('#sim');
  if (!box) return;
  const DEADLINE = 36, MAX = 12, RUNS = 1000;
  const tasks = [
    {id:'permits', name:'Permits', weeks:4, after:[]},
    {id:'foundation', name:'Foundation', weeks:5, after:['permits']},
    {id:'materials', name:'Order materials', weeks:6, after:['permits']},
    {id:'structure', name:'Structure', weeks:10, after:['foundation']},
    {id:'services', name:'Walls and services', weeks:8, after:['structure','materials']},
    {id:'landscape', name:'Landscaping', weeks:4, after:['structure']},
    {id:'finishes', name:'Interior finishes', weeks:6, after:['services']},
    {id:'inspection', name:'Final inspection', weeks:1, after:['finishes','landscape']}
  ];
  const at = Object.fromEntries(tasks.map((t, i) => [t.id, i]));
  const links = tasks.map(t => t.after.map(id => at[id]));
  const delay = tasks.map(() => 0);
  const $ = s => box.querySelector(s);
  const chart = $('.sim-chart'), slider = $('#sim-delay'), reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  let chosen = 1, hasRun = false, drag = null, scale = 48;
  const plural = n => n + (n === 1 ? ' week' : ' weeks');

  // Forward pass gives start and end; backward pass gives each task's spare time.
  function schedule(len) {
    const start = [], end = [];
    for (let i = 0; i < tasks.length; i++) { start[i] = 0; for (const p of links[i]) start[i] = Math.max(start[i], end[p]); end[i] = start[i] + len[i]; }
    return {start, end, finish: Math.max(...end)};
  }
  function plan() {
    const len = tasks.map((t, i) => t.weeks + delay[i]), s = schedule(len), late = tasks.map(() => s.finish);
    for (let i = tasks.length - 1; i >= 0; i--) for (const p of links[i]) late[p] = Math.min(late[p], late[i] - len[i]);
    return {...s, len, spare: late.map((l, i) => l - s.end[i])};
  }

  const rows = tasks.map((t, i) => {
    const row = document.createElement('div'); row.className = 'sim-row';
    const bar = document.createElement('button'); bar.type = 'button'; bar.className = 'sim-bar'; bar.innerHTML = '<i></i>';
    const name = document.createElement('span'); name.className = 'sim-name'; name.textContent = t.name;
    const track = document.createElement('div'); track.className = 'sim-track'; track.append(bar); row.append(name, track); chart.append(row);
    name.addEventListener('click', () => choose(i));
    bar.addEventListener('click', () => choose(i));
    bar.addEventListener('keydown', e => {
      const step = {ArrowRight:1, ArrowLeft:-1}[e.key];
      if (step) { e.preventDefault(); choose(i); setDelay(delay[i] + step); }
    });
    bar.addEventListener('pointerdown', e => {
      if (e.button) return;
      choose(i); drag = {x:e.clientX, from:delay[i], px:track.clientWidth / scale};
      bar.setPointerCapture(e.pointerId); box.classList.add('is-dragging');
    });
    bar.addEventListener('pointermove', e => { if (drag) setDelay(drag.from + Math.round((e.clientX - drag.x) / drag.px)); });
    for (const type of ['pointerup','pointercancel','lostpointercapture']) bar.addEventListener(type, () => { if (drag) { drag = null; box.classList.remove('is-dragging'); draw(); } });
    return {row, bar, extra: bar.firstChild};
  });

  function choose(i) { if (i !== chosen) { chosen = i; draw(); } }
  function setDelay(n) { n = Math.max(0, Math.min(MAX, n)); if (n !== delay[chosen]) { delay[chosen] = n; draw(); if (hasRun) simulate(false); } }

  function draw() {
    const p = plan();
    if (!drag) scale = Math.max(48, Math.ceil((p.finish + 3) / 12) * 12);
    chart.style.setProperty('--deadline', DEADLINE / scale);
    chart.style.setProperty('--finish', Math.min(1, p.finish / scale));
    chart.classList.toggle('is-late', p.finish > DEADLINE);
    rows.forEach(({row, bar, extra}, i) => {
      bar.style.left = p.start[i] / scale * 100 + '%'; bar.style.width = p.len[i] / scale * 100 + '%';
      extra.style.width = delay[i] / p.len[i] * 100 + '%';
      row.classList.toggle('is-critical', p.spare[i] === 0); row.classList.toggle('is-chosen', i === chosen);
      bar.setAttribute('aria-pressed', String(i === chosen));
      bar.setAttribute('aria-label', `${tasks[i].name}, weeks ${p.start[i]} to ${p.end[i]}${delay[i] ? ', delayed ' + plural(delay[i]) : ''}, ${p.spare[i] ? plural(p.spare[i]) + ' to spare' : 'no time to spare'}`);
    });
    const gap = DEADLINE - p.finish, d = delay[chosen], s = p.spare[chosen], n = tasks[chosen].name;
    $('#sim-finish').textContent = 'Week ' + p.finish;
    $('#sim-gap').textContent = gap > 0 ? plural(gap) + ' before the deadline' : gap === 0 ? 'Right on the deadline' : plural(-gap) + ' after the deadline';
    $('#sim-label').textContent = 'Delay “' + n + '”'; $('#sim-value').textContent = d ? plural(d) : 'No delay';
    slider.value = d; slider.setAttribute('aria-valuetext', d ? plural(d) : 'No delay'); slider.style.setProperty('--fill', d / MAX * 100 + '%');
    $('#sim-why').textContent = s ? `${n} has ${plural(s)} to spare. It can slip that far before the finish date moves.` : `${n} has no time to spare. Every extra week here moves the finish date by a week.`;
    $('#sim-reset').disabled = !delay.some(Boolean);
  }

  // The same seeded random numbers every time, so the chart shifts smoothly as a delay changes.
  const luck = (() => { let a = 20261; const r = () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
    const lo = .85, mode = 1, hi = 1.25, cut = (mode - lo) / (hi - lo);
    return Array.from({length:RUNS}, () => tasks.map(() => { const u = r(); return u < cut ? lo + Math.sqrt(u * (hi - lo) * (mode - lo)) : hi - Math.sqrt((1 - u) * (hi - lo) * (hi - mode)); })); })();
  const hist = $('.sim-hist'), FIRST = 30, BINS = 24;
  const bins = Array.from({length:BINS}, () => { const b = document.createElement('i'); hist.append(b); return b; });
  let timer = 0;
  function show(finishes, count, peak) {
    const tally = new Array(BINS).fill(0); let onTime = 0;
    for (let i = 0; i < count; i++) { if (finishes[i] <= DEADLINE) onTime++; tally[Math.max(0, Math.min(BINS - 1, Math.ceil(finishes[i]) - FIRST - 1))]++; }
    bins.forEach((b, i) => { b.style.setProperty('--h', tally[i] / peak); b.className = FIRST + i + 1 > DEADLINE ? 'late' : ''; });
    $('#sim-odds').textContent = Math.round(onTime / count * 100) + '%';
  }
  function simulate(animate) {
    cancelAnimationFrame(timer);
    const finishes = luck.map(f => schedule(tasks.map((t, i) => t.weeks * f[i] + delay[i])).finish);
    const tally = {}; finishes.forEach(f => { const k = Math.max(1, Math.min(BINS, Math.ceil(f) - FIRST)); tally[k] = (tally[k] || 0) + 1; });
    const peak = Math.max(...Object.values(tally)), note = () => { $('#sim-note').textContent = 'of 1,000 simulated projects finish by week ' + DEADLINE + '.'; };
    hasRun = true; box.classList.add('has-run');
    if (!animate || reduce.matches) { show(finishes, RUNS, peak); note(); return; }
    const t0 = performance.now();
    (function step(now) {
      const k = Math.min(1, Math.max(.01, (now - t0) / 1600)), count = Math.max(1, Math.round(RUNS * k * k * (3 - 2 * k)));
      show(finishes, count, peak); $('#sim-note').textContent = count.toLocaleString('en-US') + ' projects run so far';
      if (k < 1) timer = requestAnimationFrame(step); else note();
    })(t0);
  }
  slider.addEventListener('input', () => setDelay(+slider.value));
  $('#sim-reset').addEventListener('click', () => { delay.fill(0); draw(); if (hasRun) simulate(false); });
  $('#sim-run').addEventListener('click', () => simulate(true));
  box.hidden = false; draw();
})();
