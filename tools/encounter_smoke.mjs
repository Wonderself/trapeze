// Independent encounter/sea-recovery acceptance. Uses real native touches at
// fixed launch delays and a separate GRAB, never injects a missed catch.
// Allocate the shared GPU before running. Controlled clock is not a FPS test.
import assert from 'node:assert/strict';
import {mkdir, readFile, writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import path from 'node:path';
import {launchChromium, startStaticServer} from './browser_helpers.mjs';

const site = path.resolve(process.argv[2] || '_site');
const out = path.resolve(process.argv[3] || 'game3d/test/out/encounters');
const startedAt=Date.now();
const diveOnly=process.env.TRAPEZE_ENCOUNTER_DIVE_ONLY==='1';
const report = {definition:'Skilled native JUMP + GRAB, optional SALTO and Pause → DIVE; independent geometric/ballistic checks. Missing-GRAB risk is tested separately. Fixed 60Hz animation clock, not hardware FPS.',scope:diveOnly?'DIVE-only supplement':'routes, variety and DIVE',site,runs:[],failures:[]};
await mkdir(out,{recursive:true});
const html = await readFile(path.join(site,'index.html'),'utf8');
report.bundle = html.match(/src="\.\/(assets\/[^"\s]+\.js)"/)?.[1];
if(report.bundle)report.bundleSHA256=createHash('sha256').update(await readFile(path.join(site,report.bundle))).digest('hex');
const server=await startStaticServer(site);
const browser=await launchChromium({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const distance=(a,b)=>Math.hypot(...a.map((v,i)=>v-b[i]));
const near=(a,b,tolerance,label)=>assert(Math.abs(a-b)<=tolerance,`${label}: ${a} vs ${b}`);
const delays=[0,.4,.15,.8,.05,.2,.4,.6,.1,.3,.15,.8,.1,.3];

async function open(character,origin=server.origin){
  const context=await browser.newContext({viewport:{width:390,height:844},deviceScaleFactor:2,hasTouch:true,isMobile:true,serviceWorkers:'block'});
  await context.addInitScript(()=>{
    let time=0,id=0;const callbacks=new Map();
    window.requestAnimationFrame=fn=>{callbacks.set(++id,fn);return id;};
    window.cancelAnimationFrame=key=>callbacks.delete(key);
    window.__encFrame=0;
    window.__encTick=()=>{if(!time)time=performance.now();time+=1000/60;window.__encFrame++;const list=[...callbacks.values()];callbacks.clear();for(const fn of list)fn(time);};
    window.__encBounds=object=>{
      const min=[Infinity,Infinity,Infinity],max=[-Infinity,-Infinity,-Infinity],point=object.position.clone();
      object.updateWorldMatrix(true,true);
      object.traverse(mesh=>{if(!mesh.isMesh||!mesh.geometry?.attributes.position)return;
        for(let i=0;i<mesh.geometry.attributes.position.count;i++){
          if(mesh.getVertexPosition)mesh.getVertexPosition(i,point);else point.fromBufferAttribute(mesh.geometry.attributes.position,i);
          point.applyMatrix4(mesh.matrixWorld);const v=point.toArray();for(let k=0;k<3;k++){min[k]=Math.min(min[k],v[k]);max[k]=Math.max(max[k],v[k]);}
        }
      });return {min,max};
    };
    window.__encRead=()=>{
      const s=__game.state(),m=__game.motion(),e=__game.encounter?.()||{},w=__game.waterFall?.()||{},f=__game.inspectFrame();
      const shoulder=f.hero.userData.skeleton.shoulders[0].getWorldPosition(f.hero.position.clone()).toArray();
      const data={frame:__encFrame,s,e,w,com:[m.com.x,m.com.y,m.com.z||0],bodyAngle:m.rig.bodyWorldAngle,fallAge:m.fallAge,platform:__game.menu().platform,
        handError:Math.max(...m.rig.handErrors),comError:m.rig.comError,ballistic:m.ballistic,
        catchDisplacement:m.catchDisplacement,visualCatchCOMJump:m.visualCatchCOMJump,shoulder,
        receiver:f.receiver.getWorldPosition(f.hero.position.clone()).toArray(),flipDisabled:document.getElementById('flipBtn').disabled,grab:__game.catchControl?.()};
      // Exact mesh bounds only where geometry is an acceptance criterion:
      // near the wooden platform, and the first sea-impact frame. Measuring
      // every vertex throughout the surface/shark sequence adds no evidence.
      const p=data.platform,nearPier=s.state==='fumble'&&Math.abs(data.com[1]-p.y)<2.5&&Math.abs(data.com[0]-p.x)<p.width/2+3;
      if(nearPier||(s.state==='water'&&w.impactAge<=1/30)){
        if(window.__encBoundsCache?.frame!==__encFrame)window.__encBoundsCache={frame:__encFrame,box:__encBounds(f.hero)};
        data.heroBounds=window.__encBoundsCache.box;
      }
      return data;
    };
    window.__encResources=()=>{
      let scene=__game.inspectFrame().hero;while(scene.parent)scene=scene.parent;
      let sceneObjects=0,meshes=0,visibleMeshes=0,geometryTriangles=0;const geometries=new Set(),materials=new Set(),textures=new Set();
      scene.traverse(o=>{sceneObjects++;if(!o.isMesh)return;meshes++;geometries.add(o.geometry);
        geometryTriangles+=(o.geometry.index?.count||o.geometry.attributes.position.count)/3*(o.isInstancedMesh?o.count:1);
        let visible=true;for(let p=o;p;p=p.parent)if(!p.visible){visible=false;break;}if(visible)visibleMeshes++;
        for(const material of Array.isArray(o.material)?o.material:[o.material]){materials.add(material);for(const value of Object.values(material))if(value?.isTexture)textures.add(value);}
      });return {sceneObjects,meshes,visibleMeshes,geometries:geometries.size,materials:materials.size,textures:textures.size,geometryTriangles};
    };
  });
  const page=await context.newPage(),errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  page.on('console',message=>{if(message.type()==='error')errors.push(message.text());});
  await page.goto(origin,{timeout:60000});
  await page.waitForFunction(()=>!!window.__game,null,{polling:20});
  await page.evaluate(()=>{__game.skipIntro();__game.setRender(false);});
  let ready;const deadline=Date.now()+60000;
  while(Date.now()<deadline){
    ready=await page.evaluate(()=>{__encTick();__encTick();return {fonts:document.fonts.status,textures:document.documentElement.dataset.characterTextures,portraits:document.documentElement.dataset.portraits};});
    if(ready.fonts==='loaded'&&ready.textures==='ready'&&ready.portraits==='ready')break;
    await page.waitForTimeout(20);
  }
  assert(ready?.fonts==='loaded'&&ready?.textures==='ready'&&ready?.portraits==='ready',`native assets not ready: ${JSON.stringify(ready)}`);
  const session=await context.newCDPSession(page);
  const read=()=>page.evaluate(()=>__encRead());
  const advance=(count,until='')=>page.evaluate(({count,until})=>{
    const list=[];
    for(let i=0;i<count;i++){
      __encTick();const sample=__encRead();list.push(sample);
      if(until==='fly'&&sample.s.state==='fly')break;
      if(until==='catch'&&sample.s.state!=='fly')break;
      if(until==='impact'&&sample.w.impacted)break;
      if(until==='bite'&&sample.w.impacted&&sample.w.events.bite>0)break;
      if(until==='ring'&&sample.e.lastRing?.bar===sample.s.active)break;
      if(until==='fall'&&sample.s.state==='fumble')break;
      if(until==='recover'&&!['fumble','water'].includes(sample.s.state))break;
      if(sample.s.mode==='over')break;
    }return list;
  },{count,until});
  const tap=async selector=>{
    const box=await page.locator(selector).boundingBox();assert(box,`${selector} not visible`);
    await session.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:box.x+box.width/2,y:box.y+box.height/2,id:0}]});
    // JUMP/SALTO act on pointerdown; pause/dialog actions act on click after up.
    await session.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
    return (await advance(1))[0];
  };
  const advanceToAge=async target=>page.evaluate(target=>{
    const samples=[];for(let i=0;i<240;i++){const sample=__encRead();if(sample.s.state!=='fly'||sample.ballistic.age>=target)break;__encTick();samples.push(__encRead());}return samples;
  },target);
  const capture=async name=>{
    await page.evaluate(()=>{__game.setRender(true);__encTick();__encTick();__game.setRender(false);});
    const file=path.join(out,`${character}-${name}.png`);await page.screenshot({path:file});
    return {file,sample:await read(),resources:await page.evaluate(()=>__game.resourceStats?.()||null),cpuResources:await page.evaluate(()=>__encResources()),perf:await page.evaluate(()=>__game.perf())};
  };
  await tap(`.pick[data-char="${character}"]`);await tap('#playBtn');
  return {context,page,errors,read,advance,advanceToAge,tap,capture};
}

