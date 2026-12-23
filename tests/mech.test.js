/* Every number the lessons show is checked here against the book's answer.
 * Run: node tests/mech.test.js   (book = الفيزياء، البكالوريا المصرية، الصف 11، الجزء الأول) */
const M = require('../labs/mech-engine.js');
let fail = 0, n = 0;
function eq(label, got, want, tol = 0.01) {
  n++;
  const ok = Math.abs(got - want) <= tol * Math.max(1, Math.abs(want));
  if (!ok) fail++;
  console.log(`${ok ? '  ok ' : 'FAIL '} ${label}: ${+got.toFixed(4)} (expected ${want})`);
}
const same = (label, got, want) => { n++; const ok = got === want; if (!ok) fail++; console.log(`${ok ? '  ok ' : 'FAIL '} ${label}: ${got} (expected ${want})`); };

console.log('— 1-1 · velocity vectors & relative velocity (p. 2–7)');
// p.5 worked example: boat 4.0 m/s straight across a 3.0 m/s river
let r = M.river({ boat: 4.0, current: 3.0, width: 60 });
eq('p5 example: speed relative to the bank (m/s)', r.speed, 5.0);
eq('p5 example: algebraic sum would be (m/s)', 4.0 + 3.0, 7.0);
// p.5 quick application: plane at 60 m/s, 30° above horizontal, height after 5.0 s
eq('p5 quick: vertical component (m/s)', M.resolve(60, 30).vy, 30);
eq('p5 quick: height gained in 5.0 s (m)', M.resolve(60, 30).vy * 5.0, 150);
// p.6 try yourself: rain looks 30° from vertical to a metro rider at 5.0 m/s → rain speed
eq('p6 try yourself: rain speed (m/s)', 5.0 / Math.tan(30 * M.RAD), 8.66);
const rr = M.rain({ rain: 5.0 / Math.tan(30 * M.RAD), vehicle: 5.0 });
eq('  check: rain seen at (deg from vertical)', rr.angleFromVertical, 30);
// p.6 حاول (a): 6.0 m/s boat, 3.0 m/s river, 60 m wide; fig 9.1.1: the boat moves straight across
r = M.river({ boat: 6.0, current: 3.0, heading: -30, width: 60 });           // bow tilted 30° upstream of "across"
eq('p6 حاول a(i): drift with bow 60° to the bank (m)', r.drift, 0, 0.001);
eq('p6 حاول a(i): bow angle with the bank (deg)', 90 + M.river({ boat: 6, current: 3 }).upstreamForZeroDrift, 60);
eq('p6 حاول a(ii): crossing time (s)', r.t, 11.5);
// same boat if the bow points straight across (the wording of the question)
r = M.river({ boat: 6.0, current: 3.0, width: 60 });
eq('  bow straight across: time (s)', r.t, 10);
eq('  bow straight across: speed (m/s)', r.speed, 6.71);
eq('  bow straight across: path angle with the bank (deg)', r.angleWithBank, 63.4);
// p.6 حاول (b): cyclist 5.0 m/s west feels a 5.0 m/s wind from the north → the real wind
const bike = M.vec(-5, 0), felt = M.vec(0, -5);                               // felt wind blows toward the south
const wind = M.add(felt, bike);                                                // v_wind = v_wind,bike + v_bike
eq('p6 حاول b: wind speed (m/s)', M.mag(wind), 7.07);
same('p6 حاول b: wind blows toward', M.compass(wind), 'south-west');
// p.6 landing: 220 km/h airspeed, 40 km/h crosswind
eq('p6 landing: crab angle (deg)', Math.asin(40 / 220) * M.DEG, 10.5);
eq('p6 landing: speed along the runway (km/h)', Math.sqrt(220 ** 2 - 40 ** 2), 216);
// p.7 تمرين
eq('p7 a: 2.0 m/s boat, 1.5 m/s river (m/s)', M.river({ boat: 2.0, current: 1.5 }).speed, 2.5);
eq('p7 b: plane 50 m/s at 30°, height in 10 s (m)', M.resolve(50, 30).vy * 10, 250);
eq('p7 c(i): rain at 45° from train at 10 m/s → rain speed (m/s)', 10 / Math.tan(45 * M.RAD), 10);
eq('p7 c(ii): rain at 60° → train B speed (m/s)', 10 * Math.tan(60 * M.RAD), 17.3);
const vBA = M.relative(M.vec(0, 20), M.vec(20, 0));
eq('p7 d: speed of B relative to A (m/s)', M.mag(vBA), 28.3);
same('p7 d: direction of B relative to A', M.compass(vBA), 'north-west');
eq('l11 example: the trap (cos) gives horizontal distance (m)', M.resolve(60, 30).vx * 5, 260);
eq('l11 quiz: 50 m/s at 30°, horizontal in 10 s (m)', M.resolve(50, 30).vx * 10, 433);
eq('l11 quiz: rain seen from the 10 m/s train (m/s)', M.rain({ rain: 10, vehicle: 10 }).speedSeen, 14.1);
eq('l11 quiz: x-component of 10 m/s at 60° (m/s)', M.resolve(10, 60).vx, 5.0);
eq('l11 quiz: y-component of 10 m/s at 60° (m/s)', M.resolve(10, 60).vy, 8.66);
eq('p7 exam-style: swimmer 0.9 m/s across a 1.2 m/s river (m/s)', M.river({ boat: 0.9, current: 1.2 }).speed, 1.5);

