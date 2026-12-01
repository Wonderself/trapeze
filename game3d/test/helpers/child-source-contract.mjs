// Current child source facts are unposed Blender exports. Original native pose,
// camera/ray/normal/reserve fixtures remain immutable historical stress inputs.
import fs from 'node:fs';import assert from 'node:assert/strict';import {createHash} from 'node:crypto';
import {createForearmContours,typedSkinGeometryHash,typedSkinTriangleHash} from './forearm-contours.mjs';
import {assertCurrentChildSourceLineage} from './current-child-source-lineage.mjs';
const root=new URL('../../../',import.meta.url),hash=b=>createHash('sha256').update(b).digest('hex');
function facts(mesh){const g=mesh.geometry,result={};for(const[name,attribute,type,width,writer]of[['positions',g.attributes.position,Float32Array,4,'writeFloatLE'],['uv',g.attributes.uv,Float32Array,4,'writeFloatLE'],['index',g.index,Uint32Array,4,'writeUInt32LE'],['skinIndex',g.attributes.skinIndex,Uint16Array,2,'writeUInt16LE'],['skinWeight',g.attributes.skinWeight,Float32Array,4,'writeFloatLE']]){const a=new type(attribute.array),b=Buffer.alloc(a.length*width);for(let i=0;i<a.length;i++)b[writer](a[i],i*width);result[name]={elements:a.length,type:type.name,sha256:hash(b)};}return result;}
function actorFacts(hero,fixture){
 assert.equal(fixture.schema,1);assert.equal(fixture.kind,'child-source-independent-bind-contours-v1');
 assert.deepEqual(fixture.limits,{radialRatio:{minimum:.95,maximum:1.05,strict:true},areaEquivalentRadiusRatio:{minimum:.95,maximum:1.05,strict:true},physicalTolerance:1e-6});
 for(const entry of Object.values(fixture.historicalPhysicalInputs))assert.equal(hash(fs.readFileSync(new URL(entry.file,root))),entry.sha256,'Historical native stress reference bytes must not be rewritten for the child');
 assert.equal(hash(fs.readFileSync(new URL(fixture.algorithm.helper,root))),fixture.algorithm.sha256,'Source contour algorithm changed and needs independent review');
 const actor=fixture.actors[hero.userData.char];assert(actor);
 assert.equal(hash(fs.readFileSync(new URL(actor.canonicalBlend,root))),actor.sourceBlendSHA256,'Actual saved child source must match its bind witness');
 assertCurrentChildSourceLineage(hero,actor);
 assert.equal(actor.freshSourceReceipt.sourceUnchanged,true);assert.equal(actor.freshSourceReceipt.sourceSHA256,actor.sourceBlendSHA256);
 return actor;
}
export function assertChildSourceGeometry(hero,fixture,part='chest'){
 assert(['chest','top','bottom'].includes(part));const actor=actorFacts(hero,fixture),mesh=hero.userData.wardrobe.parts.find(p=>p.name==='Native '+part);assert(mesh);
 const expected=part==='chest'?{geometrySHA256:actor.bodyGeometrySHA256,attributes:actor.attributes}:actor.garments?.[part];assert(expected,'Fresh unposed child garment source facts required');
 assert.equal(typedSkinGeometryHash(mesh),expected.geometrySHA256,'Current '+part+' differs from independently exported child source');assert.deepEqual(facts(mesh),expected.attributes);
 if(part!=='chest')assert.equal(typedSkinTriangleHash(mesh),expected.triangleSHA256,'Current ordered garment corners differ from fresh source');
 assert.deepEqual(mesh.bindMatrix.toArray(),actor.bindMatrix);assert.deepEqual(mesh.skeleton.boneInverses.map(m=>m.toArray()),actor.boneInverses);
 return{mesh,actor};
}
export function assertChildSourceBind(hero,fixture){
 const{actor}=assertChildSourceGeometry(hero,fixture,'chest'),contours=createForearmContours(hero);assert.equal(contours.loops.length,12);assert.equal(actor.bindContours.length,12);
 for(let i=0;i<12;i++){
  const l=contours.loops[i],expected=actor.bindContours[i];assert.equal(l.status,'MEASURED');assert.equal(l.side,expected.side);assert.equal(l.fraction,expected.fraction);assert.equal(l.nodes,expected.nodes);assert.deepEqual(l.bindAxis.toArray(),expected.bindAxis);assert.deepEqual(l.bind,expected.bind,'Unposed bind metrics must equal independently exported child source');
  assert.equal(hash(JSON.stringify(l.samples.map(s=>({a:s.a.terms,b:s.b.terms,t:s.t})))),expected.sourceInterpolationSHA256,'Material-loop interpolation cannot change after source review');
 }
 return contours;
}

const dominantBone=(skin,face)=>{const a=skin.geometry.attributes,sums=new Map();for(const i of[face.a,face.b,face.c])for(let k=0;k<4;k++){const bone=a.skinIndex.getComponent(i,k),weight=a.skinWeight.getComponent(i,k);sums.set(bone,(sums.get(bone)||0)+weight);}return[...sums].sort((a,b)=>b[1]-a[1])[0][0];};
const ownership=actor=>{const own=actor.garments.top.sourceOwnership;assert.equal(own.sourceBlendSHA256,actor.sourceBlendSHA256);assert(Array.isArray(own.exteriorSourceBodyFaces));return own;};
export function assertChildBareSkin(hit,skin,actor,sample){
 const own=ownership(actor),rule=own.openingBareRules.find(r=>r.originalBodyFace===sample.bodyFace&&JSON.stringify(r.pixel)===JSON.stringify(sample.pixel));assert(rule,'Every unchanged bare ray needs its original source-body region rule');
 assert.equal(hit?.object,skin,'Original bare rays must remain actual child skin');assert(!own.exteriorSourceBodyFaces.includes(hit.faceIndex),'A source-covered body surface cannot masquerade as an exposed arm');assert([3,6].includes(rule.expectedDominantBone));assert.equal(dominantBone(skin,hit.face),rule.expectedDominantBone,'The same original exposed humerus must own the bare ray');
}
export function assertChildShoulderOcclusion(first,cloth,skin,top,actor,sample){
 const own=ownership(actor),rule=own.shoulderRules.find(r=>r.originalTopFace===sample.face);assert(rule);assert.equal(rule.originalSourceBodyFace,sample.sourceBodyFace);assert.equal(rule.originalFirstOwner,sample.visibility.firstOwner);assert.equal(rule.originalVisibilityKind,sample.visibility.kind);assert.equal(cloth?.object,top);assert.equal(cloth.faceIndex,sample.face,'Keep the same original source cloth triangle');
 if(first?.object===top){assert.equal(first.faceIndex,sample.face,'A disappearing arm may reveal only the SAME original cloth triangle');return;}
 assert.equal(rule.originalVisibilityKind,'OCCLUDED_BY_EXPOSED_HUMERUS','An originally positive cloth witness cannot become skin');assert.equal(first?.object,skin);assert(first.distance<cloth.distance);assert(!own.exteriorSourceBodyFaces.includes(first.faceIndex),'Underlying covered torso cannot count as arm occlusion');assert([3,6].includes(rule.expectedBlockerBone));assert.equal(dominantBone(skin,first.face),rule.expectedBlockerBone,'Only the same original exposed humerus can occlude cloth');
}
