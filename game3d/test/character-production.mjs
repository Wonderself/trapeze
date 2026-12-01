import test from 'node:test';
import assert from 'node:assert/strict';
import * as THREE from '../node_modules/three/build/three.module.js';
import {createHero,poseHero,getCOM,getInertia,getInertiaAboutAxis,COM_Y} from '../src/player.js';
import master from '../../art/characters/casting-master.json' with{type:'json'};
import hands from '../src/data/human-hands.json' with{type:'json'};
import authoredHumans from '../src/data/human-sport.json' with{type:'json'};
import {readLegacyWardrobeSource} from '../../tools/legacy_wardrobe_source.mjs';
import {installLegacyWardrobeForAuthoring} from '../../tools/legacy_wardrobe_authoring.mjs';
import {createNativeHairGeometry} from '../src/character-detail-geometry.js';
import {applyCharacterSculpt} from '../src/character-sculpt.js';
import {ACTIVE_HEAD_PROFILE} from '../src/original-head-geometry.js';
import originalHeads from '../src/data/original-cartoon-head.json' with{type:'json'};
const historicalWardrobe=readLegacyWardrobeSource();

// FULL21 uses its own saved source and current pose inputs. The historical
// P5 joint overrides, collar rays and strict wrist-radius bounds stay below.
test('FULL21 explicitly consumes the complete source and immutable nineteen-entry bind prefix',()=>{
  assert.equal(authoredHumans.schema,1);assert.equal(authoredHumans.bones.length,21);
  assert.deepEqual(authoredHumans.bones.slice(0,19),historicalWardrobe.bones);
  assert.deepEqual(authoredHumans.bones.slice(19),['forearmProximalNegative','forearmProximalPositive']);
  for(const character of ['marc','claire']){
    const actor=authoredHumans.characters[character],hero=createHero(character),wardrobe=hero.userData.wardrobe;
    assert.equal(actor.renderRigVersion,21);assert.equal(wardrobe.renderRigVersion,21);
    assert.deepEqual(wardrobe.bones,authoredHumans.bones);assert.deepEqual(wardrobe.authoredSource,actor.source);
    assert.deepEqual(actor.bindArms,historicalWardrobe.characters[character].bindArms);
    for(const [i,name]of ['top','bottom','chest'].entries()){
      const part=wardrobe.parts[i],source=actor[name],g=part.geometry;
      for(const [key,values,ArrayType]of [['position',source.positions,Float32Array],['uv',source.uv,Float32Array],['skinIndex',source.skinIndex,Uint16Array],['skinWeight',source.skinWeight,Float32Array]])assert.deepEqual(g.attributes[key].array,new ArrayType(values),character+' '+name+' exact source '+key);
      assert.deepEqual(Array.from(g.index.array),source.index);
      assert(g.attributes.skinIndex.array.every(index=>index<21));assert.equal(part.skeleton.bones.length,21);assert(part.skeleton.bones.every(Boolean));
      assert.deepEqual(part.skeleton.boneInverses.map(matrix=>matrix.toArray()),actor.renderBind.boneInverses);
      assert.deepEqual(part.skeleton.boneInverses[19].toArray(),part.skeleton.boneInverses[4].toArray());
      assert.deepEqual(part.skeleton.boneInverses[20].toArray(),part.skeleton.boneInverses[7].toArray());
      assert.equal(g.userData.authoredHuman.sourceSHA256,actor.source.blendSHA256);
    }
  }
});

