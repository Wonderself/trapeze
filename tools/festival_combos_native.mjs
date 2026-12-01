// Root-owned GPU execution only; preparing this runner does not open a browser.
import assert from 'node:assert/strict';
import path from 'node:path';
import {pathToFileURL,fileURLToPath} from 'node:url';
import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
const args=process.argv.slice(2),opt=name=>args.find(value=>value.startsWith(name+'='))?.slice(name.length+1);
const repo=path.resolve(opt('--repo')||path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..'));
if(!args.includes('--run')){
 console.log(JSON.stringify({status:'PREPARED_ONLY_NO_BROWSER_OR_GPU',command:'node aerial-combos-native.mjs BUILT_SITE FRESH_OUTPUT --repo=REPO --run',scope:'Actual Settings selection and touch/keyboard CHAIN, two actors, all six real recipes, manual override/OPEN and real receiving grips. Controlled RAF is not hardware FPS.'}));process.exit(0);
}
assert(args[0]&&args[1],'Built site and fresh output required');
const {createRoutineSuite,TAP_HOLD,CHARGED_HOLD,validatePhysical,distance}=await import(pathToFileURL(path.join(repo,'tools/routine_browser.mjs')));
const {AERIAL_COMBOS}=await import(pathToFileURL(path.join(repo,'game3d/src/aerial-combo-catalog.js')));
const suite=await createRoutineSuite(args[0],args[1],'festival-combos');
suite.report.scope='Actual public Settings controls, native CHAIN touch/7/B, real figure requests and banks. No internal body/score/time/contact setter, fake click dispatch, interception oracle or hardware performance claim.';
suite.report.runner={file:fileURLToPath(import.meta.url),sha256:createHash('sha256').update(await readFile(fileURLToPath(import.meta.url))).digest('hex')};
const festival=game=>game.page.evaluate(()=>__game.festival());
async function choose(game,id){
 await game.menu();await game.click('#settingsBtn');
 const select=game.page.locator('#comboRecipe');assert(await select.isVisible());
 await select.selectOption(id);assert.equal(await select.inputValue(),id);
 const saved=await game.page.evaluate(()=>JSON.parse(localStorage.getItem('ts3d_festival_options_v1')||'{}'));
 assert.equal(saved.combo,id,'a real setting change was not persisted');await game.click('#settingsClose');
}
function ordered(values,wanted){let index=0;for(const value of values||[])if(value===wanted[index])index++;return index===wanted.length;}
async function finish(game,before,samples,label,{recipe=null,comboExpected=false}={}){
 samples.push(...await game.advance(360,'land'));const end=await game.read(),actual=await festival(game);
 assert.equal(end.state,'swing',label+': no receiving grip');assert.equal(end.active,before.active+1);
 assert.equal(end.lives,before.lives);assert.equal(end.netSaves,before.netSaves);
 assert(end.catchDisplacement<1e-9&&end.visualCatchCOMJump<.005,label+': COM moved at capture');
 assert(end.catchEnergyAfter<=end.catchEnergyBefore+1e-8,label+': catch injected energy');
 assert(Number.isFinite(end.catchGap)&&end.catchGap<=.035+1e-9,label+': palms missed the real bar');
 assert(distance(end.capture.comBefore,end.capture.comAfter)<1e-9);
 for(const sample of samples.filter(value=>value.state==='fly'))assert.equal(sample.score,before.score,'airborne combo received banked score');
 assert.equal(end.routine.pending.score,0);assert.equal(end.routine.banked,end.score);
 if(comboExpected){
  assert(ordered(end.routine.lastBank.figures,recipe.figures),label+': actual bank lacks both ordered figures');
  const landing=actual.combo.lastLanding;assert(landing?.completed,label+': cosmetic combo is not backed by a real bank');
  assert.equal(landing.id,recipe.id);assert.equal(landing.flightId,end.releaseCount);assert.deepEqual(landing.figures,recipe.figures);
 }
 samples.push(...await game.advance(12));const physical=validatePhysical(samples,label+' including attached absorption');
 return{end,festival:actual,physical};
}
try{
 for(const character of['marc','claire']){
  const game=await suite.open(character,true,{fullfx:true});
  try{
   for(const recipe of AERIAL_COMBOS){
    const run={kind:'native selected recipe and real two-style bank',character,id:recipe.id};suite.report.runs.push(run);
    await choose(game,recipe.id);const began=await game.start('marina');
    assert.equal((await festival(game)).combo.selected,recipe.id);
    assert.equal((await festival(game)).combo.active,null,'selection alone started a recipe');
    await game.click('#chainBtn');assert.equal((await festival(game)).combo.armed,recipe.id);
    assert.equal(await game.page.locator('#chainBtn').getAttribute('aria-pressed'),'true');
    const launch=await game.launch(recipe.airtime==='HOLD'?CHARGED_HOLD:TAP_HOLD),samples=[...launch.trace,launch.flight];
    run.result=await finish(game,launch.before,samples,character+'/'+recipe.id,{recipe,comboExpected:true});
    run.capture=await game.capture('chain-'+recipe.id);run.status='PASS';
   }
   {
    const run={kind:'explicit airborne CHAIN and keyboard7/B use the same real command',character,flights:[]};suite.report.runs.push(run);
    const recipe=AERIAL_COMBOS[0];await choose(game,recipe.id);
    for(const input of['touch','7','b']){
     await game.start('marina');const launch=await game.launch(TAP_HOLD),samples=[...launch.trace,launch.flight,...await game.advance(180,'age',.12)];
     assert.equal((await festival(game)).combo.active,null);
     if(input==='touch')await game.click('#chainBtn');else await game.page.keyboard.press(input);
     run.flights.push({input,...await finish(game,launch.before,samples,character+'/air-'+input,{recipe,comboExpected:true})});
    }
    run.status='PASS';
   }
   {
    const run={kind:'manual figure takes priority over an armed recipe',character};suite.report.runs.push(run);
    await choose(game,'orbit');await game.start('marina');await game.click('#chainBtn');await game.figure('pike');
    assert.equal((await festival(game)).combo.armed,null);
    const launch=await game.launch(TAP_HOLD),samples=[...launch.trace,launch.flight];
    run.result=await finish(game,launch.before,samples,character+'/manual-priority');
    assert(run.result.end.routine.lastBank.figures.includes('pike'));assert(!run.result.festival.combo.lastLanding?.completed);run.status='PASS';
   }
   {
    const run={kind:'native OPEN cancels an unfinished combo without inventing its second style',character};suite.report.runs.push(run);
    await choose(game,'orbit');await game.start('marina');await game.click('#chainBtn');
    const launch=await game.launch(TAP_HOLD),samples=[...launch.trace,launch.flight,...await game.advance(180,'age',.25)];
    samples.push(await game.openBody());
    run.result=await finish(game,launch.before,samples,character+'/open-cancel');
    assert(!run.result.end.routine.lastBank.figures.includes('twist'));assert(!run.result.festival.combo.lastLanding?.completed);run.status='PASS';
   }
   {
    const run={kind:'pause freezes and preserves an explicit armed combo',character};suite.report.runs.push(run);
    const recipe=AERIAL_COMBOS[0];await choose(game,recipe.id);await game.start('marina');await game.click('#chainBtn');
    const armed=(await festival(game)).combo;await game.page.keyboard.press('Escape');assert.equal((await game.read()).mode,'paused');
    await game.page.evaluate(()=>{for(let n=0;n<60;n++)__routineTick();});assert.deepEqual((await festival(game)).combo,armed);
    await game.click('#resumeBtn');const launch=await game.launch(TAP_HOLD),samples=[...launch.trace,launch.flight];
    run.result=await finish(game,launch.before,samples,character+'/pause-arm',{recipe,comboExpected:true});run.status='PASS';
   }
   assert.deepEqual(game.errors,[]);
  }catch(error){suite.report.failures.push(character+': '+error.message);suite.report.runs.push({kind:'failure',character,status:'FAIL',error:error.message,last:await game.read(),festival:await festival(game),capture:await game.capture('FAIL').catch(()=>null)});}
  finally{await game.context.close();}
 }
}catch(error){suite.report.failures.push('setup: '+error.message);}
finally{await suite.finish();}
