import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {createHero} from '../src/player.js';
import {applyFacePigmentation} from '../src/face-pigmentation.js';
import {CHARACTER_COLOURS} from '../src/character-render-profile.js';
import {applyFestivalFaceStyle,applyFestivalWardrobeStyle,createFestivalEyebrowGeometry,festivalExpressionWeight,FESTIVAL_CHARACTER_STYLE,FESTIVAL_WARDROBE_DESIGN} from '../src/festival-character-style.js';
const sha=array=>createHash('sha256').update(new Uint8Array(array.buffer,array.byteOffset,array.byteLength)).digest('hex');
const geometryRecord=geometry=>({attributes:Object.fromEntries(Object.entries(geometry.attributes).filter(([key])=>key!=='color').map(([key,a])=>[key,sha(a.array)])),index:sha(geometry.index.array),morph:Object.fromEntries(Object.entries(geometry.morphAttributes).map(([key,attrs])=>[key,attrs.map(a=>sha(a.array))])),groups:structuredClone(geometry.groups)});
// The current factory may already install the accepted style. Reset only its
// pigment fields to the existing base, so this still tests first application.
function withoutFestivalPigment(hero,character){
 const face=hero.userData.face.geometry;applyFacePigmentation(face,character);delete face.userData.festivalFaceStyle;
 delete hero.userData.wardrobe.festivalStyle;
 for(const mesh of hero.userData.wardrobe.parts){
  if(!mesh.geometry.userData.festivalWardrobeStyle)continue;
  const part=mesh.geometry.userData.festivalWardrobeStyle.part;
  mesh.geometry.deleteAttribute('color');delete mesh.geometry.userData.festivalWardrobeStyle;delete mesh.material.userData.festivalWardrobeStyle;
  mesh.material.color.set(CHARACTER_COLOURS[character][part]);mesh.material.vertexColors=false;
 }
 return hero;
}

for(const character of ['marc','claire'])test(character+': face pigment and suit graphics preserve every source geometry, morph and bind bit',()=>{
 const hero=withoutFestivalPigment(createHero(character),character),face=hero.userData.face.geometry,before=geometryRecord(face),old=new Uint8Array(face.attributes.color.array),rough=sha(face.attributes.skinRoughness.array);
 const garments=hero.userData.wardrobe.parts.map(mesh=>({mesh,before:geometryRecord(mesh.geometry),onBeforeCompile:mesh.material.onBeforeCompile}));
 applyFestivalFaceStyle(face,character);
 assert.deepEqual(geometryRecord(face),before);assert.equal(sha(face.attributes.skinRoughness.array),rough);
 assert(face.userData.festivalFaceStyle.changedVertices>100);assert(face.userData.festivalFaceStyle.freckleVertices>2);
 for(let i=0;i<face.attributes.position.count;i++)if(face.attributes.position.getY(i)<=-.05||face.attributes.position.getZ(i)<=.16)assert.deepEqual([...face.attributes.color.array.slice(i*3,i*3+3)],[...old.slice(i*3,i*3+3)],'unmodified cervical/back pigment');
 const once=sha(face.attributes.color.array);applyFestivalFaceStyle(face,character);assert.equal(sha(face.attributes.color.array),once,'style application is idempotent');
 const result=applyFestivalWardrobeStyle(hero.userData.wardrobe,character);assert.equal(result.parts.length,2);assert.equal(result.addedDraws,0);assert.equal(result.addedTextures,0);assert(result.totalBytes<24*1024);
 for(const {mesh,before,onBeforeCompile}of garments){
  assert.deepEqual(geometryRecord(mesh.geometry),before);assert.equal(mesh.material.onBeforeCompile,onBeforeCompile,'live posed-normal hook remains unchanged');
  if(mesh.name==='Native chest')continue;
  assert.equal(mesh.material.type,'MeshToonMaterial');assert.equal(mesh.material.vertexColors,true);assert.equal(mesh.material.color.getHex(),0xffffff);
  assert.equal(mesh.geometry.attributes.color.normalized,true);assert.equal(mesh.geometry.attributes.color.array.constructor,Uint8Array);assert.equal(mesh.geometry.attributes.color.count,mesh.geometry.attributes.position.count);
  assert(new Set(mesh.geometry.attributes.color.array).size>20,'graphics contain actual multiple colours');
  assert.equal(mesh.geometry.userData.festivalWardrobeStyle.sourceSHA256,mesh.geometry.userData.authoredHuman.sourceSHA256);
 }
 assert.equal(face.userData.festivalFaceStyle.sourceSHA256,face.userData.authoredHead.sourceSHA256);
});

