#!/usr/bin/env python3
"""Bake original light cotton colour on the actual new sporting top UVs.

No Blender, browser, GPU, external asset or runtime mutation. One 1024 WebP
replaces each character's top albedo; procedural runtime normal/roughness stays.
The neutral carrier is intentionally light so runtime pigment is applied once.

Inputs: saved new-top export positions/uv/index -> UV coverage + true physical
boundaries -> filtered original weave + restrained stitches -> PNG/WebP/report.
The old polo atlas is neither read nor compatible with this garment.
"""
from __future__ import annotations

import argparse
from collections import Counter
import hashlib
import json
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter, __version__ as pillow_version

ROOT = Path(__file__).resolve().parents[1]
DEFAULT_CONFIG = ROOT / "art/characters/sport-materials.json"


def sha256(data: bytes) -> str:
    return hashlib.sha256(data).hexdigest()


def geometry_from(document: dict, character: str) -> tuple[dict, str]:
    declared = document.get("character")
    if declared and declared != character:
        raise ValueError(f"Geometry is for {declared}, not {character}")
    choices = [
        (document.get("parts", {}).get("top"), "parts.top"),
        (document.get("characters", {}).get(character, {}).get("top"), f"characters.{character}.top"),
        (document.get("top"), "top"),
    ]
    if all(key in document for key in ("positions", "uv", "index")):
        choices.append((document, "root"))
    for item, location in choices:
        if item is not None:
            if not all(key in item for key in ("positions", "uv", "index")):
                raise ValueError(f"Incomplete actual top geometry at {location}")
            return item, location
    raise ValueError("No actual new top geometry found; generic or old-polo atlas fallback is forbidden")


def checked_arrays(geometry: dict) -> tuple[np.ndarray, np.ndarray, np.ndarray]:
    p = np.asarray(geometry["positions"], dtype=np.float32).astype(np.float64).reshape(-1, 3)
    uv = np.asarray(geometry["uv"], dtype=np.float32).astype(np.float64).reshape(-1, 2)
    index_raw = np.asarray(geometry["index"])
    if index_raw.size % 3 or not np.issubdtype(index_raw.dtype, np.integer):
        raise ValueError("Triangle indices must be complete integer triples")
    triangles = index_raw.astype(np.int64).reshape(-1, 3)
    if len(p) != len(uv) or not len(triangles):
        raise ValueError("Positions and actual per-corner UV count must match, with nonempty triangles")
    if not np.isfinite(p).all() or not np.isfinite(uv).all():
        raise ValueError("Non-finite geometry or UV")
    if triangles.min() < 0 or triangles.max() >= len(p):
        raise ValueError("Out-of-range top triangle index")
    if uv.min() < -1e-6 or uv.max() > 1.000001:
        raise ValueError("Native body UVs must lie in the unit atlas; refusing a silent wrap or crop")
    return p, uv, triangles


def visible_triangles(uv: np.ndarray, triangles: np.ndarray) -> tuple[np.ndarray, int]:
    a, b, c = uv[triangles].transpose(1, 0, 2)
    area = (b[:, 0] - a[:, 0]) * (c[:, 1] - a[:, 1]) - (b[:, 1] - a[:, 1]) * (c[:, 0] - a[:, 0])
    keep = np.abs(area) > 1e-12
    return triangles[keep], int((~keep).sum())


def coverage_mask(uv: np.ndarray, triangles: np.ndarray, size: int) -> Image.Image:
    im = Image.new("L", (size, size), 0)
    draw = ImageDraw.Draw(im)
    screen = uv * [size - 1, -(size - 1)] + [0, size - 1]
    for face in triangles:
        draw.polygon([tuple(point) for point in screen[face]], fill=255)
    return im


