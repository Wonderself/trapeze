// Shared native-input harness for the 29 November routine loop. It never uses
// an internal launch planner, a safe-open flag or a catch-ready flag to press.
// Browser creation is explicit: importing this module cannot occupy the GPU.
import assert from 'node:assert/strict';
import {mkdir,readFile,writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import path from 'node:path';
import {launchChromium,startStaticServer} from './browser_helpers.mjs';

export const SHOWS=[{id:'marina',start:0,end:6},{id:'airshow',start:12,end:20},{id:'regatta',start:26,end:36}];
export const FIGURES={tuck:{selector:'#flipBtn',key:'Digit1'},layout:{selector:'#layoutBtn',key:'Digit2'},twist:{selector:'#twistBtn',key:'Digit3'}};
// Deliberately below a new show score: a regression that still writes legacy
// personal-bests must be observable, not hidden by an unbeatable sentinel.
export const LEGACY_RECORDS={ts3d_high:'17',ts3d_combo:'1',ts3d_medals:'[0,0,0,0]'};
// Stop on the last displayed frame BEFORE the promised450ms safety boundary.
// A ceil-to-frame advance targeting exactly.45 could otherwise press at.433s.
export const SAFE_OPEN_REMAINING=.45+1/60+.0001;
export const distance=(a,b)=>Math.hypot(...a.map((v,i)=>v-b[i]));
export const compactTrace=samples=>samples.map(s=>({frame:s.frame,state:s.state,active:s.active,age:s.age,duration:s.duration,position:s.position,ballistic:s.ballistic,
  bodyQuaternion:s.bodyQuaternion,joints:s.joints,figure:s.routine.figure.type,opening:s.routine.figure.opening,pending:s.routine.pending.score,banked:s.routine.banked,handError:s.handError,comError:s.comError}));
export function qMultiply(a,b){return[a[3]*b[0]+a[0]*b[3]+a[1]*b[2]-a[2]*b[1],a[3]*b[1]-a[0]*b[2]+a[1]*b[3]+a[2]*b[0],a[3]*b[2]+a[0]*b[1]-a[1]*b[0]+a[2]*b[3],a[3]*b[3]-a[0]*b[0]-a[1]*b[1]-a[2]*b[2]];}
export function measuredTurns(samples){
  const signed=[0,0,0];let travel=0;
  for(let i=1;i<samples.length;i++){
    const a=samples[i-1].bodyQuaternion,b=samples[i].bodyQuaternion;if(!a||!b)continue;
    let q=qMultiply([-a[0],-a[1],-a[2],a[3]],b);const norm=Math.hypot(...q);q=q.map(v=>v/norm);if(q[3]<0)q=q.map(v=>-v);
    const half=Math.acos(Math.max(-1,Math.min(1,q[3]))),s=Math.sin(half);if(s<1e-8)continue;
    const angle=2*half;travel+=angle;for(let k=0;k<3;k++)signed[k]+=angle*q[k]/s;
  }return{signed,travel};
}
export function validatePhysical(samples,label,{allowFall=false}={}){
  let ballisticError=0,palms=0,com=0;
  for(const sample of samples){
    assert(sample.position.every(Number.isFinite),`${label}: non-finite COM`);
    if(sample.state==='fly'){
      const b=sample.ballistic,t=b.age;
      const expected=[b.origin[0]+b.velocity[0]*t+.5*b.wind*t*t,b.origin[1]+b.velocity[1]*t-.5*b.gravity*t*t,b.origin[2]];
      ballisticError=Math.max(ballisticError,distance(expected,sample.position));
    }
    if(sample.state==='swing'){
      palms=Math.max(palms,sample.handError);com=Math.max(com,sample.comError);
      assert(sample.handError<=.001,`${label}: attached palms ${sample.handError}m exceed1mm at frame${sample.frame}/bar${sample.active}`);assert(sample.comError<=.005,`${label}: rendered COM ${sample.comError}m exceeds5mm at frame${sample.frame}/bar${sample.active}`);
    }
    if(!allowFall)assert(!['fumble','water'].includes(sample.state),`${label}: an offered safe action missed`);
  }
  assert(ballisticError<1e-6,`${label}: flight COM homed or teleported (${ballisticError}m)`);
  return{ballisticError,maxPalmError:palms,maxCOMError:com};
}

export async function createRoutineSuite(siteArg,outArg,name){
  const site=path.resolve(siteArg||'_site'),out=path.resolve(outArg||`game3d/test/out/${name}`);
  await mkdir(out,{recursive:true});const html=await readFile(path.join(site,'index.html'),'utf8');
  const bundle=html.match(/src="\.\/(assets\/[^"\s]+\.js)"/)?.[1];assert(bundle,'immutable built entry required');
  const report={name,definition:'Native inputs at declared times. Fixed60Hz simulation clock is not hardware FPS or a human playtest. Figure motion is measured from real scene nodes.',site,bundle,bundleSHA256:createHash('sha256').update(await readFile(path.join(site,bundle))).digest('hex'),runs:[],failures:[]};
  const started=Date.now(),server=await startStaticServer(site);let browser;
  try{browser=await launchChromium({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});}
  catch(error){await server.close();throw error;}
  async function open(character='marc',touch=true,{fullfx=false,landscape=false,viewport=null,initialStorage={}}={}){
    const context=await browser.newContext({viewport:viewport||(landscape?{width:844,height:390}:touch?{width:390,height:844}:{width:1280,height:800}),hasTouch:touch,isMobile:touch,serviceWorkers:'block'});
    await context.addInitScript(legacy=>{
      // Seed a fresh scenario once. Reloads must preserve real app writes so
      // storage-recovery and persistence checks cannot be reset by the harness.
      if(!sessionStorage.getItem('__routineStorageSeeded')){
        for(const[k,v]of Object.entries(legacy)){if(v==null)localStorage.removeItem(k);else localStorage.setItem(k,String(v));}
        sessionStorage.setItem('__routineStorageSeeded','1');
      }
      let now=0,id=0;const callbacks=new Map();
      requestAnimationFrame=fn=>{callbacks.set(++id,fn);return id;};cancelAnimationFrame=key=>callbacks.delete(key);
      window.__routineFrame=0;window.__routineInputs=[];
      window.__routineTick=()=>{if(!now)now=performance.now();now+=1000/60;__routineFrame++;const list=[...callbacks.values()];callbacks.clear();for(const fn of list)fn(now);};
      window.__routineRead=()=>{
        const s=__game.state(),m=__game.motion(),r=__game.routine(),programme=__game.showProgramme(),frame=__game.inspectFrame(),rig=frame.hero.userData.skeleton;
        frame.hero.updateWorldMatrix(true,true);const p=frame.hero.position.clone(),q=frame.hero.quaternion.clone();
        const points=nodes=>(nodes||[]).map(node=>node.getWorldPosition(p.clone()).toArray());
        // Freeze each sampled frame now. Some debug APIs expose live metadata
        // (notably lastRing), which the actual catch legitimately updates later.
        return structuredClone({frame:__routineFrame,mode:s.mode,state:s.state,active:s.active,score:s.score,lives:s.lives,netSaves:s.netSaves,releaseCount:s.releaseCount,
          position:[m.com.x,m.com.y,m.com.z||0],measuredCOM:m.measuredCOM,ballistic:m.ballistic,age:m.flightT,duration:m.duration,
          routine:r,show:programme.snapshot,result:programme.result,progress:programme.progress,
          bodyQuaternion:rig.body.getWorldQuaternion(q).toArray(),joints:{hips:points(rig.hips),knees:points(rig.knees),ankles:points(rig.ankles),hands:points(frame.hero.userData.hands)},
          handError:Math.max(...m.rig.handErrors),comError:m.rig.comError,catchDisplacement:m.catchDisplacement,visualCatchCOMJump:m.visualCatchCOMJump,
          catchEnergyBefore:m.catchEnergyBefore,catchEnergyAfter:m.catchEnergyAfter,primaryLabel:document.getElementById('tapBtn').innerText.trim(),
          receiver:frame.receiver.getWorldPosition(p.clone()).toArray(),encounter:__game.encounter?.(),water:__game.waterFall?.()});
      };
      for(const type of['pointerdown','pointerup','click','keydown','keyup'])addEventListener(type,event=>{
        if(window.__game)__routineInputs.push({frame:__routineFrame,type,target:event.target?.closest?.('button')?.id||event.target?.id||null,code:event.code||null,detail:event.detail??null,repeat:!!event.repeat});
      },true);
    },{...LEGACY_RECORDS,...initialStorage});
    const page=await context.newPage(),errors=[];
    page.on('pageerror',error=>errors.push(error.message));page.on('console',message=>{if(message.type()==='error')errors.push(message.text());});
    await page.goto(server.origin+(fullfx?'/?capture':'/?lowfx'),{timeout:60000});await page.waitForFunction(()=>!!window.__game,null,{polling:20});
    await page.evaluate(()=>{__game.skipIntro();__game.setRender(false);});
    let ready;const deadline=Date.now()+60000;
    do{
      ready=await page.evaluate(()=>{__routineTick();__routineTick();return{fonts:document.fonts.status,textures:document.documentElement.dataset.characterTextures,portraits:document.documentElement.dataset.portraits};});
      if(ready.fonts==='loaded'&&ready.textures==='ready'&&ready.portraits==='ready')break;
      await page.waitForTimeout(20);
    }while(Date.now()<deadline);
    assert(ready.fonts==='loaded'&&ready.textures==='ready'&&ready.portraits==='ready','real fonts, native assets and portraits must be ready');
    const cdp=touch?await context.newCDPSession(page):null,read=()=>page.evaluate(()=>__routineRead());
    const advance=(count,stop='',target=0)=>page.evaluate(({count,stop,target})=>{
      const trace=[];
      for(let i=0;i<count;i++){
        const current=__routineRead();
        if(stop==='fly'&&current.state==='fly')break;
        if(stop==='land'&&current.state!=='fly')break;
        if(stop==='age'&&(current.state!=='fly'||current.age>=target))break;
        if(stop==='remaining'&&(current.state!=='fly'||current.duration-current.age<=target))break;
        if(stop==='impact'&&current.water?.impacted)break;
        if(stop==='bite'&&current.water?.impacted&&current.water.events?.bite)break;
        if(stop==='recovered'&&(current.state==='swing'||current.mode!=='playing'))break;
        __routineTick();const sample=__routineRead();trace.push(sample);if(sample.mode!=='playing')break;
      }return trace;
    },{count,stop,target});
    const down=async(selector='#tapBtn',key='Space')=>{
      if(!touch){await page.keyboard.down(key);return;}
      const b=await page.locator(selector).boundingBox();assert(b,`${selector} must be visible`);
      await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:b.x+b.width/2,y:b.y+b.height/2,id:0}]});
    };
    const up=async(key='Space')=>touch?cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]}):page.keyboard.up(key);
    const press=async(selector='#tapBtn',key='Space')=>{await down(selector,key);await up(key);return read();};
    const click=async selector=>touch?page.locator(selector).tap({force:true}):page.locator(selector).click({force:true});
    async function menu(){
      const mode=await page.evaluate(()=>__game.state().mode);
      if(mode==='playing')await click('#pauseBtn');
      if((await page.evaluate(()=>__game.state().mode))==='paused')await click('#pauseMenuBtn');
      else if(await page.locator('#againBtn').isVisible()){
        if(await page.locator('#entry').count()&&await page.locator('#entry').evaluate(e=>!e.classList.contains('hidden'))){await page.locator('#entryInput').fill('QA');await click('#entryOk');}
        await click('#againBtn');
      }
    }
    async function start(show='marina'){
      await menu();await click(`.pick[data-char="${character}"]`);await click(`#showChoices [data-show="${show}"]`);await click('#playBtn');
      const sample=await read();assert.equal(sample.show.id,show,'native selected show ignored');assert.equal(sample.state,'swing');assert.equal(sample.show.status,'running');return sample;
    }
    async function launch(hold=.02){
      const before=await read();assert.equal(before.state,'swing');await down();
      const held=await advance(Math.max(1,Math.round(hold*60)));await up();const released=await read();
      const waiting=released.state==='fly'?[]:await advance(60*4,'fly'),flight=await read();
      assert.equal(flight.state,'fly','released launch did not take off');assert.equal(flight.releaseCount,before.releaseCount+1);
      return{before,held,released,flight,trace:[...held,...waiting]};
    }
    const figure=type=>{assert(FIGURES[type],`unknown figure ${type}`);return press(FIGURES[type].selector,FIGURES[type].key);};
    const openBody=()=>press('#tapBtn','Space');
    const capture=async name=>{
      await page.evaluate(()=>{__game.setRender(true);__routineTick();__game.setRender(false);});
      const file=path.join(out,`${touch?'touch':'keyboard'}-${character}-${name}.png`);await page.screenshot({path:file});
      return{file,sample:await read(),resources:await page.evaluate(()=>__game.resourceStats?.()),perf:await page.evaluate(()=>__game.perf())};
    };
    const legacy=()=>page.evaluate(keys=>Object.fromEntries(keys.map(key=>[key,localStorage.getItem(key)])),Object.keys(LEGACY_RECORDS));
    return{context,page,errors,character,touch,read,advance,down,up,press,click,menu,start,launch,figure,openBody,capture,legacy};
  }
  async function finish(){
    report.elapsedSeconds=(Date.now()-started)/1000;report.status=report.failures.length?'FAIL':'PASS';await writeFile(path.join(out,`${name}.json`),JSON.stringify(report,null,2));
    await browser.close();await server.close();console.log(JSON.stringify({name,status:report.status,bundle,elapsedSeconds:report.elapsedSeconds,runs:report.runs.map(r=>({kind:r.kind,character:r.character,status:r.status,error:r.error})),failures:report.failures,report:path.join(out,`${name}.json`)},null,2));
    assert.equal(report.failures.length,0,`${name} failed`);
  }
  return{report,open,finish,out};
}
