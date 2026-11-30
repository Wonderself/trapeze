import * as THREE from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import wardrobe from './data/human-wardrobe.json' with {type:'json'};
import {applyCharacterSculpt} from './character-sculpt.js';
import {createCharacterRenderRig,poseCharacterRenderRig} from './character-render-rig.js';
import {makeGarmentMaterial,makeBodySkinMaterial,makeCharacterMaterial} from './character-surfaces.js';

function shirtSkeleton(source,rig){
  const bones=[...source.bones],frames=[],forearms=[],wrists=[];
  const create=(bone,target,name,upper=null)=>{
    const actual=source.bones[bone],helper=new THREE.Object3D();helper.matrixAutoUpdate=false;actual.parent.add(helper);helper.matrix.copy(actual.matrix);helper.name=name;helper.matrixWorld.copy(actual.matrixWorld);
    const frame={helper,source:actual,elbow:target,upper,blend:0,parentInverse:new THREE.Matrix4()};bones[bone]=helper;return frame;
  };
  for(const[bone,side]of[[3,0],[6,1]])frames.push(create(bone,rig.elbows[side],`Cloth upper arm ${side}`));
  for(const[bone,side]of[[4,0],[7,1]]){const frame=create(bone,rig.wrists[side],`Anatomical forearm ${side}`,frames[side]);frame.side=side;forearms.push(frame);bones[side?18:17]=frame.helper;}
  for(const[bone,side]of[[5,0],[8,1]]){const frame=create(bone,rig.wrists[side],`Anatomical wrist ${side}`,frames[side]);frame.wrist=true;frame.lower=forearms[side];wrists.push(frame);}
  return {skeleton:new THREE.Skeleton(bones,source.boneInverses.map(matrix=>matrix.clone())),frames,forearms,wrists};
}

function updateShirtFrames(wardrobe){
  const scratch=wardrobe.frameScratch||(wardrobe.frameScratch={origin:new THREE.Vector3(),y:new THREE.Vector3(),front:new THREE.Vector3(),z:new THREE.Vector3(),sourceZ:new THREE.Vector3(),cross:new THREE.Vector3(),axis:new THREE.Vector3(0,1,0),down:new THREE.Vector3(),scale:new THREE.Vector3(),current:new THREE.Quaternion(),roll:new THREE.Quaternion(),upperY:new THREE.Vector3(),transport:new THREE.Quaternion()});
  const {origin,y,front,z,sourceZ,cross,axis,down,scale,current,roll,upperY,transport}=scratch;
  down.set(0,-1,0).transformDirection(wardrobe.torso.matrixWorld);
  for(const frame of wardrobe.armFrames){
    origin.setFromMatrixPosition(frame.source.matrixWorld);
    if(frame.wrist){frame.blend=frame.lower.blend;if(frame.blend===0){frame.helper.matrix.copy(frame.source.matrix);frame.helper.matrixWorld.copy(frame.source.matrixWorld);}else{frame.helper.matrixWorld.copy(frame.lower.helper.matrixWorld).setPosition(origin);frame.parentInverse.copy(frame.helper.parent.matrixWorld).invert();frame.helper.matrix.multiplyMatrices(frame.parentInverse,frame.helper.matrixWorld);}continue;}
    y.setFromMatrixPosition(frame.elbow.matrixWorld).sub(origin).normalize();
    const amount=frame.upper?frame.upper.blend:THREE.MathUtils.smoothstep(y.dot(down),-.95,.80);frame.blend=amount;
    if(amount===0){frame.helper.matrix.copy(frame.source.matrix);frame.helper.matrixWorld.copy(frame.source.matrixWorld);frame.roll=undefined;continue;}
    // The analytical elbow plane can roll a humerus by almost half a turn
    // while its centreline hardly changes. One transported anatomical frame
    // must drive both skin and cloth; sharing only the shirt left the biceps
    // rolled through its cuff. Continue that frame across the elbow. This is a
    // render-only frame: real joint matrices, centres, grips and mass stay exact.
    front.set(0,0,1).transformDirection(wardrobe.torso.matrixWorld);
    if(frame.upper){upperY.set(0,1,0).transformDirection(frame.upper.helper.matrixWorld);z.set(0,0,1).transformDirection(frame.upper.helper.matrixWorld).applyQuaternion(transport.setFromUnitVectors(upperY,y));}
    else z.copy(front).addScaledVector(y,-front.dot(y)).normalize();
    sourceZ.set(0,0,1).transformDirection(frame.source.matrixWorld);
    let angle=Math.atan2(y.dot(cross.crossVectors(sourceZ,z)),sourceZ.dot(z));
    if(Number.isFinite(frame.roll))angle+=Math.PI*2*Math.round((frame.roll-angle)/(Math.PI*2));
    frame.roll=angle;
    // Unwrap the roll before blending: shortest-arc quaternion slerp has a
    // discontinuity when this anatomical correction crosses half a turn.
    frame.source.matrixWorld.decompose(origin,current,scale);
    current.multiply(roll.setFromAxisAngle(axis,angle*(frame.upper?1:amount)));
    if(frame.upper)current.multiply(roll.setFromAxisAngle(axis,(wardrobe.renderRig.pose.forearmPronation[frame.side]||0)*.65*amount));
    frame.helper.matrixWorld.compose(origin,current,scale);
    frame.parentInverse.copy(frame.helper.parent.matrixWorld).invert();frame.helper.matrix.multiplyMatrices(frame.parentInverse,frame.helper.matrixWorld);
  }
}

