"""Cache-only isolated lower-body retarget study; never writes runtime assets.

The source's thigh/calf/foot/ball influences share ONE spatial map.  Bone
weights still select runtime deformation; they no longer select a different
bind-space point for the same skin or trouser vertex.
"""
from pathlib import Path
import argparse
from collections import defaultdict
import hashlib
import json
import math
import os
import shutil
import subprocess
import sys


parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('--output', required=True)
parser.add_argument('--cache', default='/tmp/trapeze-character-wardrobe')
parser.add_argument('--foot-policy',choices=['native-global','legacy-axis'],default='native-global',help='Preserve native global up/forward; legacy-axis is historical evidence only')
args = parser.parse_args()
root = Path(__file__).resolve().parent.parent
output = Path(args.output).resolve()
if output.exists():
    raise SystemExit('A new isolated study directory is required')
cache = Path(args.cache).resolve()
manifest = json.loads((root / 'docs/HUMAN-WARDROBE-SOURCES.json').read_text())
verified = []
for item in manifest['sources']:
    path = cache / item['file']
    if not path.exists() or hashlib.sha256(path.read_bytes()).hexdigest() != item['sha256']:
        raise SystemExit('Pinned cache missing or changed: ' + item['file'])
    verified.append(item)

original_path = root / 'tools/prepare_character_wardrobe.py'
original = original_path.read_text()


def substitute(text, before, after):
    if text.count(before) != 1:
        raise SystemExit('Generator anchor changed; review required: ' + before)
    return text.replace(before, after)


# These extraction changes are the same explicit, unserved full-body study as
# bright_human_fullbody_study.py.  Both comparison runs receive them.
common_changes = [
    ("if not file.exists():file.write_bytes(urllib.request.urlopen(url,timeout=45).read())",
     "if not file.exists():raise RuntimeError('Study is cache-only: '+name)"),
    ("covered_skin=set(assets[native_top][1]['delete'])", "covered_skin=set()"),
    ("pants_covered_skin={i for i in assets[native_bottom][1]['delete']if values[i][1]<=pants_waist}",
     "pants_covered_skin=set()"),
    ("polygon=skin_clip(polygon,lambda v:v['p'][1]-(hip[1]-.30))", "# No lower-body crop in this isolated study."),
    ("def skin_vertex(i,t):\n        q,j,sw=fitted(values[i],dict(source_weights(i)))",
     "def skin_vertex(i,t):\n        q,j,sw=fitted(values[i],dict(source_weights(i)),lower_garment=True)"),
    ("positions=[];uvs=[];joint_ids=[];skin_values=[];indices=[];lookup={};render_samples=[]",
     "positions=[];uvs=[];joint_ids=[];skin_values=[];indices=[];lookup={};render_samples=[];garment_source_positions=[]"),
    ("lookup[render_id]=len(positions)//3;positions.extend(round(v,6)for v in fitted_source[source_id]);uvs.extend",
     "garment_source_positions.extend(raw_source[source_id]);lookup[render_id]=len(positions)//3;positions.extend(round(v,6)for v in fitted_source[source_id]);uvs.extend"),
    ("parts[part]={'asset':asset,'positions':positions,'uv':uvs,'index':indices,'skinIndex':joint_ids,'skinWeight':skin_values}",
     "parts[part]={'asset':asset,'positions':positions,'uv':uvs,'index':indices,'skinIndex':joint_ids,'skinWeight':skin_values,'studySourcePosition':garment_source_positions}"),
    ("positions=[];uvs=[];joint_ids=[];skin_values=[];indices=[];visible_indices=[];lookup={};covered_faces=0",
     "positions=[];uvs=[];joint_ids=[];skin_values=[];indices=[];visible_indices=[];lookup={};covered_faces=0;body_source_positions=[]"),
    ("lookup[key]=len(positions)//3;positions.extend(round(x,6)for x in v['q']);uvs.extend",
     "body_source_positions.extend(v['p']);lookup[key]=len(positions)//3;positions.extend(round(x,6)for x in v['q']);uvs.extend"),
    ("'pantsOcclusionAsset':native_bottom,'coveredFaces':covered_faces}",
     "'pantsOcclusionAsset':native_bottom,'coveredFaces':covered_faces,'studySourcePosition':body_source_positions}"),
    ("    for face,is_head in zip(faces,head_face_flags):",
     "    wrist_clip_study={'eligiblePolygons':0,'lowerEligiblePolygons':0,'changedPolygons':0,'lowerChangedPolygons':0,'discardedPolygons':0,'lowerDiscardedPolygons':0}\n    for face,is_head in zip(faces,head_face_flags):"),
    ("                polygon=skin_clip(polygon,lambda v:-.03-dot(sub(v['p'],wrist),direction))",
     "                is_lower=any(v['p'][1]<hip[1]for v in polygon)\n"
     "                wrist_clip_study['eligiblePolygons']+=1;wrist_clip_study['lowerEligiblePolygons']+=int(is_lower)\n"
     "                is_changed=any(-.03-dot(sub(v['p'],wrist),direction)<0 for v in polygon)\n"
     "                wrist_clip_study['changedPolygons']+=int(is_changed);wrist_clip_study['lowerChangedPolygons']+=int(is_changed and is_lower)\n"
     "                polygon=skin_clip(polygon,lambda v:-.03-dot(sub(v['p'],wrist),direction))\n"
     "                wrist_clip_study['discardedPolygons']+=int(not polygon);wrist_clip_study['lowerDiscardedPolygons']+=int(not polygon and is_lower)"),
    ("    parts['bindArms']=bind_arms;result['characters'][character]=parts",
     "    parts['wristClipStudy']=wrist_clip_study\n    parts['bindArms']=bind_arms;result['characters'][character]=parts"),
]
reference_generator = original
for before, after in common_changes:
    reference_generator = substitute(reference_generator, before, after)


