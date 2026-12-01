import * as THREE from 'three';
import { createStage } from './scene.js';
import { PHYSICS_DT, REAL_GRAVITY, BODY_REST_LENGTH, BODY_REACH_MAX, stepFreeBar, freeBarPoint, stepSuspension, suspensionPoint, reachEnvelope, captureSuspension, applyReleaseReaction, bodyInertia, stepAttached, gripAlignmentAllowed, createSalto, sampleSalto, MIN_GRIP_TIME, JUMP_LOAD_TIME, launchProfile, sampleWaterEntry, diveClearsPlatform, figureInertia } from './flight.js';
import {createPlayerBoot} from './player-boot.js';
import {createPrimaryInput} from './primary-input.js';
import {createFixedStepClock} from './frame-clock.js';
import {elapsedChargeSeconds} from './charge-clock.js';
import {compileRenderer} from './renderer-compile.js';
import {createActorCardResidency,createSerializedActorWarmup} from './actor-card-residency.js';
import {createActorGeometryResidency} from './actor-geometry-residency.js';
import {characterIdentityHash} from './character-identity.js';
import {evaluateLaunchTiming,planTimedLaunch} from './launch-timing.js';
import {createTimingGauge} from './timing-gauge.js';
import {starPosition,touchesStar,measureRingClearance} from './collectibles.js';
import {createPhotoCapture} from './photo-capture.js';
import {createPhotoPolicy} from './photo-policy.js';
import {createWorldAsync} from './world.js';
import { createCourse, RING_ARC_HEIGHT, BARS_PER_WORLD, WORLD_COUNT as NWORLDS, BAR_COUNT as NBARS } from './course.js';
import { createFlightFeel } from './flight-feel.js';
import {retreatPlayCameraFrame} from './camera.js';
import { createSupportOcclusion } from './support-occlusion.js';
import {STANCES,CHARGE_FULL_TIME,FLOW_OPEN_REMAINING,FIGURE_LOCK_REMAINING,createRoutineController,beginRoutineFlight,requestRoutineStance,routineStanceOptions,isStanceAvailable,openRoutine,stepRoutine,routineSnapshot,canCatchRoutine,bankRoutine,discardRoutine,chargeEffort} from './routine-controller.js';
import {createLaunchTimingCue} from './launch-timing-cue.js';
import {createShowProgramme} from './show-programme.js';
import {getMenuShell} from './menu-shell.js';
import { createMonkeyGuide } from './monkey-guide.js';
import { createWaterFall } from './water-fall.js';
import {createAerialComboDirector} from './aerial-combos.js';
import {aerialCombo,aerialComboSequence,FREESTYLE_COMBO} from './aerial-combo-catalog.js';
import {getFestivalOptions} from './festival-options.js';
import {createFestivalCelebration} from './festival-celebration.js';
import {createHelperAnimalGuide} from './helper-animal-guide.js';
import {GRIP_Y,COM_Y,characterScale} from './player-metadata.js';
import { initAudio, updateAudio, setWorld as setAudioWorld, setMuted, audioState, sfx, flightAudio, crowdReact, updateCrowd } from './audio.js';
import { netConfigured, netSetConfig, fetchWorldTop, submitWorldScore, netNewRun, SCORE_MAX } from './net.js';

// The lightweight shell awaits this promise before handing over its latest
// play intent. Keeping async setup inside a function preserves ES2020 support.
export const ready=(async function prepareEngine(){

/* ══════════════ TUNING ══════════════ */
const PY0 = 6.2;          // base pivot height
const L = 3.3;            // rope length
const GF = REAL_GRAVITY;            // fall gravity
const AMP_MIN = 0.85, AMP_MAX = 1.25;   // pumpable swing amplitude
const SOLO_AMP = 0.42;    // idle swing of un-held bars
const WORLD_NAMES = ['Marina', 'Ocean Drive', 'Palm Coast', 'Skyline'];
const JUNGLE_W = 1, BEACH_W = 2, SPACE_W = 3;
const NET_Y = -3.6;                       // safety-net height (one save per world)
const SEA_Y = -8.35;
const COMBO_TIME = 6;     // s before combo expires
const HANG = GRIP_Y;      // keep the animated hands exactly on the bar
const MEDAL_T = [800, 1800, 3500, 6000];              // per-world score → Bronze/Silver/Gold/Diamond
const MEDAL_ICON = ['·', '🥉', '🥈', '🥇', '💎'];
const WORLD_ICON = ['◉', '◈', '≈', '✦'];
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
      autoOpen:localStorage.getItem('ts3d_autoopen')!=='0',
    };
  } catch (e) { return { high: 0, combo: 0, medals: [0, 0, 0, 0], mute: false, reduceFx: false,autoOpen:true }; }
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
// Longer programmes have independent records; the former short-show key is
// deliberately left untouched for the Previous shows archive.
const SHORT_DAILY_KEY='ts3d_show_daily_v3';
const dailyRouteKey=(show=G.selectedShow,variant=G.selectedVariant)=>show+':'+variant;
function loadDaily(day = dailySeed(),show=G.selectedShow,variant=G.selectedVariant) {
  try {
    const o = JSON.parse(localStorage.getItem(SHORT_DAILY_KEY) || 'null'),score=o?.scores?.[dailyRouteKey(show,variant)];
    return o && o.d === day && Number.isFinite(score) && score >= 0
      ? { d: o.d, s: savedCount(score) } : null;
  }
  catch (e) { return null; }
}
function saveDaily(score, day = dailySeed(),show=G.selectedShow,variant=G.selectedVariant) {
  // A run started yesterday must never become today's record after midnight.
  if (day !== dailySeed()) return;
  try {
    const cur = loadDaily(day,show,variant);
    if (!cur || score > cur.s) {
      let raw=null;try{raw=JSON.parse(localStorage.getItem(SHORT_DAILY_KEY)||'null');}catch{}
      const scores=raw?.d===day&&raw.scores&&typeof raw.scores==='object'?raw.scores:{};
      scores[dailyRouteKey(show,variant)]=savedCount(score);
      localStorage.setItem(SHORT_DAILY_KEY,JSON.stringify({version:3,d:day,scores}));
    }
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

/* The exact same authored rail is exercised by the physical tour test. */
const barDefs = createCourse();
const LEVEL_LEN = barDefs[NBARS - 1].x;
const worldSegs = [];
for (let w = 0; w < NWORLDS; w++) {
  const x0 = w === 0 ? -16 : (barDefs[w * BARS_PER_WORLD - 1].x + barDefs[w * BARS_PER_WORLD].x) / 2;
  const x1 = w === NWORLDS - 1 ? LEVEL_LEN + 14 : (barDefs[(w + 1) * BARS_PER_WORLD - 1].x + barDefs[(w + 1) * BARS_PER_WORLD].x) / 2;
  worldSegs.push({ x0, x1 });
}

const menuShell=getMenuShell();
const app = document.getElementById('app');
// No engine loop exists on the welcome screen, including after a played run.
const frameClock=createFixedStepClock();
let frameRequest=0,frameExecuting=false,framesRun=0,renderedFrames=0;
let lastWindVisibility=null;
function syncWindHUD(){
  const visible=Math.abs(G.wind)>.25;
  if(visible===lastWindVisibility)return;
  if(lastWindVisibility===null)ui.wind.textContent='';
  lastWindVisibility=visible;ui.wind.style.opacity=visible?'1':'0';
}
function stopLoop(){if(frameRequest)cancelAnimationFrame(frameRequest);frameRequest=0;frameClock.reset();}
function startLoop(){if(frameRequest||frameExecuting)return;frameClock.reset(performance.now());frameRequest=requestAnimationFrame(frame);}
const stage = createStage(app);
const { scene, camera } = stage;
const worldBuildStats={};
performance.mark('trapeze-world-controller-start');
const world=await createWorldAsync(scene,worldSegs,{environmentId:null,deferEnvironment:true,budgetMs:8,stats:worldBuildStats});
performance.mark('trapeze-world-controller-ready');
const flightFeel = createFlightFeel(stage);
const monkeyGuide = createMonkeyGuide(stage);
const waterFall = createWaterFall(stage);
const festivalFireworks=createFestivalCelebration({parent:scene});
const animalHelpers=createHelperAnimalGuide(stage,{seaY:SEA_Y});
const festivalViewDirection=new THREE.Vector3();
const festivalViewUp=new THREE.Vector3();
flightFeel.setReducedMotion(reduceMotion());

/* ══════════════ TRAPEZE RIG ══════════════ */
const barGroup = new THREE.Group();
scene.add(barGroup);
const bars = [];
const ropeMats = [0xe0dbca, 0xd6d5c9, 0xf0e8d6, 0xc2cdd0].map(color => new THREE.MeshStandardMaterial({ color, roughness: 0.58, metalness: 0.22 }));
const barMat = new THREE.MeshStandardMaterial({ color: 0xb57d57, roughness: 0.29, metalness: 0.78 });
const barReadyMat = new THREE.MeshStandardMaterial({ color: 0xe0b891, emissive: 0x8d6845, emissiveIntensity: 0.16, roughness: 0.27, metalness: 0.76 });
const BAR_SUPPORT_Z = 0.62;
const anchorMat = new THREE.MeshStandardMaterial({ color: 0xa1aeb0, roughness: 0.28, metalness: 0.84 });
const supportMat = new THREE.MeshStandardMaterial({ color: 0x677e82, roughness: 0.34, metalness: 0.78 });

for (let i = 0; i < NBARS; i++) {
  const { x, py, w, mv, mvSpd, mvPh } = barDefs[i];
  const g = new THREE.Group();
  const ropes = [-1, 1].map(() => new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, L, 7), ropeMats[w]));
  const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.030, 0.030, 1.5, 12), barMat);
  bar.rotation.x = Math.PI / 2;
  bar.castShadow = true;
  ropes.forEach((rope) => {
    rope.userData.rest = rope.geometry.attributes.position.array.slice();
    g.add(rope);
  }); g.add(bar);
  barGroup.add(g);
  const anchors = [-1, 1].map((side) => {
    const anchor = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 6), anchorMat);
    anchor.position.set(x, py, side * BAR_SUPPORT_Z);
    barGroup.add(anchor);
    return anchor;
  });
  const support = new THREE.Group(); support.position.x = x; barGroup.add(support);
  const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.11, 1, 8), supportMat);
  mast.position.z = -3.2; support.add(mast);
  const boom = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 3.2, 8), supportMat);
  boom.rotation.x = Math.PI / 2; boom.position.z = -1.6; support.add(boom);
  const rail = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.10, 2.6), anchorMat); support.add(rail);
  const footing = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.32, 0.22, 10), supportMat);
  footing.position.set(0, -8.7, -3.2); support.add(footing);
  bars.push({ x, bx: x, py, w, mv, mvSpd, mvPh, support, mast, boom, rail, theta: barDefs[i].theta, omega: 0, g, ropes, bar, anchors });
}
const supportOcclusion=createSupportOcclusion(camera,bars.flatMap((b,i)=>[
  ...['rail','boom','mast'].map(part=>({mesh:b[part],label:`${i}:${part}`})),
  ...[b.bar,...b.ropes,...b.anchors].map((mesh,part)=>({mesh,label:`${i}:passed:${part}`,eligible:()=>['fly','fumble','water'].includes(G.state)&&i<=G.active})),
]));
const bobPos = (b) => new THREE.Vector3(b.x + L * Math.sin(b.theta), b.py - L * Math.cos(b.theta), 0);
const hangPos = (b) => bobPos(b).add(new THREE.Vector3(0, -HANG, 0));
const supportUp=new THREE.Vector3(0,1,0),supportArmDirection=new THREE.Vector3();
function layoutBar(b, dt = 1 / 60) {
  b.ropeImpulse = (b.ropeImpulse || 0) * Math.exp(-3.4 * dt);
  const p = bobPos(b);
  b.bar.position.copy(p);
  b.mast.scale.y = b.py + 8.7; b.mast.position.y = (b.py - 8.7) / 2;
  const dx=b.x-b.bx;
  b.rail.position.set(dx,b.py+.13,0);
  b.boom.position.set(dx*.5,b.py+.13,-1.6);supportArmDirection.set(dx,0,3.2);
  b.boom.scale.y=supportArmDirection.length()/3.2;b.boom.quaternion.setFromUnitVectors(supportUp,supportArmDirection.normalize());
  b.ropes.forEach((rope, i) => {
    const side = i === 0 ? -1 : 1;
    rope.position.set((b.x + p.x) / 2, (b.py + p.y) / 2, side * BAR_SUPPORT_Z);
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
    b.anchors[i].position.set(b.x, b.py, side * BAR_SUPPORT_Z);
  });
}

/* ══════════════ COLLECTIBLES: stars + bonus rings ══════════════ */
const starGroup = new THREE.Group();
scene.add(starGroup);
const stars = [];
const starMat = new THREE.MeshStandardMaterial({ color: 0xe5be85, emissive: 0xb28a55, emissiveIntensity: 0.12, roughness: 0.25, metalness: 0.8 });
const starOutline = new THREE.Shape();
for (let i = 0; i < 10; i++) {
  const a = Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 0.10 : 0.19;
  const x = Math.cos(a) * r, y = Math.sin(a) * r;
  if (i === 0) starOutline.moveTo(x, y); else starOutline.lineTo(x, y);
}
starOutline.closePath();
const starGeo = new THREE.ExtrudeGeometry(starOutline, {depth:0.035,bevelEnabled:true,bevelThickness:0.012,bevelSize:0.012,bevelSegments:1,steps:1});
starGeo.translate(0,0,-0.0175);
for (let i = 0; i < NBARS - 1; i++) {
  const A = barDefs[i], B = barDefs[i + 1];
  for (let k = 0; k < 2; k++) {
    const f = (k + 1) / 3;
    const position = starPosition(A,B,f,{ropeLength:L});
    const m = new THREE.Mesh(starGeo, starMat);
    m.position.set(position.x,position.y,position.z);
    starGroup.add(m);
    stars.push({ m, got: false, gi:i, id:`star:${i}:${k}` });
  }
}
const rings = [];
{
  const ringMat = new THREE.MeshStandardMaterial({ color: 0xb7d6ce, emissive: 0x78a499, emissiveIntensity: 0.14, metalness: 0.72, roughness: 0.26 });
  const slots = [];
  for(let i=0;i<NBARS-1;i++)slots.push(i);
  for (const gi of slots) {
    if (gi + 1 >= NBARS) continue;
    const A = barDefs[gi], B = barDefs[gi + 1];
    const center=A.encounter.ringCenter||{x:(A.x+B.x)/2,y:(A.py+B.py)/2-L-BODY_REST_LENGTH+RING_ARC_HEIGHT,radius:gi<6?1.60:1.50};
    const radius=center.radius,m = new THREE.Mesh(new THREE.TorusGeometry(radius, 0.035, 8, 48), ringMat.clone());m.position.set(center.x,center.y,0);m.rotation.y=Math.PI/2;
    scene.add(m);
    // Space mechanic: rings bob up and down — thread them mid-flight
    rings.push({ m,enabled:!!A.encounter.ring,got: false, attempted:false, radius,geometryRadius:radius, gi, baseX: m.position.x, baseY: m.position.y, mvY:false });
  }
}

/* ══════════════ SAFETY NETS (one save per world — generous!) ══════════════ */
function netTexture(repX) {
  const c = document.createElement('canvas'); c.width = c.height = 64;
  const ctx = c.getContext('2d');
  ctx.strokeStyle = '#b8c9c4'; ctx.lineWidth = 0.7;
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
    new THREE.MeshBasicMaterial({ map: netTexture(wd / 1.4), transparent: true, opacity: 0.08, side: THREE.DoubleSide, depthWrite: false })
  );
  m.rotation.x = -Math.PI / 2;
  m.position.set((s.x0 + s.x1) / 2, NET_Y, 0);
  netGroup.add(m);
  nets.push({ m, used: false, flashT: 0 });
}

/* ══════════════ DAILY LAYOUT (3D-7) — same X rail, heights & drifts re-rolled from the UTC date ══════════════ */
function applyLayout(daily, seed = dailySeed()) {
  const route=PROGRAMME.snapshot().route;
  const next = daily ? createCourse(seed,route) : createCourse(undefined,route);
  for (let i = 0; i < NBARS; i++) {
    Object.assign(barDefs[i], next[i]);
    const b = bars[i];
    Object.assign(b, next[i]);
    b.ropeImpulse = 0;
    b.anchors.forEach(anchor => { anchor.position.y = b.py; });
  }
  // stars & rings follow the re-rolled heights (X stays fixed so the 4 worlds' décor is untouched)
  let si = 0;
  for (let i = 0; i < NBARS - 1; i++) {
    const A = barDefs[i], B = barDefs[i + 1];
    for (let k = 0; k < 2; k++) {
      const f = (k + 1) / 3;
      const position=starPosition(A,B,f,{ropeLength:L});
      stars[si].m.position.set(position.x,position.y,position.z);
      si++;
    }
  }
  for (const r of rings) {
    const A = barDefs[r.gi], B = barDefs[r.gi + 1];
    const center=A.encounter.ringCenter||{x:(A.x+B.x)/2,y:(A.py+B.py)/2-L-BODY_REST_LENGTH+RING_ARC_HEIGHT,radius:r.gi<6?1.60:1.50};r.enabled=!!A.encounter.ring;
    r.radius=center.radius;r.baseY=center.y;r.m.position.set(center.x,r.baseY,0);r.m.scale.setScalar(r.radius/r.geometryRadius);
  }
}

