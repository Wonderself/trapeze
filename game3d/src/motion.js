// Kinematics for one connected acrobat. The game owns the centre of mass and
// bar constraints; this module supplies small, continuous internal movements.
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

function finish(pose, context) {
  if (Number.isFinite(context.attitudeAngle)) {
    // The mechanics owns unwrapped angular momentum. Choreography must never
    // steer that orientation or add an independent cosmetic trick rotation.
    pose.pitch = context.attitudeAngle;
    pose.pitchRate = finite(context.attitudeOmega, pose.pitchRate);
    pose.spin = 0;
    const facing = Math.atan2(Math.sin(pose.pitch), Math.cos(pose.pitch));
    pose.headPitch = clamp(-facing * .20, -.20, .20);
    if (context.state === 'fly' && context.com && context.gripBar) {
      const dx = context.gripBar.x - context.com.x, dy = context.gripBar.y - context.com.y;
      const gaze = clamp(Math.atan2(dy, Math.max(.2, dx)) - facing, -.20, .26);
      pose.headPitch = mix(pose.headPitch, gaze, smooth(.04, .24, finite(context.flightT)));
    }
  }
  if (Number.isFinite(context.catchAge) && context.catchAge >= 0 && context.catchAge < .42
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
  return {
    pitch, pitchRate: physicalSuspension ? omega : omega * .24,
    lift: load * .028 - traction * .008,
    hipShift: load * .060,
    spine: -.12 * load,
    thighs: pair(.49 * load + lag),
    knees: pair(-.065 - .31 * load - .025 * (1 - traction)),
    ankles: pair(.12 - .14 * load),
    hands: gripHands(),
    yaw: .025, headPitch: clamp(-pitch * .22, -.16, .16), headYaw: .025,
    shoulderLift: -.018 * traction + .030 * load,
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
    phase, pitch: 0, pitchRate: 0, yaw: .025, lift: 0, hipShift: 0, spine: 0,
    thighs: pair(0), knees: pair(0), ankles: pair(0),
    headPitch: 0, headYaw: .025, hands: gripHands(),
    anchor: 1, handGrip: 1, tuck: 0, spin: 0, offset: [0, 0, 0],
    breath: 0, shoulderLift: 0, stance: 0, elbowBias: 0, supportLoad: 0,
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
    const source = context.incomingPose || context.releasePose || {};
    result.anchor = 0;
    result.handGrip = 0;
    result.pitch = finite(source.pitch, -.08) - clamp(finite(velocity.x) / 30, -.08, .08);
    result.thighs = pair(.035); result.knees = pair(-.16); result.ankles = pair(.035);
    result.hands = [[-.30, 1.26, .47], [.30, 1.26, .47]];
    result.headPitch = -.08; result.elbowBias = .06;
    result.spin = context.trick ? finite(context.trickAngle) : 0;
    return finish(result, context);
  }

  const isAir = state === 'fly' || ['launch', 'rise', 'apex', 'reach'].includes(phase);
  if (isAir) {
    const source = releasePose(context), u = clamp(age / duration);
    const extension = smooth(0, Math.min(.16, duration * .24), age);
    const remaining = Math.max(0, duration - age);
    const reach = Number.isFinite(context.reachAlpha) ? clamp(context.reachAlpha)
      : smooth(0, 1, 1 - remaining / Math.min(.22, duration * .32));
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
    // Open the hip after the set, carry a slight arch, then close the ribcage
    // towards the hands. These are internal links around the physical COM.
    result.lift = mix(finite(source.lift), -.012, extension);
    result.hipShift = mix(finite(source.hipShift), -.025 * layout, extension);
    result.spine = mix(finite(source.spine), .045 * layout - .035 * reach, extension);
    const thighs = copyPair(source.thighs, .10), knees = copyPair(source.knees, -.14), ankles = copyPair(source.ankles, .08);
    const speed = clamp(Math.hypot(finite(velocity.x), finite(velocity.y)) / 14);
    // Both legs form one long line. At the apex the flyer stays braced; there
    // is no gravity-free squat or decorative alternating bicycle movement.
    const trailing = -.045 - .085 * speed * layout + .075 * reach;
    result.thighs = thighs.map(value => mix(value, trailing, extension));
    result.knees = knees.map(value => mix(value, -.085 - .025 * reach, extension));
    const pointed = .19 - .095 * smooth(.48, .94, u);
    result.ankles = ankles.map(value => mix(value, pointed, extension));
    // The long line continues through the shoulders. Keeping the hands low
    // would leave both elbows at a right angle throughout an ordinary flight.
    const armSweep = .12 + .22 * smooth(.04, .38, age);
    // Native anatomy is .43 upper arm + .38 forearm. Leave elbow reserve;
    // the old 1.065 target belonged to the discarded overlong arms.
    result.shoulderLift = mix(finite(source.shoulderLift), -.005, extension) + .01 * reach;
    const shoulder = .54 + result.shoulderLift;
    const shoulderY = .42 + result.lift + shoulder * Math.cos(result.spine);
    const shoulderZ = result.hipShift - shoulder * Math.sin(result.spine);
    const armY = shoulderY + .785 * Math.cos(armSweep), armZ = shoulderZ + .785 * Math.sin(armSweep);
    const forwardHands = [[-.29, armY, armZ], [.29, armY, armZ]];
    const sourceHands = source.actualHands || source.hands || gripHands();
    result.hands = sourceHands.map((hand, i) => vector(vector(hand, forwardHands[i], extension), gripHands()[i], reach));
    // The grip target now names the RECEIVER. Holding that constraint during
    // release would teleport the hands toward a bar several metres away.
    // Peel from the measured source palms freely; constrain only the reach.
    result.anchor = reach;
    result.handGrip = Math.max(finite(source.handGrip, finite(source.anchor, 1)) * peel, smooth(.3, .95, reach));
    result.yaw = mix(finite(source.yaw, .025), .015, extension);
    result.headPitch = clamp(-result.pitch * .28, -.22, .22);
    result.headYaw = .02;
    result.elbowBias = mix(finite(source.elbowBias, -.08), -.03, extension);

    const intentAge = Number.isFinite(context.trickAge) ? Math.max(0, context.trickAge) : age;
    const tuck = Number.isFinite(context.tuckFraction) ? clamp(context.tuckFraction)
      : context.trick ? smooth(0, .13, intentAge) * (1 - smooth(duration - .32, duration - .12, age)) : 0;
    result.tuck = tuck;
    if (tuck > 0) {
      result.thighs = result.thighs.map(value => mix(value, 1.50, tuck));
      result.knees = result.knees.map(value => mix(value, -2.14, tuck));
      result.ankles = result.ankles.map(value => mix(value, .02, tuck));
      result.hands = result.hands.map((hand, i) => vector(hand, [(i ? 1 : -1) * .18, .48, .49], tuck));
      result.spine -= .17 * tuck;
      result.anchor *= 1 - tuck;
    }
    result.spin = context.trick ? finite(context.trickAngle) : 0;
    return finish(result, context);
  }

  const hanging = attachedPose(context);
  Object.assign(result, hanging);
  result.phase = hanging.load > .12 ? 'anticipation' : 'swing';
  const catchAge = context.catchAge;
  if (Number.isFinite(catchAge) && catchAge >= 0 && catchAge < .75) {
    const source = context.incomingPose || {};
    const recovery = smooth(0, .46, catchAge);
    const impact = Number.isFinite(context.impact) ? clamp(context.impact)
      : clamp(Math.hypot(finite(context.incomingVelocity?.x), finite(context.incomingVelocity?.y)) / 12, .15, 1);
    const elapsed = catchAge / .075;
    const absorption = elapsed * Math.exp(1 - elapsed) * (1 - smooth(.42, .72, catchAge));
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
    result.lift = mix(finite(source.lift, -.012), hanging.lift, recovery) + absorption * .045 * impact;
    result.hipShift = mix(finite(source.hipShift, -.008), hanging.hipShift, recovery);
    result.spine = mix(finite(source.spine, -.018), hanging.spine, recovery) - absorption * .025 * impact;
    for (const [name, fallback, give] of [['thighs', -.045, .025], ['knees', -.085, -.085], ['ankles', .19, -.045]]) {
      const initial = copyPair(source[name], fallback);
      result[name] = initial.map((value, i) => mix(value, hanging[name][i], recovery) + absorption * give * impact);
    }
    result.shoulderLift = mix(finite(source.shoulderLift, .005), hanging.shoulderLift, recovery) - absorption * .025 * impact;
    result.elbowBias = mix(finite(source.elbowBias, -.03), hanging.elbowBias, recovery) + absorption * .10 * impact;
    // The real COM solver owns catch displacement. Keep the legacy offset only
    // for callers without a physical suspension/COM, never apply it twice.
    const physical = Number.isFinite(context.suspensionAngle) || Number.isFinite(context.bodySwingAngle)
      || !!context.gripTargets || !!context.com || context.physicalCOM === true;
    if (!physical) result.offset = [finite(context.catchOffset?.x), finite(context.catchOffset?.y), 0].map(v => v * Math.exp(-catchAge * 16));
    result.headPitch = clamp(-result.pitch * .22, -.20, .20);
    result.anchor = 1;
  }
  return finish(result, context);
}
