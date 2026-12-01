// Historical authored-render reference; active Pixel14 is verified separately.
import {CHARACTER_RENDER_MODE,CHARACTER_RENDER_PROFILE,expectedCharacterTextureCount,requiredCharacterTextureFiles} from '../src/legacy-character-render-profile.js';
import test from 'node:test';
import {installLegacyWardrobeForAuthoring} from '../../tools/legacy_wardrobe_authoring.mjs';
import assert from 'node:assert/strict';
import * as THREE from '../node_modules/three/build/three.module.js';
import {createHero,createHeroAsync,poseHero,getCOM,getInertia,getInertiaAboutAxis,COM_Y} from '../src/player.js';
import {createFaceGeometry} from '../src/face-geometry.js';
import {createFrontSurfaceSampler} from '../src/geometry-surface.js';
import {BODY_REST_LENGTH,attachedAngleLimit} from '../src/flight.js';
import chargedMonkeyGrip from './fixtures/charged-monkey-grip.json' with {type:'json'};
import nativeWaistOcclusion from './fixtures/native-waist-occlusion.json' with {type:'json'};
import authoredWaistOwnership from './fixtures/authored-waist-ownership.json' with {type:'json'};
import authoredSleeveOpening from './fixtures/authored-sleeve-opening.json' with {type:'json'};
import authoredShoulderNormal from './fixtures/authored-shoulder-normal.json' with {type:'json'};
import authoredShoulderPose from './fixtures/authored-shoulder-pose.json' with {type:'json'};
import nativeContours from './fixtures/native-forearm-contours.json' with {type:'json'};
import childSourceBind from './fixtures/child-forearm-bind.json' with {type:'json'};
import {assertChildSourceGeometry,assertChildBareSkin,assertChildShoulderOcclusion} from './helpers/child-source-contract.mjs';
import {typedSkinTriangleHash,typedSkinGeometryHash} from './helpers/forearm-contours.mjs';
import shirtShoulderFlight from './fixtures/shirt-shoulder-flight.json' with {type:'json'};
import {prepareCharacterSurfaces,makeGarmentMaterial,characterSurfaceStats} from '../src/character-surfaces.js';


function assertWardrobeSeams(hero){
  let joined=0;
  for(const mesh of hero.userData.wardrobe.parts){
    const p=mesh.geometry.attributes.position,groups=new Map();
    for(let i=0;i<p.count;i++){
      const key=[p.getX(i),p.getY(i),p.getZ(i)].map(v=>Math.round(v*1e6)).join(',');
      if(!groups.has(key))groups.set(key,[]);groups.get(key).push(i);
    }
    for(const ids of groups.values())if(ids.length>1){
      const first=mesh.getVertexPosition(ids[0],new THREE.Vector3());
      for(const id of ids.slice(1))assert(first.distanceTo(mesh.getVertexPosition(id,new THREE.Vector3()))<1e-6,'native UV islands cannot pull apart at a cloth seam');joined++;
    }
  }
  assert(joined>100,'the test actually covers the native split UV seams');
}

const world=object=>object.getWorldPosition(new THREE.Vector3());
const com=new THREE.Vector3(3,4,-1);

function assertSamePreparedActor(synchronous,asynchronous,character){
  const collect=hero=>{const meshes=[];hero.traverseVisible(object=>{if(object.isMesh)meshes.push(object);});return meshes;};
  const a=collect(synchronous),b=collect(asynchronous);assert.equal(a.length,b.length);
  for(let i=0;i<a.length;i++){
    assert.equal(a[i].name,b[i].name);assert.deepEqual(a[i].matrixWorld.elements,b[i].matrixWorld.elements);
    const x=a[i].geometry,y=b[i].geometry;
    assert.deepEqual(Object.keys(x.attributes),Object.keys(y.attributes));
    for(const key of Object.keys(x.attributes))assert.deepEqual(x.attributes[key].array,y.attributes[key].array,`${character}: ${key} stays byte-identical`);
    assert.deepEqual(x.index?.array,y.index?.array);
    for(const key of Object.keys(x.morphAttributes))for(let target=0;target<x.morphAttributes[key].length;target++)assert.deepEqual(x.morphAttributes[key][target].array,y.morphAttributes[key][target].array);
  }
  assert.deepEqual(getCOM(synchronous).toArray(),getCOM(asynchronous).toArray());
  assert.equal(getInertia(synchronous),getInertia(asynchronous));
}

test('cooperative actor preparation yields throughout assembly and preserves every visible geometry attribute',async()=>{
  for(const character of['marc','claire']){
    const synchronous=createHero(character),events=[],heartbeatStages=new Set();let stage='prepare';
    const heartbeat=setInterval(()=>heartbeatStages.add(stage),0);
    let asynchronous;
    try{asynchronous=await createHeroAsync(character,{onProgress:event=>{events.push(event);stage=event.stage;}});}
    finally{clearInterval(heartbeat);}
    assert(heartbeatStages.size>8,'the event loop runs between actual head, limb and wardrobe construction chunks');
    assert.equal(events[0].progress,0);assert.equal(events.at(-1).progress,1);
    for(let i=1;i<events.length;i++){assert(events[i].progress>events[i-1].progress);assert.equal(events[i].completed,i);}
    assertSamePreparedActor(synchronous,asynchronous,character);
  }
});

test('simultaneous Marc and Claire preparation keeps every actor geometry and physical reference independent',async()=>{
  const actors=await Promise.all(['marc','claire'].map(character=>createHeroAsync(character,{yieldControl:()=>new Promise(resolve=>setTimeout(resolve,0))})));
  for(const actor of actors)assertSamePreparedActor(createHero(actor.userData.char),actor,actor.userData.char);
  assert.notEqual(actors[0].userData.skeleton.body,actors[1].userData.skeleton.body);
  assert.notEqual(actors[0].userData.wardrobe.skeleton,actors[1].userData.wardrobe.skeleton);
});

test('the projected brow sampler returns the exact original Three front-face ray intersection',()=>{
  for(const female of[false,true]){
    const geometry=createFaceGeometry({female}),sample=createFrontSurfaceSampler(geometry),mesh=new THREE.Mesh(geometry,new THREE.MeshBasicMaterial()),ray=new THREE.Raycaster();mesh.updateMatrixWorld(true);
    for(const key of['leftBrow','rightBrow']){
      const [cx,cy,cz]=geometry.userData.landmarks[key];
      for(const dx of[-.033,-.015,0,.015,.033])for(const dy of[0,.006]){
        ray.set(new THREE.Vector3(cx+dx,cy+dy,1),new THREE.Vector3(0,0,-1));
        assert.equal(sample(cx+dx,cy+dy,cz),ray.intersectObject(mesh,false)[0]?.point.z??cz);
      }
    }
    geometry.dispose();mesh.material.dispose();
  }
});
function figure(hero,twist=0,type='twist'){
  hero.rotation.y=Math.PI/2;hero.position.copy(com).add(new THREE.Vector3(0,-COM_Y,0));
  poseHero(hero,.4,'fly',0,{phase:'apex',flightT:.4,duration:1.9,grabArmed:false,velocity:{x:6,y:2},com,
    figure:{type,phase:'active',age:.35,fold:type==='tuck'?1:0,pitch:.4,twist,rates:{pitch:4,twist:5}}});
}

