import test from 'node:test';
import assert from 'node:assert/strict';
import {createShowProgramme,SHOW_DEFINITIONS,SHOW_PROGRESS_KEY,PREVIOUS_SHOW_PROGRESS_KEY,PRIOR_SHOW_PROGRESS_KEY,SHOW_STYLES} from '../src/show-programme.js';
import {createCourse,BAR_COUNT,BARS_PER_WORLD,courseGapScale,ADDITIONAL_GAP_SCALE_START,ADDITIONAL_GAP_SCALE_END} from '../src/course.js';

const memory=()=>{const values=new Map([['ts3d_high','12345'],['ts3d_medals','[2,1,0,0]']]);return{values,getItem:key=>values.get(key)||null,setItem:(key,value)=>values.set(key,value)};};
function play(id,{figures={},rings={},variant=0,storage=null}={}){
  const show=createShowProgramme({storage}),start=show.start({id,variant});
  for(let bar=start.startIndex+1;bar<=start.endIndex;bar++)show.event({type:'catch',flightId:bar,bar,figures:figures[bar]||[],rings:rings[bar]||[],score:(bar-start.startIndex)*100});
  return show;
}
const oldRecords=()=>({version:1,shows:Object.fromEntries(['marina','airshow','regatta'].map((id,index)=>[id,{variants:Array.from({length:3},(_,variant)=>({stars:variant===0?3-index:0,score:variant===0?9000-index*1000:0,goals:variant===0?[true,true,true]:[false,false,false]}))}]))});

test('three longer finite shows and nine authored routes keep all 96 bars in bounds',()=>{
  const show=createShowProgramme({storage:null}),definitions=show.definitions();
  assert.deepEqual(definitions.map(s=>[s.id,s.startIndex,s.endIndex,s.transfers]),[['marina',0,20,20],['airshow',24,52,28],['regatta',56,92,36]]);
  for(const [index,d]of definitions.entries()){
    assert(d.endIndex<96);if(index)assert(definitions[index-1].endIndex<d.startIndex);
    assert.equal(d.variants.length,3);assert.equal(d.objectives.length,3);
    assert.equal(new Set(d.variants.map(v=>JSON.stringify(v.route))).size,3);
    for(const v of d.variants){
      assert(v.route.ringLaunches.length>=(index===2?3:2));assert(v.route.movingTargets.length>=index+2);
      const course=createCourse(undefined,v.route);
      for(const bar of v.route.ringLaunches){assert(bar>=d.startIndex&&bar<d.endIndex);assert(!v.route.movingTargets.includes(bar+1),'a ring aims at a moving receiver');}
      for(const bar of v.route.ringLaunches)assert.equal(course[bar+1].mv,0,'a ring aims at an implicit moving receiver');
      for(const bar of v.route.movingTargets)assert(bar>d.startIndex&&bar<=d.endIndex);
      for(const [bar,height]of Object.entries(v.route.heightOffsets)){assert(+bar>=d.startIndex&&+bar<=d.endIndex);assert(Math.abs(height)<=.18);}
    }
  }
  definitions[0].variants[0].route.ringLaunches.push(999);assert.deepEqual(show.start().route.ringLaunches,[3,13,18]);
  assert(Object.isFrozen(SHOW_DEFINITIONS[0].variants[0].route));
});