test('FULL21 current spread, folded and catching inputs preserve every real physical and contact frame exactly',()=>{
  const physical=hero=>{const r=hero.userData.skeleton;return{matrices:r.matrixNodes.map(node=>node.matrixWorld.toArray()),palms:hero.userData.hands.map(node=>node.matrixWorld.toArray()),com:getCOM(hero).toArray(),inertia:[getInertia(hero),...[new THREE.Vector3(1,0,0),new THREE.Vector3(0,1,0),new THREE.Vector3(0,0,1)].map(axis=>getInertiaAboutAxis(hero,axis))]};};
  for(const character of ['marc','claire']){
    const hero=createHero(character),reference=createHistoricalHero(character),com=new THREE.Vector3(2,3,0);
    const cases=[{name:'idle',state:'idle',context:{phase:'idle'}},...['tuck','layout','twist','pike','star','corkscrew'].map(type=>({name:type,state:'fly',context:{phase:'apex',com,flightT:.5,duration:2.3,figure:{type,phase:'active',age:.4,fold:.8,pitch:.5,twist:.9}}})),{name:'catch',state:'swing',context:{phase:'catch',catchAge:.35}}];
    for(const sample of cases){
      for(const h of [hero,reference]){h.rotation.y=Math.PI/2;h.position.copy(com).add(new THREE.Vector3(0,-COM_Y,0));poseHero(h,1,sample.state,0,sample.context);}
      assert.deepEqual(physical(hero),physical(reference),character+' '+sample.name+' exact real physics, palms and inertia');
      assert(Number.isFinite(getInertia(hero)));assert.equal(Object.keys(hero.userData.renderRig.bones).length,4);
      if(sample.state==='fly'){assert(getCOM(hero).distanceTo(com)<5e-6);assert(Math.max(...hero.userData.motionRig.handErrors)<1e-6);}
    }
  }
});

function createHistoricalHero(character){
  const key='__TRAPEZE_FULL_HUMAN_DISABLED__',present=Object.hasOwn(globalThis,key),previous=globalThis[key];
  const releaseLegacy=installLegacyWardrobeForAuthoring();
  globalThis[key]=true;
  try{return createHero(character);}
  finally{releaseLegacy();if(present)globalThis[key]=previous;else delete globalThis[key];}
}


test('the authored casting has distinct adult structure and a fixed neck seam',()=>{
  assert.notDeepEqual(master.marc.head,master.claire.head);
  for(const char of['marc','claire']){const h=createHero(char),g=h.userData.face.geometry;assert(g.userData.intentMorphs.effort===2&&g.userData.intentMorphs.relief===3);assert.equal(g.morphAttributes.normal.length,4);for(const p of[g.attributes.position,...g.morphAttributes.position])assert([...p.array].every(Number.isFinite));}
});

test('native continuous hands use identical topology for real finger closure and keep their contact origin',()=>{
  for(const side of['negative','positive']){const s=hands.characters[side];assert(s.positions.length>1500);assert.equal(s.positions.length,s.closed.length);assert(s.nailIndex.length>30);let moved=0,stationary=0;for(let i=0;i<s.positions.length;i+=3){const d=Math.hypot(...s.positions.slice(i,i+3).map((v,k)=>v-s.closed[i+k]));if(d>.008)moved++;if(d<1e-7)stationary++;}assert(moved>200,'actual native phalanges curl');assert(stationary>20,'the anatomical wrist does not follow the fingertips');}
});

test('historical legacy: the richer render skeleton leaves the physical proxy exact through spread, folded and catching poses',()=>{
  for(const char of['marc','claire']){const h=createHistoricalHero(char);h.rotation.y=Math.PI/2;const com=new THREE.Vector3(2,3,0);h.position.copy(com).add(new THREE.Vector3(0,-COM_Y,0));
    for(const type of['tuck','layout','twist','pike','star','corkscrew']){poseHero(h,1,'fly',0,{phase:'apex',com,flightT:.5,duration:2.3,figure:{type,phase:'active',age:.4,fold:.8,pitch:.5,twist:.9}});const r=h.userData.skeleton;assert.equal(h.userData.wardrobe.bones.length,19);assert.equal(Object.keys(h.userData.renderRig.bones).length,4);assert(getCOM(h).distanceTo(com)<5e-6);assert(Number.isFinite(getInertia(h)));assert(Math.max(...h.userData.motionRig.handErrors)<1e-6);for(const part of h.userData.wardrobe.parts){assert(part.geometry.attributes.skinIndex.array.every(i=>i<19));assert(part.skeleton.bones.every(Boolean));}}
  }
});

