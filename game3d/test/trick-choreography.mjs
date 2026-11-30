import test from 'node:test';
import assert from 'node:assert/strict';
import {sampleMotion} from '../src/motion.js';
import {FIGURE_TYPES} from '../src/trick-choreography.js';
import * as THREE from '../node_modules/three/build/three.module.js';
import {createHero,poseHero,getCOM,COM_Y} from '../src/player.js';
import {BODY_REST_LENGTH} from '../src/flight.js';
import {STANCES,chargeEffort,CHARGE_FULL_TIME,createRoutineController,beginRoutineFlight,chooseStance,stepRoutine,routineSnapshot} from '../src/routine-controller.js';

const near=(a,b,tolerance=1e-8)=>assert(Math.abs(a-b)<=tolerance,`${a} differs from ${b}`);
const source=sampleMotion({state:'fly',phase:'rise',flightT:.2,duration:1.6,
  attitudeAngle:-.2,attitudeOmega:.8,velocity:{x:6,y:4},reachAlpha:0});
const figure=(type,overrides={})=>({type,phase:'active',age:.35,openAge:0,fold:STANCES[type]?.fold||0,
  opening:0,progress:.3,pitch:1.1,twist:type==='twist'?2.3:0,rates:{pitch:5,twist:type==='twist'?7:0},...overrides});
const pose=(f,extra={})=>sampleMotion({state:'fly',phase:'rise',duration:1.6,flightT:.55,
  velocity:{x:6,y:2},figure:f,figurePose:source,reachAlpha:.8,...extra});
const shapeKeys=['lift','hipShift','spine','pelvisTwist','spineTwist','shoulderLift','elbowBias','yaw','headPitch','headYaw'];
const pairs=['thighs','knees','ankles','hipAbduction','hipTurnout'];

test('ordinary free flight lowers the upper arms with soft elbows and wrists aligned to the forearms',()=>{
  for(const character of['marc','claire']){
    const hero=createHero(character),rig=hero.userData.skeleton,size=rig.size;hero.rotation.y=Math.PI/2;
    const bar=new THREE.Vector3(4,3,0),angle=.2,length=BODY_REST_LENGTH*size;
    const releaseCOM=bar.clone().add(new THREE.Vector3(length*Math.sin(angle),-length*Math.cos(angle),0));
    hero.position.copy(releaseCOM).add(new THREE.Vector3(0,-COM_Y,0));
    poseHero(hero,0,'swing',0,{phase:'swing',com:releaseCOM,gripBar:bar,bodySwingAngle:angle,attitudeAngle:angle,bodySwingOmega:1.4,charging:true,chargeProgress:1,catchAge:Infinity});
    const releasePose=structuredClone(hero.userData.motionState);
    for(const age of[.5,.85,1.2]){
      const com=new THREE.Vector3(4+6*age,3+11.5*age-5*age*age,0);hero.position.copy(com).add(new THREE.Vector3(0,-COM_Y,0));
      poseHero(hero,age,'fly',0,{phase:'rise',com,flightT:age,duration:2.3,releasePose,velocity:{x:6,y:11.5-10*age},launchEffort:1,launchImpulse:{x:3,y:6},reachAlpha:0,attitudeAngle:.2+age*.05});
      const down=new THREE.Vector3(0,-1,0).transformDirection(rig.torso.matrixWorld);
      for(let i=0;i<2;i++){
        const a=rig.shoulders[i].getWorldPosition(new THREE.Vector3()),b=rig.elbows[i].getWorldPosition(new THREE.Vector3()),c=rig.wrists[i].getWorldPosition(new THREE.Vector3());
        const upper=b.clone().sub(a).normalize(),fore=c.clone().sub(b).normalize(),hand=new THREE.Vector3(0,1,0).transformDirection(rig.handMeshes[i].matrixWorld);
        assert(upper.angleTo(down)<.70,'the upper arm follows the flank instead of staying horizontal above a dangling forearm');
        assert(rig.elbows[i].quaternion.angleTo(new THREE.Quaternion())<.75,'the long free arm keeps a soft elbow rather than an imposed right angle');
        assert(hand.angleTo(fore)<.13,'a relaxed wrist continues the forearm before preparing the bar grip');
      }
      assert(getCOM(hero).distanceTo(com)<5e-6);assert(Math.max(...hero.userData.motionRig.handErrors)<1e-5);
    }
  }
});

