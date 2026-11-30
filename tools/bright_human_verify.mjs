// Meaningful authoring/consumer check. --runtime exercises the actual loader
// installed in createHero; otherwise this labels its test applicator explicitly.
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import * as THREE from '../game3d/node_modules/three/build/three.module.js';
import {createHero,poseHero,getCOM,getInertia,getInertiaAboutAxis} from '../game3d/src/player.js';

const args=process.argv.slice(2),input=args[0],runtime=args.includes('--runtime');
const reportPath=args.find(value=>value.startsWith('--report='))?.slice('--report='.length);
if(!input)throw Error('Usage: node tools/bright_human_verify.mjs PATCH.json [--runtime] [--report=REPORT.json]');
const patch=JSON.parse(fs.readFileSync(input,'utf8'));
if(runtime){
  const installed=JSON.parse(fs.readFileSync(new URL('../game3d/src/data/human-sculpt.json',import.meta.url),'utf8'));
  assert.deepEqual(installed.characters,patch.characters,'Actual loader must consume the exact candidate');
}
const sha=value=>createHash('sha256').update(JSON.stringify(value)).digest('hex');
const components=hero=>Object.fromEntries([['head',hero.userData.face],['hair',hero.userData.nativeHair],
  ['handNegative',hero.userData.skeleton.handMeshes[0]],['handPositive',hero.userData.skeleton.handMeshes[1]],
  ...hero.userData.wardrobe.parts.map(mesh=>[mesh.name.replace('Native ',''),mesh])]);
const add=(base,deltas)=>{const out=new Float32Array(base);for(let i=0;i<deltas.length;i+=4)for(let a=0;a<3;a++)out[deltas[i]*3+a]+=deltas[i+a+1];return out;};
const testApply=(geometry,change)=>{
  geometry.attributes.position.array.set(add(geometry.attributes.position.array,change.positionDelta));
  geometry.attributes.normal.array.set(add(geometry.attributes.normal.array,change.normalDelta));
  for(const edit of change.morphPositionDelta||[])geometry.morphAttributes.position[edit.index].array.set(add(geometry.morphAttributes.position[edit.index].array,edit.delta));
  for(const edit of change.morphNormalDelta||[])geometry.morphAttributes.normal[edit.index].array.set(add(geometry.morphAttributes.normal[edit.index].array,edit.delta));
};
const report={schema:1,status:'PASS',consumer:runtime?'actual createHero + character-sculpt loader':'CPU verification applicator; actual loader not claimed',
  source:patch.source,characters:{},poseCases:0,checks:['exact baseline attribute hashes','Float32 sparse deltas consumed','UV/index/skin invariant',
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
    assert.deepEqual(actual.attributes.position.array,add(attrs.position.array,change.positionDelta),part+' Basis consumed');
    assert.deepEqual(actual.attributes.normal.array,add(attrs.normal.array,change.normalDelta),part+' normals consumed');
    assert.deepEqual(actual.index.array,reference.index.array);assert.deepEqual(actual.attributes.uv.array,attrs.uv.array);
    for(const name of ['skinIndex','skinWeight'])if(attrs[name])assert.deepEqual(actual.attributes[name].array,attrs[name].array);
    assert.equal(actual.morphTargetsRelative,reference.morphTargetsRelative);
    for(const edit of change.morphPositionDelta||[])assert.deepEqual(actual.morphAttributes.position[edit.index].array,
      add(reference.morphAttributes.position[edit.index].array,edit.delta),part+' absolute morph consumed');
    for(const edit of change.morphNormalDelta||[])assert.deepEqual(actual.morphAttributes.normal[edit.index].array,
      add(reference.morphAttributes.normal[edit.index].array,edit.delta),part+' morph normal consumed');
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
  }
  if(runtime&&partReport.chest){
    // Independent of compiler metadata: reconstruct the runtime's bind-space
    // head/body correspondence and check every final coupled normal explicitly.
    const head=afterParts.head.geometry,body=afterParts.chest.geometry,transform=new THREE.Matrix4().makeTranslation(0,1.23,0).scale(new THREE.Vector3(.62,.62,.62));
    const normalTransform=new THREE.Matrix3().getNormalMatrix(transform),lookup=new Map(),key=p=>p.toArray().map(value=>Math.round(value*1e4)).join(',');
    for(let vertex=0;vertex<head.attributes.position.count;vertex++){
      const point=new THREE.Vector3().fromBufferAttribute(head.attributes.position,vertex).applyMatrix4(transform);if(point.y>1.13)continue;
      const normal=new THREE.Vector3().fromBufferAttribute(head.attributes.normal,vertex).applyMatrix3(normalTransform).normalize();
      const k=key(point);if(!lookup.has(k))lookup.set(k,[]);lookup.get(k).push({point,normal});
    }
    let matches=0,maximumNormalError=0;
    for(let vertex=0;vertex<body.attributes.position.count;vertex++){
      const point=new THREE.Vector3().fromBufferAttribute(body.attributes.position,vertex);
      const match=lookup.get(key(point))?.find(entry=>entry.point.distanceTo(point)<2e-6);if(!match)continue;
      const error=match.normal.distanceTo(new THREE.Vector3().fromBufferAttribute(body.attributes.normal,vertex));
      assert(error<2e-7,'Every final body/head normal correspondence must agree with the actual sculpted head');
      matches++;maximumNormalError=Math.max(maximumNormalError,error);
    }
    assert.equal(matches,patch.characters[character].chest.finalHeadNormalCoupling.matchedVertices);
    partReport.chest.finalHeadNormalCoupling={matches,maximumNormalError,independentCheck:true};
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
      assert(maximum>1e-5,part+' change must survive real deformation');partReport[part].posedMovement[type||state]=maximum;
    }
    report.poseCases++;
  }
  report.characters[character]=partReport;
}
delete globalThis.__TRAPEZE_SCULPT_DISABLED__;
if(reportPath){fs.mkdirSync(path.dirname(path.resolve(reportPath)),{recursive:true});fs.writeFileSync(reportPath,JSON.stringify(report,null,2)+'\n');}
console.log(JSON.stringify(report));
