// CPU-only staged route inspection contract. This is not a completion test.
import assert from 'node:assert/strict';
import {hashAB,assertABFrame,assertABActorWitness} from './world_ab_protocol.mjs';

export const WORLD_ROUTE_SCHEMA=2;
export const WORLD_ROUTE_KIND='stagedrouteinspection';
export const WORLD_ROUTE_PHASES=['suspension','air','catch'];
export function worldRouteMatrix(definitions,{characters=['marc'],shows=['marina','airshow','regatta'],variants=[0,1,2],orientations=['portrait','landscape'],points=['start','middle','final']}={}){
 const rows=[];
 for(const character of characters)for(const showId of shows)for(const variant of variants)for(const orientation of orientations)for(const point of points){
  assert(['marc','claire'].includes(character),'Unknown route actor');assert(['portrait','landscape'].includes(orientation),'Unknown route orientation');assert(['start','middle','final'].includes(point),'Unknown route point');
  const show=definitions.find(row=>row.id===showId);assert(show&&['marina','airshow','regatta'].includes(showId),'Missing real programme definition');assert(Number.isInteger(variant)&&show.variants[variant]&&variant<3,'Missing actual route variant');
  assert.equal(show.endIndex-show.startIndex,show.transfers,'Programme length differs from real bounds');
  const index=point==='start'?show.startIndex:point==='middle'?Math.floor((show.startIndex+show.endIndex)/2):show.endIndex-1;
  const id=[character,showId,'v'+variant,point+'-'+index,orientation,'balanced'].join('--');
  rows.push({id,character,show:showId,variant,point,index,startIndex:show.startIndex,endIndex:show.endIndex,transfers:show.transfers,route:show.variants[variant].route,orientation,preset:'balanced',viewport:orientation==='portrait'?{width:390,height:844}:{width:844,height:390},deviceScaleFactor:2,inspectionKind:WORLD_ROUTE_KIND});
 }
 assert.equal(new Set(rows.map(row=>row.id)).size,rows.length,'Duplicate staged point would create false coverage');return rows;
}
export function routeCoverage(cases,definitions){
 const expected=worldRouteMatrix(definitions),observed=new Set(cases.map(row=>row.spec?.id??row.id)),matched=expected.filter(spec=>observed.has(spec.id));
 return{requiredMarcPoints:expected.length,observedPoints:observed.size,observedMarcPoints:matched.length,defaultMarcMatrixComplete:matched.length===expected.length,missingMarcPoints:expected.filter(spec=>!observed.has(spec.id)).map(spec=>spec.id),nativeRouteCompletionProven:false,reason:'Warped start/middle/final inspections cannot prove continuous 20/28/36 transfer shows.'};
}
export function assertRouteWitness(snapshot,spec){
 const c=snapshot.controls,pose=c.actorPose,stage=c.stagedRoute;
 assert.equal(c.caseId,spec.id);assert.equal(c.quality.preset,'balanced');assert.equal(c.viewport.width,spec.viewport.width);assert.equal(c.viewport.height,spec.viewport.height);assert.equal(c.viewport.deviceScaleFactor,spec.deviceScaleFactor);assert.equal(snapshot.observed.contexts,1,'Exactly one actual game WebGL context required');
 assert.equal(stage.kind,WORLD_ROUTE_KIND);assert.equal(stage.warpIndex,spec.index);assert.equal(stage.variant,spec.variant);assert.equal(stage.programme.id,spec.show);assert.equal(stage.programme.variant,spec.variant);assert.equal(stage.programme.startIndex,spec.startIndex);assert.equal(stage.programme.endIndex,spec.endIndex);assert.equal(hashAB(stage.programme.route),hashAB(spec.route),'Rendered programme differs from selected source variant');
 const actorWitness=assertABActorWitness(c);
 assert(c.clock.nativeInputs.every(event=>event.trusted),'Untrusted DOM launch input');assert(Math.abs(snapshot.observed.skyTime-c.simulation.animationTime)<1e-8,'Sky and actual simulation time differ');
 if(snapshot.phase==='suspension'){assert.equal(c.simulation.state,'swing');assert.equal(c.simulation.active,spec.index);assert.equal(c.simulation.releaseCount,0);}
 else{assert(c.clock.nativeInputs.some(event=>event.type==='pointerdown'||event.type==='keydown'));assert(c.clock.nativeInputs.some(event=>event.type==='pointerup'||event.type==='keyup'));assert.equal(c.simulation.releaseCount,1,'Exactly one real staged flight required');}
 if(snapshot.phase==='air')assert.equal(c.simulation.state,'fly');
 if(snapshot.phase==='catch'){assert.equal(c.simulation.state,'swing');assert.equal(c.simulation.active,spec.index+1,'One real physical catch must reach the immediate receiver');assert.equal(stage.programme.lastBank?.bar,spec.index+1,'Actual programme did not bank the physical catch');}
 const env=snapshot.observed.environment;assert.equal(env.stage.status,'ready');assert.equal(env.stage.error,null);assert.equal(env.stage.residentCount,1);assert.equal(env.world.activePacks,1);assert.equal(env.world.activeId,spec.show);assert.equal(env.world.pack.variant,spec.variant);assert.deepEqual(env.world.pack.assets.failed,[]);assert.equal(env.world.pack.assets.loaded,env.world.pack.assets.expected);
 hashAB(c);hashAB(snapshot.domains);return actorWitness;
}
export function compareRouteFrame(reference,candidate,family,{sameArtifact=false}={}){
 const result=assertABFrame(reference,candidate,family);if(sameArtifact)assert.equal(hashAB(reference.domains),hashAB(candidate.domains),'Same-artifact staged replay changed an allowed domain');return result;
}
