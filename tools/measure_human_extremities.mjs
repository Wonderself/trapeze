// CPU metrology of the authored body and the actual native hand articulation.
// This tool reads candidate geometry; it never writes assets or changes a rig.
import fs from 'node:fs';
import {installLegacyWardrobeForAuthoring} from './legacy_wardrobe_authoring.mjs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import * as THREE from '../game3d/node_modules/three/build/three.module.js';
import {createHero,poseHero,getCOM,getInertia,getInertiaAboutAxis} from '../game3d/src/player.js';

const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const SHA=bytes=>createHash('sha256').update(bytes).digest('hex');
const V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z);
const BINS=[-.22,-.18,-.14,-.10,-.08,-.06,-.052,-.048,-.04,-.03,-.01,0,.025,.05,.08,.11];
const DEFAULT='/workspace/trapeze-evidence/bright-human/wave-02/candidate-05-native-cervical';
const input=process.argv[2]||`${DEFAULT}/export-pair/human-sport.json`;
const out=process.argv[3]||`${DEFAULT}/extremities`;
const bytes=fs.readFileSync(input),pack=JSON.parse(bytes),actor=pack.characters.marc;
const headFile=path.join(path.dirname(input),'head-sculpt.json'),headBytes=fs.readFileSync(headFile),head=JSON.parse(headBytes);
assert.equal(actor.source.blendSHA256,(head.sources?.marc||head.source).blendSHA256,'same saved source for body and head');
const previousFull=globalThis.__TRAPEZE_FULL_HUMAN_DISABLED__,previousSculpt=globalThis.__TRAPEZE_SCULPT_DISABLED__;
const releaseLegacy=installLegacyWardrobeForAuthoring();
try{
globalThis.__TRAPEZE_SCULPT_DISABLED__=true;
globalThis.__TRAPEZE_FULL_HUMAN_DISABLED__=true;
const hero=createHero('marc'),rig=hero.userData.skeleton;
const chest=hero.userData.wardrobe.parts.find(mesh=>mesh.name==='Native chest');
function geometryHash(g){const a=g.attributes;return SHA(JSON.stringify({position:Array.from(a.position.array),normal:Array.from(a.normal.array),uv:Array.from(a.uv.array),index:Array.from(g.index.array),
  skinIndex:a.skinIndex?Array.from(a.skinIndex.array):null,skinWeight:a.skinWeight?Array.from(a.skinWeight.array):null,
  morphPosition:(g.morphAttributes.position||[]).map(a=>Array.from(a.array)),morphNormal:(g.morphAttributes.normal||[]).map(a=>Array.from(a.array))}));}
assert.equal(geometryHash(hero.userData.face.geometry),actor.headBaselineSHA256,'exact saved native head baseline including all four morphs');
assert.equal(head.characters?.marc?.head,undefined,'this metrology consumes candidate05 no-op native head pair');
function physical(){return JSON.stringify({matrices:rig.matrixNodes.map(n=>n.matrixWorld.toArray()),com:getCOM(hero).toArray(),
  inertia:getInertia(hero),axes:[V(1,0,0),V(0,1,0),V(0,0,1)].map(v=>getInertiaAboutAxis(hero,v)),
  palms:hero.userData.hands.map(h=>h.getWorldPosition(V()).toArray())});}
const before=physical();
const geometry=new THREE.BufferGeometry();
for(const[name,source,size,Type]of[['position','positions',3,THREE.Float32BufferAttribute],['normal','normal',3,THREE.Float32BufferAttribute],
  ['uv','uv',2,THREE.Float32BufferAttribute],['skinIndex','skinIndex',4,THREE.Uint16BufferAttribute],['skinWeight','skinWeight',4,THREE.Float32BufferAttribute]])
  geometry.setAttribute(name,new Type(actor.chest[source],size));
geometry.setIndex(actor.chest.index);chest.geometry=geometry;
assert.equal(physical(),before,'loading render geometry must not change physics');
const sourcePoints=Array.from({length:geometry.attributes.position.count},(_,i)=>V().fromBufferAttribute(geometry.attributes.position,i));
const indices=Array.from(geometry.index.array);
const pointKey=p=>p.toArray().map(v=>Math.round(v*1e7)).join(',');

function bounds(points){
  if(!points.length)return null;
  const box=new THREE.Box3().setFromPoints(points),center=box.getCenter(V());
  return {min:box.min.toArray(),max:box.max.toArray(),widthX:box.max.x-box.min.x,depthZ:box.max.z-box.min.z,
    spanY:box.max.y-box.min.y,center:center.toArray(),maxRadius:Math.max(...points.map(p=>Math.hypot(p.x,p.z)))};
}
function sections(points,index){return BINS.map(y=>{
  const segments=[],samples=[];
  for(let t=0;t<index.length;t+=3){
    const triangle=index.slice(t,t+3).map(i=>points[i]);
    if(triangle.every(p=>p.y<y-1e-9)||triangle.every(p=>p.y>y+1e-9))continue;
    const cuts=[];
    for(let k=0;k<3;k++){
      const a=triangle[k],b=triangle[(k+1)%3],da=a.y-y,db=b.y-y;
      if(Math.abs(da)<1e-9&&!cuts.some(p=>p.distanceToSquared(a)<1e-16))cuts.push(a.clone());
      if(da*db<0){const p=a.clone().lerp(b,da/(da-db));if(!cuts.some(q=>q.distanceToSquared(p)<1e-16))cuts.push(p);}
    }
    if(cuts.length===2&&cuts.every(p=>Math.hypot(p.x,p.z)<.15)){
      segments.push(cuts.map(p=>p.toArray()));samples.push(...cuts);
    }
  }
  return {y,segmentCount:segments.length,...bounds(samples),segments};
});}
function boundaryLoops(points,index){
  const ids=new Map(),master=[],remap=points.map(p=>{const key=pointKey(p);if(!ids.has(key)){ids.set(key,master.length);master.push(p);}return ids.get(key);});
  const edges=new Map();for(let t=0;t<index.length;t+=3)for(let k=0;k<3;k++){
    const a=remap[index[t+k]],b=remap[index[t+(k+1)%3]],key=a<b?`${a},${b}`:`${b},${a}`;
    if(!edges.has(key))edges.set(key,{a,b,count:0});edges.get(key).count++;
  }
  const boundary=[...edges.values()].filter(e=>e.count===1),adj=new Map();
  for(const{a,b}of boundary){if(!adj.has(a))adj.set(a,[]);if(!adj.has(b))adj.set(b,[]);adj.get(a).push(b);adj.get(b).push(a);}
  const seen=new Set(),loops=[];
  for(const a of adj.keys())if(!seen.has(a)){
    const queue=[a],component=[];while(queue.length){const id=queue.pop();if(seen.has(id))continue;seen.add(id);component.push(id);queue.push(...adj.get(id));}
    const degree2=component.every(i=>adj.get(i).length===2),ordered=[];
    if(degree2){let previous=null,current=a;do{ordered.push(current);const next=adj.get(current).find(n=>n!==previous);previous=current;current=next;}while(current!==a&&ordered.length<=component.length);assert.equal(ordered.length,component.length);}
    const loop=degree2?ordered:component;
    loops.push({ids:loop,points:loop.map(i=>master[i]),degree2});
  }
  return loops;
}
const sourceLoops=boundaryLoops(sourcePoints,indices);
const representative=new Map(sourcePoints.map((p,i)=>[pointKey(p),i]));
const sourceBoundaryWeights=sourceLoops.map(loop=>{
  const accum=new Map(),ranges=new Map();
  for(const p of loop.points){
    const id=representative.get(pointKey(p)),weights=new Map();
    for(let k=0;k<4;k++){const bone=geometry.attributes.skinIndex.array[id*4+k],w=geometry.attributes.skinWeight.array[id*4+k];if(w>0)weights.set(bone,(weights.get(bone)||0)+w);}
    for(const[bone,w]of weights)accum.set(bone,(accum.get(bone)||0)+w);
    for(const bone of new Set([...accum.keys(),...weights.keys()])){
      if(!ranges.has(bone))ranges.set(bone,[Infinity,-Infinity]);const range=ranges.get(bone),w=weights.get(bone)||0;range[0]=Math.min(range[0],w);range[1]=Math.max(range[1],w);
    }
  }
  return {count:loop.points.length,bounds:bounds(loop.points),weights:[...accum].map(([bone,sum])=>({bone,name:pack.bones[bone],mean:sum/loop.points.length,min:ranges.get(bone)[0],max:ranges.get(bone)[1]}))};
});
function armIndices(side){
  const bones=side?[6,7,8,18]:[3,4,5,17],weight=geometry.attributes.skinWeight.array,bone=geometry.attributes.skinIndex.array;
  const ownWeight=id=>[0,1,2,3].reduce((sum,k)=>sum+(bones.includes(bone[id*4+k])?weight[id*4+k]:0),0);
  return indices.filter((_,i)=>{const t=i-i%3;return indices.slice(t,t+3).every(id=>ownWeight(id)>.5);});
}
function handPoints(hand,grip){
  const p=hand.geometry.attributes.position,m=hand.geometry.morphAttributes.position[0];
  return Array.from({length:p.count},(_,i)=>V().fromBufferAttribute(p,i).lerp(V().fromBufferAttribute(m,i),grip));
}
function frameMetrics(matrix,hand){
  const relative=hand.matrixWorld.clone().invert().multiply(matrix),scale=V(),q=new THREE.Quaternion(),p=V();relative.decompose(p,q,scale);
  return {relativeToHand:relative.toArray(),origin:p.toArray(),quaternion:q.toArray(),rotationAngle:2*Math.acos(Math.min(1,Math.abs(q.w))),scale:scale.toArray(),
    yAxis:V(0,1,0).transformDirection(relative).toArray(),zAxis:V(0,0,1).transformDirection(relative).toArray()};
}
function posedBodyPoints(hand){
  chest.skeleton.update();const toHand=hand.matrixWorld.clone().invert().multiply(chest.matrixWorld);
  return sourcePoints.map((_,i)=>chest.getVertexPosition(i,V()).applyMatrix4(toHand));
}
function summarizeLoop(points){
  const centroid=points.reduce((s,p)=>s.add(p),V()).multiplyScalar(1/points.length);
  const covariance=new THREE.Matrix3();const c=Array(9).fill(0);for(const p of points){const q=p.clone().sub(centroid);const a=q.toArray();for(let r=0;r<3;r++)for(let s=0;s<3;s++)c[s*3+r]+=a[r]*a[s];}covariance.fromArray(c);
  return {count:points.length,...bounds(points),centroid:centroid.toArray(),points:points.map(p=>p.toArray()),covariance:covariance.toArray()};
}
const cases=[];
// Source bind frame uses the same inverse wrist bind as the actual wardrobe,
// before any poseHero. Hand local coordinates are identical at bind (mesh q=I).
for(let side=0;side<2;side++){
  const hand=rig.handMeshes[side],bone=side?8:5;
  const toWrist=chest.skeleton.boneInverses[bone].clone().multiply(chest.bindMatrix);
  const points=sourcePoints.map(p=>p.clone().applyMatrix4(toWrist));
  const loops=sourceLoops.map(loop=>loop.points.map(p=>p.clone().applyMatrix4(toWrist))).filter(ps=>ps.every(p=>Math.hypot(p.x,p.z)<.15));
  cases.push({pose:'source-bind',side,handFrame:'native hand coordinates; unrotated wrist bind',bodySections:sections(points,armIndices(side)),
    bodyBoundaries:loops.map(summarizeLoop),hands:Object.fromEntries([0,1].map(grip=>[grip?'closed':'open',{
      bounds:bounds(handPoints(hand,grip)),sections:sections(handPoints(hand,grip),Array.from(hand.geometry.index.array)),
      boundaries:boundaryLoops(handPoints(hand,grip),Array.from(hand.geometry.index.array)).map(l=>summarizeLoop(l.points))}]))});
}
const poseCases=[{name:'idle',state:'idle',time:1,context:{phase:'idle'}},
  {name:'fly-apex',state:'fly',time:1,context:{phase:'apex',com:V(2,3,0),flightT:.5,duration:2.3,
    figure:{type:'layout',phase:'active',age:.45,fold:.8,pitch:.5,twist:.9}}},
  {name:'catch',state:'swing',time:1,context:{phase:'catch',catchAge:.35}}];
for(const pose of poseCases){
  poseHero(hero,pose.time,pose.state,0,pose.context);hero.updateMatrixWorld(true);
  const invariant=physical();hero.userData.wardrobe.refresh(hero.userData.motionState);hero.updateMatrixWorld(true);
  assert.equal(physical(),invariant,'wardrobe refresh must not change physics');
  for(let side=0;side<2;side++){
    const hand=rig.handMeshes[side],points=posedBodyPoints(hand);
    // Boundary topology is in source master IDs; locate the matching posed
    // representative by exact source position instead of UV split numbering.
    const loops=sourceLoops.map(loop=>loop.points.map(p=>points[representative.get(pointKey(p))])).filter(ps=>ps.every(p=>Math.hypot(p.x,p.z)<.15));
    const wristFrame=hero.userData.wardrobe.armFrames.find(f=>f.wrist&&f.lower.side===side).helper;
    cases.push({pose:pose.name,side,handFrame:'inverse of actual hand.mesh.matrixWorld after poseHero',grip:hand.morphTargetInfluences[0],
      motionPhase:hero.userData.motionState.phase,actualHandQuaternion:hand.quaternion.toArray(),
      physicalWrist:frameMetrics(rig.wrists[side].matrixWorld,hand),renderWrist:frameMetrics(wristFrame.matrixWorld,hand),
      bodySections:sections(points,armIndices(side)),bodyBoundaries:loops.map(summarizeLoop),
      hands:Object.fromEntries([0,1].map(grip=>[grip?'closed':'open',{
        bounds:bounds(handPoints(hand,grip)),sections:sections(handPoints(hand,grip),Array.from(hand.geometry.index.array)),
        boundaries:boundaryLoops(handPoints(hand,grip),Array.from(hand.geometry.index.array)).map(l=>summarizeLoop(l.points))}]))});
  }
}
const compact=cases.map(c=>({pose:c.pose,side:c.side,grip:c.grip,renderWrist:c.renderWrist,
  bodyBoundaries:c.bodyBoundaries.map(b=>({...b,points:undefined,covariance:undefined})),
  bodySections:c.bodySections.map(s=>({...s,segments:undefined})),
  hands:Object.fromEntries(Object.entries(c.hands).map(([name,h])=>[name,{...h,sections:h.sections.map(s=>({...s,segments:undefined})),
    boundaries:h.boundaries.map(b=>({...b,points:undefined,covariance:undefined}))}]))}));
const runtimeFile=path.join(ROOT,'game3d/src/data/human-sport.json');
const report={schema:1,kind:'human-extremity-metrology',character:'marc',units:'body/hand-local game units before character scale .92; meters nominally',
  source:{file:path.resolve(input),sha256:SHA(bytes),blend:actor.source,headFile,headSHA256:SHA(headBytes),
    runtimeHumanSportSHA256:fs.existsSync(runtimeFile)?SHA(fs.readFileSync(runtimeFile)):null},
  toolSHA256:SHA(fs.readFileSync(fileURLToPath(import.meta.url))),method:[
    'Actual createHero and poseHero; exact exported chest positions/index/four skin weights installed only in memory.',
    'Source bind body transformed by wrist bone inverse multiplied by mesh bind matrix; the separate hand is unrotated in that frame.',
    'Posed body uses actual SkinnedMesh.getVertexPosition, transformed into inverse actual hand mesh world, including idle hand roll.',
    'Cross-sections are real triangle-plane intersection segments, limited to 150 mm radial distance from hand axis. Body triangles must have majority same-side arm skin weights at every corner, excluding nearby torso and other limbs.',
    'Geometric boundary edges weld position-identical UV splits at 1e-7 units; open wrist contours are measured without inventing caps.',
    'Open/closed hands are absolute native morph endpoints, not a rescaled hand or an altered contact target.'
  ],physicalInvariantStatus:'PASS',sourceBoundaryCounts:sourceLoops.map(x=>x.points.length),sourceBoundaryWeights,
  limitations:['Finite sections measure geometry, not visual quality.','Widths are axis-aligned in actual hand-local frame, not principal anatomical axes.',
    'Source hand open/closed endpoints in posed rows share the real hand orientation of that pose; only morphology is changed for metrology.',
    'No body/hand remapping, physical parameter, gameplay, asset file or runtime source is edited by this tool.'],cases:compact};
fs.mkdirSync(out,{recursive:true});
fs.writeFileSync(path.join(out,'wrist-sections.json'),JSON.stringify(report,null,2)+'\n');
fs.writeFileSync(path.join(out,'wrist-section-contours.json'),JSON.stringify({schema:1,source:report.source,cases},null,2)+'\n');
const handInterface=rig.handMeshes.map((hand,side)=>{
  const points=handPoints(hand,0),loop=boundaryLoops(points,Array.from(hand.geometry.index.array))[0];
  assert.equal(loop.points.length,22,'current native hand interface has one 22-edge boundary');
  const closedLoop=boundaryLoops(handPoints(hand,1),Array.from(hand.geometry.index.array))[0];
  const maxOpenClosedBoundaryDelta=Math.max(...loop.points.map((p,i)=>p.distanceTo(closedLoop.points[i])));
  return {side,frame:'native hand mesh local; source bind wrist local',original22:loop.points.map(p=>p.toArray()),
    samePolylineWith44Points:loop.points.flatMap((p,i)=>[p.toArray(),p.clone().lerp(loop.points[(i+1)%loop.points.length],.5).toArray()]),
    maxOpenClosedBoundaryDelta,note:'Diagnostic target polyline only. No source vertices are mapped or changed by this file.'};
});
fs.writeFileSync(path.join(out,'hand-interface-curves.json'),JSON.stringify({schema:1,source:report.source,sides:handInterface},null,2)+'\n');
const rows=['pose,side,part,morph,y,widthX_mm,depthZ_mm,maxRadius_mm,segments'];
for(const c of compact)for(const[part,morph,ss]of[['body','none',c.bodySections],...Object.entries(c.hands).map(([n,h])=>['hand',n,h.sections])])
  for(const s of ss)rows.push([c.pose,c.side,part,morph,s.y,...['widthX','depthZ','maxRadius'].map(k=>s[k]===undefined?'':(s[k]*1000).toFixed(3)),s.segmentCount].join(','));
fs.writeFileSync(path.join(out,'wrist-sections.csv'),rows.join('\n')+'\n');
console.log(JSON.stringify({report:path.join(out,'wrist-sections.json'),source:report.source,sourceBoundaryCounts:report.sourceBoundaryCounts,
  keyCases:compact.filter(c=>c.side===0&&['idle','source-bind'].includes(c.pose)).map(c=>({pose:c.pose,boundary:c.bodyBoundaries,
    renderWristAngle:c.renderWrist?.rotationAngle,body:c.bodySections.filter(s=>[-.08,-.06,-.052,-.048,-.04,-.03,-.01,0].includes(s.y)),
    hand:c.hands.open.sections.filter(s=>[-.052,-.048,-.04,-.03,-.01,0].includes(s.y))}))},null,2));

}finally{
 releaseLegacy?.();
 if(previousFull===undefined)delete globalThis.__TRAPEZE_FULL_HUMAN_DISABLED__;else globalThis.__TRAPEZE_FULL_HUMAN_DISABLED__=previousFull;
 if(previousSculpt===undefined)delete globalThis.__TRAPEZE_SCULPT_DISABLED__;else globalThis.__TRAPEZE_SCULPT_DISABLED__=previousSculpt;
}
