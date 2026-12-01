// Menu persistence and start intentions are independent of the 3D engine.
const clone=value=>JSON.parse(JSON.stringify(value));
const characters=new Set(['marc','claire']),shows=new Set(['marina','airshow','regatta']);
const keys={mute:'ts3d_mute',reduceFx:'ts3d_reducefx',autoOpen:'ts3d_autoopen'};
const read=(storage,key)=>{try{return storage?.getItem(key);}catch{return null;}};
export function readMenuSettings(storage){
 return {mute:read(storage,keys.mute)==='1',reduceFx:read(storage,keys.reduceFx)==='1',autoOpen:read(storage,keys.autoOpen)!=='0'};
}
export function saveMenuSetting(storage,name,value){
 if(!Object.prototype.hasOwnProperty.call(keys,name))return;
 try{storage?.setItem(keys[name],value?'1':'0');}catch{}
}
const count=value=>Number.isFinite(value)&&value>=0?Math.min(1e9,Math.floor(value)):0;
export function readMenuScores(storage){
 let board=[];try{const raw=JSON.parse(read(storage,'ts3d_board')||'[]');if(Array.isArray(raw))board=raw.filter(row=>row&&typeof row.i==='string'&&Number.isFinite(row.s)&&row.s>=0).slice(0,10).map(row=>({name:row.i.replace(/[^\p{L}\p{N} '\-]/gu,'').trim().slice(0,20)||'PLAYER',score:count(row.s)}));}catch{}
 return {high:count(Number(read(storage,'ts3d_high'))),combo:count(Number(read(storage,'ts3d_combo'))),board};
}

export function createMenuController({loadScene,onState=()=>{},onGesture=()=>{},onStarted=()=>{},beforeImport=async()=>{},initial={},setTimer=setTimeout,clearTimer=clearTimeout,importTimeout=60000,prepareTimeout=90000}){
 let selection={character:'marc',showId:'marina',variant:0,settings:{mute:false,reduceFx:false,autoOpen:true},...initial};
 selection.settings={mute:false,reduceFx:false,autoOpen:true,...initial.settings};
 let phase='deferred',pending=false,error=null,sceneLoaded=false,importing=false,scenePromise=null,bridge=null;
 let generation=0,launchKey=null,episode=null,daily=false,warmGeneration=0,warmTask=null,warmKey=null;
 let warmup={version:1,phase:'idle',character:null,showId:null,variant:null,error:null};
 const deadlines=new Set();
 const snapshot=()=>clone({...selection,phase,pending,error,sceneLoaded,daily,warmup,warming:['importing','preparing'].includes(warmup.phase),preloaded:warmup.phase==='ready'});
 const publish=()=>onState(snapshot());
 function finish(value){episode?.resolve(value);episode=null;}
 function bounded(task,timeout,message,kind='preparing'){
  const entry={timer:null,cancel:null,kind};
  const cancelled=new Promise(resolve=>{entry.cancel=()=>resolve(false);});
  const deadline=new Promise((_,reject)=>{entry.timer=setTimer(()=>reject(new Error(message)),timeout);});
  deadlines.add(entry);
  return Promise.race([Promise.resolve(task),deadline,cancelled]).finally(()=>{clearTimer(entry.timer);deadlines.delete(entry);});
 }
 function cancelPreparationDeadlines(){for(const entry of deadlines)if(entry.kind==='preparing'){clearTimer(entry.timer);entry.cancel();deadlines.delete(entry);}}
 const selectionKey=()=>JSON.stringify({character:selection.character,showId:selection.showId,variant:selection.variant});
 function invalidateWarm(){warmGeneration++;if(!pending)cancelPreparationDeadlines();warmTask=null;warmKey=null;warmup={version:1,phase:'idle',character:null,showId:null,variant:null,error:null};}

 function fail(reason){pending=false;phase='error';error=String(reason?.message||reason||'Unable to prepare game');launchKey=null;bridge?.cancelStart?.();finish(false);publish();}
 function intent(){return clone({...selection,daily});}
 function connect(runtime){
  if(!runtime||typeof runtime.start!=='function')throw new TypeError('Scene start bridge is required');
  bridge=runtime;bridge.applySettings?.(clone(selection.settings));return runtime;
 }
 async function ensureScene(){
  if(sceneLoaded)return bridge;
  if(scenePromise)return scenePromise;
  importing=true;phase='importing';publish();
  scenePromise=(async()=>{
   await beforeImport();const module=await bounded(loadScene(),importTimeout,'Game download took too long. Tap RETRY.','importing');
   if(!bridge)connect(module?.menuBridge||module?.default||module);
   sceneLoaded=true;importing=false;return bridge;
  })().catch(reason=>{scenePromise=null;importing=false;bridge=null;if(pending)fail(reason);return null;});
  return scenePromise;
 }
 async function invokeLatest(){
  if(!pending||!bridge||importing)return;
  const requested=intent(),key=JSON.stringify(requested);if(key===launchKey)return;
  launchKey=key;const token=++generation;phase='preparing';publish();
  try{
   bridge.applySettings?.(clone(selection.settings));
   const result=await bounded(bridge.start(requested),prepareTimeout,'Game preparation took too long. Tap RETRY.');
   if(token!==generation||!pending)return;
   if(!result){fail(new Error('Unable to prepare game'));return;}
   pending=false;phase='playing';error=null;finish(true);publish();
   // Offline preparation is optional background work, after the chosen actor
   // really starts. It cannot turn a successful run into a boot failure.
   try{void Promise.resolve(onStarted(requested)).catch(()=>{});}catch{}
  }catch(reason){if(token===generation&&pending)fail(reason);}
 }
 function preload(){
  if(pending||phase==='playing')return Promise.resolve(false);
  const key=selectionKey();if(warmKey===key&&warmup.phase==='ready')return Promise.resolve(true);
  if(warmTask&&warmKey===key)return warmTask;
  const token=++warmGeneration,requested=clone({...selection,daily:false});warmKey=key;error=null;
  warmup={version:1,phase:sceneLoaded?'preparing':'importing',character:selection.character,showId:selection.showId,variant:selection.variant,error:null};publish();
  const task=(async()=>{
   const runtime=await ensureScene();
   if(token!==warmGeneration||pending||phase==='playing')return false;
   if(!runtime)throw new Error('Unable to download the game. Tap RETRY.');
   if(typeof runtime.prepare!=='function')throw new Error('Game preloading is unavailable. Tap PLAY to retry.');
   warmup={...warmup,phase:'preparing'};phase='ready';publish();
   const result=await bounded(runtime.prepare(requested),prepareTimeout,'Game preparation took too long. Tap RETRY.');
   if(token!==warmGeneration||pending||phase==='playing')return false;
   if(!result)throw new Error('Unable to prepare the selected game. Tap RETRY.');
   warmup={...warmup,phase:'ready',error:null};phase='ready';error=null;publish();return true;
  })().catch(reason=>{
   if(token===warmGeneration&&!pending&&phase!=='playing'){
    warmup={...warmup,phase:'error',error:String(reason?.message||reason)};phase='error';error=warmup.error;bridge?.cancelStart?.();publish();
   }
   return false;
  }).finally(()=>{if(token===warmGeneration)warmTask=null;});
  warmTask=task;return task;
 }
 function update(patch,{silent=false,protectPending=false}={}){
  const next={...selection,settings:{...selection.settings}};
  if(characters.has(patch.character)&&!(protectPending&&pending&&patch.character!==selection.character))next.character=patch.character;
  if(shows.has(patch.showId)&&!(protectPending&&pending&&patch.showId!==selection.showId))next.showId=patch.showId;
  if(Number.isFinite(patch.variant)&&!(protectPending&&pending&&patch.variant!==selection.variant))next.variant=Math.max(0,Math.floor(patch.variant))%3;
  if(patch.settings)for(const key of Object.keys(keys))if(typeof patch.settings[key]==='boolean')next.settings[key]=patch.settings[key];
  const previousKey=selectionKey(),changed=JSON.stringify(next)!==JSON.stringify(selection);selection=next;
  if(selectionKey()!==previousKey){invalidateWarm();if(!pending)bridge?.cancelStart?.();}
  if(changed){publish();if(!silent){bridge?.applySettings?.(clone(selection.settings));if(pending)void invokeLatest();}}
  return snapshot();
 }
 function requestStart(wantsDaily=false){
  if(phase==='playing'&&!pending)return Promise.resolve(true);
  daily=!!wantsDaily;warmGeneration++;warmTask=null;warmup={...warmup,phase:'handed-off'};onGesture(intent());
  if(!episode){let resolve;const promise=new Promise(done=>{resolve=done;});episode={promise,resolve};}
  const result=episode.promise;pending=true;error=null;publish();
  void ensureScene().then(runtime=>{if(runtime&&pending)void invokeLatest();});return result;
 }
 function cancel(){generation++;pending=false;invalidateWarm();launchKey=null;error=null;phase=sceneLoaded?'ready':'deferred';bridge?.cancelStart?.();finish(false);publish();}
 function returnToMenu(){if(importing){publish();return;}cancel();}
 return {snapshot,connect,update,requestStart,preload,cancel,returnToMenu,isImporting:()=>importing,
  whenReady:()=>episode?.promise||Promise.resolve(phase==='playing'),
  nextShow:()=>bridge?.nextShow?.(),syncSelection:patch=>update(patch,{silent:true,protectPending:true})};
}
