/* Comnt Mechanics Kit · conservation of momentum and collisions (lessons 1-8 and 1-9). Needs mech-statics.js (lab helpers).
 *   <div data-mk="push"></div>                         two bodies at rest push each other
 *   <div data-mk="collide" data-mode="stick|e"></div>  head-on collision: they stick / choose e and see the energy bar
 *   <div data-mk="glance"></div>                       collision in two dimensions, momentum triangle */
(function () {
  'use strict';
  const M = window.ComntMech, K = window.MechKit, { el, arrow, label, tr, COL, slider, tasker, lab } = K;
  const f = (v, u, d = 2) => M.fmt(v, u, d), MS = 'm s⁻¹', near = (a, b, t = .001) => Math.abs(a - b) < t;
  const bi = (g, x, y, ar, en, c, z = 14, a = 'middle') => [['ex-ar', ar], ['ex-en', en]].forEach(([k, s]) => { const e = el('text', { x, y, class: k, direction: 'ltr', 'text-anchor': a, 'font-size': z, 'font-weight': 800, fill: c }, g); e.textContent = s; });
  const sub = (b, s) => `${b}<sub>${s}</sub>`;
  /** a cart whose bottom centre is at (0, 0) */
  function cart(svg, name, col) {
    const g = el('g', {}, svg), b = el('rect', { rx: 6, fill: col, stroke: COL.navy, 'stroke-width': 2.5 }, g), t = el('text', { x: 0, 'text-anchor': 'middle', 'font-size': 17, 'font-weight': 800, fill: COL.navy }, g); t.textContent = name;
    const w = [-1, 1].map(() => el('circle', { cy: -5, r: 6, fill: '#FFFBF3', stroke: COL.navy, 'stroke-width': 2.5 }, g));
    return { g, W: 0, size(m, k) { const W = this.W = 40 + m * k, H = 26 + m * k * .35; b.setAttribute('x', -W / 2); b.setAttribute('y', -H - 8); b.setAttribute('width', W); b.setAttribute('height', H); t.setAttribute('y', -H / 2 - 2); w[0].setAttribute('cx', -W / 2 + 12); w[1].setAttribute('cx', W / 2 - 12); this.H = H; }, at(x, y) { g.setAttribute('transform', `translate(${x} ${y})`); } };
  }
  /** plays draw(t) from 0 to T seconds; returns stop() */
  function play(T, draw) { let raf; const s = performance.now(), step = n => { const t = Math.min(T, (n - s) / 1000); draw(t); if (t < T) raf = requestAnimationFrame(step); }; raf = requestAnimationFrame(step); return () => cancelAnimationFrame(raf); }

  // ============ two bodies at rest push each other ============
  K.MOUNT.push = function (n) {
    const VW = 560, Y = 150, C = 280, svg = el('svg', { viewBox: `0 -28 ${VW} 242`, role: 'img', 'aria-label': 'Two bodies at rest push each other apart: equal and opposite momentum' }, n);
    el('rect', { x: 0, y: Y, width: VW, height: 8, fill: COL.bank, opacity: .7 }, svg); el('line', { x1: C, x2: C, y1: Y + 8, y2: Y - 70, stroke: COL.org, 'stroke-width': 2, 'stroke-dasharray': '5 5' }, svg);
    const A = cart(svg, 'A', COL.sky), B = cart(svg, 'B', COL.cur), g = el('g', {}, svg), st = { a: 60, b: 60, J: 90 }, seen = []; let stop = () => {};
    const L = lab(n, slider('a', 'كتلة A', 'mass of A', 20, 200, 20, 60) + slider('b', 'كتلة B', 'mass of B', 20, 200, 20, 60) + slider('J', 'قوة الدفعة J', 'size of the push J', 30, 150, 30, 90), { a: v => v + ' kg', b: v => v + ' kg', J: v => v + ' N s' }, st, () => { stop(); draw(0); },
      `<div class="mk-bar"><button class="mk-pill mk-pill--y" type="button" data-go>▶ ${tr('زُقّ!', 'Push!')}</button></div>`);
    const v = () => [-st.J / st.a, st.J / st.b];
    const tick = tasker(L.box, [
      { text: tr('خلّي الاتنين يبعدوا بنفس السرعة', 'Make both move apart at the same speed'), test: () => st.touched && st.a === st.b },
      { text: tr('خلّي B أسرع من A 3 مرات', 'Make B three times faster than A'), test: () => near(st.a, 3 * st.b) },
      { text: tr('غيّر الدفعة بس: نسبة السرعتين اتغيرت؟', 'Change only the push: does the ratio of speeds change?'), test: () => seen.some(x => seen.some(y => x.a === y.a && x.b === y.b && x.J !== y.J)) }]);
    L.ui.querySelector('[data-go]').onclick = () => { stop(); stop = play(1.8, draw); };
    function draw(t) {
      g.innerHTML = ''; A.size(st.a, .2); B.size(st.b, .2); const [u, w] = v(), k = 34; A.at(C - A.W / 2 - 1 + u * t * k, Y); B.at(C + B.W / 2 + 1 + w * t * k, Y);
      const l = x => 14 + Math.abs(x) * 17, top = 60; arrow(svg, g, [C - 14, top], [C - 14 - l(u), top], COL.sky, 4.5); arrow(svg, g, [C + 14, top], [C + 14 + l(w), top], COL.cur, 4.5);
      label(g, C - 14 - l(u) / 2, top - 18, f(Math.abs(u), MS), COL.sky, 14); label(g, C + 14 + l(w) / 2, top - 18, f(w, MS), COL.cur, 14);
      const p = st.J * .9, y = 190; arrow(svg, g, [C - 4, y], [C - 4 - p, y], COL.yel, 5); arrow(svg, g, [C + 4, y], [C + 4 + p, y], COL.yel, 5); label(g, C - 24 - p, y, 'p', COL.yel, 17); label(g, C + 24 + p, y, 'p', COL.yel, 17);
      if (st.touched && !t) seen.push({ a: st.a, b: st.b, J: st.J });
      L.read.innerHTML = `${sub('p', 'A')} = <b>−${st.J}</b> · ${sub('p', 'B')} = <b>+${st.J}</b> · Σp = <b>0</b><br>${sub('v', 'A')} = <b>${f(u, MS)}</b> · ${sub('v', 'B')} = <b>+${f(w, MS)}</b>`; tick();
    }
    L.show();
  };

  // ============ head-on collision ============
  K.MOUNT.collide = function (n) {
    const isE = n.dataset.mode === 'e', VW = 560, Y = 128, C = 280, VH = isE ? 272 : 220, svg = el('svg', { viewBox: `0 -24 ${VW} ${VH + 24}`, role: 'img', 'aria-label': 'Head-on collision of two carts with momentum before and after' }, n);
    el('rect', { x: 0, y: Y, width: VW, height: 7, fill: COL.bank, opacity: .7 }, svg);
    const A = cart(svg, 'A', COL.sky), B = cart(svg, 'B', COL.cur), g = el('g', {}, svg), st = { a: 2, u: 4, b: 2, w: -2, e: isE ? .5 : 0 }; let stop = () => {};
    const L = lab(n, slider('a', 'كتلة A', 'mass of A', 1, 4, .5, 2) + slider('u', 'سرعة A', 'velocity of A', 1, 6, 1, 4) + slider('b', 'كتلة B', 'mass of B', 1, 4, .5, 2) + slider('w', 'سرعة B', 'velocity of B', -6, 3, 1, -2) + (isE ? slider('e', 'معامل الارتداد e', 'coefficient of restitution e', 0, 1, .25, .5) : ''),
      { a: v => v.toFixed(1) + ' kg', b: v => v.toFixed(1) + ' kg', u: v => '+' + v + ' m s⁻¹', w: v => (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v) + ' m s⁻¹', e: v => v.toFixed(2) }, st, () => { stop(); draw(0); },
      `<div class="mk-bar"><button class="mk-pill mk-pill--y" type="button" data-go>▶ ${tr('صادمهم', 'Collide')}</button></div>`);
    const r = () => M.collide(st.a, st.u, st.b, st.w, st.e), hit = () => st.u > st.w;
    const tick = tasker(L.box, isE ? [
      { text: tr('اعمل تصادم ما يضيعش فيه ولا جول', 'Make a collision that loses no kinetic energy'), test: () => hit() && st.e === 1 },
      { text: tr('A يقف تمامًا وB ياخد سرعته (وB كان ساكن)', 'A stops dead and B takes its velocity (B was at rest)'), test: () => st.w === 0 && st.e === 1 && st.a === st.b },
      { text: tr('ضيّع طاقة الحركة كلها', 'Lose all of the kinetic energy'), test: () => hit() && near(r().k1, 0) }] : [
      { text: tr('الاتنين يقفوا مكانهم بعد التصادم', 'Both stop dead after the collision'), test: () => near(r().p, 0) },
      { text: tr('B ساكن، ويمشوا مع بعض بنص سرعة A', 'B at rest, and they move off at half the speed of A'), test: () => st.w === 0 && st.a === st.b },
      { text: tr('خلّيهم يمشوا مع بعض ناحية الشمال', 'Make them move off together to the left'), test: () => r().vA < -.01 }]);
    L.ui.querySelector('[data-go]').onclick = () => { if (!hit()) return; stop(); stop = play(2.6, draw); };
    function draw(t) {
      g.innerHTML = ''; A.size(st.a, 9); B.size(st.b, 9); const q = r(), T = 1.1, k = 30, after = t > T, d = t - T, m0 = C + (A.W - B.W) / 2, vA = after ? q.vA : st.u, vB = after ? q.vB : st.w;
      const go = hit(), xa = go ? Math.max(-80, Math.min(VW + 80, m0 - A.W / 2 + vA * d * k)) : 140, xb = go ? Math.max(-80, Math.min(VW + 80, m0 + B.W / 2 + vB * d * k)) : 330; A.at(xa, Y); B.at(xb, Y);
      [[xa, vA, COL.sky, A.H], [xb, vB, COL.cur, B.H]].forEach(([x, v, c, H]) => { const y = Y - H - 24; if (Math.abs(v) > .01) arrow(svg, g, [x - Math.sign(v) * 12, y], [x + Math.sign(v) * (4 + Math.abs(v) * 8), y], c, 4); label(g, x, y - 17, f(v, '', 1).trim(), c, 14); });
      if (!go) { L.read.innerHTML = tr('A مش هتلحق B: زوّد سرعة A أو قلّل سرعة B', 'A never catches B: speed up A or slow down B'); return; }
      // momentum, head to tail: before and after end at the same place
      const z = 280, s = Math.min(14, 200 / Math.max(st.a * st.u + Math.abs(st.b * st.w), Math.abs(st.a * q.vA) + Math.abs(st.b * q.vB))), row = (y, pa, pb, ar, en) => {
        bi(g, 4, y + 5, ar, en, COL.ink, 13, 'start'); if (Math.abs(pa) > .01) arrow(svg, g, [z, y - 5], [z + pa * s, y - 5], COL.sky, 4.5); if (Math.abs(pb) > .01) arrow(svg, g, [z + pa * s, y + 5], [z + (pa + pb) * s, y + 5], COL.cur, 4.5); };
      el('line', { x1: z, x2: z, y1: 150, y2: 216, stroke: COL.ink, 'stroke-width': 1.5, 'stroke-dasharray': '4 4' }, g); el('line', { x1: z + q.p * s, x2: z + q.p * s, y1: 150, y2: 216, stroke: COL.yel, 'stroke-width': 2.5 }, g);
      row(166, st.a * st.u, st.b * st.w, 'p قبل', 'p before'); row(200, st.a * q.vA, st.b * q.vB, 'p بعد', 'p after');
      if (isE) {
        const X = 92, F = 440, k1 = q.k0 ? q.k1 / q.k0 * F : 0; bi(g, 4, 238, 'Eₖ قبل', 'Eₖ before', COL.ink, 13, 'start'); bi(g, 4, 262, 'Eₖ بعد', 'Eₖ after', COL.ink, 13, 'start');
        el('rect', { x: X, y: 226, width: F, height: 18, rx: 3, fill: COL.mint }, g); el('rect', { x: X, y: 250, width: k1, height: 18, rx: 3, fill: COL.mint }, g); if (F - k1 > 1) el('rect', { x: X + k1, y: 250, width: F - k1, height: 18, rx: 3, fill: 'none', stroke: COL.org, 'stroke-width': 2, 'stroke-dasharray': '5 4' }, g);
      }
      const sg = (v, u) => (v > .004 ? '+' : '') + f(v, u, 1);
      L.read.innerHTML = isE ? `Σp = <b>${sg(q.p2, '')}</b> ✓ · ${sub('v′', 'A')} = <b>${f(q.vA, '')}</b> · ${sub('v′', 'B')} = <b>${f(q.vB, MS)}</b><br>${sub('E', 'k')}: <b>${f(q.k0, 'J', 1)}</b> → <b>${f(q.k1, 'J', 1)}</b> · ${tr('المفقود', 'lost')} <b>${f(q.lost, 'J', 1)}</b>`
        : `Σp = <b>${sg(q.p, '')}</b> = <b>${sg(q.p2, 'kg m s⁻¹')}</b> ✓<br>v′ = Σp / (${sub('m', 'A')} + ${sub('m', 'B')}) = <b>${f(q.vA, MS)}</b>`;
      tick();
    }
    L.show();
  };

  // ============ two dimensions ============
  K.MOUNT.glance = function (n) {
    const VW = 560, VH = 250, O = [170, 125], svg = el('svg', { viewBox: `0 0 ${VW} ${VH}`, role: 'img', 'aria-label': 'Glancing collision: the momentum triangle closes on the original momentum' }, n), g = el('g', {}, svg), st = { m: 1, a: 60, b: 30 };
    const L = lab(n, slider('m', 'كتلة B', 'mass of B', 1, 4, .5, 1) + slider('a', 'زاوية A لفوق', 'angle of A above', 15, 75, 15, 60) + slider('b', 'زاوية B لتحت', 'angle of B below', 15, 75, 15, 30), { m: v => v.toFixed(1) + ' kg', a: v => v + '°', b: v => v + '°' }, st, draw);
    const r = () => { const q = M.split2d(4, st.a, st.b); return Object.assign(q, { vA: q.pA, vB: q.pB / st.m, k: M.ke(1, q.pA) + M.ke(st.m, q.pB / st.m) }); }, bad = () => r().k > 8.001;
    const tick = tasker(L.box, [
      { text: tr('اعمل مسألة ص 50: B كتلتها 2.0 kg والزاويتين 45°', 'Set up p. 50: B is 2.0 kg and both angles are 45°'), test: () => st.m === 2 && st.a === 45 && st.b === 45 },
      { text: tr('خلّي المسارين بعد التصادم متعامدين بزاويتين مختلفتين', 'Make the two paths perpendicular with different angles'), test: () => st.touched && st.a + st.b === 90 && st.a !== st.b },
      { text: tr('لاقي حالة مستحيلة: محتاجة طاقة أكتر من اللي داخلة', 'Find an impossible case: it needs more energy than went in'), test: bad }]);
    function draw() {
      g.innerHTML = ''; const q = r(), at = (o, l, d) => [o[0] + l * Math.cos(d * M.RAD), o[1] - l * Math.sin(d * M.RAD)];
      el('line', { x1: 8, x2: 330, y1: O[1], y2: O[1], stroke: COL.ink, 'stroke-width': 1.5, 'stroke-dasharray': '5 6', opacity: .5 }, g);
      el('circle', { cx: 24, cy: O[1], r: 13, fill: COL.sky }, g); arrow(svg, g, [42, O[1]], [130, O[1]], COL.sky, 4.5); label(g, 84, O[1] - 18, '4.0 m s⁻¹', COL.sky, 14);
      const k = Math.min(26, 78 / Math.max(q.vA, q.vB)), A = at(O, 24 + q.vA * k, st.a), B = at(O, 24 + q.vB * k, -st.b); arrow(svg, g, at(O, 20, st.a), A, COL.sky, 4.5); arrow(svg, g, at(O, 20, -st.b), B, COL.cur, 4.5); el('circle', { cx: O[0], cy: O[1], r: 11 + st.m * 2, fill: COL.cur }, g);
      const la = at(O, 40 + q.vA * k, st.a), lb = at(O, 40 + q.vB * k, -st.b); label(g, la[0], la[1], 'A', COL.sky, 17); label(g, lb[0], lb[1], 'B', COL.cur, 17);
      // momentum triangle: pA then pB ends at the tip of the original p
      const s = Math.min(38, 84 / (q.pA * Math.sin(st.a * M.RAD)), 180 / Math.max(4, q.pA * Math.cos(st.a * M.RAD))), P = [360, 175], E = [P[0] + 4 * s, P[1]], Q = at(P, q.pA * s, st.a);
      arrow(svg, g, P, E, COL.yel, 5); arrow(svg, g, P, Q, COL.sky, 4); arrow(svg, g, Q, E, COL.cur, 4); label(g, (P[0] + E[0]) / 2, P[1] + 20, 'Σp = 4.0', COL.yel, 15);
      L.read.innerHTML = `${sub('v′', 'A')} = <b>${f(q.vA, MS)}</b> · ${sub('v′', 'B')} = <b>${f(q.vB, MS)}</b><br>y: ${f(q.pA * Math.sin(st.a * M.RAD), '')} − ${f(q.pB * Math.sin(st.b * M.RAD), '')} = <b>0</b>` + (bad() ? `<br>✗ ${tr('مستحيلة، الطاقة زادت', 'Impossible, energy grew')} <b>8.0 J → ${f(q.k, 'J', 1)}</b>` : '');
      L.read.classList.toggle('is-bad', bad()); tick();
    }
    L.show();
  };
})();
