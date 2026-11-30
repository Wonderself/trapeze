"""Author Marc's facial construction in a topology-preserving Blender source.

Run on a COPY produced by bright_human_source.py, after the body pilot gate:
  blender --background source.blend --python tools/sculpt_human_face.py -- \
    --output candidate.blend --report candidate-face.json

This is an offline sculpt tool, not a runtime deforming shader. The saved .blend
is the editable source and can be revised directly. A broad section cage makes
the main construction; compact smooth plane supports articulate facial anatomy.
All absolute acting keys receive the same spatial map, so the eye-centred map
also transports the closed lid. Native vertex IDs, UV corners, skin weights,
object transforms and the exact low neck seam are untouched.
"""
import argparse
import hashlib
import json
import math
import sys
from pathlib import Path

import bpy
from mathutils import Vector


ROOT = Path(__file__).resolve().parent.parent


def clamp(value, low=0.0, high=1.0):
    return max(low, min(high, value))


def smooth(low, high, value):
    t = clamp((value-low)/(high-low))
    return t*t*(3-2*t)


def compact(point, center, radii):
    """C2 Wendland support: finite, smooth support with no distant facial drift."""
    r = math.sqrt(sum(((a-b)/radius)**2 for a, b, radius in zip(point, center, radii)))
    if r >= 1:
        return 0.0
    return (1-r)**4*(4*r+1)


def cage_row(y, rows):
    if y <= rows[0][0]:
        return rows[0][1:]
    if y >= rows[-1][0]:
        return rows[-1][1:]
    for a, b in zip(rows, rows[1:]):
        if a[0] <= y <= b[0]:
            t = smooth(a[0], b[0], y)
            return [a[i]+(b[i]-a[i])*t for i in range(1, 4)]
    raise AssertionError('Unreachable cage interval')


def from_blender(co):
    return [float(co[0]), float(co[2]), -float(co[1])]


def to_blender(point):
    return Vector((point[0], -point[2], point[1]))


def skull_map(point, design):
    x, y, z = point
    sx, dy, dz = cage_row(y, design['sectionCage'])
    # Ears retain their own shape. The surrounding temple transition receives
    # the cage, while the far lateral pinna does not acquire a pinched rim.
    ear = smooth(.145, .180, abs(x)) * (1-smooth(.055, .095, y)) * smooth(-.12, -.07, y)
    sx = 1+(sx-1)*(1-ear)
    front = smooth(-.035, .10, z)
    return [x*sx, y+dy*(1-ear), z+dz*front*(1-ear)]


