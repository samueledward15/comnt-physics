/* Chapter 1 drawings: every vector diagram the lessons use (world units, y up). Numbers come from mech-engine.js.
 * Ids (vb, vc, v, …) are what <li data-hl="…"> lights up in the worked examples. */
(function () {
  'use strict';
  const M = window.ComntMech, MK = window.MK || (window.MK = { diagrams: {} });
  const s = (b, x) => `${b}<tspan dy="5" font-size="11">${x}</tspan><tspan dy="-5"> </tspan>`;   // v_x in SVG text
  const D = MK.diagrams;

  // ---------- 1-1 ----------
  // p.5: boat 4.0 m/s straight across, river 3.0 m/s → v = 5.0 m/s
  D['l11-boat'] = { aria: 'Boat velocity 4.0 m/s across plus river 3.0 m/s gives the resultant', items: [
    { id: 'vb', type: 'vec', from: [0, 0], v: [0, 4], color: 'sky', label: s('v', 'b') + '= 4.0', side: 1, off: 40 },
    { id: 'vc', type: 'vec', from: [0, 4], v: [3, 0], color: 'cur', label: s('v', 'c') + '= 3.0', side: 1, off: 18 },
    { type: 'right', at: [0, 4], a: -90 },
    { id: 'v', type: 'vec', from: [0, 0], v: [3, 4], color: 'yel', label: 'v = ?', side: -1, off: 28 },
    { id: 'th', type: 'angle', at: [0, 0], a1: M.angle(M.vec(3, 4)), a2: 90, label: 'θ', r: 1.1 },
  ] };
  // vector addition vs adding numbers (trap)
  D['l11-sum'] = { aria: 'Same two velocities: in a line they add to 7, at right angles to 5', pad: 0.8, items: [
    { type: 'vec', from: [0, 5.6], v: [4, 0], color: 'sky', label: '4', off: 16 },
    { type: 'vec', from: [4, 5.6], v: [3, 0], color: 'cur', label: '3', off: 16 },
    { type: 'text', at: [3.5, 4.6], text: '4 + 3 = 7', color: 'ink' },
    { type: 'vec', from: [1.2, 0], v: [0, 4], color: 'sky', label: '4', side: 1, off: 16 },
    { type: 'vec', from: [1.2, 4], v: [3, 0], color: 'cur', label: '3', off: 16 },
    { type: 'vec', from: [1.2, 0], v: [3, 4], color: 'yel', label: '5', side: -1, off: 18 },
    { type: 'right', at: [1.2, 4], a: -90 },
  ] };
  // p.6 try yourself: rain 30° from the vertical seen from a metro at 5.0 m/s
  const vr = 5 / Math.tan(30 * M.RAD);
  D['l11-rain'] = { aria: 'Rain falls straight down; minus the train velocity gives the slanted rain the rider sees', px: 34, items: [
    { id: 'vr', type: 'vec', from: [0, 0], v: [0, -vr], color: 'sky', label: s('v', 'rain') + '= ?', side: -1, off: 46 },
    { id: 'vt', type: 'vec', from: [0, -vr], v: [-5, 0], color: 'cur', label: '−' + s('v', 'train') + '= 5.0', side: -1, off: 18 },
    { type: 'right', at: [0, -vr], a: 90 },
    { id: 'vs', type: 'vec', from: [0, 0], v: [-5, -vr], color: 'yel', label: s('v', 'seen'), side: 1, off: 30 },
    { id: 'th', type: 'angle', at: [0, 0], a1: -120, a2: -90, label: '30°', r: 2.2, lr: 20 },
  ] };
  // p.5 quick application: 60 m/s at 30° (scaled ÷10)
  const p = M.resolve(6, 30);
  D['l11-plane'] = { aria: 'Velocity 60 m/s at 30 degrees and its two components', items: [
    { id: 'vx', type: 'vec', from: [0, 0], v: [p.vx, 0], color: 'cur', label: s('v', 'x'), side: -1, off: 18 },
    { id: 'vy', type: 'vec', from: [p.vx, 0], v: [0, p.vy], color: 'sky', label: s('v', 'y') + '= ?', side: -1, off: 40 },
    { type: 'right', at: [p.vx, 0], a: 90 },
    { id: 'v', type: 'vec', from: [0, 0], v: [p.vx, p.vy], color: 'yel', label: 'v = 60 m/s', side: 1, off: 22 },
    { id: 'th', type: 'angle', at: [0, 0], a1: 0, a2: 30, label: '30°', r: 1.4, lr: 20 },
  ] };
  // p.7 (d): car A 20 m/s east, car B 20 m/s north → v_BA (scaled ÷5)
  D['l11-cars'] = { aria: 'Velocity of B relative to A: v_B minus v_A', items: [
    { id: 'vB', type: 'vec', from: [0, 0], v: [0, 4], color: 'sky', label: s('v', 'B') + '= 20', side: -1, off: 36 },
    { id: 'vA', type: 'vec', from: [0, 4], v: [-4, 0], color: 'cur', label: '−' + s('v', 'A') + '= 20', side: -1, off: 18 },
    { type: 'right', at: [0, 4], a: 180 },
    { id: 'v', type: 'vec', from: [0, 0], v: [-4, 4], color: 'yel', label: s('v', 'BA') + '= ?', side: 1, off: 26 },
    { id: 'th', type: 'angle', at: [0, 0], a1: 90, a2: 135, label: '45°', r: 1.2, lr: 18 },
    { type: 'text', at: [0.55, 4.55], text: 'N ↑', color: 'ink', size: 13 },
  ] };
  // p.6 (a) + fig 9.1.1: bow tilted upstream so the boat goes straight across
  const up = M.river({ boat: 6, current: 3, heading: -30 });
  D['l11-across'] = { aria: 'Bow tilted 60 degrees to the bank so the boat moves straight across', px: 34, items: [
    { id: 'vb', type: 'vec', from: [0, 0], v: [up.vb.x, up.vb.y], color: 'sky', label: s('v', 'b') + '= 6.0', side: 1, off: 26 },
    { id: 'vc', type: 'vec', from: [up.vb.x, up.vb.y], v: [3, 0], color: 'cur', label: '3.0', off: 16 },
    { id: 'v', type: 'vec', from: [0, 0], v: [up.v.x, up.v.y], color: 'yel', label: '', },
    { type: 'line', from: [-4, 0], to: [2, 0], dash: true },
    { id: 'th', type: 'angle', at: [0, 0], a1: 120, a2: 180, label: 'θ', r: 1.3, lr: 16 },
  ] };
  // p.6 landing in a crosswind (km/h, scaled ÷20)
  D['l11-landing'] = { aria: 'Plane heading into the crosswind so its path lies along the runway', px: 46, pad: 0.7, items: [
    { type: 'line', from: [-0.5, 0], to: [11.6, 0], color: 'ink', dash: true },
    { id: 'va', type: 'vec', from: [0, 0], v: [10.82, 2], color: 'sky', label: '220 km/h', side: 1, off: 16 },
    { id: 'vw', type: 'vec', from: [10.82, 2], v: [0, -2], color: 'cur', label: '40', side: -1, off: 18 },
    { id: 'v', type: 'vec', from: [0, 0], v: [10.82, 0], color: 'yel', label: '≈ 216 km/h', side: -1, off: 16 },
    { type: 'angle', at: [0, 0], a1: 0, a2: 10.5, label: '10°', r: 3.2, lr: 14, size: 13 },
  ] };
})();

