import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

const lerp = (a, b, u) => a + (b - a) * u;
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const gauss = (x, y, cx, cy, sx, sy) => Math.exp(-0.5 * (((x - cx) / sx) ** 2 + ((y - cy) / sy) ** 2));
function sample(profile, y) {
  let index = 0;
  while (index < profile.length - 2 && y > profile[index + 1][0]) index++;
  const a = profile[index], b = profile[index + 1], before = profile[Math.max(0, index - 1)], after = profile[Math.min(profile.length - 1, index + 2)];
  const u = clamp((y - a[0]) / (b[0] - a[0]), 0, 1), h = b[0] - a[0];
  return [1, 2, 3].map(c => {
    const m0 = (b[c] - before[c]) / (b[0] - before[0]), m1 = (after[c] - a[c]) / (after[0] - a[0]);
    return (2 * u ** 3 - 3 * u * u + 1) * a[c] + (u ** 3 - 2 * u * u + u) * h * m0
      + (-2 * u ** 3 + 3 * u * u) * b[c] + (u ** 3 - u * u) * h * m1;
  });
}
function loft(profile, { rings = 48, segments = 40, relief } = {}) {
  const positions = [], uv = [], indices = [];
  const lo = profile[0][0], hi = profile.at(-1)[0];
  for (let ring = 0; ring <= rings; ring++) {
    const v = ring / rings, y = lerp(lo, hi, v), [rx, rz, cz] = sample(profile, y);
    for (let seg = 0; seg <= segments; seg++) {
      const u = seg / segments, angle = u * Math.PI * 2;
      const x = Math.sin(angle) * Math.max(0.0001, rx), z = Math.cos(angle) * Math.max(0.0001, rz) + cz;
      positions.push(x, y, z + (relief ? relief(x, y, Math.cos(angle)) : 0)); uv.push(u, v);
      if (ring < rings && seg < segments) {
        const a = ring * (segments + 1) + seg, b = a + segments + 1;
        indices.push(a, a + 1, b, a + 1, b + 1, b);
      }
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geometry.setIndex(indices); geometry.computeVertexNormals();
  const n = geometry.attributes.normal;
  for (let ring = 1; ring < rings; ring++) {
    const a = ring * (segments + 1), b = a + segments;
    const avg = new THREE.Vector3().fromBufferAttribute(n, a).add(new THREE.Vector3().fromBufferAttribute(n, b)).normalize();
    n.setXYZ(a, avg.x, avg.y, avg.z); n.setXYZ(b, avg.x, avg.y, avg.z);
  }
  return geometry;
}

export function createTorsoGeometry(female = false) {
  const shoulders = female ? 0.263 : 0.290;
  return loft([
    // The shirt overlaps the waistband with clearance. Extending two nearly
    // identical hip surfaces through each other caused a serrated, flickering hem.
    [0.305, 0.185, 0.135, 0.000], [0.33, 0.181, 0.132, 0.000],
    [0.36, 0.172, 0.126, 0.000], [0.49, 0.173, 0.128, -0.002],
    [0.64, 0.203, 0.147, -0.003], [0.80, 0.247, 0.160, -0.008],
    [0.93, shoulders, 0.144, -0.008], [0.995, female ? .233 : .250, 0.117, -0.004],
    [1.025, female ? .165 : .180, .094, -.002],
    [1.055, 0.082, 0.064, -0.003],
  ], { rings: 64, segments: 48, relief: (x, y, front) => {
    const chest = gauss(x, y, -0.105, 0.80, 0.075, 0.09) + gauss(x, y, 0.105, 0.80, 0.075, 0.09);
    const collar = gauss(x, y, 0, 0.985, 0.08, 0.018);
    let folds=0;
    for(const side of [-1,1]) {
      const band=Math.exp(-.5*(((x-side*.126)/.047)**2));
      folds+=band*(.0024*Math.exp(-.5*(((y-(.424+side*x*.20))/.010)**2))-.0015*Math.exp(-.5*(((y-(.442+side*x*.20))/.013)**2)));
      folds+=band*.0018*Math.exp(-.5*(((y-(.365-side*x*.12))/.011)**2));
    }
    return front > 0 ? (chest * (female ? 0.009 : 0.012) - collar * 0.006) * front ** 3+folds*front**2 : -chest * 0.006 * (-front) ** 3+folds*.65*front**2;
  } });
}
export function createPelvisGeometry() {
  return loft([[0.08, 0.140, 0.108, 0], [0.14, 0.194, 0.139, 0], [0.24, 0.198, 0.145, -0.002], [0.31, 0.172, 0.125, 0], [0.35, 0.160, 0.117, 0]], { rings: 24, segments: 40 });
}
export function createLimbGeometry(kind, length) {
  const profiles = {
    upperArm: [[0, .061, .061], [.12, .077, .073], [.34, .074, .067], [.65, .060, .055], [.92, .049, .047], [1, .047, .044]],
    forearm: [[0, .049, .044], [.18, .061, .053], [.42, .055, .047], [.75, .041, .035], [1, .033, .029]],
    thigh: [[0, .097, .105], [.20, .104, .111], [.44, .094, .099], [.75, .074, .078], [1, .061, .063]],
    calf: [[0, .061, .062], [.24, .073, .076], [.48, .065, .072], [.75, .047, .053], [1, .037, .039]],
  };
  const profile = profiles[kind].map(([y, rx, rz]) => [y * length, rx, rz, kind === 'calf' ? -0.012 * Math.sin(y * Math.PI) : 0]);
  const geometry = loft(profile, { rings: 24, segments: 24 });
  if (kind === 'thigh' || kind === 'calf') geometry.rotateX(Math.PI);
  return geometry;
}

function tube(points, radius, segments = 12, sides = 8, flatten = 1) {
  const curve = new THREE.CatmullRomCurve3(points.map(p => new THREE.Vector3(...p)));
  const geometry = new THREE.TubeGeometry(curve, segments, radius, sides, false);
  const p = geometry.attributes.position;
  for (let ring = 0; ring <= segments; ring++) {
    const t=ring/segments,center = curve.getPointAt(t);
    // Three soft phalange pads and a rounded fingertip, rather than an open
    // constant-diameter pipe. Open and curled states share the same topology.
    const joints=.08*Math.exp(-(((t-.33)/.09)**2))+.055*Math.exp(-(((t-.65)/.08)**2));
    const tip=t>.81?Math.sqrt(Math.max(.001,1-((t-.81)/.19)**2)):1;
    const taper=(1-.30*t+joints)*tip;
    for (let side = 0; side <= sides; side++) {
      const i = ring * (sides + 1) + side;
      p.setXYZ(i,center.x+(p.getX(i)-center.x)*taper,center.y+(p.getY(i)-center.y)*taper,center.z+(p.getZ(i)-center.z)*taper*flatten);
    }
  }
  geometry.computeVertexNormals();
  return geometry;
}
function merge(list) {
  const geometry = mergeGeometries(list.map(g => g.index ? g.toNonIndexed() : g));
  return geometry;
}
function handDigits(side,closed) {
  const xs=[-.031,-.010,.011,.030],lengths=[.060,.081,.075,.057];
  const digits=xs.map((x,index)=>{
    const length=lengths[index],short=.081-length;
    return {radius:index===0||index===3?.0074:.0085,points:closed
      ?[[x,.025,0],[x,.060-short*.35,.015],[x,.057-short*.35,.050-short*.15],[x,.025+short*.10,.065-short*.18],[x,.003+short*.30,.054-short*.25]]
      :[[x,.025,0],[x,.025+length*.35,.003],[x,.025+length*.7,.009],[x,.025+length,.016],[x,.025+length+.002,.015]]};
  });
  digits.push({radius:.011,points:closed
    ?[[-side*.035,-.025,.006],[-side*.061,-.005,.026],[-side*.050,.022,.052],[-side*.025,.031,.057]]
    :[[-side*.034,-.027,.004],[-side*.059,-.016,.012],[-side*.072,.003,.021],[-side*.079,.021,.025]]});
  return digits;
}
function handShape(side, closed) {
  const palm = new THREE.SphereGeometry(1, 20, 14);
  palm.scale(.048, .052, .022); palm.translate(0, -.005, 0);
  const p=palm.attributes.position;
  for(let i=0;i<p.count;i++) {
    const x=p.getX(i),y=p.getY(i),z=p.getZ(i),wrist=clamp((-y-.010)/.045,0,1);
    // Narrow carpal end, flattened metacarpal back, broad thenar/thumb pad.
    const thenar=Math.exp(-.5*(((x+side*.022)/.019)**2+((y+.014)/.032)**2));
    const knuckles=[-.031,-.010,.011,.030].reduce((sum,cx)=>sum+Math.exp(-.5*(((x-cx)/.010)**2+((y-.027)/.013)**2)),0);
    p.setXYZ(i,x*(1-.26*wrist),y,z*(z<0?.80:1)+Math.max(0,z/.022)*thenar*.003-Math.max(0,-z/.022)*knuckles*.0011);
  }
  palm.computeVertexNormals();
  const parts = [palm];
  for(const digit of handDigits(side,closed))parts.push(tube(digit.points,digit.radius,12,8));
  return merge(parts);
}
export function createSleeveGeometry() {
  // Follows the first 17cm of the full upper-arm contour. Rescaling a whole
  // biceps to a short sleeve would pinch the cuff and expose a skin bulge.
  return loft([[-.038,.015,.018,0],[-.020,.047,.044,0],[0,.064,.064,0],[.055,.077,.074,0],[.125,.076,.071,0],[.170,.074,.068,0]],{
    rings:24,segments:32,
    relief:(x,y,front)=>.0014*Math.exp(-.5*(((y-(.137+x*.35))/.009)**2))*Math.max(0,front)**2,
  });
}
export function createHandGeometry(side = 1) {
  const open = handShape(side, false), closed = handShape(side, true);
  open.morphAttributes.position = [closed.attributes.position];
  open.morphAttributes.normal = [closed.attributes.normal];
  open.morphTargetsRelative = false;
  return open;
}

function nailShape(side,closed) {
  const positions=[],uv=[],indices=[],rows=4,cols=6;
  for(const digit of handDigits(side,closed)) {
    const curve=new THREE.CatmullRomCurve3(digit.points.map(p=>new THREE.Vector3(...p)));
    let tangent=curve.getTangentAt(0),dorsal=new THREE.Vector3(0,0,-1);dorsal.addScaledVector(tangent,-dorsal.dot(tangent)).normalize();
    const frames=[dorsal.clone()];
    for(let step=1;step<=80;step++){
      const next=curve.getTangentAt(step/80),rotation=new THREE.Quaternion().setFromUnitVectors(tangent,next);
      dorsal.applyQuaternion(rotation).addScaledVector(next,-dorsal.dot(next)).normalize();frames.push(dorsal.clone());tangent=next;
    }
    const start=positions.length/3;
    for(let row=0;row<=rows;row++){
      const v=row/rows,t=.73+v*.20,center=curve.getPointAt(t),direction=curve.getTangentAt(t),normal=frames[Math.round(t*80)],across=new THREE.Vector3().crossVectors(direction,normal).normalize();
      const tip=t>.81?Math.sqrt(Math.max(.001,1-((t-.81)/.19)**2)):1,skinRadius=digit.radius*(1-.30*t)*tip;
      const width=skinRadius*.76*(.76+.24*Math.sin(v*Math.PI));
      for(let col=0;col<=cols;col++){
        const u=col/cols,s=u*2-1,p=center.clone().addScaledVector(normal,skinRadius+.00015+.00045*(1-s*s)).addScaledVector(across,s*width);
        positions.push(p.x,p.y,p.z);uv.push(u,v);
        if(row<rows&&col<cols){const a=start+row*(cols+1)+col,b=a+cols+1;indices.push(a,a+1,b,a+1,b+1,b);}
      }
    }
  }
  const geometry=new THREE.BufferGeometry();geometry.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));geometry.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));geometry.setIndex(indices);geometry.computeVertexNormals();return geometry;
}

