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

console.log('— 1-6 · power and efficiency (p. 33–39)');
let L6 = M.lift({ m: 500, h: 6, t: 12 }); eq('p37 (a) W', L6.W, 2.94e4); eq('p37 (b) P', L6.P, 2450); eq('p37 (c) v', L6.v, .5); eq('p37 (c) Fv', L6.Pfv, 2450);
eq('p35 quick Fv', 7840 * 2.5, 19600); L6 = M.lift({ m: 400, h: 9, t: 15 }); eq('p37 try P', L6.P, 2352); eq('p37 try Fv', L6.Pfv, 2352); eq('p37 try v', L6.v, .6);
eq('p37 pump', M.efficiency(1500, 2000), .75); eq('p37 heater', M.efficiency(2040, 2400), .85); eq('p37 lamp', M.efficiency(25, 100), .25);
L6 = M.lift({ m: 1500, h: 18, t: 30 }); eq('p39 1a', L6.W, 2.646e5); eq('p39 1b', L6.P, 8820); eq('p39 1c', L6.v, .6);
eq('p39 2a', M.lift({ m: 600, h: 9, t: 24 }).W, 52920); eq('p39 2b A', M.lift({ m: 600, h: 9, t: 24 }).P, 2205); eq('p39 2b B', M.lift({ m: 600, h: 9, t: 12 }).P, 4410);
eq('p39 3a', 5e4 - 3.5e4, 1.5e4); eq('p39 3b', M.efficiency(3.5e4, 5e4), .7);
L6 = M.lift({ m: 250, h: 6, t: 8 }); eq('p39 4a', L6.P, 1837.5); eq('p39 4b', M.efficiency(L6.P, 2500), .735);
L6 = M.lift({ m: 600, h: 8, t: 16 }); eq('p39 exam W', L6.W, 47040); eq('p39 exam P', L6.P, 2940);
eq('horsepower: 33000 ft lb per min', 33000 * 1.3558179 / 60, 745.7); eq('stairs 60 kg, 3 m, 6 s', M.lift({ m: 60, h: 3, t: 6 }).P, 294);

console.log('— 1-7 · momentum and impulse (p. 40–45)');
let I7 = M.impulse(.06, M.vec(20, 0), M.vec(0, 0)); eq('p43 a', I7.J.x, -1.2); I7 = M.impulse(.06, M.vec(20, 0), M.vec(-20, 0)); eq('p43 b', I7.J.x, -2.4);
I7 = M.impulse(.06, M.vec(20, 0), M.vec(0, 20)); eq('p43 c magnitude', I7.mag, 1.70); eq('p43 c direction', I7.dir, 135);
eq('p43 try', 5 * 2, 10); eq('p44 a vf', 2 + 10 / 4, 4.5);
I7 = M.impulse(.15, M.vec(30, 0), M.polar(30, 120)); eq('p44 b i', I7.mag, 7.79); eq('p44 b direction', I7.dir, 150); eq('p44 b ii', M.avgForce(I7.mag, .02), 389.7);
eq('p45 a J', 2.5 * .4, 1.0); eq('p45 a vf', 1 + 1 / 2, 1.5); eq('p45 b J', .14 * 40, 5.6); eq('p45 b F', M.avgForce(5.6, .02), 280);
eq('p45 c i', M.impulse(.03, M.vec(10, 0), M.vec(0, 0)).mag, .30); eq('p45 c ii', M.impulse(.03, M.vec(10, 0), M.vec(-10, 0)).mag, .60); eq('p45 c iii', M.impulse(.03, M.vec(10, 0), M.vec(0, 10)).mag, .42);
I7 = M.impulse(.4, M.vec(10, 0), M.polar(10, 120)); eq('p45 d', I7.mag, 6.93); eq('p45 d angle', I7.dir, 150);
eq('p45 exam J', .5 * 8, 4.0); eq('p45 exam F', M.avgForce(4, .04), 100);
eq('phone from 1.0 m: speed', Math.sqrt(2 * 9.8), 4.43); eq('phone 0.20 kg: Δp', .2 * Math.sqrt(19.6), .885); eq('  tile 5 ms', M.avgForce(.8854, .005), 177); eq('  bed 100 ms', M.avgForce(.8854, .1), 8.85);

