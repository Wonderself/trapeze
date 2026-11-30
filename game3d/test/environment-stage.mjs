import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import * as THREE from 'three';
import {RGBELoader} from 'three/examples/jsm/loaders/RGBELoader.js';
import {ENVIRONMENT_PROFILES,normalizeEnvironmentId} from '../src/environment-profiles.js';
import {createEnvironmentResources} from '../src/environment-resources.js';
import {coastalPanoramaGLSL} from '../src/coastal-reflection.js';

const defer=()=>{let resolve,reject;const promise=new Promise((yes,no)=>{resolve=yes;reject=no;});return{promise,resolve,reject};};
const tick=()=>new Promise(resolve=>setTimeout(resolve,0));
const fakeResource=id=>({id});

test('the three HDR/sky pairs are distinct, locally pinned and decoded by the actual r160 HDR parser',async()=>{
 const root=new URL('../public/',import.meta.url),provenance=JSON.parse(await readFile(new URL('textures/environments/provenance.json',root),'utf8'));
 const pairs=new Set(),ids=Object.keys(ENVIRONMENT_PROFILES);assert.deepEqual(ids,['marina','airshow','regatta']);let total=0;
 for(const id of ids){
  const profile=ENVIRONMENT_PROFILES[id],source=provenance.environments[id];
  assert.equal(source.source.license,'CC0-1.0');assert.match(source.source.sha256,/^[a-f0-9]{64}$/);
  assert(!JSON.stringify(profile).includes('coastal-dusk'),'a new world still uses the urban panorama');
  assert(!JSON.stringify(profile).includes('dusk-light.hdr'),'a new world still uses the shared old IBL');
  assert(Math.abs(Math.hypot(...profile.sunDirection)-1)<1e-9);pairs.add(profile.sourceAsset);
  for(const[kind,item]of Object.entries(source.files)){
   const bytes=await readFile(new URL(item.url.replace('./',''),root));total+=bytes.length;
   assert.equal(createHash('sha256').update(bytes).digest('hex'),item.sha256);assert.equal(bytes.length,item.bytes);
   assert.equal(kind==='sky'?profile.sky:profile.lighting,item.url);
   assert.equal(profile.encoding,'rgbm');assert.equal(profile.rgbmRange,source.files.sky.encoding.range);
   if(kind==='lighting'){
    const parsed=new RGBELoader().setDataType(THREE.FloatType).parse(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength));
    assert.equal(parsed.width,512);assert.equal(parsed.height,256);assert(parsed.data.every(v=>Number.isFinite(v)&&v>=0));
    assert(parsed.data.some((v,i)=>i%4!==3&&v>.01),'the actual HDR has no illumination');
   }else{
    assert.equal(bytes.subarray(0,4).toString(),'RIFF');assert.equal(bytes.subarray(8,12).toString(),'WEBP');
    assert.equal(bytes.subarray(12,16).toString(),'VP8X');assert.equal(bytes.readUIntLE(24,3)+1,2048);assert.equal(bytes.readUIntLE(27,3)+1,1024);assert.equal(source.validation.alphaExact,true);
   }
  }
 }
 assert.equal(pairs.size,3);assert(total<2_100_000);assert.equal(normalizeEnvironmentId('boardwalk'),'airshow');assert.throws(()=>normalizeEnvironmentId('space'),RangeError);
});

test('resource preparation is lazy, deduplicated and an aborted older result cannot replace a newer request',async()=>{
 const pending=new Map(),disposed=[];let loads=0;
 const store=createEnvironmentResources({load:(id,{signal})=>{loads++;const request=defer();pending.set(`${id}:${loads}`,{...request,signal});return request.promise;},dispose:r=>disposed.push(r.id)});
 assert.equal(loads,0);assert.deepEqual(store.state().resident,[]);
 const first=store.prepare('marina'),same=store.prepare('marina');assert.equal(first,same);await tick();assert.equal(loads,1);
 const second=store.prepare('airshow');await tick();assert.equal(pending.get('marina:1').signal.aborted,true);
 pending.get('marina:1').resolve(fakeResource('stale-marina'));assert.equal(await first,false);assert.equal(store.activate('marina'),null);
 pending.get('airshow:2').resolve(fakeResource('airshow'));assert.equal(await second,true);assert.equal(store.activate('airshow').id,'airshow');
 assert.deepEqual(disposed,['stale-marina']);assert.deepEqual(store.state().resident,['airshow']);store.dispose();
});

