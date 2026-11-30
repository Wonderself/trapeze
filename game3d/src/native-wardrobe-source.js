// Runtime keeps the bind definition and complete authored actors only. The
// historical mesh is installed explicitly by Node authoring tools; no archive
// path or import is reachable from the browser dependency graph.
import wardrobeBind from './data/native-wardrobe-bind.json' with {type:'json'};
import authoredHumans from './data/human-sport.json' with {type:'json'};

let authoringLegacy=null;
const same=(a,b)=>{
  if(a===b)return true;
  if(!a||!b||typeof a!=='object'||typeof b!=='object'||Array.isArray(a)!==Array.isArray(b))return false;
  const keys=Object.keys(a);return keys.length===Object.keys(b).length&&keys.every(key=>Object.hasOwn(b,key)&&same(a[key],b[key]));
};
function validatePalette(pack){
  if(pack?.schema!==1||![19,21].includes(pack.bones?.length)||!same(pack.bones.slice(0,19),wardrobeBind.bones))throw Error('Authored human bind palette mismatch');
  if(pack.bones.length===21&&!same(pack.bones.slice(19),['forearmProximalNegative','forearmProximalPositive']))throw Error('Authored human proximal palette mismatch');
  for(const [character,actor]of Object.entries(pack.characters||{})){
    if(pack.bones.length===21?actor.renderRigVersion!==21:actor.renderRigVersion!==undefined&&actor.renderRigVersion!==19)throw Error('Authored human render rig version mismatch: '+character);
    if(!same(actor.bindArms,wardrobeBind.characters[character]?.bindArms))throw Error('Authored human bind frame mismatch: '+character);
  }
}
validatePalette(authoredHumans);

export async function prepareCharacterGeometry(character){
  if(!['marc','claire'].includes(character))throw Error('Unknown selected actor');
  await authoredHumans.__prepareCharacter?.(character);
  validatePalette(authoredHumans);
  if(!authoredHumans.characters?.[character])throw Error('Selected authored geometry unavailable');
}

// This small injection seam contains no historical geometry. Callers receive
// a restore function, so a CPU authoring reference cannot leak into later work.
export function setAuthoringLegacyWardrobe(pack){
  validatePalette(pack);
  if(pack.bones.length!==19)throw Error('Historical authoring source must retain nineteen entries');
  const previous=authoringLegacy;authoringLegacy=pack;let installed=true;
  return()=>{if(installed){authoringLegacy=previous;installed=false;}};
}

export function resolveWardrobeSource(character){
  if(globalThis.__TRAPEZE_FULL_HUMAN_DISABLED__===true){
    if(!authoringLegacy)throw Error('Legacy human authoring requires explicit source installation by the Node authoring helper');
    const source=authoringLegacy.characters?.[character];
    if(!source)throw Error('Legacy authoring actor is missing: '+character);
    return{source,authored:null,kind:'historical-native-authoring-reference'};
  }
  const source=authoredHumans.characters?.[character];
  if(!source)throw Error('Complete authored human is missing: '+character);
  return{source,authored:source,kind:authoredHumans.kind};
}
export {wardrobeBind};