# Field coordinates are SOURCE-global Y and interpolated source centrelines.
# In particular foot_l and ball_l have distinct source origins, but neither
# supplies its own origin to this mapper: both use the foot_l ankle origin.
field = '''    lower_study = {'policy': 'one source-global spatial field for all lower influences', 'sides': {}}
    def lower_field(p):
        # Preserve the existing upper-body field.  At and above the source hip
        # the common map is the existing torso, including its cervical blend.
        if p[1] >= hip[1]:
            return torso_point(p, True, False)
        side = 'l' if p[0] >= 0 else 'r'
        sign = 1 if side == 'l' else -1
        hip_point, knee_point = source_bones['thigh_' + side]
        ankle_point = source_bones['calf_' + side][1]
        foot_start, foot_end = source_bones['foot_' + side]
        y = interpolate([[ankle_point[1], -.71], [knee_point[1], -.29], [hip_point[1], .17]], p[1])
        center_x = interpolate([[ankle_point[1], abs(ankle_point[0])], [knee_point[1], abs(knee_point[0])], [hip_point[1], abs(hip_point[0])]], p[1])
        center_z = interpolate([[ankle_point[1], ankle_point[2]], [knee_point[1], knee_point[2]], [hip_point[1], hip_point[2]]], p[1])
        progress = smooth(hip_point[1], knee_point[1], p[1])
        width_x = (.108 / hip[0]) * (1-progress) + .115*progress
        width_z = .14*(1-progress) + .115*progress
        # The correction vanishes at x=0, so left/right fields meet at the
        # crotch.  At each source leg centre it maps exactly to target x=.108.
        lateral = smooth(0, .85, abs(p[0])/max(.01, center_x))
        x = p[0]*width_x + sign*(.108-center_x*width_x)*lateral
        # Join the pre-existing torso at the hip without moving the upper
        # trunk.  Its small hip-Z offset fades out by the knee.
        hip_z = (hip_point[2]-pelvis[2])*.14
        z = (p[2]-center_z)*width_z + hip_z*(1-progress)
        leg = [x, y, z]
        along = unit(sub(foot_end, foot_start))
        front = unit(sub([0,0,1], mul(along, along[2])))
        across = unit(cross(front, along))
        if across[0] < 0: across = mul(across, -1)
        offset = sub(p, foot_start)
        foot_scale = .16/length(sub(foot_end, foot_start))
        foot = [sign*.108 + dot(offset, across)*.115,
                -.71 + dot(offset, front)*.115,
                dot(offset, along)*foot_scale]
        # A continuous source-space ankle band, before fitting.  There is no
        # rotation or correction applied to the already-fitted geometry.
        foot_amount = smooth(ankle_point[1]+.15, ankle_point[1]-.45, p[1])
        return mix(leg, foot, foot_amount)
    for lower_side in ['l','r']:
        h,k = source_bones['thigh_'+lower_side]
        a = source_bones['calf_'+lower_side][1]
        fs,fe = source_bones['foot_'+lower_side]
        lower_study['sides'][lower_side] = {'sourceHip':h,'sourceKnee':k,'sourceAnkle':a,
            'sourceFoot': [fs,fe], 'sourceBall':source_bones['ball_'+lower_side],
            'mappedHip':lower_field(h), 'mappedKnee':lower_field(k), 'mappedAnkle':lower_field(a),
            'mappedFootTail':lower_field(fe), 'mappedBallTail':lower_field(source_bones['ball_'+lower_side][1]),
            'footAlong':unit(sub(fe,fs)), 'footFront':unit(sub([0,0,1],mul(unit(sub(fe,fs)),unit(sub(fe,fs))[2]))),
            'footLongitudinalScale':.16/length(sub(fe,fs)), 'ankleSourceBlendY':[a[1]+.15,a[1]-.45]}
'''
if args.foot_policy=='native-global':
    field=substitute(field,
        "        foot_scale = .16/length(sub(foot_end, foot_start))\n"
        "        foot = [sign*.108 + dot(offset, across)*.115,\n"
        "                -.71 + dot(offset, front)*.115,\n"
        "                dot(offset, along)*foot_scale]",
        "        # Preserve the source's actual global vertical and forward axes.\n"
        "        # The native foot bone descends from ankle to toes; rotating its\n"
        "        # sloping long axis to horizontal incorrectly dorsiflexed the skin.\n"
        "        foot_scale = .16/(foot_end[2]-foot_start[2])\n"
        "        foot = [sign*.108 + offset[0]*.115,\n"
        "                -.71 + offset[1]*.115,\n"
        "                offset[2]*foot_scale]")
    field=substitute(field,"'footLongitudinalScale':.16/length(sub(fe,fs)), 'ankleSourceBlendY'",
        "'footPolicy':'native-global-upY-forwardZ', 'footLongitudinalScale':.16/(fe[2]-fs[2]), 'ankleSourceBlendY'")
