"""6.5 学员提问、四步思路、两处提醒、高校报销和工具搭配。逐字稿在 script.json。"""
import sys
from pathlib import Path

from sketches import (arr, blurb, brown, cir, g, head, icon, img, inline_png, key, label, line,
                      navy, node, rect, red, route, sage, shade, split, stamp,
                      stop, tag, target, teal, tick, tx)

sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "tools"))
from lessonkit import Lesson, ref  # noqa: E402

lesson = Lesson(
    __file__, "6.5", "如何重构 AI Working 思路",
    summary="怎么让 AI 把事做对，自己也能省点力？从学员提问讲到四步思路、报销工作流和工具搭配。",
    prep=[
        "全程放课件，不安排实操。开场只用课件内的匿名提问节选，不打开群聊或原图。",
        "两篇文案标题要和各自的正文一起看。报告原文可搜索 GTG-16002。",
        "报销只展示示意图，不用真票，不连接业务系统。上传前停一拍，等讲清核对和授权再展开。",
        "一个月左右和中文写作偏好都是讲师个人经验。录前核对最后两页的产品名称与版本。",
    ],
)


def step(number, body, *, temporary=False):
    """按口播顺序计步。临时画面在下一步出现时让位，其他内容一直保留。"""
    attr = ' class="temporary"' if temporary else ''
    return f'<g data-reveal="{number - 1}"{attr}>{body}</g>'


def page(key, segment, title, lead, art, steps, refs=(), reading=""):
    # 标题、导语、出处和章节条由共享播放器生成。正文保留画布上的原坐标。
    html = (f'<div class="working65"><svg viewBox="56 198 1168 440" '
            f'role="img" aria-label="{title}">{art}</svg></div>')
    if reading:
        html += f'<p class="source-note">{reading}</p>'
    lesson.scene(id=key, segment=segment, title=title, label=title, lead=lead,
                 html=html, steps=steps, refs=list(refs))


questions = '学员的共同问题'
# 三组原话在放映时依次替换，阅读时纵向排列，避免只留下最后一组。
excerpts = [
    ('反复尝试，还是没按要求做',
     img('question-scope.png', '学员问大项目怎么做、怎么避免抽卡、翻车后怎么救', 93, 212, 645)
     + img('question-instructions.png', '学员追问怎样让 AI 按指令做事，不要偷懒', 151, 515, 606)
     + line('M256 409Q343 413 432 409', red, 3)
     + head(837, 362, '试了一遍又一遍', 34)
     + head(837, 420, '还得催它补漏', 34, red)),
    ('项目一大，怎么知道改对了',
     label(105, 267, '接手项目', brown)
     + img('question-handoff.png', '学员问从接到需求或前人的代码，怎么开始制定方案', 340, 234, 615)
     + label(105, 372, '审查改动', brown)
     + img('question-review.png', '大型项目的代码 review 的方法是什么？', 340, 332, 520)
     + img('question-hallucination.png', '如何判断 AI review 是否会出现幻觉？', 340, 389, 525)
     + label(105, 518, '交叉检查', brown)
     + img('question-verify.png', '学员提到用多个 Agent 交叉检验', 340, 482, 565)
     + tag(642, 602, '多问几个 Agent，我就能放心了吗？')),
    ('怕忘了前面的约定，又怕花太多时间写文档',
     img('question-context.png', '如何判断它是否失忆？', 96, 240, 282)
     + img('question-revisions.png', '学员形容文档有修不完的感觉', 742, 240, 186)
     + img('question-experiment.png', '实验走完整规格耗时，省掉规格又得反复交代背景', 99, 312, 1018)
     + tag(640, 601, '写文档费时间，反复交代也费时间')),
]
lesson.scene(
    id='p62a', segment=questions, title='为什么用了 AI，我反而更忙了？',
    label='为什么用了 AI，我反而更忙了？', lead='学员群提问节选',
    html='<div class="working65 questions65">' + ''.join(
        f'<svg viewBox="56 198 1168 440" role="img" aria-label="{name}" '
        f'data-reveal="{i}" class="temporary">{art}</svg>'
        for i, (name, art) in enumerate(excerpts)
    ) + '</div>',
    steps=[name for name, _ in excerpts],
)