function healthy(samples,label){
  for(const {s,handError,comError}of samples){
    assert.equal(s.mode,'playing',`${label}: left play`);assert.equal(s.lives,3,`${label}: lost a life`);assert.equal(s.netSaves,0,`${label}: rescue replaced a catch`);
    if(s.state==='swing'){assert(handError<=.001,`${label}: palms >1mm`);assert(comError<=.005,`${label}: rendered COM >5mm`);}
  }
}
function checkBallistics(samples,label){
  let maxError=0;
  for(const sample of samples){
    if(sample.s.state!=='fly')continue;const b=sample.ballistic,t=b.age;
    const expected=[b.origin[0]+b.velocity[0]*t+.5*b.wind*t*t,b.origin[1]+b.velocity[1]*t-.5*b.gravity*t*t,b.origin[2]];
    maxError=Math.max(maxError,distance(sample.com,expected));
  }
  assert(maxError<1e-6,`${label}: flight COM homed/teleported by ${maxError}m`);return maxError;
}
function checkRing(ring){
  if(!ring)return null;const {min,max}=ring.bodyBounds,[,y,z]=ring.center;
  const radial=Math.max(...[min[1],max[1]].flatMap(a=>[min[2],max[2]].map(b=>Math.hypot(a-y,b-z))));
  const clearance=ring.radius-radial;near(ring.clearance,clearance,1e-8,'independent full-body ring clearance');
  assert.equal(ring.passed,clearance>=.015);assert.equal(ring.awarded,ring.passed?150:0);assert.equal(ring.scoreAfter-ring.scoreBefore,ring.awarded);
  return {id:ring.id,clearance,passed:ring.passed,awarded:ring.awarded,bodyBounds:ring.bodyBounds,center:ring.center,radius:ring.radius};
}
function rotationSpan(samples){
  let a=0,min=0,max=0;for(let i=1;i<samples.length;i++){const d=samples[i].bodyAngle-samples[i-1].bodyAngle;a+=Math.atan2(Math.sin(d),Math.cos(d));min=Math.min(min,a);max=Math.max(max,a);}return max-min;
}