console.log('— 1-8 · conservation of momentum (p. 46–52), right = +');
eq('p48 quick', 3 * 4 - 2 * 6, 0); eq('p49 a', M.collide(1.2, 3, 2.8, -2).vA, -.50);
let S8 = M.split2d(.2 * 2, 90, 30); eq('p49 b vA', S8.pA / .2, 1.155); eq('p49 b vB', S8.pB / .8, .577);
eq('p50 a', (2 * 4 - 3 * 4 - 3 * 2) / 2, -5.0); eq('p50 b', 3 * 10 / 5, 6.0); S8 = M.split2d(4, 45, 45); eq('p50 c vA', S8.pA / 1, 2.83); eq('p50 c vB', S8.pB / 2, 1.41);
eq('p51 exam', M.collide(1.5, 2, .5, 0).vA, 1.5); eq('p51 a', M.collide(2, 3, 1, 0).vA, 2.0); eq('p51 b', (2 * 4.5 + 5 * .4 - 5 * 2.6) / 2, -1.0);
eq('p52 c', 4 * 9 / 3, 12); eq('p52 d with (2/3)m', -(2 / 3) / (1 / 3), -2); S8 = M.split2d(.4, 60, 30); eq('p52 e vA', S8.pA / .2, 1.0); eq('p52 e vB', S8.pB / .6, .577);
S8 = M.split2d(10, 60, 90); eq('p52 f vA', S8.pA / 4, 5.0); eq('p52 f vB', S8.pB / 1, 17.3); eq('l18 trap: sizes do not add', .2 * 1.155 + .8 * .577, .693);
eq('l18 boat: 60 kg at 2.0, boat 120 kg', 60 * 2 / 120, 1.0); eq('l18 boat 300 kg', 120 / 300, .40);

console.log('— 1-9 · momentum and energy (p. 53–58), right = +');
let C9 = M.collide(1, 4, 1.5, 0, .25); eq('p56 vA', C9.vA, 1.0); eq('p56 vB', C9.vB, 2.0); eq('p56 before', C9.k0, 8.0); eq('p56 after', C9.k1, 3.5); eq('p56 lost', C9.lost, 4.5);
eq('p55 quick', M.ke(2, 4), 16); C9 = M.collide(2, 4, 3, 0); eq('p57 v', C9.vA, 1.6); eq('p57 after', C9.k1, 6.4); eq('p57 lost', C9.lost, 9.6);
C9 = M.collide(2, 4, 1, -6, .5); eq('p57 a: A goes LEFT', C9.vA, -1.0); eq('p57 a: B', C9.vB, 4.0); eq('p57 a before', C9.k0, 34); eq('p57 a after', C9.k1, 9); eq('p57 a lost', C9.lost, 25); eq('  as printed Σp after = 6, not 2', 2 * 1 + 1 * 4, 6);
eq('p58 a p before', 2 * 8 + 1 * 2, 18); eq('p58 a p after', 2 * 5 + 1 * 8, 18); eq('p58 a lost', M.ke(2, 8) + M.ke(1, 2) - M.ke(2, 5) - M.ke(1, 8), 9.0); eq('p58 a e', M.restitution(8, 2, 5, 8), .5);
eq('p58 b p', .1 * 3 - .2 * 2, .1 * -1); eq('p58 b lost', M.ke(.1, 3) + M.ke(.2, 2) - M.ke(.1, 1), .80);
C9 = M.collide(1, 4, 1.5, 0); eq('p58 c v', C9.vA, 1.6); eq('p58 c lost', C9.lost, 4.8); C9 = M.collide(.2, 10, .3, -5); eq('p58 d v', C9.vA, 1.0); eq('p58 d before', C9.k0, 13.75); eq('p58 d lost', C9.lost, 13.5);
C9 = M.collide(2, 3, 2, 0, 1); eq('equal masses, elastic: A stops', C9.vA, 0); eq('  B takes its speed', C9.vB, 3); eq('  no loss', C9.lost, 0);

