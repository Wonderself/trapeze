import * as THREE from 'three';
import { createStage } from './scene.js';
import { PHYSICS_DT, stepPendulum, planIntercept, projectileAt } from './flight.js';
import { createWorld } from './world.js';
import { createHero, poseHero, GRIP_Y } from './player.js';
import { initAudio, updateAudio, setWorld as setAudioWorld, setMuted, audioState, sfx } from './audio.js';
import { netConfigured, netSetConfig, fetchWorldTop, submitWorldScore, netNewRun, SCORE_MAX } from './net.js';

/* ══════════════ TUNING ══════════════ */
const PY0 = 6.2;          // base pivot height
const L = 3.3;            // rope length
const GP = 19;            // pendulum gravity
const GF = 15;            // fall gravity
const AMP_MIN = 0.85, AMP_MAX = 1.25;   // pumpable swing amplitude
const SOLO_AMP = 0.42;    // idle swing of un-held bars
const BARS_PER_WORLD = 12;
const NWORLDS = 4;                        // Circus → Jungle → Beach → Space
const NBARS = BARS_PER_WORLD * NWORLDS;
const WORLD_NAMES = ['Circus', 'Jungle', 'Beach', 'Space'];
const JUNGLE_W = 1, BEACH_W = 2, SPACE_W = 3;
const NET_Y = -3.6;                       // safety-net height (one save per world)
const MISS_Y = -7;
const COMBO_TIME = 6;     // s before combo expires
const HANG = GRIP_Y;      // keep the animated hands exactly on the bar
const MEDAL_T = [800, 1800, 3500, 6000];              // per-world score → Bronze/Silver/Gold/Diamond
const MEDAL_ICON = ['·', '🥉', '🥈', '🥇', '💎'];
const WORLD_ICON = ['🎪', '🌴', '🏖', '🚀'];
const medalTier = (s) => { let t = 0; for (let i = 0; i < 4; i++) if (s >= MEDAL_T[i]) t = i + 1; return t; };

/* ── persistence (localStorage ts3d_*) ── */
const savedCount = (value) => Number.isFinite(value) && value >= 0 ? Math.floor(value) : 0;
const savedMedal = (value) => Number.isInteger(value) && value >= 0 && value <= 4 ? value : 0;
function loadRec() {
  try {
    const medals = JSON.parse(localStorage.getItem('ts3d_medals') || '[0,0,0,0]');
    return {
      high: savedCount(+localStorage.getItem('ts3d_high')),
      combo: savedCount(+localStorage.getItem('ts3d_combo')),
      medals: Array.from({ length: 4 }, (_, w) => savedMedal(Array.isArray(medals) ? medals[w] : 0)),
      mute: localStorage.getItem('ts3d_mute') === '1',
      reduceFx: localStorage.getItem('ts3d_reducefx') === '1',
    };
  } catch (e) { return { high: 0, combo: 0, medals: [0, 0, 0, 0], mute: false, reduceFx: false }; }
}
let REC = loadRec();
function saveRec() {
  try {
    localStorage.setItem('ts3d_high', String(REC.high));
    localStorage.setItem('ts3d_combo', String(REC.combo));
    localStorage.setItem('ts3d_medals', JSON.stringify(REC.medals));
    localStorage.setItem('ts3d_mute', REC.mute ? '1' : '0');
    localStorage.setItem('ts3d_reducefx', REC.reduceFx ? '1' : '0');
  } catch (e) {}
}
setMuted(REC.mute);

/* ── daily challenge (3D-7): one shared rail per UTC day, best-of-day persisted ── */
const dailySeed = () => { const d = new Date(); return d.getUTCFullYear() * 10000 + (d.getUTCMonth() + 1) * 100 + d.getUTCDate(); };
function loadDaily(day = dailySeed()) {
  try {
    const o = JSON.parse(localStorage.getItem('ts3d_daily') || 'null');
    return o && o.d === day && Number.isFinite(o.s) && o.s >= 0
      ? { d: o.d, s: savedCount(o.s) } : null;
  }
  catch (e) { return null; }
}
function saveDaily(score, day = dailySeed()) {
  // A run started yesterday must never become today's record after midnight.
  if (day !== dailySeed()) return;
  try {
    const cur = loadDaily();
    if (!cur || score > cur.s) localStorage.setItem('ts3d_daily', JSON.stringify({ d: day, s: score }));
  } catch (e) {}
}

/* ── accessibility: prefers-reduced-motion (OS setting) + "reduce flashes" option (menu, persisted) ── */
let osReducedMotion = false;
try {
  const mq = matchMedia('(prefers-reduced-motion: reduce)');
  osReducedMotion = mq.matches;
  const onMQ = (e) => { osReducedMotion = e.matches; };
  if (mq.addEventListener) mq.addEventListener('change', onMQ); else if (mq.addListener) mq.addListener(onMQ);
} catch (e) {}
// true when either the OS asks for reduced motion, or the player opted into "reduce flashes"
const reduceMotion = () => osReducedMotion || REC.reduceFx;
const reduceFlashes = () => REC.reduceFx;

/* ── local top-10 leaderboard (localStorage ts3d_board) ── */
function loadBoard() {
  try {
    const a = JSON.parse(localStorage.getItem('ts3d_board') || '[]');
    return Array.isArray(a) ? a
      .filter((e) => e && typeof e.i === 'string' && Number.isFinite(e.s) && e.s >= 0)
      .slice(0, 10)
      .map((e) => ({ i: e.i, s: savedCount(e.s), m: savedMedal(e.m), l: savedCount(e.l) })) : [];
  }
  catch (e) { return []; }
}
let BOARD = loadBoard();
function saveBoard() { try { localStorage.setItem('ts3d_board', JSON.stringify(BOARD)); } catch (e) {} }
const BOARD_MAX = 10;
// where a score would land (0-based); -1 if it doesn't make the top 10.
function boardRank(score) {
  if (score <= 0) return -1;
  const rank = BOARD.filter((e) => e.s >= score).length;   // ties place below existing equals
  return rank < BOARD_MAX ? rank : -1;
}
function boardAdd(name, score, medal, lap) {
  // { i: name } — field kept short/compat with pre-existing localStorage entries
  // (older saves hold a 3-letter initials string there; both render the same way).
  const entry = { i: name, s: score, m: medal, l: lap };
  BOARD.push(entry);
  BOARD.sort((a, b) => b.s - a.s);
  BOARD = BOARD.slice(0, BOARD_MAX);
  saveBoard();
  return BOARD.indexOf(entry);   // -1 if it fell off the end
}

/* ── name-entry state (free-text field, up to 20 chars) ── */
const NAME_MAX = 20;
let lastBoardIdx = -1;
/* letters (any script)/digits/space/apostrophe/hyphen only; trims, caps length, never empty */
function sanitizeName(v) {
  const cleaned = String(v || '')
    .replace(/[^\p{L}\p{N} '\-]/gu, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, NAME_MAX)
    .trim();
  return cleaned || 'PLAYER';
}

/* ── world leaderboard state (3D-8) — fetched only at menu / end of run ── */
let boardTab = 'local';                 // 'local' | 'world' (world tab exists only when configured)
let worldRows = null;                   // last fetched world top-10, or null
let worldLoading = false, worldFetchP = null;
let lastNetSubmit = null;               // {i, s} of this device's last world submission (for highlight)

/* deterministic layout rng (stable for tests) */
let _s = 20260718;
const rnd = () => { _s = (_s * 1103515245 + 12345) & 0x7fffffff; return _s / 0x7fffffff; };

/* ══════════════ LAYOUT (varied rail across 4 worlds) ══════════════ */
const barDefs = [];
{
  // per-world gap ranges — Jungle tighter (its bars drift on X), Beach medium (wind)
  const SPAN = [[4.5, 7.5], [4.2, 5.6], [4.5, 6.5], [4.5, 7.5]];
  let x = 0;
  for (let i = 0; i < NBARS; i++) {
    const w = Math.floor(i / BARS_PER_WORLD);
    const first = i % BARS_PER_WORLD === 0;
    if (i > 0) {
      const [lo, hi] = SPAN[w];
      x += i < 4 ? 4.5 + rnd() * 1.0 : lo + rnd() * (hi - lo);  // gentle start
    }
    const py = PY0 + (i === 0 || first ? 0 : rnd() * 2.4 - 1.2); // world-entry bar is easy
    const def = { x, py, w };
    if (w === JUNGLE_W && !first) {  // Jungle mechanic: bars slowly drift on X
      def.mv = 0.6 + rnd() * 0.4; def.mvSpd = 0.45 + rnd() * 0.3; def.mvPh = rnd() * 6.28;
    }
    barDefs.push(def);
  }
}
const LEVEL_LEN = barDefs[NBARS - 1].x;
const worldSegs = [];
for (let w = 0; w < NWORLDS; w++) {
  const x0 = w === 0 ? -16 : (barDefs[w * BARS_PER_WORLD - 1].x + barDefs[w * BARS_PER_WORLD].x) / 2;
  const x1 = w === NWORLDS - 1 ? LEVEL_LEN + 14 : (barDefs[(w + 1) * BARS_PER_WORLD - 1].x + barDefs[(w + 1) * BARS_PER_WORLD].x) / 2;
  worldSegs.push({ x0, x1 });
}

const app = document.getElementById('app');
const stage = createStage(app);
const { scene, camera } = stage;
const world = createWorld(scene, worldSegs);

/* ══════════════ TRAPEZE RIG ══════════════ */
const barGroup = new THREE.Group();
scene.add(barGroup);
const bars = [];
const ropeMats = [
  new THREE.MeshStandardMaterial({ color: 0xb98cff, emissive: 0x5a2ea0, emissiveIntensity: 0.4, roughness: 0.5 }),  // circus
  new THREE.MeshStandardMaterial({ color: 0x55b043, emissive: 0x1e4a12, emissiveIntensity: 0.5, roughness: 0.8 }),  // jungle vine
  new THREE.MeshStandardMaterial({ color: 0xd8b06a, emissive: 0x6a4a1a, emissiveIntensity: 0.35, roughness: 0.85 }), // beach rope
  new THREE.MeshStandardMaterial({ color: 0x66eaff, emissive: 0x00a8d8, emissiveIntensity: 1.0, roughness: 0.35 }), // space neon
];
const barMat = new THREE.MeshStandardMaterial({ color: 0xffcf3f, emissive: 0xff8a00, emissiveIntensity: 0.8, roughness: 0.4, metalness: 0.2 });
const barReadyMat = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0x8affc1, emissiveIntensity: 1.6, roughness: 0.3 });
const BAR_SUPPORT_X = 0.62;
const anchorMat = new THREE.MeshStandardMaterial({ color: 0x2a1533 });

for (let i = 0; i < NBARS; i++) {
  const { x, py, w, mv, mvSpd, mvPh } = barDefs[i];
  const g = new THREE.Group();
  const ropes = [-1, 1].map(() => new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, L, 6), ropeMats[w]));
  const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 1.5, 10), barMat);
  bar.rotation.z = Math.PI / 2;
  bar.castShadow = true;
  ropes.forEach((rope) => {
    rope.userData.rest = rope.geometry.attributes.position.array.slice();
    g.add(rope);
  }); g.add(bar);
  barGroup.add(g);
  const anchors = [-1, 1].map((side) => {
    const anchor = new THREE.Mesh(new THREE.SphereGeometry(0.13, 8, 8), anchorMat);
    anchor.position.set(x + side * BAR_SUPPORT_X, py, 0);
    barGroup.add(anchor);
    return anchor;
  });
  bars.push({ x, bx: x, py, w, mv, mvSpd, mvPh, theta: (i % 2 ? 1 : -1) * SOLO_AMP * rnd(), omega: 0, g, ropes, bar, anchors });
}
const bobPos = (b) => new THREE.Vector3(b.x + L * Math.sin(b.theta), b.py - L * Math.cos(b.theta), 0);
const hangPos = (b) => bobPos(b).add(new THREE.Vector3(0, -HANG, 0));
function layoutBar(b, dt = 1 / 60) {
  b.ropeImpulse = (b.ropeImpulse || 0) * Math.exp(-3.4 * dt);
  const p = bobPos(b);
  b.bar.position.copy(p);
  b.ropes.forEach((rope, i) => {
    const side = i === 0 ? -1 : 1;
    rope.position.set((b.x + p.x) / 2 + side * BAR_SUPPORT_X, (b.py + p.y) / 2, 0);
    rope.rotation.z = b.theta;
    // Living twin ropes: a slight tension-dependent bow and damped release
    // ripple, with both endpoints fixed to the genuine rig geometry.
    const vertices = rope.geometry.attributes.position, rest = rope.userData.rest;
    const softness = 0.012 + 0.045 * Math.max(0, 1 - Math.abs(b.omega) / 2.2);
    for (let k = 0; k < rest.length; k += 3) {
      const along = (rest[k + 1] + L / 2) / L;
      const envelope = Math.sin(along * Math.PI);
      vertices.array[k] = rest[k] + envelope * (softness * Math.sin(b.theta) + b.ropeImpulse * Math.sin(along * 8 + G.t * 12));
    }
    vertices.needsUpdate = true;
    b.anchors[i].position.set(b.x + side * BAR_SUPPORT_X, b.py, 0);
  });
}

