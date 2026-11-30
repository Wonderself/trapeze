"""Append the explicit render-only proximal forearm palette to a saved source.
No mesh, weight, UV, shape key, landmark, physical bind prefix or old source is
changed. The new seed remains unqualified until artist weight authoring/export.
"""
import argparse,hashlib,json,sys
from pathlib import Path
import bpy
parser=argparse.ArgumentParser(description=__doc__)
parser.add_argument('--initial-bind',required=True)
parser.add_argument('--output',required=True)
args=parser.parse_args(sys.argv[sys.argv.index('--')+1:])
source=Path(bpy.data.filepath).resolve();snapshot=Path(args.initial_bind).resolve();output=Path(args.output).resolve()
if not source.is_file()or not snapshot.is_file()or output.exists()or output in [source,snapshot]:raise SystemExit('Saved source, snapshot and new output required')
sha=lambda path:hashlib.sha256(path.read_bytes()).hexdigest()
source_sha=sha(source);snapshot_sha=sha(snapshot)
text=bpy.data.texts['BRIGHT_HUMAN_BASELINE.json'];baseline=json.loads(text.as_string());character=baseline['character']
if baseline.get('geometryExportMode')!='full-native-v1'or baseline.get('study')or len(baseline['bones'])!=19:raise RuntimeError('An explicit healthy nineteen-entry FULL source is required')
original_baseline=json.loads(text.as_string());data=json.loads(snapshot.read_text())
if data.get('schema')!=1 or data.get('kind')!='bright-human-render-bind-migration':raise RuntimeError('Explicit INITIAL render migration snapshot required')
actor=data['characters'][character];names=['forearmProximalNegative','forearmProximalPositive']
if actor.get('renderRigVersion')!=21 or len(actor['bones'])!=21 or [v['name']for v in actor['bones'][19:]]!=names:raise RuntimeError('Explicit21 palette mismatch')
if actor['bones'][:19]!=baseline['bones']:raise RuntimeError('Initial nineteen source bind matrices/names changed')
for key in ['policy','meshBindMatrix','meshBindMatrixInverseInitial']:
 if actor['renderBind'][key]!=baseline['renderBind'][key]:raise RuntimeError('Initial body bind witness changed: '+key)
if actor['renderBind']['boneInverses'][:19]!=baseline['renderBind']['boneInverses']:raise RuntimeError('Initial inverse prefix changed')
for new,old in [(19,4),(20,7)]:
 if actor['renderBind']['boneInverses'][new]!=actor['renderBind']['boneInverses'][old]or actor['bones'][new]['bindMatrix']!=actor['bones'][old]['bindMatrix']:raise RuntimeError('Proximal reference must duplicate the unchanged elbow bind')
def mesh_hash(obj):
 m=obj.data;m.update();m.calc_loop_triangles()
 values={'position':[list(v.co)for v in m.vertices],'loops':[v.vertex_index for v in m.loops],'triangles':[list(v.vertices)for v in m.loop_triangles],
 'normal':[list(v.vector)for v in m.corner_normals],'uv':[(v.name,[list(q.uv)for q in v.data])for v in m.uv_layers],
 'weights':[sorted((obj.vertex_groups[q.group].name,q.weight)for q in v.groups)for v in m.vertices],
 'keys':[(k.name,[list(q.co)for q in k.data])for k in m.shape_keys.key_blocks]if m.shape_keys else None,
 'normalPolicy':obj.get('bright_morph_normal_policy'),'morphIntent':obj.get('bright_morph_authoring_intent'),'matrix':[list(v)for v in obj.matrix_world]}
 return hashlib.sha256(json.dumps(values,separators=(',',':')).encode()).hexdigest()
