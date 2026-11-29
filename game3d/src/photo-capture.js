// Enqueue the default-framebuffer copy in the render task. Only the fence wait,
// CPU readback and PNG encoding are deferred; preserveDrawingBuffer can be off.
// This module deliberately has no renderer/Three import or startup side effect.
export function flipPhotoRows(bytes,width,height){
  const stride=width*4,row=new Uint8Array(stride);
  for(let y=0;y<Math.floor(height/2);y++){
    const top=y*stride,bottom=(height-1-y)*stride;
    row.set(bytes.subarray(top,top+stride));bytes.copyWithin(top,bottom,bottom+stride);bytes.set(row,bottom);
  }
  return bytes;
}

function encodePhotoPixels(bytes,width,height){
  let canvas=typeof OffscreenCanvas==='function'?new OffscreenCanvas(width,height):null;
  let context=canvas?.getContext('2d',{alpha:false,willReadFrequently:true});
  if(!context&&typeof document!=='undefined'){
    canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;context=canvas.getContext('2d',{alpha:false,willReadFrequently:true});
  }
  if(!context)throw Error('Photo encoder is unavailable');
  const image=context.createImageData(width,height);image.data.set(bytes);context.putImageData(image,0,0);
  if(canvas.convertToBlob)return canvas.convertToBlob({type:'image/png'});
  return new Promise(resolve=>canvas.toBlob(resolve,'image/png'));
}