test('a true 360 degree longitudinal twist rotates the actual rig around its tilted long axis',()=>{
  for(const character of ['marc','claire']){
    const hero=createHero(character),rig=hero.userData.skeleton;
    const frozen=twist=>{
      hero.rotation.set(0,Math.PI/2,0);hero.position.copy(com).add(new THREE.Vector3(0,-COM_Y,0));
      // Ordinary air at one fixed instant freezes all internal articulation.
      // Live figures deliberately change their joints with turn progress.
      poseHero(hero,.4,'fly',0,{phase:'apex',flightT:.4,duration:1.9,velocity:{x:6,y:2},com,attitudeAngle:.4,twistAngle:twist});
    };
    frozen(0);
    const up=new THREE.Vector3(0,1,0).transformDirection(rig.body.matrixWorld),front=new THREE.Vector3(0,0,1).transformDirection(rig.body.matrixWorld),initial=rig.body.quaternion.clone();
    const axial=getInertiaAboutAxis(hero,up);
    for(const twist of[0,Math.PI/2,Math.PI,Math.PI*1.5,Math.PI*2]){
      frozen(twist);const state=hero.userData.motionRig;
      assert(new THREE.Vector3(0,1,0).transformDirection(rig.body.matrixWorld).distanceTo(up)<1e-10,'twist follows the pitched longitudinal axis, not world-up');
      assert(getCOM(hero).distanceTo(com)<1e-6,'the figure cannot move the ballistic COM');
      assert(Math.abs(getInertiaAboutAxis(hero,up)-axial)<1e-9,'a rigid axial rotation does not change its own axial inertia');
      assert(Math.abs(new THREE.Quaternion(...state.bodyQuaternion).length()-1)<1e-10);
      for(let side=0;side<2;side++){
        assert(Math.abs(world(rig.shoulders[side]).distanceTo(world(rig.elbows[side]))-rig.upperArm*rig.size)<1e-9);
        assert(Math.abs(world(rig.elbows[side]).distanceTo(world(rig.wrists[side]))-rig.forearm*rig.size)<1e-9);
      }
      if(twist===Math.PI/2)assert(Math.abs(new THREE.Vector3(0,0,1).transformDirection(rig.body.matrixWorld).dot(front))<1e-9,'the torso actually presents its side at a quarter twist');
    }
    assert(rig.body.quaternion.angleTo(initial)<1e-6,'one full turn ends at the same orientation');
    assert.equal(hero.userData.motionRig.twist,Math.PI*2,'the unwrapped turn is retained separately from its quaternion');
  }
});

test('all six live figure families may change inertia while each articulated pose remains covariant',()=>{
  const rotation=new THREE.Quaternion().setFromEuler(new THREE.Euler(.6,.4,-.3));
  for(const character of['marc','claire']){
    const hero=createHero(character),rig=hero.userData.skeleton;
    for(const type of['tuck','layout','twist','pike','star','corkscrew']){
      const inertias=[];
      for(const progress of[0,.25,.5,.75,1]){
        const longitudinal=['twist','star','corkscrew'].includes(type);
        hero.rotation.set(0,Math.PI/2,0);hero.position.copy(com).add(new THREE.Vector3(0,-COM_Y,0));
        poseHero(hero,.4,'fly',0,{phase:'apex',flightT:.6,duration:1.9,velocity:{x:6,y:2},com,
          figure:{type,phase:'active',age:.5,fold:type==='tuck'?1:type==='pike'?.65:type==='corkscrew'?.38:0,pitch:.4+(longitudinal?0:progress*Math.PI*2),twist:longitudinal?progress*Math.PI*2:0,rates:{pitch:4,twist:5}}});
        const axis=new THREE.Vector3(0,1,0).transformDirection(rig.body.matrixWorld),inertia=getInertiaAboutAxis(hero,axis);
        assert(Number.isFinite(inertia)&&inertia>0);assert(getCOM(hero).distanceTo(com)<1e-6);
        inertias.push(inertia);
        hero.quaternion.premultiply(rotation);hero.position.set(11,-4,2);hero.updateMatrixWorld(true);
        assert(Math.abs(getInertiaAboutAxis(hero,axis.applyQuaternion(rotation))-inertia)<1e-9,`${type}: changing world placement preserves the inertia of that same articulated pose`);
      }
      assert(Math.max(...inertias)-Math.min(...inertias)>1e-6,`${type}: follow-through changes the actual pose rather than freezing every joint through its turn`);
    }
  }
});

test('three-axis hips spread the real legs while native trouser UV seams remain joined',()=>{
  const hero=createHero('claire'),rig=hero.userData.skeleton,source=structuredClone(hero.userData.motionState);
  Object.assign(source,{spine:-.25,thighs:[.8,.8],knees:[-.02,-.02],hipAbduction:[.65,.65],hipTurnout:[.15,.15],anchor:0,handGrip:0});
  hero.position.copy(com).add(new THREE.Vector3(0,-COM_Y,0));
  poseHero(hero,.4,'fly',0,{phase:'apex',flightT:.4,duration:1.6,com,figurePose:source,figure:{type:'layout',phase:'active',age:0,pitch:0,twist:0}});
  assert(rig.body.worldToLocal(world(rig.knees[0])).x<-.20);assert(rig.body.worldToLocal(world(rig.knees[1])).x>.20);
  assertWardrobeSeams(hero);assert(getCOM(hero).distanceTo(com)<1e-6);
});

test('arbitrary-axis inertia rotates covariantly and separates longitudinal and somersault axes',()=>{
  const hero=createHero('marc');figure(hero,.7,'layout');
  const axis=new THREE.Vector3(0,1,0).transformDirection(hero.userData.skeleton.body.matrixWorld),long=getInertiaAboutAxis(hero,axis),across=getInertiaAboutAxis(hero,[0,0,1]);
  assert(long>0&&long<across*.4,'a long body has much lower inertia about its own long axis');
  const rotation=new THREE.Quaternion().setFromEuler(new THREE.Euler(.6,.4,-.3));hero.quaternion.premultiply(rotation);hero.position.set(11,-4,2);hero.updateMatrixWorld(true);
  assert(Math.abs(getInertiaAboutAxis(hero,axis.applyQuaternion(rotation))-long)<1e-10,'changing world placement cannot change anatomical inertia');
  assert.throws(()=>getInertiaAboutAxis(hero,[0,0,0]),RangeError);
});