corrected_generator = substitute(reference_generator, '    def mapped_point(p,name,clothing=False,lower_garment=False):',
                                 field + '    def mapped_point(p,name,clothing=False,lower_garment=False):')
corrected_generator = substitute(corrected_generator, "        mapped=target_bone(name)\n",
    "        mapped=target_bone(name)\n"
    "        if (not clothing or lower_garment) and (mapped in ['pelvis','torso'] and p[1]<hip[1] or mapped.startswith(('hip','knee','ankle'))):\n"
    "            return lower_field(p)\n")
corrected_generator = substitute(corrected_generator,
    "            if polygon and all(v['p'][0]*sign>shoulder[0]for v in polygon):",
    "            arm_ids={6,7,8,18} if suffix=='l' else {3,4,5,17}\n"
    "            if polygon and all(v['p'][0]*sign>shoulder[0]for v in polygon) and all(sum(w for bone,w in v['w'].items()if bone in arm_ids)>.5 for v in polygon):")
corrected_generator = substitute(corrected_generator, "    parts['bindArms']=bind_arms;result['characters'][character]=parts",
    "    parts['lowerbodyStudy']=lower_study\n    parts['bindArms']=bind_arms;result['characters'][character]=parts")


def run_generator(label, text):
    scratch = output / label
    for directory in ['tools', 'docs', 'art/characters', 'art/characters/native', 'game3d/src/data', 'game3d/public/textures/characters']:
        (scratch / directory).mkdir(parents=True, exist_ok=True)
    for name in ['tools/character_cast_master.py', 'docs/HUMAN-WARDROBE-SOURCES.json', 'art/characters/casting-master.json']:
        shutil.copy2(root / name, scratch / name)
    script = scratch / 'tools/prepare_character_wardrobe.py'
    script.write_text(text)
    command = [sys.executable, str(script), '--cache', str(cache)]
    run = subprocess.run(command, cwd=scratch, text=True, capture_output=True,
                         env={**os.environ, 'OPENBLAS_NUM_THREADS': '1'})
    (scratch / 'generator.log').write_text(run.stdout + run.stderr)
    if run.returncode:
        raise SystemExit('Isolated generator failed: ' + str(scratch / 'generator.log'))
    return json.loads((scratch / 'art/characters/native/legacy-wardrobe.json').read_text()), command


