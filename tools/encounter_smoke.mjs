// Authored low/high lines, real apertures and water/fast-retry recovery.
// Show completion/Gold and figure identities have separate acceptance runners.
import assert from 'node:assert/strict';
import {checkRing} from './ring_geometry_qa.mjs';
import {createRoutineSuite,SHOWS,LEGACY_RECORDS,TAP_HOLD,CHARGED_HOLD,openRingGaugeAim,validatePhysical,distance} from './routine_browser.mjs';
const suite=await createRoutineSuite(process.argv[2],process.argv[3],'encounters');
let game;

async function mountedEnvironment(showId){
 const value=await game.page.evaluate(()=>{
  const diagnostic=__game.environment(),frame=__game.inspectFrame(),root=frame.scene.getObjectByName('activeEnvironmentWorld');
  const groups=(root?.children||[]).filter(o=>o.visible),group=groups[0],geometry=new Set();let meshes=0,vertices=0,triangles=0;
  group?.traverse(o=>{if(o.isMesh){meshes++;if(!geometry.has(o.geometry)){geometry.add(o.geometry);const p=o.geometry.attributes.position;vertices+=p?.count||0;triangles+=(o.geometry.index?.count||p?.count||0)/3;}}});
  return{diagnostic,groups:groups.length,groupId:group?.userData.environmentId,uuid:group?.uuid,meshes,vertices,triangles,sector:__game.state().world};
 });
 const e=value.diagnostic,topology={marina:'horizontal-urban-quay',airshow:'vertical-karst-gorge',regatta:'disconnected-basalt-archipelago'};
 assert.equal(e.id,showId);assert.equal(e.assets,'ready');assert.equal(e.stage.id,showId);assert.equal(e.stage.status,'ready');
 assert.equal(e.world.activeId,showId);assert.equal(e.world.activePacks,1);assert.equal(e.world.building,false);
 assert.equal(value.groups,1);assert.equal(value.groupId,showId);assert(value.meshes>0&&value.vertices>1000,'the selected biome is only metadata');
 assert.equal(e.world.pack.topology,topology[showId]);assert.equal(e.world.pack.surfaceY,-8.35);
 assert.deepEqual(e.world.pack.assets.failed,[]);assert.equal(e.world.pack.assets.loaded,e.world.pack.assets.expected);
 return value;
}
async function lineFlight(index){
  const before=await game.read(),boost=before.encounter?.current?.type==='monkey';
  const precision=before.show.id==='regatta'&&before.show.route.ringLaunches.includes(before.active),hold=precision?TAP_HOLD:boost?CHARGED_HOLD:TAP_HOLD;
  const gaugeAim=hold<CHARGED_HOLD?openRingGaugeAim(before):'first';
  const launch=await game.launch(hold,{requireMonkeyContact:boost,gaugeAim}),trace=[...launch.trace,launch.flight];
  const row={index,bar:before.active,show:before.show.id,variant:before.show.variant,hold,gaugeAim:launch.gaugeAim,actualHold:launch.actualHold,releaseTiming:launch.releaseTiming,policy:precision?'tap and compact flip through advanced ring':boost?'charged flip on high monkey arc':'tap open line',launch:launch.flight};
  if(boost){
    const e=launch.flight.encounter,c=e.monkeyAtLaunch;
    assert(c?.visible&&c.duration>=.16,'boost had no sustained visible monkey contact');
    assert(distance(c.paws[0],c.contactTarget)<=.035&&distance(c.paws[1],c.supportTarget)<=.002,'boost did not begin at actual hand/shoulder and support contacts');
    row.monkeyFrame=await game.capture(`${before.show.id}-real-monkey-launch`);trace.push(row.monkeyFrame.sample);
  }
  if(boost||precision){
    trace.push(...await game.advance(180,'age',.08));trace.push(await game.figure('tuck'));
    if(precision){trace.push(...await game.advance(180,'age',launch.flight.duration*.5));row.precisionFrame=await game.capture(`${before.show.id}-compact-ring-${before.active}`);trace.push(row.precisionFrame.sample);}
  }
  trace.push(...await game.advance(360,'land'));const end=await game.read();assert.equal(end.active,before.active+1);assert.equal(end.state,'swing');
  assert.equal(end.routine.autoOpen,true,'the main encounter route must use accessible Flow');if(boost||precision)assert(trace.some(s=>s.routine.autoOpenTriggered));
  assert.equal(end.lives,3);assert.equal(end.netSaves,0);row.physical=validatePhysical(trace,'authored line');
  const picked=trace.filter(s=>s.state==='fly').map(s=>s.collectibles).filter(Boolean);
  const pendingStars=Math.max(0,...picked.map(s=>s.pending.filter(item=>item.kind==='star').length));
  assert.equal(end.collectibles.stars,before.collectibles.stars+pendingStars,'visible star pickups were not banked at the receiving grip');
  assert.deepEqual(end.collectibles.pending,[],'caught collectibles remained pending');
  assert.equal(end.collectibleLabel,`★ ${end.collectibles.stars} · ◎ ${end.collectibles.rings}`,'banked HUD differs from actual inventory');
  if(!boost)assert.equal(pendingStars,2,'the authored tap line cannot reach both visible stars');
  row.collectibles={before:before.collectibles,airborne:pendingStars,banked:end.collectibles};
  for(const sample of picked){assert.equal(sample.stars,before.collectibles.stars,'star points banked before a real catch');assert.equal(sample.rings,before.collectibles.rings,'ring points banked before a real catch');}
  const ring=trace.map(s=>s.encounter?.lastRing).find(r=>r?.bar===before.active);
  if(ring){row.ring=checkRing(ring);if(ring.passed){assert(end.routine.lastBank.rings.includes(`ring:${ring.id}`),'geometric ring passage was not banked at the real receiving grip');assert.equal(end.show.ringsBanked,before.show.ringsBanked+1);}}
  const points=trace.filter(s=>s.state==='fly').map(s=>s.receiver);row.receiverExcursion=[0,1,2].map(k=>Math.max(...points.map(p=>p[k]))-Math.min(...points.map(p=>p[k])));
  row.movingTarget=before.show.route.movingTargets.includes(before.active+1);row.duration=launch.flight.duration;
  row.rise=Math.max(...trace.filter(s=>s.state==='fly').map(s=>s.position[1]))-launch.flight.position[1];row.end=end;return row;
}
async function authoredRoutes(){
  const run={kind:'three authored shows and real low/high lines',character:'marc',shows:[]};suite.report.runs.push(run);
  for(const show of SHOWS){
    const started=await game.start(show.id);const part={id:show.id,flights:[],environment:await mountedEnvironment(show.id),sectorBoundaries:[]};run.shows.push(part);
    for(let i=0;i<started.show.transfers;i++){const flight=await lineFlight(i);part.flights.push(flight);if(flight.end.active===48||flight.end.active===72){const environment=await mountedEnvironment(show.id);assert.equal(environment.uuid,part.environment.uuid,'the biome changed at a physical sector boundary');assert.equal(environment.sector,Math.floor(flight.end.active/24));part.sectorBoundaries.push({active:flight.end.active,environment});}}
    const end=await game.read();assert(end.result?.finished);part.result=end.result;part.frame=await game.capture(`${show.id}-lines-result`);
    const ringGoal=end.result.objectives.find(g=>g.id==='rings');if(ringGoal)assert(ringGoal.done,'the intended low/open route never banks the authored ring objective');
  }
  const all=run.shows.flatMap(s=>s.flights),ordinary=all.filter(f=>f.launch.encounter.current.type!=='monkey'),high=all.filter(f=>f.launch.encounter.current.type==='monkey');
  assert(high.length>=2);assert(high.every(f=>f.duration>Math.max(...ordinary.map(n=>n.duration))+.30),'high encounters are not physically longer than the tap line');
  assert(all.some(f=>f.movingTarget&&f.receiverExcursion[0]>.20),'motorized receivers never make a visible horizontal excursion');
  // Native NEXT after the final show selects a genuinely new route variant.
  await game.click('#nextShowBtn');const variant=await game.read();assert.equal(variant.show.id,'marina');assert.equal(variant.show.variant,1);
  assert.notDeepEqual(variant.show.route,run.shows[0].flights[0].launch.show.route,'the new route variant only changed its name');
  const sample={kind:'native NEXT variant sample',character:'marc',route:variant.show.route,flights:[]};suite.report.runs.push(sample);
  for(let i=0;i<variant.show.transfers;i++)sample.flights.push(await lineFlight(i));sample.result=(await game.read()).result;assert(sample.result?.finished);assert(sample.result.objectives.find(g=>g.id==='rings')?.done);sample.status='PASS';
  run.status='PASS';
}

