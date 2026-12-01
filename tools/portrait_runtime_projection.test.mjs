import test from 'node:test';import assert from 'node:assert/strict';
import {PIXEL_CHARACTER_IDENTITY_SOURCES} from './character_identity.mjs';
import {projectPortraitRuntime,FESTIVAL_PORTRAIT_SCENE_SOURCES as PORTRAIT_SCENE_SOURCES,PORTRAIT_SCENE_SOURCES as SWIFT_PORTRAIT_SCENE_SOURCES,PORTRAIT_SCENE_SOURCE_PROFILE,PIXEL_PORTRAIT_SCENE_SOURCE_PROFILE,PIXEL_PORTRAIT_SCENE_SOURCES} from './portrait_runtime_projection.mjs';
const digest=c=>c.repeat(64);
function illustration(){return{version:2,kind:'original-character-illustrations',license:{kind:'original-generated-artwork',termsURL:'https://openai.com/policies/terms-of-use/'},history:[{file:'art/history.json',sha256:digest('c')}],portraits:Object.fromEntries(['marc','claire'].map((c,i)=>[c,{source:'original-character-illustration',character:c,artHash:digest(i?'b':'a'),generation:{provider:'OpenAI imagegen',prompt:'Exact original generation prompt',createdAt:'2026-11-30T12:00:00Z'},sourceImage:{file:`art/${c}.png`,sha256:digest('d'),bytes:100},casting:{character:c,ageIntent:'10-12',hair:'blond',outfit:'athletic shirt'},variants:[320,640].map(width=>({file:`${c}-${width}.webp`,width,height:width*5/4,bytes:100,sha256:digest('e')}))}]))};}
test('illustration projection is small and keeps art identity separate from all runtime model inputs',()=>{
 const full=illustration(),runtime=projectPortraitRuntime(full);assert.equal(runtime.kind,full.kind);
 for(const c of['marc','claire']){assert.deepEqual(Object.keys(runtime.portraits[c]),['source','character','artHash','variants']);assert(!JSON.stringify(runtime).includes('identityHash'));}
 assert(JSON.stringify(runtime).length<2048);
});
test('illustration provenance rejects actor swaps, missing source/license/history, false model claims and bad encodings',()=>{
 for(const mutate of[
  p=>delete p.portraits.claire,p=>p.portraits.other=p.portraits.marc,p=>p.portraits.marc.character='claire',p=>p.portraits.marc.source='game-model-still',
  p=>p.portraits.marc.artHash='bad',p=>p.portraits.claire.artHash=p.portraits.marc.artHash,p=>p.portraits.marc.identityHash=digest('f'),
  p=>delete p.license,p=>p.license.kind='unverified',p=>p.history=[],p=>p.history[0].sha256='bad',p=>delete p.portraits.marc.sourceImage,
  p=>p.portraits.marc.generation.prompt='',p=>p.portraits.marc.generation.createdAt='unknown',p=>p.portraits.marc.casting.hair='brown',
  p=>p.portraits.marc.variants.pop(),p=>p.portraits.marc.variants.reverse(),p=>p.portraits.marc.variants[0].file='claire-320.webp',
  p=>p.portraits.marc.variants[0].width='320',p=>p.portraits.marc.variants[0].height=1,p=>p.portraits.marc.variants[0].bytes=0,p=>p.portraits.marc.variants[0].sha256='bad'
 ]){const full=illustration();mutate(full);assert.throws(()=>projectPortraitRuntime(full),TypeError);}
});
test('historical studio still export keeps its original exact-model contract',()=>{
 const full={version:1,kind:'offline-rendered-game-model-stills',portraits:Object.fromEntries(['marc','claire'].map((c,i)=>[c,{character:c,source:'game-model-still',identityHash:digest(i?'a':'b'),variants:[320,640].map(width=>({file:`${c}-${width}.webp`,width,height:width*5/4,bytes:100,sha256:digest('c')}))}]))};
 assert.equal(projectPortraitRuntime(full).portraits.marc.identityHash,digest('b'));full.portraits.marc.identityHash='bad';assert.throws(()=>projectPortraitRuntime(full),TypeError);
});

