// Pure shared validation; safe for the menu and synchronous Node identity reads.
export function validateCharacterRenderProfile(value){
 const bad=()=>{throw new TypeError('Invalid character render profile');};
 if(!value||typeof value!=='object'||Array.isArray(value)||value.schema!==1)bad();
 const keys=['schema','id','mode','characterIds','textureKinds','textureSize'];
 if(Object.keys(value).length!==keys.length||keys.some(key=>!Object.prototype.hasOwnProperty.call(value,key)))bad();
 if(typeof value.id!=='string'||!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value.id)||!['toon','standard','pixel'].includes(value.mode))bad();
 if(!Array.isArray(value.characterIds)||value.characterIds.length!==2||value.characterIds[0]!=='marc'||value.characterIds[1]!=='claire')bad();
 if(!Array.isArray(value.textureKinds)||new Set(value.textureKinds).size!==value.textureKinds.length||value.textureKinds.some(kind=>typeof kind!=='string'||!/^[a-z]+(?:-[a-z]+)*$/.test(kind)))bad();
 if(!Number.isInteger(value.textureSize)||value.textureSize<2||value.textureSize>4096||(value.textureSize&(value.textureSize-1))!==0)bad();
 // Zero external atlases are a property of this exact vertex-colour model,
 // never evidence that a failed legacy texture download was successful.
 if(value.mode==='pixel'){
  if(value.id!=='pixel14-voxel-v1'||value.textureKinds.length!==0||value.textureSize!==2)bad();
 }else if(!value.textureKinds.length||value.id==='pixel14-voxel-v1')bad();
 return value;
}