/* ---------- projectiles: 1-2 and 1-3 (world units = metres) ---------- */
(function () {
  'use strict';
  const M = window.ComntMech, D = window.MK.diagrams;
  const s = (b, x) => `${b}<tspan dy="5" font-size="11">${x}</tspan><tspan dy="-5"> </tspan>`;
  const vec = (id, from, v, k, color, label, o) => Object.assign({ id, type: 'vec', from, v: [v[0] * k, v[1] * k], color, label, w: 4 }, o);
  const ground = (a, b) => ({ type: 'line', from: [a, 0], to: [b, 0], color: 'bank', w: 4 });

  // p.11 example: 14.7 m/s from 19.6 m
  const e = M.projectile({ v0: 14.7, h: 19.6 });
  D['l12-ex'] = { aria: 'Ball launched horizontally at 14.7 m/s from 19.6 m', pad: 1.5, items: [
    ground(-9.5, 31), { type: 'box', from: [-2, 0], to: [0, 19.6], color: 'org' },
    { id: 'path', type: 'path', v0: 14.7, h: 19.6, every: 0.5, color: 'yel' },
    vec('v0', [0, 19.6], [14.7, 0], .5, 'cur', s('v', '0') + '= 14.7', { side: -1, off: 14 }),
    { id: 'y', type: 'dim', from: [-3.4, 0], to: [-3.4, 19.6], label: '19.6 m', color: 'sky', off: -8, size: 14 },
    { id: 'x', type: 'dim', from: [0, -2.4], to: [e.range, -2.4], label: 'x = ?', color: 'cur', off: 14 },
  ] };
  D['l12-land'] = { aria: 'Landing velocity: 14.7 m/s across and 19.6 m/s down', pad: 3, items: [
    vec('vx', [0, 0], [14.7, 0], 1, 'cur', s('v', 'x') + '= 14.7', { side: -1, off: 16 }),
    vec('vy', [14.7, 0], [0, -19.6], 1, 'sky', s('v', 'y') + '= gt', { side: -1, off: 44 }),
    { type: 'right', at: [14.7, 0], a: 180 },
    vec('v', [0, 0], [14.7, -19.6], 1, 'yel', 'v = ?', { side: 1, off: 30 }),
  ] };
  // p.12 (b): 3.0 m/s, lands after 3.0 s
  D['l12-rev'] = { aria: 'Launched at 3.0 m/s, lands after 3.0 s', pad: 3, items: [
    ground(-8, 26), { type: 'box', from: [-3, 0], to: [0, 44.1], color: 'org' },
    { id: 'path', type: 'path', v0: 3, h: 44.1, every: 0.5, color: 'yel' },
    vec('v0', [0, 44.1], [3, 0], 2.4, 'cur', s('v', '0') + '= 3.0', { side: -1, off: 14 }),
    { id: 'y', type: 'dim', from: [-6, 0], to: [-6, 44.1], label: 'h = ?', color: 'sky', off: -8 },
    { id: 'x', type: 'dim', from: [0, -4], to: [9, -4], label: 'x = ?', color: 'cur', off: 14 },
    { id: 't', type: 'text', at: [16, 24], text: 't = 3.0 s', color: 'yel', size: 16 },
  ] };
  // p.13 (c): h = 0.40 m lands at A 0.40 m; same speed, B at 0.80 m
  const vC = 0.40 / M.fallTime(0.40), hB = M.fallHeight(0.80 / vC);
  D['l12-ab'] = { aria: 'Same speed from two heights: A at 0.40 m, B at 0.80 m', pad: 0.12, px: 170, items: [
    ground(-0.35, 1.1), { type: 'box', from: [-0.1, 0], to: [0, hB], color: 'org' },
    { id: 'A', type: 'path', v0: vC, h: 0.40, color: 'cur' }, { id: 'B', type: 'path', v0: vC, h: hB, color: 'yel' },
    { id: 'hA', type: 'dim', from: [-0.16, 0], to: [-0.16, 0.40], label: '0.40', color: 'cur', off: -6, size: 13 },
    { id: 'hB', type: 'dim', from: [-0.24, 0], to: [-0.24, hB], label: 'h = ?', color: 'yel', off: -6, size: 14 },
    { id: 'A', type: 'text', at: [0.40, -0.09], text: 'A 0.40', color: 'cur' }, { id: 'B', type: 'text', at: [0.80, -0.09], text: 'B 0.80', color: 'yel' },
  ] };
  // p.12 aid plane: 60 m/s at 80 m
  const pl = M.projectile({ v0: 60, h: 80 });
  D['l12-plane'] = { aria: 'A plane at 80 m and 60 m/s drops a bag about 240 m before the target; the bag stays below the plane', pad: 10, items: [
    ground(-14, 262), { id: 'path', type: 'path', v0: 60, h: 80, every: pl.T / 4, color: 'yel' },
    ...[0, 1, 2, 3, 4].map(i => { const a = pl.at(pl.T * i / 4); return { type: 'line', from: [a.x, 80], to: [a.x, a.y], dash: true }; }),
    ...[0, 1, 2, 3, 4].map(i => ({ type: 'text', at: [pl.at(pl.T * i / 4).x, 88], text: '@plane', size: 22 })),
    { type: 'dim', from: [-10, 0], to: [-10, 80], label: '80 m', color: 'sky', off: 8, size: 14 },
    { type: 'dim', from: [0, -9], to: [pl.range, -9], label: '≈ 240 m', color: 'cur', off: 14 },
    { type: 'text', at: [pl.range, 6], text: '@target', size: 18 },
  ] };

  // 1-3 · p.17 example (19.6 m/s, 30°) and p.18 (60°)
  function shot(v0, angle, o = {}) {
    const r = M.projectile({ v0, angle, h: o.h || 0 }), k = o.k || .35, c = M.resolve(v0, angle), H = o.h || 0;
    return [ground(-3 - (o.left || 0), r.range + 3),
      { id: 'path', type: 'path', v0, angle, h: H, every: o.every, color: 'yel' },
      vec('vx', [0, H], [c.vx, 0], k, 'cur', '', {}), vec('vy', [0, H], [0, c.vy], k, 'sky', '', {}),
      vec('v0', [0, H], [c.vx, c.vy], k, 'yel', o.vl || `${v0}`, { at: 1.05, side: o.side || 1, off: 16 }),
      { id: 'top', type: 'dot', at: [r.vx * r.tTop, r.hMax], color: 'mint', r: 7 },
      { id: 'top', type: 'line', from: [r.vx * r.tTop, 0], to: [r.vx * r.tTop, r.hMax], dash: true, color: 'mint' },
      { id: 'top', type: 'text', at: [r.vx * r.tTop, r.hMax + (o.up || 1.2)], text: s('v', 'y') + '= 0', color: 'mint' },
      { id: 'R', type: 'dim', from: [0, -(o.dn || 1.6)], to: [r.range, -(o.dn || 1.6)], label: 'R = ?', color: 'cur', off: 14 }];
  }
  D['l13-ex'] = { aria: '19.6 m/s at 30 degrees: 1 s up, 1 s down', pad: 2, items: [...shot(19.6, 30, { every: .25 }), { id: 'th', type: 'angle', at: [0, 0], a1: 0, a2: 30, label: '30°', r: 3.2, lr: 18, size: 13 }] };
  D['l13-sixty'] = { aria: '19.6 m/s at 60 degrees', pad: 1.4, items: [...shot(19.6, 60, { every: .25, up: 1.6, dn: 1.8 }), { id: 'th', type: 'angle', at: [0, 0], a1: 0, a2: 60, label: '60°', r: 2, lr: 18, size: 13 },
    { id: 'h', type: 'dim', from: [M.projectile({ v0: 19.6, angle: 60 }).range / 2 + 1.6, 0], to: [M.projectile({ v0: 19.6, angle: 60 }).range / 2 + 1.6, 14.7], label: 'h = ?', color: 'sky', off: 8 }] };
  // p.20 (c): from a 39.2 m building
  const b = M.projectile({ v0: 19.6, angle: 30, h: 39.2 }), bx = b.vx * b.tTop;
  D['l13-roof'] = { aria: '19.6 m/s at 30 degrees from a 39.2 m building', pad: 2.5, items: [...shot(19.6, 30, { h: 39.2, every: .5, left: 8, k: .55, up: 3, dn: 3 }), { type: 'box', from: [-6, 0], to: [0, 39.2], color: 'org' },
    { id: 'y', type: 'dim', from: [-8.4, 0], to: [-8.4, 39.2], label: '39.2', color: 'sky', off: -6, size: 14 },
    { id: 'h', type: 'dim', from: [bx + 3, 0], to: [bx + 3, b.hMax], label: 'h = ?', color: 'mint', off: 8 }] };
  // same range at 30° and 60°
  D['l13-pair'] = { aria: '30 and 60 degrees at the same speed land at the same point; 45 degrees goes farthest', pad: 1.2, items: [ground(-2, 42),
    { id: 'a', type: 'path', v0: 19.6, angle: 30, color: 'cur' }, { id: 'b', type: 'path', v0: 19.6, angle: 60, color: 'sky' }, { id: 'c', type: 'path', v0: 19.6, angle: 45, color: 'yel' },
    { type: 'text', at: [17, 3.6], text: '30°', color: 'cur' }, { type: 'text', at: [17, 13.2], text: '60°', color: 'sky' }, { type: 'text', at: [25, 10.6], text: '45°', color: 'yel' }] };
})();

