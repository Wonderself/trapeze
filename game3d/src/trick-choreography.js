// Joint choreography for the arcade figure controller. The controller owns
// flight, pitch and longitudinal twist; these shapes never move its COM.
import {articulateFigureLegs,carryLowerBodyMomentum} from './lower-body-motion.js';
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const finite=(x,fallback=0)=>Number.isFinite(x)?x:fallback;
const mix=(a,b,u)=>a+(b-a)*u;
const smooth=(a,b,x)=>{const u=clamp((x-a)/Math.max(1e-6,b-a));return u*u*u*(10+u*(-15+6*u));};
const pair=x=>[x,x];
const scalarFields=['lift','hipShift','spine','shoulderLift','elbowBias','yaw','headPitch','headYaw',
  'pelvisTwist','spineTwist','anchor','handGrip','reachIntent'];
const pairFields=['thighs','knees','ankles','hipAbduction','hipTurnout'];

export const FIGURE_TYPES=Object.freeze(['tuck','layout','twist','pike','star','corkscrew']);
const figureType=context=>context.figure?.type||(['open','opening'].includes(context.figure?.phase)
  ?(context.openingPose||context.figure?.openingPose)?.figureType:null);
export const hasFigure=context=>FIGURE_TYPES.includes(figureType(context))&&context.figure?.phase!=='none';

function copy(pose){
  const result={...pose};
  for(const key of pairFields)result[key]=pose[key]?[...pose[key]]:pair(0);
  result.hands=pose.hands.map(hand=>[...hand]);
  if(pose.elbowHints)result.elbowHints=pose.elbowHints.map(point=>[...point]);
  return result;
}

function blend(target,source,u,handU=u,hipU=u,kneeU=u,ankleU=kneeU){
  const result=copy(target);
  for(const key of scalarFields)result[key]=mix(finite(source[key],finite(target[key])),finite(target[key]),u);
  for(const key of pairFields){
    const alpha=key==='ankles'?ankleU:key==='knees'?kneeU:hipU;
    result[key]=target[key].map((value,i)=>mix(finite(source[key]?.[i],value),value,alpha));
  }
  const hands=source.actualHands||source.hands||target.hands;
  result.hands=target.hands.map((hand,i)=>hand.map((value,j)=>mix(finite(hands[i]?.[j],value),value,handU)));
  if(source.elbowHints||target.elbowHints){
    const a=source.elbowHints||elbowHintsForPose(source),b=target.elbowHints||elbowHintsForPose(target);
    result.elbowHints=b.map((point,i)=>point.map((value,j)=>mix(a[i][j],value,handU)));
  }
  return result;
}

function hand(pose,side,angle,radius=.70,spread=.31){
  const height=.54+finite(pose.shoulderLift),spine=finite(pose.spine);
  return [side*spread,.42+finite(pose.lift)+height*Math.cos(spine)+radius*Math.cos(angle),
    finite(pose.hipShift)-height*Math.sin(spine)+radius*Math.sin(angle)];
}

function shoulder(pose,index){
  const side=index?1:-1,spine=finite(pose.spine),p=finite(pose.pelvisTwist),s=finite(pose.spineTwist);
  const offset=pose.scapularOffsets?.[index]||[0,0,0];
  const x=side*.25+finite(offset[0]),y=.54+finite(pose.shoulderLift)+finite(offset[1]),z=finite(offset[2]);
  const tx=x*Math.cos(s)+z*Math.sin(s),tz=-x*Math.sin(s)+z*Math.cos(s);
  const ty=y*Math.cos(spine)+tz*Math.sin(spine),zz=-y*Math.sin(spine)+tz*Math.cos(spine);
  return [tx*Math.cos(p)+zz*Math.sin(p),.42+finite(pose.lift)+ty,
    finite(pose.hipShift)-tx*Math.sin(p)+zz*Math.cos(p)];
}

