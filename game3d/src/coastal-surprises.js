import * as THREE from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {sfx} from './audio.js';

// A finite cast, with authored little scenes rather than a particle emitter.
// All coordinates are in the world: the clear z=0 acrobatic lane is never used.
const TAU=Math.PI*2, UP=new THREE.Vector3(0,1,0);
const smooth=(a,b,x)=>THREE.MathUtils.smoothstep(x,a,b);
const mod=(x,n)=>((x%n)+n)%n;
const turn=(a,b,t)=>a+Math.atan2(Math.sin(b-a),Math.cos(b-a))*t;

function colouredGeometry(parts){
  const geometries=parts.map(([geometry,colour,position=[0,0,0],scale=[1,1,1],rotation=[0,0,0]])=>{
    let g=geometry.clone();if(g.index){const flat=g.toNonIndexed();g.dispose();g=flat;}
    g.applyMatrix4(new THREE.Matrix4().compose(new THREE.Vector3(...position),new THREE.Quaternion().setFromEuler(new THREE.Euler(...rotation)),new THREE.Vector3(...scale)));
    for(const name of Object.keys(g.attributes))if(!['position','normal'].includes(name))g.deleteAttribute(name);
    const c=new THREE.Color(colour),colours=new Float32Array(g.attributes.position.count*3);
    for(let i=0;i<colours.length;i+=3){colours[i]=c.r;colours[i+1]=c.g;colours[i+2]=c.b;}
    g.setAttribute('color',new THREE.BufferAttribute(colours,3));return g;
  });
  const merged=mergeGeometries(geometries,false);geometries.forEach(g=>g.dispose());return merged;
}

function wingGeometry(outer=false,parrot=false){
  const positions=[],colours=[],indices=[];
  const white=new THREE.Color(parrot?'#459c78':'#e8e2cf'),tip=new THREE.Color(parrot?'#2e7292':'#3c4a4d');
  for(let i=0;i<=8;i++){
    const f=i/8,x=outer?f*.66:f*.65;
    const sweep=outer?-.15-f*.23:-f*f*.15;
    const chord=outer?.29*(1-f*.84):.34*(1-f*.24);
    // Separately tapered primary feathers make a readable fan at phone size.
    const feather=outer&&i>3?(i%2?-.07:.035):0;
    positions.push(x,Math.sin(f*Math.PI)*.045,sweep+chord*.42,x,0,sweep-chord*.58+feather);
    const c=outer?tip:white;colours.push(c.r,c.g,c.b,c.r,c.g,c.b);
    if(i){const k=i*2;indices.push(k-2,k,k-1,k-1,k,k+1);}
  }
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));g.setAttribute('color',new THREE.Float32BufferAttribute(colours,3));g.setIndex(indices);g.computeVertexNormals();return g;
}

