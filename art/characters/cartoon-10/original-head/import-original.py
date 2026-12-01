import bpy,json,sys,argparse,hashlib,struct
from pathlib import Path
from mathutils import Vector
p=argparse.ArgumentParser();p.add_argument('--actor',required=True);p.add_argument('--prototype',type=Path,required=True);p.add_argument('--output',type=Path,required=True);a=p.parse_args(sys.argv[sys.argv.index('--')+1:]);source=Path(bpy.data.filepath)
def sha(p):return hashlib.sha256(Path(p).read_bytes()).hexdigest()
def fp(o):
 h=hashlib.sha256();m=o.data
 for v in m.vertices:
  for x in v.co:h.update(struct.pack('<d',x))
  for g in v.groups:h.update(struct.pack('<iid',v.index,g.group,g.weight))
 for f in m.polygons:
  for v in f.vertices:h.update(struct.pack('<i',v))
 for l in m.uv_layers:
  for v in l.data:
   for x in v.uv:h.update(struct.pack('<d',x))
 if m.shape_keys:
  for k in m.shape_keys.key_blocks:
   h.update(k.name.encode())
   for v in k.data:
    for x in v.co:h.update(struct.pack('<d',x))
 return h.hexdigest()
legacy={o.name:fp(o)for o in bpy.data.objects if o.type=='MESH'};d=json.loads(a.prototype.read_text());actor=d['actors'][a.actor]
def cv(p):return(p[0],-p[2],p[1])
def triples(p):return[p[i:i+3]for i in range(0,len(p),3)]
def material(name,color):
 m=bpy.data.materials.new(name);m.diffuse_color=(*color,1);m.use_nodes=True;n=m.node_tree.nodes.get('Principled BSDF');n.inputs['Base Color'].default_value=(*color,1);n.inputs['Roughness'].default_value=.8;return m
skin=material('ToonFace.Skin',(.93,.67,.50));lip=material('ToonFace.Lip',(.40,.10,.105));hair=material('ToonHair.HoneyGold',(.82,.48,.12));skin['bright_material_role']='face-skin';lip['bright_material_role']='face-lip';hair['bright_material_role']='original-hair-volume';skin['bright_runtime_hook']='ToonFace RGB8/R8';lip['bright_runtime_hook']='ToonFace RGB8/R8';
atlas_root=Path(__file__).resolve().parent/'materials';atlas=atlas_root/(a.actor+'-hair.png');webp=atlas_root/(a.actor+'-hair.webp')
if atlas.is_file():
 im=bpy.data.images.load(str(atlas),check_existing=False);im.name='Original.'+a.actor+'.HoneyGold.512';im.colorspace_settings.name='sRGB';im.pack();node=hair.node_tree.nodes.new('ShaderNodeTexImage');node.image=im;node.extension='REPEAT';hair.node_tree.links.new(node.outputs['Color'],hair.node_tree.nodes.get('Principled BSDF').inputs['Base Color']);hair['bright_original_atlas_webp_sha256']=sha(webp);hair['bright_packed_atlas_png_sha256']=sha(atlas);hair['bright_packed_atlas_policy']='Exact decoded RGB of runtime opaque512 WEBP; PNG packed for native Blender editing';hair['bright_alpha_policy']='Opaque255; no native hair cards or alpha reuse'
for ref in ['bright.head','bright.hair']:
 bpy.data.objects[ref].hide_render=True;bpy.data.objects[ref].hide_set(True);bpy.data.objects[ref]['bright_reference_only']=True
