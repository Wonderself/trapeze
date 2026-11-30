> **Contexte historique, non description du runtime actuel.** Le rendu courant est
> [toon-light04](TOON-LIGHT-04-2026-11-30.md) : quatre cartes 512 au total, deux par acteur,
> vêtements en aplats sans cartes textiles. Les sources et reçus ci-dessous
> conservent leur portée historique ; ils ne certifient pas la nouvelle combinaison.

# Anatomical character heads

The current casting is two blond children, authored as a rounded cartoon adaptation
in the saved FULL21 sources. See [the child-cast record](CHILD-CAST-2026-11-30.md).
The young male/female targets described below are the historical upstream seed,
not the current child anatomy. Re-export the saved sculpts; running an upstream
preparation command alone does not reproduce the current characters.

Marc and Claire use two derived head meshes from MakeHuman's hm08 mesh and
its young male/female shape targets. The face, lips, nostrils, eyelids and ears
come from that anatomical topology. Their scalp hair and native diffuse skin
maps also derive from the MakeHuman team's CC0 assets. Costume, articulation,
material setup, additional surface detail and animation are authored here.

Upstream: [makehumancommunity/makehuman](https://github.com/makehumancommunity/makehuman/tree/a8bc2d54ff0ac92e78ff71431b1023eda42bf482),
commit `a8bc2d54ff0ac92e78ff71431b1023eda42bf482`.

The upstream [asset licence](https://github.com/makehumancommunity/makehuman/blob/a8bc2d54ff0ac92e78ff71431b1023eda42bf482/LICENSE.md#c-the-license-for-the-bundled-assets)
explicitly releases the base mesh and targets under **CC0 1.0 Universal**.
Its full asset licence ships in `game3d/public/licenses/makehuman-CC0.txt`.
No MakeHuman application code is incorporated.

The derived data is `game3d/src/data/human-heads.json`. It contains only the
head/upper-neck region, with shared UVs and triangulation, two shape variants
and camera/eye landmarks. The game bundles this data locally; it makes no
runtime request to MakeHuman or another avatar service.

Rebuild the data with Python's standard library:

```sh
python tools/prepare_human_heads.py
```

The preparation tool downloads three pinned data files, verifies their SHA-256,
applies the shape deltas and fits both heads to the same character coordinate
system. `--cache /path/to/assets` reuses an existing download. The source assets
identify Data Collection AB, Joel Palmius and Jonas Hauquier as their copyright
holders at the September 2020 CC0 release.

## Skin maps and hair cards

The official [system asset declaration](https://github.com/makehumancommunity/makehuman-static-website/blob/c80cd4e19a723cb0cbfa947db2f9e490efa06be8/content/Assets/AssetPacks/makehuman_system_assets.md)
explicitly lists `young_caucasian_male`, `young_caucasian_female`, `short04`
and `braid01` as CC0. The files used here come from the derived, explicitly
CC0 [avatar asset collection](https://github.com/ffunch/vrm-avatar-maker/blob/1435345c66da752e0e7a3b6cbae2c09bb1766c98/ASSETS.md).
No application code from either project is incorporated.

`tools/prepare_character_textures.py` verifies the two pinned diffuse image
checksums and keeps only the anatomical head/neck and exposed upper-thorax UV
islands. The latter come from the exact CC0 wardrobe chest patch, so the open
collar and face share native pigment without publishing a full-body atlas.
Filtered native normal/specular detail and regional roughness share one image per face; the native diffuse
pigment is not replaced by painted light or shadow. Rebuilding requires NumPy
and Pillow. Full source body atlases are not published with the game.

The additional authored detail comes from Mindfront's **Aksel skin** normal and
specular maps, explicitly **CC0** in the official [Skins 02 pack](https://static.makehumancommunity.org/assets/assetpacks/skins02.html).
Only high-frequency detail is retained at restrained strength; broad blemish
and crease shapes are filtered out. This is an authored skin normal source,
not a new face scan. Its diffuse image is not used. Exact ZIP entry offsets,
CRC/SHA-256, author declaration and derivation are recorded in
[HUMAN-SKIN-DETAIL-SOURCES.json](HUMAN-SKIN-DETAIL-SOURCES.json).

`tools/prepare_character_hair.py` fits the two native hair meshes to the same
macro shapes and head normalization as the face. It preserves their UVs and
alpha textures, and uses only Python's standard library. The derived geometry
is `game3d/src/data/human-hair.json`; pinned source URLs and SHA-256 values are
recorded in [HUMAN-HAIR-SOURCES.json](HUMAN-HAIR-SOURCES.json).

```sh
python tools/prepare_character_textures.py
python tools/prepare_character_hair.py
```

All six runtime face/hair maps, plus four native clothing albedos, are local files under
`game3d/public/textures/characters/`. The build generates `precache-assets.json`
so an installed game obtains those exact maps before retiring its older cache.
