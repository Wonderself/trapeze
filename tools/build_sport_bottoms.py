#!/usr/bin/env python3
"""Author solid technical-woven bottom albedo on actual source trouser UVs.

Original CC0 pattern; no inherited jean texture, external artwork, human
shading, fake panel or painted fold is read or baked. True source waist/ankle
boundaries supply restrained stitches. Writes outside public only; integration
and native visual acceptance remain owned by the integrator after body gates.
"""
from __future__ import annotations

import argparse
import copy
import json
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, __version__ as pillow_version

import build_sport_textiles as textile

ROOT = Path(__file__).resolve().parents[1]


def bottom_geometry(document: dict, character: str) -> tuple[dict, str]:
    if document.get("character") and document["character"] != character:
        raise ValueError("Source character does not match requested bottom")
    choices = [(document.get("parts", {}).get("bottom"), "parts.bottom"),
               (document.get("characters", {}).get(character, {}).get("bottom"), f"characters.{character}.bottom"),
               (document.get("bottom"), "bottom")]
    if all(key in document for key in ("positions", "uv", "index")):
        choices.append((document, "root"))
    for geometry, location in choices:
        if geometry is not None:
            if not all(key in geometry for key in ("positions", "uv", "index")):
                raise ValueError("Actual bottom positions, UV and index are all required")
            return geometry, location
    raise ValueError("Actual source bottom missing; no inherited-texture or guessed UV layout fallback")


def bottom_configuration(config: dict) -> dict:
    merged = copy.deepcopy(config)
    bottom = config["bottom"]
    if bottom.get("productionPanels"):
        raise ValueError("This approved authoring supports solid weave and genuine boundary seams only")
    merged["carrierSRGB"] = bottom["carrierSRGB"]
    merged["seed"] += bottom["seedOffset"]
    merged["weave"] = copy.deepcopy(bottom["weave"])
    merged["stitches"] = copy.deepcopy(bottom["stitches"])
    return merged


def to_linear(encoded: np.ndarray) -> np.ndarray:
    return np.where(encoded <= .04045, encoded / 12.92, ((encoded + .055) / 1.055) ** 2.4)


def to_srgb(linear: np.ndarray) -> np.ndarray:
    return np.where(linear <= .0031308, linear * 12.92, 1.055 * np.maximum(linear, 0) ** (1 / 2.4) - .055)


def source_identity(document: dict, character: str) -> tuple[dict | None, bool]:
    metadata = document.get("source") or document.get("characters", {}).get(character, {}).get("source")
    verified = False
    if metadata and metadata.get("blend") and metadata.get("blendSHA256"):
        source = Path(metadata["blend"])
        if not source.is_absolute():
            source = ROOT / source
        if textile.sha256(source.read_bytes()) != metadata["blendSHA256"]:
            raise ValueError("Saved bottom source no longer matches its exported .blend hash")
        verified = True
    return metadata, verified


