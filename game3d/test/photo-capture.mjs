import test from 'node:test';
import assert from 'node:assert/strict';
import {createPhotoCapture,flipPhotoRows} from '../src/photo-capture.js';

function fixture(statuses=[]){
  let time=0,id=0;const timers=new Map(),calls=[],deletedBuffers=[],deletedFences=[],listeners=new EventTarget();
  const oldFramebuffer={externalFramebuffer:true},oldPBO={externalBuffer:true},framebufferReads=new Map([[null,77],[oldFramebuffer,91]]);
  let framebuffer=oldFramebuffer,pbo=oldPBO,lost=false,serial=0,error=0;
  const pack=new Map([[31,8],[32,17],[33,2],[34,3]]),raw=new Uint8Array([255,0,0,255,255,0,0,255,0,0,255,255,0,0,255,255]);
  const canvas=Object.assign(listeners,{width:2,height:2});
  const gl={READ_FRAMEBUFFER:21,READ_FRAMEBUFFER_BINDING:22,READ_BUFFER:23,PIXEL_PACK_BUFFER:24,PIXEL_PACK_BUFFER_BINDING:25,
    PACK_ALIGNMENT:31,PACK_ROW_LENGTH:32,PACK_SKIP_ROWS:33,PACK_SKIP_PIXELS:34,BACK:41,STREAM_READ:42,RGBA:43,UNSIGNED_BYTE:44,SYNC_GPU_COMMANDS_COMPLETE:45,
    TIMEOUT_EXPIRED:51,ALREADY_SIGNALED:52,CONDITION_SATISFIED:53,WAIT_FAILED:54,NO_ERROR:0,drawingBufferWidth:2,drawingBufferHeight:2,
    isContextLost:()=>lost,
    getParameter(key){if(key===22)return framebuffer;if(key===23)return framebufferReads.get(framebuffer);if(key===25)return pbo;return pack.get(key);},
    bindFramebuffer(target,value){assert.equal(target,21,'helper touched DRAW_FRAMEBUFFER');framebuffer=value;},
    readBuffer(value){framebufferReads.set(framebuffer,value);},
    pixelStorei(key,value){pack.set(key,value);},
    createBuffer(){calls.push('createBuffer');return{id:++serial};},deleteBuffer(value){deletedBuffers.push(value);},
    bindBuffer(target,value){assert.equal(target,24);pbo=value;},
    bufferData(target,bytes,usage){assert.equal(target,24);assert.equal(usage,42);pbo.data=new Uint8Array(bytes);calls.push('bufferData');},
    readPixels(x,y,w,h,format,type,offset){
      assert.equal(framebuffer,null);assert.equal(framebufferReads.get(null),41);assert.deepEqual([...pack.values()],[1,0,0,0]);
      assert.deepEqual([x,y,w,h,format,type,offset],[0,0,2,2,43,44,0]);assert.notEqual(pbo,oldPBO);pbo.data.set(raw);calls.push('readPixels');
    },
    fenceSync(condition,flags){assert.equal(condition,45);assert.equal(flags,0);calls.push('fence');return{id:++serial};},
    flush(){calls.push('flush');},deleteSync(value){deletedFences.push(value);},
    clientWaitSync(sync,flags,timeout){assert(sync);assert.equal(flags,0);assert.equal(timeout,0);calls.push('poll');return statuses.length?statuses.shift():53;},
    getBufferSubData(target,offset,bytes){assert.equal(target,24);assert.equal(offset,0);bytes.set(pbo.data.subarray(0,bytes.length));calls.push('readback');},
    getError(){calls.push('getError');const value=error;error=0;return value;},
  };
  const encoded=[];
  const options={now:()=>time,pollIntervalMs:10,timeoutMs:50,
    setTimer(fn,delay){timers.set(++id,{fn,delay});return id;},clearTimer:key=>timers.delete(key),
    encodePixels(bytes,width,height){encoded.push({bytes:new Uint8Array(bytes),width,height});return Promise.resolve(new Blob([bytes],{type:'image/png'}));}};
  const capture=createPhotoCapture({getContext:()=>gl,domElement:canvas},options);
  const tick=(advance=10)=>{const [key,entry]=timers.entries().next().value||[];assert(entry,'expected a scheduled poll');timers.delete(key);time+=advance;entry.fn();};
  const originalState=()=>{assert.equal(framebuffer,oldFramebuffer);assert.equal(framebufferReads.get(oldFramebuffer),91);assert.equal(framebufferReads.get(null),77);assert.equal(pbo,oldPBO);assert.deepEqual([...pack.values()],[8,17,2,3]);};
  return{gl,canvas,options,capture,calls,encoded,raw,timers,tick,originalState,deletedBuffers,deletedFences,
    lose(){lost=true;canvas.dispatchEvent(new Event('webglcontextlost'));},restore(){lost=false;canvas.dispatchEvent(new Event('webglcontextrestored'));},
    setError:value=>{error=value;}};
}

