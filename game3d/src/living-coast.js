import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

// A small, spatially coherent flock, not an emitter. The birds cross the bay
// on fixed routes, alternate flapping and gliding, and never enter the rig.
export function createCoastalFlock(parent, firstX, lastX) {
  const group = new THREE.Group(); group.name = 'coastalSeabirds'; parent.add(group);
  const body = new THREE.CapsuleGeometry(.095, .34, 3, 7); body.rotateX(Math.PI / 2);
  const head = new THREE.SphereGeometry(.082, 7, 5); head.translate(0, .065, .25);
  const tail = new THREE.ConeGeometry(.10, .24, 3); tail.rotateX(-Math.PI / 2); tail.translate(0, 0, -.34);
  const beak = new THREE.ConeGeometry(.043,.22,6);beak.rotateX(Math.PI/2);beak.translate(0,.045,.40);
  const eyeL=new THREE.SphereGeometry(.020,5,4);eyeL.translate(-.073,.088,.276);
  const eyeR=eyeL.clone();eyeR.translate(.146,0,0);
  const bodyParts=[body,head,tail,beak,eyeL,eyeR].map((geometry,i)=>{
    const g=geometry.index?geometry.toNonIndexed():geometry.clone(),c=new THREE.Color(i===3?'#c6a56c':i>3?'#22343c':'#e5e7dd');
    const colours=new Float32Array(g.attributes.position.count*3);
    for(let j=0;j<colours.length;j+=3){colours[j]=c.r;colours[j+1]=c.g;colours[j+2]=c.b;}
    g.setAttribute('color',new THREE.BufferAttribute(colours,3));return g;
  });
  const bodyGeo = mergeGeometries(bodyParts, false);
  [body,head,tail,beak,eyeL,eyeR,...bodyParts].forEach(g=>g.dispose());
  const wingPositions = [], wingColours = [], wingIndices = [];
  for (let i = 0; i <= 7; i++) {
    const f = i / 7, x = .07 + f * .54, bend = Math.sin(f * Math.PI) * .06;
    const chord = .32 * (1 - f * .24), sweep = -.10 * f * f;
    wingPositions.push(x, bend, sweep + chord * .4, x, bend, sweep - chord * .6);
    const c = new THREE.Color(i > 5 ? '#34454b' : '#e5e7dd');
    wingColours.push(c.r,c.g,c.b,c.r,c.g,c.b);
    if (i) { const k = i * 2; wingIndices.push(k - 2, k, k - 1, k - 1, k, k + 1); }
  }
  const wingGeo = new THREE.BufferGeometry();
  wingGeo.setAttribute('position', new THREE.Float32BufferAttribute(wingPositions, 3));
  wingGeo.setAttribute('color', new THREE.Float32BufferAttribute(wingColours, 3));
  wingGeo.setIndex(wingIndices); wingGeo.computeVertexNormals();
  const outerPositions=[],outerColours=[],outerIndices=[];
  for(let i=0;i<=7;i++){
    const f=i/7,chord=.245*(1-f*.90),sweep=-.06-f*.20;
    outerPositions.push(f*.52,Math.sin(f*Math.PI)*.025,sweep+chord*.4,f*.52,0,sweep-chord*.6+(i>3&&i%2?-.045:0));
    const c=new THREE.Color(i>3?'#34454b':'#d4d8cd');outerColours.push(c.r,c.g,c.b,c.r,c.g,c.b);
    if(i){const k=i*2;outerIndices.push(k-2,k,k-1,k-1,k,k+1);}
  }
  const outerGeo=new THREE.BufferGeometry();outerGeo.setAttribute('position',new THREE.Float32BufferAttribute(outerPositions,3));outerGeo.setAttribute('color',new THREE.Float32BufferAttribute(outerColours,3));outerGeo.setIndex(outerIndices);outerGeo.computeVertexNormals();
  const count = 12;
  const bodies = new THREE.InstancedMesh(bodyGeo, new THREE.MeshStandardMaterial({ vertexColors:true, roughness: .8 }), count);
  const wings = new THREE.InstancedMesh(wingGeo, new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: .8 }), count * 2);
  const primaries=new THREE.InstancedMesh(outerGeo,wings.material,count*2);
  bodies.frustumCulled = wings.frustumCulled = primaries.frustumCulled = false;
  group.add(bodies, wings, primaries);
  const dummy = new THREE.Object3D(), base = new THREE.Quaternion(), flapQ = new THREE.Quaternion(),foldQ=new THREE.Quaternion(),wingQ=new THREE.Quaternion();
  const zAxis = new THREE.Vector3(0,0,1),yAxis=new THREE.Vector3(0,1,0), euler = new THREE.Euler(0,0,0,'YXZ'),elbow=new THREE.Vector3();dummy.rotation.order='YXZ';
  const positions = Array.from({ length: count }, () => new THREE.Vector3());
  const span = lastX - firstX + 160;
  function update(t) {
    for (let i = 0; i < count; i++) {
      const flock = Math.floor(i / 6), rank = i % 6;
      const leader = firstX + ((t * 2.8 + 50 + flock * span * .52) % span) - 40;
      const x = leader - Math.floor((rank + 1) / 2) * 2.2;
      const z = -27 - flock * 21 + Math.sin(t * .13 + flock * 2) * 4 + (rank % 2 ? 1 : -1) * Math.ceil(rank / 2) * 1.65;
      const y = 8.5 + flock * 4.5 + Math.sin(t * .32 + rank * .8) * .45;
      positions[i].set(x, y, z);
      const heading = Math.atan2(2.8,Math.cos(t*.13+flock*2)*.52);
      const pitch=-Math.cos(t*.32+rank*.8)*.048,bank=-Math.sin(t*.13+flock*2)*.11;
      dummy.position.copy(positions[i]); dummy.rotation.set(pitch, heading, bank); dummy.scale.setScalar(1); dummy.updateMatrix();
      bodies.setMatrixAt(i, dummy.matrix);
      base.setFromEuler(euler.set(pitch, heading, bank));
      const glide=THREE.MathUtils.smoothstep(Math.sin(t*.38+rank*.7),-.05,.5);
      const beat=Math.sin(t*5.4+rank*.55),flap=.025+beat*THREE.MathUtils.lerp(.46,.04,glide);
      for (let side = 0; side < 2; side++) {
        const sign = side ? 1 : -1;
        flapQ.setFromAxisAngle(zAxis, sign * flap);
        wingQ.copy(base).multiply(flapQ);
        dummy.position.copy(positions[i]); dummy.quaternion.copy(wingQ); dummy.scale.set(sign, 1, 1); dummy.updateMatrix();
        wings.setMatrixAt(i * 2 + side, dummy.matrix);
        elbow.set(sign*.61,0,-.10).applyQuaternion(wingQ).add(positions[i]);
        foldQ.setFromAxisAngle(yAxis,sign*Math.max(0,-beat)*.44*(1-glide));
        dummy.position.copy(elbow);dummy.quaternion.copy(wingQ).multiply(foldQ);dummy.updateMatrix();primaries.setMatrixAt(i*2+side,dummy.matrix);
      }
    }
    bodies.instanceMatrix.needsUpdate = wings.instanceMatrix.needsUpdate = primaries.instanceMatrix.needsUpdate = true;
  }
  update(0);
  return { group, update, positions: () => positions.map(p => p.toArray().map(n => +n.toFixed(3))) };
}

