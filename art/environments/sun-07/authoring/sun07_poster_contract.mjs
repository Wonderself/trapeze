import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
export const WORLD_IDS=['marina','airshow','regatta'];
export const SUN07_SOURCE_FILES=['game3d/src/main.js','game3d/src/scene.js','game3d/src/environment-biomes.js','game3d/src/environment-water.js','game3d/src/environment-geometry.js','game3d/src/coastal-reflection.js','game3d/src/environment-radiance.js','game3d/src/world-landscape.js','game3d/src/coastal-surfaces.js','game3d/src/cinematic-materials.js','game3d/src/environment-profiles.js','game3d/src/environment-assets.json','game3d/src/environment-geology.json','art/environments/biomes.source.json'];
const ENV_GUARD=new URL('../sun07-environment-guard.json',import.meta.url);
const sha=bytes=>createHash('sha256').update(bytes).digest('hex');
export async function readSun07Guard(sourceRoot){
 const upstreamBytes=await readFile(ENV_GUARD),upstream=JSON.parse(upstreamBytes);assert.equal(upstream.kind,'sun07-shared-linear-environment-radiance');
 const files=Object.fromEntries(await Promise.all(SUN07_SOURCE_FILES.map(async f=>[f,sha(await readFile(path.join(sourceRoot,f)))])));
 for(const [f,hash]of Object.entries(upstream.files))assert.equal(files[f],hash,'Sun07 frozen environment source mismatch: '+f);
 const {ENVIRONMENT_PROFILES}=await import(pathToFileURL(path.join(sourceRoot,'game3d/src/environment-profiles.js')).href+'?sun07='+files['game3d/src/environment-profiles.js']);
 const profiles={};for(const id of WORLD_IDS){const p=ENVIRONMENT_PROFILES[id];assert.equal(p.id,id);assert(Array.isArray(p.radianceResponse)&&p.radianceResponse.length===4&&p.radianceResponse.every(Number.isFinite),'Sun07 radianceResponse is required; old Env02 source refused');assert.notDeepEqual(p.radianceResponse,[1,1,1,1],'Sun07 source must contain the actual new response');assert.deepEqual(p.radianceResponse,upstream.responses[id],'Source response differs from frozen Sun07 owner contract');assert.equal(p.exposure,1);profiles[id]={sourceAsset:p.sourceAsset,radianceResponse:p.radianceResponse,exposure:p.exposure,keyColor:p.keyColor,keyIntensity:p.keyIntensity,ambientSky:p.ambientSky,ambientGround:p.ambientGround,ambientIntensity:p.ambientIntensity,fillColor:p.fillColor,fillIntensity:p.fillIntensity};}
 return{schema:1,kind:'sun07-source-and-runtime-radiance-guard',status:'PINNED_FOR_NATIVE_PREVIEW_NOT_ART_ACCEPTED',upstreamGuardSHA256:sha(upstreamBytes),files,profiles};
}
export function verifySun07Runtime(proof,guard){
 assert.equal(guard.kind,'sun07-source-and-runtime-radiance-guard');
 const id=proof.state?.id,p=guard.profiles[id];assert(p,'unexpected Sun07 world');
 assert.equal(proof.state.stage.sourceAsset,p.sourceAsset);
 assert.deepEqual(proof.state.stage.radianceResponse,p.radianceResponse,'stage did not consume the pinned Sun07 response');
 assert.deepEqual(proof.skyRadianceResponse,p.radianceResponse,'actual dome uniform differs from Sun07 response');
 assert.deepEqual(proof.sky.radianceResponse,p.radianceResponse,'decoded sky response provenance differs');
 assert.deepEqual(proof.lighting.radianceResponse,p.radianceResponse,'actual HDR/PMREM response differs');
 assert.equal(proof.lighting.generatedPMREM,true);assert.equal(proof.lighting.renderTargetTexture,true);
 assert(proof.waterSkyReferences.length>0,'no actual water reflection');
 for(const water of proof.waterSkyReferences){assert.equal(water.sameAsDome,true);assert.equal(water.hasSkyMap,1);assert.deepEqual(water.radianceResponse,p.radianceResponse,'water uniform differs from actual dome response');assert.deepEqual(water.texture.radianceResponse,p.radianceResponse,'water selected another response texture');}
 return {id,radianceResponse:p.radianceResponse,domeWaterIBLCoupled:true,scope:'Actual object uniforms and selected texture/PMREM provenance; not character beauty or hardware performance'};
}
export function verifyFourMapInventory(files,profile){
 assert.equal(profile.textureSize,512);assert.deepEqual(profile.textureKinds,['face-color','hair']);
 const names=Object.keys(files).filter(f=>/^textures\/characters\/[^/]+\.(?:webp|png|jpe?g|ktx2?)$/.test(f)).sort();
 assert.deepEqual(names,['claire-face-color.webp','claire-hair.webp','marc-face-color.webp','marc-hair.webp'].map(f=>'textures/characters/'+f).sort(),'shipping actor file maps must be exactly four');return names;
}
