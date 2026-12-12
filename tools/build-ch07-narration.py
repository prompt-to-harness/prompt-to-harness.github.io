#!/usr/bin/env python3
"""Build the single chapter 7 narration page without rebuilding or editing PPTs.

The existing JSON files remain the only transcript sources. The synced course-prep
template supplies the view; no transcript is read from a generated speaker.html.
"""
import hashlib
import json
import re
from collections import Counter
from html import escape, unescape
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urljoin

from course_material_links import load_material_links, material_link
from ch07_presentation import BASE as PRESENTATION_BASE, load_chapter, scene_id, section_links

ROOT = Path(__file__).resolve().parents[1]
BOARD = ROOT / 'courseware/ch07'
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


def make_data(source_overrides=None):
    registry = read(BOARD / 'lesson-sources.json')
    data = {'title': '第七课 · 讲述页', 'parts': [], 'decks': {}, 'pptPlan': {'pages': []}}
    sources = {}; audit = {'sources': {}, 'parts': {}, 'ppt': {}}

    def read_narration(path):
        raw = source_overrides[path] if source_overrides and path in source_overrides else path.read_bytes()
        audit['sources'][str(path.relative_to(ROOT))] = hashlib.sha256(raw).hexdigest()
        return json.loads(raw)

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
        # Keep board-relative links portable across preview ports and file origins.
        base = ('' if pid in {'P3', 'P4', 'P5'} else BASE) + entry['directory'] + '/'
        source = BOARD / entry['narration_source']
        part_sources = {str(source.relative_to(ROOT))}
        lesson = deck_data(directory); scenes = lesson['scenes']; scripts = read_narration(source)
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

        def cue_for(raw_label, url, is_external):
            if is_external and ('workflow-spec-canvas.html' in url or 'harness-canvas.html' in url):
                kind = 'spec' if 'spec=1' in url else 'canvas'
            elif is_external:
                kind = 'browser'
            else:
                kind = 'ppt'
            label = {'spec': 'SPEC', 'canvas': '画布', 'browser': '网页', 'ppt': 'PPT'}[kind]
            text = raw_label.removeprefix('当前画面：')
            text = re.sub(r'^(?:连续画布\s*·\s*|PPT\s+|产品页\s*·\s*)', '', text)
            text = re.sub(r'^(第\s*\d+\s*页)：', r'\1 · ', text)
            return {'type': 'location', 'kind': kind, 'label': label, 'text': text, 'url': url}

        def ppt_url(scene, step):
            return base + f'index.html?mode=slides&step={step}#{scene}'

        if pid == 'P4':
            data['decks'][number]['chapterNumbers'] = True
            chapter = registry['lesson']
            page_numbers = {scene['id']: index for index, scene in enumerate(scenes, 1)}

            def page_name(page, step=None):
                scene = scene_by_id[page]
                code = f'P{chapter:02d}-{page_numbers[page]:02d}'
                title = plain(scene['title'])
                if step is not None:
                    code += f'-{step + 1:02d}'
                    if len(scene['steps']) > 1:
                        title += f' · {plain(scene["steps"][step])}'
                return f'{code} · {title}'

            link_source, registered_links = load_material_links(BOARD, entry)
            audit['sources'][str(link_source.relative_to(ROOT))] = hashlib.sha256(link_source.read_bytes()).hexdigest()

            def material_item(reference):
                label, url = material_link(link_source, registered_links, reference, BOARD)
                return {'label': label, 'url': url}

            part['preparation'] = '\n\n'.join(scripts['preparation'])
            ppt_steps = Counter()
            for item in scripts['items']:
                group = {'id': item['id'], 'title': item['title'], 'segments': []}
                part['groups'].append(group)
                if item['kind'] == '跟做':
                    group['content'] = '\n\n'.join(item['text'])
                    continue
                paired = item['id'] in {'P4-1', 'P4-2', 'P4-3', 'P4-4', 'P4-5'}
                if not paired:
                    group['effect'] = item['content']
                if item.get('pending'): group['limits'] = item['pending']
                for si, segment in enumerate(item['segments']):
                    view = segment['view']; page = view['page']; current = view['kind'] == 'ppt'
                    steps = scene_by_id[page]['steps']
                    step = view.get('step', 0)
                    if current and len(steps) > 1:
                        step = ppt_steps[page]
                        ppt_steps[page] += 1
                    assert 0 <= step < len(steps), (segment['id'], 'PPT 讲述定位超出画面步骤')
                    materials = [material_item(reference) for reference in segment.get('materials', [])]
                    if paired:
                        if current:
                            blocks = [cue_for(page_name(page, step), ppt_url(page, step), False)]
                        else:
                            picture = material_item({'ref': view['ref']})
                            blocks = [cue_for(view['label'], picture['url'], True)]
                    else:
                        direction = re.sub(r'\{\{([a-z0-9]+)\}\}', lambda match: page_name(match[1]), segment['screen'])
                        label = '当前画面：PPT' if current else f'当前画面：{view["label"]}；以下 PPT 是材料入口'
                        if current and len(steps) > 1:
                            label += f' · {plain(steps[step])}'
                        blocks = [location(page, step, label),
                                  {'type': 'operation', 'text': f'【操作 {si+1}｜{segment["mode"]}】{direction}'}]
                        if materials: blocks.append({'type':'materials','items':materials})
                        if segment.get('note'): blocks.append({'type':'note','text':segment['note']})
                    if segment.get('prompt'):
                        prompt = segment['prompt']
                        if not paired:
                            blocks.append({'type':'prompt','label':'拟用请求 · '+prompt['title'], 'purpose':'交给 AI，不作为口播；尚未执行的请求保持原状态', 'text':prompt['text']})
                    for ti,text in enumerate(segment['text']):
                        blocks.append(script(text,source,['items',scripts['items'].index(item),'segments',si,'text',ti],segment['id']+f'-text-{ti}',frozen=frozen))
                    for vi,variant in enumerate(segment.get('variants',[])):
                        blocks.append({'type':'branch','condition':variant['when'],'label':'结果话术（按实际证据选读）','blocks':[script(variant['text'],source,['items',scripts['items'].index(item),'segments',si,'variants',vi,'text'],segment['id']+f'-variant-{vi}',frozen=frozen)]})
                    if not paired:
                        if current: blocks.append(preview(ppt_url(page, step),'对照当前 PPT'))
                        elif materials:
                            blocks.append(preview(materials[0]['url'],'对照材料（现场操作仍在原窗口）'))
                        else: blocks.append({'type':'note','text':'此处在实际 AI／工程窗口操作；录前绑定见本节准备说明，不以 PPT 或历史材料替代。'})
                    group['segments'].append({'id':segment['id'],'blocks':blocks})
        else:
            if pid == 'P3':
                sections = read(directory/'speaker-sections.json')
                recording_source = BOARD / entry['narration_only_source']
                recording = read_narration(recording_source)
                part_sources.add(str(recording_source.relative_to(ROOT)))
                part['preparation'] = '\n\n'.join(recording['preparation'])
                recording_used = set()
            else:
                config = read(directory/'narration-view.json'); part['preparation']='\n\n'.join(config.get('notes',[]))
                sections = [{'id':f'{pid}-{s["id"]}','title':plain(s['title']),'slots':[[s['id'],i] for i in range(len(scripts[s['id']]))]} for s in scenes]
            operations = read(directory/'operation-links.json') if (directory/'operation-links.json').exists() else {}
            used = set()
            for section in sections:
                group = {'id':section['id'],'title':section['title'],'segments':[]}; part['groups'].append(group)
                old_ids = {'P1-p01':['P1-1','P1-2'],'P1-p03':['P2-1'],'P1-p02':['P1-3'],'P1-pdata':['P2-2'],'P1-pfind':['P2-3'],
                           'P5-pharness':['P5-1','P5-2'],'P5-paxis':['P5-3'],'P5-p02':['P6-1'], 'P3-4':['P3-7']}
                group['aliases'] = section.get('aliases', old_ids.get(section['id'], []))
                for ident in section.get('recording', []):
                    assert ident not in recording_used, ident
                    recording_used.add(ident)
                    item = recording['segments'][ident]
                    page = item.get('page')
                    href = item.get('href')
                    url = urljoin(base, href) if href else ppt_url(page, 0) if page else None
                    has_op = bool(item.get('screen') and not item['screen'].startswith('【定位｜'))
                    if not has_op and url:
                        blocks = [cue_for(item['view'], url, bool(href))]
                        rec_mats = [{'label': material['label'], 'url': urljoin(base, material['href'])}
                                    for material in item.get('materials', [])
                                    if urljoin(base, material['href']) != url]
                        if rec_mats:
                            blocks.append({'type': 'materials', 'items': rec_mats})
                        for si, text in enumerate(item['text']):
                            blocks.append(script(text, recording_source, ['segments', ident, 'text', si], ident+f'-text-{si}',frozen=frozen))
                    else:
                        blocks = [location(page, 0, item['view']) if page else {'type': 'location', 'text': item['view']}]
                        if has_op:
                            blocks.append({'type': 'operation', 'text': item['screen']})
                        if item.get('materials'):
                            blocks.append({'type': 'materials', 'items': [
                                {'label': material['label'], 'url': urljoin(base, material['href'])}
                                for material in item['materials']]})
                        for si, text in enumerate(item['text']):
                            blocks.append(script(text, recording_source, ['segments', ident, 'text', si], ident+f'-text-{si}',frozen=frozen))
                        if url:
                            blocks.append(preview(url, item['view']))
                    group['segments'].append({'id': ident, 'blocks': blocks})
                for scene,step in section['slots']:
                    assert (scene,step) not in used; used.add((scene,step))
                    text = scripts[scene][step]; paragraphs = blocks_for_text(text)
                    offset=0; chunks=[]
                    for pi,paragraph in enumerate(paragraphs):
                        start=text.find(paragraph,offset); offset=start+len(paragraph)
                        if not paragraph.strip():continue
                        is_stage = paragraph.startswith(('【操作提示','【切换','【定位'))
                        if is_stage or not chunks: chunks.append({'start':pi,'operation':paragraph if is_stage else None,'texts':[]})
                        if not is_stage: chunks[-1]['texts'].append((pi,paragraph,start,offset))
                    for chunk in chunks:
                        pi=chunk['start']; ident=f'{pid}-{scene}-{step}-{pi}'
                        blocks=[]; actual_scene=scene; actual_step=step
                        mats=[{'label':m['label'],'url':urljoin(base,m['href'])} for m in operations.get(f'{scene}:{step}',[])]
                        actual_url=None; actual_label='当前画面：PPT'; local_editor=False
                        if pid=='P3':
                            op_text = chunk['operation'] or ''
                            loc_parts = op_text.removeprefix('【定位｜').removesuffix('】').split('｜') if op_text.startswith('【定位｜') else []
                            local_file = next((name for name in ('run.py', 'workflow.py', 'demo-query.sql')
                                               if name in op_text), None) if scene=='p01' else None
                            if re.fullmatch(r'pc\d\da?', scene):
                                scene_shots = {
                                    'pc01': 1, 'pc01a': 4, 'pc02': 5, 'pc03': 6,
                                    'pc04': 7, 'pc07': 8, 'pc08': 9,
                                    'pc09': 10, 'pc10': 11,
                                }
                                shot = scene_shots[scene]
                                comparison_stops = {
                                    '同题 · 提问': 'query',
                                    '同题 · 架构一': 'current',
                                    '同题 · 架构二': 'legacy',
                                }
                                comparison_label = op_text.split('｜')[1] if op_text.startswith('【操作提示｜') else ''
                                comparison = comparison_stops.get(comparison_label) if scene == 'pc01' else None
                                actual_url = base+f'materials/workflow-spec-canvas.html?step={shot}&spec=0'
                                if loc_parts:
                                    actual_label = '当前画面：' + loc_parts[0].strip()
                                    if len(loc_parts) > 1 and loc_parts[1].strip():
                                        actual_url += loc_parts[1].strip()
                                elif comparison:
                                    actual_label = '当前画面：连续画布 · '+comparison_label
                                    actual_url += '&compare='+comparison
                                elif scene.endswith('a'):
                                    actual_label = '当前画面：连续画布 · R5 与 R4 主链对照'
                                    actual_url += '&compare=legacy'
                                else:
                                    actual_label = f'当前画面：连续画布 · 第 {shot} 镜'
                            elif loc_parts:
                                actual_label = '当前画面：' + loc_parts[0].strip()
                                if len(loc_parts) > 1 and loc_parts[1].strip():
                                    target = loc_parts[1].strip()
                                    actual_url = registry[target] if target == 'product_live_url' else urljoin(base, target)
                            elif scene == 'ppreview' and pi > 0:
                                actual_label = '当前画面：产品页叠毛巾回放'
                                actual_url = base+'materials/practice-replay.html#case=p3-20261104-task&event=24&tab=output'
                            elif scene == 'psummary' and pi > 0:
                                actual_label = '当前画面：产品页下载量前三回放'
                                actual_url = base+'materials/practice-replay.html#case=p3-20261104-rank&event=2&tab=output'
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
                        elif pid == 'P5':
                            op_text = chunk['operation'] or ''
                            loc_parts = op_text.removeprefix('【定位｜').removesuffix('】').split('｜') if op_text.startswith('【定位｜') else []
                            if loc_parts:
                                actual_label = '当前画面：' + loc_parts[0].strip()
                                if len(loc_parts) > 1 and loc_parts[1].strip():
                                    actual_url = urljoin(base, loc_parts[1].strip())
                        operation = chunk['operation']
                        is_clean_loc = bool(pid in {'P3', 'P5'} and operation and operation.startswith('【定位｜'))
                        if is_clean_loc:
                            cue_url = actual_url or ppt_url(actual_scene, actual_step)
                            blocks.append(cue_for(actual_label, cue_url, bool(actual_url)))
                            extra_mats = [m for m in mats if m['url'] != cue_url]
                            if extra_mats:
                                blocks.append({'type': 'materials', 'items': extra_mats})
                            for ti, paragraph, start, end in chunk['texts']:
                                ref = ident + f'-text-{ti}'
                                block = script(paragraph, source, [scene, step], ref, frozen=frozen)
                                sources[ref]['span'] = [start, end]
                                blocks.append(block)
                        else:
                            blocks.append(location(actual_scene,actual_step,actual_label + ('；PPT 为出发／返回位置' if actual_url and actual_label!='当前画面：PPT' else '')))
                            if operation and not operation.startswith('【定位｜'):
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
                    if sid not in scene_by_id:
                        raise ValueError(f'{pid}: PPT 页 {sid} 尚未生成，请先重建该节 PPT')
                    sc=scene_by_id[sid]
                    notes += [t['title']+'\n'+t['text'] for t in sc.get('teaching',[])]
                    materials += material_links(sc,base)
                    if sc.get('prompt'):group['segments'].append({'id':f'{pid}-{sid}-prompt','blocks':[{'type':'prompt','label':'原 PPT 请求','text':sc['prompt']}]})
                    for ci,c in enumerate(sc.get('commands',[])):
                        group['segments'].append({'id':f'{pid}-{sid}-command-{ci}','blocks':[{'type':'prompt','label':c['label'],'purpose':c.get('description',''),'text':c['command']}]})
                if pid != 'P5':
                    if notes:group['preparation']='\n\n'.join(notes)
                    if materials:group['segments'].append({'id':section['id']+'-resources','blocks':[{'type':'materials','items':materials}]})
            expected = {(s,i) for s,values in scripts.items() for i,t in enumerate(values) if t.strip()}
            assert used == expected, (pid, '讲述槽位与稿源不一致', sorted(used - expected), sorted(expected - used))
            if pid == 'P3':
                assert recording_used == recording['segments'].keys()
        # Keep existing supplemental PPT links for sections without a material registry.
        if pid != 'P4':
            all_materials = [item for scene in scenes for item in material_links(scene, base)]
            part['groups'].append({'id':pid+'-materials','title':'材料与补充入口','segments':[{'id':pid+'-material-links','blocks':[{'type':'materials','items':all_materials}]}]})
        audit['parts'][pid]={'scripts':sum(value['file'] in part_sources for value in sources.values()), 'operations':sum(b['type']=='operation' for g in part['groups'] for s in g.get('segments',[]) for b in s['blocks'])}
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


