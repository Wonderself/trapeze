import {finishConstruction} from './construction-steps.js';
import * as THREE from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {physicalSurfaceUV} from './cinematic-materials.js';
import {createPalmFronds} from './coastal-palms.js';

const clamp=THREE.MathUtils.clamp;
function seeded(seed){return()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};}
export function coastalLandformHeight({x,z,width,depth,height,seaY=-8.35,seed=1},px,pz){
  const dx=(px-x)/(width*.5),dz=(pz-z)/(depth*.5),angle=Math.atan2(dz,dx),phase=seed*.713;
  const edge=1+.10*Math.sin(angle*3+phase)+.045*Math.sin(angle*7-phase),radius=Math.hypot(dx,dz)/edge;
  if(radius>1)return seaY-.28;
  const ridge=.78+.14*Math.sin(angle*2+phase)+.08*Math.cos(angle*5-phase),rise=Math.pow(Math.max(0,1-radius*radius),1.4);
  return seaY-.28+height*rise*ridge+Math.sin(angle*5+phase)*radius*(1-radius)*height*.08;
}

// A closed, irregular radial shore. The last ring lies below the wave crests;
// the colour bands are actual sand/rock/scrub surfaces, never white foam rings.
export function coastalLandform({x,z,width,depth,height,seaY=-8.35,seed=1,far=false,park=false}){
  const p=[],uv=[],colours=[],indices=[],segments=park?24:far?32:40,rings=park?4:far?5:6;
  const sand=new THREE.Color('#b3ae88'),rock=new THREE.Color('#858d77'),green=new THREE.Color('#566f4e'),shade=new THREE.Color('#415e4d'),tint=new THREE.Color();
  const phase=seed*.713;
  const vertex=(radius,angle)=>{
    const edge=1+.10*Math.sin(angle*3+phase)+.045*Math.sin(angle*7-phase);
    const xx=x+Math.cos(angle)*width*.5*radius*edge,zz=z+Math.sin(angle)*depth*.5*radius*edge;
    const ridge=.78+.14*Math.sin(angle*2+phase)+.08*Math.cos(angle*5-phase);
    const rise=Math.pow(Math.max(0,1-radius*radius),1.4);
    const yy=seaY-.28+height*rise*ridge+Math.sin(angle*5+phase)*radius*(1-radius)*height*.08;
    p.push(xx,yy,zz);uv.push(xx/5,zz/5);
    const vegetation=THREE.MathUtils.smoothstep(yy-seaY,.55,2.6);
    tint.copy(sand).lerp(rock,clamp((yy-seaY)/1.1,0,1)).lerp(green,vegetation);
    tint.lerp(shade,(.5+.5*Math.sin(angle*3+phase))*vegetation*.24);
    colours.push(tint.r,tint.g,tint.b);
  };
  vertex(0,0);
  for(let ring=1;ring<=rings;ring++)for(let a=0;a<segments;a++)vertex(ring/rings,a/segments*Math.PI*2);
  for(let a=0;a<segments;a++)indices.push(0,1+(a+1)%segments,1+a);
  for(let ring=1;ring<rings;ring++)for(let a=0;a<segments;a++){
    const inner=1+(ring-1)*segments+a,next=1+(ring-1)*segments+(a+1)%segments,outer=inner+segments,outerNext=next+segments;
    indices.push(inner,next,outer, next,outerNext,outer);
  }
  const geometry=new THREE.BufferGeometry();geometry.setAttribute('position',new THREE.Float32BufferAttribute(p,3));geometry.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));geometry.setAttribute('color',new THREE.Float32BufferAttribute(colours,3));geometry.setIndex(indices);geometry.computeVertexNormals();geometry.computeBoundingSphere();return geometry;
}

