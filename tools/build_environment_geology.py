#!/usr/bin/env python3
"""Pinned CC0 cliff details, derived once for the mobile biome materials.

The photographs supply surface detail only. Authored 3D geometry supplies the
different limestone/basalt silhouettes. No source download occurs in the game.
"""
import argparse
import hashlib
import io
import json
from pathlib import Path
import urllib.request

import numpy as np
from PIL import Image, ImageEnhance, __version__ as pillow_version

ROOT = Path(__file__).resolve().parents[1]
SOURCES = {
    'airshow': {
        'asset': 'rock_06', 'gain': [1.03, 1.06, 1.13], 'saturation': .55,
        'targetLinearY': .42, 'detailContrast': .52, 'tint': [1.04, 1.015, .94],
        'detailBands': {'sigmaPx': 4.5, 'highBandGain': .28},
        'hashes': {
            'diff': '0f9f0fc0438f99cdd9e33cfadc9ba01c527f74c1085fdac425e06e6a808a7736',
            'nor_gl': 'e48374ac46351f6e3c45385074cc95bb936612ce9820bf78827b0d846de24869',
            'arm': 'd8db6a1f855a35cf1ec4928c2cc3e8710d165e5d41621aa8594a212d85c1f7d5',
        },
    },
    'regatta': {
        'asset': 'rock_3', 'gain': [.88, .91, .96], 'saturation': .32,
        'targetLinearY': .11, 'detailContrast': .75, 'tint': [.94, 1.0, 1.06],
        'hashes': {
            'diff': 'e68a81e113a4173c0e19f58bedda41b3b13adcfdeb2f8ae4808f63ec5de10225',
            'nor_gl': 'a83383a7468879605b0f2e72ffc7432b0b813f02a12c169a204409040f6ea4b3',
            'arm': '1f70aecc7751b3db721f92ab208d4f667a26bfb3da80cfc5640836114213d191',
        },
    },
}


def digest(data):
    return hashlib.sha256(data).hexdigest()


def unit_normal(rgb):
    vector = rgb / 127.5 - 1
    return vector / np.maximum(1e-8, np.linalg.norm(vector, axis=2, keepdims=True))


