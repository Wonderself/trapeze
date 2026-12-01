// Read-only CPU occlusion proof for the real four absolute face targets.
// No renderer, changed globe, runtime patch or artistic acceptance is involved.
// Example: node tools/bright_lid_checks.mjs --character=marc --report=REPORT.json
import fs from 'node:fs';
import {installLegacyWardrobeForAuthoring} from './legacy_wardrobe_authoring.mjs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import * as THREE from '../game3d/node_modules/three/build/three.module.js';
import {createHero} from '../game3d/src/player.js';

const args=process.argv.slice(2),option=key=>args.find(v=>v.startsWith(key+'='))?.slice(key.length+1);
const character=option('--character')||'marc',reportPath=option('--report'),baseline=args.includes('--baseline');
assert(['marc','claire','all'].includes(character),'Unknown character');
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const sha=bytes=>createHash('sha256').update(bytes).digest('hex');
const hashGeometry=g=>sha(JSON.stringify({position:Array.from(g.attributes.position.array),index:Array.from(g.index.array),
  morphTargetsRelative:g.morphTargetsRelative,morphPosition:(g.morphAttributes.position||[]).map(a=>Array.from(a.array))}));
const V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z);

function staticProxy(actual,toHeadLocal=new THREE.Matrix4()){
  const g=actual.geometry.clone(),points=new Float32Array(g.attributes.position.count*3),p=V();
  for(let i=0;i<g.attributes.position.count;i++)actual.getVertexPosition(i,p).applyMatrix4(toHeadLocal).toArray(points,i*3);
  assert(points.every(Number.isFinite),'Actual combined morph positions must stay finite');
  g.setAttribute('position',new THREE.BufferAttribute(points,3));g.morphAttributes={};g.morphTargetsRelative=false;
  g.computeBoundingSphere();
  const materials=Array.isArray(actual.material)?actual.material:[actual.material];
  assert(materials.length&&materials.every(material=>material.side===materials[0].side),'Occlusion proxy preserves the actual common face material sidedness');
  const mesh=new THREE.Mesh(g,new THREE.MeshBasicMaterial({side:materials[0].side}));mesh.updateMatrixWorld(true);return mesh;
}

function measure(hero,weights,camera){
  const actual=hero.userData.face;actual.morphTargetInfluences.splice(0,4,...weights);
  const head=staticProxy(actual),inverse=actual.matrixWorld.clone().invert(),eyes=[];
  for(const [index,gaze]of hero.userData.eyes.entries()){
    const white=gaze.parent.children.find(child=>child.isMesh&&child.material?.userData.surfaceKind==='eye-sclera');
    assert(white,'Measure the actual native sclera mesh, not an invented eyeball');
    const toHeadLocal=inverse.clone().multiply(white.matrixWorld),globe=staticProxy(white,toHeadLocal);
    const center=V().setFromMatrixPosition(toHeadLocal),radius=white.geometry.parameters?.radius*toHeadLocal.getMaxScaleOnAxis();
    assert(Number.isFinite(radius)&&radius>0,'The actual globe supplies its finite sampling radius');
    const N=camera.clone().sub(center).normalize(),U=V(1,0,0).addScaledVector(N,-N.x).normalize(),up=V().crossVectors(N,U).normalize();
    const step=.001,limit=Math.floor(radius*.98/step),sampleRadius=radius*.98,ray=new THREE.Raycaster();
    let samples=0,visible=0;const examples=[];
    for(let a=-limit;a<=limit;a++)for(let b=-limit;b<=limit;b++){
      const x=a*step,y=b*step,r2=x*x+y*y;if(r2>=sampleRadius*sampleRadius)continue;
      const target=center.clone().addScaledVector(U,x).addScaledVector(up,y).addScaledVector(N,Math.sqrt(radius*radius-r2));
      ray.set(camera,target.clone().sub(camera).normalize());
      const eyeball=ray.intersectObject(globe,false)[0];if(!eyeball)continue;samples++;
      const skin=ray.intersectObject(head,false)[0];
      if(!skin||skin.distance>eyeball.distance+.0001){
        visible++;
        if(examples.length<8)examples.push({disk:[x,y],globePoint:eyeball.point.toArray(),globeDistance:eyeball.distance,
          skinFace:skin?.faceIndex??null,skinDistance:skin?.distance??null});
      }
    }
    eyes.push({index,center:center.toArray(),radius,samples,globeVisible:visible,examples});
    globe.geometry.dispose();globe.material.dispose();
  }
  head.geometry.dispose();head.material.dispose();return eyes;
}

