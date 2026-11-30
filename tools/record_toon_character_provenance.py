"""Stage truthful toon-light04 records outside the canonical repository.
Run again after the final source/export/profile merge; hashes are read, never
invented or copied forward from an older native-acceptance record.
"""
from pathlib import Path
import argparse,hashlib,json,re,shutil
from PIL import Image

parser=argparse.ArgumentParser(description=__doc__)
parser.add_argument('--repo-root',type=Path,required=True)
parser.add_argument('--output-dir',type=Path,required=True)
parser.add_argument('--config',type=Path,required=True)
parser.add_argument('--expected-masters',type=Path,required=True)
parser.add_argument('--repro-dir',type=Path)
args=parser.parse_args();repo=args.repo_root.resolve();out=args.output_dir.resolve()
if out==repo or repo in out.parents:raise ValueError('Stage outside canonical repository')
def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def record(rel):
 p=repo/rel
 return {'file':rel,'bytes':p.stat().st_size,'sha256':sha(p)}
def write(rel,value):
 p=out/rel;p.parent.mkdir(parents=True,exist_ok=True)
 p.write_text(json.dumps(value,ensure_ascii=False,indent=2)+'\n' if not isinstance(value,str) else value)
 return p
def copy(rel):
 p=out/rel;p.parent.mkdir(parents=True,exist_ok=True);shutil.copy2(repo/rel,p);return p

profile=json.loads((repo/'game3d/src/character-render-profile.json').read_text())
assert profile['mode']=='toon' and profile['textureKinds']==['face-color','hair'] and profile['textureSize']==512
expected=json.loads(args.expected_masters.read_text());full=json.loads((repo/'game3d/src/data/human-sport.json').read_text());head=json.loads((repo/'game3d/src/data/human-sculpt.json').read_text())
masters={}
for char in profile['characterIds']:
 rel=f'art/characters/sculpt/{char}/source.blend';entry=record(rel)
 assert entry['sha256']==expected[char],char+' accepted master not yet installed'
 assert full['characters'][char]['source']['blendSHA256']==entry['sha256'],char+' FULL/source mismatch'
 assert head['sources'][char]['blendSHA256']==entry['sha256'],char+' HEAD/source mismatch'
 masters[char]={'master':entry,'fullSource':full['characters'][char]['source'],'headSource':head['sources'][char]}

family='art/characters/toon-light-04';archive=family+'/inputs/provenance'
old={}
for label,rel in [('child','game3d/public/licenses/child-cast.json'),('sport','game3d/public/licenses/sport-textiles.json'),('atlas','game3d/public/textures/characters/atlas-provenance.json'),('adult','game3d/public/licenses/animated-cast.json')]:
 archived=f'{archive}/{label}-before-toon04.json';source=repo/archived if (repo/archived).exists() else repo/rel
 p=write(archived,source.read_text());old[label]=json.loads(source.read_text())
old_records={k:{'file':f'{archive}/{k}-before-toon04.json','sha256':sha(out/f'{archive}/{k}-before-toon04.json'),'bytes':(out/f'{archive}/{k}-before-toon04.json').stat().st_size,'served':False} for k in old}

inputs={}
for p in sorted((repo/family/'inputs/maps').glob('*.webp')):
 im=Image.open(p);assert im.size==(1024,1024)
 inputs[p.name]={'sha256':sha(p),'bytes':p.stat().st_size,'dimensions':list(im.size),'served':False}
assert len(inputs)==10
input_manifest={'schema':1,'kind':'immutable-ten-map-PBR-source-before-toon04','maps':inputs,'served':False,
 'meaning':'Four old albedos are resized into active512maps; two surface and four textile maps have no runtime URL in toon mode.'}
write(family+'/inputs/manifest.json',input_manifest)
write(family+'/texture-resize.json',json.loads(args.config.read_text()))
write(family+'/expected-masters.json',expected)
for name in ['bake_toon_character_maps.py','record_toon_character_provenance.py']:
 p=out/'tools'/name;p.parent.mkdir(parents=True,exist_ok=True);shutil.copy2(Path(__file__).parent/name,p)

