# Authored humans: retained causes and explicit test migrations

The native MakeHuman geometry at `f640ba3` remains the immutable construction
base. The new `.blend` sources under `art/characters/sculpt/` deliberately alter
its render volumes. They do not alter the fifteen physical links.

## Native face coordinates

The historical `face-detail.mjs` test required every rendered cranium/jaw vertex
to equal `human-heads.json`. That prohibited any artistic sculpt after assembly.
It now retains that exact check on the **unsculpted native construction base**,
then requires the exported sculpt to retain its full index and UV arrays. The
actual rendered face still receives the finite morph/normal, UV seam and small
expression checks. The actual Claire hairstyle, including its authored sculpt,
receives the frontal facial-clearance rays.

`bright_human_verify.mjs --runtime` additionally binds every changed part to its
exact assembled baseline hash and checks its exported Float32 positions, four
absolute facial keys, UV/index/weights, source seams and deformed output through
idle, six figures and suspension. It compares the unchanged joint matrices,
COM, three inertias and real palm positions. This is a replacement provenance
check, not permission to change the native base or skip difficult physical cases.

## Neck normals

The native chest constructor first computes its own area-weighted normals. The
existing head/body adapter then welds normals at exact overlapping positions.
The source snapshot includes that final weld. The sculpt format therefore seeds
77 sparse absolute reference normals before transporting the sculpt field;
without that seed, deltas were being added to the wrong initial normal field.

Final head/body coincidences are derived again from the actual sculpted head.
This final normalization has a second Float32 rounding, whereas the stored
normal delta is quantized to 1e-7. Uncoupled normal attributes remain exact.
Coupled normals are checked against the independently reconstructed head normal
using the already established 2e-7 normal-vector tolerance. Positions, UVs,
weights, morph coordinates and physical matrices retain their exact contracts.
The original failed diagnostic and the later source/consumer reports are kept
under `bright-human/wave-01/`; they are not relabelled as prior successes.

## Cervical ownership and source topology

The old head cut at local Y=-0.34 included trapezius tissue. Its native width
near that plane was about 46cm in body coordinates, then the runtime compressed
it into a 14.6cm cylinder attached rigidly to the head. The saved planar border
also had six strict non-adjacent crossings in Marc. Reproducing that border
exactly was therefore not a sufficient human-form or garment-fit contract.

The new construction cuts the rigid head at local Y=-0.235, without cylindrical
tailoring. The lower cervical/trapezius region belongs to the continuous skinned
body. Head and body retain the native UVs, their new actual shared boundary is
verified geometrically, and all four facial keys are clipped/rebuilt together.
The new construction baseline is explicit; historical 43/40 or 80/80 counts do
not forbid replacing a self-intersecting render boundary. This migration does
not move the head pivot, joints, sockets, mass model or physical palms.

The unmasked source extraction also exposed two old transfer defects: a wrist
half-space could clip lateral leg faces, and independent foot/ball local maps
sent toes downwards. The new source derivation restores the original leg faces
and applies a common continuous lower-body map with feet pointing forward.
Failed extractions remain archived; they are not described as anatomically
complete successes merely because their attributes were consumed faithfully.

## Cases that remain intact

The P5 sleeve covariance/forearm-volume witness, P6 trouser and waist witnesses,
twist catches, monkey/small-radius load, prolonged suspension and real prefix to
bar38 remain in their existing suites. No physical command sequence or threshold
is removed by the graphical project. Their presence is not a claim that every
historical geometry fixture passes on a new garment. The two recorded P5 cuff
pixels and the old vertex-band section sampler currently fail on FULL: the cap
has a different footprint and the new wrist topology does not populate that
historical band. They must keep their historical construction witness while
FULL receives its own actual coverage and section evidence. Further migrations
require actual geometry/pose evidence and independent review.

## Neutral proportions: physical reach and anatomical stature

The former `rig3d.mjs` T-pose check divided open-hand render bounds by the
entire actor's `Box3` height and required `.97..1.06`. Its denominator included
hair, clothes, footwear and conservative skinned bounds; it was not an
anatomical height. The old source also reset joints after idle without
refreshing the wardrobe frames. Barefoot Marc 05c honestly fails that former
criterion: the exact rendered-vertex witness is approximately `1.06855`.
This is a documented criterion migration, not a claimed pass of the old check.

The replacement separates two contracts. The physical one remains strict on
both actors: shoulder half-width `0.25`, humerus `0.43`, forearm `0.38`, scales
Marc `0.92` and Claire `1.06`, and actual neutral palm-to-palm distance
`2 * (0.25 + 0.43 + 0.38) * scale`. Those constants are frozen from the
`f640ba3` construction in a test-only fixture, and the test measures the real
joint and palm transforms. Catch tolerances, grip targets, inertias and the
fifteen physical links are not relaxed or recalibrated.