// Smooth closed shipping lane. Arc-length parametrisation keeps both launches
// travelling at a constant harbour speed through the bends as well as straights.
export function createLagoonTraffic(firstX, lastX, seaY) {
  const route = new THREE.CatmullRomCurve3([
    new THREE.Vector3(firstX - 40, seaY, -23),
    new THREE.Vector3(firstX + 10, seaY, -25),
    new THREE.Vector3(lastX - 35, seaY, -24),
    new THREE.Vector3(lastX + 15, seaY, -19),
    new THREE.Vector3(lastX - 20, seaY, -12),
    new THREE.Vector3(firstX + 30, seaY, -11),
    new THREE.Vector3(firstX - 35, seaY, -14),
  ], true, 'catmullrom', .16);
  route.arcLengthDivisions = 600;
  const point = new THREE.Vector3(), tangent = new THREE.Vector3();
  const period = route.getLength() / 2.8;
  return {
    sample(t, phase, group) {
      const u = ((t / period + phase) % 1 + 1) % 1;
      route.getPointAt(u, point); route.getTangentAt(u, tangent);
      group.position.copy(point);
      // The model's pointed bow faces its local -Z axis.
      group.rotation.y = Math.atan2(-tangent.x, -tangent.z);
      group.rotation.z = Math.sin(t * .52 + phase * 10) * .009;
      group.position.y += .035 + Math.sin(t * .85 + phase * 8) * .045;
      return { x: point.x, z: point.z, dx: tangent.x, dz: tangent.z };
    },
  };
}