test('96-bar coast adds physical distance and different deterministic encounter phrases',()=>{
  const bars=createCourse(),daily=createCourse(20270101),gaps=bars.slice(1).map((bar,index)=>bar.x-bars[index].x);
  assert.equal(BAR_COUNT,96);assert.equal(BARS_PER_WORLD,24);assert.equal(bars.length,96);
  assert(Math.abs(bars.at(-1).x-566.8776985299646)<1e-8);assert(Math.min(...gaps)>4.93&&Math.max(...gaps)<7.69);
  assert.equal(ADDITIONAL_GAP_SCALE_START,1.18);assert.equal(ADDITIONAL_GAP_SCALE_END,1.20);
  assert.equal(courseGapScale(1),1.20*1.18);assert.equal(courseGapScale(95),1.30*1.20);
  assert.deepEqual(daily.map(bar=>bar.x),bars.map(bar=>bar.x),'Daily may not move the coastline');
  const patterns=Array.from({length:4},(_,world)=>bars.slice(world*24,(world+1)*24).map(bar=>bar.encounter.type));
  assert.equal(new Set(patterns.map(pattern=>pattern.join(','))).size,4,'districts repeat the same encounters');
  for(const pattern of patterns){assert.notDeepEqual(pattern.slice(0,12),pattern.slice(12));assert.equal(pattern.filter(type=>type==='monkey').length,2);assert(pattern.includes('traverse')&&pattern.includes('moving')&&pattern.includes('precision'));}
  assert(Math.max(...bars.map(bar=>bar.py))-Math.min(...bars.map(bar=>bar.py))>1.5,'wider gaps flattened the raised transfers');
});

test('Marina can finish for one star and rewards two styles and two banked rings',()=>{
  assert.equal(play('marina').result().stars,1);
  assert.equal(play('marina',{figures:{2:['tuck'],5:['layout']}}).result().stars,2);
  assert.equal(play('marina',{figures:{2:['tuck']},rings:{4:['a']}}).result().stars,1);
  const show=play('marina',{figures:{2:['layout'],5:['pike']},rings:{4:['a'],8:['b']}});
  assert.equal(show.result().stars,3);assert.equal(show.result().medal,'gold');assert(show.snapshot().objectives.every(o=>o.done));assert.equal(show.snapshot().progress.current,20);
  const once=show.result();show.event({type:'catch',flightId:188,bar:20,figures:['twist'],rings:['other'],score:99999});assert.deepEqual(show.result(),once,'completed result changed later');
});

test('Airshow requires three styles plus two separate actually landed two-style chains',()=>{
  const split=play('airshow',{figures:{25:['tuck'],26:['layout'],28:['twist']}});
  assert.equal(split.result().stars,2);assert.equal(split.snapshot().linkedFlights,0);
  const one=play('airshow',{figures:{25:['tuck','layout','twist']}});
  assert.equal(one.result().stars,2);assert.equal(one.snapshot().linkedFlights,1);
  const repeated=play('airshow',{figures:{25:['tuck','tuck'],27:['tuck','tuck']}});
  assert.equal(repeated.snapshot().linkedFlights,0);assert.equal(repeated.result().stars,1);
  const linked=play('airshow',{figures:{25:['layout','twist'],31:['pike','twist']}});
  assert.equal(linked.result().stars,3);assert.equal(linked.snapshot().linkedFlights,2);assert.equal(linked.snapshot().comboStyles,2);
});

test('midair work, failed flights and duplicate catches cannot credit linked goals or points',()=>{
  const show=createShowProgramme({storage:null});show.start('airshow');
  const initial=show.snapshot();show.event({type:'air',flightId:1,figures:['tuck','star'],rings:['x'],score:999});assert.deepEqual(show.snapshot(),initial);
  show.event({type:'fall',flightId:1,score:0});show.event({type:'catch',flightId:1,bar:25,figures:['tuck','star'],rings:['x'],score:100});
  assert.equal(show.snapshot().figuresLanded,0);assert.equal(show.snapshot().linkedFlights,0);assert.equal(show.snapshot().ringsBanked,0);assert.equal(show.snapshot().score,0);
  show.event({type:'catch',flightId:2,bar:25,figures:['tuck','star'],rings:['x'],score:100});
  const once=show.snapshot();show.event({type:'catch',flightId:2,bar:26,figures:['layout','pike'],rings:['y'],score:1000});assert.deepEqual(show.snapshot(),once);
  show.event({type:'catch',flightId:3,bar:26,figures:['not-a-figure'],rings:['x','x'],score:200});
  assert.equal(show.snapshot().figuresLanded,2);assert.equal(show.snapshot().linkedFlights,1);assert.equal(show.snapshot().ringsBanked,1);
  show.event({type:'end',score:200});assert.equal(show.result().stars,0);assert.equal(show.result().finished,false);
});

