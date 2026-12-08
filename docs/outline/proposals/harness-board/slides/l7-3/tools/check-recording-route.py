"""实际点击第三节逐字稿与素材，验证单个演示窗口和返回步骤；只读保存记录。"""
from pathlib import Path
from playwright.sync_api import sync_playwright
import json
B='http://127.0.0.1:8841/docs/outline/proposals/harness-board/slides/l7-3/'
O=Path('/tmp/l73-recording-walk');O.mkdir(exist_ok=True)
with sync_playwright() as w:
 browser=w.chromium.launch();c=browser.new_context(viewport={'width':1280,'height':784})
 speaker=c.new_page();speaker.goto(B+'speaker.html');speaker.wait_for_selector('.stage-direction a')
 all_links=speaker.locator('.stage-direction a'); count=all_links.count();log=[];display=None
 for n in range(count):
  a=all_links.nth(n);url=a.get_attribute('href');label=a.inner_text()
  if display is None:
   with c.expect_page() as pop:a.click()
   display=pop.value
  else:a.click()
  display.wait_for_load_state('domcontentloaded')
  if 'product-replay' in url:
   display.wait_for_selector('#course-case');display.wait_for_timeout(100)
   assert display.locator('#course-case').input_value() in url
   case=display.locator('#course-case').input_value()
   if case in ('keywords','catalog') and 'tab=output' in url:
    display.locator('.wf-stage',has_text='执行 SQL').click()
    record=display.evaluate('workflowPanel.events.get(workflowPanel.focusEvent)')
    assert record['stage']=='query_sql'
    assert len(record['output'])==({'keywords':5,'catalog':9}[case])
    display.screenshot(path=str(O/(case+'-sql-output.png')))
   if 'case=t1b' in url:
    if 'tab=input' in url:display.get_by_text('查看完整系统指令',exact=True).click()
    display.get_by_role('button',name='定位 t523 与 t865').click()
    display.screenshot(path=str(O/('t1b-input.png' if 'tab=input' in url else 't1b-output.png')))
  elif 'spec.html' in url:
   assert display.locator('section.current').get_attribute('id')==url.split('#')[-1]
   if 'through=connections' in url:
    assert display.locator('section:visible').count()==6
    assert display.locator('#stage').input_value()=='connections'
    display.screenshot(path=str(O/'spec-revisit.png'))
  elif 'index.html' in url:
   display.wait_for_selector('#'+url.split('#')[-1],state='visible')
  display.wait_for_timeout(60)
  assert len(c.pages)==2,(n,url,len(c.pages))
  assert speaker.url==B+'speaker.html'
  log.append({'label':label,'destination':display.url})
 # 实际使用材料内的返回，而不只检查 href；PPT 和材料仍是同一窗口。
 for path,selector,scene,step in [
  ('materials/spec.html?back=pwork&step=3#evidence','#back','pwork','3'),
  ('materials/data-overview.html#downloads','nav a:first-child','pwork','0'),
  ('materials/product-replay.html#case=t1b&event=10&tab=output','#case-return','pwork','3')]:
  display.goto(B+path);display.locator(selector).click();display.wait_for_selector('#'+scene,state='visible');assert f'step={step}#{scene}' in display.url
 display.goto(B+'materials/data-overview.html#downloads');display.screenshot(path=str(O/'data-fields.png'))
 assert display.locator('code',has_text='robot_type').evaluate('(e)=>e.getBoundingClientRect().height<30')
 (O/'route.json').write_text(json.dumps(log,ensure_ascii=False,indent=2))
 browser.close()
print(f'{count} speaker links in order; one presentation window; material returns passed; screenshots {O}')
