// Independent physical invariants, deliberately not a second implementation of
// the capture solver. Positions, Cartesian kinetic energy and angular momentum
// are calculated from the two masses' world-space states.
import assert from 'node:assert/strict';
import {
  captureSuspension, freeBarPoint, pivotMotion, stepSuspension,
  applyReleaseReaction, suspensionPoint,
  BAR_MASS, ATHLETE_MASS, BODY_REST_LENGTH, bodyInertia, stepAttached, attachedAngleLimit,
} from '../src/flight.js';

const LENGTH = 3.3;
let seed = 84421;
const random = () => {
  seed = (seed * 1664525 + 1013904223) >>> 0;
  return seed / 4294967296;
};
const cross = (position, velocity) => position.x * velocity.y - position.y * velocity.x;
const relative = (point, origin) => ({ x: point.x - origin.x, y: point.y - origin.y });
const energy = (velocity, mass, pivotVelocity = 0) =>
  0.5 * mass * ((velocity.x - pivotVelocity) ** 2 + velocity.y ** 2);

let maxPositionError = 0;
let maxMomentumError = 0;
let maxEnergyIncrease = -Infinity;
for (let index = 0; index < 2000; index++) {
  const time = random() * 20;
  const bar = {
    x: 0, bx: random() * 50, py: 6.2,
    theta: (random() - 0.5) * 2.6,
    omega: (random() - 0.5) * 5,
  };
  if (index % 2) Object.assign(bar, { mv: 0.8, mvSpd: 0.73, mvPh: random() * 6.2 });
  const pivotMotionBefore = pivotMotion(bar, time);
  const pivot = { x: pivotMotionBefore.x, y: bar.py };
  const barBefore = freeBarPoint(bar, time, LENGTH);
  const radius = 0.9 + random();
  const angle = (random() - 0.5) * 1.6;
  const com = {
    x: barBefore.x + radius * Math.sin(angle),
    y: barBefore.y - radius * Math.cos(angle),
  };
  const incoming = { x: (random() - 0.5) * 22, y: (random() - 0.5) * 18 };
  const barVelocityBefore = { x: barBefore.vx, y: barBefore.vy };
  const momentumBefore = BAR_MASS * cross(relative(barBefore, pivot), barVelocityBefore)
    + ATHLETE_MASS * cross(relative(com, pivot), incoming);
  const energyBefore = energy(barVelocityBefore, BAR_MASS, pivotMotionBefore.vx)
    + energy(incoming, ATHLETE_MASS, pivotMotionBefore.vx);
  const thetaBefore = bar.theta;

  const result = captureSuspension(bar, com, incoming, time, LENGTH);
  const barAfter = freeBarPoint(bar, time, LENGTH);
  const body = result.body;
  // Reconstruct the post-impact Cartesian state from the returned generalized
  // state, rather than trusting the solver's displacement/energy diagnostics.
  const comAfter = {
    x: barAfter.x + body.length * Math.sin(body.angle),
    y: barAfter.y - body.length * Math.cos(body.angle),
  };
  const comVelocityAfter = {
    x: barAfter.vx + body.length * body.omega * Math.cos(body.angle),
    y: barAfter.vy + body.length * body.omega * Math.sin(body.angle),
  };
  const barVelocityAfter = { x: barAfter.vx, y: barAfter.vy };
  const momentumAfter = BAR_MASS * cross(relative(barAfter, pivot), barVelocityAfter)
    + ATHLETE_MASS * cross(relative(comAfter, pivot), comVelocityAfter);
  const energyAfter = energy(barVelocityAfter, BAR_MASS, pivotMotionBefore.vx)
    + energy(comVelocityAfter, ATHLETE_MASS, pivotMotionBefore.vx);
  const positionError = Math.hypot(comAfter.x - com.x, comAfter.y - com.y);
  const momentumError = Math.abs(momentumAfter - momentumBefore);

  assert.equal(bar.theta, thetaBefore, 'an impact must not reposition the receiving bar');
  assert(positionError < 1e-10, `capture ${index}: COM position changed by ${positionError}`);
  assert(momentumError < 1e-9, `capture ${index}: angular momentum changed by ${momentumError}`);
  // A prescribed moving pivot can do work in the absolute frame. Dissipation
  // is therefore tested in the pivot-relative frame, including the bar mass.
  assert(energyAfter <= energyBefore + 1e-9, `capture ${index}: impact injected relative kinetic energy`);
  assert(Math.abs(result.beforeEnergy - energyBefore) < 1e-10);
  assert(Math.abs(result.afterEnergy - energyAfter) < 1e-10);
  maxPositionError = Math.max(maxPositionError, positionError);
  maxMomentumError = Math.max(maxMomentumError, momentumError);
  maxEnergyIncrease = Math.max(maxEnergyIncrease, energyAfter - energyBefore);
}
console.log(`PASS 2000 impacts (1000 moving pivots): COM error ${maxPositionError}, angular-momentum error ${maxMomentumError}, largest energy change ${maxEnergyIncrease}`);

