/* Comnt Mechanics Kit · oscillations (lessons 2-1 and 2-2). Needs mech-statics.js (lab helpers).
 *   <div data-mk="twang"></div>                       ruler clamped at the desk edge: time 1 or 10 oscillations (book p.81)
 *   <div data-mk="shm"></div>                         mass on a spring with a live x–t graph; stop it at an end or at O
 *   <div data-mk="shmE"></div>                        energy bars at any position x
 *   <div data-mk="coinbag"></div>                     bag of coins on a spring: more coins / a bigger pull (book p.87)
 *   <div data-mk="twosprings"></div>                  the same mass and spring on a table and hanging, on the Earth or the Moon
 *   <div data-mk="release"></div>                     let the mass go from the natural length: O at x₀, lowest point at 2x₀ */
(function () {
  'use strict';
  const M = window.ComntMech, K = window.MechKit, { el, arrow, label, tr, COL, slider, tasker, lab } = K;
  const f = (v, u, d = 2) => M.fmt(v, u, d), near = (a, b, t = 1e-6) => Math.abs(a - b) < t, sb = (b, s) => `${b}<sub>${s}</sub>`, CREAM = '#FFFBF3';
  const S1 = s => `<tspan font-size="11" dy="4">${s}</tspan>`;
  function loop(node, draw) { let last = 0; const step = t => { if (!node.isConnected) return; if (node.getClientRects().length) draw(Math.min(.05, (t - last) / 1000 || 0)); last = t; requestAnimationFrame(step); }; requestAnimationFrame(step); }
  /** a coil from p to q (screen points) */
  function coil(g, p, q, turns = 9, w = 9) {
    const L = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1, ux = (q[0] - p[0]) / L, uy = (q[1] - p[1]) / L, a = [p], N = turns * 2;
    for (let i = 0; i <= N; i++) { const t = .08 + .84 * i / N, k = i === 0 || i === N ? 0 : i % 2 ? w : -w; a.push([p[0] + ux * L * t - uy * k, p[1] + uy * L * t + ux * k]); }
    a.push(q); el('polyline', { points: a.map(v => v.map(x => x.toFixed(1)).join(',')).join(' '), fill: 'none', stroke: CREAM, 'stroke-width': 2.5, 'stroke-linejoin': 'round' }, g);
  }
  const dash = (g, x1, y1, x2, y2, c = COL.ink) => el('line', { x1, y1, x2, y2, stroke: c, 'stroke-width': 1.5, 'stroke-dasharray': '5 5', opacity: .85 }, g);
  const pill = (k, ar, en, y) => `<button class="mk-pill${y ? ' mk-pill--y' : ''}" type="button" data-b="${k}">${tr(ar, en)}</button>`;
  const quiet = L => { L.read.setAttribute('aria-live', 'off'); L.read.style.fontVariantNumeric = 'tabular-nums'; };
  const pairIn = seen => t => seen.some(a => seen.some(b => t(a, b)));

  /** a hand-held stopwatch: N oscillations, with a human reaction error of up to ±0.15 s */
  function stopwatch(L, period, onDone) {
    const w = { n: 0, t: 0, res: null };
    L.ui.querySelectorAll('[data-n]').forEach(b => b.onclick = () => { w.n = +b.dataset.n; w.t = 0; w.res = null; L.ui.querySelectorAll('[data-n]').forEach(x => x.classList.toggle('is-on', x === b)); });
    w.tick = dt => { if (!w.n) return false; w.t += dt; if (w.t >= w.n * period()) { const e = (Math.random() < .5 ? -1 : 1) * (.08 + .07 * Math.random()), t = w.n * period() + e; w.res = { n: w.n, t, T: t / w.n }; w.n = 0; L.ui.querySelectorAll('[data-n]').forEach(x => x.classList.remove('is-on')); onDone(w.res); } return true; };
    w.html = () => w.n ? `${tr('بيعدّ', 'counting')} <b>${Math.min(w.n, Math.floor(w.t / period()) + 1)} / ${w.n}</b> · <b>${f(w.t, 's')}</b>` : w.res ? `t = <b>${f(w.res.t, 's')}</b> · T = t / ${w.res.n} = <b>${f(w.res.T, 's')}</b><br>${w.res.n === 1 ? tr(`غلطة إيدك كلها دخلت في T (الحقيقي ${f(period(), 's')})`, `All of your reaction error is in T (true value ${f(period(), 's')})`) : tr(`غلطة إيدك اتقسمت على ${w.res.n} (الحقيقي ${f(period(), 's')})`, `Your reaction error is divided by ${w.res.n} (true value ${f(period(), 's')})`)}` : tr('دوس على زرار من الاتنين وعِد مع الساعة', 'Press one of the buttons and count with the watch');
    w.reset = () => { w.n = 0; w.res = null; L.ui.querySelectorAll('[data-n]').forEach(x => x.classList.remove('is-on')); };
    return w;
  }
  const watchBar = `<div class="mk-bar"><button class="mk-pill" type="button" data-n="1">${tr('قيس هزّة واحدة', 'Time 1 oscillation')}</button><button class="mk-pill mk-pill--y" type="button" data-n="10">${tr('قيس 10 هزّات', 'Time 10 oscillations')}</button></div>`;

  K.osc = { loop, dash, pill, quiet, pairIn, stopwatch, watchBar };                          // used by mech-pend.js and mech-wave.js

  // ============ ruler at the edge of the desk ============
  K.MOUNT.twang = function (n) {
    const X0 = 170, Y0 = 118, S = 13.5, svg = el('svg', { viewBox: '0 0 560 214', role: 'img', 'aria-label': 'Ruler clamped at the edge of a desk with an eraser taped to its free end, vibrating up and down' }, n);
    el('rect', { x: 0, y: Y0 + 6, width: X0, height: 90, fill: COL.org, opacity: .55 }, svg); el('rect', { x: X0 - 70, y: Y0 - 30, width: 62, height: 25, rx: 5, fill: COL.bank }, svg);
    const g = el('g', {}, svg), st = { L: 20, t: 0, got: [] }, T = () => M.rulerT(st.L / 100);
    const L = lab(n, slider('L', 'الطول الحر L', 'free length L', 12, 24, 1, 20), { L: v => v + ' cm' }, st, () => { w.reset(); read(); }, watchBar);
    const w = stopwatch(L, T, r => { st.got.push({ L: st.L, n: r.n }); st.t = 0; read(); }), has = (len, k) => st.got.some(q => q.L === len && q.n === k); quiet(L);
    const tick = tasker(L.box, [
      { text: tr('عند 20 cm: قيس هزّة واحدة، وبعدين 10. أنهي أدق؟', 'At 20 cm time 1 oscillation, then 10. Which is more accurate?'), test: () => has(20, 1) && has(20, 10) },
      { text: tr('قصّر الطول الحر لـ 12 cm وقيس 10 هزّات', 'Shorten the free length to 12 cm and time 10'), test: () => has(12, 10) }]);
    function read() { L.read.innerHTML = w.html(); tick(); }
    function draw(dt) {
      const on = w.tick(dt); if (on) read(); st.t += dt; g.innerHTML = '';
      const len = st.L * S, y = 34 * Math.cos(2 * Math.PI * st.t / T()), P = u => [X0 + len * u, Y0 + y * (3 * u * u - u * u * u) / 2], pts = []; for (let i = 0; i <= 20; i++) pts.push(P(i / 20).map(v => v.toFixed(1)).join(','));
      dash(g, X0, Y0, X0 + len + 24, Y0); label(g, X0 + len + 36, Y0, 'O', COL.ink, 16);
      el('polyline', { points: `${X0 - 78},${Y0} ` + pts.join(' '), fill: 'none', stroke: COL.sky, 'stroke-width': 9, 'stroke-linejoin': 'round' }, g);
      const tip = P(1); el('rect', { x: tip[0] - 15, y: tip[1] - 11, width: 26, height: 22, rx: 4, fill: CREAM, stroke: COL.navy, 'stroke-width': 2.5 }, g);
      if (Math.abs(y) > 9) { arrow(svg, g, [tip[0] + 22, tip[1]], [tip[0] + 22, tip[1] - Math.sign(y) * (10 + Math.abs(y) * .9)], COL.cur, 5); }
      el('line', { x1: X0, x2: X0 + len, y1: 196, y2: 196, stroke: COL.yel, 'stroke-width': 2.5 }, g); [X0, X0 + len].forEach(x => el('line', { x1: x, x2: x, y1: 189, y2: 203, stroke: COL.yel, 'stroke-width': 2.5 }, g)); label(g, X0 + len / 2, 180, `L = ${st.L} cm`, COL.yel, 16);
    }
    L.show(); loop(n, draw);
  };

  // ============ mass on a spring with a live graph ============
  K.MOUNT.shm = function (n) {
    const O = 250, Y = 78, S = 620, GY = 208, G0 = 60, G1 = 540, svg = el('svg', { viewBox: '0 0 560 286', role: 'img', 'aria-label': 'Mass on a horizontal spring with force and velocity arrows, and its displacement-time graph' }, n);
    el('rect', { x: 14, y: 42, width: 12, height: 62, fill: COL.org, opacity: .85 }, svg); el('rect', { x: 14, y: 100, width: 420, height: 6, fill: COL.bank }, svg); dash(svg, O, 26, O, 112); label(svg, O, 120, 'O', COL.ink, 16);
    const g = el('g', {}, svg), st = { m: .3, k: 30, A: .1, t: 0, stop: null, ends: 0, seen: [] }, q = () => M.shm({ ...st, phi: Math.PI / 2 });
    const L = lab(n, slider('m', 'الكتلة m', 'mass m', .1, 1.2, .1, .3) + slider('k', 'ثابت الزنبرك k', 'spring constant k', 10, 80, 10, 30) + slider('A', 'السعة A', 'amplitude A', .04, .16, .02, .1), { m: v => v.toFixed(1) + ' kg', k: v => v + ' N/m', A: v => v.toFixed(2) + ' m' }, st, () => { if (st.touched || !st.seen.length) st.seen.push({ m: st.m, k: st.k, A: st.A }); read(); },
      `<div class="mk-bar">${pill('run', 'شغّل', 'Run', 1)}${pill('end', 'وقّفها عند الطرف', 'Stop at an end')}${pill('mid', 'وقّفها عند O', 'Stop at O')}</div>`), pair = pairIn(st.seen); quiet(L);
    const tick = tasker(L.box, [
      { text: tr('وقّفها عند الطرف وبعدين عند O: مين صفر كل مرة، v ولا a؟', 'Stop it at an end, then at O: which is zero each time, v or a?'), test: () => st.ends === 3 },
      { text: tr('ضاعف T بتغيير الكتلة بس', 'Double T by changing only the mass'), test: () => pair((a, b) => a.k === b.k && near(b.m, 4 * a.m)) },
      { text: tr('كبّر السعة بس: T اتغيّر؟', 'Increase only the amplitude: does T change?'), test: () => pair((a, b) => a.k === b.k && a.m === b.m && b.A > a.A + .01) }]);
    L.ui.querySelectorAll('[data-b]').forEach(b => b.onclick = () => { const T = q().T; if (b.dataset.b === 'run') st.stop = null; else { st.stop = b.dataset.b; st.t = (Math.floor(st.t / T) + (st.stop === 'end' ? 0 : .25)) * T; st.ends |= st.stop === 'end' ? 1 : 2; } read(); });
    function read() {
      const c = q(), s = c.at(st.t), z = v => near(v, 0, .004) ? 0 : v; L.ui.querySelectorAll('[data-b]').forEach(b => b.classList.toggle('is-on', (st.stop || 'run') === b.dataset.b));
      L.read.innerHTML = `T = 2π √(m / k) = <b>${f(c.T, 's')}</b> · ω = <b>${f(c.w, 'rad s⁻¹', 1)}</b><br>x = <b>${f(z(s.x), 'm')}</b> · v = <b>${f(z(s.v), 'm s⁻¹')}</b> · a = <b>${f(z(s.a), 'm s⁻²', 1)}</b>`; tick();
    }
    let acc = 0;
    function draw(dt) {
      const c = q(); if (!st.stop) { st.t += dt * .6; acc += dt; if (acc > .12) { acc = 0; read(); } }
      const s = c.at(st.t), x = O + s.x * S, b = 15 + st.m * 9; g.innerHTML = '';
      coil(g, [26, Y], [x - b, Y], 11, 9); el('rect', { x: x - b, y: 100 - 2 * b, width: 2 * b, height: 2 * b, rx: 4, fill: COL.sky, stroke: COL.navy, 'stroke-width': 2.5 }, g);
      const fl = s.x / st.A * 62, vl = s.v / c.vmax * 62;
      if (Math.abs(fl) > 7) { arrow(svg, g, [x, Y], [x - fl, Y], COL.cur, 5); label(g, x - fl - Math.sign(fl) * 13, Y, 'F', COL.cur, 16); }
      if (Math.abs(vl) > 7) { arrow(svg, g, [x, 28], [x + vl, 28], COL.mint, 4.5); label(g, x + vl + Math.sign(vl) * 13, 28, 'v', COL.mint, 16); }
      el('line', { x1: G0, x2: G1, y1: GY, y2: GY, stroke: COL.ink, 'stroke-width': 1.5 }, g); el('line', { x1: G0, x2: G0, y1: GY - 66, y2: GY + 66, stroke: COL.ink, 'stroke-width': 1.5 }, g); label(g, G0 - 14, GY - 60, 'x', COL.ink, 16); label(g, G1 + 8, GY + 14, 't', COL.ink, 16);
      const W = 3, PX = (G1 - G0) / W, h = 330, t0 = Math.max(0, st.t - W * .72), pts = []; for (let i = 0; i <= 200; i++) { const t = t0 + (st.t - t0) * i / 200; pts.push(`${(G0 + (t - t0) * PX).toFixed(1)},${(GY - c.at(t).x * h).toFixed(1)}`); }
      [1, -1].forEach(k => { dash(g, G0, GY - k * st.A * h, G1, GY - k * st.A * h, COL.yel); label(g, G0 - 20, GY - k * st.A * h + (k > 0 && st.A > .13 ? 12 : 0), k > 0 ? '+A' : '−A', COL.yel, 14); });
      el('polyline', { points: pts.join(' '), fill: 'none', stroke: COL.sky, 'stroke-width': 3 }, g); el('circle', { cx: G0 + (st.t - t0) * PX, cy: GY - s.x * h, r: 6, fill: COL.sky, stroke: COL.navy, 'stroke-width': 2 }, g);
      const kT = Math.ceil(t0 / c.T) * c.T, x1 = G0 + (kT - t0) * PX, x2 = x1 + c.T * PX; if (x2 <= G0 + (st.t - t0) * PX + 1) { const y = GY + 64; el('line', { x1, x2, y1: y, y2: y, stroke: COL.org, 'stroke-width': 2.5 }, g); [x1, x2].forEach(v => el('line', { x1: v, x2: v, y1: y - 6, y2: y + 6, stroke: COL.org, 'stroke-width': 2.5 }, g)); label(g, (x1 + x2) / 2, y - 1, 'T', COL.org, 15); }
    }
    L.show(); loop(n, draw);
  };

  // ============ energy at any position ============
  K.MOUNT.shmE = function (n) {
    const O = 215, Y = 62, svg = el('svg', { viewBox: '0 0 560 262', role: 'img', 'aria-label': 'Mass on a spring with bars for elastic potential energy, kinetic energy and their constant total' }, n);
    el('rect', { x: 14, y: 26, width: 12, height: 62, fill: COL.org, opacity: .85 }, svg); el('rect', { x: 14, y: 84, width: 370, height: 6, fill: COL.bank }, svg); dash(svg, O, 18, O, 94);
    const g = el('g', {}, svg), st = { k: 30, A: .1, x: 10 }, m = .3;
    const L = lab(n, slider('x', 'مكان الكتلة x / A', 'position x / A', -10, 10, 1, 10) + slider('k', 'ثابت الزنبرك k', 'spring constant k', 10, 80, 10, 30) + slider('A', 'السعة A', 'amplitude A', .04, .16, .02, .1), { x: v => (v / 10).toFixed(1).replace('-', '−') + ' A', k: v => v + ' N/m', A: v => v.toFixed(2) + ' m' }, st, draw);
    let z = 0; const tick = tasker(L.box, [
      { text: tr('حطها عند الطرف وبعدين عند O: الطاقة راحت فين؟', 'Put it at an end, then at O: where did the energy go?'), test: () => z === 3 },
      { text: tr('لاقي المكان اللي طاقة الحركة فيه قد طاقة الوضع تقريبًا', 'Find where the kinetic and potential energies are about equal'), test: () => Math.abs(st.x) === 7 },
      { text: tr('ضاعف السعة: الطاقة الكلية بقت كام ضعف؟', 'Double the amplitude: how many times larger is the total?'), test: () => near(st.A, .08) || near(st.A, .16) ? st.half : false }]);
    function draw() {
      if (Math.abs(st.x) === 10 && st.touched) z |= 1; if (st.x === 0) z |= 2; (st.sA = st.sA || new Set()).add(st.A.toFixed(2)); st.half = (st.sA.has('0.04') && st.sA.has('0.08')) || (st.sA.has('0.08') && st.sA.has('0.16'));
      const x = st.x / 10 * st.A, E = .5 * st.k * st.A ** 2, pe = .5 * st.k * x * x, ke = E - pe, X = O + x * 800; g.innerHTML = '';
      coil(g, [26, Y], [X - 19, Y], 11, 9); el('rect', { x: X - 19, y: 46, width: 38, height: 38, rx: 4, fill: COL.sky, stroke: COL.navy, 'stroke-width': 2.5 }, g); label(g, O, 104, 'O', COL.ink, 15); [1, -1].forEach(k => label(g, O + k * st.A * 800, 104, k > 0 ? '+A' : '−A', COL.yel, 14));
      const B = (y, v, c, t) => { label(g, 44, y, t, c, 15); el('rect', { x: 84, y: y - 13, width: 400, height: 26, rx: 5, fill: c, opacity: .14 }, g); el('rect', { x: 84, y: y - 13, width: Math.max(0, 400 * v / E), height: 26, rx: 5, fill: c }, g); label(g, 523, y, Math.round(100 * v / E) + '%', c, 15); };
      B(140, pe, COL.sky, 'PE'); B(178, ke, COL.mint, 'KE'); label(g, 44, 222, 'E', CREAM, 16);
      el('rect', { x: 84, y: 209, width: 400 * pe / E, height: 26, fill: COL.sky }, g); el('rect', { x: 84 + 400 * pe / E, y: 209, width: 400 * ke / E, height: 26, fill: COL.mint }, g); label(g, 523, 222, '100%', CREAM, 15);
      const J = v => f(v, 'J', 3); L.read.innerHTML = `½ k x² = <b>${J(pe)}</b> · ½ m v² = <b>${J(ke)}</b><br>E = ½ k A² = <b>${J(E)}</b> · v = <b>${f(Math.sqrt(2 * ke / m), 'm s⁻¹')}</b>`; tick();
    }
    L.show();
  };

  // ============ bag of coins ============
  K.MOUNT.coinbag = function (n) {
    const X = 250, C = 16, S = 560, N0 = 62, k = 8, svg = el('svg', { viewBox: '0 0 560 278', role: 'img', 'aria-label': 'Bag of coins hanging from a spring, oscillating up and down' }, n);
    el('rect', { x: X - 70, y: C - 10, width: 140, height: 10, fill: COL.org, opacity: .85 }, svg);
    const g = el('g', {}, svg), st = { c: 4, A: .02, t: 0, got: [] }, q = () => M.shm({ m: st.c * .01, k, A: st.A, phi: Math.PI / 2 }), T = () => q().T;
    const L = lab(n, slider('c', 'عدد العملات', 'number of coins', 2, 16, 1, 4) + slider('A', 'الشدّة لتحت A', 'pull down A', .02, .06, .02, .02), { c: v => v + ' × 10 g', A: v => Math.round(v * 100) + ' cm' }, st, () => { w.reset(); read(); }, watchBar);
    const w = stopwatch(L, T, r => { st.got.push({ c: st.c, A: st.A, n: r.n }); st.t = 0; read(); }), pair = pairIn(st.got); quiet(L);
    const tick = tasker(L.box, [
      { text: tr('قيس 10 هزّات، كبّر الشدّة بس، وقيس تاني', 'Time 10, change only the pull, and time 10 again'), test: () => pair((a, b) => a.n === 10 && b.n === 10 && a.c === b.c && b.A > a.A + .01) },
      { text: tr('ضاعف T بالعملات بس، وأكّدها بالساعة', 'Double T using only coins, and confirm it with the watch'), test: () => pair((a, b) => a.n === 10 && b.n === 10 && b.c === 4 * a.c) }]);
    function read() { L.read.innerHTML = w.html(); tick(); }
    function draw(dt) {
      if (w.tick(dt)) read(); st.t += dt; const x0 = st.c * .01 * M.G / k, y0 = C + N0 + x0 * S, y = y0 + q().at(st.t).x * S, r = 15 + st.c * .7; g.innerHTML = '';
      dash(g, X - 95, y0, X + 95, y0); label(g, X - 110, y0, 'O', COL.ink, 16); [1, -1].forEach(s => { el('line', { x1: X + 62, x2: X + 90, y1: y0 + s * st.A * S, y2: y0 + s * st.A * S, stroke: COL.yel, 'stroke-width': 2 }, g); }); label(g, X + 108, y0 + st.A * S, '+A', COL.yel, 14); label(g, X + 108, y0 - st.A * S - 3, '−A', COL.yel, 14);
      coil(g, [X, C], [X, y], 10, 10); el('path', { d: `M${X} ${y}L${X + r} ${y + 12}Q${X + r + 6} ${y + 12 + r * 1.3} ${X} ${y + 14 + r * 1.3}Q${X - r - 6} ${y + 12 + r * 1.3} ${X - r} ${y + 12}z`, fill: COL.sky, stroke: COL.navy, 'stroke-width': 2.5 }, g);
      const t = el('text', { x: X, y: y + 14 + r * .6, fill: COL.navy, 'font-size': 15, 'font-weight': 800, 'text-anchor': 'middle', 'dominant-baseline': 'middle' }, g); t.textContent = st.c;
    }
    L.show(); loop(n, draw);
  };

  // ============ table and hanging, side by side ============
  K.MOUNT.twosprings = function (n) {
    const S = 480, A = .08, W0 = 262, O = 420, TY = 170, X = 118, C = 18, N0 = 64, svg = el('svg', { viewBox: '0 0 560 286', role: 'img', 'aria-label': 'The same mass and spring on a smooth table and hanging: they reach their equilibrium points together' }, n);
    el('rect', { x: W0 - 12, y: TY - 58, width: 12, height: 62, fill: COL.org, opacity: .85 }, svg); el('rect', { x: W0 - 12, y: TY, width: 246, height: 6, fill: COL.bank }, svg); el('rect', { x: X - 60, y: C - 10, width: 120, height: 10, fill: COL.org, opacity: .85 }, svg);
    const g = el('g', {}, svg), st = { m: .3, k: 20, g: 9.8, t: 0, seen: [] }, q = () => M.shm({ m: st.m, k: st.k, A, phi: Math.PI / 2 });
    const L = lab(n, slider('m', 'الكتلة m', 'mass m', .1, .5, .1, .3) + slider('k', 'ثابت الزنبرك k', 'spring constant k', 20, 50, 10, 20), { m: v => v.toFixed(1) + ' kg', k: v => v + ' N/m' }, st, read, `<div class="mk-bar">${pill('e', 'على الأرض', 'On the Earth', 1)}${pill('m', 'على القمر', 'On the Moon', 1)}</div>`), pair = pairIn(st.seen);
    const tick = tasker(L.box, [
      { text: tr('راقب الاتنين: مين بيوصل O الأول؟ غيّر الكتلة وشوف تاني', 'Watch both: which reaches O first? Change the mass and look again'), test: () => pair((a, b) => a.m !== b.m) },
      { text: tr('روح القمر: إيه اللي اتغيّر، T ولا x₀؟', 'Go to the Moon: which changes, T or x₀?'), test: () => st.g < 2 },
      { text: tr('نزّل x₀ للنص من غير ما تلمس الكتلة ولا g', 'Halve x₀ without touching the mass or g'), test: () => pair((a, b) => a.m === b.m && a.g === b.g && b.k === 2 * a.k) }]);
    L.ui.querySelectorAll('[data-b]').forEach(b => b.onclick = () => { st.g = b.dataset.b === 'e' ? 9.8 : 1.6; st.touched = true; read(); });
    function read() { if (st.touched || !st.seen.length) st.seen.push({ m: st.m, k: st.k, g: st.g }); L.ui.querySelectorAll('[data-b]').forEach(b => b.classList.toggle('is-on', (b.dataset.b === 'e') === (st.g > 5)));
      L.read.innerHTML = `T = 2π √(m / k) = <b>${f(q().T, 's')}</b> ${tr('للاتنين', 'for both')}<br>${sb('x', '0')} = m g / k = ${st.m.toFixed(1)} × ${st.g} / ${st.k} = <b>${f(M.hang(st.m, st.k, st.g).x0, 'm')}</b>`; tick(); }
    function draw(dt) {
      st.t += dt; const x = q().at(st.t).x, b = 12 + st.m * 14, hx = O + x * S, x0 = M.hang(st.m, st.k, st.g).x0, yN = C + N0, y0 = yN + x0 * S, y = y0 + x * S; g.innerHTML = '';
      dash(g, O, TY - 66, O, TY + 14); label(g, O, TY + 24, 'O', COL.ink, 16); coil(g, [W0, TY - b], [hx - b, TY - b], 9, 8); el('rect', { x: hx - b, y: TY - 2 * b, width: 2 * b, height: 2 * b, rx: 4, fill: COL.sky, stroke: COL.navy, 'stroke-width': 2.5 }, g);
      el('line', { x1: X - 66, x2: X + 66, y1: yN, y2: yN, stroke: COL.org, 'stroke-width': 2, 'stroke-dasharray': '3 5' }, g); dash(g, X - 66, y0, X + 78, y0); label(g, X + 90, y0, 'O', COL.ink, 16);
      if (x0 * S > 14) { arrow(svg, g, [X - 52, yN], [X - 52, y0], COL.yel, 3); } label(g, X - 80, (yN + y0) / 2, 'x' + S1('0'), COL.yel, 16);
      coil(g, [X, C], [X, y - b], 9, 8); el('rect', { x: X - b, y: y - b, width: 2 * b, height: 2 * b, rx: 4, fill: COL.sky, stroke: COL.navy, 'stroke-width': 2.5 }, g);
    }
    L.show(); loop(n, draw);
  };

  // ============ released from the natural length ============
  K.MOUNT.release = function (n) {
    const S = 430, X = 200, C = 16, N0 = 52, svg = el('svg', { viewBox: '0 0 560 316', role: 'img', 'aria-label': 'Mass released from the natural length of a hanging spring: equilibrium at x0 and lowest point at 2 x0' }, n);
    el('rect', { x: X - 60, y: C - 10, width: 120, height: 10, fill: COL.org, opacity: .85 }, svg);
    const g = el('g', {}, svg), st = { m: .3, k: 20, t: 0, go: false, seen: [], did: false }, q = () => M.shm({ m: st.m, k: st.k, A: M.hang(st.m, st.k).x0, phi: -Math.PI / 2 });
    const L = lab(n, slider('m', 'الكتلة m', 'mass m', .1, .5, .1, .3) + slider('k', 'ثابت الزنبرك k', 'spring constant k', 20, 50, 10, 20), { m: v => v.toFixed(1) + ' kg', k: v => v + ' N/m' }, st, () => { st.go = false; st.t = 0; if (st.touched || !st.seen.length) st.seen.push({ m: st.m, k: st.k }); read(); }, `<div class="mk-bar">${pill('go', 'سيبها تقع', 'Let it go', 1)}${pill('hold', 'امسكها تاني', 'Hold it again')}</div>`), pair = pairIn(st.seen);
    const tick = tasker(L.box, [
      { text: tr('سيبها: القوة المحصلة صفر فين؟ والسرعة أكبر ما يمكن فين؟', 'Let it go: where is the net force zero? Where is the speed largest?'), test: () => st.did },
      { text: tr('خلّي أقصى استطالة 0.49 m بالظبط', 'Make the largest extension exactly 0.49 m'), test: () => near(st.m / st.k, .025) },
      { text: tr('ضاعف السرعة عند O بتغيير الكتلة بس', 'Double the speed at O by changing only the mass'), test: () => pair((a, b) => a.k === b.k && near(b.m, 4 * a.m)) }]);
    L.ui.querySelector('[data-b="go"]').onclick = () => { st.go = true; st.did = true; read(); }; L.ui.querySelector('[data-b="hold"]').onclick = () => { st.go = false; st.t = 0; read(); };
    function read() { const h = M.hang(st.m, st.k); L.read.innerHTML = `${sb('x', '0')} = m g / k = <b>${f(h.x0, 'm')}</b> = A · 2${sb('x', '0')} = <b>${f(2 * h.x0, 'm')}</b><br>v = A ω = <b>${f(h.vmax, 'm s⁻¹')}</b> ${tr('(عند O)', '(at O)')} · T = <b>${f(h.T, 's')}</b>`; tick(); }
    function draw(dt) {
      if (st.go) st.t += dt * .6; const c = q(), s = c.at(st.t), x0 = c.vmax / c.w, yN = C + N0, y0 = yN + x0 * S, y = y0 + s.x * S, b = 10 + st.m * 12; g.innerHTML = '';
      const row = (yy, t, col) => { dash(g, X - 80, yy, X + 80, yy, col); label(g, X + 92, yy, t, col, 14.5, 'start'); };
      row(yN, L_N(), COL.org); row(y0, `O : x${S1('0')}<tspan dy="-4"> = ${f(x0, 'm')}</tspan>`, COL.ink); row(yN + 2 * x0 * S, `2x${S1('0')}<tspan dy="-4"> = ${f(2 * x0, 'm')}</tspan>`, COL.yel);
      coil(g, [X, C], [X, y - b], 10, 9); el('rect', { x: X - b, y: y - b, width: 2 * b, height: 2 * b, rx: 4, fill: COL.sky, stroke: COL.navy, 'stroke-width': 2.5 }, g);
      const vl = s.v / c.vmax * 42, fl = -s.x / x0 * 42; if (Math.abs(vl) > 6) { arrow(svg, g, [X - 40, y], [X - 40, y + vl], COL.mint, 4.5); label(g, X - 54, y + vl / 2, 'v', COL.mint, 16); }
      if (Math.abs(fl) > 6) { arrow(svg, g, [X + 40, y], [X + 40, y + fl], COL.cur, 4.5); label(g, X + 56, y + fl / 2, 'F', COL.cur, 16); }
    }
    const L_N = () => document.documentElement.dataset.exam === 'en' ? 'natural length' : 'الطول الطبيعي';
    L.show(); loop(n, draw);
  };
})();
