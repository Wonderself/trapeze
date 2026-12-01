# Azure12 same-hero bust portraits

`capture_native_menu_portraits_09.mjs` is an external, camera-only fork of the exact Festival11 capture08 source pinned in `preparation-receipt.json`. Preparation opens no browser. Root owns all native/GPU execution.

```sh
node /workspace/trapeze-evidence/azure-12/portraits/authoring/capture_native_menu_portraits_09.mjs \
  /workspace/trapeze/_site /workspace/trapeze-evidence/azure-12/portraits/capture-art01 \
  --repo=/workspace/trapeze --art-root=art/characters/azure-12/menu \
  --span=.95 --focus-y=-.08 --yaw-deg=16 \
  --run --gpu-exclusive --authoring-allow-stale-menu-portraits
```

Build AFTER the wardrobe/model identity sources are frozen. The producer verifies build fingerprint, both actual hero identities, complete current scene/light closure, real Toon draw/gradient binding and inactive R8, one actual ready hero and existing renderer/context. It never modifies the geometry, animation, costume, light, exposure, materials, or actual image pixels after render except original lossily encoded/resized WebP variants. Image composition changes only the existing game camera in the paused authoring context.

The .95 span and -.08 face-local focus move the source from a tight face crop to face/hair/shoulders/upper chest;16degrees gives a modest three-quarter view. Span may range .75–1.25, focus -.35–.12, yaw0–35. Do not interpret these numerical bounds as visual approval. Use a fresh capture output for each attempt; rejected pixels and provenance stay distinct. `--yaw-deg=8` is available if Root judges a friendlier near-frontal angle clearer at actual menu size.

For the existing tiny menu card, `object-fit:contain;object-position:50%50%` preserves the full bust. The current cover/30% policy crops27–31% of source height and discards costume detail. With contain, the source is about83×104 on390px phone or72×90 on320px phone. CPU estimate at defaults gives head/hair around53px high on390px; the lower third is actual costume. Root must inspect both640 PNGs and actual cards at320/390 plus landscape before accepting.

Outputs are four320/640 WebPs, two full640×800 PNGs, current full v3 provenance, tiny runtime projection, copied exact old provenance, actual native material/runtime reports and a promotion map. No canonical writes occur. After ART GO, Root promotes the listed ten files byte-exactly; historical PNG and previous-provenance paths contain their SHA prefixes. Also preserve this exact producer under `art/characters/azure-12/menu/authoring/` without changing its bytes so recorded producerSHA remains valid.

No projection schema change is required: native v3 allows camera/framing policies, requires the same Marina scene, exact source closure, both distinct model IDs and actual640×800 sources. F11 style is part of each identity source table, therefore all13 current scene files remain mandatory. A CSS-only menu contain change is outside that scene/model source closure and does not require changing captured model or scene source hashes. Promoting images/metadata changes final build ID, so capture build and image-containing release build must remain honestly distinct.
