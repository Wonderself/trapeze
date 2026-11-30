/* Local coastal score, motion synthesis and six licensed CC0 Foley clips.
   Audio starts after the first user gesture, with one shared mute. */
import {describeLaunch,describeFlightPressure,inFlight} from './flight-sensation.js';

let ctx = null, master = null, musG = null, sfxG = null, noiseBuf = null;
let analyser = null, probe = null, airGain = null, airFilter = null;
let ropeGain=null,ropeFilter=null,ropePrimed=true,ropeVariant=0,lastRopeAt=-Infinity,ropeLoad=0,duckUntil=0;
let lastLaunch=describeLaunch(),foleyPromise=null;
const foleyBuffers=new Map(),foleyVoices=new Set(),foleyFailed=[];
const foleyStats={played:0,maxVoices:0,rope:0,releases:0,catches:0};
const FOLEY={ropeA:'rope-tension-a.wav',ropeB:'rope-tension-b.wav',cloth:'cloth-release.wav',grip:'grip-leather.wav',body:'body-catch.wav',bar:'bar-tick.wav'};
// Repeated attached-bar sounds sit 10.46 dB below their former mix. Keep the
// distinct release, airborne pressure and receiving grip at their own levels.
const SWING_GAIN=.30;
const CROWD={ambience:'promenade.mp3',applause:'applause.mp3',boo:'boo.mp3'};
const crowdBuffers=new Map(),crowdVoices=new Set(),crowdFailed=[],crowdFallbacks=new Map(),crowdEvents=new Set();
const crowdStats={played:0,applause:0,boos:0,shows:0,fallbackPlayed:0,ambienceStarts:0,maxVoices:0,suppressed:0};
let crowdG=null,crowdBed=null,crowdPromise=null,crowdMode='menu',crowdDuckUntil=0,crowdShowUntil=0;
let lastCrowdAt=-Infinity,lastCrowdType=null;
let airPhase = 'idle', airTarget = 0, airSpeed = 0, lastMode = 'menu';
let muted = false, step = 0, nextT = 0, curWorld = 0;

const AC = () => window.AudioContext || window.webkitAudioContext;
const f = (m) => 440 * Math.pow(2, (m - 69) / 12);   // midi -> Hz

