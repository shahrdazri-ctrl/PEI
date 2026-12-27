"""Package the runtime, current source tree and QA tools, excluding scratch data."""
import argparse
import subprocess
import sys
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile
root = Path(__file__).resolve().parents[1]
parser = argparse.ArgumentParser()
parser.add_argument('--output',type=Path,default=root.parent/'Charlottetown-Source.zip')
args=parser.parse_args()
subprocess.run([sys.executable, root/'coverage.py', '--check'], check=True)
files = set()
for pattern in ('*.js','*.json','*.html','*.css','*.md','*.txt','*.py','*.jpg','*.csv','street-view/*.csv','street-view/README.md','assets/*','src/*.js','qa/*.js','qa/*.py','measurements/*.json','survey/*.json'):
    files.update(f for f in root.glob(pattern) if f.is_file())
for name in ['survey.py','survey.json','inspect.js','assets/leafy_grass.jpg','assets/roof_slates_02.jpg']:
    files.discard(root/name)
for name in ['Charlottetown.html','assets/local-light.webp','assets/observations.json','assets/contact.webp','assets/ao.bin','assets/pavement.webp','Camera-positions.csv','Street-View.csv','Parked-vehicles.csv','parkingIndex.js','street-view/README.md','street-view/maloney-drive.csv','model-sources.json','view-angles.json','survey-frames.json','Model-references.md','README.md','index.html','source.js','src/sourceDirectory.js','src/main.js','src/daylight.js','src/lighting.js','THREE-LICENSE.txt','package-lock.json']:
    assert root/name in files,name
with ZipFile(args.output,'w',ZIP_DEFLATED,compresslevel=8) as out:
    for f in sorted(files):
        out.write(f,'Charlottetown/'+f.relative_to(root).as_posix())
with ZipFile(args.output) as out:
    assert out.testzip() is None
    print(len(out.namelist()),'files packaged',args.output.stat().st_size,'bytes')
