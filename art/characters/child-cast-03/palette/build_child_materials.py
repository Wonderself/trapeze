"""Build the three proposed modules from the frozen current material sources.
No canonical files are read after the input snapshot, and no canonical writes.
"""
from pathlib import Path
import json,hashlib,difflib

ROOT=Path(__file__).resolve().parent
cfg=json.loads((ROOT/'palette-03.json').read_text())
INPUT=ROOT/'inputs/modules'
OUT=ROOT/'candidate/modules'
OUT.mkdir(parents=True,exist_ok=True)
def sha(p):return hashlib.sha256(Path(p).read_bytes()).hexdigest()
def hx(rgb):return '0x'+''.join(f'{v:02x}' for v in rgb)
def replace(source,old,new):
    if source.count(old)!=1:raise ValueError('Expected one frozen-source match: '+old[:100])
    return source.replace(old,new,1)
changes={}

s=(INPUT/'anatomical-surfaces.js').read_text()
skin={c:hx(cfg['skin'][c]['baseSRGB']) for c in ['marc','claire']}
hair={c:hx(cfg['hair'][c]['middleSRGB']) for c in ['marc','claire']}
brows={c:hx(cfg['hair'][c]['browSRGB']) for c in ['marc','claire']}
clothes={c:{p:'0x'+cfg['clothesIntent'][c][p].lstrip('#').lower() for p in ['top','bottom']} for c in ['marc','claire']}
s=replace(s,'const tones={marc:0xdeb599,claire:0xe7c0aa};',f"const tones={{marc:{skin['marc']},claire:{skin['claire']}}};")
s=replace(s,'const neckTones={marc:0xdeb599,claire:0xe7c0aa};',f"const neckTones={{marc:{skin['marc']},claire:{skin['claire']}}};\nconst hairTones={{marc:{hair['marc']},claire:{hair['claire']}}};\nconst browTones={{marc:{brows['marc']},claire:{brows['claire']}}};\nexport const characterBrowTone=character=>browTones[character]||browTones.marc;\nexport const characterHairTone=character=>hairTones[character]||hairTones.marc;")
s=replace(s,'roughness:1,metalness:0,ior:1.41,specularIntensity:.40,envMapIntensity:.34,','roughness:1,metalness:0,ior:1.40,specularIntensity:.34,envMapIntensity:.34,')
s=replace(s,"normalScale:new THREE.Vector2(.16,.16),sheen:.035,sheenColor:new THREE.Color('#dcb7a0'),sheenRoughness:.88,","normalScale:new THREE.Vector2(.10,.10),sheen:.025,sheenColor:new THREE.Color('#ecd0ba'),sheenRoughness:.90,")
s=replace(s,'diffuseColor.rgb*=mix(vec3(.955,.950,.945),vec3(.97,.85,.84),lipZone*.12);','diffuseColor.rgb*=mix(vec3(.982,.978,.972),vec3(.98,.92,.90),lipZone*.08);')
s=replace(s,'diffuseColor.rgb*=mix(vec3(1.),vec3(.64,.49,.46),creaseZone*.08);','diffuseColor.rgb*=mix(vec3(1.),vec3(.78,.69,.65),creaseZone*.025);')
s=replace(s,'roughnessFactor=mix(roughnessFactor,.43,clamp(vFaceRegion.x,0.,1.)*.32);','roughnessFactor=mix(roughnessFactor,.48,clamp(vFaceRegion.x,0.,1.)*.22);')
s=replace(s,'roughnessFactor=mix(roughnessFactor,.36,clamp(vFaceRegion.z,0.,1.)*.32);','roughnessFactor=mix(roughnessFactor,.40,clamp(vFaceRegion.z,0.,1.)*.20);')
s=replace(s,"'anatomical-regional-skin-animated-cast-study-v2'","'anatomical-child-cast-skin-v3'")
s=replace(s,'base=female?[74,87,70]:[73,103,113]','base=female?[66,130,125]:[70,133,166]')
s=replace(s,'limbus=1-smooth(.84,1,r)*(female?.78:.67)','limbus=1-smooth(.78,1,r)*(female?.48:.45)')
s=replace(s,'brightness=((female?.80:.87)+ray*(female?.72:1)+crypt*.14)*limbus*pupil','brightness=(.93+ray*.66+crypt*.08)*limbus*pupil')
s=replace(s,'base[0]*brightness+collarette*17','base[0]*brightness+collarette*8')
s=replace(s,'base[1]*brightness+collarette*9','base[1]*brightness+collarette*7')
s=replace(s,'base[2]*brightness-collarette*10','base[2]*brightness-collarette*3')
s=replace(s,'vessels=(thread+branch)*outside*.42','vessels=(thread+branch)*outside*.10')
s=replace(s,'190+vessels*8-shade+grain,183-vessels*12-shade+grain,174-vessels*11-shade+grain','224+vessels*4-shade+grain,223-vessels*5-shade+grain,214-vessels*4-shade+grain')
s=replace(s,'diffuseColor.rgb*=1.-lidShade*.23;','diffuseColor.rgb*=1.-lidShade*.17;')
s=replace(s,"'native-sclera-lid-occlusion-v1'","'native-child-sclera-occlusion-v2'")
s=replace(s,'roughness:.34,metalness:0,ior:1.4,specularIntensity:.30,envMapIntensity:.35','roughness:.31,metalness:0,ior:1.4,specularIntensity:.32,envMapIntensity:.38')
s=replace(s,'cornea:{color:0xffffff,roughness:.055,metalness:0,ior:1.38,specularIntensity:.9,envMapIntensity:.72,','cornea:{color:0xffffff,roughness:.045,metalness:0,ior:1.38,specularIntensity:.94,envMapIntensity:.78,')
s=replace(s,'map:dataTexture(new Uint8Array([111,87,64,255]),1,1,true)','map:dataTexture(new Uint8Array([hairTones[key]>>16&255,hairTones[key]>>8&255,hairTones[key]&255,255]),1,1,true)')
s=replace(s,'roughness:.62,metalness:0,ior:1.46,specularIntensity:.32,envMapIntensity:.40,','roughness:.68,metalness:0,ior:1.46,specularIntensity:.25,envMapIntensity:.36,')
s=replace(s,'roughnessFactor=clamp(roughnessFactor+(fibreTone-.20)*.19,.46,.76);','roughnessFactor=clamp(roughnessFactor+(fibreTone-.42)*.06,.58,.78);')
s=replace(s,'vec3(.2126,.7152,.0722))*.00032;','vec3(.2126,.7152,.0722))*.00007;')
s=replace(s,'anisotropy:.38,anisotropyRotation:Math.PI/2,...physical','anisotropy:.24,anisotropyRotation:Math.PI/2,...physical')
s=replace(s,"'native-hair-fibre-relief-v2'","'native-hair-fibre-relief-child-v4'")
changes['anatomical-surfaces.js']=s

