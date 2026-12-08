"""按录制顺序检查 PPT、口播与材料；只读保存记录，不调用模型。"""
from pathlib import Path
import json
from playwright.sync_api import sync_playwright
HERE=Path(__file__).resolve().parents[1]
BASE='http://127.0.0.1:8841/docs/outline/proposals/harness-board/slides/l7-3/'
OUT=Path('/tmp/l73-synchronized');OUT.mkdir(exist_ok=True)
script=json.loads((HERE/'script.json').read_text())
mapping=json.loads((HERE/'recording-map.json').read_text())
board=json.loads((HERE.parents[1]/'plan.json').read_text())
items={i['id']:i for p in board['parts'] for i in p['items']}
for row in mapping:
 for paragraph in items[row['board']]['segments'][row['segment']]['text']:
  assert paragraph in script[row['scene']][row['step']],row
assert len(mapping)==43 and sum(len(v) for v in script.values())==23
assert all(s.startswith('【操作提示｜') for values in script.values() for s in values)
with sync_playwright() as pw:
 b=pw.chromium.launch();page=b.new_page(viewport={'width':1280,'height':784})
 errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
 page.goto(BASE+'index.html?mode=slides#p01');page.wait_for_selector('#p01',state='visible')
 scenes=page.evaluate('window.lesson.scenes.map(s=>({id:s.id,steps:s.steps.length,script:s.script}))')
 for scene in scenes:
  assert scene['script']==script[scene['id']]
  page.goto(BASE+'index.html?mode=slides&step=0#'+scene['id']);page.wait_for_selector('#'+scene['id'],state='visible');page.evaluate('document.fonts.ready')
  for step in range(scene['steps']):
   if step:page.keyboard.press('ArrowRight')
   page.wait_for_timeout(3000);page.screenshot(path=str(OUT/f"{scene['id']}-{step}.png"))
   if scene['id']=='pconditions':
    for k in range(3):
     el=page.locator(f'#pconditions .dw [data-query-result="{k}"]')
     assert el.evaluate('(e)=>!e.closest(".x-off")')==(step==k*2+1),(step,k)
    for part,expected in [('generated',3),('verified',5)]:
     el=page.locator(f'#pconditions .dw [data-query-callout="{part}"]')
     assert el.evaluate('(e)=>!e.closest(".x-off")')==(step==expected)
 page.goto(BASE+'index.html?mode=slides&step=2#pinterfaces');page.wait_for_timeout(1800)
 page.locator('#pinterfaces .x-full-btn').click();page.wait_for_timeout(1000)
 moving=page.locator('.x-full-layer [data-tf]');start=moving.evaluate('(e)=>getComputedStyle(e).transform')
 page.keyboard.press('ArrowRight');page.wait_for_timeout(120)
 mid=moving.evaluate('(e)=>({matrix:getComputedStyle(e).transform,active:e.getAnimations().length})')
 page.wait_for_timeout(1800);end=moving.evaluate('(e)=>getComputedStyle(e).transform')
 assert mid['active'] and start!=mid['matrix']!=end
 page.screenshot(path=str(OUT/'pinterfaces-full-3.png'))
 page.keyboard.press('ArrowLeft');page.wait_for_timeout(1000)
 assert moving.evaluate('(e)=>getComputedStyle(e).transform')==start
 page.keyboard.press('Escape');assert page.locator('#pinterfaces .dw').is_visible()
 for alias,scene,step in [('p03','psummary',0),('ppatterns','psummary',0),('pcheck','pinterfaces',4),('pbuild','pinterfaces',6)]:
  page.goto(BASE+'index.html?mode=slides#'+alias);page.wait_for_timeout(300)
  assert page.evaluate('location.hash')=='#'+scene
  assert page.evaluate('Number(new URLSearchParams(location.search).get("step")||0)')==step
  assert page.locator('#'+scene).is_visible()
 for n,stage in enumerate(['requirements','g1','values','work','evidence','connections','checks']):
  page.goto(BASE+f'materials/spec.html?back=pwork&step=3#{stage}')
  assert page.locator('section:visible').count()==n+1
  assert page.locator('section.current').get_attribute('id')==stage
 page.screenshot(path=str(OUT/'spec-checks.png'));page.locator('#back').click();page.wait_for_selector('#pwork',state='visible')
 assert 'step=3#pwork' in page.url
 for case,event,step in [('literal',1,1),('keywords',0,3),('catalog',0,5),('t1b',10,3)]:
  page.goto(BASE+f'materials/product-replay.html#case={case}&event={event}&tab=input');page.wait_for_selector('#course-case');page.wait_for_timeout(300)
  assert page.locator('#course-case').input_value()==case
  if case=='t1b':
   assert page.evaluate('workflowPanel.events.get(workflowPanel.focusEvent).stage')=='prepare_judge'
   assert all(t in page.locator('.wf-payload').inner_text() for t in ['t523','t865'])
   page.screenshot(path=str(OUT/'t1b-input.png'))
  page.locator('.wf-tabs button',has_text='输出').click()
  if case=='t1b':
   assert all(t in page.locator('.wf-payload').inner_text() for t in ['yes','no'])
   page.screenshot(path=str(OUT/'t1b-output.png'))
  expected='pwork' if case=='t1b' else 'pconditions'
  assert page.locator('#case-return').get_attribute('href').endswith(f'step={step}#{expected}')
  page.locator('#case-return').click();page.wait_for_selector('#'+expected,state='visible')
 page.goto(BASE+'speaker.html');page.wait_for_selector('.stage-direction')
 assert page.locator('.stage-direction').count()==43
 links=page.locator('.stage-direction a').evaluate_all('(es)=>es.map(e=>e.href)');assert len(links)>=35
 for link in sorted(set(url.split('#')[0] for url in links)):
  response=page.request.get(link);assert response.status==200,(response.status,link)
 page.screenshot(path=str(OUT/'speaker-start.png'))
 page.goto(BASE+'index.html');page.wait_for_selector('.dw-reading-frames')
 assert page.locator('.dw-reading-frames figure').count()==23
 assert page.locator('.dw-reading-frames [data-tf],.dw-reading-frames [data-cams]').count()==0
 page.set_viewport_size({'width':390,'height':844})
 for file in ['index.html','speaker.html','materials/spec.html#evidence']:
  page.goto(BASE+file);page.wait_for_timeout(300)
  assert page.evaluate('document.documentElement.scrollWidth<=innerWidth'),file
 assert not errors,errors
 b.close()
print('5 pages / 23 states; 43 segments; staged SPEC; product inputs/outputs; fullscreen/back; mobile. Screenshots:',OUT)
