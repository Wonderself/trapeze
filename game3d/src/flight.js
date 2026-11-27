// Deterministic suspension, ballistic flight and physically constrained capture.
// This pure module drives the game and the display-rate/course checks.
export const PHYSICS_DT = 1 / 120;

// Physical centre-of-mass model. The lightweight bar and the athlete are two
// coupled pendulums. Muscle torque is internal (equal and opposite); catches
// project velocities, never positions, onto the new hand constraint.
export const REAL_GRAVITY = 9.81;
// Calibrated on the adult rig with15° elbow flexion; these are COM→grip,
// not arbitrary origin offsets. Each athlete scales all three lengths.
export const BODY_REST_LENGTH = 1.3402;
export const BODY_REACH_MIN = 1.337;
export const BODY_REACH_MAX = 1.3435;
export const BAR_MASS = 0.22;
export const ATHLETE_MASS = 1;
const bounded = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
const wrapAngle = a => Math.atan2(Math.sin(a), Math.cos(a));

export function pivotMotion(bar, time) {
  if (!bar.mv) return { x: bar.bx ?? bar.x, vx: 0, ax: 0 };
  const phase = time * bar.mvSpd + bar.mvPh;
  return { x: bar.bx + Math.sin(phase) * bar.mv, vx: Math.cos(phase) * bar.mv * bar.mvSpd, ax: -Math.sin(phase) * bar.mv * bar.mvSpd ** 2 };
}
export function freeBarPoint(bar, time, length = 3.3) {
  const pivot = pivotMotion(bar, time);
  return { x: pivot.x + length * Math.sin(bar.theta), y: bar.py - length * Math.cos(bar.theta),
    vx: pivot.vx + length * bar.omega * Math.cos(bar.theta), vy: length * bar.omega * Math.sin(bar.theta) };
}
export function stepFreeBar(bar, dt, time, gravity = REAL_GRAVITY, length = 3.3) {
  const pivot = pivotMotion(bar, time);
  bar.omega += (-(gravity * Math.sin(bar.theta) + pivot.ax * Math.cos(bar.theta)) / length - 0.012 * bar.omega) * dt;
  bar.theta += bar.omega * dt;
  bar.x = pivotMotion(bar, time + dt).x;
}
export function suspensionPoint(bar, body, time, length = 3.3) {
  const point = freeBarPoint(bar, time, length), r = body.length;
  return { x: point.x + r * Math.sin(body.angle), y: point.y - r * Math.cos(body.angle),
    vx: point.vx + r * body.omega * Math.cos(body.angle) + (body.lengthV || 0) * Math.sin(body.angle), vy: point.vy + r * body.omega * Math.sin(body.angle) - (body.lengthV || 0) * Math.cos(body.angle) };
}
function suspensionDerivative(q, bar, body, time, drive, gravity, length) {
  const [theta, thetaV, phi, phiV, r, radialV] = q;
  const m1 = BAR_MASS, m2 = ATHLETE_MASS, delta = theta - phi;
  const rotationalInertia = body.inertiaStart !== undefined ? body.inertiaStart + (body.inertiaRate || 0) * (time - body.inertiaTime) : body.inertia || 0;
  const m11 = (m1 + m2) * length ** 2, m22 = m2 * r ** 2 + rotationalInertia, m12 = m2 * length * r * Math.cos(delta);
  const pivot = pivotMotion(bar, time);
  // A controlled set/sweep shifts the athlete relative to the bar. Holding adds
  // energy through this real joint torque; there is no amplitude/velocity servo.
  const restLength = body.restLength || BODY_REST_LENGTH;
  const barV = { x: length * thetaV * Math.cos(theta), y: length * thetaV * Math.sin(theta) };
  const comV = { x: barV.x + r * phiV * Math.cos(phi) + radialV * Math.sin(phi), y: barV.y + r * phiV * Math.sin(phi) - radialV * Math.cos(phi) };
  const energy = 0.5 * m1 * (barV.x ** 2 + barV.y ** 2) + 0.5 * m2 * (comV.x ** 2 + comV.y ** 2) + (m1 + m2) * gravity * length * (1 - Math.cos(theta)) + m2 * gravity * (restLength - r * Math.cos(phi));
  const budget = gravity * ((m1 + m2) * length + m2 * restLength) * (1 - Math.cos(1.18));
  const effort = drive * bounded((budget - energy) / (budget * 0.35), 0, 1);
  const radialTarget = restLength - effort * 0.28 * (0.5 + 0.5 * Math.tanh((theta + thetaV * 0.12) * thetaV / (theta * theta + thetaV * thetaV * (length + restLength) / gravity + 0.000001) * 6));
  const radialA = body.fixedLength ? 0 : bounded(120 * (radialTarget - r) - 18 * radialV, -4, 4);
  const joint = bounded(6.0 * wrapAngle(theta - phi) + 0.65 * (thetaV - phiV), -6, 6);
  const tau1 = -joint - 0.004 * m11 * thetaV;
  const tau2 = joint - 0.004 * m22 * phiV + (body.postureTorque || 0);
  const rhs1 = tau1 - m2 * length * r * Math.sin(delta) * phiV ** 2 - 2 * m2 * length * radialV * phiV * Math.cos(delta) + m2 * length * radialA * Math.sin(delta) - (m1 + m2) * gravity * length * Math.sin(theta) - (m1 + m2) * length * Math.cos(theta) * pivot.ax;
  const rhs2 = tau2 - (body.inertiaRate || 0) * phiV + m2 * length * r * Math.sin(delta) * thetaV ** 2 - 2 * m2 * r * radialV * phiV - m2 * gravity * r * Math.sin(phi) - m2 * r * Math.cos(phi) * pivot.ax;
  const determinant = m11 * m22 - m12 * m12;
  return [thetaV, (rhs1 * m22 - rhs2 * m12) / determinant, phiV, (rhs2 * m11 - rhs1 * m12) / determinant, radialV, radialA];
}
export function stepSuspension(bar, body, dt, time, drive = 0, gravity = REAL_GRAVITY, length = 3.3) {
  const q = [bar.theta, bar.omega, body.angle, body.omega, body.length, body.lengthV || 0];
  const plus = (a, b, scale) => a.map((v, i) => v + b[i] * scale);
  const k1 = suspensionDerivative(q, bar, body, time, drive, gravity, length);
  const k2 = suspensionDerivative(plus(q, k1, dt / 2), bar, body, time + dt / 2, drive, gravity, length);
  const k3 = suspensionDerivative(plus(q, k2, dt / 2), bar, body, time + dt / 2, drive, gravity, length);
  const k4 = suspensionDerivative(plus(q, k3, dt), bar, body, time + dt, drive, gravity, length);
  const next = q.map((v, i) => v + dt * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i]) / 6);
  [bar.theta, bar.omega, body.angle, body.omega, body.length, body.lengthV] = next;
  bar.x = pivotMotion(bar, time + dt).x;
}
export function kineticEnergy(bar, body, comVelocity, time, length = 3.3) {
  const point = freeBarPoint(bar, time, length), pivot = pivotMotion(bar, time);
  return 0.5 * BAR_MASS * ((point.vx - pivot.vx) ** 2 + point.vy ** 2) + 0.5 * ATHLETE_MASS * ((comVelocity.x - pivot.vx) ** 2 + comVelocity.y ** 2);
}
export function captureSuspension(bar, com, velocity, time, length = 3.3, spin = null) {
  const point = freeBarPoint(bar, time, length), pivot = pivotMotion(bar, time);
  const dx = com.x - point.x, dy = com.y - point.y;
  const body = { length: Math.hypot(dx, dy), lengthV: 0, angle: Math.atan2(dx, -dy), omega: 0 };
  const r = body.length, c = Math.cos(bar.theta - body.angle);
  const inertia = Math.max(0, spin?.inertia || 0), momentum = inertia ? spin.momentum || 0 : 0;
  body.inertia = inertia;
  const m11 = (BAR_MASS + ATHLETE_MASS) * length ** 2, m22 = ATHLETE_MASS * r ** 2 + inertia, m12 = ATHLETE_MASS * length * r * c;
  const vb = { x: point.vx - pivot.vx, y: point.vy }, vc = { x: velocity.x - pivot.vx, y: velocity.y };
  const p1 = length * (Math.cos(bar.theta) * (BAR_MASS * vb.x + ATHLETE_MASS * vc.x) + Math.sin(bar.theta) * (BAR_MASS * vb.y + ATHLETE_MASS * vc.y));
  const p2 = ATHLETE_MASS * r * (Math.cos(body.angle) * vc.x + Math.sin(body.angle) * vc.y) + momentum;
  const determinant = m11 * m22 - m12 * m12;
  const beforeEnergy = kineticEnergy(bar, body, velocity, time, length) + (inertia ? momentum * momentum / (2 * inertia) : 0);
  bar.omega = (p1 * m22 - p2 * m12) / determinant;
  body.omega = (p2 * m11 - p1 * m12) / determinant;
  const after = suspensionPoint(bar, body, time, length);
  const afterEnergy = kineticEnergy(bar, body, { x: after.vx, y: after.vy }, time, length) + 0.5 * inertia * body.omega ** 2;
  return { body, velocity: { x: after.vx, y: after.vy }, angularMomentum: inertia * body.omega, beforeEnergy, afterEnergy,
    displacement: Math.hypot(after.x - com.x, after.y - com.y), radialLoss: beforeEnergy - afterEnergy };
}

