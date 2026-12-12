#!/usr/bin/env python3
"""保留题集JSON全文，只添加浮层定位；SQL对照另作核验材料。"""
import json
from hashlib import sha256
from html import escape
from pathlib import Path

HERE = Path(__file__).resolve().parents[1]
ROOT = HERE.parents[3]
QUERY = ROOT / 'courseware/ch07/materials/dataset/evals/queries.json'

CSS = '''
*{box-sizing:border-box}html{scroll-padding-top:24px}
body{margin:0;background:#f5f4ed;color:#243b34;font:18px/1.7 system-ui,sans-serif}
main{max-width:1120px;margin:30px auto;padding:0 24px 55vh}h1{font-size:32px}h2{font-size:26px}h3{font-size:21px}
.controls{display:flex;flex-wrap:wrap;gap:8px;align-items:center}.controls+.controls{margin-top:8px}
a{color:#245d48}button,select,.button{font:inherit;line-height:1.4;background:#fffdf7;color:#245d48;border:1px solid #9eafa4;border-radius:6px;padding:7px 12px;cursor:pointer;text-decoration:none}
button:hover,.button:hover,button[aria-current=true]{background:#dceadd}a:focus-visible,button:focus-visible,select:focus-visible{outline:3px solid #b77a24}
section,article{margin:28px 0}article,.panel{background:#fffdf7;border:1px solid #c6cec5;border-radius:12px;padding:20px 24px}
.focus{outline:3px solid #b77a24;outline-offset:5px}.meta{font-size:15px;color:#57695f;overflow-wrap:anywhere}
pre{font:16px/1.7 ui-monospace,monospace;white-space:pre-wrap;overflow-wrap:anywhere;background:#edf1e9;border-radius:6px;padding:16px;max-height:540px;overflow:auto}
table{border-collapse:collapse;width:100%}th,td{text-align:left;vertical-align:top;padding:12px;border-bottom:1px solid #c6cec5}th{font-size:16px;color:#57695f}td:first-child{white-space:nowrap}
.field{margin:24px 0;scroll-margin-top:10px}.field h3{margin:0 0 8px}.query{font-size:23px;line-height:1.7}.badge{font-size:15px;color:#57695f}.question>summary{cursor:pointer;font-size:21px;font-weight:600}.question>summary small{display:block;font-weight:400;margin-top:8px}summary{cursor:pointer}
.trace-query{font-size:19px;line-height:1.5;margin:0 0 10px;font-weight:600}
@media(max-width:600px){body{font-size:16px}main{padding:0 16px 55vh}nav{padding:10px 16px}article,.panel{padding:16px}h1{font-size:26px}h2{font-size:22px}.query{font-size:20px}th,td{padding:8px}td:last-child{overflow-wrap:anywhere}pre{font-size:14px}}
'''

JS = '''
(async () => {
const {attachController}=await import('./recording-link.js');
const host=document.createElement('aside');host.id='material-navigation';
const shadow=host.attachShadow({mode:'open'});
shadow.innerHTML='<link rel="stylesheet" href="material-navigation.css"><div class="panel"><div class="row"><strong>核验定位</strong><button id="toggle" aria-expanded="true">收起</button></div><div id="controls">'+document.getElementById('navigation-template').innerHTML+'</div></div>';
document.body.append(host);
function jump(id){
 const target=document.getElementById(id);if(!target)return;
 document.querySelectorAll('.focus').forEach(n=>n.classList.remove('focus'));target.classList.add('focus');
 shadow.querySelectorAll('[data-jump]').forEach(n=>n.setAttribute('aria-current',String(n.dataset.jump===id)));
 requestAnimationFrame(()=>target.scrollIntoView({block:'start'}));
}
shadow.querySelectorAll('[data-jump]').forEach(b=>b.addEventListener('click',()=>{location.hash=b.dataset.jump;jump(b.dataset.jump)}));
shadow.querySelector('#toggle').onclick=e=>{
 const hidden=shadow.querySelector('#controls').classList.toggle('hidden');
 e.currentTarget.textContent=hidden?'展开':'收起';e.currentTarget.setAttribute('aria-expanded',String(!hidden));
};
addEventListener('hashchange',()=>jump(decodeURIComponent(location.hash.slice(1))));
attachController(host);
document.fonts.ready.then(()=>jump(decodeURIComponent(location.hash.slice(1))||'overview'));
})();
'''


def pre(value, **attrs):
    attr = ''.join(f' {k}="{escape(v, quote=True)}"' for k, v in attrs.items())
    return f'<pre{attr}>{escape(json.dumps(value, ensure_ascii=False, indent=2))}</pre>'


def button(label, ident):
    return f'<button type="button" data-jump="{ident}">{escape(label)}</button>'


