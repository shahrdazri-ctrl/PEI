"""Export the Street View camera register and check saved viewpoints.
Distances are between observed cameras. They are not road lengths or area coverage.
"""
from pathlib import Path
import csv
import json
import math
import re

root = Path(__file__).resolve().parent
seen = {}
lines = json.loads((root / 'cameras.json').read_text())
places = json.loads((root / 'places.json').read_text())
with (root / 'Camera-positions.csv').open('w', newline='') as f:
    w = csv.writer(f)
    w.writerow(['Street', 'X (metres)', 'Z (metres)', 'Street View panorama ID', 'Street View link'])
    for name, pts in lines.items():
        gaps = []
        for idx, (x, z, pid) in enumerate(pts):
            assert re.fullmatch('[A-Za-z0-9_-]{19,100}', pid) and pid not in seen, (name, pid)
            assert math.isfinite(x) and math.isfinite(z)
            seen[pid] = (x, z, name)
            if idx:
                gaps.append(math.dist((x, z), pts[idx-1][:2]))
            w.writerow([name, x, z, pid, f'https://www.google.com/maps/@?api=1&map_action=pano&pano={pid}'])
        print(name, len(pts), 'positions, largest spacing', round(max(gaps, default=0), 1), 'm')
for name, pid, heading, pitch, fov in places:
    if pid is None:
        continue
    assert pid in seen, name
    assert 0 <= heading < 360 and -90 <= pitch <= 90 and 1 < fov < 120, name
for file in (root/'survey').glob('*.json'):
    data = json.loads(file.read_text())
    for x,z,pid in data['stations']:
        assert pid in seen and math.dist((x,z),seen[pid][:2])<.03, (file,pid)
print('Unique Street View stations', len(seen))
print('Camera presets', sum(bool(p[1]) for p in places))
