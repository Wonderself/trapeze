"""Fit the existing hair cards outside the actual sculpted skull, CPU only.

No scalp mask, altered skin, hidden triangle or new topology is introduced.
The same structural correction moves Basis and Air inertia, preserving their
source secondary-motion difference. Face positions, four keys and attachments
are hashed before/after and must remain exact.
"""
import argparse
from collections import Counter, defaultdict
import hashlib
import json
import math
from pathlib import Path
import sys

import bpy
from mathutils import Vector
from mathutils.bvhtree import BVHTree


def digest(value):
    return hashlib.sha256(json.dumps(value, separators=(',', ':')).encode()).hexdigest()


def coordinates(data):
    return [list(item.co) for item in data]


def head_witness(head):
    mesh = head.data
    return {
        'keys': {key.name: coordinates(key.data) for key in mesh.shape_keys.key_blocks},
        'index': [list(poly.vertices) for poly in mesh.polygons],
        'uv': [list(loop.uv) for loop in mesh.uv_layers.active.data],
        'matrix': [list(row) for row in head.matrix_world],
        'landmarks': {obj.name: list(obj.location) for obj in bpy.data.objects if obj.parent == head},
    }


def sampled_barycentric(a, b, c):
    length = max((a-b).length, (b-c).length, (c-a).length)
    count = max(2, min(8, math.ceil(length/.022)))
    yield (1/3, 1/3, 1/3)
    for i in range(count+1):
        for j in range(count-i+1):
            yield (i/count, j/count, (count-i-j)/count)


