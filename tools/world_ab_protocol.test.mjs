import test from 'node:test';
import {installLegacyWardrobeForAuthoring} from './legacy_wardrobe_authoring.mjs';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
import {createHero} from '../game3d/src/player.js';
import {worldABMatrix,compareABFrame,assertABFrame,hashAB,makeABActorSourceWitness,assertABActorWitness,WORLD_AB_RENDER_BONES_19,WORLD_AB_INITIAL_19_SHA256,exactABHash} from './world_ab_protocol.mjs';
import {installWorldABClock} from './world_ab_browser.mjs';

const sourceData=JSON.parse(readFileSync(new URL('../game3d/src/data/human-sport.json',import.meta.url)));
function witness(version=21,character='marc'){
 const hero=createHero(character),w=hero.userData.wardrobe,objects=new Map(),skeletons=new Map(),ref=o=>{if(!objects.has(o))objects.set(o,objects.size);return objects.get(o);},sref=o=>{if(!skeletons.has(o))skeletons.set(o,skeletons.size);return skeletons.get(o);};hero.updateMatrixWorld(true);
 const actor=structuredClone(sourceData.characters[character]);if(version===19){delete actor.renderRigVersion;delete actor.source.renderRigVersion;delete actor.renderBind;}
 const source=makeABActorSourceWitness({character,bones:version===21?sourceData.bones:WORLD_AB_RENDER_BONES_19,actor,sourceSHA256:'a'.repeat(64)});
 const palettes=w.parts.map(mesh=>{mesh.skeleton.update();const count=version;return{path:'hero/'+mesh.name,name:mesh.name,part:mesh.name.replace(/^Native /,''),skeletonRef:sref(mesh.skeleton),bindMatrix:mesh.bindMatrix.toArray(),bindMatrixInverse:mesh.bindMatrixInverse.toArray(),deformationMatrices:{active:Array.from(mesh.skeleton.boneMatrices.slice(0,count*16)),padding:[],totalLength:count*16},bones:mesh.skeleton.bones.slice(0,count).map((bone,index)=>({index,name:bone.name,objectRef:ref(bone),sameObjectFirstIndex:mesh.skeleton.bones.indexOf(bone),position:bone.position.toArray(),quaternion:bone.quaternion.toArray(),scale:bone.scale.toArray(),matrixWorld:bone.matrixWorld.toArray(),inverseBind:mesh.skeleton.boneInverses[index].toArray()}))};});
 const nodes=[];hero.traverse(o=>{if(o.morphTargetInfluences)nodes.push({path:'hero/morph/'+nodes.length,morphRole:o===hero.userData.face?'face':null,morphNames:o.morphTargetDictionary,morphWeights:[...o.morphTargetInfluences]});});
 const bottom=palettes.find(p=>p.part==='bottom'),physicalLinks=bottom.bones.slice(0,15).map((bone,i)=>({logicalName:WORLD_AB_RENDER_BONES_19[i],objectRef:bone.objectRef,matrixWorld:bone.matrixWorld}));
 return{controls:{camera:{position:[1,2,3],quaternion:[0,0,0,1],fov:50},exposure:1.03,clock:{activeFrame:1,seed:123},actorRig:{source,runtimeCharacter:character,runtimeVersion:version,authoredSourceVersion:version===21?21:null,authoredSourceBlendSHA256:source.sourceBlendSHA256,logicalBoneNames:source.logicalBoneNames,physicalLinks},actorPose:{nodes,palettes},actorGeometry:[{positionSHA:'same'}]},domains:{geometry:{positionSHA:'world0'},vertexPigment:{colourSHA:'colour0'},materials:{albedoSHA:'map0'},lighting:{key:3},animation:{time:1}}};
}
test('matrix contains every actor/show/orientation/preset exactly once',()=>{const rows=worldABMatrix();assert.equal(rows.length,24);assert.equal(new Set(rows.map(x=>x.id)).size,24);assert(rows.every(x=>x.deviceScaleFactor===2));assert.throws(()=>worldABMatrix({characters:['marc','marc']}),/Duplicate/);});
test('palette/material edits cannot conceal a camera, exposure, bone or morph change',()=>{
 const a=witness();for(const change of [b=>b.controls.camera.position[0]+=.01,b=>b.controls.exposure+=.01,b=>b.controls.actorPose.nodes[0].poseProbe=.001,b=>b.controls.actorPose.nodes[0].morphWeights[0]=.001,b=>b.controls.actorGeometry[0].positionSHA='new',b=>b.controls.actorGeometry[0].dynamic={normal:{sha256:'changed-posed-normal'}}]){
  const b=structuredClone(a);b.domains.materials.albedoSHA='intended-palette';change(b);const result=compareABFrame(a,b,'palette');assert.equal(result.comparable,false);assert(result.failures.some(x=>x.path.startsWith('controls')));assert.throws(()=>assertABFrame(a,b,'palette'),/drift/);
 }
});
test('each world family admits only its own intended domain',()=>{const a=witness();for(const[family,domain]of[['palette','materials'],['light','lighting'],['material','materials'],['geometry','geometry']]){const b=structuredClone(a);b.domains[domain]={changed:true};assert.equal(assertABFrame(a,b,family).comparable,true);b.domains.animation.time+=.016;assert.equal(compareABFrame(a,b,family).comparable,false);}const b=structuredClone(a);b.domains.geometry.positionSHA='new';assert.equal(compareABFrame(a,b,'material').comparable,false);});
test('finite CPU tolerance is narrow and explicit; non-finite witnesses cannot pass',()=>{assert.equal(hashAB({x:1}),hashAB({x:1+1e-11}));assert.notEqual(hashAB({x:1}),hashAB({x:1+1e-6}));assert.throws(()=>hashAB({bad:Infinity}),/Non-finite/);});
test('controlled clock freezes preparation, aligns by a paused real callback and reseeds replay without GPU',()=>{
 const context=vm.createContext({performance:{now:()=>123},Date,Math:Object.create(Math),console});vm.runInContext('window=globalThis;__routineFrame=0;',context);vm.runInContext('('+installWorldABClock.toString()+')({seed:123,epoch:0})',context);
 vm.runInContext("__game={state:()=>({mode:'playing',t:0})};called=0;requestAnimationFrame(()=>called++);__routineTick();",context);assert.equal(context.called,0);assert.equal(vm.runInContext('__worldAB.inspect().activeFrame',context),0);
 vm.runInContext("__game={state:()=>({mode:'paused',t:0})};__worldAB.alignPaused();",context);assert.equal(context.called,1);assert.equal(vm.runInContext('performance.now()',context),60000);
 vm.runInContext("__game={state:()=>({mode:'playing',t:0})};__worldAB.arm();requestAnimationFrame(t=>received=t);__routineTick();first=Math.random();__worldAB.event('down');input1=Math.random();",context);assert(Math.abs(context.received-(60000+1000/60))<1e-9);assert.equal(vm.runInContext('__worldAB.inspect().activeFrame',context),1);
 assert.equal(vm.runInContext('Date.now()',context),context.received);assert.equal(vm.runInContext('new Date().getTime()',context),Math.floor(context.received));
});
test('constructor UUID/random draws cannot move the next frame or native-input random witness',()=>{
 const run=extra=>{const c=vm.createContext({performance:{now:()=>0},Date,Math:Object.create(Math)});vm.runInContext('window=globalThis;__routineFrame=0;',c);vm.runInContext('('+installWorldABClock.toString()+')({seed:321,epoch:0})',c);vm.runInContext("__game={state:()=>({mode:'paused',t:0})};for(let i=0;i<"+extra+";i++)Math.random();__worldAB.alignPaused();__game={state:()=>({mode:'playing',t:0})};__worldAB.arm();__routineTick();a=Math.random();for(let i=0;i<"+extra+";i++)Math.random();__worldAB.event('up');b=Math.random();__routineTick();d=Math.random();",c);return[c.a,c.b,c.d];};
 assert.deepEqual(run(0),run(1000));
});