reference, reference_command = run_generator('generator-reference', reference_generator)
corrected, corrected_command = run_generator('generator-corrected', corrected_generator)
# Upper clothing is outside this lower-body study.  In particular Claire's
# hem sampler may react to changed pelvic sections.  Preserve that source top
# exactly rather than silently revising its tailoring in this isolated output.
for character in ['marc', 'claire']:
    corrected['characters'][character]['top'] = reference['characters'][character]['top']
    if 'buttons' in reference['characters'][character]:
        corrected['characters'][character]['buttons'] = reference['characters'][character]['buttons']


def signature(part, index):
    # Original source point disambiguates UV/weight tuples reused by distant
    # points.  The runtime UV/weights are included explicitly for transfer.
    return tuple(round(x, 10) for x in part['studySourcePosition'][index*3:index*3+3]) + \
           tuple(part['uv'][index*2:index*2+2]) + tuple(part['skinIndex'][index*4:index*4+4]) + \
           tuple(part['skinWeight'][index*4:index*4+4])


def geometry_report(part):
    p, indices = part['positions'], part['index']
    areas, edge_lengths = [], []
    for offset in range(0, len(indices), 3):
        points = [p[index*3:index*3+3] for index in indices[offset:offset+3]]
        a = [points[1][axis]-points[0][axis] for axis in range(3)]
        b = [points[2][axis]-points[0][axis] for axis in range(3)]
        cross = [a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2], a[0]*b[1]-a[1]*b[0]]
        areas.append(math.sqrt(sum(x*x for x in cross))*.5)
        for side in range(3):
            edge_lengths.append(math.dist(points[side], points[(side+1)%3]))
    groups = defaultdict(list)
    for index in range(len(p)//3):
        key = tuple(round(x, 9) for x in part['studySourcePosition'][index*3:index*3+3])
        groups[key].append(index)
    max_seam = max((math.dist(p[a*3:a*3+3], p[b*3:b*3+3])
                    for ids in groups.values() for a in ids for b in ids), default=0)
    # Geometric boundary graph after welding positional UV/normal duplicates.
    # It distinguishes restored source faces from a merely moved cut boundary.
    weld, runtime_to_weld, representatives = {}, [], []
    for index in range(len(p)//3):
        key = tuple(round(value, 6) for value in p[index*3:index*3+3])
        if key not in weld:
            weld[key] = len(representatives); representatives.append(index)
        runtime_to_weld.append(weld[key])
    edges = defaultdict(int)
    for offset in range(0, len(indices), 3):
        triangle = [runtime_to_weld[index] for index in indices[offset:offset+3]]
        for side in range(3):
            a,b = triangle[side],triangle[(side+1)%3]
            if a != b:
                edges[tuple(sorted((a,b)))] += 1
    adjacency = defaultdict(set)
    for (a,b),count in edges.items():
        if count == 1:
            adjacency[a].add(b); adjacency[b].add(a)
    pending, boundaries = set(adjacency), []
    while pending:
        stack = [pending.pop()]; component = set(stack)
        while stack:
            for vertex in adjacency[stack.pop()]:
                if vertex in pending:
                    pending.remove(vertex); component.add(vertex); stack.append(vertex)
        points = [p[representatives[index]*3:representatives[index]*3+3] for index in component]
        source_points = [part['studySourcePosition'][representatives[index]*3:representatives[index]*3+3] for index in component]
        boundaries.append({'vertices': len(component),
            'edges': sum(len(adjacency[index]) for index in component)//2,
            'degreeRange': [min(len(adjacency[index]) for index in component),max(len(adjacency[index]) for index in component)],
            'meanPosition': [sum(point[axis] for point in points)/len(points) for axis in range(3)],
            'bounds': [[min(point[axis] for point in points),max(point[axis] for point in points)] for axis in range(3)],
            'sourceBounds': [[min(point[axis] for point in source_points),max(point[axis] for point in source_points)] for axis in range(3)]})
    boundaries.sort(key=lambda item: item['meanPosition'][1],reverse=True)
    return {'vertices': len(p)//3, 'triangles': len(indices)//3,
            'bounds': [[min(p[axis::3]), max(p[axis::3])] for axis in range(3)],
            'minimumTriangleArea': min(areas), 'zeroAreaTriangles': sum(a < 1e-14 for a in areas),
            'maximumEdgeLength': max(edge_lengths), 'coincidentSourceGroups': sum(len(ids)>1 for ids in groups.values()),
            'maximumCoincidentSourcePositionGap': max_seam,
            'boundaryComponents': boundaries, 'nonManifoldGeometricEdges': sum(count>2 for count in edges.values())}


transfer = {'schema': 1, 'kind': 'lower-body-source-position-transfer', 'characters': {}}
report = {'schema': 1, 'kind': 'isolated-common-lower-body-retarget-study', 'status': 'EXPORTED_NOT_ARTISTICALLY_APPROVED',
          'physicalProxy': 'unchanged: exact 19-entry render palette and original runtime weights',
          'sourceBoneNames': [bone['name'] for bone in json.loads((cache/'rig.json').read_text())['bones']],
          'policy': 'one global-Y/centreline field; one foot_l origin for foot_l and ball_l; no post-fit rotation',
          'footPolicy':args.foot_policy,
          'commands': [reference_command, corrected_command], 'characters': {},
          'sourceGeneratorSHA256': hashlib.sha256(original.encode()).hexdigest(),
          'correctedGeneratorSHA256': hashlib.sha256(corrected_generator.encode()).hexdigest(),
          'sources': verified}
assert reference['bones'] == corrected['bones'] and len(corrected['bones']) == 19
for character in ['marc', 'claire']:
    old, new = reference['characters'][character], corrected['characters'][character]
    assert old['bindArms'] == new['bindArms']
    actor_transfer, actor_report = {}, {'landmarks': new['lowerbodyStudy'], 'parts': {},
        'wristClip': {'reference':old['wristClipStudy'],'corrected':new['wristClipStudy']}}
    hip_y = new['lowerbodyStudy']['sides']['l']['sourceHip'][1]
    for part in ['chest', 'bottom']:
        a, b = old[part], new[part]
        lookup = defaultdict(list)
        for index in range(len(b['positions'])//3):
            lookup[signature(b, index)].append(index)
        records, unmatched, used, moved, max_move, upper_move = [], [], set(), 0, 0, 0
        maximum_changed_source_y = None
        for index in range(len(a['positions'])//3):
            matches = lookup.get(signature(a, index), [])
            if not matches:
                unmatched.append({'originalRuntimeVertex':index,'sourcePosition':a['studySourcePosition'][index*3:index*3+3],
                    'uv':a['uv'][index*2:index*2+2], 'skinIndex':a['skinIndex'][index*4:index*4+4],
                    'skinWeight':a['skinWeight'][index*4:index*4+4], 'originalPosition':a['positions'][index*3:index*3+3],
                    'reason':'obsolete source clipping/interpolation tuple; do not fill the hole with a delta'})
                continue
            used.update(matches)
            positions = [b['positions'][i*3:i*3+3] for i in matches]
            if any(math.dist(positions[0], p) > 1e-8 for p in positions[1:]):
                raise RuntimeError('Ambiguous tuple position: '+character+'/'+part+'/'+str(index))
            before, after = a['positions'][index*3:index*3+3], positions[0]
            distance = math.dist(before, after)
            source = a['studySourcePosition'][index*3:index*3+3]
            if source[1] >= hip_y:
                upper_move = max(upper_move, distance)
            if distance > 1e-8:
                moved += 1; max_move = max(max_move, distance)
                maximum_changed_source_y = max(maximum_changed_source_y if maximum_changed_source_y is not None else source[1],source[1])
            records.append({'originalRuntimeVertex': index, 'correctedRuntimeVertices': matches,
                'sourcePosition': source, 'uv': a['uv'][index*2:index*2+2],
                'skinIndex': a['skinIndex'][index*4:index*4+4], 'skinWeight': a['skinWeight'][index*4:index*4+4],
                'originalPosition': before, 'position': after, 'belowSourceHip': source[1] < hip_y})
        new_vertices = [{'correctedRuntimeVertex':index,'sourcePosition':b['studySourcePosition'][index*3:index*3+3],
            'uv':b['uv'][index*2:index*2+2], 'skinIndex':b['skinIndex'][index*4:index*4+4],
            'skinWeight':b['skinWeight'][index*4:index*4+4], 'position':b['positions'][index*3:index*3+3]}
            for index in range(len(b['positions'])//3) if index not in used]
        actor_transfer[part] = {'matchedOriginalTuples':records,'obsoleteOriginalClippingTuples':unmatched,
            'restoredSourceVertices':new_vertices,'requiresLowerTopologyMigration':bool(unmatched or new_vertices or a['index']!=b['index'])}
        actor_report['parts'][part] = {'reference': geometry_report(a), 'corrected': geometry_report(b),
            'movedOriginalVertices': moved, 'maximumPositionChange': max_move,
            'maximumChangeAtOrAboveSourceHip': upper_move,
            'maximumChangedSourceY':maximum_changed_source_y,
            'matchedOriginalTuples':len(records),'obsoleteOriginalClippingTuples':len(unmatched),'restoredSourceVertices':len(new_vertices),
            'indexUnchanged': a['index'] == b['index'], 'uvUnchanged': a['uv'] == b['uv'],
            'skinIndexUnchanged': a['skinIndex'] == b['skinIndex'], 'skinWeightUnchanged': a['skinWeight'] == b['skinWeight']}
    actor_report['topExact'] = all(old['top'][key] == new['top'][key] for key in ['positions','uv','index','skinIndex','skinWeight'])
    assert new['wristClipStudy']['lowerChangedPolygons']==0,'Arm-only wrist trim must never cut lower polygons'
    assert actor_report['topExact'],'Upper clothing must remain outside this lower-body study'
    transfer['characters'][character] = actor_transfer
    report['characters'][character] = actor_report

new_wardrobe = output / 'lowerbody-wardrobe-study.json'
new_wardrobe.write_text(json.dumps(corrected, separators=(',', ':'))+'\n')
(output / 'reference-fullbody-wardrobe-study.json').write_text(json.dumps(reference, separators=(',', ':'))+'\n')
(output / 'lowerbody-position-transfer.json').write_text(json.dumps(transfer, separators=(',', ':'))+'\n')
report['outputSHA256'] = hashlib.sha256(new_wardrobe.read_bytes()).hexdigest()
report['transferSHA256'] = hashlib.sha256((output/'lowerbody-position-transfer.json').read_bytes()).hexdigest()
(output / 'study-report.json').write_text(json.dumps(report, indent=2)+'\n')
print(json.dumps({'output': str(output), 'outputSHA256': report['outputSHA256'],
                  'characters': {name: {'topExact': data['topExact'], 'parts': {
                      part: {key: value for key,value in p.items() if key not in ['reference','corrected']}
                      for part,p in data['parts'].items()}} for name,data in report['characters'].items()},
                  'runtimeModified': False}))