// A prepared figure carries intrinsic angular momentum as well as the COM's
// orbital momentum. Gripping a bar must transfer that spin into the coupled
// motion, rather than erase it or leave the athlete spinning through the grip.
let maxSpinningPositionError = 0;
let maxSpinningMomentumError = 0;
let maxSpinningEnergyIncrease = -Infinity;
for (let index = 0; index < 600; index++) {
  const time = random() * 20;
  const bar = { x: 0, bx: random() * 50, py: 6.2,
    theta: (random() - 0.5) * 2.6, omega: (random() - 0.5) * 5 };
  if (index % 2) Object.assign(bar, { mv: 0.8, mvSpd: 0.73, mvPh: random() * 6.2 });
  const pivotMotionBefore = pivotMotion(bar, time);
  const pivot = { x: pivotMotionBefore.x, y: bar.py };
  const barBefore = freeBarPoint(bar, time, LENGTH);
  const radius = 0.9 + random(), angle = (random() - 0.5) * 1.6;
  const com = { x: barBefore.x + radius * Math.sin(angle), y: barBefore.y - radius * Math.cos(angle) };
  const incoming = { x: (random() - 0.5) * 22, y: (random() - 0.5) * 18 };
  const inertia = 0.12 + random() * 0.6, momentum = (random() - 0.5) * 6;
  const momentumBefore = BAR_MASS * cross(relative(barBefore, pivot), { x: barBefore.vx, y: barBefore.vy })
    + ATHLETE_MASS * cross(relative(com, pivot), incoming) + momentum;
  const energyBefore = energy({ x: barBefore.vx, y: barBefore.vy }, BAR_MASS, pivotMotionBefore.vx)
    + energy(incoming, ATHLETE_MASS, pivotMotionBefore.vx) + momentum ** 2 / (2 * inertia);
  const thetaBefore = bar.theta;
  const result = captureSuspension(bar, com, incoming, time, LENGTH, { inertia, momentum });
  const afterBar = freeBarPoint(bar, time, LENGTH), body = result.body;
  const afterCOM = { x: afterBar.x + body.length * Math.sin(body.angle), y: afterBar.y - body.length * Math.cos(body.angle) };
  const afterVelocity = { x: afterBar.vx + body.length * body.omega * Math.cos(body.angle), y: afterBar.vy + body.length * body.omega * Math.sin(body.angle) };
  const afterSpin = inertia * body.omega;
  const momentumAfter = BAR_MASS * cross(relative(afterBar, pivot), { x: afterBar.vx, y: afterBar.vy })
    + ATHLETE_MASS * cross(relative(afterCOM, pivot), afterVelocity) + afterSpin;
  const energyAfter = energy({ x: afterBar.vx, y: afterBar.vy }, BAR_MASS, pivotMotionBefore.vx)
    + energy(afterVelocity, ATHLETE_MASS, pivotMotionBefore.vx) + afterSpin ** 2 / (2 * inertia);
  const positionError = Math.hypot(afterCOM.x - com.x, afterCOM.y - com.y);
  const momentumError = Math.abs(momentumAfter - momentumBefore);
  assert.equal(bar.theta, thetaBefore, 'spinning impact must not reposition the bar');
  assert(positionError < 1e-10, `spinning capture ${index}: COM position changed`);
  assert(momentumError < 1e-9, `spinning capture ${index}: total orbital/intrinsic momentum changed`);
  assert(energyAfter <= energyBefore + 1e-9, `spinning capture ${index}: total relative kinetic energy increased`);
  assert(Math.abs(result.angularMomentum - afterSpin) < 1e-10, 'returned spin must match the projected velocity');
  assert(Math.abs(result.beforeEnergy - energyBefore) < 1e-9);
  assert(Math.abs(result.afterEnergy - energyAfter) < 1e-9);
  maxSpinningPositionError = Math.max(maxSpinningPositionError, positionError);
  maxSpinningMomentumError = Math.max(maxSpinningMomentumError, momentumError);
  maxSpinningEnergyIncrease = Math.max(maxSpinningEnergyIncrease, energyAfter - energyBefore);
}
console.log(`PASS 600 spinning impacts (300 moving pivots): COM error ${maxSpinningPositionError}, total angular-momentum error ${maxSpinningMomentumError}, largest total energy change ${maxSpinningEnergyIncrease}`);
for (const spin of [-6, 6]) {
  const bar = { x: 0, bx: 0, py: 6.2, theta: 0, omega: 0 }, inertia = .4;
  const beforeBar = freeBarPoint(bar, 0, LENGTH);
  const com = { x: beforeBar.x, y: beforeBar.y - 1.6 };
  const result = captureSuspension(bar, com, { x: 0, y: 0 }, 0, LENGTH, { inertia, momentum: inertia * spin });
  assert(Math.abs(result.body.omega) < Math.abs(spin), 'gripping a stationary bar must absorb a pure body spin');
  assert(result.body.omega * spin > 0, 'a pure-spin acquisition must not invent a reversal');
  assert(bar.omega * spin < 0, 'the bar must receive the opposite angular reaction');
}

