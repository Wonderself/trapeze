"""Author four longitudinal forearm roll stations in a saved 21-bone source.

This source-only operation changes native body skin weights, never geometry,
the physical rig, the hands, garments, source bind matrices or their metadata.
The endpoint is the actor's actual non-planar 44-point native wrist boundary.
Run only after the pipeline has migrated the authoritative source palette.
"""
import argparse
from collections import Counter, defaultdict
import hashlib
import json
import math
from pathlib import Path
import sys

import bpy
from mathutils import Matrix, Vector


def sha(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def digest(value):
    return hashlib.sha256(json.dumps(value, sort_keys=True, separators=(',', ':')).encode()).hexdigest()


def runtime(co):
    return Vector((co.x, co.z, -co.y))


def matrix(values):
    return Matrix([values[row::4] for row in range(4)])


def weight_map(obj, vertex):
    return {obj.vertex_groups[g.group].name: float(g.weight) for g in vertex.groups}


def geometry_state(obj):
    mesh = obj.data
    mesh.calc_loop_triangles()
    return {
        'positions': [list(v.co) for v in mesh.vertices],
        'triangles': [list(t.vertices) for t in mesh.loop_triangles],
        'polygons': [list(p.vertices) for p in mesh.polygons],
        'loopVertices': [loop.vertex_index for loop in mesh.loops],
        'uv': [(layer.name, [list(item.uv) for item in layer.data]) for layer in mesh.uv_layers],
        'cornerNormals': [list(item.vector) for item in mesh.corner_normals],
        'smooth': [p.use_smooth for p in mesh.polygons],
        'edges': [(e.use_seam, e.use_edge_sharp) for e in mesh.edges],
        'matrix': [list(row) for row in obj.matrix_world],
        'keys': [(key.name, [list(v.co) for v in key.data])
                 for key in mesh.shape_keys.key_blocks] if mesh.shape_keys else [],
        'groupNames': [group.name for group in obj.vertex_groups],
    }


def boundary_loops(mesh):
    counts = Counter(tuple(sorted((poly.vertices[i], poly.vertices[(i+1) % len(poly.vertices)])))
                     for poly in mesh.polygons for i in range(len(poly.vertices)))
    neighbours = defaultdict(set)
    for (a, b), count in counts.items():
        if count > 2:
            raise RuntimeError('Non-manifold body cannot be reweighted silently')
        if count == 1:
            neighbours[a].add(b)
            neighbours[b].add(a)
    if any(len(near) != 2 for near in neighbours.values()):
        raise RuntimeError('Body boundary must consist of simple closed contours')
    pending, result = set(neighbours), []
    while pending:
        start = min(pending)
        ordered, previous, current = [], None, start
        while current not in ordered:
            ordered.append(current)
            following = next(v for v in sorted(neighbours[current]) if v != previous)
            previous, current = current, following
        if current != start:
            raise RuntimeError('A body boundary did not close')
        pending.difference_update(ordered)
        result.append(ordered)
    return result


def smoother(t):
    t = max(0., min(1., t))
    return t*t*(3-2*t)


def station_weights(t):
    """Only adjacent stations mix; each transition has zero end derivative."""
    scaled = max(0., min(1., t))*3
    first = min(2, int(math.floor(scaled)))
    amount = smoother(scaled-first)
    result = [0., 0., 0., 0.]
    result[first], result[first+1] = 1-amount, amount
    return result


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--output', required=True)
    parser.add_argument('--report')
    parser.add_argument('--expected-source-sha256')
    parser.add_argument('--fit-map-parent', help='Original unchanged-geometry source whose artist maps the palette seed inherits')
    args = parser.parse_args(sys.argv[sys.argv.index('--')+1:])
    source, destination = Path(bpy.data.filepath).resolve(), Path(args.output).resolve()
    if not source.is_file() or destination.exists() or source == destination:
        raise RuntimeError('A saved input and a new output source are required')
    source_sha = sha(source)
    map_parent = Path(args.fit_map_parent).resolve() if args.fit_map_parent else source
    parent_maps = {suffix: map_parent.with_suffix(suffix)
                   for suffix in ['.fit-map.json', '.bottom-fit-map.json']}
    if any(not path.exists() for path in parent_maps.values()):
        raise RuntimeError('Both original artist maps must exist before authoring any weights')
    if args.expected_source_sha256 and source_sha != args.expected_source_sha256:
        raise RuntimeError('The migrated input source hash has changed')
    text = bpy.data.texts['BRIGHT_HUMAN_BASELINE.json']
    baseline_string = text.as_string()
    baseline = json.loads(baseline_string)
    character = baseline['character']
    names = [entry['name'] for entry in baseline['bones']]
    if len(names) != 21 or names[19:] != ['forearmProximalNegative', 'forearmProximalPositive']:
        raise RuntimeError('Pipeline-authored 21-entry palette is required before weight authoring')
    expected = {4: 'elbowNegative', 5: 'wristNegative', 7: 'elbowPositive',
                8: 'wristPositive', 17: 'forearmTwistNegative', 18: 'forearmTwistPositive'}
    if any(names[index] != name for index, name in expected.items()):
        raise RuntimeError('The original nineteen-entry palette prefix was not preserved')
    for new, old in [(19, 4), (20, 7)]:
        if baseline['bones'][new]['bindMatrix'] != baseline['bones'][old]['bindMatrix']:
            raise RuntimeError('New proximal bind frame must exactly duplicate its lower-arm frame')
    meshes = {obj.name: obj for obj in bpy.data.objects if obj.type == 'MESH'}
    body = meshes['bright.chest']
    before_geometry = {name: digest(geometry_state(obj)) for name, obj in meshes.items()}
    before_weights = {name: [weight_map(obj, v) for v in obj.data.vertices]
                      for name, obj in meshes.items()}
    if any(group.name not in names for group in body.vertex_groups):
        raise RuntimeError('Unexpected body influence outside the authored palette')
    if set(group.name for group in body.vertex_groups) != set(names):
        raise RuntimeError('Pipeline seed must declare all twenty-one vertex groups')
    loops = boundary_loops(body.data)
    expected_neck = 94 if character == 'marc' else 96
    if sorted(map(len, loops)) != [44, 44, expected_neck]:
        raise RuntimeError('Only the exact native head and two wrist boundaries may remain')
    report = {'schema': 1, 'kind': 'authored-forearm-four-roll-stations',
              'character': character, 'renderRigVersion': 21,
              'source': str(source), 'sourceSHA256': source_sha,
              'stationFractions': [0., 1/3, 2/3, 1.],
              'interpolation': 'Adjacent stations only, cubic smoothstep C1; unchanged non-forearm mass',
              'positionsUVNormalsTrianglesBindHandsUnchanged': True,
              'physicalProxyChanged': False, 'sides': []}
    updates, changed_vertices = {}, set()
    for side, suffix, sign, chain in [(0, 'Negative', -1, [19, 4, 17, 5]),
                                      (1, 'Positive', 1, [20, 7, 18, 8])]:
        interface = next(item for item in baseline['wristInterface']['sides'] if item['side'] == side)
        frame = matrix(interface['handLocalToSourceBodyBind'])
        inverse = frame.inverted()
        ring = next(loop for loop in loops if len(loop) == 44 and
                    sum(runtime(body.data.vertices[v].co).x for v in loop)/44*sign > .45)
        ring_set = set(ring)
        local_ring = [inverse @ runtime(body.data.vertices[v].co) for v in ring]
        elbow = matrix(baseline['bones'][chain[1]]['bindMatrix']).translation
        elbow_y = (inverse @ elbow).y
        center_x = sum(p.x for p in local_ring)/44
        center_z = sum(p.z for p in local_ring)/44
        angular = sorted((math.atan2(p.z-center_z, p.x-center_x), p.y) for p in local_ring)

        def wrist_end_y(point):
            angle = math.atan2(point.z-center_z, point.x-center_x)
            for i, (left, y0) in enumerate(angular):
                right, y1 = angular[(i+1) % 44]
                if i == 43:
                    right += math.tau
                value = angle if angle >= left else angle+math.tau
                if left <= value <= right:
                    amount = (value-left)/(right-left)
                    return y0*(1-amount)+y1*amount
            raise RuntimeError('No angular sector on actual wrist contour')

        old_names = {names[i] for i in chain[1:]}
        affected, maximum_influences, max_sum_error = [], 0, 0.
        for vertex in body.data.vertices:
            old = before_weights[body.name][vertex.index]
            if old.get(names[chain[0]], 0) > 1e-8:
                raise RuntimeError('Do not run the four-station author twice')
            mass = sum(old.get(name, 0.) for name in old_names)
            if mass <= 1e-8:
                continue
            point = inverse @ runtime(vertex.co)
            endpoint = wrist_end_y(point)
            span = endpoint-elbow_y
            if not .30 < span < .36:
                raise RuntimeError('Actual native forearm span is outside its measured source range')
            fraction = (point.y-elbow_y)/span
            if vertex.index in ring_set:
                if abs(old.get(names[chain[-1]], 0)-1) > 1e-7 or mass < .999999:
                    raise RuntimeError('The exact native hand border must already follow its wrist helper')
                fraction = 1.
            new = {name: value for name, value in old.items() if name not in old_names}
            for index, amount in zip(chain, station_weights(fraction)):
                if amount*mass > 1e-9:
                    new[names[index]] = amount*mass
            positive = {name: value for name, value in new.items() if value > 1e-8}
            if len(positive) > 4:
                raise RuntimeError('Four-station field exceeds four influences; no pruning is allowed')
            if abs(sum(new.values())-sum(old.values())) > 1e-12:
                raise RuntimeError('Forearm mass transport is not conservative')
            if abs(sum(new.values())-1) > 1e-6 or any(value < 0 for value in new.values()):
                raise RuntimeError('Source influence simplex is invalid')
            if vertex.index in updates:
                raise RuntimeError('A body vertex cannot belong to both forearm fields')
            updates[vertex.index] = new
            changed_vertices.add(vertex.index)
            affected.append({'vertex': vertex.index, 'fraction': fraction, 'span': span,
                             'old': old, 'new': new})
            maximum_influences = max(maximum_influences, len(positive))
            max_sum_error = max(max_sum_error, abs(sum(new.values())-1))
        report['sides'].append({'side': side, 'stationBoneIndices': chain,
            'stationBoneNames': [names[i] for i in chain], 'elbowHandLocalY': elbow_y,
            'wristContourHandLocalY': [min(p.y for p in local_ring), max(p.y for p in local_ring)],
            'actualSpanMetres': [min(p.y-elbow_y for p in local_ring), max(p.y-elbow_y for p in local_ring)],
            'wristBoundaryVertices': 44, 'boundaryWristWeight': 1,
            'modifiedMasterVertices': len(affected), 'maximumInfluences': maximum_influences,
            'maximumWeightSumError': max_sum_error,
            'fieldSHA256': digest(affected)})

    # All checks above finish before mutation. Garments and hands are untouched.
    chain_names = {names[i] for i in [4, 5, 7, 8, 17, 18, 19, 20]}
    for part in ['bright.top', 'bright.bottom']:
        if any(any(values.get(name, 0) > 1e-8 for name in chain_names)
               for values in before_weights[part]):
            raise RuntimeError('A garment unexpectedly requires a corresponding forearm weight field')
    for index, new in updates.items():
        old = before_weights[body.name][index]
        for name in chain_names:
            group = body.vertex_groups[name]
            if name in old:
                group.remove([index])
            if new.get(name, 0) > 0:
                group.add([index], new[name], 'REPLACE')
    for name, obj in meshes.items():
        if digest(geometry_state(obj)) != before_geometry[name]:
            raise RuntimeError('Weight authoring changed source geometry, UVs, normals, keys or transforms: '+name)
        after = [weight_map(obj, v) for v in obj.data.vertices]
        if name != body.name and after != before_weights[name]:
            raise RuntimeError('An object other than the native body was reweighted: '+name)
        if name == body.name:
            for index, (old, new) in enumerate(zip(before_weights[name], after)):
                if index not in changed_vertices and old != new:
                    raise RuntimeError('A vertex outside the measured forearm field changed')
                for group in old.keys() | new.keys():
                    if group not in chain_names and old.get(group, 0) != new.get(group, 0):
                        raise RuntimeError('An influence outside forearm stations changed')
                if sum(value > 1e-8 for value in new.values()) > 4 or abs(sum(new.values())-1) > 1e-6:
                    raise RuntimeError('Stored Float32 skin weights violate the source simplex')
    if text.as_string() != baseline_string:
        raise RuntimeError('The pipeline palette/bind baseline changed during weight authoring')
    report['geometryHashes'] = before_geometry
    report['nativeBodyModifiedMasterVertices'] = len(changed_vertices)
    report['garmentsHeadHairHandsExact'] = True
    old_report = bpy.data.texts.get('BRIGHT_HUMAN_FOREARM_STATIONS.json')
    if old_report:
        bpy.data.texts.remove(old_report)
    previous_report = bpy.data.texts.get('BRIGHT_HUMAN_FOREARM_STATIONS.json')
    if previous_report:
        bpy.data.texts.remove(previous_report)
    report_text = bpy.data.texts.new('BRIGHT_HUMAN_FOREARM_STATIONS.json')
    report_text.write(json.dumps(report, separators=(',', ':')))
    body['bright_forearm_weight_policy'] = '21-palette; measured actor wrist contour; four C1 longitudinal roll stations'
    destination.parent.mkdir(parents=True, exist_ok=True)
    bpy.context.preferences.filepaths.save_version = 0
    bpy.ops.wm.save_as_mainfile(filepath=str(destination), compress=True)
    if sha(source) != source_sha:
        raise RuntimeError('Immutable migrated input source changed')
    report['destination'] = str(destination)
    report['destinationSHA256'] = sha(destination)
    maps = {}
    for suffix in ['.fit-map.json', '.bottom-fit-map.json']:
        parent = parent_maps[suffix]
        target = destination.with_suffix(suffix)
        if target.exists():
            raise RuntimeError('Refusing to overwrite a fit map')
        data = json.loads(parent.read_text())
        data['sourceBlendSHA256'] = report['destinationSHA256']
        data['forearmWeightSourceParent'] = {'blend': str(source), 'blendSHA256': source_sha,
            'mapParent': str(map_parent), 'mapSHA256': sha(parent),
            'positionsUVNormalsTrianglesBarycentricsExact': True}
        target.write_text(json.dumps(data, separators=(',', ':'))+'\n')
        maps[suffix] = str(target)
    report['fitMaps'] = maps
    path = Path(args.report).resolve() if args.report else destination.with_suffix('.forearm-stations.json')
    path.write_text(json.dumps(report, indent=2)+'\n')
    print(json.dumps(report), flush=True)


if __name__ == '__main__':
    main()