/* ══════════════ COLLECTIBLES: stars + bonus rings ══════════════ */
const starGroup = new THREE.Group();
scene.add(starGroup);
const stars = [];
const starMat = new THREE.MeshStandardMaterial({ color: 0xfff2b0, emissive: 0xffcf3f, emissiveIntensity: 1.8, roughness: 0.3 });
const starOutline = new THREE.Shape();
for (let i = 0; i < 10; i++) {
  const a = Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 0.16 : 0.36;
  const x = Math.cos(a) * r, y = Math.sin(a) * r;
  if (i === 0) starOutline.moveTo(x, y); else starOutline.lineTo(x, y);
}
starOutline.closePath();
const starGeo = new THREE.ExtrudeGeometry(starOutline, {depth:0.08,bevelEnabled:true,bevelThickness:0.02,bevelSize:0.02,bevelSegments:1,steps:1});
starGeo.translate(0,0,-0.04);
for (let i = 0; i < NBARS - 1; i++) {
  const A = barDefs[i], B = barDefs[i + 1];
  for (let k = 0; k < 2; k++) {
    const f = (k + 1) / 3;
    const x = A.x + f * (B.x - A.x);
    const y = (A.py + B.py) / 2 - L - HANG + Math.sin(f * Math.PI) * 1.5;
    const m = new THREE.Mesh(starGeo, starMat);
    m.position.set(x, y, 0);
    starGroup.add(m);
    stars.push({ m, got: false });
  }
}
const rings = [];
{
  const ringMat = new THREE.MeshStandardMaterial({ color: 0xfff2b0, emissive: 0xff6db0, emissiveIntensity: 1.5, roughness: 0.35 });
  const slots = [];
  for (let w = 0; w < NWORLDS; w++) for (const k of [2, 6, 9]) slots.push(w * BARS_PER_WORLD + k);
  for (const gi of slots) {
    if (gi + 1 >= NBARS) continue;
    const A = barDefs[gi], B = barDefs[gi + 1];
    const m = new THREE.Mesh(new THREE.TorusGeometry(1.0, 0.09, 10, 40), ringMat.clone());
    m.position.set((A.x + B.x) / 2, (A.py + B.py) / 2 - L - HANG + 1.25, 0);
    scene.add(m);
    // Space mechanic: rings bob up and down — thread them mid-flight
    rings.push({ m, got: false, gi, baseX: m.position.x, baseY: m.position.y, mvY: A.w === SPACE_W });
  }
}

/* ══════════════ SAFETY NETS (one save per world — generous!) ══════════════ */
function netTexture(repX) {
  const c = document.createElement('canvas'); c.width = c.height = 64;
  const ctx = c.getContext('2d');
  ctx.strokeStyle = '#cfe8ff'; ctx.lineWidth = 3;
  ctx.beginPath();
  for (let i = 0; i <= 64; i += 16) { ctx.moveTo(i, 0); ctx.lineTo(i, 64); ctx.moveTo(0, i); ctx.lineTo(64, i); }
  ctx.stroke();
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repX, 5);
  return tex;
}
const netGroup = new THREE.Group();
scene.add(netGroup);
const nets = [];
for (let w = 0; w < NWORLDS; w++) {
  const s = worldSegs[w];
  const wd = s.x1 - s.x0 - 3;
  const m = new THREE.Mesh(
    new THREE.PlaneGeometry(wd, 7),
    new THREE.MeshBasicMaterial({ map: netTexture(wd / 1.4), transparent: true, opacity: 0.3, side: THREE.DoubleSide, depthWrite: false })
  );
  m.rotation.x = -Math.PI / 2;
  m.position.set((s.x0 + s.x1) / 2, NET_Y, 0);
  netGroup.add(m);
  nets.push({ m, used: false, flashT: 0 });
}

/* ══════════════ DAILY LAYOUT (3D-7) — same X rail, heights & drifts re-rolled from the UTC date ══════════════ */
const basePy = barDefs.map((d) => ({ py: d.py, mv: d.mv, mvSpd: d.mvSpd, mvPh: d.mvPh }));
function applyLayout(daily, seed = dailySeed()) {
  let s = daily ? (seed * 2654435761) % 0x7fffffff : 0;
  const drnd = () => { s = (s * 1103515245 + 12345) & 0x7fffffff; return s / 0x7fffffff; };
  for (let i = 0; i < NBARS; i++) {
    const d = barDefs[i], first = i % BARS_PER_WORLD === 0, b = bars[i];
    if (daily) {
      d.py = i === 0 || first ? PY0 : PY0 + drnd() * 2.4 - 1.2;
      if (d.mv !== undefined) { d.mv = 0.6 + drnd() * 0.4; d.mvSpd = 0.45 + drnd() * 0.3; d.mvPh = drnd() * 6.28; }
    } else {
      d.py = basePy[i].py; d.mv = basePy[i].mv; d.mvSpd = basePy[i].mvSpd; d.mvPh = basePy[i].mvPh;
    }
    b.py = d.py; b.mv = d.mv; b.mvSpd = d.mvSpd; b.mvPh = d.mvPh;
    b.anchors.forEach((anchor) => { anchor.position.y = d.py; });
  }
  // stars & rings follow the re-rolled heights (X stays fixed so the 4 worlds' décor is untouched)
  let si = 0;
  for (let i = 0; i < NBARS - 1; i++) {
    const A = barDefs[i], B = barDefs[i + 1];
    for (let k = 0; k < 2; k++) {
      const f = (k + 1) / 3;
      stars[si].m.position.y = (A.py + B.py) / 2 - L - HANG + Math.sin(f * Math.PI) * 1.5;
      si++;
    }
  }
  for (const r of rings) {
    const A = barDefs[r.gi], B = barDefs[r.gi + 1];
    r.baseY = (A.py + B.py) / 2 - L - HANG + 1.25;
    r.m.position.y = r.baseY;
  }
}

/* ══════════════ FIREWORKS (3D-7) — one pooled additive Points system, 3-5 salvos ══════════════ */
const FW_N = 260;
const fwPos = new Float32Array(FW_N * 3).fill(-999);
const fwCol = new Float32Array(FW_N * 3);
const fwGeo = new THREE.BufferGeometry();
fwGeo.setAttribute('position', new THREE.BufferAttribute(fwPos, 3));
fwGeo.setAttribute('color', new THREE.BufferAttribute(fwCol, 3));
const fwPts = new THREE.Points(fwGeo, new THREE.PointsMaterial({ size: 0.3, vertexColors: true, transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending, depthWrite: false }));
scene.add(fwPts);
const fwP = [];
for (let i = 0; i < FW_N; i++) fwP.push({ life: 0, max: 1, x: 0, y: -999, z: 0, vx: 0, vy: 0, vz: 0 });
let fwSalvos = [];
const _fc = new THREE.Color();
function fwBurst(x, y, z) {
  const hue = Math.random();
  let made = 0;
  for (let i = 0; i < FW_N && made < 52; i++) {
    const p = fwP[i];
    if (p.life > 0) continue;
    p.max = p.life = 1.1 + Math.random() * 0.6;
    p.x = x; p.y = y; p.z = z;
    const a = Math.random() * Math.PI * 2, b = Math.acos(Math.random() * 2 - 1), sp = 4.5 + Math.random() * 2.5;
    p.vx = Math.sin(b) * Math.cos(a) * sp; p.vy = Math.cos(b) * sp; p.vz = Math.sin(b) * Math.sin(a) * sp * 0.4;
    _fc.setHSL((hue + Math.random() * 0.08) % 1, 1, 0.6);
    fwCol[i * 3] = _fc.r; fwCol[i * 3 + 1] = _fc.g; fwCol[i * 3 + 2] = _fc.b;
    made++;
  }
  if (!reduceFlashes()) flash(0.12);
  sfx.firework();
}
function fireworksShow(n) {
  fwSalvos = [];
  const bx = hero.position.x, by = Math.max(hero.position.y, 0);
  for (let i = 0; i < n; i++) fwSalvos.push({ t: G.t + 0.3 + i * 0.6, x: bx + (Math.random() * 12 - 6), y: by + 4 + Math.random() * 3.5, z: -2 + Math.random() * 4 });
  sfx.ovation();
}
function updateFireworks(dt) {
  for (let i = fwSalvos.length - 1; i >= 0; i--) {
    if (G.t >= fwSalvos[i].t) { const sv = fwSalvos[i]; fwBurst(sv.x, sv.y, sv.z); fwSalvos.splice(i, 1); }
  }
  let any = false;
  for (let i = 0; i < FW_N; i++) {
    const p = fwP[i];
    if (p.life <= 0) { fwPos[i * 3 + 1] = -999; continue; }
    any = true;
    p.life -= dt;
    p.vy -= 3.2 * dt; p.vx *= 1 - dt * 0.8; p.vz *= 1 - dt * 0.8;
    p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt;
    fwPos[i * 3] = p.x; fwPos[i * 3 + 1] = p.y; fwPos[i * 3 + 2] = p.z;
  }
  if (any) { fwGeo.attributes.position.needsUpdate = true; fwGeo.attributes.color.needsUpdate = true; }
}

/* ══════════════ TRAIL (ribbon of additive points) ══════════════ */
const TRAIL_N = 36;
const trailPos = new Float32Array(TRAIL_N * 3);
const trailCol = new Float32Array(TRAIL_N * 3);
const trailGeo = new THREE.BufferGeometry();
trailGeo.setAttribute('position', new THREE.BufferAttribute(trailPos, 3));
trailGeo.setAttribute('color', new THREE.BufferAttribute(trailCol, 3));
const trail = new THREE.Points(trailGeo, new THREE.PointsMaterial({ size: 0.45, vertexColors: true, transparent: true, opacity: 1, blending: THREE.AdditiveBlending, depthWrite: false, sizeAttenuation: true }));
trail.visible = false;
scene.add(trail);
const _tc = new THREE.Color();
function trailReset(p) { for (let i = 0; i < TRAIL_N; i++) { trailPos[i * 3] = p.x; trailPos[i * 3 + 1] = p.y; trailPos[i * 3 + 2] = p.z; } trailGeo.attributes.position.needsUpdate = true; }
function trailPush(p, rainbow, t) {
  for (let i = 0; i < TRAIL_N - 1; i++) {
    trailPos[i * 3] = trailPos[(i + 1) * 3]; trailPos[i * 3 + 1] = trailPos[(i + 1) * 3 + 1]; trailPos[i * 3 + 2] = trailPos[(i + 1) * 3 + 2];
  }
  const j = (TRAIL_N - 1) * 3;
  trailPos[j] = p.x; trailPos[j + 1] = p.y; trailPos[j + 2] = p.z;
  for (let i = 0; i < TRAIL_N; i++) {
    const f = i / TRAIL_N;
    if (rainbow) _tc.setHSL((t * 0.6 + f * 0.9) % 1, 1, 0.55); else _tc.setHSL(0.12, 1, 0.5 + f * 0.2);
    trailCol[i * 3] = _tc.r * f; trailCol[i * 3 + 1] = _tc.g * f; trailCol[i * 3 + 2] = _tc.b * f;
  }
  trailGeo.attributes.position.needsUpdate = true;
  trailGeo.attributes.color.needsUpdate = true;
}

