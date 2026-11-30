"""Author exact hand/forearm interfaces in source geometry, before .blend seed.

This module edits only unserved source render arrays. It never runs in the game.
The physical palette, bind frames, native hand vertices and grip keys stay exact.
"""
import hashlib
import json
import math
from collections import defaultdict


def smooth(a, b, value):
    t = max(0., min(1., (value-a)/(b-a)))
    return t*t*(3-2*t)


def boundary_loops(positions, indices):
    weld, representatives, groups, mapped = {}, [], [], []
    for index in range(len(positions)//3):
        key = tuple(round(x, 6) for x in positions[index*3:index*3+3])
        if key not in weld:
            weld[key] = len(groups)
            representatives.append(index)
            groups.append([])
        group = weld[key]
        groups[group].append(index)
        mapped.append(group)
    edges = defaultdict(int)
    for offset in range(0, len(indices), 3):
        tri = [mapped[index] for index in indices[offset:offset+3]]
        for side in range(3):
            a, b = tri[side], tri[(side+1)%3]
            if a != b:
                edges[tuple(sorted((a, b)))] += 1
    adjacent = defaultdict(set)
    for (a, b), count in edges.items():
        if count == 1:
            adjacent[a].add(b)
            adjacent[b].add(a)
    if any(len(v) != 2 for v in adjacent.values()):
        raise RuntimeError('Source boundary must consist of simple closed curves')
    pending, loops = set(adjacent), []
    while pending:
        first = min(pending)
        ordered, previous, current = [], None, first
        while current not in ordered:
            ordered.append(current)
            following = next(v for v in sorted(adjacent[current]) if v != previous)
            previous, current = current, following
        if current != first:
            raise RuntimeError('Source boundary ordering did not close')
        pending.difference_update(ordered)
        loops.append([representatives[index] for index in ordered])
    return loops, groups, mapped


def author_native_wrists(actor, baseline_actor, curves, curve_sha256):
    body = actor['chest']
    positions, original = body['positions'], list(body['positions'])
    loops, groups, mapped = boundary_loops(positions, body['index'])
    if len(loops) != 3:
        raise RuntimeError('Wrist authoring requires the restored neck and two wrists only')
    report = {'schema': 1, 'kind': 'exact-native-hand-interface',
              'curveSHA256': curve_sha256, 'transitionHandLocalY': [-.18, -.05],
              'handGeometryAndGripUnchanged': True, 'CAPReweight': False, 'sides': []}
    for side, suffix, sign, wrist_index in [(0, 'Negative', -1, 5), (1, 'Positive', 1, 8)]:
        hand = baseline_actor['parts']['hand'+suffix]
        matrix = hand['displayMatrix']
        def world(point):
            return [sum(matrix[column*4+row]*point[column] for column in range(3))+matrix[12+row] for row in range(3)]
        def local(point):
            return [sum(matrix[column*4+row]*(point[row]-matrix[12+row]) for row in range(3)) for column in range(3)]
        for column in range(3):
            for other in range(3):
                dot = sum(matrix[column*4+row]*matrix[other*4+row] for row in range(3))
                if abs(dot-(1 if column == other else 0)) > 1e-6:
                    raise RuntimeError('Exact hand reference must use a rigid unscaled bind matrix')
        curve = next(item for item in curves['sides'] if item['side'] == side)
        target = curve['samePolylineWith44Points']
        if len(target) != 44 or len(curve['original22']) != 22:
            raise RuntimeError('Expected exact 22-edge hand base subdivided to 44 points')
        expected = [point for index, point in enumerate(curve['original22']) for point in
            [point, [(point[axis]+curve['original22'][(index+1) % 22][axis])/2 for axis in range(3)]]]
        if any(math.dist(a, b) > 2e-7 for a, b in zip(target, expected)):
            raise RuntimeError('The 44-point target must subdivide the exact hand curve, not change its shape')
        if curve.get('handGeometrySHA256') and curve['handGeometrySHA256'] != hand['baseGeometrySHA256']:
            raise RuntimeError('Hand geometry witness does not match this actor baseline')
        if curve.get('handLocalToSourceBodyBind') and curve['handLocalToSourceBodyBind'] != matrix:
            raise RuntimeError('Hand curve and source must use the same exact initial bind frame')
        hand_points = [hand['position'][i:i+3] for i in range(0, len(hand['position']), 3)]
        if any(min(math.dist(p, q) for q in hand_points) > 2e-7 for p in curve['original22']):
            raise RuntimeError('Interface curve does not belong to the actual saved hand baseline')
        ring = next(loop for loop in loops if len(loop) == 44 and sum(original[i*3] for i in loop)/len(loop)*sign > .45)
        source = [local(original[i*3:i*3+3]) for i in ring]
        def normalized(points):
            center = [(min(p[axis] for p in points)+max(p[axis] for p in points))/2 for axis in [0, 2]]
            radius = [(max(p[axis] for p in points)-min(p[axis] for p in points))/2 for axis in [0, 2]]
            return [[(p[axis]-center[k])/radius[k] for k, axis in enumerate([0, 2])] for p in points], center
        source_normalized, center = normalized(source)
        target_normalized, _ = normalized(target)
        candidates = []
        for orientation in [1, -1]:
            for shift in range(44):
                order = [(shift+orientation*i) % 44 for i in range(44)]
                cost = sum(math.dist(source_normalized[i], target_normalized[order[i]])**2 for i in range(44))
                candidates.append((cost, orientation, shift, order))
        cost, orientation, shift, order = min(candidates)
        target_ordered = [target[index] for index in order]
        target_world = [world(point) for point in target_ordered]
        displacement = [[target_ordered[i][axis]-source[i][axis] for axis in range(3)] for i in range(44)]
        angular = sorted((math.atan2(p[2]-center[1], p[0]-center[0]), index) for index, p in enumerate(source))
        def angular_displacement(point):
            angle = math.atan2(point[2]-center[1], point[0]-center[0])
            for offset, (left_angle, left) in enumerate(angular):
                right_angle, right = angular[(offset+1) % len(angular)]
                if offset == len(angular)-1:
                    right_angle += 2*math.pi
                value = angle if angle >= left_angle else angle+2*math.pi
                if left_angle <= value <= right_angle:
                    t = (value-left_angle)/(right_angle-left_angle)
                    return [displacement[left][axis]*(1-t)+displacement[right][axis]*t for axis in range(3)]
            raise RuntimeError('Angular source wrist field has no sector')
        modified, maximum, max_weight_error = 0, 0., 0.
        boundary_groups = {mapped[index]: ordinal for ordinal, index in enumerate(ring)}
        for index in range(len(positions)//3):
            point = original[index*3:index*3+3]
            if point[0]*sign <= .35:
                continue
            q = local(point)
            amount = smooth(-.18, min(p[1] for p in source), q[1])
            if amount <= 0:
                continue
            delta = angular_displacement(q)
            result = world([q[axis]+amount*delta[axis] for axis in range(3)])
            if mapped[index] in boundary_groups:
                result = target_world[boundary_groups[mapped[index]]]
                amount = 1.
            maximum = max(maximum, math.dist(point, result))
            positions[index*3:index*3+3] = result
            weights = defaultdict(float)
            # No direct elbow/hand interpolation across their possible half
            # turn. The full runtime's existing twist helper is a midpoint
            # roll; source weights use it as the middle stage of the cuff.
            twist_index = 17 if side == 0 else 18
            proximal_amount = max(0., 1-amount*2)
            for bone, weight in zip(body['skinIndex'][index*4:index*4+4], body['skinWeight'][index*4:index*4+4]):
                weights[bone] += weight*proximal_amount
            weights[twist_index] += amount*2 if amount <= .5 else (1-amount)*2
            weights[wrist_index] += max(0., amount*2-1)
            influences = sorted(((bone, weight) for bone, weight in weights.items() if weight > 1e-9), key=lambda item: (-item[1], item[0]))
            if len(influences) > 4:
                raise RuntimeError('Wrist source transition exceeds four influences; no silent pruning allowed')
            total = sum(weight for _, weight in influences)
            ids = [bone for bone, _ in influences]+[0]*(4-len(influences))
            normalized_weights = [weight/total for _, weight in influences]+[0]*(4-len(influences))
            max_weight_error = max(max_weight_error, abs(sum(normalized_weights)-1))
            body['skinIndex'][index*4:index*4+4] = ids
            body['skinWeight'][index*4:index*4+4] = normalized_weights
            modified += 1
        max_gap = max(math.dist(positions[index*3:index*3+3], target_world[ordinal]) for ordinal, index in enumerate(ring))
        if max_gap > 2e-6:
            raise RuntimeError('Exact hand/forearm boundary did not close')
        for index in ring:
            if body['skinIndex'][index*4] != wrist_index or body['skinWeight'][index*4] != 1:
                raise RuntimeError('The boundary must follow the real hand through its wrist render helper')
        report['sides'].append({'side': side, 'boneIndex': wrist_index, 'sourceBoundaryVertices': 44,
            'targetHandVertices': 22, 'targetSubdividedPoints': 44, 'pairingOrientation': orientation,
            'pairingShift': shift, 'normalizedPairingCost': cost, 'modifiedVertices': modified,
            'maximumDisplacement': maximum, 'maximumRestBoundaryGap': max_gap,
            'maximumWeightSumError': max_weight_error, 'boundaryWristWeight': 1,
            'weightTransport':'original -> midpoint-roll forearmTwist -> actual hand wrist',
            'handLocalToSourceBodyBind':matrix,
            'sourceBindPolicy':'inverse INITIAL mesh.bindMatrix times inverse boneInverse BIND',
            'actualTransitionHandLocalY':[-.18,min(p[1] for p in source)]})
    # Geometry and skinning are the sole intended changes. UVs/index and the
    # complete native hand geometry/keys remain the original source arrays.
    actor['wristInterface'] = report
    return report
