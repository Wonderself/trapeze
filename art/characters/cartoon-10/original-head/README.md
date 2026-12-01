# Original cartoon child heads

The editable masters are `marc/master.blend` and `claire/master.blend`. Their active head objects are `bright.cartoon-head` and `bright.cartoon-hair`. The original native head and hair remain hidden reference objects. Native body meshes, armature, weights, animation keys, contacts and mass markers retain their original source data.

These are new parametric child heads, ears, skin lids, a button nose, a rounded closed smile and opaque volumetric hairstyles. No native adult face surface is used. Only the canonical cervical cut points and normals are reused, from `canonical-cervical-reference.json`, to preserve the fixed body seam. The head has two real material groups: `ToonFace.Skin` and `ToonFace.Lip`. Both retain the runtime face RGB8/R8 material hooks. The hair uses an original opaque 512 atlas, with its exact decoded image packed into the Blender material.

The meshes contain explicit triangles, one editable UV layer, a neutral Basis, and four head keys in order: `Blink`, `Expression`, `Effort`, `Relief`. Hair has a `Wind` key. All exported target coordinates are absolute; the native Blender keys remain relative to Basis. Each key has an authoritative editable `CORNER` vector field named `bright_normal_<key>`, including `bright_normal_Basis`. Source normals are not read from a hidden JSON geometry cache. Coincident UV copies share normals, and the cervical cut normals stay exact. Lid vertices and their coincident boundary copies remain stationary in the three non-Blink keys to preserve full closure when acting keys combine.

Local Blender coordinates use `(runtime x, -runtime z, runtime y)`. Each new object copies its corresponding retained native object's display/bind matrix. The independent exporter reads local mesh data and converts it back to runtime coordinates. The saved source is therefore assembled for editing while the exported buffers retain the authored head space.

Rebuild the authored input from the original shape recipe:

```sh
node art/characters/cartoon-10/original-head/author-original.mjs
blender -b art/characters/sculpt/marc/source.blend --python-exit-code 1 --python art/characters/cartoon-10/original-head/import-original.py -- --actor marc --prototype art/characters/cartoon-10/original-head/prototype-final.json --output art/characters/cartoon-10/original-head/marc/master.blend
```

Repeat the Blender command with `claire` for the second actor. The intermediate `prototype-final.json` is authoring input, not an independent source export. The selected runtime pack must be built from fresh exports of the saved masters:

```sh
blender -b art/characters/cartoon-10/original-head/marc/master.blend --python-exit-code 1 --python tools/export_original_head.py -- --character marc --output FRESH.json --repository .
```

The paired verifier is `tools/verify_original_head.mjs`. Export receipts bind the actual saved master hashes, stored mesh/UV/material data, editable normal fields and all absolute keys. Art approval does not replace the independent source comparison or actual runtime eyelid coverage checks.
