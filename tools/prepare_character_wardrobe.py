"""Fit pinned CC0 MakeHuman clothes to the existing Trapeze skeleton.

This only retargets asset surfaces. Joint locations, segment lengths and the
runtime mass model are unchanged. No upstream application code is imported.
"""
from pathlib import Path
from collections import defaultdict
import argparse, gzip, hashlib, json, math, struct, urllib.request

parser=argparse.ArgumentParser(description=__doc__)
parser.add_argument('--cache',default='/tmp/trapeze-character-wardrobe')
args=parser.parse_args();cache=Path(args.cache);cache.mkdir(parents=True,exist_ok=True)
repo=Path(__file__).resolve().parent.parent
asset_sha='1435345c66da752e0e7a3b6cbae2c09bb1766c98'
head_sha='a8bc2d54ff0ac92e78ff71431b1023eda42bf482'
asset_root=f'https://raw.githubusercontent.com/ffunch/vrm-avatar-maker/{asset_sha}/'
head_root=f'https://raw.githubusercontent.com/makehumancommunity/makehuman/{head_sha}/makehuman/data/'
provenance=[]
manifest=repo/'docs/HUMAN-WARDROBE-SOURCES.json'
expected={item['url']:item['sha256']for item in json.loads(manifest.read_text()).get('sources',[])}if manifest.exists()else{}
def fetch(name,url):
    file=cache/name
    if not file.exists():file.write_bytes(urllib.request.urlopen(url,timeout=45).read())
    data=file.read_bytes();digest=hashlib.sha256(data).hexdigest()
    if url in expected and digest!=expected[url]:raise SystemExit('Pinned source checksum mismatch: '+name)
    provenance.append({'file':name,'url':url,'sha256':digest});return data
def add(a,b):return [x+y for x,y in zip(a,b)]
def sub(a,b):return [x-y for x,y in zip(a,b)]
def mul(a,s):return [x*s for x in a]
def dot(a,b):return sum(x*y for x,y in zip(a,b))
def length(a):return math.sqrt(dot(a,a))
def unit(a):return mul(a,1/max(1e-12,length(a)))
def cross(a,b):return [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]
def mix(a,b,t):return [x+(y-x)*t for x,y in zip(a,b)]
def smooth(a,b,x):
    t=max(0,min(1,(x-a)/(b-a)));return t*t*(3-2*t)
def interpolate(points,x):
    k=0
    while k<len(points)-2 and x>points[k+1][0]:k+=1
    a,b=points[k:k+2];return a[1]+(b[1]-a[1])*(x-a[0])/(b[0]-a[0])

raw=fetch('base.obj',head_root+'3dobjs/base.obj').decode();base=[];uv=[];faces=[];head_face_flags=[];native_head_ids=set();groups=defaultdict(set);group=''
for line in raw.splitlines():
    if line.startswith('v '):base.append(list(map(float,line.split()[1:4])))
    elif line.startswith('vt '):uv.append(list(map(float,line.split()[1:3])))
    elif line.startswith('g '):group=line[2:]
    elif line.startswith('f '):
        face=[tuple(int(n)-1 for n in cell.split('/')[:2])for cell in line.split()[1:]];groups[group].update(v[0]for v in face)
        if group=='body':
            is_head=all(base[i][1]>5.60 for i,_ in face)
            if is_head:native_head_ids.update(i for i,_ in face)
            for i in range(1,len(face)-1):faces.append([face[0],face[i],face[i+1]]);head_face_flags.append(is_head)
rig=json.loads(fetch('rig.json',asset_root+'web/assets/rig.json'))
skin=gzip.decompress(fetch('skin.bin.gz',asset_root+'web/assets/skin.bin.gz'))
def field(data,layout,name):
    offset,count,kind=layout[name];return struct.unpack_from('<'+str(count)+kind,data,offset)
