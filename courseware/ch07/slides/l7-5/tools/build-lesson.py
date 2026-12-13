#!/usr/bin/env python3
"""7.4 依当前逐字稿与内嵌无限画布（materials/harness-canvas.html）制作。"""
import json, sys
from pathlib import Path
from html import escape

HERE = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(HERE.parent))
sys.path.insert(0, str(HERE.parent / 'l7-4/tools'))
from kit import Lesson, ref, teach

LANGCHAIN = 'https://www.langchain.com/blog/the-anatomy-of-an-agent-harness'
ANTHROPIC = 'https://www.anthropic.com/engineering/building-effective-agents'
OPERATIONS = json.loads((HERE / 'operation-links.json').read_text())


def case_refs(slot):
    return [ref(item['label'], item['href']) for item in OPERATIONS[slot]
            if item['href'].startswith('https://')]

ALL_SHOTS = [
    'overview-harness',
    'context-supply',
    'bounded-exec',
    'dual-check',
    'stop-guard',
    'local-retry',
    'eval-loop',
    'autonomy-axis',
]
TOTAL_SHOTS = len(ALL_SHOTS)


def canvas_frame(shot_ids):
    """每页嵌入 1 个无限画布，PPT 切步时通过 postMessage 平滑推镜，底部附独立画布跳转。"""
    first_id = shot_ids[0]
    first_num = ALL_SHOTS.index(first_id) + 1
    embed_url = escape(f'materials/harness-canvas.html?shot={first_id}&embed=1')
    open_url = escape(f'materials/harness-canvas.html?shot={first_id}')
    shots_attr = escape(','.join(shot_ids))
    nums_attr = escape(','.join(str(ALL_SHOTS.index(s) + 1) for s in shot_ids))
    link_label = '进入连续画布 ↗' if first_num == 1 else '打开完整画布 ↗'
    return (
        f'<div class="dw dw-canvas" data-shots="{shots_attr}" data-shot-nums="{nums_attr}" data-total-shots="{TOTAL_SHOTS}">'
        '<div class="p-box dw-embed-box">'
        f'<iframe src="{embed_url}" title="7.4 Harness 无限画布" loading="lazy"></iframe>'
        '</div>'
        '<div class="dw-embed-footer">'
        f'<span class="dw-shot-status">Harness 无限画布 · 第 {first_num} / {TOTAL_SHOTS} 镜</span>'
        f'<a class="dw-link" href="{open_url}" target="_blank" rel="noopener">{link_label}</a>'
        '</div>'
        '</div>'
    )


specs = [
    (
        'pharness',
        'Workflow 的运行控制与纠错',
        canvas_frame([
            'overview-harness',
            'context-supply',
            'bounded-exec',
            'dual-check',
            'stop-guard',
            'local-retry',
            'eval-loop',
        ]),
        [
            '上节课改了流程里的哪一步',
            '搜索词决定模型能看到哪些原文',
            '工具说明和程序各管什么',
            '核对编号和判断动作',
            '调用次数用完，怎么回答用户',
            'SQL 报错，只重写这一条',
            '核查发现问题，回到哪一步',
        ],
        '运行机制',
        case_refs('pharness:1'),
    ),
    (
        'paxis',
        'Agent 的决定权与运行约束',
        canvas_frame(['autonomy-axis']),
        ['下一步由谁决定 · 数据查询和退款流程'],
        '决定权',
        [
            *case_refs('paxis:0'),
            ref('Anthropic · Building Effective Agents', ANTHROPIC, 'Workflows 与 Agents 的架构区分'),
            ref('LangChain · The Anatomy of an Agent Harness', LANGCHAIN, 'Agent = Model + Harness 原文与架构图'),
        ],
    ),
]

lesson = Lesson(
    __file__,
    '7.4',
    '从产品运行理解 Harness',
    summary='沿检索助手的流程图看程序怎样准备原文、执行查询和限制纠错次数，再为第 8 课的 Agent 写一份设计草案。',
)
reading_notes = {
    'pharness': [
        '检索词决定模型能看到哪些证据。扩词时，程序保留原词 towel，再加入模型补充的说法，避免漏掉原本能查到的任务。',
        '「Fold a towel」是叠毛巾，「Pick up a folded towel」是拿起叠好的毛巾。两条都能命中 towel，只有第一条符合要求。模型要读原文判断动作，程序则负责限制只读访问、检查表和列、核对数据集编号并查重。',
        'SQL 报错时，程序把错误交给模型重写一次。核查发现条件用错时，模型指出原因并提出修正，程序按问题类型决定回到哪一步。理解或召回有误就回到第一步，只有查询有误就回到第三步。两条路合计最多走一次，与 SQL 报错重写分开计数。调用次数用完时，回答要说明哪些内容还没查完。',
    ],
    'paxis': [
        '下一步需要根据新证据临时调整吗？查询意外返回零行时，可以让模型检查表的关联方式或筛选条件，再决定怎么查。退款流程中，模型读来信判断是否符合规则，后续操作可以由程序按固定分支执行。',
        '为第 8 课写一份检索助手设计草案。选一个交给 Agent 的决定，说明 Harness 如何限制权限、核对编号和控制预算。预判哪些题能减少漏查，哪些可能反复查询、耗时更长。下一课用相同的题目、数据和预算与 Workflow 对照。',
    ],
}

for sid, title, html, steps, segment, refs in specs:
    reading = '<div class="dw-read">' + ''.join(f'<p>{escape(t)}</p>' for t in reading_notes[sid]) + '</div>'
    lesson.scene(
        id=sid,
        title=title,
        segment=segment,
        lead='',
        html=html + reading,
        steps=steps,
        refs=refs,
        teaching=[],
    )
lesson.write()
