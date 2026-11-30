// Offline diagnostic of the actual assembled playable rig. No runtime import.
// node tools/human_form_probe.mjs OUT [--revision=SHA] [--character=marc]
import {mkdtemp,mkdir,cp,writeFile,symlink,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import path from 'node:path';
import {execFileSync,spawnSync} from 'node:child_process';
import {createServer} from '../game3d/node_modules/vite/dist/node/index.js';
import {launchChromium} from './browser_helpers.mjs';
const repo=path.resolve(import.meta.dirname,'..'),out=path.resolve(process.argv[2]);
const option=n=>process.argv.find(a=>a.startsWith(n+'='))?.slice(n.length+1);
const revision=option('--revision'),characters=option('--character')?[option('--character')]:['marc','claire'];
const temp=await mkdtemp(path.join(tmpdir(),'trapeze-human-form-')),root=path.join(temp,'game3d');
let browser,server;
try{
 await mkdir(root,{recursive:true});await mkdir(out,{recursive:true});
 if(revision){const archive=execFileSync('git',['archive',revision,'game3d/src','game3d/public'],{cwd:repo,maxBuffer:64*1024*1024});const result=spawnSync('tar',['-x','-C',temp],{input:archive});if(result.status)throw Error(result.stderr.toString());}
 else for(const dir of['src','public'])await cp(path.join(repo,'game3d',dir),path.join(root,dir),{recursive:true});
 await symlink(path.join(repo,'game3d/node_modules'),path.join(root,'node_modules'),'dir');
 await writeFile(path.join(root,'index.html'),`<!doctype html><html><body style="margin:0"><script type="module">
 import * as T from 'three';import {createHero,poseHero} from './src/player.js';import {prepareCharacterSurfaces} from './src/character-surfaces.js';
 import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
 const renderer=new T.WebGLRenderer({antialias:true});renderer.setSize(640,800);renderer.setPixelRatio(1);renderer.outputColorSpace=T.SRGBColorSpace;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=.95;document.body.append(renderer.domElement);
 const pmrem=new T.PMREMGenerator(renderer),room=new RoomEnvironment(renderer),env=pmrem.fromScene(room,.04);room.dispose();
 const scene=new T.Scene();scene.background=new T.Color('#768693');scene.environment=env.texture;
 scene.add(new T.HemisphereLight(0xfff5e8,0x596a80,.35));const key=new T.DirectionalLight(0xfff4e6,2.1);key.position.set(-3,4,5);scene.add(key);const fill=new T.DirectionalLight(0xd5e7ef,.7);fill.position.set(3,1,2);scene.add(fill);
 let hero,original=new Map();
 window.captureHuman=async(char,mode,view,distance)=>{
  if(!hero||hero.userData.char!==char){if(hero)scene.remove(hero);await prepareCharacterSurfaces([char]);hero=createHero(char);poseHero(hero,0,'idle',0,{phase:'idle',holding:false});scene.add(hero);hero.updateMatrixWorld(true);original=new Map();hero.traverse(o=>{if(o.isMesh)original.set(o,o.material);});}
  for(const[o,m]of original){o.visible=!(mode==='clay'&&['native-hair','hair'].includes(m.userData.surfaceKind));o.material=mode==='clay'?new T.MeshStandardMaterial({color:0xb6aa9b,roughness:.94,metalness:0,side:m.side}):m;}
  const size=hero.userData.skeleton.size,focus=distance==='face'?hero.userData.portraitTarget.getWorldPosition(new T.Vector3()).add(new T.Vector3(0,-.035*size,0)):hero.userData.skeleton.body.localToWorld(new T.Vector3(0,.30,0));
  const height=(distance==='face'?.69:2.70)*size,camera=new T.PerspectiveCamera(24,.8,.03,30),radius=height/(2*Math.tan(T.MathUtils.degToRad(12))),a={front:0,threequarter:.62,profile:Math.PI/2,back:Math.PI}[view];
  camera.position.copy(focus).add(new T.Vector3(Math.sin(a)*radius,.035*size,Math.cos(a)*radius));camera.lookAt(focus);renderer.render(scene,camera);
  let triangles=0,meshes=0;const materials=new Set();hero.traverse(o=>{if(o.isMesh){triangles+=(o.geometry.index?.count||o.geometry.attributes.position.count)/3;meshes++;materials.add(o.material);}});
  const dataURL=renderer.domElement.toDataURL('image/png');for(const[o,m]of original)if(o.material!==m)o.material.dispose();return{dataURL,triangles,meshes,materials:materials.size,render:renderer.info.render};
 };window.ready=true;
 </script></body></html>`);
 server=await createServer({configFile:false,root,logLevel:'error',define:{__TRAPEZE_BUILD_ID__:JSON.stringify('form-authoring')},server:{host:'127.0.0.1',port:0,fs:{allow:[temp,repo]}},optimizeDeps:{include:['three']}});await server.listen();
 browser=await launchChromium({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
 const page=await browser.newPage({viewport:{width:640,height:800}}),errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto(`http://127.0.0.1:${server.httpServer.address().port}`);await page.waitForFunction(()=>window.ready,null,{timeout:120000});
 const records=[];
 for(const character of characters)for(const distance of['body','face'])for(const mode of['clay','material'])for(const view of['front','threequarter','profile','back']){
  const result=await page.evaluate(([c,m,v,d])=>captureHuman(c,m,v,d),[character,mode,view,distance]);const filename=[character,distance,mode,view].join('-')+'.png';
  await writeFile(path.join(out,filename),Buffer.from(result.dataURL.split(',')[1],'base64'));delete result.dataURL;records.push({character,distance,mode,view,file:filename,...result});
 }
 await writeFile(path.join(out,'form-probe.json'),JSON.stringify({source:revision||'working-tree snapshot',note:'Actual clothed rig; clay removes material detail, it is not an unclothed anatomical sculpt. Controlled offline images are not hardware FPS.',records,errors},null,2));if(errors.length)throw Error(errors.join('\n'));
 console.log(JSON.stringify({out,captures:records.length,errors}));
}finally{await browser?.close();await server?.close();await rm(temp,{recursive:true,force:true});}
