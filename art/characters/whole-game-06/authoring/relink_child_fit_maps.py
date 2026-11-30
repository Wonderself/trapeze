"""Read two saved Blender files, prove map triangle ownership stable, emit a NEW sidecar.
No source .blend is saved, no armature evaluated, no renderer/GPU used.
"""
import argparse,hashlib,json,sys,math
from pathlib import Path
import bpy
p=argparse.ArgumentParser();p.add_argument('--map-source-blend',required=True);p.add_argument('--child-blend',required=True);p.add_argument('--top-map',required=True);p.add_argument('--bottom-map');p.add_argument('--output-dir',required=True)
a=p.parse_args(sys.argv[sys.argv.index('--')+1:]);out=Path(a.output_dir).resolve()
if out.exists():raise RuntimeError('New immutable output directory required')
sha=lambda f:hashlib.sha256(Path(f).read_bytes()).hexdigest()
source=Path(a.map_source_blend).resolve();child=Path(a.child_blend).resolve();source_sha=sha(source);child_sha=sha(child)
def fingerprint(value):return hashlib.sha256(json.dumps(value,separators=(',',':')).encode()).hexdigest()
def capture(file):
 bpy.ops.wm.open_mainfile(filepath=str(file));baseline=json.loads(bpy.data.texts['BRIGHT_HUMAN_BASELINE.json'].as_string());result={'character':baseline['character'],'baselineBones':baseline['bones'],'renderBind':baseline.get('renderBind'),'bindArms':baseline['bindArms'],'parts':{}}
 rig=bpy.data.objects['bright.render-bind'];result['actualBoneMatrices']={b.name:[[float(x)for x in row]for row in b.matrix_local]for b in rig.data.bones}
 for part in ['chest','top','bottom']:
  obj=bpy.data.objects['bright.'+part];mesh=obj.data;mesh.update();mesh.calc_loop_triangles()
  row={'vertices':len(mesh.vertices),'triangles':[list(t.vertices)for t in mesh.loop_triangles],'triangleLoops':[list(t.loops)for t in mesh.loop_triangles],'uv':[[float(x)for x in loop.uv]for loop in mesh.uv_layers.active.data],'weights':[sorted([(obj.vertex_groups[g.group].name,float(g.weight))for g in v.groups])for v in mesh.vertices],'objectMatrix':[[float(x)for x in line]for line in obj.matrix_world]}
  row['positions']=[[float(x)for x in v.co]for v in mesh.vertices];result['parts'][part]=row
 return result
old=capture(source);new=capture(child)
if old['character']!=new['character']:raise RuntimeError('Wrong actor source lineage')
for key in ['baselineBones','renderBind','bindArms','actualBoneMatrices']:
 if old[key]!=new[key]:raise RuntimeError('Physical/bind drift in child source: '+key)
checks={}
for part in ['chest','top','bottom']:
 x=old['parts'][part];y=new['parts'][part]
 for key in ['vertices','triangles','triangleLoops','uv','weights','objectMatrix']:
  if x[key]!=y[key]:raise RuntimeError('Map lineage cannot be relabelled after '+part+'/'+key+' changed')
 checks[part]={k:fingerprint(y[k])for k in ['triangles','triangleLoops','uv','weights','objectMatrix']};checks[part]['masterVertices']=y['vertices'];checks[part]['trianglesCount']=len(y['triangles']);checks[part]['movedMasterVertices']=sum(v!=y['positions'][i]for i,v in enumerate(x['positions']))
out.mkdir(parents=True)
outputs={}
for garment,file in [('top',a.top_map),('bottom',a.bottom_map)]:
 if file is None:continue
 file=Path(file).resolve();m=json.loads(file.read_text())
 if m.get('character',new['character'])!=new['character'] or m.get('garment',garment)!=garment:raise RuntimeError('Wrong source map actor/garment')
 if m.get('sourceBlendSHA256')!=source_sha:raise RuntimeError('Original artist map must name the EXACT independently read old source .blend')
 if len(m['topFaces'])!=len(new['parts'][garment]['triangles']):raise RuntimeError('Map triangle order/count mismatch')
 if m['bodyTrianglesInBlenderOrder']!=len(new['parts']['chest']['triangles']):raise RuntimeError('Map body topology mismatch')
 for i,row in enumerate(m['topFaces']):
  if not isinstance(row['rim'],bool) or not isinstance(row['sourceBodyFace'],int) or not 0<=row['sourceBodyFace']<m['bodyTrianglesInBlenderOrder']:raise RuntimeError('Invalid source region ownership')
  if len(row['barycentric'])!=3:raise RuntimeError('Every top corner needs its source-body barycentrics')
  for w in row['barycentric']:
   if len(w)!=3 or not all(math.isfinite(x)for x in w) or abs(sum(w)-1)>1e-6:raise RuntimeError('Invalid authored barycentric source ownership')
 parent_hash=sha(file);m['sourceBlendSHA256']=child_sha;m['character']=new['character'];m['garment']=garment
 # Old diagnostic offsets belong to the old geometry and must be regenerated.
 m.pop('authoredReferenceOffset',None)
 m['childSourceMigration']={'kind':'independent-Blender-map-lineage-v1','parentMapSHA256':parent_hash,'parentMapSourceBlendSHA256':source_sha,'childSourceBlendSHA256':child_sha,'scope':'Actual master triangle/loop order, UV, weights, object matrices, bindArms and all physical bone matrices match. Vertex positions and normals are intentionally newly authored. No posed golden or source map row was recomputed.','blenderChecks':checks,'mapRowsSHA256':fingerprint(m['topFaces'])}
 target=out/(new['character']+'-'+garment+'-fit-map.json');target.write_text(json.dumps(m,separators=(',',':'))+'\n');outputs[garment]={'file':str(target),'sha256':sha(target),'sourceBlendSHA256':child_sha}
if sha(source)!=source_sha or sha(child)!=child_sha:raise RuntimeError('Source file changed during read-only lineage check')
report={'schema':1,'status':'PASS_SOURCE_MAP_OWNERSHIP_UNCHANGED_NEW_POSITION_CONTRACT_REQUIRED','character':new['character'],'mapSourceBlend':{'file':str(source),'sha256':source_sha},'childBlend':{'file':str(child),'sha256':child_sha},'bindAndPhysicalMatricesExact':True,'checks':checks,'outputs':outputs,'toolSHA256':sha(__file__),'blender':bpy.app.version_string}
(out/'lineage.json').write_text(json.dumps(report,indent=2)+'\n');print(json.dumps(report))