def periodic_lowpass(values, sigma):
    """Separable Gaussian with periodic edges, matching the tiled material."""
    radius = int(np.ceil(3*sigma))
    offsets = np.arange(-radius, radius+1)
    kernel = np.exp(-.5*(offsets/sigma)**2)
    kernel /= kernel.sum()
    result = np.asarray(values, dtype=np.float64)
    for axis in (0, 1):
        result = sum(weight*np.roll(result, int(offset), axis=axis)
                     for offset, weight in zip(offsets, kernel))
    return result


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--source-dir', type=Path, default=ROOT.parent/'trapeze-art-sources'/'geology')
    parser.add_argument('--fetch', action='store_true')
    args = parser.parse_args()
    args.source_dir.mkdir(parents=True, exist_ok=True)
    target = ROOT/'game3d/public/textures/geology'
    target.mkdir(parents=True, exist_ok=True)
    provenance = {
        'version': 1, 'license': 'CC0-1.0', 'licenseUrl': 'https://polyhaven.com/license',
        'generator': 'tools/build_environment_geology.py',
        'generatorSHA256': digest(Path(__file__).read_bytes()),
        'pillowVersion': pillow_version, 'numpyVersion': np.__version__,
        'note': 'Photographed cliff/seaside detail, artistically adapted to authored limestone/basalt. These textures are not scans of the full environments.',
        'environments': {},
    }
    runtime = {}
    for identity, settings in SOURCES.items():
        asset = settings['asset']
        inputs, source_images = {}, {}
        for channel, expected in settings['hashes'].items():
            name = f'{asset}_{channel}_1k.jpg'
            source = args.source_dir/name
            url = f'https://dl.polyhaven.org/file/ph-assets/Textures/jpg/1k/{asset}/{name}'
            if not source.exists():
                if not args.fetch:
                    raise FileNotFoundError(f'{source}: use --fetch once to acquire the pinned source')
                with urllib.request.urlopen(url, timeout=30) as response:
                    source.write_bytes(response.read())
            raw = source.read_bytes()
            if digest(raw) != expected:
                raise ValueError(f'Source hash mismatch: {name}')
            image = Image.open(io.BytesIO(raw)).convert('RGB')
            if image.size != (1024, 1024):
                raise ValueError(f'Unexpected source dimensions: {name}')
            inputs[channel] = {'file': name, 'url': url, 'sha256': expected, 'bytes': len(raw)}
            source_images[channel] = image.resize((512, 512), Image.Resampling.LANCZOS)

        diffuse = ImageEnhance.Color(source_images['diff']).enhance(settings['saturation'])
        encoded = np.asarray(diffuse, dtype=np.float64)/255
        linear = np.where(encoded <= .04045, encoded/12.92, ((encoded+.055)/1.055)**2.4)
        linear = np.clip(linear*np.asarray(settings['gain']), 0, 1)
        # Author low-frequency material value; preserve bounded pigment variation.
        # This changes albedo only, not the normal/ORM data or lighting exposure.
        weights = np.array([.2126, .7152, .0722])
        luminance = linear @ weights
        median = max(float(np.median(luminance)), 1e-6)
        log_detail = np.log(np.maximum(luminance, 1e-6)/median)
        detail = np.exp(settings['detailContrast'] * log_detail)
        chroma = np.clip(linear/np.maximum(luminance[:,:,None], 1e-6), .75, 1.25)
        tint = np.asarray(settings['tint']); tint = tint/(tint @ weights)
        linear = settings['targetLinearY']*detail[:,:,None]*chroma*tint
        bands = settings.get('detailBands')
        if bands:
            reference_median = float(np.median(linear @ weights))
            low = periodic_lowpass(log_detail, bands['sigmaPx'])
            calm = low + bands['highBandGain']*(log_detail-low)
            detail = np.exp(settings['detailContrast']*calm)
            linear = settings['targetLinearY']*detail[:,:,None]*chroma*tint
            linear *= reference_median/max(float(np.median(linear @ weights)), 1e-8)
        linear = np.clip(linear, 0, .86)
        encoded = np.where(linear <= .0031308, linear*12.92, 1.055*linear**(1/2.4)-.055)
        diffuse = Image.fromarray(np.rint(encoded*255).astype(np.uint8))

        normals = unit_normal(np.asarray(source_images['nor_gl'], dtype=np.float64))
        normal_image = Image.fromarray(np.rint((normals+1)*127.5).clip(0,255).astype(np.uint8))
        orm = np.asarray(source_images['arm']).copy()
        orm[:,:,2] = 0  # exposed geological stone is non-metallic; remove JPEG colour leakage
        images = {'albedo': diffuse, 'normal': normal_image, 'orm': Image.fromarray(orm)}
        files, normal_error = {}, None
        for role, image in images.items():
            buffer = io.BytesIO()
            # WebP's lossy chroma subsampling damages tangent-space normals,
            # even at quality98. Preserve both data maps losslessly.
            image.save(buffer, format='WEBP', quality=90, method=6,
                       lossless=role in ('normal', 'orm'))
            data = buffer.getvalue()
            name = f'{identity}-{role}-{digest(data)[:12]}.webp'
            (target/name).write_bytes(data)
            files[role] = {'url': f'./textures/geology/{name}', 'bytes': len(data),
                           'sha256': digest(data), 'width': 512, 'height': 512,
                           'colorSpace': 'srgb' if role=='albedo' else 'linear-data'}
            if role == 'normal':
                decoded = np.asarray(Image.open(io.BytesIO(data)).convert('RGB'), dtype=np.float64)
                angle = np.degrees(np.arccos(np.clip((normals*unit_normal(decoded)).sum(axis=2),-1,1)))
                normal_error = {'meanDegrees': float(angle.mean()), 'p95Degrees': float(np.percentile(angle,95)), 'maxDegrees': float(angle.max())}
                if normal_error['p95Degrees'] > 3:
                    raise ValueError(f'Normal compression changes the surface too much: {identity}: {normal_error}')
        provenance['environments'][identity] = {
            'sourceAsset': asset, 'assetUrl': f'https://polyhaven.com/a/{asset}',
            'author': 'Rob Tuytel', 'license': 'CC0-1.0', 'sources': inputs,
            'processing': {'runtimeSize': 512, 'saturation': settings['saturation'],
                           'linearRGBGain': settings['gain'], 'targetLinearY': settings['targetLinearY'],
                           'detailContrast': settings['detailContrast'], 'tint': settings['tint'], 'normal': 'GL +Y, renormalized after resize, lossless WebP',
                           'orm': 'AO red / roughness green / metallic blue forced to zero, lossless'},
            **({'frequencySeparation': {
                'edgeMode': 'periodic', 'gaussianSigmaPx': settings['detailBands']['sigmaPx'],
                'highBandGain': settings['detailBands']['highBandGain'],
                'preserve': 'existing pre-encode linear luminance median, source chroma and broad bands',
                'scope': 'albedo only; normal/ORM, normalScale and lighting unchanged',
            }} if settings.get('detailBands') else {}),
            'normalCompression': normal_error, 'files': files,
        }
        runtime[identity] = {role: item['url'] for role,item in files.items()}
        runtime[identity]['normalScale'] = .32 if identity=='airshow' else .38
        print(identity, sum(item['bytes'] for item in files.values()), normal_error)
    (target/'provenance.json').write_text(json.dumps(provenance,indent=2)+'\n')
    (ROOT/'game3d/src/environment-geology.json').write_text(json.dumps(runtime,indent=2)+'\n')
    used = {Path(item['url']).name for value in provenance['environments'].values() for item in value['files'].values()}
    for previous in target.glob('*.webp'):
        if previous.name not in used:
            previous.unlink()


if __name__ == '__main__':
    main()
