#!/usr/bin/env python3
"""CPU review of explicitly bound ROOT_VALIDATED rectangles; no inferred mask.

Reads only the approved frames/crops and may link an existing full-frame
review. Writes paired colour/linear-Y grayscale previews and descriptive ROI
statistics. It never opens a renderer or grants an artistic verdict.
"""
from pathlib import Path
import argparse
import csv
import hashlib
import json
import math
import re
import numpy as np
from PIL import Image, ImageDraw
import world_ab_image_review as base

sha = lambda data: hashlib.sha256(data).hexdigest()


def hue_metrics(image):
    rgb = np.asarray(image, dtype=np.float64) / 255
    maximum, minimum = rgb.max(2), rgb.min(2)
    delta = maximum - minimum
    saturation = delta / np.maximum(maximum, 1e-12)
    valid = (saturation > .10) & (maximum > .05)
    hue = np.zeros(maximum.shape, dtype=np.float64)
    safe = np.maximum(delta, 1e-12)
    r = maximum == rgb[:, :, 0]
    g = (maximum == rgb[:, :, 1]) & ~r
    b = ~r & ~g
    hue[r] = ((rgb[:, :, 1] - rgb[:, :, 2]) / safe)[r] % 6
    hue[g] = ((rgb[:, :, 2] - rgb[:, :, 0]) / safe + 2)[g]
    hue[b] = ((rgb[:, :, 0] - rgb[:, :, 1]) / safe + 4)[b]
    degrees = (hue / 6 * 360) % 360
    mean = None
    if valid.any():
        weights = saturation[valid]
        vector = np.sum(np.exp(1j * np.deg2rad(degrees[valid])) * weights)
        if abs(vector) > 1e-12:
            mean = float(np.rad2deg(np.angle(vector)) % 360)
    return {'encodedHSVDefinedHuePixelPercent': float(100 * valid.mean()),
            'encodedHSVHueHistogram24': np.histogram(degrees[valid], bins=np.linspace(0, 360, 25))[0].tolist(),
            'encodedHSVHueCircularMeanDegrees': mean,
            'definition': 'Encoded sRGB HSV, hue defined only at saturation>0.10 and value>0.05; circular mean weighted by saturation. Descriptive colour data, no target skin hue or beauty threshold.'}


def local_detail_metrics(image):
    y = base.luminance(image)
    kernel = np.array([1, 4, 6, 4, 1], dtype=np.float64) / 16
    padded = np.pad(y, ((0, 0), (2, 2)), mode='reflect')
    horizontal = sum(weight * padded[:, i:i + y.shape[1]] for i, weight in enumerate(kernel))
    padded = np.pad(horizontal, ((2, 2), (0, 0)), mode='reflect')
    lowpass = sum(weight * padded[i:i + y.shape[0], :] for i, weight in enumerate(kernel))
    highpass = float(np.sqrt(np.mean((y - lowpass) ** 2)))
    return {'linearYHighpassRMSRadius2NativePixels': highpass,
            'linearYHighpassRMSRadius2DividedByMean': highpass / max(float(y.mean()), 1e-12),
            'localDetailDefinition': 'Linear display Y minus separable [1,4,6,4,1]/16 lowpass, reflected border, radius2 actual PNG pixels. Fixed-camera/image-scale descriptive texture detail; not a beauty/realism metric and not isolated normal-map strength.'}