// Anatomical hinge hints in BODY space. With amount=0 this is the existing
// thorax-relative IK plane. During a free arm downswing the elbow follows the
// flank down/back, instead of remaining high while the forearm dangles.
export function elbowHintsForPose(pose,amount=0){
  const u=clamp(amount),spine=finite(pose.spine),s=finite(pose.spineTwist),p=finite(pose.pelvisTwist);
  return [0,1].map(index=>{
    const side=index?1:-1,x=side*mix(.38,.11,u),y=-.38*u,z=mix(.90+finite(pose.tuck)+finite(pose.elbowBias),-.18,u);
    const tx=x*Math.cos(s)+z*Math.sin(s),tz=-x*Math.sin(s)+z*Math.cos(s);
    const ty=y*Math.cos(spine)+tz*Math.sin(spine),zz=-y*Math.sin(spine)+tz*Math.cos(spine);
    const vector=[tx*Math.cos(p)+zz*Math.sin(p),ty,-tx*Math.sin(p)+zz*Math.cos(p)];
    return shoulder(pose,index).map((v,i)=>v+vector[i]);
  });
}

export function interpolateHandsAroundShoulders(pose,source,target,u){
  const from=source.actualHands||source.hands||target.hands;
  if(u<=0)return from.map(hand=>[...hand]);
  if(u>=1)return target.hands.map(hand=>[...hand]);
  return target.hands.map((hand,index)=>{
    const a=shoulder(source,index),b=shoulder(target,index),origin=shoulder(pose,index);
    const va=from[index].map((v,i)=>v-a[i]),vb=hand.map((v,i)=>v-b[i]);
    const ra=Math.max(.001,Math.hypot(...va)),rb=Math.max(.001,Math.hypot(...vb));
    const da=va.map(v=>v/ra),db=vb.map(v=>v/rb),dot=clamp(da.reduce((sum,v,i)=>sum+v*db[i],0),-1,1);
    const angle=Math.acos(dot),denominator=Math.sin(angle);
    let direction;
    if(Math.abs(denominator)<1e-5){
      direction=da.map((v,i)=>mix(v,db[i],u));
      // Opposite long arms pass forward, never through the shoulder socket.
      if(dot<0)direction[2]+=Math.sin(Math.PI*u);
    }else direction=da.map((v,i)=>(v*Math.sin((1-u)*angle)+db[i]*Math.sin(u*angle))/denominator);
    const length=Math.max(.001,Math.hypot(...direction)),radius=mix(ra,rb,u);
    return origin.map((v,i)=>v+direction[i]/length*radius);
  });
}

function rayHand(pose,index,direction,radius=.76){
  const origin=shoulder(pose,index),length=Math.max(.001,Math.hypot(...direction));
  return origin.map((v,i)=>v+radius*direction[i]/length);
}

function towardFeet(pose,index,radius=.77){
  const h=pose.thighs[index],k=pose.knees[index],side=index?1:-1;
  const foot=[side*.16,.17+pose.lift-.46*Math.cos(h)-.42*Math.cos(h+k)-.07,
    pose.hipShift+.46*Math.sin(h)+.42*Math.sin(h+k)+.07];
  const origin=shoulder(pose,index);
  return rayHand(pose,index,foot.map((v,i)=>v-origin[i]),radius);
}

