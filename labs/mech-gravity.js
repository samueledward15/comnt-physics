/* Comnt Mechanics Kit · gravitation and orbits (lesson 1-12). Needs mech-statics.js (lab helpers).
 *   <div data-mk="moons"></div>    the book's activity (p.73): T²/r³ for Jupiter's four big moons, then your own moon
 *   <div data-mk="orbit"></div>    ellipse: equal areas in equal times, speed at the nearest and farthest points
 *   <div data-mk="sat"></div>      satellite around the turning Earth: find the orbit that stays above the dish
 *   <div data-mk="gfield"></div>   g against distance; radial field from far away, uniform field near the ground */
(function () {
  'use strict';
  const M = window.ComntMech, K = window.MechKit, { el, h, arrow, label, tr, COL, slider, tasker, lab } = K, E = M.EARTH;
  const f = (v, u, d = 2) => M.fmt(v, u, d), sb = (b, s) => `${b}<sub>${s}</sub>`;
  function loop(node, draw) { let last = 0; const step = t => { if (!node.isConnected) return; if (node.getClientRects().length) draw(Math.min(.05, (t - last) / 1000 || 0)); last = t; requestAnimationFrame(step); }; requestAnimationFrame(step); }
  const at = (o, r, deg) => [o[0] + r * Math.cos(deg * M.RAD), o[1] - r * Math.sin(deg * M.RAD)];
  const ring = (g, o, r, c = COL.ink, w = 1.5) => el('circle', { cx: o[0], cy: o[1], r, fill: 'none', stroke: c, 'stroke-width': w, 'stroke-dasharray': '5 6', opacity: .7 }, g);
  const disc = (g, p, r, c) => el('circle', { cx: p[0], cy: p[1], r, fill: c, stroke: COL.navy, 'stroke-width': 2 }, g);

  // ============ Jupiter's moons ============
  K.MOUNT.moons = function (n) {
    const O = [228, 146], S = 7, MJ = M.centralMass(4.22e8, 1.77 * M.DAY), svg = el('svg', { viewBox: '0 0 560 292', role: 'img', 'aria-label': 'Four moons of Jupiter on their orbits, and a moon you place yourself' }, n), g = el('g', {}, svg);
    const C = [['Io', 'آيو', 4.22, 1.77, COL.yel], ['Europa', 'أوروبا', 6.71, 3.55, '#FFFBF3'], ['Ganymede', 'جانيميد', 10.7, 7.15, COL.org], ['Callisto', 'كاليستو', 18.8, 16.7, COL.sky]], th = [20, 140, 250, 330, 90];
    const st = { r: 14, sel: null }, got = new Set(), q = (r, T) => T * T / r ** 3 * 100;                     // r in 1e8 m, T in days → 1e-26 day²/m³
    const mine = () => M.orbitT(MJ, st.r * 1e8) / M.DAY;
    const L = lab(n, slider('r', 'قمرك: r (10⁸ m)', 'your moon: r (10⁸ m)', 3, 19, .1, 14), { r: v => v.toFixed(1) }, st, () => { if (st.touched) st.sel = 'me'; read(); }, '<div class="mk-bar mk-moons"></div>'), bar = L.ui.querySelector('.mk-moons'); L.ui.prepend(bar);
    const tick = tasker(L.box, [
      { text: tr('دوس على الأقمار الأربعة وقارن الرقم اللي بيطلع', 'Tap all four moons and compare the number'), test: () => got.size === 4 },
      { text: tr('حط قمرك على 4 أمثال بُعد آيو (16.9): الزمن بقى كام ضعف؟', 'Put your moon 4 times as far as Io (16.9): how many times longer is T?'), test: () => st.touched && Math.abs(st.r - 16.9) < .01 }]);
    bar.addEventListener('click', e => { const b = e.target.closest('[data-i]'); if (b) { st.sel = +b.dataset.i; got.add(st.sel); read(); } });
    function read() {
      bar.innerHTML = C.map((c, i) => `<button class="mk-pill${st.sel === i ? ' mk-pill--y' : ''}" type="button" data-i="${i}">${tr(c[1], c[0])}${got.has(i) ? ` · <bdi dir="ltr">${q(c[2], c[3]).toFixed(2)}</bdi>` : ''}</button>`).join('');
      const k = st.sel, r = k === 'me' ? st.r : k == null ? 0 : C[k][2], T = k === 'me' ? mine() : k == null ? 0 : C[k][3];
      L.read.innerHTML = k == null ? tr('دوس على قمر عشان تحسبله <bdi dir="ltr">T² / r³</bdi>', 'Tap a moon to work out T² / r³') : `r = <b>${+r.toFixed(2)} × 10⁸ m</b> · T = <b>${f(T, 'days')}</b><br>T² / r³ = <b>${q(r, T).toFixed(2)} × 10⁻²⁶</b> day² m⁻³`; tick();
    }
    function draw(dt) {
      g.innerHTML = ''; disc(g, O, 15, COL.org); el('line', { x1: O[0] - 14, x2: O[0] + 14, y1: O[1] - 4, y2: O[1] - 4, stroke: '#FFFBF3', 'stroke-width': 3, opacity: .7 }, g);
      [...C.map(c => [c[2], c[3], c[4]]), [st.r, mine(), COL.mint]].forEach(([r, T, c], i) => { const on = st.sel === i || (i === 4 && st.sel === 'me'); if (i === 4 && !st.touched) return; th[i] = (th[i] + 200 / T * dt) % 360; ring(g, O, r * S, on ? c : COL.ink, on ? 3 : 1.5); disc(g, at(O, r * S, th[i]), on ? 9 : 7, c); });
    }
    L.show(); loop(n, draw);
  };

  // ============ Kepler's second law ============
  K.MOUNT.orbit = function (n) {
    const O = [270, 178], svg = el('svg', { viewBox: '0 0 560 300', role: 'img', 'aria-label': 'Planet on an ellipse; two shaded sectors swept in equal times have equal areas' }, n), g = el('g', {}, svg), st = { k: 3, m: 40 };
    const L = lab(n, slider('k', 'أبعد مسافة ÷ أقرب مسافة', 'farthest ÷ nearest distance', 1, 5, .5, 3), { k: v => v.toFixed(1) }, st, () => read());
    const e = () => (st.k - 1) / (st.k + 1);
    const tick = tasker(L.box, [
      { text: tr('خلّي السرعة عند الأبعد نص السرعة عند الأقرب', 'Make the far speed half of the near speed'), test: () => st.touched && st.k === 2 },
      { text: tr('اعمل مذنّب الكتاب: الأبعد 5 أمثال الأقرب', 'Make the comet in the book: farthest is 5 times nearest'), test: () => st.k === 5 },
      { text: tr('خلّي المدار دايرة: السرعة بتتغير؟', 'Make the orbit a circle: does the speed change?'), test: () => st.k === 1 }]);
    function read() { L.read.innerHTML = `${sb('r', '1')} ${sb('v', '1')} = ${sb('r', '2')} ${sb('v', '2')}<br>${sb('r', '2')} / ${sb('r', '1')} = <b>${st.k.toFixed(1)}</b> · ${sb('v', '2')} / ${sb('v', '1')} = 1 / ${st.k.toFixed(1)} = <b>${f(1 / st.k)}</b>`; tick(); }
    function draw(dt) {
      const x = e(), b = Math.sqrt(1 - x * x), a = 106 / b, P = p => [O[0] - x * a + p.x * a, O[1] + p.y * a], sun = P({ x: 0, y: 0 }); st.m = (st.m + 55 * dt) % 360; g.innerHTML = '';
      const sec = (m0, c) => { const q = [sun]; for (let i = 0; i <= 24; i++) q.push(P(M.ellipse(x, m0 - 22.5 + i * 45 / 24))); el('polygon', { points: q.map(v => v.map(z => z.toFixed(1)).join(',')).join(' '), fill: c, opacity: .45 }, g); };
      sec(0, COL.cur); sec(180, COL.mint); el('ellipse', { cx: O[0], cy: O[1], rx: a, ry: 106, fill: 'none', stroke: COL.ink, 'stroke-width': 2 }, g); disc(g, sun, 13, COL.yel);
      const q = M.ellipse(x, st.m), p = P(q); el('line', { x1: sun[0], y1: sun[1], x2: p[0], y2: p[1], stroke: '#FFFBF3', 'stroke-width': 2 }, g); arrow(svg, g, p, [p[0] + q.vx * 42, p[1] + q.vy * 42], COL.yel, 4.5); disc(g, p, 9, COL.sky);
      label(g, O[0] - a - 24, O[1], 'v₁', COL.cur, 17); label(g, O[0] + a + 24, O[1], 'v₂', COL.mint, 17);
    }
    L.show(); loop(n, draw);
  };

  // ============ satellite above a turning Earth ============
  K.MOUNT.sat = function (n) {
    const O = [228, 146], S = 2.7, svg = el('svg', { viewBox: '0 0 560 292', role: 'img', 'aria-label': 'Earth seen from above the north pole with a dish on it and a satellite in orbit, to scale' }, n), g = el('g', {}, svg), st = { r: 20, e: 90, s: 90, seen: [] };
    const L = lab(n, slider('r', 'المدار r (10⁶ m)', 'orbit r (10⁶ m)', 6.8, 50, .2, 20), { r: v => v.toFixed(1) }, st, () => { st.r = Math.round(st.r * 10) / 10; if (st.touched) st.seen.push(st.r); if (still()) st.s = st.e; read(); });
    const T = () => M.orbitT(E.M, st.r * 1e6), still = () => st.r === 42.2;
    const tick = tasker(L.box, [
      { text: tr('انزل لمدار محطة الفضاء: لفة كل ساعة ونص تقريبًا', 'Go down to the space station: one turn in about an hour and a half'), test: () => st.touched && st.r === 6.8 },
      { text: tr('خلّي القمر ثابت فوق الطبق', 'Make the satellite stay above the dish'), test: still },
      { text: tr('4 أمثال نصف قطر المدار: السرعة بقت كام؟', 'Make r 4 times larger: what happens to the speed?'), test: () => st.seen.some(a => st.seen.some(b => Math.abs(b - 4 * a) < .05)) }]);
    function read() { const t = T(); L.read.classList.toggle('is-ok', still()); L.read.innerHTML = `T = <b>${t < 1.08e4 ? f(t / 60, 'min', 0) : f(t / 3600, 'h', 1)}</b> · v = <b>${f(M.orbitV(E.M, st.r * 1e6) / 1000, 'km s⁻¹', 1)}</b><br>` + (still() ? tr('✓ بيلفّ مع الأرض: ثابت فوق الطبق', '✓ It turns with the Earth: fixed above the dish') : t < E.day ? tr('أسرع من لفة الأرض: بيسبق الطبق', 'Faster than the Earth turns: it runs ahead of the dish') : tr('أبطأ من لفة الأرض: بيتأخر عن الطبق', 'Slower than the Earth turns: it falls behind the dish')); tick(); }
    function draw(dt) {
      st.e = (st.e + 45 * dt) % 360; st.s = still() ? st.e : (st.s + 45 * E.day / T() * dt) % 360; g.innerHTML = ''; ring(g, O, 42.2 * S, COL.dim, 2); ring(g, O, st.r * S);
      const far = at(O, 51 * S, st.e), d = at(O, 6.37 * S + 3, st.e); el('line', { x1: O[0], y1: O[1], x2: far[0], y2: far[1], stroke: COL.yel, 'stroke-width': 2, 'stroke-dasharray': '3 6' }, g);
      disc(g, O, 6.37 * S, COL.bank); el('circle', { cx: d[0], cy: d[1], r: 5, fill: COL.yel }, g);
      const p = at(O, st.r * S, st.s), b = el('g', { transform: `translate(${p[0]} ${p[1]}) rotate(${-st.s})` }, g); el('rect', { x: -4, y: -17, width: 8, height: 34, fill: COL.sky, rx: 1 }, b); el('rect', { x: -6, y: -6, width: 12, height: 12, fill: '#FFFBF3', stroke: COL.navy, 'stroke-width': 1.5 }, b);
    }
    L.show(); loop(n, draw);
  };

  // ============ field strength ============
  K.MOUNT.gfield = function (n) {
    const O = [165, 140], R = 40, svg = el('svg', { viewBox: '0 0 560 280', role: 'img', 'aria-label': 'Gravitational field strength against distance from the centre of the Earth' }, n), g = el('g', {}, svg), st = { n: 1, near: false };
    const L = lab(n, slider('n', 'البُعد عن مركز الأرض', 'distance from the centre', 1, 5, .5, 1), { n: v => v === 1 ? 'R' : v.toFixed(1) + ' R' }, st, () => { st.near = false; draw(); }, `<div class="mk-bar"><button class="mk-pill mk-pill--y" type="button" data-z></button></div>`), z = L.ui.querySelector('[data-z]');
    let zoomed = false; z.onclick = () => { st.near = !st.near; zoomed = true; draw(); };
    const G = () => M.field(E.M, (st.near ? 1 : st.n) * E.R), tick = tasker(L.box, [
      { text: tr('خلّي g تبقى ربع قيمتها عند السطح', 'Make g one quarter of its surface value'), test: () => st.n === 2 },
      { text: tr('قرّب من سطح الأرض: خطوط المجال بقت شكلها إيه؟', 'Zoom in to the ground: what do the field lines look like?'), test: () => zoomed }]);
    function draw() {
      g.innerHTML = ''; z.innerHTML = st.near ? tr('ابعد تاني', 'Zoom out') : tr('🔍 قرّب من السطح', '🔍 Zoom in to the ground');
      if (st.near) { el('rect', { x: 0, y: 236, width: 560, height: 44, fill: COL.bank }, g); for (let i = 0; i < 9; i++) arrow(svg, g, [48 + i * 58, 66], [48 + i * 58, 222], COL.sky, 3.5); }
      else {
        for (let i = 0; i < 12; i++) arrow(svg, g, at(O, 128, i * 30 + 15), at(O, 52, i * 30 + 15), COL.sky, 2.5); disc(g, O, R, COL.bank); label(g, O[0], O[1], 'M', '#FFFBF3', 17);
        const p = [O[0] + st.n * R, O[1]], l = 8 + 60 * G() / 9.81; if (st.n > 1) arrow(svg, g, p, [Math.max(O[0] + R + 4, p[0] - l), p[1]], COL.cur, 5); disc(g, p, 8, COL.yel);
        const A = [412, 236], X = v => A[0] + (v - 1) * 32, Y = v => A[1] - v / 9.81 * 118; arrow(svg, g, A, [A[0] + 142, A[1]], COL.ink, 2); arrow(svg, g, A, [A[0], A[1] - 142], COL.ink, 2); label(g, A[0] - 14, A[1] - 132, 'g', COL.yel, 16); label(g, A[0] + 132, A[1] + 18, 'r', COL.ink, 16); label(g, A[0], A[1] + 18, 'R', COL.ink, 14); label(g, X(2), A[1] + 18, '2R', COL.ink, 14);
        const c = []; for (let v = 1; v <= 5; v += .1) c.push(X(v).toFixed(1) + ',' + Y(9.81 / v / v).toFixed(1)); el('polyline', { points: c.join(' '), fill: 'none', stroke: COL.yel, 'stroke-width': 3 }, g); el('circle', { cx: X(st.n), cy: Y(G()), r: 7, fill: COL.cur }, g);
      }
      L.read.innerHTML = st.near ? `g = <b>9.8 N kg⁻¹</b><br>` + tr('خطوط متوازية ومتساوية البُعد: مجال <b>منتظم</b>', 'Parallel, equally spaced lines: a <b>uniform</b> field') : `g = GM / r² = <b>${f(G(), 'N kg⁻¹')}</b><br>` + (st.n === 1 ? tr('على سطح الأرض', 'on the ground') : `= 9.81 / ${st.n.toFixed(1)}² = 9.81 / ${+(st.n ** 2).toFixed(2)}`); tick();
    }
    L.show();
  };
})();
