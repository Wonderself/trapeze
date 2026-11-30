"""Blender 4.3+ background authoring reconstruction, never executed by the web build.
Usage: blender --background --factory-startup --python tools/build_character_masters.py
Editable casting fields remain art/characters/casting-master.json; the supplied
masters contain real UV meshes, weights, grip/acting shape keys and a render
armature. No external code/addon or service is required by this fallback route.
"""
from pathlib import Path
import bpy,json,math,subprocess,tempfile,hashlib
from mathutils import Vector,Matrix
ROOT=Path(__file__).resolve().parent.parent;TMP=Path(tempfile.gettempdir())/'trapeze-cast-master-input.json'
subprocess.run(['node',str(ROOT/'tools/export_character_master_input.mjs'),str(TMP)],check=True)
G=json.loads(TMP.read_text());WARD=json.loads((ROOT/'art/characters/native/legacy-wardrobe.json').read_text());PARAM=json.loads((ROOT/'art/characters/casting-master.json').read_text())
def point(p):return (p[0],-p[2],p[1])
def vec(a,b):return [x+y for x,y in zip(a,b)]
def mat(char,kind):
 m=bpy.data.materials.new(char+' '+kind);m.use_nodes=True;bs=m.node_tree.nodes.get('Principled BSDF');bs.inputs['Roughness'].default_value=.62
 files={'skin':char+'-face-color.webp','hair':char+'-hair.webp','top':char+'-top.webp','bottom':char+'-bottom.webp'}
 if kind in files:
  im=bpy.data.images.load(str(ROOT/'game3d/public/textures/characters'/files[kind]));tex=m.node_tree.nodes.new('ShaderNodeTexImage');tex.image=im;m.node_tree.links.new(tex.outputs['Color'],bs.inputs['Base Color'])
  if kind=='hair':m.node_tree.links.new(tex.outputs['Alpha'],bs.inputs['Alpha']);bs.inputs['Roughness'].default_value=.70
 elif kind=='sole':bs.inputs['Base Color'].default_value=(.025,.032,.041,1)
 if kind=='skin':
  surface=m.node_tree.nodes.new('ShaderNodeTexImage');surface.image=bpy.data.images.load(str(ROOT/'game3d/public/textures/characters'/f'{char}-face-surface.webp'));surface.image.colorspace_settings.name='Non-Color'
  normal=m.node_tree.nodes.new('ShaderNodeNormalMap');normal.inputs['Strength'].default_value=.30;m.node_tree.links.new(surface.outputs['Color'],normal.inputs['Color']);m.node_tree.links.new(normal.outputs['Normal'],bs.inputs['Normal']);m.node_tree.links.new(surface.outputs['Alpha'],bs.inputs['Roughness'])
 return m
