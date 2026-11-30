#!/usr/bin/env python3
"""CPU-only colour/grayscale contacts and documented ROI measurements.

Consumes comparable schema2 A/B reports; never starts a renderer. Semantic
regions are measured only from an explicit ROOT_VALIDATED per-image-pair file.
No inferred masks, beauty score, artistic PASS, HDR clipping or FPS claim.
"""
from pathlib import Path
import argparse
import csv
import hashlib
import json
import math
import re

import numpy as np
from PIL import Image, ImageDraw, ImageFont, __version__ as pillow_version


ROLES = {'sky', 'decor', 'hero', 'skin', 'lips', 'shirt', 'material', 'silhouette'}
sha = lambda data: hashlib.sha256(data).hexdigest()


def decode_srgb(value):
    value = np.asarray(value, dtype=np.float64)
    return np.where(value <= .04045, value / 12.92, ((value + .055) / 1.055) ** 2.4)


def encode_srgb(value):
    value = np.clip(np.asarray(value, dtype=np.float64), 0, 1)
    return np.where(value <= .0031308, value * 12.92, 1.055 * value ** (1 / 2.4) - .055)


def luminance(image):
    return decode_srgb(np.asarray(image, dtype=np.float64) / 255) @ [.2126, .7152, .0722]


def grayscale(image):
    gray = np.rint(encode_srgb(luminance(image)) * 255).astype(np.uint8)
    return Image.fromarray(np.repeat(gray[:, :, None], 3, axis=2))


def metrics(image):
    rgb = np.asarray(image, dtype=np.float64) / 255
    linear = decode_srgb(rgb)
    y = linear @ [.2126, .7152, .0722]
    maximum, minimum = rgb.max(2), rgb.min(2)
    saturation = (maximum - minimum) / np.maximum(maximum, 1e-12)
    return {
        'pixels': int(y.size),
        'linearYMean': float(y.mean()),
        'linearYPercentiles': {str(p): float(np.percentile(y, p)) for p in [1, 5, 10, 50, 90, 95, 99]},
        'linearYStd': float(y.std()),
        'darkPercentBelowLinearY': {str(t): float(100 * np.mean(y < t)) for t in [.01, .03, .05]},
        'encodedEndpointPercent': {
            channel: {'at0': float(100 * np.mean(rgb[:, :, i] == 0)),
                      'at255': float(100 * np.mean(rgb[:, :, i] == 1)),
                      'atOrAbove253': float(100 * np.mean(rgb[:, :, i] >= 253 / 255))}
            for i, channel in enumerate(['R', 'G', 'B'])
        },
        'encodedRGBMean': rgb.mean((0, 1)).tolist(),
        'linearRGBMean': linear.mean((0, 1)).tolist(),
        'encodedSaturationPercentiles': {str(p): float(np.percentile(saturation, p)) for p in [5, 50, 95]},
        'linearYHistogram20': np.histogram(y, bins=np.linspace(0, 1, 21))[0].tolist(),
        'encodedRGBHistogram16': [np.histogram(rgb[:, :, i], bins=np.linspace(0, 1, 17))[0].tolist() for i in range(3)],
    }


def canonical(value):
    if isinstance(value, float):
        if not math.isfinite(value):
            raise ValueError('Non-finite control witness')
        return math.floor(value * 1e9 + .5) / 1e9
    if isinstance(value, list):
        return [canonical(x) for x in value]
    if isinstance(value, dict):
        return {key: canonical(item) for key, item in value.items()}
    return value


def frames(report):
    rows = {}
    for case in report['cases']:
        if case['status'] not in ['CAPTURED', 'CAPTURED_STAGED_POINT']:
            raise ValueError('Incomplete case cannot be reviewed as comparable')
        for row in case['frames']:
            key = (case['spec']['id'], row['phase'], row['view'])
            if key in rows:
                raise ValueError('Duplicate frame key')
            rows[key] = row
    return rows


