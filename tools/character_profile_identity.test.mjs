import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';import os from 'node:os';import path from 'node:path';import {fileURLToPath,pathToFileURL} from 'node:url';
import {CHARACTER_IDENTITY_SOURCES,characterIdentity} from './character_identity.mjs';
import {validateCharacterRenderProfile} from '../game3d/src/character-render-profile-contract.js';
import * as runtime from '../game3d/src/character-render-profile.js';
import {validateAuthoredEyeScale} from '../game3d/src/render-optics-contract.js';
const here=path.dirname(fileURLToPath(import.meta.url)),game=path.join(here,'../game3d');
const definition=JSON.parse(fs.readFileSync(path.join(game,'src/character-render-profile.json')));
const optional=['src/character-render-profile.js','src/character-render-profile.json','src/character-render-profile-contract.js','src/character-toon-material.js','src/character-soft-toon-material.js','src/character-standard-material.js','src/face-pigmentation.js','src/render-optics-contract.js'];
function fixture(profile=definition){
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'character-profile-identity-'));fs.writeFileSync(path.join(dir,'package.json'),'{"type":"module"}');
 for(const file of CHARACTER_IDENTITY_SOURCES){if(!profile&&optional.includes(file))continue;const target=path.join(dir,file);fs.mkdirSync(path.dirname(target),{recursive:true});fs.writeFileSync(target,'fixture '+file);}
 if(profile){for(const n of ['character-render-profile.js','character-render-profile-contract.js'])fs.copyFileSync(path.join(game,'src',n),path.join(dir,'src',n));fs.writeFileSync(path.join(dir,'src/character-render-profile.json'),JSON.stringify(profile));}
 for(const actor of ['marc','claire'])for(const kind of profile?.textureKinds||['face-color','face-surface','hair','top','bottom']){const file=path.join(dir,'public/textures/characters',`${actor}-${kind}.webp`);fs.mkdirSync(path.dirname(file),{recursive:true});fs.writeFileSync(file,'fixture '+actor+' '+kind);}
 return {dir,cleanup:()=>fs.rmSync(dir,{recursive:true})};
}
test('runtime API values match the active render profile; JSON and validator belong to its identity graph',()=>{
 assert.equal(runtime.CHARACTER_RENDER_MODE,definition.mode);assert.equal(runtime.CHARACTER_RENDER_PROFILE_ID,definition.id);assert.equal(runtime.CHARACTER_TEXTURE_SIZE,definition.textureSize);assert.deepEqual(runtime.CHARACTER_TEXTURE_KINDS,definition.textureKinds);assert.equal(runtime.expectedCharacterTextureCount(),definition.textureKinds.length*definition.characterIds.length);assert.equal(runtime.CHARACTER_RENDER_PROFILE.skin,definition.mode==='standard'?'MeshStandardMaterial':'MeshToonMaterial');assert.equal(runtime.CHARACTER_RENDER_PROFILE.normalMaps,false);assert.equal(runtime.CHARACTER_RENDER_PROFILE.roughnessMaps,false);assert(Object.isFrozen(runtime.CHARACTER_RENDER_PROFILE));
 assert(CHARACTER_IDENTITY_SOURCES.includes('src/character-render-profile.json'));assert(CHARACTER_IDENTITY_SOURCES.includes('src/character-render-profile-contract.js'));
});
test('declared third kind drives runtime count and identity file coverage, without a JS existence guess',async()=>{
 const profile={...definition,textureKinds:[...definition.textureKinds,'face-surface']},f=fixture(profile);
 try{const api=await import(pathToFileURL(path.join(f.dir,'src/character-render-profile.js')));assert.equal(api.expectedCharacterTextureCount('marc'),3);const id=characterIdentity(f.dir,'marc');assert.equal(Object.keys(id.sources).filter(n=>n.startsWith('public/textures/characters/')).length,3);assert(id.sources['public/textures/characters/marc-face-surface.webp']);assert(id.sources['src/character-render-profile.json']);}finally{f.cleanup();}
});
test('profile metadata byte change changes identity and invalid declared profiles never fall back',()=>{
 const f=fixture();try{const first=characterIdentity(f.dir,'marc');fs.writeFileSync(path.join(f.dir,'src/character-render-profile.json'),JSON.stringify({...definition,id:definition.id+'-revision'}));assert.notEqual(characterIdentity(f.dir,'marc').hash,first.hash);for(const change of [p=>p.textureKinds.push(p.textureKinds[0]),p=>p.textureKinds=['../foreign'],p=>p.characterIds=['marc','other'],p=>p.mode='invalid',p=>p.textureSize=513,p=>p.extra=true]){const bad=structuredClone(definition);change(bad);assert.throws(()=>validateCharacterRenderProfile(bad),TypeError);fs.writeFileSync(path.join(f.dir,'src/character-render-profile.json'),JSON.stringify(bad));assert.throws(()=>characterIdentity(f.dir,'marc'),TypeError);}}finally{f.cleanup();}
});
test('face pigment code is an identity input when present; historical graphs without it remain readable',()=>{
 const f=fixture();try{
  const file='src/face-pigmentation.js',target=path.join(f.dir,file);
  assert(CHARACTER_IDENTITY_SOURCES.includes(file));
  const before=Object.fromEntries(['marc','claire'].map(actor=>[actor,characterIdentity(f.dir,actor)]));
  for(const actor of ['marc','claire'])assert(before[actor].sources[file]);
  fs.appendFileSync(target,'\nchanged procedural pigment coefficient');
  for(const actor of ['marc','claire'])assert.notEqual(characterIdentity(f.dir,actor).hash,before[actor].hash,'new pigment must invalidate the actor identity');
  fs.unlinkSync(target);
  for(const actor of ['marc','claire'])assert(!Object.hasOwn(characterIdentity(f.dir,actor).sources,file),'historical model must not claim an absent pigment helper');
 }finally{f.cleanup();}
});
test('historical game without profile JSON retains all five texture kinds',()=>{
 const f=fixture(null);try{const id=characterIdentity(f.dir,'marc');assert.equal(Object.keys(id.sources).filter(n=>n.startsWith('public/textures/characters/')).length,5);assert(id.sources['public/textures/characters/marc-face-surface.webp']);assert(id.sources['public/textures/characters/marc-top.webp']);assert(!('src/character-render-profile.json'in id.sources));}finally{f.cleanup();}
});

