"""Test all continuation links, observed rows, scale and phone layout locally.

No Google request is sent. The single embed navigation is intercepted.
"""
from argparse import ArgumentParser
import csv
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import json
from pathlib import Path
import shutil
from threading import Thread

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]


class Static(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def rows(name):
    with (ROOT / 'continuation' / name).open(encoding='utf-8', newline='') as stream:
        return list(csv.DictReader(stream))


def check(page, base, out):
    errors, external = [], []
    page.on('pageerror', lambda e: errors.append(str(e)))

    def intercept(route):
        if route.request.url.startswith(base):
            route.continue_()
        else:
            external.append(route.request.url)
            route.fulfill(status=200, content_type='text/html', body='<body>Test frame</body>')

    page.route('**/*', intercept)
    page.goto(base+'continuation/#F02')
    page.locator('#frame option[value="F02"]').wait_for(state='attached')
    page.wait_for_function("document.querySelector('#n').textContent.length > 0")
    assert page.locator('#error').is_hidden()
    frames, picks = rows('Views.csv'), rows('Picks.csv')
    assert page.locator('#frame option').count() == len(frames)
    if out:
        page.screenshot(path=out/'notebook.png', full_page=True)
    for f in frames:
        key = f['Frame']
        page.select_option('#frame', key)
        assert page.locator('#key').text_content() == key
        assert page.locator('#maps').get_attribute('href') == f['Street View link'], key
        expected = f['Model view']
        assert page.locator('#model').is_visible() == bool(expected)
        if expected:
            assert page.locator('#model').get_attribute('href') == '../Charlottetown.html'+expected
        p = [r for r in picks if r['Frame'] == key]
        assert int(f['Picks']) == len(p) == page.locator('#marks .dot').count()
        # Exercise every row without scrolling the window for each one.
        actual = page.locator('#list button').evaluate_all("""buttons=>buttons.map(b=>{
           b.click()
           return JSON.parse(document.querySelector('#row').textContent)
        })""")
        assert actual == [[float(r[k]) for k in ('Station index','Heading','Pixel X','Pixel Y','Zoom','Pitch')]
                          for r in p], key
    assert not external, external
    page.select_option('#frame','F02')
    for width in (1320, 390):
        page.set_viewport_size({'width':width,'height':900})
        page.wait_for_function("Math.abs(document.querySelector('#viewport').getBoundingClientRect().width-document.querySelector('.aperture').clientWidth)<1")
        assert page.evaluate('document.body.scrollWidth<=innerWidth'), width
        page.click('#pick')
        box = page.locator('#measure').bounding_box()
        page.mouse.click(box['x']+box['width']*.25, box['y']+box['height']*.4)
        click = json.loads(page.locator('#row').text_content())
        assert click[:2] == [2,328] and click[4:] == [.871,1]
        assert abs(click[2]-210) <= 1 and abs(click[3]-196) <= 1, click
        if out and width == 390:
            page.screenshot(path=out/'notebook-mobile.png',full_page=True)
        page.click('#pick')
    page.click('#load')
    page.wait_for_function("document.querySelector('#pano').src.includes('google.com/maps/embed')")
    page.frame_locator('#pano').get_by_text('Test frame').wait_for()
    assert len(external)==1 and '!1sDRyEcBTgyutilY5xygO3WQ!' in external[0]
    assert external[0].endswith('!3f328!4f1!5f0.871')
    page.click('#next')
    assert page.locator('#pano').is_hidden()
    assert page.locator('#key').text_content()=='F03' and not errors, errors
    print(f'Checked {len(frames)} angles and {len(picks)} pick rows, desktop and phone, no live photo requests.')


if __name__ == '__main__':
    cli = ArgumentParser(description=__doc__)
    cli.add_argument('--out',type=Path)
    args = cli.parse_args()
    if args.out:
        args.out.mkdir(exist_ok=True,parents=True)
    with ThreadingHTTPServer(('127.0.0.1',0), partial(Static,directory=str(ROOT))) as server, sync_playwright() as pw:
        Thread(target=server.serve_forever,daemon=True).start()
        browser = pw.chromium.launch(executable_path=shutil.which('chromium') or None)
        try:
            page = browser.new_page(viewport={'width':1320,'height':900})
            page.set_default_timeout(8000)
            check(page, f'http://127.0.0.1:{server.server_port}/', args.out)
        finally:
            browser.close()
            server.shutdown()
