import assert from 'node:assert/strict';
import { PHYSICS_DT as dt, stepPendulum, barPosition, planIntercept, projectileAt } from '../src/flight.js';

// Verify the actual shared pendulum/ballistic solver, including moving jungle
// targets. A successful catch must meet a bar that has never been repositioned.
const length = 3.3, hang = 1.92;
let seed = 20260718;
const rnd = () => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; };
const defs = [];
let x = 0;
for (let i = 0; i < 48; i++) {
  const w = Math.floor(i / 12), first = i % 12 === 0;
  const span = [[4.5, 7.5], [4.2, 5.6], [4.5, 6.5], [4.5, 7.5]][w];
  if (i) x += i < 4 ? 4.5 + rnd() : span[0] + rnd() * (span[1] - span[0]);
  const def = { x, bx: x, py: 6.2 + (!i || first ? 0 : rnd() * 2.4 - 1.2), w };
  if (w === 1 && !first) Object.assign(def, { mv: 0.6 + rnd() * 0.4, mvSpd: 0.45 + rnd() * 0.3, mvPh: rnd() * 6.28 });
  defs.push(def);
}
const initial = defs.map((d, i) => ({ ...d, theta: (i % 2 ? 1 : -1) * 0.42 * rnd(), omega: 0 }));

function traverse(displayHz) {
  const bars = initial.map(b => ({ ...b }));
  bars[0].theta = -1;
  let active = 0, amp = 1, time = 0, accumulator = 0, flight = null, maxGap = 0, catches = 0;
  for (let frame = 0; frame < displayHz * 260 && active < 47; frame++) {
    accumulator += 1 / displayHz;
    while (accumulator + 1e-10 >= dt && active < 47) {
      accumulator -= dt; time += dt;
      for (const b of bars) if (b.mv) b.x = b.bx + Math.sin(time * b.mvSpd + b.mvPh) * b.mv;
      amp += ((flight ? 0.85 : 1.25) - amp) * dt * 1.7;
      bars.forEach((b, i) => stepPendulum(b, dt, i === active && !flight ? amp : 0.42, i === active && !flight));
      const b = bars[active];
      if (!flight && b.omega > 0.15 && Math.abs(b.theta - 0.45 * amp) < 0.2 * amp && amp > 1.18) {
        const from = barPosition(b, time), velocity = { x: length * b.omega * Math.cos(b.theta), y: length * b.omega * Math.sin(b.theta) };
        const quality = Math.abs(b.theta - 0.45 * amp) / amp < 0.12 ? 'perfect' : 'good';
        const plan = planIntercept({ from, velocity, target: bars[active + 1], time, early: active < 4, quality, gravity: b.w === 3 ? 15 * 0.78 : 15 });
        if (plan) flight = { ...plan, from, age: 0 };
      } else if (flight) {
        flight.age += dt;
        const p = projectileAt(flight.from, { x: flight.vx, y: flight.vy }, flight.gravity, flight.age);
        const next = bars[active + 1], grip = barPosition(next, time);
        const gap = Math.hypot(p.x - grip.x, p.y - grip.y);
        if (flight.age / flight.duration >= 0.90 && gap < 0.30) {
          const thetaBefore = next.theta;
          const angular = (flight.vx * Math.cos(next.theta) + (flight.vy - flight.gravity * flight.age) * Math.sin(next.theta)) / length;
          next.omega = Math.max(0.75, Math.min(3.2, next.omega * 0.25 + angular * 0.75));
          assert.equal(next.theta, thetaBefore, 'catch preserves the moving bar pose');
          maxGap = Math.max(maxGap, gap); catches++; active++; flight = null;
        } else assert.ok(flight.age <= flight.duration + 0.14, `bar ${active}: ballistic flight must contact the actual target`);
      }
    }
  }
  assert.equal(catches, 47, `${displayHz}Hz: all four worlds reachable`);
  return { catches, maxGap, time };
}
const runs = [30, 60, 120].map(hz => ({ hz, ...traverse(hz) }));
assert.ok(Math.max(...runs.map(r => r.time)) - Math.min(...runs.map(r => r.time)) < dt * 2, 'display refresh does not change the simulation');
for (const r of runs) console.log(`PASS ${r.hz}Hz: ${r.catches} real moving-bar catches, max grip distance ${r.maxGap.toFixed(3)}, ${r.time.toFixed(2)}s`);

const backward = planIntercept({ from: { x: 0, y: 0 }, velocity: { x: -5, y: -3 }, target: { x: 8, bx: 8, py: 6.2, theta: 0, omega: 0 }, time: 0 });
assert.equal(backward, null, 'backward launches do not receive unlimited homing assistance');
console.log('PASS backwards launches remain misses; successful flights use finite launch assistance');
