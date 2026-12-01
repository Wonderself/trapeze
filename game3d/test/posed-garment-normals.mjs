// Historical authored-render reference; active Pixel14 is verified separately.
import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import * as T from '../node_modules/three/build/three.module.js';
import {createHero,poseHero,getCOM,getInertiaAboutAxis} from '../src/player.js';
import {CHARACTER_RENDER_PROFILE} from '../src/legacy-character-render-profile.js';
import {PoseNormalCache,preparePosedNormals,markPosedNormalsDirty,installPosedNormalObserver,configurePosedNormalMaterial} from '../src/posed-garment-normals.js';
import nativeContours from './fixtures/native-forearm-contours.json' with {type:'json'};

// These tests exercise CPU geometry and the pre-upload callback. Real shader
// compilation and GPU attribute readback are separate native-render checks.
const identity=()=>new T.Matrix4().toArray();
const byteCopy=array=>Buffer.from(new Uint8Array(array.buffer,array.byteOffset,array.byteLength));
const digest=array=>createHash('sha256').update(byteCopy(array)).digest('hex');
const topOf=hero=>hero.userData.wardrobe.parts.find(mesh=>mesh.name==='Native top');
function sourceAttributes(geometry){
  return Object.fromEntries([...Object.entries(geometry.attributes).filter(([name])=>name!=='posedNormal').map(([name,a])=>[name,byteCopy(a.array)]),['index',byteCopy(geometry.index.array)]]);
}
function physical(hero){
  const com=getCOM(hero).toArray(),inertias=[[1,0,0],[0,1,0],[0,0,1]].map(axis=>getInertiaAboutAxis(hero,axis));
  const nodes=[];hero.traverse(node=>nodes.push({node,local:node.matrix.toArray(),world:node.matrixWorld.toArray()}));
  return {com,inertias,nodes};
}
function assertPhysicalUnchanged(hero,before){
  assert.deepEqual(getCOM(hero).toArray(),before.com);
  assert.deepEqual([[1,0,0],[0,1,0],[0,0,1]].map(axis=>getInertiaAboutAxis(hero,axis)),before.inertias);
  for(const {node,local,world}of before.nodes){assert.deepEqual(node.matrix.toArray(),local);assert.deepEqual(node.matrixWorld.toArray(),world);}
}
function assertUnitFinite(array){
  for(let i=0;i<array.length;i+=3){const length=Math.hypot(array[i],array[i+1],array[i+2]);assert(Number.isFinite(length));assert(Math.abs(length-1)<1e-6,`normal ${i/3} is unit length`);}
}
function release(hero){for(const mesh of hero.userData.wardrobe.parts)mesh.geometry.dispose();hero.removeFromParent();}
function triangle({normal=new T.Vector3(0,0,1),boneCount=1,skinIndex=new Uint16Array(12)}={}){
  return new PoseNormalCache({positions:Float32Array.of(0,0,0,1,0,0,0,1,0),normal:Float32Array.from([...normal,...normal,...normal]),index:Uint16Array.of(0,1,2),skinIndex,skinWeight:Float32Array.of(1,0,0,0,1,0,0,0,1,0,0,0),normalGroup:Uint16Array.of(0,1,2),boneCount});
}
function update(cache,matrices){return cache.update({palette:Float32Array.from(matrices.flatMap(m=>m.toArray())),bindMatrix:identity(),bindMatrixInverse:identity()});}
function assertDirection(array,index,expected,tolerance=2e-7){assert(Math.hypot(array[index]-expected.x,array[index+1]-expected.y,array[index+2]-expected.z)<tolerance);}

test('both FULL21 tops prepare finite normals in actual recorded poses without changing source attributes or physical frames',()=>{
  for(const character of ['marc','claire']){
    const hero=createHero(character),wardrobe=hero.userData.wardrobe,top=topOf(hero),geometry=top.geometry;
    try{
      assert.equal(wardrobe.renderRigVersion,21);assert(wardrobe.authoredSource);
      assert.equal(wardrobe.posedNormals.meshes.length,1);assert.equal(wardrobe.posedNormals.meshes[0],top);
      const original=sourceAttributes(geometry),sourceNormalVersion=geometry.attributes.normal.version,seen=new Set();
      for(const fixture of nativeContours.actors[character].cases){
        hero.position.fromArray(fixture.rootPosition);hero.rotation.set(0,fixture.rootYaw,fixture.rootRoll);
        poseHero(hero,fixture.time,fixture.state,fixture.spin,fixture.context);hero.updateMatrixWorld(true);
        const before=physical(hero),prepared=preparePosedNormals(wardrobe),attribute=geometry.attributes.posedNormal;
        assert.equal(prepared.enabled,true);assert.equal(attribute.count,geometry.attributes.normal.count);assert.equal(attribute.usage,T.DynamicDrawUsage);
        assertUnitFinite(attribute.array);seen.add(digest(attribute.array));
        assert.deepEqual(sourceAttributes(geometry),original);assert.equal(geometry.attributes.normal.version,sourceNormalVersion);
        assertPhysicalUnchanged(hero,before);
        assert.equal(top.userData.posedNormals.invalidFinalNormals,0);
        assert.equal(preparePosedNormals(wardrobe).updates,0,'unchanged palette does not recalculate or dirty a second upload');
      }
      assert(seen.size>=3,'the fixture exercises genuinely different posed normal buffers');
    }finally{release(hero);}
  }
});

