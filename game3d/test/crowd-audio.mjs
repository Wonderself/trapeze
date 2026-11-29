import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';

class Param{
  constructor(value=0){this.value=value;}
  cancelScheduledValues(){}
  setValueAtTime(value){this.value=value;}
  setTargetAtTime(value){this.value=value;}
  linearRampToValueAtTime(value){this.value=value;}
  exponentialRampToValueAtTime(value){this.value=value;}
}
class Node{
  constructor(){for(const name of['gain','frequency','Q','playbackRate','threshold','knee','ratio','attack','release'])this[name]=new Param();}
  connect(node){return node;}
  disconnect(){this.disconnected=true;}
  start(){this.started=true;}
  stop(){this.onended?.();}
  getFloatTimeDomainData(buffer){buffer.fill(0);}
}
class Context{
  constructor(){this.sampleRate=22050;this.currentTime=0;this.state='running';this.destination=new Node();this.sources=[];Context.instance=this;}
  createGain(){return new Node();}createAnalyser(){return new Node();}createDynamicsCompressor(){return new Node();}createBiquadFilter(){return new Node();}
  createBufferSource(){const node=new Node();this.sources.push(node);return node;}createOscillator(){return new Node();}
  createBuffer(channels,length,rate){const data=new Float32Array(length);return{duration:length/rate,getChannelData:()=>data};}
  async decodeAudioData(bytes){const file=new TextDecoder().decode(bytes);if(Context.fail&&file.includes('/crowd/')&&!file.includes('promenade'))throw Error('decode failed');return{duration:file.includes('promenade')?7.65:file.includes('applause')?2.7:2.25,file};}
  async resume(){this.state='running';}
}
let moduleId=0;
async function fixture(failed,run){
  const previous={window:globalThis.window,document:globalThis.document,fetch:globalThis.fetch};Context.fail=failed;
  globalThis.window={AudioContext:Context};globalThis.document={baseURI:'https://game.test/'};
  globalThis.fetch=async url=>({ok:true,arrayBuffer:async()=>new TextEncoder().encode(String(url)).buffer});
  try{const audio=await import(`../src/audio.js?crowd-test=${++moduleId}`);await run(audio);}
  finally{for(const[key,value]of Object.entries(previous)){if(value===undefined)delete globalThis[key];else globalThis[key]=value;}}
}

test('crowd recordings are separate, event-deduplicated and voice-bounded, with quiet pause/menu/mute',async()=>fixture(false,async audio=>{
  assert.equal(audio.audioState().ready,false);audio.initAudio();await audio.prepareAudio();await audio.prepareCrowdAudio();
  assert.equal(audio.audioState().foley.expected,6);assert.equal(audio.audioState().foley.loaded,6);
  assert.equal(audio.audioState().crowd.loaded,3);assert.equal(audio.audioState().crowd.voices,0,'decoding cannot start crowd sound in the menu');
  audio.updateAudio('playing');assert.equal(audio.audioState().crowd.voices,1);
  Context.instance.currentTime=1;assert(audio.crowdReact('catch',.8,'catch-1'));
  assert(Context.instance.sources.some(source=>source.started&&source.buffer?.file?.endsWith('applause.mp3')),'the actual decoded applause buffer must start');
  assert.equal(audio.audioState().crowd.played,1);assert.equal(audio.audioState().crowd.voices,2);assert(audio.audioState().musicDucked);
  Context.instance.currentTime=2;assert.equal(audio.crowdReact('catch',.8,'catch-1'),false,'an event remains deduplicated after its cooldown');
  assert(audio.crowdReact('fall',.8,'fall-1'));assert.equal(audio.audioState().crowd.voices,3);
  Context.instance.currentTime=4;for(let i=0;i<50;i++)audio.crowdReact('fall',.8,'fall-1');
  assert.equal(audio.audioState().crowd.boos,1,'repeated fall updates cannot replay the audience');
  assert.equal(audio.audioState().crowd.maxVoices,3);
  audio.updateAudio('paused');assert.equal(audio.audioState().crowd.voices,0);assert.equal(audio.audioState().crowd.gain,0);
  audio.updateAudio('playing');Context.instance.currentTime=5;assert(audio.crowdReact('show',1,'show-1'));
  audio.updateAudio('over');assert.equal(audio.audioState().crowd.voices,1,'only the bounded show tail may survive on the result screen');
  audio.updateAudio('menu');assert.equal(audio.audioState().crowd.voices,0);assert.equal(audio.audioState().crowd.gain,0);
  audio.updateAudio('playing');audio.setMuted(true);assert.equal(audio.audioState().crowd.voices,0);
  assert.equal(audio.crowdReact('fall',1,'muted-fall'),false);assert.equal(audio.audioState().crowd.gain,0);
  audio.setMuted(false);assert.equal(audio.audioState().crowd.voices,1);audio.updateAudio('menu');
  assert.equal(audio.audioState().crowd.voices,0);assert.equal(audio.audioState().crowd.fallbackPlayed,0);
}));

test('failed reaction decodes use explicit nonempty synthetic fallback without changing the six Foley clips',async()=>fixture(true,async audio=>{
  audio.initAudio();await audio.prepareAudio();await audio.prepareCrowdAudio();audio.updateAudio('playing');
  assert.equal(audio.audioState().foley.loaded,6);assert.equal(audio.audioState().crowd.loaded,1);assert.equal(audio.audioState().crowd.failed.length,2);
  Context.instance.currentTime=1;assert(audio.crowdReact('catch',.7,'fallback-catch'));
  Context.instance.currentTime=2;assert(audio.crowdReact('fall',.7,'fallback-fall'));
  const synthesized=Context.instance.sources.filter(source=>source.started&&!source.loop&&source.buffer&&!source.buffer.file);
  assert.equal(synthesized.length,2);assert(synthesized.every(source=>source.buffer.getChannelData(0).some(value=>Math.abs(value)>.01)));
  assert.equal(audio.audioState().crowd.fallbackPlayed,2);assert(audio.audioState().crowd.maxVoices<=3);
  audio.updateAudio('paused');assert.equal(audio.audioState().crowd.voices,0);
}));

test('the three compact local crowd recordings retain their pinned CC0 provenance and exact bytes',async()=>{
  const root=new URL('../public/audio/crowd/',import.meta.url),manifest=JSON.parse(await readFile(new URL('CROWD-ASSETS.json',root)));
  let total=0;assert.equal(manifest.files.length,3);
  for(const item of manifest.files){const data=await readFile(new URL(item.file,root));total+=data.length;
    assert.equal(createHash('sha256').update(data).digest('hex'),item.derivedSHA256);assert.equal(item.license,'CC0-1.0');
    assert(item.page.startsWith('https://freesound.org/people/'));assert(item.duration>2&&item.duration<9);
  }
  assert.equal(total,manifest.totalBytes);assert(total<120000);
});
