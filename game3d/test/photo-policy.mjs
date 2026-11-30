import {test} from 'node:test';import assert from 'node:assert/strict';
import {createPhotoPolicy} from '../src/photo-policy.js';
test('a full ordinary 36-catch show stores its first and final landings only',()=>{
 const policy=createPhotoPolicy(),taken=[];
 for(let flightId=1;flightId<=36;flightId++)if(policy.consider({flightId,perfect:true,final:flightId===36}))taken.push(flightId);
 assert.deepEqual(taken,[1,36]);assert.equal(policy.snapshot().captures,2);
});
test('an improved routine can use the middle slot while the final landing always keeps its slot',()=>{
 const policy=createPhotoPolicy();assert(policy.consider({flightId:1}));assert(policy.consider({flightId:2,styles:1,figures:1}));
 for(let flightId=3;flightId<36;flightId++)assert.equal(policy.consider({flightId,styles:6,figures:8,perfect:true}),false);
 assert(policy.consider({flightId:36,final:true}));assert.equal(policy.consider({flightId:36,final:true}),false);assert.equal(policy.snapshot().captures,3);
});
test('invalid/duplicate contacts never capture; a retry resets the per-run budget',()=>{
 const policy=createPhotoPolicy();for(const flightId of[undefined,-1,0,1.5])assert.equal(policy.consider({flightId}),false);
 assert(policy.consider({flightId:1,styles:2}));assert.equal(policy.consider({flightId:1,styles:6}),false);
 assert.equal(policy.consider({flightId:2,styles:1}),false);policy.reset();assert(policy.consider({flightId:1}));assert.equal(policy.snapshot().captures,1);
});

test('welcome illustration metadata never consumes a real-flight screenshot slot',()=>{
 const policy=createPhotoPolicy();assert.equal(policy.consider({character:'marc',source:'original-character-illustration',artHash:'a'.repeat(64)}),false);assert.equal(policy.snapshot().captures,0);assert(policy.consider({flightId:1}));
});
