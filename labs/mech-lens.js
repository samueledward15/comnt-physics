/* Comnt Mechanics Kit · thin lenses (lesson 2-10). Needs mech-osc.js.
 *   <div data-mk="mag"></div>       a magnifier lifted off a newspaper word: upright and larger, then upside down (book p.142)
 *   <div data-mk="lens"></div>      ray diagram: move the object, change f, convex or concave (book p.144–146)
 *   <div data-mk="lgrid"></div>     put the image where the rays meet: the four figures of p.148
 *   <div data-mk="bench"></div>     candle, lens and screen: find every sharp position, then cover the lens (book p.143, 147, 148) */
(function () {
  'use strict';
  const M = window.ComntMech, K = window.MechKit, { el, arrow, label, tr, COL, slider, tasker, lab } = K, { dash, pill } = K.osc;
  const CREAM = '#FFFBF3', near = (a, b, t = 1e-6) => Math.abs(a - b) < t, isEn = () => document.documentElement.dataset.exam === 'en', on = (L, k) => L.ui.querySelectorAll('[data-b]').forEach(b => b.classList.toggle('is-on', b.dataset.b === k)), sg = v => (v < 0 ? '−' : '') + Math.abs(v).toFixed(1);
  const clip = (svg, w, h) => { const id = 'ln' + Math.random().toString(36).slice(2, 7); el('rect', { width: w, height: h }, el('clipPath', { id }, svg.querySelector('defs') || el('defs', {}, svg))); return `url(#${id})`; };
  /** a lens shape centred at (x, y), half height H */
  const glass = (g, x, y, H, kind, o = .45) => el('path', { d: kind === 'convex' ? `M${x} ${y - H}Q${x + 22} ${y} ${x} ${y + H}Q${x - 22} ${y} ${x} ${y - H}z` : `M${x - 13} ${y - H}H${x + 13}Q${x - 3} ${y} ${x + 13} ${y + H}H${x - 13}Q${x + 3} ${y} ${x - 13} ${y - H}z`, fill: COL.sky, 'fill-opacity': o, stroke: COL.sky, 'stroke-width': 2.5, 'stroke-linejoin': 'round' }, g);
  const ln = (g, p, q, c, w = 3, d) => el('line', { x1: p[0], y1: p[1], x2: q[0], y2: q[1], stroke: c, 'stroke-width': w, 'stroke-dasharray': d || null }, g);
  const obj = (svg, g, x, y0, y1, c) => arrow(svg, g, [x, y0], [x, y1], c, 5.5);

  // ============ magnifier on a newspaper ============
  K.MOUNT.mag = function (n) {
    const F = 10, svg = el('svg', { viewBox: '0 0 560 252', role: 'img', 'aria-label': 'A word seen through a magnifying glass held at a chosen distance above the page' }, n), cp = 'mg' + Math.random().toString(36).slice(2, 7); el('circle', { cx: 172, cy: 126, r: 96 }, el('clipPath', { id: cp }, el('defs', {}, svg))); const g = el('g', {}, svg);
    const st = { a: 2, ok: new Set() };
    const L = lab(n, slider('a', 'ارتفاع العدسة عن الصفحة', 'height of the lens', 1, 40, 1, 2), { a: v => v + ' cm' }, st, () => { if (st.touched) { if (st.a >= 5 && st.a < F) st.ok.add('v'); if (st.a > F + 1) st.ok.add('i'); if (st.a > 2 * F) st.ok.add('s'); } read(); });
    const tick = tasker(L.box, [
      { text: tr('ارفعها شوية: الكلمة بتكبر وهي لسه <b>معدولة</b>', 'Lift it a little: the word grows and stays <b>upright</b>'), test: () => st.ok.has('v') },
      { text: tr('عدّي 10 cm: حصل إيه للكلمة؟', 'Go past 10 cm: what happens to the word?'), test: () => st.ok.has('i') },
      { text: tr('كمّل لحد ما تبقى مقلوبة و<b>أصغر</b> من الأصل', 'Go on until it is upside down and <b>smaller</b> than the original'), test: () => st.ok.has('s') }]);
    function read() { const q = M.lens({ a: st.a, f: F }), m = q.M; L.read.innerHTML = q.b === Infinity ? tr('هنا بالظبط مفيش صورة: الأشعة طالعة متوازية', 'Exactly here there is no image: the rays leave parallel') : `<b>× ${m.toFixed(1)}</b> ${tr('(التكبير)', '(magnification)')}<br>${q.real ? tr(`مقلوبة و${m > 1.005 ? 'مكبّرة' : m < .995 ? 'مصغّرة' : 'بنفس الحجم'}`, `Upside down and ${m > 1.005 ? 'larger' : m < .995 ? 'smaller' : 'the same size'}`) : tr('معدولة ومكبّرة', 'Upright and larger')}`; tick(); draw(q); }
    function draw(q) {
      g.innerHTML = ''; el('rect', { x: 20, y: 14, width: 310, height: 224, rx: 6, fill: CREAM }, g); for (let i = 0; i < 9; i++) el('line', { x1: 36, x2: 314 - (i % 3) * 26, y1: 36 + i * 23, y2: 36 + i * 23, stroke: '#9AA7B5', 'stroke-width': 4, opacity: .5 }, g); el('circle', { cx: 172, cy: 126, r: 96, fill: '#EAF5FF', stroke: COL.navy, 'stroke-width': 10 }, g); el('path', { d: 'M244 196l54 46', stroke: COL.navy, 'stroke-width': 16, 'stroke-linecap': 'round' }, g);
      const w = el('g', { 'clip-path': `url(#${cp})` }, g), m = q.b === Infinity ? 0 : (q.real ? -1 : 1) * Math.min(q.M, 7); if (m) { const t = el('text', { transform: `translate(172 126) scale(${m})`, 'text-anchor': 'middle', 'dominant-baseline': 'central', 'font-size': 26, 'font-weight': 800, fill: COL.navy }, w); t.textContent = isEn() ? 'NEWS' : 'العلوم'; if (st.a === F + 1 || st.a === F - 1) t.setAttribute('opacity', .55); } else el('circle', { cx: 172, cy: 126, r: 92, fill: '#C3CEDA' }, w);
      const Y = y => 222 - y * 3.7; ln(g, [430, 226], [548, 226], CREAM, 5); const q1 = el('g', {}, g); el('ellipse', { cx: 488, cy: Y(st.a), rx: 38, ry: 7, fill: COL.sky, stroke: CREAM, 'stroke-width': 2 }, q1); ln(g, [540, 222], [540, Y(F)], COL.org, 3); label(g, 520, Y(F) - 12 < Y(st.a) + 16 && Y(F) - 12 > Y(st.a) - 16 ? Y(F) + 16 : Y(F) - 12, 'f', COL.org, 16);
    }
    L.show(); read();
  };

  // ============ ray diagram ============
  K.MOUNT.lens = function (n) {
    const X = 292, Y = 150, S = 4.2, H = 9, svg = el('svg', { viewBox: '0 0 560 296', role: 'img', 'aria-label': 'Ray diagram of a thin lens with an object arrow, two principal rays and the image' }, n), g = el('g', { 'clip-path': clip(svg, 560, 296) }, svg); svg.style.touchAction = 'pan-y';
    const st = { a: 50, f: 15, k: 'convex', ok: new Set(), far: new Set() }, q = () => M.lens({ a: st.a, f: st.f, kind: st.k });
    const L = lab(n, slider('a', 'بُعد الجسم a', 'object distance a', 3, 64, 1, 50) + slider('f', 'البُعد البؤري f', 'focal length f', 10, 25, 1, 15), { a: v => v + ' cm', f: v => v + ' cm' }, st, () => note(), `<div class="mk-bar">${pill('convex', 'محدبة', 'Convex', 1)}${pill('concave', 'مقعرة', 'Concave', 1)}</div>`);
    const tick = tasker(L.box, [
      { text: tr('محدبة: خلّي الصورة <b>بنفس حجم</b> الجسم. الجسم فين؟', 'Convex: make the image the <b>same size</b> as the object. Where is the object?'), test: () => st.ok.has('same') },
      { text: tr('محدبة: هات صورة معدولة ومكبّرة', 'Convex: get an upright, enlarged image'), test: () => st.ok.has('up') },
      { text: tr('مقعرة: جرّب قريب وبعيد. ينفع صورة مكبّرة؟', 'Concave: try near and far. Can the image be larger?'), test: () => st.far.has('n') && st.far.has('f') }]);
    L.ui.querySelectorAll('[data-b]').forEach(b => b.onclick = () => { st.k = b.dataset.b; note(); });
    const drag = e => { const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM().inverse()), i = L.ui.querySelector('[data-k=a]'); i.value = Math.max(3, Math.min(64, Math.round((X - p.x) / S))); i.dispatchEvent(new Event('input', { bubbles: true })); };
    svg.addEventListener('pointerdown', e => { svg.setPointerCapture(e.pointerId); st.drag = true; drag(e); }); svg.addEventListener('pointermove', e => { if (st.drag) drag(e); }); ['pointerup', 'pointercancel'].forEach(k => svg.addEventListener(k, () => { st.drag = false; }));
    function note() { const c = q(); if (st.touched) { if (st.k === 'convex' && near(st.a, 2 * st.f)) st.ok.add('same'); if (st.k === 'convex' && st.a < st.f) st.ok.add('up'); if (st.k === 'concave') { if (st.a <= 8) st.far.add('n'); if (st.a >= 40) st.far.add('f'); } } read(c); }
    function read(c) { on(L, st.k); const inf = c.b === Infinity; L.read.innerHTML = inf ? tr('الجسم عند F: الأشعة طالعة <b>متوازية</b>، والصورة في اللانهاية', 'The object is at F: the rays leave <b>parallel</b> and the image is at infinity') : `b = <b>${sg(c.b)} cm</b> · M = <b>${c.M.toFixed(2)}</b><br>${c.real ? tr(`حقيقية · مقلوبة · ${near(c.M, 1, .005) ? 'بنفس الحجم' : c.M > 1 ? 'مكبّرة' : 'مصغّرة'}`, `Real · inverted · ${near(c.M, 1, .005) ? 'same size' : c.M > 1 ? 'enlarged' : 'diminished'}`) : tr(`تقديرية · معدولة · ${c.M > 1 ? 'مكبّرة' : 'مصغّرة'}`, `Virtual · upright · ${c.M > 1 ? 'enlarged' : 'diminished'}`)}`; tick(); draw(c); }
    function draw(c) {
      g.innerHTML = ''; const P = (x, y) => [X + x * S, Y - y * S], far = 80, cv = st.k === 'convex'; ln(g, [0, Y], [560, Y], COL.ink, 1.8); glass(g, X, Y, 104, st.k);
      [[-st.f, cv ? 'F' : 'F'], [st.f, 'F′']].concat(cv ? [[-2 * st.f, '2F'], [2 * st.f, '2F′']] : []).forEach(([x, t]) => { const p = P(x, 0); el('circle', { cx: p[0], cy: Y, r: 5, fill: COL.org }, g); label(g, p[0], Y + 20, t, COL.org, 15); });
      const T = [-st.a, H], sl = cv ? -H / st.f : H / st.f, c1 = -H / st.a; ln(g, P(...T), P(0, H), COL.yel, 3); ln(g, P(0, H), P(far, H + sl * far), COL.yel, 3); ln(g, P(...T), P(far, c1 * far), COL.mint, 3);
      if (c.b !== Infinity && !c.real) { const x = c.b, y = H * c.M; ln(g, P(0, H), P(x, y), COL.yel, 2.2, '6 6'); if (cv) ln(g, P(...T), P(x, y), COL.mint, 2.2, '6 6'); }
      obj(svg, g, P(-st.a, 0)[0], Y, Y - H * S, CREAM); if (c.b !== Infinity) { const x = P(c.b, 0)[0], h = (c.real ? -1 : 1) * H * c.M * S; if (x > -20 && x < 580) obj(svg, g, x, Y, Y - h, COL.cur); else label(g, 480, 270, isEn() ? 'image off the board →' : 'الصورة برّه الرسم', COL.cur, 14); }
    }
    L.show(); read(q());
  };

  // ============ place the image on a grid ============
  K.MOUNT.lgrid = function (n) {
    const Q = { a: ['convex', 3, 6, 3], b: ['concave', 6, 4, 2], c: ['convex', 3, 2, 1], d: ['concave', 6, 8, 2] }, U = 27, X = 282, Y = 146, svg = el('svg', { viewBox: '0 0 560 292', role: 'img', 'aria-label': 'Grid with a lens, its two foci and an object arrow; move the image arrow to where the rays meet' }, n), g = el('g', { 'clip-path': clip(svg, 560, 292) }, svg);
    const st = { k: 'a', x: 2, y: 1, rays: false, ok: new Set() };
    const L = lab(n, slider('x', 'مكان الصورة', 'position of the image', -9, 9, .1, 2) + slider('y', 'ارتفاعها (تحت سالب)', 'height (below: negative)', -4, 4, .1, 1), { x: v => sg(v), y: v => sg(v) }, st, () => read(), `<div class="mk-bar">${['a', 'b', 'c', 'd'].map(k => pill(k, `(${k})`, `(${k})`, 1)).join('')}<button class="mk-pill" type="button" data-rays>${tr('ارسم الشعاعين', 'Draw the two rays')}</button></div>`);
    const tick = tasker(L.box, ['a', 'b', 'c', 'd'].map(k => ({ text: tr(`شكل <bdi dir="ltr">(${k})</bdi>: حط السهم الأحمر مكان الصورة`, `Figure (${k}): put the red arrow where the image is`), test: () => st.ok.has(k) })));
    L.ui.querySelectorAll('[data-b]').forEach(b => b.onclick = () => { st.k = b.dataset.b; [['x', 2], ['y', 1]].forEach(([k, v]) => { const i = L.ui.querySelector(`[data-k=${k}]`); i.value = v; i.dispatchEvent(new Event('input', { bubbles: true })); }); read(); }); L.ui.querySelector('[data-rays]').onclick = e => { st.rays = !st.rays; e.currentTarget.classList.toggle('is-on', st.rays); draw(); };
    function read() {
      const [kind, f, a, h] = Q[st.k], c = M.lens({ a, f, kind }), hy = (c.real ? -1 : 1) * h * c.M, ox = Math.abs(st.x - c.b) < .26, oy = Math.abs(st.y - hy) < .26, hit = ox && oy; if (hit) st.ok.add(st.k); on(L, st.k);
      L.read.innerHTML = hit ? `b = <b>${sg(c.b)}</b> · M = <b>${c.M.toFixed(2)}</b><br>${c.real ? tr('✓ حقيقية ومقلوبة', '✓ Real and inverted') : tr('✓ تقديرية ومعدولة', '✓ Virtual and upright')}` : tr('الصورة عند تقاطع الشعاعين <b>أو امتدادهم</b>', 'The image is where the two rays <b>or their extensions</b> meet'); tick(); draw();
    }
    function draw() {
      const [kind, f, a, h] = Q[st.k], cv = kind === 'convex', P = (x, y) => [X + x * U, Y - y * U]; g.innerHTML = ''; for (let i = -10; i <= 10; i++) ln(g, P(i, -6), P(i, 6), COL.dim, 1); for (let j = -5; j <= 5; j++) ln(g, P(-11, j), P(11, j), COL.dim, 1); ln(g, P(-11, 0), P(11, 0), COL.ink, 2); glass(g, X, Y, 132, kind);
      [[-f, 'F'], [f, 'F′']].forEach(([x, t]) => { const p = P(x, 0); el('circle', { cx: p[0], cy: p[1], r: 5, fill: COL.org }, g); label(g, p[0], p[1] + 20, t, COL.org, 16); });
      if (st.rays) { const s = cv ? -h / f : h / f, c = -h / a; ln(g, P(-a, h), P(0, h), COL.yel, 3); ln(g, P(0, h), P(11, h + 11 * s), COL.yel, 3); ln(g, P(-a, h), P(11, 11 * c), COL.mint, 3); const q = M.lens({ a, f, kind }); if (!q.real) { ln(g, P(0, h), P(-9, h - 9 * s), COL.yel, 2, '6 6'); if (cv) ln(g, P(-a, h), P(-9, -9 * c), COL.mint, 2, '6 6'); } }
      obj(svg, g, P(-a, 0)[0], Y, Y - h * U, CREAM); if (Math.abs(st.y) > .05) obj(svg, g, P(st.x, 0)[0], Y, Y - st.y * U, COL.cur); else el('circle', { cx: P(st.x, 0)[0], cy: Y, r: 6, fill: COL.cur }, g);
    }
    L.show(); read();
  };

  // ============ candle, lens, screen ============
  K.MOUNT.bench = function (n) {
    const Q = { a: [90, 20], b: [50, 12] }, X0 = 40, XE = 392, Y = 150, svg = el('svg', { viewBox: '0 0 560 262', role: 'img', 'aria-label': 'A candle, a lens that slides, and a screen; a front view shows how sharp the image on the screen is' }, n), id = 'bl' + Math.random().toString(36).slice(2, 7), defs = el('defs', {}, svg), blur = el('feGaussianBlur', { stdDeviation: 0 }, el('filter', { id, x: '-100%', y: '-100%', width: '300%', height: '300%' }, defs)); el('circle', { cx: 484, cy: 150, r: 62 }, el('clipPath', { id: id + 'c' }, defs)); const g = el('g', {}, svg);
    const st = { k: 'a', a: 20, cov: 0, ok: new Set() }, q = () => M.lens({ a: st.a, f: Q[st.k][1] });
    const L = lab(n, slider('a', 'العدسة عن الشمعة a', 'lens to candle a', 10, 80, 1, 20) + slider('cov', 'غطّي جزء من العدسة', 'cover part of the lens', 0, 80, 10, 0), { a: v => v + ' cm', cov: v => v + ' %' }, st, () => read(), `<div class="mk-bar">${pill('a', '90 cm (ص 148)', 'p. 148: 90 cm', 1)}${pill('b', '50 cm (ص 150)', 'p. 150: 50 cm', 1)}</div>`);
    const tick = tasker(L.box, [
      { text: tr('الشاشة على بُعد <bdi dir="ltr">90 cm</bdi> و<bdi dir="ltr">f = 20</bdi>: لاقي <b>المكانين</b> اللي الصورة بتوضح عندهم', 'Screen 90 cm away, f = 20: find <b>both</b> positions with a sharp image'), test: () => st.ok.has('a30') && st.ok.has('a60') },
      { text: tr('والصورة واضحة، غطّي نص العدسة: نص الصورة راح؟', 'With a sharp image, cover half the lens: is half of the image lost?'), test: () => st.ok.has('cov') },
      { text: tr('دلوقتي <bdi dir="ltr">50 cm</bdi> و<bdi dir="ltr">f = 12</bdi>: لاقي المكانين', 'Now 50 cm and f = 12: find both positions'), test: () => st.ok.has('b20') && st.ok.has('b30') }]);
    L.ui.querySelectorAll('[data-b]').forEach(b => b.onclick = () => { st.k = b.dataset.b; const i = L.ui.querySelector('[data-k=a]'); i.max = Q[st.k][0] - 10; i.value = 14; i.dispatchEvent(new Event('input', { bubbles: true })); });
    function read() {
      const [D, f] = Q[st.k], c = q(), v = D - st.a, sharp = c.real && near(c.b, v, .01); if (st.touched && sharp) { st.ok.add(st.k + st.a); if (st.cov >= 50) st.ok.add('cov'); } on(L, st.k); const s = v / st.a;
      L.read.innerHTML = `a = <b>${st.a}</b> · b = <b>${v}</b> · f = <b>${f} cm</b><br>${sharp ? tr(`<b>واضحة</b>: مقلوبة و${s > 1 ? 'مكبّرة' : 'مصغّرة'}${st.cov ? '، وكاملة بس أبهت' : ''}`, `<b>Sharp</b>: inverted and ${s > 1 ? 'enlarged' : 'diminished'}${st.cov ? '; complete but dimmer' : ''}`) : tr('مشوّشة: حرّك العدسة', 'Blurred: move the lens')}`; tick(); draw(c, v, sharp);
    }
    function flame(G, x, y, s, o) { const t = el('g', { transform: `translate(${x} ${y}) scale(${s})`, opacity: o }, G); el('rect', { x: -7, y: 0, width: 14, height: 34, rx: 2, fill: CREAM }, t); el('path', { d: 'M0 -34q14 18 9 28q-4 7 -9 7t-9 -7q-4 -9 9 -28z', fill: COL.org }, t); el('path', { d: 'M0 -20q7 9 4 15q-2 4 -4 4t-4 -4q-2 -5 4 -15z', fill: COL.yel }, t); }
    function draw(c, v, sharp) {
      const [D] = Q[st.k], S = (XE - X0) / D, xl = X0 + st.a * S; g.innerHTML = ''; ln(g, [16, 214], [410, 214], COL.bank, 6); flame(g, X0, Y + 18, .9, 1); dash(g, X0, Y, XE, Y); ln(g, [XE, 78], [XE, 212], CREAM, 8); glass(g, xl, Y, 62, 'convex'); ln(g, [xl, 212], [xl, 226], COL.sky, 4); if (st.cov) el('rect', { x: xl - 14, y: Y - 64, width: 28, height: 128 * st.cov / 100, rx: 3, fill: COL.org, stroke: COL.navy, 'stroke-width': 2 }, g);
      const m = Math.min(2.6, v / st.a), b = sharp ? 0 : Math.min(16, 1.4 + 230 * Math.abs(1 / Math.abs(c.b === Infinity ? 1e9 : c.b) * (c.real ? 1 : -1) - 1 / v) * (v / D)); blur.setAttribute('stdDeviation', b.toFixed(1)); el('circle', { cx: 484, cy: 150, r: 62, fill: '#001a30', stroke: CREAM, 'stroke-width': 4 }, g); const w = el('g', { 'clip-path': `url(#${id}c)` }, g); flame(el('g', { filter: b ? `url(#${id})` : null }, w), 484, 150 + 4 * m, -Math.max(.35, m * .8), 1 - st.cov / 100 * .75); label(g, 484, 232, isEn() ? 'on the screen' : 'على الشاشة', CREAM, 15); ln(g, [XE + 6, 120], [426, 130], CREAM, 1.5, '4 4');
      ln(g, [X0, 236], [xl, 236], COL.yel, 2.5); label(g, (X0 + xl) / 2, 249, 'a', COL.yel, 16); ln(g, [xl + 3, 236], [XE, 236], COL.cur, 2.5); label(g, (XE + xl) / 2, 249, 'b', COL.cur, 16);
    }
    L.show(); read();
  };
})();
