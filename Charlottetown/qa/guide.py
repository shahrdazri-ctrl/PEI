"""Test the self-contained field guide in Chromium without external requests."""
from argparse import ArgumentParser
import csv
from pathlib import Path
import shutil
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]


def read(name):
    with (ROOT / name).open(encoding='utf-8', newline='') as f:
        return list(csv.DictReader(f))


def check(page, args):
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))
    page.on('request', lambda request: errors.append(request.url[:150]))
    page.set_content(args.file.read_text(encoding='utf-8'), wait_until='load', timeout=90000)
    register = read('Street-View.csv')
    photos = read('continuation/Views.csv')
    direct = {r['Street View link'] for r in register + photos + read('Camera-positions.csv')}
    urls = page.locator('article a[href^="https://www.google.com/"]').evaluate_all(
        "all=>all.map(a=>a.href)")
    assert set(urls) <= direct and all(r['Street View link'] in urls for r in photos)
    invalid = page.evaluate("""() => [...document.querySelectorAll('a[href^="#"]')]
        .filter(a=>!document.getElementById(a.hash.substring(1))).map(a=>a.hash)""")
    assert not invalid, invalid
    assert page.evaluate("""() => document.images.length >= 12 &&
        [...document.images].every(i=>i.naturalWidth>0 && i.src.startsWith('data:image/'))""")

    def shot(tag):
        if args.out:
            page.screenshot(path=args.out / (tag + '.png'))

    def chapter(key):
        page.locator(f'#chapters a[href="#{key}"]').click()
        page.locator(f'article#{key}').wait_for()
        assert page.locator('article:visible').count() == 1
        assert page.evaluate('document.body.scrollWidth<=innerWidth+1'), key
        assert page.locator('#chapters [aria-current]').get_attribute('href') == '#' + key

    for width, height, tag in [(1320, 940, 'guide'), (390, 844, 'guide-phone')]:
        page.set_viewport_size({'width': width, 'height': height})
        chapter('project')
        assert page.locator('#chapters').evaluate("e => e.scrollWidth <= e.clientWidth+1")
        shot(tag+'-tour')
        chapter('handoff')
        shot(tag+'-handoff')
        if width > 850:
            page.locator('#topics a[href="#handoff-release-checklist"]').click()
            assert page.locator('#handoff-release-checklist').bounding_box()['y'] < 100
        chapter('next')
        if width < 500:
            assert page.locator('#next table.labelled').evaluate_all(
                "all => all.every(t=>t.scrollWidth<=innerWidth)")
        chapter('photos')
        assert page.locator('#photos table a').count() == len(photos)
        chapter('index')
        page.locator('.examples button').get_by_text('blueHouse.js', exact=True).click()
        assert page.locator('#results section').count() == 32
        shot(tag+'-search')
        for file in ['blueHouse.js', 'adlReceiving.js', 'adlWindows.js']:
            page.fill('#query', file)
            expected = [r for r in register if file in r['Model files'].split(', ')]
            for _ in range(1, (len(expected)+31)//32):
                page.click('#more')
            assert not page.locator('#more').is_visible()
            values = page.locator('#results section').evaluate_all("""all=>all.map(el=>[
                el.querySelector('.actions a').href,el.querySelector('details code').textContent])""")
            assert values == [[r['Street View link'], r['Model view']] for r in expected]
        page.fill('#query', 'a nonexistent feature')
        assert not page.locator('#results section').count()
        page.fill('#query', 'Gutter west')
        assert page.locator('#results h3').first.inner_text() == 'Gutter west'
        page.fill('#query', expected[0]['Street View link'])
        assert page.locator('#results .actions a').first.get_attribute('href') == expected[0]['Street View link']
        assert page.evaluate('document.body.scrollWidth<=innerWidth+1')
    page.emulate_media(media='print')
    assert page.locator('article:visible').count() == 4
    assert not errors, errors
    print(len(urls), 'photo citations and', len(register), 'searchable rows, desktop and phone, no network')


if __name__ == '__main__':
    ap = ArgumentParser(description=__doc__)
    ap.add_argument('--out', type=Path)
    ap.add_argument('--file', type=Path, default=ROOT/'Field-Guide.html')
    args = ap.parse_args()
    if args.out:
        args.out.mkdir(exist_ok=True, parents=True)
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=shutil.which('chromium') or None)
        try:
            page = browser.new_page(offline=True)
            page.set_default_timeout(9000)
            check(page, args)
        finally:
            browser.close()
