"""UNAPPLIED research prototype for Claire's open-forehead hairstyle.

No bpy, file IO, source imports, renderer or asset export is present. This file
has NOT been applied to a source head or hair. Parameters below are provisional,
not an accepted production sculpt. Root gate 4 must precede source application.

All positions use native head-local runtime metres, not Blender (x,-z,y).
The caller supplies source/edited head points with the SAME triangle order.
For a point already carried with the edited skull, pass that edited mesh for
both source_head and edited_head. Do not apply cranial casting twice.

The intended flow is surface intrinsic: an anchor advances tangentially over
the actual edited triangles while its complete hair-to-skin residual rotates
with the surface. It does not lift a sheet vertically or snap all cards to one
normal offset. Apply the resulting Basis delta unchanged to Air inertia.
"""
from dataclasses import dataclass
import math


def add(a, b):
    return tuple(x+y for x, y in zip(a, b))


def sub(a, b):
    return tuple(x-y for x, y in zip(a, b))


def mul(a, scalar):
    return tuple(x*scalar for x in a)


def dot(a, b):
    return sum(x*y for x, y in zip(a, b))


def cross(a, b):
    return (a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2], a[0]*b[1]-a[1]*b[0])


def length(a):
    return math.sqrt(dot(a, a))


def unit(a):
    size = length(a)
    if size < 1e-12:
        raise ValueError('Degenerate vector; no invented surface direction')
    return mul(a, 1/size)


def smooth(a, b, x):
    t = max(0., min(1., (x-a)/(b-a)))
    return t*t*(3-2*t)


def interpolate_line(x, rows):
    """Linear source-design profile, not a measured scalp approximation."""
    if x <= rows[0][0]:
        return rows[0][1]
    for a, b in zip(rows, rows[1:]):
        if x <= b[0]:
            t = (x-a[0])/(b[0]-a[0])
            return a[1]+(b[1]-a[1])*t
    return rows[-1][1]


@dataclass(frozen=True)
class SlideDesign:
    # Measured left fringe is near Y=.029 at X=-.09; other knots need source
    # calibration. This is deliberately separate from Marc's short-hair cage.
    old_line: tuple = ((-.155, -.020), (-.110, .012), (-.090, .029),
                       (-.045, .054), (0., .077), (.055, .100),
                       (.105, .110), (.155, .020))
    actual_brow_y: float = .075076
    forehead_clearance: float = .045
    temporal_lowering: float = .016
    protected_y: float = -.10
    crown_y: float = .23
    step_metres: float = .0015
    convergence_y: float = .00008
    maximum_steps: int = 320
    local_rings: int = 2
    maximum_projection_distance: float = .004
    maximum_anchor_step: float = .002
    maximum_step_normal_degrees: float = 38.
    maximum_initial_residual: float = .075
    maximum_flow_length: float = .24
    front_start_z: float = .075
    front_full_z: float = .135
    front_full_half_width: float = .10
    front_end_half_width: float = .155
    # Field lookup alone uses a common normal layer, preserving separate card
    # depths instead of giving each parallel layer a slightly different flow.
    field_normal_offset: float = .010


def region_weight(p, design=SlideDesign()):
    # This exact early branch is intentional. Never numerically drift roots,
    # posterior braid cards or their source-wind endpoints.
    x, y, z = p
    if y <= design.protected_y or y >= design.crown_y:
        return 0.
    return (smooth(design.protected_y, .025, y)*smooth(design.front_start_z, design.front_full_z, z)
            *(1-smooth(design.front_full_half_width, design.front_end_half_width, abs(x))))


def monotone_three_knot_y(y, old_y, new_y, low=-.10, high=.23):
    """C1 monotone Hermite remap: fixed low root, lifted line, fixed crown.

    Unit end derivatives join the exact identity outside the domain. A
    Fritsch-Carlson limiter keeps intermediate spans monotone. This map changes
    an intrinsic flow target; it is never directly assigned to hair.position.y.
    """
    if y <= low or y >= high:
        return y
    if not low < old_y < high or not old_y <= new_y < high:
        raise ValueError('Invalid provisional frontal-line/crown construction')
    xs = (low, old_y, high)
    ys = (low, new_y, high)
    slopes = ((ys[1]-ys[0])/(xs[1]-xs[0]), (ys[2]-ys[1])/(xs[2]-xs[1]))
    derivatives = [1., 2*slopes[0]*slopes[1]/(slopes[0]+slopes[1]), 1.]
    for i, slope in enumerate(slopes):
        alpha, beta = derivatives[i]/slope, derivatives[i+1]/slope
        radius = math.hypot(alpha, beta)
        if radius > 3:
            factor = 3/radius
            derivatives[i] = factor*alpha*slope
            derivatives[i+1] = factor*beta*slope
    i = 0 if y <= old_y else 1
    h = xs[i+1]-xs[i]
    t = (y-xs[i])/h
    return ((2*t**3-3*t*t+1)*ys[i] + (t**3-2*t*t+t)*h*derivatives[i]
            +(-2*t**3+3*t*t)*ys[i+1] + (t**3-t*t)*h*derivatives[i+1])