export function initAudio() {
  if (ctx) { if (ctx.state === 'suspended') ctx.resume().catch(() => {}); return; }
  try {
    ctx = new (AC())();
    master = ctx.createGain(); master.gain.value = muted ? 0 : 0.9;
    analyser = ctx.createAnalyser(); analyser.fftSize = 1024; probe = new Float32Array(analyser.fftSize);
    const limiter=ctx.createDynamicsCompressor();limiter.threshold.value=-14;limiter.knee.value=12;limiter.ratio.value=3;limiter.attack.value=.003;limiter.release.value=.12;
    master.connect(limiter);limiter.connect(analyser); analyser.connect(ctx.destination);
    musG = ctx.createGain(); musG.gain.value = 0; musG.connect(master);
    sfxG = ctx.createGain(); sfxG.gain.value = 0.5; sfxG.connect(master);
    noiseBuf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
    const d = noiseBuf.getChannelData(0);
    let seed=9317;for (let i = 0; i < d.length; i++){seed=(Math.imul(seed,1664525)+1013904223)>>>0;d[i]=seed/2147483648-1;}
    // One reusable air bed follows real flight speed, instead of spawning a
    // new noise source every frame. Its gain starts at zero: opening a menu
    // or importing this module cannot start an ambient soundtrack.
    const air = ctx.createBufferSource(); air.buffer = noiseBuf; air.loop = true;
    const cut = ctx.createBiquadFilter(); cut.type = 'highpass'; cut.frequency.value = 160;
    airFilter = ctx.createBiquadFilter(); airFilter.type = 'lowpass'; airFilter.frequency.value = 1200;
    airGain = ctx.createGain(); airGain.gain.value = 0;
    air.connect(cut); cut.connect(airFilter); airFilter.connect(airGain); airGain.connect(sfxG); air.start();
    const rope=ctx.createBufferSource();rope.buffer=noiseBuf;rope.loop=true;
    ropeFilter=ctx.createBiquadFilter();ropeFilter.type='bandpass';ropeFilter.frequency.value=460;ropeFilter.Q.value=2.2;
    ropeGain=ctx.createGain();ropeGain.gain.value=0;rope.connect(ropeFilter);ropeFilter.connect(ropeGain);ropeGain.connect(sfxG);rope.start();
    crowdG=ctx.createGain();crowdG.gain.value=0;crowdG.connect(master);
    prepareAudio();prepareCrowdAudio();
    if (ctx.state === 'suspended') ctx.resume().catch(() => {});
  } catch (e) { ctx = null; }
}
export function setMuted(m) {
  muted = !!m;
  if(muted){stopFoley();stopCrowd();}
  if (master && ctx) { master.gain.cancelScheduledValues(ctx.currentTime); master.gain.setValueAtTime(muted ? 0 : 0.9, ctx.currentTime); }
  if(ctx)updateCrowd({mode:crowdMode});
}
export function audioState() {
  let peak = 0, sum = 0;
  if (analyser && probe) {
    analyser.getFloatTimeDomainData(probe);
    for (const value of probe) { peak = Math.max(peak, Math.abs(value)); sum += value * value; }
  }
  return { ready: !!ctx, running: ctx ? ctx.state : 'none', muted, phase: airPhase,
    speed: airSpeed, windTarget: airTarget, windGain: airGain ? airGain.gain.value : 0,
    peak, rms: probe ? Math.sqrt(sum / probe.length) : 0,
    ropeLoad,ropeGain:ropeGain?.gain.value||0,launchMode:lastLaunch.mode,
    foley:{loaded:foleyBuffers.size,expected:Object.keys(FOLEY).length,failed:[...foleyFailed],voices:foleyVoices.size,...foleyStats},
    crowd:{loaded:crowdBuffers.size,expected:3,failed:[...crowdFailed],voices:crowdVoices.size,mode:crowdMode,
      ambienceGain:crowdBed?.gain.gain.value||0,gain:crowdG?.gain.value||0,lastReaction:lastCrowdType,...crowdStats},
    musicDucked:!!ctx&&ctx.currentTime<Math.max(duckUntil,crowdDuckUntil) };
}

