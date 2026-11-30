"""CPU provenance recorder for Sun07. Stages by default; --promote is explicit.

Reads actual sources, FULL/HEAD links, factories and generated RGB8/R8. Native
reports are optional and remain separate from artistic/performance approval.
"""
from pathlib import Path
import argparse, ast, copy, hashlib, json, subprocess
from PIL import Image

BASE = '35fa2fb6303d80dbb9f879f930a4b215e84cc0b6'
FAMILY = 'art/characters/sun-07'
PUBLIC = ['game3d/public/textures/characters/atlas-provenance.json',
          'game3d/public/licenses/child-cast.json',
          'game3d/public/licenses/sport-textiles.json']
HISTORY = PUBLIC + ['game3d/public/licenses/character-models.json',
 'game3d/public/licenses/character-portraits.json',
 'game3d/src/assets/portraits/provenance.json', 'game3d/src/assets/portraits/runtime.json',
 'docs/WHOLE-GAME-06-CHARACTERS-2026-11-30.md',
 'art/characters/whole-game-06/current-render-manifest.json']
MATERIALS = ['game3d/src/character-render-profile.json',
 'game3d/src/character-render-profile.js', 'game3d/src/character-render-profile-contract.js',
 'game3d/src/character-standard-material.js', 'game3d/src/anatomical-surfaces.js',
 'game3d/src/character-surfaces.js', 'game3d/src/face-geometry.js',
 'game3d/src/face-pigmentation.js', 'game3d/src/posed-garment-normals.js',
 'game3d/src/native-wardrobe.js', 'game3d/src/player.js']
ACTORS = ['marc', 'claire']

def need(ok, message):
    if not ok: raise ValueError(message)
def digest(data): return hashlib.sha256(data).hexdigest()
def load(path): return json.loads(path.read_text())
def dump(value): return (json.dumps(value, ensure_ascii=False, indent=2)+'\n').encode()

