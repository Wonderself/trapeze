import test from 'node:test';
import assert from 'node:assert/strict';
import { sampleMotion } from '../src/motion.js';

const near = (a, b, tolerance = 1e-8) => assert(Math.abs(a - b) <= tolerance, `${a} differs from ${b}`);
const released = sampleMotion({ state: 'swing', suspensionAngle: .31, suspensionOmega: .42,
  holding: true, anticipation: .82 });
const air = (flightT, extra = {}) => sampleMotion({ state: 'fly', phase: 'rise', duration: .9,
  flightT, velocity: { x: 6, y: 4.8 - flightT * 11 }, releasePose: released, ...extra });

function finitePose(pose) {
  const visit = value => {
    if (typeof value === 'number') assert(Number.isFinite(value));
    else if (Array.isArray(value)) value.forEach(visit);
  };
  Object.values(pose).forEach(visit);
}

test('ordinary flight preserves the released attitude and opens one connected leg line', () => {
  const start = air(0);
  for (const key of ['pitch', 'lift', 'hipShift', 'spine', 'yaw', 'shoulderLift']) near(start[key], released[key]);
  for (const key of ['thighs', 'knees', 'ankles', 'hands']) assert.deepEqual(start[key], released[key]);
  const epsilon = 1e-5;
  near((air(epsilon).pitch - start.pitch) / epsilon, released.pitchRate, .001);
  assert(Math.abs(air(.18).knees[0]) < Math.abs(start.knees[0]) * .4, 'force-out opens the knees after release');
  for (let t = 0; t <= .9; t += .005) {
    const pose = air(t, { spin: t * 9, trickAngle: t * 9 });
    finitePose(pose);
    assert.equal(pose.spin, 0, 'an ordinary jump never inherits a somersault');
    assert.equal(pose.tuck, 0);
    assert(Math.abs(pose.pitch - released.pitch) < .6, 'ordinary angular carry is bounded, not a full turn');
    near(pose.thighs[0], pose.thighs[1]); near(pose.knees[0], pose.knees[1]); near(pose.ankles[0], pose.ankles[1]);
  }
});

test('a physical hanging angle is followed at full scale without a reverse counter-swing', () => {
  for (const angle of [-.9, -.3, 0, .45, .9]) {
    const pose = sampleMotion({ state: 'swing', suspensionAngle: angle, suspensionOmega: .2, anticipation: .5 });
    near(pose.pitch, angle);
    near(pose.anchor, 1);
    assert(Math.abs(pose.knees[0]) < .4, 'a loaded pump stays below a seated squat');
    near(pose.thighs[0], pose.thighs[1]);
  }
  const unscaled = sampleMotion({ state: 'swing', bodySwingAngle: -.7, bodySwingOmega: .4 });
  near(unscaled.pitch, -.7);
});

test('the real counter-rotation effort loads the shoulder and hip chain before release', () => {
  const context = { state: 'swing', bodySwingAngle: -.3, bodySwingOmega: 1.2,
    attitudeAngle: -.4, attitudeOmega: .6, holding: true, anticipation: 0 };
  const rest = sampleMotion({ ...context, setEffort: 0 });
  const effort = sampleMotion({ ...context, setEffort: 1 });
  near(effort.pitch, rest.pitch); near(effort.pitchRate, rest.pitchRate);
  assert(effort.thighs[0] - rest.thighs[0] > .15, 'a real set should be visible before radial shortening finishes');
  assert(effort.shoulderLift > rest.shoulderLift && effort.spine < rest.spine);
  assert(Math.abs(effort.knees[0]) < .24, 'preparation is a braced hollow, not a squat');
  near(effort.thighs[0], effort.thighs[1]); near(effort.knees[0], effort.knees[1]);
  const unheld = sampleMotion({ ...context, holding: false, setEffort: 1 });
  assert.deepEqual(unheld.thighs, rest.thighs, 'an old effort value cannot keep loading an unheld body');
  const automatic = sampleMotion({ ...context, holding: false, autoBalance: true, setEffort: 1 });
  assert.deepEqual(automatic.thighs, effort.thighs, 'automatic balance remains athletic without a held input');
  near(automatic.shoulderLift, effort.shoulderLift);
});

