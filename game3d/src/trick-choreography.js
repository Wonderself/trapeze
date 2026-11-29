// Joint choreography for the arcade figure controller. The controller owns
// flight, pitch and longitudinal twist; these shapes never move its COM.
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
const finite=(x,fallback=0)=>Number.isFinite(x)?x:fallback;
const mix=(a,b,u)=>a+(b-a)*u;
const smooth=(a,b,x)=>{const u=clamp((x-a)/Math.max(1e-6,b-a));return u*u*u*(10+u*(-15+6*u));};
const pair=x=>[x,x];
const scalarFields=['lift','hipShift','spine','shoulderLift','elbowBias','yaw','headPitch','headYaw',
  'pelvisTwist','spineTwist','anchor','handGrip','reachIntent'];
const pairFields=['thighs','knees','ankles','hipAbduction','hipTurnout'];

export const FIGURE_TYPES=Object.freeze(['tuck','layout','twist']);
const figureType=context=>context.figure?.type||(['open','opening'].includes(context.figure?.phase)
  ?(context.openingPose||context.figure?.openingPose)?.figureType:null);
export const hasFigure=context=>FIGURE_TYPES.includes(figureType(context))&&context.figure?.phase!=='none';

function copy(pose){
  const result={...pose};
  for(const key of pairFields)result[key]=pose[key]?[...pose[key]]:pair(0);
  result.hands=pose.hands.map(hand=>[...hand]);
  return result;
}

function blend(target,source,u,handU=u,hipU=u,kneeU=u){
  const result=copy(target);
  for(const key of scalarFields)result[key]=mix(finite(source[key],finite(target[key])),finite(target[key]),u);
  for(const key of pairFields){
    const alpha=key==='knees'||key==='ankles'?kneeU:hipU;
    result[key]=target[key].map((value,i)=>mix(finite(source[key]?.[i],value),value,alpha));
  }
  const hands=source.actualHands||source.hands||target.hands;
  result.hands=target.hands.map((hand,i)=>hand.map((value,j)=>mix(finite(hands[i]?.[j],value),value,handU)));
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

function openingHands(pose,source,target,u){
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

function workingPose(base,figure){
  let pose=copy(base);const type=figure.type;
  const direction=Math.sign(finite(figure.rates?.twist,finite(figure.twistRate,1)))||1;
  pose.anchor=0;pose.handGrip=0;pose.reachIntent=0;
  pose.hipAbduction=pair(.035);pose.hipTurnout=pair(.025);
  pose.pelvisTwist=0;pose.spineTwist=0;
  if(type==='layout'){
    // A long arch is shared between the hip and ribcage. Knees stay supple;
    // the arms sweep beside the trunk rather than impersonating a loose tuck.
    pose.lift=-.015;pose.hipShift=-.034;pose.spine=.115;
    pose.thighs=pair(-.15);pose.knees=pair(-.075);pose.ankles=pair(.22);
    pose.shoulderLift=-.018;pose.elbowBias=-.12;
    pose.hands=[hand(pose,-1,2.75,.775,.34),hand(pose,1,2.75,.775,.34)];
    pose.headPitch=-.075;pose.headYaw=.10;
  }else if(type==='twist'){
    // Shoulders initiate the screw, pelvis follows; the primary full rotation
    // is supplied separately by figure.twist. These small offsets are local.
    pose.lift=-.012;pose.hipShift=-.012;pose.spine=-.035;
    pose.thighs=pair(.035);pose.knees=pair(-.13);pose.ankles=pair(.18);
    pose.pelvisTwist=-.055*direction;pose.spineTwist=.145*direction;
    pose.hipAbduction=pair(.022);pose.hipTurnout=pair(.035);
    pose.shoulderLift=.008;pose.elbowBias=.20;
    pose.hands=direction>0?[[-.16,.77,.27],[.23,1.27,.20]]:[[-.23,1.27,.20],[.16,.77,.27]];
    pose.headPitch=-.035;pose.headYaw=-.12*direction;
  }else{
    pose.lift=-.012;pose.hipShift=.012;pose.spine=-.055;
    pose.thighs=pair(.06);pose.knees=pair(-.12);pose.ankles=pair(.14);
    pose.hands=[hand(pose,-1,.8,.73,.30),hand(pose,1,.8,.73,.30)];
  }
  // fold is the controller's continuous physical contraction, including the
  // interval when a compact flyer changes to another family. Knees come toward
  // the chest; hands meet the outside of the knees instead of hovering above.
  const compact=copy(pose);
  compact.lift=.015;compact.hipShift=.045;compact.spine=-.25;
  compact.thighs=pair(1.92);compact.knees=pair(-2.31);compact.ankles=pair(.035);
  compact.hipAbduction=pair(.075);compact.hipTurnout=pair(.025);
  compact.pelvisTwist=0;compact.spineTwist=0;
  compact.shoulderLift=.018;compact.elbowBias=.30;
  compact.hands=[[-.18,.33,.48],[.18,.33,.48]];
  compact.headPitch=.075;compact.headYaw=.015;
  pose=blend(compact,pose,clamp(finite(figure.fold,type==='tuck'?1:0)));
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
  const entryDuration=figure.type==='layout'?.26:figure.type==='tuck'?.24:.22;
  let pose=blend(target,source,smooth(0,entryDuration,age));
  const openingPose=context.openingPose||figure.openingPose;
  if(figure.phase==='opening'||figure.phase==='open'){
    const exit=copy(base);
    exit.spine=-.055;exit.hipShift=.012;exit.shoulderLift=.015;
    exit.thighs=pair(.06);exit.knees=pair(-.11);exit.ankles=pair(.11);
    exit.pelvisTwist=0;exit.spineTwist=0;
    exit.hipAbduction=pair(.025);exit.hipTurnout=pair(.015);
    exit.handGrip=0;exit.anchor=base.anchor;
    exit.reachIntent=Math.max(base.reachIntent,.65);
    exit.hands=[hand(exit,-1,.13,.78,.29),hand(exit,1,.13,.78,.29)];
    const from=openingPose||pose,arms=smooth(.12,1,opening);
    pose=blend(exit,from,smooth(0,1,opening),arms,smooth(0,.88,opening),smooth(.045,.96,opening));
    pose.hands=openingHands(pose,from,exit,arms);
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
