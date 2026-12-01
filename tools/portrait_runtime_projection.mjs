// Authoring/publication-only. Welcome imports only the generated small JSON.
const LEGACY_PORTRAIT_SCENE_SOURCES=Object.freeze(['main.js','scene.js','environment-profiles.js','environment-assets.json','environment-biomes.js','environment-water.js','environment-radiance.js','coastal-reflection.js','environment-resources.js'].map(file=>'game3d/src/'+file));
export const FESTIVAL_PORTRAIT_SCENE_SOURCES=Object.freeze([...LEGACY_PORTRAIT_SCENE_SOURCES,...['festival-celebration.js','festival-landmarks.js','helper-animal-guide.js','helper-animal-policy.js'].map(file=>'game3d/src/'+file)]);
export const PORTRAIT_SCENE_SOURCE_PROFILE='swift13-surface-profile-v1';
export const PORTRAIT_SCENE_SOURCES=Object.freeze([...FESTIVAL_PORTRAIT_SCENE_SOURCES,'game3d/src/environment-surface-profile.js']);
const actors=['marc','claire'],hash=/^[a-f0-9]{64}$/;
function requireValue(condition,message){if(!condition)throw new TypeError('Portrait runtime projection: '+message);}
export function projectPortraitRuntime(full){
 const illustration=full?.version===2&&full.kind==='original-character-illustrations';
 const native=full?.version===3&&full.kind==='offline-game-renderer-portraits';
 const still=full?.version===1&&full.kind==='offline-rendered-game-model-stills';
 requireValue(illustration||still||native,'unsupported full provenance record');
 requireValue(full.portraits&&Object.keys(full.portraits).sort().join(',')===[...actors].sort().join(','),'exact Marc/Claire actor records required');
 if(native){
  requireValue(full.license?.kind==='rendered-project-artwork'&&full.license.modelAssets==='CC0-1.0'&&typeof full.license.note==='string','rendered artwork and source-model rights required');
  requireValue(Array.isArray(full.history)&&full.history.length>0&&full.history.every(item=>typeof item.file==='string'&&hash.test(item.sha256)),'pinned previous provenance history required');
 }
 if(illustration){
  requireValue(full.license?.kind==='original-generated-artwork'&&typeof full.license.termsURL==='string'&&full.license.termsURL.startsWith('https://'),'original-art license/terms required');
  requireValue(Array.isArray(full.history)&&full.history.length>0&&full.history.every(item=>typeof item.file==='string'&&hash.test(item.sha256)),'pinned previous provenance history required');
 }
 const portraits={};
 for(const actor of actors){
  const record=full.portraits[actor],source=native?'native-game-model-still':illustration?'original-character-illustration':'game-model-still',identity=native?record?.modelIdentityHash:illustration?record?.artHash:record?.identityHash;
  requireValue(record?.character===actor&&record.source===source,actor+' identity/character mismatch');
  requireValue(typeof identity==='string'&&hash.test(identity),actor+' art/model identity must be SHA256');
  if(illustration){
   requireValue(!('identityHash'in record)&&!('identitySources'in record),actor+' illustration must not claim a source-model pixel identity');
   requireValue(typeof record.generation?.provider==='string'&&record.generation.provider.length>0&&typeof record.generation?.prompt==='string'&&record.generation.prompt.trim().length>0,actor+' exact generation provenance required');
   requireValue(typeof record.generation.createdAt==='string'&&Number.isFinite(Date.parse(record.generation.createdAt)),actor+' generation date required');
   requireValue(typeof record.sourceImage?.file==='string'&&hash.test(record.sourceImage.sha256)&&record.sourceImage.bytes>0,actor+' original source image must be pinned');
   requireValue(record.casting?.character===actor&&['10-12','about 10'].includes(record.casting.ageIntent)&&record.casting.hair==='blond'&&typeof record.casting.outfit==='string',actor+' child casting reference required');
  }
  if(native){
   const capture=record.capture,sourceImage=record.sourceImage,finiteArray=(value,size)=>Array.isArray(value)&&value.length===size&&value.every(Number.isFinite);
   requireValue(!('artHash'in record)&&!('generation'in record),actor+' native still cannot claim generated-illustration provenance');
   requireValue(hash.test(record.renderHash||'')&&record.renderHash!==identity,actor+' independent render hash required');
   requireValue(record.identitySources&&Object.keys(record.identitySources).length>0&&Object.values(record.identitySources).every(value=>hash.test(value)),actor+' model source table required');
   requireValue(typeof sourceImage?.file==='string'&&hash.test(sourceImage.sha256)&&Number.isInteger(sourceImage.bytes)&&sourceImage.bytes>0&&sourceImage.width===640&&sourceImage.height===800,actor+' actual full-resolution PNG source required');
   requireValue(capture?.kind==='actual-game-frame'&&capture.renderer==='existing-game-renderer'&&capture.sameHero===true&&capture.sameRenderer===true&&capture.contexts===1,actor+' actual existing renderer/hero capture required');
   requireValue(capture.scene==='marina',actor+' actual Marina capture scene required');
   const currentFamily=sourceImage.file.startsWith('art/characters/swift-13/');
   if(currentFamily)requireValue(capture.sceneSourceProfile===PORTRAIT_SCENE_SOURCE_PROFILE,actor+' current Swift13 scene source profile required');
   if(capture.sceneSourceProfile!==undefined)requireValue(capture.sceneSourceProfile===PORTRAIT_SCENE_SOURCE_PROFILE,actor+' unsupported scene source profile');
   const sceneSources=capture.sceneSourceProfile===PORTRAIT_SCENE_SOURCE_PROFILE?PORTRAIT_SCENE_SOURCES:Object.hasOwn(record.identitySources,'src/festival-character-style.js')?FESTIVAL_PORTRAIT_SCENE_SOURCES:LEGACY_PORTRAIT_SCENE_SOURCES;
   requireValue(capture.sourceHashes&&Object.keys(capture.sourceHashes).sort().join(',')===[...sceneSources].sort().join(',')&&sceneSources.every(file=>typeof capture.sourceHashes[file]==='string'&&hash.test(capture.sourceHashes[file])),actor+' exact complete scene/light source hashes required');
   requireValue(/^[a-f0-9]{12}$/.test(capture.sourceBuildId||'')&&hash.test(capture.sourceBundleSHA256||''),actor+' source build/bundle capture required');
   requireValue(finiteArray(capture.camera?.position,3)&&finiteArray(capture.camera?.quaternion,4)&&Number.isFinite(capture.camera.fov)&&capture.camera.fov>0&&capture.camera.fov<90,actor+' captured actual camera required');
  }
  requireValue(Array.isArray(record.variants)&&record.variants.length===2,actor+' requires exactly two variants');
  requireValue(record.variants.every(v=>Number.isInteger(v?.width))&&record.variants.map(v=>v.width).join(',')==='320,640',actor+' widths must be ordered 320,640');
  const variants=record.variants.map(variant=>{
   requireValue(variant.file===`${actor}-${variant.width}.webp`,actor+' variant file/width mismatch');
   requireValue(variant.height===variant.width*5/4&&Number.isInteger(variant.bytes)&&variant.bytes>0,actor+' invalid full variant dimensions/bytes');
   requireValue(typeof variant.sha256==='string'&&hash.test(variant.sha256),actor+' variant sha256 must be SHA256');
   return{file:variant.file,width:variant.width,sha256:variant.sha256};
  });
  portraits[actor]=native?{source,character:actor,renderHash:record.renderHash,modelIdentityHash:identity,variants}:illustration?{source,character:actor,artHash:identity,variants}:{identityHash:identity,variants};
 }
 const identityKey=native?'modelIdentityHash':illustration?'artHash':'identityHash';
 requireValue(portraits.marc[identityKey]!==portraits.claire[identityKey],'actor identities must differ');
 return illustration||native?{kind:full.kind,portraits}:{portraits};
}
export const serializePortraitRuntime=full=>JSON.stringify(projectPortraitRuntime(full))+'\n';

export const portraitRenderRecipe=record=>({character:record.character,source:record.source,modelIdentityHash:record.modelIdentityHash,sourceImage:record.sourceImage,capture:record.capture});
