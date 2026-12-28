"""Check and export the next Street View observations without downloading imagery.

From Charlottetown/, run python3 continuation/review.py --frame F02.
The draft measurements use the existing tiepoints.solve format. Nothing
here writes to cameras.json, the main registers, or the application.
"""
import argparse
import json
import math
from pathlib import Path
import re
import sys
from urllib.parse import unquote, urlsplit

HERE = Path(__file__).resolve().parent
ROOT = HERE.parent
sys.path.insert(0, str(ROOT))
from coverage import FOCAL, FRAME_H, link, load, require, table

GROUPS = {
    'F': 'Next on Fitzroy',
    'Y': 'Loading yard and tower',
    'W': 'Weymouth to Longworth',
    'C': 'Checks against the completed office',
    'R': 'Distant roof details',
    'T': 'Distant tree crowns',
}


def station_from_maps(url):
    """Convert a location printed by the Google Maps link in the panorama.

    The query-format share URL that pins a pano does not provide coordinates.
    No network lookup is performed. This uses the existing project datum.
    """
    parsed = urlsplit(url)
    require(parsed.scheme == 'https' and parsed.hostname in
            ('www.google.com', 'www.google.ca', 'maps.google.com', 'maps.google.ca'),
            'Use the full https Google Maps link from the open panorama.')
    full = unquote(url)
    pos = re.search(r'@(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?),', full)
    pid = re.search(r'!1s([A-Za-z0-9_-]{19,100})!2e0', full)
    require(pos and pid, 'Need the expanded panorama link with @lat,lon and !1s…!2e0. '
            'Open the Street View photo and copy the full Google Maps location.')
    lat, lon = map(float, pos.groups())
    west = (-63.1356028 - lon) * 77120
    north = (lat - 46.2412989) * 111160
    x = west * .4226 + north * .9063
    z = -west * .9063 + north * .4226
    return [round(x, 2), round(z, 2), pid.group(1)]


def euston(x, z):
    x0, z0, a = load(ROOT / 'assets/fitzroy-grade.json')['origin']
    u, v = x - x0, z - z0
    return [round(u * math.cos(a) - v * math.sin(a), 3),
            round(u * math.sin(a) + v * math.cos(a), 3)]


def camera(f):
    return f['pano'], f['heading'], f['pitch'], f['zoom']


def assemble():
    data = load(HERE / 'frames.json')
    sources = load(ROOT / 'cameras.json')
    stations = {pid: (x, z, street) for street, rows in sources.items() for x, z, pid in rows}
    angles = load(ROOT / 'view-angles.json')
    frames, poses, serial = {}, {}, {}
    for f in data['frames']:
        key = f['id']
        require(re.fullmatch('[A-Z][0-9]{2}', key) and key[0] in GROUPS and key not in frames,
                f'Invalid or duplicate frame {key}')
        pid, h, p, zoom = camera(f)
        x, z = f['X'], f['Z']
        require(math.isfinite(x) and math.isfinite(z) and f['note'], key)
        require(serial.setdefault(f['station'], (x, z, pid)) == (x, z, pid),
                f'Camera index changed for {key}')
        require(camera(f) not in poses, f'Duplicate angle {key}')
        poses[camera(f)] = key
        f['url'] = link(pid, h, p, zoom)
        vfov = math.degrees(2 * math.atan(FRAME_H / (2 * FOCAL * 2 ** (zoom - .4))))
        f['vfov'] = round(vfov, 3)
        f['localX'], f['localZ'] = euston(x, z)
        f['model'] = f['qa'] = ''
        if pid in stations:
            require((x, z) == stations[pid][:2] and [h, p, zoom] in angles.get(pid, []),
                    f'{key} disagrees with the registered camera or pose')
            f['street'] = stations[pid][2]
            f['model'] = f'#sv={pid},{h},{p},{f["vfov"]}'
            f['qa'] = f'!{x},{z},{h},{p},{f["vfov"]}'
        else:
            require(key.startswith('W'), f'Only the north approach can be unregistered, got {key}')
            f['street'] = 'Longworth Avenue' if key == 'W42' else 'Weymouth Street'
        f['picks'] = []
        frames[key] = f
    sets = {}
    for path in data['sources']:
        require(re.fullmatch(r'[a-z-]+\.json', path), path)
        batch = load(HERE / path)
        require(batch['profile'] == 'fitzroy', path)
        for index, row in enumerate(batch['stations']):
            require(tuple(row) == serial.get(index), f'{path} station {index} moved')
        for what, rays in batch['points'].items():
            seen = set()
            for row in rays:
                i, h, u, v, zoom, pitch = row
                require(type(i) is int and 0 <= i < len(batch['stations']), f'{path} {what}')
                pid = batch['stations'][i][2]
                pose = pid, h, pitch, zoom
                require(pose in poses and pose not in seen, f'Unknown or repeated pose for {what}')
                require(10 <= u <= 810 and 10 <= v <= 475, f'Pick outside the viewport in {what}')
                seen.add(pose)
                f = frames[poses[pose]]
                f['picks'].append([path, what, u, v, 'Multi-view estimate'])
            require(len({k[0] for k in seen}) >= 2, f'No baseline for {what}')
        sets[path] = batch
    for check in data['checks']:
        f = frames[check['frame']]
        u, v = check['pixel']
        require(10 <= u <= 810 and 10 <= v <= 475, 'Invalid lone observation')
        f['picks'].append(['frames.json', check['feature'], u, v, check['status']])
    return frames, sets


