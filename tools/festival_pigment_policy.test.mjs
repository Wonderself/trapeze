// Actual CPU geometry/attribute observations; the renderer below is explicitly
// a shader-location fixture, never evidence of native compilation or a GPU draw.
import test from 'node:test';
import assert from 'node:assert/strict';
import {createHero} from '../game3d/src/player.js';
import {readRuntimeCharacter} from './routine_browser.mjs';
import {historicalCharacterAssetContract,FESTIVAL_FACE_MINIMUM_CHANNELS} from './character_asset_contract.mjs';
const {verifyRuntimeFacePigmentation,verifyRuntimeFaceSurface,verifyRuntimeFestivalWardrobe}=historicalCharacterAssetContract('cartoon-09-soft-lit-toon-01');
const observe=(character='marc',legacy=false)=>{
 const hero=createHero(character,legacy?{headProfile:'legacy-native-head-v1'}:{});
 const oldGame=globalThis.__game,oldDocument=globalThis.document;
 globalThis.__game={inspectFrame:()=>({hero,renderer:{properties:{get:()=>({currentProgram:{program:{}}})},getContext:()=>({getAttribLocation:()=>-1})}}),boot:()=>null};
 globalThis.document={baseURI:'https://fixture.invalid/',querySelector:()=>null,documentElement:{dataset:{}}};
 try{return readRuntimeCharacter();}finally{globalThis.__game=oldGame;globalThis.document=oldDocument;}
};

test('actual two-actor Festival11 RGB8 and garment attributes have explicit source-bound policy witnesses',()=>{
 assert.deepEqual(FESTIVAL_FACE_MINIMUM_CHANNELS,[222,156,149]);
 for(const character of ['marc','claire']){
  const runtime=observe(character);verifyRuntimeFacePigmentation(runtime,character);verifyRuntimeFaceSurface(runtime,character);verifyRuntimeFestivalWardrobe(runtime,character);
  assert.equal(runtime.facePigmentation.policy,'festival11-source-surface-pigment-v1');
  assert.equal(runtime.facePigmentation.basePolicy,'wholegame06-warm-neutral-neck-rgb8-v1');
  assert.equal(runtime.wardrobePigmentation.parts.length,2);
  for(const part of runtime.wardrobePigmentation.parts){assert.equal(part.geometrySource.sourceSHA256,runtime.facePigmentation.geometrySource.sourceSHA256);assert.equal(part.colorBytes.length,part.attributeByteLength);}
 }
});

test('old policy retains its exact pale envelope and cannot relabel darker Festival11 colours',()=>{
 const runtime=observe(),p=runtime.facePigmentation;p.policy='wholegame06-warm-neutral-neck-rgb8-v1';delete p.basePolicy;delete p.overlayPolicy;delete p.festivalStyle;
 assert.throws(()=>verifyRuntimeFacePigmentation(runtime,'marc'),/bounded warm multiplier envelope/);
 const legacy=observe('marc',true);verifyRuntimeFacePigmentation(legacy,'marc');verifyRuntimeFestivalWardrobe(legacy,'marc');
 const id=legacy.facePigmentation.changedVertices?legacy.facePigmentation.protectedVertexIds.at(-1)+1:0;
 // Pick a real non-protected vertex rather than modifying the neck witness.
 const allowed=new Set(legacy.facePigmentation.protectedVertexIds);let vertex=0;while(allowed.has(vertex))vertex++;
 legacy.facePigmentation.colorBytes[vertex*3]=244;
 assert.throws(()=>verifyRuntimeFacePigmentation(legacy,'marc'),/bounded warm multiplier envelope/);
});

test('Festival11 refuses missing, relabelled or mismatched overlay and base source proof',()=>{
 const original=observe();
 for(const edit of [
  p=>delete p.festivalStyle,p=>delete p.basePolicy,p=>p.overlayPolicy='other',
  p=>p.festivalStyle.sourceSHA256='b'.repeat(64),p=>p.festivalStyle.parameters.maxFreckleStrength=.4,
  p=>delete p.festivalStyle.baseColorBytes,p=>p.festivalStyle.baseColorBytes[0]=200,
  p=>p.festivalStyle.changedVertices++,p=>p.geometrySource=null,
 ]){const runtime=structuredClone(original);edit(runtime.facePigmentation);assert.throws(()=>verifyRuntimeFacePigmentation(runtime,'marc'));}
});

test('the new overlay cannot lighten pixels, exceed its multiplicative coefficient bounds or change retained R8',()=>{
 const original=observe(),protectedIds=new Set(original.facePigmentation.protectedVertexIds);
 let id=0;while(protectedIds.has(id))id++;
 for(const value of [0,256]){const runtime=structuredClone(original);runtime.facePigmentation.colorBytes[id*3]=value;assert.throws(()=>verifyRuntimeFacePigmentation(runtime,'marc'));}
 const runtime=structuredClone(original);runtime.skinSurfaceResponse.roughnessBytes[id]=runtime.skinSurfaceResponse.roughnessBytes[id]===179?180:179;
 assert.throws(()=>verifyRuntimeFaceSurface(runtime,'marc'),/preserve every retained base R8 byte/);
});

test('actual garment observations require matching source SHA, consumed normalized RGB8 and byte summary',()=>{
 const original=observe();
 for(const edit of [
  r=>delete r.wardrobePigmentation,r=>r.wardrobePigmentation.parts[0].sourceSHA256='b'.repeat(64),
  r=>r.wardrobePigmentation.parts[0].normalized=false,r=>r.wardrobePigmentation.parts[0].materialVertexColors=false,
  r=>r.wardrobePigmentation.parts[0].colorBytes[0]^=1,r=>r.wardrobePigmentation.parts.pop(),
  r=>r.materials.find(m=>m.surfaceKind==='native-garment').vertexColors=false,
 ]){const runtime=structuredClone(original);edit(runtime);assert.throws(()=>verifyRuntimeFestivalWardrobe(runtime,'marc'));}
});
