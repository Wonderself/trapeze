import test from 'node:test';
import assert from 'node:assert/strict';
import {createShowProgramme,SHOW_DEFINITIONS,SHOW_PROGRESS_KEY,SHOW_STYLES} from '../src/show-programme.js';

const memory=()=>{const values=new Map([['ts3d_high','12345'],['ts3d_medals','[2,1,0,0]']]);return{values,getItem:key=>values.get(key)||null,setItem:(key,value)=>values.set(key,value)};};
function play(id,{figures={},rings={},variant=0,storage=null}={}){
  const show=createShowProgramme({storage}),start=show.start({id,variant});
  for(let bar=start.startIndex+1;bar<=start.endIndex;bar++)show.event({type:'catch',flightId:bar,bar,figures:figures[bar]||[],rings:rings[bar]||[],score:(bar-start.startIndex)*100});
  return show;
}

test('three finite shows, nine authored physical variants, defensive snapshots',()=>{
  const show=createShowProgramme({storage:null}),definitions=show.definitions();
  assert.deepEqual(definitions.map(s=>[s.id,s.startIndex,s.endIndex,s.transfers]),[['marina',0,6,6],['airshow',12,20,8],['regatta',26,36,10]]);
  for(const d of definitions){
    assert.equal(d.variants.length,3);assert.equal(d.objectives.length,3);
    assert.equal(new Set(d.variants.map(v=>JSON.stringify(v.route))).size,3);
    for(const v of d.variants){
      for(const bar of v.route.ringLaunches)assert(bar>=d.startIndex&&bar<d.endIndex);
      for(const bar of v.route.movingTargets)assert(bar>d.startIndex&&bar<=d.endIndex);
      for(const [bar,height]of Object.entries(v.route.heightOffsets)){assert(+bar>=d.startIndex&&+bar<=d.endIndex);assert(Math.abs(height)<=.18);}
    }
  }
  definitions[0].variants[0].route.ringLaunches.push(999);assert.deepEqual(show.start().route.ringLaunches,[3]);
  assert(Object.isFrozen(SHOW_DEFINITIONS[0].variants[0].route));
});

test('Marina finish and banked annexes award exactly one to three stars',()=>{
  assert.equal(play('marina').result().stars,1);
  assert.equal(play('marina',{figures:{2:['tuck']}}).result().stars,2);
  const show=play('marina',{figures:{2:['layout']},rings:{4:['ring-3']}});
  assert.equal(show.result().stars,3);assert.equal(show.result().medal,'gold');
  assert(show.snapshot().objectives.every(o=>o.done));assert.equal(show.snapshot().progress.current,6);
  const once=show.result();show.event({type:'catch',flightId:88,bar:6,figures:['twist'],rings:['other'],score:99999});assert.deepEqual(show.result(),once,'completed result changed later');
});

test('Airshow requires two different styles in the same landed flight',()=>{
  const split=play('airshow',{figures:{13:['tuck'],14:['layout']}});
  assert.equal(split.snapshot().styles.length,2);assert.equal(split.result().stars,2);assert.equal(split.snapshot().comboStyles,1);
  const repeated=play('airshow',{figures:{13:['tuck','tuck']}});
  assert.equal(repeated.snapshot().comboStyles,1);assert.equal(repeated.result().stars,1);
  const linked=play('airshow',{figures:{18:['layout','twist']}});
  assert.equal(linked.result().stars,3);assert.equal(linked.snapshot().comboStyles,2);
});

test('pending midair work, failed flights and duplicate catches cannot credit goals',()=>{
  const show=createShowProgramme({storage:null});show.start();
  const initial=show.snapshot();show.event({type:'air',flightId:1,figures:['tuck'],rings:['x'],score:999});assert.deepEqual(show.snapshot(),initial);
  show.event({type:'fall',flightId:1,score:0});show.event({type:'catch',flightId:1,bar:1,figures:['tuck'],rings:['x'],score:100});
  assert.equal(show.snapshot().figuresLanded,0);assert.equal(show.snapshot().ringsBanked,0);assert.equal(show.snapshot().score,0);
  show.event({type:'catch',flightId:2,bar:1,figures:['tuck'],rings:['x'],score:100});
  const once=show.snapshot();show.event({type:'catch',flightId:2,bar:1,figures:['layout'],rings:['y'],score:1000});assert.deepEqual(show.snapshot(),once);
  show.event({type:'catch',flightId:3,bar:2,figures:['not-a-figure'],rings:['x','x'],score:200});
  assert.equal(show.snapshot().figuresLanded,1);assert.equal(show.snapshot().ringsBanked,1);
  show.event({type:'end',score:200});assert.equal(show.result().stars,0);assert.equal(show.result().finished,false);
});

