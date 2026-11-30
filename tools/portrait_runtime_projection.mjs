// Authoring/publication-only. Welcome imports only the generated small JSON.
const actors=['marc','claire'],hash=/^[a-f0-9]{64}$/;
function requireValue(condition,message){if(!condition)throw new TypeError('Portrait runtime projection: '+message);}
export function projectPortraitRuntime(full){
 const illustration=full?.version===2&&full.kind==='original-character-illustrations';
 const still=full?.version===1&&full.kind==='offline-rendered-game-model-stills';
 requireValue(illustration||still,'unsupported full provenance record');
 requireValue(full.portraits&&Object.keys(full.portraits).sort().join(',')===[...actors].sort().join(','),'exact Marc/Claire actor records required');
 if(illustration){
  requireValue(full.license?.kind==='original-generated-artwork'&&typeof full.license.termsURL==='string'&&full.license.termsURL.startsWith('https://'),'original-art license/terms required');
  requireValue(Array.isArray(full.history)&&full.history.length>0&&full.history.every(item=>typeof item.file==='string'&&hash.test(item.sha256)),'pinned previous provenance history required');
 }
 const portraits={};
 for(const actor of actors){
  const record=full.portraits[actor],source=illustration?'original-character-illustration':'game-model-still',identity=illustration?record?.artHash:record?.identityHash;
  requireValue(record?.character===actor&&record.source===source,actor+' identity/character mismatch');
  requireValue(typeof identity==='string'&&hash.test(identity),actor+' art/model identity must be SHA256');
  if(illustration){
   requireValue(!('identityHash'in record)&&!('identitySources'in record),actor+' illustration must not claim a source-model pixel identity');
   requireValue(typeof record.generation?.provider==='string'&&record.generation.provider.length>0&&typeof record.generation?.prompt==='string'&&record.generation.prompt.trim().length>0,actor+' exact generation provenance required');
   requireValue(typeof record.generation.createdAt==='string'&&Number.isFinite(Date.parse(record.generation.createdAt)),actor+' generation date required');
   requireValue(typeof record.sourceImage?.file==='string'&&hash.test(record.sourceImage.sha256)&&record.sourceImage.bytes>0,actor+' original source image must be pinned');
   requireValue(record.casting?.character===actor&&['10-12','about 10'].includes(record.casting.ageIntent)&&record.casting.hair==='blond'&&typeof record.casting.outfit==='string',actor+' child casting reference required');
  }
  requireValue(Array.isArray(record.variants)&&record.variants.length===2,actor+' requires exactly two variants');
  requireValue(record.variants.every(v=>Number.isInteger(v?.width))&&record.variants.map(v=>v.width).join(',')==='320,640',actor+' widths must be ordered 320,640');
  const variants=record.variants.map(variant=>{
   requireValue(variant.file===`${actor}-${variant.width}.webp`,actor+' variant file/width mismatch');
   requireValue(variant.height===variant.width*5/4&&Number.isInteger(variant.bytes)&&variant.bytes>0,actor+' invalid full variant dimensions/bytes');
   requireValue(typeof variant.sha256==='string'&&hash.test(variant.sha256),actor+' variant sha256 must be SHA256');
   return{file:variant.file,width:variant.width,sha256:variant.sha256};
  });
  portraits[actor]=illustration?{source,character:actor,artHash:identity,variants}:{identityHash:identity,variants};
 }
 const identityKey=illustration?'artHash':'identityHash';
 requireValue(portraits.marc[identityKey]!==portraits.claire[identityKey],'actor identities must differ');
 return illustration?{kind:full.kind,portraits}:{portraits};
}
export const serializePortraitRuntime=full=>JSON.stringify(projectPortraitRuntime(full))+'\n';
