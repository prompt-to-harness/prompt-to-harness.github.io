#!/usr/bin/env python3
"""Build the single chapter 7 narration page without rebuilding or editing PPTs.

The existing JSON files remain the only transcript sources. The synced course-prep
template supplies the view; no transcript is read from a generated speaker.html.
"""
import hashlib
import json
import re
from html import escape, unescape
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urljoin

ROOT = Path(__file__).resolve().parents[1]
BOARD = ROOT / 'docs/outline/proposals/harness-board'
BASE = '/' + str(BOARD.relative_to(ROOT)) + '/'


def read(path):
    return json.loads(path.read_text())


def deck_data(directory):
    return json.loads((directory / 'lesson.js').read_text().removeprefix('window.lesson = ').strip().removesuffix(';'))


def plain(value):
    return unescape(re.sub('<[^>]+>', '', value))


class Links(HTMLParser):
    def __init__(self):
        super().__init__(); self.links = []; self.current = None

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == 'a' and attrs.get('href'):
            self.current = {'url': attrs['href'], 'label': ''}

    def handle_data(self, data):
        if self.current is not None:
            self.current['label'] += data

    def handle_endtag(self, tag):
        if tag == 'a' and self.current is not None:
            self.links.append(self.current); self.current = None


def material_links(scene, base):
    parser = Links(); parser.feed(scene.get('html', '') + scene.get('notes', ''))
    result = parser.links + [{'label': r['text'], 'url': r['url']} for r in scene.get('refs', [])]
    seen = set(); output = []
    for item in result:
        if item['url'].startswith(('javascript:', '#')):
            continue
        url = urljoin(base, item['url'])
        if url not in seen:
            output.append({'label': plain(item['label']).strip() or url, 'url': url}); seen.add(url)
    return output


def blocks_for_text(text):
    return re.split(r'\n\s*\n|\n(?=【)|(?<=】)\n', text)