// Release effort is axial along the athlete/bar line. It may add muscular
// energy, but the receiving bar must take the equal/opposite linear and spin
// impulse so total angular momentum remains unchanged.
let maxReleaseError = 0;
for (let index = 0; index < 400; index++) {
  const time = random() * 10;
  const bar = { x: 0, bx: 0, py: 6.2, theta: (random() - 0.5) * 2, omega: (random() - 0.5) * 4 };
  const body = { length: 1.0 + random() * 0.7, angle: (random() - 0.5) * 1.5, omega: (random() - 0.5) * 4, lengthV: 0 };
  if (index % 2) Object.assign(bar, { mv: 0.6, mvSpd: 0.8, mvPh: random() * 6.2 });
  const pivot = { x: pivotMotion(bar, time).x, y: bar.py };
  const barBefore = freeBarPoint(bar, time, LENGTH);
  const com = suspensionPoint(bar, body, time, LENGTH);
  const initialSpin = (random() - 0.5) * 1.4;
  const strength = random() * 2.6;
  const impulseVelocity = { x: -Math.sin(body.angle) * strength, y: Math.cos(body.angle) * strength };
  const spinImpulse = (random() - 0.5) * 1.6;
  const before = BAR_MASS * cross(relative(barBefore, pivot), { x: barBefore.vx, y: barBefore.vy })
    + ATHLETE_MASS * cross(relative(com, pivot), { x: com.vx, y: com.vy }) + initialSpin;
  applyReleaseReaction(bar, body, impulseVelocity, spinImpulse, LENGTH);
  const afterBar = freeBarPoint(bar, time, LENGTH);
  const after = BAR_MASS * cross(relative(afterBar, pivot), { x: afterBar.vx, y: afterBar.vy })
    + ATHLETE_MASS * cross(relative(com, pivot), { x: com.vx + impulseVelocity.x, y: com.vy + impulseVelocity.y })
    + initialSpin + spinImpulse;
  const error = Math.abs(after - before);
  assert(error < 1e-9, `release ${index}: axial/spin impulse failed to react against the bar`);
  maxReleaseError = Math.max(maxReleaseError, error);
}
console.log(`PASS 400 axial/spin releases: angular-momentum error ${maxReleaseError}`);