def preview_sheet(rows, path):
    # 24 cases split by preset => 12 rows each. Actual native crops are also
    # saved separately. Nearest enlargement never invents source detail.
    width, row_h, margin = 1520, 190, 10
    result = Image.new('RGB', (width, len(rows) * row_h + margin), '#22252a')
    draw = ImageDraw.Draw(result)
    for number, row in enumerate(rows):
        top = number * row_h + margin
        draw.text((margin, top), row['caseId'] + ' / ' + row['phase'] + ' / ' + row['view'] + ' — ROOT-approved interior samples only', fill='white', font=base.font(15))
        for side, image in enumerate(row['images']):
            thumb = image.copy();thumb.thumbnail((120, 140), Image.Resampling.LANCZOS)
            left = margin + side * 130
            draw.text((left, top + 22), ['Reference', 'Candidate'][side], fill='#d3d4d6', font=base.font(12))
            result.paste(thumb, (left, top + 40))
        left = 280
        for region in row['regions']:
            draw.text((left, top + 22), region['id'] + ' / ' + region['role'], fill='white', font=base.font(12))
            labels = ['Ref colour', 'New colour', 'Ref Y-gray', 'New Y-gray']
            crops = region['crops'] + [base.grayscale(x) for x in region['crops']]
            for i, (label, crop) in enumerate(zip(labels, crops)):
                x = left + i * 98
                draw.text((x, top + 43), label, fill='#bfc3c8', font=base.font(10))
                # Limit to96×110, preserving aspect; source cheeks enlarge
                # nearest, wide shirt swatches reduce with Lanczos.
                scale = min(96 / crop.width, 110 / crop.height)
                size = (max(1, round(crop.width * scale)), max(1, round(crop.height * scale)))
                thumb = crop.resize(size, Image.Resampling.NEAREST if scale > 1 else Image.Resampling.LANCZOS)
                result.paste(thumb, (x, top + 61))
            left += 402
    result.save(path)


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--roi', type=Path, required=True)
    parser.add_argument('--out', type=Path, required=True)
    parser.add_argument('--full-review', type=Path)
    args = parser.parse_args(argv)
    if args.out.exists():
        raise ValueError('Use a fresh output directory')
    raw = args.roi.read_bytes();approved = json.loads(raw)
    if approved.get('schema') != 1 or approved.get('status') != 'ROOT_VALIDATED' or approved.get('validatedBy') != 'root':
        raise ValueError('Explicit ROOT_VALIDATED bound coordinate file required')
    binding = approved['binding']
    reports = {}
    for side, key in [('reference', 'referenceReport'), ('candidate', 'candidateReport')]:
        item = binding[key];data = Path(item['path']).read_bytes()
        if sha(data) != item['sha256']:
            raise ValueError('Bound input report changed')
        reports[side] = json.loads(data)
    if reports['candidate']['status'] != 'CONTROLS_MATCHED' or reports['candidate'].get('failures'):
        raise ValueError('Candidate comparison is not complete')
    if reports['reference'].get('schema') != 2 or reports['candidate'].get('schema') != 2:
        raise ValueError('Explicit schema2 capture pair required')
    if reports['reference'].get('toolchain') != reports['candidate'].get('toolchain') or reports['reference'].get('actorSourceAudit') != reports['candidate'].get('actorSourceAudit'):
        raise ValueError('Capture pin or actor declaration differs')
    actual_reference = Path(reports['candidate']['reference'])
    if sha(actual_reference.read_bytes()) != binding['referenceReport']['sha256']:
        raise ValueError('Bound candidate did not compare against the exact reference')
    if args.full_review:
        full = json.loads(args.full_review.read_text())
        if full['referenceReportSHA256'] != binding['referenceReport']['sha256'] or full['candidateReportSHA256'] != binding['candidateReport']['sha256']:
            raise ValueError('Full-frame review refers to another comparison')
    reference = base.frames(reports['reference']);candidate = base.frames(reports['candidate'])
    pairs = {}
    for row in approved['frames']:
        key = (row['caseId'], row['phase'], row['view'])
        if key not in reference or key not in candidate:
            raise ValueError('Bound selected frame missing')
        if candidate[key].get('status') != 'CONTROLS_WITNESSED' or not candidate[key].get('comparison', {}).get('comparable'):
            raise ValueError('Selected frame lacks actual native controls witness')
        if base.canonical(reference[key]['snapshot']['controls']) != base.canonical(candidate[key]['snapshot']['controls']):
            raise ValueError('Selected camera/pose/clock/actor control changed')
        for captured in [reference[key], candidate[key]]:
            if captured['snapshot']['controls']['pipeline']['outputColorSpace'] != 'srgb':
                raise ValueError('sRGB output witness required')
        pairs[key] = {'referenceSHA256': reference[key]['imageSHA256'], 'candidateSHA256': candidate[key]['imageSHA256'], 'size': row['size']}
    selected, status = base.roi_rows(approved, pairs)
    if status != 'ROOT_VALIDATED_EXACT_PAIRS_ONLY':
        raise ValueError('ROI validation was not retained')
    args.out.mkdir(parents=True)
    report = {'schema': 1, 'status': 'DESCRIPTIVE_ROOT_ROI_MEASUREMENTS_NO_ART_VERDICT',
              'scriptSHA256': sha(Path(__file__).read_bytes()), 'pixelMetricToolSHA256': sha(Path(base.__file__).read_bytes()),
              'boundROIFile': {'path': str(args.roi), 'sha256': sha(raw)}, 'binding': binding,
              'fullFrameReview': str(args.full_review) if args.full_review else None,
              'scope': binding['scope'], 'frames': [], 'contacts': [],
              'artReview': 'PENDING ROOT VISUAL JUDGMENT', 'hardwarePerformance': 'NOT MEASURED'}
    previews, table = {}, []
    for key, row in selected.items():
        old, _ = base.load_png(reference[key], Path(binding['referenceReport']['path']))
        new, _ = base.load_png(candidate[key], Path(binding['candidateReport']['path']))
        if list(old.size) != row['size'] or new.size != old.size:
            raise ValueError('Actual ROI pair dimensions differ')
        overlays = [old.copy(), new.copy()]
        details = []
        measured = {'caseId': key[0], 'phase': key[1], 'view': key[2], 'size': row['size'], 'referenceSHA256': row['referenceSHA256'], 'candidateSHA256': row['candidateSHA256'], 'regions': []}
        for region in row['regions']:
            crops = [image.crop(region['box']) for image in [old, new]]
            values = [dict(base.metrics(crop), **hue_metrics(crop), **local_detail_metrics(crop)) for crop in crops]
            measured['regions'].append({**region, 'reference': values[0], 'candidate': values[1]})
            details.append({**region, 'crops': crops})
            stem = re.sub(r'[^A-Za-z0-9_.-]', '_', '--'.join(key) + '--' + region['id'])
            for side, crop, value in zip(['reference', 'candidate'], crops, values):
                crop.save(args.out / (stem + '--' + side + '--colour.png'))
                base.grayscale(crop).save(args.out / (stem + '--' + side + '--gray.png'))
                table.append({'caseId': key[0], 'phase': key[1], 'view': key[2], 'roi': region['id'], 'role': region['role'], 'side': side, 'Ymean': value['linearYMean'], 'Yp50': value['linearYPercentiles']['50'], 'darkBelowY003Pct': value['darkPercentBelowLinearY']['0.03'], 'R255Pct': value['encodedEndpointPercent']['R']['at255'], 'G255Pct': value['encodedEndpointPercent']['G']['at255'], 'B255Pct': value['encodedEndpointPercent']['B']['at255'], 'saturationP50': value['encodedSaturationPercentiles']['50'], 'saturationP95': value['encodedSaturationPercentiles']['95'], 'hueCircularMeanDeg': value['encodedHSVHueCircularMeanDegrees'], 'hueDefinedPixelPct': value['encodedHSVDefinedHuePixelPercent']})
            x0, y0, x1, y1 = region['box']
            for image in overlays:
                draw = ImageDraw.Draw(image);draw.rectangle((x0, y0, x1 - 1, y1 - 1), outline='#ff36d1', width=3);draw.text((x0, y0), region['id'], fill='#ff36d1', font=base.font(14))
        stem = re.sub(r'[^A-Za-z0-9_.-]', '_', '--'.join(key))
        for side, image in zip(['reference', 'candidate'], overlays):
            image.save(args.out / (stem + '--root-roi-overlay-' + side + '.png'))
        preset = key[0].split('--')[-1]
        previews.setdefault((key[1], key[2], preset), []).append({'caseId': key[0], 'phase': key[1], 'view': key[2], 'images': overlays, 'regions': details})
        report['frames'].append(measured)
    for (phase, view, preset), rows in previews.items():
        filename = phase + '-' + view + '-' + preset + '-root-roi-paired.png';preview_sheet(rows, args.out / filename);report['contacts'].append(filename)
    report['coverage'] = {'candidateCases': len(reports['candidate']['cases']), 'measuredFrames': len(report['frames']), 'measuredRegions': sum(len(row['regions']) for row in report['frames']), 'phases': sorted({row['phase'] for row in report['frames']}), 'views': sorted({row['view'] for row in report['frames']}), 'roles': sorted({region['role'] for row in report['frames'] for region in row['regions']}), 'globalSkinMask': False, 'allPhaseSemanticCoverage': False}
    (args.out / 'root-roi-review.json').write_text(json.dumps(report, indent=2) + '\n')
    (args.out / 'world_ab_roi_review.py').write_bytes(Path(__file__).read_bytes())
    with (args.out / 'root-roi-metrics.csv').open('w', newline='') as stream:
        writer = csv.DictWriter(stream, fieldnames=table[0].keys());writer.writeheader();writer.writerows(table)
    if sha(args.roi.read_bytes()) != sha(raw):
        raise ValueError('Approved coordinate file changed during reading')
    for key in ['referenceReport', 'candidateReport']:
        if sha(Path(binding[key]['path']).read_bytes()) != binding[key]['sha256']:
            raise ValueError('Bound capture report changed during reading')
    print(json.dumps({'report': str(args.out / 'root-roi-review.json'), 'coverage': report['coverage'], 'contacts': report['contacts'], 'artReview': report['artReview']}, indent=2))
    return report


if __name__ == '__main__':
    main()
