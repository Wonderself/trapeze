import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createMenuController,readMenuSettings,saveMenuSetting,readMenuScores} from '../src/menu-state.js';
import {createShowProgramme} from '../src/show-programme.js';
import {createWelcomeGamepad} from '../src/menu-shell.js';
import {createMenuWarmup,waitForWelcomeRenderOpportunity,MENU_WARMUP_CONTRACT} from '../src/menu-warmup.js';
const deferred=()=>{let resolve,reject;const promise=new Promise((yes,no)=>{resolve=yes;reject=no;});return{promise,resolve,reject};};
const tick=()=>new Promise(resolve=>setTimeout(resolve,0));

test('menu selection and settings never evaluate the engine or prepare an actor',()=>{
 let imports=0;const controller=createMenuController({loadScene:()=>{imports++;}});
 controller.update({character:'claire',showId:'regatta',variant:2,settings:{autoOpen:false}});
 assert.equal(imports,0);assert.equal(controller.snapshot().phase,'deferred');
 assert.equal(controller.snapshot().character,'claire');assert.equal(controller.snapshot().settings.autoOpen,false);
});

test('one import and repeated Play use the most recent character, show, Daily and preferences',async()=>{
 let imports=0;const loading=deferred(),starts=[],gestures=[];
 const controller=createMenuController({loadScene:()=>{imports++;return loading.promise;},onGesture:intent=>gestures.push(intent)});
 const first=controller.requestStart(false),second=controller.requestStart(false);assert.equal(first,second);
 controller.update({character:'claire',showId:'regatta',variant:2,settings:{autoOpen:false}});
 controller.syncSelection({character:'marc',showId:'marina',variant:0});
 controller.returnToMenu(); // Main's initial menu setup happens while its import is pending.
 assert.equal(controller.snapshot().pending,true);assert.equal(controller.snapshot().character,'claire');
 const daily=controller.requestStart(true);assert.equal(daily,first);await tick();assert.equal(imports,1);
 loading.resolve({start:async intent=>{starts.push(intent);return true;}});
 assert.equal(await first,true);assert.equal(starts.length,1);
 assert.deepEqual(starts[0],{character:'claire',showId:'regatta',variant:2,settings:{mute:false,reduceFx:false,autoOpen:false},daily:true});
 assert.equal(gestures.at(-1).daily,true);assert.equal(controller.snapshot().phase,'playing');
 await controller.requestStart(false);assert.equal(starts.length,1,'a late duplicate click cannot start another run');
});

test('a newer preparation wins and an older completion cannot finish or overwrite it',async()=>{
 const preparations=[],started=[],controller=createMenuController({onStarted:intent=>started.push(intent),loadScene:async()=>({start:intent=>{
  const pending=deferred();preparations.push({intent,...pending});return pending.promise;
 }})});
 const ready=controller.requestStart();await tick();assert.equal(preparations.length,1);
 controller.update({character:'claire',showId:'airshow'});assert.equal(preparations.length,2);
 preparations[0].resolve(true);await tick();assert.equal(controller.snapshot().pending,true);assert.equal(controller.snapshot().character,'claire');assert.equal(started.length,0);
 preparations[1].resolve(true);assert.equal(await ready,true);assert.equal(controller.snapshot().showId,'airshow');
 assert.equal(started.length,1);assert.equal(started[0].character,'claire');assert.equal(started[0].showId,'airshow');
 await controller.requestStart();assert.equal(started.length,1,'duplicate Play cannot schedule a second warmup');
});

test('import failures and selected-player failures remain retryable without duplicate setup',async()=>{
 let imports=0,starts=0,started=0;
 const controller=createMenuController({onStarted:()=>started++,loadScene:async()=>{
  imports++;if(imports===1)throw Error('temporary HTTP503');
  return{start:async()=>{starts++;if(starts===1)throw Error('temporary texture failure');return true;}};
 }});
 assert.equal(await controller.requestStart(),false);assert.equal(controller.snapshot().phase,'error');assert.equal(started,0);
 assert.equal(await controller.requestStart(),false);assert.match(controller.snapshot().error,/texture/);assert.equal(started,0);
 assert.equal(await controller.requestStart(),true);assert.equal(imports,2);assert.equal(starts,2);assert.equal(started,1);
});

