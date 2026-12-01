// Synthetic contract witnesses only; actual source geometry is tested by face-detail.
import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {verifyRuntimeFacePigmentation as profileFacePigmentation,verifyRuntimeFaceSurface as profileFaceSurface} from './character_asset_contract.mjs';
import {BASE_FACE_PIGMENT_POLICY,FESTIVAL_FACE_PIGMENT_POLICY,FACE_BASE_MINIMUM_CHANNELS,FESTIVAL_FACE_OVERLAY_BOUNDS,FESTIVAL_FACE_MAXIMUM_LOSS,FESTIVAL_FACE_MINIMUM_CHANNELS} from './character_asset_contract.mjs';
// These synthetic fixtures deliberately retain the historical Standard contract.
// The current Cartoon09 constructor and inactive-R8 branch have separate tests.
// Explicit dependencies of the actual policy verifier; all historical witnesses
// and their independent old255-channel bounds below remain unchanged.
const policyBindings={BASE_FACE_PIGMENT_POLICY,FESTIVAL_FACE_PIGMENT_POLICY,FACE_BASE_MINIMUM_CHANNELS,FESTIVAL_FACE_OVERLAY_BOUNDS,FESTIVAL_FACE_MAXIMUM_LOSS,FESTIVAL_FACE_MINIMUM_CHANNELS};
const historicalVerifier=fn=>Function('assert','CHARACTER_RENDER_MODE',...Object.keys(policyBindings),'return ('+fn.toString()+')')(assert,'standard',...Object.values(policyBindings));
const verifyRuntimeFacePigmentation=historicalVerifier(profileFacePigmentation);
const verifyRuntimeFaceSurface=historicalVerifier(profileFaceSurface);
import {readRuntimeCharacter} from './routine_browser.mjs';

const skinSurfaceWitness=(character='marc',count=400)=>{const roughnessBytes=Array(count).fill(179);for(let i=150;i<300;i++)roughnessBytes[i]=170;return{policy:'wholegame06-regional-roughness-r8-v1',character,attribute:'skinRoughness',storage:'Uint8 R, PBR roughness',baseRoughness:.70,vertexCount:count,byteLength:count,normalized:true,sourceSHA256:'a'.repeat(64),arrayType:'Uint8Array',itemSize:1,attributeNormalized:true,attributeCount:count,attributeByteLength:count,positionCount:count,sculptSourceSHA256:'a'.repeat(64),roughnessBytes,protectedVertexIds:Array.from({length:150},(_,i)=>i),changedVertices:150};};
const surfaceMaterialWitness=(surfaceKind,count=400)=>{const face=surfaceKind==='face',policy='wholegame06-regional-roughness-r8-v1';return{roughness:.70,skinSurfaceResponse:face?{policy,attribute:'skinRoughness'}:null,skinSurfaceCompiled:face?{policy,attribute:'skinRoughness',afterRoughnessMap:true,normalShaderUnchanged:true}:null,skinRoughnessAttribute:face?{arrayType:'Uint8Array',itemSize:1,normalized:true,count,byteLength:count}:null};};