def face_map(point, design, eyes, mouth):
    x, y, z = point
    if y <= -.230:
        return list(point)
    out = skull_map(point, design)
    a = design['planes']
    front = smooth(.035, .115, z)
    # Keep the globes and their apertures in their physical location. The broad
    # cage is attenuated over each actual orbit, then a globe-centred vertical
    # map tightens the lid without translating the eyeball or canthus.
    orbital_guard = 0.0
    for eye in eyes:
        orbital_guard = max(orbital_guard, compact(point, eye, (.064, .057, .090)))
    for axis in range(3):
        out[axis] = point[axis]+(out[axis]-point[axis])*(1-orbital_guard)

    for side in [-1, 1]:
        # Connected high-cheek support, plus a shallow lower buccal plane.
        cheek = compact(point, (side*.094, -.016, .112), (.088, .088, .12))*front
        buccal = compact(point, (side*.090, -.077, .105), (.074, .070, .10))*front
        out[0] += side*a['zygomaWidth']*cheek
        out[1] += a['zygomaLift']*cheek
        out[2] += a['zygomaProjection']*cheek-a['buccalRecession']*buccal
        brow = compact(point, (side*.060, .080, .133), (.068, .041, .078))*front
        out[2] += a['browProjection']*brow

    # The central bridge is one continuous plane, rather than an added sphere.
    bridge = compact(point, (0, .014, .157), (.044, .104, .088))*front
    tip = compact(point, (.001, -.049, .187), (.043, .040, .056))*front
    alar = compact(point, (0, -.060, .167), (.071, .038, .067))*front
    out[0] += x*(a['bridgeWidth']-1)*bridge+x*(a['alarWidth']-1)*alar
    out[2] += a['bridgeProjection']*bridge-a['tipRecession']*tip
    # Very small authored asymmetry, visible in profile but not a crooked nose.
    out[0] += .0008*bridge

    lip = compact(point, (mouth[0], mouth[1], mouth[2]-.004), (.085, .033, .048))*front
    lower_lip = compact(point, (mouth[0], mouth[1]-.008, mouth[2]), (.064, .016, .042))*front
    philtrum = compact(point, (mouth[0], mouth[1]+.024, mouth[2]-.007), (.030, .025, .045))*front
    philtrum_columns = compact((abs(x), y, z), (.011, mouth[1]+.023, mouth[2]-.006), (.012, .023, .04))*front
    sublabial = compact(point, (mouth[0], mouth[1]-.032, mouth[2]-.010), (.063, .022, .06))*front
    out[0] += (x-mouth[0])*(a['lipWidth']-1)*lip
    out[2] += a['lowerLipProjection']*lower_lip+a['philtrumProjection']*(.65*philtrum_columns-.25*philtrum)-a['sublabialRecession']*sublabial
    for side in [-1, 1]:
        corner = compact(point, (mouth[0]+side*.043, mouth[1], mouth[2]-.005), (.029, .025, .04))*front
        out[1] += (.0015 if side < 0 else .0011)*corner

    # This mapping is applied to Basis AND the already closed Blink key. Unlike
    # a constant upper/lower displacement, it keeps both closed lids together.
    for eye in eyes:
        lid = compact(point, (eye[0], eye[1], eye[2]+.020), (.052, .038, .045))
        out[1] += (y-eye[1])*(a['eyeVerticalScale']-1)*lid
    # The anatomy pass owns the neck, including its newly constructed upper
    # throat. Below the jaw this edit therefore affects the anterior chin
    # surface only, leaving posterior/lateral cervical sections untouched.
    neck_exclusion = smooth(.025, .105, z)
    protected = smooth(-.230, -.205, y) * (neck_exclusion+(1-neck_exclusion)*smooth(-.160, -.125, y))
    # Also make the spatial map itself fix each attachment centre exactly.
    # Their empties are protected separately, but an eye-centred map should
    # not translate an interior diagnostic point through broad cheek supports.
    for eye in eyes:
        protected *= 1-compact(point, eye, (.040, .026, .036))
    return [original+(changed-original)*protected for original, changed in zip(point, out)]


def hair_map(point, design):
    x, y, z = point
    out = skull_map(point, design)
    a = design['planes']
    front = smooth(.035, .105, z)
    # Temple entry is lifted as a rooted band. The centre is softer and slightly
    # lower; its smooth asymmetric arc breaks the old ruler-straight edge.
    temple = compact((abs(x), y, z), (.111, .116, .099), (.052, .088, .078))*front
    center = compact(point, (-.012, .175, .111), (.096, .062, .080))*front
    crown = smooth(.13, .25, y)*(1-smooth(.25, .29, y))
    out[1] += a['hairTempleLift']*temple-a['hairCentralDrop']*center
    out[0] += a['hairCrownSweep']*crown
    out[2] -= .004*crown
    return out


