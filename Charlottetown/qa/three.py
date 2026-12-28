"""Verify the Vite modules, real WebGL draw calls, and overhead cameras."""
import argparse
from pathlib import Path
import shutil
import time
from playwright.sync_api import sync_playwright

parser=argparse.ArgumentParser()
parser.add_argument('--url',default='http://127.0.0.1:5173/')
parser.add_argument('--out',type=Path,default=Path(__file__).parent/'frames')
parser.add_argument('--tag',default='Three')
args=parser.parse_args()
args.out.mkdir(exist_ok=True,parents=True)
with sync_playwright() as pw:
    start=time.perf_counter()
    browser=pw.chromium.launch(executable_path=shutil.which('chromium') or None,args=['--enable-unsafe-swiftshader'])
    page=browser.new_page(viewport={'width':960,'height':575})
    page.set_default_timeout(180000)
    errors=[]
    page.on('response',lambda response: errors.append((response.status,response.url)) if response.status>=400 else None)
    page.on('pageerror',lambda e: (errors.append(str(e)),print('Runtime error',e,flush=True)))
    page.on('console',lambda msg:print(msg.type,msg.text[:210],flush=True) if msg.type in ['warning','error'] else None)
    page.goto(args.url)
    page.wait_for_selector('#loading',state='detached')
    data=page.evaluate("""async()=>{
       // Match Vite's timestamped module URL after a live reload. Importing
       // the bare path again starts a second renderer on the same controls.
       const entry=document.querySelector('script[type="module"][src*="src/main.js"]')
       const {city}=await import(entry.src)
       if(document.querySelectorAll('canvas[data-renderer]').length!==1)throw Error('Duplicate renderer')
       const {scene,renderer,camera,routes,jump}=await city
       window.testCity={scene,renderer,camera,jump}
       return {revision:renderer.domElement.dataset.threeRevision,scene:scene.isScene,renderer:renderer.isWebGLRenderer,
         camera:camera.isPerspectiveCamera,calls:renderer.info.render.calls,triangles:renderer.info.render.triangles,
         roads:new Set(Object.values(routes).map(route=>route.name)).size}
    }""")
    print('Three.js',data,round(time.perf_counter()-start,2),flush=True)
    assert data['revision'] and data['scene'] and data['renderer'] and data['camera']
    assert data['calls']>10 and data['triangles']>10000 and data['roads']>=12

    def snap(i,name):
        stats=page.evaluate("""async i=>{
          const {renderer,camera,jump}=window.testCity
          if(i!==null)jump(i)
          await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))
          return [renderer.info.render.calls,renderer.info.render.triangles,...camera.position.toArray()]
        }""",i)
        print(name,stats,round(time.perf_counter()-start,2),flush=True)
        page.screenshot(path=args.out/(args.tag+name+'.jpg'),quality=94)

    snap(None,'Home')
    snap(4,'Wide')
    page.set_viewport_size({'width':390,'height':844})
    snap(4,'Portrait')
    page.set_viewport_size({'width':960,'height':575})
    snap(99,'Court')
    assert not errors,errors
    browser.close()
    print('Passed')