// Crowd recordings are a separate optional layer: the six-Foley contract is
// unchanged, and PLAY never waits for a download or decoder.
export function prepareCrowdAudio(){
  if(!ctx)return Promise.resolve({loaded:0,expected:3,failed:[]});
  if(crowdPromise)return crowdPromise;
  const decoder=ctx;
  crowdPromise=Promise.all(Object.entries(CROWD).map(async([key,file])=>{
    try{
      const response=await fetch(new URL(`./audio/crowd/${file}`,document.baseURI));if(!response.ok)throw Error(response.status);
      crowdBuffers.set(key,await decoder.decodeAudioData(await response.arrayBuffer()));
    }catch{crowdFailed.push(file);}
  })).then(()=>{updateCrowd({mode:crowdMode});return{loaded:crowdBuffers.size,expected:3,failed:[...crowdFailed]};});
  return crowdPromise;
}
function stopCrowdVoice(voice){
  try{voice.source.stop();}catch{}voice.cleanup();
}
function stopCrowd(){for(const voice of [...crowdVoices])stopCrowdVoice(voice);crowdShowUntil=0;}
function crowdVoice(buffer,kind,volume,{loop=false,rate=1}={}){
  if(!ctx||muted||crowdVoices.size>=3)return null;
  const source=ctx.createBufferSource(),gain=ctx.createGain(),filter=ctx.createBiquadFilter();
  source.buffer=buffer;source.loop=loop;source.playbackRate.value=rate;
  filter.type='lowpass';filter.frequency.value=loop?1900:5600;
  gain.gain.value=volume;source.connect(filter);filter.connect(gain);gain.connect(crowdG);
  const voice={source,gain,filter,kind,cleanup(){
    if(!crowdVoices.delete(voice))return;
    source.disconnect();filter.disconnect();gain.disconnect();if(crowdBed===voice)crowdBed=null;
  }};
  source.onended=voice.cleanup;crowdVoices.add(voice);crowdStats.maxVoices=Math.max(crowdStats.maxVoices,crowdVoices.size);
  source.start();return voice;
}
// This fallback is explicitly original synthesis, not a substitute recording.
// It uses a single reusable PCM buffer per reaction, so failure never spawns an
// unbounded cloud of oscillators or one-shots on the audio graph.
function fallbackCrowd(kind){
  if(crowdFallbacks.has(kind))return crowdFallbacks.get(kind);
  const rate=22050,duration=kind==='boo'?1.35:1.6,buffer=ctx.createBuffer(1,Math.ceil(rate*duration),rate),data=buffer.getChannelData(0);
  let seed=7643;const random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
  if(kind==='boo'){
    for(let i=0;i<data.length;i++){
      const t=i/rate,envelope=Math.min(1,t/.14)*Math.min(1,(duration-t)/.30);let sample=0;
      for(let v=0;v<5;v++){const f0=106+v*11.3,phase=2*Math.PI*(f0*t+.055*Math.sin(t*21+v));
        sample+=Math.sin(phase)*.010+Math.sin(phase*3)*.018+Math.sin(phase*7)*.005;}
      data[i]=sample*envelope;
    }
  }else{
    for(let clap=0;clap<42;clap++){
      const onset=Math.floor((.025+random()*1.34)*rate),length=Math.floor((.035+random()*.035)*rate),amplitude=.11+random()*.14;
      for(let i=0;i<length&&onset+i<data.length;i++)data[onset+i]+=(random()*2-1)*Math.exp(-i/(length*.15))*amplitude;
    }
  }
  crowdFallbacks.set(kind,buffer);return buffer;
}
export function updateCrowd({mode=lastMode}={}){
  crowdMode=mode;if(!ctx)return;
  const active=mode==='playing'&&!muted,showTail=mode==='over'&&!muted&&ctx.currentTime<crowdShowUntil;
  if(!active){for(const voice of [...crowdVoices])if(!(showTail&&voice.kind==='show'))stopCrowdVoice(voice);}
  if(!active&&!showTail){
    crowdShowUntil=0;
    // A bus with no remaining sources may be pruned by the audio engine, so a
    // target automation need not advance its reported value. Silence is an
    // immediate state boundary after its sources have already been stopped.
    crowdG.gain.cancelScheduledValues(ctx.currentTime);crowdG.gain.value=0;crowdG.gain.setValueAtTime(0,ctx.currentTime);
  }else approach(crowdG?.gain,.66,.025);
  if(active&&!crowdBed&&crowdBuffers.has('ambience')){
    crowdBed=crowdVoice(crowdBuffers.get('ambience'),'ambience',.045,{loop:true});if(crowdBed)crowdStats.ambienceStarts++;
  }
  if(crowdBed)approach(crowdBed.gain.gain,ctx.currentTime<crowdDuckUntil?.022:.045,.08);
}
// Call from actual catch/show/fall events, never from a per-frame pose. A stable
// run/flight event ID additionally prevents duplicate notifications of a fall.
export function crowdReact(type,intensity=.7,eventId=null){
  const kind=['fall','boo','gasp'].includes(type)?'boo':type==='show'?'show':['catch','applause'].includes(type)?'applause':null;
  if(!ctx||muted||!kind||!(crowdMode==='playing'||kind==='show'&&crowdMode==='over'))return false;
  const time=ctx.currentTime,power=Number.isFinite(intensity)?Math.max(0,Math.min(1,intensity)):.7;
  const token=eventId==null?null:`${kind}:${eventId}`;
  if(power<.01||token&&crowdEvents.has(token)||kind===lastCrowdType&&time-lastCrowdAt<(kind==='boo'?.9:.35)){
    crowdStats.suppressed++;return false;
  }
  if(kind==='show')for(const voice of [...crowdVoices])if(voice!==crowdBed)stopCrowdVoice(voice);
  const key=kind==='boo'?'boo':'applause',recorded=crowdBuffers.get(key),buffer=recorded||fallbackCrowd(key);
  const voice=crowdVoice(buffer,kind,(kind==='show'?.26:kind==='boo'?.19:.16)*(.55+power*.45),{rate:kind==='show'?.97:1});
  if(!voice){crowdStats.suppressed++;return false;}
  if(token){crowdEvents.add(token);if(crowdEvents.size>64)crowdEvents.delete(crowdEvents.values().next().value);}
  crowdStats.played++;if(kind==='boo')crowdStats.boos++;else if(kind==='show')crowdStats.shows++;else crowdStats.applause++;
  if(!recorded)crowdStats.fallbackPlayed++;
  lastCrowdAt=time;lastCrowdType=kind;crowdDuckUntil=Math.max(crowdDuckUntil,time+Math.min(3,buffer.duration));
  if(kind==='show')crowdShowUntil=time+buffer.duration/.97;
  updateCrowd({mode:crowdMode});return true;
}