test('entering any figure carries the actual free elbow plane without resetting its hinge',()=>{
  const incoming=sampleMotion({state:'fly',phase:'rise',flightT:.7,duration:2.3,releasePose:source,velocity:{x:6,y:4},reachAlpha:0});
  for(const type of FIGURE_TYPES){
    const switched=pose(figure(type,{age:0,pitch:incoming.pitch,twist:incoming.twist}),{figurePose:incoming});
    assert.deepEqual(switched.elbowHints,incoming.elbowHints);
  }
});

test('six figure buttons produce distinct compact, long, pike, spread and combined shapes',()=>{
  const [tuck,layout,twist,pike,star,cork]=FIGURE_TYPES.map(type=>pose(figure(type)));
  assert(tuck.knees[0]<-2&&tuck.thighs[0]>1.4,'tuck folds hips and knees together');
  assert(Math.abs(layout.knees[0])<.23&&Math.abs(layout.thighs[0])<.2&&layout.spine>.08,'layout keeps a long distributed arch');
  assert(twist.spineTwist>.1&&twist.pelvisTwist<-.04,'shoulders and pelvis transfer the twist through the waist');
  assert(Math.abs(twist.hands[0][1]-twist.hands[1][1])>.4,'twist has a visible asymmetric arm set');
  assert(pike.thighs[0]>1.4&&Math.abs(pike.knees[0])<.35,'pike folds the hip while keeping the legs long');
  assert(star.hipAbduction.every(v=>v>1)&&Math.abs(star.hands[0][0]-star.hands[1][0])>1.8,'star really spreads arms and legs');
  assert(cork.thighs[0]>.65&&Math.abs(cork.knees[0])>.95&&cork.spineTwist>.15,'corkscrew holds a soft compact turn with a shoulder lead');
  for(const p of [tuck,layout,twist,pike,star,cork]){near(p.anchor,0);near(p.handGrip,0);assert.deepEqual(p.offset,[0,0,0]);}
});

test('active styles retain their family while the joints respond to actual rotation progress',()=>{
  for(const type of FIGURE_TYPES){
    const early=pose(figure(type,{progress:.15,pitch:.6,twist:.6})),held=pose(figure(type,{age:12,progress:.65,pitch:3.7,twist:3.7}));
    near(held.anchor,0);assert.equal(held.figureType,type);
    assert(Math.abs(held.knees[0]-early.knees[0])>.025||Math.abs(held.spineTwist-early.spineTwist)>.025,'joint follow-through must change during a real turn');
  }
});

test('banking a completed turn cannot restart the internal joint cycle',()=>{
  for(const type of FIGURE_TYPES){
    const a=pose(figure(type,{progress:.94,pitch:5.94,twist:5.94}));
    const b=pose(figure(type,{progress:0,pitch:5.94,twist:5.94}));
    for(const key of [...shapeKeys,...pairs,'hands'])assert.deepEqual(a[key],b[key],'only physical angles drive muscular follow-through');
  }
});

test('switching figure families carries actual hands and all internal joint angles',()=>{
  for(const before of FIGURE_TYPES)for(const after of FIGURE_TYPES){
    const incoming=pose(figure(before));incoming.actualHands=incoming.hands.map(hand=>hand.map((v,i)=>v+(i===2?.008:0)));
    const switched=pose(figure(after,{age:0,pitch:incoming.pitch,twist:incoming.twist}),{figurePose:incoming});
    for(const key of shapeKeys)near(switched[key],incoming[key]);
    for(const key of pairs)assert.deepEqual(switched[key],incoming[key]);
    assert.deepEqual(switched.hands,incoming.actualHands);
    near(switched.pitch,incoming.pitch);near(switched.twist,incoming.twist);
  }
});

