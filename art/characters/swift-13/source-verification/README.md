# Current Swift13 independently exported sources

The active `original-cartoon-head.json` explicitly selects this family's
`recorded-exports.json`. That manifest pins the actual saved `master03.blend`
for each actor, the independent exporters and verification tools, all installed
runtime source packs, the shared saved-master `manifest.json`, and fourteen
compressed authoring outputs with both compressed and decoded SHA256 values.

The current source archive is **archive03**. Its independent HEAD proof, actual
FULL16 proof, all-character eight-combination closed-globe proof and joined
qualification all passed against the same two masters. The body and retained
historical head/hair/hand reference were freshly exported from those masters;
every non-source FULL field and every reference actor array remains exactly
Azure12. The new source metadata is therefore backed by real fresh exports,
not applied to old body data without reading the saved source.

Only the original `bright.cartoon-hair` geometry changes. The real original
face, its four absolute morphs, the native body, UVs, skinning, bind palette,
normal coupling and physical proxy stay preserved. Hair03 has841/1407vertices
and1440/2392triangles. These are source/count observations; native artistic,
startup, runtime rendering and public-release acceptance remain separate.

Run the existing CI gate:

```sh
npm run test:human-source
```

It checks all recorded dependencies, decompresses exact authoring outputs into
a temporary directory, compares actual current source consumers to the
independent Blender data and recomputes the sixteen strict physical/body poses.
It reports `freshBlenderExecutedThisRun: false`: CI replays recorded independent
exports and never pretends to run Blender or author a new asset.

`archive01` remains an immutable **structural-only, artistically rejected**
candidate record. Its old masters and source manifest snapshot are preserved.
It does not qualify the current03 geometry and is not used by the active pointer.
The older Cartoon10 archive and saved masters also remain unchanged.

After any approved future saved-source change, perform new real HEAD and
FULL/reference exports, strict active-source/FULL16/globe proofs and a joined
qualification. Use a fresh archive directory and the actual saved-master
manifest when recording:

```sh
node tools/record_qualified_character_exports.mjs \
  --output-dir=NEW-IMMUTABLE-ARCHIVE \
  --source-manifest=art/characters/swift-13/source-verification/manifest.json \
  --head-report=ACTUAL-HEAD.json --full-report=ACTUAL-FULL16.json \
  --lid-report=ACTUAL-ALL-LIDS.json --qualification-report=ACTUAL-QUALIFICATION.json
```

Only after inspecting that completed chain should the separate active
`recorded-exports.json` be replaced with the new archive manifest's exact bytes.
Do not modify previous archives or relax the source/physical/globe guards.