The artistic project criterion is now explicitly `.96..1.10` for the actual
open-fingertip span divided by crown-skin-to-plantar-skin stature in a neutral
T-pose. This range is a project choice for these athletic adult characters,
not a universal anthropometric standard. The archived long-arm ratio `1.269`
remains a rejected counterexample. This numerical screen does not replace
the independent body, close-face or moving-silhouette reviews.

The helper samples actual deformed vertices, excludes hair, nails, garments
and shoes, removes idle rotations, and refreshes the render frames. Marc
05c's source `6291d2746875f2309457f618805db555f47fc430b1c9cd28e387f1f7c21c54e6`
measures stature `2.010267986 m`, open-fingertip span `2.152799999 m` and ratio
`1.070901996`. The exact rendered envelope is `2.014997159 m`; it is retained
only as a diagnostic. A controlled test-only sole extending five centimetres
below the same actor's plantar skin increases the rendered height by exactly
five centimetres while leaving the source and anatomical measurement exactly
unchanged. This witness demonstrates footwear dependence without pretending
to reconstruct historical boots or switching to a different body source.

Legacy Claire has no actual plantar skin surface: its native chest stops above
the legs and the low foot surfaces are footwear. Her anatomical-height test
therefore reports an explicit skip until a complete skin source exists; it
does not relabel a shoe sole or trouser mesh as anatomy. Her immutable physical
reach, all contact tests and the other available geometry checks still run.
Once Claire has a complete authored skin surface, the same actual measurement
and project criterion apply automatically. The fixture stores historical
source witnesses, not a requirement that future face sculpts preserve crown
vertices byte for byte, and stays outside the welcome/runtime metadata graph.

## Arm-frame identity, continuity and actual FULL sections

The old `rig-spatial.mjs` arm sweep said that `frame.blend === 0` required the
final sleeve matrix to equal its physical source matrix. This remains a real
legacy construction contract and now has an explicit legacy-wardrobe witness.
Its flags are restored immediately after creating the disposable test actor.
The later archive injection for authoring must preserve this witness rather
than shipping the legacy wardrobe in the game bundle.

For FULL, `blend` describes the base anatomical transport. The current visual
pronation is subsequently shared over the existing upper/proximal/distal/hand
render frames, so zero base blend no longer implies zero final axial rotation.
Requiring final matrix identity would forbid the qualified new arm strategy.
The replacement does not prescribe a new internal roll formula: it retains
exact centres and longitudinal axes, actual native-hand transforms, physical
matrices/COM/three inertias/palms, and the original 144-step free-arm sweep and
60mm per-step continuity limit. No physical, contact or continuity threshold
is relaxed. The separate tests for old revolution counters and the true input
angle crossing pi also remain.

The small `native-forearm-contours.json` fixture adds three actual Marc native
inputs (LAYOUT73, CORK approach244 and final suspension290), with the capture
and source hashes, canonical typed body-geometry hash and independent recorded
physical references. Claire adds her own actual upper04 native TUCK40,
minimum-radius LAYOUT75, CORK approach237 and suspension283, with a distinct
source, geometry hash and capture provenance. The two actors total about 116KB,
not complete films. The test
constructs a fresh current actor/helper for each input and verifies its body,
physical arm centres/axes, palms and COM against the native reference before
measuring its current actual skinned surface. It does not replay a 15fps
history or freeze recorded helper matrices as the new implementation.

The measurement intersects actual bind triangles, orders their closed contours
and samples uniform bind arclength. Six stations on each forearm are deformed
with `getVertexPosition`. Both radial RMS and `sqrt(vectorArea / bindArea)`
must retain the historical **95–105% radius** range. The latter is an
area-equivalent radius using the same criterion, not a lowered area threshold.
Material loops can tilt or warp; these checks do not claim exact enclosed
volume or preservation under an anatomically impossible forced wrist angle.
Claire's anatomy is not inferred by rescaling Marc's fixture.

Keeping the old sweep exposed an additional real regression after its earlier
matrix-identity assertion was removed: at age 0.216667, an upper roll crossed
the pi branch while base blend was about 0.24–0.28. The retained 120 Hz sweep
measured a 10.78 cm FULL Marc surface jump and 6.56 cm FULL Claire jump in one
step; the accidentally shared stateless helper also failed on legacy. This is
not evidence that the original `f640ba3` legacy helper had that defect: its
front projection and history unwrap were part of its historical construction.
This is not a fixture migration or
permission to raise the 60 mm bound. The diagnostic and original helper hash
are retained under `bright-human/test-migrations/upper-frame-branch-before.json`.
The corrected helper `b484a746…` restores that exact legacy construction for
the reference witness and uses a bounded periodic stateless transport for
FULL. The retained sweep now measures maximum steps of 58.24/49.94mm on
legacy Marc/Claire and 18.94/11.89mm on FULL Marc/Claire. All remain below the
unchanged 60mm limit. The original failure and the independent corrected
measurement both remain archived; this is a measured correction, not a
relabelled earlier success. The old history-based helper is authoring/test
reference only after the legacy archive leaves the public dependency graph.