test('gathering a figure carries the waist before the knees and feet instead of morphing every joint together',()=>{
  const start=pose(figure('layout',{age:1}));
  const entering=age=>pose(figure('tuck',{age,fold:1}),{figurePose:start});
  const end=entering(.4),middle=entering(.13);
  const hip=(middle.thighs[0]-start.thighs[0])/(end.thighs[0]-start.thighs[0]);
  const knee=(middle.knees[0]-start.knees[0])/(end.knees[0]-start.knees[0]);
  const ankle=(middle.ankles[0]-start.ankles[0])/(end.ankles[0]-start.ankles[0]);
  assert(hip>knee&&knee>ankle,'the gather travels through the anatomical chain');
  near(middle.handGrip,0);near(middle.anchor,0);near(middle.pitch,end.pitch);near(middle.twist,end.twist);
});

test('OPEN starts from the real current shape, unfolds legs then arms, and only reaches through geometry',()=>{
  for(const type of FIGURE_TYPES){
    const incoming=pose(figure(type));
    let lastKnee=incoming.knees[0];
    for(const opening of [0,.05,.15,.35,.6,.85,1]){
      const opened=pose(figure(type,{phase:'opening',openAge:opening*.4,opening,fold:(type==='tuck'?1:0)*(1-opening)}),{openingPose:incoming});
      if(!opening){
        for(const key of shapeKeys)near(opened[key],incoming[key]);
        for(const key of pairs)assert.deepEqual(opened[key],incoming[key]);
        assert.deepEqual(opened.hands,incoming.hands);
      }
      if(type==='tuck'){
        // A moving knee now carries its measured velocity across OPEN. The
        // former immediate-monotonicity check required an instantaneous stop.
        // Only that short incoming tail may close farther; it cannot restart
        // a grouped gesture, and extension is monotone once it has dissipated.
        const tail=Math.abs(incoming.lowerBodyRates.knees[0])*.07/Math.E;
        assert(opened.knees[0]>=incoming.knees[0]-tail-1e-8);
        if(opening>=.15)assert(opened.knees[0]>=lastKnee-1e-8,'tuck cannot restart folding after the incoming velocity has yielded');
      }
      lastKnee=opened.knees[0];near(opened.handGrip,0);assert(opened.anchor<=.8);
      if(opening===1){near(opened.anchor,.8);assert(Math.abs(opened.knees[0])>.40&&Math.abs(opened.knees[0])<.90);near(opened.spineTwist,0);near(opened.pelvisTwist,0);}
    }
  }
});

test('unwrapped pitch and true longitudinal twist remain entirely authoritative',()=>{
  const f=figure('twist',{pitch:-Math.PI*4-.15,twist:Math.PI*6+.12,rates:{pitch:-8.2,twist:10.3}});
  const p=pose(f,{spin:5,trick:true,trickAngle:11,attitudeAngle:99,twistAngle:99});
  near(p.pitch,f.pitch);near(p.pitchRate,f.rates.pitch);near(p.twist,f.twist);near(p.spin,0);
});

test('very early OPEN starts a fresh gesture even when physical readiness has not finished closing',()=>{
  const incoming=pose(figure('tuck',{age:.07,fold:.45,opening:.4}));
  const opened=pose(figure('tuck',{phase:'opening',age:.07,openAge:0,safeOpenDuration:.4,opening:.4,fold:.45}),{openingPose:incoming});
  for(const key of shapeKeys)near(opened[key],incoming[key]);
  for(const key of pairs)assert.deepEqual(opened[key],incoming[key]);
  assert.deepEqual(opened.hands,incoming.hands);
});

test('ordinary assisted reception seeks with open palms and closes fingers only after actual support',()=>{
  const incoming=sampleMotion({state:'fly',phase:'reach',flightT:1.15,duration:1.2,reachAlpha:1,
    attitudeAngle:.2,com:{x:4,y:1,z:0},gripBar:{x:4,y:2.3,z:0}});
  near(incoming.anchor,1);near(incoming.handGrip,0);
  const base={state:'swing',phase:'catch',incomingPose:incoming,com:{x:4,y:1,z:0},
    gripTargets:[{x:4,y:2.3,z:-.3},{x:4,y:2.3,z:.3}]};
  near(sampleMotion({...base,catchAge:0}).handGrip,0);
  near(sampleMotion({...base,catchAge:.08}).handGrip,1);
  const isolated=sampleMotion({state:'fly',phase:'reach',flightT:1.15,duration:1.2,reachAlpha:1});
  near(isolated.handGrip,0);
  const queued=pose(figure('tuck',{age:.13}),{figurePose:{...source,handGrip:1}});
  near(queued.handGrip,0); // A preselected figure cannot revive the bar grip.
});

