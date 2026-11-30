import test from 'node:test';
import assert from 'node:assert/strict';
import { sampleMotion } from '../src/motion.js';
import {chargeEffort,CHARGE_FULL_TIME} from '../src/routine-controller.js';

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

test('ordinary flight preserves release and lets hips lead soft knees as one connected chain', () => {
  const start = air(0);
  for (const key of ['pitch', 'lift', 'hipShift', 'spine', 'yaw', 'shoulderLift']) near(start[key], released[key]);
  for (const key of ['thighs', 'knees', 'ankles', 'hands']) assert.deepEqual(start[key], released[key]);
  const epsilon = 1e-5;
  near((air(epsilon).pitch - start.pitch) / epsilon, released.pitchRate, .001);
  assert(Math.abs(air(.10).thighs[0]-start.thighs[0])>Math.abs(air(.10).knees[0]-start.knees[0]),'hips begin the sweep while the knees retain the release load');
  for (let t = 0; t <= .9; t += .005) {
    const pose = air(t, { spin: t * 9, trickAngle: t * 9 });
    finitePose(pose);
    assert.equal(pose.spin, 0, 'an ordinary jump never inherits a somersault');
    assert.equal(pose.tuck, 0);
    assert(Math.abs(pose.pitch - released.pitch) < .6, 'ordinary angular carry is bounded, not a full turn');
    for(const key of ['thighs','knees','ankles'])assert(Math.abs(pose[key][0]-pose[key][1])<.10,'both legs follow one impulse, with only a small side lag');
  }
});

