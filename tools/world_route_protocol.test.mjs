import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHero} from '../game3d/src/player.js';
import {makeABActorSourceWitness,WORLD_AB_RENDER_BONES_19} from './world_ab_protocol.mjs';
import {SHOW_DEFINITIONS} from '../game3d/src/show-programme.js';
import {worldRouteMatrix,assertRouteWitness,compareRouteFrame} from './world_route_protocol.mjs';
import {auditRouteToolchain,FROZEN_AB_SHA256} from './world_route_capture.mjs';

const sourceData=JSON.parse(readFileSync(new URL('../game3d/src/data/human-sport.json',import.meta.url)));
function actorFixture(version=21,character='marc'){
 const hero=createHero(character),w=hero.userData.wardrobe,objects=new Map(),skeletons=new Map(),ref=o=>{if(!objects.has(o))objects.set(o,objects.size);return objects.get(o);},sref=o=>{if(!skeletons.has(o))skeletons.set(o,skeletons.size);return skeletons.get(o);};hero.updateMatrixWorld(true);
 const actor=structuredClone(sourceData.characters[character]);if(version===19){delete actor.renderRigVersion;delete actor.source.renderRigVersion;delete actor.renderBind;}
 const source=makeABActorSourceWitness({character,bones:version===21?sourceData.bones:WORLD_AB_RENDER_BONES_19,actor,sourceSHA256:'a'.repeat(64)});
 const palettes=w.parts.map(mesh=>{mesh.skeleton.update();const count=version;return{path:'hero/'+mesh.name,name:mesh.name,part:mesh.name.replace(/^Native /,''),skeletonRef:sref(mesh.skeleton),bindMatrix:mesh.bindMatrix.toArray(),bindMatrixInverse:mesh.bindMatrixInverse.toArray(),deformationMatrices:{active:Array.from(mesh.skeleton.boneMatrices.slice(0,count*16)),padding:[],totalLength:count*16},bones:mesh.skeleton.bones.slice(0,count).map((bone,index)=>({index,name:bone.name,objectRef:ref(bone),sameObjectFirstIndex:mesh.skeleton.bones.indexOf(bone),position:bone.position.toArray(),quaternion:bone.quaternion.toArray(),scale:bone.scale.toArray(),matrixWorld:bone.matrixWorld.toArray(),inverseBind:mesh.skeleton.boneInverses[index].toArray()}))};});
 const nodes=[];hero.traverse(o=>{if(o.morphTargetInfluences)nodes.push({path:'hero/morph/'+nodes.length,morphRole:o===hero.userData.face?'face':null,morphNames:o.morphTargetDictionary,morphWeights:[...o.morphTargetInfluences]});});
 const bottom=palettes.find(p=>p.part==='bottom'),physicalLinks=bottom.bones.slice(0,15).map((bone,i)=>({logicalName:WORLD_AB_RENDER_BONES_19[i],objectRef:bone.objectRef,matrixWorld:bone.matrixWorld}));
 return{controls:{camera:{position:[1,2,3],quaternion:[0,0,0,1],fov:50},exposure:1.03,clock:{activeFrame:1,seed:123},actorRig:{source,runtimeCharacter:character,runtimeVersion:version,authoredSourceVersion:version===21?21:null,authoredSourceBlendSHA256:source.sourceBlendSHA256,logicalBoneNames:source.logicalBoneNames,physicalLinks},actorPose:{nodes,palettes},actorGeometry:[{positionSHA:'same'}]},domains:{geometry:{positionSHA:'world0'},vertexPigment:{colourSHA:'colour0'},materials:{albedoSHA:'map0'},lighting:{key:3},animation:{time:1}}};
}
const first=()=>worldRouteMatrix(SHOW_DEFINITIONS)[0];
function witness(spec=first(),phase='suspension'){
 const sample=actorFixture(),programme={id:spec.show,startIndex:spec.startIndex,endIndex:spec.endIndex,variant:spec.variant,route:spec.route,lastBank:phase==='catch'?{bar:spec.index+1}:null};
 return{...sample,phase,controls:{...sample.controls,caseId:spec.id,quality:{preset:'balanced'},viewport:{...spec.viewport,deviceScaleFactor:2},clock:{nativeInputs:phase==='suspension'?[]:[{type:'pointerdown',trusted:true},{type:'pointerup',trusted:true}]},simulation:{state:phase==='air'?'fly':'swing',active:spec.index+(phase==='catch'?1:0),releaseCount:phase==='suspension'?0:1,animationTime:1},stagedRoute:{kind:'stagedrouteinspection',warpIndex:spec.index,variant:spec.variant,programme}},observed:{contexts:1,skyTime:1,environment:{stage:{status:'ready',error:null,residentCount:1},world:{activePacks:1,activeId:spec.show,pack:{variant:spec.variant,assets:{loaded:9,expected:9,failed:[]}}}}}};
}
test('default staged cartography covers nine actual variants at three route points in both orientations',()=>{
 const rows=worldRouteMatrix(SHOW_DEFINITIONS);assert.equal(rows.length,54);assert.equal(new Set(rows.map(row=>row.id)).size,54);
 for(const[id,indices]of[['marina',[0,10,19]],['airshow',[24,38,51]],['regatta',[56,74,91]]])for(const variant of[0,1,2])assert.deepEqual(rows.filter(row=>row.show===id&&row.variant===variant&&row.orientation==='portrait').map(row=>row.index),indices);
 assert.equal(worldRouteMatrix(SHOW_DEFINITIONS,{characters:['marc','claire']}).length,108);assert(rows.every(row=>row.preset==='balanced'&&row.inspectionKind==='stagedrouteinspection'));
});
test('staged coverage rejects invalid variants, duplicate points and altered programme lengths',()=>{
 assert.throws(()=>worldRouteMatrix(SHOW_DEFINITIONS,{variants:[3]}));assert.throws(()=>worldRouteMatrix(SHOW_DEFINITIONS,{points:['start','start']}));
 const bad=structuredClone(SHOW_DEFINITIONS);bad[0].endIndex=19;assert.throws(()=>worldRouteMatrix(bad),/Programme length/);
});
test('every staged phase requires actual full bone/morph witnesses and one active world',()=>{
 const spec=first();for(const phase of['suspension','air','catch'])assert.equal(assertRouteWitness(witness(spec,phase),spec).boneWitnesses,63);
 for(const change of[s=>s.controls.actorPose.palettes[0].bones.pop(),s=>s.controls.actorPose.nodes[0].morphWeights=[],s=>s.observed.contexts=2,s=>s.observed.environment.world.activePacks=2,s=>s.observed.environment.world.pack.assets.failed=['map'],s=>s.controls.stagedRoute.programme.variant=1]){const s=witness(spec);change(s);assert.throws(()=>assertRouteWitness(s,spec));}
});
test('catch cannot be claimed by a warp-only suspension, a skipped receiver or synthetic input',()=>{
 const spec=first();for(const change of[s=>s.controls.simulation.releaseCount=0,s=>s.controls.simulation.active+=1,s=>s.controls.stagedRoute.programme.lastBank=null,s=>s.controls.clock.nativeInputs[0].trusted=false]){const s=witness(spec,'catch');change(s);assert.throws(()=>assertRouteWitness(s,spec));}
});
test('staged comparisons reuse frozen control rejection for camera, bones and morphs',()=>{
 const a=witness();for(const change of[b=>b.controls.camera.position[0]+=.01,b=>b.controls.actorPose.nodes[0].morphWeights[0]=.01,b=>b.controls.actorPose.palettes[0].bones[0].matrixWorld[1]=.001]){const b=structuredClone(a);b.domains.materials.hash='palette';change(b);assert.throws(()=>compareRouteFrame(a,b,'palette'));}
 const b=structuredClone(a);b.domains.geometry.hash='new';assert(compareRouteFrame(a,b,'geometry').comparable);assert.throws(()=>compareRouteFrame(a,b,'geometry',{sameArtifact:true}),/Same-artifact/);
});
test('CPU import and audit preserve the frozen five-file A/B pin',async()=>{
 const audit=await auditRouteToolchain();assert.equal(audit.frozenABSHA256,FROZEN_AB_SHA256);assert(audit.files['tools/world_ab_browser.mjs'].bytes>13929);
});
