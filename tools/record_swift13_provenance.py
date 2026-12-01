#!/usr/bin/env python3
"""Swift13 source/material provenance; CPU-only stage by default, Root promotes.

The two new saved masters contain independently exported reduced original hair.
All body/reference geometry and face attributes/pigment stay exact Azure12.
Current native, portraits, visual and startup acceptance remain separate gates.
"""
from pathlib import Path
import argparse, copy, hashlib, json, subprocess
from PIL import Image

BASE='6f9f9af9575b7fbf71047b117e54d07ab10b9e47'
FAMILY='art/characters/swift-13'
DESIGN='azure12-blue-white-team-v1'
ACTORS=['marc','claire']
PUBLIC=['game3d/public/textures/characters/atlas-provenance.json','game3d/public/licenses/child-cast.json','game3d/public/licenses/sport-textiles.json']
HISTORY=PUBLIC+['game3d/public/licenses/character-models.json','game3d/public/licenses/character-portraits.json','game3d/src/assets/portraits/provenance.json','game3d/src/assets/portraits/runtime.json','game3d/src/character-render-profile.json','game3d/src/festival-character-style.js','docs/AZURE-12-CHARACTER-CONSISTENCY-2026-12-01.md','art/characters/azure-12/current-render-manifest.json','tools/record_azure12_provenance.py']
RETAINED=['game3d/src/data/active-head-profile.json','game3d/src/data/posed-garment-normal-groups.json','game3d/test/fixtures/child-forearm-bind.json','game3d/src/festival-character-style.js','game3d/src/character-articulation.js','game3d/src/motion.js','game3d/src/lower-body-motion.js','game3d/src/trick-choreography.js']+[f'art/characters/sculpt/{a}/{n}'for a in ACTORS for n in ['source.blend','top-fit-map.json','bottom-fit-map.json','lineage.json']]
CODE=['game3d/src/festival-character-style.js','game3d/src/player.js','game3d/src/original-head-geometry.js','game3d/src/original-head-codec.js','game3d/src/character-articulation.js','game3d/src/motion.js','game3d/src/lower-body-motion.js','game3d/src/trick-choreography.js','game3d/src/character-render-profile.json','game3d/src/character-render-profile.js','game3d/src/character-soft-toon-material.js','game3d/src/face-pigmentation.js','game3d/src/native-wardrobe.js','game3d/src/posed-garment-normals.js','tools/character_identity.mjs','tools/character_asset_contract.mjs','tools/routine_browser.mjs']
FEATURES=['game3d/src/'+name for name in ['main.js','bootstrap.js','menu-shell.js','menu-state.js','menu-warmup.js','player-boot.js','environment-biomes.js','environment-surface-profile.js']]+['game3d/index.html','game3d/vite.config.js']

def need(ok,message):
 if not ok:raise ValueError(message)
