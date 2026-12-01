// Kinematics for one connected acrobat. The game owns the centre of mass and
// bar constraints; this module supplies small, continuous internal movements.
import {hasFigure,applyFigureChoreography,interpolateHandsAroundShoulders,elbowHintsForPose} from './trick-choreography.js';
import {articulateSuspendedLegs,articulateFreeLegs,carryLowerBodyMomentum,advancePoseSample,measureLowerBodyRates} from './lower-body-motion.js';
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
  if(source.elbowHints)pose.elbowHints=elbowHintsForPose(pose).map((point,i)=>vector(source.elbowHints[i],point,amount));
}

// Rendering can distribute a shoulder/forearm action over richer bones while
// the anatomical proxy, lengths and palm constraints remain authoritative.
// These are absolute, pose-derived targets, not another integrated body motion.
function renderArticulation(pose,context){
  const state=context.state||'swing',phase=context.phase||state;
  const air=state==='fly'||['launch','rise','apex','reach'].includes(phase),wet=state==='water'||['water','water-impact','swim','panic'].includes(phase);
  const falling=state==='fumble'||phase==='fall';
  const catchAge=finite(context.catchAge,Infinity),recentCatch=state==='swing'&&!wet&&!falling&&catchAge>=0&&catchAge<1.1;
  const grip=clamp(finite(pose.handGrip,pose.anchor)),reach=clamp(finite(pose.reachIntent,pose.anchor));
  const charge=clamp(context.charging?finite(context.chargeProgress):0),load=clamp(finite(pose.catchLoad));
  const effort=clamp(.50*charge+.35*finite(context.setEffort)+.25*finite(context.anticipation)+.35*load);
  const attention=clamp(air?.45+.55*reach:recentCatch?.85:wet?.45:charge*.65+.20);
  const relief=recentCatch?smooth(.12,.30,catchAge)*(1-smooth(.45,.95,catchAge))*(1-.75*charge):0;
  const surprise=falling?smooth(0,.14,finite(context.fallAge))*(1-.25*smooth(.25,.70,finite(context.fallAge)))
    :wet?smooth(.35,.80,finite(context.waterAge)):0;
  pose.faceIntent={attention,effort,relief,surprise};
  const origin=shoulderFrame(pose);
  pose.clavicleLift=[];pose.shoulderRoll=[];pose.forearmPronation=[];
  for(let i=0;i<2;i++){
    const side=i?1:-1,hand=pose.hands[i],x=hand[0]-side*.25,y=hand[1]-origin.y,z=hand[2]-origin.z;
    const length=Math.max(.001,Math.hypot(x,y,z)),elevation=Math.acos(clamp(-y/length,-1,1));
    const raised=smooth(.60,2.55,elevation),forward=clamp(z/length,-1,1);
    pose.clavicleLift[i]=clamp(.014*raised+.004*effort-.003*load,-.018,.018);
    pose.shoulderRoll[i]=side*(.105*raised+.035*forward*(1-raised));
    // A hanging/receiving palm stays fixed. Released forearms turn gently
    // alongside the ribs, rather than putting all pronation in the wrist.
    pose.forearmPronation[i]=-side*(.22+.28*(1-raised))*(1-grip)*(1-.72*reach)||0;
  }
  let source,age=0,duration=.18;
  const figure=context.figure;
  if(air&&figure&&['opening','open'].includes(figure.phase)){
    source=context.openingPose||figure.openingPose;age=finite(figure.openAge);duration=.30;
  }else if(air&&figure?.phase==='active'){
    source=context.figurePose||figure.sourcePose;age=finite(figure.age);duration=.26;
  }else if(air){source=context.releasePose;age=finite(context.flightT);}
  else if(recentCatch){source=context.incomingPose;age=catchAge;duration=.26;}
  else if(falling){source=context.fallPose;age=finite(context.fallAge);}
  else if(wet){source=context.waterPose||context.fallPose;age=finite(context.waterAge);duration=.28;}
  if(source){
    const amount=smooth(0,duration,age);
    for(const key of ['clavicleLift','shoulderRoll','forearmPronation'])if(source[key])pose[key]=pose[key].map((value,i)=>mix(finite(source[key][i],value),value,amount));
    if(source.faceIntent)for(const key of Object.keys(pose.faceIntent))pose.faceIntent[key]=mix(finite(source.faceIntent[key],pose.faceIntent[key]),pose.faceIntent[key],amount);
  }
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
  renderArticulation(pose,context);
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
  const charge=clamp(context.charging?finite(context.chargeProgress):context.jumpQueued?finite(context.launchEffort):0);
  // Charge is the same normalized effort as the launch controller, not a
  // second clock. With a quick press the shoulder sets first; the pelvis then
  // hollows and the knees gather the lower legs into that same short action.
  const shoulderCharge=smooth(0,.52,charge),hipCharge=smooth(.08,.86,charge),kneeCharge=smooth(.20,1,charge);
  const shoulderSet=shoulderCharge*(1-hipCharge);
  const traction = clamp((Math.cos(theta) + omega * omega * .31 - .35) / 1.9);
  // The whole body follows the real suspension. A modest hollow/sweep is an
  // internal hip action, not legs pedalling separately beneath a rigid torso.
  const lag = clamp(-omega * .018, -.055, .055);
  const pitch = physicalSuspension ? theta : theta * .24 - omega * .018;
  const monkey = isMonkey(context) ? smooth(0, .88, finite(context.monkeyCharge)) : 0;
  const pose={
    pitch, pitchRate: physicalSuspension ? omega : omega * .24,
    lift: load * .022 - traction * .008 + .012*hipCharge - .008*shoulderSet + .012 * monkey,
    hipShift: load * .040 + .015*hipCharge + .020 * monkey,
    spine: -.10 * load - .030*hipCharge - .025*shoulderSet - .025 * monkey,
    thighs: pair(.10 + .25*load + .12*hipCharge + lag + .08*monkey),
    knees: pair(-.30 - .43*load - .23*kneeCharge - .07*(1-traction) - .16*monkey),
    ankles: pair(.12 - .10 * load - .035*kneeCharge - .04 * monkey),
    hands: gripHands(),
    yaw: .025, headPitch: clamp(-pitch * .22, -.16, .16), headYaw: .025,
    // Moving shoulders yield into the swing; a motionless loaded suspension
    // keeps its genuinely long native arms rather than holding a curl.
    shoulderLift: .014*clamp(Math.abs(omega)/.9) - .018 * traction + .038 * load + .016*shoulderCharge + .018 * monkey,
    elbowBias: -.08 + .08 * (1 - traction) - .035 * load,
    supportLoad: traction,
    load: beat,
  };
  return articulateSuspendedLegs(pose,{theta,omega,load,hipCharge});
}