maps={}
for char in profile['characterIds']:
 for kind in profile['textureKinds']:
  name=f'{char}-{kind}.webp';rel='game3d/public/textures/characters/'+name;entry=record(rel)
  im=Image.open(repo/rel);assert im.size==(512,512)
  if args.repro_dir:assert (repo/rel).read_bytes()==(args.repro_dir/name).read_bytes(),name+' does not match exact resize'
  maps[name]={**entry,'url':'textures/characters/'+name,'dimensions':[512,512],'colourSpace':'sRGB',
   'source':{'file':family+'/inputs/maps/'+name,**inputs[name]},
   'alpha':'Premultiplied Lanczos resampled coverage, not original pixel identity' if kind=='hair' else 'Opaque colour'}
assert len(list((repo/'game3d/public/textures/characters').glob('*.webp')))==4,'Unused runtime maps must be outside public'
removed=[name for name in inputs if name not in maps]
assert len(removed)==6
for name in removed:assert not (repo/'game3d/public/textures/characters'/name).exists()

shader_paths=['game3d/src/character-render-profile.json','game3d/src/character-render-profile.js','game3d/src/character-toon-material.js','game3d/src/anatomical-surfaces.js','game3d/src/character-surfaces.js','game3d/src/posed-garment-normals.js','game3d/src/native-wardrobe.js','game3d/src/player.js']
shaders=[record(p) for p in shader_paths]
profile_code=(repo/'game3d/src/character-render-profile.js').read_text()
gradient=json.loads(re.search(r'gradient:Object\.freeze\((\[[^]]+\])\)',profile_code).group(1));assert len(gradient)==32
assert 'THREE.LinearFilter' in (repo/'game3d/src/character-toon-material.js').read_text()
source_context={'masters':masters,'full':record('game3d/src/data/human-sport.json'),'head':record('game3d/src/data/human-sculpt.json'),
 'renderRigVersion':{k:v['renderRigVersion'] for k,v in full['characters'].items()},'sourceType':'Editable MakeHuman-derived CC0 geometry, not a human scan'}
reproduction={'status':'EXACT_FOUR_FILES_MATCHED' if args.repro_dir else 'RECIPE_RECORDED_REPLAY_PENDING',
 'generator':{'file':'tools/bake_toon_character_maps.py','sha256':sha(Path(__file__).parent/'bake_toon_character_maps.py')},
 'configuration':{'file':family+'/texture-resize.json','sha256':sha(args.config)},
 'inputManifest':{'file':family+'/inputs/manifest.json','sha256':sha(out/family/'inputs/manifest.json')},
 'method':'Face RGB Lanczos512 quality96; hair premultipliedRGBa Lanczos512 then straightRGBA quality94; WebP method 6 exact=True',
 'note':'Exact encoded reproduction is pinned to the Pillow/libwebp versions in the resize proof. Resampling changes hair alpha coverage.'}
if args.repro_dir and (args.repro_dir/'resize-proof.json').exists():
 reproduction['toolchain']=json.loads((args.repro_dir/'resize-proof.json').read_text())['toolchain']
upstream={'skin':old['child'].get('upstreamSkin',old['atlas'].get('nativeSources')),'hair':old['child'].get('upstreamHair'),
 'geometryRecord':record('game3d/public/licenses/character-models.json'),
 'archivedNormalDetailSources':{'status':'NOT_ACTIVE_IN_TOON','record':old_records['child']}}
render={'mode':'toon','profile':record('game3d/src/character-render-profile.json'),'textureKinds':profile['textureKinds'],
 'selectedActorFiles':len(profile['textureKinds']),'allActorFiles':len(maps),'textureSize':512,
 'skin':'MeshToonMaterial','cloth':'Solid MeshToonMaterial, no carrier map','hair':'MeshToonMaterial, native alpha map',
 'gradient':{'values':gradient,'width':32,'height':1,'filter':'LinearFilter','colourSpace':'NoColorSpace','shared':True},
 'eyes':{'sclera':'Untextured MeshToonMaterial','iris':'64px procedural pigment with two designed catchlights, MeshBasicMaterial','pupil':'MeshBasicMaterial','cornea':'Subtle MeshPhongMaterial'},
 'detailMaps':False,'hairAnisotropy':False,'pores':False,'posedNormals':'Existing live posedNormal hook retained for garments',
 'codeLicensing':'Three.js r160 is MIT. Project shader code is recorded by hash; this asset ledger does not relicense code as CC0.'}
