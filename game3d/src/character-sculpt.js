import sculpture from './data/human-sculpt.json' with {type:'json'};
import {validateAuthoredEyeScale} from './render-optics-contract.js';

// Offline Blender exports alter render vertices only. Bone transforms, socket
// positions, weights and all physical link data remain owned by the game rig.
// The opt-out is exclusively for the CPU authoring snapshot of the immutable
// pre-sculpt topology. Neither the welcome nor gameplay sets this variable.
export function applyCharacterSculpt(geometry,character,part){
  if(globalThis.__TRAPEZE_SCULPT_DISABLED__===true)return geometry;
  const patch=sculpture.characters?.[character]?.[part];
  if(!patch){
    if(sculpture.browserOmittedParts?.includes(part))throw Error(`Retired ${part} sculpt is CPU authoring only`);
    return geometry;
  }
  if(sculpture.schema!==1&&!(sculpture.schema===2&&sculpture.morphDeltaEncoding==='common-addend-plus-residual-one-f32-v1'))throw Error('Unsupported sculpt encoding');
  if(geometry.attributes.position.count!==patch.vertexCount)throw Error(`Sculpt topology mismatch: ${character}/${part}`);
  const add=(attribute,delta)=>{
    if(!delta?.length)return;
    if(!attribute||delta.length%4)throw Error(`Invalid sculpt attribute: ${character}/${part}`);
    for(let offset=0;offset<delta.length;offset+=4){
      const i=delta[offset];
      if(!Number.isInteger(i)||i<0||i>=attribute.count)throw Error('Invalid sculpt vertex');
      attribute.setXYZ(i,attribute.getX(i)+delta[offset+1],attribute.getY(i)+delta[offset+2],attribute.getZ(i)+delta[offset+3]);
    }
    attribute.needsUpdate=true;
  };
  // Schema 2 merges sorted sparse streams without a temporary per-vertex map.
  // One Float64 common+residual sum precedes the one Float32 attribute write.
  // Applying two separate deltas would round twice and is deliberately avoided.
  const addCombined=(attribute,common=[],residual=[])=>{
    if(!attribute)throw Error('Missing factorized morph attribute');
    for(const delta of [common,residual]){
      if(delta.length%4)throw Error('Invalid factorized sculpt array');let previous=-1;
      for(let i=0;i<delta.length;i+=4){const index=delta[i];if(!Number.isInteger(index)||index<=previous||index>=attribute.count)throw Error('Factorized sculpt indices must be strictly increasing');previous=index;}
    }
    let i=0,j=0;
    while(i<common.length||j<residual.length){
      const a=i<common.length?common[i]:Infinity,b=j<residual.length?residual[j]:Infinity,index=Math.min(a,b),shared=a===index,extra=b===index;
      attribute.setXYZ(index,
        attribute.getX(index)+((shared?common[i+1]:0)+(extra?residual[j+1]:0)),
        attribute.getY(index)+((shared?common[i+2]:0)+(extra?residual[j+2]:0)),
        attribute.getZ(index)+((shared?common[i+3]:0)+(extra?residual[j+3]:0)));
      if(shared)i+=4;if(extra)j+=4;
    }
    attribute.needsUpdate=true;
  };
  // The native chest's reference snapshot already includes the authored
  // head/neck normal weld. Seed that small field before transporting its
  // sculpt normals; geometryFor() initially supplies area-weighted normals.
  if(patch.normalReference){
    const normal=geometry.attributes.normal;
    for(let offset=0;offset<patch.normalReference.length;offset+=4){
      const [i,x,y,z]=patch.normalReference.slice(offset,offset+4);
      if(!Number.isInteger(i)||i<0||i>=normal.count)throw Error('Invalid sculpt reference normal');
      normal.setXYZ(i,x,y,z);
    }
    normal.needsUpdate=true;
  }
  add(geometry.attributes.position,patch.positionDelta);
  add(geometry.attributes.normal,patch.normalDelta);
  for(const change of patch.morphPositionDelta||[]){
    if(sculpture.schema===2)addCombined(geometry.morphAttributes.position?.[change.index],patch.morphPositionCommonDelta??patch.positionDelta,change.delta);
    else add(geometry.morphAttributes.position?.[change.index],change.delta);
  }
  for(const change of patch.morphNormalDelta||[]){
    if(sculpture.schema===2)addCombined(geometry.morphAttributes.normal?.[change.index],patch.morphNormalCommonDelta??patch.normalDelta,change.delta);
    else add(geometry.morphAttributes.normal?.[change.index],change.delta);
  }
  if(patch.renderOptics){
    const eyeScale=validateAuthoredEyeScale(patch.renderOptics.eyeScale);
    geometry.userData.renderOptics={eyeScale};
  }
  if(patch.landmarks)geometry.userData.landmarks={...geometry.userData.landmarks,...structuredClone(patch.landmarks)};
  geometry.computeBoundingBox();geometry.computeBoundingSphere();
  geometry.userData.sculpt={schema:sculpture.schema,part,sourceSHA256:sculpture.sources?.[character]?.blendSHA256||sculpture.source?.blendSHA256||sculpture.source?.sha256||null,baseGeometrySHA256:patch.baseGeometrySHA256};
  return geometry;
}
