import test from 'node:test';
import assert from 'node:assert/strict';
import {resolveWardrobeSource,setAuthoringLegacyWardrobe,wardrobeBind} from '../src/native-wardrobe-source.js';
import {installLegacyWardrobeForAuthoring} from '../../tools/legacy_wardrobe_authoring.mjs';
import {readLegacyWardrobeSource} from '../../tools/legacy_wardrobe_source.mjs';

test('production requires a complete authored actor and never silently selects the native archive',()=>{
  const full=resolveWardrobeSource('marc');assert.equal(full.authored,full.source);
  assert.throws(()=>resolveWardrobeSource('unknown-actor'),/Complete authored human is missing/);
});

test('disabled full humans require explicit, restorable Node authoring installation',()=>{
  const previous=globalThis.__TRAPEZE_FULL_HUMAN_DISABLED__;globalThis.__TRAPEZE_FULL_HUMAN_DISABLED__=true;
  let restore;
  try{
    assert.throws(()=>resolveWardrobeSource('marc'),/requires explicit source installation/);
    const archive=readLegacyWardrobeSource();restore=installLegacyWardrobeForAuthoring();
    for(const character of ['marc','claire']){
      const actual=resolveWardrobeSource(character);assert.equal(actual.authored,null);assert.deepEqual(actual.source,archive.characters[character]);
    }
    restore();restore=null;assert.throws(()=>resolveWardrobeSource('marc'),/requires explicit source installation/);
  }finally{
    restore?.();if(previous===undefined)delete globalThis.__TRAPEZE_FULL_HUMAN_DISABLED__;else globalThis.__TRAPEZE_FULL_HUMAN_DISABLED__=previous;
  }
});

test('palette21 is explicit while a historical authoring installation always retains the pinned nineteen-entry prefix',()=>{
  assert.equal(resolveWardrobeSource('marc').authored.renderRigVersion,21);
  const actor={bindArms:wardrobeBind.characters.marc.bindArms},pack={schema:1,bones:[...wardrobeBind.bones,'forearmProximalNegative','forearmProximalPositive'],characters:{marc:actor}};
  assert.throws(()=>setAuthoringLegacyWardrobe(pack),/render rig version mismatch/);
  actor.renderRigVersion=21;assert.throws(()=>setAuthoringLegacyWardrobe(pack),/Historical authoring source must retain nineteen entries/);
  pack.bones[19]='invented';assert.throws(()=>setAuthoringLegacyWardrobe(pack),/proximal palette mismatch/);
  pack.bones=[...wardrobeBind.bones];assert.throws(()=>setAuthoringLegacyWardrobe(pack),/render rig version mismatch/);
  delete actor.renderRigVersion;pack.bones[4]='invented';assert.throws(()=>setAuthoringLegacyWardrobe(pack),/bind palette mismatch/);
});