const report={schema:1,kind:'actual-four-target-lid-occlusion',consumer:baseline?'actual unsculpted constructor reference':'actual runtime constructor and installed source pair',
  status:'PASS',toolSHA256:sha(fs.readFileSync(fileURLToPath(import.meta.url))),sourceFiles:{},characters:{},
  method:['Actual source face position output evaluated through Three Mesh.getVertexPosition for each weight combination',
    'Actual native sclera meshes, their geometry, centers and head-relative transforms retained',
    'Static CPU proxy is an exact per-case copy of the actual deformed vertices, never a new interpolation formula',
    'Same head-relative authoring-camera origin as cinema_probe --faces; 1mm grid over 98% of actual globe radius',
    'Front-sided triangle occlusion with 0.1mm head-local depth comparison tolerance'],
  limits:['Finite CPU rays do not prove every view or every intermediate frame',
    'This is geometry qualification, not a native rendering, frame-rate measurement or artistic acceptance',
    'The file hashes identify diagnostic inputs; the publication manifest remains a separate contract'],
  morphNames:['Blink','Expression','Effort','Relief']};
for(const file of ['game3d/src/data/human-sport.json','game3d/src/data/human-sculpt.json','game3d/src/data/human-heads.json',
  'game3d/src/face-geometry.js','game3d/src/player.js','game3d/src/character-articulation.js',
  ...(['game3d/src/original-head-geometry.js','game3d/src/data/active-head-profile.json','game3d/src/data/original-cartoon-head.json'].filter(file=>fs.existsSync(path.join(root,file))))])report.sourceFiles[file]=sha(fs.readFileSync(path.join(root,file)));

const previousFull=globalThis.__TRAPEZE_FULL_HUMAN_DISABLED__,previousSculpt=globalThis.__TRAPEZE_SCULPT_DISABLED__;
const releaseLegacy=baseline?installLegacyWardrobeForAuthoring():null;
try{
for(const key of character==='all'?['marc','claire']:[character]){
  globalThis.__TRAPEZE_SCULPT_DISABLED__=baseline;globalThis.__TRAPEZE_FULL_HUMAN_DISABLED__=baseline;
  const hero=createHero(key);hero.updateMatrixWorld(true);
  const face=hero.userData.face,saved=[...face.morphTargetInfluences],geometry=face.geometry;
  assert.equal(geometry.morphAttributes.position.length,4);assert.equal(geometry.morphAttributes.normal.length,4);
  assert.equal(geometry.morphTargetsRelative,false,'Exercise the real absolute targets and their actual combined base influence');
  const worldScale=face.getWorldScale(V()),height=.66*hero.userData.skeleton.size/worldScale.x;
  const camera=V(.16*height,-.035+.05*height,height/(2*Math.tan(Math.PI/15)));
  const result={status:'PASS',headGeometrySHA256:hashGeometry(geometry),source:geometry.userData.authoredHead?.source||hero.userData.wardrobe.authoredSource||null,headProfile:geometry.userData.authoredHead?.kind||'legacy-native-head-v1',sourceStatus:geometry.userData.authoredHead?.sourceStatus||'legacy-paired-source',
    headCameraLocal:camera.toArray(),headVertices:geometry.attributes.position.count,cases:[]};
  for(const blink of[0,.5])result.cases.push({kind:'control',weights:[blink,.12,0,0],eyes:measure(hero,[blink,.12,0,0],camera)});
  for(const expression of[.12,.30])for(const effort of[0,1])for(const relief of[0,1]){
    const weights=[1,expression,effort,relief],eyes=measure(hero,weights,camera),status=eyes.every(eye=>eye.globeVisible===0)?'PASS':'REWORK';
    result.cases.push({kind:'full-closure',weights,status,eyes});if(status!=='PASS')result.status='REWORK';
  }
  assert(result.cases[0].eyes.every(eye=>eye.globeVisible>0),'The same probes must actually see both open eyes');
  face.morphTargetInfluences.splice(0,saved.length,...saved);
  report.characters[key]=result;if(result.status!=='PASS')report.status='REWORK';
}
if(reportPath){fs.mkdirSync(path.dirname(path.resolve(reportPath)),{recursive:true});fs.writeFileSync(reportPath,JSON.stringify(report,null,2)+'\n');}
console.log(JSON.stringify({status:report.status,report:reportPath,characters:Object.fromEntries(Object.entries(report.characters).map(([key,value])=>[key,
  {status:value.status,cases:value.cases.map(item=>({weights:item.weights,visible:item.eyes.map(eye=>eye.globeVisible),samples:item.eyes.map(eye=>eye.samples)}))}]))}));
process.exitCode=report.status==='PASS'?0:1;

}finally{
 releaseLegacy?.();
 if(previousFull===undefined)delete globalThis.__TRAPEZE_FULL_HUMAN_DISABLED__;else globalThis.__TRAPEZE_FULL_HUMAN_DISABLED__=previousFull;
 if(previousSculpt===undefined)delete globalThis.__TRAPEZE_SCULPT_DISABLED__;else globalThis.__TRAPEZE_SCULPT_DISABLED__=previousSculpt;
}
