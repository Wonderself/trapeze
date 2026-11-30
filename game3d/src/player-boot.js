// Prepare only an intended player. The animated title scene has no actor dependency.
export function createPlayerBoot({loadModule,prepareScene=async()=>null,cancelScene=()=>{},compileActor=async()=>{},yieldControl=()=>new Promise(resolve=>setTimeout(resolve,0)),onState=()=>{},activate}){
 const actors=new Map(),builds=new Map();let modulePromise,pending=null,sequence=0;
 let state={phase:'idle',selectedCharacter:null,preparedCharacter:null,pendingPlay:false,characterAssets:null,progress:0,error:null};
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
 function request(intent){
  const key=JSON.stringify(intent);if(pending?.key===key)return pending.promise;
  const token=++sequence;pending={key,token,intent:{...intent},promise:null};
  publish({phase:'module',selectedCharacter:intent.character,preparedCharacter:null,pendingPlay:true,characterAssets:null,progress:0,error:null});
  // A world and an actor may load in parallel. Neither can activate until both
  // belong to the latest intention. Compile against the selected world's light
  // and IBL, rather than warming a character against an empty/obsolete scene.
  const scenePromise=Promise.resolve().then(()=>{
   if(pending?.token!==token)return null;
   return prepareScene({...intent},{isCurrent:()=>pending?.token===token,report:patch=>{
    if(pending?.token===token)publish(patch);
   }});
  });
  const promise=Promise.all([prepare(intent.character),scenePromise]).then(async([result,scene])=>{
   if(pending?.token!==token)return null;
   const compileKey=scene?.cacheKey??intent.show??'default';
   publish({phase:'compiling',progress:.85});
   if(!result.compiledFor.has(compileKey)){
    const warmEpoch=result.gpuWarmEpoch;
    const warmed=await compileActor(result.actor,result.module,yieldControl,{character:intent.character,isCurrent:()=>pending?.token===token});
    if(pending?.token!==token)return null;
    if(warmed===false||result.gpuWarmEpoch!==warmEpoch)throw new Error('Selected actor GPU warm did not remain current');
    result.compiledFor.add(compileKey);
   }
   if(pending?.token!==token)return null;
   activate(result,{...intent},scene);
   pending=null;publish({phase:'ready',selectedCharacter:intent.character,preparedCharacter:intent.character,pendingPlay:false,characterAssets:result.assets,progress:1,error:null});
   return result;
  }).catch(error=>{
   if(pending?.token===token){pending=null;publish({phase:'error',pendingPlay:false,progress:0,error:error.message});}
   return null;
  });
  // Preparation may synchronously hit a cached actor, but its continuation is
  // still a microtask: publish the promise before any activation can occur.
  if(pending?.token===token)pending.promise=promise;
  return promise;
 }
 function cancel(){sequence++;pending=null;cancelScene();publish({phase:'idle',pendingPlay:false,progress:0,error:null});}
 function invalidateGPUWarmth(character){const result=actors.get(character);if(!result)return false;result.compiledFor.clear();result.gpuWarmEpoch++;return true;}
 return {request,cancel,invalidateGPUWarmth,whenReady:()=>pending?.promise||Promise.resolve(null),snapshot:()=>({...state}),preparedCount:()=>actors.size};
}
