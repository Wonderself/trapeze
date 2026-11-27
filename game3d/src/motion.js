// Deterministic acrobat choreography, independent of Three.js and frame rate.
// Coordinates describe the unscaled character; attached hands are solved by IK.
const clamp = (x, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, x));
const smooth = (a, b, x) => { const u = clamp((x - a) / (b - a)); return u * u * (3 - 2 * u); };
const mix = (a, b, t) => a + (b - a) * t;
const vec = (a, b, t) => a.map((v, i) => mix(v, b[i], t));

const AIR_KEYS = [
  // progress, pitch, hip lift, thigh, knee, ankle, arm targets in body space
  [0.00, -0.12, 0.055, 0.65, -1.10, -0.15, [[-0.34, 1.92, 0], [0.34, 1.92, 0]]],
  [0.16, -0.44, 0.000, -0.23, -0.10, 0.30, [[-0.24, 1.65, 0.45], [0.28, 1.60, 0.55]]],
  [0.40, -0.74, 0.010, -0.22, -0.16, 0.28, [[-0.23, 1.45, 0.72], [0.27, 1.50, 0.68]]],
  [0.58, -0.78, 0.025, 0.25, -0.70, 0.10, [[-0.25, 1.35, 0.78], [0.25, 1.43, 0.72]]],
  [0.80, -0.42, 0.020, -0.05, -0.30, 0.02, [[-0.28, 1.68, 0.32], [0.34, 1.67, 0.28]]],
  [1.00, -0.12, 0.035, 0.13, -0.34, -0.05, [[-0.34, 1.92, 0], [0.34, 1.92, 0]]],
];

