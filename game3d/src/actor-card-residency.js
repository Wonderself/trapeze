// GPU storage only: retain CPU images, Sources, actors, materials and geometry.
import activeRenderProfile from './character-render-profile.json' with {type:'json'};
import {validateCharacterRenderProfile} from './character-render-profile-contract.js';
import {compileRenderer} from './renderer-compile.js';
const object=value=>value!==null&&typeof value==='object';
function nodes(root,visit,skip=null){if(!root||root===skip)return;visit(root);for(const child of root.children||[])nodes(child,visit,skip);}
export function actorMaterialTextures(root,{skip=null}={}){
 const textures=new Set(),seen=new WeakSet();
 const uniform=value=>{if(!object(value)||seen.has(value))return;seen.add(value);if(value.isTexture){textures.add(value);return;}for(const child of Object.values(value))uniform(child);};
 const material=value=>{for(const m of Array.isArray(value)?value:value?[value]:[]){for(const v of Object.values(m))if(v?.isTexture)textures.add(v);uniform(m.uniforms);}};
 nodes(root,node=>{material(node.material);material(node.customDepthMaterial);material(node.customDistanceMaterial);material(node.overrideMaterial);for(const key of['environment','background'])if(node[key]?.isTexture)textures.add(node[key]);},skip);
 return textures;
}
// Preserve the old warmPlayer upload inventory exactly. The broader traversal
// above is for protection/ownership only, never for extra GPU initialization.
export function actorWarmTextures(root){const textures=new Set();nodes(root,node=>{for(const material of Array.isArray(node.material)?node.material:[node.material])if(material)for(const value of Object.values(material))if(value?.isTexture)textures.add(value);});return textures;}
function cardPart(texture,character,baseURI,parts){
 if(texture.isDataTexture||texture.isDataArrayTexture||texture.isData3DTexture||texture.isRenderTargetTexture||texture.isCubeTexture||texture.isVideoTexture)return null;
 const urls=[texture.userData?.sourceUrl,texture.image?.currentSrc,texture.image?.src].filter(value=>typeof value==='string'&&value.length);if(!urls.length)return null;
 let part=null;for(const text of urls){let url;try{url=new URL(text,baseURI);}catch{return null;}const found=parts.find(name=>{const expected=new URL(`./textures/characters/${character}-${name}.webp`,baseURI);return url.origin===expected.origin&&url.pathname===expected.pathname;});if(!found||part&&part!==found)return null;part=found;}return part;
}
function hasActorFileURL(texture,character,baseURI){
 const prefix=new URL(`./textures/characters/${character}-`,baseURI);
 return [texture.userData?.sourceUrl,texture.image?.currentSrc,texture.image?.src].some(text=>{if(typeof text!=='string')return false;try{const url=new URL(text,baseURI);return url.origin===prefix.origin&&url.pathname.startsWith(prefix.pathname)&&/\.(?:webp|png|jpe?g|avif|ktx2?)$/i.test(url.pathname);}catch{return false;}});
}
function identitySets(textures){const sources=new Set(),images=new Set();const image=value=>{if(!object(value)||images.has(value))return;images.add(value);if(Array.isArray(value))value.forEach(image);};for(const t of textures){if(object(t.source))sources.add(t.source);image(t.image);image(t.source?.data);}return{sources,images};}
export function actorVisibleInScene(actor,scene){
 let visible=false;nodes(actor,node=>{if(visible||!(node.isMesh||node.isPoints||node.isLine||node.isSprite))return;const materials=Array.isArray(node.material)?node.material:[node.material];if(materials.length&&materials.every(m=>m?.visible===false))return;for(let p=node;p;p=p.parent){if(p.visible===false)return;if(p===scene){visible=true;return;}}});return visible;
}
export function createActorCardResidency({scene,invalidateGPUWarmth,baseURI=globalThis.document?.baseURI||'http://actor-card.invalid/',renderProfile=activeRenderProfile}={}){
 const profile=validateCharacterRenderProfile(renderProfile),actorsInProfile=[...profile.characterIds],partsInProfile=[...profile.textureKinds],expectedCards=partsInProfile.length;
 const actors=new Map();
 function register(character,actor){if(!actorsInProfile.includes(character)||!actor)throw Error('Known actor identity required');const previous=actors.get(character);if(previous&&previous.actor!==actor)throw Error('Do not replace a retained actor identity');if(!previous)actors.set(character,{actor,resident:false});}
 // Pixel14 has no external card allocation. Its actual voxel buffers belong
 // to geometry residency; a zero-card batch must never invalidate GPU warmth.
 function markResident(character){const r=actors.get(character);if(!r)throw Error('Register actor before GPU warm');r.resident=expectedCards>0;}
 function evictInactive(selected){const reports=[];for(const[character,r]of actors){if(character===selected||!r.resident)continue;
  if(actorVisibleInScene(r.actor,scene)){reports.push({character,status:'PROTECTED_VISIBLE_IN_SCENE'});continue;}
  const all=actorMaterialTextures(r.actor),cards=new Map(),parts=new Map();let unexpected=false;for(const texture of all){const part=cardPart(texture,character,baseURI,partsInProfile);if(part){cards.set(texture,part);parts.set(part,(parts.get(part)||0)+1);}else if(hasActorFileURL(texture,character,baseURI))unexpected=true;}
  if(unexpected||cards.size!==expectedCards||parts.size!==expectedCards||[...parts.values()].some(n=>n!==1)){reports.push({character,status:'PROTECTED_NOT_EXACT_PROFILE_CARDS'});continue;}
  const outside=actorMaterialTextures(scene,{skip:r.actor});for(const[other,record]of actors)if(other!==character)for(const t of actorMaterialTextures(record.actor))outside.add(t);
  const ids=identitySets(outside);let shared=false;for(const t of cards.keys()){const own=identitySets([t]);if(outside.has(t)||[...own.sources].some(s=>ids.sources.has(s))||[...own.images].some(i=>ids.images.has(i))){shared=true;break;}}
  if(shared){reports.push({character,status:'PROTECTED_SHARED_TEXTURE_SOURCE_OR_IMAGE'});continue;}
  // Clear cached compile keys before the first disposal, including partial
  // failure. Three Texture.dispose leaves all CPU objects/images untouched.
  invalidateGPUWarmth(character);for(const texture of cards.keys())texture.dispose();r.resident=false;
  reports.push({character,status:'GPU_CARDS_DISPOSED',cards:expectedCards,parts:[...parts.keys()].sort()});
 }return reports;}
 return{register,markResident,evictInactive,inspect:()=>[...actors].map(([character,r])=>({character,resident:r.resident}))};
}
export function createSerializedActorWarmup({scene,renderer,camera,residency,secondaryResidency=null,warmFrame=async()=>{},now=()=>performance.now()}){
 let tail=Promise.resolve();const stores=secondaryResidency?[residency,secondaryResidency]:[residency];
 return function warm(actor,module,yieldControl,{character=actor?.userData?.char,isCurrent=()=>true}={}){
  // Register immediately, not only after activation. Cancelled and unattached
  // partially warmed actors must remain available to the next eviction.
  for(const store of stores)store.register(character,actor);
  const job=tail.then(async()=>{
   if(!isCurrent())return false;for(const store of stores)store.evictInactive(character);if(!isCurrent())return false;
   await module.prepareOpticalLOD(actor,{yieldControl});if(!isCurrent())return false;
   const textures=actorWarmTextures(actor);let slice=now();for(const store of stores)store.markResident(character);
   for(const texture of textures){if(!isCurrent())return false;renderer.initTexture(texture);if(now()-slice>6){await yieldControl();if(!isCurrent())return false;slice=now();}}
   if(!isCurrent())return false;
   if(await compileRenderer(renderer,actor,camera,scene,{isCurrent})===false)return false;
   // Full-frame uploads, shadow programs and postprocessing targets are also
   // part of warming. The callback must await its submitted GPU work before
   // this serialized lease can be released to the next actor.
   if(!isCurrent())return false;
   if(await warmFrame(actor,module,{character,isCurrent})===false)return false;
   return isCurrent();
  });
  // Even stale submitted shaders settle before a newer actor can upload. No
  // stale continuation can run after the newer serialized warm begins.
  tail=job.then(()=>undefined,()=>undefined);return job;
 };
}