def load_png(row, report_path):
    filename = Path(row['file'])
    if not filename.is_absolute():
        filename = report_path.parent / filename
    payload = filename.read_bytes()
    if sha(payload) != row['imageSHA256']:
        raise ValueError('PNG SHA differs from its captured witness: ' + str(filename))
    with Image.open(filename) as original:
        if original.format != 'PNG':
            raise ValueError('Expected actual captured PNG')
        rgba = original.convert('RGBA')
        if np.any(np.asarray(rgba)[:, :, 3] != 255):
            raise ValueError('Transparent screenshot requires an explicitly documented background')
        return rgba.convert('RGB'), str(filename)


def font(size=15):
    try:
        return ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', size)
    except OSError:
        return ImageFont.load_default()


def sheet(rows, path, thumb_width):
    gap, label_h, margin = 10, 42, 14
    cells = []
    for label, images in rows:
        thumbs = []
        for image in images:
            thumb = image.copy()
            thumb.thumbnail((thumb_width, 560), Image.Resampling.LANCZOS)
            thumbs.append(thumb)
        cells.append((label, thumbs, max(image.height for image in thumbs)))
    width = 4 * thumb_width + 3 * gap + 2 * margin
    height = sum(h + label_h + gap for _, _, h in cells) + margin
    output = Image.new('RGB', (width, height), '#22252a')
    draw = ImageDraw.Draw(output)
    top = margin
    for label, thumbs, h in cells:
        draw.text((margin, top), label, fill='white', font=font())
        for i, (title, image) in enumerate(zip(['Reference colour', 'Candidate colour', 'Reference linear-Y gray', 'Candidate linear-Y gray'], thumbs)):
            left = margin + i * (thumb_width + gap)
            draw.text((left, top + 19), title, fill='#c7c9cc', font=font(12))
            output.paste(image, (left, top + label_h))
        top += h + label_h + gap
    output.save(path)


