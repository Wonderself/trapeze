import * as THREE from 'three';
import humanHeads from './data/human-heads.json' with { type: 'json' };
import {applyCharacterSculpt} from './character-sculpt.js';
import {applyFacePigmentation} from './face-pigmentation.js';
import {isAuthoredCartoonHeadProfile,createAuthoredFaceGeometry} from './original-head-geometry.js';

// Anatomical hm08 + young male/female shapes, CC0. Pinned upstream provenance
// lives in docs/HUMAN-ASSETS.md. No avatar service or external runtime request.
export function* createLegacyFaceGeometrySteps({ female = false, cut = -.235, tailorNeck = false } = {}) {
  const source = humanHeads.heads[female ? 'claire' : 'marc'];
  const sourceP=[...source.positions], sourceUV=humanHeads.uv,neckRadius=source.neckRadius||[.080,.064];
  // The rigid head stops in the cervical region. The lower neck/trapezius
  // belongs to the continuous skinned body. The old -.34 cut owned shoulder
  // tissue and squeezed it into a cylinder; keep that opt-in only for exact
  // historical authoring studies, never as the new human construction.
  if(tailorNeck)for(let i=0;i<sourceP.length;i+=3) {
    const y=sourceP[i+1];if(y>=-.205)continue;
    const u=Math.max(0,Math.min(1,(-y-.205)/.095)),blend=u*u*(3-2*u);
    const angle=Math.atan2(sourceP[i],sourceP[i+2]+.065);
    const x=Math.sin(angle)*(neckRadius[0]/.62),z=Math.cos(angle)*(neckRadius[1]/.62)-(.003/.62);
    sourceP[i]+=(x-sourceP[i])*blend;sourceP[i+2]+=(z-sourceP[i+2])*blend;
  }
  const positions=[],uv=[],indices=[],lookup=new Map(),boundary=new Map(),outNormals=[];
  const originalGeometry=new THREE.BufferGeometry();originalGeometry.setAttribute('position',new THREE.Float32BufferAttribute(sourceP,3));originalGeometry.setIndex(humanHeads.index);originalGeometry.computeVertexNormals();
  const sourceN=originalGeometry.attributes.normal;
  const originalGroups=new Map();for(let i=0;i<sourceP.length/3;i++){const key=[0,1,2].map(a=>Math.round(sourceP[i*3+a]*1e6)).join(',');if(!originalGroups.has(key))originalGroups.set(key,[]);originalGroups.get(key).push(i);}
  for(const group of originalGroups.values())if(group.length>1){const n=new THREE.Vector3();for(const i of group)n.add(new THREE.Vector3().fromBufferAttribute(sourceN,i));n.normalize();for(const i of group)sourceN.setXYZ(i,n.x,n.y,n.z);}
  yield 'head-source';
  const original=i=>({key:`v${i}`,p:sourceP.slice(i*3,i*3+3),uv:sourceUV.slice(i*2,i*2+2),n:[sourceN.getX(i),sourceN.getY(i),sourceN.getZ(i)],id:i});
  const crossing=(a,b)=>{
    const t=(cut-a.p[1])/(b.p[1]-a.p[1]);
    return {key:`e${Math.min(a.id,b.id)}:${Math.max(a.id,b.id)}`,p:a.p.map((v,i)=>i===1?cut:v+(b.p[i]-v)*t),uv:a.uv.map((v,i)=>v+(b.uv[i]-v)*t),n:new THREE.Vector3(...a.n).lerp(new THREE.Vector3(...b.n),t).normalize().toArray()};
  };
  const add=vertex=>{
    if(!lookup.has(vertex.key)){
      lookup.set(vertex.key,positions.length/3);positions.push(...vertex.p);uv.push(...vertex.uv);outNormals.push(...vertex.n);
      if(Math.abs(vertex.p[1]-cut)<1e-7)boundary.set(`${Math.round(vertex.p[0]*1e7)},${Math.round(vertex.p[2]*1e7)}`,vertex.p);
    }
    return lookup.get(vertex.key);
  };
  for(let i=0;i<humanHeads.index.length;i+=3){
    const triangle=humanHeads.index.slice(i,i+3).map(original), polygon=[];
    // Exact plane clipping preserves a continuous neck ring. Discarding whole
    // crossing triangles would leave the saw-tooth edge visible in portraits.
    for(let edge=0;edge<3;edge++){
      const a=triangle[(edge+2)%3],b=triangle[edge],insideA=a.p[1]>=cut,insideB=b.p[1]>=cut;
      if(insideA!==insideB)polygon.push(crossing(a,b));if(insideB)polygon.push(b);
    }
    for(let corner=1;corner<polygon.length-1;corner++)indices.push(add(polygon[0]),add(polygon[corner]),add(polygon[corner+1]));
  }
  yield 'head-clip';
  const colors=new Float32Array(positions.length),regions=new Float32Array(positions.length/3*4), mouth=source.landmarks.mouth;
  const gaussian=(value,radius)=>Math.exp(-.5*(value/radius)**2);
  for(let i=0;i<positions.length;i+=3){
    const [x,y,z]=positions.slice(i,i+3);
    const lip=Math.exp(-.5*((x/.049)**2+((y-mouth[1])/.013)**2))*(z>mouth[2]-.021?1:0);
    colors[i]=1;colors[i+1]=1-lip*(female?.12:.09);colors[i+2]=1-lip*.065;
    const front=THREE.MathUtils.smoothstep(z,mouth[2]-.045,mouth[2]-.010);
    const crease=gaussian(x,.043)*gaussian(y-mouth[1]-.0007,.0023)*front;
    let lid=0,orbital=0;
    for(const key of['leftEyeCenter','rightEyeCenter']){
      const eye=source.landmarks[key],dx=(x-eye[0])/.034,dy=(y-eye[1])/.014;
      const ring=gaussian(Math.hypot(dx,dy)-1,.20)*THREE.MathUtils.smoothstep(z,eye[2]+.006,eye[2]+.022);
      lid=Math.max(lid,ring);orbital=Math.max(orbital,gaussian(x-eye[0],.038)*gaussian(y-eye[1]-.010,.022)*THREE.MathUtils.smoothstep(z,.09,.12));
    }
    regions.set([lip,crease,lid,orbital],i/3*4);
  }
  yield 'head-regions';
  const geometry=new THREE.BufferGeometry();
  geometry.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
  geometry.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
  geometry.setAttribute('color',new THREE.BufferAttribute(colors,3));
  geometry.setAttribute('faceRegion',new THREE.BufferAttribute(regions,4));
  geometry.setAttribute('normal',new THREE.Float32BufferAttribute(outNormals,3));
  geometry.setIndex(indices);
  // Smooth the native UV-split seams by position while preserving UV islands.
  const groups=new Map(),normal=geometry.attributes.normal;
  for(let i=0;i<positions.length/3;i++){
    const key=[0,1,2].map(axis=>Math.round(positions[i*3+axis]*1e6)).join(',');
    if(!groups.has(key))groups.set(key,[]);groups.get(key).push(i);
  }
  for(const duplicates of groups.values())if(duplicates.length>1){
    const average=new THREE.Vector3();for(const i of duplicates)average.add(new THREE.Vector3().fromBufferAttribute(normal,i));average.normalize();
    for(const i of duplicates)normal.setXYZ(i,average.x,average.y,average.z);
  }
  const neck=[...boundary.values()],cx=neck.reduce((s,p)=>s+p[0],0)/neck.length,cz=neck.reduce((s,p)=>s+p[2],0)/neck.length;
  neck.sort((a,b)=>Math.atan2(a[0]-cx,a[2]-cz)-Math.atan2(b[0]-cx,b[2]-cz));
  geometry.computeBoundingSphere();geometry.userData.landmarks=structuredClone(source.landmarks);
  geometry.userData.neckProfile={cut,tailorNeck};
  geometry.userData.neckBoundary=neck;
  geometry.userData.neckNormals=neck.map(point=>{const i=positions.findIndex((value,index)=>index%3===0&&Math.abs(value-point[0])<1e-7&&Math.abs(positions[index+1]-point[1])<1e-7&&Math.abs(positions[index+2]-point[2])<1e-7)/3;return i>=0?[normal.getX(i),normal.getY(i),normal.getZ(i)]:[0,0,1];});
  yield 'head-normals';
  // The native eyelids actually close over the eyes. A region blend preserves
  // the surrounding orbital anatomy; there are no separate cartoon lid tubes.
  const blink = geometry.attributes.position.clone();
  for(let i=0;i<blink.count;i++) {
    const x=blink.getX(i),y=blink.getY(i),z=blink.getZ(i);
    for(const key of ['leftEyeCenter','rightEyeCenter']) {
      const eye=source.landmarks[key];
      if(z<eye[2]+.008)continue;
      const distance=Math.hypot((x-eye[0])/.043,(y-eye[1])/.031);
      const u=Math.max(0,Math.min(1,(distance-.43)/.65)),weight=1-u*u*(3-2*u);
      if(weight<=0)continue;
      blink.setY(i,y+(eye[1]+.001-y)*weight);
      blink.setZ(i,z+(Math.max(z,eye[2]+.026)-z)*weight);
    }
  }
  yield 'head-blink';
  const expression=geometry.attributes.position.clone();
  for(let i=0;i<expression.count;i++){
    const x=expression.getX(i),y=expression.getY(i),z=expression.getZ(i),front=THREE.MathUtils.smoothstep(z,.10,.145);
    const corners=gaussian(Math.abs(x)-.042,.016)*gaussian(y-mouth[1],.022)*front;
    const cheek=gaussian(Math.abs(x)-.083,.030)*gaussian(y-mouth[1]-.035,.040)*front;
    expression.setY(i,y+corners*.0030+cheek*.0011);
    expression.setZ(i,z+corners*.0007+cheek*.0006);
  }
  yield 'head-expression';
  // Coordinated adult acting correctives on native anatomy. Orbital tension
  // and mouth corners move together; no painted smile or independent jaw toy.
  const effort=geometry.attributes.position.clone(),relief=geometry.attributes.position.clone();
  for(let i=0;i<effort.count;i++){
    const x=effort.getX(i),y=effort.getY(i),z=effort.getZ(i),front=THREE.MathUtils.smoothstep(z,.095,.145);
    const innerBrow=gaussian(Math.abs(x)-.037,.030)*gaussian(y-.078,.028)*front;
    const outerBrow=gaussian(Math.abs(x)-.086,.038)*gaussian(y-.086,.026)*front;
    const lip=gaussian(x,.050)*gaussian(y-mouth[1],.015)*front;
    const corners=gaussian(Math.abs(x)-.043,.019)*gaussian(y-mouth[1],.028)*front;
    effort.setY(i,y-innerBrow*.0045-outerBrow*.0015+(mouth[1]-y)*lip*.08);
    effort.setZ(i,z+innerBrow*.0015+lip*.0010);
    relief.setY(i,y+corners*.0050-innerBrow*.0008);
    relief.setZ(i,z+corners*.0012);
  }
  yield 'head-effort';yield 'head-relief';
  const morphNormals=attribute=>{
    const shaped=geometry.clone();shaped.setAttribute('position',attribute);shaped.computeVertexNormals();
    const normal=shaped.attributes.normal;
    for(const duplicates of groups.values())if(duplicates.length>1){const n=new THREE.Vector3();for(const i of duplicates)n.add(new THREE.Vector3().fromBufferAttribute(normal,i));n.normalize();for(const i of duplicates)normal.setXYZ(i,n.x,n.y,n.z);}
    const result=normal.clone();shaped.dispose();return result;
  };
  geometry.morphAttributes.position=[blink,expression,effort,relief];
  const blinkNormal=morphNormals(blink);yield 'head-blink-normal';
  const expressionNormal=morphNormals(expression);yield 'head-expression-normal';
  const effortNormal=morphNormals(effort);yield 'head-effort-normal';
  const reliefNormal=morphNormals(relief);yield 'head-relief-normal';
  geometry.morphAttributes.normal=[blinkNormal,expressionNormal,effortNormal,reliefNormal];
  geometry.userData.intentMorphs={effort:2,relief:3};
  geometry.morphTargetsRelative=false;
  originalGeometry.dispose();geometry.userData.provenance='MakeHuman CC0 hm08 anatomical topology';
  return applyFacePigmentation(applyCharacterSculpt(geometry,female?'claire':'marc','head'),female?'claire':'marc');
}

