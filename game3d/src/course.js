// The game and all physics tours share this authored coastal programme.
export const COURSE_SEED = 20260718;
export const BARS_PER_WORLD = 24;
export const WORLD_COUNT = 4;
export const BAR_COUNT = BARS_PER_WORLD * WORLD_COUNT;
export const RING_ARC_HEIGHT=4.55;
// Each district has two different twelve-transfer phrases. Distinct rests,
// raised monkey sets and traverses keep the longer route from repeating a loop.
const ENCOUNTER_PHRASES=[
 ['learning','learning','learning','precision','swing','monkey','swing','traverse','traverse','precision','moving','moving','swing','precision','swing','traverse','monkey','swing','precision','traverse','swing','moving','swing','moving'],
 ['learning','swing','precision','swing','monkey','swing','traverse','precision','moving','swing','traverse','moving','precision','swing','monkey','swing','traverse','precision','swing','moving','traverse','swing','moving','precision'],
 ['swing','precision','learning','traverse','swing','monkey','swing','precision','traverse','moving','swing','moving','learning','swing','precision','monkey','swing','traverse','precision','swing','moving','traverse','swing','moving'],
 ['learning','swing','precision','traverse','monkey','swing','precision','swing','traverse','moving','swing','moving','precision','swing','traverse','swing','monkey','swing','precision','moving','traverse','swing','precision','moving'],
];
const RING_HEIGHTS={};
const clamp = (n, lo, hi) => Math.max(lo, Math.min(hi, n));
function random(seed) {
  let value = seed >>> 0;
  return () => { value = (Math.imul(value, 1664525) + 1013904223) >>> 0; return value / 4294967296; };
}
export function encounterAt(index) {
  const local = index % BARS_PER_WORLD, district = Math.floor(index / BARS_PER_WORLD);
  const type = ENCOUNTER_PHRASES[district]?.[local]||'swing';
  return { type, kind: type, index, district, ring: type === 'precision', assisted: type === 'monkey' };
}
// Keep the previous +20..30% authored spacing and add another +18..20%.
// The game, scenery and physical tours share these exact anchor positions.
export const ADDITIONAL_GAP_SCALE_START=1.18, ADDITIONAL_GAP_SCALE_END=1.20;
export const GAP_SCALE_START=1.20*ADDITIONAL_GAP_SCALE_START, GAP_SCALE_END=1.30*ADDITIONAL_GAP_SCALE_END;
export function courseGapScale(receiver){const u=clamp((receiver-1)/(BAR_COUNT-2),0,1);return(1.20+.10*u)*(ADDITIONAL_GAP_SCALE_START+(ADDITIONAL_GAP_SCALE_END-ADDITIONAL_GAP_SCALE_START)*u);}
const gapRandom = random(COURSE_SEED);
const anchorX = [0];
for (let i = 1; i < BAR_COUNT; i++) {
  const world = Math.floor(i / BARS_PER_WORLD), from = encounterAt(i - 1);
  const [lo, hi] = i < 4 ? [4.2, 4.6] : [[4.0, 4.7], [4.1, 4.9], [4.2, 5.0], [4.3, 5.2]][world];
  const gap = (lo + gapRandom() * (hi - lo)) * .85;
  anchorX.push(anchorX[i - 1] + (gap + (from.type === 'traverse' ? .65 : from.type === 'monkey' ? .30 : 0))*courseGapScale(i));
}
export function createCourse(seed = COURSE_SEED,route=null) {
  const rnd = random(seed), bars = [];
  let baseHeight = 6.2;
  for (let i = 0; i < BAR_COUNT; i++) {
    const world = Math.floor(i / BARS_PER_WORLD), local = i % BARS_PER_WORLD, gap = i ? anchorX[i] - anchorX[i - 1] : 0;
    if (i) {
      let rise = (rnd() - .5) * (i < 4 ? .18 : .28) + (6.2 - baseHeight) * .16;
      // Compare the authored gap before its new spacing scale. Otherwise every
      // wider gap would force a descent and flatten the entire coast at5.7m.
      if (gap / courseGapScale(i) > 4.15) rise = -.08 - rnd() * .12;
      baseHeight = clamp(baseHeight + rise, 5.7, 6.65);
    }
    // A monkey's upward set reaches a real elevated receiver; the following
    // traverse then descends in two steps instead of repeating a flat arc.
    const elevation = i>0&&encounterAt(i-1).assisted ? 1.15 : i>1&&encounterAt(i-2).assisted ? .82 : i>2&&encounterAt(i-3).assisted ? .34 : 0;
    const finaleReceiver=i>0&&(local===BARS_PER_WORLD-1||local===0);
    const moving=finaleReceiver||encounterAt(i).type==='moving'||(world===1&&local%6===4&&!encounterAt(i).assisted);
    bars.push({ x: anchorX[i], bx: anchorX[i], py: baseHeight + elevation, w: world,
      mv: moving ? (finaleReceiver ? .60+world*.04 : .12) + rnd()*.08 : 0,
      mvSpd: moving ? (finaleReceiver ? 1.05 : .35) + rnd()*.15 : 0, mvPh: rnd() * Math.PI * 2,
      theta: (i % 2 ? 1 : -1) * (i < BARS_PER_WORLD ? .06 : .11) * rnd(), omega: 0, encounter: encounterAt(i) });
  }
  if(route){
    for(const [key,delta]of Object.entries(route.heightOffsets||{})){const i=Number(key);if(bars[i])bars[i].py+=Number(delta)||0;}
    if(Array.isArray(route.ringLaunches))for(const b of bars)b.encounter.ring=route.ringLaunches.includes(b.encounter.index);
    if(Array.isArray(route.movingTargets))for(const i of route.movingTargets)if(bars[i]){bars[i].mv=Math.max(.35,bars[i].mv)*(route.movingScale||1);bars[i].mvSpd=Math.max(.65,bars[i].mvSpd);}
  }
  for(let i=0;i<bars.length-1;i++)if(bars[i].encounter.ring)bars[i].encounter.ringCenter={x:(bars[i].x+bars[i+1].x)/2+(i===4?.35:0),y:(bars[i].py+bars[i+1].py)/2-3.3-1.3402+(RING_HEIGHTS[i]??RING_ARC_HEIGHT),z:0,radius:i<6?1.60:1.50};
  return bars;
}