console.log('— 1-10 · uniform circular motion (p. 59–64)');
let O = M.circle({ r: .2, T: .5 }); eq('p62 quick v', O.v, 2.51); eq('p62 x', .25 - .15, .10); eq('p62 a F', 20 * .1, 2.0); eq('p62 b v', Math.sqrt(2 * .25 / .5), 1.0); eq('p62 c a', 1 / .25, 4.0); eq('p62 T', 2 * Math.PI * .25 / 1, 1.57);
O = M.circle({ r: .2, T: 5 / 20 }); eq('p63 try f', O.f, 4.0); eq('p63 try w', O.w, 25.1); eq('p63 try v', O.v, 5.03);
O = M.circle({ r: .4, T: 2 / 10 }); eq('p63 a T', O.T, .20); eq('p63 b w', O.w, 31.4); eq('p63 b v', O.v, 12.6); eq('p63 c a', M.circle({ r: 2, w: 3 }).a, 18);
eq('p63 d i', 60 * .02, 1.2); eq('p63 d ii', Math.sqrt(1.2 * .15 / .08), 1.5); eq('p63 d iii', 1.5 / .15, 10);
O = M.circle({ r: 2, w: 3, m: .5 }); eq('p64 a v', O.v, 6.0); eq('p64 a a', O.a, 18); eq('p64 a F', O.F, 9.0);
O = M.circle({ r: 2, T: 4, m: 3 }); eq('p64 b w', O.w, 1.57); eq('p64 b v', O.v, 3.14); eq('p64 b a', O.a, 4.93); eq('p64 b F', O.F, 14.8); eq('p64 c x', M.springSpin(.5, 30, .1, 6), .15);
eq('l110 quiz: double v → 4F', (2 ** 2), 4);

console.log('— 1-11 · horizontal and vertical circles (p. 65–71)');
eq('p71 exam', .5 * 16 / .8 + .5 * 9.8, 14.9); eq('vmin 0.80 m', M.vcircle({ m: 1, r: .8, vt: 3 }).vmin, 2.8); let vc = M.vcircle({ m: 1, r: 1, vt: Math.sqrt(9.8), deg: 0 }); eq('T = 0 at the top at vmin', vc.T, 0);
vc = M.vcircle({ m: 1, r: 1, vt: Math.sqrt(9.8), deg: 180 }); eq('p70 bottom at vmin: 6 mg', vc.T / 9.8, 6); eq('  v² = 5gr', vc.v ** 2 / 9.8, 5); eq('  side: 3 mg', M.vcircle({ m: 1, r: 1, vt: Math.sqrt(9.8), deg: 90 }).T / 9.8, 3);
eq('l111 ex top: 0.50 kg, 0.80 m, 4.0', M.vcircle({ m: .5, r: .8, vt: 4 }).T, 5.1); eq('l111 ex side', .5 * 16 / .8, 10);
let cp = M.conical({ m: .2, l: .5, deg: 60 }); eq('conical 60° T = 2mg', cp.T, 3.92); eq('  F = mg tan', cp.F, 3.39); eq('  r', cp.r, .433); eq('  v', cp.v, 2.71); eq('  period', cp.P, 1.00); eq('  T sin = mv²/r', cp.T * Math.sin(60 * M.RAD), .2 * cp.v ** 2 / cp.r);
eq('  v = √(g l sin tan)', Math.sqrt(9.8 * .5 * Math.sin(60 * M.RAD) * Math.tan(60 * M.RAD)), cp.v);
eq('p69 bowl r 0.20, 45°', Math.sqrt(9.8 * .2), 1.4); eq('p69 bowl T', 2 * Math.PI * Math.sqrt(.2 / 9.8), .898); eq('p70 ramp h = 3r = 0.60: v', Math.sqrt(2 * 9.8 * (.6 - .4)), 1.98);
eq('p71 b on table: N', .2 * 9.8 - .2 * 9 * .5 * .8, 1.24); const th = 40 * M.RAD, hh = .3; eq('p71 c v = √(gh)', Math.sqrt(9.8 * hh * Math.tan(th) / Math.tan(th)), Math.sqrt(9.8 * hh)); eq('p71 c T', 2 * Math.PI * hh * Math.tan(th) / Math.sqrt(9.8 * hh), 2 * Math.PI * Math.tan(th) * Math.sqrt(hh / 9.8));