export function createPhotoCapture(renderer,{pollIntervalMs=12,timeoutMs=5000,onError=()=>{},
  now=()=>performance.now(),setTimer=setTimeout,clearTimer=clearTimeout,encodePixels=encodePhotoPixels}={}){
  let gl=null;try{gl=renderer.getContext();}catch{}
  const canvas=renderer.domElement;
  const pboSupported=!!gl&&typeof gl.fenceSync==='function'&&typeof gl.clientWaitSync==='function'&&typeof gl.getBufferSubData==='function'&&gl.PIXEL_PACK_BUFFER!==undefined;
  const interval=Math.max(4,Math.min(100,pollIntervalMs)),timeout=Math.max(50,timeoutMs);
  let buffer=null,capacity=0,pixels=null,inflight=null,disposed=false,last=null,sequence=0;
  const counters={requests:0,captures:0,reused:0,completed:0,errors:0,cancelled:0,fallbacks:0,contextLosses:0,pboAllocations:0,pboDeletes:0,fenceDeletes:0};
  const current=job=>inflight===job&&!job.finished;
  function deleteFence(job){
    if(job.fence){try{gl.deleteSync(job.fence);}catch{}job.fence=null;counters.fenceDeletes++;}
  }
  function deleteBuffer(){
    if(buffer){try{gl.deleteBuffer(buffer);}catch{}buffer=null;capacity=0;counters.pboDeletes++;}
  }
  function finish(job,blob,state,error=null){
    if(!current(job))return;
    job.finished=true;if(job.timer!==null)clearTimer(job.timer);job.timer=null;deleteFence(job);
    if(state!=='complete')deleteBuffer();
    job.timing.totalWallMs=now()-job.started;last={...job.timing,state,error:error?.message||null};inflight=null;
    if(blob)counters.completed++;
    else if(state==='cancelled')counters.cancelled++;
    else{counters.errors++;try{onError(error||Error('Photo capture failed'));}catch{}}
    job.resolve(blob||null);
  }
  function fail(job,error){finish(job,null,'failed',error instanceof Error?error:Error(String(error)));}
  function checkError(){if(gl.getError){const error=gl.getError();if(error!==gl.NO_ERROR)throw Error(`Photo WebGL error ${error}`);}}
  function encode(job,bytes){
    const flipStart=now();flipPhotoRows(bytes,job.width,job.height);job.timing.flipMs=now()-flipStart;
    const encodeStart=now();job.timing.phase='encoding';
    let promise;try{promise=encodePixels(bytes,job.width,job.height);}catch(error){fail(job,error);return;}
    Promise.resolve(promise).then(blob=>{
      if(!current(job))return;job.timing.encodeMs=now()-encodeStart;
      if(!blob||blob.type!=='image/png'){fail(job,Error('Photo encoder returned no PNG'));return;}
      finish(job,blob,'complete');
    },error=>{if(current(job))fail(job,error);});
  }
  function poll(job){
    if(!current(job))return;job.timer=null;
    try{
      if(gl.isContextLost?.())throw Error('Photo WebGL context lost');
      if(now()-job.started>timeout)throw Error('Photo GPU wait timed out');
      const pollStart=now(),status=gl.clientWaitSync(job.fence,0,0);job.timing.pollMs+=now()-pollStart;job.timing.polls++;
      if(status===gl.TIMEOUT_EXPIRED){job.timer=setTimer(()=>poll(job),interval);return;}
      if(status!==gl.ALREADY_SIGNALED&&status!==gl.CONDITION_SATISFIED)throw Error('Photo GPU fence failed');
      job.timing.waitMs=now()-job.enqueued;
      const readStart=now(),binding=gl.getParameter(gl.PIXEL_PACK_BUFFER_BINDING);
      if(!pixels||pixels.byteLength!==job.bytes)pixels=new Uint8Array(job.bytes);
      try{gl.bindBuffer(gl.PIXEL_PACK_BUFFER,buffer);gl.getBufferSubData(gl.PIXEL_PACK_BUFFER,0,pixels);checkError();}
      finally{gl.bindBuffer(gl.PIXEL_PACK_BUFFER,binding);}
      job.timing.readbackMs=now()-readStart;deleteFence(job);encode(job,pixels);
    }catch(error){fail(job,error);}
  }
  function enqueue(job){
    const start=now();
    const oldFramebuffer=gl.getParameter(gl.READ_FRAMEBUFFER_BINDING),oldReadBuffer=gl.getParameter(gl.READ_BUFFER),oldPBO=gl.getParameter(gl.PIXEL_PACK_BUFFER_BINDING);
    const packEnums=[gl.PACK_ALIGNMENT,gl.PACK_ROW_LENGTH,gl.PACK_SKIP_ROWS,gl.PACK_SKIP_PIXELS],packValues=packEnums.map(value=>gl.getParameter(value));
    let defaultReadBuffer=oldReadBuffer;
    try{
      gl.bindFramebuffer(gl.READ_FRAMEBUFFER,null);
      if(oldFramebuffer!==null)defaultReadBuffer=gl.getParameter(gl.READ_BUFFER);
      gl.readBuffer(gl.BACK);
      packEnums.forEach((value,index)=>gl.pixelStorei(value,index===0?1:0));
      if(!buffer){buffer=gl.createBuffer();if(!buffer)throw Error('Photo PBO allocation failed');counters.pboAllocations++;}
      gl.bindBuffer(gl.PIXEL_PACK_BUFFER,buffer);
      if(capacity<job.bytes){gl.bufferData(gl.PIXEL_PACK_BUFFER,job.bytes,gl.STREAM_READ);capacity=job.bytes;}
      // Offset zero selects the PBO overload. Reading must happen now, before
      // the browser discards the non-preserved default drawing buffer.
      gl.readPixels(0,0,job.width,job.height,gl.RGBA,gl.UNSIGNED_BYTE,0);
      job.fence=gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE,0);if(!job.fence)throw Error('Photo GPU fence allocation failed');
      gl.flush();
    }finally{
      gl.bindBuffer(gl.PIXEL_PACK_BUFFER,oldPBO);packEnums.forEach((value,index)=>gl.pixelStorei(value,packValues[index]));
      gl.readBuffer(defaultReadBuffer);gl.bindFramebuffer(gl.READ_FRAMEBUFFER,oldFramebuffer);gl.readBuffer(oldReadBuffer);
      job.timing.enqueueMs=now()-start;
    }
    job.enqueued=now();job.timing.phase='waiting';job.timer=setTimer(()=>poll(job),interval);
  }
  function fallback(job){
    counters.fallbacks++;job.timing.phase='canvas-fallback';
    if(!canvas?.toBlob){fail(job,Error('Canvas photo capture is unavailable'));return;}
    const start=now();
    try{canvas.toBlob(blob=>{
      if(!current(job))return;job.timing.encodeMs=now()-start;
      if(!blob||blob.type!=='image/png'){fail(job,Error('Canvas photo capture returned no PNG'));return;}finish(job,blob,'complete');
    },'image/png');}catch(error){fail(job,error);}
    finally{job.timing.enqueueMs=now()-start;}
  }
  function capture(){
    counters.requests++;
    if(disposed)return Promise.resolve(null);
    if(inflight){counters.reused++;return inflight.promise;}
    let resolve;const promise=new Promise(done=>{resolve=done;});
    const width=gl?.drawingBufferWidth||canvas?.width,height=gl?.drawingBufferHeight||canvas?.height;
    const job={id:++sequence,promise,resolve,width,height,bytes:width*height*4,started:now(),enqueued:0,timer:null,fence:null,finished:false,
      timing:{id:sequence,mode:pboSupported?'pbo':'canvas',width,height,phase:'enqueue',enqueueMs:0,polls:0,pollMs:0,waitMs:0,readbackMs:0,flipMs:0,encodeMs:0}};
    inflight=job;counters.captures++;
    try{
      if(!Number.isInteger(width)||!Number.isInteger(height)||width<=0||height<=0)throw Error('Photo drawing buffer is empty');
      if(gl?.isContextLost?.())throw Error('Photo WebGL context lost');
      if(pboSupported)enqueue(job);else fallback(job);
    }catch(error){fail(job,error);}
    return promise;
  }
  function cancel(){const pending=!!inflight;if(inflight)finish(inflight,null,'cancelled');else deleteBuffer();pixels=null;return pending;}
  function contextLost(){counters.contextLosses++;if(inflight)fail(inflight,Error('Photo WebGL context lost'));else deleteBuffer();pixels=null;}
  function contextRestored(){if(inflight)fail(inflight,Error('Photo WebGL context restored during capture'));else deleteBuffer();pixels=null;}
  canvas?.addEventListener?.('webglcontextlost',contextLost);canvas?.addEventListener?.('webglcontextrestored',contextRestored);
  return{capture,cancel,dispose(){cancel();disposed=true;canvas?.removeEventListener?.('webglcontextlost',contextLost);canvas?.removeEventListener?.('webglcontextrestored',contextRestored);},
    stats:()=>({...counters,mode:pboSupported?'pbo':'canvas',busy:!!inflight,disposed,cachedBufferBytes:capacity,last:last?{...last}:null,
      pending:inflight?{...inflight.timing}:null})};
}
