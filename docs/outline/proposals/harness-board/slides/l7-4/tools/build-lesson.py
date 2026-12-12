#!/usr/bin/env python3
"""P4画面按ppt-route映射独立稿；不修改narration.json。"""
import json
import subprocess
import sys
from html import escape as e
from pathlib import Path
HERE = Path(__file__).resolve().parents[1]
BOARD = HERE.parents[1]
sys.path.insert(0, str(HERE.parent))
sys.path.insert(0, str(HERE.parents[5] / 'tools'))
from course_material_links import load_material_links, material_link
from kit import Lesson
from ppt_visuals import VISUALS
from ppt_locations import attached, slide_scripts


def sources():
    narration = json.loads((HERE/'narration.json').read_text())
    route = json.loads((HERE/'ppt-route.json').read_text())
    return narration, route


def prepare():
    """在门禁前生成配套稿与请求页，正文始终取独立稿。"""
    subprocess.run([sys.executable, str(HERE/'tools/build-evaluation-guide.py')], check=True)
    narration, route = sources()
    scripts, requests = {}, []
    for row in route:
        scripts[row['id']] = slide_scripts(narration, row)
    for item in narration['items']:
        if item['kind'] != '讲述':
            continue
        for s in item['segments']:
            if 'prompt' in s:
                p=s['prompt']; anchor=p['id']
                requests.append(f'<section id="{anchor}"><h2>{e(p["title"])}</h2><p>拟用请求 · 返回同一工程提交</p><button type="button" onclick="copyRequest(this)">复制请求</button><pre>{e(p["text"])}</pre><p role="status"></p></section>')
    (HERE/'script.json').write_text(json.dumps(scripts,ensure_ascii=False,indent=2)+'\n')
    (HERE/'materials/requests.html').write_text('''<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>P4 · 操作请求</title><style>body{max-width:900px;margin:40px auto;padding:0 24px;background:#f5f4ed;color:#243042;font:18px/1.8 system-ui}section{margin:60px 0;scroll-margin-top:16px}pre{white-space:pre-wrap;overflow-wrap:anywhere;background:white;padding:24px;font:16px/1.9 monospace}button{font:inherit;padding:8px 20px}h2{font-size:26px}</style><h1>P4 · 操作请求</h1><p>请求内容来自独立逐字稿。按本轮真实文件绑定输入；这些请求不是已执行记录。</p>'''+''.join(requests)+'''<script>async function copyRequest(b){try{await navigator.clipboard.writeText(b.parentNode.querySelector('pre').textContent);b.parentNode.querySelector('[role=status]').textContent='已复制'}catch(e){b.parentNode.querySelector('[role=status]').textContent='复制失败，请选中请求全文手动复制'}}</script></html>''')
    print('已由独立稿准备PPT配套口播和7个操作请求')