export function reachEnvelope(barPoint, com, velocity, skill = 0, scale = 1) {
  const dx = com.x - barPoint.x, dy = com.y - barPoint.y, radius = Math.hypot(dx, dy);
  const angle = Math.atan2(dx, -dy), rate = radius ? ((velocity.x - barPoint.vx) * dx + (velocity.y - barPoint.vy) * dy) / radius : Infinity;
  const minimum = (skill < 4 ? BODY_REST_LENGTH - .04 : BODY_REACH_MIN) * scale;
  return { radius, angle, radialSpeed: rate, reachable: radius >= minimum - 1e-7 && radius <= BODY_REACH_MAX * scale + 1e-7 && dy < -0.72 && Math.abs(angle) < 0.72 && rate > -1.1 && rate < 6.0 };
}

export function gripAlignmentAllowed(radius,alignment,skill=0,scale=1,forecast=false) {
  if(alignment>(skill<4?.25:forecast?.115:.14)+1e-8)return false;
  if(skill<4&&alignment>.12&&radius>(BODY_REST_LENGTH-.02)*scale+1e-7)return false;
  if(skill<4&&alignment>.20&&radius>(BODY_REST_LENGTH-.03)*scale+1e-7)return false;
  return true;
}

// The set impulse has ONE physical direction: towards the bar along the body
// line. We choose its strength within a visible, charged muscle limit, rather
// than solving arbitrary X/Y velocities to force an endpoint catch.
export function planReachLaunch({ com, velocity, bodyAngle, target, time, charge = 1, skill = 0, wind = 0, gravity = REAL_GRAVITY, scale = 1, attitudeAngle = bodyAngle, attitudeOmega = 0 }) {
  const forecast = { ...target }, samples = [];
  for (let i = 1; i <= 180; i++) {
    stepFreeBar(forecast, PHYSICS_DT, time + (i - 1) * PHYSICS_DT, gravity);
    const duration = i * PHYSICS_DT;
    if (duration >= 0.60) samples.push({ duration, point: freeBarPoint(forecast, time + duration), theta: forecast.theta });
  }
  let best = null;
  const maxImpulse = 0.8 + bounded(charge, 0, 1) * (skill < 4 ? 1.8 : 1.6);
  const direction = { x: -Math.sin(bodyAngle), y: Math.cos(bodyAngle) };
  const nominal = maxImpulse * 0.72;
  for (const sample of samples) {
    const t = sample.duration;
    const base = { x: com.x + velocity.x * t + 0.5 * wind * t * t - sample.point.x, y: com.y + velocity.y * t - 0.5 * gravity * t * t - sample.point.y };
    const along = base.x * direction.x + base.y * direction.y;
    const norm = base.x * base.x + base.y * base.y;
    const candidates = [0, maxImpulse, nominal];
    const minRadius = (skill < 4 ? BODY_REST_LENGTH - .04 : BODY_REACH_MIN) * scale;
    for (const radius of [minRadius + 0.003, (BODY_REST_LENGTH - .0205) * scale, BODY_REACH_MAX * scale - 0.003, BODY_REST_LENGTH * scale]) {
      const d = along * along - norm + radius * radius;
      if (d >= 0) { const root = Math.sqrt(d); candidates.push((-along - root) / t, (-along + root) / t); }
    }
    for (const impulse of candidates) {
      if (impulse < 0 || impulse > maxImpulse) continue;
      const launch = { x: velocity.x + direction.x * impulse, y: velocity.y + direction.y * impulse };
      if (launch.x < 4.5 || launch.y < 0.7) continue;
      const p = { x: sample.point.x + base.x + direction.x * impulse * t, y: sample.point.y + base.y + direction.y * impulse * t };
      const v = { x: launch.x + wind * t, y: launch.y - gravity * t };
      const reach = reachEnvelope(sample.point, p, v, skill, scale);
      if (!reach.reachable) continue;
      const setAngularVelocity = wrapAngle(reach.angle - attitudeAngle) / t;
      // Ordinary flight keeps the angular momentum acquired on the bar.
      // Reject a path needing an invisible angular braking impulse at lift-off.
      const decay = Math.exp(-0.012 * PHYSICS_DT);
      const rotation = attitudeOmega * PHYSICS_DT * decay * (1 - Math.exp(-0.012 * t)) / (1 - decay);
      const alignment = Math.abs(wrapAngle(reach.angle - attitudeAngle - rotation));
      if(!gripAlignmentAllowed(reach.radius,alignment,skill,scale,true))continue;
      const sync = Math.abs(wrapAngle(reach.angle - sample.theta));
      const cost = Math.abs(reach.radius - BODY_REST_LENGTH * scale) * 3 + sync * 0.5 + Math.abs(reach.radialSpeed) * 0.08 + Math.abs(impulse - nominal) * 0.12 + Math.abs(t - 0.95) * 0.35 + Math.abs(setAngularVelocity - attitudeOmega) * 0.15;
      if (!best || cost < best.cost) best = { duration: t, vx: launch.x, vy: launch.y, impulse, impulseVector: { x: direction.x * impulse, y: direction.y * impulse }, angularVelocity: setAngularVelocity, cost, reach, target: sample.point, sync,
        quality: reach.radius > (BODY_REST_LENGTH - .002) * scale && sync < 0.30 && Math.abs(reach.radialSpeed) < 3.4 ? 'perfect' : 'good' };
    }
  }
  return best;
}