test('Regatta rewards four different styles and three distinct rings',()=>{
  const show=play('regatta',{figures:{57:['tuck'],59:['layout'],61:['twist'],68:['star']},rings:{62:['a'],70:['b'],79:['c']}});
  assert.equal(show.result().stars,3);assert.equal(show.result().ringsBanked,3);assert.deepEqual(show.result().styles,['tuck','layout','twist','star']);
  assert.equal(play('regatta',{figures:{57:['tuck','layout','twist']},rings:{62:['a'],70:['b'],79:['c']}}).result().stars,2);
  assert.equal(play('regatta',{figures:{57:['tuck','layout','twist','star']},rings:{62:['a'],70:['a'],79:['b']}}).result().stars,2);
});

test('any four of six landed styles satisfy the longer Regatta',()=>{
  assert.deepEqual(SHOW_STYLES,['tuck','layout','twist','pike','star','corkscrew']);assert(Object.isFrozen(SHOW_STYLES));
  for(let a=0;a<3;a++)for(let b=a+1;b<4;b++)for(let c=b+1;c<5;c++)for(let d=c+1;d<6;d++){
    const styles=[SHOW_STYLES[a],SHOW_STYLES[b],SHOW_STYLES[c],SHOW_STYLES[d]],figures=Object.fromEntries(styles.map((style,index)=>[57+index,[style]]));
    const show=play('regatta',{figures,rings:{62:['a'],70:['b'],79:['c']}});
    assert.equal(show.result().stars,3,styles.join('+'));assert.deepEqual(show.result().styles,styles);
    assert.deepEqual(show.result().objectives[1],{id:'styles',label:'Land 4 styles',target:4,current:4,done:true});
  }
});

test('six-style chains bank once, survive reload, and receive no credit after a fall',()=>{
  const storage=memory(),show=createShowProgramme({storage});show.start('airshow');
  show.event({type:'fall',flightId:1});show.event({type:'catch',flightId:1,bar:25,figures:['pike','star','corkscrew'],score:999});assert.deepEqual(show.snapshot().styles,[]);
  show.event({type:'catch',flightId:2,bar:25,figures:['corkscrew','star','unknown','star'],score:100});
  const bank=show.snapshot();show.event({type:'catch',flightId:2,bar:26,figures:['pike'],score:999});assert.deepEqual(show.snapshot(),bank);
  show.event({type:'catch',flightId:3,bar:26,figures:['pike','star'],score:200});
  show.event({type:'catch',flightId:4,bar:52,score:300});assert.equal(show.result().stars,3);assert.equal(show.result().linkedFlights,2);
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
  const loaded=createShowProgramme({storage});assert.equal(loaded.progress().version,3);assert.equal(loaded.progress().shows[0].stars,3);assert.equal(loaded.progress().shows[0].bestScore,2000);
  loaded.start({id:'marina',variant:1});loaded.event({type:'catch',flightId:1,bar:20,score:2200});assert.equal(loaded.progress().shows[0].stars,3);assert.equal(loaded.progress().shows[0].bestScore,2200);
  assert.equal(storage.values.get('ts3d_high'),'12345');assert.equal(storage.values.get('ts3d_medals'),'[2,1,0,0]');
  assert.deepEqual([...storage.values.keys()].sort(),[SHOW_PROGRESS_KEY,'ts3d_high','ts3d_medals'].sort());
  const detached=loaded.progress();detached.shows[0].variants[0].stars=0;assert.equal(loaded.progress().shows[0].stars,3);
});

