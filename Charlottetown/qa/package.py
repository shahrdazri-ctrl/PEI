"""Package the current viewer, authored sources, measurement files and field guide."""
import argparse
from pathlib import Path
import subprocess
import sys
from zipfile import ZIP_DEFLATED, ZipFile

ROOT = Path(__file__).resolve().parents[1]
PATTERNS = (
    '*.js', '*.json', '*.html', '*.css', '*.md', '*.txt', '*.py', '*.jpg', '*.csv',
    'street-view/*.csv', 'street-view/README.md', 'assets/*', 'src/*.js',
    'qa/*.js', 'qa/*.py', 'qa/*.json', 'measurements/*.json', 'measurements/*.csv', 'survey/*.json',
    'continuation/*.json', 'continuation/*.csv', 'continuation/*.md', 'continuation/*.js',
    'continuation/*.py', 'continuation/*.html', 'continuation/*.css',
    'guide/*.jpg', 'guide/*.js', 'guide/*.css', 'guide/*.py',
)
SCRATCH = {'survey.py', 'survey.json', 'inspect.js', 'assets/leafy_grass.jpg', 'assets/roof_slates_02.jpg'}
REQUIRED = {
    'Charlottetown.html', 'assets/local-light.webp', 'assets/observations.json', 'assets/contact.webp',
    'assets/ao.bin', 'assets/pavement.webp', 'Camera-positions.csv', 'Street-View.csv',
    'Parked-vehicles.csv', 'parkingIndex.js', 'street-view/README.md', 'street-view/maloney-drive.csv',
    'model-sources.json', 'view-angles.json', 'survey-frames.json', 'Model-references.md',
    'measurements/fitzroy-grade.csv', 'measurements/cumberland-165-ground.csv',
    'README.md', 'PROJECT.md', 'HANDOFF.md', 'guide/home.jpg', 'guide/receiving.jpg',
    'guide/after-f02.jpg', 'guide/after-f03.jpg', 'guide/after-west.jpg', 'guide/after-y08.jpg',
    'continuation/kent.py', 'continuation/kent-west.json', 'continuation/north.py', 'continuation/north-wall.json', 'Field-Guide.html',
    'guide/before-f02.jpg', 'guide/before-f03.jpg', 'guide/build.py', 'guide/reader.js',
    'guide/print.css', 'qa/parking-starts.json', 'continuation/README.md', 'continuation/index.html', 'continuation/review.py',
    'continuation/Photos.md', 'continuation/Views.csv', 'continuation/Picks.csv',
    'continuation/Fits.csv', 'qa/notebook.py', 'qa/handoff.py', 'qa/guide.py',
    'index.html', 'source.js', 'src/sourceDirectory.js', 'src/main.js', 'src/daylight.js',
    'src/lighting.js', 'THREE-LICENSE.txt', 'package-lock.json',
}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--output', type=Path, default=ROOT.parent / 'Charlottetown-Source.zip')
    args = parser.parse_args()
    for script in ('coverage.py', 'continuation/review.py'):
        subprocess.run([sys.executable, ROOT / script, '--check'], check=True)
    subprocess.run([sys.executable, ROOT / 'continuation/kent.py'], check=True)
    files = {p.relative_to(ROOT).as_posix() for pattern in PATTERNS
             for p in ROOT.glob(pattern) if p.is_file()} - SCRATCH
    missing = REQUIRED - files
    if missing:
        raise SystemExit('Missing release files: ' + ', '.join(sorted(missing)))
    with ZipFile(args.output, 'w', ZIP_DEFLATED, compresslevel=8) as out:
        for name in sorted(files):
            out.write(ROOT / name, 'Charlottetown/' + name)
    with ZipFile(args.output) as out:
        assert out.testzip() is None
        names = set(out.namelist())
        assert names == {'Charlottetown/' + name for name in files}
        for folder in ('measurements', 'continuation', 'guide'):
            for path in (ROOT / folder).iterdir():
                if path.is_file() and path.suffix in ('.csv', '.json', '.md', '.js', '.py', '.html', '.css', '.jpg'):
                    assert 'Charlottetown/' + path.relative_to(ROOT).as_posix() in names, path
        print(len(names), 'files packaged', args.output.stat().st_size, 'bytes')


if __name__ == '__main__':
    main()