export function applyReleaseReaction(bar, body, impulseVelocity, spinImpulse = 0, length = 3.3) {
  const angularReaction = ATHLETE_MASS * length * (Math.cos(bar.theta) * impulseVelocity.x + Math.sin(bar.theta) * impulseVelocity.y) + spinImpulse;
  const deltaOmega = -angularReaction / (BAR_MASS * length ** 2);
  bar.omega += deltaOmega;
  return deltaOmega;
}
// Measured mass-normalized inertias of the actual adult links at five tuck
// fractions. Monotone Hermite interpolation keeps rotation smooth and conserves H.
const BODY_INERTIA = [.35954551, .34147161, .28414112, .23324860, .18796548];
export function bodyInertia(tuck = 0, scale = 1) {
  const q = bounded(tuck, 0, 1) * 4, index = Math.min(3, Math.floor(q)), t = q - index;
  const slopes = BODY_INERTIA.slice(1).map((value, i) => value - BODY_INERTIA[i]);
  const tangent = i => i === 0 ? slopes[0] : i === 4 ? slopes[3] : 2 * slopes[i - 1] * slopes[i] / (slopes[i - 1] + slopes[i]);
  const h00 = 2*t*t*t-3*t*t+1, h10=t*t*t-2*t*t+t, h01=-2*t*t*t+3*t*t, h11=t*t*t-t*t;
  return (h00*BODY_INERTIA[index]+h10*tangent(index)+h01*BODY_INERTIA[index+1]+h11*tangent(index+1))*scale*scale;
}

