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
    ...[0, 1, 2, 3, 4].map(i => ({ type: 'text', at: [pl.at(pl.T * i / 4).x, 88], text: '✈️', size: 22 })),
    { type: 'dim', from: [-10, 0], to: [-10, 80], label: '80 m', color: 'sky', off: 8, size: 14 },
    { type: 'dim', from: [0, -9], to: [pl.range, -9], label: '≈ 240 m', color: 'cur', off: 14 },
    { type: 'text', at: [pl.range, 6], text: '🎯', size: 18 },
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
