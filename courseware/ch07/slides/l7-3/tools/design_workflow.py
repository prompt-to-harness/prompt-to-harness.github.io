"""7.2：成品预览、三步流程、SPEC 审查和初版实操经验。"""
import json
from html import escape
from pathlib import Path
from kit import Lesson


def read_copy(paragraphs, links=''):
    return '<div class="dw-read">' + ''.join('<p>' + escape(p) + '</p>' for p in paragraphs) + links + '</div>'


def product_preview():
    registry = json.loads((Path(__file__).resolve().parents[3] / 'lesson-sources.json').read_text())
    live = escape(registry['product_live_url'], quote=True)
    return (
        '<div class="dw">'
        '<div class="dw-preview">'
        '<blockquote data-quote="录制时的原始请求" class="p-box dw-preview-question">找执行叠毛巾任务、帧率为三十的数据集，给出名单和来源。</blockquote>'
        '<div class="p-join dw-m-arrow" aria-hidden="true"><span class="p-arrow"></span></div>'
        '<section class="p-box dw-preview-outcomes">'
        '<h3>旧快照查到 <strong>21</strong> 份数据集</h3>'
        '<p>返回名单和来源</p>'
        '<p class="dw-preview-source">旧快照回放保留任务原文与 SQL</p>'
        '</section>'
        '</div>'
        '<div class="dw-controls">'
        f'<a class="dw-link" href="{live}" target="_blank" rel="noopener">打开 R5 产品 ↗</a>'
        '<a class="dw-link" href="materials/practice-replay.html#case=p3-20261104-task&amp;event=24&amp;tab=output" target="_blank" rel="noopener">查看旧快照的 SQL 记录↗</a>'
        '</div>'
        '</div>'
    )


def method_overview():
    return (
        '<div class="dw dw-method">'
        + '<div class="dw-m-scopes">'
        + '<div class="dw-m-scope s72">7.2 本节完成（前两步）</div>'
        + '<div class="dw-m-scope s73">7.3 下一节（第三步）</div>'
        + '</div>'
        + '<div class="dw-m-flow">'
        + '<div class="p-box dw-m-card is-hi">'
        + '<div class="dw-m-top"><span class="dw-m-num">01</span><span class="dw-m-badge">人审 SPEC</span></div>'
        + '<h3>定方案</h3>'
        + '<p>把需求边界和 Workflow 架构写进 SPEC，审查 AI 起草的方案</p>'
        + '</div>'
        + '<div class="p-join dw-m-arrow" aria-hidden="true"><span class="p-arrow"></span></div>'
        + '<div class="p-box dw-m-card">'
        + '<div class="dw-m-top"><span class="dw-m-num">02</span><span class="dw-m-badge">典型题过关</span></div>'
        + '<h3>做第一版</h3>'
        + '<p>按审过的 SPEC 做出第一版，用几道典型题跑通</p>'
        + '</div>'
        + '<div class="p-join dw-m-arrow" aria-hidden="true"><span class="p-arrow"></span></div>'
        + '<div class="p-box dw-m-card is-next">'
        + '<div class="dw-m-top"><span class="dw-m-num">03</span><span class="dw-m-badge">同题复测</span></div>'
        + '<h3>评测与迭代</h3>'
        + '<p>做批量评测，顺着运行记录找问题，改完再测</p>'
        + '</div>'
        + '</div>'
        + '</div>'
    )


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
    return (
        '<div class="dw dw-summary">'
        '<div class="dw-sum-grid">'
        '<section class="p-box dw-sum-col is-spec">'
        '<div class="dw-sum-head">'
        '<span class="dw-m-num">01</span><h3>定方案</h3><span class="dw-m-badge">人审 SPEC</span>'
        '</div>'
        '<dl class="dw-sum-checks">'
        '<div><dt>产品边界</dt><dd>能答什么、哪些拒答、缺数据时怎么回答</dd></div>'
        '<div><dt>分工与交接</dt><dd>代码与模型职责、上下文范围、下游输出格式</dd></div>'
        '<div><dt>安全、失败与日志</dt><dd>SQL 只读限流、纠错上限、停止说明与步骤日志</dd></div>'
        '</dl>'
        '<p class="dw-sum-outcome">三项核对清楚就开始实现</p>'
        '</section>'
        '<section class="p-box dw-sum-col">'
        '<div class="dw-sum-head">'
        '<span class="dw-m-num">02</span><h3>做第一版</h3><span class="dw-m-badge">分开验证</span>'
        '</div>'
        '<dl class="dw-sum-checks">'
        '<div><dt>先测代码层</dt><dd>固定模型返回，用本地单测验证 SQL 限制与纠错上限</dd></div>'
        '<div><dt>再测真实链路</dt><dd>接真实模型跑排名、任务判断、部分可答三类典型题</dd></div>'
        '</dl>'
        '<p class="dw-sum-outcome">典型题跑通，说明第一版实现了方案要求</p>'
        '</section>'
        '</div>'
        '<div class="dw-sum-next"><span class="dw-m-num">03</span>'
        '<strong>7.3 评测与迭代</strong><span>批量评测 · 查运行记录 · 同题复测</span></div>'
        '<div class="dw-sum-refs">'
        '<span>延伸阅读</span>'
        '<a class="dw-link" href="https://docs.langchain.com/oss/python/langgraph/thinking-in-graph-api" target="_blank" rel="noopener">LangGraph · Thinking in the Graph API ↗</a>'
        '</div>'
        '</div>'
    )