art = step(1,
    inline_png('question-trust.png', '我这边的核心还是怎么才能敢用。', 99, 219)
    + inline_png('question-work.png', '课程中的案例怎么转化成日常学习工作中的实际生产力', 99, 283)
    + icon('glass', 172, 447, 0.79)
    + head(264, 438, '怎么知道做对了？', 36, teal)
    + line('M641 369V520', '#CFC8B8', 2)
    + cir(738, 441, 59, '#F2EDE1', brown, 4)
    + line('M738 402V441L767 460', brown, 6)
    + cir(738, 441, 4, brown, brown)
    + head(840, 438, '自己省事了吗？', 36, teal)
)
art += step(2,
    blurb(264, 492, '只改对右边，左边还报错吗？', 23)
    + blurb(840, 492, '交代、检查、返工花了多久？', 23)
)
art += step(3,
    tag(640, 586, '重来很容易，就先试一步。改错了难补救，先确认再动手')
)
page("p62b", questions, "怎么让 AI 把事做对，自己也能省点力？",
     "学员群提问节选", art,
     ["从两句原话看做对和省事", "核对报错，算算自己花的时间", "按出错的代价决定查多细"])


method = 'AI Working 的四步思路'
art = step(1,
    route(
        [target(192, 295), stop(488, 293, 1.82), split(784, 288), stamp(1080, 291)],
        (['要拿到什么结果？', '哪些事别做？', '哪几步少不了？', '每做完一步'],
         ['怎样才算做好了？', '哪些事得先问我？', '先做哪一步？', '拿结果对一遍']),
    ),
)
art += step(2,
    line('M101 512V529H574V512', key, 3)
    + tx(335, 581, '想不清楚，可以小范围“抽卡”', 29, key, hand=True),
)
art += step(3,
    arr(601, 566, 689, 566, key)
    + head(729, 558, '先看两种做法，自己选', 29)
    + blurb(730, 604, '都不合适，就说清差在哪儿'),
)
page("p63", method, "我用 AI 干活，先想清楚这四步",
     "想拿到什么、在哪儿停，得由自己定", art,
     ["先把四步放在一起", "只在前两步试几种想法", "说清怎么选，什么时候停"],
)

art = step(1,
    target(181, 324)
    + head(293, 297, '第一性原理', 35, teal)
    + head(292, 358, '从结果往回想', 33)
    + blurb(293, 404, '少了什么，这件事就做不成？', 23),
)
art += step(2,
    line('M653 263V422', '#CFC8B8', 2)
    + split(757, 321)
    + line('M797 400l57 -68', red, 5)
    + head(870, 297, '奥卡姆剃刀', 35, teal)
    + head(870, 358, '拿掉一步看看', 33)
    + blurb(870, 404, '少了它也能做成，就先省掉', 23),
)
art += step(3,
    line('M87 464H1190', '#D8D0C0', 2)
    + icon('ai', 153, 547, 0.54)
    + head(223, 559, '先做一步', 31)
    + arr(383, 547, 466, 547)
    + icon('glass', 546, 544, 0.55)
    + head(617, 559, '对照要求查', 31)
    + arr(814, 547, 892, 547)
    + tick(953, 548, 1.1)
    + head(1005, 559, '对了再往下', 31)
    + tx(647, 622, '对不上，先查这一步', 24, red),
)
page("p64", method, "怎么拆，拆到哪儿就够了？",
     "拆到每一步做完，你都知道该看什么、怎么查", art,
     ["先找少不了的条件", "再删用不上的步骤", "一个结果接一个结果地查"],
     refs=[
         ref("Anthropic · 从简单的办法开始",
             "https://www.anthropic.com/engineering/building-effective-agents#when-and-when-not-to-use-agents", kind="read"),
         ref("Anthropic · 步骤之间的检查",
             "https://www.anthropic.com/engineering/building-effective-agents#workflow-prompt-chaining", kind="read"),
     ],
)


