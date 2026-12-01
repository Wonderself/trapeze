// Exercise the production scheduling boundary, including starts requested from
// inside controller polling. No scene, fake game implementation or WebGL.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import {test} from 'node:test';
import {createFixedStepClock} from '../src/frame-clock.js';
const source=readFileSync(new URL('../src/main.js',import.meta.url),'utf8');
function section(start,end){const a=source.indexOf(start),b=source.indexOf(end,a);assert(a>=0&&b>a,`missing production loop ${start}`);return source.slice(a,b);}
function setup(){
 const queue=new Map();let id=0,time=100,calls=0,action=()=>{};
 const context=vm.createContext({createFixedStepClock,performance:{now:()=>time},G:{mode:'menu'},
  requestAnimationFrame:callback=>{queue.set(++id,callback);return id;},cancelAnimationFrame:key=>queue.delete(key),
  updateFrame:now=>{calls++;action(now);}});
 vm.runInContext(section('const frameClock=', 'const stage =')+section('function frame(now)', 'function updateFrame(now)'),context);
 return{context,queue,setAction:fn=>action=fn,setTime:value=>time=value,run:code=>vm.runInContext(code,context),calls:()=>calls,
  flush(now=116){const next=queue.entries().next().value;assert(next,'no scheduled frame');queue.delete(next[0]);next[1](now);}};
}
test('welcome has no frame, play owns one callback, and nested controller starts cannot double the loop',()=>{
 const h=setup();assert.equal(h.queue.size,0);h.run("G.mode='playing';startLoop();startLoop();");assert.equal(h.queue.size,1);
 h.setAction(()=>h.run('startLoop();startLoop();'));h.flush();assert.equal(h.calls(),1);assert.equal(h.queue.size,1);
 h.flush(132);assert.equal(h.calls(),2);assert.equal(h.queue.size,1);
 h.setAction(()=>h.run("G.mode='paused';startLoop();"));h.flush(148);assert.equal(h.queue.size,1,'paused controller polling keeps one callback');
});
test('Home cancels a waiting callback and an in-frame Home cannot rearm it',()=>{
 const h=setup();h.run("G.mode='playing';startLoop();G.mode='menu';stopLoop();");assert.equal(h.queue.size,0);
 h.run("G.mode='playing';startLoop();");h.setAction(()=>h.run("G.mode='menu';stopLoop();"));h.flush();assert.equal(h.queue.size,0);assert.equal(h.run('frameExecuting'),false);
});
test('a later Play resets elapsed time and accumulator; a frame error leaves no duplicate callback',()=>{
 const h=setup();h.run("frameClock.reset(0);frameClock.advance(4);G.mode='playing';startLoop();");assert.equal(h.run('frameClock.snapshot().remainder'),0);assert.equal(h.run('frameClock.snapshot().last'),100);
 h.setAction(()=>{throw new Error('renderer failed');});assert.throws(()=>h.flush(),/renderer failed/);assert.equal(h.queue.size,0);assert.equal(h.run('frameExecuting'),false);
 h.setTime(10000);h.run('startLoop();');assert.equal(h.run('frameClock.snapshot().last'),10000);assert.equal(h.queue.size,1);
});
