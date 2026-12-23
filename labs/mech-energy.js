/* Comnt Mechanics Kit · power, efficiency, momentum and impulse (lessons 1-6 and 1-7). Needs mech-statics.js (lab helpers).
 *   <div data-mk="lift"></div>      two lifts, same load and height, different times
 *   <div data-mk="stairs"></div>    your own power on the stairs (book p.34)
 *   <div data-mk="sankey"></div>    Sankey Lab · <div data-mk="sankeyfig" data-in="100" data-use="40" data-unit="J"></div> a still one
 *   <div data-mk="drop"></div>      phone landing: same Δp, different stopping time, F–t area
 *   <div data-mk="bat"></div>       ball + bat: pᵢ, p_f and the impulse as vectors */
(function () {
  'use strict';
  const M = window.ComntMech, K = window.MechKit, { el, h, arrow, label, tr, COL, slider, tasker, lab } = K;
  const f = (v, u, d) => M.fmt(v, u, d), W = p => p >= 1000 ? f(p / 1000, 'kW', 2) : f(p, 'W', 0), J = e => e >= 1000 ? f(e / 1000, 'kJ', 1) : f(e, 'J', 0);
  const txt = (g, x, y, s, c, z = 14, a = 'middle') => label(g, x, y, s, c, z, a);

  /** svg text in both exam languages: the language switch shows one of them */
  const bi = (g, x, y, ar, en, c, z = 15, a = 'middle') => [['ex-ar', ar], ['ex-en', en]].forEach(([k, s]) => { const e = el('text', { x, y, class: k, direction: 'ltr', 'text-anchor': a, 'font-size': z, 'font-weight': 800, fill: c }, g); e.textContent = s; });
  const sub = (b, s) => `${b}<tspan font-size="11" dy="4">${s}</tspan>`;

  // ============ two lifts ============
  K.MOUNT.lift = function (n) {
    const VW = 560, VH = 236, Y0 = 208, top = 22, svg = el('svg', { viewBox: `0 -48 ${VW} ${VH + 48}`, role: 'img', 'aria-label': 'Two lifts raise the same load through the same height in different times' }, n);
    el('rect', { x: 0, y: Y0, width: VW, height: 28, fill: COL.bank, opacity: .6 }, svg);
    const g = el('g', {}, svg), cars = [150, 390].map((x, i) => {
      el('path', { d: `M${x - 42} ${Y0}V${top - 8}H${x + 42}V${Y0}`, fill: 'none', stroke: COL.ink, 'stroke-width': 4, opacity: .5 }, svg);
      const rope = el('line', { x1: x, x2: x, y1: top - 8, y2: 0, stroke: COL.ink, 'stroke-width': 2 }, svg), c = el('g', {}, svg);
      el('rect', { x: x - 32, y: -44, width: 64, height: 44, rx: 6, fill: '#FFFBF3', stroke: i ? COL.yel : COL.sky, 'stroke-width': 4 }, c); const t = el('text', { x, y: -16, 'text-anchor': 'middle', 'font-size': 15, 'font-weight': 800, fill: COL.navy }, c);
      return { c, rope, t, x };
    });
    const st = { m: 500, h: 6, t: 20 }, seen = []; let raf = 0;
    const L = lab(n, slider('m', 'كتلة الحمولة m', 'load mass m', 100, 1000, 100, 500) + slider('h', 'الارتفاع h', 'height h', 3, 18, 3, 6) + slider('t', 'زمن المصعد B', 'time of lift B', 5, 40, 5, 20),
      { m: v => v + ' kg', h: v => v + ' m', t: v => v + ' s' }, st, draw, `<div class="mk-bar"><button class="mk-pill mk-pill--y" type="button" data-go>▶ ${tr('شغّل المصعدين', 'Run both lifts')}</button></div>`);
    const A = () => M.lift({ m: st.m, h: st.h, t: 20 }), B = () => M.lift(st);
    const tick = tasker(L.box, [
      { text: tr('خلّي قدرة B ضعف قدرة A', 'Make the power of B twice that of A'), test: () => Math.abs(B().P / A().P - 2) < .001 },
      { text: tr('خلّي قدرة B نص قدرة A', 'Make the power of B half that of A'), test: () => Math.abs(B().P / A().P - .5) < .001 },
      { text: tr('غيّر الشغل وسيب قدرة B زي ما هي', 'Change the work but keep the power of B the same'), test: () => seen.some(a => seen.some(b => Math.abs(a.P - b.P) < .01 && a.W !== b.W)) }]);
    const y = k => Y0 - 2 - k * (Y0 - top - 46 - 0) * (st.h / 18);
    const place = (i, k) => { cars[i].c.setAttribute('transform', `translate(0 ${y(k)})`); cars[i].rope.setAttribute('y2', y(k) - 44); };
    L.ui.querySelector('[data-go]').onclick = () => {
      cancelAnimationFrame(raf); const s = performance.now(), sp = 8;                  // 8× faster than real time
      const step = now => { const t = (now - s) / 1000 * sp; place(0, Math.min(1, t / 20)); place(1, Math.min(1, t / st.t)); if (t < Math.max(20, st.t)) raf = requestAnimationFrame(step); }; raf = requestAnimationFrame(step);
    };
    function draw() {
      cancelAnimationFrame(raf); g.innerHTML = ''; place(0, 0); place(1, 0); cars.forEach(c => { c.t.textContent = st.m + ' kg'; });
      const yh = y(1); el('line', { x1: 60, x2: 480, y1: yh, y2: yh, stroke: COL.mint, 'stroke-width': 2, 'stroke-dasharray': '6 6' }, g); txt(g, 270, (yh + Y0) / 2, `h = ${st.h} m`, COL.mint, 16);
      txt(g, 62, 190, 'A', COL.sky, 24); txt(g, 62, 162, '20 s', COL.sky, 15); txt(g, 484, 190, 'B', COL.yel, 24); txt(g, 484, 162, st.t + ' s', COL.yel, 15);
      const a = A(), b = B(); if (st.touched) seen.push(b);
      L.read.innerHTML = `W = mgh = <b>${J(b.W)}</b> ${b.W ? '(A = B)' : ''}<br>P<sub>A</sub> = <b>${W(a.P)}</b> · P<sub>B</sub> = <b>${W(b.P)}</b>`;
      tick();
    }
    L.show();
  };

  // ============ your own power ============
  K.MOUNT.stairs = function (n) {
    const svg = el('svg', { viewBox: '0 0 560 170', role: 'img', 'aria-label': 'Climbing a flight of stairs: the vertical height matters' }, n), g = el('g', {}, svg), st = { m: 60, h: 3, t: 6 };
    const L = lab(n, slider('m', 'كتلتك m', 'your mass m', 40, 100, 5, 60) + slider('h', 'الارتفاع الرأسي h', 'vertical height h', 2, 6, .5, 3) + slider('t', 'الزمن t', 'time t', 2, 20, 1, 6), { m: v => v + ' kg', h: v => v.toFixed(1) + ' m', t: v => v + ' s' }, st, draw); L.box.remove();
    function draw() {
      g.innerHTML = ''; const N = 9, H = 20 + st.h * 18, x0 = 90, dx = 34; let d = `M${x0} 156`; for (let i = 0; i < N; i++) d += `v${-H / N}h${dx}`; d += `V156z`;
      el('path', { d, fill: COL.sky, opacity: .55 }, g); const X = x0 + N * dx;
      arrow(svg, g, [X + 26, 156], [X + 26, 158 - H], COL.mint, 3.5); txt(g, X + 62, 156 - H / 2, `h = ${st.h.toFixed(1)} m`, COL.mint, 15);
      const px = x0 + 4.5 * dx, py = 156 - 5 * H / N; el('circle', { cx: px, cy: py - 34, r: 8, fill: COL.yel }, g); el('path', { d: `M${px} ${py - 26}v14l-7 12M${px} ${py - 12}l9 10M${px - 9} ${py - 14}l9 -7l10 3`, fill: 'none', stroke: COL.yel, 'stroke-width': 4, 'stroke-linecap': 'round' }, g);
      const r = M.lift(st); L.read.innerHTML = `W = mgh = <b>${f(r.W, 'J', 0)}</b><br>P = W / t = <b>${f(r.P, 'W', 0)}</b> = <b>${f(r.P / 746, 'hp', 2)}</b>`;
    }
    L.show();
  };

  // ============ Sankey diagram ============
  /** total input `tot`, useful `use`; arrow widths ∝ energy */
  function sankey(svg, g, tot, use, unit) {
    const T = 92, u = T * use / tot, w = T - u, y = 18, xs = 250, tip = 500, xw = 330;
    el('rect', { x: 10, y, width: xs - 10, height: T, fill: COL.sky }, g);
    if (u) { const k = Math.max(9, u * .3); el('path', { d: `M${xs} ${y}H${tip}V${y - k * .7}L${tip + 40} ${y + u / 2}L${tip} ${y + u + k * .7}V${y + u}H${xs}z`, fill: COL.mint }, g); }
    if (w) { const k = Math.max(8, w * .25), r = 26, yb = 172; el('path', { d: `M${xs} ${y + u}H${xw}Q${xw + w + r} ${y + u} ${xw + w + r} ${y + T + r}V${yb}h${k}L${xw + r + w / 2} ${yb + 34}L${xw + r - k} ${yb}h${k}V${y + T + r}Q${xw + r} ${y + T} ${xw} ${y + T}H${xs}z`, fill: COL.cur }, g); }
    const ink = COL.navy, t = (x, yy, s, c, z = 17, a = 'middle') => { const e = el('text', { x, y: yy, direction: 'ltr', 'text-anchor': a, 'font-size': z, 'font-weight': 800, fill: c }, g); e.textContent = s; };
    t(126, y + T / 2 + 6, `${M.round(tot, 0)} ${unit}`, ink, 20);
    if (u >= 22) t(425, y + u / 2 + 6, `${M.round(use, 0)} ${unit}`, ink); else t(440, y + u + 26, `${M.round(use, 0)} ${unit}`, COL.mint);
    t(xw - 2, 190, `${M.round(tot - use, 0)} ${unit}`, COL.cur, 17, 'end');
    bi(g, 126, y + T + 24, 'الداخلة', 'input', COL.sky); bi(g, 515, y + u + 34, 'المفيدة', 'useful', COL.mint); bi(g, xw - 2, 168, 'المهدرة', 'wasted', COL.cur, 15, 'end');
  }
  K.MOUNT.sankeyfig = function (n) {
    n.classList.add('mk-board'); const svg = el('svg', { viewBox: '0 -8 560 222', role: 'img', 'aria-label': `Sankey diagram: input ${n.dataset.in}, useful ${n.dataset.use}` }, n), g = el('g', {}, svg);
    sankey(svg, g, +n.dataset.in, +n.dataset.use, n.dataset.unit || 'J');
  };
  K.MOUNT.sankey = function (n) {
    const svg = el('svg', { viewBox: '0 -56 560 270', role: 'img', 'aria-label': 'Sankey diagram with arrow widths in proportion to energy' }, n), g = el('g', {}, svg), st = { e: 100, q: 60 };
    const L = lab(n, slider('e', 'الطاقة الداخلة', 'total input', 100, 2000, 100, 100) + slider('q', 'الكفاءة η', 'efficiency η', 5, 95, 5, 60), { e: v => v + ' J', q: v => v + '%' }, st, draw);
    const tick = tasker(L.box, [
      { text: tr('خلّي المهدر قد المفيد بالظبط', 'Make the wasted energy equal the useful energy'), test: () => st.q === 50 },
      { text: tr('خلّي المهدر ربع المفيد', 'Make the wasted energy a quarter of the useful energy'), test: () => st.q === 80 },
      { text: tr('جهاز داخل له 2000 J وبيطلّع 1500 J مفيدة', 'A device that takes in 2000 J and gives 1500 J of useful energy'), test: () => st.e === 2000 && st.q === 75 }]);
    function draw() {
      g.innerHTML = ''; const use = st.e * st.q / 100; sankey(svg, g, st.e, use, 'J');
      L.read.innerHTML = `${st.e} J = <b>${f(use, 'J', 0)}</b> + <b>${f(st.e - use, 'J', 0)}</b><br>η = ${M.round(use, 0)} / ${st.e} = <b>${(st.q / 100).toFixed(2)}</b> = <b>${st.q}%</b>`; tick();
    }
    L.show();
  };

  // ============ phone landing ============
  K.MOUNT.drop = function (n) {
    const VW = 560, VH = 224, svg = el('svg', { viewBox: `0 0 ${VW} ${VH}`, role: 'img', 'aria-label': 'A phone lands; the force-time rectangle keeps the same area' }, n), g = el('g', {}, svg), st = { h: 1, d: 5 }, m = .2;
    const SURF = [['بلاط', 'tiles', 5], ['سجادة', 'carpet', 25], ['مرتبة', 'mattress', 100]];
    const L = lab(n, slider('h', 'ارتفاع السقوط h', 'drop height h', .5, 2, .5, 1) + slider('d', 'زمن التوقف Δt', 'stopping time Δt', 5, 200, 5, 5), { h: v => v.toFixed(1) + ' m', d: v => v + ' ms' }, st, draw,
      `<div class="mk-bar">${SURF.map(s => `<button class="mk-pill" type="button" data-s="${s[2]}">${tr(s[0], s[1])}</button>`).join('')}</div>`);
    const r = () => { const v = Math.sqrt(2 * M.G * st.h), p = m * v; return { v, p, F: M.avgForce(p, st.d / 1000) }; };
    const seen = [], tick = tasker(L.box, [
      { text: tr('قلّل القوة لأقل من 10 N من غير ما تغيّر الارتفاع 1.0 m', 'Bring the force below 10 N while the height stays 1.0 m'), test: () => st.h === 1 && r().F < 10 },
      { text: tr('ضاعف زمن التوقف: القوة حصلها إيه؟', 'Double the stopping time: what happens to the force?'), test: () => seen.some(a => seen.some(b => a.h === b.h && b.d === 2 * a.d)) },
      { text: tr('كبّر المساحة نفسها (الدفع): إيه اللي لازم يتغير؟', 'Make the area itself (the impulse) larger: what must change?'), test: () => st.h > 1 }]);
    L.ui.querySelectorAll('[data-s]').forEach(b => { b.onclick = () => { const i = L.ui.querySelector('[data-k="d"]'); i.value = b.dataset.s; i.dispatchEvent(new Event('input', { bubbles: true })); }; });
    function draw() {
      g.innerHTML = ''; const q = r(), soft = Math.min(1, st.d / 120), y0 = 196;
      // phone + surface
      const dip = soft * 26, sy = 150; el('path', { d: `M14 ${sy}Q60 ${sy} 74 ${sy + dip * .6}Q100 ${sy + dip * 1.3} 126 ${sy + dip * .6}Q140 ${sy} 186 ${sy}V${y0 + 14}H14z`, fill: soft > .35 ? COL.sky : COL.dim || COL.ink, opacity: .6 }, g);
      el('rect', { x: 72, y: sy - 14 + dip * .95, width: 56, height: 13, rx: 4, fill: '#FFFBF3', stroke: COL.navy, 'stroke-width': 2 }, g);
      el('line', { x1: 100, x2: 100, y1: 118 - st.h * 42 + 10, y2: sy - 56 + 20, stroke: COL.ink, 'stroke-width': 1.5, 'stroke-dasharray': '4 5' }, g); el('rect', { x: 72, y: 112 - st.h * 42, width: 56, height: 13, rx: 4, fill: '#FFFBF3', opacity: .45 }, g);
      txt(g, 26, 100, `h = ${st.h.toFixed(1)} m`, COL.ink, 13, 'start');
      const fl = Math.min(74, 8 + q.F * .36); arrow(svg, g, [150, sy + dip * .5], [150, sy + dip * .5 - fl], COL.cur, 5); txt(g, 170, sy + dip * .5 - fl + 2, 'F', COL.cur, 16);
      // F–t graph: the area is the impulse
      const gx = 232, kx = 290 / 200, ky = .62; arrow(svg, g, [gx, y0], [VW - 12, y0], COL.ink, 2); arrow(svg, g, [gx, y0], [gx, 14], COL.ink, 2); txt(g, gx - 14, 18, 'F', COL.ink, 14); txt(g, VW - 14, y0 + 16, 't', COL.ink, 14);
      const wd = st.d * kx, ht = Math.min(170, q.F * ky); el('rect', { x: gx + 1, y: y0 - ht, width: wd, height: ht, fill: COL.yel, opacity: .55, stroke: COL.yel, 'stroke-width': 2 }, g);
      txt(g, gx + wd + 12, Math.max(24, Math.min(y0 - 14, y0 - ht + 4)), f(q.F, 'N', q.F < 10 ? 1 : 0), COL.cur, 16, 'start'); bi(g, gx + 190, 104, 'المساحة = الدفع', 'area = impulse', COL.yel); txt(g, gx + 190, 128, f(q.p, 'N s', 2), COL.yel, 17);
      txt(g, gx + wd / 2 + (wd < 40 ? 14 : 0), y0 + 16, `${st.d} ms`, COL.mint, 13);
      if (st.touched) seen.push({ h: st.h, d: st.d });
      L.read.innerHTML = `Δp = mv = <b>${f(q.p, 'N s', 2)}</b><br>F = Δp / Δt = <b>${f(q.F, 'N', q.F < 10 ? 1 : 0)}</b>`; tick();
    }
    L.show();
  };

  // ============ ball and bat ============
  K.MOUNT.bat = function (n) {
    const VW = 560, VH = 270, O = [300, 190], S = 88, m = .06, svg = el('svg', { viewBox: `0 0 ${VW} ${VH}`, role: 'img', 'aria-label': 'Momentum before and after the hit, and the impulse as a vector' }, n), g = el('g', {}, svg), st = { v: 20, a: 90 };
    const L = lab(n, slider('v', 'السرعة بعد الضربة', 'speed after the hit', 0, 30, 5, 20) + slider('a', 'زاوية الارتداد مع الاتجاه الأصلي', 'angle from the original direction', 0, 180, 15, 90), { v: v => v + ' m s⁻¹', a: v => v + '°' }, st, draw);
    const r = () => M.impulse(m, M.vec(20, 0), M.polar(st.v, st.a));
    const tick = tasker(L.box, [
      { text: tr('الكورة اتمسكت: الدفع كام؟', 'The ball is caught: what is the impulse?'), test: () => st.v === 0 && st.touched },
      { text: tr('بنفس السرعة 20، اعمل أكبر دفع ممكن', 'Keep the speed at 20 and make the largest impulse'), test: () => st.v === 20 && st.a === 180 },
      { text: tr('خلّي الدفع صفر والكورة لسه ماشية', 'Make the impulse zero with the ball still moving'), test: () => r().mag < 1e-6 }]);
    function draw() {
      g.innerHTML = ''; const q = r(), P = v => [O[0] + v.x * S, O[1] - v.y * S], vf = P(q.p2), Jv = P(q.J);
      el('line', { x1: 10, x2: VW - 10, y1: O[1], y2: O[1], stroke: COL.ink, 'stroke-width': 1.5, 'stroke-dasharray': '5 6', opacity: .5 }, g);
      arrow(svg, g, [O[0] - 1.2 * S - 60, O[1] + 26], [O[0] - 60, O[1] + 26], COL.sky, 5); txt(g, O[0] - 60 - .6 * S, O[1] + 48, sub('p', 'i') + '<tspan dy="-4"> = 1.2 N s</tspan>', COL.sky, 15);
      if (st.v) { arrow(svg, g, O, vf, COL.cur, 5); }
      if (q.mag > .02) {                                                              // −pᵢ added to p_f gives J
        if (st.v) { arrow(svg, g, vf, Jv, COL.sky, 3, '7 6'); } const dy = Math.abs(q.J.y) < .02 ? -22 : 0; arrow(svg, g, [O[0], O[1] + dy], [Jv[0], Jv[1] + dy], COL.yel, 5.5);
        const u = [(Jv[0] - O[0]) / (q.mag * S), (Jv[1] - O[1]) / (q.mag * S)], flat = Math.abs(u[1]) < .2; txt(g, (O[0] + Jv[0]) / 2 + (flat ? 0 : u[1] * 22), (O[1] + Jv[1]) / 2 + (dy ? -42 : flat ? -18 : -u[0] * 22 + 4), 'J', COL.yel, 19);
      }
      if (st.v) { const a = st.a * M.RAD, R = Math.hypot(vf[0] - O[0], vf[1] - O[1]); txt(g, O[0] + Math.cos(a) * (R + 20), O[1] - Math.sin(a) * (R + 16), sub('p', 'f'), COL.cur, 16); }
      el('circle', { cx: O[0], cy: O[1], r: 9, fill: '#FFFBF3', stroke: COL.navy, 'stroke-width': 2.5 }, g);
      L.read.innerHTML = `J = p<sub>f</sub> − p<sub>i</sub> = <b>${f(q.mag, 'N s', 2)}</b>${q.dir == null ? '' : ` · <b>${f(q.dir, '°', 0).replace(' °', '°')}</b>`}`; tick();
    }
    L.show();
  };
})();
