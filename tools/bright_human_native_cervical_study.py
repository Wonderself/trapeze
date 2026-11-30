"""CPU source migration to an unclamped anatomical head/neck boundary.

This is a new baseline, not another warp toward the rejected cylindrical cuff.
The true head cut and every boundary check come from the supplied new snapshot.
"""
import argparse
import ast
from collections import defaultdict
import hashlib
import json
import math
import os
from pathlib import Path
import shutil
import subprocess
import sys

parser=argparse.ArgumentParser(description=__doc__)
parser.add_argument('--output',required=True)
parser.add_argument('--baseline',default='/workspace/trapeze-evidence/bright-human/cervical-source-migration-01/new-native-baseline-profile-witness.json')
parser.add_argument('--lower-study',default='/workspace/trapeze-evidence/bright-human/lowerbody-source-study-01/complete-source-v3-native-foot')
parser.add_argument('--template',default='/workspace/trapeze-evidence/bright-human/upperbody-source-study-01/bridge-exact-cut-delay-08/generator-bridge/tools/prepare_character_wardrobe.py')
parser.add_argument('--cache',default='/tmp/trapeze-character-wardrobe')
parser.add_argument('--foot-policy',choices=['native-global','legacy-axis'],default='native-global')
parser.add_argument('--visual-forearm-length',type=float,default=.38,help='Render source mapping only; physical lengths and bind frames stay exact')
parser.add_argument('--wrist-curves',help='Exact native hand boundary curves; applies source-only distal taper and wrist skin weights')
parser.add_argument('--wrist-character',choices=['marc','claire'],default='marc')
args=parser.parse_args()
root=Path(__file__).resolve().parent.parent;output=Path(args.output).resolve();lower=Path(args.lower_study).resolve();cache=Path(args.cache).resolve();baseline_path=Path(args.baseline).resolve()
if output.exists():raise SystemExit('New immutable native-cervical study directory required')
if not .30<=args.visual_forearm_length<=.40:raise SystemExit('Visual forearm authoring range .30–.40 required')
snapshot=json.loads(baseline_path.read_text());lower_data=json.loads((lower/'lowerbody-wardrobe-study.json').read_text());lower_report=json.loads((lower/'study-report.json').read_text())
assert hashlib.sha256((lower/'lowerbody-wardrobe-study.json').read_bytes()).hexdigest()==lower_report['outputSHA256']
for item in lower_report['sources']:
    path=cache/item['file']
    if not path.exists()or hashlib.sha256(path.read_bytes()).hexdigest()!=item['sha256']:raise SystemExit('Pinned cache missing or changed: '+item['file'])


def replace(text,old,new):
    if text.count(old)!=1:raise SystemExit('Source generator anchor changed: '+old)
    return text.replace(old,new)


