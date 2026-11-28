// Off-window native inputs. Never use the launch planner/readiness to choose
// when to launch. Every transfer now requires a separate, intentional GRAB;
// this is the skilled successful route, not a promise that JUMP alone is safe.
// Run only after allocating a browser/GPU slot to this task.
import assert from 'node:assert/strict';
import {mkdir, readFile, writeFile} from 'node:fs/promises';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {launchChromium, startStaticServer} from './browser_helpers.mjs';

const site = path.resolve(process.argv[2] || '_site');
const out = path.resolve(process.argv[3] || 'game3d/test/out/experience');
const transfers = Number(process.env.TRAPEZE_EXPERIENCE_JUMPS || 20);
assert(Number.isInteger(transfers) && transfers > 0 && transfers <= 40, 'experience transfer count must be 1..40');
const delays = [0, .15, .4, .8, 1.4, 2, .05, .6, 1.05, 1.8];
const report = {definition: 'Skilled native JUMP + separate GRAB at 300ms before predicted arrival; predetermined launch delays, no planner/readiness-driven inputs. Missing/mistimed GRAB risk is tested separately. Controlled 60Hz game clock, not phone FPS.', site, transfersPerRun: transfers, runs: [], failures: []};
await mkdir(out, {recursive: true});
const html = await readFile(path.join(site, 'index.html'), 'utf8');
report.bundle = html.match(/src="\.\/(assets\/[^"\s]+\.js)"/)?.[1];
if (report.bundle) report.bundleSHA256 = createHash('sha256').update(await readFile(path.join(site, report.bundle))).digest('hex');
const server = await startStaticServer(site);
const browser = await launchChromium({args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader']});

async function open(character, touch) {
  const context = await browser.newContext({viewport: touch ? {width: 390, height: 844} : {width: 1280, height: 800}, hasTouch: touch, isMobile: touch, serviceWorkers: 'block'});
  await context.addInitScript(() => {
    let time = 0, id = 0; const frames = new Map();
    window.requestAnimationFrame = fn => {frames.set(++id, fn); return id;};
    window.cancelAnimationFrame = key => frames.delete(key);
    window.__experienceFrame = 0;
    window.__experienceTick = () => {
      if (!time) time = performance.now();
      time += 1000 / 60; window.__experienceFrame++;
      const current = [...frames.values()]; frames.clear();
      for (const fn of current) fn(time);
    };
    window.__experienceRead = () => {
      const s = window.__game.state(), m = window.__game.motion(), button = document.getElementById('tapBtn');
      return {frame: window.__experienceFrame, state: s.state, mode: s.mode, active: s.active, lives: s.lives,
        netSaves: s.netSaves, flips: s.flips, queued: !!(s.jumpQueued || s.pendingJump || button?.classList.contains('queued')),
        age: m.flightT, duration: m.duration, rotation: m.rotationSinceRelease,
        bodyAngle: m.rig?.bodyWorldAngle ?? ((m.pose?.bodyPitch ?? m.pose?.pitch ?? 0) - (m.pose?.spin || 0)),
        angleSource: Number.isFinite(m.rig?.bodyWorldAngle) ? 'rig-world-angle' : 'rendered-pose-angle',
        handError: Math.max(...(m.rig?.handErrors || [Infinity])), comError: m.rig?.comError ?? Infinity,
        catchDisplacement: m.catchDisplacement, visualCatchCOMJump: m.visualCatchCOMJump,
        grabArmed: !!s.grabArmed, grab: window.__game.catchControl?.(), releaseCount:s.releaseCount,
        jumpLabel: button?.innerText.trim()};
    };
  });
  const page = await context.newPage(), errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => {if (message.type() === 'error') errors.push(message.text());});
  await page.goto(`${server.origin}/?lowfx`, {timeout: 60000});
  await page.waitForFunction(() => !!window.__game, null, {polling: 20});
  await page.evaluate(() => {__game.skipIntro(); __game.setRender(false);});
  // Portraits wait for two animation frames after all six native face/hair
  // assets. Pump the controlled clock while those asynchronous loads finish;
  // fixed bootstrap tick counts could photograph placeholder materials in CI.
  const readinessDeadline = Date.now() + 60000;
  let readiness;
  while (Date.now() < readinessDeadline) {
    readiness = await page.evaluate(() => {
      __experienceTick(); __experienceTick();
      return {fonts: document.fonts.status, portraits: document.documentElement.dataset.portraits,
        textures: document.documentElement.dataset.characterTextures};
    });
    if (readiness.fonts === 'loaded' && readiness.portraits === 'ready' && readiness.textures === 'ready') break;
    await page.waitForTimeout(20);
  }
  assert(readiness?.fonts === 'loaded' && readiness?.portraits === 'ready' && readiness?.textures === 'ready',
    `font/native-texture/portrait bootstrap failed: ${JSON.stringify(readiness)}`);
  await page.locator(`.pick[data-char="${character}"]`).click({force: true});
  await page.locator('#playBtn').click({force: true});
  const session = touch ? await context.newCDPSession(page) : null;
  const read = () => page.evaluate(() => __experienceRead());
  const advance = async (count, until = '') => page.evaluate(({count, until}) => {
    const snapshots = [];
    for (let i = 0; i < count; i++) {
      __experienceTick(); const state = __experienceRead(); snapshots.push(state);
      if (until === 'fly' && state.state === 'fly') break;
      if (until === 'land' && (state.state === 'swing' || state.state === 'fumble')) break;
      if (state.mode !== 'playing' || state.lives < 3 || state.netSaves > 0) break;
    }
    return snapshots;
  }, {count, until});
  const press = async (selector = '#tapBtn') => {
    if (touch) {
      const box = await page.locator(selector).boundingBox();
      assert(box, `${selector} must be visible to touch`);
      await session.send('Input.dispatchTouchEvent', {type: 'touchStart', touchPoints: [{x: box.x + box.width / 2, y: box.y + box.height / 2, id: 0}]});
      const feedback = await advance(1);
      await session.send('Input.dispatchTouchEvent', {type: 'touchEnd', touchPoints: []});
      return feedback[0];
    }
    const key = selector === '#flipBtn' ? 'f' : 'Space';
    await page.keyboard.down(key);
    const feedback = await advance(1);
    await page.keyboard.up(key);
    return feedback[0];
  };
  const advanceToAge = async target => page.evaluate(target => {
    const samples=[];
    for(let i=0;i<240;i++){
      const sample=__experienceRead();if(sample.state!=='fly'||sample.age>=target)break;
      __experienceTick();samples.push(__experienceRead());
    }return samples;
  },target);
  const grab = async () => {
    const before=await read();assert.equal(before.state,'fly','GRAB requires a real flight');
    const approach=await advanceToAge(before.duration-.30);
    assert.match((await page.locator('#tapBtn').innerText()).trim(),/GRAB/i,'the primary action must change to GRAB in flight');
    const response=await press();assert(response.grabArmed||response.state==='swing','valid separate GRAB must arm the receiving contact immediately');
    return [...approach,response];
  };
  const capture = async name => {
    await page.evaluate(() => {__game.setRender(true); __experienceTick(); __game.setRender(false);});
    const file = path.join(out, `${touch ? 'touch' : 'keyboard'}-${character}-${name}.png`);
    await page.screenshot({path: file}); return {file, sample: await read()};
  };
  return {context, page, errors, read, advance, press, grab, capture};
}

function validatePose(samples, label) {
  for (const sample of samples) {
    assert.equal(sample.mode, 'playing', `${label}: unexpectedly left play`);
    assert.equal(sample.lives, 3, `${label}: a normal request lost a life`);
    assert.equal(sample.netSaves, 0, `${label}: a rescue replaced the real catch`);
    if (sample.state === 'swing') {
      assert(sample.handError <= .001, `${label}: attached palms exceeded 1mm`);
      assert(sample.comError <= .005, `${label}: rendered COM exceeded 5mm`);
    }
  }
}

try {
  for (const [character, touch] of [['marc', true], ['claire', true], ['marc', false]]) {
    const game = await open(character, touch), run = {character, input: touch ? 'touch' : 'keyboard', requests: []};
    report.runs.push(run);
    console.log(`EXPERIENCE ${run.input}/${character}: ${transfers} skilled JUMP + GRAB transfers`);
    try {
      run.startFrame = await game.capture('start');
      for (let index = 0; index < transfers; index++) {
        const waiting = await game.advance(Math.round(delays[index % delays.length] * 60));
        validatePose(waiting, `${character} before request ${index}`);
        const before = await game.read();
        assert.equal(before.state, 'swing', 'autobalance must not launch without a request');
        assert.match(before.jumpLabel || '', /JUMP/i, 'the primary action must have a visible JUMP label');
        const feedback = await game.press();
        assert(feedback.queued || feedback.state === 'fly', 'JUMP must acknowledge the request within one frame');
        if (!index) run.queuedFrame = await game.capture('queued');
        const takeoff = feedback.state === 'fly' ? [feedback] : await game.advance(60 * 4, 'fly');
        validatePose(takeoff, `${character} takeoff ${index}`);
        const launch = takeoff.at(-1);
        assert.equal(launch.state, 'fly', 'a queued request must produce a flight within four seconds');
        assert.equal(launch.grabArmed,false,'JUMP must not automatically arm the receiving grip');
        if (!index) run.takeoffFrame = await game.capture('takeoff');
        const landing = [...await game.grab(),...await game.advance(60 * 4, 'land')];
        validatePose(landing, `${character} landing ${index}`);
        const caught = landing.at(-1);
        assert.equal(caught.state, 'swing', 'a JUMP followed by valid GRAB must reach the next grip');
        assert.equal(caught.active, before.active + 1, 'a request must advance exactly one trapeze');
        assert.equal(caught.flips, 0, 'normal JUMP must not force a somersault');
        assert(caught.catchDisplacement < 1e-9 && caught.visualCatchCOMJump < .005, 'assistance must not teleport COM at capture');
        if (!index) run.catchFrame = await game.capture('catch');
        run.requests.push({index, active: caught.active, delayBeforeTap: delays[index % delays.length], requestToFlight: (launch.frame - before.frame) / 60,
          requestToCatch: (caught.frame - before.frame) / 60});
        validatePose(await game.advance(30), `${character} loaded grip ${index}`);
        if ((index + 1) % 5 === 0) console.log(`EXPERIENCE ${run.input}/${character}: ${index + 1}/${transfers} catches`);
      }
      validatePose(await game.advance(60 * 5), `${character} full final cycle`);
      const times = run.requests.map(r => r.requestToFlight).sort((a, b) => a - b);
      run.p90RequestToFlight = times[Math.ceil(times.length * .9) - 1];
      assert(run.p90RequestToFlight <= 2.5, '90% of accepted JUMP requests should launch within 2.5 seconds');
      assert.deepEqual(game.errors, [], 'browser errors');
      run.status = 'PASS';
    } catch (error) {run.status = 'FAIL'; run.error = error.message; report.failures.push(`${run.input}/${character}: ${error.message}`);}
    finally {await game.context.close();}
  }
  for (const fraction of [.12, .45, .88]) {
    const game = await open('claire', true), run = {character: 'claire', action: 'SALTO', fraction}; report.runs.push(run);
    console.log(`EXPERIENCE SALTO at ${Math.round(fraction * 100)}% flight`);
    try {
      const initial = await game.press();
      const takeoff = initial.state === 'fly' ? [initial] : await game.advance(60 * 4, 'fly');
      const launch = takeoff.at(-1);
      assert.equal(launch.state, 'fly');
      const approach = await game.advance(Math.max(0, Math.round((launch.duration * fraction - launch.age) * 60)));
      const before = await game.read();
      const control = await game.page.locator('#flipBtn').evaluate(button => ({disabled: button.disabled, label: button.innerText, aria: button.getAttribute('aria-label')}));
      assert.match(control.label, /SALTO/i, 'the aerial action must have a visible SALTO label');
      if (fraction <= .45) assert(!control.disabled,
        'SALTO must have a useful reaction window through the first half of flight, without prior preparation');
      const response = await game.press('#flipBtn');
      const firstPart = await game.advance(Math.min(8, Math.max(1, Math.floor((before.duration - before.age) * 60 / 3))), 'land');
      run.airFrame = await game.capture(`salto-${Math.round(fraction * 100)}`);
      const landing = firstPart.at(-1)?.state === 'swing' ? firstPart : [...firstPart, ...await game.grab(), ...await game.advance(60 * 4, 'land')];
      validatePose(landing, `SALTO ${fraction}`);
      const caught = landing.at(-1);
      assert.equal(caught.state, 'swing', 'an offered or safely declined SALTO must not spoil the normal catch');
      assert.equal(caught.active, before.active + 1);
      const trajectory = [...takeoff, ...approach, response, ...landing];
      let cumulative = 0, min = 0, max = 0;
      for (let i = 1; i < trajectory.length; i++) {
        const delta = trajectory[i].bodyAngle - trajectory[i - 1].bodyAngle;
        cumulative += Math.atan2(Math.sin(delta), Math.cos(delta));
        min = Math.min(min, cumulative); max = Math.max(max, cumulative);
      }
      run.observedBodyRotationRadians = max - min;
      run.angleSource = trajectory[0].angleSource;
      run.bodyAngleTrace = trajectory.map(sample => ({frame: sample.frame, state: sample.state,
        age: sample.age, bodyAngle: sample.bodyAngle, angleSource: sample.angleSource}));
      if (!control.disabled) {
        assert(caught.flips >= 1, 'an accepted SALTO must complete a figure');
        assert(run.observedBodyRotationRadians >= Math.PI * 2 - .35,
          'the rendered body must turn through a complete somersault; a score counter is insufficient');
      }
      else assert.equal(caught.flips, 0, 'a disabled late SALTO must not start an unfinished rotation');
      validatePose(await game.advance(60 * 5), `SALTO ${fraction} final cycle`);
      assert.deepEqual(game.errors, []); run.status = 'PASS'; run.control = control;
    } catch (error) {run.status = 'FAIL'; run.error = error.message; report.failures.push(`SALTO ${fraction}: ${error.message}`);}
    finally {await game.context.close();}
  }
} catch (error) {
  report.failures.push(`setup: ${error.message}`);
} finally {
  report.status = report.failures.length ? 'FAIL' : transfers < 20 ? 'DIAGNOSTIC PASS' : 'PASS';
  await writeFile(path.join(out, 'experience.json'), JSON.stringify(report, null, 2));
  await browser.close(); await server.close();
}
console.log(JSON.stringify({status: report.status, bundle: report.bundle,
  runs: report.runs.map(run => ({character: run.character, input: run.input, action: run.action,
    requests: run.requests?.length, p90RequestToFlight: run.p90RequestToFlight,
    fraction: run.fraction, rotation: run.observedBodyRotationRadians,
    status: run.status, error: run.error})), failures: report.failures,
  report: path.join(out, 'experience.json')}, null, 2));
assert.equal(report.failures.length, 0, 'off-window native-input experience benchmark failed');