/* ---------- moments (1-4) and equilibrium (1-5) ---------- */
(function () {
  'use strict';
  const M = window.ComntMech, D = window.MK.diagrams, pol = (r, a) => { const v = M.polar(r, a); return [v.x, v.y]; };
  const s = (b, x) => `${b}<tspan dy="5" font-size="11">${x}</tspan><tspan dy="-5"> </tspan>`;
  const rod = (a, b, o) => Object.assign({ type: 'line', from: a, to: b, color: '#FFFBF3', w: 11 }, o);
  const O = (p, t = 'O', dx = 0, dy = -.45) => [{ id: 'O' + t, type: 'dot', at: p, color: 'org', r: 8 }, { id: 'O' + t, type: 'text', at: [p[0] + dx, p[1] + dy], text: t, color: 'org', size: 16 }];
  /** the line of action through P along `deg`, the arm from C, and the right-angle mark */
  function arm(id, C, P, deg, col, lbl, side = 1) {
    const u = pol(1, deg), t = (C[0] - P[0]) * u[0] + (C[1] - P[1]) * u[1], F = [P[0] + u[0] * t, P[1] + u[1] * t], L = Math.hypot(F[0] - C[0], F[1] - C[1]) || 1, n = [-(F[1] - C[1]) / L, (F[0] - C[0]) / L];
    return [{ id, type: 'line', from: C, to: F, color: col, w: 4 }, { id, type: 'text', at: [(C[0] + F[0]) / 2 + n[0] * .45 * side, (C[1] + F[1]) / 2 + n[1] * .45 * side], text: lbl, color: col, size: 15 }];
  }

  // door from above: same force, two places
  D['l14-door'] = { aria: 'Same force far from the hinge and near it: the far one has the larger moment', pad: .45, items: [
    rod([0, 2.4], [5, 2.4]), { type: 'dot', at: [0, 2.4], color: 'org', r: 8 }, { type: 'vec', from: [4.6, 2.4], v: [0, 1.1], color: 'cur', label: 'F', side: -1, off: 14 },
    { type: 'dim', from: [0, 1.95], to: [4.6, 1.95], label: 'd', color: 'mint', off: 14 }, { type: 'text', at: [6, 2.5], text: 'M = F d', color: 'yel', size: 20 },
    rod([0, 0], [5, 0]), { type: 'dot', at: [0, 0], color: 'org', r: 8 }, { type: 'vec', from: [.9, 0], v: [0, 1.1], color: 'cur', label: 'F', side: -1, off: 14 },
    { type: 'dim', from: [0, -.45], to: [.9, -.45], label: 'd', color: 'mint', off: 14 }, { type: 'text', at: [6, .1], text: 'M = F d', color: 'yel', size: 12 }, { type: 'line', from: [0, -.8], to: [0, -.8] }] };
  // signs
  D['l14-sign'] = { aria: 'Counter-clockwise is positive, clockwise is negative', pad: .5, items: [
    { type: 'turn', at: [0, 0], r: 1, dir: 1, a1: -30, sweep: 240, color: 'mint' }, { type: 'text', at: [0, 0], text: '+', color: 'mint', size: 40 },
    { type: 'turn', at: [3.6, 0], r: 1, dir: -1, a1: 210, sweep: 240, color: 'cur' }, { type: 'text', at: [3.6, 0], text: '−', color: 'cur', size: 40 },
    { type: 'line', from: [-1, -1], to: [-1, -1] }, { type: 'line', from: [4.6, 1.1], to: [4.6, 1.1] }] };
  // the arm of an inclined force (fig. 5.4.1)
  D['l14-arm'] = { aria: 'Inclined force: d is the perpendicular distance from O to the line of action, d = L sin θ', pad: .5, items: [
    { type: 'line', from: [2.3, 2.94], to: [5.2, -2.08], dash: true }, rod([0, 0], [4, 0], { w: 7 }), ...arm('d', [0, 0], [4, 0], 120, 'mint', 'd'), { type: 'right', at: [3, 1.732], a: 210 },
    { type: 'vec', from: [4, 0], v: pol(1.9, -60), color: 'cur', label: 'F', side: -1, off: 16 }, { type: 'angle', at: [4, 0], a1: 120, a2: 180, label: 'θ', r: .8, color: 'yel' },
    { type: 'text', at: [2, -.35], text: 'L', color: 'ink', size: 16 }, ...O([0, 0])] };
  // p.24 example
  D['l14-ex'] = { aria: '4.0 N at 60 degrees, A 4.0 m to the left, B 3.0 m to the right', pad: .6, items: [
    { type: 'line', from: pol(-3, 60), to: pol(3.9, 60), dash: true }, rod([-4, 0], [3, 0], { w: 5 }),
    ...arm('dA', [-4, 0], [0, 0], 60, 'mint', s('d', 'A'), -1), ...arm('dB', [3, 0], [0, 0], 60, 'sky', s('d', 'B'), -1),
    { id: 'F', type: 'vec', from: [0, 0], v: pol(2.6, 60), color: 'cur', label: '4.0 N', at: .85, side: 1, off: -30 }, { id: 'th', type: 'angle', at: [0, 0], a1: 0, a2: 60, label: '60°', r: .7, lr: 18 },
    { id: 'LA', type: 'text', at: [-2, .3], text: '4.0 m', color: 'ink' }, { id: 'LB', type: 'text', at: [1.9, -.32], text: '3.0 m', color: 'ink' }, ...O([-4, 0], 'A', -.3, .4), ...O([3, 0], 'B', .3, -.4)] };
  // p.25 (b)
  const A45 = pol(3, 45), A30 = pol(4, -30);
  D['l14-b'] = { aria: 'Rod from O up to the right, 4.0 N upwards at 45 degrees to the rod', pad: .6, items: [
    { type: 'line', from: [A45[0], -.5], to: [A45[0], A45[1] + 2.1], dash: true }, rod([0, 0], A45), { id: 'L', type: 'text', at: [.7, 1.35], text: '0.30 m', color: 'ink' },
    { id: 'd', type: 'line', from: [0, 0], to: [A45[0], 0], color: 'mint', w: 4 }, { id: 'd', type: 'text', at: [1.1, -.32], text: 'd = 0.21 m', color: 'mint' }, { id: 'd', type: 'right', at: [A45[0], 0], a: 90 },
    { id: 'F', type: 'vec', from: A45, v: [0, 1.7], color: 'cur', label: '4.0 N', at: .7, side: 1, off: -30 }, { id: 'th', type: 'line', from: A45, to: pol(4.1, 45), dash: true }, { id: 'th', type: 'angle', at: A45, a1: 45, a2: 90, label: '45°', r: .6, lr: 18 },
    { id: 'M', type: 'turn', at: [0, 0], r: 1.15, dir: 1, a1: 60, sweep: 90, color: 'yel' }, ...O([0, 0], 'O', -.4, 0)] };
  // p.25 (c)
  D['l14-c'] = { aria: 'Rod from O down to the right, 2.0 N to the left at 30 degrees to the rod', pad: .6, items: [
    { type: 'line', from: [-.9, A30[1]], to: [4.6, A30[1]], dash: true }, rod([0, 0], A30), { id: 'L', type: 'text', at: [2.1, -.6], text: '0.40 m', color: 'ink' },
    { id: 'd', type: 'line', from: [0, 0], to: [0, A30[1]], color: 'mint', w: 4 }, { id: 'd', type: 'text', at: [-1.15, -1], text: 'd = 0.20 m', color: 'mint' }, { id: 'd', type: 'right', at: [0, A30[1]], a: 0 },
    { id: 'F', type: 'vec', from: A30, v: [-1.7, 0], color: 'cur', label: '2.0 N', side: -1, off: 18 }, { id: 'th', type: 'angle', at: A30, a1: 150, a2: 180, label: '30°', r: 1, lr: 18 },
    { id: 'M', type: 'turn', at: [0, 0], r: 1, dir: -1, a1: 10, sweep: 80, color: 'yel' }, ...O([0, 0], 'O', 0, .45)] };
  // same moment, two wrenches (60 N m)
  D['l14-wrench'] = { aria: '60 N m with a 0.30 m wrench needs 200 N, with a 0.60 m wrench 100 N', pad: .5, items: [
    rod([0, 2.6], [3, 2.6]), { type: 'dot', at: [0, 2.6], color: 'org', r: 14 }, { type: 'vec', from: [2.9, 2.6], v: [0, -1.5], color: 'cur', label: '200 N', side: -1, off: 32, w: 6 }, { type: 'dim', from: [0, 3.05], to: [2.9, 3.05], label: '0.30 m', color: 'mint', off: -13 },
    rod([0, 0], [6, 0]), { type: 'dot', at: [0, 0], color: 'org', r: 14 }, { type: 'vec', from: [5.8, 0], v: [0, -.75], color: 'cur', label: '100 N', side: -1, off: -32 }, { type: 'dim', from: [0, .45], to: [5.8, .45], label: '0.60 m', color: 'mint', off: -13 }] };
  // p.26 (a)
  const C = pol(2, -60);
  D['l14-abc'] = { aria: 'Force up to the left at 60 degrees; C lies on its line of action', pad: .6, items: [
    { type: 'line', from: pol(2.7, -60), to: pol(3, 120), dash: true }, rod([-4, 0], [3, 0], { w: 5 }), { type: 'vec', from: [0, 0], v: pol(2.4, 120), color: 'cur', label: '4.0 N', side: 1, off: 30 },
    { type: 'angle', at: [0, 0], a1: 120, a2: 180, label: '60°', r: .7, lr: 18 }, { type: 'text', at: [-2.2, -.32], text: '4.0 m', color: 'ink' }, { type: 'text', at: [1.6, .32], text: '3.0 m', color: 'ink' }, { type: 'text', at: [-.05, -1.1], text: '2.0 m', color: 'ink' },
    ...O([-4, 0], 'A', 0, .45), ...O([3, 0], 'B', 0, .45), ...O(C, 'C', .4, .1)] };
  // p.26 (b) ii, iii
  D['l14-q2'] = { aria: '30 N down to the left at 45 degrees, 0.40 m from O', pad: .5, px: 62, items: [rod([0, 0], [4, 0], { w: 5 }), { type: 'vec', from: [4, 0], v: pol(1.7, -135), color: 'cur', label: '30 N', side: -1, off: 24 }, { type: 'angle', at: [4, 0], a1: 180, a2: 225, label: '45°', r: .7, lr: 18 }, { type: 'text', at: [1.8, .35], text: '0.40 m', color: 'ink' }, ...O([0, 0])] };

  // ---------- 1-5 ----------
  D['l15-book'] = { aria: 'Book on a table: weight down, normal force up', pad: .4, px: 52, items: [
    { type: 'box', from: [-3, -.75], to: [3, -.5], color: 'org', o: .7 }, { type: 'box', from: [-1.2, -.5], to: [1.2, .3], color: 'sky', o: .55 },
    { type: 'vec', from: [-.08, -.1], v: [0, 1.7], color: 'yel', label: s('F', 'N'), side: 1, off: 22 }, { type: 'vec', from: [.08, -.1], v: [0, -1.7], color: 'cur', label: s('F', 'g') + '= mg', side: -1, off: -42 },
    { type: 'text', at: [2.5, 1.1], text: 'ΣF = 0', color: 'mint', size: 18 }] };
  /** a load on two cables (a1 left, a2 right, from the horizontal); W is drawn 2 units long, tensions to the same scale */
  function hang(a1, a2, o = {}) {
    const H = o.H || 2.6, k = 2 / (o.Wn || 1), r = M.cables(1, a1, a2), kk = 2 * (o.k || 1), t1 = [r.v1.x * kk, r.v1.y * kk], t2 = [r.v2.x * kk, r.v2.y * kk], x1 = -H / Math.tan(a1 * M.RAD), x2 = H / Math.tan(a2 * M.RAD);
    return [{ type: 'line', from: [x1 - .4, H], to: [x2 + .4, H], color: 'ink', w: 7 }, { type: 'line', from: [0, 0], to: [x1, H], color: '#FFFBF3', w: 2 }, { type: 'line', from: [0, 0], to: [x2, H], color: '#FFFBF3', w: 2 },
      { type: 'line', from: [x1 * .55, 0], to: [x2 * .55, 0], dash: true },
      { id: 'v', type: 'line', from: [t1[0], 0], to: t1, dash: true, color: 'mint', w: 3 }, { id: 'v', type: 'line', from: [t2[0], 0], to: t2, dash: true, color: 'mint', w: 3 },
      { id: 'hz', type: 'line', from: [0, 0], to: [t1[0], 0], color: 'org', w: 4 }, { id: 'hz', type: 'line', from: [0, 0], to: [t2[0], 0], color: 'org', w: 4 },
      { id: 'T1', type: 'vec', from: [0, 0], v: t1, color: 'sky', label: o.l1 || 'T', at: 1, side: 1, off: 20, w: 5 }, { id: 'T2', type: 'vec', from: [0, 0], v: t2, color: 'yel', label: o.l2 || 'T', at: 1, side: 1, off: -20, w: 5 },
      { id: 'W', type: 'vec', from: [0, 0], v: [0, -kk], color: 'cur', label: o.lw || 'W', side: -1, off: -(o.wo || 44), w: 5 },
      { id: 'th', type: 'angle', at: [0, 0], a1: 180 - a1, a2: 180, label: a1 + '°', r: .75, lr: 18 }, { id: 'th', type: 'angle', at: [0, 0], a1: 0, a2, label: a2 + '°', r: .75, lr: 18 }, { type: 'dot', at: [0, 0], color: '#FFFBF3', r: 9 }];
  }
  D['l15-lamp'] = { aria: '6.0 kg lamp on two cables at 30 degrees to the horizontal', pad: .3, items: hang(30, 30, { H: 1.6, k: .8, lw: '58.8 N' }) };
  D['l15-3060'] = { aria: '20 kg street lamp on cables at 30 and 60 degrees', pad: .3, items: hang(30, 60, { H: 2.1, k: .95, l1: s('T', '1'), l2: s('T', '2'), lw: '196 N' }) };
  D['l15-sign'] = { aria: '8.0 kg sign on cables at 30 and 55 degrees', pad: .3, items: hang(30, 55, { H: 2.1, k: .95, l1: s('T', '1'), l2: s('T', '2'), lw: '78.4 N' }) };
  D['l15-parts'] = { aria: 'The horizontal parts cancel; the vertical parts add up to the weight', pad: .3, items: hang(50, 50, { H: 2.4, k: 1, l1: s('T', '1'), l2: s('T', '2'), lw: 'mg', wo: 28 }) };
  // p.32 (b): 3.0 kg, cable 25° from the vertical + horizontal rope
  const T25 = 1 / Math.cos(25 * M.RAD) * 2, tp = pol(T25, 115), P25 = 2 * Math.tan(25 * M.RAD);
  D['l15-side'] = { aria: '3.0 kg lamp on a cable at 25 degrees to the vertical, pulled by a horizontal rope', pad: .35, items: [
    { type: 'line', from: [-2.4, 3], to: [.6, 3], color: 'ink', w: 7 }, { type: 'line', from: [2.9, -1], to: [2.9, 1.2], color: 'ink', w: 7 }, { type: 'line', from: [0, 0], to: [-3 * Math.tan(25 * M.RAD), 3], color: '#FFFBF3', w: 2 }, { type: 'line', from: [0, 0], to: [2.9, 0], color: '#FFFBF3', w: 2 },
    { id: 'th', type: 'line', from: [0, 0], to: [0, 2.6], dash: true }, { id: 'th', type: 'angle', at: [0, 0], a1: 90, a2: 115, label: '25°', r: 1.3, lr: 16 },
    { id: 'T', type: 'vec', from: [0, 0], v: tp, color: 'yel', label: 'T', at: .75, side: 1, off: -20, w: 5 }, { id: 'P', type: 'vec', from: [0, 0], v: [P25, 0], color: 'sky', label: 'P', at: 1.35, side: 1, off: -18, w: 5 },
    { id: 'W', type: 'vec', from: [0, 0], v: [0, -2], color: 'cur', label: '29.4 N', side: -1, off: -40, w: 5 }, { type: 'dot', at: [0, 0], color: '#FFFBF3', r: 9 }] };
  // springs
  const f40 = pol(1.3, 130), g40 = pol(1.3, 50), e1 = pol(3, 130), e2 = pol(3, 50);
  D['l15-springs'] = { aria: '1.5 kg block on two springs at 40 degrees to the vertical', pad: .35, items: [
    { type: 'line', from: [e1[0] - .4, e1[1]], to: [e2[0] + .4, e2[1]], color: 'ink', w: 7 }, { type: 'spring', from: e1, to: [0, 0], color: '#FFFBF3' }, { type: 'spring', from: e2, to: [0, 0], color: '#FFFBF3' }, { type: 'line', from: [0, 0], to: [0, 2.1], dash: true },
    { type: 'angle', at: [0, 0], a1: 90, a2: 130, label: '40°', r: 1.5, lr: 16 }, { type: 'angle', at: [0, 0], a1: 50, a2: 90, label: '40°', r: 1.5, lr: 16 },
    { type: 'box', from: [-.4, -.7], to: [.4, 0], color: 'sky', o: .7 }, { type: 'vec', from: [0, -.35], v: [0, -1.3], color: 'cur', label: '14.7 N', side: -1, off: -42 }] };
  D['l15-spring'] = { aria: 'Block hanging from a spring stretched by 0.15 m', pad: .35, px: 62, items: [
    { type: 'line', from: [-1.2, 3], to: [1.2, 3], color: 'ink', w: 7 }, { type: 'spring', from: [0, 3], to: [0, .7], color: '#FFFBF3' }, { type: 'box', from: [-.45, 0], to: [.45, .7], color: 'sky', o: .7 },
    { id: 'Fe', type: 'vec', from: [-.12, .35], v: [0, 1.35], color: 'yel', label: s('F', 'e') + '= kx', side: 1, off: -44 }, { id: 'W', type: 'vec', from: [.12, .35], v: [0, -1.35], color: 'cur', label: 'W = ?', side: -1, off: -36 }, { type: 'text', at: [2.3, 1.6], text: 'k = 200 N m⁻¹', color: 'ink' }, { type: 'text', at: [2.3, 1.1], text: 'x = 0.15 m', color: 'ink' }, { type: 'line', from: [-3, 0], to: [-3, 0] }, { type: 'line', from: [3.6, 0], to: [3.6, 0] }] };
})();

