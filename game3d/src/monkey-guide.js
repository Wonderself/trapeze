import * as THREE from 'three';
import { monkeyTorsoGeometry,monkeyHeadGeometry,monkeyEarGeometry,monkeyLimbGeometry,monkeyHandGeometry,monkeyFurTexture,monkeyBananaGeometry } from './monkey-geometry.js';

const ARM=.245,FOREARM=.245,FREE=1,SUPPORT=0,UP=new THREE.Vector3(0,1,0),clamp=THREE.MathUtils.clamp;
const smooth=(a,b,x)=>THREE.MathUtils.smoothstep(x,a,b);
const read=(value,target=new THREE.Vector3())=>Array.isArray(value)?target.fromArray(value):target.set(value?.x||0,value?.y||0,value?.z||0);
const point=object=>object.getWorldPosition(new THREE.Vector3());

function tube(points,radius,material,parent) {
  const path=new THREE.CatmullRomCurve3(points.map(p=>new THREE.Vector3(...p)));
  const mesh=new THREE.Mesh(new THREE.TubeGeometry(path,12,radius,6,false),material);mesh.castShadow=true;parent.add(mesh);return mesh;
}
function add(parent,geometry,material,x=0,y=0,z=0){const mesh=new THREE.Mesh(geometry,material);mesh.position.set(x,y,z);mesh.castShadow=true;parent.add(mesh);return mesh;}
function ellipsoid(parent,material,x,y,z,rx,ry,rz){const m=add(parent,new THREE.SphereGeometry(1,20,14),material,x,y,z);m.scale.set(rx,ry,rz);return m;}

