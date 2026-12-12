"""6.5 的逐页讲述安排；口播只在 script.json 维护。"""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "tools"))
import sketches as art
from lessonkit import Lesson, ref, shot  # noqa: E402

lesson = Lesson(
    __file__, "6.5", "ChatGPT 应用有哪些实用技巧值得带走",
    summary="用毕业设计聊项目、分支和临时对话，再看桌面提问、任务分工、定时任务和手机查看进度。",
    prep=[
        "讲师演示，学员看懂即可。七处实操只列观察目标，操作、画面、结果和口播等实测后补。",
        "准备虚构的自习室预约网站需求和脱敏报错。用演示账号，隐藏私人对话、通知和文件。",
        "按套餐、地区和客户端核对入口，区分 Mac Classic 和新版。与 5.5 重复或未经核验的操作不录。",
        "提前安排新闻任务并确认通知，另备支持 Remote 的桌面会话和手机；演示后取消测试任务。",
    ],
)
WORK = "20001275-chatgpt-work-and-codex"


def page(key, title, lead, html, steps, article=None):
    refs = []
    if article:
        name, slug = article
        refs.append(ref(name, "https://help.openai.com/en/articles/" + slug, "官方说明"))
    lesson.scene(id=key, segment=segment, title=title, label=title, lead=lead,
                 html=f'<div class="tips">{html}</div>', steps=steps, refs=refs)


ARROW = """
<svg class="tip-arrow" viewBox="0 0 120 50" aria-hidden="true" fill="none"
 stroke="#af571a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
 <path d="M5 32Q56 1 111 29M92 10L112 29 85 37"/>
</svg>"""


def demo(key, title, goal, drawing):
    page(key, title, "实操示例",
         f'<div class="practice" data-reveal="0">{art.sketch(drawing)}'
         f'<div><strong>实操</strong>{goal}</div></div>', [goal])


def route(*items, parallel=False):
    parts = []
    for step, (drawing, title, detail) in enumerate(items):
        if step and not parallel:
            parts.append(f'<span data-reveal="{step}">{ARROW}</span>')
        parts.append(f'<div data-reveal="{step}">{art.sketch(drawing)}'
                     f'<strong>{title}</strong>{detail}</div>')
    layout = "choices" if parallel else "pair" if len(items) == 2 else "sequence"
    return f'<div class="tip-path {layout}">{"".join(parts)}</div>'


def note(text, step=2):
    return f'<div class="tip-note" data-reveal="{step}">{text}</div>'


segment = "七个日常问题"
page("p41", "ChatGPT 有哪些值得学的实用技巧？",
     "聊天时少说重复的话，工作时选对工具，离开电脑也能看进度",
     route((art.CHAT, "怎么聊更省事？", "项目、对话分支、临时对话"),
           (art.DESK, "电脑上怎么干活？", "快捷提问、选合适的入口"),
           (art.PHONE, "离开电脑怎么办？", "定时任务、手机看进度")),
     ["少重复介绍背景", "从提问到动手", "离开电脑后"])

segment = "怎么聊更省事"
page("p42", "每次开新对话，都要重新介绍项目吗？",
     "不用。把常用资料和要求放进同一个项目，在里面分开聊",
     route((art.CHAT, "每次都要说一遍", "<em>自习室预约网站</em>，要做哪些功能？<br><em>自习室预约网站</em>，后端用什么？"),
           (art.FOLDER, "把需求放进毕业设计项目", "老师的要求只放一份<br>分两次聊功能清单和后端框架"))
     + note("只想参考项目里的聊天？选「仅项目记忆」，不带入个人记忆和其他对话"),
     ["找出重复的背景", "让两次讨论共用资料", "限定记忆范围"],
     ("项目与记忆", "10169521-projects-in-chatgpt"))
demo("p42a", "怎么给毕业设计创建一个项目？",
     "用自习室预约网站的需求建一个项目，分两次聊功能和后端，看看第二次还要补充哪些背景", art.FOLDER)

