"""Export local camera positions and sanity-check coverage of the two modelled streets."""
from pathlib import Path
import ast
import csv
import re
from math import hypot
root = Path(__file__).resolve().parent
scene = (root / "scene.js").read_text()
controls = (root / "explore.js").read_text()
track = ast.literal_eval(re.search(r'const track=(.+)',scene)[1])
ids = re.search(r"const ids='([^']+)'",scene)[1].split()
queen = ast.literal_eval(controls.split("const queenViews=")[1].split("const refs=")[0])
maloney = [[track[i][1], -track[i][0], name] for i,name in enumerate(ids)]
assert len(set(r[2] for r in maloney+queen)) == len(maloney)+len(queen)
assert f'{len(maloney)+len(queen)} Google Street View' in (root / "template.html").read_text()
with (root / "Camera-positions.csv").open("w",newline="") as f:
    writer = csv.writer(f)
    writer.writerow(["Street","X (metres)","Z (metres)","Street View panorama ID"])
    for street, rows in [("Maloney Drive",maloney),("Queen Street",sorted(queen))]:
        gaps = [hypot(a[0]-b[0],a[1]-b[1]) for a,b in zip(rows, rows[1:])]
        print(street,len(rows),"positions. Largest spacing",round(max(gaps),2),"m")
        for row in rows:
            writer.writerow([street]+row)
stops = ast.literal_eval(re.search(r'const stops=(.+)',controls)[1])
for idx,(x,z,*_) in enumerate(stops):
    if idx != 4:
        assert min(hypot(x-a,z-b) for a,b,_ in maloney+queen) < .02
print(len(stops)-1,"street-level stops aligned with reference positions")

