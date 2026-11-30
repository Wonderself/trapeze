"""Isolated CPU study of a common C1 source-space neck/clavicle bridge.

Starts from the reviewed lower-body generator copy.  It never edits the
runtime, existing generators, artist masters or the source used for 03b.
"""
import argparse
import hashlib
import json
import math
import os
from pathlib import Path
import shutil
import subprocess
import sys
from collections import defaultdict

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('--output', required=True)
parser.add_argument('--lower-study', default='/workspace/trapeze-evidence/bright-human/lowerbody-source-study-01/complete-source-v2')
parser.add_argument('--cache', default='/tmp/trapeze-character-wardrobe')
parser.add_argument('--lateral-delay',type=float,default=0,
    help='Experimental C1 delay exponent outside the neck centreline; zero is the plain common-Y prototype')
parser.add_argument('--preserve-head-cut',action='store_true',
    help='Cut on the original head-space chords and keep their exact seam positions/head weights')
parser.add_argument('--adapt-start-to-shoulder',action='store_true',
    help='For shapes whose cut is below5.6, use shoulderY minus the measured Marc offset .21505')
args = parser.parse_args()
root = Path(__file__).resolve().parent.parent
output = Path(args.output).resolve()
lower = Path(args.lower_study).resolve()
cache = Path(args.cache).resolve()
if output.exists():
    raise SystemExit('A new isolated upper-body study directory is required')
lower_json_path = lower/'lowerbody-wardrobe-study.json'
lower_report = json.loads((lower/'study-report.json').read_text())
if hashlib.sha256(lower_json_path.read_bytes()).hexdigest() != lower_report['outputSHA256']:
    raise SystemExit('Lower-study artifact does not match its report')
lower_data = json.loads(lower_json_path.read_text())
template_path = lower/'generator-corrected/tools/prepare_character_wardrobe.py'
template = template_path.read_text().replace('game3d/src/data/human-wardrobe.json','art/characters/native/legacy-wardrobe.json')
for item in lower_report['sources']:
    path = cache/item['file']
    if not path.exists() or hashlib.sha256(path.read_bytes()).hexdigest() != item['sha256']:
        raise SystemExit('Pinned cache missing or changed: '+item['file'])


def replace(text, old, new):
    if text.count(old) != 1:
        raise SystemExit('Reviewed generator anchor changed: '+old)
    return text.replace(old, new)


