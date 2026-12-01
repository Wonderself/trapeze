import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import {historicalCharacterAssetContract} from './character_asset_contract.mjs';
const {verifyRuntimeFacePigmentation,verifyRuntimeFaceSurface}=historicalCharacterAssetContract('cartoon-09-soft-lit-toon-01');
const source={kind:'authored-cartoon-head-v1',geometryMode:'authored-final',sourceStatus:'SAVED_EDITABLE_MASTER',sourceSHA256:'a'.repeat(64)};
function fixture(){
 const count=400,colorBytes=Array(count*3).fill(255),roughnessBytes=Array(count).fill(179);for(let i=150;i<300;i++){colorBytes[i*3+1]=250;colorBytes[i*3+2]=252;roughnessBytes[i]=170;}
 const shared={character:'marc',vertexCount:count,normalized:true,sourceSHA256:source.sourceSHA256,arrayType:'Uint8Array',attributeNormalized:true,attributeCount:count,positionCount:count,sculptSourceSHA256:null,geometrySource:{...source},protectedVertexIds:Array.from({length:150},(_,i)=>i),changedVertices:150};
 const facePigmentation={...shared,policy:'wholegame06-warm-neutral-neck-rgb8-v1',itemSize:3,byteLength:count*3,attributeByteLength:count*3,colorBytes};
 const skinSurfaceResponse={...shared,geometrySource:{...source},policy:'wholegame06-regional-roughness-r8-v1',attribute:'skinRoughness',storage:'Uint8 R, PBR roughness',baseRoughness:.70,itemSize:1,byteLength:count,attributeByteLength:count,roughnessBytes};
 return{facePigmentation,skinSurfaceResponse,materials:[{surfaceKind:'face',type:'MeshToonMaterial',vertexColors:true,roughness:null,skinSurfaceResponse:null,skinSurfaceCompiled:null,regionalRoughness:{generated:true,consumed:false},skinRoughnessAttribute:{arrayType:'Uint8Array',itemSize:1,normalized:true,count,byteLength:count},gpuSkinRoughnessLocation:-1},{surfaceKind:'native-body-skin',type:'MeshToonMaterial',vertexColors:false,roughness:null,skinSurfaceResponse:null,skinSurfaceCompiled:null,skinRoughnessAttribute:null,regionalRoughness:{generated:false,consumed:false}}]};
}
test('authored-final RGB8 and retained R8 bind to actual original geometry, without a legacy sculpt claim',()=>{const r=fixture();verifyRuntimeFacePigmentation(r,'marc');verifyRuntimeFaceSurface(r,'marc');});
test('wrong authored kind, pending master, changed source and fake legacy consumption all fail',()=>{
 for(const mutate of [r=>r.facePigmentation.geometrySource.kind='unknown',r=>r.facePigmentation.geometrySource.geometryMode='delta',r=>r.facePigmentation.geometrySource.sourceStatus='PENDING_BLEND_IMPORT',r=>r.facePigmentation.geometrySource.sourceSHA256='b'.repeat(64),r=>r.facePigmentation.sculptSourceSHA256=source.sourceSHA256]){const r=fixture();mutate(r);assert.throws(()=>verifyRuntimeFacePigmentation(r,'marc'));}
 for(const mutate of [r=>r.skinSurfaceResponse.geometrySource.sourceSHA256='b'.repeat(64),r=>r.skinSurfaceResponse.sculptSourceSHA256=source.sourceSHA256,r=>{delete r.skinSurfaceResponse.geometrySource;r.skinSurfaceResponse.sculptSourceSHA256=source.sourceSHA256;}]){const r=fixture();mutate(r);assert.throws(()=>verifyRuntimeFaceSurface(r,'marc'));}
});
test('existing legacy source SHA comparison remains strict',()=>{const r=fixture();for(const p of [r.facePigmentation,r.skinSurfaceResponse]){delete p.geometrySource;p.sculptSourceSHA256=source.sourceSHA256;}verifyRuntimeFacePigmentation(r,'marc');verifyRuntimeFaceSurface(r,'marc');r.facePigmentation.sculptSourceSHA256='b'.repeat(64);assert.throws(()=>verifyRuntimeFacePigmentation(r,'marc'));});
test('actual reader derives current source from geometry and overrides stale surface metadata',()=>{
 const r=fixture(),g={userData:{authoredHead:{...source},facePigmentation:{...r.facePigmentation,geometrySource:{sourceSHA256:'stale'}},skinSurfaceResponse:r.skinSurfaceResponse},attributes:{position:{count:400,getY:i=>i<150?-.135:.1,getZ:()=>.2},color:{array:Uint8Array.from(r.facePigmentation.colorBytes),itemSize:3,normalized:true,count:400},skinRoughness:{array:Uint8Array.from(r.skinSurfaceResponse.roughnessBytes),itemSize:1,normalized:true,count:400}}};
 const hero={userData:{char:'marc',face:{geometry:g}},traverse(){}},__game={inspectFrame:()=>({hero}),boot:()=>({})};
 const text=fs.readFileSync(new URL('./routine_browser.mjs',import.meta.url),'utf8'),start=text.indexOf('export function readRuntimeCharacter()'),end=text.indexOf('export function verifyRuntimeCharacter(',start),fn=text.slice(start,end).replace('export ','');
 const result=JSON.parse(JSON.stringify(vm.runInNewContext(fn+';readRuntimeCharacter()',{__game,document:{baseURI:'https://game.test/',querySelector:()=>null,documentElement:{dataset:{}}},performance:{getEntriesByType:()=>[]},URL})));
 assert.deepEqual(result.facePigmentation.geometrySource,source);assert.deepEqual(result.skinSurfaceResponse.geometrySource,source);assert.equal(result.facePigmentation.sculptSourceSHA256,null);assert.equal(result.skinSurfaceResponse.sculptSourceSHA256,null);
});
