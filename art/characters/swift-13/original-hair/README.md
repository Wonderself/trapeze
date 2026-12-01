# Swift13 original cartoon hair

The frozen selected candidate is **revision03**. Root reviewed the actual
six-view CPU-Cycles source contact sheet and approved it as a reference; native
game review is a separate gate. Its masters are `marc/master03.blend` and
`claire/master03.blend`; actual fresh active-head exports are under `exports/`
with the `original-fresh03.json` suffix. `candidate03-original-head-v2.json`
is the compiled/encoded runtime candidate. `candidate-source-receipt03.json`
pins exact source hashes, unchanged face buffers and byte/count comparisons.

Revision03 uses 841 vertices / 1,440 triangles for Marc and 1,407 / 2,392 for
Claire, compared with 3,172 / 5,408 and 6,380 / 11,568 in published Azure12.
The combined original head/hair file falls from 2,886,254 to 1,840,073 bytes,
or 893,206 to 573,267 gzip bytes, with the existing lossless codec. These file
counts do not measure a complete game download, phone FPS or driver memory.
Revision01 was rejected as helmet/bucket-like; revision02 was rejected for
projecting forelocks. Their saved sources and proofs remain historical.

This candidate replaces only `bright.cartoon-hair` in copies of the saved
Cartoon10 masters. The face, eyelids, all four facial keys, brows, skin pigment,
wardrobe, armature, hand contacts, binding and body geometry are retained.
The source importer fingerprints every other mesh's positions, UVs, weights,
keys, editable normal fields, polygon materials and display matrix before and
after the operation. Its per-actor `master.json` records the exact comparison.

Marc has two broad, flattened swept quiff locks attached to a compact cap.
Claire has long separated side curtains, a rounded backfall and a soft swept
fringe, rather than eight separate cylindrical locks. All components are
are closed opaque volumes, with one existing `Wind` key and the retained
original opaque gold 512 atlas. Each actor still uses one hair mesh/material.
The saved native object has editable triangles, one UV layer, Basis/Wind keys
and authoritative `bright_normal_Basis`/`bright_normal_Wind` corner fields.

The rejected initial candidate contains 698 vertices / 1,300 triangles for Marc and
821 / 1,540 for Claire. The previous meshes contained 3,172 / 5,408 and
6,380 / 11,568. Both candidate meshes have zero geometric boundary and
nonmanifold edges. These are geometry/byte observations, not a phone FPS test
or an artistic approval.

Rebuild the authoring input:

```sh
node art/characters/swift-13/original-hair/authoring/author-hair.mjs
```

Save a new editable source, preserving all non-hair objects:

```sh
blender -b art/characters/cartoon-10/original-head/marc/master.blend \
  --python-exit-code 1 \
  --python art/characters/swift-13/original-hair/authoring/import-hair.py -- \
  --actor marc \
  --prototype art/characters/swift-13/original-hair/prototype-hair01.json \
  --output art/characters/swift-13/original-hair/marc/master.blend
```

Repeat with Claire. Each saved master must then be independently exported with
`tools/export_original_head.py`. The staged v1 pack comes from
`tools/compile_original_head.mjs`, and v2 uses the existing lossless sparse
absolute Float32 codec. No changed face values or new geometry encoding are
introduced. The v2 pack names the separately qualified Swift13 replay manifest;
it is not its own source oracle.

The strict paired FULL, historical reference and active original-head gates
must all name the same new saved master. They require fresh exports and body
geometry equality; changing only a source SHA label is insufficient. Current
source qualification, rendered art review and publication remain separate.

`candidate-source-receipt01.json` pins the staged candidate and exact source
counts. Root must review actual rendered hair before selecting/promoting it.
Historical Cartoon10 inputs and masters are untouched.
