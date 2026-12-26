/* Comnt Mechanics Kit · interference and standing waves (lesson 2-5). Needs mech-osc.js (loop helpers).
 *   <div data-mk="super"></div>     two pulses meet on a rope: y = y₁ + y₂ (book p.109)
 *   <div data-mk="ripple"></div>    two sources in a water tank: drag P, read the path difference in half wavelengths (book p.108–113)
 *   <div data-mk="stand"></div>     two equal waves in opposite directions and their sum: nodes and antinodes (book p.110)
 *   <div data-mk="string"></div>    drive an oud string with a frequency and look for its natural frequencies (book p.112) */
(function () {
  'use strict';
  const M = window.ComntMech, K = window.MechKit, { el, arrow, label, tr, COL, slider, tasker, lab } = K, { loop, dash, pill, quiet, pairIn } = K.osc;
  const f = (v, u, d = 2) => M.fmt(v, u, d), CREAM = '#FFFBF3', near = (a, b, t = 1e-6) => Math.abs(a - b) < t, isEn = () => document.documentElement.dataset.exam === 'en', PI = Math.PI;
  const poly = (g, p, c, w = 3, d) => el('polyline', { points: p.map(v => v.map(x => x.toFixed(1)).join(',')).join(' '), fill: 'none', stroke: c, 'stroke-width': w, 'stroke-linejoin': 'round', 'stroke-dasharray': d || null }, g);
  const on = (L, k) => L.ui.querySelectorAll('[data-b]').forEach(b => b.classList.toggle('is-on', [].concat(k).includes(b.dataset.b)));

  // ============ two pulses meet ============
  K.MOUNT.super = function (n) {
    const Y = 146, S = 24, svg = el('svg', { viewBox: '0 0 560 262', role: 'img', 'aria-label': 'Two pulses travel towards each other on a rope, add where they overlap, then pass through' }, n), g = el('g', {}, svg);
    const st = { a: 2, b: 2, t: null, hold: 0, got: [], past: false }, bump = (x, c) => Math.exp(-(((x - c) / 40) ** 2));
    const L = lab(n, slider('a', 'النبضة y₁', 'pulse y₁', 1, 3, 1, 2) + slider('b', 'النبضة y₂', 'pulse y₂', -3, 3, 1, 2), { a: v => '+' + v + ' cm', b: v => (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v) + ' cm' }, st, () => { st.t = null; st.hold = 0; read(); }, `<div class="mk-bar">${pill('go', 'سيبهم يتقابلوا', 'Let them meet', 1)}</div>`); quiet(L);
    const tick = tasker(L.box, [
      { text: tr('قمة مع قمة: الارتفاع بقى كام لحظة التراكب؟', 'Crest on crest: how high is it as they overlap?'), test: () => st.got.some(q => q.b > 0) },
      { text: tr('خلّي الحبل يبقى <b>مستوي</b> لحظة التراكب', 'Make the rope <b>flat</b> as they overlap'), test: () => st.got.some(q => q.a + q.b === 0) },
      { text: tr('سيبهم يكملوا: كل نبضة رجعت لشكلها؟', 'Let them go on: does each pulse get its shape back?'), test: () => st.past }]);
    L.ui.querySelector('[data-b="go"]').onclick = () => { st.t = 0; st.hold = 0; read(); };
    const sg = v => (v < 0 ? '−' : '') + Math.abs(v).toFixed(1);
    function read() { const s = st.a + st.b; L.read.innerHTML = st.t != null && st.t >= 1 ? `y = y₁ + y₂ = ${sg(st.a)} + ${st.b < 0 ? `(${sg(st.b)})` : sg(st.b)} = <b>${sg(s)} cm</b><br>${st.b === 0 ? tr('مفيش نبضة تانية', 'There is no second pulse') : st.b > 0 ? tr('تداخل بنّاء: قوّوا بعض', 'Constructive: they reinforce each other') : s === 0 ? tr('تداخل هدّام كامل: لغوا بعض في اللحظة دي', 'Complete destructive interference at this moment') : tr('تداخل هدّام: نقّصوا من بعض', 'Destructive: they reduce each other')}` : tr('نبضتين جايين على بعض من الناحيتين', 'Two pulses are coming from the two ends'); tick(); }
    function draw(dt) {
      if (st.t != null) { const b = st.t; if (st.hold > 0) st.hold -= dt; else { st.t += dt * .55; if (b < 1 && st.t >= 1) { st.t = 1; st.hold = 1.8; st.got.push({ a: st.a, b: st.b }); read(); } if (b < 1.9 && st.t >= 1.9) { st.past = true; tick(); } if (st.t > 2.05) st.t = 2.05; } }
      g.innerHTML = ''; const u = st.t == null ? .12 : Math.max(.12, st.t), c1 = 280 - (1 - u) * 215, c2 = 280 + (1 - u) * 215, y1 = x => st.a * S * bump(x, c1), y2 = x => st.b * S * bump(x, c2), P = fn => { const p = []; for (let x = 16; x <= 544; x += 4) p.push([x, Y - fn(x)]); return p; };
      dash(g, 16, Y, 544, Y); poly(g, P(y1), COL.sky, 2, '5 5'); poly(g, P(y2), COL.mint, 2, '5 5'); poly(g, P(x => y1(x) + y2(x)), COL.org, 6);
      const tag = (c, a, t, col, k) => { label(g, c, Y - a * S - (a < 0 ? -20 : 18), t, col, 16); if (st.hold <= 0) arrow(svg, g, [c - k * 22, Y - a * S * .45], [c + k * 26, Y - a * S * .45], col, 4); };
      if (Math.abs(c1 - c2) > 110) { tag(c1, st.a, 'y₁', COL.sky, 1); if (st.b) tag(c2, st.b, 'y₂', COL.mint, -1); } else if (st.hold > 0) label(g, 280, Y - (st.a + st.b) * S - (st.a + st.b < 0 ? -20 : 18), 'y₁ + y₂', COL.org, 17);
    }
    L.show(); loop(n, draw);
  };

  // ============ two sources in a tank ============
  K.MOUNT.ripple = function (n) {
    const D = 8, S = 27, X0 = 62, Y0 = 168, WX = 18, id = 'rp' + Math.random().toString(36).slice(2, 7), svg = el('svg', { viewBox: '0 0 560 336', role: 'img', 'aria-label': 'Two sources S1 and S2 make circular waves in a tank. Solid circles are crests and dotted circles are troughs. A point P can be dragged' }, n);
    svg.style.touchAction = 'pan-y'; const cp = el('clipPath', { id }, el('defs', {}, svg)); el('rect', { x: X0, y: 10, width: 480, height: 316 }, cp); el('rect', { x: 14, y: 10, width: 532, height: 316, rx: 10, fill: COL.water, opacity: .6 }, svg);
    const w = el('g', { 'clip-path': `url(#${id})` }, svg), g = el('g', {}, svg), st = { lam: 4, x: 6, y: 0, anti: false, lines: false, t: 0, got: new Set(), swap: null, seen: false };
    const q = () => { const d1 = Math.hypot(st.x, st.y - D / 2), d2 = Math.hypot(st.x, st.y + D / 2); return { d1, d2, ...M.paths(d1, d2, st.lam, st.anti, 1, .08) }; };
    const L = lab(n, slider('lam', 'الطول الموجي λ', 'wavelength λ', 2, 6, 1, 4) + slider('x', 'P يمين وشمال', 'P across', 1, WX - 1, .1, 6) + slider('y', 'P فوق وتحت', 'P up and down', -5, 5, .1, 0), { lam: v => v + ' cm', x: v => v.toFixed(1) + ' cm', y: v => (v < 0 ? '−' : '') + Math.abs(v).toFixed(1) + ' cm' }, st, () => read(), `<div class="mk-bar">${pill('in', 'نفس الطور', 'In phase', 1)}${pill('anti', 'طور معاكس', 'In antiphase', 1)}${pill('lines', 'خطوط السكون', 'Quiet lines')}</div>`); quiet(L);
    const tick = tasker(L.box, [
      { text: tr('حط P على مكان <b>هادي</b>: فرق المسير كام نص λ؟', 'Put P on a <b>quiet</b> spot: how many half λ is Δd?'), test: () => st.got.has('des') },
      { text: tr('والمكان ثابت، اقلب لطور معاكس: حصل إيه؟', 'Keep P there and switch to antiphase: what happens?'), test: () => st.got.has('swap') },
      { text: tr('خلّي λ = 2 cm وعِد خطوط السكون بين المصدرين', 'Set λ = 2 cm and count the quiet lines between the sources'), test: () => st.lines && st.lam === 2 }]);
    L.ui.querySelectorAll('[data-b]').forEach(b => b.onclick = () => { const k = b.dataset.b; st.touched = true; if (k === 'lines') st.lines = !st.lines; else { const old = q().kind; st.anti = k === 'anti'; if (old === 'des' && q().kind === 'con' && st.got.has('des')) st.got.add('swap'); } read(); });
    const setP = e => { const m = svg.getScreenCTM().inverse(), p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m), c = (v, a, b) => Math.max(a, Math.min(b, Math.round(v * 10) / 10)); [['x', c((p.x - X0) / S, 1, WX - 1)], ['y', c((Y0 - p.y) / S, -5, 5)]].forEach(([k, v]) => { const i = L.ui.querySelector(`[data-k=${k}]`); i.value = v; i.dispatchEvent(new Event('input', { bubbles: true })); }); };
    svg.addEventListener('pointerdown', e => { svg.setPointerCapture(e.pointerId); st.drag = true; setP(e); }); svg.addEventListener('pointermove', e => { if (st.drag) setP(e); }); ['pointerup', 'pointercancel'].forEach(k => svg.addEventListener(k, () => { st.drag = false; }));
    function read() {
      const c = q(), a = Math.round(c.d1 * 10) / 10, dd = c.kind === 'mid' ? Math.abs(a - Math.round(c.d2 * 10) / 10) : Math.round(c.half) * st.lam / 2, b = c.kind === 'mid' ? Math.round(c.d2 * 10) / 10 : a + (c.d2 > c.d1 ? dd : -dd); on(L, [st.anti ? 'anti' : 'in', ...(st.lines ? ['lines'] : [])]); if (st.touched && c.kind === 'des' && !st.anti) st.got.add('des');
      L.read.innerHTML = `Δd = |${a.toFixed(1)} − ${b.toFixed(1)}| = <b>${dd.toFixed(1)} cm</b> = <b>${(dd / (st.lam / 2)).toFixed(1)}</b> × λ/2<br>` + (c.kind === 'con' ? tr(`<b style="color:${COL.mint}">تداخل بنّاء</b>: السعة ضعف سعة المصدر`, `<b style="color:${COL.mint}">Constructive</b>: twice the amplitude of one source`) : c.kind === 'des' ? tr(`<b style="color:${COL.cur}">تداخل هدّام</b>: الميّه شبه ساكنة`, `<b style="color:${COL.cur}">Destructive</b>: the water is nearly still`) : tr('بين الاتنين: حرّك P شوية', 'In between: move P a little'))
        + (st.lines ? `<br>${tr(`خطوط السكون بين المصدرين: <b>${M.nodalLines(D, st.lam, st.anti)}</b>`, `Quiet lines between the sources: <b>${M.nodalLines(D, st.lam, st.anti)}</b>`)}` : ''); tick();
    }
    function draw(dt) {
      st.t += dt * .45; w.innerHTML = ''; g.innerHTML = ''; const s1 = [X0, Y0 - D / 2 * S], s2 = [X0, Y0 + D / 2 * S];
      [[s1, 0, COL.sky], [s2, st.anti ? .5 : 0, COL.mint]].forEach(([s, ph, c]) => { for (let i = 0; i < 40; i++) { const u = (((st.t + ph) % 1) + i / 2), r = u * st.lam * S; if (r > 520) break; if (r > 3) el('circle', { cx: s[0], cy: s[1], r, fill: 'none', stroke: c, 'stroke-width': i % 2 ? 1.6 : 2.6, 'stroke-dasharray': i % 2 ? '3 6' : null, opacity: i % 2 ? .55 : .85 }, w); } });
      if (st.lines) for (let k = -9; k <= 9; k++) { const a = (st.anti ? k : k + .5) * st.lam / 2, c = D / 2; if (Math.abs(a) >= c - 1e-9) continue; const b = Math.sqrt(c * c - a * a), p = []; for (let u = 0; u <= 5; u += .1) { const v = [X0 + b * Math.sinh(u) * S, Y0 - a * Math.cosh(u) * S]; p.push(v); if (v[0] > 560 || v[1] < -40 || v[1] > 380) break; } poly(w, p, COL.org, 4); }
      const c = q(), p = [X0 + st.x * S, Y0 - st.y * S], y = Math.cos(2 * PI * (st.t - c.d1 / st.lam)) + (st.anti ? -1 : 1) * Math.cos(2 * PI * (st.t - c.d2 / st.lam)), col = c.kind === 'con' ? COL.mint : c.kind === 'des' ? COL.cur : CREAM;
      [[s1, COL.sky], [s2, COL.mint]].forEach(([s, k]) => el('line', { x1: s[0], y1: s[1], x2: p[0], y2: p[1], stroke: COL.navy, 'stroke-width': 6, opacity: .7 }, g) && el('line', { x1: s[0], y1: s[1], x2: p[0], y2: p[1], stroke: k, 'stroke-width': 3 }, g));
      el('circle', { cx: s1[0], cy: s1[1], r: 9, fill: COL.sky, stroke: COL.navy, 'stroke-width': 2.5 }, g); el('circle', { cx: s2[0], cy: s2[1], r: 9, fill: COL.mint, stroke: COL.navy, 'stroke-width': 2.5 }, g); label(g, 36, s1[1], 'S₁', COL.sky, 17); label(g, 36, s2[1], 'S₂', COL.mint, 17);
      el('circle', { cx: p[0], cy: p[1], r: 15, fill: COL.navy, stroke: col, 'stroke-width': 4 }, g); el('circle', { cx: p[0], cy: p[1], r: Math.max(1.5, 1.5 + (y + 2) * 2.4 * (c.kind === 'des' ? .2 : 1)), fill: col }, g); label(g, p[0] + 26, p[1] - 14, 'P', col, 18);
    }
    L.show(); loop(n, draw);
  };

  // ============ two opposite waves make a standing wave ============
  K.MOUNT.stand = function (n) {
    const X0 = 40, X1 = 520, LAM = 240, Y1 = 98, Y2 = 206, svg = el('svg', { viewBox: '0 0 560 286', role: 'img', 'aria-label': 'Top: two equal waves moving in opposite directions. Bottom: their sum, a standing wave with fixed nodes' }, n), g = el('g', {}, svg);
    const st = { m: 15, t: .1, run: true, hit: new Set(), y: [] }, at = () => X0 + st.m / 100 * (X1 - X0), k = 2 * PI / LAM, mode = () => Math.abs(Math.sin(k * (at() - X0)));
    const L = lab(n, slider('m', 'المؤشر الأصفر', 'yellow marker', 0, 100, 1, 15), { m: v => v + '' }, st, () => { if (st.touched) { if (mode() < .1) st.hit.add('n'); if (mode() > .985) st.hit.add('a'); } read(); }, `<div class="mk-bar">${pill('run', 'شغّل', 'Run', 1)}${pill('flat', 'وقّف لما الناتج يبقى صفر', 'Stop when the sum is zero')}</div>`);
    const tick = tasker(L.box, [
      { text: tr('حط المؤشر على نقطة <b>مش بتتحرك أبدًا</b>', 'Put the marker on a point that <b>never moves</b>'), test: () => st.hit.has('n') },
      { text: tr('وبعدين على نقطة حركتها أكبر ما يمكن', 'Then on a point that moves the most'), test: () => st.hit.has('a') },
      { text: tr('وقّفها لما الناتج كله يبقى صفر: الموجتين عاملين إزاي؟', 'Stop when the whole sum is zero: how do the two waves look?'), test: () => st.hit.has('z') }]);
    L.ui.querySelectorAll('[data-b]').forEach(b => b.onclick = () => { st.run = b.dataset.b === 'run'; if (!st.run) { st.t = Math.floor(st.t) + .25; st.hit.add('z'); } read(); });
    function read() { on(L, st.run ? 'run' : 'flat'); const m = mode(); L.read.innerHTML = `<b>${(2 * m).toFixed(1)} A</b> ${tr('(السعة عند المؤشر)', '(amplitude at the marker)')}<br>${!st.run ? tr('قمة كل موجة فوق قاع التانية بالظبط', 'Each crest sits exactly on a trough of the other wave') : m < .1 ? tr('دي <b>عقدة</b>: ساكنة دايمًا', 'This is a <b>node</b>: always at rest') : m > .985 ? tr('دي <b>بطن</b>: أكبر سعة، 2A', 'This is an <b>antinode</b>: the largest amplitude, 2A') : tr('بين العقدة والبطن', 'Between a node and an antinode')}`; tick(); }
    function draw(dt) {
      if (st.run) st.t += dt * .35; g.innerHTML = ''; const w = 2 * PI * st.t, a = x => 24 * Math.sin(k * (x - X0) - w), b = x => 24 * Math.sin(k * (x - X0) + w), P = (Y, fn) => { const p = []; for (let x = X0; x <= X1; x += 5) p.push([x, Y - fn(x)]); return p; };
      dash(g, X0, Y1, X1, Y1); dash(g, X0, Y2, X1, Y2); poly(g, P(Y1, a), COL.sky, 3); poly(g, P(Y1, b), COL.mint, 3); arrow(svg, g, [X0 + 60, 40], [X0 + 130, 40], COL.sky, 4.5); arrow(svg, g, [X0 + 250, 40], [X0 + 180, 40], COL.mint, 4.5);
      [1, -1].forEach(s => poly(g, P(Y2, x => s * 48 * Math.sin(k * (x - X0))), 'rgba(201,230,255,.35)', 1.5, '4 5')); poly(g, P(Y2, x => a(x) + b(x)), COL.cur, 5);
      for (let i = 0; i <= 4; i++) { const x = X0 + i * LAM / 2; el('circle', { cx: x, cy: Y2, r: 7, fill: COL.org, stroke: COL.navy, 'stroke-width': 2.5 }, g); label(g, x, Y2 + 68, isEn() ? 'node' : 'عقدة', COL.org, 14); }
      const x = at(); el('line', { x1: x, x2: x, y1: Y1 - 32, y2: Y2 + 52, stroke: COL.yel, 'stroke-width': 2.5 }, g); el('circle', { cx: x, cy: Y2 - a(x) - b(x), r: 8, fill: COL.yel, stroke: COL.navy, 'stroke-width': 2.5 }, g);
    }
    L.show(); loop(n, draw);
  };

  // ============ the oud string and its natural frequencies ============
  K.MOUNT.string = function (n) {
    const X0 = 60, X1 = 500, Y = 128, LEN = .6, svg = el('svg', { viewBox: '0 0 560 226', role: 'img', 'aria-label': 'A string fixed at both ends is driven at a chosen frequency; it vibrates strongly only at its natural frequencies' }, n);
    [X0 - 14, X1].forEach(x => el('rect', { x, y: Y - 42, width: 14, height: 84, rx: 3, fill: COL.org }, svg)); const g = el('g', {}, svg), st = { fr: 30, T: 1, t: 0, got: [] }, f1 = () => M.standing(1, LEN, 60 * Math.sqrt(st.T)).f;
    const near1 = () => { const r = st.fr / f1(), m = Math.max(1, Math.round(r)); return { r, m, d: Math.abs(r - m) * f1(), hit: Math.abs(r - m) < .02 }; }, gain = () => { const q = near1(); return 1 / Math.sqrt(1 + (q.d / 3) ** 2); };
    const L = lab(n, slider('fr', 'تردد الهزّاز', 'driving frequency', 10, 200, 5, 30) + slider('T', 'شد الوتر', 'tension', 1, 4, 3, 1), { fr: v => v + ' Hz', T: v => v === 1 ? '× 1' : '× 4' }, st, () => { const q = near1(); if (st.touched && q.hit) st.got.push({ T: st.T, m: q.m }); read(); }), has = (T, m) => st.got.some(q => q.T === T && q.m === m);
    const tick = tasker(L.box, [
      { text: tr('زوّد التردد لحد ما الوتر يهتز جامد بـ<b>بطن واحدة</b>', 'Raise the frequency until the string vibrates strongly with <b>one antinode</b>'), test: () => has(1, 1) },
      { text: tr('كمّل لحد 3 بطون: التردد بقى كام مرة الأول؟', 'Go on to 3 antinodes: how many times the first frequency is it?'), test: () => has(1, 3) },
      { text: tr('شد الوتر 4 أضعاف ودوّر على البطن الواحدة تاني', 'Make the tension 4 times larger and find one antinode again'), test: () => has(4, 1) }]);
    function read() { const q = near1(); L.read.innerHTML = q.hit ? `${tr('<b>رنين</b>: التردد ده طبيعي للوتر', '<b>Resonance</b>: this is a natural frequency of the string')}<br><b>${q.m + 1}</b> ${tr('عقد', 'nodes')} · <b>${q.m}</b> ${tr('بطون', 'antinodes')} · λ = <b>${f(2 * LEN / q.m, 'm')}</b>` : tr('الوتر بيترعش شوية بس: التردد ده مش من تردداته الطبيعية', 'The string only shivers: this is not one of its natural frequencies'); tick(); }
    function draw(dt) {
      st.t += dt; g.innerHTML = ''; const q = near1(), A = 52 * gain(), kk = PI * (q.hit ? q.m : q.r), osc = Math.cos(st.t * 9), sh = u => q.hit ? Math.sin(kk * u) : Math.sin(kk * u) - u * Math.sin(kk), P = s => { const p = []; for (let i = 0; i <= 110; i++) { const u = i / 110; p.push([X0 + (X1 - X0) * u, Y - s * A * sh(u)]); } return p; };
      dash(g, X0, Y, X1, Y); if (q.hit) [1, -1].forEach(s => poly(g, P(s), 'rgba(201,230,255,.45)', 1.5, '4 5')); poly(g, P(osc), COL.sky, 5);
      if (q.hit) { for (let i = 0; i <= q.m; i++) el('circle', { cx: X0 + (X1 - X0) * i / q.m, cy: Y, r: 7, fill: COL.org, stroke: COL.navy, 'stroke-width': 2.5 }, g); }
      label(g, (X0 + X1) / 2, 212, 'L = 0.60 m', COL.yel, 15); label(g, 150, 44, `f = ${st.fr} Hz`, q.hit ? COL.mint : COL.ink, 18);
    }
    L.show(); loop(n, draw);
  };
})();