def make_data():
    registry = read(BOARD / 'lesson-sources.json')
    data = {'title': '第七课 · 讲述页', 'parts': [], 'decks': {}, 'pptPlan': {'pages': []}}
    sources = {}; audit = {'sources': {}, 'parts': {}, 'ppt': {}}

    def script(text, file, pointer, ident, frozen=False):
        assert ident not in sources
        entry_source = {'text': text, 'file': str(file.relative_to(ROOT)), 'pointer': pointer, 'mtime': int(file.stat().st_mtime * 1000)}
        if frozen:
            entry_source['frozen'] = True
        sources[ident] = entry_source
        return {'type': 'script', 'ref': ident}

    for entry in registry['lessons']:
        number = entry['number']; pid = entry['id']; directory = BOARD / entry['directory']
        frozen = bool(entry.get('frozen', False))
        base = BASE + entry['directory'] + '/'; source = BOARD / entry['narration_source']
        lesson = deck_data(directory); scenes = lesson['scenes']; scripts = read(source)
        audit['sources'][str(source.relative_to(ROOT))] = hashlib.sha256(source.read_bytes()).hexdigest()
        audit['ppt'][str((directory/'lesson.js').relative_to(ROOT))] = hashlib.sha256((directory/'lesson.js').read_bytes()).hexdigest()
        data['decks'][number] = {'section': number, 'url': base+'index.html', 'pages': [{'id': s['id'], 'steps': s.get('steps', [])} for s in scenes]}
        part = {'id': pid, 'number': number, 'title': entry['title'], 'groups': []}
        data['parts'].append(part)
        scene_by_id = {s['id']: s for s in scenes}
        for scene in scenes:
            data['pptPlan']['pages'].append({'id': scene['id'], 'section': number, 'frames': entry['title'], 'content': plain(scene['title']), 'progression': ' → '.join(scene.get('steps', []))})

        def location(scene, step, label='当前画面：PPT'):
            return {'type': 'location', 'text': label, 'ppt': {'section': number, 'id': scene, 'step': step}}

        def preview(url, label):
            return {'type': 'preview', 'label': label, 'url': url}

        def ppt_url(scene, step):
            return base + f'index.html?mode=slides&step={step}#{scene}'

        if pid == 'P4':
            part['preparation'] = '\n\n'.join(scripts['preparation'])
            for item in scripts['items']:
                group = {'id': item['id'], 'title': item['title'], 'segments': []}
                part['groups'].append(group)
                if item['kind'] == '跟做':
                    group['content'] = '\n\n'.join(item['text'])
                    continue
                group['effect'] = item['content']
                if item.get('pending'): group['limits'] = item['pending']
                for si, segment in enumerate(item['segments']):
                    view = segment['view']; page = view['page']; current = view['kind'] == 'ppt'
                    page_number = next(i+1 for i,s in enumerate(scenes) if s['id'] == page)
                    def replacement(m):
                        index = next(i+1 for i,s in enumerate(scenes) if s['id'] == m[1])
                        return f'PPT 第{index:02}页《{plain(scene_by_id[m[1]]["title"])}》'
                    direction = re.sub(r'\{\{([a-z0-9]+)\}\}', replacement, segment['screen'])
                    blocks = [location(page, 0, '当前画面：PPT' if current else f'当前画面：{view["label"]}；以下 PPT 是材料入口'),
                              {'type': 'operation', 'text': f'【操作 {si+1}｜{segment["mode"]}】{direction}'}]
                    materials = [{'label': m['label'], 'url': urljoin(base,m['href'])} for m in segment.get('materials', [])]
                    exact = None
                    if segment.get('snapshot_stop'):
                        exact = '/ai-coding-resources/research/harness-engineering/case-audit-20261102/inspect-view-20261101/recording.html?stop='+segment['snapshot_stop']
                    fixed = {'P4-1-4':'materials/evaluation.html#D01-raw','P4-1-verify':'materials/evaluation.html#D01-raw','P4-1-verify-sql':'materials/ranking.html#overview','P4-1-verify-result':'materials/ranking.html#comparison','P4-1-verify-partial':'materials/evaluation.html#D33-expected'}
                    if segment['id'] in fixed: exact = base + fixed[segment['id']]
                    if exact: materials.insert(0,{'label':view['label'], 'url':exact})
                    if materials: blocks.append({'type':'materials','items':materials})
                    if segment.get('note'): blocks.append({'type':'note','text':segment['note']})
                    if segment.get('prompt'):
                        prompt = segment['prompt']; blocks.append({'type':'prompt','label':'拟用请求 · '+prompt['title'], 'purpose':'交给 AI，不作为口播；尚未执行的请求保持原状态', 'text':prompt['text']})
                    for ti,text in enumerate(segment['text']):
                        blocks.append(script(text,source,['items',scripts['items'].index(item),'segments',si,'text',ti],segment['id']+f'-text-{ti}',frozen=frozen))
                    for vi,variant in enumerate(segment.get('variants',[])):
                        blocks.append({'type':'branch','condition':variant['when'],'label':'结果话术（按实际证据选读）','blocks':[script(variant['text'],source,['items',scripts['items'].index(item),'segments',si,'variants',vi,'text'],segment['id']+f'-variant-{vi}',frozen=frozen)]})
                    if current: blocks.append(preview(ppt_url(page,0),'对照当前 PPT'))
                    elif exact or materials:
                        blocks.append(preview(exact or materials[0]['url'],'对照材料（现场操作仍在原窗口）'))
                    else: blocks.append({'type':'note','text':'此处在实际 AI／工程窗口操作；录前绑定见本节准备说明，不以 PPT 或历史材料替代。'})
                    group['segments'].append({'id':segment['id'],'blocks':blocks})
        else:
            if pid == 'P3': sections = read(directory/'speaker-sections.json')
            else:
                config = read(directory/'narration-view.json'); part['preparation']='\n\n'.join(config.get('notes',[]))
                sections = [{'id':f'{pid}-{s["id"]}','title':plain(s['title']),'slots':[[s['id'],i] for i in range(len(scripts[s['id']]))]} for s in scenes]
            operations = read(directory/'operation-links.json') if (directory/'operation-links.json').exists() else {}
            used = set()
            for section in sections:
                group = {'id':section['id'],'title':section['title'],'segments':[]}; part['groups'].append(group)
                old_ids = {'P1-p01':['P1-1','P1-2'],'P1-p03':['P2-1'],'P1-p02':['P1-3'],'P1-pdata':['P2-2'],'P1-pfind':['P2-3'],
                           'P5-pharness':['P5-1','P5-2'],'P5-paxis':['P5-3'],'P5-p02':['P6-1'], 'P3-4':['P3-7'],'P3-5':['P3-6']}
                group['aliases'] = old_ids.get(section['id'], [])
                for scene,step in section['slots']:
                    assert (scene,step) not in used; used.add((scene,step))
                    text = scripts[scene][step]; paragraphs = blocks_for_text(text)
                    offset=0; chunks=[]
                    for pi,paragraph in enumerate(paragraphs):
                        start=text.find(paragraph,offset); offset=start+len(paragraph)
                        if not paragraph.strip():continue
                        is_stage = paragraph.startswith(('【操作提示','【切换'))
                        if is_stage or not chunks: chunks.append({'start':pi,'operation':paragraph if is_stage else None,'texts':[]})
                        if not is_stage: chunks[-1]['texts'].append((pi,paragraph,start,offset))
                    for chunk in chunks:
                        pi=chunk['start']; ident=f'{pid}-{scene}-{step}-{pi}'
                        blocks=[]; actual_scene=scene; actual_step=step
                        mats=[{'label':m['label'],'url':urljoin(base,m['href'])} for m in operations.get(f'{scene}:{step}',[])]
                        actual_url=None; actual_label='当前画面：PPT'; local_editor=False
                        if pid=='P3':
                            op_text = chunk['operation'] or ''
                            local_file = next((name for name in ('run.py', 'workflow.py', 'demo-query.sql')
                                               if name in op_text), None) if scene=='p01' else None
                            if scene=='pcompare':
                                if '概览' in op_text: key='overview'
                                elif '串联' in op_text: key='chaining'
                                elif '评估与优化' in op_text: key='evaluation'
                                elif '路由' in op_text: key='routing'
                                elif '并行' in op_text: key='parallel'
                                else: key='orchestrator'
                                actual_url=base+'materials/workflow-patterns.html#'+key
                                actual_label='当前画面：Anthropic 原文 · '+key
                            elif local_file:
                                actual_label='当前画面：本地工程 · '+local_file
                                local_editor=True
                            elif scene=='p01' and step==2 and '切到终端' in op_text:
                                actual_label='当前画面：终端查询'
                                actual_url=base+'materials/g1-query-result.json'
                            elif scene=='pconditions' and step==0 and '打开终端' in op_text:
                                actual_label='当前画面：终端 SQL 查询';actual_url=base+'materials/conditions-prep.html'
                            elif scene=='pconditions' and step==0 and '复制五种型号 SQL' in op_text:
                                actual_label='当前画面：终端 SQL 查询 · 五种型号'
                                actual_url=base+'materials/product-replay.html#case=so-confirmed-query&event=2&tab=output&return_step=0'
                            elif scene=='pinterfaces' and pi>0:
                                actual_label='当前画面：参考 Spec → AI 实现窗口' if '参考 Spec' in op_text else '当前画面：实际产品及查询记录'
                                actual_url=mats[0]['url'] if '参考 Spec' in op_text else None
                        blocks.append(location(actual_scene,actual_step,actual_label + ('；PPT 为出发／返回位置' if actual_label!='当前画面：PPT' else '')))
                        operation = chunk['operation']
                        if operation:
                            if pid == 'P1':
                                # The preceding location block displays the actual deck position.
                                operation = re.sub(r'^【操作提示｜PPT｜[a-z0-9]+，第\d+步；', '【操作提示｜', operation)
                            blocks.append({'type': 'operation', 'text': operation})
                        if actual_url and not any(m['url']==actual_url for m in mats): mats.insert(0,{'label':actual_label.removeprefix('当前画面：'),'url':actual_url})
                        if mats: blocks.append({'type':'materials','items':mats})
                        for ti,paragraph,start,end in chunk['texts']:
                            ref=ident+f'-text-{ti}'
                            block=script(paragraph,source,[scene,step],ref,frozen=frozen)
                            sources[ref]['span']=[start,end]
                            blocks.append(block)
                        is_live = pid=='P3' and scene=='pinterfaces' and '启动产品' in (chunk['operation'] or '')
                        if is_live:blocks.append({'type':'note','text':'此处使用实际产品与本次结果；原稿未绑定具体运行入口，保持录前待核对。'})
                        elif not local_editor:blocks.append(preview(actual_url or ppt_url(actual_scene,actual_step),'对照材料／操作准备' if actual_url else '对照当前 PPT'))
                        group['segments'].append({'id':ident,'blocks':blocks})
                # Preserve supplementary teaching notes and all original resource entrances.
                notes=[]; materials=[]
                for sid in dict.fromkeys(slot[0] for slot in section['slots']):
                    sc=scene_by_id[sid]
                    notes += [t['title']+'\n'+t['text'] for t in sc.get('teaching',[])]
                    materials += material_links(sc,base)
                    if sc.get('prompt'):group['segments'].append({'id':f'{pid}-{sid}-prompt','blocks':[{'type':'prompt','label':'原 PPT 请求','text':sc['prompt']}]})
                    for ci,c in enumerate(sc.get('commands',[])):
                        group['segments'].append({'id':f'{pid}-{sid}-command-{ci}','blocks':[{'type':'prompt','label':c['label'],'purpose':c.get('description',''),'text':c['command']}]})
                if notes:group['preparation']='\n\n'.join(notes)
                if materials:group['segments'].append({'id':section['id']+'-resources','blocks':[{'type':'materials','items':materials}]})
            assert used=={(s,i) for s,values in scripts.items() for i,t in enumerate(values) if t.strip()}
        # PPT-only references (including historical evidence) remain accessible without copying originals.
        all_materials=[]
        for scene in scenes:all_materials += material_links(scene,base)
        part['groups'].append({'id':pid+'-materials','title':'材料与补充入口','segments':[{'id':pid+'-material-links','blocks':[{'type':'materials','items':all_materials}]}]})
        audit['parts'][pid]={'scripts':sum(1 for value in sources.values() if value['file']==str(source.relative_to(ROOT))), 'operations':sum(b['type']=='operation' for g in part['groups'] for s in g.get('segments',[]) for b in s['blocks'])}
        for group in part['groups']:
            for segment in group.get('segments', []):
                compact = []
                for block in segment['blocks']:
                    if block['type'] == 'script' and compact and compact[-1]['type'] == 'script':
                        compact[-1].setdefault('refs', [compact[-1]['ref']]).append(block['ref'])
                    else:
                        compact.append(block)
                segment['blocks'] = compact
    return data,sources,audit