old_block = '''    def skin_vertex(i,t):
        q,j,sw=fitted(values[i],dict(source_weights(i)),lower_garment=True)
        if i in native_head_ids:q=head_point(values[i]);j=[target_index['head'],0,0,0];sw=[1,0,0,0]
        return {'p':values[i],'q':q,'uv':uv[t],'w':{bone:value for bone,value in zip(j,sw)if value>0}}
    def skin_cross(a,b,da,db):
        t=da/(da-db);names=sorted(set(a['w'])|set(b['w']))
        return {'p':mix(a['p'],b['p'],t),'q':mix(a['q'],b['q'],t),'uv':mix(a['uv'],b['uv'],t),'w':{n:a['w'].get(n,0)+(b['w'].get(n,0)-a['w'].get(n,0))*t for n in names}}
'''
new_block = '''    source_head_cut_y = eye_y + (-.34-.035)/head_sy
    bridge_start_y = shoulder[1]-.21505 if ADAPT_START and source_head_cut_y<=5.6 else 5.6
    if UPPER_POLICY!='legacy-native-head-id-force' and source_head_cut_y<=bridge_start_y:
        raise RuntimeError('Reversed upper bridge interval for '+character+'; choose a source-shape start below its real head cut')
    upper_study = {'bridgeStartSourceY':bridge_start_y,'trueHeadCutSourceY':source_head_cut_y,
        'sourceShoulder':shoulder,'sourceNeck':neck,'sourceEyeY':eye_y,'headScaleY':head_sy,
        'sourceBoneCount':len(bone_names),'sourceBoneNames':bone_names,
        'policy':UPPER_POLICY,'bridgeAppliesToAllSourceVertices':UPPER_POLICY!='legacy-native-head-id-force',
        'lateralDelay':LATERAL_DELAY,'exactHeadChordClip':EXACT_HEAD_CUT,'adaptStartToShoulder':ADAPT_START}
    def skin_vertex(i,t):
        fitted_q,j,sw=fitted(values[i],dict(source_weights(i)),lower_garment=True)
        fitted_w={bone:value for bone,value in zip(j,sw)if value>0}
        head_q=head_point(values[i])
        legacy_q=head_q if i in native_head_ids else fitted_q
        legacy_w={target_index['head']:1} if i in native_head_ids else fitted_w
        amount=smooth(bridge_start_y,source_head_cut_y,values[i][1])
        if UPPER_POLICY!='legacy-native-head-id-force' and LATERAL_DELAY:
            amount=amount**(1+LATERAL_DELAY*smooth(.6,1.8,abs(values[i][0])))
        names=set(fitted_w)|{target_index['head']}
        bridge_w={bone:fitted_w.get(bone,0)*(1-amount)+(amount if bone==target_index['head']else 0)for bone in names}
        bridge_q=mix(fitted_q,head_q,amount)
        q,w=(legacy_q,legacy_w) if UPPER_POLICY=='legacy-native-head-id-force' else (bridge_q,bridge_w)
        return {'p':values[i],'q':q,'uv':uv[t],'w':w,'fittedQ':fitted_q,'headQ':head_q,
            'legacyQ':legacy_q,'blend':amount,'fittedW':fitted_w,'legacyW':legacy_w,
            'sourceW':dict(source_weights(i)),'sourceBary':{i:1},'legacyHeadIds':{i:int(i in native_head_ids)}}
    def skin_cross(a,b,da,db):
        t=da/(da-db)
        def weight_mix(left,right):
            return {name:left.get(name,0)+(right.get(name,0)-left.get(name,0))*t for name in sorted(set(left)|set(right))}
        return {'p':mix(a['p'],b['p'],t),'q':mix(a['q'],b['q'],t),'uv':mix(a['uv'],b['uv'],t),
            'w':weight_mix(a['w'],b['w']),'fittedQ':mix(a['fittedQ'],b['fittedQ'],t),
            'headQ':mix(a['headQ'],b['headQ'],t),'legacyQ':mix(a['legacyQ'],b['legacyQ'],t),
            'blend':a['blend']+(b['blend']-a['blend'])*t,'fittedW':weight_mix(a['fittedW'],b['fittedW']),
            'legacyW':weight_mix(a['legacyW'],b['legacyW']),'sourceW':weight_mix(a['sourceW'],b['sourceW']),
            'sourceBary':weight_mix(a['sourceBary'],b['sourceBary']),
            'legacyHeadIds':{**a['legacyHeadIds'],**b['legacyHeadIds']}}
'''
instrumented = replace(template, old_block, new_block)
instrumented = replace(instrumented,
    'indices=[];visible_indices=[];lookup={};covered_faces=0;body_source_positions=[]',
    'indices=[];visible_indices=[];lookup={};covered_faces=0;body_source_positions=[];upper_vertex_provenance=[];source_triangle_ids=[]')
instrumented = replace(instrumented,
    "            body_source_positions.extend(v['p']);lookup[key]=len(positions)//3;positions.extend",
    "            upper_vertex_provenance.append({'sourceOriginalFace':original_face_index,'sourcePoint':v['p'],'sourceBary':v['sourceBary'],'sourceWeights':v['sourceW'],'legacyHeadIds':v['legacyHeadIds'],'fittedPoint':v['fittedQ'],'headPoint':v['headQ'],'legacyPoint':v['legacyQ'],'newPoint':v['q'],'fittedWeights':v['fittedW'],'legacyWeights':v['legacyW'],'newWeightsUnpruned':v['w'],'bridgeAmount':v['blend']})\n            body_source_positions.extend(v['p']);lookup[key]=len(positions)//3;positions.extend")
instrumented = replace(instrumented,
    '    for face,is_head in zip(faces,head_face_flags):',
    '    for original_face_index,(face,is_head) in enumerate(zip(faces,head_face_flags)):')
instrumented = replace(instrumented,
    'triangle=[piece[0],piece[k],piece[k+1]];ids=[skin_add(v)for v in triangle];indices.extend(ids)',
    'triangle=[piece[0],piece[k],piece[k+1]];ids=[skin_add(v)for v in triangle];indices.extend(ids);source_triangle_ids.append(original_face_index)')
instrumented = replace(instrumented,
    "'studySourcePosition':body_source_positions}",
    "'studySourcePosition':body_source_positions,'studyUpperProvenance':upper_vertex_provenance,'studyOriginalTriangles':source_triangle_ids}")
instrumented = replace(instrumented,
    "    parts['wristClipStudy']=wrist_clip_study",
    "    parts['upperbodyStudy']=upper_study\n    parts['wristClipStudy']=wrist_clip_study")

