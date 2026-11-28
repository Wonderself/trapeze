/* Coastal electronic score: warm electric keys, soft bass and sparse percussion.
   Everything is synthesized after the first user gesture, with one shared mute. */

let ctx = null, master = null, musG = null, sfxG = null, noiseBuf = null;
let analyser = null, probe = null, airGain = null, airFilter = null;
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
    master.connect(analyser); analyser.connect(ctx.destination);
    musG = ctx.createGain(); musG.gain.value = 0; musG.connect(master);
    sfxG = ctx.createGain(); sfxG.gain.value = 0.5; sfxG.connect(master);
    noiseBuf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
    const d = noiseBuf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    // One reusable air bed follows real flight speed, instead of spawning a
    // new noise source every frame. Its gain starts at zero: opening a menu
    // or importing this module cannot start an ambient soundtrack.
    const air = ctx.createBufferSource(); air.buffer = noiseBuf; air.loop = true;
    const cut = ctx.createBiquadFilter(); cut.type = 'highpass'; cut.frequency.value = 160;
    airFilter = ctx.createBiquadFilter(); airFilter.type = 'lowpass'; airFilter.frequency.value = 1200;
    airGain = ctx.createGain(); airGain.gain.value = 0;
    air.connect(cut); cut.connect(airFilter); airFilter.connect(airGain); airGain.connect(sfxG); air.start();
    if (ctx.state === 'suspended') ctx.resume().catch(() => {});
  } catch (e) { ctx = null; }
}
export function setMuted(m) {
  muted = !!m;
  if (master && ctx) { master.gain.cancelScheduledValues(ctx.currentTime); master.gain.setValueAtTime(muted ? 0 : 0.9, ctx.currentTime); }
}
export function audioState() {
  let peak = 0, sum = 0;
  if (analyser && probe) {
    analyser.getFloatTimeDomainData(probe);
    for (const value of probe) { peak = Math.max(peak, Math.abs(value)); sum += value * value; }
  }
  return { ready: !!ctx, running: ctx ? ctx.state : 'none', muted, phase: airPhase,
    speed: airSpeed, windTarget: airTarget, windGain: airGain ? airGain.gain.value : 0,
    peak, rms: probe ? Math.sqrt(sum / probe.length) : 0 };
}
const approach = (param, value, seconds) => {
  if (!ctx || !param) return;
  param.cancelScheduledValues(ctx.currentTime); param.setTargetAtTime(value, ctx.currentTime, seconds);
};
// Called by the real movement loop. No context creation, no automatic playback.
export function flightAudio({ phase = 'idle', speed = 0, intensity = 1 } = {}) {
  airPhase = phase; airSpeed = Number.isFinite(speed) ? Math.max(0, speed) : 0;
  const flying = ['launch','rise','apex','reach','fly','fall'].includes(phase);
  const attached = phase === 'swing' || phase === 'anticipation';
  const audible = flying || attached;
  const pressure = Math.min(1, Math.max(0, (airSpeed - 1.5) / 11));
  airTarget = audible ? Math.min(.25, pressure * pressure * (flying ? .23 : .055) * (Number.isFinite(intensity) ? Math.max(0, Math.min(1.4, intensity)) : 1)) : 0;
  if (!ctx) return;
  approach(airGain?.gain, muted ? 0 : airTarget, phase === 'catch' || !audible ? .022 : .10);
  approach(airFilter?.frequency, 600 + pressure * 3800 + (phase === 'reach' ? 600 : 0), .08);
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
  if (mode === 'playing' && ctx.state === 'suspended') ctx.resume().catch(() => {});
  if (mode !== 'playing') flightAudio({ phase: mode === 'paused' ? 'paused' : 'idle', speed: 0 });
  if (mode !== lastMode) { approach(sfxG.gain, mode === 'paused' ? 0 : .5, .025); lastMode = mode; }
  const want = mode === 'playing' && !muted ? 0.16 : 0;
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
    noise(t,.10,.10,180,900);noise(t+.045,.58,.16,650,3400);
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
  whoosh: S((t) => {
    // Pressure leaving the rig, followed by a wider breath of air.
    noise(t, .12, .13, 100, 600); noise(t + .025, .40, .16, 500, 2400);
  }),
  catch: S((t) => {
    noise(t, .075, .13, 350, 1800); noise(t + .028, .18, .065, 140, 700);
    osc('sine', 105, t, .12, .10, sfxG, 58);
  }),
  perfect: S((t) => {
    noise(t, .070, .15, 400, 2000); noise(t + .018, .22, .07, 160, 850);
    osc('sine', 118, t, .14, .11, sfxG, 63);
    // A quiet, warm harmonic lift accompanies the physical contact.
    keys(69, t + .08, .38, .024, sfxG); keys(76, t + .13, .32, .013, sfxG);
  }),
  flip: S((t) => { noise(t, .10, .075, 900, 3300); noise(t + .045, .16, .04, 250, 1000); }),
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