console.log('— 1-12 · Kepler and gravitation (p. 72–78)');
[['Io', 4.22, 1.77, 4.17], ['Europa', 6.71, 3.55, 4.17], ['Ganymede', 10.7, 7.15, 4.17], ['Callisto', 18.8, 16.7, 4.20]].forEach(([k, r, T, q]) => eq('p73 ' + k, T * T / (r * 1e8) ** 3 * 1e26, q));
eq('Jupiter mass from Io (1e27 kg)', M.centralMass(4.22e8, 1.77 * M.DAY) / 1e27, 1.90);
eq('p76 a', 1 / 5, .2); eq('p76 b T', Math.sqrt(4 ** 3), 8); eq('p76 c F (1e-8)', M.gravity(60, 60, 3) * 1e8, 2.67);
eq('p77 try a', 1.5 / 2.5, .6); eq('p77 try b', Math.sqrt(16 ** 3), 64); eq('p77 try c (1e-8)', M.gravity(60, 60, 2) * 1e8, 6.0); eq('p77 Sun (1e30)', M.centralMass(1.496e11, 3.156e7) / 1e30, 1.99);
const geo = M.orbitR(M.EARTH.M, M.EARTH.day); eq('p77 geo r (1e7)', geo / 1e7, 4.22); eq('  height', (geo - M.EARTH.R) / 1e7, 3.58); eq('  v (km/s)', M.orbitV(M.EARTH.M, geo) / 1e3, 3.07); eq('  T back', M.orbitT(M.EARTH.M, geo), 8.62e4);
eq('p78 a', 1 / 4, .25); eq('p78 b', Math.sqrt(9 ** 3), 27); eq('p78 c (1e-8)', M.gravity(40, 40, 3) * 1e8, 1.19); eq('p78 d (1e-7)', M.gravity(50, 50, 1) * 1e7, 1.67);
eq('g surface', M.field(M.EARTH.M, M.EARTH.R), 9.81); eq('g at the ISS, 6.8e6 m', M.field(M.EARTH.M, 6.8e6), 8.61); eq('ISS period (min)', M.orbitT(M.EARTH.M, 6.8e6) / 60, 93);
{ const e = 2 / 3, a = M.ellipse(e, 0), b = M.ellipse(e, 180); eq('ellipse r2/r1 = 5', b.r / a.r, 5); eq('  v2/v1 = 1/5', b.v / a.v, .2); [30, 100, 250].forEach(m => { const q = M.ellipse(e, m); eq('  area speed at ' + m, Math.abs(q.x * q.vy - q.y * q.vx), Math.sqrt(1 - e * e)); eq('  speed', Math.hypot(q.vx, q.vy), q.v); }); }
eq('sci', M.sci(6.03e-8, 'N') === '6.0 × 10⁻⁸ N' ? 1 : 0, 1);

// ---------- 2-1 simple harmonic motion (book p.80–85) ----------
{ let q = M.shm({ m: .3, k: 30 }); eq('p.83 ω', q.w, 10); eq('  T', q.T, .63);
  q = M.shm({ m: .2, k: 80 }); eq('p.84 ω', q.w, 20); eq('  T', q.T, .31); eq('  f', q.f, 3.18);
  q = M.shm({ m: .8, k: 20 }); eq('p.84 try ω', q.w, 5); eq('  T', q.T, 1.26);
  eq('p.84 (a) T', 2 * Math.PI / (8 * Math.PI), .25); q = M.shm({ m: .5, k: 2 }); eq('p.84 (b) ω', q.w, 2); eq('  T', q.T, 3.14);
  eq('p.85 (a) T', 2 * Math.PI / (4 * Math.PI), .5); eq('p.85 (b) T', M.shm({ m: .5, k: 50 }).T, .63); eq('p.85 (c) T', M.shm({ m: 7.5, k: 30 }).T, 3.14);
  eq('p.85 exam k = mω²', .2 * 25, 5); eq('  T', 2 * Math.PI / 5, 1.26);
  q = M.shm({ m: .3, k: 30, A: .1, phi: Math.PI / 2 }); [0, .1, .23, .4].forEach(t => { const s = q.at(t); eq('energy constant at ' + t, s.pe + s.ke, q.E, 1e-9); eq('  a = −ω²x', s.a, -100 * s.x, 1e-9); eq('  F = ma', s.F, .3 * s.a, 1e-9); eq('  v from x', q.speed(s.x), Math.abs(s.v), 1e-6); });
  eq('ends: v = 0', q.at(0).v, 0, 1e-9); eq('centre: a = 0', q.at(q.T / 4).a, 0, 1e-9); eq('centre: |v| = Aω', Math.abs(q.at(q.T / 4).v), q.vmax); }
