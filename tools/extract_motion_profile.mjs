// Offline reference analysis, not a runtime animation/physics importer.
// Input: Quaternius UAL1 Standard's official CC0, root-motion-disabled GLB.
import fs from 'node:fs/promises';
import path from 'node:path';
import {createHash} from 'node:crypto';
import * as THREE from '../game3d/node_modules/three/build/three.module.js';
import {GLTFLoader} from '../game3d/node_modules/three/examples/jsm/loaders/GLTFLoader.js';
import {clone} from '../game3d/node_modules/three/examples/jsm/utils/SkeletonUtils.js';

const option=name=>{const i=process.argv.indexOf(name);return i<0?null:process.argv[i+1];};
const input=option('--input'),noticeFile=option('--license'),output=option('--output');
if(!input||!noticeFile||!output)throw new Error('Usage: node tools/extract_motion_profile.mjs --input UAL1_Standard.glb --license License.txt --output profile.json');
const bytes=await fs.readFile(input),sha=createHash('sha256').update(bytes).digest('hex');
const expected='69591853d817488edaa8fd9bf8fc1d821eaeaf789f8627b3cd23b41c4ed67997';
if(sha!==expected)throw new Error('Source GLB differs from the verified official free Standard release. Review its provenance before changing this pin.');
const gltf=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength),'');
const position=node=>node.getWorldPosition(new THREE.Vector3());
const degrees=(a,b)=>THREE.MathUtils.radToDeg(a.angleTo(b));
const direction=(a,b)=>position(b).sub(position(a)).normalize();
const average=values=>values.reduce((a,b)=>a+b,0)/values.length;
const rounded=x=>Math.round(x*1e6)/1e6;
const samples=61;
const result={
  provenance:{author:'Quaternius',source:'https://quaternius.itch.io/universal-animation-library',
    pack:'Universal Animation Library[Standard].zip',sourceFile:'Unreal-Godot/UAL1_Standard.glb',
    archiveSHA256:'cc73fc4e495b82958207316596317a3f40b9fa38065bde1027937452da537724',sourceSHA256:sha,
    license:'CC0-1.0',licenseNotice:await fs.readFile(noticeFile,'utf8'),
    rootMotion:'Excluded: all outputs are relative FK directions/angles, never world/root position.',
    interpretation:'These are authored ground-jump/ground-roll references, not motion capture or trapeze recordings. Use cadence/relaxation only; hanging catches load the shoulders first.'},
  definitions:{hip:'Mean angle between torso-up and reversed thigh direction.',knee:'Mean angle between thigh and shin directions; zero is straight.',
    torso:'Thorax direction relative to pelvis, compared with the reference T-pose.',shoulder:'Mean arm elevation relative to thorax: zero down, 180 degrees overhead.',
    normalized:'Each channel is normalized to its own clip range; this does not prescribe its amplitude on a different rig.'},clips:{},
};
for(const name of ['Jump_Start','Roll','Jump_Land']){
  const clip=gltf.animations.find(a=>a.name===name);if(!clip)throw new Error(`Missing source clip ${name}`);
  const scene=clone(gltf.scene),mixer=new THREE.AnimationMixer(scene),nodes={};
  for(const key of ['root','pelvis','spine_03','thigh_l','calf_l','foot_l','thigh_r','calf_r','foot_r','upperarm_l','lowerarm_l','upperarm_r','lowerarm_r']){
    nodes[key]=scene.getObjectByName(key);if(!nodes[key])throw new Error(`Missing anatomical source joint ${key}`);
  }
  const rest=[];scene.traverse(n=>rest.push([n,n.position.clone(),n.quaternion.clone(),n.scale.clone()]));
  const tpose=gltf.animations.find(a=>a.name==='A_TPose');mixer.clipAction(tpose).setLoop(THREE.LoopOnce,1).play();mixer.setTime(0);scene.updateMatrixWorld(true);
  const restTorso=direction(nodes.pelvis,nodes.spine_03).applyQuaternion(nodes.pelvis.getWorldQuaternion(new THREE.Quaternion()).invert());
  mixer.stopAllAction();for(const[n,p,q,s]of rest){n.position.copy(p);n.quaternion.copy(q);n.scale.copy(s);}scene.updateMatrixWorld(true);
  const action=mixer.clipAction(clip);action.setLoop(THREE.LoopOnce,1);action.clampWhenFinished=true;action.play();
  const raw={hip:[],knee:[],torso:[],shoulder:[]};
  for(let index=0;index<samples;index++){
    action.paused=false;mixer.setTime(Math.min(clip.duration-1e-7,index/(samples-1)*clip.duration));scene.updateMatrixWorld(true);
    const up=direction(nodes.pelvis,nodes.spine_03),knees=[],hips=[],shoulders=[];
    for(const side of ['l','r']){
      const thigh=direction(nodes[`thigh_${side}`],nodes[`calf_${side}`]),shin=direction(nodes[`calf_${side}`],nodes[`foot_${side}`]);
      hips.push(degrees(up,thigh.clone().negate()));knees.push(degrees(thigh,shin));
      shoulders.push(180-degrees(up,direction(nodes[`upperarm_${side}`],nodes[`lowerarm_${side}`])));
    }
    raw.hip.push(average(hips));raw.knee.push(average(knees));raw.shoulder.push(average(shoulders));
    raw.torso.push(degrees(restTorso,up.clone().applyQuaternion(nodes.pelvis.getWorldQuaternion(new THREE.Quaternion()).invert())));
  }
  const channels={};
  for(const[key,values]of Object.entries(raw)){
    const min=Math.min(...values),max=Math.max(...values),range=max-min,peak=values.indexOf(max);
    const relaxation=values.findIndex((value,index)=>index>peak&&value<max-range*.05);
    const settled=values.findIndex((value,index)=>index>peak&&value<min+range*.20);
    channels[key]={rangeDegrees:[rounded(min),rounded(max)],peakTime:rounded(peak/(samples-1)),
      relaxationStart:relaxation<0?null:rounded(relaxation/(samples-1)),settledTime:settled<0?null:rounded(settled/(samples-1)),
      normalized:values.map(value=>rounded(range>1e-6?(value-min)/range:0))};
  }
  result.clips[name]={durationSeconds:rounded(clip.duration),sampleCount:samples,channels};
  mixer.stopAllAction();
}
await fs.mkdir(path.dirname(output),{recursive:true});await fs.writeFile(output,JSON.stringify(result,null,2)+'\n');
const summary={};
for(const[name,clip]of Object.entries(result.clips)){
  const channels={};
  for(const[key,value]of Object.entries(clip.channels))channels[key]={range:value.rangeDegrees,peak:value.peakTime,relax:value.relaxationStart,settled:value.settledTime};
  summary[name]={duration:clip.durationSeconds,channels};
}
console.log(JSON.stringify(summary,null,2));
