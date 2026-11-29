// Kinematics for one connected acrobat. The game owns the centre of mass and
// bar constraints; this module supplies small, continuous internal movements.
import {hasFigure,applyFigureChoreography} from './trick-choreography.js';
const clamp = (x, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, x));
const mix = (a, b, u) => a + (b - a) * u;
const smooth = (a, b, x) => { const u = clamp((x - a) / Math.max(1e-6, b - a)); return u * u * u * (10 + u * (-15 + 6 * u)); };
const smoothRate = (a, b, x) => { const u = clamp((x - a) / (b - a)); return u > 0 && u < 1 ? 30 * u * u * (u - 1) * (u - 1) / (b - a) : 0; };
const vector = (a, b, u) => a.map((v, i) => mix(v, b[i], u));
const pair = x => [x, x];
const finite = (x, fallback = 0) => Number.isFinite(x) ? x : fallback;
const copyPair = (values, fallback) => Array.isArray(values) && values.length === 2 ? [...values] : pair(fallback);
// Body-local reach, distinct from the world's bar height/GRIP_Y anchor.
const gripHands = () => [[-.34, 1.74, 0], [.34, 1.74, 0]];
const isMonkey = context => (context.encounter?.type || context.encounter?.kind) === 'monkey';
function shoulderFrame(pose) {
  const height = .54 + finite(pose.shoulderLift);
  return { y: .42 + finite(pose.lift) + height * Math.cos(finite(pose.spine)),
    z: finite(pose.hipShift) - height * Math.sin(finite(pose.spine)) };
}
function freeHands(pose, angle, radius = .69, spread = .43) {
  const shoulder = shoulderFrame(pose);
  return [-1, 1].map(side => [side * spread, shoulder.y + radius * Math.cos(angle), shoulder.z + radius * Math.sin(angle)]);
}
function carryPose(pose, source, amount) {
  for (const name of ['pitch', 'pitchRate', 'twist', 'yaw', 'lift', 'hipShift', 'spine', 'pelvisTwist', 'spineTwist', 'shoulderLift', 'headPitch', 'headYaw', 'elbowBias']) {
    pose[name] = mix(finite(source[name], pose[name]), pose[name], amount);
  }
  for (const name of ['thighs', 'knees', 'ankles', 'hipAbduction', 'hipTurnout']) {
    const values = copyPair(source[name], pose[name][0]);
    pose[name] = pose[name].map((value, i) => mix(values[i], value, amount));
  }
  const hands = source.actualHands || source.hands || pose.hands;
  pose.hands = pose.hands.map((hand, i) => vector(hands[i], hand, amount));
}