console.log('— 1-2 · horizontal projectiles (p. 8–13), g = 9.8');
const P = M.projectile; let a = P({ v0: 14.7, h: 19.6 });
eq('p11 example (a) t', a.T, 2.0); eq('p11 (b) x', a.range, 29.4); eq('p11 (c) vy', -a.land.vy, 19.6); eq('p11 (c) v', a.land.speed, 24.5);
eq('p11 quick: phone from 4.9 m', M.fallTime(4.9), 1.0);
a = P({ v0: 3, h: M.fallHeight(3) }); eq('p12 (b) h', M.fallHeight(3), 44.1); eq('p12 (b) x', a.range, 9.0);
a = P({ v0: 19.6, h: 58.8 }); eq('p12 (a) t', a.T, 3.464); eq('p12 (a) x', a.range, 67.9); eq('p12 (a) vy', -a.land.vy, 33.9); eq('p12 (a) v', a.land.speed, 39.2);
a = P({ v0: 60, h: 80 }); eq('p12 plane t', a.T, 4.04); eq('p12 plane x (book rounds to 240)', a.range, 242);
a = P({ v0: 9.8, h: 14.7 }); eq('p13 (a) t', a.T, 1.732); eq('p13 (a) x', a.range, 17.0); eq('p13 (a) v', a.land.speed, 19.6); eq('p13 (a) direction', Math.atan2(-a.land.vy, a.vx) * M.DEG, 60);
eq('p13 (b) h', M.fallHeight(2), 19.6); eq('p13 (b) x', 6 * 2, 12);
const tA = M.fallTime(0.40), vA = 0.40 / tA; eq('p13 (c) i', tA, 0.2857, .001); eq('p13 (c) ii', vA, 1.4); eq('p13 (c) tB', 0.80 / vA, 0.571, .002); eq('p13 (c) iii', M.fallHeight(0.80 / vA), 1.6);
eq('p13 rounding too early', 0.40 / 0.3, 1.33);
a = P({ v0: 2, h: 1.25 }); eq('p13 exam-style t', a.T, 0.505, .002); eq('p13 exam-style x', a.range, 1.01);
eq('l12 quiz distractor 0.63', 1.25 / 2, 0.625); eq('l12 quiz distractor 31.6', 6 * 2 + 19.6, 31.6);

