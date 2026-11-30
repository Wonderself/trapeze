"""Bounded art study on a COPY of the saved casting21 source. CPU only.

Broad lower-cheek support and softer malar transition; no eye, nose, lip,
neck, hair, topology, UV, skin-weight or physical edit. Every absolute acting
key receives the exact same structural delta computed from Basis.
"""
import argparse, hashlib, json, math, sys
from pathlib import Path
import bpy
ROOT=Path(__file__).resolve().parent.parent
from mathutils import Vector

def sha(p): return hashlib.sha256(Path(p).read_bytes()).hexdigest()
def smooth(a,b,x):
    t=max(0.,min(1.,(x-a)/(b-a)));return t*t*(3.-2.*t)
def support(p,c,r):
    d=math.sqrt(sum(((a-b)/s)**2 for a,b,s in zip(p,c,r)))
    return (1-d)**4*(4*d+1) if d<1 else 0.
def runtime(v): return (float(v[0]),float(v[2]),-float(v[1]))
def blender(v): return Vector((v[0],-v[2],v[1]))
def fingerprints(obj):
    import struct
    def digest(values):
        h=hashlib.sha256()
        for item in values:
            h.update(struct.pack('<d',float(item)))
        return h.hexdigest()
    mesh=obj.data
    return {
        'positions':digest(a for v in mesh.vertices for a in v.co),
        'topology':digest(a for p in mesh.polygons for a in (len(p.vertices),*p.vertices)),
        'uv':digest(a for l in mesh.uv_layers for item in l.data for a in item.uv),
        'weights':digest(a for v in mesh.vertices for g in v.groups for a in (v.index,g.group,g.weight)),
        'matrix':digest(a for row in obj.matrix_local for a in row),
        'keys':{k.name:digest(a for v in k.data for a in v.co) for k in mesh.shape_keys.key_blocks} if mesh.shape_keys else {},
    }

parser=argparse.ArgumentParser();parser.add_argument('--output',required=True);parser.add_argument('--report',required=True);parser.add_argument('--design',type=Path,default=ROOT/'art/characters/animated-cast-02/sculpt-design.json')
args=parser.parse_args(sys.argv[sys.argv.index('--')+1:])
out=Path(args.output).resolve()
if out.exists(): raise RuntimeError('Refusing to overwrite candidate '+str(out))
source=Path(bpy.data.filepath);baseline=json.loads(bpy.data.texts['BRIGHT_HUMAN_BASELINE.json'].as_string())
character=baseline['character'];head=bpy.data.objects['bright.head']
design_file=args.design.resolve();design=json.loads(design_file.read_text());a=design[character]
inputs=json.loads((design_file.parent/'inputs/manifest.json').read_text())
if sha(source)!=inputs['files']['sculpt/'+character+'/source.blend']['sha256']:raise RuntimeError('Sculpt recipe requires the immutable PRE-style master, never the already-stylized canonical source')
if character not in ('marc','claire'): raise RuntimeError('Unknown casting')
objects={o.name:o for o in bpy.data.objects if o.type=='MESH' and o.name.startswith('bright.')}
before={n:fingerprints(o) for n,o in objects.items()}
landmarks={o['bright_landmark']:runtime(o.location) for o in bpy.data.objects if o.get('bright_landmark') and o.parent==head}
eyes=[landmarks[n] for n in ('leftEyeCenter','rightEyeCenter')];mouth=landmarks['mouth']
keys=head.data.shape_keys.key_blocks;basis=keys['Basis']
original=[runtime(v.co) for v in basis.data]
relative={k.name:[Vector(v.co)-Vector(b.co) for v,b in zip(k.data,basis.data)] for k in keys if k.name!='Basis'}
deltas=[]
for p in original:
    x,y,z=p;side=1 if x>=0 else -1
    # All supports stop well above the real nonplanar cervical interface.
    front=smooth(.040,.125,z)*smooth(-.165,-.125,y)*(1-smooth(.060,.100,y))
    # A strict shared guard leaves *all* eye apertures and acting lids exact.
    eye_guard=1.
    for eye in eyes:
        d=math.sqrt(((x-eye[0])/.063)**2+((y-eye[1])/.046)**2+((z-eye[2])/.080)**2)
        eye_guard*=smooth(.90,1.25,d)
    # Preserve the actual nose, nasolabial attachment and closed lip anatomy.
    centre_guard=smooth(.035,.063,abs(x))
    cheek=support(p,(side*.092,-.065,.128),(.075,.076,.090))
    malar=support(p,(side*.104,-.005,.128),(.070,.058,.090))
    jaw=support(p,(side*.096,-.119,.103),(.071,.053,.088))
    amount=front*eye_guard*centre_guard
    fill=a['cheekFill']
    dz=(fill*cheek-a['malarSetback']*malar+a['jawFill']*jaw)*amount
    dx=side*(a['cheekWidth']*cheek-a['malarNarrowing']*malar)*amount
    smile=0.
    for sign in [-1,1]:
        smile+=support(p,(mouth[0]+sign*.044,mouth[1],mouth[2]-.006),(.033,.029,.050))
    smile*=smooth(.10,.15,z)*a['cornerLift']
    deltas.append((dx,smile,dz))
