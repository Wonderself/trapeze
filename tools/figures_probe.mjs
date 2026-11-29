// Short visual prototype review. Actual poses, inputs and full-FX frames;
// this is not the complete acceptance suite or a hardware frame-rate claim.
import {writeFile} from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createRoutineSuite,TAP_HOLD,compactTrace,measuredBodyAxes,validatePhysical} from './routine_browser.mjs';
const suite=await createRoutineSuite(process.argv[2],process.argv[3],'figures-probe');let game;
async function portraits(game){
 const all=await game.page.evaluate(()=>[...document.querySelectorAll('canvas[data-portrait]')].map(canvas=>({character:canvas.dataset.portrait,url:canvas.toDataURL('image/png')})));
 for(const item of all)await writeFile(path.join(suite.out,`portrait-${item.character}.png`),Buffer.from(item.url.split(',')[1],'base64'));
}
try{
 for(const [character,types]of[['marc',['tuck','layout','twist']],['claire',['pike','star','corkscrew']]]){
  game=await suite.open(character,true,{fullfx:true});await portraits(game);await game.capture('phone-menu');
  console.log(`IMAGES READY ${suite.out}/touch-${character}-phone-menu.png and portrait-{marc,claire}.png`);
  for(const type of types){
   const row={kind:'real six-style visual probe',character,type,images:{}};suite.report.runs.push(row);
   try{
    await game.start('marina');assert.equal((await game.read()).routine.autoOpen,true);
    const launch=await game.launch(TAP_HOLD),samples=[...launch.trace,launch.flight];row.launch=launch.flight;
    samples.push(...await game.advance(240,'age',.08));samples.push(await game.figure(type));
    for(const [label,age]of[['entry',.30],['active',.65]]){samples.push(...await game.advance(240,'age',age));row.images[label]=await game.capture(`${type}-${label}`);samples.push(row.images[label].sample);}
    samples.push(...await game.advance(240,'remaining',.53));row.images.openStart=await game.capture(`${type}-auto-open-start`);samples.push(row.images.openStart.sample);
    samples.push(...await game.advance(10));row.images.openMiddle=await game.capture(`${type}-auto-open-middle`);samples.push(row.images.openMiddle.sample);
    samples.push(...await game.advance(360,'land'));row.contact=await game.read();row.images.catch=await game.capture(`${type}-contact`);samples.push(row.images.catch.sample);
    samples.push(...await game.advance(9));row.images.recoil=await game.capture(`${type}-recoil`);samples.push(row.images.recoil.sample);
    row.axes=measuredBodyAxes(samples.filter(s=>s.state==='fly'));row.trace=compactTrace(samples);row.end=await game.read();
    row.physical=validatePhysical(samples,'prototype native flow');assert.equal(row.end.state,'swing');assert.equal(row.end.active,1);assert(row.end.show.lastBank.figures.includes(type));row.status='PASS';
    console.log(`FIGURE ${character}/${type}: ${launch.flight.duration.toFixed(3)}s air, actual grip, ${suite.out}/touch-${character}-${type}-active.png`);
   }catch(error){row.status='FAIL';row.error=error.message;row.last=await game.read();suite.report.failures.push(`${character}/${type}: ${error.message}`);console.error(`${character}/${type}: ${error.message}`);}
  }
  assert.deepEqual(game.errors,[],'prototype produced a network, runtime or shader error');await game.context.close();game=null;
 }
 game=await suite.open('marc',false,{fullfx:true,viewport:{width:960,height:540}});await game.capture('desktop-menu960x540');
 assert.deepEqual(game.errors,[]);await game.context.close();game=null;
 // The whole scene must improve at normal viewing size as well as in portrait
 // crops. These are actual native flight frames with the full game lighting.
 game=await suite.open('marc',false,{fullfx:true,viewport:{width:1280,height:720}});
 await game.start('marina');const wideLaunch=await game.launch(TAP_HOLD),wideSamples=[...wideLaunch.trace,wideLaunch.flight];
 wideSamples.push(...await game.advance(240,'age',.08));wideSamples.push(await game.figure('layout'));
 wideSamples.push(...await game.advance(240,'age',.65));const wideActive=await game.capture('desktop-world1280x720-active');wideSamples.push(wideActive.sample);
 wideSamples.push(...await game.advance(360,'land'));const wideCatch=await game.capture('desktop-world1280x720-catch');wideSamples.push(wideCatch.sample);
 assert.equal(wideCatch.sample.active,wideLaunch.before.active+1);assert.deepEqual(game.errors,[]);
 suite.report.runs.push({kind:'full-frame desktop world composition, no crop or invented pose',character:'marc',type:'layout',launch:wideLaunch.flight,images:{active:wideActive,catch:wideCatch},physical:validatePhysical(wideSamples,'whole-scene visual probe'),status:'PASS'});
}catch(error){suite.report.failures.push(error.stack);}
finally{await game?.context.close();await suite.finish();}
