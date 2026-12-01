// Optional one-touch recipes go through the ordinary figure request API.
// Actual turns, body handoffs, Flow recovery and banking stay in their existing
// controllers. This director has no access to COM, impulse, bars or score.
import {AERIAL_COMBOS,FREESTYLE_COMBO,aerialCombo} from './aerial-combo-catalog.js';
import {createRoutineController,beginRoutineFlight,requestRoutineStance,stepRoutine,openRoutine,canCatchRoutine} from './routine-controller.js';

export const COMBO_FIRST_FIGURE_AT=.10;
export const COMBO_LINK_REQUEST_DELAY=.08;
const accepted=value=>value===true||value?.accepted===true;
function progress(events,figures){
 let index=0;
 for(const event of events||[])if(event.qualified===true&&event.type===figures[index])index++;
 return index;
}

export function createAerialComboDirector({selected=FREESTYLE_COMBO}={}){
 let selection=aerialCombo(selected)?.id||FREESTYLE_COMBO,armed=null,active=null,lastLanding=null;
 const notifications=[];
 const notify=(type,extra={})=>{notifications.push({type,...extra});if(notifications.length>8)notifications.shift();};
 function select(id){
  if(id!==FREESTYLE_COMBO&&!aerialCombo(id))return false;
  if(id===selection)return true;
  selection=id;
  // A change is an explicit override; it never redirects a running sequence.
  if(active||armed)cancel('selection-changed');
  return true;
 }
 function arm(id=selection){
  const recipe=aerialCombo(id);if(!recipe)return false;
  armed=armed===id?null:id;notify(armed?'armed':'disarmed',{id});return true;
 }
 function start(routine,id=selection){
  const recipe=aerialCombo(id);
  if(!recipe||routine.phase==='opening'||routine.flowPlan||routine.type||routine.events.length||routine.queuedStance)return false;
  active={id:recipe.id,label:recipe.label,flightId:routine.flightId,figures:[...recipe.figures],requested:0,qualified:0,firstRequestedAt:null,status:'armed',reason:null};
  lastLanding=null;armed=null;return true;
 }
 function beginFlight(routine){
  const requested=armed;active=null;lastLanding=null;armed=null;
  if(requested)start(routine,requested);
  return snapshot();
 }
 function cancel(reason='manual'){
  const existed=!!active||!!armed;armed=null;
  if(!active)return existed;
  active.status='cancelled';active.reason=reason;
  notify('cancelled',{id:active.id,reason});
  return true;
 }
 function update(routine,{request=type=>requestRoutineStance(routine,type)}={}){
  if(!active||active.status==='cancelled'||active.status==='landed'||active.status==='missed')return snapshot();
  if(routine.flightId!==active.flightId){cancel('different-flight');return snapshot();}
  active.qualified=progress(routine.events,active.figures);
  if(active.qualified===active.figures.length){active.status='awaiting-catch';return snapshot();}
  if(routine.phase==='opening'||routine.flowPlan||routine.autoOpenTriggered){active.status='recovering';active.reason='landing';return snapshot();}
  if(active.status==='recovering'||active.status==='unavailable')return snapshot();
  if(routine.time<COMBO_FIRST_FIGURE_AT)return snapshot();
  if(active.requested===0){
   // A manual/prequeued figure wins. Do not reset its orientation or episode.
   if(routine.type||routine.events.length||routine.queuedStance){cancel('manual-figure');return snapshot();}
   if(!accepted(request(active.figures[0]))){active.status='unavailable';active.reason='not-enough-airtime';notify('unavailable',{id:active.id,reason:active.reason});return snapshot();}
   active.firstRequestedAt=routine.time;active.requested=1;active.status='active';
   notify('started',{id:active.id,figure:active.figures[0]});
   return snapshot();
  }
  if(active.requested<active.figures.length&&routine.time-active.firstRequestedAt>=COMBO_LINK_REQUEST_DELAY-1e-8){
   const next=active.figures[active.requested];
   if(accepted(request(next))){active.requested++;active.status='linked';notify('queued',{id:active.id,figure:next});}
   else{active.status='unavailable';active.reason='not-enough-time-to-link';notify('unavailable',{id:active.id,reason:active.reason});}
  }
  return snapshot();
 }
 function bank(actualBank){
  if(!active||['cancelled','landed','missed'].includes(active.status)||actualBank?.flightId!==active.flightId)return null;
  active.qualified=progress(actualBank.events,active.figures);
  const completed=active.qualified===active.figures.length;
  active.status=completed?'landed':'missed';active.reason=completed?null:'incomplete';
  lastLanding={id:active.id,label:active.label,flightId:active.flightId,completed,figures:[...active.figures],qualified:active.qualified};
  if(completed)notify('landed',{...lastLanding,figures:[...lastLanding.figures]});
  return {...lastLanding,figures:[...lastLanding.figures]};
 }
 function reset(){active=null;armed=null;lastLanding=null;notifications.length=0;}
 function takeEvents(){return notifications.splice(0).map(event=>({...event,...(event.figures?{figures:[...event.figures]}:{})}));}
 function snapshot(){return{selected:selection,armed,active:active?{...active,figures:[...active.figures]}:null,lastLanding:lastLanding?{...lastLanding,figures:[...lastLanding.figures]}:null};}
 return {select,arm,start,beginFlight,update,cancel,bank,reset,snapshot,takeEvents};
}

// Explicit opt-in preview, intended for opening a combo picker, not each frame.
// The private routine executes the exact qualification and catch predicates.
export function previewAerialCombo(id,{duration,autoOpen=true,pitch=-.2,pitchRate=.4,targetPitch=-.3}={}){
 const recipe=aerialCombo(id);
 if(!recipe||!Number.isFinite(duration)||duration<=0)return{available:false,reason:'invalid-flight',qualified:[],catchReady:false};
 const routine=createRoutineController({autoOpen}),director=createAerialComboDirector({selected:id});
 beginRoutineFlight(routine,{flightId:1,duration,pitch,pitchRate,targetPitch,autoOpen});director.start(routine);
 const dt=1/120;
 while(routine.time<duration-1e-8){
  director.update(routine);
  // Only this private preview performs the player's required manual OPEN.
  // The live director never issues OPEN or replaces the chosen mode.
  if(!autoOpen&&routine.type&&routine.phase==='active'&&duration-routine.time<=.55)openRoutine(routine);
  stepRoutine(routine,Math.min(dt,duration-routine.time));
 }
 director.update(routine);
 const qualified=[...new Set(routine.events.filter(event=>event.qualified).map(event=>event.type))];
 const completed=progress(routine.events,recipe.figures)===recipe.figures.length,catchReady=canCatchRoutine(routine);
 return{available:completed&&catchReady,reason:completed?(catchReady?null:'not-enough-open-time'):director.snapshot().active?.reason||'not-enough-airtime',qualified,catchReady,requiresManualOpen:!autoOpen};
}
export function aerialComboOptions(flight){return AERIAL_COMBOS.map(recipe=>({...recipe,figures:[...recipe.figures],...previewAerialCombo(recipe.id,flight)}));}
