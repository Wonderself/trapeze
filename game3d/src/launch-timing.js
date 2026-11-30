// Release timing is a player decision. This module never waits for a later
// swing, moves the receiver or changes a flight after the athlete lets go.
import {PHYSICS_DT,REAL_GRAVITY,BODY_REST_LENGTH,launchProfile,pivotMotion,freeBarPoint,stepFreeBar,stepAttached,suspensionPoint,bodyInertia,planReachLaunch,reachEnvelope} from './flight.js';

const TAU=2*Math.PI,clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const unit=v=>((v%1)+1)%1;
const smooth=v=>{const u=clamp(v);return u*u*(3-2*u);};
export const LAUNCH_GOOD=Object.freeze([.124,.416]);
export const LAUNCH_PERFECT=Object.freeze([.24,.32]);
export const MONKEY_GOOD=Object.freeze([.124,.356]);
export const MONKEY_PERFECT=Object.freeze([.24,.30]);
const effectiveEncounter=args=>args.encounter?.type==='monkey'&&args.monkeyReady!==true?null:args.encounter;

function phaseAt({bar,com,velocity,time=0,target,gravity=REAL_GRAVITY}){
 const pivot=pivotMotion(bar,time),travel=(target?.bx??target?.x??(bar.bx??bar.x)+1)>=(bar.bx??bar.x)?1:-1;
 const x=(com.x-pivot.x)*travel,y=bar.py-com.y,r=Math.max(.1,Math.hypot(x,y));
 const angle=Math.atan2(x,y),omega=(y*(velocity.x-pivot.vx)*travel+x*velocity.y)/(r*r);
 const frequency=Math.sqrt(gravity/r),phase=Math.atan2(angle*frequency,omega);
 return {cursor:unit((phase+Math.PI/2)/TAU),angle,omega,frequency,travel,moving:Math.hypot(angle*frequency,omega)>1e-5};
}
function grade(cursor,ready,good=LAUNCH_GOOD,perfect=LAUNCH_PERFECT){
 if(!ready||cursor<good[0])return 'early';
 if(cursor>good[1])return 'late';
 return cursor>=perfect[0]&&cursor<=perfect[1]?'perfect':'good';
}
function projectedCursor(args,state,seconds){
 if(!seconds||!args.body)return unit(state.cursor+state.frequency*seconds/TAU);
 const bar={...args.bar},body={...args.body},scale=args.scale??1;
 let elapsed=0,attitude=args.attitudeAngle??body.angle,momentum=bodyInertia(0,scale)*(args.attitudeOmega??body.omega),charge=args.charge??.55;
 while(elapsed<seconds-1e-10){
  const dt=Math.min(PHYSICS_DT,seconds-elapsed);charge+=(1-charge)*dt*2.5;
  const next=stepAttached(bar,body,dt,(args.time??0)+elapsed,{attitude,momentum,drive:charge,holding:true,catchAge:(args.attachedAge??0)+elapsed,scale});
  attitude=next.attitude;momentum=next.momentum;elapsed+=dt;
 }
 const com=suspensionPoint(bar,body,(args.time??0)+seconds);
 return phaseAt({...args,bar,com,velocity:{x:com.vx,y:com.vy},time:(args.time??0)+seconds}).cursor;
}
export function evaluateLaunchTiming(args){
 const encounter=effectiveEncounter(args),state=phaseAt(args),profile=launchProfile(encounter,args.effort),attachedAge=args.attachedAge??Infinity;
 // A high monkey arc lands faster. Its later forward-apex releases cannot
 // safely meet the unchanged radial-speed limit, so the cue closes earlier.
 const monkey=encounter?.type==='monkey',good=monkey?MONKEY_GOOD:LAUNCH_GOOD,perfect=monkey?MONKEY_PERFECT:LAUNCH_PERFECT;
 const settled=attachedAge>=profile.minGrip-1e-8,ready=settled&&state.moving,seconds=Math.max(0,args.predictSeconds??0);
 const cursor=state.cursor,quality=grade(cursor,ready,good,perfect),prediction=projectedCursor(args,state,seconds);
 return {cursor,good:[...good],perfect:[...perfect],grade:quality,
  suitable:quality==='good'||quality==='perfect',ready,direction:state.omega>=0?1:-1,
  angle:state.angle,angularVelocity:state.omega,reason:!settled?'settling':!state.moving?'still':quality,
  predicted:{cursor:prediction,grade:grade(prediction,state.moving&&attachedAge+seconds>=profile.minGrip-1e-8,good,perfect),seconds}};
}
function forecastTarget(target,time,duration,gravity){
 const next={...target};let elapsed=0;
 while(elapsed<duration-1e-10){const dt=Math.min(PHYSICS_DT,duration-elapsed);stepFreeBar(next,dt,time+elapsed,gravity);elapsed+=dt;}
 return freeBarPoint(next,time+duration);
}
function boundImpulse(vector,profile){
 let x=clamp(vector.x,-profile.maxSideImpulse,profile.maxSideImpulse),y=Math.max(-3,vector.y);
 const length=Math.hypot(x,y);if(length>profile.maxImpulse){x*=profile.maxImpulse/length;y*=profile.maxImpulse/length;}
 return {x,y};
}
export function planTimedLaunch(args){
 const {bar,com,velocity,target,time=0,scale=1,skill=0,wind=0,gravity=REAL_GRAVITY,attitudeAngle=0}=args;
 // The monkey's extra work requires the real contact test in main. A release
 // without contact leaves now on an ordinary impulse, never a delayed boost.
 const assisted=args.encounter?.type==='monkey'&&args.monkeyReady===true;
 const encounter=effectiveEncounter(args);
 const input={...args,encounter},profile=launchProfile(encounter,args.effort),timing=evaluateLaunchTiming(input);
 const ideal=planReachLaunch(input),duration=ideal?.duration??profile.preferredAir;
 const receiving=ideal?.target??forecastTarget(target,time,duration,gravity);
 const desiredVy=Math.min(profile.maxVy,(receiving.y-BODY_REST_LENGTH*scale-com.y+.5*gravity*duration*duration)/duration);
 const held=freeBarPoint(bar,time),dx=held.x-com.x,dy=held.y-com.y,length=Math.max(.1,Math.hypot(dx,dy));
 const up={x:dx/length,y:Math.max(.15,dy/length)};
 const pull=Math.max(0,desiredVy-velocity.y)/up.y;
 const natural=boundImpulse({x:up.x*pull,y:up.y*pull},profile);
 const edge=timing.cursor<timing.good[0]?timing.good[0]-timing.cursor:Math.max(0,timing.cursor-timing.good[1]);
 // Around the green edge the takeoff changes continuously. Further outside,
 // the athlete keeps the acquired swing plus a real pull against the bar;
 // a backward/overlong/short flight can genuinely miss the unchanged target.
 const assistance=timing.ready&&ideal?1-smooth(edge/.075):0;
 const impulseVector=ideal?{x:natural.x+(ideal.impulseVector.x-natural.x)*assistance,y:natural.y+(ideal.impulseVector.y-natural.y)*assistance}:natural;
 const vx=velocity.x+impulseVector.x,vy=velocity.y+impulseVector.y;
 const endpoint={x:com.x+vx*duration+.5*wind*duration*duration,y:com.y+vy*duration-.5*gravity*duration*duration};
 const reach=reachEnvelope(receiving,endpoint,{x:vx+wind*duration,y:vy-gravity*duration},skill,scale);
 const angle=Math.atan2(Math.sin(reach.angle-attitudeAngle),Math.cos(reach.angle-attitudeAngle));
 if(!ideal){timing.suitable=false;timing.reason='power-limit';}
 return {...ideal,duration,vx,vy,impulseVector,impulse:Math.hypot(impulseVector.x,impulseVector.y),
  angularVelocity:assistance===1?ideal.angularVelocity:clamp(angle/duration,-3,3),reach,target:receiving,
  quality:timing.grade,timing:{...timing,assistance,interceptAvailable:!!ideal,monkeyAssisted:assisted},
  requestedAir:profile.minAir,durationFallback:ideal?.durationFallback??false,
  launchMode:assisted?'monkey':profile.effort>.5?'charged':'tap',launchPower:assisted?1:profile.effort,effort:profile.effort,encounter:profile.type};
}
