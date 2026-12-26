/* Comnt Mechanics Kit · refraction of waves (lesson 2-6). Needs mech-osc.js (loop helpers).
 *   <div data-mk="march"></div>     a row of students marches from the pavement onto sand: why the front turns
 *   <div data-mk="tank"></div>      wavefronts and a ray cross a boundary: angles, speeds, wavelengths (book p.115–118)
 *   <div data-mk="fronts"></div>    read θ₁ and θ₂ from the wavefront figures of the book (p.120)
 *   <div data-mk="beach"></div>     crests bend as the sea gets shallower and arrive almost parallel to the shore (book p.114) */
(function () {
  'use strict';
  const M = window.ComntMech, K = window.MechKit, { el, arrow, label, tr, COL, slider, tasker, lab } = K, { loop, dash, pill, quiet, pairIn } = K.osc;
  const f = (v, u, d = 2) => M.fmt(v, u, d), CREAM = '#FFFBF3', RAD = Math.PI / 180, SAND = '#C9A25B', isEn = () => document.documentElement.dataset.exam === 'en', near = (a, b, t = 1e-6) => Math.abs(a - b) < t;
  const poly = (g, p, c, w = 3, d) => el('polyline', { points: p.map(v => v.map(x => x.toFixed(1)).join(',')).join(' '), fill: 'none', stroke: c, 'stroke-width': w, 'stroke-linejoin': 'round', 'stroke-dasharray': d || null }, g);
  const clip = (svg, x, y, w, h) => { const id = 'rf' + Math.random().toString(36).slice(2, 7); el('rect', { x, y, width: w, height: h }, el('clipPath', { id }, svg.querySelector('defs') || el('defs', {}, svg))); return `url(#${id})`; };
  /** an arc that shows an angle t from the vertical, at P · up: measured from the upward normal to the left, else from the downward normal to the right */
  const arc = (g, P, t, up, r, c, txt) => { if (t < 2) return; const s = Math.sin(t * RAD) * r, k = Math.cos(t * RAD) * r, q = up ? -1 : 1; el('path', { d: `M${P[0]} ${P[1] + q * r}A${r} ${r} 0 0 0 ${P[0] + q * s} ${P[1] + q * k}`, fill: 'none', stroke: c, 'stroke-width': 3 }, g); const m = t / 2 * RAD, R = r + 20; label(g, P[0] + q * Math.sin(m) * R, P[1] + q * Math.cos(m) * R, txt, c, 17); };

  // ============ students marching onto sand ============
  K.MOUNT.march = function (n) {
    const N = 6, Y = 142, T1 = 40, V = 60, GAP = 34, A0 = [84, 114], svg = el('svg', { viewBox: '0 0 560 292', role: 'img', 'aria-label': 'Six students in a straight row march from the pavement onto sand; those on the sand walk at a different speed and the row turns' }, n);
    el('rect', { x: 0, y: 0, width: 560, height: Y, fill: COL.water, opacity: .55 }, svg); el('rect', { x: 0, y: Y, width: 560, height: 292 - Y, fill: SAND, opacity: .55 }, svg); el('line', { x1: 0, x2: 560, y1: Y, y2: Y, stroke: COL.ink, 'stroke-width': 4 }, svg);
    const g = el('g', {}, svg), st = { t: 0, v: 50, in: new Set(), got: new Set() };
    const L = lab(n, slider('t', 'الوقت', 'time', 0, 100, 1, 0) + slider('v', 'سرعتهم على الرمل', 'speed on the sand', 40, 100, 10, 50), { t: v => (v / 100 * 3.4).toFixed(1) + ' s', v: v => v + ' %' }, st, () => { const c = state(); if (st.touched && c.in > 0 && c.in < N) st.got.add('part'); if (st.touched && c.in === N) st.got.add(st.v === 100 ? 'same' : 'all'); read(); });
    const tick = tasker(L.box, [
      { text: tr('مشّي الوقت: مين دخل الأول؟ والصف حصله إيه؟', 'Move the time: who reaches the sand first, and what happens to the row?'), test: () => st.got.has('part') },
      { text: tr('دخّل الصف كله: قرّب يوازي الحد ولا بعد؟', 'Go on until the whole row is in: is it nearer to parallel with the edge?'), test: () => st.got.has('all') },
      { text: tr('خلّي سرعة الرمل <bdi dir="ltr">100 %</bdi>: الصف لف؟', 'Set the sand speed to 100 %: does the row turn?'), test: () => st.got.has('same') }]);
    function state() {
      const r = M.refract({ t1: T1, v1: 100, v2: st.v }), d1 = [Math.sin(T1 * RAD), Math.cos(T1 * RAD)], d2 = [Math.sin(r.t2 * RAD), Math.cos(r.t2 * RAD)], u = [Math.cos(T1 * RAD), -Math.sin(T1 * RAD)], T = st.t / 100 * 3.4, p = [];
      let c = 0; for (let i = 0; i < N; i++) { const s = [A0[0] + u[0] * GAP * i, A0[1] + u[1] * GAP * i + 8], need = (Y - s[1]) / d1[1] / V; if (T <= need) p.push([s[0] + d1[0] * V * T, s[1] + d1[1] * V * T, 0]); else { c++; const e = [s[0] + d1[0] * V * need, Y], k = V * st.v / 100 * (T - need); p.push([e[0] + d2[0] * k, e[1] + d2[1] * k, 1]); } }
      return { p, in: c, r, d1, d2 };
    }
    function read() { const c = state(); L.read.innerHTML = c.in === 0 ? tr('الصف كله على الرصيف، وماشي بميل', 'The whole row is on the pavement, moving at a slant') : c.in < N ? `<b>${c.in} / ${N}</b> ${tr('(على الرمل)', '(on the sand)')}<br>${st.v === 100 ? tr('نفس السرعة، فالصف فضل مستقيم', 'Same speed, so the row stays straight') : tr('اللي دخل أبطأ من اللي لسه برّه، فالصف <b>بيلف</b>', 'Those on the sand are slower than the rest, so the row <b>turns</b>')}` : `θ₁ = <b>${T1}°</b> · θ₂ = <b>${c.r.t2.toFixed(0)}°</b><br>${st.v === 100 ? tr('السرعة متغيرتش، فالاتجاه متغيرش', 'The speed did not change, so neither did the direction') : tr('الصف بقى <b>أقرب لموازاة</b> الحد', 'The row is <b>nearer to parallel</b> with the edge; its direction is nearer to the normal')}`; tick(); draw(); }
    function draw() {
      const c = state(); g.innerHTML = ''; label(g, 70, 22, isEn() ? 'pavement: fast' : 'رصيف: سريع', COL.ink, 16); label(g, 486, 276, isEn() ? 'sand: slower' : 'رمل: أبطأ', CREAM, 16); poly(g, c.p.map(v => v.slice(0, 2)), CREAM, 4);
      c.p.forEach(([x, y, s]) => { const d = s ? c.d2 : c.d1, k = s ? 34 * st.v / 100 : 34; arrow(svg, g, [x, y], [x + d[0] * k, y + d[1] * k], s ? COL.org : COL.sky, 3.5); el('circle', { cx: x, cy: y, r: 10, fill: s ? COL.org : COL.sky, stroke: COL.navy, 'stroke-width': 2.5 }, g); });
    }
    L.show(); read();
  };

  // ============ refraction tank ============
  K.MOUNT.tank = function (n) {
    const P = [264, 158], F = 10, svg = el('svg', { viewBox: '0 0 560 316', role: 'img', 'aria-label': 'Wavefronts and a ray cross the boundary between two media; the ray changes direction and the wavelength changes' }, n), S = 11;
    el('rect', { x: 0, y: 0, width: 560, height: 158, fill: COL.water, opacity: .75 }, svg); el('rect', { x: 0, y: 158, width: 560, height: 158, fill: COL.sky, opacity: .3 }, svg); const c1 = clip(svg, 0, 0, 560, 158), c2 = clip(svg, 0, 158, 560, 158), a = el('g', { 'clip-path': c1 }, svg), b = el('g', { 'clip-path': c2 }, svg); el('line', { x1: 0, x2: 560, y1: 158, y2: 158, stroke: COL.ink, 'stroke-width': 3 }, svg); const g = el('g', {}, svg);
    const st = { th: 45, v1: 50, v2: 50, t: 0, got: new Set() }, q = () => M.refract({ t1: st.th, v1: st.v1, v2: st.v2, f: F });
    const L = lab(n, slider('th', 'زاوية السقوط θ₁', 'angle of incidence θ₁', 0, 75, 5, 45) + slider('v1', 'السرعة فوق v₁', 'speed above v₁', 20, 80, 10, 50) + slider('v2', 'السرعة تحت v₂', 'speed below v₂', 20, 80, 10, 50), { th: v => v + '°', v1: v => v + ' cm/s', v2: v => v + ' cm/s' }, st, () => { const r = q(); if (st.touched && r.t2 != null) { if (st.th && st.v2 < st.v1) st.got.add('slow'); if (st.th && st.v2 > st.v1) st.got.add('fast'); if (!st.th && st.v1 !== st.v2) st.got.add('zero'); } read(); });
    const tick = tasker(L.box, [
      { text: tr('بطّأ الموجة تحت: الشعاع قرّب من العمودي ولا بعد؟', 'Make the wave slower below: does the ray bend towards the normal or away?'), test: () => st.got.has('slow') },
      { text: tr('دلوقتي خلّيها أسرع تحت', 'Now make it faster below'), test: () => st.got.has('fast') },
      { text: tr('خلّي <bdi dir="ltr">θ₁ = 0</bdi> والسرعتين مختلفتين: لفّت؟', 'Set θ₁ = 0 with different speeds: does it turn?'), test: () => st.got.has('zero') }]); quiet(L);
    function read() {
      const r = q(), l = `f = <b>${F} Hz</b> · λ₁ = <b>${f(r.l1, 'cm', 1)}</b> · λ₂ = <b>${f(r.l2, 'cm', 1)}</b><br>`;
      L.read.innerHTML = l + (r.t2 == null ? tr('في الزاوية دي الموجة <b>مش بتعدّي</b>. هنشوف ليه في 2-9', 'At this angle the wave <b>cannot pass</b>. We will see why in 2-9') : `v₁ / v₂ = <b>${r.n.toFixed(2)}</b> · θ₂ = <b>${r.t2.toFixed(0)}°</b> ${st.th === 0 ? tr('عدّت من غير ما تلف', 'It passes without turning') : st.v1 === st.v2 ? tr('مفيش انكسار', 'No refraction') : st.v2 < st.v1 ? tr('ناحية العمودي', 'towards the normal') : tr('بعيد عن العمودي', 'away from the normal')}`); tick();
    }
    function draw(dt) {
      st.t = (st.t + dt * .5) % 1; a.innerHTML = b.innerHTML = g.innerHTML = ''; const r = q(), go = (G, t, lam, c) => { const d = [Math.sin(t * RAD), Math.cos(t * RAD)], u = [d[1], -d[0]]; for (let m = -40; m <= 40; m++) { const s = (m + st.t) * lam * S; if (Math.abs(s) > 640) continue; const o = [P[0] + d[0] * s, P[1] + d[1] * s]; el('line', { x1: o[0] - u[0] * 700, y1: o[1] - u[1] * 700, x2: o[0] + u[0] * 700, y2: o[1] + u[1] * 700, stroke: c, 'stroke-width': 2.4, opacity: .7 }, G); } };
      go(a, st.th, r.l1, CREAM); if (r.t2 != null) go(b, r.t2, r.l2, CREAM);
      dash(g, P[0], 14, P[0], 304); const d1 = [Math.sin(st.th * RAD), Math.cos(st.th * RAD)], ray = (p, z) => { el('line', { x1: p[0], y1: p[1], x2: z[0], y2: z[1], stroke: COL.navy, 'stroke-width': 11, opacity: .8 }, g); arrow(svg, g, p, z, COL.cur, 6); };
      ray([P[0] - d1[0] * 136, P[1] - d1[1] * 136], [P[0] - d1[0] * 6, P[1] - d1[1] * 6]); if (r.t2 != null) { const d2 = [Math.sin(r.t2 * RAD), Math.cos(r.t2 * RAD)]; ray(P, [P[0] + d2[0] * 134, P[1] + d2[1] * 134]); arc(g, P, r.t2, false, 58, COL.yel, 'θ₂'); } arc(g, P, st.th, true, 58, COL.yel, 'θ₁');
      label(g, 24, 24, '1', COL.ink, 20); label(g, 24, 292, '2', COL.ink, 20);
    }
    L.show(); loop(n, draw);
  };

  // ============ read the angles from wavefront figures ============
  K.MOUNT.fronts = function (n) {
    const P = [280, 146], Q = { a: [30, 45, 45], b: [45, 30, 60], c: [30, 60, 30] }, svg = el('svg', { viewBox: '0 0 560 292', role: 'img', 'aria-label': 'Wavefronts on both sides of a boundary with two marked angles; find the angles of the ray from the normal' }, n);
    el('rect', { x: 0, y: 0, width: 560, height: 146, fill: COL.water, opacity: .75 }, svg); el('rect', { x: 0, y: 146, width: 560, height: 146, fill: COL.sky, opacity: .3 }, svg); const c1 = clip(svg, 0, 0, 560, 146), c2 = clip(svg, 0, 146, 560, 146), a = el('g', { 'clip-path': c1 }, svg), b = el('g', { 'clip-path': c2 }, svg); el('line', { x1: 0, x2: 560, y1: 146, y2: 146, stroke: COL.ink, 'stroke-width': 3 }, svg); const g = el('g', {}, svg);
    const st = { k: 'a', x: 15, y: 15, ok: new Set() };
    const L = lab(n, slider('x', 'زاوية السقوط θ₁', 'angle of incidence θ₁', 15, 75, 15, 15) + slider('y', 'زاوية الانكسار θ₂', 'angle of refraction θ₂', 15, 75, 15, 15), { x: v => v + '°', y: v => v + '°' }, st, () => read(), `<div class="mk-bar">${pill('a', 'شكل (أ)', 'Figure (a)', 1)}${pill('b', 'شكل (ب)', 'Figure (b)', 1)}${pill('c', 'شكل (ج)', 'Figure (c)', 1)}</div>`);
    const tick = tasker(L.box, ['a', 'b', 'c'].map((k, i) => ({ text: tr(`شكل (${'أبج'[i]}): السهمين عموديين على الجبهات`, `Figure (${k}): both arrows at right angles to the fronts`), test: () => st.ok.has(k) })));
    L.ui.querySelectorAll('[data-b]').forEach(q => q.onclick = () => { st.k = q.dataset.b; ['x', 'y'].forEach(k => { const i = L.ui.querySelector(`[data-k=${k}]`); i.value = 15; i.dispatchEvent(new Event('input', { bubbles: true })); }); read(); });
    function read() { const c = Q[st.k], o1 = st.x === c[0], o2 = st.y === c[1]; if (o1 && o2) st.ok.add(st.k); L.ui.querySelectorAll('[data-b]').forEach(x => x.classList.toggle('is-on', x.dataset.b === st.k)); const y = o => o ? '✓' : '✗';
      L.read.innerHTML = `θ₁ = <b>${st.x}°</b> ${y(o1)} · θ₂ = <b>${st.y}°</b> ${y(o2)}<br>${o1 && o2 ? `sin ${c[0]}° / sin ${c[1]}° = <b>${(Math.sin(c[0] * RAD) / Math.sin(c[1] * RAD)).toFixed(2)}</b> = v₁ / v₂` : tr('الشعاع لازم يبقى <b>عمودي</b> على الخطوط المتقطعة', 'The ray must be <b>at right angles</b> to the dashed lines')}`; tick(); draw(); }
    function draw() {
      const c = Q[st.k]; a.innerHTML = b.innerHTML = g.innerHTML = ''; const go = (G, t) => { const u = [Math.cos(t * RAD), -Math.sin(t * RAD)]; for (let m = -9; m <= 9; m++) { const x = P[0] + m * 84; el('line', { x1: x - u[0] * 700, y1: P[1] - u[1] * 700, x2: x + u[0] * 700, y2: P[1] + u[1] * 700, stroke: CREAM, 'stroke-width': 2.6, 'stroke-dasharray': '7 7', opacity: .85 }, G); } }; go(a, c[0]); go(b, c[1]);
      dash(g, P[0], 10, P[0], 282); const good = [st.x === c[0], st.y === c[1]], d = (t, s) => [P[0] + s * Math.sin(t * RAD) * 126, P[1] + s * Math.cos(t * RAD) * 126]; [[d(st.x, -1), P, good[0]], [P, d(st.y, 1), good[1]]].forEach(([p, z, k]) => { el('line', { x1: p[0], y1: p[1], x2: z[0], y2: z[1], stroke: COL.navy, 'stroke-width': 11, opacity: .8 }, g); arrow(svg, g, p, z, k ? COL.mint : COL.cur, 6); });
      const r = 48, e = c[0] * RAD; el('path', { d: `M${P[0] + r} ${P[1]}A${r} ${r} 0 0 0 ${P[0] + r * Math.cos(e)} ${P[1] - r * Math.sin(e)}`, fill: 'none', stroke: COL.org, 'stroke-width': 3.5 }, g); label(g, P[0] + 74 * Math.cos(e / 2), P[1] - 74 * Math.sin(e / 2), c[0] + '°', COL.org, 18);
      const h = c[2] * RAD; el('path', { d: `M${P[0]} ${P[1] + r}A${r} ${r} 0 0 1 ${P[0] - r * Math.sin(h)} ${P[1] + r * Math.cos(h)}`, fill: 'none', stroke: COL.org, 'stroke-width': 3.5 }, g); label(g, P[0] - 76 * Math.sin(h / 2), P[1] + 76 * Math.cos(h / 2), c[2] + '°', COL.org, 18); label(g, 24, 24, '1', COL.ink, 20); label(g, 24, 270, '2', COL.ink, 20);
    }
    L.show(); read();
  };

  // ============ crests bending towards the shore ============
  K.MOUNT.beach = function (n) {
    const H = 250, SH = 222, D0 = 6, svg = el('svg', { viewBox: `0 0 560 ${H}`, role: 'img', 'aria-label': 'View from above: crests come in at a slant and turn until they are almost parallel to the shore' }, n);
    [0, 1, 2, 3, 4, 5].forEach(i => el('rect', { x: 0, y: i * 37, width: 560, height: 37.5, fill: ['#0A4377', '#0E4F88', '#155D99', '#1F6EAB', '#2F82BC', '#4A98CB'][i] }, svg)); el('rect', { x: 0, y: SH, width: 560, height: H - SH, fill: SAND }, svg); const cp = clip(svg, 0, 0, 560, SH), w = el('g', { 'clip-path': cp }, svg), g = el('g', {}, svg);
    const st = { th: 45, y: 10, t: 0, got: new Set() }, depth = y => Math.max(.15, D0 * (1 - y / SH)), v = y => Math.sqrt(9.8 * depth(y)), ang = y => Math.asin(Math.sin(st.th * RAD) * v(y) / v(0));
    const L = lab(n, slider('th', 'ميل الموج في العمق', 'slant in deep water', 0, 60, 5, 45) + slider('y', 'المؤشر الأصفر', 'yellow marker', 0, 210, 5, 10), { th: x => x + '°', y: x => depth(x).toFixed(1) + ' m' }, st, () => { if (st.touched && st.th >= 45) { if (st.y <= 20) st.got.add('far'); if (st.y >= 195) st.got.add('near'); } if (st.touched && st.th === 60 && st.y >= 195) st.got.add('60'); read(); }); quiet(L);
    const tick = tasker(L.box, [
      { text: tr('حرّك المؤشر للشط: السرعة والميل حصلهم إيه؟', 'Move the marker from the deep water to the shore: what happens to speed and slant?'), test: () => st.got.has('near') },
      { text: tr('خلّي الميل في العمق <bdi dir="ltr">60°</bdi>: عند الشط بقى كام؟', 'Set the slant in deep water to 60°: how much is it at the shore?'), test: () => st.got.has('60') }]);
    function read() { L.read.innerHTML = `v = <b>${f(v(st.y), 'm s⁻¹', 1)}</b> ${tr('(عند المؤشر)', '(at the marker)')}<br><b>${(ang(st.y) / RAD).toFixed(0)}°</b> ${tr('(ميل القمة على خط الشط)', '(slant of the crest to the shoreline)')}`; tick(); }
    const path = () => { const p = [[0, 0]]; for (let y = 4, x = 0; y <= SH; y += 4) { x -= 4 / Math.max(Math.tan(ang(y - 2)), 1e-3); p.push([x, y]); } return p; };
    function draw(dt) {
      st.t = (st.t + dt * .22) % 1; w.innerHTML = ''; g.innerHTML = '';
      if (st.th === 0) { let ph = 0, k = 0; const step = 40 / v(0); for (let y = 0; y <= SH; y += 1) { ph += 1 / v(y); if (ph / step >= k + st.t) { el('line', { x1: 0, x2: 560, y1: y, y2: y, stroke: CREAM, 'stroke-width': 3.5, opacity: .85 }, w); k++; } } }
      else { const B = path(), X = 40 / Math.sin(st.th * RAD); for (let m = -2; m < 80; m++) { const o = (m + st.t) * X; if (o + B[B.length - 1][0] > 560) break; poly(w, B.map(([x, y]) => [x + o, y]), CREAM, 3.5); } }
      const y = st.y, a = ang(y), c = [190, y]; el('line', { x1: 0, x2: 560, y1: y, y2: y, stroke: COL.yel, 'stroke-width': 2.5, 'stroke-dasharray': '8 6' }, g); const d = [Math.sin(a), Math.cos(a)], up = y > 150 ? -1 : 0; arrow(svg, g, [c[0] + up * d[0] * 62, c[1] + up * d[1] * 62], [c[0] + (up + 1) * d[0] * 62, c[1] + (up + 1) * d[1] * 62], COL.cur, 6); label(g, 60, H - 13, isEn() ? 'shore' : 'الشط', COL.navy, 16).setAttribute('stroke-width', 0); label(g, 70, 20, isEn() ? 'deep' : 'عميق', COL.ink, 16);
    }
    L.show(); loop(n, draw);
  };
})();
