import test from 'node:test';
import assert from 'node:assert/strict';
import {compileRenderer,waitForGPUFrame} from '../src/renderer-compile.js';

function fixture({ready=true,linked=true}={}){
 let time=0,lost=false,compileCalls=0,uniformCalls=0,linkCalls=0;
 const material={},native={linked},program={program:native,isReady:()=>typeof ready==='function'?ready(time):ready,getUniforms(){uniformCalls++;return{};}};
 const waits=[],statuses=[],gl={LINK_STATUS:17,isContextLost:()=>lost,getProgramParameter(p,parameter){assert.equal(parameter,17);assert.equal(p,native);linkCalls++;return p.linked;}};
 const renderer={properties:{get:m=>{assert.equal(m,material);return{currentProgram:program};}},getContext:()=>gl,compile(object,camera,scene){compileCalls++;assert.equal(object,'actor');assert.equal(camera,'camera');assert.equal(scene,'world');return new Set([material]);},compileAsync(){throw Error('The unbounded Three poll must not be invoked');}};
 const options={timeoutMs:40,pollMs:10,now:()=>time,wait:async ms=>{waits.push(ms);time+=ms;},onStatus:status=>statuses.push(status)};
 return{renderer,program,native,options,waits,statuses,setLost:v=>{lost=v;},get time(){return time;},get compileCalls(){return compileCalls;},get uniformCalls(){return uniformCalls;},get linkCalls(){return linkCalls;}};
}
test('ready shader programs require their actual successful LINK_STATUS',async()=>{
 const f=fixture();assert.equal(await compileRenderer(f.renderer,'actor','camera','world',f.options),true);
 assert.equal(f.compileCalls,1);assert.equal(f.linkCalls,1);assert.equal(f.uniformCalls,0);assert.deepEqual(f.waits,[]);assert.equal(f.statuses.at(-1).completion,'parallel-ready');
 const broken=fixture({linked:false});await assert.rejects(compileRenderer(broken.renderer,'actor','camera','world',broken.options),/could not be linked/);
});
test('parallel readiness is polled only until the submitted programs complete',async()=>{
 const f=fixture({ready:t=>t>=20});assert.equal(await compileRenderer(f.renderer,'actor','camera','world',f.options),true);
 assert.deepEqual(f.waits,[10,10]);assert.equal(f.time,20);assert.equal(f.uniformCalls,0);assert.equal(f.statuses.at(-1).completion,'parallel-ready');
});
test('a stuck KHR flag uses a bounded real-link fallback, not an abandoned compileAsync loop',async()=>{
 const f=fixture({ready:false});assert.equal(await compileRenderer(f.renderer,'actor','camera','world',f.options),true);
 assert.deepEqual(f.waits,[10,10,10,10]);assert.equal(f.time,40);assert.equal(f.uniformCalls,1);assert.equal(f.linkCalls,2);assert.equal(f.statuses.at(-1).completion,'verified-link-fallback');
 const calls=f.linkCalls;await Promise.resolve();assert.equal(f.linkCalls,calls,'no detached timer/promise continues polling');
});
test('a stuck unlinked shader or a lost context never becomes a warm success',async()=>{
 const f=fixture({ready:false,linked:false});await assert.rejects(compileRenderer(f.renderer,'actor','camera','world',f.options),/could not be linked/);assert.equal(f.time,40);assert.equal(f.uniformCalls,0);
 const lost=fixture();lost.setLost(true);await assert.rejects(compileRenderer(lost.renderer,'actor','camera','world',lost.options),/context was lost/);assert.equal(lost.compileCalls,0);
 const during=fixture({ready:false});during.options.wait=async()=>during.setLost(true);await assert.rejects(compileRenderer(during.renderer,'actor','camera','world',during.options),/context was lost/);
});
test('stale requests submit nothing, while already submitted stale work settles before releasing its queue',async()=>{
 const before=fixture();assert.equal(await compileRenderer(before.renderer,'actor','camera','world',{...before.options,isCurrent:()=>false}),false);assert.equal(before.compileCalls,0);
 const during=fixture({ready:t=>t>=20});let current=true;const wait=during.options.wait;during.options.wait=async ms=>{current=false;await wait(ms);};
 assert.equal(await compileRenderer(during.renderer,'actor','camera','world',{...during.options,isCurrent:()=>current}),false);
 assert.deepEqual(during.waits,[10,10]);assert.equal(during.linkCalls,1);assert.equal(during.statuses.at(-1).phase,'cancelled');
});
test('missing program evidence and invalid timing fail explicitly',async()=>{
 const f=fixture();f.renderer.properties.get=()=>({});await assert.rejects(compileRenderer(f.renderer,'actor','camera','world',f.options),/program was not prepared/);
 await assert.rejects(compileRenderer({},'actor','camera','world'),/real renderer/);
 const g=fixture();await assert.rejects(compileRenderer(g.renderer,'actor','camera','world',{...g.options,timeoutMs:Infinity}),/Bounded/);
});