def run():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--design', default=str(ROOT/'art/characters/sculpt-design-face.json'))
    parser.add_argument('--output', required=True)
    parser.add_argument('--report')
    parser.add_argument('--strength', type=float, default=1.0)
    parser.add_argument('--no-hair', action='store_true')
    parser.add_argument('--overwrite', action='store_true')
    args = parser.parse_args(sys.argv[sys.argv.index('--')+1:])
    if not 0 <= args.strength <= 1.25:
        raise SystemExit('Strength must stay in the reviewed 0..1.25 range')
    target = Path(args.output).resolve()
    if target.exists() and not args.overwrite:
        raise SystemExit('Refusing to overwrite authoritative/candidate source: '+str(target))
    text = bpy.data.texts.get('BRIGHT_HUMAN_BASELINE.json')
    if not text:
        raise SystemExit('Expected a bright_human_source.py authoritative source')
    baseline = json.loads(text.as_string())
    if baseline['character'] != 'marc':
        raise SystemExit('Marc pilot sculpt only; Claire production awaits its own accepted casting')
    source_hash = hashlib.sha256(Path(bpy.data.filepath).read_bytes()).hexdigest()
    design_path = Path(args.design)
    design = json.loads(design_path.read_text())['marc']
    # Eyes are attachments, not painted masks: use exact source positions.
    head = bpy.data.objects['bright.head']
    landmarks = {obj['bright_landmark']: from_blender(obj.location) for obj in bpy.data.objects
                 if obj.get('bright_landmark') and obj.parent == head}
    eyes = [landmarks[key] for key in ['leftEyeCenter', 'rightEyeCenter']]
    mouth = landmarks['mouth']
    maps = {'head': lambda p: face_map(p, design, eyes, mouth)}
    if not args.no_hair:
        maps['hair'] = lambda p: hair_map(p, design)
    summary = {}
    for part, warp in maps.items():
        obj = bpy.data.objects['bright.'+part]
        if obj.get('bright_face_sculpt_applied'):
            raise SystemExit('Refusing to double-apply a facial sculpt: '+part)
        data_blocks = obj.data.shape_keys.key_blocks if obj.data.shape_keys else []
        arrays = [(key.name, key.data) for key in data_blocks] if data_blocks else [('Basis', obj.data.vertices)]
        counts, maximum = {}, 0.0
        for name, data in arrays:
            moved = 0
            for item in data:
                point = from_blender(item.co)
                changed = warp(point)
                delta = [(b-a)*args.strength for a, b in zip(point, changed)]
                distance = math.sqrt(sum(v*v for v in delta))
                if distance > 1e-9:
                    item.co = to_blender([a+b for a, b in zip(point, delta)])
                    moved += 1
                    maximum = max(maximum, distance)
            counts[name] = moved
        obj.data.update()
        obj['bright_face_sculpt_applied'] = True
        obj['bright_face_sculpt_design_sha256'] = hashlib.sha256(design_path.read_bytes()).hexdigest()
        obj['bright_face_sculpt_strength'] = args.strength
        summary[part] = {'movedMasterVerticesPerKey': counts, 'maximumLocalMove': maximum}
    # Landmarks on the skin follow the actual warp. The centre attachments are
    # intentionally held exact even if the nearby bony planes were reworked.
    for obj in bpy.data.objects:
        if obj.get('bright_landmark') and obj.parent == head:
            name = obj['bright_landmark']
            if name.endswith(('EyeCenter', 'EyeSocket')):
                continue
            p = from_blender(obj.location)
            q = face_map(p, design, eyes, mouth)
            obj.location = to_blender([a+(b-a)*args.strength for a, b in zip(p, q)])
    bpy.context.preferences.filepaths.save_version = 0
    target.parent.mkdir(parents=True, exist_ok=True)
    bpy.ops.wm.save_as_mainfile(filepath=str(target), compress=True)
    report = {'schema': 1, 'character': 'marc', 'sourceSHA256': source_hash,
              'design': str(design_path), 'designSHA256': hashlib.sha256(design_path.read_bytes()).hexdigest(),
              'candidate': str(target), 'candidateSHA256': hashlib.sha256(target.read_bytes()).hexdigest(),
              'strength': args.strength, 'parts': summary,
              'unchanged': ['topology', 'corner UVs', 'vertex IDs', 'skin weights', 'object matrices', 'eye centres', 'physical proxy'],
              'scope': 'Offline original facial sculpt; requires actual clay, portrait and animated eye-closure review'}
    if args.report:
        report_path = Path(args.report)
        report_path.parent.mkdir(parents=True, exist_ok=True)
        report_path.write_text(json.dumps(report, indent=2)+'\n')
    print(json.dumps(report))


if __name__ == '__main__':
    run()
