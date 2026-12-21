/* Comnt Mechanics Kit · projectiles (lessons 1-2 and 1-3). Needs mech-engine.js + mech-kit.js.
 *   <div data-mk="coins"></div>                               two coins: one flicked, one dropped
 *   <div data-mk="launch" data-mode="flat|angle"></div>       Projectile Lab (tasks, ghosts of earlier shots)
 *   <div data-mk="flight" data-v0 data-angle data-h data-every></div>   drag time along one flight, watch vx, vy, v
 *   <div data-mk="fireworks"></div>                           shards thrown at equal speeds stay on a circle */
(function () {
  'use strict';
  const M = window.ComntMech, K = window.MechKit, { el, h, arrow, label, tr, COL } = K;
  const f1 = (v, u) => M.fmt(v, u, 1), f2 = (v, u) => M.fmt(v, u, 2);
  const V = (b, s) => `${b}<tspan font-size="11" dy="4">${s}</tspan>`;
  const slider = (k, ar, en, min, max, step, val) => `<label class="mk-slider"><span>${tr(ar, en)}</span><input type="range" min="${min}" max="${max}" step="${step}" value="${val}" data-k="${k}"><b></b></label>`;
  const taskList = (box, tasks) => { box.innerHTML = `<b>${tr('مهمتك', 'Your tasks')}</b>` + tasks.map(t => `<div class="mk-task${t.done() ? ' is-done' : ''}"><i>${t.done() ? '✓' : '○'}</i><span>${t.text}</span></div>`).join(''); };
  const ball = (g, p, c, r = 8) => el('circle', { cx: p[0], cy: p[1], r, fill: c, stroke: COL.navy, 'stroke-width': 2.5 }, g);
  /** run fn(t) from 0 to T (seconds of flight), at `rate` × real time */
  function player(fn, rate = 1) {
    let raf = 0;
    return { stop() { cancelAnimationFrame(raf); },
      play(T, done) { cancelAnimationFrame(raf); let t = 0, last = 0;
        const step = ts => { t = Math.min(T, t + Math.min(.05, (ts - (last || ts)) / 1000) * rate); last = ts; fn(t); if (t < T) raf = requestAnimationFrame(step); else done && done(); };
        raf = requestAnimationFrame(step); } };
  }

  // ============ two coins off a table ============
  K.MOUNT.coins = function (n) {
    n.classList.add('mk-board', 'mk-lab');
    const H = 0.8, S = 250, VW = 560, VH = 262, X0 = 120, Y0 = 30;                    // a 0.80 m table, metres → px
    const P = (x, y) => [X0 + x * S, Y0 + (H - y) * S], T = M.fallTime(H);
    const svg = el('svg', { viewBox: `0 0 ${VW} ${VH}`, role: 'img', 'aria-label': 'One coin is flicked off a table, another is dropped at the same moment' }, n);
    el('rect', { x: 0, y: P(0, 0)[1] + 8, width: VW, height: 24, fill: COL.bank, opacity: .55 }, svg);
    el('rect', { x: 0, y: Y0 + 8, width: X0 - 14, height: 10, fill: COL.org, opacity: .8 }, svg); el('rect', { x: 14, y: Y0 + 18, width: 10, height: H * S - 10, fill: COL.org, opacity: .5 }, svg);
    const lines = el('g', {}, svg), trail = el('g', {}, svg), top = el('g', {}, svg);
    const ui = h(`<div><div class="mk-sliders">${slider('v', 'قوة النقرة (v₀)', 'flick speed (v₀)', 0.5, 4, 0.5, 2)}</div>
      <div class="mk-bar"><button class="mk-pill mk-pill--y" type="button" data-go>▶ ${tr('انقر!', 'Flick!')}</button></div>
      <div class="mk-read" dir="ltr" aria-live="polite"></div><div class="mk-tasks"></div></div>`);
    n.appendChild(ui);
    const inp = ui.querySelector('input'), read = ui.querySelector('.mk-read'), box = ui.querySelector('.mk-tasks'), runs = [];
    const tasks = [{ text: tr('جرّب 3 نقرات بقوة مختلفة: هتسمع خبطة واحدة ولا اتنين؟', 'Try 3 different flicks: do you hear one knock or two?'), done: () => new Set(runs).size >= 3 }];
    const r = () => M.projectile({ v0: +inp.value, h: H });
    function frame(t) {
      const a = r().at(t); top.innerHTML = '';
      const A = P(a.x, a.y), B = P(-0.04, a.y);
      el('line', { x1: B[0], y1: B[1], x2: A[0], y2: A[1], stroke: COL.ink, 'stroke-width': 1.5, 'stroke-dasharray': '4 5', opacity: .7 }, top);
      ball(top, B, COL.sky, 9); ball(top, A, COL.cur, 9);
      read.innerHTML = `t = <b>${f2(t, 's')}</b> · x<sub>A</sub> = <b>${f2(a.x, 'm')}</b> · y<sub>A</sub> = y<sub>B</sub> = <b>${f2(H - a.y, 'm')}</b>`;
    }
    function reset() {
      ui.querySelector('.mk-slider b').textContent = (+inp.value).toFixed(1) + ' m/s';
      lines.innerHTML = trail.innerHTML = ''; read.classList.remove('is-ok');
      for (let i = 0; i <= 4; i++) { const a = r().at(T * i / 4), y = P(0, a.y)[1]; el('line', { x1: P(-0.04, 0)[0], y1: y, x2: VW, y2: y, stroke: COL.dim, 'stroke-width': 1.5 }, lines); }
      frame(0);
    }
    const pl = player(t => { frame(t); }, .35);                                      // slow motion
    ui.querySelector('[data-go]').onclick = () => { reset(); pl.play(T, () => {
      for (let i = 0; i <= 4; i++) { const a = r().at(T * i / 4); ball(trail, P(a.x, a.y), COL.cur, 5); ball(trail, P(-0.04, a.y), COL.sky, 5); }
      read.classList.add('is-ok'); read.innerHTML = `🔊 t<sub>A</sub> = t<sub>B</sub> = <b>${f2(T, 's')}</b> · x<sub>A</sub> = <b>${f2(r().range, 'm')}</b>`;
      runs.push(inp.value); taskList(box, tasks); }); };
    inp.addEventListener('input', () => { pl.stop(); reset(); });
    reset(); taskList(box, tasks);
  };

  // ============ Projectile Lab ============
  K.MOUNT.launch = function (n) {
    n.classList.add('mk-board', 'mk-lab');
    const flat = n.dataset.mode !== 'angle', WX = flat ? 124 : 94, WY = flat ? 84 : 48, target = flat ? 60 : 34;
    const S = 560 / (WX + 8), VW = 560, X0 = 4 * S + 6, VH = WY * S + 34, base = WY * S + 4;
    const P = (x, y) => [X0 + x * S, base - y * S];
    const svg = el('svg', { viewBox: `0 0 ${VW} ${VH.toFixed(0)}`, role: 'img', 'aria-label': 'Projectile lab: launch a ball and measure its flight' }, n);
    el('rect', { x: 0, y: base, width: VW, height: VH - base, fill: COL.bank, opacity: .55 }, svg);
    for (let x = 10; x < WX; x += 10) { const p = P(x, 0); el('line', { x1: p[0], y1: p[1], x2: p[0], y2: p[1] + 5, stroke: COL.ink, 'stroke-width': 1.5 }, svg); if (x % 20 === 0) label(svg, p[0], p[1] + 17, x + '', COL.ink, 12); }
    label(svg, P(target, 0)[0], base - 12, '🎯', COL.yel, 18);
    const tower = el('rect', { x: X0 - 12, width: 12, fill: COL.org, opacity: .6 }, svg);
    const ghosts = el('g', { opacity: .4 }, svg), dots = el('g', {}, svg), top = el('g', {}, svg);
    const ui = h(`<div><div class="mk-sliders">
        ${flat ? slider('v0', 'سرعة القذف v₀', 'launch speed v₀', 5, 30, 1, 15) : slider('v0', 'سرعة القذف v₀', 'launch speed v₀', 9.8, 29.4, 4.9, 19.6)}
        ${flat ? slider('h', 'الارتفاع y', 'height y', 4.9, 78.4, 4.9, 44.1) : slider('angle', 'زاوية القذف θ', 'launch angle θ', 10, 85, 5, 45)}
      </div>
      <div class="mk-bar"><button class="mk-pill mk-pill--y" type="button" data-go>▶ ${tr('اقذف', 'Launch')}</button><button class="mk-pill" type="button" data-clear>↺ ${tr('امسح', 'Clear')}</button></div>
      <div class="mk-read" dir="ltr" aria-live="polite"></div><div class="mk-tasks"></div></div>`);
    n.appendChild(ui);
    const st = flat ? { v0: 15, angle: 0, h: 44.1 } : { v0: 19.6, angle: 45, h: 0 }, runs = [];
    const read = ui.querySelector('.mk-read'), box = ui.querySelector('.mk-tasks'), k = flat ? .55 : .45;
    const hits = () => runs.filter(r => Math.abs(r.range - target) < 1);
    const tasks = flat ? [
      { text: tr('نفس الارتفاع وسرعتين مختلفتين: زمن الطيران اتغير؟', 'Same height, two speeds: did the flight time change?'), done: () => runs.some(a => runs.some(b => a.h === b.h && a.v0 !== b.v0)) },
      { text: tr('خلّي زمن الطيران 2.0 s بالظبط', 'Make the flight last exactly 2.0 s'), done: () => runs.some(r => Math.abs(r.T - 2) < .02) },
      { text: tr('اضرب الهدف 🎯 عند 60 m', 'Hit the target 🎯 at 60 m'), done: () => hits().length > 0 },
    ] : [
      { text: tr('ثبّت السرعة وجرّب 3 زوايا منهم الأبعد مدى', 'Keep the speed; try 3 angles, including the one that goes farthest'), done: () => runs.some(r => r.angle === 45 && new Set(runs.filter(q => q.v0 === r.v0).map(q => q.angle)).size >= 3) },
      { text: tr('اضرب الهدف 🎯 عند 34 m بزاويتين مختلفتين', 'Hit the target 🎯 at 34 m with two different angles'), done: () => new Set(hits().map(r => r.angle)).size >= 2 },
      { text: tr('خلّي الكرة تفضل في الهوا 3.0 s', 'Keep the ball in the air for 3.0 s'), done: () => runs.some(r => Math.abs(r.T - 3) < .03) },
    ];
    const sim = () => M.projectile(st);
    function frame(t) {
      const r = sim(), a = r.at(t), p = P(a.x, Math.max(0, a.y)); top.innerHTML = '';
      arrow(svg, top, p, [p[0] + a.vx * k * S, p[1]], COL.cur, 3.5);
      if (Math.abs(a.vy) > .6) arrow(svg, top, p, [p[0], p[1] - a.vy * k * S], COL.sky, 3.5);
      arrow(svg, top, p, [p[0] + a.vx * k * S, p[1] - a.vy * k * S], COL.yel, 4);
      ball(top, p, '#FFFBF3', 7);
    }
    function show(done) {
      const r = sim(), hit = done && Math.abs(r.range - target) < 1;
      ui.querySelectorAll('input').forEach(i => { i.nextElementSibling.textContent = i.dataset.k === 'angle' ? i.value + '°' : (+i.value).toFixed(1) + (i.dataset.k === 'h' ? ' m' : ' m/s'); });
      read.classList.toggle('is-ok', !!hit);
      read.innerHTML = (flat ? `t = √(2y/g) = <b>${f2(r.T, 's')}</b> · x = v<sub>0</sub>t = <b>${f1(r.range, 'm')}</b> · v = <b>${f1(r.land.speed, 'm/s')}</b>`
        : `t<sub>top</sub> = <b>${f2(r.tTop, 's')}</b> · T = <b>${f2(r.T, 's')}</b> · h<sub>max</sub> = <b>${f1(r.hMax, 'm')}</b> · R = <b>${f1(r.range, 'm')}</b>`) + (hit ? ' 🎯' : '');
    }
    function reset() { pl.stop(); dots.innerHTML = ''; tower.setAttribute('y', P(0, st.h)[1] + 7); tower.setAttribute('height', Math.max(0, st.h * S - 7)); frame(0); show(); }
    const dot = t => { const a = sim().at(t); ball(dots, P(a.x, a.y), COL.yel, 4.5); };
    let nextDot = 0; const pl = player(t => { while (nextDot <= t) { dot(nextDot); nextDot += .25; } frame(t); }, 1.3);
    ui.querySelector('[data-go]').onclick = () => {
      reset(); nextDot = 0; const r = sim();
      pl.play(r.T, () => {
        runs.push({ ...st, T: r.T, range: r.range }); show(true); taskList(box, tasks);
        const q = []; for (let i = 0; i <= 40; i++) { const a = r.at(r.T * i / 40); q.push(P(a.x, a.y).map(v => v.toFixed(1)).join(',')); }
        el('polyline', { points: q.join(' '), fill: 'none', stroke: COL.ink, 'stroke-width': 2.5 }, ghosts);
        while (ghosts.childNodes.length > 5) ghosts.firstChild.remove();
      });
    };
    ui.querySelector('[data-clear]').onclick = () => { ghosts.innerHTML = ''; reset(); };
    ui.querySelectorAll('input').forEach(i => i.addEventListener('input', () => { st[i.dataset.k] = +i.value; reset(); }));
    reset(); taskList(box, tasks);
  };

  // ============ one flight, frozen at any moment ============
  K.MOUNT.flight = function (n) {
    n.classList.add('mk-board');
    const st = { v0: +n.dataset.v0, angle: +(n.dataset.angle || 0), h: +(n.dataset.h || 0) }, every = +(n.dataset.every || .5), r = M.projectile(st);
    const kv = st.angle ? .26 : .36, padR = r.vx * kv + 2, S = Math.min(500 / (r.range + padR), 200 / (r.hMax * 1.05)), X0 = 44, base = r.hMax * S + 26 + (st.angle ? r.vy0 * kv * S * .3 : 0);
    const low = st.angle ? Math.max(24, r.vy0 * kv * S + 10) : Math.max(24, -r.land.vy * kv * S + 10), VW = X0 + (r.range + padR) * S + 10, VH = base + low;
    const P = (x, y) => [X0 + x * S, base - y * S];
    const svg = el('svg', { viewBox: `0 0 ${VW.toFixed(0)} ${VH.toFixed(0)}`, role: 'img', 'aria-label': 'Drag the time slider: the horizontal velocity stays the same, the vertical one changes' }, n);
    el('line', { x1: 0, y1: base + 1, x2: VW, y2: base + 1, stroke: COL.bank, 'stroke-width': 4 }, svg);
    if (st.h) el('rect', { x: X0 - 12, y: P(0, st.h)[1] + 6, width: 10, height: st.h * S - 6, fill: COL.org, opacity: .55 }, svg);
    for (let t = 0; t <= r.T + 1e-6; t += every) {                                  // equal time steps: the path + its two shadows
      const a = r.at(t); ball(svg, P(a.x, a.y), COL.yel, 4.5);
      ball(svg, [P(a.x, 0)[0], base + 1], COL.cur, 4); ball(svg, [X0 - 24, P(0, a.y)[1]], COL.sky, 4);
    }
    const g = el('g', {}, svg);
    const ui = h(`<div><div class="mk-sliders">${slider('t', 'الزمن t', 'time t', 0, r.T.toFixed(2), .02, st.angle ? r.tTop.toFixed(2) : (r.T / 2).toFixed(2))}</div><div class="mk-read" dir="ltr" aria-live="polite"></div></div>`);
    n.appendChild(ui); const inp = ui.querySelector('input'), read = ui.querySelector('.mk-read');
    function draw() {
      const t = Math.min(r.T, +inp.value), a = r.at(t), p = P(a.x, a.y), vx = p[0] + a.vx * kv * S, vy = p[1] - a.vy * kv * S; g.innerHTML = '';
      const zero = Math.abs(a.vy) < .15;
      if (!zero) { arrow(svg, g, p, [p[0], vy], COL.sky, 4); arrow(svg, g, p, [vx, vy], COL.yel, 4.5); label(g, p[0] - 15, (p[1] + vy) / 2, V('v', 'y'), COL.sky, 15); }
      arrow(svg, g, p, [vx, p[1]], COL.cur, 4); label(g, vx + 14, p[1], V('v', 'x'), COL.cur, 15);
      ball(g, p, '#FFFBF3', 8);
      inp.nextElementSibling.textContent = f2(t, 's');
      read.innerHTML = `v<sub>x</sub> = <b>${f1(a.vx, 'm/s')}</b> · v<sub>y</sub> = <b>${f1(zero ? 0 : (st.angle ? a.vy : -a.vy), 'm/s')}</b> · v = <b>${f1(a.speed, 'm/s')}</b>`;
    }
    inp.addEventListener('input', draw); draw();
  };

  // ============ fireworks ============
  K.MOUNT.fireworks = function (n) {
    n.classList.add('mk-board');
    const VW = 560, VH = 300, S = 2.6, O = [280, 100], v0 = 14, N = 20, TM = 3;
    const svg = el('svg', { viewBox: `0 0 ${VW} ${VH}`, role: 'img', 'aria-label': 'Firework shards: each follows a parabola, together they stay on a growing circle that falls' }, n);
    const paths = el('g', { opacity: .35 }, svg), g = el('g', {}, svg);
    const shards = Array.from({ length: N }, (_, i) => M.projectile({ v0, angle: i * 360 / N, h: 1000 }));   // far above the ground
    const P = a => [O[0] + a.x * S, O[1] - (a.y - 1000) * S];
    shards.forEach(r => { const q = []; for (let t = 0; t <= TM + .01; t += .1) q.push(P(r.at(t)).map(v => v.toFixed(1)).join(',')); el('polyline', { points: q.join(' '), fill: 'none', stroke: COL.ink, 'stroke-width': 1.5 }, paths); });
    const ui = h(`<div><div class="mk-sliders">${slider('t', 'الزمن t', 'time t', 0, TM, .05, 1.5)}</div></div>`);
    n.appendChild(ui); const inp = ui.querySelector('input');
    function draw() {
      const t = +inp.value, c = [O[0], O[1] + M.fallHeight(t) * S]; g.innerHTML = '';
      el('circle', { cx: c[0], cy: c[1], r: v0 * t * S, fill: 'none', stroke: COL.yel, 'stroke-width': 2, 'stroke-dasharray': '6 6' }, g);
      ball(g, c, COL.cur, 5); shards.forEach(r => ball(g, P(r.at(t)), COL.yel, 6)); inp.nextElementSibling.textContent = f2(t, 's');
    }
    inp.addEventListener('input', draw); draw();
  };
})();
