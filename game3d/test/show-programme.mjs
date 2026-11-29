import test from 'node:test';
import assert from 'node:assert/strict';
import {createShowProgramme,SHOW_DEFINITIONS,SHOW_PROGRESS_KEY,PREVIOUS_SHOW_PROGRESS_KEY,SHOW_STYLES} from '../src/show-programme.js';

const memory=()=>{const values=new Map([['ts3d_high','12345'],['ts3d_medals','[2,1,0,0]']]);return{values,getItem:key=>values.get(key)||null,setItem:(key,value)=>values.set(key,value)};};
function play(id,{figures={},rings={},variant=0,storage=null}={}){
  const show=createShowProgramme({storage}),start=show.start({id,variant});
  for(let bar=start.startIndex+1;bar<=start.endIndex;bar++)show.event({type:'catch',flightId:bar,bar,figures:figures[bar]||[],rings:rings[bar]||[],score:(bar-start.startIndex)*100});
  return show;
}
const oldRecords=()=>({version:1,shows:Object.fromEntries(['marina','airshow','regatta'].map((id,index)=>[id,{variants:Array.from({length:3},(_,variant)=>({stars:variant===0?3-index:0,score:variant===0?9000-index*1000:0,goals:variant===0?[true,true,true]:[false,false,false]}))}]))});

test('three longer finite shows and nine authored routes keep all 48 bars in bounds',()=>{
  const show=createShowProgramme({storage:null}),definitions=show.definitions();
  assert.deepEqual(definitions.map(s=>[s.id,s.startIndex,s.endIndex,s.transfers]),[['marina',0,10,10],['airshow',12,26,14],['regatta',28,46,18]]);
  for(const [index,d]of definitions.entries()){
    assert(d.endIndex<48);if(index)assert(definitions[index-1].endIndex<d.startIndex);
    assert.equal(d.variants.length,3);assert.equal(d.objectives.length,3);
    assert.equal(new Set(d.variants.map(v=>JSON.stringify(v.route))).size,3);
    for(const v of d.variants){
      assert(v.route.ringLaunches.length>=(index===2?3:2));assert(v.route.movingTargets.length>=index+2);
      for(const bar of v.route.ringLaunches){assert(bar>=d.startIndex&&bar<d.endIndex);assert(!v.route.movingTargets.includes(bar+1),'a ring aims at a moving receiver');}
      for(const bar of v.route.movingTargets)assert(bar>d.startIndex&&bar<=d.endIndex);
      for(const [bar,height]of Object.entries(v.route.heightOffsets)){assert(+bar>=d.startIndex&&+bar<=d.endIndex);assert(Math.abs(height)<=.18);}
    }
  }
  definitions[0].variants[0].route.ringLaunches.push(999);assert.deepEqual(show.start().route.ringLaunches,[3,7]);
  assert(Object.isFrozen(SHOW_DEFINITIONS[0].variants[0].route));
});

test('Marina can finish for one star and rewards two styles and two banked rings',()=>{
  assert.equal(play('marina').result().stars,1);
  assert.equal(play('marina',{figures:{2:['tuck'],5:['layout']}}).result().stars,2);
  assert.equal(play('marina',{figures:{2:['tuck']},rings:{4:['a']}}).result().stars,1);
  const show=play('marina',{figures:{2:['layout'],5:['pike']},rings:{4:['a'],8:['b']}});
  assert.equal(show.result().stars,3);assert.equal(show.result().medal,'gold');assert(show.snapshot().objectives.every(o=>o.done));assert.equal(show.snapshot().progress.current,10);
  const once=show.result();show.event({type:'catch',flightId:88,bar:10,figures:['twist'],rings:['other'],score:99999});assert.deepEqual(show.result(),once,'completed result changed later');
});

test('Airshow requires three styles plus two separate actually landed two-style chains',()=>{
  const split=play('airshow',{figures:{13:['tuck'],14:['layout'],16:['twist']}});
  assert.equal(split.result().stars,2);assert.equal(split.snapshot().linkedFlights,0);
  const one=play('airshow',{figures:{13:['tuck','layout','twist']}});
  assert.equal(one.result().stars,2);assert.equal(one.snapshot().linkedFlights,1);
  const repeated=play('airshow',{figures:{13:['tuck','tuck'],15:['tuck','tuck']}});
  assert.equal(repeated.snapshot().linkedFlights,0);assert.equal(repeated.result().stars,1);
  const linked=play('airshow',{figures:{13:['layout','twist'],19:['pike','twist']}});
  assert.equal(linked.result().stars,3);assert.equal(linked.snapshot().linkedFlights,2);assert.equal(linked.snapshot().comboStyles,2);
});

