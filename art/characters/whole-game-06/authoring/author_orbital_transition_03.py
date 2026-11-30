"""Local C2 rollback of Source02's introduced under-orbital displacement steps.
Read exact Sunny05 reference, preserve Source02 deep cheeks/nose/lips/hair/body.
No mesh diffusion, per-vertex NoFlip attenuation, compiler or runtime changes.
"""
import bpy,json,math,hashlib,struct,sys,argparse
from pathlib import Path
import numpy as np
from mathutils import Vector

def sha(p):return hashlib.sha256(Path(p).read_bytes()).hexdigest()
def rt(v):return [float(v.x),float(v.z),-float(v.y)]
def bl(p):return Vector((float(p[0]),-float(p[2]),float(p[1])))
def ss(a,b,x):
 t=np.clip((x-a)/(b-a),0.,1.);return t*t*t*(10.+t*(-15.+6.*t))
def fp(o):
 def h(vs):
  h=hashlib.sha256()
  for v in vs:h.update(struct.pack('<d',float(v)))
  return h.hexdigest()
 m=o.data;return {'positions':h(x for v in m.vertices for x in v.co),'triangles':h(i for p in m.polygons for i in p.vertices),'uv':h(x for l in m.uv_layers for q in l.data for x in q.uv),'weights':h(x for v in m.vertices for g in v.groups for x in [v.index,g.group,g.weight]),'matrix':h(x for r in o.matrix_world for x in r),'keys':{k.name:h(x for v in k.data for x in v.co)for k in m.shape_keys.key_blocks}if m.shape_keys else {}}
p=argparse.ArgumentParser();p.add_argument('--reference',type=Path,required=True);p.add_argument('--output',type=Path,required=True);p.add_argument('--report',type=Path,required=True);a=p.parse_args(sys.argv[sys.argv.index('--')+1:]);assert not a.output.exists();source=Path(bpy.data.filepath);head=bpy.data.objects['bright.head'];assert head.get('whole_game06_anatomical02_applied');base=json.loads(bpy.data.texts['BRIGHT_HUMAN_BASELINE.json'].as_string());char=base['character'];objects={o.name:o for o in bpy.data.objects if o.type=='MESH'and o.name.startswith('bright.')};before={n:fp(o)for n,o in objects.items()};keys=list(head.data.shape_keys.key_blocks);src=np.array([[rt(v.co)for v in k.data]for k in keys]);eyes=np.array([rt(o.location)for name in ['leftEyeCenter','rightEyeCenter']for o in bpy.data.objects if o.parent==head and o.get('bright_landmark')==name]);old_objects=set(bpy.data.objects)
with bpy.data.libraries.load(str(a.reference),link=False)as(f,t):t.objects=['bright.head']
reference=t.objects[0];assert len(reference.data.vertices)==len(head.data.vertices);assert [k.name for k in reference.data.shape_keys.key_blocks]==[k.name for k in keys];assert [list(t.vertices)for t in reference.data.polygons]==[list(t.vertices)for t in head.data.polygons];old=np.array([[rt(v.co)for v in k.data]for k in reference.data.shape_keys.key_blocks]);
for o in set(bpy.data.objects)-old_objects:bpy.data.objects.remove(o,do_unlink=True)
q=old[0];mask=np.zeros(len(q))
for e in eyes:
 d=q-e;v=(1.-ss(.085,.125,np.abs(d[:,0])))*ss(-.102,-.055,d[:,1])*(1.-ss(.008,.043,d[:,1]))*ss(.090,.130,q[:,2]);mask=np.maximum(mask,v)
# One analytic C2 mask over the original local space; there is no index-wise
# damping/NoFlip staircase in this new correction.
correction=(q-src[0])*mask[:,None];proposed=src+correction[None,:,:];idx=np.array([list(t.vertices)for t in head.data.polygons])
def norms(ps):
 n=np.cross(ps[:,idx[:,1]]-ps[:,idx[:,0]],ps[:,idx[:,2]]-ps[:,idx[:,0]]);return n/np.maximum(np.linalg.norm(n,axis=-1)[:,:,None],1e-20)
n0=norms(old);n2=norms(src);n3=norms(proposed);dot=np.sum(n0*n3,axis=-1);assert float(dot.min())>=.25,'Same NoFlip5keys reference and threshold as Source02'
# Independent crease guard over the measured under/external eye zone.
selected=np.zeros(len(q),bool)
for e in eyes:
 d=q-e;selected|=(np.abs(d[:,0])<.073)&(d[:,1]>-.064)&(d[:,1]<.010)&(q[:,2]>.10)