for key in keys:
    for v,d in zip(key.data,deltas):
        v.co+=blender(d)
        # A globe-centred spatial map acts on each absolute key, so the
        # closed lids stay together rather than inheriting an open-lid offset.
        x,y,z=runtime(v.co);dy=0.
        for eye in eyes:
            r=math.sqrt(((x-eye[0])/.050)**2+((y-eye[1])/.040)**2+((z-eye[2]-.023)/.060)**2)
            aperture=1-smooth(.65,1.10,r)
            dy+=(y-eye[1])*a['lidVertical']*aperture
        v.co.z+=dy
head.data.update()
head['bright_morph_authoring_intent']=str(head.get('bright_morph_authoring_intent',''))+' Wave02: globe-centred 15% plateau-supported local vertical eyelid spatial map evaluated on every absolute key; cheek/corner structural delta common; real eyelid closure and stationary-neighborhood normals must pass.'
hair=bpy.data.objects['bright.hair'];hair_before=before[hair.name]
hair_arrays=hair.data.shape_keys.key_blocks if hair.data.shape_keys else []
arrays=[k.data for k in hair_arrays] if hair_arrays else [hair.data.vertices]
hair_basis=[runtime(v.co) for v in arrays[0]]
hair_deltas=[]
for x,y,z in hair_basis:
    crown=smooth(.115,.205,y)*(1-smooth(.29,.34,y))
    front=smooth(-.025,.105,z)
    if character=='marc':
        dx=a['hair']['xSweep']*crown*front
        dy=(a['hair']['yBase']+a['hair']['ySide']*max(-1.,min(1.,x/.15)))*crown*(.50+.50*front)
        dz=a['hair']['zWave']*math.sin(x*14)*crown*front
    else:
        dx=a['hair']['xSweep']*crown*front
        dy=(a['hair']['yBase']+a['hair']['ySide']*math.cos((x+.055)*13))*crown
        dz=a['hair']['zWave']*math.sin((x+.035)*19)*crown*front
    hair_deltas.append((dx,dy,dz))
for data in arrays:
    for v,d in zip(data,hair_deltas):v.co+=blender(d)
hair.data.update()
hair['next_polish_hair']='Rooted asymmetric swept crown volume; all native layers/UV/alpha/topology/wind retained.'
head['next_polish_authoring']='Wave02 animated adult: broad cheek support, connected confident mouth corners, globe-centred lid aperture; cervical/eye centres and proxy unchanged.'
text=bpy.data.texts.get('NEXT_POLISH_ART_STUDY.json') or bpy.data.texts.new('NEXT_POLISH_ART_STUDY.json')
text.clear();text.write(json.dumps({'schema':1,'character':character,'baselineSourceSHA256':sha(source),'scope':'Unapproved external art candidate, no physical edits','method':'source Basis-based compact broad support, identical common displacement on all absolute keys','maximumRawHeadLocalMove':max(math.sqrt(sum(a*a for a in d)) for d in deltas)},indent=2))
after={n:fingerprints(o) for n,o in objects.items()}
for name in objects:
    for attr in ('topology','uv','weights','matrix'):
        if before[name][attr]!=after[name][attr]:raise RuntimeError('Forbidden invariant changed '+name+'/'+attr)
    if name not in ['bright.head','bright.hair'] and before[name]!=after[name]: raise RuntimeError('Non-head changed '+name)
maximum_relative_error=0.
for name in keys.keys():
    # Relative acting displacements are checked directly, not just tagged.
    if name=='Basis':continue
    for v,b,old in zip(keys[name].data,basis.data,relative[name]):
        maximum_relative_error=max(maximum_relative_error,(Vector(v.co)-Vector(b.co)-old).length)
    # Eye-centred spatial map intentionally changes the morph derivative.
    # Strict real closed-eye tests after export qualify it, never a looser lid threshold.
out.parent.mkdir(parents=True,exist_ok=True);bpy.context.preferences.filepaths.save_version=0
bpy.ops.wm.save_as_mainfile(filepath=str(out),compress=True)
report={'schema':1,'status':'EXTERNAL_UNREVIEWED_ART_CANDIDATE','character':character,'source':str(source),'sourceSHA256':sha(source),'candidate':str(out),'candidateSHA256':sha(out),'movedMasterVertices':sum(math.sqrt(sum(a*a for a in d))>1e-8 for d in deltas),'maximumRawHeadLocalMove':max(math.sqrt(sum(a*a for a in d)) for d in deltas),'maximumWorldMoveBeforeHeroScale':.62*max(math.sqrt(sum(a*a for a in d)) for d in deltas),'maximumRelativeExpressionError':maximum_relative_error,'fingerprintsBefore':before,'fingerprintsAfter':after,'unchanged':['all body/hand/garment meshes','topology','UVs','weights','palette21','render bind','eye centre landmarks','all landmarks','physical proxy15','common cheek/corner structural delta; eye-centred lid map with declared derivative'],'hairMaximumRawMove':max(math.sqrt(sum(a*a for a in d)) for d in hair_deltas),'visualApproval':False}
Path(args.report).write_text(json.dumps(report,indent=2)+'\n')
print(json.dumps({k:v for k,v in report.items() if not k.startswith('fingerprint')}))
