// Three r160 compileAsync polls KHR completion forever. Own that small polling
// loop here so a broken completion flag cannot leave the welcome preparing.
// An expired KHR wait is not success: the actual linked program is checked.
const sleep=ms=>new Promise(resolve=>setTimeout(resolve,ms));
const clock=()=>globalThis.performance?.now?.()??Date.now();
export async function compileRenderer(renderer,object,camera,targetScene=null,{
 isCurrent=()=>true,timeoutMs=4000,pollMs=16,now=clock,wait=sleep,onStatus=()=>{},
}={}){
 if(!isCurrent())return false;
 if(typeof renderer?.compile!=='function'||typeof renderer?.getContext!=='function'||typeof renderer?.properties?.get!=='function')throw new TypeError('A real renderer compile interface is required');
 if(!Number.isFinite(timeoutMs)||timeoutMs<0||!Number.isFinite(pollMs)||pollMs<=0)throw new RangeError('Bounded shader preparation timing required');
 const gl=renderer.getContext(),started=now();
 const contextValid=()=>{if(gl.isContextLost?.())throw Error('Graphics context was lost. Tap RETRY to prepare the game again.');};
 const emit=patch=>{try{onStatus({elapsedMs:Math.max(0,now()-started),...patch});}catch{}};
 contextValid();
 const materials=renderer.compile(object,camera,targetScene);
 if(!materials||typeof materials[Symbol.iterator]!=='function')throw Error('Renderer did not return its compiled materials');
 const programs=new Set();
 for(const material of materials){
  const program=renderer.properties.get(material)?.currentProgram;
  if(!program?.program||typeof program.isReady!=='function')throw Error('Graphics program was not prepared');
  programs.add(program);
 }
 let fallback=false;
 emit({phase:'compiling',programs:programs.size});
 for(;;){
  contextValid();
  const pending=[...programs].filter(program=>!program.isReady());
  if(!pending.length)break;
  if(now()-started>=timeoutMs){
   fallback=true;
   // LINK_STATUS is the real synchronous completion path. It can wait for the
   // driver, but leaves no abandoned async timer polling a stale program.
   for(const program of pending){
    if(!program.program||gl.getProgramParameter(program.program,gl.LINK_STATUS)!==true)throw Error('Graphics shaders could not be linked. Tap RETRY.');
    program.getUniforms?.();
   }
   break;
  }
  // Once shaders were submitted, settle them before releasing a serialized
  // actor queue, even if its selection becomes stale in the meantime.
  await wait(Math.min(pollMs,Math.max(1,timeoutMs-(now()-started))));
 }
 contextValid();
 for(const program of programs){
  if(!program.program||gl.getProgramParameter(program.program,gl.LINK_STATUS)!==true)throw Error('Graphics shaders could not be linked. Tap RETRY.');
 }
 const current=isCurrent();
 emit({phase:current?'compiled':'cancelled',programs:programs.size,completion:fallback?'verified-link-fallback':'parallel-ready'});
 return current;
}

// Await a frame that the caller has already submitted. Even an obsolete frame
// must settle before a serialized warm-up may dispose or upload another actor.
// This proves GPU completion, not visible paint or a physical-phone frame rate.
export async function waitForGPUFrame(renderer,{
 isCurrent=()=>true,timeoutMs=10000,pollMs=16,now=clock,wait=sleep,onStatus=()=>{},
}={}){
 if(typeof renderer?.getContext!=='function')throw new TypeError('A real renderer context is required');
 if(!Number.isFinite(timeoutMs)||timeoutMs<0||!Number.isFinite(pollMs)||pollMs<=0)throw new RangeError('Bounded frame preparation timing required');
 const gl=renderer.getContext(),started=now();
 const contextValid=()=>{if(gl.isContextLost?.())throw Error('Graphics context was lost. Tap RETRY to prepare the game again.');};
 const emit=patch=>{try{onStatus({elapsedMs:Math.max(0,now()-started),...patch});}catch{}};
 const finish=()=>{
  if(typeof gl.finish!=='function')throw Error('Graphics completion could not be verified. Tap RETRY.');
  // Synchronous driver work may block here. There is no detached polling task,
  // and we only accept completion while the actual GL context remains valid.
  gl.finish();contextValid();
 };
 contextValid();
 const fenced=['fenceSync','flush','clientWaitSync','deleteSync'].every(name=>typeof gl[name]==='function');
 if(!fenced){
  finish();const current=isCurrent();
  emit({phase:current?'frame-ready':'cancelled',completion:'finish-without-sync'});return current;
 }
 let sync=null,completion='gpu-fence';
 try{
  sync=gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE,0);
  if(!sync){contextValid();throw Error('Graphics completion fence could not be created. Tap RETRY.');}
  gl.flush();emit({phase:'waiting-for-frame'});
  for(;;){
   contextValid();
   const result=gl.clientWaitSync(sync,0,0);
   if(result===gl.ALREADY_SIGNALED||result===gl.CONDITION_SATISFIED)break;
   if(result===gl.WAIT_FAILED)throw Error('Graphics frame completion failed. Tap RETRY.');
   if(result!==gl.TIMEOUT_EXPIRED)throw Error('Graphics frame completion returned an unknown status. Tap RETRY.');
   if(now()-started>=timeoutMs){finish();completion='finish-after-fence-timeout';break;}
   await wait(Math.min(pollMs,Math.max(1,timeoutMs-(now()-started))));
  }
  contextValid();const current=isCurrent();
  emit({phase:current?'frame-ready':'cancelled',completion});return current;
 }finally{
  if(sync)try{gl.deleteSync(sync);}catch{}
 }
}