function frameFixture(results=['already']){
 let time=0,lost=false;const calls=[],waits=[],statuses=[],sync={};
 const gl={SYNC_GPU_COMMANDS_COMPLETE:1,ALREADY_SIGNALED:2,CONDITION_SATISFIED:3,TIMEOUT_EXPIRED:4,WAIT_FAILED:5,
  isContextLost:()=>lost,
  fenceSync(condition,flags){calls.push('fence');assert.equal(condition,1);assert.equal(flags,0);return sync;},
  flush(){calls.push('flush');},
  clientWaitSync(value,flags,timeout){assert.equal(value,sync);assert.equal(flags,0);assert.equal(timeout,0);calls.push('poll');const result=results.length?results.shift():'timeout';return({already:2,satisfied:3,timeout:4,failed:5,unknown:99})[result];},
  deleteSync(value){assert.equal(value,sync);calls.push('delete');},
  finish(){calls.push('finish');},
 };
 const options={timeoutMs:30,pollMs:10,now:()=>time,wait:async ms=>{waits.push(ms);time+=ms;},onStatus:s=>statuses.push(s)};
 return{gl,renderer:{getContext:()=>gl},calls,waits,statuses,options,setLost:v=>{lost=v;},get time(){return time;}};
}
test('GPU frame readiness requires a real signalled fence and always deletes it',async()=>{
 for(const result of ['already','satisfied']){
  const f=frameFixture([result]);assert.equal(await waitForGPUFrame(f.renderer,f.options),true);
  assert.deepEqual(f.calls,['fence','flush','poll','delete']);assert.deepEqual(f.waits,[]);assert.equal(f.statuses.at(-1).completion,'gpu-fence');
 }
 const f=frameFixture(['timeout','timeout','satisfied']);assert.equal(await waitForGPUFrame(f.renderer,f.options),true);
 assert.deepEqual(f.waits,[10,10]);assert.equal(f.calls.at(-1),'delete');assert.equal(f.calls.includes('finish'),false);
});
test('a fence that never signals has a bounded synchronous finish path with no surviving poll',async()=>{
 const f=frameFixture(['timeout']);assert.equal(await waitForGPUFrame(f.renderer,f.options),true);
 assert.deepEqual(f.waits,[10,10,10]);assert.equal(f.time,30);assert.deepEqual(f.calls.slice(-2),['finish','delete']);assert.equal(f.statuses.at(-1).completion,'finish-after-fence-timeout');
 const count=f.calls.length;await Promise.resolve();assert.equal(f.calls.length,count);
});
test('submitted stale GPU frames settle before returning false, including a stale entry',async()=>{
 const stale=frameFixture(['timeout','satisfied']);assert.equal(await waitForGPUFrame(stale.renderer,{...stale.options,isCurrent:()=>false}),false);
 assert.deepEqual(stale.waits,[10]);assert.deepEqual(stale.calls,['fence','flush','poll','poll','delete']);assert.equal(stale.statuses.at(-1).phase,'cancelled');
 const f=frameFixture(['timeout','satisfied']);let current=true;const wait=f.options.wait;
 assert.equal(await waitForGPUFrame(f.renderer,{...f.options,isCurrent:()=>current,wait:async ms=>{current=false;await wait(ms);}}),false);
 assert.equal(f.calls.at(-1),'delete');
});
test('failed, unknown, lost or missing GPU fence evidence is never a warm success',async()=>{
 for(const value of ['failed','unknown']){const f=frameFixture([value]);await assert.rejects(waitForGPUFrame(f.renderer,f.options),/completion/);assert.equal(f.calls.at(-1),'delete');assert.equal(f.calls.includes('finish'),false);}
 const lost=frameFixture();lost.setLost(true);await assert.rejects(waitForGPUFrame(lost.renderer,lost.options),/context was lost/);assert.deepEqual(lost.calls,[]);
 const during=frameFixture(['timeout']);during.options.wait=async()=>during.setLost(true);await assert.rejects(waitForGPUFrame(during.renderer,during.options),/context was lost/);assert.equal(during.calls.at(-1),'delete');
 const empty=frameFixture();empty.gl.fenceSync=()=>null;await assert.rejects(waitForGPUFrame(empty.renderer,empty.options),/fence could not be created/);assert.deepEqual(empty.calls,[]);
});
test('WebGL without sync APIs uses real finish and still checks context validity',async()=>{
 const f=frameFixture();delete f.gl.fenceSync;assert.equal(await waitForGPUFrame(f.renderer,f.options),true);assert.deepEqual(f.calls,['finish']);assert.equal(f.statuses.at(-1).completion,'finish-without-sync');
 const stale=frameFixture();delete stale.gl.clientWaitSync;assert.equal(await waitForGPUFrame(stale.renderer,{...stale.options,isCurrent:()=>false}),false);assert.deepEqual(stale.calls,['finish']);
 const lost=frameFixture();delete lost.gl.fenceSync;lost.gl.finish=()=>lost.setLost(true);await assert.rejects(waitForGPUFrame(lost.renderer,lost.options),/context was lost/);
 const unsupported=frameFixture();delete unsupported.gl.fenceSync;delete unsupported.gl.finish;await assert.rejects(waitForGPUFrame(unsupported.renderer,unsupported.options),/could not be verified/);
 await assert.rejects(waitForGPUFrame({},{}),/real renderer/);
 const invalid=frameFixture();await assert.rejects(waitForGPUFrame(invalid.renderer,{...invalid.options,timeoutMs:NaN}),/Bounded/);
});