test('previous 6/8/10-show medals remain an immutable archive, never a false long-show gold',()=>{
  const storage=memory(),raw=JSON.stringify(oldRecords());storage.values.set(PREVIOUS_SHOW_PROGRESS_KEY,raw);
  const show=createShowProgramme({storage}),before=show.progress();assert.equal(before.totalStars,0);assert.equal(before.previous.hasRecords,true);
  assert.deepEqual(before.previous.shows.map(s=>[s.transfers,s.stars,s.bestScore]),[[6,3,9000],[8,2,8000],[10,1,7000]]);
  show.start('marina');show.event({type:'catch',flightId:1,bar:20,score:100});
  assert.equal(show.progress().shows[0].stars,1);assert.equal(show.progress().shows[0].bestScore,100);assert.equal(storage.values.get(PREVIOUS_SHOW_PROGRESS_KEY),raw);
  const loaded=createShowProgramme({storage});assert.deepEqual(loaded.progress().previous,before.previous);assert.equal(loaded.progress().shows[0].stars,1);
  const detached=loaded.progress();detached.previous.shows[0].variants[0].stars=0;assert.equal(loaded.progress().previous.shows[0].stars,3);
});

test('v2 10/14/18 records and v1 records both survive unchanged beside new v3 records',()=>{
  const storage=memory(),v1=JSON.stringify(oldRecords()),v2=JSON.stringify({...oldRecords(),version:2});
  storage.values.set(PREVIOUS_SHOW_PROGRESS_KEY,v1);storage.values.set(PRIOR_SHOW_PROGRESS_KEY,v2);
  const show=createShowProgramme({storage}),before=show.progress();
  assert.equal(before.version,3);assert.equal(before.key,'ts3d_show_progress_v3');assert.equal(before.totalStars,0);
  assert.deepEqual(before.archives.map(archive=>[archive.version,archive.key,archive.shows.map(show=>show.transfers)]),[[2,PRIOR_SHOW_PROGRESS_KEY,[10,14,18]],[1,PREVIOUS_SHOW_PROGRESS_KEY,[6,8,10]]]);
  assert.deepEqual(before.previous,before.archives[1],'v1 archive compatibility was lost');
  show.start('marina');show.event({type:'catch',flightId:1,bar:20,score:100});
  assert.equal(storage.values.get(PREVIOUS_SHOW_PROGRESS_KEY),v1);assert.equal(storage.values.get(PRIOR_SHOW_PROGRESS_KEY),v2);
  const reload=createShowProgramme({storage}).progress();assert.equal(reload.shows[0].stars,1);assert.deepEqual(reload.archives,before.archives);
  const copy=show.progress();copy.archives[0].shows[0].variants[0].stars=0;assert.equal(show.progress().archives[0].shows[0].stars,3);
});

test('archive sanitisation cannot import malformed records or alias current records',()=>{
  const storage=memory(),old=oldRecords();old.shows.marina.variants[0]={stars:99,score:-1,goals:[true,'yes',1]};old.shows.airshow.variants[0]={stars:'2',score:1e99};
  storage.values.set(PREVIOUS_SHOW_PROGRESS_KEY,JSON.stringify(old));storage.values.set(SHOW_PROGRESS_KEY,JSON.stringify({version:2,shows:old.shows}));
  const p=createShowProgramme({storage}).progress();assert.equal(p.totalStars,0);assert.equal(p.previous.shows[0].stars,3);assert.equal(p.previous.shows[0].bestScore,0);assert.deepEqual(p.previous.shows[0].variants[0].objectives,[true,false,false]);assert.equal(p.previous.shows[1].bestScore,1_000_000_000);
});

test('corrupt or unavailable persistence cannot block a longer show',()=>{
  for(const storage of [{getItem(){throw new Error('blocked')},setItem(){throw new Error('blocked')}},{getItem(){return '{not json'},setItem(){}}]){
    const show=createShowProgramme({storage});assert.equal(show.start(null).id,'marina');show.event({type:'catch',flightId:1,bar:20,score:100});assert.equal(show.result().stars,1);assert.equal(show.progress().previous.hasRecords,false);
  }
});
