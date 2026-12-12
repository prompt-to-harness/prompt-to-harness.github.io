#!/usr/bin/env python3
"""7.4 依当前逐字稿与内嵌无限画布（materials/harness-canvas.html）制作。"""
import json, re, sys
from pathlib import Path
from html import escape

HERE = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(HERE.parent))
sys.path.insert(0, str(HERE.parent / 'l7-4/tools'))
from kit import Lesson, ref, teach

LANGCHAIN = 'https://www.langchain.com/blog/the-anatomy-of-an-agent-harness'
ANTHROPIC = 'https://www.anthropic.com/engineering/building-effective-agents'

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
        '从 R5 运行机制引出 Harness',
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
            '迭代改的都是模型外面那一圈编排工程',
            '给模型看什么 · 上下文供给',
            '让它能做什么 · 受限执行',
            '怎么检查 · 确定性 vs 语义',
            '什么时候停 · 硬上限兜底',
            '③ 局部重试：代码写死的编排',
            '④ 共用纠错回线：Harness 的起点',
        ],
        '运行机制',
        [],
    ),
    (
        'paxis',
        '模型的决定权扩大，约束也要跟上',
        canvas_frame(['autonomy-axis']),
        ['下一步决定权轴：从 Workflow 编排走向 Agent Harness'],
        '决定权',
        [
            ref('Anthropic · Building Effective Agents', ANTHROPIC, 'Workflows 与 Agents 的架构区分'),
            ref('LangChain · The Anatomy of an Agent Harness', LANGCHAIN, 'Agent = Model + Harness 原文与架构图'),
        ],
    ),
]

lesson = Lesson(
    __file__,
    '7.4',
    '从产品运行理解 Harness',
    summary='沿 7.2 R5 无限画布回看运行机制与双重回线，从编排自然引出 Harness，再过渡到第 8 课 Agent 设计草案。',
)
scripts = json.loads((HERE / 'script.json').read_text())
for sid, title, html, steps, segment, refs in specs:
    clean = [re.sub(r'【(?:操作提示|切换|定位)[^】]*】', '', t).strip() for t in scripts[sid]]
    reading = '<div class="dw-read">' + ''.join('<p>' + escape(t).replace('\n', '<br>') + '</p>' for t in clean) + '</div>'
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
