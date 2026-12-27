"""Render the built file locally and exercise street-level controls.
Run with a Playwright installation and a WebGL 2 capable Chromium.
"""
from pathlib import Path
from playwright.sync_api import sync_playwright
import argparse,json,shutil,time
root=Path(__file__).absolute().parent.parent
parser=argparse.ArgumentParser()
parser.add_argument('stops',nargs='*',default=['1','2','4','0','5'])
parser.add_argument('--size',default='960x575')
parser.add_argument('--tag',default='check')
parser.add_argument('--out',type=Path,default=root/'qa'/'frames')
parser.add_argument('--file',type=Path,default=root/'Charlottetown.html')
parser.add_argument('--hour',type=float)
parser.add_argument('--clean',action='store_true')
parser.add_argument('--smoke',action='store_true')
parser.add_argument('--compare',action='store_true')
parser.add_argument('--url')
args=parser.parse_args()
args.out.mkdir(exist_ok=True,parents=True)
width,height=map(int,args.size.split('x'))
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=shutil.which('chromium') or None,args=['--enable-unsafe-swiftshader','--disable-background-timer-throttling'])
 t=b.new_page(viewport={'width':width,'height':height},device_scale_factor=1)
 t.set_default_timeout(130000)
 errors=[]
 def err(e):
  errors.append(str(e))
  print('ERROR',e)
 def log(e):
  if e.type=='error':err(e.text)
  elif 'GPU stall' not in e.text:print(e.type,e.text[:230])
 t.on('pageerror',err);t.on('console',log)
 start=time.perf_counter()
 print('Loading',args.file)
 if args.url:t.goto(args.url)
 else:t.set_content(args.file.read_text())
 t.wait_for_selector('#loading',state='detached')
 print('ready', round(time.perf_counter()-start,3),'s')
 if args.hour is not None:
  t.locator('#hour').evaluate("(el,t)=>{el.value=t;el.dispatchEvent(new Event('input'))}",args.hour)
 def snap(i):
  t.evaluate('async()=>{await new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(done)))}')
  if args.clean:t.evaluate("()=>document.body.classList.add('clean')")
  t.screenshot(path=args.out/(args.tag+str(i)+'.jpg'),quality=94)
  if args.clean:t.evaluate("()=>document.body.classList.remove('clean')")
  print(i,round(time.perf_counter()-start,3),t.evaluate('()=>window.__study?.status()'))
 def go(i):
  if str(i) not in ('2','4'):t.locator('#openMap').click()
  t.locator(f'button[data-s="{i}"]:visible').first.click()
 for i in args.stops:
  if i.isnumeric():go(i)
  elif i.startswith('!'):
   t.evaluate('p=>window.__study.lookAt(...p)',list(map(float,i[1:].split(','))))
  elif i.startswith('@'):
   t.evaluate('p=>window.__study.goToName(p)',i[1:])
  else:raise ValueError(i)
  snap(i)
 if args.smoke:
  t.locator('#live').click();t.wait_for_timeout(1250)
  assert t.locator('#live').get_attribute('aria-pressed')=='true'
  t.locator('#live').click()
  t.locator('#play').click();t.wait_for_timeout(500);t.locator('#play').click()
  t.locator('#info').click();t.locator('#close').click()
  t.keyboard.down('w');t.wait_for_timeout(220);t.keyboard.up('w')
  t.mouse.move(width//2,height//2);t.mouse.down();t.mouse.move(width//2+89,height//2+16);t.mouse.up()
  t.set_viewport_size({'width':390,'height':844})
  t.locator('[data-s="2"]').first.click();snap('mobile')
  t.locator('[data-s="4"]').first.click();snap('portrait')
 if args.compare:
  go(0)
  t.locator('#compare').click()
  t.wait_for_timeout(3600)
  print(t.frames[1].locator('body').inner_text()[:150])
  assert 'Google Maps' in t.frames[1].locator('body').inner_text()
  t.locator('#back').click()
  assert t.locator('#viewer').is_hidden()
 b.close()
 if errors:raise RuntimeError(errors)
 print('Passed')