test('row flipping preserves channels, alpha and the middle row',()=>{
  const bytes=new Uint8Array([1,2,3,4,5,6,7,8,9,10,11,12]);
  assert.equal(flipPhotoRows(bytes,1,3),bytes);assert.deepEqual([...bytes],[9,10,11,12,5,6,7,8,1,2,3,4]);
});

test('gameplay framebuffer PBO captures now, waits without busy work, restores GL state and reads only after signal',async()=>{
  const f=fixture([51,53]),promise=f.capture.capture();assert.equal(f.capture.capture(),promise);
  f.originalState();assert.deepEqual(f.calls,['createBuffer','bufferData','readPixels','fence','flush']);
  // The displayed default framebuffer can be discarded before the async poll.
  f.raw.fill(0);f.tick();assert.equal(f.encoded.length,0);assert(!f.calls.includes('readback'));
  f.tick();const blob=await promise;assert.equal(blob.type,'image/png');f.originalState();
  assert.deepEqual([...f.encoded[0].bytes],[0,0,255,255,0,0,255,255,255,0,0,255,255,0,0,255]);
  assert.equal(f.capture.stats().last.polls,2);assert.equal(f.capture.stats().reused,1);assert.equal(f.deletedFences.length,1);assert.equal(f.deletedBuffers.length,0);
  assert(f.calls.indexOf('getError')>f.calls.indexOf('readback'),'enqueue performed a blocking error query');
  f.capture.dispose();assert.equal(f.deletedBuffers.length,1);
});

test('completed captures reuse one PBO and buffer allocation',async()=>{
  const f=fixture();for(let i=0;i<3;i++){const promise=f.capture.capture();f.tick();assert(await promise);}
  assert.equal(f.capture.stats().pboAllocations,1);assert.equal(f.calls.filter(c=>c==='bufferData').length,1);
  assert.equal(f.deletedFences.length,3);f.capture.cancel();assert.equal(f.deletedBuffers.length,1);
});

test('cancel clears timers/resources, resolves null and an old callback cannot affect a new capture',async()=>{
  const f=fixture(),first=f.capture.capture(),stale=[...f.timers.values()][0].fn;
  assert(f.capture.cancel());assert.equal(await first,null);assert.equal(f.timers.size,0);assert.equal(f.deletedFences.length,1);assert.equal(f.deletedBuffers.length,1);
  const next=f.capture.capture();stale();assert(f.capture.stats().busy);f.tick();assert(await next);assert.equal(f.capture.stats().completed,1);f.capture.dispose();
});

test('an unsignalled fence times out with cleanup and no CPU readback',async()=>{
  const f=fixture(Array(10).fill(51)),promise=f.capture.capture();for(let i=0;i<6;i++)f.tick();
  assert.equal(await promise,null);assert.equal(f.timers.size,0);assert(!f.calls.includes('readback'));
  assert.match(f.capture.stats().last.error,/timed out/);assert.equal(f.deletedFences.length,1);assert.equal(f.deletedBuffers.length,1);f.originalState();
});