test('completing OPEN and clearing the selected button cannot reset the final joint shape',()=>{
  const incoming=pose(figure('twist'));
  const finishing=pose(figure('twist',{phase:'opening',opening:1,openAge:.4,safeOpenDuration:0,fold:0}),{openingPose:incoming});
  const finished=pose(figure(null,{phase:'open',opening:1,openAge:.4,fold:0}),{openingPose:incoming});
  for(const key of shapeKeys)near(finishing[key],finished[key]);
  for(const key of pairs)assert.deepEqual(finishing[key],finished[key]);
  assert.deepEqual(finishing.hands,finished.hands);near(finishing.anchor,finished.anchor);
});

test('fall, water and catch preserve the new three-dimensional joint state at transition',()=>{
  const incoming=pose(figure('twist'));
  const fall=sampleMotion({state:'fumble',phase:'fall',fallAge:0,fallPose:incoming});
  const water=sampleMotion({state:'water',phase:'water',waterAge:0,waterPose:incoming});
  const caught=sampleMotion({state:'swing',phase:'catch',catchAge:0,incomingPose:incoming,twistAngle:incoming.twist});
  for(const next of [fall,water,caught]){
    for(const key of ['twist','pelvisTwist','spineTwist'])near(next[key],incoming[key]);
    for(const key of ['hipAbduction','hipTurnout'])assert.deepEqual(next[key],incoming[key]);
  }
});

