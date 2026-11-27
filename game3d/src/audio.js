/* Coastal electronic score: warm electric keys, soft bass and sparse percussion.
   Everything is synthesized after the first user gesture, with one shared mute. */

let ctx = null, master = null, musG = null, sfxG = null, noiseBuf = null;
let muted = false, step = 0, nextT = 0, curWorld = 0;

const AC = () => window.AudioContext || window.webkitAudioContext;
const f = (m) => 440 * Math.pow(2, (m - 69) / 12);   // midi -> Hz

export function initAudio() {
  if (ctx) return;
  try {
    ctx = new (AC())();
    master = ctx.createGain(); master.gain.value = muted ? 0 : 0.9; master.connect(ctx.destination);
    musG = ctx.createGain(); musG.gain.value = 0; musG.connect(master);
    sfxG = ctx.createGain(); sfxG.gain.value = 0.5; sfxG.connect(master);
    noiseBuf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
    const d = noiseBuf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    if (ctx.state === 'suspended') ctx.resume().catch(() => {});
  } catch (e) { ctx = null; }
}
export function setMuted(m) { muted = m; if (master) master.gain.value = m ? 0 : 0.9; }
export function audioState() { return { ready: !!ctx, running: ctx ? ctx.state : 'none', muted }; }

/* ── primitives ── */
function osc(type, f0, t0, dur, vol, dest, f1) {
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.type = type; o.frequency.setValueAtTime(f0, t0);
  if (f1) o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t0 + dur);
  g.gain.setValueAtTime(0.001, t0);
  g.gain.linearRampToValueAtTime(vol, t0 + Math.min(0.012, dur * 0.15));
  g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
  o.connect(g); g.connect(dest || sfxG);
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
  if (ctx.state === 'suspended') { try { ctx.resume(); } catch (e) {} }
  const want = mode === 'playing' && !muted ? 0.16 : 0;
  musG.gain.value += (want - musG.gain.value) * 0.08;
  if (mode !== 'playing') { nextT = 0; return; }
  const t = ctx.currentTime;
  if (!nextT || nextT < t - 0.5) { nextT = t + 0.08; step = 0; }
  const spb = 60 / BPM[curWorld] / 2;   // half-beat steps
  while (nextT < t + 0.3) { schedStep(step, nextT); nextT += spb; step++; }
}

/* ── SFX ── */
const S = (fn) => (...a) => { if (ctx && !muted) { try { fn(ctx.currentTime, ...a); } catch (e) {} } };
export const sfx = {
  whoosh: S((t) => noise(t, 0.32, 0.23, 350, 1700)),
  catch: S((t, combo) => {
    const pitch = 1 + Math.min(12, combo) * 0.025;
    osc('sine', 520 * pitch, t, 0.15, 0.17);
    osc('sine', 780 * pitch, t + 0.018, 0.21, 0.055);
  }),
  perfect: S((t) => {
    [69, 76, 80].forEach((m, i) => keys(m, t + i * 0.045, 0.42, 0.095, sfxG));
    noise(t + 0.1, 0.16, 0.018, 2800, 5500);
  }),
  flip: S((t) => osc('sine', 410, t, 0.15, 0.12, sfxG, 740)),
  star: S((t) => osc('sine', 1100, t, 0.13, 0.095)),
  ring: S((t) => { keys(76, t, 0.25, 0.10, sfxG); keys(83, t + 0.07, 0.32, 0.065, sfxG); }),
  net: S((t) => osc('sine', 150, t, 0.30, 0.20, sfxG, 300)),
  fumble: S((t) => { osc('sine', 180, t, 0.32, 0.11, sfxG, 88); noise(t, 0.13, 0.035, 200, 750); }),
  // The names remain stable for game hooks; milestones use a soft synth lift.
  fanfare: S((t) => [60, 67, 74].forEach((m, i) => keys(m, t + i * 0.11, 0.65, 0.085, sfxG))),
  applause: S((t) => {
    for (let i = 0; i < 4; i++) noise(t + i * 0.16, 0.25, 0.018 * (1 - i * 0.15), 1000, 3200);
  }),
  click: S((t) => osc('sine', 580, t, 0.055, 0.075)),
  spot: S((t) => { osc('sine', 78, t, 0.45, 0.19, sfxG, 52); noise(t, 0.20, 0.035, 1600, 3800); }),
  firework: S((t) => { noise(t, 0.55, 0.17, 120, 650); osc('sine', 86, t, 0.45, 0.10, sfxG, 40); }),
  ovation: S((t) => {
    [57, 64, 71, 76].forEach((m, i) => keys(m, t + i * 0.14, 1.3, 0.065, sfxG));
    for (let i = 0; i < 6; i++) noise(t + i * 0.23, 0.45, 0.018 * (1 - i * 0.10), 700, 2900);
  }),
};
