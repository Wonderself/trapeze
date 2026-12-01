import * as THREE from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {animalGuidance,ANIMAL_HELPER_SPECIES,dolphinDemonstration,finiteAnimalPoint} from './helper-animal-policy.js';

const TAU=Math.PI*2,clamp=THREE.MathUtils.clamp;
const material=colour=>new THREE.MeshLambertMaterial({color:colour});
function add(parent,geometry,mat,x=0,y=0,z=0){const mesh=new THREE.Mesh(geometry,mat);mesh.position.set(x,y,z);mesh.castShadow=false;mesh.receiveShadow=false;parent.add(mesh);return mesh;}
function ellipsoidGeometry(x,y,z,rx,ry,rz){const g=new THREE.SphereGeometry(1,14,10);g.scale(rx,ry,rz);g.translate(x,y,z);return g;}
function merge(parts){const result=mergeGeometries(parts,false);for(const part of parts)part.dispose();return result;}
function ellipsoids(parts){return merge(parts.map(p=>ellipsoidGeometry(...p)));}
function extrudedFin(points,thickness=.025){
 const shape=new THREE.Shape();shape.moveTo(points[0][0],points[0][1]);for(const p of points.slice(1))shape.lineTo(p[0],p[1]);shape.closePath();
 const g=new THREE.ExtrudeGeometry(shape,{depth:thickness,bevelEnabled:true,bevelSegments:1,steps:1,bevelSize:.009,bevelThickness:.009,curveSegments:8});g.translate(0,0,-thickness/2);return g;
}
function birdWing(){
 const points=[[.16,.02],[.04,.16],[-.22,.28],[-.47,.22],[-.34,.08],[-.25,-.025],[-.09,-.04]];
 const g=extrudedFin(points,.028);g.rotateX(Math.PI/2);return g;
}
function bird(species){
 const group=new THREE.Group();group.name=`festival-${species}`;group.visible=false;
 const pelican=species==='pelican',cream=material(pelican?'#fff3cc':'#25c6c9'),dark=material(pelican?'#31576b':'#1266bf'),bill=material(pelican?'#ffbe48':'#ffaf49'),eye=material('#122c42'),white=material('#fffbea'),accent=material(pelican?'#ff9671':'#ff6b6d');
 const body=add(group,ellipsoids([[0,.20,0,.28,.20,.15],[-.18,.25,0,.17,.14,.13]]),cream);
 const head=new THREE.Group();head.name=`${species}-head`;head.position.set(.18,.48,0);group.add(head);
 add(head,ellipsoidGeometry(0,0,0,.14,.15,.125),cream);
 const beakGeometry=pelican?ellipsoids([[.23,-.02,0,.27,.045,.065],[.23,-.065,0,.25,.045,.055]]):ellipsoids([[.13,-.025,0,.12,.075,.075],[.19,-.070,0,.055,.065,.052]]);
 add(head,beakGeometry,bill);
 if(pelican)add(head,ellipsoidGeometry(.20,-.10,0,.22,.072,.049),accent);
 else add(head,ellipsoidGeometry(-.075,.075,0,.075,.12,.105),accent);
 add(head,ellipsoids([[.055,.025,.113,.055,.061,.020],[.055,.025,-.113,.055,.061,.020]]),white);
 add(head,ellipsoids([[.074,.028,.13,.022,.029,.009],[.074,.028,-.13,.022,.029,.009]]),eye);
 const wingGeometry=birdWing(),wings=[];
 for(const side of[-1,1]){
  const wing=new THREE.Group();wing.name=`${species}-wing-${side<0?'left':'right'}`;wing.position.set(-.02,.25,side*.115);group.add(wing);
  const mesh=add(wing,wingGeometry,dark);mesh.scale.z=side;mesh.rotation.y=side*.28;wings.push(wing);
 }
 const tail=add(group,extrudedFin([[-.12,.04],[-.47,.10],[-.38,-.07],[-.15,-.05]],.025),dark,-.11,.20,0);tail.rotation.x=Math.PI/2;
 const feet=add(group,ellipsoids([[-.02,.015,-.07,.065,.018,.035],[-.02,.015,.07,.065,.018,.035]]),bill);feet.name=`${species}-feet`;
 group.scale.setScalar(pelican?.95:.82);
 return{group,head,body,wings,tail,feet};
}
function dolphinBody(){
 const profile=[[-.64,.015],[-.48,.11],[-.22,.20],[.12,.22],[.40,.175],[.58,.12],[.72,.045],[.90,.025]],sides=14,p=[],index=[],colours=[];
 const top=new THREE.Color('#209bc9'),belly=new THREE.Color('#baf4e9');
 for(let row=0;row<profile.length;row++)for(let side=0;side<=sides;side++){
  const a=side/sides*TAU,[x,r]=profile[row],vertical=Math.cos(a);p.push(x,vertical*r,Math.sin(a)*r*.75);
  const c=top.clone().lerp(belly,THREE.MathUtils.smoothstep(-vertical,-.12,.55));colours.push(c.r,c.g,c.b);
  if(row<profile.length-1&&side<sides){const q=row*(sides+1)+side,n=q+sides+1;index.push(q,q+1,n,q+1,n+1,n);}
 }
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('color',new THREE.Float32BufferAttribute(colours,3));g.setIndex(index);g.computeVertexNormals();return g;
}
function dolphin(){
 const group=new THREE.Group();group.name='festival-dolphin';group.visible=false;
 const skin=material('#ffffff');skin.vertexColors=true;const blue=material('#209bc9'),eye=material('#123c56'),cream=material('#e4ffed');
 add(group,dolphinBody(),skin);
 add(group,extrudedFin([[-.18,.10],[-.15,.43],[.05,.28],[.24,.12]],.045),blue);
 const tail=new THREE.Group();tail.position.set(-.54,0,0);group.add(tail);
 const flukes=extrudedFin([[-.14,0],[-.32,.29],[-.07,.24],[.12,0],[-.07,-.24],[-.32,-.29]],.025);flukes.rotateX(Math.PI/2);add(tail,flukes,blue);
 const flippers=[];
 for(const side of[-1,1]){const g=extrudedFin([[-.04,.0],[-.32,.30],[.05,.17],[.15,0]],.025);g.rotateX(side*Math.PI/2);const fin=add(group,g,blue,.14,-.08,side*.13);flippers.push(fin);}
 add(group,ellipsoids([[.47,.075,.116,.057,.060,.019],[.47,.075,-.116,.057,.060,.019]]),cream);
 add(group,ellipsoids([[.485,.075,.133,.026,.032,.010],[.485,.075,-.133,.026,.032,.010]]),eye);
 // A small swept smile; it is geometry, not a billboard or downloaded map.
 const curve=new THREE.CatmullRomCurve3([new THREE.Vector3(.45,-.045,.14),new THREE.Vector3(.60,-.075,.105),new THREE.Vector3(.80,-.035,.04)]);
 add(group,new THREE.TubeGeometry(curve,8,.006,4,false),eye);
 group.scale.setScalar(.85);return{group,tail,flippers};
}

