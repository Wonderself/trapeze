// Meaningful authoring/consumer check. --runtime exercises the actual loader
// installed in createHero; otherwise this labels its test applicator explicitly.
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import * as THREE from '../game3d/node_modules/three/build/three.module.js';
import {createHero,poseHero,getCOM,getInertia,getInertiaAboutAxis} from '../game3d/src/player.js';

const args=process.argv.slice(2),input=args[0],runtime=args.includes('--runtime');
const reportPath=args.find(value=>value.startsWith('--report='))?.slice('--report='.length);
if(!input)throw Error('Usage: node tools/bright_human_verify.mjs PATCH.json [--runtime] [--require-casting] [--report=REPORT.json]');
const patch=JSON.parse(fs.readFileSync(input,'utf8'));
assert([1,2].includes(patch.schema));
if(patch.schema===2)assert.equal(patch.morphDeltaEncoding,'common-addend-plus-residual-one-f32-v1');
const sourceFilesValidated=[];
if(args.includes('--require-source-files')){
  const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
  const manifest=JSON.parse(fs.readFileSync(path.join(root,'art/characters/sculpt/manifest.json'),'utf8'));
  for(const character of ['marc','claire']){
    const source=patch.sources?.[character]||(Object.keys(patch.characters).length===1&&patch.characters[character]?patch.source:null);
    assert(source?.blendSHA256,'Final source metadata missing for '+character);
    assert.equal(source.blend,'art/characters/sculpt/'+character+'/source.blend','Current source must use its portable canonical repository path');
    const file=path.join(root,'art/characters/sculpt',character,'source.blend');
    const actual=createHash('sha256').update(fs.readFileSync(file)).digest('hex');
    assert.equal(actual,source.blendSHA256,'Committed authoritative source hash must match '+character);
    const recorded=manifest.files.find(entry=>entry.character===character);
    assert.equal(recorded?.sha256,actual,'Source manifest must match the committed '+character+' file');
    sourceFilesValidated.push({character,file:path.relative(root,file),sha256:actual});
  }
}
if(args.includes('--require-casting')){
  assert.deepEqual(Object.keys(patch.characters).sort(),['claire','marc'],'Final casting requires two authored people');
  for(const character of ['marc','claire'])for(const part of ['head','chest','top']){
    assert(patch.characters[character][part]?.positionDelta?.length>0,`Final casting requires authored volume changes: ${character}/${part}`);
  }
}
if(runtime){
  const installed=JSON.parse(fs.readFileSync(new URL('../game3d/src/data/human-sculpt.json',import.meta.url),'utf8'));
  assert.deepEqual(installed.characters,patch.characters,'Actual loader must consume the exact candidate');
}
const sha=value=>createHash('sha256').update(JSON.stringify(value)).digest('hex');
const components=hero=>Object.fromEntries([['head',hero.userData.face],['hair',hero.userData.nativeHair],
  ['handNegative',hero.userData.skeleton.handMeshes[0]],['handPositive',hero.userData.skeleton.handMeshes[1]],
  ...hero.userData.wardrobe.parts.map(mesh=>[mesh.name.replace('Native ',''),mesh])]);