test('a physical hanging angle is followed at full scale without a reverse counter-swing', () => {
  for (const angle of [-.9, -.3, 0, .45, .9]) {
    const pose = sampleMotion({ state: 'swing', suspensionAngle: angle, suspensionOmega: .2, anticipation: .5 });
    near(pose.pitch, angle);
    near(pose.anchor, 1);
    assert(Math.abs(pose.knees[0])>.30&&Math.abs(pose.knees[0])<1.10,'a loaded pump bends the knees without becoming a seated tuck');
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
  assert(effort.thighs[0]-rest.thighs[0]>.08&&rest.knees[0]-effort.knees[0]>.15,'the set loads hip and knee together before radial shortening finishes');
  assert(effort.shoulderLift > rest.shoulderLift && effort.spine < rest.spine);
  assert(Math.abs(effort.knees[0])<.90,'the set stays below a fully grouped figure');
  near(effort.thighs[0], effort.thighs[1]); near(effort.knees[0], effort.knees[1]);
  const unheld = sampleMotion({ ...context, holding: false, setEffort: 1 });
  assert.deepEqual(unheld.thighs, rest.thighs, 'an old effort value cannot keep loading an unheld body');
  const automatic = sampleMotion({ ...context, holding: false, autoBalance: true, setEffort: 1 });
  assert.deepEqual(automatic.thighs, effort.thighs, 'automatic balance remains athletic without a held input');
  near(automatic.shoulderLift, effort.shoulderLift);
});

test('ordinary flight follows through with coordinated joints, not gravity-driven rotation or an apex squat', () => {
  const rising = air(.44, { velocity: { x: 6, y: 4 } });
  const falling = air(.44, { velocity: { x: 6, y: -4 } });
  near(rising.pitch, falling.pitch);
  for (const t of [.23, .40, .56, .69]) {
    assert(Math.abs(air(t).knees[0])>.40&&Math.abs(air(t).knees[0])<.90,'ordinary legs stay softly bent instead of returning to rigid rods');
  }
  const fast=air(.44,{duration:2.3,velocity:{x:4,y:12}}),apex=air(.44,{duration:2.3,velocity:{x:4,y:0}});
  assert(Math.abs(fast.knees[0]-apex.knees[0])>.10,'leg relaxation responds to real flight speed instead of a fixed timed pose');
  assert(air(.40).hands[0][2]-air(.80).hands[0][2]>.20,'free arms follow momentum before rising toward the receiver');
  const pose = air(.44), upper = .54 + pose.shoulderLift;
  const shoulderY = .42 + pose.lift + upper * Math.cos(pose.spine);
  const shoulderZ = pose.hipShift - upper * Math.sin(pose.spine);
  assert(pose.hands.every(hand => {
    const distance = Math.hypot(hand[0] - Math.sign(hand[0]) * .25, hand[1] - shoulderY, hand[2] - shoulderZ);
    return distance>.50&&distance<.81;
  }), 'free arms soften their elbows while staying inside the native .43+.38 reach');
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
  assert(Math.abs(loaded.knees[0]-contact.knees[0])<.30,'reception gives through the knees after shoulder loading without a full squat');
  for (let age = 0; age < .8; age += .005) {
    const pose = sampleMotion({ ...base, catchAge: age }); finitePose(pose);
    near(pose.anchor,1);assert(Math.abs(pose.knees[0]-pose.knees[1])<.10);
  }
  const settled = sampleMotion({ ...base, catchAge: .80 });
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

test('monkey loading visibly compresses the connected chain while retaining both hand constraints', () => {
  const base = { state: 'swing', bodySwingAngle: .2, attitudeAngle: .18, attitudeOmega: .4,
    autoBalance: true, anticipation: .25, encounter: { type: 'monkey' } };
  const neutral = sampleMotion({ ...base, monkeyCharge: 0 });
  const loaded = sampleMotion({ ...base, monkeyCharge: 1 });
  near(loaded.pitch, .18); near(loaded.pitchRate, .4); near(loaded.anchor, 1); near(loaded.spin, 0);
  assert(loaded.thighs[0]-neutral.thighs[0]>.06);
  assert(loaded.knees[0]<neutral.knees[0]-.12);
  assert(loaded.shoulderLift > neutral.shoulderLift);
  assert.equal(loaded.phase, 'monkey-charge');
  for (let q = 0; q <= 1; q += .02) finitePose(sampleMotion({ ...base, monkeyCharge: q }));
  const plain = sampleMotion({ ...base, encounter: { type: 'swing' }, monkeyCharge: 1 });
  assert.deepEqual(plain.thighs, neutral.thighs, 'ordinary bars cannot inherit a monkey wind-up');
});

test('the large monkey arc opens from the measured release and never adds a normal-jump rotation', () => {
  const source = sampleMotion({ state: 'swing', encounter: { type: 'monkey' }, monkeyCharge: 1, anticipation: .5 });
  const start = air(0, { releasePose: source, launchPower: 1, attitudeAngle: .3, attitudeOmega: .2 });
  for (const key of ['thighs', 'knees', 'hands']) assert.deepEqual(start[key], source[key]);
  for (let t = 0; t < 1.2; t += .02) {
    const pose = air(t, { duration: 1.2, launchPower: 1, attitudeAngle: .3 + t * .2, attitudeOmega: .2 });
    finitePose(pose); near(pose.pitch, .3 + t * .2); near(pose.spin, 0); near(pose.tuck, 0);
    assert.deepEqual(pose.offset, [0, 0, 0]);
  }
});

test('an ordinary departure transmits its measured impulse through the shoulder, hip and ankle line', () => {
  const context = { attitudeAngle: .2, attitudeOmega: .4, reachAlpha: 0 };
  const quiet = air(.12, context), pushed = air(.12, { ...context, launchImpulse: { x: 3, y: 6 } });
  near(quiet.pitch, pushed.pitch); near(pushed.spin, 0); near(pushed.tuck, 0);
  assert(pushed.shoulderLift > quiet.shoulderLift && pushed.hipShift < quiet.hipShift);
  assert(pushed.spine > quiet.spine && pushed.ankles[0] > quiet.ankles[0]);
  assert.deepEqual(pushed.offset, [0, 0, 0]);
  const later=air(1.8,{...context,duration:2.3,launchImpulse:{x:3,y:6}});
  assert(Math.abs(later.spine-air(1.8,{...context,duration:2.3}).spine)<.02,'launch follow-through damps away rather than remaining a permanent arch');
});

test('the eyes leave the monkey continuously before turning toward the actual receiver', () => {
  const base = { state: 'swing', autoBalance: true, anticipation: .45, monkeyCharge: 1,
    encounter: { type: 'monkey', position: { x: 5, y: 4.4, z: 1 } },
    com: { x: 4.5, y: 3, z: 0 }, attitudeAngle: .2, attitudeOmega: .4 };
  const source = sampleMotion(base);
  const flight = t => sampleMotion({ ...base, state: 'fly', phase: 'launch', monkeyCharge: 0,
    flightT: t, duration: 1.4, releasePose: source, gripBar: { x: 9, y: 4, z: 0 }, reachAlpha: 0, launchPower: 1 });
  const start = flight(0), settled = flight(.25);
  near(start.headPitch, source.headPitch); near(start.headYaw, source.headYaw); near(start.pitch, .2);
  assert(Math.abs(flight(.001).headPitch - source.headPitch) < .001);
  assert(Math.abs(flight(.001).headYaw - source.headYaw) < .001);
  assert(settled.headYaw > start.headYaw, 'the glance returns progressively from the monkey side');
  near(settled.pitch, start.pitch); near(settled.spin, 0);
});

test('a missed reach yields into descent and water without resetting the limbs or physical attitude', () => {
  const source = air(.6, { attitudeAngle: .22, attitudeOmega: .3, reachAlpha: .4 });
  const fall = sampleMotion({ state: 'fumble', phase: 'fall', fallAge: 0, fallPose: source,
    attitudeAngle: .22, attitudeOmega: .3, velocity: { x: 5, y: -7 } });
  for (const key of ['thighs', 'knees', 'hands']) assert.deepEqual(fall[key], source[key]);
  near(fall.headPitch, source.headPitch); near(fall.anchor, 0); near(fall.spin, 0);
  const descent = sampleMotion({ state: 'fumble', phase: 'fall', fallAge: .6, fallPose: source,
    attitudeAngle: .3, attitudeOmega: .2, velocity: { x: 4, y: -12 } });
  const wet = sampleMotion({ state: 'water', phase: 'water', waterAge: 0, waterPose: descent,
    attitudeAngle: .3, attitudeOmega: .2, waterImpactSpeed: 12 });
  for (const key of ['thighs', 'knees', 'hands']) assert.deepEqual(wet[key], descent[key]);
  near(wet.headPitch, descent.headPitch); near(wet.pitch, .3); near(wet.anchor, 0);
});

test('surface sculling and a shark glance articulate native limbs without translating or spinning the body', () => {
  const base = { state: 'water', phase: 'water', attitudeAngle: .2, attitudeOmega: 0,
    com: { x: 4, y: -8.5, z: 0 }, sharkTarget: { x: 7, y: -8.2, z: 3 },
    lookTarget: { x: 4, y: 5, z: -3 }, waterImpactSpeed: 9 };
  const early = sampleMotion({ ...base, waterAge: .35 });
  const panic = sampleMotion({ ...base, waterAge: 1.05, waterPhase: 'panic' });
  assert.notDeepEqual(early.hands, panic.hands, 'a person actively sculls at the surface');
  assert(panic.headYaw < 0, 'the head tracks the actual approaching shark side');
  for (let t = 0; t < 1.4; t += .02) {
    const pose = sampleMotion({ ...base, waterAge: t }); finitePose(pose);
    near(pose.pitch, .2); near(pose.anchor, 0); near(pose.spin, 0); assert.deepEqual(pose.offset, [0, 0, 0]);
  }
});

test('receiver intention prepares open palms without inventing or delaying their geometric contact', () => {
  const base = { attitudeAngle: .2, attitudeOmega: .4, reachAlpha: .8, grabReady: true,
    com: { x: 4.3, y: 2, z: 0 }, gripBar: { x: 4.5, y: 3.2, z: 0 } };
  const searching = air(.76, { ...base, catchRequested: false });
  const requested = air(.76, { ...base, catchRequested: true });
  near(searching.anchor, .8); near(requested.anchor, .8);
  near(searching.handGrip, 0); near(requested.handGrip, 0);
  assert.deepEqual(requested.hands, searching.hands, 'reception eligibility must not introduce a slower palm trajectory');
  assert(requested.reachIntent >= searching.reachIntent);
  near(requested.pitch, .2); assert.deepEqual(requested.offset, [0, 0, 0]);
  const distant = air(.76, { ...base, reachAlpha: 0, catchRequested: true });
  near(distant.anchor, 0, 0); near(distant.handGrip, 0, 0);
});

test('finger closure and load begin at the actual catch, while hips and legs follow the shoulders', () => {
  const incoming = air(.89, { catchRequested: true, reachAlpha: 1,
    attitudeAngle: .2, attitudeOmega: .4 });
  const base = { state: 'swing', phase: 'catch', incomingPose: incoming, catchRequested: true,
    attitudeAngle: .2, attitudeOmega: .4, bodySwingAngle: .22, bodySwingOmega: 1.4,
    anticipation: .6, autoBalance: true, impact: .7 };
  const contact = sampleMotion({ ...base, catchAge: 0 });
  near(contact.handGrip, 0); near(contact.catchLoad, 0); near(contact.anchor, 1);
  for (const name of ['lift', 'hipShift', 'spine', 'shoulderLift']) near(contact[name], incoming[name]);
  for (const name of ['thighs', 'knees', 'ankles']) assert.deepEqual(contact[name], incoming[name]);
  const loaded = sampleMotion({ ...base, catchAge: .08 });
  near(loaded.handGrip, 1); assert(loaded.catchLoad > .6);
  assert(Math.abs(loaded.hipShift - incoming.hipShift) < .02, 'the pelvis must not jump to the next pumping posture at contact');
  const settled = sampleMotion({ ...base, catchAge: .80 });
  const hanging = sampleMotion({ ...base, catchAge: Infinity });
  near(settled.hipShift, hanging.hipShift, .0001);
  assert.deepEqual(settled.thighs, hanging.thighs); near(settled.catchLoad, 0, .0001);
});

test('reception passes its visible load from shoulders through hips, knees and ankles',()=>{
  const base={state:'swing',bodySwingAngle:.2,bodySwingOmega:1.2,attitudeAngle:.2,autoBalance:true,anticipation:.35,impact:.8};
  const incoming=sampleMotion({...base,catchAge:Infinity});
  const peaks={shoulder:{value:0,time:0},hip:{value:0,time:0},knee:{value:0,time:0},ankle:{value:0,time:0}};
  for(let t=0;t<=.70;t+=.005){
    const p=sampleMotion({...base,phase:'catch',catchAge:t,incomingPose:incoming});
    const deltas={shoulder:incoming.shoulderLift-p.shoulderLift,hip:p.thighs[0]-incoming.thighs[0],knee:incoming.knees[0]-p.knees[0],ankle:incoming.ankles[0]-p.ankles[0]};
    for(const[key,value]of Object.entries(deltas))if(value>peaks[key].value)peaks[key]={value,time:t};
    near(p.anchor,1);assert.deepEqual(p.offset,[0,0,0]);
  }
  assert(peaks.shoulder.time<peaks.hip.time&&peaks.hip.time<peaks.knee.time&&peaks.knee.time<peaks.ankle.time,'recoil must travel down the connected body instead of bending every joint on one frame');
  assert(peaks.knee.value>.15,'the knee response must be visible, not the former three-degree decoration');
});

test('a held launch adds a coordinated hip and knee load before the release',()=>{
  const base={state:'swing',bodySwingAngle:.2,bodySwingOmega:1.4,autoBalance:true,anticipation:.4};
  const neutral=sampleMotion(base),loaded=sampleMotion({...base,charging:true,chargeProgress:1});
  assert(loaded.thighs[0]>neutral.thighs[0]+.10);assert(loaded.knees[0]<neutral.knees[0]-.20);
  assert(loaded.shoulderLift>neutral.shoulderLift);near(loaded.anchor,1);
});

test('the quick charge sets the shoulders before gathering the pelvis and knees, and is complete on release',()=>{
  const base={state:'swing',bodySwingAngle:.2,bodySwingOmega:1.4,autoBalance:true,anticipation:.4,charging:true};
  const neutral=sampleMotion({...base,chargeProgress:0}),full=sampleMotion({...base,chargeProgress:1});
  const halfAt={shoulder:null,hip:null,knee:null};
  for(let age=0;age<=CHARGE_FULL_TIME+.001;age+=.001){
    const p=sampleMotion({...base,chargeProgress:chargeEffort(age)});
    const amounts={shoulder:(p.shoulderLift-neutral.shoulderLift)/(full.shoulderLift-neutral.shoulderLift),
      hip:(p.thighs[0]-neutral.thighs[0])/(full.thighs[0]-neutral.thighs[0]),
      knee:(p.knees[0]-neutral.knees[0])/(full.knees[0]-neutral.knees[0])};
    for(const key of Object.keys(halfAt))if(halfAt[key]===null&&amounts[key]>=.5)halfAt[key]=age;
    near(p.anchor,1);near(p.handGrip,1);near(p.pitch,base.bodySwingAngle);
  }
  assert(halfAt.shoulder<halfAt.hip&&halfAt.hip<halfAt.knee,'one rapid action must pass down the connected chain');
  const charged=sampleMotion({...base,chargeProgress:chargeEffort(CHARGE_FULL_TIME)});
  assert.deepEqual(charged.knees,full.knees);
  const departure=sampleMotion({state:'fly',flightT:0,duration:1.95,releasePose:charged,launchEffort:1});
  for(const name of ['lift','hipShift','spine','shoulderLift'])near(departure[name],charged[name]);
  for(const name of ['thighs','knees','ankles','hands'])assert.deepEqual(departure[name],charged[name]);
});

test('render shoulders and pronation follow the actual arm shape while grip stays authoritative',()=>{
  const idle=sampleMotion({state:'idle',t:1}),hang=sampleMotion({state:'swing',bodySwingAngle:0,catchAge:Infinity});
  const free=air(.44,{duration:1.95,attitudeAngle:.1,reachAlpha:0});
  assert(hang.clavicleLift.every((value,i)=>value>idle.clavicleLift[i]),'raising the arms carries the visual clavicles');
  assert.deepEqual(hang.forearmPronation,[0,0],'a held palm cannot be turned by relaxed-arm decoration');
  assert(free.forearmPronation[0]>0&&free.forearmPronation[1]<0,'free forearms turn in mirrored anatomical senses');
  for(const pose of [idle,hang,free])for(const [key,limit]of [['clavicleLift',.018],['shoulderRoll',.16],['forearmPronation',.55]]){
    assert.equal(pose[key].length,2);assert(pose[key].every(value=>Number.isFinite(value)&&Math.abs(value)<=limit));
  }
  near(hang.anchor,1);near(hang.handGrip,1);near(free.pitch,.1);
});

test('render articulation carries the measured source through release, figure changes, OPEN and contact',()=>{
  const source=sampleMotion({state:'swing',charging:true,chargeProgress:1,bodySwingAngle:.2,catchAge:Infinity});
  const keys=['clavicleLift','shoulderRoll','forearmPronation'];
  const release=sampleMotion({state:'fly',flightT:0,duration:2.3,releasePose:source,attitudeAngle:.2});
  for(const key of keys)assert.deepEqual(release[key],source[key]);assert.deepEqual(release.faceIntent,source.faceIntent);
  for(const type of ['tuck','layout','twist','pike','star','corkscrew']){
    const active=sampleMotion({state:'fly',flightT:.5,duration:2.3,figurePose:release,
      figure:{type,phase:'active',age:0,pitch:-3,twist:2,opening:0,fold:type==='tuck'?1:.1}});
    for(const key of keys)assert.deepEqual(active[key],release[key]);
    const opening=sampleMotion({state:'fly',flightT:1.75,duration:2.3,openingPose:active,
      figure:{type,phase:'opening',age:1,openAge:0,openDuration:.4,pitch:-5,twist:3,opening:0,fold:.2}});
    for(const key of keys)assert.deepEqual(opening[key],active[key]);
    const contact=sampleMotion({state:'swing',phase:'catch',catchAge:0,incomingPose:opening,bodySwingAngle:.2,attitudeAngle:.2});
    for(const key of keys)assert.deepEqual(contact[key],opening[key]);assert.deepEqual(contact.faceIntent,opening.faceIntent);
    near(contact.anchor,1);near(contact.pitch,.2);
  }
});

test('facial intention follows exertion and relief rather than a free-running smile',()=>{
  const base={state:'swing',bodySwingAngle:.2,bodySwingOmega:1.4,anticipation:.2,catchAge:Infinity};
  const quiet=sampleMotion({...base,t:.1}),later=sampleMotion({...base,t:9.1});
  assert.deepEqual(quiet.faceIntent,later.faceIntent,'global time cannot change the emotional meaning of the same action');
  const charged=sampleMotion({...base,charging:true,chargeProgress:1,setEffort:.8});
  assert(charged.faceIntent.effort>quiet.faceIntent.effort+.5);
  const incoming=air(.88,{attitudeAngle:.2,reachAlpha:1}),contact=sampleMotion({...base,phase:'catch',catchAge:0,incomingPose:incoming});
  const relieved=sampleMotion({...base,phase:'catch',catchAge:.35,incomingPose:incoming});
  assert.deepEqual(contact.faceIntent,incoming.faceIntent);assert(relieved.faceIntent.relief>.7);
  for(const value of Object.values(relieved.faceIntent))assert(value>=0&&value<=1);
  const beforeEnd=sampleMotion({...base,phase:'catch',catchAge:.649,incomingPose:incoming});
  const afterEnd=sampleMotion({...base,phase:'catch',catchAge:.651,incomingPose:incoming});
  assert(Math.abs(beforeEnd.faceIntent.relief-afterEnd.faceIntent.relief)<.02,'relief cannot disappear at a phase timer boundary');
  near(sampleMotion({...base,catchAge:1.1}).faceIntent.relief,0);
});

test('the same physical moments give the same render articulation at30/60/120Hz',()=>{
  const reference=new Map(),keys=['clavicleLift','shoulderRoll','forearmPronation','faceIntent'];
  const release=sampleMotion({state:'swing',bodySwingAngle:.2,bodySwingOmega:1.4,charging:true,chargeProgress:1,catchAge:Infinity});
  for(const hz of [30,60,120])for(const type of ['tuck','layout','twist','pike','star','corkscrew']){
    for(let frame=0;frame<=hz*2;frame++){
      const time=frame/hz,pose=sampleMotion({state:'fly',flightT:time,duration:2.3,releasePose:release,figurePose:release,
        velocity:{x:6,y:11.5-10*time},figure:{type,phase:'active',age:time,pitch:.2-8*time,twist:6*time,opening:0,fold:type==='tuck'?1:.1}});
      if(frame%(hz/10)!==0)continue;
      const key=`${type}:${Math.round(time*10)}`,fields=Object.fromEntries(keys.map(k=>[k,pose[k]]));
      if(hz===30)reference.set(key,fields);else assert.deepEqual(fields,reference.get(key),'render cadence cannot change a pose-derived intention');
    }
  }
});