def document(title, nav, body):
    return f'<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{escape(title)}</title><style>{CSS}</style></head><body><main>{body}</main><template id="navigation-template">{nav}</template><script>{JS}</script></body></html>\n'


def evaluation():
    # Keep the source text, order, whitespace and metadata exactly as saved.
    # The original material is JSON, not an HTML site or an Inspect run.
    raw = QUERY.read_text()
    data = json.loads(raw)
    decoder = json.JSONDecoder()

    def skip(i):
        while raw[i].isspace(): i += 1
        return i

    def members(start):
        i = skip(start + 1)
        while raw[i] != '}':
            key_start = i
            key, i = decoder.raw_decode(raw, i)
            i = skip(i)
            assert raw[i] == ':'
            value_start = skip(i + 1)
            value, end = decoder.raw_decode(raw, value_start)
            yield key, key_start, value_start, end, value
            i = skip(end)
            if raw[i] == ',': i = skip(i + 1)

    def offsets(start, end):
        # Browser Range offsets use UTF-16, including non-BMP source characters.
        return [len(raw[:i].encode('utf-16-le')) // 2 for i in (start, end)]

    points = {}
    query_start = None
    for key, start, value_start, end, value in members(skip(0)):
        if key == 'queries': query_start = value_start
        else: points[key] = offsets(start, end)
    assert query_start is not None
    i = skip(query_start + 1)
    while raw[i] != ']':
        question, end = decoder.raw_decode(raw, i)
        ident = question['id']
        points[ident + '-raw'] = offsets(i, end)
        for key, start, _, field_end, _ in members(i):
            points[ident + '-' + key] = offsets(start, field_end)
        i = skip(end)
        if raw[i] == ',': i = skip(i + 1)
    index = {
        'source_sha256': sha256(QUERY.read_bytes()).hexdigest(),
        'questions': [{'id': q['id'], 'query': q['query']} for q in data['queries']],
        'points': points,
    }
    payload = json.dumps(index, ensure_ascii=False).replace('<', '\\u003c')
    html = '<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>queries.json · 完整评测集原文</title><link rel="stylesheet" href="inspect-highlight.css"><style>body{margin:8px;padding-bottom:100vh;background:#fff;color:#111}pre{margin:0;font:16px/1.6 ui-monospace,monospace;white-space:pre-wrap;overflow-wrap:anywhere}</style></head><body>'
    html += '<pre id="source">' + escape(raw, quote=False) + '</pre>'
    html += '<script id="source-index" type="application/json">' + payload + '</script>'
    html += '<script src="evaluation-navigation.js" defer></script></body></html>\n'
    (HERE/'materials/evaluation.html').write_text(html)


def ranking():
    """同屏保留查询返回和题目预期，供口播逐项比较名单与顺序。"""
    data=json.loads(QUERY.read_text())
    question=next(q for q in data['queries'] if q['id']=='D01')
    rows=json.loads((HERE/'materials/ranking.json').read_text())
    sql=(HERE/'materials/ranking.sql').read_text().strip()
    nav=f'<p class="trace-query">D01 · {escape(question["query"])}</p><div class="controls">'+button('查询条件','overview')+button('返回与预期逐项对照','comparison')+'<a class="button" href="evaluation.html#D33-expected">继续核对 D33 预期</a></div>'
    body='<section id="overview"><h1>固定快照的排名与预期核对</h1><p>downloads 为快照采集当天 Hub 给出的近期下载数。</p><pre>'+escape(sql)+'</pre></section>'
    body+='<section id="comparison"><h2>按返回顺序逐项比较</h2><table class="ranking"><thead><tr><th>查询返回的数据集 ID</th><th>downloads</th><th>D01 / expected · 同一位置</th></tr></thead><tbody>'
    for (ident,downloads),expected in zip(rows,question['expected'],strict=True):
        body+=f'<tr><td>{escape(ident)}</td><td>{downloads}</td><td data-expected>{escape(expected)}</td></tr>'
    body+='</tbody></table><p>名单与顺序分别核对。D33 的可答部分沿用这一排名，另写明缺少大小信息。</p></section>'
    body+=f'<p class="meta">学员快照记录 SHA-256：{data["snapshot_records_sha256"]}</p><p><a href="ranking.sql">查询原文</a> · <a href="ranking.json">完整返回 JSON</a></p><style>.ranking{{table-layout:fixed}}.ranking td{{white-space:normal;overflow-wrap:anywhere}}.ranking th:nth-child(2){{width:130px}}@media(max-width:600px){{.ranking th:nth-child(2){{width:80px}}}}</style>'
    (HERE/'materials/ranking.html').write_text(document('D01固定快照排名核对',nav,body))


if __name__=='__main__':
    evaluation()
    ranking()
    print('已原样保存完整题集JSON文本，定位仅用浮层；排名SQL另作核验材料')