// Positions alone are not a complete gesture boundary. Preserve the measured
// incoming hand/elbow velocity for one short, dissipating tail, just as the
// lower chain already does. This never integrates a root angle or makes a grip.
export function carryUpperBodyMomentum(pose,source,age,duration){
  const rates=source?.upperBodyRates;if(!rates||age<=0||age>=duration)return pose;
  const carry=age*Math.exp(-age/.07)*(1-smooth(0,duration,age));
  const delta=(rate,limit)=>limit*Math.tanh(finite(rate)*carry/limit);
  const originalShoulders=[shoulder(pose,0),shoulder(pose,1)];
  const radii=pose.hands.map((point,i)=>Math.hypot(...point.map((v,j)=>v-originalShoulders[i][j])));
  pose.shoulderLift+=delta(rates.shoulderLift,.008);
  pose.elbowBias+=delta(rates.elbowBias,.060);
  for(let i=0;i<2;i++){
    if(rates.hands?.[i])pose.hands[i]=pose.hands[i].map((value,j)=>value+delta(rates.hands[i][j],.030));
    // Retain a native soft-arm margin. An already extended measured source is
    // preserved, but the momentum tail cannot demand more radial extension.
    const origin=shoulder(pose,i),v=pose.hands[i].map((value,j)=>value-origin[j]),r=Math.hypot(...v),limit=Math.max(.798,radii[i]);
    if(r>limit)pose.hands[i]=origin.map((value,j)=>value+v[j]*limit/r);
    if(pose.elbowHints?.[i]&&rates.elbowHints?.[i])pose.elbowHints[i]=pose.elbowHints[i].map((value,j)=>value+delta(rates.elbowHints[i][j],.035));
  }
  return pose;
}