/* ══════════════ PARTICLES (confetti / star dust pool) ══════════════ */
const CONF_N = 240;
const confPos = new Float32Array(CONF_N * 3).fill(-999);
const confCol = new Float32Array(CONF_N * 3);
const confGeo = new THREE.BufferGeometry();
confGeo.setAttribute('position', new THREE.BufferAttribute(confPos, 3));
confGeo.setAttribute('color', new THREE.BufferAttribute(confCol, 3));
const confetti = new THREE.Points(confGeo, new THREE.PointsMaterial({ size: 0.22, vertexColors: true, transparent: true, opacity: 0.95, depthWrite: false }));
scene.add(confetti);
const confP = [];
for (let i = 0; i < CONF_N; i++) confP.push({ life: 0, x: 0, y: -999, z: 0, vx: 0, vy: 0, vz: 0 });
const CONF_PAL = [0xff5c7a, 0xffcf3f, 0x54c8ff, 0x8affc1, 0xb98cff];
function burst(p, n, gold, speed = 5) {
  let made = 0;
  for (let i = 0; i < CONF_N && made < n; i++) {
    const c = confP[i];
    if (c.life > 0) continue;
    c.life = 0.8 + Math.random() * 0.6;
    c.x = p.x; c.y = p.y; c.z = p.z;
    const a = Math.random() * Math.PI * 2, b = Math.random() * Math.PI - Math.PI / 2, s = speed * (0.4 + Math.random() * 0.8);
    c.vx = Math.cos(a) * Math.cos(b) * s; c.vy = Math.sin(b) * s + 2.5; c.vz = Math.sin(a) * Math.cos(b) * s * 0.5;
    _tc.setHex(gold ? 0xffcf3f : CONF_PAL[(Math.random() * CONF_PAL.length) | 0]);
    confCol[i * 3] = _tc.r; confCol[i * 3 + 1] = _tc.g; confCol[i * 3 + 2] = _tc.b;
    made++;
  }
}
function updateConfetti(dt) {
  let any = false;
  for (let i = 0; i < CONF_N; i++) {
    const c = confP[i];
    if (c.life <= 0) { confPos[i * 3 + 1] = -999; continue; }
    any = true;
    c.life -= dt;
    c.vy -= 9 * dt;
    c.x += c.vx * dt; c.y += c.vy * dt; c.z += c.vz * dt;
    confPos[i * 3] = c.x; confPos[i * 3 + 1] = c.y; confPos[i * 3 + 2] = c.z;
  }
  if (any) confGeo.attributes.position.needsUpdate = true, confGeo.attributes.color.needsUpdate = true;
}

/* ══════════════ WIND STREAKS (Beach gusts made visible) ══════════════ */
const WIND_N = 70;
const windPos = new Float32Array(WIND_N * 3);
const windGeo = new THREE.BufferGeometry();
windGeo.setAttribute('position', new THREE.BufferAttribute(windPos, 3));
const windPts = new THREE.Points(windGeo, new THREE.PointsMaterial({ color: 0xcfeaff, size: 0.16, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }));
scene.add(windPts);
const windSeed = [];
for (let i = 0; i < WIND_N; i++) windSeed.push({ ox: Math.random() * 28 - 14, y: Math.random() * 14 - 6, z: Math.random() * 12 - 6 });
function updateWind(dt) {
  const on = G.mode === 'playing' && Math.abs(G.wind) > 0.2;
  const m = windPts.material;
  m.opacity += ((on ? 0.55 : 0) - m.opacity) * Math.min(1, dt * 5);
  windPts.visible = m.opacity > 0.02;
  if (!windPts.visible) return;
  for (let i = 0; i < WIND_N; i++) {
    const s = windSeed[i];
    s.ox += G.wind * 9 * dt;
    if (s.ox > 14) s.ox -= 28; else if (s.ox < -14) s.ox += 28;
    windPos[i * 3] = hero.position.x + s.ox;
    windPos[i * 3 + 1] = s.y + Math.sin(G.t * 2 + i) * 0.4;
    windPos[i * 3 + 2] = s.z;
  }
  windGeo.attributes.position.needsUpdate = true;
}

/* ══════════════ HERO & STATE ══════════════ */
let hero = createHero('marc');
scene.add(hero);

const G = {
  mode: 'menu', char: 'marc',
  active: 0, state: 'swing',            // swing | fly | fumble
  score: 0, combo: 0, comboT: 0, lives: 3,
  t: 0, spin: 0,
  pumpAmp: 1.0, holding: false, armed: false,
  grade: '', lastFlips: 0, lastFlipBonus: 0,
  trick: false, flipRot: 0, salute: 0,
  world: 0, wind: 0, windOff: 0, netBounce: false, netSaves: 0,
  lap: 0, diffN: 0, wScore: [0, 0, 0, 0], runMedals: [0, 0, 0, 0],
  starsGot: 0, flipsTot: 0, maxCombo: 0,
  flyFrom: new THREE.Vector3(), flyTo: new THREE.Vector3(), flyT: 0, flyDur: 0.72, arcH: 2.4, flyNext: -1, flyMode: 'catch',
  vel: new THREE.Vector3(), flightVelocity: new THREE.Vector3(), flightGravity: GF, simT: 0,
  landSpin: null, lastCatchGap: 0, lastCatchAngleDelta: 0,
  timeScale: 1, slowmo: 0, fovKick: 0, shake: 0,
  attract: false, daily: false, dailyRunSeed: null,
};
const IDLE_PAUSE_AFTER = 20;
// A second finger or an unrelated button must never release the grip held by
// the first finger, Space, or a gamepad. Keep ownership until its own release.
const heldInputs = new Set();
let activePointerId = null;
function clearHeldInputs() { heldInputs.clear(); activePointerId = null; G.holding = false; G.armed = false; }

/* ══════════════ MENU PODIUM (3D character select) ══════════════ */
const PODX = -7, PODTOP = -7.65;
const menuGroup = new THREE.Group();
scene.add(menuGroup);
const turntable = new THREE.Group();
turntable.position.set(PODX, 0, 0);
menuGroup.add(turntable);
const podBase = new THREE.Mesh(
  new THREE.CylinderGeometry(3.1, 3.5, 0.7, 40),
  new THREE.MeshStandardMaterial({ color: 0x6a1026, roughness: 0.4, metalness: 0.5, emissive: 0x1a0208, emissiveIntensity: 0.4 })
);
podBase.position.y = PODTOP - 0.35; podBase.receiveShadow = true;
turntable.add(podBase);
const podRim = new THREE.Mesh(
  new THREE.TorusGeometry(3.28, 0.15, 8, 48),
  new THREE.MeshStandardMaterial({ color: 0xffcf3f, emissive: 0xffab00, emissiveIntensity: 1.1, roughness: 0.4 })
);
podRim.rotation.x = Math.PI / 2; podRim.position.y = PODTOP; turntable.add(podRim);
const menuHeroes = {};
for (const [nm, lx] of [['marc', -1.4], ['claire', 1.4]]) {
  const h = createHero(nm);
  h.position.set(lx, PODTOP + 0.7, 0.1);
  turntable.add(h);
  menuHeroes[nm] = h;
}
const menuSpot = new THREE.SpotLight(0xffffff, 110, 24, Math.PI / 6.5, 0.4, 1.2);
menuSpot.position.set(PODX, 7, 7);
const menuSpotTgt = new THREE.Object3D(); menuSpotTgt.position.set(PODX, PODTOP, 0); scene.add(menuSpotTgt);
menuSpot.target = menuSpotTgt; scene.add(menuSpot);

/* ══════════════ CURTAIN (opens once on first menu) ══════════════ */
const curtain = new THREE.Group();
scene.add(curtain);
const velvet = new THREE.MeshStandardMaterial({ color: 0x8f0f22, roughness: 0.7, emissive: 0x2a0208, emissiveIntensity: 0.45, side: THREE.DoubleSide });
const drapes = [];
for (const side of [-1, 1]) {
  const d = new THREE.Mesh(new THREE.BoxGeometry(3.8, 8.4, 0.3), velvet);
  const x0 = PODX + side * 1.9;
  d.position.set(x0, -3.4, 4.2);
  curtain.add(d);
  drapes.push({ mesh: d, side, x0 });
}
const valance = new THREE.Mesh(
  new THREE.BoxGeometry(8.4, 1.5, 0.5),
  new THREE.MeshStandardMaterial({ color: 0xffcf3f, emissive: 0xffab00, emissiveIntensity: 0.9, roughness: 0.4 })
);
valance.position.set(PODX, 1.1, 4.3);
curtain.add(valance);
let curtainOpen = 0, curtainOpening = false, menuShown = false, menuSpin = 0;

/* ══════════════ CINEMATIC INTRO (3D-7) — fly-through + spots + animated logo, skippable ══════════════ */
const LOWFX = new URLSearchParams(location.search).has('lowfx');
const intro = { active: false, done: false, t: 0, lit: 0 };
let baseLights = null;   // captured lazily so we always restore the stage's real values
const INTRO_DUR = 3.6, INTRO_SPOTS = [0.7, 1.3, 1.9];
function playIntro() {
  if (intro.active || G.mode !== 'menu') return;   // intro only makes sense over the menu scene
  if (!baseLights) baseLights = { key: stage.key.intensity, rim: stage.rim.intensity, fill: stage.fill.intensity, amb: stage.ambient.intensity };
  intro.active = true; intro.t = 0; intro.lit = 0;
  stage.key.intensity = baseLights.key * 0.06;
  stage.rim.intensity = baseLights.rim * 0.06;
  stage.fill.intensity = baseLights.fill * 0.06;
  stage.ambient.intensity = baseLights.amb * 0.25;
  ui.menu.classList.add('hidden');
  ui.introLogo.classList.remove('show');
}
function finishIntro() {
  intro.active = false; intro.done = true;
  if (baseLights) {
    stage.key.intensity = baseLights.key; stage.rim.intensity = baseLights.rim;
    stage.fill.intensity = baseLights.fill; stage.ambient.intensity = baseLights.amb;
  }
  ui.introLogo.classList.remove('show');
  if (G.mode === 'menu') ui.menu.classList.remove('hidden');
  if (curtainOpen < 1) curtainOpening = true;
  lastInputT = G.t;
}
function updateIntro(dt) {
  intro.t += dt;
  const T = intro.t, k = Math.min(1, T / INTRO_DUR);
  while (intro.lit < 3 && T > INTRO_SPOTS[intro.lit]) {   // spots wake up one by one
    intro.lit++;
    if (intro.lit === 1) stage.key.intensity = baseLights.key;
    else if (intro.lit === 2) { stage.rim.intensity = baseLights.rim; stage.fill.intensity = baseLights.fill; }
    else stage.ambient.intensity = baseLights.amb;
    if (!reduceFlashes()) flash(0.1);
    sfx.spot();
  }
  const e = 1 - Math.pow(1 - k, 3);   // ease-out dolly: high above the rail → down to the podium
  camera.position.set(
    PODX + (1 - e) * 36,
    -3.4 + (1 - e) * 12.5,
    8.8 + (1 - e) * 15 + Math.sin(k * Math.PI) * 3
  );
  const look = new THREE.Vector3(PODX + (1 - e) * 16, -5 + (1 - e) * 7, 0);
  camera.lookAt(look);
  if (camera.fov !== 55) { camera.fov = 55; camera.updateProjectionMatrix(); }
  if (T > 2.2) ui.introLogo.classList.add('show');
  if (T >= INTRO_DUR) { sfx.fanfare(); finishIntro(); }
}

function updateMenuSelection() {
  for (const nm in menuHeroes) {
    const sel = nm === G.char;
    menuHeroes[nm].position.y = PODTOP + 0.7 + (sel ? 0.4 : 0);
  }
}
function refreshBest() {
  if (REC.high <= 0) { ui.best.classList.add('hidden'); return; }
  const medals = REC.medals.map((t, w) => WORLD_ICON[w] + MEDAL_ICON[t]).join('  ');
  ui.best.innerHTML = 'BEST ' + REC.high.toLocaleString('en') + ' ⭐ · COMBO x' + REC.combo +
    '<span class="medals">' + medals + '</span>';
  ui.best.classList.remove('hidden');
}
function refreshMute() { ui.muteBtn.textContent = REC.mute ? '🔇' : '🔊'; }
function refreshFx() {
  ui.fxBtn.textContent = REC.reduceFx ? '🌙' : '✨';
  ui.fxBtn.classList.toggle('on', REC.reduceFx);
  ui.fxBtn.setAttribute('aria-pressed', String(REC.reduceFx));
  ui.fxBtn.setAttribute('aria-label', REC.reduceFx ? 'Flashes reduced — tap to restore' : 'Reduce flashes');
}

