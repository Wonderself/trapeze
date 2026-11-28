// The played rail and all physics tours use this one authored generator.
// Heights are continuous: a wider transfer never also asks for an uphill leap.
export const COURSE_SEED = 20260718;
export const BARS_PER_WORLD = 12;
export const WORLD_COUNT = 4;
export const BAR_COUNT = BARS_PER_WORLD * WORLD_COUNT;
const clamp = (n, lo, hi) => Math.max(lo, Math.min(hi, n));
function random(seed) {
  let value = seed >>> 0;
  return () => { value = (Math.imul(value, 1664525) + 1013904223) >>> 0; return value / 4294967296; };
}
const gapRandom = random(COURSE_SEED);
const anchorX = [0];
for (let i = 1; i < BAR_COUNT; i++) {
  const world = Math.floor(i / BARS_PER_WORLD);
  const [lo, hi] = i < 4 ? [4.2, 4.6] : [[4.0, 4.7], [4.1, 4.9], [4.2, 5.0], [4.3, 5.2]][world];
  anchorX.push(anchorX[i - 1] + (lo + gapRandom() * (hi - lo)) * .85);
}
export function createCourse(seed = COURSE_SEED) {
  const rnd = random(seed), bars = [];
  let height = 6.2;
  for (let i = 0; i < BAR_COUNT; i++) {
    const world = Math.floor(i / BARS_PER_WORLD), gap = i ? anchorX[i] - anchorX[i - 1] : 0;
    if (i) {
      let rise = (rnd() - .5) * (i < 4 ? .18 : .28) + (6.2 - height) * .16;
      if (gap > 4.15) rise = -.08 - rnd() * .12;
      height = clamp(height + rise, 5.55, 6.8);
    }
    const moving = world === 1 && i % BARS_PER_WORLD !== 0;
    bars.push({ x: anchorX[i], bx: anchorX[i], py: height, w: world,
      mv: moving ? .12 + rnd() * .08 : 0, mvSpd: moving ? .35 + rnd() * .15 : 0, mvPh: rnd() * Math.PI * 2,
      theta: (i % 2 ? 1 : -1) * (i < 12 ? .06 : .11) * rnd(), omega: 0 });
  }
  return bars;
}
