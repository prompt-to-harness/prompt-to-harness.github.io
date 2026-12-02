#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""4.6 除了读一份需求，MCP 日常还能怎么帮我们干活：页面源，生成 lesson.js。

口播在同目录 script.json；页面登记、章节地图与共用零件见 courseware/ch04/tools/lessonkit.py。
飞书读写实战使用官方 CLI（lark-cli），实用推荐短演示使用 MCP；不预写未实跑的 Agent 回复。
"""
import html
import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[3] / "tools"))
from lessonkit import Lesson, cover_handoff, pop, ref, sketch_recap  # noqa: E402

lesson = Lesson(
    __file__,
    "4.6",
    "除了读一份需求，MCP 日常还能怎么帮我们干活",
    summary="先带大家分清飞书 CLI 和飞书 MCP 并上手读写文档与表格，再体验几个常用的日常 MCP 工具；记住别光信 AI 嘴上说「改好了」，一定要打开原文件看一眼；JSON Diff 留在第 5 章接着写",
)
scene = lesson.scene


def img_thumb(src, alt, badge="", height=118):
    """带点击放大与右上角小标签的紧凑图片/动图预览框（依赖播放器默认图片弹窗）。"""
    tag = (
        f'<span style="position:absolute;top:6px;right:6px;padding:2px 8px;border-radius:999px;'
        f'background:rgba(24,32,43,.78);color:#fff;font-size:12.5px;font-weight:700">{html.escape(badge)}</span>'
        if badge else ""
    )
    return (
        f'<a class="ch4-46-thumb" href="{src}" style="height:{height}px">'
        f'<img src="{src}" alt="{html.escape(alt)}">{tag}</a>'
    )


def flow_banner(src, alt, height=176, reveal=0, badge="动态顺序 · 点击放大"):
    """横幅步骤动图容器，纸色背景无缝融入画布。"""
    return (
        f'<div class="ch4-46-flow" data-reveal="{reveal}">'
        f'<a href="{src}"><img src="{src}" alt="{html.escape(alt)}" style="max-height:{height}px"></a>'
        f'<span class="ch4-46-badge">{html.escape(badge)}</span>'
        f"</div>"
    )


COMMON_CSS = """
<style>
.ch4-46-flow{position:relative;display:flex;justify-content:center;align-items:center;border:1.5px solid #D5D0C3;border-radius:12px;background:#F4F2EB;padding:6px 10px;overflow:hidden}
.ch4-46-flow a{display:flex;justify-content:center;width:100%}
.ch4-46-flow img{display:block;width:auto;max-width:100%;height:auto;border-radius:8px}
.ch4-46-badge{position:absolute;top:6px;right:8px;padding:2px 8px;border-radius:999px;background:rgba(36,48,66,.76);color:#fff;font-size:12px;font-weight:700;pointer-events:none}
.ch4-46-thumb{position:relative;display:block;border:1.5px solid #CFCAC0;border-radius:10px;background:#FFFDF7;overflow:hidden}
.ch4-46-thumb img{display:block;width:100%;height:100%;object-fit:contain;background:#fff}
.ch4-46-steps{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin:0;padding:0;list-style:none}
.ch4-46-steps li{display:flex;align-items:flex-start;gap:8px;padding:7px 10px;border:1.5px solid #D3CEC2;border-radius:10px;background:#FFFDF7;font-size:16px;line-height:1.35}
.ch4-46-steps b{display:block;font-size:16.5px;color:#18202B}
.ch4-46-steps small{display:block;font-size:14.5px;color:#5B6573;margin-top:2px}
.ch4-46-num{flex:none;width:23px;height:23px;border-radius:50%;background:#243042;color:#fff;display:grid;place-items:center;font-size:13.5px;font-weight:700;margin-top:1px}
.ch4-46-chips{display:flex;flex-wrap:wrap;gap:6px;align-items:center}
body[data-mode='scroll'] .ch4-46-steps{grid-template-columns:repeat(auto-fit,minmax(170px,1fr))}
</style>
"""


# ---------- 开篇 ----------
scene(
    id="p59", segment="开篇", layout="lesson-cover",
    label="除了读一份需求，MCP 日常还能怎么帮我们干活", title="还能怎么帮我们干活？",
    lead="不改 JSON Diff，带你用飞书 CLI 和顺手的 MCP 办几件平时真用得上的事",
    html=cover_handoff(
        now=6, lit=(), done=("Brief", "Spec", "Acceptance", "Plan", "Tasks"),
        prev_tag="4.5 五份规格文档已定好", prev_title="写代码留给第 5 章",
        prev_desc="这节不改 JSON Diff，也不继续写长长的规格文档",
        next_tag="4.6 工具实战路线",
        deliverables=[
            "① 分清飞书 CLI 和 MCP，把两套都接上",
            "② 飞书 CLI 实战：读、改、建文档，改表格、建多维表格",
            "③ 顺手体验几个日常高频 MCP，记住打开实物对一遍",
        ],
    ),
    steps=["这一节在第 4 章的位置", "写代码留给第 5 章", "先实战飞书 CLI，再体验常用 MCP"],
)


# ---------- 接入飞书 ----------
CLI_DOC = "https://open.feishu.cn/document/mcp_open_tools/feishu-cli-let-ai-actually-do-your-work-in-feishu"
MCP_DOC = "https://open.feishu.cn/document/uAjLw4CM/ukTMukTMukTM/mcp_integration/mcp_installation"
APP_DOC = "https://open.feishu.cn/document/uQjL04CN/ukzM04SOzQjL5MDN"

scene(
    id="p60", segment="接入飞书",
    label="飞书 CLI 和飞书 MCP，到底该选哪一个", title="飞书 CLI 和飞书 MCP，到底该选哪一个？",
    lead="个人平时用推荐飞书 CLI，团队搭工作流再选飞书 MCP，后面实战主用飞书 CLI",
    html=(
        COMMON_CSS
        + flow_banner("assets/flow-cli-vs-mcp.gif", "动图对比：飞书 CLI 走技能加命令行适合个人，飞书 MCP 走标准协议适合团队工作流", height=188, reveal=0, badge="动图对照 · 点击放大")
        + '<div class="ch4-2col" style="margin-top:8px" data-reveal="1">'
        '<div class="p-box" data-role="us" style="padding:10px 14px">'
        '<div class="p-head" style="margin-bottom:2px"><h3 style="font-size:21px">个人日常 · 选飞书 CLI</h3><span class="p-tag" data-role="us">后面实战用它</span></div>'
        '<p style="margin:0;font-size:17.5px;line-height:1.4">本质是一组技能包，装完重启 AI 工具就能直接跑命令，不用常驻服务</p>'
        '</div>'
        '<div class="p-box" data-role="tool" style="padding:10px 14px">'
        '<div class="p-head" style="margin-bottom:2px"><h3 style="font-size:21px">团队协作 · 选飞书 MCP</h3><span class="p-tag" data-role="tool">4.2 用过</span></div>'
        '<p style="margin:0;font-size:17.5px;line-height:1.4">按 MCP 标准协议接入，适合多人共用或串进团队自动化工作流</p>'
        '</div></div>'
        '<div class="p-bar is-light" data-reveal="2" style="margin-top:8px;font-size:18px;padding:7px 14px">'
        '后面读写文档和表格用<b>飞书 CLI</b>；密钥与授权信息不放进公开材料，没接上也能直接看懂流程'
        + pop(
            "官方说明页参考",
            "官方说明页截图",
            '<div style="display:grid;gap:12px">'
            '<a class="p-preview" href="assets/feishu-cli-doc-page-official.jpg"><img src="assets/feishu-cli-doc-page-official.jpg" alt="飞书开放平台飞书 CLI 官方文档页"></a>'
            '<p class="p-preview-cap">飞书开放平台 · 飞书 CLI 官方文档（适合个人与本地 AI 工具）</p>'
            '<a class="p-preview" href="assets/feishu-mcp-doc-page-official.jpg"><img src="assets/feishu-mcp-doc-page-official.jpg" alt="飞书开放平台本地调用 OpenAPI MCP 官方文档页"></a>'
            '<p class="p-preview-cap">飞书开放平台 · 本地调用 OpenAPI MCP 官方文档（适合开发者与团队工作流）</p>'
            '</div>',
        )
        + '</div>'
    ),
    steps=["两种接法适合不同场景", "看看两条路跑起来有什么不一样", "后面读写实战主用飞书 CLI"],
    refs=[
        ref("飞书 CLI 官方说明", CLI_DOC, "飞书官方"),
        ref("飞书 OpenAPI MCP 文档", MCP_DOC, "飞书官方"),
    ],
)


PROMPT_P61_CLI = (
    f"请阅读 {CLI_DOC}，按文档在本机自助安装飞书 CLI 对应的 Skill。"
    "安装完成后，给出授权链接，由我手动完成授权。"
)
CMD_P61_MCP_LOGIN = (
    "npx -y @larksuiteoapi/lark-mcp login -a 你的App_ID -s 你的App_Secret"
)
CMD_P61_MCP_CONFIG = (
    "# Codex 命令接入（把占位符换成你的 App ID 和 App Secret）\n"
    "codex mcp add feishu -- npx -y @larksuiteoapi/lark-mcp mcp -a 你的App_ID -s 你的App_Secret --oauth\n\n"
    "# 或直接写进 ~/.codex/config.toml\n"
    "[mcp_servers.feishu]\n"
    'command = "npx"\n'
    'args = ["-y", "@larksuiteoapi/lark-mcp", "mcp", "-a", "你的App_ID", "-s", "你的App_Secret", "--oauth"]'
)
FEISHU_NOTE_URL = "https://my.feishu.cn/wiki/TMvww5IMRiiP63kd3QFc6lvhnfh"
PROMPT_P61_MCP_VERIFY = (
    f"请使用 feishu mcp 阅读 {FEISHU_NOTE_URL} 这个文档的内容，告诉我这个文档写了什么"
)


def jump(text, url):
    """展开层顶部的官方入口按钮，由播放器按 repro.steps[].jump 渲染。"""
    return {"jump": True, "text": text, "links": [{"text": text, "url": url}]}


# ---------- 飞书 CLI ----------
scene(
    id="p61", segment="飞书 CLI",
    label="飞书 MCP 和飞书 CLI，怎么接上", title="飞书 MCP 和飞书 CLI，怎么接上？",
    lead="MCP 要建应用并留意权限和发布初版两个坑，CLI 把链接丢给 AI 自己装好再点授权",
    html=(
        "<style>"
        "#p61 .p-go{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}"
        "#p61 .p-repro .p-jumps{display:flex;flex-wrap:wrap;gap:10px;margin:0 0 14px}"
        "#p61 .p-repro .p-jumps a{display:inline-flex;align-items:center;gap:6px;"
        "padding:8px 14px;border:1.5px solid #243042;border-radius:8px;"
        "background:#FFFDF7;color:#243042;font-weight:700;text-decoration:none}"
        "#p61 .p-repro .p-jumps a::after{content:\"↗\";color:#5B6573;font-weight:400}"
        "#p61 .p-repro .p-jumps a:hover,#p61 .p-repro .p-jumps a:focus-visible{background:#F1EEE4}"
        "</style>"
        + flow_banner("assets/flow-feishu-setup.gif", "动图步骤：飞书 MCP 4 步接入与两个避坑点；飞书 CLI 3 步把文档链接丢给 AI 自动安装再点授权", height=175, reveal=0, badge="接入动图 · 点击放大")
        + '<div class="ch4-2col" style="margin-top:10px">'
        '<div class="p-box" data-role="tool" data-reveal="1" style="padding:10px 14px">'
        '<div class="p-head" style="margin-bottom:4px"><h3 style="font-size:20px">飞书 MCP（4 步）</h3><span class="p-tag" data-role="gate">2 个必看坑</span></div>'
        '<div class="ch4-46-chips">'
        '<span class="p-chip" data-role="gate">坑 1：应用和用户权限全勾上</span>'
        '<span class="p-chip" data-role="gate">坑 2：建完必须发一个初版</span>'
        '</div>'
        f'<p class="p-go"><a href="{MCP_DOC}" target="_blank" rel="noopener">打开官方接入文档</a></p></div>'
        '<div class="p-box" data-role="us" data-reveal="2" style="padding:10px 14px">'
        '<div class="p-head" style="margin-bottom:4px"><h3 style="font-size:20px">飞书 CLI（3 步）</h3><span class="p-tag" data-role="ok">省事推荐</span></div>'
        '<div class="ch4-46-chips">'
        '<span class="p-chip" data-role="us">① 丢链接给本地 AI</span>'
        '<span class="p-chip" data-role="agent">② 自动装好 Skill</span>'
        '<span class="p-chip" data-role="ok">③ 浏览器点一下授权</span>'
        '</div>'
        f'<p class="p-go"><a href="{CLI_DOC}" target="_blank" rel="noopener">打开官方说明</a></p></div></div>'
    ),
    steps=["两套接入路径先看全貌", "接上飞书 MCP（避开两个坑）", "接上飞书 CLI（AI 自动装）"],
    repro={
        "label": "接入指引",
        "note": "飞书 CLI 是一组技能包，别叫成 MCP。千万别把 App Secret 或授权详情贴进对话或公开材料。",
        "steps": [
            jump("本地调用 OpenAPI MCP", MCP_DOC),
            jump("创建企业自建应用", APP_DOC),
            jump("飞书 CLI 官方说明", CLI_DOC),
            {
                "text": (
                    "飞书 MCP · 准备应用：先确认电脑已装 Node.js（建议 v20+），照《创建企业自建应用》建一个应用拿到 App ID 和 App Secret；"
                    "在「权限管理」把应用身份和用户身份需要的权限都勾上，在「安全设置」重定向 URL 填 http://localhost:3000/callback，"
                    "最后一定要发布一个应用初版让它生效。完整步骤看《本地调用 OpenAPI MCP》。"
                ),
                "links": [
                    {"text": "《创建企业自建应用》", "url": APP_DOC},
                    {"text": "《本地调用 OpenAPI MCP》", "url": MCP_DOC},
                ],
            },
            {
                "text": "飞书 MCP · 登录授权：在终端跑下面这行命令（把占位符换成你自己的 App ID 和 App Secret），在弹出的浏览器里点完登录授权。",
                "code": CMD_P61_MCP_LOGIN,
            },
            {
                "text": "飞书 MCP · 接入 Codex：跑下面命令把 lark-mcp 挂进 Codex（或写进 ~/.codex/config.toml；用 Cursor / Claude Desktop 的按官方文档写进 mcpServers）。",
                "code": CMD_P61_MCP_CONFIG,
            },
            {
                "text": "飞书 MCP · 试跑连通：重启 Codex，发下面这句看能不能顺利读出正文（新版 Codex 延迟启动 MCP，首次调用前 /mcp 显示 not started 属正常）。",
                "code": PROMPT_P61_MCP_VERIFY,
            },
            {
                "text": "飞书 CLI：直接把下面这句发给本地 AI，让它自己读官方说明并装好技能包。官方页见《飞书 CLI 官方说明》。",
                "code": PROMPT_P61_CLI,
                "links": [{"text": "《飞书 CLI 官方说明》", "url": CLI_DOC}],
            },
            {"text": "打开 AI 返回的授权链接，在浏览器点完授权并重启工具，后面就能直接用飞书 CLI 干活了。"},
        ],
    },
)


FEISHU_PLAN_URL = "https://my.feishu.cn/wiki/SHZNw7tgyiZJvtk6SNicVDuYn5d"
PROMPT_P62 = f"请阅读 {FEISHU_PLAN_URL} 这个飞书文档，告诉我这个文档中写了什么。"

scene(
    id="p62", segment="飞书 CLI", layout="prompt-scene", prompt=PROMPT_P62,
    label="一句话加个链接，怎么让 AI 读飞书云文档",
    title="一句话加个链接，怎么让 AI 读飞书云文档？",
    lead="接好飞书 CLI 后，只要一句话加一个链接就能读文档，读完自己点开对两眼",
    html=(
        "<style>"
        "body[data-mode='slides'] #p62 .prompt{height:auto;min-height:175px;max-height:245px}"
        "#p62 .ch4-46-col{display:flex;flex-direction:column;gap:10px}"
        "</style>"
        '<div class="ch4-46-col">'
        + flow_banner("assets/flow-doc-read.gif", "三步读文档动图：1 一句话加链接，2 AI 调 CLI 读取总结，3 打开原文档抽查核对", height=205, reveal=0, badge="3 步读文档")
        + '<ol class="ch4-46-steps">'
        '<li data-reveal="0"><span class="ch4-46-num">1</span><div><b>发一句话 + 链接</b><small>不用写复杂指令</small></div></li>'
        '<li data-reveal="1"><span class="ch4-46-num">2</span><div><b>AI 调 CLI 读正文</b><small>拉回内容并总结</small></div></li>'
        '<li data-reveal="2"><span class="ch4-46-num">3</span><div><b>打开原文档抽查</b><small>别光看聊天框回复</small></div></li>'
        "</ol>"
        '<div class="p-bar is-light" data-reveal="2" style="font-size:16.5px;padding:6px 12px;display:flex;align-items:center;justify-content:space-between;gap:8px">'
        '<span>公开文档里展示的 CLI 读写画面参考</span>'
        + pop(
            "官方公开示例 · 飞书 CLI 读取与打开云文档",
            "看官方示例图",
            '<a class="p-preview" href="assets/feishu-cli-doc-official.jpg"><img src="assets/feishu-cli-doc-official.jpg" alt="飞书 CLI 官方文档示例中的云文档画面"></a>'
            '<p class="p-preview-cap">来自飞书 CLI 官方公开文档：AI 通过飞书 CLI 操作后在飞书云文档看到的实际页面</p>',
        )
        + "</div></div>"
    ),
    steps=["看清只要一句话加链接", "发给本地 Agent 去读", "点开原文档抽查两眼"],
    refs=[ref("larksuite/cli 官方开源仓库", "https://github.com/larksuite/cli", "飞书官方")],
)


DOC_REVIEW = "https://my.feishu.cn/wiki/ICf8wdBLniIPzhkjaJFcYuV4nxg"
DIR_DEMO = "https://my.feishu.cn/wiki/OgWOwSpIaimzSskTC6RcySNmngd"
PROMPT_P63_UPDATE = (
    "请使用飞书官方 CLI，以本人身份，更新这份飞书云文档：\n"
    f"{DOC_REVIEW}\n\n"
    "只改「补充建议」里的第 2 条，把它改成：建议每个主题结束后安排 10 分钟答疑，方便现场控制节奏。\n"
    "不要改其他条目，不要改活动方案，也不要向群聊发送消息。改完后告诉我改了哪一处。"
)
PROMPT_P63_CREATE = (
    "请使用飞书官方 CLI，以本人身份，在知识库目录\n"
    f"{DIR_DEMO}\n"
    "下新建一篇云文档，标题为「开发者分享会 · 签到和入场说明」。\n\n"
    "正文只写三项，都标明是教学演示、不是正式通知：\n"
    "1. 入场时间：活动开始前 15 分钟\n"
    "2. 签到方式：现场扫码签到\n"
    "3. 请随身携带学生证\n\n"
    "不要修改该目录里的其他文档。创建完成后，给出文档链接。"
)

scene(
    id="p63", segment="飞书 CLI",
    label="除了读，怎么让 AI 改旧文档、建新文档",
    title="除了读，怎么让 AI 改旧文档、建新文档？",
    lead="改旧文档要写死只改哪一条，建新文档要指定目录，做完都得进文档亲眼看",
    html=(
        COMMON_CSS
        + flow_banner("assets/flow-doc-edit-create.gif", "动图对比：左轨改旧文档只动第 2 条不动别处；右轨在指定目录新建签到说明", height=188, reveal=0, badge="改旧 vs 建新 · 点击放大")
        + '<div class="ch4-2col" style="margin-top:8px">'
        '<div class="p-box" data-role="ctx" data-reveal="0" style="padding:9px 14px">'
        '<div class="p-head" style="margin-bottom:2px"><h3 style="font-size:20px">1. 改旧文档 · 定点动一条</h3><span class="p-tag" data-role="ctx">写清范围</span></div>'
        '<p style="margin:0;font-size:17px;line-height:1.4">只把评审补充第 2 条改成「每个主题后安排 10 分钟答疑」，别的地方一概不动</p>'
        '</div>'
        '<div class="p-box" data-role="us" data-reveal="2" style="padding:9px 14px">'
        '<div class="p-head" style="margin-bottom:2px"><h3 style="font-size:20px">2. 建新文档 · 指定目录</h3><span class="p-tag" data-role="us">写清位置</span></div>'
        '<p style="margin:0;font-size:17px;line-height:1.4">在演示目录新建「签到和入场说明」，写上三项提示，不碰目录里其他文档</p>'
        '</div></div>'
        '<div class="p-bar" data-reveal="1" style="margin-top:8px;font-size:17.5px;padding:6px 14px;display:flex;align-items:center;justify-content:space-between;gap:10px">'
        '<span>聊天框说「改好了」不算数——打开原文档确认第 2 条，建好再进目录看位置和正文</span>'
        + pop(
            "官方公开示例 · 创建完成回执与原文档",
            "看官方示例",
            '<div style="display:grid;gap:10px">'
            '<a class="p-preview" href="assets/feishu-cli-create-official.jpg"><img src="assets/feishu-cli-create-official.jpg" alt="飞书 CLI 官方示例中的创建完成回执"></a>'
            '<p class="p-preview-cap">飞书 CLI 官方文档示例：AI 创建好云文档后给出链接，点开链接去原文档里核对最稳</p>'
            '</div>',
        )
        + '</div>'
    ),
    steps=["先看清改旧文档要写死范围", "打开原文档确认第 2 条改对", "再在指定目录新建并点开检查"],
    repro={
        "label": "发给 Agent 的请求",
        "note": "请求里已经填好教学文档和演示目录链接，你也可以换成自己有权限的飞书文档。千万别改 4.2 的需求笔记，也别往群聊发消息。",
        "steps": [
            {"text": "先发这段改旧文档的请求，只改评审补充第 2 条。", "code": PROMPT_P63_UPDATE},
            {"text": "打开实际文档确认第 2 条改对后，再发下面这段建新文档的请求。", "code": PROMPT_P63_CREATE},
            {"text": "打开演示目录，核对新文档放的位置、标题和三行正文。"},
        ],
    },
    refs=[ref("飞书 CLI 官方操作示例", CLI_DOC, "飞书官方")],
)


SHEET_DOC = "https://my.feishu.cn/wiki/VaQlwaqWhiSTsakon6tck8xunIe"
PROMPT_P64 = (
    "请使用飞书官方 CLI，以本人身份，修改这份飞书电子表格：\n"
    f"{SHEET_DOC}\n\n"
    "只改工作表「报名统计」里场次 C · 开源协作 的「已报名」，改成 99。\n"
    "不要改其他格子，不要改名额，也不要新增列。改完后告诉我改了哪一格。"
)

scene(
    id="p64", segment="飞书 CLI", layout="prompt-scene", prompt=PROMPT_P64,
    label="怎么用一段话改飞书电子表格",
    title="怎么用一段话改飞书电子表格？",
    lead="先分清文章里的普通小表格和独立电子表格，只改指定那一格，改完打开原表看",
    html=(
        "<style>"
        "body[data-mode='slides'] #p64 .prompt{height:auto;min-height:190px;max-height:295px}"
        "#p64 .ch4-46-col{display:flex;flex-direction:column;gap:10px}"
        "</style>"
        '<div class="ch4-46-col">'
        + flow_banner("assets/flow-sheet-cell.gif", "动图展示：区分文档普通表与独立电子表格，锁定其他行列，只把场次 C 已报名从 11 改成 99", height=205, reveal=0, badge="改表动图")
        + '<ol class="ch4-46-steps">'
        '<li data-reveal="0"><span class="ch4-46-num">1</span><div><b>认准电子表格</b><small>别拿文档普通表当它</small></div></li>'
        '<li data-reveal="1"><span class="ch4-46-num">2</span><div><b>发请求只改一格</b><small>锁死名额和其他行</small></div></li>'
        '<li data-reveal="2"><span class="ch4-46-num">3</span><div><b>打开原表盯那格</b><small>数字变了才算数</small></div></li>'
        "</ol>"
        '<div class="p-bar is-light" data-reveal="2" style="font-size:16.5px;padding:6px 12px;display:flex;align-items:center;justify-content:space-between;gap:8px">'
        '<span>请求已填好示例人数 99，也可换成你自己的表格</span>'
        + pop(
            "飞书官方 · 电子表格界面",
            "看官方电子表格",
            '<a class="p-preview" href="assets/feishu-sheets-official.jpg"><img src="assets/feishu-sheets-official.jpg" alt="飞书官网展示的电子表格界面"></a>'
            '<p class="p-preview-cap">飞书官网展示的独立电子表格界面（支持工作表标签页、行列坐标与公式计算）</p>',
        )
        + "</div></div>"
    ),
    steps=["先分清这是独立电子表格", "发给本地 Agent 只改一格", "打开原表确认这一格改对"],
    refs=[ref("飞书电子表格官方介绍", "https://www.feishu.cn/product/sheets", "飞书官方")],
)


PROMPT_P65 = (
    "请使用飞书官方 CLI，以本人身份，在知识库目录\n"
    f"{DIR_DEMO}\n"
    "下新建一个多维表格，标题为「开发者分享会 · 任务追踪」。\n\n"
    "用于追踪分摊到各个团队成员的任务，字段为：成员任务、创建时间、优先级、当前进度。\n"
    "不要改该目录里的其他文档或表格，也不要用已有表格顶替。如需放入示例记录，请标明是教学演示。创建完成后，给出表格链接。"
)

scene(
    id="p65", segment="飞书 CLI", layout="prompt-scene", prompt=PROMPT_P65,
    label="怎么用一段话建一张任务追踪多维表格",
    title="怎么用一段话建一张任务追踪多维表格？",
    lead="指定好目录和四个字段，直接用一句话建出团队任务追踪多维表格",
    html=(
        "<style>"
        "body[data-mode='slides'] #p65 .prompt{height:auto;min-height:190px;max-height:295px}"
        "#p65 .ch4-46-col{display:flex;flex-direction:column;gap:9px}"
        "</style>"
        '<div class="ch4-46-col">'
        + flow_banner("assets/flow-bitable-create.gif", "动图展示：4 个字段依次生成并拼出任务追踪多维表格", height=195, reveal=0, badge="建多维表动图")
        + '<ol class="ch4-46-steps">'
        '<li data-reveal="0"><span class="ch4-46-num">1</span><div><b>定好 4 个字段</b><small>任务、时间、优先级、进度</small></div></li>'
        '<li data-reveal="1"><span class="ch4-46-num">2</span><div><b>新建在指定目录</b><small>不用已有旧表顶替</small></div></li>'
        '<li data-reveal="2"><span class="ch4-46-num">3</span><div><b>点进去检查一遍</b><small>看位置、表名和字段</small></div></li>'
        "</ol>"
        '<div class="p-bar is-light" data-reveal="2" style="font-size:16.5px;padding:6px 12px;display:flex;align-items:center;justify-content:space-between;gap:8px">'
        '<span>没用过多维表格？点右边看看官方长啥样</span>'
        + pop(
            "飞书官方 · 多维表格界面示例",
            "官方界面参考",
            '<a class="p-preview" href="assets/feishu-base-official.jpg"><img src="assets/feishu-base-official.jpg" alt="飞书官网展示的多维表格与看板统计界面"></a>'
            '<p class="p-preview-cap">飞书官网公开展示的多维表格：除了按列管理任务字段，还能直接出看板和统计图表</p>',
        )
        + "</div></div>"
    ),
    steps=["先看清要建的四个字段", "发给本地 Agent 在指定目录新建", "点开新建的多维表格核对"],
    refs=[ref("飞书多维表格官网", "https://www.feishu.cn/product/base", "飞书官方")],
)


# ---------- 实用 MCP ----------
ANTV_REPO = "https://github.com/antvis/mcp-server-chart"
CODEX_MCP_DOC = "https://learn.chatgpt.com/docs/extend/mcp.md"
ANTV_RENDER = "https://antv-studio.alipay.com/api/gpt-vis"
PROMPT_P66 = (
    "请使用 AntV Chart MCP，根据下面这组教学数据生成柱状图。\n"
    "\n"
    "- AI 编程入门：40\n"
    "- 前端项目实践：25\n"
    "- 开源协作：15\n"
    "\n"
    "请使用中文类别标签，并给图表加上能说明含义的标题。生成后，把图片文件保存在当前项目根目录，不要把图表写回飞书。"
)
GUIDE_P66 = (
    '<div class="p-guide">'
    "<p>这一页用的是官方 AntV Chart MCP（npm 包 <code>@antv/mcp-server-chart</code>），本机先装好 Node.js 和 <code>npx</code>，默认不用申请密钥</p>"
    f'<p class="p-go"><a href="{ANTV_REPO}" target="_blank" rel="noopener">打开 GitHub 仓库</a>'
    f'<a href="{CODEX_MCP_DOC}" target="_blank" rel="noopener">打开 Codex 的 MCP 说明</a></p>'
    "<h3>在 Codex 里安装</h3>"
    "<p>直接跑下面这行命令，或者写进 <code>~/.codex/config.toml</code> 后重启 Codex</p>"
    '<div class="p-code"><div class="p-code-head"><span>Codex 命令</span></div>'
    "<pre><span style=\"display:block\">codex mcp add mcp-server-chart -- npx -y @antv/mcp-server-chart</span></pre></div>"
    '<div class="p-code"><div class="p-code-head"><span>~/.codex/config.toml</span></div>'
    "<pre>"
    "<span style=\"display:block\">[mcp_servers.mcp-server-chart]</span>"
    "<span style=\"display:block\">command = \"npx\"</span>"
    "<span style=\"display:block\">args = [\"-y\", \"@antv/mcp-server-chart\"]</span>"
    "</pre></div>"
    "<h3>数据安全提醒</h3>"
    f"<p>默认会把数据发到远程服务 <a href=\"{ANTV_RENDER}\" target=\"_blank\" rel=\"noopener\">{ANTV_RENDER}</a> 去画图。"
    "就算是在本机启动 MCP，也不代表数据只留在本机。涉及敏感数据时，不要用默认配置</p>"
    "</div>"
)
PREVIEW_P66 = (
    '<div style="display:grid;gap:12px">'
    '<a class="p-preview" href="assets/antv-column-chart-20261115.png">'
    '<img src="assets/antv-column-chart-20261115.png" '
    'alt="实跑生成的柱状图：AI 编程入门 40，前端项目实践 25，开源协作 15"></a>'
    '<p class="p-preview-cap">本课一次实跑生成的柱状图，课上跑完后仍要打开根目录新存的图片核对数字和中文</p>'
    '<a class="p-preview" href="assets/antv-mcp-overview-official.jpg">'
    '<img src="assets/antv-mcp-overview-official.jpg" alt="AntV Chart MCP 官方能力与多种图表总览图"></a>'
    '<p class="p-preview-cap">AntV Chart MCP 官方仓库展示：除了柱状图，还支持折线图、散点图、词云等 20 多种图表</p>'
    '</div>'
)

scene(
    id="p66", segment="实用 MCP", layout="prompt-scene", prompt=PROMPT_P66,
    label="怎么用 AntV MCP 把数据变成柱状图",
    title="怎么用 AntV MCP 把数据变成柱状图？",
    lead="把 40/25/15 交给 AntV MCP 画图，打开本地图片看效果，记得它默认会走远程服务",
    html=(
        "<style>"
        "body[data-mode='slides'] #p66 .prompt{height:auto;min-height:190px;max-height:310px;display:flex;flex-direction:column;overflow:hidden}"
        "body[data-mode='slides'] #p66 .prompt pre{overflow:auto;flex:1;min-height:0}"
        "#p66 .p-pop summary{font-size:16.5px;padding:4px 10px}"
        "#p66 .p-go{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}"
        "#p66 .p-pop .p-guide{display:grid;gap:10px;font-size:17px;line-height:1.5}"
        "#p66 .p-pop .p-guide p,#p66 .p-pop .p-guide h3{margin:0}"
        "#p66 .p-pops{display:flex;flex-wrap:wrap;gap:8px;align-items:center}"
        "#p66 .p-preview img{display:block;width:100%;max-width:100%;height:auto;background:#fff}"
        "#p66 .p-preview-cap{margin:0;font-size:16.5px;color:var(--p-muted)}"
        "body[data-mode='slides'] #p66 .p-preview img{max-height:320px;width:auto;margin-inline:auto}"
        "body[data-mode='scroll'] #p66 .p-pops{position:relative}"
        "body[data-mode='scroll'] #p66 .p-pop-body{position:absolute;left:0;right:0;width:auto;max-width:100%;box-sizing:border-box;z-index:2}"
        "body[data-mode='scroll'] #p66 .p-pops:has(.p-pop[open]){padding-bottom:calc(min(70vh,640px) + 8px)}"
        "body[data-mode='scroll'] #p66 .p-pops:has(.p-pop[open]) .p-pop[open] .p-pop-body{max-height:min(70vh,640px);overflow:auto}"
        ".ch4-46-col{display:flex;flex-direction:column;gap:9px}"
        "</style>"
        '<div class="ch4-46-col">'
        + flow_banner("assets/flow-antv-remote.gif", "动图说明：先核对 40 25 15，经过本机 MCP 发到远程画图，再存回本地检查，涉密环境别用", height=186, reveal=0, badge="流程与安全动图")
        + '<div style="display:grid;grid-template-columns:168px minmax(0,1fr);gap:10px;align-items:center">'
        + img_thumb("assets/antv-column-chart-20261115.png", "实跑生成的柱状图缩略预览，点击放大", badge="实跑参考", height=100)
        + '<div style="display:grid;gap:7px">'
        '<ol class="ch4-46-steps" style="grid-template-columns:repeat(3,minmax(0,1fr));gap:6px">'
        '<li data-reveal="0" style="padding:5px 7px"><span class="ch4-46-num">1</span><div><b>对数字</b><small>40 / 25 / 15</small></div></li>'
        '<li data-reveal="1" style="padding:5px 7px"><span class="ch4-46-num">2</span><div><b>去画图</b><small>存到根目录</small></div></li>'
        '<li data-reveal="2" style="padding:5px 7px"><span class="ch4-46-num">3</span><div><b>开图查</b><small>核对数与字</small></div></li>'
        '</ol>'
        '<div class="p-pops">'
        + pop("AntV Chart MCP 安装指引", "安装指引", GUIDE_P66)
        + pop("柱状图实跑效果与官方能力总览", "效果与官方图", PREVIEW_P66)
        + '</div></div></div></div>'
    ),
    steps=["先核对要画的三个数字", "发给 AntV MCP 画柱状图", "打开根目录图片并留意远程安全"],
    refs=[ref("AntV mcp-server-chart GitHub", ANTV_REPO, "官方仓库")],
)


AMAP_DOC = "https://developer.amap.com/api/mcp-server/gettingstarted"
AMAP_KEY_DOC = "https://developer.amap.com/api/mcp-server/create-project-and-key"
AMAP_HTTP = "https://mcp.amap.com/mcp?key=你的Key"
PROMPT_P67 = (
    "请使用高德地图 MCP，根据下面这些约束安排一次出行。\n"
    "\n"
    "- 周末从杭州东站出发\n"
    "- 安排两个适合步行串联的景点\n"
    "- 要区分车站到景点的交通段，以及景点之间的步行段\n"
    "\n"
    "请按真实查询来选地点和路线。生成后，为交通段和步行段分别给出能在电脑浏览器里直接打开并看到路线的高德路径规划链接"
    "（https://uri.amap.com/navigation，并带上起终点坐标、出行方式和 callnative=0；交通段用 mode=bus，步行段用 mode=walk）。"
    "不要只用专属地图的 https 等价链接代替。如果还能生成可在高德 App 打开的专属地图，可以一并给出。"
)
GUIDE_P67 = (
    '<div class="p-guide">'
    "<p>这一页用的是高德地图官方 MCP Server。先去高德开放平台申请「Web服务」Key，推荐走 Streamable HTTP 接入。千万别把 Key 传到公开仓库或露在录屏里</p>"
    f'<p class="p-go"><a href="{AMAP_DOC}" target="_blank" rel="noopener">打开快速接入</a>'
    f'<a href="{AMAP_KEY_DOC}" target="_blank" rel="noopener">打开创建应用和 Key</a>'
    f'<a href="{CODEX_MCP_DOC}" target="_blank" rel="noopener">打开 Codex 的 MCP 说明</a></p>'
    "<h3>申请 Key（必看这个坑）</h3>"
    "<p>登录高德开放平台控制台建应用并添加 Key 时，「服务平台」必须选「Web服务」，千万别选「Web端(JS API)」</p>"
    '<a class="p-preview" href="assets/amap-key-web-service-20261115.png">'
    '<img src="assets/amap-key-web-service-20261115.png" alt="添加 Key 时的服务平台选项，箭头指向 Web服务"></a>'
    '<p class="p-preview-cap">「服务平台」一定选「Web服务」，别选成「Web端(JS API)」</p>'
    "<h3>在 Codex 里安装（推荐）</h3>"
    "<p>跑下面这行命令，或者把地址写进 <code>~/.codex/config.toml</code>（把里面的 Key 换成你自己的），保存后重启 Codex</p>"
    '<div class="p-code"><div class="p-code-head"><span>Codex 命令</span></div>'
    f"<pre><span style=\"display:block\">codex mcp add amap-maps-streamableHTTP --url \"{AMAP_HTTP}\"</span></pre></div>"
    '<div class="p-code"><div class="p-code-head"><span>~/.codex/config.toml</span></div>'
    "<pre>"
    "<span style=\"display:block\">[mcp_servers.amap-maps-streamableHTTP]</span>"
    f"<span style=\"display:block\">url = \"{AMAP_HTTP}\"</span>"
    "</pre></div>"
    "</div>"
)
PREVIEW_P67 = (
    '<div style="display:grid;gap:10px">'
    '<a class="p-preview" href="assets/amap-mcp-overview-official.jpg"><img src="assets/amap-mcp-overview-official.jpg" alt="高德开放平台展示的大模型接入 MCP 后输出图文路线与专属地图链路"></a>'
    '<p class="p-preview-cap">高德官方文档展示：从纯文字规划升级为实时图文路线与高德 APP 专属地图</p>'
    '<a class="p-preview" href="assets/amap-nav-bus-20261115.jpg"><img src="assets/amap-nav-bus-20261115.jpg" alt="电脑浏览器打开交通段路线"></a>'
    '<p class="p-preview-cap">实跑参考（交通段）：杭州东站到杭州博物馆，电脑浏览器可直接看到公交与地铁方案</p>'
    '<a class="p-preview" href="assets/amap-nav-walk-20261115.jpg"><img src="assets/amap-nav-walk-20261115.jpg" alt="电脑浏览器打开步行段路线"></a>'
    '<p class="p-preview-cap">实跑参考（步行段）：杭州博物馆到鼓楼步行路线。课上仍以当场打开的链接为准</p>'
    "</div>"
)

scene(
    id="p67", segment="实用 MCP", layout="prompt-scene", prompt=PROMPT_P67,
    label="怎么用高德 MCP 查路线、出导航",
    title="怎么用高德 MCP 查路线、出导航？",
    lead="申请 Key 记得选 Web 服务，查完把文字行程、电脑路线和手机 App 分开检查",
    html=(
        "<style>"
        "body[data-mode='slides'] #p67 .prompt{height:auto;min-height:190px;max-height:310px;display:flex;flex-direction:column;overflow:hidden}"
        "body[data-mode='slides'] #p67 .prompt pre{overflow:auto;flex:1;min-height:0;font-size:17.5px;line-height:1.45}"
        "#p67 .p-pop summary{font-size:16.5px;padding:4px 10px}"
        "#p67 .p-go{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}"
        "#p67 .p-pop .p-guide{display:grid;gap:10px;font-size:17px;line-height:1.5}"
        "#p67 .p-pop .p-guide p,#p67 .p-pop .p-guide h3{margin:0}"
        "#p67 .p-pops{display:flex;flex-wrap:wrap;gap:8px;align-items:center}"
        "#p67 .p-preview img{display:block;width:100%;max-width:100%;height:auto;background:#fff}"
        "#p67 .p-preview-cap{margin:0;font-size:16.5px;color:var(--p-muted)}"
        "body[data-mode='slides'] #p67 .p-pop[open] .p-pop-body{overflow:auto}"
        "body[data-mode='scroll'] #p67 .p-pops{position:relative}"
        "body[data-mode='scroll'] #p67 .p-pop-body{position:absolute;left:0;right:0;width:auto;max-width:100%;box-sizing:border-box;z-index:2}"
        "body[data-mode='scroll'] #p67 .p-pops:has(.p-pop[open]){padding-bottom:calc(min(70vh,640px) + 8px)}"
        "body[data-mode='scroll'] #p67 .p-pops:has(.p-pop[open]) .p-pop[open] .p-pop-body{max-height:min(70vh,640px);overflow:auto}"
        ".ch4-46-col{display:flex;flex-direction:column;gap:8px}"
        "</style>"
        '<div class="ch4-46-col">'
        + flow_banner("assets/flow-amap-check.gif", "动图说明：给条件查路线后，文字、电脑路线和手机 App 分开检查，https 专属链接常跳官网首页", height=184, reveal=0, badge="出行核对动图")
        + '<div style="display:grid;grid-template-columns:145px 145px minmax(0,1fr);gap:8px;align-items:center">'
        + img_thumb("assets/amap-nav-bus-20261115.jpg", "实跑参考：交通段浏览器路线，点击放大", badge="交通段", height=94)
        + img_thumb("assets/amap-nav-walk-20261115.jpg", "实跑参考：步行段浏览器路线，点击放大", badge="步行段", height=94)
        + '<div style="display:grid;gap:6px">'
        '<div style="padding:5px 9px;border:1.5px solid #D9481C;border-radius:8px;background:#FCE6DD;font-size:14.5px;font-weight:700;color:#AC3615">⚠️ 申请 Key 必选「Web服务」</div>'
        '<div class="p-pops">'
        + pop("高德地图 MCP 安装指引", "安装指引", GUIDE_P67)
        + pop("高德官方图与实跑路线效果", "效果与官方图", PREVIEW_P67)
        + "</div></div></div></div>"
    ),
    steps=["看清申请 Key 的坑和出行条件", "发给高德 MCP 查真路线", "文字、电脑路线、手机 App 分开看"],
    refs=[ref("高德地图 MCP 官方文档", "https://developer.amap.com/api/mcp-server/summary", "官方说明")],
)


DOC_12306 = "https://github.com/Joooook/12306-mcp"
DOC_PLAYWRIGHT = "https://github.com/microsoft/playwright-mcp"
DOC_PLAYWRIGHT_START = "https://playwright.dev/docs/getting-started-mcp"
DOC_CONTEXT7 = "https://context7.com/docs/clients/codex"
DOC_CONTEXT7_DASH = "https://context7.com/dashboard"
DOC_BLENDER = "https://github.com/ahujasid/mcp-for-blender"
DOC_BLENDER_LAB = "https://www.blender.org/lab/mcp-server/"
DOC_BLENDER_DL = "https://www.blender.org/download/"

PROMPT_P68_12306 = (
    "请使用 12306-mcp，查询明天从杭州东到上海虹桥的高铁或动车车次。\n"
    "\n"
    "请列出 2 到 3 趟可选车次，每趟写清车次号、出发和到达时刻、历时。"
    "请核对出发站和到达站是否就是杭州东和上海虹桥。不要购票，也不要改签。"
)
PROMPT_P68_PLAYWRIGHT = (
    "请使用 Playwright MCP，在本机弹出可见的浏览器窗口（不要使用无头模式），"
    "打开 https://playwright.dev/docs/intro ，核对页面中是否出现 Installation 或安装相关标题，"
    "并把你在页面上实际看到的这一项原文告诉我。不要登录，也不要修改页面。"
)
PROMPT_P68_CONTEXT7 = (
    "请使用 Context7，查阅 Playwright 中 page.goto 的用法。\n"
    "\n"
    "请先解析对应的库 ID，再查询文档，核对返回内容是否针对 Playwright 的 page.goto，而不是其他同名 API。"
    "请摘录文档中关于该 API 的关键说明（例如参数或默认行为），并注明库名和版本。"
    "如果返回了文档链接，请打开链接核对。不要把任何 API Key 写进对话。"
)
PROMPT_P68_BLENDER = (
    "请先确认本机 Blender 已经打开，并且 MCP for Blender 服务已启动。操作前请先保存当前 Blender 文件。\n"
    "\n"
    "请使用 MCP for Blender，在当前场景里创建一个圆环（Torus），放在默认立方体旁边，"
    "并确保能在 Blender 窗口的 3D 视窗中看见它。创建后告诉我这个物体的名称和位置。"
    "不要删除现有场景里的其他内容，也不要执行与这次演示无关的 Python 代码。"
)

_COPY_BTN = (
    '<button type="button" class="copy-button" '
    "onclick=\"var b=this;var t=b.closest('.prompt').querySelector('code').innerText;"
    "navigator.clipboard.writeText(t).then(function(){b.textContent='已复制';"
    "setTimeout(function(){b.textContent='复制请求'},1600)}).catch(function(){b.textContent='复制失败'})\">"
    "复制请求</button>"
)


def pop68(title, label, body):
    return pop(title, label, body).replace(
        '<details class="p-pop">',
        '<details class="p-pop" name="p68-pop">',
        1,
    )


def prompt_pop(title, text):
    body = (
        '<div class="prompt">'
        f'<div class="prompt-label"><span>{html.escape(title)}</span>{_COPY_BTN}</div>'
        f'<pre><code class="language-text">{html.escape(text)}</code></pre></div>'
    )
    return pop68(title, "测试请求", body)


def preview_two(src1, alt1, cap1, src2, alt2, cap2):
    return (
        '<div style="display:grid;gap:10px">'
        f'<a class="p-preview" href="{src1}"><img src="{src1}" alt="{html.escape(alt1)}"></a>'
        f'<p class="p-preview-cap">{cap1}</p>'
        f'<a class="p-preview" href="{src2}"><img src="{src2}" alt="{html.escape(alt2)}"></a>'
        f'<p class="p-preview-cap">{cap2}</p>'
        "</div>"
    )


def mcp_card_visual(role, tag, title, hint, thumb_src, thumb_alt, prompt_title, prompt_text, preview_title, preview_html, guide_html, reveal=0):
    return (
        f'<div class="ch4-mcp-card" data-role="{role}" data-reveal="{reveal}" style="padding:8px 11px;gap:6px">'
        '<div style="display:grid;grid-template-columns:minmax(0,1fr) 152px;gap:10px;align-items:center;flex:1;min-height:0">'
        '<div style="display:flex;flex-direction:column;gap:5px;min-width:0">'
        '<div class="ch4-mcp-head">'
        f'<span class="p-tag" data-role="{role}">{html.escape(tag)}</span>'
        f'<h3 style="font-size:20px">{html.escape(title)}</h3></div>'
        f'<p style="margin:0;font-size:16.5px;line-height:1.35;color:var(--p-ink)">{hint}</p>'
        '<div class="ch4-mcp-acts">'
        + pop68(f"{title} 安装指引", "安装指引", guide_html)
        + prompt_pop(prompt_title, prompt_text)
        + pop68(preview_title, "效果示意", preview_html)
        + "</div></div>"
        + img_thumb(thumb_src, thumb_alt, badge="点击放大", height=112)
        + "</div></div>"
    )


def install_guide68(title, url, server, command, args, body, needs_node=True):
    config = json.dumps(
        {"mcpServers": {server: {"command": command, "args": args}}},
        ensure_ascii=False, indent=2,
    )
    prerequisites = (
        "<p>本机先准备符合要求的 Node.js 和 <code>npx</code></p>"
        if needs_node else ""
    )
    return (
        '<div class="p-guide">'
        f'<p class="p-go"><a href="{url}" target="_blank" rel="noopener">打开 {title} 说明</a>'
        f'<a href="{CODEX_MCP_DOC}" target="_blank" rel="noopener">打开 Codex 的 MCP 说明</a></p>'
        + prerequisites
        + body
        + "<p>接好后用 <code>codex mcp list</code> 确认</p>"
        "<h3>在其他桌面工具里配置</h3>"
        "<p>如果用 Cursor 或 Claude Desktop，把下面这段加进对应的 MCP 配置文件（按 macOS 写法）</p>"
        '<div class="p-code"><div class="p-code-head"><span>MCP 配置</span></div>'
        f'<pre>{html.escape(config)}</pre></div></div>'
    )


GUIDE_P68_12306 = install_guide68(
    "12306-mcp", DOC_12306, "12306-mcp", "npx", ["-y", "12306-mcp"],
    "<p>社区开源实现，只查车次和中转，不能购票或抢票，也不用 Key。"
    "有时会混进同城其他车站，拿到结果记得核对站名</p>"
    '<div class="p-code"><div class="p-code-head"><span>Codex 命令</span></div>'
    "<pre><span style=\"display:block\">codex mcp add 12306-mcp -- npx -y 12306-mcp</span></pre></div>"
    '<div class="p-code"><div class="p-code-head"><span>~/.codex/config.toml</span></div>'
    "<pre>"
    "<span style=\"display:block\">[mcp_servers.12306-mcp]</span>"
    "<span style=\"display:block\">command = \"npx\"</span>"
    "<span style=\"display:block\">args = [\"-y\", \"12306-mcp\"]</span>"
    "<span style=\"display:block\">startup_timeout_sec = 60</span>"
    "</pre></div>"
)

GUIDE_P68_PLAYWRIGHT = install_guide68(
    "Playwright MCP", DOC_PLAYWRIGHT, "playwright", "npx", ["@playwright/mcp@latest"],
    f"<p>官方文档也可看 <a href=\"{DOC_PLAYWRIGHT_START}\" target=\"_blank\" rel=\"noopener\">Playwright 入门</a>。"
    "默认会弹出可见浏览器窗口，方便看着调试；别加 <code>--headless</code></p>"
    '<div class="p-code"><div class="p-code-head"><span>Codex 命令</span></div>'
    "<pre><span style=\"display:block\">codex mcp add playwright npx \"@playwright/mcp@latest\"</span></pre></div>"
    '<div class="p-code"><div class="p-code-head"><span>~/.codex/config.toml</span></div>'
    "<pre>"
    "<span style=\"display:block\">[mcp_servers.playwright]</span>"
    "<span style=\"display:block\">command = \"npx\"</span>"
    "<span style=\"display:block\">args = [\"@playwright/mcp@latest\"]</span>"
    "</pre></div>"
)

GUIDE_P68_CONTEXT7 = install_guide68(
    "Context7", DOC_CONTEXT7, "context7", "npx", ["-y", "@upstash/context7-mcp"],
    "<p>文档检索会发到 Context7 的线上服务，不等于查询只留在本机。"
    "可以先不加 Key；想要更高额度时到 "
    f'<a href="{DOC_CONTEXT7_DASH}" target="_blank" rel="noopener">Context7 后台</a> 申请免费 Key 放进本地配置</p>'
    '<div class="p-code"><div class="p-code-head"><span>Codex 命令</span></div>'
    "<pre><span style=\"display:block\">codex mcp add context7 -- npx -y @upstash/context7-mcp</span></pre></div>"
    '<div class="p-code"><div class="p-code-head"><span>~/.codex/config.toml</span></div>'
    "<pre>"
    "<span style=\"display:block\">[mcp_servers.context7]</span>"
    "<span style=\"display:block\">command = \"npx\"</span>"
    "<span style=\"display:block\">args = [\"-y\", \"@upstash/context7-mcp\"]</span>"
    "<span style=\"display:block\">startup_timeout_sec = 20</span>"
    "</pre></div>"
)

GUIDE_P68_BLENDER = install_guide68(
    "MCP for Blender", DOC_BLENDER, "blender", "uvx", ["mcp-for-blender"],
    "<p>这是社区插件 MCP for Blender，别和需要 Blender 5.1 的"
    f'<a href="{DOC_BLENDER_LAB}" target="_blank" rel="noopener">官方 MCP</a> 搞混。'
    f'本机先装 Blender 3.0+（<a href="{DOC_BLENDER_DL}" target="_blank" rel="noopener">官方下载</a>）和 <code>uv</code>，然后执行：</p>'
    '<div class="p-code"><div class="p-code-head"><span>Codex 命令</span></div>'
    "<pre>"
    "<span style=\"display:block\">codex mcp add blender -- uvx mcp-for-blender</span>"
    "<span style=\"display:block\">uvx mcp-for-blender install-addon</span>"
    "</pre></div>"
    "<p>接着在 Blender 里启用插件并按 <code>N</code> 启动面板服务。操作前一定先保存文件，做完必须在 3D 视窗里亲眼看见</p>",
    needs_node=False,
)

PREVIEW_P68_12306 = preview_two(
    "assets/12306-trains-20261116.jpg",
    "实跑查出的高铁车次列表",
    "一次实跑查出的杭州东到上海虹桥车次，使用前注意核对出发站和到达站",
    "assets/12306-arch-official.jpg",
    "12306-mcp 开源仓库服务架构图",
    "开源项目给出的架构说明：通过工具查询 12306 公开接口，不支持买票或抢票",
)
PREVIEW_P68_PLAYWRIGHT = preview_two(
    "assets/playwright-docs-intro-20261116.jpg",
    "可见浏览器打开 Playwright 入门文档页面",
    "一次实跑在可见浏览器里打开的文档页，确认能看到 Installation 标题",
    "assets/playwright-goto-official.jpg",
    "Playwright 官方 page.goto API 文档页",
    "Playwright 官网文档参考，远端调试网页时用来边操作边对照",
)
PREVIEW_P68_CONTEXT7 = (
    '<div style="display:grid;gap:10px">'
    '<a class="p-preview" href="assets/context7-home-official.jpg"><img src="assets/context7-home-official.jpg" alt="Context7 官网首页展示最新官方文档检索能力"></a>'
    '<p class="p-preview-cap">Context7 官网首页：专门给写代码的 AI 提供最新、分版本的官方文档</p>'
    '<a class="p-preview" href="assets/playwright-goto-official.jpg"><img src="assets/playwright-goto-official.jpg" alt="Playwright 官方 page.goto 文档页，用来核对查询摘录"></a>'
    '<div class="p-code"><div class="p-code-head"><span>一次实跑拿到的 API 摘录 · 打开上方官方文档对版本</span></div>'
    '<pre style="padding:8px 12px;font-size:15.5px;line-height:1.4">await page.goto(url, options);\n'
    '- waitUntil: "load" (默认) | "domcontentloaded" | "networkidle" | "commit"</pre></div>'
    '<p class="p-go"><a href="https://playwright.dev/docs/api/class-page#page-goto" target="_blank" rel="noopener">打开官方文档核对 page.goto</a></p>'
    "</div>"
)
PREVIEW_P68_BLENDER = preview_two(
    "assets/blender-torus-20261116.jpg",
    "Blender 3D 视窗里默认立方体旁边的圆环",
    "一次实跑在本地 Blender 3D 视窗里看到的圆环模型",
    "assets/blender-codex-official.jpg",
    "MCP for Blender 仓库展示的 Codex 配合 3D 视窗截图",
    "开源仓库公开展示：Codex 调用 Blender 建模并回看视窗效果",
)

scene(
    id="p68", segment="实用 MCP",
    label="再看四个顺手好用的常用 MCP",
    title="再看四个顺手好用的常用 MCP",
    lead="12306 查车次、Playwright 控浏览器、Context7 查文档、Blender 建 3D，都要看真实结果",
    html=(
        COMMON_CSS
        + "<style>"
        "#p68 .p-go{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}"
        "#p68 .p-wrap{display:flex;flex-direction:column;height:100%;min-height:0;min-width:0}"
        "#p68 .ch4-mcp-grid{flex:1;gap:10px}"
        "#p68 .p-pop .prompt{margin:0;padding:0;background:#000;color:#FAFAF7;border:1px solid #000;border-radius:8px;overflow:hidden}"
        "#p68 .p-pop .prompt-label{background:#000;color:#FAFAF7;border-bottom:1px solid #545454;display:flex;align-items:center;justify-content:space-between;padding:10px 16px;gap:12px}"
        "#p68 .p-pop .copy-button{background:#000;color:#FFF;border:1px solid #AAA;font-size:17px;padding:4px 10px;white-space:nowrap}"
        "#p68 .p-pop .prompt pre{display:block;margin:0;padding:14px 16px;background:#000;color:#FAFAF7;border:0;border-radius:0;font:18px/1.5 var(--font-code,var(--p-mono,monospace));white-space:pre-wrap;overflow-wrap:anywhere}"
        "#p68 .p-pop .prompt code{background:none;color:inherit;font:inherit;padding:0;border:0}"
        "body[data-mode='scroll'] #p68 .p-wrap{position:relative;height:auto;margin-bottom:var(--p-pop-space,0px)}"
        "body[data-mode='scroll'] #p68 .p-pop-body{position:absolute;left:0;right:0;top:100%;width:auto;max-width:100%;min-width:0;box-sizing:border-box;margin-top:8px;max-height:min(70vh,640px);overflow:auto;z-index:2}"
        "</style>"
        '<div class="p-wrap"><div class="ch4-mcp-grid">'
        + mcp_card_visual(
            "ctx", "社区", "12306-mcp",
            "查车次和中转，只查不买；留意同城车站别看混",
            "assets/12306-trains-20261116.jpg", "12306-mcp 查询车次结果缩略图",
            "发给 Codex 的请求 · 12306", PROMPT_P68_12306,
            "12306-mcp 效果与仓库图", PREVIEW_P68_12306,
            GUIDE_P68_12306, reveal=0,
        )
        + mcp_card_visual(
            "tool", "官方", "Playwright MCP",
            "控制本地浏览器打开网页、点按钮，适合远程连服务器调试页面",
            "assets/playwright-docs-intro-20261116.jpg", "Playwright 浏览器打开文档页缩略图",
            "发给 Codex 的请求 · Playwright", PROMPT_P68_PLAYWRIGHT,
            "Playwright MCP 效果与官网图", PREVIEW_P68_PLAYWRIGHT,
            GUIDE_P68_PLAYWRIGHT, reveal=1,
        )
        + mcp_card_visual(
            "tool", "官方", "Context7",
            "写代码查最新官方文档（请求走线上，拿到摘录对版本）",
            "assets/context7-home-official.jpg", "Context7 官方网站首页缩略图",
            "发给 Codex 的请求 · Context7", PROMPT_P68_CONTEXT7,
            "Context7 效果与官网图", PREVIEW_P68_CONTEXT7,
            GUIDE_P68_CONTEXT7, reveal=2,
        )
        + mcp_card_visual(
            "ctx", "社区", "MCP for Blender",
            "操作打开的 Blender 建 3D 模型；操作前存盘，看 3D 视窗结果",
            "assets/blender-torus-20261116.jpg", "Blender 3D 视窗圆环缩略图",
            "发给 Codex 的请求 · Blender", PROMPT_P68_BLENDER,
            "MCP for Blender 效果与仓库图", PREVIEW_P68_BLENDER,
            GUIDE_P68_BLENDER, reveal=3,
        )
        + "</div></div>"
    ),
    steps=["12306 查车次（只查不买）", "Playwright 弹浏览器调试网页", "Context7 查最新官方文档", "Blender 在 3D 窗口建模型"],
    refs=[
        ref("12306-mcp", DOC_12306, "开源项目"),
        ref("Playwright MCP", DOC_PLAYWRIGHT, "官方仓库"),
        ref("Context7 官网", "https://context7.com", "官方网站"),
        ref("MCP for Blender", DOC_BLENDER, "开源项目"),
    ],
)


# ---------- 其他推荐、自检与小结 ----------
scene(
    id="p69", segment="其他推荐",
    label="还可以顺手看看这三个公开演示", title="还可以顺手看看这三个公开演示",
    lead="这页是官方与社区公开演示，看清前提再按需选装，不用一口气全装齐",
    html=(
        '<div class="ch4-rec-grid" style="height:calc(100% - 8px)">'
        '<div class="p-box ch4-rec-card" data-role="tool" data-reveal="0">'
        '<div class="ch4-mcp-head"><span class="p-tag" data-role="tool">官方</span><h3>GitHub MCP</h3></div>'
        '<p style="margin:0;font-size:17px;line-height:1.35">只读直接列 Issue，真要新建修改会先弹确认</p>'
        '<div class="ch4-shot"><a href="assets/github-mcp-open-issue-official.gif">'
        '<img src="assets/github-mcp-open-issue-official.gif" '
        'alt="VS Code Copilot 调用 GitHub MCP：先列出 Issue，新建前弹出确认"></a></div></div>'
        '<div class="p-box ch4-rec-card" data-role="tool" data-reveal="1">'
        '<div class="ch4-mcp-head"><span class="p-tag" data-role="tool">官方</span><h3>MiniMax MCP</h3></div>'
        '<p style="margin:0;font-size:17px;line-height:1.35">生成图片、语音或视频后，打开本地文件亲眼看</p>'
        '<div class="ch4-shot"><a href="assets/minimax-mcp-video-result-official.jpg">'
        '<img src="assets/minimax-mcp-video-result-official.jpg" '
        'alt="系统播放器正在播放 MiniMax 生成的冲浪视频"></a></div></div>'
        '<div class="p-box ch4-rec-card" data-role="ctx" data-reveal="2">'
        '<div class="ch4-mcp-head"><span class="p-tag" data-role="ctx">社区</span><h3>FreeCAD MCP</h3></div>'
        '<p style="margin:0;font-size:17px;line-height:1.35">画工业零件三维模型，要在软件窗口看着它画出来</p>'
        '<div class="ch4-shot"><a href="assets/freecad-mcp-flange-official.gif">'
        '<img src="assets/freecad-mcp-flange-official.gif" '
        'alt="对话里调用 FreeCAD MCP，右侧窗口逐步画出法兰盘三维模型"></a></div></div>'
        '</div>'
    ),
    steps=["GitHub 官方 MCP（动图）", "MiniMax 官方 MCP（截图）", "FreeCAD 社区 MCP（动图）"],
    refs=[
        ref("GitHub MCP v0.3.0 发布说明", "https://github.com/github/github-mcp-server/releases/tag/v0.3.0", "公开演示"),
        ref("MiniMax-AI/MiniMax-MCP 仓库", "https://github.com/MiniMax-AI/MiniMax-MCP", "公开演示"),
        ref("neka-nat/freecad-mcp 仓库", "https://github.com/neka-nat/freecad-mcp", "公开演示"),
    ],
)

scene(
    id="p70", segment="自检与交接",
    label="AI 说「改好了」，下一步你先干嘛", title="AI 说「改好了」，下一步你先干嘛？",
    lead="别光信 AI 嘴上说了什么，一定亲自打开原件 check 一遍",
    html=(
        COMMON_CSS
        + '<span class="p-pause" data-reveal="0">暂停 · 先自己想 5 秒，再看右侧清单</span>'
        '<div class="ch4-2col" style="grid-template-columns:minmax(0,1.08fr) minmax(0,0.92fr);gap:14px;align-items:stretch;margin-top:6px">'
        '<div class="p-box" data-role="us" data-reveal="0" style="padding:10px 14px;display:flex;flex-direction:column;gap:8px">'
        '<div class="p-head" style="margin-bottom:0"><h3 style="font-size:20px">如果聊天框里写着「文档已经改好了」或「多维表格已建好」</h3><span class="p-tag" data-role="us">自检</span></div>'
        + img_thumb("assets/flow-verify-habit.gif", "动图说明：AI 回复改好了先停一步，打开原件看位置、标题字段、正文数字三件事", badge="动图 · 点击放大", height=188)
        + '</div>'
        '<div style="display:flex;flex-direction:column;gap:8px;justify-content:space-between">'
        '<div class="p-box" data-role="ok" data-reveal="1" style="padding:10px 14px">'
        '<span class="p-tag" data-role="ok">✓ 亲眼打开原件查这 3 样</span>'
        '<ol style="margin:8px 0 0;padding-left:20px;font-size:17.5px;line-height:1.5;display:grid;gap:4px">'
        '<li><b>位置放对没</b>：是不是建在指定的那个目录里</li>'
        '<li><b>标题/字段对不对</b>：表名和列名有没有漏或写错</li>'
        '<li><b>内容改歪了没有</b>：该改的改没改，不该动的动没动</li>'
        '</ol></div>'
        '<div class="p-bar is-light" data-reveal="2" style="font-size:17px;padding:8px 12px">'
        '画图看本地图片、查路线开浏览器、写代码看实测——都算同一个习惯：<b>别只看聊天框</b>'
        '</div></div></div>'
    ),
    steps=["先自己想一下", "亲眼打开原件查这 3 样", "所有外部工具都用同一条习惯"],
)

scene(
    id="p71", segment="自检与交接",
    label="小结", title="这一节带走什么",
    lead="挑自己用得上的工具跑通留笔记，第 5 章接着拿 4.5 定好的文档正式写代码",
    html=sketch_recap(
        "记住一条", "KEY",
        ["先对来源", "再看实物", "别只信 AI 嘴上说"],
        "带走这两样",
        ["跑通一两个顺手工具的测试记录", "标清坑点和前提的常用工具清单"],
        "下一章", "第 5 章 · 正式写代码", "拿着 4.5 定好的五份规格文档，从下章开始一步步实现 JSON Diff",
    ),
    steps=["记住一条习惯", "带走这两样", "带着 4.5 文档进入第 5 章"],
)

lesson.write()