/* ---------- power (1-6), momentum and impulse (1-7) ---------- */
(function () {
  'use strict';
  const M = window.ComntMech, D = window.MK.diagrams, pol = (r, a) => { const v = M.polar(r, a); return [v.x, v.y]; };
  const s = (b, x) => `${b}<tspan dy="5" font-size="11">${x}</tspan><tspan dy="-5"> </tspan>`;
  const ball = (p, c = '#FFFBF3', id) => ({ id, type: 'dot', at: p, color: c, r: 11 });

  D['l16-crane'] = { aria: '500 kg platform raised 6.0 m at constant speed: F = mg', pad: .5, items: [
    { type: 'line', from: [-2.6, 0], to: [2.6, 0], color: 'ink', w: 6 }, { type: 'line', from: [0, 2.6], to: [0, 4.6], color: '#FFFBF3', w: 2 }, { type: 'line', from: [-1, 4.6], to: [1, 4.6], color: 'ink', w: 6 },
    { type: 'box', from: [-.75, 1.5], to: [.75, 2.6], color: 'sky', o: .7 }, { type: 'text', at: [0, 2.05], text: '500 kg', color: '#FFFBF3', size: 14 },
    { id: 'F', type: 'vec', from: [-1.15, 1.6], v: [0, 1.5], color: 'yel', label: 'F = mg', side: -1, off: 36 }, { id: 'v', type: 'vec', from: [1.15, 1.6], v: [0, 1.1], color: 'mint', label: 'v', side: 1, off: 16 },
    { id: 'h', type: 'dim', from: [2.2, 0], to: [2.2, 4], label: '6.0 m', color: 'cur', off: 12 }] };
  D['l16-fv'] = { aria: 'Force and speed in the same direction: P = F v', pad: .5, items: [
    { type: 'line', from: [-2.6, -.55], to: [4.4, -.55], color: 'ink', w: 4 }, { type: 'box', from: [-1, -.5], to: [1, .7], color: 'sky', o: .7 },
    { type: 'vec', from: [1, .1], v: [2.2, 0], color: 'cur', label: 'F', side: 1, off: 16 }, { type: 'vec', from: [-.7, 1.15], v: [1.6, 0], color: 'mint', label: 'v', side: -1, off: 14 }, { type: 'text', at: [3, 1.3], text: 'P = F v', color: 'yel', size: 20 }] };

  D['l17-p'] = { aria: 'Momentum has the same direction as velocity', pad: .5, items: [ball([0, 0], 'sky'),
    { type: 'vec', from: [.3, 0], v: [1.8, 0], color: 'mint', label: 'v', side: -1, off: 14 }, { type: 'vec', from: [0, -.8], v: [3.4, 0], color: 'yel', label: 'p = mv', side: 1, off: 18 }, { type: 'line', from: [-.4, .5], to: [-.4, .5] }] };
  const rect = (x, w, t, c, id) => ({ id, type: 'box', from: [x, 0], to: [x + w, t], color: c, o: .6 });
  D['l17-area'] = { aria: 'Two force-time rectangles with equal areas: tall and narrow, low and wide', pad: .5, items: [
    { type: 'vec', from: [0, 0], v: [7, 0], color: 'ink', w: 2.5 }, { type: 'vec', from: [0, 0], v: [0, 3.8], color: 'ink', w: 2.5 }, { type: 'text', at: [-.3, 3.6], text: 'F' }, { type: 'text', at: [6.9, -.35], text: 't' },
    rect(.6, .75, 3.2, 'cur'), rect(2.4, 4, .6, 'mint'), { type: 'text', at: [1.75, 2.9], text: s('F', '1'), color: 'cur', size: 17 }, { type: 'text', at: [4.4, .95], text: s('F', '2'), color: 'mint', size: 17 },
    { type: 'text', at: [.97, -.35], text: s('Δt', '1'), color: 'cur' }, { type: 'text', at: [4.4, -.35], text: s('Δt', '2'), color: 'mint' }, { type: 'text', at: [4.4, 2.3], text: 'J = F Δt', color: 'yel', size: 20 }] };
  // p.43 (a) and (b): one line each, east = +
  D['l17-ab'] = { aria: 'Caught: impulse 1.2 N s west. Hit straight back: impulse 2.4 N s west', pad: .5, items: [
    { id: 'a', type: 'text', at: [-.4, 2.2], text: 'a', color: 'ink', size: 18 }, { id: 'a', type: 'vec', from: [0, 2.2], v: [2, 0], color: 'sky', label: s('p', 'i') + '= +1.2', side: -1, off: 18 }, { id: 'a', type: 'text', at: [3.6, 2.2], text: s('p', 'f') + '= 0', color: 'cur' }, { id: 'a', type: 'vec', from: [2, 1.65], v: [-2, 0], color: 'yel', label: 'J = −1.2', side: -1, off: 18 },
    { id: 'b', type: 'text', at: [-.4, .4], text: 'b', color: 'ink', size: 18 }, { id: 'b', type: 'vec', from: [0, .4], v: [2, 0], color: 'sky', label: s('p', 'i') + '= +1.2', side: -1, off: 18 }, { id: 'b', type: 'vec', from: [4.8, .4], v: [-2, 0], color: 'cur', label: s('p', 'f') + '= −1.2', side: 1, off: 18 }, { id: 'b', type: 'vec', from: [4.4, -.2], v: [-4, 0], color: 'yel', label: 'J = −2.4', side: -1, off: 18 }, { type: 'line', from: [-1.2, 0], to: [-1.2, 0] }, { type: 'line', from: [6.6, 0], to: [6.6, 0] }] };
  /** p_i along +x, p_f at `a`: J = p_f + (−p_i) */
  function kick(a, o = {}) {
    const R = 2.6, f = pol(R, a), j = [f[0] - R, f[1]], dj = Math.atan2(j[1], j[0]) * M.DEG;
    return [{ type: 'line', from: [-R - .3, 0], to: [o.x || 2.6, 0], dash: true }, { id: 'pi', type: 'vec', from: [-R, 0], v: [R - .1, 0], color: 'sky', label: s('p', 'i'), side: 1, off: 18, at: .45 },
      { id: 'pf', type: 'vec', from: [0, 0], v: f, color: 'cur', label: s('p', 'f'), side: 1, off: 18, at: .7 }, { id: 'mpi', type: 'vec', from: f, v: [-R, 0], color: 'sky', dash: true, w: 3, label: '−' + s('p', 'i'), side: -1, off: -14 },
      { id: 'J', type: 'vec', from: [0, 0], v: j, color: 'yel', label: 'J', side: -1, off: 18, at: .6, w: 5 }].concat(o.extra ? o.extra(dj) : []);
  }
  D['l17-c'] = { aria: 'East to north at the same speed: the impulse points north-west', pad: .45, items: kick(90, { extra: d => [{ id: 'th', type: 'angle', at: [0, 0], a1: d, a2: 180, label: '45°', r: .8, lr: 20 }] }) };
  D['l17-60'] = { aria: 'Ball returns at 60 degrees above the horizontal', pad: .45, items: kick(120, { extra: () => [{ id: 'th', type: 'angle', at: [0, 0], a1: 0, a2: 120, label: '120°', r: .6, lr: 20 }] }) };
  D['l17-120'] = { aria: 'Ball turns through 120 degrees', pad: .5, items: [{ type: 'line', from: [-2.6, 0], to: [2, 0], dash: true }, { type: 'vec', from: [-2.4, 0], v: [2.2, 0], color: 'sky', label: '10 m s⁻¹', side: 1, off: 18 }, { type: 'vec', from: [0, 0], v: pol(2.4, 120), color: 'cur', label: '10 m s⁻¹', side: 1, off: 40 }, { type: 'angle', at: [0, 0], a1: 0, a2: 120, label: '120°', r: .7, lr: 22 }, ball([0, 0])] };
  D['l17-push'] = { aria: '4.0 kg block moving at 2.0 m/s pushed by 5.0 N for 2.0 s', pad: .5, items: [
    { type: 'line', from: [-1.4, -.6], to: [6.4, -.6], color: 'ink', w: 4 }, { type: 'box', from: [-1, -.55], to: [.8, .6], color: 'sky', o: .7 }, { type: 'text', at: [-.1, .02], text: '4.0 kg', color: '#FFFBF3', size: 14 },
    { id: 'v', type: 'vec', from: [-.8, 1], v: [1.4, 0], color: 'mint', label: '2.0 m s⁻¹', side: -1, off: 16 }, { id: 'F', type: 'vec', from: [.8, 0], v: [2.2, 0], color: 'cur', label: '5.0 N', side: -1, off: 16 },
    { type: 'box', from: [4.2, -.55], to: [6, .6], color: 'sky', o: .25 }, { id: 'vf', type: 'vec', from: [4, 1], v: [2.2, 0], color: 'yel', label: s('v', 'f') + '= ?', side: -1, off: 16 }] };
})();