def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('--repo-root',type=Path,required=True)
    p.add_argument('--out',type=Path,required=True)
    p.add_argument('--expected-masters',type=Path,required=True)
    p.add_argument('--native-report',type=Path,action='append',default=[])
    p.add_argument('--promote',action='store_true')
    args=p.parse_args(); repo=args.repo_root.resolve(); out=args.out.resolve()
    need(repo not in out.parents and out!=repo,'Stage output must be outside repository')
    need(not out.exists(),'Use a fresh output; preserve prior evidence')
    expected=load(args.expected_masters)
    need(set(expected)==set(ACTORS),'Expected SHA must name Marc and Claire')
    staged={}; old={}; history={}
    def record(rel):
        b=(repo/rel).read_bytes(); return {'file':rel,'bytes':len(b),'sha256':digest(b)}
    def stage(rel, value): staged[rel]=value if isinstance(value,bytes) else dump(value)
    for rel in HISTORY:
        b=subprocess.check_output(['git','show',BASE+':'+rel],cwd=repo)
        target=FAMILY+'/history/whole-game-06/'+rel
        stage(target,b); history[rel]={'file':target,'bytes':len(b),'sha256':digest(b),'served':False}
        if rel.endswith('.json'): old[rel]=json.loads(b)
    stage(FAMILY+'/history/whole-game-06/manifest.json',{'baseCommit':BASE,'files':history})
    profile=load(repo/'game3d/src/character-render-profile.json')
    need(profile['mode']=='standard' and profile['textureKinds']==['face-color','hair'] and profile['textureSize']==512,'Unexpected active map/profile contract')
    full=load(repo/'game3d/src/data/human-sport.json'); head=load(repo/'game3d/src/data/human-sculpt.json')
    masters={}
    for actor in ACTORS:
        rel=f'art/characters/sculpt/{actor}/source.blend'; m=record(rel)
        need(m['sha256']==expected[actor],actor+' expected master not installed')
        f=full['characters'][actor]['source']; h=head['sources'][actor]
        need(f['blend']==h['blend']==rel and f['blendSHA256']==h['blendSHA256']==expected[actor],actor+' FULL/HEAD/master mismatch')
        masters[actor]={'master':m,'fullSource':f,'headSource':h}
    # Reuse the established factory/data probe, never its hard-coded old scope.
    probe_file=repo/'tools/record_whole_game_character_provenance.py'
    tree=ast.parse(probe_file.read_text())
    expr=next(n.value for n in ast.walk(tree) if isinstance(n,ast.Assign) and any(isinstance(t,ast.Name) and t.id=='probe' for t in n.targets))
    while isinstance(expr,ast.Call) and isinstance(expr.func,ast.Attribute): expr=expr.func.value
    need(isinstance(expr,ast.Constant) and isinstance(expr.value,str),'Established CPU probe not found')
    probe=expr.value
    for key,rel in [('__MODULE_URL__','game3d/src/character-surfaces.js'),('__PROFILE_URL__','game3d/src/character-render-profile.js'),('__FACE_MODULE_URL__','game3d/src/face-geometry.js')]: probe=probe.replace(key,json.dumps((repo/rel).as_uri()))
    probe=probe.replace('__HAS_PIGMENT__','true')
    current=json.loads(subprocess.check_output(['node','--input-type=module','--eval',probe],cwd=repo,text=True))
    need(all(current['declared'][k]==profile[k] for k in ['id','mode','textureKinds','textureSize']) and current['declared']['texturesPerActor']==2 and current['declared']['totalTextures']==4,'Factory profile differs from file')
    role_types={'skin':'MeshStandardMaterial','bodySkin':'MeshStandardMaterial','fabric':'MeshStandardMaterial','hair':'MeshStandardMaterial','eye-sclera':'MeshStandardMaterial','eye-iris':'MeshStandardMaterial','eye-pupil':'MeshBasicMaterial','eye-cornea':'MeshPhongMaterial'}
    for actor in ACTORS:
        roles=current['roles'][actor]; rgb=current['pigmentation'][actor]; rho=current['surface'][actor]
        need({k:v['type'] for k,v in roles.items()}==role_types,actor+' material class mismatch')
        need(all(not v['physical'] and not v['normalMap'] and not v['roughnessMap'] and not v['gradient'] for v in roles.values()),actor+' unexpected heavy map/material')
        need(roles['skin']['vertexColors'] and not roles['bodySkin']['vertexColors'] and roles['fabric']['posedNormal'],actor+' actual hooks/bindings invalid')
        need(rgb['sourceSHA256']==rho['sourceSHA256']==expected[actor],actor+' attributes use another master')
        need(rgb['arrayType']==rho['arrayType']=='Uint8Array' and rgb['normalized'] and rho['normalized'],actor+' attribute storage invalid')
        need(rgb['itemSize']==3 and rgb['byteLength']==rgb['count']*3<=48*1024 and rho['itemSize']==1 and rho['byteLength']==rho['count']<=5120,actor+' RGB/R8 budget/count mismatch')
        need(rgb['neutralProtectedVertices']>100 and rgb['changedVertices']>100,actor+' pigment protected/active region absent')
        need(rho['rawRange'][0]>=138 and rho['rawRange'][1]<=209 and rho['rawRange'][0]<rho['rawRange'][1],actor+' R8 range invalid')
    atlas_old=old[PUBLIC[0]]; child_old=old[PUBLIC[1]]; sport_old=old[PUBLIC[2]]
    maps=copy.deepcopy(atlas_old['maps']); total=0
    for name,row in maps.items():
        actual=record('game3d/public/textures/characters/'+name)
        need(actual['sha256']==row['sha256'] and actual['bytes']==row['bytes'],name+' retained map bytes changed')
        with Image.open(repo/actual['file']) as im: need(im.size==(512,512),name+' not 512x512')
        total+=actual['bytes']
    need(total==135764 and len(maps)==4,'Expected four retained maps')
    need(sorted(p.name for p in (repo/'game3d/public/textures/characters').glob('*.webp'))==sorted(maps),'Unexpected served map')
    source={'masters':masters,'full':record('game3d/src/data/human-sport.json'),'head':record('game3d/src/data/human-sculpt.json'),'renderRigVersion':{a:full['characters'][a]['renderRigVersion'] for a in ACTORS},'sourceType':'Editable MakeHuman CC0 child masters, Sun07 source edits; no scan or illustration-to-mesh identity claim'}
    source_receipt_rel=FAMILY+'/reports/canonical-receipt.json';source_receipt=load(repo/source_receipt_rel)
    need(source_receipt['status'] in ['PASS_CANONICAL_SUN07_FRESH_FULL16_LIDS_FACE_BIND24','PASS_CANONICAL_SUN08_FRESH_FULL16_LIDS_FACE_BIND24'] and source_receipt['sources']==expected and source_receipt['bodyBind24ContoursExact'],'Fresh canonical source gates/masters do not match')
    for rel,want in source_receipt['derived'].items():need(record(rel)['sha256']==want,'Fresh canonical derivative differs: '+rel)
    source['freshCanonicalSourceVerification']=record(source_receipt_rel)
    identity_module=(repo/'tools/character_identity.mjs').as_uri()
    identity_probe="import{characterIdentity}from "+json.dumps(identity_module)+";console.log(JSON.stringify(Object.fromEntries(['marc','claire'].map(a=>[a,characterIdentity("+json.dumps(str(repo/'game3d'))+",a)]))));"
    identities=json.loads(subprocess.check_output(['node','--input-type=module','--eval',identity_probe],cwd=repo,text=True))
    material_sources=[record(rel) for rel in MATERIALS]
    witness={'status':'CURRENT_NATIVE_NOT_OBSERVED','reports':[],'observed':[],
      'currentSourceSHA256':expected,'currentGeometryNativeObserved':False,
      'currentAttributeGPUValuesObserved':False,
      'meaning':'Current CPU sources/attributes are verified below. Whole06 native shader/Source03 witnesses remain historical only; no current native compilation, beauty, route or performance acceptance transferred.'}
    seen={}
    for report_file in args.native_report:
        r=load(report_file);need(r.get('status')=='PASS' and not r.get('failures'),str(report_file)+' not completed PASS')
        report_record={'file':str(report_file),'bytes':report_file.stat().st_size,'sha256':digest(report_file.read_bytes()),'bundle':r.get('bundle'),'bundleSHA256':r.get('bundleSHA256')}
        witness['reports'].append(report_record)
        for runtime in r.get('actorReadiness',[]):
            a=runtime['character'];need(a in ACTORS,'Unknown native actor')
            need(runtime['identityHash']==runtime['modelIdentityHash']==identities[a]['hash'],a+' native model identity differs from current source graph')
            rgb=runtime['facePigmentation'];rho=runtime['skinSurfaceResponse']
            need(rgb['sourceSHA256']==rho['sourceSHA256']==rho['sculptSourceSHA256']==expected[a],a+' native uses another source')
            need(digest(bytes(rgb['colorBytes']))==current['pigmentation'][a]['colorSHA256'],a+' observed RGB buffer differs from current geometry')
            need(digest(bytes(rho['roughnessBytes']))==current['surface'][a]['roughnessSHA256'],a+' observed R8 buffer differs from current geometry')
            face=next(m for m in runtime['materials'] if m['surfaceKind']=='face')
            compiled=face.get('skinSurfaceCompiled')
            need(compiled and compiled['afterRoughnessMap'] and compiled['normalShaderUnchanged'],a+' native Standard hook not compiled')
            seen[a]={'actor':a,'sourceSHA256':expected[a],'modelIdentityHash':runtime['identityHash'],'compiled':compiled,'attribute':face['skinRoughnessAttribute'],'colorSHA256':current['pigmentation'][a]['colorSHA256'],'roughnessSHA256':current['surface'][a]['roughnessSHA256']}
    if args.native_report:
        need(set(seen)==set(ACTORS),'Native observations must include both actors')
        witness.update({'status':'CURRENT_NATIVE_BUFFERS_AND_COMPILED_HOOK_OBSERVED','observed':[seen[a] for a in ACTORS],
          'currentGeometryNativeObserved':True,'currentAttributeGPUValuesObserved':False,
          'meaning':'Both loaded native actors expose the exact current CPU geometry RGB/R8 bytes and their real compiled Standard hook. This observes native buffers/hook state, not GPU byte readback, beauty, hardware FPS or full-route acceptance.'})
    portrait_rel='game3d/public/licenses/character-portraits.json';portraits=load(repo/portrait_rel)
    native_portraits=portraits.get('kind')=='offline-game-renderer-portraits'
    if native_portraits:
        projection=(repo/'tools/portrait_runtime_projection.mjs').as_uri()
        portrait_probe="import fs from 'node:fs';import assert from 'node:assert/strict';import{createHash}from'node:crypto';import{projectPortraitRuntime,portraitRenderRecipe}from "+json.dumps(projection)+";const full=JSON.parse(fs.readFileSync("+json.dumps(str(repo/portrait_rel))+"));projectPortraitRuntime(full);for(const r of Object.values(full.portraits)){assert.equal(createHash('sha256').update(JSON.stringify(portraitRenderRecipe(r))).digest('hex'),r.renderHash);}console.log('VALID_RENDER_RECIPES');"
        need(subprocess.check_output(['node','--input-type=module','--eval',portrait_probe],cwd=repo,text=True).strip()=='VALID_RENDER_RECIPES','Portrait render recipe invalid')
        for a in ACTORS:
            r=portraits['portraits'][a]
            need(r['modelIdentityHash']==identities[a]['hash'] and r['identitySources']==identities[a]['sources'],a+' installed portrait depicts a stale model')
            for v in r['variants']:
                image_path=repo/'game3d/src/assets/portraits'/v['file'];b=image_path.read_bytes()
                need(len(b)==v['bytes'] and digest(b)==v['sha256'],a+' portrait variant bytes differ')
                with Image.open(image_path) as im:need(im.size==(v['width'],v['height']),a+' portrait dimensions differ')
            source_image=repo/r['sourceImage']['file'];b=source_image.read_bytes()
            need(len(b)==r['sourceImage']['bytes'] and digest(b)==r['sourceImage']['sha256'],a+' original native portrait PNG differs')
    menu={'record':record(portrait_rel),'kind':portraits.get('kind'),'nativeModelStills':native_portraits,
      'originalIllustrationsHistory':history[portrait_rel],
      'scope':'Native game model stills and their exact v3 capture/render/model identities are recorded separately; former OpenAI-generated illustrations remain separate original art, never CC0 relabelled.' if native_portraits else 'Old illustrated menu still installed in this intermediate build. Portrait promotion and native model correspondence remain pending.'}
    render=copy.deepcopy(atlas_old['renderProfile']);render.update({'profile':record('game3d/src/character-render-profile.json'),'declared':current['declared'],'actualCPUCreatedRoles':current['roles'],'facePigmentation':current['pigmentation'],'skinSurfaceResponse':current['surface'],'nativeShaderWitness':witness})
    scope={'kind':'SUN07_PROVENANCE_AND_BOUNDED_NATIVE_OBSERVATION','note':'Editable current sources/factories/four512 maps coupled by hash. Root artistic acceptance, actual game sequences, CI and public/offline proof are separate. No prior Whole06 native approval transfers to this geometry.'}
    common={'maps':maps,'renderProfile':render,'runtimeSculptContext':source,'runtimeMaterialSources':material_sources,'reproduction':copy.deepcopy(atlas_old['reproduction']),'reviewScope':scope}
    atlas=copy.deepcopy(atlas_old);atlas.pop('menuIllustrations',None);atlas.update({'schema':6,'kind':'sun07-four-retained-512-map-set','documentation':'docs/SUN-07-CHARACTERS-2026-11-30.md','authoring':'Sun07 editable child anatomy/hair and actual Standard materials; four existing CC0-derived maps unchanged.',**common,'historicalWholeGame06':history[PUBLIC[0]],'menuPortraits':menu})
    child=copy.deepcopy(child_old);child.pop('menuIllustrations',None);child.update({'schema':4,'title':'Sun07 child casting — current editable masters, Standard and four retained512 maps',**common,'historicalWholeGame06':history[PUBLIC[1]],'menuPortraits':menu})
    child['licenseScope']='Runtime MakeHuman-derived geometry/hair/skin and original asset pigment adaptations only. Excludes project/Three code and historical OpenAI-generated illustrations; portrait capture provenance is separate.'
    sport=copy.deepcopy(sport_old);sport.update({'schema':5,'historicalWholeGame06':history[PUBLIC[2]],'reviewScope':scope});sport['runtime']['pigmentSource']=record('game3d/src/character-render-profile.js')
    for rel,value in zip(PUBLIC,[atlas,child,sport]):stage(rel,value)
    intermediate_rel=FAMILY+'/intermediate-source07/provenance/manifest.json'
    intermediate=record(intermediate_rel) if (repo/intermediate_rel).exists() else None
    if intermediate:
        for row in load(repo/intermediate_rel)['files'].values():need(record(row['file'])['sha256']==row['sha256'] and record(row['file'])['bytes']==row['bytes'],'Intermediate Source07 record changed')
    ledger={'schema':1,'status':'SUN07_ACTUAL_CURRENT_SOURCES_MATERIALS_AND_BUFFERS_HASHED','source':source,'materials':material_sources,'profile':profile,'modelIdentities':identities,'actualCPUCreatedRoles':current['roles'],'facePigmentation':current['pigmentation'],'skinSurfaceResponse':current['surface'],'nativeShaderWitness':witness,'maps':maps,'activeMapBytes':total,'historicalWholeGame06':history,'historicalIntermediateSource07':intermediate,'menuPortraits':menu,'recorder':record('tools/record_sun07_character_provenance.py'),'establishedCPUProbe':record('tools/record_whole_game_character_provenance.py'),'reviewScope':scope}
    stage(FAMILY+'/current-render-manifest.json',ledger);stage(FAMILY+'/expected-masters.json',expected)
    table='\n'.join(f"|{a}|`{expected[a]}`|{current['pigmentation'][a]['byteLength']}|{current['surface'][a]['byteLength']}|" for a in ACTORS)
    doc=f'''# Sun07 — personnages et provenance\n\nLes maîtres Blender, les packs FULL/HEAD et les attributs courants sont vérifiés ensemble. Les silhouettes restent stylisées ; les retouches portent sur la bouche, le bas du visage, la gorge et les masses de cheveux. Les anciennes preuves Source03 restent historiques.\n\n|Personnage|SHA du maître courant|RGB8 octets|R8 octets|\n|---|---|---:|---:|\n{table}\n\nProfil `{profile['id']}` : peau, cheveux, tissu, iris et sclère Standard ; pupille Basic et cornée Phong. Les vraies classes et paramètres instanciés sont dans `{FAMILY}/current-render-manifest.json`. Deux cartes512 par acteur, quatre au total : **{total} octets**, conservées exactement. Aucune carte de relief, pores ou textile ajoutée ; aucun PMREM acteur, renderer ou passe écran supplémentaire. La réponse régionale R8 reste calculée une seule fois depuis les vraies positions après sculpt, avec cou/arrière neutres.\n\n## Portée native\n\nStatut : **{witness['status']}**. {witness['meaning']}\n\nLa qualité des visages, des coiffures, des mouvements et des fonds demande les captures et la décision artistique distinctes de Root. Les contrôles ci-dessus ne mesurent ni le plaisir humain, ni le FPS d’un téléphone physique, ni sa mémoire GPU.\n\n## Portraits et histoire\n\n{menu['scope']} L’accueil conserve quatre images statiques320/640 et n’exécute pas le moteur ou un renderer pour les afficher. Le build de capture peut différer du build intégrant ces fichiers ; l’identité du modèle doit correspondre exactement. Les anciens ledgers et la licence des illustrations sont archivés depuis le commit `{BASE}` sous `{FAMILY}/history/whole-game-06/`, sans modification de leurs octets. Les sources3D MakeHuman restent CC0 ; Three r160 reste MIT ; ce document ne réattribue aucune licence au code ni aux anciennes illustrations.\n\n## Reproduction\n\n```sh\npython tools/record_sun07_character_provenance.py --repo-root "$PWD" --expected-masters {FAMILY}/expected-masters.json --out /tmp/sun07-provenance-fresh\n```\n\nAjouter `--native-report /chemin/rapport-natif-PASS.json` pour vérifier les observations natives des deux acteurs. Sans cette option, le témoin courant est explicitement absent ; aucune capture antérieure n’est réutilisée comme validation. Le recorder refuse tout écart de maîtres/FULL/HEAD, de cartes, de classes, de budgets ou de données RGB/R8 observées.\n'''
    stage('docs/SUN-07-CHARACTERS-2026-11-30.md',doc.encode())
    # Inputs must stay frozen throughout the probe and report construction.
    for rec in material_sources+[source['full'],source['head']]+[m['master'] for m in masters.values()]:need(record(rec['file'])==rec,'Input changed during recording: '+rec['file'])
    out.mkdir(parents=True)
    for rel,b in staged.items():q=out/rel;q.parent.mkdir(parents=True,exist_ok=True);q.write_bytes(b)
    audit={'schema':1,'status':'PROMOTED_SUN07_PROVENANCE' if args.promote else 'STAGED_SUN07_PROVENANCE','currentMasters':expected,'activeMapBytes':total,'nativeStatus':witness['status'],'menuPortraitKind':portraits.get('kind'),'historyCommit':BASE,'files':{rel:{'bytes':len(b),'sha256':digest(b)} for rel,b in staged.items()},'scope':'CPU consistency and optional native buffer/hook observation only; no artistic or public release approval'}
    if args.promote:
        for rel,b in staged.items():
            q=repo/rel
            if '/history/' in rel and q.exists():need(q.read_bytes()==b,'Historical target differs: '+rel);continue
            q.parent.mkdir(parents=True,exist_ok=True);tmp=q.with_name(q.name+'.sun07tmp');tmp.write_bytes(b);tmp.replace(q)
    (out/'audit.json').write_bytes(dump(audit));print(json.dumps({k:audit[k] for k in ['status','currentMasters','activeMapBytes','nativeStatus','menuPortraitKind']}))

if __name__=='__main__': main()
