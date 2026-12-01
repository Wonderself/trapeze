// Focused regressions for production controller polling and UTC daily records.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import {createRoutineController,beginRoutineFlight,chooseStance,openRoutine,stepRoutine,canCatchRoutine} from '../src/routine-controller.js';
import {createPrimaryInput} from '../src/primary-input.js';

const source = readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
const section = (start, end) => {
  const from = source.indexOf(start), to = source.indexOf(end, from);
  assert.ok(from >= 0 && to > from, `source section: ${start}`);
  return source.slice(from, to);
};
const element = () => ({ textContent: '', style: {}, classList: { add() {}, remove() {},toggle(){} }, setAttribute() {}, focus() {} });
function disconnect(sources) {
  const crowdModes=[];
  const context = vm.createContext({
    navigator: { getGamepads: () => [] },
    G: { mode: 'playing', attract: false, state: 'swing',t:12.5, holding: true, armed: true, jumpQueued: true,primaryCharging:true },
    heldInputs: new Set(sources), primaryInput:null,
    gpPrevA: true, gpActive: true, updateGpBadge() {},
    timingGauge:{update(){}},
    startLoop(){},crowdModes,updateCrowd:state=>crowdModes.push(state.mode),app:element(),lastInputT:0,
    ui: { pauseTitle: element(), pause: element(), pauseBtn: element(), timingCue: element() },
    tapBtn: element(), flipBtn: element(),figureButtons:Array.from({length:6},()=>[element()]), $: () => element(),
  });
  vm.runInContext(section('function clearHeldInputs()', '/* ══════════════ MENU PODIUM') +
    section('function pauseGame(', "ui.pauseBtn.addEventListener") +
    section('function pollGamepad()', "addEventListener('gamepadconnected'"), context);
  vm.runInContext('pollGamepad();', context);
  return context;
}
let context = disconnect(['gamepad']);
assert.equal(context.G.mode, 'paused');
assert.equal(context.G.state, 'swing');
assert.equal(context.G.holding, false);
assert.equal(context.G.armed, false);
assert.equal(context.G.jumpQueued, false);
assert.equal(context.G.primaryCharging,false,'disconnecting the only held device cancels its unfinished charge');
assert.deepEqual([...context.heldInputs], []);
assert.deepEqual(context.crowdModes,['paused'],'a real pause must stop the playing crowd state');
vm.runInContext('resumeGame();',context);
assert.equal(context.G.mode,'playing');assert.equal(context.G.state,'swing');assert.equal(context.G.jumpQueued,false);
assert.deepEqual(context.crowdModes,['paused','playing'],'resume must restore the playing crowd before the next sound');
assert.equal(context.lastInputT,context.G.t);vm.runInContext('resumeGame();',context);assert.equal(context.crowdModes.length,2,'an extra resume cannot restart crowd playback');
console.log('PASS unplugging the sole grip device pauses without releasing the bar');
for (const other of ['space', 'pointer']) {
  context = disconnect(['gamepad', other]);
  assert.equal(context.G.mode, 'playing');
  assert.equal(context.G.holding, true);
  assert.equal(context.G.primaryCharging,true,'another held device retains ownership of the unfinished charge');
  assert.deepEqual([...context.heldInputs], [other]);
  assert.deepEqual(context.crowdModes,[],'a connected held input must not accidentally pause the crowd');
}
console.log('PASS another held device retains grip when the gamepad disappears');