async function route(game,character){
  const run={character,kind:'native authored route',requests:[],ringEvents:[],frames:[]};report.runs.push(run);
  run.frames.push(await game.capture('start'));const ringIds=new Set();
  for(let index=0;index<14;index++){
    healthy(await game.advance(Math.round(delays[index]*60)),`wait ${character}/${index}`);
    const before=await game.read();assert.equal(before.s.state,'swing','no automatic unrequested launch');
    const reply=await game.tap('#tapBtn');assert(reply.s.jumpQueued||reply.s.state==='fly','native JUMP has no immediate feedback');
    const waiting=reply.s.state==='fly'?[reply]:[reply,...await game.advance(240,'fly')];healthy(waiting,`launch ${character}/${index}`);
    const launch=waiting.at(-1);assert.equal(launch.s.state,'fly','queued JUMP did not launch within 4s');
    assert.equal(!!launch.s.grabArmed,false,'JUMP alone armed the receiving grip');
    const e=launch.e,entry={index,kind:e.launch.type,requestToFlight:(launch.frame-before.frame)/60,duration:e.duration,apexPredicted:e.apexPredicted,
      releaseCOM:e.releaseCOM,velocity:e.velocity,impulse:e.impulse,power:e.power,receiver:launch.receiver,monkey:e.monkey};
    let airborne=[];
    if(entry.kind==='monkey'){
      assert(entry.duration>=1.28,'monkey arc does not grant the promised extra airtime');
      assert(e.power>0,'monkey flight has no stronger launch');
      assert(e.monkey.visible&&e.physicalContactTime>=.16&&e.monkey.launchContactGap<=.035,'monkey impulse lacks sustained actual contact');
      const contact=e.monkeyAtLaunch;assert(contact?.visible&&contact.duration>=.16,'missing contact snapshot before impulse');
      assert(distance(contact.paws[0],contact.contactTarget)<=.035,'pre-impulse paw missed the actual shoulder target');
      assert(distance(contact.paws[1],contact.supportTarget)<=.002,'pre-impulse supporting paw detached');
      entry.monkeyAtLaunch=contact;
      const previous=waiting.length>1?waiting.at(-2):before;
      assert(distance(previous.e.monkey.paws[0],previous.shoulder)<=.055,'monkey hand was not near the real shoulder before launch');
      assert(distance(e.monkey.paws[1],e.monkey.supportTarget)<=.002,'supporting paw is detached');
      assert(Math.hypot(e.impulse.x,e.impulse.y)<=10.5+1e-8,'unbounded monkey impulse');
      run.frames.push(await game.capture('monkey-launch'));
    }
    // The first precision aperture is a voluntary body-shape challenge, not a
    // bonus guaranteed by moving COM through a point. Test a real timed tuck;
    // keep the second precision encounter completely ordinary and safe.
    entry.saltoFraction=entry.kind==='monkey' ? .30 : entry.kind==='precision'&&index===3 ? .40 : null;
    if(entry.saltoFraction!==null){
      airborne=await game.advance(Math.max(1,Math.round((entry.duration*entry.saltoFraction-launch.ballistic.age)*60)),'catch');
      assert.equal(airborne.at(-1).s.state,'fly');assert(!airborne.at(-1).flipDisabled,`${entry.kind} SALTO unavailable at ${entry.saltoFraction}`);
      airborne.push(await game.tap('#flipBtn'));
      // Photograph the actual grouped phase, rather than the upright frame in
      // which the request was accepted. Retain every intervening angle sample.
      airborne.push(...await game.advance(10,'catch'));
      run.frames.push(await game.capture(`${entry.kind}-salto`));
    }
    if(entry.kind==='precision'){
      const crossing=await game.advance(120,'ring');airborne.push(...crossing);
      run.frames.push(await game.capture(`precision-${index}-crossing`));
    }
    airborne.push(...await game.advanceToAge(entry.duration-.30));
    const beforeGrab=await game.read();assert.equal(beforeGrab.s.state,'fly','a contact happened before separate GRAB');
    assert.match(await game.page.locator('#tapBtn').innerText(),/GRAB/i,'flight action must visibly change to GRAB');
    const grab=await game.tap('#tapBtn');airborne.push(grab);
    assert(grab.s.grabArmed||grab.s.state==='swing','valid GRAB did not arm the real receiving contact');
    const landing=await game.advance(240,'catch'),samples=[launch,...airborne,...landing];healthy(samples,`catch ${character}/${index}`);
    const caught=samples.at(-1);assert.equal(caught.s.state,'swing');assert.equal(caught.s.active,before.s.active+1);
    assert(caught.catchDisplacement<1e-9&&caught.visualCatchCOMJump<.005,'assistance projected COM at contact');
    entry.maxBallisticError=checkBallistics(samples,`${character}/${index}`);
    entry.observedApex=Math.max(...samples.filter(x=>x.s.state==='fly').map(x=>x.com[1]));
    entry.rotation=rotationSpan(samples);
    if(entry.saltoFraction!==null){assert(caught.s.flipsTot===before.s.flipsTot+1,'accepted SALTO not counted');assert(entry.rotation>=2*Math.PI-.35,'counter changed without a complete rendered turn');run.frames.push(await game.capture(`${entry.kind}-catch`));}
    else assert.equal(caught.s.flipsTot,before.s.flipsTot,'ordinary JUMP forced a somersault');
    for(const sample of samples){const r=sample.e.lastRing;if(r&&!ringIds.has(r.id)){ringIds.add(r.id);run.ringEvents.push(r);}}
    entry.receiverTrace=samples.filter(x=>x.s.state==='fly').map(s=>({frame:s.frame,age:s.ballistic.age,position:s.receiver}));
    entry.receiverDisplacement=distance(launch.receiver,entry.receiverTrace.at(-1).position);
    const extrema=[0,1,2].map(k=>({min:Math.min(...entry.receiverTrace.map(s=>s.position[k])),max:Math.max(...entry.receiverTrace.map(s=>s.position[k]))}));
    entry.receiverExcursionXYZ=extrema.map(e=>e.max-e.min);
    entry.receiverExcursion=Math.hypot(...entry.receiverExcursionXYZ);
    entry.receiverMaxDistanceFromLaunch=Math.max(...entry.receiverTrace.map(s=>distance(launch.receiver,s.position)));
    run.requests.push(entry);healthy(await game.advance(20),`${character}/${index} settled`);
    console.log(`ENCOUNTERS ${character}: ${index+1}/14 ${entry.kind}`);
  }
  healthy(await game.advance(300),`${character} final loaded cycle`);
  run.status='PASS'; // All native transfers and contacts completed safely.
  const quality=(kind,detail,check)=>{
    const result={character,kind,...detail};report.runs.push(result);
    try{check();result.status='PASS';}catch(error){result.status='FAIL';result.error=error.message;report.failures.push(`${character}/${kind}: ${error.message}`);}
  };
  const types=new Set(run.requests.map(x=>x.kind));
  quality('authored encounter coverage',{types:[...types]},()=>{for(const type of['learning','precision','monkey','traverse','moving'])assert(types.has(type),`missing actual ${type}`);});
  const normal=run.requests.filter(x=>x.kind==='learning'),high=run.requests.find(x=>x.kind==='monkey');
  const normalRise=Math.max(...normal.map(x=>x.observedApex-x.releaseCOM[1]));
  quality('high-arc physical difference',{normalRise,highRise:high.observedApex-high.releaseCOM[1],normalDuration:normal.map(x=>x.duration),highDuration:high.duration},()=>{
    assert(high.observedApex-high.releaseCOM[1]>normalRise+.5,'high launch does not produce visibly more vertical travel');
    assert(high.duration>=Math.max(...normal.map(x=>x.duration))+.20,'monkey airtime is indistinguishable from normal');
  });
  quality('moving receiver excursion',{receivers:run.requests.filter(x=>x.kind==='moving').map(x=>({index:x.index,net:x.receiverDisplacement,excursion:x.receiverExcursion,rangeXYZ:x.receiverExcursionXYZ,trace:x.receiverTrace}))},()=>{
    assert(run.requests.filter(x=>x.kind==='moving').some(x=>x.receiverExcursionXYZ[0]>.2),'moving receiver horizontal excursion stayed below 20cm');
  });
  quality('full-body precision bonus',{ringEvents:run.ringEvents},()=>{
    const rings=run.ringEvents.map(checkRing);assert(rings.some(x=>x.passed),'no feasible full-body precision bonus in this real route');
  });
  return run;
}

