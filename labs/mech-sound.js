/* Comnt Mechanics Kit · interference of sound (lesson 2-7) and the real tone used by the sound labs. Needs mech-osc.js.
 *   <div data-mk="walk"></div>      walk past two speakers, mark the quiet spots, double the frequency (book p.122)
 *   <div data-mk="quincke"></div>   pull the slide of a Quincke tube to the first quiet position (book p.124–127)
 *   <div data-mk="pq"></div>        speakers 3.0 m apart: P on the bisector, Q in front of B (book p.125–126)
 *   <div data-mk="anc"></div>       noise-cancelling earbud: match the size and turn the anti-noise upside down (book p.126)
 * K.tone(L) adds a real, quiet tone behind a button; it stops by itself when the step changes or the page is hidden. */
(function () {
  'use strict';
  const M = window.ComntMech, K = window.MechKit, { el, arrow, label, tr, COL, slider, tasker, lab } = K, { loop, dash, pill, quiet } = K.osc;
  const f = (v, u, d = 2) => M.fmt(v, u, d), CREAM = '#FFFBF3', near = (a, b, t = 1e-6) => Math.abs(a - b) < t, isEn = () => document.documentElement.dataset.exam === 'en', PI = Math.PI;
  const poly = (g, p, c, w = 3, d) => el('polyline', { points: p.map(v => v.map(x => x.toFixed(1)).join(',')).join(' '), fill: 'none', stroke: c, 'stroke-width': w, 'stroke-linejoin': 'round', 'stroke-dasharray': d || null }, g);
  const speaker = (g, x, y, c, r = 0) => { const q = el('g', { transform: `translate(${x} ${y}) rotate(${r})` }, g); el('rect', { x: -12, y: -13, width: 24, height: 15, rx: 3, fill: c, stroke: COL.navy, 'stroke-width': 2 }, q); el('path', { d: 'M-10 2h20l7 12h-34z', fill: c, stroke: COL.navy, 'stroke-width': 2, 'stroke-linejoin': 'round' }, q); };
  /** five bars that fill with the loudness 0…1 */
  const meter = (g, x, y, v) => { for (let i = 0; i < 6; i++) el('rect', { x: x + i * 13, y: y - 8 - i * 5, width: 9, height: 8 + i * 5, rx: 2, fill: v * 6 > i + .35 ? COL.mint : COL.dim }, g); };

  // ---------- one shared tone ----------
  let ctx = null, now = null;
  const stopAll = () => { if (now) { now.off(); now = null; } };
  document.addEventListener('comnt:step', stopAll); document.addEventListener('visibilitychange', () => { if (document.hidden) stopAll(); });
  K.tone = function (btn) {
    let o = null, g = null; const t = { on: false, set(freq, vol) { t.f = freq; t.v = Math.max(0, Math.min(1, vol)); if (!t.on || !o) return; o.frequency.setTargetAtTime(freq, ctx.currentTime, .015); g.gain.setTargetAtTime(.055 * t.v, ctx.currentTime, .03); },
      off() { if (o) { try { g.gain.setTargetAtTime(0, ctx.currentTime, .02); o.stop(ctx.currentTime + .15); } catch (e) { /* already stopped */ } } o = null; t.on = false; btn.classList.remove('is-on'); btn.setAttribute('aria-pressed', 'false'); },
      start() { const A = window.AudioContext || window.webkitAudioContext; if (!A) return; stopAll(); ctx = ctx || new A(); if (ctx.resume) ctx.resume(); o = ctx.createOscillator(); g = ctx.createGain(); g.gain.value = 0; o.connect(g); g.connect(ctx.destination); o.start(); t.on = true; now = t; btn.classList.add('is-on'); btn.setAttribute('aria-pressed', 'true'); t.set(t.f || 440, t.v == null ? 1 : t.v); } };
    btn.setAttribute('aria-pressed', 'false'); btn.addEventListener('click', () => { if (t.on) { t.off(); now = null; } else t.start(); }); return t;
  };
  const soundPill = `<button class="mk-pill" type="button" data-sound>${tr('سمّعني النغمة', 'Play the tone')}</button>`;
  K.soundPill = soundPill;

  // ============ walk in front of two speakers ============
  K.MOUNT.walk = function (n) {
    const S = 128, CX = 250, Y0 = 34, D = 2, YL = Y0 + 146, d = .5, svg = el('svg', { viewBox: '0 0 560 292', role: 'img', 'aria-label': 'Two speakers half a metre apart and a listener walking on a line two metres away; bars under the line record the loudness' }, n);
    const g = el('g', {}, svg), st = { x: 1.2, fr: 1700, rec: {}, marks: {}, got: new Set() }, q = (x = st.x) => { const a = Math.hypot(x + d / 2, D), b = Math.hypot(x - d / 2, D); return { a, b, ...M.paths(a, b, 340 / st.fr) }; };
    const L = lab(n, slider('x', 'امشي على الخط', 'walk along the line', -1.6, 1.6, .01, 1.2) + slider('fr', 'التردد f', 'frequency f', 1700, 3400, 1700, 1700), { x: v => (v < 0 ? '−' : '') + Math.abs(v).toFixed(2) + ' m', fr: v => v + ' Hz' }, st, () => read(), `<div class="mk-bar">${pill('mark', 'حط علامة هدوء', 'Mark a quiet spot', 1)}${soundPill}</div>`), snd = K.tone(L.ui.querySelector('[data-sound]')); quiet(L);
    const gap = fr => { const m = (st.marks[fr] || []).slice().sort((a, b) => a - b); let z = null; for (let i = 1; i < m.length; i++) { const w = m[i] - m[i - 1]; if (z == null || w < z) z = w; } return z; };
    const tick = tasker(L.box, [
      { text: tr('امشي وحط علامة على مكانين هاديين ورا بعض', 'Walk and mark two neighbouring quiet spots'), test: () => gap(1700) != null && gap(1700) < .95 },
      { text: tr('ضاعف التردد وعلّم مكانين تاني: المسافة بقت كام؟', 'Double the frequency and mark two again: how far apart now?'), test: () => gap(3400) != null && gap(3400) < .5 }]);
    L.ui.querySelector('[data-b="mark"]').onclick = () => { const c = q(); if (c.amp / 2 < .16) { const m = st.marks[st.fr] = st.marks[st.fr] || []; if (!m.some(v => Math.abs(v - st.x) < .1)) m.push(st.x); st.msg = ''; } else st.msg = 1; read(); };
    let last = null;
    function read() {
      if (last && last.fr === st.fr) for (let k = Math.round(Math.min(last.x, st.x) * 50); k <= Math.round(Math.max(last.x, st.x) * 50); k++) (st.rec[st.fr] = st.rec[st.fr] || {})[k] = q(k / 50).amp / 2; last = { x: st.x, fr: st.fr };
      const c = q(), v = c.amp / 2, w = gap(st.fr); snd.set(st.fr, v);
      L.read.innerHTML = `Δd = <b>${f(c.dd * 100, 'cm', 1)}</b> = <b>${c.half.toFixed(1)}</b> × λ/2<br>${st.msg && v >= .16 ? tr('هنا الصوت لسه مسموع: قرّب للمكان الأهدى', 'You can still hear it here: move to the quietest point') : w != null ? `<b>${f(w, 'm')}</b> ${tr('(بين علامتين ورا بعض)', '(between neighbouring marks)')}` : v < .16 ? tr('شبه صامت: علّم المكان', 'Nearly silent: mark it') : v > .9 ? tr('عالي', 'Loud') : tr('بين العالي والهادي', 'Between loud and quiet')}`; if (st.msg && v < .16) st.msg = ''; tick(); draw();
    }
    function draw() {
      g.innerHTML = ''; const P = x => CX + x * S, c = q(), v = c.amp / 2; [[-d / 2, COL.sky], [d / 2, COL.mint]].forEach(([x, k]) => { el('line', { x1: P(x), y1: Y0 + 14, x2: P(st.x), y2: YL, stroke: k, 'stroke-width': 3 }, g); speaker(g, P(x), Y0, k); });
      el('line', { x1: P(-1.7), x2: P(1.7), y1: YL, y2: YL, stroke: COL.ink, 'stroke-width': 2.5, 'stroke-dasharray': '7 6' }, g); const R = st.rec[st.fr] || {}; Object.keys(R).forEach(k => el('rect', { x: P(k / 50) - 1.4, y: 270 - 62 * R[k], width: 2.8, height: Math.max(1.5, 62 * R[k]), fill: COL.sky, opacity: .7 }, g));
      (st.marks[st.fr] || []).forEach(x => el('path', { d: `M${P(x)} ${YL + 24}l7 -12h-14z`, fill: COL.cur, stroke: COL.navy, 'stroke-width': 1.5 }, g));
      el('circle', { cx: P(st.x), cy: YL, r: 11, fill: '#F2C9A1', stroke: COL.navy, 'stroke-width': 2.5 }, g); el('line', { x1: P(st.x), x2: P(st.x), y1: YL + 14, y2: 270, stroke: COL.yel, 'stroke-width': 1.5, 'stroke-dasharray': '3 4' }, g); meter(g, 474, 124, v); label(g, 508, 142, isEn() ? 'loudness' : 'شدة الصوت', COL.ink, 14); label(g, CX, 283, isEn() ? 'what you heard so far' : 'اللي سمعته لحد دلوقتي', COL.sky, 13); label(g, 118, 24, '0.50 m', COL.yel, 14); el('path', { d: `M${P(-d / 2)} 12v-4H${P(d / 2)}v4`, fill: 'none', stroke: COL.yel, 'stroke-width': 2 }, g); el('line', { x1: 148, x2: P(-d / 2) - 4, y1: 22, y2: 11, stroke: COL.yel, 'stroke-width': 1.2 }, g);
    }
    L.show(); read();
  };

  // ============ Quincke tube ============
  K.MOUNT.quincke = function (n) {
    const F = { a: 1000, b: 1700, c: 500 }, svg = el('svg', { viewBox: '0 0 560 292', role: 'img', 'aria-label': 'A Quincke tube: sound enters at P, splits into the fixed tube A and the sliding tube B, and joins again at Q' }, n), g = el('g', {}, svg);
    const st = { x: 0, k: 'a', ok: new Set() }, q = () => M.quincke(st.x / 100, F[st.k]);
    const L = lab(n, slider('x', 'اسحب الأنبوبة B', 'pull tube B out by x', 0, 25, .5, 0), { x: v => v.toFixed(1) + ' cm' }, st, () => read(), `<div class="mk-bar">${pill('a', 'صوت 1', 'Sound 1', 1)}${pill('b', 'صوت 2', 'Sound 2', 1)}${pill('c', 'صوت 3', 'Sound 3', 1)}${soundPill}</div>`), snd = K.tone(L.ui.querySelector('[data-sound]')); quiet(L);
    const tick = tasker(L.box, [['a', 'صوت 1: اسحب لحد <b>أول</b> مرة الصوت يختفي', 'Sound 1: pull until the sound disappears for the <b>first</b> time'], ['b', 'صوت 2 (تمرين «حاول بنفسك» ص 125)', 'Sound 2 (try it yourself, p. 125)'], ['c', 'صوت 3 (تمرين ب ص 127)', 'Sound 3 (exercise b, p. 127)']].map(([k, a, e]) => ({ text: tr(a, e), test: () => st.ok.has(k) })));
    L.ui.querySelectorAll('[data-b]').forEach(b => b.onclick = () => { st.k = b.dataset.b; const i = L.ui.querySelector('[data-k=x]'); i.value = 0; i.dispatchEvent(new Event('input', { bubbles: true })); });
    function read() {
      const c = q(), hit = near(st.x / 100, c.first, 1e-6), far = !hit && c.loud < .08; if (hit) st.ok.add(st.k); L.ui.querySelectorAll('[data-b]').forEach(b => b.classList.toggle('is-on', b.dataset.b === st.k)); snd.set(F[st.k], c.loud);
      L.read.innerHTML = `Δd = 2x = 2 × ${st.x.toFixed(1)} = <b>${f(2 * st.x, 'cm', 1)}</b><br>${hit ? `λ = 4x = <b>${f(c.lam, 'm')}</b> · f = v / λ = <b>${F[st.k]} Hz</b>` : far ? tr('هادي، بس مش <b>أول</b> مرة: ارجع', 'Quiet, but not for the <b>first</b> time: go back') : st.x === 0 ? tr('الطريقين متساويين: الصوت عالي', 'The two paths are equal: the sound is loud') : tr('لسه مسموع', 'You can still hear it')}`; tick(); draw();
    }
    function draw() {
      g.innerHTML = ''; const c = q(), T = 26, xl = 70, xm = 300, y1 = 108, y2 = 206, S = 5.2, xr = 370 + st.x * S, tube = (p, k, w) => el('path', { d: p, fill: 'none', stroke: k, 'stroke-width': w, 'stroke-linejoin': 'round' }, g);
      const B = `M${xm} ${y1}H${xr - 40}Q${xr} ${y1} ${xr} ${(y1 + y2) / 2}T${xr - 40} ${y2}H${xm}`, A = `M${xm + 40} ${y1}H${xl + 40}Q${xl} ${y1} ${xl} ${(y1 + y2) / 2}T${xl + 40} ${y2}H${xm + 40}`; tube(B, COL.org, T - 6); tube(B, COL.navy, T - 14); tube(A, COL.sky, T); tube(A, COL.navy, T - 8);
      [[y1, -1], [y2, 1]].forEach(([y, s]) => { el('rect', { x: 188, y: s < 0 ? y - 46 : y + 9, width: 26, height: 37, fill: COL.sky }, g); el('rect', { x: 192, y: s < 0 ? y - 46 : y + 5, width: 18, height: 41, fill: COL.navy }, g); }); arrow(svg, g, [201, 280], [201, 236], COL.ink, 4); if (c.loud > .15) arrow(svg, g, [201, 84], [201, 40], COL.mint, 2 + 4 * c.loud);
      label(g, 232, 246, 'P', COL.ink, 18); label(g, 232, 74, 'Q', COL.ink, 18); label(g, 104, 157, 'A', COL.sky, 20); label(g, xr - 34, 157, 'B', COL.org, 20); meter(g, 100, 48, c.loud);
      if (st.x) { [y1, y2].forEach(y => { const Y = y === y1 ? y - 24 : y + 24; el('line', { x1: 342, x2: 342 + st.x * S, y1: Y, y2: Y, stroke: COL.yel, 'stroke-width': 3 }, g); [342, 342 + st.x * S].forEach(x => el('line', { x1: x, x2: x, y1: Y - 6, y2: Y + 6, stroke: COL.yel, 'stroke-width': 3 }, g)); }); label(g, 342 + st.x * S / 2, y2 + 44, 'x', COL.yel, 18); }
    }
    L.show(); read();
  };

  // ============ P and Q in front of two speakers ============
  K.MOUNT.pq = function (n) {
    const S = 56, X = 140, YB = 270, svg = el('svg', { viewBox: '0 0 560 306', role: 'img', 'aria-label': 'Speakers A and B three metres apart; P is on the perpendicular bisector and Q is directly in front of B, on a line four metres away' }, n), g = el('g', {}, svg), W = 90;
    const st = { lam: 1, anti: false, ok: new Set() }, YT = YB - 4 * 45, px = m => X + m * S;
    const L = lab(n, slider('lam', 'الطول الموجي λ', 'wavelength λ', .5, 3, .1, 1), { lam: v => v.toFixed(1) + ' m' }, st, () => read(), `<div class="mk-bar">${pill('in', 'نفس الطور', 'In phase', 1)}${pill('anti', 'طور معاكس', 'In antiphase', 1)}</div>`);
    const tick = tasker(L.box, [
      { text: tr('ص 125: P هادية وQ أعلى صوت، وQ <b>أول</b> مكان عالي بعد P', 'p. 125: P quiet, Q loudest, and Q is the <b>first</b> loud point after P'), test: () => st.ok.has('a') },
      { text: tr('ص 126: نفس الطور والتردد <bdi dir="ltr">170 Hz</bdi>. Q عالية ولا هادية؟', 'p. 126: in phase at 170 Hz. Is Q loud or quiet?'), test: () => st.ok.has('b') }]);
    L.ui.querySelectorAll('[data-b]').forEach(b => b.onclick = () => { st.anti = b.dataset.b === 'anti'; st.touched = true; read(); });
    const c = () => ({ p: M.paths(1, 1, st.lam, st.anti), q: M.paths(5, 4, st.lam, st.anti) });
    function read() {
      const { p, q } = c(); if (near(st.lam, 2, .01)) st.ok.add(st.anti ? 'a' : 'b'); L.ui.querySelectorAll('[data-b]').forEach(b => b.classList.toggle('is-on', (b.dataset.b === 'anti') === st.anti)); const w = k => k.kind === 'con' ? tr('عالي', 'loud') : k.kind === 'des' ? tr('هادي', 'quiet') : tr('بين الاتنين', 'in between');
      L.read.innerHTML = `P: Δd = <b>0</b> → ${w(p)}<br>Q: Δd = 5.0 − 4.0 = <b>1.0 m</b> = <b>${q.half.toFixed(1)}</b> × λ/2 → ${w(q)}`; tick(); draw(p, q);
    }
    function draw(p, q) {
      g.innerHTML = ''; const col = k => k.kind === 'con' ? COL.mint : k.kind === 'des' ? COL.cur : CREAM; el('line', { x1: px(-1.4), x2: px(3.9), y1: YT, y2: YT, stroke: COL.ink, 'stroke-width': 2.5 }, g); label(g, px(-1.4) - 14, YT, 'C', COL.ink, 17); label(g, px(3.9) + 14, YT, 'D', COL.ink, 17);
      dash(g, px(1.5), YT, px(1.5), YB); [[0, COL.sky, '5.0 m', [px(1.0), 176]], [3, COL.mint, '4.0 m', [px(3) + 32, 185]]].forEach(([x, k, t, a]) => { el('line', { x1: px(x), y1: YB - 16, x2: px(3), y2: YT, stroke: k, 'stroke-width': 3 }, g); label(g, a[0], a[1], t, k, 16); speaker(g, px(x), YB, k, 180); });
      label(g, px(0) - 28, YB, 'A', COL.sky, 18); label(g, px(3) + 28, YB, 'B', COL.mint, 18); label(g, px(1.5), YB + 24, '3.0 m', COL.yel, 15); [[1.5, p, 'P'], [3, q, 'Q']].forEach(([x, k, t]) => { el('circle', { cx: px(x), cy: YT, r: 12, fill: col(k), stroke: COL.navy, 'stroke-width': 3 }, g); label(g, px(x), YT - 24, t, col(k), 18); });
      meter(g, 454, 170, p.amp / 2); label(g, 434, 162, 'P', COL.ink, 16); meter(g, 454, 238, q.amp / 2); label(g, 434, 230, 'Q', COL.ink, 16);
    }
    L.show(); read();
  };

  // ============ noise cancelling ============
  K.MOUNT.anc = function (n) {
    const X0 = 130, X1 = 540, Y = [92, 162, 238], svg = el('svg', { viewBox: '0 0 560 286', role: 'img', 'aria-label': 'Three waves: the noise, the sound from the earbud, and their sum at the ear' }, n), g = el('g', {}, svg);
    const st = { A: .5, ph: 0, t: 0, ok: new Set() }, amp = () => Math.sqrt(1 + st.A * st.A + 2 * st.A * Math.cos(st.ph * PI / 180));
    const L = lab(n, slider('A', 'سعة موجة السماعة', 'amplitude of the earbud wave', 0, 1.5, .1, .5) + slider('ph', 'فرق الطور', 'phase difference', 0, 360, 15, 0), { A: v => v.toFixed(1) + ' A', ph: v => v + '°' }, st, () => { const a = amp(); if (st.touched && a < .02) st.ok.add('z'); if (st.touched && a > 1.95) st.ok.add('m'); read(); }); quiet(L);
    const tick = tasker(L.box, [
      { text: tr('ظبط الاتنين لحد ما ودنك متسمعش حاجة', 'Set both sliders until the ear hears nothing'), test: () => st.ok.has('z') },
      { text: tr('دلوقتي خلّي السماعة تعلّي الدوشة للضعف!', 'Now make the earbud double the noise!'), test: () => st.ok.has('m') }]);
    function read() { const a = amp(); L.read.innerHTML = `<b>${a.toFixed(1)} A</b> ${tr('(سعة اللي واصل لودنك)', '(amplitude at the ear)')}<br>${a < .02 ? tr('صمت: نفس السعة وطور معاكس', 'Silence: equal amplitude, opposite phase') : a > 1.5 ? tr('الموجتين نفس الطور: الدوشة زادت', 'The waves are in phase: the noise got louder') : a < 1 ? tr('الدوشة قلّت، بس لسه موجودة', 'The noise is weaker but still there') : tr('السماعة مش بتساعد', 'The earbud is not helping')}`; tick(); }
    function draw(dt) {
      st.t += dt; g.innerHTML = ''; const w = x => 2 * PI * ((x - X0) / 130 - st.t * .5), P = (y, fn) => { const p = []; for (let x = X0; x <= X1; x += 4) p.push([x, y - 26 * fn(x)]); return p; }, a = x => Math.sin(w(x)), b = x => st.A * Math.sin(w(x) + st.ph * PI / 180);
      [[isEn() ? 'noise' : 'الدوشة', COL.sky, a], [isEn() ? 'earbud' : 'السماعة', COL.mint, b], [isEn() ? 'your ear' : 'ودنك', COL.cur, x => (a(x) + b(x)) * .8]].forEach(([t, c, fn], i) => { dash(g, X0, Y[i], X1, Y[i]); poly(g, P(Y[i], fn), c, i === 2 ? 5 : 3.5); label(g, 64, Y[i], t, c, 17); });
    }
    L.show(); loop(n, draw);
  };
})();
