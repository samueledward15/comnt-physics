/* Comnt Mechanics Kit · the Doppler effect (lesson 2-8). Needs mech-osc.js and mech-sound.js (tone).
 *   <div data-mk="pass"></div>      an ambulance passes: pitch against time, with a real tone (book p.128–129)
 *   <div data-mk="dop"></div>       wavefronts of a moving source: spacing ahead and behind (book p.130)
 *   <div data-mk="sign"></div>      source and observer on a line: signs in f' = fs (v + vo) / (v − vs) (book p.132)
 *   <div data-mk="red"></div>       hydrogen line of a galaxy: shift and speed (book p.130–132) */
(function () {
  'use strict';
  const M = window.ComntMech, K = window.MechKit, { el, arrow, label, tr, COL, slider, tasker, lab } = K, { loop, dash, pill, quiet } = K.osc;
  const f = (v, u, d = 2) => M.fmt(v, u, d), CREAM = '#FFFBF3', near = (a, b, t = 1e-6) => Math.abs(a - b) < t, isEn = () => document.documentElement.dataset.exam === 'en', V = 340, sg = v => (v < 0 ? '−' : '') + Math.abs(v);
  const poly = (g, p, c, w = 3, d) => el('polyline', { points: p.map(v => v.map(x => x.toFixed(1)).join(',')).join(' '), fill: 'none', stroke: c, 'stroke-width': w, 'stroke-linejoin': 'round', 'stroke-dasharray': d || null }, g);
  const van = (g, x, y, s = 1, c = COL.org) => { const q = el('g', { transform: `translate(${x} ${y}) scale(${s} 1)` }, g); el('path', { d: 'M-30 8v-28q0 -4 4 -4h34q4 0 6 3l10 14q6 1 6 6v9z', fill: c, stroke: COL.navy, 'stroke-width': 2.5, 'stroke-linejoin': 'round' }, q); el('path', { d: 'M9 -18h4l7 10h-11z', fill: CREAM }, q); el('rect', { x: -8, y: -31, width: 14, height: 7, rx: 2, fill: COL.sky, stroke: COL.navy, 'stroke-width': 2 }, q); [-16, 16].forEach(k => el('circle', { cx: k, cy: 9, r: 7, fill: COL.navy, stroke: CREAM, 'stroke-width': 2.5 }, q)); };
  const man = (g, x, y, c = COL.mint) => { el('circle', { cx: x, cy: y - 30, r: 9, fill: '#F2C9A1', stroke: COL.navy, 'stroke-width': 2.5 }, g); el('path', { d: `M${x - 9} ${y + 12}v-24q0 -7 9 -7t9 7v24z`, fill: c, stroke: COL.navy, 'stroke-width': 2.5 }, g); };

  // ============ the ambulance passes ============
  K.MOUNT.pass = function (n) {
    const FS = 720, TT = 6, G0 = 70, G1 = 540, GY = 236, svg = el('svg', { viewBox: '0 0 560 306', role: 'img', 'aria-label': 'An ambulance drives past a listener; below, the frequency heard against time' }, n);
    el('rect', { x: 0, y: 112, width: 560, height: 6, fill: COL.bank }, svg); const g = el('g', {}, svg), st = { vs: 20, d: 0, t: null, tr: [], ok: new Set() }, X = t => (t - TT / 2) * st.vs, Fy = q => GY - (q - FS) * .36;
    const at = t => { const x = X(t), r = Math.hypot(x, st.d); return M.doppler({ fs: FS, vs: r < 1e-6 ? 0 : -st.vs * x / r }); };
    const L = lab(n, slider('vs', 'سرعة الإسعاف', 'ambulance speed', 10, 40, 10, 20) + slider('d', 'بُعدك عن طريقها', 'your distance from its path', 0, 20, 5, 0), { vs: v => v + ' m/s', d: v => v + ' m' }, st, () => { st.t = null; st.tr = []; read(); }, `<div class="mk-bar">${pill('go', 'شغّل السرينة', 'Start the siren', 1)}${K.soundPill}</div>`), snd = K.tone(L.ui.querySelector('[data-sound]')); quiet(L); snd.set(FS, 0);
    const tick = tasker(L.box, [
      { text: tr('شغّلها وراقب الرسم وهي <b>بتقرّب</b>: النغمة بتعلى ولا ثابتة؟', 'Start it and watch the graph as it <b>approaches</b>: does the pitch rise or stay constant?'), test: () => st.ok.has('go') },
      { text: tr('ضاعف السرعة: الفرق بين قبل وبعد زاد؟', 'Double the speed: is the drop bigger?'), test: () => st.ok.has('v40') },
      { text: tr('ابعد عن الطريق 20 m: النزول بقى فجأة ولا بالتدريج؟', 'Stand 20 m from the path: is the drop sudden or gradual?'), test: () => st.ok.has('d20') }]);
    L.ui.querySelector('[data-b="go"]').onclick = () => { st.t = 0; st.tr = []; read(); };
    function read() { const h = at(0), l = at(TT); L.read.innerHTML = st.t == null ? `fₛ = <b>${FS} Hz</b> ${tr('(تردد السرينة نفسها)', '(the siren itself)')}` : `f′ = <b>${at(Math.min(st.t, TT)).toFixed(0)} Hz</b> ${st.t < TT / 2 ? tr('(بتقرّب)', '(approaching)') : tr('(بتبعد)', '(moving away)')}<br>${st.t >= TT ? (st.d ? `<b>${h.toFixed(0)}</b> → <b>${l.toFixed(0)} Hz</b> ${tr('(نزلت بالتدريج)', '(a gradual fall)')}` : `<b>${h.toFixed(0)} Hz</b> → <b>${l.toFixed(0)} Hz</b> ${tr('(خطوة واحدة لحظة المرور)', '(one step as it passes)')}`) : tr('السرينة نفسها ثابتة على <bdi dir="ltr">720 Hz</bdi>', 'The siren itself stays at 720 Hz')}`; tick(); }
    let acc = 0;
    function draw(dt) {
      if (st.t != null && st.t < TT) { st.t = Math.min(TT, st.t + dt); st.tr.push([st.t, at(st.t)]); const r = Math.hypot(X(st.t), st.d); snd.set(at(st.t), .25 + .75 / (1 + r / 25)); acc += dt; if (st.t >= TT) { st.ok.add('go'); if (st.vs === 40) st.ok.add('v40'); if (st.d === 20) st.ok.add('d20'); snd.set(FS, 0); read(); } else if (acc > .1) { acc = 0; read(); } }
      g.innerHTML = ''; const S = 210 / (TT / 2 * st.vs), x = 270 + X(st.t == null ? 0 : st.t) * S; if (st.d === 0) man(g, 270, 100); else man(g, 270, 150); van(g, x, 100);
      if (st.d) { dash(g, 296, 118, 296, 160, COL.yel); label(g, 326, 140, st.d + ' m', COL.yel, 15); }
      el('line', { x1: G0, x2: G1, y1: 296, y2: 296, stroke: COL.ink, 'stroke-width': 1.5 }, g); el('line', { x1: G0, x2: G0, y1: 182, y2: 296, stroke: COL.ink, 'stroke-width': 1.5 }, g); label(g, G0 - 26, 190, 'f′', COL.ink, 16); label(g, G1 + 8, 286, 't', COL.ink, 16); dash(g, G0, GY, G1, GY); label(g, G0 - 32, GY, '720', COL.ink, 13);
      if (st.tr.length > 1) poly(g, st.tr.map(([t, q]) => [G0 + t / TT * (G1 - G0), Fy(q)]), COL.cur, 5);
    }
    L.show(); loop(n, draw);
  };

  // ============ wavefronts of a moving source ============
  K.MOUNT.dop = function (n) {
    const FS = 720, Y = 134, S = 58, svg = el('svg', { viewBox: '0 0 560 270', role: 'img', 'aria-label': 'Circular wavefronts of a source moving to the right: closer together ahead and further apart behind' }, n), id = 'dp' + Math.random().toString(36).slice(2, 7);
    el('rect', { x: 0, y: 0, width: 560, height: 270 }, el('clipPath', { id }, el('defs', {}, svg))); const w = el('g', { 'clip-path': `url(#${id})` }, svg), g = el('g', {}, svg), st = { vs: 0, t: 0, ok: new Set() }, q = () => ({ a: M.doppler({ fs: FS, vs: st.vs }), b: M.doppler({ fs: FS, vs: -st.vs }) });
    const L = lab(n, slider('vs', 'سرعة المصدر', 'speed of the source', 0, 170, 10, 0), { vs: v => v + ' m/s' }, st, () => { if (st.touched) { if (st.vs === 20) st.ok.add('20'); if (st.vs === 170) st.ok.add('170'); } read(); }); quiet(L);
    const tick = tasker(L.box, [
      { text: tr('خلّي السرعة <bdi dir="ltr">20 m/s</bdi>: السامع اللي قدام بيسمع كام؟ واللي ورا؟', 'Set 20 m/s: what does the listener ahead hear? And behind?'), test: () => st.ok.has('20') },
      { text: tr('زوّدها لـ <bdi dir="ltr">170 m/s</bdi>: الطول الموجي قدام بقى كام؟', 'Raise it to 170 m/s (half the speed of sound): what is λ ahead?'), test: () => st.ok.has('170') }]);
    const cm = x => (V / x * 100).toFixed(1);
    function read() { const c = q(); L.read.innerHTML = `λ = <b>${cm(c.b)} cm</b> · f′ = <b>${c.b.toFixed(0)} Hz</b> ${tr('(ورا)', '(behind)')}<br>λ = <b>${cm(c.a)} cm</b> · f′ = <b>${c.a.toFixed(0)} Hz</b> ${tr('(قدام)', '(ahead)')}`; tick(); }
    function draw(dt) {
      st.t = (st.t + dt * .8) % 1; w.innerHTML = ''; g.innerHTML = ''; const r = st.vs / V, X0 = 280;
      for (let i = 0; i < 16; i++) { const a = i + st.t, R = a * S * .62; if (R > 1) el('circle', { cx: X0 - r * R, cy: Y, r: R, fill: 'none', stroke: COL.sky, 'stroke-width': 2.4, opacity: .85 }, w); if (st.vs && i < 6 && i > 0) el('circle', { cx: X0 - r * R, cy: Y, r: 3, fill: COL.org }, w); }
      el('rect', { x: 14, y: Y - 48, width: 48, height: 70, rx: 8, fill: COL.navy, opacity: .8 }, g); el('rect', { x: 498, y: Y - 48, width: 48, height: 70, rx: 8, fill: COL.navy, opacity: .8 }, g); man(g, 38, Y + 6, COL.org); man(g, 522, Y + 6, COL.mint); el('circle', { cx: X0, cy: Y, r: 11, fill: COL.cur, stroke: COL.navy, 'stroke-width': 3 }, g); if (st.vs) arrow(svg, g, [X0 + 14, Y], [X0 + 30 + st.vs * .35, Y], COL.yel, 6);
    }
    L.show(); loop(n, draw);
  };

  // ============ the signs ============
  K.MOUNT.sign = function (n) {
    const Q = { i: [640, 20, 10], ii: [660, 10, -20], iii: [720, -20, 10], iv: [500, -20, -20] }, Y = 170, XS = 150, XO = 410, svg = el('svg', { viewBox: '0 0 560 240', role: 'img', 'aria-label': 'Source S on the left and observer O on the right, each with a velocity arrow' }, n);
    el('rect', { x: 0, y: Y + 16, width: 560, height: 5, fill: COL.bank }, svg); const g = el('g', {}, svg), st = { a: 0, b: 0, k: 'i', ok: new Set() };
    const L = lab(n, slider('a', 'سرعة المصدر S', 'velocity of S', -30, 30, 10, 0) + slider('b', 'سرعة المراقب O', 'velocity of O', -30, 30, 10, 0), { a: v => sg(v) + ' m/s', b: v => sg(v) + ' m/s' }, st, () => read(), `<div class="mk-bar">${['i', 'ii', 'iii', 'iv'].map(k => pill(k, `شكل ${k}`, `Figure ${k}`, 1)).join('')}</div>`);
    const way = v => v > 0 ? tr('يمين', 'right') : tr('شمال', 'left'), tick = tasker(L.box, Object.keys(Q).map(k => ({ text: `<bdi dir="ltr">(${k})</bdi> ${tr(`S بسرعة ${Math.abs(Q[k][1])} ${Q[k][1] > 0 ? 'يمين' : 'شمال'}، وO بسرعة ${Math.abs(Q[k][2])} ${Q[k][2] > 0 ? 'يمين' : 'شمال'}`, `S at ${Math.abs(Q[k][1])} to the ${Q[k][1] > 0 ? 'right' : 'left'}, O at ${Math.abs(Q[k][2])} to the ${Q[k][2] > 0 ? 'right' : 'left'}`)}`, test: () => st.ok.has(k) })));
    L.ui.querySelectorAll('[data-b]').forEach(b => b.onclick = () => { st.k = b.dataset.b; ['a', 'b'].forEach(k => { const i = L.ui.querySelector(`[data-k=${k}]`); i.value = 0; i.dispatchEvent(new Event('input', { bubbles: true })); }); read(); });
    const t = v => (v < 0 ? '− ' : '+ ') + Math.abs(v);
    function read() {
      const [fs, a, b] = Q[st.k], vs = st.a, vo = -st.b, r = M.doppler({ fs, vs, vo }), hit = st.a === a && st.b === b; if (hit) st.ok.add(st.k); L.ui.querySelectorAll('[data-b]').forEach(x => x.classList.toggle('is-on', x.dataset.b === st.k));
      L.read.innerHTML = `vₛ = <b>${vs > 0 ? '+' : ''}${sg(vs)}</b> · vₒ = <b>${vo > 0 ? '+' : ''}${sg(vo)}</b><br>f′ = ${fs} × (340 ${t(vo)}) / (340 ${t(-vs)}) = <b>${r.toFixed(0)} Hz</b>`; tick(); draw(fs, r);
    }
    function draw(fs, r) {
      g.innerHTML = ''; van(g, XS, Y, st.a < 0 ? -1 : 1); man(g, XO, Y); label(g, XS, 216, 'S', COL.org, 18); label(g, XO, 216, 'O', COL.mint, 18); label(g, XS, 66, fs + ' Hz', COL.org, 16); dash(g, XS + 44, Y - 26, XO - 24, Y - 26); arrow(svg, g, [XS + 60, Y - 26], [XS + 110, Y - 26], COL.sky, 4); label(g, 280, Y - 44, isEn() ? 'sound' : 'الصوت', COL.sky, 14);
      [[XS, st.a, COL.org], [XO, st.b, COL.mint]].forEach(([x, v, c]) => { const y = 106, h = Math.sign(v) * (12 + Math.abs(v) * .9); if (v) { arrow(svg, g, [x - h, y], [x + h, y], c, 6); } else label(g, x, y, 'v = 0', c, 15); if (v) { const to = x === XS ? v > 0 : v < 0; label(g, x === XS ? XS + 66 : XO + 62, Y + 46, to ? (isEn() ? 'positive' : 'موجب') : (isEn() ? 'negative' : 'سالب'), c, 14); } });
    }
    L.show(); read();
  };

  // ============ redshift ============
  K.MOUNT.red = function (n) {
    const L0 = 656.3, A = 654.6, B = 660.4, X0 = 40, X1 = 520, px = l => X0 + (l - A) / (B - A) * (X1 - X0), svg = el('svg', { viewBox: '0 0 560 264', role: 'img', 'aria-label': 'The red hydrogen line in the laboratory and the same line in the light of a galaxy, shifted' }, n), g = el('g', { transform: 'translate(0 14)' }, svg);
    const st = { v: 0, ok: new Set() }, z = () => st.v * 1e3 / 3e8;
    const L = lab(n, slider('v', 'سرعة المجرة (km/s)', 'galaxy speed (km/s)', -600, 1500, 60, 0), { v: v => sg(v) }, st, () => { if (st.touched) { if (near(st.v, 900)) st.ok.add('a'); if (near(st.v, 120)) st.ok.add('b'); if (st.v < 0) st.ok.add('c'); } read(); });
    const tick = tasker(L.box, [
      { text: tr('خلّي <bdi dir="ltr">Δλ / λ = 0.0030</bdi>: سرعتها كام؟ (ص 131)', 'Make Δλ/λ = 0.0030: how fast is the galaxy? (p. 131)'), test: () => st.ok.has('a') },
      { text: tr('خلّي <bdi dir="ltr">Δλ / λ = 0.00040</bdi> (ص 132)', 'Make Δλ/λ = 0.00040 (p. 132)'), test: () => st.ok.has('b') },
      { text: tr('خلّي المجرة تقرّب مننا: الخط راح فين؟', 'Let the galaxy come towards us: where does the line go?'), test: () => st.ok.has('c') }]);
    function read() { const k = z(); L.read.innerHTML = `Δλ / λ = <b>${k < 0 ? '−' : ''}${Math.abs(k).toFixed(4)}</b> · v = <b>${st.v < 0 ? '−' : ''}${(Math.abs(st.v) / 100).toFixed(1)} × 10⁵ m s⁻¹</b><br>${st.v > 0 ? tr('<b>إزاحة حمراء</b>: المجرة بتبعد', '<b>Redshift</b>: the galaxy is moving away') : st.v < 0 ? tr('<b>إزاحة زرقاء</b>: المجرة بتقرّب', '<b>Blueshift</b>: the galaxy is approaching') : tr('مفيش حركة، مفيش إزاحة', 'No motion, no shift')}`; tick(); draw(); }
    function draw() {
      g.innerHTML = ''; const l = L0 * (1 + z()), box = (y, t) => { el('rect', { x: X0, y, width: X1 - X0, height: 46, rx: 4, fill: '#B3262E', stroke: COL.ink, 'stroke-width': 1.5 }, g); label(g, 122, y - 14, t, COL.ink, 15); }; box(58, isEn() ? 'hydrogen in the laboratory' : 'هيدروجين في المعمل'); box(148, isEn() ? 'hydrogen in the galaxy' : 'هيدروجين في المجرة');
      el('rect', { x: px(L0) - 2.5, y: 58, width: 5, height: 46, fill: '#001a30' }, g); dash(g, px(L0), 104, px(L0), 194); el('rect', { x: px(l) - 2.5, y: 148, width: 5, height: 46, fill: '#001a30' }, g); if (Math.abs(st.v) > 100) { arrow(svg, g, [px(L0), 124], [px(l), 124], COL.yel, 4); label(g, (px(L0) + px(l)) / 2, 112, 'Δλ', COL.yel, 15); }
      for (let i = 655; i <= 660; i++) { el('line', { x1: px(i), x2: px(i), y1: 200, y2: 208, stroke: COL.ink, 'stroke-width': 1.5 }, g); label(g, px(i), 220, i + '', COL.ink, 13); } label(g, 280, 239, 'λ (nm)', COL.ink, 14);
    }
    L.show(); read();
  };
})();
