import * as THREE from 'three';
import {createIrisGeometry} from './character-detail-geometry.js';
import {OPTICAL_DETAIL,OPTICAL_IRIS_RADIUS,OPTICAL_PUPIL_RADIUS,OPTICAL_ENVELOPE_RADIUS,opticalDetailProfile,chooseOpticalDetail,opticalPerspectiveMultiplier,opticalSilhouetteBoundPx} from './optic-detail.js';

// Actor-local, weakly owned CPU caches: at most HIGH/MEDIUM/LOW. Inactive
// BufferGeometries keep their CPU attributes but dispose their renderer VBO/VAO
// state. Reusing a disposed BufferGeometry uploads it again on the next draw.
const actors=new WeakMap();
function opticalMeshes(actor){
  const eyes=actor.userData.eyes||[];
  if(eyes.length!==2)throw Error('Two optical groups required');
  return eyes.flatMap(gaze=>[gaze.parent.children.find(o=>o.isMesh),...gaze.children.filter(o=>o.isMesh)]);
}
function inferLevel(meshes){
  const parameters=meshes[0]?.geometry.parameters;
  for(const [level,p]of Object.entries(OPTICAL_DETAIL))if(parameters?.widthSegments===p.scleraSegments&&parameters?.heightSegments===p.scleraRows)return level;
  throw Error('Unknown initial optical geometry');
}
function geometryBytes(geometries){
  let bytes=0;const seen=new Set();
  for(const geometry of geometries)for(const attribute of [...Object.values(geometry.attributes),...(geometry.index?[geometry.index]:[])])if(!seen.has(attribute)){seen.add(attribute);bytes+=attribute.array.byteLength;}
  return bytes;
}
function createLevel(level){
  const p=opticalDetailProfile(level),geometries=[];
  for(let eye=0;eye<2;eye++){
    const cornea=new THREE.SphereGeometry(.0254,p.corneaSegments,p.corneaRows,0,Math.PI*2,0,.62);cornea.rotateX(Math.PI/2);
    geometries.push(new THREE.SphereGeometry(.025,p.scleraSegments,p.scleraRows),createIrisGeometry(OPTICAL_IRIS_RADIUS,.025,{rows:p.irisRows,segments:p.irisSegments}),new THREE.CircleGeometry(OPTICAL_PUPIL_RADIUS,p.pupilSegments),cornea);
  }
  return geometries;
}
export function registerOpticalLOD(actor,initialLevel){
  if(actors.has(actor))return;
  const meshes=opticalMeshes(actor);
  if(meshes.length!==8||meshes.some(mesh=>!mesh))throw Error('Eight optical meshes required');
  const level=initialLevel||inferLevel(meshes);opticalDetailProfile(level);
  actors.set(actor,{meshes,groups:actor.userData.eyes.map(gaze=>gaze.parent),level,cache:new Map([[level,meshes.map(mesh=>mesh.geometry)]]),generations:{high:0,medium:0,low:0,[level]:1},released:new Set(),suspended:false,switches:0,disposalRequests:0,measurements:0,effectiveDiameter:0,idealDiameter:0,perspectiveMultiplier:1,forced:false,decisionReason:'factory-'+level,policyContext:'factory',point:new THREE.Vector3()});
}
function stateFor(actor){registerOpticalLOD(actor);return actors.get(actor);}
// Game preparation calls this once before compile. CPU-only cached geometries
// have no mesh reference/upload until chosen; yields reuse the existing boot path.
export async function prepareOpticalLOD(actor,{yieldControl=async()=>{}}={}){
  const state=stateFor(actor);
  for(const level of ['high','medium','low'])if(!state.cache.has(level)){
    state.cache.set(level,createLevel(level));state.generations[level]++;
    await yieldControl();
  }
}
function release(state,geometries){for(const geometry of new Set(geometries))if(!state.released.has(geometry)){geometry.dispose();state.released.add(geometry);state.disposalRequests++;}}
export function suspendOpticalLOD(actor){
  const state=actors.get(actor);if(!state||state.suspended)return;
  release(state,state.cache.get(state.level));state.suspended=true;
}
export function disposeOpticalLOD(actor){
  const state=actors.get(actor);if(!state)return;
  for(const geometries of state.cache.values())release(state,geometries);
  state.cache.clear();actors.delete(actor);
}
function measure(state,camera,height){
  state.idealDiameter=Infinity;state.perspectiveMultiplier=Infinity;state.projectionReason='valid';
  if(!Number.isFinite(height)||height<=0){state.projectionReason='invalid-viewport-high';return Infinity;}
  if(!camera?.isCamera){state.projectionReason='invalid-camera-high';return Infinity;}
  camera.updateMatrixWorld();
  const parent=state.groups[0].parent;
  if(state.groups.every(group=>group.parent===parent)){parent.updateWorldMatrix(true,false);for(const group of state.groups)group.updateWorldMatrix(false,false);}
  else for(const group of state.groups)group.updateWorldMatrix(true,false);
  let effective=0,ideal=0,correction=1;
  for(const group of state.groups){
    state.point.setFromMatrixPosition(group.matrixWorld).applyMatrix4(camera.matrixWorldInverse);
    const scale=group.matrixWorld.getMaxScaleOnAxis(),radius=.025*scale,envelope=OPTICAL_ENVELOPE_RADIUS*scale,depth=-state.point.z;
    if(!(depth-envelope>camera.near)){state.projectionReason='near-plane-high';return Infinity;}
    let diameter,multiplier;
    if(camera.isPerspectiveCamera){diameter=height*Math.abs(camera.projectionMatrix.elements[5])*radius/depth;multiplier=opticalPerspectiveMultiplier({depth,envelopeRadius:envelope,offAxisRadius:Math.hypot(state.point.x,state.point.y)});}
    else if(camera.isOrthographicCamera){diameter=height*Math.abs(camera.projectionMatrix.elements[5])*radius;multiplier=1;}
    else{state.projectionReason='unsupported-camera-high';return Infinity;}
    if(!Number.isFinite(diameter)||diameter<0||!Number.isFinite(multiplier)){state.projectionReason='invalid-projection-high';return Infinity;}
    effective=Math.max(effective,diameter*multiplier);ideal=Math.max(ideal,diameter);correction=Math.max(correction,multiplier);
  }
  state.idealDiameter=ideal;state.perspectiveMultiplier=correction;return effective;
}
export function updateOpticalLOD(actor,camera,viewportHeight,{forceHigh=false,reason='gameplay'}={}){
  const state=stateFor(actor);state.forced=!!forceHigh;state.policyContext=reason;
  if(!actor.visible&&!forceHigh){state.decisionReason='hidden-suspended';suspendOpticalLOD(actor);return false;}
  state.measurements++;state.effectiveDiameter=measure(state,camera,viewportHeight);
  const level=chooseOpticalDetail(state.effectiveDiameter,state.level,{forceHigh});
  const changed=level!==state.level;
  state.decisionReason=forceHigh?'forced-high':!Number.isFinite(state.effectiveDiameter)?state.projectionReason:state.effectiveDiameter>=12?'close-globe-high':changed?'projected-globe-'+level:'hysteresis-held-'+level;
  if(changed){
    if(!state.cache.has(level)){state.cache.set(level,createLevel(level));state.generations[level]++;}
    const previous=state.cache.get(state.level),next=state.cache.get(level);
    for(let i=0;i<state.meshes.length;i++)state.meshes[i].geometry=next[i];
    release(state,previous);state.level=level;state.switches++;
  }
  for(const geometry of state.cache.get(state.level))state.released.delete(geometry);
  state.suspended=false;return changed;
}
export function inspectOpticalLOD(actor){
  const state=actors.get(actor);if(!state)return null;
  return{level:state.level,cacheLevels:[...state.cache.keys()],cacheLimit:3,generations:{...state.generations},cachedCPUAttributeBytes:[...state.cache.values()].reduce((sum,g)=>sum+geometryBytes(g),0),activeAttributeBytes:state.suspended?0:geometryBytes(state.cache.get(state.level)),suspended:state.suspended,switches:state.switches,disposalRequests:state.disposalRequests,measurements:state.measurements,idealGlobeDiameterPx:state.idealDiameter,effectiveGlobeDiameterPx:state.effectiveDiameter,perspectiveMultiplier:state.perspectiveMultiplier,forcedHigh:state.forced,policyContext:state.policyContext,decisionReason:state.decisionReason,projectionReason:state.projectionReason||'unmeasured',silhouetteBoundPx:state.level==='high'?0:opticalSilhouetteBoundPx(state.level,state.effectiveDiameter).maximum};
}
