import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createMenuPrefetch as activeCreateMenuPrefetch,menuPrefetchPlan as activeMenuPrefetchPlan,menuPrefetchPolicy,waitForWelcomePaint} from '../src/menu-prefetch.js';
import {createMenuController} from '../src/menu-state.js';
// The preserved byte-only tests explicitly select their historical two-atlas policy.
const historicalProfile='cartoon-09-soft-lit-toon-01';
const menuPrefetchPlan=(...args)=>activeMenuPrefetchPlan(...args,{historicalProfile});
const createMenuPrefetch=options=>activeCreateMenuPrefetch({...options,historicalProfile});
const BUILD='fixture12345',BASE='https://example.test/trapeze/';
const tick=()=>new Promise(resolve=>setImmediate(resolve));
const selection=(character='marc',showId='marina')=>({character,showId,phase:'deferred',pending:false});
function registry(){
 const packs={shared:{kind:'shared',assets:['./assets/main-code.js','./assets/player-data.js','./models/common.glb']}};
 for(const character of ['marc','claire']){const assets=['face-color','hair'].map(k=>`./textures/characters/${character}-${k}.webp?v=${BUILD}`);packs['character:'+character]={kind:'character',character,expectedTextures:2,textureAssets:assets,geometryAssets:[`./assets/character-${character}-code.js`],assets:[...assets,`./assets/character-${character}-code.js`]};}
 return{version:2,buildId:BUILD,packsVersion:1,packs,assets:Object.values(packs).flatMap(p=>p.assets)};
}
function harness({hold=()=>false,fail=()=>false,manifest=registry(),policy={}}={}){
 const doc=new EventTarget();doc.hidden=false;doc.defaultView=new EventTarget();
 const nav={onLine:true,connection:Object.assign(new EventTarget(),{saveData:false,effectiveType:'4g',downlink:10,rtt:30}),serviceWorker:new EventTarget()};Object.assign(doc,policy.document||{});Object.assign(nav,policy.navigator||{});
 const idle=new Map(),timers=new Map(),requests=[],held=new Map();let serial=0,inflight=0,peak=0;
 const fetch=async(url,options)=>{
  requests.push({url,options});assert.equal(options.priority,'low');assert.equal(options.credentials,'same-origin');assert(options.signal);if(options.signal.aborted)throw Error('Aborted before fetch');
  inflight++;peak=Math.max(peak,inflight);
  try{
   if(hold(url))await new Promise((resolve,reject)=>{const stop=()=>{held.delete(url);reject(Error('Aborted'));};options.signal.addEventListener('abort',stop,{once:true});held.set(url,()=>{held.delete(url);options.signal.removeEventListener('abort',stop);resolve();});});
   if(options.signal.aborted)throw Error('Aborted');
   return new Response(url.endsWith('/precache-assets.json')?JSON.stringify(manifest):'globalThis.__PREFETCH_MUST_NOT_EXECUTE__=true;', {status:fail(url)?503:200});
  }finally{inflight--;}
 };
 const api=createMenuPrefetch({buildId:BUILD,baseURL:BASE,document:doc,navigator:nav,fetch,
  scheduleIdle:fn=>{idle.set(++serial,fn);return serial;},cancelIdle:id=>idle.delete(id),setTimer:(fn,delay)=>{timers.set(++serial,{fn,delay});return serial;},clearTimer:id=>timers.delete(id),now:()=>1234});
 async function idleStep(){if(idle.size){const[id,fn]=idle.entries().next().value;idle.delete(id);fn({timeRemaining:()=>50});}await tick();await tick();}
 function debounce(){for(const[id,t]of [...timers])if(t.delay===180){timers.delete(id);t.fn();}}
 async function drain(){for(let i=0;i<100;i++){debounce();await idleStep();if(!idle.size&&!api.snapshot().active)break;}return api.snapshot();}
 function releaseAll(){for(const fn of [...held.values()])fn();}
 return{api,doc,nav,requests,held,idle,timers,idleStep,debounce,drain,releaseAll,get peak(){return peak;},get inflight(){return inflight;}};
}

