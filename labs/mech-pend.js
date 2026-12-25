/* Comnt Mechanics Kit · simple pendulum (lesson 2-3). Needs mech-osc.js (stopwatch and loop helpers).
 *   <div data-mk="swings"></div>    three swings let go together: child, heavier brother, longer rope (book p.93)
 *   <div data-mk="pend"></div>      change one thing at a time and time 10 oscillations (book p.94)
 *   <div data-mk="pendF"></div>     weight split into mg sin θ and mg cos θ; how close θ is to sin θ (book p.95)
 *   <div data-mk="pendG"></div>     find g on another planet from T and L */
(function () {
  'use strict';
  const M = window.ComntMech, K = window.MechKit, { el, arrow, label, tr, COL, slider, tasker, lab } = K, { loop, dash, pill, quiet, pairIn, stopwatch, watchBar } = K.osc;
  const f = (v, u, d = 2) => M.fmt(v, u, d), CREAM = '#FFFBF3', near = (a, b) => Math.abs(a - b) < 1e-6;
  const rope = (g, p, q) => el('line', { x1: p[0], y1: p[1], x2: q[0], y2: q[1], stroke: CREAM, 'stroke-width': 2.5 }, g), ball = (g, p, r) => el('circle', { cx: p[0], cy: p[1], r, fill: COL.sky, stroke: COL.navy, 'stroke-width': 2.5 }, g);

  // ============ three swings ============
  K.MOUNT.swings = function (n) {
    const Y = 78, S = 74, D = 18, svg = el('svg', { viewBox: '0 0 560 312', role: 'img', 'aria-label': 'Three swings: a small child, a heavier brother on an equal rope, and a third swing whose rope you choose' }, n);
    el('rect', { x: 20, y: Y - 9, width: 520, height: 9, fill: COL.org, opacity: .85 }, svg); const g = el('g', {}, svg), st = { m: 50, L: 2.6, t: 0, go: false, seen: [] };
    const L = lab(n, slider('m', 'كتلة الأخ الكبير', "brother's mass", 30, 90, 10, 50) + slider('L', 'حبل التالتة', 'third rope', 1.2, 2.6, .1, 2.6), { m: v => v + ' kg', L: v => v.toFixed(1) + ' m' }, st, () => { st.t = 0; st.go = false; read(); }, `<div class="mk-bar">${pill('go', 'سيبهم مع بعض', 'Let them go together', 1)}${pill('hold', 'رجّعهم', 'Hold them again')}</div>`); quiet(L);
    const T = l => M.pendulum({ L: l }).T, long = () => st.seen.filter(s => s.t > 6);
    const tick = tasker(L.box, [
      { text: tr('سيبهم وراقب: مين ماشي مع مين؟', 'Let them go and watch: who swings together?'), test: () => long().length > 0 },
      { text: tr('خلّي الأخ 90 kg وسيبهم تاني: اتأخر عن الصغير؟', 'Make the brother 90 kg and let them go: does he fall behind?'), test: () => long().some(s => s.m === 90) },
      { text: tr('خلّي التلاتة يتمرجحوا مع بعض', 'Make all three swing together'), test: () => long().some(s => near(s.L, 1.6)) }]);
    L.ui.querySelector('[data-b="go"]').onclick = () => { st.t = 0; st.go = true; st.seen.push(st.cur = { m: st.m, L: st.L, t: 0 }); read(); }; L.ui.querySelector('[data-b="hold"]').onclick = () => { st.go = false; st.t = 0; read(); };
    function read() { const c = l => (st.t / T(l)).toFixed(1); L.read.innerHTML = `t = <b>${st.t.toFixed(1)} s</b><br><b style="color:${COL.mint}">${c(1.6)}</b> · <b style="color:${COL.org}">${c(1.6)}</b> · <b style="color:${COL.sky}">${c(st.L)}</b> ${tr('(هزّات)', '(swings)')}`; tick(); }
    let acc = 0;
    function draw(dt) {
      if (st.go) { st.t += dt; st.cur.t = st.t; acc += dt; if (acc > .1) { acc = 0; read(); } } g.innerHTML = '';
      [[105, 1.6, 20, COL.mint], [262, 1.6, st.m, COL.org], [430, st.L, 20, COL.sky]].forEach(([x, l, m, c]) => {
        const a = -D * M.RAD * Math.cos(2 * Math.PI * st.t / T(l)), k = .8 + m / 130, q = [x + l * S * Math.sin(a), Y + l * S * Math.cos(a)], u = el('g', { transform: `translate(${q[0].toFixed(1)} ${q[1].toFixed(1)}) rotate(${(-a * M.DEG).toFixed(1)})` }, g);
        dash(g, x, Y, x, Y + l * S + 26); [-1, 1].forEach(s => el('line', { x1: s * 17, y1: 0, x2: s * 17, y2: -l * S, stroke: CREAM, 'stroke-width': 2 }, u));
        el('rect', { x: -10 * k, y: -30 * k, width: 20 * k, height: 30 * k, rx: 7, fill: c, stroke: COL.navy, 'stroke-width': 2.5 }, u); el('circle', { cx: 0, cy: -39 * k, r: 10 * k, fill: '#F2C9A1', stroke: COL.navy, 'stroke-width': 2.5 }, u);
        el('rect', { x: -22, y: 0, width: 44, height: 7, rx: 3, fill: CREAM, stroke: COL.navy, 'stroke-width': 2 }, u);
      });
      [[105, '20 kg · 1.6 m'], [262, st.m + ' kg · 1.6 m'], [430, '20 kg · ' + st.L.toFixed(1) + ' m']].forEach(([x, t]) => label(g, x, 300, t, COL.yel, 15));
    }
    L.show(); loop(n, draw);
  };

  // ============ one variable at a time ============
  K.MOUNT.pend = function (n) {
    const P = [200, 18], S = 380, svg = el('svg', { viewBox: '0 0 560 286', role: 'img', 'aria-label': 'Pendulum hanging from a table edge: length, bob mass and starting angle can be changed' }, n);
    el('rect', { x: P[0] - 60, y: P[1] - 10, width: 120, height: 10, fill: COL.org, opacity: .85 }, svg); const g = el('g', {}, svg), st = { L: .15, m: 50, d: 5, t: 0, got: [] }, q = () => M.pendulum({ L: st.L, deg: st.d }), T = () => q().Tx;
    const L = lab(n, slider('L', 'طول الخيط L', 'string length L', .15, .6, .05, .15) + slider('m', 'كتلة الثقل', 'bob mass', 50, 200, 50, 50) + slider('d', 'زاوية البداية', 'starting angle', 5, 60, 5, 5), { L: v => v.toFixed(2) + ' m', m: v => v + ' g', d: v => v + '°' }, st, () => { w.reset(); st.t = 0; read(); }, watchBar);
    const w = stopwatch(L, T, r => { if (r.n === 10) st.got.push({ L: st.L, m: st.m, d: st.d }); st.t = 0; read(); }), pair = pairIn(st.got); quiet(L);
    const tick = tasker(L.box, [
      { text: tr('قيس 10 هزّات، خلّي الطول 4 أمثاله، وقيس تاني', 'Time 10, make the length 4 times longer, and time 10 again'), test: () => pair((a, b) => a.m === b.m && a.d === b.d && near(b.L, 4 * a.L)) },
      { text: tr('غيّر الكتلة بس وقيس 10: T اتغيّر؟', 'Change only the mass and time 10: does T change?'), test: () => pair((a, b) => a.m !== b.m && a.d === b.d && a.L === b.L) },
      { text: tr('الزاوية بس: قيس عند <bdi dir="ltr">10°</bdi>، وبعدين عند <bdi dir="ltr">60°</bdi>', 'Only the angle: time it at 10°, then at 60°'), test: () => pair((a, b) => a.m === b.m && a.L === b.L && a.d === 10 && b.d === 60) }]);
    function read() { L.read.innerHTML = w.html(); tick(); }
    function draw(dt) {
      if (w.tick(dt)) read(); st.t += dt; const a = st.d * M.RAD * Math.cos(2 * Math.PI * st.t / T()), R = st.L * S, r = 9 + st.m / 16, B = [P[0] + R * Math.sin(a), P[1] + R * Math.cos(a)]; g.innerHTML = '';
      const e = st.d * M.RAD, X = R * Math.sin(e), Yy = P[1] + R * Math.cos(e); el('path', { d: `M${P[0] - X} ${Yy}A${R} ${R} 0 0 0 ${P[0] + X} ${Yy}`, fill: 'none', stroke: COL.ink, 'stroke-width': 1.5, 'stroke-dasharray': '4 5' }, g); dash(g, P[0], P[1], P[0], P[1] + R + 24);
      rope(g, P, B); ball(g, B, r); label(g, 440, 120, `L = ${st.L.toFixed(2)} m`, COL.yel, 20); label(g, 440, 152, `m = ${st.m} g`, COL.sky, 20); label(g, 440, 184, `θ = ${st.d}°`, COL.org, 20);
    }
    L.show(); loop(n, draw);
  };

  // ============ which part of the weight brings it back ============
  K.MOUNT.pendF = function (n) {
    const P = [150, 14], R = 170, svg = el('svg', { viewBox: '0 0 560 306', role: 'img', 'aria-label': 'Weight of a pendulum bob split into a part along the arc and a part along the string, with bars comparing sine theta and theta' }, n);
    el('rect', { x: P[0] - 50, y: P[1] - 10, width: 100, height: 10, fill: COL.org, opacity: .85 }, svg); const g = el('g', {}, svg), st = { d: 30, m: .2, z: 0, seen: [] };
    const L = lab(n, slider('d', 'الزاوية θ', 'angle θ', 0, 45, 1, 30) + slider('m', 'الكتلة m', 'mass m', .1, .4, .1, .2), { d: v => v + '°', m: v => v.toFixed(1) + ' kg' }, st, draw), pair = pairIn(st.seen);
    const tick = tasker(L.box, [
      { text: tr('فين القوة اللي بترجّعه تبقى صفر؟', 'Where does the restoring force become zero?'), test: () => st.z },
      { text: tr('لاقي أكبر زاوية الفرق عندها لسه أقل من <bdi dir="ltr">1%</bdi>', 'Find the largest angle where the difference is still under 1%'), test: () => st.touched && st.d === 13 },
      { text: tr('ضاعف الكتلة والزاوية ثابتة: F اتضاعفت، طب a؟', 'Double the mass at the same angle: F doubles, but what about a?'), test: () => pair((a, b) => a.d === b.d && a.d > 0 && near(b.m, 2 * a.m)) }]);
    function draw() {
      if (st.d === 0) st.z = 1; if (st.touched || !st.seen.length) st.seen.push({ d: st.d, m: st.m }); g.innerHTML = '';
      const a = st.d * M.RAD, s = Math.sin(a), c = Math.cos(a), B = [P[0] + R * s, P[1] + R * c], W = 96; dash(g, P[0], P[1], P[0], P[1] + R + 26); label(g, P[0], P[1] + R + 38, 'O', COL.ink, 16);
      el('path', { d: `M${P[0]} ${P[1] + R}A${R} ${R} 0 0 0 ${B[0]} ${B[1]}`, fill: 'none', stroke: COL.ink, 'stroke-width': 1.5, 'stroke-dasharray': '4 5' }, g); rope(g, P, B); if (st.d > 6) label(g, P[0] + 46 * Math.sin(a / 2), P[1] + 46 * Math.cos(a / 2), 'θ', COL.yel, 17);
      ball(g, B, 12 + st.m * 14); arrow(svg, g, B, [B[0], B[1] + W], COL.org, 4.5); label(g, B[0] + 20, B[1] + W - 6, 'mg', COL.org, 16);
      arrow(svg, g, B, [B[0] + W * c * s, B[1] + W * c * c], COL.sky, 4); if (st.d > 12) label(g, B[0] + W * c * s + 38, B[1] + W * c * c - 6, 'mg cos θ', COL.sky, 15);
      if (W * s > 9) { const q = [B[0] - W * s * c, B[1] + W * s * s]; arrow(svg, g, B, q, COL.cur, 5.5); if (st.d > 8) label(g, q[0] - 18, q[1] + (st.d > 40 ? 18 : -16), 'mg sin θ', COL.cur, 15); }
      const bar = (y, v, t, col) => { label(g, 388, y, t, col, 15, 'end'); el('rect', { x: 398, y: y - 10, width: 104, height: 20, rx: 4, fill: col, opacity: .15 }, g); el('rect', { x: 398, y: y - 10, width: 104 * v / 1.0472, height: 20, rx: 4, fill: col }, g); label(g, 532, y, v.toFixed(3), col, 14); };
      bar(98, s, 'sin θ', COL.cur); bar(130, a, 'θ (rad)', COL.mint);
      const e = st.d ? (a / s - 1) * 100 : 0, mg = st.m * M.G; L.read.innerHTML = `F = m g sin θ = <b>${f(mg * s, 'N')}</b> · m g θ = <b>${f(mg * a, 'N')}</b><br>${tr('الفرق', 'difference')} = <b>${e.toFixed(1)}%</b> · a = F / m = <b>${f(M.G * s, 'm s⁻²')}</b>`; tick();
    }
    L.show();
  };

  // ============ g on another planet ============
  K.MOUNT.pendG = function (n) {
    const P = [180, 18], S = 480, svg = el('svg', { viewBox: '0 0 560 244', role: 'img', 'aria-label': 'Pendulum on a chosen planet: time it and work out g' }, n), Q = { e: ['الأرض', 'Earth', 9.8], m: ['المريخ', 'Mars', 3.7], x: ['كوكب س', 'Planet X', 13.5] };
    el('rect', { x: P[0] - 60, y: P[1] - 10, width: 120, height: 10, fill: COL.org, opacity: .85 }, svg); const g = el('g', {}, svg), st = { L: .2, g: 9.8, at: 'e', t: 0, meas: null, ok: new Set() }, T = () => M.pendulum({ L: st.L, g: Q[st.at][2] }).T;
    const L = lab(n, slider('L', 'طول الخيط L', 'string length L', .1, .4, .05, .2) + slider('g', 'تخمينك لـ g', 'your value of g', 1, 20, .1, 9.8), { L: v => v.toFixed(2) + ' m', g: v => v.toFixed(1) }, st, () => { if (st.L !== st.l0) { st.l0 = st.L; w.reset(); st.meas = null; } read(); }, `<div class="mk-bar">${Object.keys(Q).map(k => pill(k, ...Q[k].slice(0, 2), 1)).join('')}</div><div class="mk-bar"><button class="mk-pill" type="button" data-n="10">${tr('قيس 10 هزّات', 'Time 10 oscillations')}</button></div>`);
    const w = stopwatch(L, T, r => { st.meas = r.T; st.t = 0; read(); }); quiet(L);
    const tick = tasker(L.box, [
      { text: tr('روح المريخ، قيس، وحرّك g لحد ما الزمنين يتساووا', 'Go to Mars, time it, and move g until the two times agree'), test: () => st.ok.has('m') },
      { text: tr('كوكب س: g عليه كام؟', 'Planet X: what is g there?'), test: () => st.ok.has('x') }]);
    L.ui.querySelectorAll('[data-b]').forEach(b => b.onclick = () => { st.at = b.dataset.b; st.meas = null; st.t = 0; w.reset(); read(); });
    function read() {
      L.ui.querySelectorAll('[data-b]').forEach(b => b.classList.toggle('is-on', b.dataset.b === st.at)); const c = M.pendulum({ L: st.L, g: st.g }).T, hit = st.meas && Math.abs(c - st.meas) < .012; if (hit && Math.abs(st.g / Q[st.at][2] - 1) < .1) st.ok.add(st.at);
      L.read.innerHTML = w.n ? w.html() : `T = <b>${st.meas ? f(st.meas, 's') : '?'}</b> ${tr('(المقيس)', '(measured)')}<br>2π √(${st.L.toFixed(2)} / ${st.g.toFixed(1)}) = <b>${f(c, 's')}</b> ${hit ? ` <b style="color:${COL.mint}">${tr('✓ متساويين', '✓ equal')}</b>` : tr('(من تخمينك)', '(from your g)')}`; tick();
    }
    function draw(dt) {
      if (w.tick(dt)) read(); st.t += dt; const a = 10 * M.RAD * Math.cos(2 * Math.PI * st.t / T()), R = st.L * S, B = [P[0] + R * Math.sin(a), P[1] + R * Math.cos(a)]; g.innerHTML = ''; dash(g, P[0], P[1], P[0], P[1] + R + 22); rope(g, P, B); ball(g, B, 13);
      const q = document.documentElement.dataset.exam === 'en'; el('circle', { cx: 440, cy: 128, r: 46, fill: { e: COL.sky, m: COL.cur, x: COL.mint }[st.at], 'fill-opacity': .3, stroke: { e: COL.sky, m: COL.cur, x: COL.mint }[st.at], 'stroke-width': 3 }, g); label(g, 440, 196, Q[st.at][q ? 1 : 0], COL.ink, 17); if (st.at !== 'e') label(g, 440, 128, 'g = ?', CREAM, 18); else label(g, 440, 128, 'g = 9.8', CREAM, 17);
    }
    L.show(); loop(n, draw);
  };
})();
