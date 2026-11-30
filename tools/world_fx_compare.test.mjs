import test from 'node:test';
import assert from 'node:assert/strict';
import * as fs from 'node:fs/promises';
import path from 'node:path';
import vm from 'node:vm';
import {fileURLToPath} from 'node:url';
import * as THREE from '../game3d/node_modules/three/build/three.module.js';
import {captureWorldFXWitness} from './world_fx_browser.mjs';
import {FX_MAIN_SHA,assertFXCoverage,assertFXSources,assertFXWitness,compareFXSnapshots,fxMatrix,fxPlan,proveFX} from './world_fx_compare.mjs';
import {auditCurrentPin,compareAssemblyCase} from './world_ab_final_assembly.mjs';

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../..');
const pilot=process.env.TRAPEZE_AB_PILOT_ROOT||path.join(root,'trapeze-evidence/bright-human/world-ab-tool-pilot-04');
const sources=process.env.TRAPEZE_FX_PATCH_ROOT||path.join(root,'trapeze-evidence/bright-human/test-migrations/trail-fx-after04c');
const reference=JSON.parse(await fs.readFile(path.join(pilot,'reference/world-ab.json'),'utf8'));
const replay=JSON.parse(await fs.readFile(path.join(pilot,'replay/world-ab.json'),'utf8'));
const snapshot=reference.cases[0].frames[0].snapshot;

async function witness(mode,{extraMaterial=null,drawTrail=true}={}){
  // Synthetic CPU execution of the actual approved source block. This is not
  // a native capture, an authored candidate or evidence of visual acceptance.
  const source=await fs.readFile(path.join(sources,mode==='legacy'?'main.before.js':'main.after.js'),'utf8');
  const start=source.indexOf('const TRAIL_N ='),end=source.indexOf('/* ══════════════ PARTICLES',start);assert(start>=0&&end>start);
  const scene=new THREE.Scene(),hero=new THREE.Group(),environment=new THREE.Group();scene.add(hero,environment);
  const fixed=new THREE.Mesh(new THREE.BoxGeometry(),extraMaterial||new THREE.MeshStandardMaterial({color:0xabcdef}));fixed.name='unchanged-extra';scene.add(fixed);
  const context=vm.createContext({THREE,scene,reduceMotion:()=>false});
  vm.runInContext(source.slice(start,end)+'\nglobalThis.actualTrail=trail;',context);
  const renderer={domElement:{height:snapshot.controls.viewport.canvasHeight,width:snapshot.controls.viewport.canvasWidth}};
  if(drawTrail)context.actualTrail.onBeforeRender(renderer);scene.updateMatrixWorld(true);
  const clock={seed:snapshot.controls.clock.seed,activeFrame:snapshot.controls.clock.activeFrame,events:[],nativeInputs:structuredClone(snapshot.controls.clock.nativeInputs)};
  const previousGame=globalThis.__game,previousClock=globalThis.__worldAB;
  globalThis.__game={inspectFrame:()=>({scene,hero,environment,renderer}),waterFall:()=>({com:[1,2,3],velocity:[4,5,6]})};
  globalThis.__worldAB={inspect:()=>structuredClone(clock)};
  try{return JSON.parse(JSON.stringify(await captureWorldFXWitness({snapshot,mode})));}
  finally{globalThis.__game=previousGame;globalThis.__worldAB=previousClock;fixed.geometry.dispose();fixed.material.dispose();context.actualTrail.geometry.dispose();context.actualTrail.material.dispose();}
}
const legacy=await witness('legacy'),cool=await witness('cool');