skin_joints=field(skin,rig['layout'],'joints');skin_weights=field(skin,rig['layout'],'weights')
bone_names=[b['name']for b in rig['bones']]
targets=['pelvis','torso','head','shoulderNegative','elbowNegative','wristNegative','shoulderPositive','elbowPositive','wristPositive','hipNegative','kneeNegative','ankleNegative','hipPositive','kneePositive','anklePositive']
target_index={n:i for i,n in enumerate(targets)}
def target_bone(name):
    side='Positive'if name.endswith('_l')else'Negative'
    if name.startswith('upperarm_'):return 'shoulder'+side
    if name.startswith('lowerarm_'):return 'elbow'+side
    if name.startswith(('hand_','thumb_','index_','middle_','ring_','pinky_')):return 'wrist'+side
    if name.startswith('thigh_'):return 'hip'+side
    if name.startswith('calf_'):return 'knee'+side
    if name.startswith(('foot_','ball_')):return 'ankle'+side
    if name in ['head','neck_01','eye_l','eye_r']:return 'head'
    return 'pelvis'if name in ['Root','pelvis','spine_01']else'torso'
fetch('ASSETS.md',asset_root+'ASSETS.md')
assets={}
for name in ['namuhekam_male_polo_shirt','toigo_basic_tucked_t-shirt','male_casualsuit04','female_sportsuit01']:
    meta=json.loads(fetch(name+'.json',asset_root+'web/assets/items/'+name+'.json'))
    data=gzip.decompress(fetch(name+'.bin.gz',asset_root+'web/assets/items/'+name+'.bin.gz'))
    arrays={n:field(data,meta['layout'],n)for n in meta['layout']};assets[name]=(meta,arrays)
    image=fetch(meta['texture'],asset_root+'web/assets/textures/'+meta['texture'])
    key={'namuhekam_male_polo_shirt':'marc-top','toigo_basic_tucked_t-shirt':'claire-top','male_casualsuit04':'marc-bottom','female_sportsuit01':'claire-bottom'}[name]
    from PIL import Image
    Image.open(cache/meta['texture']).convert('RGB').resize((1024,1024),Image.Resampling.LANCZOS).save(repo/'game3d/public/textures/characters'/f'{key}.webp',quality=94,method=6)