// Five subtle keratin surfaces share one draw call and the skin's exact curl
// topology. They remain attached to the distal phalanges through the grip.
export function createHandNailsGeometry(side=1) {
  const open=nailShape(side,false),closed=nailShape(side,true);open.morphAttributes.position=[closed.attributes.position];open.morphAttributes.normal=[closed.attributes.normal];open.morphTargetsRelative=false;closed.dispose();return open;
}

export function createHairCapGeometry() {
  const positions = [], uv = [], indices = [], rows = 30, segments = 72;
  for (let ring = 0; ring <= rows; ring++) for (let seg = 0; seg <= segments; seg++) {
    const u = seg / segments, phi = u * Math.PI * 2, front = Math.max(0, Math.cos(phi));
    const wrapped=Math.atan2(Math.sin(phi),Math.cos(phi));
    const parting=.14*Math.exp(-(((wrapped-.38)/.20)**2));
    const sweptFringe=.12*Math.exp(-(((wrapped+.40)/.56)**2));
    const brokenEdge=front*(.011*Math.sin(wrapped*7+.5)+.006*Math.sin(wrapped*11-.8));
    const end = 1.88 - .78 * front + .25 * Math.max(0, -Math.cos(phi)) - parting + sweptFringe + brokenEdge;
    const theta = .005 + ring / rows * end;
    const part = Math.exp(-(((phi-.38)/.065)**2)) * Math.sin(theta) * .0035;
    const swept = .009 * Math.exp(-(((phi+1.0)/.85)**2)) * Math.sin(theta*1.4);
    const groove = .0008 * Math.sin(phi * 52 + theta * 6) * Math.sin(theta) - part + swept;
    const x = (.148 + groove) * Math.sin(theta) * Math.sin(phi);
    const y = .195 * Math.cos(theta), z = (.160 + groove) * Math.sin(theta) * Math.cos(phi);
    positions.push(x, y, z); uv.push(u, ring / rows);
    if (ring < rows && seg < segments) {
      const a = ring * (segments + 1) + seg, b = a + segments + 1;
      indices.push(a, b, a + 1, a + 1, b, b + 1);
    }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(indices); g.computeVertexNormals(); return g;
}
export function createNeckGeometry() {
  return loft([[.965,.180,.085,0],[1.010,.099,.073,-.005],[1.055,.066,.059,-.007],[1.115,.063,.057,-.003],[1.170,.073,.065,0]],{rings:32,segments:40});
}
export function createHairCurtainGeometry() {
  return loft([[-.485,.075,.010,0],[-.465,.124,.032,-.012],[-.380,.144,.043,-.025],[-.210,.151,.055,-.030],[-.050,.131,.055,-.018],[.045,.108,.041,0]],{rings:40,segments:48,relief:(x,y,front)=>.0025*Math.sin(x*190+y*4)*Math.abs(front)});
}
export function createHairLockGeometry(points, width = .025, depth = .006) {
  const curve = new THREE.CatmullRomCurve3(points.map(p => new THREE.Vector3(...p)));
  const segments = 24, sides = 8, frames = curve.computeFrenetFrames(segments, false);
  const positions = [], uv = [], indices = [];
  for (let ring = 0; ring <= segments; ring++) {
    const t = ring / segments, center = curve.getPointAt(t);
    const taper = Math.max(.05, Math.sin(Math.PI * (.20 + t * .78)));
    for (let side = 0; side <= sides; side++) {
      const a = side / sides * Math.PI * 2;
      const vertex = center.clone().addScaledVector(frames.normals[ring], Math.cos(a) * width * taper).addScaledVector(frames.binormals[ring], Math.sin(a) * depth * taper);
      positions.push(vertex.x, vertex.y, vertex.z); uv.push(side / sides, t);
      if (ring < segments && side < sides) { const i = ring * (sides + 1) + side, j = i + sides + 1; indices.push(i, i + 1, j, i + 1, j + 1, j); }
    }
  }
  const geometry = new THREE.BufferGeometry(); geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3)); geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); geometry.setIndex(indices); geometry.computeVertexNormals(); return geometry;
}
