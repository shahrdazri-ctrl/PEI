"""Build the Street View registers using only saved observations, without a network.
Run with --check to catch a missing or stale URL before publishing.
"""
import argparse
from ast import literal_eval
import csv
from io import StringIO
import json
import math
from pathlib import Path
import re
from urllib.parse import urlencode

from model_index import annotated_model, index_models

ROOT = Path(__file__).resolve().parent
FRAME_W, FRAME_H, FOCAL = 800, 465, 264.63
CAMERAS = ['Street', 'X (metres)', 'Z (metres)', 'Street View panorama ID', 'Street View link']
OBSERVATIONS = ['Subject', 'Street View link', 'Source file', 'View number', 'Station index',
                'Street', 'Heading', 'Pitch', 'Zoom', 'Street View panorama ID']


def require(valid, message):
    if not valid:
        raise ValueError(message)


def link(pid, heading=None, pitch=0, zoom=.4):
    """Pin the actual panorama. Maps URLs take horizontal field of view, capped at 100°."""
    require(re.fullmatch('[A-Za-z0-9_-]{19,100}', pid), f'Invalid panorama ID {pid!r}')
    params = dict(api=1, map_action='pano', pano=pid)
    if heading is not None:
        require(0 <= heading < 360 and -90 <= pitch <= 90 and math.isfinite(zoom),
                f'Invalid viewing direction for {pid}')
        focal = FOCAL * 2 ** (zoom - .4)
        fov = math.degrees(2 * math.atan(FRAME_W / (2 * focal)))
        params.update(heading=heading, pitch=pitch, fov=round(min(100, max(10, fov)), 2))
    return 'https://www.google.com/maps/@?' + urlencode(params)


def table(rows):
    output = StringIO(newline='')
    csv.writer(output).writerows(rows)
    return output.getvalue().encode('utf-8')


def load(path):
    return json.loads(path.read_text(encoding='utf-8'))


def source_catalog(views):
    """Send camera settings to the offline directory once, without embedded URLs or images."""
    groups, poses = {}, []
    for row in views:
        name, url, source, number, _, _, heading, pitch, _, pid, files, model, kind = row
        group = groups.setdefault((name, source, files, kind), len(groups))
        poses.append([group, number, pid, heading, pitch,
                      model.rsplit(',', 1)[1], url.rsplit('=', 1)[1]])
    return (json.dumps({'groups': list(groups), 'poses': poses}, ensure_ascii=False,
                       separators=(',', ':')) + '\n').encode('utf-8')


def street_tables(root, cameras, views):
    """Split the same rows by camera street. A junction can show multiple streets."""
    exports = {}
    folder = root / 'street-view'
    page = [
        '# Street View by camera street', '',
        'Open a street CSV and search for an address, feature or JavaScript filename. '
        'Click a **Street View link** for the photo. Paste the link into **Places** in the 3D viewer '
        'to return to that camera and direction.', '',
        'A camera can look towards another street. For all angles of a building, including '
        'views from cross streets, use the [index by JavaScript file](../Model-references.md). '
        'Some roads have cameras beyond the edge of the current model.', '',
        '| Camera street | Views | Camera positions |',
        '| --- | ---: | ---: |',
    ]
    for street in sorted({r[0] for r in cameras[1:]}):
        selected = [r for r in views[1:] if r[5] == street]
        count = sum(r[0] == street for r in cameras[1:])
        name = re.sub(r'[^a-z0-9]+', '-', street.lower()).strip('-') + '.csv'
        path = folder / name
        require(name != '.csv' and path not in exports, f'Check camera street name {street}')
        exports[path] = table([views[0], *selected])
        page.append(f'| [{street}]({name}) | {len(selected):,} | {count:,} |')
    page.extend(['',
        f'[All {len(views)-1:,} views in one CSV](../Street-View.csv) · '
        f'[All {len(cameras)-1:,} camera positions](../Camera-positions.csv) · '
        '[How to add references](../README.md#street-view-references)', ''])
    exports[folder / 'README.md'] = '\n'.join(page).encode('utf-8')
    return exports