test('historical legacy: the real portrait shoulder is covered after the studio turns the already posed actor',()=>{
  const hero=createHistoricalHero('claire');poseHero(hero,0,'idle',0,{phase:'idle'});hero.rotation.y=-.30;hero.userData.skeleton.head.rotation.y+=.08;hero.updateMatrixWorld(true);
  const size=hero.userData.skeleton.size,focus=hero.userData.portraitTarget.getWorldPosition(new THREE.Vector3()).add(new THREE.Vector3(0,-.045*size,0)),distance=.68*size/(2*Math.tan(THREE.MathUtils.degToRad(12)));
  const camera=new THREE.PerspectiveCamera(24,.8,.1,10);camera.position.copy(focus).add(new THREE.Vector3(0,.14*size,distance));camera.lookAt(focus);camera.updateMatrixWorld(true);const ray=new THREE.Raycaster();
  for(const[x,y]of[[550,550],[590,580],[520,545],[570,610],[532,560]]){ray.setFromCamera(new THREE.Vector2(x/640*2-1,1-y/800*2),camera);assert.equal(ray.intersectObjects(hero.userData.wardrobe.parts)[0]?.object.name,'Native top','the garment really occludes the previously exposed triangular shoulder pixels');}
});

test('render-only sleeve frames remain covariant when any observer moves an already posed hero',()=>{
  for(const character of['marc','claire']){const hero=createHero(character);poseHero(hero,.86,'fly',0,{phase:'apex',flightT:.86,duration:2.3,velocity:{x:6,y:2},reachAlpha:0});const part=hero.userData.wardrobe.parts[0],points=[];
    for(let i=0;i<part.geometry.attributes.position.count;i++)points.push(part.getVertexPosition(i,new THREE.Vector3()));
    hero.rotation.set(.13,-.30,.07);hero.position.set(3,5,-2);hero.updateMatrixWorld(true);
    for(let i=0;i<points.length;i++)assert(points[i].distanceTo(part.getVertexPosition(i,new THREE.Vector3()))<1e-6,'moving the complete actor cannot tear a sleeve away from the same posed anatomy');
  }
});

test('historical legacy: a sewn native collar stand owns the actual old collar gap pixels',()=>{
  for(const character of['marc','claire']){const hero=createHistoricalHero(character);poseHero(hero,0,'idle',0,{phase:'idle'});hero.rotation.y=character==='claire'?-.30:.28;hero.userData.skeleton.head.rotation.y+=character==='claire'?.08:-.08;hero.updateMatrixWorld(true);
    const size=hero.userData.skeleton.size,focus=hero.userData.portraitTarget.getWorldPosition(new THREE.Vector3()).add(new THREE.Vector3(0,-.045*size,0)),d=.68*size/(2*Math.tan(THREE.MathUtils.degToRad(12))),camera=new THREE.PerspectiveCamera(24,.8,.1,10);camera.position.copy(focus).add(new THREE.Vector3(0,.14*size,d));camera.lookAt(focus);camera.updateMatrixWorld(true);const ray=new THREE.Raycaster(),top=hero.userData.wardrobe.parts[0];
    for(const[x,y]of character==='marc'?[[420,492],[412,510],[400,526]]:[[240,504],[250,520]]){ray.setFromCamera(new THREE.Vector2(x/640*2-1,1-y/800*2),camera);const hit=ray.intersectObjects(hero.userData.wardrobe.parts)[0];assert.equal(hit?.object,top,'real collar cloth closes the former open slit');const points=[hit.face.a,hit.face.b,hit.face.c].map(i=>top.getVertexPosition(i,new THREE.Vector3()));assert(new THREE.Vector3().crossVectors(points[1].clone().sub(points[0]),points[2].clone().sub(points[0])).length()>1e-9,'the covering surface has real area, not a degenerate triangle');}
  }
});