template=Path(args.template).read_text().replace('game3d/src/data/human-wardrobe.json','art/characters/native/legacy-wardrobe.json')
changes=[
    ("UPPER_POLICY='common-global-source-y-C1'","UPPER_POLICY='native-unclamped-cervical-C1'"),
    ('LATERAL_DELAY=8.0','LATERAL_DELAY=0.0'),
    ("        if raw[1]<-.205:\n            b=smooth(.205,.300,-raw[1]);angle=math.atan2(raw[0],raw[2]+.065)\n            raw[0]+=(math.sin(angle)*(MASTER[character]['neckRadius'][0]/.62)-raw[0])*b;raw[2]+=(math.cos(angle)*(MASTER[character]['neckRadius'][1]/.62)-(.003/.62)-raw[2])*b\n",''),
    ('canonical_cut=1.23-.34*.62','canonical_cut=1.23-.235*.62'),
    ('source_head_cut_y = eye_y + (-.34-.035)/head_sy','source_head_cut_y = eye_y + (-.235-.035)/head_sy'),
    ('bridge_start_y = shoulder[1]-.21505 if ADAPT_START and source_head_cut_y<=5.6 else 5.6','bridge_start_y = shoulder[1]-.21505'),
    ("        if UPPER_POLICY!='legacy-native-head-id-force' and LATERAL_DELAY:\n            amount=amount**(1+LATERAL_DELAY*smooth(.6,1.8,abs(values[i][0])))\n",''),
    ('        bridge_q=mix(fitted_q,head_q,amount)',
     "        bridge_w={bone:weight for bone,weight in bridge_w.items()if weight>0}\n        bridge_q=mix(fitted_q,head_q,amount)"),
]
for old,new in changes:template=replace(template,old,new)
if args.foot_policy=='native-global':
    foot_changes=[(
        "        foot_scale = .16/length(sub(foot_end, foot_start))\n"
        "        foot = [sign*.108 + dot(offset, across)*.115,\n"
        "                -.71 + dot(offset, front)*.115,\n"
        "                dot(offset, along)*foot_scale]",
        "        # Native global Y/Z preserve the source sole and descending toes.\n"
        "        foot_scale = .16/(foot_end[2]-foot_start[2])\n"
        "        foot = [sign*.108 + offset[0]*.115,\n"
        "                -.71 + offset[1]*.115,\n"
        "                offset[2]*foot_scale]"),
        ("'footLongitudinalScale':.16/length(sub(fe,fs)), 'ankleSourceBlendY'",
         "'footPolicy':'native-global-upY-forwardZ', 'footLongitudinalScale':.16/(fe[2]-fs[2]), 'ankleSourceBlendY'")]
    for old,new in foot_changes:template=replace(template,old,new)
    changes+=foot_changes
if args.visual_forearm_length!=.38:
    length_change=(
        "        ratio=bone_length[part]/max(.01,length(sub(end,start)));width=.14 if part in ['shoulder','elbow','wrist']else .115",
        "        render_length="+repr(args.visual_forearm_length)+" if part=='elbow' else bone_length[part]\n"
        "        ratio=render_length/max(.01,length(sub(end,start)));width=.14 if part in ['shoulder','elbow','wrist']else .115")
    template=replace(template,*length_change);changes.append(length_change)
scratch=output/'generator-native'
for directory in ['tools','docs','art/characters','art/characters/native','game3d/src/data','game3d/public/textures/characters']:(scratch/directory).mkdir(parents=True,exist_ok=True)
for name in ['tools/character_cast_master.py','docs/HUMAN-WARDROBE-SOURCES.json','art/characters/casting-master.json']:shutil.copy2(root/name,scratch/name)
generator=scratch/'tools/prepare_character_wardrobe.py';generator.write_text(template)
command=[sys.executable,str(generator),'--cache',str(cache)]
run=subprocess.run(command,cwd=scratch,text=True,capture_output=True,env={**os.environ,'OPENBLAS_NUM_THREADS':'1'})
(scratch/'generator.log').write_text(run.stdout+run.stderr)
if run.returncode:raise SystemExit('Native cervical generator failed: '+str(scratch/'generator.log'))
data=json.loads((scratch/'art/characters/native/legacy-wardrobe.json').read_text())
if args.wrist_curves:
    from bright_human_wrist_interface import author_native_wrists
    curve_path=Path(args.wrist_curves);curves=json.loads(curve_path.read_text())
    # A candidate's measured curves are actor-specific. Never apply Marc's
    # contour to Claire; her own authoring pass supplies a separate witness.
    curve_actor=args.wrist_character
    if curves.get('character')and curves['character']!=curve_actor:raise SystemExit('Wrist curve actor does not match the requested source actor')
    data['characters'][curve_actor]['wristInterface']=author_native_wrists(data['characters'][curve_actor],snapshot['characters'][curve_actor],curves,hashlib.sha256(curve_path.read_bytes()).hexdigest())

# Import numerical helper definitions only, never their command-line jobs.
for filename,names in [('bright_human_upperbody_study.py',{'metrics'}),('bright_human_upper_harmonic_study.py',{'head_boundary'})]:
    tree=ast.parse((root/'tools'/filename).read_text())
    functions=[node for node in tree.body if isinstance(node,ast.FunctionDef)and node.name in names]
    exec(compile(ast.Module(body=functions,type_ignores=[]),filename,'exec'),globals())


