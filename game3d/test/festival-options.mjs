import test from 'node:test';
import assert from 'node:assert/strict';
import {AERIAL_COMBOS,FREESTYLE_COMBO} from '../src/aerial-combo-catalog.js';
import {DEFAULT_FESTIVAL_OPTIONS,FESTIVAL_OPTIONS_KEY,normalizeFestivalOptions,readFestivalOptions} from '../src/festival-options.js';

test('festival choices survive a cold menu without granting or starting any figure',()=>{
 for(const recipe of AERIAL_COMBOS){
  const stored={combo:recipe.id,guides:false,celebrations:true};
  const store={getItem:key=>{assert.equal(key,FESTIVAL_OPTIONS_KEY);return JSON.stringify(stored);}};
  assert.deepEqual(readFestivalOptions(store),stored);
 }
 assert.equal(normalizeFestivalOptions({combo:FREESTYLE_COMBO}).combo,FREESTYLE_COMBO);
});
test('unavailable or malformed storage keeps useful defaults and rejects unknown combo identifiers',()=>{
 for(const raw of ['{broken','null','[]','42','{"combo":"foreign","guides":"false","celebrations":0}']){
  assert.deepEqual(readFestivalOptions({getItem:()=>raw}),DEFAULT_FESTIVAL_OPTIONS);
 }
 assert.deepEqual(readFestivalOptions({getItem(){throw Error('Storage unavailable');}}),DEFAULT_FESTIVAL_OPTIONS);
 const one=normalizeFestivalOptions(null);one.guides=false;
 assert.equal(normalizeFestivalOptions(null).guides,true,'one settings copy must not mutate defaults');
});