test('midair work, failed flights and duplicate catches cannot credit linked goals or points',()=>{
  const show=createShowProgramme({storage:null});show.start('airshow');
  const initial=show.snapshot();show.event({type:'air',flightId:1,figures:['tuck','star'],rings:['x'],score:999});assert.deepEqual(show.snapshot(),initial);
  show.event({type:'fall',flightId:1,score:0});show.event({type:'catch',flightId:1,bar:13,figures:['tuck','star'],rings:['x'],score:100});
  assert.equal(show.snapshot().figuresLanded,0);assert.equal(show.snapshot().linkedFlights,0);assert.equal(show.snapshot().ringsBanked,0);assert.equal(show.snapshot().score,0);
  show.event({type:'catch',flightId:2,bar:13,figures:['tuck','star'],rings:['x'],score:100});
  const once=show.snapshot();show.event({type:'catch',flightId:2,bar:14,figures:['layout','pike'],rings:['y'],score:1000});assert.deepEqual(show.snapshot(),once);
  show.event({type:'catch',flightId:3,bar:14,figures:['not-a-figure'],rings:['x','x'],score:200});
  assert.equal(show.snapshot().figuresLanded,2);assert.equal(show.snapshot().linkedFlights,1);assert.equal(show.snapshot().ringsBanked,1);
  show.event({type:'end',score:200});assert.equal(show.result().stars,0);assert.equal(show.result().finished,false);
});

test('Regatta rewards four different styles and three distinct rings',()=>{
  const show=play('regatta',{figures:{29:['tuck'],31:['layout'],33:['twist'],40:['star']},rings:{30:['a'],36:['b'],44:['c']}});
  assert.equal(show.result().stars,3);assert.equal(show.result().ringsBanked,3);assert.deepEqual(show.result().styles,['tuck','layout','twist','star']);
  assert.equal(play('regatta',{figures:{29:['tuck','layout','twist']},rings:{30:['a'],36:['b'],44:['c']}}).result().stars,2);
  assert.equal(play('regatta',{figures:{29:['tuck','layout','twist','star']},rings:{30:['a'],36:['a'],44:['b']}}).result().stars,2);
});

test('any four of six landed styles satisfy the longer Regatta',()=>{
  assert.deepEqual(SHOW_STYLES,['tuck','layout','twist','pike','star','corkscrew']);assert(Object.isFrozen(SHOW_STYLES));
  for(let a=0;a<3;a++)for(let b=a+1;b<4;b++)for(let c=b+1;c<5;c++)for(let d=c+1;d<6;d++){
    const styles=[SHOW_STYLES[a],SHOW_STYLES[b],SHOW_STYLES[c],SHOW_STYLES[d]],figures=Object.fromEntries(styles.map((style,index)=>[29+index,[style]]));
    const show=play('regatta',{figures,rings:{30:['a'],36:['b'],44:['c']}});
    assert.equal(show.result().stars,3,styles.join('+'));assert.deepEqual(show.result().styles,styles);
    assert.deepEqual(show.result().objectives[1],{id:'styles',label:'Land 4 styles',target:4,current:4,done:true});
  }
});

test('six-style chains bank once, survive reload, and receive no credit after a fall',()=>{
  const storage=memory(),show=createShowProgramme({storage});show.start('airshow');
  show.event({type:'fall',flightId:1});show.event({type:'catch',flightId:1,bar:13,figures:['pike','star','corkscrew'],score:999});assert.deepEqual(show.snapshot().styles,[]);
  show.event({type:'catch',flightId:2,bar:13,figures:['corkscrew','star','unknown','star'],score:100});
  const bank=show.snapshot();show.event({type:'catch',flightId:2,bar:14,figures:['pike'],score:999});assert.deepEqual(show.snapshot(),bank);
  show.event({type:'catch',flightId:3,bar:14,figures:['pike','star'],score:200});
  show.event({type:'catch',flightId:4,bar:26,score:300});assert.equal(show.result().stars,3);assert.equal(show.result().linkedFlights,2);
  assert.equal(createShowProgramme({storage}).progress().shows.find(s=>s.id==='airshow').stars,3);
  assert.equal(storage.values.get('ts3d_high'),'12345');assert.equal(storage.values.get('ts3d_medals'),'[2,1,0,0]');
});

