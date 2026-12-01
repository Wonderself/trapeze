import * as THREE from 'three';
import {decodeOriginalHeadPart} from './original-head-codec.js';
import activeHeadProfile from './data/active-head-profile.json' with {type:'json'};
import authoredHeads from './data/original-cartoon-head.json' with {type:'json'};
import {validateAuthoredEyeScale} from './render-optics-contract.js';
import {applyFacePigmentation} from './face-pigmentation.js';
import {applyFestivalFaceStyle} from './festival-character-style.js';

export const AUTHORED_CARTOON_HEAD_KIND='authored-cartoon-head-v1';
export const LEGACY_NATIVE_HEAD_KIND='legacy-native-head-v1';
export const ACTIVE_HEAD_PROFILE=Object.freeze(activeHeadProfile);
export function isAuthoredCartoonHeadProfile(profile=activeHeadProfile.kind){
 if(profile===LEGACY_NATIVE_HEAD_KIND)return false;
 if(profile!==AUTHORED_CARTOON_HEAD_KIND)throw Error('Unknown explicit head profile');
 if(activeHeadProfile.schema!==1||activeHeadProfile.geometryMode!=='authored-final'||activeHeadProfile.geometryAsset!=='original-cartoon-head.json')throw Error('Invalid authored-final head declaration');
 if(typeof activeHeadProfile.diagnosticOnly!=='boolean')throw Error('Explicit boolean authored-head diagnostic flag required');
 if(activeHeadProfile.diagnosticOnly?!/^PENDING_/.test(activeHeadProfile.sourceStatus):activeHeadProfile.sourceStatus!=='SAVED_EDITABLE_MASTER')throw Error('Invalid authored-head source qualification');
 return true;
}
export const isAuthoredHeadGeometry=geometry=>geometry?.userData.authoredHead?.kind===AUTHORED_CARTOON_HEAD_KIND&&geometry.userData.authoredHead.geometryMode==='authored-final';
function authoredGeometry(character,part){
 if(!isAuthoredCartoonHeadProfile()||!activeHeadProfile.actors.includes(character))throw Error('Actor missing authored head declaration');
 if(activeHeadProfile.sourceStatus!==authoredHeads.sourceStatus)throw Error('Authored head profile/source status mismatch');
 const encodedSource=authoredHeads.actors?.[character]?.[part];
 const source=decodeOriginalHeadPart(encodedSource,{schema:authoredHeads.schema,geometryEncoding:authoredHeads.geometryEncoding});
 if(!source)throw Error(`Authored original ${character}/${part} unavailable`);
 const count=source.positions?.length/3;
 const finite=values=>(Array.isArray(values)||values instanceof Float32Array)&&values.every(Number.isFinite);
 if(!Number.isInteger(count)||count<3||!finite(source.positions)||source.normals?.length!==count*3||!finite(source.normals)||source.uvs?.length!==count*2||!finite(source.uvs))throw Error('Invalid authored original geometry attributes');
 if(!source.indices?.length||source.indices.length%3||source.indices.some(index=>!Number.isInteger(index)||index<0||index>=count))throw Error('Invalid authored original geometry indices');
 const geometry=new THREE.BufferGeometry();
 geometry.setAttribute('position',new THREE.Float32BufferAttribute(source.positions,3));
 geometry.setAttribute('normal',new THREE.Float32BufferAttribute(source.normals,3));
 geometry.setAttribute('uv',new THREE.Float32BufferAttribute(source.uvs,2));
 geometry.setIndex(source.indices);
 const expected=part==='face'?['Blink','Expression','Effort','Relief']:['Wind'];
 if(source.morphs?.length!==expected.length||source.morphs.some((morph,index)=>morph.name!==expected[index]||morph.positions?.length!==count*3||!finite(morph.positions)||morph.normals?.length!==count*3||!finite(morph.normals)))throw Error('Invalid authored absolute morphs');
 geometry.morphAttributes.position=source.morphs.map(morph=>{const a=new THREE.Float32BufferAttribute(morph.positions,3);a.name=morph.name;return a;});
 geometry.morphAttributes.normal=source.morphs.map(morph=>{const a=new THREE.Float32BufferAttribute(morph.normals,3);a.name=morph.name;return a;});
 geometry.morphTargetsRelative=false;
 let groupEnd=0;
 for(const group of source.groups||[]){
  if(group.start!==groupEnd||!Number.isInteger(group.count)||group.count<0||group.count%3||group.start+group.count>source.indices.length||!Number.isInteger(group.materialIndex)||group.materialIndex<0||group.materialIndex>(part==='face'?1:0))throw Error('Invalid authored material groups');
  geometry.addGroup(group.start,group.count,group.materialIndex);groupEnd+=group.count;
 }
 if(groupEnd!==source.indices.length)throw Error('Authored material groups must cover every triangle');
 const sourceRecord=authoredHeads.sources?.[character]||null;
 if(activeHeadProfile.diagnosticOnly!==true&&(authoredHeads.sourceStatus!=='SAVED_EDITABLE_MASTER'||!sourceRecord||!(/^[a-f0-9]{64}$/.test(sourceRecord.blendSHA256||''))))throw Error('Saved editable authored source required');
 geometry.userData.authoredHead={kind:AUTHORED_CARTOON_HEAD_KIND,geometryMode:'authored-final',character,part,asset:activeHeadProfile.geometryAsset,sourceStatus:authoredHeads.sourceStatus,diagnosticOnly:activeHeadProfile.diagnosticOnly===true,sourceSHA256:sourceRecord?.blendSHA256||null,source:sourceRecord?structuredClone(sourceRecord):null};
 geometry.userData.provenance=authoredHeads.provenance||'Original Cartoon10 authored topology; prototype source import pending';
 geometry.computeBoundingBox();geometry.computeBoundingSphere();
 return {geometry,source};
}
export function createAuthoredFaceGeometry(character){
 const {geometry,source}=authoredGeometry(character,'face');
 const required=['leftEyeCenter','rightEyeCenter','leftBrow','rightBrow','mouth','noseTip','leftCheek','rightCheek'];
 if(required.some(key=>!Array.isArray(source.landmarks?.[key])||source.landmarks[key].length!==3||!source.landmarks[key].every(Number.isFinite)))throw Error('Missing authored semantic face landmarks');
 geometry.userData.landmarks=structuredClone(source.landmarks);
 geometry.userData.neckBoundary=structuredClone(source.neckBoundary||[]);
 geometry.userData.neckNormals=structuredClone(source.neckNormals||[]);
 geometry.userData.renderOptics={eyeScale:validateAuthoredEyeScale(source.renderOptics?.eyeScale)};
 geometry.userData.intentMorphs={effort:2,relief:3};
 geometry.userData.materialRoles=['skin','lip'];
 applyFacePigmentation(geometry,character);
 applyFestivalFaceStyle(geometry,character);
 if(geometry.userData.facePigmentation.sourceSHA256!==geometry.userData.authoredHead.sourceSHA256||geometry.userData.skinSurfaceResponse.sourceSHA256!==geometry.userData.authoredHead.sourceSHA256)throw Error('Original face pigment source mismatch');
 return geometry;
}
export function createAuthoredHairGeometry(character){return authoredGeometry(character,'hair').geometry;}