# An analytical C1 bridge does not preserve the straight chords of the
# already-clipped playable head by accident.  The optional explicit cut uses
# that original head-space chord for both UV interpolation and seam position.
# All other skin clipping (notably wrists) remains exactly the reviewed path.
instrumented = replace(instrumented,'    def skin_clip(polygon,distance):',
    '    def skin_clip(polygon,distance,exact_head_cut=False):')
instrumented = replace(instrumented,
    '            if(da>=0)!=(db>=0):result.append(skin_cross(a,b,da,db))',
    "            if(da>=0)!=(db>=0):\n"
    "                vertex=skin_cross(a,b,da,db)\n"
    "                if exact_head_cut:\n"
    "                    vertex['q']=list(vertex['headQ']);vertex['q'][1]=canonical_cut;vertex['w']={target_index['head']:1};vertex['blend']=1\n"
    "                result.append(vertex)")
instrumented = replace(instrumented,
    "        if is_head:polygon=skin_clip(polygon,lambda v:canonical_cut-v['q'][1])",
    "        exact_cut=EXACT_HEAD_CUT and UPPER_POLICY!='legacy-native-head-id-force'\n"
    "        if is_head:polygon=skin_clip(polygon,lambda v:canonical_cut-v['headQ' if exact_cut else 'q'][1],exact_cut)")
instrumented = replace(instrumented,
    "        if not is_head and polygon and min(v['q'][1]for v in polygon)<canonical_cut<max(v['q'][1]for v in polygon):",
    "        if not is_head and polygon and min(v['headQ' if exact_cut else 'q'][1]for v in polygon)<canonical_cut<max(v['headQ' if exact_cut else 'q'][1]for v in polygon):")
instrumented = replace(instrumented,
    "polygons=[skin_clip(polygon,lambda v:canonical_cut-v['q'][1]),skin_clip(polygon,lambda v:v['q'][1]-canonical_cut)]",
    "polygons=[skin_clip(polygon,lambda v:canonical_cut-v['headQ' if exact_cut else 'q'][1],exact_cut),skin_clip(polygon,lambda v:v['headQ' if exact_cut else 'q'][1]-canonical_cut,exact_cut)]")


def run(label, policy):
    scratch = output/label
    for directory in ['tools','docs','art/characters','art/characters/native','game3d/src/data','game3d/public/textures/characters']:
        (scratch/directory).mkdir(parents=True,exist_ok=True)
    for name in ['tools/character_cast_master.py','docs/HUMAN-WARDROBE-SOURCES.json','art/characters/casting-master.json']:
        shutil.copy2(root/name,scratch/name)
    script = scratch/'tools/prepare_character_wardrobe.py'
    script.write_text('UPPER_POLICY='+repr(policy)+'\nLATERAL_DELAY='+repr(args.lateral_delay)+
        '\nEXACT_HEAD_CUT='+repr(args.preserve_head_cut)+'\nADAPT_START='+repr(args.adapt_start_to_shoulder)+'\n'+instrumented)
    command = [sys.executable,str(script),'--cache',str(cache)]
    result = subprocess.run(command,cwd=scratch,text=True,capture_output=True,
                            env={**os.environ,'OPENBLAS_NUM_THREADS':'1'})
    (scratch/'generator.log').write_text(result.stdout+result.stderr)
    if result.returncode:
        raise SystemExit('Upper generator failed: '+str(scratch/'generator.log'))
    data = json.loads((scratch/'art/characters/native/legacy-wardrobe.json').read_text())
    for character in ['marc','claire']:
        # These pieces belong to their own accepted source owners.  Keep the
        # old top and the already corrected lower garment byte-for-byte.
        data['characters'][character]['top']=lower_data['characters'][character]['top']
        data['characters'][character]['bottom']=lower_data['characters'][character]['bottom']
        if 'buttons' in lower_data['characters'][character]:
            data['characters'][character]['buttons']=lower_data['characters'][character]['buttons']
    return data,command,hashlib.sha256(script.read_bytes()).hexdigest()


reference,reference_command,reference_hash=run('generator-legacy','legacy-native-head-id-force')
corrected,corrected_command,corrected_hash=run('generator-bridge','common-global-source-y-C1')


