"""Stage Whole-game06 provenance outside the repository; never modifies source/assets.
Requires explicit expected master SHA values. Reads actual masters and both
FULL/HEAD source links, real material classes in Node, map bytes and recipe.
It certifies consistency only, never native art/performance acceptance.
"""
from pathlib import Path
import argparse, hashlib, json, re, shutil, subprocess
from PIL import Image


def sha(path): return hashlib.sha256(path.read_bytes()).hexdigest()
def require(value, message):
    if not value: raise ValueError(message)
def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--repo-root',type=Path,required=True)
    parser.add_argument('--output-dir',type=Path,required=True)
    parser.add_argument('--config',type=Path,required=True)
    parser.add_argument('--expected-masters',type=Path,required=True)
    parser.add_argument('--native-proof',type=Path,required=True,help='Actual completed Root studio03 report')
    parser.add_argument('--native-study',type=Path,required=True,help='Frozen prepared.json for that actual report')
    parser.add_argument('--history-root',type=Path,help='Staged repository-relative history; defaults to repo-root')
    parser.add_argument('--repro-dir',type=Path,required=True,help='Actual four-map exact resize replay output')
    args=parser.parse_args();repo=args.repo_root.resolve();out=args.output_dir.resolve();history=(args.history_root or repo).resolve()
    require(out!=repo and repo not in out.parents,'Output must be outside canonical repository')
    require(out!=history and history not in out.parents,'Output must not overwrite history input')
    cfg=json.loads(args.config.read_text());family=cfg['family'];require(cfg['documentPath']=='docs/WHOLE-GAME-06-CHARACTERS-2026-11-30.md','Character provenance must not overwrite the Root gameplay document');expected=json.loads(args.expected_masters.read_text())
    require(set(expected)==set(cfg['characterIds']),'Expected masters must name exactly both actors')
    for char,value in expected.items(): require(isinstance(value,str) and re.fullmatch('[0-9a-f]{64}',value),char+' requires an explicit real master SHA256')
    def record(rel,root=repo):
        p=root/rel;return {'file':rel,'bytes':p.stat().st_size,'sha256':sha(p)}
    def write(rel,value):
        p=out/rel;p.parent.mkdir(parents=True,exist_ok=True)
        p.write_text(json.dumps(value,ensure_ascii=False,indent=2)+'\n' if not isinstance(value,str) else value)
    def stage_bytes(rel,b):
        p=out/rel;p.parent.mkdir(parents=True,exist_ok=True);p.write_bytes(b)
    profile=json.loads((repo/'game3d/src/character-render-profile.json').read_text())
    for key,expected_value in [('mode',cfg['expectedMode']),('characterIds',cfg['characterIds']),('textureKinds',cfg['textureKinds']),('textureSize',cfg['textureSize'])]:
        require(profile[key]==expected_value,'Active profile mismatch: '+key)
    full=json.loads((repo/'game3d/src/data/human-sport.json').read_text());head=json.loads((repo/'game3d/src/data/human-sculpt.json').read_text())
    masters={}
    for char in profile['characterIds']:
        rel=f'art/characters/sculpt/{char}/source.blend';entry=record(rel)
        require(entry['sha256']==expected[char],char+' expected master is not installed')
        f=full['characters'][char]['source'];h=head['sources'][char]
        require(f['blendSHA256']==entry['sha256'],char+' FULL/master mismatch')
        require(h['blendSHA256']==entry['sha256'],char+' HEAD/master mismatch')
        require(f['blend']==rel and h['blend']==rel,char+' source path must be canonical master')
        masters[char]={'master':entry,'fullSource':f,'headSource':h}
    # Actual CPU-created classes, not just labels copied from profile text.
    module=(repo/'game3d/src/character-surfaces.js').as_uri();profile_module=(repo/'game3d/src/character-render-profile.js').as_uri();face_module=(repo/'game3d/src/face-geometry.js').as_uri();has_pigment=(repo/'game3d/src/face-pigmentation.js').exists()
    probe="""import * as S from __MODULE_URL__;import {CHARACTER_RENDER_PROFILE as P} from __PROFILE_URL__;import {createHash} from 'node:crypto';
const roles={};for(const c of ['marc','claire']){let m={skin:S.makeFaceMaterial(c),bodySkin:S.makeBodySkinMaterial(c),fabric:S.makeGarmentMaterial(c+'-top',0x13cad2),hair:S.makeNativeHairMaterial(c)};for(const k of ['sclera','iris','pupil','cornea'])m['eye-'+k]=S.makeEyeMaterial(k,c);roles[c]=Object.fromEntries(Object.entries(m).map(([k,v])=>[k,{type:v.type,vertexColors:v.vertexColors===true,skinSurfaceResponse:v.userData.skinSurfaceResponse||null,standard:v.isMeshStandardMaterial===true,physical:v.isMeshPhysicalMaterial===true,normalMap:!!v.normalMap,roughnessMap:!!v.roughnessMap,emissive:v.emissive?.getHex()??null,roughness:v.roughness??null,envMapIntensity:v.envMapIntensity??null,color:v.color.toArray(),opacity:v.opacity,gradient:!!v.gradientMap,alphaTest:v.alphaTest,posedNormal:k==='fabric'?!!S.enableGarmentPosedNormals(v).defines?.USE_POSED_GARMENT_NORMALS:null}]));for(const v of Object.values(m))v.dispose();}const pigmentation={},surface={};if(__HAS_PIGMENT__){const{createFaceGeometry}=await import(__FACE_MODULE_URL__);for(const c of['marc','claire']){const g=createFaceGeometry({female:c==='claire'}),p=g.attributes.position,a=g.attributes.color;let neutral=0,changed=0;for(let i=0;i<p.count;i++){const rgb=[a.array[i*3],a.array[i*3+1],a.array[i*3+2]];if(p.getY(i)<=-.135||p.getZ(i)<=.065){neutral++;if(rgb.some(v=>v!==255))throw Error('Nonneutral neck/back pigment');}if(rgb[1]<255||rgb[2]<255)changed++;}pigmentation[c]={...g.userData.facePigmentation,arrayType:a.array.constructor.name,itemSize:a.itemSize,normalized:a.normalized,count:a.count,byteLength:a.array.byteLength,neutralProtectedVertices:neutral,changedVertices:changed,colorSHA256:createHash('sha256').update(new Uint8Array(a.array.buffer,a.array.byteOffset,a.array.byteLength)).digest('hex')};const rho=g.attributes.skinRoughness;if(!rho)throw Error('Actual regional roughness attribute missing');let min=255,max=0;for(let i=0;i<p.count;i++){const v=rho.array[i];min=Math.min(min,v);max=Math.max(max,v);if((p.getY(i)<=-.135||p.getZ(i)<=.065)&&v!==179)throw Error('Nonneutral neck/back roughness');}surface[c]={...g.userData.skinSurfaceResponse,arrayType:rho.array.constructor.name,itemSize:rho.itemSize,normalized:rho.normalized,count:rho.count,byteLength:rho.array.byteLength,rawRange:[min,max],roughnessSHA256:createHash('sha256').update(new Uint8Array(rho.array.buffer,rho.array.byteOffset,rho.array.byteLength)).digest('hex')};g.dispose();}}console.log(JSON.stringify({declared:P,roles,pigmentation,surface}));""".replace('__MODULE_URL__',json.dumps(module)).replace('__PROFILE_URL__',json.dumps(profile_module)).replace('__FACE_MODULE_URL__',json.dumps(face_module)).replace('__HAS_PIGMENT__',json.dumps(has_pigment))
    actual=json.loads(subprocess.check_output(['node','--input-type=module','--eval',probe],text=True))
    expected_roles={'skin':'MeshStandardMaterial','bodySkin':'MeshStandardMaterial','fabric':'MeshStandardMaterial','hair':'MeshStandardMaterial','eye-sclera':'MeshStandardMaterial','eye-iris':'MeshStandardMaterial','eye-pupil':'MeshBasicMaterial','eye-cornea':'MeshPhongMaterial'}
    for char,roles in actual['roles'].items():
        require({k:v['type'] for k,v in roles.items()}==expected_roles,char+' actual material type mismatch')
        for role,state in roles.items():require(not state['physical'] and not state['normalMap'] and not state['roughnessMap'] and not state['gradient'],char+' unexpected heavy material/map: '+role)
        require(roles['fabric']['posedNormal'] is True,char+' posed-normal hook absent')
    if cfg.get('facePigmentation'):
        expected_pigment=cfg['facePigmentation'];require(set(actual['pigmentation'])==set(profile['characterIds']),'Actual generated face pigment missing')
        for char,pigment in actual['pigmentation'].items():
            require(pigment['policy']==expected_pigment['policy'],char+' face pigment policy mismatch')
            require(pigment['arrayType']=='Uint8Array' and pigment['itemSize']==3 and pigment['normalized'] is True,char+' face pigment storage mismatch')
            require(pigment['count']==pigment['vertexCount'] and pigment['byteLength']==pigment['count']*3 and pigment['byteLength']<=expected_pigment['maxBytesPerActor'],char+' face pigment budget mismatch')
            require(pigment['sourceSHA256']==masters[char]['master']['sha256'],char+' face pigment not generated from current source')
            require(pigment['neutralProtectedVertices']>100 and pigment['changedVertices']>100,char+' protected or active face pigment missing')
            require(actual['roles'][char]['skin']['vertexColors'] is True and actual['roles'][char]['bodySkin']['vertexColors'] is False,char+' face/body pigment material binding mismatch')
    for char,response in actual['surface'].items():
        want=cfg['skinSurfaceResponse'];require(response['policy']==want['policy'] and response['attribute']==want['attribute'],char+' roughness policy mismatch')
        require(response['arrayType']=='Uint8Array' and response['itemSize']==1 and response['normalized'] is True,char+' roughness storage mismatch')
        require(response['count']==response['vertexCount'] and response['byteLength']==response['count']<=want['maxBytesPerActor'],char+' roughness budget mismatch')
        require(response['sourceSHA256']==masters[char]['master']['sha256'],char+' roughness source mismatch')
        require(actual['roles'][char]['bodySkin']['skinSurfaceResponse'] is None,char+' body unexpectedly requires the head roughness hook')
    native=json.loads(args.native_proof.read_text());study=json.loads(args.native_study.read_text())
    require(native['status']=='CAPTURED_CONTROLS_MATCHED_ART_REVIEW_REQUIRED' and len(native['renders'])==8 and native['errors']==[],'Native studio proof incomplete/failed')
    require(native['preparedSHA256']==sha(args.native_study),'Native proof belongs to another prepared snapshot')
    native_variant=next(v for v in study['variants'] if v['name']=='candidate')
    for rel in ['game3d/src/anatomical-surfaces.js','game3d/src/face-pigmentation.js','game3d/src/character-render-profile.js','game3d/src/character-render-profile.json']:
        require(sha(repo/rel)==native_variant['hashes'][rel],'Native material source differs from canonical: '+rel)
    native_scope=cfg.get('nativeWitnessScope','same-source')
    require(native_scope in ['same-source','material-code-only'],'Unknown native witness scope')
    observed=[];sources_at_capture={}
    for shot in native['renders']:
        if shot['variant']!='candidate':continue
        char=shot['actor'];runtime=shot['runtime'];state=runtime['skinSurfaceResponse'];captured_source=native_variant['actors'][char]['head']['blendSHA256']
        require(runtime['head']['sourceSHA256']==runtime['body']['blendSHA256']==captured_source,char+' native proof internally disagrees with its frozen captured master')
        if native_scope=='same-source':require(captured_source==expected[char],char+' native proof uses another master')
        require(state['geometry']['sourceSHA256']==captured_source and state['geometry']['policy']==cfg['skinSurfaceResponse']['policy'],char+' native regional roughness source mismatch')
        sources_at_capture[char]=captured_source
        require(state['compiled']['policy']==cfg['skinSurfaceResponse']['policy'] and state['compiled']['afterRoughnessMap'] is True and state['compiled']['normalShaderUnchanged'] is True,char+' actual Standard compilation not observed')
        require(state['attribute']['arrayType']=='Uint8Array' and state['attribute']['normalized'] is True and state['attribute']['itemSize']==1 and state['attribute']['byteLength']==actual['surface'][char]['byteLength'],char+' native R8 attribute mismatch')
        observed.append({'actor':char,'view':shot['view'],'controlsSHA256':shot['controlsSHA256'],'compiled':state['compiled'],'attribute':state['attribute']})
    require(len(observed)==4,'Both actors and views must have real native compilation witnesses')
    native_witness={'report':{'file':family+'/review/studio03-review.json','sha256':sha(args.native_proof)},'prepared':{'file':family+'/review/studio03-prepared.json','sha256':sha(args.native_study)},'observed':observed,'scope':native_scope,'sourceSHA256AtCapture':sources_at_capture,'currentSourceSHA256':expected,'currentGeometryNativeObserved':native_scope=='same-source','currentAttributeGPUValuesObserved':native_scope=='same-source','meaning':'Compilation of exact same four material modules and matching R8 layout only; native source remains the original captured source. No current geometry/beauty/route acceptance transferred.' if native_scope=='material-code-only' else 'Same-source controlled8image studio and compiledR8; art, actualSun, route and performance remain separate.'}
    # Frozen previous active Sunny05 ledger, exact bytes; no old receipt relabel.

    history_manifest=history/cfg['archiveManifest'];hm=json.loads(history_manifest.read_text());old={}
    for name,entry in hm['files'].items():
        p=history/entry['archivedFile'];require(sha(p)==entry['sha256'] and p.stat().st_size==entry['bytes'],'Historical record changed: '+name)
        stage_bytes(entry['archivedFile'],p.read_bytes());old[name]=json.loads(p.read_text()) if name.endswith('.json') else p.read_text()
    stage_bytes(cfg['archiveManifest'],history_manifest.read_bytes())
    previous_atlas=old['atlas-provenance.json'];previous_child=old['child-cast.json']
    maps={}
    for char in profile['characterIds']:
        for kind in profile['textureKinds']:
            name=f'{char}-{kind}.webp';rel='game3d/public/textures/characters/'+name;e=record(rel);im=Image.open(repo/rel)
            want=cfg['expectedMaps'][name];require(im.size==(512,512),name+' wrong dimensions')
            require(e['sha256']==want['sha256'] and e['bytes']==want['bytes'],name+' changed from retained four-map input')
            require((repo/rel).read_bytes()==(args.repro_dir/name).read_bytes(),name+' differs from actual resize replay')
            maps[name]={**e,'url':'textures/characters/'+name,'dimensions':[512,512],'colourSpace':'sRGB','source':previous_atlas['maps'][name]['source'],'alpha':previous_atlas['maps'][name]['alpha'],'changedByWhole-game06':False}
    public_maps=sorted(p.name for p in (repo/'game3d/public/textures/characters').glob('*.webp'))
    require(public_maps==sorted(maps),'Unused active/public character maps present')
    total=sum(e['bytes'] for e in maps.values());require(total==cfg['expectedTextureBytes'],'Four-map byte budget changed')
    shader_paths=['game3d/src/character-render-profile.json','game3d/src/character-render-profile.js','game3d/src/character-render-profile-contract.js','game3d/src/character-standard-material.js','game3d/src/anatomical-surfaces.js','game3d/src/character-surfaces.js','game3d/src/posed-garment-normals.js','game3d/src/native-wardrobe.js','game3d/src/player.js']
    if has_pigment:shader_paths.extend(['game3d/src/face-geometry.js','game3d/src/face-pigmentation.js'])
    material_sources=[record(p) for p in shader_paths]
    resize=json.loads((args.repro_dir/'resize-proof.json').read_text())
    require(resize['generatorSHA256']==sha(repo/cfg['resizeGenerator']),'Resize generator differs from replay')
    require(resize['configSHA256']==sha(repo/cfg['resizeConfig']),'Resize config differs from replay')
    require(resize['sourceManifestSHA256']==sha(repo/cfg['resizeInputManifest']),'Resize input manifest differs from replay')
    reproduction={'status':'EXACT_FOUR_FILES_MATCHED','generator':record(cfg['resizeGenerator']),'configuration':record(cfg['resizeConfig']),'inputManifest':record(cfg['resizeInputManifest']),'toolchain':resize['toolchain'],'method':resize['method'],'note':'Same retained512files, not a new Whole06 texture bake. Premultiplied filtering resamples hair coverage; not original1024alpha identity.'}
    source={'masters':masters,'full':record('game3d/src/data/human-sport.json'),'head':record('game3d/src/data/human-sculpt.json'),'renderRigVersion':{c:full['characters'][c]['renderRigVersion'] for c in profile['characterIds']},'sourceType':cfg['sourceGeometry']}
    archived=lambda name:{'file':hm['files'][name]['archivedFile'],'sha256':hm['files'][name]['sha256'],'bytes':hm['files'][name]['bytes'],'served':False}
    scope={'kind':'PROVENANCE_ONLY_NOT_NATIVE_ACCEPTANCE','note':cfg['reviewScope']}
    render={'mode':'standard','profile':record('game3d/src/character-render-profile.json'),'declared':actual['declared'],'actualCPUCreatedRoles':actual['roles'],'facePigmentation':actual['pigmentation'],'skinSurfaceResponse':actual['surface'],'nativeShaderWitness':native_witness,'textureKinds':profile['textureKinds'],'selectedActorFiles':2,'allActorFiles':4,'textureSize':512,'detailMaps':False,'clothMaps':False,'ramp':False,'skin':'MeshStandardMaterial','cloth':'Solid MeshStandardMaterial; no textile carrier','hair':'MeshStandardMaterial; retained native alpha atlas','eyes':{k.removeprefix('eye-'):v for k,v in expected_roles.items() if k.startswith('eye-')},'eyePigment':'Procedural64 iris pigment; no painted catchlights; restrained live Standard/Phong specular','posedNormals':'Existing live garment hook after skin, before normalMatrix; ShaderLib.standard','addedAtlasFiles':0,'addedScreenPasses':0,'addedRenderTargets':0,'addedMeshes':0,'environment':'Existing stage IBL borrowed; no actor PMREM','performanceScope':'Standard evaluates more lighting than Toon. No hardware FPS/VRAM or lower driver cost inferred from this ledger.','codeLicensing':'Three.js r160 MIT; project code recorded by SHA, not relicensed CC0 by this asset declaration.'}
    menu=record('game3d/public/licenses/character-portraits.json')
    common={'maps':maps,'renderProfile':render,'runtimeSculptContext':source,'runtimeMaterialSources':material_sources,'reproduction':reproduction,'reviewScope':scope}
    atlas={'schema':5,'kind':'whole-game06-four-retained-512-map-set','documentation':cfg['documentPath'],'authoring':'Retained MakeHuman-derived CC0 albedos and original pigment adaptations; Whole-game06 changes materials and geometry, not the four images.','size':512,'runtimeAssetCount':4,'expectedCompleteRuntimeAssetCount':4,**common,'nativeSources':previous_child['upstreamSkin'],'hairSources':previous_child['upstreamHair'],'historicalSunny05':archived('atlas-provenance.json'),'historicalInputs':'art/characters/toon-light-04/inputs/maps/ (10 original1024 PBR maps; six unused remain unserved)','menuIllustrations':{'record':menu,'kind':'Separate original OpenAI-generated2Dillustrations; unchanged, not covered by CC0 runtime3Dasset declaration'}}
    write('game3d/public/textures/characters/atlas-provenance.json',atlas)
    child={'schema':3,'license':'CC0-1.0','licenseScope':'Runtime MakeHuman-derived geometry/hair/skin and original asset pigment adaptations only. Excludes project/Three code and OpenAI menu illustrations.','title':'Whole-game06 child casting — Standard and four retained512albedos','notAScan':True,'upstreamSkin':previous_child['upstreamSkin'],'upstreamHair':previous_child['upstreamHair'],**common,'historicalSunny05':archived('child-cast.json'),'normalDetail':'No surface/normal/roughness atlas is active; old detail sources remain historical.','menuIllustrations':{'record':menu,'changed':False,'license':'Separate original generated2Dart terms, not CC0.'}}
    write('game3d/public/licenses/child-cast.json',child)
    sport={'schema':4,'kind':'historical-sport-patterns-current-solid-standard','license':'CC0-1.0','licenseScope':old['sport-textiles.json']['licenseScope'],'runtime':{'mode':'standard','servedTextileImages':0,'material':'Solid MeshStandardMaterial','pigmentSource':record('game3d/src/character-render-profile.js'),'posedNormals':'Retained live source-aware posedNormal hook'},'assets':old['sport-textiles.json']['assets'],'historicalSunny05':archived('sport-textiles.json'),'upstreamGeometry':record('docs/HUMAN-WARDROBE-SOURCES.json'),'reviewScope':scope,'note':'No textile image is attached, fetched or counted ready. Prior historical art/fit/gameplay receipts retain their original scope.'}
    write('game3d/public/licenses/sport-textiles.json',sport)
    write(family+'/current-render-manifest.json',{'schema':1,'status':'ACTUAL_CURRENT_MASTERS_PACKS_MAPS_MATERIAL_TYPES_HASHED','profile':profile,'source':source,'materials':material_sources,'actualCPUCreatedRoles':actual['roles'],'facePigmentation':actual['pigmentation'],'skinSurfaceResponse':actual['surface'],'nativeShaderWitness':native_witness,'maps':maps,'reproduction':reproduction,'historicalSunny05':{'manifest':record(cfg['archiveManifest'],history),'unchangedBytes':True},'menuIllustrations':menu,'reviewScope':scope})
    write(family+'/expected-masters.json',expected);write(family+'/provenance-config.json',cfg)
    stage_bytes(family+'/review/studio03-review.json',args.native_proof.read_bytes());stage_bytes(family+'/review/studio03-prepared.json',args.native_study.read_bytes())
    stage_bytes('tools/record_whole_game_character_provenance.py',Path(__file__).read_bytes())
    native_note=('La preuve native ci-dessous porte uniquement sur le code matériau identique et le même layoutR8, sous les anciens masters capturés '+json.dumps(sources_at_capture,ensure_ascii=False)+'. Elle ne montre pas la géométrie courante ni ses nouvelles valeursGPU : currentGeometryNativeObserved=false. Les RGB/R8 courants sont reconstruits et hashés enCPU depuis les vrais masters ci-dessus. La beauté actuelle attend ses propres images de Root.' if native_scope=='material-code-only' else 'La preuve native est reliée aux mêmes masters actuels. Sa portée reste les8photographies contrôlées, pas une route ni un FPS.')
    table='\n'.join(f"| `{n}` |512×512|{e['bytes']}| `{e['sha256']}` |" for n,e in maps.items())
    doc=f'''# Whole-game06 — personnages, matières et provenance\n\nProfil réel `{profile['id']}`, mode **Standard simple**, deux cartes512 par acteur, quatre au total (**{total} octets**). Peau/tissu/cheveux/sclère/iris : MeshStandardMaterial ; pupille : MeshBasicMaterial ; cornée : MeshPhongMaterial. Aucun atlas normal/roughness/textile ni rampe Toon active. Le corps, les tissus et les cheveux gardent une rugosité scalaire ; la peau et les cheveux reçoivent les vraies lumières et l’IBL existant. Une micro-pigmentation RGB8 normalisée et un canal de rugosité R8≤5Ko par tête est calculée une seule fois sur les vraies positions/landmarks finaux de la tête, après sculpt : joues/nez/lèvres légèrement plus chauds, cou/arrière exactement neutres et corps sans vertexColors. Son vrai SHA de données et le SHA source sont relevés dans le ledger, ~13.5Ko par tête, en remplacement de l’ancien RGB Float32. La rugosité régionale est réellement consommée par Standard après roughnessmap ; aucun code position/normale ne change, le corps garde sa rugosité scalaire. Les8photographies3D natives et les hooks compilés sont reliés par empreintes au code réellement testé. Il n’y a ni warp, ni atlas additionnel, ni calcul par frame. Le helper est inclus dans l’identity graph et dans les empreintes de code. Le hook des normales posées des vêtements reste après skinning et avant normalMatrix. Les iris64 sont procéduraux sans reflets blancs peints ; le reflet vivant reste sobre.\n\n|Carte|Dimensions|Octets|SHA-256|\n|---|---:|---:|---|\n{table}\n\nLes empreintes actuelles de tous les modules, masters FULL/HEAD et types réellement instanciés en Node sont dans `public/textures/characters/atlas-provenance.json`. Masters : Marc `{expected['marc']}`, Claire `{expected['claire']}`. Les packs FULL et HEAD pointent chacun vers ces vrais fichiers ; le recorder refuse toute divergence. Ce sont des dérivés MakeHuman CC0 éditables, pas des scans humains ni des modèles générés depuis les illustrations d’accueil.\n\n## Portée de la preuve de compilation\n\n{native_note}\n\n## Reproduction des images inchangées\n\n```sh\npython tools/bake_toon_character_maps.py --repo-root "$PWD" --output-dir /tmp/wholegame06-four512-replay\npython tools/record_whole_game_character_provenance.py --repo-root "$PWD" --output-dir /tmp/wholegame06-provenance-final --config art/characters/whole-game-06/provenance-config.json --expected-masters art/characters/whole-game-06/expected-masters.json --repro-dir /tmp/wholegame06-four512-replay --native-proof art/characters/whole-game-06/review/studio03-review.json --native-study art/characters/whole-game-06/review/studio03-prepared.json\n```\n\nLe nom historique du bake est conservé car les quatre fichiers d’images n’ont pas changé. La recette filtre le visage RGB et les cheveux RGBa prémultipliés en Lanczos512, revient en RGBA droit puis encode WebP96/94 method6. Les versions exactes sont dans le reçu. La couverture alpha est rééchantillonnée depuis1024, pas identique à l’original. Les dix images PBR source restent sous `art/characters/toon-light-04/inputs/maps/` ; les six non utilisées sont hors public.\n\n## Histoire, licence et limites\n\nLes précédents ledgers Sunny05 sont archivés **octet pour octet**, hors public, sous `{family}/inputs/provenance/sunny05/`. Les anciens reçus/captures/docs ne sont ni réécrits ni transférés comme acceptation du nouveau rendu. Les quatre images conservent leur provenance CC0 de données3D ; le code Three r160 reste MIT et le code projet n’est pas déclaré CC0 par ce ledger.\n\nLes illustrations d’accueil sont des œuvres2D originales générées par OpenAI, inchangées et régies séparément par `public/licenses/character-portraits.json` : **elles ne sont pas CC0**, ni des photographies/preuves d’identité du modèle3D.\n\nAucun atlas, maillage, passe écran, cible ou générateur PMREM acteur ajouté. Le stockage nominal RGBA8+mips des seuls quatre512 est ~5,33MiB ; ce n’est pas la VRAM réelle. Par rapport au Standard Sunny05, ce candidat ajoute un attribut R8 et un varying scalaire ; aucune baisse de coût/FPS n’est inférée. Ce document certifie une cohérence de provenance/reproduction ; beauté, compilation GPU, gameplay et latence exigent les rapports natifs séparés de Root.\n'''
    # Preserve only Root's explicit environment appendix, never stale masters
    # or old material prose in the previously generated document body.
    appendix='';existing_doc=repo/cfg['documentPath'];marker='\n## Atmosphères et couleurs du décor\n'
    if existing_doc.exists():
        previous=existing_doc.read_text()
        require(previous.count(marker)<=1,'Ambiguous repeated environment appendix')
        if marker in previous:appendix=marker+previous.split(marker,1)[1]
    if appendix:doc=doc.rstrip()+'\n'+appendix
    write(cfg['documentPath'],doc)
    audit={'schema':1,'status':'STAGED_NOT_CANONICALLY_WRITTEN','canonicalWrites':0,'actualMasterFULLHEADCoupled':True,'actualMaterialRolesChecked':True,'nativeWitnessScope':native_scope,'currentGeometryNativeObserved':native_scope=='same-source','preservedEnvironmentAppendixSHA256':hashlib.sha256(appendix.encode()).hexdigest() if appendix else None,'fourMapsUnchanged':True,'activeMapBytes':total,'historicalBytesPreserved':True,'resizeReplay':'EXACT_FOUR_FILES_MATCHED','menuIllustrationRecordUnchanged':menu,'reviewScope':scope}
    write('audit.json',audit);print(json.dumps(audit))
if __name__=='__main__':main()
