import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile,stat,mkdtemp,mkdir,writeFile,rm} from 'node:fs/promises';
import path from 'node:path';
import {tmpdir} from 'node:os';
import * as THREE from '../node_modules/three/build/three.module.js';
import {createWorld} from '../src/world.js';
import {createCourse} from '../src/course.js';
import {ENVIRONMENT_SURFACE_PROFILE_ID,INACTIVE_ENVIRONMENT_SURFACE_FILES,activeEnvironmentSurfaceURLs,environmentSurfaceProfile,isInactiveEnvironmentSurfaceAsset} from '../src/environment-surface-profile.js';
import viteConfig,{isPublicRuntimeAsset} from '../vite.config.js';

test('the current surface profile keeps exact albedo dependencies and excludes only the ten historical relief maps',async()=>{
 assert.equal(INACTIVE_ENVIRONMENT_SURFACE_FILES.length,10);assert.equal(new Set(INACTIVE_ENVIRONMENT_SURFACE_FILES).size,10);
 const root=new URL('../public/',import.meta.url);
 for(const file of INACTIVE_ENVIRONMENT_SURFACE_FILES){
  assert(isInactiveEnvironmentSurfaceAsset('./'+file));assert(isInactiveEnvironmentSurfaceAsset('public/'+file));
  assert.equal(isPublicRuntimeAsset('public/'+file),false);
  assert((await stat(new URL(file,root))).size>0,'historical source image was deleted');
 }
 for(const id of ['marina','airshow','regatta']){
  const profile=environmentSurfaceProfile(id);assert.equal(profile.id,ENVIRONMENT_SURFACE_PROFILE_ID);assert.equal(profile.materialType,'MeshStandardMaterial');
  assert.equal(profile.normalMaps,false);assert.equal(profile.roughnessMaps,false);assert.equal(profile.aoMaps,false);assert.equal(profile.proceduralReliefMaps,false);
  const urls=activeEnvironmentSurfaceURLs(id);assert.equal(urls.length,id==='marina'?3:1);assert.deepEqual(profile.activeTextureURLs,urls);
  for(const url of urls){assert.equal(isPublicRuntimeAsset('public/'+url.slice(2)),true);assert.equal(isInactiveEnvironmentSurfaceAsset(url),false);assert((await readFile(new URL(url.slice(2),root))).length>0);}
 }
 assert.deepEqual(activeEnvironmentSurfaceURLs('boardwalk'),activeEnvironmentSurfaceURLs('airshow'));
 assert.throws(()=>activeEnvironmentSurfaceURLs('space'),RangeError);assert.throws(()=>activeEnvironmentSurfaceURLs('airshow',{airshow:{albedo:'./textures/geology/airshow-normal-123.webp'}}),/albedo/);
 assert.equal(isInactiveEnvironmentSurfaceAsset('textures/environments/marina-sky-f8f7aa87cda3.webp'),false);
 assert.equal(isInactiveEnvironmentSurfaceAsset('textures/geology/provenance.json'),false);
});

test('the generated-output hook removes only the explicit historical-map allowlist while source maps stay in the repository',async()=>{
 const dir=await mkdtemp(path.join(tmpdir(),'trapeze-cartoon-surface-'));
 const retained='textures/environments/marina-sky-retained.webp';
 try{
  for(const name of [...INACTIVE_ENVIRONMENT_SURFACE_FILES,retained]){const file=path.join(dir,name);await mkdir(path.dirname(file),{recursive:true});await writeFile(file,'owned test output');}
  viteConfig.plugins.find(plugin=>plugin.name==='trapeze-offline-assets').writeBundle({dir});
  for(const file of INACTIVE_ENVIRONMENT_SURFACE_FILES)await assert.rejects(stat(path.join(dir,file)),{code:'ENOENT'});
  assert.equal(await readFile(path.join(dir,retained),'utf8'),'owned test output');
  for(const file of INACTIVE_ENVIRONMENT_SURFACE_FILES)assert((await stat(new URL('../public/'+file,import.meta.url))).size>0);
 }finally{await rm(dir,{recursive:true,force:true});}
});

test('all three real authored worlds use actual matte surface materials without procedural or photographed relief maps',async()=>{
 const bars=createCourse(),segs=Array.from({length:4},(_,i)=>({x0:i?bars[i*24].x:-16,x1:bars[Math.min(95,(i+1)*24-1)].x+14}));
 const before=JSON.stringify(bars);
 for(const id of ['marina','airshow','regatta']){
  const scene=new THREE.Scene(),world=createWorld(scene,segs,{environmentId:id});await world.ready;
  const record=world.inspectEnvironment().pack;assert.equal(record.surfaceY,-8.35);assert.equal(record.surfaceProfile.id,ENVIRONMENT_SURFACE_PROFILE_ID);assert.equal(record.assets.materialProfile,ENVIRONMENT_SURFACE_PROFILE_ID);
  const materials=new Set();world.group.traverse(object=>{for(const material of object.material?(Array.isArray(object.material)?object.material:[object.material]):[])if(material.userData.environmentSurfaceProfile)materials.add(material);});
  assert(materials.size>=3,'current profile was not applied to the actual world');
  for(const role of ['geology','marine-timber','patinated-metal'])assert([...materials].some(material=>material.name===`${id}-${role}`),'actual authored surface is missing its current profile');
  assert([...materials].some(material=>material.vertexColors));
  for(const material of materials){assert.equal(material.type,'MeshStandardMaterial');assert.equal(material.userData.environmentSurfaceProfile,ENVIRONMENT_SURFACE_PROFILE_ID);assert.equal(material.normalMap,null);assert.equal(material.roughnessMap,null);assert.equal(material.aoMap,null);assert.equal(material.bumpMap,null);}
  world.dispose();assert.equal(scene.children.length,0);
 }
 assert.equal(JSON.stringify(bars),before,'surface simplification changed the course');
});