def build():
    narration, route = sources()
    registry = json.loads((BOARD / 'lesson-sources.json').read_text())
    entry = next(entry for entry in registry['lessons'] if BOARD / entry['directory'] == HERE)
    link_source, materials = load_material_links(BOARD, entry)

    def resolve(reference):
        return material_link(link_source, materials, reference, HERE)

    _, request_page = resolve({'ref': 'operation-requests'})
    lesson=Lesson(__file__,'7.3',narration['title'],summary='建立评测，读懂结果，借助 AI 分析与查因，同条件比较后决定采用版本。')
    style='<style>.p4-links{position:relative;margin-top:8px;font:17px/1.7 var(--p-body)}.p4-links a{display:block;margin:8px 0}.p4-links summary{cursor:pointer}body[data-mode=slides] .p4-links summary{padding-block:4px}body[data-mode=slides] .p4-link-list{position:absolute;bottom:100%;right:0;min-width:540px;z-index:50;background:#fffdf8;border:1px solid #a4b3a8;padding:16px 22px;max-height:300px;overflow:auto;box-shadow:0 4px 16px #0002}body[data-mode=scroll] .p4-link-list{padding:12px}body[data-mode=slides] .p4-links{position:absolute;top:var(--slide-materials-top);right:var(--slide-inline-padding);width:max-content;margin:0;z-index:20}body[data-mode=slides] .p4-visual~.p-refs:not(.source-note){position:absolute;top:var(--slide-materials-top);left:var(--slide-inline-padding);max-width:760px;margin:0}body[data-mode=scroll] .p4-art{min-width:650px}body[data-mode=scroll] .p4-visual{overflow-x:auto}@media(max-width:600px){.p4-links{font-size:16px}}</style>'
    for row in route:
        item=narration['items'][row['section']-1]
        links=[]
        for _,s in attached(narration,row):
            links.extend(resolve(m) for m in s.get('materials',[]))
            if 'prompt' in s:links.append((s['prompt']['title'],f'{request_page}#{s["prompt"]["id"]}'))
        links.extend(resolve(m) for m in row.get('links',[]))
        primary = [resolve(m) for m in row.get('primary_links',[])]
        primary_urls = {url for _, url in primary}
        links_by_url = {}
        for label, url in links:
            if url not in primary_urls:
                links_by_url.setdefault(url, label)
        links = [(label, url) for url, label in links_by_url.items()]
        anchors=''.join(f'<a href="{e(url,quote=True)}" target="_blank" rel="noopener">{e(label)}</a>' for label,url in links)
        operation=f'<details class="p4-links"><summary>材料与操作入口</summary><div class="p4-link-list">{anchors}</div></details>' if links else ''
        if primary:
            visible=''.join(f'<a href="{e(url,quote=True)}" target="_blank" rel="noopener">{e(label)}</a>' for label,url in primary)
            operation='<nav class="p4-primary" aria-label="本页讲解材料">'+visible+'</nav>'+operation
        if row['visual']=='question':
            html = '<style>.p4-question>.scene-kicker,.p4-question>.lede,.p4-question .step-status{display:none!important}.p4-question>h2{position:absolute!important;width:1px!important;height:1px!important;overflow:hidden;clip-path:inset(50%)}body[data-mode=slides] .p4-question .scene-content{display:flex;justify-content:center}.p4-question-context{font:30px/1.5 var(--p-body);color:var(--p-muted);text-align:center;margin:0 0 24px!important}.p4-question-text{font:54px/1.35 var(--p-title);text-align:center;margin:0!important}body[data-mode=scroll] .p4-question .scene-content{min-height:280px;display:flex;align-items:center;justify-content:center}@media(max-width:600px){.p4-question-context{font-size:22px}.p4-question-text{font-size:32px}}</style><div class="p4-question-group"><p class="p4-question-context">第一版检索助手已经跑通</p><p class="p4-question-text">和 Coding Agent 一起，靠评测持续迭代</p></div>'
        else:
            html=style+'<style>.p4-primary{display:flex;flex-wrap:wrap;gap:10px;margin-top:14px}.p4-primary a{display:inline-block;border:1px solid #91a496;border-radius:6px;background:#f8fcf5;padding:5px 13px;font:17px/1.5 var(--p-body);color:#315d4c;text-decoration:none}.p4-primary a:hover{background:#dceadd}body[data-mode=slides] .p4-primary{position:absolute;top:var(--slide-materials-top);left:var(--slide-inline-padding);max-width:890px;margin:0}</style><div class="p4-visual">'+VISUALS[row['visual']]()+'</div>'+operation
        refs = []
        for reference in row.get('refs', []):
            label, url = resolve(reference)
            refs.append({'kind': 'read', 'group': reference['group'], 'text': label, 'url': url})
        segment_label = {'segmentLabel': row['segment_label']} if 'segment_label' in row else {}
        lesson.scene(refs=refs,id=row['id'],title=row['title'],segment=item['title'],lead=row['closing'],html=html,steps=row.get('steps') or [row['title']],layout='p4-question' if row['visual']=='question' else '',**segment_label)
    lesson.write()

if __name__=='__main__':
    prepare() if '--prepare' in sys.argv else build()