test('plan remains NOT_RUN and requires twelve balanced contexts per artifact',()=>{
  const plan=fxPlan();assert.equal(plan.status,'NOT_RUN');assert.equal(plan.cases.length,12);assert.equal(plan.totalContexts,24);assert.deepEqual(plan.pinnedDomainsExempted,[]);assert.equal(plan.totalImages,144);
  assertFXCoverage(fxMatrix().map(spec=>({spec})));assert.throws(()=>assertFXCoverage(fxMatrix().slice(1).map(spec=>({spec}))),/12 balanced/);
});
test('the real five-file accepted pin remains exact',async()=>{assert.deepEqual(await auditCurrentPin(),reference.toolchain);});
test('genuine pilot04 still matches all six actual PNG streams; it is not a native FX proof',async()=>{assert.equal((await compareAssemblyCase(reference.cases[0],replay.cases[0])).frames.length,6);});
test('CPU actual-Three source blocks produce an unambiguous legacy/cool path',()=>{
  assertFXWitness(snapshot,legacy,'legacy');assertFXWitness(snapshot,cool,'cool');
  const result=compareFXSnapshots(snapshot,snapshot,legacy,cool);assert.equal(result.excludedNodeCount,1);assert.equal(result.excludedScenePath,legacy.trailPath);
});
test('the actual undrawn hidden36zero Float32 trail keeps approved initial viewport uniform1',async()=>{
  const w=await witness('cool',{drawTrail:false}),node=w.nodes.find(n=>n.path===w.trailPath);
  assert.equal(node.visible,false);assert.equal(node.materials[0].uniforms.uViewportHeight,1);assert.equal(node.geometry.attributes.aFade.sha256,'81c611f35bff79491538b2f7cf201c7597a661a5c549633541c62bdc8af1613f');
  assertFXWitness(snapshot,w,'cool');
  for(const change of [n=>n.visible=true,n=>n.geometry.attributes.aFade.sha256='0'.repeat(64),n=>n.geometry.attributes.aFade.byteLength=148,n=>n.geometry.attributes.aFade.arrayType='Float64Array',n=>n.materials[0].uniforms.uViewportHeight=2,n=>n.materials[0].uniforms.uViewportHeight=NaN,n=>n.materials[0].uniforms.uViewportHeight=Infinity]){
    const x=structuredClone(w);change(x.nodes.find(n=>n.path===x.trailPath));assert.throws(()=>assertFXWitness(snapshot,x,'cool'));
  }
  const active=structuredClone(w),a=active.nodes.find(n=>n.path===active.trailPath);a.visible=true;a.geometry.attributes.aFade.sha256='f'.repeat(64);a.materials[0].uniforms.uViewportHeight=snapshot.controls.viewport.canvasHeight;assertFXWitness(snapshot,active,'cool');
  a.materials[0].uniforms.uViewportHeight--;assert.throws(()=>assertFXWitness(snapshot,active,'cool'));
});
test('the saved real first READY FX witness is accepted by the narrow initial-state guard',async()=>{
  const dir=path.join(root,'trapeze-evidence/bright-human/flight-trail-qa-02-physical-sentinel/native08-after'),stem='marc--marina--portrait--balanced--ready--game';
  const row=JSON.parse(await fs.readFile(path.join(dir,stem+'.json'),'utf8')),fx=JSON.parse(await fs.readFile(path.join(dir,stem+'.fx.json'),'utf8'));
  assert.equal(row.status,'NOT_COMPARABLE','Preserve the original failed evidence status');assertFXWitness(row.snapshot,fx,'cool');
});
test('only the real physical attenuationDistance +Infinity sentinel receives a typed lossless token',async()=>{
  const a=await witness('legacy',{extraMaterial:new THREE.MeshPhysicalMaterial()}),b=await witness('cool',{extraMaterial:new THREE.MeshPhysicalMaterial()});
  const token=a.nodes.find(node=>node.name==='unchanged-extra').materials[0].attenuationDistance;
  assert.deepEqual(token,{type:'three-material-sentinel',property:'MeshPhysicalMaterial.attenuationDistance',value:'positive-infinity'});
  compareFXSnapshots(snapshot,snapshot,a,b);
  const changed=structuredClone(b);changed.nodes.find(node=>node.name==='unchanged-extra').materials[0].attenuationDistance='Infinity';assert.throws(()=>compareFXSnapshots(snapshot,snapshot,a,changed),/other than the one explicit/);
});
test('NaN, negative Infinity, other properties and uniforms still reject non-finite values',async()=>{
  for(const configure of [m=>m.attenuationDistance=NaN,m=>m.attenuationDistance=-Infinity,m=>m.roughness=Infinity,m=>m.uniforms={attenuationDistance:{value:Infinity}}]){const m=new THREE.MeshPhysicalMaterial();configure(m);await assert.rejects(witness('legacy',{extraMaterial:m}),/non-finite/);}
  const m=new THREE.MeshStandardMaterial();m.attenuationDistance=Infinity;await assert.rejects(witness('legacy',{extraMaterial:m}),/non-finite/);
});
test('historical pinned snapshots cannot substitute for missing FX evidence',()=>{
  assert.throws(()=>compareFXSnapshots(snapshot,snapshot,null,cool),/sidecar missing/);
  assert.throws(()=>compareFXSnapshots(snapshot,snapshot,legacy,null),/sidecar missing/);
});
test('binding, clocks, path, duplicate selectors and pool count all fail closed',()=>{
  const changes=[w=>w.controlsBinding='0'.repeat(64),w=>w.clockEnd.activeFrame++,w=>w.trailPath='scene/missing',w=>w.nodes.push(structuredClone(w.nodes.find(n=>n.path===w.trailPath))),w=>w.nodes.find(n=>n.path===w.trailPath).geometry.attributes.position.count=35];
  for(const change of changes){const w=structuredClone(cool);change(w);assert.throws(()=>assertFXWitness(snapshot,w,'cool'));}
});
test('a different shader, warm color, opacity, point cap or viewport uniform is rejected',()=>{
  for(const change of [m=>m.fragmentShader+='\n',m=>m.uniforms.uColor=[1,.5,.2],m=>m.uniforms.uOpacity=.15,m=>m.vertexShader=m.vertexShader.replace('1.,6.','1.,12.'),m=>m.uniforms.uViewportHeight++]){
    const w=structuredClone(cool);change(w.nodes.find(n=>n.path===w.trailPath).materials[0]);assert.throws(()=>assertFXWitness(snapshot,w,'cool'));
  }
});
test('every pinned domain remains exact including formerly allowed geometry and unknown domains',()=>{
  for(const change of [s=>s.domains.geometry[0].name+='changed',s=>s.domains.vertexPigment[0].pigment.extra='x',s=>s.domains.future={escape:true}]){const s=structuredClone(snapshot);change(s);assert.throws(()=>compareFXSnapshots(snapshot,s,legacy,cool));}
});
test('camera/exposure, actor pose/physics and native inputs remain unchanged',()=>{
  for(const change of [s=>s.controls.exposure+=.01,s=>s.controls.camera.position[0]+=.1,s=>s.controls.simulation.position[0]+=.1,s=>s.controls.clock.nativeInputs.push({trusted:false})]){const s=structuredClone(snapshot);change(s);assert.throws(()=>compareFXSnapshots(snapshot,s,legacy,cool));}
});
test('an unrelated extra scene node and actual COM/velocity cannot hide behind the single trail exemption',()=>{
  for(const change of [w=>w.nodes.find(n=>n.name==='unchanged-extra').position[0]+=.1,w=>w.com[0]+=.1,w=>w.velocity[0]+=.1,w=>w.nodes.find(n=>n.path===w.trailPath).position[0]+=.1]){const w=structuredClone(cool);change(w);assert.throws(()=>compareFXSnapshots(snapshot,snapshot,legacy,w));}
});
test('unarmed native setup events cannot drift outside the armed input controls',()=>{
  const w=structuredClone(cool);for(const key of ['clockStart','clockEnd'])w[key].nativeInputs.push({armed:false,trusted:true,type:'keydown',frame:0});assert.throws(()=>compareFXSnapshots(snapshot,snapshot,legacy,w),/Complete native clock/);
});
test('source contract permits only the exact approved main patch and preserves all other bytes',()=>{
  const a={files:{'game3d/src/main.js':{sha256:FX_MAIN_SHA.legacy},'game3d/src/scene.js':{sha256:'same'}},actorSourceAudit:{same:true}},b=structuredClone(a);b.files['game3d/src/main.js'].sha256=FX_MAIN_SHA.cool;assertFXSources(a,b);
  for(const change of [s=>s.files['game3d/src/main.js'].sha256='0'.repeat(64),s=>s.files['game3d/src/scene.js'].sha256='changed',s=>s.files.extra={sha256:'new'},s=>s.actorSourceAudit.same=false]){const copy=structuredClone(b);change(copy);assert.throws(()=>assertFXSources(a,copy));}
});
test('a genuine pre-FX pilot is rejected as final FX proof rather than relabelled PASS',async()=>{await assert.rejects(proveFX({before:path.join(pilot,'reference/world-ab.json'),after:path.join(pilot,'replay/world-ab.json')}));});
