// CPU-only comparison contract. Importing it cannot open a browser or renderer.
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';

export const WORLD_AB_SCHEMA=2;
export const WORLD_AB_HISTORICAL_SCHEMA1_SHA256='d82ee532187bd0156b44a572024b60617a81f9a7968aca3600a75e3d2d36cc56';
export const WORLD_AB_RENDER_BONES_19=Object.freeze(['pelvis','torso','head','shoulderNegative','elbowNegative','wristNegative','shoulderPositive','elbowPositive','wristPositive','hipNegative','kneeNegative','ankleNegative','hipPositive','kneePositive','anklePositive','clavicleNegative','claviclePositive','forearmTwistNegative','forearmTwistPositive']);
export const WORLD_AB_RENDER_BONES_21=Object.freeze([...WORLD_AB_RENDER_BONES_19,'forearmProximalNegative','forearmProximalPositive']);
// Independently measured INITIAL constructor inverses, not posed WORLD bones.
// Marc also matches archived native pilot02 exactly; Claire has her own scale.
export const WORLD_AB_INITIAL_19_SHA256=Object.freeze({marc:'d1b1956138107478ddea6307333736c8abf2de2389991be9f1a4fa28e7a526f3',claire:'e6ceeef85f8e2c180ef351866506e91dad2a290cf2b1732692ffec9f0da5d159'});
export const exactABHash=value=>createHash('sha256').update(JSON.stringify(value)).digest('hex');
const physicalNames=['Hips','Chest','Head','LeftUpperArm','LeftForeArm','LeftHand','RightUpperArm','RightForeArm','RightHand','LeftThigh','LeftShin','LeftFoot','RightThigh','RightShin','RightFoot','Render clavicle Negative','Render clavicle Positive','Render forearm twist Negative','Render forearm twist Positive'];
export function expectedABRenderNames(version,part){
 assert([19,21].includes(version));assert(['top','bottom','chest'].includes(part));const names=[...physicalNames];
 if(part!=='bottom')for(const[index,name]of[[3,'Cloth upper arm 0'],[4,'Anatomical forearm 0'],[5,'Anatomical wrist 0'],[6,'Cloth upper arm 1'],[7,'Anatomical forearm 1'],[8,'Anatomical wrist 1'],[17,'Anatomical distal twist 0'],[18,'Anatomical distal twist 1']])names[index]=name;
 if(version===21)names.push(...(part==='bottom'?['LeftForeArm','RightForeArm']:['Anatomical proximal forearm 0','Anatomical proximal forearm 1']));return names;
}
export function makeABActorSourceWitness({character,bones,actor,sourceSHA256}){
 assert(['marc','claire'].includes(character));const declared=actor.renderRigVersion??null,version=declared??19;
 assert([19,21].includes(version),'Only historical19 or explicitly declared21 is supported');assert.deepEqual(bones,version===21?WORLD_AB_RENDER_BONES_21:WORLD_AB_RENDER_BONES_19,'Source render palette names/count differ from independent canonical contract');
 if(version===21){assert.equal(declared,21,'21 source requires actor.renderRigVersion:21');assert.equal(actor.source?.renderRigVersion,21,'21 source provenance must also declare21');assert.equal(actor.renderBind?.boneInverses?.length,21,'Source INITIAL21 bind witness required');assert.equal(actor.renderBind?.meshBindMatrix?.length,16,'Source INITIAL mesh bind required');assert.equal(actor.renderBind?.meshBindMatrixInverseInitial?.length,16,'Source INITIAL mesh bind inverse required');hashAB(actor.renderBind);assert.equal(exactABHash(actor.renderBind.boneInverses.slice(0,19)),WORLD_AB_INITIAL_19_SHA256[character],'Source INITIAL19 prefix changed');assert.deepEqual(actor.renderBind.boneInverses[19],actor.renderBind.boneInverses[4],'Source inverse19 must exactly duplicate4');assert.deepEqual(actor.renderBind.boneInverses[20],actor.renderBind.boneInverses[7],'Source inverse20 must exactly duplicate7');}
 else assert([null,19].includes(actor.source?.renderRigVersion??null),'Historical19 source cannot claim another provenance version');
 assert(/^[0-9a-f]{64}$/.test(sourceSHA256),'Source actor dataset SHA required');assert(/^[0-9a-f]{64}$/.test(actor.source?.blendSHA256||''),'Actual source actor blend SHA required');
 return{character,renderRigVersion:version,declaredActorVersion:declared,provenanceVersion:actor.source?.renderRigVersion??null,logicalBoneNames:[...bones],datasetSHA256:sourceSHA256,sourceBlendSHA256:actor.source.blendSHA256,historicalInitial19SHA256:WORLD_AB_INITIAL_19_SHA256[character],initialMeshBindMatrix:actor.renderBind?.meshBindMatrix||null,initialInversePolicy:version===21?'unchanged19-prefix;19=4;20=7':'historical19;no implicit upgrade'};
}
export function assertABActorWitness(controls){
 const rig=controls.actorRig,pose=controls.actorPose;assert(rig&&pose,'Schema2 requires explicit actor rig and complete pose witnesses');const source=rig.source,version=source?.renderRigVersion;assert(['marc','claire'].includes(source?.character),'Named source actor required');assert(/^[0-9a-f]{64}$/.test(source.datasetSHA256),'Independent dataset SHA required');assert(/^[0-9a-f]{64}$/.test(source.sourceBlendSHA256),'Source blend SHA required');
 assert([19,21].includes(version),'Unsupported or undeclared actor rig');assert.equal(rig.runtimeCharacter,source.character,'Actual actor differs from independent source declaration');assert.equal(rig.runtimeVersion,version,'Runtime rig differs from independent source declaration');assert.equal(rig.authoredSourceVersion,source.provenanceVersion);assert.equal(rig.authoredSourceBlendSHA256,source.sourceBlendSHA256,'Actual runtime actor source differs from declared dataset');
 if(version===21){assert.equal(source.declaredActorVersion,21,'21 cannot be inferred from a longer palette');assert.equal(source.provenanceVersion,21,'21 provenance declaration required');assert.equal(source.initialMeshBindMatrix?.length,16);}else{assert([null,19].includes(source.declaredActorVersion));assert([null,19].includes(source.provenanceVersion));}
 const canonical=version===21?WORLD_AB_RENDER_BONES_21:WORLD_AB_RENDER_BONES_19;assert.deepEqual(source.logicalBoneNames,canonical);assert.deepEqual(rig.logicalBoneNames,canonical,'Actual logical names/count changed');assert.equal(source.historicalInitial19SHA256,WORLD_AB_INITIAL_19_SHA256[source.character]);assert.equal(pose.palettes.length,3,'Exactly top/bottom/chest palettes must be inspected');
 assert.deepEqual(pose.palettes.map(p=>p.part).sort(),['bottom','chest','top']);
 const top=pose.palettes.find(p=>p.part==='top'),bottom=pose.palettes.find(p=>p.part==='bottom'),chest=pose.palettes.find(p=>p.part==='chest');assert.equal(top.skeletonRef,chest.skeletonRef,'Top/chest must share their actual shirt skeleton');assert.notEqual(top.skeletonRef,bottom.skeletonRef,'Bottom must retain the distinct BASE skeleton');
 assert.equal(rig.physicalLinks.length,15,'Exactly fifteen physical links must be witnessed');assert.equal(new Set(rig.physicalLinks.map(link=>link.objectRef)).size,15,'Physical links must be fifteen distinct real objects');assert.deepEqual(rig.physicalLinks.map(link=>link.logicalName),WORLD_AB_RENDER_BONES_19.slice(0,15));
 for(const[index,link]of rig.physicalLinks.entries()){assert.equal(link.matrixWorld.length,16);assert.equal(link.objectRef,bottom.bones[index].objectRef,'BASE palette does not reference the real physical link');}
 for(const palette of pose.palettes){
  assert.equal(palette.bones.length,version,'Actual palette length must equal its declared version');assert.deepEqual(palette.bones.map(bone=>bone.name),expectedABRenderNames(version,palette.part),'Actual render names/order differ from independent contract');assert.equal(palette.bindMatrix.length,16);assert.equal(palette.bindMatrixInverse.length,16);
  assert.equal(exactABHash(palette.bones.slice(0,19).map(bone=>bone.inverseBind)),WORLD_AB_INITIAL_19_SHA256[source.character],'Actual INITIAL19 inverse prefix changed');
  if(source.initialMeshBindMatrix)assert.deepEqual(palette.bindMatrix,source.initialMeshBindMatrix,'Fixed INITIAL mesh bind matrix changed');
  assert.equal(palette.deformationMatrices.active.length,version*16,'Every active GPU bone matrix must be exported');assert.equal(palette.deformationMatrices.totalLength,version*16+palette.deformationMatrices.padding.length);assert(palette.deformationMatrices.padding.every(value=>value===0),'Padded bone texture contains unexpected nonzero data');
  for(const[index,bone]of palette.bones.entries()){assert.equal(bone.index,index);assert(Number.isInteger(bone.objectRef)&&bone.objectRef>=0,'Normalized actual object reference required');assert.equal(bone.matrixWorld.length,16);assert.equal(bone.inverseBind.length,16);assert.equal(bone.sameObjectFirstIndex,version===21&&palette.part==='bottom'&&index===19?4:version===21&&palette.part==='bottom'&&index===20?7:index,'Render alias identity differs');assert.equal(palette.bones.findIndex(other=>other.objectRef===bone.objectRef),bone.sameObjectFirstIndex,'Claimed alias index differs from actual normalized identity graph');
   for(let column=0;column<4;column++)for(let row=0;row<4;row++){let value=0;for(let k=0;k<4;k++)value+=bone.matrixWorld[k*4+row]*bone.inverseBind[column*4+k];assert.equal(palette.deformationMatrices.active[index*16+column*4+row],Math.fround(value),'Active Float32 skin matrix disagrees with its actual WORLD × INITIAL inverse witness');}
  }
  if(version===21){assert.deepEqual(palette.bones[19].inverseBind,palette.bones[4].inverseBind);assert.deepEqual(palette.bones[20].inverseBind,palette.bones[7].inverseBind);}
 }
 const byRef=new Map();for(const palette of pose.palettes)for(const bone of palette.bones){const actual={name:bone.name,position:bone.position,quaternion:bone.quaternion,scale:bone.scale,matrixWorld:bone.matrixWorld};if(byRef.has(bone.objectRef))assert.deepEqual(actual,byRef.get(bone.objectRef),'One actual bone object cannot have contradictory names/transforms across palettes');else byRef.set(bone.objectRef,actual);}
 for(let i=0;i<version;i++){assert.equal(top.bones[i].objectRef,chest.bones[i].objectRef,'Top/chest bone identity differs');if([0,1,2,9,10,11,12,13,14,15,16].includes(i))assert.equal(top.bones[i].objectRef,bottom.bones[i].objectRef,'Shared prefix object identity changed');else assert.notEqual(top.bones[i].objectRef,bottom.bones[i].objectRef,'Anatomical helpers cannot be BASE bones');}
 if(version===21){assert.equal(bottom.bones[19].objectRef,bottom.bones[4].objectRef);assert.equal(bottom.bones[20].objectRef,bottom.bones[7].objectRef);assert.notEqual(top.bones[19].objectRef,top.bones[4].objectRef);assert.notEqual(top.bones[20].objectRef,top.bones[7].objectRef);}
 const face=pose.nodes.filter(node=>node.morphRole==='face');assert.equal(face.length,1,'Actual face mesh identity required');assert.equal(face[0].morphWeights?.length,4,'All four actual face morphs required');
 for(const node of pose.nodes)if(node.morphWeights){assert.equal(Object.keys(node.morphNames||{}).length,node.morphWeights.length,'Every actual morph name/influence must be witnessed');assert.deepEqual(Object.values(node.morphNames).sort((a,b)=>a-b),Array.from({length:node.morphWeights.length},(_,i)=>i),'Morph dictionary is not a complete index mapping');}
 hashAB(controls);return{renderRigVersion:version,boneWitnesses:pose.palettes.reduce((n,p)=>n+p.bones.length,0),morphWitnesses:pose.nodes.reduce((n,p)=>n+(p.morphWeights?.length||0),0)};
}
export const WORLD_AB_TOOLCHAIN_FILES=Object.freeze(['tools/world_ab_capture.mjs','tools/world_ab_browser.mjs','tools/world_ab_protocol.mjs','tools/world_ab_protocol.test.mjs','docs/WORLD-AB-CAPTURE.md']);
export const WORLD_AB_FAMILIES=Object.freeze({
 palette:['materials','vertexPigment'],
 light:['lighting'],
 material:['materials'],
 geometry:['geometry','vertexPigment'],
});
export const WORLD_AB_PRESETS=['balanced','low'];
export const WORLD_AB_PHASES=['ready','air','catch'];
export function worldABMatrix({characters=['marc','claire'],shows=['marina','airshow','regatta'],orientations=['portrait','landscape'],presets=WORLD_AB_PRESETS}={}){
 const rows=[];for(const character of characters)for(const show of shows)for(const orientation of orientations)for(const preset of presets){
  if(!['marc','claire'].includes(character)||!['marina','airshow','regatta'].includes(show)||!['portrait','landscape'].includes(orientation)||!WORLD_AB_PRESETS.includes(preset))throw Error('Unknown A/B matrix value');
  rows.push({id:[character,show,orientation,preset].join('--'),character,show,orientation,preset,viewport:orientation==='portrait'?{width:390,height:844}:{width:844,height:390},deviceScaleFactor:2,variant:0});
 }if(new Set(rows.map(row=>row.id)).size!==rows.length)throw Error('Duplicate A/B case would create false coverage');return rows;
}
// Comparison tolerance is explicit: round CPU values at 1e-9. This does not
// mask a physics step, a changed joint/morph or a different camera/exposure.
export function canonicalAB(value){
 if(typeof value==='number'){if(!Number.isFinite(value))throw Error('Non-finite A/B witness');return Math.round(value*1e9)/1e9;}
 if(Array.isArray(value))return value.map(canonicalAB);
 if(value&&typeof value==='object')return Object.fromEntries(Object.keys(value).sort().map(key=>[key,canonicalAB(value[key])]));
 return value;
}
export const hashAB=value=>createHash('sha256').update(JSON.stringify(canonicalAB(value))).digest('hex');
export function diffAB(a,b,prefix='',out=[]){
 if(out.length>=40)return out;
 if(a===b)return out;
 if(typeof a==='number'&&typeof b==='number'&&canonicalAB(a)===canonicalAB(b))return out;
 if(Array.isArray(a)&&Array.isArray(b)){if(a.length!==b.length)out.push({path:prefix+'.length',reference:a.length,candidate:b.length});for(let i=0;i<Math.min(a.length,b.length)&&out.length<40;i++)diffAB(a[i],b[i],`${prefix}[${i}]`,out);return out;}
 if(a&&b&&typeof a==='object'&&typeof b==='object'){const keys=[...new Set([...Object.keys(a),...Object.keys(b)])].sort();for(const key of keys){if(!(key in a)||!(key in b))out.push({path:prefix+'.'+key,reference:a[key]??null,candidate:b[key]??null});else diffAB(a[key],b[key],prefix?prefix+'.'+key:key,out);if(out.length>=40)break;}return out;}
 out.push({path:prefix,reference:a??null,candidate:b??null});return out;
}
export function compareABFrame(reference,candidate,family){
 const allowed=WORLD_AB_FAMILIES[family];if(!allowed)throw Error('Explicit palette/light/material/geometry family required');
 assertABActorWitness(reference.controls);assertABActorWitness(candidate.controls);
 const failures=diffAB(reference.controls,candidate.controls,'controls');
 for(const domain of ['geometry','materials','vertexPigment','lighting','animation']){
  if(!allowed.includes(domain))diffAB(reference.domains[domain],candidate.domains[domain],`domains.${domain}`,failures);
 }
 return{comparable:failures.length===0,failures,allowedDomains:allowed,changedDomains:Object.keys(candidate.domains).filter(key=>hashAB(reference.domains[key])!==hashAB(candidate.domains[key])),
  boneWitnesses:candidate.controls.actorPose.palettes.reduce((n,p)=>n+p.bones.length,0),morphWitnesses:candidate.controls.actorPose.nodes.reduce((n,p)=>n+(p.morphWeights?.length||0),0),
  artReview:'NOT AUTOMATED',hardwarePerformance:'NOT MEASURED'};
}
export function assertABFrame(reference,candidate,family){const result=compareABFrame(reference,candidate,family);if(!result.comparable){const error=Error('A/B control or out-of-family drift: '+result.failures.map(x=>x.path).join(', '));error.comparison=result;throw error;}return result;}