page("p43", "想试另一种方案，又不想打乱原来的对话，怎么办？",
     "从选方案之前的那条回复开一个分支，原对话可以继续用",
     f"""
     <div class="tip-branch">
       <div data-reveal="0">{art.sketch(art.PAPER)}<strong>先说清需求</strong>学生能约座，也能取消</div>
       <svg viewBox="0 0 210 260" aria-hidden="true" fill="none" stroke-width="4" stroke-linecap="round">
         <path data-reveal="1" stroke="#377ab7" d="M6 130C109 130 64 50 197 56M174 41L199 56 176 69"/>
         <path data-reveal="2" stroke="#af571a" d="M6 130C107 130 66 216 197 204M174 190L199 204 178 220"/>
       </svg>
       <div class="tip-options">
         <div data-reveal="1">{art.sketch(art.CODE)}<div><strong>原对话 · Spring Boot</strong>用 Java 写预约接口</div></div>
         <div data-reveal="2">{art.sketch(art.TERMINAL)}<div><strong>新分支 · FastAPI</strong>换成 Python 怎么写？</div></div>
       </div>
     </div>""",
     ["先确定需求", "保留 Java 方案", "从同一处试 Python"],
     ("在新对话中分支", "6825453-chatgpt-release-notes"))
demo("p43a", "怎么从已有对话中尝试另一种技术方案？",
     "从确定预约需求的回复开分支，改聊 FastAPI，再回原对话检查 Spring Boot 方案是否还在", art.BRANCH)

page("p47", "不想让这次提问出现在聊天记录里，怎么办？",
     "开一个临时对话，不把它另存为普通对话",
     route((art.PRIVATE, "临时问一句", "答辩开场白怎么说？<br>用临时对话，不进聊天历史"),
           (art.PREF, "发送前选偏好", "不想沿用平时的设置？<br>有选项时选「不带个性化」"),
           (art.CLOCK, "历史里看不到", "不用于训练模型<br>为安全起见，最多保留 30 天")),
     ["临时问一次", "选择是否沿用偏好", "区分历史与保留时间"],
     ("临时对话", "8914046-temporary-chat-in-chatgpt"))
demo("p47a", "怎么开启临时对话？",
     "临时问一句答辩开场白怎么写，留意发送前有哪些个性化选项，退出后再看聊天历史", art.PRIVATE)

segment = "在电脑上怎么用"
page("p44", "看到报错，怎么快速让 ChatGPT 帮我看看？",
     "用桌面快捷输入框附上报错截图，再说清楚刚才做了什么",
     route((art.ERROR, "启动网站时报错", "Port 8080 is already in use"),
           (art.CAPTURE, "打开 Chat Bar，附上截图", "Mac 版 ChatGPT Classic<br>Option + Space"),
           (art.CHAT, "检查隐私，再提问", "我启动网站时报错，怎么查<br>谁占用了 8080 端口？")),
     ["定位报错", "附上相关截图", "补上出错前的动作"],
     ("Mac Classic 快捷提问", "9295241-how-to-launch-the-chat-bar"))
demo("p44a", "怎么截取报错画面并直接提问？",
     "用一条不含私人信息的启动报错，演示当前桌面版怎样附图提问，看看回答建议先查什么", art.CAPTURE)

page("p45", "Chat、Work 和 Codex，该用哪一个？",
     "问原因用 Chat，做报告用 Work，要动项目代码就用 Codex",
     route((art.CHAT, "Chat · 问原因", "为什么网站没启动？"),
           (art.REPORT, "Work · 做报告", "把排查过程整理成答辩材料"),
           (art.CODE, "Codex · 改代码", "让网站启动时能指定端口"), parallel=True)
     + note("要让 Work 直接读电脑里的文件，需在支持本地操作的桌面版授权", 1),
     ["理解原因", "整理成品", "修改项目"], ("Chat、Work 和 Codex", WORK))