function geometryFor(source){
  const geometry=new THREE.BufferGeometry();
  geometry.setAttribute('position',new THREE.Float32BufferAttribute(source.positions,3));
  geometry.setAttribute('uv',new THREE.Float32BufferAttribute(source.uv,2));
  geometry.setAttribute('skinIndex',new THREE.Uint16BufferAttribute(source.skinIndex,4));
  geometry.setAttribute('skinWeight',new THREE.Float32BufferAttribute(source.skinWeight,4));
  geometry.setAttribute('faceRegion',new THREE.Float32BufferAttribute(new Float32Array(source.positions.length/3*4),4));
  geometry.setIndex(source.index);geometry.computeVertexNormals();
  // Native UV splits keep their atlas islands but share a smooth tissue/cloth
  // normal. They are not seams or separate pieces in the garment itself.
  const groups=new Map(),p=geometry.attributes.position,n=geometry.attributes.normal;
  for(let i=0;i<p.count;i++){
    const key=[p.getX(i),p.getY(i),p.getZ(i)].map(v=>Math.round(v*1e5)).join(',');
    if(!groups.has(key))groups.set(key,[]);groups.get(key).push(i);
  }
  for(const ids of groups.values())if(ids.length>1){const normal=new THREE.Vector3();for(const i of ids)normal.add(new THREE.Vector3().fromBufferAttribute(n,i));normal.normalize();for(const i of ids)n.setXYZ(i,normal.x,normal.y,normal.z);}
  geometry.computeBoundingSphere();return geometry;
}

function matchNativeNeckNormals(geometry,hero){
  const face=hero.userData.face,body=hero.userData.skeleton.body,faceP=face.geometry.attributes.position,faceN=face.geometry.attributes.normal;
  const toBody=body.matrixWorld.clone().invert().multiply(face.matrixWorld),normalMatrix=new THREE.Matrix3().getNormalMatrix(toBody),points=new Map(),key=p=>p.toArray().map(v=>Math.round(v*1e4)).join(',');
  for(let i=0;i<faceP.count;i++){
    const p=new THREE.Vector3().fromBufferAttribute(faceP,i).applyMatrix4(toBody);if(p.y>1.13)continue;
    const k=key(p);if(!points.has(k))points.set(k,[]);points.get(k).push({p,n:new THREE.Vector3().fromBufferAttribute(faceN,i).applyMatrix3(normalMatrix).normalize()});
  }
  const p=geometry.attributes.position,n=geometry.attributes.normal;let matches=0;
  for(let i=0;i<p.count;i++){
    const point=new THREE.Vector3().fromBufferAttribute(p,i),candidate=points.get(key(point))?.find(v=>v.p.distanceTo(point)<2e-6);
    if(candidate){n.setXYZ(i,candidate.n.x,candidate.n.y,candidate.n.z);matches++;}
  }
  geometry.userData.nativeNeckMatches=matches;
}

