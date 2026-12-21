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
