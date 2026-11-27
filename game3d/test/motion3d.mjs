import test from 'node:test';
import assert from 'node:assert/strict';
import { sampleMotion } from '../src/motion.js';

const air = (flightT, extra = {}) => sampleMotion({ state: 'fly', phase: 'rise', duration: 1,
  flightT, velocity: { x: 6, y: 5 - flightT * 10 }, releaseAnticipation: 0.8, ...extra });

test('ordinary jumps extend out of a load and never somersault automatically', () => {
  const loaded = sampleMotion({ state: 'swing', anticipation: 0.8, holding: true });
  const drive = air(0.18);
  assert(Math.abs(drive.knees[0]) < Math.abs(loaded.knees[0]) * 0.35, 'knees should visibly extend on takeoff');
  for (let t = 0; t <= 1; t += 0.01) {
    const pose = air(t, { spin: t * 8, trickAngle: t * 8 });
    assert.equal(pose.spin, 0, 'legacy spin must not rotate an ordinary jump');
    assert.equal(pose.tuck, 0);
    assert(pose.pitch > -0.95 && pose.pitch < 0.1, 'ordinary flight stays in a controlled layout');
  }
});

test('only an explicit trick tucks; hands return before the catch', () => {
  assert(air(0.35, { trick: true, trickAngle: 2.5 }).tuck > 0.9);
  assert.equal(air(0.35, { trick: true, trickAngle: 2.5 }).spin, 2.5);
  assert(air(0.99).anchor > 0.99, 'hands must already reach the bar at contact');
  assert(air(0.99, { trick: true, trickAngle: 6.2 }).tuck < 0.01, 'a trick unfolds for the catch');
  assert(Math.abs(air(0.55).knees[0]) > Math.abs(air(0.30).knees[0]), 'legs float and soften near the apex');
  const layout = air(0.50);
  assert(layout.pitch < -0.70, 'midair layout must visibly lean into the flight');
  assert(layout.hands.every(hand => hand[2] > 0.60 && hand[1] < 1.6), 'free arms reach forward instead of staying overhead');
  assert(layout.anchor < 0.01, 'midair hands are free of the hanging pose');
});

test('catch preserves incoming attitude and absorbs position before recovering', () => {
  const context = { state: 'swing', phase: 'catch', incomingPitch: -0.23,
    incomingVelocity: { x: 7, y: -5 }, catchTrickAngle: 0.15, catchOffset: { x: 0.2, y: -0.1 } };
  const contact = sampleMotion({ ...context, catchAge: 0 });
  const absorb = sampleMotion({ ...context, catchAge: 0.10 });
  const recovered = sampleMotion({ ...context, catchAge: 0.49 });
  assert.equal(contact.pitch, context.incomingPitch);
  assert.equal(contact.spin, 0.15);
  assert.deepEqual(contact.offset, [0.2, -0.1, 0]);
  assert(Math.abs(absorb.knees[0]) > Math.abs(contact.knees[0]), 'knees bend under the landing load');
  assert(Math.abs(recovered.offset[0]) < 0.001, 'body/root catch offset resolves smoothly');
  assert.equal(recovered.spin, 0, 'short residual roll recovers without unwinding whole turns');
  assert.equal(recovered.anchor, 1);
});

test('choreography has no discontinuity at its phase boundaries', () => {
  for (const boundary of [0.16, 0.40, 0.58, 0.80]) {
    const before = air(boundary - 0.00001), after = air(boundary + 0.00001);
    assert(Math.abs(before.pitch - after.pitch) < 0.001);
    assert(Math.abs(before.knees[0] - after.knees[0]) < 0.001);
    assert(Math.abs(before.thighs[0] - after.thighs[0]) < 0.001);
  }
});