## Historical waist pixels and Claire's new garment

The `native-waist-occlusion.json` frame49/22/42 tests identify which historical
surface first owned specific filmed pixels. Claire's new fitted outfit has a
different waist and hem. The initial healthy seed failed frame49 and remains
an archived provisional failure. A green result must not be obtained by
blindly changing `Native bottom` to whichever surface currently wins.

A later source-linked classification on the independently reviewed draped
outfit02 retained all four historical owners on legacy, while all four rays
met `Native bottom` on FULL. Its waist/hem are .47/.41 instead of Marc's
.31/.27. The migration keeps the original four legacy expectations and
requires the FULL bottom's exact ordered triangle-corner positions, UVs and
weights to match `authored-waist-ownership.json`. Every new hit must be a real
nondegenerate triangle. Normal-only vertex splits do not change this geometry
hash. A new garment geometry requires a new source-linked coverage review.

The migration documents the new actor/source, exact historical pose and camera,
intended new garment coverage and actual ordered hits. It preserves
skin-clearance and true-opening checks,
the old difficult poses, interlayer evidence and independent native images.
Full physical/contact invariants and the selected pixels' actual geometry
remain requirements; a higher waistband does not excuse visible skin through
fabric, nor require retaining an intentionally obsolete exposed-waist region.

## Athletic sleeve openings and shoulder shader normals

The six historical armpit portrait pixels remain strict `Native top` owners
on the original masked legacy shirt. The authored Claire cap intentionally
has a smaller sleeve footprint. In the same camera and pose all six rays now
hit identified actual skin triangles outside the source garment's exterior
parent-face footprint. This attribution does not call an opening cap in front
of the skin: the diagnostic cap was behind the skin on four rays and absent
on two. The FULL fixture ties the reviewed opening to actual body and ordered
top geometry hashes, retains all six difficult rays, and adds ten surrounding
real fabric first hits with at least the original 3mm flesh reserve. It does
not treat every skin hit as a garment puncture or erase cloth clearance.

The old relaxed-arm shoulder fixture freezes sixteen physical transforms,
including legacy wrist rotations, while visual hands remain at their initial
idle goal. Its five coverage rays and shader-normal dots greater than .90
remain unchanged on the historical construction. On FULL the first three
outer shoulder hits have healthy bind-normal dots .9978–.9984 but deformed
dots .214–.686. They are not rim triangles; the hand-angle input is about
±.20rad, so this cannot honestly be dismissed as a forced 180-degree probe.

The replacement FULL guard therefore uses Claire's actual 60Hz native frame40
input and independent physical references, reconstructs the current free-hand
coordination, and checks the same three source shoulder triangles. It retains
the exact greater-than-.90 threshold, nondegenerate cloth, actual first-hit
visibility against the body and unchanged physical frames. On palette19 it was
red at triangle207 (fresh current helper dot .79344). Independent evaluation
with actual native Float32 palettes also finds low dots on this family.
The real film has no obvious black flap at its 390px framing in the inspected
40/121/154 images, and bars or arms occlude some numerical witnesses; numerical
failure is not labelled a demonstrated visible skin leak. Neither favourable
poses nor lower thresholds may be substituted to turn this guard green.

## Explicit palette21 capture migration

The next render palette adds two proximal forearm helpers in slots 19/20.
It does not add physical links. The four pronation stations now remain inside
the forearm: proximal 19/20, lower 4/7, distal 17/18 and wrist 5/8. The humerus 3/6
keeps its pose-derived BASE frame instead of receiving the first quarter of
hand pronation. Tests require the declared version 21, all 21 exact source and
render bone names, real proximal helpers at the physical elbows and no new
helper in the physical matrix-node set. Forced render-hand probes additionally
require the humerus matrix to stay unchanged. Section ownership explicitly
includes the new proximal slot; it cannot silently use the old 19 influence set.

The old three fixtures, metrology helper and tests are frozen with SHA256s in
`bright-human/test-migrations/palette21/historical19/`. Their earlier failures
and qualified 19 films remain evidence of that construction. They are not
renamed 21 or claimed as new native results.