test('two-hand catching preserves actual grips after a completed twist and rejects a sideways torso',()=>{
  for(const character of ['marc','claire']){
    const hero=createHero(character),rig=hero.userData.skeleton;hero.rotation.y=Math.PI/2;
    for(const theta of[-.5,0,.5])for(const residual of[-.12,0,.12]){
      const bar=new THREE.Vector3(2,4,0),R=BODY_REST_LENGTH*rig.size,center=bar.clone().add(new THREE.Vector3(R*Math.sin(theta),-R*Math.cos(theta),0));
      hero.position.copy(center).add(new THREE.Vector3(0,-COM_Y,0));const root=hero.position.clone();
      const grips=[bar.clone().add(new THREE.Vector3(0,0,hero.userData.gripSpan)),bar.clone().add(new THREE.Vector3(0,0,-hero.userData.gripSpan))];
      poseHero(hero,2,'swing',0,{phase:'catch',catchAge:.6,attitudeAngle:theta,twistAngle:Math.PI*2+residual,bodySwingAngle:theta,com:center,gripTargets:grips});
      assert(hero.userData.motionRig.handErrors.every(error=>error<1e-6),'each real palm meets its actual world-space bar anchor');
      assert(getCOM(hero).distanceTo(center)<1e-6);assert(hero.position.distanceTo(root)<1e-12);
    }
    const bar=new THREE.Vector3(0,4,0),center=bar.clone().add(new THREE.Vector3(0,-BODY_REST_LENGTH*rig.size,0));hero.position.copy(center).add(new THREE.Vector3(0,-COM_Y,0));
    poseHero(hero,2,'swing',0,{phase:'swing',attitudeAngle:0,twistAngle:Math.PI/2,bodySwingAngle:0,com:center,gripBar:bar});
    assert.equal(hero.userData.motionRig.gripReachable,false,'IK must not conceal a body that has not opened toward the receiver');
    assert.equal(hero.userData.motionRig.twist,Math.PI/2,'the renderer cannot reset the unfinished twist to force a catch');
  }
});

test('native trousers replace overlapping thigh and short shells with normalized skinning',()=>{
  for(const character of['marc','claire']){
    const hero=createHero(character),rig=hero.userData.skeleton,wardrobe=hero.userData.wardrobe;
    assert.equal(wardrobe.parts.length,3);assert.equal(rig.shorts.length,0);
    for(const hip of rig.hips)assert.equal(hip.children.filter(child=>child.isMesh).length,0,'there is no hidden upper-leg shell left to penetrate the trousers');
    for(const mesh of wardrobe.parts){
      assert(mesh.isSkinnedMesh);const g=mesh.geometry,weights=g.attributes.skinWeight,joints=g.attributes.skinIndex;
      for(let i=0;i<weights.count;i++){
        assert(Math.abs(weights.getX(i)+weights.getY(i)+weights.getZ(i)+weights.getW(i)-1)<1e-6);
        for(let k=0;k<4;k++){assert(joints.array[i*4+k]<wardrobe.bones.length);assert(weights.array[i*4+k]>=0,'proxy coefficients cannot become negative skinning influences');}
        assert(mesh.getVertexPosition(i,new THREE.Vector3()).toArray().every(Number.isFinite));
      }
    }
  }
});

test('the physical attached stop leaves real scapular reserve through the recorded loaded monkey charge',()=>{
  const hero=createHero(chargedMonkeyGrip.character),rig=hero.userData.skeleton;
  for(const snapshot of chargedMonkeyGrip.frames){
    const context=structuredClone(snapshot.context),delta=Math.atan2(Math.sin(context.attitudeAngle-context.bodySwingAngle),Math.cos(context.attitudeAngle-context.bodySwingAngle));
    const limit=attachedAngleLimit({length:context.bodyLength},rig.size);
    // Reproduce the pose at the actual mechanics' unilateral angular stop.
    // The renderer must not lengthen an arm or move the simulated mass centre.
    context.attitudeAngle+=THREE.MathUtils.clamp(delta,-limit,limit)-delta;
    hero.rotation.y=context.rootYaw;hero.position.set(context.com.x,context.com.y-COM_Y,context.com.z);
    poseHero(hero,40,'swing',0,context);
    const measured=hero.userData.motionRig;
    assert(Math.max(...measured.handErrors)<1e-6,`frame${snapshot.frame}: both real palms must remain on the source bar during charge`);
    assert(measured.comError<1e-6,`frame${snapshot.frame}: the solver cannot move COM to reach`);
    assert(measured.scapularOffsets.every(offset=>(measured.scapularLimit-Math.hypot(...offset))*rig.size>.001),`frame${snapshot.frame}: retain at least1mm of anatomical scapular reserve`);
  }
});

test('the short-radius attached stop preserves real hand contact through a fully charged monkey suspension',()=>{
  for(const character of['marc','claire']){
    const hero=createHero(character),size=hero.userData.skeleton.size;hero.rotation.y=Math.PI/2;
    for(const radius of[1.02,1.035,1.06,1.08,1.10,1.14,1.28])for(const theta of[-.8,0,.8])for(const sign of[-1,1]){
      const length=radius*size,bar=new THREE.Vector3(200,4,0),center=bar.clone().add(new THREE.Vector3(length*Math.sin(theta),-length*Math.cos(theta),0));
      hero.position.copy(center).add(new THREE.Vector3(0,-COM_Y,0));
      const grips=[{x:bar.x,y:bar.y,z:.34*size},{x:bar.x,y:bar.y,z:-.34*size}];
      poseHero(hero,50,'swing',0,{phase:'anticipation',com:center,bodyLength:length,bodySwingAngle:theta,bodySwingOmega:1.2,
        attitudeAngle:theta+sign*attachedAngleLimit({length},size),theta,omega:1.2,gripTargets:grips,
        holding:true,charging:true,chargeProgress:1,monkeyCharge:1,anticipation:1,setEffort:1,catchAge:1.1,
        encounter:{type:'monkey'},lookTarget:{x:bar.x+.2,y:bar.y-.6,z:.55}});
      const actual=hero.userData.motionRig,label=`${character} radius ${radius} angle ${theta} sign ${sign}`;
      assert(Math.max(...actual.handErrors)<1e-5,`${label}: an admitted attached posture keeps both real palms on the bar`);
      assert(actual.comError<5e-6,`${label}: hand contact cannot move the physical COM`);
      assert(actual.scapularOffsets.every(offset=>(actual.scapularLimit-Math.hypot(...offset))*size>.001),`${label}: at least 1mm of real scapular reserve remains`);
    }
  }
});

test('continuous exposed elbows and native trousers follow the real rig through deep folds',()=>{
  for(const character of['marc','claire']){
    const hero=createHero(character),rig=hero.userData.skeleton,source=structuredClone(hero.userData.motionState);
    for(const flexion of[Math.PI/3,Math.PI*2/3]){
      Object.assign(source,{spine:-.12,thighs:[.9,.9],knees:[-flexion,-flexion],hands:[[-.25,1.35,.42],[.25,1.35,.42]],anchor:0,handGrip:0});
      poseHero(hero,.5,'fly',0,{phase:'apex',com,figurePose:source,figure:{type:'tuck',phase:'active',age:0,pitch:.3,twist:.5}});
      assert.equal(rig.limbSurfaces.length,0,'the upper body and both exposed arms now share one authored anatomical skin mesh');
      const skin=hero.userData.wardrobe.parts.find(part=>part.name==='Native chest');
      const skinBones=new Set(),joints=skin.geometry.attributes.skinIndex,weights=skin.geometry.attributes.skinWeight;
      for(let i=0;i<joints.array.length;i++)if(weights.array[i]>.001)skinBones.add(joints.array[i]);
      for(const bone of[3,4,5,6,7,8])assert(skinBones.has(bone),'the native skin still follows both real upper arms, forearms and wrist straps after covered faces are omitted');
      assertWardrobeSeams(hero);
      for(const surface of rig.limbSurfaces){
        const geometry=surface.mesh.geometry,{rows,segments,kind}=geometry.userData.limbSurface,p=geometry.attributes.position,n=geometry.attributes.normal,center=new THREE.Vector3();
        for(let seg=0;seg<segments;seg++)center.add(new THREE.Vector3().fromBufferAttribute(p,rows*(segments+1)+seg));
        center.divideScalar(segments);surface.mesh.localToWorld(center);
        const side=rig.limbSurfaces.filter(part=>part.mesh.geometry.userData.limbSurface.kind===kind).indexOf(surface);
        assert(center.distanceTo(world(kind==='arm'?rig.wrists[side]:rig.ankles[side]))<1e-6,'the continuous surface ends at the same physical wrist/ankle');
        for(let row=0;row<=rows;row++){
          const first=row*(segments+1),last=first+segments;
          assert(new THREE.Vector3().fromBufferAttribute(p,first).distanceTo(new THREE.Vector3().fromBufferAttribute(p,last))<1e-7,'there is no longitudinal split in the folded surface');
          assert(new THREE.Vector3().fromBufferAttribute(n,first).distanceTo(new THREE.Vector3().fromBufferAttribute(n,last))<1e-6,'the surface has no normal seam');
        }
        assert([...p.array,...n.array].every(Number.isFinite));
      }
      assert(getCOM(hero).distanceTo(com)<1e-6);
    }
  }
});

