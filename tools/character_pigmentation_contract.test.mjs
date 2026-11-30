// Synthetic contract witnesses only; actual source geometry is tested by face-detail.
import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {verifyRuntimeFacePigmentation} from './character_asset_contract.mjs';
import {readRuntimeCharacter} from './routine_browser.mjs';

function valid(character='marc',count=400){
 const colorBytes=Array(count*3).fill(255);
 for(let i=150;i<300;i++){colorBytes[i*3+1]=250;colorBytes[i*3+2]=252;}
 return{facePigmentation:{policy:'sunny05-subtle-neutral-neck-rgb8-v1',character,vertexCount:count,byteLength:count*3,normalized:true,sourceSHA256:'a'.repeat(64),arrayType:'Uint8Array',itemSize:3,attributeNormalized:true,attributeCount:count,attributeByteLength:count*3,positionCount:count,sculptSourceSHA256:'a'.repeat(64),colorBytes,protectedVertexIds:Array.from({length:150},(_,i)=>i),changedVertices:150},materials:[{surfaceKind:'face',vertexColors:true},{surfaceKind:'native-body-skin',vertexColors:false}]};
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
