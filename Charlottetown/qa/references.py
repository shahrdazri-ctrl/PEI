"""Independently check Maps URL arguments against every original observation."""
from collections import Counter
import csv
import json
import math
import re
import subprocess
from pathlib import Path
from urllib.parse import parse_qs, urlsplit

root = Path(__file__).resolve().parents[1]


def read(path):
    return json.loads((root/path).read_text(encoding='utf-8'))


def rows(name):
    with (root/name).open(newline='', encoding='utf-8') as file:
        return list(csv.DictReader(file))


def check(row, pid):
    parts = urlsplit(row['Street View link'])
    assert (parts.scheme, parts.netloc, parts.path) == ('https', 'www.google.com', '/maps/@')
    query = parse_qs(parts.query, strict_parsing=True)
    assert query['api'] == ['1'] and query['map_action'] == ['pano']
    assert query['pano'] == [pid] == [row['Street View panorama ID']]
    return query


cameras = rows('Camera-positions.csv')
expected = [pid for street in read('cameras.json').values() for x,z,pid in street]
assert len(cameras) == len(set(expected)) == len(expected)
for row, pid in zip(cameras, expected):
    check(row, pid)

legacy = root.parent / 'maloney'
if (legacy / 'scene.js').is_file():
    stations = rows('../maloney/Camera-positions.csv')
    buttons = rows('../maloney/Street-View.csv')
    assert len(stations) == 18 and len(buttons) == 4
    # Compare with the original #compare button's settings. The fifth
    # item shows a camera above the model, without a matching photograph.
    for row, (title, i, h, p) in zip(buttons, [
            ('Queen St', 0, 245, 0), ('Midway', 7, 245, 0),
            ('No. 26', 12, 315, -1), ('Far end', 14, 241, 0)]):
        assert row['Subject'] == title and int(row['Station index']) == i
        pid = stations[i]['Street View panorama ID']
        args = check(row, pid)
        assert [int(args[k][0]) for k in ['heading', 'pitch', 'fov']] == [h, p, 100]
        assert row['Model view'] == f'#sv={pid},{h},{p},82.62'
    assert (legacy/'scene.js').read_text().splitlines()[1] == '// ' + buttons[2]['Street View link']
    print('Verified the original four Maloney Drive street-level views')

places = read('places.json')
streets = read('cameras.json')
recorded = read('view-angles.json')
frames = read('survey-frames.json')
original = {(pid, *angle) for pid, angles in recorded.items() for angle in angles}
assert len(original) == sum(map(len, recorded.values()))
exported = set()
extra = []
classes = Counter()
sources = {}
totals = Counter()
for folder, key, report in [('survey', 'facades', 'fit-report.json'),
                            ('measurements', 'points', 'tiepoint-report.json')]:
    subject_ids = set()
    for path in (root/folder).glob('*.json'):
        source = path.relative_to(root).as_posix()
        data = sources[source] = read(source)
        for name, observations in data[key].items():
            totals[source, name] = len(observations)
            subject_ids.add(path.stem + '/' + name)
    assert subject_ids == read(report).keys(), f'Regenerate {report}'
for name, pid, *_ in places:
    if pid:
        totals['places.json', name] += 1

manifest = read('model-sources.json')
reviews, models = {}, set()
for street in manifest['streets'].values():
    for name, views in street.items():
        models.add(name+'.js')
        for entry in views:
            if isinstance(entry, dict):
                assert entry['label'] not in reviews
                reviews[entry['label']] = entry
                totals['model-sources.json', entry['label']] += 1
observations = rows('Street-View.csv')
# The street CSVs must partition the entire register, including additional
# angles and the rows for which only the measurement frame is known.
directory = root / 'street-view'
guide = (directory/'README.md').read_text(encoding='utf-8')
parts = re.findall(r'^\| \[([^\]]+)\]\(([a-z0-9-]+\.csv)\) \| ([\d,]+) \| ([\d,]+) \|', guide, re.M)
assert [s for s, *_ in parts] == sorted(read('cameras.json'))
assert sorted(name for _,name,_,_ in parts) == sorted(p.name for p in directory.glob('*.csv'))
seen_views = 0
for street, name, n, count in parts:
    subset = rows(directory/name)
    assert subset == [r for r in observations if r['Street'] == street], street
    assert len(subset) == int(n.replace(',', ''))
    assert sum(c['Street'] == street for c in cameras) == int(count.replace(',', ''))
    seen_views += len(subset)
assert seen_views == len(observations)
print(len(parts), 'street CSVs cover the full register exactly once')