def build():
    data,sources,audit=make_data()
    def js(value): return json.dumps(value,ensure_ascii=False).replace('</','<\\/')
    html='''<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>第七课 · 讲述页</title><link rel="stylesheet" href="narration/viewer.css"><link rel="stylesheet" href="narration/ch07.css">
<script src="narration/ppt-location.js" defer></script>
<script>window.narrationData='''+js(data)+''';window.ch07Sources='''+js(sources)+''';</script>
<script src="narration/adapter.js" defer></script><script src="narration/viewer.js" defer></script></head>
<body><main><aside><h1></h1><p class="entry-links"><a href="slides/l7-1/index.html">7.1 PPT</a></p><nav aria-label="完整目录"></nav></aside><div class="panel" tabindex="-1" role="region" aria-label="全课讲述内容"><article class="content"></article></div></main></body></html>'''
    (BOARD/'speaker.html').write_text(html)
    for entry in read(BOARD / 'lesson-sources.json')['lessons']:
        target = '../../' + entry['narration_url']
        page, section = target.split('#', 1)
        (BOARD / entry['legacy_narration_url']).write_text(f'''<!doctype html><html lang="zh-CN"><meta charset="utf-8"><title>第七课讲述页</title><p><a href="{target}">进入第七课讲述页 · {entry['number']}</a></p><script>location.replace('{page}'+(location.hash||'#{section}'));</script></html>''')
    print(json.dumps(audit,ensure_ascii=False,indent=2))
    return audit


if __name__=='__main__':build()
