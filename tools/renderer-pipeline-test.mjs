// Real r160 pass execution with a recording renderer. GPU/readback is verified
// separately by the native cinema probe; this test does not create a context.
import assert from 'node:assert/strict';
import test from 'node:test';
import * as THREE from '../game3d/node_modules/three/build/three.module.js';
import {createStagePostprocessing,stageQualityProfile} from '../game3d/src/scene.js';

function recordingRenderer({isWebGL2=true,maxSamples=4}={}){
  let target=null,colour=new THREE.Color(),alpha=1;
  const draws=[];
  return {capabilities:{isWebGL2,maxSamples},outputColorSpace:THREE.SRGBColorSpace,toneMapping:THREE.ACESFilmicToneMapping,toneMappingExposure:1.03,
    autoClear:true,autoClearColor:true,autoClearDepth:true,autoClearStencil:true,draws,
    getPixelRatio:()=>2,getSize:v=>v.set(390,844),getRenderTarget:()=>target,
    setRenderTarget:v=>{target=v;},getClearColor:v=>v.copy(colour),getClearAlpha:()=>alpha,
    setClearColor:(c,a)=>{colour.set(c);if(a!==undefined)alpha=a;},clear:()=>{},
    render:object=>draws.push({object,target,material:object.material?.name}),
  };
}

for(const mode of [
  {name:'phone FXAA',touchScreen:true,aa:'FXAA'},
  {name:'balanced phone',touchScreen:true,qualityPreset:'balanced',aa:'FXAA'},
  {name:'desktop MSAA2',aa:'MSAA2'},
  {name:'WebGL1 fallback',isWebGL2:false,aa:'FXAA'},
  {name:'zero samples fallback',maxSamples:0,aa:'FXAA'},
  {name:'native lowFX',touchScreen:true,lowfx:true,aa:'native'},
])test(`renderer pipeline: ${mode.name}`,()=>{
  const renderer=recordingRenderer(mode),scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera();
  const p=createStagePostprocessing(renderer,scene,camera,{...mode,width:390,height:844});
  try{
    assert.deepEqual(p.postprocessing().passOrder,['RenderPass','UnrealBloomPass','CoastalGrade','OutputPass','FXAA']);
    assert.equal(p.postprocessing().antialias,mode.aa);
    for(const [width,height]of [[780,1688],[1688,780],[585,1266]]){
      p.composer.setPixelRatio(1);p.composer.setSize(width,height);
      const debug=p.postprocessing();assert.equal(debug.targets.length,13);
      assert(debug.targets.slice(0,2).every(t=>t.depthBuffer&&!t.stencilBuffer&&t.width===width&&t.height===height));
      assert(debug.targets.slice(2).every(t=>!t.depthBuffer&&!t.stencilBuffer&&t.samples===0));
      assert.equal(debug.targets[2].width,Math.round(width/2));
      assert.equal(debug.targets[2].height,Math.round(height/2));
      if(mode.qualityPreset==='balanced'){
        assert(!debug.enabledPasses.includes('UnrealBloomPass'));
        assert.equal(debug.targets.filter(target=>target.active).length,2);
        assert(debug.estimatedActiveColorTextureBytes<debug.estimatedColorTextureBytes);
      }
      if(mode.lowfx){assert.deepEqual(debug.enabledPasses,[]);continue;}
      // Both frames matter: the enabled FXAA path swaps the composer buffers
      // an odd number of times, so either target can receive scene geometry.
      for(let frame=0;frame<2;frame++){
        renderer.draws.length=0;p.composer.render(1/60);
        assert.equal(renderer.draws[0].object,scene);
        assert.equal(renderer.draws[0].target.depthBuffer,true);
        assert.equal(renderer.draws[0].target.samples,p.msaaSamples);
        const outputDraw=renderer.draws.find(draw=>draw.material==='OutputShader');assert(outputDraw);
        const output=p.composer.passes.find(pass=>pass.material?.name==='OutputShader');
        assert('SRGB_TRANSFER'in output.material.defines);assert('ACES_FILMIC_TONE_MAPPING'in output.material.defines);
        if(p.msaaSamples){
          assert.equal(renderer.draws.at(-1).material,'OutputShader');assert.equal(outputDraw.target,null);
        }else{
          assert.equal(renderer.draws.at(-1).material,'FXAAShader');
          assert.equal(p.fxaa.uniforms.tDiffuse.value,outputDraw.target.texture,'FXAA must sample the tone-mapped sRGB output');
        }
        assert.equal(renderer.draws.at(-1).target,null);
        assert(renderer.draws.filter(draw=>draw.target?.texture.name.startsWith('UnrealBloomPass')).every(draw=>!draw.target.depthBuffer));
      }
    }
  }finally{p.composer.dispose();for(const pass of p.composer.passes)pass.dispose();}
});

test('stable quality presets are bounded and changing bloom releases its targets without rebuilding the pipeline',()=>{
  assert.equal(stageQualityProfile('balanced',true).maxDpr,1.35);
  assert.equal(stageQualityProfile('high',true).maxDpr,1.75);
  assert.equal(stageQualityProfile('balanced',true).shadowSize,768);
  assert.throws(()=>stageQualityProfile('auto'),RangeError);
  const renderer=recordingRenderer(),p=createStagePostprocessing(renderer,new THREE.Scene(),new THREE.PerspectiveCamera(),{touchScreen:true,width:390,height:844});
  const passes=[...p.composer.passes],targets=[p.bloom.renderTargetBright,...p.bloom.renderTargetsHorizontal,...p.bloom.renderTargetsVertical];let releases=0;
  for(const target of targets)target.addEventListener('dispose',()=>releases++);
  p.setQualityPreset('balanced');assert.equal(releases,11);assert(!p.bloom.enabled);
  p.setQualityPreset('balanced');assert.equal(releases,11,'unchanged quality repeatedly freed targets');
  p.setQualityPreset('high');assert(p.bloom.enabled);assert.deepEqual(p.composer.passes,passes);
  p.composer.dispose();for(const pass of p.composer.passes)pass.dispose();
});
