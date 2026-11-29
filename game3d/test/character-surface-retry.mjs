import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from 'three';

test('failed selected atlases can retry while ready textures, other characters and material users remain intact',async()=>{
  const originalLoader=THREE.TextureLoader.prototype.loadAsync,originalDocument=globalThis.document;
  const requests=new Map(),failOnce=new Set(['marc-face-surface.webp','marc-hair.webp','marc-top.webp','claire-bottom.webp']);
  const loaded=[];
  globalThis.document={};
  THREE.TextureLoader.prototype.loadAsync=async function(url){
    const file=new URL(url,'https://game.test/').pathname.split('/').pop();
    requests.set(file,(requests.get(file)||0)+1);
    if(failOnce.delete(file))throw Error(`Temporary download failure: ${file}`);
    const map=new THREE.DataTexture(new Uint8Array([128,128,255,255]),1,1);map.userData.file=file;
    const record={map,file,disposed:0};map.addEventListener('dispose',()=>record.disposed++);loaded.push(record);return map;
  };
  try{
    const surfaces=await import('../src/character-surfaces.js');
    const face=surfaces.makeFaceMaterial('marc'),body=surfaces.makeBodySkinMaterial('marc');
    const hair=surfaces.makeNativeHairMaterial('marc'),top=surfaces.makeGarmentMaterial('marc-top');
    const bottom=surfaces.makeGarmentMaterial('marc-bottom');
    const placeholders=[face.map,face.normalMap,hair.map,top.map],disposed=new Map(placeholders.map(map=>[map,0]));
    for(const map of placeholders)map.addEventListener('dispose',()=>{
      assert(![face.map,face.normalMap,body.map,body.normalMap,hair.map,top.map].includes(map),'attached placeholders must be swapped before disposal');
      disposed.set(map,disposed.get(map)+1);
    });
    const failed=await surfaces.prepareCharacterSurfaces();
    assert.equal(failed.expected,10);assert.equal(failed.loaded,5);assert.equal(failed.failed.length,4);
    assert([...disposed.values()].every(count=>count===0),'failed users still require their placeholder maps');
    const readyBottom=bottom.map;let readyDisposed=0;readyBottom.addEventListener('dispose',()=>readyDisposed++);
    const beforeRetry=new Map(requests);
    const [a,b]=await Promise.all([
      surfaces.prepareCharacterSurfaces('marc',{retryFailed:true}),
      surfaces.prepareCharacterSurfaces(['marc'],{retryFailed:true}),
    ]);
    for(const result of[a,b]){assert.equal(result.loaded,5);assert.equal(result.expected,5);assert.deepEqual(result.failed,[]);}
    for(const file of['marc-face-color.webp','marc-face-surface.webp','marc-hair.webp','marc-top.webp'])assert.equal(requests.get(file),beforeRetry.get(file)+1,`${file} must have exactly one shared retry`);
    assert.equal(requests.get('marc-bottom.webp'),1,'ready garments cannot be reloaded');
    assert.equal(requests.get('claire-bottom.webp'),1,'retrying Marc cannot touch failed Claire records');
    assert.equal(bottom.map,readyBottom);assert.equal(readyDisposed,0);
    assert.equal(face.map.userData.file,'marc-face-color.webp');assert.equal(body.map,face.map);
    assert.equal(body.normalMap,face.normalMap);assert.equal(face.normalMap.userData.file,'marc-face-surface.webp');
    assert.equal(hair.map.userData.file,'marc-hair.webp');assert.equal(top.map.userData.file,'marc-top.webp');
    assert([...disposed.values()].every(count=>count===1),'unused failed placeholders are released exactly once');
    const readyCalls=[...requests];await surfaces.prepareCharacterSurfaces('marc',{retryFailed:true});assert.deepEqual([...requests],readyCalls);
    const all=await surfaces.prepareCharacterSurfaces();assert.equal(all.loaded,9);assert.equal(all.failed.length,1,'unselected failed state remains available for its own retry');
    const claire=await surfaces.prepareCharacterSurfaces('claire',{retryFailed:true});assert.equal(claire.loaded,5);assert.deepEqual(claire.failed,[]);
    assert.equal(requests.get('claire-bottom.webp'),2);assert.equal(requests.get('claire-face-color.webp'),1);
    assert.equal(requests.get('claire-face-surface.webp'),1);assert.equal(requests.get('claire-hair.webp'),1);assert.equal(requests.get('claire-top.webp'),1);
    assert.equal(readyDisposed,0);assert.equal(loaded.filter(item=>item.disposed).length,1,'only the unusable partial face download was discarded besides placeholders');
  }finally{
    THREE.TextureLoader.prototype.loadAsync=originalLoader;
    if(originalDocument===undefined)delete globalThis.document;else globalThis.document=originalDocument;
  }
});
