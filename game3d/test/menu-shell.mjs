import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createMenuController,readMenuSettings,saveMenuSetting,readMenuScores} from '../src/menu-state.js';
import {createShowProgramme} from '../src/show-programme.js';
import {createWelcomeGamepad} from '../src/menu-shell.js';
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
 const root=new URL('../src/',import.meta.url),names=['bootstrap.js','ui.js','menu-shell.js','menu-state.js','menu-prefetch.js','character-select.js','show-ui.js','show-programme.js','audio.js','flight-sensation.js','service-worker-client.js'];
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