def roi_rows(document, pairs, preview=False):
    if document is None or (document.get('status') != 'ROOT_VALIDATED' and not preview):
        return {}, 'PENDING_ROOT_ROI_VALIDATION'
    if document.get('schema') != 1:
        raise ValueError('Unknown ROI schema')
    validated = document.get('status') == 'ROOT_VALIDATED'
    if validated and (document.get('validatedBy') != 'root' or not str(document.get('validationEvidence', '')).strip()):
        raise ValueError('ROOT_VALIDATED requires root attribution and documented real-image validation evidence')
    selected = {}
    for row in document['frames']:
        key = (row['caseId'], row['phase'], row['view'])
        if key not in pairs or key in selected:
            raise ValueError('ROI frame absent or duplicated')
        pair = pairs[key]
        if row['referenceSHA256'] != pair['referenceSHA256'] or row['candidateSHA256'] != pair['candidateSHA256'] or row['size'] != pair['size']:
            raise ValueError('ROI validated for different actual PNG bytes or dimensions')
        ids = set()
        for region in row['regions']:
            if region['id'] in ids or region['role'] not in ROLES or not str(region.get('notes', '')).strip():
                raise ValueError('Every semantic ROI needs a unique id, allowed role and documented content')
            ids.add(region['id'])
            box = region['box']
            if len(box) != 4 or any(type(x) is not int for x in box):
                raise ValueError('ROI box uses integer actual-PNG pixels, never inferred CSS coordinates')
            x0, y0, x1, y1 = box
            if not (0 <= x0 < x1 <= row['size'][0] and 0 <= y0 < y1 <= row['size'][1]):
                raise ValueError('ROI box outside its actual image')
        for contrast in row.get('contrastPairs', []):
            if contrast['foregroundROI'] not in ids or contrast['backgroundROI'] not in ids or not str(contrast.get('notes', '')).strip():
                raise ValueError('Contrast requires two explicitly documented, adjacent ROI selections')
        selected[key] = row
    return selected, 'ROOT_VALIDATED_EXACT_PAIRS_ONLY' if validated else 'PENDING_ROOT_ROI_VALIDATION_PREVIEW_ONLY'


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--reference', type=Path, required=True)
    parser.add_argument('--candidate', type=Path, required=True)
    parser.add_argument('--out', type=Path, required=True)
    parser.add_argument('--roi', type=Path)
    parser.add_argument('--preview-roi', action='store_true', help='Show proposed real crops/boxes without semantic measurements; requires --roi')
    parser.add_argument('--thumb-width', type=int, default=260)
    args = parser.parse_args(argv)
    if args.preview_roi and not args.roi:
        raise ValueError('--preview-roi requires a documented ROI file')
    if not 120 <= args.thumb_width <= 600:
        raise ValueError('Thumbnail width must be120–600 pixels')
    if args.out.exists():
        raise ValueError('Use a fresh output directory to preserve diagnostic evidence')
    ref_bytes, candidate_bytes = args.reference.read_bytes(), args.candidate.read_bytes()
    before, after = json.loads(ref_bytes), json.loads(candidate_bytes)
    if before.get('schema') != 2 or after.get('schema') != 2:
        raise ValueError('This reviewer requires explicit schema2 capture reports; it never upgrades historical evidence')
    if after.get('status') not in ['CONTROLS_MATCHED', 'CONTROLS_MATCHED_STAGED_ROUTE'] or after.get('failures'):
        raise ValueError('Candidate report is not a successfully controlled comparison')
    if before.get('toolchain') != after.get('toolchain') or before.get('actorSourceAudit') != after.get('actorSourceAudit'):
        raise ValueError('Capture contract or actor source changed')
    if before.get('kind') != after.get('kind'):
        raise ValueError('Cannot mix native departure and staged route protocols')
    actual_reference = Path(after['reference'])
    if actual_reference.resolve() != args.reference.resolve() and (not actual_reference.exists() or sha(actual_reference.read_bytes()) != sha(ref_bytes)):
        raise ValueError('Supplied reference is not the exact report used by this candidate')
    old, new = frames(before), frames(after)
    if not new or any(key not in old for key in new):
        raise ValueError('Missing matching reference frame')
    pairs, images = {}, {}
    for key, row in new.items():
        if row.get('status') not in ['CONTROLS_WITNESSED', 'STAGED_CONTROLS_WITNESSED'] or not row.get('comparison', {}).get('comparable'):
            raise ValueError('Frame was not declared comparable after its pose/bone/morph checks')
        if row['snapshot']['controls'].get('pipeline',{}).get('outputColorSpace') != 'srgb':
            raise ValueError('Exact sRGB decoding requires the witnessed sRGB output pipeline')
        if canonical(old[key]['snapshot']['controls']) != canonical(row['snapshot']['controls']):
            raise ValueError('Actual control fields differ at the capture protocol tolerance')
        a, a_path = load_png(old[key], args.reference)
        b, b_path = load_png(row, args.candidate)
        if a.size != b.size:
            raise ValueError('Actual paired PNG sizes differ')
        pairs[key] = {'caseId': key[0], 'phase': key[1], 'view': key[2], 'size': list(a.size), 'referenceSHA256': old[key]['imageSHA256'], 'candidateSHA256': row['imageSHA256'], 'referenceFile': a_path, 'candidateFile': b_path}
        images[key] = (a, b)
    document = json.loads(args.roi.read_text()) if args.roi else None
    selected, roi_status = roi_rows(document, pairs, args.preview_roi)
    measure_roi = roi_status == 'ROOT_VALIDATED_EXACT_PAIRS_ONLY'
    args.out.mkdir(parents=True)
    report = {'schema': 1, 'scriptSHA256':sha(Path(__file__).read_bytes()),'roiFileSHA256':sha(args.roi.read_bytes()) if args.roi else None,'status': 'DIAGNOSTIC_ONLY_NO_ART_VERDICT', 'referenceReportSHA256': sha(ref_bytes), 'candidateReportSHA256': sha(candidate_bytes), 'captureToolchainSHA256': before['toolchain']['sha256'], 'family': after.get('family'), 'roiStatus': roi_status, 'pillowVersion': pillow_version, 'numpyVersion': np.__version__, 'pairs': [], 'contacts': [], 'artReview': 'PENDING HUMAN JUDGMENT', 'hardwarePerformance': 'NOT MEASURED', 'coverage': {'pairedFrames': len(new), 'candidateCases': len(after['cases']), 'unpairedReferenceFrames': len(old) - len(new), 'nativeWholeRoutesProvenByThisTool': False}, 'interpretation': 'Y is linear luminance of the displayed PNG after exact sRGB decode. Gray is Y re-encoded to sRGB, not Pillow gamma-space L. Channel endpoints are encoded0/255 counts; they do not prove upstream HDR clipping. Full-frame values include all pixels and are never relabelled sky/decor/hero/skin. Semantic ROI are rectangular, not segmentation masks. No beauty, skin-quality or colour-correctness score.'}
    groups, csv_rows, full_csv_rows = {}, [], []
    for key, pair in pairs.items():
        a, b = images[key]
        row = {**pair, 'fullFrame': {'reference': metrics(a), 'candidate': metrics(b)}, 'regions': [], 'roiPreviews': [], 'contrastPairs': []}
        for side in ['reference','candidate']:
            full=row['fullFrame'][side]
            full_csv_rows.append({'caseId':key[0],'phase':key[1],'view':key[2],'role':'fullframe_unsegmented','side':side,'Ymean':full['linearYMean'],'Yp50':full['linearYPercentiles']['50'],'darkBelowY003Pct':full['darkPercentBelowLinearY']['0.03'],'R255Pct':full['encodedEndpointPercent']['R']['at255'],'G255Pct':full['encodedEndpointPercent']['G']['at255'],'B255Pct':full['encodedEndpointPercent']['B']['at255']})
        groups.setdefault(key[0], []).append((key[1] + ' / ' + key[2], [a, b, grayscale(a), grayscale(b)]))
        approved = selected.get(key)
        if approved:
            overlays = [image.copy() for image in [a, b]]
            for region in approved['regions']:
                crops = [image.crop(region['box']) for image in [a, b]]
                entry = {**region, 'reference': metrics(crops[0]), 'candidate': metrics(crops[1])} if measure_roi else {**region,'status':'PROPOSED_NOT_MEASURED'}
                crop_stem=re.sub(r'[^A-Za-z0-9_.-]', '_', '--'.join(key)+'--'+region['id'])
                for side,crop in zip(['reference','candidate'],crops):
                    crop.save(args.out/(crop_stem+'--'+side+'--colour.png'));grayscale(crop).save(args.out/(crop_stem+'--'+side+'--gray.png'))
                (row['regions'] if measure_roi else row['roiPreviews']).append(entry)
                for image in overlays:
                    draw = ImageDraw.Draw(image)
                    x0,y0,x1,y1=region['box'];draw.rectangle((x0,y0,x1-1,y1-1), outline='#ff36d1', width=3)
                    draw.text(region['box'][:2], region['id'], fill='#ff36d1', font=font())
                for side in (['reference', 'candidate'] if measure_roi else []):
                    m = entry[side]
                    csv_rows.append({'caseId': key[0], 'phase': key[1], 'view': key[2], 'roi': region['id'], 'role': region['role'], 'side': side, 'Ymean': m['linearYMean'], 'Yp50': m['linearYPercentiles']['50'], 'darkBelowY003Pct': m['darkPercentBelowLinearY']['0.03'], 'R255Pct': m['encodedEndpointPercent']['R']['at255'], 'G255Pct': m['encodedEndpointPercent']['G']['at255'], 'B255Pct': m['encodedEndpointPercent']['B']['at255']})
                groups.setdefault(key[0] + ('--roi' if measure_roi else '--roi-preview'), []).append((('VALIDATED crop ' if measure_roi else 'UNVALIDATED crop ') + key[1] + '/' + key[2] + ' : ' + region['role'] + ' / ' + region['id'], [crops[0], crops[1], grayscale(crops[0]), grayscale(crops[1])]))
            if approved['regions']:
                stem = re.sub(r'[^A-Za-z0-9_.-]', '_', '--'.join(key))
                for side, image in zip(['reference', 'candidate'], overlays):
                    image.save(args.out / (stem + '--roi-overlay-' + side + '.png'))
            by_id = {x['id']: x for x in row['regions']}
            for contrast in (approved.get('contrastPairs', []) if measure_roi else []):
                values = {}
                for side in ['reference', 'candidate']:
                    foreground = by_id[contrast['foregroundROI']][side]['linearYPercentiles']['50']
                    background = by_id[contrast['backgroundROI']][side]['linearYPercentiles']['50']
                    values[side] = {'medianYDifference': foreground - background, 'medianLuminanceRatioWith005Offset': (max(foreground, background) + .05) / (min(foreground, background) + .05)}
                row['contrastPairs'].append({**contrast, **values, 'interpretation': 'Documented ROI median comparison only; not a silhouette detector, accessibility test or beauty judgment.'})
        report['pairs'].append(row)
    for group, cells in groups.items():
        filename = re.sub(r'[^A-Za-z0-9_.-]', '_', group) + '--colour-gray.png'
        sheet(cells, args.out / filename, args.thumb_width)
        report['contacts'].append(filename)
    template = {'schema': 1, 'status': 'PENDING_ROOT_ROI_VALIDATION', 'validatedBy': None, 'validationEvidence': '', 'coordinateConvention': 'Actual PNG pixels: [x0,y0,x1,y1], upper-left origin; right/bottom exclusive. Review real paired crop and both overlays before ROOT_VALIDATED.', 'roles': sorted(ROLES), 'frames': [{**{k: v for k, v in pair.items() if k not in ['referenceFile', 'candidateFile']}, 'regions': [], 'roiPreviews': [], 'contrastPairs': []} for pair in pairs.values()]}
    (args.out / 'world_ab_image_review.py').write_bytes(Path(__file__).read_bytes())
    (args.out / 'roi-template.json').write_text(json.dumps(template, indent=2) + '\n')
    measured=[region for row in report['pairs'] for region in row['regions']]
    report['roiCoverage']={'validatedFrames':len(selected) if measure_roi else 0,'proposedFrames':len(selected),'matchedFrames':len(pairs),'measuredRoles':sorted({r['role'] for r in measured}),'missingRequestedRoles':sorted({'sky','decor','hero','skin'}-{r['role'] for r in measured})}
    with (args.out/'full-frame-metrics.csv').open('w',newline='') as stream:
        writer=csv.DictWriter(stream,fieldnames=full_csv_rows[0].keys());writer.writeheader();writer.writerows(full_csv_rows)
    (args.out / 'image-review.json').write_text(json.dumps(report, indent=2) + '\n')
    if csv_rows:
        with (args.out / 'validated-roi-metrics.csv').open('w', newline='') as stream:
            writer = csv.DictWriter(stream, fieldnames=csv_rows[0].keys());writer.writeheader();writer.writerows(csv_rows)
    print(json.dumps({'report': str(args.out / 'image-review.json'), 'contacts': len(report['contacts']), 'pairedFrames': len(pairs), 'roiStatus': roi_status, 'semanticRegionsMeasured': sum(len(row['regions']) for row in report['pairs']), 'artReview': report['artReview']}, indent=2))
    return report


if __name__ == '__main__':
    main()