result={'schema':1,'bones':targets,'characters':{}}
for character,sex in [('marc','male'),('claire','female')]:
    values=[p[:]for p in base]
    target=fetch(sex+'.target',head_root+f'targets/macrodetails/caucasian-{sex}-young.target').decode()
    for line in target.splitlines():
        if line and not line.startswith('#'):
            cells=line.split();i=int(cells[0]);values[i]=add(values[i],list(map(float,cells[1:4])))
    def center(name):
        ids=groups[name];return [sum(values[i][a]for i in ids)/len(ids)for a in range(3)]
    def endpoint(spec):return center(spec['cube'])if'cube'in spec else [sum(values[i][a]for i in spec['mean'])/len(spec['mean'])for a in range(3)]
    source_bones={b['name']:(endpoint(b['head']),endpoint(b['tail']))for b in rig['bones']}
    hip=center('joint-l-upper-leg');shoulder=center('joint-l-shoulder');pelvis=center('joint-pelvis');neck=center('joint-neck')
    eye_y=(center('joint-l-eye')[1]+center('joint-r-eye')[1])*.5;eye_z=(center('joint-l-eye')[2]+center('joint-r-eye')[2])*.5
    head_ids={v for v in native_head_ids if base[v][1]>6.6}
    head_sx=.18/max(abs(values[i][0])for i in head_ids);head_sy=(.262-.035)/(max(values[i][1]for i in head_ids)-eye_y)
    def head_point(p):
        raw=[round(p[0]*head_sx,6),round((p[1]-eye_y)*head_sy+.035,6),round((p[2]-eye_z)*.18+.110,6)]
        if raw[1]<-.205:
            b=smooth(.205,.300,-raw[1]);angle=math.atan2(raw[0],raw[2]+.065)
            raw[0]+=(math.sin(angle)*(.080/.62)-raw[0])*b;raw[2]+=(math.cos(angle)*(.064/.62)-(.003/.62)-raw[2])*b
        return [raw[0]*.62,1.23+raw[1]*.62,raw[2]*.62]
    def torso_point(p,skin=True):
        t=smooth(hip[1],shoulder[1],p[1]);sx=(.108/hip[0])*(1-t)+(.25/shoulder[0])*t
        y=interpolate([[hip[1],.17],[pelvis[1],.20],[center('joint-spine-3')[1],.42],[shoulder[1],.96],[neck[1],1.07]],p[1])
        z_axis=pelvis[2]+(shoulder[2]-pelvis[2])*t
        q=[p[0]*sx,y,(p[2]-z_axis)*.14]
        return mix(q,head_point(p),smooth(neck[1]-.65,neck[1]-.20,p[1]))if skin else q
    canonical={'hipPositive':[.108,.17,0],'kneePositive':[.108,-.29,0],'anklePositive':[.108,-.71,0]}
    canonical.update({k.replace('Positive','Negative'):[-p[0],p[1],p[2]]for k,p in list(canonical.items())})
    bind_arms={}
    def frame(name):
        a,b=source_bones[name];axis=unit(sub(b,a));front=unit(sub([0,0,1],mul(axis,axis[2])));return [unit(cross(axis,front)),axis,front]
    for suffix,native,sign in [('Positive','l',1),('Negative','r',-1)]:
        upper=frame('upperarm_'+native);lower=frame('lowerarm_'+native)
        canonical['shoulder'+suffix]=[sign*.25,.96,0]
        canonical['elbow'+suffix]=add(canonical['shoulder'+suffix],mul(upper[1],.43))
        canonical['wrist'+suffix]=add(canonical['elbow'+suffix],mul(lower[1],.38))
        bind_arms[suffix]={'upper':upper,'lower':lower}
    bone_length={'shoulder':.43,'elbow':.38,'wrist':.12,'hip':.46,'knee':.42,'ankle':.16}
    def mapped_point(p,name,clothing=False):
        mapped=target_bone(name)
        if mapped in ['pelvis','torso']:return torso_point(p,not clothing)
        if mapped=='head':return torso_point(p,False)if clothing else head_point(p)
        if not clothing and mapped.startswith('wrist'):
            # The surface ends beneath the existing wrist straps, before the
            # separately articulated hand. Match the forearm frame at that cut.
            suffix='Positive'if name.endswith('_l')else'Negative';name='lowerarm_'+('l'if suffix=='Positive'else'r');mapped='elbow'+suffix
        start,end=source_bones[name];direction=unit(sub(end,start));front=unit(sub([0,0,1],mul(direction,direction[2])));across=unit(cross(direction,front));offset=sub(p,start)
        part=next(n for n in bone_length if mapped.startswith(n));sign=-1 if part in ['hip','knee','ankle']else 1
        ratio=bone_length[part]/max(.01,length(sub(end,start)));width=.14 if part in ['shoulder','elbow','wrist']else .115
        if part in ['shoulder','elbow','wrist']:
            # Keep the source A-pose for the bind. Baking the cloth into raised
            # arms, then binding that already blended surface, folds the sleeve
            # a second time when the real rig lowers its arms.
            return add(canonical[mapped],add(add(mul(across,dot(offset,across)*width),mul(direction,dot(offset,direction)*ratio)),mul(front,dot(offset,front)*width)))
        return add(canonical[mapped],[dot(offset,across)*width*sign,dot(offset,direction)*ratio*sign,dot(offset,front)*width])
    def source_weights(vertex):return [(bone_names[skin_joints[vertex*4+i]],skin_weights[vertex*4+i])for i in range(4)if skin_weights[vertex*4+i]>1e-7]
    def fitted(p,weights,clothing=False):
        # Proxy interpolation coefficients may be negative (a point outside a
        # source triangle). They fit positions, but are not valid skin weights.
        weights={name:max(0,w)for name,w in weights.items()if w>0}
        total=sum(weights.values())or 1;point=[0,0,0];mapped=defaultdict(float)
        for name,w in sorted(weights.items()):
            point=add(point,mul(mapped_point(p,name,clothing),w/total));bone=target_bone(name)
            if clothing and bone=='head':bone='torso'
            mapped[target_index[bone]]+=w/total
        influences=sorted(mapped.items(),key=lambda x:(-x[1],x[0]))[:4];norm=sum(w for _,w in influences)
        return point,[i for i,_ in influences]+[0]*(4-len(influences)),[w/norm for _,w in influences]+[0]*(4-len(influences))
    parts={};pants_waist=None;native_bottom=None
    for part,asset in [('top','namuhekam_male_polo_shirt'if character=='marc'else'toigo_basic_tucked_t-shirt'),('bottom','male_casualsuit04'if character=='marc'else'female_sportsuit01')]:
        meta,arrays=assets[asset];scale=[abs(values[a][axis]-values[b][axis])/distance for axis,(a,b,distance)in enumerate(meta['scale'][k]for k in ['x','y','z'])]
        fitted_source=[];raw_source=[];joints=[];weights=[]
        for i in range(meta['vertexCount']):
            refs=arrays['refs'][i*3:i*3+3];proxy=arrays['weights'][i*3:i*3+3];offset=arrays['offsets'][i*3:i*3+3]
            p=[sum(values[ref][a]*w for ref,w in zip(refs,proxy))+offset[a]*scale[a]for a in range(3)];raw_source.append(p);w=defaultdict(float)
            for ref,mult in zip(refs,proxy):
                for name,weight in source_weights(ref):w[name]+=weight*mult
            q,j,sw=fitted(p,w,True);fitted_source.append(q);joints.append(j);weights.append(sw)
        if part=='top':
            low=min(p[1]for p in fitted_source);hem=.20 if character=='marc'else .285
            for p in fitted_source:p[1]+=(hem-low)*(1-smooth(low,.64,p[1]))
        positions=[];uvs=[];joint_ids=[];skin_values=[];indices=[];lookup={}
        pants_vertices=set();button_vertices=set();buttons=[]
        if part=='bottom'or asset=='namuhekam_male_polo_shirt':
            neighbors=defaultdict(set)
            for f in range(0,len(arrays['indices']),3):
                ids=[arrays['source'][j]for j in arrays['indices'][f:f+3]]
                for a in ids:neighbors[a].update(ids)
            pending=set(neighbors)
            while pending:
                component=set();stack=[pending.pop()]
                while stack:
                    i=stack.pop();component.add(i)
                    for j in neighbors[i]:
                        if j in pending:pending.remove(j);stack.append(j)
                low=min(raw_source[i][1]for i in component);high=max(raw_source[i][1]for i in component)
                if part=='bottom'and(low<-.5 or high<pelvis[1]+.45):pants_vertices.update(component)
                if asset=='namuhekam_male_polo_shirt'and len(component)==8:
                    button_vertices.update(component);buttons.append([sum(fitted_source[i][a]for i in component)/len(component)for a in range(3)])
        if part=='bottom':
            native_bottom=asset;pants_waist=max(raw_source[i][1]for i in pants_vertices)
        for f in range(0,len(arrays['indices']),3):
            triangle=arrays['indices'][f:f+3];source_ids=[arrays['source'][i]for i in triangle]
            if part=='bottom'and not all(i in pants_vertices for i in source_ids):continue
            if button_vertices and all(i in button_vertices for i in source_ids):continue
            for render_id,source_id in zip(triangle,source_ids):
                if render_id not in lookup:
                    lookup[render_id]=len(positions)//3;positions.extend(round(v,6)for v in fitted_source[source_id]);uvs.extend(round(v,6)for v in arrays['uv'][render_id*2:render_id*2+2]);joint_ids.extend(joints[source_id]);skin_values.extend(round(v,7)for v in weights[source_id])
                indices.append(lookup[render_id])
        parts[part]={'asset':asset,'positions':positions,'uv':uvs,'index':indices,'skinIndex':joint_ids,'skinWeight':skin_values}
        if buttons:parts['buttons']=[[round(v,6)for v in p]for p in buttons]
    # One native upper-body skin continues from the neck through deltoids and
    # both arms. It is the complement of the ACTUAL head extraction, including
    # the old non-planar source boundary, rather than an assumed circular ring.
    positions=[];uvs=[];joint_ids=[];skin_values=[];indices=[];visible_indices=[];lookup={};covered_faces=0
    native_top='namuhekam_male_polo_shirt'if character=='marc'else'toigo_basic_tucked_t-shirt'
    covered_skin=set(assets[native_top][1]['delete'])
    # The trousers are extracted from full outfits. Their author's body mask
    # also hides the original top, so only use its part BELOW this real waist.
    pants_covered_skin={i for i in assets[native_bottom][1]['delete']if values[i][1]<=pants_waist}
    canonical_cut=1.23-.34*.62
    def skin_vertex(i,t):
        q,j,sw=fitted(values[i],dict(source_weights(i)))
        if i in native_head_ids:q=head_point(values[i]);j=[target_index['head'],0,0,0];sw=[1,0,0,0]
        return {'p':values[i],'q':q,'uv':uv[t],'w':{bone:value for bone,value in zip(j,sw)if value>0}}
    def skin_cross(a,b,da,db):
        t=da/(da-db);names=sorted(set(a['w'])|set(b['w']))
        return {'p':mix(a['p'],b['p'],t),'q':mix(a['q'],b['q'],t),'uv':mix(a['uv'],b['uv'],t),'w':{n:a['w'].get(n,0)+(b['w'].get(n,0)-a['w'].get(n,0))*t for n in names}}
    def skin_clip(polygon,distance):
        result=[]
        for k,b in enumerate(polygon):
            a=polygon[(k-1)%len(polygon)];da,db=distance(a),distance(b)
            if(da>=0)!=(db>=0):result.append(skin_cross(a,b,da,db))
            if db>=0:result.append(b)
        return result
    def skin_add(v):
        key=tuple(round(x,7)for x in v['q']+v['uv'])
        if key not in lookup:
            inf=sorted(v['w'].items(),key=lambda v:(-v[1],v[0]))[:4];norm=sum(value for _,value in inf)
            j=[bone for bone,_ in inf]+[0]*(4-len(inf));sw=[value/norm for _,value in inf]+[0]*(4-len(inf))
            lookup[key]=len(positions)//3;positions.extend(round(x,6)for x in v['q']);uvs.extend(round(x,6)for x in v['uv']);joint_ids.extend(j);skin_values.extend(round(x,7)for x in sw)
        return lookup[key]
    for face,is_head in zip(faces,head_face_flags):
        # Respect the garment author's real body-occlusion mask, rather than
        # shrinking anatomy or inflating the cloth. Requiring all three source
        # vertices preserves the skin margin at open cuffs and necklines.
        if not is_head and not any(i in native_head_ids for i,_ in face)and(all(i in covered_skin for i,_ in face)or all(i in pants_covered_skin for i,_ in face)):
            covered_faces+=1;continue
        polygon=[skin_vertex(i,t)for i,t in face]
        polygon=skin_clip(polygon,lambda v:v['p'][1]-(hip[1]-.30))
        if is_head:polygon=skin_clip(polygon,lambda v:canonical_cut-v['q'][1])
        for suffix,sign in [('l',1),('r',-1)]:
            if polygon and all(v['p'][0]*sign>shoulder[0]for v in polygon):
                wrist=source_bones['hand_'+suffix][0];direction=unit(sub(source_bones['lowerarm_'+suffix][1],source_bones['lowerarm_'+suffix][0]))
                polygon=skin_clip(polygon,lambda v:-.03-dot(sub(v['p'],wrist),direction))
        polygons=[polygon]
        if not is_head and polygon and min(v['q'][1]for v in polygon)<canonical_cut<max(v['q'][1]for v in polygon):
            # Split, but do not discard, the crossing native body face too.
            # This gives the old head's clipped edge a matching body vertex,
            # rather than leaving a geometric T-junction on the neck seam.
            polygons=[skin_clip(polygon,lambda v:canonical_cut-v['q'][1]),skin_clip(polygon,lambda v:v['q'][1]-canonical_cut)]
        for piece in polygons:
            for k in range(1,len(piece)-1):
                triangle=[piece[0],piece[k],piece[k+1]];ids=[skin_add(v)for v in triangle];indices.extend(ids)
                # Atlas detail is only needed at exposed arms, neck/clavicles
                # and waist. Covered torso pixels can remain neutral skin.
                exposed=any(v['p'][1]>shoulder[1]-.65 or v['q'][1]<.36 or sum(w for bone,w in v['w'].items()if 3<=bone<=8)>.25 for v in triangle)
                if exposed:visible_indices.extend(ids)
    parts['chest']={'asset':'MakeHuman continuous native neck/upper body/arms','positions':positions,'uv':uvs,'index':indices,'visibleIndex':visible_indices,'skinIndex':joint_ids,'skinWeight':skin_values,'occlusionAsset':native_top,'pantsOcclusionAsset':native_bottom,'coveredFaces':covered_faces}
    parts['bindArms']=bind_arms;result['characters'][character]=parts
    print(character,{part:{'vertices':len(data['positions'])//3,'triangles':len(data['index'])//3}for part,data in parts.items()if isinstance(data,dict)and'positions'in data})
(repo/'game3d/src/data/human-wardrobe.json').write_text(json.dumps(result,separators=(',',':'))+'\n')
(repo/'docs/HUMAN-WARDROBE-SOURCES.json').write_text(json.dumps({'license':'CC0-1.0','surfaceRetargetOnly':True,'sources':provenance},indent=2)+'\n')