test('the scene observer chains once, respects visibility, skips unchanged palettes and removes disposed garments',()=>{
  for(const character of ['marc','claire']){
    const hero=createHero(character),wardrobe=hero.userData.wardrobe,top=topOf(hero),scene=new T.Scene(),parent=new T.Group();
    let previousCalls=0;scene.onBeforeRender=()=>previousCalls++;scene.add(parent);parent.add(hero);
    try{
      installPosedNormalObserver(scene);const observer=scene.onBeforeRender;installPosedNormalObserver(scene);assert.equal(scene.onBeforeRender,observer);
      poseHero(hero,1,'fly',0,{phase:'apex',flightT:.8,duration:2.325,velocity:{x:5,y:2},reachAlpha:0});scene.updateMatrixWorld(true);
      scene.onBeforeRender();assert.equal(previousCalls,1);assert.equal(top.userData.posedNormals.updates,1);
      const attribute=top.geometry.attributes.posedNormal,version=attribute.version;
      markPosedNormalsDirty(wardrobe);scene.onBeforeRender();assert.equal(attribute.version,version,'a dirty hint alone cannot force duplicate work');
      parent.visible=false;poseHero(hero,2,'swing',0,{phase:'catch',catchAge:.3,theta:.2});scene.updateMatrixWorld(true);scene.onBeforeRender();
      assert.equal(attribute.version,version,'hidden ancestor suppresses observer work');
      parent.visible=true;scene.onBeforeRender();assert.equal(attribute.version,version+1,'the next visible frame receives the changed palette');
      assert.equal(top.userData.posedNormals.updates,2);assertUnitFinite(attribute.array);
      top.geometry.dispose();assert.equal(wardrobe.posedNormals.state.records.length,0);
      assert.equal(preparePosedNormals(wardrobe).updates,0);scene.onBeforeRender();assert.equal(attribute.version,version+1,'disposed geometry is never updated again');
    }finally{release(hero);}
  }
});

test('the real active-profile material consumes the posed normal exactly once after skinning and before the normal matrix',()=>{
  for(const character of ['marc','claire']){
    const hero=createHero(character);
    try{
      const material=topOf(hero).material,callback=material.onBeforeCompile,key=material.customProgramCacheKey();
      assert.equal(configurePosedNormalMaterial(material),material);assert.equal(material.onBeforeCompile,callback);assert.equal(material.customProgramCacheKey(),key);
      assert.equal(material.type,CHARACTER_RENDER_PROFILE.fabric,'exercise the real material required by the active profile');
      assert.equal(material['is'+CHARACTER_RENDER_PROFILE.fabric],true);
      const library=material.isMeshToonMaterial?T.ShaderLib.toon:material.isMeshStandardMaterial?T.ShaderLib.standard:T.ShaderLib.phong;
      const shader={vertexShader:library.vertexShader,fragmentShader:library.fragmentShader,uniforms:T.UniformsUtils.clone(library.uniforms)};
      material.onBeforeCompile(shader);
      assert.equal(material.defines.USE_POSED_GARMENT_NORMALS,1,'the actual material enables the posed attribute path');
      const assignment=shader.vertexShader.indexOf('objectNormal = posedNormal;');
      assert(assignment>shader.vertexShader.indexOf('#include <skinnormal_vertex>'));
      assert(assignment<shader.vertexShader.indexOf('#include <defaultnormal_vertex>'));
      assert.equal(shader.vertexShader.split('objectNormal = posedNormal;').length,2);
      assert(shader.vertexShader.includes('attribute vec3 posedNormal;'));
    }finally{release(hero);}
  }
});

test('an identity palette reproduces authored normal bits, including non-geometric detail',()=>{
  const n=new T.Vector3(.12,-.06,1).normalize(),cache=triangle({normal:n}),before=byteCopy(cache.normal);
  assert.deepEqual(byteCopy(update(cache,[new T.Matrix4()])),before);
  assert.deepEqual(byteCopy(cache.normal),before);assert.deepEqual(cache.posedPosition,cache.positions);
});