test('gravity changes translation, not a canned torso rotation or apex squat', () => {
  const rising = air(.44, { velocity: { x: 6, y: 4 } });
  const falling = air(.44, { velocity: { x: 6, y: -4 } });
  near(rising.pitch, falling.pitch);
  for (const t of [.23, .40, .56, .69]) {
    assert(Math.abs(air(t).knees[0]) < .10, 'body remains long and braced through the apex');
  }
  const pose = air(.44), upper = .54 + pose.shoulderLift;
  const shoulderY = .42 + pose.lift + upper * Math.cos(pose.spine);
  const shoulderZ = pose.hipShift - upper * Math.sin(pose.spine);
  assert(pose.hands.every(hand => {
    const distance = Math.hypot(hand[0] - Math.sign(hand[0]) * .25, hand[1] - shoulderY, hand[2] - shoulderZ);
    return distance > .76 && distance < .81;
  }), 'free arm targets fit the native .43+.38 anatomy with a soft elbow reserve');
  assert(air(.44).anchor < .01);
  assert(air(.89).anchor > .99, 'arms have already reached before interception');
});

test('phase labels cannot introduce position or velocity stops in the flight', () => {
  for (const boundary of [.14, .32, .50, .68]) {
    const epsilon = .0001;
    const left = air(boundary - epsilon), middle = air(boundary), right = air(boundary + epsilon);
    for (const key of ['pitch', 'lift', 'hipShift', 'spine']) {
      assert(Math.abs(left[key] - right[key]) < .002);
      const leftRate = (middle[key] - left[key]) / epsilon, rightRate = (right[key] - middle[key]) / epsilon;
      assert(Math.abs(leftRate - rightRate) < .015, `${key} should not stop at an artificial keyframe`);
    }
  }
  const rise = air(.4, { phase: 'rise' }), apex = air(.4, { phase: 'apex' });
  near(rise.pitch, apex.pitch); assert.deepEqual(rise.knees, apex.knees);
});

test('catch starts from the real incoming pose, keeps hands fixed and absorbs mainly through the shoulder chain', () => {
  const incoming = air(.9), base = { state: 'swing', phase: 'catch', incomingPose: incoming,
    suspensionAngle: .39, suspensionOmega: .6, anticipation: 0, impact: .85,
    incomingVelocity: { x: 7, y: -5 }, catchOffset: { x: .7, y: -.4 }, catchTrickAngle: .12 };
  const contact = sampleMotion({ ...base, catchAge: 0 });
  for (const key of ['pitch', 'lift', 'hipShift', 'spine', 'yaw', 'shoulderLift', 'headPitch']) near(contact[key], incoming[key]);
  for (const key of ['thighs', 'knees', 'ankles']) assert.deepEqual(contact[key], incoming[key]);
  assert.deepEqual(contact.offset, [0,0,0], 'physical COM displacement must not be applied twice by choreography');
  const loaded = sampleMotion({ ...base, catchAge: .085 });
  assert(loaded.lift > contact.lift, 'the shoulder/torso chain yields a few centimetres under the load');
  assert(Math.abs(loaded.knees[0] - contact.knees[0]) < .10, 'absorption does not invent a squat in empty air');
  for (let age = 0; age < .8; age += .005) {
    const pose = sampleMotion({ ...base, catchAge: age }); finitePose(pose);
    near(pose.anchor, 1); near(pose.knees[0], pose.knees[1]);
  }
  const settled = sampleMotion({ ...base, catchAge: .74 });
  const hanging = sampleMotion({ ...base, catchAge: Infinity });
  near(settled.pitch, hanging.pitch, .001); near(settled.knees[0], hanging.knees[0], .001);
});

test('only an explicit trick tucks and rotates, and it unfolds ahead of contact', () => {
  const tuck = air(.35, { trick: true, trickAngle: 2.3 });
  assert(tuck.tuck > .95); near(tuck.spin, 2.3);
  assert(tuck.knees[0] < -1.8); near(tuck.knees[0], tuck.knees[1]);
  assert(air(.88, { trick: true, trickAngle: 6.1 }).tuck < .01);
});

