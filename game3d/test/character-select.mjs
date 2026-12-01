// Surface preparation below is the explicit historical authored reference.
import {CHARACTER_RENDER_MODE,expectedCharacterTextureCount,requiredCharacterTextureFiles} from '../src/legacy-character-render-profile.js';
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {prepareCharacterSurfaces,characterSurfaceStats} from '../src/character-surfaces.js';

class Photo extends EventTarget{
  constructor(character,{loaded=false}={}){
    super();this.dataset={portrait:character};this.src=`https://game.test/${character}-640.webp`;
    this.srcset=`./${character}-320.webp 320w, ./${character}-640.webp 640w`;this.currentSrc=this.src;
    this.complete=loaded;this.naturalWidth=loaded?640:0;this.hidden=false;
  }
  decode(){return Promise.resolve();}
  load(){this.complete=true;this.naturalWidth=640;this.currentSrc=this.src;this.dispatchEvent(new Event('load'));}
  fail(){this.complete=true;this.naturalWidth=0;this.currentSrc=this.src;this.dispatchEvent(new Event('error'));}
}
let sequence=0;
async function setup(images){
  globalThis.document={baseURI:'https://game.test/',documentElement:{dataset:{}},querySelectorAll:()=>images};
  const module=await import(`../src/character-select.js?test=${++sequence}`);
  return {module,root:document.documentElement};
}
const settle=()=>new Promise(resolve=>setTimeout(resolve,0));
const portraitDefinition=JSON.parse(await readFile(new URL('../src/assets/portraits/provenance.json',import.meta.url)));
const nativePortraits=portraitDefinition.kind==='offline-game-renderer-portraits';

test('the first decoded illustration appears independently while the other is still downloading',async()=>{
  const marc=new Photo('marc'),claire=new Photo('claire');const {module,root}=await setup([marc,claire]);
  const ready=module.initCharacterSelect();marc.load();await settle();
  assert.equal(marc.dataset.portraitState,'ready');assert.equal(root.dataset.portraits,'loading');
  assert.equal(claire.dataset.portraitState,'loading');assert.equal(marc.dataset.source,nativePortraits?'native-game-model-still':'original-character-illustration');
  if(nativePortraits){assert.match(marc.dataset.renderHash,/^[a-f0-9]{64}$/);assert.match(marc.dataset.portraitModelIdentityHash,/^[a-f0-9]{64}$/);assert.equal(marc.dataset.artHash,undefined);}else assert.match(marc.dataset.artHash,/^[a-f0-9]{64}$/);assert.equal(marc.dataset.identityHash,undefined,'static metadata must not create a runtime rig');assert.match(marc.dataset.imageSha256,/^[a-f0-9]{64}$/);
  assert.equal(marc.dataset.rendered,undefined);assert.equal(marc.dataset.textureCount,undefined);
  claire.load();await ready;assert.equal(root.dataset.portraits,'ready');
  assert.equal(module.initCharacterSelect(),ready,'binding is idempotent');
});

test('a failed illustration retries its other local size once, then leaves the named card usable',async()=>{
  const marc=new Photo('marc'),claire=new Photo('claire',{loaded:true});const {module,root}=await setup([marc,claire]);
  const ready=module.initCharacterSelect();marc.fail();
  assert.equal(marc.src,'https://game.test/marc-320.webp');assert.equal(marc.srcset,'');
  marc.fail();await ready;assert.equal(root.dataset.portraits,'unavailable');
  assert.equal(marc.hidden,true);assert.equal(claire.dataset.portraitState,'ready');
  assert.equal(document.documentElement.dataset.characterTextures,undefined,'photo failures never prepare a player');
});

test('profile-selected maps prepare only the chosen actor; default derives the complete casting',async()=>{
  const selected=await prepareCharacterSurfaces('marc');assert.equal(selected.expected,expectedCharacterTextureCount('marc'));
  assert.equal(selected.mode,CHARACTER_RENDER_MODE);assert.deepEqual(selected.files,requiredCharacterTextureFiles('marc'));assert.deepEqual(characterSurfaceStats().garments,[],'solid toon garments must not create downloaded atlas records');
  assert.deepEqual(characterSurfaceStats().anatomical.faceAtlases.map(item=>item.character),['marc']);
  assert.deepEqual(characterSurfaceStats().anatomical.nativeHairAtlases.map(item=>item.character),['marc']);
  assert.equal((await prepareCharacterSurfaces(['marc','marc'])).expected,expectedCharacterTextureCount('marc'));
  assert.equal((await prepareCharacterSurfaces(['claire'])).expected,expectedCharacterTextureCount('claire'));
  assert.equal((await prepareCharacterSurfaces()).expected,expectedCharacterTextureCount());
  await assert.rejects(prepareCharacterSurfaces('unknown'),TypeError);
});

test('shipped illustration variants preserve original-art hashes, pixels, dimensions and a small byte budget',async()=>{
  const root=new URL('../src/assets/portraits/',import.meta.url),provenance=JSON.parse(await readFile(new URL('provenance.json',root)));
  let total=0;
  for(const character of ['marc','claire']){
    const record=provenance.portraits[character];assert.equal(record.source,nativePortraits?'native-game-model-still':'original-character-illustration');
    assert.match(nativePortraits?record.renderHash:record.artHash,/^[a-f0-9]{64}$/);
    for(const variant of record.variants){
      const bytes=await readFile(new URL(variant.file,root));total+=bytes.length;
      assert.equal(createHash('sha256').update(bytes).digest('hex'),variant.sha256);
      assert.equal(bytes.length,variant.bytes);assert.equal(variant.height,variant.width*5/4);
    }
  }
  assert(total<=180000,`portrait budget ${total}`);
  const source=await readFile(new URL('../src/character-select.js',import.meta.url),'utf8');
  assert(!/from\s+['"](?:three|.*player\.js|.*character-surfaces\.js)/.test(source),'selection must not import the renderer, rig or texture factory');
});
