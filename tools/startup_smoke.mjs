// A slow decorative asset must not hold the actual Play controls hostage.
import assert from 'node:assert/strict';
import {mkdir,writeFile} from 'node:fs/promises';
import path from 'node:path';
import {launchChromium,startStaticServer} from './browser_helpers.mjs';
const root=path.resolve(process.argv[2]||'_site'),out=path.resolve(process.argv[3]||'game3d/test/out/startup');
const server=await startStaticServer(root),browser=await launchChromium({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
let release;const gate=new Promise(resolve=>{release=resolve;});
const errors=[],report={status:'FAIL',scenario:'HDR delayed until after a real Play click'};
try{
 const context=await browser.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,serviceWorkers:'block'});
 await context.route('**/textures/coast/dusk-light.hdr',async route=>{await gate;await route.continue();});
 const page=await context.newPage();page.on('pageerror',error=>errors.push(error.message));
 await page.goto(server.origin+'/?lowfx',{waitUntil:'domcontentloaded',timeout:60000});
 await page.waitForFunction(()=>!!window.__game,null,{timeout:60000});
 await page.evaluate(()=>{__game.skipIntro();__game.setRender(false);});
 await page.waitForFunction(()=>document.documentElement.dataset.characterTextures==='ready'&&!document.getElementById('playBtn').disabled,null,{timeout:60000});
 report.beforePlay=await page.evaluate(()=>({assets:document.documentElement.dataset.gameAssets,characters:document.documentElement.dataset.characterTextureCount,lighting:document.documentElement.dataset.coastalLighting}));
 assert.equal(report.beforePlay.assets,'loading');assert.equal(report.beforePlay.characters,'10');assert.notEqual(report.beforePlay.lighting,'ready');
 await page.locator('#playBtn').click({force:true});
 report.afterPlay=await page.evaluate(()=>__game.state());assert.equal(report.afterPlay.mode,'playing');
 release();await page.waitForFunction(()=>document.documentElement.dataset.gameAssets==='ready',null,{timeout:60000});
 assert.deepEqual(errors,[]);report.status='PASS';report.errors=errors;await context.close();
}catch(error){report.error=error.stack||error.message;process.exitCode=1;}
finally{release();await browser.close();await server.close();await mkdir(out,{recursive:true});await writeFile(path.join(out,'startup.json'),JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify(report));}
