// Flow is the accessible default. Manual is an explicit, persistent choice
// that retains genuine overcommitment risk. All actions use native controls.
import assert from 'node:assert/strict';
import {createRoutineSuite,FIGURES,LEGACY_RECORDS,TAP_HOLD,CHARGED_HOLD,SAFE_OPEN_REMAINING,FLOW_OPEN_REMAINING,validatePhysical,measuredBodyAxes,compactTrace,distance} from './routine_browser.mjs';
import {verifyNativeFigureRequest,verifyQualifiedLink} from './native_figure_request_contract.mjs';
const suite=await createRoutineSuite(process.argv[2],process.argv[3],'routine-risk');
const quick=process.argv.includes('--quick'),integrationOnly=process.argv.includes('--integration-only'),preselectionOnly=process.argv.includes('--preselection-only'),responseOnly=process.argv.includes('--response-only'),responseWitnessOnly=process.argv.includes('--response-witness-only');
// Keep all14 pre-existing pure-flight phases AND the known native CI outlier.
// A small8-sample population had accidentally turned the90th percentile into
// its maximum. The failing phase must not disappear when sampling is restored.
const RESPONSE_PHASES=[0,.2,.4,.6,.8,.9,1,1.3,1.6,2,2.4,2.8,3.2,3.6,4];
const responsePhases=responseWitnessOnly?[.9]:RESPONSE_PHASES;
suite.report.scope=responseWitnessOnly?'four known CI phase.9 release witnesses; no percentile inferred from this small targeted set':responseOnly?'fixed15-phase naive Marina release grid, two hold lengths and both bodies; real timing risk replaces the retired all-phases-land contract':preselectionOnly?'targeted native preselection regression after correcting the release-gesture observation time':quick?'first native accessibility probe; full release-phase and late-risk matrix omitted':'complete Flow and explicit Manual acceptance';
suite.report.responseProtocol={definition:'Fixed naive phase/hold grid. Raw releases never wait for green; report actual catches AND misses. A public suitable release must genuinely catch.',phases:RESPONSE_PHASES,actualPhases:responsePhases,holds:[TAP_HOLD,CHARGED_HOLD],automaticTimingWaitAllowed:false};
if(integrationOnly){suite.report.scope='targeted lazy-start integration: four native shape-direction flights, four paused-mode changes with next-flight checks, and browser modifiers; full risk matrix NOT run';suite.report.responseProtocol=null;}
let currentGame=null,activeEvidence=null;
const TYPES=Object.keys(FIGURES),mean=values=>values.reduce((sum,v)=>sum+v,0)/values.length;
const angle=(a,b,c)=>{const u=a.map((v,i)=>v-b[i]),v=c.map((w,i)=>w-b[i]);return Math.PI-Math.acos(Math.max(-1,Math.min(1,u.reduce((s,w,i)=>s+w*v[i],0)/(Math.hypot(...u)*Math.hypot(...v)))));};
function shape(samples,type){
 const active=samples.filter(s=>s.state==='fly'&&s.routine.figure.type===type&&s.routine.figure.phase==='active'&&s.routine.figure.age>=.35);
 const values=active.map(s=>({knees:mean([0,1].map(i=>angle(s.joints.hips[i],s.joints.knees[i],s.joints.ankles[i]))),leg:mean([0,1].map(i=>distance(s.joints.hips[i],s.joints.ankles[i]))),hands:distance(...s.joints.hands),feet:distance(...s.joints.ankles)}));
 if(!values.length)return{samples:0,knees:null,leg:null,hands:null,feet:null};
 return{samples:active.length,knees:mean(values.map(v=>v.knees)),leg:mean(values.map(v=>v.leg)),hands:mean(values.map(v=>v.hands)),feet:mean(values.map(v=>v.feet))};
}
function checkCatch(before,end,samples,label){
 assert.equal(end.state,'swing',`${label}: no receiving grip`);assert.equal(end.active,before.active+1);assert.equal(end.lives,before.lives);assert.equal(end.netSaves,before.netSaves);
 assert(end.catchDisplacement<1e-9&&end.visualCatchCOMJump<.005,`${label}: capture moved COM`);assert(end.catchEnergyAfter<=end.catchEnergyBefore+1e-8,`${label}: catch injected energy`);
 assert(Number.isFinite(end.catchGap)&&end.catchGap<=.035+1e-9,`${label}: admission happened before actual palms reached the receiving bar`);
 assert(distance(end.capture.comBefore,end.capture.comAfter)<1e-9&&distance(end.capture.renderedBefore,end.capture.renderedAfter)<.005,`${label}: captured physical/rendered COM snapshots are discontinuous`);
 assert.equal(end.routine.pending.score,0);for(const s of samples.filter(s=>s.state==='fly'))assert.equal(s.score,before.score,'provisional aerial points entered the bank before contact');
 return validatePhysical(samples,label);
}
async function finishFlight(game,samples){samples.push(...await game.advance(360,'land'));return game.read();}
async function begin(game,hold=TAP_HOLD){await game.start('marina');const launch=await game.launch(hold);activeEvidence={launch,samples:[...launch.trace,launch.flight]};return activeEvidence;}
function completed(samples){const seen=new Set();return samples.flatMap(s=>s.routine.figure.completed||[]).filter(e=>!seen.has(e.id)&&seen.add(e.id));}
function realAxes(type,axes){
 if(type==='twist'||type==='star')assert(Math.abs(axes.twist)>5.5,`${type}: no actual full axial mesh rotation`);
 else if(type==='corkscrew')assert(Math.abs(axes.pitch)>5.5&&Math.abs(axes.twist)>5.5,'corkscrew counted without full turns on BOTH actual axes');
 else assert(Math.abs(axes.pitch)>5.5,`${type}: no actual full somersault`);
}
function openingMotion(samples,type,nominals=FIGURES[type].nominal){
 const fly=samples.filter(s=>s.state==='fly'),axes=Object.fromEntries(Object.entries(nominals).map(([axis,nominal])=>[axis,{nominal,peak:0,reverse:0}]));
 for(let i=1;i<fly.length;i++){
  const before=fly[i-1],after=fly[i],dt=after.age-before.age;if(dt<=1e-9)continue;
  if(!after.routine.autoOpen||after.routine.figureAvailable&&!after.routine.autoOpenTriggered)continue;
  const delta=measuredBodyAxes([before,after]);
  for(const[axis,m]of Object.entries(axes)){const speed=delta[axis]/dt;m.peak=Math.max(m.peak,Math.abs(speed));m.reverse=Math.max(m.reverse,-Math.sign(m.nominal)*speed);}
 }
 for(const m of Object.values(axes)){assert(m.peak<=1.35*Math.abs(m.nominal)+.05,`${type}: automatic recovery visibly sprints (${m.peak}rad/s)`);assert(m.reverse<=.2*Math.abs(m.nominal)+.05,`${type}: automatic recovery rewinds (${m.reverse}rad/s)`);}
 return axes;
}
async function flowStyle(game,type,{late=false,choiceAt=.08}={}){
 const{launch,samples}=await begin(game);assert.equal(launch.flight.routine.autoOpen,true);
 samples.push(...await game.advance(240,late?'remaining':'age',late?.58:choiceAt));
 const prior=await game.read(),disabled=await game.page.locator(FIGURES[type].selector).isDisabled(),selected=await game.figure(type);samples.push(selected);
 const accepted=selected.routine.figure.commandCount>prior.routine.figure.commandCount;
 if(!late)assert(accepted,`${type}: a normal early native choice was refused`);else if(!accepted)assert(disabled||!prior.routine.figureAvailable,'late choice was silently ignored by an enabled control');
 const end=await finishFlight(game,samples),events=completed(samples),axes=measuredBodyAxes(samples.filter(s=>s.state==='fly'));
 const row={kind:late?'Flow late choice without surprise fall':'Flow six real styles, no OPEN input',character:game.character,type,choiceAt,accepted,launch:launch.flight,end,events,axes,shape:shape(samples,type),trace:compactTrace(samples)};
 row.physical=checkCatch(launch.before,end,samples,type);
 if(accepted){
  const automatic=samples.find(s=>s.routine.autoOpenTriggered&&Number.isFinite(s.routine.figure.openRequestedAt));assert(automatic,'Flow never performed its automatic opening');
  const openAt=automatic.routine.figure.openRequestedAt,lead=launch.flight.duration-openAt;
  assert(lead>=FLOW_OPEN_REMAINING-.025&&lead<=1.05,'Flow recovery started without its promised usable landing lead');
  assert(Math.abs(openAt-automatic.routine.autoOpenAt)<=.025,'declared and actual automatic recovery boundaries disagree');
  row.openLead=lead;row.openingMotion=openingMotion(samples,type);
 }
 assert.equal(end.routine.autoOpen,true);
 if(!late){assert(end.show.lastBank.figures.includes(type),`${type}: no genuinely qualified/banked figure`);assert(events.some(e=>e.type===type&&e.qualified));realAxes(type,axes);}
 else assert.equal(events.length,0,'a last-moment button press received a fake complete figure');
 row.status='PASS';return row;
}
async function flowChain(game,hold,{first='tuck',second='twist',secondAt=.75,requireBoth=true,expectedRequest='started'}={}){
 const{launch,samples}=await begin(game,hold);samples.push(...await game.advance(240,'age',.08));samples.push(await game.figure(first));
 samples.push(...await game.advance(240,'age',secondAt));const before=await game.read(),disabled=await game.page.locator(FIGURES[second].selector).isDisabled(),chosen=await game.figure(second);samples.push(chosen);
 const request=verifyNativeFigureRequest(before,chosen,second,expectedRequest);assert.equal(disabled,expectedRequest==='rejected','the visible native control disagrees with actual link admission');
 if(expectedRequest==='queued')assert.equal(await game.page.locator(FIGURES[second].selector).getAttribute('aria-pressed'),'true','accepted link has no queued UI acknowledgement');
 const end=await finishFlight(game,samples),events=completed(samples);
 const link=expectedRequest==='queued'?verifyQualifiedLink(samples,first,second):null;
 if(expectedRequest==='rejected'){assert(events.some(e=>e.type===first&&e.qualified),'rejecting a short link interrupted the original real turn');assert(!events.some(e=>e.type===second),'a rejected link manufactured the unavailable style');assert(!end.show.lastBank.figures.includes(second));}
 if(requireBoth)for(const type of[first,second]){assert(events.some(e=>e.type===type&&e.qualified));assert(end.show.lastBank.figures.includes(type),`normal Flow flight cannot bank ${type} in its two-style chain`);}
 assert(events.every(e=>e.rotation>=Math.PI*2-.35-1e-5),'changing style credited an incomplete earlier pose');
 const nominals=expectedRequest==='rejected'?{...FIGURES[first].nominal}:{...FIGURES[first].nominal,...FIGURES[second].nominal};
 // A later body shape inherits the first somersault's direction. Its positive
 // default on a separate flight is not the direction of this ongoing flight.
 if(FIGURES[first].nominal.pitch&&expectedRequest!=='rejected')nominals.pitch=Math.sign(FIGURES[first].nominal.pitch)*Math.max(Math.abs(FIGURES[first].nominal.pitch),Math.abs(FIGURES[second].nominal.pitch||0));
 return{kind:expectedRequest==='rejected'?'Flow honestly rejects an unavailable short link and preserves the original turn':requireBoth?'Flow two styles on a normal or charged flight, no OPEN input':'Flow cross-axis transition preserves and lands inherited rotation',character:game.character,first,second,secondAt,hold,duration:launch.flight.duration,request,link,events,end,openingMotion:openingMotion(samples,first+'→'+second,nominals),physical:checkCatch(launch.before,end,samples,'accessible two-style chain'),status:'PASS'};
}
async function shapeDirection(game,types){
 const{launch,samples}=await begin(game,CHARGED_HOLD),sign=Math.sign(FIGURES[types[0]].nominal.pitch),commands=[];
 for(const[type,at]of types.map((type,index)=>[type,[.08,.35,.60][index]])){
  samples.push(...await game.advance(240,'age',at));const before=await game.read(),selected=await game.figure(type);samples.push(selected);
  const request=verifyNativeFigureRequest(before,selected,type,commands.length?'queued':'started');
  if(commands.length)assert.equal(await game.page.locator(FIGURES[type].selector).getAttribute('aria-pressed'),'true','replacement link has no queued UI acknowledgement');commands.push({...request,at:selected.age});
 }
 const end=await finishFlight(game,samples),fly=samples.filter(s=>s.state==='fly'&&s.age>=.30),link=verifyQualifiedLink(samples,types[0],types[2]),events=completed(samples);
 for(const type of[types[0],types[2]])assert(events.some(e=>e.type===type&&e.qualified),`${type}: first/final requested shape never really qualified`);
 assert(!events.some(e=>e.type===types[1]),'a replaced waiting request received fake style credit');
 let reverse=0;
 for(let i=1;i<fly.length;i++){
  const a=fly[i-1],b=fly[i],dt=b.age-a.age;if(dt<=0)continue;
  reverse=Math.max(reverse,-sign*measuredBodyAxes([a,b]).pitch/dt);
  if(Math.abs(b.routine.figure.nominalRates?.pitch||0)>.001)assert.equal(Math.sign(b.routine.figure.nominalRates.pitch),sign,'shape change inverted the declared somersault direction');
 }
 assert(reverse<=.2*10.8+.05,`changing shape reversed the actual mesh (${reverse}rad/s)`);
 assert(sign*measuredBodyAxes(fly).pitch>3,'shape-only changes did not maintain a visible forward somersault');
 return{kind:'three native requests replace the waiting shape without reversing the FIRST somersault',character:game.character,commands,link,expectedSign:sign,reverse,end,physical:checkCatch(launch.before,end,samples,'continuous somersault direction'),status:'PASS'};
}
async function flowLock(game){
 const{launch,samples}=await begin(game);samples.push(...await game.advance(240,'age',.08));samples.push(await game.figure('corkscrew'));
 samples.push(...await game.advance(240,'remaining',.40));const before=await game.read();assert.equal(before.routine.figureAvailable,false,'Flow has no clear final figure lock');
 for(const type of TYPES){assert.equal(await game.page.locator(FIGURES[type].selector).isDisabled(),true,`${type} remains active during assisted landing`);samples.push(await game.figure(type));}
 const after=await game.read();assert.equal(after.routine.figure.commandCount,before.routine.figure.commandCount,'a disabled late figure interrupted automatic opening');
 const end=await finishFlight(game,samples);return{kind:'Flow landing lock rejects six late buttons without a fall',character:game.character,end,physical:checkCatch(launch.before,end,samples,'Flow landing lock'),status:'PASS'};
}
async function flowRapidChoices(game){
 const{launch,samples}=await begin(game);
 for(let i=0;i<TYPES.length;i++){samples.push(...await game.advance(240,'age',.08+i*.18));samples.push(await game.figure(TYPES[i]));}
 const end=await finishFlight(game,samples),events=completed(samples);
 assert(events.every(e=>Number.isFinite(e.rotation)&&e.rotation>=Math.PI*2-.35-1e-5),'rapid button choices manufactured completed tricks');
 return{kind:'Flow six rapid exploratory choices stay recoverable, no fake six-style credit',character:game.character,events,end,axes:measuredBodyAxes(samples.filter(s=>s.state==='fly')),physical:checkCatch(launch.before,end,samples,'Flow exploratory choices'),status:'PASS'};
}
async function flowPreselected(game){
 await game.start('marina');await game.figure('star');assert.equal((await game.read()).routine.queuedFigure,'star','ground selection did not prepare the requested figure');
 const launch=await game.launch(TAP_HOLD),samples=[...launch.trace,launch.flight];activeEvidence={launch,samples};
 // The release gesture intentionally keeps the first100ms free before the
 // prepared shape enters. No additional player action should be necessary.
 samples.push(...await game.advance(30,'age',.12));assert.equal((await game.read()).routine.figure.type,'star','preselected figure did not enter after the release gesture');
 const end=await finishFlight(game,samples);assert(end.show.lastBank.figures.includes('star'));
 return{kind:'Flow figure selected before takeoff, no aerial QTE',character:game.character,end,axes:measuredBodyAxes(samples.filter(s=>s.state==='fly')),openingMotion:openingMotion(samples,'star'),physical:checkCatch(launch.before,end,samples,'Flow preselected figure'),status:'PASS'};
}
async function modifierCommands(game){
 const{launch,samples}=await begin(game,CHARGED_HOLD);samples.push(...await game.advance(240,'age',.08));samples.push(await game.figure('layout'));samples.push(...await game.advance(240,'age',.25));
 await game.page.locator('#tapBtn').focus();
 // Installed AFTER the application's listener: do not stop propagation or
 // change its inputs. Only suppress browser print/save/find defaults after the
 // application has already processed the real, trusted modified key event.
 await game.page.evaluate(()=>{window.__modifierProbe=[];window.__modifierDefault=e=>{if((e.ctrlKey||e.metaKey)&&['KeyS','KeyP','KeyC','KeyF','KeyL','KeyT'].includes(e.code)){__modifierProbe.push({code:e.code,ctrl:e.ctrlKey,meta:e.metaKey,trusted:e.isTrusted});e.preventDefault();}};addEventListener('keydown',__modifierDefault);});
 const before=await game.read();
 try{
  for(const modifier of['Control','Meta'])for(const key of['S','P','C','F','L','T'])await game.page.keyboard.press(`${modifier}+Key${key}`);
  const events=await game.page.evaluate(()=>__modifierProbe),after=await game.read();assert.equal(events.length,12,'browser shortcuts did not reach the real page');assert(events.every(e=>e.trusted&&(e.ctrl||e.meta)),'modifier witness used untrusted synthetic events');
  assert.equal(after.routine.figure.commandCount,before.routine.figure.commandCount,'a browser shortcut selected an aerial figure');assert.equal(after.routine.figure.type,before.routine.figure.type);assert.equal(after.releaseCount,before.releaseCount);assert.equal(after.routine.pending.trickScore,before.routine.pending.trickScore);
  await game.page.keyboard.press('Digit5');const valid=await game.read();samples.push(valid);const request=verifyNativeFigureRequest(before,valid,'star','queued');assert.equal(await game.page.locator(FIGURES.star.selector).getAttribute('aria-pressed'),'true','unmodified STAR has no queued UI acknowledgement');
  const end=await finishFlight(game,samples),link=verifyQualifiedLink(samples,'layout','star');for(const type of['layout','star'])assert(end.show.lastBank.figures.includes(type),`${type}: native unmodified link never genuinely banked`);return{request,link,kind:'twelve native Control/Meta browser commands do not trigger tricks; unmodified Digit5 still works',character:game.character,events,end,physical:checkCatch(launch.before,end,samples,'native modified keyboard commands'),status:'PASS'};
 }finally{await game.page.evaluate(()=>{removeEventListener('keydown',__modifierDefault);delete window.__modifierDefault;});}
}
async function pausedModeChange(game,initialFlow,phase){
 await game.menu();await game.setAutoOpen(initialFlow);
 const{launch,samples}=await begin(game,CHARGED_HOLD);samples.push(...await game.advance(240,'age',.08));samples.push(await game.figure('star'));
 if(phase==='active')samples.push(...await game.advance(240,'age',.60));
 else if(initialFlow)samples.push(...await game.advance(240,'remaining',.50));
 else{samples.push(...await game.advance(240,'remaining',.70));samples.push(await game.openBody());samples.push(...await game.advance(4));}
 const before=await game.read();assert.equal(before.routine.figure.phase,phase);assert.equal(before.routine.autoOpen,initialFlow);
 const changed=await game.setAutoOpen(!initialFlow);samples.push(changed);assert.equal(changed.state,'fly');assert.equal(changed.routine.autoOpen,initialFlow);assert.equal(changed.routine.autoOpenPreference,!initialFlow);assert.equal(changed.age,before.age,'a paused setting change advanced flight time');
 if(!initialFlow&&phase==='active'){samples.push(...await game.advance(240,'remaining',.65));samples.push(await game.openBody());}
 const end=await finishFlight(game,samples),physical=checkCatch(launch.before,end,samples,'paused Flow/Manual mode change');
 for(const s of samples.filter(s=>s.state==='fly'))assert.equal(s.routine.autoOpen,initialFlow,'a saved preference switched the current flight motor');
 const next=await game.launch(TAP_HOLD),nextSamples=[...next.trace,next.flight];assert.equal(next.flight.routine.autoOpen,!initialFlow,'saved mode was not applied at the next real launch');const nextEnd=await finishFlight(game,nextSamples);
 return{kind:'native pause settings changes next flight, including opening in both directions',character:game.character,initialFlow,phase,before,changed,end,physical,next:nextEnd,nextPhysical:checkCatch(next.before,nextEnd,nextSamples,'next flight uses saved mode'),status:'PASS'};
}
async function manualStyle(game,type,remaining){
 const{launch,samples}=await begin(game,CHARGED_HOLD);assert.equal(launch.flight.routine.autoOpen,false);
 samples.push(...await game.advance(240,'age',.08));samples.push(await game.figure(type));
 if(remaining!==null){samples.push(...await game.advance(300,'remaining',remaining===.45?SAFE_OPEN_REMAINING:remaining+1/60+.0001));const before=await game.read();if(remaining>=.45)assert(before.duration-before.age>=remaining);samples.push(await game.openBody());}
 const end=await finishFlight(game,samples),events=completed(samples),axes=measuredBodyAxes(samples.filter(s=>s.state==='fly'));
 const row={kind:'Explicit Manual opening and chosen risk',character:game.character,type,remaining,end,events,axes,trace:compactTrace(samples)};
 assert(!samples.some(s=>s.routine.autoOpenTriggered),'Manual secretly used Flow opening');
 if(remaining!==null&&remaining>=.45){row.physical=checkCatch(launch.before,end,samples,'Manual safe OPEN');assert(end.show.lastBank.figures.includes(type));realAxes(type,axes);}
 else{
  assert(['fumble','water'].includes(end.state),'Manual overcommitment never creates a real miss');assert.equal(end.active,launch.before.active);assert.equal(end.score,launch.before.score);assert.equal(end.routine.pending.score,0);assert.equal(end.show.figuresLanded,0);
  row.physical=validatePhysical(samples,'Manual overcommitment',{allowFall:true});row.frame=await game.capture(`${type}-${remaining===null?'manual-no-open':'manual-late'}-fall`);
  await game.press();await game.advance(30,'recovered');row.retry=await game.read();assert.equal(row.retry.state,'swing');assert.equal(row.retry.score,launch.before.score);assert.equal(row.retry.lives,3);assert.equal(row.retry.netSaves,1);
 }
 const repeated=events.filter(e=>e.type===type);if(repeated.length>1)assert(repeated[1].points<repeated[0].points,'completed repeated turns have no score decay');
 row.status='PASS';return row;
}
async function releaseResponse(game,{show='marina',phase,hold,photo=false}){
 await game.start(show);await game.advance(Math.round(phase*60));const l=await game.launchRaw(hold),samples=[...l.trace,l.flight];activeEvidence={launch:l,samples};
 assert(l.held[0].routine.charging&&l.held[0].routine.holdAge>0,'the first held frame did not acknowledge the real primary press');
 assert(hold===CHARGED_HOLD?l.released.routine.launchEffort>=.98:l.released.routine.launchEffort<.15,'raw hold no longer matches the advertised charge dose');
 assert.equal(l.released.frame,l.beforeRelease.frame,'release waited for a future animation/timing phase');
 assert.equal(l.flight.routine.lastLaunchWait,0,'raw release was queued until green');
 assert.equal(l.flight.routine.figure.type,null);assert.equal(l.flight.routine.autoOpen,true);
 let frame=null;if(photo){frame=await game.capture(`naive-phase-${phase}-hold-${hold}`);samples.push(frame.sample);}
 samples.push(...await game.advance(600,'land'));const end=await game.read(),caught=end.state==='swing';
 let physical;
 if(caught)physical=checkCatch(l.before,end,samples,'fixed naive release happened to make a physical catch');
 else{assert(['fumble','water'].includes(end.state));assert.equal(end.active,l.before.active);assert.equal(end.score,l.before.score);assert.equal(end.routine.pending.score,0);assert.equal(end.show.falls,l.before.show.falls+1);physical=validatePhysical(samples,'raw timing miss',{allowFall:true});}
 if(l.releaseTiming.suitable)assert(caught,'the public green predicate offered an unrecoverable launch');
 return{kind:'fixed naive release, actual risk observed without gauge waiting',character:game.character,show,phase,hold,grade:l.releaseTiming.grade,cursor:l.releaseTiming.cursor,suitable:l.releaseTiming.suitable,outcome:caught?'caught':'missed',duration:l.flight.duration,launchEffort:l.flight.routine.launchEffort,releaseTiming:l.flight.routine.lastReleaseTiming,end,frame,physical,status:'PASS'};
}
async function timingMistake(game,grade,hold=CHARGED_HOLD){
 await game.start('marina');const before=await game.read(),samples=[];
 const waitBad=()=>game.page.evaluate(grade=>{const trace=[];for(let i=0;i<720;i++){const sample=__routineRead(),t=sample.timing;if(t.ready&&t.grade===grade&&(grade==='early'?t.cursor<=.06:t.cursor>=.60))return trace;__routineTick();trace.push(__routineRead());}throw new Error('No clear '+grade+' phase');},grade);
 if(hold<CHARGED_HOLD)samples.push(...await waitBad());
 await game.down();samples.push(...await game.advance(Math.max(1,Math.round(hold*60))));
 if(hold>=CHARGED_HOLD)samples.push(...await waitBad());
 const offered=await game.read();assert.equal(offered.timing.suitable,false);assert.equal(offered.timing.grade,grade);await game.up();const released=await game.read();samples.push(released);
 assert.equal(released.state,'fly','a mistimed action waited for the green window');assert.equal(released.routine.lastReleaseTiming.grade,grade);assert.equal(released.routine.figure.type,null);assert.equal(released.routine.autoOpen,true);
 const image=await game.capture(grade+'-'+hold+'-ordinary-Flow-release');samples.push(image.sample,...await game.advance(600,'land'));const end=await game.read();
 assert(['fumble','water'].includes(end.state),grade+' timing could not cause an actual miss');assert.equal(end.score,before.score);assert.equal(end.active,before.active);assert.equal(end.netSaves,before.netSaves);assert.equal(end.routine.pending.score,0);assert.equal(end.show.falls,before.show.falls+1);
 return{kind:'EARLY/LATE ordinary open-body release really misses in DEFAULT Flow',character:game.character,grade,hold,actualHold:offered.routine.holdAge,offered:offered.timing,consumed:released.routine.lastReleaseTiming,end,image,physical:validatePhysical(samples,grade+' actual miss',{allowFall:true}),status:'PASS'};
}