// Browser Save/Print/Copy/Find shortcuts must not select a game figure. Keyup
// still releases a control that was pressed before a modifier was held.
{
 const listeners={},actions=[];class Surface{}
 const primaryInput=createPrimaryInput({onDown:source=>actions.push('down:'+source),onUp:source=>actions.push('up:'+source),onCancel:source=>actions.push('cancel:'+source)});
 const keys=vm.createContext({document:{activeElement:null},Element:Surface,G:{mode:'playing'},primaryInput,addEventListener:(type,fn)=>{listeners[type]=fn;},requestFigure:type=>actions.push('figure:'+type)});
 vm.runInContext(section('const typingTarget=', "app.addEventListener('pointerdown'"),keys);
 for(const modifier of['ctrlKey','metaKey','altKey'])for(const code of['KeyS','KeyP','KeyC','KeyF','Digit4','Digit5','Digit6','Space','Enter']){
  let prevented=false;const count=actions.length;listeners.keydown({code,[modifier]:true,target:{},repeat:false,preventDefault(){prevented=true;}});assert.equal(actions.length,count);assert.equal(prevented,false,'the game intercepted a browser shortcut');
 }
 listeners.keydown({code:'KeyP',target:{},repeat:false,preventDefault(){}});assert.equal(actions.pop(),'figure:pike');
 listeners.keydown({code:'Space',target:{},repeat:false,preventDefault(){}});assert.equal(actions.pop(),'down:space');
 listeners.keyup({code:'Space',ctrlKey:true,preventDefault(){}});assert.equal(actions.pop(),'up:space','a modified keyup cannot leave the jump button held');
}
console.log('PASS browser modifier shortcuts remain available while game keyup always releases');

// Run the actual settings handler against real angular controllers. A pause
// preference change takes effect at the next takeoff, not inside an existing
// manual/Flow recovery plan, whose representation is intentionally different.
for(const initialFlow of[true,false])for(const checkpoint of[.50,1.52]){
 const AIR=createRoutineController({autoOpen:initialFlow}),REC={autoOpen:initialFlow},values=new Map();
 beginRoutineFlight(AIR,{flightId:1,duration:1.95,pitch:-.2,pitchRate:.4,targetPitch:-.3,autoOpen:initialFlow});let chosen=false;
 const tick=()=>{if(!chosen&&AIR.time>=.08){chooseStance(AIR,'star');chosen=true;}if(!initialFlow&&AIR.time>=1.5&&AIR.phase==='active')openRoutine(AIR);stepRoutine(AIR,1/120);};
 while(AIR.time<checkpoint)tick();assert.equal(AIR.phase,checkpoint<1?'active':'opening');
 const settingContext=vm.createContext({AIR,REC,G:{mode:'paused',state:'fly'},localStorage:{setItem:(key,value)=>values.set(key,value)},refreshAutoOpen(){},renderShowHUD(){},showUI:{menu(){}},PROGRAMME:{definitions(){return[];},progress(){return{};}}});
 vm.runInContext(section('function setAutoOpen(', '\nrefreshAutoOpen();'),settingContext);vm.runInContext(`setAutoOpen(${!initialFlow});`,settingContext);
 assert.equal(REC.autoOpen,!initialFlow);assert.equal(AIR.autoOpen,initialFlow,'the setting cannot change the current flight engine');assert.equal(values.get('ts3d_autoopen'),initialFlow?'0':'1');
 while(AIR.time<1.95)tick();assert(canCatchRoutine(AIR),'resuming either kind of opening after a setting change must remain safe');
 beginRoutineFlight(AIR,{flightId:2,duration:1.95,pitch:-.2,targetPitch:-.3,autoOpen:REC.autoOpen});assert.equal(AIR.autoOpen,!initialFlow,'the changed preference applies at the next takeoff');
}
console.log('PASS paused Flow/manual rotation and opening retain their flight mode across both preference changes');