def sha(data):return hashlib.sha256(data).hexdigest()
def dump(value):return(json.dumps(value,ensure_ascii=False,indent=2)+'\n').encode()
def read(path):return json.loads(path.read_bytes())
def main():
 p=argparse.ArgumentParser(description=__doc__)
 p.add_argument('--repo-root',required=True,type=Path);p.add_argument('--out',required=True,type=Path)
 p.add_argument('--native-report',action='append',default=[],type=Path)
 p.add_argument('--allow-pending-portraits',action='store_true');p.add_argument('--diagnostic-current',action='store_true');p.add_argument('--promote',action='store_true')
 args=p.parse_args();repo=args.repo_root.resolve();out=args.out.resolve()
 need(repo!=out and repo not in out.parents,'Use staging outside the repository');need(not out.exists(),'Use a fresh output directory');need(not(args.promote and args.diagnostic_current),'Diagnostic recording cannot promote')
 need(not args.promote or bool(args.native_report)and not args.allow_pending_portraits,'Production promotion requires current native reports and current portraits')
 staged={};frozen={}
 def record(rel):
  need(isinstance(rel,str)and not Path(rel).is_absolute()and not any(x in rel for x in ['\\',':','#','?','%'])and'..'not in rel.split('/')and(repo/rel).resolve().is_relative_to(repo),'Portable source input must remain inside this repository')
  b=(repo/rel).read_bytes();v={'file':rel,'bytes':len(b),'sha256':sha(b)}
  if rel in frozen:need(frozen[rel]==v,'Input changed during recording: '+rel)
  frozen.setdefault(rel,v);return v
 def stage(rel,value):staged[rel]=value if isinstance(value,bytes)else dump(value)
 def old_bytes(rel):return subprocess.check_output(['git','show',BASE+':'+rel],cwd=repo)
 history={};previous_files={}
 for rel in HISTORY:
  b=old_bytes(rel);dest=FAMILY+'/history/azure-12/'+rel;stage(dest,b);history[rel]={'file':dest,'bytes':len(b),'sha256':sha(b),'served':False}
  if rel.endswith('.json'):previous_files[rel]=json.loads(b)
 stage(FAMILY+'/history/azure-12/manifest.json',{'commit':BASE,'files':history})
 previous=previous_files['art/characters/azure-12/current-render-manifest.json']
 code=[record(rel)for rel in CODE];features=[record(rel)for rel in FEATURES]
 source_inputs={rel:record(rel)for rel in ['game3d/src/data/human-sport.json','game3d/src/data/human-sculpt.json','game3d/src/data/original-cartoon-head.json',FAMILY+'/source-verification/manifest.json',FAMILY+'/source-verification/recorded-exports.json']}
 replay_manifest=read(repo/(FAMILY+'/source-verification/recorded-exports.json'));replay_inputs={}
 for rel,want in {**replay_manifest['tools'],**replay_manifest['installed'],**{row['file']:row['sha256']for row in replay_manifest['sources'].values()},**{row['file']:row['gzipSHA256']for row in replay_manifest['exports']}}.items():
  row=record(rel);need(row['sha256']==want,'Current recorded source dependency changed: '+rel);replay_inputs[rel]=row
 retained={}
 for rel in RETAINED:
  row=record(rel);need(row['sha256']==sha(old_bytes(rel)),'Retained Azure12 source/physical/style input changed: '+rel);retained[rel]=row
 full=read(repo/'game3d/src/data/human-sport.json');reference=read(repo/'game3d/src/data/human-sculpt.json');pack=read(repo/'game3d/src/data/original-cartoon-head.json');profile=read(repo/'game3d/src/data/active-head-profile.json')
 prior_full=json.loads(old_bytes('game3d/src/data/human-sport.json'));prior_reference=json.loads(old_bytes('game3d/src/data/human-sculpt.json'))
 need(profile=={'schema':1,'kind':'authored-cartoon-head-v1','geometryMode':'authored-final','geometryAsset':'original-cartoon-head.json','sourceStatus':'SAVED_EDITABLE_MASTER','diagnosticOnly':False,'actors':ACTORS},'Explicit production authored profile required')
 need(pack['sourceExports']['recordedReplayManifest']==FAMILY+'/source-verification/recorded-exports.json','Swift13 source replay pointer differs')
 master_manifest=read(repo/(FAMILY+'/source-verification/manifest.json'));source_records={};masters={};preservation={}
 need(full['bones']==prior_full['bones'],'Render/physical palette changed')
 for a in ACTORS:
  source=pack['sources'][a];need(isinstance(source.get('blend'),str)and source['blend'].startswith(FAMILY+'/original-hair/'+a+'/')and'..'not in source['blend'].split('/'),'Portable actual Swift13 master required')
  rec=record(source['blend']);masters[a]=rec['sha256'];source_records[a]=rec
  need(source['blendSHA256']==full['characters'][a]['source']['blendSHA256']==reference['sources'][a]['blendSHA256']==masters[a],'Active/FULL/reference source mismatch: '+a)
  need(source['blend']==full['characters'][a]['source']['blend']==reference['sources'][a]['blend'],'One actual master path required: '+a)
  declared=next(x for x in master_manifest['files']if x['character']==a);need(declared['file']==source['blend']and declared['sha256']==masters[a],'Saved master manifest differs')
  before={k:v for k,v in prior_full['characters'][a].items()if k!='source'};after={k:v for k,v in full['characters'][a].items()if k!='source'}
  need(before==after,'Actual fresh FULL non-source fields changed: '+a);need(reference['characters'][a]==prior_reference['characters'][a],'Historical head/hair/hand reference geometry changed: '+a)
  preservation[a]={'allFullNonSourceFieldsExactlyUnchanged':True,'fullNonSourceSHA256':sha(dump(after)),'historicalReferenceActorSHA256':sha(dump(reference['characters'][a])),'retainedFromCommit':BASE}
 # Recompute independently exported saved-master consumers and all strict poses.
 cmd=['node','tools/bright_human_full_verify.mjs','game3d/src/data/human-sport.json','game3d/src/data/human-sculpt.json','--require-casting','--require-source-files','--require-render-rig=21']
 run=subprocess.run(cmd,cwd=repo,text=True,capture_output=True);need(run.returncode==0,'Strict current source replay failed: '+run.stderr[-2000:])
 reports=[]
 for line in run.stdout.splitlines():
  try:reports.append(json.loads(line))
  except ValueError:pass
 need(reports,'No actual current source report');source_report=reports[-1]
 need(source_report.get('status')=='PASS'and source_report.get('poseCases')==16 and source_report.get('headMode')=='authored-cartoon-head-v1','Source16 incomplete')
 need(source_report.get('sourceReplay',{}).get('manifest')==FAMILY+'/source-verification/recorded-exports.json','Source replay used another family')
 flags=source_report.get('verificationArgs',[]);need(all(x in flags for x in ['--require-casting','--require-source-files','--require-render-rig=21']),'Strict source flags omitted')
 source_rel=FAMILY+'/reports/current-source-replay.json';stage(source_rel,source_report)
 def helper(name):
  path=Path(__file__).with_name(name)
  if not path.exists():path=repo/FAMILY/'tools'/name
  need(path.exists(),'Missing CPU/native helper: '+name);return path
 probe=helper('probe_swift13_characters.mjs');actual=json.loads(subprocess.check_output(['node',str(probe),'--root='+str(repo)],cwd=repo,text=True))
 current_profile=read(repo/'game3d/src/character-render-profile.json')
 need(current_profile==previous['profile']and actual['declared']['id']=='cartoon-09-soft-lit-toon-01','Technical character Toon profile changed')
 need(actual['gradient']['byteLength']==1024 and actual['gradient']['dataSHA256']==previous['sharedGradient']['dataSHA256'],'Actual shared gradient changed')
 need(actual['cpuShader']['vertexUnchanged']and actual['cpuShader']['fragmentUnchanged']and not actual['cpuShader']['r8Declared'],'Unexpected Toon/R8 shader hook')
 installed=read(repo/'game3d/public/licenses/character-models.json');installed_ok=all(installed['characters'][a]['identityHash']==actual['identities'][a]['hash']and installed['characters'][a]['identitySources']==actual['identities'][a]['sources']for a in ACTORS)
 need(installed_ok or args.diagnostic_current,'Refresh actual model identities before promotion')
 reductions={}
 for a in ACTORS:
  rgb=actual['pigmentation'][a];rho=actual['surface'][a];style=actual['style'][a];prior_style=previous['actualHeroStyle'][a]
  need(rgb['sourceSHA256']==rho['sourceSHA256']==masters[a]and rgb['sculptSourceSHA256']is None,'False current face source declaration')
  need(rgb['colorSHA256']==previous['facePigmentation'][a]['colorSHA256']and rho['roughnessSHA256']==previous['retainedSkinRoughnessData'][a]['roughnessSHA256'],'Exact Azure12 face RGB8/R8 changed')
  need(rgb['count']*3==rgb['byteLength']<=48*1024 and rho['count']==rho['byteLength']<=5120,'Actual RGB8/R8 budget changed')
  need(rgb['policy']=='festival11-source-surface-pigment-v1'and rgb['basePolicy']=='wholegame06-warm-neutral-neck-rgb8-v1'and rgb['overlayPolicy']==rgb['policy'],'Explicit retained composed face policy required')
  need(style['baseColorSHA256']==prior_style['baseColorSHA256']and style['baseRoughnessSHA256']==prior_style['baseRoughnessSHA256'],'Face base arrays changed')
  need(style['wardrobe'].get('designId')==DESIGN and style['wardrobe'].get('signature')==prior_style['wardrobe']['signature'],'Bluewhite identity/signature changed')
  for garment in style['garments']:
   prior=next(x for x in prior_style['garments']if x['part']==garment['part'])
   for key in ['byteLength','count','itemSize','positionSHA256','normalSHA256','uvSHA256','indexSHA256','skinIndexSHA256','skinWeightSHA256','colorSHA256']:need(garment[key]==prior[key],a+'/'+garment['part']+'/'+key+' changed')
   need(garment['source']['sourceSHA256']==garment['pigment']['sourceSHA256']==masters[a]and garment['vertexColors']is True and garment['normalized']is True and garment['materialType']=='MeshToonMaterial'and garment['materialColor']==[1,1,1],'Actual source garment binding differs')
  face=actual['activeGeometry'][a]['face'];old_face=previous['source']['actualCPUConsumedGeometry'][a]['face']
  for key in ['vertexCount','indexCount','positionSHA256','normalSHA256','uvSHA256','indexSHA256','groups','morphTargetsRelative','morphs']:need(face[key]==old_face[key],a+'/face/'+key+' changed')
  hair=actual['activeGeometry'][a]['hair'];old_hair=previous['source']['actualCPUConsumedGeometry'][a]['hair']
  need(hair['source']['sourceSHA256']==masters[a]and hair['vertexCount']<=1800 and hair['vertexCount']<old_hair['vertexCount']*.6 and hair['indexCount']<old_hair['indexCount']*.6,'New source hair must materially reduce actual geometry')
  need(hair['positionSHA256']!=old_hair['positionSHA256']and len(hair['morphs'])==1 and hair['morphs'][0]['name']=='Wind','Actual new source hair with one retained Wind slot required')
  need(hair['topology']['nonManifoldEdges']==0 and len(hair['topology']['boundaries'])==0,'New source hair must be geometrically closed and manifold')
  need(hair['meshMetrics']['minimumTriangleArea']>1e-14 and hair['meshMetrics']['maximumNormalUnitError']<1e-4,'Actual hair Basis/Wind has degenerate triangles or invalid source normals')
  need(hair['meshMetrics']['windTopology']['nonManifoldEdges']==0 and not hair['meshMetrics']['windTopology']['boundaries'],'Actual Wind source opens the closed hair surface')
  reductions[a]={'oldVertices':old_hair['vertexCount'],'vertices':hair['vertexCount'],'oldTriangles':old_hair['indexCount']//3,'triangles':hair['indexCount']//3,'vertexReduction':1-hair['vertexCount']/old_hair['vertexCount'],'triangleReduction':1-hair['indexCount']/old_hair['indexCount'],'geometrySHA256':hair['positionSHA256'],'topology':hair['topology']}
  for name in ['skin','bodySkin','fabric','hair']:
   role=actual['roles'][a][name];need(role['type']=='MeshToonMaterial'and role['gradient']and role['environmentIBL']is False and role['roughness']is None,'False Toon/IBL/PBR claim')
  need(actual['roles'][a]['fabric']['vertexColors']and actual['roles'][a]['fabric']['posedNormal'],'Real garment shader consumption missing')
 code=[record(rel)for rel in CODE];features=[record(rel)for rel in FEATURES];maps={};total=0
 for a in ACTORS:
  for kind in ['face-color','hair']:
   rel=f'game3d/public/textures/characters/{a}-{kind}.webp';m=record(rel);need(m['sha256']==sha(old_bytes(rel)),'Retained512 map changed')
   im=Image.open(repo/rel).convert('RGBA');need(im.size==(512,512)and im.getextrema()[3]==(255,255),'Expected original opaque512 map')
   maps[Path(rel).name]={**m,'dimensions':[512,512],'decodedRGBASHA256':sha(im.tobytes()),'retainedFromCommit':BASE,'license':'CC0-1.0'};total+=m['bytes']
 need(total==5942,'Expected unchanged four-map5942B set')
 native={'status':'PENDING','reports':[],'observed':[],'meaning':'CPU source/material construction only. Historical Azure12 native or visual acceptance is not transferred.'}
 if args.native_report:
  cfg={'repo':str(repo),'files':[str(x.resolve())for x in args.native_report],'expected':masters,'current':actual};verifier=helper('verify_swift13_native.mjs')
  seen=json.loads(subprocess.check_output(['node',str(verifier)],cwd=repo,text=True,input=json.dumps(cfg)))
  native={'status':'CURRENT_NATIVE_SWIFT13_BUFFERS_HAIR_AND_TOON_BINDINGS_OBSERVED','observed':seen,'reports':[{'file':str(x.resolve()),'bytes':x.stat().st_size,'sha256':sha(x.read_bytes())}for x in args.native_report],'currentAttributeGPUValuesObserved':False,'meaning':'Both actual current heroes, exact serialized source-bound face/garment/hair buffers and compiled genuine Toon/shared-gradient observations. No GPU attribute-byte readback, phone FPS or human playtest claim.'}
 portrait_file='game3d/public/licenses/character-portraits.json';portraits=read(repo/portrait_file);menu={'status':'PENDING_REPLACEMENT_NOT_VALIDATED','record':record(portrait_file),'kind':portraits.get('kind')}
 if not args.allow_pending_portraits:
  need(portraits.get('kind')=='offline-game-renderer-portraits','Current native model stills required')
  for a in ACTORS:
   row=portraits['portraits'][a];need(row['modelIdentityHash']==actual['identities'][a]['hash']and row['identitySources']==actual['identities'][a]['sources'],'Current portrait/model differs: '+a)
   need(row['capture']['sceneSourceProfile']=='swift13-surface-profile-v1'and row['sourceImage']['file'].startswith(FAMILY+'/menu/'),'Current Swift13 fourteen-source portrait required')
   for variant in row['variants']:
    b=(repo/'game3d/src/assets/portraits'/variant['file']).read_bytes();need(sha(b)==variant['sha256']and len(b)==variant['bytes'],'Portrait variant differs')
   src=row['sourceImage'];b=(repo/src['file']).read_bytes();need(sha(b)==src['sha256']and len(b)==src['bytes'],'Actual source portrait PNG differs')
  subprocess.check_output(['node','--input-type=module','--eval',"import fs from'node:fs';import{projectPortraitRuntime}from'./tools/portrait_runtime_projection.mjs';projectPortraitRuntime(JSON.parse(fs.readFileSync('game3d/src/assets/portraits/provenance.json')));"],cwd=repo,text=True)
  menu['status']='CURRENT_NATIVE_MODEL_AND_PIXELS_VERIFIED'
 source={'savedMasters':source_records,'masters':masters,'activeMode':'authored-cartoon-head-v1','legacyHeadSculptConsumed':False,'actualCPUConsumedGeometry':actual['activeGeometry'],'retainedAzure12Inputs':retained,'retainedBodyAndReference':preservation,'hairReduction':reductions,'runtimeSourceInputs':source_inputs,'replayDependencyClosure':replay_inputs,'recordedIndependentExports':record(FAMILY+'/source-verification/recorded-exports.json'),'savedMasterManifest':record(FAMILY+'/source-verification/manifest.json'),'currentStrictReplay':{'file':source_rel,'sha256':sha(dump(source_report)),'status':'PASS','poses':16,'freshBlenderExecutedThisReplay':False},'authoringScope':'Actual new saved hair masters independently exported during Swift13; CI replays the recorded exports and never claims a new Blender run.'}
 pigment={'policy':'festival11-source-surface-pigment-v1','faceComposition':'Exact retained Azure12 RGB8/R8 and existing F11 multiplicative face pigment; new saved master identity, identical face attribute bits.','face':actual['pigmentation'],'retainedR8':actual['surface'],'actualHeroStyle':actual['style'],'source':record('game3d/src/festival-character-style.js'),'addedTextures':0,'addedDraws':0,'garmentPigment':'Exact retained Azure12 source-bound bluewhite RGB8 with distinct actor signatures, actual Toon vertexColors and white multiplier.'}
 render={'declared':current_profile,'actualCPUCreatedRoles':actual['roles'],'sharedGradient':actual['gradient'],'CPUShaderLibraryHook':actual['cpuShader'],'regionalRoughnessConsumed':False,'actorIBL':False,'nativeShaderWitness':native,'activeMapBytes':total,'performanceScope':'Source/typed-array counts only; actual startup timing, environmental resident sizes and native performance are separate evidence.'}
 scope={'kind':'SWIFT13_NEW_SAVED_HAIR_SOURCE_AND_RETAINED_CHARACTER_PROVENANCE','note':'Actual current source consumers, preserved body/face/bluewhite pigment and optional new native reports. Startup, art, environment and public release acceptance remain separate.'}
 doc_rel='docs/SWIFT-13-LOAD-AND-CARTOON-2026-12-01.md'
 common={'maps':maps,'renderProfile':render,'runtimeGeometryContext':source,'runtimeMaterialSources':code,'vertexPigmentation':pigment,'reviewScope':scope,'menuPortraits':menu,'documentation':doc_rel}
 atlas=copy.deepcopy(previous_files[PUBLIC[0]]);atlas.update(common);atlas.update({'schema':8,'kind':'swift13-original-reduced-cartoon-hair-retained-bluewhite-and-four512-maps','authoring':'Actual new editable hair-only masters; face/body geometry and Azure12 bluewhite wardrobe bytes retained.','historicalPublishedAzure12':history[PUBLIC[0]]})
 child=copy.deepcopy(previous_files[PUBLIC[1]]);child.update(common);child.update({'schema':6,'title':'Swift13 reduced original cartoon hair on the recognizable bluewhite child team','historicalPublishedAzure12':history[PUBLIC[1]],'licenseScope':'Project original editable hair and prior CC0 MakeHuman-derived source geometry remain CC0-1.0; code/Three rights and old generated illustration rights remain separate.'})
 sport=copy.deepcopy(previous_files[PUBLIC[2]]);sport.update({'schema':6,'historicalPublishedAzure12':history[PUBLIC[2]],'documentation':doc_rel,'reviewScope':scope});sport['runtime'].update({'mode':'toon','material':'MeshToonMaterial with exact retained Azure12 source-bound RGB8','pigmentSource':record('game3d/src/festival-character-style.js'),'vertexColors':True,'vertexPigmentation':pigment['actualHeroStyle'],'servedTextileImages':0,'environmentIBL':False,'regionalRoughnessConsumed':False})
 for rel,obj in zip(PUBLIC,[atlas,child,sport]):stage(rel,obj)
 tool=Path(__file__);tool_rel='tools/record_swift13_provenance.py';stage(tool_rel,tool.read_bytes())
 for name in ['probe_swift13_characters.mjs','verify_swift13_native.mjs']:
  file=helper(name);stage(FAMILY+'/tools/'+name,file.read_bytes())
 ledger={'schema':1,'status':'SWIFT13_CURRENT_NEW_HAIR_SOURCES_RETAINED_CHARACTER_BYTES_HASHED','diagnosticOnly':args.diagnostic_current,'source':source,'modelIdentities':actual['identities'],'installedModelManifestCurrent':installed_ok,'profile':current_profile,'materials':code,'facePigmentation':actual['pigmentation'],'retainedSkinRoughnessData':actual['surface'],'actualHeroStyle':actual['style'],'sharedGradient':actual['gradient'],'nativeShaderWitness':native,'menuPortraits':menu,'maps':maps,'activeMapBytes':total,'startupAndEnvironmentSourceFiles':features,'historicalPublishedAzure12':history,'reviewScope':scope,'recorder':{'file':tool_rel,'bytes':tool.stat().st_size,'sha256':sha(tool.read_bytes())}}
 stage(FAMILY+'/current-render-manifest.json',ledger);stage(FAMILY+'/expected-masters.json',masters)
 doc=f'''# Swift13 — chargement et coiffures cartoon\n\nLes nouveaux maîtres sauvegardés ne remplacent que `bright.cartoon-hair`. Les exports indépendants actifs, FULL et référence historique proviennent du même maître actuel par acteur ; le replay courant revérifie strictement les16poses, paumes, COM, inerties, coutures et sources. Il ne prétend pas exécuter Blender en CI. Les tableaux non-source des corps et les références, la face et ses quatre morphs, le pigment RGB8/R8 et les tenues bleu/blanc restent exactement ceux d’Azure12 `{BASE}`.\n\nCheveux réellement consommés : Marc {reductions['marc']['vertices']} sommets/{reductions['marc']['triangles']} triangles ; Claire {reductions['claire']['vertices']} sommets/{reductions['claire']['triangles']} triangles. Deux volumes opaques géométriquement fermés, chacun avec une cible Wind ; les tableaux source et SHA sont dans `art/characters/swift-13/current-render-manifest.json`. Les anciens maîtres et reçus restent historiques. Les quatre cartes512 inchangées font5942octets.\n\nLe profil technique `{current_profile['id']}` conserve ses matériaux Toon réels, la rampe partagée1024octets CPU et R8 conservé mais inactif dans Toon. Natif : **{native['status']}**. {native['meaning']}\n\nPortraits : **{menu['status']}**. Les images statiques viennent du même héros/renderer réel et épinglent le profil de scène Swift13 à quatorze fichiers. Leur capture reste distincte du build qui intègre les nouveaux pixels. Le préchargement visible au menu prépare désormais le vrai moteur et le héros sélectionné avant le geste PLAY ; ces états, temps natifs et reprises se vérifient séparément, sans déduire un démarrage d’un cache d’octets seul.\n\nLes surfaces du monde et leur résolution réelle appartiennent à `environment-surface-profile.js` et aux preuves de readiness natives ; les données ci-dessus ne revendiquent aucun nouveau matériau PBR, téléphone physique, FPS, mémoire GPU, beauté ou plaisir. Les métadonnées Azure12 sont archivées octet pour octet sous `art/characters/swift-13/history/azure-12/`.\n'''
 stage(doc_rel,doc.encode())
 for rel,want in list(frozen.items()):need(record(rel)==want,'Input changed during recording: '+rel)
 out.mkdir(parents=True)
 for rel,b in staged.items():q=out/rel;q.parent.mkdir(parents=True,exist_ok=True);q.write_bytes(b)
 audit={'schema':1,'status':'PROMOTED_SWIFT13_PROVENANCE'if args.promote else'STAGED_SWIFT13_PROVENANCE','masters':masters,'currentModelIdentities':{a:actual['identities'][a]['hash']for a in ACTORS},'installedModelManifestCurrent':installed_ok,'nativeStatus':native['status'],'portraitStatus':menu['status'],'canonicalWrites':len(staged)if args.promote else 0,'files':{rel:{'bytes':len(b),'sha256':sha(b)}for rel,b in staged.items()},'limits':['Current CPU/source consistency and optional recorded native observations, not phone FPS, artistic or public release approval.']}
 if args.promote:
  for rel,b in staged.items():
   q=repo/rel
   if'/history/'in rel and q.exists():need(q.read_bytes()==b,'Historical target differs');continue
   q.parent.mkdir(parents=True,exist_ok=True);tmp=q.with_name(q.name+'.swift13tmp');tmp.write_bytes(b);tmp.replace(q)
 (out/'audit.json').write_bytes(dump(audit));print(json.dumps({k:audit[k]for k in ['status','nativeStatus','portraitStatus','canonicalWrites','currentModelIdentities']}))
if __name__=='__main__':main()
