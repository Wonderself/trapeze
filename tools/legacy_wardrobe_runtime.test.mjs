import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {readLegacyWardrobeSource,readNativeWardrobeBind} from './legacy_wardrobe_source.mjs';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');

test('the historical wardrobe remains byte-pinned and its exact bind definition is the only runtime subset',()=>{
  const archive=readLegacyWardrobeSource(),bind=readNativeWardrobeBind();
  assert.deepEqual(Object.keys(bind).sort(),['bones','characters','schema']);
  for(const [character,actor]of Object.entries(archive.characters)){
    assert.deepEqual(bind.characters[character],{bindArms:actor.bindArms});
    assert(!Object.values(bind.characters[character]).some(value=>value?.positions));
  }
  assert(fs.statSync(path.join(root,'game3d/src/data/native-wardrobe-bind.json')).size<2048);
  assert(!fs.existsSync(path.join(root,'game3d/src/data/human-wardrobe.json')));
});

test('no browser source can import the historical archive or Node authoring bridge',()=>{
  const directory=path.join(root,'game3d/src'),visited=new Set();
  function visit(file){
    if(visited.has(file))return;visited.add(file);
    const source=fs.readFileSync(file,'utf8');
    assert(!source.includes('legacy-wardrobe.json'),file+' embeds an archive path');
    for(const match of source.matchAll(/\b(?:from\s*|import\s*(?:\(\s*)?)['"]([^'"]+)['"]/g)){
      assert(!match[1].startsWith('node:'),file+' imports a Node-only module');
      if(!match[1].startsWith('.'))continue;
      const dependency=path.resolve(path.dirname(file),match[1]);
      assert(dependency.startsWith(directory+path.sep),file+' reaches authoring-only source');
      if(/\.(?:js|json)$/.test(dependency))visit(dependency);
    }
  }
  for(const entry of fs.readdirSync(directory))if(entry.endsWith('.js'))visit(path.join(directory,entry));
  assert(visited.has(path.join(directory,'data/native-wardrobe-bind.json')));
  assert(visited.has(path.join(directory,'data/human-sport.json')));
});
