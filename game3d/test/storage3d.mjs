// Runs the production persistence readers and menu rendering without WebGL.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const source = readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
const section = (start, end) => {
  const from = source.indexOf(start);
  const to = source.indexOf(end, from);
  assert.ok(from >= 0 && to > from, `source section: ${start}`);
  return source.slice(from, to);
};
const readers = section('/* ── persistence', 'let REC = loadRec();') +
  section('const dailySeed =', 'function saveDaily(') +
  section('function loadBoard()', 'let BOARD = loadBoard();');
const rendering = section('const NAME_MAX = 20;', '/* ── world leaderboard state') +
  section('function refreshBest()', 'function refreshMute()') +
  section('function renderBoard(', 'function refreshBoard()') +
  section('function refreshDaily()', 'function enterMenu()');
const flowSetting=section('function refreshAutoOpen()', "$('autoOpenBtn')?.addEventListener");
const element = () => ({ innerHTML: '', textContent: '', attributes: {}, firstChild: { nodeType: 3, textContent: 'Daily' },
  setAttribute(name,value) { this.attributes[name]=value; }, classList: { add() {}, remove() {} }, querySelectorAll: () => [] });
const seed=20261129,now=Date.parse('2026-11-29T12:00:00Z'),dailyKey='ts3d_show_daily_v3';
class FixtureDate extends Date { constructor(...args) { super(...(args.length?args:[now])); } }
const daily=(scores={'marina:0':700},day=seed)=>JSON.stringify({version:3,d:day,scores});
function read(data = {}, blocked = false, selection={selectedShow:'marina',selectedVariant:0},setFlow=undefined) {
  const values={...data},button=element(),flowButton=element();
  const context = vm.createContext({
    Date:FixtureDate,G:{mode:'menu',...selection},AIR:{},Node:{TEXT_NODE:3},$:id=>{if(id==='autoOpenBtn')return flowButton;assert.equal(id,'dailyBtn');return button;},
    localStorage: { getItem(key) { if (blocked) throw new Error('blocked'); return values[key] ?? null; },
      setItem(key,value) { if(blocked)throw new Error('blocked');values[key]=String(value); } },
    ui: { best: element(), dailyBest: element() },
    WORLD_ICON: ['C', 'J', 'B', 'S'], MEDAL_ICON: ['.', 'B', 'S', 'G', 'D'],
    netConfigured: () => false,
    renderShowHUD(){},showUI:{menu(){}},PROGRAMME:{definitions:()=>[],progress:()=>({})},
  });
  vm.runInContext(readers + '\nlet REC = loadRec(); let BOARD = loadBoard();\n' + rendering+flowSetting, context);
  vm.runInContext(setFlow===undefined?'refreshAutoOpen();':`setAutoOpen(${!!setFlow});`,context);
  vm.runInContext('refreshBest(); renderBoard(ui.best, -1); refreshDaily();', context);
  return {...JSON.parse(vm.runInContext('JSON.stringify({ rec: REC, board: BOARD, daily: loadDaily(), html: ui.best.innerHTML })', context)),
    storage:values,dailyLabel:button.firstChild.textContent,dailyAria:button.attributes['aria-label'],flowPressed:flowButton.attributes['aria-pressed']};
}
let passed = 0;
const check = (name, fn) => { fn(); passed++; console.log(`PASS ${name}`); };
check('valid records and legacy initials survive unchanged', () => {
  const board = [{ i: 'ACE', s: 1250, m: 3, l: 1 }, { i: 'SUPER CHAMPION', s: 500, m: 1, l: 0 }];
  const legacy=JSON.stringify({d:seed,s:9900});
  const result = read({ ts3d_high: '1250', ts3d_combo: '12', ts3d_medals: '[1,2,3,4]', ts3d_mute: '1', ts3d_reducefx: '1', ts3d_board: JSON.stringify(board), ts3d_daily:legacy,[dailyKey]:daily() });
  assert.deepEqual(result.rec, { high: 1250, combo: 12, medals: [1,2,3,4], mute: true, reduceFx: true,autoOpen:true });
  assert.deepEqual(result.board, board);
  assert.deepEqual(result.daily, { d: seed, s: 700 });
  assert.equal(result.storage.ts3d_daily,legacy,'the old global Daily record must remain byte-for-byte intact');
  assert.equal(result.dailyLabel,'Daily MARINA');assert.equal(result.dailyAria,'Daily MARINA — best 700');
});
check('null and object medal saves cannot crash the menu', () => {
  for (const medals of ['null', '{}', '"bad"']) assert.deepEqual(read({ ts3d_high: '10', ts3d_medals: medals }).rec.medals, [0,0,0,0]);
});
check('partial medals retain valid worlds and reject invalid tiers', () => {
  assert.deepEqual(read({ ts3d_medals: '[3,null,-1,99,4]' }).rec.medals, [3,0,0,0]);
});
check('malformed leaderboard rows do not discard valid saved scores', () => {
  const good = { i: 'ACE', s: 1250, m: 3, l: 1 };
  assert.deepEqual(read({ ts3d_board: JSON.stringify([null, {}, {i:'BAD'}, {i:'BAD',s:'12'}, good]) }).board, [good]);
});
check('valid score survives missing optional medal and lap fields', () => {
  assert.deepEqual(read({ ts3d_board: '[{"i":"ACE","s":1250}]' }).board, [{ i: 'ACE', s: 1250, m: 0, l: 0 }]);
});
check('saved leaderboard remains capped at ten entries', () => {
  const rows = Array.from({ length: 12 }, (_, i) => ({ i: 'ACE', s: 1200-i, m: 0, l: 0 }));
  assert.deepEqual(read({ ts3d_board: JSON.stringify(rows) }).board, rows.slice(0, 10));
});
check('nonfinite or negative numeric records use safe defaults', () => {
  const rec = read({ ts3d_high: 'Infinity', ts3d_combo: '-1' }).rec;
  assert.equal(rec.high, 0); assert.equal(rec.combo, 0);
});
check('daily record without a usable score cannot crash the menu', () => {
  for (const s of [undefined, null, 'oops', -1, Infinity, NaN, {}, []]) assert.equal(read({[dailyKey]:daily({'marina:0':s})}).daily,null);
});
check('saved names are rendered as bounded plain text', () => {
  const result = read({ ts3d_board: JSON.stringify([{i: '<img src=x onerror=alert(1)>', s: 10}, {i: 'A'.repeat(500), s: 5}]) });
  assert.ok(!result.html.includes('<img'));
  assert.ok(!result.html.includes('A'.repeat(21)));
  assert.ok(result.html.includes('A'.repeat(20)));
});
check('expired daily records are ignored', () => assert.equal(read({[dailyKey]:daily({'marina:0':500},20000101)}).daily,null));
check('invalid JSON and unavailable storage remain playable', () => {
  for (const result of [read({ ts3d_medals: '{', ts3d_board: '{', [dailyKey]: '{' }), read({}, true)]) {
    assert.deepEqual(result.rec.medals, [0,0,0,0]); assert.deepEqual(result.board, []); assert.equal(result.daily, null);
  }
});
check('Daily records and their menu label follow the selected show and variant',()=>{
  const data={[dailyKey]:daily({'marina:0':700,'marina:1':900,'airshow:0':1200})};
  assert.equal(read(data).daily.s,700);
  assert.equal(read(data,false,{selectedShow:'marina',selectedVariant:1}).daily.s,900);
  const airshow=read(data,false,{selectedShow:'airshow',selectedVariant:0});
  assert.equal(airshow.daily.s,1200);assert.equal(airshow.dailyLabel,'Daily AIRSHOW');assert.equal(airshow.dailyAria,'Daily AIRSHOW — best 1,200');
  assert.equal(read(data,false,{selectedShow:'regatta',selectedVariant:0}).daily,null);
});
check('legacy global Daily is preserved and cannot become a short-show record',()=>{
  const legacy=JSON.stringify({d:seed,s:99999}),result=read({ts3d_daily:legacy});
  assert.equal(result.daily,null);assert.equal(result.storage.ts3d_daily,legacy);assert.equal(result.dailyAria,'Daily MARINA');
});
check('both previous Daily generations stay archived beside doubled shows',()=>{
  const v1=JSON.stringify({version:1,d:seed,scores:{'marina:0':999999}}),v2=JSON.stringify({version:2,d:seed,scores:{'marina:0':888888}}),result=read({ts3d_show_daily_v1:v1,ts3d_show_daily_v2:v2});
  assert.equal(result.daily,null);assert.equal(result.storage.ts3d_show_daily_v1,v1);assert.equal(result.storage.ts3d_show_daily_v2,v2);assert.equal(result.dailyAria,'Daily MARINA');
});
check('malformed Daily containers use a safe empty record',()=>{
  for(const value of [null,[],true,1,'bad',{d:seed,scores:null},{d:seed,scores:[]},{d:String(seed),scores:{'marina:0':700}}]){
    assert.equal(read({[dailyKey]:JSON.stringify(value)}).daily,null);
  }
});
check('Flow defaults on, manual setting reloads and only its own key is written',()=>{
  assert.equal(read().rec.autoOpen,true);assert.equal(read().flowPressed,'true');
  const original={ts3d_high:'12345',ts3d_combo:'12',ts3d_medals:'[3,2,1,0]',ts3d_board:'[]',ts3d_daily:'legacy bytes',ts3d_show_daily_v1:daily(),ts3d_show_progress_v1:'progress bytes',ts3d_show_daily_v2:'v2 Daily bytes',ts3d_show_progress_v2:'v2 progress bytes'};
  const off=read(original,false,undefined,false);assert.equal(off.rec.autoOpen,false);assert.equal(off.flowPressed,'false');
  assert.deepEqual(off.storage,{...original,ts3d_autoopen:'0'},'the setting cannot rewrite records or show progress');
  assert.equal(read(off.storage).rec.autoOpen,false);
  const on=read(off.storage,false,undefined,true);assert.equal(on.flowPressed,'true');assert.deepEqual(on.storage,{...original,ts3d_autoopen:'1'});
  assert.equal(read(original,true).rec.autoOpen,true,'blocked storage keeps the easy default');
});
console.log(`${passed} storage/menu checks passed`);