CANVAS_SCENES = [
    ('pc02', '理解问题的输入', '在画布上查看用户原话与库内取值怎样交给模型。'),
    ('pc03', '理解问题的输出', '在画布与 D14 输出 JSON 标注截图上查看 kind 四选一、task_intents 与 interpretation。'),
    ('pc04', '准备抽屉任务证据与原文交接', '在画布与 t1 临时表标注截图上查看缩小范围、召回原文、语义判断与三张只读临时表。'),
    ('pc07', '查询两个条件并校验 SQL', '在画布上查看怎么查两个条件的交集，以及代码怎样限制 SQL 执行。'),
    ('pc08', '核对结果，再决定是否纠错', '在画布上查看代码如何根据核查结果选择回到理解或查询。'),
    ('pc09', '结果、解释与来源核对', '在画布上查看代码生成结果表、模型解释以及代码核对来源与事实。'),
    ('pc10', '请求的停止条件与日志', '在画布与停机边界标注截图上查看单次超时、429 / 预算耗尽停止与调用日志。'),
]


def build():
    lesson = Lesson(__file__, '7.2', '设计初步 workflow',
                    summary='从成品和三步流程进入 SPEC，先对照两版架构，再逐模块审查，最后验证第一版并总结经验。')

    lesson.scene(
        id='ppreview', segment='成品预览',
        title='检索助手的回答和依据',
        lead='成品给出数据集名单和来源，并保留任务原文与 SQL。本次历史回放使用旧快照。',
        html=product_preview(),
        steps=['最终成品预览'])

    lesson.scene(
        id='pmethod', segment='三步流程',
        title='用 AI 做 Workflow 产品的三步流程',
        lead='7.2 完成定方案与做出第一版，7.3 专门做批量评测与数据驱动迭代。',
        html=method_overview() + read_copy([
            '7.2 先审查 AI 起草的 SPEC，再按审过的方案做出第一版，用几道典型题跑通。7.3 接入批量评测，顺着运行记录找问题，改完同题复测。']),
        steps=['定方案、做第一版、评测与迭代'])

    lesson.scene(
        id='pc01', segment='SPEC 拆解',
        title='用原文判断任务，查完再核对',
        lead='用手腕摄像头与抽屉任务的请求走一遍五阶段流程。代码控制分流与纠错，模型负责理解和判断。',
        html=canvas_embed(1, '五阶段固定流程'),
        steps=['画布镜 1'])

    lesson.scene(
        id='pc01a', segment='SPEC 拆解',
        title='同一道题：原文判断 vs 词语规则',
        lead='在现有工作流画布上分叉对照早期词语规则方案。当前方案逐条判断召回的任务原文，早期方案依据样本生成匹配规则。',
        html=canvas_embed(4, '同题对照：原文判断 vs 词语规则', comparison=True),
        steps=['画布镜 4'])

    for step_num, (sid, title, lead) in enumerate(CANVAS_SCENES, start=5):
        lesson.scene(
            id=sid, segment='SPEC 拆解',
            title=title,
            lead=lead,
            html=canvas_embed(step_num, title) + read_copy([lead], f'<p>{canvas_link(step_num)}</p>'),
            steps=[f'画布镜 {step_num}'])

    lesson.scene(
        id='psummary', segment='方法小结',
        title='定方案与做第一版的实操经验',
        lead='定方案审产品边界、分工交接与安全日志，做第一版分单测和典型题两层验证。',
        html=summary_experience() + read_copy([
            '第一步定方案（人审 SPEC），重点核对三件事：一是产品边界，明确能答什么、哪些拒答以及缺数据时怎么回答；二是分工与交接，定清代码和模型各做什么、每步给模型的上下文是否够用、下游依赖的输出格式是否明确；三是安全限制、失败处理与日志，落实 SQL 只读与超时限流、纠错次数上限、未完成说明及每步日志。三项核对清楚即可开工，召回词数量等细节留待第一版跑起来后用数据测。',
            '第二步做第一版，把代码验证和模型验证分开：先固定模型返回跑本地单元测试，把 SQL 只读校验、纠错上限等代码规则测完；再接真实模型跑跳过任务表的排名题、完整任务题和缺字段的部分可答题。7.3 用批量评测和运行记录找问题，改完同题复测。']),
        steps=['定方案与做第一版实操经验'])

    lesson.write()