demo("p45b", "三个入口分别怎么用？",
     "围绕同一个端口冲突，分别尝试解释原因、整理排查报告和修改示例项目，比较三次得到的内容", art.CODE)

segment = "离开电脑怎么办"
page("p46", "每天都要做的事，能让 ChatGPT 自动完成吗？",
     "可以。把要做的事和重复时间说清楚，设成定时任务",
     f"""
     <div class="tip-schedule">
       <div data-reveal="0">{art.sketch(art.CLOCK)}<strong>每天早上 9 点</strong>整理昨天的 AI 编程新闻，附原文链接</div>
       <div class="tip-days" data-reveal="1">
         <div><strong>周一</strong>看周日新闻</div>{ARROW}
         <div><strong>周二</strong>看周一新闻</div>{ARROW}
         <div><strong>周三</strong>看周二新闻</div>
       </div>
     </div>"""
     + note("换成每天总结毕业设计文档呢？即使任务建在项目里，也读不到项目里上传的文件"),
     ["说清时间和内容", "看每天对应哪天的新闻", "检查任务能否读到资料"],
     ("定时任务", "10291617-scheduled-tasks-in-chatgpt"))
demo("p46a", "怎么让 ChatGPT 每天早上帮我整理新闻？",
     "安排每天早上 9 点整理前一天的 AI 编程新闻，核对重复时间，再检查收到的新闻日期和原文链接", art.CLOCK)

page("p48", "电脑上的任务还没跑完，出门后怎么看进度？",
     "在手机 ChatGPT 的 Remote 里，查看支持远程访问的桌面 Codex 任务",
     route((art.DESK, "任务在电脑上跑", "桌面 Codex 正在改预约网站"),
           (art.PHONE, "进度在手机上看", "在 ChatGPT 的 Remote 里找同一条任务"))
     + note("只适用于支持远程访问的桌面任务。手机查看不会把任务搬到云端"),
     ["找到电脑上的任务", "在手机上查看同一项", "区分云端执行"],
     ("手机上的 Remote", WORK))
demo("p48a", "怎么用手机查看电脑上的任务？",
     "选一条支持远程访问的桌面 Codex 任务，在手机上找同一条，对照任务名称和最近一次进展", art.PHONE)

segment = "回顾"
page("p49", "ChatGPT 和 Codex 到底有什么区别？",
     "ChatGPT 可以做很多事，Codex 专门帮你写代码，也能在 ChatGPT 里用",
     '<div class="tip-split">'
     + shot("external/openai-chatgpt-desktop-workspace.png", "OpenAI · ChatGPT 桌面版",
            "官方示例：ChatGPT 桌面窗口中的 Codex 会话", height=270)
     + f"""
     <div class="tip-names">
       <div data-reveal="0">{art.sketch(art.CHAT)}<div><strong>ChatGPT</strong>问问题、整理资料，也能用 Codex</div></div>
       <div data-reveal="1">{art.sketch(art.CODE)}<div><strong>Codex App</strong>课里说的 Codex 图形界面</div></div>
       <div data-reveal="2">{art.sketch(art.TERMINAL)}<div><strong>Codex CLI</strong>前面几节在终端里用的工具</div></div>
     </div></div>
     """, ["看桌面窗口里的 Codex", "区分图形界面", "认出终端里的工具"],
     ("ChatGPT 与 Codex", WORK))

page("p50", "第六章，我们学会了什么？",
     "把写好的要求交给 Codex，按步骤改代码，再用测试和人工验收检查结果",
     route((art.PAPER, "先看要求", "找出 JSON Diff 的规则<br>这次要改哪一条？"),
           (art.CHECK, "再看做法", "用 GSD 安排步骤<br>改之前先核对计划"),
           (art.DESK, "最后看结果", "跑测试，再亲手试<br>新规则和老功能都要查"))
     + note("第七章 · 换个陌生的项目，怎么让 Codex 知道该看哪些文件、做哪些检查？"),
     ["找到规则", "检查计划", "核对行为并引出下一章"])

lesson.write()
