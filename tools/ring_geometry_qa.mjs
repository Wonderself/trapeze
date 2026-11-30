// Native encounter evidence validation; no renderer or application state changes.
import assert from 'node:assert/strict';
export const RING_CLEARANCE_THRESHOLD=.015;
const EPS=1e-8;
function vector(value,label){assert(Array.isArray(value)&&value.length===3&&value.every(Number.isFinite),`${label} must have three finite coordinates`);return value;}
export function checkRing(r){
  assert(r&&typeof r==='object','missing ring event');
  assert(Number.isInteger(r.bar)&&r.bar>=0,'ring event has no authored launch bar');
  assert.equal(r.radius,r.bar<6?1.60:1.50,'the authored ring aperture changed');
  const center=vector(r.center,'ring center'),min=vector(r.bodyBounds?.min,'body bounds min'),max=vector(r.bodyBounds?.max,'body bounds max');
  assert(min.every((v,k)=>v<=max[k]),'ring body bounds are inverted');
  assert.equal(r.measurement,'visible-skinned-vertices');
  assert(Number.isInteger(r.vertices)&&r.vertices>0,'ring measurement scanned no real body vertices');
  const witness=r.witness;
  assert(witness&&typeof witness.mesh==='string','ring has no mesh witness');
  assert(Number.isInteger(witness.vertex)&&witness.vertex>=0&&witness.vertex<r.vertices,'ring witness has no valid source vertex');
  const point=vector(witness.point,'ring extreme vertex');
  assert(point.every((v,k)=>v>=min[k]-EPS&&v<=max[k]+EPS),'ring witness lies outside the measured body');
  // The CPU geometry suite independently proves this extremum against every
  // visible, morphed and skinned source vertex. Empty AABB corners are not body.
  const radial=Math.hypot(point[1]-center[1],point[2]-center[2]),clearance=r.radius-radial;
  assert(Number.isFinite(r.clearance)&&Math.abs(clearance-r.clearance)<EPS,'ring clearance differs from its actual extreme body vertex');
  assert.equal(r.passed,clearance>=RING_CLEARANCE_THRESHOLD,'ring pass must retain the 0.015 clearance threshold');
  assert.equal(r.scoreBefore,r.scoreAfter,'airborne ring points entered the bank before contact');
  if(r.passed)assert.equal(r.pending,150,'a real ring passage did not create its pending reward');
  else assert.equal(r.pending||0,0,'a rejected ring created a pending reward');
  return{id:r.id,bar:r.bar,clearance,passed:r.passed,bounds:r.bodyBounds,center:r.center,radius:r.radius,vertices:r.vertices,witness:r.witness};
}