// Six tiny local PCM files are decoded only after a real user gesture. A slow
// fetch never delays PLAY; every contact retains its immediate synth fallback.
export function prepareAudio(){
  if(!ctx)return Promise.resolve({loaded:0,failed:[]});
  if(foleyPromise)return foleyPromise;
  const decoder=ctx;
  foleyPromise=Promise.all(Object.entries(FOLEY).map(async([key,file])=>{
    try{const response=await fetch(new URL(`./audio/foley/${file}`,document.baseURI));if(!response.ok)throw Error(response.status);
      const buffer=await decoder.decodeAudioData(await response.arrayBuffer());foleyBuffers.set(key,buffer);
    }catch{foleyFailed.push(file);}
  })).then(()=>({loaded:foleyBuffers.size,failed:[...foleyFailed]}));
  return foleyPromise;
}
function stopFoley(){for(const voice of foleyVoices){try{voice.source.stop();}catch{}}}
function playFoley(key,t,volume=.2,rate=1,cutoff=2600){
  if(!ctx||muted||!foleyBuffers.has(key)||foleyVoices.size>=12)return false;
  const source=ctx.createBufferSource(),gain=ctx.createGain(),filter=ctx.createBiquadFilter();
  source.buffer=foleyBuffers.get(key);source.playbackRate.value=rate;
  filter.type='lowpass';filter.frequency.value=cutoff;gain.gain.setValueAtTime(volume,t);
  source.connect(filter);filter.connect(gain);gain.connect(sfxG);
  const voice={source,gain,filter};foleyVoices.add(voice);foleyStats.played++;foleyStats.maxVoices=Math.max(foleyStats.maxVoices,foleyVoices.size);
  source.onended=()=>{source.disconnect();filter.disconnect();gain.disconnect();foleyVoices.delete(voice);};source.start(t);return true;
}
const approach = (param, value, seconds) => {
  if (!ctx || !param) return;
  param.cancelScheduledValues(ctx.currentTime); param.setTargetAtTime(value, ctx.currentTime, seconds);
};
// Called by the real movement loop. No context creation, no automatic playback.
export function flightAudio(context = {}) {
  const {phase='idle',speed=0,intensity=1}=context;
  airPhase = phase; airSpeed = Number.isFinite(speed) ? Math.max(0, speed) : 0;
  const flying = inFlight(phase),movement=describeFlightPressure(context);
  const attached = phase === 'swing' || phase === 'anticipation';
  const audible = flying || attached;
  const pressure = Math.min(1, Math.max(0, (airSpeed - 1.5) / 11));
  airTarget = audible ? Math.min(.25, movement.wind*.20*(Number.isFinite(intensity)?Math.max(.45,Math.min(1.4,intensity)):1)*(1-movement.apex*.17)) : 0;
  if(attached)airTarget*=SWING_GAIN;
  ropeLoad=attached?movement.load:0;
  if (!ctx) return;
  approach(airGain?.gain, muted ? 0 : airTarget, phase === 'catch' || !audible ? .022 : .10);
  approach(airFilter?.frequency, 600 + pressure * 3800 + (phase === 'reach' ? 350 : 0)-movement.apex*650, .08);
  approach(ropeGain?.gain,muted||!attached?0:(movement.flex*.008+movement.effort*.003)*movement.load*SWING_GAIN,.035);
  approach(ropeFilter?.frequency,260+movement.load*560+movement.flex*150,.08);
  if(!attached||movement.load<.24)ropePrimed=true;
  if(attached&&ropePrimed&&(movement.load>.38||movement.effort>.55)&&ctx.currentTime-lastRopeAt>.85&&!muted){
    ropePrimed=false;lastRopeAt=ctx.currentTime;foleyStats.rope++;
    const loaded=playFoley(ropeVariant++%2?'ropeB':'ropeA',ctx.currentTime,(.075+movement.load*.09)*SWING_GAIN,.82+movement.load*.15,1400);
    if(!loaded){noise(ctx.currentTime,.16,.025*SWING_GAIN,160,850);osc('triangle',125+movement.load*60,ctx.currentTime,.12,.010*SWING_GAIN,sfxG,90);}
  }
}

