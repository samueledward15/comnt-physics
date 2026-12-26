/* Comnt Mechanics Engine — the physics behind every lab, drawing and worked answer in Chapter 1.
 * Pure functions, no DOM: runs in the browser (window.ComntMech) and in Node (tests/mech.test.js).
 * Units: SI. Angles in degrees at the edges, radians inside.
 * Axes: x = east / along the bank / horizontal, y = north / across the river / up. */
(function (root) {
  'use strict';
  const RAD = Math.PI / 180, DEG = 180 / Math.PI;

  // ---------- vectors ----------
  const vec = (x, y) => ({ x, y });
  const polar = (mag, deg) => vec(mag * Math.cos(deg * RAD), mag * Math.sin(deg * RAD)); // angle from +x, counter-clockwise
  const add = (...vs) => vs.reduce((s, v) => vec(s.x + v.x, s.y + v.y), vec(0, 0));
  const sub = (a, b) => vec(a.x - b.x, a.y - b.y);
  const scale = (v, k) => vec(v.x * k, v.y * k);
  const mag = v => Math.hypot(v.x, v.y);
  const angle = v => Math.atan2(v.y, v.x) * DEG;                 // from +x, (−180, 180]
  const angleFromY = v => Math.atan2(Math.abs(v.x), Math.abs(v.y)) * DEG; // size of the angle a vector makes with the vertical / with the y axis
  /** components of a vector of size v at angle θ from the x axis: vx = v cos θ, vy = v sin θ */
  const resolve = (v, deg) => ({ vx: v * Math.cos(deg * RAD), vy: v * Math.sin(deg * RAD) });

  // ---------- 1-1 · relative velocity ----------
  /** velocity of B as seen by A:  v_AB = v_B − v_A */
  const relative = (vB, vA) => sub(vB, vA);

  /** compass name of a direction (8 points), y = north, x = east */
  function compass(v, ar) {
    const a = ((angle(v) % 360) + 360) % 360, i = Math.round(a / 45) % 8;
    return (ar ? ['الشرق', 'الشمال الشرقي', 'الشمال', 'الشمال الغربي', 'الغرب', 'الجنوب الغربي', 'الجنوب', 'الجنوب الشرقي']
               : ['east', 'north-east', 'north', 'north-west', 'west', 'south-west', 'south', 'south-east'])[i];
  }

  /** River crossing.
   *  boat: speed in still water; heading: angle of the bow measured from "straight across" (0 = straight across,
   *  + = tilted downstream, − = tilted upstream); current: river speed (downstream = +x); width: river width (m). */
  function river({ boat, current, heading = 0, width = 60 }) {
    const vb = vec(boat * Math.sin(heading * RAD), boat * Math.cos(heading * RAD)); // relative to the water
    const vc = vec(current, 0);
    const v = add(vb, vc);                                                          // relative to the bank
    const t = vb.y > 0 ? width / vb.y : Infinity;                                   // only the across part crosses
    return {
      vb, vc, v, speed: mag(v), t,
      drift: v.x * t,                                                               // how far downstream it lands
      angleWithBank: Math.atan2(v.y, v.x) * DEG,                                    // path angle measured from the bank (downstream side)
      angleFromAcross: Math.atan2(v.x, v.y) * DEG,                                  // path angle measured from straight across
      upstreamForZeroDrift: current < boat ? -Math.asin(current / boat) * DEG : null,
    };
  }

  /** Rain falls straight down at `rain` (m/s); a vehicle moves at `vehicle` (m/s).
   *  Seen from the vehicle the rain slants back at angle θ from the vertical: tan θ = vehicle / rain. */
  function rain({ rain, vehicle }) {
    const vRain = vec(0, -rain), vCar = vec(vehicle, 0), seen = relative(vRain, vCar);
    return { seen, speedSeen: mag(seen), angleFromVertical: angleFromY(seen) };
  }

  // ---------- 1-2 / 1-3 · projectiles (no air resistance) ----------
  const G = 9.8;                                                                    // the book's value
  /** v0 (m/s) at `angle` above the horizontal, launched from height h above the ground.
   *  Returns the components, time to the top, greatest height above the ground, flight time, range, landing velocity
   *  and at(t) → { x, y (height above the ground), vx, vy (up = +), speed }. */
  function projectile({ v0, angle = 0, h = 0, g = G }) {
    const { vx, vy: vy0 } = resolve(v0, angle);
    const at = t => { const vy = vy0 - g * t; return { t, x: vx * t, y: h + vy0 * t - g * t * t / 2, vx, vy, speed: Math.hypot(vx, vy) }; };
    const tTop = Math.max(0, vy0 / g), T = (vy0 + Math.sqrt(vy0 * vy0 + 2 * g * h)) / g;
    return { vx, vy0, tTop, hMax: h + (vy0 > 0 ? vy0 * vy0 / (2 * g) : 0), T, range: vx * T, land: at(T), at };
  }
  const fallTime = (y, g = G) => Math.sqrt(2 * y / g);                              // t = √(2y/g)
  const fallHeight = (t, g = G) => g * t * t / 2;                                   // y = ½gt²

  // ---------- 1-4 · moment of a force ----------
  /** moment of force F about O, r = position of the point of action from O. Counter-clockwise = + (N m). */
  const moment = (r, F) => r.x * F.y - r.y * F.x;
  const momentArm = (r, F) => Math.abs(moment(r, F)) / (mag(F) || 1);               // perpendicular distance O → line of action
  /** a rod along +x: force F (N) at distance L (m), at `deg` to the rod (counter-clockwise from the rod) */
  function rodMoment({ F, L, deg }) { const r = vec(L, 0), f = polar(F, deg), m = moment(r, f); return { M: Math.abs(m) < 1e-9 ? 0 : m, d: momentArm(r, f) }; }

  // ---------- 1-5 · equilibrium of forces ----------
  /** a load W on two cables at a1 (left) and a2 (right) degrees above the horizontal: ΣFx = 0, ΣFy = 0 */
  function cables(W, a1, a2) {
    const k = W / Math.sin((a1 + a2) * RAD), T1 = k * Math.cos(a2 * RAD), T2 = k * Math.cos(a1 * RAD);
    return { T1, T2, v1: polar(T1, 180 - a1), v2: polar(T2, a2) };
  }

  // ---------- 1-6 · power and efficiency ----------
  /** lifting mass m (kg) through h (m) in t (s) at constant speed: work, force, speed and power two ways */
  function lift({ m, h, t, g = G }) { const F = m * g, W = F * h, v = h / t; return { F, W, v, P: W / t, Pfv: F * v }; }
  const efficiency = (useful, total) => useful / total;

  // ---------- 1-7 · momentum and impulse ----------
  /** J = Δp = m(vf − vi), vectors in m/s; J.x, J.y in N s */
  function impulse(m, vi, vf) { const p1 = scale(vi, m), p2 = scale(vf, m), J = sub(p2, p1); return { p1, p2, J, mag: mag(J), dir: mag(J) < 1e-9 ? null : angle(J) }; }
  const avgForce = (J, dt) => J / dt;

  // ---------- 1-8 / 1-9 · conservation of momentum, collisions ----------
  const ke = (m, v) => m * v * v / 2;
  /** head-on collision on a line, right = +. e = coefficient of restitution (0 = they stick, 1 = elastic) */
  function collide(mA, vA, mB, vB, e = 0) {
    const p = mA * vA + mB * vB, u = p / (mA + mB), r = e * (vA - vB), a = u - mB * r / (mA + mB), b = u + mA * r / (mA + mB);
    const k0 = ke(mA, vA) + ke(mB, vB), k1 = ke(mA, a) + ke(mB, b);
    return { p, vA: a, vB: b, p2: mA * a + mB * b, k0, k1, lost: k0 - k1 };
  }
  const restitution = (vA, vB, a, b) => (b - a) / (vA - vB);
  /** total momentum p along +x splits: A leaves at a° above, B at b° below the axis → the two momenta */
  function split2d(p, a, b) { const s = Math.sin((a + b) * RAD); return { pA: p * Math.sin(b * RAD) / s, pB: p * Math.sin(a * RAD) / s }; }

  // ---------- 1-10 / 1-11 · circular motion ----------
  /** uniform circular motion from r (m) and period T (s) or angular speed w (rad/s) */
  function circle({ r, T, w, m = 1 }) { w = w || 2 * Math.PI / T; const v = w * r, a = w * w * r; return { w, T: 2 * Math.PI / w, f: w / (2 * Math.PI), v, a, F: m * a }; }
  /** ball on a spring (k, natural length L0) turning at w: kx = m(L0 + x)w² */
  const springSpin = (m, k, L0, w) => m * L0 * w * w / (k - m * w * w);
  /** vertical circle on a string, `deg` from the top; vt = speed at the top; energy is conserved */
  function vcircle({ m, r, vt, deg = 0, g = G }) { const c = Math.cos(deg * RAD), v2 = vt * vt + 2 * g * r * (1 - c); return { v: Math.sqrt(v2), T: m * v2 / r - m * g * c, vmin: Math.sqrt(g * r) }; }
  /** conical pendulum: length l, angle deg with the vertical */
  function conical({ m, l, deg, g = G }) { const s = Math.sin(deg * RAD), c = Math.cos(deg * RAD), r = l * s, v = Math.sqrt(g * r * s / c); return { r, T: m * g / c, F: m * g * s / c, v, P: 2 * Math.PI * Math.sqrt(l * c / g) }; }

  // ---------- 1-12 · gravitation and orbits (SI units) ----------
  const GC = 6.67e-11, EARTH = { M: 5.97e24, R: 6.37e6, day: 8.62e4 }, DAY = 86400;   // day = one turn of the Earth (p. 77)
  const gravity = (m1, m2, r) => GC * m1 * m2 / (r * r);
  const field = (Mc, r) => GC * Mc / (r * r);                                       // N/kg at r from the centre
  const orbitV = (Mc, r) => Math.sqrt(GC * Mc / r);
  const orbitT = (Mc, r) => 2 * Math.PI * Math.sqrt(r ** 3 / (GC * Mc));
  const orbitR = (Mc, T) => Math.cbrt(GC * Mc * T * T / (4 * Math.PI ** 2));
  const centralMass = (r, T) => 4 * Math.PI ** 2 * r ** 3 / (GC * T * T);
  /** ellipse with semi-major axis 1, sun at the origin, nearest point on −x; m = mean anomaly in degrees from the nearest point */
  function ellipse(e, m) {
    const q = m * RAD; let E = q; for (let i = 0; i < 30; i++) E -= (E - e * Math.sin(E) - q) / (1 - e * Math.cos(E));
    const b = Math.sqrt(1 - e * e), r = 1 - e * Math.cos(E), k = 1 / r;             // speed unit: sqrt(GM/a)
    return { x: -(Math.cos(E) - e), y: b * Math.sin(E), r, v: Math.sqrt(2 / r - 1), vx: Math.sin(E) * k, vy: b * Math.cos(E) * k };
  }

  // ---------- number formatting for read-outs ----------
  /** 6.03e-8 → "6.0 × 10⁻⁸ N" */
  function sci(v, unit, dp = 1) { let [a, b] = v.toExponential(dp).split('e'); b = String(+b).replace(/[-\d]/g, c => c === '-' ? '⁻' : '⁰¹²³⁴⁵⁶⁷⁸⁹'[c]); return `${a} × 10${b}${unit ? ' ' + unit : ''}`; }
  /** Round to `sig` significant figures and drop trailing zeros only when asked. */
  function round(v, dp = 2) { const k = 10 ** dp; return Math.round(v * k) / k; }
  function fmt(v, unit, dp = 1) {
    if (!isFinite(v)) return '∞' + (unit ? ' ' + unit : '');
    const s = (Math.abs(v) < 1e-9 ? 0 : v).toFixed(dp).replace('-', '−');
    return unit ? `${s} ${unit}` : s;
  }

  // ---------- simple harmonic motion (chapter 2) ----------
  /** mass m on a spring k, amplitude A: x = A sin(ωt + φ) (φ in radians; π/2 = released at +A) */
  function shm({ m, k, A = 0, phi = 0 }) {
    const w = Math.sqrt(k / m), T = 2 * Math.PI / w, E = .5 * k * A * A;
    return { w, T, f: 1 / T, vmax: A * w, amax: A * w * w, E,
      at(t) { const x = A * Math.sin(w * t + phi), v = A * w * Math.cos(w * t + phi); return { x, v, a: -w * w * x, F: -k * x, pe: .5 * k * x * x, ke: .5 * m * v * v }; },
      speed: x => w * Math.sqrt(Math.max(0, A * A - x * x)) };
  }
  /** hanging mass: static extension x0 = mg/k; the period is the same as on a table */
  const hang = (m, k, g = G) => ({ x0: m * g / k, ...shm({ m, k, A: m * g / k }) });
  const springK = (m, x0, g = G) => m * g / x0;
  /** free length L (m) of a clamped ruler with a small mass at the tip: stiffness ∝ 1/L³, so T ∝ L^1.5. c = T at 0.20 m */
  const rulerT = (L, c = .32) => c * (L / .2) ** 1.5;

  // ---------- simple pendulum (2-3) and sine waves (2-4) ----------
  /** T = small-angle period; Tx = the true period released from deg (arithmetic-geometric mean) */
  function pendulum({ L, g = G, deg = 5 }) {
    const T = 2 * Math.PI * Math.sqrt(L / g); let a = 1, b = Math.cos(deg * RAD / 2); while (Math.abs(a - b) > 1e-12) [a, b] = [(a + b) / 2, Math.sqrt(a * b)];
    return { T, Tx: T / a, w: 2 * Math.PI / T, k: m => m * g / L };
  }
  const gFrom = (L, T) => 4 * Math.PI ** 2 * L / (T * T), pendL = (T, g = G) => g * T * T / (4 * Math.PI ** 2);
  /** wave moving in +x: y = A sin(2π(x/λ − t/T) + phi). Give v with f (or lam with f) */
  function wave({ A = 1, f, v, lam, phi = 0 }) {
    if (lam == null) lam = v / f; else if (v == null) v = f * lam; else if (f == null) f = v / lam;
    return { A, f, v, lam, T: 1 / f, y: (x, t) => A * Math.sin(2 * Math.PI * (x / lam - t * f) + phi) };
  }
  /** earthquake at distance d (km): arrival times of the P and S waves and the gap between them */
  const quake = (d, vp = 6, vs = 3.5) => ({ tp: d / vp, ts: d / vs, gap: d / vs - d / vp });

  // ---------- interference and standing waves (2-5), refraction (2-6) ----------
  /** two coherent sources: path difference, how many half wavelengths, the kind, and the amplitude for sources of amplitude A */
  function paths(d1, d2, lam, anti = false, A = 1, tol = .06) {
    const dd = Math.abs(d1 - d2), half = dd / (lam / 2), r = Math.round(half), exact = Math.abs(half - r) < tol, con = (r % 2 === 0) !== anti, c = Math.cos(Math.PI * dd / lam), s = Math.sin(Math.PI * dd / lam);
    return { dd, half, kind: exact ? (con ? 'con' : 'des') : 'mid', amp: 2 * A * Math.abs(anti ? s : c) };
  }
  /** nodal lines that cross the segment between two sources d apart (points at the sources themselves are not counted) */
  function nodalLines(d, lam, anti = false) { let n = 0; for (let k = -200; k <= 200; k++) if (Math.abs((anti ? k : k + .5) * lam) < d - 1e-9) n++; return n; }
  /** standing wave number n on a string fixed at both ends */
  const standing = (n, L, v) => ({ lam: 2 * L / n, f: n * v / (2 * L), nodes: n + 1, antinodes: n });
  /** refraction at a boundary, angles in degrees from the normal; t2 is null when the wave cannot pass */
  function refract({ t1, v1, v2, f = 1 }) { const s = Math.sin(t1 * RAD) * v2 / v1; return { n: v1 / v2, t2: s > 1 ? null : Math.asin(s) * DEG, l1: v1 / f, l2: v2 / f }; }

  // ---------- sound: Quincke tube (2-7) and the Doppler effect (2-8) ----------
  /** slide pulled out by x: path difference 2x and the loudness (0…1) at the outlet */
  const quincke = (x, f, v = 340) => ({ dd: 2 * x, lam: v / f, first: v / f / 4, loud: Math.abs(Math.cos(2 * Math.PI * x * f / v)) });
  /** observed frequency. vs > 0: the source moves towards the observer · vo > 0: the observer moves towards the source */
  const doppler = ({ fs, vs = 0, vo = 0, v = 340 }) => fs * (v + vo) / (v - vs);
  /** speed along the line of sight from the fractional shift of a spectral line (v much less than c) */
  const redshift = (z, c = 3e8) => z * c;

  // ---------- light: refraction and total internal reflection (2-9), thin lenses (2-10) ----------
  /** light from n1 to n2, angles in degrees from the normal. t2 = null means total internal reflection; R = reflected fraction (unpolarised) */
  function light({ n1, n2, t1 }) {
    const a = t1 * RAD, s = n1 * Math.sin(a) / n2; if (s > 1 + 1e-12) return { t2: null, R: 1, s }; const b = Math.asin(Math.min(1, s)), ca = Math.cos(a), cb = Math.cos(b);
    const rs = (n1 * ca - n2 * cb) / (n1 * ca + n2 * cb), rp = (n1 * cb - n2 * ca) / (n1 * cb + n2 * ca); return { t2: b * DEG, R: (rs * rs + rp * rp) / 2, s };
  }
  /** critical angle in degrees, or null when light goes into the denser medium */
  const critical = (n1, n2 = 1) => n1 > n2 ? Math.asin(n2 / n1) * DEG : null;
  /** smallest radius of a disc that hides a lamp at depth h under a medium of index n */
  const disc = (h, n) => h / Math.sqrt(n * n - 1);
  /** thin lens: a and f positive, kind 'convex' or 'concave'. b > 0 real, b < 0 virtual, b = Infinity at the focus */
  function lens({ a, f, kind = 'convex' }) { const q = (kind === 'convex' ? 1 : -1) / f - 1 / a, b = Math.abs(q) < 1e-12 ? Infinity : 1 / q; return { b, M: Math.abs(b / a), real: b > 0 && b !== Infinity }; }

  // ---------- Young's double slit (2-11), lengths in metres ----------
  /** distance between neighbouring bright fringes; n = refractive index between the slits and the screen */
  const fringe = ({ lam, d, D, n = 1 }) => lam * D / (n * d);
  /** at a distance x from the centre: path difference, the same in wavelengths, and the brightness 0…1 (w = width of one slit, 0 = ignore it) */
  function slits({ x, lam, d, D, n = 1, w = 0 }) { const delta = d * x / D, k = delta * n / lam, b = Math.PI * w * x * n / (lam * D), e = Math.abs(b) < 1e-9 ? 1 : (Math.sin(b) / b) ** 2; return { delta, k, I: Math.cos(Math.PI * k) ** 2 * e, one: e / 4 }; }

  const api = { RAD, DEG, vec, polar, add, sub, scale, mag, angle, angleFromY, resolve, relative, compass, river, rain, G, projectile, fallTime, fallHeight, moment, momentArm, rodMoment, cables, lift, efficiency, impulse, avgForce, ke, collide, restitution, split2d, circle, springSpin, vcircle, conical, GC, EARTH, DAY, gravity, field, orbitV, orbitT, orbitR, centralMass, ellipse, shm, hang, springK, rulerT, pendulum, gFrom, pendL, wave, quake, paths, nodalLines, standing, refract, quincke, doppler, redshift, light, critical, disc, lens, fringe, slits, sci, round, fmt };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.ComntMech = api;
})(typeof window !== 'undefined' ? window : globalThis);
