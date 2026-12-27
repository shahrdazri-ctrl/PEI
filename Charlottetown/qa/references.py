"""Independently check Maps URL arguments against every original observation."""
from collections import Counter
import csv
import json
import math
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

places = read('places.json')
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

observations = rows('Street-View.csv')
seen = set()
for row in observations:
    file, name, index = row['Source file'], row['Subject'], int(row['View number']) - 1
    assert index >= 0 and (file, name, index) not in seen
    seen.add((file, name, index))
    if file == 'places.json':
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
        pitch = 0
        zoom = pick[4] if key == 'points' and len(pick) > 4 else .4
    args = check(row, pid)
    assert float(args['heading'][0]) == heading == float(row['Heading'])
    assert float(args['pitch'][0]) == pitch == float(row['Pitch'])
    assert abs(float(row['Zoom']) - zoom) < 1e-5
    assert 10 <= float(args['fov'][0]) <= 100
    totals[file, name] -= 1
assert not any(totals.values()), 'Missing or repeated references'
print(len(cameras), 'stations and', len(observations), 'directed Street View links verified')
