export const SHOW_PROGRESS_KEY='ts3d_show_progress_v2';
export const PREVIOUS_SHOW_PROGRESS_KEY='ts3d_show_progress_v1';
export const SHOW_STYLES=Object.freeze(['tuck','layout','twist','pike','star','corkscrew']);
const STYLES=SHOW_STYLES,MAX_SCORE=1_000_000_000;
const copy=value=>JSON.parse(JSON.stringify(value));
const count=value=>Number.isFinite(Number(value))?Math.max(0,Math.min(MAX_SCORE,Math.floor(Number(value)))):0;
const variantIndex=value=>((count(value)%3)+3)%3;
const medal=stars=>['','bronze','silver','gold'][stars]||'';
const freeze=value=>{for(const child of Object.values(value))if(child&&typeof child==='object')freeze(child);return Object.freeze(value);};
const variant=(ringLaunches,movingTargets,heightOffsets={},movingScale=.5)=>({route:{ringLaunches,movingTargets,heightOffsets,movingScale}});

export const SHOW_DEFINITIONS=freeze([
  {id:'marina',name:'MARINA',startIndex:0,endIndex:10,transfers:10,environment:'marina',
    objectives:[{id:'finish',label:'Finish the show',target:10},{id:'styles',label:'Land 2 styles',target:2},{id:'rings',label:'Bank 2 rings',target:2}],
    variants:[variant([3,7],[6,10],{5:.10,8:-.10},.40),variant([2,7],[5,9],{2:.12,3:-.12,6:.10,8:-.10},.40),variant([4,8],[3,7],{1:-.12,2:.10,5:-.08,8:.12},.45)]},
  {id:'airshow',name:'AIRSHOW',startIndex:12,endIndex:26,transfers:14,environment:'boardwalk',
    objectives:[{id:'finish',label:'Finish the show',target:14},{id:'styles',label:'Land 3 styles',target:3},{id:'chains',label:'Link 2 styles, twice',target:2}],
    variants:[variant([15,22],[18,21,25],{14:.10,19:-.12,24:.12},.55),variant([16,23],[15,20,26],{14:.16,15:-.12,20:.08,24:-.18},.60),variant([14,21],[17,20,25],{13:-.10,16:.14,21:-.12,24:.15},.65)]},
  {id:'regatta',name:'REGATTA',startIndex:28,endIndex:46,transfers:18,environment:'regatta',
    objectives:[{id:'finish',label:'Finish the show',target:18},{id:'styles',label:'Land 4 styles',target:4},{id:'rings',label:'Bank 3 rings',target:3}],
    variants:[variant([29,35,43],[32,38,42,46],{31:.12,34:-.18,40:.14,45:-.10},.65),variant([30,37,44],[33,36,41,46],{29:-.12,35:.14,40:-.12,45:.10},.70),variant([31,38,43],[30,35,41,46],{29:.10,34:-.18,39:.14,44:-.12},.80)]},
]);

const definition=id=>SHOW_DEFINITIONS.find(show=>show.id===id)||SHOW_DEFINITIONS[0];
const emptyRecord=()=>({stars:0,score:0,goals:[false,false,false]});
const emptyProgress=(version=2)=>({version,shows:Object.fromEntries(SHOW_DEFINITIONS.map(show=>[show.id,{variants:Array.from({length:3},emptyRecord)}]))});
function cleanProgress(raw,version=2){
  const clean=emptyProgress(version);if(!raw||raw.version!==version)return clean;
  for(const show of SHOW_DEFINITIONS)for(let i=0;i<3;i++){
    const item=raw.shows?.[show.id]?.variants?.[i];if(!item||typeof item!=='object')continue;
    clean.shows[show.id].variants[i]={stars:Math.min(3,count(item.stars)),score:count(item.score),goals:[0,1,2].map(n=>item.goals?.[n]===true)};
  }return clean;
}
function browserStorage(){try{return globalThis.localStorage||null;}catch{return null;}}
function flightKey(event){const id=event.flightId??event.id;return typeof id==='string'&&id.length?`s:${id}`:typeof id==='number'&&Number.isFinite(id)&&id>=0?`n:${id}`:null;}
function ringKey(ring){const id=ring&&typeof ring==='object'?(ring.id??ring.index):ring;return typeof id==='string'&&id.length?`s:${id}`:typeof id==='number'&&Number.isFinite(id)?`n:${id}`:null;}

