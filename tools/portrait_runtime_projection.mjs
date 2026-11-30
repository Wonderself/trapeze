// Authoring/publication-only. The welcome imports only the generated JSON.
const actors=['marc','claire'],hash=/^[a-f0-9]{64}$/;
function requireValue(condition,message){if(!condition)throw new TypeError('Portrait runtime projection: '+message);}
export function projectPortraitRuntime(full){
 requireValue(full?.version===1&&full.kind==='offline-rendered-game-model-stills','unsupported full provenance record');
 requireValue(full.portraits&&Object.keys(full.portraits).sort().join(',')===[...actors].sort().join(','),'exact Marc/Claire actor records required');
 const portraits={};
 for(const actor of actors){
  const record=full.portraits[actor];
  requireValue(record?.character===actor&&record.source==='game-model-still',actor+' identity/character mismatch');
  requireValue(typeof record.identityHash==='string'&&hash.test(record.identityHash),actor+' identityHash must be SHA256');
  requireValue(Array.isArray(record.variants)&&record.variants.length===2,actor+' requires exactly two variants');
  requireValue(record.variants.every(v=>Number.isInteger(v?.width))&&record.variants.map(v=>v.width).join(',')==='320,640',actor+' widths must be ordered 320,640');
  const variants=record.variants.map(variant=>{
   requireValue(variant.file===`${actor}-${variant.width}.webp`,actor+' variant file/width mismatch');
   requireValue(variant.height===variant.width*5/4&&Number.isInteger(variant.bytes)&&variant.bytes>0,actor+' invalid full variant dimensions/bytes');
   requireValue(typeof variant.sha256==='string'&&hash.test(variant.sha256),actor+' variant sha256 must be SHA256');
   return{file:variant.file,width:variant.width,sha256:variant.sha256};
  });
  portraits[actor]={identityHash:record.identityHash,variants};
 }
 requireValue(portraits.marc.identityHash!==portraits.claire.identityHash,'actor identities must differ');
 return{portraits};
}
export const serializePortraitRuntime=full=>JSON.stringify(projectPortraitRuntime(full))+'\n';
