import test from 'node:test';import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';import * as THREE from 'three';import {RGBELoader} from 'three/examples/jsm/loaders/RGBELoader.js';
import {environmentRadianceRGB,applyHalfFloatEnvironmentResponse,environmentRadianceGLSL} from '../src/environment-radiance.js';import {ENVIRONMENT_PROFILES} from '../src/environment-profiles.js';
test('shared linear response protects neutral, warm and hot solar radiance and identity is exact',()=>{
 for(const p of Object.values(ENVIRONMENT_PROFILES))for(const rgb of [[0,0,0],[.4,.4,.4],[1,.7,.4],[5,4,3],[4,5,6]])assert.deepEqual(environmentRadianceRGB(...rgb,p.radianceResponse),rgb);
 for(const rgb of [[.1,.3,.7],[.3,.4,.45],[1,2,3]])assert.deepEqual(environmentRadianceRGB(...rgb,[1,1,1,1]),rgb);
 assert.match(environmentRadianceGLSL,/smoothstep\(1.5,4.,peak\)/);
});
test('three actual pinned HDR512 inputs are transformed in place once, finite, with exact alpha and bounded half-float error',()=>{
 for(const p of Object.values(ENVIRONMENT_PROFILES)){
  const bytes=readFileSync(new URL('../public/'+p.lighting.slice(2),import.meta.url)),data=new RGBELoader().setDataType(THREE.HalfFloatType).parse(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength)).data,old=data.slice(),scratch=[0,0,0];
  assert.equal(applyHalfFloatEnvironmentResponse(data,p.radianceResponse,THREE.DataUtils.fromHalfFloat,THREE.DataUtils.toHalfFloat),data);let changed=0;
  for(let i=0;i<data.length;i+=4){assert.equal(data[i+3],old[i+3]);const rgb=[0,1,2].map(j=>THREE.DataUtils.fromHalfFloat(old[i+j]));environmentRadianceRGB(...rgb,p.radianceResponse,scratch);for(let j=0;j<3;j++){const v=THREE.DataUtils.fromHalfFloat(data[i+j]);assert(Number.isFinite(v)&&v>=0);assert(Math.abs(v-scratch[j])<=Math.max(.000002,scratch[j]*.0011));if(data[i+j]!==old[i+j])changed++;}}assert(changed>1000);
 }
});
test('sky, borrowed water and pre-PMREM source consume one declared response; grade/geometry/sun files stay separate',()=>{
 const scene=readFileSync(new URL('../src/scene.js',import.meta.url),'utf8'),reflection=readFileSync(new URL('../src/coastal-reflection.js',import.meta.url),'utf8'),biome=readFileSync(new URL('../src/environment-biomes.js',import.meta.url),'utf8');
 assert(scene.indexOf('applyHalfFloatEnvironmentResponse(parsed.data')<scene.indexOf('environment=pmrem.fromEquirectangular(ibl)'));assert.match(scene,/environmentRadianceResponse\(radiance,uSkyRadianceResponse\)/);assert.match(reflection,/environmentRadianceResponse\(encoded.rgb/);assert.match(biome,/uSkyRadianceResponse.value.copy\(sky.radianceResponse\)/);
 for(const p of Object.values(ENVIRONMENT_PROFILES)){assert.equal(p.exposure,1);assert.equal(p.radianceResponse.length,4);const blue=environmentRadianceRGB(.12,.22,.4,p.radianceResponse);assert(blue[2]/blue[0]>.4/.12);assert(blue[0]>0);}
});
