// Mutate only isolated profile fixtures; production geometry/source files stay read-only.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {fileURLToPath,pathToFileURL} from 'node:url';
const sourceRoot=path.resolve(process.env.TRAPEZE_HEAD_PROFILE_TEST_ROOT||fileURLToPath(new URL('../game3d/src/',import.meta.url)));
const profile=JSON.parse(fs.readFileSync(path.join(sourceRoot,'data/active-head-profile.json'),'utf8'));
async function actualLoader(value,run){
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'authored-head-profile-'));
 try{
  fs.mkdirSync(path.join(dir,'data'));fs.writeFileSync(path.join(dir,'package.json'),'{"type":"module"}\n');
  fs.symlinkSync(path.join(path.dirname(sourceRoot),'node_modules'),path.join(dir,'node_modules'),'dir');
  for(const name of ['original-head-geometry.js','original-head-codec.js','face-pigmentation.js','render-optics-contract.js','festival-character-style.js','geometry-surface.js'])fs.copyFileSync(path.join(sourceRoot,name),path.join(dir,name));
  fs.symlinkSync(path.join(sourceRoot,'data/original-cartoon-head.json'),path.join(dir,'data/original-cartoon-head.json'));
  fs.writeFileSync(path.join(dir,'data/active-head-profile.json'),JSON.stringify(value));
  const module=await import(pathToFileURL(path.join(dir,'original-head-geometry.js')).href);await run(module);
 }finally{fs.rmSync(dir,{recursive:true,force:true});}
}
test('actual authored loader accepts explicitly qualified false diagnostic flag and real master source',async()=>{
 assert.equal(profile.kind,'authored-cartoon-head-v1');assert.equal(profile.diagnosticOnly,false);
 await actualLoader(profile,module=>{const g=module.createAuthoredFaceGeometry('marc');assert.equal(g.userData.authoredHead.diagnosticOnly,false);assert.equal(g.userData.authoredHead.sourceStatus,'SAVED_EDITABLE_MASTER');assert(/^[a-f0-9]{64}$/.test(g.userData.authoredHead.sourceSHA256));assert.equal(g.userData.facePigmentation.sourceSHA256,g.userData.authoredHead.sourceSHA256);assert.equal(g.userData.skinSurfaceResponse.sourceSHA256,g.userData.authoredHead.sourceSHA256);g.dispose();});
});
test('actual authored loader rejects absent, null, string and numeric diagnostic flags',async()=>{
 for(const value of [undefined,null,'false','true',0,1]){const fixture=structuredClone(profile);if(value===undefined)delete fixture.diagnosticOnly;else fixture.diagnosticOnly=value;await actualLoader(fixture,module=>assert.throws(()=>module.createAuthoredFaceGeometry('marc'),/Explicit boolean authored-head diagnostic flag required/));}
});
test('a saved editable master cannot be passed as a diagnostic prototype',async()=>{
 await actualLoader({...profile,diagnosticOnly:true},module=>assert.throws(()=>module.createAuthoredFaceGeometry('marc'),/Invalid authored-head source qualification/));
});