async function record(label,fn){activeEvidence=null;try{const row=await fn();suite.report.runs.push(row);return row;}catch(error){suite.report.failures.push(`${label}: ${error.message}`);suite.report.runs.push({kind:label,status:'FAIL',error:error.message,launch:activeEvidence?.launch,trace:activeEvidence?compactTrace(activeEvidence.samples):null,last:currentGame?await currentGame.read().catch(()=>null):null,frame:currentGame?await currentGame.capture(label.replaceAll('/','-')+'-FAIL').catch(()=>null):null});console.error(`${label}: ${error.message}`);return null;}}
try{
 for(const character of['marc','claire']){
  const game=currentGame=await suite.open(character,true);
  try{
   assert.equal((await game.menuState()).autoOpenPreference,true,'a fresh install must default to accessible Flow');
   if(integrationOnly){
    for(const types of[['tuck','pike','layout'],['layout','pike','tuck']])await record(`${character}/Flow shape direction ${types.join('/')}`,()=>shapeDirection(game,types));
    if(character==='marc'){
     await record('native browser modifier commands',()=>modifierCommands(game));
     for(const initialFlow of[true,false])for(const phase of['active','opening'])await record(`native paused mode change ${initialFlow}/${phase}`,()=>pausedModeChange(game,initialFlow,phase));
    }
    assert.deepEqual(await game.legacy(),LEGACY_RECORDS);assert.deepEqual(game.errors,[]);continue;
   }
   if(preselectionOnly){await record(`${character}/Flow preselected figure`,()=>flowPreselected(game));assert.deepEqual(await game.legacy(),LEGACY_RECORDS);assert.deepEqual(game.errors,[]);continue;}
   if(!quick||responseOnly||responseWitnessOnly){
   const response=[];
   for(const phase of responsePhases)for(const hold of[TAP_HOLD,CHARGED_HOLD]){
    const row=await record(`${character}/release/${phase}/${hold}`,()=>releaseResponse(game,{phase,hold,photo:responseWitnessOnly}));if(row)response.push(row);
   }
   await record(`${character}/naive timing outcomes`,async()=>{
    assert.equal(response.length,responsePhases.length*2);const catches=response.filter(row=>row.outcome==='caught').length,misses=response.length-catches;
    const grades=Object.fromEntries(['early','good','perfect','late'].map(grade=>[grade,response.filter(row=>row.grade===grade).length]));
    if(!responseWitnessOnly){assert(catches>0,'fixed naive inputs never found an available good window');assert(misses>0,'fixed naive inputs still succeed automatically at every phase');}
    console.log(`TIMING naive ${character}: ${catches} catches, ${misses} actual misses / ${response.length}`);
    return{kind:'observed naive timing outcomes, not a guaranteed-win policy',character,samples:response.length,catches,misses,catchRate:catches/response.length,grades,status:'PASS'};
   });
   }
   if(responseOnly||responseWitnessOnly){assert.deepEqual(await game.legacy(),LEGACY_RECORDS);assert.deepEqual(game.errors,[]);continue;}
   for(const grade of['early','late'])for(const hold of[TAP_HOLD,CHARGED_HOLD])await record(`${character}/default Flow timing ${grade}/${hold}`,()=>timingMistake(game,grade,hold));
   const identities={};for(const type of TYPES){const row=await record(`${character}/Flow/${type}`,()=>flowStyle(game,type));if(row)identities[type]=row;}
   if(Object.keys(identities).length===6)console.log(`RISK ${character}: six Flow styles landed with bounded actual recovery motion`);
   if(!quick)for(let i=0;i<TYPES.length;i++){const type=TYPES[i],choiceAt=[.35,.70,.85][i%3];await record(`${character}/Flow naive/${type}/${choiceAt}`,()=>flowStyle(game,type,{choiceAt}));}
   for(const hold of quick?[TAP_HOLD]:[TAP_HOLD,CHARGED_HOLD])await record(`${character}/Flow chain/${hold}`,()=>flowChain(game,hold));
   for(const[first,second,secondAt,expectedRequest]of[['twist','pike',.75,'started'],['layout','twist',.50,'queued'],['star','tuck',.50,'rejected']])await record(`${character}/Flow inherited ${first}/${second}`,()=>flowChain(game,TAP_HOLD,{first,second,secondAt,expectedRequest,requireBoth:false}));
   for(const types of[['tuck','pike','layout'],['layout','pike','tuck']])await record(`${character}/Flow shape direction ${types.join('/')}`,()=>shapeDirection(game,types));
   for(const type of quick?['star']:['star','corkscrew'])await record(`${character}/Flow late/${type}`,()=>flowStyle(game,type,{late:true}));
   await record(`${character}/Flow exploratory buttons`,()=>flowRapidChoices(game));
   await record(`${character}/Flow preselected figure`,()=>flowPreselected(game));
   await record(`${character}/Flow lock`,()=>flowLock(game));
   if(character==='marc')await record('native browser modifier commands',()=>modifierCommands(game));
   if(character==='marc')for(const initialFlow of[true,false])for(const phase of['active','opening'])await record(`native paused mode change ${initialFlow}/${phase}`,()=>pausedModeChange(game,initialFlow,phase));
   await record(`${character}/six real silhouettes`,async()=>{
    assert.equal(Object.keys(identities).length,6);const shapeOf=t=>identities[t].shape;
    assert(shapeOf('layout').leg>shapeOf('tuck').leg+.25,'LAYOUT and FLIP have the same leg silhouette');
    assert(shapeOf('tuck').knees>shapeOf('pike').knees+.6,'PIKE is just another bent-knee tuck');
    assert(shapeOf('star').hands>shapeOf('twist').hands+.35&&shapeOf('star').feet>shapeOf('twist').feet+.25,'STAR does not visibly spread both arms and legs');
    for(const type of['tuck','pike','layout'])assert(Math.sign(identities[type].axes.pitch)===Math.sign(FIGURES[type].nominal.pitch),`${type}: its first selected somersault ignored the intended initial direction`);
    return{kind:'six distinguishable articulated silhouettes',character,shapes:Object.fromEntries(TYPES.map(type=>[type,shapeOf(type)])),status:'PASS'};
   });
   await game.menu();await game.setAutoOpen(false);const saved=await game.page.evaluate(()=>localStorage.getItem('ts3d_autoopen'));assert(saved!=null,'Manual choice was not stored');
   await game.reload();assert.equal((await game.menuState()).autoOpenPreference,false,'native Manual choice did not survive reload');
   for(const type of TYPES)for(const remaining of quick?[.45]:[.45,null])await record(`${character}/Manual/${type}/${remaining}`,()=>manualStyle(game,type,remaining));
   if(quick){for(const type of['tuck','corkscrew'])await record(`${character}/Manual/${type}/no-open`,()=>manualStyle(game,type,null));}
   else for(const type of['tuck','star','corkscrew'])await record(`${character}/Manual late/${type}`,()=>manualStyle(game,type,.06));
   await game.menu();await game.setAutoOpen(true);await game.reload();assert.equal((await game.menuState()).autoOpenPreference,true,'Flow choice did not survive reload');
   assert.deepEqual(await game.legacy(),LEGACY_RECORDS);assert.deepEqual(game.errors,[]);
  }catch(error){suite.report.failures.push(`${character}: ${error.message}`);}
  finally{await game.context.close();}
 }
}catch(error){suite.report.failures.push(`setup: ${error.message}`);}
finally{await suite.finish();}