test('authored shirt seams stay closed through overhead, spread and folded-arm poses',()=>{
  for(const character of['marc','claire']){
    const hero=createHero(character);
    for(const type of['idle','swing','tuck','star','pike']){
      const state=['idle','swing'].includes(type)?type:'fly';
      poseHero(hero,1,state,0,state==='fly'?{phase:'apex',flightT:.4,duration:1.9,figure:{type,phase:'active',age:.5,fold:type==='tuck'?1:0,pitch:.5,twist:.8}}:{});
      assertWardrobeSeams(hero);
      const shirt=hero.userData.wardrobe.parts.find(part=>part.name==='Native top');
      assert(shirt.geometry.index.count/3>2500,'the shirt is the authored garment with its real collar and sleeves');
    }
  }
});

test('native trousers follow the pelvis while the chest folds and twists above them',()=>{
  const hero=createHero('marc'),rig=hero.userData.skeleton,source=structuredClone(hero.userData.motionState),samples=new Map();
  const mesh=hero.userData.wardrobe.parts.find(part=>part.name==='Native bottom'),g=mesh.geometry;
  for(const spine of[-.25,.20]){
    Object.assign(source,{spine,spineTwist:.15,pelvisTwist:spine<0?-.08:.12,anchor:0});
    poseHero(hero,.5,'fly',0,{phase:'apex',com,figurePose:source,figure:{type:'layout',phase:'active',age:0,pitch:.3,twist:.7}});
    let checked=0;
    for(let i=0;i<g.attributes.position.count;i++){
      const j=g.attributes.skinIndex,w=g.attributes.skinWeight;let independent=0;
      for(let k=0;k<4;k++)if(j.array[i*4+k]===0||j.array[i*4+k]>=9)independent+=w.array[i*4+k];
      if(independent<.999999)continue;
      const actual=rig.pelvis.worldToLocal(mesh.localToWorld(mesh.getVertexPosition(i,new THREE.Vector3())));
      if(samples.has(i))assert(actual.distanceTo(samples.get(i))<1e-6,'changing the chest cannot pull the trousers away from their pelvis/leg chain');else samples.set(i,actual);
      checked++;
    }
    assert(checked>200);assert(getCOM(hero).distanceTo(com)<1e-6);
  }
});

test('cached bounds follow the real deformed limbs, sleeves and shirt after a pose change',()=>{
  const hero=createHero('claire'),rig=hero.userData.skeleton,source=structuredClone(hero.userData.motionState);
  new THREE.Box3().setFromObject(hero);
  Object.assign(source,{spine:-.25,spineTwist:.15,thighs:[1.1,1.1],knees:[-1.6,-1.6],hands:[[-.25,1.35,.42],[.25,1.35,.42]],anchor:0});
  poseHero(hero,.5,'fly',0,{phase:'apex',com,figurePose:source,figure:{type:'tuck',phase:'active',age:0,pitch:.3,twist:.5}});
  for(const surface of[...rig.limbSurfaces,...rig.raglanSleeves,...rig.waistSurfaces]){
    const g=surface.mesh.geometry,actual=new THREE.Box3().setFromBufferAttribute(g.attributes.position);
    assert(g.boundingBox,'the first scene query created a cached bound');
    assert(g.boundingBox.min.distanceTo(actual.min)<1e-7&&g.boundingBox.max.distanceTo(actual.max)<1e-7,'later camera queries must see the current cloth and limb vertices, not the earlier straight pose');
  }
  for(const mesh of hero.userData.wardrobe.parts){
    const actual=new THREE.Box3();for(let i=0;i<mesh.geometry.attributes.position.count;i++)actual.expandByPoint(mesh.getVertexPosition(i,new THREE.Vector3()));
    assert(mesh.boundingBox.containsBox(actual),'cached clothing bounds conservatively contain the current skinned vertices');
  }
});

test('bone envelopes contain all native vertices through extreme figures without skinning them for camera queries',()=>{
  for(const character of['marc','claire']){
    const hero=createHero(character),rig=hero.userData.skeleton;hero.rotation.y=Math.PI/2;hero.position.copy(com).add(new THREE.Vector3(0,-COM_Y,0));
    for(const type of['tuck','layout','twist','pike','star','corkscrew'])for(const turn of[0,Math.PI/2,Math.PI]){
      const originals=hero.userData.wardrobe.parts.map(mesh=>mesh.getVertexPosition);
      for(const mesh of hero.userData.wardrobe.parts)mesh.getVertexPosition=()=>{throw new Error('camera bounds must not reskin the full native mesh');};
      poseHero(hero,.8,'fly',0,{phase:'apex',com,figure:{type,phase:'active',age:.6,pitch:turn,twist:turn,fold:type==='tuck'?1:.65}});
      const cameraBounds=new THREE.Box3().setFromObject(hero);
      for(const [i,mesh]of hero.userData.wardrobe.parts.entries()){
        mesh.getVertexPosition=originals[i];
        assert.equal(mesh.geometry.morphAttributes.position?.length||0,0,'native cloth and upper-body skin use only their real skeletal deformation');
        const point=new THREE.Vector3();
        for(let vertex=0;vertex<mesh.geometry.attributes.position.count;vertex++){
          mesh.getVertexPosition(vertex,point);
          assert(mesh.boundingBox.containsPoint(point),`${character} ${type}: every real native vertex stays inside its bone envelope`);
        }
      }
      const precise=new THREE.Box3().setFromObject(hero,true);
      assert(cameraBounds.containsBox(precise),'conservative camera bounds cannot clip a posed body, face, hand, hair or shoe morph');
      assert(getCOM(hero).distanceTo(com)<5e-6);
    }
    for(const distance of[1000,100000]){
      const far=new THREE.Vector3(distance,4,-distance);hero.position.copy(far).add(new THREE.Vector3(0,-COM_Y,0));
      poseHero(hero,.8,'fly',0,{phase:'apex',com:far,figure:{type:'layout',phase:'active',age:.6,pitch:Math.PI/2,twist:.7,fold:0}});
      for(const mesh of hero.userData.wardrobe.parts)for(let i=0;i<mesh.geometry.attributes.position.count;i++)assert(mesh.boundingBox.containsPoint(mesh.getVertexPosition(i,new THREE.Vector3())),'Float32 weight sums cannot escape the bounds when the root is translated');
    }
    assert.equal(rig.upperArm,.43);assert.equal(rig.forearm,.38);
  }
});


