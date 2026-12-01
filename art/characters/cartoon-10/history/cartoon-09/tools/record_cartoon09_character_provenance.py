"""CPU provenance recorder for Cartoon09 mixed Toon/optics. Stages by default; --promote is explicit.

Reads actual sources, FULL/HEAD links, factories and generated RGB8/R8. Native
reports are optional and remain separate from artistic/performance approval.
"""
from pathlib import Path
import argparse, ast, copy, hashlib, json, subprocess
from PIL import Image

BASE = 'ac9b6a900c9fac8f45042aaa1c937c35f12c1c7c'
FAMILY = 'art/characters/cartoon-09'
PUBLIC = ['game3d/public/textures/characters/atlas-provenance.json',
          'game3d/public/licenses/child-cast.json',
          'game3d/public/licenses/sport-textiles.json']
HISTORY = PUBLIC + ['game3d/public/licenses/character-models.json',
 'game3d/public/licenses/character-portraits.json',
 'game3d/src/assets/portraits/provenance.json', 'game3d/src/assets/portraits/runtime.json', 'game3d/src/character-render-profile.json',
 'docs/SUN-07-CHARACTERS-2026-11-30.md',
 'art/characters/sun-07/current-render-manifest.json']
MATERIALS = ['game3d/src/character-render-profile.json',
 'game3d/src/character-render-profile.js', 'game3d/src/character-render-profile-contract.js',
 'game3d/src/character-standard-material.js', 'game3d/src/character-soft-toon-material.js', 'game3d/src/character-detail-geometry.js', 'game3d/src/anatomical-surfaces.js',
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
    p.add_argument('--source-receipt',type=Path,required=True,help='Actual completed paired-source receipt with sources/derived/bodyBind24ContoursExact')
    p.add_argument('--allow-pending-portraits',action='store_true',help='Record old input cards as explicitly pending replacement; public guards remain strict')
    p.add_argument('--diagnostic-current',action='store_true',help='CPU staging only, never a final Source09 designation or canonical write')
    args=p.parse_args(); repo=args.repo_root.resolve(); out=args.out.resolve()
    need(repo not in out.parents and out!=repo,'Stage output must be outside repository')
    need(not out.exists(),'Use a fresh output; preserve prior evidence')
    need(not(args.diagnostic_current and args.promote),'Diagnostic staging cannot promote canonical files')
    expected=load(args.expected_masters)
    need(set(expected)==set(ACTORS),'Expected SHA must name Marc and Claire')
    staged={}; old={}; history={}
    def record(rel):
        b=(repo/rel).read_bytes(); return {'file':rel,'bytes':len(b),'sha256':digest(b)}
    def stage(rel, value): staged[rel]=value if isinstance(value,bytes) else dump(value)
    for rel in HISTORY:
        b=subprocess.check_output(['git','show',BASE+':'+rel],cwd=repo)
        target=FAMILY+'/history/sun-07/'+rel
        stage(target,b); history[rel]={'file':target,'bytes':len(b),'sha256':digest(b),'served':False}
        if rel.endswith('.json'): old[rel]=json.loads(b)
    stage(FAMILY+'/history/sun-07/manifest.json',{'baseCommit':BASE,'files':history})
    profile=load(repo/'game3d/src/character-render-profile.json')
    need(profile['mode']=='toon' and profile['id']=='cartoon-09-soft-lit-toon-01' and profile['textureKinds']==['face-color','hair'] and profile['textureSize']==512,'Unexpected active map/profile contract')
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
    # Same actual geometry probe, plus explicit mixed-Toon observations. This
    # CPU ShaderLib invocation is never represented as native GPU compilation.
    probe=probe.replace("gradient:!!v.gradientMap,alphaTest:v.alphaTest", "gradient:!!v.gradientMap,gradientUUID:v.gradientMap?.uuid||null,shadingPolicy:v.userData.shadingPolicy||null,environmentIBL:v.userData.environmentIBL??null,regionalRoughness:v.userData.regionalRoughness||null,alphaTest:v.alphaTest")
    probe=probe.replace("console.log(JSON.stringify({declared:P,roles,pigmentation,surface}));", "")
    probe+="\n"+"import * as THREE from "+json.dumps((repo/'game3d/node_modules/three/build/three.module.js').as_uri())+";import{characterGradient,SOFT_TOON_POLICY}from "+json.dumps((repo/'game3d/src/character-soft-toon-material.js').as_uri())+";const gradient=characterGradient(),d=gradient.image.data;const cpuFace=S.makeFaceMaterial('marc'),shader={vertexShader:THREE.ShaderLib.toon.vertexShader,fragmentShader:THREE.ShaderLib.toon.fragmentShader};cpuFace.onBeforeCompile(shader,{});const gradientData={policy:SOFT_TOON_POLICY,uuid:gradient.uuid,isDataTexture:gradient.isDataTexture===true,width:gradient.image.width,height:gradient.image.height,arrayType:d.constructor.name,byteLength:d.byteLength,dataSHA256:createHash('sha256').update(d).digest('hex'),bytes:Array.from(d),minFilter:gradient.minFilter,magFilter:gradient.magFilter,wrapS:gradient.wrapS,wrapT:gradient.wrapT,format:gradient.format,type:gradient.type,colorSpace:gradient.colorSpace,generateMipmaps:gradient.generateMipmaps};const cpuShader={scope:'CPU ShaderLib hook invocation only; not native GPU',compiled:cpuFace.userData.toonCompiled,vertexUnchanged:shader.vertexShader===THREE.ShaderLib.toon.vertexShader,fragmentUnchanged:shader.fragmentShader===THREE.ShaderLib.toon.fragmentShader,r8Declared:shader.vertexShader.includes('attribute float skinRoughness')};cpuFace.dispose();console.log(JSON.stringify({declared:P,roles,pigmentation,surface,gradient:gradientData,cpuShader}));"

    current=json.loads(subprocess.check_output(['node','--input-type=module','--eval',probe],cwd=repo,text=True))
    need(all(current['declared'][k]==profile[k] for k in ['id','mode','textureKinds','textureSize']) and current['declared']['texturesPerActor']==2 and current['declared']['totalTextures']==4,'Factory profile differs from file')
    role_types={'skin':'MeshToonMaterial','bodySkin':'MeshToonMaterial','fabric':'MeshToonMaterial','hair':'MeshToonMaterial','eye-sclera':'MeshStandardMaterial','eye-iris':'MeshStandardMaterial','eye-pupil':'MeshBasicMaterial','eye-cornea':'MeshPhongMaterial'}
    for actor in ACTORS:
        roles=current['roles'][actor]; rgb=current['pigmentation'][actor]; rho=current['surface'][actor]
        need({k:v['type'] for k,v in roles.items()}==role_types,actor+' material class mismatch')
        need(all(not v['physical'] and not v['normalMap'] and not v['roughnessMap'] for v in roles.values()),actor+' unexpected heavy map/material')
        for role,state in roles.items():
            toon=role in ['skin','bodySkin','fabric','hair'];need(state['gradient']==toon,actor+'/'+role+' gradient/class mismatch')
            if toon:need(state['shadingPolicy']=='soft-diffuse-shelves-c09-v1' and state['environmentIBL'] is False and state['roughness'] is None,actor+'/'+role+' false Toon policy/IBL/PBR claim')
        need(roles['skin']['regionalRoughness']['generated'] and not roles['skin']['regionalRoughness']['consumed'] and not roles['bodySkin']['regionalRoughness']['generated'] and not roles['bodySkin']['regionalRoughness']['consumed'],actor+' R8 usage not explicit')
        need(roles['skin']['vertexColors'] and not roles['bodySkin']['vertexColors'] and roles['fabric']['posedNormal'],actor+' actual hooks/bindings invalid')
        need(rgb['sourceSHA256']==rho['sourceSHA256']==expected[actor],actor+' attributes use another master')
        need(rgb['arrayType']==rho['arrayType']=='Uint8Array' and rgb['normalized'] and rho['normalized'],actor+' attribute storage invalid')
        need(rgb['itemSize']==3 and rgb['byteLength']==rgb['count']*3<=48*1024 and rho['itemSize']==1 and rho['byteLength']==rho['count']<=5120,actor+' RGB/R8 budget/count mismatch')
        need(rgb['neutralProtectedVertices']>100 and rgb['changedVertices']>100,actor+' pigment protected/active region absent')
        need(rho['rawRange'][0]>=138 and rho['rawRange'][1]<=209 and rho['rawRange'][0]<rho['rawRange'][1],actor+' R8 range invalid')
    gradient=current['gradient'];policy='soft-diffuse-shelves-c09-v1'
    need(gradient['policy']==policy and gradient['isDataTexture'] and gradient['arrayType']=='Uint8Array' and [gradient['width'],gradient['height'],gradient['byteLength']]==[256,1,1024],'Actual shared gradient storage differs')
    need(gradient['minFilter']==gradient['magFilter']==1006 and gradient['wrapS']==gradient['wrapT']==1001 and gradient['format']==1023 and gradient['type']==1009 and gradient['colorSpace']=='' and not gradient['generateMipmaps'],'Actual gradient filtering/format differs')
    ramp=gradient['bytes'];need(len(ramp)==1024 and all(ramp[i]==ramp[i+1]==ramp[i+2] and ramp[i+3]==255 for i in range(0,1024,4)),'Gradient is not actual RGBA grayscale')
    need(ramp[0]==15 and ramp[-4]==242 and all(ramp[i]>=ramp[i-4] for i in range(4,1024,4)) and len(set(ramp[::4]))>=64,'Gradient shelves invalid')
    need({v['gradientUUID'] for roles in current['roles'].values() for v in roles.values() if v['gradient']}=={gradient['uuid']},'Factories did not share one real gradient')
    need(current['cpuShader']['compiled']=={'policy':policy,'realToonLighting':True,'sharedGradient':True} and current['cpuShader']['vertexUnchanged'] and current['cpuShader']['fragmentUnchanged'] and not current['cpuShader']['r8Declared'],'CPU Toon hook is not genuine unchanged ShaderLib Toon or consumes R8')
    atlas_old=old[PUBLIC[0]]; child_old=old[PUBLIC[1]]; sport_old=old[PUBLIC[2]]
    maps=copy.deepcopy(atlas_old['maps']); total=0
    for name,row in maps.items():
        actual=record('game3d/public/textures/characters/'+name)
        need(actual['sha256']==row['sha256'] and actual['bytes']==row['bytes'],name+' retained map bytes changed')
        with Image.open(repo/actual['file']) as im: need(im.size==(512,512),name+' not 512x512')
        total+=actual['bytes']
    need(total==135764 and len(maps)==4,'Expected four retained maps')
    need(sorted(p.name for p in (repo/'game3d/public/textures/characters').glob('*.webp'))==sorted(maps),'Unexpected served map')
    source={'masters':masters,'full':record('game3d/src/data/human-sport.json'),'head':record('game3d/src/data/human-sculpt.json'),'renderRigVersion':{a:full['characters'][a]['renderRigVersion'] for a in ACTORS},'sourceType':'Editable MakeHuman CC0 child masters; current Cartoon09 wave source/fit edits. No diagnostic candidate or source iteration is designated final merely by this ledger.'}
    receipt_path=args.source_receipt.resolve();source_receipt=load(receipt_path)
    need(isinstance(source_receipt.get('status'),str) and source_receipt['status'].startswith('PASS') and source_receipt.get('sources')==expected and source_receipt.get('bodyBind24ContoursExact') is True,'Completed source receipt/masters/body24 proof do not match')
    required_derived=['game3d/src/data/human-sport.json','game3d/src/data/human-sculpt.json','game3d/src/data/posed-garment-normal-groups.json','game3d/test/fixtures/child-forearm-bind.json']
    need(all(rel in source_receipt.get('derived',{}) for rel in required_derived),'Source receipt lacks required fresh derivatives')
    for rel,want in source_receipt['derived'].items():need(record(rel)['sha256']==want,'Fresh canonical derivative differs: '+rel)
    receipt_data=receipt_path.read_bytes()
    try: receipt_rel=receipt_path.relative_to(repo).as_posix()
    except ValueError:
        receipt_rel=FAMILY+'/reports/fresh-canonical-source-receipt.json';stage(receipt_rel,receipt_data)
    source['freshCanonicalSourceVerification']={'file':receipt_rel,'bytes':len(receipt_data),'sha256':digest(receipt_data),'status':source_receipt['status']}
    sidecars={}
    groups=load(repo/'game3d/src/data/posed-garment-normal-groups.json');fixture=load(repo/'game3d/test/fixtures/child-forearm-bind.json')
    need(fixture['sourcePackSHA256']==source['full']['sha256'],'Forearm fixture describes another FULL pack')
    for a in ACTORS:
        top_rel=f'art/characters/sculpt/{a}/top-fit-map.json';bottom_rel=f'art/characters/sculpt/{a}/bottom-fit-map.json';line_rel=f'art/characters/sculpt/{a}/lineage.json'
        top=load(repo/top_rel);bottom=load(repo/bottom_rel)
        for label,m in [('top',top),('bottom',bottom)]:
            need(m['sourceBlendSHA256']==expected[a],a+'/'+label+' fitmap belongs to another source')
            need(all(isinstance(row['sourceBodyFace'],int) and 0<=row['sourceBodyFace']<m['bodyTrianglesInBlenderOrder'] and isinstance(row['rim'],bool) and len(row['barycentric'])==3 and all(len(w)==3 and all(isinstance(v,(int,float)) for v in w) and abs(sum(w)-1)<1e-6 for w in row['barycentric']) for row in m['topFaces']),a+'/'+label+' invalid real source ownership/barycentrics')
        binding=next(g for g in groups['bindings'] if g['character']==a and g['part']=='top')
        need(binding['sourceBlendSHA256']==expected[a] and binding['sourceRimMapSHA256']==record(top_rel)['sha256'],a+' posed-normal binding does not use current master/top map')
        need(fixture['actors'][a]['sourceBlendSHA256']==expected[a],a+' fixture uses another master')
        sidecars[a]={'top':record(top_rel),'bottom':record(bottom_rel),'lineage':record(line_rel),'collarRefit':top.get('sourceCollarRefit'),'sourceMapRevision':top.get('sourceMapRevision',1),'posedBinding':{'file':'game3d/src/data/posed-garment-normal-groups.json','signature':binding['signature'],'sourceBlendSHA256':binding['sourceBlendSHA256'],'sourceRimMapSHA256':binding['sourceRimMapSHA256']}}
    source['fitmapsAndBindings']=sidecars;source['posedNormals']=record('game3d/src/data/posed-garment-normal-groups.json');source['forearmFixture']=record('game3d/test/fixtures/child-forearm-bind.json')
    identity_module=(repo/'tools/character_identity.mjs').as_uri()
    identity_probe="import{characterIdentity}from "+json.dumps(identity_module)+";console.log(JSON.stringify(Object.fromEntries(['marc','claire'].map(a=>[a,characterIdentity("+json.dumps(str(repo/'game3d'))+",a)]))));"
    identities=json.loads(subprocess.check_output(['node','--input-type=module','--eval',identity_probe],cwd=repo,text=True))
    material_sources=[record(rel) for rel in MATERIALS]
    witness={'status':'PENDING','reports':[],'observed':[],
      'currentSourceSHA256':expected,'currentGeometryNativeObserved':False,
      'currentAttributeGPUValuesObserved':False,
      'meaning':'Current CPU sources, genuine mixed-Toon factories and generated attributes are verified below. Native status is PENDING. Published Sun07 Standard/PBR shader witnesses remain historical only; no native Toon compilation, Source09 beauty, route or performance acceptance is transferred.'}
    if args.native_report:
        native_paths=[str(p.resolve()) for p in args.native_report]
        native_probe="""import fs from 'node:fs';import assert from 'node:assert/strict';import{createHash}from'node:crypto';import{verifyRuntimeCharacterAssets}from __CONTRACT__;const cfg=JSON.parse(fs.readFileSync(0,'utf8')),seen={};const hash=a=>createHash('sha256').update(Uint8Array.from(a)).digest('hex');for(const file of cfg.paths){const r=JSON.parse(fs.readFileSync(file));assert.equal(r.status,'PASS');assert(!r.failures?.length);for(const runtime of r.actorReadiness||[]){const a=runtime.character;assert(cfg.identities[a]);verifyRuntimeCharacterAssets(runtime,a);assert.equal(runtime.identityHash,cfg.identities[a].hash);assert.equal(runtime.modelIdentityHash,cfg.identities[a].hash);assert.equal(runtime.facePigmentation.sourceSHA256,cfg.expected[a]);assert.equal(runtime.skinSurfaceResponse.sourceSHA256,cfg.expected[a]);assert.equal(hash(runtime.facePigmentation.colorBytes),cfg.rgb[a].colorSHA256);assert.equal(hash(runtime.skinSurfaceResponse.roughnessBytes),cfg.rho[a].roughnessSHA256);const mats=runtime.materials.filter(m=>m.type==='MeshToonMaterial');for(const m of mats)assert.equal(hash(m.gradientMap.bytes),cfg.gradientSHA);const face=mats.find(m=>m.surfaceKind==='face');seen[a]={actor:a,sourceSHA256:cfg.expected[a],modelIdentityHash:runtime.identityHash,compiled:face.toonCompiled,R8Location:face.gpuSkinRoughnessLocation,roughnessConsumed:false,RGB8Consumed:face.vertexColors,gradient:{policy:face.gradientMap.policy,uuid:face.gradientMap.uuid,width:face.gradientMap.width,height:face.gradientMap.height,byteLength:face.gradientMap.byteLength,dataSHA256:hash(face.gradientMap.bytes)},colorSHA256:cfg.rgb[a].colorSHA256,retainedR8SHA256:cfg.rho[a].roughnessSHA256};}}assert.deepStrictEqual(Object.keys(seen).sort(),['claire','marc']);console.log(JSON.stringify(seen));""".replace('__CONTRACT__',json.dumps((repo/'tools/character_asset_contract.mjs').as_uri()))
        seen=json.loads(subprocess.check_output(['node','--input-type=module','--eval',native_probe],cwd=repo,text=True,input=json.dumps({'paths':native_paths,'identities':identities,'expected':expected,'rgb':current['pigmentation'],'rho':current['surface'],'gradientSHA':gradient['dataSHA256']})))
        witness['reports']=[{'file':str(p.resolve()),'bytes':p.stat().st_size,'sha256':digest(p.read_bytes()),'bundle':load(p).get('bundle'),'bundleSHA256':load(p).get('bundleSHA256')}for p in args.native_report]
        witness.update({'status':'CURRENT_NATIVE_TOON_GRADIENT_AND_BUFFERS_OBSERVED','observed':[seen[a] for a in ACTORS],'currentGeometryNativeObserved':True,'currentAttributeGPUValuesObserved':False,'meaning':'Both real current actors expose the exact source-bound RGB8 and retained R8 buffers, genuine compiled Toon lighting, one shared actual256gradient and inactive R8 shader attribute(-1). Optical surfaces retain their declared Standard/Basic/Phong classes. No Standard roughness hook is claimed or reused. This is not GPU byte readback, artistic approval, hardware FPS or full-route acceptance.'})
    portrait_rel='game3d/public/licenses/character-portraits.json';portraits=load(repo/portrait_rel)
    native_portraits=portraits.get('kind')=='offline-game-renderer-portraits'
    if native_portraits and not args.allow_pending_portraits:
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
    menu={'record':record(portrait_rel),'kind':portraits.get('kind'),'nativeModelStills':native_portraits and not args.allow_pending_portraits,'status':'PENDING_REPLACEMENT_NOT_VALIDATED' if args.allow_pending_portraits else 'CURRENT_NATIVE_MODEL_AND_PIXELS_VERIFIED',
      'originalIllustrationsHistory':history[portrait_rel],
      'scope':'Native game model stills and their exact v3 capture/render/model identities are recorded separately; former OpenAI-generated illustrations remain separate original art, never CC0 relabelled.' if native_portraits and not args.allow_pending_portraits else 'Old input menu cards still installed in this intermediate build. Portrait promotion and native model correspondence remain pending.'}
    render={'mode':'toon','profile':record('game3d/src/character-render-profile.json'),'declared':current['declared'],'actualCPUCreatedRoles':current['roles'],'facePigmentation':current['pigmentation'],'retainedSkinRoughnessData':current['surface'],'regionalRoughnessConsumed':False,'skinSurfaceResponse':'Not a Toon BRDF; R8 retained as inactive source-bound authoring data','sharedGradient':gradient,'CPUShaderLibraryHook':current['cpuShader'],'nativeShaderWitness':witness,'skin':'MeshToonMaterial','cloth':'Solid MeshToonMaterial; no downloaded textile map','hair':'MeshToonMaterial; retained native alpha atlas','eyes':{k.removeprefix('eye-'):v for k,v in role_types.items()if k.startswith('eye-')},'selectedActorFiles':2,'allActorFiles':4,'textureSize':512,'downloadedMapBytes':total,'proceduralGradientCount':1,'proceduralGradientNominalBytes':1024,'detailMaps':False,'clothMaps':False,'actorIBL':False,'opticalIBL':'Standard sclera/iris only borrow the existing scene environment','posedNormals':'Existing live source-bound garment normal hook retained on genuine Toon','addedScreenPasses':0,'addedRenderTargets':0,'performanceScope':'No phone FPS/VRAM or speedup inferred; one procedural1Ko gradient plus retained RGB8 and CPU R8 data is an allocation record, not measured device memory.'}
    scope={'kind':'CARTOON09_PROVENANCE_AND_BOUNDED_NATIVE_OBSERVATION','note':'Editable current sources/factories/four512 maps coupled by hash. Root artistic acceptance, actual game sequences, CI and public/offline proof are separate. No published Sun07 Standard or diagnostic Source09 approval transfers to a newly selected final geometry.'}
    common={'maps':maps,'renderProfile':render,'runtimeSculptContext':source,'runtimeMaterialSources':material_sources,'reproduction':copy.deepcopy(atlas_old['reproduction']),'reviewScope':scope}
    atlas=copy.deepcopy(atlas_old);atlas.pop('menuIllustrations',None);atlas.update({'schema':6,'kind':'cartoon09-four-retained-512-map-set','documentation':'docs/CARTOON-09-CHARACTERS-2026-11-30.md','authoring':'Cartoon09 editable child anatomy/hair and genuine mixed Toon/optical materials; four existing CC0-derived maps unchanged.',**common,'historicalPublishedSun07':history[PUBLIC[0]],'menuPortraits':menu})
    child=copy.deepcopy(child_old);child.pop('menuIllustrations',None);child.update({'schema':4,'title':'Cartoon09 child casting — actual editable masters, mixed Toon optics and four retained512 maps',**common,'historicalPublishedSun07':history[PUBLIC[1]],'menuPortraits':menu})
    child['licenseScope']='Runtime MakeHuman-derived geometry/hair/skin and original asset pigment adaptations only. Excludes project/Three code and historical OpenAI-generated illustrations; portrait capture provenance is separate.'
    sport=copy.deepcopy(sport_old);sport.update({'schema':5,'historicalPublishedSun07':history[PUBLIC[2]],'reviewScope':scope});sport['runtime'].update({'mode':'toon','material':'Solid MeshToonMaterial','pigmentSource':record('game3d/src/character-render-profile.js'),'gradient':'One shared256x1RGBA8linear Toon response,1024bytes','environmentIBL':False,'regionalRoughnessConsumed':False})
    for rel,value in zip(PUBLIC,[atlas,child,sport]):stage(rel,value)
    tool_bytes=Path(__file__).read_bytes();tool_record={'file':'tools/record_cartoon09_character_provenance.py','bytes':len(tool_bytes),'sha256':digest(tool_bytes)};stage(tool_record['file'],tool_bytes)
    ledger={'schema':1,'status':'CARTOON09_ACTUAL_CURRENT_SOURCES_MIXED_MATERIALS_BUFFERS_HASHED','diagnosticOnly':args.diagnostic_current,'source':source,'materials':material_sources,'profile':profile,'modelIdentities':identities,'actualCPUCreatedRoles':current['roles'],'facePigmentation':current['pigmentation'],'retainedSkinRoughnessData':current['surface'],'regionalRoughnessConsumed':False,'sharedGradient':gradient,'CPUShaderLibraryHook':current['cpuShader'],'nativeShaderWitness':witness,'maps':maps,'activeMapBytes':total,'historicalPublishedSun07':history,'menuPortraits':menu,'recorder':tool_record,'establishedGeometryCPUProbe':record('tools/record_whole_game_character_provenance.py'),'reviewScope':scope}
    stage(FAMILY+'/current-render-manifest.json',ledger);stage(FAMILY+'/expected-masters.json',expected)
    table='\n'.join(f"|{a}|`{expected[a]}`|{current['pigmentation'][a]['byteLength']}|{current['surface'][a]['byteLength']}|" for a in ACTORS)
    doc=f'''# Cartoon09 — personnages et provenance\n\nCe ledger relie les maîtres éditables réellement installés aux vrais packs FULL/HEAD, fitmaps, binding21, fixture24 et factories actuelles. Les candidats diagnostiques précédents ne sont pas désignés finaux par ce document. L'acceptation artistique et les parcours restent séparés.\n\n|Acteur|SHA maître courant|RGB8 octets|R8 retenu octets|\n|---|---|---:|---:|\n{table}\n\nProfil `{profile['id']}` : peau, corps, vêtements et cheveux **MeshToonMaterial** réels ; sclère/iris Standard, pupille Basic, cornée Phong. Une seule vraie rampe DataTexture256×1RGBA8 est partagée, filtrée linéairement sans mipmaps :1024octets nominaux. Aucun IBL n'est consommé par les surfaces Toon ; les yeux Standard empruntent encore l'environnement existant. Aucun émissif caché, passe écran ou PMREM acteur n'est ajouté.\n\nLes quatre cartes512 existantes restent exactement **{total} octets**, deux fichiers par acteur. RGB8 est actif sur le visage et neutre au raccord. R8 est encore généré une fois et lié au vrai sculpt, mais **inactif dans Toon** : aucun hook Standard de roughness ni BRDF PBR n'est revendiqué. Les programmes Toon observés doivent avoir skinRoughness à−1. Le test de hook avec ShaderLib enCPU est distinct de la compilation native.\n\n## Portée native\n\nStatut : **{witness['status']}**. {witness['meaning']}\n\n## Portraits\n\nStatut : **{menu['status']}**. {menu['scope']} Les nouvelles cartes doivent montrer les mêmes modèles/renderer et garder leur pose d'auteur explicitement déclarée. Une ancienne carte native ne peut pas recevoir un nouveau modèleID sans nouvelle capture. Le build de capture diffère légitimement du build intégrant les images ; le modèleID doit correspondre.\n\n## Histoire et reproduction\n\nLa release Sun07 `{BASE}` et ses métadonnées Standard sont archivées octet pour octet sous `{FAMILY}/history/sun-07/`. Aucun ancien témoin Standard n'est transformé en preuve Toon. Les sources3D MakeHuman restent CC0 ; Three r160 reste MIT ; les anciens dessins OpenAI gardent leurs propres conditions et ne sont jamais réétiquetés CC0.\n\nLe recorder `tools/record_cartoon09_character_provenance.py` lit des SHA de maîtres explicitement fournis et un vrai reçu de sources achevé. Sans --native-report il laisse le statut natif PENDING. --allow-pending-portraits décrit seulement un menu d'entrée obsolète à remplacer, et ne relâche aucun garde public. --diagnostic-current interdit toute promotion canonique. Aucune mesure de plaisir humain, téléphone physique, FPS ou VRAM n'est inférée.\n'''
    stage('docs/CARTOON-09-CHARACTERS-2026-11-30.md',doc.encode())
    # Inputs must stay frozen throughout the probe and report construction.
    frozen_records=material_sources+[source['full'],source['head'],source['posedNormals'],source['forearmFixture']]+[m['master'] for m in masters.values()]+[s[k] for s in sidecars.values() for k in ['top','bottom','lineage']]
    for rec in frozen_records:need(record(rec['file'])==rec,'Input changed during recording: '+rec['file'])
    need(receipt_path.read_bytes()==receipt_data,'Source receipt changed during recording')
    out.mkdir(parents=True)
    for rel,b in staged.items():q=out/rel;q.parent.mkdir(parents=True,exist_ok=True);q.write_bytes(b)
    audit={'schema':1,'status':'PROMOTED_CARTOON09_PROVENANCE' if args.promote else 'STAGED_CARTOON09_PROVENANCE','currentMasters':expected,'activeMapBytes':total,'nativeStatus':witness['status'],'menuPortraitKind':portraits.get('kind'),'historyCommit':BASE,'files':{rel:{'bytes':len(b),'sha256':digest(b)} for rel,b in staged.items()},'canonicalWrites':len(staged) if args.promote else 0,'diagnosticOnly':args.diagnostic_current,'scope':'CPU consistency and optional native buffer/hook observation only; no artistic or public release approval'}
    if args.promote:
        for rel,b in staged.items():
            q=repo/rel
            if '/history/' in rel and q.exists():need(q.read_bytes()==b,'Historical target differs: '+rel);continue
            q.parent.mkdir(parents=True,exist_ok=True);tmp=q.with_name(q.name+'.cartoon09tmp');tmp.write_bytes(b);tmp.replace(q)
    (out/'audit.json').write_bytes(dump(audit));print(json.dumps({k:audit[k] for k in ['status','currentMasters','activeMapBytes','nativeStatus','menuPortraitKind']}))

if __name__=='__main__': main()