warnings = '和 Agent 合作，别忽略这两件事'
art = step(1,
    label(78, 246, '今日头条  ·  算法万花筒  ·  2026-03-06', brown, 21)
    + img('toutiao-copy-title.png', '今日头条文案标题', 78, 259, 787)
    + label(78, 404, '腾讯云开发者社区  ·  小机学AI  ·  2026-06-18', brown, 21)
    + img('tencent-copy-title.png', '腾讯云开发者社区文案标题', 78, 423, 1039)
    + tag(634, 561, '十秒钟，算上你检查和修改的时间了吗？', red),
    temporary=True,
)
art += step(2,
    label(78, 246, '今日头条  ·  算法万花筒  ·  2026-03-06', brown, 21)
    + img('toutiao-copy-title.png', '今日头条文案标题', 78, 261, 785)
    + img('toutiao-copy-choice.png', '原文要求挑选合适的文案', 78, 333, 904)
    + line('M678 366L899 366', red, 3)
    + head(1010, 316, '还得自己挑', 29, red)
    + tag(641, 511, '等到一份初稿，还得有人选、有人改', navy),
    temporary=True,
)
art += step(3,
    label(78, 230, '今日头条  ·  算法万花筒  ·  2026-03-06', brown, 20)
    + img('toutiao-copy-title.png', '今日头条文案标题', 78, 241, 710)
    + img('toutiao-copy-choice.png', '原文要求挑选合适的文案', 78, 308, 880)
    + line('M654 341L901 341', red, 3)
    + label(78, 425, '腾讯云开发者社区  ·  小机学AI  ·  2026-06-18', brown, 20)
    + img('tencent-copy-title.png', '腾讯云开发者社区文案标题', 78, 437, 886)
    + img('tencent-copy-criteria.png', '原文列出的内容和语气要求', 78, 491, 800)
    + head(990, 315, '谁来选？', 32, red)
    + head(990, 506, '谁定要求？', 32, red),
)
page("p65", warnings, "“一句话搞定”，中间省了什么？",
     "别指望聊着聊着就能做完，也别指望哪个模型每次都能一遍做对", art,
     ["看两条文案标题", "翻到“10 秒”那篇的正文", "对照另一篇的两项要求"],
     refs=[
         ref("今日头条 · 算法万花筒",
             "https://www.toutiao.com/article/7613951808511214130/"),
         ref("腾讯云开发者社区 · 小机学AI",
             "https://cloud.tencent.com/developer/article/2693061"),
         ref("OpenAI · 同样的输入也可能有不同的输出",
             "https://developers.openai.com/api/docs/guides/evaluation-best-practices#:~:text=Generative%20AI%20is%20variable.", kind="read"),
     ],
)

art = step(1,
    label(74, 229, 'Anthropic   /   2026-09-10   /   GTG-16002', brown, 21)
    + img('anthropic-request-forwarding.png', 'Anthropic 对请求转发的说明', 74, 248, 773),
    temporary=True,
)
art += step(2,
    label(74, 229, 'Anthropic   /   2026-09-10   /   GTG-16002', brown, 21)
    + img('anthropic-sensitive-data.png', 'Anthropic 对敏感信息的说明', 74, 248, 773)
    + icon('lock', 1048, 327, 0.71)
    + tx(1048, 444, '谁收到了？', 32, red, hand=True)
    + tx(1048, 500, '单位同意吗？', 31, red, hand=True),
)
art += step(3,
    head(75, 574, '弄不清材料会发给谁，就先别发', 32, red),
)
page("p66", warnings, "文件放在本机，内容会发给谁？",
     "发材料之前，先弄清中间经过谁，最后由谁处理", art,
     ["指向报告中请求被转给 Claude 的那句话", "换到同一报告里的敏感信息段落", "把决定放在发送之前"],
     refs=[
         ref("Anthropic · 2026-09-10 · GTG-16002",
             "https://www.anthropic.com/threat-intelligence-report-september-2026#:~:text=Our%20investigation%20also%20revealed%20that%20user%20queries"),
         ref("报告原文 · 第 148–149 页",
             "https://assets.claude.com/e50be2e51e7695dc4b1366a37a245a597377d3b5.pdf#page=149"),
     ],
     reading="据 Anthropic 报告，某服务商把部分用户请求转给了 Claude，其中有些请求含有敏感信息",
)