scope={'kind':'PROVENANCE_ONLY_NOT_NEW_NATIVE_ACCEPTANCE','note':'Historical PBR/child03 reviews do not automatically certify this toon04 source/material combination, every route, microscopic fit or physical-phone performance.'}
atlas={'schema':4,'kind':'toon-light04-four-active-map-set','authoring':'CC0 MakeHuman-derived albedos and original pigment adaptation, resized to512; original10-map PBR authoring remains unserved history.',
 'size':512,'maps':maps,'runtimeAssetCount':4,'expectedCompleteRuntimeAssetCount':4,'renderProfile':render,
 'runtimeSculptContext':source_context,'runtimeMaterialSources':shaders,'nativeSources':upstream['skin'],'hairSources':upstream['hair'],
 'reproduction':reproduction,'historicalInputs':{'all10':family+'/inputs/maps','removedFromPublic':removed,'previousAtlas':old_records['atlas']},
 'menuIllustrations':{'kind':'Separate original generated2Dart; NOT covered by CC0 geometry/texture declaration','record':record('game3d/public/licenses/character-portraits.json')},'reviewScope':scope}
write('game3d/public/textures/characters/atlas-provenance.json',atlas)
child={'schema':2,'license':'CC0-1.0','licenseScope':'Runtime MakeHuman-derived geometry/hair/skin and original asset pigment adaptations only. Excludes shader code and generated menu illustrations.',
 'title':'Child toon casting04 — four 512 albedos and coupled editable geometry','notAScan':True,'upstreamSkin':upstream['skin'],'upstreamHair':upstream['hair'],
 'sourceGeometry':source_context,'renderProfile':render,'maps':maps,'reproduction':reproduction,'runtimeMaterialSources':shaders,
 'historicalChild03':old_records['child'],'historicalAdult02':old_records['adult'],'normalDetail':'No skin surface atlas is used in this toon mode; older CC0 detail source records remain archived.',
 'menuIllustrations':'Original generated artwork under its own public/licenses/character-portraits.json declaration; no CC0 claim is made for it.','reviewScope':scope}
write('game3d/public/licenses/child-cast.json',child)
sport={'schema':3,'kind':'historical-sport-textile-patterns-and-current-solid-toon','license':'CC0-1.0','licenseScope':'Original archived procedural textile artwork; garment geometry retains its separately documented CC0 ancestry.',
 'runtime':{'mode':'toon','servedTextileImages':0,'material':'Solid MeshToonMaterial','pigmentSource':record('game3d/src/character-render-profile.js'),'posedNormals':'Retained source-aware live posedNormal attribute'},
 'assets':{name[:-5]:{'served':False,'archivedFile':family+'/inputs/maps/'+name,**inputs[name]} for name in removed if name.endswith(('-top.webp','-bottom.webp'))},
 'historicalCompleteAuthoringLedger':old_records['sport'],'upstreamGeometry':record('docs/HUMAN-WARDROBE-SOURCES.json'),
 'note':'The original four 1024 textile images are preserved as unserved history. No top/bottom image is attached, fetched or counted ready in toon mode. No old native textile acceptance is transferred automatically.'}
write('game3d/public/licenses/sport-textiles.json',sport)
adult={'schema':2,'kind':'historical-animated-adult02-archive','license':'CC0-1.0','licenseScope':'Historical MakeHuman-derived3Dasset adaptations, not current generated2Dmenu art',
 'activeRuntime':False,'completeArchivedRecord':old_records['adult'],'supersededBy':'public/licenses/child-cast.json','note':'Old six/ten 1024-map statements describe that archived PBR casting only.'}
write('game3d/public/licenses/animated-cast.json',adult)

header='> **Contexte historique, non description du runtime actuel.** Le rendu courant est\n> [toon-light04](TOON-LIGHT-04-2026-11-30.md) : quatre cartes 512 au total, deux par acteur,\n> vêtements en aplats sans cartes textiles. Les sources et reçus ci-dessous\n> conservent leur portée historique ; ils ne certifient pas la nouvelle combinaison.\n\n'
for name in ['CHILD-CAST-2026-11-30.md','SPORT-TEXTILES-PROVENANCE.md','ANIMATED-CAST-2026-11-30.md','HUMAN-ASSETS.md']:
 text=(repo/'docs'/name).read_text()
 if not text.startswith(header):text=header+text
 write('docs/'+name,text)
