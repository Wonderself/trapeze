// Focused regressions for production controller polling and UTC daily records.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const source = readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
const section = (start, end) => {
  const from = source.indexOf(start), to = source.indexOf(end, from);
  assert.ok(from >= 0 && to > from, `source section: ${start}`);
  return source.slice(from, to);
};
const element = () => ({ textContent: '', style: {}, classList: { add() {}, remove() {} }, setAttribute() {}, focus() {} });
function disconnect(sources) {
  const context = vm.createContext({
    navigator: { getGamepads: () => [] },
    G: { mode: 'playing', attract: false, state: 'swing', holding: true, armed: true, jumpQueued: true,primaryCharging:true },
    heldInputs: new Set(sources), activePointerId: null, pointerOrigin: null, spaceControlHeld: false,
    gpPrevA: true, gpActive: true, updateGpBadge() {},
    ui: { pauseTitle: element(), pause: element(), pauseBtn: element(), timingCue: element() },
    tapBtn: element(), flipBtn: element(), $: () => element(),
  });
  vm.runInContext(section('function clearHeldInputs()', '/* ══════════════ MENU PODIUM') +
    section('function pauseGame(', 'function resumeGame(') +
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
console.log('PASS unplugging the sole grip device pauses without releasing the bar');
for (const other of ['space', 'pointer']) {
  context = disconnect(['gamepad', other]);
  assert.equal(context.G.mode, 'playing');
  assert.equal(context.G.holding, true);
  assert.equal(context.G.primaryCharging,true,'another held device retains ownership of the unfinished charge');
  assert.deepEqual([...context.heldInputs], [other]);
}
console.log('PASS another held device retains grip when the gamepad disappears');

const clock = { now: Date.parse('2026-11-02T23:59:59Z') };
class ClockDate extends Date { constructor(...args) { super(...(args.length ? args : [clock.now])); } }
const data = new Map();
let storageBlocked=false,writes=0;
const legacy=JSON.stringify({d:20261102,s:98765}),dailyKey='ts3d_show_daily_v1',dailyButton=element();dailyButton.firstChild={nodeType:3,textContent:'Daily'};
data.set('ts3d_daily',legacy);
context = vm.createContext({ Date: ClockDate,G:{selectedShow:'marina',selectedVariant:0},Node:{TEXT_NODE:3},
  ui:{dailyBest:element()},$:id=>{assert.equal(id,'dailyBtn');return dailyButton;},localStorage: {
    getItem:key=>{if(storageBlocked)throw new Error('blocked');return data.get(key)??null;},
    setItem:(key,value)=>{if(storageBlocked)throw new Error('blocked');writes++;data.set(key,value);},
  } });
vm.runInContext(section('const savedCount =', 'const savedMedal =')+section('const dailySeed =', '/* ── accessibility')+
  section('function refreshDaily()', 'function enterMenu()'),context);
const runDay = vm.runInContext('dailySeed()', context);
vm.runInContext('saveDaily(100, dailySeed())', context);
assert.deepEqual(JSON.parse(data.get(dailyKey)), {version:1,d:20261102,scores:{'marina:0':100}});
assert.equal(data.get('ts3d_daily'),legacy,'saving a short show cannot rewrite the legacy global Daily key');
clock.now += 2000;
const today={version:1,d:20261103,scores:{'marina:0':300,'marina:2':450,'airshow:1':200}};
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
assert.deepEqual(JSON.parse(data.get(dailyKey)),{version:1,d:20261103,scores:{'marina:0':120}});
assert.equal(data.get('ts3d_daily'),legacy);
storageBlocked=true;const blockedSnapshot=[...data];
vm.runInContext('saveDaily(900);refreshDaily()',context);
assert.equal(vm.runInContext('loadDaily()',context),null);assert.deepEqual([...data],blockedSnapshot);
console.log('PASS malformed and unavailable Daily storage remains recoverable without touching legacy data');
console.log('5 controller/daily regression checks passed');