// The active original topology is already authored-final. The immutable native
// constructor remains explicit for CPU reference/export and its sculpt witness.
export function* createFaceGeometrySteps(options={}){
  if(isAuthoredCartoonHeadProfile(options.headProfile)){
    const geometry=createAuthoredFaceGeometry(options.female?'claire':'marc');
    yield 'head-authored-original';return geometry;
  }
  return yield* createLegacyFaceGeometrySteps(options);
}
export function createLegacyFaceGeometry(options){
  const steps=createLegacyFaceGeometrySteps(options);let step;
  do{step=steps.next();}while(!step.done);
  return step.value;
}

export function createFaceGeometry(options){
  const steps=createFaceGeometrySteps(options);let step;
  do{step=steps.next();}while(!step.done);
  return step.value;
}

export function createNeckTransitionGeometry(boundary,scale,headY,boundaryNormals=[]) {
  const positions=[],uv=[],index=[],rows=18,segments=boundary.length;
  const cx=boundary.reduce((s,p)=>s+p[0],0)/segments,cz=boundary.reduce((s,p)=>s+p[2],0)/segments;
  for(let ring=0;ring<=rows;ring++){
    const t=ring/rows,ease=t*t*(3-2*t);
    for(let seg=0;seg<=segments;seg++){
      const point=boundary[seg%segments],angle=Math.atan2(point[0]-cx,point[2]-cz);
      const bottom=[Math.sin(angle)*.080,1.005,Math.cos(angle)*.064-.003];
      const top=[point[0]*scale,headY+point[1]*scale,point[2]*scale];
      positions.push(bottom[0]+(top[0]-bottom[0])*ease,bottom[1]+(top[1]-bottom[1])*t,bottom[2]+(top[2]-bottom[2])*ease);uv.push(seg/segments,t);
      if(ring<rows&&seg<segments){const a=ring*(segments+1)+seg,b=a+segments+1;index.push(a,a+1,b,a+1,b+1,b);}
    }
  }
  const geometry=new THREE.BufferGeometry();geometry.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));geometry.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));geometry.setIndex(index);geometry.computeVertexNormals();
  const normal=geometry.attributes.normal,original=new Float32Array(normal.array);
  const angles=boundary.map(point=>Math.atan2(point[0]-cx,point[2]-cz));
  for(let ring=0;ring<=rows;ring++)for(let seg=0;seg<=segments;seg++){
    const t=ring/rows,angle=angles[seg%segments],average=new THREE.Vector3();let total=0;
    // Smooth by actual angle (not vertex index: the clipped native ring has
    // irregularly spaced UV/triangle crossings). Preserve the surface's slope.
    for(let neighbour=0;neighbour<segments;neighbour++){
      const delta=Math.atan2(Math.sin(angles[neighbour]-angle),Math.cos(angles[neighbour]-angle));
      if(Math.abs(delta)>.32)continue;
      const weight=Math.exp(-.5*((delta/.15)**2)),i=(ring*(segments+1)+neighbour)*3;
      average.addScaledVector(new THREE.Vector3(original[i],original[i+1],original[i+2]),weight);total+=weight;
    }
    average.multiplyScalar(1/Math.max(.001,total)).normalize();
    const u=Math.max(0,Math.min(1,(t-.82)/.18)),nativeBlend=u*u*(3-2*u);
    average.lerp(new THREE.Vector3(...(boundaryNormals[seg%segments]||average.toArray())),nativeBlend).normalize();
    normal.setXYZ(ring*(segments+1)+seg,average.x,average.y,average.z);
  }
  return geometry;
}

