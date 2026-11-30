from pathlib import Path
from collections import defaultdict
import json, hashlib, urllib.request, argparse
from character_cast_master import head_point as cast_head, MASTER

parser = argparse.ArgumentParser(description='Rebuild the two CC0 anatomical head meshes used by Trapeze Stars.')
parser.add_argument('--cache', default='/tmp/trapeze-makehuman-assets')
args = parser.parse_args()
root = Path(args.cache); root.mkdir(parents=True, exist_ok=True)
repo = Path(__file__).resolve().parent.parent
commit = 'a8bc2d54ff0ac92e78ff71431b1023eda42bf482'
assets = {
    'base.obj': ('makehuman/data/3dobjs/base.obj', '8e761e6624b8f54536409135d1636da63b32486a90d4897f84e121d144f6fb4c'),
    'caucasian-male-young.target': ('makehuman/data/targets/macrodetails/caucasian-male-young.target', '70e228ba7164737dae664454394536fc5935fa48d333c1a97d77e2dc6eacc5f5'),
    'caucasian-female-young.target': ('makehuman/data/targets/macrodetails/caucasian-female-young.target', '118379f6e8ba9266247fdb8788a20e1df40a239f97ced0b9905bcbcc74f6e820'),
}
for name, (source, expected) in assets.items():
    local = root/name
    if not local.exists():
        url = f'https://raw.githubusercontent.com/makehumancommunity/makehuman/{commit}/{source}'
        local.write_bytes(urllib.request.urlopen(url, timeout=40).read())
    actual = hashlib.sha256(local.read_bytes()).hexdigest()
    if actual != expected: raise SystemExit(f'Asset checksum mismatch: {name}')
mesh_output = repo/'game3d/src/data/human-heads.json'
mesh_output.parent.mkdir(parents=True, exist_ok=True)
lines = (root/'base.obj').read_text().splitlines()
vertices, uvs, faces, groups = [], [], [], defaultdict(set)
group = ''
for line in lines:
    if line.startswith('v '): vertices.append(tuple(map(float,line.split()[1:4])))
    elif line.startswith('vt '): uvs.append(tuple(map(float,line.split()[1:3])))
    elif line.startswith('g '): group = line[2:]
    elif line.startswith('f '):
        face = [tuple(int(c)-1 for c in part.split('/')[:2]) for part in line.split()[1:]]
        groups[group].update(i for i,t in face)
        if group == 'body' and all(vertices[i][1] > 5.60 for i,t in face): faces.append(face)

body_head_ids = {i for face in faces for i,t in face if vertices[i][1] > 6.6}
lookup, vertex_ids, texcoords, indices = {}, [], [], []
for face in faces:
    output = []
    for vi,ti in face:
        key = (vi,ti)
        if key not in lookup:
            lookup[key] = len(vertex_ids); vertex_ids.append(vi)
            texcoords.extend(round(n,6) for n in uvs[ti])
        output.append(lookup[key])
    for j in range(1,len(output)-1): indices.extend([output[0],output[j],output[j+1]])

result = {'uv':texcoords,'index':indices,'heads':{}}
for char,sex in [('marc','male'),('claire','female')]:
    values = [list(p) for p in vertices]
    target = root/f'caucasian-{sex}-young.target'
    for line in target.read_text().splitlines():
        if not line or line.startswith('#'): continue
        cells = line.split(); index = int(cells[0]); delta = map(float,cells[1:4])
        values[index] = [a+b for a,b in zip(values[index],delta)]
    def center(name):
        ids=groups[name];return [sum(values[i][a]for i in ids)/len(ids) for a in range(3)]
    left, right = center('joint-r-eye'), center('joint-l-eye')
    eye_y = (left[1]+right[1])*.5; eye_z = (left[2]+right[2])*.5
    top = max(values[i][1] for i in body_head_ids)
    sx = .18/max(abs(values[i][0]) for i in body_head_ids)
    sy = (.262-.035)/(top-eye_y)
    sz = .18
    def point(p): return [round(p[0]*sx,6),round((p[1]-eye_y)*sy+.035,6),round((p[2]-eye_z)*sz+.110,6)]
    eyes=[point(left),point(right)]
    base_points=[point(values[i])for i in vertex_ids]
    positions = [n for p in base_points for n in cast_head(p,char,eyes)]
    points=[positions[i:i+3]for i in range(0,len(positions),3)]
    def surface(x,y,source_points=None):
        closest=[]
        for j in range(0,len(indices),3):
            a,b,c=((source_points if source_points is not None else points)[indices[j+k]]for k in range(3))
            det=(b[1]-c[1])*(a[0]-c[0])+(c[0]-b[0])*(a[1]-c[1])
            if abs(det)<1e-10:continue
            u=((b[1]-c[1])*(x-c[0])+(c[0]-b[0])*(y-c[1]))/det
            v=((c[1]-a[1])*(x-c[0])+(a[0]-c[0])*(y-c[1]))/det
            w=1-u-v
            if min(u,v,w)>=-.00001:closest.append(u*a[2]+v*b[2]+w*c[2])
        return [x,y,max(closest)if closest else .12]
    lc,rc=cast_head(point(left),char),cast_head(point(right),char)
    mouth_y=-.126 if char=='marc' else -.106
    nose_candidates=[p for p in points if abs(p[0])<.025 and -.08<p[1]<.025]
    nose=max(nose_candidates,key=lambda p:p[2])
    landmarks={'leftEyeCenter':lc,'rightEyeCenter':rc,
        'leftEyeSocket':surface(lc[0],lc[1]),'rightEyeSocket':surface(rc[0],rc[1]),
        'leftBrow':surface(lc[0],lc[1]+.039),'rightBrow':surface(rc[0],rc[1]+.039),
        'mouth':cast_head(surface(0,mouth_y,base_points),char,eyes),'noseTip':nose,
        'leftCheek':surface(-.10,mouth_y+.035),'rightCheek':surface(.10,mouth_y+.035),
        'chin':cast_head(surface(0,mouth_y-.068,base_points),char,eyes)}
    result['heads'][char]={'positions':positions,'landmarks':landmarks,'neckRadius':MASTER[char]['neckRadius']}
mesh_output.write_text(json.dumps(result,separators=(',',':')))
print(json.dumps({'vertices':len(vertex_ids),'triangles':len(indices)//3,'bytes':mesh_output.stat().st_size,'heads':{k:v['landmarks']for k,v in result['heads'].items()}},indent=2))