eq('ruler 20 cm', M.rulerT(.2), .32); same('shorter ruler = shorter T', M.rulerT(.12) < M.rulerT(.2), true);
// ---------- 2-2 spring pendulum (book p.86–92) ----------
{ let q = M.shm({ m: .1, k: 40, A: .05 }); eq('p.89 ω', q.w, 20); eq('  vmax', q.vmax, 1); eq('  T/4', q.T / 4, .079);
  q = M.shm({ m: 2, k: 50, A: .8 }); eq('p.89 ex ω', q.w, 5); eq('  T', q.T, 1.256); eq('  vmax', q.vmax, 4); eq('  amax', q.amax, 20); eq('  x0', M.hang(2, 50).x0, .392); eq('  T/4', q.T / 4, .314);
  eq('p.90 try T', M.shm({ m: .2, k: 80 }).T, .31); q = M.shm({ m: 2.4, k: 15 }); eq('p.90 (a) ω', q.w, 2.5); eq('  T', q.T, 2.51);
  q = M.hang(.3, 12); eq('p.90 (b) k = mg/x0', M.springK(.3, q.x0), 12); eq('  v at O = √(g x0)', q.vmax, Math.sqrt(9.8 * q.x0)); eq('  = g√(m/k)', q.vmax, 9.8 * Math.sqrt(.3 / 12));
  eq('p.92 (a) T', M.shm({ m: 1, k: 25 }).T, 1.26); q = M.shm({ m: .8, k: 25, A: .2 }); eq('p.92 (b) k = 25: T', q.T, 1.12); eq('  v', q.vmax, 1.12); eq('  a', q.amax, 6.25);
  q = M.shm({ m: .02, k: 9.8, A: .02 }); eq('p.92 (c) ω', q.w, 22.1); eq('  T', q.T, .284); eq('  vmax', q.vmax, .443);
  const k = M.springK(.2, .049); eq('p.92 exam k', k, 40); eq('  T', M.shm({ m: .2, k }).T, .444);
  q = M.hang(.3, 12); eq('p.92 (e) v = d√(g/x0)', M.shm({ m: .3, k: 12, A: .1 }).vmax, .1 * Math.sqrt(9.8 / q.x0));
  eq('g does not change T', M.hang(.3, 12, 1.6).T, M.hang(.3, 12).T); eq('g changes x0', M.hang(.3, 12, 1.6).x0, .04); }

// ---------- 2-3 simple pendulum (book p.93–98) ----------
{ const T = L => M.pendulum({ L }).T; eq('p.96 L = 1.8', T(1.8), 2.69); eq('p.97 half the period: L', M.pendL(T(1.8) / 2), .45); eq('p.97 (a) 0.36 m', T(.36), 1.2); eq('p.97 L/4 halves T', T(.5) / T(2), .5);
  eq('p.97 Alexandria 15 m', T(15), 7.77); eq('  times the swing', T(15) / T(1.8), 2.89); eq('p.98 (a) 5.0 m', T(5), 4.49); eq('p.98 (b) 7.2 m', T(7.2), 5.39); eq('p.98 (c ii) doubled L', T(2) / T(1), Math.SQRT2); eq('p.98 exam 2.0 m', T(2), 2.84);
  eq('g back from T', M.gFrom(1.8, T(1.8)), 9.8); eq('effective k', M.pendulum({ L: 2 }).k(.5), 2.45); eq('T from m and k = mg/L', M.shm({ m: .5, k: 2.45 }).T, T(2));
  const x = d => { const p = M.pendulum({ L: 1, deg: d }); return p.Tx / p.T; }; eq('10° error < 0.2 %', x(10), 1.0019, 1e-3); eq('60° is 7 % longer', x(60), 1.073, 1e-3); same('13° is the last angle under 1 %', [13, 14].map(d => d * M.RAD / Math.sin(d * M.RAD) - 1 < .01).join(), 'true,false'); }
// ---------- 2-4 sine waves (book p.99–106) ----------
{ let w = M.wave({ A: 1, lam: 4, f: 1 / .48, phi: Math.PI }); eq('p.103 y–x at 1.0 m', w.y(1, 0), -1); eq('  y–x at 3.0 m', w.y(3, 0), 1); eq('  y–t at x = 3: 0.12 s', w.y(3, .12), 0, 1e-9); eq('  0.24 s', w.y(3, .24), -1); eq('  v', w.v, 8.33);
  w = M.wave({ A: 1.5, lam: 2, f: 2.5, phi: Math.PI }); eq('p.104 (c) y–t at x = 2 starts up', w.y(2, .1), 1.5); eq('  v', w.v, 5); eq('p.104 (a)', 1 / 2, .5); eq('p.104 (b)', M.wave({ lam: 2, f: 3 }).v, 6);
  w = M.wave({ A: .2, lam: 1.6, v: 4, phi: Math.PI / 2 }); eq('p.104 (d) shift', 4 * .5, 2); eq('  crest from 0 to 2.0 m', w.y(2, .5), .2); eq('  T', w.T, .4);
  eq('p.106 (a)', 1 / .1, 10); eq('p.106 (b)', 1 / 4, .25); eq('p.106 (c)', M.wave({ lam: 3, f: 1 / .2 }).v, 15); eq('p.106 (d)', M.wave({ lam: 1.5, f: 4 }).v, 6);
  w = M.wave({ A: 3, lam: 4, f: 5, phi: Math.PI }); eq('p.106 (e) y–t at x = 2 starts down', w.y(2, .05), -3); eq('  v', w.v, 20); w = M.wave({ A: 2, lam: 4, v: 1 }); eq('p.106 (f) crest from 1 to 2 m', w.y(2, 1), 2); eq('p.106 exam v', .6 / .2, 3); eq('quake gap 300 km', M.quake(300).gap, 35.7); }

