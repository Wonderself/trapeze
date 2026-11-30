> **Contexte historique, non description du runtime actuel.** Le rendu courant est
> [toon-light04](TOON-LIGHT-04-2026-11-30.md) : quatre cartes 512 au total, deux par acteur,
> vêtements en aplats sans cartes textiles. Les sources et reçus ci-dessous
> conservent leur portée historique ; ils ne certifient pas la nouvelle combinaison.

# Sporting textiles: source, pigment and four-map provenance

30 November 2026. Authoring and colour intent are prepared; final body/wardrobe,
native image and motion acceptance remain separate gates. No world production
is enabled until both people pass. This document does not promote a map.

## Source and licence

The new cotton/technical-woven colour artwork is an original deterministic
procedural pattern authored by `tools/build_sport_textiles.py` and
`tools/build_sport_bottoms.py`, configured by
`art/characters/sport-materials.json`. Its generated pattern is offered under
CC0-1.0. There is no downloaded fabric photograph, old denim/polo pixel, logo,
painted anatomy, baked lighting or fictitious crease in these new maps.

The garments' meshes, native UVs and source skinning retain their own existing
CC0 MakeHuman provenance. Preserve [HUMAN-WARDROBE-SOURCES.json](HUMAN-WARDROBE-SOURCES.json),
[HUMAN-WARDROBE.md](HUMAN-WARDROBE.md), source `.blend` hashes and new source
authoring/fit-map manifests. The new original-pattern declaration does not
replace those source records or assert that the native geometry is wholly new.

The inherited Marc denim texture is not an input to the new bottom bake. The
native bottom UVs are an input. Any inherited pocket/belt-loop silhouette must
be corrected in the source garment when necessary; a solid colour cannot
remove geometry. Claire's old bottom UV reference is a study until her final
body and garment source are ready.

## Authoring contract

```text
saved top/bottom source + actual {positions, uv, index}
  -> true UV surface and physical openings
  -> original filtered solid weave + boundary stitches
  -> one 1024 sRGB albedo + PNG/UV review + source/hash report
```

Both commands require an explicit geometry input and output directory outside
`game3d/public`. They refuse direct public writes. They do not modify geometry,
rig, materials, renderer, asset lists or actor loading. The integrator copies
only the exact reviewed maps after the corresponding body/wardrobe gate.

- `build_sport_textiles.py` consumes the actual new top UV layout; no inherited
  polo atlas is compatible with the new native-body-derived top.
- `build_sport_bottoms.py` consumes `parts.bottom`, `characters.<name>.bottom`,
  `bottom` or an explicit root geometry object. Positions are runtime bind space
  metres with Y up; UV image convention is converted once.
- Physical positions are welded before edge incidence is counted, so UV island
  seams do not become fake garment openings. UV-degenerate turned-edge faces
  are excluded from raster coverage. Trousers require three closed physical
  openings: waist and two ankle hems.
- Bottom production uses solid filtered weave plus actual waist/hem stitching.
  Optional side-panel studies are not part of this generator or approved intent.
- One map replaces each top/bottom map. Normal/roughness remain the existing
  runtime procedural fabric microdetail. Five texture files per actor remain:
  face colour, face surface, hair, top and bottom.

## Root-approved colour intent

| Person | Top pigment | Bottom pigment |
|---|---|---|
| Marc | turquoise `#41A6AD` | petrol `#557987` |
| Claire | coral `#E69B83` | mineral teal `#5B7C7D` |

The configuration retains azure/apricot alternatives for controlled studies.
These colours are an approved design intent, not a declaration that shaded
native images have passed. The initial body review retains the integrator's
neutral top before colour is introduced.

Preferred route: neutral carrier, approximately code235 in sRGB, with exactly
one runtime material pigment. Bottom `--pigment-mode neutral` is the default.
An explicitly requested `--pigment-mode baked-config` applies that pigment
once in linear space inside the authoring tool; its runtime material must
then be white. Every bottom report records the required material colour.
Never tint an already pigmented albedo again.

```sh
python tools/build_sport_bottoms.py --geometry /absolute/path/to/accepted-export.json --character marc --output-dir /absolute/path/to/candidate/marc-bottom
python tools/build_sport_bottoms.py --geometry /absolute/path/to/accepted-export.json --character claire --output-dir /absolute/path/to/candidate/claire-bottom
```

Use `--expected-geometry-sha256` to pin a frozen producer export. The generator
verifies a declared saved `.blend` identity when present. Paths above are usage
examples, not a claim that final exports already exist.

## Reports and acceptance

Top output: `sport-textiles-provenance.json`; bottom output:
`sport-bottoms-provenance.json`. Preserve all four reports outside public,
including generator/config/source hashes, actual selected geometry path,
source `.blend`, UV/index identity, boundary loops, codec diagnostics and each
real output's bytes/SHA-256. PNG and coloured UV wire are review evidence only;
only the corresponding WebP is a candidate runtime albedo.

Preflight measures decoded carrier neutrality, luminance percentiles, clipping,
codec errors, filtered mip behaviour and real UV coverage. These are not beauty
scores. Native front/profile/back, suspension, deformation and three-world
lighting comparisons remain required. A carrier map must not imply a body
gate PASS. A palette board is not a character render.

Changing the configuration updates its hash, even when a top pattern's image
bytes remain identical. Historical reports keep their old config hashes.
Rebake against the final frozen config/source before forming the final ledger;
do not edit a historical report to make its source graph appear current.

## Final merge: two tops and two bottoms

Do not replace `public/licenses/sport-textiles.json` with the most recent
single-character report. Once both final people and their garments pass, the
integrator creates a versioned four-map ledger with these mandatory slots:

```json
{
  "schema": 2,
  "kind": "sport-textiles-four-map-set",
  "license": "CC0-1.0",
  "assets": {
    "marc-top": {},
    "marc-bottom": {},
    "claire-top": {},
    "claire-bottom": {}
  }
}
```

The empty objects above describe the schema; never publish them. Each complete
record must contain:

1. Exact canonical runtime URL, real copied bytes/SHA-256, 1024 dimensions,
   sRGB declaration and part/person identity.
2. The corresponding original authoring report and its hash; exact generator
   and configuration hashes. Bottom reports also pin their shared
   `build_sport_textiles.py` utility hash.
3. Actual source export hash and selected geometry, UV/index hashes, source
   `.blend`/fit-map identities where applicable, and upstream geometry licence
   record. Derive missing top UV/index hashes from its pinned actual export;
   do not infer them from another character or garment.
4. Neutral-carrier versus baked-pigment mode, approved pigment, and required
   runtime material colour. Verify that the actual material uses that rule.
5. The applicable native visual/animation review identity and unresolved limits,
   separate from CPU preflight or delivery status.

Copy the exact reviewed four WebPs to their existing top/bottom URLs only after
the root authorizes promotion. Reconcile `atlas-provenance.json` with those
actual files, preserve the six non-garment actor maps and their source records,
then update the identity/hash graph and all generated manifests through their
normal producers. The actor total remains ten files, not fourteen.

Regenerate the two actual-model portraits after source/material identity
changes. Verify the existing five-file-per-selected-actor preparation, deferred
menu loading and offline cache behaviour. No new runtime textile, decoder,
network service, shader pass or GPU context is required by this authoring.
