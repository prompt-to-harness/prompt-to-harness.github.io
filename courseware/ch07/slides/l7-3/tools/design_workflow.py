"""7.2 页序、板书与操作入口。逐字稿在 script.json 和 narration-only.json。"""
import json
from html import escape
from pathlib import Path

from board_art import arm, arrow, at, icon, key, lines, sheet
from kit import Lesson


def link(url, label):
    return (f'<a class="dw-link" href="{escape(url, quote=True)}" target="_blank" '
            f'rel="noopener">{escape(label)} ↗</a>')


def page(figure, controls):
    return (f'<div class="wb-frame"><div class="wb">{figure}</div></div>'
            f'<div class="wb-foot">{controls}</div>')


def read_copy(paragraphs, links=''):
    return '<div class="dw-read">' + ''.join('<p>' + escape(p) + '</p>' for p in paragraphs) + links + '</div>'


def product_preview():
    registry = json.loads((Path(__file__).resolve().parents[3] / 'lesson-sources.json').read_text())
    # 2026-11-04 的 task 回放。t4 的任务原文和 e26 的帧率属于同一份数据集。
    evidence = (
        arm()
        + at(237, 103, 339, '用户提问', 'note bold')
        + at(235, 151, 362, '<blockquote data-quote="录制时的原始请求">'
             f'找执行{key("叠毛巾")}任务、<br>{key("帧率为三十")}的数据集，<br>'
             '给出名单和来源。</blockquote>', '', 'font-size:28px;line-height:1.68')
        + arrow(545, 219, 63)
        + sheet(655, 89, 472, 270, stack=True)
        + at(683, 108, 290, '旧快照查到 <span class="wb-hand wb-tool" style="font-size:40px">21</span> 份', 'small')
        + at(994, 126, 128, '其中一份 ↓', 'small')
        + at(683, 170, 422, '<code>aarontung/g1-fold-towel</code>', 'bold', 'font-size:26px')
        + lines('<path d="M682 222H1095" stroke="#c9c2b1" stroke-width="1.6"/>'
                '<path d="M1065 252l10 10 18-21M1065 307l10 10 18-21" stroke="#15803d" stroke-width="4"/>')
        + at(683, 241, 126, '任务原文', 'note')
        + at(683, 297, 126, '视频帧率', 'note')
        + at(811, 234, 230, f'<code>{key("fold towel")}</code>', '', 'font-size:26px')
        + at(811, 290, 230, f'<code>{key("30 fps")}</code>', '', 'font-size:26px')
    )
    controls = (
        '<div class="dw-launch">在课程仓库根目录运行'
        '<code>uv run courseware/ch07/product/start.py</code></div>'
        '<div class="dw-controls">'
        + link(registry['product_live_url'], '打开 R5 产品')
        + link('materials/practice-replay.html#case=p3-20261104-task&event=24&tab=output', '查看旧快照的 SQL 记录')
        + '</div>'
    )
    return page(evidence, controls)


def method_overview():
    body = ''
    for i, (picture, title, desc) in enumerate([
        ('spec', '定方案', '审查 AI 起草的 SPEC<br>核对需求边界与流程设计'),
        ('app', '做第一版', '按方案实现检索助手<br>用典型题跑通关键分支'),
        ('chart', '评测与迭代', '批量评测，回看运行记录<br>改完再用同一批题复测'),
    ]):
        x = 2 + i*404
        body += (icon(picture, x+115, 47, 127)
                 + at(x, 187, 358, f'0{i+1}　{title}', 'hand center')
                 + at(x, 251, 358, desc, 'center', 'line-height:1.65'))
        if i:
            body += arrow(x-53, 154, 60)
    body += lines('<path d="M39 348q0 16 16 16H719q16 0 16-16" stroke="#243042"/>'
                  '<path d="M842 348q0 16 16 16H1113q16 0 16-16" stroke="#8e95a2" stroke-dasharray="8 7"/>')
    return page(body, '<b>本节完成前两步，先审方案，再做出能验证的第一版</b><span>下一节 7.3 · 评测与迭代</span>')


CANVAS_URL = 'materials/workflow-spec-canvas.html'
CANVAS_TOTAL_STEPS = 15


def canvas_link(step_num, *, style=False):
    href = escape(f'{CANVAS_URL}?step={step_num}&spec=0')
    label = '进入连续画布' if step_num == 1 else '打开完整画布'
    class_attr = ' class="dw-link"' if style else ''
    return f'<a{class_attr} href="{href}" target="_blank" rel="noopener">{label} ↗</a>'


def canvas_embed(step_num, label, *, comparison=False):
    params = f'step={step_num}&embed=1&spec=0'
    src = escape(f'{CANVAS_URL}?{params}')
    frame = (
        '<div class="p-box dw-embed-box">'
        f'<iframe title="{escape(label)}" src="{src}" loading="lazy"></iframe>'
        '</div>'
    )
    if comparison:
        return '<div class="dw dw-canvas dw-canvas-compare">' + frame + '</div>'

    return (
        '<div class="dw dw-canvas">'
        + frame
        + '<div class="dw-embed-footer">'
        + f'<span>Workflow 无限画布 · 第 {step_num} / {CANVAS_TOTAL_STEPS} 镜</span>'
        + canvas_link(step_num, style=True)
        + '</div>'
        + '</div>'
    )