/* ── leaderboard rendering (menu panel + end screen) — LOCAL / WORLD tabs (3D-8) ── */
function renderBoard(el, highlightIdx) {
  const showWorld = netConfigured();
  const tab = showWorld ? boardTab : 'local';
  let html = '<div class="bTitle">🏆 HIGH SCORES</div>';
  if (showWorld) {
    html += '<div class="bTabs">' +
      '<span class="bTab' + (tab === 'local' ? ' sel' : '') + '" data-tab="local">LOCAL</span>' +
      '<span class="bTab' + (tab === 'world' ? ' sel' : '') + '" data-tab="world">WORLD</span></div>';
  }
  if (tab === 'world') {
    if (worldLoading && !worldRows) html += '<div class="bEmpty">…</div>';
    else if (!worldRows || !worldRows.length) html += '<div class="bEmpty">No world scores yet —<br>be the first to fly!</div>';
    else for (let i = 0; i < worldRows.length; i++) {
      const e = worldRows[i];   // sanitized in net.js (name up to 20 chars, clamped ints)
      const mine = lastNetSubmit && e.i === lastNetSubmit.i && e.s === lastNetSubmit.s;
      html += '<div class="bRow' + (mine ? ' hl' : '') + '">' +
        '<span class="bRk">' + (i + 1) + '</span>' +
        '<span class="bIn">' + sanitizeName(e.i) + '</span>' +
        '<span class="bMe">' + (e.l > 0 ? '🔁' : WORLD_ICON[e.w]) + '</span>' +
        '<span class="bSc">' + e.s.toLocaleString('en') + '</span></div>';
    }
  } else if (!BOARD.length) {
    html += '<div class="bEmpty">No scores yet —<br>be the first to fly!</div>';
  } else for (let i = 0; i < BOARD.length; i++) {
    const e = BOARD[i];
    const medal = e.m > 0 ? MEDAL_ICON[e.m] : '';
    html += '<div class="bRow' + (i === highlightIdx ? ' hl' : '') + '">' +
      '<span class="bRk">' + (i + 1) + '</span>' +
      '<span class="bIn">' + sanitizeName(e.i) + '</span>' +
      '<span class="bMe">' + medal + '</span>' +
      '<span class="bSc">' + e.s.toLocaleString('en') + '</span></div>';
  }
  el.innerHTML = html;
  el.querySelectorAll('.bTab').forEach((t) => t.addEventListener('click', (ev) => {
    ev.stopPropagation();
    if (boardTab === t.dataset.tab) return;
    boardTab = t.dataset.tab;
    if (boardTab === 'world') refreshWorldBoard();
    refreshBoard(); sfx.click();
  }));
}
function refreshBoard() {
  renderBoard(ui.menuBoard, lastBoardIdx);
  if (!ui.over.classList.contains('hidden') && !ui.overBoard.classList.contains('hidden')) renderBoard(ui.overBoard, lastBoardIdx);
}
/* fetch the world top-10 (menu / end-of-run only — never mid-game). Silent fallback:
 * any failure keeps or returns to the LOCAL tab, no error is ever shown. */
function refreshWorldBoard(force) {
  if (!netConfigured()) return;
  if (worldFetchP && !force) return;
  worldLoading = true;
  refreshBoard();
  const p = fetchWorldTop(10).then((rows) => {
    if (worldFetchP !== p) return;      // superseded by a newer fetch
    worldLoading = false; worldFetchP = null;
    if (rows) worldRows = rows;
    else if (!worldRows) boardTab = 'local';   // nothing to show: quiet local fallback
    refreshBoard();
  });
  worldFetchP = p;
}

/* ── name entry (real text field — desktop keyboard, mobile virtual keyboard, gamepad A to confirm) ── */
function openEntry(rank) {
  ui.entryInput.value = '';
  ui.entryRank.textContent = '#' + (rank + 1) + ' place';
  ui.entryScore.textContent = 'Score ' + G.score.toLocaleString('en');
  ui.over.classList.add('hidden'); ui.entry.classList.remove('hidden');
  sfx.fanfare();
  // autofocus opens the native virtual keyboard on mobile; rAF lets the screen swap settle first
  requestAnimationFrame(() => { try { ui.entryInput.focus({ preventScroll: true }); } catch (e) { ui.entryInput.focus(); } });
}
function entryConfirm() {
  if (ui.entry.classList.contains('hidden')) return;
  const name = sanitizeName(ui.entryInput.value);
  lastBoardIdx = boardAdd(name, G.score, Math.max(...G.runMedals), G.lap);
  // world leaderboard (3D-8): submit at the same moment — no extra entry screen.
  // One submit per run (netNewRun in startGame); daily runs stay off the board (different rail).
  if (netConfigured() && !G.daily) {
    lastNetSubmit = { i: name, s: Math.max(0, Math.min(SCORE_MAX, Math.round(G.score))) };
    submitWorldScore({ name, score: G.score, world: G.world, lap: G.lap })
      .then((ok) => { if (ok) refreshWorldBoard(true); });
  }
  ui.entry.classList.add('hidden');
  sfx.click();
  showOver();
}

function refreshDaily() {
  const d = loadDaily();
  ui.dailyBest.textContent = d ? "Today's best: " + d.s.toLocaleString('en') : 'New rail every day — same for everyone!';
}
function enterMenu() {
  G.mode = 'menu';
  clearHeldInputs();
  hero.visible = false;
  menuGroup.visible = true; curtain.visible = true; menuSpot.visible = true;
  ui.attractBar.classList.remove('show');
  ui.hud.style.display = 'none'; tapBtn.classList.remove('on'); trail.visible = false;  // e.g. leaving the demo mid-flight
  ui.pause.classList.add('hidden'); ui.pauseBtn.classList.add('hidden'); ui.introBtn.classList.remove('hidden');
  ui.timingCue.style.display = 'none';
  if (!menuShown) {
    menuShown = true; curtainOpen = 0;
    // first menu ever: cinematic intro (auto-skipped on ?lowfx / reduced motion)
    if (!intro.done && !LOWFX && !reduceMotion()) { playIntro(); }
    else { intro.done = true; curtainOpening = true; }
  }
  ui.over.classList.add('hidden'); ui.entry.classList.add('hidden');
  if (!intro.active) ui.menu.classList.remove('hidden');
  lastInputT = G.t;
  updateMenuSelection();
  refreshBest();
  refreshBoard();
  if (netConfigured()) refreshWorldBoard();   // 3D-8: fetch only at the menu, never mid-game
  refreshDaily();
}

function rebuildHero() { scene.remove(hero); hero = createHero(G.char); hero.visible = G.mode !== 'menu'; scene.add(hero); }
function placeHeroOnBar(b) {
  // The bar stays horizontal between its two parallel ropes. Keep the acrobat
  // upright too, so both hands remain on the bar throughout the swing.
  hero.position.copy(hangPos(b));
  hero.rotation.z = 0;
}
function vibrate(ms) { if (navigator.vibrate) { try { navigator.vibrate(ms); } catch (e) {} } }

/* ══════════════ UI ══════════════ */
const $ = (id) => document.getElementById(id);
const ui = { menu: $('menu'), pause: $('pause'), pauseTitle: $('pauseTitle'), pauseBtn: $('pauseBtn'), introBtn: $('introBtn'), timingCue: $('timingCue'), over: $('over'), hud: $('hud'), score: $('score'), lives: $('lives'), combo: $('combo'), grade: $('grade'), comboHold: $('comboHold'), comboFill: $('comboFill'), big: $('bigmsg'), bigsub: $('bigsub'), flash: $('flash'), banner: $('banner'), bannerTxt: $('bannerTxt'), worldTag: $('worldTag'), wind: $('windTag'), best: $('best'), newBest: $('newBest'), overStats: $('overStats'), overMedals: $('overMedals'), muteBtn: $('muteBtn'), fxBtn: $('fxBtn'), gpBadge: $('gpBadge'), menuBoard: $('menuBoard'), overBoard: $('overBoard'), entry: $('entry'), entryRank: $('entryRank'), entryScore: $('entryScore'), entryInput: $('entryInput'), photoWrap: $('photoWrap'), photoImg: $('photoImg'), shareBtn: $('shareBtn'), introLogo: $('introLogo'), attractBar: $('attractBar'), dailyBest: $('dailyBest') };
let lastScore = -1;
function refreshHUD() {
  const journeyFill = document.getElementById('journeyFill'), journeyLabel = document.getElementById('journeyLabel');
  if (journeyFill) journeyFill.style.width = ((G.active % BARS_PER_WORLD) / (BARS_PER_WORLD - 1) * 100) + '%';
  if (journeyLabel) journeyLabel.textContent = ['ACT I · THE GRAND CIRCUS', 'ACT II · THE ENCHANTED GARDEN', 'ACT III · THE SUNLIT COAST', 'ACT IV · THE STARS'][G.world];
  if (G.score !== lastScore) {
    ui.score.firstChild.textContent = String(G.score);
    ui.score.classList.remove('pop'); void ui.score.offsetWidth; ui.score.classList.add('pop');
    lastScore = G.score;
  }
  ui.lives.textContent = '❤'.repeat(Math.max(0, G.lives)) || '—';
}
let comboTimer = 0, gradeTimer = 0;
function showCombo(txt) { ui.combo.textContent = txt; ui.combo.style.opacity = '1'; comboTimer = 1.1; }
function showGrade(txt, color) { ui.grade.textContent = txt; ui.grade.style.color = color || '#fff'; ui.grade.style.opacity = '1'; ui.grade.classList.remove('zoom'); void ui.grade.offsetWidth; ui.grade.classList.add('zoom'); gradeTimer = 0.9; }
let flashV = 0;
function flash(v) { flashV = Math.max(flashV, reduceFlashes() ? v * 0.35 : v); }

const tapBtn = $('tapBtn');
$('playBtn').addEventListener('click', () => { initAudio(); sfx.click(); startGame(false); });
$('dailyBtn').addEventListener('click', () => { initAudio(); sfx.click(); startGame(true); });     // daily challenge (3D-7)
$('introBtn').addEventListener('click', () => { initAudio(); sfx.click(); playIntro(); });         // replay the cinematic intro
$('againBtn').addEventListener('click', () => { sfx.click(); enterMenu(); });
$('replayBtn').addEventListener('click', () => { initAudio(); sfx.click(); startGame(G.daily); });  // instant replay — no menu detour
function pauseGame(reason = 'manual') {
  if (G.mode !== 'playing' || G.attract) return;
  G.mode = 'paused'; clearHeldInputs(); spaceControlHeld = false;
  ui.pauseTitle.textContent = reason === 'idle' ? 'TAKE YOUR TIME' : 'PAUSED';
  ui.pause.classList.remove('hidden'); ui.pauseBtn.classList.add('hidden');
  ui.pauseBtn.setAttribute('aria-label', 'Pause game');
  tapBtn.classList.remove('on'); ui.timingCue.style.display = 'none';
  if (reason !== 'hidden') $('resumeBtn').focus({ preventScroll: true });
}
function resumeGame() {
  if (G.mode !== 'paused') return;
  G.mode = 'playing'; clearHeldInputs();
  ui.pause.classList.add('hidden'); ui.pauseBtn.classList.remove('hidden');
  tapBtn.classList.add('on'); lastInputT = G.t;
  app.focus({ preventScroll: true });
}
ui.pauseBtn.addEventListener('click', () => pauseGame());
$('resumeBtn').addEventListener('click', () => { sfx.click(); resumeGame(); });
$('pauseMenuBtn').addEventListener('click', () => { sfx.click(); enterMenu(); });
addEventListener('keydown', (e) => {
  if (e.code !== 'Escape' || e.repeat || (G.mode !== 'playing' && G.mode !== 'paused')) return;
  e.preventDefault();
  if (G.mode === 'playing') pauseGame(); else resumeGame();
});
addEventListener('blur', () => pauseGame('hidden'));
document.addEventListener('visibilitychange', () => { if (document.hidden) pauseGame('hidden'); });
ui.muteBtn.addEventListener('pointerdown', (e) => { e.stopPropagation(); });
ui.muteBtn.addEventListener('click', (e) => {
  e.stopPropagation(); initAudio();
  REC.mute = !REC.mute; setMuted(REC.mute); saveRec(); refreshMute(); if (!REC.mute) sfx.click();
});
refreshMute();
ui.fxBtn.addEventListener('pointerdown', (e) => { e.stopPropagation(); });
ui.fxBtn.addEventListener('click', (e) => {
  e.stopPropagation(); initAudio();
  REC.reduceFx = !REC.reduceFx; saveRec(); refreshFx(); sfx.click();
});
refreshFx();
function selectChar(c) {
  if (c !== 'marc' && c !== 'claire') return;
  document.querySelectorAll('.pick').forEach((p) => { p.classList.toggle('sel', p.dataset.char === c); p.setAttribute('aria-pressed', String(p.dataset.char === c)); });
  G.char = c;
  rebuildHero();
  updateMenuSelection();
}
document.querySelectorAll('.pick').forEach((el) => {
  el.addEventListener('click', () => selectChar(el.dataset.char));
  // keyboard focus support: divs with role="button" don't auto-activate on Enter/Space
  el.addEventListener('keydown', (e) => {
    if (e.code === 'Enter' || e.code === 'Space') { e.preventDefault(); selectChar(el.dataset.char); }
  });
});

