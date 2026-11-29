export const SHOW_PROGRESS_KEY='ts3d_show_progress_v3';
export const PREVIOUS_SHOW_PROGRESS_KEY='ts3d_show_progress_v1';
export const PRIOR_SHOW_PROGRESS_KEY='ts3d_show_progress_v2';
export const SHOW_STYLES=Object.freeze(['tuck','layout','twist','pike','star','corkscrew']);
const STYLES=SHOW_STYLES,MAX_SCORE=1_000_000_000;
const copy=value=>JSON.parse(JSON.stringify(value));
const count=value=>Number.isFinite(Number(value))?Math.max(0,Math.min(MAX_SCORE,Math.floor(Number(value)))):0;
const variantIndex=value=>((count(value)%3)+3)%3;
const medal=stars=>['','bronze','silver','gold'][stars]||'';
const freeze=value=>{for(const child of Object.values(value))if(child&&typeof child==='object')freeze(child);return Object.freeze(value);};
const variant=(ringLaunches,movingTargets,heightOffsets={},movingScale=.5)=>({route:{ringLaunches,movingTargets,heightOffsets,movingScale}});

export const SHOW_DEFINITIONS=freeze([
  {id:'marina',name:'MARINA',startIndex:0,endIndex:20,transfers:20,environment:'marina',
    objectives:[{id:'finish',label:'Finish the show',target:20},{id:'styles',label:'Land 2 styles',target:2},{id:'rings',label:'Bank 2 rings',target:2}],
    variants:[variant([3,13,18],[7,12,20],{5:.10,8:-.10,14:.12,19:-.10},.40),variant([2,8,15],[6,14,20],{2:.12,3:-.12,9:.10,13:-.10,18:.12},.40),variant([4,12,19],[3,8,17],{1:-.12,2:.10,5:-.08,14:.12,18:-.10},.45)]},
  {id:'airshow',name:'AIRSHOW',startIndex:24,endIndex:52,transfers:28,environment:'boardwalk',
    objectives:[{id:'finish',label:'Finish the show',target:28},{id:'styles',label:'Land 3 styles',target:3},{id:'chains',label:'Link 2 styles, twice',target:2}],
    variants:[variant([26,36,50],[31,34,43,47,52],{26:.10,30:-.12,35:.12,40:-.10,45:.14,51:-.12},.55),variant([25,41,49],[30,35,44,47,52],{26:.16,31:-.12,36:.08,42:-.18,48:.10,51:-.12},.60),variant([27,36,51],[32,40,43,48,50],{25:-.10,30:.14,37:-.12,42:.15,47:-.10,51:.12},.65)]},
  {id:'regatta',name:'REGATTA',startIndex:56,endIndex:92,transfers:36,environment:'regatta',
    objectives:[{id:'finish',label:'Finish the show',target:36},{id:'styles',label:'Land 4 styles',target:4},{id:'rings',label:'Bank 3 rings',target:3}],
    variants:[variant([61,69,78,89],[60,64,67,75,82,92],{59:.12,64:-.18,70:.14,75:-.10,81:.12,86:-.14,91:.10},.65),variant([62,74,84,89],[58,65,70,77,86,92],{57:-.12,63:.14,69:-.12,74:.10,80:-.16,85:.12,91:-.10},.70),variant([60,66,79,87],[62,64,74,78,85,92],{57:.10,63:-.18,68:.14,73:-.12,79:.16,84:-.10,90:.12},.80)]},
]);

const definition=id=>SHOW_DEFINITIONS.find(show=>show.id===id)||SHOW_DEFINITIONS[0];
const emptyRecord=()=>({stars:0,score:0,goals:[false,false,false]});
const emptyProgress=(version=3)=>({version,shows:Object.fromEntries(SHOW_DEFINITIONS.map(show=>[show.id,{variants:Array.from({length:3},emptyRecord)}]))});
function cleanProgress(raw,version=3){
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
  let saved=emptyProgress(),previous=emptyProgress(1),prior=emptyProgress(2),persistent=!!storage,current=null,serial=0,finalResult=null;
  try{saved=cleanProgress(JSON.parse(storage?.getItem(SHOW_PROGRESS_KEY)||'null'));}catch{}
  try{previous=cleanProgress(JSON.parse(storage?.getItem(PREVIOUS_SHOW_PROGRESS_KEY)||'null'),1);}catch{}
  try{prior=cleanProgress(JSON.parse(storage?.getItem(PRIOR_SHOW_PROGRESS_KEY)||'null'),2);}catch{}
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
    const archive=(records,key,version,transfers)=>{
      const shows=summarize(records).map((show,index)=>({...show,transfers:transfers[index]}));
      return{key,version,label:`Previous shows · ${transfers.join(' / ')}`,shows,totalStars:shows.reduce((n,s)=>n+s.stars,0),hasRecords:shows.some(show=>show.stars||show.bestScore)};
    };
    const shows=summarize(saved),old=archive(previous,PREVIOUS_SHOW_PROGRESS_KEY,1,[6,8,10]),recent=archive(prior,PRIOR_SHOW_PROGRESS_KEY,2,[10,14,18]);
    return{version:3,key:SHOW_PROGRESS_KEY,persistent,shows,totalStars:shows.reduce((n,s)=>n+s.stars,0),maxStars:9,previous:old,archives:[recent,old]};
  }
  return{definitions,start,event,snapshot,result,progress};
}
