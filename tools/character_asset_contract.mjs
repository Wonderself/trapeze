import assert from 'node:assert/strict';
import {CHARACTER_RENDER_MODE,CHARACTER_TEXTURE_KINDS,expectedCharacterTextureCount,requiredCharacterTextureFiles} from '../game3d/src/character-render-profile.js';
export {CHARACTER_RENDER_MODE,CHARACTER_TEXTURE_KINDS,expectedCharacterTextureCount,requiredCharacterTextureFiles};
// The only historical count exceptions remain explicit; an unknown build uses
// the current product profile, never guessed compatibility from observed maps.
export const captureCharacterTextureCount=({legacyAssets=false,eagerAssets=false,character}={})=>legacyAssets?6:eagerAssets?10:expectedCharacterTextureCount(character);
const fileOf=path=>new URL(path,'http://asset-contract.invalid/').pathname.split('/').pop();
export function verifyCharacterTextureRequests(resources,{characters}={}){
 const allowed=new Set(requiredCharacterTextureFiles(characters)),seen=new Set();
 for(const row of resources||[]){const url=typeof row==='string'?row:row.url;if(!url)continue;const path=new URL(url,'http://asset-contract.invalid/').pathname;if(!/\/textures\/characters\/[^/]+\.(?:webp|png|jpe?g|avif|ktx2?)$/i.test(path))continue;const file=fileOf(path);assert(allowed.has(file),`inactive character atlas requested: ${file}`);seen.add(file);}
 return [...seen].sort();
}
export function verifyRuntimeCharacterAssets(runtime,character){
 const expected=requiredCharacterTextureFiles(character),paths=runtime.paths;
 assert.equal(runtime.characterTextures,'ready','chosen actor textures are not ready');
 assert.equal(runtime.textureCount,expectedCharacterTextureCount(character),'readiness count differs from the active render profile');
 assert.equal(paths.length,expected.length,'chosen actor attached the wrong number of file maps');
 assert.deepEqual(paths.map(fileOf).sort(),expected.slice().sort(),'chosen actor attached missing/foreign/obsolete file maps');
 const versions=new Set(paths.map(p=>new URL(p,'http://asset-contract.invalid/').searchParams.get('v')));
 assert.equal(versions.size,1);assert(/^[a-f0-9]{12}$/.test([...versions][0]||''),'runtime character maps lack their common build version');
 for(const p of paths)assert(runtime.dimensions[p]?.every(n=>n>1),`${p} is a fallback pixel instead of a decoded map`);
 const requiredKinds=['face','native-body-skin','native-hair','native-garment'];
 for(const kind of requiredKinds)assert(runtime.materials.some(m=>m.surfaceKind===kind),`actor has no observed ${kind} material`);
 for(const material of runtime.materials){if(!['face','native-body-skin','native-hair','native-garment','hair-strands','skin','fabric','hair','leather','metal'].includes(material.surfaceKind))continue;
  if(CHARACTER_RENDER_MODE==='toon'){assert.equal(material.type,'MeshToonMaterial',`${material.surfaceKind} is not a real toon material`);assert.equal(material.isMeshToonMaterial,true);assert.equal(material.normalMap,false,'toon skin/fabric retained a normal map');assert.equal(material.roughnessMap,false,'toon skin/fabric retained a roughness map');assert.equal(material.bumpMap,false,'toon skin/fabric retained a bump map');}
 }
 verifyCharacterTextureRequests(runtime.requestedCharacterURLs);
 return runtime;
}
