import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from '../node_modules/three/build/three.module.js';
import {createHero,poseHero,getCOM,getInertiaAboutAxis,COM_Y} from '../src/player.js';
import {BODY_REST_LENGTH,attachedAngleLimit} from '../src/flight.js';
import chargedMonkeyGrip from './fixtures/charged-monkey-grip.json' with {type:'json'};

const world=object=>object.getWorldPosition(new THREE.Vector3());
const com=new THREE.Vector3(3,4,-1);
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

test('three-axis hips spread the real legs and the short follows them without moving its waist',()=>{
  const hero=createHero('claire'),rig=hero.userData.skeleton,source=structuredClone(hero.userData.motionState);
  Object.assign(source,{spine:-.25,thighs:[.8,.8],knees:[-.02,-.02],hipAbduction:[.65,.65],hipTurnout:[.15,.15],anchor:0,handGrip:0});
  hero.position.copy(com).add(new THREE.Vector3(0,-COM_Y,0));
  poseHero(hero,.4,'fly',0,{phase:'apex',flightT:.4,duration:1.6,grabArmed:false,com,figurePose:source,figure:{type:'layout',phase:'active',age:0,pitch:0,twist:0}});
  assert(rig.body.worldToLocal(world(rig.knees[0])).x<-.20);assert(rig.body.worldToLocal(world(rig.knees[1])).x>.20);
  for(let side=0;side<2;side++){
    const garment=rig.shorts[side],g=garment.geometry,{cloth}=g.userData;
    for(let vertex=0;vertex<g.attributes.position.count;vertex++){
      const p=new THREE.Vector3().fromBufferAttribute(g.attributes.position,vertex),base=new THREE.Vector3().fromArray(cloth.positions,vertex*3);
      assert(p.toArray().every(Number.isFinite));
      if(cloth.weights[vertex]===0)assert(p.distanceTo(base)<1e-8,'the waistband remains attached to the pelvis');
      if(cloth.weights[vertex]===1){
        const expected=rig.hips[side].localToWorld(base.clone().sub(new THREE.Vector3((side?1:-1)*.108,.17,0)));
        assert(garment.localToWorld(p).distanceTo(expected)<1e-6,'the real hem follows flexion, abduction and turnout together');
      }
    }
  }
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

test('Claire leggings stay below the coral short with a covered, continuous hem in three-axis poses',()=>{
  const hero=createHero('claire'),rig=hero.userData.skeleton,source=structuredClone(hero.userData.motionState);
  const material=new THREE.MeshBasicMaterial({side:THREE.DoubleSide}),ray=new THREE.Raycaster();
  for(const [flex,spread,turn]of[[0,0,0],[-.15,0,0],[.6,.3,.15]]){
    Object.assign(source,{thighs:[flex,flex],hipAbduction:[spread,spread],hipTurnout:[turn,turn]});
    poseHero(hero,.4,'fly',0,{phase:'apex',flightT:.4,duration:1.6,com,figurePose:source,figure:{type:'layout',phase:'active',age:0,pitch:0,twist:0}});
    for(let side=0;side<2;side++){
      const hip=rig.hips[side],short=rig.shorts[side];
      const leggings=hip.children.find(child=>child.isMesh&&child.material.color.getHex()===0x392d38);
      const leg=new THREE.Mesh(leggings.geometry,material),shellGeometry=short.geometry.clone().applyMatrix4(new THREE.Matrix4().copy(hip.matrixWorld).invert().multiply(short.matrixWorld));
      const shell=new THREE.Mesh(shellGeometry,material);leg.updateMatrixWorld();shell.updateMatrixWorld();
      for(let y=-.16;y<0;y+=.02){
        ray.set(new THREE.Vector3(0,y,1),new THREE.Vector3(0,0,-1));
        assert.equal(ray.intersectObject(leg).length,0,'no hidden upper-leg shell can break through the coral fabric');
      }
      let overlap=0;
      for(let y=-.177;y<=-.169;y+=.002)for(let x=-.075;x<=.075;x+=.01){
        ray.set(new THREE.Vector3(x,y,1),new THREE.Vector3(0,0,-1));
        const cloth=ray.intersectObject(shell)[0],underlay=ray.intersectObject(leg)[0];
        if(cloth&&underlay){overlap++;assert(cloth.point.z-underlay.point.z>.001,'the actual hem overlaps and covers the unmodified lower leg');}
      }
      assert(overlap>40,'the hem remains closed across the width of both legs');shellGeometry.dispose();
    }
    assert(getCOM(hero).distanceTo(com)<1e-6,'clothing cleanup does not move the physical COM');
  }
  material.dispose();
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

test('continuous elbow and knee shells follow the real distal joints through deep folds',()=>{
  for(const character of['marc','claire']){
    const hero=createHero(character),rig=hero.userData.skeleton,source=structuredClone(hero.userData.motionState);
    for(const flexion of[Math.PI/3,Math.PI*2/3]){
      Object.assign(source,{spine:-.12,thighs:[.9,.9],knees:[-flexion,-flexion],hands:[[-.25,1.35,.42],[.25,1.35,.42]],anchor:0,handGrip:0});
      poseHero(hero,.5,'fly',0,{phase:'apex',com,figurePose:source,figure:{type:'tuck',phase:'active',age:0,pitch:.3,twist:.5}});
      assert.equal(rig.limbSurfaces.length,4,'each limb uses one continuous shell rather than a spherical hinge cover');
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

test('raglan armholes stay sewn to the chest and cuffs follow the upper arms',()=>{
  const hero=createHero('claire'),rig=hero.userData.skeleton;
  const key=p=>p.toArray().map(v=>Math.round(v*1e6)).join(','),edges=new Map(),shirt=rig.shirtSurface.geometry,ids=shirt.index?.array||Array.from({length:shirt.attributes.position.count},(_,i)=>i);
  for(let i=0;i<ids.length;i+=3)for(let corner=0;corner<3;corner++){
    const a=key(new THREE.Vector3().fromBufferAttribute(shirt.attributes.position,ids[i+corner])),b=key(new THREE.Vector3().fromBufferAttribute(shirt.attributes.position,ids[i+(corner+1)%3]));
    const edge=[a,b].sort().join('|');edges.set(edge,(edges.get(edge)||0)+1);
  }
  for(const type of['idle','swing','tuck','star']){
    const state=['idle','swing'].includes(type)?type:'fly';
    poseHero(hero,1,state,0,state==='fly'?{phase:'apex',flightT:.4,duration:1.9,figure:{type,phase:'active',age:.5,fold:type==='tuck'?1:0,pitch:.5,twist:.8}}:{});
    for(const sleeve of rig.raglanSleeves){
      const g=sleeve.mesh.geometry,{rows,segments}=g.userData.raglan,p=g.attributes.position,center=new THREE.Vector3();
      for(let seg=0;seg<segments;seg++)center.add(new THREE.Vector3().fromBufferAttribute(p,rows*(segments+1)+seg));
      center.divideScalar(segments);sleeve.mesh.localToWorld(center);
      assert(center.distanceTo(sleeve.shoulder.localToWorld(new THREE.Vector3(0,.17,0)))<1e-6,'the sleeve hem is attached to the humerus in every pose');
      assert([...p.array,...g.attributes.normal.array].every(Number.isFinite));
      for(let seg=0;seg<segments;seg++){
        const anchors=g.userData.raglan.anchors,actual=sleeve.mesh.localToWorld(new THREE.Vector3().fromBufferAttribute(p,seg)),expected=rig.torsoArt.localToWorld(anchors[seg].clone());
        assert(actual.distanceTo(expected)<1e-6,'the sleeve and shirt share exact real boundary positions');
        assert.equal(edges.get([key(anchors[seg]),key(anchors[seg+1])].sort().join('|')),1,'every proximal sleeve edge closes one actual shirt boundary edge, with no closed cap behind it');
      }
      if(type==='star')for(let row=0;row<=rows;row++){
        const ring=new THREE.Vector3();for(let seg=0;seg<segments;seg++)ring.add(new THREE.Vector3().fromBufferAttribute(p,row*(segments+1)+seg));ring.divideScalar(segments);
        for(let seg=0;seg<segments;seg++)assert(new THREE.Vector3().fromBufferAttribute(p,row*(segments+1)+seg).distanceTo(ring)>.04,'opposed armhole frames must not cancel the cloth radius into a triangular pinch');
      }
    }
  }
});

test('the shirt hem follows the pelvis while the chest folds and twists above it',()=>{
  const hero=createHero('marc'),rig=hero.userData.skeleton,source=structuredClone(hero.userData.motionState);
  for(const spine of[-.25,.20]){
    Object.assign(source,{spine,spineTwist:.15,pelvisTwist:-.08,anchor:0});
    poseHero(hero,.5,'fly',0,{phase:'apex',com,figurePose:source,figure:{type:'layout',phase:'active',age:0,pitch:.3,twist:.7}});
    let checked=0;
    for(const surface of rig.waistSurfaces)for(const vertex of surface.vertices)if(vertex.p.y<=.34){
      const actual=surface.mesh.localToWorld(new THREE.Vector3().fromBufferAttribute(surface.mesh.geometry.attributes.position,vertex.i));
      const expected=rig.pelvisArt.localToWorld(vertex.p.clone());assert(actual.distanceTo(expected)<1e-6,'the shirt cannot separate from its waistband during pike or twist');checked++;
    }
    assert(checked>100);assert(getCOM(hero).distanceTo(com)<1e-6);
  }
});
