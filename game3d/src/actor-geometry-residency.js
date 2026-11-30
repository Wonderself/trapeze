import {actorVisibleInScene} from './actor-card-residency.js';

const CHARACTERS=['marc','claire'];
function visit(root,callback,skip=null){if(!root||root===skip)return;callback(root);for(const child of root.children||[])visit(child,callback,skip);}
function geometries(root,{skip=null}={}){const set=new Set();visit(root,node=>{if(node.geometry?.isBufferGeometry)set.add(node.geometry);},skip);return set;}
// r160 WebGLAttributes owns a VBO by BufferAttribute identity, or by the
// InterleavedBuffer data object. Index and morph attributes share that rule.
function bufferOwners(geometry){
 const owners=new Set(),add=attribute=>{if(attribute)owners.add(attribute.isInterleavedBufferAttribute?attribute.data:attribute);};
 for(const attribute of Object.values(geometry.attributes))add(attribute);
 add(geometry.index);for(const attributes of Object.values(geometry.morphAttributes))for(const attribute of attributes)add(attribute);
 return owners;
}
// Request release of inactive GPU uploads only. Three keeps all CPU arrays,
// morph sources, objects and bounds; the renderer recreates their uploads on
// the next frame. The accepted TOP's custom normal state must never be disposed.
export function createActorGeometryResidency({scene,invalidateGPUWarmth}={}){
 if(!scene?.isScene||typeof invalidateGPUWarmth!=='function')throw Error('Scene and GPU warmth invalidator required');
 const actors=new Map();
 function register(character,actor){
  if(!CHARACTERS.includes(character)||!actor)throw Error('Known actor identity required');
  const previous=actors.get(character);if(previous&&previous.actor!==actor)throw Error('Do not replace a retained actor identity');
  if(!previous)actors.set(character,{actor,resident:false,evictions:0});
 }
 function markResident(character){const record=actors.get(character);if(!record)throw Error('Register actor before GPU warm');record.resident=true;}
 function evictInactive(selected){
  if(!CHARACTERS.includes(selected)||!actors.has(selected))throw Error('Register selected actor before GPU eviction');
  const reports=[];
  for(const[character,record]of actors){
   if(character===selected||!record.resident)continue;
   if(actorVisibleInScene(record.actor,scene)){reports.push({character,status:'PROTECTED_VISIBLE_IN_SCENE'});continue;}
   const own=geometries(record.actor),protectedGeometry=geometries(scene,{skip:record.actor});
   // Protect the selected actor even before it is attached, and any other known
   // retained owner. Unknown scene owners are protected by the traversal above.
   for(const[other,r]of actors)if(other!==character)for(const geometry of geometries(r.actor))protectedGeometry.add(geometry);
   for(const geometry of own)if(geometry.attributes.posedNormal)protectedGeometry.add(geometry);
   const protectedBuffers=new Set();for(const geometry of protectedGeometry)for(const owner of bufferOwners(geometry))protectedBuffers.add(owner);
   const eligible=[],protectedCounts={posedNormal:0,sharedGeometry:0,sharedBuffer:0};
   for(const geometry of own){
    if(geometry.attributes.posedNormal){protectedCounts.posedNormal++;continue;}
    if(protectedGeometry.has(geometry)){protectedCounts.sharedGeometry++;continue;}
    if([...bufferOwners(geometry)].some(owner=>protectedBuffers.has(owner))){protectedCounts.sharedBuffer++;continue;}
    eligible.push(geometry);
   }
   if(!eligible.length){reports.push({character,status:'NO_PRIVATE_ELIGIBLE_GEOMETRIES',disposalRequests:0,protected:protectedCounts});continue;}
   // Serialized warmup calls this between actor renders and invalidates the old
   // compile key before disposal. Never render this actor again in the same
   // renderer frame; ordinary A -> B -> A prepares/renders B in between.
   invalidateGPUWarmth(character);
   for(const geometry of eligible)geometry.dispose();
   record.resident=false;record.evictions++;
   reports.push({character,status:'GPU_GEOMETRY_DISPOSAL_REQUESTED',disposalRequests:eligible.length,morphGeometryRequests:eligible.filter(g=>Object.values(g.morphAttributes).some(attributes=>attributes.length)).length,protected:protectedCounts});
  }
  return reports;
 }
 return{register,markResident,evictInactive,inspect:()=>[...actors].map(([character,r])=>({character,resident:r.resident,evictions:r.evictions}))};
}