def describe_schema() -> dict:
    return {"diagram": "saved bottom {positions,uv,index} -> physical waist/ankle loops -> solid filtered weave + edge stitches -> one 1024 bottom albedo + provenance",
            "containers": ["parts.bottom", "characters.<character>.bottom", "bottom", "root"],
            "positions": "flat xyz, runtime bind space metres, Y up", "uv": "actual native bottom UVs, one pair per vertex",
            "index": "flat integer triangle triples", "default": "neutral carrier; runtime pigment applied once",
            "optionalBakedPigment": "config pigment multiplied once in linear space; runtime material must then be WHITE",
            "runtimeMaps": "one bottom map replaces current bottom; no new normal, roughness, shader or actor file"}


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--geometry", type=Path)
    parser.add_argument("--character", choices=["marc", "claire"], default="marc")
    parser.add_argument("--config", type=Path, default=ROOT / "art/characters/sport-materials.json")
    parser.add_argument("--output-dir", type=Path)
    parser.add_argument("--expected-geometry-sha256")
    parser.add_argument("--pigment-mode", choices=["neutral", "baked-config"], default="neutral")
    parser.add_argument("--describe-schema", action="store_true")
    args = parser.parse_args()
    if args.describe_schema:
        print(json.dumps(describe_schema(), indent=2))
        return
    if not args.geometry or not args.output_dir:
        parser.error("Explicit actual --geometry and outside-public --output-dir are required")
    output = args.output_dir.resolve()
    public = (ROOT / "game3d/public").resolve()
    if output == public or public in output.parents:
        raise ValueError("Authoring is outside public only; the integrator promotes accepted exact maps")
    raw = args.geometry.read_bytes()
    if args.expected_geometry_sha256 and textile.sha256(raw) != args.expected_geometry_sha256:
        raise ValueError("Actual bottom export SHA does not match the immutable producer input")
    document = json.loads(raw)
    geometry, location = bottom_geometry(document, args.character)
    source, source_verified = source_identity(document, args.character)
    p, uv, triangles = textile.checked_arrays(geometry)
    triangles, ignored = textile.visible_triangles(uv, triangles)
    if not len(triangles):
        raise ValueError("Actual bottom UV surface is empty")
    config_raw = args.config.read_bytes()
    root_config = json.loads(config_raw)
    config = bottom_configuration(root_config)
    if config["atlasSize"] != 1024 or config["runtimeContract"]["actorFiles"] != 5:
        raise ValueError("Bottom authoring must preserve the one-1024-map/five-actor-files contract")
    coverage = textile.coverage_mask(uv, triangles, config["atlasSize"])
    used = np.asarray(coverage) > 0
    if used.sum() < 100:
        raise ValueError("Actual source bottom UV coverage is implausibly empty")
    edges, boundary = textile.physical_boundaries(p, uv, triangles)
    loops = boundary["physicalLoops"]
    if len(loops) != 3 or not all(loop["closed"] for loop in loops) or boundary["nonmanifoldEdges"]:
        raise ValueError("Expected three closed source trouser openings: waist and two ankle hems")
    midpoint_y = (p[:, 1].min() + p[:, 1].max()) * .5
    for edge in edges:
        edge["label"] = "waist" if p[edge["ids"][:2], 1].mean() > midpoint_y else "hem"
    labels = sorted(set(edge["label"] for edge in edges))
    if labels != ["hem", "waist"]:
        raise ValueError("Cannot identify actual waist and ankle boundaries from source bind-space geometry")
    boundary.update({"semanticLabels": "Actual bottom boundary segments classified by bind-space height; no UV island seam is stitched",
                     "segmentsByLabel": {label: sum(edge["label"] == label for edge in edges) for label in labels},
                     "lengthMetresByLabel": {label: sum(edge["lengthMetres"] for edge in edges if edge["label"] == label) for label in labels}})
    weave = textile.filtered_weave(config)
    seams, stitches = textile.stitch_mask(config, p, uv, edges, coverage)
    carrier = np.clip(weave - seams * config["stitches"]["darkenCodeValues"], 0, 255)
    pigment = root_config["characters"][args.character]["bottomPigmentTargetSRGB"]
    if args.pigment_mode == "neutral":
        rgb = np.repeat(np.rint(carrier).astype(np.uint8)[:, :, None], 3, axis=2)
        runtime_colour = pigment
        rule = "Neutral carrier: apply approved runtime pigment once"
    else:
        colour = np.array([int(pigment[i:i + 2], 16) for i in [1, 3, 5]]) / 255
        rgb = np.rint(np.clip(to_srgb(to_linear(carrier / 255)[:, :, None] * to_linear(colour)), 0, 1) * 255).astype(np.uint8)
        runtime_colour = "#FFFFFF"
        rule = "Pigment already baked once: material colour MUST stay white; no second tint"
    size = config["atlasSize"]
    image = Image.fromarray(rgb)
    output.mkdir(parents=True, exist_ok=True)
    png = output / f"{args.character}-bottom.png"
    webp = output / f"{args.character}-bottom.webp"
    review_path = output / f"{args.character}-bottom-uv-review.png"
    image.save(png)
    image.save(webp, format="WEBP", **config["webp"])
    decoded = np.asarray(Image.open(webp).convert("RGB"))
    review = image.copy()
    draw = ImageDraw.Draw(review)
    screen = uv * [size - 1, -(size - 1)] + [0, size - 1]
    for face in triangles:
        points = [tuple(point) for point in screen[face]]
        draw.line(points + points[:1], fill=(153, 166, 170), width=1)
    for edge in edges:
        draw.line([tuple(point) for point in screen[edge["ids"][:2]]], fill=(211, 153, 90) if edge["label"] == "waist" else (85, 151, 130), width=2)
    review.save(review_path)
    error = decoded.astype(np.float32) - rgb.astype(np.float32)
    report = {"schema": 2, "kind": "native-uv-solid-sport-bottom-bake", "character": args.character, "part": "bottom",
              "license": "CC0-1.0", "sourceArtwork": "Original deterministic procedural weave/stitches; no inherited denim pixels or external artwork read",
              "geometryLicense": "Native UV/mesh provenance remains in docs/HUMAN-WARDROBE-SOURCES.json and authoritative source manifests; pattern CC0 does not replace their attribution",
              "geometry": {"file": str(args.geometry.resolve()), "sha256": textile.sha256(raw), "selectedPath": location,
                           "positionsSHA256": textile.sha256(json.dumps(geometry["positions"], separators=(",", ":")).encode()),
                           "uvSHA256": textile.sha256(json.dumps(geometry["uv"], separators=(",", ":")).encode()),
                           "indexSHA256": textile.sha256(json.dumps(geometry["index"], separators=(",", ":")).encode()),
                           "vertices": len(p), "triangles": len(triangles), "ignoredUVDegenerateRimTriangles": ignored,
                           "uvCoverageFraction": float(used.mean()), "source": source, "sourceBlendHashVerified": source_verified},
              "config": {"file": str(args.config.resolve()), "sha256": textile.sha256(config_raw)},
              "generator": {"file": "tools/build_sport_bottoms.py", "sha256": textile.sha256(Path(__file__).read_bytes()),
                            "utility": "tools/build_sport_textiles.py", "utilitySHA256": textile.sha256(Path(textile.__file__).read_bytes()),
                            "numpy": np.__version__, "pillow": pillow_version},
              "boundaries": boundary, "stitches": stitches,
              "pigment": {"mode": args.pigment_mode, "approvedIntentSRGB": pigment, "requiredRuntimeMaterialColourSRGB": runtime_colour, "rule": rule},
              "statistics": {"scope": "Albedo diagnostics, not body/beauty/native visual acceptance", "authoredUsedUV": textile.stats(rgb, used),
                             "decodedUsedUV": textile.stats(decoded, used), "decodedFullAtlas": textile.stats(decoded, np.ones(used.shape, bool)),
                             "webpRMSECodeValues": float(np.sqrt(np.mean(error ** 2))), "webpP99AbsoluteCodeError": float(np.percentile(np.abs(error), 99)),
                             "mipDiagnostics": {}},
              "runtimeContract": {"mapsPerBottom": 1, "actorFiles": 5, "colourSpace": "sRGB", "normalAndRoughnessGenerated": False,
                                  "panelsGenerated": False, "oldDenimArtworkRead": False, "runtimeModified": False, "nativeVisualAcceptance": "PENDING"},
              "files": {}}
    for divisor in [2, 4, 8]:
        mip_size = size // divisor
        mip = np.asarray(Image.fromarray(decoded).resize((mip_size, mip_size), Image.Resampling.LANCZOS))
        mask = np.asarray(coverage.resize((mip_size, mip_size), Image.Resampling.BOX)) > 128
        report["statistics"]["mipDiagnostics"][str(mip_size)] = textile.stats(mip, mask)
    if args.pigment_mode == "neutral":
        values = report["statistics"]["decodedUsedUV"]
        if abs(values["codeValueP01P50P99"][1] - config["carrierSRGB"]) > 2 or values["maxChannelSpreadCodeValues"] > 1:
            raise ValueError("Decoded bottom lost the neutral light carrier contract")
    for path, role in [(webp, "runtimeBottomAlbedoCandidate"), (png, "losslessAuthoringReference"), (review_path, "debugOnlyNeverRuntime")]:
        report["files"][path.name] = {"role": role, "bytes": path.stat().st_size, "sha256": textile.sha256(path.read_bytes()), "dimensions": [size, size]}
    provenance = output / "sport-bottoms-provenance.json"
    provenance.write_text(json.dumps(report, indent=2) + "\n")
    print(json.dumps({"output": str(webp), "provenance": str(provenance), "bytes": webp.stat().st_size,
                      "pigment": report["pigment"], "decodedUsedUV": report["statistics"]["decodedUsedUV"],
                      "boundaries": boundary, "runtimeModified": False, "nativeVisualAcceptance": "PENDING"}, indent=2))


if __name__ == "__main__":
    main()