case = '高校报销的 Skill 工作流'
art = step(1,
    route(
        [icon('list', 192, 291, 0.72), icon('lock', 488, 295, 0.78), icon('folder', 784, 291, 0.87), icon('glass', 1080, 290, 0.84)],
        (['一份清单', '原件别改', '列出原票，逐张读', '有没有漏票？'],
         ['一套能看清的副本', '未经确认别上传', '汇总，另存副本', '字和边角还完整吗？']),
    ),
)
art += step(2,
    line('M678 507v20h212v-20', key, 3)
    + tx(784, 576, '存成 PDF 或 JPG，等比例缩放', 27, key, hand=True),
    temporary=True,
)
art += step(3,
    tag(637, 570, '先把“整理发票”这一件事写成 Skill'),
)
page("p67", case, "高校报销，先把哪一步写成 Skill？",
     "票已经在手里了，这次先把它们整理好", art,
     ["把四步用在报销上", "从结果倒推，去掉这回用不上的步骤", "先留下一个好用的小 Skill"],
     refs=[
         ref("OpenAI · Skill 可写入顺序、判断和输出要求",
             "https://developers.openai.com/plugins/build/skills#:~:text=A%20skill%20complements", kind="read"),
         ref("Pillow · 按原比例缩放",
             "https://pillow.readthedocs.io/en/stable/reference/ImageOps.html#PIL.ImageOps.contain", kind="read"),
     ],
     reading="按要求把副本存成 PDF 或 JPG，等比例缩放。保留原件，方便逐张核对。",
)

art = step(1,
    node(129, 'download', 'skill_a', '下载发票', '保留原件')
    + arr(203, 368, 255, 368)
    + node(339, 'stack', 'skill_b', '整理发票', '清单和副本'),
)
art += step(2,
    arr(414, 367, 468, 367, red, True)
    + stop(516, 367, 0.83)
    + tx(519, 444, '先确认', 24, red)
    + tx(522, 582, '材料核对过了吗？单位允许吗？经办人同意吗？', 28, red, hand=True),
    temporary=True,
)
art += step(3,
    arr(414, 367, 447, 367)
    + tick(478, 367, 0.84)
    + tx(478, 305, '获准', 21, sage)
    + arr(505, 367, 538, 367)
    + node(611, 'upload', 'skill_c', '传到内网', '指定服务器')
    + arr(680, 367, 721, 367)
    + node(793, 'download', 'skill_d', '取回结果', '按要求保存'),
)
art += step(4,
    tx(74, 233, '有向无环图（DAG）', 23, brown, 'start')
    + arr(860, 367, 902, 367)
    + node(966, 'glass', 'skill_e', '审核结果', '核对清单')
    + arr(1024, 367, 1068, 367)
    + node(1141, 'report', 'skill_*', '汇总报告', '指定目录')
    + line('M339 533V583H967V539', brown, 3, 'none', 'stroke-dasharray="8 7"')
    + line('M955 554L967 538 979 554', brown, 3)
    + rect(480, 555, 348, 51, '#F4F2EB')
    + tx(654, 592, '审核时，还得看原来的清单', 24, brown),
)
page("p68", case, "几个小 Skill，怎么串成一套工作流？",
     "“日常高校报销”这个 Skill 管顺序，也管什么时候停", art,
     ["从下载走到整理", "停在内网上传之前", "满足条件才往后走", "审核时再接回清单"],
     refs=[
         ref("Anthropic · 步骤之间的检查",
             "https://www.anthropic.com/engineering/building-effective-agents#workflow-prompt-chaining", kind="read"),
         ref("OpenAI · Skill 可写入顺序、判断和输出要求",
             "https://developers.openai.com/plugins/build/skills#:~:text=A%20skill%20complements", kind="read"),
     ],
     reading="上传前先核对清单与附件，确认单位允许、经办人同意。少一项就停。",
)

