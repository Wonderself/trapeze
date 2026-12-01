#!/usr/bin/env python3
"""Festival11 provenance: stage by default; Root's --promote writes the prepared files.

Saved Cartoon10 meshes are retained. The current strict source consumer is run
again from pinned authoring exports; this is not a fresh Blender export.
"""
from pathlib import Path
import argparse, copy, hashlib, json, subprocess
from PIL import Image

BASE='0aeb1482f5d42dbac2000285ac2b733b31133f27'
FAMILY='art/characters/festival-11'
ACTORS=['marc','claire']
PUBLIC=['game3d/public/textures/characters/atlas-provenance.json','game3d/public/licenses/child-cast.json','game3d/public/licenses/sport-textiles.json']
HISTORY=PUBLIC+['game3d/public/licenses/character-models.json','game3d/public/licenses/character-portraits.json','game3d/src/assets/portraits/provenance.json','game3d/src/assets/portraits/runtime.json','game3d/src/character-render-profile.json','docs/CARTOON-10-CHARACTERS-2026-12-01.md','art/characters/cartoon-10/current-render-manifest.json','tools/record_cartoon10_character_provenance.py']
RETAINED=['game3d/src/data/human-sport.json','game3d/src/data/human-sculpt.json','game3d/src/data/original-cartoon-head.json','game3d/src/data/active-head-profile.json','game3d/src/data/posed-garment-normal-groups.json','game3d/test/fixtures/child-forearm-bind.json','art/characters/sculpt/manifest.json','art/characters/cartoon-10/source-verification/recorded-exports.json']+[f'art/characters/sculpt/{a}/{n}'for a in ACTORS for n in ['source.blend','top-fit-map.json','bottom-fit-map.json','lineage.json']]
CODE=['game3d/src/festival-character-style.js','game3d/src/player.js','game3d/src/original-head-geometry.js','game3d/src/character-articulation.js','game3d/src/motion.js','game3d/src/lower-body-motion.js','game3d/src/trick-choreography.js','game3d/src/character-render-profile.json','game3d/src/character-render-profile.js','game3d/src/character-soft-toon-material.js','game3d/src/face-pigmentation.js','game3d/src/native-wardrobe.js','game3d/src/posed-garment-normals.js','tools/character_identity.mjs','tools/character_asset_contract.mjs','tools/routine_browser.mjs']

FEATURES=['game3d/src/'+name for name in ['aerial-combo-catalog.js','aerial-combos.js','festival-options.js','festival-celebration.js','festival-landmarks.js','helper-animal-policy.js','helper-animal-guide.js','environment-biomes.js','main.js','bootstrap.js']]+['game3d/index.html','game3d/vite.config.js']

def need(ok,message):
 if not ok: raise ValueError(message)