def self_crossings(points,edges):
    cut=min(point[1]for point in points.values());planar=[edge for edge in edges if all(abs(points[v][1]-cut)<1e-6 for v in edge)]
    crosses=[]
    def cross(a,b):return a[0]*b[1]-a[1]*b[0]
    for index,(a,b)in enumerate(planar):
        A=[points[a][0],points[a][2]];B=[points[b][0],points[b][2]];d=[B[k]-A[k]for k in range(2)]
        for c,e in planar[index+1:]:
            if len({a,b,c,e})<4:continue
            C=[points[c][0],points[c][2]];D=[points[e][0],points[e][2]];f=[D[k]-C[k]for k in range(2)];q=[C[k]-A[k]for k in range(2)];det=cross(d,f)
            if abs(det)<1e-16:continue
            t=cross(q,f)/det;u=cross(q,d)/det
            if 1e-7<t<1-1e-7 and 1e-7<u<1-1e-7:crosses.append({'edges':[[a,b],[c,e]],'parameters':[t,u],'point':[A[0]+t*d[0],cut,A[1]+t*d[1]]})
    return {'planarEdges':len(planar),'nonplanarEdges':len(edges)-len(planar),'strictNonadjacentPlanarCrossings':len(crosses),'crossings':crosses}


report={'schema':1,'kind':'native-unclamped-cervical-source-migration','status':'EXPORTED_NOT_ARTISTICALLY_APPROVED',
    'baseline':str(baseline_path),'baselineSHA256':hashlib.sha256(baseline_path.read_bytes()).hexdigest(),
    'headCutLocalY':-.235,'bodyCutY':1.23-.235*.62,'headPivotAndPhysicalProxy':'unchanged',
    'legacyCylindricalCuffUsed':False,'PDEUsed':False,'LateralExponentUsed':False,
    'sourceGeneratorSHA256':hashlib.sha256(template.encode()).hexdigest(),'command':command,
    'changes':[{'from':a,'to':b}for a,b in changes],'characters':{}}
