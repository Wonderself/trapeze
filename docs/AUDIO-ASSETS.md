# Movement Foley

The six samples in `game3d/public/audio/foley/` are original Kenney audio assets
from the official **RPG Audio** and **Impact Sounds** packs. Both pack pages
and their included `License.txt` explicitly grant **Creative Commons Zero
(CC0 1.0)**. No account, payment or attribution is required; credit is retained
here and in the shipped license file.

- RPG Audio: <https://kenney.nl/assets/rpg-audio>
- Impact Sounds: <https://kenney.nl/assets/impact-sounds>
- CC0: <https://creativecommons.org/publicdomain/zero/1.0/>
- Author: Kenney Vleugels / Kenney, <https://kenney.nl/>
- Retrieved: 2026-11-29, directly from Kenney's free download endpoint.

Archive SHA-256:

| Pack | SHA-256 |
| --- | --- |
| RPG Audio | `6dbeaf8544da958d8f2adcb4a4a4b76c1ade34a05f8ab9edccd327da7375f38b` |
| Impact Sounds | `029d734af1582474edf3a694d1b0cebc97c1c152f2f39fa34d4c2bafc5de77f8` |

`FOLEY-ASSETS.json` records each original filename, original and final hash,
duration and transformation. Only six selected clips ship, totalling 111,842
bytes. Mono PCM16 at 22,050 Hz keeps Safari compatibility and avoids a decoder
dependency. Peak level is normalized to −6 dBFS; duration is unchanged.

`tools/prepare_foley.py --sources /tmp/trapeze-foley --download` reproduces the
files with Python and ffmpeg. It rejects a changed upstream archive hash for
manual review. Reproduction does not run during a build or installation.

The rope clips underscore load changes; cloth and belt handling accompany a
real release; leather, soft impact and a quiet wood tick accompany a real
catch. All are filtered and mixed quietly with the local pressure/wind
synthesis. Selection uses no random gameplay event. Files load and decode
after a real user gesture, with a bounded pool of 12 one-shot voices. PLAY
does not wait for them, and an immediate synthesized fallback remains when
fetching or decoding fails. Master mute and pause cover both layers. These
files are part of the root worker's offline precache.

## Local crowd recordings

Three separate CC0 crowd cues live in `game3d/public/audio/crowd/`. They are
first-party public high-quality MP3 previews obtained directly from Freesound's
CDN, trimmed for this game. No account, paid service or external runtime request
is used. Their author pages explicitly grant CC0 1.0:

| Cue | Author and primary source | Shipped duration | Bytes |
| --- | --- | ---: | ---: |
| Quiet outdoor audience | [KikeVilaplana — medium outdoor crowd](https://freesound.org/people/KikeVilaplana/sounds/566891/) | 7.65 s loop | 61,900 |
| Clapping, cheers and whoops | [SoundsExciting — Crowd Cheering](https://freesound.org/people/SoundsExciting/sounds/365132/) | 2.70 s | 22,403 |
| Audience boo | [NeoSpica — Booing Crowd](https://freesound.org/people/NeoSpica/sounds/504621/) | 2.25 s | 18,851 |

NeoSpica describes the source as a mix of CC0 sounds. All three pages link
<https://creativecommons.org/publicdomain/zero/1.0/> and permit copying,
modifying and distributing, including commercially. Credit is retained here
although attribution is not required. `CROWD-ASSETS.json` records direct preview
URLs, pinned source and final SHA-256 hashes, cut points, filters and encodings.
The three files total **103,154 bytes**. They are mono MP3 at 22,050 Hz/64 kbit/s;
the ambience has a 350 ms wrap crossfade, and reactions have short attack/release
fades. These are sourced human crowd recordings/mixes, not generated beeps.

`python tools/prepare_crowd.py --sources /tmp/trapeze-crowd-source --download`
reproduces the local files with ffmpeg and NumPy, rejecting a changed upstream
preview hash. This command is an offline authoring step, never a build or
installation requirement.

The crowd layer loads and decodes after the same real user gesture as the six
Foley clips. It does not change the Foley `expected: 6` contract or delay Play.
`crowdReact('catch'|'show'|'fall', intensity, eventId)` is called at actual
events; stable event IDs deduplicate repeated notifications. Three crowd voices
are allowed, including the quiet ambience. Reactions briefly duck the music.
Pause, menu and mute stop every crowd source; a completed show may keep its
short applause tail on the result screen, and returning to the menu stops it.

If a reaction fails to decode, a bounded original synthesized clap/rounded
vocal buffer substitutes for that event. This is explicitly a synthetic
fallback, counted as `audioState().crowd.fallbackPlayed`; it is not represented
as a decoded recording. Failed ambience remains silent. No fallback initiates
playback while the game is muted, paused or in the menu.
