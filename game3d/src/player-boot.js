// Prepare only an intended player. The animated title scene has no actor dependency.
export function createPlayerBoot({loadModule,prepareScene=async()=>null,cancelScene=()=>{},compileActor=async()=>{},yieldControl=()=>new Promise(resolve=>setTimeout(resolve,0)),onState=()=>{},activate,prepareTimeout=90000,setTimer=setTimeout,clearTimer=clearTimeout}){
 const actors=new Map(),builds=new Map();let modulePromise,pending=null,sequence=0,preparedContext=null;
 let state={phase:'idle',selectedCharacter:null,preparedCharacter:null,pendingPlay:false,preloading:false,characterAssets:null,progress:0,error:null};
 const publish=patch=>{state={...state,...patch};onState({...state});};
 const active=character=>pending?.intent.character===character;
 const report=(character,patch)=>{if(active(character))publish(patch);};
 async function prepare(character){
  if(actors.has(character))return actors.get(character);
  if(builds.has(character))return builds.get(character);
  const promise=(async()=>{
   report(character,{phase:'module',progress:.05});
   const module=await(modulePromise??=loadModule());
   await module.prepareCharacterGeometry?.(character);
   report(character,{phase:'textures',progress:.12});
   const assets=await module.prepareCharacterSurfaces([character],{retryFailed:true});
   report(character,{characterAssets:assets});
   if(assets.loaded!==assets.expected||assets.failed?.length)throw new Error('Selected character textures unavailable');
   report(character,{phase:'building',progress:.35});
   const actor=await module.createHeroAsync(character,{yieldControl,onProgress:p=>report(character,{phase:'building',progress:.35+.45*Math.max(0,Math.min(1,p.progress||0))})});
   const result={actor,module,assets,compiledFor:new Set(),gpuWarmEpoch:0};actors.set(character,result);return result;
  })();
  builds.set(character,promise);
  try{return await promise;}catch(error){builds.delete(character);modulePromise=null;throw error;}
 }
 // A preload owns exactly the same actor/world/compile work as PLAY. Only an
 // explicit request may promote it to activation; its clock and score stay idle.
 function stopPending(){if(!pending)return;if(pending.timer!==null)clearTimer(pending.timer);pending.resolveCancel?.(null);pending=null;}
 const preparationKey=intent=>JSON.stringify({character:intent.character,show:intent.show,variant:intent.variant??0});
 function begin(intent,play){
  const key=preparationKey(intent);
  if(pending?.key===key){
   if(play){pending.play=true;pending.intent={...intent};publish({pendingPlay:true,preloading:false});}
   return pending.promise;
  }
  stopPending();const token=++sequence;pending={key,token,intent:{...intent},play,promise:null,timer:null,resolveCancel:null};
  const current=pending,cancelled=new Promise(resolve=>{current.resolveCancel=resolve;});
  publish({phase:'module',selectedCharacter:intent.character,preparedCharacter:null,pendingPlay:play,preloading:!play,characterAssets:null,progress:0,error:null});
  const cached=preparedContext?.key===key&&preparedContext.result.compiledFor.has(preparedContext.compileKey)&&preparedContext.epoch===preparedContext.result.gpuWarmEpoch?preparedContext:null;
  if(!cached)preparedContext=null;
  // Work for a different selection is fenced by the same current-token check.
  const scenePromise=cached?Promise.resolve(cached.scene):Promise.resolve().then(()=>{
   if(pending?.token!==token)return null;
   return prepareScene({...intent},{isCurrent:()=>pending?.token===token,report:patch=>{
    if(pending?.token===token)publish(patch);
   }});
  });
  const work=Promise.all([cached?Promise.resolve(cached.result):prepare(intent.character),scenePromise]).then(async([result,scene])=>{
   if(pending?.token!==token)return null;
   const compileKey=scene?.cacheKey??intent.show??'default';
   publish({phase:'compiling',progress:.85});
   // Actor programs can survive a world swap, but the reconstructed world's
   // geometry/shadow/composer frame still needs a real upload. Only the same
   // retained preparation context may skip that full-frame warm on PLAY.
   if(!cached||!result.compiledFor.has(compileKey)){
    const warmEpoch=result.gpuWarmEpoch;
    const warmed=await compileActor(result.actor,result.module,yieldControl,{character:intent.character,isCurrent:()=>pending?.token===token});
    if(pending?.token!==token)return null;
    if(warmed===false||result.gpuWarmEpoch!==warmEpoch)throw new Error('Selected actor GPU warm did not remain current');
    result.compiledFor.add(compileKey);
   }
   if(pending?.token!==token)return null;
   preparedContext={key,character:intent.character,result,scene,compileKey,epoch:result.gpuWarmEpoch};
   const shouldPlay=pending.play,latest={...pending.intent};
   if(shouldPlay)activate(result,latest,scene);
   if(current.timer!==null)clearTimer(current.timer);pending=null;publish({phase:shouldPlay?'ready':'preloaded',selectedCharacter:intent.character,preparedCharacter:intent.character,pendingPlay:false,preloading:false,characterAssets:result.assets,progress:1,error:null});
   return result;
  }).catch(error=>{
   if(pending?.token===token){if(current.timer!==null)clearTimer(current.timer);pending=null;preparedContext=null;publish({phase:'error',pendingPlay:false,preloading:false,progress:0,error:error.message});}
   return null;
  });
  const deadline=new Promise(resolve=>{current.timer=setTimer(()=>{
   if(pending?.token!==token){resolve(null);return;}
   pending=null;preparedContext=null;cancelScene();publish({phase:'error',pendingPlay:false,preloading:false,progress:0,error:'Game preparation took too long. Tap RETRY.'});resolve(null);
  },prepareTimeout);});
  const promise=Promise.race([work,deadline,cancelled]);
  if(pending?.token===token)pending.promise=promise;
  return promise;
 }
 const request=intent=>begin(intent,true),preload=intent=>begin(intent,false);
 function cancel(){sequence++;stopPending();cancelScene();publish({phase:'idle',pendingPlay:false,preloading:false,progress:0,error:null});}
 function invalidateGPUWarmth(character){const result=actors.get(character);if(!result)return false;result.compiledFor.clear();result.gpuWarmEpoch++;if(preparedContext?.result===result)preparedContext=null;return true;}
 return {request,preload,cancel,invalidateGPUWarmth,whenReady:()=>pending?.promise||Promise.resolve(null),snapshot:()=>({...state,preparedCount:actors.size,preloadedCharacter:preparedContext?.character||null,preparedActorUUID:preparedContext?.result.actor.uuid||null,preparedIdentityHash:preparedContext?.result.actor.userData?.identityHash||null,compiledKeys:preparedContext?[...preparedContext.result.compiledFor]:[]}),preparedCount:()=>actors.size};
}