collection=bpy.data.collections.new('Cartoon10 — Original Editable Child Head');bpy.context.scene.collection.children.link(collection)
for part,key in [('head','face'),('hair','hair')]:
 data=actor[key];name='bright.cartoon-'+part;m=bpy.data.meshes.new(name+'.mesh');m.from_pydata([cv(p)for p in triples(data['positions'])],[],[data['indices'][i:i+3]for i in range(0,len(data['indices']),3)]);m.update();o=bpy.data.objects.new(name,m);collection.objects.link(o);o.matrix_world=bpy.data.objects['bright.head'if key=='face'else'bright.hair'].matrix_world.copy();o['bright_geometry_mode']='authored-cartoon-head-v1';o['bright_coordinate_system']='blender-z-up/runtime-x-y-z=blender-x-z-negative-y';o['bright_morph_normal_policy']='authored-corner-normal-fields-v1';o['bright_original_artist']='Original procedural parametric child head / animation toy volumes, no native face surface';o['bright_runtime_vertex_order']='mesh.vertices';o['bright_runtime_triangle_order']='mesh.polygons';o['bright_runtime_final']=True
 for mat in([skin,lip]if key=='face'else[hair]):m.materials.append(mat)
 for f in m.polygons:f.use_smooth=True
 for g in data['groups']:
  for pi in range(g['start']//3,(g['start']+g['count'])//3):m.polygons[pi].material_index=g['materialIndex']
 uv=m.uv_layers.new(name='UVMap')
 for f in m.polygons:
  for vi,li in zip(f.vertices,f.loop_indices):uv.data[li].uv=data['uvs'][vi*2:vi*2+2]
 bn=[cv(p)for p in triples(data['normals'])];m.normals_split_custom_set_from_vertices(bn)
 # Authoritative normal vectors are editable, visible per-corner fields for each actual source shape.
 for morph in [{'name':'Basis','normals':data['normals']}]+data['morphs']:
  field=m.attributes.new('bright_normal_'+morph['name'],'FLOAT_VECTOR','CORNER');values=[cv(v)for v in triples(morph['normals'])]
  for li,l in enumerate(m.loops):field.data[li].vector=values[l.vertex_index]
 basis=o.shape_key_add(name='Basis')
 for morph in data['morphs']:
  sk=o.shape_key_add(name=morph['name']);sk.relative_key=basis
  for v,co in zip(sk.data,triples(morph['positions'])):v.co=cv(co)
 if key=='face':
  o['bright_eye_scale']=data['renderOptics']['eyeScale'];o['bright_head_neck_cut']=-.235;o['bright_neckBoundary']=json.dumps(data['neckBoundary']);o['bright_neckNormals']=json.dumps(data['neckNormals']);o['bright_intent_morphs']=json.dumps({'effort':2,'relief':3})
  for lname,co in data['landmarks'].items():
   l=bpy.data.objects.new('cartoon10.landmark.'+lname,None);collection.objects.link(l);l.parent=o;l.location=cv(co);l['bright_landmark']=lname;l.empty_display_size=.01
  o['bright_landmarks']=json.dumps(data['landmarks'])
  # Bone parent/skin geometry remains exclusively owned by existing native body masters.
 else:o['bright_hair_uv_convention']='equirectangular u wraps0..1; v crown/pole0 to tip1; opaque original 512 atlas'
 bpy.context.view_layer.objects.active=o;o.select_set(True)
assert legacy=={o.name:fp(o)for o in bpy.data.objects if o.type=='MESH'and o.name in legacy}
meta={'schema':'original-cartoon-head-v1','status':'EDITABLE_SOURCE_IMPORTED','actor':a.actor,'input':str(source),'inputSHA256':sha(source),'prototype':str(a.prototype),'prototypeSHA256':sha(a.prototype),'objects':['bright.cartoon-head','bright.cartoon-hair'],'coordinateSystem':'blender-z-up/runtime-x-y-z=blender-x-z-negative-y','displayMatrices':'Copied unchanged corresponding legacy bright.head/bright.hair bind matrices; original local coordinates remain authoritative','legacyMeshFingerprintsUnchanged':legacy,'normalPolicy':'authored-corner-normal-fields-v1','independentExportReceiptPolicy':'External receipt binds the master SHA after this saved source is independently exported'}
t=bpy.data.texts.new('CARTOON10_ORIGINAL_HEAD_SOURCE.json');t.write(json.dumps(meta,indent=2));a.output.parent.mkdir(parents=True,exist_ok=True);bpy.context.preferences.filepaths.save_version=0;bpy.ops.wm.save_as_mainfile(filepath=str(a.output),compress=True);meta['outputSHA256']=sha(a.output);a.output.with_suffix('.json').write_text(json.dumps(meta,indent=2))
print('ORIGINAL_SOURCE_IMPORTED',a.output,meta['outputSHA256'])