async function falls(game,character){
  const run={character,kind:'native Pause → DIVE recovery',cycles:[],frames:[]};report.runs.push(run);
  for(let index=0;index<5;index++){
    const before=await game.read();assert.equal(before.s.state,'swing');
    await game.tap('#pauseBtn');assert.equal((await game.read()).s.mode,'paused');
    const reply=await game.tap('#diveBtn');assert.equal(reply.s.mode,'playing');
    assert(reply.s.state==='fumble'||reply.s.diveQueued,'DIVE neither released nor queued safe departure');
    const queued=reply.s.state==='fumble'?[reply]:[reply,...await game.advance(360,'fall')];
    const start=queued.at(-1),previous=queued.length>1?queued.at(-2):before;assert.equal(start.s.state,'fumble','safe DIVE did not release within a cycle');
    const maxTravel=Math.max(Math.hypot(...previous.w.velocity),Math.hypot(...start.w.velocity))/60+.025;
    assert(distance(start.com,previous.com)<=maxTravel,'DIVE moved the body to a preset fall point');
    const entry=[start,...await game.advance(240,'impact')],impact=entry.at(-1);assert(impact.w.impacted,'body never reached actual sea');
    for(const sample of entry.filter(s=>s.s.state==='fumble')){
      assert(!sample.w.impacted,'impact occurred while still in free fall');assert(sample.w.heroVisible,'body disappeared before impact');
      const t=sample.fallAge-start.fallAge,g=sample.ballistic.gravity;
      const expected=[start.com[0]+start.w.velocity[0]*t,start.com[1]+start.w.velocity[1]*t-.5*g*t*t,start.com[2]];
      assert(distance(sample.com,expected)<1e-6,'fall COM deviated from actual release velocity/gravity');
      const box=sample.heroBounds,p=sample.platform;
      if(box&&box.min[1]<=p.y&&box.max[1]>=p.y){
        const overlapX=box.max[0]>p.x-p.width/2&&box.min[0]<p.x+p.width/2;
        const overlapZ=box.max[2]>p.z-p.depth/2&&box.min[2]<p.z+p.depth/2;
        assert(!(overlapX&&overlapZ),'the falling body passed through the wooden starting platform');
      }
    }
    assert(impact.heroBounds.min[1]<=impact.w.surfaceY+.02,'splash occurred above the actual lowest body point');
    near(impact.w.impactPosition[1],impact.w.surfaceY,1e-9,'impact water elevation');
    const cycle={index,scoreBefore:before.s.score,livesBefore:before.s.lives,netBefore:before.s.netSaves,queuedFrames:queued.length,fallFrames:entry.length,impact:impact.w,trace:entry};
    if(!index)run.frames.push(await game.capture('water-impact'));
    const approach=await game.advance(36);cycle.trace.push(...approach);
    if(!index){
      await game.tap('#pauseBtn');const paused=await game.read();assert.equal(paused.s.mode,'paused');
      await game.advance(90);const still=await game.read();
      near(still.w.impactAge,paused.w.impactAge,1e-12,'paused shark timer');assert.equal(still.w.events.bite,paused.w.events.bite);assert(distance(still.com,paused.com)<1e-12,'paused COM moved');
      await game.tap('#resumeBtn');cycle.pauseVerified=true;
    }
    const surfacing=await game.advance(28);cycle.trace.push(...surfacing);
    const visible=cycle.trace.filter(s=>s.w.impactAge>=.9&&s.w.impactAge<=1.2);
    assert(visible.length&&visible.every(s=>s.w.heroVisible&&!s.w.hideHero),'head/body vanished before the shark reached it');
    assert(visible.some(s=>s.w.headPosition[1]>s.w.surfaceY),'head never resurfaced');
    if(!index)run.frames.push(await game.capture('water-approach'));
    const breach=await game.advance(12);cycle.trace.push(...breach);
    if(!index)run.frames.push(await game.capture('water-open-jaw'));
    const biting=await game.advance(120,'bite');cycle.trace.push(...biting);
    if(!index)run.frames.push(await game.capture('water-bite'));
    const rest=await game.advance(300,'recover');cycle.trace.push(...rest);const recovered=rest.at(-1);
    const bite=cycle.trace.find(s=>s.w.events.bite>0&&s.w.impacted);
    assert(bite,'no real shark bite event');assert(bite.w.impactAge>=1.35,'shark ate hero too early');assert(bite.w.biteDistance<.38,'bite far from actual head');
    assert(distance(bite.w.bitePosition,bite.w.headPosition)<.38,'independently measured jaw/head gap');
    assert(cycle.trace.filter(s=>s.w.impacted&&s.w.events.bite===0).every(s=>s.w.heroVisible),'hero disappeared before real bite');
    assert(cycle.trace.some(s=>s.w.hideHero&&!s.w.heroVisible),'bite did not remove the hero');
    if(recovered.s.mode==='over'){
      assert.equal(recovered.s.lives,0,'Game Over occurred before the final life was used');
      const finalScreen=await game.page.locator('#entry, #over').evaluateAll(screens=>screens.some(screen=>!screen.classList.contains('hidden')));
      assert(finalScreen,'zero-life water recovery did not show the real final screen');
    }else{
      assert.equal(recovered.s.mode,'playing','water recovery did not return to play');
      assert.equal(recovered.s.state,'swing','water recovery stalled');
    }
    assert.equal(recovered.s.score,before.s.score,'DIVE erased or invented score');
    assert.equal(recovered.s.lives,before.s.lives-(before.s.netSaves===0?0:1),'one fall consumed wrong number of lives');
    assert.equal(recovered.s.netSaves,before.s.netSaves+(before.s.netSaves===0?1:0),'free rescue accounting changed');
    assert.equal(recovered.s.active,before.s.active,'recovery skipped or reset progress');
    cycle.recovered=recovered.s;cycle.last=recovered.w.last;cycle.bite=bite.w;
    if(recovered.s.mode==='over'){
      const entryOpen=await game.page.locator('#entry').evaluate(e=>!e.classList.contains('hidden'));
      if(entryOpen){await game.page.locator('#entryInput').fill('QA');await game.tap('#entryOk');}
      await game.tap('#replayBtn');assert.equal((await game.read()).s.mode,'playing','real REPLAY failed');cycle.replayed=true;
    }
    const evidence=await game.capture(`water-recovered-${index}`);cycle.resources=evidence.resources;cycle.perf=evidence.perf;run.frames.push(evidence);
    assert.equal(cycle.resources.waterFall.sharkCount,2);assert(cycle.resources.waterFall.liveDrops<=48&&cycle.resources.waterFall.liveMist<=64);
    assert(cycle.resources.pooledPlayableActors<=2,'new player allocated per fall');run.cycles.push(cycle);
    console.log(`ENCOUNTERS ${character}: DIVE ${index+1}/5`);
  }
  // Cast/particle objects never grow. GPU upload is lazy: cover the first
  // genuine game-over/celebration/replay branch before requiring its plateau.
  const warm=run.cycles[1].resources;
  for(const cycle of run.cycles.slice(2))for(const key of['sceneObjects','meshes'])assert.equal(cycle.resources[key],warm[key],`repeated DIVE grew ${key}`);
  for(const key of['geometries','textures'])assert.equal(run.cycles[4].resources[key],run.cycles[3].resources[key],`GPU ${key} did not plateau after all recovery branches`);
  run.status='PASS';return run;
}