def sha(data):return hashlib.sha256(data).hexdigest()
def dump(value):return (json.dumps(value,ensure_ascii=False,indent=2)+'\n').encode()
def read(path):return json.loads(path.read_bytes())
def main():
 p=argparse.ArgumentParser(description=__doc__)
 p.add_argument('--repo-root',required=True,type=Path);p.add_argument('--out',required=True,type=Path)
 p.add_argument('--native-report',action='append',default=[],type=Path)
 p.add_argument('--allow-pending-portraits',action='store_true');p.add_argument('--diagnostic-current',action='store_true');p.add_argument('--promote',action='store_true')
 args=p.parse_args();repo=args.repo_root.resolve();out=args.out.resolve()
 need(repo!=out and repo not in out.parents,'Use staging outside the repository');need(not out.exists(),'Use a fresh output directory')
 need(not(args.promote and args.diagnostic_current),'Diagnostic recording cannot promote')
 staged={};frozen={}
 def record(rel):
  b=(repo/rel).read_bytes();v={'file':rel,'bytes':len(b),'sha256':sha(b)}
  if rel in frozen:need(frozen[rel]==v,'Input changed during recording: '+rel)
  frozen.setdefault(rel,v);return v
 def stage(rel,value):staged[rel]=value if isinstance(value,bytes)else dump(value)
 def old_bytes(rel):return subprocess.check_output(['git','show',BASE+':'+rel],cwd=repo)
 code=[record(rel)for rel in CODE];features=[record(rel)for rel in FEATURES]
 history={};old={}
 for rel in HISTORY:
  b=old_bytes(rel);dest=FAMILY+'/history/cartoon-10/'+rel;stage(dest,b)
  history[rel]={'file':dest,'bytes':len(b),'sha256':sha(b),'served':False}
  if rel.endswith('.json'):old[rel]=json.loads(b)
 stage(FAMILY+'/history/cartoon-10/manifest.json',{'commit':BASE,'files':history})
 retained={}
 for rel in RETAINED:
  current=record(rel);need(current['sha256']==sha(old_bytes(rel)),'Retained saved source changed: '+rel);retained[rel]=current
 full=read(repo/'game3d/src/data/human-sport.json');pack=read(repo/'game3d/src/data/original-cartoon-head.json');profile=read(repo/'game3d/src/data/active-head-profile.json')
 need(profile=={'schema':1,'kind':'authored-cartoon-head-v1','geometryMode':'authored-final','geometryAsset':'original-cartoon-head.json','sourceStatus':'SAVED_EDITABLE_MASTER','diagnosticOnly':False,'actors':ACTORS},'Production authored profile must remain explicit')
 masters={a:retained[f'art/characters/sculpt/{a}/source.blend']['sha256']for a in ACTORS}
 need(all(pack['sources'][a]['blendSHA256']==full['characters'][a]['source']['blendSHA256']==masters[a]for a in ACTORS),'FULL/original/saved master mismatch')
 # Recompute real current consumption and all16 physical poses. The exporter
 # witnesses are the immutable pinned C10 records, not new Blender executions.
 cmd=['node','tools/bright_human_full_verify.mjs','game3d/src/data/human-sport.json','game3d/src/data/human-sculpt.json','--require-casting','--require-source-files','--require-render-rig=21']
 run=subprocess.run(cmd,cwd=repo,text=True,capture_output=True);need(run.returncode==0,'Strict current source gate failed: '+run.stderr[-2000:])
 reports=[]
 for line in run.stdout.splitlines():
  try:reports.append(json.loads(line))
  except ValueError:pass
 need(reports,'No actual source gate report');source_report=reports[-1]
 need(source_report.get('status')=='PASS'and source_report.get('poseCases')==16 and source_report.get('headMode')=='authored-cartoon-head-v1','Source16 current gate incomplete')
 flags=source_report.get('verificationArgs',[])
 need(all(x in flags for x in ['--require-casting','--require-source-files','--require-render-rig=21'])and any(x.startswith('--recorded-source-replay=')for x in flags),'Current source gate did not replay pinned exports strictly')
 source_rel=FAMILY+'/reports/current-source-replay.json';stage(source_rel,source_report)
 probe=Path(__file__).with_name('probe_festival11_characters.mjs')
 if not probe.exists():probe=repo/FAMILY/'tools/probe_festival11_characters.mjs'
 need(probe.exists(),'Actual Festival11 CPU probe missing')
 actual=json.loads(subprocess.check_output(['node',str(probe),'--root='+str(repo)],cwd=repo,text=True))
 old_ledger=old['art/characters/cartoon-10/current-render-manifest.json'];current_profile=read(repo/'game3d/src/character-render-profile.json')
 need(current_profile==old_ledger['profile']and actual['declared']['id']==current_profile['id']=='cartoon-09-soft-lit-toon-01','Technical Toon profile changed')
 need(actual['gradient']['byteLength']==1024 and actual['gradient']['dataSHA256']==old_ledger['sharedGradient']['dataSHA256'],'Actual shared gradient changed')
 need(actual['cpuShader']['vertexUnchanged']and actual['cpuShader']['fragmentUnchanged']and not actual['cpuShader']['r8Declared'],'Unexpected Toon/R8 shader hook')
 installed=read(repo/'game3d/public/licenses/character-models.json')
 installed_ok=all(installed['characters'][a]['identityHash']==actual['identities'][a]['hash']and installed['characters'][a]['identitySources']==actual['identities'][a]['sources']for a in ACTORS)
 need(installed_ok or args.diagnostic_current,'Refresh actual model identities before promotion')
 for a in ACTORS:
  need(actual['identities'][a]['sources'].get('src/festival-character-style.js')==record('game3d/src/festival-character-style.js')['sha256'],'Current identity omits Festival11 style')
  rgb=actual['pigmentation'][a];rho=actual['surface'][a];style=actual['style'][a]
  need(rgb['sourceSHA256']==rho['sourceSHA256']==masters[a]and rgb['sculptSourceSHA256']is None,'False active source/sculpt declaration')
  need(rgb['count']*3==rgb['byteLength']<=48*1024 and rho['count']==rho['byteLength']<=5120,'RGB8/R8 budget changed')
  need(rho['roughnessSHA256']==old_ledger['retainedSkinRoughnessData'][a]['roughnessSHA256'],'Retained R8 changed')
  need(style['face']['policy']=='festival11-source-surface-pigment-v1'and style['face']['sourceSHA256']==masters[a]and style['face']['geometryUnchanged']and style['face']['changedVertices']>100,'Missing source-bound facial overlay')
  need(style.get('baseColorSHA256')==old_ledger['facePigmentation'][a]['colorSHA256']and style.get('baseRoughnessSHA256')==old_ledger['retainedSkinRoughnessData'][a]['roughnessSHA256'],'Festival overlay must compose over exact published C10 RGB8/R8')
  need(rgb['policy']=='festival11-source-surface-pigment-v1'and rgb['basePolicy']=='wholegame06-warm-neutral-neck-rgb8-v1'and rgb['overlayPolicy']=='festival11-source-surface-pigment-v1','Composed face policy is not explicit')
  need(style['wardrobe']['policy']=='festival11-source-surface-pigment-v1'and style['wardrobe']['totalBytes']<=48*1024,'Missing bounded actual garment pigment')
  need(sorted(x['part']for x in style['garments'])==['bottom','top'],'Real shirt/trouser pigment required')
  for item in style['garments']:
   need(item['source']['sourceSHA256']==masters[a]and item['pigment']['sourceSHA256']==masters[a],'Garment pigment source mismatch')
   need(item['vertexColors']is True and item['normalized']is True and item['itemSize']==3 and item['count']*3==item['byteLength']and item['materialType']=='MeshToonMaterial'and item['materialColor']==[1,1,1],'Actual garment RGB8 binding differs')
  old_geometry=old_ledger['source']['activeOriginalHead']['actualCPUConsumedGeometry'][a]
  for part in ['face','hair']:
   g=actual['activeGeometry'][a][part];prior=old_geometry[part]
   for key in ['vertexCount','indexCount','positionSHA256','normalSHA256','uvSHA256','indexSHA256','groups','morphTargetsRelative','morphs']:need(g[key]==prior[key],a+'/'+part+'/'+key+' changed despite retained source')
  roles=actual['roles'][a]
  need(roles['fabric']['vertexColors']and roles['fabric']['posedNormal'],'Real garment RGB8 or posed-normal hook missing')
  for name in ['skin','bodySkin','fabric','hair']:
   need(roles[name]['type']=='MeshToonMaterial'and roles[name]['gradient']and roles[name]['environmentIBL']is False and roles[name]['roughness']is None,'False Toon/IBL/PBR claim')
 code=[record(rel)for rel in CODE]
 maps={};total=0
 for a in ACTORS:
  for kind in ['face-color','hair']:
   rel=f'game3d/public/textures/characters/{a}-{kind}.webp';m=record(rel);need(m['sha256']==sha(old_bytes(rel)),'Retained texture changed')
   im=Image.open(repo/rel).convert('RGBA');need(im.size==(512,512)and im.getextrema()[3]==(255,255),'Expected original opaque512 map')
   maps[Path(rel).name]={**m,'dimensions':[512,512],'decodedRGBASHA256':sha(im.tobytes()),'retainedFromCommit':BASE,'license':'CC0-1.0'};total+=m['bytes']
 need(total==5942,'Expected unchanged5942B four-map set')
 brand_manifest=record('art/festival11/brand/manifest.json');brand_verify=record('art/festival11/brand/verification.json')
 brand_assets=[record('game3d/src/assets/brand/festival11/wordmark-stacked.svg')]+[record('game3d/public/'+name)for name in ['icon-192.png','icon-512.png','favicon.svg']]
 native={'status':'PENDING','reports':[],'observed':[],'meaning':'CPU construction only. No current native observations or artistic acceptance transferred from C10.'}
 if args.native_report:
  cfg={'repo':str(repo),'files':[str(x.resolve())for x in args.native_report],'expected':masters,'current':actual}
  verifier=Path(__file__).with_name('verify_festival11_native.mjs')
  if not verifier.exists():verifier=repo/FAMILY/'tools/verify_festival11_native.mjs'
  need(verifier.exists(),'Native report verifier missing')
  seen=json.loads(subprocess.check_output(['node',str(verifier)],cwd=repo,text=True,input=json.dumps(cfg)))
  native={'status':'CURRENT_NATIVE_FESTIVAL11_BUFFERS_AND_TOON_BINDINGS_OBSERVED','observed':seen,'reports':[{'file':str(x.resolve()),'bytes':x.stat().st_size,'sha256':sha(x.read_bytes())}for x in args.native_report],'currentAttributeGPUValuesObserved':False,'meaning':'Both actual heroes observed with exact current model IDs, source-bound CPU face/garment RGB8, retained inactive R8 and actual compiled Toon/shared-gradient material observations. Explicit texture-unit sampler observations belong to the separate native public proof. No GPU attribute-byte readback, physical phone FPS or human playtest is inferred.'}
 portrait_file='game3d/public/licenses/character-portraits.json';portraits=read(repo/portrait_file)
 menu={'status':'PENDING_REPLACEMENT_NOT_VALIDATED','record':record(portrait_file),'kind':portraits.get('kind')}
 if not args.allow_pending_portraits:
  need(portraits.get('kind')=='offline-game-renderer-portraits','Current native model stills required')
  for a in ACTORS:
   row=portraits['portraits'][a];need(row['modelIdentityHash']==actual['identities'][a]['hash']and row['identitySources']==actual['identities'][a]['sources'],'Current portrait model differs: '+a)
   for variant in row['variants']:
    b=(repo/'game3d/src/assets/portraits'/variant['file']).read_bytes();need(sha(b)==variant['sha256']and len(b)==variant['bytes'],'Portrait variant differs')
   src=row['sourceImage'];b=(repo/src['file']).read_bytes();need(sha(b)==src['sha256']and len(b)==src['bytes'],'Original portrait PNG differs')
  # The established projection verifier rejects recipe/render-hash/source drift.
  subprocess.check_output(['node','--input-type=module','--eval',"import fs from 'node:fs';import{projectPortraitRuntime}from './tools/portrait_runtime_projection.mjs';projectPortraitRuntime(JSON.parse(fs.readFileSync('game3d/src/assets/portraits/provenance.json')));"],cwd=repo,text=True)
  menu['status']='CURRENT_NATIVE_MODEL_AND_PIXELS_VERIFIED'
 source={'retainedFromPublishedCartoon10':{'commit':BASE,'files':retained,'unchanged':True,'freshBlenderExecutedThisPass':False},'masters':masters,'activeMode':'authored-cartoon-head-v1','legacyHeadSculptConsumed':False,'actualCPUConsumedGeometry':actual['activeGeometry'],'currentStrictReplay':{'file':source_rel,'sha256':sha(dump(source_report)),'status':'PASS','poses':16,'meaning':'Current consumer/physical gates recomputed against recorded independently authored C10 exports; not a new Blender run.'}}
 pigment={'policy':'festival11-source-surface-pigment-v1','faceComposition':'Exact C10 source-bound RGB8 base multiplied by original F11 cheek/freckle pigment; R8 unchanged and inactive','face':actual['pigmentation'],'retainedR8':actual['surface'],'actualHeroStyle':actual['style'],'source':record('game3d/src/festival-character-style.js'),'addedTextures':0,'addedDraws':0,'garmentPigment':'Original RGB8 source-position colour panels, sash and star emblems on actual skinned top/bottom; material.vertexColors=true and white multiplier. Not a scalar-colour garment.'}
 render=copy.deepcopy(old_ledger['profile']);render={'declared':render,'actualCPUCreatedRoles':actual['roles'],'sharedGradient':actual['gradient'],'CPUShaderLibraryHook':actual['cpuShader'],'regionalRoughnessConsumed':False,'actorIBL':False,'nativeShaderWitness':native,'activeMapBytes':total,'performanceScope':'Typed-array byte counts only; no measured phone FPS/VRAM claim.'}
 scope={'kind':'FESTIVAL11_PROVENANCE_AND_BOUNDED_NATIVE_OBSERVATION','note':'Current retained sources, original pigment, actual factories/IDs and optional current native reports. Art, gameplay, public and offline release acceptance remain separate.'}
 common={'maps':maps,'renderProfile':render,'runtimeGeometryContext':source,'runtimeMaterialSources':code,'vertexPigmentation':pigment,'reviewScope':scope,'menuPortraits':menu,'documentation':'docs/FESTIVAL-11-2026-12-01.md'}
 atlas=copy.deepcopy(old[PUBLIC[0]]);atlas.update(common);atlas.update({'schema':8,'kind':'festival11-original-character-source-pigment-and-retained-four512-maps','authoring':'Retained editable Cartoon10 head/hair/body; original F11 source-bound pigment, eyebrows, expressions and motion.','historicalPublishedCartoon10':history[PUBLIC[0]]})
 child=copy.deepcopy(old[PUBLIC[1]]);child.update(common);child.update({'schema':6,'title':'Festival11 original cartoon personality on retained editable child models','historicalPublishedCartoon10':history[PUBLIC[1]],'licenseScope':'Retained original Cartoon10 head/hair and MakeHuman-derived body/garments CC0-1.0. Original F11 pigment/brow/brand artwork CC0-1.0. Project/Three code keeps its license; former OpenAI illustrations keep their separate provenance.'})
 sport=copy.deepcopy(old[PUBLIC[2]]);sport.update({'schema':6,'kind':'historical-sport-patterns-current-source-bound-vertex-pigment','historicalPublishedCartoon10':history[PUBLIC[2]],'documentation':'docs/FESTIVAL-11-2026-12-01.md','reviewScope':scope});sport['runtime'].update({'mode':'toon','material':'MeshToonMaterial with actual source-bound RGB8 garment colour panels','pigmentSource':record('game3d/src/festival-character-style.js'),'vertexColors':True,'vertexPigmentation':pigment['actualHeroStyle'],'servedTextileImages':0,'environmentIBL':False,'regionalRoughnessConsumed':False})
 for rel,obj in zip(PUBLIC,[atlas,child,sport]):stage(rel,obj)
 tool=Path(__file__);tool_rel='tools/record_festival11_provenance.py';stage(tool_rel,tool.read_bytes())
 for file in [probe,Path(__file__).with_name('verify_festival11_native.mjs')]:
  if not file.exists():file=repo/FAMILY/'tools'/file.name
  stage(FAMILY+'/tools/'+file.name,file.read_bytes())
 ledger={'schema':1,'status':'FESTIVAL11_CURRENT_RETAINED_SOURCES_ACTUAL_PIGMENT_AND_MOTION_HASHED','diagnosticOnly':args.diagnostic_current,'source':source,'modelIdentities':actual['identities'],'installedModelManifestCurrent':installed_ok,'profile':current_profile,'materials':code,'facePigmentation':actual['pigmentation'],'retainedSkinRoughnessData':actual['surface'],'actualHeroStyle':actual['style'],'sharedGradient':actual['gradient'],'nativeShaderWitness':native,'menuPortraits':menu,'maps':maps,'activeMapBytes':total,'brand':{'manifest':brand_manifest,'verification':brand_verify,'currentAssets':brand_assets},'featureModules':features,'historicalPublishedCartoon10':history,'reviewScope':scope,'recorder':{'file':tool_rel,'bytes':tool.stat().st_size,'sha256':sha(tool.read_bytes())}}
 stage(FAMILY+'/current-render-manifest.json',ledger);stage(FAMILY+'/expected-masters.json',masters)
 doc=f'''# Festival11 — mouvement, personnalité et fête\n\nLes têtes, coiffures, corps, vêtements, poids et sources éditables retenus sont exactement ceux de Cartoon10 `{BASE}`. Les objets `bright.cartoon-head` et `bright.cartoon-hair` restent actifs ; l’ancienne tête de sculpt n’est qu’une référence de raccord. Aucun nouveau Blender n’est revendiqué. Le consommateur actuel et ses16poses physiques sont revérifiés depuis les témoins d’export indépendants épinglés.\n\nFestival11 ajoute des sourcils distinctifs, une expression plus visible par le morph sauvegardé, des genoux/coudes plus souples et un geste de jambe suiveuse. Les joues/taches de rousseur composent un pigment RGB8 original sur la base C10 exacte ; les vêtements utilisent de vrais attributs RGB8 sur leurs surfaces skinnées, pour les panneaux, écharpes graphiques et emblèmes. Aucun nouveau mesh, atlas ou draw n’est ajouté par ce style. Les tableaux de valeurs et SHA des attributs réellement créés sont dans `art/characters/festival-11/current-render-manifest.json`.\n\nLe profil technique `{current_profile['id']}` reste volontairement identique : peau, vêtements et cheveux Toon, yeux Standard/Basic/Phong. Une seule rampe partagée256×1RGBA8 contient1024octets de données ; ce n’est pas une mesure GPU. Le visage consomme RGB8 ; R8 est conservé, source-identique et inactif dans le shader Toon. Les vêtements consomment désormais leurs couleurs par sommet, pas une simple couleur uniforme. Les quatre cartes512 inchangées totalisent5942octets.\n\nNatif : **{native['status']}**. {native['meaning']}\n\nPortraits : **{menu['status']}**. De nouveaux pixels du même héros/renderer sont nécessaires après les changements d’apparence et de mouvement ; une ancienne image ne reçoit jamais le nouvel ID. Le build qui capture une image peut différer du build qui l’intègre.\n\nLa marque vectorielle originale et ses icônes ont une provenance séparée sous `art/festival11/brand`. Les combos facultatifs utilisent de vraies figures puis une vraie réception, les animaux ajoutés donnent des repères visuels honnêtes et les feux d’artifice suivent les réussites réellement validées. Ces mécanismes ne sont pas certifiés par le présent ledger CPU ; leurs tests et revues natives restent séparés.\n\nLes métadonnées, portraits/documentation et recorder publiés C10 sont archivés octet pour octet sous `art/characters/festival-11/history/cartoon-10/`. Leur acceptation ne vaut pas pour F11. Les sources originales et pigments gardent CC0-1.0, le code ses licences propres, et les anciens dessins OpenAI leur attribution distincte. Aucun niveau AAA, téléphone physique ou beauté n’est inféré des tests.\n'''
 stage('docs/FESTIVAL-11-2026-12-01.md',doc.encode())
 # Refuse a torn recording while another owner edits a dependency.
 for rel,want in list(frozen.items()):need(record(rel)==want,'Input changed during recording: '+rel)
 out.mkdir(parents=True)
 for rel,b in staged.items():q=out/rel;q.parent.mkdir(parents=True,exist_ok=True);q.write_bytes(b)
 audit={'schema':1,'status':'PROMOTED_FESTIVAL11_PROVENANCE'if args.promote else'STAGED_FESTIVAL11_PROVENANCE','masters':masters,'currentModelIdentities':{a:actual['identities'][a]['hash']for a in ACTORS},'installedModelManifestCurrent':installed_ok,'nativeStatus':native['status'],'portraitStatus':menu['status'],'canonicalWrites':len(staged)if args.promote else 0,'files':{rel:{'bytes':len(b),'sha256':sha(b)}for rel,b in staged.items()},'limits':['CPU/source consistency and optional native report replay only; not artistic, device FPS or public release approval.']}
 if args.promote:
  for rel,b in staged.items():
   q=repo/rel
   if'/history/'in rel and q.exists():need(q.read_bytes()==b,'Historical target differs');continue
   q.parent.mkdir(parents=True,exist_ok=True);tmp=q.with_name(q.name+'.festival11tmp');tmp.write_bytes(b);tmp.replace(q)
 (out/'audit.json').write_bytes(dump(audit));print(json.dumps({k:audit[k]for k in ['status','nativeStatus','portraitStatus','canonicalWrites','currentModelIdentities']}))
if __name__=='__main__':main()