// Main supplies only completed figures/collectibles actually banked at the
// physical catch. Midair previews never enter this module or its save file.
export function createShowProgramme({storage=browserStorage()}={}){
  let saved=emptyProgress(),previous=emptyProgress(1),persistent=!!storage,current=null,serial=0,finalResult=null;
  try{saved=cleanProgress(JSON.parse(storage?.getItem(SHOW_PROGRESS_KEY)||'null'));}catch{}
  try{previous=cleanProgress(JSON.parse(storage?.getItem(PREVIOUS_SHOW_PROGRESS_KEY)||'null'),1);}catch{}
  function definitions(){return copy(SHOW_DEFINITIONS);}
  function start(selection={}){
    if(typeof selection==='string')selection={id:selection};
    if(!selection||typeof selection!=='object')selection={};
    const show=definition(selection.id),v=variantIndex(selection.variant);
    current={show,variant:v,runId:++serial,status:'running',bar:show.startIndex,score:0,elapsed:0,figures:0,styles:new Set(),rings:new Set(),combo:0,chains:0,falls:0,banked:new Set(),failed:new Set(),lastBank:null};
    finalResult=null;return snapshot();
  }
  function objectiveValues(){
    if(!current)return[];
    const values={finish:current.bar-current.show.startIndex,figures:current.figures,styles:current.styles.size,rings:current.rings.size,combo:current.combo,chains:current.chains};
    return current.show.objectives.map(goal=>({...goal,current:Math.min(goal.target,Math.max(0,values[goal.id]||0)),done:(values[goal.id]||0)>=goal.target}));
  }
  function snapshot(){
    const state=current||null;if(!state){
      const show=SHOW_DEFINITIONS[0];return{id:show.id,name:show.name,variant:0,runId:0,routeKey:'marina:0',selection:{id:'marina',variant:0},environment:show.environment,startIndex:show.startIndex,endIndex:show.endIndex,transfers:show.transfers,route:copy(show.variants[0].route),status:'idle',finished:false,ended:false,progress:{current:0,total:show.transfers},objectives:show.objectives.map(g=>({...g,current:0,done:false})),styles:[],figuresLanded:0,ringsBanked:0,comboStyles:0,linkedFlights:0,score:0,elapsed:0,falls:0,lastBank:null};
    }
    return{id:state.show.id,name:state.show.name,variant:state.variant,runId:state.runId,routeKey:`${state.show.id}:${state.variant}`,selection:{id:state.show.id,variant:state.variant},environment:state.show.environment,
      startIndex:state.show.startIndex,endIndex:state.show.endIndex,transfers:state.show.transfers,route:copy(state.show.variants[state.variant].route),
      progress:{current:Math.max(0,state.bar-state.show.startIndex),total:state.show.transfers},objectives:objectiveValues(),styles:STYLES.filter(id=>state.styles.has(id)),figuresLanded:state.figures,ringsBanked:state.rings.size,comboStyles:state.combo,linkedFlights:state.chains,
      status:state.status,finished:state.status==='completed',ended:state.status!=='running',score:state.score,elapsed:state.elapsed,falls:state.falls,lastBank:state.lastBank?copy(state.lastBank):null};
  }
  function saveResult(){
    const goals=objectiveValues(),finished=current.status==='completed',stars=finished?1+Number(goals[1].done)+Number(goals[2].done):0;
    const index=SHOW_DEFINITIONS.indexOf(current.show),retry={id:current.show.id,variant:current.variant};
    const next={id:SHOW_DEFINITIONS[(index+1)%SHOW_DEFINITIONS.length].id,variant:(current.variant+(index===SHOW_DEFINITIONS.length-1?1:0))%3};
    finalResult={id:current.show.id,name:current.show.name,variant:current.variant,routeKey:`${current.show.id}:${current.variant}`,finished,stars,medal:medal(stars),objectives:goals,score:current.score,elapsed:current.elapsed,figuresLanded:current.figures,styles:STYLES.filter(id=>current.styles.has(id)),ringsBanked:current.rings.size,comboStyles:current.combo,linkedFlights:current.chains,falls:current.falls,retry,next};
    const record=saved.shows[current.show.id].variants[current.variant];
    if(stars>record.stars||(stars===record.stars&&current.score>record.score)){record.stars=stars;record.goals=goals.map(g=>g.done);}
    record.score=Math.max(record.score,current.score);
    try{storage?.setItem(SHOW_PROGRESS_KEY,JSON.stringify(saved));}catch{persistent=false;}
  }
  function event(value={}){
    if(!current||current.status!=='running')return snapshot();
    const key=flightKey(value);
    const totals=()=>{if(Number.isFinite(value.score))current.score=count(value.score);if(Number.isFinite(value.elapsed))current.elapsed=Math.max(0,value.elapsed);};
    if(value.type==='fall'){
      if(key&&!current.failed.has(key)&&!current.banked.has(key)){totals();current.failed.add(key);current.falls++;current.lastBank=null;}
    }else if(value.type==='catch'){
      if(!key||current.banked.has(key)||current.failed.has(key))return snapshot();
      const bar=Math.floor(value.bar);if(!Number.isFinite(bar)||bar<=current.show.startIndex||bar>current.show.endIndex)return snapshot();
      totals();current.banked.add(key);current.bar=Math.max(current.bar,bar);
      const figures=Array.isArray(value.figures)?value.figures.slice(0,8).filter(id=>STYLES.includes(id)):[];
      for(const id of figures)current.styles.add(id);current.figures+=figures.length;current.combo=Math.max(current.combo,new Set(figures).size);
      if(new Set(figures).size>=2)current.chains++;
      const rings=Array.isArray(value.rings)?value.rings.slice(0,8).map(ringKey).filter(Boolean):[];
      for(const id of rings)current.rings.add(id);
      current.lastBank={flightId:value.flightId??value.id,bar,figures:[...figures],rings:rings.length,score:current.score};
      if(bar===current.show.endIndex){current.status='completed';saveResult();}
    }else if(value.type==='end'||value.type==='fail'){
      totals();current.status='failed';saveResult();
    }
    return snapshot();
  }
  function result(){return finalResult?copy(finalResult):null;}
  function progress(){
    const summarize=records=>SHOW_DEFINITIONS.map(show=>{
      const variants=records.shows[show.id].variants.map((v,index)=>({variant:index,stars:v.stars,medal:medal(v.stars),bestScore:v.score,objectives:[...v.goals]}));
      const stars=Math.max(...variants.map(v=>v.stars));return{id:show.id,name:show.name,stars,medal:medal(stars),bestScore:Math.max(...variants.map(v=>v.bestScore)),available:true,variants};
    });
    const shows=summarize(saved),old=summarize(previous).map((show,index)=>({...show,transfers:[6,8,10][index]}));
    return{version:2,key:SHOW_PROGRESS_KEY,persistent,shows,totalStars:shows.reduce((n,s)=>n+s.stars,0),maxStars:9,
      previous:{key:PREVIOUS_SHOW_PROGRESS_KEY,shows:old,totalStars:old.reduce((n,s)=>n+s.stars,0),hasRecords:old.some(show=>show.stars||show.bestScore)}};
  }
  return{definitions,start,event,snapshot,result,progress};
}
