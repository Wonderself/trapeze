// CPU authoring/QA validation. A 21-entry render rig is always explicit;
// the archived 19-entry physical/render prefix is never upgraded by inference.
import assert from 'node:assert/strict';
export const FOREARM_PROXIMAL_NAMES=['forearmProximalNegative','forearmProximalPositive'];
export function validateRenderPalette(bones,actor,referenceBones){
 assert.equal(referenceBones.length,19,'Pinned historical prefix has nineteen entries');
 assert([19,21].includes(bones?.length),'Only declared 19/21 render palettes are supported');
 assert.deepEqual(bones.slice(0,19),referenceBones,'The first nineteen render names are immutable');
 const version=actor.renderRigVersion;
 if(bones.length===19)assert(version===undefined||version===19,'A 19-entry pack cannot request a 21-entry rig');
 else{assert.equal(version,21,'A 21-entry pack requires explicit actor.renderRigVersion=21');assert.deepEqual(bones.slice(19),FOREARM_PROXIMAL_NAMES);}
 return bones.length;
}
export function validateInitialRenderBind(bind,count){
 assert(bind&&bind.policy==='inverse INITIAL mesh.bindMatrix times inverse boneInverse BIND','Exact INITIAL bind witness required');
 for(const key of ['meshBindMatrix','meshBindMatrixInverseInitial'])assert(Array.isArray(bind[key])&&bind[key].length===16&&bind[key].every(Number.isFinite),'Finite initial matrix '+key);
 assert.equal(bind.boneInverses.length,count);
 for(const matrix of bind.boneInverses)assert(matrix.length===16&&matrix.every(Number.isFinite),'Finite initial bone inverse');
 if(count===21){assert.deepEqual(bind.boneInverses[19],bind.boneInverses[4],'New proximal inverse19 duplicates unchanged elbow4');assert.deepEqual(bind.boneInverses[20],bind.boneInverses[7],'New proximal inverse20 duplicates unchanged elbow7');}
 return bind;
}