edgefaces={}
for t,tri in enumerate(idx):
 for j,i in enumerate(tri):edgefaces.setdefault(tuple(sorted((int(i),int(tri[(j+1)%3])))),[]).append(t)
edges=[(e,f)for e,f in edgefaces.items()if len(f)==2 and all(selected[i]for i in e)];records=[]
for edge,(i,j)in edges:
 ang=lambda n:math.degrees(math.acos(float(np.clip(np.dot(n[0,i],n[0,j]),-1,1))));a0,a2,a3=ang(n0),ang(n2),ang(n3);records.append({'masterEdge':list(edge),'oldSunnyDegrees':a0,'source02Degrees':a2,'source03Degrees':a3,'source03IncreaseOverSunny':a3-a0})
assert max(r['source03IncreaseOverSunny']for r in records)<8.,'Local crease regression gate is tighter than the measured previous 80deg jump'
critical={'marc':[[2369,2371],[85,86],[37,38]],'claire':[[95,168],[2329,2398],[2396,2397],[169,170]]}[char];facts=[]
for edge in critical:
 r=next(r for r in records if r['masterEdge']==edge);assert abs(r['source03Degrees']-r['oldSunnyDegrees'])<.01;facts.append(r)
# Source02's true lid/nose core is already exactly Sunny05; a constant structural
# offset therefore keeps those coordinates as well as the nose/globe relation.
dist=np.min(np.linalg.norm(old[:,:,:,None]-eyes.T[None,None,:,:],axis=2),axis=(0,2));protected={'deepCheeks':q[:,1]<=-.035,'repairedNeck':q[:,1]<=-.170,'lidCore':dist<=.0335,'noseCore':(np.abs(q[:,0])<=.045)&(q[:,1]>=-.035)&(q[:,1]<=.045),'mouth':q[:,1]<=-.045}
for name,m in protected.items():assert np.array_equal(proposed[:,m],src[:,m]),name
for key,points in zip(keys,proposed):
 for v,xyz in zip(key.data,points):v.co=bl(xyz)
head['whole_game06_orbital03_applied']=True;head['bright_morph_authoring_intent']=str(head.get('bright_morph_authoring_intent',''))+' Source03: one smooth C2 local rollback of Source02 displacement to exact Sunny05 under/external orbital field; deep cheek sculpt below-.035raw, actual lid/globe core, nose/lips, neck/hair/body retained. Same correction on Basis+all4absolute keys. No discrete index-wise guard; measured dihedral regression gate<8deg above Sunny05 over whole authored orbital zone.';head.data.update();after={n:fp(o)for n,o in objects.items()}
for n in objects:
 if n!='bright.head':assert before[n]==after[n],n
 for attr in ['triangles','uv','weights','matrix']:assert before[n][attr]==after[n][attr],(n,attr)
changed=np.where(np.linalg.norm(correction,axis=1)>1e-8)[0];assert len(changed)>100;bpy.context.preferences.filepaths.save_version=0;a.output.parent.mkdir(parents=True,exist_ok=True);bpy.ops.wm.save_as_mainfile(filepath=str(a.output),compress=True)
report={'schema':1,'status':'SOURCE03_LOCAL_ORBITAL_NATIVE_REVIEW_PENDING','character':char,'input':str(source),'inputSHA256':sha(source),'referenceSunny05':str(a.reference),'referenceSHA256':sha(a.reference),'operatorSHA256':sha(__file__),'master':str(a.output),'masterSHA256':sha(a.output),'mask':{'kind':'C2 quintic product, no per-index damping','horizontalFull':.085,'horizontalFadeEnd':.125,'verticalStart':-.102,'verticalFull':-.055,'verticalFullEnd':.008,'verticalEnd':.043},'movedMasterVertices':len(changed),'maximumRawCorrection':float(np.linalg.norm(correction,axis=1).max()),'changedBounds':[[float(q[changed,k].min()),float(q[changed,k].max())]for k in range(3)],'minimumDotAll5KeysVsSunny05':float(dot.min()),'minimumDotThreshold':.25,'negativeFaces':int(np.sum(dot<0)),'creaseGate':{'zoneEdges':len(records),'maxIncreaseDegreesVsSunny05':max(r['source03IncreaseOverSunny']for r in records),'maximumAllowedDegrees':8.,'introducedEdgesAboveTenDegrees':sum(r['source03IncreaseOverSunny']>10 for r in records),'criticalEdges':facts},'protectedVertexCounts':{n:int(m.sum())for n,m in protected.items()},'allOtherMeshesIncludingHairExact':True,'before':before,'after':after}
a.report.write_text(json.dumps(report,indent=2)+'\n');print(json.dumps({k:v for k,v in report.items()if k not in ['before','after']}))
