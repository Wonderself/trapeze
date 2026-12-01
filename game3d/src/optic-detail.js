// Optical tessellation and projected-globe policy. HIGH is the historical
// portrait geometry; the runtime applies this policy through optic-lod.js.
const freeze=object=>Object.freeze(object);
// Includes the pupil disk's original depth/radius and Float32 construction slack.
// One authored radius shared by initial HIGH, all LOD caches and analytic bounds.
export const OPTICAL_IRIS_RADIUS=.0165;
export const OPTICAL_PUPIL_RADIUS=.0070;
export const OPTICAL_ENVELOPE_RADIUS=Math.max(.025,.0254,.025+.00012,Math.hypot(.02525,OPTICAL_PUPIL_RADIUS))+1e-8;
export const OPTICAL_DETAIL=freeze({
  high:freeze({scleraSegments:32,scleraRows:22,irisSegments:48,irisRows:8,pupilSegments:32,corneaSegments:24,corneaRows:12}),
  medium:freeze({scleraSegments:24,scleraRows:16,irisSegments:24,irisRows:4,pupilSegments:24,corneaSegments:16,corneaRows:8}),
  low:freeze({scleraSegments:12,scleraRows:8,irisSegments:12,irisRows:2,pupilSegments:12,corneaSegments:12,corneaRows:4}),
});
export function opticalDetailProfile(level='high'){
  if(!Object.hasOwn(OPTICAL_DETAIL,level))throw new RangeError('Unknown optical detail: '+level);
  return OPTICAL_DETAIL[level];
}

// Input is the projected analytic GLOBE diameter, not the smaller visible lid
// aperture or pupil. Multiply by a perspective correction before these bands.
// Force HIGH for portraits/close views. The pure policy returns a proposal;
// optic-lod.js owns the bounded geometry cache and controlled swaps.
export function chooseOpticalDetail(diameterPx,previous='high',{forceHigh=false,perspectiveMultiplier=1}={}){
  if(forceHigh||!Number.isFinite(diameterPx)||diameterPx<0||!Number.isFinite(perspectiveMultiplier)||perspectiveMultiplier<1)return 'high';
  const d=diameterPx*perspectiveMultiplier;
  if(previous==='low')return d>=12?'high':d>4?'medium':'low';
  if(previous==='medium')return d>=12?'high':d<3?'low':'medium';
  if(previous==='high')return d<3?'low':d<10?'medium':'high';
  return d<3?'low':d<12?'medium':'high';
}

// Perspective Lipschitz multiplier for the WHOLE optical envelope, in the
// same view-space units as depth. D below still uses the white globe radius.
// Local envelope radius is OPTICAL_ENVELOPE_RADIUS; apply the group's uniform
// world scale. Near-plane/invalid values deliberately request HIGH.
export function opticalPerspectiveMultiplier({depth,envelopeRadius,offAxisRadius=0}){
  if(![depth,envelopeRadius,offAxisRadius].every(Number.isFinite)||!(depth>envelopeRadius)||!(envelopeRadius>0)||!(offAxisRadius>=0))return Infinity;
  const near=depth-envelopeRadius;return depth/near*(1+(offAxisRadius+envelopeRadius)/near);
}
function analyticRelativeBounds(profile){
  const sphereCell=Math.hypot(Math.PI/profile.scleraRows,Math.PI*2/profile.scleraSegments);
  const irisRatio=OPTICAL_IRIS_RADIUS/.025,theta=Math.asin(irisRatio),last=Math.asin(irisRatio*(profile.irisRows-1)/profile.irisRows);
  const irisCell=Math.hypot(theta-last,irisRatio*Math.PI*2/profile.irisSegments);
  const corneaCell=Math.hypot(.62/profile.corneaRows,Math.sin(.62)*Math.PI*2/profile.corneaSegments);
  const cap=(cell,step,segments,rim)=>Math.max(1-Math.cos(cell),1-Math.cos(step/2)*Math.cos(Math.PI/segments)+rim*(1-Math.cos(Math.PI/segments)));
  return{sclera:1-Math.cos(sphereCell),iris:cap(irisCell,theta-last,profile.irisSegments,irisRatio),pupil:(OPTICAL_PUPIL_RADIUS/.025)*(1-Math.cos(Math.PI/profile.pupilSegments)),cornea:(.0254/.025)*cap(corneaCell,.62/profile.corneaRows,profile.corneaSegments,Math.sin(.62))};
}
// Chord/sphere cell bounds plus the HIGH approximation bound compare two
// tessellations of the same analytic surfaces, rather than claiming identical
// low-resolution silhouettes. Add tiny Float32 construction slack explicitly.
export function opticalSilhouetteBoundPx(level,diameterPx,{perspectiveMultiplier=1}={}){
  const p=opticalDetailProfile(level);if(level==='high')return{sclera:0,iris:0,pupil:0,cornea:0,maximum:0};
  const own=analyticRelativeBounds(p),reference=analyticRelativeBounds(OPTICAL_DETAIL.high),result={};
  for(const key of Object.keys(own))result[key]=Math.max(0,diameterPx)/2*(own[key]+reference[key]+1e-6)*perspectiveMultiplier;
  return{...result,maximum:Math.max(...Object.values(result))};
}