async function recovery(){
  const run={kind:'chosen misses, watchable shark sequence and fast retry',character:'marc',cycles:[]};suite.report.runs.push(run);
  await game.menu();await game.setAutoOpen(false);await game.start('marina');
  const opening=await game.launch(TAP_HOLD);await game.advance(360,'land');const banked=(await game.read()).score;assert(banked>opening.before.score,'recovery fixture needs already banked points');
  for(let index=0;index<5;index++){
    const before=await game.read(),launch=await game.launch(CHARGED_HOLD),trace=[...launch.trace,launch.flight];
    trace.push(...await game.advance(180,'age',.08));trace.push(await game.figure('tuck'));trace.push(...await game.advance(360,'land'));
    const miss=await game.read();assert.equal(miss.state,'fumble');assert.equal(miss.active,before.active);assert.equal(miss.score,before.score);assert.equal(miss.routine.pending.score,0);assert.deepEqual(miss.collectibles.pending,[]);assert.equal(miss.collectibles.stars,before.collectibles.stars);assert.equal(miss.collectibles.rings,before.collectibles.rings);
    validatePhysical(trace,'chosen overcommit',{allowFall:true});const cycle={index,before,miss};run.cycles.push(cycle);
    if(index===0){
      const fall=await game.advance(360,'impact'),impact=await game.read();assert(impact.water.impacted);assert(impact.water.heroVisible);cycle.impact=await game.capture('natural-water-impact');
      const surface=await game.advance(75);assert(surface.some(s=>s.water.impactAge>=.7&&s.water.heroVisible),'the head never remained visible during the surface struggle');
      await game.click('#pauseBtn');const paused=await game.read();await game.page.evaluate(()=>{for(let n=0;n<90;n++)__routineTick();});const still=await game.read();assert.equal(still.water.impactAge,paused.water.impactAge);assert(distance(still.position,paused.position)<1e-12);await game.click('#resumeBtn');
      const approach=await game.advance(120,'bite'),bite=await game.read();assert(bite.water.events.bite===1&&bite.water.biteDistance<.38);assert(bite.water.impactAge>=1.35);cycle.bite=await game.capture('real-shark-bite');
      cycle.waterTrace=[...fall,...surface,...approach].map(s=>({frame:s.frame,com:s.position,phase:s.water.phase,age:s.water.impactAge,visible:s.water.heroVisible,head:s.water.headPosition,jaw:s.water.sharkJawPosition}));
      await game.advance(300,'recovered');
    }else{
      assert.match(miss.primaryLabel,/RETRY/i);await game.press();await game.advance(30,'recovered');
    }
    const after=await game.read();cycle.after=after;
    assert.equal(after.active,before.active);assert.equal(after.score,before.score,'recovery erased banked points');
    assert.equal(after.lives,before.lives-(index===0||index===4?0:1));assert.equal(after.netSaves,1);
    if(index===3){
      assert.equal(after.mode,'over');assert.equal(after.lives,0);assert.equal(after.result.finished,false);assert.equal(after.result.stars,0);
      await game.click('#replayBtn');const replay=await game.read();assert.equal(replay.state,'swing');assert.equal(replay.active,0);assert.equal(replay.score,0);assert.equal(replay.lives,3);assert.equal(replay.netSaves,0);cycle.replay=replay;
    }else assert.equal(after.state,'swing');
    cycle.frame=await game.capture(`recovery-${index}`);cycle.resources=cycle.frame.resources;
    assert(cycle.resources.pooledPlayableActors<=2);assert.equal(cycle.resources.waterFall.sharkCount,2);assert(cycle.resources.waterFall.liveDrops<=48&&cycle.resources.waterFall.liveMist<=64);
    console.log(`ENCOUNTERS recovery ${index+1}/5`);
  }
  const warm=run.cycles[1].resources;for(const cycle of run.cycles.slice(2))for(const key of['sceneObjects','meshes'])assert.equal(cycle.resources[key],warm[key],`recovery allocated new ${key}`);
  for(const key of['geometries','textures'])assert.equal(run.cycles[4].resources[key],run.cycles[3].resources[key],`${key} did not plateau after first completed recovery/game-over/replay branches`);
  await game.menu();await game.setAutoOpen(true);run.status='PASS';
}

try{
  game=await suite.open('marc',true,{fullfx:true});
  try{await authoredRoutes();}catch(error){suite.report.failures.push(`routes: ${error.message}`);suite.report.runs.push({kind:'route failure',status:'FAIL',error:error.message,last:await game.read(),frame:await game.capture('route-FAIL').catch(()=>null)});}
  try{await recovery();}catch(error){suite.report.failures.push(`recovery: ${error.message}`);suite.report.runs.push({kind:'recovery failure',status:'FAIL',error:error.message,last:await game.read(),frame:await game.capture('recovery-FAIL').catch(()=>null)});}
  assert.deepEqual(await game.legacy(),LEGACY_RECORDS);assert.deepEqual(game.errors,[]);
}catch(error){suite.report.failures.push(`setup: ${error.message}`);}
finally{await game?.context.close();await suite.finish();}