function birdRig(kind,material,geometries){
  const group=new THREE.Group(),sphere=geometries.sphere,cone=geometries.cone;group.rotation.order='YXZ';
  const pelican=kind==='pelican',cream=pelican?'#e9e0c7':'#399b75';
  const parts=[
    [sphere,cream,[0,.08,0],pelican?[.26,.30,.52]:[.16,.24,.25]],
    [sphere,pelican?'#ddd3af':'#66b989',[0,.35,.25],pelican?[.13,.25,.13]:[.13,.18,.12]],
    [sphere,pelican?'#eee6ce':'#54a477',[0,.58,.34],pelican?[.16,.17,.19]:[.14,.15,.15]],
    [cone,pelican?'#d59d55':'#e1c37c',[0,pelican?.55:.58,pelican?.72:.51],pelican?[.065,.54,.075]:[.065,.17,.08],[Math.PI/2,0,0]],
    [sphere,pelican?'#c7a06a':'#d7bc74',[0,pelican?.49:.52,pelican?.59:.47],pelican?[.075,.08,.29]:[.065,.07,.06]],
    [cone,pelican?'#5e625b':'#22778b',[0,-.01,-.49],pelican?[.14,.34,.11]:[.10,.52,.06],[-Math.PI/2,0,0]],
  ];
  for(const sign of[-1,1]){
    parts.push([sphere,'#b7a26b',[sign*.14,.62,.42],[.047,.045,.03]]);
    parts.push([sphere,'#152b2c',[sign*.168,.62,.432],[.023,.024,.022]]);
  }
  if(!pelican){
    parts.push([sphere,'#e1d5a4',[0,.45,.39],[.09,.11,.10]]);
    parts.push([sphere,'#d48a62',[0,.20,.18],[.135,.17,.16]]);
    parts.push([cone,'#bd9c60',[0,.53,.555],[.047,.10,.045],[0,0,Math.PI]]);
  }
  const body=new THREE.Mesh(colouredGeometry(parts),material);body.castShadow=false;group.add(body);
  const legs=new THREE.Group();legs.add(new THREE.Mesh(colouredGeometry([-1,1].flatMap(sign=>[
    [geometries.box,pelican?'#786b4b':'#5b6856',[sign*.105,-.26,.02],[.045,.22,.045]],
    [sphere,pelican?'#786b4b':'#5b6856',[sign*.105,-.36,.09],[.10,.035,.13]],
  ])),material));group.add(legs);
  const wings=[];
  for(const sign of[-1,1]){
    const shoulder=new THREE.Group();shoulder.position.set(sign*.15,.18,0);shoulder.scale.x=sign;
    const inner=new THREE.Mesh(pelican?geometries.wing:geometries.parrotWing,material);shoulder.add(inner);
    const elbow=new THREE.Group();elbow.position.set(.65,0,-.15);shoulder.add(elbow);
    elbow.add(new THREE.Mesh(pelican?geometries.outer:geometries.parrotOuter,material));group.add(shoulder);wings.push({shoulder,elbow,sign});
  }
  let fish=null;
  if(pelican){fish=new THREE.Mesh(geometries.fish,material);fish.position.set(0,.45,.89);fish.rotation.set(0,Math.PI/2,.32);fish.scale.setScalar(.65);group.add(fish);}
  return{group,wings,body,legs,fish,kind};
}

function poseBird(bird,t,flight,bank=0,landing=0){
  const beat=Math.sin(t*7.4),upstroke=Math.max(0,-beat);
  const flap=(.12+beat*.55)*flight;
  for(const {shoulder,elbow,sign} of bird.wings){
    // A downstroke opens the whole wing; the elbow folds on the recovery.
    shoulder.rotation.z=flap*sign;
    shoulder.rotation.y=sign*THREE.MathUtils.lerp(1.08,-.07,flight);
    shoulder.rotation.x=(1-flight)*.40;
    shoulder.scale.y=THREE.MathUtils.lerp(.70,1,flight);
    elbow.rotation.y=(1-flight)*1.03+upstroke*.46*flight;
    elbow.rotation.z=upstroke*.18;
  }
  bird.group.rotation.z=bank;
  bird.body.rotation.x=landing*.18;
  bird.legs.rotation.x=flight*.95;
  bird.legs.scale.y=.65+.35*(1-flight);
  if(bird.fish){bird.fish.rotation.z=.32+Math.sin(t*4.3)*.11;bird.fish.visible=flight>.2;}
}

