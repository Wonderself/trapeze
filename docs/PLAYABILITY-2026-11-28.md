# Intuitive jumps and detailed adult characters

The player reported frequent falls and an artificial-looking cast. The previous
checks proved contact continuity, but a bot that always releases on the internal
ready signal did not establish that an ordinary person's input would work.

## Input and pacing

JUMP is now a tap, with automatic swing maintenance and a persistent request.
Releasing the finger no longer releases the trapeze. A visible queued state
responds immediately, then the game chooses an attainable departure. Requests
made in flight queue the next jump rather than causing an accidental figure.
Pause, menu and controller-loss transitions cancel pending requests safely.

Transfers are closer and a short attachment/load phase preserves the reading
of absorption, traction and takeoff. A bounded launch impulse has its complete
reaction on the bar, including the athlete's lever arm. Flight COM remains
ballistic; actual articulated palms still determine contact, without position
attraction or a snap to the receiver.

SALTO is an explicit button available during the useful part of flight, also
mapped to F. It drives a bounded, continuous angular maneuver with tuck and
extension. This is deliberate game assistance, not a claim that a person can
create angular momentum in free flight. It does not change the COM trajectory.
A late unavailable request cannot jeopardize the catch or leak into JUMP.

## Character and camera

Native CC0 anatomical skin maps and hair cards replace the uniform skin and
procedural helmet. Eyelids, iris, cornea, brows and real hair UVs provide detail
on the actual playable models. Six local maps are ready before portraits are
photographed. [Sources, checksums and regeneration](HUMAN-ASSETS.md).

Contemporary navy/coral performance clothing replaces the cape and rigid skirt.
The shoulder, collar and waist transitions, fitted zipper, shorts and shoes are
reviewed as complete silhouettes as well as close-ups. Bone lengths and the
adult arm-span ratio are retained; physical contact does not depend on costume.

The camera fits the articulated character and the immediate receiver. It no
longer includes a second future bar in the flight envelope. A three-quarter
view and a standing-height distance limit make movement more legible on a phone
without zooming into a compact tuck. The next receiver enters after contact.
The sky/reflection projection covers that wider view, with a procedural edge
blend rather than stretching a single image column across the screen.

## Acceptance

The independent baseline found a viable release in only 5.83% of sampled times
in the first four seconds, with a first window of about 233 ms and a long wait
after missing it. This explains why the earlier ideal-timing traversal passed
while the player kept falling.

The first native-input prototype benchmark pressed at predetermined delays,
never at planner-selected instants: 60/60 requests completed real catches with
no safety-net rescue or life loss. Median request-to-takeoff was .733 s for
Marc and .15 s for Claire; p90 was 2.35 s and 2.05 s respectively. SALTO requests
at 12% and 45% of flight completed a measured body rotation of about 6.40 rad;
at 88% the request was safely unavailable.

The release gates repeat native inputs against the exact built artifact,
including JUMP in flight, early/mid/late SALTO, both characters, responsive
layouts, the complete 47-transfer engine traversal, and offline migration with
exact face/hair image hashes. Visual approval also requires real phone portrait
and landscape sequences with final assets. Controlled-clock browser recordings
are animation evidence, not a hardware-FPS benchmark.
