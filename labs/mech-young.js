/* Comnt Mechanics Kit · Young's double slit (lesson 2-11). Needs mech-osc.js.
 *   <div data-mk="young"></div>     slits and screen: change λ, d, D, cover a slit, add water, use white light (book p.151–156)
 *   <div data-mk="path"></div>      a point P on the screen: path difference in wavelengths and how the two waves arrive (book p.153)
 *   <div data-mk="gaps"></div>      measure across several fringes to find an unknown wavelength (book p.152) */
(function () {
  'use strict';
  const M = window.ComntMech, K = window.MechKit, { el, label, tr, COL, slider, tasker, lab } = K, { dash, pill } = K.osc;
  const CREAM = '#FFFBF3', DARK = '#001a30', mm = 1e-3, nm = 1e-9, near = (a, b, t = 1e-6) => Math.abs(a - b) < t, isEn = () => document.documentElement.dataset.exam === 'en';
  /** the approximate colour of one wavelength as [r, g, b], 0…1 */
  const rgb = l => { const P = [[400, .45, .1, .85], [440, .25, .2, 1], [490, 0, .75, 1], [520, 0, .95, .35], [560, .65, .95, .1], [590, 1, .8, .1], [620, 1, .4, .1], [660, 1, .15, .12], [700, .8, .08, .1]]; let i = 0; while (i < P.length - 2 && l > P[i + 1][0]) i++; const a = P[i], b = P[i + 1], t = Math.max(0, Math.min(1, (l - a[0]) / (b[0] - a[0]))); return [1, 2, 3].map(k => a[k] + (b[k] - a[k]) * t); };
  const css = (c, I = 1) => `rgb(${c.map((v, k) => Math.round([0, 26, 48][k] + (255 * Math.min(1, v) - [0, 26, 48][k]) * Math.min(1, I))).join()})`;
  const ln = (g, p, q, c, w = 3) => el('line', { x1: p[0], y1: p[1], x2: q[0], y2: q[1], stroke: c, 'stroke-width': w, 'stroke-linecap': 'round' }, g);
  const WHITE = [420, 450, 480, 510, 540, 570, 600, 630, 660, 690], SUM = WHITE.map(rgb).reduce((a, c) => a.map((v, k) => v + c[k]), [0, 0, 0]);
  /** the pattern on the screen, front view. o = { lam, d, D, n, one, white }, W = half width in mm */
  function pattern(g, x0, x1, y, h, W, o) {
    const N = 260, w = (x1 - x0) / N; el('rect', { x: x0, y, width: x1 - x0, height: h, fill: DARK }, g);
    for (let i = 0; i < N; i++) { const x = ((i + .5) / N * 2 - 1) * W * mm, at = l => { const s = M.slits({ x, lam: l * nm, d: o.d * mm, D: o.D, n: o.n || 1, w: .05 * mm }); return o.one ? s.one * 1.9 : s.I; };
      const c = o.white ? WHITE.reduce((a, l) => { const k = at(l), q = rgb(l); return a.map((v, j) => v + k * q[j] / SUM[j]); }, [0, 0, 0]) : null; el('rect', { x: (x0 + i * w).toFixed(2), y, width: (w + .6).toFixed(2), height: h, fill: o.white ? css(c) : css(rgb(o.lam), at(o.lam)) }, g); }
  }
  const scale = (g, x0, x1, y, W, step) => { const X = v => (x0 + x1) / 2 + v / W * (x1 - x0) / 2; ln(g, [x0, y], [x1, y], CREAM, 2); for (let v = -W; v <= W; v++) { const big = v % step === 0; ln(g, [X(v), y], [X(v), y + (big ? 11 : 6)], CREAM, big ? 2.5 : 1.3); if (big) label(g, X(v), y + 24, (v < 0 ? '−' : '') + Math.abs(v), CREAM, 14); } return X; };

  // ============ the experiment ============
  K.MOUNT.young = function (n) {
    const svg = el('svg', { viewBox: '0 0 560 262', role: 'img', 'aria-label': 'Laser light passes through two slits to a screen; the fringes on the screen are shown from the front with a scale in millimetres' }, n), g = el('g', {}, svg), W = 14;
    const st = { l: 600, d: .4, D: 1.5, one: false, water: false, white: false, ok: new Set() }, o = () => ({ lam: st.l, d: st.d, D: st.D, n: st.water ? 1.3 : 1, one: st.one, white: st.white }), dy = () => M.fringe({ lam: st.l * nm, d: st.d * mm, D: st.D, n: st.water ? 1.3 : 1 }) / mm;
    const L = lab(n, slider('l', 'الطول الموجي λ', 'wavelength λ', 400, 700, 10, 600) + slider('d', 'بين الشقين d', 'between slits d', .2, 1, .05, .4) + slider('D', 'بُعد الشاشة D', 'to the screen D', 1, 3, .1, 1.5), { l: v => v + ' nm', d: v => v.toFixed(2) + ' mm', D: v => v.toFixed(1) + ' m' }, st, () => read(), `<div class="mk-bar">${pill('one', 'غطّي شق', 'Cover a slit')}${pill('water', 'املا ميّه', 'Add water')}${pill('white', 'ضوء أبيض', 'White light')}</div>`);
    const tick = tasker(L.box, [
      { text: tr('غطّي شق وبعدين افتحه: الأهداب جت منين؟', 'Cover one slit, then open it: where do the fringes come from?'), test: () => st.ok.has('one') },
      { text: tr('خلّي الأهداب أبعد عن بعض من غير ما تلمس λ ولا D', 'Spread the fringes out without touching λ or D'), test: () => st.ok.has('d') },
      { text: tr('شغّل الضوء الأبيض: لون النص إيه؟ ولون الحروف؟', 'Use white light: what colour is the centre? And the edges?'), test: () => st.ok.has('white') }]);
    L.ui.querySelectorAll('[data-b]').forEach(b => b.onclick = () => { const k = b.dataset.b; st[k] = !st[k]; if (k === 'one' && !st.one) st.ok.add('one'); if (k === 'white' && st.white && !st.one) st.ok.add('white'); b.classList.toggle('is-on', st[k]); read(); });
    function read() { if (st.touched && st.d < .35 && st.l === 600 && near(st.D, 1.5)) st.ok.add('d'); L.read.innerHTML = st.one ? tr('شق واحد: ضوء من غير أهداب', 'One slit: light, but no fringes') : st.white ? tr('كل لون ليه مسافته: الأبيض في النص بس', 'Each colour has its own spacing: only the centre is white') : `Δy = λD / d${st.water ? ' ÷ 1.3' : ''}<br>Δy = <b>${dy().toFixed(1)} mm</b>`; tick(); draw(); }
    function draw() {
      g.innerHTML = ''; const c = st.white ? CREAM : css(rgb(st.l)), y = 78, xs = 110, xD = xs + st.D * 72, h = 6 + st.d * 24, s1 = y - h, s2 = y + h;
      if (st.water) el('rect', { x: xs, y: 20, width: xD - xs, height: 116, fill: COL.water, opacity: .9 }, g); el('rect', { x: 8, y: y - 13, width: 52, height: 26, rx: 4, fill: COL.org }, g); el('polygon', { points: `60,${y - 3} 60,${y + 3} ${xs},${s2 + 5} ${xs},${s1 - 5}`, fill: c, opacity: .55 }, g);
      [s1, s2].forEach((s, i) => { if (i || !st.one) el('polygon', { points: `${xs},${s - 2} ${xs},${s + 2} ${xD},${s + 44} ${xD},${s - 44}`, fill: c, opacity: .3 }, g); }); [[16, s1 - 5], [s1 + 5, s2 - 5], [s2 + 5, 140]].forEach(([a, b]) => { if (b > a) el('line', { x1: xs, x2: xs, y1: a, y2: b, stroke: CREAM, 'stroke-width': 6 }, g); }); if (st.one) el('rect', { x: xs - 9, y: s1 - 9, width: 18, height: 18, rx: 3, fill: COL.org, stroke: COL.navy, 'stroke-width': 2 }, g);
      ln(g, [xD, 16], [xD, 140], CREAM, 6); ln(g, [xs, 150], [xD, 150], COL.org, 2.5); label(g, (xs + xD) / 2, 138, 'D', COL.org, 16); label(g, xs - 20, y - 26, 'd', COL.org, 16); label(g, 470, 92, isEn() ? 'not to scale' : 'مش بمقياس رسم', CREAM, 13); label(g, 470, 142, isEn() ? 'on the screen (mm)' : 'على الشاشة (mm)', CREAM, 14);
      pattern(g, 20, 540, 162, 58, W, o()); scale(g, 20, 540, 224, W, 5);
    }
    L.show(); read();
  };

  // ============ path difference at P ============
  K.MOUNT.path = function (n) {
    const Q = { lam: 580 * nm, d: .6 * mm, D: 3 }, svg = el('svg', { viewBox: '0 0 560 286', role: 'img', 'aria-label': 'Two waves travel from the slits to a point P on the screen; below, the two waves as they arrive and their sum' }, n), g = el('g', {}, svg), st = { x: 0, ok: new Set() };
    const L = lab(n, slider('x', 'بُعد P عن النص', 'P from the centre', 0, 8, .05, 0), { x: v => v.toFixed(2) + ' mm' }, st, () => { if (st.touched) { if (near(st.x, 1.45, .06)) st.ok.add('d'); if (near(st.x, 2.9, .06)) st.ok.add('b'); if (near(st.x, 7.25, .06)) st.ok.add('d3'); } read(); });
    const tick = tasker(L.box, [
      { text: tr('حرّك P لأول هدبة <b>مظلمة</b>', 'Move P to the first <b>dark</b> fringe'), test: () => st.ok.has('d') },
      { text: tr('وبعدها أول هدبة <b>مضيئة</b> بعد النص', 'Then to the first <b>bright</b> fringe after the centre'), test: () => st.ok.has('b') },
      { text: tr('لاقي المكان اللي فرق المسار فيه <bdi dir="ltr">2.5 λ</bdi>', 'Find where the path difference is 2.5 λ'), test: () => st.ok.has('d3') }]);
    function read() { const s = M.slits({ x: st.x * mm, ...Q }), b = s.I > .97, k = s.I < .03; L.read.innerHTML = `Δ = dx / D = <b>${s.k.toFixed(2)} λ</b><br>${b ? tr('<b>مضيئة</b>: قمة على قمة', '<b>Bright</b>: crest on crest') : k ? tr('<b>مظلمة</b>: قمة على قاع', '<b>Dark</b>: crest on trough') : tr('بين بين', 'In between')}`; tick(); draw(s); }
    function wave(p, q, N, c) { const L0 = Math.hypot(q[0] - p[0], q[1] - p[1]), u = [(q[0] - p[0]) / L0, (q[1] - p[1]) / L0], a = []; for (let i = 0; i <= 300; i++) { const t = i / 300, k = 7 * Math.sin(2 * Math.PI * N * t); a.push(`${(p[0] + u[0] * L0 * t - u[1] * k).toFixed(1)},${(p[1] + u[1] * L0 * t + u[0] * k).toFixed(1)}`); } el('polyline', { points: a.join(' '), fill: 'none', stroke: c, 'stroke-width': 3, 'stroke-linejoin': 'round' }, g); }
    function draw(s) {
      g.innerHTML = ''; const XS = 60, XP = 440, O = 168, S = 11, y = O - st.x * S, s1 = [XS, O - 26], s2 = [XS, O + 26]; dash(g, XS, O, XP, O); wave(s1, [XP, y], 9, COL.mint); wave(s2, [XP, y], 9 + s.k, COL.cur);
      [[66, s1[1] - 7], [s1[1] + 7, s2[1] - 7], [s2[1] + 7, 214]].forEach(([a, b]) => ln(g, [XS, a], [XS, b], CREAM, 6)); label(g, XS - 26, s1[1], 'S₁', COL.mint, 16); label(g, XS - 26, s2[1], 'S₂', COL.cur, 16);
      for (let i = 0; i < 148; i++) { const yy = 66 + i, v = M.slits({ x: (O - yy) / S * mm, ...Q }); el('rect', { x: XP + 4, y: yy, width: 26, height: 1.5, fill: css(rgb(580), v.I) }, g); } el('circle', { cx: XP, cy: y, r: 8, fill: css(rgb(580), s.I), stroke: CREAM, 'stroke-width': 3 }, g); label(g, XP + 48, y, 'P', COL.yel, 18); label(g, XP + 48, O + 18, 'O', CREAM, 14);
      const X0 = 110, X1 = 440, Y = 254, cv = (f, c, w) => { const a = []; for (let x = X0; x <= X1; x += 2) a.push(`${x},${(Y - f((x - X0) / 82) * 12).toFixed(1)}`); el('polyline', { points: a.join(' '), fill: 'none', stroke: c, 'stroke-width': w }, g); }, a1 = t => Math.sin(2 * Math.PI * t), a2 = t => Math.sin(2 * Math.PI * (t + s.k)); dash(g, X0, Y, X1, Y); cv(a1, COL.mint, 2.5); cv(a2, COL.cur, 2.5); cv(t => a1(t) + a2(t), CREAM, 4.5); label(g, 60, Y, isEn() ? 'at P' : 'عند P', CREAM, 15); label(g, 494, Y, isEn() ? 'sum' : 'المجموع', CREAM, 15);
    }
    L.show(); read();
  };

  // ============ measure several gaps ============
  K.MOUNT.gaps = function (n) {
    const Z = { a: 650, b: 530, c: 450 }, d = .5, D = 2.5, W = 12, svg = el('svg', { viewBox: '0 0 560 224', role: 'img', 'aria-label': 'Fringes of an unknown laser with a millimetre scale and two markers' }, n), g = el('g', {}, svg);
    const st = { k: 'a', p: -1.5, q: 1.5, N: 1, ok: new Set() }, dy = () => Z[st.k] * nm * D / (d * mm) / mm;
    const L = lab(n, slider('p', 'العلامة الشمال', 'left marker', -12, 0, .1, -1.5) + slider('q', 'العلامة اليمين', 'right marker', 0, 12, .1, 1.5) + slider('N', 'كام فراغ بينهم؟', 'how many gaps?', 1, 9, 1, 1), { p: v => v.toFixed(1), q: v => v.toFixed(1), N: v => String(v) }, st, () => read(), `<div class="mk-bar">${pill('a', 'ليزر A', 'Laser A', 1)}${pill('b', 'ليزر B', 'Laser B', 1)}${pill('c', 'ليزر C', 'Laser C', 1)}</div>`);
    const tick = tasker(L.box, ['a', 'b', 'c'].map(k => ({ text: tr(`ليزر ${k.toUpperCase()}: قيس على <b>4 فراغات أو أكتر</b> وهات λ`, `Laser ${k.toUpperCase()}: measure across <b>4 gaps or more</b> and find λ`), test: () => st.ok.has(k) })));
    L.ui.querySelectorAll('[data-b]').forEach(b => b.onclick = () => { st.k = b.dataset.b; read(); });
    function read() {
      const T = st.q - st.p, y = T / st.N, lam = d * mm * y * mm / D / nm, F = dy(), on = v => Math.abs(v / F - Math.round(v / F)) * F < .26, fit = on(st.p) && on(st.q) && Math.round(st.q / F) - Math.round(st.p / F) === st.N, good = fit && Math.abs(lam / Z[st.k] - 1) < .05; if (st.touched && good && st.N >= 4) st.ok.add(st.k); L.ui.querySelectorAll('[data-b]').forEach(b => b.classList.toggle('is-on', b.dataset.b === st.k));
      L.read.innerHTML = `Δy = ${T.toFixed(1)} / ${st.N} = <b>${y.toFixed(2)} mm</b><br>λ = dΔy / D = <b>${lam.toFixed(0)} nm</b><br>${good ? st.N >= 4 ? tr(`✓ تمام. الحقيقي <bdi dir="ltr">${Z[st.k]} nm</bdi>`, `✓ Good. The true value is ${Z[st.k]} nm`) : tr('ماشي، بس قيس على فراغات أكتر عشان الغلطة تتقسم', 'Fine, but use more gaps so that the error is shared out') : tr('حُط العلامتين في نص هدبتين مضيئتين وعِد الفراغات', 'Put both markers on the middle of bright fringes and count the gaps')}`; tick(); draw();
    }
    function draw() { g.innerHTML = ''; pattern(g, 20, 540, 94, 70, W, { lam: Z[st.k], d, D }); const X = scale(g, 20, 540, 170, W, 5); [st.p, st.q].forEach(v => { ln(g, [X(v), 84], [X(v), 172], COL.org, 3); el('polygon', { points: `${X(v) - 8},74 ${X(v) + 8},74 ${X(v)},86`, fill: COL.org }, g); }); label(g, 160, 40, 'd = 0.50 mm · D = 2.5 m', CREAM, 16); label(g, 280, 214, 'mm', CREAM, 14); }
    L.show(); read();
  };
})();
