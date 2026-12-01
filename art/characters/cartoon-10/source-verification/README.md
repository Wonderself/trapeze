# Recorded canonical source verification

The gzip files contain the exact bytes of independent exports from the saved
canonical Blender masters. They are not inferred from the installed runtime
geometry. The manifest pins both masters, the independent exporters, source
compilers, installed derivatives, compressed files and decoded export bytes.

The active face and hair come from `bright.cartoon-head` and
`bright.cartoon-hair`. The retained `bright.head`/`bright.hair` export is only a
historical body-seam reference. It is tested through explicit legacy factories;
it never substitutes for the independently verified active head.

The existing CI command remains:

```sh
npm run test:human-source
```

It decompresses the pinned records into a temporary directory, checks the
actual saved masters and tools, compares every active runtime attribute and
absolute target against the independently exported source, then recomputes the
sixteen physical/body poses against the actual constructors. The report calls
this `recorded-independent-blender-exports`, with
`freshBlenderExecutedThisRun: false`. This command does **not** run Blender or
assert that a fresh authoring export happened in CI. The archived qualification
also pins the actual original eight-combination closed-globe authoring proof;
the normal runtime/rig tests remain separate required gates.

To regenerate after an approved source change, perform two actual fresh
`tools/bright_human_full_pipeline.mjs` runs and two actual Blender
`tools/export_original_head.py` runs from the canonical masters. Compile and
verify the new source as described by the original-head recipe, run the strict
active-head source proof, explicit FULL16 proof and actual all-character lid
proof, and join them with `tools/qualify_original_character.mjs`. Then record a
**new** archive directory:

```sh
node tools/record_qualified_character_exports.mjs \
  --output-dir=NEW-RECORD-DIRECTORY \
  --full-report=ACTUAL-FULL16-REPORT.json \
  --head-report=ACTUAL-ACTIVE-HEAD-REPORT.json \
  --qualification-report=ACTUAL-QUALIFIED-REPORT.json \
  --lid-report=ACTUAL-LID-REPORT.json
```

Only an approved replacement may become this directory. The recorder refuses
an existing directory and requires the real independent report chain. Changes
to a master, recorded tool, installed source derivative or archive byte make the
replay fail; the gate does not silently refresh its expected hashes.