// The hair grows from the same anatomical skull surface. A parametric helmet
// would leave gaps at the temples when the two characters have different heads.
export function createScalpGeometry(head) {
  const p=head.attributes.position,n=head.attributes.normal,tri=head.index.array;
  const positions=[],normals=[],uv=[],index=[],lookup=new Map();
  const signed=point=>{
    const phi=Math.atan2(point[0],point[2]+.015),front=Math.cos(phi);
    let hairline=front>=0?-.040+.160*Math.pow(front,1.4):-.040+.080*front;
    hairline+=.012*Math.exp(-(((phi-.38)/.23)**2))-.008*Math.exp(-(((phi+.40)/.52)**2))+.0025*Math.sin(phi*19+.4)+.0013*Math.sin(phi*37-.3);
    if(Math.abs(point[0])>.150)hairline=Math.max(hairline,.020+(Math.abs(point[0])-.150)*2.5);
    return point[1]-hairline;
  };
  const vertex=id=>{const point=[p.getX(id),p.getY(id),p.getZ(id)];return {key:`v${id}`,p:point,n:[n.getX(id),n.getY(id),n.getZ(id)],d:signed(point),id};};
  const crossing=(a,b)=>{const t=a.d/(a.d-b.d);return {key:`e${[a.key,b.key].sort().join(':')}`,p:a.p.map((v,i)=>v+(b.p[i]-v)*t),n:new THREE.Vector3(...a.n).lerp(new THREE.Vector3(...b.n),t).normalize().toArray(),d:0};};
  const midpoint=(a,b)=>{const point=a.p.map((v,i)=>(v+b.p[i])*.5);return {key:`m${[a.key,b.key].sort().join(':')}`,p:point,n:new THREE.Vector3(...a.n).add(new THREE.Vector3(...b.n)).normalize().toArray(),d:signed(point)};};
  const add=v=>{
    if(!lookup.has(v.key)){
      lookup.set(v.key,positions.length/3);
      const phi=Math.atan2(v.p[0],v.p[2]+.015),root=Math.max(0,Math.min(1,v.d/.040));
      // This is the dark root underlayer. The separate projected flowing locks
      // now supply the hairstyle volume, rather than inflating a smooth helmet.
      const thickness=(.004+.003*Math.exp(-(((phi+.60)/.85)**2)))*root*root*(3-2*root);
      positions.push(...v.p.map((coordinate,i)=>coordinate+v.n[i]*thickness));normals.push(...v.n);
      uv.push(phi/(Math.PI*2)+.5,(.262-v.p[1])/.39);
    }
    return lookup.get(v.key);
  };
  const process=(vertices,depth)=>{
    const inside=vertices.filter(v=>v.d>=0).length;if(inside===0)return;
    if(depth>0&&inside<3){const[a,b,c]=vertices,ab=midpoint(a,b),bc=midpoint(b,c),ca=midpoint(c,a);for(const child of[[a,ab,ca],[ab,b,bc],[ca,bc,c],[ab,bc,ca]])process(child,depth-1);return;}
    const polygon=[];
    for(let edge=0;edge<3;edge++){const a=vertices[(edge+2)%3],b=vertices[edge],insideA=a.d>=0,insideB=b.d>=0;if(insideA!==insideB)polygon.push(crossing(a,b));if(insideB)polygon.push(b);}
    for(let corner=1;corner<polygon.length-1;corner++)index.push(add(polygon[0]),add(polygon[corner]),add(polygon[corner+1]));
  };
  for(let i=0;i<tri.length;i+=3)process([vertex(tri[i]),vertex(tri[i+1]),vertex(tri[i+2])],2);
  const geometry=new THREE.BufferGeometry();geometry.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));geometry.setAttribute('normal',new THREE.Float32BufferAttribute(normals,3));geometry.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));geometry.setIndex(index);geometry.computeBoundingSphere();return geometry;
}