/** One original, pooled species per environment. Helpers only communicate the
 * public gauge, actual receiver, or drawn ring; physics/score stay with main.
 * Context: {mode,phase,environmentId,active,releaseId,barPosition,
 * receiverPosition,ringCenter,timing,flightT,duration,autoOpen,enabled,
 * reducedMotion,lowFx}. All positions are world metres. */
export function createHelperAnimalGuide(stage,{seaY=-8.35}={}){
 const scene=stage?.scene||stage;if(!scene?.add)throw new TypeError('Animal guides need a Three scene or stage');
 const group=new THREE.Group();group.name='festival-animal-guides';scene.add(group);
 const rigs={pelican:bird('pelican'),macaw:bird('macaw'),dolphin:dolphin()};for(const rig of Object.values(rigs))group.add(rig.group);
 const foamMat=new THREE.MeshBasicMaterial({color:'#e2fff5',transparent:true,opacity:.42,depthWrite:false});
 const foam=new THREE.InstancedMesh(new THREE.SphereGeometry(1,8,5),foamMat,5);foam.name='dolphin-water-trail';foam.count=0;foam.frustumCulled=false;foam.instanceMatrix.setUsage(THREE.DynamicDrawUsage);group.add(foam);
 const dummy=new THREE.Object3D(),target=new THREE.Vector3(),look=new THREE.Vector3(),demoRing=new THREE.Vector3();
 let time=0,currentEnvironment=null,currentBar=null,currentRelease=null,age=Infinity,demonstrations=0,cues=0,lastCue=null,lastPolicy=null,disposed=false,lastContext={};
 function reset(){time=0;currentEnvironment=currentBar=currentRelease=null;age=Infinity;demonstrations=cues=0;lastCue=null;lastPolicy=null;for(const rig of Object.values(rigs)){rig.group.visible=false;rig.group.userData.placed=false;rig.perchedKey=null;}foam.count=0;}
 function update(dt=0,context={}){
  if(disposed)return;lastContext=context;
  if(context.enabled===false){lastPolicy=animalGuidance(context);for(const rig of Object.values(rigs))rig.group.visible=false;foam.count=0;return;}
  if(context.mode==='paused')return;
  dt=clamp(Number(dt)||0,0,.1);time+=dt;
  const policy=animalGuidance(context);lastPolicy=policy;
  const key=`${policy.environment}:${context.active??-1}`;
  if(currentEnvironment!==policy.environment||currentBar!==key){currentEnvironment=policy.environment;currentBar=key;currentRelease=context.releaseId;age=Infinity;lastCue=null;}
  for(const rig of Object.values(rigs))rig.group.visible=false;foam.count=0;
  if(!policy.active)return;
  const rig=rigs[policy.species];rig.group.visible=true;
  if(policy.cue&&lastCue!==policy.cue){cues++;lastCue=policy.cue;}
  if(policy.species!=='dolphin'){
   target.set(policy.target.x,policy.target.y,policy.target.z);
   const perched=policy.phase==='perched'||policy.phase==='green-wing-cue',signal=policy.cue==='release'||policy.cue==='open';
   const fresh=!rig.group.userData.placed||rig.group.userData.environment!==policy.environment;
   if(fresh||perched&&rig.perchedKey===key)rig.group.position.copy(target);else rig.group.position.lerp(target,1-Math.exp(-dt*5));
   const landed=perched&&rig.group.position.distanceToSquared(target)<.0016;
   if(landed){rig.group.position.copy(target);rig.perchedKey=key;}else rig.perchedKey=null;
   rig.group.userData.placed=true;rig.group.userData.environment=policy.environment;
   const reduced=context.reducedMotion===true,beat=(reduced?.045:.21)*Math.sin(time*(perched?4.5:7.5)),spread=perched?(signal?.78:.06):.67;
   for(let i=0;i<2;i++)rig.wings[i].rotation.x=(i?1:-1)*(spread+beat);
   rig.feet.visible=landed;rig.tail.rotation.y=.08*Math.sin(time*3);
   rig.group.position.y+=perched?0:(reduced?.015:.045)*Math.sin(time*6);
   rig.group.rotation.set(0,-.20,perched?0:.07*Math.sin(time*2.6));
   const hero=context.heroPosition;
   if(finiteAnimalPoint(hero)){look.set(hero.x,hero.y,hero.z).sub(rig.group.position);rig.head.rotation.y=clamp(-Math.atan2(look.z,Math.max(.2,look.x)),-.48,.48);}
   rig.head.rotation.z=signal?-.16:.035*Math.sin(time*2);return;
  }
  const newRelease=context.releaseId!==currentRelease;currentRelease=context.releaseId;
  const repeat=age>3.2&&(context.phase||context.state)==='swing';
  if((!Number.isFinite(age)||repeat||newRelease&&age>1.75)&&policy.ring&&(policy.green||newRelease)){
   demoRing.set(policy.ring.x,policy.ring.y,policy.ring.z);age=0;demonstrations++;
  }
  if(!Number.isFinite(age)){
   // Waiting at the actual sea level keeps the helper grounded before its cue.
   rig.group.position.set(policy.target.x-1.65,seaY+.16,policy.target.z-.48);rig.group.rotation.set(0,0,.025*Math.sin(time*3));
  }else{
   age+=dt;const pose=dolphinDemonstration(demoRing,age,{seaY,reducedMotion:context.reducedMotion===true});
   rig.group.position.set(pose.x,pose.y,pose.z);rig.group.rotation.set(0,0,pose.pitch);
   if(pose.complete)rig.group.position.y=seaY+.08;
   const live=age<=pose.duration;
   if(live&&context.lowFx!==true&&context.reducedMotion!==true){
    foam.count=5;
    for(let i=0;i<5;i++){const u=i/4;dummy.position.set(demoRing.x-1.65-u*.12,seaY+.035,demoRing.z-.48+(i%2?-.12:.12));dummy.rotation.set(0,0,0);const fade=1-clamp(age/pose.duration,0,1);dummy.scale.set(.15+u*.12,.012,.05+fade*.08);dummy.updateMatrix();foam.setMatrixAt(i,dummy.matrix);}
    foam.instanceMatrix.needsUpdate=true;
   }
  }
  rig.tail.rotation.y=(context.reducedMotion?.10:.28)*Math.sin(time*10);
  rig.flippers.forEach((fin,i)=>{fin.rotation.x=(i?1:-1)*(.12+.10*Math.sin(time*4));});
 }
 function debug(){
  const geometries=new Set(),materials=new Set();let meshes=0,vertices=0,triangles=0;
  group.traverse(object=>{if(object.isMesh){meshes++;geometries.add(object.geometry);for(const m of Array.isArray(object.material)?object.material:[object.material])materials.add(m);vertices+=object.geometry.attributes.position.count;triangles+=(object.geometry.index?.count??object.geometry.attributes.position.count)/3;}});
  const activeSpecies=Object.entries(rigs).filter(([,rig])=>rig.group.visible).map(([species])=>species),pose=Number.isFinite(age)?dolphinDemonstration(demoRing,age,{seaY,reducedMotion:lastContext.reducedMotion===true}):null;
  return{pooled:true,species:Object.values(ANIMAL_HELPER_SPECIES),activeSpecies,environment:currentEnvironment,phase:lastPolicy?.phase??'hidden',cue:lastPolicy?.cue??null,demonstrations,cues,time,foamInstances:foam.count,meshes,geometries:geometries.size,materials:materials.size,vertices,triangles,positions:Object.fromEntries(Object.entries(rigs).map(([species,rig])=>[species,rig.group.position.toArray()])),dolphin:{age:Number.isFinite(age)?age:null,ring:Number.isFinite(age)?demoRing.toArray():null,pose,purpose:'visible ring-centre demonstration',athleteTrajectoryPrediction:false},writesPhysics:false,writesScore:false,disposed};
 }
 function dispose(){if(disposed)return;disposed=true;scene.remove(group);const geometries=new Set(),materials=new Set();group.traverse(object=>{if(object.isMesh){geometries.add(object.geometry);for(const m of Array.isArray(object.material)?object.material:[object.material])materials.add(m);}});for(const g of geometries)g.dispose();for(const m of materials)m.dispose();}
 return{group,update,reset,debug,dispose};
}