test('only matching-release common bytes plus two selected maps and their actor chunk enter the plan',()=>{
 const plan=menuPrefetchPlan(registry(),selection('claire','regatta'),BUILD,BASE);
 assert.equal(plan.filter(p=>p.scope==='selection').length,3);assert(plan.filter(p=>p.scope==='selection'&&p.url.includes('/textures/')).every(p=>p.url.includes('/claire-')&&p.url.endsWith('?v='+BUILD)));assert(plan.some(p=>p.url===BASE+'assets/character-claire-code.js'));assert(!plan.some(p=>p.url.includes('character-marc-')));assert.equal(plan[0].url,BASE+'assets/main-code.js');assert.equal(plan[1].url,BASE+'assets/player-data.js');assert(plan.every(p=>new URL(p.url).origin===new URL(BASE).origin));
 const old=registry();old.buildId='old';assert.throws(()=>menuPrefetchPlan(old,selection(),BUILD,BASE),/matching release/);
 const wrong=registry();wrong.packs['character:marc'].textureAssets[0]='./textures/characters/marc-face-color.webp?v=old';assert.throws(()=>menuPrefetchPlan(wrong,selection(),BUILD,BASE),/another release/);
 const foreign=registry();foreign.packs.shared.assets.push('https://other.test/code.js');foreign.assets.push('https://other.test/code.js');assert.throws(()=>menuPrefetchPlan(foreign,selection(),BUILD,BASE),/Invalid prefetch/);
 const wrongOwner=registry();wrongOwner.packs.shared.assets.push(wrongOwner.packs['character:claire'].assets[0]);assert.throws(()=>menuPrefetchPlan(wrongOwner,selection(),BUILD,BASE),/cannot belong to common/);
});
test('idle byte work waits for welcome readiness and never evaluates fetched engine text',async t=>{
 const h=harness();t.after(()=>h.api.dispose());h.api.update(selection());await h.drain();assert.equal(h.requests.length,0);h.api.ready();assert.equal(h.requests.length,0,'ready itself cannot synchronously fetch');const done=await h.drain();assert.equal(done.phase,'cached-bytes');assert.equal(globalThis.__PREFETCH_MUST_NOT_EXECUTE__,undefined);assert.equal(done.firstStartedAt,1234);assert(h.peak<=2);
});
test('SaveData, constrained networks, offline and hidden pages do not prefetch',async()=>{
 for(const blocked of [{connection:{saveData:true}},{connection:{effectiveType:'3g'}},{connection:{effectiveType:'slow-2g'}},{connection:{downlink:1}},{connection:{rtt:600}},{online:false},{hidden:true}])assert(menuPrefetchPolicy(blocked));
 assert.equal(menuPrefetchPolicy({connection:{effectiveType:'4g',downlink:10,rtt:50}}),null);
 for(const type of ['save-data','offline','hidden']){const h=harness();if(type==='save-data')h.nav.connection.saveData=true;if(type==='offline')h.nav.onLine=false;if(type==='hidden')h.doc.hidden=true;h.api.update(selection());h.api.ready();await h.drain();assert.equal(h.requests.length,0);h.api.dispose();}
});
test('rapid menu choices before idle download only the latest two atlases and selected geometry',async t=>{
 const h=harness();t.after(()=>h.api.dispose());h.api.ready();for(const char of ['claire','marc','claire','marc','claire'])h.api.update(selection(char,'airshow'));await h.drain();const maps=h.requests.filter(r=>r.url.includes('/textures/characters/'));assert.equal(maps.length,2);assert(maps.every(r=>r.url.includes('/claire-')));
});
test('selection replacement aborts obsolete in-flight atlas work and drains before replacement',async t=>{
 const h=harness({hold:url=>url.includes('/marc-')});t.after(()=>h.api.dispose());h.api.update(selection());h.api.ready();for(let i=0;i<8&&!h.held.size;i++)await h.idleStep();assert.equal(h.held.size,2);const before=h.requests.length;h.api.update(selection('claire'));assert.equal(h.api.snapshot().active,2,'aborted tasks remain counted until settled');await tick();h.debounce();await h.drain();const later=h.requests.slice(before);assert(later.filter(r=>r.url.includes('/characters/')).every(r=>r.url.includes('/claire-')));assert.equal(h.held.size,0);assert(h.peak<=2);assert(h.api.snapshot().aborted>=2);
});
test('completed URLs are deduplicated across repeated choices',async t=>{
 const h=harness();t.after(()=>h.api.dispose());h.api.update(selection());h.api.ready();await h.drain();const first=h.requests.length;h.api.update(selection());await h.drain();assert.equal(h.requests.length,first);h.api.update(selection('claire'));await h.drain();h.api.update(selection());await h.drain();assert.equal(h.requests.filter(r=>r.url===BASE+'assets/main-code.js').length,1);assert.equal(h.requests.filter(r=>r.url.includes('/marc-')).length,2);assert.equal(h.requests.filter(r=>r.url.includes('/character-marc-')).length,1);
});
test('hidden and network changes abort optional work and resume through idle only',async t=>{
 const h=harness({hold:url=>url.endsWith('main-code.js')||url.endsWith('player-data.js')});t.after(()=>h.api.dispose());h.api.update(selection());h.api.ready();await h.idleStep();await h.idleStep();assert.equal(h.held.size,2);h.doc.hidden=true;h.doc.dispatchEvent(new Event('visibilitychange'));await tick();assert.equal(h.inflight,0);const count=h.requests.length;await h.drain();assert.equal(h.requests.length,count);h.doc.hidden=false;h.doc.dispatchEvent(new Event('visibilitychange'));assert.equal(h.requests.length,count);await h.idleStep();assert.equal(h.held.size,2);h.releaseAll();await tick();await h.drain();assert(h.peak<=2);
});
test('PLAY hands useful requests to the real loader without aborting shared bytes',async t=>{
 const h=harness({hold:url=>url.endsWith('.js')});t.after(()=>h.api.dispose());h.api.update(selection());h.api.ready();await h.idleStep();await h.idleStep();assert.equal(h.held.size,2);const signals=h.requests.filter(r=>r.url.endsWith('.js')).map(r=>r.options.signal);h.api.handoff(selection());assert.equal(h.api.snapshot().phase,'handed-off');assert(signals.every(s=>!s.aborted));h.doc.hidden=true;h.doc.dispatchEvent(new Event('visibilitychange'));assert(signals.every(s=>!s.aborted),'hidden event must not abort a response now serving explicit PLAY');h.releaseAll();await tick();await h.drain();assert.equal(h.requests.filter(r=>r.url.includes('/characters/')).length,0,'queued menu atlases must not compete with PLAY');
});
test('actual menu controller starts only on PLAY even after prefetch completes',async t=>{
 const h=harness();t.after(()=>h.api.dispose());let imports=0,actors=0,contexts=0;const controller=createMenuController({onState:s=>h.api.update(s),onGesture:intent=>h.api.handoff(intent),loadScene:async()=>{imports++;return{start:async()=>{actors++;contexts++;return true;}};}});h.api.update(controller.snapshot());h.api.ready();controller.update({character:'claire',showId:'regatta'});await h.drain();assert.deepEqual([imports,actors,contexts],[0,0,0]);assert.equal(await controller.requestStart(),true);assert.deepEqual([imports,actors,contexts],[1,1,1]);assert.equal(h.api.snapshot().phase,'handed-off');
});
test('PLAY cancels a pending optional registry instead of keeping unrelated work alive',async t=>{
 const h=harness({hold:url=>url.endsWith('/precache-assets.json')});t.after(()=>h.api.dispose());h.api.update(selection());h.api.ready();await h.idleStep();assert.equal(h.held.size,1);h.api.handoff(selection());await tick();assert.equal(h.inflight,0);assert.equal(h.api.snapshot().active,0);assert.equal(h.requests.length,1);assert.equal(h.api.snapshot().phase,'handed-off');
});
test('optional failures never start the game or poison module evaluation/retry',async t=>{
 const h=harness({fail:url=>url.endsWith('main-code.js')});t.after(()=>h.api.dispose());h.api.update(selection());h.api.ready();await h.drain();assert.equal(h.api.snapshot().failed,1);const count=h.requests.length;await h.drain();assert.equal(h.requests.length,count,'optional failure must not spin a retry loop');assert.equal(globalThis.__PREFETCH_MUST_NOT_EXECUTE__,undefined);
});
test('stale registry refuses game byte downloads and can retry after controller change',async t=>{
 const old=registry();old.buildId='old';const h=harness({manifest:old});t.after(()=>h.api.dispose());h.api.update(selection());h.api.ready();await h.drain();assert.equal(h.requests.length,1);assert.equal(h.api.snapshot().phase,'deferred');old.buildId=BUILD;h.nav.serviceWorker.dispatchEvent(new Event('controllerchange'));await h.drain();assert.equal(h.api.snapshot().phase,'cached-bytes');assert(h.requests.filter(r=>r.url.endsWith('precache-assets.json')).length===2);
});
test('timeouts are bounded and do not silently create recurring background traffic',async t=>{
 const h=harness({hold:url=>url.endsWith('.js')});t.after(()=>h.api.dispose());h.api.update(selection());h.api.ready();await h.idleStep();await h.idleStep();for(let round=0;round<3;round++){for(const[id,timer]of [...h.timers])if(timer.delay===20000){h.timers.delete(id);timer.fn();}await tick();await h.drain();}assert.equal(h.api.snapshot().failed,3);assert.equal(h.requests.filter(r=>r.url.endsWith('.js')).length,3);const bounded=h.requests.length;await h.drain();assert.equal(h.requests.length,bounded,'timed-out code/geometry never spins retries');
});
test('dispose removes optional scheduling and cancels all owned work',async()=>{
 const h=harness({hold:()=>true});h.api.update(selection());h.api.ready();await h.idleStep();h.api.dispose();await tick();assert.equal(h.inflight,0);assert.equal(h.idle.size,0);assert.equal(h.timers.size,0);const count=h.requests.length;h.doc.dispatchEvent(new Event('visibilitychange'));await h.drain();assert.equal(h.requests.length,count);
});
test('bootstrap paints the welcome then automatically prepares the selected game without waiting for optional worker work',async()=>{
 const bootstrap=await readFile(new URL('../src/bootstrap.js',import.meta.url),'utf8'),module=await readFile(new URL('../src/menu-prefetch.js',import.meta.url),'utf8'),warm=await readFile(new URL('../src/menu-warmup.js',import.meta.url),'utf8');
 assert.match(bootstrap,/Promise\.allSettled\(\[initCharacterSelect\(\),document\.fonts/);
 assert.match(bootstrap,/waitForWelcomeRenderOpportunity\(\{welcomeReady\}\)/);assert.match(bootstrap,/window\.__menuWarmup=warmup/);
 assert(bootstrap.indexOf('warmup.ready(proof)')<bootstrap.indexOf('void registerWelcomeServiceWorker().catch',bootstrap.indexOf('warmup.ready(proof)')));
 assert(!/await registerWelcomeServiceWorker/.test(bootstrap));assert.match(bootstrap,/onGesture:intent=>\{warmup\?\.handoff\(intent\)/);assert.match(bootstrap,/loadScene:[\s\S]*import\('\.\/main\.js'\)/);
 assert(!/\bimport\s*\(|new\s+(?:THREE\.)?(?:WebGLRenderer|AudioContext|ImageBitmap)|createImageBitmap\s*\(/.test(module));
 assert.match(warm,/visible-welcome-preload-v1/);assert.match(warm,/controller\.preload\(\)/);assert(!/new\s+(?:THREE\.)?(?:WebGLRenderer|AudioContext)/.test(warm));
});

function paintEntry(actor,time,overrides={}){
 const identifier=actor==='backdrop'?'welcome-backdrop':'welcome-portrait-'+actor,url='https://example.test/'+actor+'.webp';
 return{entryType:'element',startTime:time,renderTime:time,url,identifier,intersectionRect:{width:115,height:144},element:{tagName:'IMG',currentSrc:url,dataset:actor==='backdrop'?{}:{portrait:actor},getAttribute:name=>name==='elementtiming'?identifier:null,closest:selector=>actor==='backdrop'&&selector==='#welcomeBackdrop'},...overrides};
}
function paintHarness({welcomeReady=Promise.resolve()}={}){
 const observers=[],timers=new Map();let serial=0;
 class Observer{static supportedEntryTypes=['paint','element'];constructor(callback){this.callback=callback;this.disconnected=false;observers.push(this);}observe(options){this.type=options.type;assert.equal(options.buffered,true);}disconnect(){this.disconnected=true;}}
 const promise=waitForWelcomePaint({welcomeReady,performance:{now:()=>75,getEntriesByType:()=>[]},PerformanceObserver:Observer,setTimer:(fn)=>{timers.set(++serial,fn);return serial;},clearTimer:id=>timers.delete(id)});
 const emit=(type,...entries)=>{for(const observer of observers.filter(o=>o.type===type&&!o.disconnected))observer.callback({getEntries:()=>entries});};
 return{promise,observers,timers,emit};
}
test('paint gate requires native content AND welcome image evidence, not decoded/RAF/text-only evidence',async()=>{
 const h=paintHarness();let ready=false;h.promise.then(()=>ready=true);
 h.emit('paint',{name:'first-contentful-paint',startTime:20});await tick();assert.equal(ready,false);
 h.emit('element',{entryType:'element',startTime:30,element:{dataset:{},closest:()=>null}});await tick();assert.equal(ready,false,'text LCP cannot attest a painted welcome image');
 h.emit('element',paintEntry('marc',45));
 assert.deepEqual(await h.promise,{kind:'observed-welcome-paint',firstContentfulPaintAt:20,welcomeImagePaintAt:45,imageIdentifier:'welcome-portrait-marc',paintAPI:'element',observedAt:75});assert(h.observers.every(o=>o.disconnected));assert.equal(h.timers.size,0);
});
test('explicit backdrop Element Timing qualifies, invalid render timestamps never qualify',async()=>{
 const h=paintHarness();h.emit('paint',{name:'first-contentful-paint',startTime:10});
 h.emit('element',paintEntry('claire',NaN));assert.equal(h.timers.size,1);
 h.emit('element',paintEntry('backdrop',50));assert.equal((await h.promise).welcomeImagePaintAt,50);
});
test('unavailable/timed-out paint evidence disables only optional prefetch and cleans observation',async()=>{
 assert.equal(await waitForWelcomePaint({PerformanceObserver:undefined,requestFrame:undefined}),null);
 const h=paintHarness();for(const fn of h.timers.values())fn();assert.equal(await h.promise,null);assert(h.observers.every(o=>o.disconnected));assert.equal(h.timers.size,0);
});

test('API-missing fallback waits for decoded welcome, visibility, a frame and 200ms without claiming paint',async()=>{
 const doc=new EventTarget();doc.hidden=true;const frames=new Map(),timers=new Map();let serial=0,release;const welcomeReady=new Promise(resolve=>release=resolve);
 const promise=waitForWelcomePaint({welcomeReady,document:doc,performance:{now:()=>900},PerformanceObserver:undefined,requestFrame:fn=>{frames.set(++serial,fn);return serial;},cancelFrame:id=>frames.delete(id),setTimer:(fn,delay)=>{assert.equal(delay,200);timers.set(++serial,fn);return serial;},clearTimer:id=>timers.delete(id)});
 assert.equal(frames.size,0);release();await tick();assert.equal(frames.size,0);doc.hidden=false;doc.dispatchEvent(new Event('visibilitychange'));assert.equal(frames.size,1);
 const first=frames.values().next().value;frames.clear();first();assert.equal(timers.size,1);
 doc.hidden=true;doc.dispatchEvent(new Event('visibilitychange'));assert.equal(timers.size,0,'hidden welcome cancels the pending render opportunity');doc.hidden=false;doc.dispatchEvent(new Event('visibilitychange'));const next=frames.values().next().value;frames.clear();next();const finish=timers.values().next().value;timers.clear();finish();
 assert.deepEqual(await promise,{kind:'render-opportunity',reason:'paint-timing-unavailable',observedPaint:false,delayAfterFrameMs:200,observedAt:900});
});

test('paint entries cannot enable byte work until fonts and welcome images are ready',async()=>{
 let resolve;const welcomeReady=new Promise(r=>resolve=r),h=paintHarness({welcomeReady});let ready=false;h.promise.then(()=>ready=true);
 h.emit('paint',{name:'first-contentful-paint',startTime:10});h.emit('element',paintEntry('marc',20));await tick();assert.equal(ready,false);resolve();assert.equal((await h.promise).kind,'observed-welcome-paint');
});
test('API-missing render opportunity waits for readiness and visibility, then resumes without claimed paint',async()=>{
 const doc=new EventTarget();doc.hidden=true;const frames=new Map(),timers=new Map();let id=0,resolve;
 const welcomeReady=new Promise(r=>resolve=r),promise=waitForWelcomePaint({welcomeReady,document:doc,PerformanceObserver:undefined,performance:{now:()=>300},requestFrame:fn=>{frames.set(++id,fn);return id;},cancelFrame:id=>frames.delete(id),setTimer:(fn,delay)=>{assert.equal(delay,200);timers.set(++id,fn);return id;},clearTimer:id=>timers.delete(id)});
 await tick();assert.equal(frames.size,0);resolve();await tick();assert.equal(frames.size,0);doc.hidden=false;doc.dispatchEvent(new Event('visibilitychange'));assert.equal(frames.size,1);
 doc.hidden=true;doc.dispatchEvent(new Event('visibilitychange'));assert.equal(frames.size,0,'hidden transition cancels pending frame');doc.hidden=false;doc.dispatchEvent(new Event('visibilitychange'));
 for(const[key,fn]of frames){frames.delete(key);fn();}assert.equal(timers.size,1);for(const[key,fn]of timers){timers.delete(key);fn();}
 assert.deepEqual(await promise,{kind:'render-opportunity',reason:'paint-timing-unavailable',observedPaint:false,delayAfterFrameMs:200,observedAt:300});assert.equal(frames.size,0);assert.equal(timers.size,0);
});

test('Element Timing requires render evidence and the exact visible tagged welcome image',async()=>{
 const h=paintHarness();h.emit('paint',{name:'first-contentful-paint',startTime:10});let ready=false;h.promise.then(()=>ready=true);
 const valid=paintEntry('marc',30);
 for(const overrides of [{renderTime:0,loadTime:30},{renderTime:Infinity},{url:'https://other.test/image.webp'},{identifier:'unrelated'},{intersectionRect:{width:0,height:100}},{element:{...valid.element,tagName:'DIV'}},{element:{...valid.element,getAttribute:()=>null}}]){
  h.emit('element',{...valid,...overrides});await tick();assert.equal(ready,false);
 }
 h.emit('element',valid);assert.equal((await h.promise).paintAPI,'element');
});
test('HTML tags exactly the backdrop and both portrait images for native paint observation',async()=>{
 const html=await readFile(new URL('../index.html',import.meta.url),'utf8');
 assert.deepEqual([...html.matchAll(/elementtiming="([^"]+)"/g)].map(m=>m[1]).sort(),['welcome-backdrop','welcome-portrait-claire','welcome-portrait-marc']);
});

// The unused byte-prefetch helper still has an explicit honest current branch.
test('Pixel14 byte plan permits only the selected tiny recipe with zero atlases',()=>{
 const manifest=registry();for(const character of ['marc','claire']){const pack=manifest.packs['character:'+character];pack.renderProfile='pixel14-voxel-v1';pack.expectedTextures=0;pack.textureAssets=[];pack.assets=[...pack.geometryAssets];}
 manifest.packs.shared.assets=['./assets/main-code.js','./assets/pixel-player-code.js','./models/common.glb'];manifest.assets=Object.values(manifest.packs).flatMap(pack=>pack.assets);
 const plan=activeMenuPrefetchPlan(manifest,selection('claire'),BUILD,BASE);assert.equal(plan.length,4);assert(plan.some(row=>row.url.endsWith('character-claire-code.js')));assert(!plan.some(row=>/textures\/characters/.test(row.url)));
 for(const edit of[p=>delete p.renderProfile,p=>p.renderProfile='unknown',p=>p.textureAssets.push('./old-face.webp'),p=>p.expectedTextures=2,p=>p.geometryAssets=[]]){const value=structuredClone(manifest);edit(value.packs['character:claire']);assert.throws(()=>activeMenuPrefetchPlan(value,selection('claire'),BUILD,BASE));}
 assert.throws(()=>activeMenuPrefetchPlan(manifest,selection(),BUILD,BASE,{historicalProfile:'unknown'}));
});