// Athlete-controlled posture preparation. The reaction torque acts on the
// suspension before release; airborne angular momentum needs no correction.
export function swingSetTorque(bar, body, attitude, momentum, inertia, holding, figureCharge = 0) {
  const u = bounded((bar.theta + .75) / .9, 0, 1);
  const effort = holding ? u * u * (3 - 2 * u) * bounded(bar.omega / .5, 0, 1) : 0;
  const preparation = -.65 * effort;
  const error = wrapAngle(body.angle - attitude);
  return { effort, torque: bounded((error + preparation) * 5.5 + (body.omega - momentum / inertia) * 1.4, -2.4, 2.4) };
}

// A unilateral anatomical stop. Below the limit the torso is independent and
// can prepare counter-rotation. At the true time of contact, velocities alone
// are projected onto a rigid grip; the arm length and attitude offset then stay
// fixed until free dynamics pull back into the reachable region.
export function attachedAngleLimit(body, scale = 1) {
  const r = body.length / scale, shoulder = .5302, armAndScapula = .845;
  const cosine = (r*r + shoulder*shoulder - armAndScapula*armAndScapula) / (2*r*shoulder);
  return Math.max(.08, Math.acos(bounded(cosine,-1,1))-.10);
}
export function stepAttached(bar, body, dt, time, { attitude, momentum, drive = 0, holding = false, scale = 1, tuck = 0 }) {
  const inertia = bodyInertia(tuck, scale), oldInertia = body.previousInertia || body.inertia || inertia;
  if (body.initialGripOffset === undefined) body.initialGripOffset = Math.min(.25, Math.abs(wrapAngle(attitude-body.angle)));
  const violation = state => Math.abs(wrapAngle(state.attitude-state.body.angle))-attachedAngleLimit(state.body,scale);
  const free = (seconds) => {
    const b={...bar}, p={...body, inertia:0, inertiaStart:undefined, inertiaRate:0, fixedLength:false, braced:false};
    const {torque,effort}=swingSetTorque(b,p,attitude,momentum,oldInertia,holding);
    p.postureTorque=-torque;stepSuspension(b,p,seconds,time,drive);
    const H=momentum+torque*seconds, I=oldInertia+(inertia-oldInertia)*seconds/dt;
    return {bar:b,body:p,attitude:attitude+H/I*seconds,momentum:H,effort,braced:false};
  };
  const adopt = state => {
    Object.assign(bar,state.bar);Object.assign(body,state.body);body.previousInertia=inertia;
    return {attitude:state.attitude,momentum:state.momentum,effort:state.effort,braced:state.braced};
  };
  const coupled = (b,p,a,H,seconds,start,Istart) => {
    p.fixedLength=true;p.lengthV=0;p.postureTorque=0;
    p.inertiaStart=Istart;p.inertiaTime=start;p.inertiaRate=seconds?(inertia-Istart)/seconds:0;p.inertia=inertia;
    const phi=p.angle;if(seconds>1e-10)stepSuspension(b,p,seconds,start,0);
    p.braced=true;return {bar:b,body:p,attitude:a+p.angle-phi,momentum:inertia*p.omega,effort:0,braced:true};
  };
  const current={body,attitude};
  const h=1e-5*scale;
  const derivative=(attachedAngleLimit({...body,length:body.length+h},scale)-attachedAngleLimit({...body,length:body.length-h},scale))/(2*h);
  const delta=wrapAngle(attitude-body.angle);
  const outward=Math.sign(delta)*(momentum/oldInertia-body.omega)-derivative*(body.lengthV||0);
  // A2mrad safety margin is below a millimetre at the shoulder. Brace before
  // tiny exit/return excursions instead of correcting an already invalid pose.
  const nearStop=violation(current)>-.002 && outward>0;
  const samples=[];
  for(let i=1;i<=8;i++)samples.push(free(dt*i/8));
  const crossing=samples.findIndex(state=>violation(state)>0);
  const candidate=samples[7];
  if(!nearStop&&crossing<0)return adopt(candidate);
  if(body.braced)return adopt(coupled({...bar},{...body},attitude,momentum,dt,time,oldInertia));
  let lo=0,hi=nearStop?0:dt*(crossing+1)/8;
  if(!nearStop)lo=dt*crossing/8;
  if(!nearStop)for(let i=0;i<18;i++){const mid=(lo+hi)/2;if(violation(free(mid))<=-1e-8)lo=mid;else hi=mid;}
  const event=free(lo), Icontact=oldInertia+(inertia-oldInertia)*lo/dt;
  const com=suspensionPoint(event.bar,event.body,time+lo);
  const grip=captureSuspension(event.bar,com,{x:com.vx,y:com.vy},time+lo,3.3,{inertia:Icontact,momentum:event.momentum});
  Object.assign(event.body,grip.body,{restLength:body.restLength,initialGripOffset:body.initialGripOffset,stopCount:(body.stopCount||0)+1,stopEnergyGain:Math.max(body.stopEnergyGain||-Infinity,grip.afterEnergy-grip.beforeEnergy)});
  return adopt(coupled(event.bar,event.body,event.attitude,grip.angularMomentum,dt-lo,time+lo,Icontact));
}