// A single pooled, original capuchin rig. The helper never writes the human,
// flight state, camera, or bar. Main owns the real, bounded upward impulse.
export function createMonkeyGuide(stage) {
  const scene=stage?.scene||stage;if(!scene?.add)throw new TypeError('Monkey guide needs a Three scene or stage.');
  const group=new THREE.Group();group.name='capuchinGuide';group.visible=false;scene.add(group);
  const body=new THREE.Group();group.add(body);
  const map=monkeyFurTexture();
  const coat=new THREE.MeshPhysicalMaterial({color:0x514338,map,roughness:.91,metalness:0,sheen:.24,sheenColor:new THREE.Color('#75604c'),sheenRoughness:.94,specularIntensity:.18,envMapIntensity:.3});
  const dark=coat.clone();dark.color.set(0x352e29);
  const headMat=coat.clone();headMat.color.set(0xffffff);headMat.vertexColors=true;headMat.map=null;
  const skin=new THREE.MeshPhysicalMaterial({color:0x655247,roughness:.70,specularIntensity:.24,envMapIntensity:.32});
  const muzzleSkin=skin.clone();muzzleSkin.color.set(0x9c7b65);
  const eyeMat=new THREE.MeshPhysicalMaterial({color:0x271d13,roughness:.18,clearcoat:.8,clearcoatRoughness:.08,specularIntensity:.48,envMapIntensity:.6});
  const irisMat=eyeMat.clone();irisMat.color.set(0x6b4323);irisMat.roughness=.26;
  const pupilMat=eyeMat.clone();pupilMat.color.set(0x0a0b09);
  add(body,monkeyTorsoGeometry(),coat);
  const pelvis=new THREE.Group();pelvis.position.set(0,.018,-.008);body.add(pelvis);
  const head=new THREE.Group();head.position.set(0,.356,.014);body.add(head);
  const headGeometry=monkeyHeadGeometry(),headMesh=add(head,headGeometry,headMat);
  const faceProbe=new THREE.Mesh(headGeometry,new THREE.MeshBasicMaterial());faceProbe.updateMatrixWorld(true);const faceRay=new THREE.Raycaster();
  const faceZ=(x,y,offset=0)=>{faceRay.set(new THREE.Vector3(x,y,1),new THREE.Vector3(0,0,-1));return (faceRay.intersectObject(faceProbe,false)[0]?.point.z||.10)+offset;};
  for(const side of[-1,1]){
    const ear=add(head,monkeyEarGeometry(),headMat,side*.128,.020,-.006);ear.rotation.y=side*.45;ear.rotation.z=side*-.07;
    // A small recessed eye under a sculpted brow, without cartoon white or a
    // painted glint. The scene/environment produces the wet corneal highlight.
    const eye=ellipsoid(head,eyeMat,side*.052,.037,.087,.018,.011,.006);eye.castShadow=false;
    ellipsoid(head,irisMat,side*.052,.037,.0932,.0074,.0074,.0009).castShadow=false;
    ellipsoid(head,pupilMat,side*.052,.037,.0940,.0038,.0044,.0007).castShadow=false;
    tube([[side*.071,.038,.094],[side*.064,.048,.096],[side*.051,.050,.096],[side*.036,.044,.094]],.0019,muzzleSkin,head);
    tube([[side*.070,.032,.094],[side*.054,.026,.095],[side*.036,.032,.094]],.0015,muzzleSkin,head);
  }
  ellipsoid(head,skin,0,-.026,faceZ(0,-.026,.004),.021,.012,.010);
  for(const side of[-1,1])ellipsoid(head,pupilMat,side*.010,-.029,faceZ(side*.010,-.029,.014),.0032,.0025,.0015);
  tube([[-.043,-.091],[-.023,-.094],[0,-.095],[.023,-.094],[.043,-.091]].map(([x,y])=>[x,y,faceZ(x,y,.0014)]),.0015,skin,head);
  faceProbe.material.dispose();
  // Short broken cheek/shoulder tufts supply a furry silhouette, not round
  // primitive balls. One small mesh per side, all fixed for the rig's lifetime.
  for(const side of[-1,1]){
    const p=[],uv=[];
    for(let i=0;i<9;i++){
      const y=.066-i*.018,x=side*(.117-.012*Math.abs(i-3)/6),z=.015+i*.001;
      p.push(x,y,z,x+side*.018,y-.020,z-.004,x-side*.006,y-.023,z+.010);uv.push(0,0,.5,1,1,0);
    }
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.computeVertexNormals();const mat=coat.clone();mat.side=THREE.DoubleSide;add(head,g,mat);
  }
  const shoulders=[],elbows=[],wrists=[],hands=[],hips=[],knees=[],ankles=[];
  for(const side of[-1,1]){
    const shoulder=new THREE.Group();shoulder.position.set(side*.106,.284,0);body.add(shoulder);
    add(shoulder,monkeyLimbGeometry(ARM,.038,'arm'),coat);
    const elbow=new THREE.Group();elbow.position.y=ARM;shoulder.add(elbow);add(elbow,monkeyLimbGeometry(FOREARM,.031,'forearm'),coat);
    const wrist=new THREE.Group();wrist.position.y=FOREARM;elbow.add(wrist);
    const hand=add(wrist,monkeyHandGeometry(side),skin);
    shoulders.push(shoulder);elbows.push(elbow);wrists.push(wrist);hands.push(hand);
    const hip=new THREE.Group();hip.position.set(side*.063,-.015,-.008);pelvis.add(hip);
    add(hip,monkeyLimbGeometry(.165,.045,'thigh'),coat);
    const knee=new THREE.Group();knee.position.y=.165;hip.add(knee);add(knee,monkeyLimbGeometry(.145,.029,'calf'),dark);
    const ankle=new THREE.Group();ankle.position.y=.145;knee.add(ankle);const foot=add(ankle,monkeyHandGeometry(side,true),skin);
    foot.geometry.scale(1.1,.91,1);hips.push(hip);knees.push(knee);ankles.push(ankle);
  }
  const banana=new THREE.Group();banana.position.set(0,.053,.018);wrists[FREE].add(banana);
  const yellow=new THREE.MeshStandardMaterial({color:0xcaa74d,roughness:.84});add(banana,monkeyBananaGeometry(),yellow);
  const stem=new THREE.MeshStandardMaterial({color:0x51452d,roughness:.92});ellipsoid(banana,stem,-.052,.002,0,.006,.009,.006);
  tube([[.042,-.018,0],[.055,-.006,.006],[.055,.017,.012]],.004,yellow,banana);
  const tailRows=64,tailSides=9,tailGeometry=new THREE.BufferGeometry(),tailP=new Float32Array((tailRows+1)*(tailSides+1)*3),tailUV=[],tailIndex=[];
  for(let row=0;row<=tailRows;row++)for(let col=0;col<=tailSides;col++){
    tailUV.push(col/tailSides,row/tailRows);
    if(row<tailRows&&col<tailSides){const a=row*(tailSides+1)+col,b=a+tailSides+1;tailIndex.push(a,a+1,b,a+1,b+1,b);}
  }
  tailGeometry.setAttribute('position',new THREE.BufferAttribute(tailP,3).setUsage(THREE.DynamicDrawUsage));tailGeometry.setAttribute('uv',new THREE.Float32BufferAttribute(tailUV,2));tailGeometry.setIndex(tailIndex);
  const tail=add(group,tailGeometry,coat);tail.frustumCulled=false;
  const supportTarget=new THREE.Vector3(),contactTarget=new THREE.Vector3(),supportLocal=new THREE.Vector3(.08,.76,0),lastBar=new THREE.Vector3(),axis=new THREE.Vector3(0,0,1),vertical=new THREE.Vector3(0,1,0),forward=new THREE.Vector3(-1,0,0);
  const launchVelocity=new THREE.Vector3(),launchContact=new THREE.Vector3(),lastHero=new THREE.Vector3(),tailWrap=new THREE.Vector3();
  let time=0,throwAge=Infinity,phase='hidden',contactTime=0,reachAge=0,encounterAge=0,wasOnBar=false,launchContactGap=null,encounterIndex=null,lastContext={},assistCount=0,poseCount=0,tailTip=new THREE.Vector3(),lastBodyFollow=0,barRadius=.03,tailSurfaceGap=0;
  const tailContact=new THREE.Vector3(),reachStartLocal=new THREE.Vector3(.14,.22,.16);

  function solve(index,target) {
    const shoulder=shoulders[index],elbow=elbows[index];shoulder.quaternion.identity();elbow.quaternion.identity();group.updateMatrixWorld(true);
    const origin=point(shoulder),delta=target.clone().sub(origin),requested=delta.length(),d=clamp(requested,.006,ARM+FOREARM-.0005),direction=delta.normalize();
    const bend=new THREE.Vector3(index?.20:-.20,0,1).transformDirection(body.matrixWorld);
    bend.addScaledVector(direction,-bend.dot(direction));if(bend.lengthSq()<.001)bend.set(1,0,0);bend.normalize();
    const along=(ARM*ARM-FOREARM*FOREARM+d*d)/(2*d),height=Math.sqrt(Math.max(0,ARM*ARM-along*along));
    const elbowPoint=origin.clone().addScaledVector(direction,along).addScaledVector(bend,height),end=origin.clone().addScaledVector(direction,d);
    const parent=shoulder.parent,upper=parent.worldToLocal(elbowPoint.clone()).sub(shoulder.position).normalize();shoulder.quaternion.setFromUnitVectors(UP,upper);group.updateMatrixWorld(true);
    const lower=shoulder.worldToLocal(end.clone()).sub(elbow.position).normalize();elbow.quaternion.setFromUnitVectors(UP,lower);group.updateMatrixWorld(true);return requested;
  }
  function poseTail(){
    const base=group.worldToLocal(pelvis.localToWorld(new THREE.Vector3(0,.018,-.068))),wrap=group.worldToLocal(tailWrap.clone());
    const r=barRadius+.009;
    const controls=[base,base.clone().add(new THREE.Vector3(-.025,.12,-.18)),new THREE.Vector3(wrap.x-.015,wrap.y-.26,-.255-lastBodyFollow*.10),new THREE.Vector3(wrap.x,wrap.y-r*.10,-r*1.05),new THREE.Vector3(wrap.x,wrap.y+r,-r*.15),new THREE.Vector3(wrap.x,wrap.y+r*.36,r),new THREE.Vector3(wrap.x,wrap.y-r*.93,r*.38),new THREE.Vector3(wrap.x,wrap.y-r*.44,-r*.88)];
    const curve=new THREE.CatmullRomCurve3(controls),frames=curve.computeFrenetFrames(tailRows,false);
    tailSurfaceGap=Infinity;
    for(let row=0;row<=tailRows;row++){
      const t=row/tailRows,p=curve.getPointAt(t),radius=.025*(1-t*.80);
      for(let col=0;col<=tailSides;col++){
        const a=col/tailSides*Math.PI*2,v=p.clone().addScaledVector(frames.normals[row],Math.cos(a)*radius).addScaledVector(frames.binormals[row],Math.sin(a)*radius);tailGeometry.attributes.position.setXYZ(row*(tailSides+1)+col,v.x,v.y,v.z);
        if(row>tailRows*.70){const gap=Math.abs(Math.hypot(v.y-wrap.y,v.z-wrap.z)-barRadius);if(gap<tailSurfaceGap){tailSurfaceGap=gap;tailContact.copy(v);}}
      }
    }
    tailGeometry.attributes.position.needsUpdate=true;tailGeometry.computeVertexNormals();tailTip=group.localToWorld(controls.at(-1).clone());group.localToWorld(tailContact);
  }
  function update(dt=0,context={}){
    dt=clamp(Number(dt)||0,0,.1);time=Number.isFinite(context.time)?context.time:time+dt;lastContext=context;
    const encountered=context.encounter?.type==='monkey'||context.encounter?.kind==='monkey';
    const visible=encountered&&(!context.mode||context.mode==='playing')&&!!context.barPosition;
    group.visible=visible;if(!visible){phase='hidden';contactTime=reachAge=0;wasOnBar=false;if(!encountered){encounterIndex=null;throwAge=Infinity;}return;}
    const key=context.encounter?.index??context.active??0;if(encounterIndex!==key){encounterIndex=key;throwAge=Infinity;contactTime=reachAge=encounterAge=0;wasOnBar=false;launchContactGap=null;}
    encounterAge+=dt;
    if(Number.isFinite(throwAge))throwAge+=dt;
    read(context.barPosition,lastBar);read(context.barAxis||{x:0,y:0,z:1},axis).normalize();vertical.set(0,1,0).addScaledVector(axis,-axis.y).normalize();const across=axis.clone().negate();forward.crossVectors(across,vertical).normalize();
    group.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(across,vertical,forward));group.position.copy(lastBar).addScaledVector(axis,.47).addScaledVector(vertical,-.76);group.updateMatrixWorld(true);
    supportTarget.copy(lastBar).addScaledVector(axis,.55);tailWrap.copy(lastBar).addScaledVector(axis,.40);barRadius=Math.max(.015,Number(context.barRadius)||.03);
    if(context.heroContact)read(context.heroContact,contactTarget);else read(context.heroPosition,contactTarget).add(new THREE.Vector3(0,1.10,.25));
    read(context.heroPosition,lastHero);
    const onBar=context.active===undefined||context.encounter?.index===undefined||Number(context.active)===Number(context.encounter.index);
    if(onBar&&!wasOnBar){reachStartLocal.copy(group.worldToLocal(point(wrists[FREE])));reachAge=0;}wasOnBar=onBar;
    const charge=onBar?clamp(Number(context.charge)||0,0,1):0,preparing=!Number.isFinite(throwAge),drive=Number.isFinite(throwAge)?Math.exp(-(((throwAge-.085)/.09)**2)):0,recoil=Number.isFinite(throwAge)?Math.exp(-(((throwAge-.31)/.22)**2)):0;
    reachAge=onBar&&preparing?reachAge+dt:0;
    const contactLocal=group.worldToLocal(contactTarget.clone()),follow=onBar?clamp(contactLocal.z,-.24,.24):Math.sin(time*.7)*.025;lastBodyFollow=follow;
    body.position.set(0,.075+Math.abs(follow)*.18+charge*.044+drive*.035-recoil*.030,follow*.86);
    body.rotation.set(clamp(follow*.50-charge*.10+drive*.20-recoil*.12,-.35,.35),0,Math.sin(time*1.5)*.014);
    const legLoad=preparing?.40+charge*.80:.40+recoil*.55-drive*.35;
    for(let i=0;i<2;i++){
      hips[i].rotation.set(Math.PI-.50-legLoad*.45+(i?.06:-.06),0,(i?1:-1)*.10);
      knees[i].rotation.x=.65+legLoad*.72-drive*.35;ankles[i].rotation.x=-Math.PI/2-.16*legLoad;
      hands[i].morphTargetInfluences[0]=i===SUPPORT?1:preparing?.12:clamp(.2-throwAge,0,1);
    }
    group.updateMatrixWorld(true);
    const aim=body.worldToLocal(lastHero.clone().add(new THREE.Vector3(0,1.22,0))).sub(head.position);head.rotation.y=clamp(Math.atan2(aim.x,aim.z),-.65,.65);head.rotation.x=clamp(-Math.atan2(aim.y,Math.hypot(aim.x,aim.z)),-.32,.28);
    const blink=(time+1.17)%5.2;headMesh.morphTargetInfluences[0]=blink<.13?Math.sin(blink/.13*Math.PI)**2:0;
    const restHand=group.localToWorld(onBar?reachStartLocal.clone():new THREE.Vector3(.15,.52+.025*Math.sin(time*7),.14));
    const freeTarget=restHand.clone().lerp(contactTarget,onBar?smooth(0,.18,reachAge):0);
    if(!preparing){
      const peel=smooth(.035,.16,throwAge),release=launchContact.clone().addScaledVector(launchVelocity,Math.min(throwAge,.045)*.88).addScaledVector(vertical,drive*.05);
      const wave=group.localToWorld(new THREE.Vector3(.13,.56+.045*Math.sin(time*7),.12));freeTarget.copy(release).lerp(wave,peel);
      phase=throwAge<.22?'assist':throwAge<1.8?'wave':'rest';
    }else phase=onBar?(reachAge<.18?'reach':charge>.08?'prepare':'contact'):'watch';
    solve(SUPPORT,supportTarget);solve(FREE,freeTarget);
    const gap=point(wrists[FREE]).distanceTo(contactTarget);contactTime=preparing&&onBar&&gap<.035?contactTime+dt:preparing?0:contactTime;
    // A rare, held banana inspection happens only after the hero has left. It
    // never replaces the loading/contact gesture or spawns objects/particles.
    const previewSnack=!onBar&&Number(key)%24===5&&encounterAge>.25&&encounterAge<1.45;
    const snack=previewSnack||!preparing&&throwAge>2.8&&Math.sin(time*.62)>.6;banana.visible=snack;
    if(snack){const mouth=body.localToWorld(new THREE.Vector3(.060,.32,.16));solve(FREE,mouth);hands[FREE].morphTargetInfluences[0]=.40;phase='banana';}
    poseTail();poseCount++;
  }
  function assist({position,velocity,duration,heroContact}={}){
    launchContact.copy(heroContact?read(heroContact):contactTarget);read(velocity,launchVelocity);throwAge=0;assistCount++;launchContactGap=point(wrists[FREE]).distanceTo(launchContact);
    if(position)read(position,lastHero);phase='assist';banana.visible=false;
  }
  function reset(){group.visible=false;phase='hidden';throwAge=Infinity;contactTime=reachAge=encounterAge=0;wasOnBar=false;launchContactGap=null;encounterIndex=null;assistCount=0;}
  function debug(){
    group.updateMatrixWorld(true);const paws=[point(wrists[FREE]),point(wrists[SUPPORT])],supportGap=paws[1].distanceTo(supportTarget),contactGap=paws[0].distanceTo(contactTarget);let meshes=0,triangles=0;group.traverse(o=>{if(o.isMesh){meshes++;triangles+=(o.geometry.index?.count||o.geometry.attributes.position.count)/3;}});
    const arms=shoulders.map((s,i)=>{const shoulder=point(s),elbow=point(elbows[i]),palm=point(wrists[i]);return {role:i===SUPPORT?'support':'contact',shoulder:shoulder.toArray(),elbow:elbow.toArray(),palm:palm.toArray(),upperLength:shoulder.distanceTo(elbow),foreLength:elbow.distanceTo(palm)};});
    return {visible:group.visible,phase,time,encounter:encounterIndex,assists:assistCount,throwAge:Number.isFinite(throwAge)?throwAge:null,contactTime,launchContactGap,paws:paws.map(p=>p.toArray()),arms,supportTarget:supportTarget.toArray(),contactTarget:contactTarget.toArray(),supportGap,contactGap,tailGrip:tailWrap.toArray(),tailContact:tailContact.toArray(),tailSurfaceGap,tailTip:tailTip.toArray(),body:point(body).toArray(),meshes,triangles,poseCount,pooled:true};
  }
  function dispose(){scene.remove(group);const geometries=new Set(),materials=new Set();group.traverse(o=>{if(o.isMesh){geometries.add(o.geometry);materials.add(o.material);}});for(const g of geometries)g.dispose();for(const m of materials)m.dispose();map.dispose();}
  return {group,update,assist,reset,debug,dispose};
}
