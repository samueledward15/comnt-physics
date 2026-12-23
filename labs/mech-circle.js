/* Comnt Mechanics Kit · circular motion (lessons 1-10 and 1-11). Needs mech-statics.js (lab helpers).
 *   <div data-mk="spin"></div>      ball on a string from above: v, F, and what happens when the string is cut
 *   <div data-mk="stopper"></div>   the book's experiment (p.60): hanging washers supply the centripetal force
 *   <div data-mk="provide"></div>   which force points to the centre?
 *   <div data-mk="bucket"></div>    bucket in a vertical circle: tension at any point, water falls below v_min
 *   <div data-mk="cone"></div>      conical pendulum */
(function () {
  'use strict';
  const M = window.ComntMech, K = window.MechKit, { el, h, arrow, label, tr, COL, slider, tasker, lab } = K;
  const f = (v, u, d = 2) => M.fmt(v, u, d), MS = 'm s⁻¹', near = (a, b, t = .001) => Math.abs(a - b) < t, sb = (b, s) => `${b}<sub>${s}</sub>`;
  /** runs draw(dt) every frame while the node is on screen */
  function loop(node, draw) { let last = 0; const step = t => { if (!node.isConnected) return; if (node.getClientRects().length) draw(Math.min(.05, (t - last) / 1000 || 0)); last = t; requestAnimationFrame(step); }; requestAnimationFrame(step); }
  const at = (o, r, deg, ry = r) => [o[0] + r * Math.cos(deg * M.RAD), o[1] - ry * Math.sin(deg * M.RAD)];

  // ============ ball on a string, from above ============
  K.MOUNT.spin = function (n) {
    const VW = 560, VH = 270, O = [240, 140], S = 105, svg = el('svg', { viewBox: `0 0 ${VW} ${VH}`, role: 'img', 'aria-label': 'Ball on a string seen from above: velocity along the tangent, force to the centre' }, n);
    const g = el('g', {}, svg), st = { m: .5, r: .8, T: 2, th: 20, cut: null, seen: [] };
    const L = lab(n, slider('m', 'كتلة الكورة m', 'mass of the ball m', .1, 1, .1, .5) + slider('r', 'طول الخيط r', 'length of the string r', .2, 1, .2, .8) + slider('T', 'الزمن الدوري T', 'period T', .5, 4, .5, 2), { m: v => v.toFixed(1) + ' kg', r: v => v.toFixed(1) + ' m', T: v => v.toFixed(1) + ' s' }, st, () => { st.cut = null; if (st.touched) st.seen.push({ m: st.m, r: st.r, T: st.T }); draw(0); read(); },
      `<div class="mk-bar"><button class="mk-pill mk-pill--y" type="button" data-cut>✂ ${tr('قُص الخيط', 'Cut the string')}</button><button class="mk-pill" type="button" data-again>↺ ${tr('اربطها تاني', 'Tie it again')}</button></div>`);
    const c = () => M.circle(st), pair = t => st.seen.some(a => st.seen.some(b => t(a, b)));
    let did = false; const tick = tasker(L.box, [
      { text: tr('قُص الخيط: الكورة راحت فين؟', 'Cut the string: where does the ball go?'), test: () => did },
      { text: tr('ضاعف السرعة من غير ما تغيّر T', 'Double the speed without changing T'), test: () => pair((a, b) => a.T === b.T && a.m === b.m && near(b.r, 2 * a.r)) },
      { text: tr('خلّي القوة 4 أمثالها والخيط زي ما هو', 'Make the force 4 times larger with the same string'), test: () => pair((a, b) => a.r === b.r && a.m === b.m && near(a.T, 2 * b.T)) }]);
    L.ui.querySelector('[data-cut]').onclick = () => { if (!st.cut) { st.cut = { d: 0, th: st.th }; did = true; read(); } }; L.ui.querySelector('[data-again]').onclick = () => { st.cut = null; read(); };
    function read() { const q = c(); L.read.innerHTML = `ω = 2π / T = <b>${f(q.w, 'rad s⁻¹')}</b> · v = ω r = <b>${f(q.v, MS)}</b><br>` + (st.cut ? tr('القوة بقت صفر: ماشية على <b>المماس</b> بنفس السرعة', 'No force now: it moves along the <b>tangent</b> at the same speed') : `${sb('a', 'c')} = v² / r = <b>${f(q.a, 'm s⁻²')}</b> · F = m${sb('a', 'c')} = <b>${f(q.F, 'N')}</b>`); tick(); }
    function draw(dt) {
      const q = c(), R = st.r * S; if (!st.cut) st.th = (st.th + q.w * M.DEG * dt * .6) % 360; else { const a = st.cut.th * M.RAD, x = O[0] + R * Math.cos(a) - Math.sin(a) * st.cut.d, y = O[1] - R * Math.sin(a) - Math.cos(a) * st.cut.d; if (x > 24 && x < VW - 24 && y > 24 && y < VH - 24) st.cut.d += Math.min(q.v, 2.5) * dt * .6 * S; }   // stops at the edge so the path stays visible
      g.innerHTML = ''; el('circle', { cx: O[0], cy: O[1], r: R, fill: 'none', stroke: COL.ink, 'stroke-width': 1.5, 'stroke-dasharray': '5 6', opacity: .7 }, g);
      const th = st.cut ? st.cut.th : st.th, P0 = at(O, R, th), u = [-Math.sin(th * M.RAD), -Math.cos(th * M.RAD)], P = st.cut ? [P0[0] + u[0] * st.cut.d, P0[1] + u[1] * st.cut.d] : P0, vl = 26 + Math.min(80, q.v * 12);
      if (st.cut) el('line', { x1: P0[0], y1: P0[1], x2: P0[0] + u[0] * 600, y2: P0[1] + u[1] * 600, stroke: COL.mint, 'stroke-width': 1.5, 'stroke-dasharray': '4 5' }, g); else el('line', { x1: O[0], y1: O[1], x2: P[0], y2: P[1], stroke: '#FFFBF3', 'stroke-width': 2.5 }, g);
      el('circle', { cx: O[0], cy: O[1], r: 6, fill: COL.org }, g); arrow(svg, g, P, [P[0] + u[0] * vl, P[1] + u[1] * vl], COL.mint, 4.5); label(g, P[0] + u[0] * (vl + 14), P[1] + u[1] * (vl + 14), 'v', COL.mint, 17);
      if (!st.cut) { const k = Math.min(.85, .35 + q.F / 40), Q = [P[0] + (O[0] - P[0]) * k, P[1] + (O[1] - P[1]) * k]; arrow(svg, g, P, Q, COL.cur, 5); label(g, (P[0] + Q[0]) / 2 + u[0] * -15, (P[1] + Q[1]) / 2 + u[1] * -15, 'F', COL.cur, 17); }
      el('circle', { cx: P[0], cy: P[1], r: 9 + st.m * 5, fill: COL.sky, stroke: COL.navy, 'stroke-width': 2.5 }, g);
    }
    L.show(); loop(n, draw);
  };

  // ============ the washers experiment ============
  K.MOUNT.stopper = function (n) {
    const VW = 560, O = [250, 84], svg = el('svg', { viewBox: `0 0 ${VW} 236`, role: 'img', 'aria-label': 'Rubber stopper circling above a tube, held by hanging washers' }, n), g = el('g', {}, svg), st = { w: 4, m: 20, r: .5, th: 0, seen: [] };
    const L = lab(n, slider('w', 'عدد الحلقات', 'number of washers', 1, 16, 1, 4) + slider('m', 'كتلة السدادة m', 'stopper mass m', 10, 40, 10, 20) + slider('r', 'نصف القطر r', 'radius r', .3, .9, .1, .5), { w: v => v + ' × 25 g', m: v => v + ' g', r: v => v.toFixed(1) + ' m' }, st, () => { if (st.touched) st.seen.push({ w: st.w, m: st.m, r: st.r }); read(); });
    const F = () => st.w * .025 * M.G, v = () => Math.sqrt(F() * st.r / (st.m / 1000)), pair = t => st.seen.some(a => st.seen.some(b => t(a, b)));
    const tick = tasker(L.box, [
      { text: tr('زوّد الحلقات بس: السدادة أسرع ولا أبطأ؟', 'Add washers only: faster or slower?'), test: () => pair((a, b) => a.m === b.m && a.r === b.r && b.w > a.w) },
      { text: tr('ضاعف السرعة بتغيير عدد الحلقات بس', 'Double the speed by changing only the washers'), test: () => pair((a, b) => a.m === b.m && a.r === b.r && b.w === 4 * a.w) }]);
    function read() { L.read.innerHTML = `F = M g = <b>${f(F(), 'N')}</b> = m v² / r<br>v = √(F r / m) = <b>${f(v(), MS)}</b> · T = <b>${f(2 * Math.PI * st.r / v(), 's')}</b>`; tick(); }
    function draw(dt) {
      st.th = (st.th + v() / st.r * M.DEG * dt * .35) % 360; g.innerHTML = ''; const R = 60 + st.r * 170, ry = R * .2, P = at(O, R, st.th, ry), back = P[1] < O[1];
      const ball = () => { el('line', { x1: O[0], y1: O[1], x2: P[0], y2: P[1], stroke: '#FFFBF3', 'stroke-width': 2 }, g); const k = .4; arrow(svg, g, P, [P[0] + (O[0] - P[0]) * k, P[1] + (O[1] - P[1]) * k], COL.cur, 4.5); el('circle', { cx: P[0], cy: P[1], r: 7 + st.m / 6, fill: COL.sky, stroke: COL.navy, 'stroke-width': 2.5 }, g); };
      el('ellipse', { cx: O[0], cy: O[1], rx: R, ry, fill: 'none', stroke: COL.ink, 'stroke-width': 1.5, 'stroke-dasharray': '5 6', opacity: .7 }, g); if (back) ball();
      el('rect', { x: O[0] - 7, y: O[1], width: 14, height: 74, rx: 4, fill: COL.org, opacity: .85 }, g); el('line', { x1: O[0], x2: O[0], y1: O[1] + 74, y2: O[1] + 98, stroke: '#FFFBF3', 'stroke-width': 2 }, g);
      for (let i = 0; i < st.w; i++) el('rect', { x: O[0] - 20, y: O[1] + 96 + i * 3, width: 40, height: 2.4, rx: 1, fill: COL.yel }, g); label(g, O[0] + 62, O[1] + 120, 'M g', COL.yel, 16); if (!back) ball();
    }
    L.show(); loop(n, draw);
  };

  // ============ which force points to the centre? ============
  K.MOUNT.provide = function (n) {
    n.classList.add('mk-board', 'mk-lab');
    const F = { s: ['شد الخيط', 'tension'], g: ['الجاذبية', 'gravity'], r: ['الاحتكاك', 'friction'], n: ['القوة العمودية', 'normal force'], e: ['قوة الزنبرك', 'spring force'] };
    const C = [['مطرقة بتدور في إيد لاعب', 'A hammer swung by an athlete', 's'], ['قمر صناعي حوالين الأرض', 'A satellite around the Earth', 'g'], ['عربية في ملف أفقي', 'A car on a flat bend', 'r'], ['هدوم لازقة في حلة الغسالة', 'Clothes against a spinning drum', 'n'], ['كورة في زنبرك على سطح أملس', 'A ball on a spring on a smooth table', 'e']];
    let i = 0; const ok = new Set(), ui = h('<div><div class="mk-read" aria-live="polite"></div><div class="mk-bar" data-f></div><div class="mk-bar"><button class="mk-pill mk-pill--y" type="button" data-n></button></div></div>'); n.appendChild(ui);
    const read = ui.querySelector('.mk-read'), nx = ui.querySelector('[data-n]');
    function show(msg) {
      const c = C[i]; read.classList.toggle('is-ok', ok.has(i)); read.innerHTML = `<b>${i + 1} / ${C.length}</b> · ${tr(c[0], c[1])}<br>` + (msg || tr('مين فيهم بيشاور ناحية المركز؟', 'Which one points to the centre?'));
      ui.querySelector('[data-f]').innerHTML = Object.keys(F).map(k => `<button class="mk-pill${ok.has(i) && k === c[2] ? ' is-picked' : ''}" type="button" data-k="${k}">${tr(F[k][0], F[k][1])}</button>`).join('');
      nx.innerHTML = ok.size === C.length ? `✓ ${tr('خلصتهم! من الأول', 'All done! Start again')}` : tr('الموقف اللي بعده', 'Next situation'); nx.style.visibility = ok.has(i) ? '' : 'hidden';
    }
    ui.addEventListener('click', e => { const b = e.target.closest('[data-k]'); if (b) { if (b.dataset.k === C[i][2]) { ok.add(i); show('✓ ' + tr('هي دي القوة المركزية هنا', 'That is the centripetal force here')); } else if (!ok.has(i)) show('✗ ' + tr('مش دي. مين اللي لو اختفت، الجسم يمشي على المماس؟', 'Not this one. Without which force would it go off along the tangent?')); } });
    nx.onclick = () => { if (ok.size === C.length) ok.clear(); i = (i + 1) % C.length; show(); }; show();
  };

  // ============ bucket in a vertical circle ============
  K.MOUNT.bucket = function (n) {
    const VW = 560, VH = 312, O = [250, 176], R = 98, svg = el('svg', { viewBox: `0 0 ${VW} ${VH}`, role: 'img', 'aria-label': 'Bucket of water in a vertical circle with weight and tension' }, n), g = el('g', {}, svg), st = { r: .9, v: 4, d: 0, run: false, drops: 0 };
    const L = lab(n, slider('r', 'طول الحبل r', 'rope length r', .4, 1.6, .1, .9) + slider('v', 'السرعة عند القمة v', 'speed at the top v', 1, 6, .1, 4) + slider('d', 'مكان الدلو', 'position of the bucket', 0, 345, 15, 0), { r: v => v.toFixed(1) + ' m', v: v => v.toFixed(1) + ' m s⁻¹', d: v => ({ 0: '⬆', 90: '➡', 180: '⬇', 270: '⬅' })[v] || v + '°' }, st, () => { st.run = false; st.d = +L.ui.querySelector('[data-k="d"]').value; draw(0); read(); },
      `<div class="mk-bar"><button class="mk-pill mk-pill--y" type="button" data-go>▶ ${tr('لفّ الدلو', 'Swing it')}</button></div>`);
    const q = d => M.vcircle({ m: 1, r: st.r, vt: st.v, deg: d }), wet = () => st.v < q(0).vmin - 1e-9;
    const tick = tasker(L.box, [
      { text: tr('لاقي أقل سرعة تسيب الماية جوه والحبل 0.9 m', 'Find the lowest speed that keeps the water in, with a 0.9 m rope'), test: () => st.r === .9 && st.v === 3 },
      { text: tr('خلّي الماية تقع', 'Make the water fall out'), test: () => st.touched && wet() },
      { text: tr('وصّل الدلو للقاع: الشد هناك أكبر ولا أصغر؟', 'Move the bucket to the bottom: is the tension larger or smaller?'), test: () => st.d === 180 && !st.run && !wet() }]);
    L.ui.querySelector('[data-go]').onclick = () => { if (wet()) { L.ui.querySelector('[data-k="d"]').value = 0; st.d = 0; st.drops = .01; read(); return; } st.run = !st.run; };
    function read() {
      const a = q(st.d); L.read.classList.toggle('is-bad', wet());
      L.read.innerHTML = `${sb('v', 'min')} = √(g r) = <b>${f(a.vmin, MS)}</b><br>` + (wet() ? `v < ${sb('v', 'min')} · ${tr('الماية بتقع: الوزن أكبر من المطلوب', 'The water falls: the weight is more than needed')}` : `v = <b>${f(a.v, MS)}</b> · T = <b>${f(a.T / M.G, '', 1).trim()} mg</b>`); tick();
    }
    function draw(dt) {
      if (st.run) { st.d = (st.d + q(st.d).v / st.r * M.DEG * dt * .35) % 360; read(); } if (st.drops) st.drops = (st.drops + dt) % 1.2 || .01;
      g.innerHTML = ''; el('circle', { cx: O[0], cy: O[1], r: R, fill: 'none', stroke: COL.ink, 'stroke-width': 1.5, 'stroke-dasharray': '5 6', opacity: .7 }, g);
      const P = at(O, R, 90 - st.d), bad = wet(), a = q(st.d); el('line', { x1: O[0], y1: O[1], x2: P[0], y2: P[1], stroke: '#FFFBF3', 'stroke-width': 2.5, 'stroke-dasharray': bad ? '3 5' : null }, g); el('circle', { cx: O[0], cy: O[1], r: 7, fill: COL.org }, g);
      const b = el('g', { transform: `translate(${P[0]} ${P[1]}) rotate(${st.d + 180})` }, g); if (!bad) el('path', { d: 'M-15 -2L15 -2L12 16L-12 16z', fill: COL.sky }, b); el('path', { d: 'M-18 -14L-13 17L13 17L18 -14', fill: 'none', stroke: '#FFFBF3', 'stroke-width': 4, 'stroke-linejoin': 'round' }, b);
      if (bad) for (let i = 0; i < 6; i++) { const y = P[1] + 14 + ((st.drops || .4) * 90 + i * 17) % 100; el('circle', { cx: P[0] - 14 + i * 5.5, cy: y, r: 4, fill: COL.sky }, g); }
      arrow(svg, g, [P[0] + 30, P[1]], [P[0] + 30, P[1] + 34], COL.org, 4.5); label(g, P[0] + 54, P[1] + 22, 'mg', COL.org, 15);
      if (!bad && a.T > .01) { const u = [(O[0] - P[0]) / R, (O[1] - P[1]) / R], l = Math.min(78, 10 + a.T / M.G * 9); arrow(svg, g, [P[0] + u[0] * 18, P[1] + u[1] * 18], [P[0] + u[0] * (18 + l), P[1] + u[1] * (18 + l)], COL.yel, 5); label(g, P[0] + u[0] * (18 + l / 2) - u[1] * 16 - (u[1] ? 0 : 0), P[1] + u[1] * (18 + l / 2) + u[0] * 16, 'T', COL.yel, 17); }
      const x = 420, y0 = 262, H = Math.min(150, a.T / M.G * 13); label(g, x + 60, y0 + 16, 'T', COL.yel, 15); el('rect', { x: x + 45, y: y0 - (bad ? 0 : H), width: 30, height: bad ? 0 : H, fill: COL.yel, opacity: .8 }, g); el('rect', { x, y: y0 - 13, width: 30, height: 13, fill: COL.org, opacity: .8 }, g); label(g, x + 15, y0 + 16, 'mg', COL.org, 15); el('line', { x1: x - 10, x2: x + 90, y1: y0, y2: y0, stroke: COL.ink, 'stroke-width': 2 }, g);
    }
    L.show(); loop(n, dt => { if (st.run || st.drops) draw(dt); });
  };

  // ============ conical pendulum ============
  K.MOUNT.cone = function (n) {
    const VW = 560, A = [230, 20], svg = el('svg', { viewBox: `0 0 ${VW} 262`, role: 'img', 'aria-label': 'Conical pendulum with tension resolved into vertical and horizontal parts' }, n), g = el('g', {}, svg), st = { m: .2, l: .6, a: 40, th: 0, seen: [] };
    const L = lab(n, slider('m', 'الكتلة m', 'mass m', .1, .5, .1, .2) + slider('l', 'طول الخيط ℓ', 'length ℓ', .4, 1, .1, .6) + slider('a', 'الزاوية مع الرأسي θ', 'angle with the vertical θ', 10, 70, 5, 40), { m: v => v.toFixed(1) + ' kg', l: v => v.toFixed(1) + ' m', a: v => v + '°' }, st, () => { if (st.touched) st.seen.push({ m: st.m, l: st.l, a: st.a }); read(); });
    const q = () => M.conical({ m: st.m, l: st.l, deg: st.a }), pair = t => st.seen.some(a => st.seen.some(b => t(a, b)));
    const tick = tasker(L.box, [
      { text: tr('خلّي الشد ضعف الوزن', 'Make the tension twice the weight'), test: () => st.a === 60 },
      { text: tr('غيّر الكتلة بس: السرعة والزمن الدوري اتغيروا؟', 'Change only the mass: do the speed and period change?'), test: () => pair((a, b) => a.l === b.l && a.a === b.a && a.m !== b.m) }]);
    function read() { const c = q(); L.read.innerHTML = `T = <b>${f(c.T, 'N')}</b> = <b>${f(c.T / (st.m * M.G), '').trim()} mg</b> · F = <b>${f(c.F, 'N')}</b><br>v = <b>${f(c.v, MS)}</b> · ${tr('الزمن الدوري', 'period')} = <b>${f(c.P, 's')}</b>`; tick(); }
    function draw(dt) {
      const c = q(), k = 200; st.th = (st.th + 360 / c.P * dt * .5) % 360; g.innerHTML = '';
      const s = Math.sin(st.a * M.RAD), R = Math.max(12, st.l * s * k), hy = Math.max(30, st.l * Math.cos(st.a * M.RAD) * k), O = [A[0], A[1] + hy], ry = R * .2, P = at(O, R, st.th, ry);
      el('line', { x1: A[0] - 60, x2: A[0] + 60, y1: A[1], y2: A[1], stroke: COL.ink, 'stroke-width': 6 }, g); el('line', { x1: A[0], x2: A[0], y1: A[1], y2: O[1], stroke: COL.ink, 'stroke-width': 1.5, 'stroke-dasharray': '4 5' }, g); el('ellipse', { cx: O[0], cy: O[1], rx: R, ry, fill: 'none', stroke: COL.ink, 'stroke-width': 1.5, 'stroke-dasharray': '5 6', opacity: .7 }, g);
      el('line', { x1: A[0], y1: A[1], x2: P[0], y2: P[1], stroke: '#FFFBF3', 'stroke-width': 2.5 }, g); arrow(svg, g, P, [P[0] + (O[0] - P[0]) * .6, P[1] + (O[1] - P[1]) * .6], COL.cur, 5); el('circle', { cx: P[0], cy: P[1], r: 8 + st.m * 12, fill: COL.sky, stroke: COL.navy, 'stroke-width': 2.5 }, g);
      // the force picture, to scale: mg always 50 px
      const B = [512, 206], w = 50, t = Math.tan(st.a * M.RAD) * w, z = t > 62 ? 62 / t : 1, W = w * z, X = t * z; arrow(svg, g, B, [B[0], B[1] + W * .9], COL.org, 4); label(g, B[0] - 24, B[1] + W * .5 + 4, 'mg', COL.org, 14);
      arrow(svg, g, B, [B[0] - X, B[1] - W], COL.yel, 5); label(g, B[0] - X - 6, B[1] - W - 14, 'T', COL.yel, 17); arrow(svg, g, B, [B[0] - X, B[1]], COL.cur, 4); if (X > 24) label(g, B[0] - X - 12, B[1] + 2, 'F', COL.cur, 15); el('line', { x1: B[0], x2: B[0], y1: B[1], y2: B[1] - W, stroke: COL.mint, 'stroke-width': 3, 'stroke-dasharray': '5 4' }, g); el('circle', { cx: B[0], cy: B[1], r: 7, fill: COL.sky }, g);
    }
    L.show(); loop(n, draw);
  };
})();
