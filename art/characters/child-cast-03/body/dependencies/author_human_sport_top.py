"""Construct a new sporting top on the complete native anatomical body.

This is a Blender source-authoring operation, not a runtime cover-up or another
deformation of the inherited polo. The new mesh is cut from the real body's
triangles, retains interpolated native UVs and positive four-weight skinning,
and receives measured textile ease and physical turned edges. The full body
stays present. A new textile bake on these UVs is REQUIRED: the polo atlas is
not compatible with this new garment.

blender -b FULL_ANATOMY.blend --python-exit-code 1 \
  --python tools/author_human_sport_top.py -- \
  --output /new/candidate/marc-sport.blend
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


def smooth(a, b, x):
    t = max(0.0, min(1.0, (x-a)/(b-a)))
    return t*t*(3-2*t)


def runtime(co):
    return Vector((co.x, co.z, -co.y))


def blender(co):
    return Vector((co.x, -co.z, co.y))


def source_weight_map(obj, index):
    return {obj.vertex_groups[group.group].name: group.weight
            for group in obj.data.vertices[index].groups if group.weight > 1e-8}


def mixed(a, b, t):
    names = a['weights'].keys() | b['weights'].keys()
    return {
        'p': a['p'].lerp(b['p'], t),
        # Keep normals linear through successive polygon cuts. Normalizing at
        # each intermediate cut makes adjacent triangles disagree along their
        # shared edge, and an offset would open a false seam there.
        'n': a['n'].lerp(b['n'], t),
        'uv': a['uv'].lerp(b['uv'], t),
        'bary': a['bary'].lerp(b['bary'], t),
        'weights': {name: a['weights'].get(name, 0)*(1-t) + b['weights'].get(name, 0)*t for name in names},
    }


def intersect(a, b, field):
    # Bisection follows the actual neckline ellipsoid, not a linearly estimated
    # scalar value. Both operands originate on one true body triangle.
    if abs(field(a['p'])) <= 1e-7:
        return a
    if abs(field(b['p'])) <= 1e-7:
        return b
    lo, hi = 0.0, 1.0
    start = field(a['p']) >= 0
    for _ in range(28):
        t = (lo+hi)*.5
        if (field(a['p'].lerp(b['p'], t)) >= 0) == start:
            lo = t
        else:
            hi = t
    return mixed(a, b, (lo+hi)*.5)


def clip(polygon, field):
    if not polygon:
        return []
    out = []
    for index, b in enumerate(polygon):
        a = polygon[index-1]
        # Sources can already contain this exact cut rounded to Float32. Do
        # not generate micron-wide slivers beside those existing vertices.
        # Both complementary partitions share the original cut vertex.
        in_a, in_b = field(a['p']) >= -1e-7, field(b['p']) >= -1e-7
        if in_a != in_b:
            out.append(intersect(a, b, field))
        if in_b:
            out.append(b)
    return out


def normalized_weights(weights):
    values = sorted(((name, weight) for name, weight in weights.items() if weight > 1e-8), key=lambda item: (-item[1], item[0]))[:4]
    total = sum(weight for _, weight in values)
    return {name: weight/total for name, weight in values}


def apply_garment_rim_normals(parts=('top', 'bottom')):
    """Finish the saved garment normals without rebuilding any geometry.

    A smooth 1.8mm turned edge otherwise tilts the outer waistband normals by
    about45 degrees. Preserve the smooth outer surface as it existed before
    those edge faces, and give the physical edge its own flat corner normals.
    This changes shading only: not one coordinate, UV, influence or face.
    """
    reports = {}
    for name in parts:
        obj = bpy.data.objects['bright.'+name]
        mesh = obj.data
        rim_attribute = mesh.attributes.get('bright_rim')
        if rim_attribute is None:
            raise RuntimeError('A source-authored rim face attribute is required for normal finishing')
        outer = [poly for poly in mesh.polygons if not rim_attribute.data[poly.index].value]
        reference = bpy.data.meshes.new('TEMP outer-only normal reference '+name)
        reference.from_pydata([v.co.copy() for v in mesh.vertices], [], [list(poly.vertices) for poly in outer])
        reference.update()
        normals = [vertex.normal.copy() for vertex in reference.vertices]
        custom = [Vector() for _ in mesh.loops]
        rim_faces = 0
        for polygon in mesh.polygons:
            rim = rim_attribute.data[polygon.index].value
            polygon.use_smooth = not rim
            rim_faces += int(rim)
            for loop_id in polygon.loop_indices:
                custom[loop_id] = polygon.normal.copy() if rim else normals[mesh.loops[loop_id].vertex_index].copy()
        mesh.normals_split_custom_set([tuple(normal) for normal in custom])
        mesh.update()
        errors = [math.degrees(Vector(loop.vector).angle(target, 0))
            for loop, target in zip(mesh.corner_normals, custom)]
        obj['bright_rim_normal_policy'] = 'Smooth outer-only reference; flat turned-edge corner normals; no geometry change'
        reports[name] = {'masterVertices': len(mesh.vertices), 'triangles': len(mesh.polygons),
            'rimTriangles': rim_faces, 'maximumRequestedCornerNormalErrorDegrees': max(errors),
            'positionUVWeightsIndicesChanged': False}
        bpy.data.meshes.remove(reference)
    return reports


def finish_rim_normals_only(destination, report_path=None):
    source = Path(bpy.data.filepath).resolve()
    source_sha = hashlib.sha256(source.read_bytes()).hexdigest()
    reports = apply_garment_rim_normals()
    destination.parent.mkdir(parents=True, exist_ok=True)
    bpy.context.preferences.filepaths.save_version = 0
    bpy.ops.wm.save_as_mainfile(filepath=str(destination), compress=True)
    destination_sha = hashlib.sha256(destination.read_bytes()).hexdigest()
    maps = {}
    for suffix in ('.fit-map.json', '.bottom-fit-map.json'):
        old_path, new_path = source.with_suffix(suffix), destination.with_suffix(suffix)
        data = json.loads(old_path.read_text())
        data['sourceBlendSHA256'] = destination_sha
        data['normalOnlySourceParent'] = {'blend': str(source), 'blendSHA256': source_sha,
            'originalMapSHA256': hashlib.sha256(old_path.read_bytes()).hexdigest(),
            'trianglePositionUVWeightsUnchanged': True}
        new_path.write_text(json.dumps(data, separators=(',', ':'))+'\n')
        maps[suffix] = str(new_path)
    report = {'schema': 1, 'kind': 'garment-rim-normals-only-source-finish',
        'source': str(source), 'sourceSHA256': source_sha,
        'destination': str(destination), 'destinationSHA256': destination_sha,
        'parts': reports, 'fitMaps': maps, 'headBodyHandsMorphsUnchanged': True,
        'physicalProxyChanged': False, 'requiresFreshSameSourceExport': True}
    path = Path(report_path).resolve() if report_path else destination.with_suffix('.normal-finish.json')
    path.write_text(json.dumps(report, indent=2)+'\n')
    print(json.dumps(report))


def anatomical_boundaries(mesh, expected_neck=94):
    """Reject cut slivers/holes instead of silently filling missing skin."""
    counts = Counter(tuple(sorted((face.vertices[i], face.vertices[(i+1)%3])))
        for face in mesh.polygons for i in range(3))
    if any(count > 2 for count in counts.values()):
        raise RuntimeError('Conforming body has non-manifold edges')
    adjacency = defaultdict(set)
    for (a, b), count in counts.items():
        if count == 1:
            adjacency[a].add(b)
            adjacency[b].add(a)
    if any(len(neighbours) != 2 for neighbours in adjacency.values()):
        raise RuntimeError('Conforming body has a branched skin boundary')
    pending, contours = set(adjacency), []
    while pending:
        start = pending.pop()
        stack, component = [start], {start}
        while stack:
            for neighbour in adjacency[stack.pop()]:
                if neighbour in pending:
                    pending.remove(neighbour)
                    component.add(neighbour)
                    stack.append(neighbour)
        contours.append(len(component))
    if sorted(contours) != [44, 44, expected_neck]:
        raise RuntimeError('Skin must retain only cervical'+str(expected_neck)+' and wrist44/44 boundaries: '+json.dumps(sorted(contours)))
    return sorted(contours)


def correct_cap_head_ownership(body, bone_names, donor_mode='proportional', expected_neck=94):
    """Remove measured head-nod ownership from the lateral shoulder caps.

    The actual mid-cervical boundary remains rigidly head-owned. Only existing
    non-head influences receive the removed share; anatomy, UVs, indices and
    the physical skeleton remain unchanged. Top weights are then read from
    this same corrected body partition.
    """
    head = bone_names[2]
    changed, removed, fallbacks = 0, 0.0, 0
    for vertex in body.data.vertices:
        p = runtime(vertex.co)
        mask = smooth(.16, .18, abs(p.x))*(1-smooth(.28, .32, abs(p.x)))
        mask *= smooth(.88, .90, p.y)*(1-smooth(1.02, 1.06, p.y))
        weights = source_weight_map(body, vertex.index)
        amount = weights.get(head, 0)*mask
        donors = sum(value for name, value in weights.items() if name != head)
        if amount <= 1e-10 or donors <= 1e-10:
            continue
        clav_names = {bone_names[1], bone_names[15 if p.x < 0 else 16]}
        clav_total = sum(value for name, value in weights.items() if name in clav_names)
        # Acromion belongs primarily to clavicle/torso; the lower deltoid
        # retains the native humeral mixture. A C1 transition separates those
        # actual anatomical regions instead of one donor rule for the cap.
        upper_mix = smooth(.965, .985, p.y) if donor_mode == 'anatomic' and clav_total > 1e-10 else 0.0
        if donor_mode == 'anatomic' and clav_total <= 1e-10:
            fallbacks += 1
        for name, value in weights.items():
            share = (1-upper_mix)*value/donors+upper_mix*(value/clav_total if name in clav_names else 0.0)
            result = value-amount if name == head else value+amount*share
            group = body.vertex_groups[name]
            if result <= 1e-9:
                group.remove([vertex.index])
            else:
                group.add([vertex.index], result, 'REPLACE')
        changed += 1
        removed += amount
    return {'strategy': 'C1 lateral cap HEAD redistribution to existing NONHEAD influences',
        'donorMode': donor_mode,
        'acromionClavicleTorsoTransitionY': [.965, .985] if donor_mode == 'anatomic' else None,
        'lowerDeltoid': 'Native NONHEAD proportions retained',
        'donorFallbackVertices': fallbacks,
        'bodyVerticesChangedWeightsOnly': changed, 'totalHeadWeightRedistributed': removed,
        'xSupport': [.16, .32], 'xPlateau': [.18, .28],
        'ySupport': [.88, 1.06], 'yPlateau': [.90, 1.02],
        'trueCervicalBoundaryUntouched': True, 'cervicalBoundaryVertices': expected_neck, 'positionsUVIndicesChanged': False,
        'physicalProxyChanged': False, 'fitVerdict': 'PENDING45POSES'}


def conform_body_to_garment(body, fields, axes, origins, sleeve_distance, bottom_fields=None, expected_neck=94):
    """Refine only joint/cut regions, then share EVERY cut vertex with skin.

    Interpolating rest positions AND weights before LBS does not commute with
    interpolating posed skin triangles. A garment-only cut therefore cannot
    be fixed by additional ease. This function partitions the BODY as well,
    so each final top triangle has an identical skinned body triangle beneath
    it, with the same four weights. It does not change physical links.
    """
    old = body.data
    group_names = [group.name for group in body.vertex_groups]
    arm_groups = {group_names[i] for i in (3, 4, 5, 6, 7, 8, 17, 18)}
    old.calc_loop_triangles()
    vertices = [{'p': runtime(v.co), 'n': runtime(v.normal).normalized(),
                 'weights': source_weight_map(body, v.index)} for v in old.vertices]
    uv = old.uv_layers.active.data
    faces = [{'ids': list(tri.vertices), 'uv': [uv[index].uv.copy() for index in tri.loops]} for tri in old.loop_triangles]
    before = {'vertices': len(vertices), 'triangles': len(faces)}

    def region(ids):
        p = [vertices[index]['p'] for index in ids]
        collar = max(v.y for v in p) > .90 and min(v.y for v in p) > .84 and max(abs(v.x) for v in p) < .38
        cuff = False
        for sign in (-1, 1):
            along = [(v-origins[sign]).dot(axes[sign]) for v in p]
            cuff |= min(along) < sleeve_distance+.035 and max(along) > sleeve_distance-.035 and min(v.y for v in p) > .64 and max(v.x*sign for v in p) > .25
        return collar or cuff

    refinement_passes = 0
    for _ in range(4):
        edge_counts = Counter(tuple(sorted((face['ids'][i], face['ids'][(i+1)%3]))) for face in faces for i in range(3))
        selected = set()
        for face in faces:
            if not region(face['ids']):
                continue
            for i in range(3):
                edge = tuple(sorted((face['ids'][i], face['ids'][(i+1)%3])))
                a, b = [vertices[index]['p'] for index in edge]
                # Keep the original complete head/body boundary geometry.
                protected = edge_counts[edge] == 1 and min(a.y, b.y) > .95 and max(abs(a.x), abs(b.x)) < .11
                if not protected and (a-b).length > .035:
                    selected.add(edge)
        if not selected:
            break
        middle = {}
        for a, b in sorted(selected):
            va, vb = vertices[a], vertices[b]
            names = va['weights'].keys() | vb['weights'].keys()
            weights = {name: (va['weights'].get(name, 0)+vb['weights'].get(name, 0))*.5 for name in names}
            middle[(a, b)] = len(vertices)
            vertices.append({'p': (va['p']+vb['p'])*.5, 'n': (va['n']+vb['n'])*.5,
                             'weights': normalized_weights(weights)})
        refined = []
        for face in faces:
            ids, uvs = face['ids'], face['uv']
            mids = [middle.get(tuple(sorted((ids[i], ids[(i+1)%3])))) for i in range(3)]
            count = sum(index is not None for index in mids)
            if not count:
                refined.append(face)
                continue
            uv_by_id = dict(zip(ids, uvs))
            for i, mid in enumerate(mids):
                if mid is not None:
                    uv_by_id[mid] = (uvs[i]+uvs[(i+1)%3])*.5
            if count == 3:
                triangles = [[ids[0], mids[0], mids[2]], [mids[0], ids[1], mids[1]],
                             [mids[2], mids[1], ids[2]], [mids[0], mids[1], mids[2]]]
            elif count == 1:
                i = next(i for i in range(3) if mids[i] is not None)
                a, b, c = ids[i:]+ids[:i]
                triangles = [[a, mids[i], c], [mids[i], b, c]]
            else:
                i = next(i for i in range(3) if mids[i] is not None and mids[(i+1)%3] is not None)
                a, b, c = ids[i:]+ids[:i]
                ab, bc = mids[i], mids[(i+1)%3]
                triangles = [[b, bc, ab], [a, ab, c], [ab, bc, c]]
            refined.extend({'ids': triangle, 'uv': [uv_by_id[index].copy() for index in triangle]} for triangle in triangles)
        faces = refined
        refinement_passes += 1

    # Partition each source triangle into the exact garment polygon AND its
    # complement. All cut points are consequently vertices of the actual skin.
    out_vertices, out_faces, out_uv, sport_faces, bottom_faces, buckets = [], [], [], set(), set(), defaultdict(list)
    distal_arm_polygons_preserved = 0

    def vertex_id(item):
        p = item['p']
        weights = normalized_weights(item['weights'])
        cell = tuple(math.floor(value*1e6) for value in p)
        for dx in (-1, 0, 1):
            for dy in (-1, 0, 1):
                for dz in (-1, 0, 1):
                    for index in buckets.get((cell[0]+dx, cell[1]+dy, cell[2]+dz), []):
                        previous = out_vertices[index]
                        if (previous['p']-p).length > 3e-7:
                            continue
                        names = previous['weights'].keys() | weights.keys()
                        if max(abs(previous['weights'].get(name, 0)-weights.get(name, 0)) for name in names) < 1e-5:
                            return index
        index = len(out_vertices)
        buckets[cell].append(index)
        out_vertices.append({'p': p.copy(), 'weights': weights})
        return index

    def emit(polygon, sport, bottom=False):
        for i in range(1, len(polygon)-1):
            tri = [polygon[0], polygon[i], polygon[i+1]]
            if (tri[1]['p']-tri[0]['p']).cross(tri[2]['p']-tri[0]['p']).length < 1e-12:
                continue
            ids = [vertex_id(item) for item in tri]
            if len(set(ids)) != 3:
                continue
            if sport:
                sport_faces.add(len(out_faces))
            if bottom:
                bottom_faces.add(len(out_faces))
            out_faces.append(ids)
            out_uv.append([item['uv'].copy() for item in tri])

    def partition_bottom(polygon, sport):
        if not bottom_fields:
            emit(polygon, sport)
            return
        # A high waist can share a Y range with the hanging forearms. Garment
        # scope follows real anatomical influences, never just a height slab.
        if all(sum(item['weights'].get(name, 0) for name in arm_groups) > .5 for item in polygon):
            emit(polygon, sport)
            return
        for field in bottom_fields:
            outside = clip(polygon, lambda p, field=field: -field(p))
            if len(outside) >= 3:
                emit(outside, sport)
            polygon = clip(polygon, field)
            if len(polygon) < 3:
                return
        emit(polygon, sport, True)

    for face in faces:
        polygon = []
        for corner, index in enumerate(face['ids']):
            data = vertices[index]
            polygon.append({'p': data['p'].copy(), 'n': data['n'].copy(), 'weights': dict(data['weights']),
                'uv': face['uv'][corner].copy(), 'bary': Vector(tuple(1.0 if j == corner else 0.0 for j in range(3)))})
        side = -1 if sum(item['p'].x for item in polygon) < 0 else 1
        distal = min((item['p']-origins[side]).dot(axes[side]) for item in polygon) > max(.25, sleeve_distance+.04)
        arm_owned = all(sum(item['weights'].get(name, 0) for name in arm_groups) > .5 for item in polygon)
        if distal and arm_owned:
            # Neither short sporting top nor trousers cover the distal arm.
            # Keep its exact palm-boundary topology instead of needlessly
            # slicing it at a high shirt hem/waist plane.
            emit(polygon, False)
            distal_arm_polygons_preserved += 1
            continue
        for field in fields:
            outside = clip(polygon, lambda p, field=field: -field(p))
            if len(outside) >= 3:
                partition_bottom(outside, False)
            polygon = clip(polygon, field)
            if len(polygon) < 3:
                break
        if len(polygon) >= 3:
            partition_bottom(polygon, True)

    mesh = bpy.data.meshes.new('bright.body.conforming-joint-retopology')
    mesh.from_pydata([blender(item['p']) for item in out_vertices], [], out_faces)
    mesh.update()
    uv_layer = mesh.uv_layers.new(name='Native UV — conforming cloth cut')
    for polygon, coordinates in zip(mesh.polygons, out_uv):
        polygon.use_smooth = True
        for loop_index, value in zip(polygon.loop_indices, coordinates):
            uv_layer.data[loop_index].uv = value
    for material in old.materials:
        mesh.materials.append(material)
    body.data = mesh
    body.vertex_groups.clear()
    target_groups = {name: body.vertex_groups.new(name=name) for name in group_names}
    for index, item in enumerate(out_vertices):
        for name, weight in item['weights'].items():
            target_groups[name].add([index], weight, 'REPLACE')
    stable = mesh.attributes.new('bright_master_vertex_id', 'INT', 'POINT')
    for index, item in enumerate(stable.data):
        item.value = index
    body['bright_conforming_cloth_cuts'] = True
    contours = anatomical_boundaries(mesh, expected_neck)
    return sport_faces, bottom_faces, {'before': before, 'after': {'vertices': len(mesh.vertices), 'triangles': len(mesh.polygons)},
        'skinBoundaryLoops': contours,
        'originalDistalArmPolygonsPreserved': distal_arm_polygons_preserved,
        'localRefinementPasses': refinement_passes, 'exactSharedGarmentBodyTriangles': len(sport_faces),
        'exactSharedBottomBodyTriangles': len(bottom_faces),
        'originalHeadBoundaryEdgesNotRefined': True, 'physicalProxyChanged': False}


def create_sport_bottom(body, selected_faces, bone_names, args, destination):
    """Build the tapered sports trousers on the SAME final body partition.

    The top is tucked inside the trousers. The waistband uses a larger real
    surface clearance than the shirt; no skin or shirt face is hidden.
    """
    mesh_body = body.data
    mesh_body.calc_loop_triangles()
    active_uv = mesh_body.uv_layers.active.data
    vertices, faces, uvs, fit, weights, normals, source_points, source_ids = [], [], [], [], [], [], [], {}
    clearances = []
    for triangle in mesh_body.loop_triangles:
        if triangle.polygon_index not in selected_faces:
            continue
        ids, uv_face = [], []
        for loop_index in triangle.loops:
            source_id = mesh_body.loops[loop_index].vertex_index
            if source_id not in source_ids:
                p = runtime(mesh_body.vertices[source_id].co)
                n = runtime(mesh_body.vertices[source_id].normal).normalized()
                # A true outer waistband layer sits over the tucked jersey.
                ease = args.bottom_clearance + .002*smooth(.24, .29, p.y)
                source_ids[source_id] = len(vertices)
                vertices.append(blender(p+n*ease))
                source_points.append(p.copy())
                normals.append(n)
                weights.append(source_weight_map(body, source_id))
                clearances.append(ease)
            ids.append(source_ids[source_id])
            uv_face.append(tuple(active_uv[loop_index].uv))
        faces.append(ids)
        uvs.append(uv_face)
        fit.append({'sourceBodyFace': triangle.polygon_index,
                    'barycentric': [[1, 0, 0], [0, 1, 0], [0, 0, 1]], 'rim': False})

    textile_bridges = drape_pants_concavities(mesh_body, vertices, source_points, args) if args.textile_bridges else None
    directional_offset = apply_garment_offset_recipe(vertices, source_points, args.bottom_offset_recipe, args.character, 'bottom') if args.bottom_offset_recipe else None
    if textile_bridges or directional_offset:
        # Turn the waistband/cuff edge relative to the new textile surface,
        # not relative to the skin cleft that the textile now bridges.
        normal_mesh = bpy.data.meshes.new('bright.temporary-textile-normal-reference')
        normal_mesh.from_pydata(vertices, [], faces)
        normal_mesh.update()
        normals = [runtime(v.normal).normalized() for v in normal_mesh.vertices]
        bpy.data.meshes.remove(normal_mesh)

    edge_counts, directed = Counter(), {}
    for face_index, ids in enumerate(faces):
        for i in range(3):
            a, b = ids[i], ids[(i+1)%3]
            key = tuple(sorted((a, b)))
            edge_counts[key] += 1
            directed[key] = (a, b, face_index, i)
    edges = [directed[key] for key, count in edge_counts.items() if count == 1]
    adjacency = defaultdict(set)
    for a, b, _, _ in edges:
        adjacency[a].add(b)
        adjacency[b].add(a)
    if any(len(neighbours) != 2 for neighbours in adjacency.values()):
        raise RuntimeError('Sports trousers have a branched boundary')
    pending, contours = set(adjacency), []
    while pending:
        start = pending.pop()
        stack, component = [start], {start}
        while stack:
            index = stack.pop()
            for neighbour in adjacency[index]:
                if neighbour in pending:
                    pending.remove(neighbour)
                    component.add(neighbour)
                    stack.append(neighbour)
        center = sum((runtime(vertices[i]) for i in component), Vector())/len(component)
        contours.append({'vertices': len(component), 'center': list(center),
            'label': 'waist' if center.y > 0 else 'cuffNegative' if center.x < 0 else 'cuffPositive'})
    if len(contours) != 3:
        raise RuntimeError('Sports trousers require one waist and two ankle cuffs: '+json.dumps(contours))

    inner = {}
    for a, b, face_index, edge in edges:
        for index in (a, b):
            if index not in inner:
                inner[index] = len(vertices)
                vertices.append(vertices[index]-blender(normals[index])*.0018)
                normals.append(normals[index].copy())
                weights.append(dict(weights[index]))
                clearances.append(clearances[index]-.0018)
        ia, ib = inner[a], inner[b]
        ua, ub = uvs[face_index][edge], uvs[face_index][(edge+1)%3]
        ba, bb = fit[face_index]['barycentric'][edge], fit[face_index]['barycentric'][(edge+1)%3]
        faces.extend([[b, a, ia], [b, ia, ib]])
        uvs.extend([[ub, ua, ua], [ub, ua, ub]])
        parent = fit[face_index]['sourceBodyFace']
        fit.extend([{'sourceBodyFace': parent, 'barycentric': [bb, ba, ba], 'rim': True},
                    {'sourceBodyFace': parent, 'barycentric': [bb, ba, bb], 'rim': True}])

    mesh = bpy.data.meshes.new('bright.sport-bottom.authored')
    mesh.from_pydata(vertices, [], faces)
    mesh.update()
    uv_layer = mesh.uv_layers.new(name='Native body UV — new sports textile required')
    for polygon, coordinates in zip(mesh.polygons, uvs):
        polygon.use_smooth = True
        for loop_index, value in zip(polygon.loop_indices, coordinates):
            uv_layer.data[loop_index].uv = value
    for name, kind, values in [('bright_source_body_face', 'INT', [f['sourceBodyFace'] for f in fit]),
                               ('bright_rim', 'BOOLEAN', [f['rim'] for f in fit])]:
        attribute = mesh.attributes.new(name, kind, 'FACE')
        for item, value in zip(attribute.data, values):
            item.value = value
    bary = mesh.attributes.new('bright_body_barycentric', 'FLOAT_VECTOR', 'CORNER')
    for polygon, item in zip(mesh.polygons, fit):
        for loop_index, coordinates in zip(polygon.loop_indices, item['barycentric']):
            bary.data[loop_index].vector = coordinates
    stable = mesh.attributes.new('bright_master_vertex_id', 'INT', 'POINT')
    for index, item in enumerate(stable.data):
        item.value = index
    old = bpy.data.objects.get('bright.bottom')
    if old:
        bpy.data.objects.remove(old, do_unlink=True)
    obj = bpy.data.objects.new('bright.bottom', mesh)
    bpy.context.collection.objects.link(obj)
    obj.matrix_world = body.matrix_world.copy()
    groups = {name: obj.vertex_groups.new(name=name) for name in bone_names}
    for index, influences in enumerate(weights):
        for name, value in influences.items():
            groups[name].add([index], value, 'REPLACE')
    modifier = obj.modifiers.new('Render bind reference — not baked on export', 'ARMATURE')
    modifier.object = bpy.data.objects['bright.render-bind']
    material = bpy.data.materials.new('Bright sports trousers — new body UV textile')
    material.use_nodes = True
    shader = material.node_tree.nodes.get('Principled BSDF')
    shader.inputs['Base Color'].default_value = (.045, .085, .105, 1)
    shader.inputs['Roughness'].default_value = .86
    mesh.materials.append(material)
    obj['bright_part'] = 'bottom'
    obj['bright_character'] = args.character
    obj['bright_schema'] = 2
    obj['bright_material_mode'] = 'plain-fabric'
    obj['bright_geometry_authority'] = 'full-source-mesh'
    obj['bright_recipe'] = 'tools/author_human_sport_top.py --sport-bottom'
    obj['bright_uv_contract'] = 'Native body UVs; legacy denim atlas forbidden'
    obj['bright_waist_layering'] = 'Outer sports waistband over tucked jersey; full skin retained'
    maximum_reference_offset = 0.0
    for face, mapping in zip(faces, fit):
        source_face = body.data.polygons[mapping['sourceBodyFace']]
        source_tri = [runtime(body.data.vertices[index].co) for index in source_face.vertices]
        for index, barycentric in zip(face, mapping['barycentric']):
            reference = sum((point*weight for point, weight in zip(source_tri, barycentric)), Vector())
            maximum_reference_offset = max(maximum_reference_offset, (runtime(vertices[index])-reference).length)
    authored_offset = {'kind': 'body-derived-textile-drape' if textile_bridges else 'body-derived-normal-offset',
        'maximumMetres': maximum_reference_offset,
        'skinPositionsChanged': False, 'renderWeightsChanged': False,
        'meaning': 'Measured source-reference displacement, never a posed penetration tolerance'}
    destination.with_suffix('.bottom-fit-map.json').write_text(json.dumps({'schema': 1,
        'character': args.character, 'garment': 'bottom', 'bodyObject': 'bright.chest', 'garmentObject': 'bright.bottom',
        'bodyTrianglesInBlenderOrder': len(body.data.polygons), 'authoredReferenceOffset': authored_offset,
        'topFaces': fit}, separators=(',', ':'))+'\n')
    return {'vertices': len(vertices), 'triangles': len(faces), 'contours': contours,
        'sourceBodyUnmasked': True, 'waistY': args.waist, 'ankleCuffY': args.pant_cuff,
        'sourceVertexClearanceRange': None if textile_bridges or directional_offset else [min(clearances), max(clearances)],
        'normalOffsetRangeBeforeTextileBridges': [min(clearances), max(clearances)],
        'textileBridges': textile_bridges,
        'directionalOffsetRecipe': directional_offset,
        'authoredReferenceOffset': authored_offset,
        'layering': 'Jersey tucked '+format(args.waist-args.hem, '.3f')+'m below waistband; sports waistband clearance12mm above jersey6–9mm',
        'materialMode': 'plain-fabric', 'textileStatus': 'NEW_BODY_UV_BAKE_REQUIRED'}


def apply_garment_offset_recipe(vertices, source_points, filename, character='marc', part='bottom'):
    """Apply measured rest-offset directions, guarded by real source points.

    The optional recipe is a CPU deformation study result. It may only edit
    its declared inguinal or anterior shoulder textile patch; it cannot move
    anatomy, joints, UVs, indices, weights, waist or neck. Every entry must match BOTH its body
    reference and its current cloth point before any source change is made.
    """
    path = Path(filename).resolve()
    data = json.loads(path.read_text())
    if data.get('character', 'marc') != character:
        raise RuntimeError('A directional textile recipe belongs to its own anatomical source character; no cross-character reuse')
    if data.get('garment', part) != part:
        raise RuntimeError('Directional textile recipe part mismatch')
    planned = {}
    maximum = 0.0
    for entry in data['entries']:
        p, old, offset = [Vector(entry[key]) for key in ('bodyBindPoint', 'clothBindPoint', 'targetOffset')]
        region = (.09 < abs(p.x) < .24 and .02 < p.y < .24 and 0 < p.z < .17) if part == 'bottom' else (.14 < abs(p.x) < .36 and .84 < p.y < 1.08 and -.08 < p.z < .18)
        if not region:
            raise RuntimeError('Directional textile recipe escaped its declared anatomical cloth region')
        if not .003 <= offset.length <= .0150001:
            raise RuntimeError('Directional textile source offset must remain within measured 3–15mm bounds')
        matches = [i for i, reference in enumerate(source_points)
            if (reference-p).length <= 3e-7 and (runtime(vertices[i])-old).length <= 3e-7]
        if not matches:
            raise RuntimeError('Directional textile recipe does not match the current guarded source point: '+json.dumps(entry))
        for index in matches:
            target = source_points[index]+offset
            if index in planned and (planned[index]-target).length > 3e-7:
                raise RuntimeError('Conflicting directional offsets on one welded cloth source vertex')
            planned[index] = target
            maximum = max(maximum, (target-runtime(vertices[index])).length)
    if not planned:
        raise RuntimeError('A directional textile recipe must change a concrete matched source patch')
    for index, target in planned.items():
        vertices[index] = blender(target)
    return {'file': str(path), 'SHA256': hashlib.sha256(path.read_bytes()).hexdigest(),
        'matchedMasterVertices': len(planned), 'maximumClothPositionChange': maximum,
        'strategy': 'Measured posed-normal offset direction precompensation in the '+('external inguinal fold' if part == 'bottom' else 'anterior acromial cloth cap'),
        'bodyPositionsChanged': 0, 'renderWeightsChanged': 0, 'UVIndicesChanged': False,
        'waistAndCuffsUntouched': part == 'bottom', 'waistHemAndNeckUntouched': True,
        'fitVerdict': 'PENDING actual exported45pose qualification'}


def drape_top_front(body, garment_vertices, source_points, clearance=.008, vertical_tension=.65):
    """Tension a jersey front across its OWN torso sections, with slight sag.

    Horizontal convex envelopes bridge the sternum between the true pectoral
    volumes. Upper concave profiles interpolate the cloth fall from bust to
    abdomen. This does not reconstruct or inflate the body, lower skin peaks,
    paint shadows, or alter the fitted waist and cervical/shoulder openings.
    """
    points = [runtime(vertex.co) for vertex in body.vertices]
    triangles = [[points[i] for i in poly.vertices] for poly in body.polygons
        if min(points[i].y for i in poly.vertices) <= .95 and max(points[i].y for i in poly.vertices) >= .48
        and min(abs(points[i].x) for i in poly.vertices) < .275]

    def convex_hull(values):
        values = sorted(set((round(p.x, 8), round(p.z, 8)) for p in values if abs(p.x) < .275))
        def cross(a, b, c):
            return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
        lower, upper = [], []
        for p in values:
            while len(lower) >= 2 and cross(lower[-2], lower[-1], p) <= 0:
                lower.pop()
            lower.append(p)
        for p in reversed(values):
            while len(upper) >= 2 and cross(upper[-2], upper[-1], p) <= 0:
                upper.pop()
            upper.append(p)
        return lower[:-1]+upper[:-1]

    levels = [.49+i*.01 for i in range(46)]
    sections = []
    for y in levels:
        intersections = []
        for tri in triangles:
            if min(p.y for p in tri) > y or max(p.y for p in tri) < y:
                continue
            for i, a in enumerate(tri):
                b = tri[(i+1)%3]
                if (a.y-y)*(b.y-y) <= 0 and abs(a.y-b.y) > 1e-10:
                    intersections.append(a.lerp(b, (y-a.y)/(b.y-a.y)))
        sections.append(convex_hull(intersections))

    def section_front(contour, x):
        values = []
        for i, a in enumerate(contour):
            b = contour[(i+1)%len(contour)]
            if min(a[0], b[0])-1e-8 <= x <= max(a[0], b[0])+1e-8 and abs(b[0]-a[0]) > 1e-10:
                values.append(a[1]+(b[1]-a[1])*(x-a[0])/(b[0]-a[0]))
        return max(values) if values else None

    def sample(profile, y):
        for a, b in zip(profile, profile[1:]):
            if a[0] <= y <= b[0]:
                return a[1]+(b[1]-a[1])*(y-a[0])/(b[0]-a[0])
        return None

    profiles = {}
    changed, maximum, by_height = 0, 0.0, defaultdict(lambda: [0, 0.0])
    for index, p in enumerate(source_points):
        weight = smooth(.50, .56, p.y)*(1-smooth(.86, .92, p.y))
        weight *= (1-smooth(.18, .245, abs(p.x)))*smooth(.015, .075, p.z)
        if weight <= 1e-7:
            continue
        q = runtime(garment_vertices[index])
        key = float(q.x)
        if key not in profiles:
            profile = [(y, z) for y, contour in zip(levels, sections) if (z := section_front(contour, q.x)) is not None]
            upper = []
            for item in profile:
                while len(upper) >= 2 and ((upper[-1][0]-upper[-2][0])*(item[1]-upper[-2][1])-(upper[-1][1]-upper[-2][1])*(item[0]-upper[-2][0])) >= -1e-12:
                    upper.pop()
                upper.append(item)
            profiles[key] = profile, upper
        horizontal, upper = profiles[key]
        h, v = sample(horizontal, q.y), sample(upper, q.y)
        if h is None or v is None:
            continue
        target = h+vertical_tension*max(0.0, v-h)+clearance
        delta = max(0.0, target-q.z)*weight
        if delta <= 1e-7:
            continue
        q.z += delta
        garment_vertices[index] = blender(q)
        changed += 1
        maximum = max(maximum, delta)
        band = round(p.y/.05)*.05
        by_height[band][0] += 1
        by_height[band][1] = max(by_height[band][1], delta)
    return {'strategy': 'Actual torso horizontal convex bridge plus vertical bust-to-abdomen tension envelope with sag',
        'source': 'Own anatomical body sections, torso-only |x|<.275m, not another character or a muscle cage',
        'changedOuterVertices': changed, 'maximumAdditionalForwardClothDisplacement': maximum,
        'verticalTensionFraction': vertical_tension, 'frontClearance': clearance,
        'supportY': [.50, .92], 'fullSupportY': [.56, .86], 'supportX': [-.245, .245],
        'waistHemNeckUnchanged': True, 'bodyPositionsOrWeightsChanged': False,
        'heightBands': {format(k, '.2f'): {'vertices': v[0], 'maxDelta': v[1]} for k, v in sorted(by_height.items())},
        'fitAndVisualVerdict': 'PENDING actual source bind/pose surfaces and native views'}


def drape_pants_concavities(body, garment_vertices, source_points, args):
    """Bridge the gluteal cleft and form a real suspended crotch gusset.

    Skin-normal extrusion points into the opposite buttock along the cleft.
    Textile spans that concavity. Horizontal section hulls provide its actual
    rear envelope; only a narrow back panel uses that envelope. The underside
    has a bounded additional drop, rather than being copied into the skin fold.
    No body vertex, render weight, waist plane or physical proxy is changed.
    """
    points = [runtime(v.co) for v in body.vertices]
    triangles = [tuple(face.vertices) for face in body.polygons]

    def hull(values):
        values = sorted(set((round(p.x, 8), round(p.z, 8)) for p in values))
        def cross(a, b, c):
            return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
        lower, upper = [], []
        for p in values:
            while len(lower) >= 2 and cross(lower[-2], lower[-1], p) <= 0:
                lower.pop()
            lower.append(p)
        for p in reversed(values):
            while len(upper) >= 2 and cross(upper[-2], upper[-1], p) <= 0:
                upper.pop()
            upper.append(p)
        return lower[:-1]+upper[:-1]

    cache = {}
    def section(y):
        key = round(y/.0025)
        if key not in cache:
            level, intersections = key*.0025, []
            for ids in triangles:
                p = [points[i] for i in ids]
                if min(v.y for v in p) > level or max(v.y for v in p) < level:
                    continue
                for i in range(3):
                    a, b = p[i], p[(i+1)%3]
                    if (a.y-level)*(b.y-level) <= 0 and abs(a.y-b.y) > 1e-10:
                        intersections.append(a.lerp(b, (level-a.y)/(b.y-a.y)))
            cache[key] = hull(intersections)
        return cache[key]

    def rear_envelope(y, x):
        contour = section(y)
        values = []
        for i, a in enumerate(contour):
            b = contour[(i+1)%len(contour)]
            if min(a[0], b[0])-1e-8 <= x <= max(a[0], b[0])+1e-8 and abs(b[0]-a[0]) > 1e-10:
                values.append(a[1]+(b[1]-a[1])*(x-a[0])/(b[0]-a[0]))
        return min(values) if values else None

    moved_back, moved_crotch, maximum = 0, 0, 0.0
    for i, p in enumerate(source_points):
        old = runtime(garment_vertices[i])
        q = old.copy()
        back = (1-smooth(.025, .075, abs(p.x)))*smooth(.09, .13, p.y)*(1-smooth(-.075, -.035, p.z))
        if back > 1e-6:
            rear = rear_envelope(p.y, p.x)
            if rear is not None:
                clearance = args.bottom_clearance+.002*smooth(.24, .29, p.y)
                target = min(q.z, rear-clearance)
                q.z += (target-q.z)*back
                if abs(q.z-old.z) > 1e-7:
                    moved_back += 1
        crotch = (1-smooth(.012, .045, abs(p.x)))*smooth(-.02, .04, p.y)*(1-smooth(.105, .15, p.y))
        # The extra drop belongs under the perineum. Its front edge returns
        # smoothly to the normal-offset front panel; extending the drop up the
        # anterior pelvis creates a measured tangential miss in the tuck.
        crotch *= smooth(-.13, -.04, p.z)*(1-smooth(-.005, args.crotch_front_end, p.z))
        if crotch > 1e-6:
            target = min(q.y, p.y-.024)
            q.y += (target-q.y)*crotch
            if abs(q.y-old.y) > 1e-7:
                moved_crotch += 1
        garment_vertices[i] = blender(q)
        maximum = max(maximum, (q-old).length)
    return {'strategy': 'Narrow rear textile panel bridges actual section convex envelope; suspended 24mm source-relative crotch gusset',
        'backVerticesChanged': moved_back, 'crotchVerticesChanged': moved_crotch,
        'maximumAdditionalClothDisplacement': maximum, 'sectionStepMetres': .0025,
        'crotchFrontTransitionZ': [-.005, args.crotch_front_end],
        'bodyVerticesChanged': 0, 'renderWeightsChanged': 0,
        'fitVerdict': 'PENDING: real bind/pose/interlayer triangle tests required'}


def finish_top_offset_only(destination, filename, report_path=None):
    """Finish one textile patch in place, preserving the complete body/cut."""
    import importlib.util
    spec = importlib.util.spec_from_file_location('bright_forearm_source_helpers',
        Path(__file__).with_name('author_human_forearm_stations.py'))
    helpers = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(helpers)
    source = Path(bpy.data.filepath).resolve()
    source_sha = hashlib.sha256(source.read_bytes()).hexdigest()
    recipe = json.loads(Path(filename).read_text())
    if recipe.get('baseBlendSHA256') != source_sha:
        raise RuntimeError('A finishing recipe must target the exact saved source SHA')
    baseline_text = bpy.data.texts['BRIGHT_HUMAN_BASELINE.json'].as_string()
    character = json.loads(baseline_text)['character']
    meshes = {obj.name: obj for obj in bpy.data.objects if obj.type == 'MESH'}
    before = {name: helpers.geometry_state(obj) for name, obj in meshes.items()}
    weights = {name: [helpers.weight_map(obj, v) for v in obj.data.vertices]
               for name, obj in meshes.items()}
    body, top = meshes['bright.chest'], meshes['bright.top']
    mesh = top.data
    source_faces = mesh.attributes['bright_source_body_face']
    barycentric = mesh.attributes['bright_body_barycentric']
    references = [None]*len(mesh.vertices)
    for polygon in mesh.polygons:
        parent = body.data.polygons[source_faces.data[polygon.index].value]
        if len(parent.vertices) != 3:
            raise RuntimeError('The saved conforming body must be explicitly triangulated')
        points = [runtime(body.data.vertices[index].co) for index in parent.vertices]
        for loop_id in polygon.loop_indices:
            vertex = mesh.loops[loop_id].vertex_index
            coordinates = barycentric.data[loop_id].vector
            point = sum((points[k]*coordinates[k] for k in range(3)), Vector())
            if references[vertex] is not None and (references[vertex]-point).length > 3e-7:
                raise RuntimeError('A welded source vertex has inconsistent body anchors')
            references[vertex] = point
    if any(point is None for point in references):
        raise RuntimeError('All source garment vertices must retain their exact body mapping')
    original = [vertex.co.copy() for vertex in mesh.vertices]
    vertices = [point.copy() for point in original]
    recipe_report = apply_garment_offset_recipe(vertices, references, filename, character, 'top')
    moved = {index: vertices[index]-original[index] for index in range(len(vertices))
             if (vertices[index]-original[index]).length > 1e-10}
    # An outer corner and its 1.8mm turned rim share the same body anchor.
    # Transport both by the same delta rather than opening a false edge seam.
    all_moves = dict(moved)
    for index, delta in moved.items():
        for other, point in enumerate(references):
            if (point-references[index]).length <= 3e-7:
                if other in all_moves and (all_moves[other]-delta).length > 3e-7:
                    raise RuntimeError('A measured offset field disagrees at a welded rim anchor')
                all_moves[other] = delta
    for index, delta in all_moves.items():
        mesh.vertices[index].co = original[index]+delta
    mesh.update()
    normal_report = apply_garment_rim_normals(parts=('top',))
    after = {name: helpers.geometry_state(obj) for name, obj in meshes.items()}
    for name, obj in meshes.items():
        if name != top.name and before[name] != after[name]:
            raise RuntimeError('A top-only finishing recipe changed another object: '+name)
        if [helpers.weight_map(obj, v) for v in obj.data.vertices] != weights[name]:
            raise RuntimeError('A measured textile offset changed skin weights: '+name)
    stable_top = [key for key in before[top.name] if key not in ['positions', 'cornerNormals']]
    if any(before[top.name][key] != after[top.name][key] for key in stable_top):
        raise RuntimeError('A finishing recipe changed the authored cut, UVs, groups or matrices')
    if bpy.data.texts['BRIGHT_HUMAN_BASELINE.json'].as_string() != baseline_text:
        raise RuntimeError('Source bind metadata changed during textile finishing')
    # Keep the source's forearm witness truthful after this later top-only edit.
    witness = bpy.data.texts.get('BRIGHT_HUMAN_FOREARM_STATIONS.json')
    if witness:
        value = json.loads(witness.as_string())
        value['geometryHashes'][top.name] = helpers.digest(after[top.name])
        value.setdefault('laterGarmentFinishes', []).append({'kind': 'measured-top-offset',
            'parentSourceSHA256': source_sha, 'bodyWeightsAndGeometryUnchanged': True})
        witness.clear()
        witness.write(json.dumps(value, separators=(',', ':')))
    report = {'schema': 1, 'kind': 'guarded-top-offset-source-finish',
        'source': str(source), 'sourceSHA256': source_sha, 'recipe': recipe_report,
        'modifiedOuterMasterVertices': len(moved), 'modifiedTotalMasterVerticesIncludingRim': len(all_moves),
        'maximumClothVertexChange': max((delta.length for delta in all_moves.values()), default=0),
        'bodyHeadHairHandsMorphsExact': True, 'allSkinWeightsExact': True,
        'topUVTrianglesCutExact': True, 'normalFinish': normal_report, 'physicalProxyChanged': False}
    record = bpy.data.texts.new('BRIGHT_HUMAN_TEXTILE_FINISH.json')
    record.write(json.dumps(report, separators=(',', ':')))
    bpy.context.preferences.filepaths.save_version = 0
    bpy.ops.wm.save_as_mainfile(filepath=str(destination), compress=True)
    if hashlib.sha256(source.read_bytes()).hexdigest() != source_sha:
        raise RuntimeError('The accepted parent source changed')
    report['destination'] = str(destination)
    report['destinationSHA256'] = hashlib.sha256(destination.read_bytes()).hexdigest()
    for suffix in ('.fit-map.json', '.bottom-fit-map.json'):
        parent, target = source.with_suffix(suffix), destination.with_suffix(suffix)
        data = json.loads(parent.read_text())
        data['sourceBlendSHA256'] = report['destinationSHA256']
        data['textileFinishSourceParent'] = {'blend': str(source), 'blendSHA256': source_sha,
            'mapSHA256': hashlib.sha256(parent.read_bytes()).hexdigest(),
            'bodyAndBarycentricsUnchanged': True}
        target.write_text(json.dumps(data, separators=(',', ':'))+'\n')
    path = Path(report_path).resolve() if report_path else destination.with_suffix('.textile-finish.json')
    path.write_text(json.dumps(report, indent=2)+'\n')
    print(json.dumps(report), flush=True)


def parse():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--output', required=True)
    parser.add_argument('--finish-rim-normals', action='store_true', help='Normal-only finalization of existing top/bottom: smooth outer surface, flat physical turned edge; never rebuilds geometry')
    parser.add_argument('--finish-top-offset', help='Apply one measured guarded TOP-only offset recipe to this saved source; no recut, body change, UV or weight change')
    parser.add_argument('--character', choices=['marc', 'claire'], help='Must match the saved anatomical source identity; geometry is always derived from that source body')
    parser.add_argument('--body-source', help='Optional healthy pre-cloth body source, imported once before the new combined garment partition')
    parser.add_argument('--hem', type=float, default=.27)
    parser.add_argument('--sleeve', type=float, default=.02)
    parser.add_argument('--front-armhole-scoop', type=float, default=0, help='Ergonomic front-only armhole setback along the true upper-arm axis; never cuts or masks skin')
    parser.add_argument('--back-armhole-scoop', type=float, default=0, help='Back deltoid armhole setback along the true upper-arm axis; never cuts or masks skin')
    parser.add_argument('--singlet-shoulder-edge', type=float, help='True lateral strap edge at the top shoulder, blended C1 from the humeral armhole between bodyY .965 and1.005')
    parser.add_argument('--clearance', type=float, default=.006)
    parser.add_argument('--axilla-ease', type=float, default=0,
                        help='Historical Marc-only diagnostic ease; new source-derived mini-cap garments use zero')
    parser.add_argument('--sport-bottom', action='store_true', help='Build a new body-derived sports bottom in the same conforming skin partition')
    parser.add_argument('--waist', type=float, default=.31)
    parser.add_argument('--pant-cuff', type=float, default=-.68)
    parser.add_argument('--bottom-clearance', type=float, default=.010)
    parser.add_argument('--textile-bridges', action='store_true', help='Drape narrow rear/crotch textile panels over skin concavities instead of extruding into the opposite skin surface')
    parser.add_argument('--crotch-front-end', type=float, default=.035, help='End of the additional underside-gusset drop; front panel retains its measured normal clearance')
    parser.add_argument('--bottom-offset-recipe', help='Guarded measured rest-offset direction recipe for the external inguinal textile patch')
    parser.add_argument('--top-offset-recipe', help='Guarded measured rest-offset direction recipe for this character\'s anterior cloth caps')
    parser.add_argument('--front-textile-drape', action='store_true', help='Bridge the true torso front sections into a jersey drape; preserves body, waist, hem and neck')
    parser.add_argument('--cap-head-redistribution', action='store_true', help='Apply the measured C1 lateral-cap render ownership correction on body and derived top; never moves the physical rig')
    parser.add_argument('--cap-head-donors', choices=['proportional', 'anatomic'], default='proportional', help='Anatomic: lower deltoid follows native mixture, upper acromion transitions to existing clavicle/torso influences')
    parser.add_argument('--neutral-neck', action='store_true', help='Compatibility flag: this garment tool always preserves the source head and neck')
    parser.add_argument('--report')
    return parser.parse_args(sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else [])


def main():
    args = parse()
    destination = Path(args.output).resolve()
    source_file = Path(bpy.data.filepath).resolve()
    if destination == source_file or destination.exists():
        raise RuntimeError('A new source candidate path is required; never overwrite the input')
    destination.parent.mkdir(parents=True, exist_ok=True)
    if args.finish_rim_normals:
        finish_rim_normals_only(destination, args.report)
        return
    if args.finish_top_offset:
        finish_top_offset_only(destination, args.finish_top_offset, args.report)
        return
    base = json.loads(bpy.data.texts['BRIGHT_HUMAN_BASELINE.json'].as_string())
    args.character = args.character or base['character']
    if args.character not in ('marc', 'claire') or base['character'] != args.character:
        raise RuntimeError('Character identity must match the actual saved source')
    if args.character != 'marc' and args.axilla_ease:
        raise RuntimeError('The historical Marc axilla diagnostic field cannot be transferred to another anatomical character')
    if not 0 <= args.front_armhole_scoop <= .025 or not 0 <= args.back_armhole_scoop <= .025:
        raise RuntimeError('Armhole setbacks must remain within the explicit local sports-cut range')
    if args.singlet_shoulder_edge is not None and not .225 <= args.singlet_shoulder_edge <= .25:
        raise RuntimeError('A singlet must retain a broad, anatomically placed shoulder strap')
    expected_neck = 94 if args.character == 'marc' else 96
    body = bpy.data.objects['bright.chest']
    body_provenance = None
    if args.body_source:
        donor_path = Path(args.body_source).resolve()
        current_matrix = body.matrix_world.copy()
        current_groups = [group.name for group in body.vertex_groups]
        rig = bpy.data.objects['bright.render-bind']
        with bpy.data.libraries.load(str(donor_path), link=False) as (available, imported):
            if 'bright.chest' not in available.objects:
                raise RuntimeError('Pre-cloth body source lacks bright.chest')
            imported.objects = ['bright.chest']
        donor = imported.objects[0]
        if [group.name for group in donor.vertex_groups] != current_groups:
            raise RuntimeError('Pre-cloth source render palette differs')
        if max(abs(donor.matrix_world[i][j]-current_matrix[i][j]) for i in range(4) for j in range(4)) > 1e-10:
            raise RuntimeError('Pre-cloth source bind matrix differs')
        if donor.get('bright_character', args.character) != args.character:
            raise RuntimeError('Pre-cloth body source must belong to the same character')
        anatomical_boundaries(donor.data, expected_neck)
        for modifier in donor.modifiers:
            if modifier.type != 'ARMATURE':
                raise RuntimeError('Unexpected pre-cloth body modifier')
            modifier.object = rig
        bpy.data.objects.remove(body, do_unlink=True)
        donor.name = 'bright.chest'
        bpy.context.collection.objects.link(donor)
        body = donor
        body_provenance = {'source': str(donor_path), 'SHA256': hashlib.sha256(donor_path.read_bytes()).hexdigest(),
            'reason': 'Healthy pre-cloth skin prevents accumulated Float32 recut slivers; head/hair/hands remain main source authority'}
    if len(body.data.polygons) < 7000:
        raise RuntimeError('The complete anatomical body is required, not the old garment mask')
    root = Path(__file__).resolve().parent.parent
    wardrobe = json.loads((root/'game3d/src/data/native-wardrobe-bind.json').read_text())
    bone_names = [entry['name'] for entry in base['bones']]
    if bone_names[:19] != wardrobe['bones'] or len(bone_names) not in (19, 21):
        raise RuntimeError('Saved source palette must retain the exact native nineteen-entry prefix')
    if len(bone_names) == 21 and bone_names[19:] != ['forearmProximalNegative', 'forearmProximalPositive']:
        raise RuntimeError('Unknown render-only palette extension')
    bind_arms = wardrobe['characters'][args.character]['bindArms']
    neck_edits = {'head': 0, 'body': 0}
    axes = {sign: Vector(bind_arms[suffix]['upper'][1]) for suffix, sign in [('Positive', 1), ('Negative', -1)]}
    origins = {sign: Vector((sign*.25, .96, 0)) for sign in (-1, 1)}

    # The anatomical seed owns the neck, including the explicit mid-cervical
    # head/body split. Derive a real crew opening from that boundary, rather
    # than reusing an ellipse calibrated to the rejected cylindrical neck.
    source_points = [runtime(vertex.co) for vertex in body.data.vertices]
    source_edges = Counter(tuple(sorted((polygon.vertices[i], polygon.vertices[(i+1)%3])))
        for polygon in body.data.polygons for i in range(3))
    neck_boundary_ids = {index for edge, count in source_edges.items() if count == 1
        and all(source_points[index].y > .95 and abs(source_points[index].x) < .18 for index in edge)
        for index in edge}
    if len(neck_boundary_ids) != expected_neck:
        raise RuntimeError('A complete anatomical cervical body boundary is required')
    neck_boundary = [source_points[index] for index in neck_boundary_ids]
    collar_y = max(p.y for p in neck_boundary)+.015
    collar_z = (min(p.z for p in neck_boundary)+max(p.z for p in neck_boundary))*.5
    collar_rx = max(abs(p.x) for p in neck_boundary)*1.15
    collar_rz = max(abs(p.z-collar_z) for p in neck_boundary)*1.15
    collar_ry = .12
    boundary_value = max((p.x/collar_rx)**2+((p.z-collar_z)/collar_rz)**2
        +((p.y-collar_y)/collar_ry)**2 for p in neck_boundary)
    if boundary_value > .82:
        scale = math.sqrt(boundary_value/.80)
        collar_rx *= scale
        collar_rz *= scale
    collar = {'derivedFromActualBodyCervicalBoundary': len(neck_boundary),
        'center': [0, collar_y, collar_z], 'radii': [collar_rx, collar_ry, collar_rz],
        'policy': 'Complete anatomical head/body boundary lies strictly inside the opening; no source head/neck sculpt is applied'}
    def hem(p):
        return p.y - args.hem

    def sleeve(p, sign):
        # Torso remains whole at the side seam; the outer arm ends on a real
        # humeral plane. Unlike the old long polo, skin exists under this cut.
        along = (p-origins[sign]).dot(axes[sign])
        front_setback = args.front_armhole_scoop*smooth(.015, .065, p.z)
        back_setback = args.back_armhole_scoop*smooth(.015, .065, -p.z)
        outer = args.sleeve-front_setback-back_setback-along
        if args.singlet_shoulder_edge is not None:
            # The acromion lies above the humeral origin and therefore cannot
            # be released by a shorter sleeve plane alone. A real singlet has
            # an outer strap edge here, joined smoothly to its front/back
            # armhole. The complete underlying body is never cut or masked.
            upper = smooth(.965, 1.005, p.y)
            outer = (1-upper)*outer+upper*(args.singlet_shoulder_edge-p.x*sign)
        return max(.215 - p.x*sign, outer)

    def neckline(p):
        return (p.x/collar_rx)**2 + ((p.y-collar_y)/collar_ry)**2 + ((p.z-collar_z)/collar_rz)**2 - 1

    fields = [hem, lambda p: sleeve(p, 1), lambda p: sleeve(p, -1), neckline]
    bottom_fields = [lambda p: args.waist-p.y, lambda p: p.y-args.pant_cuff] if args.sport_bottom else None
    selected_faces, bottom_faces, retopology = conform_body_to_garment(body, fields, axes, origins, args.sleeve, bottom_fields, expected_neck)
    cap_ownership = correct_cap_head_ownership(body, bone_names, args.cap_head_donors, expected_neck) if args.cap_head_redistribution else None
    points = [runtime(vertex.co) for vertex in body.data.vertices]
    normals = [runtime(vertex.normal).normalized() for vertex in body.data.vertices]
    weights = [source_weight_map(body, vertex.index) for vertex in body.data.vertices]
    body.data.calc_loop_triangles()
    active_uv = body.data.uv_layers.active.data
    emitted = []
    for face in body.data.loop_triangles:
        if face.polygon_index not in selected_faces:
            continue
        polygon = []
        for local_index, loop_index in enumerate(face.loops):
            vertex = body.data.loops[loop_index].vertex_index
            polygon.append({'p': points[vertex].copy(), 'n': normals[vertex].copy(),
                'weights': weights[vertex].copy(), 'uv': active_uv[loop_index].uv.copy(),
                'bary': Vector(tuple(1.0 if i == local_index else 0.0 for i in range(3)))})
        for corner in range(1, len(polygon)-1):
            triangle = [polygon[0], polygon[corner], polygon[corner+1]]
            if (triangle[1]['p']-triangle[0]['p']).cross(triangle[2]['p']-triangle[0]['p']).length < 1e-12:
                continue
            emitted.append((face.polygon_index, triangle))

    vertices, uv_faces, faces, fit_faces, normals_out, weight_out = [], [], [], [], [], []
    original_points, vertex_ids, runtime_vertices = [], defaultdict(list), []
    max_dropped_weight = 0.0
    max_weld_weight_difference = 0.0
    max_weld_position_difference = 0.0
    clearances = []
    for source_face, triangle in emitted:
        ids, triangle_uv, triangle_bary = [], [], []
        for item in triangle:
            p, n = item['p'], item['n'].normalized()
            # Jersey has a little more breathing room over the abdomen and the
            # moving axilla. It is kept near the real shape, not sculpted into
            # spherical pectorals or an artificially narrow waist.
            core = 1-smooth(.18, .28, abs(p.x))
            abdomen = smooth(.29, .38, p.y)*(1-smooth(.62, .73, p.y))*core
            # A real local gusset follows the two measured source axillae.
            # Compact support leaves the clean neckline/cuffs/hem unchanged.
            axilla = (1-smooth(.040, .090, abs(abs(p.x)-.2417)))
            axilla *= 1-smooth(.045, .100, abs(p.y-.8698))
            axilla *= 1-smooth(.034, .075, abs(p.z-.0825))
            ease = args.clearance + .003*abdomen + args.axilla_ease*axilla
            outer = p+n*ease
            ranked = sorted(((name, value) for name, value in item['weights'].items() if value > 1e-8), key=lambda it: (-it[1], it[0]))
            max_dropped_weight = max(max_dropped_weight, sum(v for _, v in ranked[4:]))
            ranked = ranked[:4]
            total = sum(value for _, value in ranked)
            ranked = [(name, value/total) for name, value in ranked]
            # Adjacent clipped faces may differ by ~6e-8 in interpolated
            # Float32 weights. Including rounded weights in the vertex key
            # creates false split seams at rounding boundaries. Weld the
            # actual position, and explicitly bound any influence difference.
            # Quantization alone is not a tolerant weld: two float results on
            # opposite sides of a rounding threshold remain split. Probe the
            # neighbouring micron cells and bound the actual geometric error.
            key = tuple(math.floor(value*1e6) for value in outer)
            existing_id = None
            for dx in (-1, 0, 1):
                for dy in (-1, 0, 1):
                    for dz in (-1, 0, 1):
                        for candidate in vertex_ids.get((key[0]+dx, key[1]+dy, key[2]+dz), []):
                            distance = (runtime_vertices[candidate]-outer).length
                            if distance <= 3e-7:
                                existing_id = candidate
                                max_weld_position_difference = max(max_weld_position_difference, distance)
            if existing_id is None:
                existing_id = len(vertices)
                vertex_ids[key].append(existing_id)
                vertices.append(blender(outer))
                runtime_vertices.append(outer.copy())
                normals_out.append(n.copy())
                original_points.append(p.copy())
                weight_out.append(ranked)
                clearances.append(ease)
            else:
                existing = dict(weight_out[existing_id])
                incoming = dict(ranked)
                difference = max(abs(existing.get(name, 0)-incoming.get(name, 0)) for name in existing.keys() | incoming.keys())
                max_weld_weight_difference = max(max_weld_weight_difference, difference)
                if difference > 1e-5:
                    raise RuntimeError('Coincident cloth vertices have materially different weights; explicit transfer is required')
            ids.append(existing_id)
            triangle_uv.append(tuple(item['uv']))
            triangle_bary.append(list(item['bary']))
        faces.append(ids)
        uv_faces.append(triangle_uv)
        fit_faces.append({'sourceBodyFace': source_face, 'barycentric': triangle_bary, 'rim': False})

    top_directional_offset = apply_garment_offset_recipe(vertices, original_points, args.top_offset_recipe, args.character, 'top') if args.top_offset_recipe else None
    front_drape = drape_top_front(body.data, vertices, original_points) if args.front_textile_drape else None
    actual_reference_offsets = [(runtime(vertex)-reference).length for vertex, reference in zip(vertices, original_points)]

    # Real 1.8 mm turned edges: neckline, two cuffs and hem. Keep both outer and
    # inner rim outside the original body; this is not a mask hiding a leak.
    edge_counts, directed = Counter(), {}
    for index, face in enumerate(faces):
        for edge in range(3):
            a, b = face[edge], face[(edge+1)%3]
            key = tuple(sorted((a, b)))
            edge_counts[key] += 1
            directed[key] = (a, b, index, edge)
    boundaries = [directed[key] for key, count in edge_counts.items() if count == 1]
    adjacency = defaultdict(set)
    for a, b, _, _ in boundaries:
        adjacency[a].add(b)
        adjacency[b].add(a)
    wrong_degree = {index: len(neighbours) for index, neighbours in adjacency.items() if len(neighbours) != 2}
    if wrong_degree:
        diagnostic = {index: {'point': list(runtime(vertices[index])),
            'neighbours': {n: list(runtime(vertices[n])) for n in adjacency[index]}}
            for index in wrong_degree}
        raise RuntimeError('Cloth cut contains a branched/open boundary: ' + json.dumps(diagnostic))
    pending, boundary_components, boundary_labels = set(adjacency), [], []
    while pending:
        start = pending.pop()
        stack, component = [start], {start}
        while stack:
            index = stack.pop()
            for neighbour in adjacency[index]:
                if neighbour in pending:
                    pending.remove(neighbour)
                    component.add(neighbour)
                    stack.append(neighbour)
        boundary_components.append(len(component))
        center = sum((runtime(vertices[index]) for index in component), Vector())/len(component)
        label = 'hem' if center.y < .42 else 'cuffNegative' if center.x < -.20 else 'cuffPositive' if center.x > .20 else 'neckline'
        boundary_labels.append({'label': label, 'vertices': len(component), 'center': list(center)})
    if len(boundary_components) != 4:
        raise RuntimeError('Expected exactly neckline, hem and two cuff loops: ' + json.dumps(boundary_components))
    inner_ids = {}
    for a, b, face_index, edge in boundaries:
        for index in (a, b):
            if index not in inner_ids:
                inner_ids[index] = len(vertices)
                vertices.append(vertices[index]-blender(normals_out[index])*.0018)
                normals_out.append(normals_out[index].copy())
                original_points.append(original_points[index].copy())
                weight_out.append(list(weight_out[index]))
                clearances.append(clearances[index]-.0018)
        ia, ib = inner_ids[a], inner_ids[b]
        ua, ub = uv_faces[face_index][edge], uv_faces[face_index][(edge+1)%3]
        ba, bb = fit_faces[face_index]['barycentric'][edge], fit_faces[face_index]['barycentric'][(edge+1)%3]
        faces.extend([[b, a, ia], [b, ia, ib]])
        uv_faces.extend([[ub, ua, ua], [ub, ua, ub]])
        source_face = fit_faces[face_index]['sourceBodyFace']
        fit_faces.extend([{'sourceBodyFace': source_face, 'barycentric': [bb, ba, ba], 'rim': True},
                          {'sourceBodyFace': source_face, 'barycentric': [bb, ba, bb], 'rim': True}])

    mesh = bpy.data.meshes.new('bright.sport-top.authored')
    mesh.from_pydata(vertices, [], faces)
    mesh.update()
    uv_layer = mesh.uv_layers.new(name='Native body UV — new textile bake required')
    for polygon, uvs in zip(mesh.polygons, uv_faces):
        polygon.use_smooth = True
        for loop_index, uv in zip(polygon.loop_indices, uvs):
            uv_layer.data[loop_index].uv = uv
    for name, kind, values in [('bright_source_body_face', 'INT', [f['sourceBodyFace'] for f in fit_faces]),
                               ('bright_rim', 'BOOLEAN', [f['rim'] for f in fit_faces])]:
        attribute = mesh.attributes.new(name, kind, 'FACE')
        for item, value in zip(attribute.data, values):
            item.value = value
    bary = mesh.attributes.new('bright_body_barycentric', 'FLOAT_VECTOR', 'CORNER')
    for polygon, fit in zip(mesh.polygons, fit_faces):
        for loop_index, coordinates in zip(polygon.loop_indices, fit['barycentric']):
            bary.data[loop_index].vector = coordinates
    stable = mesh.attributes.new('bright_master_vertex_id', 'INT', 'POINT')
    for index, item in enumerate(stable.data):
        item.value = index

    old = bpy.data.objects.get('bright.top')
    if old is not None:
        bpy.data.objects.remove(old, do_unlink=True)
    top = bpy.data.objects.new('bright.top', mesh)
    bpy.context.collection.objects.link(top)
    top.matrix_world = body.matrix_world.copy()
    groups = {name: top.vertex_groups.new(name=name) for name in bone_names}
    for index, influences in enumerate(weight_out):
        for name, value in influences:
            groups[name].add([index], value, 'REPLACE')
    rig = bpy.data.objects.get('bright.render-bind')
    if rig:
        modifier = top.modifiers.new('Render bind reference — not baked on export', 'ARMATURE')
        modifier.object = rig
    mat = bpy.data.materials.new('Bright sporting jersey — new body UV textile')
    mat.use_nodes = True
    shader = mat.node_tree.nodes.get('Principled BSDF')
    shader.inputs['Base Color'].default_value = (.12, .46, .55, 1)
    shader.inputs['Roughness'].default_value = .83
    mesh.materials.append(mat)
    top['bright_part'] = 'top'
    top['bright_character'] = args.character
    top['bright_schema'] = 2
    top['bright_material_mode'] = 'plain-fabric'
    top['bright_geometry_authority'] = 'full-source-mesh'
    top['bright_recipe'] = 'tools/author_human_sport_top.py'
    top['bright_uv_contract'] = 'Interpolated native body UVs; old polo atlas forbidden'
    if not (top_directional_offset or front_drape):
        top['bright_surface_clearance_min'] = min(clearances)
        top['bright_surface_clearance_max'] = max(clearances)
    top['bright_source_reference_offset_min'] = min(actual_reference_offsets)
    top['bright_source_reference_offset_max'] = max(actual_reference_offsets)
    top['bright_body_faces_remain_unmasked'] = True
    bpy.context.scene['bright_new_sport_top'] = True
    bpy.context.scene['bright_geometry_schema_requested'] = 2
    bpy.context.scene['bright_no_polo_field_deformation'] = True

    bottom_report = create_sport_bottom(body, bottom_faces, bone_names, args, destination) if args.sport_bottom else None
    rim_normal_finish = apply_garment_rim_normals(('top', 'bottom') if args.sport_bottom else ('top',))

    destination.parent.mkdir(parents=True, exist_ok=True)
    sidecar = destination.with_suffix('.fit-map.json')
    sidecar.write_text(json.dumps({'schema': 1, 'character': args.character,
        'garment': 'top', 'bodyObject': 'bright.chest', 'topObject': 'bright.top',
        'bodyTrianglesInBlenderOrder': len(body.data.polygons),
        'topFaces': fit_faces}, separators=(',', ':'))+'\n')
    report = {'source': str(source_file), 'sourceSHA256': hashlib.sha256(source_file.read_bytes()).hexdigest(),
        'character': args.character,
        'preClothBodyProvenance': body_provenance,
        'destination': str(destination), 'strategy': ('new body-derived mini-cap sports outfit' if args.sport_bottom and args.sleeve <= .03
            else 'new body-derived sporting top'),
        'bodyVertices': len(body.data.vertices), 'bodyTriangles': len(body.data.polygons),
        'topVertices': len(vertices), 'topTriangles': len(faces), 'turnedBoundaryEdges': len(boundaries),
        'closedPhysicalBoundaryLoops': sorted(boundary_components),
        'physicalBoundaryLabels': boundary_labels,
        'hemY': args.hem, 'upperArmCuffDistance': args.sleeve,
        'frontArmholeSetbackMetres': args.front_armhole_scoop,
        'backArmholeSetbackMetres': args.back_armhole_scoop,
        'singletShoulderEdgeAbsX': args.singlet_shoulder_edge,
        'minimumClothClearanceAtSourceVertices': None if top_directional_offset or front_drape else min(clearances),
        'maximumClothClearanceAtSourceVertices': None if top_directional_offset or front_drape else max(clearances),
        'topSourceOffsetRangeAfterDrape': [min(actual_reference_offsets), max(actual_reference_offsets)],
        'topDirectionalOffsetRecipe': top_directional_offset,
        'frontTextileDrape': front_drape,
        'axillaGusset': {'additionalEase': args.axilla_ease,
            'sourceCenters': [[-.2417, .8698, .0825], [.2417, .8698, .0825]] if args.axilla_ease else [],
            'compactSupportRadii': [.090, .100, .075],
            'scope': 'cloth ease only; source skin, neckline, cuffs, hem and physical proxies untouched'},
        'maxDroppedInfluenceWeightBeforeFourWeightNormalization': max_dropped_weight,
        'maximumWeldedWeightDifference': max_weld_weight_difference,
        'maximumWeldedPositionDifference': max_weld_position_difference,
        'fitMapping': str(sidecar), 'fullBodyUnmasked': True,
        'synchronizedCervicalSourceEdits': neck_edits,
        'conformingBodyTopRetopology': retopology,
        'capHeadOwnership': cap_ownership,
        'anatomicalCollar': collar,
        'sportBottom': bottom_report,
        'rimNormalFinish': rim_normal_finish,
        'physicalProxyChanged': False, 'visualStatus': 'NOT_REVIEWED',
        'textileAtlasStatus': 'NEW_BAKE_REQUIRED_ON_BODY_UV',
        'note': 'Positive source-vertex clearance is not proof of triangle clearance in animation; CPU surface tests and actual films are required.'}
    report_path = Path(args.report).resolve() if args.report else destination.with_suffix('.authoring.json')
    report_path.write_text(json.dumps(report, indent=2)+'\n')
    bpy.context.preferences.filepaths.save_version = 0
    bpy.ops.wm.save_as_mainfile(filepath=str(destination), compress=True)
    # Bind the exact correspondence sidecars to the saved authority. This is
    # outside the .blend, so it cannot create a circular source hash.
    candidate_sha = hashlib.sha256(destination.read_bytes()).hexdigest()
    for path in [sidecar]+([destination.with_suffix('.bottom-fit-map.json')] if args.sport_bottom else []):
        data = json.loads(path.read_text())
        data['sourceBlendSHA256'] = candidate_sha
        path.write_text(json.dumps(data, separators=(',', ':'))+'\n')
    print(json.dumps(report))


if __name__ == '__main__':
    main()
