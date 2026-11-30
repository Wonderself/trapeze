// Actual full-frame proof pack. Passing physical/resource assertions does not
// approve artistic identity; human review of these PNGs/films remains separate.
import assert from 'node:assert/strict';
import path from 'node:path';
import {savePortraitEvidence,verifyRenderPipeline,createRoutineSuite,validatePhysical,SHOWS} from './routine_browser.mjs';
import {expectedCharacterTextureCount} from './character_asset_contract.mjs';
const suite=await createRoutineSuite(process.argv[2],process.argv[3],'cinema-probe');
const phoneOnly=process.argv.includes('--phone-only');
const faces=process.argv.includes('--faces');
const option=n=>process.argv.find(a=>a.startsWith(n+'='))?.slice(n.length+1);
const characterFilter=option('--character'),showFilter=option('--show');
if(characterFilter&&!['marc','claire'].includes(characterFilter))throw Error('Unknown character');
if(showFilter&&!SHOWS.some(show=>show.id===showFilter))throw Error('Unknown show');
const profiles=[['marc',true,{width:390,height:844}],['claire',true,{width:390,height:844}],...phoneOnly?[]:[['marc',true,{width:844,height:390}],['claire',true,{width:844,height:390}],['marc',false,{width:1280,height:800}]]].filter(([character])=>!characterFilter||character===characterFilter);
const selectedShows=SHOWS.filter(show=>!showFilter||show.id===showFilter);
suite.report.scope={profiles:profiles.map(([character,touch,viewport])=>({character,touch,viewport})),shows:selectedShows.map(show=>show.id),humanArtApproval:'NOT AUTOMATED',hardwarePerformance:'NOT MEASURED by controlled animation clock'};
// Optional offline inspection. Reframe the existing game camera in the exact
// active HDR/light/postprocessing pipeline; never create a portrait renderer.
// The native blink and the explicitly posed lid-shape checks remain separate.
async function faceFrame(game,label,forcedBlink=null){
 const meta=await game.page.evaluate(forcedBlink=>{
  const f=__game.inspectFrame(),hero=f.hero,face=hero.userData.face;
  hero.updateMatrixWorld(true);
  const vector=(x,y,z)=>face.position.clone().set(x,y,z);
  const focus=face.localToWorld(vector(0,-.035,0));
  const forward=vector(0,0,1).transformDirection(face.matrixWorld);
  const across=vector(1,0,0).transformDirection(face.matrixWorld);
  const up=vector(0,1,0).transformDirection(face.matrixWorld);
  const camera={position:f.camera.position.toArray(),quaternion:f.camera.quaternion.toArray(),fov:f.camera.fov,near:f.camera.near,far:f.camera.far};
  const morphs=[...face.morphTargetInfluences];
  if(forcedBlink!==null)face.morphTargetInfluences[0]=forcedBlink;
  const height=.66*hero.userData.skeleton.size;
  f.camera.fov=24;f.camera.near=.03;
  f.camera.position.copy(focus).addScaledVector(forward,height/(2*Math.tan(Math.PI/15))).addScaledVector(across,.16*height).addScaledVector(up,.05*height);
  f.camera.lookAt(focus);f.camera.updateProjectionMatrix();f.scene.updateMatrixWorld(true);f.render();
  const result={state:__game.state(),nativeMorphs:morphs,displayedMorphs:[...face.morphTargetInfluences],eyeAngles:hero.userData.eyes.map(eye=>eye.rotation.toArray()),camera:{position:f.camera.position.toArray(),quaternion:f.camera.quaternion.toArray(),fov:f.camera.fov,aspect:f.camera.aspect},environment:__game.environment(),forcedBlink};
  window.__faceProbeRestore={camera,morphs};return result;
 },forcedBlink);
 const style=await game.page.addStyleTag({content:'body>*:not(#app){visibility:hidden!important}#app{visibility:visible!important}'});
 const file=path.join(suite.out,`face-${game.character}-${label}.png`);
 try{await game.page.screenshot({path:file});}
 finally{await style.evaluate(node=>node.remove());await game.page.evaluate(()=>{
  const f=__game.inspectFrame(),saved=window.__faceProbeRestore;
  f.camera.position.fromArray(saved.camera.position);f.camera.quaternion.fromArray(saved.camera.quaternion);f.camera.fov=saved.camera.fov;f.camera.near=saved.camera.near;f.camera.far=saved.camera.far;f.camera.updateProjectionMatrix();
  f.hero.userData.face.morphTargetInfluences.splice(0,saved.morphs.length,...saved.morphs);delete window.__faceProbeRestore;
 });}
 return{file,...meta};
}
async function inspectFace(game,label){
 const native=[];
 // Observe an actual spontaneous blink on the loaded playable actor. No time
 // rewinding, changed morph or pose context is used for this sequence.
 const found=await game.page.evaluate(()=>{for(let i=0;i<660;i++){__routineTick();if(__game.inspectFrame().hero.userData.face.morphTargetInfluences[0]>.06)return true;}return false;});
 assert(found,'native face never began its measured spontaneous blink');
 for(let i=0;i<11;i++){native.push(await faceFrame(game,`${label}-native-${String(i).padStart(2,'0')}`));await game.advance(1);}
 const lids=[];for(const amount of[0,.5,1])lids.push(await faceFrame(game,`${label}-lid-${amount}`,amount));
 return{method:'Existing playable actor and active world renderer; authoring camera only. Native sequence untouched; separate 0/.5/1 lid morph inspection is explicitly posed, not gameplay animation.',native,lids};
}
let game;
try{
 for(const [character,touch,viewport]of profiles){
  game=await suite.open(character,touch,{fullfx:true,viewport,deviceScaleFactor:touch?2:1});
  const portraits=await savePortraitEvidence(game.page,suite.out),menu=await game.capture(`menu-${viewport.width}x${viewport.height}`),startup=suite.report.startup.at(-1),roots=new Set(),packRoots=new Set();
  for(const show of selectedShows){
   await game.start(show.id);
   const quality=startup.deferredEngine?await game.page.evaluate(()=>__game.quality()):null,pipeline=startup.eagerAssetBaseline?null:verifyRenderPipeline(await game.page.evaluate(()=>__game.renderPipeline()),{quality});
   await game.advance(1);const label=`${show.id}-${viewport.width}x${viewport.height}`,ready=await game.capture(label+'-ready'),environment=await game.environment();
   const faceReview=faces?await inspectFace(game,label):null;
   if(environment.state){
    roots.add(environment.root.uuid);packRoots.add(environment.root.childUUID);
    assert.equal(roots.size,1,'show switch appended another stable-world container');assert.equal(environment.root.children,1,'a hidden prior world remains attached');
    assert.equal(environment.state.world.activeId,show.id);assert.equal(environment.programme.id,show.id);
   }
   const launched=await game.launch(.30),samples=[...launched.trace,launched.flight];
   samples.push(...await game.advance(240,'age',.65));const air=await game.capture(label+'-air');samples.push(air.sample);
   samples.push(...await game.advance(360,'land'));const caught=await game.read();
   assert.equal(caught.state,'swing');assert.equal(caught.active,show.start+1);assert.equal(caught.lives,3);
   samples.push(...await game.advance(10));const contact=await game.capture(label+'-catch');samples.push(contact.sample);
   const characterAssets=await game.runtime();assert.equal(characterAssets.textureCount,expectedCharacterTextureCount(character));
   assert.deepEqual(game.errors,[]);
   suite.report.runs.push({kind:'full-frame three-biome visual evidence',character,touch,viewport,show:show.id,portraits,pipeline,quality,environment,characterAssets,menu,ready,air,contact,faceReview,physical:validatePhysical(samples,`cinematic ${show.id} full scene`),status:'PASS',artReview:'PENDING independent human review'});
   console.log(`CINEMA ${show.id}/${character}/${viewport.width}x${viewport.height}: actual selected pack, native charge and grip PASS; art review pending`);
   await game.menu();
  }
  if(roots.size)assert.equal(packRoots.size,selectedShows.length,'show selections reused the same attached geometry root');
  const gl=await game.page.evaluate(()=>window.__routineGL);assert.equal(gl.contexts,1,'show switching created multiple WebGL contexts');
  await game.context.close();game=null;
 }
}catch(error){suite.report.failures.push(error.stack||error.message);console.error(error);}
finally{await game?.context.close();await suite.finish();}