function workingPose(base,figure){
  let pose=copy(base);const type=figure.type;
  const direction=Math.sign(finite(figure.rates?.twist,finite(figure.twistRate,1)))||1;
  // This is muscular follow-through tied to actual turn progress, not another
  // rotation and not a timer that silently finishes the player's figure.
  const cycle=type==='twist'||type==='star'||type==='corkscrew'
    ?finite(figure.twist,finite(figure.progress)*Math.PI*2)
    :finite(figure.pitch,finite(figure.progress)*Math.PI*2);
  const wave=Math.sin(cycle),echo=Math.sin(cycle-.35);
  const fold=clamp(finite(figure.fold,type==='tuck'?1:0));
  pose.anchor=0;pose.handGrip=0;pose.reachIntent=0;
  pose.hipAbduction=pair(.035);pose.hipTurnout=pair(.025);
  pose.pelvisTwist=0;pose.spineTwist=0;
  if(type==='layout'){
    pose.lift=-.015;pose.hipShift=-.030-.008*wave;pose.spine=.105+.025*wave;
    pose.thighs=pair(-.12+.045*echo);pose.knees=pair(-.145-.04*wave);pose.ankles=pair(.19-.035*echo);
    pose.shoulderLift=-.018+.007*wave;pose.elbowBias=-.12;
    pose.hands=[hand(pose,-1,2.70+.045*wave,.752,.34),hand(pose,1,2.76+.045*echo,.752,.34)];
    pose.headPitch=-.075;pose.headYaw=.08;
  }else if(type==='twist'){
    pose.lift=-.012;pose.hipShift=-.012;pose.spine=-.055-.02*wave;
    pose.thighs=pair(.10+.035*echo);pose.knees=pair(-.29-.045*wave);pose.ankles=pair(.14+.03*echo);
    pose.pelvisTwist=(-.055-.018*wave)*direction;pose.spineTwist=(.145+.035*echo)*direction;
    pose.hipAbduction=pair(.025);pose.hipTurnout=pair(.035);
    pose.shoulderLift=.008+.008*wave;pose.elbowBias=.20;
    pose.hands=direction>0?[[-.16,.77+.055*wave,.27],[.23,1.27-.045*echo,.20]]:[[-.23,1.27-.045*echo,.20],[.16,.77+.055*wave,.27]];
    pose.headPitch=-.035;pose.headYaw=-.12*direction;
  }else if(type==='pike'){
    // A pike folds the hip; it must not inherit tuck's folded knees merely
    // because the controller reports a contraction of .65.
    pose.lift=.008;pose.hipShift=.045;pose.spine=-.28-.035*wave;
    pose.thighs=pair(1.20+.50*fold+.055*wave);pose.knees=pair(-.22-.06*echo);pose.ankles=pair(.17+.025*wave);
    pose.hipAbduction=pair(.045);pose.hipTurnout=pair(.015);
    pose.shoulderLift=.012;pose.elbowBias=.06;
    pose.hands=[towardFeet(pose,0),towardFeet(pose,1)];
    pose.headPitch=.065;pose.headYaw=.015;
  }else if(type==='star'){
    pose.lift=-.008;pose.hipShift=-.012;pose.spine=.01-.025*wave;
    pose.thighs=pair(.15+.04*echo);pose.knees=pair(-.31-.045*wave);pose.ankles=pair(.12+.025*echo);
    pose.hipAbduction=pair(1.08+.055*wave);pose.hipTurnout=pair(.14);
    pose.shoulderLift=.012;pose.elbowBias=-.08;
    pose.hands=[rayHand(pose,0,[-1,.13+.06*wave,.055],.73),rayHand(pose,1,[1,.13+.06*echo,.055],.73)];
    pose.headPitch=-.035;pose.headYaw=.035;
  }else if(type==='corkscrew'){
    pose.lift=.008;pose.hipShift=.04;pose.spine=-.14-.035*wave;
    pose.thighs=[.45+.85*fold+.09*wave,.45+.85*fold+.09*wave+.025*echo];
    pose.knees=[-.65-1.18*fold-.10*echo,-.65-1.18*fold-.10*echo-.045*wave];
    pose.ankles=[.09+.035*echo,.12+.025*wave];
    pose.hipAbduction=pair(.055);pose.hipTurnout=pair(.045);
    pose.pelvisTwist=(-.075-.02*echo)*direction;pose.spineTwist=(.20+.04*wave)*direction;
    pose.shoulderLift=.018;pose.elbowBias=.28;
    pose.hands=direction>0?[[-.14,.78+.04*wave,.31],[.20,1.13-.05*echo,.23]]:[[-.20,1.13-.05*echo,.23],[.14,.78+.04*wave,.31]];
    pose.headPitch=.035;pose.headYaw=-.10*direction;
  }else{
    pose.lift=-.012;pose.hipShift=.012;pose.spine=-.055;
    pose.thighs=pair(.20);pose.knees=pair(-.48);pose.ankles=pair(.10);
    pose.hands=[hand(pose,-1,.8,.70,.30),hand(pose,1,.8,.70,.30)];
  }
  // Only TUCK's fold means a compact ball. Other types keep their own native
  // silhouette; snapshots carry a real previous contraction through a change.
  if(type==='tuck'){
    const compact=copy(pose);
    compact.lift=.015;compact.hipShift=.045;compact.spine=-.25-.025*wave;
    compact.thighs=pair(1.92+.065*wave);compact.knees=pair(-2.27-.075*echo);compact.ankles=pair(.055+.025*wave);
    compact.hipAbduction=pair(.075);compact.hipTurnout=pair(.025);
    compact.shoulderLift=.018+.005*echo;compact.elbowBias=.30;
    const kneeY=.17+compact.lift-.46*Math.cos(compact.thighs[0]),kneeZ=compact.hipShift+.46*Math.sin(compact.thighs[0]);
    compact.hands=[[-.18,kneeY+.015,kneeZ+.055],[.18,kneeY+.015,kneeZ+.055]];
    compact.headPitch=.075;compact.headYaw=.015;
    pose=blend(compact,pose,fold);
  }
  pose.tuck=fold;
  articulateFigureLegs(pose,figure);
  pose.elbowHints=elbowHintsForPose(pose);
  return pose;
}