def physical_boundaries(p: np.ndarray, uv: np.ndarray, triangles: np.ndarray) -> tuple[list[dict], dict]:
    # Per-corner UV and sharp-normal splits must not invent garment openings.
    keys = [tuple(point) for point in np.round(p, 6)]
    counts: Counter = Counter()
    records = {}
    for face in triangles:
        for local in range(3):
            a, b, c = int(face[local]), int(face[(local + 1) % 3]), int(face[(local + 2) % 3])
            edge = tuple(sorted((keys[a], keys[b])))
            counts[edge] += 1
            records[edge] = (a, b, c)
    lo, hi = p.min(axis=0), p.max(axis=0)
    height, width = hi[1] - lo[1], max(abs(lo[0]), abs(hi[0]))
    output = []
    for edge, count in counts.items():
        if count != 1:
            continue
        a, b, c = records[edge]
        midpoint = (p[a] + p[b]) * .5
        label = "hem" if midpoint[1] < lo[1] + height * .075 else "cuff" if abs(midpoint[0]) > width * .57 else "neck"
        length = float(np.linalg.norm(p[b] - p[a]))
        if length > 1e-8:
            output.append({"ids": [a, b, c], "label": label, "lengthMetres": length})
    labels = Counter(row["label"] for row in output)
    graph = {}
    for row in output:
        a, b = (keys[index] for index in row["ids"][:2])
        graph.setdefault(a, set()).add(b)
        graph.setdefault(b, set()).add(a)
    pending = set(graph)
    loops = []
    while pending:
        stack = [next(iter(pending))]
        component = set()
        while stack:
            vertex = stack.pop()
            if vertex in component:
                continue
            component.add(vertex)
            stack.extend(graph[vertex] - component)
        pending -= component
        loops.append({"segments": sum(len(graph[v]) for v in component) // 2,
                      "vertices": len(component), "closed": all(len(graph[v]) == 2 for v in component)})
    return output, {
        "method": "UV-nondegenerate triangles; physical position weld 1e-6 m; exact edge incidence",
        "semanticLabels": "Derived from new-top physical bounds, not hand-painted UV rectangles; inspect the review overlay.",
        "segments": len(output), "segmentsByLabel": dict(labels),
        "lengthMetresByLabel": {label: sum(row["lengthMetres"] for row in output if row["label"] == label) for label in labels},
        "nonmanifoldEdges": sum(count > 2 for count in counts.values()),
        "weldedPhysicalPoints": len(set(keys)),
        "physicalLoops": sorted(loops, key=lambda loop: loop["segments"]),
    }


def filtered_weave(config: dict) -> np.ndarray:
    size = config["atlasSize"]
    ss = config["supersampling"]
    work = size * ss
    cfg = config["weave"]
    # Analytic yarns supersampled before downsampling. Fine noise is filtered;
    # no unfiltered checkerboard, broad panel shadow, human contour or fold.
    coord = (np.arange(work, dtype=np.float32) + .5) / ss
    x, y = coord[None, :], coord[:, None]
    phase_x = 2 * np.pi * x / cfg["periodPixels"]
    phase_y = 2 * np.pi * y / cfg["periodPixels"]
    fine = cfg["warpAmplitudeCodeValues"] * np.sin(phase_x)
    fine = fine + cfg["weftAmplitudeCodeValues"] * np.sin(phase_y + .21 * np.sin(x / 93))
    fine += cfg["slubAmplitudeCodeValues"] * np.sin(phase_x) * np.sin(y / 71) * .5
    fine += cfg["irregularityAmplitudeCodeValues"] * (np.sin(x / 47 + y / 131) + .38 * np.sin(x / 113 - y / 63))
    rng = np.random.default_rng(config["seed"])
    noise = rng.normal(0, 1, (size, size)).astype(np.float32)
    noise_codes = np.clip(np.rint(127 + noise * 24), 0, 255).astype(np.uint8)
    noise_image = Image.fromarray(noise_codes).filter(ImageFilter.GaussianBlur(.65))
    noise = (np.asarray(noise_image.resize((work, work), Image.Resampling.BILINEAR), dtype=np.float32) - 127) / 24
    fine += noise * cfg["fineNoiseAmplitudeCodeValues"]
    # Pillow's GaussianBlur does not support mode F in all shipped versions.
    encoded = np.clip(np.rint(config["carrierSRGB"] + fine), 0, 255).astype(np.uint8)
    image = Image.fromarray(encoded).filter(ImageFilter.GaussianBlur(cfg["preFilterSigmaPixels"] * ss))
    return np.asarray(image.resize((size, size), Image.Resampling.LANCZOS), dtype=np.float32)