test('WAIT_FAILED and readback errors resolve safely and restore the caller buffer',async()=>{
  for(const failure of ['fence','readback']){
    const f=fixture(failure==='fence'?[54]:[]);if(failure==='readback')f.gl.getBufferSubData=()=>{throw Error('readback failed');};
    const promise=f.capture.capture();f.tick();assert.equal(await promise,null);assert.equal(f.capture.stats().errors,1);assert.equal(f.deletedBuffers.length,1);f.originalState();
  }
});

test('readPixels exceptions restore every binding before reporting a failed capture',async()=>{
  const f=fixture();f.gl.readPixels=()=>{throw Error('invalid read');};assert.equal(await f.capture.capture(),null);f.originalState();assert.equal(f.timers.size,0);assert.equal(f.deletedBuffers.length,1);
});

test('context loss invalidates idle cached buffers and pending encodes, including after restoration',async()=>{
  const f=fixture();const first=f.capture.capture();f.tick();assert(await first);f.lose();assert.equal(f.capture.stats().cachedBufferBytes,0);f.restore();
  const second=f.capture.capture();f.tick();assert(await second);assert.equal(f.capture.stats().pboAllocations,2);
  f.capture.dispose();const losses=f.capture.stats().contextLosses;f.lose();assert.equal(f.capture.stats().contextLosses,losses,'disposed helper retained event listeners');
  const g=fixture();let encodeDone;g.options.encodePixels=()=>new Promise(resolve=>{encodeDone=resolve;});
  // The injected encoder is fixed when creating the helper, so create another
  // helper on the same controlled context for the pending-encode cancellation.
  g.capture.dispose();const helper=createPhotoCapture({getContext:()=>g.gl,domElement:g.canvas},g.options),pending=helper.capture();g.tick();g.lose();
  assert.equal(await pending,null);encodeDone(new Blob(['late'],{type:'image/png'}));await Promise.resolve();assert.equal(helper.stats().completed,0);assert.equal(helper.stats().busy,false);helper.dispose();
});

test('loss while waiting and encoder rejection clean up without rejecting the game promise',async()=>{
  const f=fixture();const pending=f.capture.capture();f.lose();assert.equal(await pending,null);assert.equal(f.timers.size,0);assert.equal(f.deletedFences.length,1);
  const g=fixture();g.capture.dispose();const helper=createPhotoCapture({getContext:()=>g.gl,domElement:g.canvas},{...g.options,encodePixels:()=>Promise.reject(Error('encoder failed'))});
  const promise=helper.capture();g.tick();assert.equal(await promise,null);assert.match(helper.stats().last.error,/encoder failed/);assert.equal(helper.stats().cachedBufferBytes,0);helper.dispose();
});

test('WebGL1 fallback is one in flight, validates PNG and ignores callbacks after cancellation',async()=>{
  let callback;const canvas={width:2,height:2,toBlob(fn,type){assert.equal(type,'image/png');callback=fn;}};
  const helper=createPhotoCapture({domElement:canvas,getContext:()=>({})});
  const first=helper.capture();assert.equal(helper.capture(),first);callback(new Blob(['png'],{type:'image/png'}));assert(await first);
  const second=helper.capture();helper.cancel();callback(new Blob(['late'],{type:'image/png'}));assert.equal(await second,null);
  const third=helper.capture();callback(new Blob(['wrong'],{type:'image/jpeg'}));assert.equal(await third,null);assert.equal(helper.stats().completed,1);assert.equal(helper.stats().fallbacks,3);helper.dispose();assert.equal(await helper.capture(),null);
});

test('gameplay capture does not read pixels or encode welcome illustrations before a real capture request',()=>{
 const f=fixture();assert.deepEqual(f.calls,[]);assert.deepEqual(f.encoded,[]);assert.equal(f.capture.stats().requests,0);f.capture.dispose();
});
