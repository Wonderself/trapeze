import * as THREE from 'three';
import {finishConstruction,finishConstructionAsync} from './construction-steps.js';
import {createBiomeSteps,normalizeEnvironmentId} from './environment-biomes.js';
import {createCoastInteractions} from './coast-interactions.js';

const MENU_PLATFORM=Object.freeze({x:-7,y:-3.5,z:0,width:9,depth:7});
// Four physical sectors remain the course's property. This controller owns
// presentation only: one selected biome, no hidden copies and no bar edits.
function createController(scene,segs,options={}){
 const group=new THREE.Group();group.name='activeEnvironmentWorld';scene.add(group);
 let active=null,building=null,programme=null,generation=0,requested=null,pending=null,disposed=false,time=0,wind=0;
 let ready=Promise.resolve(true),preparedCount=0,disposedCount=0,cancelledCount=0;
 const interactions=createCoastInteractions();
 const construction={budgetMs:options.budgetMs??8,...options};
 const release=pack=>{if(pack){pack.dispose();disposedCount++;}};
 function cancelPreparation(){generation++;if(building){building.dispose();building=null;cancelledCount++;}requested=null;pending=null;}
 function* guardedBuild(id,token){
  const steps=createBiomeSteps(id,{segs,programme,onAllocate:partial=>{if(token===generation)building=partial;else partial.dispose();}});
  try{for(;;){if(disposed||token!==generation)return null;const step=steps.next();if(step.done)return step.value;yield step.value;}}
  finally{steps.return?.();}
 }
 function prepareEnvironment(rawId,{programme:nextProgramme,...buildOptions}={}){
  if(disposed)return Promise.reject(new Error('World controller is disposed'));
  const id=normalizeEnvironmentId(rawId);
  if(nextProgramme)setProgramme(nextProgramme);
  if(active?.id===id){active.setProgramme(programme);ready=active.ready;return ready;}
  if(requested===id&&pending)return pending;
  cancelPreparation();const token=generation;requested=id;
  release(active);active=null;group.clear();
  pending=(async()=>{
   let pack;
   try{
    pack=await finishConstructionAsync(guardedBuild(id,token),{...construction,...buildOptions});
    if(!pack)return false;
    const ok=await pack.ready;
    if(disposed||token!==generation){pack.dispose();return false;}
    if(!ok){pack.dispose();throw new Error(`Environment ${id} has missing material assets`);}
    active=pack;building=null;group.add(pack.group);pack.setProgramme(programme);preparedCount++;return true;
   }catch(error){if(pack)pack.dispose();else if(token===generation)building?.dispose();if(token===generation)building=null;throw error;}
   finally{if(token===generation){requested=null;pending=null;}}
  })();ready=pending;return pending;
 }
 function prepareSync(id){cancelPreparation();release(active);active=finishConstruction(guardedBuild(normalizeEnvironmentId(id),generation));building=null;group.add(active.group);ready=active.ready;preparedCount++;return active;}
 function setProgramme(snapshot){programme=snapshot?{...snapshot}:null;active?.setProgramme(programme);}
 function update(t,context={}){time=t;wind=Number.isFinite(context.wind)?context.wind:0;const events=interactions.update(t,context);active?.update(t,context,events);}
 function applyMood(stage,x){if(!active)return;active.setFocus(x);stage.setEnvironment?.(active.id,{progress:active.progress(),wind});active.applyStage(stage);}
 function inspectEnvironment(){return{activeId:active?.id||null,requestedId:requested,generation,building:!!building,activePacks:active?1:0,preparedCount,disposedCount,cancelledCount,disposed,programme:programme?{...programme}:null,pack:active?.inspect()||null};}
 function dispose(){if(disposed)return;cancelPreparation();release(active);active=null;group.removeFromParent();group.clear();disposed=true;}
 return{group,prepareEnvironment,cancelPreparation,setProgramme,update,applyMood,inspectEnvironment,dispose,
  get ready(){return ready;},get water(){return active?.water||null;},get batches(){return active?.batches||{};},
  perchBar:()=>-1,spots:[],marquee:null,bulbCount:0,menuPlatform:MENU_PLATFORM,
  lifeState:()=>{const activity=active?.activity();return{time,programme,environment:inspectEnvironment(),interactions:interactions.state(),birds:activity?.birds||[],birdReactions:activity?.totals||{},movingBoats:activity?.boats||[],details:activity||null,landscape:active?.inspect()||null};},
  _prepareSync:prepareSync,
 };
}
export function createWorld(scene,segs,options={}){const world=createController(scene,segs,options);if(!options.deferEnvironment&&options.environmentId!==null)world._prepareSync(options.environmentId||'marina');return world;}
export async function createWorldAsync(scene,segs,options={}){const world=createController(scene,segs,options);if(!options.deferEnvironment&&options.environmentId!==null)await world.prepareEnvironment(options.environmentId||'marina');return world;}
export function* createWorldSteps(scene,segs,options={}){const world=createController(scene,segs,options);if(!options.deferEnvironment&&options.environmentId!==null){world._prepareSync(options.environmentId||'marina');yield 'environment-ready';}return world;}
