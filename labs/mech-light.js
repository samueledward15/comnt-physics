/* Comnt Mechanics Kit · refraction of light and total internal reflection (lesson 2-9). Needs mech-osc.js.
 *   <div data-mk="tir"></div>       a ray inside water, glass or diamond meets the surface: find the critical angle (book p.136)
 *   <div data-mk="medium"></div>    light enters a medium: speed and wavelength shrink, frequency does not (book p.137–138)
 *   <div data-mk="disc"></div>      hide an underwater lamp with the smallest disc (book p.138–141)
 *   <div data-mk="fiber"></div>     light in the core of an optical fibre (book p.140) */
(function () {
  'use strict';
  const M = window.ComntMech, K = window.MechKit, { el, arrow, label, tr, COL, slider, tasker, lab } = K, { loop, dash, pill, quiet } = K.osc;
  const CREAM = '#FFFBF3', RAD = Math.PI / 180, near = (a, b, t = 1e-6) => Math.abs(a - b) < t, isEn = () => document.documentElement.dataset.exam === 'en', on = (L, k) => L.ui.querySelectorAll('[data-b]').forEach(b => b.classList.toggle('is-on', b.dataset.b === k));
  const beam = (g, p, q, o, c = COL.yel) => { if (o < .01) return; el('line', { x1: p[0], y1: p[1], x2: q[0], y2: q[1], stroke: c, 'stroke-width': 2 + 5 * Math.sqrt(o), 'stroke-linecap': 'round', opacity: .3 + .7 * Math.sqrt(o) }, g); };
  const arc = (g, P, a, up, right, r, c, txt) => { if (a < 4) return; const y = up ? -1 : 1, x = right ? 1 : -1; el('path', { d: `M${P[0]} ${P[1] + y * r}A${r} ${r} 0 0 ${up === right ? 1 : 0} ${P[0] + x * r * Math.sin(a * RAD)} ${P[1] + y * r * Math.cos(a * RAD)}`, fill: 'none', stroke: c, 'stroke-width': 3 }, g); label(g, P[0] + x * (r + 24) * Math.sin(a * RAD / 2), P[1] + y * (r + 20) * Math.cos(a * RAD / 2), txt, c, 16); };

  // ============ total internal reflection ============
  K.MOUNT.tir = function (n) {
    const MED = { w: [1.33, 'ميّه', 'water'], g: [1.5, 'زجاج', 'glass'], d: [2.42, 'ألماس', 'diamond'] }, P = [270, 150], svg = el('svg', { viewBox: '0 0 560 296', role: 'img', 'aria-label': 'A ray meets the surface between a dense medium below and air above; part is refracted and part is reflected' }, n);
    el('rect', { x: 0, y: P[1], width: 560, height: 146, fill: COL.water, opacity: .85 }, svg); el('line', { x1: 0, x2: 560, y1: P[1], y2: P[1], stroke: COL.ink, 'stroke-width': 3 }, svg); const g = el('g', {}, svg);
    const st = { t: 20, k: 'w', dir: 'up', ok: new Set() }, calc = () => { const m = MED[st.k][0]; return st.dir === 'up' ? M.light({ n1: m, n2: 1, t1: st.t }) : M.light({ n1: 1, n2: m, t1: st.t }); };
    const L = lab(n, slider('t', 'زاوية السقوط', 'angle of incidence', 0, 85, 1, 20), { t: v => v + '°' }, st, () => { const c = calc(), crit = M.critical(MED[st.k][0]); if (st.touched && st.dir === 'up') { if (Math.abs(st.t - crit) < .8) st.ok.add(st.k); if (c.t2 == null && st.t > crit + .8) st.ok.add('in'); } if (st.touched && st.dir === 'down' && st.t >= 80) st.ok.add('down'); read(); }, `<div class="mk-bar">${pill('w', 'ميّه', 'Water', 1)}${pill('g', 'زجاج', 'Glass', 1)}${pill('d', 'ألماس', 'Diamond', 1)}<button class="mk-pill" type="button" data-dir>${tr('اقلب الاتجاه', 'Reverse direction')}</button></div>`);
    const tick = tasker(L.box, [
      { text: tr('في الميّه: زوّد الزاوية لحد ما الشعاع اللي طالع <b>يلمس السطح</b>', 'In water: increase the angle until the refracted ray <b>grazes the surface</b>'), test: () => st.ok.has('w') },
      { text: tr('زوّد كمان درجة أو اتنين: الضوء راح فين؟', 'Go a degree or two further: where does the light go?'), test: () => st.ok.has('in') },
      { text: tr('اقلب الاتجاه (من الهوا): فيه زاوية الضوء مبيدخلش عندها؟', 'Reverse it (from air): is there an angle at which light cannot enter?'), test: () => st.ok.has('down') }]);
    L.ui.querySelectorAll('[data-b]').forEach(b => b.onclick = () => { st.k = b.dataset.b; read(); }); L.ui.querySelector('[data-dir]').onclick = e => { st.dir = st.dir === 'up' ? 'down' : 'up'; e.currentTarget.classList.toggle('is-on', st.dir === 'down'); read(); };
    function read() {
      const c = calc(), m = MED[st.k], cr = M.critical(m[0]), R = Math.round(c.R * 100); on(L, st.k);
      L.read.innerHTML = (Math.abs(st.t - cr) < .8 && st.dir === 'up' ? tr(`دي <b>الزاوية الحرجة</b>: حوالي <bdi dir="ltr">${cr.toFixed(0)}°</bdi>`, `This is the <b>critical angle</b>: about ${cr.toFixed(0)}°`) : c.t2 == null ? tr('<b>انعكاس كلي داخلي</b>: مفيش شعاع منكسر', '<b>Total internal reflection</b>: no refracted ray') : `n = <b>${m[0]}</b> · θ₁ = <b>${st.t}°</b> · θ₂ = <b>${c.t2.toFixed(0)}°</b>`) + `<br><b>${R} %</b> ${tr('(من الضوء انعكس)', '(of the light is reflected)')}`; tick(); draw();
    }
    function draw() {
      g.innerHTML = ''; const c = calc(), m = MED[st.k], up = st.dir === 'up', y = up ? 1 : -1, s = Math.sin(st.t * RAD), k = Math.cos(st.t * RAD), R = 132; dash(g, P[0], 14, P[0], 286);
      const from = [P[0] - s * R, P[1] + y * k * R], refl = [P[0] + s * R, P[1] + y * k * R]; beam(g, from, P, 1); arrow(svg, g, from, [P[0] - s * R * .45, P[1] + y * k * R * .45], COL.yel, 6); beam(g, P, refl, c.R, COL.cur);
      if (c.t2 != null) { const a = c.t2 * RAD, q = [P[0] + Math.sin(a) * R, P[1] - y * Math.cos(a) * R]; beam(g, P, q, 1 - c.R); arc(g, P, c.t2, up, true, 42, COL.mint, 'θ₂'); } arc(g, P, st.t, !up, false, 42, COL.yel, 'θ₁');
      label(g, 60, 30, isEn() ? 'air' : 'هوا', COL.ink, 17); label(g, 60, 276, isEn() ? m[2] : m[1], COL.ink, 17);
    }
    L.show(); read();
  };

  // ============ speed and wavelength in a medium ============
  K.MOUNT.medium = function (n) {
    const X0 = 20, XB = 240, X1 = 540, Y = 118, svg = el('svg', { viewBox: '0 0 560 196', role: 'img', 'aria-label': 'A light wave passes from air into a medium; inside the medium the wavelength is shorter' }, n); el('rect', { x: XB, y: 66, width: 560 - XB, height: 104, fill: COL.water, opacity: .9 }, svg); el('line', { x1: XB, x2: XB, y1: 60, y2: 176, stroke: COL.ink, 'stroke-width': 3 }, svg);
    const g = el('g', {}, svg), st = { n: 1, l: 500, t: 0, ok: new Set() }, col = l => l < 440 ? '#8E7CFF' : l < 490 ? '#5AA9FF' : l < 570 ? '#5FD08A' : l < 595 ? '#EFD349' : l < 630 ? '#FFA94D' : '#FF6B5E';
    const L = lab(n, slider('n', 'معامل الانكسار n', 'refractive index n', 1, 2.5, .1, 1) + slider('l', 'الطول الموجي في الهوا', 'wavelength in air', 400, 700, 20, 500), { n: v => v.toFixed(1), l: v => v + ' nm' }, st, () => { if (st.touched) { if (near(st.n, 1.5) && st.l === 600) st.ok.add('ex'); if (near(st.n, 2)) st.ok.add('half'); } read(); }); quiet(L);
    const tick = tasker(L.box, [
      { text: tr('مثال الكتاب: <bdi dir="ltr">n = 1.5</bdi> و<bdi dir="ltr">600 nm</bdi>. السرعة وλ جوه بقوا كام؟', 'Book example: n = 1.5 and 600 nm. What are the speed and λ inside?'), test: () => st.ok.has('ex') },
      { text: tr('خلّي الضوء يمشي بنص سرعته: n كام؟', 'Make light travel at half its speed: what is n?'), test: () => st.ok.has('half') }]);
    function read() { L.read.innerHTML = `v = c / n = 3.0 / ${st.n.toFixed(1)} = <b>${(3 / st.n).toFixed(1)} × 10⁸ m s⁻¹</b><br>λ = λ₀ / n = ${st.l} / ${st.n.toFixed(1)} = <b>${(st.l / st.n).toFixed(0)} nm</b>`; tick(); }
    function draw(dt) {
      st.t += dt * .55; g.innerHTML = ''; const l1 = st.l * .11, l2 = l1 / st.n, p = [], ph = x => x < XB ? (x - XB) / l1 : (x - XB) / l2; for (let x = X0; x <= X1; x += 1.5) p.push(`${x},${(Y - 30 * Math.sin(2 * Math.PI * (ph(x) - st.t))).toFixed(1)}`); el('polyline', { points: p.join(' '), fill: 'none', stroke: col(st.l), 'stroke-width': 4, 'stroke-linejoin': 'round' }, g);
      label(g, 120, 44, isEn() ? 'air' : 'هوا', COL.ink, 16); label(g, 300, 44, isEn() ? 'medium' : 'الوسط', COL.ink, 16); [[XB - l1 - 40, l1, 'λ₀'], [XB + 60, l2, 'λ']].forEach(([x, w, t]) => { el('line', { x1: x, x2: x + w, y1: 164, y2: 164, stroke: COL.yel, 'stroke-width': 3 }, g); [x, x + w].forEach(k => el('line', { x1: k, x2: k, y1: 158, y2: 170, stroke: COL.yel, 'stroke-width': 3 }, g)); label(g, x + w / 2, 184, t, COL.yel, 16); });
    }
    L.show(); loop(n, draw);
  };

  // ============ hide the lamp ============
  K.MOUNT.disc = function (n) {
    const N = { a: [Math.SQRT2, '√2'], b: [Math.sqrt(5), '√5'], c: [1.5, '1.5'] }, X = 270, Y = 104, S = 330, svg = el('svg', { viewBox: '0 0 560 292', role: 'img', 'aria-label': 'A lamp under the surface with a floating disc above it; rays outside the disc escape unless they are beyond the critical angle' }, n);
    el('rect', { x: 0, y: Y, width: 560, height: 188, fill: COL.water, opacity: .85 }, svg); el('line', { x1: 0, x2: 560, y1: Y, y2: Y, stroke: COL.ink, 'stroke-width': 3 }, svg); const g = el('g', {}, svg), st = { h: .3, r: .1, k: 'a', ok: new Set() }, rc = () => M.disc(st.h, N[st.k][0]);
    const L = lab(n, slider('h', 'عمق اللمبة h', 'depth of the lamp h', .1, .5, .05, .3) + slider('r', 'نصف قطر القرص r', 'radius of the disc r', 0, .6, .01, .1), { h: v => v.toFixed(2) + ' m', r: v => v.toFixed(2) + ' m' }, st, () => read(), `<div class="mk-bar">${Object.keys(N).map(k => pill(k, 'n = ' + N[k][1], 'n = ' + N[k][1], 1)).join('')}</div>`);
    const tick = tasker(L.box, [
      { text: tr('ص 139: عمق <bdi dir="ltr">0.30 m</bdi> و<bdi dir="ltr">n = √2</bdi>. أصغر قرص يخبّي اللمبة؟', 'p. 139: depth 0.30 m, n = √2. The smallest disc that hides the lamp?'), test: () => st.ok.has('a') },
      { text: tr('ص 141: <bdi dir="ltr">0.20 m</bdi> و<bdi dir="ltr">n = √5</bdi>', 'p. 141: 0.20 m and n = √5'), test: () => st.ok.has('b') }]);
    L.ui.querySelectorAll('[data-b]').forEach(b => b.onclick = () => { st.k = b.dataset.b; read(); });
    function read() {
      const c = rc(), d = st.r - c, just = Math.abs(d) < .0051; if (st.touched && just && st.k === 'a' && near(st.h, .3)) st.ok.add('a'); if (st.touched && just && st.k === 'b' && near(st.h, .2)) st.ok.add('b'); on(L, st.k);
      L.read.innerHTML = `sin θc = 1 / ${N[st.k][1]} → θc = <b>${M.critical(N[st.k][0]).toFixed(0)}°</b><br>${just ? `r = <b>${st.r.toFixed(2)} m</b> ${tr('✓ أصغر قرص يخبّيها', '✓ the smallest disc that hides it')}` : d < 0 ? tr('لسه فيه ضوء بيهرب حوالين القرص', 'Some light still escapes around the disc') : tr('مستخبية، بس القرص أكبر من اللازم', 'Hidden, but the disc is larger than it needs to be')}`; tick(); draw();
    }
    function draw() {
      g.innerHTML = ''; const q = [X, Y + st.h * S], m = N[st.k][0], c = rc(); for (let a = -78; a <= 78; a += 6) { const x = st.h * Math.tan(a * RAD), P = [X + x * S, Y], blocked = Math.abs(x) <= st.r, o = M.light({ n1: m, n2: 1, t1: Math.abs(a) }); if (Math.abs(x) > .85) { const e = [X + Math.sign(a) * 290, q[1] - 290 / Math.tan(Math.abs(a) * RAD)]; beam(g, q, e, .12); continue; }
        beam(g, q, P, blocked ? .12 : .35); if (blocked) continue; if (o.t2 == null) beam(g, P, [P[0] + Math.sin(a * RAD) * 70, Y + Math.cos(a * RAD) * 70], .3, COL.cur); else beam(g, P, [P[0] + Math.sign(a) * Math.sin(o.t2 * RAD) * 84, Y - Math.cos(o.t2 * RAD) * 84], .6, COL.yel); }
      el('rect', { x: X - st.r * S, y: Y - 7, width: Math.max(2, st.r * S * 2), height: 10, rx: 4, fill: COL.org, stroke: COL.navy, 'stroke-width': 2 }, g); el('circle', { cx: q[0], cy: q[1], r: 10, fill: COL.yel, stroke: COL.navy, 'stroke-width': 3 }, g); dash(g, X, Y, X, q[1]); label(g, X + 24, (Y + q[1]) / 2 + 8, 'h', COL.ink, 17); if (st.r > .08) label(g, X + st.r * S / 2, Y - 20, 'r', COL.org, 17); label(g, 50, 30, isEn() ? 'air' : 'هوا', COL.ink, 16); label(g, 50, 276, isEn() ? 'water' : 'ميّه', COL.ink, 16);
    }
    L.show(); read();
  };

  // ============ optical fibre ============
  K.MOUNT.fiber = function (n) {
    const N1 = 1.5, X0 = 26, X1 = 534, YT = 92, YB = 172, svg = el('svg', { viewBox: '0 0 560 236', role: 'img', 'aria-label': 'A ray inside the core of an optical fibre bounces between the walls; light leaks out if the angle is smaller than the critical angle' }, n), g = el('g', {}, svg);
    const st = { t: 40, c: 1.3, ok: new Set() }, calc = () => M.light({ n1: N1, n2: st.c, t1: st.t });
    const L = lab(n, slider('t', 'زاوية السقوط على الجدار', 'angle at the wall', 30, 88, 1, 40) + slider('c', 'معامل انكسار الغلاف', 'index of the cladding', 1, 1.7, .05, 1.3), { t: v => v + '°', c: v => v.toFixed(2) }, st, () => { const c = calc(); if (st.touched) { if (c.t2 == null) st.ok.add('in'); if (st.c > N1 && st.t >= 80) st.ok.add('bad'); } read(); });
    const tick = tasker(L.box, [
      { text: tr('خلّي الضوء يوصل آخر الليف من غير ما ينقص', 'Get the light to the far end without any loss'), test: () => st.ok.has('in') },
      { text: tr('خلّي الغلاف أعلى من اللب (<bdi dir="ltr">1.5</bdi>) وجرّب لحد 80 درجة: ينفع؟', 'Make the cladding index higher than the core (1.5) and try up to 80°: does it work?'), test: () => st.ok.has('bad') }]);
    const hops = () => Math.floor((X1 - X0 - 20) / ((YB - YT) * Math.tan(st.t * RAD)));
    function read() { const c = calc(), cr = M.critical(N1, st.c), left = Math.pow(c.R, Math.max(1, hops())); L.read.innerHTML = `${cr == null ? tr('الغلاف مش أقل من اللب: <b>مفيش زاوية حرجة</b>', 'The cladding is not below the core: <b>no critical angle</b>') : `θc = <b>${cr.toFixed(0)}°</b> · θ = <b>${st.t}°</b>`}<br><b>${c.t2 == null ? 100 : Math.round(left * 100)} %</b> ${tr('(من الضوء وصل للآخر)', '(of the light reaches the end)')}`; tick(); draw(c); }
    function draw(c) {
      g.innerHTML = ''; el('rect', { x: X0, y: YT - 30, width: X1 - X0, height: YB - YT + 60, rx: 6, fill: COL.bank, opacity: .55 }, g); el('rect', { x: X0, y: YT, width: X1 - X0, height: YB - YT, fill: COL.water }, g); const dx = (YB - YT) * Math.tan(st.t * RAD); let x = X0, y = (YT + YB) / 2, d = -1, I = 1, first = true;
      for (let i = 0; i < 40 && x < X1 && I > .015; i++) { const step = first ? dx / 2 : dx, Y = d < 0 ? YT : YB, e = x + step, f = Math.min(1, (X1 - x) / step); beam(g, [x, y], [x + step * f, y + (Y - y) * f], I); if (f < 1) break; if (c.t2 != null) { const a = c.t2 * RAD; beam(g, [e, Y], [e + Math.sin(a) * 54, Y + d * Math.cos(a) * 54], I * (1 - c.R) * .8, COL.cur); I *= c.R; } x = e; y = Y; d = -d; first = false; }
      label(g, 74, YB + 16, isEn() ? 'cladding' : 'الغلاف', CREAM, 14); label(g, 480, YB - 16, isEn() ? 'core 1.50' : 'اللب 1.50', CREAM, 14);
    }
    L.show(); read();
  };
})();