function releasePose(context) {
  const snapshot = context.releasePose;
  if (snapshot && Number.isFinite(snapshot.pitch)) return snapshot;
  return attachedPose({
    holding: true, anticipation: finite(context.releaseAnticipation, .45),
    theta: finite(context.releaseTheta, .35), omega: finite(context.releaseOmega, 1.4),
  });
}

function sampleMotionPose(context = {}) {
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
    carryLowerBodyMomentum(result,source,fallAge,.34);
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
    carryLowerBodyMomentum(result,source,waterAge,.22);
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
    const hipOut=smooth(0,Math.min(.25,duration*.24),age);
    const kneeOut=smooth(.08,Math.min(.42,duration*.38),age);
    const airSpeed=clamp(Math.hypot(finite(velocity.x),finite(velocity.y))/16);
    const recoil=impulse*Math.sin(age*7.5)*Math.exp(-age/.80);
    const drive=clamp(.40+.35*finite(context.launchEffort)+.25*impulse);
    // One short force-out passes through the connected chain. Hips lengthen
    // first, knees follow, toes finish it; the legs then yield to air speed.
    // These are internal joint actions, never an extra root launch or spin.
    const hipDrive=drive*smooth(0,.08,age)*(1-smooth(.14,.30,age));
    const kneeDrive=drive*smooth(.045,.15,age)*(1-smooth(.23,.43,age));
    const footDrive=drive*smooth(.08,.21,age)*(1-smooth(.30,.52,age));
    const kneeSoft=clamp(.53+.24*airSpeed+.12*recoil,.50,.87);
    // A single trailing leg belongs to the force-out and returns with the
    // receiving preparation. It is not an alternating walk cycle in the air.
    const legLead=character==='claire'?-1:1;
    const legTrail=Math.sin(Math.PI*smooth(.06,Math.max(.35,duration-.18),age));
    const sideLag=.036*legLead*drive*legTrail*(1-reach);
    // A released leg is not a rod. Hips lead, knees follow, then the ankles
    // settle. Both legs share the same impulse; one trails by only a few degrees.
    const thighs=copyPair(source.thighs,.25),knees=copyPair(source.knees,-.65),ankles=copyPair(source.ankles,.08);
    const hipTarget=.14+.38*(kneeSoft-.4)+.025*airSpeed+.035*recoil-.12*hipDrive;
    result.thighs=thighs.map((value,i)=>mix(value,hipTarget+(i?1:-1)*sideLag*.45,hipOut));
    result.knees=knees.map((value,i)=>mix(value,-kneeSoft+.20*kneeDrive+(i?1:-1)*sideLag,kneeOut));
    result.ankles=ankles.map((value,i)=>mix(value,.14+.07*recoil+.09*footDrive-.045*preparation+(i?1:-1)*sideLag*.4,smooth(.10,.48,age)));
    result.lift=mix(finite(source.lift),-.008+.009*recoil,hipOut);
    result.hipShift=mix(finite(source.hipShift),.022*airSpeed-.012*recoil-.008*preparation,hipOut);
    result.spine=mix(finite(source.spine),-.035-.045*recoil-.025*preparation+.035*followThrough+.025*hipDrive,hipOut);
    result.pelvisTwist=mix(finite(source.pelvisTwist),.012*recoil,hipOut);
    result.spineTwist=mix(finite(source.spineTwist),-.025*recoil,hipOut);
    result.hipAbduction=copyPair(source.hipAbduction,0).map(value=>mix(value,.035+.015*airSpeed,hipOut));
    result.hipTurnout=copyPair(source.hipTurnout,0).map(value=>mix(value,.02,hipOut));
    articulateFreeLegs(result,context);
    carryLowerBodyMomentum(result,source,age,.48);
    // One shoulder releases a fraction earlier; the other follows through the
    // same gesture. No free-running cycle, and receiver IK removes the offset.
    const lead=character==='claire'?-1:1;
    const sharedSweep=smooth(.035,.49,age)*(1-smooth(duration-.82,duration-.26,age));
    const armSweeps=[-1,1].map(side=>{const delay=side*lead*.018,individual=smooth(.035+delay,.49+delay,age)*(1-smooth(duration-.82+delay,duration-.26+delay,age));return mix(sharedSweep,individual,1-reach);});
    const armSweep=(armSweeps[0]+armSweeps[1])*.5;
    result.shoulderLift=mix(finite(source.shoulderLift),-.015,hipOut)+.025*preparation-.015*armSweep+.020*followThrough;
    // After the force-out the free hands travel below the chest alongside the
    // ribs, rather than staying parallel in front of the shoulders throughout
    // the arc. They return on the same shoulder path before real receiver IK.
    const radius=.745+.012*preparation+.016*armSweep;
    // Hands pass outside the head on a long shoulder arc, rather than folding
    // tightly in front of the face on the way back to the receiving bar.
    const sharedAngle=.15+(2.50+.10*power)*sharedSweep+.12*recoil;
    const forwardHands=[0,1].map(i=>{
      const side=i?1:-1,leadAngle=(2.50+.10*power)*(armSweeps[i]-sharedSweep)+side*lead*.05*armSweep*(1-reach);
      // Keep the expressive lead anatomical, even on a quick short-flight
      // sweep. A small held stagger belongs to this same gesture, not a kick.
      const angle=sharedAngle+.10*Math.tanh(leadAngle/.10)+side*.09*recoil;
      return freeHands(result,angle,radius+side*.012*recoil,.36)[i];
    });
    const forward={...result,hands:forwardHands};
    result.hands=interpolateHandsAroundShoulders(result,source,forward,smooth(.02,.32,age));
    result.hands=interpolateHandsAroundShoulders(result,{...result,hands:result.hands},{...result,hands:gripHands()},reach);
    // The grip target now names the RECEIVER. Holding that constraint during
    // release would teleport the hands toward a bar several metres away.
    // Peel from the measured source palms freely; constrain only the reach.
    result.anchor = reach;
    result.handGrip = finite(source.handGrip, finite(source.anchor, 1)) * peel;
    result.yaw = mix(finite(source.yaw, .025), .015, extension);
    result.headPitch = clamp(-result.pitch * .28, -.22, .22);
    result.headYaw = mix(finite(source.headYaw, .025), .02, smooth(.02, .25, age));
    result.elbowBias = mix(finite(source.elbowBias, -.08), -.03, extension);
    result.scapularOffsets=(context.releasePose?.scapularOffsets||[[0,0,0],[0,0,0]]).map(point=>point.map(value=>value*Math.exp(-age/.10)));
    result.elbowHints=[0,1].map(i=>elbowHintsForPose(result,armSweeps[i])[i]);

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
    const legRecovery = smooth(.065, .60, catchAge);
    const impact = Number.isFinite(context.impact) ? clamp(context.impact)
      : clamp(Math.hypot(finite(context.incomingVelocity?.x), finite(context.incomingVelocity?.y)) / 12, .15, 1);
    const pulse=peak=>{const elapsed=catchAge/peak;return elapsed*elapsed*Math.exp(2*(1-elapsed))*(1-smooth(.48,.73,catchAge));};
    const absorption=pulse(.075),hips=pulse(.13),legs=pulse(.185),feet=pulse(.24);
    const settleFade=1-smooth(.48,.73,catchAge);
    const settling=smooth(.14,.24,catchAge)*Math.sin(Math.max(0,catchAge-.16)*14)*Math.exp(-Math.max(0,catchAge-.16)/.18)*settleFade;
    const footSettling=smooth(.25,.34,catchAge)*Math.sin(Math.max(0,catchAge-.25)*14)*Math.exp(-Math.max(0,catchAge-.25)/.18)*settleFade;
    const reaction = clamp(.30 + .65*impact + .20 * hanging.supportLoad);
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
    result.lift = mix(finite(source.lift, -.012), hanging.lift, hipRecovery) + hips * .050 * reaction;
    result.hipShift = mix(finite(source.hipShift, -.008), hanging.hipShift, hipRecovery) - hips * .018 * reaction + settling*.008*reaction;
    result.spine = mix(finite(source.spine, -.018), hanging.spine, shoulderRecovery) - absorption * .040 * reaction + settling*.025*reaction;
    for (const [name, fallback, give, response] of [['thighs', .20, .12,hips], ['knees', -.45, -.27,legs], ['ankles', .10, -.13,feet]]) {
      const initial = copyPair(source[name], fallback);
      const recovery=name==='ankles'?smooth(.10,.66,catchAge):name==='thighs'?hipRecovery:legRecovery;
      result[name] = initial.map((value, i) => mix(value, hanging[name][i], recovery) + response * give * reaction + (name==='ankles'?.055*footSettling:name==='knees'?.025*settling:0)*reaction);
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
    carryLowerBodyMomentum(result,source,catchAge,.66);
  }
  if (isMonkey(context) && finite(context.monkeyCharge) > .01 && (!Number.isFinite(catchAge) || catchAge > .18)) result.phase = 'monkey-charge';
  return finish(result, context);
}

export function sampleMotion(context={}){
  const pose=sampleMotionPose(context),dt=.0001,ahead=sampleMotionPose(advancePoseSample(context,dt));
  // Stateless local derivative of the same pose sampler. Snapshotting this
  // small record with a figure/release/catch preserves moving joints across
  // commands at any rendering cadence, without a second simulation clock.
  pose.lowerBodyRates=measureLowerBodyRates(pose,ahead,dt);
  pose.upperBodyRates={shoulderLift:(ahead.shoulderLift-pose.shoulderLift)/dt,elbowBias:(ahead.elbowBias-pose.elbowBias)/dt,
    hands:pose.hands.map((point,i)=>point.map((value,j)=>(ahead.hands[i][j]-value)/dt))};
  if(pose.elbowHints&&ahead.elbowHints)pose.upperBodyRates.elbowHints=pose.elbowHints.map((point,i)=>point.map((value,j)=>(ahead.elbowHints[i][j]-value)/dt));
  return pose;
}