def run():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--output', required=True)
    parser.add_argument('--report', required=True)
    parser.add_argument('--clearance', type=float, default=.0012)
    parser.add_argument('--iterations', type=int, default=20)
    parser.add_argument('--region', choices=['frontal', 'temples'], default='frontal')
    parser.add_argument('--diagnostic-only', action='store_true')
    parser.add_argument('--maximum-move', type=float, default=.025)
    parser.add_argument('--overwrite', action='store_true')
    args = parser.parse_args(sys.argv[sys.argv.index('--')+1:])
    target = Path(args.output).resolve()
    if target.exists() and not args.overwrite and not args.diagnostic_only:
        raise SystemExit('Refusing to overwrite candidate '+str(target))
    if not .0005 <= args.clearance <= .003:
        raise SystemExit('Use a small authored stand-off, not a globally inflated helmet')
    head = bpy.data.objects['bright.head']
    hair = bpy.data.objects['bright.hair']
    before_head = digest(head_witness(head))
    source_file = Path(bpy.data.filepath)
    source_sha = hashlib.sha256(source_file.read_bytes()).hexdigest()
    head_keys = head.data.shape_keys.key_blocks
    basis = [item.co.copy() for item in head_keys['Basis'].data]
    deltas = {name: [item.co-base for item, base in zip(head_keys[name].data, basis)]
              for name in ['Blink', 'Expression', 'Effort', 'Relief']}
    indices = [tuple(poly.vertices) for poly in head.data.polygons]
    edge_count = Counter(tuple(sorted((face[i], face[(i+1)%3]))) for face in indices for i in range(3))
    adjacency = defaultdict(list)
    for (a, b), count in edge_count.items():
        if count == 1:
            adjacency[a].append(b)
            adjacency[b].append(a)
    assert all(len(neighbours) == 2 for neighbours in adjacency.values()), 'Skull boundary must be a genuine closed ring'
    pending = set(adjacency)
    boundary_loops = []
    while pending:
        first = next(iter(pending))
        loop, previous, current = [first], -1, first
        while True:
            following = next(item for item in adjacency[current] if item != previous)
            previous, current = current, following
            if current == first:
                break
            loop.append(current)
        pending.difference_update(loop)
        boundary_loops.append(loop)
    trees = []
    for blink in [0, 1]:
        for expression in [.12, .30]:
            for effort in [0, 1]:
                for relief in [0, 1]:
                    weights = [blink, expression, effort, relief]
                    points = [base.copy() for base in basis]
                    for name, weight in zip(['Blink', 'Expression', 'Effort', 'Relief'], weights):
                        for i, delta in enumerate(deltas[name]):
                            points[i] += delta*weight
                    surface = BVHTree.FromPolygons(points, indices, all_triangles=True)
                    closed_points, closed_faces = [p.copy() for p in points], list(indices)
                    for loop in boundary_loops:
                        center = sum((points[i] for i in loop), Vector((0, 0, 0)))/len(loop)
                        center_id = len(closed_points)
                        closed_points.append(center)
                        closed_faces.extend((loop[i], loop[(i+1)%len(loop)], center_id) for i in range(len(loop)))
                    trees.append((surface, BVHTree.FromPolygons(closed_points, closed_faces, all_triangles=True)))
    hair_to_head = head.matrix_world.inverted() @ hair.matrix_world
    head_to_hair = hair_to_head.inverted()
    keys = hair.data.shape_keys.key_blocks if hair.data.shape_keys else []
    arrays = [(key.name, key.data) for key in keys] if keys else [('Basis', hair.data.vertices)]
    points = [[hair_to_head @ item.co for item in data] for name, data in arrays]
    original = [[point.copy() for point in state] for state in points]
    triangles = [tuple(poly.vertices) for poly in hair.data.polygons]
    triangle_uv = [[hair.data.uv_layers.active.data[i].uv.copy() for i in poly.loop_indices] for poly in hair.data.polygons]
    image = next(node.image for node in hair.active_material.node_tree.nodes if node.type == 'TEX_IMAGE' and node.image)
    width, height = image.size
    pixels = list(image.pixels)
    assert width > 0 and height > 0, 'Use the real packed native hair atlas'

    def alpha_at(face, bary):
        uv = sum((value*weight for value, weight in zip(triangle_uv[face], bary)), Vector((0, 0)))
        x = round(max(0, min(1, uv.x))*(width-1))
        y = round(max(0, min(1, uv.y))*(height-1))
        # A conservative neighbourhood includes filtered fibre edges. The
        # existing alpha bytes/UVs are never edited or used to hide a defect.
        central = pixels[(y*width+x)*4+3]
        conservative = max(pixels[(max(0, min(height-1, y+dy))*width+max(0, min(width-1, x+dx)))*4+3]
                           for dx in [-1, 0, 1] for dy in [-1, 0, 1])
        return central, conservative

    def has_rendered_hair(face, bary):
        return alpha_at(face, bary)[1] >= .15

    rendered_roots = set()
    for face, ids in enumerate(triangles):
        for corner, vertex in enumerate(ids):
            if has_rendered_hair(face, tuple(1 if k == corner else 0 for k in range(3))):
                rendered_roots.add(vertex)
    changes = [Vector((0, 0, 0)) for _ in points[0]]
    # The rejected defect is the newly edited frontal scalp. Existing cards
    # behind the ears are underlays, not a surface that should be pushed over
    # the pinna. Preserve those regions and constrain the actual forelock.
    def frontal_scalp(point):
        if args.region == 'temples':
            # Blender(x,-z,y). The lateral cranial band is ABOVE the pinna;
            # original ear/nape underlays and the frontal repair stay intact.
            return abs(point.x) >= .105 and .105 <= point.z <= .255 and -.08 <= -point.y <= .065
        return point.z >= .065 and -point.y >= .045

    if args.region == 'temples':
        eligible = {i for i, point in enumerate(original[0])
                    if abs(point.x) >= .075 and .080 <= point.z <= .28 and -.105 <= -point.y <= .09}
    else:
        eligible = {i for i, point in enumerate(original[0]) if point.z >= .065 or -point.y >= .045}
    parity_direction = Vector((.371, .617, .694)).normalized()

    def inside(closed, point):
        start, count = point.copy(), 0
        for _ in range(40):
            location, normal, face, distance = closed.ray_cast(start, parity_direction, 2)
            if location is None:
                return bool(count % 2)
            count += 1
            start = location+parity_direction*.000001
        raise RuntimeError('Ambiguous skull-volume ray; do not invent an exterior classification')

    def deficit(point):
        worst = None
        for tree, closed in trees:
            nearest, normal, face, distance = tree.find_nearest(point)
            if nearest is None:
                raise RuntimeError('No real skull surface found')
            enclosed = inside(closed, point) if distance > 1e-9 else False
            signed = -distance if enclosed else distance
            direction = ((nearest-point) if enclosed else (point-nearest)).normalized() if distance > 1e-9 else normal
            value = args.clearance-signed
            if worst is None or value > worst[0]:
                worst = (value, direction, signed, distance)
        return worst

    def move(vertex, delta):
        changes[vertex] += delta
        for state in points:
            state[vertex] += delta

    def measure():
        result = {'minimumSigned': math.inf, 'minimumDistance': math.inf, 'violations': 0,
                  'negativeOpaqueSamples': 0, 'testedHeadSurfaceQueries': 0, 'examples': [],
                  'sourceWindBlends': [0, .25, .5, .75, 1] if len(points) == 2 else None}
        states = [(arrays[index][0], state) for index, state in enumerate(points)]
        if len(points) == 2:
            for blend in [.25, .5, .75]:
                states.append(('Air inertia '+str(blend), [a.lerp(b, blend) for a, b in zip(points[0], points[1])]))
        for key_name, state in states:
            for face, ids in enumerate(triangles):
                for bary in sampled_barycentric(*(state[i] for i in ids)):
                    if not has_rendered_hair(face, bary):
                        continue
                    reference = sum((original[0][i]*w for i, w in zip(ids, bary)), Vector((0, 0, 0)))
                    if not frontal_scalp(reference):
                        continue
                    point = sum((state[i]*w for i, w in zip(ids, bary)), Vector((0, 0, 0)))
                    amount, normal, signed, distance = deficit(point)
                    result['testedHeadSurfaceQueries'] += len(trees)
                    result['minimumSigned'] = min(result['minimumSigned'], signed)
                    result['minimumDistance'] = min(result['minimumDistance'], distance)
                    alpha = alpha_at(face, bary)[0]
                    if signed < 0 and alpha >= .33:
                        result['negativeOpaqueSamples'] += 1
                    if signed < args.clearance-.00005:
                        result['violations'] += 1
                        if len(result['examples']) < 30 or signed < min(e['signed'] for e in result['examples']):
                            result['examples'].append({'key': key_name, 'face': face, 'bary': bary,
                                                       'signed': signed, 'nativeAlphaAtSample': alpha,
                                                       'runtimePoint': [point.x, point.z, -point.y]})
                            result['examples'] = sorted(result['examples'], key=lambda e: e['signed'])[:30]
        return result

    before = measure()
    print(json.dumps({'beforeHairFit': before}), flush=True)
    if args.diagnostic_only:
        report = {'schema': 1, 'kind': 'readonly-local-hair-skull-diagnostic', 'source': str(source_file),
                  'sourceSHA256': source_sha, 'region': args.region, 'measurement': before,
                  'headWitnessSHA256': before_head, 'sourceChanged': False, 'uvChanged': False,
                  'alphaChanged': False, 'nativeRuntimeAlphaTest': .33,
                  'interpretation': 'Negative signed stand-off at native alpha>=.33 proves opaque hair triangles cross the actual sculpted skull; it is not an alpha-only gap.'}
        destination = Path(args.report)
        destination.parent.mkdir(parents=True, exist_ok=True)
        destination.write_text(json.dumps(report, indent=2)+'\n')
        print(json.dumps(report), flush=True)
        return

    history = []
    for iteration in range(args.iterations):
        corrections = 0
        maximum = 0.0
        # Direct roots first; all targets receive exactly the same move.
        for state in points:
            for vertex in range(len(state)):
                if vertex not in rendered_roots or not frontal_scalp(original[0][vertex]):
                    continue
                amount, normal, signed, distance = deficit(state[vertex])
                if amount > .000025:
                    move(vertex, normal*(amount+.000015))
                    corrections += 1
                    maximum = max(maximum, amount)
        # True faces matter: an outside vertex can still leave a card chord
        # through the curved skull. A local projection solves those samples.
        for face, ids in enumerate(triangles):
            for state in points:
                samples = list(sampled_barycentric(*(state[i] for i in ids)))
                for bary in samples:
                    if not has_rendered_hair(face, bary):
                        continue
                    reference = sum((original[0][i]*w for i, w in zip(ids, bary)), Vector((0, 0, 0)))
                    if not frontal_scalp(reference):
                        continue
                    point = sum((state[i]*w for i, w in zip(ids, bary)), Vector((0, 0, 0)))
                    amount, normal, signed, distance = deficit(point)
                    if amount <= .000025:
                        continue
                    denominator = sum(w*w for i, w in zip(ids, bary) if i in eligible)
                    if denominator < 1e-8:
                        raise RuntimeError('Scalp face has no editable source support')
                    delta = normal*(amount+.000015)
                    for vertex, weight in zip(ids, bary):
                        if weight and vertex in eligible:
                            move(vertex, delta*(weight/denominator))
                    corrections += 1
                    maximum = max(maximum, amount)
        history.append({'iteration': iteration, 'constraintsMoved': corrections, 'largestDeficit': maximum})
        print(json.dumps({'hairFitIteration': iteration, 'constraintsMoved': corrections, 'largestDeficit': maximum}), flush=True)
        if not corrections:
            break
    minimum_signed = math.inf
    minimum_distance = math.inf
    violations = 0
    tested = 0
    examples = []
    for key_index, state in enumerate(points):
        for face, ids in enumerate(triangles):
            for bary in sampled_barycentric(*(state[i] for i in ids)):
                if not has_rendered_hair(face, bary):
                    continue
                reference = sum((original[0][i]*w for i, w in zip(ids, bary)), Vector((0, 0, 0)))
                if not frontal_scalp(reference):
                    continue
                point = sum((state[i]*w for i, w in zip(ids, bary)), Vector((0, 0, 0)))
                amount, normal, signed, distance = deficit(point)
                tested += len(trees)
                minimum_signed = min(minimum_signed, signed)
                minimum_distance = min(minimum_distance, distance)
                if signed < args.clearance-.00005:
                    violations += 1
                    if len(examples) < 20:
                        examples.append({'key': arrays[key_index][0], 'face': face, 'bary': bary, 'signed': signed})
    maximum_move = max(delta.length for delta in changes)
    print(json.dumps({'hairFitMaximumMove': maximum_move, 'worstVertices': [
        {'vertex': i, 'move': changes[i].length, 'originalRuntime': [original[0][i].x, original[0][i].z, -original[0][i].y]}
        for i in sorted(range(len(changes)), key=lambda i: changes[i].length, reverse=True)[:8]]}), flush=True)
    if maximum_move > args.maximum_move:
        raise RuntimeError('Skull constraint exceeds the declared local move bound; revise the hairstyle rather than ballooning it')
    if violations:
        raise RuntimeError('Skull stand-off still violated at '+str(violations)+' samples: '+str(examples))
    for (name, data), state in zip(arrays, points):
        for item, point in zip(data, state):
            item.co = head_to_hair @ point
    hair.data.update()
    hair['bright_skull_fit'] = 'Actual sculpted head, sixteen expression envelopes, shared structural correction on all hair keys; no skin mask'
    hair['bright_morph_authoring_intent'] = (
        'Original cranial casting mapped both absolute hair targets. Skull fitting adds '
        'the same structural move to Basis and Air inertia, preserving their relative motion. '
        'The actual source head, facial keys and eye attachments remain byte-exact.'
    )
    assert digest(head_witness(head)) == before_head, 'Hair fitting must not change the accepted face or its four keys'
    target.parent.mkdir(parents=True, exist_ok=True)
    bpy.context.preferences.filepaths.save_version = 0
    bpy.ops.wm.save_as_mainfile(filepath=str(target), compress=True)
    report = {'schema': 1, 'kind': 'real-skull-constrained-hair-source', 'source': str(source_file), 'sourceSHA256': source_sha,
              'candidate': str(target), 'candidateSHA256': hashlib.sha256(target.read_bytes()).hexdigest(),
              'headWitnessSHA256Before': before_head, 'headWitnessSHA256After': digest(head_witness(head)),
              'clearanceHeadLocal': args.clearance, 'minimumSampleSignedStandOff': minimum_signed,
              'minimumSampleDistance': minimum_distance, 'testedHeadSurfaceQueries': tested, 'violations': violations,
              'headExpressionEnvelopes': len(trees), 'hairKeys': [name for name, data in arrays],
              'constraintSurface': 'Actual head surfaces; closed-neck volume parity sets the sign, not a nearest triangle-normal guess',
              'repairRegion': ('Lateral cranial temples: |X|>=.105, Y=.105..255, Z=-.08..065; source ear/nape underlays preserved'
                               if args.region == 'temples' else
                               'Authored frontal scalp: native head-local Y>=.065 and Z>=.045; original ear/nape underlays are preserved'),
              'nativeHairAlphaUnchanged': True, 'nativeHairUVUnchanged': True, 'existingAtlas': image.name,
              'conservativeRenderedAlphaThreshold': .15, 'actualRuntimeAlphaTest': .33,
              'movedMasterVertices': sum(delta.length > 1e-8 for delta in changes), 'maximumMoveHeadLocal': maximum_move,
              'beforeMeasurement': before,
              'topologyChanged': False, 'uvChanged': False, 'skinChanged': False, 'headChanged': False, 'history': history,
              'scope': 'CPU geometric fitting of rendered frontal scalp cards; actual rendered hairline and motion still require independent review'}
    destination = Path(args.report)
    destination.parent.mkdir(parents=True, exist_ok=True)
    destination.write_text(json.dumps(report, indent=2)+'\n')
    print(json.dumps(report), flush=True)


if __name__ == '__main__':
    run()