try{
  if(process.env.TRAPEZE_BASELINE){
    const baseline=await startStaticServer(path.resolve(process.env.TRAPEZE_BASELINE));let game;
    try{game=await open('marc',baseline.origin);report.baseline={site:path.resolve(process.env.TRAPEZE_BASELINE),frame:await game.capture('baseline-start')};assert.deepEqual(game.errors,[],'baseline browser errors');}
    finally{await game?.context.close();await baseline.close();}
  }
  for(const character of diveOnly?['marc']:['marc','claire']){
    const game=await open(character);
    try{if(!diveOnly)await route(game,character);if(character==='marc')await falls(game,character);assert.deepEqual(game.errors,[],'browser errors');}
    catch(error){report.failures.push(`${character}: ${error.message}`);await game.capture('FAIL').catch(()=>{});console.error(`${character}: ${error.stack}`);}
    finally{await game.context.close();}
  }
}catch(error){report.failures.push(`setup: ${error.message}`);}
finally{
  report.elapsedSeconds=(Date.now()-startedAt)/1000;
  const current=report.runs.find(r=>r.character==='marc'&&r.kind==='native authored route')?.frames[0];
  if(report.baseline&&current)report.renderBudget={definition:'Same 390×844 DPR2 full-FX settled initial play frame; draw calls are renderer counts, not hardware FPS.',
    baseline:report.baseline.frame.perf,current:current.perf,callDelta:current.perf.total-report.baseline.frame.perf.total,
    baselineCPU:report.baseline.frame.cpuResources,currentCPU:current.cpuResources};
  report.status=report.failures.length?'FAIL':'PASS';await writeFile(path.join(out,'encounters.json'),JSON.stringify(report,null,2));await browser.close();await server.close();
}
console.log(JSON.stringify({status:report.status,bundle:report.bundle,elapsedSeconds:report.elapsedSeconds,runs:report.runs.map(r=>({character:r.character,kind:r.kind,status:r.status,requests:r.requests?.length,cycles:r.cycles?.length,ringEvents:r.ringEvents,error:r.error})),failures:report.failures,report:path.join(out,'encounters.json')},null,2));
assert.equal(report.failures.length,0,'native encounters/water acceptance failed');
