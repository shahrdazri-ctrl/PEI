"""Measure an actual local WebGL navigation, including the first rendered frame.

Run node build.js --study --profile first to include CPU stage timestamps.
Normal production builds work too. Times depend on the system and GPU.
"""
from argparse import ArgumentParser
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
import json
from threading import Thread
from pathlib import Path
import shutil
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1]
parser = ArgumentParser()
parser.add_argument('--file', type=Path, default=root / 'qa/test.html')
parser.add_argument('--size', default='800x465')
parser.add_argument('--out', type=Path, default=root / 'qa/frames')
parser.add_argument('--tag', default='startup')
parser.add_argument('--visit', action='append', default=[], help='Study build only, name or view number')
parser.add_argument('--snap', action='store_true')
args = parser.parse_args()
width, height = map(int, args.size.split('x'))
args.out.mkdir(exist_ok=True, parents=True)
stages, errors, frames = [], [], []


def log(msg):
    if msg.type == 'error':
        errors.append(msg.text)
    if msg.text.startswith('Startup '):
        label, ms = msg.text[8:].rsplit(' ', 1)
        stages.append([label, int(ms)])
    if msg.type == 'error' or msg.text.startswith(('Startup ', 'Static batches ')):
        print(msg.text[:245], flush=True)


class Viewer(BaseHTTPRequestHandler):
    """Serve only the specified export over loopback."""

    def do_GET(self):
        if self.path != '/':
            self.send_error(404)
            return
        self.send_response(200)
        self.send_header('Content-Type', 'text/html; charset=utf-8')
        self.send_header('Content-Length', str(args.file.stat().st_size))
        self.end_headers()
        with args.file.open('rb') as src:
            shutil.copyfileobj(src, self.wfile)


with ThreadingHTTPServer(('127.0.0.1', 0), Viewer) as server, sync_playwright() as pw:
    Thread(target=server.serve_forever, daemon=True).start()
    browser = pw.chromium.launch(
        executable_path=shutil.which('chromium') or None,
        args=['--enable-unsafe-swiftshader', '--enable-precise-memory-info'],
    )
    page = browser.new_page(viewport={'width': width, 'height': height}, device_scale_factor=1)
    page.set_default_timeout(180000)
    page.on('pageerror', lambda error: errors.append(str(error)))
    page.on('console', log)
    # Only the local test page is instrumented. Count draws in both colour
    # and depth passes, and measure unresponsiveness independently of Python.
    page.add_init_script("""
        window.bench = {surface: [0, 0], offscreen: [0, 0], longest: 0};
        new PerformanceObserver(batch => {
            for (const item of batch.getEntries()) bench.longest = Math.max(bench.longest, item.duration);
        }).observe({type: 'longtask', buffered: true});
        new MutationObserver(changes => {
            if (bench.ready) return;
            for (const change of changes)
                for (const node of change.removedNodes)
                    if (node.id === 'loading') bench.ready = performance.now();
        }).observe(document, {subtree:true, childList:true});
        const proto = WebGL2RenderingContext.prototype;
        const bound = new WeakMap();
        const bind = proto.bindFramebuffer;
        proto.bindFramebuffer = function(target, buffer) {
            if (target !== this.READ_FRAMEBUFFER) bound.set(this, !!buffer);
            return bind.apply(this, arguments);
        };
        for (const name of ['drawArrays','drawElements','drawArraysInstanced','drawElementsInstanced']) {
            const draw = proto[name];
            proto[name] = function(...args) {
                const pass = bound.get(this) ? bench.offscreen : bench.surface;
                pass[0]++;
                if (args[0]===this.TRIANGLES)
                    pass[1] += args[name.includes('Elements')?1:2] / 3 * (name.endsWith('Instanced')?args.at(-1):1);
                return draw.apply(this, args);
            };
        }
    """)
    page.goto(f'http://127.0.0.1:{server.server_port}/', wait_until='domcontentloaded')
    page.wait_for_function('window.bench.ready > 0')
    for i, view in enumerate([None, *args.visit]):
        data = page.evaluate("""async view => {
            const start = view === null ? 0 : performance.now();
            if (view !== null) {
                bench.surface = [0, 0];
                bench.offscreen = [0, 0];
                if (/^[0-9]+$/.test(view)) window.__study.jump(+view);
                else window.__study.goToName(view);
                await new Promise(done => requestAnimationFrame(() => requestAnimationFrame(done)));
            }
            const canvas = document.querySelector('canvas[data-three-revision]');
            return {view, ms:Math.round((view===null?bench.ready:performance.now())-start),
                longest:bench.longest, JSHeapMiB:Math.round(performance.memory.usedJSHeapSize/1048576),
                width:canvas.width,height:canvas.height,revision:canvas.dataset.threeRevision,
                surface:bench.surface,offscreen:bench.offscreen,
                detail:window.__study?.detail(), status:window.__study?.status()};
        }""", view)
        if args.snap:
            page.screenshot(path=args.out / f'{args.tag}-{i}.png')
        print(data, flush=True)
        assert data['surface'][1] > 10000, data
        frames.append(data)
    browser.close()
    server.shutdown()

report = {'stages': stages, 'frames': frames, 'errors': errors}
(args.out / (args.tag + '.json')).write_text(json.dumps(report, indent=2) + '\n')
assert not errors, errors