test('character preparation follows the active file-map profile and solid garments',async()=>{
  const prepared=await prepareCharacterSurfaces();assert.equal(prepared.expected,expectedCharacterTextureCount());
  assert.equal(prepared.loaded,0,'Node uses deterministic local fallbacks instead of pretending to load browser textures');assert.deepEqual(prepared.failed,[]);
  const keys=['marc-top','marc-bottom','claire-top','claire-bottom'];
  assert.equal(prepared.mode,CHARACTER_RENDER_MODE);assert.deepEqual(prepared.files,requiredCharacterTextureFiles());
  for(const key of keys){const material=makeGarmentMaterial(key);assert.equal(material.userData.garment,key);assert.equal(material.type,CHARACTER_RENDER_PROFILE.fabric);assert.equal(material['is'+CHARACTER_RENDER_PROFILE.fabric],true);assert.equal(material.map,null);assert.equal(!!material.normalMap,false);assert.equal(!!material.roughnessMap,false);}
  assert.deepEqual(characterSurfaceStats().garments,[]);assert.equal(characterSurfaceStats().garmentTextureMode,'solid-'+CHARACTER_RENDER_MODE);
});


test('the actual native skin closes every lower head boundary edge through head movement',()=>{
  for(const character of['marc','claire']){
    const hero=createHero(character),face=hero.userData.face,skin=hero.userData.wardrobe.parts.find(part=>part.name==='Native chest');
    hero.rotation.y=.28;hero.userData.skeleton.head.rotation.set(-.10,.18,0);hero.updateMatrixWorld(true);
    const fp=face.geometry.attributes.position,fi=face.geometry.index.array,sp=skin.geometry.attributes.position,si=skin.geometry.index.array;
    const key=v=>v.toArray().map(x=>Math.round(x*1e6)).join(','),faceEdges=new Map(),skinEdges=new Map();
    const addEdges=(p,index,map)=>{for(let i=0;i<index.length;i+=3)for(let c=0;c<3;c++){
      const ia=index[i+c],ib=index[i+(c+1)%3],a=new THREE.Vector3().fromBufferAttribute(p,ia),b=new THREE.Vector3().fromBufferAttribute(p,ib),k=[key(a),key(b)].sort().join('|');
      if(!map.has(k))map.set(k,{count:0,ia,ib});map.get(k).count++;
    }};
    addEdges(fp,fi,faceEdges);addEdges(sp,si,skinEdges);
    const posed=Array.from({length:sp.count},(_,i)=>skin.localToWorld(skin.getVertexPosition(i,new THREE.Vector3())));
    const closest=point=>{let best=-1,distance=Infinity;for(let i=0;i<posed.length;i++){const d=posed[i].distanceToSquared(point);if(d<distance){distance=d;best=i;}}assert(Math.sqrt(distance)<2e-6,'there is a real skin vertex at the moving head edge');return best;};
    let checked=0;
    for(const edge of faceEdges.values())if(edge.count===1&&fp.getY(edge.ia)<-.17&&fp.getY(edge.ib)<-.17){
      const a=closest(face.localToWorld(new THREE.Vector3().fromBufferAttribute(fp,edge.ia))),b=closest(face.localToWorld(new THREE.Vector3().fromBufferAttribute(fp,edge.ib)));
      const k=[key(new THREE.Vector3().fromBufferAttribute(sp,a)),key(new THREE.Vector3().fromBufferAttribute(sp,b))].sort().join('|');
      assert.equal(skinEdges.get(k)?.count,1,'the body is the exact complementary surface, not a separate approximate neck ring');checked++;
    }
    assert(checked>10);assert(skin.geometry.userData.nativeNeckMatches>20);
  }
});

function portraitOpeningWitness(hero){
  const rig=hero.userData.skeleton;
  poseHero(hero,0,'idle',0,{phase:'idle',holding:false});hero.rotation.y=-.30;rig.head.rotation.y+=.08;hero.updateMatrixWorld(true);
  const focus=hero.userData.portraitTarget.getWorldPosition(new THREE.Vector3()).add(new THREE.Vector3(0,-.045*rig.size,0));
  const camera=new THREE.PerspectiveCamera(24,.8,.1,10);camera.position.copy(focus).add(new THREE.Vector3(0,.14*rig.size,.68*rig.size/(2*Math.tan(THREE.MathUtils.degToRad(12)))));camera.lookAt(focus);camera.updateMatrixWorld(true);
  return camera;
}

test('the historical native clothing mask retains all six recorded armpit fabric owners on legacy',()=>{
  const hero=createLegacyArmWitness('claire'),camera=portraitOpeningWitness(hero);
  const ray=new THREE.Raycaster();
  for(const [x,y]of[[585,646],[576,660],[591,686],[582,761],[32,626],[33,721]]){
    ray.setFromCamera(new THREE.Vector2(x/640*2-1,1-y/800*2),camera);
    assert.equal(ray.intersectObject(hero,true)[0]?.object.name,'Native top',`the actual cloth must cover the skin at portrait pixel ${x},${y}`);
  }
});

test('FULL designed sleeve openings retain bare skin and real surrounding cloth with three millimetres reserve',()=>{
  const hero=createHero('claire'),camera=portraitOpeningWitness(hero),[top,,skin]=hero.userData.wardrobe.parts,ray=new THREE.Raycaster();
  assert(hero.userData.wardrobe.authoredSource,'exercise the actual authored cap, not its legacy mask');
  assert.equal(hero.userData.wardrobe.renderRigVersion,authoredSleeveOpening.renderRigVersion);
  assert.equal(authoredSleeveOpening.renderRigVersion,21,'the source opening witness must explicitly belong to the current render palette');
  // New positions are pinned to unposed child source exports; the original
  // difficult rays, owners and three-millimetre reserve below stay unchanged.
  assertChildSourceGeometry(hero,childSourceBind,'top');
  assertChildSourceGeometry(hero,childSourceBind,'chest');
  assert.equal(authoredSleeveOpening.historicalBareSamples.length,6);
  for(const sample of authoredSleeveOpening.historicalBareSamples){
    const[x,y]=sample.pixel;ray.setFromCamera(new THREE.Vector2(x/640*2-1,1-y/800*2),camera);
    const hit=ray.intersectObject(hero,true)[0];
    assert.equal(sample.inMappedGarmentFootprint,false,'the source review places this actual body triangle outside the athletic sleeve footprint');
    assertChildBareSkin(hit,skin,childSourceBind.actors[hero.userData.char],sample);
  }
  assert(authoredSleeveOpening.positiveClothSamples.length>=6,'opening ownership also needs surrounding real cloth witnesses');
  for(const sample of authoredSleeveOpening.positiveClothSamples){
    const[x,y]=sample.pixel;ray.setFromCamera(new THREE.Vector2(x/640*2-1,1-y/800*2),camera);
    const hits=ray.intersectObjects([top,skin]),flesh=hits.find(hit=>hit.object===skin);
    assert.equal(hits[0]?.object,top,'the reviewed surrounding fabric is a real first surface');
    assert(flesh&&flesh.distance-hits[0].distance>sample.minimumSkinClearance,'the actual skin retains the original three millimetre reserve beneath fabric');
  }
});