/* name-entry: plain text field — Enter confirms, gamepad A confirms (see gpA below) */
$('entryOk').addEventListener('click', () => entryConfirm());
addEventListener('keydown', (e) => {
  if (ui.entry.classList.contains('hidden')) return;
  if (e.code === 'Enter') { entryConfirm(); e.preventDefault(); }
});

function startGame(daily) {
  initAudio();
  G.daily = !!daily;
  G.dailyRunSeed = G.daily ? dailySeed() : null;
  applyLayout(G.daily, G.dailyRunSeed);                          // daily: shared date-seeded rail — otherwise the base one
  G.mode = 'playing'; G.state = 'swing'; G.active = 0;
  G.score = 0; lastScore = -1; G.combo = 0; G.comboT = 0; G.lives = 3;
  G.spin = 0; G.pumpAmp = 1.0; clearHeldInputs();
  previewTimer = 0; previewPlan = null;
  G.grade = ''; G.lastFlips = 0; G.lastFlipBonus = 0; G.trick = false; G.flipRot = 0; G.salute = 0;
  G.timeScale = 1; G.slowmo = 0; G.fovKick = 0; G.shake = 0;
  G.world = 0; G.wind = 0; G.windOff = 0; G.netBounce = false; G.netSaves = 0;
  G.lap = 0; G.diffN = 0; G.wScore = [0, 0, 0, 0]; G.runMedals = [0, 0, 0, 0];
  G.starsGot = 0; G.flipsTot = 0; G.maxCombo = 0;
  lastBoardIdx = -1;
  netNewRun();   // 3D-8: re-arm the one-submit-per-run throttle
  pendingPhoto = false;
  if (lastPhotoURL) { URL.revokeObjectURL(lastPhotoURL); lastPhotoURL = null; lastPhotoBlob = null; }
  ui.entry.classList.add('hidden');
  ui.worldTag.textContent = WORLD_NAMES[0].toUpperCase();
  ui.wind.style.opacity = '0';
  for (const n of nets) { n.used = false; n.flashT = 0; }
  bars[0].theta = -1.0; bars[0].omega = 0;
  for (const s of stars) { s.got = false; s.m.visible = true; }
  for (const r of rings) { r.got = false; r.m.visible = true; }
  rebuildHero();
  layoutBar(bars[0]);
  placeHeroOnBar(bars[0]);
  snapPlayCamera();
  hero.visible = true;
  menuGroup.visible = false; curtain.visible = false; menuSpot.visible = false;
  ui.menu.classList.add('hidden'); ui.over.classList.add('hidden');
  ui.pause.classList.add('hidden'); ui.pauseBtn.classList.remove('hidden'); ui.introBtn.classList.add('hidden');
  ui.hud.style.display = 'flex';
  tapBtn.classList.add('on');
  lastInputT = G.t;
  app.focus({ preventScroll: true });
  refreshHUD();
}
function awardMedals() {
  for (let w = 0; w < NWORLDS; w++) {
    const t = medalTier(G.wScore[w]);
    if (t > G.runMedals[w]) G.runMedals[w] = t;
    if (t > REC.medals[w]) REC.medals[w] = t;
  }
}
let _newHigh = false;
function endGame() {
  G.mode = 'over';
  clearHeldInputs();
  ui.hud.style.display = 'none';
  ui.pause.classList.add('hidden'); ui.pauseBtn.classList.add('hidden'); ui.timingCue.style.display = 'none';
  ui.comboHold.style.opacity = '0';
  ui.wind.style.opacity = '0';
  tapBtn.classList.remove('on');
  trail.visible = false;
  if (G.attract) { exitAttract(); return; }   // demo run leaves no trace (no records, no board)
  awardMedals();
  _newHigh = G.score > REC.high;
  if (_newHigh) REC.high = G.score;
  if (G.maxCombo > REC.combo) REC.combo = G.maxCombo;
  saveRec();
  // daily challenge: its own best-of-day record; different rail so it stays off the main board
  let newDaily = false;
  if (G.daily) {
    const cur = loadDaily(G.dailyRunSeed);
    newDaily = G.dailyRunSeed === dailySeed() && (!cur || G.score > cur.s);
    saveDaily(G.score, G.dailyRunSeed);
  }
  const rank = G.daily ? -1 : boardRank(G.score);
  // grand finale: fireworks + ovation on a completed tour, a #1 score or a new daily best
  if (G.lap > 0 || (rank === 0 && G.score > 0) || newDaily) fireworksShow(reduceFlashes() ? 2 : 4);
  // arcade flow: a top-10 run stops to enter initials, then the end screen
  if (rank >= 0) openEntry(rank); else showOver();
}
function showOver() {
  ui.big.textContent = G.lap > 0 ? '🎉 What a run!' : 'Nice flying!';
  ui.bigsub.textContent = (G.daily ? '📅 DAILY · ' : '') + 'Score ' + G.score.toLocaleString('en') + ' · Best ' + (G.daily ? (loadDaily(G.dailyRunSeed) || { s: G.score }).s : REC.high).toLocaleString('en');
  ui.newBest.classList.toggle('hidden', !_newHigh);
  ui.overStats.innerHTML =
    '<div><b>' + G.starsGot + '</b>⭐ stars</div>' +
    '<div><b>' + G.flipsTot + '</b>🌀 flips</div>' +
    '<div><b>x' + G.maxCombo + '</b>🔥 best combo</div>' +
    '<div><b>' + (G.lap > 0 ? G.lap + (G.lap > 1 ? ' laps' : ' lap') : WORLD_NAMES[G.world]) + '</b>🌍 ' + (G.lap > 0 ? 'endless!' : 'reached') + '</div>';
  ui.overMedals.textContent = G.runMedals.map((t, w) => WORLD_ICON[w] + MEDAL_ICON[t]).join('  ');
  if (lastBoardIdx >= 0) { renderBoard(ui.overBoard, lastBoardIdx); ui.overBoard.classList.remove('hidden'); }
  else ui.overBoard.classList.add('hidden');
  if (lastPhotoURL) { ui.photoImg.src = lastPhotoURL; ui.photoWrap.classList.add('show'); ui.shareBtn.classList.remove('hidden'); }
  else { ui.photoWrap.classList.remove('show'); ui.shareBtn.classList.add('hidden'); }
  ui.over.classList.remove('hidden');
  if (_newHigh) sfx.applause(); else sfx.fanfare();
}

