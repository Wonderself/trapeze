export const SHOW_PROGRESS_KEY='ts3d_show_progress_v1';
export const SHOW_STYLES=Object.freeze(['tuck','layout','twist','pike','star','corkscrew']);
const STYLES=SHOW_STYLES,MAX_SCORE=1_000_000_000;
const copy=value=>JSON.parse(JSON.stringify(value));
const count=value=>Number.isFinite(Number(value))?Math.max(0,Math.min(MAX_SCORE,Math.floor(Number(value)))):0;
const variantIndex=value=>((count(value)%3)+3)%3;
const medal=stars=>['','bronze','silver','gold'][stars]||'';
const freeze=value=>{for(const child of Object.values(value))if(child&&typeof child==='object')freeze(child);return Object.freeze(value);};
const variant=(ringLaunches,movingTargets,heightOffsets={},movingScale=.5)=>({route:{ringLaunches,movingTargets,heightOffsets,movingScale}});

export const SHOW_DEFINITIONS=freeze([
  {id:'marina',name:'MARINA',startIndex:0,endIndex:6,transfers:6,environment:'marina',
    objectives:[{id:'finish',label:'Finish the show',target:6},{id:'figures',label:'Land 1 figure',target:1},{id:'rings',label:'Bank 1 ring',target:1}],
    variants:[variant([3],[],{},.40),variant([2],[4],{2:.12,3:-.12,4:.10},.40),variant([4],[2],{1:-.12,2:.10,3:-.08,4:.12},.45)]},
  {id:'airshow',name:'AIRSHOW',startIndex:12,endIndex:20,transfers:8,environment:'boardwalk',
    objectives:[{id:'finish',label:'Finish the show',target:8},{id:'styles',label:'Land 2 styles',target:2},{id:'combo',label:'Link 2 styles in one flight',target:2}],
    variants:[variant([15],[18,20],{},.45),variant([16],[16,19],{14:.16,15:-.12,16:.08,19:-.18},.55),variant([19],[15,20],{13:-.10,14:.14,16:-.12,19:.15},.65)]},
  {id:'regatta',name:'REGATTA',startIndex:26,endIndex:36,transfers:10,environment:'regatta',
    objectives:[{id:'finish',label:'Finish the show',target:10},{id:'styles',label:'Land 3 styles',target:3},{id:'rings',label:'Bank 2 rings',target:2}],
    variants:[variant([27,33],[30,35,36],{29:.12,31:-.18},.65),variant([28,32],[29,34,36],{27:-.12,31:.14,34:-.12},.70),variant([28,34],[28,32,36],{27:.10,31:-.18,33:.14},.80)]},
]);

const definition=id=>SHOW_DEFINITIONS.find(show=>show.id===id)||SHOW_DEFINITIONS[0];
const emptyRecord=()=>({stars:0,score:0,goals:[false,false,false]});
const emptyProgress=()=>({version:1,shows:Object.fromEntries(SHOW_DEFINITIONS.map(show=>[show.id,{variants:Array.from({length:3},emptyRecord)}]))});
function cleanProgress(raw){
  const clean=emptyProgress();if(!raw||raw.version!==1)return clean;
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
  let saved=emptyProgress(),persistent=!!storage,current=null,serial=0,finalResult=null;
  try{saved=cleanProgress(JSON.parse(storage?.getItem(SHOW_PROGRESS_KEY)||'null'));}catch{}
  function definitions(){return copy(SHOW_DEFINITIONS);}
  function start(selection={}){
    if(typeof selection==='string')selection={id:selection};
    if(!selection||typeof selection!=='object')selection={};
    const show=definition(selection.id),v=variantIndex(selection.variant);
    current={show,variant:v,runId:++serial,status:'running',bar:show.startIndex,score:0,elapsed:0,figures:0,styles:new Set(),rings:new Set(),combo:0,falls:0,banked:new Set(),failed:new Set(),lastBank:null};
    finalResult=null;return snapshot();
  }
  function objectiveValues(){
    if(!current)return[];
    const values={finish:current.bar-current.show.startIndex,figures:current.figures,styles:current.styles.size,rings:current.rings.size,combo:current.combo};
    return current.show.objectives.map(goal=>({...goal,current:Math.min(goal.target,Math.max(0,values[goal.id]||0)),done:(values[goal.id]||0)>=goal.target}));
  }
  function snapshot(){
    const state=current||null;if(!state){
      const show=SHOW_DEFINITIONS[0];return{id:show.id,name:show.name,variant:0,runId:0,routeKey:'marina:0',selection:{id:'marina',variant:0},environment:show.environment,startIndex:show.startIndex,endIndex:show.endIndex,transfers:show.transfers,route:copy(show.variants[0].route),status:'idle',finished:false,ended:false,progress:{current:0,total:show.transfers},objectives:show.objectives.map(g=>({...g,current:0,done:false})),styles:[],figuresLanded:0,ringsBanked:0,comboStyles:0,score:0,elapsed:0,falls:0,lastBank:null};
    }
    return{id:state.show.id,name:state.show.name,variant:state.variant,runId:state.runId,routeKey:`${state.show.id}:${state.variant}`,selection:{id:state.show.id,variant:state.variant},environment:state.show.environment,
      startIndex:state.show.startIndex,endIndex:state.show.endIndex,transfers:state.show.transfers,route:copy(state.show.variants[state.variant].route),
      progress:{current:Math.max(0,state.bar-state.show.startIndex),total:state.show.transfers},objectives:objectiveValues(),styles:STYLES.filter(id=>state.styles.has(id)),figuresLanded:state.figures,ringsBanked:state.rings.size,comboStyles:state.combo,
      status:state.status,finished:state.status==='completed',ended:state.status!=='running',score:state.score,elapsed:state.elapsed,falls:state.falls,lastBank:state.lastBank?copy(state.lastBank):null};
  }
  function saveResult(){
    const goals=objectiveValues(),finished=current.status==='completed',stars=finished?1+Number(goals[1].done)+Number(goals[2].done):0;
    const index=SHOW_DEFINITIONS.indexOf(current.show),retry={id:current.show.id,variant:current.variant};
    const next={id:SHOW_DEFINITIONS[(index+1)%SHOW_DEFINITIONS.length].id,variant:(current.variant+(index===SHOW_DEFINITIONS.length-1?1:0))%3};
    finalResult={id:current.show.id,name:current.show.name,variant:current.variant,routeKey:`${current.show.id}:${current.variant}`,finished,stars,medal:medal(stars),objectives:goals,score:current.score,elapsed:current.elapsed,figuresLanded:current.figures,styles:STYLES.filter(id=>current.styles.has(id)),ringsBanked:current.rings.size,comboStyles:current.combo,falls:current.falls,retry,next};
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
    const shows=SHOW_DEFINITIONS.map(show=>{
      const variants=saved.shows[show.id].variants.map((v,index)=>({variant:index,stars:v.stars,medal:medal(v.stars),bestScore:v.score,objectives:[...v.goals]}));
      const stars=Math.max(...variants.map(v=>v.stars));return{id:show.id,name:show.name,stars,medal:medal(stars),bestScore:Math.max(...variants.map(v=>v.bestScore)),available:true,variants};
    });return{version:1,key:SHOW_PROGRESS_KEY,persistent,shows,totalStars:shows.reduce((n,s)=>n+s.stars,0),maxStars:9};
  }
  return{definitions,start,event,snapshot,result,progress};
}
