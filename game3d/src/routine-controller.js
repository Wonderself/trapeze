// The acrobat's chosen aerial routine. Powered angular control is an arcade
// assist; this module never changes the ballistic centre of mass.
import {planAngularRecovery,sampleAngularRecovery} from './flow-recovery.js';
export const STANCES=Object.freeze({
  tuck:{pitchRate:-10.8,twistRate:0,fold:1,points:120,axis:'pitch'},
  layout:{pitchRate:8.6,twistRate:0,fold:.08,points:180,axis:'pitch'},
  twist:{pitchRate:0,twistRate:13.5,fold:.06,points:150,axis:'twist'},
  pike:{pitchRate:-8.8,twistRate:0,fold:.65,points:150,axis:'pitch'},
  star:{pitchRate:0,twistRate:5.8,fold:.04,points:130,axis:'twist'},
  corkscrew:{pitchRate:-8.6,twistRate:8.8,fold:.42,points:230,axis:'both'},
});
export const FLOW_OPEN_REMAINING=.55;
export const FLOW_BRAKE_REMAINING=.90;
export const FIGURE_LOCK_REMAINING=.55;
const TAU=Math.PI*2,clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a));
const ease=x=>{const q=clamp(x,0,1);return q*q*(3-2*q);};
export const OPEN_LIMITS=Object.freeze({speed:30,acceleration:360,duration:.40,minDuration:.30});
export const CHARGE_START_TIME=.02;
export const CHARGE_FULL_TIME=.28;
export function chargeEffort(seconds){return ease((seconds-CHARGE_START_TIME)/(CHARGE_FULL_TIME-CHARGE_START_TIME));}
function curve(from,velocity,to,duration){
 const delta=to-from,v=velocity*duration;
 return {duration,c:[from,v,0,10*delta-6*v,-15*delta+8*v,6*delta-3*v]};
}
function sampleCurve(plan,age){
 const u=clamp(age/plan.duration,0,1),c=plan.c;
 return {angle:c[0]+c[1]*u+c[3]*u**3+c[4]*u**4+c[5]*u**5,
  rate:(c[1]+3*c[3]*u*u+4*c[4]*u**3+5*c[5]*u**4)/plan.duration,
  acceleration:(6*c[3]*u+12*c[4]*u*u+20*c[5]*u**3)/(plan.duration*plan.duration)};
}
export function createRoutineController({autoOpen=true}={}){
 return {flightId:0,duration:0,time:0,phase:'open',type:null,age:0,openAge:0,pitch:0,twist:0,rates:{pitch:0,twist:0},fold:0,opening:1,progress:0,
  baselinePitch:0,baselineRate:0,targetPitch:0,pitchDirection:0,episode:null,events:[],pendingPoints:0,openingPlan:null,openingStart:1,foldStart:0,
  lastCommand:null,commandCount:0,openRequestedAt:null,figurePose:null,openingPose:null,autoOpen:!!autoOpen,autoOpenTriggered:false,autoOpenedAt:null,openReason:null,flowPlan:null,flowBrakingAt:null,carriedRates:{pitch:0,twist:0},queuedStance:null,lastLink:null};
}
export function beginRoutineFlight(s,{flightId,duration,pitch,pitchRate=0,twist=0,targetPitch,autoOpen=true}){
 Object.assign(s,createRoutineController({autoOpen}),{flightId,duration,pitch,twist,rates:{pitch:pitchRate,twist:0},baselinePitch:pitch,baselineRate:pitchRate,targetPitch:pitch+wrap(targetPitch-pitch)});
}
function axisValue(s,type){return type==='twist'?s.twist:s.pitch-(s.baselinePitch+s.baselineRate*s.time);}
function stanceRates(s,type=s.type){
 const stance=STANCES[type];
 // A shape selects a speed, not a new somersault direction. The first pitch
 // figure keeps its familiar default; later shapes carry that flight's sense.
 return {pitch:stance?.pitchRate?Math.abs(stance.pitchRate)*(s.pitchDirection||Math.sign(stance.pitchRate)):0,twist:stance?.twistRate||0};
}
export function minimumFlowTime(type){const p=STANCES[type];if(!p)return Infinity;const rate=p.axis==='both'?Math.min(Math.abs(p.pitchRate),Math.abs(p.twistRate)):Math.abs(p.axis==='twist'?p.twistRate:p.pitchRate);return Math.max(.94,TAU/(1.35*rate)+.20);}
export function isStanceAvailable(s,type){return !!STANCES[type]&&s.duration-s.time>FIGURE_LOCK_REMAINING+1e-8&&(!s.autoOpen||!s.flowPlan&&s.phase!=='opening'&&s.duration-s.time>=minimumFlowTime(type));}
export function chooseStance(s,type,sourcePose=null){
 if(!isStanceAvailable(s,type)||s.phase==='active'&&s.type===type)return false;
 const previous=stanceRates(s);
 if(!s.pitchDirection&&STANCES[type].pitchRate)s.pitchDirection=Math.sign(STANCES[type].pitchRate);
 const next=stanceRates(s,type);
 s.carriedRates={pitch:next.pitch===0?(previous.pitch||s.carriedRates.pitch||0):0,twist:next.twist===0?(previous.twist||s.carriedRates.twist||0):0};
 s.queuedStance=null;s.type=type;s.phase='active';s.age=0;s.progress=0;s.openingPlan=null;s.figurePose=sourcePose;
 s.episode={type,start:axisValue(s,type),rawStart:STANCES[type].axis==='twist'?s.twist:s.pitch,pitchStart:s.pitch,twistStart:s.twist,credited:0,activeTime:0};
 s.lastCommand={type,at:s.time};s.commandCount++;return true;
}
// Optional player-facing links preserve an unfinished first turn. Authoring
// chooseStance remains immediate. Forecasts advance only a private controller,
// never the live body, bars, COM, clock, score bank or physical assistance.
const choiceCache=new WeakMap(),LINK_PREVIEW_DT=1/120,LINK_PREVIEW_INTERVAL=.08;
function firstTurnPreview(s){
 if(s.phase!=='active'||!s.episode||s.episode.credited>0||s.flowPlan)return null;
 const probe={...s,rates:{...s.rates},carriedRates:{...s.carriedRates},episode:{...s.episode},events:s.events.map(event=>({...event})),queuedStance:null};
 const target=probe.episode.credited+1,start=s.time;
 while(probe.phase==='active'&&!probe.flowPlan&&probe.duration-probe.time>FIGURE_LOCK_REMAINING+LINK_PREVIEW_DT){
  stepRoutine(probe,LINK_PREVIEW_DT);
  if(probe.episode?.credited>=target)return {state:probe,wait:probe.time-start};
 }
 return null;
}
function minimumLinkTime(s,type){
 if(s.autoOpen)return minimumFlowTime(type);
 const stance=STANCES[type],rate=stance.axis==='both'?Math.min(Math.abs(stance.pitchRate),Math.abs(stance.twistRate)):Math.abs(stance.axis==='twist'?stance.twistRate:stance.pitchRate);
 return TAU/rate+.20+OPEN_LIMITS.duration;
}
function choiceOptions(s){
 const live=Object.keys(STANCES).map(type=>({type,available:isStanceAvailable(s,type),linkable:false,wait:0,remaining:s.duration-s.time,minimumTime:minimumLinkTime(s,type)}));
 if(s.phase==='active'&&s.episode?.credited===0){
  const preview=firstTurnPreview(s);
  for(const option of live){
   if(option.type===s.type)continue;
   option.linkable=!!preview&&isStanceAvailable(preview.state,option.type)&&preview.state.duration-preview.state.time>=option.minimumTime;
   option.wait=preview?.wait??null;option.remaining=preview?preview.state.duration-preview.state.time:0;
   option.available=option.available&&option.linkable;
  }
 }
 return live;
}
// UI may call this frequently; at most one short controller-only forecast per
// 80ms. Actual button requests always use a fresh projection before accepting.
export function routineStanceOptions(s){
 const key=[s.flightId,s.duration,s.type,s.phase,s.episode?.credited??-1,s.commandCount,s.autoOpen,!!s.flowPlan,s.queuedStance?.type].join(':');
 const cached=choiceCache.get(s);
 if(cached&&cached.key===key&&s.time>=cached.at&&s.time-cached.at<LINK_PREVIEW_INTERVAL)return cached.options.map(option=>({...option}));
 const options=choiceOptions(s);choiceCache.set(s,{at:s.time,key,options});return options.map(option=>({...option}));
}
export function requestRoutineStance(s,type,sourcePose=null){
 const result=(accepted,kind,reason=null)=>({accepted,kind,type,reason,queuedType:s.queuedStance?.type??null});
 if(!STANCES[type])return result(false,'rejected','unknown-figure');
 if(s.queuedStance?.type===type||s.phase==='active'&&s.type===type){
  if(!s.queuedStance)return result(false,'rejected','already-active');
  s.queuedStance=null;s.lastCommand={type:'link-cancel',at:s.time};s.commandCount++;return result(true,'cancelled');
 }
 if(!isStanceAvailable(s,type))return result(false,'rejected','preparing-to-land');
 if(s.phase==='active'&&s.episode?.credited===0){
  const option=choiceOptions(s).find(option=>option.type===type);
  if(!option?.linkable)return result(false,'rejected','not-enough-time-to-link');
  s.queuedStance={type,requestedAt:s.time,afterType:s.type,afterCredit:s.episode.credited+1,projectedWait:option.wait,projectedRemaining:option.remaining};
  s.lastCommand={type:'link-queue',figure:type,at:s.time};s.commandCount++;return result(true,'queued');
 }
 return chooseStance(s,type,sourcePose)?result(true,'started'):result(false,'rejected','unavailable');
}
export function openingPlan(s,remaining=s.duration-s.time){
 const duration=Math.max(OPEN_LIMITS.minDuration,Math.min(OPEN_LIMITS.duration,remaining-.05));
 const finish=(value,target)=>value+wrap(target-value);
 const targetPitch=finish(s.pitch,s.targetPitch),targetTwist=finish(s.twist,0);
 const pitch=curve(s.pitch,s.rates.pitch,targetPitch,duration),twist=curve(s.twist,s.rates.twist,targetTwist,duration);
 let feasible=remaining>=duration+.025,peakSpeed=0,peakAcceleration=0;
 for(let i=0;i<=64;i++)for(const plan of[pitch,twist]){const p=sampleCurve(plan,duration*i/64);peakSpeed=Math.max(peakSpeed,Math.abs(p.rate));peakAcceleration=Math.max(peakAcceleration,Math.abs(p.acceleration));}
 feasible&&=peakSpeed<=OPEN_LIMITS.speed&&peakAcceleration<=OPEN_LIMITS.acceleration;
 return {duration,pitch,twist,feasible,peakSpeed,peakAcceleration};
}
export function openRoutine(s,sourcePose=null,reason='manual'){
 s.queuedStance=null;
 if(s.phase==='open'||s.phase==='opening')return false;
 if(s.autoOpen){if(!s.flowPlan)s.flowPlan=buildFlowPlan(s);if(s.flowPlan&&s.flowBrakingAt===null)s.flowBrakingAt=s.time;s.openingPlan={duration:.40};}
 else s.openingPlan=openingPlan(s);
 s.openingStart=s.opening;s.foldStart=s.fold;s.openAge=0;s.phase='opening';s.openingPose=sourcePose;
 s.openRequestedAt=s.time;s.openReason=reason;s.lastCommand={type:'open',at:s.time,reason};s.commandCount++;return true;
}
function buildFlowPlan(s){
 const stance=STANCES[s.type],horizon=s.duration-s.time-.025;if(!stance||horizon<.15)return null;
 const rates=stanceRates(s);
 const pitch=planAngularRecovery({angle:s.pitch,rate:s.rates.pitch,target:s.targetPitch,nominal:rates.pitch||s.carriedRates.pitch,horizon});
 const twist=planAngularRecovery({angle:s.twist,rate:s.rates.twist,target:0,nominal:rates.twist||s.carriedRates.twist,horizon});
 return pitch&&twist?{at:s.time,duration:Math.max(pitch.duration,twist.duration),pitch,twist}:null;
}
function advanceNominal(s,dt){
 const rates=stanceRates(s),remaining=Math.max(.15,s.duration-s.time);
 const desiredPitch=rates.pitch||s.carriedRates.pitch||clamp(wrap(s.targetPitch-s.pitch)/remaining,-1.5,1.5);
 for(const [axis,target,limit]of[['pitch',desiredPitch,100],['twist',rates.twist||s.carriedRates.twist,120]]){const old=s.rates[axis],next=old+clamp((target-old)*14,-limit,limit)*dt;s[axis]+=(old+next)*.5*dt;s.rates[axis]=next;}
}
function advanceFlow(s,dt){
 if(!s.flowPlan){advanceNominal(s,dt);return;}
 const age=s.time-s.flowPlan.at,p=sampleAngularRecovery(s.flowPlan.pitch,age),t=sampleAngularRecovery(s.flowPlan.twist,age);s.pitch=p.angle;s.twist=t.angle;s.rates.pitch=p.rate;s.rates.twist=t.rate;
}
function qualify(s){
 const e=s.episode;if(!e||e.activeTime<.24)return;
 const pitchRotation=Math.abs(s.pitch-e.pitchStart),twistRotation=Math.abs(s.twist-e.twistStart),axis=STANCES[e.type].axis;
 const rotation=axis==='both'?Math.min(pitchRotation,twistRotation):axis==='twist'?twistRotation:pitchRotation,turns=Math.floor((rotation+.35)/TAU);
 while(e.credited<turns){
  e.credited++;const repeats=s.events.filter(event=>event.type===e.type).length,points=Math.round(STANCES[e.type].points*Math.max(.25,.60**repeats));
  s.events.push({id:s.flightId+':'+s.events.length,type:e.type,at:s.time,points,qualified:true,relativeRotation:rotation,rotation,pitchRotation,twistRotation});
 }
 s.progress=clamp((rotation-e.credited*TAU)/TAU,0,1);
 const styles=new Set(s.events.map(e=>e.type)).size;
 s.pendingPoints=Math.round(s.events.reduce((sum,e)=>sum+e.points,0)*(1+.25*Math.max(0,styles-1)));
}
export function stepRoutine(s,dt,{openingPose=null,linkPose=null}={}){
 if(s.autoOpen&&s.type&&!s.flowPlan&&s.duration-s.time-dt<=FLOW_BRAKE_REMAINING+1e-8){s.flowPlan=buildFlowPlan(s);if(s.flowPlan)s.flowBrakingAt=s.time;}
 if(s.autoOpen&&s.phase==='active'&&s.flowPlan&&s.duration-s.time-dt<=FLOW_OPEN_REMAINING+1e-8){
  if(openRoutine(s,openingPose,'flow')){s.autoOpenTriggered=true;s.autoOpenedAt=s.time;}
 }
 s.time+=dt;s.age+=dt;
 if(s.phase==='active'){
  const stance=STANCES[s.type];s.episode.activeTime+=dt;if(s.autoOpen)advanceFlow(s,dt);else advanceNominal(s,dt);
  s.fold+=(stance.fold-s.fold)*(1-Math.exp(-14*dt));s.opening*=Math.exp(-18*dt);qualify(s);
 }else if(s.phase==='opening'){
  s.openAge+=dt;const u=ease(s.openAge/s.openingPlan.duration);
  if(s.autoOpen)advanceFlow(s,dt);else{const p=sampleCurve(s.openingPlan.pitch,s.openAge),t=sampleCurve(s.openingPlan.twist,s.openAge);s.pitch=p.angle;s.twist=t.angle;s.rates.pitch=p.rate;s.rates.twist=t.rate;}
  s.fold=s.foldStart*(1-u);s.opening=s.openingStart+(1-s.openingStart)*u;qualify(s);
  if(s.openAge>=s.openingPlan.duration&&(!s.autoOpen||s.flowPlan&&s.time-s.flowPlan.at>=s.flowPlan.duration-1e-8)){s.phase='open';s.opening=1;s.fold=0;s.episode=null;s.type=null;}
 }else{
  s.pitch+=s.rates.pitch*dt;s.twist+=s.rates.twist*dt;s.fold=0;s.opening=1;
 }
 const queued=s.queuedStance;
 if(queued&&(s.phase!=='active'||s.flowPlan))s.queuedStance=null;
 else if(queued&&s.episode?.credited>=queued.afterCredit){
  s.queuedStance=null;
  const available=isStanceAvailable(s,queued.type),sourcePose=available?(typeof linkPose==='function'?linkPose():linkPose):null;
  if(available&&chooseStance(s,queued.type,sourcePose)){
   s.lastLink={from:queued.afterType,to:queued.type,requestedAt:queued.requestedAt,startedAt:s.time};
   s.lastCommand={type:queued.type,at:s.time,source:'link',requestedAt:queued.requestedAt};
  }
 }
 return s;
}
export function routineSnapshot(s){
 const safety=s.phase==='open'?{feasible:true,duration:0}:s.phase==='opening'?{feasible:s.duration-s.time>=s.openingPlan.duration-s.openAge+.025,duration:Math.max(0,s.openingPlan.duration-s.openAge)}:s.autoOpen?{feasible:true,duration:.40}:openingPlan(s);
 const nominal=stanceRates(s);
 return {flightId:s.flightId,flightT:s.time,duration:s.duration,type:s.type,phase:s.phase,age:s.age,openAge:s.openAge,fold:s.fold,opening:s.opening,progress:s.progress,pitch:s.pitch,twist:s.twist,rates:{...s.rates},
  completed:s.events.map(e=>({...e})),pendingPoints:s.pendingPoints,styles:[...new Set(s.events.map(e=>e.type))],canOpenSafely:safety.feasible,safeOpenDuration:safety.duration,
  openRequestedAt:s.openRequestedAt,lastCommand:s.lastCommand,commandCount:s.commandCount,sourcePose:s.figurePose,openingPose:s.openingPose,queuedType:s.queuedStance?.type??null,queuedLink:s.queuedStance?{...s.queuedStance}:null,lastLink:s.lastLink?{...s.lastLink}:null,
  autoOpen:s.autoOpen,autoOpenAt:Math.max(0,s.duration-FLOW_OPEN_REMAINING),autoOpenTriggered:s.autoOpenTriggered,autoOpenedAt:s.autoOpenedAt,openReason:s.openReason,figureAvailable:Object.keys(STANCES).some(type=>isStanceAvailable(s,type)),braking:!!s.flowPlan,flowBrakingAt:s.flowBrakingAt,flowBrake:s.flowPlan,carriedRates:{...s.carriedRates},pitchDirection:s.pitchDirection,nominalRates:{pitch:nominal.pitch||s.carriedRates.pitch,twist:nominal.twist||s.carriedRates.twist}};
}
export function canCatchRoutine(s){return s.opening>=.94&&s.fold<=.15&&Math.abs(wrap(s.twist))<.20&&Math.abs(s.rates.twist)<1.2;}
export function bankRoutine(s){
 const result={flightId:s.flightId,points:s.pendingPoints,events:s.events.map(e=>({...e})),figures:s.events.map(e=>e.type),styles:[...new Set(s.events.map(e=>e.type))]};
 s.pendingPoints=0;s.events=[];s.episode=null;s.queuedStance=null;return result;
}
export function discardRoutine(s){s.pendingPoints=0;s.events=[];s.episode=null;s.queuedStance=null;}