export function applyFigureChoreography(base,context){
  if(!hasFigure(context))return base;
  const releasedGrip=base.handGrip;
  const figure={...context.figure,type:figureType(context)},age=Math.max(0,finite(figure.age,finite(context.figureAge)));
  let opening=clamp(finite(figure.opening,finite(figure.openProgress,figure.phase==='open'?1:0)));
  if(figure.phase==='opening'&&Number.isFinite(figure.openAge)){
    // Physical readiness can still be decaying when OPEN is pressed very
    // early. The new gesture starts at its own captured pose, not that value.
    const duration=finite(figure.openDuration,Number.isFinite(figure.safeOpenDuration)
      ?figure.openAge+figure.safeOpenDuration:.4);
    opening=clamp(figure.openAge/Math.max(.01,duration));
  }
  const source=context.figurePose||figure.sourcePose||context.releasePose||base;
  const target=workingPose(base,figure);
  // Starting another figure carries the actual current arms and waist, even
  // halfway through a previous rotation. No limb resets to the launch pose.
  const entryDuration=figure.type==='layout'?.30:figure.type==='star'?.32:figure.type==='pike'?.30:figure.type==='tuck'?.28:.26;
  // A choice initiates a connected action, not one linear morph of the whole
  // mannequin. The waist leads the gathering/extension, knees and feet follow,
  // and the hands travel around their shoulders to the new working position.
  const bodyIn=smooth(0,entryDuration*.88,age);
  const hipIn=smooth(0,entryDuration,age);
  const kneeIn=smooth(.025,entryDuration+.025,age);
  const ankleIn=smooth(.050,entryDuration+.045,age);
  const handIn=smooth(.020,entryDuration+.025,age);
  let pose=blend(target,source,bodyIn,handIn,hipIn,kneeIn,ankleIn);
  carryLowerBodyMomentum(pose,source,age,entryDuration+.045);
  pose.hands=interpolateHandsAroundShoulders(pose,source,target,handIn);
  carryUpperBodyMomentum(pose,source,age,entryDuration+.045);
  const openingPose=context.openingPose||figure.openingPose;
  if(figure.phase==='opening'||figure.phase==='open'){
    const exit=copy(base);
    exit.spine=-.055;exit.hipShift=.012;exit.shoulderLift=.015;
    exit.thighs=[...base.thighs];exit.knees=[...base.knees];exit.ankles=[...base.ankles];
    exit.pelvisTwist=0;exit.spineTwist=0;
    exit.hipAbduction=pair(.025);exit.hipTurnout=pair(.015);
    exit.handGrip=0;exit.anchor=base.anchor;
    exit.reachIntent=Math.max(base.reachIntent,.65);
    exit.hands=[hand(exit,-1,.13,.78,.29),hand(exit,1,.13,.78,.29)];
    exit.tuck=clamp(finite(figure.fold));exit.elbowHints=elbowHintsForPose(exit);
    const from=openingPose||pose,arms=smooth(.12,1,opening);
    pose=blend(exit,from,smooth(0,1,opening),arms,smooth(0,.88,opening),smooth(.045,.96,opening),smooth(.12,1,opening));
    const openDuration=Math.max(.01,finite(figure.openDuration,Number.isFinite(figure.safeOpenDuration)?finite(figure.openAge)+figure.safeOpenDuration:.4));
    carryLowerBodyMomentum(pose,from,finite(figure.openAge,opening*openDuration),Math.min(.28,.88*openDuration));
    pose.hands=interpolateHandsAroundShoulders(pose,from,exit,arms);
    carryUpperBodyMomentum(pose,from,finite(figure.openAge,opening*openDuration),Math.min(.28,.88*openDuration));
    pose.anchor=exit.anchor*smooth(.35,1,opening);
    pose.handGrip=0;
  }
  Object.assign(base,pose);
  base.handGrip=Math.min(base.handGrip,releasedGrip);
  base.figureType=figure.type;base.figurePhase=figure.phase;
  base.figureOpeningProgress=figure.phase==='opening'||figure.phase==='open'?opening:0;
  base.tuck=clamp(finite(figure.fold,figure.type==='tuck'?(1-opening)*smooth(0,entryDuration,age):0));
  return base;
}
