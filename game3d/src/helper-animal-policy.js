// Original Festival11 guides. They communicate the visible task; they never
// choose an interception, alter a launch, move the athlete or award points.
export const ANIMAL_HELPER_SPECIES=Object.freeze({marina:'pelican',airshow:'macaw',regatta:'dolphin'});
export const DOLPHIN_DEMO_SECONDS=1.75;
const clamp=(value,min,max)=>Math.max(min,Math.min(max,value));
export const animalEnvironment=id=>id==='boardwalk'?'airshow':Object.hasOwn(ANIMAL_HELPER_SPECIES,id)?id:'marina';
export function finiteAnimalPoint(value){return !!value&&['x','y','z'].every(key=>Number.isFinite(value[key]));}
const copy=value=>({x:value.x,y:value.y,z:value.z});

/** Only public, already visible information belongs here. `ringCenter` is the
 * centre of the actual drawn hoop, not an internal launch/interception plan.
 * Passing a context does not transfer ownership of any of its objects. */
export function animalGuidance(context={}){
 const environment=animalEnvironment(context.environmentId||context.showId),species=ANIMAL_HELPER_SPECIES[environment];
 const phase=context.phase||context.state||'idle',active=context.enabled!==false&&context.mode==='playing'&&['swing','fly'].includes(phase);
 const bar=finiteAnimalPoint(context.barPosition)?context.barPosition:null,receiver=finiteAnimalPoint(context.receiverPosition)?context.receiverPosition:null;
 const ring=finiteAnimalPoint(context.ringCenter)?context.ringCenter:null,timing=context.timing;
 const green=phase==='swing'&&timing?.suitable===true&&timing.direction>0;
 const duration=Number.isFinite(context.duration)&&context.duration>0?context.duration:1;
 const flightAge=Number.isFinite(context.flightT)?Math.max(0,context.flightT):0,remaining=Math.max(0,duration-flightAge),progress=clamp(flightAge/duration,0,1);
 if(!active||!bar||!receiver)return{active:false,environment,species,phase:'hidden',cue:null,target:null,green:false,remaining,ring:null};
 if(species==='dolphin')return{active:!!ring,environment,species,phase:ring?'ring-demonstration':'hidden',cue:ring?'ring':null,target:ring?copy(ring):null,green,remaining,ring:ring?copy(ring):null};
 if(phase==='swing')return{active:true,environment,species,phase:green?'green-wing-cue':'perched',cue:green?'release':null,target:{x:bar.x,y:bar.y+.033,z:bar.z+.52},green,remaining,ring:ring?copy(ring):null};
 const open=species==='macaw'&&context.autoOpen===false&&remaining>=.42&&remaining<=.95;
 const towardRing=species==='pelican'&&ring&&progress<.65,target=towardRing?ring:receiver;
 return{active:true,environment,species,phase:open?'open-wing-cue':towardRing?'ring-guide':'receiver-guide',cue:open?'open':towardRing?'ring':'receiver',target:{x:target.x-.60,y:target.y+.72,z:target.z+.82},green:false,remaining,ring:ring?copy(ring):null};
}

/** A readable cartoon demonstration of the real hoop location. It is not a
 * ballistic prediction for the player. At the apex its nose/body line points
 * through the hoop; the actor alone continues to own ring collision/scoring. */
export function dolphinDemonstration(ring,age,{seaY=-8.35,reducedMotion=false}={}){
 if(!finiteAnimalPoint(ring)||!Number.isFinite(age)||!Number.isFinite(seaY))return null;
 const duration=reducedMotion?2.4:DOLPHIN_DEMO_SECONDS,u=clamp(age/duration,0,1),s=u*u*(3-2*u);
 const water=seaY+.16,height=Math.max(.45,ring.y-water),x=ring.x-1.65+3.30*s,y=water+Math.sin(Math.PI*u)*height;
 const dx=3.30*6*u*(1-u)/duration,dy=Math.cos(Math.PI*u)*Math.PI*height/duration;
 return{x,y,z:ring.z-.48,pitch:Math.atan2(dy,Math.max(.18,dx)),progress:u,duration,complete:age>=duration,apex:{x:ring.x,y:ring.y,z:ring.z-.48},waterY:water};
}
