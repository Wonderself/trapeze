import test from 'node:test';import assert from 'node:assert/strict';
import {projectPortraitRuntime} from './portrait_runtime_projection.mjs';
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