console.log('— 1-3 · projectiles at an angle (p. 14–20)');
a = P({ v0: 14, angle: 30 }); eq('p16 quick vx', a.vx, 12.1); eq('p16 quick vy', a.vy0, 7.0);
a = P({ v0: 19.6, angle: 30 }); eq('p18 t top', a.tTop, 1.0); eq('p18 T', a.T, 2.0); eq('p18 R', a.range, 33.948, .001); eq('l13 quiz hmax 30°', a.hMax, 4.9);
a = P({ v0: 19.6, angle: 60 }); eq('p18 try vx', a.vx, 9.8); eq('p18 try v0y', a.vy0, 16.97); eq('p18 try t', a.tTop, 1.73); eq('p18 try h', a.hMax, 14.7); eq('p18 try R', a.range, 33.9); eq('  T at 60°', a.T, 3.46);
eq('  book method with √3 = 1.73: R', 9.8 * 2 * 1.73, 33.9);
a = P({ v0: 39.2, angle: 30 }); eq('p20 (a) i', a.vy0, 19.6); eq('p20 (a) ii', a.at(1.5).vx, 33.9); eq('p20 (a) iii', a.tTop, 2.0); eq('p20 (a) iv', a.range, 135.8);
a = P({ v0: 20, angle: 60 }); eq('p20 (b) i', a.vx, 10); eq('p20 (b) ii', a.at(0.5).vy, 12.4);
a = P({ v0: 19.6, angle: 30, h: 39.2 }); eq('p20 (c) i', a.tTop, 1.0); eq('p20 (c) ii', a.hMax, 44.1); eq('  fall from the top', M.fallTime(44.1), 3.0); eq('p20 (c) iii', a.T, 4.0); eq('p20 (c) iv', a.range, 67.9);
a = P({ v0: 12, angle: 30 }); eq('p20 exam-style vx at top', a.at(a.tTop).speed, 10.4); eq('p20 exam-style T', a.T, 1.22);
eq('p14 kick: v0y', 9.8 * 1.8, 17.6); eq('p14 kick: height', M.fallHeight(1.8), 15.9); eq('p14 kick: vx', 54 / 3.6, 15);
a = P({ v0: 20, angle: 30 }); eq('l13 quiz vy after 1.5 s', a.at(1.5).vy, -4.7); eq('l13 quiz top', a.tTop, 1.02);
const best = [...Array(17)].map((_, i) => 5 + i * 5).reduce((m, d) => P({ v0: 19.6, angle: d }).range > P({ v0: 19.6, angle: m }).range ? d : m); eq('45° goes farthest', best, 45);
eq('lab: 3.0 s reachable (29.4 m/s, 30°)', P({ v0: 29.4, angle: 30 }).T, 3.0); eq('lab: 60 m target (20 m/s from 44.1 m)', P({ v0: 20, h: 44.1 }).range, 60);

console.log('— 1-4 · moment of a force (p. 21–26), counter-clockwise = +');
const mo = (rx, ry, F, deg) => M.moment(M.vec(rx, ry), M.polar(F, deg)), s17 = 1.7 / 2;   // the book uses √3 ≈ 1.7 on p.24
eq('p24 example A (book √3 ≈ 1.7: 13.6 ≈ 14)', 4 * 4 * s17, 13.6); eq('p24 example A exact', mo(4, 0, 4, 60), 13.86); eq('p24 example B (book)', -4 * 3 * s17, -10.2); eq('p24 example B exact', mo(-3, 0, 4, 60), -10.39);
eq('p24 arms: dA', M.momentArm(M.vec(4, 0), M.polar(4, 60)), 3.46); eq('p24 arms: dB', M.momentArm(M.vec(-3, 0), M.polar(4, 60)), 2.60);
eq('p24 quick', 5 * .4, 2.0); eq('p24 try C', mo(-2, 0, 4, 60), -6.93);
eq('p25 a', mo(.2, 0, 3, 90), 0.60); const r45 = M.polar(.3, 45); eq('p25 b', mo(r45.x, r45.y, 4, 90), 0.849); eq('p25 b arm', M.momentArm(r45, M.polar(4, 90)), 0.212);
const r30 = M.polar(.4, -30); eq('p25 c', mo(r30.x, r30.y, 2, 180), -0.40); eq('p25 c arm', M.momentArm(r30, M.polar(2, 180)), 0.20);
const rd = M.polar(.2, -30); eq('p25 d', mo(rd.x, rd.y, 4, -90), -0.693);
eq('p26 a i', mo(4, 0, 4, 120), 13.86); eq('p26 a ii', mo(-3, 0, 4, 120), -10.39); const rc = M.scale(M.polar(2, -60), -1); eq('p26 a iii', mo(rc.x, rc.y, 4, 120), 0);
eq('p26 b i', mo(.2, 0, 15, 90), 3.0); eq('p26 b ii', mo(.4, 0, 30, -135), -8.49); eq('p26 b iii', mo(.6, 0, 40, 150), 12); eq('p26 b iv', mo(.2, 0, 15, 180), 0);
eq('p26 exam-style', M.rodMoment({ F: 6, L: .5, deg: 30 }).M, 1.5);
eq('ruler: 3 coins at 5 = 1 coin at 15', 3 * 5, 1 * 15); eq('lab: +5.0 N m needs at least 10 N', M.rodMoment({ F: 10, L: .5, deg: 90 }).M, 5);
eq('l14 wrench 60 N m: 0.30 m', 60 / .3, 200); eq('l14 wrench 60 N m: 0.60 m', 60 / .6, 100);