function nativeStill(){
 return{version:3,kind:'offline-game-renderer-portraits',license:{kind:'rendered-project-artwork',modelAssets:'CC0-1.0',note:'Original renders of project-adapted CC0 models; code rights remain separate.'},history:[{file:'art/history-illustrations.json',sha256:digest('c')}],portraits:Object.fromEntries(['marc','claire'].map((character,i)=>[character,{
  character,source:'native-game-model-still',modelIdentityHash:digest(i?'a':'b'),identitySources:{'src/player.js':digest('c'),'src/festival-character-style.js':digest('f')},renderHash:digest(i?'d':'e'),
  sourceImage:{file:`art/native/${character}.png`,sha256:digest('f'),bytes:100,width:640,height:800},
  capture:{kind:'actual-game-frame',renderer:'existing-game-renderer',sameHero:true,sameRenderer:true,contexts:1,scene:'marina',sourceHashes:Object.fromEntries(PORTRAIT_SCENE_SOURCES.map(file=>[file,digest('c')])),sourceBuildId:'a'.repeat(12),sourceBundleSHA256:digest('b'),camera:{position:[0,1,2],quaternion:[0,0,0,1],fov:24}},
  variants:[320,640].map(width=>({file:`${character}-${width}.webp`,width,height:width*5/4,bytes:100,sha256:digest('e')})),
 }]))};
}
test('published Cartoon10 stills retain their exact historical nine-source scene contract',()=>{
 const full=nativeStill();
 for(const record of Object.values(full.portraits)){
  delete record.identitySources['src/festival-character-style.js'];
  for(const file of Object.keys(record.capture.sourceHashes))if(/\/(?:festival-|helper-animal-)/.test(file))delete record.capture.sourceHashes[file];
  assert.equal(Object.keys(record.capture.sourceHashes).length,9);
 }
 assert.equal(projectPortraitRuntime(full).kind,'offline-game-renderer-portraits');
 const current=nativeStill();delete current.portraits.marc.capture.sourceHashes['game3d/src/festival-landmarks.js'];
 assert.throws(()=>projectPortraitRuntime(current),/complete scene/);
});
test('native game stills project captured model and render identities without source tables or menu rendering',()=>{
 const full=nativeStill(),small=projectPortraitRuntime(full);assert.equal(small.kind,full.kind);assert(Buffer.byteLength(JSON.stringify(small))<2048);
 for(const actor of['marc','claire']){assert.deepEqual(Object.keys(small.portraits[actor]),['source','character','renderHash','modelIdentityHash','variants']);assert.equal(small.portraits[actor].modelIdentityHash,full.portraits[actor].modelIdentityHash);assert(!JSON.stringify(small).includes('identitySources'));assert(!JSON.stringify(small).includes('camera'));assert(!JSON.stringify(small).includes('artHash'));}
});
test('native still projection rejects stale/fake renderer provenance and cannot relabel generated artwork',()=>{
 for(const mutate of[
  p=>p.license.modelAssets='unverified',p=>p.history=[],p=>p.portraits.marc.source='original-character-illustration',
  p=>p.portraits.marc.modelIdentityHash='bad',p=>p.portraits.marc.renderHash=p.portraits.marc.modelIdentityHash,p=>p.portraits.marc.artHash=digest('e'),
  p=>p.portraits.marc.identitySources={},p=>p.portraits.marc.capture.sameHero=false,p=>p.portraits.marc.capture.sameRenderer=false,
  p=>p.portraits.marc.capture.renderer='separate-studio',p=>p.portraits.marc.capture.contexts=2,p=>p.portraits.marc.capture.sourceBuildId='unknown',
  p=>delete p.portraits.marc.capture.sourceHashes,p=>p.portraits.marc.capture.sourceHashes={},p=>delete p.portraits.marc.capture.sourceHashes[PORTRAIT_SCENE_SOURCES[0]],
  p=>p.portraits.marc.capture.sourceHashes['game3d/src/obsolete-scene.js']=digest('c'),p=>p.portraits.marc.capture.sourceHashes[PORTRAIT_SCENE_SOURCES[0]]='stale',
  p=>{const h=p.portraits.marc.capture.sourceHashes;h['game3d/src/obsolete-scene.js']=h[PORTRAIT_SCENE_SOURCES[0]];delete h[PORTRAIT_SCENE_SOURCES[0]];},
  p=>delete p.portraits.marc.capture.scene,p=>p.portraits.marc.capture.scene='studio',p=>p.portraits.marc.capture.sourceBundleSHA256='bad',p=>p.portraits.marc.capture.camera.position[0]=Infinity,p=>p.portraits.marc.sourceImage.width=320,
 ]){const full=nativeStill();mutate(full);assert.throws(()=>projectPortraitRuntime(full),TypeError);}
});

