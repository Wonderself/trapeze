// CPU authoring snapshot of the exact assembled render geometry. No WebGL/DOM.
import fs from 'node:fs';
import {installLegacyWardrobeForAuthoring} from './legacy_wardrobe_authoring.mjs';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import * as THREE from '../game3d/node_modules/three/build/three.module.js';
import {createHero} from '../game3d/src/player.js';

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const output=process.argv[2];
if(!output)throw Error('Usage: node tools/bright_human_snapshot.mjs OUTPUT.json');
// Authoring baseline always refers to the pinned procedural/native base, never
// to a previously applied sculpt patch (which would compound the export).
const previousFull=globalThis.__TRAPEZE_FULL_HUMAN_DISABLED__,previousSculpt=globalThis.__TRAPEZE_SCULPT_DISABLED__;
const releaseLegacy=installLegacyWardrobeForAuthoring();
try{
globalThis.__TRAPEZE_SCULPT_DISABLED__=true;
globalThis.__TRAPEZE_FULL_HUMAN_DISABLED__=true;
const sha=value=>createHash('sha256').update(JSON.stringify(value)).digest('hex');
const array=attribute=>attribute?Array.from(attribute.array):null;
const geometry=g=>{
  const result={position:array(g.attributes.position),normal:array(g.attributes.normal),uv:array(g.attributes.uv),
    index:g.index?array(g.index):Array.from({length:g.attributes.position.count},(_,i)=>i),
    skinIndex:array(g.attributes.skinIndex),skinWeight:array(g.attributes.skinWeight),
    morphPosition:(g.morphAttributes.position||[]).map(array),morphNormal:(g.morphAttributes.normal||[]).map(array),
    morphTargetsRelative:g.morphTargetsRelative,
    landmarks:g.userData.landmarks||null,neckProfile:g.userData.neckProfile||null};
  result.vertexCount=g.attributes.position.count;
  result.baseGeometrySHA256=sha({position:result.position,normal:result.normal,uv:result.uv,index:result.index,
    skinIndex:result.skinIndex,skinWeight:result.skinWeight,morphPosition:result.morphPosition,morphNormal:result.morphNormal});
  result.indexSHA256=sha(result.index);result.uvSHA256=sha(result.uv);
  return result;
};
const snapshot={schema:1,headReferenceMode:'explicit-legacy-native-head-v1',activeOriginalHeadIsNotReference:true,kind:'bright-human-assembled-render-baseline',coordinateSystem:'runtime local Y-up; Blender (x,-z,y)',
  characters:{},sourceFiles:{}};
for(const character of ['marc','claire']){
  const hero=createHero(character,{headProfile:'legacy-native-head-v1'}),wardrobe=hero.userData.wardrobe,parts={};
  for(const [part,mesh]of [['head',hero.userData.face],['hair',hero.userData.nativeHair],
    ['handNegative',hero.userData.skeleton.handMeshes[0]],['handPositive',hero.userData.skeleton.handMeshes[1]],
    ...wardrobe.parts.map(mesh=>[mesh.name.replace('Native ','') ,mesh])]){
    const data=geometry(mesh.geometry);data.part=part;data.character=character;
    data.morphNames=part==='head'?['Blink','Expression','Effort','Relief']:part==='hair'?['Air inertia']:
      part.startsWith('hand')?['Anatomical finger grip']:[];
    if(['head','hair'].includes(part))data.displayMatrix=new THREE.Matrix4().makeTranslation(0,1.23,0).scale(new THREE.Vector3(.62,.62,.62)).toArray();
    else if(part.startsWith('hand')){
      const inverse=wardrobe.skeleton.boneInverses[part==='handNegative'?5:8].clone().invert();
      // Attached skinned meshes refresh bindMatrixInverse during every pose.
      // Source bind-space coordinates use the INITIAL bindMatrix instead.
      data.displayMatrix=new THREE.Matrix4().copy(wardrobe.parts[0].bindMatrix).invert().multiply(inverse).toArray();
    }else data.displayMatrix=new THREE.Matrix4().toArray();
    parts[part]=data;
  }
  const native=wardrobe.parts[0];
  snapshot.characters[character]={parts,renderBind:{policy:'inverse INITIAL mesh.bindMatrix times inverse boneInverse BIND',
    meshBindMatrix:native.bindMatrix.toArray(),meshBindMatrixInverseInitial:native.bindMatrix.clone().invert().toArray(),
    boneInverses:wardrobe.skeleton.boneInverses.map(matrix=>matrix.toArray())},
    bones:wardrobe.bones.map((name,i)=>({name,
    bindMatrix:new THREE.Matrix4().copy(native.bindMatrix).invert().multiply(wardrobe.skeleton.boneInverses[i].clone().invert()).toArray()}))};
}
for(const file of ['game3d/src/player.js','game3d/src/face-geometry.js','game3d/src/native-wardrobe.js','game3d/src/native-wardrobe-source.js',
  'tools/legacy_wardrobe_source.mjs','tools/legacy_wardrobe_authoring.mjs',
  'game3d/src/character-render-rig.js','game3d/src/data/human-heads.json','game3d/src/data/human-hair.json',
  'game3d/src/data/human-hands.json','game3d/src/data/native-wardrobe-bind.json','art/characters/native/legacy-wardrobe.json','art/characters/casting-master.json']){
  snapshot.sourceFiles[file]=createHash('sha256').update(fs.readFileSync(path.join(root,file))).digest('hex');
}
for(const actor of Object.values(snapshot.characters)){
 const head=actor.parts.head;
 if(!head.neckProfile)throw Error('The exact head factory must expose its neck profile');
 const witness={schema:1,kind:'assembled-head-factory-witness',neckProfile:head.neckProfile,
  geometrySHA256:head.baseGeometrySHA256,sourceFiles:Object.fromEntries(
   ['game3d/src/face-geometry.js','game3d/src/data/human-heads.json','art/characters/casting-master.json']
    .map(file=>[file,snapshot.sourceFiles[file]]))};
 head.factoryWitness={...witness,sha256:sha(witness)};
}
fs.mkdirSync(path.dirname(path.resolve(output)),{recursive:true});
fs.writeFileSync(output,JSON.stringify(snapshot)+'\n');
console.log(JSON.stringify({output,bytes:fs.statSync(output).size,characters:Object.fromEntries(Object.entries(snapshot.characters)
  .map(([name,data])=>[name,Object.fromEntries(Object.entries(data.parts).map(([part,g])=>[part,{vertices:g.vertexCount,morphs:g.morphPosition.length,skinned:!!g.skinWeight}]))]))}));

}finally{
 releaseLegacy?.();
 if(previousFull===undefined)delete globalThis.__TRAPEZE_FULL_HUMAN_DISABLED__;else globalThis.__TRAPEZE_FULL_HUMAN_DISABLED__=previousFull;
 if(previousSculpt===undefined)delete globalThis.__TRAPEZE_SCULPT_DISABLED__;else globalThis.__TRAPEZE_SCULPT_DISABLED__=previousSculpt;
}
