/* Comnt Mechanics Kit · waves (lesson 2-4 on). Needs mech-osc.js (loop helpers).
 *   <div data-mk="pulse"></div>     a pulse on a rope with a ribbon: tension changes the speed, amplitude does not (book p.100)
 *   <div data-mk="wave"></div>      the same wave twice: y–x (a photo) and y–t of one point (a video) (book p.101)
 *   <div data-mk="kinds"></div>     transverse and longitudinal waves, with one marked particle (book p.103)
 *   <div data-mk="quake"></div>     P and S waves reach a station: the gap grows with the distance (book p.105)
 *   <div data-mk="shift"></div>     draw a travelling wave after a time Δt by moving it d = v Δt (book p.104, 106) */
(function () {
  'use strict';
  const M = window.ComntMech, K = window.MechKit, { el, arrow, label, tr, COL, slider, tasker, lab } = K, { loop, dash, pill, quiet, pairIn } = K.osc;
  const f = (v, u, d = 2) => M.fmt(v, u, d), CREAM = '#FFFBF3', near = (a, b) => Math.abs(a - b) < 1e-6, isEn = () => document.documentElement.dataset.exam === 'en';
  const poly = (g, p, c, w = 3, d) => el('polyline', { points: p.map(v => v.map(x => x.toFixed(1)).join(',')).join(' '), fill: 'none', stroke: c, 'stroke-width': w, 'stroke-linejoin': 'round', 'stroke-dasharray': d || null }, g);
  const span = (g, x1, x2, y, t, c) => { el('line', { x1, x2, y1: y, y2: y, stroke: c, 'stroke-width': 2.5 }, g); [x1, x2].forEach(x => el('line', { x1: x, x2: x, y1: y - 6, y2: y + 6, stroke: c, 'stroke-width': 2.5 }, g)); label(g, (x1 + x2) / 2, y - 1, t, c, 16); };

  // ============ pulse on a rope ============
  K.MOUNT.pulse = function (n) {
    const X0 = 60, X1 = 520, Y = 138, S = 115, R = 2, SLOW = .2, svg = el('svg', { viewBox: '0 0 560 214', role: 'img', 'aria-label': 'A hand sends a pulse along a stretched rope; a red ribbon tied to the rope moves only up and down' }, n);
    el('rect', { x: X1, y: Y - 62, width: 16, height: 124, fill: COL.org, opacity: .85 }, svg); const g = el('g', {}, svg), st = { F: 5, A: 10, x: null, got: [], arr: false }, v = () => Math.sqrt(st.F / .2);
    const L = lab(n, slider('F', 'شد الحبل', 'tension', 5, 45, 5, 5) + slider('A', 'ارتفاع النبضة', 'pulse height', 5, 25, 5, 10), { F: x => x + ' N', A: x => x + ' cm' }, st, () => { st.x = null; st.arr = false; read(); }, `<div class="mk-bar">${pill('go', 'ابعت نبضة', 'Send a pulse', 1)}</div>`), pair = pairIn(st.got); quiet(L);
    const tick = tasker(L.box, [
      { text: tr('ابعت نبضة وراقب الشريط الأحمر: مشي مع النبضة؟', 'Send a pulse and watch the red ribbon: does it travel with it?'), test: () => st.got.length > 0 },
      { text: tr('كبّر ارتفاع النبضة بس: وصلت أسرع؟', 'Increase only the pulse height: does it arrive sooner?'), test: () => pair((a, b) => a.F === b.F && b.A > a.A) },
      { text: tr('ضاعف سرعة النبضة', 'Double the speed of the pulse'), test: () => pair((a, b) => b.F === 4 * a.F) }]);
    L.ui.querySelector('[data-b="go"]').onclick = () => { st.x = -.35; st.arr = false; read(); };
    function read() { L.read.innerHTML = st.arr ? `v = 2.0 m ÷ ${f(R / v(), 's')} = <b>${f(v(), 'm s⁻¹', 1)}</b><br>${tr('الشريط: طلع ونزل، ومشي مع الحبل', 'ribbon: up and down; along the rope')} <b>0 m</b>` : st.x == null ? tr('الشريط مربوط على بُعد <bdi dir="ltr">2.0 m</bdi> من الإيد', 'The ribbon is tied 2.0 m from the hand') : tr('النبضة ماشية... (العرض أبطأ 5 مرات)', 'The pulse is moving... (shown 5 times slower)'); tick(); }
    const y = x => st.x == null ? 0 : st.A * 2.3 * Math.exp(-(((x - st.x) / .17) ** 2));
    function draw(dt) {
      if (st.x != null) { st.x += v() * dt * SLOW; if (!st.arr && st.x >= R) { st.arr = true; st.got.push({ F: st.F, A: st.A }); read(); } if (st.x > 4.6) st.x = null; } g.innerHTML = ''; const p = []; for (let i = 0; i <= 160; i++) { const x = 4 * i / 160; p.push([X0 + x * S, Y - y(x) * Math.min(1, (4 - x) / .25)]); }
      dash(g, X0, Y, X1, Y); poly(g, p, COL.org, 6); const h = p[0][1]; el('rect', { x: X0 - 46, y: h - 13, width: 50, height: 26, rx: 11, fill: '#F2C9A1', stroke: COL.navy, 'stroke-width': 2.5 }, g);
      const rx = X0 + R * S, ry = Y - y(R); dash(g, rx, Y - 60, rx, Y + 62, COL.cur); el('path', { d: `M${rx - 6} ${ry}h12l5 40l-11 -9l-11 9z`, fill: '#D82B35', stroke: COL.navy, 'stroke-width': 2 }, g);
      if (st.x != null && st.x > .3 && st.x < 3.5) arrow(svg, g, [X0 + st.x * S - 24, Y - st.A * 2.3 - 16], [X0 + st.x * S + 36, Y - st.A * 2.3 - 16], COL.sky, 4);
      span(g, X0, rx, 205, '2.0 m', COL.yel);
    }
    L.show(); loop(n, draw);
  };

  // ============ one wave, two graphs ============
  K.MOUNT.wave = function (n) {
    const G0 = 56, G1 = 536, Y1 = 112, Y2 = 272, SX = 60, SY = 42, PT = 3, W = 2, ST = (G1 - G0) / W, svg = el('svg', { viewBox: '0 0 560 350', role: 'img', 'aria-label': 'Top: displacement against position for a moving wave. Bottom: displacement against time for the point at 3 metres' }, n);
    const g = el('g', {}, svg), st = { f: 1, v: 2, A: 1, t: 0, run: true, seen: [] }, q = () => M.wave({ A: st.A, f: st.f, v: st.v });
    const L = lab(n, slider('f', 'التردد f', 'frequency f', .5, 2, .25, 1) + slider('v', 'سرعة الموجة v', 'wave speed v', 1, 4, .5, 2) + slider('A', 'السعة A', 'amplitude A', .4, 1, .2, 1), { f: x => x.toFixed(2) + ' Hz', v: x => x.toFixed(1) + ' m/s', A: x => x.toFixed(1) + ' m' }, st, () => { if (st.touched || !st.seen.length) st.seen.push({ f: st.f, v: st.v, A: st.A }); read(); }, `<div class="mk-bar">${pill('run', 'شغّل', 'Run', 1)}${pill('stop', 'صوّرها (وقّف)', 'Take a photo (stop)')}</div>`), pair = pairIn(st.seen);
    const tick = tasker(L.box, [
      { text: tr('ضاعف التردد بس: λ بقت كام؟', 'Double only the frequency: what happens to λ?'), test: () => pair((a, b) => a.v === b.v && near(b.f, 2 * a.f)) },
      { text: tr('خلّي λ = 2.0 m و T = 0.50 s', 'Make λ = 2.0 m and T = 0.50 s'), test: () => st.touched && near(st.v / st.f, 2) && near(st.f, 2) },
      { text: tr('غيّر السعة بس: λ أو v اتغيّروا؟', 'Change only the amplitude: do λ or v change?'), test: () => pair((a, b) => a.v === b.v && a.f === b.f && a.A !== b.A) }]);
    L.ui.querySelectorAll('[data-b]').forEach(b => b.onclick = () => { st.run = b.dataset.b === 'run'; read(); });
    function read() { const w = q(); L.ui.querySelectorAll('[data-b]').forEach(b => b.classList.toggle('is-on', (b.dataset.b === 'run') === st.run)); L.read.innerHTML = `T = 1 / f = <b>${f(w.T, 's')}</b> · λ = v / f = <b>${f(w.lam, 'm')}</b><br>v = f λ = ${st.f.toFixed(2)} × ${w.lam.toFixed(2)} = <b>${f(w.v, 'm s⁻¹', 1)}</b>`; tick(); }
    const axis = (y, xl) => { el('line', { x1: G0, x2: G1, y1: y, y2: y, stroke: COL.ink, 'stroke-width': 1.5 }, g); el('line', { x1: G0, x2: G0, y1: y - 54, y2: y + 54, stroke: COL.ink, 'stroke-width': 1.5 }, g); label(g, G0 - 16, y - 46, 'y', COL.ink, 16); label(g, G1 + 4, y + 16, xl, COL.ink, 16); };
    function draw(dt) {
      if (st.run) st.t += dt * .5; const w = q(), t = st.t; g.innerHTML = ''; axis(Y1, 'x'); axis(Y2, 't');
      const p = []; for (let i = 0; i <= 200; i++) { const x = 8 * i / 200; p.push([G0 + x * SX, Y1 - w.y(x, t) * SY]); } poly(g, p, COL.sky);
      const c0 = ((t * w.f + .25) % 1) * w.lam, c = c0 + (Math.max(0, Math.ceil((.05 - c0) / w.lam)) * w.lam); if (c + w.lam <= 7.95) span(g, G0 + c * SX, G0 + (c + w.lam) * SX, Y1 + 62, 'λ', COL.yel);
      const px = G0 + PT * SX, py = Y1 - w.y(PT, t) * SY; dash(g, px, Y1 - 46, px, Y1 + 46, COL.cur); el('circle', { cx: px, cy: py, r: 8, fill: COL.cur, stroke: COL.navy, 'stroke-width': 2.5 }, g);
      const t0 = Math.max(0, t - W * .75), r = []; for (let i = 0; i <= 160; i++) { const u = t0 + (t - t0) * i / 160; r.push([G0 + (u - t0) * ST, Y2 - w.y(PT, u) * SY]); } poly(g, r, COL.cur); el('circle', { cx: r[160][0], cy: r[160][1], r: 7, fill: COL.cur, stroke: COL.navy, 'stroke-width': 2 }, g);
      const kT = Math.ceil(t0 / w.T) * w.T; if (kT + w.T <= t) span(g, G0 + (kT - t0) * ST, G0 + (kT + w.T - t0) * ST, Y2 + 62, 'T', COL.org);
      label(g, G0 + 112, 34, isEn() ? 'photo: the whole rope now' : 'صورة: الحبل كله دلوقتي', COL.sky, 16); label(g, G0 + 112, Y2 - 64, isEn() ? 'video: the red point only' : 'فيديو: النقطة الحمرا بس', COL.cur, 16);
    }
    L.show(); loop(n, draw);
  };

  // ============ transverse and longitudinal ============
  K.MOUNT.kinds = function (n) {
    const X0 = 34, DX = 11, N = 46, LAM = 190, Y = [104, 128, 152, 176, 200], MK = 23, svg = el('svg', { viewBox: '0 0 560 268', role: 'img', 'aria-label': 'Rows of particles carrying a transverse or a longitudinal wave; one particle is marked' }, n);
    const g = el('g', {}, svg), st = { k: 't', t: 0, run: true, A: 20, c: 20, seen: new Set(['t']), hit: new Set() }, ph = x => 2 * Math.PI * (x / LAM - st.t * .5);
    const L = lab(n, slider('A', 'السعة', 'amplitude', 8, 24, 4, 20) + slider('c', 'المؤشر الأصفر', 'yellow marker', 0, 100, 1, 20), { A: v => v / 4 + ' cm', c: v => v + '' }, st, () => read(), `<div class="mk-bar">${pill('t', 'مستعرضة', 'Transverse', 1)}${pill('l', 'طولية', 'Longitudinal', 1)}${pill('run', 'وقّف / شغّل', 'Stop / run')}</div>`);
    const tick = tasker(L.box, [
      { text: tr('شوف النوعين وتابع النقطة الحمرا في كل واحدة', 'Look at both kinds and follow the red particle in each'), test: () => st.seen.size === 2 },
      { text: tr('وقّف الطولية وحط المؤشر على نص تضاغط', 'Stop the longitudinal wave and put the marker on a compression'), test: () => st.hit.has('c') },
      { text: tr('وبعدين على نص تخلخل', 'Then put it on a rarefaction'), test: () => st.hit.has('r') }]);
    L.ui.querySelectorAll('[data-b]').forEach(b => b.onclick = () => { if (b.dataset.b === 'run') st.run = !st.run; else { st.k = b.dataset.b; st.seen.add(st.k); st.run = true; } read(); });
    const at = () => X0 + st.c / 100 * DX * (N - 1), near2 = c => { const d = ((ph(at()) - c) / (2 * Math.PI) % 1 + 1) % 1; return Math.min(d, 1 - d) < .07; };
    function read() {
      L.ui.querySelectorAll('[data-b]').forEach(b => { if (b.dataset.b !== 'run') b.classList.toggle('is-on', b.dataset.b === st.k); }); const C = st.k === 'l' && !st.run && near2(Math.PI), R = st.k === 'l' && !st.run && near2(0); if (st.touched && C) st.hit.add('c'); if (st.touched && R) st.hit.add('r');
      L.read.innerHTML = st.k === 't' ? tr('النقطة بتهتز <b>عمودي</b> على اتجاه الموجة: قمم وقيعان', 'The particle moves <b>at right angles</b> to the wave: crests and troughs') : C ? tr('المؤشر على <b>تضاغط</b>: الجسيمات متزاحمة', 'The marker is on a <b>compression</b>: particles crowded') : R ? tr('المؤشر على <b>تخلخل</b>: الجسيمات متباعدة', 'The marker is on a <b>rarefaction</b>: particles spread out') : tr('النقطة بتهتز <b>على نفس خط</b> الموجة: تضاغط وتخلخل', 'The particle moves <b>along</b> the wave: compressions and rarefactions'); tick();
    }
    function draw(dt) {
      if (st.run) st.t += dt; g.innerHTML = ''; arrow(svg, g, [40, 36], [210, 36], COL.sky, 5); label(g, 125, 18, isEn() ? 'wave direction' : 'اتجاه الموجة', COL.sky, 16);
      for (let i = 0; i < N; i++) for (let j = 0; j < 5; j++) { const x = X0 + i * DX, s = st.A * Math.sin(ph(x)), m = i === MK && j === 2, X = x + (st.k === 'l' ? s * .9 : 0), yy = Y[j] - (st.k === 't' ? s * 1.4 : 0); if (!m) el('circle', { cx: X, cy: yy, r: 3.4, fill: COL.sky, opacity: .8 }, g); }
      const x = X0 + MK * DX, s = st.A * Math.sin(ph(x)), a = st.k === 't' ? [x, Y[2] - s * 1.4] : [x + s * .9, Y[2]], r = st.k === 't' ? st.A * 1.4 : st.A * .9; el('line', st.k === 't' ? { x1: x, x2: x, y1: Y[2] - r, y2: Y[2] + r, stroke: COL.cur, 'stroke-width': 3 } : { x1: x - r, x2: x + r, y1: Y[2], y2: Y[2], stroke: COL.cur, 'stroke-width': 3 }, g); el('circle', { cx: a[0], cy: a[1], r: 8, fill: COL.cur, stroke: COL.navy, 'stroke-width': 2.5 }, g);
      if (st.k === 'l') { const c0 = ((.5 + st.t * .5) % 1) * LAM; for (let c = c0; c < DX * (N - 1); c += LAM) if (c > 24) label(g, X0 + c, 78, isEn() ? 'compression' : 'تضاغط', COL.org, 15); }
      el('line', { x1: at(), x2: at(), y1: 70, y2: 246, stroke: COL.yel, 'stroke-width': 2.5 }, g); el('path', { d: `M${at() - 8} 256h16l-8 -12z`, fill: COL.yel }, g);
    }
    L.show(); loop(n, draw);
  };

  // ============ P and S waves ============
  K.MOUNT.quake = function (n) {
    const X0 = 46, S = 1.12, Y = 130, svg = el('svg', { viewBox: '0 0 560 268', role: 'img', 'aria-label': 'P and S waves spread from an earthquake; the P wave reaches the station first' }, n);
    el('rect', { x: 0, y: Y, width: 560, height: 138, fill: COL.org, opacity: .28 }, svg); el('rect', { x: 0, y: Y - 3, width: 560, height: 6, fill: COL.bank }, svg); const g = el('g', {}, svg), st = { d: 150, t: null, got: [] }, q = () => M.quake(st.d);
    const L = lab(n, slider('d', 'بُعد المحطة', 'distance to the station', 50, 400, 50, 150), { d: v => v + ' km' }, st, () => { st.t = null; read(); }, `<div class="mk-bar">${pill('go', 'ابدأ الزلزال', 'Start the earthquake', 1)}</div>`), pair = pairIn(st.got); quiet(L);
    const tick = tasker(L.box, [
      { text: tr('ابدأ الزلزال: مين بيوصل الأول، P ولا S؟', 'Start it: which arrives first, P or S?'), test: () => st.got.length > 0 },
      { text: tr('ضاعف المسافة: الفرق بين الوصولين بقى كام ضعف؟', 'Double the distance: how many times longer is the gap?'), test: () => pair((a, b) => b === 2 * a) },
      { text: tr('محطة سجلت فرق حوالي 36 s: الزلزال على بُعد كام؟', 'A station records a gap of about 36 s: how far is the earthquake?'), test: () => st.got.includes(300) }]);
    L.ui.querySelector('[data-b="go"]').onclick = () => { st.t = 0; read(); };
    function read() { const c = q(), t = st.t; L.read.innerHTML = t == null ? tr('سرعات تقريبية: <bdi dir="ltr">P = 6.0 , S = 3.5 km/s</bdi>', 'approximate speeds: P = 6.0 and S = 3.5 km/s') : `P: <b>${t >= c.tp ? f(c.tp, 's', 1) : '…'}</b> · S: <b>${t >= c.ts ? f(c.ts, 's', 1) : '…'}</b><br>${tr('فترة التحذير', 'warning time')} = <b>${t >= c.ts ? f(c.gap, 's', 1) : t >= c.tp ? f(t - c.tp, 's', 1) : '…'}</b>`; tick(); }
    let acc = 0;
    function draw(dt) {
      const c = q(); if (st.t != null && st.t < c.ts + 4) { const b = st.t; st.t += dt * 18; if (b < c.ts && st.t >= c.ts) st.got.push(st.d); acc += dt; if (acc > .08 || st.t >= c.ts) { acc = 0; read(); } }
      g.innerHTML = ''; const X = X0 + st.d * S, hit = st.t != null && st.t >= c.ts, sh = hit ? 3 * Math.sin(st.t * 3) : st.t != null && st.t >= c.tp ? Math.sin(st.t * 3) : 0;
      [[6, COL.sky, 'P'], [3.5, COL.cur, 'S']].forEach(([v, col, t]) => { if (st.t == null) return; for (let k = 0; k < 3; k++) { const r = v * (st.t - k * 2.2) * S; if (r > 4 && r < 520) el('path', { d: `M${X0 + r} ${Y}A${r} ${r} 0 0 1 ${X0 + r * Math.cos(1.1)} ${Y + r * Math.sin(1.1)}`, fill: 'none', stroke: col, 'stroke-width': 4 - k, opacity: 1 - k * .3 }, g); } const r = v * st.t * S; if (r > 20 && r < 490) label(g, X0 + r + 2, Y - 16, t, col, 18); });
      el('path', { d: `M${X0} ${Y - 12}l5 12l12 2l-9 8l3 13l-11 -7l-11 7l3 -13l-9 -8l12 -2z`, fill: COL.cur, stroke: COL.navy, 'stroke-width': 2 }, g);
      el('rect', { x: X - 17 + sh, y: Y - 29, width: 34, height: 26, rx: 4, fill: COL.yel, stroke: COL.navy, 'stroke-width': 2.5 }, g); label(g, X + sh, Y - 42, isEn() ? 'station' : 'المحطة', COL.yel, 15); span(g, X0, X, 252, `${st.d} km`, COL.yel);
    }
    L.show(); loop(n, draw);
  };

  // ============ move the wave by v Δt ============
  K.MOUNT.shift = function (n) {
    const X0 = 60, S = 76, Y = 152, W = { f: { A: 2, lam: 4, v: 1, t: 1, ph: 0, s: 34, tk: 1 }, d: { A: .2, lam: 1.6, v: 4, t: .5, ph: Math.PI / 2, s: 340, tk: .4 } }, svg = el('svg', { viewBox: '0 0 560 260', role: 'img', 'aria-label': 'A wave at time zero, dashed, and the same wave moved to the right, solid' }, n);
    const g = el('g', {}, svg), st = { k: 'f', d: 0, ok: new Set() };
    const L = lab(n, slider('d', 'الإزاحة يمين d', 'shift right d', 0, 4, .1, 0), { d: v => v.toFixed(1) + ' m' }, st, () => read(), `<div class="mk-bar">${pill('f', 'تمرين (و) ص 106', 'Exercise (f), p. 106', 1)}${pill('d', 'تمرين (د) ص 104', 'Exercise (d), p. 104', 1)}</div>`);
    const tick = tasker(L.box, [
      { text: tr('(و) سرعتها 1.0 m/s: ارسمها عند <bdi dir="ltr">t = 1.0 s</bdi>', '(f): v = 1.0 m/s. Draw it at t = 1.0 s'), test: () => st.ok.has('f') },
      { text: tr('(د) سرعتها 4.0 m/s: ارسمها عند <bdi dir="ltr">t = 0.50 s</bdi>', '(d): v = 4.0 m/s. Draw it at t = 0.50 s'), test: () => st.ok.has('d') }]);
    L.ui.querySelectorAll('[data-b]').forEach(b => b.onclick = () => { st.k = b.dataset.b; st.d = 0; const i = L.ui.querySelector('[data-k=d]'); i.value = 0; i.dispatchEvent(new Event('input', { bubbles: true })); read(); });
    function read() {
      L.ui.querySelectorAll('[data-b]').forEach(b => b.classList.toggle('is-on', b.dataset.b === st.k)); const w = W[st.k], hit = near(st.d, w.v * w.t), full = !hit && st.d > 0 && near(Math.abs(((st.d - w.v * w.t) / w.lam) % 1), 0); if (hit) st.ok.add(st.k);
      L.read.innerHTML = `d = v Δt → Δt = ${st.d.toFixed(1)} / ${w.v.toFixed(1)} = <b>${f(st.d / w.v, 's')}</b><br>${hit ? tr('✓ هو ده شكلها عند الزمن المطلوب', '✓ This is the wave at the required time') : full ? tr('نفس الشكل، بس الموجة مشيت أقل أو أكتر بطول موجي كامل', 'Same shape, but it has moved a whole wavelength more or less') : tr(`المطلوب Δt = ${w.t.toFixed(w.t < 1 ? 2 : 1)} s`, `Required: Δt = ${w.t.toFixed(w.t < 1 ? 2 : 1)} s`)}`; tick(); draw();
    }
    function draw() {
      const w = W[st.k]; g.innerHTML = ''; const c = d => { const p = []; for (let i = 0; i <= 200; i++) { const x = 6.2 * i / 200; p.push([X0 + x * S, Y - w.A * Math.sin(2 * Math.PI * (x - d) / w.lam + w.ph) * w.s]); } return p; };
      el('line', { x1: X0, x2: 546, y1: Y, y2: Y, stroke: COL.ink, 'stroke-width': 1.5 }, g); el('line', { x1: X0, x2: X0, y1: 70, y2: 238, stroke: COL.ink, 'stroke-width': 1.5 }, g); label(g, 542, Y + 18, 'x', COL.ink, 16); label(g, X0 - 34, 70, 'y', COL.ink, 16);
      [1, -1].forEach(k => { dash(g, X0, Y - k * w.A * w.s, 540, Y - k * w.A * w.s); label(g, X0 - 10, Y - k * w.A * w.s, (k < 0 ? '−' : '') + w.A.toFixed(1), COL.ink, 14, 'end'); });
      for (let i = 1, x; (x = i * w.tk) <= 6.05; i++) { el('line', { x1: X0 + x * S, x2: X0 + x * S, y1: Y - 5, y2: Y + 5, stroke: COL.ink, 'stroke-width': 1.5 }, g); if (st.k === 'f' || i % 2 === 0) label(g, X0 + x * S, Y + 18, x.toFixed(1), COL.ink, 13); }
      poly(g, c(0), COL.ink, 2.5, '6 6'); if (st.d > 0) { poly(g, c(st.d), COL.sky, 4); const cr = st.k === 'f' ? 1 : 0, y = Y - w.A * w.s - 14; arrow(svg, g, [X0 + cr * S, y], [X0 + (cr + st.d) * S, y], COL.yel, 4); label(g, X0 + (cr + st.d / 2) * S, y - 14, 'd', COL.yel, 16); }
    }
    L.show(); read();
  };
})();
