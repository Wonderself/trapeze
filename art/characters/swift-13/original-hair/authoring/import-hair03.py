"""Replace only the active original hair in an exact copy of a saved C10 master.

This writes native editable triangle/UV/Basis/Wind data and per-corner normal
fields. It never changes the face, legacy source, body, garments or armature.
"""
import bpy,sys,json,argparse,hashlib,struct
from pathlib import Path
p=argparse.ArgumentParser();p.add_argument('--actor',required=True,choices=['marc','claire']);p.add_argument('--prototype',type=Path,required=True);p.add_argument('--output',type=Path,required=True);a=p.parse_args(sys.argv[sys.argv.index('--')+1:])
source=Path(bpy.data.filepath).resolve()
def sha(p):return hashlib.sha256(Path(p).read_bytes()).hexdigest()
def values(h,seq):
 for v in seq:h.update(struct.pack('<d',v))
def fingerprint(o):
 h=hashlib.sha256();m=o.data
 for row in o.matrix_world:values(h,row)
 for v in m.vertices:
  values(h,v.co)
  for g in v.groups:h.update(struct.pack('<iid',v.index,g.group,g.weight))
 for f in m.polygons:
  h.update(struct.pack('<ii?',f.index,f.material_index,f.use_smooth))
  for v in f.vertices:h.update(struct.pack('<i',v))
 for l in m.uv_layers:
  h.update(l.name.encode())
  for v in l.data:values(h,v.uv)
 if m.shape_keys:
  for k in m.shape_keys.key_blocks:
   h.update(k.name.encode())
   for v in k.data:values(h,v.co)
 for attr in m.attributes:
  if attr.name.startswith('bright_normal_'):
   h.update(attr.name.encode());h.update(attr.domain.encode())
   for v in attr.data:values(h,v.vector)
 return h.hexdigest()
old=bpy.data.objects.get('bright.cartoon-hair')
assert old is not None and old.type=='MESH'
unchanged={o.name:fingerprint(o) for o in bpy.data.objects if o.type=='MESH' and o!=old}
matrix=old.matrix_world.copy();materials=[slot.material for slot in old.material_slots];collections=list(old.users_collection)
data=json.loads(a.prototype.read_text())['actors'][a.actor]['hair']
cv=lambda p:(p[0],-p[2],p[1])
triples=lambda p:[p[i:i+3]for i in range(0,len(p),3)]
bpy.data.objects.remove(old,do_unlink=True)
m=bpy.data.meshes.new('bright.cartoon-hair.swift13.mesh');m.from_pydata([cv(p)for p in triples(data['positions'])],[],[data['indices'][i:i+3]for i in range(0,len(data['indices']),3)]);m.update()
o=bpy.data.objects.new('bright.cartoon-hair',m)
for c in collections:c.objects.link(o)
o.matrix_world=matrix
for mat in materials:m.materials.append(mat)
for f in m.polygons:f.use_smooth=True
uv=m.uv_layers.new(name='UVMap')
for f in m.polygons:
 for vi,li in zip(f.vertices,f.loop_indices):uv.data[li].uv=data['uvs'][vi*2:vi*2+2]
bn=[cv(p)for p in triples(data['normals'])];m.normals_split_custom_set_from_vertices(bn)
for morph in [{'name':'Basis','normals':data['normals']}]+data['morphs']:
 field=m.attributes.new('bright_normal_'+morph['name'],'FLOAT_VECTOR','CORNER');ns=[cv(p)for p in triples(morph['normals'])]
 for li,l in enumerate(m.loops):field.data[li].vector=ns[l.vertex_index]
basis=o.shape_key_add(name='Basis')
for morph in data['morphs']:
 sk=o.shape_key_add(name=morph['name']);sk.relative_key=basis
 for v,co in zip(sk.data,triples(morph['positions'])):v.co=cv(co)
o['bright_geometry_mode']='authored-cartoon-head-v1';o['bright_coordinate_system']='blender-z-up/runtime-x-y-z=blender-x-z-negative-y';o['bright_morph_normal_policy']='editable-native-normal-fields-v1';o['bright_original_artist']='Original Swift13 revision03 compact cap and broad flattened swept quiff / long tapered curtain masses; no hair cards or tube bundles';o['bright_runtime_vertex_order']='mesh.vertices';o['bright_runtime_triangle_order']='mesh.polygons';o['bright_runtime_final']=True;o['bright_hair_uv_convention']='equirectangular u wraps0..1; v crown0 to hairline1; retained original opaque512 atlas';o['bright_swift13_hair_design']='swept-leaf-quiff-03'if a.actor=='marc'else'long-tapered-curtains-03'
after={o.name:fingerprint(o)for o in bpy.data.objects if o.type=='MESH'and o.name in unchanged}
assert unchanged==after,'A non-hair saved mesh changed'
receipt={'schema':1,'kind':'swift13-hair-only-editable-source-03','actor':a.actor,'source':str(source),'sourceSHA256':sha(source),'authoringInput':str(a.prototype),'authoringInputSHA256':sha(a.prototype),'importerSHA256':sha(__file__),'activeHairObject':'bright.cartoon-hair','hairVertices':len(m.vertices),'hairTriangles':len(m.polygons),'retainedNonHairMeshFingerprints':unchanged,'nonHairMeshFingerprintsUnchanged':True,'normalFields':['bright_normal_Basis','bright_normal_Wind'],'atlas':'retained packed original opaque512 image; no new runtime image'}
t=bpy.data.texts.new('SWIFT13_HAIR_SOURCE.json');t.write(json.dumps(receipt,indent=2))
a.output.parent.mkdir(parents=True,exist_ok=True);bpy.context.preferences.filepaths.save_version=0;bpy.ops.wm.save_as_mainfile(filepath=str(a.output),compress=True);receipt['masterSHA256']=sha(a.output);a.output.with_suffix('.json').write_text(json.dumps(receipt,indent=2)+'\n');print('SWIFT13_HAIR_SAVED',json.dumps({'actor':a.actor,'output':str(a.output),'sha256':receipt['masterSHA256'],'vertices':len(m.vertices),'triangles':len(m.polygons)}))