def stitch_mask(config: dict, p: np.ndarray, uv: np.ndarray, edges: list[dict], coverage: Image.Image) -> tuple[np.ndarray, dict]:
    size, ss = config["atlasSize"], config["supersampling"]
    work = size * ss
    image = Image.new("L", (work, work), 0)
    draw = ImageDraw.Draw(image)
    screen = uv * [work - 1, -(work - 1)] + [0, work - 1]
    cfg = config["stitches"]
    stitches = 0
    for record in edges:
        a, b, c = record["ids"]
        start, end, opposite = screen[[a, b, c]]
        delta = end - start
        uv_length = float(np.linalg.norm(delta))
        if uv_length < 1e-8:
            continue
        tangent = delta / uv_length
        inward = np.array([-tangent[1], tangent[0]])
        if np.dot(opposite - (start + end) * .5, inward) < 0:
            inward *= -1
        physical_length = record["lengthMetres"]
        physical_height = float(np.linalg.norm(np.cross(p[b] - p[a], p[c] - p[a]))) / physical_length
        uv_height = abs(float(np.dot(opposite - start, inward)))
        perpendicular_scale = uv_height / max(physical_height, 1e-8)
        along_scale = uv_length / physical_length
        pitch = cfg["pitchMetres"] * along_scale
        dash = cfg["lengthMetres"] * along_scale
        width = max(cfg["minimumWidthPixels"] * ss, cfg["threadWidthMetres"] * perpendicular_scale)
        for inset in cfg["insetMetres"][record["label"]]:
            shift = inward * inset * perpendicular_scale
            for distance in np.arange(pitch * .12, uv_length, max(pitch, 1e-5)):
                a2 = start + tangent * distance + shift
                b2 = start + tangent * min(distance + dash, uv_length) + shift
                draw.line([tuple(a2), tuple(b2)], fill=255, width=max(1, round(width)))
                stitches += 1
    image = image.filter(ImageFilter.GaussianBlur(.20 * ss)).resize((size, size), Image.Resampling.LANCZOS)
    mask = np.asarray(image, dtype=np.float32) / 255
    mask *= np.asarray(coverage, dtype=np.float32) / 255
    return mask, {"dashes": stitches, "pixelFractionNonzero": float((mask > .01).mean()), "maximumDarkenCodeValues": cfg["darkenCodeValues"]}


def linear_y(rgb: np.ndarray) -> np.ndarray:
    encoded = rgb / 255
    linear = np.where(encoded <= .04045, encoded / 12.92, ((encoded + .055) / 1.055) ** 2.4)
    return linear @ np.array([.2126, .7152, .0722])


def stats(rgb: np.ndarray, mask: np.ndarray) -> dict:
    pixels = rgb[mask]
    y = linear_y(pixels.astype(np.float64))
    return {"pixels": int(len(pixels)), "codeValueP01P50P99": np.percentile(pixels, [1, 50, 99]).tolist(),
            "linearYP01P50P99": np.percentile(y, [1, 50, 99]).tolist(),
            "codeValueStandardDeviation": float(pixels.std()),
            "maxChannelSpreadCodeValues": int(np.max(pixels.max(axis=1).astype(int) - pixels.min(axis=1).astype(int))),
            "clippedBlackPixels": int((pixels.min(axis=1) == 0).sum()), "clippedWhitePixels": int((pixels.max(axis=1) == 255).sum())}