function assertRecordedWaistOwnership({legacy}){
  for(const frame of nativeWaistOcclusion){
    const hero=legacy?createLegacyArmWitness('claire'):createHero('claire');
    assert.equal(!!hero.userData.wardrobe.authoredSource,!legacy,'exercise the intended wardrobe construction');
    if(!legacy)assertChildSourceGeometry(hero,childSourceBind,'bottom');
    hero.position.fromArray(frame.root);hero.rotation.y=Math.PI/2;
    // Freeze the actual articulated film pose; no game trajectory or camera
    // approximation is needed to check which real surface owns these pixels.
    poseHero(hero,frame.t,'fly',0,{phase:'apex',com:frame.com,figurePose:frame.pose,
      figure:{type:frame.type,phase:'active',age:0,pitch:frame.pose.pitch,twist:frame.pose.twist,fold:frame.pose.tuck}});
    const camera=new THREE.PerspectiveCamera(frame.camera.fov,390/844,.1,1000);
    camera.position.fromArray(frame.camera.position);camera.quaternion.fromArray(frame.camera.quaternion);camera.updateMatrixWorld(true);
    const ray=new THREE.Raycaster(),pixels=frame.frame===49?[[224,480]]:frame.frame===22?[[210,310],[220,318]]:[[220,430]];
    for(const [x,y]of pixels){
      ray.setFromCamera(new THREE.Vector2(x/390*2-1,1-y/844*2),camera);
      // The old second "exposed waist" pixel in frame22 actually had native
      // skin 6.95mm ahead of top triangle556. Its measured section transport
      // closes that crossing. The anatomically transported hem now covers
      // 210,315 too; 210,310 is still actual skin outside the hem (no top hit).
      const historicalOwner=frame.frame===49?'Native bottom':frame.frame===42||frame.frame===22&&x===220?'Native top':'Native chest';
      const sample=authoredWaistOwnership.samples.find(sample=>sample.frame===frame.frame&&sample.pixel[0]===x&&sample.pixel[1]===y);
      if(!legacy)assert(sample,'every historical difficult ray has a reviewed FULL successor');
      const hit=ray.intersectObject(hero,true)[0];
      assert.equal(hit?.object.name,legacy?historicalOwner:sample.owner,
        `${legacy?'legacy':'FULL'} frame ${frame.frame}, pixel ${x},${y}: preserve the intended source garment/skin ownership`);
      if(!legacy){
        const mesh=hit.object,points=[hit.face.a,hit.face.b,hit.face.c].map(index=>mesh.getVertexPosition(index,new THREE.Vector3()));
        assert(new THREE.Vector3().crossVectors(points[1].clone().sub(points[0]),points[2].clone().sub(points[0])).length()>1e-9,'the new high waistband covers the ray with a real nondegenerate triangle');
      }
    }
  }
}

test('historical legacy waist pixels retain their original cloth and exposed-skin owners',()=>{
  assertRecordedWaistOwnership({legacy:true});
});

test('FULL high-waisted trousers cover the same recorded hip rays with reviewed actual geometry',()=>{
  assert.equal(authoredWaistOwnership.character,'claire');assert.equal(authoredWaistOwnership.samples.length,4);
  assertRecordedWaistOwnership({legacy:false});
});

function shirtTriangleShaderDot(top,ids,{posedNormal=false}={}){
  const g=top.geometry,points=ids.map(i=>top.localToWorld(top.getVertexPosition(i,new THREE.Vector3())));
  const cross=new THREE.Vector3().crossVectors(points[1].clone().sub(points[0]),points[2].clone().sub(points[0])),shader=new THREE.Vector3();
  assert(cross.length()>1e-9,'the shoulder witness is an actual nondegenerate triangle');
  for(const i of ids){
    if(posedNormal){
      // This is the actual new shader contract: already posed mesh-local
      // normals replace objectNormal AFTER skinnormal, before normalMatrix.
      // Applying the weighted skin matrix here would skin them twice.
      shader.add(new THREE.Vector3().fromBufferAttribute(g.attributes.posedNormal,i).applyMatrix3(new THREE.Matrix3().getNormalMatrix(top.matrixWorld)).normalize());
      continue;
    }
    const weighted=new THREE.Matrix4();weighted.elements.fill(0);
    for(let influence=0;influence<4;influence++){
      const weight=g.attributes.skinWeight.array[i*4+influence],bone=g.attributes.skinIndex.array[i*4+influence],matrix=new THREE.Matrix4().fromArray(top.skeleton.boneMatrices,bone*16);
      for(let component=0;component<16;component++)weighted.elements[component]+=weight*matrix.elements[component];
    }
    weighted.premultiply(top.bindMatrixInverse).multiply(top.bindMatrix);
    shader.add(new THREE.Vector3().fromBufferAttribute(g.attributes.normal,i).applyMatrix3(new THREE.Matrix3().setFromMatrix4(weighted)).applyMatrix3(new THREE.Matrix3().getNormalMatrix(top.matrixWorld)).normalize());
  }
  return cross.normalize().dot(shader.normalize());
}

test('the historical relaxed-arm legacy shirt retains coverage, GPU normal agreement and exact real joints',()=>{
  const hero=createLegacyArmWitness('claire'),apply=(object,value)=>{object.position.fromArray(value.position);object.quaternion.fromArray(value.quaternion);object.scale.fromArray(value.scale);};
  apply(hero,shirtShoulderFlight.root);
  for(const [name,value]of Object.entries(shirtShoulderFlight.joints))apply(hero.getObjectByName(name),value);
  hero.updateMatrixWorld(true);
  const before=hero.userData.skeleton.matrixNodes.map(joint=>joint.matrixWorld.toArray());
  hero.userData.wardrobe.refresh();
  assert.deepEqual(hero.userData.skeleton.matrixNodes.map(joint=>joint.matrixWorld.toArray()),before,'shirt fitting cannot modify a real bone, joint centre or physical mass frame');
  assert(getCOM(hero).distanceTo(new THREE.Vector3(0,COM_Y,0))<1e-6);
  const camera=new THREE.PerspectiveCamera(32,.8,.1,30);camera.position.set(3.3,1.4,3.3);camera.lookAt(0,.45,0);camera.updateMatrixWorld(true);
  const ray=new THREE.Raycaster(),top=hero.userData.wardrobe.parts[0],g=top.geometry;top.skeleton.update();
  for(const [x,y]of shirtShoulderFlight.pixels){
    ray.setFromCamera(new THREE.Vector2(x/640*2-1,1-y/800*2),camera);
    const hit=ray.intersectObjects(hero.userData.wardrobe.parts)[0];assert.equal(hit?.object,top,'the real shirt covers the deltoid at the previously exposed pixel');
    assert(shirtTriangleShaderDot(top,[hit.face.a,hit.face.b,hit.face.c])>.90,'the visible shoulder triangle and its GPU-skinned normals agree instead of producing a black inverted flap');
  }
});