// Celebrations follow earned, banked events and never enter scoring/physics.
function celebrateFestival(event){
  if(!festivalOptions.celebrations||!hero)return false;
  return festivalFireworks.trigger({...event,position:hero.position,cameraPosition:camera.position,
    viewDirection:camera.getWorldDirection(festivalViewDirection),viewUp:festivalViewUp.set(0,1,0).applyQuaternion(camera.quaternion),
    fov:camera.fov,aspect:camera.aspect},
    {reducedMotion:reduceMotion(),reducedFlashes:reduceFlashes()});
}
function fireworksShow(){
  const result=PROGRAMME.result();
  return result?.finished?celebrateFestival({id:'finish:'+G.runToken,type:'show-complete',finished:true}):false;
}
function updateFireworks(dt){festivalFireworks.update(dt,{mode:G.mode});}

/* ══════════════ TRAIL (soft cool motes behind the true COM) ══════════════ */
const TRAIL_N = 36;
const trailPos = new Float32Array(TRAIL_N * 3);
const trailFade = new Float32Array(TRAIL_N);
const trailGeo = new THREE.BufferGeometry();
trailGeo.setAttribute('position', new THREE.BufferAttribute(trailPos, 3).setUsage(THREE.DynamicDrawUsage));
trailGeo.setAttribute('aFade', new THREE.BufferAttribute(trailFade, 1).setUsage(THREE.DynamicDrawUsage));
const trailMaterial = new THREE.ShaderMaterial({
  transparent: true, opacity: 0.14, blending: THREE.AdditiveBlending,
  depthTest: true, depthWrite: false, toneMapped: true,
  uniforms: { uColor: { value: new THREE.Color(0xc6e5ef) }, uOpacity: { value: 0.14 }, uSize: { value: 0.04 }, uViewportHeight: { value: 1 } },
  vertexShader: `attribute float aFade; varying float vFade;
    uniform float uSize; uniform float uViewportHeight;
    void main(){ vFade=aFade; vec4 view=modelViewMatrix*vec4(position,1.);
      gl_Position=projectionMatrix*view;
      gl_PointSize=clamp(uSize*projectionMatrix[1][1]*uViewportHeight*.5/max(.1,-view.z),1.,6.);
    }`,
  fragmentShader: `uniform vec3 uColor; uniform float uOpacity; varying float vFade;
    void main(){ float radius=length(gl_PointCoord*2.-1.);
      float soft=1.-smoothstep(.16,1.,radius);
      gl_FragColor=vec4(uColor,uOpacity*vFade*soft*soft);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`,
});
const trail = new THREE.Points(trailGeo, trailMaterial);
trail.name = 'flightTrail'; trail.userData.effectId = 'flight-trail'; trail.userData.poolSize = TRAIL_N; trail.frustumCulled = false; trail.visible = false;
// Refresh after resize/quality changes even when simulation is paused. This
// is render-only and allocates nothing per draw.
trail.onBeforeRender = renderer => { trailMaterial.uniforms.uViewportHeight.value = renderer.domElement.height; };
scene.add(trail);
const _tc = new THREE.Color(); // Also reused by the existing confetti pool.
const trailEmission = new THREE.Vector3();
let trailCount = 0;
function trailOrigin(com, velocity) {
  trailEmission.copy(com);
  const speed = Math.hypot(velocity.x, velocity.y, velocity.z);
  if (speed > 1e-5) trailEmission.addScaledVector(velocity, -0.45 / speed);
  return trailEmission;
}
function trailReset(com, velocity) {
  const p = trailOrigin(com, velocity); trailCount = 0; trailFade.fill(0);
  for (let i = 0; i < TRAIL_N; i++) { trailPos[i * 3] = p.x; trailPos[i * 3 + 1] = p.y; trailPos[i * 3 + 2] = p.z; }
  trailGeo.attributes.position.needsUpdate = true; trailGeo.attributes.aFade.needsUpdate = true;
}
function trailPush(com, velocity) {
  const p = trailOrigin(com, velocity);
  for (let i = 0; i < TRAIL_N - 1; i++) {
    trailPos[i * 3] = trailPos[(i + 1) * 3]; trailPos[i * 3 + 1] = trailPos[(i + 1) * 3 + 1]; trailPos[i * 3 + 2] = trailPos[(i + 1) * 3 + 2];
  }
  const j = (TRAIL_N - 1) * 3;
  trailPos[j] = p.x; trailPos[j + 1] = p.y; trailPos[j + 2] = p.z;
  trailCount = Math.min(TRAIL_N, trailCount + 1);
  const first = TRAIL_N - trailCount;
  for (let i = 0; i < TRAIL_N; i++) {
    const f = i < first ? 0 : (i - first + 1) / trailCount;
    trailFade[i] = f * f;
  }
  trailMaterial.uniforms.uOpacity.value = reduceMotion() ? 0 : 0.14;
  trailGeo.attributes.position.needsUpdate = true; trailGeo.attributes.aFade.needsUpdate = true;
}