// Assisted JUMP can deliberately apply a bounded two-dimensional departure
// impulse. Once it is not axial, the COM-to-hand lever arm also contributes to
// angular momentum; reacting only about the rope would silently lose that term.
let maxNonAxialReleaseError = 0;
for (let index = 0; index < 400; index++) {
  const time = random() * 10;
  const bar = { x: 0, bx: 0, py: 6.2, theta: (random() - .5) * 2, omega: (random() - .5) * 4 };
  const body = { length: 1 + random() * .7, angle: (random() - .5) * 1.5, omega: (random() - .5) * 4, lengthV: 0 };
  if (index % 2) Object.assign(bar, { mv: .6, mvSpd: .8, mvPh: random() * 6.2 });
  const pivot = { x: pivotMotion(bar, time).x, y: bar.py }, beforeBar = freeBarPoint(bar, time, LENGTH);
  const impulseLimit = [5.8, 6.4, 10.5][index % 3]; // normal, long traverse, monkey assist
  const com = suspensionPoint(bar, body, time, LENGTH), direction = random() * Math.PI * 2, strength = random() * impulseLimit;
  const impulse = { x: Math.cos(direction) * strength, y: Math.sin(direction) * strength };
  const spinBefore = (random() - .5) * 1.4, spinImpulse = (random() - .5) * 1.6;
  const before = BAR_MASS * cross(relative(beforeBar, pivot), { x: beforeBar.vx, y: beforeBar.vy })
    + ATHLETE_MASS * cross(relative(com, pivot), { x: com.vx, y: com.vy }) + spinBefore;
  const theta = bar.theta, phi = body.angle, radius = body.length;
  applyReleaseReaction(bar, body, impulse, spinImpulse, LENGTH);
  const afterBar = freeBarPoint(bar, time, LENGTH);
  const after = BAR_MASS * cross(relative(afterBar, pivot), { x: afterBar.vx, y: afterBar.vy })
    + ATHLETE_MASS * cross(relative(com, pivot), { x: com.vx + impulse.x, y: com.vy + impulse.y }) + spinBefore + spinImpulse;
  const error = Math.abs(after - before);
  assert(error < 1e-9, `non-axial release ${index}: full COM lever-arm reaction is missing`);
  assert.equal(bar.theta, theta, 'a departure impulse must not reposition the bar');
  assert.equal(body.angle, phi, 'a departure impulse must not change body position');
  assert.equal(body.length, radius, 'a departure impulse must not project the COM radius');
  maxNonAxialReleaseError = Math.max(maxNonAxialReleaseError, error);
}
console.log(`PASS 400 non-axial assisted releases up to 10.5m/s: full orbital/spin angular-momentum error ${maxNonAxialReleaseError}`);

// With no muscle drive and a fixed length/pivot, gravity and the saturated
// torsional spring exchange energy while damping removes it. This detects
// Coriolis/sign errors or energy servos that silently accelerate a free swing.
const bar = { x: 0, bx: 0, py: 6.2, theta: 0.7, omega: 0.35 };
const body = { length: 1.48, restLength: 1.48, lengthV: 0, angle: 0.1, omega: -0.2 };
const passiveEnergy = () => {
  const barPoint = freeBarPoint(bar, 0, LENGTH);
  const velocity = {
    x: barPoint.vx + body.length * body.omega * Math.cos(body.angle),
    y: barPoint.vy + body.length * body.omega * Math.sin(body.angle),
  };
  const angle = Math.atan2(Math.sin(bar.theta - body.angle), Math.cos(bar.theta - body.angle));
  const magnitude = Math.abs(angle);
  const spring = magnitude <= 1 ? 3 * angle ** 2 : 6 * magnitude - 3;
  return energy({ x: barPoint.vx, y: barPoint.vy }, BAR_MASS) + energy(velocity, ATHLETE_MASS)
    + (BAR_MASS + ATHLETE_MASS) * 9.81 * LENGTH * (1 - Math.cos(bar.theta))
    + ATHLETE_MASS * 9.81 * body.length * (1 - Math.cos(body.angle)) + spring;
};
let previous = passiveEnergy();
const initial = previous;
for (let index = 0; index < 1200; index++) {
  stepSuspension(bar, body, 1 / 120, index / 120, 0);
  const next = passiveEnergy();
  assert(next <= previous + 1e-7, `unforced step ${index}: the suspension gained energy`);
  previous = next;
}
assert(previous < initial);
console.log(`PASS passive suspension: energy dissipates from ${initial} to ${previous} over 10 simulated seconds`);

