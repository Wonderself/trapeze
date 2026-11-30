# Authored character production — 29 November 2026

This is an integrated **first production tranche**, awaiting native visual review.
It is not a claim of AAA quality or a human scan. The physical proxy is unchanged.

## Actual authoring and runtime contract

`art/characters/casting-master.json` is the editable authored casting source.
It changes broad mandibular, zygomatic, chin, brow and nasal volumes on the
actual CC0 hm08 topology. Marc has a broader mandibular angle and shorter chin;
Claire has a higher cheek plane, a tapered mandible and a more composed orbital
aperture. These are original adult identities. The exact lower neck boundary is
protected. The same field fits the native hair roots and head landmarks; UVs
and the source topology remain intact. This is not procedural replacement of
anatomical lips/nostrils with generic spheres or crease ridges.

The garment master defines athletic waist/chest planes and broad cloth folds
anchored to the underarm, waist, knee and ankle. Claire's actual T-shirt hem is
lower, so the old film-42 skin pixel is now intentionally owned by the top.
Its body-mask rule and the real film-22 exposed waist remain tested. No cloth
inflation or body deletion is used to pass the physics tests.

Continuous native hands replace the former intersecting palm/finger primitives.
`tools/prepare_character_hands.py` verifies the already pinned CC0 base/rig/skin
inputs, derives each native hand, and bakes an actual finger-chain FK corrective
into the same topology. The wrist/palm reference does not move. Native dorsal
keratin patches use the exact same deformation. No per-phalanx draw calls are
introduced. Provenance and output hash: `docs/HUMAN-HANDS-SOURCES.json`.

The render adapter in `character-render-rig.js` adds two clavicle and two forearm
pronation frames to the fifteen-link physical proxy. Positive normalized
weights follow these frames; all sockets, mass markers and segment lengths stay
on the proxy. `hero.userData.renderRig` exposes the actual helpers and pose,
while `hero.userData.skeleton` retains the actual physics joints. The adapter is
called exactly once by `updateNativeWardrobe(wardrobe, pose)` after articulation.
The pose fields come from the motion controller, not a second independent clock.
The existing two render-only shirt roll frames remain independent of real bones.

The real face has four position/normal morph pairs: blink 0, small expression 1,
coordinated effort 2 and relief 3. `geometry.userData.intentMorphs` names the last
two. Motion's intentions coordinate orbital tension and mouth corners; they do
not translate the skull or affect mass. All ten native maps are still local,
with exactly five per selected actor and their existing readiness contract.

## Rebuild and editable masters

Requirements actually used: Python 3 with NumPy/Pillow, Node with the installed
Three r160 dependency, Blender 4.3.2. MPFB is not required or claimed installed:
this tranche uses the documented MakeHuman CC0 fallback and original authoring.

```sh
python tools/prepare_human_heads.py
python tools/prepare_character_hair.py
python tools/prepare_character_wardrobe.py
python tools/prepare_character_hands.py
python tools/prepare_character_textures.py
blender --background --factory-startup --python tools/build_character_masters.py
```

The existing generators verify pinned source hashes. Their cache arguments are
for local source reuse; no source cache directory is a runtime dependency.
The hand generator currently reuses the verified wardrobe cache; prepare the
wardrobe first. The Blender generator creates real editable `.blend` files
under `art/characters/{marc,claire}/master.blend`. They contain native UV meshes,
weight groups, an armature, actual finger and facial correctives, and packed
image textures. Runtime Y-up is converted to Blender Z-up explicitly. The JSON
casting fields remain the authoritative reproducible control source; Blender
meshes are an editable production representation, not an unimplemented promise
of automatic bidirectional sculpt synchronization. Masters are outside `public`
and are not loaded or shipped by the game.

`art/characters/masters.json` records Blender version, generator, sizes and hashes.
No upstream application code, paid assets, external avatar service or proprietary
GTA material is included. Keep the existing HUMAN-* manifests/licences alongside
the new derivative source. All art remains subject to actual portrait, whole-body
and uninterrupted gameplay review; the numerical tests cannot approve beauty.

## Review corrections P1 → P3

P1 was rejected visually despite passing contact tests: the studio turned the
actor after posing it, while the two sleeve helpers had orphaned world matrices.
They now have real local transforms under the same parent as the source joint.
A regression rotates/translates the complete posed actor and compares every
shirt vertex; another checks the exact formerly exposed portrait shoulder rays.

P2 closed that defect but retained an open lateral collar and a visually heavy
upper eyelid. P3 adds an actual turned inner collar stand sewn to the native
neckline boundary. It uses the same garment material/UVs and positive skinning;
no shader hides the hole and no skin triangle is deleted for this fix. The old
Marc gap rays now meet the new stand before the background/skin. The neck taper
is independently authored for each person and recalculated identically for the
head/body seam. The anatomical globes stay fixed while the upper eyelid opens;
the cornea is a small front cap rather than a complete milky transparent sphere.

Claire's original braid topology is transported along an authored shoulder
curve with a rooted smooth blend and transported cross-sections. This makes the
existing hairstyle legible from the actual frontal portrait; no cards or extra
draw calls are added. That change must still be reviewed during six figures and
real ring passages. P3 numerical tests approve consistency, not artistic quality.
The final native photographs and uninterrupted films remain the acceptance gate.