art = step(1,
    icon('bill', 206, 341, 1.04)
    + tx(206, 459, '原件', 32, navy, hand=True)
    + arr(346, 338, 449, 338)
    + g(icon('bill', 0, 0), 591, 340, '1.06 .56')
    + tx(591, 459, '只压高度，圆印扁了', 31, red, hand=True),
)
art += step(2,
    arr(750, 338, 866, 338)
    + icon('bill', 1010, 341, 0.82)
    + tx(1010, 459, '长宽一起缩', 32, teal, hand=True)
    + tick(1105, 287, 0.8),
)
art += step(3,
    tag(641, 575, '哪一步不顺，就改那一步，再用原来的票试一遍'),
    temporary=True,
)
art += step(4,
    line('M88 495H1191', '#CFC8B8', 2)
    + head(127, 575, '一个 Skill', 33, key)
    + arr(304, 561, 451, 561)
    + head(491, 575, '一套工作流', 33, navy)
    + arr(721, 561, 877, 561)
    + head(924, 575, '自己的 Skill 库', 33, key),
)
page("p69", case, "一开始比自己做还麻烦，怎么办？",
     "先找出哪一步最费劲，再想想自己的要求说清楚了没有", art,
     ["看圆印怎么变扁了", "只改整理发票这一步", "拿原来的票再查", "从一个 Skill 用到一套 Skill"],
     refs=[
         ref("Pillow · 按原比例缩放",
             "https://pillow.readthedocs.io/en/stable/reference/ImageOps.html#PIL.ImageOps.contain", kind="read"),
         ref("OpenAI · Skill 可写入顺序、判断和输出要求",
             "https://developers.openai.com/plugins/build/skills#:~:text=A%20skill%20complements", kind="read"),
     ],
     reading="哪一步用着不顺，就改那一步，拿原来的票再试一遍",
)


