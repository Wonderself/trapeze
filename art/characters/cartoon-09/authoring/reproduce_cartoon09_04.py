"""Reproduce the authored geometry offline from preserved Source08 inputs.
Blender file bytes may differ with saved path/session metadata; compare exported
attributes, topology, UV, weights and absolute keys, not a forged master hash.
No canonical writes. Use a fresh external output directory.
"""
from pathlib import Path
import argparse,subprocess,json,hashlib
p=argparse.ArgumentParser();p.add_argument('--input-dir',type=Path,required=True);p.add_argument('--operators',type=Path,required=True);p.add_argument('--output-dir',type=Path,required=True);a=p.parse_args();assert not a.output_dir.exists();a.output_dir.mkdir(parents=True)
commands=[]
def run(src,op,out,extra=[]):
 out.parent.mkdir(parents=True,exist_ok=True);cmd=['blender','--background','--threads','1',str(src),'--python-exit-code','1','--python',str(a.operators/op),'--','--output',str(out),'--report',str(out.parent/'authoring-report.json'),*map(str,extra)];commands.append(cmd);r=subprocess.run(cmd,capture_output=True,text=True);(out.parent/'reproduction.log').write_text(r.stdout+r.stderr);assert r.returncode==0,(op,r.stderr[-1000:]);return out
for actor in ['marc','claire']:
 base=a.input_dir/actor/'source.blend';assert base.is_file()
 cast=run(base,'author_face_fast_ap00_09.py'if actor=='marc'else'author_face_fast_09.py',a.output_dir/actor/'01-cast/source.blend')
 face=run(cast,'prepare_perioral_fairing_09.py',a.output_dir/actor/'02-face/source.blend',['--iterations',60,'--step',.2,'--max-displacement',.010])
 neck=run(face,'author_compact_neck_09_04.py',a.output_dir/actor/'03-neck/source.blend')
 collar=run(neck,'author_body_overlay_09.py',a.output_dir/actor/'04-collar/source.blend',['--rise',.024 if actor=='marc'else.020,'--top-map',a.input_dir/actor/'top-fit-map.json','--map-source-blend',base])
 final=run(collar,'author_broad_jaw_fairing_04.py',a.output_dir/actor/'05-finish/source.blend',['--iterations',80,'--step',.2,'--max-displacement',.025])
(a.output_dir/'commands.json').write_text(json.dumps({'schema':1,'claim':'Authored geometry reproduction; no byte-identical saved-file or art acceptance claim','commands':commands},indent=2)+'\n')