const add=(base,deltas)=>{const out=new Float32Array(base);for(let i=0;i<deltas.length;i+=4)for(let a=0;a<3;a++)out[deltas[i]*3+a]+=deltas[i+a+1];return out;};
// Independent decoder: keyed sparse tables, unlike the runtime's sorted streams.
// Both addends remain Float64 until the single final Float32 array assignment.
const decodeMorph=(base,change,kind,edit)=>{
 if(patch.schema===1)return add(base,edit.delta);
 const names=kind==='position'?['morphPositionCommonDelta','positionDelta']:['morphNormalCommonDelta','normalDelta'];
 const table=delta=>{const map=new Map();let previous=-1;assert(delta.length%4===0);for(let offset=0;offset<delta.length;offset+=4){const id=delta[offset];assert(Number.isInteger(id)&&id>previous&&id<base.length/3);assert(delta.slice(offset+1,offset+4).every(Number.isFinite));map.set(id,delta.slice(offset+1,offset+4));previous=id;}return map;};
 const common=table(change[names[0]]??change[names[1]]??[]),residual=table(edit.delta),result=new Float32Array(base);
 for(const id of new Set([...common.keys(),...residual.keys()]))for(let axis=0;axis<3;axis++)result[id*3+axis]=base[id*3+axis]+((common.get(id)?.[axis]??0)+(residual.get(id)?.[axis]??0));
 return result;
};
const seedNormal=(base,reference=[])=>{const result=new Float32Array(base);for(let offset=0;offset<reference.length;offset+=4)for(let axis=0;axis<3;axis++)result[reference[offset]*3+axis]=reference[offset+axis+1];return result;};
const testApply=(geometry,change)=>{
  geometry.attributes.position.array.set(add(geometry.attributes.position.array,change.positionDelta));
  geometry.attributes.normal.array.set(add(seedNormal(geometry.attributes.normal.array,change.normalReference),change.normalDelta));
  for(const edit of change.morphPositionDelta||[])geometry.morphAttributes.position[edit.index].array.set(decodeMorph(geometry.morphAttributes.position[edit.index].array,change,'position',edit));
  for(const edit of change.morphNormalDelta||[])geometry.morphAttributes.normal[edit.index].array.set(decodeMorph(geometry.morphAttributes.normal[edit.index].array,change,'normal',edit));
  if(change.landmarks)geometry.userData.landmarks={...geometry.userData.landmarks,...change.landmarks};
};
const finalHeadNormalMatches=(head,body)=>{
  const transform=new THREE.Matrix4().makeTranslation(0,1.23,0).scale(new THREE.Vector3(.62,.62,.62));
  const normalTransform=new THREE.Matrix3().getNormalMatrix(transform),entries=[],bounds=new THREE.Box3(),matches=new Map();
  for(let vertex=0;vertex<head.attributes.position.count;vertex++){
    const point=new THREE.Vector3().fromBufferAttribute(head.attributes.position,vertex).applyMatrix4(transform);if(point.y>1.13)continue;
    const normal=new THREE.Vector3().fromBufferAttribute(head.attributes.normal,vertex).applyMatrix3(normalTransform).normalize();
    entries.push({point,normal});bounds.expandByPoint(point);
  }
  bounds.expandByScalar(2e-6);
  for(let vertex=0;vertex<body.attributes.position.count;vertex++){
    const point=new THREE.Vector3().fromBufferAttribute(body.attributes.position,vertex);
    const match=bounds.containsPoint(point)?entries.find(entry=>entry.point.distanceTo(point)<2e-6):null;
    if(match)matches.set(vertex,match.normal);
  }
  return matches;
};
const report={schema:1,status:'PASS',consumer:runtime?'actual createHero + character-sculpt loader':'CPU verification applicator; actual loader not claimed',
  source:patch.source||patch.sources,sourceFilesValidated,characters:{},poseCases:0,checks:['exact baseline attribute hashes','Float32 sparse deltas consumed','UV/index/skin invariant',
    'all absolute morph targets','UV seam closure','15-link physical chain + COM + inertias + palms unchanged','skinned body deformation at idle and six figures']};
