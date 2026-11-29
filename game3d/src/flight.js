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
  const budget = gravity * ((m1 + m2) * length + m2 * restLength) * (1 - Math.cos(.75));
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
  return { radius, angle, radialSpeed: rate, reachable: radius >= minimum - 1e-7 && radius <= BODY_REACH_MAX * scale + 1e-7 && dy < -0.72 && Math.abs(angle) < 0.72 && rate > -1.1 && rate < 12.5 };
}

export function gripAlignmentAllowed(radius,alignment,skill=0,scale=1,forecast=false) {
  if(alignment>(skill<4?.25:forecast?.115:.14)+1e-8)return false;
  if(skill<4&&alignment>.12&&radius>(BODY_REST_LENGTH-.02)*scale+1e-7)return false;
  if(skill<4&&alignment>.20&&radius>(BODY_REST_LENGTH-.03)*scale+1e-7)return false;
  return true;
}

// Accessible jump assist acts only at takeoff, against the supporting bar.
// A finite impulse selects a genuine ballistic arc. It never homes or moves a
// receiving bar/COM into place; the visible loading phase precedes this set.
export function launchProfile(encounter=null,effort=0){
 const type=encounter?.type||'swing',power=bounded(effort,0,1),monkey=type==='monkey';
 const minAir=monkey?2.60+.15*power:1.95+.35*power;
 // Charge requests the longer arc first. If the swing's current velocity
 // cannot supply it within the same impulse budget, leave promptly on a real
 // tap-length arc instead of trapping the player until another swing.
 const responsiveAir=monkey?minAir:minAir-.35*power;
 return {type,minAir,responsiveAir,maxAir:minAir+.18,preferredAir:minAir+.025,maxImpulse:monkey?17:14,maxSideImpulse:monkey?14:12,maxVy:monkey?15:13,minGrip:monkey?.28:.20,loadTime:.025,effort:power};
}
export function planReachLaunch({com,velocity,target,time,charge=1,skill=0,wind=0,gravity=REAL_GRAVITY,scale=1,attitudeAngle=0,encounter=null,effort=0}) {
 const profile=launchProfile(encounter,effort),forecast={...target};let best=null;
 for(let n=1;n<=Math.ceil(profile.maxAir/PHYSICS_DT);n++){
  stepFreeBar(forecast,PHYSICS_DT,time+(n-1)*PHYSICS_DT,gravity);const t=n*PHYSICS_DT;if(t<profile.responsiveAir)continue;
  const bar=freeBarPoint(forecast,time+t);
  for(const angle of[-.32,-.16,0,.16,.32]){
   const r=BODY_REST_LENGTH*scale,p={x:bar.x+r*Math.sin(angle),y:bar.y-r*Math.cos(angle)};
   const vx=(p.x-com.x-.5*wind*t*t)/t,vy=(p.y-com.y+.5*gravity*t*t)/t;
   const impulseVector={x:vx-velocity.x,y:vy-velocity.y},impulse=Math.hypot(impulseVector.x,impulseVector.y);
   if(impulse>profile.maxImpulse||Math.abs(impulseVector.x)>profile.maxSideImpulse||impulseVector.y<-3||vx<(.2-.15*profile.effort)||vx>10||vy<1.2||vy>profile.maxVy)continue;
   const v={x:vx+wind*t,y:vy-gravity*t},reach=reachEnvelope(bar,p,v,skill,scale);if(!reach.reachable)continue;
   const angularVelocity=Math.atan2(Math.sin(angle-attitudeAngle),Math.cos(angle-attitudeAngle))/t;if(Math.abs(angularVelocity)>3)continue;
   const ring=encounter?.ringCenter,planeTime=ring?(Math.abs(wind)<1e-8?(ring.x-com.x)/vx:(Math.sqrt(Math.max(0,vx*vx+2*wind*(ring.x-com.x)))-vx)/wind):0;
   const ringError=ring&&planeTime>0&&planeTime<t?Math.abs(com.y+vy*planeTime-.5*gravity*planeTime*planeTime-ring.y):0;
   const preferred=t>=profile.minAir;
   const cost=impulse*.25+Math.abs(t-profile.preferredAir)*2+Math.abs(reach.radialSpeed)*.15+Math.abs(angle)*.12+ringError*.8;
   if(!best||preferred&&!best.preferred||preferred===best.preferred&&cost<best.cost)best={preferred,durationFallback:!preferred,requestedAir:profile.minAir,duration:t,vx,vy,impulse,impulseVector,angularVelocity,cost,reach,target:bar,ringPredictedError:ringError,encounter:profile.type,launchPower:profile.type==='monkey'?1:profile.effort,launchMode:profile.type==='monkey'?'monkey':profile.effort>.5?'charged':'tap',effort:profile.effort,quality:Math.abs(reach.radialSpeed)<3.5?'perfect':'good'};
  }
 }return best;
}
export function applyReleaseReaction(bar, body, impulseVelocity, spinImpulse = 0, length = 3.3) {
  const angularReaction = ATHLETE_MASS * ((length * Math.cos(bar.theta) + body.length * Math.cos(body.angle)) * impulseVelocity.x + (length * Math.sin(bar.theta) + body.length * Math.sin(body.angle)) * impulseVelocity.y) + spinImpulse;
  const deltaOmega = -angularReaction / (BAR_MASS * length ** 2);
  bar.omega += deltaOmega;
  return deltaOmega;
}
// Measured mass-normalized inertias of the actual adult links at five tuck
// fractions. Monotone Hermite interpolation keeps rotation smooth and conserves H.
const BODY_INERTIA = [.35363352, .31256221, .25993701, .22654243, .17690943];
export function bodyInertia(tuck = 0, scale = 1) {
  const q = bounded(tuck, 0, 1) * 4, index = Math.min(3, Math.floor(q)), t = q - index;
  const slopes = BODY_INERTIA.slice(1).map((value, i) => value - BODY_INERTIA[i]);
  const tangent = i => i === 0 ? slopes[0] : i === 4 ? slopes[3] : 2 * slopes[i - 1] * slopes[i] / (slopes[i - 1] + slopes[i]);
  const h00 = 2*t*t*t-3*t*t+1, h10=t*t*t-2*t*t+t, h01=-2*t*t*t+3*t*t, h11=t*t*t-t*t;
  return (h00*BODY_INERTIA[index]+h10*tangent(index)+h01*BODY_INERTIA[index+1]+h11*tangent(index+1))*scale*scale;
}