def describe_schema() -> dict:
    return {"diagram": "new saved top {positions,uv,index} -> native UV mask + physical boundaries -> filtered neutral cotton/stitches -> one top WebP + PNG + provenance",
            "acceptedContainers": ["parts.top", "characters.<character>.top", "top", "root"],
            "positions": "flat xyz float array, runtime bind space in metres, Y up",
            "uv": "flat uv float array with one pair per vertex, actual new body-derived top UVs",
            "index": "flat integer triangle array", "fitMap": "optional source sidecar, retained and hashed",
            "output": "1024 RGB sRGB carrier; one runtime albedo per character; no normal/roughness added"}


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--geometry", type=Path)
    parser.add_argument("--character", choices=["marc", "claire"], default="marc")
    parser.add_argument("--fit-map", type=Path)
    parser.add_argument("--expected-geometry-sha256", help="Optional exact immutable export hash required by the producer")
    parser.add_argument("--config", type=Path, default=DEFAULT_CONFIG)
    parser.add_argument("--output-dir", type=Path)
    parser.add_argument("--describe-schema", action="store_true")
    args = parser.parse_args()
    if args.describe_schema:
        print(json.dumps(describe_schema(), indent=2))
        return
    if not args.geometry or not args.output_dir:
        parser.error("--geometry and an explicit --output-dir are required; never defaults to public")
    output = args.output_dir.resolve()
    public = (ROOT / "game3d/public").resolve()
    if output == public or public in output.parents:
        raise ValueError("This prototype authoring writes outside public only; the integrator promotes exact assets")
    source_bytes = args.geometry.read_bytes()
    if args.expected_geometry_sha256 and sha256(source_bytes) != args.expected_geometry_sha256:
        raise ValueError("Actual new-top export does not match the expected producer hash")
    document = json.loads(source_bytes)
    geometry, location = geometry_from(document, args.character)
    source_metadata = document.get("source") or document.get("characters", {}).get(args.character, {}).get("source")
    source_verified = False
    if source_metadata and source_metadata.get("blend") and source_metadata.get("blendSHA256"):
        blend = Path(source_metadata["blend"])
        if not blend.is_absolute():
            blend = ROOT / blend
        if sha256(blend.read_bytes()) != source_metadata["blendSHA256"]:
            raise ValueError("Saved new-top source .blend no longer matches its exported identity")
        source_verified = True
    p, uv, triangles = checked_arrays(geometry)
    triangles, ignored = visible_triangles(uv, triangles)
    if not len(triangles):
        raise ValueError("Top has no nondegenerate actual UV surface")
    config_bytes = args.config.read_bytes()
    config = json.loads(config_bytes)
    fit_record = None
    if args.fit_map:
        raw = args.fit_map.read_bytes()
        fit = json.loads(raw)
        if fit.get("character") and fit["character"] != args.character:
            raise ValueError("Fit-map character does not match new top")
        fit_record = {"file": str(args.fit_map.resolve()), "sha256": sha256(raw), "usedForRaster": False}
    if config["atlasSize"] != 1024 or config["runtimeContract"]["mapsPerTop"] != 1:
        raise ValueError("Prototype contract is one 1024 top map")
    size = config["atlasSize"]
    coverage = coverage_mask(uv, triangles, size)
    used = np.asarray(coverage) > 0
    if used.sum() < 100:
        raise ValueError("Actual top UV coverage is implausibly empty")
    edges, boundary_report = physical_boundaries(p, uv, triangles)
    if not edges:
        raise ValueError("No real source boundary found for top stitching; no guessed UV rectangles are allowed")
    if any(not loop["closed"] for loop in boundary_report["physicalLoops"]):
        raise ValueError("Physical new-top boundary is open/branched after welding; inspect the source before baking")
    weave = filtered_weave(config)
    seams, seam_report = stitch_mask(config, p, uv, edges, coverage)
    colour = np.clip(np.rint(weave - seams * config["stitches"]["darkenCodeValues"]), 0, 255).astype(np.uint8)
    # Full-image neutral fill prevents dark atlas gutters under mip filtering.
    rgb = np.repeat(colour[:, :, None], 3, axis=2)
    image = Image.fromarray(rgb)
    output.mkdir(parents=True, exist_ok=True)
    png, webp = output / f"{args.character}-top.png", output / f"{args.character}-top.webp"
    image.save(png)
    image.save(webp, format="WEBP", **config["webp"])
    decoded = np.asarray(Image.open(webp).convert("RGB"))
    code_error = decoded.astype(np.float32) - rgb.astype(np.float32)
    # Debug only: coloured physical boundary labels over the exact UV wire.
    review = image.convert("RGB")
    draw = ImageDraw.Draw(review)
    screen = uv * [size - 1, -(size - 1)] + [0, size - 1]
    for face in triangles:
        points = [tuple(point) for point in screen[face]]
        draw.line(points + points[:1], fill=(184, 190, 195), width=1)
    colours = {"neck": (215, 77, 91), "cuff": (38, 124, 174), "hem": (59, 146, 87)}
    for edge in edges:
        draw.line([tuple(point) for point in screen[edge["ids"][:2]]], fill=colours[edge["label"]], width=2)
    review_path = output / f"{args.character}-top-uv-review.png"
    review.save(review_path)
    report = {"schema": 1, "kind": "new-body-uv-sport-textile-bake", "character": args.character,
              "license": "CC0-1.0", "sourceArtwork": "Original deterministic authored pattern from this script; no external images",
              "geometry": {"file": str(args.geometry.resolve()), "sha256": sha256(source_bytes), "selectedPath": location,
                           "vertices": len(p), "triangles": len(triangles), "ignoredUVDegenerateRimTriangles": ignored,
                           "uvCoverageFraction": float(used.mean()), "source": source_metadata,
                           "sourceBlendHashVerified": source_verified, "actualNativeBodyUV": True},
              "config": {"file": str(args.config.resolve()), "sha256": sha256(config_bytes)},
              "generator": {"file": "tools/build_sport_textiles.py", "sha256": sha256(Path(__file__).read_bytes()), "numpy": np.__version__, "pillow": pillow_version},
              "boundaries": boundary_report, "stitches": seam_report, "pigmentProposal": config["characters"][args.character],
              "statistics": {"scope": "Input/decoded albedo diagnostics; not beauty, skin, lighting or native-render acceptance",
                             "authoredUsedUV": stats(rgb, used), "decodedUsedUV": stats(decoded, used), "decodedFullAtlas": stats(decoded, np.ones(used.shape, bool)),
                             "webpRMSECodeValues": float(np.sqrt(np.mean(code_error**2))), "webpP99AbsoluteCodeError": float(np.percentile(np.abs(code_error), 99))},
              "runtimeContract": {**config["runtimeContract"], "normalAndRoughnessGenerated": False, "runtimeModified": False},
              "files": {}}
    if fit_record:
        report["geometry"]["fitMap"] = fit_record
    report["statistics"]["mipDiagnostics"] = {}
    for divisor in [2, 4, 8]:
        mip_size = size // divisor
        mip = np.asarray(Image.fromarray(decoded).resize((mip_size, mip_size), Image.Resampling.LANCZOS))
        mip_mask = np.asarray(coverage.resize((mip_size, mip_size), Image.Resampling.BOX)) > 128
        report["statistics"]["mipDiagnostics"][str(mip_size)] = stats(mip, mip_mask)
    for file, role in [(webp, "runtimeTopAlbedoCandidate"), (png, "losslessAuthoringReference"), (review_path, "debugOnlyNeverRuntime")]:
        report["files"][file.name] = {"role": role, "bytes": file.stat().st_size, "sha256": sha256(file.read_bytes()), "dimensions": [size, size]}
    median = report["statistics"]["decodedUsedUV"]["codeValueP01P50P99"][1]
    if abs(median - config["carrierSRGB"]) > 2 or report["statistics"]["decodedUsedUV"]["maxChannelSpreadCodeValues"] > 1:
        raise ValueError("Decoded textile violated the neutral light carrier contract")
    report_path = output / "sport-textiles-provenance.json"
    report_path.write_text(json.dumps(report, indent=2) + "\n")
    print(json.dumps({"output": str(webp), "provenance": str(report_path), "bytes": webp.stat().st_size,
                      "decodedUsedUV": report["statistics"]["decodedUsedUV"], "boundaries": boundary_report,
                      "nativeRender": "not performed; integrator owns GPU capture", "runtimeModified": False}, indent=2))


if __name__ == "__main__":
    main()
