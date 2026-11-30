"""Derive continuous anatomical hands and a grip corrective from pinned CC0 hm08.
No rig/controller or mass changes. The open/closed meshes use identical native
indices, with a small 15-link finger FK sculpt baked into one runtime morph.
"""
from pathlib import Path
from collections import defaultdict
import json,gzip,struct,hashlib,math
import numpy as np
ROOT=Path(__file__).resolve().parent.parent;CACHE=Path('/tmp/trapeze-character-wardrobe')
manifest=json.loads((ROOT/'docs/HUMAN-WARDROBE-SOURCES.json').read_text())
for file in ['base.obj','skin.bin.gz','rig.json']:
 item=next(v for v in manifest['sources']if v['file']==file)
 if hashlib.sha256((CACHE/file).read_bytes()).hexdigest()!=item['sha256']:raise SystemExit('Source mismatch: '+file)
vertices=[];uv=[];faces=[];groups=defaultdict(set);group=''
for l in (CACHE/'base.obj').read_text().splitlines():
 if l.startswith('v '):vertices.append(list(map(float,l.split()[1:4])))
 elif l.startswith('vt '):uv.append(list(map(float,l.split()[1:3])))
 elif l.startswith('g '):group=l[2:]
 elif l.startswith('f '):
  face=[tuple(int(v)-1 for v in cell.split('/')[:2])for cell in l.split()[1:]];groups[group].update(v[0]for v in face)
  if group=='body':
   for k in range(1,len(face)-1):faces.append([face[0],face[k],face[k+1]])
V=np.array(vertices);rig=json.loads((CACHE/'rig.json').read_text());binary=gzip.decompress((CACHE/'skin.bin.gz').read_bytes())
def field(n):
 offset,count,kind=rig['layout'][n];return np.array(struct.unpack_from('<'+str(count)+kind,binary,offset)).reshape(-1,4)
J,W=field('joints'),field('weights');bones=rig['bones'];names=[b['name']for b in bones]
def endpoint(e):return V[list(groups[e['cube']])].mean(0)if'cube'in e else V[e['mean']].mean(0)
def unit(v):return v/max(np.linalg.norm(v),1e-12)
def rotate(pivot,axis,angle):
 axis=unit(axis);x,y,z=axis;c=math.cos(angle);s=math.sin(angle);C=1-c
 r=np.array([[c+x*x*C,x*y*C-z*s,x*z*C+y*s],[y*x*C+z*s,c+y*y*C,y*z*C-x*s],[z*x*C-y*s,z*y*C+x*s,c+z*z*C]])
 m=np.eye(4);m[:3,:3]=r;m[:3,3]=pivot-r@pivot;return m
out={'schema':1,'asset':'MakeHuman CC0 hm08 continuous native hand topology','characters':{}}
for side,suffix in [(-1,'r'),(1,'l')]:
 wrist=endpoint(bones[names.index('hand_'+suffix)]['head']);middle=endpoint(bones[names.index('middle_01_'+suffix)]['head'])
 Y=unit(middle-wrist);index=endpoint(bones[names.index('index_01_'+suffix)]['head']);pinky=endpoint(bones[names.index('pinky_01_'+suffix)]['head']);X=(pinky-index)*side;X=unit(X-Y*np.dot(X,Y));Z=np.cross(X,Y);basis=np.array([X,Y,Z])
 projected=(V-wrist)@basis.T
 own={i for i,n in enumerate(names)if n.endswith('_'+suffix)and n.startswith(('hand_','index_','middle_','ring_','pinky_','thumb_'))}
 hand_weight=np.array([sum(w for j,w in zip(js,ws)if j in own)for js,ws in zip(J,W)])
 candidates=[face for face in faces if all(hand_weight[i]>.18 and projected[i,1]>-.10 for i,t in face)]
 ids={i for f in candidates for i,t in f};height=max(projected[i,1]for i in ids);scale=.158/height
 P=projected*scale;P[:,1]-=.048
 FK={i:np.eye(4)for i in range(len(bones))}
 for i,b in enumerate(bones):
  if i not in own or b['name'].startswith('hand_'):continue
  name=b['name'];pivot=(endpoint(b['head'])-wrist)@basis.T*scale;pivot[1]-=.048
  tail=(endpoint(b['tail'])-wrist)@basis.T*scale;tail[1]-=.048
  chain=int(name.split('_')[1]);digit=name.split('_')[0];angle=([.83,1.20,.87]if digit!='thumb'else[.32,.72,.68])[chain-1]
  axis=unit(np.cross(unit(tail-pivot),[0,0,1]));local=rotate(pivot,axis,angle)
  if digit=='thumb'and chain==1:local=rotate(pivot,np.array([0,1,0]),side*.40)@local
  FK[i]=FK[b['parent']]@local
 closed=np.zeros_like(P)
 for i in ids:
  p=np.append(P[i],1);total=sum(W[i]);closed[i]=sum((FK[int(j)]@p)[:3]*w for j,w in zip(J[i],W[i]))/max(total,1e-8)
 positions=[];closed_positions=[];coords=[];indices=[];lookup={};native=[]
 for face in candidates:
  for i,t in face:
   if(i,t)not in lookup:lookup[i,t]=len(native);native.append(i);positions.extend(P[i]);closed_positions.extend(closed[i]);coords.extend(uv[t])
   indices.append(lookup[i,t])
 # Small dorsal keratin patches are part of the same native distal surface,
 # rather than floating capsules built with a different finger trajectory.
 nail_indices=[]
 for k in range(0,len(indices),3):
  tri=indices[k:k+3];p=np.array([P[native[i]]for i in tri]);normal=unit(np.cross(p[1]-p[0],p[2]-p[0]));is_distal=True
  for render_id in tri:
   i=native[render_id];is_distal &= sum(w for j,w in zip(J[i],W[i])if names[int(j)].endswith('_03_'+suffix))>.60
  if is_distal and normal[2]<-.45:
   center=p.mean(0);dominant=max(own,key=lambda j:sum(W[native[r],k]for r in tri for k in range(4)if J[native[r],k]==j))
   b=bones[dominant];a=(endpoint(b['head'])-wrist)@basis.T*scale;a[1]-=.048
   end=(endpoint(b['tail'])-wrist)@basis.T*scale;end[1]-=.048;along=unit(end-a);offset=center-a;t=np.dot(offset,along)/max(np.linalg.norm(end-a),1e-9)
   across=unit(np.cross(along,[0,0,1]))
   if .18<t<.88 and abs(np.dot(offset,across))<.0045:nail_indices.extend(tri)
 out['characters']['positive'if side>0 else'negative']={'positions':[round(float(v),7)for v in positions],'closed':[round(float(v),7)for v in closed_positions],'uv':[round(float(v),6)for v in coords],'index':indices,'nailIndex':nail_indices}
 print(side,{'vertices':len(native),'triangles':len(indices)//3,'nailTriangles':len(nail_indices)//3,'bounds':[[round(min(positions[a::3]),4),round(max(positions[a::3]),4)]for a in range(3)]})
path=ROOT/'game3d/src/data/human-hands.json';path.write_text(json.dumps(out,separators=(',',':'))+'\n')
(ROOT/'docs/HUMAN-HANDS-SOURCES.json').write_text(json.dumps({'license':'CC0-1.0','sources':[v for v in manifest['sources']if v['file']in['base.obj','skin.bin.gz','rig.json']],'generator':'tools/prepare_character_hands.py','outputSHA256':hashlib.sha256(path.read_bytes()).hexdigest()},indent=2)+'\n')