def closest_point_on_tri(p, a, b, c):
    """Ericson triangle-region test, returning exact point and barycentrics."""
    ab, ac, ap = sub(b, a), sub(c, a), sub(p, a)
    if length(cross(ab, ac)) < 1e-12:
        raise ValueError('Degenerate actual scalp triangle')
    d1, d2 = dot(ab, ap), dot(ac, ap)
    if d1 <= 0 and d2 <= 0:
        return a, (1., 0., 0.)
    bp = sub(p, b)
    d3, d4 = dot(ab, bp), dot(ac, bp)
    if d3 >= 0 and d4 <= d3:
        return b, (0., 1., 0.)
    vc = d1*d4-d3*d2
    if vc <= 0 and d1 >= 0 and d3 <= 0:
        v = d1/(d1-d3)
        return add(a, mul(ab, v)), (1-v, v, 0.)
    cp = sub(p, c)
    d5, d6 = dot(ab, cp), dot(ac, cp)
    if d6 >= 0 and d5 <= d6:
        return c, (0., 0., 1.)
    vb = d5*d2-d1*d6
    if vb <= 0 and d2 >= 0 and d6 <= 0:
        w = d2/(d2-d6)
        return add(a, mul(ac, w)), (1-w, 0., w)
    va = d3*d6-d5*d4
    if va <= 0 and d4-d3 >= 0 and d5-d6 >= 0:
        w = (d4-d3)/((d4-d3)+(d5-d6))
        return add(b, mul(sub(c, b), w)), (0., 1-w, w)
    denominator = 1/(va+vb+vc)
    v, w = vb*denominator, vc*denominator
    return add(a, add(mul(ab, v), mul(ac, w))), (1-v-w, v, w)


class Scalp:
    """Pure CPU immutable triangle surface; adjacency is by shared indices."""
    def __init__(self, points, triangles):
        self.points = tuple(tuple(map(float, p)) for p in points)
        self.triangles = tuple(tuple(t) for t in triangles)
        self.normals = tuple(unit(cross(sub(self.points[b], self.points[a]),
                                      sub(self.points[c], self.points[a])))
                             for a, b, c in self.triangles)
        by_vertex = {}
        for face, tri in enumerate(self.triangles):
            for vertex in tri:
                by_vertex.setdefault(vertex, set()).add(face)
        self.neighbors = tuple(set().union(*(by_vertex[v] for v in tri))-{face}
                               for face, tri in enumerate(self.triangles))

    def at(self, face, bary):
        return tuple(sum(self.points[index][axis]*weight
                         for index, weight in zip(self.triangles[face], bary))
                     for axis in range(3))

    def local_faces(self, face, rings):
        found, frontier = {face}, {face}
        for _ in range(rings):
            frontier = set().union(*(self.neighbors[f] for f in frontier))-found
            found.update(frontier)
        return sorted(found)

    def nearest(self, p, candidates=None):
        best = None
        for face in candidates if candidates is not None else range(len(self.triangles)):
            a, b, c = (self.points[i] for i in self.triangles[face])
            q, bary = closest_point_on_tri(p, a, b, c)
            distance = length(sub(p, q))
            if best is None or distance < best['distance']-1e-12:
                best = {'face': face, 'bary': bary, 'point': q,
                        'normal': self.normals[face], 'distance': distance}
        if best is None:
            raise ValueError('No actual scalp triangles in the bind neighborhood')
        return best


def rotate_between(vector, old_normal, new_normal):
    cosine = max(-1., min(1., dot(old_normal, new_normal)))
    axis = cross(old_normal, new_normal)
    sine = length(axis)
    if sine < 1e-10:
        if cosine < 0:
            raise ValueError('Opposed scalp normals; reject ambiguous transport')
        return tuple(vector)
    axis = mul(axis, 1/sine)
    return add(add(mul(vector, cosine), mul(cross(axis, vector), sine)),
               mul(axis, dot(axis, vector)*(1-cosine)))