/* ══════════════ INPUT — hold to grip & pump, let go to fly, tap mid-air to flip ══════════════ */
function handleDown(source = 'script') {
  initAudio();
  if (G.mode !== 'playing') return;
  lastInputT = G.t;
  if (G.state === 'swing') { heldInputs.add(source); G.holding = true; G.armed = true; }
  else if (G.state === 'fly') {
    heldInputs.add(source); G.holding = true;
    if (!G.trick && G.flyT < G.flyDur * 0.68) { G.trick = true; sfx.flip(); }
  }
}
function handleUp(source = 'script') {
  if (!heldInputs.delete(source) || G.mode !== 'playing') return;
  lastInputT = G.t;
  G.holding = heldInputs.size > 0;
  if (G.state === 'swing' && G.armed && !G.holding) { G.armed = false; releaseBar(); }
}
// Space also needs to type a literal space in the name-entry field — don't hijack it as a
// flight control while that field is up (or more generally while any text input has focus).
const typingTarget = () => { const t = document.activeElement; return t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA'); };
let spaceControlHeld = false;
const gameSpace = (e) => G.mode === 'playing' && !typingTarget() &&
  !(e.target instanceof Element && e.target.closest('button, a, input, textarea, select, [role="button"]'));
addEventListener('keydown', (e) => {
  if (e.code === 'Space' && !e.repeat && gameSpace(e)) {
    e.preventDefault(); spaceControlHeld = true; handleDown('space');
  }
});
addEventListener('keyup', (e) => {
  if (e.code === 'Space' && spaceControlHeld) {
    e.preventDefault(); spaceControlHeld = false; handleUp('space');
  }
});
function pointerDown(e) {
  if ((e.pointerType === 'mouse' && e.button !== 0) || activePointerId !== null) return;
  e.preventDefault();
  activePointerId = e.pointerId;
  try { e.currentTarget.setPointerCapture(e.pointerId); } catch (err) {}
  handleDown('pointer');
}
function pointerUp(e) {
  if (e.pointerId !== activePointerId) return;
  activePointerId = null;
  handleUp('pointer');
}
app.addEventListener('pointerdown', pointerDown);
tapBtn.addEventListener('pointerdown', (e) => { e.stopPropagation(); pointerDown(e); });
addEventListener('pointerup', pointerUp);
addEventListener('pointercancel', pointerUp);
tapBtn.addEventListener('keydown', (e) => {
  if ((e.code === 'Enter' || e.code === 'Space') && !e.repeat) { e.preventDefault(); e.stopPropagation(); handleDown('tap-keyboard'); }
});
tapBtn.addEventListener('keyup', (e) => {
  if (e.code === 'Enter' || e.code === 'Space') { e.preventDefault(); e.stopPropagation(); handleUp('tap-keyboard'); }
});

/* ══════════════ GAMEPAD — button A = grip/release (same as Space), d-pad/stick to navigate ══════════════ */
let gpActive = false, gpPrevA = false;
const gpPrev = {};                       // edge state for d-pad buttons
function updateGpBadge() { ui.gpBadge.style.display = gpActive ? 'inline-block' : 'none'; }
function gpNav(d) {                       // directional input routed by screen
  if (intro.active || G.attract) { anyRealInput(); return; }
  // name entry: a gamepad can't type — d-pad has nothing to steer there anymore.
  if (!ui.entry.classList.contains('hidden')) return;
  if (G.mode === 'menu') {
    if (d === 'left') selectChar('marc');
    else if (d === 'right') selectChar('claire');
  }
}
function gpA(pressed) {                   // A pressed/released, routed by screen
  if (pressed && (intro.active || G.attract)) { anyRealInput(); return; }   // gamepad also skips intro / exits demo
  if (pressed) {
    lastInputT = G.t;
    if (G.mode === 'playing') handleDown('gamepad');
    else if (G.mode === 'paused') resumeGame();
    else if (!ui.entry.classList.contains('hidden')) {
      // a gamepad can't type a name — A confirms only once something was typed
      // (keyboard or mobile virtual keyboard); otherwise just focus the field.
      if (ui.entryInput.value.trim()) entryConfirm();
      else {
        try { ui.entryInput.focus({ preventScroll: true }); } catch (e) { ui.entryInput.focus(); }
        ui.entryInput.classList.remove('needsName'); void ui.entryInput.offsetWidth; ui.entryInput.classList.add('needsName');
        sfx.click();
      }
    }
    else if (G.mode === 'menu') { initAudio(); sfx.click(); startGame(false); }
    else if (G.mode === 'over') { initAudio(); sfx.click(); startGame(G.daily); }   // instant replay
  } else if (G.mode === 'playing') handleUp('gamepad');
}
let gpAxPrimed = true;
function pollGamepad() {
  const pads = navigator.getGamepads ? navigator.getGamepads() : [];
  let pad = null;
  for (const p of pads) { if (p) { pad = p; break; } }
  if (!!pad !== gpActive) { gpActive = !!pad; updateGpBadge(); }
  if (!pad) {
    // Losing the last grip device pauses safely instead of holding forever or
    // releasing the bar. Other held devices retain ownership of their input.
    if (heldInputs.delete('gamepad')) {
      G.holding = heldInputs.size > 0;
      if (!G.holding) { G.armed = false; pauseGame('controller'); }
    }
    gpPrevA = false; return;
  }
  const a = !!(pad.buttons[0] && pad.buttons[0].pressed);   // face button A
  if (a !== gpPrevA) { gpA(a); gpPrevA = a; }
  const edge = (i) => { const now = !!(pad.buttons[i] && pad.buttons[i].pressed); const was = gpPrev[i]; gpPrev[i] = now; return now && !was; };
  if (edge(9)) { if (G.mode === 'playing') pauseGame(); else if (G.mode === 'paused') resumeGame(); }
  if (edge(12)) gpNav('up'); if (edge(13)) gpNav('down');
  if (edge(14)) gpNav('left'); if (edge(15)) gpNav('right');
  const ax = pad.axes[0] || 0, ay = pad.axes[1] || 0;      // left stick as a debounced d-pad
  if (Math.abs(ax) < 0.3 && Math.abs(ay) < 0.3) gpAxPrimed = true;
  else if (gpAxPrimed && (Math.abs(ax) > 0.65 || Math.abs(ay) > 0.65)) {
    gpAxPrimed = false;
    if (Math.abs(ax) > Math.abs(ay)) gpNav(ax > 0 ? 'right' : 'left');
    else gpNav(ay > 0 ? 'down' : 'up');
  }
}
addEventListener('gamepadconnected', () => { gpActive = true; updateGpBadge(); });
addEventListener('gamepaddisconnected', () => pollGamepad());

/* ══════════════ OPT-IN ATTRACT / DEMO MODE (3D-7) ══════════════ */
let lastInputT = 0;
const bot = { flipped: false };
function startAttract() {
  if (G.mode !== 'menu' || intro.active || G.attract) return;
  G.attract = true;
  bot.flipped = false;
  G.char = Math.random() < 0.5 ? 'marc' : 'claire';
  startGame(false);
  ui.attractBar.classList.add('show');
}
function exitAttract() {
  if (!G.attract) return;
  G.attract = false;
  ui.attractBar.classList.remove('show');
  enterMenu();
}
function updateBot() {   // same strategy as the smoke-test bot: pump, release near the peak, flip against Beach wind
  if (G.state === 'swing') {
    bot.flipped = false;
    if (!G.holding) handleDown();
    else {
      const b = bars[G.active];
      if (b.omega > 0 && Math.abs(b.theta - 0.45 * G.pumpAmp) < 0.2 * G.pumpAmp && G.pumpAmp > 1.18 && launchPlan()) handleUp();
    }
  } else if (G.state === 'fly' && G.world === BEACH_W && !bot.flipped) { handleDown(); bot.flipped = true; }
}
// Any real input skips the intro or hands an explicitly started demo back to the menu.
function anyRealInput() {
  lastInputT = G.t;
  if (intro.active) finishIntro();
  else if (G.attract) exitAttract();
}
addEventListener('keydown', anyRealInput, true);
addEventListener('pointerdown', anyRealInput, true);

/* ══════════════ RELEASE: graded by timing ══════════════ */
const goodWindow = () => Math.max(0.24, 0.42 * Math.pow(0.95, G.diffN));
const perfectWindow = () => Math.max(0.065, 0.12 * Math.pow(0.95, G.diffN));
const apexGrace = (b, amp) => b.omega > -0.25 && b.omega <= 0.35 && b.theta > 0.62 * amp;
const releaseDiff = (b, amp) => apexGrace(b, amp) ? 0.2 : Math.abs(b.theta - 0.45 * amp) / amp;
// One small reach cushion makes a borderline finger lift land instead of
// fizzling out a few pixels before the next bar, without skipping a bar.
const reachFor = (base, amp, world) => base * (0.85 + (amp - AMP_MIN) / (AMP_MAX - AMP_MIN) * 0.3) * (world === SPACE_W ? 1.12 : 1) + 0.35;
function launchPlan() {
  const b = bars[G.active], next = bars[G.active + 1];
  if (!next || (b.omega <= 0.15 && !apexGrace(b, G.pumpAmp))) return null;
  const diff = releaseDiff(b, G.pumpAmp);
  const quality = diff < perfectWindow() ? 'perfect' : diff < goodWindow() ? 'good' : 'ok';
  const tangent = { x: L * b.omega * Math.cos(b.theta), y: L * b.omega * Math.sin(b.theta) };
  const gravity = GF * (b.w === SPACE_W ? 0.78 : 1);
  const plan = planIntercept({ from: hero.position, velocity: tangent, target: next,
    time: G.simT, gravity, early: G.active < 4, quality, hang: HANG });
  return plan ? { ...plan, quality } : null;
}
function releaseBar() {
  const b = bars[G.active], plan = launchPlan();
  b.ropeImpulse = 0.13;
  G.flyFrom.copy(hero.position); G.flyT = 0; G.spin = 0; G.landSpin = null;
  G.trick = false; G.flipRot = 0; G.lastFlips = 0; G.lastFlipBonus = 0;
  G.windOff = 0; G.flightGravity = GF * (b.w === SPACE_W ? 0.78 : 1);
  if (plan) {
    G.grade = plan.quality; G.flyMode = 'catch'; G.flyNext = G.active + 1;
    G.flyDur = plan.duration;
    G.flightVelocity.set(plan.vx, plan.vy, 0);
    G.flyTo.set(plan.target.x, plan.target.y, 0);
    showGrade(G.grade === 'perfect' ? 'PERFECT!' : G.grade === 'good' ? 'NICE RELEASE!' : 'REACH!', G.grade === 'perfect' ? '#ffcf3f' : '#b6ffe6');
  } else {
    // A miss keeps the real tangent. The player can see why it went short or
    // backwards, then retry from this bar rather than watching a canned arc.
    G.grade = 'fumble'; G.flyMode = 'short'; G.flyNext = -1; G.flyDur = 1.05;
    G.flightVelocity.set(L * b.omega * Math.cos(b.theta), L * b.omega * Math.sin(b.theta), 0);
    showGrade(b.omega < 0 ? 'WAIT FOR THE FORWARD SWING' : 'A LITTLE EARLIER', '#ffd3a6');
  }
  G.state = plan ? 'fly' : 'fumble';
  if (!plan) G.vel.copy(G.flightVelocity);
  G.fovKick = 0.45;
  trajectory.visible = false; landingHalo.visible = false;
  trail.visible = true; trailReset(hero.position);
  vibrate(plan ? 10 : 18); sfx.whoosh();
}

/* ══════════════ CATCH ══════════════ */
function enterWorld(w) {
  G.world = w;
  if (G.lap > 0) G.diffN++;   // endless: every world crossed raises the pace
  ui.bannerTxt.textContent = 'World ' + (w + 1) + ' — ' + WORLD_NAMES[w];
  ui.banner.classList.remove('show'); void ui.banner.offsetWidth; ui.banner.classList.add('show');
  ui.worldTag.textContent = WORLD_NAMES[w].toUpperCase() + (G.lap > 0 ? ' · LAP ' + (G.lap + 1) : '');
  flash(0.3); vibrate(18);
  setAudioWorld(w); sfx.fanfare(); sfx.applause(); refreshHUD();
}

/* endless mode: finishing the 4-world tour loops back to bar 0, faster */
function lapComplete() {
  G.lap++; G.diffN++;
  awardMedals(); G.wScore = [0, 0, 0, 0];
  for (const s of stars) { s.got = false; s.m.visible = true; }
  for (const r of rings) { r.got = false; r.m.visible = true; }
  for (const n of nets) { n.used = false; n.flashT = 0; }
  G.state = 'swing'; G.active = 0; G.armed = false; G.holding = false;
  G.windOff = 0; G.netBounce = false; G.world = 0; G.comboT = COMBO_TIME;
  const b = bars[0]; b.theta = -0.8; b.omega = 1.4;
  placeHeroOnBar(b); hero.rotation.z = 0; trail.visible = false;
  snapPlayCamera();
  ui.worldTag.textContent = 'CIRCUS · LAP ' + (G.lap + 1);
  ui.bannerTxt.textContent = G.lap === 1 ? '🎉 TOUR COMPLETE — ENDLESS MODE!' : 'LAP ' + (G.lap + 1) + ' — FASTER!';
  ui.banner.classList.remove('show'); void ui.banner.offsetWidth; ui.banner.classList.add('show');
  burst(hero.position, 60, true, 8); flash(0.35); vibrate(25);
  setAudioWorld(0); sfx.applause(); sfx.fanfare();
}

function doCatch(ci) {
  const flips = Math.floor(G.flipRot / (Math.PI * 2));
  const fromW = bars[G.active].w;
  G.active = ci; G.state = 'swing';
  const caught = bars[ci], previousAngle = caught.theta;
  caught.ropeImpulse = 0.08;
  // Preserve the intercepted bar's real pose and transfer tangential momentum.
  const arrivingY = G.flightVelocity.y - G.flightGravity * G.flyT;
  const angular = (G.flightVelocity.x * Math.cos(caught.theta) + arrivingY * Math.sin(caught.theta)) / L;
  caught.omega = THREE.MathUtils.clamp(caught.omega * 0.25 + angular * 0.75, 0.75, 3.2);
  G.lastCatchAngleDelta = Math.abs(caught.theta - previousAngle);
  placeHeroOnBar(caught);
  G.holding = heldInputs.size > 0; G.armed = G.holding;
  hero.rotation.z = 0; G.spin = 0;
  trail.visible = false;
  G.combo++; G.comboT = COMBO_TIME;
  if (G.combo > G.maxCombo) G.maxCombo = G.combo;
  let gain = (100 + (G.combo - 1) * 25) * (G.grade === 'perfect' ? 2 : 1);
  let flipBonus = flips > 0 ? 50 * flips * Math.max(1, G.combo) : 0;
  G.lastFlips = flips; G.lastFlipBonus = flipBonus;
  G.flipsTot += flips;
  G.score += gain + flipBonus;
  G.wScore[bars[ci].w] += gain + flipBonus;
  showCombo((G.combo > 1 ? `x${G.combo}  ` : '') + `+${gain + flipBonus}`);
  if (flips > 0) setTimeout(() => showGrade(`FLIP +${flipBonus}`, '#ff6db0'), 120);
  burst(hero.position, G.grade === 'perfect' ? 40 : 22, false, G.grade === 'perfect' ? 7 : 5);
  if (G.grade === 'perfect') {
    G.slowmo = reduceMotion() ? 0.15 : 0.4; G.salute = 0.7; sfx.perfect();
    // photo finish: capture the best (highest-combo) PERFECT catch of the run
    if (G.combo === G.maxCombo) capturePhotoFinish();
  } else sfx.catch(G.combo);
  flash(0.25); vibrate(16); refreshHUD();
  if (ci >= NBARS - 1) { lapComplete(); return; }
  if (bars[ci].w !== fromW) enterWorld(bars[ci].w);
}

function loseLife() {
  G.lives--; G.combo = 0; G.comboT = 0; G.netBounce = false; G.windOff = 0;
  G.shake = 0.15; flash(0.5); vibrate(30); sfx.fumble();
  trail.visible = false;
  refreshHUD();
  if (G.lives <= 0) { endGame(); return; }
  G.state = 'swing'; G.armed = false;
  const b = bars[G.active];
  b.theta = -G.pumpAmp * 0.6; b.omega = 0;
}

/* ══════════════ PHYSICS ══════════════ */
function stepBar(b, dt, driven) {
  stepPendulum(b, dt, driven ? G.pumpAmp : SOLO_AMP, driven, GP, L);
}

function physics(dt) {
  G.simT += dt;
  for (const b of bars) if (b.mv) b.x = b.bx + Math.sin(G.simT * b.mvSpd + b.mvPh) * b.mv;
  G.world = bars[G.active].w;
  // Beach mechanic: gusts of wind (visible streaks) push the flight arc
  if (G.world === BEACH_W) {
    const gp = Math.sin(G.t * 0.8);
    G.wind = Math.abs(gp) > 0.55 ? Math.sign(gp) * 1.6 * ((Math.abs(gp) - 0.55) / 0.45) : 0;
  } else G.wind = 0;
  ui.wind.textContent = G.wind > 0 ? '💨 »»' : '«« 💨';
  ui.wind.style.opacity = Math.abs(G.wind) > 0.25 ? '1' : '0';

  // pump toward held/rest amplitude
  G.pumpAmp += ((G.holding && G.state === 'swing' ? AMP_MAX : AMP_MIN) - G.pumpAmp) * Math.min(1, dt * 1.7);

  const spd = Math.min(1.4, 1 + 0.05 * G.diffN);   // endless: +5% swing speed per world crossed (capped)
  for (let i = 0; i < NBARS; i++) stepBar(bars[i], dt * (i === G.active ? spd : 1), i === G.active && G.state === 'swing');

  if (G.state === 'swing') {
    placeHeroOnBar(bars[G.active]);
  } else if (G.state === 'fly') {
    G.flyT += dt;
    const a = Math.min(1, G.flyT / G.flyDur);
    const point = projectileAt(G.flyFrom, G.flightVelocity, G.flightGravity, G.flyT);
    // Gusts nudge the ballistic path; the held mid-air tuck reduces their effect.
    G.windOff += G.wind * dt * (G.trick ? 0.06 : 0.16);
    hero.position.set(point.x + G.windOff, point.y, 0);
    if (a < 0.68) {
      G.spin += dt * (G.trick ? 16 : 6.5);
      if (G.trick) G.flipRot += dt * 16;
    } else {
      if (!G.landSpin) G.landSpin = { from: G.spin, to: Math.ceil((G.spin + 0.01) / (Math.PI * 2)) * Math.PI * 2 };
      const approach = THREE.MathUtils.clamp((a - 0.68) / 0.22, 0, 1);
      const smooth = approach * approach * (3 - 2 * approach);
      G.spin = THREE.MathUtils.lerp(G.landSpin.from, G.landSpin.to, smooth);
      if (G.trick) G.flipRot = Math.max(G.flipRot, G.spin);
    }
    hero.rotation.z = G.spin;
    trailPush(hero.position, G.trick, G.t);
    for (const r of rings) {
      if (!r.got && hero.position.distanceTo(r.m.position) < 1.15) {
        r.got = true; r.m.visible = false;
        G.score += 75; G.wScore[G.world] += 75; showCombo('+75 ◎'); burst(r.m.position, 26, true, 6); refreshHUD(); vibrate(10); sfx.ring();
      }
    }
    const next = bars[G.flyNext];
    const gap = next ? hero.position.distanceTo(hangPos(next)) : Infinity;
    // Contact is with the moving bar itself, after the acrobat has reached out.
    // A tiny grip radius absorbs thumb timing and the gentle beach gusts.
    if (G.flyMode === 'catch' && a >= 0.90 && gap < 0.30) {
      G.lastCatchGap = gap; doCatch(G.flyNext);
    } else if (G.flyT > G.flyDur + 0.14) {
      G.vel.set(G.flightVelocity.x, G.flightVelocity.y - G.flightGravity * G.flyT, 0);
      G.state = 'fumble'; G.spin = 0;
      if (G.flyMode === 'catch') showGrade('SO CLOSE — TRY THE GOLDEN ARC', '#ffd3a6');
    }
  } else if (G.state === 'fumble') {
    G.vel.y -= (G.world === SPACE_W ? GF * 0.8 : GF) * dt;  // Space: low gravity
    hero.position.addScaledVector(G.vel, dt);
    G.spin += dt * 4; hero.rotation.z = G.spin;
    trailPush(hero.position, false, G.t);
    const net = nets[G.world];
    if (!G.netBounce && G.vel.y < 0 && hero.position.y < NET_Y + 0.3 && net && !net.used) {
      // Bonus net: one save per world — bounce back up, no life lost
      net.used = true; net.flashT = 1; G.netBounce = true; G.netSaves++;
      G.vel.y = 9.5; G.vel.x = THREE.MathUtils.clamp(bars[G.active].x - hero.position.x, -3, 3) * 0.6;
      showGrade('SAVED BY THE NET!', '#8affc1');
      burst(hero.position, 26, false, 6); flash(0.2); vibrate(20); sfx.net();
    } else if (G.netBounce && G.vel.y <= 0) {  // bounce apex → back on the bar
      G.netBounce = false; G.state = 'swing'; G.armed = false; trail.visible = false;
      const b = bars[G.active]; b.theta = -G.pumpAmp * 0.6; b.omega = 0;
    } else if (hero.position.y < MISS_Y && !G.netBounce) loseLife();
  }

  // combo expiry (urgency)
  if (G.combo > 0) {
    G.comboT -= dt;
    if (G.comboT <= 0) { G.combo = 0; }
  }
  if (G.combo >= 2) {
    ui.comboHold.style.opacity = '1';
    ui.comboHold.firstChild.textContent = 'COMBO x' + G.combo;
    ui.comboFill.style.width = Math.max(0, (G.comboT / COMBO_TIME) * 100) + '%';
  } else ui.comboHold.style.opacity = '0';

  // stars
  for (const s of stars) {
    if (s.got) continue;
    s.m.rotation.y = Math.sin(G.simT * 1.8 + s.m.position.x) * 0.45; s.m.rotation.z = Math.sin(G.simT * 2 + s.m.position.x) * 0.14;
    if (hero.position.distanceTo(s.m.position) < 1.25) {
      s.got = true; s.m.visible = false;
      G.score += 25; G.wScore[G.world] += 25; G.starsGot++; showCombo('+25 ⭐'); burst(s.m.position, 12, true, 4); refreshHUD(); vibrate(8); sfx.star();
    }
  }
  // rings idle pulse (+ Space rings bob vertically)
  for (const r of rings) {
    if (r.got) continue;
    r.m.rotation.y += dt * 1.4;
    const s2 = 1 + Math.sin(G.t * 4) * 0.05; r.m.scale.setScalar(s2);
    if (r.mvY) r.m.position.y = r.baseY + Math.sin(G.t * 1.3 + r.baseX) * 1.2;
  }
}

// A preview beside the action uses exactly the same solver as the release.
const previewPoints = new Float32Array(25 * 3);
const previewGeometry = new THREE.BufferGeometry();
previewGeometry.setAttribute('position', new THREE.BufferAttribute(previewPoints, 3));
const previewMaterial = new THREE.PointsMaterial({ color: 0xffd76e, size: 0.12, transparent: true, opacity: 0.75, depthWrite: false });
const trajectory = new THREE.Points(previewGeometry, previewMaterial);
trajectory.frustumCulled = false; trajectory.visible = false; scene.add(trajectory);
const landingHalo = new THREE.Mesh(new THREE.TorusGeometry(0.48, 0.045, 6, 32), new THREE.MeshBasicMaterial({ color: 0xffd76e, transparent: true, opacity: 0.85, depthWrite: false }));
landingHalo.visible = false; scene.add(landingHalo);
let previewTimer = 0, previewPlan = null;
function updateControlCue(dt = 0.016) {
  trajectory.visible = false; landingHalo.visible = false;
  if (G.mode !== 'playing') return;
  if (G.state !== 'swing') {
    ui.timingCue.style.display = 'none';
    tapBtn.textContent = G.state === 'fly' ? 'TUCK' : 'HOLD';
    return;
  }
  tapBtn.textContent = G.holding ? 'RELEASE' : 'HOLD';
  ui.timingCue.style.display = 'block';
  previewPlan = launchPlan();
  const b = bars[G.active], diff = releaseDiff(b, G.pumpAmp);
  const inWindow = (b.omega > 0.15 || apexGrace(b, G.pumpAmp)) && diff < goodWindow();
  const ready = G.holding && inWindow && !!previewPlan;
  ui.timingCue.classList.toggle('ready', ready);
  ui.timingCue.textContent = ready ? 'RELEASE NOW' : G.holding ? 'KEEP HOLDING' : 'HOLD TO SWING';
  if (G.holding && previewPlan && inWindow) {
    const velocity = { x: previewPlan.vx, y: previewPlan.vy };
    for (let i = 0; i < 25; i++) {
      const p = projectileAt(hero.position, velocity, previewPlan.gravity, previewPlan.duration * i / 24);
      previewPoints[i * 3] = p.x; previewPoints[i * 3 + 1] = p.y + HANG; previewPoints[i * 3 + 2] = 0.08;
    }
    previewGeometry.attributes.position.needsUpdate = true; trajectory.visible = true;
    landingHalo.position.set(previewPlan.target.x, previewPlan.target.y + HANG, 0.08);
    landingHalo.visible = true;
  }
}

/* ══════════════ CAMERA ══════════════ */
const camTarget = new THREE.Vector3();
function playCameraFrame() {
  const h = hero.position, current = bars[G.active], next = bars[Math.min(NBARS - 1, G.active + 1)];
  const here = bobPos(current), there = bobPos(next);
  const minX = Math.min(h.x - 0.8, here.x - 0.8, there.x - 0.8, current.x - 0.8, next.x - 0.8);
  const maxX = Math.max(h.x + 0.8, here.x + 0.8, there.x + 0.8, current.x + 0.8, next.x + 0.8);
  const minY = Math.min(h.y - 1.25, there.y - HANG - 1.2);
  const maxY = Math.max(current.py + 0.45, next.py + 0.45, h.y + HANG + 0.4);
  const focus = new THREE.Vector3((minX + maxX) / 2, (minY + maxY) / 2, 0);
  const halfFov = Math.tan(50 * Math.PI / 360);
  const distance = Math.max((maxY - minY) / (2 * halfFov), (maxX - minX) / (2 * halfFov * camera.aspect)) * 1.10;
  return { focus, position: new THREE.Vector3(focus.x - 1.2, focus.y + 0.65, distance) };
}
function snapPlayCamera() {
  const frame = playCameraFrame();
  camera.position.copy(frame.position); camTarget.copy(frame.focus); camera.lookAt(camTarget);
  camera.fov = 50; camera.updateProjectionMatrix();
}
function updateCamera(dt) {
  const frame = playCameraFrame();
  // Fit both real bars, all their ropes and the complete acrobat in every aspect
  // ratio. A shallow side view keeps distance and direction easy to read.
  camera.position.lerp(frame.position, 1 - Math.exp(-7 * dt));
  camTarget.lerp(frame.focus, 1 - Math.exp(-7 * dt));
  camera.lookAt(camTarget);
  const targetFov = 50 + G.fovKick * (reduceMotion() ? 1 : 2);
  if (Math.abs(camera.fov - targetFov) > 0.05) { camera.fov = targetFov; camera.updateProjectionMatrix(); }
  G.fovKick = Math.max(0, G.fovKick - dt * 2.2);
}
function menuCamera() {
  const landscape = camera.aspect > 1.2;
  camera.position.lerp(new THREE.Vector3(PODX + Math.sin(G.t * 0.25) * 0.65, -4.3, landscape ? 6.6 : 8.8), 0.05);
  camera.lookAt(PODX, -5.7, 0);
  const fov = landscape ? 48 : 55;
  if (camera.fov !== fov) { camera.fov = fov; camera.updateProjectionMatrix(); }
}

function updateMenu(dt) {
  menuSpin += dt;
  turntable.rotation.y = Math.sin(menuSpin * 0.35) * 0.16;
  poseHero(menuHeroes[G.char], G.t, 'salute', 0);
  const other = G.char === 'marc' ? 'claire' : 'marc';
  poseHero(menuHeroes[other], G.t, 'idle', 0);
  valance.visible = curtainOpen < 0.9;
  if (curtainOpening) {
    curtainOpen = Math.min(1, curtainOpen + dt * 0.8);
    if (curtainOpen >= 1) curtainOpening = false;
    const e = 1 - Math.pow(1 - curtainOpen, 3);
    for (const d of drapes) d.mesh.position.x = d.x0 + d.side * e * 4.4;
  }
}

/* ══════════════ PHOTO FINISH — capture the run's best PERFECT catch, then let it be shared ══════════════ */
let lastPhotoBlob = null, lastPhotoURL = null, pendingPhoto = false;
function capturePhotoFinish() { pendingPhoto = true; }   // grabbed right after the next render (see frame loop)
function grabPhotoFrame() {
  const canvas = stage.renderer.domElement;
  if (!canvas.toBlob) return;
  canvas.toBlob((blob) => {
    if (!blob) return;
    if (lastPhotoURL) URL.revokeObjectURL(lastPhotoURL);
    lastPhotoBlob = blob;
    lastPhotoURL = URL.createObjectURL(blob);
  }, 'image/png');
}
async function sharePhoto() {
  if (!lastPhotoBlob) return;
  try {
    const file = new File([lastPhotoBlob], 'trapeze-stars-photo-finish.png', { type: 'image/png' });
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      await navigator.share({ files: [file], title: 'Trapeze Stars 3D', text: 'My best catch — score ' + G.score.toLocaleString('en') + '!' });
      return;
    }
  } catch (e) { /* share cancelled / unsupported — fall back to a direct download */ }
  const a = document.createElement('a');
  a.href = lastPhotoURL; a.download = 'trapeze-stars-photo-finish.png';
  document.body.appendChild(a); a.click(); a.remove();
}
ui.shareBtn.addEventListener('click', () => { sfx.click(); sharePhoto(); });