test('authored cartoon eye proportions accept large eyes and reject nonnumeric or unbounded source values',()=>{
 for(const value of[1,1.08,1.15,1.25,1.45,1.60,1.80,2])assert.equal(validateAuthoredEyeScale(value),value);
 for(const value of[undefined,null,'1.45',NaN,Infinity,-Infinity,.99,2.000001])assert.throws(()=>validateAuthoredEyeScale(value));
});

test('the shared authored eye contract invalidates both current portraits and remains absent from historical graphs',()=>{
 const f=fixture();try{
  const file='src/render-optics-contract.js',target=path.join(f.dir,file);assert(CHARACTER_IDENTITY_SOURCES.includes(file));
  const before=Object.fromEntries(['marc','claire'].map(a=>[a,characterIdentity(f.dir,a)]));
  fs.appendFileSync(target,'\nchanged permitted authored eye proportions');
  for(const a of['marc','claire'])assert.notEqual(characterIdentity(f.dir,a).hash,before[a].hash);
  fs.unlinkSync(target);for(const a of['marc','claire'])assert(!Object.hasOwn(characterIdentity(f.dir,a).sources,file));
 }finally{f.cleanup();}
});

test('soft Toon lighting code is an optional historical input and changes both current model identities when present',()=>{
 const f=fixture();try{
  const file='src/character-soft-toon-material.js',target=path.join(f.dir,file);assert(CHARACTER_IDENTITY_SOURCES.includes(file));
  const before=Object.fromEntries(['marc','claire'].map(a=>[a,characterIdentity(f.dir,a)]));for(const a of['marc','claire'])assert(before[a].sources[file]);
  fs.appendFileSync(target,'\nchanged actual Toon shelf response');for(const a of['marc','claire'])assert.notEqual(characterIdentity(f.dir,a).hash,before[a].hash);
  fs.unlinkSync(target);for(const a of['marc','claire'])assert(!Object.hasOwn(characterIdentity(f.dir,a).sources,file));
 }finally{f.cleanup();}
});
