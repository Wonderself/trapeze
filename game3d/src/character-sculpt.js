import sculpture from './data/human-sculpt.json' with {type:'json'};

// Offline Blender exports alter render vertices only. Bone transforms, socket
// positions, weights and all physical link data remain owned by the game rig.
// The opt-out is exclusively for the CPU authoring snapshot of the immutable
// pre-sculpt topology. Neither the welcome nor gameplay sets this variable.
export function applyCharacterSculpt(geometry,character,part){
  if(globalThis.__TRAPEZE_SCULPT_DISABLED__===true)return geometry;
  const patch=sculpture.characters?.[character]?.[part];
  if(!patch)return geometry;
  if(sculpture.schema!==1||geometry.attributes.position.count!==patch.vertexCount)throw Error(`Sculpt topology mismatch: ${character}/${part}`);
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
  for(const change of patch.morphPositionDelta||[])add(geometry.morphAttributes.position?.[change.index],change.delta);
  for(const change of patch.morphNormalDelta||[])add(geometry.morphAttributes.normal?.[change.index],change.delta);
  if(patch.landmarks)geometry.userData.landmarks={...geometry.userData.landmarks,...structuredClone(patch.landmarks)};
  geometry.computeBoundingBox();geometry.computeBoundingSphere();
  geometry.userData.sculpt={schema:1,part,sourceSHA256:sculpture.source?.blendSHA256||sculpture.source?.sha256||null,baseGeometrySHA256:patch.baseGeometrySHA256};
  return geometry;
}
