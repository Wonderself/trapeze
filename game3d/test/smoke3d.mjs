// Headless WebGL smoke test — Session 3D-1 criteria (a)-(f), 3D-2 (g) 3D menu,
// 3D-3 (h) 4 worlds + safety net + full traversal, 3D-4 (d/e/f/j) endless+records+audio,
// 3D-5 (k) gamepad mapping + full-name entry (up to 20 chars, real text field) + persistent top-10 leaderboard,
// 3D-8 (r/s/t) world leaderboard: inert when unconfigured, mocked Supabase GET/POST, silent fallback.
// Environment-agnostic: resolves playwright + paths so it runs anywhere.
import { fileURLToPath } from 'node:url';
import { mkdirSync, existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { launchChromium, startStaticServer } from '../../tools/browser_helpers.mjs';

const scriptDir = fileURLToPath(new URL('.', import.meta.url));
const DIST = process.env.TRAPEZE_DIST ? path.resolve(process.env.TRAPEZE_DIST) : path.resolve(scriptDir, '../dist');

let OUT = process.env.DELIVER_DIR || path.join(scriptDir, 'out');
try { mkdirSync(OUT, { recursive: true }); } catch { OUT = path.join(scriptDir, 'out'); mkdirSync(OUT, { recursive: true }); }
if (!existsSync(DIST)) { console.log('HARNESS ERROR: build missing at ' + DIST + ' (run npm run build)'); process.exit(4); }

const srv = await startStaticServer(DIST);
const origin = srv.origin;

const errors = [];
const results = {};
let code = 0;
let browser;
try {
  browser = await launchChromium({
    args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--enable-webgl', '--autoplay-policy=no-user-gesture-required']
  });
  console.log('CHECK saved records and first load');
  // Exercise malformed saved records against the actual built bundle in an isolated profile.
  const savedContext = await browser.newContext({ viewport: { width: 390, height: 844 } });
  await savedContext.addInitScript(() => {
    localStorage.setItem('ts3d_medals', 'null');
    localStorage.setItem('ts3d_board', JSON.stringify([null, { i: 'BROKEN' },
      { i: '<img src=x onerror=alert(1)>', s: 100 }]));
  });
  const savedPage = await savedContext.newPage();
  const savedErrors = [];
  savedPage.on('pageerror', error => savedErrors.push(error.message));
  await savedPage.goto(`${origin}/index.html?lowfx`, { waitUntil: 'load' });
  await savedPage.waitForFunction(() => !!window.__game, null, { timeout: 15000 });
  results.v_saved = await savedPage.evaluate(() => {
    window.__game.skipIntro(); window.__game.setRender(false);
    return { menu: !document.getElementById('menu').classList.contains('hidden'),
      medals: window.__game.records().medals, rows: document.querySelectorAll('#menuBoard .bRow').length,
      injectedElements: document.querySelectorAll('#menuBoard img, #menuBoard script').length };
  });
  results.v_saved.errors = savedErrors;
  await savedPage.screenshot({ path: `${OUT}/3d-audit-saved-records.png`, timeout: 60000 });
  await savedContext.close();

  const page = await browser.newPage({ viewport: { width: 960, height: 560 } });
  page.on('console', m => { if (m.type() === 'error') errors.push('console: ' + m.text() + ' [' + ((m.location() && m.location().url) || '') + ']'); });
  page.on('pageerror', e => errors.push('pageerror: ' + e.message));
  await page.addInitScript(()=>{
    // Positive-route driver presses a fresh GRAB a quarter-second before
    // contact. Separate negative cases deliberately never call this helper.
    window.__catchCentral=()=>{
      if(!window.__game)return false;
      const state=__game.state(),control=__game.catchControl();
      if(state.state==='fly'&&!control.armed&&__game.motion().flightT>=Math.max(control.openAt,control.closeAt-.23)&&__game.motion().flightT<=control.closeAt){__game.action();return true;}
      return false;
    };
  });


  await page.goto(`${origin}/index.html`, { waitUntil: 'load' });

  // ---- (n) cinematic intro: plays on a fresh full-fx load, skipIntro() hands the menu back ----
  await page.waitForFunction(() => !!window.__game, null, { timeout: 15000 });
  const capture = async (file) => {
    console.log('CAPTURE', path.basename(file));
    const clock = await page.evaluate(() => {
      const controlled = typeof window.__tick === 'function', wasManual = window.__manual;
      if (controlled) window.__manual = true;
      window.__game.setRender(true);
      if (controlled) window.__tick();
      return { controlled, wasManual };
    });
    try {
      await page.waitForTimeout(180);
      // Keep the composited frame while reading it back. Continuous full-FX
      // rendering can starve screenshots; readback latency must not advance
      // the controlled game clock into its legitimate idle-pause threshold.
      await page.evaluate(() => window.__game.setRender(false));
      await page.screenshot({ path: file, timeout: 60000 });
    } finally {
      await page.evaluate(({ controlled, wasManual }) => {
        window.__game.setRender(false);
        if (controlled) window.__manual = wasManual;
      }, clock);
    }
  };
  results.n_intro = await page.evaluate(() => {
    const before = window.__game.intro();
    window.__game.skipIntro();
    const after = window.__game.intro();
    return {
      ranOrRunning: before.active || before.done,   // active when we catch it, done if headless was slow enough to finish it
      doneAfter: after.done, activeAfter: after.active,
      menuVisible: !document.getElementById('menu').classList.contains('hidden'),
      logoHidden: !document.getElementById('introLogo').classList.contains('show'),
    };
  });

  // SwiftShader can make one rendered frame much slower than the simulation.
  // Pause rendering between evidence captures so gameplay assertions do not
  // depend on the CI machine's software-GPU throughput.
  await page.evaluate(() => window.__game.setRender(false));

  // curtain opens on the game clock (dt-clamped), so under slow headless GPUs it needs
  // more real time than on a 60fps device — poll until it's open instead of guessing.
  await page.waitForFunction(() => window.__game && window.__game.menu().visible, null, { timeout: 5000 });
  await page.evaluate(() => window.__game.wipe());   // clean records for a deterministic run
  await page.waitForTimeout(400);
  await capture(`${OUT}/3d4-menu.png`); // podium + open curtain

  // ---- (l1) accessibility: default state (no OS reduced-motion in this headless profile) + toggling
  // "reduce flashes" via its real HUD button (#fxBtn) is reflected instantly ----
  results.l_fxDefault = await page.evaluate(() => window.__game.a11y());
  results.l_fxToggle = await page.evaluate(() => { document.getElementById('fxBtn').click(); return window.__game.a11y(); });

  results.webgl = await page.evaluate(() => {
    const c = document.querySelector('canvas');
    const gl = c && (c.getContext('webgl2') || c.getContext('webgl'));
    return gl ? 'ok' : 'missing';
  });

  // ---- (r) world leaderboard NOT configured: no WORLD tab, no world rows, flow untouched (3D-8) ----
  results.r_net = await page.evaluate(() => ({
    ...window.__game.net(),
    tabs: document.querySelectorAll('#menuBoard .bTab').length,
  }));

  // ---- (g) 3D menu: podium visible, both characters shown, curtain opened, pick switches ----
  results.g_menu = await page.evaluate(() => {
    const before = window.__game.menu();
    window.__game.pick('claire');
    const after = window.__game.menu();
    return { visible: before.visible, setting: before.setting, platformY: before.platform.y, heroes: before.heroes, portraits: before.portraitSelection, pooledActors: after.pooledActors, switched: after.char };
  });
  await page.evaluate(() => window.__game.pick('marc'));

  console.log('CHECK menu, controls, cue, physical contact');
  // ---- (k1) gamepad: hot-plug detected (badge shows), A = primary action (starts game) ----
  results.k_gamepad = await page.evaluate(() => new Promise((res) => {
    window.__pad = {
      id: 'test-pad', index: 0, connected: true, mapping: 'standard',
      buttons: Array.from({ length: 16 }, () => ({ pressed: false, value: 0 })),
      axes: [0, 0, 0, 0],
    };
    const real = navigator.getGamepads ? navigator.getGamepads.bind(navigator) : () => [];
    navigator.getGamepads = () => [window.__pad];
    window.dispatchEvent(new Event('gamepadconnected'));
    setTimeout(() => {
      const active = window.__game.gp().active;
      const badgeHidden = getComputedStyle(document.getElementById('gpBadge')).display === 'none';
      window.__pad.buttons[0].pressed = true;                 // press A at the menu
      // poll (rather than a single fixed-delay check) so a slow/throttled headless rAF
      // doesn't turn a real pass into a flaky failure — the gate itself is unchanged.
      const deadline = performance.now() + 1500;
      const check = () => {
        const started = window.__game.state().mode === 'playing';
        if (started || performance.now() > deadline) {
          // Menu activation starts the run; hold a gamepad-owned grip before unplugging.
          window.__game.down('gamepad');
          const holdingBeforeUnplug = window.__game.state().holding;
          window.__pad.buttons[0].pressed = false;
          navigator.getGamepads = real;
          window.dispatchEvent(new Event('gamepaddisconnected')); // unplug
          const unplugDeadline = performance.now() + 3000;
          const disconnected = () => {
            const state = window.__game.state();
            if (state.mode === 'paused' || performance.now() > unplugDeadline) {
              res({ active, badgeHidden, started, inactiveAfter: window.__game.gp().active,
                holdingBeforeUnplug, modeAfter: state.mode, holdingAfter: state.holding,
                stateAfter: state.state, livesAfter: state.lives });
            } else requestAnimationFrame(disconnected);
          };
          requestAnimationFrame(disconnected);
        } else requestAnimationFrame(check);
      };
      requestAnimationFrame(check);
    }, 140);
  }));

  // ---- (o) attract / demo mode: startAttract() has the bot playing, any key hands back the menu ----
  results.o_attract = await page.evaluate(() => new Promise((res) => {
    window.__game.toMenu();          // the gamepad test left a game running
    window.__game.startAttract();
    const t0 = performance.now();
    const chk = () => {
      const a = window.__game.attract(), s = window.__game.state();
      if (a.active && s.mode === 'playing') {
        const barHidden = document.getElementById('attractBar').getClientRects().length === 0;
        window.dispatchEvent(new KeyboardEvent('keydown', { code: 'KeyQ', bubbles: true }));  // any key exits
        setTimeout(() => res({
          started: true, barHidden,
          activeAfter: window.__game.attract().active,
          modeAfter: window.__game.state().mode,
          barAfter: document.getElementById('attractBar').getClientRects().length > 0,
        }), 350);
        return;
      }
      if (performance.now() - t0 > 8000) return res({ started: false });
      requestAnimationFrame(chk);
    }; chk();
  }));

  // Normal inactivity must never start an unsolicited automated loop.
  results.u_idleMenu = await page.evaluate(() => new Promise((res) => {
    window.__game.toMenu();
    window.__game.idleForTest(25);
    requestAnimationFrame(() => res({ mode: window.__game.state().mode, attract: window.__game.attract().active }));
  }));

  // Space must retain native keyboard activation on menu buttons.
  await page.focus('#playBtn');
  await page.keyboard.press('Space');
  results.u_menuSpace = await page.evaluate(() => window.__game.state().mode);
  await page.evaluate(() => window.__game.toMenu());

  // A stray finger must not release the active grip; mixed mouse/Space input
  // keeps holding until the LAST control is released.
  results.u_gripOwnership = await page.evaluate(() => {
    window.__game.start('marc');
    const app = document.getElementById('app');
    const touch = (target, type, id) => target.dispatchEvent(new PointerEvent(type,
      { pointerId: id, pointerType: 'touch', button: 0, bubbles: true, cancelable: true }));
    touch(app, 'pointerdown', 71);
    touch(app, 'pointerdown', 72);
    touch(window, 'pointerup', 72);
    const afterOtherFinger = window.__game.state();
    window.dispatchEvent(new KeyboardEvent('keydown', { code: 'Space', bubbles: true, cancelable: true }));
    touch(window, 'pointerup', 71);
    const afterPointer = window.__game.state();
    window.dispatchEvent(new KeyboardEvent('keyup', { code: 'Space', bubbles: true, cancelable: true }));
    const afterSpace = window.__game.state();
    window.__game.toMenu();
    return {
      otherFingerHeld: afterOtherFinger.holding && afterOtherFinger.state === 'swing',
      spaceStillHeld: afterPointer.holding && afterPointer.state === 'swing',
      queueSurvivesUp: !afterSpace.holding && afterSpace.jumpQueued && afterSpace.state === 'swing',
    };
  });

  // A completed tap accepts a queued jump immediately. The player never needs
  // to inspect ready/angle or keep a finger held through a timing window.
  results.u_cueReach=await page.evaluate(()=>new Promise(res=>{
    __game.start('marc');__game.down();__game.up();const acknowledged=__game.state().jumpQueued;
    const deadline=performance.now()+18000,phases=new Set();let released=null,maxRootRoll=0,maxPoseSpin=0,maxPitch=0,minKnee=Infinity,maxKnee=-Infinity,minAir=Infinity,maxAir=-Infinity,ballisticError=0;
    const check=()=>{__catchCentral();const state=__game.state(),motion=__game.motion();phases.add(motion.phase);
      maxRootRoll=Math.max(maxRootRoll,Math.abs(motion.rootRotation));maxPoseSpin=Math.max(maxPoseSpin,Math.abs(motion.pose?.spin||0));maxPitch=Math.max(maxPitch,Math.abs(motion.pose?.pitch||0));
      for(const k of motion.pose?.knees||[]){minKnee=Math.min(minKnee,k);maxKnee=Math.max(maxKnee,k);}
      if(state.state==='fly'){
        if(!released)released=state;minAir=Math.min(minAir,motion.attitudeAngle);maxAir=Math.max(maxAir,motion.attitudeAngle);
        const b=motion.ballistic,t=b.age;ballisticError=Math.max(ballisticError,Math.hypot(motion.com.x-b.origin[0]-b.velocity[0]*t-.5*b.wind*t*t,motion.com.y-b.origin[1]-b.velocity[1]*t+.5*b.gravity*t*t));
      }
      if(released&&state.active===1&&state.state==='swing'){
        const result={acknowledged,text:document.querySelector('#timingCue').textContent,iconText:document.querySelector('#tapBtn').textContent,grade:released.grade,state:released.state,flyMode:released.flyMode,caught:true,lives:state.lives,netSaves:state.netSaves,contact:__game.flight(),rig:__game.rig(),motion,phases:[...phases],maxRootRoll,maxPoseSpin,maxPitch,kneeTravel:maxKnee-minKnee,airExcursion:maxAir-minAir,ballisticError,singleJump:state.releaseCount===1&&!state.jumpQueued};
        __game.toMenu();return res(result);
      }
      if(performance.now()>deadline)return res({timeout:true,state});requestAnimationFrame(check);
    };check();
  }));

  // Real pause controls freeze the game; idle play pauses instead of looping.
  await page.evaluate(() => window.__game.start('marc'));
  await page.click('#pauseBtn');
  const pausedBefore = await page.evaluate(() => window.__game.state());
  await page.waitForTimeout(320);
  results.u_pause = await page.evaluate((before) => {
    const after = window.__game.state();
    return { mode: after.mode, visible: !document.getElementById('pause').classList.contains('hidden'),
      frozen: after.t === before.t && after.theta === before.theta && after.score === before.score,
      actions: !document.getElementById('resumeBtn').hidden && !document.getElementById('pauseMenuBtn').hidden && !!document.getElementById('diveBtn') };
  }, pausedBefore);
  await page.setViewportSize({ width: 320, height: 568 });
  results.u_pause320 = await page.evaluate(() => {
    const top = document.getElementById('pauseTitle').getBoundingClientRect();
    const help = document.getElementById('pauseHelp').getBoundingClientRect();
    const resume = document.getElementById('resumeBtn').getBoundingClientRect();
    const menu = document.getElementById('pauseMenuBtn').getBoundingClientRect();
    return { top: top.top, helpRight: help.right, resumeBottom: resume.bottom, menuBottom: menu.bottom,
      viewportW: innerWidth, viewportH: innerHeight };
  });
  await page.setViewportSize({ width: 960, height: 560 });
  await page.click('#resumeBtn');
  results.u_resume = await page.evaluate(() => ({ mode: window.__game.state().mode, hidden: document.getElementById('pause').classList.contains('hidden') }));
  await page.evaluate(() => window.__game.idleForTest(25));
  await page.waitForFunction(() => window.__game.state().mode === 'paused', null, { timeout: 2500 });
  results.u_idlePlay = await page.evaluate(() => ({ mode: window.__game.state().mode, title: document.getElementById('pauseTitle').textContent }));
  await page.evaluate(() => { window.__game.toMenu(); window.__game.start('marc'); window.__game.warp(5); });
  await page.waitForTimeout(130);
  results.u_rig = await page.evaluate(() => window.__game.rig());
  await capture(`${OUT}/3d-rig-angled.png`);
  await page.evaluate(() => window.__game.toMenu());

  // Even a tap on the returning swing is buffered and caught safely.
  results.u_apex=await page.evaluate(()=>new Promise(res=>{
    __game.start('marc');let requested=false,queued=false;const deadline=performance.now()+24000;
    const check=()=>{__catchCentral();const s=__game.state();
      if(!requested&&s.state==='swing'&&s.theta>.2&&s.omega<-.2){__game.down();__game.up();requested=true;queued=__game.state().jumpQueued;}
      if(requested&&s.active===1){const out={queued,caught:true,lives:s.lives,netSaves:s.netSaves,contact:__game.flight(),motion:__game.motion()};__game.toMenu();return res(out);}
      if(performance.now()>deadline)return res({timeout:true,state:s});requestAnimationFrame(check);
    };check();
  }));

  // Install the same manual animation clock used by the complete tour. The
  // browser still runs the actual game and all articulated contact admission.
  await page.addInitScript(()=>{
    let now=0,id=0;const pending=new Map();
    requestAnimationFrame=callback=>{pending.set(++id,callback);return id;};
    cancelAnimationFrame=i=>pending.delete(i);
    window.__tick=()=>{if(!now)now=performance.now();now+=1000/60;const callbacks=[...pending.values()];pending.clear();for(const callback of callbacks)callback(now);};
    window.__manual=false;setInterval(()=>{if(!window.__manual)window.__tick();},16);
  });
  await page.goto(`${origin}/index.html?lowfx`,{waitUntil:'load'});
  await page.waitForFunction(()=>!!window.__game);
  // Progress using a tap after each actual catch, with no access to ready.
  results.a_perfect=await page.evaluate(()=>{
    window.__manual=true;__game.setRender(false);__game.start('claire');__game.action();
    for(let frame=0;frame<60*30;frame++){
      __tick();__catchCentral();const s=__game.state();
      if(s.active===1&&s.state==='swing'){window.__manual=false;return s.grade;}
      if(s.lives<3||s.netSaves>0||s.mode!=='playing')break;
    }
    window.__manual=false;return'timeout';
  });
  results.a_perfectAt=await page.evaluate(()=>__game.state().active);

  // The primary in flight means GRAB, never Salto or a queued next JUMP.
  results.c_flip=await page.evaluate(()=>new Promise(res=>{
    __game.start('marc');__game.action();let pressed=false,momentumGap=0,maxTuck=0;
    const deadline=performance.now()+9000;
    const check=()=>{const s=__game.state(),m=__game.motion();maxTuck=Math.max(maxTuck,s.tuck);
      if(!pressed&&s.state==='fly'&&__game.flight().progress>.5){const before=m.angularMomentum;__game.action();momentumGap=Math.abs(__game.motion().angularMomentum-before);pressed=true;}
      if(pressed&&s.active===1&&s.state==='swing')return res({flips:s.flips,bonus:s.flipBonus,noNextQueued:!s.jumpQueued&&s.releaseCount===1,control:__game.catchControl(),contact:__game.flight(),rig:__game.rig(),motion:__game.motion(),momentumGap,maxTuck});
      if(performance.now()>deadline)return res({timeout:true,state:s});requestAnimationFrame(check);
    };check();
  }));

  // Keeping the original JUMP pressed is not a second, voluntary GRAB.
  results.u_noGrab=await page.evaluate(()=>new Promise(res=>{
    __game.start('marc');__game.down('held-jump');let sawFlight=false;const deadline=performance.now()+14000;
    const check=()=>{const s=__game.state();sawFlight ||= s.state==='fly';
      if(sawFlight&&s.state==='fumble'){const out={sawFlight,state:s,control:__game.catchControl()};__game.up('held-jump');__game.toMenu();return res(out);}
      if(performance.now()>deadline)return res({timeout:true,state:s});requestAnimationFrame(check);
    };check();
  }));

  async function saltoCase(fraction){return page.evaluate(fraction=>new Promise(res=>{
    __game.start('marc');__game.action();let pressed=false,available=false,capture=null,caughtAt=0,previous=null,turn=0,maxStep=0,maxPostHands=0,maxPostCOM=0,ballisticError=0;
    const deadline=performance.now()+16000;
    const check=()=>{__catchCentral();const s=__game.state(),m=__game.motion();
      const angle=m.rig?.bodyWorldAngle;
      if(s.state==='fly'){
        if(previous!==null){const d=Math.atan2(Math.sin(angle-previous),Math.cos(angle-previous));turn+=d;maxStep=Math.max(maxStep,Math.abs(d));}previous=angle;
        const b=m.ballistic,t=b.age;ballisticError=Math.max(ballisticError,Math.hypot(m.com.x-b.origin[0]-b.velocity[0]*t-.5*b.wind*t*t,m.com.y-b.origin[1]-b.velocity[1]*t+.5*b.gravity*t*t));
        if(!pressed&&__game.flight().progress>=fraction){available=s.flipAvailable;window.dispatchEvent(new KeyboardEvent('keydown',{code:'KeyF'}));pressed=true;}
      }
      if(s.active===1&&s.state==='swing'){
        if(!capture){capture={caught:true,flips:s.flips,bonus:s.flipBonus,requested:s.flipRequested,completed:s.flipCompleted,available,turn,maxStep,ballisticError,motion:m,contact:__game.flight(),rig:__game.rig(),lives:s.lives,netSaves:s.netSaves};caughtAt=s.t;}
        maxPostHands=Math.max(maxPostHands,...(m.rig?.handErrors||[0]));maxPostCOM=Math.max(maxPostCOM,m.rig?.comError||0);
        if(s.t-caughtAt>5.2)return res({...capture,maxPostHands,maxPostCOM});
      }
      if(performance.now()>deadline||s.netSaves||s.lives<3)return res({timeout:true,state:s,available,pressed,turn});requestAnimationFrame(check);
    };check();
  }),fraction);}
  results.c_prepared=await saltoCase(.12);
  results.c_mid=await saltoCase(.45);
  results.c_late=await saltoCase(.88);

  // Releasing with no JUMP request is safe. The checkpoint/net tests use an
  // optional pause-menu DIVE reaches the full water sequence through the UI.
  results.b_early=await page.evaluate(()=>{__game.start('marc');__game.up();const s=__game.state();const safe=s.state==='swing'&&!s.jumpQueued&&s.releaseCount===0;document.getElementById('pauseBtn').click();document.getElementById('diveBtn').click();return safe?'safe-no-release':'unsafe';});
  // First voluntary fall: water entry, visible swimmer, cartoon bite, free recovery.
  results.h_net1 = await page.evaluate(() => new Promise((res) => {
    const t0 = performance.now();let sawFall=false,sawWater=false,sawVisibleSurface=false,sawHiddenBite=false;
    const chk = () => {
      const s = window.__game.state(),water=window.__game.waterFall();
      sawFall ||= s.state==='fumble';sawWater ||= s.state==='water';
      if(s.state==='water'&&water.waterAge>.65&&water.waterAge<1.25&&water.heroVisible&&water.headPosition[1]>water.surfaceY)sawVisibleSurface=true;
      if(s.state==='water'&&water.events.bite===1&&!water.heroVisible)sawHiddenBite=true;
      if (s.state === 'swing' && s.mode === 'playing'&&!s.diveQueued) return res({ lives: s.lives, netSaves: s.netSaves,sawFall,sawWater,sawVisibleSurface,sawHiddenBite,last:water.last,heroVisible:water.heroVisible });
      if (s.mode !== 'playing') return res({ mode: s.mode });
      if (performance.now() - t0 > 20000) return res({ timeout: true });
      requestAnimationFrame(chk);
    }; chk();
  }));
  // A second forced fall uses the same physical recovery, with its net spent.
  results.h_net2=await page.evaluate(()=>new Promise(res=>{
    __game.forceMissForTest();const deadline=performance.now()+20000;
    const check=()=>{const s=__game.state();if(s.state==='swing')return res({lives:s.lives,netSaves:s.netSaves});if(performance.now()>deadline)return res({timeout:true,state:s});requestAnimationFrame(check);};check();
  }));

  // ---- (i) world captures via warp: all 4 environments render, world index tracks ----
  for (const [bar, name, expW] of [[5, 'circus', 0], [17, 'jungle', 1], [29, 'beach', 2], [41, 'space', 3]]) {
    await page.evaluate((b) => window.__game.warp(b), bar);
    await page.waitForTimeout(180); // let mood/camera settle
    results['i_' + name] = await page.evaluate(() => {
      const s = window.__game.state();
      return { world: s.world, name: s.worldName };
    });
    results['i_' + name].expected = expW;
    await capture(`${OUT}/3d4-world-${name}.png`);
  }

  // ---- (j) audio harness alive: context created by the programmatic start, no JS errors ----
  results.j_audio = await page.evaluate(() => window.__game.audio());

  console.log('CHECK complete real-engine47transfer tour');
  // Full traversal uses the real 120Hz engine with a manually driven animation
  // clock. Rendering and software-GPU throughput cannot change its outcome.
  await page.setViewportSize({width:480,height:270});

  await page.goto(`${origin}/index.html?lowfx`,{waitUntil:'load'});
  await page.waitForFunction(()=>!!window.__game);
  results.d_endless=await page.evaluate(()=>{
    window.__manual=true;__game.setRender(false);__game.wipe();__game.start('marc');
    let maxWorld=0,maxComJump=0,maxRenderedComJump=0,maxPalmGap=0,maxAttachedHandGap=0,maxAttachedCOM=0,maxEnergyGain=-Infinity,catches=0,last=0,lastCatch=0,maxHold=0,requested=-1;
    for(let frame=0;frame<60*700;frame++){
      __tick();__catchCentral();const s=__game.state();maxWorld=Math.max(maxWorld,s.world);
      if(s.state==='swing'){const m=__game.motion();maxAttachedHandGap=Math.max(maxAttachedHandGap,...(m.rig?.handErrors||[0]));maxAttachedCOM=Math.max(maxAttachedCOM,m.rig?.comError||0);}
      if(s.active>last){const m=__game.motion();catches+=s.active-last;last=s.active;lastCatch=s.t;maxComJump=Math.max(maxComJump,m.catchDisplacement);maxRenderedComJump=Math.max(maxRenderedComJump,m.visualCatchCOMJump);maxPalmGap=Math.max(maxPalmGap,m.catchHandGapAfter);maxEnergyGain=Math.max(maxEnergyGain,m.catchEnergyAfter-m.catchEnergyBefore);}
      if(s.lap>=1){
        // The final catch loops active back to0; include its measured impact
        // instead of losing it in the monotonically increasing-index check.
        const m=__game.motion();maxComJump=Math.max(maxComJump,m.catchDisplacement);maxRenderedComJump=Math.max(maxRenderedComJump,m.visualCatchCOMJump);maxPalmGap=Math.max(maxPalmGap,m.catchHandGapAfter);maxEnergyGain=Math.max(maxEnergyGain,m.catchEnergyAfter-m.catchEnergyBefore);
        window.__manual=false;return {ok:true,catches:catches+1,score:s.score,maxCombo:s.maxCombo,lives:s.lives,maxWorld,netSaves:s.netSaves,lap:s.lap,diffN:s.diffN,stars:s.starsGot,maxComJump,maxRenderedComJump,maxPalmGap,maxAttachedHandGap,maxAttachedCOM,maxEnergyGain,maxHold,simulationSeconds:s.t};
      }
      if(s.mode!=='playing'||s.lives<3||s.netSaves>0){window.__manual=false;return {ok:false,why:s.mode,active:s.active,lives:s.lives,netSaves:s.netSaves};}
      if(s.state==='swing'&&requested!==s.active&&s.t-lastCatch>=.4){
        __game.action();requested=s.active;maxHold=Math.max(maxHold,s.t-lastCatch);
      }
    }
    window.__manual=false;return {ok:false,why:'simulation timeout',state:__game.state()};
  });
  await page.waitForFunction(() => window.__game.photo().hasPhoto, null, { timeout: 15_000 });
  await page.waitForTimeout(600);
  await capture(`${OUT}/3d4-lap2.png`);   // endless banner / lap 2 under way

  console.log('CHECK persistence, daily and mocked network');
  // ---- (k2) a top-10 run stops for a full-name entry (real <input maxlength="20">), driven by
  //      real keyboard typing — also exercises the 20-char cap with a name longer than that ----
  results.k_entryOpen = await page.evaluate(() => { window.__game.over(); return window.__game.entry(); });
  const LONG_NAME = 'MARC THE GREAT WONDER';               // 21 chars — must land truncated to 20
  await page.click('#entryInput');
  await page.keyboard.type(LONG_NAME);
  results.k_entryValue = await page.evaluate(() => window.__game.entry().value);
  await capture(`${OUT}/3d5-entry.png`);
  await page.keyboard.press('Enter'); // confirm

  // ---- (e) enriched end screen + records + leaderboard entry written ----
  results.e_end = await page.evaluate(() => {
    const r = window.__game.records();
    const b = window.__game.board();
    return {
      overVisible: !document.getElementById('over').classList.contains('hidden'),
      entryClosed: document.getElementById('entry').classList.contains('hidden'),
      stats: document.getElementById('overStats').children.length,
      medalsShown: document.getElementById('overMedals').textContent.length > 0,
      boardShown: !document.getElementById('overBoard').classList.contains('hidden'),
      newBest: !document.getElementById('newBest').classList.contains('hidden'),
      high: r.high, bestCombo: r.bestCombo, medals: r.medals,
      score: window.__game.state().score,
      boardLen: b.length, top: b[0],
    };
  });
  await capture(`${OUT}/3d5-end.png`);

  // ---- (m) photo finish: canvas.toBlob() fired on the run's best PERFECT catch, share/download wired ----
  results.m_photo = await page.evaluate(() => window.__game.photo());
  results.m_shareVisible = await page.evaluate(() => !document.getElementById('shareBtn').classList.contains('hidden'));

  // ---- (f) persistence: records survive a full page reload, incl. the "reduce flashes" a11y option ----
  await page.goto(`${origin}/index.html?lowfx`, { waitUntil: 'load' });
  await page.waitForTimeout(900);
  results.f_persist = await page.evaluate(() => ({
    ...window.__game.records(),
    bestShown: !document.getElementById('best').classList.contains('hidden'),
    board: window.__game.board(),
    boardRows: document.getElementById('menuBoard').querySelectorAll('.bRow').length,
    a11y: window.__game.a11y(),
  }));

  // ---- (p) daily challenge: date-seeded rail is deterministic across two fresh loads ----
  results.p_daily1 = await page.evaluate(() => { window.__game.startDaily(); return window.__game.daily(); });
  await page.goto(`${origin}/index.html?lowfx`, { waitUntil: 'load' });
  await page.waitForFunction(() => !!window.__game, null, { timeout: 15000 });
  await page.evaluate(() => window.__game.setRender(false));
  results.p_daily2 = await page.evaluate(() => { window.__game.startDaily(); return window.__game.daily(); });
  // and the base rail (PLAY) must differ from the daily one — a real re-roll, not a no-op
  results.p_base = await page.evaluate(() => { window.__game.start('marc'); return window.__game.daily(); });

  // ---- (q) the legacy showcase returns to the single playable game ----
  results.q_showcase = (() => {
    try {
      const h = readFileSync(path.join(DIST, 'showcase.html'), 'utf8');
      return { present: true, redirectsToGame: /new URL\((['"])\.\/\1,\s*location\.href\)/.test(h) && h.includes('Play Trapeze Stars'), noOldDemo: !h.includes('Play the demo') };
    } catch { return { present: false }; }
  })();

  // ---- (s) world leaderboard configured (mocked Supabase endpoint via page.route):
  //      WORLD tab appears, GET fills it, a finished run POSTs initials+score (3D-8) ----
  const postedBodies = [];
  await page.route('**/rest/v1/scores*', (route) => {
    const rq = route.request();
    if (rq.method() === 'POST') {
      postedBodies.push(rq.postDataJSON());
      return route.fulfill({ status: 201, contentType: 'application/json', body: '[]' });
    }
    return route.fulfill({
      status: 200, contentType: 'application/json',
      body: JSON.stringify([
        { initials: 'ZAP', score: 91000, world: 3, lap: 2 },
        { initials: 'BOB', score: 4200, world: 1, lap: 0 },
      ]),
    });
  });
  await page.goto(`${origin}/index.html?lowfx`, { waitUntil: 'load' });
  await page.waitForFunction(() => !!window.__game, null, { timeout: 15000 });
  await page.evaluate(() => { window.__game.wipe(); window.__game.netTest('https://mock-project.supabase.co', 'mock-anon-key'); });
  await page.waitForFunction(() => { const n = window.__game.net(); return !n.loading && n.rows && n.rows.length >= 2; }, null, { timeout: 12000 });
  results.s_worldTab = await page.evaluate(() => ({
    ...window.__game.net(),
    tabs: document.querySelectorAll('#menuBoard .bTab').length,
    rowCount: document.querySelectorAll('#menuBoard .bRow').length,
    topIn: (document.querySelector('#menuBoard .bRow .bIn') || {}).textContent || '',
  }));
  await capture(`${OUT}/3d8-world.png`);
  // short run: one good catch for a non-zero score, then end it -> initials -> POST
  await page.evaluate(() => {window.__game.start('marc');window.__game.action();});
  results.s_run = await page.evaluate(() => new Promise((res) => {
    const t0 = performance.now();
    let phase = 'air';
    const loop = () => {
      __catchCentral();const s = window.__game.state();
      if (s.score > 0 && s.state === 'swing') return res({ ok: true, score: s.score });
      if (s.mode !== 'playing') return res({ ok: false, why: s.mode });
      if (performance.now() - t0 > 90000) return res({ ok: false, why: 'timeout' });
      requestAnimationFrame(loop);
    }; loop();
  }));
  await page.evaluate(() => window.__game.over());
  results.s_entry = await page.evaluate(() => window.__game.entry());
  const WORLD_NAME = 'SUPER CHAMPION';                     // full name, not just 3 letters
  await page.evaluate((n) => { window.__game.setEntry(n); window.__game.entryConfirm(); }, WORLD_NAME);
  await page.waitForTimeout(1400);   // POST then top-10 refetch
  results.s_post = postedBodies.length ? postedBodies[0] : null;
  results.s_postCount = postedBodies.length;
  results.s_net2 = await page.evaluate(() => window.__game.net());
  await capture(`${OUT}/3d8-post.png`);

  // ---- (t) mocked network failure: silent LOCAL fallback, zero JS error (3D-8) ----
  await page.unroute('**/rest/v1/scores*');
  await page.route('**/rest/v1/scores*', (route) => route.abort('failed'));
  await page.goto(`${origin}/index.html?lowfx`, { waitUntil: 'load' });
  await page.waitForFunction(() => !!window.__game, null, { timeout: 15000 });
  await page.evaluate(() => window.__game.netTest('https://mock-project.supabase.co', 'mock-anon-key'));
  await page.waitForFunction(() => { const n = window.__game.net(); return n.configured && !n.loading && n.rows === null; }, null, { timeout: 20000 });
  results.t_fail = await page.evaluate(() => ({
    ...window.__game.net(),
    localRows: document.querySelectorAll('#menuBoard .bRow').length,
    tabSel: ((document.querySelector('#menuBoard .bTab.sel') || {}).textContent || '').trim(),
  }));

  console.log('RESULTS', JSON.stringify(results, null, 1));
  console.log('captures in', OUT);
  console.log('errors:', errors.length);
  errors.slice(0, 15).forEach(e => console.log('  -', e));

  // font noise in sandbox + resource errors from the DELIBERATELY failed mock endpoint (t) are expected
  const realErrors = errors.filter(e => !e.includes('ERR_CONNECTION_RESET') && !e.includes('rest/v1/scores') && !e.includes('mock-project.supabase.co'));
  const m = results.g_menu || {};
  const n1 = results.h_net1 || {}, n2 = results.h_net2 || {};
  const worldsOk = ['circus', 'jungle', 'beach', 'space'].every(
    (w) => results['i_' + w] && results['i_' + w].world === results['i_' + w].expected
  );
  if (results.webgl !== 'ok') code = 3;
  else if (!(m.visible && m.setting === 'coastal' && m.platformY === -3.5 && m.heroes === 0 && m.portraits && m.pooledActors <= 2 && m.switched === 'claire')) code = 9;
  else if (results.a_perfect !== 'perfect') code = 5;
  else if (!results.c_flip || !(results.c_flip.flips === 0 && results.c_flip.bonus === 0 && results.c_flip.maxTuck === 0 && results.c_flip.momentumGap < 1e-10 && results.c_flip.noNextQueued && results.c_flip.control.catches === 1 && results.c_flip.contact.catchGap <= 0.035 && results.c_flip.contact.angleJump === 0 && results.c_flip.rig.gripGap < 0.02)) code = 6;
  else if (![results.c_prepared,results.c_mid].every(r=>r&&r.caught&&r.available&&r.requested&&r.completed&&r.flips===1&&r.bonus>=50&&r.lives===3&&r.netSaves===0&&Math.abs(r.turn)>Math.PI*1.5&&Math.abs(r.turn)<Math.PI*2.5&&r.maxStep<1.3&&r.ballisticError<1e-8&&r.maxPostHands<=.001&&r.maxPostCOM<=.005&&r.contact.catchGap<=.035&&r.motion.catchDisplacement<1e-9&&r.motion.visualCatchCOMJump<.005&&r.motion.catchHandGapAfter<.001&&r.motion.catchEnergyAfter<=r.motion.catchEnergyBefore+1e-8)) code=42;
  else if (!(results.c_late&&results.c_late.caught&&!results.c_late.available&&!results.c_late.requested&&results.c_late.flips===0&&results.c_late.lives===3&&results.c_late.netSaves===0&&results.c_late.contact.catchGap<=.035)) code=43;
  else if (!(results.u_noGrab&&results.u_noGrab.sawFlight&&results.u_noGrab.state.active===0&&results.u_noGrab.state.lives===3&&results.u_noGrab.state.netSaves===0&&results.u_noGrab.control.catches===0&&results.u_noGrab.control.lastFailure==='no-grab')) code=44;
  else if (results.b_early !== 'safe-no-release') code = 7;
  else if (!(n1.lives === 3 && n1.netSaves === 1 && n1.sawFall && n1.sawWater && n1.sawVisibleSurface && n1.sawHiddenBite && n1.heroVisible && n1.last.events.impact===1 && n1.last.events.bite===1)) code = 10;      // net must save the first fall
  else if (!(n2.lives === 2 && n2.netSaves === 1)) code = 11;      // and only once per world
  else if (!worldsOk) code = 12;                                    // 4 worlds present & tracked
  else if (!results.d_endless || !results.d_endless.ok || results.d_endless.catches !== 47 || results.d_endless.maxComJump >= 1e-9 || results.d_endless.maxRenderedComJump >= 0.005 || results.d_endless.maxPalmGap >= 0.001 || results.d_endless.maxAttachedHandGap > .001 || results.d_endless.maxAttachedCOM > .005 || results.d_endless.maxEnergyGain > 1e-8) code = 8;
  else if (results.d_endless.maxWorld !== 3 || results.d_endless.lap < 1 || results.d_endless.diffN < 1) code = 13;  // full tour then endless engaged
  else if (!(results.e_end && results.e_end.overVisible && results.e_end.entryClosed && results.e_end.stats >= 4 && results.e_end.medalsShown
             && results.e_end.newBest && results.e_end.high === results.e_end.score && results.e_end.high > 0
             && results.e_end.bestCombo > 0 && results.e_end.medals.some((m) => m > 0))) code = 14;  // enriched end screen + records
  else if (!(results.f_persist && results.f_persist.high === results.e_end.high
             && results.f_persist.bestCombo === results.e_end.bestCombo && results.f_persist.bestShown)) code = 15;  // records survive reload
  else if (!(results.j_audio && results.j_audio.ready)) code = 16;  // WebAudio context created
  // ---- 3D-5 gates ----
  else if (!(results.k_gamepad && results.k_gamepad.active && results.k_gamepad.badgeHidden
             && results.k_gamepad.started && !results.k_gamepad.inactiveAfter
             && results.k_gamepad.holdingBeforeUnplug && results.k_gamepad.modeAfter === 'paused'
             && !results.k_gamepad.holdingAfter && results.k_gamepad.stateAfter === 'swing'
             && results.k_gamepad.livesAfter === 3)) code = 17;  // gamepad hot-plug + A mapping
  else if (!(results.k_entryOpen && results.k_entryOpen.open
             && results.k_entryValue === LONG_NAME.slice(0, 20) && results.k_entryValue.length === 20
             && results.e_end.boardShown && results.e_end.boardLen >= 1
             && results.e_end.top && results.e_end.top.i === LONG_NAME.slice(0, 20) && results.e_end.top.s === results.e_end.score)) code = 18;  // full-name entry, capped at 20 chars
  else if (!(results.f_persist.board && results.f_persist.board.length >= 1
             && results.f_persist.board[0].i === LONG_NAME.slice(0, 20) && results.f_persist.board[0].s === results.e_end.score
             && results.f_persist.boardRows >= 1)) code = 19;  // top-10 leaderboard survives reload
  // ---- 3D-6 gates ----
  else if (!(results.l_fxDefault && results.l_fxDefault.reduceFx === false
             && results.l_fxToggle && results.l_fxToggle.reduceFx === true && results.l_fxToggle.effective === true)) code = 20;  // "reduce flashes" option toggles live
  else if (!(results.f_persist.a11y && results.f_persist.a11y.reduceFx === true)) code = 21;  // ... and survives reload
  else if (!(results.m_photo && results.m_photo.hasPhoto && results.m_photo.size > 0 && results.m_photo.type === 'image/png' && results.m_shareVisible)) code = 22;  // photo-finish blob generated + Share button shown
  // ---- 3D-7 gates ----
  else if (!(results.n_intro && results.n_intro.ranOrRunning && results.n_intro.doneAfter
             && !results.n_intro.activeAfter && results.n_intro.menuVisible && results.n_intro.logoHidden)) code = 23;  // cinematic intro plays & is skippable
  else if (!(results.o_attract && results.o_attract.started && results.o_attract.barHidden
             && !results.o_attract.activeAfter && results.o_attract.modeAfter === 'menu' && !results.o_attract.barAfter)) code = 24;  // attract mode starts, any key exits
  else if (!(results.u_idleMenu && results.u_idleMenu.mode === 'menu' && !results.u_idleMenu.attract)) code = 31;
  else if (results.u_menuSpace !== 'playing') code = 32;
  else if (!(results.u_gripOwnership && results.u_gripOwnership.otherFingerHeld
             && results.u_gripOwnership.spaceStillHeld && results.u_gripOwnership.queueSurvivesUp)) code = 39;
  else if (!(results.u_cueReach && results.u_cueReach.text === '' && /JUMP/i.test(results.u_cueReach.iconText)&&results.u_cueReach.acknowledged&&results.u_cueReach.singleJump
             && ['perfect', 'good'].includes(results.u_cueReach.grade)
             && results.u_cueReach.state === 'fly' && results.u_cueReach.flyMode === 'catch'
             && results.u_cueReach.caught && results.u_cueReach.lives === 3 && results.u_cueReach.netSaves === 0 && results.u_cueReach.motion.catchHandGapAfter < .001 && results.u_cueReach.contact.catchGap <= 0.035 && results.u_cueReach.ballisticError < 1e-8 && results.u_cueReach.airExcursion < Math.PI && results.u_cueReach.motion.catchDisplacement < 1e-9 && results.u_cueReach.motion.visualCatchCOMJump < 0.005
             && results.u_cueReach.maxRootRoll < 0.001 && results.u_cueReach.maxPoseSpin === 0 && results.u_cueReach.maxPitch < 1.1
             && results.u_cueReach.motion.releasePose.supportLoad > 0 && results.u_cueReach.motion.incomingPose.phase === 'reach'
             && results.u_cueReach.motion.incomingPose.anchor === 1
             && results.u_cueReach.motion.incomingPose.knees.length === 2
             && results.u_cueReach.motion.incomingPose.knees.every(angle => Number.isFinite(angle) && Math.abs(angle) <= .20)
             && ['launch', 'reach', 'catch'].every(phase => results.u_cueReach.phases.includes(phase)))) code = 40;
  else if (!(results.u_pause && results.u_pause.mode === 'paused' && results.u_pause.visible && results.u_pause.frozen && results.u_pause.actions)) code = 33;
  else if (!(results.u_pause320 && results.u_pause320.top >= 0 && results.u_pause320.helpRight <= results.u_pause320.viewportW && results.u_pause320.resumeBottom <= results.u_pause320.viewportH && results.u_pause320.menuBottom <= results.u_pause320.viewportH)) code = 37;
  else if (!(results.u_resume && results.u_resume.mode === 'playing' && results.u_resume.hidden)) code = 34;
  else if (!(results.u_idlePlay && results.u_idlePlay.mode === 'paused' && results.u_idlePlay.title === 'PAUSED')) code = 35;
  else if (!(results.u_rig && results.u_rig.ropes === 2 && results.u_rig.anchors === 2 && results.u_rig.barHorizontal && results.u_rig.barAxis === 'z' && results.u_rig.travelAxis === 'x' && Math.abs(results.u_rig.heroYaw - Math.PI / 2) < 0.001 && results.u_rig.handGap === 0
             && Math.abs(results.u_rig.theta) > 0.3 && results.u_rig.gripGap < 0.02 && results.u_rig.handSpan < 0.75
             && results.u_rig.wireGap < 0.02 && Math.abs(results.u_rig.ropeAngle - results.u_rig.theta) < 0.15
             && results.u_rig.environment === 'coastal' && results.u_rig.supportZ < 0)) code = 36;
  else if (!(results.u_apex && results.u_apex.queued&&results.u_apex.caught&&results.u_apex.lives===3&&results.u_apex.netSaves===0&&results.u_apex.contact.catchGap<=.035&&results.u_apex.motion.catchDisplacement<1e-9)) code = 38;
  else if (!(results.p_daily1 && results.p_daily2 && results.p_daily1.active && results.p_daily2.active
             && results.p_daily1.seed === results.p_daily2.seed
             && JSON.stringify(results.p_daily1.bars) === JSON.stringify(results.p_daily2.bars)
             && JSON.stringify(results.p_base.bars) !== JSON.stringify(results.p_daily1.bars))) code = 25;  // daily rail deterministic (and a real re-roll)
  else if (!(results.q_showcase && results.q_showcase.present && results.q_showcase.redirectsToGame && results.q_showcase.noOldDemo)) code = 26;  // showcase landing page shipped in dist
  // ---- 3D-8 gates ----
  else if (!(results.r_net && results.r_net.configured === false && results.r_net.tabs === 0
             && results.r_net.rows === null)) code = 27;  // unconfigured: WORLD tab absent, flow untouched
  else if (!(results.s_worldTab && results.s_worldTab.configured && results.s_worldTab.tab === 'world'
             && results.s_worldTab.tabs === 2 && results.s_worldTab.rowCount >= 2
             && results.s_worldTab.topIn === 'ZAP' && results.s_worldTab.rows[0].s === 91000)) code = 28;  // mocked GET fills the WORLD tab
  else if (!(results.s_run && results.s_run.ok && results.s_entry && results.s_entry.open
             && results.s_post && results.s_post.initials === WORLD_NAME && results.s_post.score === results.s_run.score
             && results.s_postCount === 1
             && results.s_net2 && results.s_net2.lastSubmit && results.s_net2.lastSubmit.i === WORLD_NAME)) code = 29;  // end-of-run POST: full name+score, one per run
  else if (!(results.t_fail && results.t_fail.configured && results.t_fail.tab === 'local'
             && results.t_fail.rows === null && results.t_fail.localRows >= 1
             && results.t_fail.tabSel === 'LOCAL')) code = 30;  // network failure: silent LOCAL fallback
  else if (!(results.v_saved && results.v_saved.menu && results.v_saved.rows === 1
             && results.v_saved.injectedElements === 0 && results.v_saved.errors.length === 0
             && JSON.stringify(results.v_saved.medals) === '[0,0,0,0]')) code = 41;
  else if (realErrors.length) code = 2;
  await browser.close();
} catch (e) {
  console.log('HARNESS ERROR:', e.message); code = 4;
} finally { await browser?.close().catch(() => {}); await srv.close(); }
console.log('EXIT CODE', code);
process.exit(code);