def summary_experience():
    body = (
        icon('spec', 7, 6, 90) + at(124, 29, 444, '01  定方案，先审三件事', 'hand')
        + icon('app', 633, 6, 90) + at(748, 29, 412, '02  做第一版，分两层验', 'hand')
        + lines('<path d="M589 18V279" stroke="#c9c2b1" stroke-width="2"/>'
                '<path d="M10 311H1155" stroke="#b8af99" stroke-width="1.6" stroke-dasharray="7 7"/>')
    )
    for i, (head, question) in enumerate([
        ('产品边界', '能答什么？缺数据怎么办？'),
        ('分工与交接', '下一步能用上这份输出吗？'),
        ('失败与日志', '何时停止？留下什么记录？'),
    ]):
        y = 119 + 61*i
        body += (lines(f'<path d="M21 {y+15}l8 8 15-18" stroke="#15803d" stroke-width="4"/>')
                 + at(65, y, 149, head, 'bold') + at(215, y, 350, question))
    body += (at(655, 112, 496, '固定模型返回，检查代码规则', 'bold')
             + at(655, 156, 505, 'SQL 只读限制、两条回线共用一次纠错', 'note')
             + at(655, 216, 496, '接上真实模型，跑三类典型题', 'bold')
             + at(655, 260, 505, '下载量前三、叠毛巾、前五名与大小', 'note')
             + at(14, 339, 300, '下载量前三 · 旧快照回放', 'small bold')
             + at(305, 325, 856, f'跳过了任务检索，为什么还在提醒{key("召回遗漏")}？', 'hand'))
    return page(body, link('https://docs.langchain.com/oss/python/langgraph/thinking-in-graph-api',
                           '延伸阅读 · LangGraph 的图设计')
                + link('materials/practice-replay.html#case=p3-20261104-rank&event=2&tab=output', '核对跳过记录与回答'))


CANVAS_SCENES = [
    ('pc02', '检索请求理解的输入', '在画布上查看用户原话与库内取值怎样交给模型。'),
    ('pc03', '检索意图的结构化输出', '在画布与 D14 输出 JSON 标注截图上查看 kind 四选一、task_intents 与 interpretation。'),
    ('pc04', '任务原文召回与证据表', '在画布与 t1 临时表标注截图上查看缩小范围、召回原文、语义判断与三张只读临时表。'),
    ('pc07', '多条件检索与 SQL 校验', '在画布上查看怎么查两个条件的交集，以及代码怎样限制 SQL 执行。'),
    ('pc08', '检索结果核查与纠错', '在画布上查看代码如何根据核查结果选择回到理解或查询。'),
    ('pc09', '检索回答生成与事实核查', '在画布上查看代码生成结果表、模型解释以及代码核对来源与事实。'),
    ('pc10', '请求停止条件与运行日志', '在画布与停机边界标注截图上查看单次超时、429 / 预算耗尽停止与调用日志。'),
]


def build():
    lesson = Lesson(__file__, '7.2', '拿到产品需求，怎样设计初步 workflow',
                    summary='从一份检索结果出发，审查 SPEC 的分工与交接，再验证第一版。')
    lesson.scene(id='ppreview', segment='成品预览',
                 title='检索助手为什么选中这份数据集？',
                 lead='用户想找每秒 30 帧的叠毛巾数据。旧快照里查到 21 份，先挑一份看看它满足了哪些条件。',
                 html=product_preview(), steps=['检索请求与入选依据'])
    lesson.scene(id='pmethod', segment='三步流程', title='从产品需求到第一版，怎么走？',
                 lead='本节审查方案、实现并验证第一版，下一节用批量评测找出需要改进的地方。',
                 html=method_overview(), steps=['定方案、做第一版、评测与迭代'])

    lesson.scene(
        id='pc01', segment='SPEC 拆解',
        title='检索 Workflow 的五阶段架构',
        lead='用手腕摄像头与抽屉任务的请求走一遍五阶段流程。代码控制分流与纠错，模型负责理解和判断。',
        html=canvas_embed(1, '检索 Workflow 的五阶段架构'),
        steps=['画布镜 1'])

    lesson.scene(
        id='pc01a', segment='SPEC 拆解',
        title='两种任务匹配方案',
        lead='在现有工作流画布上分叉对照早期词语规则方案。当前方案逐条判断召回的任务原文，早期方案依据样本生成匹配规则。',
        html=canvas_embed(4, '两种任务匹配方案', comparison=True),
        steps=['画布镜 4'])

    for step_num, (sid, title, lead) in enumerate(CANVAS_SCENES, start=5):
        lesson.scene(
            id=sid, segment='SPEC 拆解',
            title=title,
            lead=lead,
            html=canvas_embed(step_num, title) + read_copy([lead], f'<p>{canvas_link(step_num)}</p>'),
            steps=[f'画布镜 {step_num}'])

    lesson.scene(id='psummary', segment='方法小结',
                 title='怎样审方案，怎样验第一版？',
                 lead='先审边界、分工和失败出口，再分开验证代码与真实链路。最后回看排名题的回答。',
                 html=summary_experience(), steps=['审方案、验第一版、回看排名题'])
    lesson.write()