choice = '我常用的工具搭配'
art = step(1,
    label(87, 267, '写中文文案、改材料', brown, 25)
    + inline_png('logo-qwen.png', 'Qwen', 86, 308, width=44)
    + label(142, 341, 'Qwen', navy, 30)
    + tx(313, 341, '＋', 29, brown)
    + inline_png('logo-qoder.png', 'Qoder', 350, 307, width=46)
    + label(406, 341, 'Qoder', navy, 30)
    + inline_png('logo-deepseek.png', 'DeepSeek', 82, 388, width=52)
    + label(142, 418, 'DeepSeek', navy, 30)
    + tx(313, 418, '＋', 29, brown)
    + inline_png('logo-dsh.png', 'DeepSeek Harness', 350, 384, width=46)
    + label(406, 418, 'dsh', navy, 30)
    + blurb(88, 478, 'dsh 是 DeepSeek Harness', 22),
)
art += step(2,
    line('M551 255V518', '#CEC6B3', 2)
    + inline_png('logo-doubao.png', '豆包', 596, 250, width=48)
    + label(657, 284, '豆包', teal, 28)
    + head(753, 284, '找抖音、今日头条上的线索', 28)
    + blurb(753, 326, '引用前，回发布者的原文核实', 22),
)
art += step(3,
    inline_png('logo-qianwen.png', '千问 App', 596, 365, width=48)
    + label(657, 399, '千问', teal, 28)
    + head(753, 399, '点外卖、查淘宝商品', 28)
    + img('alibaba-qianwen-taobao.png', '阿里巴巴宣布千问 App 与淘宝互通', 607, 430, 583)
    + blurb(610, 511, '阿里巴巴集团  ·  2026-05-11', 20, brown)
    + head(90, 568, '能做什么，还得看应用接了哪些服务', 28, teal),
)
page("p70", choice, "写中文、找消息，我会用哪些国产工具？",
     "写材料看改起来省不省事，找消息看能不能查到原文", art,
     ["先给两套写中文的搭配", "豆包用来找线索", "千问能接哪些服务"],
     refs=[
         ref("Qoder · 指定模型",
             "https://docs.qoder.com/zh/qoder/model-selector#指定模型", kind="read"),
         ref("DeepSeek · DeepSeek Harness（dsh）",
             "https://github.com/deepseek-ai/deepseek-harness/blob/5cbf6b8d614020bb10f4c1343b0f26c61a40767f/README.zh.md", kind="read"),
         ref("豆包 · 绑定抖音账号",
             "https://www.doubao.com/legal/privacy#:~:text=如你选择绑定抖音账号"),
         ref("阿里巴巴 · 淘宝商品",
             "https://www.alibabagroup.com/document-1991231293551017984"),
         ref("阿里巴巴 · 订餐",
             "https://www.alibabagroup.com/document-1948497434959151104"),
     ],
)

art = step(1,
    inline_png('logo-chatgpt.png', 'ChatGPT app', 78, 255, width=52)
    + label(142, 292, 'Codex/ChatGPT app', navy, 28)
    + inline_png('logo-claude-code.png', 'Claude Code', 539, 255, width=52)
    + label(604, 292, 'Claude Code', navy, 28)
    + inline_png('logo-antigravity.png', 'Antigravity', 927, 257, width=52)
    + label(992, 292, 'Antigravity', navy, 28)
    + ''.join(tx(x, 352, '＋', 29, brown) for x in (242, 656, 1037))
    + inline_png('logo-openai.png', 'OpenAI', 179, 380, width=46)
    + label(238, 416, 'GPT', key, 34)
    + inline_png('logo-claude.png', 'Claude', 565, 380, width=46)
    + label(624, 416, 'Claude', key, 34)
    + inline_png('logo-gemini.png', 'Gemini', 948, 380, width=46)
    + label(1007, 416, 'Gemini', key, 34),
)
art += step(2,
    line('M943 441Q1037 449 1131 440', teal, 4)
    + line('M86 473H1190', '#D1C7AF', 2)
    + label(86, 541, '我写中文', brown, 25)
    + label(240, 541, '首选', teal, 24)
    + label(310, 542, 'Antigravity + Gemini', navy, 26),
)
art += step(3,
    label(642, 541, '备选', teal, 24)
    + label(712, 542, 'Codex/ChatGPT app + GPT-6.3 Astra', navy, 26)
    + line('M988 554L1165 554', teal, 3),
)
page("p71", choice, "平时不怎么写代码，三套里选哪套？",
     "这三套都能用的话，先挑一套顺手的就行", art,
     ["三套并排，不排高低", "写中文我首选 Gemini", "在 Codex 或 ChatGPT app 里选 GPT-6.3 Astra"],
     refs=[
         ref("OpenAI · ChatGPT 和 Codex 中的 GPT-6.3 Astra",
             "https://openai.com/index/introducing-gpt-6-3-astra/#pricing-and-availability", kind="read"),
         ref("Anthropic · Claude Code",
             "https://code.claude.com/docs/en/overview", kind="read"),
         ref("Google · Antigravity 与 Gemini",
             "https://antigravity.google/", kind="read"),
     ],
)

lesson.write()