// ---------- 2-5 interference and standing waves (book p.107–113) ----------
{ const P = M.paths, D = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]); let q;
  q = P(5, 1, 4, false, .3); eq('p.111 A kind', q.kind === 'con' ? 1 : 0, 1); eq('p.111 A', q.amp, .6); q = P(2, 8, 4, false, .3); eq('p.111 B', q.amp, 0, 1e-9); eq('p.111 C', P(8, 10, 4, false, .3).amp, 0, 1e-9); eq('p.111 D', P(5, 5, 4, false, .3).amp, .6); eq('p.111 D antiphase', P(5, 5, 4, true, .3).amp, 0, 1e-9); eq('p.111 S2C', D([0, 6], [8, 0]), 10); eq('p.111 D is the midpoint', D([4, 3], [0, 0]), 5);
  eq('p.111 3 bright points between', [...Array(59)].filter((_, i) => { const a = (i + 1) / 10; return Math.abs(P(a, 6 - a, 4).half % 2) < 1e-6; }).length, 3);
  eq('p.111 try half waves', P(28, 37, 6).half, 3); eq('  in phase', P(28, 37, 6, false, .5).amp, 0, 1e-9); eq('  antiphase', P(28, 37, 6, true, .5).amp, 1);
  eq('p.111 (a) lines', M.nodalLines(9, 3), 6); eq('p.112 (b)', P(30, 37.5, 5, true, 1).amp, 2); eq('p.113 (a) lines', M.nodalLines(8, 2), 8);
  eq('p.113 (b) P', P(10, 14, 4, false, .3).amp, .6); eq('p.113 (b) R', P(9, 15, 4, false, .3).amp, 0, 1e-9); eq('p.113 (c)', P(20, 35, 6, true, .4).amp, .8); eq('  half waves', P(20, 35, 6).half, 5);
  eq('antiphase centre line', M.nodalLines(8, 2, true), 7); eq('string n = 1', M.standing(1, .6, 60).f, 50); eq('  n = 3 nodes', M.standing(3, .6, 60).nodes, 4); eq('  n = 2 λ', M.standing(2, .6, 60).lam, .6); }
// ---------- 2-6 refraction (book p.114–120) ----------
{ let r = M.refract({ t1: 45, v1: 70, v2: 70 / Math.SQRT2, f: 50 }); eq('p.117 θ₂', r.t2, 30); eq('  n', r.n, 1.41); eq('  λ₁', r.l1, 1.4); eq('  λ₂', r.l2, .99);
  r = M.refract({ t1: 45, v1: 60, v2: 60 / (Math.SQRT2 / Math.sqrt(3)), f: 5 }); eq('p.118 45→60', r.t2, 60); eq('  n', r.n, .816); eq('  v₂ (exact)', 60 / r.n, 73.5);
  r = M.refract({ t1: 60, v1: 30, v2: 30 / Math.sqrt(3), f: 4 }); eq('p.118 60→30', r.t2, 30); eq('  λ₁', r.l1, 7.5); eq('  λ₂', r.l2, 4.33); eq('  book value with 1.7', 7.5 / 1.7, 4.41);
  r = M.refract({ t1: 30, v1: 35, v2: 35 * Math.SQRT2, f: 50 }); eq('p.120 (a) θ₂', r.t2, 45); eq('  v₂', 35 * 1.4, 49); eq('  λ₂', r.l2, .99);
  r = M.refract({ t1: 45, v1: 2, v2: Math.SQRT2, f: 5 }); eq('p.120 (b) θ₂', r.t2, 30); eq('  λ₁', r.l1, .4); eq('  λ₂', r.l2, .283);
  r = M.refract({ t1: 30, v1: 10, v2: 10 * Math.sqrt(3), f: 5 }); eq('p.120 (c) θ₂', r.t2, 60); eq('  λ₂', r.l2, 3.46); eq('p.120 exam n', Math.sin(Math.PI / 3) / Math.sin(Math.PI / 4), 1.22);
  eq('cannot pass', M.refract({ t1: 60, v1: 30, v2: 60 }).t2 === null ? 1 : 0, 1); }