test('schema2 admits exact historical19 and explicitly declared21 with independent INITIAL prefixes',()=>{
 for(const character of['marc','claire'])for(const version of[19,21]){const a=witness(version,character);const result=assertABActorWitness(a.controls);assert.equal(result.renderRigVersion,version);assert.equal(result.boneWitnesses,version*3);assert.equal(a.controls.actorPose.nodes.find(n=>n.morphRole==='face').morphWeights.length,4);}
 for(const character of['marc','claire']){const releaseLegacy=installLegacyWardrobeForAuthoring();globalThis.__TRAPEZE_FULL_HUMAN_DISABLED__=true;try{const historical=createHero(character);assert.equal(exactABHash(historical.userData.wardrobe.skeleton.boneInverses.map(m=>m.toArray())),WORLD_AB_INITIAL_19_SHA256[character]);}finally{releaseLegacy();delete globalThis.__TRAPEZE_FULL_HUMAN_DISABLED__;}}
});
test('a longer palette cannot silently upgrade missing/mismatched source metadata or canonical names',()=>{
 for(const change of[a=>delete a.renderRigVersion,a=>a.renderRigVersion=19,a=>a.renderRigVersion=22,a=>delete a.source.renderRigVersion,a=>a.renderBind.boneInverses[19][0]+=.001]){const actor=structuredClone(sourceData.characters.marc);change(actor);assert.throws(()=>makeABActorSourceWitness({character:'marc',bones:sourceData.bones,actor,sourceSHA256:'a'.repeat(64)}));}
 const bones=[...sourceData.bones];bones[19]='invented';assert.throws(()=>makeABActorSourceWitness({character:'marc',bones,actor:sourceData.characters.marc,sourceSHA256:'a'.repeat(64)}));
});
test('all palettes, alias identities, active matrix entries, padding and four facial morphs are mandatory',()=>{
 for(const change of[c=>c.actorPose.palettes[0].bones.pop(),c=>c.actorPose.palettes[1].bones[19].sameObjectFirstIndex=19,c=>c.actorPose.palettes[0].bones[19].objectRef=c.actorPose.palettes[0].bones[4].objectRef,c=>c.actorPose.palettes[2].skeletonRef=99,c=>c.actorPose.palettes[0].bones[0].inverseBind[0]+=.001,c=>c.actorPose.palettes[0].deformationMatrices.active[0]+=.01,c=>{const m=c.actorPose.palettes[0].deformationMatrices;m.padding=[1];m.totalLength++;},c=>c.actorPose.nodes.find(n=>n.morphRole==='face').morphWeights.pop(),c=>c.actorRig.physicalLinks.pop(),c=>c.actorRig.source.declaredActorVersion=null,c=>{c.actorRig.source.provenanceVersion=null;c.actorRig.authoredSourceVersion=null;},c=>c.actorRig.source.initialMeshBindMatrix=null,c=>{const target=c.actorPose.palettes[0].bones[1].objectRef;for(const p of c.actorPose.palettes)p.bones[0].objectRef=target;c.actorRig.physicalLinks[0].objectRef=target;},c=>c.actorPose.palettes[0].bones[3].objectRef=c.actorPose.palettes[1].bones[4].objectRef]){const a=witness();change(a.controls);assert.throws(()=>assertABActorWitness(a.controls));}
 const a=witness(),b=structuredClone(a);b.controls.actorPose.nodes.find(n=>n.morphRole==='face').morphWeights[3]+=.01;assert.throws(()=>assertABFrame(a,b,'palette'),/drift/);
 const c=witness(),d=structuredClone(c);const other=d.controls.actorPose.nodes.find(n=>n.morphRole!=='face');other.morphWeights[0]+=.01;assert.throws(()=>assertABFrame(c,d,'palette'),/drift/);
});
