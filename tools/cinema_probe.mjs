// Actual full-frame proof pack. Passing physical/resource assertions does not
// approve artistic identity; human review of these PNGs/films remains separate.
import assert from 'node:assert/strict';
import {savePortraitEvidence,verifyRenderPipeline,createRoutineSuite,validatePhysical,SHOWS} from './routine_browser.mjs';
const suite=await createRoutineSuite(process.argv[2],process.argv[3],'cinema-probe');
const phoneOnly=process.argv.includes('--phone-only');
const option=n=>process.argv.find(a=>a.startsWith(n+'='))?.slice(n.length+1);
const characterFilter=option('--character'),showFilter=option('--show');
if(characterFilter&&!['marc','claire'].includes(characterFilter))throw Error('Unknown character');
if(showFilter&&!SHOWS.some(show=>show.id===showFilter))throw Error('Unknown show');
const profiles=[['marc',true,{width:390,height:844}],['claire',true,{width:390,height:844}],...phoneOnly?[]:[['marc',true,{width:844,height:390}],['claire',true,{width:844,height:390}],['marc',false,{width:1280,height:800}]]].filter(([character])=>!characterFilter||character===characterFilter);
const selectedShows=SHOWS.filter(show=>!showFilter||show.id===showFilter);
suite.report.scope={profiles:profiles.map(([character,touch,viewport])=>({character,touch,viewport})),shows:selectedShows.map(show=>show.id),humanArtApproval:'NOT AUTOMATED',hardwarePerformance:'NOT MEASURED by controlled animation clock'};
let game;
try{
 for(const [character,touch,viewport]of profiles){
  game=await suite.open(character,touch,{fullfx:true,viewport,deviceScaleFactor:touch?2:1});
  const portraits=await savePortraitEvidence(game.page,suite.out),menu=await game.capture(`menu-${viewport.width}x${viewport.height}`),startup=suite.report.startup.at(-1),roots=new Set(),packRoots=new Set();
  for(const show of selectedShows){
   await game.start(show.id);
   const quality=startup.deferredEngine?await game.page.evaluate(()=>__game.quality()):null,pipeline=startup.eagerAssetBaseline?null:verifyRenderPipeline(await game.page.evaluate(()=>__game.renderPipeline()),{quality});
   await game.advance(1);const label=`${show.id}-${viewport.width}x${viewport.height}`,ready=await game.capture(label+'-ready'),environment=await game.environment();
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
   const characterAssets=await game.runtime();assert.equal(characterAssets.textureCount,5);
   assert.deepEqual(game.errors,[]);
   suite.report.runs.push({kind:'full-frame three-biome visual evidence',character,touch,viewport,show:show.id,portraits,pipeline,quality,environment,characterAssets,menu,ready,air,contact,physical:validatePhysical(samples,`cinematic ${show.id} full scene`),status:'PASS',artReview:'PENDING independent human review'});
   console.log(`CINEMA ${show.id}/${character}/${viewport.width}x${viewport.height}: actual selected pack, native charge and grip PASS; art review pending`);
   await game.menu();
  }
  if(roots.size)assert.equal(packRoots.size,selectedShows.length,'show selections reused the same attached geometry root');
  const gl=await game.page.evaluate(()=>window.__routineGL);assert.equal(gl.contexts,1,'show switching created multiple WebGL contexts');
  await game.context.close();game=null;
 }
}catch(error){suite.report.failures.push(error.stack||error.message);console.error(error);}
finally{await game?.context.close();await suite.finish();}
