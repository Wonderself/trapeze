#!/usr/bin/env python3
"""CPU provenance recorder for Cartoon10 mixed Toon/optics. Stages by default; --promote is explicit.

Reads editable masters, active original HEAD, legacy seam reference, factories
and generated RGB8/R8. Native
reports are optional and remain separate from artistic/performance approval.
"""
from pathlib import Path
import argparse, copy, hashlib, json, subprocess
from PIL import Image

BASE = 'a8612c8e956c6f407c01a753491ddf22ad15a230'
FAMILY = 'art/characters/cartoon-10'
PUBLIC = ['game3d/public/textures/characters/atlas-provenance.json',
          'game3d/public/licenses/child-cast.json',
          'game3d/public/licenses/sport-textiles.json']
HISTORY = PUBLIC + ['game3d/public/licenses/character-models.json',
 'game3d/public/licenses/character-portraits.json',
 'game3d/src/assets/portraits/provenance.json', 'game3d/src/assets/portraits/runtime.json', 'game3d/src/character-render-profile.json',
 'docs/CARTOON-09-CHARACTERS-2026-11-30.md',
 'art/characters/cartoon-09/current-render-manifest.json',
 'tools/record_cartoon09_character_provenance.py']
MATERIALS = ['game3d/src/character-render-profile.json',
 'game3d/src/character-render-profile.js', 'game3d/src/character-render-profile-contract.js',
 'game3d/src/character-standard-material.js', 'game3d/src/character-soft-toon-material.js', 'game3d/src/character-detail-geometry.js', 'game3d/src/anatomical-surfaces.js',
 'game3d/src/character-surfaces.js', 'game3d/src/face-geometry.js', 'game3d/src/original-head-geometry.js', 'game3d/src/data/active-head-profile.json', 'game3d/src/data/original-cartoon-head.json', 'game3d/src/render-optics-contract.js',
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
    p.add_argument('--active-head-report',type=Path,required=True,help='Independent original-head PASS proof from two fresh Blender exports')
    p.add_argument('--qualification-report',type=Path,required=True,help='Qualified aggregate of actual fresh FULL/reference, physical16 and closed-globe source gates')
    p.add_argument('--paint-proof',type=Path,required=True,help='Actual new Paint02 four512-map proof')
    p.add_argument('--source-receipt',type=Path,required=True,help='Actual completed paired-source receipt with sources/derived/bodyBind24ContoursExact')
    p.add_argument('--allow-pending-portraits',action='store_true',help='Record old input cards as explicitly pending replacement; public guards remain strict')
    p.add_argument('--diagnostic-current',action='store_true',help='CPU staging only, never final art approval or a canonical write')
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
        target=FAMILY+'/history/cartoon-09/'+rel
        stage(target,b); history[rel]={'file':target,'bytes':len(b),'sha256':digest(b),'served':False}
        if rel.endswith('.json'): old[rel]=json.loads(b)
    stage(FAMILY+'/history/cartoon-09/manifest.json',{'baseCommit':BASE,'files':history})
    # Existing exact evidence archives plus immutable Git source objects avoid
    # duplicating multi-megabyte editable masters in every recording pass.
    archive_catalogue={}
    for actor in ACTORS:
        rel=f'art/characters/sculpt/{actor}/source.blend'
        b=subprocess.check_output(['git','show',BASE+':'+rel],cwd=repo)
        archive_catalogue[actor]={'gitCommit':BASE,'gitPath':rel,'bytes':len(b),'sha256':digest(b),'role':'PUBLISHED_C09_SAVED_SOURCE_HISTORY_ONLY_NOT_CURRENT_MASTER'}
    archive_catalogue['publishedDerivedAndMaps']={}
    for rel in ['game3d/src/data/human-sport.json','game3d/src/data/human-sculpt.json']+[f'game3d/public/textures/characters/{a}-{kind}.webp' for a in ACTORS for kind in ['face-color','hair']]:
        b=subprocess.check_output(['git','show',BASE+':'+rel],cwd=repo)
        archive_catalogue['publishedDerivedAndMaps'][rel]={'gitCommit':BASE,'gitPath':rel,'bytes':len(b),'sha256':digest(b),'role':'IMMUTABLE_PUBLISHED_C09_HISTORY_NOT_CURRENT_SOURCE_OR_ALPHA_LINEAGE'}
    stage(FAMILY+'/history/cartoon-09/source-catalogue.json',archive_catalogue)
    profile=load(repo/'game3d/src/character-render-profile.json')
    need(profile['mode']=='toon' and profile['id']=='cartoon-09-soft-lit-toon-01' and profile['textureKinds']==['face-color','hair'] and profile['textureSize']==512,'Unexpected active map/profile contract')
    full=load(repo/'game3d/src/data/human-sport.json'); head=load(repo/'game3d/src/data/human-sculpt.json')
    active_rel='game3d/src/data/original-cartoon-head.json'; active=load(repo/active_rel)
    active_profile=load(repo/'game3d/src/data/active-head-profile.json')
    need(active_profile['kind']=='authored-cartoon-head-v1' and active_profile['geometryMode']=='authored-final' and active_profile['geometryAsset']=='original-cartoon-head.json','Not an explicit original active head')
    need(active.get('sourceStatus')==active_profile.get('sourceStatus')=='SAVED_EDITABLE_MASTER' and not active_profile.get('diagnosticOnly'),'Active original source is not saved/qualified')
    masters={}
    for actor in ACTORS:
        f=full['characters'][actor]['source']; h=head['sources'][actor]
        rel=f['blend']
        need(not Path(rel).is_absolute() and '..' not in Path(rel).parts and rel.endswith('.blend'),'Expected portable saved master path')
        m=record(rel)
        need(m['sha256']==expected[actor],actor+' expected master not installed')
        need(f['blend']==h['blend']==rel and f['blendSHA256']==h['blendSHA256']==expected[actor],actor+' FULL/HEAD/master mismatch')
        a=active['sources'][actor]
        need(a['blend']==rel and a['blendSHA256']==expected[actor],actor+' active original HEAD uses another source')
        masters[actor]={'master':m,'fullBodySource':f,'activeOriginalHeadSource':a,'legacyHeadBindingReference':h}
    probe_path=Path(__file__).with_name('probe_original_head.mjs')
    if not probe_path.exists(): probe_path=repo/FAMILY/'tools/probe_original_head.mjs'
    need(probe_path.exists(),'Active original CPU geometry probe missing')
    current=json.loads(subprocess.check_output(['node',str(probe_path),'--root='+str(repo)],cwd=repo,text=True))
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
        need(rgb['geometrySource']==rho['geometrySource'] and rgb['geometrySource']=={'kind':'authored-cartoon-head-v1','geometryMode':'authored-final','sourceSHA256':expected[actor],'sourceStatus':'SAVED_EDITABLE_MASTER'},actor+' RGB8/R8 not linked to actual original source')
        need(rgb['sculptSourceSHA256'] is None and rho['sculptSourceSHA256'] is None,actor+' original head falsely claims legacy sculpt consumption')
        for part,geom in current['activeGeometry'][actor].items():
            need(geom['source']['sourceSHA256']==expected[actor] and geom['source']['part']==part and geom['source']['kind']=='authored-cartoon-head-v1',actor+'/'+part+' factory source mismatch')
        need([m['name'] for m in current['activeGeometry'][actor]['face']['morphs']]==['Blink','Expression','Effort','Relief'] and [m['name'] for m in current['activeGeometry'][actor]['hair']['morphs']]==['Wind'],actor+' actual source morph roles differ')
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
    paint_path=args.paint_proof.resolve();paint=load(paint_path)
    need(paint['kind']=='cartoon10-original-opaque-hair-paint02' and paint['totalDownloadedBytes']==5942 and paint['sharedGradientBytesUnchanged']==1024,'Not original Paint02 proof')
    paint_rel=FAMILY+'/paint02/paint-proof.json';stage(paint_rel,paint_path.read_bytes())
    paint_generator=Path(paint['generator']['file']);need(digest(paint_generator.read_bytes())==paint['generator']['sha256'],'Paint generator differs')
    generator_rel=FAMILY+'/paint02/'+paint_generator.name;stage(generator_rel,paint_generator.read_bytes())
    maps={};total=0
    need(set(paint['files'])=={a+'-'+k+'.webp' for a in ACTORS for k in ['face-color','hair']},'Expected four original Paint02 maps')
    for name,row in paint['files'].items():
        actual=record('game3d/public/textures/characters/'+name)
        need(actual['sha256']==row['sha256'] and actual['bytes']==row['bytes'],name+' is not actual Paint02 bytes')
        with Image.open(repo/actual['file']) as im:
            need(im.size==(512,512),name+' not512')
            rgba=im.convert('RGBA');need(rgba.getchannel('A').getextrema()==(255,255),name+' not fully opaque original paint')
            need(digest(rgba.tobytes())==row['decodedRGBASHA256'],name+' decoded pixels differ')
        source_rel=FAMILY+'/paint02/inputs/'+name;stage(source_rel,(repo/actual['file']).read_bytes())
        maps[name]={**actual,'url':'textures/characters/'+name,'dimensions':[512,512],'colourSpace':'sRGB','source':{'file':source_rel,'bytes':actual['bytes'],'sha256':actual['sha256'],'served':False},'alpha':'Original authored opaque alpha255, not native-card coverage','decodedRGBASHA256':row['decodedRGBASHA256'],'authoring':row['authoring'],'license':'CC0-1.0'};total+=actual['bytes']
    need(total==5942 and len(maps)==4,'Expected four original maps totaling5942B')
    need(sorted(p.name for p in (repo/'game3d/public/textures/characters').glob('*.webp'))==sorted(maps),'Unexpected served map')
    source={'masters':masters,'fullBody':record('game3d/src/data/human-sport.json'),'activeOriginalHead':{**record(active_rel),'role':'ACTIVELY_CONSUMED_ORIGINAL_HEAD_AND_HAIR','sourceObjects':['bright.cartoon-head','bright.cartoon-hair'],'profile':record('game3d/src/data/active-head-profile.json'),'actualCPUConsumedGeometry':current['activeGeometry']},'legacyHeadBindingReference':{**record('game3d/src/data/human-sculpt.json'),'role':'HISTORICAL_HEAD_BODY_SEAM_REFERENCE_ONLY_NOT_ACTIVE_FACE_OR_HAIR'},'renderRigVersion':{a:full['characters'][a]['renderRigVersion'] for a in ACTORS},'sourceType':'Original authored Cartoon10 head/hair topology in editable full masters; MakeHuman-derived CC0 body and garments retained. Active original geometry and legacy seam reference are distinct; no sculpt-delta consumption is claimed.'}
    old_full=json.loads(subprocess.check_output(['git','show',BASE+':game3d/src/data/human-sport.json'],cwd=repo))
    body_retention={}
    for actor in ACTORS:
        now=full['characters'][actor];before=old_full['characters'][actor];parts={}
        for part in ['top','bottom','chest']:
            retained={}
            for attr in ['positions','normal','uv','index','skinIndex','skinWeight']:
                need(now[part][attr]==before[part][attr],actor+'/'+part+'/'+attr+' differs from retained C09 body source')
                retained[attr]={'values':len(now[part][attr]),'canonicalJSONValueSHA256':digest(json.dumps(now[part][attr],separators=(',',':')).encode())}
            parts[part]=retained
        for field in ['bindArms','renderBind','renderRigVersion','footwear','buttons']:
            need(now[field]==before[field],actor+'/'+field+' differs from retained C09 body/rig')
        body_retention[actor]={'sourceArraysExactlyEqual':True,'parts':parts,'bodyRigFieldsExactlyEqual':['bindArms','renderBind','renderRigVersion','footwear','buttons']}
    source['retainedBodyVersusPublishedC09']={'commit':BASE,'actors':body_retention,'scope':'Source numeric-array equality and bind records only; independent FULL16 and native sequences remain separate.'}
    receipt_path=args.source_receipt.resolve();source_receipt=load(receipt_path)
    need(isinstance(source_receipt.get('status'),str) and source_receipt['status'].startswith('PASS') and source_receipt.get('sources')==expected and source_receipt.get('bodyBind24ContoursExact') is True,'Completed source receipt/masters/body24 proof do not match')
    required_derived=['game3d/src/data/human-sport.json','game3d/src/data/human-sculpt.json',active_rel,'game3d/src/data/active-head-profile.json','game3d/src/data/posed-garment-normal-groups.json','game3d/test/fixtures/child-forearm-bind.json']
    need(all(rel in source_receipt.get('derived',{}) for rel in required_derived),'Source receipt lacks required fresh derivatives')
    for rel,want in source_receipt['derived'].items():need(record(rel)['sha256']==want,'Fresh canonical derivative differs: '+rel)
    receipt_data=receipt_path.read_bytes()
    try: receipt_rel=receipt_path.relative_to(repo).as_posix()
    except ValueError:
        receipt_rel=FAMILY+'/reports/fresh-canonical-source-receipt.json';stage(receipt_rel,receipt_data)
    source['freshCanonicalSourceVerification']={'file':receipt_rel,'bytes':len(receipt_data),'sha256':digest(receipt_data),'status':source_receipt['status']}
    active_proof_path=args.active_head_report.resolve();active_proof=load(active_proof_path);sv=active_proof.get('sourceVerification',{})
    need(active_proof.get('status')=='PASS' and active_proof.get('kind')=='actual-authored-cartoon-head-consumption' and active_proof['packSHA256']==record(active_rel)['sha256'],'Active original proof does not describe actual pack')
    need(sv.get('status')=='PASS' and sv.get('freshBlenderExportCount')==2 and sv.get('savedMasterHashesChecked') is True and sv.get('pairedFullAndHistoricalReferenceChecked') is True,'Original proof lacks fresh independent paired source checks')
    for actor in ACTORS:
        proof=active_proof['characters'][actor];need(proof['source']['blendSHA256']==expected[actor],actor+' original source proof master mismatch')
        for part in ['face','hair']:
            p=proof['parts'][part];g=current['activeGeometry'][actor][part]
            need(p['sourceSHA256']==expected[actor] and p['exactSourceAttributes'] is True and p['vertices']==g['vertexCount'] and p['triangles']*3==g['indexCount'],actor+'/'+part+' actual consumption differs from independent proof')
            need(p.get('normalPolicy')=='editable-native-normal-fields-v1' and p.get('normalSource',{}).get('fields'),actor+'/'+part+' editable source normal fields are not declared')
        need(proof['headSeam']['maximumDistance']<=2e-6 and proof['headSeam']['maximumNormalError']<=2e-7,actor+' real cervical closure failed')
    active_proof_rel=FAMILY+'/reports/active-original-head-source-proof.json';stage(active_proof_rel,active_proof_path.read_bytes())
    source['activeOriginalHead']['independentFreshSourceProof']={'file':active_proof_rel,'bytes':active_proof_path.stat().st_size,'sha256':digest(active_proof_path.read_bytes()),'status':'PASS'}
    source['activeOriginalHead']['normalAuthoring']={actor:{part:{'policy':active_proof['characters'][actor]['parts'][part].get('normalPolicy'),'source':active_proof['characters'][actor]['parts'][part].get('normalSource')} for part in ['face','hair']} for actor in ACTORS}
    receipt_active=source_receipt.get('activeOriginalHeadProof',{})
    need(receipt_active.get('sha256')==digest(active_proof_path.read_bytes()) and receipt_active.get('status')=='PASS','Source receipt does not bind the exact independent original proof')
    qualification_path=args.qualification_report.resolve();qualification_bytes=qualification_path.read_bytes();qualification=load(qualification_path)
    need(qualification.get('kind')=='qualified-original-character-source-and-physical-gates' and qualification.get('status')=='PASS' and qualification.get('headMode')=='authored-cartoon-head-v1' and qualification.get('packSHA256')==record(active_rel)['sha256'],'Missing real qualified original/FULL/physical source proof')
    deps=qualification['dependencies']
    need(deps['activeHead']['sha256']==digest(active_proof_path.read_bytes()),'Qualified aggregate describes another original head proof')
    need(deps['actualFullPack']['sha256']==source['fullBody']['sha256'] and deps['actualHistoricalReferencePack']['sha256']==source['legacyHeadBindingReference']['sha256'],'Qualified aggregate describes another FULL/reference pack')
    dependency_reports={}
    for name in ['full','actualGlobeClosure','sourceManifest']:
        row=deps[name];b=Path(row['file']).read_bytes();need(digest(b)==row['sha256'],'Qualified dependency differs: '+name)
        dependency_reports[name]=json.loads(b)
        rel=FAMILY+'/reports/qualified-'+name+'.json';stage(rel,b)
    qfull=dependency_reports['full'];flags=qfull['verificationArgs']
    need(qfull.get('status')=='PASS' and qfull.get('headMode')=='authored-cartoon-head-v1' and qfull.get('poseCases')==16 and qfull['conservedSourceVerification']['status']=='PASS_HISTORICAL_REFERENCE_NOT_ACTIVE','Qualified FULL is not actual physical16 with historical-reference proof')
    need(all(flag in flags for flag in ['--require-source-files','--require-casting','--require-render-rig=21']) and any(flag.startswith('--source-manifest=') for flag in flags) and '--prototype-active-head' not in flags,'Qualified FULL lacks required real-source execution flags')
    need(qfull['activeHeadSourceVerification']['sha256']==digest(active_proof_path.read_bytes()),'Actual FULL used another active-head verification')
    need(len(deps['newHeadBlenderExports'])==len(deps['freshFullBlenderPairs'])==2,'Qualified aggregate lacks two real HEAD and FULL exports')
    for row in deps['newHeadBlenderExports']+deps['freshFullBlenderPairs']:
        need(digest(Path(row['file']).read_bytes())==row['sha256'],'Fresh independent export/receipt changed')
    qlids=dependency_reports['actualGlobeClosure']
    need(qlids.get('status')=='PASS' and qlids['sourceFiles'][active_rel]==record(active_rel)['sha256'],'Closed-globe proof is stale')
    for actor in ACTORS:
        cases=[row for row in qlids['characters'][actor]['cases'] if row['kind']=='full-closure']
        need(len(cases)==8 and all(row['status']=='PASS' and len(row['eyes'])==2 and all(eye['globeVisible']==0 and eye['samples']>0 for eye in row['eyes']) for row in cases),actor+' actual eight closed-globe cases failed')
    qualification_rel=FAMILY+'/reports/qualified-original-character.json';stage(qualification_rel,qualification_bytes)
    source['qualifiedOriginalBodyPhysicalAndGlobeProof']={'file':qualification_rel,'bytes':len(qualification_bytes),'sha256':digest(qualification_bytes),'status':'PASS','meaning':'Independent fresh head and FULL geometry, historical reference, physical16 and actual closed globes; not merely matching source headers'}
    sidecars={}
    groups=load(repo/'game3d/src/data/posed-garment-normal-groups.json');fixture=load(repo/'game3d/test/fixtures/child-forearm-bind.json')
    need(fixture['sourcePackSHA256']==source['fullBody']['sha256'],'Forearm fixture describes another FULL pack')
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
    identity_required=['src/original-head-geometry.js','src/data/active-head-profile.json','src/data/original-cartoon-head.json','src/character-soft-toon-material.js']
    if (repo/'game3d/src/original-head-codec.js').exists(): identity_required.append('src/original-head-codec.js')
    for actor in ACTORS:
        need(all(identities[actor]['sources'].get(rel)==record('game3d/'+rel)['sha256'] for rel in identity_required),actor+' identity omits or mis-hashes original active geometry/profile/codec/helper')
    material_sources=[record(rel) for rel in MATERIALS]
    if (repo/'game3d/src/original-head-codec.js').exists():material_sources.append(record('game3d/src/original-head-codec.js'))
    witness={'status':'PENDING','reports':[],'observed':[],
      'currentSourceSHA256':expected,'currentGeometryNativeObserved':False,
      'currentAttributeGPUValuesObserved':False,
      'meaning':'Current original CPU geometry/source and mixed-Toon factories are verified. Native status is PENDING. C09 native observations remain historical; no acceptance transfers to new topology, paint or identities.'}
    if args.native_report:
        native_paths=[str(p.resolve()) for p in args.native_report]
        native_probe="""import fs from 'node:fs';import assert from 'node:assert/strict';import{createHash}from'node:crypto';import{verifyRuntimeCharacterAssets}from __CONTRACT__;const cfg=JSON.parse(fs.readFileSync(0,'utf8')),seen={};const hash=a=>createHash('sha256').update(Uint8Array.from(a)).digest('hex');for(const file of cfg.paths){const r=JSON.parse(fs.readFileSync(file));assert.equal(r.status,'PASS');assert(!r.failures?.length);for(const runtime of r.actorReadiness||[]){const a=runtime.character;assert(cfg.identities[a]);verifyRuntimeCharacterAssets(runtime,a);assert.equal(runtime.identityHash,cfg.identities[a].hash);assert.equal(runtime.modelIdentityHash,cfg.identities[a].hash);assert.equal(runtime.facePigmentation.sourceSHA256,cfg.expected[a]);assert.deepStrictEqual(runtime.facePigmentation.geometrySource,{kind:'authored-cartoon-head-v1',geometryMode:'authored-final',sourceSHA256:cfg.expected[a],sourceStatus:'SAVED_EDITABLE_MASTER'});assert.equal(runtime.facePigmentation.sculptSourceSHA256,null);assert.equal(runtime.skinSurfaceResponse.sculptSourceSHA256,null);assert.equal(runtime.skinSurfaceResponse.sourceSHA256,cfg.expected[a]);assert.equal(hash(runtime.facePigmentation.colorBytes),cfg.rgb[a].colorSHA256);assert.equal(hash(runtime.skinSurfaceResponse.roughnessBytes),cfg.rho[a].roughnessSHA256);const mats=runtime.materials.filter(m=>m.type==='MeshToonMaterial');for(const m of mats)assert.equal(hash(m.gradientMap.bytes),cfg.gradientSHA);const face=mats.find(m=>m.surfaceKind==='face');seen[a]={actor:a,geometrySource:runtime.facePigmentation.geometrySource,legacySculptConsumed:false,sourceSHA256:cfg.expected[a],modelIdentityHash:runtime.identityHash,compiled:face.toonCompiled,R8Location:face.gpuSkinRoughnessLocation,roughnessConsumed:false,RGB8Consumed:face.vertexColors,gradient:{policy:face.gradientMap.policy,uuid:face.gradientMap.uuid,width:face.gradientMap.width,height:face.gradientMap.height,byteLength:face.gradientMap.byteLength,dataSHA256:hash(face.gradientMap.bytes)},colorSHA256:cfg.rgb[a].colorSHA256,retainedR8SHA256:cfg.rho[a].roughnessSHA256};}}assert.deepStrictEqual(Object.keys(seen).sort(),['claire','marc']);console.log(JSON.stringify(seen));""".replace('__CONTRACT__',json.dumps((repo/'tools/character_asset_contract.mjs').as_uri()))
        seen=json.loads(subprocess.check_output(['node','--input-type=module','--eval',native_probe],cwd=repo,text=True,input=json.dumps({'paths':native_paths,'identities':identities,'expected':expected,'rgb':current['pigmentation'],'rho':current['surface'],'gradientSHA':gradient['dataSHA256']})))
        witness['reports']=[{'file':str(p.resolve()),'bytes':p.stat().st_size,'sha256':digest(p.read_bytes()),'bundle':load(p).get('bundle'),'bundleSHA256':load(p).get('bundleSHA256')}for p in args.native_report]
        witness.update({'status':'CURRENT_NATIVE_TOON_GRADIENT_AND_BUFFERS_OBSERVED','observed':[seen[a] for a in ACTORS],'currentGeometryNativeObserved':True,'currentAttributeGPUValuesObserved':False,'meaning':'Both real current original-head actors expose the exact source-bound RGB8 and retained R8 buffers, genuine compiled Toon lighting, one shared actual256gradient and inactive R8 shader attribute(-1). Optical surfaces retain their declared Standard/Basic/Phong classes. No Standard roughness hook is claimed or reused. This is not GPU byte readback, artistic approval, hardware FPS or full-route acceptance.'})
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
      'historicalPublishedC09Portraits':history[portrait_rel],
      'scope':'Native game model stills and their exact v3 capture/render/model identities are recorded separately; former OpenAI-generated illustrations remain separate original art, never CC0 relabelled.' if native_portraits and not args.allow_pending_portraits else 'Old input menu cards still installed in this intermediate build. Portrait promotion and native model correspondence remain pending.'}
    render={'mode':'toon','profile':record('game3d/src/character-render-profile.json'),'declared':current['declared'],'actualCPUCreatedRoles':current['roles'],'facePigmentation':current['pigmentation'],'retainedSkinRoughnessData':current['surface'],'regionalRoughnessConsumed':False,'skinSurfaceResponse':'Not a Toon BRDF; R8 retained as inactive source-bound authoring data','sharedGradient':gradient,'CPUShaderLibraryHook':current['cpuShader'],'nativeShaderWitness':witness,'skin':'MeshToonMaterial','cloth':'Solid MeshToonMaterial; no downloaded textile map','hair':'MeshToonMaterial on original authored cap/locks; new fully opaque original RGB+alpha255 map','eyes':{k.removeprefix('eye-'):v for k,v in role_types.items()if k.startswith('eye-')},'selectedActorFiles':2,'allActorFiles':4,'textureSize':512,'downloadedMapBytes':total,'proceduralGradientCount':1,'proceduralGradientNominalBytes':1024,'detailMaps':False,'clothMaps':False,'actorIBL':False,'opticalIBL':'Standard sclera/iris only borrow the existing scene environment','posedNormals':'Existing live source-bound garment normal hook retained on genuine Toon','addedScreenPasses':0,'addedRenderTargets':0,'performanceScope':'No phone FPS/VRAM or speedup inferred; one procedural1Ko gradient plus retained RGB8 and CPU R8 data is an allocation record, not measured device memory.'}
    scope={'kind':'CARTOON10_PROVENANCE_AND_BOUNDED_NATIVE_OBSERVATION','note':'Original active head/hair, editable full masters, exact body references, factories and four new original512maps coupled by hash. Root art approval, game sequences and public/offline proof remain separate; no C09 acceptance transfers.'}
    common={'maps':maps,'renderProfile':render,'runtimeGeometryContext':source,'runtimeMaterialSources':material_sources,'reproduction':{'kind':'ORIGINAL_PAINT02_AUTHORED_OPAQUE_MAPS','proof':{'file':paint_rel,'bytes':paint_path.stat().st_size,'sha256':digest(paint_path.read_bytes())},'generator':{'file':generator_rel,'bytes':paint_generator.stat().st_size,'sha256':digest(paint_generator.read_bytes())},'toolchain':paint['toolchain'],'authoring':paint['authoring'],'faceInputFiles':'Exact original constant peach Paint01 bytes archived in paint02/inputs; generator historical absolute input path is preserved honestly','noNativeHairAlphaLineage':True},'reviewScope':scope}
    atlas=copy.deepcopy(atlas_old);atlas.pop('menuIllustrations',None);atlas.update({'schema':7,'kind':'cartoon10-original-head-four-original-opaque-512-map-set','documentation':'docs/CARTOON-10-CHARACTERS-2026-12-01.md','authoring':'Cartoon10 original authored face/hair topology and opaque original paint; genuine unchanged Toon09 material policy with mixed optics.',**common,'historicalPublishedCartoon09':history[PUBLIC[0]],'menuPortraits':menu})
    child=copy.deepcopy(child_old);child.pop('menuIllustrations',None);child.update({'schema':5,'title':'Cartoon10 original child head/hair casting — editable masters, mixed Toon optics and original opaque512 paint',**common,'historicalPublishedCartoon09':history[PUBLIC[1]],'menuPortraits':menu})
    child['licenseScope']='Original authored Cartoon10 head/hair geometry and opaque pigment maps CC0-1.0; retained MakeHuman-derived body/garment geometry CC0-1.0. Excludes project/Three code and historical OpenAI-generated illustrations. Legacy head/hair/alpha attribution is history, never active original-source lineage. Portrait capture provenance is separate.'
    sport=copy.deepcopy(sport_old);sport.update({'schema':5,'historicalPublishedCartoon09':history[PUBLIC[2]],'reviewScope':scope});sport['runtime'].update({'mode':'toon','material':'Solid MeshToonMaterial','pigmentSource':record('game3d/src/character-render-profile.js'),'gradient':'One shared256x1RGBA8linear Toon response,1024bytes','environmentIBL':False,'regionalRoughnessConsumed':False})
    for value in [atlas,child]:
        for key in ['runtimeSculptContext','nativeSources','hairSources','upstreamSkin','upstreamHair','historicalPublishedSun07','normalDetail']:
            value.pop(key,None)
    child['activeOriginalGeometryLicense']='CC0-1.0';child['bodyGeometryLicense']='CC0-1.0';child['activeMapsLicense']='CC0-1.0'
    for rel,value in zip(PUBLIC,[atlas,child,sport]):stage(rel,value)
    tool_bytes=Path(__file__).read_bytes();tool_record={'file':'tools/record_cartoon10_character_provenance.py','bytes':len(tool_bytes),'sha256':digest(tool_bytes)};stage(tool_record['file'],tool_bytes)
    probe_bytes=probe_path.read_bytes();probe_rel=FAMILY+'/tools/probe_original_head.mjs';stage(probe_rel,probe_bytes)
    ledger={'schema':1,'status':'CARTOON10_ACTUAL_CURRENT_SOURCES_MIXED_MATERIALS_BUFFERS_HASHED','diagnosticOnly':args.diagnostic_current,'source':source,'materials':material_sources,'profile':profile,'modelIdentities':identities,'actualCPUCreatedRoles':current['roles'],'facePigmentation':current['pigmentation'],'retainedSkinRoughnessData':current['surface'],'regionalRoughnessConsumed':False,'sharedGradient':gradient,'CPUShaderLibraryHook':current['cpuShader'],'nativeShaderWitness':witness,'maps':maps,'activeMapBytes':total,'historicalPublishedCartoon09':history,'menuPortraits':menu,'recorder':tool_record,'activeOriginalGeometryCPUProbe':{'file':probe_rel,'bytes':len(probe_bytes),'sha256':digest(probe_bytes)},'reviewScope':scope}
    stage(FAMILY+'/current-render-manifest.json',ledger);stage(FAMILY+'/expected-masters.json',expected)
    table='\n'.join(f"|{a}|`{expected[a]}`|{current['pigmentation'][a]['byteLength']}|{current['surface'][a]['byteLength']}|" for a in ACTORS)
    doc=f'''# Cartoon10 — têtes originales et provenance

Les nouvelles têtes et coiffures actives sont des géométries originales éditables, et non les anciens deltas de sculpt MakeHuman. Les objets bright.cartoon-head et bright.cartoon-hair, leurs vrais indices, UV, groupes, normales et morphs sont exportés depuis les mêmes maîtres que le corps FULL. Le pack human-sculpt historique reste seulement une référence de raccord ; il n'est pas déclaré consommé comme visage ou cheveux actifs.

|Acteur|SHA maître courant|RGB8 octets|R8 retenu octets|
|---|---|---:|---:|
{table}

Une preuve indépendante exige deux nouvelles lectures Blender des maîtres sauvegardés, tous les attributs/morphs réels, le raccord cervical et les normales. La preuve FULL conserve corps, bind21, paumes/COM/inertie et24contours ; les changements artistiques de tête n'en sont pas déduits. Le reçu courant et le rapport actif sont archivés sans réécrire les preuves C09.

Les normales du nouveau visage sont les champs FLOAT_VECTOR éditables réellement sauvegardés dans Blender, pour Basis et chaque morph. Le rapport précise leur domaine et la différence mesurée avec l'encodage d'affichage des normales custom de Blender ; ces deux représentations ne sont pas déclarées identiques. Le factory consomme exactement les champs exportés et leurs empreintes sont enregistrées.

Le profil technique `{profile['id']}` est volontairement inchangé : peau/vêtements/cheveux MeshToonMaterial, sclère/iris Standard, pupille Basic et cornée Phong. Une seule DataTexture256×1RGBA8 linéaire est partagée :1024octets nominaux, pas d'IBL sur les surfaces Toon. RGB8 est actif sur le visage original, R8 reste une donnée source inactive ; aucun hook roughness Standard n'est revendiqué.

Les quatre nouvelles cartes512 totalisent **{total}octets**. Les cheveux ont un pigment original et un alpha255 entièrement opaque : aucune couverture alpha native ni ancien UV de cartes ne leur sont attribués. Les faces conservent exactement les teintes pêche originales Paint01. Les sources et scripts Paint02, leurs SHA et les pixels décodés sont enregistrés.

Statut natif : **{witness['status']}**. {witness['meaning']}

Portraits : **{menu['status']}**. {menu['scope']} Une ancienne image ne reçoit jamais un nouveau modèleID. Le build de capture peut différer du build intégrant l'image ; les identités et pixels du vrai modèle courant doivent correspondre.

Les métadonnées, ledger, documents et recorder publiés C09 `{BASE}` sont conservés octet pour octet dans `{FAMILY}/history/cartoon-09/`. Le catalogue lie les anciennes sources et cartes aux objets Git exacts, sans dupliquer les maîtres. Ses témoins natifs, anciennes sources/alpha et portraits ne valident pas Cartoon10. Les sources originales tête/cheveux/peinture et le corps MakeHuman sont CC0-1.0 ; le code Three reste MIT ; les anciens dessins OpenAI gardent leur attribution propre sans réétiquetage CC0.

Le recorder `tools/record_cartoon10_character_provenance.py` stage par défaut hors du dépôt, impose des maîtres explicites, un reçu final, un rapport original indépendant et le vrai proof Paint02. Sans --native-report le statut reste PENDING ; --allow-pending-portraits ne change aucun garde public. Aucune beauté, plaisir, route complète, FPS/VRAM de téléphone ou publication n'est inférée du ledger CPU.
'''
    stage('docs/CARTOON-10-CHARACTERS-2026-12-01.md',doc.encode())
    # Inputs must stay frozen throughout the probe and report construction.
    frozen_records=material_sources+[source['fullBody'],record(active_rel),source['legacyHeadBindingReference'],record('game3d/src/data/active-head-profile.json'),source['posedNormals'],source['forearmFixture']]+[m['master'] for m in masters.values()]+[s[k] for s in sidecars.values() for k in ['top','bottom','lineage']]
    for rec in frozen_records:need(all(record(rec['file'])[k]==rec[k] for k in ['file','bytes','sha256']),'Input changed during recording: '+rec['file'])
    need(receipt_path.read_bytes()==receipt_data,'Source receipt changed during recording')
    need(digest(active_proof_path.read_bytes())==source['activeOriginalHead']['independentFreshSourceProof']['sha256'],'Active original source proof changed')
    need(digest(paint_path.read_bytes())==common['reproduction']['proof']['sha256'],'Paint proof changed')
    need(qualification_path.read_bytes()==qualification_bytes,'Qualified aggregate changed during recording')
    for name,row in maps.items():need(record(row['file'])['sha256']==row['sha256'],'Map changed during recording: '+name)
    out.mkdir(parents=True)
    for rel,b in staged.items():q=out/rel;q.parent.mkdir(parents=True,exist_ok=True);q.write_bytes(b)
    audit={'schema':1,'status':'PROMOTED_CARTOON10_PROVENANCE' if args.promote else 'STAGED_CARTOON10_PROVENANCE','currentMasters':expected,'activeMapBytes':total,'nativeStatus':witness['status'],'menuPortraitKind':portraits.get('kind'),'historyCommit':BASE,'files':{rel:{'bytes':len(b),'sha256':digest(b)} for rel,b in staged.items()},'canonicalWrites':len(staged) if args.promote else 0,'diagnosticOnly':args.diagnostic_current,'scope':'CPU consistency and optional native buffer/hook observation only; no artistic or public release approval'}
    if args.promote:
        for rel,b in staged.items():
            q=repo/rel
            if '/history/' in rel and q.exists():need(q.read_bytes()==b,'Historical target differs: '+rel);continue
            q.parent.mkdir(parents=True,exist_ok=True);tmp=q.with_name(q.name+'.cartoon10tmp');tmp.write_bytes(b);tmp.replace(q)
    (out/'audit.json').write_bytes(dump(audit));print(json.dumps({k:audit[k] for k in ['status','currentMasters','activeMapBytes','nativeStatus','menuPortraitKind']}))

if __name__=='__main__': main()