/* ── primitives ── */
function osc(type, f0, t0, dur, vol, dest, f1) {
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.type = type; o.frequency.setValueAtTime(f0, t0);
  if (f1) o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t0 + dur);
  g.gain.setValueAtTime(0.001, t0);
  g.gain.linearRampToValueAtTime(vol, t0 + Math.min(0.012, dur * 0.15));
  g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
  o.connect(g); g.connect(dest || sfxG);
  o.onended = () => { o.disconnect(); g.disconnect(); };
  o.start(t0); o.stop(t0 + dur + 0.02);
}
function noise(t0, dur, vol, lo, hi, dest) {
  const s = ctx.createBufferSource(); s.buffer = noiseBuf; s.loop = true;
  const bp = ctx.createBiquadFilter(); bp.type = 'bandpass';
  bp.frequency.value = (lo + hi) / 2; bp.Q.value = (lo + hi) / 2 / Math.max(60, hi - lo);
  const g = ctx.createGain();
  g.gain.setValueAtTime(vol, t0);
  g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
  s.connect(bp); bp.connect(g); g.connect(dest || sfxG);
  s.onended = () => { s.disconnect(); bp.disconnect(); g.disconnect(); };
  s.start(t0); s.stop(t0 + dur + 0.02);
}

/* ── one coastal palette, four understated variations ── */
const BPM = [86, 90, 82, 94];
const PROG = [
  [57, 53, 60, 55], // Am9 — Fmaj7 — Cmaj7 — Gadd9
  [50, 53, 57, 55], // dusk: Dm9 — Fmaj7 — Am9 — Gadd9
  [57, 53, 60, 55], // open-water reprise
  [54, 57, 61, 59], // after dark: F#m9 — Amaj7 — C#maj7 — Badd9
];
const VOICING = [[0, 3, 7, 14], [0, 4, 7, 11], [0, 4, 7, 11], [0, 4, 7, 14]];
const MEL = [
  [19, -1, -1, -1, -1, -1, 14, -1, -1, -1, 12, -1, -1, -1, -1, -1],
  [-1, -1, 12, -1, -1, -1, -1, 19, -1, -1, 14, -1, -1, -1, -1, -1],
  [19, -1, -1, -1, -1, -1, -1, -1, 14, -1, -1, -1, -1, -1, 12, -1],
  [12, -1, -1, 19, -1, -1, -1, -1, 14, -1, -1, -1, -1, 19, -1, -1],
];
function keys(midi, t, duration, volume, dest = musG) {
  // A quiet octave partial gives sine keys an electric-piano attack without
  // bright square-wave harmonics competing with the action sounds.
  osc('sine', f(midi), t, duration, volume, dest);
  osc('sine', f(midi + 12), t, duration * 0.38, volume * 0.14, dest);
}
function schedStep(st, t) {
  const w = curWorld, bar = (st >> 4) % 4, s16 = st % 16;
  const root = PROG[w][bar];
  if (s16 === 0 || s16 === 10) {
    const volume = s16 === 0 ? 0.050 : 0.025;
    for (const interval of VOICING[bar]) keys(root + interval, t, 2.1, volume);
  }
  if (s16 === 0 || s16 === 8) {
    osc('sine', f(root - 12), t, 0.85, 0.16, musG);
    osc('sine', 72, t, 0.17, 0.085, musG, 38);
  }
  if (w !== 2 && (s16 === 4 || s16 === 12)) noise(t, 0.11, 0.018, 650, 2000, musG);
  if (w === 3 && s16 % 4 === 2) noise(t, 0.035, 0.010, 3800, 6200, musG);
  const melody = MEL[w][s16];
  if (melody >= 0) keys(root + melody, t, 0.9, 0.032);
  // A low, brief wash suggests the coast; it shares the music envelope and
  // never continues outside play or bypasses mute.
  if (s16 === 0) noise(t, 2.0, 0.009, 160, 520, musG);
}

