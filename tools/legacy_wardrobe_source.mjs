// Node-only historical source access. Never import this module from game3d/src.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';

export const LEGACY_WARDROBE_SHA256='2efecfb93a6d0519580facf07a87f2df6079f8c7f558e6c4b1e3a18da1a4b158';
export const LEGACY_WARDROBE_URL=new URL('../art/characters/native/legacy-wardrobe.json',import.meta.url);
export function readNativeWardrobeBind(){
  return JSON.parse(fs.readFileSync(new URL('../game3d/src/data/native-wardrobe-bind.json',import.meta.url),'utf8'));
}
export function readLegacyWardrobeSource(){
  const bytes=fs.readFileSync(LEGACY_WARDROBE_URL);
  assert.equal(createHash('sha256').update(bytes).digest('hex'),LEGACY_WARDROBE_SHA256,'Historical wardrobe source bytes must remain exact');
  const source=JSON.parse(bytes),bind=readNativeWardrobeBind();
  assert.equal(source.schema,bind.schema);assert.deepEqual(source.bones,bind.bones);
  assert.deepEqual(Object.fromEntries(Object.entries(source.characters).map(([character,actor])=>[character,{bindArms:actor.bindArms}])),bind.characters);
  return source;
}
