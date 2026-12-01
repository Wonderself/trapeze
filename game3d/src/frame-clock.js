import {PHYSICS_DT} from './flight.js';

// Accept a bounded amount of real elapsed time, then schedule the unchanged
// 120 Hz solver. At 10 FPS a 0.28 s hold must still charge in 0.28 real seconds.
// Paused/menu/over frames discard physical debt instead of catching it up later.
export function createFixedStepClock({step=PHYSICS_DT,maxElapsed=.1,maxSteps=12}={}){
 if(!Number.isFinite(step)||step<=0||!Number.isFinite(maxElapsed)||maxElapsed<=0||!Number.isInteger(maxSteps)||maxSteps<1||maxElapsed>step*maxSteps+1e-12)throw new RangeError('A finite bounded fixed-step clock is required');
 let last=null,remainder=0;
 return{
  reset(now=null){
   if(now!==null&&!Number.isFinite(now))throw new TypeError('A finite frame timestamp is required');
   last=now;remainder=0;
  },
  advance(now,{running=true,timeScale=1}={}){
   if(!Number.isFinite(now)||!Number.isFinite(timeScale)||timeScale<0||timeScale>1)throw new RangeError('Finite timestamp and a time scale from zero to one required');
   const rawElapsed=last===null?0:(now-last)/1000;last=now;
   const elapsed=Math.max(0,Math.min(rawElapsed,maxElapsed));
   if(!running||rawElapsed<0)remainder=0;
   if(running&&rawElapsed>=0)remainder+=elapsed*timeScale;
   const steps=running?Math.min(maxSteps,Math.floor((remainder+step*1e-8)/step)):0;
   remainder=Math.max(0,remainder-steps*step);
   return{elapsed,steps,step,remainder,alpha:remainder/step,droppedElapsed:Math.max(0,rawElapsed-elapsed)};
  },
  snapshot:()=>({last,remainder,step,maxElapsed,maxSteps}),
 };
}
