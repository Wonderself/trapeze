// The same pendulum step drives play and interception forecasts. Keeping this
// module free of rendering also lets us verify catches at every display rate.
export const PHYSICS_DT = 1 / 120;

export function stepPendulum(bar, dt, amp, driven = false, gravity = 19, length = 3.3) {
  bar.omega -= gravity / length * Math.sin(bar.theta) * dt;
  const energy = 0.5 * bar.omega ** 2 + gravity / length * (1 - Math.cos(bar.theta));
  const target = gravity / length * (1 - Math.cos(amp));
  const correction = Math.max(0.5, 1 + (target - energy) * 0.02 * (driven ? 1 : 0.4));
  bar.omega *= correction ** (dt * 60);
  bar.theta += bar.omega * dt;
}

export function barPosition(bar, time, length = 3.3, hang = 1.92) {
  const x = bar.mv ? bar.bx + Math.sin(time * bar.mvSpd + bar.mvPh) * bar.mv : bar.x;
  return { x: x + length * Math.sin(bar.theta), y: bar.py - length * Math.cos(bar.theta) - hang };
}

// A small launch assist makes a thumb lift forgiving. It changes launch velocity
// once; there is no homing, endpoint interpolation, or target teleport in flight.
export function planIntercept({ from, velocity, target, time, gravity = 15, early = false, quality = 'good', hang = 1.92 }) {
  const forecast = { ...target };
  let best = null;
  const assist = (early ? 5.0 : 4.2) * (quality === 'ok' ? 0.66 : quality === 'perfect' ? 1.12 : 1);
  for (let step = 1; step <= 156; step++) {
    stepPendulum(forecast, PHYSICS_DT, 0.42);
    const duration = step * PHYSICS_DT;
    if (duration < 0.72) continue;
    const point = barPosition(forecast, time + duration, 3.3, hang);
    const vx = (point.x - from.x) / duration;
    const vy = (point.y - from.y + 0.5 * gravity * duration ** 2) / duration;
    const correction = Math.hypot((vx - velocity.x) * 0.9, (vy - velocity.y) * 0.7);
    if (vx < 1.3 || vx > 11.5 || vy < 1.8 || vy > 11.8 || correction > assist) continue;
    // A clear arch and a short flight feel deliberate; favour the natural launch.
    const apex = vy ** 2 / (2 * gravity);
    if (apex < 0.55) continue;
    const cost = correction + Math.abs(duration - 0.86) * 1.8;
    if (!best || cost < best.cost) best = { duration, vx, vy, gravity, target: point, theta: forecast.theta, omega: forecast.omega, cost };
  }
  return best;
}

export function projectileAt(from, velocity, gravity, seconds) {
  return { x: from.x + velocity.x * seconds, y: from.y + velocity.y * seconds - 0.5 * gravity * seconds ** 2 };
}