for(const character of ['marc','claire']){
  test(`${character}: interrupted body-shape chains carry the established pitch direction through the actual rig`,()=>{
    const hero=createHero(character);hero.rotation.y=Math.PI/2;
    const com={x:2,y:3,z:0},rig=hero.userData.skeleton;
    const nodes=[rig.body,...rig.hips,...rig.knees,...rig.ankles,...rig.shoulders,...rig.elbows,...hero.userData.hands];
    for(const sequence of[['tuck','pike','layout'],['layout','pike','tuck'],['layout','corkscrew','twist']]){
      const s=createRoutineController();beginRoutineFlight(s,{flightId:1,duration:2.325,pitch:0,targetPitch:0});let command=0;
      const draw=()=>{hero.position.set(com.x,com.y-COM_Y,0);poseHero(hero,s.time,'fly',0,{state:'fly',phase:'rise',com,flightT:s.time,duration:s.duration,velocity:{x:6,y:3},reachAlpha:0,figure:routineSnapshot(s)});};
      for(let step=0;step<144;step++){
        draw();
        if(command<sequence.length&&s.time>=[.08,.45,.80][command]){
          const points=nodes.map(node=>node.getWorldPosition(new THREE.Vector3())),orientation=rig.body.quaternion.clone(),rate=s.rates.pitch;
          assert(chooseStance(s,sequence[command],structuredClone(hero.userData.motionState)));draw();
          near(s.rates.pitch,rate);near(Math.abs(orientation.dot(rig.body.quaternion)),1,1e-8);
          nodes.forEach((node,i)=>assert(node.getWorldPosition(new THREE.Vector3()).distanceTo(points[i])<1e-6,'selecting a shape cannot reset a real joint or palm'));
          command++;
        }
        stepRoutine(s,1/120);draw();
        near(hero.userData.motionState.pitch,s.pitch);near(hero.userData.motionState.pitchRate,s.rates.pitch);near(hero.userData.motionState.twist,s.twist);
        assert(getCOM(hero).distanceTo(new THREE.Vector3(com.x,com.y,com.z))<1e-6,'shape changes remain neutral around the physical COM');
        assert(hero.userData.motionRig.handErrors.every(error=>error<1e-6));
        if(command)assert(s.rates.pitch*Math.sign(STANCES[sequence[0]].pitchRate)>=-1e-8,'the real joint chain cannot ask the controller for a reversed somersault');
        assert(s.rates.twist>=-1e-8,'forward pitch cannot invert the twist hand set');
      }
      assert.equal(command,sequence.length);
    }
  });
  test(`${character}: a quick full charge and its measured release keep the real bar, palms and COM continuous`,()=>{
    const hero=createHero(character),size=hero.userData.skeleton.size;hero.rotation.y=Math.PI/2;
    const bar={x:4,y:3,z:0},gripTargets=[new THREE.Vector3(4,3,.34*size),new THREE.Vector3(4,3,-.34*size)];
    for(const angle of [-.8,.2,.8]){
      const r=BODY_REST_LENGTH*size,com={x:4+r*Math.sin(angle),y:3-r*Math.cos(angle),z:0};
      let releasePose;
      for(let age=0;age<=CHARGE_FULL_TIME+.001;age+=.02){
        hero.position.set(com.x,com.y-COM_Y,0);
        poseHero(hero,age,'swing',0,{state:'swing',phase:'swing',com,gripBar:bar,gripTargets,
          bodySwingAngle:angle,bodySwingOmega:1.4,attitudeAngle:angle,attitudeOmega:.3,
          autoBalance:true,anticipation:.4,charging:true,chargeProgress:chargeEffort(age),catchAge:Infinity});
        assert(hero.userData.motionRig.comError<1e-6,'quick loading cannot displace COM');
        assert(hero.userData.motionRig.handErrors.every(error=>error<1e-6),'quick loading cannot detach either palm');
        releasePose=structuredClone(hero.userData.motionState);
      }
      const hands=hero.userData.hands.map(hand=>hand.getWorldPosition(new THREE.Vector3()));
      hero.position.set(com.x,com.y-COM_Y,0);
      poseHero(hero,CHARGE_FULL_TIME,'fly',0,{state:'fly',phase:'launch',com,flightT:0,duration:1.95,
        releasePose,launchEffort:1,attitudeAngle:angle,attitudeOmega:.3,reachAlpha:0});
      assert(hero.userData.motionRig.comError<1e-6);
      hero.userData.hands.forEach((hand,i)=>assert(hand.getWorldPosition(new THREE.Vector3()).distanceTo(hands[i])<1e-6,'release starts at the measured source palms'));
    }
  });

  test(`${character}: figure changes keep real palms inside native reach throughout the shoulder arc`,()=>{
    const hero=createHero(character);hero.rotation.y=Math.PI/2;
    const com={x:2,y:3,z:0};let worstCOM=0,worstPalm=0;
    const context={state:'fly',phase:'rise',com,flightT:.7,duration:1.95,velocity:{x:7,y:3},reachAlpha:0};
    for(const before of FIGURE_TYPES){
      hero.position.set(com.x,com.y-COM_Y,0);
      poseHero(hero,.7,'fly',0,{...context,figure:figure(before,{age:.5})});
      const figurePose=structuredClone(hero.userData.motionState);
      for(const after of FIGURE_TYPES)for(const age of [0,.04,.09,.16,.23,.31,.38]){
        hero.position.set(com.x,com.y-COM_Y,0);
        poseHero(hero,.7+age,'fly',0,{...context,figurePose,figure:figure(after,{age})});
        worstCOM=Math.max(worstCOM,hero.userData.motionRig.comError);
        worstPalm=Math.max(worstPalm,...hero.userData.motionRig.handErrors);
      }
    }
    assert(worstCOM<1e-6,`native transition COM error ${worstCOM}`);
    assert(worstPalm<1e-6,`native transition palm error ${worstPalm}`);
  });

  test(`${character}: true 3D figures preserve native arm reach, anatomical COM and the longitudinal axis`,()=>{
    const hero=createHero(character);hero.rotation.y=Math.PI/2;
    const com={x:4,y:2,z:0};let worstCOM=0,worstPalm=0;
    for(const type of FIGURE_TYPES)for(const pitch of [-2.7,0,.7,3.8]){
      let previousUp=null;
      for(const twist of [0,.5,1.8,3.3,5.2,Math.PI*2]){
        hero.position.set(com.x,com.y-COM_Y,com.z);
        poseHero(hero,.55,'fly',0,{state:'fly',phase:'rise',com,flightT:.55,duration:1.6,velocity:{x:6,y:2},reachAlpha:0,
          figure:figure(type,{pitch,twist})});
        const rig=hero.userData.skeleton;
        const up=new THREE.Vector3(0,1,0).transformDirection(rig.body.matrixWorld);
        if(previousUp)assert(up.distanceTo(previousUp)<1e-10,'a screw rotates around the inclined body, not world vertical');
        previousUp=up;
        worstCOM=Math.max(worstCOM,getCOM(hero).distanceTo(new THREE.Vector3(com.x,com.y,com.z)));
        worstPalm=Math.max(worstPalm,...hero.userData.motionRig.handErrors);
      }
    }
    assert(worstCOM<1e-6,`3D anatomical COM error ${worstCOM}`);
    assert(worstPalm<1e-6,`free hand target exceeds native reach by ${worstPalm}`);
  });

  test(`${character}: all six figure exits reach the real receiver with both unchanged native arms`,()=>{
    const hero=createHero(character),scale=hero.userData.skeleton.size;hero.rotation.y=Math.PI/2;
    const pitch=.2,r=BODY_REST_LENGTH*scale,bar={x:4,y:3,z:0};
    const com={x:bar.x+r*Math.sin(pitch),y:bar.y-r*Math.cos(pitch),z:0};
    const gripTargets=[new THREE.Vector3(bar.x,bar.y,.34*scale),new THREE.Vector3(bar.x,bar.y,-.34*scale)];
    for(const type of FIGURE_TYPES){
      const f=figure(type,{pitch,twist:Math.PI*2});
      const context={state:'fly',phase:'reach',com,gripBar:bar,gripTargets,reachAlpha:1,flightT:1.25,duration:1.6,figure:f};
      hero.position.set(com.x,com.y-COM_Y,0);poseHero(hero,1.25,'fly',0,context);
      const openingPose=structuredClone(hero.userData.motionState);
      for(const opening of [0,.1,.3,.6,.8,1]){
        hero.position.set(com.x,com.y-COM_Y,0);
        poseHero(hero,1.4,'fly',0,{...context,openingPose,figure:{...f,phase:'opening',openAge:.4*opening,opening,fold:f.fold*(1-opening)}});
        assert(hero.userData.motionRig.comError<1e-6,'opening cannot shift the simulated COM');
        assert(hero.userData.motionRig.handErrors.every(error=>error<1e-6),'opening arms must stay inside native reach');
      }
      hero.userData.hands.forEach((hand,i)=>assert(hand.getWorldPosition(new THREE.Vector3()).distanceTo(gripTargets[i])<1e-6));
    }
  });

  test(`${character}: LAYOUT opens in a shoulder arc without folding the forearms against the face`,()=>{
    const hero=createHero(character);hero.rotation.y=Math.PI/2;
    const com={x:2,y:3,z:0},context={state:'fly',phase:'rise',com,flightT:.7,duration:1.6,reachAlpha:0,
      figure:figure('layout',{fold:.08,pitch:.6,twist:0})};
    hero.position.set(com.x,com.y-COM_Y,0);poseHero(hero,.7,'fly',0,context);
    const openingPose=structuredClone(hero.userData.motionState);let maxElbow=0;
    for(let step=0;step<=40;step++){
      const u=step/40;hero.position.set(com.x,com.y-COM_Y,0);
      poseHero(hero,.7+.4*u,'fly',0,{...context,openingPose,
        figure:figure('layout',{phase:'opening',fold:.08*(1-u),pitch:.6,twist:0,openAge:.4*u,opening:u})});
      maxElbow=Math.max(maxElbow,...hero.userData.motionRig.elbowAngles);
      assert(hero.userData.motionRig.comError<1e-6);
      assert(hero.userData.motionRig.handErrors.every(error=>error<1e-6));
    }
    assert(maxElbow<Math.PI*.5,`OPEN elbow flexion ${(maxElbow*180/Math.PI).toFixed(1)}° exceeds a natural long-arm sweep`);
  });
}