test('the actual team garments stay vivid blue and white, with contrasting upper chests and two declared signatures',()=>{
 const signatures=[];
 for(const character of ['marc','claire']){
  const wardrobe=createHero(character).userData.wardrobe;
  assert.equal(wardrobe.festivalStyle.designId,FESTIVAL_WARDROBE_DESIGN);
  signatures.push(wardrobe.festivalStyle.signature);
  for(const mesh of wardrobe.parts.filter(mesh=>mesh.geometry.userData.festivalWardrobeStyle)){
   const p=mesh.geometry.attributes.position,c=mesh.geometry.attributes.color;
   let white=0,blue=0,chest=0,chestWhite=0,chestBlue=0;
   for(let i=0;i<p.count;i++){
    const r=c.getX(i),g=c.getY(i),b=c.getZ(i);
    assert(b>=g&&g>=r,'the blue/white team must not introduce red, green or purple cloth');
    const isWhite=Math.min(r,g,b)>.82,isBlue=b>.55&&b-r>.28&&b-g>.28;
    white+=isWhite;blue+=isBlue;
    if(p.getZ(i)>.08&&p.getY(i)>.78&&p.getY(i)<1.02){chest++;chestWhite+=isWhite;chestBlue+=isBlue;}
   }
   assert(white>p.count*.10&&blue>p.count*.40,'both large white and vivid-blue regions must reach the real garment');
   if(mesh.name==='Native top')assert(chest>100&&chestWhite>chest*.10&&chestBlue>chest*.40,'front bust crops must contain both team colours');
   assert.equal(mesh.geometry.userData.festivalWardrobeStyle.designId,FESTIVAL_WARDROBE_DESIGN);
  }
  const before=wardrobe.parts.map(mesh=>mesh.geometry.attributes.color?sha(mesh.geometry.attributes.color.array):null);
  applyFestivalWardrobeStyle(wardrobe,character);
  assert.deepEqual(wardrobe.parts.map(mesh=>mesh.geometry.attributes.color?sha(mesh.geometry.attributes.color.array):null),before,'current wardrobe application remains idempotent');
 }
 assert.deepEqual(signatures,['cobalt-lightning','azure-shooting-star']);
});

test('the historical native face remains unstyled and both original brows fit actual source surface at fixed existing budget',()=>{
 const legacy=createHero('marc',{headProfile:'legacy-native-head-v1'}).userData.face.geometry,old=sha(legacy.attributes.color.array);
 applyFestivalFaceStyle(legacy,'marc');assert.equal(sha(legacy.attributes.color.array),old);assert.equal(legacy.userData.festivalFaceStyle,undefined);
 for(const character of ['marc','claire']){
  const face=createHero(character).userData.face.geometry;
  for(const side of [-1,1]){
   const g=createFestivalEyebrowGeometry(face.userData.landmarks[side<0?'leftBrow':'rightBrow'],side,character==='claire',face);
   assert.equal(g.attributes.position.count,145);assert.equal(g.index.count/3,224);assert(g.attributes.position.array.every(Number.isFinite));assert(g.attributes.normal.array.every(Number.isFinite));assert.equal(g.userData.sourceSHA256,face.userData.authoredHead.sourceSHA256);
  }
 }
});

test('the stronger smile reads real existing morphs, stays bounded and never writes closure/geometry',()=>{
 assert(festivalExpressionWeight({character:'marc',idle:true})>.3);
 assert(festivalExpressionWeight({character:'claire',idle:true})>festivalExpressionWeight({character:'marc',idle:true}));
 assert(festivalExpressionWeight({relief:1,recentCatch:true,catchAge:.3})>.6);
 assert(festivalExpressionWeight({effort:1,surprise:1})<festivalExpressionWeight({idle:true}));
 for(const character of ['marc','claire'])for(const relief of [-1,0,.5,1,10,NaN])for(const effort of [-1,0,.5,1,10,Infinity]){
  const value=festivalExpressionWeight({character,relief,effort,recentCatch:true,catchAge:.3});assert(Number.isFinite(value)&&value>=0&&value<=.78);
 }
 assert.throws(()=>festivalExpressionWeight({character:'other'}));
});