const clock = { now: Date.parse('2026-11-02T23:59:59Z') };
class ClockDate extends Date { constructor(...args) { super(...(args.length ? args : [clock.now])); } }
const data = new Map();
let storageBlocked=false,writes=0;
const legacy=JSON.stringify({d:20261102,s:98765}),dailyKey='ts3d_show_daily_v3',dailyButton=element();dailyButton.firstChild={nodeType:3,textContent:'Daily'};
data.set('ts3d_daily',legacy);
const previousShort=JSON.stringify({version:1,d:20261102,scores:{'marina:0':99999}});data.set('ts3d_show_daily_v1',previousShort);
const previousLong=JSON.stringify({version:2,d:20261102,scores:{'marina:0':88888}});data.set('ts3d_show_daily_v2',previousLong);
context = vm.createContext({ Date: ClockDate,G:{selectedShow:'marina',selectedVariant:0},Node:{TEXT_NODE:3},
  ui:{dailyBest:element()},$:id=>{assert.equal(id,'dailyBtn');return dailyButton;},localStorage: {
    getItem:key=>{if(storageBlocked)throw new Error('blocked');return data.get(key)??null;},
    setItem:(key,value)=>{if(storageBlocked)throw new Error('blocked');writes++;data.set(key,value);},
  } });
vm.runInContext(section('const savedCount =', 'const savedMedal =')+section('const dailySeed =', '/* ── accessibility')+
  section('function refreshDaily()', 'function enterMenu()'),context);
const runDay = vm.runInContext('dailySeed()', context);
vm.runInContext('saveDaily(100, dailySeed())', context);
assert.deepEqual(JSON.parse(data.get(dailyKey)), {version:3,d:20261102,scores:{'marina:0':100}});
assert.equal(data.get('ts3d_daily'),legacy,'saving a short show cannot rewrite the legacy global Daily key');
clock.now += 2000;
const today={version:3,d:20261103,scores:{'marina:0':300,'marina:2':450,'airshow:1':200}};
data.set(dailyKey,JSON.stringify(today));const writesBeforeMidnightGuard=writes;
context.runDay = runDay;
vm.runInContext('saveDaily(900, runDay)', context);
assert.deepEqual(JSON.parse(data.get(dailyKey)),today);assert.equal(writes,writesBeforeMidnightGuard,'yesterday’s run must not write any current-day record');
vm.runInContext('saveDaily(500, dailySeed())', context);
assert.deepEqual(JSON.parse(data.get(dailyKey)),{...today,scores:{...today.scores,'marina:0':500}});
assert.equal(data.get('ts3d_daily'),legacy);
console.log('PASS a run crossing UTC midnight cannot overwrite the next daily challenge record');
const writesBeforeLowerScore=writes;vm.runInContext('saveDaily(200, dailySeed())',context);
assert.equal(writes,writesBeforeLowerScore,'a lower score cannot overwrite the best for this show/variant');
context.G.selectedShow='airshow';context.G.selectedVariant=1;
vm.runInContext('saveDaily(650);refreshDaily()',context);
assert.equal(JSON.parse(vm.runInContext('JSON.stringify(loadDaily())',context)).s,650);
assert.equal(dailyButton.firstChild.textContent,'Daily AIRSHOW');
assert.equal(JSON.parse(data.get(dailyKey)).scores['marina:0'],500);
assert.equal(JSON.parse(data.get(dailyKey)).scores['marina:2'],450);
assert.equal(data.get('ts3d_daily'),legacy);
console.log('PASS short-show Daily scores stay isolated by route and keep the legacy global key intact');
context.G.selectedShow='marina';context.G.selectedVariant=0;data.set(dailyKey,'{malformed');
vm.runInContext('saveDaily(120);refreshDaily()',context);
assert.deepEqual(JSON.parse(data.get(dailyKey)),{version:3,d:20261103,scores:{'marina:0':120}});
assert.equal(data.get('ts3d_daily'),legacy);
assert.equal(data.get('ts3d_show_daily_v1'),previousShort,'the previous 6/8/10 Daily remains byte-for-byte archived');
assert.equal(data.get('ts3d_show_daily_v2'),previousLong,'the previous 10/14/18 Daily remains byte-for-byte archived');
storageBlocked=true;const blockedSnapshot=[...data];
vm.runInContext('saveDaily(900);refreshDaily()',context);
assert.equal(vm.runInContext('loadDaily()',context),null);assert.deepEqual([...data],blockedSnapshot);
console.log('PASS malformed and unavailable Daily storage remains recoverable without touching legacy data');
console.log('7 controller/daily regression checks passed');
