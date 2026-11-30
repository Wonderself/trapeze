"""Unserved CPU neck bridge: harmonic DISPLACEMENTS from fitted source skin.

The fitted surface is never smoothed into its neighbors.  Its original local
shape is displaced by a graph field constrained to the actual playable head
boundary and to zero displacement at the lower source patch boundary.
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
os.environ['OPENBLAS_NUM_THREADS']='1'
import numpy as np

parser=argparse.ArgumentParser(description=__doc__)
parser.add_argument('--output',required=True)
parser.add_argument('--lower-study',default='/workspace/trapeze-evidence/bright-human/lowerbody-source-study-01/complete-source-v2')
parser.add_argument('--upper-template',default='/workspace/trapeze-evidence/bright-human/upperbody-source-study-01/bridge-exact-cut-delay-08/generator-bridge/tools/prepare_character_wardrobe.py')
parser.add_argument('--cache',default='/tmp/trapeze-character-wardrobe')
parser.add_argument('--edge-weight',choices=['uniform','inverse-source-length'],default='uniform')
parser.add_argument('--direct-torso',action='store_true',help='Separate diagnostic: omit the old torso_point head-space position blend before fitting')
args=parser.parse_args()
root=Path(__file__).resolve().parent.parent;output=Path(args.output).resolve();lower=Path(args.lower_study).resolve();cache=Path(args.cache).resolve()
if output.exists():raise SystemExit('A new isolated harmonic study directory is required')
lower_data=json.loads((lower/'lowerbody-wardrobe-study.json').read_text())
lower_report=json.loads((lower/'study-report.json').read_text())
assert hashlib.sha256((lower/'lowerbody-wardrobe-study.json').read_bytes()).hexdigest()==lower_report['outputSHA256']
for item in lower_report['sources']:
    path=cache/item['file']
    if not path.exists()or hashlib.sha256(path.read_bytes()).hexdigest()!=item['sha256']:raise SystemExit('Pinned cache missing or changed: '+item['file'])
template=Path(args.upper_template).read_text().replace('game3d/src/data/human-wardrobe.json','art/characters/native/legacy-wardrobe.json')


def replace(text,old,new):
    if text.count(old)!=1:raise SystemExit('Reviewed generator anchor changed: '+old)
    return text.replace(old,new)


template=replace(template,"UPPER_POLICY='common-global-source-y-C1'","UPPER_POLICY='fitted-before-harmonic-displacement'")
template=replace(template,
    "        q,w=(legacy_q,legacy_w) if UPPER_POLICY=='legacy-native-head-id-force' else (bridge_q,bridge_w)",
    "        q,w=fitted_q,fitted_w")
# Exact clipping may set a seam vertex to its head target; the solver below
# initializes every vertex, including those anchors, from fittedPoint metadata.
if args.direct_torso:
    template=replace(template,
        "return mix(q,head_point(p),smooth(neck[1]-.65,neck[1]-.20,p[1]))if skin else q",
        "return q  # DIAGNOSTIC: source torso before its old head-space blend")
scratch=output/'generator-fitted'
for directory in ['tools','docs','art/characters','art/characters/native','game3d/src/data','game3d/public/textures/characters']:(scratch/directory).mkdir(parents=True,exist_ok=True)
for name in ['tools/character_cast_master.py','docs/HUMAN-WARDROBE-SOURCES.json','art/characters/casting-master.json']:shutil.copy2(root/name,scratch/name)
generator=scratch/'tools/prepare_character_wardrobe.py';generator.write_text(template)
command=[sys.executable,str(generator),'--cache',str(cache)]
run=subprocess.run(command,cwd=scratch,text=True,capture_output=True,env={**os.environ,'OPENBLAS_NUM_THREADS':'1'})
(scratch/'generator.log').write_text(run.stdout+run.stderr)
if run.returncode:raise SystemExit('Regular fitted generator failed: '+str(scratch/'generator.log'))
data=json.loads((scratch/'art/characters/native/legacy-wardrobe.json').read_text())
snapshot=json.loads(Path('/workspace/trapeze-evidence/bright-human/full-anatomy-study-01/source-snapshot-with-bind.json').read_text())

# Reuse exactly the same numerical surface metrics, without importing/executing
# the upper study's argument parser or generator mutations.
tree=ast.parse((root/'tools/bright_human_upperbody_study.py').read_text())
metrics_function=next(node for node in tree.body if isinstance(node,ast.FunctionDef)and node.name=='metrics')
exec(compile(ast.Module(body=[metrics_function],type_ignores=[]),'upper-study-metrics','exec'),globals())


def smooth(a,b,x):
    t=max(0,min(1,(x-a)/(b-a)));return t*t*(3-2*t)


def head_boundary(head):
    position=head['position'];weld={};representatives=[];mapping=[]
    for index in range(head['vertexCount']):
        key=tuple(round(value,7)for value in position[index*3:index*3+3])
        if key not in weld:weld[key]=len(representatives);representatives.append(index)
        mapping.append(weld[key])
    edges=defaultdict(int)
    for offset in range(0,len(head['index']),3):
        triangle=[mapping[index]for index in head['index'][offset:offset+3]]
        for side in range(3):edges[tuple(sorted((triangle[side],triangle[(side+1)%3])))]+=1
    boundary=[edge for edge,count in edges.items()if count==1];vertices={index for edge in boundary for index in edge}
    points={index:[position[representatives[index]*3]*.62,1.23+position[representatives[index]*3+1]*.62,position[representatives[index]*3+2]*.62]for index in vertices}
    return points,boundary


report={'schema':1,'kind':'fitted-source-harmonic-displacement-bridge','status':'EXPORTED_NOT_ARTISTICALLY_APPROVED',
    'command':command,'generatorSHA256':hashlib.sha256(template.encode()).hexdigest(),'edgeWeight':args.edge_weight,
    'directTorsoDiagnostic':args.direct_torso,'coordinateSmoothing':False,'foldedSurfaceFairing':False,
    'headConstraints':'actual complete playable head boundary, including nonplanar native edges',
    'characters':{}}
correspondences={'schema':1,'kind':'harmonic-source-boundary-and-vertex-correspondence','characters':{}}
for character in ['marc','claire']:
    actor=data['characters'][character];part=actor['chest'];provenance=part['studyUpperProvenance']
    for name in ['top','bottom']:actor[name]=lower_data['characters'][character][name]
    if 'buttons'in lower_data['characters'][character]:actor['buttons']=lower_data['characters'][character]['buttons']
    assert actor['bindArms']==lower_data['characters'][character]['bindArms']
    source=np.asarray(part['studySourcePosition'],dtype=float).reshape(-1,3)
    fitted=np.asarray([entry['fittedPoint']for entry in provenance],dtype=float)
    part['positions']=[round(float(value),6)for value in fitted.reshape(-1)]
    before=metrics(part)
    groups={};representatives=[];mapping=[]
    for index,point in enumerate(source):
        key=tuple(round(float(value),7)for value in point)
        if key not in groups:groups[key]=len(representatives);representatives.append(index)
        mapping.append(groups[key])
    source_nodes=source[representatives];base=fitted[representatives]
    maximum_weld_drift=max((float(np.linalg.norm(fitted[index]-base[mapping[index]]))for index in range(len(mapping))),default=0)
    if maximum_weld_drift>1e-7:raise RuntimeError('Same source point has inconsistent fitted positions: '+character)
    graph=[{}for _ in representatives]
    for offset in range(0,len(part['index']),3):
        triangle=[mapping[index]for index in part['index'][offset:offset+3]]
        for side in range(3):
            a,b=triangle[side],triangle[(side+1)%3]
            if a==b:continue
            length=float(np.linalg.norm(source_nodes[a]-source_nodes[b]))
            weight=1 if args.edge_weight=='uniform' else 1/max(length,1e-8)
            graph[a][b]=weight;graph[b][a]=weight
    targets,boundary_edges=head_boundary(snapshot['characters'][character]['parts']['head'])
    head_points=np.asarray([provenance[index]['headPoint']for index in representatives])
    fixed={};head_nodes={};maximum_anchor_lookup=0
    for boundary_index,target in targets.items():
        distance=np.linalg.norm(head_points-np.asarray(target),axis=1);node=int(np.argmin(distance));error=float(distance[node])
        if error>2e-6:raise RuntimeError('Complete actual head boundary has no source node: '+character+'/'+str(boundary_index))
        if node in head_nodes and np.linalg.norm(np.asarray(target)-np.asarray(head_nodes[node]))>2e-6:raise RuntimeError('Ambiguous head boundary node')
        fixed[node]=np.asarray(target)-base[node];head_nodes[node]=target;maximum_anchor_lookup=max(maximum_anchor_lookup,error)
    start=float(actor['upperbodyStudy']['bridgeStartSourceY']);cut=float(actor['upperbodyStudy']['trueHeadCutSourceY'])
    for node,point in enumerate(source_nodes):
        if point[1]<=start and node not in fixed:fixed[node]=np.zeros(3)
    unknown=[node for node in range(len(representatives))if node not in fixed];unknown_index={node:index for index,node in enumerate(unknown)}
    matrix=np.zeros((len(unknown),len(unknown)));rhs=np.zeros((len(unknown),3))
    for node,row in unknown_index.items():
        matrix[row,row]=sum(graph[node].values())
        for neighbor,weight in graph[node].items():
            if neighbor in unknown_index:matrix[row,unknown_index[neighbor]]-=weight
            else:rhs[row]+=weight*fixed[neighbor]
    solution=np.linalg.solve(matrix,rhs)if unknown else np.empty((0,3))
    displacement=np.zeros_like(base)
    for node,value in fixed.items():displacement[node]=value
    for node,row in unknown_index.items():displacement[node]=solution[row]
    residual=float(np.max(np.abs(matrix@solution-rhs)))if unknown else 0
    moved=base+displacement
    # No independently changed armature or bone origin enters this calculation.
    part['positions']=[round(float(value),6)for index in range(len(mapping))for value in moved[mapping[index]]]
    ids=[];weights=[];maximum_weight_error=0
    for index,entry in enumerate(provenance):
        node=mapping[index]
        amount=1 if node in head_nodes else smooth(start,cut,float(source[index,1]))
        fitted_weights={int(name):value for name,value in entry['fittedWeights'].items()}
        blend={name:value*(1-amount)for name,value in fitted_weights.items()};blend[2]=blend.get(2,0)+amount
        influences=sorted(((name,value)for name,value in blend.items()if value>1e-12),key=lambda item:(-item[1],item[0]))[:4]
        total=sum(value for _,value in influences);joint=[name for name,_ in influences]+[0]*(4-len(influences));weight=[round(value/total,7)for _,value in influences]+[0]*(4-len(influences))
        ids.extend(joint);weights.extend(weight);maximum_weight_error=max(maximum_weight_error,abs(sum(weight)-1))
        entry['newPoint']=part['positions'][index*3:index*3+3];entry['harmonicDisplacement']=displacement[node].tolist();entry['harmonicHeadAnchor']=node in head_nodes
    part['skinIndex']=ids;part['skinWeight']=weights
    after=metrics(part)
    final=np.asarray(part['positions']).reshape(-1,3)
    nearest_errors=[float(np.min(np.linalg.norm(final-np.asarray(target),axis=1)))for target in targets.values()]
    # Check edge membership, not only coincident points, for the whole border.
    target_node={boundary_index:int(np.argmin(np.linalg.norm(head_points-np.asarray(target),axis=1)))for boundary_index,target in targets.items()}
    source_edges=defaultdict(int)
    for offset in range(0,len(part['index']),3):
        triangle=[mapping[index]for index in part['index'][offset:offset+3]]
        for side in range(3):source_edges[tuple(sorted((triangle[side],triangle[(side+1)%3])))]+=1
    matching_edges=sum(source_edges.get(tuple(sorted((target_node[a],target_node[b]))))==1 for a,b in boundary_edges)
    hip_y=actor['lowerbodyStudy']['sides']['l']['sourceHip'][1]
    lower_lookup={tuple(round(value,7)for value in point):index for index,point in enumerate(np.asarray(lower_data['characters'][character]['chest']['studySourcePosition']).reshape(-1,3))}
    lower_positions=np.asarray(lower_data['characters'][character]['chest']['positions']).reshape(-1,3)
    lower_count=0;maximum_lower_error=0
    for index,point in enumerate(source):
        if point[1]>hip_y:continue
        other=lower_lookup.get(tuple(round(float(value),7)for value in point))
        if other is None:raise RuntimeError('Lower source tuple disappeared')
        lower_count+=1;maximum_lower_error=max(maximum_lower_error,float(np.linalg.norm(final[index]-lower_positions[other])))
    assert maximum_lower_error==0,'Lower corrected body must remain exact'
    assert actor['wristClipStudy']['lowerChangedPolygons']==0
    assert len(after['boundaryComponents'])==3,'Only actual head and two wrists may remain open'
    geometric_status='REWORK'if after['upperAdjacentDotsBelowMinus09']or any(error>2e-6 for error in nearest_errors)or matching_edges!=len(boundary_edges)else'REQUIRES_RENDERED_REVIEW'
    report['characters'][character]={'source':actor['upperbodyStudy'],'fittedBase':before,'harmonic':after,
        'status':geometric_status,'solver':{'nodes':len(representatives),'unknownNodes':len(unknown),'headAnchors':len(head_nodes),
            'lowerAndOuterFixedNodes':len(fixed)-len(head_nodes),'maximumResidual':residual,'maximumDisplacement':float(np.max(np.linalg.norm(displacement,axis=1))),
            'maximumFittedWeldDrift':maximum_weld_drift},
        'actualHeadBoundary':{'vertices':len(targets),'edges':len(boundary_edges),'matchedVertices2um':sum(error<2e-6 for error in nearest_errors),
            'matchedEdges':matching_edges,'maximumPositionError':max(nearest_errors),'maximumInitialHeadFieldLookupError':maximum_anchor_lookup},
        'lowerBodyExact':{'checkedVertices':lower_count,'maximumError':maximum_lower_error},'topAndBottomExact':True,
        'maximumWeightSumError':maximum_weight_error,'bindArmsAndPaletteExact':True}
    correspondences['characters'][character]={'runtimeToSourceNode':mapping,'sourceNodeRepresentatives':representatives,
        'headBoundaryToSourceNode':target_node,'sourceNodeDisplacements':displacement.tolist(),'sourceVertexProvenance':provenance}
assert data['bones']==lower_data['bones']and len(data['bones'])==19
wardrobe=output/'harmonic-wardrobe-study.json';wardrobe.write_text(json.dumps(data,separators=(',',':'))+'\n')
(output/'source-correspondences.json').write_text(json.dumps(correspondences,separators=(',',':'))+'\n')
report['wardrobeSHA256']=hashlib.sha256(wardrobe.read_bytes()).hexdigest()
report['status']='REWORK_SOURCE_GEOMETRY'if any(value['status']=='REWORK'for value in report['characters'].values())else'EXPORTED_REQUIRES_RENDERED_REVIEW'
(output/'study-report.json').write_text(json.dumps(report,indent=2)+'\n')
print(json.dumps({'output':str(output),'wardrobeSHA256':report['wardrobeSHA256'],'status':report['status'],'characters':{
    name:{'status':value['status'],'fittedMinDot':value['fittedBase']['minimumUpperAdjacentNormalDot'],'harmonicMinDot':value['harmonic']['minimumUpperAdjacentNormalDot'],
        'oppositeFans':value['harmonic']['upperAdjacentDotsBelowMinus09'],'headBoundary':value['actualHeadBoundary'],'lowerExact':value['lowerBodyExact'],'solver':value['solver']}
    for name,value in report['characters'].items()},'runtimeModified':False}))
