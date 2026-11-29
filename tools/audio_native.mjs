// Native WebAudio contract check. Importing this helper never starts a browser.
// Use a fresh routine_browser game: audio must still await its first gesture.
import assert from 'node:assert/strict';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import {createRoutineSuite,CHARGED_HOLD} from './routine_browser.mjs';

export async function auditNativeAudio(game,{failSamples=false,failCrowd=false}={}){
  const {page}=game;
  assert.equal(await page.evaluate(()=>window.__game?.audio().ready??false),false,'audio must await a real gesture');
  await page.evaluate(()=>{
    const Audio=window.AudioContext||window.webkitAudioContext;
    const original=Audio.prototype.createGain,nodes=[];
    const probe=window.__audioParamProbe={nodes,starts:[],blocks:[],errors:[]};
    Audio.prototype.createGain=function(...args){const node=original.apply(this,args);nodes.push(node);return node;};
    const analyser=Audio.prototype.createAnalyser;
    Audio.prototype.createAnalyser=function(...args){const node=analyser.apply(this,args);probe.context=this;probe.analyser=node;return node;};
    for(const [factory,kind]of[['createBufferSource','buffer'],['createOscillator','oscillator']]){
      const create=Audio.prototype[factory];
      Audio.prototype[factory]=function(...args){
        const node=create.apply(this,args),context=this,start=node.start;let firstFrequency;
        if(node.frequency){const set=node.frequency.setValueAtTime;node.frequency.setValueAtTime=function(value,...rest){if(firstFrequency==null)firstFrequency=value;return set.call(this,value,...rest);};}
        node.start=function(...args){probe.starts.push({time:args[0]>0?args[0]:context.currentTime,kind,loop:!!node.loop,duration:node.buffer?.duration||null,frequency:firstFrequency??node.frequency?.value??null});return start.apply(node,args);};
        return node;
      };
    }
  });
  if(failSamples)await page.route('**/audio/foley/*.wav',route=>route.fulfill({status:200,contentType:'audio/wav',body:Buffer.from('intentionally invalid WAV: native fallback test')}));
  if(failCrowd)await page.route('**/audio/crowd/*.mp3',route=>route.fulfill({status:200,contentType:'audio/mpeg',body:Buffer.from('intentionally invalid MP3: native crowd fallback test')}));
  const read=()=>page.evaluate(()=>({audio:__game.audio(),mode:__game.state().mode,
    // initAudio creates these three buses before any event gain. This observes
    // their actual AudioParam values; muted/paused flags alone cannot pass.
    buses:__audioParamProbe.nodes.slice(0,3).map(node=>node.gain.value)}));
  const windowSamples=async(count=6,interval=35)=>{
    const samples=[];for(let i=0;i<count;i++){await page.waitForTimeout(interval);samples.push(await read());}return samples;
  };
  const assertSilent=(sample,label)=>{
    assert(sample.audio.rms<.0008,`${label}: analyser still has audible output (${sample.audio.rms})`);
    assert(sample.audio.windGain<.0002,`${label}: real wind gain did not settle`);
    assert(sample.audio.ropeGain<.0002,`${label}: real rope gain did not settle`);
    assert.equal(sample.audio.crowd.voices,0,`${label}: a crowd source survived`);
    assert(sample.audio.crowd.gain<.0002,`${label}: the real crowd gain did not settle`);
  };
  const report=game.audioAudit={kind:failSamples?'six failed Foley decodes':failCrowd?'three failed crowd decodes':'native Foley and CC0 crowd',failSamples,failCrowd,samples:{},continuous:{}};
  await game.start('marina');await game.advance(2);
  await page.waitForFunction(({failed,crowdFailed})=>{
    const audio=__game.audio();return audio.ready&&audio.running==='running'&&audio.foley&&(failed?audio.foley.failed.length===6:audio.foley.loaded===6)
      &&audio.crowd&&(crowdFailed?audio.crowd.failed.length===3:audio.crowd.loaded===3);
  },{failed:failSamples,crowdFailed:failCrowd},{timeout:15000,polling:25});
  report.start=await read();assert.equal(report.start.buses.length,3);
  assert(report.start.buses[0]>.89,'real master bus was not enabled by PLAY');
  assert.equal(report.start.audio.foley.loaded,failSamples?0:6);
  assert.equal(report.start.audio.foley.failed.length,failSamples?6:0);
  assert.equal(report.start.audio.crowd.expected,3);assert.equal(report.start.audio.crowd.loaded,failCrowd?0:3);
  // The audio render thread keeps sampling while main-thread photo/render work
  // blocks CDP. Outputs are explicitly zero, so this is an observational tap,
  // not a second audible copy of the mix or a modification to application code.
  await page.evaluate(async()=>{
    const probe=__audioParamProbe,context=probe.context;
    const source=`class NativeAudioProbe extends AudioWorkletProcessor{
      constructor(){super();this.peak=0;this.sum=0;this.count=0;this.frames=0;this.start=0;}
      process(inputs,outputs){
        const channels=inputs[0]||[];if(!this.frames)this.start=currentTime;
        for(const channel of channels)for(const v of channel){this.peak=Math.max(this.peak,Math.abs(v));this.sum+=v*v;this.count++;}
        this.frames+=channels[0]?.length||128;
        for(const output of outputs)for(const channel of output)channel.fill(0);
        if(this.frames>=1024){this.port.postMessage({start:this.start,end:currentTime+128/sampleRate,peak:this.peak,rms:Math.sqrt(this.sum/Math.max(1,this.count)),frames:this.frames});this.peak=this.sum=this.count=this.frames=0;}
        return true;
      }
    }registerProcessor('native-audio-probe',NativeAudioProbe);`;
    const url=URL.createObjectURL(new Blob([source],{type:'text/javascript'}));
    try{await context.audioWorklet.addModule(url);}finally{URL.revokeObjectURL(url);}
    const tap=probe.tap=new AudioWorkletNode(context,'native-audio-probe');
    tap.port.onmessage=event=>{probe.blocks.push(event.data);if(probe.blocks.length>5000)probe.blocks.shift();};
    tap.onprocessorerror=()=>probe.errors.push('AudioWorklet processor error');
    probe.analyser.connect(tap);tap.connect(context.destination);
  });
  const launch=await game.launch(CHARGED_HOLD);assert.equal(launch.flight.state,'fly');
  report.samples.launch=await windowSamples();
  const released=report.samples.launch.at(-1);
  assert(released.audio.foley.releases>report.start.audio.foley.releases,'native departure did not reach the audio hook');
  if(!failSamples)assert(released.audio.foley.played>report.start.audio.foley.played,'departure did not play any decoded source');
  assert(report.samples.launch.some(s=>s.audio.peak>.002),'real launch has no audio output');
  assert(released.audio.windTarget>0&&released.audio.windGain>0,'real flight did not drive the wind AudioParam');

  await game.click('#pauseBtn');await game.advance(1);
  report.samples.pause=await windowSamples(12);
  report.paused=report.samples.pause.at(-1);assert.equal(report.paused.mode,'paused');
  assert(report.paused.buses[2]<.0002,'pause did not silence the actual SFX bus');
  assertSilent(report.paused,'pause');assert.equal(report.paused.audio.foley.voices,0);

  // Use the actual settings controls while paused, then resume the same flight
  // muted. Simulation time remains frozen while WebAudio's real clock settles.
  await game.click('#pauseSettingsBtn');await game.click('#muteBtn');await game.click('#settingsClose');await game.click('#resumeBtn');await game.advance(2);
  report.samples.mute=await windowSamples(8);
  report.muted=report.samples.mute.at(-1);assert.equal(report.muted.mode,'playing');assert.equal(report.muted.audio.muted,true);
  assert.equal(report.muted.buses[0],0,'mute changed a flag without setting the actual master AudioParam');
  assert(report.muted.audio.windTarget>0,'mute must be tested during real flight, not idle');assertSilent(report.muted,'mute');

  await game.click('#pauseBtn');await game.advance(1);await game.click('#pauseSettingsBtn');await game.click('#muteBtn');await game.click('#settingsClose');await game.click('#resumeBtn');await game.advance(2);
  report.resumed=await read();assert.equal(report.resumed.audio.muted,false);assert(report.resumed.buses[0]>.89);
  const catchesBefore=report.resumed.audio.foley.catches,playedBefore=report.resumed.audio.foley.played,crowdBefore=report.resumed.audio.crowd.applause;
  report.contactBefore=await page.evaluate(()=>({time:__audioParamProbe.context.currentTime,sourceIndex:__audioParamProbe.starts.length}));
  await game.advance(300,'land');report.landed=await game.read();assert.equal(report.landed.state,'swing');assert.equal(report.landed.active,1);
  report.samples.catch=await windowSamples();report.caught=report.samples.catch.at(-1);
  report.continuous.catch=await page.evaluate(({sourceIndex,failSamples})=>{
    const probe=__audioParamProbe,events=probe.starts.slice(sourceIndex);
    const candidates=failSamples?events.filter(event=>event.kind==='oscillator'&&event.frequency>=97&&event.frequency<=119):events.filter(event=>event.kind==='buffer'&&!event.loop);
    const onset=Math.min(...candidates.map(event=>event.time)),end=onset+.35;
    const blocks=probe.blocks.filter(block=>block.end>=onset-.015&&block.start<=end);
    const total=blocks.reduce((sum,block)=>sum+block.frames,0);
    return {definition:'Post-limiter PCM measured on the audio render thread; source.start provides the real contact time.',anchor:failSamples?'physical catch body oscillator start':'decoded catch Foley source starts',onset:Number.isFinite(onset)?onset:null,end:Number.isFinite(end)?end:null,readAt:probe.context.currentTime,
      delayAfterOnset:probe.context.currentTime-onset,events,blocks,peak:Math.max(0,...blocks.map(block=>block.peak)),rms:Math.sqrt(blocks.reduce((sum,block)=>sum+block.rms*block.rms*block.frames,0)/Math.max(1,total)),errors:[...probe.errors]};
  },{sourceIndex:report.contactBefore.sourceIndex,failSamples});
  assert(report.caught.audio.foley.catches>catchesBefore,'actual reception missed its audio hook');
  assert(report.caught.audio.crowd.applause>crowdBefore,'actual reception missed its crowd hook');
  if(!failSamples)assert(report.caught.audio.foley.played>playedBefore,'actual reception did not play decoded Foley');
  else assert.equal(report.caught.audio.foley.played,0,'the invalid assets unexpectedly played');
  assert(report.continuous.catch.onset!=null,'actual contact has no identifiable native source start');
  assert.deepEqual(report.continuous.catch.errors,[]);
  assert(report.continuous.catch.blocks.length>0,'continuous audio probe missed the contact window');
  assert(report.continuous.catch.peak>.002,'actual reception/fallback has no audio output in its continuous contact window');
  assert(report.continuous.catch.peak<.999,'continuous native contact output clipped');
  for(const samples of Object.values(report.samples))for(const sample of samples){
    assert(sample.audio.foley.voices<=12&&sample.audio.foley.maxVoices<=12,'Foley voice pool exceeded12');
    assert(sample.audio.crowd.voices<=3&&sample.audio.crowd.maxVoices<=3,'crowd voice pool exceeded3');
    assert(sample.audio.peak<.999,'native output clipped');
  }
  const boosBefore=report.caught.audio.crowd.boos;
  await game.click('#pauseBtn');await game.advance(1);await game.click('#diveBtn');await game.advance(2);
  report.samples.fall=await windowSamples();report.fall=report.samples.fall.at(-1);
  assert.equal(report.fall.audio.crowd.boos,boosBefore+1,'a real DIVE must produce one audience reaction');
  await game.advance(5);assert.equal((await read()).audio.crowd.boos,boosBefore+1,'per-frame falling must not replay the boo');
  if(failCrowd)assert(report.fall.audio.crowd.fallbackPlayed>=2,'failed applause and boo decodes must use the explicit synthetic fallback');
  assert(report.samples.fall.some(sample=>sample.audio.peak>.002),'the actual fall reaction has no native audio output');
  await game.click('#pauseBtn');await game.advance(1);await page.waitForTimeout(450);
  report.settled=await read();assert.equal(report.settled.audio.foley.voices,0);assertSilent(report.settled,'final pause');
  // HOME must silence the buses itself: the engine has no menu frame anymore.
  // Keep native rAF controlled and do not advance between PAUSE and HOME, so a
  // previous paused frame cannot accidentally perform the required cleanup.
  await game.click('#resumeBtn');await game.advance(2);
  report.samples.beforeHome=await windowSamples(6);report.beforeHome=report.samples.beforeHome.at(-1);
  assert(report.beforeHome.audio.windGain>.0005,'HOME silence must begin with actual active wind');
  await game.click('#pauseBtn');await game.click('#pauseMenuBtn');
  const frozen=await page.evaluate(()=>__game.loop());await page.waitForTimeout(500);
  report.home=await read();assert.equal(report.home.mode,'menu');assertSilent(report.home,'HOME without a menu frame');
  assert(report.home.buses[1]<.0003,'HOME left the actual music bus audible');
  assert.deepEqual(await page.evaluate(()=>__game.loop()),frozen,'HOME needed another engine frame to silence audio');
  await page.evaluate(()=>{const probe=__audioParamProbe;probe.analyser.disconnect(probe.tap);probe.tap.disconnect();probe.tap.port.close();});
  assert.deepEqual(game.errors,[]);report.status='PASS';return report;
}

async function main(){
  const suite=await createRoutineSuite(process.argv[2],process.argv[3],'native-audio');let game;
  try{
    for(const options of[{},{failSamples:true},{failCrowd:true}]){
      game=await suite.open('marc',true,{fullfx:true});
      const row={kind:options.failSamples?'invalid Foley decode fallback':options.failCrowd?'invalid crowd decode fallback':'native Foley and crowd'};suite.report.runs.push(row);
      try{Object.assign(row,await auditNativeAudio(game,options));}catch(error){Object.assign(row,game.audioAudit||{},{status:'FAIL',error:error.message});throw error;}
      await game.context.close();game=null;
    }
  }catch(error){suite.report.failures.push(error.message);console.error(error.stack);}
  finally{await game?.context.close();await suite.finish();}
}
if(process.argv[1]&&import.meta.url===pathToFileURL(path.resolve(process.argv[1])).href)await main();
