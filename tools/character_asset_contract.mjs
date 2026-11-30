import assert from 'node:assert/strict';
import {CHARACTER_RENDER_MODE,CHARACTER_RENDER_PROFILE,CHARACTER_TEXTURE_KINDS,CHARACTER_TEXTURE_SIZE,expectedCharacterTextureCount,requiredCharacterTextureFiles} from '../game3d/src/character-render-profile.js';
export {CHARACTER_RENDER_MODE,CHARACTER_TEXTURE_KINDS,expectedCharacterTextureCount,requiredCharacterTextureFiles};
// The only historical count exceptions remain explicit; an unknown build uses
// the current product profile, never guessed compatibility from observed maps.
export const captureCharacterTextureCount=({legacyAssets=false,eagerAssets=false,character}={})=>legacyAssets?6:eagerAssets?10:expectedCharacterTextureCount(character);
const fileOf=path=>new URL(path,'http://asset-contract.invalid/').pathname.split('/').pop();
export function expectedCharacterMaterialType(kind){
 const role=['face','native-body-skin','skin'].includes(kind)?'skin':['native-hair','hair-strands','hair'].includes(kind)?'hair':['native-garment','fabric','leather','metal'].includes(kind)?'fabric':null;
 return role?CHARACTER_RENDER_PROFILE[role]:kind?.startsWith('eye-')?CHARACTER_RENDER_PROFILE.eyes[kind.slice(4)]:null;
}
export function verifyCharacterMaterial(material){
 const expected=expectedCharacterMaterialType(material.surfaceKind);if(!expected)return;
 assert(['MeshToonMaterial','MeshStandardMaterial','MeshPhongMaterial','MeshBasicMaterial'].includes(expected),'unknown declared character material type');
 assert.equal(material.type,expected,`${material.surfaceKind}: actual material differs from the active profile`);
 for(const type of ['MeshToonMaterial','MeshStandardMaterial','MeshPhongMaterial','MeshBasicMaterial','MeshPhysicalMaterial']){
  const flag='is'+type;
  assert.equal(typeof material[flag],'boolean',`${material.surfaceKind}: missing observed ${flag}`);
  assert.equal(material[flag],type===expected,`${material.surfaceKind}: contradictory ${flag} label`);
 }
 if(!material.surfaceKind.startsWith('eye-'))for(const slot of ['normalMap','roughnessMap','bumpMap'])assert.equal(material[slot],false,`${material.surfaceKind}: retired ${slot} retained`);
}
export function verifyCharacterTextureRequests(resources,{characters}={}){
 const allowed=new Set(requiredCharacterTextureFiles(characters)),seen=new Set();
 for(const row of resources||[]){const url=typeof row==='string'?row:row.url;if(!url)continue;const path=new URL(url,'http://asset-contract.invalid/').pathname;if(!/\/textures\/characters\/[^/]+\.(?:webp|png|jpe?g|avif|ktx2?)$/i.test(path))continue;const file=fileOf(path);assert(allowed.has(file),`inactive character atlas requested: ${file}`);seen.add(file);}
 return [...seen].sort();
}
export function verifyRuntimeFacePigmentation(runtime,character){
 if(CHARACTER_RENDER_MODE!=='standard')return runtime;
 const pigment=runtime.facePigmentation;
 assert(pigment&&typeof pigment==='object',`${character}: missing actual face pigmentation witness`);
 assert.equal(pigment.policy,'wholegame06-warm-neutral-neck-rgb8-v1','unknown face pigmentation policy');
 assert.equal(pigment.character,character,'face pigmentation belongs to another actor');
 assert.equal(pigment.arrayType,'Uint8Array');assert.equal(pigment.itemSize,3);
 assert.equal(pigment.normalized,true,'pigment metadata must declare normalized RGB8');
 assert.equal(pigment.attributeNormalized,true,'actual pigment attribute must be normalized');
 const count=pigment.positionCount;
 assert(Number.isSafeInteger(count)&&count>0,'invalid face position count');
 assert.equal(pigment.vertexCount,count,'pigment metadata vertex count differs from geometry');
 assert.equal(pigment.attributeCount,count,'actual color attribute count differs from positions');
 assert.equal(pigment.attributeByteLength,count*3,'actual RGB8 byte length differs from count');
 assert.equal(pigment.byteLength,pigment.attributeByteLength,'pigment metadata byte length differs from attribute');
 assert(pigment.attributeByteLength<=48*1024,'face pigmentation exceeds48KiB per actor');
 assert(/^[a-f0-9]{64}$/.test(pigment.sourceSHA256||''),'pigmentation has no exact source SHA256');
 assert.equal(pigment.sourceSHA256,pigment.sculptSourceSHA256,'pigmentation differs from actual sculpt source');
 const bytes=pigment.colorBytes;
 assert(Array.isArray(bytes)&&bytes.length===count*3,'missing actual RGB8 bytes');
 assert(bytes.every(value=>Number.isInteger(value)&&value>=0&&value<=255),'invalid RGB8 channel');
 // Independent policy envelope: rounded255*(1-[.04,.04+.025+.145,.06+.035+.105]).
 // These are coefficient bounds, not values sampled from an accepted image.
 const minimumChannels=[245,201,204];
 assert(bytes.every((value,index)=>value>=minimumChannels[index%3]),'RGB8 pigment exceeds the bounded warm multiplier envelope');
 const protectedIds=pigment.protectedVertexIds;
 assert(Array.isArray(protectedIds)&&protectedIds.length>100,'actual protected neck/back witness is too small');
 assert.equal(new Set(protectedIds).size,protectedIds.length,'duplicate protected vertex IDs');
 for(const id of protectedIds){assert(Number.isInteger(id)&&id>=0&&id<count,'protected vertex is outside the actual head');assert.deepEqual(bytes.slice(id*3,id*3+3),[255,255,255],'protected neck/back pigment is not neutral');}
 let changed=0;for(let i=0;i<bytes.length;i+=3)if(bytes[i]!==255||bytes[i+1]!==255||bytes[i+2]!==255)changed++;
 assert(changed>100,'face pigmentation has no meaningful colored region');
 assert.equal(pigment.changedVertices,changed,'claimed colored vertices differ from actual bytes');
 assert(Array.isArray(runtime.materials),'missing actual face/body material observations');
 const faces=runtime.materials.filter(m=>m.surfaceKind==='face'),bodies=runtime.materials.filter(m=>m.surfaceKind==='native-body-skin');
 assert(faces.length&&bodies.length,'missing actual face or body material');
 for(const face of faces)assert.equal(face.vertexColors,true,'face material does not consume actual pigment colors');
 for(const body of bodies)assert.equal(body.vertexColors,false,'body skin must stay neutral without face vertex pigment');
 return runtime;
}
export function verifyRuntimeFaceSurface(runtime,character){
 if(CHARACTER_RENDER_MODE!=='standard')return runtime;
 const surface=runtime.skinSurfaceResponse,pigment=runtime.facePigmentation;
 assert(surface&&typeof surface==='object',`${character}: missing actual regional roughness witness`);
 assert.equal(surface.policy,'wholegame06-regional-roughness-r8-v1');assert.equal(surface.character,character);
 assert.equal(surface.attribute,'skinRoughness');assert.equal(surface.storage,'Uint8 R, PBR roughness');assert.equal(surface.baseRoughness,.70);
 assert.equal(surface.arrayType,'Uint8Array');assert.equal(surface.itemSize,1);assert.equal(surface.normalized,true);assert.equal(surface.attributeNormalized,true);
 const count=surface.positionCount;assert(Number.isSafeInteger(count)&&count>0);assert.equal(count,pigment.positionCount);
 for(const key of ['vertexCount','attributeCount','attributeByteLength','byteLength'])assert.equal(surface[key],count,`R8 ${key} differs from actual position count`);
 assert(count<=5120,'regional roughness exceeds5KiB per actor');
 assert(/^[a-f0-9]{64}$/.test(surface.sourceSHA256||''));assert.equal(surface.sourceSHA256,surface.sculptSourceSHA256);assert.equal(surface.sourceSHA256,pigment.sourceSHA256);
 const bytes=surface.roughnessBytes;assert(Array.isArray(bytes)&&bytes.length===count,'missing actual R8 bytes');
 assert(bytes.every(value=>Number.isInteger(value)&&value>=138&&value<=209),'R8 outside the accepted .54–.82 response');
 assert.deepEqual(surface.protectedVertexIds,pigment.protectedVertexIds,'roughness protection differs from the actual neck/back geometry');
 for(const id of surface.protectedVertexIds)assert.equal(bytes[id],179,'protected neck/back roughness must be exactly neutral179');
 const changed=bytes.filter(value=>value!==179).length;assert(changed>100,'regional roughness is a constant fallback');assert.equal(surface.changedVertices,changed);
 const faces=runtime.materials.filter(m=>m.surfaceKind==='face'),bodies=runtime.materials.filter(m=>m.surfaceKind==='native-body-skin');assert(faces.length&&bodies.length);
 for(const face of faces){
  assert.equal(face.roughness,.70);assert.equal(face.skinSurfaceResponse?.policy,surface.policy);assert.equal(face.skinSurfaceResponse?.attribute,'skinRoughness');
  assert.equal(face.skinSurfaceCompiled?.policy,surface.policy);assert.equal(face.skinSurfaceCompiled?.attribute,'skinRoughness');
  assert.equal(face.skinSurfaceCompiled?.afterRoughnessMap,true);assert.equal(face.skinSurfaceCompiled?.normalShaderUnchanged,true);
  assert.deepEqual(face.skinRoughnessAttribute,{arrayType:'Uint8Array',itemSize:1,normalized:true,count,byteLength:count});
 }
 for(const body of bodies){assert.equal(body.roughness,.70);assert.equal(body.skinSurfaceResponse,null,'body acquired a face-only roughness hook');assert.equal(body.skinSurfaceCompiled,null);assert.equal(body.skinRoughnessAttribute,null,'body acquired a head-only attribute');}
 return runtime;
}
export function verifyRuntimeCharacterAssets(runtime,character){
 const expected=requiredCharacterTextureFiles(character),paths=runtime.paths;
 assert.equal(runtime.characterTextures,'ready','chosen actor textures are not ready');
 assert.equal(runtime.textureCount,expectedCharacterTextureCount(character),'readiness count differs from the active render profile');
 assert.equal(paths.length,expected.length,'chosen actor attached the wrong number of file maps');
 assert.deepEqual(paths.map(fileOf).sort(),expected.slice().sort(),'chosen actor attached missing/foreign/obsolete file maps');
 const versions=new Set(paths.map(p=>new URL(p,'http://asset-contract.invalid/').searchParams.get('v')));
 assert.equal(versions.size,1);assert(/^[a-f0-9]{12}$/.test([...versions][0]||''),'runtime character maps lack their common build version');
 for(const p of paths)assert.deepEqual(runtime.dimensions[p],[CHARACTER_TEXTURE_SIZE,CHARACTER_TEXTURE_SIZE],`${p} differs from the active character texture dimensions`);
 const requiredKinds=['face','native-body-skin','native-hair','native-garment'];
 for(const kind of requiredKinds)assert(runtime.materials.some(m=>m.surfaceKind===kind),`actor has no observed ${kind} material`);
 for(const material of runtime.materials)verifyCharacterMaterial(material);
 verifyRuntimeFacePigmentation(runtime,character);
 verifyRuntimeFaceSurface(runtime,character);
 verifyCharacterTextureRequests(runtime.requestedCharacterURLs);
 return runtime;
}