// Keeping the grip constraint loaded adds the athlete's real rotational
// inertia to the suspension. Verify passivity from Cartesian mass velocities,
// plus intrinsic spin, gravitational potential and the internal joint spring.
for (const inertia of [.15, .36, .70]) {
  const bar = { x: 0, bx: 0, py: 6.2, theta: .7, omega: .35 };
  const body = { length: 1.34, restLength: 1.34, lengthV: 0, angle: .1, omega: -.2, inertia, inertiaRate: 0, postureTorque: 0 };
  const totalEnergy = () => {
    const b = freeBarPoint(bar, 0, LENGTH), c = suspensionPoint(bar, body, 0, LENGTH);
    const delta = Math.atan2(Math.sin(bar.theta - body.angle), Math.cos(bar.theta - body.angle));
    const spring = Math.abs(delta) <= 1 ? 3 * delta ** 2 : 6 * Math.abs(delta) - 3;
    return energy({ x: b.vx, y: b.vy }, BAR_MASS) + energy({ x: c.vx, y: c.vy }, ATHLETE_MASS)
      + .5 * inertia * body.omega ** 2 + (BAR_MASS + ATHLETE_MASS) * 9.81 * LENGTH * (1 - Math.cos(bar.theta))
      + ATHLETE_MASS * 9.81 * body.length * (1 - Math.cos(body.angle)) + spring;
  };
  let previous = totalEnergy(); const initial = previous;
  for (let index = 0; index < 1200; index++) {
    stepSuspension(bar, body, 1 / 120, index / 120, 0);
    const next = totalEnergy();
    assert(next <= previous + 1e-7, `loaded-grip I=${inertia}, step ${index}: total energy increased`);
    previous = next;
  }
  assert(previous < initial, 'a loaded passive grip must dissipate energy');
}
console.log('PASS loaded-grip suspension: passive total energy dissipates for three athlete inertias');

const angularMomentumOf = (bar, body, intrinsic, time) => {
  const pivot = { x: pivotMotion(bar, time).x, y: bar.py };
  const b = freeBarPoint(bar, time, LENGTH), c = suspensionPoint(bar, body, time, LENGTH);
  return BAR_MASS * cross(relative(b, pivot), { x: b.vx, y: b.vy })
    + ATHLETE_MASS * cross(relative(c, pivot), { x: c.vx, y: c.vy }) + intrinsic;
};
const totalKineticOf = (bar, body, intrinsic, inertia, time) => {
  const pivot = pivotMotion(bar, time), b = freeBarPoint(bar, time, LENGTH), c = suspensionPoint(bar, body, time, LENGTH);
  return energy({ x: b.vx, y: b.vy }, BAR_MASS, pivot.vx)
    + energy({ x: c.vx, y: c.vy }, ATHLETE_MASS, pivot.vx) + intrinsic ** 2 / (2 * inertia);
};

// Resolve a loaded anatomical stop over an almost instantaneous step. Gravity
// and the model's external drag have bounded O(dt) effects; a lost spin or a
// position clamp would instead create a finite discrepancy here.
const impactDt = 1e-8;
let maxStopMomentumError = 0;
for (let index = 0; index < 300; index++) {
  const scale = index % 2 ? .92 : 1.06, inertia = bodyInertia(0, scale), side = index % 3 ? 1 : -1;
  const bar = { x: 0, bx: 0, py: 6.2, theta: (random() - .5) * 1.6, omega: (random() - .5) * 4 };
  const body = { length: (1.2 + random() * .14) * scale, lengthV: 0, angle: (random() - .5) * 1.2,
    omega: (random() - .5) * 4, initialGripOffset: 0 };
  body.restLength = body.length;
  const attitude = body.angle + side * (attachedAngleLimit(body, scale) - 1e-9);
  const spin = body.omega + side * (3 + random() * 3), momentum = inertia * spin;
  const initial = { theta: bar.theta, phi: body.angle, r: body.length, attitude,
    barOmega: bar.omega, bodyOmega: body.omega,
    H: angularMomentumOf(bar, body, momentum, 0), energy: totalKineticOf(bar, body, momentum, inertia, 0) };
  const result = stepAttached(bar, body, impactDt, 0, { attitude, momentum, scale });
  const error = Math.abs(angularMomentumOf(bar, body, result.momentum, impactDt) - initial.H);
  assert(body.stopCount > 0, 'an outward nearly touching state must acquire the anatomical stop');
  assert(error < 80 * impactDt, `stop ${index}: finite angular momentum loss at an internal stop`);
  assert(totalKineticOf(bar, body, result.momentum, inertia, impactDt) < initial.energy,
    `stop ${index}: impact must dissipate total kinetic energy`);
  assert(Math.abs(body.length - initial.r) < 1e-10, 'a stop must not project COM radial position');
  assert(Math.abs(bar.theta - initial.theta) <= (Math.abs(initial.barOmega) + Math.abs(bar.omega) + 1) * impactDt,
    'a stop must not project the bar angle');
  assert(Math.abs(body.angle - initial.phi) <= (Math.abs(initial.bodyOmega) + Math.abs(body.omega) + 1) * impactDt,
    'a stop must not project the COM angle');
  assert(Math.abs(result.attitude - initial.attitude) <= (Math.abs(spin) + Math.abs(result.momentum / inertia) + 1) * impactDt,
    'a stop must not reset the athlete attitude');
  maxStopMomentumError = Math.max(maxStopMomentumError, error);
}
console.log(`PASS 300 anatomical stop impacts: no position projection, dissipative energy, total momentum error ${maxStopMomentumError}`);