function prepareBoneBounds(mesh){
  const p=mesh.geometry.attributes.position,ids=mesh.geometry.attributes.skinIndex,weights=mesh.geometry.attributes.skinWeight;
  const transforms=mesh.skeleton.boneInverses.map(inverse=>new THREE.Matrix4().multiplyMatrices(inverse,mesh.bindMatrix));
  const boxes=transforms.map(()=>new THREE.Box3()),point=new THREE.Vector3();
  let sumError=0;
  for(let i=0;i<p.count;i++){
    let sum=0;
    for(let influence=0;influence<4;influence++){
      const weight=weights.array[i*4+influence];sum+=weight;if(weight<=0)continue;
      const bone=ids.array[i*4+influence];
      point.fromBufferAttribute(p,i).applyMatrix4(transforms[bone]);boxes[bone].expandByPoint(point);
    }
    sumError=Math.max(sumError,Math.abs(1-sum));
  }
  mesh.userData.nativeWeightSumError=sumError;
  mesh.userData.nativeBoneBounds=boxes.map((box,bone)=>({bone,box,posed:new THREE.Box3()})).filter(entry=>!entry.box.isEmpty());
  mesh.boundingBox=new THREE.Box3();
}

function updateBoneBounds(mesh){
  const matrix=mesh.userData.nativeBoundsMatrix||(mesh.userData.nativeBoundsMatrix=new THREE.Matrix4());
  mesh.boundingBox.makeEmpty();
  for(const entry of mesh.userData.nativeBoneBounds){
    matrix.multiplyMatrices(mesh.bindMatrixInverse,mesh.skeleton.bones[entry.bone].matrixWorld);
    mesh.boundingBox.union(entry.posed.copy(entry.box).applyMatrix4(matrix));
  }
  // Positive, normalized skinning is a convex combination of these bone-local
  // points. Their transformed union therefore contains every skinned vertex,
  // without visiting the geometry again at each pose. Native parts have no
  // morph targets; the separate face/hands/hair retain their existing bounds.
  // Float32 normalization can leave a tiny sum error. Three applies the bind
  // inverse after blending, so bound its affine residual even far along the
  // rail instead of assuming the weights sum to exactly one in Float64.
  const inverse=mesh.bindMatrixInverse.elements,error=mesh.userData.nativeWeightSumError;
  for(const [axis,index]of[['x',12],['y',13],['z',14]]){
    const pad=error*Math.max(Math.abs(mesh.boundingBox.min[axis]-inverse[index]),Math.abs(mesh.boundingBox.max[axis]-inverse[index]))+1e-7;
    mesh.boundingBox.min[axis]-=pad;mesh.boundingBox.max[axis]+=pad;
  }
}