test('a rapid A→B→A never lets the first aborted A delete its fresh replacement',async()=>{
 const calls=[],disposed=[];const store=createEnvironmentResources({load:(id,{signal})=>{const request=defer();calls.push({id,signal,...request});return request.promise;},dispose:r=>disposed.push(r.id)});
 const old=store.prepare('marina');await tick();const middle=store.prepare('airshow');await tick();const latest=store.prepare('marina');await tick();assert.equal(calls.length,3);
 calls[0].resolve(fakeResource('old'));calls[1].resolve(fakeResource('middle'));assert.equal(await old,false);assert.equal(await middle,false);
 calls[2].resolve(fakeResource('latest'));assert.equal(await latest,true);assert.equal(store.activate('marina').id,'latest');assert.deepEqual(disposed,['old','middle']);store.dispose();
});

test('only the active pack stays resident after a switch and Home cancels preparation without destroying it',async()=>{
 const pending=[],disposed=[];const store=createEnvironmentResources({load:(id,{signal})=>{const request=defer();pending.push({id,signal,...request});return request.promise;},dispose:r=>disposed.push(r.id)});
 const first=store.prepare('marina');await tick();pending[0].resolve(fakeResource('marina'));await first;store.activate('marina');
 const second=store.prepare('airshow');await tick();assert.deepEqual(store.state().resident,['marina']);store.cancel();assert.equal(pending[1].signal.aborted,true);assert.equal(store.get('marina').id,'marina');
 pending[1].resolve(fakeResource('cancelled-airshow'));assert.equal(await second,false);assert.deepEqual(store.state().resident,['marina']);
 const third=store.prepare('regatta');await tick();pending[2].resolve(fakeResource('regatta'));assert.equal(await third,true);assert.equal(store.state().resident.length,2);
 store.activate('regatta');assert.deepEqual(store.state().resident,['regatta']);assert(disposed.includes('marina'));store.dispose();assert.deepEqual(new Set(disposed),new Set(['cancelled-airshow','marina','regatta']));
});

test('failed downloads retry while ready resources and their users remain intact',async()=>{
 let loads=0;const disposed=[];const store=createEnvironmentResources({load:async id=>{if(++loads===1)throw Error('HTTP503');return fakeResource(id);},dispose:r=>disposed.push(r.id)});
 assert.equal(await store.prepare('regatta'),false);assert.equal(store.state().records[0].status,'error');assert.equal(await store.ready(),false);
 assert.equal(await store.prepare('regatta'),true);store.activate('regatta');assert.equal(await store.prepare('regatta'),true);assert.equal(loads,2);assert.deepEqual(disposed,[]);
 store.dispose();assert.deepEqual(disposed,['regatta']);
});

test('disposing a stage also releases a late non-abortable decode exactly once',async()=>{
 const pending=defer(),disposed=[];const store=createEnvironmentResources({load:()=>pending.promise,dispose:r=>disposed.push(r.id)}),ready=store.prepare('regatta');await tick();store.dispose();pending.resolve(fakeResource('late'));assert.equal(await ready,false);assert.deepEqual(disposed,['late']);assert.equal(store.state().resident.length,0);
});

test('sky and water full-sphere projection use Three r160 PMREM coordinates with wrapped longitude',()=>{
 assert.match(coastalPanoramaGLSL,/atan\(direction\.z,direction\.x\)/);assert.match(coastalPanoramaGLSL,/horizon<0\./);assert.match(coastalPanoramaGLSL,/fract\(/);
 for(const d of [[1,0,0],[0,0,-1],[-1,0,0],[0,1,0]]){
  const direction=new THREE.Vector3(...d).normalize(),u=.5+Math.atan2(direction.z,direction.x)/(2*Math.PI),v=.5+Math.asin(direction.y)/Math.PI;
  assert(u>=0&&u<=1&&v>=0&&v<=1);
 }
});