bpy.context.preferences.filepaths.save_version=0
outputs=[]
for char in ['marc','claire']:
 bpy.ops.object.select_all(action='SELECT');bpy.ops.object.delete(use_global=False)
 for datablocks in [bpy.data.meshes,bpy.data.armatures,bpy.data.materials]:
  for block in list(datablocks):
   if block.users==0:datablocks.remove(block)
 data=WARD['characters'][char];names=WARD['bones'];joints={'pelvis':([0,.20,0],[0,.42,0]),'torso':([0,.42,0],[0,.96,0]),'head':([0,1.12,0],[0,1.42,0])}
 for side,suffix in [(-1,'Negative'),(1,'Positive')]:
  frames=data['bindArms'][suffix];shoulder=[side*.25,.96,0];elbow=vec(shoulder,[v*.43 for v in frames['upper'][1]]);wrist=vec(elbow,[v*.38 for v in frames['lower'][1]])
  joints.update({'shoulder'+suffix:(shoulder,elbow),'elbow'+suffix:(elbow,wrist),'wrist'+suffix:(wrist,vec(wrist,[v*.13 for v in frames['lower'][1]])),'hip'+suffix:([side*.108,.17,0],[side*.108,-.29,0]),'knee'+suffix:([side*.108,-.29,0],[side*.108,-.71,0]),'ankle'+suffix:([side*.108,-.71,0],[side*.108,-.85,.08]),'clavicle'+suffix:([side*.13,.96,0],shoulder),'forearmTwist'+suffix:(elbow,wrist)})
 arm=bpy.data.armatures.new(char+' render armature');rig=bpy.data.objects.new(char+' | proxy adapter and render bones',arm);bpy.context.collection.objects.link(rig);bpy.context.view_layer.objects.active=rig;rig.select_set(True);bpy.ops.object.mode_set(mode='EDIT')
 for name in names:
  b=arm.edit_bones.new(name);b.head=point(joints[name][0]);b.tail=point(joints[name][1])
 for name in names:
  parent='pelvis'if name in ['torso']or name.startswith('hip')else'torso'if name=='head'or name.startswith(('shoulder','clavicle'))else None
  for prefix,p in [('elbow','shoulder'),('wrist','elbow'),('knee','hip'),('ankle','knee'),('forearmTwist','elbow')]:
   if name.startswith(prefix):parent=p+name[len(prefix):]
  if parent:arm.edit_bones[name].parent=arm.edit_bones[parent]
 bpy.ops.object.mode_set(mode='OBJECT');rig.select_set(False);rig.show_in_front=True;rig['physical_proxy_unchanged']=True;rig['coordinate_conversion']='runtime(x,y,z) -> Blender(x,-z,y)'
 mats={kind:mat(char,kind)for kind in ['skin','hair','top','bottom','sole']}
 def mesh(name,source,material,transform=lambda p:p,weights=None,bone=None,morph_names=None):
  positions=[transform(source['positions'][i:i+3])for i in range(0,len(source['positions']),3)];ids=source['index'];me=bpy.data.meshes.new(name);me.from_pydata([point(p)for p in positions],[],[ids[i:i+3]for i in range(0,len(ids),3)]);me.update()
  uv=me.uv_layers.new(name='Native UV')
  for loop in me.loops:uv.data[loop.index].uv=source['uv'][loop.vertex_index*2:loop.vertex_index*2+2]
  obj=bpy.data.objects.new(name,me);bpy.context.collection.objects.link(obj);me.materials.append(mats[material])
  for face in me.polygons:face.use_smooth=True
  groups={n:obj.vertex_groups.new(name=n)for n in(names if weights else[bone])if n}
  if weights:
   for i in range(len(positions)):
    for k in range(4):
     w=source['skinWeight'][i*4+k]
     if w>0:groups[names[source['skinIndex'][i*4+k]]].add([i],w,'REPLACE')
  elif bone:
   groups[bone].add(list(range(len(positions))),1,'REPLACE')
  if weights or bone:
   mod=obj.modifiers.new('Render adapter deformation','ARMATURE');mod.object=rig;obj.parent=rig
  if source.get('morphs'):
   obj.shape_key_add(name='Basis')
   for i,values in enumerate(source['morphs']):
    key=obj.shape_key_add(name=(morph_names or[])[i]if i<len(morph_names or[])else'Corrective '+str(i))
    for v in range(len(positions)):key.data[v].co=point(transform(values[v*3:v*3+3]))
  obj['runtime_source']='Reproducible authored CC0 source, not a scanned human'
  return obj
 for part in ['top','bottom','chest']:
  obj=mesh(char+' | '+part,data[part],'skin'if part=='chest'else part,weights=True)
  sub=obj.modifiers.new('Authoring preview subdivision — not runtime','SUBSURF');sub.levels=1;sub.render_levels=2;sub.show_viewport=False
 for i,eye in enumerate(G[char]['eyes']):
  key='eye-'+str(i);material=bpy.data.materials.new(char+' '+eye['kind']);material.use_nodes=True;bs=material.node_tree.nodes.get('Principled BSDF');bs.inputs['Base Color'].default_value=(*eye['color'],1);bs.inputs['Roughness'].default_value=eye['roughness'];bs.inputs['Alpha'].default_value=eye['opacity']
  if eye['map']:
   im=eye['map'];image=bpy.data.images.new(char+' '+key,width=im['width'],height=im['height']);image.colorspace_settings.name='sRGB';image.pixels.foreach_set([v/255 for v in im['data']]);image.pack();tex=material.node_tree.nodes.new('ShaderNodeTexImage');tex.image=image;material.node_tree.links.new(tex.outputs['Color'],bs.inputs['Base Color'])
  mats[key]=material;mesh(char+' | '+eye['kind']+' '+str(i),eye['geometry'],key,bone='head')
 mesh(char+' | anatomical casting head',G[char]['head'],'skin',lambda p:[p[0]*.62,1.23+p[1]*.62,p[2]*.62],bone='head',morph_names=['Blink','Expression','Effort','Relief'])
 mesh(char+' | fitted native hair',G[char]['hair'],'hair',lambda p:[p[0]*.62,1.23+p[1]*.62,p[2]*.62],bone='head',morph_names=['Air inertia'])
 for i,suffix in enumerate(['Negative','Positive']):
  b=data['bindArms'][suffix]['lower'];origin=joints['wrist'+suffix][0]
  mesh(char+' | continuous hand '+suffix,G[char]['hands'][i],'skin',lambda p,b=b,o=origin:[o[a]+sum(b[k][a]*p[k]for k in range(3))for a in range(3)],bone='wrist'+suffix,morph_names=['Anatomical finger grip'])
  for k,foot in enumerate(G[char]['feet'][i]):mesh(char+' | shoe '+suffix+' '+str(k),foot,'sole',lambda p,o=joints['ankle'+suffix][0]:vec(o,p),bone='ankle'+suffix,morph_names=['Forefoot flex'])
 text=bpy.data.texts.new('CASTING AND REBUILD');text.write(json.dumps(PARAM[char],indent=2)+'\n\nRebuild: python tools/prepare_human_heads.py; python tools/prepare_character_hair.py; python tools/prepare_character_wardrobe.py; python tools/prepare_character_hands.py\nPhysical proxy is separate. Source assets remain CC0, exact provenance in docs/HUMAN-*.json.\n')
 bpy.context.scene.unit_settings.system='METRIC';bpy.context.scene.world.color=(.22,.22,.22)
 for image in bpy.data.images:
  if image.users and image.source=='FILE'and not image.packed_file:image.pack()
 target=ROOT/'art/characters'/char/'master.blend';target.parent.mkdir(parents=True,exist_ok=True);bpy.ops.wm.save_as_mainfile(filepath=str(target),compress=True);outputs.append({'character':char,'file':str(target.relative_to(ROOT)),'bytes':target.stat().st_size,'sha256':hashlib.sha256(target.read_bytes()).hexdigest()})
(ROOT/'art/characters/masters.json').write_text(json.dumps({'tool':'Blender '+bpy.app.version_string,'generator':'tools/build_character_masters.py','masterControls':'art/characters/casting-master.json','runtimePhysicalProxy':'unchanged','renderAdapter':{'file':'game3d/src/native-wardrobe.js','sha256':hashlib.sha256((ROOT/'game3d/src/native-wardrobe.js').read_bytes()).hexdigest(),'physicalLinks':15,'skinPaletteEntries':19,'transportFrames':6},'files':outputs},indent=2)+'\n')
