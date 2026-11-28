// A voluntary grip intention, separate from both takeoff assistance and the
// physical hand/bar intersection. No input here ever changes a trajectory.
const EPS = 1e-9;
export function catchWindow(duration, skill = 0) {
  return { openAt: Math.max(skill < 3 ? .12 : .18, duration - (skill < 3 ? .90 : .65)), closeAt: Math.max(.12, duration - .02) };
}
export function createCatchControl() {
  return { flightId: 0, openAt: 0, closeAt: 0, armed: false, attempts: 0, requestedAt: null, armedAt: null, reason: 'attached', catches: 0, lastCatch: null, lastFailure: null };
}
export function beginCatchFlight(control, flightId, duration, skill = 0) {
  Object.assign(control, catchWindow(duration, skill), { flightId, armed: false, attempts: 0, requestedAt: null, armedAt: null, reason: 'waiting', lastFailure: null });
}
export function readCatchControl(control, age, flying = true) {
  const ready = flying && !control.armed && age + EPS >= control.openAt && age <= control.closeAt + EPS;
  const reason = control.reason === 'waiting' ? (ready ? 'available' : age > control.closeAt ? 'too-late' : 'waiting') : control.reason;
  return { ...control, ready, armed: control.armed, age: control.armedAt === null ? 0 : Math.max(0, age - control.armedAt), reason };
}
export function requestCatch(control, age) {
  control.attempts++; control.requestedAt = age;
  if (control.armed) { control.reason = 'already-armed'; return false; }
  if (age + EPS < control.openAt) { control.reason = 'too-early'; return false; }
  if (age > control.closeAt + EPS) { control.reason = 'too-late'; return false; }
  control.armed = true; control.armedAt = age; control.reason = 'armed';
  return true;
}
export function consumeCatch(control, age) {
  if (!control.armed) return null;
  const anticipation = Math.max(0, age - control.armedAt);
  const quality = anticipation <= .30 ? 'perfect' : 'good';
  const result = { flightId: control.flightId, requestedAt: control.armedAt, caughtAt: age, anticipation, quality };
  control.catches++; control.armed = false; control.reason = 'caught'; control.lastCatch = result;
  return result;
}
export function missCatch(control) {
  control.lastFailure = control.armed ? 'missed-contact' : control.attempts ? control.reason : 'no-grab';
  control.armed = false; control.reason = 'missed';
}
