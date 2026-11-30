"""Author broad anatomical volumes into an editable Bright Human Blender master.

Run with Blender, after the source-to-runtime round trip has passed:
  blender -b source.blend --python tools/sculpt_human_anatomy.py -- \
    --character marc --proposal acrobat --output /absolute/candidate.blend

This is an authoring operation, never a runtime modifier. It changes the Basis
and transports its *same structural displacement* to all absolute shape keys.
All edits use the immutable baseline positions embedded in the master. A
second application is rejected instead of accumulating shrinkage. UVs,
topology, bone weights and every physical joint are untouched. The output
must differ from the input path and must not already exist.
"""
import argparse
import json
import math
from pathlib import Path
import sys


def smooth(a, b, x):
    t = max(0.0, min(1.0, (x - a) / (b - a)))
    return t * t * (3 - 2 * t)


def profile(points, x):
    if x <= points[0][0]:
        return points[0][1]
    if x >= points[-1][0]:
        return points[-1][1]
    for a, b in zip(points, points[1:]):
        if x <= b[0]:
            t = smooth(a[0], b[0], x)
            return a[1] + (b[1] - a[1]) * t
    raise AssertionError("unreachable")


def dot(a, b):
    return sum(x * y for x, y in zip(a, b))


def add(a, b):
    return [x + y for x, y in zip(a, b)]


def sub(a, b):
    return [x - y for x, y in zip(a, b)]


def mul(a, s):
    return [x * s for x in a]


def neck_point(point, character="marc"):
    """Build a cervical waist, throat plane and paired SCM insertions.

    Coordinates are the head's own native local space. The bottom seam and
    the jaw above -.15 stay exact. This is a sectioned continuous neck, rather
    than another uniformly scaled cylinder. The matching face recipe is
    applied afterwards and does not replace these lower cervical volumes.
    """
    x, y, z = point
    if y <= -.325 or y >= -.15:
        return list(point)
    weight = smooth(-.325, -.305, y) * (1 - smooth(-.185, -.15, y))
    width = profile([(-.325, 1), (-.30, .97), (-.265, .89),
                     (-.235, .90), (-.195, .97), (-.15, 1)], y)
    depth = profile([(-.325, 1), (-.30, .97), (-.265, .92),
                     (-.235, .93), (-.195, .98), (-.15, 1)], y)
    center_z = -.003 / .62
    ox, oz = x * width, center_z + (z - center_z) * depth
    angle = math.atan2(x, z - center_z)
    # The SCM descends obliquely from behind the jaw to the anterior sternum.
    # A raised-cosine section produces a broad anatomical ridge, no sharp wire.
    insertion = profile([(-.325, .50), (-.275, .82), (-.20, 1.22), (-.15, 1.38)], y)
    ridge = 0.0
    for sign in (-1, 1):
        da = math.atan2(math.sin(angle - sign * insertion), math.cos(angle - sign * insertion))
        if abs(da) < .34:
            ridge += .0045 * (.5 + .5 * math.cos(math.pi * da / .34))
    throat = max(0.0, math.cos(angle)) ** 6
    ridge *= math.sin(math.pi * max(0, min(1, (y + .325) / .175)))
    ox += math.sin(angle) * ridge
    oz += math.cos(angle) * ridge
    # Front is a flatter anterior plane with a restrained laryngeal prominence.
    oz -= .0025 * throat
    larynx = smooth(-.285, -.26, y) * (1 - smooth(-.245, -.215, y))
    oz += (.0030 if character == "marc" else .0014) * larynx * throat
    return [x + (ox - x) * weight, y, z + (oz - z) * weight]