P3's shoulder-carried braid was rejected in the actual portrait: the older card
asset formed large floating loops when transported to the front. P4 removes that
transport and keeps the native rearward fall, with a smoothly rooted slimmer
cross-section and small posterior clearance. The rejected guide is retained only
as authoring history, never applied to runtime geometry. Casting, eyes, sewn
collars and every physical reference remain exactly those of the approved P3
tranche. The native hair test verifies the real tail remains fine and rearward;
the next native photo/film is still the visual gate.

## Exact P5 ordinary-flight cuff correction

The actual Airshow frame at flight age 0.6667s revealed a genuine fit defect.
All 63 captured world matrices were reproduced exactly in CPU. At physical
screenshot pixels (510,638) and (380,620), the real native skin lay 15.78mm and
11.57mm ahead of the shirt. This was not simply bare skin below an open cuff.
The proxy's analytical arm frame had rolled by roughly 172 degrees relative to
the shirt's anatomical frame. Keeping those two skinning interpretations caused
the flesh to rotate through its correctly positioned sleeve.

The correction gives skin and cloth a shared anatomical arm skeleton. Its upper
frame keeps the existing sleeve stabilization; parallel transport carries that
frame through the elbow, consumes the bounded forearm-pronation intention and
continues to the same physical wrist centre. Merely correcting the upper arm
would cause a twist pinch farther down; leaving the last wrist skin influence
on the old frame reduced its RMS section radius from 29.01 to 16.8mm. The full
transport preserves 29.05mm while closing the real cuff intersections.

This adds four render-only helper objects beyond the existing two sleeve frames.
There are six transport frames total, **19 skinning palette entries remain**,
and the physical proxy still has its original 15 links. Top and native skin
share those actual anatomical frames; the trousers retain the original proxy
skeleton. No bind-geometry vertex, UV, mask, garment radius, limb length, palm target, mass or
physical controller was changed. No new mesh/material/draw call is introduced.
The standard 19-bone authoring armatures and their original bind data remain
compatible; the runtime adapter converts the mechanical IK frame into those
anatomical rendering axes. The master manifest records this adapter's hash.

The compact regression fixture is
`game3d/test/fixtures/ordinary-sleeve-pierce.json`, derived from the native P5
capture, not a hand-invented pose. It preserves the physical transforms, camera
and rendering intentions. Tests require actual skin beneath real cloth with at
least 3mm reserve at the recorded covered pixels, keep a real exposed arm below
the cuff, compare all proxy matrices/COM/inertia, and protect distal forearm
volume. Observed corrected coverage is 5.5–9.5mm. Full rig (108) and choreography
(25) checks pass; the next native rendering remains the visual acceptance gate.

## Exact P6 acrobatic garment fitting correction

The continuous final films exposed two real source-fit defects that were not
visible at idle. Marc's denim panels were malformed native crotch faces,
not leftover shorts or a natural fold. The source hip/pelvis Y spacing is only
0.05470; extrapolating their 0.17/0.20 runtime interval below the hip used a
scale of 0.548446 instead of the native thigh scale 0.107068. Pelvis-weighted
vertices hung down to Y -0.400345, below the knee at -0.29, with a
0.377568m bind edge. The lower-garment path now continues below the hip at the
actual native thigh scale. The longest Marc trouser bind edge is 0.100042m;
vertex 686 moves from -0.378250 to 0.059318. Both trousers retain their original
971 vertices, 1712 triangles, UVs and positive normalized weights. The polo and
all native body geometry remain unchanged.

Claire's apparent irregular hem was skin crossing the interior of the real
tee. The old tailoring lowered native waist sections by 60–102mm without
transporting their cross-sections or weight blends onto the wider pelvis. The
repair samples the actual unmasked native body's horizontal sections before
and after the hem transport, carries the source textile allowance between
those sections, and follows the target section's anatomical weights. It fades
the incompatible waist taper out over the transported region. It does not
alter body positions, body masks, physical bones or garment materials.

A straight edge in the original waist cage could still cut through the more
curved pelvic section. Only edges whose measured chord error consumes the
native textile allowance are resampled, for at most two passes. Source UV
coordinates are preserved and new samples interpolate those same UV islands
and allowances. Claire's top changes from 1748 vertices / 2908 triangles to
1981 / 3328: 420 extra triangles, with no additional mesh, material or draw call.

`native-trouser-panels.json` freezes the actual Marc TUCK17, PIKE139 and STAR178
film poses. `native-waist-transport.json` freezes Claire TUCK13, LAYOUT52 and
STAR186, including the original camera rays and measured former penetrations.
The ten covered rays now meet real textile at least 1mm before the unchanged
native skin; corrected clearance ranges from 1.56 to 31.16mm along those
camera rays. The historical waist22 pixel 220,318 was itself a 6.95mm crossing,
previously misclassified as exposed skin. The transported section
covers it. Pixel 210,310 remains genuine exposed waist outside the hem.
An expanded CPU ray review, including trouser occlusion, reduces visible skin
crossings in the three recorded panel regions from 566/519/318 to 0/0/0.
Tests protect the unchanged body data, original native UVs, refinement budget,
exact filmed lower-body orientations, proxy transforms, COM, inertia and palms.
Native portraits and uninterrupted films still provide the visual acceptance.