/* ══════════════ PARTICLES (confetti / star dust pool) ══════════════ */
const CONF_N = 36;
const confPos = new Float32Array(CONF_N * 3).fill(-999);
const confCol = new Float32Array(CONF_N * 3);
const confGeo = new THREE.BufferGeometry();
confGeo.setAttribute('position', new THREE.BufferAttribute(confPos, 3));
confGeo.setAttribute('color', new THREE.BufferAttribute(confCol, 3));
const confetti = new THREE.Points(confGeo, new THREE.PointsMaterial({ size: 0.055, vertexColors: true, transparent: true, opacity: 0.5, depthWrite: false }));
scene.add(confetti);
const confP = [];
for (let i = 0; i < CONF_N; i++) confP.push({ life: 0, x: 0, y: -999, z: 0, vx: 0, vy: 0, vz: 0 });
const CONF_PAL = [0xf0c39c, 0xc4ded4, 0xffe2bf];
function burst(p, n, gold, speed = 5) {
  n = Math.min(n, 5); speed = Math.min(speed, 0.8);
  let made = 0;
  for (let i = 0; i < CONF_N && made < n; i++) {
    const c = confP[i];
    if (c.life > 0) continue;
    c.life = 0.25 + Math.random() * 0.25;
    c.x = p.x; c.y = p.y; c.z = p.z;
    const a = Math.random() * Math.PI * 2, b = Math.random() * Math.PI - Math.PI / 2, s = speed * (0.4 + Math.random() * 0.8);
    c.vx = Math.cos(a) * Math.cos(b) * s; c.vy = Math.sin(b) * s + 0.4; c.vz = Math.sin(a) * Math.cos(b) * s * 0.5;
    _tc.setHex(gold ? 0xf0c39c : CONF_PAL[(Math.random() * CONF_PAL.length) | 0]);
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
const windPos = new Float32Array(WIND_N * 6);
const windGeo = new THREE.BufferGeometry();
windGeo.setAttribute('position', new THREE.BufferAttribute(windPos, 3));
const windPts = new THREE.LineSegments(windGeo, new THREE.LineBasicMaterial({ color: 0xcfeaff, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }));
// This small emitter follows the athlete; a cached world-space bound would
// otherwise leave its gusts behind on the much longer coast.
windPts.frustumCulled=false;
scene.add(windPts);
const windSeed = [];
for (let i = 0; i < WIND_N; i++) windSeed.push({ ox: Math.random() * 28 - 14, y: Math.random() * 14 - 6, z: Math.random() * 12 - 6 });
function updateWind(dt) {
  if(!hero){windPts.visible=false;return;}
  const on = G.mode === 'playing' && Math.abs(G.wind) > 0.8;
  const m = windPts.material;
  m.opacity += ((on ? 0.14 : 0) - m.opacity) * Math.min(1, dt * 5);
  windPts.visible = m.opacity > 0.02;
  if (!windPts.visible) return;
  for (let i = 0; i < WIND_N; i++) {
    const s = windSeed[i];
    s.ox += G.wind * 9 * dt;
    if (s.ox > 14) s.ox -= 28; else if (s.ox < -14) s.ox += 28;
    const k=i*6,x=hero.position.x+s.ox,y=s.y+Math.sin(G.t*2+i)*.4;
    windPos[k]=x;windPos[k+1]=y;windPos[k+2]=s.z;
    windPos[k+3]=x-Math.sign(G.wind)*(.28+Math.abs(G.wind)*.16);windPos[k+4]=y+.015;windPos[k+5]=s.z;
  }
  windGeo.attributes.position.needsUpdate = true;
}

/* ══════════════ HERO & STATE ══════════════ */
let sceneAssetsReady=Promise.resolve(false);
document.documentElement.dataset.gameAssets='idle';
document.documentElement.dataset.characterTextures='idle';
document.documentElement.dataset.characterTextureCount='0';
async function prepareSceneForIntent(intent,{isCurrent,report}){
  const show=PROGRAMME.definitions().find(item=>item.id===intent.show)||PROGRAMME.definitions()[0];
  const id=show.environment==='boardwalk'?'airshow':show.environment;
  const programme={...show,variant:intent.variant,status:'preparing',progress:{current:0,total:show.transfers}};
  const d=document.documentElement.dataset;
  performance.mark('trapeze-environment-prepare-start');
  d.gameAssets='loading';d.environment=id;
  report({environmentState:'loading',environmentId:id});
  const preparation=(async()=>{
    const results=await Promise.all([stage.prepareEnvironment(id),world.prepareEnvironment(id,{programme})]);
    if(results.some(result=>result===false))throw new Error('Selected environment unavailable');
    if(!isCurrent())return null;
    const resources=await Promise.all([stage.ready,world.ready]);
    if(resources.some(result=>result===false||(Array.isArray(result)&&result.some(value=>value===false))))throw new Error('Selected environment textures unavailable');
    if(!isCurrent())return null;
    stage.setEnvironment(id,{progress:0,wind:0});
    world.applyMood(stage,barDefs[show.startIndex].x);
    const compiled=await compileRenderer(stage.renderer,scene,camera,null,{isCurrent});
    if(!compiled)return null;
    if(!isCurrent())return null;
    performance.mark('trapeze-environment-ready');
    d.gameAssets='ready';
    report({environmentState:'ready',environmentId:id});
    return {cacheKey:id,environmentId:id};
  })();
  sceneAssetsReady=preparation;
  try{return await preparation;}catch(error){
    if(isCurrent()){d.gameAssets='fallback';report({environmentState:'error'});}
    throw error;
  }
}
let hero=null,poseHero,getCOM,getInertia,updatePlayerOptics,suspendPlayerOptics,inspectPlayerOptics;
stage.setBeforeRender(({forceHighOptics=false,opticalReason='gameplay'}={})=>{if(hero&&updatePlayerOptics)updatePlayerOptics(hero,camera,stage.renderer.domElement.height,{forceHigh:forceHighOptics,reason:opticalReason});});
const playableHeroes=new Map();
const actorCardResidency=createActorCardResidency({scene,baseURI:document.baseURI,invalidateGPUWarmth:character=>playerBoot.invalidateGPUWarmth(character)});
const actorGeometryResidency=createActorGeometryResidency({scene,invalidateGPUWarmth:character=>playerBoot.invalidateGPUWarmth(character)});
const warmActorGPU=createSerializedActorWarmup({scene,renderer:stage.renderer,camera,residency:actorCardResidency,secondaryResidency:actorGeometryResidency,warmFrame:prepareWelcomeFrame});
const playerBoot=createPlayerBoot({
  loadModule:()=>import('./pixel-player.js'),
  prepareScene:prepareSceneForIntent,
  cancelScene:()=>{world.cancelPreparation?.();stage.cancelPreparation?.();},
  compileActor:warmPlayer,
  onState:state=>{
    const d=document.documentElement.dataset;
    d.actorState=state.phase;d.actorCharacter=state.selectedCharacter||'';
    d.characterTextures=['ready','preloaded'].includes(state.phase)?'ready':state.phase==='error'?'fallback':state.pendingPlay||state.preloading?'loading':'idle';
    d.characterTextureCount=String(state.characterAssets?.loaded||0);
    for(const id of ['playBtn','dailyBtn']){
      const button=document.getElementById(id);button?.setAttribute('aria-busy',String(state.pendingPlay));
      button?.classList.toggle('preparing',state.pendingPlay);
      button?.style.setProperty('--prepare-progress',String(state.progress));
    }
  },
  activate:(prepared,intent)=>{
    if(hero){hero.visible=false;suspendPlayerOptics?.(hero);}
    ({poseHero,getCOM,getInertia,updateOpticalLOD:updatePlayerOptics,suspendOpticalLOD:suspendPlayerOptics,inspectOpticalLOD:inspectPlayerOptics}=prepared.module);
    hero=prepared.actor;playableHeroes.set(intent.character,hero);
    hero.userData.identityHash=characterIdentityHash(intent.character);
    if(!hero.parent)scene.add(hero);
    hero.rotation.y=Math.PI/2;hero.visible=false;
    beginGame(intent.daily);
  },
});
async function warmPlayer(actor,module,yieldControl,intent){
  actor.userData.identityHash=characterIdentityHash(intent.character);
  return warmActorGPU(actor,module,yieldControl,intent);
}
// Upload real visible geometry, shadow variants and composer passes while the
// static welcome still covers the one game canvas. No simulation is stepped.
async function prepareWelcomeFrame(actor,module,{isCurrent}){
  if(!isCurrent())return false;
  if(G.mode!=='menu')return true;
  const show=PROGRAMME.definitions().find(item=>item.id===G.selectedShow)||PROGRAMME.definitions()[0];
  const start=show.startIndex,x=bars[start].x;
  const saved={parent:actor.parent,visible:actor.visible,position:actor.position.clone(),quaternion:actor.quaternion.clone(),cameraPosition:camera.position.clone(),cameraQuaternion:camera.quaternion.clone(),fov:camera.fov};
  const visibility=[];
  const visible=(object,value)=>{if(!object)return;visibility.push([object,object.visible]);object.visible=value;};
  try{
    scene.add(actor);actor.visible=true;actor.position.set(x,1.4,0);actor.rotation.set(0,Math.PI/2,0);
    module.poseHero(actor,0,'idle',0,{phase:'idle',holding:false});actor.updateMatrixWorld(true);
    camera.fov=PLAY_FOV;camera.position.set(x+10,3.3,8);camera.lookAt(x,2.6,0);camera.updateProjectionMatrix();
    module.updateOpticalLOD?.(actor,camera,stage.renderer.domElement.height,{forceHigh:false,reason:'welcome-preload'});
    for(let i=0;i<bars.length;i++){
      const b=bars[i],shown=i>=start-1&&i<=start+3;
      visible(b.g,shown);visible(b.support,shown);for(const anchor of b.anchors)visible(anchor,shown);
    }
    for(const s of stars)visible(s.m,!s.got&&Math.abs(s.m.position.x-x)<31);
    for(const r of rings)visible(r.m,r.enabled&&!r.got&&Math.abs(r.m.position.x-x)<31);
    visible(menuGroup,false);visible(netGroup,false);visible(trail,false);visible(windPts,false);
    return await stage.prepareFirstFrame({isCurrent});
  }finally{
    for(const [object,value]of visibility)object.visible=value;
    actor.position.copy(saved.position);actor.quaternion.copy(saved.quaternion);actor.visible=saved.visible;
    if(saved.parent)saved.parent.add(actor);else actor.removeFromParent();
    camera.position.copy(saved.cameraPosition);camera.quaternion.copy(saved.cameraQuaternion);camera.fov=saved.fov;camera.updateProjectionMatrix();
  }
}

const AIR=createRoutineController(),PROGRAMME=createShowProgramme();
let festivalOptions=getFestivalOptions();
const comboDirector=createAerialComboDirector({selected:festivalOptions.combo});
const G = {
  mode: 'menu', char: 'marc',runToken:0,selectedShow:'marina',selectedVariant:0,runStartedAt:0,
  primaryCharging:false,holdAt:0,holdAtReal:null,lastHoldDuration:0,launchEffort:0,queuedFigure:null,launchQueuedFigure:null,twistAngle:0,figurePose:null,openingPose:null,
  lastJumpTiming:null,lastJumpTimingAt:-1e6,fallCount:0,
  flightItems:[],pendingCollectible:0,lastBank:null,stylesBanked:[],lastLandedStyles:[],styleChain:0,rescueAvailable:true,retryT:0,runFinished:false,
  com: new THREE.Vector3(), comVelocity: new THREE.Vector3(),
  body: { length: BODY_REST_LENGTH * 0.92, restLength: BODY_REST_LENGTH * 0.92, lengthV: 0, angle: -0.8, omega: 0 },
  charge: 0, attitude: -0.8, angularMomentum: 0, tuckFraction: 0, tuckWanted: false,
  figureArmed: false, figureCharge: 0, preparedRelease: false, trickStartedAt: 0,
  grabCueFlightId:-1,jumpQueued: false, jumpQueuedAtSim: 0, releaseCount: 0, lastJumpWait: 0, attachAtSim: 0,
  flipRequested: false, flipCompleted: false, flipPlan: null, flipStartedAt: 0, flipReserve: 1,
  monkeyContactTime:0,monkeyContactActive:-1,launchPower: 0, launchEncounter: null, launchApex: -Infinity, ringPasses: 0, ringAttempts: 0, lastRing: null,
  diveQueued:false,fallAt: 0, fallPose: null, waterAt: 0, waterPose: null, waterEntry: null, waterImpactSpeed: 0, waterStage: '', lastWaterFall: null,
  releasePose: null, incomingPose: null, releaseTheta: 0, releaseOmega: 0, releaseAttitude: 0,
  catchDisplacement: 0, catchEnergyBefore: 0, catchEnergyAfter: 0,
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
  lastCatchGap: 0, lastCatchAngleDelta: 0,
  releaseAt: -1e6, catchAt: -1e6, releaseAnticipation: 0, releaseImpulse: 0,
  launchImpulse: { x: 0, y: 0 }, incomingVelocity: { x: 0, y: 0 }, incomingPitch: 0,
  catchOffset: { x: 0, y: 0 }, catchTrickAngle: 0, impact: 0,
  trickAngle: 0, trickVelocity: 0, trickBrakeAt: 0, lateTuck: false,
  timeScale: 1, slowmo: 0, fovKick: 0, shake: 0,
  attract: false, daily: false, dailyRunSeed: null,
};
const IDLE_PAUSE_AFTER = 20;
// A second finger or an unrelated button must never release the grip held by
// the first finger, Space, or a gamepad. Keep ownership until its own release.
const heldInputs = new Set();
let primaryInput;
function clearHeldInputs() { primaryInput?.cancelAll('clear');heldInputs.clear(); G.holding = false; G.armed = false; G.figureArmed = false; G.figureCharge = 0; G.jumpQueued = false; G.diveQueued=false; G.primaryCharging=false; tapBtn.classList.remove('queued'); for(const [button]of figureButtons)button?.classList.remove('on'); }

/* ══════════════ MENU PODIUM — legacy section marker; coastal pier staging ══════════════ */
const PODX = -7, PODTOP = -3.5;
const menuPosition=new THREE.Vector3(PODX,PODTOP,0);
const menuGroup = new THREE.Group(); scene.add(menuGroup);
const menuHeroes = {}; // Portrait cards own the character selection.
menuGroup.visible = false;
// A live outdoor scene is the title screen. Cinematic replay remains an optional
// API for old links; opening the game never hides the title or delays Play.
const intro = { active: false, done: true, t: 0 };
function playIntro() { intro.active = false; intro.done = true; }
function finishIntro() { intro.active = false; intro.done = true; ui.introLogo.classList.remove('show'); }
function updateIntro() {}
function updateMenuSelection() {
  document.querySelectorAll('.pick[data-char]').forEach(card => {
    const selected = card.dataset.char === G.char;
    card.classList.toggle('sel', selected); card.setAttribute('aria-pressed', String(selected));
  });
}

function refreshBest() {
  if (REC.high <= 0) { ui.best.classList.add('hidden'); return; }
  const medals = REC.medals.map((t, w) => WORLD_ICON[w] + MEDAL_ICON[t]).join('  ');
  ui.best.innerHTML = 'BEST ' + REC.high.toLocaleString('en') + ' ⭐ · COMBO x' + REC.combo +
    '<span class="medals">' + medals + '</span>';
  ui.best.classList.remove('hidden');
}
function refreshMute() { ui.muteBtn.textContent = 'Sound'; ui.muteBtn.setAttribute('aria-pressed', String(!REC.mute)); ui.muteBtn.setAttribute('aria-label', REC.mute ? 'Sound off' : 'Sound on'); }
function refreshFx() {
  ui.fxBtn.textContent = 'Motion';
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
  const d = loadDaily(),name=G.selectedShow.toUpperCase(),button=$('dailyBtn');
  ui.dailyBest.textContent = d ? name+" · Today's best: " + d.s.toLocaleString('en') : name+' · New rail every day';
  if(button.firstChild?.nodeType===Node.TEXT_NODE)button.firstChild.textContent='Daily '+name;
  button.setAttribute('aria-label','Daily '+name+(d?' — best '+d.s.toLocaleString('en'):''));
}
function enterMenu() {
  comboDirector.reset();
  festivalFireworks.reset();animalHelpers.reset();
  G.mode = 'menu';stopLoop();document.body.classList.remove('in-game');document.getElementById('receiverCue')?.classList.remove('on');
  updateAudio('menu');
  pendingPhoto=false;photoCapture.cancel();
  timingGauge.update({visible:false});
  playerBoot.cancel();
  clearHeldInputs();
  Object.assign(AIR,createRoutineController({autoOpen:REC.autoOpen}));
  monkeyGuide.reset(); waterFall.reset();
  if(hero){hero.visible=false;suspendPlayerOptics?.(hero);}
  menuGroup.visible = false;
  document.getElementById('settingsDialog')?.close();
  ui.attractBar.classList.remove('show');
  ui.hud.style.display = 'none'; tapBtn.classList.remove('on'); trail.visible = false;  // e.g. leaving the demo mid-flight
  ui.pause.classList.add('hidden'); ui.pauseBtn.classList.add('hidden'); ui.introBtn.classList.add('hidden');
  ui.timingCue.style.display = 'none';
  intro.active = false; intro.done = true;
  ui.over.classList.add('hidden'); ui.entry.classList.add('hidden');
  if (!intro.active) ui.menu.classList.remove('hidden');
  lastInputT = G.t;
  updateMenuSelection();
  refreshBest();
  refreshBoard();
  if (netConfigured()) refreshWorldBoard();   // 3D-8: fetch only at the menu, never mid-game
  refreshDaily();
  showUI.menu({definitions:PROGRAMME.definitions(),selected:{id:G.selectedShow,variant:G.selectedVariant},progress:PROGRAMME.progress(),autoOpen:REC.autoOpen});
  menuShell.returnToMenu();
}

function rebuildHero() {
  if(hero)hero.visible = false;
  if(!playableHeroes.has(G.char))throw new Error('Player is not prepared');
  hero = playableHeroes.get(G.char); hero.rotation.y = Math.PI / 2; hero.visible = G.mode !== 'menu';
}
function heroScale() { return characterScale(G.char); }
function syncHeroToCOM() { hero.position.set(G.com.x, G.com.y - COM_Y, 0); }
function placeHeroOnBar(b) {
  const point = suspensionPoint(b, G.body, G.simT, L);
  G.com.set(point.x, point.y, 0); G.comVelocity.set(point.vx, point.vy, 0);
  syncHeroToCOM();
}
function resetSuspension(b, angle = b.theta) {
  const scale = heroScale();
  G.body = { length: BODY_REST_LENGTH * scale, restLength: BODY_REST_LENGTH * scale, lengthV: 0, angle, omega: b.omega };
  G.twistAngle=0;G.attitude = angle; G.angularMomentum = bodyInertia(0, scale) * G.body.omega;
  G.tuckFraction = 0; G.tuckWanted = false; G.figureArmed = false; G.figureCharge = 0;
  G.preparedRelease = false; G.trick = false; G.flyT = 0; G.releaseAttitude = angle; G.catchSimAt = -1e6; G.attachAtSim = G.simT;
  G.flipRequested = G.flipCompleted = false; G.flipPlan = null; G.flipReserve = 1;
  G.releasePose = G.incomingPose = null;
  placeHeroOnBar(b);
}
function clonePose(pose) {
  if (!pose) return null;
  return JSON.parse(JSON.stringify(pose));
}
function actualGripTargets(bar) {
  if (!bar) return null;
  const point = bobPos(bar), span = hero.userData.gripSpan || 0.34 * heroScale();
  return [{ x: point.x, y: point.y, z: span }, { x: point.x, y: point.y, z: -span }];
}

function measuredGripGap(bar) {
  const point = bobPos(bar);
  hero.updateMatrixWorld(true);
  return Math.max(...hero.userData.hands.map(hand => {
    const p = hand.getWorldPosition(new THREE.Vector3());
    return Math.hypot(p.x - point.x, p.y - point.y, Math.max(0, Math.abs(p.z - point.z) - 0.73));
  }));
}

function vibrate(ms) { if (navigator.vibrate) { try { navigator.vibrate(ms); } catch (e) {} } }

/* ══════════════ UI ══════════════ */
const $ = (id) => document.getElementById(id);
const ui = { menu: $('menu'), pause: $('pause'), pauseTitle: $('pauseTitle'), pauseBtn: $('pauseBtn'), introBtn: $('introBtn'), timingCue: $('timingCue'), over: $('over'), hud: $('hud'), score: $('score'), lives: $('lives'), combo: $('combo'), grade: $('grade'), comboHold: $('comboHold'), comboFill: $('comboFill'), big: $('bigmsg'), bigsub: $('bigsub'), flash: $('flash'), banner: $('banner'), bannerTxt: $('bannerTxt'), worldTag: $('worldTag'), wind: $('windTag'), best: $('best'), newBest: $('newBest'), overStats: $('overStats'), overMedals: $('overMedals'), muteBtn: $('muteBtn'), fxBtn: $('fxBtn'), gpBadge: $('gpBadge'), menuBoard: $('menuBoard'), overBoard: $('overBoard'), entry: $('entry'), entryRank: $('entryRank'), entryScore: $('entryScore'), entryInput: $('entryInput'), photoWrap: $('photoWrap'), photoImg: $('photoImg'), shareBtn: $('shareBtn'), introLogo: $('introLogo'), attractBar: $('attractBar'), dailyBest: $('dailyBest') };
let lastScore = -1;
function refreshHUD() {
  const counter=document.getElementById('collectibleCount');
  const collected=`★ ${G.starsGot} · ◎ ${G.ringPasses}`;
  if(counter&&counter.textContent!==collected){counter.textContent=collected;counter.setAttribute('aria-label',`${G.starsGot} banked stars, ${G.ringPasses} banked rings`);}
  const journeyFill = document.getElementById('journeyFill'), journeyLabel = document.getElementById('journeyLabel');
  if (journeyFill) journeyFill.style.width = ((G.active % BARS_PER_WORLD) / (BARS_PER_WORLD - 1) * 100) + '%';
  if (journeyLabel) journeyLabel.textContent = ['ACT I · THE GRAND CIRCUS', 'ACT II · THE ENCHANTED GARDEN', 'ACT III · THE SUNLIT COAST', 'ACT IV · THE STARS'][G.world];
  if (G.score !== lastScore) {
    ui.score.firstChild.textContent = String(G.score);
    ui.score.setAttribute('aria-label', 'Score ' + G.score);
    ui.score.classList.remove('pop'); void ui.score.offsetWidth; ui.score.classList.add('pop');
    lastScore = G.score;
  }
  ui.lives.textContent = '●'.repeat(Math.max(0, G.lives)) || '—';
  ui.lives.setAttribute('aria-label', G.lives + ' lives');
}
let comboTimer = 0, gradeTimer = 0;
function showCombo(txt) {
  const gain = String(txt).match(/\+\d+/);
  ui.combo.textContent = gain ? gain[0] : '';
  ui.combo.style.opacity = gain ? '1' : '0'; comboTimer = 0.6;
}
function showGrade() { ui.grade.textContent = ''; ui.grade.style.opacity = '0'; }

let flashV = 0;
function flash(v) { flashV = Math.max(flashV, Math.min(0.035, reduceFlashes() ? v * 0.04 : v * 0.08)); }

const tapBtn=$('tapBtn'),flipBtn=$('flipBtn'),layoutBtn=$('layoutBtn'),twistBtn=$('twistBtn'),pikeBtn=$('pikeBtn'),starBtn=$('starBtn'),corkscrewBtn=$('corkscrewBtn');
const figureButtons=[[flipBtn,'tuck','Flip'],[layoutBtn,'layout','Layout'],[twistBtn,'twist','Twist'],[pikeBtn,'pike','Pike'],[starBtn,'star','Star'],[corkscrewBtn,'corkscrew','Cork']];
const timingGauge=createTimingGauge({container:$('jumpTiming')});
$('diveBtn')?.addEventListener('click',startDive);
$('introBtn').addEventListener('click', () => { initAudio(); sfx.click(); playIntro(); });         // replay the cinematic intro
$('againBtn').addEventListener('click', () => { sfx.click(); enterMenu(); });
$('replayBtn').addEventListener('click', () => { initAudio(); sfx.click(); startGame(G.daily); });  // instant replay — no menu detour
function pauseGame(reason = 'manual') {
  if (G.mode !== 'playing' || G.attract) return;
  G.mode = 'paused'; clearHeldInputs();
  updateCrowd({mode:'paused'});
  ui.pauseTitle.textContent = 'PAUSED';
  ui.pause.classList.remove('hidden'); ui.pauseBtn.classList.add('hidden');
  ui.pauseBtn.setAttribute('aria-label', 'Pause game');
  tapBtn.classList.remove('on'); ui.timingCue.style.display = 'none';
  timingGauge.update({visible:false});
  if (reason !== 'hidden') $('resumeBtn').focus({ preventScroll: true });
}
function resumeGame() {
  if (G.mode !== 'paused') return;
  G.mode = 'playing'; clearHeldInputs();
  updateCrowd({mode:'playing'});
  ui.pause.classList.add('hidden'); ui.pauseBtn.classList.remove('hidden');
  tapBtn.classList.toggle('on',['swing','fly'].includes(G.state)); lastInputT = G.t;
  app.focus({ preventScroll: true });startLoop();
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
refreshMute();refreshFx();
function refreshAutoOpen(){const button=$('autoOpenBtn');button?.setAttribute('aria-pressed',String(REC.autoOpen));button?.setAttribute('aria-label','Auto-open');}
function setAutoOpen(value){REC.autoOpen=!!value;try{localStorage.setItem('ts3d_autoopen',REC.autoOpen?'1':'0');}catch{}refreshAutoOpen();renderShowHUD();if(G.mode==='menu')showUI.menu({definitions:PROGRAMME.definitions(),selected:{id:G.selectedShow,variant:G.selectedVariant},progress:PROGRAMME.progress(),autoOpen:REC.autoOpen});}
refreshAutoOpen();
function selectChar(c) {
  if (c !== 'marc' && c !== 'claire') return;
  if(G.mode==='playing'||G.mode==='paused')return;
  if(G.char!==c)playerBoot.cancel();
  document.querySelectorAll('.pick').forEach((p) => { p.classList.toggle('sel', p.dataset.char === c); p.setAttribute('aria-pressed', String(p.dataset.char === c)); });
  G.char = c;
  menuShell.syncSelection({character:c});
  updateMenuSelection();
}
/* name-entry: plain text field — Enter confirms, gamepad A confirms (see gpA below) */
$('entryOk').addEventListener('click', () => entryConfirm());
addEventListener('keydown', (e) => {
  if (ui.entry.classList.contains('hidden')) return;
  if (e.code === 'Enter') { entryConfirm(); e.preventDefault(); }
});

function selectShow(id,variant=0){
  if(!PROGRAMME.definitions().some(show=>show.id===id))return false;
  if(G.selectedShow!==id||G.selectedVariant!==variant)playerBoot.cancel();
  G.selectedShow=id;G.selectedVariant=Math.max(0,Math.floor(Number(variant)||0))%3;
  menuShell.syncSelection({showId:G.selectedShow,variant:G.selectedVariant});
  refreshAutoOpen();showUI.menu({definitions:PROGRAMME.definitions(),selected:{id:G.selectedShow,variant:G.selectedVariant},progress:PROGRAMME.progress(),autoOpen:REC.autoOpen});refreshDaily();return true;
}
function nextShow(){const next=PROGRAMME.result()?.next;if(next){selectShow(next.id,next.variant);startGame(false);}}
function pendingRoutine(){
 const figure=routineSnapshot(AIR),styles=figure.styles,novel=styles.some(type=>!G.lastLandedStyles.includes(type));
 const chain=styles.length?(novel?Math.min(5,G.styleChain+1):0):G.styleChain;
 const multiplier=styles.length?(novel?1+.20*chain:.60):1;
 const trickScore=Math.round(figure.pendingPoints*multiplier);
 return {score:trickScore+G.pendingCollectible,trickScore,collectibleScore:G.pendingCollectible,landingBonus:100,figures:figure.completed,styles,items:G.flightItems.map(item=>({id:item.id,kind:item.kind,points:item.points})),chain,multiplier};
}
function routineState(){
 const inFlight=(G.mode==='playing'||G.mode==='paused')&&G.state==='fly';
 const pending=pendingRoutine(),figure=routineSnapshot(AIR);if(!inFlight){figure.type=null;figure.phase='open';figure.opening=1;figure.fold=0;figure.pitch=G.attitude;figure.twist=G.twistAngle;}
 return {pendingScore:pending.score,pendingPoints:pending.score,charge:G.primaryCharging?chargeEffort(holdAge()):G.launchEffort,holdAge:G.primaryCharging?holdAge():0,charging:G.primaryCharging,launchEffort:G.launchEffort,lastHoldDuration:G.lastHoldDuration,lastLaunchWait:G.lastJumpWait,durationFallback:!!G.launchDurationFallback,requestedAir:G.launchRequestedAir,flightId:G.releaseCount,
  lastReleaseTiming:G.lastJumpTiming,figure,pending,banked:G.score,styles:[...G.stylesBanked],chain:G.styleChain,queuedFigure:inFlight?figure.queuedType:G.queuedFigure,canOpenSafely:figure.canOpenSafely,remaining:Math.max(0,G.flyDur-G.flyT),lastBank:G.lastBank,
  autoOpen:inFlight?AIR.autoOpen:REC.autoOpen,autoOpenPreference:REC.autoOpen,autoOpenAt:Math.max(0,G.flyDur-FLOW_OPEN_REMAINING),autoOpenTriggered:figure.autoOpenTriggered,figureAvailable:G.mode==='playing'&&(G.state==='swing'||inFlight&&figure.figureAvailable),braking:inFlight&&figure.braking,autoBrakeAt:figure.flowBrakingAt,combo:comboDirector.snapshot()};
}
const showUI=menuShell.view;
function renderShowHUD(){showUI.hud({show:PROGRAMME.snapshot(),routine:routineState()});}
function finishShow(success=false){
 if(G.mode==='over')return;
 timingGauge.update({visible:false});
 if(!success)PROGRAMME.event({type:'end',score:G.score,elapsed:G.t-G.runStartedAt});
 if(G.daily){const selection=PROGRAMME.snapshot();saveDaily(G.score,G.dailyRunSeed,selection.id,selection.variant);refreshDaily();}
 G.mode='over';G.runFinished=success;clearHeldInputs();ui.hud.style.display='none';ui.pause.classList.add('hidden');ui.pauseBtn.classList.add('hidden');ui.entry.classList.add('hidden');tapBtn.classList.remove('on');
 comboDirector.reset();
 updateCrowd({mode:'over'});
 for(const [b]of figureButtons)b?.classList.remove('on');
 trail.visible=false;trajectory.visible=false;landingHalo.visible=false;document.getElementById('receiverCue')?.classList.remove('on');ui.over.classList.remove('hidden');
 ui.big.textContent=success?'SHOW COMPLETE':'ONE MORE TRY';ui.bigsub.textContent=G.score.toLocaleString('en');ui.newBest.classList.add('hidden');ui.overBoard.classList.add('hidden');
 ui.overStats.innerHTML='';ui.overMedals.textContent='';renderResultPhoto();showUI.result(PROGRAMME.result(),PROGRAMME.progress());world.setProgramme?.(PROGRAMME.snapshot());
 if(success){fireworksShow();crowdReact('show',1,`show:${G.runToken}`);sfx.applause();sfx.fanfare();}else sfx.fumble();
}
function startGame(daily) {
  initAudio();
  // Keep the last composed result frame while its next environment is being
  // replaced. No old-run render can flash a half-built world behind the UI.
  if(G.mode==='menu'||G.mode==='over')stopLoop();
  return playerBoot.request({character:G.char,show:G.selectedShow,variant:G.selectedVariant,daily:!!daily});
}
function setShowSoundtrack(){setAudioWorld(({marina:0,airshow:1,regatta:2})[G.selectedShow]??0);}
function beginGame(daily) {
  initAudio();
  festivalFireworks.reset();animalHelpers.reset();
  G.daily = !!daily;
  G.dailyRunSeed = G.daily ? dailySeed() : null;
  const programme=PROGRAMME.start({id:G.selectedShow,variant:G.selectedVariant});world.setProgramme?.(programme);
  applyLayout(G.daily, G.dailyRunSeed);                          // daily: shared date-seeded rail — otherwise the base one
  G.mode = 'playing'; G.state = 'swing'; G.active = programme.startIndex; G.simT = 0; frameClock.reset(performance.now());
  updateCrowd({mode:'playing'});
  G.runToken++;G.runStartedAt=G.t;G.runFinished=false;G.primaryCharging=false;G.lastHoldDuration=G.launchEffort=0;G.queuedFigure=G.launchQueuedFigure=null;G.twistAngle=0;G.figurePose=G.openingPose=null;G.flightItems=[];G.pendingCollectible=0;G.stylesBanked=[];G.lastLandedStyles=[];G.styleChain=0;G.lastBank=null;G.rescueAvailable=true;G.retryT=0;
  G.lastJumpTiming=null;G.lastJumpTimingAt=-1e6;G.fallCount=0;
  G.score = 0; lastScore = -1; G.combo = 0; G.comboT = 0; G.lives = 3;
  G.spin = 0; G.pumpAmp = 1.0; clearHeldInputs();primeGamepad();
  G.releaseAt = G.catchAt = G.catchSimAt = -1e6; G.trickAngle = G.trickVelocity = 0; G.charge = .85;
  Object.assign(AIR,createRoutineController({autoOpen:REC.autoOpen}));
  comboDirector.reset();comboDirector.select(festivalOptions.combo);
  G.grabCueFlightId=-1;G.jumpQueued = false; G.releaseCount = 0; G.lastJumpWait = 0;G.launchDurationFallback=false;G.launchRequestedAir=0; G.attachAtSim = 0;G.monkeyContactTime=0;G.monkeyContactActive=-1;
  G.flipRequested = G.flipCompleted = false; G.flipPlan = null; G.flipReserve = 1;
  monkeyGuide.reset(); waterFall.reset(); G.waterEntry = null; G.launchPower = 0; G.launchEncounter = null; G.lastWaterFall = null; G.ringPasses = G.ringAttempts = 0; G.lastRing = null;
  G.releasePose = G.incomingPose = null; G.preparedRelease = false;
  G.flyT = 0; G.flyDur = 1; G.launchSpinImpulse = 0; G.releaseReaction = 0;
  G.catchDisplacement = G.visualCatchCOMJump = G.catchHandGapAfter = 0;
  G.catchEnergyBefore = G.catchEnergyAfter = 0; G.lastCatchGap = Infinity;
  G.catchCOMBefore = G.catchCOMAfter = G.catchVisualCOMBefore = G.catchVisualCOMAfter = null;
  G.catchOffset = { x: 0, y: 0 }; G.incomingPitch = 0; G.lateTuck = false;
  previewTimer = 0; previewPlan = null;
  G.grade = ''; G.lastFlips = 0; G.lastFlipBonus = 0; G.trick = false; G.flipRot = 0; G.salute = 0;
  G.timeScale = 1; G.slowmo = 0; G.fovKick = 0; G.shake = 0;
  G.world = bars[G.active].w; G.wind = 0; G.windOff = 0; G.netBounce = false; G.netSaves = 0;
  G.lap = 0; G.diffN = 0; G.wScore = [0, 0, 0, 0]; G.runMedals = [0, 0, 0, 0];
  G.starsGot = 0; G.flipsTot = 0; G.maxCombo = 0;
  lastBoardIdx = -1;
  netNewRun();   // 3D-8: re-arm the one-submit-per-run throttle
  pendingPhoto = false;photoCapture.cancel();photoPolicy.reset();
  if (lastPhotoURL) { URL.revokeObjectURL(lastPhotoURL); lastPhotoURL = null; lastPhotoBlob = null; }
  ui.entry.classList.add('hidden');ui.photoWrap.classList.remove('show');ui.shareBtn.classList.add('hidden');ui.photoImg.removeAttribute('src');
  ui.worldTag.textContent = programme.name;
  setShowSoundtrack();
  ui.wind.style.opacity = '0';
  for (const n of nets) { n.used = false; n.flashT = 0; }
  bars[G.active].theta=-.65;bars[G.active].omega=1;
  for (const s of stars) { s.got = false; s.m.visible = true; }
  for (const r of rings) { r.got = false; r.attempted=false; r.m.visible = true; }
  rebuildHero();
  layoutBar(bars[G.active]);
  resetSuspension(bars[G.active],-.6);
  snapPlayCamera();
  hero.visible = true;
  menuGroup.visible = false;
  document.getElementById('settingsDialog')?.close();
  ui.menu.classList.add('hidden'); ui.over.classList.add('hidden');
  ui.pause.classList.add('hidden'); ui.pauseBtn.classList.remove('hidden'); ui.introBtn.classList.add('hidden');
  ui.hud.style.display = 'flex';
  tapBtn.classList.add('on');
  document.body.classList.add('in-game');
  lastInputT = G.t;
  app.focus({ preventScroll: true });
  refreshHUD();updateControlCue();renderShowHUD();
  startLoop();
}
function awardMedals() {
  for (let w = 0; w < NWORLDS; w++) {
    const t = medalTier(G.wScore[w]);
    if (t > G.runMedals[w]) G.runMedals[w] = t;
    if (t > REC.medals[w]) REC.medals[w] = t;
  }
}
let _newHigh = false;
function endGame() {return finishShow(false);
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

/* ══════════════ TAP JUMP / OPTIONAL IN-FLIGHT SALTO ══════════════ */
function requestJump(){
  if(G.mode!=='playing'||G.state!=='swing')return false;
  initAudio();lastInputT=G.t;G.diveQueued=false;
  G.jumpQueued=true;G.jumpQueuedAtSim=G.simT;
  const released=releaseBar(launchPlan());
  if(!released)G.jumpQueued=false;
  return released;
}
function requestOpen(){
  if(G.mode!=='playing'||G.state!=='fly')return false;
  comboDirector.cancel('open');
  lastInputT=G.t;G.launchQueuedFigure=null;
  poseHero(hero,G.t,'fly',0,motionContext());G.openingPose=clonePose(hero.userData.motionState);if(G.openingPose)G.openingPose.figureType=AIR.type;
  const accepted=openRoutine(AIR,G.openingPose);if(accepted){sfx.grabArm();vibrate(8);updateControlCue();renderShowHUD();}return accepted;
}
function requestFigure(type,source='manual'){
  if(!STANCES[type]||G.mode!=='playing'||!['swing','fly'].includes(G.state))return false;
  if(source!=='combo')comboDirector.cancel('manual-figure');
  initAudio();lastInputT=G.t;
  if(G.state==='swing'){G.queuedFigure=G.queuedFigure===type?null:type;updateControlCue();return true;}
  poseHero(hero,G.t,'fly',0,motionContext());
  const result=requestRoutineStance(AIR,type,clonePose(hero.userData.motionState));
  if(result.accepted){
    if(result.kind==='started'){G.figurePose=AIR.figurePose;G.flipRequested=true;G.trick=true;sfx.flip({figureType:type});vibrate(8);}
    else vibrate(4);
    updateControlCue();renderShowHUD();
  }
  return result.accepted;
}
function availableSalto(){return G.mode==='playing'&&(G.state==='swing'||G.state==='fly'&&isStanceAvailable(AIR,'tuck'));}
function requestFlip(){return requestFigure('tuck');}
function requestCombo(){
  if(G.mode!=='playing'||!['swing','fly'].includes(G.state)||festivalOptions.combo===FREESTYLE_COMBO)return false;
  initAudio();lastInputT=G.t;
  let accepted=false;
  if(G.state==='swing'){G.queuedFigure=null;accepted=comboDirector.arm();}
  else accepted=comboDirector.start(AIR);
  if(accepted){sfx.click();vibrate(5);updateControlCue();}
  return accepted;
}
function holdAge(){return elapsedChargeSeconds(G.holdAt,G.simT,G.holdAtReal,performance.now());}
function handleDown(source='script'){
  if(G.mode!=='playing'||heldInputs.has(source))return;
  heldInputs.add(source);G.holding=true;lastInputT=G.t;
  if(G.state==='swing'){if(!G.primaryCharging&&!G.jumpQueued){G.primaryCharging=true;G.holdAt=G.simT;G.holdAtReal=performance.now();G.diveQueued=false;}}
  else if(G.state==='fly')requestOpen();
  else if(G.state==='fumble'||G.state==='water')requestRetry();
}
function handleUp(source='script'){
  const owned=heldInputs.delete(source);G.holding=heldInputs.size>0;
  if(owned&&!G.holding&&G.primaryCharging&&G.state==='swing'){
    G.lastHoldDuration=Math.max(0,holdAge());G.launchEffort=chargeEffort(G.lastHoldDuration);G.primaryCharging=false;requestJump();
  }
}
function handleCancel(source){
  heldInputs.delete(source);G.holding=heldInputs.size>0;
  if(!G.holding){G.primaryCharging=false;G.jumpQueued=false;G.figureArmed=false;G.figureCharge=0;}
}
primaryInput=createPrimaryInput({enabled:()=>G.mode==='playing'&&!G.attract,onDown:handleDown,onUp:handleUp,onCancel:handleCancel});
const typingTarget=()=>{const t=document.activeElement;return t&&(t.tagName==='INPUT'||t.tagName==='TEXTAREA');};
const gameSpace=e=>G.mode==='playing'&&!typingTarget()&&!(e.target instanceof Element&&e.target.closest('button,a,input,textarea,select,[role="button"]'));
addEventListener('keydown',e=>{
  if(e.ctrlKey||e.metaKey||e.altKey)return;
  primaryInput.keyDown(e,{accept:gameSpace(e)});
  const figureKey={Digit1:'tuck',KeyF:'tuck',ArrowUp:'tuck',Digit2:'layout',KeyL:'layout',Digit3:'twist',KeyT:'twist',Digit4:'pike',KeyP:'pike',Digit5:'star',KeyS:'star',Digit6:'corkscrew',KeyC:'corkscrew'}[e.code];
  if(figureKey&&!typingTarget()&&G.mode==='playing'){e.preventDefault();if(!e.repeat)requestFigure(figureKey);}
  if((e.code==='Digit7'||e.code==='KeyB')&&!typingTarget()&&G.mode==='playing'){e.preventDefault();if(!e.repeat)requestCombo();}
});
addEventListener('keyup',e=>primaryInput.keyUp(e));
app.addEventListener('pointerdown',e=>primaryInput.pointerDown(e));
tapBtn.addEventListener('pointerdown',e=>{e.stopPropagation();primaryInput.pointerDown(e);});
addEventListener('pointerup',e=>primaryInput.pointerUp(e));
addEventListener('pointercancel',e=>primaryInput.pointerCancel(e));
app.addEventListener('lostpointercapture',e=>primaryInput.lostPointerCapture(e));
tapBtn.addEventListener('lostpointercapture',e=>primaryInput.lostPointerCapture(e));
tapBtn.addEventListener('keydown',e=>{if(e.code==='Enter'||e.code==='Space'){e.stopPropagation();primaryInput.keyDown(e,{source:'tap-keyboard'});}});
tapBtn.addEventListener('keyup',e=>{if(e.code==='Enter'||e.code==='Space'){e.stopPropagation();primaryInput.keyUp(e);}});
tapBtn.addEventListener('click',e=>primaryInput.activate(e));
for(const [button,type]of figureButtons){
  button?.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();requestFigure(type);});
  button?.addEventListener('click',e=>{if(e.detail===0)requestFigure(type);});
  button?.addEventListener('keydown',e=>{if(e.code==='Enter'||e.code==='Space'){e.preventDefault();e.stopPropagation();if(!e.repeat)requestFigure(type);}});
  button?.addEventListener('keyup',e=>{if(e.code==='Enter'||e.code==='Space'){e.preventDefault();e.stopPropagation();}});
}
const chainBtn=$('chainBtn');
chainBtn?.addEventListener('pointerdown',event=>{event.preventDefault();event.stopPropagation();requestCombo();});
chainBtn?.addEventListener('click',event=>{if(event.detail===0)requestCombo();});
chainBtn?.addEventListener('keydown',event=>{if(event.code==='Enter'||event.code==='Space'){event.preventDefault();event.stopPropagation();if(!event.repeat)requestCombo();}});
chainBtn?.addEventListener('keyup',event=>{if(event.code==='Enter'||event.code==='Space'){event.preventDefault();event.stopPropagation();}});
document.addEventListener('trapeze:festival-options',()=>{
  const next=getFestivalOptions();
  if(next.combo!==festivalOptions.combo)comboDirector.select(next.combo);
  festivalOptions=next;updateControlCue();
  if(!festivalOptions.celebrations)festivalFireworks.reset();
  if(!festivalOptions.guides)animalHelpers.reset();
});

/* ══════════════ GAMEPAD — button A = grip/release (same as Space), d-pad/stick to navigate ══════════════ */
let gpActive = false, gpPrevA = false;
const gpPrev = {};                       // edge state for d-pad buttons
function updateGpBadge() { ui.gpBadge.style.display = 'none'; ui.gpBadge.setAttribute('aria-label', gpActive ? 'Controller connected' : 'Controller disconnected'); }
function gpNav(d) {
  if(G.mode==='playing'&&d==='up'){requestFlip();return;}                       // directional input routed by screen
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
function primeGamepad(){
  const pads=navigator.getGamepads?navigator.getGamepads():[];let pad=null;
  for(const candidate of pads)if(candidate){pad=candidate;break;}
  gpPrevA=!!pad?.buttons[0]?.pressed;
  for(let i=0;i<16;i++)gpPrev[i]=!!pad?.buttons[i]?.pressed;
  gpAxPrimed=!pad||(Math.abs(pad.axes[0]||0)<.3&&Math.abs(pad.axes[1]||0)<.3);
}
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
  if(G.mode==='playing'){if(edge(2))requestFigure('tuck');if(edge(3))requestFigure('layout');if(edge(1))requestFigure('twist');if(edge(4))requestFigure('pike');if(edge(5))requestFigure('star');if(edge(6))requestFigure('corkscrew');}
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
function updateBot(){if(G.state==='swing'&&!G.jumpQueued&&launchTiming().suitable)requestJump();}
// Any real input skips the intro or hands an explicitly started demo back to the menu.
function anyRealInput() {
  lastInputT = G.t;
  if (intro.active) finishIntro();
  else if (G.attract) exitAttract();
}
addEventListener('keydown', anyRealInput, true);
addEventListener('pointerdown', anyRealInput, true);

/* ══════════════ RELEASE: graded by timing ══════════════ */
function barVelocity(b) { const p = freeBarPoint(b, G.simT, L); return { x: p.vx, y: p.vy }; }
function anticipationFor(b, held = G.holding) {
  return G.state === 'swing' ? THREE.MathUtils.clamp((G.body.restLength - G.body.length) / 0.28, 0, 1) : 0;
}
function motionContext() {
  const b = bars[G.active], catchAge = Math.max(0, G.t - G.catchAt);
  let phase = G.mode === 'paused' ? 'paused' : G.mode === 'playing' ? 'swing' : 'idle';
  const velocity = { x: G.comVelocity.x, y: G.comVelocity.y };
  const anticipation = anticipationFor(b);
  let reachAlpha = G.state === 'swing' ? 1 : 0;
  const receiver = G.state === 'fly' ? bars[G.flyNext] : b;
  if (G.mode === 'playing' && G.state === 'fly') {
    const remaining = G.flyDur - G.flyT;
    phase = G.flyT < 0.14 ? 'launch' : remaining < 0.30 ? 'reach' : Math.abs(velocity.y) < 1.2 || velocity.y < 0 ? 'apex' : 'rise';
    if (receiver) {
      const p = freeBarPoint(receiver, G.simT, L), r = reachEnvelope(p, G.com, velocity, G.active, heroScale());
      const age = THREE.MathUtils.smoothstep(G.flyT / Math.max(0.1, G.flyDur), 0.48, 0.88);
      const geometry = 1 - THREE.MathUtils.smoothstep(r.radius, BODY_REACH_MAX * heroScale(), 1.75 * heroScale());
      const orientation = 1 - THREE.MathUtils.smoothstep(Math.abs(Math.atan2(Math.sin(G.attitude - r.angle), Math.cos(G.attitude - r.angle))), 0.28, 0.70);
      reachAlpha = age * geometry * orientation;
    }
  } else if (G.mode === 'playing' && (G.state==='fumble'||G.state==='retry')) phase='fall';
  else if (G.mode === 'playing' && G.state === 'water') phase = 'water';
  else if (G.mode === 'playing' && catchAge < 0.45) phase = 'catch';
  else if (G.mode === 'playing' && anticipation > 0.12) phase = 'anticipation';
  const figure=G.state==='fly'?routineSnapshot(AIR):null;
  const encounter = bars[G.active]?.encounter;
  const easeLoad=v=>{const q=Math.max(0,Math.min(1,v));return q*q*(3-2*q);};
  const monkeyCharge = encounter?.type === 'monkey' && G.state === 'swing' ? .65*easeLoad((G.simT-G.attachAtSim)/.72)+.35*(G.primaryCharging?easeLoad((holdAge())/.28):0) : 0;
  const gripPoint = receiver ? bobPos(receiver) : null;
  return { phase,figure,figurePose:figure?.sourcePose||G.figurePose,openingPose:G.openingPose,twistAngle:G.twistAngle,grabReady:false,grabArmed:false,grabAge:0,catchRequested:G.state==='swing'||(G.state==='fly'&&canCatchRoutine(AIR)),grabQuality:G.grade, encounter, monkeyCharge, lookTarget:encounter?.type==='monkey'?monkeyGuide.group.position.clone().add(new THREE.Vector3(0,.4,0)):null, launchPower:G.launchPower, fallAge:Math.max(0,G.simT-G.fallAt),fallPose:G.fallPose,waterAge:G.state==='water'?Math.max(0,G.simT-G.waterAt):0,waterPose:G.waterPose,waterPhase:waterFall.state?.phase||'impact',waterImpactSpeed:G.waterImpactSpeed,sharkTarget:waterFall.state?.sharkTarget,waterDepth:Math.max(0,SEA_Y-G.com.y), flightT: G.flyT, duration: G.flyDur, velocity, speed: Math.hypot(velocity.x, velocity.y), com: { x: G.com.x, y: G.com.y, z: 0 },
    bodySwingAngle: G.body.angle, bodySwingOmega: G.body.omega, bodyLength: G.body.length, bodyRestLength: G.body.restLength, bodyLengthRate: G.body.lengthV,
    attitudeAngle: G.attitude, attitudeOmega: G.state==='fly'?AIR.rates.pitch:G.angularMomentum/bodyInertia(0,heroScale()), plannedCatchAngle: G.plannedCatchAngle || 0, physicalInertia: G.state==='fly'?figureInertia(figure,heroScale()):bodyInertia(0,heroScale()), angularMomentum: G.angularMomentum,
    charging:G.primaryCharging,chargeProgress:G.primaryCharging?chargeEffort(holdAge()):0,launchEffort:G.launchEffort,holding: G.holding, autoBalance:G.mode==='playing'&&G.state==='swing', jumpQueued:G.jumpQueued, flipRequested:G.flipRequested, pump: G.charge, anticipation, releaseAnticipation: G.releaseAnticipation,
    releaseAge: Math.max(0, G.t - G.releaseAt), catchAge, releaseGrade: G.grade, releasePose: G.releasePose, incomingPose: G.incomingPose,
    releaseTheta: G.releaseTheta, releaseOmega: G.releaseOmega, releaseImpulse: G.releaseImpulse, launchImpulse: G.launchImpulse,
    incomingVelocity: G.incomingVelocity, incomingPitch: G.incomingPitch, catchOffset: { x: 0, y: 0 }, catchTrickAngle: 0, impact: G.impact,
    gripBar: gripPoint ? { x: gripPoint.x, y: gripPoint.y, z: 0 } : null, gripTargets: actualGripTargets(receiver), reachAlpha,
    trick: G.trick, trickAngle: 0, trickAge: Math.max(0, G.flyT - G.trickStartedAt), tuckFraction: G.tuckFraction, lateTuck: G.lateTuck,
    setEffort: G.setEffort || 0, figureArmed: G.figureArmed, preparedRelease: G.preparedRelease, theta: b.theta, omega: b.omega };
}
function updateMonkeyGuide(dt){
  if(!hero||G.mode==='menu'){monkeyGuide.update(dt,{mode:'menu',phase:'idle',encounter:null});return;}
  const current=bars[G.active],preview=bars[G.active+1]?.encounter?.type==='monkey'?bars[G.active+1]:null;
  const b=current.encounter?.type==='monkey'?current:preview,context=motionContext();
  const heroContact=hero.userData.skeleton.shoulders[0].getWorldPosition(new THREE.Vector3());
  monkeyGuide.update(dt,{mode:G.mode,phase:context.phase,active:G.active,encounter:G.mode==='playing'&&['swing','fly'].includes(G.state)?b?.encounter:null,heroPosition:hero.position,heroContact,barPosition:bobPos(b||current),barAxis:{x:0,y:0,z:1},barRadius:.03,targetPosition:b?bobPos(bars[Math.min(NBARS-1,b.encounter.index+1)]):null,charge:current===b?context.monkeyCharge:0,launchAge:G.state==='fly'&&current===b?G.flyT:0});
}
function launchArguments(){
  const contact=monkeyGuide.debug();
  return {bar:bars[G.active],body:G.body,attachedAge:G.simT-G.attachAtSim,monkeyReady:!!contact.visible&&contact.contactGap<=.035&&G.monkeyContactTime>=.16,
    com:G.com,velocity:G.comVelocity,bodyAngle:G.body.angle,attitudeAngle:G.attitude,attitudeOmega:G.angularMomentum/bodyInertia(0,heroScale()),target:bars[G.active+1],time:G.simT,charge:G.charge,skill:G.active,scale:heroScale(),wind:G.wind*.12,gravity:GF,encounter:bars[G.active]?.encounter,effort:G.launchEffort};
}
function launchTiming(predictSeconds=0){
  if(!hero||G.state!=='swing'||!bars[G.active+1])return null;
  return evaluateLaunchTiming({...launchArguments(),effort:G.primaryCharging?chargeEffort(holdAge()):G.launchEffort,predictSeconds});
}
const launchTimingCue=createLaunchTimingCue({forecast:()=>launchTiming(CHARGE_FULL_TIME)?.predicted});
function launchPlan() {
  if(G.state!=='swing'||!bars[G.active+1])return null;
  return planTimedLaunch(launchArguments());
}
function releaseBar(plan=launchPlan()) {
  if(!plan)return false;
  const b=bars[G.active];
  poseHero(hero,G.t,'swing',0,motionContext());updateMonkeyGuide(0);
  G.lastJumpTiming=plan.timing;G.lastJumpTimingAt=G.simT;
  G.lastJumpWait=G.simT-G.jumpQueuedAtSim;G.jumpQueued=false;G.releaseCount++;
  G.launchMonkeyContact=b.encounter?.type==='monkey'?{duration:G.monkeyContactTime,...monkeyGuide.debug()}:null;
  G.launchPower=plan.launchPower||0;G.launchEncounter={...bars[G.active].encounter};G.launchApex=G.com.y;G.launchTargetCOM={x:plan.target.x+plan.reach.radius*Math.sin(plan.reach.angle),y:plan.target.y-plan.reach.radius*Math.cos(plan.reach.angle)};
  G.releasePose = clonePose(hero.userData.motionState); G.releaseTheta = b.theta; G.releaseOmega = b.omega;
  G.releaseAnticipation = anticipationFor(b, true); G.releaseAt = G.t; G.catchAt = -1e6;
  G.releaseAttitude = G.attitude; G.preparedRelease = false; G.figureArmed = false;
  G.flipRequested = G.flipCompleted = false; G.flipPlan = null; G.flipReserve = 1;
  G.flyFrom.copy(G.com); G.flyT = 0; G.flightGravity = GF; G.flightWindAccel = G.wind * 0.12;
  G.trick = G.preparedRelease; G.trickStartedAt = 0; G.tuckWanted = false; G.tuckFraction = 0; G.flipRot = 0;
  G.lastFlips = G.lastFlipBonus = 0; G.windOff = 0;
  const before = { x: G.comVelocity.x, y: G.comVelocity.y };
  G.grade = plan.quality; G.flyMode = 'catch'; G.flyNext = G.active + 1;
  G.flyDur=plan.duration;G.launchDurationFallback=plan.durationFallback;G.launchRequestedAir=plan.requestedAir; G.plannedCatchAngle = plan?.reach.angle || 0;
  G.flightVelocity.set(plan?.vx ?? before.x, plan?.vy ?? before.y, 0); G.comVelocity.copy(G.flightVelocity);
  G.launchImpulse = plan?.impulseVector || { x: 0, y: 0 }; G.releaseImpulse = plan?.impulse || 0;
  const inertia = bodyInertia(0, heroScale()), oldMomentum = G.angularMomentum;
  G.angularMomentum = inertia * plan.angularVelocity;
  beginRoutineFlight(AIR,{flightId:G.releaseCount,duration:G.flyDur,pitch:G.attitude,pitchRate:plan.angularVelocity,twist:G.twistAngle,targetPitch:G.plannedCatchAngle,autoOpen:REC.autoOpen});
  comboDirector.beginFlight(AIR);
  G.flightItems=[];G.pendingCollectible=0;G.launchQueuedFigure=G.queuedFigure;G.queuedFigure=null;G.figurePose=G.openingPose=null;
  G.launchSpinImpulse = G.angularMomentum - oldMomentum;
  G.releaseReaction = applyReleaseReaction(b, G.body, G.launchImpulse, G.launchSpinImpulse, L);
  G.figureCharge = 0; tapBtn.classList.remove('queued');
  G.state = 'fly'; b.ropeImpulse = 0.10;
  if(plan.launchMode==='monkey'){monkeyGuide.assist({position:hero.position.clone(),velocity:G.comVelocity.clone(),duration:G.flyDur});sfx.boost();}
  flightFeel.setReducedMotion(reduceMotion()); flightFeel.release({position:hero.position,velocity:G.comVelocity,quality:G.grade,launchMode:plan.launchMode,effort:G.launchEffort,boost:G.launchPower,impulse:G.launchImpulse,gripPosition:bobPos(b)});
  trajectory.visible = false; landingHalo.visible = false; trail.visible = true; trailReset(G.com, G.comVelocity);
  vibrate(flightFeel.haptic?.('launch')??10);sfx.whoosh({velocity:G.comVelocity,speed:G.comVelocity.length(),quality:G.grade,launchMode:plan.launchMode,effort:G.launchEffort,boost:G.launchPower});
  return true;
}

/* ══════════════ CATCH ══════════════ */
function enterWorld(w) {
  G.world = w;
  if (G.lap > 0) G.diffN++;   // endless: every world crossed raises the pace
  ui.bannerTxt.textContent = '';
  ui.banner.classList.remove('show');
  ui.worldTag.textContent = PROGRAMME.snapshot().name + (G.lap > 0 ? ' · LAP ' + (G.lap + 1) : '');
  flash(0.3); vibrate(18);
  setShowSoundtrack(); sfx.fanfare(); sfx.applause(); refreshHUD();
}

/* endless mode: finishing the 4-world tour loops back to bar 0, faster */
function lapComplete() {
  G.lap++; G.diffN++;
  awardMedals(); G.wScore = [0, 0, 0, 0];
  for (const s of stars) { s.got = false; s.m.visible = true; }
  for (const r of rings) { r.got = false; r.attempted=false; r.m.visible = true; }
  for (const n of nets) { n.used = false; n.flashT = 0; }
  G.state = 'swing'; G.active = 0; G.armed = false; G.holding = false;
  G.windOff = 0; G.netBounce = false; G.world = 0; G.comboT = COMBO_TIME;
  const b = bars[0]; b.theta = -0.8; b.omega = 1.4;
  resetSuspension(b, -0.8); trail.visible = false;
  snapPlayCamera();
  ui.worldTag.textContent = '';
  ui.bannerTxt.textContent = '';
  ui.banner.classList.remove('show');
  burst(hero.position, 60, true, 8); flash(0.35); vibrate(25);
  setShowSoundtrack(); sfx.applause(); sfx.fanfare();
}

function doCatch(ci) {
  if(!canCatchRoutine(AIR))return false;
  const pending=pendingRoutine(),bank=bankRoutine(AIR);G.grade=bank.events.length?'perfect':'good';
  const caught = bars[ci], oldTheta = caught.theta, oldCOM = G.com.clone(), beforeVisualCOM = getCOM(hero).clone(), fromW = bars[G.active].w;
  G.catchCOMBefore = oldCOM.toArray(); G.catchVisualCOMBefore = beforeVisualCOM.toArray();
  G.incomingPose = clonePose(hero.userData.motionState);
  G.incomingVelocity = { x: G.comVelocity.x, y: G.comVelocity.y }; G.incomingPitch = G.attitude;
  const capture = captureSuspension(caught, G.com, G.comVelocity, G.simT, L, {inertia:figureInertia(routineSnapshot(AIR),heroScale()),momentum:G.angularMomentum});
  G.angularMomentum = capture.angularMomentum;
  capture.body.restLength = BODY_REST_LENGTH * heroScale(); G.body = capture.body;
  G.catchDisplacement = capture.displacement; G.catchEnergyBefore = capture.beforeEnergy; G.catchEnergyAfter = capture.afterEnergy;
  G.comVelocity.set(capture.velocity.x, capture.velocity.y, 0);
  G.active = ci; G.state = 'swing'; G.catchAt = G.t; G.catchSimAt = G.simT; G.attachAtSim=G.simT; G.catchOffset = { x: 0, y: 0 };
  G.lastCatchAngleDelta = Math.abs(caught.theta - oldTheta);
  G.impact = THREE.MathUtils.clamp(capture.radialLoss / Math.max(1, capture.beforeEnergy), 0, 1);
  // No origin projection, attitude reset, positive-velocity clamp or fake
  // positional compensation: the actual COM is unchanged by acquisition.
  G.com.copy(oldCOM); syncHeroToCOM();
  poseHero(hero, G.t, 'swing', 0, motionContext());
  G.catchCOMAfter = G.com.toArray(); G.catchVisualCOMAfter = getCOM(hero).toArray();
  G.visualCatchCOMJump = getCOM(hero).distanceTo(beforeVisualCOM);
  G.catchHandGapAfter = measuredGripGap(caught);
  G.holding = heldInputs.size > 0; G.armed = G.holding; G.tuckWanted = false;
  caught.ropeImpulse = 0.06; trail.visible = false;
  const impact=Math.sqrt(Math.max(0,capture.radialLoss)*2);
  flightFeel.catch({impact,quality:G.grade,position:hero.position,gripPosition:bobPos(caught)});
  G.lastFlips=bank.events.length;G.flipsTot+=bank.events.length;G.lastFlipBonus=pending.trickScore;
  G.combo++;G.comboT=COMBO_TIME;G.maxCombo=Math.max(G.maxCombo,G.combo);G.styleChain=pending.chain;
  if(bank.styles.length){G.lastLandedStyles=bank.styles;G.stylesBanked=[...new Set([...G.stylesBanked,...bank.styles])];}
  const ringIds=G.flightItems.filter(item=>item.kind==='ring').map(item=>item.id),starsBanked=G.flightItems.filter(item=>item.kind==='star').length;
  const gain=100+pending.score;G.score+=gain;G.wScore[caught.w]+=gain;G.starsGot+=starsBanked;G.ringPasses+=ringIds.length;
  for(const item of G.flightItems)if(item.kind==='ring'&&G.lastRing?.bar===item.object.gi){G.lastRing.awarded=150;G.lastRing.pending=0;G.lastRing.banked=true;G.lastRing.scoreAfter=G.score;}
  G.lastBank={flightId:G.releaseCount,points:gain,trickScore:pending.trickScore,collectibleScore:pending.collectibleScore,figures:bank.figures,rings:ringIds,score:G.score};G.flightItems=[];G.pendingCollectible=0;
  comboDirector.bank(bank);
  celebrateFestival({id:'combo:'+G.runToken+':'+G.releaseCount,type:'combo',banked:true,perfect:G.lastJumpTiming?.grade==='perfect',styles:bank.figures});
  PROGRAMME.event({type:'catch',flightId:G.releaseCount,bar:ci,figures:bank.figures,rings:ringIds,score:G.score,elapsed:G.t-G.runStartedAt});
  showCombo('+'+gain);const options={impact,quality:G.grade,velocity:G.comVelocity,speed:G.comVelocity.length()};
  const showFinished=PROGRAMME.snapshot().finished;
  if(G.grade==='perfect')sfx.perfect(options);else sfx.catch(options);capturePhotoFinish({flightId:G.releaseCount,styles:bank.styles.length,figures:bank.figures.length,perfect:G.grade==='perfect',final:showFinished});
  crowdReact('catch',bank.events.length ? .75 : .42,`catch:${G.runToken}:${G.releaseCount}`);
  vibrate(flightFeel.haptic?.('catch')??12);refreshHUD();renderShowHUD();
  if(showFinished){finishShow(true);return;}
  if(caught.w!==fromW)enterWorld(caught.w);

}

function startDive(){
  if(G.mode==='paused')resumeGame();
  if(G.mode!=='playing'||!['swing','fly'].includes(G.state))return false;
  clearHeldInputs();G.diveQueued=true;lastInputT=G.t;
  if(diveClearsPlatform(G.com,G.comVelocity,world.menuPlatform||{x:PODX,y:PODTOP,width:9}).clear)beginFall();
  return true;
}
function beginFall() {
  if(G.state==='fumble'||G.state==='water')return;
  comboDirector.cancel('fall');
  crowdReact('fall',.8,`fall:${G.runToken}:${++G.fallCount}`);
  restoreFlightItems();discardRoutine(AIR);G.styleChain=0;PROGRAMME.event({type:'fall',flightId:G.releaseCount,score:G.score,elapsed:G.t-G.runStartedAt});
  G.fallTwistRate=G.state==='fly'?AIR.rates.twist:0;G.waterImpactSpeed=0;G.waterEntry=null;G.diveQueued=false;G.fallFov=camera.fov;G.fallPose=clonePose(hero.userData.motionState);G.fallAt=G.simT;G.jumpQueued=false;G.state='fumble';G.netBounce=false;
  G.vel.copy(G.comVelocity);G.flipPlan=null;G.flipRequested=G.flipCompleted=false;G.trick=false;
  waterFall.begin({position:hero.position.clone(),velocity:G.vel.clone(),seaY:SEA_Y,reducedMotion:reduceMotion()});
  G.waterStage='fall';lastInputT=G.t;
}
function restoreFlightItems(){
  for(const item of G.flightItems){item.object.got=false;item.object.m.visible=true;if(item.kind==='ring')item.object.attempted=false;}
  for(const ring of rings)if(ring.gi===G.active&&!ring.got)ring.attempted=false;
  G.flightItems=[];G.pendingCollectible=0;if(G.lastRing&&!G.lastRing.banked)G.lastRing.pending=0;
}
function requestRetry(){
  if(G.mode!=='playing'||!['fumble','water'].includes(G.state))return false;
  G.state='retry';G.retryT=.18;hero.visible=false;document.getElementById('retryFade')?.classList.add('on');return true;
}
function recoverFromWater(){
  const saved=G.rescueAvailable;
  G.lastWaterFall={...waterFall.debug(),rescued:!!saved,impactSpeed:G.waterImpactSpeed};
  waterFall.reset();hero.visible=true;G.waterEntry=null;G.jumpQueued=false;
  if(saved){G.rescueAvailable=false;G.netSaves++;G.comboT=COMBO_TIME;G.state='swing';G.armed=false;const b=bars[G.active];b.theta=-.45;b.omega=0;resetSuspension(b,-.45);sfx.net();}
  else {loseLife();if(G.mode==='over')hero.visible=false;}
  snapPlayCamera();document.getElementById('retryFade')?.classList.remove('on');lastInputT=G.t;
}
function loseLife() {
  G.lives--; G.combo = 0; G.comboT = 0; G.netBounce = false; G.windOff = 0;
  G.shake = 0.15; flash(0.5); vibrate(30); sfx.fumble();
  trail.visible = false;
  refreshHUD();
  if (G.lives <= 0) { endGame(); return; }
  G.state = 'swing'; G.armed = false;
  const b = bars[G.active];
  b.theta = -0.45; b.omega = 0; resetSuspension(b, -0.45);
}

/* ══════════════ PHYSICS ══════════════ */
function stepBar(b, dt, driven) {
  stepFreeBar(b, dt, G.t, GF, L);
}

function physics(dt) {
  G.simT += dt;
  for (const b of bars) if (b.mv) b.x = b.bx + Math.sin(G.simT * b.mvSpd + b.mvPh) * b.mv;
  G.world = bars[G.active].w;
  // Beach mechanic: gusts of wind (visible streaks) push the flight arc
  if (G.world === BEACH_W) {
    const gp = Math.sin(G.simT * 0.8);
    G.wind = Math.abs(gp) > 0.55 ? Math.sign(gp) * 1.6 * ((Math.abs(gp) - 0.55) / 0.45) : 0;
  } else G.wind = 0;

  const now = G.simT, beforeTime = now - dt;
  G.charge += ((G.state==='swing'?(G.primaryCharging?1:.55):.8)-G.charge) * Math.min(1, dt * 2.5);
  G.pumpAmp = AMP_MIN + (AMP_MAX - AMP_MIN) * G.charge;
  if (G.figureArmed && G.holding && G.state === 'swing') G.figureCharge = Math.min(1, G.figureCharge + dt * 3.5);
  for (let i = 0; i < NBARS; i++) if (i !== G.active || G.state !== 'swing') stepFreeBar(bars[i], dt, beforeTime, GF, L);
  if(G.state!=='fly')G.tuckFraction*=Math.exp(-12*dt);
  const inertia=G.state==='fly'?figureInertia(routineSnapshot(AIR),heroScale()):bodyInertia(0,heroScale());
  if (G.state === 'swing') {
    const attached = stepAttached(bars[G.active], G.body, dt, beforeTime, { attitude: G.attitude, momentum: G.angularMomentum, drive:G.charge,holding:G.primaryCharging||G.jumpQueued, catchAge: G.simT - (G.catchSimAt ?? -1e6), scale: heroScale(), tuck: G.tuckFraction });
    G.attitude = attached.attitude; G.angularMomentum = attached.momentum; G.setEffort = attached.effort;
    placeHeroOnBar(bars[G.active]);
    if(G.monkeyContactActive!==G.active){G.monkeyContactActive=G.active;G.monkeyContactTime=0;}
    if(bars[G.active].encounter?.type==='monkey'){poseHero(hero,G.t,'swing',0,motionContext());updateMonkeyGuide(0);const contact=monkeyGuide.debug();G.monkeyContactTime=contact.visible&&contact.contactGap<=.035?G.monkeyContactTime+dt:0;}
    if(G.diveQueued&&diveClearsPlatform(G.com,G.comVelocity,world.menuPlatform||{x:PODX,y:PODTOP,width:9}).clear)beginFall();
  } else if (G.state === 'fly') {
    const previousCOM = G.com.clone();
    G.flyT += dt;
    G.com.x += G.comVelocity.x * dt + 0.5 * G.flightWindAccel * dt * dt;
    G.com.y += G.comVelocity.y * dt - 0.5 * GF * dt * dt;
    G.comVelocity.x += G.flightWindAccel * dt; G.comVelocity.y -= GF * dt;
    G.launchApex=Math.max(G.launchApex,G.com.y);
    if(G.launchQueuedFigure&&G.flyT>=.10){const type=G.launchQueuedFigure;G.launchQueuedFigure=null;requestFigure(type);}
    comboDirector.update(AIR,{request:type=>requestFigure(type,'combo')});
    const flowOpening=AIR.autoOpen&&AIR.phase==='active'&&AIR.duration-AIR.time-dt<=FLOW_OPEN_REMAINING+1e-8;
    let openingPose=null;
    if(flowOpening){openingPose=clonePose(hero.userData.motionState);if(openingPose)openingPose.figureType=AIR.type;G.openingPose=openingPose;}
    const previousLink=AIR.lastLink?.startedAt;
    stepRoutine(AIR,dt,{openingPose,linkPose:()=>{
      G.attitude=AIR.pitch;G.twistAngle=AIR.twist;G.tuckFraction=AIR.fold;
      poseHero(hero,G.t,'fly',0,motionContext());
      return clonePose(hero.userData.motionState);
    }});
    if(AIR.lastLink&&AIR.lastLink.startedAt!==previousLink){G.figurePose=AIR.figurePose;G.flipRequested=true;G.trick=true;sfx.flip({figureType:AIR.type});vibrate(8);}
    if(flowOpening&&AIR.autoOpenTriggered){sfx.grabArm();}
    G.attitude=AIR.pitch;G.twistAngle=AIR.twist;G.tuckFraction=AIR.fold;G.angularMomentum=figureInertia(routineSnapshot(AIR),heroScale())*AIR.rates.pitch;G.flipCompleted=AIR.events.length>0;
    G.flipRot = Math.abs(G.attitude - G.releaseAttitude); G.trickAngle = G.attitude - G.releaseAttitude;
    syncHeroToCOM(); trailPush(G.com, G.comVelocity);
    for (const r of rings) {
      if(!r.enabled||r.gi!==G.active||r.attempted||previousCOM.x>r.m.position.x||G.com.x<r.m.position.x)continue;
      r.attempted=true;G.ringAttempts++;
      poseHero(hero,G.t,'fly',0,motionContext());
      const fraction=(r.m.position.x-previousCOM.x)/(G.com.x-previousCOM.x);
      const crossingY=previousCOM.y+(G.com.y-previousCOM.y)*fraction;
      const measured=measureRingClearance(hero,r.m.position,r.radius,{x:r.m.position.x-G.com.x,y:crossingY-G.com.y,z:0});
      const {clearance,bounds}=measured;G.lastRing={id:G.lap+':'+G.active,bar:G.active,scoreBefore:G.score,scoreAfter:G.score,awarded:0,clearance,passed:clearance>=.015,measurement:'visible-skinned-vertices',vertices:measured.vertices,witness:measured.witness,bodyBounds:{min:bounds.min.toArray(),max:bounds.max.toArray()},center:r.m.position.toArray(),radius:r.radius};
      if(clearance>=.015){r.got=true;r.m.visible=false;G.lastRing.pending=150;G.flightItems.push({id:'ring:'+G.lap+':'+r.gi,kind:'ring',object:r,points:150});G.pendingCollectible+=150;burst(r.m.position,12,true,4);showCombo('◎ +150');vibrate(8);sfx.ring();}
    }
    for(const star of stars){
      if(star.gi!==G.active||star.got||!touchesStar(star.m.position,previousCOM,G.com))continue;
      star.got=true;star.m.visible=false;
      G.flightItems.push({id:star.id,kind:'star',object:star,points:25});G.pendingCollectible+=25;
      burst(star.m.position,8,true,3);showCombo('★ +25');vibrate(6);sfx.star();
    }
    const next = bars[G.flyNext];
    if (next) {
      const point = freeBarPoint(next, now, L), reach = reachEnvelope(point, G.com, G.comVelocity, G.active, heroScale());
      const alignment = Math.abs(Math.atan2(Math.sin(G.attitude - reach.angle), Math.cos(G.attitude - reach.angle)));
      if (canCatchRoutine(AIR) && G.flyT >= G.flyDur - 0.055 && reach.reachable && gripAlignmentAllowed(reach.radius, alignment, G.active, heroScale())) {
        // Admission uses the actual articulated palms, after the unconstrained
        // reaching pose. Never manufacture a zero by first snapping into grip.
        poseHero(hero, G.t, 'fly', 0, motionContext());
        const handGap = measuredGripGap(next);
        if (handGap <= 0.035) { G.lastCatchGap = handGap; doCatch(G.flyNext); }
      }
    }
    if (G.state === 'fly' && G.flyT > G.flyDur + 0.35) beginFall();
  } else if (G.state === 'fumble') {
    G.com.x += G.vel.x*dt; G.com.y += G.vel.y*dt-.5*GF*dt*dt;
    G.vel.y -= GF*dt; G.comVelocity.copy(G.vel); syncHeroToCOM();
    G.angularMomentum *= Math.exp(-.8*dt); G.attitude += G.angularMomentum/inertia*dt;
    const previousTwistRate=G.fallTwistRate||0;G.fallTwistRate=previousTwistRate*Math.exp(-.9*dt);G.twistAngle+=(previousTwistRate+G.fallTwistRate)*.5*dt;
    trailPush(G.com, G.comVelocity);
    poseHero(hero,G.t,'fly',0,motionContext());
    const feet = new THREE.Box3().setFromObject(hero).min.y;
    if(feet<=SEA_Y){
      G.state='water';G.waterAt=G.simT;G.waterPose=clonePose(hero.userData.motionState);G.waterImpactSpeed=Math.hypot(G.vel.x,G.vel.y);
      G.waterEntry={position:G.com.clone(),velocity:G.vel.clone(),angle:G.attitude,omega:G.angularMomentum/inertia,twist:G.twistAngle,twistRate:G.fallTwistRate||0};
      waterFall.impact({position:new THREE.Vector3(G.com.x,SEA_Y,0),velocity:G.vel.clone()});sfx.splash();trail.visible=false;
    }
  } else if(G.state==='retry'){
    G.retryT-=dt;if(G.retryT<=0)recoverFromWater();
  } else if (G.state === 'water') {
    const age=G.simT-G.waterAt,entry=sampleWaterEntry(G.waterEntry,age,SEA_Y);
    G.com.set(entry.x,entry.y,0);G.comVelocity.set(entry.vx,entry.vy,0);G.attitude=entry.angle;G.twistAngle=entry.twist;G.angularMomentum=inertia*entry.omega;syncHeroToCOM();
    if(waterFall.state?.done)recoverFromWater();
  }

  // combo expiry (urgency)
  const freeWaterRecovery=['fumble','water','retry'].includes(G.state)&&G.rescueAvailable;
  if (G.combo > 0 && !freeWaterRecovery) {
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
  }
  // rings idle pulse (+ Space rings bob vertically)
  for (const r of rings) {
    if (r.got) continue;
    r.m.rotation.y=Math.PI/2; // Aperture is perpendicular to the actual flight direction.
    r.m.scale.setScalar(r.radius/r.geometryRadius); // Score uses the same fixed aperture that is drawn.
    if (r.mvY) r.m.position.y = r.baseY + Math.sin(G.t * 1.3 + r.baseX) * 1.2;
  }
}

// A preview beside the action uses exactly the same solver as the release.
const previewPoints = new Float32Array(25 * 3);
const previewGeometry = new THREE.BufferGeometry();
previewGeometry.setAttribute('position', new THREE.BufferAttribute(previewPoints, 3));
const previewMaterial = new THREE.PointsMaterial({ color: 0xe3c3a0, size: 0.055, transparent: true, opacity: 0.32, depthWrite: false });
const trajectory = new THREE.Points(previewGeometry, previewMaterial);
trajectory.frustumCulled = false; trajectory.visible = false; scene.add(trajectory);
const landingHalo = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.018, 6, 32), new THREE.MeshBasicMaterial({ color: 0xb9ded3, transparent: true, opacity: 0.72, depthWrite: false }));
landingHalo.visible = false; scene.add(landingHalo);
let previewTimer = 0, previewPlan = null;
let currentVisibleTiming=null;
function updateControlCue(){
  if(chainBtn){
    const recipe=aerialCombo(festivalOptions.combo),combo=comboDirector.snapshot(),active=combo.active&&!['cancelled','landed','missed','unavailable'].includes(combo.active.status);
    chainBtn.hidden=!recipe;chainBtn.disabled=G.mode!=='playing'||!['swing','fly'].includes(G.state)||!!(G.state==='fly'&&(active||AIR.type||AIR.events.length||AIR.phase==='opening'));
    chainBtn.setAttribute('aria-pressed',String(!!combo.armed||!!active));
    chainBtn.setAttribute('aria-label',recipe?`${recipe.label}: ${aerialComboSequence(recipe.id)}${combo.armed?' — ready for next jump':''}`:'Aerial combinations off');
    const name=chainBtn.querySelector('.action-label'),sequence=chainBtn.querySelector('.combo-sequence');
    if(name)name.textContent=recipe?.label||'CHAIN';if(sequence)sequence.textContent=recipe?aerialComboSequence(recipe.id)+(recipe.airtime==='HOLD'&&G.state==='swing'?' · HOLD':''):'';
  }
 const playing=G.mode==='playing',fly=playing&&G.state==='fly',ground=playing&&G.state==='swing',retry=playing&&['fumble','water'].includes(G.state),figure=routineSnapshot(AIR),autoOpen=G.state==='fly'?AIR.autoOpen:REC.autoOpen;
 const timing=ground?launchTiming():null;
 currentVisibleTiming=timing;
 const cue=launchTimingCue.update({timing,visible:ground,charging:G.primaryCharging,time:G.simT,identity:G.char+':'+G.active+':'+G.releaseCount});
 timingGauge.update({...cue,feedback:playing&&G.lastJumpTiming&&G.simT-G.lastJumpTimingAt<.8?G.lastJumpTiming.grade:null});
 tapBtn.classList.toggle('on',ground||(fly&&(figure.phase!=='open'||G.launchQueuedFigure))||retry);tapBtn.classList.toggle('charging',ground&&G.primaryCharging);tapBtn.classList.toggle('air',fly);tapBtn.classList.toggle('opening',fly&&figure.phase==='opening');tapBtn.classList.toggle('open-safe',fly&&figure.canOpenSafely);tapBtn.classList.toggle('open-risk',fly&&!figure.canOpenSafely);tapBtn.classList.toggle('retry',retry);
 for(const name of['catch-mode','catch-ready','catch-armed','catch-late','queued','ready'])tapBtn.classList.remove(name);
 if(!ground&&!fly)document.getElementById('receiverCue')?.classList.remove('on');
 const label=retry?'RETRY':fly?(figure.phase==='opening'?'OPENING':'OPEN'):G.primaryCharging?'RELEASE':'JUMP';const text=tapBtn.querySelector('.action-label');if(text&&text.textContent!==label)text.textContent=label;
 tapBtn.classList.toggle('press-ready',ground&&!G.primaryCharging&&!!cue.prediction&&['good','perfect'].includes(cue.prediction.grade));
 tapBtn.style.setProperty('--charge',String(ground&&G.primaryCharging?chargeEffort(holdAge()):G.launchEffort));tapBtn.style.setProperty('--opening',String(figure.opening));
 tapBtn.setAttribute('aria-label',retry?'Retry this jump':fly?'Open and prepare to land':G.primaryCharging?'Release to jump':'Jump — hold for more airtime');tapBtn.setAttribute('aria-disabled','false');tapBtn.setAttribute('aria-busy',String(G.jumpQueued));
 tapBtn.title=retry?'Retry — Space / Enter':fly?'Open — Space / Enter':'Hold, then release — Space / Enter';
 const choices=fly?routineStanceOptions(AIR):[];
 for(const[button,type,labelText]of figureButtons)if(button){
  const stance=STANCES[type],rate=stance.axis==='both'?Math.min(Math.abs(stance.pitchRate),Math.abs(stance.twistRate)):Math.abs(stance.axis==='twist'?stance.twistRate:stance.pitchRate);
  const need=Math.PI*2/rate+.18+(autoOpen?FLOW_OPEN_REMAINING:.40),airtime=fly?G.flyDur-G.flyT:launchProfile(bars[G.active].encounter,G.primaryCharging?chargeEffort(holdAge()):G.launchEffort).preferredAir;
  const option=choices.find(item=>item.type===type),queued=fly&&figure.queuedType===type;
  const available=ground||fly&&(queued||option?.available);
  button.classList.toggle('on',ground||fly);button.classList.toggle('figure-active',fly&&figure.type===type&&figure.phase==='active');button.classList.toggle('selected',ground&&G.queuedFigure===type);button.classList.toggle('figure-queued',queued);
  button.classList.toggle('danger',!autoOpen&&airtime<need);button.disabled=!available;button.setAttribute('aria-pressed',String(queued||ground&&G.queuedFigure===type));button.setAttribute('aria-label',labelText+(queued?' — queued next, press to cancel':!available?' — not enough airtime to link':!autoOpen&&airtime<need?' — risky, little airtime':''));
 }
 trajectory.visible=false;landingHalo.visible=false;ui.timingCue.style.display='none';ui.timingCue.textContent='';
 if(fly&&G.flyDur-G.flyT<.6&&canCatchRoutine(AIR)){landingHalo.position.copy(bobPos(bars[G.flyNext]));landingHalo.rotation.y=Math.PI/2;landingHalo.visible=true;}
}

/* ══════════════ CAMERA ══════════════ */
const camTarget = new THREE.Vector3();
const PLAY_FOV = 50;
const fitCamera = new THREE.PerspectiveCamera(PLAY_FOV, camera.aspect, 0.1, 1000);
// Camera fitting keeps the exact same framing and 11-step search, but its
// sixteen corners, projection scratch and boxes are reused instead of creating
// hundreds of short-lived vectors on every rendered frame.
const cameraBodyBounds=new THREE.Box3(),cameraFitBody=new THREE.Box3(),cameraFitSafety=new THREE.Box3(),cameraFitReceiver=new THREE.Box3(),cameraFitPair=new THREE.Box3();
const cameraFitCenter=new THREE.Vector3(),cameraFitTarget=new THREE.Vector3(),cameraFitBodyFocus=new THREE.Vector3(),cameraFitPairFocus=new THREE.Vector3(),cameraFitProjected=new THREE.Vector3(),cameraFitOffset=new THREE.Vector3();
const cameraFitCorners=Array.from({length:16},()=>new THREE.Vector3());
const fittedFrame={focus:new THREE.Vector3(),position:new THREE.Vector3()};
function playCameraFrame(){
 hero.updateMatrixWorld(true);
 if(hero.userData.renderBounds)cameraBodyBounds.copy(hero.userData.renderBounds);
 else cameraBodyBounds.setFromObject(hero);
 const stature=2.26*heroScale(),center=cameraFitCenter.copy(G.com);center.y+=.20;
 cameraFitSafety.min.copy(center).add(cameraFitOffset.set(-.55,-stature*.53,-.55));
 cameraFitSafety.max.copy(center).add(cameraFitOffset.set(.55,stature*.53,.55));
 const bodyBox=cameraFitBody.copy(cameraBodyBounds).union(cameraFitSafety);bodyBox.expandByScalar(.07);
 const next=bars[Math.min(NBARS-1,G.active+1)],target=cameraFitTarget.set(next.x+L*Math.sin(next.theta),next.py-L*Math.cos(next.theta),0);
 let receiverWeight=0;
 if(G.state==='fly'){const u=THREE.MathUtils.clamp((1.15-(G.flyDur-G.flyT))/.70,0,1);receiverWeight=u*u*(3-2*u);}
 const receiverBox=cameraFitReceiver;
 receiverBox.min.copy(target).add(cameraFitOffset.set(-.14,-.16,-.55));receiverBox.max.copy(target).add(cameraFitOffset.set(.14,.16,.55));
 let index=0;
 for(const x of[bodyBox.min.x,bodyBox.max.x])for(const y of[bodyBox.min.y,bodyBox.max.y])for(const z of[bodyBox.min.z,bodyBox.max.z])cameraFitCorners[index++].set(x,y,z);
 const bodyFocus=bodyBox.getCenter(cameraFitBodyFocus),pairFocus=cameraFitPair.copy(bodyBox).union(receiverBox).getCenter(cameraFitPairFocus),focus=fittedFrame.focus.copy(bodyFocus).lerp(pairFocus,receiverWeight*.65);
 for(const x of[receiverBox.min.x,receiverBox.max.x])for(const y of[receiverBox.min.y,receiverBox.max.y])for(const z of[receiverBox.min.z,receiverBox.max.z])cameraFitCorners[index++].copy(bodyFocus).lerp(cameraFitOffset.set(x,y,z),receiverWeight);
 const portrait=camera.aspect<.8,yaw=THREE.MathUtils.degToRad(portrait?52:32),targetHeight=portrait?.37:.58;
 const nominal=Math.max(portrait?5:3.4,stature/(2*Math.tan(THREE.MathUtils.degToRad(PLAY_FOV/2))*targetHeight));
 fitCamera.aspect=camera.aspect;fitCamera.updateProjectionMatrix();let near=nominal,far=55;
 for(let i=0;i<11;i++){
  const d=(near+far)/2;fitCamera.position.copy(focus).add(cameraFitOffset.set(Math.sin(yaw)*d,.16,Math.cos(yaw)*d));fitCamera.lookAt(focus);fitCamera.updateMatrixWorld();
  let fits=true;for(const point of cameraFitCorners){const p=cameraFitProjected.copy(point).project(fitCamera);if(!(Math.abs(p.x)<.91&&p.y<.83&&p.y>-.73)){fits=false;break;}}
  if(fits)far=d;else near=d;
 }
 fittedFrame.position.copy(focus).add(cameraFitOffset.set(Math.sin(yaw)*far,.16,Math.cos(yaw)*far));return retreatPlayCameraFrame(fittedFrame);
}
function updateReceiverCue(){
 const cue=document.getElementById('receiverCue');if(!cue)return;
 if(G.mode!=='playing'||!['swing','fly'].includes(G.state)){cue.classList.remove('on');return;}
 const p=bobPos(bars[Math.min(NBARS-1,G.active+1)]).project(camera),off=Math.abs(p.x)>.87||p.y>.80||p.y<-.68;
 cue.classList.toggle('on',off);if(!off)return;
 const x=Math.max(26,Math.min(innerWidth-26,(p.x+1)*innerWidth*.5)),y=Math.max(90,Math.min(innerHeight-150,(1-p.y)*innerHeight*.5));
 cue.style.left=x+'px';cue.style.top=y+'px';cue.style.transform='translate(-50%,-50%) rotate('+Math.atan2(-p.y,p.x)+'rad)';
}

function snapPlayCamera() {
  const frame = playCameraFrame();
  camera.position.copy(frame.position); camTarget.copy(frame.focus); camera.lookAt(camTarget);
  camera.fov = PLAY_FOV; camera.updateProjectionMatrix();
}
function recoveryCameraFrame(){
  const position=hero.position.clone(),b=bars[G.active],r=BODY_REST_LENGTH*heroScale(),angle=-.45;
  const bar=freeBarPoint({...b,theta:angle},G.simT,L);
  hero.position.set(bar.x+r*Math.sin(angle),bar.y-r*Math.cos(angle)-COM_Y,0);
  try{hero.userData.afterPoseAppearance?.(hero);return playCameraFrame();}
  finally{hero.position.copy(position);hero.updateMatrixWorld(true);hero.userData.afterPoseAppearance?.(hero);}
}
function updateCamera(dt) {
  if(G.state==='retry')return;
  if((G.state==='fumble'||G.state==='water')&&waterFall.state?.active){
    const shot=waterFall.state;
    const position=shot.cameraPosition.clone(),focus=shot.cameraTarget.clone();
    if(G.state==='water'&&shot.recoveryProgress>0){const recovery=recoveryCameraFrame();position.lerp(recovery.position,shot.recoveryProgress);focus.lerp(recovery.focus,shot.recoveryProgress);}
    camera.position.lerp(position,1-Math.exp(-5*dt));camTarget.lerp(focus,1-Math.exp(-5*dt));camera.lookAt(camTarget);
    camera.fov=shot.recoveryProgress>0?52+(PLAY_FOV-52)*shot.recoveryProgress:THREE.MathUtils.lerp(G.fallFov||PLAY_FOV,52,shot.cameraWeight);camera.updateProjectionMatrix();return;
  }
  const frame = playCameraFrame();
  camera.position.lerp(frame.position.clone().add(flightFeel.cameraOffset), 1 - Math.exp(-6 * dt));
  camTarget.lerp(frame.focus.clone().add(flightFeel.lookAhead), 1 - Math.exp(-6 * dt));
  camera.lookAt(camTarget);
  if (!reduceMotion()) camera.rotateZ(flightFeel.bank);
  const targetFov = PLAY_FOV + flightFeel.fovKick + G.fovKick * (reduceMotion() ? 0 : 1.5);
  if (Math.abs(camera.fov - targetFov) > 0.05) { camera.fov = targetFov; camera.updateProjectionMatrix(); }
  G.fovKick = Math.max(0, G.fovKick - dt * 2.2);updateReceiverCue();
}
function menuCamera(snap = false) {
  const landscape = camera.aspect > 1.2;
  const drift = reduceMotion() ? 0 : Math.sin(G.t * 0.11) * 0.26;
  const position = landscape ? new THREE.Vector3(PODX - 6 + drift, 0.4, 10.5) : new THREE.Vector3(PODX - 4 + drift, 1.0, 17.5);
  const focus = landscape ? new THREE.Vector3(PODX - 2, -0.5, -8) : new THREE.Vector3(PODX, -1.0, -7);
  if (snap) camera.position.copy(position); else camera.position.lerp(position, 0.06);
  camera.lookAt(focus);
  const fov = landscape ? 52 : 50;
  if (camera.fov !== fov) { camera.fov = fov; camera.updateProjectionMatrix(); }
}
function updateMenu() {
  for (const nm in menuHeroes) poseHero(menuHeroes[nm], G.t, 'idle', 0, { phase: 'idle', holding: false });
}

/* ══════════════ PHOTO FINISH — bounded snapshots, asynchronous WebGL2 readback ══════════════ */
const photoCapture=createPhotoCapture(stage.renderer,{timeoutMs:15000}),photoPolicy=createPhotoPolicy();
let lastPhotoBlob = null, lastPhotoURL = null, pendingPhoto = false;
function capturePhotoFinish(landing) { if(photoPolicy.consider(landing))pendingPhoto = true; }   // grabbed right after the next render (see frame loop)
function renderResultPhoto(){
  if(lastPhotoURL){ui.photoImg.src=lastPhotoURL;ui.photoWrap.classList.add('show');ui.shareBtn.classList.remove('hidden');}
  else{ui.photoWrap.classList.remove('show');ui.shareBtn.classList.add('hidden');}
}
function grabPhotoFrame() {
  const token=G.runToken;
  photoCapture.capture().then(blob=>{
    if(!blob||token!==G.runToken)return;
    if(lastPhotoURL)URL.revokeObjectURL(lastPhotoURL);
    lastPhotoBlob=blob;lastPhotoURL=URL.createObjectURL(blob);
    if(G.mode==='over')renderResultPhoto();
  });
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

function measuredBodyWorldAngle(){if(!hero)return null;hero.updateMatrixWorld(true);const up=new THREE.Vector3(0,1,0).transformDirection(hero.userData.skeleton.body.matrixWorld);return Math.atan2(-up.x,up.y);}
/* ══════════════ TEST HARNESS ══════════════ */
window.__game = {
  festival:()=>({options:{...festivalOptions},combo:comboDirector.snapshot(),celebration:festivalFireworks.inspect(),animals:animalHelpers.debug()}),
  launchTiming:(predictSeconds=0)=>({...launchTiming(predictSeconds),lastReleaseTiming:G.lastJumpTiming,lastReleaseAt:G.lastJumpTimingAt}),
  boot:()=>({...playerBoot.snapshot(),selectedCharacter:G.char,firstFramePreparation:stage.firstFramePreparation()}),
  whenReady:()=>playerBoot.whenReady(),
  renderPipeline:()=>stage.postprocessing(),
  environment:()=>({id:document.documentElement.dataset.environment||null,stage:stage.environmentState?.(),world:world.inspectEnvironment?.(),assets:document.documentElement.dataset.gameAssets}),
  quality:()=>stage.quality(),
  setQuality:preset=>stage.setQualityPreset(preset),
  playerAssets:()=>{
    const sources=[];
    hero?.traverse(object=>{for(const material of Array.isArray(object.material)?object.material:[object.material])if(material?.userData?.surfaceKind){
      const url=texture=>texture?.image?.currentSrc||texture?.image?.src||null;
      sources.push({mesh:object.name,kind:material.userData.surfaceKind,surfaceKind:material.userData.surfaceKind,character:material.userData.character||hero.userData.char,garment:material.userData.garment||null,map:url(material.map),normalMap:url(material.normalMap),roughnessMap:url(material.roughnessMap),width:material.map?.image?.width||0,normalWidth:material.normalMap?.image?.width||0});
    }});
    return {character:hero?.userData.char||null,sources};
  },
  supportOcclusion:()=>supportOcclusion.inspect(),
  // Geometry access for inspecting the actual mesh/frustum in QA.
  // It adds no visible controls or alternate game mode.
  inspectFrame: () => ({hero,scene,camera,environment:world.group,renderer:stage.renderer,render:(options={})=>stage.render({opticalReason:'inspect-frame',...options}),receiver:bars[Math.min(NBARS-1,G.active+1)].bar,
    // Offline authoring uses the game's existing idle animation on this same
    // hero. It changes rendered joints only; resuming restores the live pose.
    portraitPose:()=>{if(G.mode!=='paused')throw new Error('Pause before authoring a portrait');poseHero(hero,0,'idle',0,{phase:'idle'});return hero.userData.motionState;}}),
  opticalLOD:()=>hero?inspectPlayerOptics?.(hero):null,
  construction:()=>({...worldBuildStats}),
  loop:()=>({scheduled:!!frameRequest,frames:framesRun,renders:renderedFrames,mode:G.mode}),
  perf: () => ({ scene: stage.calls ? stage.calls() : stage.renderer.info.render.calls, total: stage.callsTotal ? stage.callsTotal() : stage.renderer.info.render.calls }),
  resourceStats: () => {let objects=0,meshes=0,visibleMeshes=0;scene.traverse(o=>{objects++;if(o.isMesh){meshes++;let shown=true;for(let p=o;p;p=p.parent)if(!p.visible){shown=false;break;}if(shown)visibleMeshes++;}});return {sceneObjects:objects,meshes,visibleMeshes,geometries:stage.renderer.info.memory.geometries,textures:stage.renderer.info.memory.textures,pooledPlayableActors:playableHeroes.size,monkey:monkeyGuide.debug(),waterFall:waterFall.debug(),coast:world.lifeState?.()};},
  marquee: () => ({ present: !!world.marquee, bulbs: world.bulbCount || 0 }),
  coastLife: () => world.lifeState?.(),
  encounter: () => ({current:bars[G.active]?.encounter,launch:G.launchEncounter,launchId:G.releaseCount,launchAt:G.releaseAt,power:G.launchPower,apexObserved:G.launchApex,apexPredicted:G.flyFrom.y+G.flightVelocity.y**2/(2*GF),targetCOM:G.launchTargetCOM,impulse:G.launchImpulse,wind:G.flightWindAccel,releaseCOM:G.flyFrom.toArray(),velocity:G.flightVelocity.toArray(),gravity:GF,duration:G.flyDur,physicalContactTime:G.monkeyContactTime,monkeyAtLaunch:G.launchMonkeyContact,monkey:monkeyGuide.debug(),ringPasses:G.ringPasses,ringAttempts:G.ringAttempts,lastRing:G.lastRing}),
  waterFall: () => ({...waterFall.debug(),last:G.lastWaterFall,waterAge:G.state==='water'?G.simT-G.waterAt:0,entry:G.waterEntry?{position:G.waterEntry.position.toArray(),velocity:G.waterEntry.velocity.toArray(),angle:G.waterEntry.angle,omega:G.waterEntry.omega}:null,heroVisible:!!hero?.visible,com:G.com.toArray(),velocity:G.comVelocity.toArray()}),
  feel: () => flightFeel.debug(),
  catchControl:()=>({required:false,automatic:true,ready:G.state==='fly'&&canCatchRoutine(AIR),armed:false,reason:'open-posture',catches:PROGRAMME.snapshot().progress.current}),
  collectibles:()=>({stars:G.starsGot,rings:G.ringPasses,pending:G.flightItems.map(({id,kind,points})=>({id,kind,points})),objects:stars.filter(s=>s.gi===G.active).map(s=>({id:s.id,got:s.got,position:s.m.position.toArray()}))}),
  routine:routineState,showProgramme:()=>({snapshot:PROGRAMME.snapshot(),result:PROGRAMME.result(),progress:PROGRAMME.progress()}),selectShow,nextShow,retry:requestRetry,open:requestOpen,figure:requestFigure,chain:requestCombo,
  flip: requestFlip,
  dive: startDive,
  forceMissForTest: () => {if(G.mode==='playing')beginFall();},
  inertia: q => bodyInertia(q, heroScale()),
  motion: () => !hero||G.mode==='menu'?null:({ ...motionContext(), measuredCOM: getCOM(hero).toArray(), ballistic: { origin: G.flyFrom.toArray(), velocity: G.flightVelocity.toArray(), gravity: GF, wind: G.flightWindAccel || 0, age: G.flyT }, capture: { comBefore: G.catchCOMBefore, comAfter: G.catchCOMAfter, renderedBefore: G.catchVisualCOMBefore, renderedAfter: G.catchVisualCOMAfter }, releaseReaction: G.releaseReaction, releaseSpinImpulse: G.launchSpinImpulse, inertia: getInertia(hero), catchDisplacement: G.catchDisplacement, visualCatchCOMJump: G.visualCatchCOMJump || 0, catchHandGapAfter: G.catchHandGapAfter || 0, catchEnergyBefore: G.catchEnergyBefore, catchEnergyAfter: G.catchEnergyAfter, rotationSinceRelease: G.attitude - G.releaseAttitude, rootRotation: hero.rotation.z, rootYaw: hero.rotation.y, rig: { ...(hero.userData.motionRig || {}), bodyWorldAngle: measuredBodyWorldAngle() }, pose: hero.userData.motionState || hero.userData.lastMotion || null, feel: flightFeel.debug() }),
  flight: () => { const plan = launchPlan(); return { planned: !!plan, quality: plan?.quality || null, duration: G.flyDur, progress: G.flyT / G.flyDur, catchGap: G.lastCatchGap, comJump: G.catchDisplacement, angleJump: G.lastCatchAngleDelta, target: G.flyNext }; },
  start: (c) => { if (c) selectChar(c); return startGame(); },
  down: handleDown,
  up: handleUp,
  action: () => { handleDown(); handleUp(); },
  state: () => ({
    mode: G.mode, state: G.state, active: G.active, score: G.score, lives: G.lives,runToken:G.runToken,lastReleaseTiming:G.lastJumpTiming,t: +G.t.toFixed(2),
    grabReady:false,grabArmed:false,primaryAction:['fumble','water'].includes(G.state)?'retry':G.state==='fly'?'open':G.primaryCharging?'release':'jump',showId:G.selectedShow,charge:G.primaryCharging?chargeEffort(holdAge()):G.launchEffort,pendingScore:pendingRoutine().score,
    combo: G.combo, grade: G.grade, holding: G.holding, jumpQueued:G.jumpQueued,jumpWait:G.jumpQueued?G.simT-G.jumpQueuedAtSim:0,releaseCount:G.releaseCount,jumpId:G.releaseCount,lastJumpWait:G.lastJumpWait,flipAvailable:!!availableSalto(),flipRequested:G.flipRequested,flipCompleted:G.flipCompleted, flyMode: G.flyMode, figureArmed: G.figureArmed, preparedRelease: G.preparedRelease, tuck: G.tuckFraction,
    flips: G.lastFlips, flipBonus: G.lastFlipBonus,
    theta: bars[G.active] ? bars[G.active].theta : 0, omega: bars[G.active] ? bars[G.active].omega : 0,
    amp: G.pumpAmp, timeScale: G.timeScale, hero: hero?.position.toArray()||null,heroPresent:!!hero,selectedCharacter:G.char,preparedCharacter:hero?.userData.char||null,
    world: G.world, worldName: PROGRAMME.snapshot().name,sectorName:WORLD_NAMES[G.world], netSaves: G.netSaves,
    wind: +G.wind.toFixed(2), windOff: +G.windOff.toFixed(2),
    diveQueued:G.diveQueued,encounter:bars[G.active]?.encounter?.type,launchPower:G.launchPower,ringPasses:G.ringPasses,waterPhase:waterFall.state?.phase,
    lap: G.lap, diffN: G.diffN, starsGot: G.starsGot, flipsTot: G.flipsTot, maxCombo: G.maxCombo,
  }),
  records: () => ({ high: REC.high, bestCombo: REC.combo, medals: [...REC.medals], mute: REC.mute, reduceFx: REC.reduceFx,autoOpen:REC.autoOpen }),
  // accessibility (3D-6): OS prefers-reduced-motion + the persisted "reduce flashes" menu option
  a11y: () => ({ osReducedMotion, reduceFx: REC.reduceFx, effective: reduceMotion() }),
  setReduceFx: (v) => { REC.reduceFx = !!v; saveRec(); refreshFx(); },
  setAutoOpen,
  // Photo finish: bounded real landings, with asynchronous WebGL2 readback.
  photo: () => ({ hasPhoto: !!lastPhotoBlob, size: lastPhotoBlob ? lastPhotoBlob.size : 0, type: lastPhotoBlob ? lastPhotoBlob.type : null, url: !!lastPhotoURL,queued:pendingPhoto,capture:photoCapture.stats(),policy:photoPolicy.snapshot() }),
  sharePhoto: () => sharePhoto(),
  setRender: (enabled) => { renderEnabled = !!enabled; },
  over: () => { if (G.mode === 'playing') endGame(); },
  wipe: () => {
    try { ['ts3d_high', 'ts3d_combo', 'ts3d_medals', 'ts3d_mute', 'ts3d_board', 'ts3d_daily',SHORT_DAILY_KEY].forEach((k) => localStorage.removeItem(k)); } catch (e) {}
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
    if(!hero)return null;
    scene.updateMatrixWorld(true);
    const b = bars[G.active], barP = b.bar.getWorldPosition(new THREE.Vector3());
    const hands = hero.userData.hands.map((hand) => hand.getWorldPosition(new THREE.Vector3()));
    const gripGap = Math.max(...hands.map((hand) => Math.hypot(hand.x - barP.x, hand.y - barP.y)));
    const handSpan = Math.max(...hands.map((hand) => Math.abs(hand.z - barP.z)));
    let wireGap = 0;
    b.ropes.forEach((rope, i) => {
      const side = i === 0 ? -1 : 1;
      const top = rope.localToWorld(new THREE.Vector3(0, L / 2, 0));
      const bottom = rope.localToWorld(new THREE.Vector3(0, -L / 2, 0));
      const anchor = b.anchors[i].getWorldPosition(new THREE.Vector3());
      const barEnd = barP.clone().add(new THREE.Vector3(0, 0, side * BAR_SUPPORT_Z));
      wireGap = Math.max(wireGap, top.distanceTo(anchor), bottom.distanceTo(barEnd));
    });
    return { ropes: b.ropes.length, anchors: b.anchors.length,
      barHorizontal: Math.abs(b.bar.rotation.x - Math.PI / 2) < 0.001, barAxis: 'z', travelAxis: 'x', heroYaw: hero.rotation.y,
      handGap: +gripGap.toFixed(3), comError: +getCOM(hero).distanceTo(G.com).toFixed(6), barToCOM: +barP.distanceTo(getCOM(hero)).toFixed(6), gripGap: +gripGap.toFixed(3), handSpan: +handSpan.toFixed(3),
      wireGap: +wireGap.toFixed(3), ropeAngle: +b.ropes[0].rotation.z.toFixed(3), theta: +b.theta.toFixed(3),
      environment: document.documentElement.dataset.environment||null, supportZ: b.mast.position.z };
  },
  // daily challenge (3D-7): seed + the first bars of the current rail (determinism check)
  daily: () => ({
    active: G.daily, seed: G.daily ? G.dailyRunSeed : dailySeed(), best: (loadDaily(G.daily ? G.dailyRunSeed : dailySeed()) || { s: 0 }).s,
    bars: barDefs.slice(0, 3).map((d) => [+d.x.toFixed(3), +d.py.toFixed(3)]),
    definition: barDefs.map(d => ({ x: d.x, py: d.py, w: d.w, mv: d.mv, mvSpd: d.mvSpd, mvPh: d.mvPh, theta: d.theta })),
  }),
  startDaily: () => startGame(true),
  audio: () => audioState(),
  mute: (m) => { REC.mute = !!m; setMuted(REC.mute); saveRec(); refreshMute(); },
  warp: (i) => {  // test helper: jump to bar i (camera snaps along)
    if (G.mode !== 'playing') return;
    i = Math.max(0, Math.min(NBARS - 1, i));
    clearHeldInputs(); Object.assign(AIR,createRoutineController({autoOpen:REC.autoOpen})); G.grabCueFlightId=-1; monkeyGuide.reset(); waterFall.reset(); hero.visible=true; G.waterEntry=null; previewTimer = 0; previewPlan = null;
    G.active = i; G.state = 'swing'; G.armed = false; G.holding = false;
    G.netBounce = false; G.windOff = 0; G.world = bars[i].w; G.catchAt = G.releaseAt = -1e6; G.trickAngle = 0; G.trickVelocity = 0;
    trail.visible = false;
    const b = bars[i]; b.theta = -0.6; b.omega = 1.2;
    layoutBar(b);
    resetSuspension(b, -0.6);
    snapPlayCamera();
    ui.worldTag.textContent = PROGRAMME.snapshot().name;
    setShowSoundtrack();updateControlCue();
  },
  pick: (c) => selectChar(c),
  menu: () => ({
    visible: !ui.menu.classList.contains('hidden'), portraitSelection: true, pooledActors: playableHeroes.size, setting: G.selectedShow, platform: world.menuPlatform || { x: PODX, y: PODTOP, z: 0 },
    heroes: 0,
    curtainOpen: 1, // compatibility for historical automation; no curtains are rendered
    char: G.char,
  }),
};

function applyMenuSettings(settings={}){
  if('mute'in settings){REC.mute=!!settings.mute;setMuted(REC.mute);}
  if('reduceFx'in settings)REC.reduceFx=!!settings.reduceFx;
  if('autoOpen'in settings)REC.autoOpen=!!settings.autoOpen;
  saveRec();refreshMute();refreshFx();refreshAutoOpen();
}
enterMenu();
menuShell.connect({
  prepare:async intent=>{
    selectChar(intent.character);selectShow(intent.showId,intent.variant);applyMenuSettings(intent.settings);
    const result=await playerBoot.preload({character:intent.character,show:intent.showId,variant:intent.variant,daily:false});
    if(!result&&playerBoot.snapshot().phase==='error')throw new Error(playerBoot.snapshot().error||'Unable to preload player');
    return !!result;
  },
  start:async intent=>{
    selectChar(intent.character);selectShow(intent.showId,intent.variant);applyMenuSettings(intent.settings);
    const result=await startGame(intent.daily);
    if(!result&&playerBoot.snapshot().phase==='error')throw new Error(playerBoot.snapshot().error||'Unable to prepare player');
    return !!result;
  },
  applySettings:applyMenuSettings,
  cancelStart:()=>playerBoot.cancel(),
  nextShow,
});

/* ══════════════ MAIN LOOP ══════════════ */
function frame(now) {
  frameRequest=0;if(G.mode==='menu')return;
  frameExecuting=true;try{updateFrame(now);}finally{frameExecuting=false;}
  if(G.mode!=='menu'&&!frameRequest)frameRequest=requestAnimationFrame(frame);
}
function updateFrame(now){
  framesRun++;
  pollGamepad();
  const elapsed=frameClock.advance(now,{running:G.mode==='playing',timeScale:G.timeScale});
  const dt=elapsed.elapsed;
  if (G.mode === 'paused') {
    updateAudio('paused');
    flightAudio({ phase: 'paused', speed: 0, intensity: 0, dt });
    return;
  }
  G.t += dt;
  if (G.mode === 'playing' && !G.attract && !G.holding && G.t - lastInputT > IDLE_PAUSE_AFTER) {
    pauseGame('idle');
    updateAudio('paused');
    flightAudio({ phase: 'paused', speed: 0, intensity: 0, dt });
    return;
  }

  const desiredTimeScale=1;
  G.timeScale+=(desiredTimeScale-G.timeScale)*Math.min(1,dt*9);
  const sdt = dt * G.timeScale;

  world.update(G.t,{hero:hero?.position||menuPosition,phase:G.state,mode:G.mode,active:G.active,district:G.world,bars,encounter:bars[G.active]?.encounter,releaseCount:G.releaseCount,releaseId:G.releaseCount,catchAt:G.catchAt,velocity:G.comVelocity,wind:G.wind,reducedMotion:reduceMotion()});
  world.applyMood(stage,G.mode==='menu'?PODX:(hero?.position.x??PODX),{wind:G.wind});
  // Moving targets must be current before flight/catch physics, but visible
  // ropes and bars are laid out after the pendulum step to avoid a frame of lag.
  if (G.mode==='menu') for (const b of bars) if (b.mv) b.x = b.bx + Math.sin(G.t * b.mvSpd + b.mvPh) * b.mv;

  // safety nets: visible in play only; flash + dip when they catch someone
  netGroup.visible = false; // Legacy rescue entitlement is now the generous water recovery.
  for (const n of nets) {
    if (n.flashT > 0) {
      n.flashT -= dt;
      n.m.material.opacity = 0.12 + Math.max(0, n.flashT) * 0.15;
      n.m.position.y = NET_Y - Math.sin(Math.max(0, n.flashT) * Math.PI) * 0.6;
    } else { n.m.material.opacity = n.used ? 0.025 : 0.08; n.m.position.y = NET_Y; }
  }

  if (G.mode === 'playing') {
    if (G.attract) updateBot();
    for(let step=0;step<elapsed.steps&&G.mode==='playing';step++){
      physics(elapsed.step);
    }
    if(G.mode==='playing'){
    const context = motionContext();
    const ps = G.state === 'fly' || G.state === 'fumble' || G.state==='water'||G.state==='retry' ? 'fly' : 'swing';
    if (G.salute > 0) G.salute -= dt;
    poseHero(hero, G.t, ps, G.trickAngle, context);
    const headPosition=hero.userData.portraitTarget?.getWorldPosition(new THREE.Vector3())||hero.position.clone().add(new THREE.Vector3(0,1.6,0));
    const water=waterFall.update(sdt,{position:hero.position,headPosition,velocity:G.comVelocity,reducedMotion:reduceMotion()});
    if(water.active||G.state==='water'){hero.visible=!water.hideHero;if(water.phase!==G.waterStage){if(water.phase==='bite'||water.phase==='shark'||water.phase==='jump')sfx.shark();G.waterStage=water.phase;}}
    else hero.visible=G.state!=='retry';
    if(G.state==='retry')hero.visible=false;
    flightFeel.update(dt, { ...context, position: hero.position, target: bars[G.active + 1] ? bobPos(bars[G.active + 1]) : null, groundY: NET_Y, reducedMotion: reduceMotion() });
    flightAudio({ ...context, altitude: hero.position.y - NET_Y, intensity: THREE.MathUtils.clamp(context.speed / 13, 0, 1), dt });
    updateCamera(dt);
    updateControlCue(dt);renderShowHUD();
    }
  } else {
    trajectory.visible = false; landingHalo.visible = false;
    if(G.mode==='menu'){for(let i=0;i<NBARS;i++)stepBar(bars[i],dt,false);updateMenu(dt);menuCamera();}
    if(intro.active)updateIntro(dt);
    flightFeel.update(dt, { phase: 'idle', position: hero?.position||menuPosition, velocity: { x: 0, y: 0 }, reducedMotion: reduceMotion() });
    flightAudio({ phase: 'idle', speed: 0, intensity: 0, dt });
  }
  updateMonkeyGuide(sdt);
  if(hero){
    const ring=rings.find(item=>item.gi===G.active&&item.enabled&&!item.got);
    animalHelpers.update(sdt,{mode:G.mode,phase:G.state,environmentId:PROGRAMME.snapshot().environment,
      active:G.active,releaseId:G.releaseCount,barPosition:bobPos(bars[G.active]),
      receiverPosition:bobPos(bars[Math.min(NBARS-1,G.state==='fly'?G.flyNext:G.active+1)]),
      ringCenter:ring?.m.position||null,heroPosition:hero.position,timing:currentVisibleTiming,
      flightT:G.flyT,duration:G.flyDur,autoOpen:AIR.autoOpen,enabled:festivalOptions.guides,
      reducedMotion:reduceMotion(),lowFx:REC.reduceFx});
  }
  const rigX=G.mode==='menu'?PODX:(hero?.position.x??PODX);
  const perchedBar=world.perchBar?.()??-1;
  for (let index = 0; index < bars.length; index++) {
    const b = bars[index];
    const visible = (G.mode==='playing'||G.mode==='over') && index >= G.active - 1 && index <= G.active + 3;
    b.g.visible = visible; b.support.visible = visible || (G.mode==='playing'&&index===perchedBar); b.anchors.forEach(anchor => { anchor.visible = visible; });
    if (visible) layoutBar(b, dt);
  }
  for (const s of stars) s.m.visible = G.mode === 'playing' && !s.got && Math.abs(s.m.position.x - rigX) < 31;
  for (const r of rings) r.m.visible = G.mode === 'playing' && r.enabled && !r.got && Math.abs(r.m.position.x - rigX) < 31;
  updateConfetti(dt);
  updateFireworks(dt);
  updateWind(dt);
  syncWindHUD();
  updateAudio(G.mode);

  // highlight next catchable bar
  for (let i = 0; i < NBARS; i++) {
    const isNext = G.mode === 'playing' && (G.state === 'swing' || G.state === 'fly') && i === G.active + 1;
    bars[i].bar.material = isNext ? barReadyMat : barMat;
  }

  if (comboTimer > 0) { comboTimer -= dt; if (comboTimer <= 0) ui.combo.style.opacity = '0'; }
  if (gradeTimer > 0) { gradeTimer -= dt; if (gradeTimer <= 0) ui.grade.style.opacity = '0'; }
  if (flashV > 0) { flashV = Math.max(0, flashV - dt * 1.4); ui.flash.style.opacity = String(flashV); }

  supportOcclusion.update(hero,dt,{enabled:G.mode==='playing'});
  const takePhoto=pendingPhoto&&!photoCapture.stats().busy;
  if (renderEnabled || takePhoto){stage.render({forceHighOptics:takePhoto,opticalReason:takePhoto?'photo-capture':'gameplay'});renderedFrames++;if(renderedFrames===1)performance.mark('trapeze-first-game-render');}
  if (takePhoto) { pendingPhoto = false; grabPhotoFrame(); }
}

})();