export function setWorld(w) { if (w !== curWorld) { curWorld = w; } }
export function updateAudio(mode) {
  if (!ctx) return;
  updateCrowd({mode});
  if (mode === 'playing' && ctx.state === 'suspended') ctx.resume().catch(() => {});
  if (mode !== 'playing') flightAudio({ phase: mode === 'paused' ? 'paused' : 'idle', speed: 0 });
  if (mode !== lastMode) {if(mode!=='playing')stopFoley();approach(sfxG.gain, mode === 'paused' ? 0 : .5, .025); lastMode = mode; }
  const want = mode === 'playing' && !muted ? 0.16*(ctx.currentTime<Math.max(duckUntil,crowdDuckUntil)?.58:1) : 0;
  approach(musG.gain, want, .075);
  if (mode !== 'playing') { nextT = 0; return; }
  const t = ctx.currentTime;
  if (!nextT || nextT < t - 0.5) { nextT = t + 0.08; step = 0; }
  const spb = 60 / BPM[curWorld] / 2;   // half-beat steps
  while (nextT < t + 0.3) { schedStep(step, nextT); nextT += spb; step++; }
}

/* ── SFX ── */
const S = (fn) => (...a) => { if (ctx && !muted) { try { fn(ctx.currentTime, ...a); } catch (e) {} } };
const eventSound = (gap, fn) => {
  let previous = -Infinity;
  return S((time,...args) => {
    if (time-previous < gap) return;
    previous=time;fn(time,...args);
  });
};
function receiveContact(t,options={},perfect=false){
  if(!options||typeof options!=='object')options={};
  const impact=Math.max(1,Math.min(14,Number(options.impact)||6)),weight=.62+impact/18;
  foleyStats.catches++;duckUntil=t+.27;
  const grip=playFoley('grip',t,.20*weight,1.03,3300);
  playFoley('body',t+.012,.22*weight,.80+impact*.012,1900);
  playFoley('bar',t+.014,.10*weight,1.05,2300);
  noise(t,.065,(grip?.035:.105)*weight,350,1800);noise(t+.028,.17,.045*weight,140,700);
  osc('sine',96+impact*1.6,t,.12,.065*weight,sfxG,54);
  if(perfect){keys(69,t+.08,.34,.020,sfxG);keys(76,t+.13,.28,.010,sfxG);}
}
export const sfx = {
  grabReady: eventSound(.35,t => {
    osc('sine',640,t,.075,.035,sfxG,820);
    keys(76,t+.025,.15,.009,sfxG);
  }),
  grabArm: eventSound(.15,t => {
    noise(t,.035,.035,650,1800);
    osc('sine',185,t,.065,.025,sfxG,125);
  }),
  grabEarly: eventSound(.3,t => {
    osc('sine',190,t,.055,.022,sfxG,135);
  }),
  monkey: eventSound(1.1,t => {
    // Three rounded chatter notes, kept behind the player's movement sounds.
    for(let i=0;i<3;i++){
      osc('sine',650+i*95,t+i*.085,.075,.055,sfxG,920-i*80);
      noise(t+i*.085,.045,.025,700,2200);
    }
  }),
  boost: eventSound(.5,t => {
    // Rope tension releases into a longer, airy upward sweep.
    osc('sine',135,t,.16,.10,sfxG,62);
    noise(t,.10,.065,180,900);noise(t+.045,.58,.075,650,3400);
    keys(76,t+.09,.30,.018,sfxG);
  }),
  splash: eventSound(.75,t => {
    noise(t,.12,.22,90,1300);noise(t+.035,.58,.16,500,4200);
    osc('sine',92,t,.24,.075,sfxG,37);
    noise(t+.24,.42,.055,1600,5200);
  }),
  shark: eventSound(1.2,t => {
    // A comic jaw snap and second wash, without a loud horror stinger.
    osc('sine',67,t,.28,.10,sfxG,36);
    noise(t+.07,.055,.13,300,1700);
    noise(t+.12,.44,.16,160,2300);
    osc('triangle',245,t+.075,.065,.035,sfxG,125);
  }),
  bird: eventSound(2.4,t => {
    osc('sine',1240,t,.12,.024,sfxG,1720);
    osc('sine',1510,t+.13,.10,.016,sfxG,1150);
  }),
  whoosh: S((t,options={}) => {
    if(!options||typeof options!=='object')options={};
    lastLaunch=describeLaunch(options);foleyStats.releases++;duckUntil=t+.42;
    const cloth=playFoley('cloth',t,.20*lastLaunch.power,lastLaunch.mode==='fast'?1.12:.94,3400);
    playFoley('grip',t,.09,lastLaunch.mode==='high'?.93:1.08,2100);
    // The textured hand/cloth release is followed by pressure, then air. High
    // launches breathe longer; a fast departure has a shorter, brighter rush.
    noise(t,.09,.075*lastLaunch.power,100,600);
    noise(t+.025,lastLaunch.airDuration,(cloth?.10:.16)*lastLaunch.power,450,lastLaunch.airBrightness);
    osc('sine',lastLaunch.ropePitch,t,.065,.025,sfxG,80);
  }),
  catch: S((t,options) => receiveContact(t,options,false)),
  perfect: S((t,options) => receiveContact(t,options,true)),
  flip: S((t,options={}) => {const figure=options?.figureType;playFoley('cloth',t,.13,figure==='twist'?1.23:1.06,3700);noise(t,.10,.055,900,3300);noise(t+.045,.16,.025,250,1000);}),
  star: S((t) => { noise(t, .055, .028, 1700, 4200); keys(81, t, .20, .018, sfxG); }),
  ring: S((t) => { keys(76, t, .38, .04, sfxG); keys(83, t + .07, .42, .020, sfxG); }),
  net: S((t) => { noise(t, .12, .095, 160, 850); osc('sine', 74, t, .32, .13, sfxG, 115); }),
  fumble: S((t) => { noise(t, .32, .11, 180, 1100); noise(t + .05, .2, .04, 1600, 4200); }),
  // The names remain stable for game hooks; milestones use a soft synth lift.
  fanfare: S((t) => [60, 67, 74].forEach((m, i) => keys(m, t + i * 0.11, 0.65, 0.085, sfxG))),
  applause: S((t) => {
    for (let i = 0; i < 4; i++) noise(t + i * 0.16, 0.25, 0.018 * (1 - i * 0.15), 1000, 3200);
  }),
  click: S((t) => noise(t, .035, .034, 500, 2100)),
  spot: S((t) => { osc('sine', 78, t, 0.45, 0.19, sfxG, 52); noise(t, 0.20, 0.035, 1600, 3800); }),
  firework: S((t) => { noise(t, 0.55, 0.17, 120, 650); osc('sine', 86, t, 0.45, 0.10, sfxG, 40); }),
  ovation: S((t) => {
    [57, 64, 71, 76].forEach((m, i) => keys(m, t + i * 0.14, 1.3, 0.065, sfxG));
    for (let i = 0; i < 6; i++) noise(t + i * 0.23, 0.45, 0.018 * (1 - i * 0.10), 700, 2900);
  }),
};