test('Retry preserves the exact longer route; Next cycles programmes then the variant',()=>{
  const show=play('regatta',{variant:1});assert.deepEqual(show.result().retry,{id:'regatta',variant:1});assert.deepEqual(show.result().next,{id:'marina',variant:2});
  const route=show.snapshot().route;assert.deepEqual(show.start(show.result().retry).route,route);
  assert.deepEqual(play('marina',{variant:2}).result().next,{id:'airshow',variant:2});assert.deepEqual(play('airshow',{variant:2}).result().next,{id:'regatta',variant:2});assert.deepEqual(play('regatta',{variant:2}).result().next,{id:'marina',variant:0});
});

test('long-show records survive reload and keep the best medal and score',()=>{
  const storage=memory();play('marina',{storage,figures:{2:['tuck'],5:['layout']},rings:{4:['a'],8:['b']}});
  const loaded=createShowProgramme({storage});assert.equal(loaded.progress().version,2);assert.equal(loaded.progress().shows[0].stars,3);assert.equal(loaded.progress().shows[0].bestScore,1000);
  loaded.start({id:'marina',variant:1});loaded.event({type:'catch',flightId:1,bar:10,score:1200});assert.equal(loaded.progress().shows[0].stars,3);assert.equal(loaded.progress().shows[0].bestScore,1200);
  assert.equal(storage.values.get('ts3d_high'),'12345');assert.equal(storage.values.get('ts3d_medals'),'[2,1,0,0]');
  assert.deepEqual([...storage.values.keys()].sort(),[SHOW_PROGRESS_KEY,'ts3d_high','ts3d_medals'].sort());
  const detached=loaded.progress();detached.shows[0].variants[0].stars=0;assert.equal(loaded.progress().shows[0].stars,3);
});

test('previous 6/8/10-show medals remain an immutable archive, never a false long-show gold',()=>{
  const storage=memory(),raw=JSON.stringify(oldRecords());storage.values.set(PREVIOUS_SHOW_PROGRESS_KEY,raw);
  const show=createShowProgramme({storage}),before=show.progress();assert.equal(before.totalStars,0);assert.equal(before.previous.hasRecords,true);
  assert.deepEqual(before.previous.shows.map(s=>[s.transfers,s.stars,s.bestScore]),[[6,3,9000],[8,2,8000],[10,1,7000]]);
  show.start('marina');show.event({type:'catch',flightId:1,bar:10,score:100});
  assert.equal(show.progress().shows[0].stars,1);assert.equal(show.progress().shows[0].bestScore,100);assert.equal(storage.values.get(PREVIOUS_SHOW_PROGRESS_KEY),raw);
  const loaded=createShowProgramme({storage});assert.deepEqual(loaded.progress().previous,before.previous);assert.equal(loaded.progress().shows[0].stars,1);
  const detached=loaded.progress();detached.previous.shows[0].variants[0].stars=0;assert.equal(loaded.progress().previous.shows[0].stars,3);
});

test('archive sanitisation cannot import malformed records or alias current records',()=>{
  const storage=memory(),old=oldRecords();old.shows.marina.variants[0]={stars:99,score:-1,goals:[true,'yes',1]};old.shows.airshow.variants[0]={stars:'2',score:1e99};
  storage.values.set(PREVIOUS_SHOW_PROGRESS_KEY,JSON.stringify(old));storage.values.set(SHOW_PROGRESS_KEY,JSON.stringify({version:1,shows:old.shows}));
  const p=createShowProgramme({storage}).progress();assert.equal(p.totalStars,0);assert.equal(p.previous.shows[0].stars,3);assert.equal(p.previous.shows[0].bestScore,0);assert.deepEqual(p.previous.shows[0].variants[0].objectives,[true,false,false]);assert.equal(p.previous.shows[1].bestScore,1_000_000_000);
});

test('corrupt or unavailable persistence cannot block a longer show',()=>{
  for(const storage of [{getItem(){throw new Error('blocked')},setItem(){throw new Error('blocked')}},{getItem(){return '{not json'},setItem(){}}]){
    const show=createShowProgramme({storage});assert.equal(show.start(null).id,'marina');show.event({type:'catch',flightId:1,bar:10,score:100});assert.equal(show.result().stars,1);assert.equal(show.progress().previous.hasRecords,false);
  }
});