def registers(root):
    seen, cameras, views = {}, [CAMERAS], [OBSERVATIONS.copy()]
    streets = load(root / 'cameras.json')
    recorded = load(root / 'view-angles.json')
    framing = load(root / 'survey-frames.json')
    pending = {(subject, number) for subject, choices in framing.items() for number in choices}
    for name, stations in streets.items():
        for x, z, pid in stations:
            require(pid not in seen and math.isfinite(x) and math.isfinite(z),
                    f'Duplicate or invalid camera {name} {pid}')
            seen[pid] = (x, z, name)
            cameras.append([name, x, z, pid, link(pid)])

    poses = set()
    for pid, angles in recorded.items():
        require(pid in seen and angles, f'Missing panorama or angles for {pid}')
        for heading, pitch, zoom in angles:
            pose = (pid, heading, pitch, zoom)
            require(pose not in poses, f'Repeated view in view-angles.json {pose}')
            link(*pose)
            poses.add(pose)

    for index, (name, pid, heading, pitch, fov) in enumerate(load(root / 'places.json')):
        if pid is None:
            require(name == 'From above', f'Missing reference for {name}')
            continue
        require(pid in seen and 1 < fov < 120, f'Invalid place {name}')
        # Match the zoom conversion used by the comparison in controls.js.
        zoom = .4 + math.log2(math.tan(math.radians(41.31)) / math.tan(math.radians(fov / 2)))
        zoom = min(3.14, max(.4, zoom))
        views.append([name, link(pid, heading, pitch, zoom), 'places.json', index + 1, '',
                      seen[pid][2], heading, pitch, round(zoom, 5), pid])

    for folder, key in [('survey', 'facades'), ('measurements', 'points')]:
        for path in sorted((root / folder).glob('*.json')):
            source = path.relative_to(root).as_posix()
            data = load(path)
            stations = data['stations']
            for x, z, pid in stations:
                require(pid in seen and math.dist((x, z), seen[pid][:2]) < .03,
                        f'Unregistered or displaced camera in {source} {pid}')
            for label, observations in data[key].items():
                require(observations, f'{source} {label} has no observations')
                for number, row in enumerate(observations, 1):
                    station, heading = row[:2]
                    require(type(station) is int and 0 <= station < len(stations),
                            f'Unknown station {station} for {source} {label}')
                    pid = stations[station][2]
                    # Column five is an eave ordinate in fit.py, only a zoom in tiepoints.py.
                    zoom = row[4] if key == 'points' and len(row) >= 5 else .4
                    pitch = row[5] if key == 'points' and len(row) > 5 else 0
                    if key == 'points' and len(row) > 5:
                        require(len(row)==6 and (pid, heading, pitch, zoom) in poses,
                                f'Unknown point angle for {label} view {number}')
                    # Façade coordinates use a level projection for triangulation.
                    # Preserve source pitch and zoom independently of those pixels.
                    subject = path.stem + '/' + label
                    if key == 'facades' and (subject, str(number)) in pending:
                        pitch, zoom = framing[subject][str(number)]
                        require((pid, heading, pitch, zoom) in poses,
                                f'Unknown angle for {subject} view {number}')
                        pending.remove((subject, str(number)))
                    views.append([label, link(pid, heading, pitch, zoom), source, number, station,
                                  seen[pid][2], heading, pitch, zoom, pid])
    require(not pending, f'Missing observation for frame overrides {sorted(pending)}')
    page, leads = index_models(root, seen, views, link)
    for row in views[1:]:
        if row[2] == 'model-sources.json':
            require((row[9], row[6], row[7], row[8]) in poses,
                    f'Review angle absent at the selected panorama for {row[0]}')
    actual = load(root / 'places.json')
    # Keep other recorded directions available for the street and site details.
    # Only assign model filenames when a direct feature or preset names them.
    used = {(row[9], row[6], row[7], row[8]) for row in views[1:]}
    for street, stations in streets.items():
        for i, (_, _, pid) in enumerate(stations):
            for number, (h, p, z) in enumerate(recorded.get(pid, ()), 1):
                if (pid, h, p, z) not in used:
                    views.append([f'{street} · camera {i}', link(pid, h, p, z), 'view-angles.json',
                                  number, i, street, h, p, z, pid, ''])
    views[0].extend(['Model view', 'View type'])
    for row in views[1:]:
        _, _, source, index, _, _, heading, pitch, zoom, pid = row[:10]
        # Preserve the exact in-model FOV, including wide views clipped by Maps.
        fov = actual[index-1][4] if source == 'places.json' else round(
            math.degrees(2 * math.atan(math.tan(math.radians(41.31)) / 2 ** (zoom - .4))), 5)
        row.append(f'#sv={pid},{heading},{pitch},{fov}')
        if source == 'places.json':
            kind = 'Named view'
        elif source == 'view-angles.json':
            kind = 'Additional angle'
        elif source == 'model-sources.json':
            kind = 'Review angle'
        elif (pid, heading, pitch, zoom) in poses:
            kind = 'Recorded angle'
        else:
            kind = 'Measurement frame'
        row.append(kind)
    exports = {root / 'Model-references.md': page,
               root / 'Camera-positions.csv': table(cameras),
               root / 'Street-View.csv': table(views),
               root / 'assets' / 'observations.json': source_catalog(views[1:])}

    exports.update(street_tables(root, cameras, views))

    # The original standalone walkthrough stores its 18 IDs in the order of travel.
    legacy = root.parent / 'maloney'
    if (legacy / 'scene.js').exists():
        script = (legacy / 'scene.js').read_text(encoding='utf-8')
        ids = re.search(r"const ids='([^']+)'", script).group(1).split()
        original = [CAMERAS]
        for pid in ids:
            require(pid in seen, f'Missing legacy reference {pid}')
            x, z, street = seen[pid]
            original.append([street, x, z, pid, link(pid)])
        exports[legacy / 'Camera-positions.csv'] = table(original)
        # Reproduce jump() and the nearest station chosen by the original
        # comparison button. "Above" is a model-only aerial camera.
        track = literal_eval(re.search(r'const track=(\[.*\])', script).group(1))
        stops = literal_eval(re.search(r'const stops=(\[.*\])', script).group(1))
        bird = int(re.search(r'bird=i===(\d+)', script).group(1))
        html = (legacy / 'template.html').read_text(encoding='utf-8')
        labels = dict(re.findall(r'<button data-s="(\d+)".*?</svg>([^<]+)</button>', html))
        require(len(labels) == len(stops) and len(ids) <= len(track), 'Check legacy camera labels')
        choices = [OBSERVATIONS + ['Model view']]
        for i, (s, offset, pitch) in enumerate(stops):
            if i == bird:
                continue
            j = min(range(len(ids)), key=lambda j: abs(s - track[j][0]))
            pid = ids[j]
            heading = (245 + offset) % 360
            choices.append([labels[str(i)], link(pid, heading, pitch), 'scene.js',
                            i + 1, j, seen[pid][2], heading, pitch, .4, pid,
                            f'#sv={pid},{heading},{pitch},82.62'])
        exports[legacy / 'Street-View.csv'] = table(choices)
        home = next(v for v in choices[1:] if v[0] == 'No. 26')
        exports[legacy / 'scene.js'] = annotated_model(legacy / 'scene.js', home)
    for path, candidates in leads.items():
        # Follow the order chosen for the model. Prefer a known camera
        # setting to a level measurement frame with uncertain zoom.
        view = next((r for r in candidates if r[-1] != 'Measurement frame'), candidates[0])
        exports[path] = annotated_model(path, view)
    return exports


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--check', action='store_true', help='verify tracked registers without writing')
    options = parser.parse_args()
    stale = []
    for path, content in registers(ROOT).items():
        if not path.is_file() or path.read_bytes() != content:
            if options.check:
                stale.append(path.parent.name + '/' + path.name)
            else:
                path.parent.mkdir(parents=True, exist_ok=True)
                path.write_bytes(content)
        if path.suffix == '.csv':
            print(path.parent.name + '/' + path.name, content.count(b'\n') - 1, 'references')
    if stale:
        raise SystemExit('Run python3 coverage.py and commit the updated files: ' + ', '.join(stale))


if __name__ == '__main__':
    main()