test('rigid rotations transport authored tangent detail continuously across 180 degrees',()=>{
  const n=new T.Vector3(.12,-.06,1).normalize(),cache=triangle({normal:n}),before=byteCopy(cache.normal);
  const matrices=[new T.Matrix4().makeRotationFromEuler(new T.Euler(1.2,-.8,2.4)),...[-1e-4,0,1e-4].map(delta=>new T.Matrix4().makeRotationY(Math.PI+delta))];
  let previous;
  for(const rotation of matrices){
    const actual=update(cache,[rotation]),expected=n.clone().transformDirection(rotation);
    for(let v=0;v<actual.length;v+=3)assertDirection(actual,v,expected);
    if(previous&&rotation===matrices.at(-1))assert(Math.hypot(...actual.slice(0,3).map((v,i)=>v-previous[i]))<.00011,'a tiny crossing has no branch jump');
    previous=actual.slice(0,3);assertUnitFinite(actual);
  }
  assert.deepEqual(byteCopy(cache.normal),before);assert.equal(cache.invalidFinalNormals,0);assert.equal(cache.tangentFallbacks,0);
});

test('non-rigid skinning follows the independently measured deformed triangle, rather than interpolated bone normals',()=>{
  const cache=triangle({boneCount:2,skinIndex:Uint16Array.of(0,0,0,0,1,0,0,0,0,0,0,0)}),rotation=new T.Matrix4().makeRotationY(.8);
  rotation.setPosition(0,0,.4);
  const actual=update(cache,[new T.Matrix4(),rotation]),a=new T.Vector3(),b=new T.Vector3(1,0,0).applyMatrix4(rotation),c=new T.Vector3(0,1,0);
  const expected=new T.Vector3().crossVectors(b.clone().sub(a),c.clone().sub(a)).normalize();
  assert.deepEqual(Array.from(cache.posedPosition.slice(0,3)),a.toArray());
  assertDirection(cache.posedPosition,3,b,1e-7);assertDirection(cache.posedPosition,6,c,1e-7);
  for(let v=0;v<actual.length;v+=3)assertDirection(actual,v,expected);
  assert(expected.dot(new T.Vector3(0,0,1))<.95,'the fixture separates the surface normal from the first vertex bone normal');
});

test('coincident vertices on a hard material rim keep their separate authored normal directions',()=>{
  const z=new T.Vector3(.1,-.05,1).normalize(),x=new T.Vector3(1,.08,-.03).normalize();
  const cache=new PoseNormalCache({positions:Float32Array.of(0,0,0,1,0,0,0,1,0,0,0,0,0,1,0,0,0,1),normal:Float32Array.from([...z,...z,...z,...x,...x,...x]),index:Uint16Array.of(0,1,2,3,4,5),skinIndex:new Uint16Array(24),skinWeight:Float32Array.from(Array.from({length:6},()=>[1,0,0,0]).flat()),normalGroup:Uint16Array.of(0,1,2,3,4,5),boneCount:1});
  const rotation=new T.Matrix4().makeRotationFromEuler(new T.Euler(.4,-.7,1.1)),actual=update(cache,[rotation]);
  assert.deepEqual(cache.posedPosition.slice(0,3),cache.posedPosition.slice(9,12));
  assertDirection(actual,0,z.clone().transformDirection(rotation));assertDirection(actual,9,x.clone().transformDirection(rotation));
  assert(new T.Vector3(...actual.slice(0,3)).dot(new T.Vector3(...actual.slice(9,12)))<.2,'hard rim normals are not welded or averaged');
});

test('collapsed primary edges and fully collapsed faces retain finite unit fallback normals',()=>{
  const n=new T.Vector3(.12,-.06,1).normalize(),indices=Uint16Array.of(0,0,0,0,1,0,0,0,2,0,0,0);
  // The first triangle loses its long X edge. A second, surviving triangle
  // still supplies an unambiguous +Z surface normal at vertex0; its Y edge
  // independently fixes the material azimuth after the primary edge vanishes.
  const secondary=new PoseNormalCache({positions:Float32Array.of(0,0,0,3,0,0,0,1,0,1,0,0,0,1,0),normal:Float32Array.from(Array.from({length:5},()=>n.toArray()).flat()),index:Uint16Array.of(0,1,2,0,3,4),skinIndex:Uint16Array.of(0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0),skinWeight:Float32Array.from(Array.from({length:5},()=>[1,0,0,0]).flat()),normalGroup:Uint16Array.of(0,1,2,3,4),boneCount:2});
  const recovered=update(secondary,[new T.Matrix4(),new T.Matrix4().makeTranslation(-3,0,0)]);
  assert(secondary.tangentFallbacks>0);assert(secondary.zeroGeometricGroups>0);assertUnitFinite(recovered);assertDirection(recovered,0,n);
  const collapsed=triangle({normal:n,boneCount:3,skinIndex:indices});
  const actual=update(collapsed,[new T.Matrix4(),new T.Matrix4().makeTranslation(-1,0,0),new T.Matrix4().makeTranslation(0,-1,0)]);
  assert(collapsed.posedPosition.every(value=>value===0));assert(collapsed.tangentFallbacks>0);assert(collapsed.zeroGeometricGroups>0);
  assert.equal(collapsed.invalidFinalNormals,0);assertUnitFinite(actual);
  for(let v=0;v<actual.length;v+=3)assertDirection(actual,v,n);
});