test('Regatta banks three styles and two distinct rings at real catches',()=>{
  const show=play('regatta',{figures:{27:['tuck'],28:['layout'],30:['twist']},rings:{28:['a'],34:['b']}});
  assert.equal(show.result().stars,3);assert.equal(show.result().ringsBanked,2);assert.deepEqual(show.result().styles,['tuck','layout','twist']);
  assert.equal(play('regatta',{figures:{27:['tuck','layout','twist']},rings:{28:['a'],34:['a']}}).result().stars,2);
});

test('any three of six landed styles satisfy Regatta without requiring the original set',()=>{
  assert.deepEqual(SHOW_STYLES,['tuck','layout','twist','pike','star','corkscrew']);
  assert(Object.isFrozen(SHOW_STYLES));
  for(let a=0;a<4;a++)for(let b=a+1;b<5;b++)for(let c=b+1;c<6;c++){
    const styles=[SHOW_STYLES[a],SHOW_STYLES[b],SHOW_STYLES[c]];
    const show=play('regatta',{figures:{27:styles},rings:{28:['a'],34:['b']}});
    assert.equal(show.result().stars,3,styles.join('+'));
    assert.deepEqual(show.result().styles,styles);
    assert.deepEqual(show.result().objectives[1],{id:'styles',label:'Land 3 styles',target:3,current:3,done:true});
  }
});

test('new figures bank combos once, survive reload, and receive no credit after a fall',()=>{
  const storage=memory(),show=createShowProgramme({storage});show.start('airshow');
  show.event({type:'fall',flightId:1});show.event({type:'catch',flightId:1,bar:13,figures:['pike','star','corkscrew'],score:999});
  assert.deepEqual(show.snapshot().styles,[]);assert.equal(show.snapshot().score,0);
  show.event({type:'catch',flightId:2,bar:13,figures:['corkscrew','star','unknown','star'],score:100});
  const bank=show.snapshot();show.event({type:'catch',flightId:2,bar:14,figures:['pike'],score:999});
  assert.deepEqual(show.snapshot(),bank);assert.equal(bank.comboStyles,2);assert.deepEqual(bank.styles,['star','corkscrew']);
  show.event({type:'catch',flightId:3,bar:20,score:200});assert.equal(show.result().stars,3);
  const reloaded=createShowProgramme({storage});assert.equal(reloaded.progress().shows.find(s=>s.id==='airshow').stars,3);
  assert.equal(storage.values.get('ts3d_high'),'12345');assert.equal(storage.values.get('ts3d_medals'),'[2,1,0,0]');
});

test('Retry preserves the exact route; Next cycles programmes then the variant',()=>{
  const show=play('regatta',{variant:1});
  assert.deepEqual(show.result().retry,{id:'regatta',variant:1});assert.deepEqual(show.result().next,{id:'marina',variant:2});
  const route=show.snapshot().route,selection=show.result().retry;assert.deepEqual(show.start(selection).route,route);
  assert.deepEqual(play('marina',{variant:2}).result().next,{id:'airshow',variant:2});
  assert.deepEqual(play('airshow',{variant:2}).result().next,{id:'regatta',variant:2});
  assert.deepEqual(play('regatta',{variant:2}).result().next,{id:'marina',variant:0});
});

test('progress survives reload, keeps best medal/score, and leaves legacy saves intact',()=>{
  const storage=memory();play('marina',{storage,figures:{2:['tuck']},rings:{4:['ring']}});
  const loaded=createShowProgramme({storage});assert.equal(loaded.progress().shows[0].stars,3);assert.equal(loaded.progress().shows[0].bestScore,600);
  loaded.start({id:'marina',variant:1});loaded.event({type:'catch',flightId:1,bar:6,score:1200});
  assert.equal(loaded.progress().shows[0].stars,3);assert.equal(loaded.progress().shows[0].bestScore,1200);
  assert.equal(storage.values.get('ts3d_high'),'12345');assert.equal(storage.values.get('ts3d_medals'),'[2,1,0,0]');
  assert.deepEqual([...storage.values.keys()].sort(),[SHOW_PROGRESS_KEY,'ts3d_high','ts3d_medals'].sort());
  const detached=loaded.progress();detached.shows[0].variants[0].stars=0;assert.equal(loaded.progress().shows[0].stars,3);
});

test('corrupt or unavailable persistence cannot block a show',()=>{
  for(const storage of [{getItem(){throw new Error('blocked')},setItem(){throw new Error('blocked')}},{getItem(){return '{not json'},setItem(){}}]){
    const show=createShowProgramme({storage});assert.equal(show.start(null).id,'marina');show.event({type:'catch',flightId:1,bar:6,score:100});assert.equal(show.result().stars,1);
  }
});