def metrics(part):
    positions,triangles=part['positions'],part['index']
    weld,vertices,mapping={},[],[]
    for index in range(len(positions)//3):
        key=tuple(round(value,6)for value in positions[index*3:index*3+3])
        if key not in weld:
            weld[key]=len(vertices);vertices.append(index)
        mapping.append(weld[key])
    edges=defaultdict(list);normals=[];areas=[];lengths=[]
    for offset in range(0,len(triangles),3):
        ids=triangles[offset:offset+3];points=[positions[index*3:index*3+3]for index in ids]
        a=[points[1][k]-points[0][k]for k in range(3)];b=[points[2][k]-points[0][k]for k in range(3)]
        cross=[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]
        magnitude=math.sqrt(sum(x*x for x in cross));areas.append(magnitude*.5)
        normals.append([x/magnitude for x in cross]if magnitude>1e-20 else [0,0,0])
        for side in range(3):
            source,target=ids[side],ids[(side+1)%3]
            lengths.append(math.dist(positions[source*3:source*3+3],positions[target*3:target*3+3]))
            a,b=mapping[source],mapping[target]
            if a!=b:edges[tuple(sorted((a,b)))].append(offset//3)
    adjacent=[];adjacency=defaultdict(set)
    for edge,faces in edges.items():
        if len(faces)==1:
            a,b=edge;adjacency[a].add(b);adjacency[b].add(a)
        if len(faces)==2:
            point=[positions[vertices[vertex]*3:vertices[vertex]*3+3]for vertex in edge]
            if min(p[1]for p in point)>.90 and max(abs(p[0])for p in point)<.35:
                dot=sum(a*b for a,b in zip(normals[faces[0]],normals[faces[1]]))
                adjacent.append({'dot':dot,'runtimeEdge':[vertices[v]for v in edge],
                    'triangles':faces,'originalSourceTriangles':[part['studyOriginalTriangles'][f]for f in faces],
                    'edgePositions':point,'edgeLength':math.dist(*point)})
    pending=set(adjacency);loops=[]
    while pending:
        stack=[pending.pop()];component=set(stack)
        while stack:
            for vertex in adjacency[stack.pop()]:
                if vertex in pending:pending.remove(vertex);component.add(vertex);stack.append(vertex)
        points=[positions[vertices[v]*3:vertices[v]*3+3]for v in component]
        loops.append({'vertices':len(component),'edges':sum(len(adjacency[v])for v in component)//2,
            'degreeRange':[min(len(adjacency[v])for v in component),max(len(adjacency[v])for v in component)],
            'bounds':[[min(p[k]for p in points),max(p[k]for p in points)]for k in range(3)],
            'meanPosition':[sum(p[k]for p in points)/len(points)for k in range(3)]})
    loops.sort(key=lambda item:item['meanPosition'][1],reverse=True);adjacent.sort(key=lambda item:item['dot'])
    upper_edges=[]
    for (a,b),faces in edges.items():
        pa,pb=(positions[vertices[v]*3:vertices[v]*3+3]for v in [a,b])
        if min(pa[1],pb[1])>.90 and max(abs(pa[0]),abs(pb[0]))<.35:
            upper_edges.append(math.dist(pa,pb))
    return {'vertices':len(positions)//3,'triangles':len(triangles)//3,'bounds':[[min(positions[k::3]),max(positions[k::3])]for k in range(3)],
        'minimumArea':min(areas),'zeroAreaTriangles':sum(value<1e-14 for value in areas),'maximumEdgeLength':max(lengths),
        'maximumUpperEdgeLength':max(upper_edges),'minimumUpperAdjacentNormalDot':adjacent[0]['dot']if adjacent else None,
        'upperAdjacentDotsBelowMinus09':sum(edge['dot']<-.9 for edge in adjacent),
        'upperAdjacentDotsBelowZero':sum(edge['dot']<0 for edge in adjacent),'worstUpperEdges':adjacent[:24],
        'boundaryComponents':loops,'nonManifoldEdges':sum(len(faces)>2 for faces in edges.values())}


snapshot_path=Path('/workspace/trapeze-evidence/bright-human/full-anatomy-study-01/source-snapshot-with-bind.json')
snapshot=json.loads(snapshot_path.read_text())
report={'schema':1,'kind':'common-upper-body-source-bridge-study','status':'EXPORTED_NOT_ARTISTICALLY_APPROVED',
    'lowerStudySHA256':lower_report['outputSHA256'],'generatorTemplateSHA256':hashlib.sha256(template.encode()).hexdigest(),
    'commands':[reference_command,corrected_command],'generatorHashes':{'legacy':reference_hash,'bridge':corrected_hash},
    'policy':'all source vertices: fitted below the reported source-shape start; C1 position AND weights to actual head cut; exact head above cut',
    'characters':{}}
provenance={'schema':1,'kind':'source-upper-vertex-and-face-provenance','characters':{}}
assert reference['bones']==corrected['bones']==lower_data['bones']
for character in ['marc','claire']:
    a,b=reference['characters'][character],corrected['characters'][character]
    ref,new=a['chest'],b['chest']
    # The instrumented legacy run must reproduce the previous lower study.
    for key in ['positions','uv','index','skinIndex','skinWeight']:
        assert ref[key]==lower_data['characters'][character]['chest'][key],character+' instrumented legacy '+key
    for part in ['top','bottom']:
        assert b[part]==lower_data['characters'][character][part]
    assert b['bindArms']==a['bindArms']
    head=snapshot['characters'][character]['parts']['head'];hp=head['position'];cut=min(hp[1::3])
    seam=list({tuple([hp[i]*.62,1.23+hp[i+1]*.62,hp[i+2]*.62])for i in range(0,len(hp),3)if abs(hp[i+1]-cut)<1e-6})
    newpoints=[new['positions'][i:i+3]for i in range(0,len(new['positions']),3)]
    distances=[min(math.dist(point,other)for other in newpoints)for point in seam]
    cap_ids=[index for index in range(len(ref['positions'])//3)if .11<abs(ref['positions'][index*3])<.18 and 1.015<ref['positions'][index*3+1]<1.03 and .015<ref['positions'][index*3+2]<.05]
    cap_faces={face for face in range(len(ref['index'])//3)if any(index in cap_ids for index in ref['index'][face*3:face*3+3])}
    neighborhood=set(index for face in cap_faces for index in ref['index'][face*3:face*3+3])
    caps=[{'runtimeVertex':index,'position':ref['positions'][index*3:index*3+3],**ref['studyUpperProvenance'][index]}for index in sorted(neighborhood)]
    actor_report={'source':b['upperbodyStudy'],'reference':metrics(ref),'bridge':metrics(new),
        'actualHeadSeam':{'referenceUniqueVertices':len(seam),'matchesWithin2um':sum(d<2e-6 for d in distances),'maximumNearestBodyDistance':max(distances)},
        'topAndBottomExact':True,'bindArmsAndPaletteExact':True,'wristClip':b['wristClipStudy'],
        'capCandidateVertices':cap_ids,'capSourceOriginalFaces':sorted({ref['studyOriginalTriangles'][face]for face in cap_faces}),
        'capNeighborhoodRuntimeVertices':len(neighborhood)}
    actor_report['bridgeGeometryStatus']='REWORK' if actor_report['actualHeadSeam']['matchesWithin2um']!=len(seam) or actor_report['bridge']['upperAdjacentDotsBelowMinus09'] else 'REQUIRES_RENDERED_REVIEW'
    report['characters'][character]=actor_report
    provenance['characters'][character]={'legacyCapAndCrown':caps,
        'legacyRuntimeVertices':ref['studyUpperProvenance'],'bridgeRuntimeVertices':new['studyUpperProvenance'],
        'legacyTriangleOriginalIds':ref['studyOriginalTriangles'],'bridgeTriangleOriginalIds':new['studyOriginalTriangles']}

wardrobe=output/'upperbody-wardrobe-study.json'
wardrobe.write_text(json.dumps(corrected,separators=(',',':'))+'\n')
(output/'legacy-upper-wardrobe-study.json').write_text(json.dumps(reference,separators=(',',':'))+'\n')
(output/'source-provenance.json').write_text(json.dumps(provenance,separators=(',',':'))+'\n')
report['wardrobeSHA256']=hashlib.sha256(wardrobe.read_bytes()).hexdigest()
report['provenanceSHA256']=hashlib.sha256((output/'source-provenance.json').read_bytes()).hexdigest()
(output/'study-report.json').write_text(json.dumps(report,indent=2)+'\n')
print(json.dumps({'output':str(output),'wardrobeSHA256':report['wardrobeSHA256'],'characters':{
    name:{'headSeam':data['actualHeadSeam'],'legacyMinDot':data['reference']['minimumUpperAdjacentNormalDot'],
        'bridgeMinDot':data['bridge']['minimumUpperAdjacentNormalDot'],'legacyMaxUpperEdge':data['reference']['maximumUpperEdgeLength'],
        'bridgeMaxUpperEdge':data['bridge']['maximumUpperEdgeLength'],'boundaryComponents':data['bridge']['boundaryComponents']}
    for name,data in report['characters'].items()},'runtimeModified':False}))