function finish(pose, context) {
  const physicalPitch=Number.isFinite(context.figure?.pitch)?context.figure.pitch:context.attitudeAngle;
  const physicalTwist=Number.isFinite(context.figure?.twist)?context.figure.twist:context.twistAngle;
  if(Number.isFinite(physicalTwist))pose.twist=physicalTwist;
  if (Number.isFinite(physicalPitch)) {
    // The mechanics owns unwrapped angular momentum. Choreography must never
    // steer that orientation or add an independent cosmetic trick rotation.
    pose.pitch = physicalPitch;
    pose.pitchRate = finite(context.figure?.rates?.pitch,finite(context.attitudeOmega, pose.pitchRate));
    pose.spin = 0;
    const facing = Math.atan2(Math.sin(pose.pitch), Math.cos(pose.pitch));
    const performing=hasFigure(context)&&context.figure.phase==='active';
    pose.headPitch = performing?pose.headPitch:clamp(-facing * .20, -.20, .20);
    if (context.state === 'fly' && context.com && context.gripBar) {
      const dx = context.gripBar.x - context.com.x, dy = context.gripBar.y - context.com.y;
      const gaze = clamp(Math.atan2(dy, Math.max(.2, dx)) - facing, -.20 - .10 * clamp(finite(context.launchPower)), .26);
      if(!performing)pose.headPitch = mix(finite(context.releasePose?.headPitch, pose.headPitch), gaze, smooth(.02, .24, finite(context.flightT)));
    }
    const charging = isMonkey(context) && finite(context.monkeyCharge) > 0;
    const wet = context.phase === 'water' || context.state === 'water';
    const target = wet ? (context.sharkTarget || context.lookTarget)
      : context.lookTarget || (charging ? context.encounter?.position : null);
    if (context.phase === 'fall' || context.state === 'fumble') {
      pose.headPitch = mix(finite(context.fallPose?.headPitch, pose.headPitch), clamp(-.18 - facing * .35, -.35, .12), smooth(0, .30, finite(context.fallAge)));
    }
    if (wet) pose.headPitch = mix(finite(context.waterPose?.headPitch, finite(context.fallPose?.headPitch, pose.headPitch)), clamp(.12 - facing * .6, -.30, .30), smooth(0, .38, finite(context.waterAge)));
    if ((charging || wet) && context.com && target && Number.isFinite(target.x) && Number.isFinite(target.y)) {
      const dx = target.x - context.com.x, dy = target.y - context.com.y;
      const attention = charging ? .65 * smooth(0, .25, finite(context.monkeyCharge)) : .65 * smooth(.25, .70, finite(context.waterAge));
      pose.headPitch = mix(pose.headPitch, clamp(Math.atan2(dy, Math.max(.3, Math.abs(dx))) - facing, -.30, .30), attention);
      pose.headYaw = mix(pose.headYaw, clamp(Math.atan2(-(finite(target.z) - finite(context.com.z)), Math.max(.5, Math.abs(dx))), -.38, .38), attention);
    }
  }
  const openingSource=context.openingPose||context.figure?.openingPose;
  if(hasFigure(context)&&context.figure.phase==='opening'&&Number.isFinite(openingSource?.headPitch)){
    pose.headPitch=mix(openingSource.headPitch,pose.headPitch,smooth(0,1,finite(pose.figureOpeningProgress)));
  }
  const catching = context.phase === 'catch' || (context.state === 'swing' && !['water', 'fall'].includes(context.phase));
  if (catching && Number.isFinite(context.catchAge) && context.catchAge >= 0 && context.catchAge < .42
    && Number.isFinite(context.incomingPose?.headPitch)) {
    // Meeting the bar changes support, not where the eyes look in one frame.
    pose.headPitch = mix(context.incomingPose.headPitch, pose.headPitch, smooth(0, .42, context.catchAge));
  }
  return pose;
}

function attachedPose(context) {
  const theta = finite(context.suspensionAngle, finite(context.bodySwingAngle, finite(context.theta)));
  const physicalSuspension = Number.isFinite(context.suspensionAngle) || Number.isFinite(context.bodySwingAngle);
  const omega = finite(context.suspensionOmega, finite(context.bodySwingOmega, finite(context.omega)));
  const suppliedLoad = Number.isFinite(context.anticipation) ? clamp(context.anticipation) : null;
  const balancing = context.holding || context.autoBalance;
  const beat = suppliedLoad ?? (balancing && omega > 0
    ? smooth(-.85, -.12, theta) * (1 - smooth(.08, .62, theta)) : 0);
  // A little radial shortening already requires a visible scapular set and
  // hollow. The response is continuous at zero, but reads before full charge.
  const set = balancing ? clamp(finite(context.setEffort)) : 0;
  const load = 1 - (1 - beat) * (1 - beat) * (1 - .42 * set);
  const traction = clamp((Math.cos(theta) + omega * omega * .31 - .35) / 1.9);
  // The whole body follows the real suspension. A modest hollow/sweep is an
  // internal hip action, not legs pedalling separately beneath a rigid torso.
  const lag = clamp(-omega * .018, -.055, .055);
  const pitch = physicalSuspension ? theta : theta * .24 - omega * .018;
  const monkey = isMonkey(context) ? smooth(0, .88, finite(context.monkeyCharge)) : 0;
  return {
    pitch, pitchRate: physicalSuspension ? omega : omega * .24,
    lift: load * .028 - traction * .008 + .022 * monkey,
    hipShift: load * .060 + .030 * monkey,
    spine: -.12 * load - .045 * monkey,
    thighs: pair(.49 * load + lag + .30 * monkey),
    knees: pair(-.065 - .31 * load - .025 * (1 - traction) - .27 * monkey),
    ankles: pair(.12 - .14 * load - .05 * monkey),
    hands: gripHands(),
    yaw: .025, headPitch: clamp(-pitch * .22, -.16, .16), headYaw: .025,
    shoulderLift: -.018 * traction + .030 * load + .018 * monkey,
    elbowBias: -.08 + .08 * (1 - traction) - .035 * load,
    supportLoad: traction,
    load: beat,
  };
}