test('historical native reference: the refined braid remains fine and behind the back instead of forming floating shoulder loops',()=>{
  const geometry=applyCharacterSculpt(createNativeHairGeometry('claire'),'claire','hair'),p=geometry.attributes.position;let tail=0;
  for(let i=0;i<p.count;i++)if(p.getY(i)<-.43){tail++;assert(Math.abs(p.getX(i))<.10,'the tail is a slim braid, not lateral floating tubes');assert(p.getZ(i)<-.15,'the native tail remains behind the person');}
  assert(tail>1000,'the actual long native braid is present');
  geometry.dispose();
});

test('active original wavy hair consumes its exact authored surface, material groups and absolute Wind shape',()=>{
  if(ACTIVE_HEAD_PROFILE.kind!=='authored-cartoon-head-v1')return;
  const hero=createHero('claire'),g=hero.userData.nativeHair.geometry,source=originalHeads.actors.claire.hair;
  assert.equal(g.userData.authoredHead.kind,'authored-cartoon-head-v1');assert.equal(g.userData.authoredHead.geometryMode,'authored-final');assert.equal(g.userData.authoredHead.sourceSHA256,originalHeads.sources.claire.blendSHA256);
  for(const [name,key]of [['position','positions'],['normal','normals'],['uv','uvs']])assert.deepEqual(g.attributes[name].array,new Float32Array(source[key]));
  assert.deepEqual(Array.from(g.index.array),source.indices);assert.deepEqual(g.groups,source.groups);assert.equal(g.morphTargetsRelative,false);assert.equal(source.morphs.length,1);assert.equal(source.morphs[0].name,'Wind');
  for(const [key,override,kind]of [['positions','positionOverrides','position'],['normals','normalOverrides','normal']]){
    let expected=source.morphs[0][key];
    if(originalHeads.schema==='original-cartoon-head-v2'){
      assert.equal(originalHeads.geometryEncoding,'sparse-absolute-float32-v1');expected=new Float32Array(source[key]);const values=source.morphs[0][override];assert.equal(values.length%4,0);let previous=-1;
      for(let offset=0;offset<values.length;offset+=4){const id=values[offset];assert(Number.isInteger(id)&&id>previous&&id<expected.length/3);previous=id;for(let axis=0;axis<3;axis++)expected[id*3+axis]=values[offset+axis+1];}
    }else assert.equal(originalHeads.schema,'original-cartoon-head-v1');
    assert.equal(g.morphAttributes[kind].length,1);assert.deepEqual(g.morphAttributes[kind][0].array,new Float32Array(expected));
  }
});

