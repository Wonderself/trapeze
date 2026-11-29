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