parts=['head','hair','handNegative','handPositive','chest','top','bottom'];expected={p:mesh_hash(bpy.data.objects['bright.'+p])for p in parts}
landmarks={o.name:[list(row)for row in o.matrix_local]for o in bpy.data.objects if o.name.startswith('bright.landmark.')}
rig=bpy.data.objects['bright.render-bind']
old_bones={b.name:{'matrix':[list(row)for row in b.matrix_local],'head':list(b.head_local),'tail':list(b.tail_local)}for b in rig.data.bones}
if len(old_bones)!=19:raise RuntimeError('Reference source armature must have nineteen entries')
bpy.context.view_layer.objects.active=rig;rig.select_set(True);bpy.ops.object.mode_set(mode='EDIT')
for name,old in zip(names,[baseline['bones'][4]['name'],baseline['bones'][7]['name']]):
 original=rig.data.edit_bones[old];new=rig.data.edit_bones.new(name);new.head=original.head;new.tail=original.tail;new.roll=original.roll;new.parent=original.parent;new.use_connect=False;new.use_deform=True
bpy.ops.object.mode_set(mode='OBJECT');rig.select_set(False);rig['bright_render_rig_version']=21
for part in ['chest','top','bottom']:
 obj=bpy.data.objects['bright.'+part]
 for name in names:
  if obj.vertex_groups.get(name):raise RuntimeError('New group already present before migration')
  obj.vertex_groups.new(name=name)
baseline['renderRigVersion']=21;baseline['bones']=actor['bones'];baseline['renderBind']=actor['renderBind']
record={'schema':1,'kind':'explicit-render-palette-19-to-21','character':character,'sourceFile':str(source),'sourceSHA256':source_sha,'initialBindSnapshot':str(snapshot),'initialBindSnapshotSHA256':snapshot_sha,
 'renderRigVersion':21,'appendNames':names,'immutablePrefix':19,'duplicateInitialInverses':{'19':4,'20':7},'physicalProxyLinks':15,'geometryUVNormalsMorphsWeightsUnchanged':True,'weightAuthoringStatus':'pending four-station artist authoring','meshAttributeSHA256':expected}
baseline['renderPaletteMigration']=record
serialized=json.dumps(baseline,separators=(',',':'));wrapped=[];column=0;quoted=False;escaped=False
for char in serialized:
 wrapped.append(char);column+=1
 if quoted:
  if escaped:escaped=False
  elif char=='\\':escaped=True
  elif char=='"':quoted=False
 elif char=='"':quoted=True
 elif char==','and column>=150:wrapped.append('\n');column=0
text.clear();text.write(''.join(wrapped))
witness=bpy.data.texts.new('BRIGHT_RENDER_PALETTE_MIGRATION.json');witness.write(json.dumps(record,indent=2)+'\n')
bpy.context.scene['bright_render_rig_version']=21;bpy.context.preferences.filepaths.save_version=0
output.parent.mkdir(parents=True,exist_ok=True);bpy.ops.wm.save_as_mainfile(filepath=str(output),compress=True);bpy.ops.wm.open_mainfile(filepath=str(output))
for part,value in expected.items():
 if mesh_hash(bpy.data.objects['bright.'+part])!=value:raise RuntimeError('Seed migration changed source mesh attributes: '+part)
for name,value in old_bones.items():
 b=bpy.data.objects['bright.render-bind'].data.bones[name]
 if {'matrix':[list(row)for row in b.matrix_local],'head':list(b.head_local),'tail':list(b.tail_local)}!=value:raise RuntimeError('Seed migration changed an original reference bone: '+name)
if landmarks!={o.name:[list(row)for row in o.matrix_local]for o in bpy.data.objects if o.name.startswith('bright.landmark.')}:raise RuntimeError('Landmark changed')
if sha(source)!=source_sha or sha(snapshot)!=snapshot_sha:raise RuntimeError('Original input changed')
output.with_suffix('.migration.json').write_text(json.dumps({**record,'output':str(output),'outputSHA256':sha(output),'status':'SEED_ONLY_GEOMETRY_IDENTICAL_NOT_WEIGHT_QUALIFIED'},indent=2)+'\n')
print(json.dumps({'output':str(output),'outputSHA256':sha(output),'character':character,'status':'SEED_READY_FOR_WEIGHT_AUTHORING'}))
