// Actual mobile render presets and the game's own catch PNG. Controlled frame
// counts are not a physical-phone FPS benchmark; WebGL output is read back.
import assert from 'node:assert/strict';
import {writeFile} from 'node:fs/promises';
import path from 'node:path';
import {createRoutineSuite} from './routine_browser.mjs';
import {installPhotoFramebufferReference,comparePhotoPixelReference} from './photo_orientation_probe.mjs';

const suite=await createRoutineSuite(process.argv[2],process.argv[3],'render-quality');let game,run;
try{
  game=await suite.open('marc',true,{fullfx:true,viewport:{width:390,height:844},deviceScaleFactor:2});
  await game.page.evaluate(()=>{
    window.__actualCatchPhotos=[];window.__actualCatchPhotoTimings=[];
    const createURL=URL.createObjectURL;
    URL.createObjectURL=function(blob){
      const url=createURL.call(URL,blob);if(blob?.type==='image/png')__actualCatchPhotos.push(blob);return url;
    };
    const toBlob=HTMLCanvasElement.prototype.toBlob;
    HTMLCanvasElement.prototype.toBlob=function(callback,...args){
      const started=performance.now(),tracked=args[0]==='image/png'&&this.width>=300&&this.height>=300;
      const timing={width:this.width,height:this.height,synchronousMs:null,callbackWallMs:null};if(tracked)__actualCatchPhotoTimings.push(timing);
      try{return toBlob.call(this,blob=>{
        timing.callbackWallMs=performance.now()-started;
        callback?.(blob);
      },...args);}finally{timing.synchronousMs=performance.now()-started;}
    };
  });
  await game.page.evaluate(installPhotoFramebufferReference);await game.page.evaluate(comparePhotoPixelReference);
  await game.start('marina');await game.advance(1);
  const presets=[];run={kind:'Mobile DPR2 high/balanced and native catch-photo readback',presets,status:'RUNNING'};suite.report.runs.push(run);
  for(const preset of ['balanced','high','balanced']){
    await game.page.evaluate(preset=>__game.setQuality(preset),preset);
    const capture=await game.capture(`${preset}-${presets.length}`);
    const quality=await game.page.evaluate(()=>__game.quality()),pipeline=await game.page.evaluate(()=>__game.renderPipeline());
    presets.push({preset,quality,pipeline,capture});
    assert.equal(quality.preserveDrawingBuffer,false,'drawing-buffer preservation was not disabled on the actual context');
    assert.equal(quality.adaptive,false);assert.equal(quality.preset,preset);assert.equal(quality.shadowSize,preset==='high'?1024:768);
    assert.equal(quality.pixelRatio,preset==='high'?1.75:1.35);assert.deepEqual(quality.targetSize,quality.canvasSize);
    assert.equal(quality.bloom,preset==='high');assert.equal(pipeline.enabledPasses.includes('UnrealBloomPass'),preset==='high');
  }
  for(const row of presets){const dpr=row.preset==='high'?1.75:1.35;assert.deepEqual(row.quality.canvasSize,[Math.floor(390*dpr),Math.floor(844*dpr)]);}
  assert.equal(presets[1].capture.perf.total-presets[1].capture.perf.scene-(presets[0].capture.perf.total-presets[0].capture.perf.scene),13,'balanced did not remove the actual bloom draw calls');
  await game.page.evaluate(()=>{const state=window.__photoFramebufferReference;state.canvas=__game.inspectFrame().renderer.domElement;state.armed=true;});
  await game.launch(.28);await game.advance(360,'land');
  const caught=await game.read();assert.equal(caught.state,'swing');assert.equal(caught.active,1);assert.equal(caught.lives,3);
  await game.page.waitForFunction(()=>__actualCatchPhotos.length>0,null,{polling:20,timeout:30000});
  const photo=await game.page.evaluate(async()=>{
    const blob=__actualCatchPhotos.at(-1),image=await createImageBitmap(blob),state=window.__photoFramebufferReference;
    const reference=state.references.at(-1);if(!reference)throw Error('No actual default-framebuffer PBO reference observed');
    const fullCanvas=new OffscreenCanvas(image.width,image.height),full=fullCanvas.getContext('2d',{alpha:false,willReadFrequently:true});full.drawImage(image,0,0);
    const actualPixels=full.getImageData(0,0,image.width,image.height).data;
    const pixelReference=window.__comparePhotoPixelReference({width:reference.width,height:reference.height,referencePixels:reference.pixels,actualPixels});
    const flippedCanvas=new OffscreenCanvas(image.width,image.height),flipped=flippedCanvas.getContext('2d',{alpha:false,willReadFrequently:true});
    // Native 2D transform deliberately turns the decoded real PNG upside down.
    flipped.translate(0,image.height);flipped.scale(1,-1);flipped.drawImage(image,0,0);
    const deliberateFlip=window.__comparePhotoPixelReference({width:reference.width,height:reference.height,referencePixels:reference.pixels,actualPixels:flipped.getImageData(0,0,image.width,image.height).data});
    const observation={count:state.references.length,errors:[...state.errors],width:reference.width,height:reference.height,origin:reference.origin,boundary:reference.boundary,referenceReadWallMs:reference.referenceReadWallMs};state.restore();
    const canvas=new OffscreenCanvas(64,64),ctx=canvas.getContext('2d',{willReadFrequently:true});
    ctx.drawImage(image,0,0,64,64);const pixels=ctx.getImageData(0,0,64,64).data,colours=new Set();let sum=0,squared=0,opaque=0,upperBlueMinusRed=0,lowerBlueMinusRed=0;
    for(let i=0;i<pixels.length;i+=4){const l=(pixels[i]+pixels[i+1]+pixels[i+2])/3;sum+=l;squared+=l*l;if(pixels[i+3]>250)opaque++;colours.add((pixels[i]>>3)*1024+(pixels[i+1]>>3)*32+(pixels[i+2]>>3));
      const row=Math.floor(i/4/64);if(row<8)upperBlueMinusRed+=pixels[i+2]-pixels[i];if(row>=56)lowerBlueMinusRed+=pixels[i+2]-pixels[i];}
    const count=pixels.length/4,mean=sum/count;
    const data=await new Promise(resolve=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.readAsDataURL(blob);});
    return{data,width:image.width,height:image.height,bytes:blob.size,pixelReference,deliberateFlip,observation,mean,standardDeviation:Math.sqrt(squared/count-mean*mean),uniqueColourBins:colours.size,opaqueFraction:opaque/count,
      upperBlueMinusRed:upperBlueMinusRed/(64*8),lowerBlueMinusRed:lowerBlueMinusRed/(64*8),
      timingDefinition:'Test-only independent canvas observation can stall the PBO enqueue; timings include observer overhead and are not production or phone performance. toBlob counts remain fallback-only.',captureCount:__actualCatchPhotos.length,fallbackToBlobCount:__actualCatchPhotoTimings.length,captureTimings:__actualCatchPhotoTimings,app:__game.photo()};
  });
  const file=path.join(suite.out,'actual-catch-photo.png');await writeFile(file,Buffer.from(photo.data.split(',')[1],'base64'));delete photo.data;
  run.photo={file,...photo};
  assert(photo.app.hasPhoto);assert(photo.mean>20&&photo.mean<245);assert(photo.standardDeviation>15,'actual catch PNG is blank or effectively a flat colour');
  assert(photo.uniqueColourBins>128,'actual catch PNG has no real scene detail');assert(photo.opaqueFraction>.95);
  assert.equal(photo.observation.count,1,'observe exactly the actual catch-photo PBO enqueue');assert.deepEqual(photo.observation.errors,[]);
  assert.equal(photo.width,photo.observation.width);assert.equal(photo.height,photo.observation.height);
  assert(photo.pixelReference.passes,'decoded catch PNG must match the independent full-size top-left framebuffer reference');
  assert.equal(photo.deliberateFlip.passes,false,'a deliberately flipped real PNG must fail orientation validation');
  assert(photo.deliberateFlip.meanAbsoluteRGBError>=photo.pixelReference.limits.minimumVerticalSeparation,'the real scene must distinguish an upside-down PNG');
  assert(photo.app.capture,'the real app did not expose its asynchronous capture helper');
  assert.equal(photo.app.capture.mode,'pbo');assert.equal(photo.app.capture.errors,0);assert.equal(photo.app.capture.completed,1);assert.equal(photo.app.capture.busy,false);assert.equal(photo.fallbackToBlobCount,0);
  await game.page.setViewportSize({width:844,height:390});await game.advance(18);
  const landscape=await game.capture('balanced-landscape'),orientation=await game.page.evaluate(()=>__game.quality());assert.deepEqual(orientation.canvasSize,[1139,526]);assert.deepEqual(orientation.targetSize,orientation.canvasSize);
  assert.deepEqual(game.errors,[]);
  Object.assign(run,{landscape,orientation,status:'PASS'});
  await game.context.close();game=null;
}catch(error){if(run)Object.assign(run,{status:'FAIL',error:error.stack||error.message});suite.report.failures.push(error.stack||error.message);console.error(error);}
finally{await game?.context.close();await suite.finish();}