// ---------- 2-7 interference of sound (book p.121–127) ----------
{ const q = (x) => 340 / (4 * x); eq('p.124 f', q(.085), 1000); eq('p.125 try', q(.05), 1700); eq('p.127 (b)', q(.17), 500); eq('p.127 (c)', q(.1), 850); eq('  doubled f: x', M.quincke(0, 1700).first, .05); eq('  silent at the first minimum', M.quincke(.085, 1000).loud, 0, 1e-9); eq('  loud when pushed in', M.quincke(0, 1000).loud, 1);
  eq('p.125 quick, half waves', M.paths(0, .51, .34).half, 3); const AQ = Math.hypot(3, 4), BQ = 4; eq('p.125 (a) AQ − BQ', AQ - BQ, 1); eq('  antiphase: P silent', M.paths(4.272, 4.272, 2, true).amp, 0, 1e-9); eq('  antiphase: Q loudest', M.paths(AQ, BQ, 2, true).amp, 2); eq('p.126 (a) λ', 340 / 170, 2); eq('  in phase: Q silent', M.paths(AQ, BQ, 2).amp, 0, 1e-9);
  const x1 = (a, d = .5, D = 2) => a * Math.sqrt(1 + D * D / (d * d / 4 - a * a)); eq('p.122 quiet spots 1700 Hz', 2 * x1(.05), .82, .01); eq('  3400 Hz', 2 * x1(.025), .405, .01); }
// ---------- 2-8 Doppler (book p.128–134) ----------
{ const d = (fs, vs, vo) => M.doppler({ fs, vs, vo }); eq('p.131 (a) approaching', d(720, 20, 0), 765); eq('  receding', d(720, -20, 0), 680); eq('p.131 (b) before', d(660, 34, 17), 770); eq('  after', d(660, -34, -17), 570); eq('p.131 galaxy', M.redshift(.003), 9e5); eq('p.132 galaxy', M.redshift(4e-4), 1.2e5);
  eq('p.132 (a) ii', d(640, -20, 0), 604.4, .1); eq('  iii', d(850, 0, 34), 935); eq('  iv', d(510, 0, -20), 480); eq('p.132 (b) before', d(720, 20, 20), 810); eq('  after', d(720, -20, -20), 640); eq('p.132 (c) ratio 800/600', d(1, 340 / 7, 0) / d(1, -340 / 7, 0), 4 / 3);
  eq('p.132 (d) i', d(640, 20, -10), 660); eq('  ii', d(660, 10, 20), 720); eq('  iii', d(720, -20, -10), 660); eq('  iv', d(500, -20, 20), 500);
  eq('p.134 (a) i', d(800, 20, 0), 850); eq('  ii', d(720, -20, 0), 680); eq('  iii', d(510, 0, 20), 540); eq('  iv', d(850, 0, -34), 765); eq('p.134 (b) after', d(576, -20, -10), 528); eq('  before', d(576, 20, 10), 630); eq('p.134 (c) near', d(864, 20, 0), 918); eq('  away', d(864, -20, 0), 816);
  eq('p.134 (d) i', d(640, 30, -10), 681.3, .1); eq('  ii', d(960, 20, 10), 1050); eq('  iii', d(288, -20, -10), 264); eq('  iv', d(700, -10, 30), 740); }

// ---------- 2-9 light, total internal reflection (book p.135–141) ----------
{ const L = M.light, r2 = Math.SQRT2; eq('p.138 v', 3 / 1.5, 2); eq('  λ', 6 / 1.5, 4); eq('p.138 sin θc', Math.sin(M.critical(r2) * Math.PI / 180), .71, .005); eq('  θc', M.critical(r2), 45); eq('p.136 water 30°', L({ n1: 1.333, n2: 1, t1: 30 }).t2, 41.8, .05); eq('  water θc', M.critical(4 / 3), 48.6, .05); eq('  60° stays inside', L({ n1: 1.33, n2: 1, t1: 60 }).t2 === null ? 1 : 0, 1);
  eq('p.139 disc', M.disc(.3, r2), .3); eq('p.139 (a) v', 3 / 1.4, 2.14); eq('  λ', 5.8 / 1.4, 4.14); eq('  sin r', L({ n1: r2, n2: 1, t1: 45 }).s, 1, 1e-9); eq('p.141 (a) λ₀', 4 * 1.5, 6); eq('  sin r', L({ n1: 1.5, n2: 1, t1: 30 }).s, .75); eq('p.141 (b)', M.disc(.2, Math.sqrt(5)), .1); eq('p.141 exam θc', M.critical(1.5), 41.8, .05);
  eq('air to water always passes', L({ n1: 1, n2: 1.33, t1: 89 }).t2 !== null ? 1 : 0, 1); eq('reflection at 0°', L({ n1: 1, n2: 1.5, t1: 0 }).R, .04, 1e-6); eq('all reflected past θc', L({ n1: 1.5, n2: 1, t1: 50 }).R, 1); eq('diamond θc', M.critical(2.42), 24.4, .05); }