test('receiver alignment follows the real grip geometry instead of snapping upright', () => {
  const com = { x: 4.5, y: 1.8 }, gripBar = { x: 5, y: 3.2 };
  const pose = air(.9, { com, gripBar, velocity: { x: 5, y: -3 } });
  assert(pose.pitch < 0, 'a flyer behind the receiver should lean toward it');
  // The long body line points from its mass centre toward this particular bar.
  const cross = Math.sin(pose.pitch) * (gripBar.y - com.y) + Math.cos(pose.pitch) * (gripBar.x - com.x);
  near(cross, 0, .000001);
  assert(Number.isFinite(pose.pitchRate));
  const next = sampleMotion({ state: 'swing', catchAge: 0, incomingPose: pose,
    com, catchOffset: { x: 5, y: 4 }, suspensionAngle: pose.pitch, suspensionOmega: pose.pitchRate });
  near(next.pitch, pose.pitch); near(next.pitchRate, pose.pitchRate);
  assert.deepEqual(next.offset, [0,0,0]);
});

test('idle breathes and looks around without moving either planted leg or levitating the body', () => {
  const rest = sampleMotion({ state: 'idle', t: 0 });
  for (let t = 0; t < 30; t += .17) {
    const pose = sampleMotion({ state: 'idle', t }); finitePose(pose);
    near(pose.lift, 0); near(pose.pitch, 0); near(pose.hipShift, 0);
    assert.deepEqual(pose.offset, [0,0,0]);
    assert.deepEqual(pose.thighs, rest.thighs); assert.deepEqual(pose.knees, rest.knees); assert.deepEqual(pose.ankles, rest.ankles);
    assert(Math.abs(pose.breath) <= .0035);
  }
  assert.notEqual(sampleMotion({ state: 'idle', t: 1, character: 'claire' }).breath,
    sampleMotion({ state: 'idle', t: 1, character: 'marc' }).breath, 'the two people should not breathe in mechanical synchrony');
});

test('a late voluntary repli starts from the untucked pose and never creates a spin', () => {
  const atPress = air(.65, { trick: true, trickAge: 0, lateTuck: true, trickAngle: 0 });
  near(atPress.tuck, 0); near(atPress.spin, 0);
  const afterPress = air(.70, { trick: true, trickAge: .05, lateTuck: true, trickAngle: 0 });
  assert(afterPress.tuck > 0 && afterPress.tuck < .5); near(afterPress.spin, 0);
  const fastRelease = { ...released, pitchRate: 2.7 };
  near((air(.000001, { releasePose: fastRelease }).pitch - fastRelease.pitch) / .000001, 2.7, .001);
});


test('the real unwrapped attitude and physical tuck remain authoritative', () => {
  const angle = Math.PI * 2 + .31;
  const pose = air(.45, { attitudeAngle: angle, attitudeOmega: 3.2,
    trick: true, trickAngle: Math.PI * 2, tuckFraction: .36,
    com: { x: 0, y: 1 }, gripBar: { x: 4, y: 3 } });
  near(pose.pitch, angle); near(pose.pitchRate, 3.2); near(pose.spin, 0); near(pose.tuck, .36);
  const contact = sampleMotion({ state: 'swing', catchAge: .1, incomingPose: pose,
    attitudeAngle: angle + .07, attitudeOmega: 1.4, suspensionAngle: -.25, impact: .7 });
  near(contact.pitch, angle + .07); near(contact.pitchRate, 1.4); near(contact.spin, 0);
});

test('release frees the measured palms before reaching for a different receiver', () => {
  const actualHands = [[-.33, 1.91, -.06], [.33, 1.91, -.06]];
  const source = { ...released, actualHands, handGrip: 1 };
  const pose = air(0, { releasePose: source, reachAlpha: 0,
    com: { x: 0, y: 1 }, gripBar: { x: 6, y: 3 }, attitudeAngle: source.pitch });
  near(pose.anchor, 0, 0); near(pose.handGrip, 1, 0);
  assert.deepEqual(pose.hands, actualHands, 'the source grip is a measured pose, not the receiver anchor');
  near(air(.10, { releasePose: source, reachAlpha: 0 }).handGrip, 0);
  near(air(.89, { releasePose: source, reachAlpha: 1 }).anchor, 1);
});
