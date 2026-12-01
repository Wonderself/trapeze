// Authoring-only capture of exact factory Float32 bases, including signed zero.
// No full body, materials, texture loading, proxy construction or browser API.
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
import * as faceFactory from '../game3d/src/face-geometry.js';
import {createNativeHairGeometry} from '../game3d/src/character-detail-geometry.js';
import {createHandGeometry} from '../game3d/src/anatomy-geometry.js';
export function captureSculptFactoryBases(patch){
 const result={},previous=globalThis.__TRAPEZE_SCULPT_DISABLED__;
 globalThis.__TRAPEZE_SCULPT_DISABLED__=true;
 try{
  for(const [character,parts]of Object.entries(patch.characters)){
   assert(['marc','claire'].includes(character),'Known actor factory required');result[character]={};
   for(const [part,change]of Object.entries(parts)){
    const geometry=part==='head'?(faceFactory.createLegacyFaceGeometry||faceFactory.createFaceGeometry)({female:character==='claire',headProfile:'legacy-native-head-v1'}):part==='hair'?createNativeHairGeometry(character):part==='handNegative'?createHandGeometry(-1):part==='handPositive'?createHandGeometry(1):null;
    assert(geometry,'Schema 2 is restricted to the conserved head/hair/hand factories; use explicit schema 1 for historical body patches');
    const a=geometry.attributes,array=attribute=>attribute?Array.from(attribute.array):null;
    const base={position:array(a.position),normal:array(a.normal),uv:array(a.uv),index:array(geometry.index),skinIndex:array(a.skinIndex),skinWeight:array(a.skinWeight),morphPosition:(geometry.morphAttributes.position||[]).map(array),morphNormal:(geometry.morphAttributes.normal||[]).map(array)};
    base.baseGeometrySHA256=createHash('sha256').update(JSON.stringify(base)).digest('hex');
    assert.equal(base.baseGeometrySHA256,change.baseGeometrySHA256,character+'/'+part+' must match the saved assembled factory');
    const bits=attribute=>Array.from(new Uint32Array(attribute.array.buffer,attribute.array.byteOffset,attribute.array.length));
    base.bits={position:bits(a.position),normal:bits(a.normal),morphPosition:(geometry.morphAttributes.position||[]).map(bits),morphNormal:(geometry.morphAttributes.normal||[]).map(bits)};
    result[character][part]=base;geometry.dispose();
   }
  }
 }finally{if(previous===undefined)delete globalThis.__TRAPEZE_SCULPT_DISABLED__;else globalThis.__TRAPEZE_SCULPT_DISABLED__=previous;}
 return result;
}