for(const character of Object.keys(patch.characters)){
  globalThis.__TRAPEZE_SCULPT_DISABLED__=true;const before=createHero(character);
  globalThis.__TRAPEZE_SCULPT_DISABLED__=!runtime;const after=createHero(character);
  const beforeParts=components(before),afterParts=components(after),partReport={};
  for(const [part,change]of Object.entries(patch.characters[character])){
    const reference=beforeParts[part].geometry,actual=afterParts[part].geometry;
    const attrs=reference.attributes;
    const sourceHash=sha({position:Array.from(attrs.position.array),normal:Array.from(attrs.normal.array),uv:Array.from(attrs.uv.array),index:Array.from(reference.index.array),
      skinIndex:attrs.skinIndex?Array.from(attrs.skinIndex.array):null,skinWeight:attrs.skinWeight?Array.from(attrs.skinWeight.array):null,
      morphPosition:(reference.morphAttributes.position||[]).map(attr=>Array.from(attr.array)),morphNormal:(reference.morphAttributes.normal||[]).map(attr=>Array.from(attr.array))});
    assert.equal(sourceHash,change.baseGeometrySHA256,part+' must patch the intended assembled baseline');
    if(!runtime)testApply(actual,change);
    if(change.landmarks){
      const expected={...reference.userData.landmarks,...change.landmarks};
      assert.deepEqual(actual.userData.landmarks,expected,part+' authored landmark positions consumed');
    }
    assert.deepEqual(actual.attributes.position.array,add(attrs.position.array,change.positionDelta),part+' Basis consumed');
    const coupled=runtime&&part==='chest'?finalHeadNormalMatches(afterParts.head.geometry,actual):new Map();
    const expectedNormals=add(seedNormal(attrs.normal.array,change.normalReference),change.normalDelta);
    let maximumCoupledNormalError=0;
    for(let vertex=0;vertex<attrs.normal.count;vertex++){
      if(coupled.has(vertex)){
        const error=coupled.get(vertex).distanceTo(new THREE.Vector3().fromBufferAttribute(actual.attributes.normal,vertex));
        assert(error<2e-7,'Final head/body normal coupling must agree with the actual sculpted head');
        maximumCoupledNormalError=Math.max(maximumCoupledNormalError,error);
      }else for(let axis=0;axis<3;axis++)assert.equal(actual.attributes.normal.array[vertex*3+axis],expectedNormals[vertex*3+axis],part+' uncoupled normal consumed at '+vertex);
    }
    assert.deepEqual(actual.index.array,reference.index.array);assert.deepEqual(actual.attributes.uv.array,attrs.uv.array);
    for(const name of ['skinIndex','skinWeight'])if(attrs[name])assert.deepEqual(actual.attributes[name].array,attrs[name].array);
    assert.equal(actual.morphTargetsRelative,reference.morphTargetsRelative);
    for(const edit of change.morphPositionDelta||[])assert.deepEqual(actual.morphAttributes.position[edit.index].array,
      decodeMorph(reference.morphAttributes.position[edit.index].array,change,'position',edit),part+' absolute morph consumed');
    for(const edit of change.morphNormalDelta||[])assert.deepEqual(actual.morphAttributes.normal[edit.index].array,
      decodeMorph(reference.morphAttributes.normal[edit.index].array,change,'normal',edit),part+' morph normal consumed');
    for(const [kind,list]of [['position',change.morphPositionDelta||[]],['normal',change.morphNormalDelta||[]]]){
      const ids=list.map(edit=>edit.index);assert.equal(new Set(ids).size,ids.length,'Unique source morph slots');
      const referenceMorphs=reference.morphAttributes[kind]||[],actualMorphs=actual.morphAttributes[kind]||[];
      assert.equal(actualMorphs.length,referenceMorphs.length);
      for(let index=0;index<referenceMorphs.length;index++)if(!ids.includes(index))assert.deepEqual(actualMorphs[index].array,referenceMorphs[index].array,'Unedited absolute morph slot preserved');
    }
    const seams=new Map();for(let vertex=0;vertex<attrs.position.count;vertex++){
      const key=Array.from(attrs.position.array.slice(vertex*3,vertex*3+3)).join(',');
      if(!seams.has(key))seams.set(key,[]);seams.get(key).push(vertex);
    }
    let seamGroups=0;
    for(const ids of seams.values())if(ids.length>1){
      seamGroups++;
      for(const attribute of [actual.attributes.position,...(actual.morphAttributes.position||[])]){
        const first=new THREE.Vector3().fromBufferAttribute(attribute,ids[0]);
        for(const id of ids)assert(first.distanceTo(new THREE.Vector3().fromBufferAttribute(attribute,id))<4e-7,part+' UV seam must stay closed');
      }
    }
    partReport[part]={movedVertices:change.positionDelta.length/4,morphs:(change.morphPositionDelta||[]).length,seamGroups,
      normalReferenceVertices:(change.normalReference||[]).length/4,posedMovement:{}};
    if(runtime&&part==='chest'){
      assert.equal(coupled.size,change.finalHeadNormalCoupling.matchedVertices);
      partReport[part].finalHeadNormalCoupling={matches:coupled.size,maximumNormalError:maximumCoupledNormalError,
        independentCheck:true,uncoupledNormals:'exact Float32 delta',coupledNormals:'existing 2e-7 source-derived head contract'};
    }
    const editedMorphs=change.morphPositionDelta||[];
    if(editedMorphs.length){
      const sourceMesh=beforeParts[part],candidateMesh=afterParts[part],sourceInfluences=[...sourceMesh.morphTargetInfluences],candidateInfluences=[...candidateMesh.morphTargetInfluences];
      const expectedBasis=add(attrs.position.array,change.positionDelta),samples=[];
      for(const edit of editedMorphs){
        const target=decodeMorph(reference.morphAttributes.position[edit.index].array,change,'position',edit);
        for(const weight of [0,.5,1]){
          candidateMesh.morphTargetInfluences.fill(0);candidateMesh.morphTargetInfluences[edit.index]=weight;
          let maximumError=0;
          for(let vertex=0;vertex<actual.attributes.position.count;vertex++){
            const expected=new THREE.Vector3().fromArray(expectedBasis,vertex*3).multiplyScalar(1-weight).addScaledVector(new THREE.Vector3().fromArray(target,vertex*3),weight);
            const position=candidateMesh.getVertexPosition(vertex,new THREE.Vector3());maximumError=Math.max(maximumError,position.distanceTo(expected));
          }
          assert(maximumError<3e-7,part+' absolute morph must interpolate the exported source at '+weight);
          samples.push({index:edit.index,weight,maximumError});
        }
      }
      sourceMesh.morphTargetInfluences.splice(0,sourceInfluences.length,...sourceInfluences);
      candidateMesh.morphTargetInfluences.splice(0,candidateInfluences.length,...candidateInfluences);
      partReport[part].absoluteMorphSamples=samples;
    }
  }
  const cases=[['idle',null],...['tuck','layout','twist','pike','star','corkscrew'].map(name=>['fly',name]),['swing',null]];
  for(const [state,type]of cases){
    const context=state==='fly'?{phase:'apex',com:new THREE.Vector3(2,3,0),flightT:.5,duration:2.3,
      figure:{type,phase:'active',age:.4,fold:.8,pitch:.5,twist:.9}}:{phase:state==='idle'?'idle':'catch',catchAge:.35};
    for(const hero of [before,after])poseHero(hero,1,state,0,context);
    const a=before.userData.skeleton,b=after.userData.skeleton;
    assert.deepEqual(b.matrixNodes.map(node=>node.matrixWorld.toArray()),a.matrixNodes.map(node=>node.matrixWorld.toArray()));
    assert.deepEqual(getCOM(after).toArray(),getCOM(before).toArray());assert.equal(getInertia(after),getInertia(before));
    for(const axis of [new THREE.Vector3(1,0,0),new THREE.Vector3(0,1,0),new THREE.Vector3(0,0,1)])assert.equal(getInertiaAboutAxis(after,axis),getInertiaAboutAxis(before,axis));
    assert.deepEqual(b.wrists.map(node=>node.getWorldPosition(new THREE.Vector3()).toArray()),a.wrists.map(node=>node.getWorldPosition(new THREE.Vector3()).toArray()));
    for(const part of Object.keys(partReport)){
      const source=beforeParts[part],candidate=afterParts[part];let maximum=0;
      for(let vertex=0;vertex<source.geometry.attributes.position.count;vertex++){
        const left=source.localToWorld(source.getVertexPosition(vertex,new THREE.Vector3())),right=candidate.localToWorld(candidate.getVertexPosition(vertex,new THREE.Vector3()));
        maximum=Math.max(maximum,left.distanceTo(right));
      }
      if(patch.characters[character][part].positionDelta.length)assert(maximum>0,part+' Basis change must survive real deformation');
      partReport[part].posedMovement[type||state]=maximum;
    }
    report.poseCases++;
  }
  report.characters[character]=partReport;
}
delete globalThis.__TRAPEZE_SCULPT_DISABLED__;
if(reportPath){fs.mkdirSync(path.dirname(path.resolve(reportPath)),{recursive:true});fs.writeFileSync(reportPath,JSON.stringify(report,null,2)+'\n');}
console.log(JSON.stringify(report));