/* ---------- conservation of momentum (1-8), collisions and energy (1-9) ---------- */
(function () {
  'use strict';
  const M = window.ComntMech, D = window.MK.diagrams, pol = (r, a) => { const v = M.polar(r, a); return [v.x, v.y]; };
  const s = (b, x) => `${b}<tspan dy="5" font-size="11">${x}</tspan><tspan dy="-5"> </tspan>`;
  const CO = { A: 'sky', B: 'cur', AB: 'yel' };
  /** one body on the track: x, name, mass text, velocity (signed length) and its text */
  const body = (id, x, y, n, m, v, t) => [{ id, type: 'dot', at: [x, y], color: CO[n] || 'sky', r: 14 }, { id, type: 'text', at: [x, y - .62], text: `${n}  ${m}`, color: 'ink', size: 13 },
    ...(v ? [{ id, type: 'vec', from: [x - Math.sign(v) * .3, y + .62], v: [v, 0], color: CO[n] || 'sky', w: 4 }] : []), { id, type: 'text', at: [x + v / 2 - (v ? Math.sign(v) * .3 : 0), y + 1.02], text: t, color: CO[n] || 'sky', size: 14 }];
  const line = (x0, x1, y) => ({ type: 'line', from: [x0, y - .3], to: [x1, y - .3], color: 'ink', w: 2.5 });
  const mid = { type: 'vec', from: [3.4, 0], v: [.9, 0], color: 'org', w: 4 };
  const two = (aria, items) => ({ aria, pad: .45, items: [line(-.6, 3.1, 0), mid, line(4.6, 8.3, 0), { type: 'line', from: [0, 1.15], to: [0, 1.15] }, { type: 'line', from: [0, -.7], to: [0, -.7] }].concat(...items) });

  D['l18-inside'] = { aria: 'During the collision A and B push each other with equal and opposite forces', pad: .5, items: [
    { type: 'dot', at: [0, 0], color: 'sky', r: 24 }, { type: 'dot', at: [.92, 0], color: 'cur', r: 24 }, { type: 'text', at: [0, .8], text: 'A', color: 'sky', size: 18 }, { type: 'text', at: [.92, .8], text: 'B', color: 'cur', size: 18 },
    { type: 'vec', from: [-.5, 0], v: [-1.8, 0], color: 'org', label: '−F', side: 1, off: 18 }, { type: 'vec', from: [1.42, 0], v: [1.8, 0], color: 'org', label: '+F', side: -1, off: 18 }, { type: 'line', from: [0, -.6], to: [0, -.6] }] };
  D['l18-a'] = two('Before: A 1.2 kg at +3.0, B 2.8 kg at −2.0. After: together to the left', [body('A', .3, 0, 'A', '1.2 kg', 1.2, '+3.0'), body('B', 2.4, 0, 'B', '2.8 kg', -.8, '−2.0'), body('AB', 6.6, 0, 'AB', '4.0 kg', -.7, 'v′ = ?')]);
  D['l18-c'] = two('Before: A 2.0 kg at +4.0, B 3.0 kg at −4.0. After: B at +2.0', [body('A', .3, 0, 'A', '2.0 kg', 1, '+4.0'), body('B', 2.4, 0, 'B', '3.0 kg', -1, '−4.0'), body('Aa', 5.4, 0, 'A', '2.0 kg', 0, 'v′ = ?'), body('Ba', 7.2, 0, 'B', '3.0 kg', .7, '+2.0')]);
  D['l18-split'] = two('A body at rest breaks into A 3.0 kg to the left at 10 and B 5.0 kg', [body('AB', 1.3, 0, 'AB', '8.0 kg', 0, 'v = 0'), body('A', 6, 0, 'A', '3.0 kg', -1.3, '−10'), body('B', 7, 0, 'B', '5.0 kg', .8, 'v = ?')]);
  /** 2-D: A comes in along +x, leaves at a° up; B leaves at b° down */
  const flat = (aria, a, b, o) => ({ aria, pad: .5, items: [{ type: 'line', from: [-3.2, 0], to: [3, 0], dash: true }, { id: 'in', type: 'dot', at: [-3, 0], color: 'sky', r: 13 }, { id: 'in', type: 'vec', from: [-2.6, 0], v: [1.7, 0], color: 'sky', label: o.v, side: -1, off: 16 }, { id: 'in', type: 'text', at: [-3, -.55], text: 'A ' + o.ma, size: 13 },
    { type: 'dot', at: [0, 0], color: 'cur', r: 13 }, { type: 'text', at: [-.5, -.55], text: 'B ' + o.mb, size: 13 }, { id: 'A', type: 'vec', from: pol(.25, a), v: pol(o.la, a), color: 'sky', label: s('v′', 'A'), side: 1, off: 20, at: .8 }, { id: 'B', type: 'vec', from: pol(.25, -b), v: pol(o.lb, -b), color: 'cur', label: s('v′', 'B'), side: 1, off: 20, at: .85 },
    ...(a < 90 ? [{ type: 'angle', at: [0, 0], a1: 0, a2: a, label: a + '°', r: .8, lr: 18 }] : []), { id: 'B', type: 'angle', at: [0, 0], a1: -b, a2: 0, label: b + '°', r: 1.1, lr: 20 },
    { id: 'By', type: 'line', from: [pol(o.lb + .25, -b)[0], 0], to: pol(o.lb + .25, -b), dash: true, color: 'mint', w: 3 }, { id: 'Bx', type: 'line', from: [.2, 0], to: [pol(o.lb + .25, -b)[0], 0], color: 'org', w: 4 }] });
  D['l18-b'] = flat('A leaves straight up, B leaves 30 degrees below the line', 90, 30, { v: '2.0 m s⁻¹', ma: '0.20 kg', mb: '0.80 kg', la: 1.7, lb: 2 });
  D['l18-e'] = flat('A leaves at 60 degrees above, B at 30 degrees below', 60, 30, { v: '2.0 m s⁻¹', ma: '0.20 kg', mb: '0.60 kg', la: 1.8, lb: 1.7 });
  D['l18-rocket'] = { aria: 'The gases get momentum backwards, the rocket gets equal momentum forwards', pad: .5, items: [{ type: 'box', from: [-.9, -.35], to: [1.3, .35], color: '#FFFBF3', o: .85 }, { type: 'box', from: [-1.15, -.5], to: [-.85, .5], color: 'cur', o: .9 },
    { type: 'vec', from: [1.5, 0], v: [2.2, 0], color: 'yel', label: '+Δp', side: -1, off: 18 }, { type: 'vec', from: [-1.4, 0], v: [-2.2, 0], color: 'org', label: '−Δp', side: 1, off: 18 }, { type: 'line', from: [0, .8], to: [0, .8] }] };

  // 1-9
  const bar = (x, h, c, o) => ({ type: 'box', from: [x, 0], to: [x + 1, h], color: c, o: o || .75 }), tx = (x, y, t, c, z) => ({ type: 'text', at: [x, y], text: t, color: c || 'ink', size: z || 14 });
  D['l19-bars'] = { aria: 'Momentum bars are equal before and after; the kinetic energy bar is shorter after', pad: .4, items: [
    { type: 'line', from: [-.3, 0], to: [2.8, 0], color: 'ink', w: 3 }, bar(0, 2.4, 'sky'), bar(1.5, 2.4, 'sky'), tx(1.25, 2.85, 'Σp', 'sky', 18), tx(1.25, 1.2, '=', 'yel', 22),
    { type: 'line', from: [4, 0], to: [7.1, 0], color: 'ink', w: 3 }, bar(4.3, 2.4, 'mint'), bar(5.8, 1.1, 'mint'), bar(5.8, 2.4, 'org', .22), tx(5.55, 2.85, s('E', 'k'), 'mint', 18), tx(5.55, .6, '&gt;', 'yel', 22), tx(6.3, 1.75, '@heat', 'org', 18),
    tx(.5, -.35, '1'), tx(2, -.35, '2'), tx(4.8, -.35, '1'), tx(6.3, -.35, '2')] };
  D['l19-ex'] = two('Before: A 1.0 kg at +4.0, B 1.5 kg at rest. After: both velocities unknown', [body('A', .3, 0, 'A', '1.0 kg', 1.2, '+4.0'), body('B', 2.4, 0, 'B', '1.5 kg', 0, '0'), body('Aa', 5.2, 0, 'A', '1.0 kg', 0, 'v′ = ?'), body('Ba', 7, 0, 'B', '1.5 kg', 0, 'v′ = ?')]);
  D['l19-after'] = two('Before: A +4.0, B at rest. After: A +1.0, B +2.0', [body('b', .3, 0, 'A', '1.0 kg', 1.2, '+4.0'), body('b', 2.4, 0, 'B', '1.5 kg', 0, '0'), body('a', 5.2, 0, 'A', '1.0 kg', .45, '+1.0'), body('a', 7, 0, 'B', '1.5 kg', .8, '+2.0')]);
  D['l19-stick'] = two('A 2.0 kg at +4.0 hits B 3.0 kg at rest and they stick', [body('A', .3, 0, 'A', '2.0 kg', 1.2, '+4.0'), body('B', 2.4, 0, 'B', '3.0 kg', 0, '0'), body('AB', 6.2, 0, 'AB', '5.0 kg', .7, 'v′ = ?')]);
  D['l19-chase'] = two('Before: A +8.0, B +2.0. After: A +5.0, B +8.0', [body('b', .2, 0, 'A', '2.0 kg', 1.5, '+8.0'), body('b', 2.2, 0, 'B', '1.0 kg', .5, '+2.0'), body('a', 5, 0, 'A', '2.0 kg', 1, '+5.0'), body('a', 6.8, 0, 'B', '1.0 kg', 1.5, '+8.0')]);
  D['l19-wrong'] = two('As printed: before A +4.0, B −6.0; after A +1.0, B +4.0', [body('b', .3, 0, 'A', '2.0 kg', .9, '+4.0'), body('b', 2.5, 0, 'B', '1.0 kg', -1.2, '−6.0'), body('a', 5.2, 0, 'A', '2.0 kg', .4, '+1.0 ؟'), body('a', 7, 0, 'B', '1.0 kg', .9, '+4.0')]);
})();