def anatomy_point(point, bind_arms, proposal="acrobat", character="marc"):
    """A continuous body-space cage, applied to both clothing and exposed skin.

    The cage has separate ribcage, abdominal, deltoid, humeral, radial/ulnar and
    leg sections. It deliberately does not move the skeleton. The two proposals
    differ in macro volumes, rather than using the same mesh with new textures.
    """
    x, y, z = point
    acrobat = proposal == "acrobat"
    strength = 1.0 if character == "marc" else .80
    delta = [0.0, 0.0, 0.0]

    # Preserve the complete head/body seam and its neighbourhood. The face
    # sculptor owns the visible cervical form above this fixed ring.
    neck_lock = 1 - smooth(.985, 1.012, y) * (1 - smooth(.105, .15, abs(x)))
    core = (1 - smooth(.205, .325, abs(x))) * neck_lock
    upper = smooth(.28, .43, y) * (1 - smooth(1.00, 1.075, y))
    width = profile([
        (.28, 1.0), (.43, 1.025), (.56, 1.025), (.70, .97 if acrobat else .99),
        (.85, .92 if acrobat else .97), (.95, .92 if acrobat else .97),
        (1.035, .985), (1.075, 1.0),
    ], y)
    depth = profile([
        (.28, 1.0), (.43, .99), (.56, .97), (.70, .90 if acrobat else .95),
        (.86, .88 if acrobat else .94), (.96, .94), (1.045, 1.0),
    ], y)
    delta[0] += x * (width - 1) * core * upper
    delta[2] += (z - .010) * (depth - 1) * core * upper

    # A sloping acromial cloth plane replaces the polo's horizontal box top.
    # This is a surface displacement; shoulder centres and lengths stay exact.
    shoulder = smooth(.105, .20, abs(x)) * (1 - smooth(.31, .39, abs(x)))
    shoulder *= smooth(.90, .98, y) * (1 - smooth(1.045, 1.095, y))
    delta[1] -= shoulder * (.018 if acrobat else .011)

    # Differentiate the anterior chest from the lateral cage. A shallow median
    # plane and lower rib transition are broad shape, not painted muscle lines.
    front = smooth(.020, .12, z)
    sternum = (1 - smooth(.022, .065, abs(x))) * smooth(.67, .77, y)
    sternum *= 1 - smooth(.93, 1.005, y)
    delta[2] -= .0035 * sternum * front * core
    ribs = smooth(.105, .16, abs(x)) * (1 - smooth(.205, .27, abs(x)))
    ribs *= smooth(.58, .68, y) * (1 - smooth(.78, .88, y))
    delta[2] -= .005 * ribs * front * core

    # Oriented sections follow the actual A-pose humerus and forearm. This
    # avoids treating the entire arm as a cylinder or scaling around world Y.
    for suffix, sign in (("Positive", 1), ("Negative", -1)):
        frames = bind_arms[suffix]
        shoulder_origin = [sign * .25, .96, 0]
        elbow_origin = add(shoulder_origin, mul(frames["upper"][1], .43))
        for kind, origin, length in (("upper", shoulder_origin, .43),
                                     ("lower", elbow_origin, .38)):
            across, axis, front_axis = frames[kind]
            offset = sub(point, origin)
            s = dot(offset, axis)
            a, f = dot(offset, across), dot(offset, front_axis)
            radius = math.hypot(a, f)
            mask = smooth(.012, .060, s) * (1 - smooth(length - .045, length + .012, s))
            mask *= 1 - smooth(.115, .155, radius)
            mask *= smooth(.21, .29, abs(x))
            if mask <= 0:
                continue
            t = max(0.0, min(1.0, s / length))
            if kind == "upper":
                radial = profile([(0, 1), (.15, .93), (.40, .86 if acrobat else .94),
                                  (.67, .90 if acrobat else .96), (.88, .98), (1, 1)], t)
                # Biceps anterior belly, flatter posterior triceps plane;
                # the silhouette gets distinct sections instead of more noise.
                belly = math.sin(math.pi * t) ** 2
                da = a * (radial - 1)
                df = f * (radial - 1) + .0030 * belly * smooth(-.015, .045, f)
            else:
                radial = profile([(0, 1), (.17, 1.015), (.38, 1.00),
                                  (.68, .95), (.88, .97), (1, 1)], t)
                belly = math.sin(math.pi * t) ** 2
                # Brachoradialis ridge is lateral/proximal. The ulnar side is
                # flatter and the distal wrist section transitions unchanged.
                outer = smooth(-.010, .035, a * sign)
                proximal = 1 - smooth(.30, .65, t)
                da = a * (radial - 1) + sign * .0030 * outer * proximal * belly
                df = f * (radial - 1) - .0018 * belly * smooth(.010, .045, -f)
            delta = add(delta, mul(add(mul(across, da), mul(front_axis, df)), mask))

    # Tailored legs: preserve hips, knees, ankle location and trouser crotch;
    # shape the calf fabric instead of retaining a straight full-width tube.
    if y < .08:
        for sign in (-1, 1):
            center_x = sign * .108
            near_leg = 1 - smooth(.085, .15, abs(x - center_x))
            calf = profile([(-.80, 0), (-.72, .5), (-.63, 1), (-.51, .75),
                            (-.39, .25), (-.29, 0), (.08, 0)], y)
            delta[0] -= (x - center_x) * (.11 if acrobat else .065) * calf * near_leg
            delta[2] -= z * (.09 if acrobat else .055) * calf * near_leg
            # Patellar cloth plane: a measured shallow front shift around the
            # real knee gives a recognisable joint without moving its centre.
            knee = smooth(-.36, -.31, y) * (1 - smooth(-.28, -.22, y))
            delta[2] += .003 * knee * smooth(.015, .065, z) * near_leg
    return add(point, mul(delta, strength))