// ---------- 2-10 lenses (book p.142–150) ----------
{ const l = (a, f, kind) => M.lens({ a, f, kind }); eq('p.146 quick b', l(40, 10).b, 13.3, .05); eq('  M', l(40, 10).M, .33, .005); eq('p.147 (a) b', l(60, 20).b, 30); eq('  M', l(60, 20).M, .5); eq('p.147 (b) b', l(20, 10, 'concave').b, -6.67); eq('  M', l(20, 10, 'concave').M, .33, .005);
  eq('p.148 i', l(30, 20).b, 60); eq('  M', l(30, 20).M, 2); eq('p.148 ii', l(4, 6).b, -12); eq('  M', l(4, 6).M, 3); eq('p.148 iii', l(6, 12, 'concave').b, -4); eq('  M', l(6, 12, 'concave').M, .67, .005); eq('p.148 (b) 30', l(30, 20).b + 30, 90); eq('  60', l(60, 20).b + 60, 90);
  eq('p.150 i', l(50, 30).b, 75); eq('  M', l(50, 30).M, 1.5); eq('p.150 ii', l(8, 10).b, -40); eq('  M', l(8, 10).M, 5); eq('p.150 iii', l(10, 15, 'concave').b, -6); eq('  M', l(10, 15, 'concave').M, .6); eq('p.150 (b) 20', l(20, 12).b + 20, 50); eq('  30', l(30, 12).b + 30, 50); eq('object at F', l(10, 10).b === Infinity ? 1 : 0, 1); eq('object at 2F', l(20, 10).M, 1); }

// ---------- 2-11 Young (book p.151–156) ----------
{ const F = M.fringe, S = M.slits, mm = 1e-3, nm = 1e-9; eq('p.154 (a) λ ×10⁻⁷', .6 * mm * 2.9 * mm / 3 / 1e-7, 5.8); eq('p.154 Δy', F({ lam: 580 * nm, d: .6 * mm, D: 3 }) / mm, 2.9); eq('p.154 (b) water', F({ lam: 580 * nm, d: .6 * mm, D: 3, n: 1.3 }) / mm, 2.2, .05); eq('p.156 (a) i ×10⁻⁷', .2 * mm * 4.5 * mm / 1.5 / 1e-7, 6); eq('  ii water', F({ lam: 600 * nm, d: .2 * mm, D: 1.5, n: 1.3 }) / mm, 3.5, .05); eq('p.156 exam', F({ lam: 600 * nm, d: .4 * mm, D: 2 }) / mm, 3);
  const at = (x, o = {}) => S({ x: x * mm, lam: 580 * nm, d: .6 * mm, D: 3, ...o }); eq('centre is bright', at(0).I, 1); eq('first dark', at(1.45).I, 0, 1e-9); eq('  half a wavelength', at(1.45).k, .5); eq('first bright', at(2.9).I, 1, 1e-9); eq('  one wavelength', at(2.9).k, 1); eq('one slit is a quarter as bright', at(0).one, .25); eq('water: k grows', at(2.9, { n: 1.3 }).k, 1.3); }

// ---------- every lab name is defined once: a second K.MOUNT.x silently replaces the first ----------
{ const fs = require('fs'), dir = require('path').join(__dirname, '../labs'), seen = {}; for (const f of fs.readdirSync(dir).filter(f => f.endsWith('.js'))) for (const m of fs.readFileSync(dir + '/' + f, 'utf8').matchAll(/MOUNT\.(\w+)\s*=[^=]/g)) (seen[m[1]] = seen[m[1]] || []).push(f);
  const twice = Object.keys(seen).filter(k => seen[k].length > 1); if (twice.length) console.log('used twice:', twice.join()); eq('lab names used twice', twice.length, 0); }

console.log(fail ? `\n${fail} of ${n} FAILED` : `\nALL PASS (${n})`);
process.exit(fail ? 1 : 0);
