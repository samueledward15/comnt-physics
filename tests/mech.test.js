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

console.log(fail ? `\n${fail} of ${n} FAILED` : `\nALL PASS (${n})`);
process.exit(fail ? 1 : 0);
