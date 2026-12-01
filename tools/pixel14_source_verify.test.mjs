import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {validatePixelQualificationFlags,validatePinnedReferenceTools,validatePhysicalReferenceReport,verifyPixelRecipeConsumption,REFERENCE_CLI_SHA256,REFERENCE_REPLAY_SHA256} from './pixel14_source_verify.mjs';

const flags=['game3d/src/data/human-sport.json','game3d/src/data/human-sculpt.json','--require-casting','--require-source-files','--require-render-rig=21'];
test('Pixel14 retains all strict FULL21 casting and saved-source flags',()=>{
 assert.doesNotThrow(()=>validatePixelQualificationFlags(flags));
 for(let index=2;index<flags.length;index++)assert.throws(()=>validatePixelQualificationFlags(flags.filter((_,i)=>i!==index)));
 for(const extra of ['--require-render-rig=19','--prototype-active-head'])assert.throws(()=>validatePixelQualificationFlags([...flags,extra]));
 assert.throws(()=>validatePixelQualificationFlags(flags.slice(1)));
});
test('physical reference verifier and replay retain their original pinned bytes',()=>{
 const archive=readFileSync(new URL('./bright_human_full_reference_verify.mjs',import.meta.url)),replay=readFileSync(new URL('./replay_qualified_character_source.mjs',import.meta.url));
 const manifest={tools:{'tools/bright_human_full_verify.mjs':REFERENCE_CLI_SHA256,'tools/replay_qualified_character_source.mjs':REFERENCE_REPLAY_SHA256}};
 assert.doesNotThrow(()=>validatePinnedReferenceTools(archive,replay,manifest));
 assert.throws(()=>validatePinnedReferenceTools(Buffer.concat([archive,Buffer.from('\n')]),replay,manifest));
 assert.throws(()=>validatePinnedReferenceTools(archive,Buffer.concat([replay,Buffer.from('\n')]),manifest));
 const wrong=structuredClone(manifest);wrong.tools['tools/bright_human_full_verify.mjs']='0'.repeat(64);assert.throws(()=>validatePinnedReferenceTools(archive,replay,wrong));
 assert.throws(()=>validatePinnedReferenceTools(readFileSync(new URL('./bright_human_full_verify.mjs',import.meta.url)),replay,manifest),'A current wrapper is not the original reference verifier');
});
test('a retained physical reference cannot be diagnostic, incomplete or relabelled15',()=>{
 const report={status:'PASS',poseCases:16,qualificationFlags:{requiredRenderRig:'21',requireSourceFiles:true,requireCasting:true},verificationArgs:flags,sourceFilesValidated:[{},{}],freshFullDependencies:[{},{}],sourceReplay:{mode:'recorded-independent-blender-exports',freshBlenderExecutedThisRun:false},characters:{marc:{renderRigVersion:21},claire:{renderRigVersion:21}}};
 assert.equal(validatePhysicalReferenceReport(report),report);
 for(const mutate of [r=>r.status='DIAGNOSTIC',r=>r.poseCases=15,r=>r.qualificationFlags.requiredRenderRig='15',r=>r.qualificationFlags.requireSourceFiles=false,r=>r.qualificationFlags.requireCasting=false,r=>r.verificationArgs=r.verificationArgs.filter(value=>value!=='--require-render-rig=21'),r=>r.sourceFilesValidated.pop(),r=>r.freshFullDependencies.pop(),r=>r.sourceReplay.freshBlenderExecutedThisRun=true,r=>r.characters.claire.renderRigVersion=15]){const wrong=structuredClone(report);mutate(wrong);assert.throws(()=>validatePhysicalReferenceReport(wrong));}
});
test('actual pixel source geometry must consume each editable recipe corner, pigment, index and physical bone',async()=>{
 const {createHero}=await import('../game3d/src/pixel-player.js'),{getPixelRecipe}=await import('../game3d/src/pixel-character-art.js');
 for(const character of ['marc','claire']){
  const hero=createHero(character),recipe=getPixelRecipe(character),geometry=hero.userData.pixelMesh.geometry;
  assert.equal(verifyPixelRecipeConsumption(recipe,hero).sourceBlocksChecked,recipe.blocks.length);
  for(const [name,index,change]of [['position',0,.01],['normal',0,1],['color',0,1],['skinIndex',0,1],['skinWeight',0,-1],['index',0,24]]){
   const attribute=name==='index'?geometry.index:geometry.attributes[name],before=attribute.array[index];attribute.array[index]=before+change;
   assert.throws(()=>verifyPixelRecipeConsumption(recipe,hero),name+' source corruption was accepted');attribute.array[index]=before;
  }
  const wrong=structuredClone(recipe);wrong.blocks[0].position[0]+=.01;assert.throws(()=>verifyPixelRecipeConsumption(wrong,hero),'Changed source block cannot relabel existing geometry');
 }
});