def slide_hair_point(point, source_head, edited_head, triangles,
                     design=SlideDesign(), binding=None):
    """Return {point, binding, diagnostics}; never mutate an input.

    `source_head` and `edited_head` can be prebuilt Scalp instances. `binding`
    caches one source anchor for repeated keys or layers. Real UV duplicates
    should reuse the same source anchor when their source positions match.
    The caller must inspect real triangle area/orientation after this proposed
    map. No aesthetic or all-poses correctness is asserted by this prototype.
    """
    p = tuple(map(float, point))
    weight = region_weight(p, design)
    if weight == 0:
        # Required exact identity, including the complete native rear braid.
        return {'point': p, 'binding': binding, 'diagnostics': {'regionWeight': 0.,
                'steps': 0, 'status': 'EXACT_PROTECTED_IDENTITY'}}
    source = source_head if isinstance(source_head, Scalp) else Scalp(source_head, triangles)
    edited = edited_head if isinstance(edited_head, Scalp) else Scalp(edited_head, triangles)
    if source.triangles != edited.triangles:
        raise ValueError('Source/edited anchor triangles must share exact IDs/order')
    bind = binding or source.nearest(p)
    residual = sub(p, bind['point'])
    if length(residual) > design.maximum_initial_residual:
        raise ValueError('Hair-to-scalp anchor residual is implausibly large')
    depth = dot(residual, bind['normal'])
    tangent_residual = sub(residual, mul(bind['normal'], depth))
    field_point = add(add(bind['point'], tangent_residual),
                      mul(bind['normal'], design.field_normal_offset))
    weight = region_weight(field_point, design)
    if weight == 0:
        return {'point': p, 'binding': bind, 'diagnostics': {'regionWeight': 0.,
                'steps': 0, 'status': 'EXACT_CANONICAL_FIELD_IDENTITY'}}
    face, bary = bind['face'], bind['bary']
    q, normal = edited.at(face, bary), edited.normals[face]
    residual = rotate_between(residual, bind['normal'], normal)
    old_y = interpolate_line(field_point[0], design.old_line)
    new_y = (design.actual_brow_y+design.forehead_clearance
             -design.temporal_lowering*smooth(.095, .155, abs(field_point[0])))
    new_y = max(old_y, new_y)
    remapped_y = monotone_three_knot_y(field_point[1], old_y, new_y,
                                      design.protected_y, design.crown_y)
    requested_delta_y = max(0., remapped_y-field_point[1])*weight
    target_y = q[1]+requested_delta_y
    flow_length, steps, maximum_actual_step = 0., 0, 0.
    original_anchor = q
    while target_y-q[1] > design.convergence_y:
        if steps >= design.maximum_steps:
            raise ValueError('Intrinsic scalp flow did not converge; do not clamp hair')
        tangent = sub((0., 1., 0.), mul(normal, normal[1]))
        if length(tangent) < 1e-6:
            raise ValueError('Reached a scalp pole before the target; revise the arc')
        tangent = unit(tangent)
        if tangent[1] <= 1e-6:
            raise ValueError('Surface flow cannot advance toward the crown')
        step = min(design.step_metres, (target_y-q[1])/tangent[1])
        advanced = None
        for _ in range(8):
            candidate = add(q, mul(tangent, step))
            hit = edited.nearest(candidate, edited.local_faces(face, design.local_rings))
            jump = length(sub(hit['point'], q))
            normal_dot = dot(normal, hit['normal'])
            gain = hit['point'][1]-q[1]
            if (hit['distance'] <= design.maximum_projection_distance
                    and jump <= design.maximum_anchor_step
                    and normal_dot >= math.cos(math.radians(design.maximum_step_normal_degrees))
                    and gain > 1e-9
                    and hit['point'][1] <= target_y+design.convergence_y):
                advanced = hit
                break
            step *= .5
        if advanced is None:
            raise ValueError('Local scalp projection jumped/stalled; source review required')
        residual = rotate_between(residual, normal, advanced['normal'])
        actual_step = length(sub(advanced['point'], q))
        maximum_actual_step = max(maximum_actual_step, actual_step)
        flow_length += actual_step
        if flow_length > design.maximum_flow_length:
            raise ValueError('Excessive intrinsic flow; do not wrap hair around the head')
        q, normal, face, bary = (advanced['point'], advanced['normal'],
                                advanced['face'], advanced['bary'])
        steps += 1
    result = add(q, residual)
    if not all(math.isfinite(value) for value in result):
        raise ValueError('Non-finite proposed source hair coordinate')
    return {'point': result, 'binding': bind, 'diagnostics': {
        'status': 'UNAPPLIED_RESEARCH_RESULT', 'regionWeight': weight,
        'requestedDeltaY': requested_delta_y, 'anchorDeltaY': q[1]-original_anchor[1],
        'fieldPoint': field_point, 'fieldNormalOffset': design.field_normal_offset,
        'flowLength': flow_length, 'steps': steps, 'maximumActualAnchorStep': maximum_actual_step, 'finalFace': face,
        'finalBarycentric': bary, 'residualLength': length(residual),
        'warning': 'Source-head casting must not be double-applied. Head/UV/alpha/wind invariants and real triangle tests remain separate.'}}


if __name__ == '__main__':
    raise SystemExit('Research interface only; no source is loaded or modified. Await root gate 4 before any application.')