def files(frames):
    rows = [['Frame', 'Street View link', 'Subject', 'Camera street', 'Station index',
             'Global X', 'Global Z', 'Euston X', 'Euston Z', 'Panorama ID',
             'Heading', 'Pitch', 'Zoom', 'Vertical FOV', 'Model view', 'QA argument', 'Picks']]
    pixels = [['Frame', 'Street View link', 'Measurement file', 'Feature', 'Station index',
               'Heading', 'Pixel X', 'Pixel Y', 'Zoom', 'Pitch', 'Status']]
    md = ['# Photos for the next block', '',
          'Start with [F02](' + frames['F02']['url'] + ') and [F03](' + frames['F03']['url'] +
          '). These frames face the unfinished wall immediately east of the blue fascia. '
          'The [agent handoff](../HANDOFF.md) explains the boundary.', '',
          '[Camera settings](Views.csv) · [Observed pixels](Picks.csv) · '
          '[Estimated dimensions](Fits.csv) · [How to resume](README.md)', '',
          'Each ID opens Google Maps. The number counts individual point observations, '
          'including one unconfirmed ray at Y07. Zero means the photo is a visual check. '
          'A camera can be registered even if the street or subject in view is unfinished. '
          'Use the Model view column of Views.csv in Places for the original framing. '
          'Blank model fields identify positions outside the viewer.', '',
          'Regenerate this page with `python3 continuation/review.py --write`.', '']
    for prefix, title in GROUPS.items():
        md.extend(['## ' + title, '', '| Photo | Camera | Picks | What to check |',
                   '| --- | --- | ---: | --- |'])
        for key, f in frames.items():
            if key[0] != prefix:
                continue
            n = len(f['picks'])
            place = f['street'] + ('' if f['model'] else ' (pending)')
            md.append(f"| [{key}]({f['url']}) | {place} | {n} | {f['note']} |")
            rows.append([key, f['url'], f['note'], f['street'], f['station'], f['X'], f['Z'],
                         f['localX'], f['localZ'], *camera(f), f['vfov'], f['model'], f['qa'], n])
            for name, label, u, v, status in f['picks']:
                pixels.append([key, f['url'], name, label, f['station'], f['heading'],
                               u, v, f['zoom'], f['pitch'], status])
        md.append('')
    return {'Views.csv': table(rows), 'Picks.csv': table(pixels),
            'Photos.md': '\n'.join(md).encode()}


def fit_table(sets, frames):
    # Keep numerical results out of the browser's release database.
    from tiepoints import solve
    rows = [['File', 'Feature', 'Euston X', 'Relative Y', 'Euston Z',
             'RMS pixels', 'Distinct stations', 'Photo IDs', 'Status']]
    keys = {camera(f): f['id'] for f in frames.values()}
    for name, batch in sets.items():
        for what, points in batch['points'].items():
            record = solve(batch, points)
            ids = [keys[batch['stations'][i][2], h, p, z] for i, h, _, _, z, p in points]
            status = 'Distant silhouette' if ids[0][0] in 'RT' else 'Unbuilt draft'
            rows.append([name, what, *record['fitzroy'], record['rmsPowerPx'],
                         len(set(p[0] for p in points)), ' '.join(ids), status])
    return table(rows)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    actions = parser.add_mutually_exclusive_group(required=True)
    actions.add_argument('--frame', type=str.upper, help='Print e.g. F02 or W42, with picks')
    actions.add_argument('--station', help='Convert an expanded Google Maps panorama URL to [X,Z,id]')
    actions.add_argument('--write', action='store_true', help='Rebuild local tables and photo links')
    actions.add_argument('--check', action='store_true', help='Check links and pick lists offline')
    actions.add_argument('--solve', action='store_true', help='Also refit estimates with SciPy')
    args = parser.parse_args()
    if args.station:
        print(json.dumps(station_from_maps(args.station)))
        return
    frames, sets = assemble()
    if args.frame:
        f = frames.get(args.frame)
        if not f:
            parser.error('Choose a frame from Photos.md, such as F02.')
        print(f["id"], f["note"])
        print(f['url'])
        print('World', [f['X'], f['Z'], f['pano']], 'Euston', [f['localX'], f['localZ']])
        print('Degrees and zoom', f['heading'], f['pitch'], f['zoom'])
        if f['model']:
            print(f['model'])
            print(f"python3 qa/check.py --file qa/test.html --size 800x465 --clean '{f['qa']}'")
        else:
            print('No registered Three.js camera yet.')
        for path, label, u, v, status in f['picks']:
            print(path, label, [f['station'], f['heading'], u, v, f['zoom'], f['pitch']], status)
        return
    exports = files(frames)
    if args.write or args.solve:
        exports['Fits.csv'] = fit_table(sets, frames)
    for name, output in exports.items():
        path = HERE / name
        if args.write:
            path.write_bytes(output)
        else:
            require(path.exists() and path.read_bytes() == output, f'Stale {name}. Run --write.')
    count = sum(len(f['picks']) for f in frames.values())
    pans = {f['pano'] for f in frames.values()}
    n = sum(len(d['points']) for d in sets.values())
    extra = sum(1 for f in frames.values() if not f['model'])
    print(f'{len(frames)} frames • {len(pans)} panoramas • {n} fitted features • '
          f'{count} picks including single rays • {extra} frames outside the viewer')


if __name__ == '__main__':
    main()