// The smoke harness can pause expensive WebGL rendering while it advances
// gameplay in real time. Production never changes this flag. A pending photo
// still forces one rendered frame so the feature itself remains exercised.
let renderEnabled = true;

/* ══════════════ TEST HARNESS ══════════════ */
window.__game = {
  perf: () => ({ scene: stage.calls ? stage.calls() : stage.renderer.info.render.calls, total: stage.callsTotal ? stage.callsTotal() : stage.renderer.info.render.calls }),
  marquee: () => ({ present: !!world.marquee, bulbs: world.bulbCount || 0 }),
  flight: () => ({ planned: !!launchPlan(), duration: G.flyDur, progress: G.flyT / G.flyDur, catchGap: G.lastCatchGap, angleJump: G.lastCatchAngleDelta, target: G.flyNext }),
  start: (c) => { if (c) { G.char = c; } startGame(); },
  down: handleDown,
  up: handleUp,
  action: () => { handleDown(); handleUp(); },
  state: () => ({
    mode: G.mode, state: G.state, active: G.active, score: G.score, lives: G.lives, t: +G.t.toFixed(2),
    combo: G.combo, grade: G.grade, holding: G.holding, flyMode: G.flyMode,
    flips: G.lastFlips, flipBonus: G.lastFlipBonus,
    theta: bars[G.active] ? bars[G.active].theta : 0, omega: bars[G.active] ? bars[G.active].omega : 0,
    amp: G.pumpAmp, timeScale: G.timeScale, hero: hero.position.toArray(),
    world: G.world, worldName: WORLD_NAMES[G.world], netSaves: G.netSaves,
    wind: +G.wind.toFixed(2), windOff: +G.windOff.toFixed(2),
    lap: G.lap, diffN: G.diffN, starsGot: G.starsGot, flipsTot: G.flipsTot, maxCombo: G.maxCombo,
  }),
  records: () => ({ high: REC.high, bestCombo: REC.combo, medals: [...REC.medals], mute: REC.mute, reduceFx: REC.reduceFx }),
  // accessibility (3D-6): OS prefers-reduced-motion + the persisted "reduce flashes" menu option
  a11y: () => ({ osReducedMotion, reduceFx: REC.reduceFx, effective: reduceMotion() }),
  setReduceFx: (v) => { REC.reduceFx = !!v; saveRec(); refreshFx(); },
  // photo finish (3D-6): the best (highest-combo) PERFECT catch of the run, captured via canvas.toBlob()
  photo: () => ({ hasPhoto: !!lastPhotoBlob, size: lastPhotoBlob ? lastPhotoBlob.size : 0, type: lastPhotoBlob ? lastPhotoBlob.type : null, url: !!lastPhotoURL }),
  sharePhoto: () => sharePhoto(),
  setRender: (enabled) => { renderEnabled = !!enabled; },
  over: () => { if (G.mode === 'playing') endGame(); },
  wipe: () => {
    try { ['ts3d_high', 'ts3d_combo', 'ts3d_medals', 'ts3d_mute', 'ts3d_board', 'ts3d_daily'].forEach((k) => localStorage.removeItem(k)); } catch (e) {}
    REC = loadRec(); BOARD = loadBoard(); lastBoardIdx = -1; refreshBest(); refreshDaily();
  },
  // leaderboard + name-entry harness (3D-5; text field since the "full name" fix)
  board: () => BOARD.map((e) => ({ ...e })),
  entry: () => ({ open: !ui.entry.classList.contains('hidden'), value: ui.entryInput.value }),
  setEntry: (str) => { ui.entryInput.value = String(str == null ? '' : str).slice(0, NAME_MAX); },
  entryConfirm: () => entryConfirm(),
  gp: () => ({ active: gpActive }),
  // world leaderboard (3D-8): inspect state + inject a test config (mock endpoint in smoke tests)
  net: () => ({
    configured: netConfigured(), tab: boardTab, loading: worldLoading,
    rows: worldRows ? worldRows.map((r) => ({ ...r })) : null,
    lastSubmit: lastNetSubmit ? { ...lastNetSubmit } : null,
  }),
  netTest: (url, key) => {
    netSetConfig(url, key);
    boardTab = 'world'; worldRows = null; worldLoading = false; worldFetchP = null;
    refreshWorldBoard(true);
  },
  // cinematic intro (3D-7)
  intro: () => ({ active: intro.active, done: intro.done, t: +intro.t.toFixed(2) }),
  skipIntro: () => { if (intro.active) finishIntro(); else intro.done = true; },
  playIntro: () => playIntro(),
  // attract / demo mode (3D-7)
  attract: () => ({ active: G.attract, idle: +(G.t - lastInputT).toFixed(1) }),
  startAttract: () => startAttract(),
  toMenu: () => enterMenu(),
  pause: () => pauseGame(),
  resume: () => resumeGame(),
  idleForTest: (seconds) => { lastInputT = G.t - Math.max(0, Number(seconds) || 0); },
  rig: () => {
    scene.updateMatrixWorld(true);
    const b = bars[G.active], barP = b.bar.getWorldPosition(new THREE.Vector3());
    const hands = hero.userData.hands.map((hand) => hand.getWorldPosition(new THREE.Vector3()));
    const gripGap = Math.max(...hands.map((hand) => Math.abs(hand.y - barP.y)));
    const handSpan = Math.max(...hands.map((hand) => Math.abs(hand.x - barP.x)));
    let wireGap = 0;
    b.ropes.forEach((rope, i) => {
      const side = i === 0 ? -1 : 1;
      const top = rope.localToWorld(new THREE.Vector3(0, L / 2, 0));
      const bottom = rope.localToWorld(new THREE.Vector3(0, -L / 2, 0));
      const anchor = b.anchors[i].getWorldPosition(new THREE.Vector3());
      const barEnd = barP.clone().add(new THREE.Vector3(side * BAR_SUPPORT_X, 0, 0));
      wireGap = Math.max(wireGap, top.distanceTo(anchor), bottom.distanceTo(barEnd));
    });
    return { ropes: b.ropes.length, anchors: b.anchors.length,
      barHorizontal: Math.abs(b.bar.rotation.z - Math.PI / 2) < 0.001,
      handGap: +(HANG - GRIP_Y).toFixed(3), gripGap: +gripGap.toFixed(3), handSpan: +handSpan.toFixed(3),
      wireGap: +wireGap.toFixed(3), ropeAngle: +b.ropes[0].rotation.z.toFixed(3), theta: +b.theta.toFixed(3),
      mastZ: world.group.getObjectByName('circusMast')?.position.z };
  },
  // daily challenge (3D-7): seed + the first bars of the current rail (determinism check)
  daily: () => ({
    active: G.daily, seed: G.daily ? G.dailyRunSeed : dailySeed(), best: (loadDaily(G.daily ? G.dailyRunSeed : dailySeed()) || { s: 0 }).s,
    bars: barDefs.slice(0, 3).map((d) => [+d.x.toFixed(3), +d.py.toFixed(3)]),
  }),
  startDaily: () => startGame(true),
  audio: () => audioState(),
  mute: (m) => { REC.mute = !!m; setMuted(REC.mute); saveRec(); refreshMute(); },
  warp: (i) => {  // test helper: jump to bar i (camera snaps along)
    if (G.mode !== 'playing') return;
    i = Math.max(0, Math.min(NBARS - 1, i));
    clearHeldInputs(); previewTimer = 0; previewPlan = null;
    G.active = i; G.state = 'swing'; G.armed = false; G.holding = false;
    G.netBounce = false; G.windOff = 0; G.world = bars[i].w;
    trail.visible = false;
    const b = bars[i]; b.theta = -0.6; b.omega = 1.2;
    layoutBar(b);
    placeHeroOnBar(b);
    snapPlayCamera();
    ui.worldTag.textContent = WORLD_NAMES[G.world].toUpperCase();
    setAudioWorld(G.world);
  },
  pick: (c) => { if (menuHeroes[c]) { G.char = c; rebuildHero(); updateMenuSelection(); } },
  menu: () => ({
    podium: menuGroup.visible,
    heroes: (menuGroup.visible && menuHeroes.marc.visible && menuHeroes.claire.visible) ? 2 : 0,
    curtainOpen: +curtainOpen.toFixed(2),
    char: G.char,
  }),
};

