import * as THREE from 'three';
import {colouredGeometry} from './coastal-surprises.js';

// Two singular props, not collectibles. Their ropes and moving parts are
// actual geometry; neither object shares the shape/colour of a target cue.
export function createCoastalDetails(parent,segs,seaY){
  const group=new THREE.Group();group.name='coastal-interactive-details';parent.add(group);
  const material=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.72,side:THREE.DoubleSide});
  const box=new THREE.BoxGeometry(1,1,1),sphere=new THREE.SphereGeometry(1,10,7);
  const buoy=new THREE.Group();group.add(buoy);
  const buoyX=segs[0].x0+23,buoyZ=-7.6;
  const float=new THREE.LatheGeometry([[0,0],[.37,0],[.52,.13],[.48,.30],[.30,.36],[0,.36]].map(p=>new THREE.Vector2(...p)),16);
  const roof=new THREE.ConeGeometry(.44,.19,10),post=new THREE.CylinderGeometry(.028,.028,1.05,6);
  const bodyParts=[[float,'#d9954e'],[new THREE.CylinderGeometry(.45,.45,.10,16),'#e8d7aa',[0,.22,0]],[roof,'#4d686b',[0,1.86,0]]];
  for(const side of[-1,1])for(const end of[-1,1])bodyParts.push([post,'#708887',[side*.25,1.19,end*.25]]);
  bodyParts.push([sphere,'#c5a575',[0,1.99,0],[.055,.075,.055]]);
  buoy.add(new THREE.Mesh(colouredGeometry(bodyParts),material));
  const bellPivot=new THREE.Group();bellPivot.position.y=1.69;buoy.add(bellPivot);
  const bellGeometry=new THREE.LatheGeometry([[.04,.40],[.09,.38],[.14,.32],[.17,.19],[.23,.06],[.30,.02],[.30,0],[.25,0],[.19,.07],[.13,.26],[.04,.34]].map(p=>new THREE.Vector2(...p)),16);bellGeometry.translate(0,-.40,0);
  bellPivot.add(new THREE.Mesh(colouredGeometry([[bellGeometry,'#bd9857']]),material));
  const clapper=new THREE.Group();bellPivot.add(clapper);
  clapper.add(new THREE.Mesh(colouredGeometry([[new THREE.CylinderGeometry(.014,.014,.31,5),'#435859',[0,-.18,0]],[sphere,'#635b45',[0,-.35,0],[.048,.055,.048]]]),material));

  const kiteAnchor=new THREE.Vector3(segs[2].x0+15,seaY+1.03,-8);
  const anchorGeometry=colouredGeometry([[new THREE.CylinderGeometry(.13,.19,1.15,8),'#758b81',[kiteAnchor.x,seaY+.47,kiteAnchor.z]],[new THREE.CylinderGeometry(.25,.25,.09,10),'#d1c09c',[kiteAnchor.x,kiteAnchor.y,kiteAnchor.z]]]);group.add(new THREE.Mesh(anchorGeometry,material));
  const kite=new THREE.Group();kite.rotation.order='YXZ';group.add(kite);
  const vertices=[0,.96,0,-.58,0,0,0,0,.075,0,.96,0,0,0,.075,.58,0,0,-.58,0,0,0,-.73,0,0,0,.075,0,0,.075,0,-.73,0,.58,0,0];
  const colours=[];for(let i=0;i<4;i++){const colour=new THREE.Color(['#e7a4b2','#a3d7c6','#e8c98a','#d5c1c9'][i]);for(let j=0;j<3;j++)colours.push(colour.r,colour.g,colour.b);}
  const fabric=new THREE.BufferGeometry();fabric.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));fabric.setAttribute('color',new THREE.Float32BufferAttribute(colours,3));fabric.computeVertexNormals();kite.add(new THREE.Mesh(fabric,material));
  const ribs=colouredGeometry([[box,'#f1dec0',[0,.115,-.013],[.018,1.67,.018]],[box,'#f1dec0',[0,0,-.013],[1.16,.018,.018]]]);kite.add(new THREE.Mesh(ribs,material));
  const tail=new THREE.InstancedMesh(new THREE.PlaneGeometry(.19,.22),new THREE.MeshStandardMaterial({color:'#edc2ba',roughness:.85,side:THREE.DoubleSide}),6);tail.frustumCulled=false;group.add(tail);
  const tetherGeometry=new THREE.BufferGeometry();tetherGeometry.setAttribute('position',new THREE.Float32BufferAttribute(new Float32Array(10*3),3));
  const tether=new THREE.Line(tetherGeometry,new THREE.LineBasicMaterial({color:'#d2c4aa',transparent:true,opacity:.65}));tether.frustumCulled=false;group.add(tether);
  const dummy=new THREE.Object3D(),point=new THREE.Vector3(),events=[];let lastTime=0,lastCatch=null,lastImpact=null,wind=0;
  function update(t,context={},reactions=[]){
    const dt=Math.min(.05,Math.max(0,t-lastTime));lastTime=t;events.length=0;
    for(const event of reactions){if(event.type==='catch')lastCatch=event;if(event.type==='water')lastImpact=event;}
    if(context.mode!=='playing')lastCatch=lastImpact=null;
    const focus=context.hero?.x??segs[0].x0,catchAge=lastCatch?t-lastCatch.time:99,impactAge=lastImpact?t-lastImpact.time-Math.abs(lastImpact.position.x-buoyX)/12:99;
    const toll=catchAge>=0&&catchAge<2&&Math.abs(lastCatch.position.x-buoyX)<28?Math.sin(catchAge*16)*Math.exp(-catchAge*2.1):0;
    const wave=impactAge>=0&&impactAge<3&&Math.abs(lastImpact.position.x-buoyX)<32?Math.sin(impactAge*9)*Math.exp(-impactAge*1.5):0;
    buoy.position.set(buoyX,seaY+.015+Math.sin(t*.8)*.045+wave*.13,buoyZ);buoy.rotation.set(Math.sin(t*.55)*.035,0,Math.sin(t*.7)*.045+wave*.21);
    bellPivot.rotation.z=toll*.50+Math.sin(t*.7)*.025+wave*.34;clapper.rotation.z=-toll*.61-wave*.39;
    buoy.visible=Math.abs(focus-buoyX)<42;if(buoy.visible&&Math.abs(toll)>.04)events.push({kind:'bell-buoy',eventId:lastCatch.id,cause:'catch',position:buoy.position.toArray()});
    const targetWind=Number.isFinite(context.wind)?context.wind:.2;
    wind+=(targetWind-wind)*(1-Math.exp(-dt*2.5));
    kite.position.set(kiteAnchor.x-1.7+Math.sin(t*.53)*.45+wind*.42,5.8+Math.sin(t*.76)*.27,kiteAnchor.z-.8+Math.sin(t*.39)*.30);
    kite.rotation.set(-.12+Math.sin(t*.8)*.045,-.18+wind*.13,.10+Math.sin(t*.9)*.13+wind*.07);
    const kiteVisible=Math.abs(focus-kiteAnchor.x)<45;kite.visible=tail.visible=tether.visible=kiteVisible;
    kite.updateMatrixWorld(true);
    for(let i=0;i<6;i++){
      point.set(Math.sin(t*3.3-i*.7)*(.07+i*.018),-.90-i*.24,Math.sin(t*2.2-i*.6)*.08);point.applyMatrix4(kite.matrixWorld);
      dummy.position.copy(point);dummy.rotation.set(Math.sin(t*3-i)*.24,kite.rotation.y,Math.sin(t*3.3-i*.7)*.43);dummy.scale.setScalar(1-i*.055);dummy.updateMatrix();tail.setMatrixAt(i,dummy.matrix);
    }tail.instanceMatrix.needsUpdate=true;
    const positions=tetherGeometry.attributes.position;
    for(let i=0;i<10;i++){const f=i/9;point.lerpVectors(kiteAnchor,kite.position,f);point.y-=Math.sin(f*Math.PI)*.20;positions.setXYZ(i,point.x,point.y,point.z);}positions.needsUpdate=true;
    if(kiteVisible)events.push({kind:'wind-kite',wind:+wind.toFixed(3),position:kite.position.toArray()});
  }
  update(0);
  return{group,update,state:()=>({events:events.map(e=>({...e})),pool:{bellBuoys:1,kites:1,tailPanels:6}})};
}