export function* createNativeWardrobeSteps(hero){
  const rig=hero.userData.skeleton,character=hero.userData.char;
  const renderRig=createCharacterRenderRig(hero);
  const objects={pelvis:rig.pelvis,torso:rig.torso,head:rig.head,...renderRig.bones};
  for(const [suffix,side]of[['Negative',0],['Positive',1]])Object.assign(objects,{
    ['shoulder'+suffix]:rig.shoulders[side],['elbow'+suffix]:rig.elbows[side],['wrist'+suffix]:rig.wrists[side],
    ['hip'+suffix]:rig.hips[side],['knee'+suffix]:rig.knees[side],['ankle'+suffix]:rig.ankles[side],
  });
  for(const [suffix,side]of[['Negative',0],['Positive',1]]){
    const source=wardrobe.characters[character].bindArms[suffix];
    const quaternion=basis=>new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(...basis.map(v=>new THREE.Vector3(...v))));
    const upper=quaternion(source.upper),lower=quaternion(source.lower);
    rig.shoulders[side].quaternion.copy(upper);rig.elbows[side].quaternion.copy(upper.clone().invert().multiply(lower));
  }
  hero.updateMatrixWorld(true);
  const skeleton=new THREE.Skeleton(wardrobe.bones.map(name=>objects[name]));
  const parts=[],shirt=shirtSkeleton(skeleton,rig);
  for(const part of['top','bottom','chest']){
    const source=wardrobe.characters[character][part],material=part==='chest'?makeBodySkinMaterial(character)
      :makeGarmentMaterial(character+'-'+part,part==='top'?(character==='marc'?0x526777:0xc58f7f):0xffffff);
    const geometry=applyCharacterSculpt(geometryFor(source),character,part);if(part==='chest')matchNativeNeckNormals(geometry,hero);
    const mesh=new THREE.SkinnedMesh(geometry,material);
    mesh.name='Native '+part;mesh.castShadow=true;mesh.userData.asset=source.asset;rig.body.add(mesh);mesh.updateMatrixWorld(true);
    mesh.bind(part==='bottom'?skeleton:shirt.skeleton,mesh.matrixWorld);mesh.normalizeSkinWeights();
    prepareBoneBounds(mesh);
    // All possible acrobatic poses fit this conservative sphere. Camera boxes
    // use the per-bone envelope; exact ring crossings still skin every vertex.
    mesh.boundingSphere=new THREE.Sphere(new THREE.Vector3(0,.4,0),2.2);
    parts.push(mesh);
    yield part==='chest'?'wardrobe-skin':'wardrobe-'+part;
  }
  const details=[],buttons=wardrobe.characters[character].buttons;
  if(buttons?.length){
    const top=parts.find(mesh=>mesh.name==='Native top'),probe=new THREE.Mesh(top.geometry,new THREE.MeshBasicMaterial({side:THREE.DoubleSide})),ray=new THREE.Raycaster(),pieces=[];
    probe.updateMatrixWorld();
    for(const position of buttons){
      const p=new THREE.Vector3(...position);ray.set(new THREE.Vector3(p.x,p.y,1),new THREE.Vector3(0,0,-1));const hit=ray.intersectObject(probe)[0];if(hit)p.z=hit.point.z+.0013;
      const geometry=new THREE.CylinderGeometry(.0027,.0027,.0016,16);geometry.rotateX(Math.PI/2);geometry.translate(p.x,p.y-.42,p.z);pieces.push(geometry);
    }
    const detail=new THREE.Mesh(mergeGeometries(pieces),makeCharacterMaterial('metal',0x20282c,{metalness:.05,roughness:.48,specularIntensity:.42}));
    detail.name='Round polo buttons';detail.castShadow=true;rig.torso.add(detail);details.push(detail);for(const geometry of pieces)geometry.dispose();probe.material.dispose();
  }
  yield 'wardrobe-buttons';
  const result={skeleton,parts,details,bones:wardrobe.bones,shirtFrames:shirt.frames,armFrames:[...shirt.frames,...shirt.forearms,...shirt.wrists],torso:rig.torso,renderRig};
  renderRig.anatomicalArms=result.armFrames;
  result.refresh=pose=>updateNativeWardrobe(result,pose);
  return result;
}

export function createNativeWardrobe(hero){
  const steps=createNativeWardrobeSteps(hero);let step;
  do{step=steps.next();}while(!step.done);
  return step.value;
}

export function updateNativeWardrobe(wardrobe,pose){
  if(pose)poseCharacterRenderRig(wardrobe.renderRig,pose);
  updateShirtFrames(wardrobe);
  for(const mesh of wardrobe.parts)updateBoneBounds(mesh);
}