export function createCoastalSurprises(parent,segs,seaY){
  const group=new THREE.Group();group.name='coastal-authored-surprises';parent.add(group);
  const sphere=new THREE.SphereGeometry(1,10,7),box=new THREE.BoxGeometry(1,1,1),cone=new THREE.ConeGeometry(1,1,10);
  const material=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.79,side:THREE.DoubleSide});
  const fishGeometry=colouredGeometry([
    [sphere,'#a6c8ca',[0,0,0],[.10,.12,.36]],
    [cone,'#527d8d',[0,0,-.37],[.18,.22,.045],[-Math.PI/2,0,0]],
    [cone,'#81a9ac',[0,.13,-.03],[.07,.17,.13]],
    ...[-1,1].map(s=>[sphere,'#192e39',[s*.075,.035,.22],[.025,.025,.025]]),
  ]);
  const geometries={sphere,box,cone,fish:fishGeometry,wing:wingGeometry(),outer:wingGeometry(true),parrotWing:wingGeometry(false,true),parrotOuter:wingGeometry(true,true)};
  const pelicans=[0,2].map((district,i)=>{
    const rig=birdRig('pelican',material,geometries);group.add(rig.group);
    const x=segs[district].x0+11;
    const z=-10-i*2,perch=new THREE.Vector3(x,seaY+1.485,z);
    const route=new THREE.CatmullRomCurve3([perch,new THREE.Vector3(x+6,seaY+4.8,z-4),new THREE.Vector3(x+17,seaY+8.2,z-13),new THREE.Vector3(x+3,seaY+9,z-25),new THREE.Vector3(x-17,seaY+6.5,z-12),new THREE.Vector3(x-6,seaY+3.3,z-3),perch],false,'catmullrom',.35);
    return{...rig,x,z,phase:i*11,district,route,perch,lastPhase:''};
  });
  const parrot=birdRig('parrot',material,geometries);parrot.group.scale.setScalar(.63);group.add(parrot.group);

  // Real bollards give the pelicans a destination and a grounded foot contact.
  const perchParts=[];
  for(const bird of pelicans){
    perchParts.push([new THREE.CylinderGeometry(.18,.22,1.05,10),'#768d87',[bird.x,seaY+.49,bird.z]]);
    perchParts.push([new THREE.CylinderGeometry(.30,.30,.10,10),'#b5b6a3',[bird.x,seaY+1.04,bird.z]]);
    perchParts.push([new THREE.TorusGeometry(.20,.035,5,12),'#c0a67e',[bird.x,seaY+.79,bird.z],[1,1,1],[Math.PI/2,0,0]]);
  }
  group.add(new THREE.Mesh(colouredGeometry(perchParts),material));perchParts.forEach(([g])=>g.dispose());

  const fishCount=15,fish=new THREE.InstancedMesh(fishGeometry,material,fishCount);fish.frustumCulled=false;group.add(fish);
  const rippleGeometry=new THREE.TorusGeometry(1,.022,4,28);rippleGeometry.rotateX(Math.PI/2);
  const ripples=new THREE.InstancedMesh(rippleGeometry,new THREE.MeshBasicMaterial({color:'#d2eee3',transparent:true,opacity:.62,depthWrite:false}),6);ripples.frustumCulled=false;group.add(ripples);
  const shadowPixels=new Uint8Array(32*32*4);
  for(let y=0;y<32;y++)for(let x=0;x<32;x++){const i=(y*32+x)*4,d=Math.hypot((x-15.5)/16,(y-15.5)/16);shadowPixels.set([255,255,255,Math.round(Math.max(0,1-d)**2*150)],i);}
  const shadowMap=new THREE.DataTexture(shadowPixels,32,32,THREE.RGBAFormat);shadowMap.magFilter=shadowMap.minFilter=THREE.LinearFilter;shadowMap.needsUpdate=true;
  const contactGeometry=new THREE.PlaneGeometry(1,1);contactGeometry.rotateX(-Math.PI/2);
  const contacts=new THREE.InstancedMesh(contactGeometry,new THREE.MeshBasicMaterial({color:'#143e41',map:shadowMap,transparent:true,opacity:.5,depthWrite:false}),4);contacts.frustumCulled=false;group.add(contacts);

  const duck=new THREE.Group();group.add(duck);
  const duckParts=[
    [new THREE.TorusGeometry(.70,.25,8,20),'#e7b34f',[0,.22,0],[1,1,.82],[Math.PI/2,0,0]],
    [sphere,'#efc45f',[0,.52,.62],[.30,.51,.28]],
    [sphere,'#f4ce6b',[0,.94,.67],[.34,.32,.34]],
    [box,'#d77c43',[0,.88,.99],[.39,.12,.24]],
    [cone,'#efc45f',[0,.40,-.74],[.21,.48,.11],[-.55,0,0]],
    ...[-1,1].map(s=>[sphere,'#223748',[s*.30,1.00,.78],[.055,.075,.055]]),
  ];
  duck.add(new THREE.Mesh(colouredGeometry(duckParts),material));duckParts[0][0].dispose();
  const duckX=segs[1].x0+12;

  const crab=new THREE.Group();group.add(crab);
  const crabBody=new THREE.Mesh(colouredGeometry([
    [sphere,'#cf7853',[0,.34,0],[.25,.12,.17]],
    [sphere,'#e29c69',[0,.39,.03],[.18,.07,.13]],
    ...[-1,1].flatMap(s=>[[box,'#bd7357',[s*.10,.48,.11],[.025,.16,.025]],[sphere,'#22383a',[s*.10,.57,.11],[.037,.045,.035]]]),
    [sphere,'#a9d2c1',[0,.12,0],[.88,.065,.34]],
    [box,'#eee1bd',[0,.19,0],[.75,.012,.06]],
  ]),material);crab.add(crabBody);
  const claws=[];
  for(const sign of[-1,1]){
    const claw=new THREE.Group();claw.position.set(sign*.27,.35,.03);
    claw.add(new THREE.Mesh(colouredGeometry([[sphere,'#b7614e',[sign*.12,0,.04],[.17,.07,.075]],[sphere,'#d77b52',[sign*.25,.07,.12],[.13,.14,.08]],[cone,'#f1b286',[sign*.19,.22,.12],[.055,.16,.045],[0,0,sign*.35]],[cone,'#f1b286',[sign*.31,.21,.12],[.055,.15,.045],[0,0,-sign*.30]]]),material));
    crab.add(claw);claws.push({claw,sign});
  }
  const crabLegs=new THREE.InstancedMesh(new THREE.CapsuleGeometry(.025,.26,2,5),new THREE.MeshStandardMaterial({color:'#a65d4c',roughness:.82}),6);crab.add(crabLegs);

  // Two small passengers travel with the real pooled launches, never separate
  // billboard boats. One returns a wave when the player passes the harbour.
  const passengers=new THREE.InstancedMesh(colouredGeometry([
    [sphere,'#d8ac88',[0,1.20,0],[.13,.16,.12]],
    [sphere,'#624b38',[0,1.30,-.025],[.14,.085,.13]],
    [box,'#d6d9ca',[0,.85,0],[.34,.46,.24]],
    [box,'#476d7d',[0,.53,0],[.30,.18,.24]],
    [box,'#476d7d',[-.09,.27,0],[.12,.44,.15]],
    [box,'#476d7d',[.09,.27,0],[.12,.44,.15]],
    ...[-1,1].map(s=>[box,'#243e48',[s*.09,.035,.035],[.13,.07,.22]]),
  ]),material,2);passengers.frustumCulled=false;group.add(passengers);
  const passengerArms=new THREE.InstancedMesh(new THREE.CapsuleGeometry(.045,.25,2,7),new THREE.MeshStandardMaterial({color:'#cba07e',roughness:.80}),8);passengerArms.frustumCulled=false;group.add(passengerArms);
  const dummy=new THREE.Object3D(),vA=new THREE.Vector3(),vB=new THREE.Vector3(),tangent=new THREE.Vector3(),localMatrix=new THREE.Matrix4();dummy.rotation.order='YXZ';
  const activeEvents=[];let lastTime=0,focus=segs[0].x0,lastContext={},parrotPerch=null,parrotStart=-Infinity,parrotPhase='',waterScatter=0,crabGreeting=0;
  const segment=(mesh,index,a,b,radius=1)=>{
    dummy.position.copy(a).add(b).multiplyScalar(.5);vB.copy(b).sub(a);const length=vB.length();
    dummy.quaternion.setFromUnitVectors(UP,vB.normalize());dummy.scale.set(radius,length/.34,radius);dummy.updateMatrix();mesh.setMatrixAt(index,dummy.matrix);
  };

  function update(t,context={},boats=[]){
    const dt=Math.min(.05,Math.max(0,t-lastTime));lastTime=t;lastContext=context;focus=Number.isFinite(context.hero?.x)?context.hero.x:segs[0].x0+8;activeEvents.length=0;
    const watery=context.mode==='playing'&&['water','fumble'].includes(context.phase);
    waterScatter+=((watery?1:0)-waterScatter)*(1-Math.exp(-dt*4));
    for(const [birdIndex,bird] of pelicans.entries()){
      const age=mod(t+bird.phase,31);
      // A long glide, a flare with feet down, a quiet look, then a committed
      // downstroke take-off. Smoothstep gives zero speed at the perch.
      let flight=1,landing=0;
      const perched=age>=5&&age<13,flightAge=age>=13?age-13:age+18;
      const u=smooth(0,1,flightAge/23);
      if(perched){bird.group.position.copy(bird.perch);flight=0;landing=1;tangent.set(.2+Math.sin(t*.38)*.08,0,1);}
      else {bird.route.getPoint(u,bird.group.position);bird.route.getTangent(u,tangent);flight=smooth(0,.8,flightAge)*(1-smooth(21.8,23,flightAge));landing=smooth(21,23,flightAge);}
      const watch=Math.atan2(.2+Math.sin(t*.38)*.08,1),heading=Math.atan2(tangent.x,tangent.z);
      bird.group.rotation.y=age<5?turn(heading,watch,smooth(3.8,5,age)):age<13?watch:age<14.2?turn(watch,heading,smooth(13,14.2,age)):heading;
      poseBird(bird,t+bird.phase,flight,Math.sin(u*TAU)*.16*flight,landing);
      bird.group.rotation.x=-Math.atan2(tangent.y,Math.hypot(tangent.x,tangent.z))*.45*flight;
      if(bird.fish){bird.fish.visible=true;bird.fish.scale.setScalar(.65);}
      bird.group.visible=Math.abs(bird.group.position.x-focus)<48;
      const phase=age<5?'landing':age<13?'perched':age<17?'takeoff':'gliding';
      if(bird.group.visible){activeEvents.push({kind:'pelican-fish',phase,position:bird.group.position.toArray()});if(phase==='perched'&&bird.lastPhase!=='perched'&&context.mode==='playing'&&Math.abs(bird.x-focus)<20)sfx.bird?.();}bird.lastPhase=phase;
      dummy.position.set(bird.x,seaY+1.095,bird.z);dummy.rotation.set(0,0,0);dummy.scale.setScalar(bird.group.visible?(1-flight)*.48:0);dummy.updateMatrix();contacts.setMatrixAt(birdIndex,dummy.matrix);
    }

    // The colourful visitor picks only a support that is safely behind play.
    const safeIndex=Math.max(0,(context.active||0)-2),bar=context.bars?.[safeIndex];
    if(context.mode==='playing'&&(context.active||0)>=3&&bar){
      if(!parrotPerch||t-parrotStart>=23){parrotPerch={x:bar.x,y:bar.py+.435,z:-2.75,bar:safeIndex};parrotStart=t;}
      const support=context.bars?.[parrotPerch.bar];if(support){parrotPerch.x=support.x;parrotPerch.y=support.py+.435;}
      const age=t-parrotStart,flight=age<4?1-smooth(2.8,4,age):age<14?0:smooth(14,15,age);
      const arrival=1-smooth(0,4,age),departure=smooth(14,20,age);
      parrot.group.position.set(parrotPerch.x+arrival*7-departure*10,parrotPerch.y+arrival*3+departure*4,parrotPerch.z-arrival*8-departure*5);
      parrot.group.rotation.y=turn(Math.atan2(-7,8),Math.atan2(-10,-5),smooth(13,14.5,age));poseBird(parrot,t+2,flight,Math.sin(t*.7)*.11*flight,1-flight);
      parrot.group.visible=Math.abs(parrot.group.position.x-focus)<21&&age<20;
      const phase=flight<.1?'perched':age<4?'landing':'takeoff';
      if(parrot.group.visible){activeEvents.push({kind:'parrot',phase,bar:parrotPerch.bar,position:parrot.group.position.toArray()});if(phase==='perched'&&parrotPhase!=='perched'&&context.mode==='playing')sfx.bird?.();}parrotPhase=phase;
    }else {parrot.group.visible=false;parrotPerch=null;parrotPhase='';}

    for(let i=0;i<fishCount;i++){
      const school=i<6?0:1,rank=i%6,center=segs[school*2].x0+13,schoolPhase=t*.38+school-rank*.12;
      const scatter=waterScatter*Math.max(0,1-Math.abs(center-focus)/20);
      let x=center+Math.sin(schoolPhase)*5+scatter*(center>focus?1:-1)*3,y=seaY-.08+Math.sin(t*.9+i)*.08-scatter*.12,z=-9-school*3+Math.cos(schoolPhase)*1.4+(rank%2?-.12:.12)-scatter*2;
      let pitch=0,heading=Math.atan2(Math.cos(schoolPhase)*1.9,-Math.sin(schoolPhase)*.532);
      if(i>=12){const leap=mod(t+i*3.8,17),f=leap/1.10;x=segs[(i-12)%4].x0+17+f*3;z=-11-(i-12)*2;
        heading=Math.PI/2;if(f<=1){y=seaY+4*1.45*f*(1-f);pitch=-Math.atan2(4*1.45*(1-2*f),3);activeEvents.push({kind:'leaping-fish',position:[x,y,z]});}else y=seaY-.6;
      }
      dummy.position.set(x,y,z);dummy.rotation.set(pitch,heading+Math.sin(t*8+i)*.065,Math.sin(t*8+i)*.025);dummy.scale.setScalar(Math.abs(x-focus)<40?.65:0);dummy.updateMatrix();fish.setMatrixAt(i,dummy.matrix);
    }fish.instanceMatrix.needsUpdate=true;
    for(let i=0;i<6;i++){
      const jump=Math.floor(i/2),age=mod(t+(jump+12)*3.8-(i%2?1.10:0),17),size=.10+age*.75;
      dummy.position.set(segs[jump].x0+17+(i%2?3:0),seaY+.04,-11-jump*2);dummy.rotation.set(0,0,0);dummy.scale.setScalar(age<1.7?size:0);dummy.updateMatrix();ripples.setMatrixAt(i,dummy.matrix);
    }ripples.instanceMatrix.needsUpdate=true;

    duck.position.set(duckX+Math.sin(t*.19)*1.2,seaY+Math.sin(t*.85)*.055,-9+Math.cos(t*.21)*.4);duck.rotation.set(Math.sin(t*.51)*.025,-.5+Math.sin(t*.18)*.22,Math.sin(t*.65)*.045);duck.visible=Math.abs(duckX-focus)<40;
    dummy.position.set(duck.position.x,seaY+.018,duck.position.z);dummy.rotation.set(0,0,0);dummy.scale.set(duck.visible?2.1:0,1,duck.visible?1.7:0);dummy.updateMatrix();contacts.setMatrixAt(2,dummy.matrix);
    if(duck.visible)activeEvents.push({kind:'duck-float',position:duck.position.toArray()});
    const crabX=segs[3].x0+12+Math.sin(t*.28)*3;
    crab.position.set(crabX,seaY+Math.sin(t*1.1)*.055,-8+Math.cos(t*.28)*.6);crab.rotation.set(Math.sin(t*.7)*.025,.35+Math.cos(t*.28)*.10,Math.sin(t*.9)*.045);crab.visible=Math.abs(crabX-focus)<40;
    dummy.position.set(crab.position.x,seaY+.018,crab.position.z);dummy.rotation.set(0,crab.rotation.y,0);dummy.scale.set(crab.visible?1.9:0,1,crab.visible?.7:0);dummy.updateMatrix();contacts.setMatrixAt(3,dummy.matrix);contacts.instanceMatrix.needsUpdate=true;
    crabGreeting+=((Math.abs(crabX-focus)<17&&context.mode==='playing'?1:0)-crabGreeting)*(1-Math.exp(-dt*3));
    for(const {claw,sign}of claws){claw.rotation.z=sign*(.15+crabGreeting*.32+Math.sin(t*2.5+sign)*(.14+crabGreeting*.18));claw.rotation.x=Math.sin(t*1.4)*.15;}
    for(let i=0;i<6;i++){const sign=i<3?-1:1;dummy.position.set(sign*.26,.27,(i%3-1)*.12);dummy.rotation.set(0,sign*.4,sign*(1.1+Math.sin(t*3+i)*.10));dummy.scale.setScalar(1);dummy.updateMatrix();crabLegs.setMatrixAt(i,dummy.matrix);}crabLegs.instanceMatrix.needsUpdate=true;
    if(crab.visible)activeEvents.push({kind:'surfing-crab',position:crab.position.toArray()});

    for(let i=0;i<2;i++){
      const boat=boats.filter(b=>b.transit)[i];
      if(!boat){dummy.scale.setScalar(0);dummy.updateMatrix();passengers.setMatrixAt(i,dummy.matrix);for(let a=0;a<4;a++)passengerArms.setMatrixAt(i*4+a,dummy.matrix);continue;}
      boat.group.updateMatrixWorld(true);const boatMatrix=boat.group.matrixWorld;
      dummy.position.set(i?-.35:.35,1.35,2.65);dummy.rotation.set(0,0,0);dummy.scale.setScalar(1);dummy.updateMatrix();localMatrix.multiplyMatrices(boatMatrix,dummy.matrix);passengers.setMatrixAt(i,localMatrix);
      const waving=Math.abs(boat.group.position.x-focus)<25;
      for(let side=0;side<2;side++){
        const s=side?1:-1,shoulder=new THREE.Vector3(i?-.35+s*.21:.35+s*.21,2.40,2.65),elbow=new THREE.Vector3(shoulder.x+s*.13,2.11,2.65),hand=new THREE.Vector3(shoulder.x+s*.16,1.96,2.72);
        if(waving&&side===1){elbow.set(shoulder.x+.20,2.61,2.65);hand.set(shoulder.x+.25+Math.sin(t*5+i)*.09,2.88,2.65);}
        for(const [a,b,j]of[[shoulder,elbow,0],[elbow,hand,1]]){vA.copy(a).applyMatrix4(boatMatrix);const end=b.clone().applyMatrix4(boatMatrix);segment(passengerArms,i*4+side*2+j,vA,end,boat.group.scale.x);}
      }
      if(waving)activeEvents.push({kind:'boat-wave',position:boat.group.position.toArray()});
    }passengers.instanceMatrix.needsUpdate=passengerArms.instanceMatrix.needsUpdate=true;
  }
  update(0);
  return{group,update,perchBar:()=>parrot.group.visible?(parrotPerch?.bar??-1):-1,state:()=>({time:+lastTime.toFixed(3),focus:+focus.toFixed(3),district:lastContext.district||0,events:activeEvents.map(e=>({...e,position:e.position.map(n=>+n.toFixed(3))})),pool:{pelicans:2,parrots:1,fish:15,ripples:6,duck:1,crab:1,passengers:2},waterScatter:+waterScatter.toFixed(3),parrotPerch}),stats:{actors:22,instancedFish:fishCount,pooledRipples:6}};
}