// A whole held phase must remain reachable, not only the instant of capture.
// Check Cartesian COM-to-shoulder-to-grip geometry independently of the stop's
// angle-limit calculation, for both athletes and both incoming spin signs.
let stopEvents = 0;
for (const scale of [.92, 1.06]) for (const theta of [-.3, 0, .3]) for (const vx of [3, 6, 9]) for (const spin of [-6, 0, 6]) {
  const bar = { x: 0, bx: 0, py: 6.2, theta, omega: 0 }, point = freeBarPoint(bar, 0, LENGTH);
  const inertia = bodyInertia(0, scale), radius = BODY_REST_LENGTH * scale;
  const capture = captureSuspension(bar, { x: point.x, y: point.y - radius }, { x: vx, y: -2 }, 0, LENGTH,
    { inertia, momentum: inertia * spin });
  const body = capture.body; body.restLength = radius;
  let attitude = body.angle, momentum = capture.angularMomentum;
  for (let step = 0; step < 480; step++) {
    const time = step / 120;
    const result = stepAttached(bar, body, 1 / 120, time, { attitude, momentum, drive: 1, holding: true, scale });
    attitude = result.attitude; momentum = result.momentum;
    const barPoint = freeBarPoint(bar, time + 1 / 120, LENGTH), com = suspensionPoint(bar, body, time + 1 / 120, LENGTH);
    const shoulder = { x: com.x - .5302 * scale * Math.sin(attitude), y: com.y + .5302 * scale * Math.cos(attitude) };
    assert(Math.hypot(shoulder.x - barPoint.x, shoulder.y - barPoint.y) <= .845 * scale + 1e-7,
      `${scale}/${theta}/${vx}/${spin}: held athlete exceeded anatomical arm reach at ${time}`);
    assert((body.stopEnergyGain || 0) <= 1e-8, 'a held stop must not inject impact energy');
  }
  stopEvents += body.stopCount || 0;
}
assert(stopEvents > 0, 'the held-phase matrix must exercise anatomical stops');
console.log(`PASS 54 held phases for four seconds: Cartesian anatomical reach retained (${stopEvents} stop acquisitions)`);

// A trajectory can touch the boundary and return before both the midpoint and
// end of one 1/120 step. It must still acquire the same internal stop detected
// by the shorter prefix; endpoint-only event detection would silently miss it.
{
  const bar = { x: 0, bx: 0, py: 6.2, theta: -.3, omega: 0 };
  const body = { length: 1.3, restLength: 1.3, lengthV: 0, angle: 0, omega: 0, initialGripOffset: 0 };
  const attitude = -(attachedAngleLimit(body) - 1e-7), momentum = bodyInertia(0) * -.01;
  const shortBar = { ...bar }, shortBody = { ...body };
  stepAttached(shortBar, shortBody, 1 / 960, 0, { attitude, momentum });
  assert(shortBody.stopCount > 0, 'regression fixture must actually cross in the first eighth of a step');
  stepAttached(bar, body, 1 / 120, 0, { attitude, momentum });
  assert(body.stopCount > 0, 'a short outward excursion must not be missed just because midpoint/end are inside');
}
console.log('PASS anatomical boundary events: the first-eighth excursion is detected at 1/120');