def narration_hash(data, sources):
    part = next(part for part in data['parts'] if part['id'] == 'P3')
    prefix = (BOARD / 'slides/l7-3').relative_to(ROOT).as_posix() + '/'
    projection = {
        'part': part,
        'deck': data['decks']['7.2'],
        'ppt_plan': [page for page in data['pptPlan']['pages'] if page['section'] == '7.2'],
        'sources': {
            ref: {key: value for key, value in source.items() if key != 'mtime'}
            for ref, source in sources.items() if source['file'].startswith(prefix)
        },
    }
    encoded = json.dumps(projection, ensure_ascii=False, sort_keys=True).encode()
    return hashlib.sha256(encoded).hexdigest()


def build():
    data,sources,audit=make_data()
    freeze = BOARD / 'l72-freeze.json'
    if freeze.exists() and narration_hash(data, sources) != read(freeze)['narration_sha256']:
        raise ValueError('7.2 的讲述内容或画面映射偏离冻结版本')
    registry, sections = load_chapter()
    presentation = {
        'links': section_links(sections), 'url': registry['presentation_url'], 'boardPath': PRESENTATION_BASE,
        'coursePath': '../../', 'materials': registry['presentation_material_routes'],
        'pages': [{'id': scene_id(section, scene['id']), 'title': plain(scene['title']),
                   'steps': [plain(step) for step in scene['steps']]}
                  for section, deck in sections for scene in deck['scenes']],
    }
    def js(value): return json.dumps(value,ensure_ascii=False).replace('</','<\\/')
    html='''<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>第七课 · 讲述页</title><link rel="stylesheet" href="narration/viewer.css"><link rel="stylesheet" href="narration/ch07.css">
<link rel="stylesheet" href="narration/ch07-script-box.css">
<script src="../shared/ppt-location.js" defer></script>
<script>window.narrationData='''+js(data)+''';window.ch07Sources='''+js(sources)+''';window.chapter7Presentation='''+js(presentation)+''';</script>
<script src="narration/adapter.js" defer></script><script src="narration/presentation-links.js" defer></script>
<script src="narration/viewer.js" defer></script>
<script src="narration/scroll-position.js" defer></script></head>
<body><main><aside><h1></h1><p class="entry-links"><a href="../../docs/outline/ch07-discussion.md">讨论稿 MD</a> · <a href="index.html?mode=slides">全课 PPT</a></p><nav aria-label="完整目录"></nav></aside><div class="panel" tabindex="-1" role="region" aria-label="全课讲述内容"><article class="content"></article></div></main></body></html>'''
    (BOARD/'speaker.html').write_text(html)
    for entry in read(BOARD / 'lesson-sources.json')['lessons']:
        target = '../../' + entry['narration_url']
        page, section = target.split('#', 1)
        legacy_file = BOARD / entry['legacy_narration_url']
        redirect = f'''<!doctype html><html lang="zh-CN"><meta charset="utf-8"><title>第七课讲述页</title><p><a href="{target}">进入第七课讲述页 · {entry['number']}</a></p><script>location.replace('{page}'+(location.hash||'#{section}'));</script></html>'''
        if not legacy_file.exists() or legacy_file.read_text() != redirect:
            legacy_file.write_text(redirect)
    print(json.dumps(audit,ensure_ascii=False,indent=2))
    return audit


if __name__=='__main__':build()