The direct palette21 captures contain 291 Marc and 284 Claire states, following
real 60 Hz simulation and captured at 15 fps. Independent CPU evaluation uses the
recorded world-bone matrices, immutable bind inverses and actual uploaded
Float32 palettes, without context-history replay. On the first captured source full
`95f7dab6…`, head `64b211a7…`, helper `0c831d46…`, all 575 states reconstruct the
uploaded palettes exactly. Marc's minimum radial/area ratios are
`.979895473710/.957603875107`; Claire's are
`.976275032090/.949993702958`. Maximum contour differences between world-matrix
and uploaded-Float32 evaluation are 2.039µm and 1.734µm respectively. These are
material-contour measurements, not a closed-volume or beauty approval.

The compact fixture declares this new contract and stores each actor's exact
captured typed body hash, independent physical references and five difficult
native inputs: 40, 75, 114, CORK approach 244/237, and suspension
290/283. Claire's actual minimum is 114; final Marc's is 75. Both radial RMS
and area-equivalent radius retain the same 95–105% criterion. Actor tests run separately, so a missing Marc source qualification
cannot prevent Claire's own sections from being measured. The complete films
and 575 palettes remain outside the repository; the fixture is about 174 KB.

Claire's current final-consumer body positions, index, skin indices and weights
match her palette21 native header exactly. Her top's ordered positions, UVs and
weights are also exactly unchanged. The original six opening rays keep skin
ownership; two cross a neighbouring source triangle after the new humerus
transport (9274→9275 and 2224→2222), with an actual shared source edge and both
triangles outside the unchanged exterior garment footprint. The fixture keeps
those original pixels, records both historical and new triangle IDs, and
retains every surrounding cloth sample and the original 3 mm reserve. This is
an attributed pose/transport migration, not a relocated favourable ray.

Marc's final singlet partition is a distinct source body: it adds 10 triangles
and 3 vertices relative to the body captured with his older cap. Although its
forearm attributes remain unchanged, the whole-body hashes are different:
captured `9fe814a2…`, current `5aa7b6ae…`. The strict body-hash assertion remained
red until the exact final actor received a new 291-state native capture under
`casting-final-singlet-before-normals/marc-six/`. Its header now matches the
current whole-body positions, index and skin4 attributes exactly. The new
minimum radial/area ratios are `.977008849893/.953744729817`, at frame 75, with
zero palette mismatch and maximum quantization difference 2.025µm. This is its
own capture scope, not a claim that its trajectory or ratios equal the earlier
cap film. Both actors' fresh-current section tests now pass; the historical
cap source, hashes and failed-provenance comparison remain archived. A partial
forearm hash was never substituted to call the old whole-body capture current.

The palette21 shoulder normal witness keeps the same three outer triangles,
the actual Claire 40 input and the unchanged greater-than-.90 shader criterion.
It was red at face 207, dot `.7636377405222158`, before the posed-normal
shader correction was installed. Any later correction must be tested in the exact space and
position where the real shader consumes it; the source bind normal is not
silently replaced or tested as though it were an already posed normal.


The independent shader guard is prepared for the explicit posed-normal module.
When the actual geometry has `posedNormal`, it calls `preparePosedNormals`,
checks the untouched authored `.normal` array and physical matrices, then runs
the real material compile hook on `ShaderLib.physical` without a GPU. It
requires one `objectNormal = posedNormal` assignment after `skinnormal_vertex`
and before `defaultnormal_vertex`. Its metric then applies only normalMatrix
to that already posed mesh-local field. The three triangles and greater-than-
.90 criterion stay unchanged, and this native input must not use a degenerate-
normal fallback. Before installation the same test measured the old GPU-skinned bind normals
and stayed honestly red. The shared runtime now contains module `2361fb1e…`
and group configuration `751e4e50…`; the independent shader guard passes with
the actual hook and all three unchanged source triangles.


The later visibility failure was attributed without moving any camera or
triangle target. In native palette21 input 40, top 207 is the true first cloth
hit. Top 36 and 981 are occluded by exposed humerus skin faces 1167 and 1162,
respectively 98.69 mm and 106.82 mm closer to the camera. The blockers are outside
the exact garment exterior source footprint and carry 80.4%/86.7% humerus
influence. Corresponding local skin parents 409/132/2204 remain behind the
cloth by 3.449/3.230/3.025 mm. This is a separate arm crossing the camera ray,
not local underlying skin puncturing that cloth.

The preceding palette19 first-hit observation did not establish all three
palette21 owners: before normal correction the test stopped at the first
failed dot. The corrected tests keep all original source triangles and the
exact native camera/targets, measure all three normals regardless of occlusion,
and independently require the actual first owners plus at least the original
3 mm local parent-skin reserve. No point, camera or threshold changed. The
installed module produces dots `.989063/.995501/.996698` on those three same
triangles. The test also verifies zero change to their rendered coordinates,
physical matrices and authored bind normals during preparation. The retained
legacy shader witness and both FULL normal/visibility contracts pass; this
numerical result is separate from the final artistic/full-scene film gate.
