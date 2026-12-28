"""Open the production HTML in a blank browser with network access disabled.

Run after npm run offline. The test uses no development server or debug API.
"""
from argparse import ArgumentParser
from pathlib import Path
from time import monotonic
from urllib.parse import parse_qs, urlsplit
import json
import shutil

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
parser = ArgumentParser()
parser.add_argument('--file', type=Path, default=ROOT / 'Charlottetown.html')
parser.add_argument('--source', default='fitzroyBlueRow.js')
parser.add_argument('--out', type=Path, help='Optional screenshot directory')
args = parser.parse_args()
version = json.loads((ROOT / 'package.json').read_text())['version']
if args.out:
    args.out.mkdir(exist_ok=True, parents=True)
html = args.file.read_text(encoding='utf-8')
assert f'name="application-version" content="{version}"' in html, 'Export version mismatch'
assert 'deflate,' in html, 'Missing baked lighting'
assert 'src="./src/main.js"' not in html and 'href="./ui.css"' not in html
requests, errors = [], []


def snap(name):
    if args.out:
        page.screenshot(path=args.out / f'{args.file.stem}-{name}.png')


with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=shutil.which('chromium') or None,
                                 args=['--enable-unsafe-swiftshader'])
    context = browser.new_context(offline=True, viewport={'width': 800, 'height': 465},
                                  device_scale_factor=1)
    page = context.new_page()
    page.set_default_timeout(300000)
    page.on('pageerror', lambda error: errors.append(str(error)))
    page.on('console', lambda msg: errors.append(msg.text[:320]) if msg.type == 'error' else None)
    page.on('request', lambda req: requests.append(req.url[:150])
            if req.url.startswith(('http:', 'https:', 'file:')) else None)
    start = monotonic()
    page.set_content(html, wait_until='domcontentloaded')
    page.wait_for_function("!document.querySelector('#loading') || document.querySelector('#loading.failed')")
    assert not errors, errors
    assert page.locator('#loading').count() == 0, 'The 3D start screen reported an error'
    canvas = page.locator('canvas[data-renderer="THREE.WebGLRenderer"]')
    assert canvas.is_visible() and canvas.get_attribute('data-three-revision')
    assert page.locator('#place').inner_text() == '26 Maloney Drive'
    assert page.evaluate('window.__study === undefined'), 'Use the production build'
    print(f'Opened {version} at 26 Maloney Drive in {monotonic()-start:.1f} s', flush=True)
    snap('first')
    page.locator('#openMap').click()
    page.locator('#sourceToggle').click()
    page.locator('#find').fill(args.source)
    photos = page.locator('#list .sourcePhoto')
    photos.first.wait_for()
    link = urlsplit(photos.first.get_attribute('href'))
    params = parse_qs(link.query)
    assert link.hostname == 'www.google.com' and link.scheme == 'https'
    assert params['map_action'] == ['pano'] and all(params[k] for k in ['pano','heading','pitch','fov'])
    count = photos.count()
    page.locator('#list .sourceChoice').first.click()
    page.evaluate('()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(done)))')
    place = page.locator('#place').inner_text()
    assert place and place != '26 Maloney Drive', 'Choose a second location away from the default view'
    assert page.locator('#distance').inner_text()
    snap('next')
    print(f'{args.source} shows {count} links on its first page. Opened {place} offline.')
    browser.close()
assert not errors, errors
assert not requests, requests
print('No external requests or script errors')
