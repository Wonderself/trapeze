"""Fit the CC0 MakeHuman hair cards to Trapeze's anatomical head coordinates.

Only mesh/texture asset data is incorporated, no upstream application code.
The original asset declarations and every pinned checksum are recorded below.
"""
from pathlib import Path
from collections import defaultdict
import argparse, gzip, hashlib, json, shutil, struct, urllib.request

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('--cache', default='/tmp/trapeze-character-hair')
args = parser.parse_args()
cache = Path(args.cache); cache.mkdir(parents=True, exist_ok=True)
repo = Path(__file__).resolve().parent.parent
head_commit = 'a8bc2d54ff0ac92e78ff71431b1023eda42bf482'
asset_commit = '1435345c66da752e0e7a3b6cbae2c09bb1766c98'
declaration_commit = 'c80cd4e19a723cb0cbfa947db2f9e490efa06be8'
sources = {
    'base.obj': (f'makehumancommunity/makehuman/{head_commit}/makehuman/data/3dobjs/base.obj', '8e761e6624b8f54536409135d1636da63b32486a90d4897f84e121d144f6fb4c'),
    'male.target': (f'makehumancommunity/makehuman/{head_commit}/makehuman/data/targets/macrodetails/caucasian-male-young.target', '70e228ba7164737dae664454394536fc5935fa48d333c1a97d77e2dc6eacc5f5'),
    'female.target': (f'makehumancommunity/makehuman/{head_commit}/makehuman/data/targets/macrodetails/caucasian-female-young.target', '118379f6e8ba9266247fdb8788a20e1df40a239f97ced0b9905bcbcc74f6e820'),
    'short02.json': (f'ffunch/vrm-avatar-maker/{asset_commit}/web/assets/items/short02.json', '74576594f0e749ec9bab654e01ceb8e7ba0c9070858978ee496bf790e473aa99'),
    'short02.bin.gz': (f'ffunch/vrm-avatar-maker/{asset_commit}/web/assets/items/short02.bin.gz', '588cb1650dc37f5377ec8c2c8f0d45b6b4c812c84c4efe407ef6d487b6ba7a10'),
    'short02.webp': (f'ffunch/vrm-avatar-maker/{asset_commit}/web/assets/textures/short02.webp', '09bf24565a842e166a226946ce5f39dd25e49652e0e69cad3d8878f318997e62'),
    'ponytail01.json': (f'ffunch/vrm-avatar-maker/{asset_commit}/web/assets/items/ponytail01.json', '1de04ff4b0a888c303e6da5dab3653a9676521f36ae9bc020845ac6f80d5fa88'),
    'ponytail01.bin.gz': (f'ffunch/vrm-avatar-maker/{asset_commit}/web/assets/items/ponytail01.bin.gz', '3bd04306ed1e1977bedad688bd610fe7c8a74d71167e4467ab26e25e1c99a7df'),
    'ponytail01.webp': (f'ffunch/vrm-avatar-maker/{asset_commit}/web/assets/textures/ponytail01.webp', '40d7506d1ad369ee4d366960defb0c6e4a22069dbeda58563a266694c5264d19'),
    'official-assets.md': (f'makehumancommunity/makehuman-static-website/{declaration_commit}/content/Assets/AssetPacks/makehuman_system_assets.md', 'f33900d0cd0c101b7a18b9c14569c3df93c62e8b0d23c9ed9a1bfba388538b8c'),
    'derived-assets.md': (f'ffunch/vrm-avatar-maker/{asset_commit}/ASSETS.md', 'bfa5a2b2f318500dfadbfe69d6154a7aad22ac1c04a6fdebb72e51f628dbe18a'),
}
provenance = []
for name, (source, expected) in sources.items():
    file = cache / name
    url = 'https://raw.githubusercontent.com/' + source
    if not file.exists(): file.write_bytes(urllib.request.urlopen(url, timeout=45).read())
    if hashlib.sha256(file.read_bytes()).hexdigest() != expected:
        raise SystemExit('Source checksum mismatch: ' + name)
    provenance.append({'file':name,'url':url,'sha256':expected})

vertices, groups, head_faces = [], defaultdict(set), []
group = ''
for line in (cache/'base.obj').read_text().splitlines():
    if line.startswith('v '): vertices.append(list(map(float,line.split()[1:4])))
    elif line.startswith('g '): group = line[2:]
    elif line.startswith('f '):
        face = [int(cell.split('/')[0])-1 for cell in line.split()[1:]]
        groups[group].update(face)
        if group=='body' and all(vertices[i][1]>5.60 for i in face): head_faces.append(face)
head_ids = {i for face in head_faces for i in face if vertices[i][1]>6.6}
result = {}
for char, sex, asset in [('marc','male','short02'),('claire','female','ponytail01')]:
    values = [p[:] for p in vertices]
    for line in (cache/f'{sex}.target').read_text().splitlines():
        if not line or line.startswith('#'): continue
        cells=line.split(); i=int(cells[0])
        values[i] = [p+float(d) for p,d in zip(values[i],cells[1:4])]
    def center(name):
        ids=groups[name]
        return [sum(values[i][axis] for i in ids)/len(ids) for axis in range(3)]
    left,right=center('joint-r-eye'),center('joint-l-eye')
    eye_y=(left[1]+right[1])*.5; eye_z=(left[2]+right[2])*.5
    sx=.18/max(abs(values[i][0]) for i in head_ids)
    sy=(.262-.035)/(max(values[i][1] for i in head_ids)-eye_y)
    def point(p):
        return [round(p[0]*sx,6),round((p[1]-eye_y)*sy+.035,6),round((p[2]-eye_z)*.18+.110,6)]
    meta=json.loads((cache/f'{asset}.json').read_text())
    binary=gzip.decompress((cache/f'{asset}.bin.gz').read_bytes())
    fields={name:struct.unpack_from('<'+str(count)+kind,binary,offset) for name,(offset,count,kind) in meta['layout'].items()}
    scale=[abs(values[a][axis]-values[b][axis])/distance for axis,(a,b,distance) in enumerate(meta['scale'][key] for key in ['x','y','z'])]
    fitted=[]
    for i in range(meta['vertexCount']):
        refs=fields['refs'][i*3:i*3+3]; weights=fields['weights'][i*3:i*3+3]
        offset=fields['offsets'][i*3:i*3+3]
        fitted.append(point([sum(values[ref][axis]*weight for ref,weight in zip(refs,weights))+offset[axis]*scale[axis] for axis in range(3)]))
    positions=[n for source in fields['source'] for n in fitted[source]]
    result[char]={'asset':asset,'positions':positions,'uv':[round(v,6) for v in fields['uv']],'index':fields['indices']}
    target=repo/'game3d/public/textures/characters'/f'{char}-hair.webp'
    target.parent.mkdir(parents=True,exist_ok=True);shutil.copyfile(cache/f'{asset}.webp',target)
    print(json.dumps({'character':char,'asset':asset,'vertices':len(positions)//3,'triangles':len(fields['indices'])//3,'bounds':[[min(positions[a::3]),max(positions[a::3])] for a in range(3)]}))
output=repo/'game3d/src/data/human-hair.json'
output.write_text(json.dumps(result,separators=(',',':'))+'\n')
(repo/'docs/HUMAN-HAIR-SOURCES.json').write_text(json.dumps({'license':'CC0-1.0','assets':provenance},indent=2)+'\n')
print(json.dumps({'output':str(output),'bytes':output.stat().st_size}))
