/* Comnt Mechanics Kit — turns declarative markup into live vector boards and labs (needs mech-engine.js).
 *
 *   <div data-mk="diagram" data-d="ex-boat"></div>     a vector diagram from window.MK.diagrams (ch1-data.js)
 *   <div data-mk="river"></div>                         River Crossing Lab (with tasks)
 *   <div data-mk="resolve"></div>                       drag a velocity and watch its two components
 *   <div data-mk="rain"></div>                          rain seen from a moving bus (relative velocity)
 *   <div class="cl-lab" data-fs>…</div>                 gets a full-screen button
 *   <ol class="cl-steps" data-reveal> <li data-hl="vb,vc">…   highlights parts of the step's diagram as each line appears
 *
 * Every number on screen comes from the engine. Everything mounts when its step is shown (comnt:step). */
(function () {
  'use strict';
  const M = window.ComntMech, MK = window.MK || (window.MK = { diagrams: {} });
  const NS = 'http://www.w3.org/2000/svg';
  const el = (tag, attrs, parent, text) => { const e = document.createElementNS(NS, tag); for (const k in attrs) if (attrs[k] != null) e.setAttribute(k, attrs[k]); if (text != null) e.textContent = text; if (parent) parent.appendChild(e); return e; };
  const h = html => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
  const COL = { sky: '#8FD3FF', yel: '#EFD349', cur: '#FF8A7A', mint: '#7FE0A8', org: '#FFA94D', ink: '#C9E6FF', navy: '#013869', dim: 'rgba(201,230,255,.22)', water: '#0B4F86', bank: '#2C9B5E' };
  const f1 = (v, u) => M.fmt(v, u, 1), f2 = (v, u) => M.fmt(v, u, 2);
  const exam = () => document.documentElement.dataset.exam === 'en' ? 'en' : 'ar';
  /** draw a task list: only when it changed, and with numbers put in reading order at once */
  const putTasks = (box, html) => { if (box._html === html) return; box._html = html; box.innerHTML = html; if (window.ComntBidi) window.ComntBidi.scan(box); };
  const tr = (ar, en) => `<bdi class="ex-ar" dir="rtl">${ar}</bdi><bdi class="ex-en" dir="ltr">${en}</bdi>`;

  // ============ mounting ============
  const MOUNT = { diagram: mountDiagram, river: mountRiver, resolve: mountResolve, rain: mountRain };
  function mountIn(root) {
    let added = 0;
    root.querySelectorAll('[data-mk]').forEach(n => { if (n._mk) return; const f = MOUNT[n.dataset.mk]; if (f) { n._mk = true; f(n); added++; } });
    root.querySelectorAll('.cl-lab[data-fs]').forEach(fsButton);
    if (added) requestAnimationFrame(() => requestAnimationFrame(() => dispatchEvent(new Event('resize'))));
  }
  document.addEventListener('comnt:step', e => { const s = e.detail && e.detail.step && document.getElementById(e.detail.step); if (s) requestAnimationFrame(() => mountIn(s)); });
  addEventListener('load', () => document.querySelectorAll('section[data-step]').forEach(s => { if (s.offsetParent) mountIn(s); }));

  // ============ arrows ============
  const markers = new WeakMap();
  function arrowHead(svg, color) {
    let m = markers.get(svg); if (!m) { m = {}; markers.set(svg, m); }
    if (m[color]) return m[color];
    let defs = svg.querySelector('defs') || el('defs', {}, svg);
    const id = 'mk' + Math.random().toString(36).slice(2, 8);
    const mk = el('marker', { id, viewBox: '0 0 10 10', refX: 8.5, refY: 5, markerWidth: 4.2, markerHeight: 4.2, orient: 'auto-start-reverse', markerUnits: 'strokeWidth' }, defs);
    el('path', { d: 'M0 0L10 5L0 10z', fill: color }, mk);
    return (m[color] = `url(#${id})`);
  }
  /** a vector drawn from p (screen) to q (screen) */
  function arrow(svg, g, p, q, color, w = 4, dash) {
    return el('line', { x1: p[0], y1: p[1], x2: q[0], y2: q[1], stroke: color, 'stroke-width': w, 'stroke-linecap': 'round', 'marker-end': arrowHead(svg, color), 'stroke-dasharray': dash || null }, g);
  }
  function label(g, x, y, txt, color, size = 15, anchor = 'middle') {
    if (txt[0] === '@' && window.ComntIcons) return ComntIcons.put(g, txt.slice(1), anchor === 'start' ? x + size * .8 : x, y, size * 1.6, color);   // '@plane' draws an icon
    const t = el('text', { x, y, fill: color, 'font-size': size, 'font-weight': 800, 'text-anchor': anchor, 'dominant-baseline': 'middle', 'paint-order': 'stroke', stroke: COL.navy, 'stroke-width': 5, 'stroke-linejoin': 'round' }, g);
    t.innerHTML = txt; return t;
  }

  // ============ vector diagram (examples, concepts) ============
  /* MK.diagrams[name] = { items: [
   *   { id, type:'vec', from:[x,y], v:[x,y], color:'yel', label:'v', at:0.5, side:1 },
   *   { id, type:'angle', at:[x,y], a1:0, a2:53, label:'θ', r:1 },
   *   { type:'right', at:[x,y], a:0 },                 right-angle mark, a = direction of the first leg
   *   { id, type:'text', at:[x,y], text:'…', color }
   *   { type:'line', from:[x,y], to:[x,y], dash:true }
   *   { id, type:'path', v0, angle, h, x0, every:0.5 }  a real trajectory from the engine, a dot every 0.5 s
   *   { id, type:'curve', fn, x0, x1, y0, y1 }          a graph y = fn(x)
   *   { id, type:'poly', pts, dash }                    a line through many points
   *   { id, type:'dim', from, to, label, off }          a dimension arrow · { type:'turn', at, r, dir:±1 } rotation · { type:'spring', from, to } · { type:'box', from, to, color } a tower/table ],
   *   pad: 1 (world units), aria: '…' } — world units, y up */
  function mountDiagram(n) {
    const def = MK.diagrams[n.dataset.d]; if (!def) { n.textContent = 'missing diagram ' + n.dataset.d; return; }
    n.classList.add('mk-board'); if (def.tall) n.classList.add('mk-tall');
    const svg = el('svg', { role: 'img', 'aria-label': def.aria || 'Vector diagram' }, n);
    const view = drawDiagram(svg, def);
    n._view = view;
    if (def.caption) n.appendChild(h(`<div class="mk-cap">${def.caption}</div>`));
  }
  function drawDiagram(svg, def) {
    const pts = [];
    def.items.forEach(it => {
      if (it.type === 'vec') { pts.push(it.from, [it.from[0] + it.v[0], it.from[1] + it.v[1]]); }
      else if (it.type === 'line' || it.type === 'dim' || it.type === 'box' || it.type === 'spring') pts.push(it.from, it.to);
      else if (it.type === 'curve') pts.push([it.x0, it.y0], [it.x1, it.y1]);
      else if (it.type === 'poly') pts.push(...it.pts);
      else if (it.type === 'path') { const r = M.projectile(it); pts.push([it.x0 || 0, it.h || 0], [(it.x0 || 0) + r.vx * r.tTop, r.hMax], [(it.x0 || 0) + r.range, 0]); }
      else if (it.type === 'circle') { const q = it.ry != null ? it.ry : it.r; pts.push([it.at[0] - it.r, it.at[1] - q], [it.at[0] + it.r, it.at[1] + q]); }
      else if (it.at) pts.push(it.at);
    });
    const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]), pad = def.pad != null ? def.pad : 1;
    const x0 = Math.min(...xs) - pad, x1 = Math.max(...xs) + pad, y0 = Math.min(...ys) - pad, y1 = Math.max(...ys) + pad;
    const S = def.px || Math.min(70, 560 / (x1 - x0), 380 / (y1 - y0));
    const W = (x1 - x0) * S, H = (y1 - y0) * S;
    svg.setAttribute('viewBox', `0 0 ${W.toFixed(0)} ${H.toFixed(0)}`);
    const P = p => [(p[0] - x0) * S, (y1 - p[1]) * S];
    const groups = {};
    def.items.forEach(it => {
      const g = el('g', { class: 'mk-item' }, svg); if (it.id) groups[it.id] = g;
      const c = COL[it.color] || it.color || COL.ink;
      if (it.type === 'vec') {
        const a = P(it.from), b = P([it.from[0] + it.v[0], it.from[1] + it.v[1]]);
        arrow(svg, g, a, b, c, it.w || 4.5, it.dash ? '8 7' : null);
        if (it.label) {
          const t = it.at != null ? it.at : 0.5, mx = a[0] + (b[0] - a[0]) * t, my = a[1] + (b[1] - a[1]) * t;
          const L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / L, ny = (b[0] - a[0]) / L, s = (it.side || 1) * (it.off || 20);
          label(g, mx + nx * s, my + ny * s, it.label, c, it.size || 15);
        }
      } else if (it.type === 'line') {
        const a = P(it.from), b = P(it.to);
        el('line', { x1: a[0], y1: a[1], x2: b[0], y2: b[1], stroke: c, 'stroke-width': it.w || 2, 'stroke-dasharray': it.dash ? '6 6' : null, opacity: it.dash ? .8 : 1 }, g);
      } else if (it.type === 'path') {                                                // a real trajectory; dots = equal time steps
        const r = M.projectile(it), N = 60, x0w = it.x0 || 0, q = [];
        for (let i = 0; i <= N; i++) { const a = r.at(r.T * i / N); q.push(P([x0w + a.x, a.y]).map(v => v.toFixed(1)).join(',')); }
        el('polyline', { points: q.join(' '), fill: 'none', stroke: c, 'stroke-width': it.w || 3, 'stroke-dasharray': it.dash === false ? null : '2 7', 'stroke-linecap': 'round' }, g);
        for (let t = 0; it.every && t <= r.T + 1e-6; t += it.every) { const a = r.at(t), k = P([x0w + a.x, a.y]); el('circle', { cx: k[0], cy: k[1], r: it.r || 5, fill: c }, g); }
      } else if (it.type === 'curve') {                                               // y = fn(x) from x0 to x1 (y0, y1 = its lowest and highest value)
        const q = []; for (let i = 0; i <= 120; i++) { const x = it.x0 + (it.x1 - it.x0) * i / 120; q.push(P([x, it.fn(x)]).map(v => v.toFixed(1)).join(',')); }
        el('polyline', { points: q.join(' '), fill: 'none', stroke: c, 'stroke-width': it.w || 3.5, 'stroke-linejoin': 'round' }, g);
      } else if (it.type === 'poly') {                                                // { pts, color, w, dash }: any line through points
        el('polyline', { points: it.pts.map(q => P(q).map(v => v.toFixed(1)).join(',')).join(' '), fill: 'none', stroke: c, 'stroke-width': it.w || 2.5, 'stroke-dasharray': it.dash ? '3 5' : null, 'stroke-linejoin': 'round', opacity: it.o || 1 }, g);
      } else if (it.type === 'dim') {                                                // a dimension: ↔ with its value
        const a = P(it.from), b = P(it.to), col = arrowHead(svg, c);
        el('line', { x1: a[0], y1: a[1], x2: b[0], y2: b[1], stroke: c, 'stroke-width': 2, 'marker-start': col, 'marker-end': col }, g);
        const v = Math.abs(a[0] - b[0]) < 1;
        label(g, (a[0] + b[0]) / 2 + (v ? (it.off || -10) : 0), (a[1] + b[1]) / 2 + (v ? 0 : (it.off || 16)), it.label, c, it.size || 15, v ? ((it.off || -10) < 0 ? 'end' : 'start') : 'middle');
      } else if (it.type === 'box') {
        const a = P(it.from), b = P(it.to);
        el('rect', { x: Math.min(a[0], b[0]), y: Math.min(a[1], b[1]), width: Math.abs(a[0] - b[0]), height: Math.abs(a[1] - b[1]), fill: c, opacity: it.o || .45, rx: 2 }, g);
      } else if (it.type === 'circle') {                                              // { at, r, ry?, dash, color, w, fill }
        const o = P(it.at); el('ellipse', { cx: o[0], cy: o[1], rx: it.r * S, ry: (it.ry != null ? it.ry : it.r) * S, fill: it.fill ? COL[it.fill] || it.fill : 'none', 'fill-opacity': .25, stroke: c, 'stroke-width': it.w || 2.5, 'stroke-dasharray': it.dash ? '6 6' : null }, g);
      } else if (it.type === 'turn') {                                                // a rotation arrow around a point: dir +1 = counter-clockwise
        const o = P(it.at), r = it.r * S, d = it.dir || 1, a1 = (it.a1 != null ? it.a1 : 90 - d * 60) * M.RAD, a2 = a1 + d * (it.sweep || 120) * M.RAD;
        el('path', { d: `M${o[0] + r * Math.cos(a1)} ${o[1] - r * Math.sin(a1)}A${r} ${r} 0 ${(it.sweep || 120) > 180 ? 1 : 0} ${d > 0 ? 0 : 1} ${o[0] + r * Math.cos(a2)} ${o[1] - r * Math.sin(a2)}`, fill: 'none', stroke: c, 'stroke-width': 3.5, 'marker-end': arrowHead(svg, c) }, g);
        if (it.label) { const am = (a1 + a2) / 2, lr = r + (it.lr || 16); label(g, o[0] + lr * Math.cos(am), o[1] - lr * Math.sin(am), it.label, c, it.size || 15); }
      } else if (it.type === 'spring') {                                              // a coil from → to
        const a = P(it.from), b = P(it.to), L = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / L, uy = (b[1] - a[1]) / L, q = [a];
        for (let i = 1; i < 16; i++) { const t = .12 + .76 * i / 16, k = (i % 2 ? 1 : -1) * 7; q.push([a[0] + ux * L * t - uy * k, a[1] + uy * L * t + ux * k]); } q.push(b);
        el('polyline', { points: q.map(v => v.map(x => x.toFixed(1)).join(',')).join(' '), fill: 'none', stroke: c, 'stroke-width': 2.5, 'stroke-linejoin': 'round' }, g);
      } else if (it.type === 'angle') {
        const o = P(it.at), r = (it.r || 0.9) * S, a1 = it.a1 * M.RAD, a2 = it.a2 * M.RAD;
        const p1 = [o[0] + r * Math.cos(a1), o[1] - r * Math.sin(a1)], p2 = [o[0] + r * Math.cos(a2), o[1] - r * Math.sin(a2)];
        const large = Math.abs(it.a2 - it.a1) > 180 ? 1 : 0, sweep = it.a2 > it.a1 ? 0 : 1;
        el('path', { d: `M${p1[0]} ${p1[1]}A${r} ${r} 0 ${large} ${sweep} ${p2[0]} ${p2[1]}`, fill: 'none', stroke: c, 'stroke-width': 2.5 }, g);
        const am = (it.a1 + it.a2) / 2 * M.RAD, lr = r + (it.lr || 16);
        if (it.label) label(g, o[0] + lr * Math.cos(am), o[1] - lr * Math.sin(am), it.label, c, it.size || 15);
      } else if (it.type === 'right') {
        const o = P(it.at), s = 12, a = (it.a || 0) * M.RAD, u = [Math.cos(a), -Math.sin(a)], v = [Math.cos(a + Math.PI / 2), -Math.sin(a + Math.PI / 2)];
        el('path', { d: `M${o[0] + u[0] * s} ${o[1] + u[1] * s}L${o[0] + u[0] * s + v[0] * s} ${o[1] + u[1] * s + v[1] * s}L${o[0] + v[0] * s} ${o[1] + v[1] * s}`, fill: 'none', stroke: COL.ink, 'stroke-width': 2 }, g);
      } else if (it.type === 'text') {
        const o = P(it.at); label(g, o[0], o[1], it.text, c, it.size || 14, it.anchor || 'middle');
      } else if (it.type === 'dot') {
        const o = P(it.at); el('circle', { cx: o[0], cy: o[1], r: it.r || 5, fill: c }, g);
      }
    });
    return {
      highlight(ids) {
        const on = ids.filter(Boolean);
        Object.entries(groups).forEach(([k, g]) => g.classList.toggle('is-dim', on.length > 0 && !on.includes(k)));
        Object.entries(groups).forEach(([k, g]) => g.classList.toggle('is-hl', on.includes(k)));
      }
    };
  }

  // ============ River Crossing Lab ============
  function mountRiver(n) {
    n.classList.add('mk-board', 'mk-lab');
    const W = 60, X0 = -70, X1 = 120, Y0 = -14, Y1 = W + 16, S = 4;              // world → px
    const VW = (X1 - X0) * S, VH = (Y1 - Y0) * S;
    const P = (x, y) => [(x - X0) * S, (Y1 - y) * S];
    const svg = el('svg', { viewBox: `0 0 ${VW} ${VH}`, role: 'img', 'aria-label': 'River crossing lab: a boat crosses a 60 m river' }, n);
    // banks + water
    el('rect', { x: 0, y: 0, width: VW, height: (Y1 - W) * S, fill: COL.bank, opacity: .55 }, svg);
    el('rect', { x: 0, y: P(0, W)[1], width: VW, height: W * S, fill: COL.water }, svg);
    el('rect', { x: 0, y: P(0, 0)[1], width: VW, height: -Y0 * S, fill: COL.bank, opacity: .55 }, svg);
    const flow = el('g', { opacity: .35 }, svg);
    for (let i = 0; i < 14; i++) { const y = 6 + (i % 5) * 11, x = X0 + i * 19; el('line', { x1: P(x, y)[0], y1: P(x, y)[1], x2: P(x + 8, y)[0], y2: P(x + 8, y)[1], stroke: COL.ink, 'stroke-width': 2, 'stroke-linecap': 'round', class: 'mk-ripple' }, flow); }
    // target straight across + the 60 m mark
    const tg = P(0, W); el('line', { x1: tg[0], y1: P(0, 0)[1], x2: tg[0], y2: tg[1], stroke: COL.ink, 'stroke-width': 1.5, 'stroke-dasharray': '5 6', opacity: .6 }, svg);
    el('circle', { cx: tg[0], cy: tg[1] - 7, r: 7, fill: COL.yel }, svg);
    label(svg, tg[0], tg[1] - 26, '@target', COL.yel, 16);
    const wl = P(X1 - 8, W / 2); label(svg, wl[0], wl[1], '60 m', COL.ink, 14, 'end');
    const trail = el('polyline', { points: '', fill: 'none', stroke: COL.yel, 'stroke-width': 3, 'stroke-dasharray': '2 7', 'stroke-linecap': 'round' }, svg);
    const land = el('g', { opacity: 0 }, svg);
    const vecs = el('g', {}, svg);
    const boat = el('g', {}, svg);
    el('path', { d: 'M0 -16 C7 -8 8 2 7 14 L-7 14 C-8 2 -7 -8 0 -16z', fill: '#FFFBF3', stroke: COL.navy, 'stroke-width': 2.5 }, boat);
    el('rect', { x: -3.5, y: 2, width: 7, height: 7, rx: 2, fill: COL.cur }, boat);

    const st = { boat: 4, current: 3, heading: 0, t: 0, run: false, runs: [] };
    const ui = h(`<div>
      <div class="mk-sliders">
        <label class="mk-slider"><span>${tr('سرعة القارب في الماء الساكن', 'boat speed in still water')}</span><input type="range" min="3" max="8" step="0.5" value="4" data-k="boat"><b></b></label>
        <label class="mk-slider"><span>${tr('سرعة تيار النهر', 'river current')}</span><input type="range" min="0" max="4" step="0.5" value="3" data-k="current"><b></b></label>
        <label class="mk-slider"><span>${tr('ميل المقدمة عن العمودي', 'bow tilt from straight across')}</span><input type="range" min="-60" max="20" step="5" value="0" data-k="heading"><b></b></label>
      </div>
      <div class="mk-bar"><button class="mk-pill mk-pill--y" type="button" data-go>▶ ${tr('عدّي النهر', 'Cross')}</button><button class="mk-pill" type="button" data-reset>↺ ${tr('من الأول', 'Reset')}</button></div>
      <div class="mk-read" aria-live="polite"></div>
      <div class="mk-tasks"></div>
    </div>`);
    n.appendChild(ui);
    const read = ui.querySelector('.mk-read'); read.dir = 'ltr';
    const TASKS = [
      { id: 'same', text: tr('شغّل مرتين بنفس القارب والمقدمة عمودي، وغيّر التيار بس: الزمن اتغير؟', 'Run twice, bow straight across, change only the current. Did the time change?'),
        done: () => { const r = st.runs.filter(x => x.heading === 0); return r.some(a => r.some(b => a.boat === b.boat && a.current !== b.current)); } },
      { id: 't10', text: tr('خلّي القارب يعدّي في 10 s بالظبط', 'Make the boat cross in exactly 10 s'), done: () => st.runs.some(x => Math.abs(x.t - 10) < 0.2) },
      { id: 'zero', text: tr('اوصل للهدف اللي قصادك (انحراف 0 m) والتيار مش صفر', 'Land on the target straight across (0 m drift) with the current on'), done: () => st.runs.some(x => x.current > 0 && Math.abs(x.drift) < 1.5) },
    ];
    const tasksEl = ui.querySelector('.mk-tasks');
    function drawTasks() {
      putTasks(tasksEl, `<b>${tr('مهمتك', 'Your tasks')}</b>` + TASKS.map(t => `<div class="mk-task${t.done() ? ' is-done' : ''}"><i>${t.done() ? '✓' : '○'}</i><span>${t.text}</span></div>`).join(''));
    }
    const out = () => M.river({ boat: st.boat, current: st.current, heading: st.heading, width: W });
    function drawVecs(pos, r) {
      vecs.innerHTML = '';
      const k = 7, o = P(pos[0], pos[1]);   // 1 m/s → 7 m on the map
      const tip = (v) => P(pos[0] + v.x * k, pos[1] + v.y * k);
      arrow(svg, vecs, o, tip(r.vb), COL.sky, 4);
      const bt = tip(r.vb); if (st.current > 0) arrow(svg, vecs, bt, tip(r.v), COL.cur, 4);
      arrow(svg, vecs, o, tip(r.v), COL.yel, 4.5);
    }
    function place(x, y, r) {
      const p = P(x, y), rot = Math.atan2(r.vb.x, r.vb.y) * M.DEG;
      boat.setAttribute('transform', `translate(${p[0]} ${p[1]}) rotate(${rot})`);
    }
    function reset() {
      st.run = false; st.t = 0; trail.setAttribute('points', ''); land.setAttribute('opacity', 0);
      const r = out(); place(0, 0, r); drawVecs([0, 0], r); show(r);
    }
    function show(r, landed) {
      ui.querySelectorAll('input').forEach(i => { const b = i.nextElementSibling, v = +i.value; b.textContent = i.dataset.k === 'heading' ? (v === 0 ? '0°' : `${Math.abs(v)}° ${v < 0 ? '↶' : '↷'}`) : v.toFixed(1) + ' m/s'; });
      const vy = r.vb.y;
      read.classList.toggle('is-ok', !!landed);
      read.innerHTML = `v = √(v<sub>x</sub>² + v<sub>y</sub>²) = <b>${f2(r.speed, 'm/s')}</b> · t = 60 / ${f2(vy)} = <b>${f1(r.t, 's')}</b> · x<sub>drift</sub> = <b>${f1(r.drift, 'm')}</b>`;
    }
    let raf = 0, last = 0;
    function step(ts) {
      if (!st.run) return;
      const dt = Math.min(0.05, (ts - (last || ts)) / 1000) * 4; last = ts;        // 4× real time
      const r = out(); st.t = Math.min(r.t, st.t + dt);
      const x = r.v.x * st.t, y = r.v.y * st.t;
      const pts = trail.getAttribute('points') + ' ' + P(Math.max(X0, Math.min(X1, x)), y).map(v => v.toFixed(1)).join(',');
      trail.setAttribute('points', pts.trim()); place(Math.max(X0 + 2, Math.min(X1 - 2, x)), y, r); drawVecs([Math.max(X0 + 2, Math.min(X1 - 2, x)), y], r);
      if (st.t >= r.t) {
        st.run = false; st.runs.push({ boat: st.boat, current: st.current, heading: st.heading, t: r.t, drift: r.drift });
        show(r, Math.abs(r.drift) < 1.5); drawTasks();
        if (Math.abs(r.drift) >= 1.5) {
          land.innerHTML = ''; const lp = P(Math.max(X0 + 6, Math.min(X1 - 6, r.drift)), W);
          label(land, lp[0], lp[1] - 18, `${r.drift > 0 ? '→' : '←'} ${f1(Math.abs(r.drift), 'm')}`, COL.cur, 15); land.setAttribute('opacity', 1);
        }
        return;
      }
      raf = requestAnimationFrame(step);
    }
    ui.querySelector('[data-go]').onclick = () => { reset(); st.run = true; last = 0; cancelAnimationFrame(raf); raf = requestAnimationFrame(step); };
    ui.querySelector('[data-reset]').onclick = reset;
    ui.querySelectorAll('input').forEach(i => i.addEventListener('input', () => { st[i.dataset.k] = +i.value; reset(); }));
    reset(); drawTasks();
  }

  // ============ Resolve a velocity ============
  function mountResolve(n) {
    n.classList.add('mk-board');
    const S = 26, W = 12, H = 8, VW = (W + 1.5) * S, VH = (H + 1.5) * S;
    const P = (x, y) => [(x + 0.8) * S, VH - (y + 0.8) * S];
    const svg = el('svg', { viewBox: `0 0 ${VW} ${VH}`, role: 'img', 'aria-label': 'Drag the tip of the velocity to see its components' }, n);
    for (let i = 0; i <= W; i++) el('line', { x1: P(i, 0)[0], y1: P(i, 0)[1], x2: P(i, H)[0], y2: P(i, H)[1], stroke: COL.dim, 'stroke-width': 1 }, svg);
    for (let j = 0; j <= H; j++) el('line', { x1: P(0, j)[0], y1: P(0, j)[1], x2: P(W, j)[0], y2: P(W, j)[1], stroke: COL.dim, 'stroke-width': 1 }, svg);
    arrow(svg, svg, P(0, 0), P(W + .4, 0), COL.ink, 2); arrow(svg, svg, P(0, 0), P(0, H + .4), COL.ink, 2);
    label(svg, P(W + .3, 0)[0], P(W, 0)[1] + 14, 'x', COL.ink, 14); label(svg, P(0, H)[0] + 14, P(0, H + .3)[1], 'y', COL.ink, 14);
    const g = el('g', {}, svg), hit = el('circle', { r: 16, fill: COL.yel, 'fill-opacity': .25, stroke: COL.yel, 'stroke-width': 2, style: 'cursor:grab;touch-action:none' }, svg);
    const read = h('<div class="mk-read" aria-live="polite"></div>'); n.appendChild(read);
    let tipW = [8, 6];
    function draw() {
      g.innerHTML = '';
      const [x, y] = tipW, v = Math.hypot(x, y), th = Math.atan2(y, x) * M.DEG;
      arrow(svg, g, P(0, 0), P(x, 0), COL.cur, 4); arrow(svg, g, P(x, 0), P(x, y), COL.sky, 4);
      el('line', { x1: P(0, y)[0], y1: P(0, y)[1], x2: P(x, y)[0], y2: P(x, y)[1], stroke: COL.ink, 'stroke-dasharray': '5 6', opacity: .6 }, g);
      arrow(svg, g, P(0, 0), P(x, y), COL.yel, 5);
      const r = 1.6 * S, a = th * M.RAD; el('path', { d: `M${P(0, 0)[0] + r} ${P(0, 0)[1]}A${r} ${r} 0 0 0 ${P(0, 0)[0] + r * Math.cos(a)} ${P(0, 0)[1] - r * Math.sin(a)}`, fill: 'none', stroke: COL.yel, 'stroke-width': 2.5 }, g);
      label(g, P(0, 0)[0] + r + 14, P(0, 0)[1] - 14, 'θ', COL.yel, 15);
      label(g, P(x / 2, 0)[0], P(0, 0)[1] + 16, 'v<tspan font-size="11" dy="4">x</tspan>', COL.cur, 15);
      label(g, P(x, y / 2)[0] + 22, P(x, y / 2)[1], 'v<tspan font-size="11" dy="4">y</tspan>', COL.sky, 15);
      const t = P(x, y); hit.setAttribute('cx', t[0]); hit.setAttribute('cy', t[1]);
      read.innerHTML = `v = <b>${f1(v, 'm/s')}</b> · θ = <b>${th.toFixed(0)}°</b><br>v<sub>x</sub> = v cos θ = <b>${f1(v * Math.cos(th * M.RAD), 'm/s')}</b> · v<sub>y</sub> = v sin θ = <b>${f1(v * Math.sin(th * M.RAD), 'm/s')}</b>`;
    }
    let drag = false;
    const toW = e => { const pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY; const q = pt.matrixTransform(svg.getScreenCTM().inverse()); return [Math.round(Math.max(1, Math.min(W, q.x / S - .8))), Math.round(Math.max(0, Math.min(H, (VH - q.y) / S - .8)))]; };
    hit.addEventListener('pointerdown', e => { drag = true; hit.setPointerCapture(e.pointerId); });
    hit.addEventListener('pointermove', e => { if (!drag) return; tipW = toW(e); draw(); });
    hit.addEventListener('pointerup', () => { drag = false; });
    svg.addEventListener('click', e => { if (e.target !== hit) { tipW = toW(e); draw(); } });
    draw();
  }

  // ============ Rain seen from a moving bus ============
  function mountRain(n) {
    n.classList.add('mk-board', 'mk-lab');
    const VW = 560, VH = 250;
    const svg = el('svg', { viewBox: `0 0 ${VW} ${VH}`, role: 'img', 'aria-label': 'Rain outside and rain seen through a moving bus window' }, n);
    // left: ground frame · right: bus window
    el('rect', { x: 10, y: 34, width: 250, height: 196, rx: 14, fill: 'none', stroke: COL.dim, 'stroke-width': 2 }, svg);
    el('rect', { x: 300, y: 34, width: 250, height: 196, rx: 14, fill: '#0B4F86', stroke: COL.ink, 'stroke-width': 4 }, svg);
    const t1 = el('text', { x: 135, y: 20, fill: COL.ink, 'font-size': 14, 'font-weight': 700, 'text-anchor': 'middle' }, svg);
    const t2 = el('text', { x: 425, y: 20, fill: COL.yel, 'font-size': 14, 'font-weight': 700, 'text-anchor': 'middle' }, svg);
    const drops1 = el('g', {}, svg), drops2 = el('g', {}, svg), vg = el('g', {}, svg);
    const ui = h(`<div>
      <div class="mk-sliders">
        <label class="mk-slider"><span>${tr('سرعة الأتوبيس', 'bus speed')}</span><input type="range" min="0" max="20" step="1" value="6" data-k="bus"><b></b></label>
        <label class="mk-slider"><span>${tr('سرعة المطر (رأسي)', 'rain speed (vertical)')}</span><input type="range" min="4" max="15" step="1" value="8" data-k="rain"><b></b></label>
      </div>
      <div class="mk-read" aria-live="polite"></div>
      <div class="mk-tasks"></div></div>`);
    n.appendChild(ui);
    const st = { bus: 6, rain: 8, hit45: false, hit0: false };
    const read = ui.querySelector('.mk-read'); read.dir = 'ltr'; const tasks = ui.querySelector('.mk-tasks');
    function labels() {
      const ar = exam() === 'ar';
      t1.textContent = ar ? 'برّه (بالنسبة للأرض)' : 'Outside (ground frame)'; t1.setAttribute('direction', ar ? 'rtl' : 'ltr');
      t2.textContent = ar ? 'من شباك الأتوبيس' : 'Through the bus window'; t2.setAttribute('direction', ar ? 'rtl' : 'ltr');
    }
    function draw() {
      const r = M.rain({ rain: st.rain, vehicle: st.bus }), th = r.angleFromVertical;
      drops1.innerHTML = ''; drops2.innerHTML = '';
      const L = 22;
      for (let i = 0; i < 7; i++) for (let j = 0; j < 4; j++) {
        const x = 30 + i * 33 + (j % 2) * 14, y = 52 + j * 46;
        el('line', { x1: x, y1: y, x2: x, y2: y + L, stroke: COL.sky, 'stroke-width': 2.5, 'stroke-linecap': 'round', class: 'mk-drop' }, drops1);
        const xx = 318 + i * 33 + (j % 2) * 14, dx = -L * Math.sin(th * M.RAD), dy = L * Math.cos(th * M.RAD);
        el('line', { x1: xx, y1: y, x2: xx + dx, y2: y + dy, stroke: COL.sky, 'stroke-width': 2.5, 'stroke-linecap': 'round' }, drops2);
      }
      vg.innerHTML = '';
      // velocity triangle in the window: rain down (sky), − bus (coral, backwards), seen (yellow)
      const o = [470, 70], k = 6;
      arrow(svg, vg, o, [o[0], o[1] + st.rain * k], COL.sky, 3.5);
      if (st.bus) arrow(svg, vg, [o[0], o[1] + st.rain * k], [o[0] - st.bus * k, o[1] + st.rain * k], COL.cur, 3.5);
      arrow(svg, vg, o, [o[0] - st.bus * k, o[1] + st.rain * k], COL.yel, 4);
      arrow(svg, vg, [330, 216], [330 + Math.max(st.bus, .1) * 5, 216], COL.cur, 3);
      label(vg, 336 + st.bus * 5 + 8, 216, '@bus', COL.cur, 14, 'start');
      ui.querySelectorAll('input').forEach(i => { i.nextElementSibling.textContent = i.value + ' m/s'; });
      if (Math.abs(th - 45) < 0.5) st.hit45 = true;
      if (st.bus === 0) st.hit0 = true;
      read.innerHTML = `tan θ = v<sub>bus</sub> / v<sub>rain</sub> = ${st.bus} / ${st.rain} → θ = <b>${th.toFixed(1)}°</b> · v<sub>seen</sub> = <b>${f1(r.speedSeen, 'm/s')}</b>`;
      tasks.innerHTML = `<b>${tr('مهمتك', 'Your tasks')}</b>` +
        `<div class="mk-task${st.hit45 ? ' is-done' : ''}"><i>${st.hit45 ? '✓' : '○'}</i><span>${tr('خلّي الخطوط تميل 45° بالظبط', 'Make the streaks slant at exactly 45°')}</span></div>` +
        `<div class="mk-task${st.hit0 ? ' is-done' : ''}"><i>${st.hit0 ? '✓' : '○'}</i><span>${tr('وقّف الأتوبيس: الخطوط بقت شكلها إيه؟', 'Stop the bus: what do the streaks look like now?')}</span></div>`;
    }
    ui.querySelectorAll('input').forEach(i => i.addEventListener('input', () => { st[i.dataset.k] = +i.value; draw(); }));
    document.addEventListener('comnt:lang', () => { labels(); draw(); });
    labels(); draw();
  }

  // ============ full-screen labs ============
  function fsButton(lab) {
    if (lab._fs) return; lab._fs = true;
    const b = h(`<button class="mk-pill mk-pill--y mk-fsbtn" type="button">⤢ ملء الشاشة</button>`);
    // full screen: move the lab to <body> (a zoomed/animated step would trap position:fixed), then put it back
    const spot = document.createComment('lab');
    b.onclick = () => {
      const on = !lab.classList.contains('mk-fs');
      if (on) { lab.before(spot); document.body.appendChild(lab); } else spot.replaceWith(lab);
      lab.classList.toggle('mk-fs', on); document.body.classList.toggle('mk-noscroll', on);
      requestAnimationFrame(() => dispatchEvent(new Event('resize')));
      b.textContent = on ? '✕ رجوع للدرس' : '⤢ ملء الشاشة'; b.classList.toggle('is-on', on);
    };
    lab.prepend(b);
    document.addEventListener('comnt:step', () => { if (lab.classList.contains('mk-fs')) b.onclick(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && lab.classList.contains('mk-fs')) b.onclick(); });
  }

  // ============ worked examples: highlight parts as each line is revealed ============
  function hlFor(li) {
    const sec = li.closest('section'); const board = sec && sec.querySelector('[data-mk="diagram"]');
    if (board && board._view && li.dataset.hl != null) board._view.highlight(li.dataset.hl.split(','));
  }
  new MutationObserver(ms => ms.forEach(m => {
    const li = m.target; if (!li.matches || !li.matches('.cl-steps > li') || li.classList.contains('is-hidden')) return; hlFor(li);
  })).observe(document.documentElement, { subtree: true, attributes: true, attributeFilter: ['class'] });
  // the first line is visible from the start
  document.addEventListener('comnt:step', e => { const s = e.detail && e.detail.step && document.getElementById(e.detail.step); if (!s) return;
    requestAnimationFrame(() => requestAnimationFrame(() => { const li = [...s.querySelectorAll('.cl-steps > li:not(.is-hidden)')].pop(); if (li) hlFor(li); })); });

  window.MechKit = { mountIn, drawDiagram, MOUNT, el, h, arrow, label, tr, putTasks, exam, COL };   // other kit files add their labs to MOUNT
})();