function createNativeShoulderWitness(){
  const witness=authoredShoulderNormal,actor=nativeContours.actors[witness.character],fixture=actor.cases.find(row=>row.nativeFrame===witness.nativeFrame),hero=createHero(witness.character);
  assert(fixture,'the shoulder witness uses its own actor-specific actual native input');
  assert.equal(witness.renderRigVersion,21);assert.equal(hero.userData.wardrobe.renderRigVersion,witness.renderRigVersion);assert.equal(actor.provenance.renderRigVersion,witness.renderRigVersion);
  hero.position.fromArray(fixture.rootPosition);hero.rotation.set(0,fixture.rootYaw,fixture.rootRoll);
  // This is a geometry/normal witness of a recorded authored pose, not a
  // regression golden for the evolving temporal leg choreography. Restore
  // the SHA-pinned final pose while retaining the original root, COM, bar,
  // hand goals and all original matrix/ray/normal/reserve expectations.
  const frozen=authoredShoulderPose;
  assert.equal(frozen.character,witness.character);assert.equal(frozen.nativeFrame,witness.nativeFrame);
  assert.equal(frozen.provenance.sourceFramesSHA256,witness.provenance.nativeFramesSHA256);
  assert.equal(frozen.provenance.sourceBlendSHA256,witness.source.blendSHA256);
  assert.equal(frozen.provenance.sampleTime,fixture.time);
  const source=structuredClone(frozen.pose);
  // actualHands are measured POST-IK, already blended with the bar anchor.
  // Reusing them as input goals would apply that anchor a second time.
  delete source.actualHands;
  const context={...fixture.context,figurePose:source,figure:{type:fixture.type,
    phase:'active',age:0,pitch:source.pitch,twist:source.twist,fold:source.tuck,
    rates:{pitch:source.pitchRate,twist:0}}};
  poseHero(hero,fixture.time,fixture.state,fixture.spin,context);
  for(const key of['thighs','knees','ankles','hipAbduction','hipTurnout'])assert.deepEqual(hero.userData.lastMotion[key],frozen.pose[key],`replay the original authored ${key}, not the new temporal choreography`);
  const rig=hero.userData.skeleton,[top,,skin]=hero.userData.wardrobe.parts,g=top.geometry,reference=fixture.nativePhysicalReference;
  // Retain the exact original shoulder faces, native physical references,
  // camera rays, normal agreement and reserve. Only bind source identity changes.
  assertChildSourceGeometry(hero,childSourceBind,'chest');
  assertChildSourceGeometry(hero,childSourceBind,'top');
  for(const[index,matrix]of Object.entries(reference.worldMatrices))assert(Math.max(...skin.skeleton.bones[index].matrixWorld.toArray().map((value,i)=>Math.abs(value-matrix[i])))<1e-6);
  assert(getCOM(hero).distanceTo(new THREE.Vector3(...reference.com))<1e-6,'fresh native input reconstructs the independent real COM');
  const before=rig.matrixNodes.map(node=>node.matrixWorld.toArray());hero.userData.wardrobe.refresh(hero.userData.lastMotion);hero.updateMatrixWorld(true);
  assert.deepEqual(rig.matrixNodes.map(node=>node.matrixWorld.toArray()),before,'normal/cloth checks cannot change any physical frame');top.skeleton.update();
  return{witness,fixture,hero,rig,top,skin,g,before};
}

test('FULL real native shoulder inputs retain the same strict GPU normal agreement without frozen legacy hand goals',async()=>{
  const{witness,fixture,hero,rig,top,g,before}=createNativeShoulderWitness();
  const posedNormal=g.hasAttribute('posedNormal');
  if(posedNormal){
    const renderedPoints=()=>witness.faces.map(sample=>Array.from(g.index.array.slice(sample.face*3,sample.face*3+3)).map(i=>top.localToWorld(top.getVertexPosition(i,new THREE.Vector3())).toArray())),beforePoints=renderedPoints();
    const sourceNormals=g.attributes.normal.array.slice(),{preparePosedNormals}=await import('../src/posed-garment-normals.js');
    const result=preparePosedNormals(hero.userData.wardrobe);
    assert.equal(result.enabled,true);assert.equal(g.attributes.posedNormal.count,g.attributes.position.count);
    assert.deepEqual(g.attributes.normal.array,sourceNormals,'the authored bind-normal field remains exact');
    assert.deepEqual(rig.matrixNodes.map(node=>node.matrixWorld.toArray()),before,'preparing posed normals cannot alter any physical frame');
    assert.deepEqual(renderedPoints(),beforePoints,'the actual rendered shoulder points cannot move to improve a normal dot');
    const material=top.material,library=material.isMeshToonMaterial?THREE.ShaderLib.toon:material.isMeshStandardMaterial?THREE.ShaderLib.standard:THREE.ShaderLib.phong,shader={uniforms:THREE.UniformsUtils.clone(library.uniforms),vertexShader:library.vertexShader,fragmentShader:library.fragmentShader};
    material.onBeforeCompile(shader);
    assert.equal(material.defines.USE_POSED_GARMENT_NORMALS,1,'the actual material enables the new attribute path');
    const skin=shader.vertexShader.indexOf('#include <skinnormal_vertex>'),replacement=shader.vertexShader.indexOf('objectNormal = posedNormal;'),normalMatrix=shader.vertexShader.indexOf('#include <defaultnormal_vertex>');
    assert(skin>=0&&replacement>skin&&normalMatrix>replacement,'the real compile hook consumes posedNormal after skinning and before normalMatrix');
    assert.equal((shader.vertexShader.match(/objectNormal\s*=\s*posedNormal\s*;/g)||[]).length,1,'the posed field is consumed exactly once');
    assert.equal((shader.vertexShader.match(/attribute\s+vec3\s+posedNormal\s*;/g)||[]).length,1);
    for(const key of['zeroCofactors','zeroGeometricGroups','invalidFinalNormals'])assert.equal(top.userData.posedNormals[key],0,'this real native input cannot hide a degenerate-normal fallback');
  }
  for(const sample of witness.faces){
    assert.equal(sample.rim,false,'these are the original outer shoulder witnesses, not the later flat rim');
    const ids=Array.from(g.index.array.slice(sample.face*3,sample.face*3+3));
    const dot=shirtTriangleShaderDot(top,ids,{posedNormal});
    assert(dot>.90,`${witness.character} actual native frame${fixture.nativeFrame}, outer shoulder face${sample.face}: GPU normal dot${dot} must retain the historical >.90 guard`);
  }
  // A surface normal remains a valid witness when an exposed arm occludes
  // that surface. The exact original camera rays are checked separately.
});