table='\n'.join(f"| `{name}` |512×512|{entry['bytes']}| `{entry['sha256']}` |" for name,entry in maps.items())
doc=f'''# Toon-light04 — sources et cartes actives\n\nLe runtime déclare `{profile['id']}` dans `game3d/src/character-render-profile.json`.\nIl utilise **deux cartes par acteur, quatre au total** : couleur du visage et cheveux,\n512×512. Les deux cartes de surface PBR et les quatre images textiles sont hors\ndu dossier public, archivées avec les quatre albedos 1024 originaux sous\n`art/characters/toon-light-04/inputs/maps/`. Aucun ancien compteur5/10 n'est\nutilisé comme compatibilité de readiness.\n\n| Carte active | Dimensions | Octets | SHA-256 |\n|---|---:|---:|---|\n{table}\n\nLes sources CC0 MakeHuman restent créditées dans les licences et archives.\nLes pigments et silhouettes sont des adaptations artistiques ; ce ne sont pas\ndes scans. Les deux masters canoniques sont ceux réellement consommés par\nFULL/HEAD : Marc `{masters['marc']['master']['sha256']}`, Claire\n`{masters['claire']['master']['sha256']}`. Le générateur refuse des packs dont le\nSHA de source diffère du vrai master. Les anciens reçus enfant03/adulte02 ne\nconstituent pas une acceptation automatique de cette combinaison.\n\n## Rendu léger\n\nPeau, tissus et cheveux emploient MeshToonMaterial et une rampe commune 32×1,\nfiltrée linéairement. Les vêtements ont une couleur unie, sans image textile,\npores, sheen, anisotropie ou carte de rugosité. Le hook des normales posées des\nvêtements reste appliqué après skinning et avant la matrice normale. Les iris\n64 px portent deux petits reflets dessinés assumés, non émissifs, sans maillage\nou passe supplémentaire. Ils ne sont pas présentés comme des reflets physiques.\nLes sources et empreintes des shaders sont dans `atlas-provenance.json`.\n\n## Reproduction exacte512\n\n```sh\npython tools/bake_toon_character_maps.py --repo-root "$PWD" --output-dir /tmp/trapeze-toon512-replay\n```\n\nLa recette figée utilise Lanczos, qualité WebP 96 pour le visage et 94 pour les\ncheveux, method 6. Les cheveux sont prémultipliés pendant le filtrage puis\nrepassés en RGBA droit. Leur alpha est **rééchantillonné** : il n'est pas identique\naux pixels 1024. Les versions Pillow/libwebp et le SHA du script figurent dans\nle reçu ; la reproduction encodée exacte dépend de cette chaîne. Le replay\nexterne a {'retrouvé les quatre fichiers servis octet pour octet' if args.repro_dir else 'été préparé, mais reste à exécuter'}.\n\nLe stockage nominal des seuls atlas RGBA8 avec mipmaps passe de 53,33 MiB\n(dix 1024) à 5,33 MiB(quatre 512). Ce n'est pas une mesure de VRAM : monde, PMREM,\ncibles, buffers, pilote et textures procédurales sont exclus. Cela ne prouve\nni beauté, ni FPS d'un téléphone physique.\n\n## Illustrations d'accueil\n\nLes images du menu sont des **illustrations originales générées par OpenAI**,\ndécrites dans `public/licenses/character-portraits.json`. Elles ont leur propre\nprovenance et termes ; cette déclaration CC0 des assets 3D ne les couvre pas.\nElles ne sont pas des photos du modèle et ne prouvent pas l'identité pixel/forme\ndu runtime. Aucun nouveau renderer n'est créé au menu pour ces cartes.\n'''
write('docs/TOON-LIGHT-04-2026-11-30.md',doc)
private={'schema':1,'status':'CURRENT_INSTALLED_MASTERS_AND_MAPS_HASHED','profile':profile,'source':source_context,'shaders':shaders,'maps':maps,'reproduction':reproduction,'archives':old_records,'reviewScope':scope}
write(family+'/current-render-manifest.json',private)
audit={'schema':1,'status':'STAGED_NOT_CANONICALLY_WRITTEN','canonicalMastersCoupled':True,'activeMapCount':len(maps),'activeMapBytes':sum(x['bytes'] for x in maps.values()),'removedSixNotPublic':removed,'reproduction':reproduction['status'],
 'menuLicenceUnchanged':record('game3d/public/licenses/character-portraits.json'),'canonicalWrites':0,
 'followUp':['Root must rerun recorder after any shader/profile/source edit before copying final records.','CLAUDE.md still has historical five/ten-map and menu-photo wording; root should update its active instructions separately.','Do not rerun the old child03/animated02 recorder over the current toon ledgers.']}
write('audit.json',audit)
print(json.dumps({'status':audit['status'],'maps':len(maps),'bytes':audit['activeMapBytes'],'canonicalMastersCoupled':True,'reproduction':audit['reproduction']}))