test('historical legacy: the exact native P5 free-flight pose keeps skin behind both real sleeve cuffs without changing its proxy',async()=>{
  const {default:fixture}=await import('./fixtures/ordinary-sleeve-pierce.json',{with:{type:'json'}});
  const hero=createHistoricalHero(fixture.character),apply=(o,v)=>{o.position.fromArray(v.position);o.quaternion.fromArray(v.quaternion);o.scale.fromArray(v.scale);};
  apply(hero,fixture.root);for(const[name,value]of Object.entries(fixture.joints))apply(hero.getObjectByName(name),value);hero.updateMatrixWorld(true);
  const rig=hero.userData.skeleton,before=rig.matrixNodes.map(o=>o.matrixWorld.toArray()),com=getCOM(hero).clone(),inertia=getInertia(hero);
  hero.userData.wardrobe.refresh(fixture.renderPose);hero.updateMatrixWorld(true);
  assert.deepEqual(rig.matrixNodes.map(o=>o.matrixWorld.toArray()),before,'anatomical render roll cannot move an IK or mass joint');assert.deepEqual(getCOM(hero).toArray(),com.toArray());assert.equal(getInertia(hero),inertia);assert(com.distanceTo(new THREE.Vector3(...fixture.expectedCOM))<1e-7);
  const camera=new THREE.PerspectiveCamera();camera.position.fromArray(fixture.camera.position);camera.quaternion.fromArray(fixture.camera.quaternion);camera.updateMatrixWorld(true);camera.projectionMatrix.fromArray(fixture.camera.projection);camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
  const ray=new THREE.Raycaster(),[top,,skin]=hero.userData.wardrobe.parts;
  assert.equal(top.skeleton,skin.skeleton,'skin and cloth use the same real anatomical arm frames, including the elbow');
  for(const[x,y]of fixture.coveredPixels){ray.setFromCamera(new THREE.Vector2(x/780*2-1,1-y/1688*2),camera);const hits=ray.intersectObjects([top,skin]);assert.equal(hits[0]?.object,top,'the recorded protruding skin pixels now genuinely meet cloth first');const flesh=hits.find(h=>h.object===skin);assert(flesh&&flesh.distance-hits[0].distance>.003,'the true flesh remains beneath the cloth with at least 3mm reserve');}
  ray.setFromCamera(new THREE.Vector2(fixture.barePixel[0]/780*2-1,1-fixture.barePixel[1]/1688*2),camera);assert.equal(ray.intersectObjects([top,skin])[0]?.object,skin,'the exposed arm beyond the cuff is retained');
});

test('historical legacy: the anatomical arm correction preserves the real distal forearm volume instead of pinching at the wrist',async()=>{
  const {default:f}=await import('./fixtures/ordinary-sleeve-pierce.json',{with:{type:'json'}}),hero=createHistoricalHero(f.character),apply=(o,v)=>{o.position.fromArray(v.position);o.quaternion.fromArray(v.quaternion);o.scale.fromArray(v.scale);};apply(hero,f.root);for(const[name,value]of Object.entries(f.joints))apply(hero.getObjectByName(name),value);hero.updateMatrixWorld(true);hero.userData.wardrobe.refresh(f.renderPose);hero.updateMatrixWorld(true);
  const skin=hero.userData.wardrobe.parts[2],actual=[...skin.skeleton.bones],baseline=[...hero.userData.wardrobe.skeleton.bones],g=skin.geometry;
  const radius=(side,t)=>{const E=hero.userData.skeleton.elbows[side].getWorldPosition(new THREE.Vector3()),W=hero.userData.skeleton.wrists[side].getWorldPosition(new THREE.Vector3()),length=E.distanceTo(W),Y=W.clone().sub(E).normalize(),X=new THREE.Vector3(1,0,0).addScaledVector(Y,-Y.x).normalize(),Z=new THREE.Vector3().crossVectors(X,Y).normalize(),ids=new Set(side?[6,7,8,18]:[3,4,5,17]),points=[];
    for(let i=0;i<g.attributes.position.count;i++){let own=0;for(let k=0;k<4;k++)if(ids.has(g.attributes.skinIndex.array[i*4+k]))own+=g.attributes.skinWeight.array[i*4+k];if(own<.75)continue;const p=skin.localToWorld(skin.getVertexPosition(i,new THREE.Vector3())).sub(E);if(Math.abs(p.dot(Y)/length-t)<.07)points.push([p.dot(X),p.dot(Z)]);}
    assert(points.length>20,'the section samples real native skin vertices');const mean=points.reduce((s,p)=>s.map((v,i)=>v+p[i]/points.length),[0,0]);return Math.sqrt(points.reduce((s,p)=>s+(p[0]-mean[0])**2+(p[1]-mean[1])**2,0)/points.length);};
  for(const side of[0,1])for(const t of[.85,.95]){skin.skeleton.bones=actual;const posed=radius(side,t);skin.skeleton.bones=baseline;const reference=radius(side,t);assert(posed/reference>.95&&posed/reference<1.05,'the transported frame preserves at least 95% of native wrist radius; a mixed 180-degree skin frame would collapse it to 58%');}skin.skeleton.bones=actual;
});
