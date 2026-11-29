// Full-frame visual review of actual characters, environment and native jumps.
import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
import path from 'node:path';
import {savePortraitEvidence,verifyRenderPipeline,createRoutineSuite,validatePhysical} from './routine_browser.mjs';
const suite=await createRoutineSuite(process.argv[2],process.argv[3],'cinema-probe');
let game;
try{
 for(const [character,touch,viewport]of [['marc',true,{width:390,height:844}],['claire',true,{width:390,height:844}],['marc',false,{width:1280,height:800}]]){
  game=await suite.open(character,touch,{fullfx:true,viewport,deviceScaleFactor:touch?2:1});
  const portraits=await savePortraitEvidence(game.page,suite.out);
  const menu=await game.capture('menu');
  const startup=suite.report.startup.at(-1);
  await game.start('marina');const quality=startup.deferredEngine?await game.page.evaluate(()=>__game.quality()):null;const pipeline=startup.eagerAssetBaseline?null:verifyRenderPipeline(await game.page.evaluate(()=>__game.renderPipeline()),{quality});await game.advance(1);const ready=await game.capture('world-ready');
  const launched=await game.launch(.30),samples=[...launched.trace,launched.flight];
  samples.push(...await game.advance(240,'age',.65));const air=await game.capture('world-air');samples.push(air.sample);
  samples.push(...await game.advance(360,'land'));const caught=await game.read();
  assert.equal(caught.state,'swing');assert.equal(caught.active,1);assert.equal(caught.lives,3);
  samples.push(...await game.advance(10));const contact=await game.capture('world-catch');samples.push(contact.sample);
  const assets=await game.page.evaluate(()=>({game:document.documentElement.dataset.gameAssets,coast:document.documentElement.dataset.coastalTextures,lighting:document.documentElement.dataset.coastalLighting,facade:document.documentElement.dataset.coastalFacade,characters:document.documentElement.dataset.characterTextureCount}));
  assert.deepEqual(assets,{game:'ready',coast:'ready',lighting:'ready',facade:'ready',characters:startup.eagerAssetBaseline?'10':'5'});
  assert.deepEqual(game.errors,[]);
  suite.report.runs.push({kind:'full frame cinematic review',character,touch,viewport,portraits,pipeline,quality,assets,menu,ready,air,contact,physical:validatePhysical(samples,'cinematic full scene'),status:'PASS'});
  console.log(`CINEMA ${character}/${viewport.width} full scene, native .30 charge and actual grip PASS`);
  await game.context.close();game=null;
 }
}catch(error){suite.report.failures.push(error.stack||error.message);console.error(error);}
finally{await game?.context.close();await suite.finish();}