function valid(character='marc',count=400){
 const colorBytes=Array(count*3).fill(255);
 for(let i=150;i<300;i++){colorBytes[i*3+1]=250;colorBytes[i*3+2]=252;}
 return{facePigmentation:{policy:'wholegame06-warm-neutral-neck-rgb8-v1',character,vertexCount:count,byteLength:count*3,normalized:true,sourceSHA256:'a'.repeat(64),arrayType:'Uint8Array',itemSize:3,attributeNormalized:true,attributeCount:count,attributeByteLength:count*3,positionCount:count,sculptSourceSHA256:'a'.repeat(64),colorBytes,protectedVertexIds:Array.from({length:150},(_,i)=>i),changedVertices:150},skinSurfaceResponse:skinSurfaceWitness(character,count),materials:[{surfaceKind:'face',vertexColors:true,...surfaceMaterialWitness('face',count)},{surfaceKind:'native-body-skin',vertexColors:false,...surfaceMaterialWitness('native-body-skin',count)}]};
}
test('Standard consumes actual normalized RGB8 pigment while the neck/back and body stay neutral',()=>{
 for(const actor of ['marc','claire']){const runtime=valid(actor);assert.equal(verifyRuntimeFacePigmentation(runtime,actor),runtime);}
});
test('pigment metadata cannot disguise wrong source, storage, counts, budget or actual channels',()=>{
 const edits=[p=>{p.policy='old-policy';},p=>{p.character='claire';},p=>{p.arrayType='Float32Array';},p=>{p.itemSize=4;},p=>{p.normalized=false;},p=>{p.attributeNormalized=false;},p=>{p.vertexCount--;},p=>{p.attributeCount--;},p=>{p.attributeByteLength--;},p=>{p.byteLength--;},p=>{p.positionCount=1.5;},p=>{p.sourceSHA256='invalid';},p=>{p.sculptSourceSHA256='b'.repeat(64);},p=>{p.colorBytes.pop();},p=>{p.colorBytes[500]=256;},p=>{p.colorBytes[500]=1.5;}];
 for(const edit of edits){const runtime=valid();edit(runtime.facePigmentation);assert.throws(()=>verifyRuntimeFacePigmentation(runtime,'marc'));}
 assert.throws(()=>verifyRuntimeFacePigmentation(valid('marc',16385),'marc'),/48KiB/);
});
test('protected vertices and colored-region counts must match actual bytes; face-only material use is mandatory',()=>{
 for(const edit of[p=>{p.protectedVertexIds=[];},p=>{p.protectedVertexIds=p.protectedVertexIds.slice(0,100);},p=>{p.protectedVertexIds[0]=p.protectedVertexIds[1];},p=>{p.protectedVertexIds[0]=-1;},p=>{p.protectedVertexIds[0]=p.positionCount;},p=>{p.colorBytes[0]=254;},p=>{p.changedVertices++;},p=>{p.colorBytes.fill(255);p.changedVertices=0;}]){const runtime=valid();edit(runtime.facePigmentation);assert.throws(()=>verifyRuntimeFacePigmentation(runtime,'marc'));}
 for(const edit of[r=>{delete r.facePigmentation;},r=>{r.materials[0].vertexColors=false;},r=>{r.materials[1].vertexColors=true;},r=>{delete r.materials[0].vertexColors;},r=>{r.materials.pop();}]){const runtime=valid();edit(runtime);assert.throws(()=>verifyRuntimeFacePigmentation(runtime,'marc'));}
});
test('the actual browser reader overrides stale metadata with geometry data and computes both protected boundaries',()=>{
 const runtime=valid(),metadata={...runtime.facePigmentation,arrayType:'Float32Array',attributeCount:999,attributeByteLength:1,protectedVertexIds:[],changedVertices:999};
 const geometry={userData:{facePigmentation:metadata,sculpt:{sourceSHA256:'a'.repeat(64)}},attributes:{position:{count:400,getY:i=>i<150?-.135:.1,getZ:i=>i>=350?.065:.2},color:{array:Uint8Array.from(runtime.facePigmentation.colorBytes),itemSize:3,normalized:true,count:400}}};
 const hero={userData:{char:'marc',identityHash:'c'.repeat(64),face:{geometry}},traverse(fn){for(const material of runtime.materials)fn({isMesh:true,material:{...material,userData:{surfaceKind:material.surfaceKind}}});}};
 const context={__game:{inspectFrame:()=>({hero}),boot:()=>({})},document:{baseURI:'https://example.test/',querySelector:()=>({dataset:{modelIdentityHash:'c'.repeat(64)}}),documentElement:{dataset:{characterTextures:'ready',characterTextureCount:'2'}}},performance:{getEntriesByType:()=>[]},URL};
 const observed=JSON.parse(JSON.stringify(vm.runInNewContext(`(${readRuntimeCharacter.toString()})()`,context)));
 assert.equal(observed.facePigmentation.arrayType,'Uint8Array');assert.equal(observed.facePigmentation.attributeCount,400);assert.equal(observed.facePigmentation.attributeByteLength,1200);assert.equal(observed.facePigmentation.changedVertices,150);assert.equal(observed.facePigmentation.protectedVertexIds.length,200);assert(observed.facePigmentation.protectedVertexIds.includes(149));assert(observed.facePigmentation.protectedVertexIds.includes(350));
 assert.equal(observed.materials[0].vertexColors,true);assert.equal(observed.materials[1].vertexColors,false);verifyRuntimeFacePigmentation(observed,'marc');
});
test('the historical Toon branch does not acquire a Standard-only pigment requirement',()=>{
 const runtime={historical:true};const result=vm.runInNewContext(`(${verifyRuntimeFacePigmentation.toString()})(runtime,'marc')`,{runtime,CHARACTER_RENDER_MODE:'toon',assert});assert.equal(result,runtime);
});
test('Standard consumes actual normalized R8 on the face while protected neck/back and body stay ordinary',()=>{
 for(const actor of ['marc','claire']){const runtime=valid(actor);assert.equal(verifyRuntimeFaceSurface(runtime,actor),runtime);}
 for(const [channel,bad]of [[0,244],[1,200],[2,203]]){const runtime=valid();runtime.facePigmentation.colorBytes[200*3+channel]=bad;assert.throws(()=>verifyRuntimeFacePigmentation(runtime,'marc'),/bounded warm/);}
});
test('R8 metadata cannot disguise wrong source, type, normalization, count, budget or channels',()=>{
 const edits=[p=>p.policy='old',p=>p.character='claire',p=>p.attribute='color',p=>p.storage='float',p=>p.baseRoughness=.5,p=>p.arrayType='Float32Array',p=>p.itemSize=3,p=>p.normalized=false,p=>p.attributeNormalized=false,p=>p.vertexCount--,p=>p.attributeCount--,p=>p.attributeByteLength--,p=>p.byteLength--,p=>p.positionCount=1.5,p=>p.sourceSHA256='b'.repeat(64),p=>p.roughnessBytes.pop(),p=>p.roughnessBytes[200]=NaN,p=>p.roughnessBytes[200]=170.5,p=>p.roughnessBytes[200]=137,p=>p.roughnessBytes[200]=210,p=>p.changedVertices++];
 for(const edit of edits){const r=valid();edit(r.skinSurfaceResponse);assert.throws(()=>verifyRuntimeFaceSurface(r,'marc'));}
 assert.throws(()=>verifyRuntimeFaceSurface(valid('marc',5121),'marc'),/5120|byte|count|budget|5KiB/);
});
test('the real protected geometry, nonconstant response and face-only compiled hook are mandatory',()=>{
 for(const edit of[r=>r.skinSurfaceResponse.protectedVertexIds.pop(),r=>r.skinSurfaceResponse.roughnessBytes[0]=178,r=>r.skinSurfaceResponse.roughnessBytes.fill(179),r=>delete r.skinSurfaceResponse,r=>r.materials[0].skinSurfaceCompiled=null,r=>r.materials[0].skinSurfaceCompiled.afterRoughnessMap=false,r=>r.materials[0].skinSurfaceCompiled.normalShaderUnchanged=false,r=>r.materials[0].skinRoughnessAttribute.normalized=false,r=>r.materials[1].skinSurfaceResponse={policy:'wholegame06-regional-roughness-r8-v1'},r=>r.materials[1].skinSurfaceCompiled={},r=>r.materials[1].skinRoughnessAttribute={},r=>r.materials[1].roughness=.16]){const r=valid();edit(r);assert.throws(()=>verifyRuntimeFaceSurface(r,'marc'));}
});
test('the actual reader observes R8 geometry and compiled material state instead of stale metadata',()=>{
 const r=valid(),geometry={userData:{facePigmentation:r.facePigmentation,skinSurfaceResponse:{...r.skinSurfaceResponse,arrayType:'Float32Array',attributeCount:999,changedVertices:999},sculpt:{sourceSHA256:'a'.repeat(64)}},attributes:{position:{count:400,getY:i=>i<150?-.135:.1,getZ:i=>i>=350?.065:.2},color:{array:Uint8Array.from(r.facePigmentation.colorBytes),itemSize:3,normalized:true,count:400},skinRoughness:{array:Uint8Array.from(r.skinSurfaceResponse.roughnessBytes),itemSize:1,normalized:true,count:400}}};
 const hero={userData:{char:'marc',identityHash:'c'.repeat(64),face:{geometry}},traverse(fn){for(const m of r.materials)fn({isMesh:true,geometry:m.surfaceKind==='face'?geometry:{attributes:{}},material:{...m,userData:{surfaceKind:m.surfaceKind,skinSurfaceResponse:m.skinSurfaceResponse,skinSurfaceCompiled:m.skinSurfaceCompiled}}});}};
 const context={__game:{inspectFrame:()=>({hero}),boot:()=>({})},document:{baseURI:'https://example.test/',querySelector:()=>({dataset:{modelIdentityHash:'c'.repeat(64)}}),documentElement:{dataset:{characterTextures:'ready',characterTextureCount:'2'}}},performance:{getEntriesByType:()=>[]},URL};
 const observed=JSON.parse(JSON.stringify(vm.runInNewContext(`(${readRuntimeCharacter.toString()})()`,context)));
 assert.equal(observed.skinSurfaceResponse.arrayType,'Uint8Array');assert.equal(observed.skinSurfaceResponse.attributeCount,400);assert.equal(observed.skinSurfaceResponse.attributeByteLength,400);assert.equal(observed.skinSurfaceResponse.changedVertices,150);assert.equal(observed.skinSurfaceResponse.protectedVertexIds.length,200);verifyRuntimeFaceSurface(observed,'marc');
});
test('the historical Toon branch does not acquire a Standard-only R8 requirement',()=>{
 const runtime={historical:true};assert.equal(vm.runInNewContext(`(${verifyRuntimeFaceSurface.toString()})(runtime,'marc')`,{runtime,CHARACTER_RENDER_MODE:'toon',assert}),runtime);
});