function releasePose(context) {
  const snapshot = context.releasePose;
  if (snapshot && Number.isFinite(snapshot.pitch)) return snapshot;
  return attachedPose({
    holding: true, anticipation: finite(context.releaseAnticipation, .45),
    theta: finite(context.releaseTheta, .35), omega: finite(context.releaseOmega, 1.4),
  });
}

export function sampleMotion(context = {}) {
  const { state = 'swing', phase = state, character = 'marc' } = context;
  const t = finite(context.t), age = Math.max(0, finite(context.flightT));
  const duration = Math.max(.12, finite(context.duration, .85));
  const velocity = context.velocity || { x: 0, y: 0 };
  const result = {
    phase, pitch: 0, pitchRate: 0, twist: 0, yaw: .025, lift: 0, hipShift: 0, spine: 0, pelvisTwist: 0, spineTwist: 0,
    thighs: pair(0), knees: pair(0), ankles: pair(0), hipAbduction:pair(0),hipTurnout:pair(0),
    headPitch: 0, headYaw: .025, hands: gripHands(),
    anchor: 1, handGrip: 1, tuck: 0, spin: 0, offset: [0, 0, 0],
    breath: 0, shoulderLift: 0, stance: 0, elbowBias: 0, supportLoad: 0, reachIntent: 0, catchLoad: 0,
  };

  if (state === 'idle' || phase === 'idle' || state === 'salute' || phase === 'salute') {
    const personalPhase = character === 'claire' ? 1.3 : 0;
    const breath = Math.sin(t * 1.35 + personalPhase);
    result.phase = state === 'salute' || phase === 'salute' ? 'salute' : 'idle';
    result.anchor = 0;
    result.handGrip = 0;
    // Breathing changes the ribcage in the renderer. It never lifts the pelvis,
    // changes leg length or makes the two planted feet slide on the dock.
    result.breath = breath * .0035;
    result.stance = .025 * Math.sin(t * .19 + personalPhase);
    result.thighs = pair(.018); result.knees = pair(-.04); result.ankles = pair(.022);
    result.hands = [[-.29, .18, .06 + breath * .003], [.29, .18, .06 + breath * .003]];
    result.shoulderLift = breath * .0015;
    result.elbowBias = -.15;
    result.headPitch = -.015 + Math.sin(t * .31 + personalPhase) * .012;
    result.headYaw = .045 + Math.sin(t * .17 + personalPhase) * .055;
    if (result.phase === 'salute') {
      result.hands[1] = [.41 + Math.sin(t * 3.1) * .035, 1.68, .10];
      result.headYaw = .025;
    }
    return finish(result, context);
  }

  if (phase === 'fall' || state === 'fumble') {
    const source = context.fallPose || context.incomingPose || context.releasePose || {};
    const fallAge = Math.max(0, finite(context.fallAge, age));
    const descent = clamp(-finite(velocity.y) / 13), brace = smooth(.04, .34, fallAge);
    result.anchor = 0;
    result.handGrip = finite(source.handGrip, finite(source.anchor)) * (1 - smooth(0, .12, fallAge));
    result.pitch = finite(source.pitch, -.08);
    result.lift = -.015; result.spine = -.07 * descent; result.hipShift = .02 * descent;
    result.thighs = pair(.13 + .12 * descent); result.knees = pair(-.20 - .23 * descent); result.ankles = pair(.025);
    result.shoulderLift = .01 * descent;
    result.hands = freeHands(result, .68 + .42 * descent, .64, .45);
    result.headPitch = -.24 * descent; result.elbowBias = .10;
    result.tuck = finite(source.tuck) * (1 - brace);
    carryPose(result, source, brace);
    return finish(result, context);
  }

  if (phase === 'water' || state === 'water' || ['water-impact', 'swim', 'panic'].includes(phase)) {
    const waterAge = Math.max(0, finite(context.waterAge)), impact = clamp(finite(context.waterImpactSpeed, 8) / 13);
    const source = context.waterPose || context.fallPose || context.incomingPose || context.releasePose || {};
    const panic = context.waterPhase === 'panic' ? smooth(.55, 1.05, waterAge) : smooth(.70, 1.20, waterAge);
    const stroke = Math.sin(Math.max(0, waterAge - .18) * (6.0 + panic * 2.5)) * smooth(.16, .42, waterAge);
    result.phase = waterAge < .25 ? 'water-impact' : panic > .4 ? 'panic' : 'swim';
    result.anchor = 0; result.handGrip = finite(source.handGrip) * (1 - smooth(0, .12, waterAge));
    result.pitch = finite(source.pitch); result.spine = -.055 - .035 * panic;
    result.lift = .025 * Math.exp(-waterAge / .18) * impact;
    result.hipShift = .015;
    result.thighs = [.35 + .15 * stroke, .35 - .15 * stroke];
    result.knees = [-.74 - .18 * stroke, -.74 + .18 * stroke];
    result.ankles = [.08 - .08 * stroke, .08 + .08 * stroke];
    result.shoulderLift = .018 + .012 * panic;
    const shoulder = shoulderFrame(result);
    result.hands = [-1, 1].map((side, i) => {
      const beat = stroke * (i ? -1 : 1);
      return [side * (.46 + .065 * beat), shoulder.y - .14 + .15 * beat + .27 * panic,
        shoulder.z + .46 - .11 * beat];
    });
    result.headPitch = .12; result.headYaw = .08 * stroke * panic; result.elbowBias = .12;
    result.breath = .004 * Math.sin(waterAge * 9) * smooth(.20, .55, waterAge);
    carryPose(result, source, smooth(0, .22, waterAge));
    return finish(result, context);
  }

  const isAir = state === 'fly' || ['launch', 'rise', 'apex', 'reach'].includes(phase);
  if (isAir) {
    const source = releasePose(context), u = clamp(age / duration);
    const power = clamp(finite(context.launchPower));
    const extension = smooth(0, Math.min(.16 + .07 * power, duration * .24), age);
    const impulse = clamp(Math.hypot(finite(context.launchImpulse?.x), finite(context.launchImpulse?.y)) / 8);
    const followThrough = impulse * smooth(0, .08, age) * (1 - smooth(.14, .30, age));
    const remaining = Math.max(0, duration - age);
    const reach = Number.isFinite(context.reachAlpha) ? clamp(context.reachAlpha)
      : smooth(0, 1, 1 - remaining / Math.min(.22, duration * .32));
    const preparation = smooth(.18, .72, u);
    const hasCatchIntent = typeof context.grabArmed === 'boolean' || typeof context.catchRequested === 'boolean';
    const armed = context.grabArmed === true || context.catchRequested === true;
    // Intent can detail the fingers and eyes; it never manufactures a hand
    // constraint or delays a valid last-moment palm contact.
    result.reachIntent = hasCatchIntent ? Math.max(preparation, context.grabReady ? .60 : 0, armed ? 1 : 0) : preparation;
    const peel = 1 - smooth(0, Math.min(.09, duration * .16), age);
    const momentum = clamp(finite(source.pitchRate), -6, 6);
    // Extension raises rotational inertia after release. Keep the actual initial
    // attitude and angular rate; do not steer the torso from one canned keyframe
    // to another or rotate it because gravity changes the flight tangent.
    const angularTravel = .075 * (1 - Math.exp(-age / .10)) + age * .25;
    const carriedPitch = finite(source.pitch) + momentum * angularTravel;
    const angularEase = Math.tanh((carriedPitch - finite(source.pitch)) / .60);
    result.pitch = finite(source.pitch) + .60 * angularEase;
    result.pitchRate = momentum * (.75 * Math.exp(-age / .10) + .25) * (1 - angularEase * angularEase);
    let receiver = context.gripBar;
    if (!receiver && Array.isArray(context.gripTargets) && context.gripTargets.length === 2) {
      const points = context.gripTargets.map(point => Array.isArray(point) ? { x: point[0], y: point[1] } : point);
      receiver = { x: (points[0].x + points[1].x) / 2, y: (points[0].y + points[1].y) / 2 };
    }
    if (context.com && receiver && !Number.isFinite(context.attitudeAngle)) {
      // The flyer prepares for this receiver's actual angle, not a stock
      // upright pose. At contact the body line and its angular rate agree with
      // the new COM pendulum, avoiding a last-frame attitude correction.
      const dx = context.com.x - receiver.x, dy = receiver.y - context.com.y;
      const bearing = Math.atan2(dx, Math.max(.05, dy));
      const receiverVelocity = context.gripVelocity || context.receiverVelocity || {};
      const bearingRate = (dy * (finite(velocity.x) - finite(receiverVelocity.x))
        + dx * (finite(velocity.y) - finite(receiverVelocity.y))) / Math.max(.1, dx * dx + dy * dy);
      const alignment = smooth(.10, .95, u), alignmentRate = smoothRate(.10, .95, u) / duration;
      result.pitchRate = mix(result.pitchRate, bearingRate, alignment) + alignmentRate * (bearing - result.pitch);
      result.pitch = mix(result.pitch, bearing, alignment);
      result.receiverAngle = bearing;
    }
    const layout = Math.sin(Math.PI * u) * (1 - reach);
    const recoveryBeat=smooth(.13,.34,u)*(1-smooth(.48,.76,u));
    // Open the hip after the set, carry a slight arch, then close the ribcage
    // towards the hands. These are internal links around the physical COM.
    result.lift = mix(finite(source.lift), -.012, extension);
    result.hipShift = mix(finite(source.hipShift), -(.025 + .020 * power) * layout - .04 * followThrough - .012 * preparation, extension);
    result.spine = mix(finite(source.spine), (.045 + .035 * power) * layout - .035 * reach - .025 * preparation - .035*recoveryBeat + .08 * followThrough, extension);
    const thighs = copyPair(source.thighs, .10), knees = copyPair(source.knees, -.14), ankles = copyPair(source.ankles, .08);
    const speed = clamp(Math.hypot(finite(velocity.x), finite(velocity.y)) / 14);
    // Both legs form one long line. At the apex the flyer stays braced; there
    // is no gravity-free squat or decorative alternating bicycle movement.
    const trailing = -.045 - (.085 + .055 * power) * speed * layout + .075 * reach + .035 * preparation + .12*recoveryBeat - .07 * followThrough;
    result.thighs = thighs.map(value => mix(value, trailing, extension));
    result.knees = knees.map(value => mix(value, -.085 - .14*recoveryBeat - .025 * reach, extension));
    const pointed = .19 + .035 * power - (.095 + .035 * power) * smooth(.48, .94, u) + .05 * followThrough;
    result.ankles = ankles.map(value => mix(value, pointed, extension));
    // The long line continues through the shoulders. Keeping the hands low
    // would leave both elbows at a right angle throughout an ordinary flight.
    const armSweep = .10 + (.85 + .15 * power) * smooth(.04, .34 + .12 * power, age) * (1 - smooth(.46,.90,u));
    // Native anatomy is .43 upper arm + .38 forearm. Leave elbow reserve;
    // the old 1.065 target belonged to the discarded overlong arms.
    result.shoulderLift = mix(finite(source.shoulderLift), -.005, extension) + .016 * preparation + .01 * reach + .025 * followThrough;
    const forwardHands = freeHands(result, armSweep, .735 + .05 * preparation, .29);
    const sourceHands = source.actualHands || source.hands || gripHands();
    result.hands = sourceHands.map((hand, i) => vector(vector(hand, forwardHands[i], extension), gripHands()[i], reach));
    // The grip target now names the RECEIVER. Holding that constraint during
    // release would teleport the hands toward a bar several metres away.
    // Peel from the measured source palms freely; constrain only the reach.
    result.anchor = reach;
    result.handGrip = finite(source.handGrip, finite(source.anchor, 1)) * peel;
    result.yaw = mix(finite(source.yaw, .025), .015, extension);
    result.headPitch = clamp(-result.pitch * .28, -.22, .22);
    result.headYaw = mix(finite(source.headYaw, .025), .02, smooth(.02, .25, age));
    result.elbowBias = mix(finite(source.elbowBias, -.08), -.03, extension);

    const intentAge = Number.isFinite(context.trickAge) ? Math.max(0, context.trickAge) : age;
    const tuck = hasFigure(context)?0:Number.isFinite(context.tuckFraction) ? clamp(context.tuckFraction)
      : context.trick ? smooth(0, .13, intentAge) * (1 - smooth(duration - .32, duration - .12, age)) : 0;
    result.tuck = tuck;
    if (tuck > 0) {
      result.thighs = result.thighs.map(value => mix(value, 1.50, tuck));
      result.knees = result.knees.map(value => mix(value, -2.14, tuck));
      result.ankles = result.ankles.map(value => mix(value, .02, tuck));
      result.hands = result.hands.map((hand, i) => vector(hand, [(i ? 1 : -1) * .18, .48, .49], tuck));
      result.spine -= .17 * tuck;
      result.anchor *= 1 - tuck;
      result.reachIntent *= 1 - tuck;
    }
    result.spin = context.trick ? finite(context.trickAngle) : 0;
    applyFigureChoreography(result,context);
    return finish(result, context);
  }

  const hanging = attachedPose(context);
  Object.assign(result, hanging);
  result.phase = hanging.load > .12 ? 'anticipation' : 'swing';
  const catchAge = context.catchAge;
  if (Number.isFinite(catchAge) && catchAge >= 0 && catchAge < .75) {
    const source = context.incomingPose || {};
    const recovery = smooth(0, .46, catchAge);
    const shoulderRecovery = smooth(0, .30, catchAge);
    const hipRecovery = smooth(.025, .50, catchAge);
    const legRecovery = smooth(.045, .55, catchAge);
    const impact = Number.isFinite(context.impact) ? clamp(context.impact)
      : clamp(Math.hypot(finite(context.incomingVelocity?.x), finite(context.incomingVelocity?.y)) / 12, .15, 1);
    const elapsed = catchAge / .075;
    const absorption = elapsed * Math.exp(1 - elapsed) * (1 - smooth(.42, .72, catchAge));
    const reaction = clamp(impact + .20 * hanging.supportLoad);
    const incomingPitch = finite(source.pitch, finite(context.incomingPitch, -.08));
    const incomingRate = finite(source.pitchRate);
    result.phase = 'catch';
    result.pitch = mix(incomingPitch, hanging.pitch, recovery) + incomingRate * catchAge * Math.exp(-catchAge * 12) * (1 - recovery);
    const r = clamp(catchAge / .46);
    const recoveryRate = r > 0 && r < 1 ? 30 * r * r * (r - 1) * (r - 1) / .46 : 0;
    result.pitchRate = recoveryRate * (hanging.pitch - incomingPitch) + recovery * hanging.pitchRate
      + incomingRate * Math.exp(-catchAge * 12) * ((1 - catchAge * 12) * (1 - recovery) - catchAge * recoveryRate);
    result.yaw = mix(finite(source.yaw, hanging.yaw), hanging.yaw, recovery);
    result.spin = finite(context.catchTrickAngle) * (1 - smooth(0, .32, catchAge));
    result.lift = mix(finite(source.lift, -.012), hanging.lift, hipRecovery) + absorption * .045 * reaction;
    result.hipShift = mix(finite(source.hipShift, -.008), hanging.hipShift, hipRecovery) - absorption * .012 * reaction;
    result.spine = mix(finite(source.spine, -.018), hanging.spine, shoulderRecovery) - absorption * .025 * reaction;
    for (const [name, fallback, give] of [['thighs', -.045, .025], ['knees', -.085, -.085], ['ankles', .19, -.045]]) {
      const initial = copyPair(source[name], fallback);
      result[name] = initial.map((value, i) => mix(value, hanging[name][i], legRecovery) + absorption * give * reaction);
    }
    result.shoulderLift = mix(finite(source.shoulderLift, .005), hanging.shoulderLift, shoulderRecovery) - absorption * .025 * reaction;
    result.elbowBias = mix(finite(source.elbowBias, -.03), hanging.elbowBias, shoulderRecovery) + absorption * .10 * reaction;
    result.catchLoad = clamp(absorption * reaction);
    result.reachIntent = 1;
    for(const name of ['pelvisTwist','spineTwist'])result[name]=mix(finite(source[name]),0,recovery);
    for(const name of ['hipAbduction','hipTurnout'])result[name]=copyPair(source[name],0).map(value=>mix(value,0,legRecovery));
    result.handGrip = mix(finite(source.handGrip,1), 1, smooth(0, .07, catchAge));
    // The real COM solver owns catch displacement. Keep the legacy offset only
    // for callers without a physical suspension/COM, never apply it twice.
    const physical = Number.isFinite(context.suspensionAngle) || Number.isFinite(context.bodySwingAngle)
      || !!context.gripTargets || !!context.com || context.physicalCOM === true;
    if (!physical) result.offset = [finite(context.catchOffset?.x), finite(context.catchOffset?.y), 0].map(v => v * Math.exp(-catchAge * 16));
    result.headPitch = clamp(-result.pitch * .22, -.20, .20);
    result.anchor = 1;
  }
  if (isMonkey(context) && finite(context.monkeyCharge) > .01 && (!Number.isFinite(catchAge) || catchAge > .18)) result.phase = 'monkey-charge';
  return finish(result, context);
}