test('Swift13 stills require the explicit fourteen-source environment profile while historical thirteen/nine records stay exact',()=>{
 const current=()=>{const full=nativeStill();for(const record of Object.values(full.portraits)){
  record.sourceImage.file=`art/characters/swift-13/menu/captures/${record.character}.png`;
  record.capture.sceneSourceProfile=PORTRAIT_SCENE_SOURCE_PROFILE;
  record.capture.sourceHashes=Object.fromEntries(SWIFT_PORTRAIT_SCENE_SOURCES.map(file=>[file,digest('c')]));
 }return full;};
 assert.equal(SWIFT_PORTRAIT_SCENE_SOURCES.length,14);assert.equal(projectPortraitRuntime(current()).kind,'offline-game-renderer-portraits');
 for(const mutate of[
  p=>delete p.portraits.marc.capture.sceneSourceProfile,
  p=>p.portraits.marc.capture.sceneSourceProfile='unverified-world',
  p=>delete p.portraits.marc.capture.sourceHashes['game3d/src/environment-surface-profile.js'],
  p=>p.portraits.marc.capture.sourceHashes['game3d/src/environment-surface-profile.js']='stale',
 ]){const full=current();mutate(full);assert.throws(()=>projectPortraitRuntime(full),TypeError);}
 assert.equal(projectPortraitRuntime(nativeStill()).kind,'offline-game-renderer-portraits');
});

test('Pixel14 native stills require the explicit lightweight source graph and complete current scene, without relabelling authored faces',()=>{
 const current=()=>{const full=nativeStill();for(const record of Object.values(full.portraits)){
  record.sourceImage.file=`art/characters/pixel-14/menu/captures/${record.character}.png`;
  record.identitySources=Object.fromEntries(PIXEL_CHARACTER_IDENTITY_SOURCES.map(file=>[file,digest('a')]));
  record.identityScheme='pixel14-character-and-sources-sha256-v1';
  record.capture.pixelSource={profile:'pixel14-voxel-v1',materialType:'MeshLambertMaterial',environmentIBL:false,externalTextures:0,character:record.character,recipeSHA256:digest('b'),attributes:Object.fromEntries(['position','normal','color','skinIndex','skinWeight','index'].map(name=>[name,{sha256:digest('c'),byteLength:12}])),nativeWitness:{file:'art/characters/pixel-14/menu/witnesses/'+record.character+'.json.gz',sha256:digest('d'),actualLambertSkinningDraw:true}};
  record.capture.sceneSourceProfile=PIXEL_PORTRAIT_SCENE_SOURCE_PROFILE;
  record.capture.sourceHashes=Object.fromEntries(PIXEL_PORTRAIT_SCENE_SOURCES.map(file=>[file,digest('c')]));
 }full.license.modelAssets='original-project-voxel-artwork';return full;};
 assert.equal(projectPortraitRuntime(current()).kind,'offline-game-renderer-portraits');
 for(const mutate of [p=>p.license.modelAssets='CC0-1.0',p=>delete p.portraits.marc.identityScheme,p=>delete p.portraits.marc.capture.pixelSource,p=>p.portraits.marc.capture.pixelSource.externalTextures=2,p=>p.portraits.marc.capture.pixelSource.environmentIBL=true,p=>p.portraits.marc.capture.pixelSource.materialType='MeshToonMaterial',p=>delete p.portraits.marc.capture.pixelSource.attributes.skinWeight,p=>p.portraits.marc.capture.pixelSource.nativeWitness.actualLambertSkinningDraw=false,p=>delete p.portraits.marc.capture.sceneSourceProfile,p=>p.portraits.marc.capture.sceneSourceProfile=PORTRAIT_SCENE_SOURCE_PROFILE,p=>delete p.portraits.marc.identitySources['src/pixel-player.js'],p=>p.portraits.marc.identitySources['src/data/original-cartoon-head.json']=digest('c'),p=>delete p.portraits.marc.capture.sourceHashes['game3d/src/environment-surface-profile.js']]){const full=current();mutate(full);assert.throws(()=>projectPortraitRuntime(full),TypeError);}
});