test('returning Home cancels preparation and restores a reusable static menu',async()=>{
 const preparation=deferred();let cancelled=0;
 const controller=createMenuController({loadScene:async()=>({start:()=>preparation.promise,cancelStart:()=>cancelled++})});
 const ready=controller.requestStart();await tick();controller.returnToMenu();assert.equal(await ready,false);
 preparation.resolve(true);await tick();assert.equal(controller.snapshot().phase,'ready');assert.equal(controller.snapshot().pending,false);assert.equal(cancelled,1);
});

test('settings write only their own keys and the menu can read v3 with both untouched archives',()=>{
 const values=new Map([['ts3d_mute','1'],['ts3d_autoopen','0'],['ts3d_board',JSON.stringify([{i:'<b>CLAIRE</b>',s:1234}])]]);
 for(const version of[1,2,3])values.set(`ts3d_show_progress_v${version}`,JSON.stringify({version,shows:{marina:{variants:[{stars:version,score:version*100,goals:[true,false,false]}]}}}));
 const storage={getItem:key=>values.get(key)??null,setItem:(key,value)=>values.set(key,value)},before=[1,2,3].map(version=>values.get(`ts3d_show_progress_v${version}`));
 assert.deepEqual(readMenuSettings(storage),{mute:true,reduceFx:false,autoOpen:false});
 saveMenuSetting(storage,'autoOpen',true);saveMenuSetting(storage,'unknown',true);
 assert.equal(values.get('ts3d_autoopen'),'1');assert.equal(values.has('unknown'),false);
 const progress=createShowProgramme({storage}).progress();assert.equal(progress.version,3);assert.equal(progress.archives.length,2);
 assert.deepEqual([1,2,3].map(version=>values.get(`ts3d_show_progress_v${version}`)),before);
 assert.equal(readMenuScores(storage).board[0].score,1234);
 assert(!readMenuScores(storage).board[0].name.includes('<'));
});