function batches(parent,name){
  const group=new THREE.Group();group.name=name;parent.add(group);
  const parts=new Map(),matrix=new THREE.Matrix4(),q=new THREE.Quaternion(),s=new THREE.Vector3(),v=new THREE.Vector3();
  function add(source,material,position=[0,0,0],scale=[1,1,1],colour=null,rotation=null){
    v.fromArray(position);s.fromArray(scale);if(rotation)q.setFromEuler(rotation);else q.identity();matrix.compose(v,q,s);
    let geometry=source.clone().applyMatrix4(matrix);
    if(geometry.index){const flat=geometry.toNonIndexed();geometry.dispose();geometry=flat;}
    for(const key of Object.keys(geometry.attributes))if(!['position','normal','uv','color'].includes(key))geometry.deleteAttribute(key);
    if(!geometry.attributes.uv)physicalSurfaceUV(geometry,3);
    const count=geometry.attributes.position.count;
    if(colour||!geometry.attributes.color){
      const tint=new THREE.Color(colour||'#ffffff'),values=new Float32Array(count*3);
      for(let i=0;i<count;i++)tint.toArray(values,i*3);
      geometry.setAttribute('color',new THREE.Float32BufferAttribute(values,3));
    }
    if(!parts.has(material))parts.set(material,[]);parts.get(material).push(geometry);
  }
  function* finishSteps(){
    for(const [material,geometries]of parts){
      const geometry=mergeGeometries(geometries,false);
      if(!geometry)throw Error('Landscape geometry layout mismatch');
      geometry.computeBoundingBox();geometry.computeBoundingSphere();
      const mesh=new THREE.Mesh(geometry,material);mesh.receiveShadow=true;mesh.name=`${name}-${material.name}`;group.add(mesh);
      geometries.forEach(geometry=>geometry.dispose());
      yield 'landscape-batch';
    }
    parts.clear();return group;
  }
  const finish=()=>finishConstruction(finishSteps());
  return{add,finish,finishSteps,group};
}