enterMenu();

/* ══════════════ MAIN LOOP ══════════════ */
let last = performance.now(), physicsAccumulator = 0;
function frame(now) {
  let dt = (now - last) / 1000; last = now;
  dt = Math.min(dt, 0.05);
  pollGamepad();
  if (G.mode === 'paused') {
    updateAudio('paused');
    requestAnimationFrame(frame);
    return;
  }
  G.t += dt;
  if (G.mode === 'playing' && !G.attract && !G.holding && G.t - lastInputT > IDLE_PAUSE_AFTER) {
    pauseGame('idle');
    updateAudio('paused');
    requestAnimationFrame(frame);
    return;
  }

  // slow-mo bookkeeping (real-time)
  if (G.slowmo > 0) { G.slowmo -= dt; G.timeScale = 0.35; }
  else G.timeScale += (1 - G.timeScale) * Math.min(1, dt * 6);
  const sdt = dt * G.timeScale;

  world.update(G.t);
  world.applyMood(stage, G.mode === 'playing' ? hero.position.x : PODX);
  // Moving targets must be current before flight/catch physics, but visible
  // ropes and bars are laid out after the pendulum step to avoid a frame of lag.
  if (G.mode !== 'playing') for (const b of bars) if (b.mv) b.x = b.bx + Math.sin(G.t * b.mvSpd + b.mvPh) * b.mv;

  // safety nets: visible in play only; flash + dip when they catch someone
  netGroup.visible = G.mode === 'playing';
  for (const n of nets) {
    if (n.flashT > 0) {
      n.flashT -= dt;
      n.m.material.opacity = 0.3 + Math.max(0, n.flashT) * 0.5;
      n.m.position.y = NET_Y - Math.sin(Math.max(0, n.flashT) * Math.PI) * 0.6;
    } else { n.m.material.opacity = n.used ? 0.1 : 0.3; n.m.position.y = NET_Y; }
  }

  if (G.mode === 'playing') {
    if (G.attract) updateBot();
    physicsAccumulator += sdt;
    while (physicsAccumulator >= PHYSICS_DT && G.mode === 'playing') {
      physics(PHYSICS_DT); physicsAccumulator -= PHYSICS_DT;
    }
    let ps = 'swing';
    if (G.state === 'fly') ps = G.flyT / G.flyDur > 0.78 ? 'swing' : 'fly';
    if (G.salute > 0) G.salute -= dt;
    poseHero(hero, G.t, ps, G.spin);
    updateCamera(dt);
    updateControlCue(dt);
  } else {
    physicsAccumulator = 0; trajectory.visible = false; landingHalo.visible = false;
    for (let i = 0; i < NBARS; i++) stepBar(bars[i], dt, false);
    if (G.mode === 'menu') updateMenu(dt);
    if (intro.active) updateIntro(dt); else menuCamera();
  }
  const rigX = G.mode === 'playing' ? hero.position.x : PODX;
  for (const b of bars) {
    const visible = Math.abs(b.x - rigX) < (G.mode === 'playing' ? 31 : 24);
    b.g.visible = visible; b.anchors.forEach(anchor => { anchor.visible = visible; });
    if (visible) layoutBar(b, dt);
  }
  for (const s of stars) s.m.visible = !s.got && Math.abs(s.m.position.x - rigX) < 31;
  for (const r of rings) r.m.visible = !r.got && Math.abs(r.m.position.x - rigX) < 31;
  updateConfetti(dt);
  updateFireworks(dt);
  updateWind(dt);
  updateAudio(G.mode);

  // highlight next catchable bar
  for (let i = 0; i < NBARS; i++) {
    const isNext = G.mode === 'playing' && (G.state === 'swing' || G.state === 'fly') && i === G.active + 1;
    bars[i].bar.material = isNext ? barReadyMat : barMat;
  }

  if (comboTimer > 0) { comboTimer -= dt; if (comboTimer <= 0) ui.combo.style.opacity = '0'; }
  if (gradeTimer > 0) { gradeTimer -= dt; if (gradeTimer <= 0) ui.grade.style.opacity = '0'; }
  if (flashV > 0) { flashV = Math.max(0, flashV - dt * 1.4); ui.flash.style.opacity = String(flashV); }

  if (renderEnabled || pendingPhoto) stage.render();
  if (pendingPhoto) { pendingPhoto = false; grabPhotoFrame(); }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

/* ══════════════ PWA ══════════════ */
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  // Vite replaces __TRAPEZE_BUILD_ID__ with a deterministic source hash.
  // A changed build therefore gets a fresh cache namespace automatically.
  const swUrl = `./sw.js?v=${encodeURIComponent(__TRAPEZE_BUILD_ID__)}`;
  window.addEventListener('load', () => navigator.serviceWorker.register(swUrl).catch(() => {}));
}
