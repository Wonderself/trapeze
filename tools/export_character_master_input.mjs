import fs from 'node:fs';
import * as THREE from '../game3d/node_modules/three/build/three.module.js';
import {createHero} from '../game3d/src/player.js';
const out=process.argv[2];if(!out)throw new Error('Expected output JSON path');
const result={};
const eyeData=(h)=>{const result=[],seen=new Set(),head=h.userData.face.parent;h.updateMatrixWorld(true);for(const gaze of h.userData.eyes){gaze.parent.traverse(m=>{if(!m.isMesh||seen.has(m))return;seen.add(m);const g=m.geometry.clone().applyMatrix4(new THREE.Matrix4().copy(head.matrixWorld).invert().multiply(m.matrixWorld)),material=m.material,image=material.map?.image;result.push({geometry:geometry(g),kind:material.userData.surfaceKind||'eye',color:material.color.toArray(),roughness:material.roughness,opacity:material.opacity,map:image?.data?{width:image.width,height:image.height,data:Array.from(image.data)}:null});g.dispose();});}return result;};
const geometry=g=>({positions:Array.from(g.attributes.position.array),uv:Array.from(g.attributes.uv.array),index:g.index?Array.from(g.index.array):Array.from({length:g.attributes.position.count},(_,i)=>i),morphs:(g.morphAttributes.position||[]).map(p=>Array.from(p.array))});
for(const char of['marc','claire']){const h=createHero(char);result[char]={eyes:eyeData(h),head:geometry(h.userData.face.geometry),hair:geometry(h.userData.nativeHair.geometry),hands:h.userData.skeleton.handMeshes.map(m=>geometry(m.geometry)),feet:h.userData.skeleton.ankles.map(a=>a.children.filter(c=>c.isMesh).map(c=>geometry(c.geometry)))};}
fs.writeFileSync(out,JSON.stringify(result));