// Measured native forms. The aerial motors are powered game assists, but their
// momentum passed into physical capture uses each shape's actual pitch inertia.
const TUCK_INERTIA=[.3326656118,.2842938051,.2396667845,.1907317739,.1399817644];
const FIGURE_INERTIA={layout:.2653323585,twist:.3065070996,pike:.1807409705,corkscrew:.2549538670};
// Ordinary 2.3 s reference flight, measured on both native rigs after the
// relaxed arm sweep. Relative-time interpolation remains an approximation.
const AIR_BODY_INERTIA=[[0,.352019727770],[.25/2.3,.299034830551],[.5/2.3,.260989878365],[.85/2.3,.260738661517],[1.2/2.3,.261885622310],[1.7/2.3,.287785444837],[2.05/2.3,.349845392296],[1,.349226744838]];
export function figureInertia(figure,scale=1){
 const opening=bounded(figure?.opening??1,0,1),q=bounded(figure?.fold||0,0,1),type=figure?.type;
 const index=Math.min(3,Math.floor(q*4)),t=q*4-index;
 const folded=type==='tuck'?TUCK_INERTIA[index]+(TUCK_INERTIA[index+1]-TUCK_INERTIA[index])*t:type==='star'?.19718848+(.34040514-.19718848)*Math.sin(figure.twist||0)**2:(FIGURE_INERTIA[type]??.35363352);
 // Measured loose knees/arms soften the ordinary aerial shape; reaching
 // lengthens it again. These fractions scale with the real flight duration.
 const u=bounded((figure?.flightT||0)/Math.max(.01,figure?.duration||1),0,1);let normal=AIR_BODY_INERTIA[AIR_BODY_INERTIA.length-1][1];
 for(let i=1;i<AIR_BODY_INERTIA.length;i++)if(u<=AIR_BODY_INERTIA[i][0]){const a=AIR_BODY_INERTIA[i-1],b=AIR_BODY_INERTIA[i],v=bounded((u-a[0])/(b[0]-a[0]),0,1),smooth=v*v*(3-2*v);normal=a[1]+(b[1]-a[1])*smooth;break;}
 return (folded*(1-opening)+normal*opening)*scale*scale;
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
  // In a deeply loaded short hang the flexed hips/knees shift the anatomical
  // shoulder relative to the COM. The simple two-link triangle otherwise
  // permits a few millimetres beyond native arm/scapular reach. Brace earlier
  // through the physical constraint; long hangs and capture keep their limit.
  const short = bounded((1.14-r)/.11,0,1), reserve = .115 + .04*short*short*(3-2*short);
  return Math.max(.08, Math.acos(bounded(cosine,-1,1))-reserve);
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

// A voluntary dive waits until the athlete's entire ballistic descent clears
// the starting pier. The wait changes neither velocity nor position.
export function diveClearsPlatform(position,velocity,platform){
 const left=platform.x-platform.width/2,right=platform.x+platform.width/2,deck=platform.y;
 const descendingTime=level=>Math.max(0,(velocity.y+Math.sqrt(Math.max(0,velocity.y*velocity.y+2*REAL_GRAVITY*(position.y-level))))/REAL_GRAVITY);
 const first=descendingTime(deck+1.45),last=descendingTime(deck-1.45);
 const a=position.x+velocity.x*first,b=position.x+velocity.x*last,min=Math.min(a,b),max=Math.max(a,b),margin=Math.max(left-max-1.45,min-right-1.45);
 return {clear:margin>=0,margin,first,last,span:[min,max]};
}

// Continuous entry under water drag/buoyancy. Position and velocity at impact
// are retained; the body resurfaces before the cartoon shark arrives.
export function sampleWaterEntry(entry,age,seaY=-8.35){
 const t=Math.max(0,age),target=seaY-.30,a=entry.position.y-target,b=entry.velocity.y+7*a,e=Math.exp(-7*t);
 const angleTarget=entry.angle+wrapAngle(.20-entry.angle),aa=entry.angle-angleTarget,ab=entry.omega+6*aa,ae=Math.exp(-6*t);
 const twist0=entry.twist||0,twistTarget=twist0+wrapAngle(-twist0),ta=twist0-twistTarget,tb=(entry.twistRate||0)+6*ta;
 return {x:entry.position.x+entry.velocity.x*(1-Math.exp(-4*t))/4,y:target+(a+b*t)*e,vx:entry.velocity.x*Math.exp(-4*t),vy:(b-7*(a+b*t))*e,
  angle:angleTarget+(aa+ab*t)*ae,omega:(ab-6*(aa+ab*t))*ae,twist:twistTarget+(ta+tb*t)*ae,twistRate:(tb-6*(ta+tb*t))*ae};
}

// An optional arcade maneuver, not a claim of torque-free human dynamics.
// Only attitude is assisted; COM remains on its original ballistic trajectory.
// Quintic endpoints preserve angle/velocity and finish extended before contact.
export function createSalto({angle,omega,targetAngle,remaining}) {
  const duration=remaining-.055;if(duration<.32)return null;
  const target=angle+wrapAngle(targetAngle-angle)-Math.PI*2,delta=target-angle,v=omega*duration;
  const coefficients=[angle,v,0,10*delta-6*v,-15*delta+8*v,6*delta-3*v];
  const plan={duration,coefficients};
  for(let i=0;i<=30;i++)if(Math.abs(sampleSalto(plan,duration*i/30).omega)>36)return null;
  return plan;
}
export function sampleSalto(plan,age) {
  const u=bounded(age/plan.duration,0,1),c=plan.coefficients;
  const angle=c[0]+c[1]*u+c[3]*u**3+c[4]*u**4+c[5]*u**5;
  const omega=(c[1]+3*c[3]*u*u+4*c[4]*u**3+5*c[5]*u**4)/plan.duration;
  const ease=x=>{const q=bounded(x,0,1);return q*q*(3-2*q);};
  const tuck=ease(u/.18)*(1-ease((u-.30)/.38));
  return {angle,omega,tuck,done:u>=1};
}
export const MIN_GRIP_TIME=.52;
export const JUMP_LOAD_TIME=.14;