def parse_arguments():
    argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("--character", choices=("marc", "claire"), required=True)
    p.add_argument("--proposal", choices=("acrobat", "swimmer"), default="acrobat")
    p.add_argument("--output", required=True)
    p.add_argument("--report")
    return p.parse_args(argv)


def main():
    import bpy
    args = parse_arguments()
    output = Path(args.output).resolve()
    if output == Path(bpy.data.filepath).resolve():
        raise RuntimeError("Use a new candidate path; do not overwrite the authoritative input")
    if output.exists():
        raise RuntimeError("Refusing to overwrite an existing candidate: " + str(output))
    if bpy.context.scene.get("bright_anatomy_proposal"):
        raise RuntimeError("An anatomy proposal was already applied; restart from the pre-anatomy source")
    baseline = json.loads(bpy.data.texts['BRIGHT_HUMAN_BASELINE.json'].as_string())
    root = Path(__file__).resolve().parent.parent
    wardrobe = json.loads((root / "game3d/src/data/human-wardrobe.json").read_text())
    bind_arms = wardrobe["characters"][args.character]["bindArms"]
    report = {"character": args.character, "proposal": args.proposal,
              "input": bpy.data.filepath, "output": str(output), "parts": {}}
    for part in ("head", "chest", "top", "bottom"):
        obj = bpy.data.objects.get("bright." + part)
        if obj is None:
            raise RuntimeError("Missing source object bright." + part)
        keys = list(obj.data.shape_keys.key_blocks) if obj.data.shape_keys else []
        positions = baseline['parts'][part]['position']
        representative = baseline['mappings'][part]['masterRepresentatives']
        displacement = []
        for runtime_index in representative:
            point = positions[runtime_index*3:runtime_index*3+3]
            after = neck_point(point, args.character) if part == 'head' else anatomy_point(point, bind_arms, args.proposal, args.character)
            displacement.append([after[0] - point[0], after[1] - point[1], after[2] - point[2]])
        for target in ([key.data for key in keys] if keys else [obj.data.vertices]):
            for vertex, d in zip(target, displacement):
                vertex.co.x += d[0]
                vertex.co.y -= d[2]
                vertex.co.z += d[1]
        distances = [math.sqrt(dot(d, d)) for d in displacement]
        report["parts"][part] = {"vertices": len(displacement),
            "changed": sum(v > 1e-7 for v in distances),
            "maximumDelta": max(distances),
            "meanDelta": sum(distances) / len(distances)}
        obj.data.update()
    bpy.context.scene["bright_anatomy_proposal"] = args.proposal
    bpy.context.scene["bright_anatomy_recipe"] = "tools/sculpt_human_anatomy.py"
    output.parent.mkdir(parents=True, exist_ok=True)
    bpy.context.preferences.filepaths.save_version = 0
    bpy.ops.wm.save_as_mainfile(filepath=str(output), check_existing=False, compress=True)
    report_path = Path(args.report).resolve() if args.report else output.with_suffix(".anatomy.json")
    report_path.write_text(json.dumps(report, indent=2) + "\n")
    print(json.dumps(report))


if __name__ == "__main__":
    main()