// Static landscape is partitioned into coast-sized chunks so the renderer can
// cull behind-camera terrain without losing the distant, continuous skyline.
// All textures and the wind-driven palm material are shared with the city.
export function createWorldLandscape(...args){return finishConstruction(createWorldLandscapeSteps(...args));}
export function* createWorldLandscapeSteps(parent,segs,{seaY=-8.35,quayY=-7.95,materials={},palmMaterial=null}={}){
  if(!segs?.length||segs.some(s=>!Number.isFinite(s.x0)||!Number.isFinite(s.x1)||s.x1<=s.x0))throw Error('Landscape requires finite coastal extents');
  const group=new THREE.Group();group.name='sculpted-coastal-landscape';parent.add(group);
  const material=(source,name,colour)=>{
    const m=source?.clone()||new THREE.MeshStandardMaterial({roughness:1});m.name=name;m.vertexColors=true;m.color.set(colour||'#ffffff');return m;
  };
  const land=material(materials.stone,'island-rock-scrub');land.roughness=1;
  if(land.normalScale)land.normalScale.multiplyScalar(.48);
  const distant=material(null,'distant-coastal-haze','#8ba39a');
  const plants=material(materials.grass,'coastal-canopy');plants.bumpScale=.025;
  const wood=material(materials.wood,'landscape-timber');
  const white=material(materials.stucco||materials.stone,'lighthouse-plaster');
  const dark=material(materials.metal,'landscape-bronze');
  const lantern=material(null,'lighthouse-lantern','#d9be83');lantern.emissive.set('#e0a664');lantern.emissiveIntensity=.35;lantern.roughness=.28;
  const sphere=new THREE.SphereGeometry(1,8,4),cylinder=new THREE.CylinderGeometry(1,1,1,8),box=new THREE.BoxGeometry(1,1,1);
  const zones=[],palms=[],features=[];let focus=segs[0].x0,time=0;
  function island(batch,settings){const geometry=coastalLandform({...settings,seaY});batch.add(geometry,settings.far?distant:land);geometry.dispose();}
  function tree(batch,x,z,size,base){
    batch.add(cylinder,wood,[x,base+size*.7,z],[size*.065,size*1.4,size*.065],'#776b50');
    for(let i=0;i<3;i++)batch.add(sphere,plants,[x+Math.sin(i*2.4)*size*.30,base+size*(1.2+(i===0?.30:0)),z+Math.cos(i*2.4)*size*.27],[size*.63,size*.37,size*.56],['#64764e','#768354','#526d4e'][i]);
  }
  function palm(batch,x,z,size,base,random){
    const crown=new THREE.Vector3(x+.3,base+size,z);
    batch.add(cylinder,wood,[x+.15,base+size*.5,z],[.12,size,.12],'#8c8060',new THREE.Euler(0,0,-.035));
    if(palmMaterial){const geometry=createPalmFronds(crown,random);palms.push({geometry,zone:batch.group});}
    else for(let n=0;n<7;n++)batch.add(sphere,plants,[x+Math.sin(n*2.4),crown.y,z+Math.cos(n*2.4)],[1.5,.20,.6],'#657d4b',new THREE.Euler(0,n*2.4,.15));
  }
  for(const [index,seg]of segs.entries()){
    const random=seeded(9719+index*127),length=seg.x1-seg.x0,center=(seg.x0+seg.x1)/2;
    const batch=batches(group,`coastal-vista-${index}`),near=batches(group,`coastal-park-${index}`);
    const nearStart=index===0?seg.x0-180:seg.x0,nearLength=seg.x1-nearStart,groves=Math.ceil(nearLength/28);
    // Low dunes and broad seagrape groves bring shape into the formerly bare
    // park behind the buildings, with gaps that preserve their silhouettes.
    for(let n=0;n<groves;n++){
      const x=nearStart+(n+.35)*nearLength/groves,z=-62-random()*15;
      const mound={x,z,width:24+random()*10,depth:17+random()*8,height:1.3+random()*1.2,seed:index*17+n,seaY};
      island(near,{...mound,park:true});
      tree(near,x-3,z-1,2.5+random()*1.1,coastalLandformHeight(mound,x-3,z-1));if(n%2===0)tree(near,x+3,z+2,2.7+random()*1.1,coastalLandformHeight(mound,x+3,z+2));
      yield 'landscape-grove';
    }
    // Separate capes have coves between them; their real ridgelines sit behind
    // the town rather than forming an opaque backdrop wall at the quay.
    island(batch,{x:center-18,z:-221-index%2*16,width:length*.83+35,depth:72,height:13+index*2.2,seed:34+index});
    const cape={x:center+length*.34,z:-179,width:52,depth:32,height:5.5+random()*2.5,seed:81+index,seaY};island(batch,cape);
    for(let n=0;n<3;n++){const x=cape.x+(n-1)*8,z=cape.z+8+(n%2)*3;palm(batch,x,z,7+random()*2,coastalLandformHeight(cape,x,z),random);}
    if(index===0){
      // The front-quarter spawn camera looks towards negative X. Continue the
      // actual shore behind its first launch rather than leave that vista empty.
      island(batch,{x:seg.x0-235,z:-185,width:100,depth:48,height:18,seed:412});
      island(batch,{x:seg.x0-310,z:-260,width:170,depth:66,height:19,seed:413});
    }
    if(index%4===1){
      const x=seg.x0-240,z=-178,mound={x,z,width:26,depth:20,height:12,seed:711,seaY},base=coastalLandformHeight(mound,x,z)+.08;
      island(batch,mound);
      const shaft=new THREE.CylinderGeometry(1.04,1.42,7.6,16);batch.add(shaft,white,[x,base+3.8,z],[1,1,1],'#eee5cd');shaft.dispose();
      const plinth=new THREE.CylinderGeometry(1.7,1.85,.42,16);batch.add(plinth,land,[x,base+.12,z],[1,1,1],'#bab8a3');plinth.dispose();
      for(const y of [base+6.8,base+8.25])batch.add(cylinder,dark,[x,y,z],[1.40,.13,1.40],'#566966');
      for(let n=0;n<8;n++){const a=n*Math.PI/4;batch.add(cylinder,dark,[x+Math.sin(a)*1.2,base+7.55,z+Math.cos(a)*1.2],[.035,1.4,.035],'#526463');}
      batch.add(cylinder,lantern,[x,base+7.55,z],[.74,1.2,.74],'#e2c99c');
      const roof=new THREE.ConeGeometry(1.55,.88,16);batch.add(roof,land,[x,base+8.75,z],[1,1,1],'#9b6f5c');roof.dispose();
      features.push({kind:'lighthouse',position:[x,base+4,z]});
    }
    if(index%4===2){
      const x=seg.x0-195,z=-179,points=[];
      for(let n=0;n<=12;n++){const a=n/12*Math.PI;points.push(new THREE.Vector3(x+Math.cos(a)*9,seaY+8.2+Math.sin(a)*7,z+Math.sin(a*2)*.65));}
      const arch=new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points),24,2.05,7,false);
      const p=arch.attributes.position;for(let i=0;i<p.count;i++)p.setY(i,p.getY(i)+Math.sin(p.getX(i)*1.7+p.getZ(i))*.18);arch.computeVertexNormals();
      batch.add(arch,land,[0,0,0],[1,1,1],'#a5a18a');arch.dispose();
      for(const side of[-1,1])island(batch,{x:x+side*9,z,width:15,depth:22,height:12,seed:99+side});
      features.push({kind:'limestone-arch',position:[x,seaY+13,z]});
    }
    // Small rock groynes and weathered mooring steps give the rear quay a
    // profile at the waterline. They stay well behind the z=0 gameplay lane.
    for(let n=0;n<3;n++){
      const x=nearStart+(n+.5)*nearLength/3;
      for(let k=0;k<5;k++)near.add(sphere,land,[x+(random()-.5)*.5,seaY+.15+random()*.2,-25.3+k*.72],[.65+random()*.35,.35+random()*.25,.65],'#9a9c89');
      for(let step=0;step<3;step++)near.add(box,land,[x+2.8,quayY-.13-step*.16,-24.2+step*.44],[2.2,.24,.62],'#b5b5a1');
    }
    const finished=yield* batch.finishSteps(),nearFinished=yield* near.finishSteps();zones.push({group:finished,near:nearFinished,nearStart,x0:seg.x0,x1:seg.x1,center,palms:null});
    yield 'landscape-zone';
  }
  const horizon=batches(group,'distant-tropical-headlands');
  const first=segs[0].x0-550,last=segs.at(-1).x1+150;
  for(let x=first,index=0;x<last+160;x+=145,index++)island(horizon,{x,z:-343-(index%2)*38,width:235,depth:100,height:24+(index%3)*4,seed:143+index,far:true});
  yield* horizon.finishSteps();
  if(palms.length){
    for(const zone of zones){
      const parts=palms.filter(palm=>palm.zone===zone.group).map(palm=>palm.geometry);
      const geometry=mergeGeometries(parts,false);geometry.computeBoundingSphere();
      const mesh=new THREE.Mesh(geometry,palmMaterial);mesh.name='landscape-wind-palms';zone.group.add(mesh);zone.palms=mesh;parts.forEach(g=>g.dispose());yield 'landscape-palms';
    }
  }
  sphere.dispose();cylinder.dispose();box.dispose();
  const stats={zones:zones.length,meshes:0,triangles:0,networkTextures:0,palms:palms.length,landmarks:features.map(f=>({...f}))};
  group.traverse(object=>{if(object.isMesh){stats.meshes++;stats.triangles+=(object.geometry.index?.count||object.geometry.attributes.position.count)/3;}});
  function setFocus(x){
    if(!Number.isFinite(x))return;focus=x;
    for(const zone of zones){
      const distance=Math.max(zone.x0-x,0,x-zone.x1);
      // Tiny park/shore details and individual fronds disappear only beyond
      // their readable distance. The real capes and landmarks remain visible.
      zone.near.visible=Math.max(zone.nearStart-x,0,x-zone.x1)<125;if(zone.palms)zone.palms.visible=distance<180;
    }
  }
  function update(t,context={}){time=Number.isFinite(t)?t:time;setFocus(context.hero?.x);}
  setFocus(focus);
  return{group,update,setFocus,stats,
    state:()=>({time:+time.toFixed(3),focus:+focus.toFixed(3),vista:zones.findIndex(z=>focus>=z.x0&&focus<=z.x1),features:features.map(f=>({...f})),...stats})};
}