correspondences={'schema':1,'kind':'native-cervical-source-correspondence','characters':{}}
for character in ['marc','claire']:
    actor=data['characters'][character];part=actor['chest'];old=lower_data['characters'][character]['chest']
    for name in ['top','bottom']:actor[name]=lower_data['characters'][character][name]
    if 'buttons'in lower_data['characters'][character]:actor['buttons']=lower_data['characters'][character]['buttons']
    assert actor['bindArms']==lower_data['characters'][character]['bindArms']
    head=snapshot['characters'][character]['parts']['head'];assert len(head['morphPosition'])==4
    assert abs(min(head['position'][1::3])+.235)<1e-6,'The supplied factory must use the new native cut'
    targets,head_edges=head_boundary(head);p=part['positions'];body=[p[i:i+3]for i in range(0,len(p),3)]
    nearest={v:min(range(len(body)),key=lambda i:math.dist(target,body[i]))for v,target in targets.items()}
    errors={v:math.dist(targets[v],body[index])for v,index in nearest.items()}
    weld={};mapping=[]
    for point in body:
        key=tuple(round(value,6)for value in point)
        if key not in weld:weld[key]=len(weld)
        mapping.append(weld[key])
    body_edges=defaultdict(int)
    for offset in range(0,len(part['index']),3):
        triangle=[mapping[index]for index in part['index'][offset:offset+3]]
        for side in range(3):body_edges[tuple(sorted((triangle[side],triangle[(side+1)%3])))]+=1
    matched_edges=sum(errors[a]<2e-6 and errors[b]<2e-6 and body_edges.get(tuple(sorted((mapping[nearest[a]],mapping[nearest[b]]))))==1 for a,b in head_edges)
    source=part['studySourcePosition'];hip=actor['lowerbodyStudy']['sides']['l']['sourceHip'][1]
    def key(g,index):return tuple(round(v,7)for v in g['studySourcePosition'][index*3:index*3+3])+tuple(g['uv'][index*2:index*2+2])
    lookup={key(old,index):index for index in range(len(old['positions'])//3)}
    mismatch={name:0 for name in ['positions','skinIndex','skinWeight']};lower_count=0
    for index in range(len(body)):
        if source[index*3+1]>hip:continue
        reference=lookup.get(key(part,index))
        if reference is None:raise RuntimeError('Lower tuple vanished during cervical migration')
        lower_count+=1
        for name,size in [('positions',3),('skinIndex',4),('skinWeight',4)]:mismatch[name]+=part[name][index*size:index*size+size]!=old[name][reference*size:reference*size+size]
    assert not any(mismatch.values()),'Lower corrected source must remain exact'
    surface=metrics(part);crossings=self_crossings(targets,head_edges)
    maximum_weight_error=max(abs(sum(part['skinWeight'][offset:offset+4])-1)for offset in range(0,len(part['skinWeight']),4))
    assert maximum_weight_error<3e-7
    assert actor['wristClipStudy']['lowerChangedPolygons']==0
    geometry_ready=not crossings['strictNonadjacentPlanarCrossings']and matched_edges==len(head_edges)and all(error<2e-6 for error in errors.values())and len(surface['boundaryComponents'])==3 and not surface['upperAdjacentDotsBelowMinus09']and not surface['zeroAreaTriangles']
    report['characters'][character]={'status':'REQUIRES_RENDERED_REVIEW'if geometry_ready else'REWORK_SOURCE_GEOMETRY',
        'source':actor['upperbodyStudy'],'headVertices':head['vertexCount'],'headMorphs':len(head['morphPosition']),
        'actualDynamicHeadBoundary':{'vertices':len(targets),'edges':len(head_edges),'matches2um':sum(error<2e-6 for error in errors.values()),
            'matchedBodyBoundaryEdges':matched_edges,'maximumNearestBodyDistance':max(errors.values()),**crossings},
        'surface':surface,'lowerExact':{'checkedVertices':lower_count,'mismatches':mismatch},'topPlaceholderAndLowerBottomExact':True,
        'maximumWeightSumError':maximum_weight_error,'wristClip':actor['wristClipStudy'],'bindArmsAndPaletteExact':True}
    if actor.get('wristInterface'):report['characters'][character]['wristInterface']=actor['wristInterface']
    correspondences['characters'][character]={'newHeadBoundaryToBodyRuntime':nearest,'sourceVertexProvenance':part['studyUpperProvenance'],
        'bodyOriginalSourceTriangles':part['studyOriginalTriangles']}
assert data['bones']==lower_data['bones']and len(data['bones'])==19
wardrobe=output/'native-cervical-wardrobe.json';wardrobe.write_text(json.dumps(data,separators=(',',':'))+'\n')
(output/'source-correspondences.json').write_text(json.dumps(correspondences,separators=(',',':'))+'\n')
report['wardrobeSHA256']=hashlib.sha256(wardrobe.read_bytes()).hexdigest()
report['status']='REWORK_SOURCE_GEOMETRY'if any(a['status']=='REWORK_SOURCE_GEOMETRY'for a in report['characters'].values())else'EXPORTED_REQUIRES_RENDERED_REVIEW'
(output/'study-report.json').write_text(json.dumps(report,indent=2)+'\n')
print(json.dumps({'output':str(output),'wardrobeSHA256':report['wardrobeSHA256'],'status':report['status'],'characters':{
    c:{'status':a['status'],'headBoundary':a['actualDynamicHeadBoundary'],'opposedUpperFans':a['surface']['upperAdjacentDotsBelowMinus09'],
       'negativeUpperFans':a['surface']['upperAdjacentDotsBelowZero'],'minAdjacentDot':a['surface']['minimumUpperAdjacentNormalDot'],
       'maximumUpperEdge':a['surface']['maximumUpperEdgeLength'],'bodyLoops':len(a['surface']['boundaryComponents']),'lower':a['lowerExact']}
    for c,a in report['characters'].items()},'runtimeModified':False}))