browser_cases = []
seen = set()
for row in observations:
    file, name, index = row['Source file'], row['Subject'], int(row['View number']) - 1
    assert index >= 0 and (file, name, index) not in seen
    seen.add((file, name, index))
    if file == 'view-angles.json':
        station = int(row['Station index'])
        street = row['Street']
        pid = streets[street][station][2]
        heading, pitch, zoom = recorded[pid][index]
        assert name == f'{street} · camera {station}' and not row['Model files']
        extra.append((pid, heading, pitch, zoom))
        expected_type = 'Additional angle'
    elif file == 'model-sources.json':
        expected_type = 'Review angle'
        review = reviews[name]
        assert (review['pano'],review['heading'],review['pitch'],review['zoom']) in original, name
        pid, heading, pitch, zoom = (review[k] for k in ['pano','heading','pitch','zoom'])
    elif file == 'places.json':
        expected_type = 'Named view'
        label, pid, heading, pitch, vfov = places[index]
        assert label == name
        zoom = max(.4, min(3.14, .4 + math.log2(math.tan(math.radians(41.31)) /
                                                 math.tan(math.radians(vfov/2)))))
    else:
        data = sources[file]
        key = 'points' if 'points' in data else 'facades'
        pick = data[key][name][index]
        station, heading = pick[:2]
        assert station == int(row['Station index'])
        pid = data['stations'][station][2]
        pitch = pick[5] if key == 'points' and len(pick)>5 else 0
        if key == 'points' and len(pick)>5:
            assert len(pick)==6 and (pid, heading, pitch, pick[4]) in original
        zoom = pick[4] if key == 'points' and len(pick) > 4 else .4
        if key == 'facades':
            subject = Path(file).stem + '/' + name
            choice = frames.get(subject, {}).get(str(index + 1))
            if choice:
                pitch, zoom = choice
                assert (pid, heading, pitch, zoom) in original
        expected_type = ('Recorded angle' if (pid, heading, pitch, zoom) in original
                         else 'Measurement frame')
    assert row['View type'] == expected_type
    classes[expected_type] += 1
    vfov = (places[index][-1] if file == 'places.json' else
            360/math.pi * math.atan(math.tan(41.31*math.pi/180) / 2**(zoom-.4)))
    browser_cases.append([row['Street View link'], row['Model view'], pid, heading, pitch, vfov,
                          name, row['Model files'], file, row['View type'], index+1, row['Street']])
    args = check(row, pid)
    assert float(args['heading'][0]) == heading == float(row['Heading'])
    assert float(args['pitch'][0]) == pitch == float(row['Pitch'])
    assert abs(float(row['Zoom']) - zoom) < 1e-5
    f = 264.63 * 2**(zoom-.4)
    horizontal = math.degrees(2 * math.atan2(400, f))
    assert abs(float(args['fov'][0]) - max(10, min(100, horizontal))) <= .00501
    if file != 'view-angles.json':
        assert row['Model files'], f'Link {name} to its source in model-sources.json'
        totals[file, name] -= 1
        exported.add((pid, heading, pitch, round(zoom, 5)))
assert len(extra) == len(set(extra))
assert set(extra) == original - exported, 'Check for missing or duplicate camera angles'
assert not any(totals.values()), 'Missing or repeated references'
mapped = {file for row in observations for file in row['Model files'].split(', ') if file}
assert mapped == models, sorted(models ^ mapped)
page = (root/'Model-references.md').read_text(encoding='utf-8')
urls = {row['Street View link'] for row in observations}
links = re.findall(r'\]\(([^)]+)\)', page)
for href in links:
    if href.startswith('https:'):
        assert href in urls, href
    elif not href.startswith('#'):
        assert (root/href.split('#')[0]).is_file(), href
for model in models:
    assert f'[{model}]({model})' in page
    label, address = (root/model).read_text(encoding='utf-8').splitlines()[:2]
    assert label.startswith('// Street View source: ') and address.startswith('// https://')
    candidates = [row for row in observations if model in row['Model files'].split(', ')]
    assert any(address == '// ' + row['Street View link'] and
               label == '// Street View source: ' + ' '.join(row['Subject'].split()) + ' (see Street-View.csv)'
               for row in candidates), f'Wrong primary view in {model}'
subprocess.run(['node', root/'qa/references.js'], input=json.dumps(browser_cases), text=True, check=True)
print(len(original), 'different saved settings covered across', len(recorded), 'cameras')
print(dict(classes))
print(len(mapped), 'model files indexed,', len(reviews), 'additional review angles')
print(len(cameras), 'stations and', len(observations), 'directed Street View links verified')
