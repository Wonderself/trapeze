# Native clothing and upper-chest assets

The playable characters use modified **CC0-1.0 MakeHuman community assets**.
Their meshes, native UVs, textures and skin weights are asset data. No upstream
avatar editor or application code is included in the game.

| Part | Source asset | Original author |
| --- | --- | --- |
| Marc polo | `namuhekam_male_polo_shirt` | Namuhekam |
| Claire T-shirt | `toigo_basic_tucked_t-shirt` | MRT |
| Marc jeans | Trouser components of `male_casualsuit04` | MakeHuman team |
| Claire trousers | Trouser components of `female_sportsuit01` | MakeHuman team |
| Continuous torso, deltoids and arms | MakeHuman `base.obj` with the existing young adult shapes | MakeHuman team |

The source assets are pinned to
[`ffunch/vrm-avatar-maker` commit `1435345c66da752e0e7a3b6cbae2c09bb1766c98`](https://github.com/ffunch/vrm-avatar-maker/tree/1435345c66da752e0e7a3b6cbae2c09bb1766c98).
Its [asset declaration](https://github.com/ffunch/vrm-avatar-maker/blob/1435345c66da752e0e7a3b6cbae2c09bb1766c98/ASSETS.md)
records CC0 for these items and states that the original item declarations were
checked. The base and macro targets use the same official MakeHuman revision
and CC0 provenance as [the heads](HUMAN-ASSETS.md). The CC0 legal text remains in
`game3d/public/licenses/makehuman-CC0.txt`.

Every downloaded input, immutable URL and SHA-256 is recorded in
[HUMAN-WARDROBE-SOURCES.json](HUMAN-WARDROBE-SOURCES.json). The generator checks
those hashes when inputs are cached or downloaded again.

## Adaptation

`tools/prepare_character_wardrobe.py` fits the original proxy vertices to the
same male/female source body shapes as the heads. It resizes only the visible
surfaces to the existing game rig. The rig still has arms of 0.43 + 0.38 units,
legs of 0.46 + 0.42 units, and unchanged palm origins and mass markers.

The clothing is bound in its native A-pose. The game then animates the same
analytical joint groups. Proxy interpolation coefficients may be negative;
they remain valid for the source position fit, but the generated skinning
influences are positive and normalized. The clothing collar follows the torso,
while the native body is the exact complement of the existing head extraction,
including its non-planar lower boundary. Matching edge positions, head weights
and normals close that seam. Skin continues through the deltoids and forearms
to the existing wrist straps; the hand meshes and palm anchors are preserved.
UV islands are preserved.

The original top's `delete_verts` mask hides skin only when all three source
vertices of a face are marked as covered. Neck-boundary faces are protected.
This removes body/cloth intersections without inflating the garment or cutting
away a fixed length of upper arm beneath every sleeve.
The trouser mask uses the same three-vertex rule below the actual waist of
the extracted trousers. Its full source outfit also masks an upper garment,
so those upper-body mask entries are excluded. This keeps the exposed waist
while removing skin that crossed the trousers in a recorded twist pose.

The two cuboid buttons in the source polo are replaced with small, shallow
round buttons made for this game. Garment hems are tailored to meet the native
trouser waists. The existing actor names and animation API remain unchanged.

The generated data is `game3d/src/data/human-wardrobe.json`; four local WebP
atlases live in `game3d/public/textures/characters/`. Native body skin reuses the
same skin atlases as the face, preserving only the union of exposed UV regions
(arms, clavicles, neck and waist). Covered torso pixels use a neutral skin tone;
the face atlas resolution is unchanged.
No avatar service, login or runtime external asset request is required.

The acrobatic-fit correction uses the actual thigh scale for pelvis-weighted
trouser points below the source hip, instead of extrapolating the short
hip/pelvis interval. Claire's lowered hem transports the original textile
allowance and anatomical weights onto native body sections at its new height.
Adaptive local samples prevent the original waist cage's straight chords from
cutting the more curved pelvis. The existing UVs and all body geometry/masks
remain intact; there is no runtime cloth simulation or new draw call. Exact
film fixtures and measurements are described in
[CHARACTER-ART-DIRECTION.md](CHARACTER-ART-DIRECTION.md).

Regenerate with Python and Pillow:

```sh
python tools/prepare_character_wardrobe.py
```

The rig tests exercise the actual skinned vertices, UV seam continuity,
non-negative normalized influences, bounds after deformation, mass-centre and
bar contacts. Their success is separate from the required rendered portrait
and gameplay review.