console.log('— 1-5 · equilibrium of forces (p. 27–32)');
let q = M.cables(6 * 9.8, 30, 30); eq('p30 example W', 6 * 9.8, 58.8); eq('p30 example T', q.T1, 58.8); eq('  one vertical part', q.v1.y, 29.4); eq('  one horizontal part', q.v2.x, 50.9);
eq('p29 quick: vertical part of each', M.cables(49, 40, 40).v1.y, 24.5);
eq('p30 try 50°', M.cables(58.8, 50, 50).T1, 38.4);
q = M.cables(196, 30, 60); eq('p30 (a) 30° cable', q.T1, 98); eq('p30 (a) 60° cable', q.T2, 169.7); eq('  ΣFx', q.v1.x + q.v2.x, 0); eq('  ΣFy', q.v1.y + q.v2.y, 196);
eq('p30 (b)', M.cables(49, 40, 40).T1, 38.1); eq('p30 (c) spring', 200 * .15, 30);
q = M.cables(78.4, 30, 55); eq('p32 (a) 30° cable', q.T1, 45.14, .001); eq('p32 (a) 55° cable', q.T2, 68.16, .001);
eq('p32 (b) T', 29.4 / Math.cos(25 * M.RAD), 32.44, .001); eq('p32 (b) P', 29.4 * Math.tan(25 * M.RAD), 13.71, .001);
const Fs = 14.7 / (2 * Math.cos(40 * M.RAD)); eq('p32 (c) i', Fs, 9.59, .001); eq('p32 (c) ii', Fs / 60, 0.16, .001);
eq('p32 exam-style', M.cables(58.8, 40, 40).T1, 45.74, .001);
eq('bottle lab: T = W at 60° from the vertical', 9.8 / (2 * Math.cos(60 * M.RAD)), 9.8);
eq('sag 5°: T for W = 200 N', 200 / (2 * Math.sin(5 * M.RAD)), 1147); eq('sag 2°', 200 / (2 * Math.sin(2 * M.RAD)), 2865);

eq('l15 ex2: T2/T1', Math.cos(30 * M.RAD) / Math.cos(60 * M.RAD), 1.73); eq('l15 challenge ratio', Math.cos(55 * M.RAD) / Math.cos(30 * M.RAD), 0.6623, .0002);
eq('l15 quiz distractor cos', 58.8 / (2 * Math.cos(40 * M.RAD)), 38.38, .001); eq('l15 quiz distractor sin', 14.7 / (2 * Math.sin(40 * M.RAD)), 11.43, .001); eq('l15 quiz distractor no angle', 7.35 / 60, 0.1225);
eq('l14 quiz distractor cos', 6 * .5 * Math.cos(30 * M.RAD), 2.6);

console.log(fail ? `\n${fail} of ${n} FAILED` : `\nALL PASS (${n})`);
process.exit(fail ? 1 : 0);
