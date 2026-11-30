import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import * as THREE from '../node_modules/three/build/three.module.js';
import {starPosition,touchesStar,measureRingClearance} from '../src/collectibles.js';
import {createCourse} from '../src/course.js';
import {GRIP_Y} from '../src/player-metadata.js';

const native=JSON.parse(readFileSync(new URL('./fixtures/native-collectible-paths.json',import.meta.url)));
const point=([x,y,z])=>({x,y,z});
for(const show of native.shows)test(`${show.show}: both stars are reachable on every recorded native flight`,()=>{
  const bars=createCourse(undefined,show.route);let oldHits=0,newHits=0,total=0;
  for(const flight of show.flights)for(const f of[1/3,2/3]){
    const a=bars[flight.bar],b=bars[flight.bar+1],star=starPosition(a,b,f);
    const old={x:star.x,y:(a.py+b.py)/2-3.3-GRIP_Y+Math.sin(f*Math.PI)*1.5,z:0};
    let hit=false,oldHit=false;
    for(let i=1;i<flight.points.length;i++){
      const previous=point(flight.points[i-1]),current=point(flight.points[i]);
      hit||=touchesStar(star,previous,current);
      const root=point(flight.rootPoints[i]);oldHit||=Math.hypot(root.x-old.x,root.y-old.y,root.z-old.z)<1.25;
    }
    newHits+=hit;oldHits+=oldHit;total++;
  }
  assert.equal(newHits,total,'a visible star remains outside the real flight');
  assert(oldHits<total*.9,'fixture must retain the original low-arc regression');
  assert(show.originalStarsBanked<total,'native recording already demonstrates missed old stars');
});

test('a fast body crossing collects a star once without widening the background',()=>{
  const star={x:0,y:2,z:0};
  assert(touchesStar(star,{x:-2,y:2,z:0},{x:2,y:2,z:0}));
  assert(!touchesStar(star,{x:-2,y:3.1,z:0},{x:2,y:3.1,z:0}));
});

test('moving launch bar keeps both visible stars within body and star contact range',()=>{
  const fixture=JSON.parse(readFileSync(new URL('./fixtures/native-moving-star-path.json',import.meta.url)));
  for(const star of fixture.stars){let actual=false,old=false;for(let i=1;i<fixture.points.length;i++){const a=point(fixture.points[i-1]),b=point(fixture.points[i]),p=point(star.position);actual||=touchesStar(p,a,b);old||=touchesStar(p,a,b,.72);}assert(actual);if(star.id.endsWith(':1'))assert(!old,'the real moving-bar miss must remain represented');}
});

function witness(vertices){
  const geometry=new THREE.BufferGeometry();geometry.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));
  return new THREE.Mesh(geometry,new THREE.MeshBasicMaterial());
}
test('hoop measures the visible silhouette, not the unoccupied corners of its box',()=>{
  const body=new THREE.Group();body.add(witness([0,1.3,0,0,-1.3,0,0,0,1.3,0,0,-1.3]));
  const hidden=witness([0,8,8]);hidden.visible=false;body.add(hidden);
  const actual=measureRingClearance(body,{y:0,z:0},1.5);
  assert(actual.clearance>.19);assert.equal(actual.vertices,4);
  assert(1.5-Math.hypot(actual.bounds.max.y,actual.bounds.max.z)<0,'old box falsely rejects this silhouette');
  body.add(witness([0,1.6,0]));assert(measureRingClearance(body,{y:0,z:0},1.5).clearance<0,'real rim contact must still fail');
});
test('hoop measurement consumes real morph targets and crossing-time translation',()=>{
  const mesh=witness([0,1.2,0]);mesh.geometry.morphAttributes.position=[new THREE.Float32BufferAttribute([0,1.7,0],3)];mesh.updateMorphTargets();
  assert(measureRingClearance(mesh,{y:0,z:0},1.5).clearance>0);
  mesh.morphTargetInfluences[0]=1;assert(measureRingClearance(mesh,{y:0,z:0},1.5).clearance<0);
  assert(measureRingClearance(mesh,{y:0,z:0},1.5,{x:0,y:-.3,z:0}).clearance>.09);
});
