#!/usr/bin/env python3
"""Reproduce the six local Kenney CC0 Foley clips (requires ffmpeg)."""
import argparse
import array
import hashlib
import io
import json
from pathlib import Path
import subprocess
import urllib.request
import wave
import zipfile

ROOT = Path(__file__).resolve().parents[1]
PACKS = {
    "rpg": ("rpg-audio", "6dbeaf8544da958d8f2adcb4a4a4b76c1ade34a05f8ab9edccd327da7375f38b"),
    "impact": ("impact-sounds", "029d734af1582474edf3a694d1b0cebc97c1c152f2f39fa34d4c2bafc5de77f8"),
}
CLIPS = [
    ("rpg", "creak1", "rope-tension-a"),
    ("rpg", "creak2", "rope-tension-b"),
    ("rpg", "cloth4", "cloth-release"),
    ("rpg", "beltHandle1", "grip-leather"),
    ("impact", "impactSoft_medium_000", "body-catch"),
    ("impact", "impactWood_light_000", "bar-tick"),
]


def sha(data):
    return hashlib.sha256(data).hexdigest()


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--sources", type=Path, required=True)
    parser.add_argument("--download", action="store_true")
    args = parser.parse_args()
    args.sources.mkdir(parents=True, exist_ok=True)
    out = ROOT / "game3d/public/audio/foley"
    out.mkdir(parents=True, exist_ok=True)
    archives = {}
    for pack, (slug, expected) in PACKS.items():
        local = args.sources / f"{pack}.zip"
        if args.download:
            identifier = f"assets/{slug}".encode().hex()
            request = urllib.request.Request(f"https://kenney.nl/download-link/{identifier}", headers={"Referer": f"https://kenney.nl/assets/{slug}"})
            link = json.loads(urllib.request.urlopen(request, timeout=30).read())["url"]
            data = urllib.request.urlopen(link, timeout=45).read()
            if sha(data) != expected:
                raise ValueError(f"{slug}: upstream archive changed; review before accepting")
            local.write_bytes(data)
        data = local.read_bytes()
        if sha(data) != expected:
            raise ValueError(f"{slug}: source archive SHA-256 mismatch")
        archives[pack] = zipfile.ZipFile(io.BytesIO(data))
    manifest = []
    for pack, name, destination in CLIPS:
        original = archives[pack].read(f"Audio/{name}.ogg")
        pcm = subprocess.check_output(["ffmpeg", "-v", "error", "-i", "pipe:0", "-ar", "22050", "-ac", "1", "-f", "s16le", "pipe:1"], input=original)
        values = array.array("h"); values.frombytes(pcm)
        gain = 16422 / max(1, max(abs(v) for v in values))
        normalized = array.array("h", (round(v * gain) for v in values))
        path = out / f"{destination}.wav"
        with wave.open(str(path), "wb") as output:
            output.setnchannels(1); output.setsampwidth(2); output.setframerate(22050); output.writeframes(normalized.tobytes())
        manifest.append({"file": f"audio/foley/{path.name}", "sourcePack": pack, "sourceFile": f"Audio/{name}.ogg", "sourceSha256": sha(original), "sha256": sha(path.read_bytes()), "duration": len(values) / 22050, "bytes": path.stat().st_size, "transform": "ffmpeg decode to mono PCM16 22050Hz; peak normalized to -6dBFS; no duration change"})
    (ROOT / "docs/FOLEY-ASSETS.json").write_text(json.dumps(manifest, indent=2) + "\n")
    print(f"Prepared {len(manifest)} clips, {sum(x['bytes'] for x in manifest)} bytes")


if __name__ == "__main__":
    main()