export function sampleMotion(context = {}) {
  const {
    t = 0, state = 'swing', phase = state, holding = false, theta = 0,
    omega = 0, flightT = 0, duration = 0.85, catchAge = Infinity,
    anticipation, releaseAnticipation = 0.65, trick = false, trickAngle = 0,
    velocity = { x: 0, y: 0 }, incomingVelocity = velocity, incomingPitch = -0.12,
    catchTrickAngle = 0, catchOffset = { x: 0, y: 0 },
  } = context;
  const result = {
    phase, pitch: 0, yaw: 0.10, lift: 0, hipShift: 0, spine: 0,
    thighs: [0, 0], knees: [0, 0], ankles: [0, 0],
    headPitch: 0, headYaw: 0.12, hands: [[-0.34, 1.92, 0], [0.34, 1.92, 0]],
    anchor: 1, tuck: 0, spin: 0, offset: [0, 0, 0],
  };
  if (state === 'idle' || phase === 'idle' || state === 'salute' || phase === 'salute') {
    const breath = Math.sin(t * 1.8);
    result.phase = state; result.anchor = 0;
    result.pitch = breath * 0.009; result.lift = breath * 0.008;
    result.hands = [[-0.34, 0.03, 0.04], [0.34, 0.03, 0.04]];
    result.thighs = [0.025, -0.02]; result.knees = [-0.045, -0.045];
    if (state === 'salute' || phase === 'salute') {
      result.hands[1] = [0.43 + Math.sin(t * 5.5) * 0.065, 1.86, 0.07];
      result.headYaw = 0.08;
    }
    return result;
  }
  const isAir = state === 'fly' || ['launch', 'rise', 'apex', 'reach', 'fall'].includes(phase);
  if (isAir) {
    const u = clamp(flightT / Math.max(0.1, duration));
    let index = 0;
    while (index < AIR_KEYS.length - 2 && u > AIR_KEYS[index + 1][0]) index++;
    const a = AIR_KEYS[index], b = AIR_KEYS[index + 1];
    const blend = smooth(a[0], b[0], u);
    result.pitch = mix(a[1], b[1], blend);
    const tangentLean = -Math.atan2(Math.max(0, velocity.x || 0), Math.max(0.4, (velocity.y || 0) + 3)) * 0.10;
    result.pitch += tangentLean * Math.sin(u * Math.PI) * (1 - smooth(0.65, 0.95, u));
    result.lift = mix(a[2], b[2], blend);
    result.thighs = [mix(a[3], b[3], blend), mix(a[3], b[3], blend) * 0.88];
    result.knees = [mix(a[4], b[4], blend), mix(a[4], b[4], blend) * 0.9];
    result.ankles = [mix(a[5], b[5], blend), mix(a[5], b[5], blend)];
    result.hands = a[6].map((hand, side) => vec(hand, b[6][side], blend));
    // Preserve the actual loaded pose for a continuous release, then visibly
    // extend the hip/knee chain during the first 120–140ms of flight.
    const drive = 1 - smooth(0, Math.min(0.15, duration * 0.20), flightT);
    result.thighs = result.thighs.map(v => mix(v, 0.65 * releaseAnticipation, drive));
    result.knees = result.knees.map(v => mix(v, -1.10 * releaseAnticipation, drive));
    result.spine = -0.045 * drive;
    result.headPitch = -result.pitch * 0.25;
    result.headYaw = 0.04;
    result.yaw = 0.12 + 0.08 * Math.sin(u * Math.PI);
    // The released hands peel off naturally; they return above the shoulders
    // before contact. They never teleport to a newly-reset rig pose.
    result.anchor = Math.max(1 - smooth(0, 0.13, flightT), smooth(duration - 0.19, duration - 0.025, flightT));
    const tuck = trick ? smooth(0.02, 0.13, flightT) * (1 - smooth(duration - 0.31, duration - 0.10, flightT)) : 0;
    result.tuck = tuck;
    if (tuck > 0) {
      result.thighs = result.thighs.map(v => mix(v, 1.45, tuck));
      result.knees = result.knees.map(v => mix(v, -2.10, tuck));
      result.hands = result.hands.map((hand, side) => vec(hand, [(side ? 1 : -1) * 0.13, 0.57, 0.23], tuck));
      result.spine -= 0.18 * tuck;
      result.anchor *= 1 - tuck;
    }
    result.spin = trick ? trickAngle : 0;
    return result;
  }

  const load = Number.isFinite(anticipation) ? clamp(anticipation)
    : holding && omega > 0 ? smooth(-0.70, -0.18, theta) * (1 - smooth(0.12, 0.58, theta)) : 0;
  const swingPitch = clamp(-theta * 0.085 - omega * 0.015, -0.13, 0.13);
  result.phase = load > 0.15 ? 'anticipation' : 'swing';
  result.pitch = swingPitch - load * 0.07;
  result.lift = 0.055 * load;
  result.hipShift = 0.045 * load;
  result.spine = -0.035 * load;
  result.thighs = [0.65 * load, 0.59 * load];
  result.knees = [-1.10 * load, -1.02 * load];
  result.ankles = [-0.15 * load, -0.13 * load];
  result.headPitch = -result.pitch * 0.2;
  if (Number.isFinite(catchAge) && catchAge < 0.50) {
    // Arrival pose is continuous. The first 100ms bend knees and elbows under
    // load, followed by an elastic return into the next pendulum backswing.
    const impact = Math.sin(Math.PI * clamp(catchAge / 0.34));
    const recover = smooth(0.16, 0.50, catchAge);
    const speed = clamp(Math.hypot(incomingVelocity.x || 0, incomingVelocity.y || 0) / 10, 0.6, 1);
    result.phase = 'catch';
    result.pitch = mix(incomingPitch, result.pitch, recover);
    result.spin = catchTrickAngle * (1 - smooth(0, 0.28, catchAge));
    result.offset = [(catchOffset.x || 0) * Math.exp(-catchAge * 16), (catchOffset.y || 0) * Math.exp(-catchAge * 16), 0];
    result.lift = mix(0.035 + impact * 0.070 * speed, result.lift, recover);
    result.thighs = result.thighs.map(v => mix(0.13 + 0.52 * impact * speed, v, recover));
    result.knees = result.knees.map(v => mix(-0.34 - 0.90 * impact * speed, v, recover));
    result.ankles = result.ankles.map(v => mix(-0.05 - impact * 0.10, v, recover));
    result.spine = mix(-0.035 * impact, result.spine, recover);
  }
  return result;
}