/* ---------- circular motion (1-10, 1-11) ---------- */
(function () {
  'use strict';
  const M = window.ComntMech, D = window.MK.diagrams, pol = (r, a) => { const v = M.polar(r, a); return [v.x, v.y]; }, add = (a, b) => [a[0] + b[0], a[1] + b[1]];
  const s = (b, x) => `${b}<tspan dy="5" font-size="11">${x}</tspan><tspan dy="-5"> </tspan>`;
  const ball = (p, id, c = 'sky', r = 11) => ({ id, type: 'dot', at: p, color: c, r }), O = { type: 'dot', at: [0, 0], color: 'org', r: 6 }, ring = (r, o) => Object.assign({ type: 'circle', at: [0, 0], r, dash: true, color: 'ink', w: 2 }, o);

  D['l110-theta'] = { aria: 'Radius r turns through θ; the ball covers an arc l = r θ', pad: .5, items: [ring(2), O, { type: 'line', from: [0, 0], to: [2, 0], color: '#FFFBF3', w: 3 }, { type: 'line', from: [0, 0], to: pol(2, 60), color: '#FFFBF3', w: 3 },
    { type: 'angle', at: [0, 0], a1: 0, a2: 60, r: .6, label: 'θ', color: 'yel', lr: 16 }, { type: 'angle', at: [0, 0], a1: 0, a2: 60, r: 2, label: 'ℓ', color: 'cur', size: 18, lr: 16 }, { type: 'text', at: [1.1, -.25], text: 'r' }, ball([2, 0], 0, 'dim'), ball(pol(2, 60)),
    { type: 'text', at: [4, .9], text: 'ℓ = r θ', color: 'cur', size: 18 }, { type: 'text', at: [4, .2], text: 'ω = θ / t', color: 'yel', size: 18 }, { type: 'text', at: [4, -.5], text: 'v = ω r', color: 'mint', size: 18 }] };
  const pt = a => { const P = pol(2, a), t = pol(1.35, a + 90), c = pol(1.05, a + 180); return [{ type: 'vec', from: P, v: t, color: 'mint', label: 'v', side: 1, off: 14, at: .85 }, { type: 'vec', from: P, v: c, color: 'cur', label: s('a', 'c'), side: 1, off: 16, at: .7 }, ball(P)]; };
  D['l110-va'] = { aria: 'At every point v is along the tangent and the acceleration points to the centre', pad: .4, items: [ring(2), O, ...pt(20), ...pt(140), ...pt(260)] };
  D['l110-spring'] = { aria: 'Ball on a stretched spring: the spring force points to the fixed centre', pad: .45, items: [ring(2.3), O, { id: 'x', type: 'spring', from: [0, 0], to: [2.3, 0], color: '#FFFBF3' }, { id: 'x', type: 'dim', from: [0, -.5], to: [2.3, -.5], label: 'L = 0.25 m', off: 16 },
    { id: 'F', type: 'vec', from: [2.2, .42], v: [-1.3, 0], color: 'cur', label: 'F', side: -1, off: 14 }, { id: 'v', type: 'vec', from: [2.3, 0], v: [0, 1.6], color: 'mint', label: 'v', side: 1, off: 14 }, ball([2.3, 0], 0, 'yel')] };
  D['l110-abcd'] = { aria: 'A 3.0 kg body moves anticlockwise; at P on the left the choices are A up, B outwards, C down, D to the centre', pad: .5, items: [ring(2, { dash: false }), O, { type: 'line', from: [0, 0], to: pol(2, 40), color: '#FFFBF3' }, { type: 'text', at: [.95, .4], text: '2.0 m' }, ball(pol(2, 40)), { type: 'text', at: [2.3, 1.6], text: '3.0 kg' }, { type: 'turn', at: [0, 0], r: 2.35, a1: 60, sweep: 45, color: 'mint' },
    { type: 'vec', from: [-2, 0], v: [0, 1.2], color: 'ink' }, { type: 'text', at: [-2, 1.4], text: 'A', size: 17 }, { type: 'vec', from: [-2, 0], v: [-1.1, 0], color: 'ink' }, { type: 'text', at: [-3.3, 0], text: 'B', size: 17 }, { type: 'vec', from: [-2, 0], v: [0, -1.2], color: 'ink' }, { type: 'text', at: [-2, -1.4], text: 'C', size: 17 }, { type: 'vec', from: [-2, 0], v: [1.1, 0], color: 'ink' }, { type: 'text', at: [-.7, 0], text: 'D', size: 17 }, ball([-2, 0], 0, 'yel', 7)] };
  D['l110-cut'] = { aria: 'When the string is cut the ball leaves along the tangent, not outwards', pad: .45, items: [ring(1.7), O, { type: 'line', from: [0, 0], to: [.75, 0], color: '#FFFBF3' }, { type: 'line', from: [1, 0], to: [1.7, 0], color: '#FFFBF3' }, { type: 'vec', from: [1.7, 0], v: [0, 2], color: 'mint' }, { type: 'text', at: [2.1, 1.8], text: '@check', color: 'mint', size: 24 }, { type: 'vec', from: [1.7, 0], v: [1.8, 0], color: 'org', dash: true }, { type: 'text', at: [3.8, 0], text: '@cross', color: 'org', size: 24 }, ball([1.7, 0])] };

  // 1-11: the same ball at the bottom, the top and the side
  const trio = (x, a, T, id) => { const C = [x, 0], P = add(C, pol(1.35, a)), i = pol(T, a + 180); return [{ type: 'circle', at: C, r: 1.35, dash: true, color: 'ink', w: 2 }, { type: 'dot', at: C, color: 'org', r: 5 }, { id, type: 'vec', from: add(P, [a === 90 ? .22 : 0, 0]), v: i, color: 'yel', label: 'T', side: 1, off: a === 0 ? 14 : a === 90 ? -16 : 16, w: 5 }, { id, type: 'vec', from: add(P, [a === 90 ? -.22 : 0, 0]), v: [0, -.8], color: 'cur', label: 'mg', side: 1, off: a === 0 ? -20 : 20 }, ball(P, id)]; };
  D['l111-three'] = { aria: 'Tension and weight at the top, the side and the bottom of a vertical circle', pad: .35, items: [...trio(0, 90, .8, 'top'), ...trio(3.9, 0, .9, 'side'), ...trio(8, 270, 1.3, 'bot'), { type: 'line', from: [0, -2.3], to: [0, -2.3] }] };
  D['l111-bot'] = { aria: 'At the lowest point the tension is up and the weight is down', pad: .4, px: 58, items: [ring(1.7), O, { type: 'line', from: [0, 0], to: [0, -1.7], color: '#FFFBF3' }, { type: 'text', at: [-.55, -.8], text: '0.80 m' }, { id: 'T', type: 'vec', from: [.14, -1.6], v: [0, 1.5], color: 'yel', label: 'T', side: -1, off: -16, w: 5 }, { id: 'W', type: 'vec', from: [0, -1.7], v: [0, -.9], color: 'cur', label: 'mg', side: -1, off: -20 }, { id: 'v', type: 'vec', from: [0, -1.7], v: [1.9, 0], color: 'mint', label: '4.0 m s⁻¹', side: 1, off: 18 }, ball([0, -1.7])] };
  const Q = pol(3, -58), tq = pol(1.7, 122);
  D['l111-cone'] = { aria: 'Conical pendulum: T cos θ balances the weight and T sin θ points to the centre', pad: .45, items: [{ type: 'line', from: [-1.2, 0], to: [1.2, 0], color: 'ink', w: 6 }, { type: 'line', from: [0, 0], to: [0, Q[1]], dash: true }, { type: 'circle', at: [0, Q[1]], r: Q[0], ry: .34, dash: true, color: 'ink', w: 2 }, { type: 'line', from: [0, 0], to: Q, color: '#FFFBF3' }, { type: 'text', at: [.95, -.85], text: 'ℓ', size: 18 }, { id: 'th', type: 'angle', at: [0, 0], a1: -90, a2: -58, label: 'θ', r: .8, color: 'yel', lr: 14 },
    { id: 'T', type: 'vec', from: Q, v: tq, color: 'yel', label: 'T', side: 1, off: 16, at: .7, w: 5 }, { id: 'y', type: 'vec', from: Q, v: [0, tq[1]], color: 'mint', label: 'T cos θ', side: 1, off: 32, dash: true, w: 4 }, { id: 'x', type: 'vec', from: Q, v: [tq[0], 0], color: 'cur', label: 'T sin θ', side: -1, off: 32, w: 4 }, { id: 'W', type: 'vec', from: Q, v: [0, -tq[1]], color: 'org', label: 'mg', side: -1, off: -20 }, ball(Q)] };
  const B = [1.9, 1.9 * Math.tan(50 * M.RAD)], nb = pol(1.7, 140);
  D['l111-bowl'] = { aria: 'Ball circling inside a smooth cone: N cos θ balances the weight, N sin θ points to the axis', pad: .45, items: [{ type: 'line', from: [0, 0], to: pol(3.7, 50), color: '#FFFBF3', w: 4 }, { type: 'line', from: [0, 0], to: pol(3.7, 130), color: '#FFFBF3', w: 4 }, { type: 'line', from: [0, 0], to: [2, 0], dash: true }, { id: 'th', type: 'angle', at: [0, 0], a1: 0, a2: 50, label: 'θ', r: .7, color: 'yel', lr: 14 }, { type: 'circle', at: [0, B[1]], r: 1.9, ry: .3, dash: true, color: 'ink', w: 2 },
    { id: 'N', type: 'vec', from: B, v: nb, color: 'yel', label: 'N', side: 1, off: 16, at: .8, w: 5 }, { id: 'y', type: 'vec', from: B, v: [0, nb[1]], color: 'mint', dash: true, w: 4, label: 'N cos θ', side: 1, off: 34, at: .9 }, { id: 'x', type: 'vec', from: B, v: [nb[0], 0], color: 'cur', w: 4, label: 'N sin θ', side: -1, off: 32 }, { id: 'W', type: 'vec', from: B, v: [0, -nb[1]], color: 'org', label: 'mg', side: -1, off: -20 }, ball(B)] };
  D['l111-bowl'].items.push({ type: 'line', from: [-3.7, 0], to: [-3.7, 0] }, { type: 'line', from: [3.7, 0], to: [3.7, 0] });
  const C = pol(3, 55);
  D['l111-bowl2'] = { aria: 'Cone with θ between the axis and the side; the ball circles at height h', pad: .45, items: [{ type: 'line', from: [0, 0], to: pol(4, 55), color: '#FFFBF3', w: 4 }, { type: 'line', from: [0, 0], to: pol(4, 125), color: '#FFFBF3', w: 4 }, { type: 'line', from: [0, 0], to: [0, 3.3], dash: true }, { type: 'angle', at: [0, 0], a1: 55, a2: 90, label: 'θ', r: .9, color: 'yel', lr: 14 }, { type: 'circle', at: [0, C[1]], r: C[0], ry: .3, dash: true, color: 'ink', w: 2 }, { type: 'dim', from: [2.7, 0], to: [2.7, C[1]], label: 'h', color: 'mint', off: 10 }, ball(C)] };
  D['l111-ramp'] = { aria: 'Ball released at height h, rolls down a smooth ramp and up a half circle of radius r to B at the top', pad: .45, items: [{ type: 'line', from: [-3.6, 3], to: [-1, 0], color: '#FFFBF3', w: 4 }, { type: 'line', from: [-1, 0], to: [1, 0], color: '#FFFBF3', w: 4 }, { type: 'angle', at: [1, 1], a1: -90, a2: 90, r: 1, color: '#FFFBF3' }, { type: 'dot', at: [1, 1], color: 'org', r: 5 }, { type: 'line', from: [1, 1], to: [2, 1], dash: true }, { type: 'text', at: [1.5, 1.2], text: 'r' },
    { type: 'dim', from: [-4, 0], to: [-4, 3], label: 'h', color: 'mint', off: -8 }, ball([-3.5, 3.1]), { type: 'text', at: [-3, 3.2], text: 'P', size: 16 }, { type: 'text', at: [1, -.3], text: 'A', size: 16 }, { type: 'vec', from: [1, 1.88], v: [-1.3, 0], color: 'yel', label: 'v = ?', side: 1, off: -34 }, ball([1, 1.88]), { type: 'text', at: [1.4, 2.25], text: 'B', size: 16 }] };

  // ---------- 1-12 ----------
  const two = (m, r) => ({ aria: `Two ${m} masses ${r} apart attract each other with equal and opposite forces`, pad: .5, px: 62, items: [{ type: 'circle', at: [0, 0], r: .45, fill: 'sky', color: 'sky' }, { type: 'circle', at: [6, 0], r: .45, fill: 'sky', color: 'sky' }, { type: 'text', at: [0, .8], text: m, size: 16 }, { type: 'text', at: [6, .8], text: m, size: 16 },
    { type: 'line', from: [.45, 0], to: [5.55, 0], dash: true }, { id: 'F', type: 'vec', from: [.45, 0], v: [1.5, 0], color: 'cur', label: 'F', side: -1, w: 5 }, { id: 'F', type: 'vec', from: [5.55, 0], v: [-1.5, 0], color: 'cur', label: 'F', side: 1, w: 5 }, { id: 'r', type: 'dim', from: [0, -.8], to: [6, -.8], label: 'r = ' + r, color: 'yel', off: 18, size: 16 }] });
  D['l112-two'] = two('60 kg', '3.0 m'); D['l112-law'] = two('m', 'r'); D['l112-law'].items[2].text = 'm₁'; D['l112-law'].items[3].text = 'm₂'; D['l112-law'].items[7].label = 'r';
  const ea = 3, ee = .5, ec = ea * ee, eb = ea * Math.sqrt(1 - ee * ee);
  D['l112-ellipse'] = { aria: 'Elliptical orbit with the Sun at one focus: nearest point r₁ with the larger speed v₁, farthest point r₂ with the smaller speed v₂', pad: .55, items: [{ type: 'circle', at: [0, 0], r: ea, ry: eb, color: 'ink', w: 2.5 }, { type: 'dot', at: [-ec, 0], r: 12, color: 'yel' }, { type: 'dot', at: [ec, 0], r: 3, color: 'ink' },
    { id: 'n', type: 'line', from: [-ec, 0], to: [-ea, 0], color: 'cur', w: 3 }, { id: 'n', type: 'text', at: [-2.35, .35], text: 'r₁', color: 'cur', size: 17 }, { id: 'n', type: 'vec', from: [-ea, 0], v: [0, -2.1], color: 'cur', label: 'v₁', side: 1, off: 18, w: 5 },
    { id: 'f', type: 'line', from: [-ec, 0], to: [ea, 0], color: 'mint', w: 3 }, { id: 'f', type: 'text', at: [.9, .35], text: 'r₂', color: 'mint', size: 17 }, { id: 'f', type: 'vec', from: [ea, 0], v: [0, .7], color: 'mint', label: 'v₂', side: 1, off: 18, w: 5 },
    { id: 'a', type: 'dim', from: [0, -.75], to: [ea, -.75], label: 'a', color: 'org', off: 16, size: 17 }, { type: 'line', from: [0, .15], to: [0, -.95], color: 'org', w: 1.5 }, ball([-ea, 0]), ball([ea, 0])] };
  const inn = (o, r1, r2, k) => Array.from({ length: k }, (_, i) => { const a = pol(r1, i * 360 / k), b = pol(r2, i * 360 / k); return { type: 'vec', from: [o[0] + a[0], o[1] + a[1]], v: [b[0] - a[0], b[1] - a[1]], color: 'sky', w: 3 }; });
  D['l112-fields'] = { aria: 'Radial field around a planet: arrows point to the centre and spread out. Uniform field near the ground: parallel, equally spaced arrows', pad: .3, items: [{ type: 'circle', at: [0, 0], r: .55, fill: 'mint', color: 'mint' }, ...inn([0, 0], 2, .7, 10),
    ...[0, .7, 1.4, 2.1, 2.8, 3.5].map(x => ({ type: 'vec', from: [3.6 + x, 1.7], v: [0, -3.1], color: 'sky', w: 3 })), { type: 'box', from: [3.2, -1.5], to: [7.5, -1.9], color: 'bank', o: .9 }] };
  D['l112-geo'] = { aria: 'Satellite in a geostationary orbit above the equator, seen from the north: gravity points to the Earth', pad: .5, items: [{ type: 'circle', at: [0, 0], r: 2.4, dash: true, color: 'ink', w: 2 }, { type: 'circle', at: [0, 0], r: .45, fill: 'mint', color: 'mint' }, { type: 'turn', at: [0, 0], r: .75, a1: 100, sweep: 140, color: 'mint' }, { id: 'F', type: 'vec', from: [2.4, 0], v: [-1.2, 0], color: 'cur', label: 'F', side: -1, w: 5 }, { id: 'v', type: 'vec', from: [2.4, 0], v: [0, 1.4], color: 'yel', label: 'v', side: 1, off: 18, w: 5 }, { type: 'line', from: [0, 0], to: pol(2.4, 235), color: 'ink', w: 2 }, { type: 'text', at: [-.45, -1.3], text: 'r', size: 18 }, ball([2.4, 0])] };
})();
