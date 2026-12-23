/* Comnt Mechanics Kit · moments and equilibrium (lessons 1-4 and 1-5). Needs mech-engine.js + mech-kit.js.
 *   <div data-mk="ruler"></div>                     coins on a ruler over a pencil (book p.22)
 *   <div data-mk="moment"></div>                    Moment Lab: force, distance, angle → arm, sign, M (tasks)
 *   <div data-mk="cables" data-mode="bottle|two"></div>   a load on two cables: equal angles from the vertical / two angles
 *   <div data-mk="fbd"></div>                       choose the forces that act on the body
 *   <div data-mk="sag"></div>                       power line: less sag → more tension */
(function () {
  'use strict';
  const M = window.ComntMech, K = window.MechKit, { el, h, arrow, label, tr, COL } = K;
  const f1 = (v, u) => M.fmt(v, u, 1), f2 = (v, u) => M.fmt(v, u, 2), sgn = v => (v > 0 ? '+' : '') + M.fmt(v, 'N m', 1);
  const V = (b, s) => `${b}<tspan font-size="11" dy="4">${s}</tspan>`;
  const slider = (k, ar, en, min, max, step, val) => `<label class="mk-slider"><span>${tr(ar, en)}</span><input type="range" min="${min}" max="${max}" step="${step}" value="${val}" data-k="${k}"><b></b></label>`;
  /** tasks that stay ticked once done */
  function tasker(box, tasks) {
    return () => { tasks.forEach(t => { if (!t.ok && t.test()) t.ok = true; });
      box.innerHTML = `<b>${tr('مهمتك', 'Your tasks')}</b>` + tasks.map(t => `<div class="mk-task${t.ok ? ' is-done' : ''}"><i>${t.ok ? '✓' : '○'}</i><span>${t.text}</span></div>`).join(''); };
  }
  function lab(n, sliders, units, st, draw, extra = '') {
    n.classList.add('mk-board', 'mk-lab');
    const ui = h(`<div><div class="mk-sliders">${sliders}</div>${extra}<div class="mk-read" dir="ltr" aria-live="polite"></div><div class="mk-tasks"></div></div>`);
    n.appendChild(ui);
    const show = () => { ui.querySelectorAll('input').forEach(i => { i.nextElementSibling.textContent = units[i.dataset.k](+i.value); }); draw(); };
    ui.querySelectorAll('input').forEach(i => i.addEventListener('input', () => { st[i.dataset.k] = +i.value; st.touched = true; show(); }));
    return { ui, show, read: ui.querySelector('.mk-read'), box: ui.querySelector('.mk-tasks') };
  }
  /** an arc with an arrow head around o; dir +1 = counter-clockwise */
  function turn(svg, g, o, r, dir, color, w = 4) {
    const a1 = (90 - dir * 55) * M.RAD, a2 = (90 + dir * 55) * M.RAD, p = a => [o[0] + r * Math.cos(a), o[1] - r * Math.sin(a)], A = p(a1), B = p(a2), t = [-dir * Math.sin(a2), -dir * Math.cos(a2)];
    el('path', { d: `M${A[0]} ${A[1]}A${r} ${r} 0 0 ${dir > 0 ? 0 : 1} ${B[0]} ${B[1]}`, fill: 'none', stroke: color, 'stroke-width': w }, g);
    arrow(svg, g, [B[0] - t[0] * 3, B[1] - t[1] * 3], [B[0] + t[0] * 9, B[1] + t[1] * 9], color, w);
  }

  Object.assign(K, { slider, tasker, lab });                                        // shared with mech-energy.js

  // ============ coins on a ruler ============
  K.MOUNT.ruler = function (n) {
    const VW = 560, VH = 190, O = [280, 104], S = 13;                                // px per cm; ruler −20 … 20 cm
    const svg = el('svg', { viewBox: `0 0 ${VW} ${VH}`, role: 'img', 'aria-label': 'Coins on both sides of a ruler balanced on a pencil' }, n);
    el('rect', { x: 0, y: 150, width: VW, height: 40, fill: COL.bank, opacity: .5 }, svg);
    el('path', { d: `M${O[0]} ${O[1] + 8}L${O[0] + 26} 150L${O[0] - 26} 150z`, fill: COL.org, opacity: .9 }, svg);
    const g = el('g', {}, svg), st = { n1: 2, d1: 5, d2: 15 };
    g.style.transition = 'transform .35s'; g.style.transformOrigin = `${O[0]}px ${O[1]}px`;
    const L = lab(n, slider('n1', 'عدد العملات (شمال)', 'coins on the left', 1, 6, 1, 2) + slider('d1', 'بُعدهم d₁', 'their distance d₁', 1, 18, 1, 5) + slider('d2', 'بُعد العملة الوحيدة d₂', 'single coin distance d₂', 2, 18, 1, 15),
      { n1: v => v + '', d1: v => v + ' cm', d2: v => v + ' cm' }, st, draw);
    const wins = new Set(), bal = () => st.n1 * st.d1 === st.d2;
    const tick = tasker(L.box, [
      { text: tr('وازن العملة اللي على 15 cm بـ 3 عملات', 'Balance the coin at 15 cm with 3 coins'), test: () => bal() && st.n1 === 3 && st.d2 === 15 },
      { text: tr('وازنها بعملتين بس (حرّك اللي محتاجه)', 'Balance it with only 2 coins (move what you need)'), test: () => bal() && st.n1 === 2 },
      { text: tr('اعمل 3 اتزانات مختلفة: إيه اللي بيتساوى كل مرة؟', 'Find 3 different balances: what is equal every time?'), test: () => wins.size >= 3 }]);
    function draw() {
      g.innerHTML = '';
      el('rect', { x: O[0] - 20 * S, y: O[1] - 8, width: 40 * S, height: 16, rx: 3, fill: '#FFFBF3' }, g);
      for (let c = -20; c <= 20; c++) el('line', { x1: O[0] + c * S, x2: O[0] + c * S, y1: O[1] - 8, y2: O[1] - (c % 5 ? 3 : 1), stroke: COL.navy, 'stroke-width': c % 5 ? 1 : 2 }, g);
      const coin = (x, k, col) => { for (let i = 0; i < k; i++) el('rect', { x: O[0] + x * S - 15, y: O[1] - 17 - i * 9, width: 30, height: 8, rx: 4, fill: col, stroke: COL.navy, 'stroke-width': 1.5 }, g); };
      coin(-st.d1, st.n1, COL.sky); coin(st.d2, 1, COL.yel);
      const net = st.d2 - st.n1 * st.d1, tilt = Math.max(-8, Math.min(8, net * 1.2)); g.style.transform = `rotate(${tilt}deg)`;
      L.read.classList.toggle('is-ok', bal()); if (bal()) wins.add(st.n1 + '/' + st.d1);
      L.read.innerHTML = `${st.n1} × ${st.d1} = <b>${st.n1 * st.d1}</b> &nbsp;${bal() ? '=' : net > 0 ? '&lt;' : '&gt;'}&nbsp; 1 × ${st.d2} = <b>${st.d2}</b> ${bal() ? '✓' : ''}`;
      tick();
    }
    L.show();
  };

  // ============ Moment Lab ============
  K.MOUNT.moment = function (n) {
    const VW = 560, VH = 290, O = [110, 150], S = 530;                                // px per metre
    const svg = el('svg', { viewBox: `0 0 ${VW} ${VH}`, role: 'img', 'aria-label': 'A force on a rod: line of action, moment arm and sign of the moment' }, n);
    const g = el('g', {}, svg), st = { F: 20, L: .3, a: 60, up: 1 };
    const L = lab(n, slider('F', 'القوة F', 'force F', 5, 40, 5, 20) + slider('L', 'البُعد عن المحور L', 'distance from the pivot L', .1, .5, .1, .3) + slider('a', 'الزاوية مع القضيب θ', 'angle with the rod θ', 0, 180, 15, 60),
      { F: v => v + ' N', L: v => v.toFixed(2) + ' m', a: v => v + '°' }, st, draw,
      `<div class="mk-bar"><button class="mk-pill mk-pill--y" type="button" data-flip>⇅ ${tr('اقلب القوة', 'Flip the force')}</button></div>`);
    const res = () => M.rodMoment({ F: st.F, L: st.L, deg: st.a * st.up });
    const tick = tasker(L.box, [
      { text: tr('خلّي العزم صفر من غير ما تلغي القوة', 'Make the moment zero without removing the force'), test: () => res().M === 0 },
      { text: tr('وصّل العزم لـ +5.0 N m بأقل قوة ممكنة', 'Reach +5.0 N m with the smallest possible force'), test: () => Math.abs(res().M - 5) < .01 && st.F === 10 },
      { text: tr('خلّي الدوران مع عقارب الساعة', 'Make it turn clockwise'), test: () => res().M < 0 }]);
    L.ui.querySelector('[data-flip]').onclick = () => { st.up = -st.up; L.show(); };
    function draw() {
      g.innerHTML = ''; const r = res(), A = [O[0] + st.L * S, O[1]], th = st.a * st.up * M.RAD, u = [Math.cos(th), -Math.sin(th)], len = 34 + st.F * 1.9;
      el('line', { x1: A[0] - u[0] * 600, y1: A[1] - u[1] * 600, x2: A[0] + u[0] * 600, y2: A[1] + u[1] * 600, stroke: COL.ink, 'stroke-width': 1.5, 'stroke-dasharray': '6 6', opacity: .55 }, g);
      el('line', { x1: O[0], y1: O[1], x2: O[0] + .56 * S, y2: O[1], stroke: '#FFFBF3', 'stroke-width': 12, 'stroke-linecap': 'round', opacity: .9 }, g);
      const t = (O[0] - A[0]) * u[0] + (O[1] - A[1]) * u[1], D = [A[0] + u[0] * t, A[1] + u[1] * t];   // foot of the perpendicular from O
      if (r.d > .004) {
        el('line', { x1: O[0], y1: O[1], x2: D[0], y2: D[1], stroke: COL.mint, 'stroke-width': 4 }, g);
        const m = [(O[0] + D[0]) / 2, (O[1] + D[1]) / 2], up = D[1] < O[1] - 6 ? -1 : 1; label(g, m[0] + (Math.abs(D[1] - O[1]) > 6 ? -14 : 0), m[1] + up * 17, 'd', COL.mint, 17);
      }
      arrow(svg, g, A, [A[0] + u[0] * len, A[1] + u[1] * len], COL.cur, 5); label(g, A[0] + u[0] * (len + 14), A[1] + u[1] * (len + 14), 'F', COL.cur, 17);
      el('circle', { cx: A[0], cy: A[1], r: 6, fill: COL.cur, stroke: COL.navy, 'stroke-width': 2 }, g);
      el('circle', { cx: O[0], cy: O[1], r: 10, fill: COL.org, stroke: COL.navy, 'stroke-width': 3 }, g); label(g, O[0], O[1] + 26, 'O', COL.org, 16);
      if (r.M) turn(svg, g, O, 52, Math.sign(r.M), r.M > 0 ? COL.yel : COL.cur, 4);
      L.read.innerHTML = `d = L sin θ = <b>${f2(r.d, 'm')}</b> · M = F d = <b>${r.M ? sgn(r.M) : '0 N m'}</b> ${r.M ? (r.M > 0 ? '↺' : '↻') : ''}`;
      tick();
    }
    L.show();
  };

  // ============ a load on two cables ============
  K.MOUNT.cables = function (n) {
    const two = n.dataset.mode === 'two', VW = 560, VH = two ? 270 : 262, J = [two ? 210 : 280, 148], top = 14, X = [14, two ? 406 : 546];
    const svg = el('svg', { viewBox: `0 0 ${VW} ${VH}`, role: 'img', 'aria-label': 'A load hanging from two cables, with the tensions to scale' }, n);
    el('path', { d: `M${X[0]} ${J[1]}L${X[0]} ${top}L${X[1]} ${top}L${X[1]} ${J[1]}`, fill: 'none', stroke: COL.ink, 'stroke-width': 6, 'stroke-linejoin': 'round', opacity: .55 }, svg);
    const g = el('g', {}, svg), st = two ? { a1: 45, a2: 45, m: 4 } : { q: 20 };
    const L = two ? lab(n, slider('a1', 'زاوية الشمال مع الأفقي θ₁', 'left angle with the horizontal θ₁', 10, 80, 5, 45) + slider('a2', 'زاوية اليمين مع الأفقي θ₂', 'right angle with the horizontal θ₂', 10, 80, 5, 45) + slider('m', 'كتلة اللافتة m', 'mass of the sign m', 1, 8, 1, 4),
        { a1: v => v + '°', a2: v => v + '°', m: v => v + ' kg' }, st, draw)
      : lab(n, slider('q', 'زاوية كل شريط مع الرأسي θ', 'angle of each band with the vertical θ', 5, 80, 5, 20), { q: v => v + '°' }, st, draw);
    const W = () => (two ? st.m : 1) * 9.8, sol = () => two ? M.cables(W(), st.a1, st.a2) : M.cables(W(), 90 - st.q, 90 - st.q);
    const tick = tasker(L.box, two ? [
      { text: tr('خلّي الشمال يشيل شد أكبر من اليمين', 'Make the left cable carry the larger tension'), test: () => sol().T1 > sol().T2 + .1 },
      { text: tr('خلّي الشد في كل كابل يساوي الوزن', 'Make each tension equal to the weight'), test: () => Math.abs(sol().T1 - W()) < .05 && Math.abs(sol().T2 - W()) < .05 },
      { text: tr('خلّي الكابلين متعامدين بزاويتين مختلفتين', 'Make the cables perpendicular with two different angles'), test: () => st.a1 + st.a2 === 90 && st.a1 !== st.a2 }] : [
      { text: tr('وصّل الشد في كل شريط لنفس وزن الإزازة', 'Make the tension in each band equal to the weight'), test: () => Math.abs(sol().T1 - W()) < .05 },
      { text: tr('خلّي الشد أكتر من ضعف الوزن', 'Make the tension more than twice the weight'), test: () => sol().T1 > 2 * W() }]);
    function draw() {
      g.innerHTML = ''; const r = sol(), k = two ? 1.5 : 9, cap = v => { const m = M.mag(v) * k, s = Math.min(m, 128) / (m || 1); return [J[0] + v.x * k * s, J[1] - v.y * k * s]; };
      [[r.v1, X[0]], [r.v2, X[1]]].forEach(([v, wall]) => {                          // the cable runs to the ceiling or to the side wall
        const u = [v.x / M.mag(v), -v.y / M.mag(v)], t = Math.min((top - J[1]) / u[1], (wall - J[0]) / u[0]);
        el('line', { x1: J[0], y1: J[1], x2: J[0] + u[0] * t, y2: J[1] + u[1] * t, stroke: '#FFFBF3', 'stroke-width': 3, opacity: .8 }, g); el('circle', { cx: J[0] + u[0] * t, cy: J[1] + u[1] * t, r: 5, fill: COL.org }, g);
      });
      if (two) { el('rect', { x: J[0] - 34, y: J[1] + 10, width: 68, height: 30, rx: 6, fill: '#FFFBF3', stroke: COL.navy, 'stroke-width': 2 }, g); const s = el('text', { x: J[0], y: J[1] + 30, 'text-anchor': 'middle', 'font-size': 14, 'font-weight': 800, fill: COL.navy }, g); s.textContent = 'BOOKS'; }
      else el('path', { d: `M${J[0] - 5} ${J[1] + 6}h10v9q8 4 8 14v34h-26v-34q0-10 8-14z`, fill: COL.sky, stroke: COL.navy, 'stroke-width': 2 }, g);
      const wy = J[1] + (two ? 42 : 64); arrow(svg, g, [J[0], wy], [J[0], Math.min(VH - 14, wy + (two ? W() * .75 + 10 : 34))], COL.org, 4.5); label(g, J[0] + 28, wy + 20, 'W', COL.org, 16);
      const A = cap(r.v1), B = cap(r.v2); arrow(svg, g, J, A, COL.sky, 5); arrow(svg, g, J, B, COL.cur, 5);
      if (!two) {                                                                    // horizontal parts cancel, vertical parts carry the weight
        el('line', { x1: A[0], y1: A[1], x2: B[0], y2: B[1], stroke: COL.mint, 'stroke-width': 1.5, 'stroke-dasharray': '4 5' }, g); el('line', { x1: J[0], y1: J[1], x2: J[0], y2: top, stroke: COL.ink, 'stroke-width': 1.5, 'stroke-dasharray': '4 5', opacity: .6 }, g);
      } else {                                                                       // the three forces head to tail close a triangle
        const s = 92 / Math.max(W(), Math.abs(r.v1.x) * 1.1, r.T1 * .8, r.T2 * .8), P0 = [510, 74], P1 = [P0[0], P0[1] + W() * s], P2 = [P1[0] + r.v1.x * s, P1[1] - r.v1.y * s];
        arrow(svg, g, P0, P1, COL.org, 3.5); arrow(svg, g, P1, P2, COL.sky, 3.5); arrow(svg, g, P2, P0, COL.cur, 3.5);
        const t = el('text', { x: 482, y: 210, 'text-anchor': 'middle', 'font-size': 15, 'font-weight': 800, fill: COL.mint }, g); t.textContent = 'ΣF = 0 ✓';
      }
      L.read.innerHTML = two ? `W = <b>${f1(W(), 'N')}</b> · T<sub>1</sub> = <b>${f1(r.T1, 'N')}</b> · T<sub>2</sub> = <b>${f1(r.T2, 'N')}</b><br>T<sub>1</sub> cos θ<sub>1</sub> = T<sub>2</sub> cos θ<sub>2</sub> = <b>${f1(r.v2.x, 'N')}</b>`
        : `W = <b>9.8 N</b> · T = W / (2 cos θ) = <b>${f1(r.T1, 'N')}</b><br>T cos θ = <b>4.9 N</b> · T sin θ = <b>${f1(r.v2.x, 'N')}</b>`;
      tick();
    }
    L.show();
  };

  // ============ free-body diagram: which forces act on the body? ============
  K.MOUNT.fbd = function (n) {
    n.classList.add('mk-board', 'mk-lab');
    const F = (ar, en, sym, a, len, col, ok, ar2, en2) => ({ ar, en, sym, a, len, col, ok, ar2, en2 });
    const SC = [
      { ar: 'كتاب على ترابيزة', en: 'Book on a table', f: [
        F('وزن الكتاب', 'weight of the book', 'F_g', -90, 70, 'org', 1), F('دفع الترابيزة للكتاب', 'table pushes the book', 'F_N', 90, 70, 'sky', 1),
        F('ضغط الكتاب على الترابيزة', 'book pushes the table', '?', -60, 60, 'cur', 0, 'دي قوة على <b>الترابيزة</b> مش على الكتاب.', 'This acts on the <b>table</b>, not on the book.'), F('وزن الترابيزة', 'weight of the table', '?', -120, 60, 'cur', 0, 'ده وزن جسم تاني خالص.', 'That is the weight of another body.')] },
      { ar: 'مصباح بكابلين', en: 'Lamp on two cables', f: [
        F('وزن المصباح', 'weight of the lamp', 'F_g', -90, 80, 'org', 1), F('شد الكابل الشمال', 'left cable tension', 'T_1', 150, 80, 'sky', 1), F('شد الكابل اليمين', 'right cable tension', 'T_2', 30, 80, 'mint', 1),
        F('شد الكابل للسقف', 'cable pulls the ceiling', '?', -30, 60, 'cur', 0, 'دي على <b>السقف</b>. إحنا بنعزل المصباح بس.', 'This acts on the <b>ceiling</b>. We isolate the lamp only.')] },
      { ar: 'قطعة في زنبرك', en: 'Block on a spring', f: [
        F('وزن القطعة', 'weight of the block', 'F_g', -90, 70, 'org', 1), F('قوة الزنبرك', 'spring force', 'F_e', 90, 70, 'sky', 1), F('القوة العمودية من الأرض', 'normal force from the floor', '?', 60, 60, 'cur', 0, 'القطعة متعلّقة ومش لامسة أي سطح، فمفيش قوة عمودية.', 'The block hangs and touches no surface, so there is no normal force.')] }];
    const svg = el('svg', { viewBox: '0 0 560 200', role: 'img', 'aria-label': 'Free-body diagram' }, n), g = el('g', {}, svg);
    const ui = h('<div><div class="mk-bar" data-sc></div><div class="mk-bar" data-f></div><div class="mk-read" aria-live="polite"></div></div>'); n.appendChild(ui);
    const read = ui.querySelector('.mk-read'); let cur = 0; const on = SC.map(() => new Set());
    const sym = s => s.includes('_') ? V(s.split('_')[0], s.split('_')[1]) : s;
    function draw(msg) {
      const S = SC[cur], O = [280, 100]; g.innerHTML = '';
      ui.querySelector('[data-sc]').innerHTML = SC.map((s, i) => `<button class="mk-pill mk-pill--y${i === cur ? ' is-on' : ''}" type="button" data-i="${i}">${tr(s.ar, s.en)}</button>`).join('');
      ui.querySelector('[data-f]').innerHTML = S.f.map((f, i) => `<button class="mk-pill${on[cur].has(i) ? ' is-picked' : ''}" type="button" data-j="${i}">${on[cur].has(i) ? '✓ ' : ''}${tr(f.ar, f.en)}</button>`).join('');
      S.f.forEach((f, i) => { if (!on[cur].has(i)) return; const u = [Math.cos(f.a * M.RAD), -Math.sin(f.a * M.RAD)]; arrow(svg, g, O, [O[0] + u[0] * f.len, O[1] + u[1] * f.len], COL[f.col], 5); label(g, O[0] + u[0] * f.len + (Math.abs(u[0]) < .1 ? 24 : u[0] * 20), O[1] + u[1] * (f.len - (Math.abs(u[0]) < .1 ? 14 : 0)), sym(f.sym), COL[f.col], 17); });
      el('circle', { cx: O[0], cy: O[1], r: 15, fill: '#FFFBF3', stroke: COL.navy, 'stroke-width': 3 }, g);
      const need = S.f.filter(f => f.ok).length, got = S.f.filter((f, i) => f.ok && on[cur].has(i)).length, done = got === need;
      read.classList.toggle('is-ok', done && !msg);
      read.innerHTML = msg || (done ? tr('✓ المخطط كامل: ΣF = 0', '✓ Diagram complete: ΣF = 0') : tr(`اختار القوى اللي بتأثر على الجسم نفسه (${got} من ${need})`, `Pick the forces acting on the body itself (${got} of ${need})`));
    }
    ui.addEventListener('click', e => {
      const a = e.target.closest('[data-i]'), b = e.target.closest('[data-j]');
      if (a) { cur = +a.dataset.i; draw(); }
      if (b) { const j = +b.dataset.j, f = SC[cur].f[j]; if (!f.ok) { draw('✗ ' + tr(f.ar2, f.en2)); return; } on[cur].has(j) ? on[cur].delete(j) : on[cur].add(j); draw(); }
    });
    draw();
  };

  // ============ power line ============
  K.MOUNT.sag = function (n) {
    const VW = 560, VH = 190, A = [60, 46], B = [500, 46], W = 200, st = { a: 20 };
    const svg = el('svg', { viewBox: `0 0 ${VW} ${VH}`, role: 'img', 'aria-label': 'A power line between two poles: less sag needs more tension' }, n);
    el('rect', { x: 0, y: 176, width: VW, height: 14, fill: COL.bank, opacity: .6 }, svg);
    [A, B].forEach(p => { el('rect', { x: p[0] - 5, y: p[1] - 14, width: 10, height: 146, fill: COL.org, opacity: .7 }, svg); el('rect', { x: p[0] - 20, y: p[1] - 8, width: 40, height: 7, fill: COL.org }, svg); });
    const g = el('g', {}, svg);
    const L = lab(n, slider('a', 'زاوية السلك مع الأفقي θ', 'wire angle with the horizontal θ', 1, 30, 1, 20), { a: v => v + '°' }, st, draw); L.box.remove();
    function draw() {
      g.innerHTML = ''; const t = Math.tan(st.a * M.RAD), T = W / (2 * Math.sin(st.a * M.RAD)), c = [280, 46 + 220 * t], len = Math.min(150, 26 + T * .06), u = [Math.cos(st.a * M.RAD), Math.sin(st.a * M.RAD)];
      el('path', { d: `M${A[0]} ${A[1]}Q${c[0]} ${c[1]} ${B[0]} ${B[1]}`, fill: 'none', stroke: '#FFFBF3', 'stroke-width': 3 }, g);
      const mid = 46 + 110 * t; arrow(svg, g, [280, mid], [280, mid + 36], COL.cur, 4); label(g, 306, mid + 24, 'W', COL.cur, 15);
      const P = [A[0] + 12, A[1] + 12 * t], Q = [B[0] - 12, B[1] + 12 * t];
      arrow(svg, g, [P[0] + u[0] * len, P[1] + u[1] * len], P, COL.yel, 5); arrow(svg, g, [Q[0] - u[0] * len, Q[1] + u[1] * len], Q, COL.yel, 5);
      label(g, 130, 24, 'T', COL.yel, 17); label(g, 430, 24, 'T', COL.yel, 17);
      L.read.innerHTML = `W = 200 N · T = W / (2 sin θ) = <b>${M.fmt(T, 'N', 0)}</b> = <b>${f1(T / W)} × W</b>`;
    }
    L.show();
  };
})();