s=(INPUT/'character-surfaces.js').read_text()
s=replace(s,'makeNativeHairMaterial, characterSkinTone }','makeNativeHairMaterial, characterSkinTone, characterBrowTone, characterHairTone }')
s=replace(s,'color,side:THREE.DoubleSide,roughness:.78,normalScale:new THREE.Vector2(.23,.23),sheen:.22,','color,side:THREE.DoubleSide,roughness:.80,normalScale:new THREE.Vector2(.23,.23),sheen:.18,')
changes['character-surfaces.js']=s

s=(INPUT/'native-wardrobe.js').read_text()
s=replace(s,'marc:{top:0x41a6ad,bottom:0x557987}',f"marc:{{top:{clothes['marc']['top']},bottom:{clothes['marc']['bottom']}}}")
s=replace(s,'claire:{top:0xe69b83,bottom:0x5b7c7d}',f"claire:{{top:{clothes['claire']['top']},bottom:{clothes['claire']['bottom']}}}")
changes['native-wardrobe.js']=s

patch=[]
report={'schema':1,'status':'CPU_PROPOSED_MODULES_NATIVE_VISUAL_REVIEW_REQUIRED','generatorSHA256':sha(__file__),'paletteSHA256':sha(ROOT/'palette-03.json'),'files':{}}
for file,source in changes.items():
    path=OUT/file;path.write_text(source)
    original=(INPUT/file).read_text()
    patch.extend(difflib.unified_diff(original.splitlines(True),source.splitlines(True),fromfile='a/game3d/src/'+file,tofile='b/game3d/src/'+file))
    report['files'][file]={'inputSHA256':sha(INPUT/file),'outputSHA256':sha(path),'bytes':path.stat().st_size}
(ROOT/'candidate/materials.patch').write_text(''.join(patch))

# This separate handoff belongs to the player owner; no geometry/radii change.
old=(INPUT/'player.js').read_text()
new=replace(old,'makeNativeHairMaterial, characterSkinTone }','makeNativeHairMaterial, characterSkinTone, characterBrowTone }')
new=replace(new,"makeCharacterMaterial('hair', claire ? 0x493229 : 0x392d25,","makeCharacterMaterial('hair', characterBrowTone(char),")
brow_patch=''.join(difflib.unified_diff(old.splitlines(True),new.splitlines(True),fromfile='a/game3d/src/player.js',tofile='b/game3d/src/player.js'))
(ROOT/'candidate/player-brows-handoff.patch').write_text(brow_patch)
report['playerBrowHandoff']={'sourceSHA256':sha(INPUT/'player.js'),'patchSHA256':sha(ROOT/'candidate/player-brows-handoff.patch'),'scope':'Import + one brow pigment argument only; player geometry/eye sizes/physical links unchanged'}
(ROOT/'candidate/material-study.json').write_text(json.dumps(report,indent=2)+'\n')
print(json.dumps(report))