test('FULL same native shoulder rays retain real cloth or exposed-arm occlusion and three millimetres local skin reserve',()=>{
  const{witness,top,skin,g}=createNativeShoulderWitness();
  const camera=new THREE.PerspectiveCamera(witness.camera.fov,witness.viewport.width/witness.viewport.height,.1,1000);camera.position.fromArray(witness.camera.position);camera.quaternion.fromArray(witness.camera.quaternion);camera.updateMatrixWorld(true);
  const ray=new THREE.Raycaster(),body=skin.geometry;
  for(const sample of witness.faces){
    const ids=Array.from(g.index.array.slice(sample.face*3,sample.face*3+3)),points=ids.map(i=>top.localToWorld(top.getVertexPosition(i,new THREE.Vector3()))),centroid=points.reduce((sum,p)=>sum.add(p),new THREE.Vector3()).multiplyScalar(1/3);
    ray.set(camera.position,centroid.clone().sub(camera.position).normalize());const hits=ray.intersectObjects([top,skin]),first=hits[0],cloth=hits.find(hit=>hit.object===top),visibility=sample.visibility;
    assert(cloth&&cloth.faceIndex===sample.face,'the same original source triangle is the first cloth surface on the unchanged ray');
    // Narrower child arms may stop blocking this SAME original cloth triangle.
    // Every remaining blocker must still be the SAME exposed humerus according
    // to unposed source weights and the exact authored exterior footprint.
    assertChildShoulderOcclusion(first,cloth,skin,top,childSourceBind.actors[witness.character],sample);
    assert.equal(visibility.sourceFitMapSHA256,authoredSleeveOpening.sourceFitMapSHA256,'historical opening/occlusion references retain the same original footprint attribution');
    const parentIds=Array.from(body.index.array.slice(sample.sourceBodyFace*3,sample.sourceBodyFace*3+3)),parentPoints=parentIds.map(i=>skin.localToWorld(skin.getVertexPosition(i,new THREE.Vector3()))),parent=new THREE.Triangle(...parentPoints),normal=parent.getNormal(new THREE.Vector3()),closest=parent.closestPointToPoint(centroid,new THREE.Vector3());
    assert(parent.getArea()>1e-9,'the corresponding source skin is a real triangle');
    assert.equal(sample.minimumParentSkinClearance,.003,'the original three millimetre cloth reserve is retained');
    assert(centroid.clone().sub(closest).dot(normal)>=sample.minimumParentSkinClearance,'the local source skin stays behind its cloth even when a separate exposed arm crosses the camera ray');
  }
  // Full-scene bar/head occlusion is additional visual evidence. It cannot
  // turn an unrelated arm first hit into a local textile penetration.
});

function createLegacyArmWitness(character){
  const key='__TRAPEZE_FULL_HUMAN_DISABLED__',present=Object.hasOwn(globalThis,key),previous=globalThis[key];
  const restoreLegacy=installLegacyWardrobeForAuthoring();
  globalThis[key]=true;
  try{return createHero(character);}
  finally{restoreLegacy();if(present)globalThis[key]=previous;else delete globalThis[key];}
}

function assertArmFrameSweep(character,{legacy=false}={}){
    const hero=legacy?createLegacyArmWitness(character):createHero(character),wardrobe=hero.userData.wardrobe;
    assert.equal(!!wardrobe.authoredSource,!legacy,'exercise the intended legacy or FULL construction, never an accidental fallback');
    const rig=hero.userData.skeleton,size=rig.size;hero.rotation.y=Math.PI/2;
    const bar=new THREE.Vector3(2,3,0),center=bar.clone().add(new THREE.Vector3(BODY_REST_LENGTH*size*Math.sin(.2),-BODY_REST_LENGTH*size*Math.cos(.2),0));
    hero.position.copy(center).add(new THREE.Vector3(0,-COM_Y,0));
    poseHero(hero,0,'swing',0,{phase:'swing',com:center,gripBar:bar,bodySwingAngle:.2,bodySwingOmega:1.4,attitudeAngle:.2,catchAge:1.1});
    const releasePose=structuredClone(hero.userData.motionState),top=hero.userData.wardrobe.parts[0],p=top.geometry.attributes.position;
    const vertices=[];for(let i=0;i<p.count;i++)if(Math.abs(p.getX(i))>.16&&p.getY(i)>.80&&i%7===0)vertices.push(i);
    let previous=null;
    for(let step=0;step<=144;step++){
      const age=step/120,com=center.clone().add(new THREE.Vector3(6*age,11.5*age-5*age*age,0));hero.position.copy(com).add(new THREE.Vector3(0,-COM_Y,0));
      poseHero(hero,age,'fly',0,{phase:'rise',com,flightT:age,duration:2.3,releasePose,velocity:{x:6,y:11.5-10*age},launchEffort:1,launchImpulse:{x:3,y:6},reachAlpha:0,attitudeAngle:.2+age*.05});
      for(const frame of hero.userData.wardrobe.shirtFrames){
        const sourcePosition=new THREE.Vector3().setFromMatrixPosition(frame.source.matrixWorld),clothPosition=new THREE.Vector3().setFromMatrixPosition(frame.helper.matrixWorld);
        assert(sourcePosition.distanceTo(clothPosition)<1e-12,'a garment frame never moves the real shoulder centre');
        assert(new THREE.Vector3(0,1,0).transformDirection(frame.source.matrixWorld).distanceTo(new THREE.Vector3(0,1,0).transformDirection(frame.helper.matrixWorld))<1e-12,'roll distribution preserves the arm direction and length');
        if(legacy&&frame.blend===0)assert.deepEqual(frame.helper.matrixWorld.elements,frame.source.matrixWorld.elements,'legacy raised-arm sleeves retain their exact original bind transform');
      }
      if(!legacy){
        const physical=()=>({matrices:rig.matrixNodes.map(node=>node.matrixWorld.toArray()),palms:hero.userData.hands.map(world).map(point=>point.toArray()),com:getCOM(hero).toArray(),inertias:[getInertia(hero),getInertiaAboutAxis(hero,[0,1,0]),getInertiaAboutAxis(hero,[0,0,1])]});
        const before=physical();wardrobe.refresh(hero.userData.lastMotion);hero.updateMatrixWorld(true);
        assert.deepEqual(physical(),before,'FULL axial distribution cannot move any physical joint, real palm, COM or inertia');
        const wrists=wardrobe.armFrames.filter(frame=>frame.hand);
        assert.equal(wrists.length,2,'both actual native hand meshes own their FULL wrist interface');
        for(const frame of wrists)for(let component=0;component<16;component++)assert(Math.abs(frame.helper.matrixWorld.elements[component]-frame.hand.matrixWorld.elements[component])<1e-12,'FULL rendered wrist keeps the actual native hand transform');
      }
      const points=vertices.map(i=>top.getVertexPosition(i,new THREE.Vector3()));
      if(previous)for(let i=0;i<points.length;i++)assert(points[i].distanceTo(previous[i])<.06,`a continuous free arm sweep cannot flip the shirt shoulder by half a turn in one frame: ${character} age=${age} vertex=${vertices[i]} distance=${points[i].distanceTo(previous[i])} frames=${JSON.stringify(hero.userData.wardrobe.shirtFrames.map(({blend,roll})=>({blend,roll})))}`);
      previous=points;
      assert(getCOM(hero).distanceTo(com)<5e-6);assert(Math.max(...hero.userData.motionRig.handErrors)<1e-5);
    }
}

test('legacy shirt-only twist preserves real arm centrelines, continuity and exact raised-sleeve transforms',()=>{
  for(const character of['marc','claire'])assertArmFrameSweep(character,{legacy:true});
});

test('FULL anatomical roll preserves arm centrelines, real hand interfaces, continuity and every physical frame',()=>{
  for(const character of['marc','claire'])assertArmFrameSweep(character);
});
