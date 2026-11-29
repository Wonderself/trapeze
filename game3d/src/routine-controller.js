// The acrobat's chosen aerial routine. Powered angular control is an arcade
// assist; this module never changes the ballistic centre of mass.
export const STANCES=Object.freeze({
  tuck:{pitchRate:-10.8,twistRate:0,fold:1,points:120},
  layout:{pitchRate:8.6,twistRate:0,fold:.08,points:180},
  twist:{pitchRate:0,twistRate:13.5,fold:.06,points:150},
});
const TAU=Math.PI*2,clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a));
const ease=x=>{const q=clamp(x,0,1);return q*q*(3-2*q);};
export const OPEN_LIMITS=Object.freeze({speed:30,acceleration:360,duration:.40,minDuration:.30});
export function chargeEffort(seconds){return ease((seconds-.12)/.58);}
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
export function createRoutineController(){
 return {flightId:0,duration:0,time:0,phase:'open',type:null,age:0,openAge:0,pitch:0,twist:0,rates:{pitch:0,twist:0},fold:0,opening:1,progress:0,
  baselinePitch:0,baselineRate:0,targetPitch:0,episode:null,events:[],pendingPoints:0,openingPlan:null,openingStart:1,foldStart:0,
  lastCommand:null,commandCount:0,openRequestedAt:null,figurePose:null,openingPose:null};
}
export function beginRoutineFlight(s,{flightId,duration,pitch,pitchRate=0,twist=0,targetPitch}){
 Object.assign(s,createRoutineController(),{flightId,duration,pitch,twist,rates:{pitch:pitchRate,twist:0},baselinePitch:pitch,baselineRate:pitchRate,targetPitch:pitch+wrap(targetPitch-pitch)});
}
function axisValue(s,type){return type==='twist'?s.twist:s.pitch-(s.baselinePitch+s.baselineRate*s.time);}
export function chooseStance(s,type,sourcePose=null){
 if(!STANCES[type]||s.phase==='active'&&s.type===type)return false;
 s.type=type;s.phase='active';s.age=0;s.progress=0;s.openingPlan=null;s.figurePose=sourcePose;
 s.episode={type,start:axisValue(s,type),rawStart:type==='twist'?s.twist:s.pitch,credited:0};
 s.lastCommand={type,at:s.time};s.commandCount++;return true;
}
export function openingPlan(s,remaining=s.duration-s.time){
 const duration=Math.max(OPEN_LIMITS.minDuration,Math.min(OPEN_LIMITS.duration,remaining-.05));
 const finish=(value,rate,target)=>{let delta=wrap(target-value);if(Math.abs(rate)>2.5&&Math.abs(delta)>.75&&delta*rate<0)delta+=Math.sign(rate)*TAU;return value+delta;};
 const targetPitch=finish(s.pitch,s.rates.pitch,s.targetPitch),targetTwist=finish(s.twist,s.rates.twist,0);
 const pitch=curve(s.pitch,s.rates.pitch,targetPitch,duration),twist=curve(s.twist,s.rates.twist,targetTwist,duration);
 let feasible=remaining>=duration+.025,peakSpeed=0,peakAcceleration=0;
 for(let i=0;i<=64;i++)for(const plan of[pitch,twist]){const p=sampleCurve(plan,duration*i/64);peakSpeed=Math.max(peakSpeed,Math.abs(p.rate));peakAcceleration=Math.max(peakAcceleration,Math.abs(p.acceleration));}
 feasible&&=peakSpeed<=OPEN_LIMITS.speed&&peakAcceleration<=OPEN_LIMITS.acceleration;
 return {duration,pitch,twist,feasible,peakSpeed,peakAcceleration};
}
export function openRoutine(s,sourcePose=null){
 if(s.phase==='open'||s.phase==='opening')return false;
 s.openingPlan=openingPlan(s);s.openingStart=s.opening;s.foldStart=s.fold;s.openAge=0;s.phase='opening';s.openingPose=sourcePose;
 s.openRequestedAt=s.time;s.lastCommand={type:'open',at:s.time};s.commandCount++;return true;
}
function qualify(s){
 const e=s.episode;if(!e)return;
 const rotation=Math.abs((e.type==='twist'?s.twist:s.pitch)-e.rawStart),turns=Math.floor((rotation+.35)/TAU);
 while(e.credited<turns){
  e.credited++;const repeats=s.events.filter(event=>event.type===e.type).length,points=Math.round(STANCES[e.type].points*Math.max(.25,.60**repeats));
  s.events.push({id:s.flightId+':'+s.events.length,type:e.type,at:s.time,points,qualified:true,relativeRotation:rotation,rotation:Math.abs((e.type==='twist'?s.twist:s.pitch)-e.rawStart)});
 }
 s.progress=clamp((rotation-e.credited*TAU)/TAU,0,1);
 const styles=new Set(s.events.map(e=>e.type)).size;
 s.pendingPoints=Math.round(s.events.reduce((sum,e)=>sum+e.points,0)*(1+.25*Math.max(0,styles-1)));
}
export function stepRoutine(s,dt){
 s.time+=dt;s.age+=dt;
 if(s.phase==='active'){
  const stance=STANCES[s.type],remaining=Math.max(.15,s.duration-s.time);
  const desiredPitch=s.type==='twist'?clamp(wrap(s.targetPitch-s.pitch)/remaining,-1.5,1.5):stance.pitchRate;
  for(const [axis,target,limit]of[['pitch',desiredPitch,100],['twist',stance.twistRate,120]]){
   const old=s.rates[axis],next=old+clamp((target-old)*14,-limit,limit)*dt;s[axis]+=(old+next)*.5*dt;s.rates[axis]=next;
  }
  s.fold+=(stance.fold-s.fold)*(1-Math.exp(-14*dt));s.opening*=Math.exp(-18*dt);qualify(s);
 }else if(s.phase==='opening'){
  s.openAge+=dt;const p=sampleCurve(s.openingPlan.pitch,s.openAge),t=sampleCurve(s.openingPlan.twist,s.openAge),u=ease(s.openAge/s.openingPlan.duration);
  s.pitch=p.angle;s.twist=t.angle;s.rates.pitch=p.rate;s.rates.twist=t.rate;s.fold=s.foldStart*(1-u);s.opening=s.openingStart+(1-s.openingStart)*u;qualify(s);
  if(s.openAge>=s.openingPlan.duration){s.phase='open';s.opening=1;s.fold=0;s.episode=null;s.type=null;}
 }else{
  s.pitch+=s.rates.pitch*dt;s.twist+=s.rates.twist*dt;s.fold=0;s.opening=1;
 }
 return s;
}
export function routineSnapshot(s){
 const safety=s.phase==='open'?{feasible:true,duration:0}:s.phase==='opening'?{feasible:s.duration-s.time>=s.openingPlan.duration-s.openAge+.025,duration:Math.max(0,s.openingPlan.duration-s.openAge)}:openingPlan(s);
 return {flightId:s.flightId,type:s.type,phase:s.phase,age:s.age,openAge:s.openAge,fold:s.fold,opening:s.opening,progress:s.progress,pitch:s.pitch,twist:s.twist,rates:{...s.rates},
  completed:s.events.map(e=>({...e})),pendingPoints:s.pendingPoints,styles:[...new Set(s.events.map(e=>e.type))],canOpenSafely:safety.feasible,safeOpenDuration:safety.duration,
  openRequestedAt:s.openRequestedAt,lastCommand:s.lastCommand,commandCount:s.commandCount,sourcePose:s.figurePose,openingPose:s.openingPose};
}
export function canCatchRoutine(s){return s.opening>=.94&&s.fold<=.15&&Math.abs(wrap(s.twist))<.20&&Math.abs(s.rates.twist)<1.2;}
export function bankRoutine(s){
 const result={flightId:s.flightId,points:s.pendingPoints,events:s.events.map(e=>({...e})),figures:s.events.map(e=>e.type),styles:[...new Set(s.events.map(e=>e.type))]};
 s.pendingPoints=0;s.events=[];s.episode=null;return result;
}
export function discardRoutine(s){s.pendingPoints=0;s.events=[];s.episode=null;}