test('the welcome import graph has no eager engine, renderer or actor dependency',async()=>{
 const root=new URL('../src/',import.meta.url),names=['bootstrap.js','ui.js','menu-shell.js','menu-state.js','menu-prefetch.js','menu-warmup.js','character-select.js','show-ui.js','show-programme.js','audio.js','flight-sensation.js','service-worker-client.js'];
 for(const name of names){
  const source=await readFile(new URL(name,root),'utf8');
  assert(!/^import\s.*from\s*['"](?:three|.*(?:main|player|scene|world)\.js)/m.test(source),`${name} imports the 3D graph eagerly`);
  assert(!/new\s+(?:THREE\.)?WebGLRenderer\b/.test(source),`${name} creates a welcome render context`);
 }
 const bootstrap=await readFile(new URL('bootstrap.js',root),'utf8');
 assert.match(bootstrap,/loadScene:[\s\S]*import\('\.\/main\.js'\)/);
 assert(!/bootScene\(\)/.test(bootstrap),'an autonomous boot must not recreate the heavy title scene');
});

test('welcome gamepad has no cold timer, uses button edges and stops for play, hidden pages and unplugging',()=>{
 let pads=[],menu=true,hidden=false,id=0;const scheduled=new Map(),directions=[],plays=[];
 const pad={index:0,id:'controller',connected:true,axes:[0],buttons:Array.from({length:16},()=>({pressed:false}))};
 const gamepad=createWelcomeGamepad({readPads:()=>pads,visible:()=>menu,hidden:()=>hidden,onDirection:value=>directions.push(value),onPlay:()=>plays.push('play'),
  setTimer:(callback,delay)=>{assert.equal(delay,90);scheduled.set(++id,callback);return id;},clearTimer:key=>scheduled.delete(key)});
 const tick=()=>{assert.equal(scheduled.size,1);const[key,callback]=scheduled.entries().next().value;scheduled.delete(key);callback();};
 gamepad.refresh();assert.equal(scheduled.size,0,'no pad must mean no welcome polling');
 pads=[pad];pad.buttons[0].pressed=true;gamepad.refresh();tick();assert.equal(plays.length,0,'a held A at connection must not start unexpectedly');
 pad.buttons[0].pressed=false;tick();pad.buttons[0].pressed=true;tick();tick();assert.equal(plays.length,1,'holding A must not repeat PLAY');
 pad.axes[0]=.8;tick();tick();assert.deepEqual(directions,[1]);pad.axes[0]=0;tick();pad.buttons[14].pressed=true;tick();assert.deepEqual(directions,[1,-1]);
 menu=false;gamepad.refresh();assert.equal(scheduled.size,0);
 menu=true;gamepad.refresh();tick();assert.equal(plays.length,1,'HOME primes the still-held A before polling again');
 hidden=true;gamepad.refresh();assert.equal(scheduled.size,0);hidden=false;gamepad.refresh();assert.equal(scheduled.size,1);
 pads=[];tick();assert.equal(scheduled.size,0,'unplugging must leave no timer');
});

test('explicit welcome preload imports once and prepares the selected scene without starting a run',async()=>{
 const events=[],controller=createMenuController({loadScene:async()=>{events.push('import');return{prepare:async intent=>{events.push(['prepare',intent.character,intent.showId]);return true;},start:async intent=>{events.push(['start',intent.character,intent.showId]);return true;}};}});
 controller.update({character:'claire',showId:'regatta'});assert.equal(await controller.preload(),true);
 assert.deepEqual(events,['import',['prepare','claire','regatta']]);assert.equal(controller.snapshot().pending,false);assert.equal(controller.snapshot().phase,'ready');assert.equal(controller.snapshot().warmup.phase,'ready');assert.equal(controller.snapshot().preloaded,true);
 assert.equal(await controller.requestStart(),true);assert.deepEqual(events,['import',['prepare','claire','regatta'],['start','claire','regatta']]);
});

test('a failed background preload stays retryable and never blocks a real PLAY',async()=>{
 let prepare=0,start=0;
 const controller=createMenuController({loadScene:async()=>({prepare:async()=>{prepare++;throw Error('temporary sky decode');},start:async()=>{start++;return true;}})});
 assert.equal(await controller.preload(),false);assert.equal(controller.snapshot().phase,'error');assert.match(controller.snapshot().error,/sky/);assert.equal(start,0);
 assert.equal(await controller.requestStart(),true);assert.equal(start,1);assert.equal(prepare,1);assert.equal(controller.snapshot().phase,'playing');
});

test('PLAY does not wait behind an unfinished background prepare wrapper',async()=>{
 const waiting=deferred();let starts=0;
 const controller=createMenuController({loadScene:async()=>({prepare:()=>waiting.promise,start:async()=>{starts++;return true;}})});
 const background=controller.preload();await tick();assert.equal(controller.snapshot().warming,true);
 assert.equal(await controller.requestStart(),true);assert.equal(starts,1);waiting.resolve(false);assert.equal(await background,false);assert.equal(controller.snapshot().phase,'playing');assert.equal(controller.snapshot().error,null);
});

test('stuck engine import and start preparation end in a visible retryable error',async()=>{
 for(const stage of['import','prepare']){
  const timers=new Map();let id=0,cancelled=0;
  const controller=createMenuController({loadScene:async()=>stage==='import'?new Promise(()=>{}):{start:()=>new Promise(()=>{}),cancelStart:()=>cancelled++},importTimeout:500,prepareTimeout:700,setTimer:(fn,delay)=>{timers.set(++id,{fn,delay});return id;},clearTimer:key=>timers.delete(key)});
  const pending=controller.requestStart();await tick();const target=[...timers.values()].find(timer=>timer.delay===(stage==='import'?500:700));assert(target);target.fn();assert.equal(await pending,false);assert.equal(controller.snapshot().pending,false);assert.equal(controller.snapshot().phase,'error');assert.match(controller.snapshot().error,/too long/);if(stage==='prepare')assert.equal(cancelled,1);
 }
});

function warmHarness(){
 const doc=new EventTarget();doc.hidden=false;doc.defaultView=new EventTarget();
 const timers=new Map(),calls=[];let id=0;
 let state={character:'marc',showId:'marina',variant:0,phase:'deferred',pending:false,preloaded:false,warmup:{version:1,phase:'idle'}};
 const controller={snapshot:()=>structuredClone(state),preload:async()=>{calls.push([state.character,state.showId]);state={...state,preloaded:true,phase:'ready',warmup:{version:1,phase:'ready',character:state.character,showId:state.showId,variant:state.variant}};return true;},cancelStart:()=>{calls.push('cancel');state={...state,preloaded:false,phase:'ready',warmup:{version:1,phase:'idle'}};}};
 const manager=createMenuWarmup({controller,document:doc,navigator:{connection:{saveData:true,effectiveType:'3g'}},setTimer:(fn,delay)=>{assert.equal(delay,120);timers.set(++id,fn);return id;},clearTimer:key=>timers.delete(key),now:()=>725});
 const update=patch=>{state={...state,...patch};manager.update(controller.snapshot());};
 const flush=async()=>{for(const[k,fn]of [...timers]){timers.delete(k);fn();}await tick();};
 return{doc,timers,calls,manager,controller,update,flush};
}

test('visible welcome automatically preloads on SaveData/3G only after its render opportunity',async()=>{
 const h=warmHarness();h.manager.update(h.controller.snapshot());await h.flush();assert.equal(h.calls.length,0);
 h.manager.ready({kind:'render-opportunity',observedPaint:false,observedAt:600});assert.equal(h.calls.length,0);assert.equal(h.timers.size,1);await h.flush();
 assert.deepEqual(h.calls,[['marc','marina']]);assert.equal(h.manager.snapshot().contract,MENU_WARMUP_CONTRACT);assert.equal(h.manager.snapshot().phase,'ready');assert.equal(h.manager.snapshot().firstStartedAt,725);assert.equal(h.controller.snapshot().pending,false);
 h.manager.update(h.controller.snapshot());await h.flush();assert.equal(h.calls.length,1,'status updates cannot restart the same warm');h.manager.dispose();
});

test('rapid choices warm the latest selection, hidden pages suspend and resume once',async()=>{
 const h=warmHarness();h.manager.ready({kind:'render-opportunity'});h.update({character:'claire',showId:'airshow'});h.update({character:'marc'});h.update({character:'claire',showId:'regatta'});await h.flush();assert.deepEqual(h.calls,[['claire','regatta']]);
 h.doc.hidden=true;h.doc.dispatchEvent(new Event('visibilitychange'));assert.equal(h.manager.snapshot().phase,'suspended');assert.equal(h.timers.size,0);h.doc.hidden=false;h.doc.dispatchEvent(new Event('visibilitychange'));await h.flush();assert.deepEqual(h.calls,[['claire','regatta'],'cancel',['claire','regatta']]);
 h.update({pending:true});h.doc.hidden=true;h.doc.dispatchEvent(new Event('visibilitychange'));assert.equal(h.calls.filter(c=>c==='cancel').length,1,'a real pending PLAY must not be cancelled by menu visibility');h.manager.dispose();assert.equal(h.timers.size,0);
});

test('PLAY suppresses menu warm and HOME can reuse a cached selected preparation',async()=>{
 const h=warmHarness();h.manager.ready({kind:'render-opportunity'});h.update({pending:true});await h.flush();assert.equal(h.calls.length,0);
 h.update({pending:false,phase:'playing'});h.update({phase:'ready'});await h.flush();assert.deepEqual(h.calls,[['marc','marina']]);h.manager.dispose();
});

test('a real PLAY failure remains visible instead of creating a background retry loop',async()=>{
 const h=warmHarness();h.manager.ready({kind:'render-opportunity'});h.update({pending:true});h.update({pending:false,phase:'error',error:'HTTP503'});await h.flush();assert.equal(h.calls.length,0);h.manager.dispose();
});

test('welcome opportunity has a two-second readiness budget and still waits for a visible frame',async()=>{
 const doc=new EventTarget();doc.hidden=true;const frames=new Map(),timers=new Map();let id=0;
 const opportunity=waitForWelcomeRenderOpportunity({welcomeReady:new Promise(()=>{}),document:doc,requestFrame:fn=>{frames.set(++id,fn);return id;},cancelFrame:key=>frames.delete(key),setTimer:(fn,delay)=>{timers.set(++id,{fn,delay});return id;},clearTimer:key=>timers.delete(key),now:()=>2400});
 const budget=[...timers.entries()].find(([,value])=>value.delay===2000);timers.delete(budget[0]);budget[1].fn();assert.equal(frames.size,0);
 doc.hidden=false;doc.dispatchEvent(new Event('visibilitychange'));assert.equal(frames.size,1);const frame=frames.entries().next().value;frames.delete(frame[0]);frame[1]();const after=[...timers.entries()].find(([,value])=>value.delay===200);timers.delete(after[0]);after[1].fn();
 assert.deepEqual(await opportunity,{kind:'render-opportunity',observedPaint:false,reason:'welcome-readiness-budget',delayAfterFrameMs:200,observedAt:2400});assert.equal(frames.size,0);assert.equal(timers.size,0);
});

function nativeWarmPaintHarness({welcomeReady=Promise.resolve(),buffered=[]}={}){
 const doc=new EventTarget();doc.hidden=false;const observers=[],frames=new Map(),timers=new Map();let id=0;
 class Observer{static supportedEntryTypes=['paint','element'];constructor(callback){this.callback=callback;this.disconnected=false;observers.push(this);}observe({type,buffered}){assert.equal(buffered,true);this.type=type;}disconnect(){this.disconnected=true;}}
 const promise=waitForWelcomeRenderOpportunity({welcomeReady,document:doc,performance:{getEntriesByType:type=>buffered.filter(entry=>entry.entryType===type)},PerformanceObserver:Observer,requestFrame:fn=>{frames.set(++id,fn);return id;},cancelFrame:key=>frames.delete(key),setTimer:(fn,delay)=>{timers.set(++id,{fn,delay});return id;},clearTimer:key=>timers.delete(key),now:()=>6300});
 const emit=(type,...entries)=>{for(const observer of observers.filter(value=>value.type===type&&!value.disconnected))observer.callback({getEntries:()=>entries});};
 const timer=delay=>{const entry=[...timers.entries()].find(([,value])=>value.delay===delay);assert(entry,`missing ${delay}ms timer`);timers.delete(entry[0]);entry[1].fn();};
 return{promise,doc,observers,frames,timers,emit,timer};
}
const warmPaintImage=(overrides={})=>{const url='https://example.test/marc.webp',identifier='welcome-portrait-marc';return{entryType:'element',startTime:120,renderTime:120,url,identifier,intersectionRect:{width:115,height:104},element:{tagName:'IMG',currentSrc:url,dataset:{portrait:'marc'},getAttribute:name=>name==='elementtiming'?identifier:null,closest:()=>null},...overrides};};

test('supported native paint APIs require actual visible image pixels before releasing default preload',async()=>{
 const h=nativeWarmPaintHarness({welcomeReady:new Promise(()=>{})});let resolved=false;h.promise.then(()=>resolved=true);await tick();assert.equal(h.frames.size,0,'decoded welcome cannot queue fallback while native paint is pending');
 h.emit('paint',{entryType:'paint',name:'first-contentful-paint',startTime:70});await tick();assert.equal(resolved,false,'text-only FCP is insufficient');
 h.timer(2000);assert.equal(h.frames.size,0,'the readiness budget cannot bypass available image-paint evidence');
 h.emit('element',warmPaintImage());const proof=await h.promise;assert.equal(proof.kind,'observed-welcome-paint');assert.equal(proof.observedPaint,true);assert.equal(proof.firstContentfulPaintAt,70);assert.equal(proof.welcomeImagePaintAt,120);assert.equal(proof.imageIdentifier,'welcome-portrait-marc');assert.equal(h.frames.size,0);assert.equal(h.timers.size,0);assert(h.observers.every(observer=>observer.disconnected));
});

test('native preload gate rejects decoded/load-time/foreign/non-visible image substitutes',async()=>{
 const h=nativeWarmPaintHarness();let resolved=false;h.promise.then(()=>resolved=true);await tick();h.emit('paint',{entryType:'paint',name:'first-contentful-paint',startTime:20});
 for(const overrides of[{renderTime:0,loadTime:120},{renderTime:NaN},{renderTime:Infinity},{url:'https://foreign.test/marc.webp'},{identifier:'unrelated'},{intersectionRect:{width:0,height:104}},{element:{...warmPaintImage().element,tagName:'DIV'}},{element:{...warmPaintImage().element,getAttribute:()=>null}}]){
  h.emit('element',warmPaintImage(overrides));await tick();assert.equal(resolved,false);
 }
 h.emit('element',warmPaintImage());assert.equal((await h.promise).observedPaint,true);
});

test('buffered native paint can precede decode completion but never releases preload before readiness',async()=>{
 const decoding=deferred(),h=nativeWarmPaintHarness({welcomeReady:decoding.promise,buffered:[{entryType:'paint',name:'first-contentful-paint',startTime:20},warmPaintImage()]});let resolved=false;h.promise.then(()=>resolved=true);await tick();assert.equal(resolved,false);decoding.resolve();assert.equal((await h.promise).kind,'observed-welcome-paint');assert.equal(h.timers.size,0);
});

test('missing native image paint has a five-second bound and an honest visible fallback',async()=>{
 const h=nativeWarmPaintHarness();await tick();assert.equal(h.frames.size,0);h.timer(5000);assert.equal(h.frames.size,1);
 h.doc.hidden=true;h.doc.dispatchEvent(new Event('visibilitychange'));assert.equal(h.frames.size,0);h.doc.hidden=false;h.doc.dispatchEvent(new Event('visibilitychange'));assert.equal(h.frames.size,1);
 const frame=h.frames.entries().next().value;h.frames.delete(frame[0]);frame[1]();h.timer(200);const proof=await h.promise;assert.equal(proof.kind,'render-opportunity');assert.equal(proof.observedPaint,false);assert.equal(proof.reason,'native-paint-timeout');assert.equal(h.timers.size,0);assert(h.observers.every(observer=>observer.disconnected));
});

test('a delayed real native image supersedes a scheduled timeout fallback without a false paint claim',async()=>{
 const h=nativeWarmPaintHarness();await tick();h.timer(5000);assert.equal(h.frames.size,1);h.emit('paint',{entryType:'paint',name:'first-contentful-paint',startTime:15});h.emit('element',warmPaintImage({renderTime:5200,startTime:5200}));const proof=await h.promise;assert.equal(proof.kind,'observed-welcome-paint');assert.equal(proof.observedPaint,true);assert.equal(proof.welcomeImagePaintAt,5200);assert.equal(h.frames.size,0);assert.equal(h.timers.size,0);
});
