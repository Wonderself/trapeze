// Pose-only follow-through. The flight controller still owns attitude, COM,
// momentum and bar contact; these responses use its actual gesture/flight age.
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const finite=(x,fallback=0)=>Number.isFinite(x)?x:fallback;
const smooth=(a,b,x)=>{const u=clamp((x-a)/Math.max(1e-6,b-a));return u*u*u*(10+u*(-15+6*u));};
export const LOWER_BODY_SCALARS=Object.freeze(['lift','hipShift','spine','pelvisTwist','spineTwist']);
export const LOWER_BODY_PAIRS=Object.freeze(['thighs','knees','ankles','hipAbduction','hipTurnout']);

export function articulateSuspendedLegs(pose,{theta,omega,load,hipCharge}){
  // Support speed and the real swing angle carry a small give through the
  // hips and lower legs. A quiet suspension has no independent kicking clock.
  const give=clamp(Math.abs(omega)/2.4)*(.5+.5*Math.cos(theta))*(1-.75*load)*(1-.7*hipCharge);
  // The beat follows the real pendulum, with the knee receiving the hip's
  // action rather than two straight legs rotating as a single rigid board.
  const returnGive=clamp(-omega/2.4)*smooth(-.85,.15,theta)*(1-.70*load)*(1-.7*hipCharge);
  for(let i=0;i<2;i++){
    pose.thighs[i]+=.060*give+.025*returnGive;
    pose.knees[i]-=.115*give+.080*returnGive;
    pose.ankles[i]-=.048*give+.022*returnGive;
  }
  return pose;
}

export function articulateFreeLegs(pose,context){
  const age=Math.max(0,finite(context.flightT)),duration=Math.max(.12,finite(context.duration,.85));
  // One relaxation gesture across the actual flight, with a distal delay.
  // There is no repeating leg cycle, and short flights do not truncate a
  // long canned animation halfway through a kick.
  const end=Math.max(.38,duration-.32),relax=delay=>Math.sin(Math.PI*smooth(.18+delay,end+delay,age));
  const strength=.75+.25*clamp(finite(context.launchEffort));
  const preparation=delay=>smooth(Math.max(.22,duration-.38)+delay,duration-.10+delay,age);
  const hips=relax(0),knees=relax(.045),feet=relax(.085);
  for(let i=0;i<2;i++){
    pose.thighs[i]+=.100*strength*hips+.075*preparation(0);
    pose.knees[i]-=.165*strength*knees+.12*preparation(.035);
    pose.ankles[i]+=.080*strength*feet-.070*preparation(.075);
  }
  pose.hipShift+=.006*hips+.007*preparation(0);
  pose.spine-=.012*hips+.015*preparation(0);
  return pose;
}

const figureAmplitudes={
  tuck:[.025,.040,.045,.003],layout:[.025,.018,.070,.003],
  twist:[.035,.045,.065,.004],pike:[.035,.018,.065,.004],
  star:[.025,.045,.065,.004],corkscrew:[.045,.070,.070,.006],
};
export function articulateFigureLegs(pose,figure){
  const amplitudes=figureAmplitudes[figure.type];if(!amplitudes)return pose;
  const axial=['twist','star','corkscrew'].includes(figure.type);
  const cycle=finite(axial?figure.twist:figure.pitch,finite(figure.progress)*Math.PI*2);
  const [hip,knee,foot,waist]=amplitudes;
  for(let i=0;i<2;i++){
    const side=i?1:-1,trail=side*.012*Math.sin(cycle-.7);
    pose.thighs[i]+=hip*Math.sin(cycle)+trail*.35;
    pose.knees[i]-=knee*Math.sin(cycle-.35)+trail;
    pose.ankles[i]+=foot*Math.sin(cycle-.72)+trail*.5;
  }
  const shift=waist*Math.sin(cycle-.1);pose.hipShift+=shift;
  // Carry the free hand targets with the same pelvis translation. Reach is
  // still checked against the unchanged actual shoulders and native arms.
  for(const hand of pose.hands)hand[2]+=shift;
  return pose;
}

export function carryLowerBodyMomentum(pose,source,age,duration){
  const rates=source?.lowerBodyRates;if(!rates||age<=0||age>=duration)return pose;
  // The captured angular velocity crosses a command boundary instead of
  // becoming zero for one frame. Its short tail is bounded in time, vanishes
  // smoothly, and cannot keep integrating a previous figure after OPEN.
  const carry=age*Math.exp(-age/.07)*(1-smooth(0,duration,age));
  for(const key of LOWER_BODY_SCALARS)pose[key]+=finite(rates[key])*carry;
  for(const key of LOWER_BODY_PAIRS)for(let i=0;i<2;i++)pose[key][i]+=finite(rates[key]?.[i])*carry;
  return pose;
}

export function advancePoseSample(context,dt){
  const next={...context,t:finite(context.t)+dt};
  for(const key of['flightT','fallAge','waterAge','catchAge','figureAge'])if(Number.isFinite(context[key]))next[key]=context[key]+dt;
  if(context.state==='fly'&&!Number.isFinite(context.flightT))next.flightT=dt;
  for(const [angle,rate]of[['suspensionAngle','suspensionOmega'],['bodySwingAngle','bodySwingOmega'],['theta','omega'],['attitudeAngle','attitudeOmega']]){
    if(Number.isFinite(context[angle]))next[angle]=context[angle]+finite(context[rate])*dt;
  }
  if(context.figure){
    next.figure={...context.figure,age:finite(context.figure.age,finite(context.figureAge))+dt};
    if(Number.isFinite(context.figure.openAge))next.figure.openAge=context.figure.openAge+dt;
    for(const key of['pitch','twist'])if(Number.isFinite(context.figure[key]))next.figure[key]=context.figure[key]+finite(context.figure.rates?.[key])*dt;
  }
  return next;
}

export function measureLowerBodyRates(pose,ahead,dt){
  const rates={};
  for(const key of LOWER_BODY_SCALARS)rates[key]=(ahead[key]-pose[key])/dt;
  for(const key of LOWER_BODY_PAIRS)rates[key]=pose[key].map((value,i)=>(ahead[key][i]-value)/dt);
  return rates;
}
