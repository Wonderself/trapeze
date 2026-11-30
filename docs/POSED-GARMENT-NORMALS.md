# Reproduce garment normal groups

`tools/generate_posed_garment_normal_groups.mjs` is an offline Node tool. It reads saved full-geometry exports and the original authoring fit-maps. It imports neither Three.js nor the game, starts no renderer and does not change an input. Output paths are required and existing outputs are refused unless `--force` is explicit.

The current production recipe enables palette21 and exactly two TOP bindings, Marc then Claire. The runtime module remains `posed-angle-material-frame-v1`. Geometry, material values and the source `.normal` attribute are not generated or changed by this tool.

## Current sources

After promoting the accepted sources, these four source sidecars belong together:

- `art/characters/sculpt/marc/source.blend` and `top-fit-map.json`.
- `art/characters/sculpt/claire/source.blend` and `top-fit-map.json`.

The fit-maps are the original authoring files, copied byte for byte. They identify rim triangles in exported triangle order. They are not inferred from a render, a normal angle, the clothing silhouette or a private evidence directory. A geometry edit requires its newly authored matching fit-map; the generator rejects an old map's source SHA or triangle count.

For a fresh pair of CPU exports, run from the repository root. Use a new output directory for each authoring revision:

```sh
mkdir -p /tmp/trapeze-normal-authoring
node tools/bright_human_full_pipeline.mjs art/characters/sculpt/marc/source.blend --output-dir=/tmp/trapeze-normal-authoring/marc
node tools/bright_human_full_pipeline.mjs art/characters/sculpt/claire/source.blend --output-dir=/tmp/trapeze-normal-authoring/claire
node tools/bright_human_full_merge.mjs /tmp/trapeze-normal-authoring/marc/human-sport.json /tmp/trapeze-normal-authoring/claire/human-sport.json --output=/tmp/trapeze-normal-authoring/human-sport.json
node tools/generate_posed_garment_normal_groups.mjs \
  --pack /tmp/trapeze-normal-authoring/human-sport.json \
  --rim-map marc=art/characters/sculpt/marc/top-fit-map.json \
  --rim-map claire=art/characters/sculpt/claire/top-fit-map.json \
  --blend marc=art/characters/sculpt/marc/source.blend \
  --blend claire=art/characters/sculpt/claire/source.blend \
  --out /tmp/trapeze-normal-authoring/posed-garment-normal-groups.json \
  --report /tmp/trapeze-normal-authoring/normal-group-audit.json
```

To reproduce from an already compiled complete current pack, use that file as `--pack`; all other inputs remain explicit. The generator never opens `.blend` or map paths embedded in a pack. `--blend` is optional, but recommended: it also verifies the actual source bytes against the export's SHA256.

The proposed JSON and audit are reviewable authoring outputs. Promote the JSON to `game3d/src/data/posed-garment-normal-groups.json` with its matching geometry release, then regenerate character identity and portraits and run the existing physical, shader and native-frame checks. Generating a file alone does not approve visual art, runtime shading or phone performance.

## Exact grouping contract

The runtime signature hashes typed arrays in this order: Float32 positions, Float32 authored normals, Float32 UV, triangle index, Uint16 skin indices, Float32 skin weights. The index type follows Three r160: an index **at or above 65535** selects Uint32; otherwise it selects Uint16.

Smooth cloth vertices share a normal group only when their Float32 position bits and all four bone indices and weight bits match exactly. UV islands may share a smooth group. Rim vertices additionally require identical authored Float32 normal bits, preserving the saved hard rims. A runtime vertex shared by rim and smooth triangles is rejected. Group IDs follow source vertex order; no distance or angular threshold merges them.

The audit includes SHA256 for each typed attribute, source export/map files and optional actual `.blend`, plus group/region array hashes, rim counts, UV duplicate counts and hard-normal partitions. The compact runtime signature is FNV32, not a cryptographic provenance proof. V1 and V2 JSON encodings with identical typed arrays produce the same configuration.

## Historical evidence

For an old FULL19/21 authored garment witness, append an explicit historical pack and map. This is separate from the archived legacy runtime path:

```sh
node tools/generate_posed_garment_normal_groups.mjs \
  --pack CURRENT/human-sport.json \
  --rim-map marc=art/characters/sculpt/marc/top-fit-map.json \
  --rim-map claire=art/characters/sculpt/claire/top-fit-map.json \
  --historical HISTORICAL/human-sport.json \
  --historical-rim-map marc=HISTORICAL/marc-top-fit-map.json \
  --out /tmp/normal-groups-with-history.json \
  --report /tmp/normal-groups-with-history-audit.json
```

Only unique geometry bindings are appended. A historical Claire whose typed attributes equal the current Claire is skipped before a historical map is required. `--historical-blend marc=FILE` can verify the old source bytes too. This mode enables `[19,21]`; without it the output enables only `[21]`.

The accepted current inputs produce two bindings `f420e1cb` / `e3b2a2e1` and output SHA256 `05be9db283e7b79f5067ecc4cbf10669b9b79c0868215e65d06d8777526973aa`. Adding the retained Marc07 historical source appends `23ef7cc1` and reproduces the three-binding capture configuration byte for byte: SHA256 `751e4e50e70614422ff93c52822a67c5691c634f6b597d9b780e7411e9e41cc7`. These are witnesses of those accepted sources, not constants used to accept future geometry.
