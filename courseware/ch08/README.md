# 第 8 课维护指南

每节一份 JSON 内容源，下文简称“节源”。跨节共用的原问集中在 [queries.json](queries.json)。讲师从[逐字稿页](#speaker)改口播，Agent 先看[本课写入规则](AGENTS.md)。所有命令从仓库根目录运行。

[标准流程](#workflow) · [文件架构](#files) · [四节结构](#sections) · [查找与改稿命令](#commands) · [检查与交接](#verify) · [冲突与恢复](#recovery)

| 要做的事 | 从哪里开始 | 保存后重点核对 |
| --- | --- | --- |
| 讲师改已有口播 | [本机服务](#speaker) | 刷新对应的 PPT 或素材页 |
| Agent 改一句口播、一个 PPT 引导语 | [`read` → `save`](#field) | 目标段落、同一步画面及前后过渡 |
| 改标题、画面、步骤、分镜、素材或分节稿正文 | [`read-section` → `preview-section` → `save-section`](#section-edit) | 文件差异、分节稿授权、页面和跳转 |
| 只增删或移动 8.2 微镜头 | [`read-shots` → `save-shots`](#shots) | 镜号、操作提示、口播起点、镜头细表 |
| 改共用原问 | [`read-queries` → `preview-queries` → `save-queries`](#queries) | 各节引用、复制按钮、终端证据 |
| 查 8.3、8.4 的 M1、M2、M3 实现和实测结果 | [M 系列备课材料](materials/m-series/README.md) | 区分交付、程序判分与整题复核，按批次和题号取证 |
| 查 8.3 五段分镜和录制停点 | [8.3 分节稿](../../docs/outline/ch08-03-narrative.md#plan) · [录前准备](../../docs/agents/lesson-8-experiments.md#prep) | [PPT](index.html?mode=slides&step=0#p11) · [逐字稿](http://127.0.0.1:8881/courseware/ch08/speaker.html#8.3-1) · [22 镜清单](http://127.0.0.1:8881/courseware/ch08/materials.html#section-8.3) |
| 准备 8.3、8.4 的新画面或未定稿分镜 | [标题占位与草稿](#drafts) | 区分正式页面、节内草稿和讨论稿 |
| 改手绘图、布局或交互 | [播放器代码](#code) | 实际播放、独立阅读、编辑回归 |
| 改生成规则、保存机制或分镜类型 | [工具开发手册](../../tools/ch08_sync/README.md#modules) | 输入、输出、回归测试 |
| 调整整课教学主线 | [Discussion](../../docs/outline/ch08-discussion.md#sections) | 单独核对讲师对该文档及内容的授权 |

<a id="workflow"></a>

## 标准流程

1. **接手。** 按[仓库交接规则](../../AGENTS.md#本地-git-与交接)核对分支和工作区。执行下方检查，若已有差异，先查[冲突与恢复](#recovery)。
2. **定位。** 对照目标分节稿和实际页面，按[各节结构](#sections)找到分镜和字段。涉及教学稿时先核对[写入权限](../../docs/outline/README.md#write-permission)。
3. **改稿。** 从上表选择最小修改范围。改一句就读一段。涉及关联字段时导出整节，编辑仓库外的副本，预览后再保存。移动对象时保留 ID，新对象另给 ID。
4. **核对并交接。** 保存后再运行同一条检查，按[核验清单](#verify)对照实际差异与页面。

```sh
python3 tools/ch08-edit.py check
```

`check` 只读重建，逐字节比对[生成文件](#files)。逐节查看 `stories`（分镜）、`pages`（PPT 页）、`steps`（PPT 步骤）、`paragraphs`（口播段落）、`materials`（登记的素材或终端数）、`pending`（地址为空的素材 ID）和 `drafts`（草稿 ID）。数量随改稿变化，以本次输出为准。`pending` 为空也不能证明产品已验收或终端可运行。

<a id="files"></a>

## 文件架构

```text
讲师逐字稿页面 → 本机服务 8881 ─┐
                              ├→ 统一保存程序
Agent → tools/ch08-edit.py ───┘

统一保存程序
├─ 读取 courseware/ch08/ 下的输入，合入本次修改
│  ├─ section-8.1.json、section-8.2.json、section-8.3.json、section-8.4.json
│  ├─ queries.json       跨节原问，按题号引用
│  └─ materials/minimal-agent/agent.py   8.2 极简 Agent 循环源码（自动同步到循环代码 PPT）
│
└─ 临时生成、校验引用与版本、核对权限，写回变动的源和生成结果
   ├─ courseware/ch08/
   │  ├─ lesson.js、script.json                       PPT 与口播
   │  ├─ storyboard-8-1.js 至 storyboard-8-3.js       分镜与定位
   │  ├─ storyboard-scripts.json、lesson-sources.js   非 PPT 口播与素材
   │  └─ harness-loop.js 中的阅读说明和循环代码         阅读版
   └─ docs/outline/ch08-0X-narrative.md                四份分节稿
```

下游目前共 **8 个课件文件和 4 份分节稿**。页面外壳、画图代码和独立的教学设计文档各有自己的维护位置。

| 文件或目录 | 维护边界 |
| --- | --- |
| [Discussion](../../docs/outline/ch08-discussion.md)、[产品开发](../../docs/agents/lesson-8-agent-build.md)、[知识实验](../../docs/agents/lesson-8-experiments.md)、[教学材料](../../docs/agents/lesson-8-teaching.md) | 分别记录整课设计、产品、实验、取材。保存节源不会改写它们 |
| [四份节源](#sections)与[原问表](queries.json) | 口播、画面说明、教学要点可以分开写，复用同一句原问时引用题号 |
| [极简 Agent](materials/minimal-agent/agent.py) | 8.2 实操与循环代码页的唯一源码来源，运行后自动落盘 Inspect AI `.eval` 日志 |
| [PPT](index.html)、[逐字稿](speaker.html)、[素材清单](materials.html) | 页面读取上图的生成数据。在浏览器核对结果，改教学内容回到对应节源 |
| [分节稿目录](../../docs/outline/) | 分节稿用于阅读、审查和定位。正文来自 `teachingMarkdown`，表格按节源字段生成。改稿时按[整节流程](#section-edit)操作 |

<a id="sections"></a>

## 四节内部结构

读文件时从节号开始，按 `groups[] → stories[]` 找分镜。用 `read-section` 导出时，外层是 `{rev, section}`，下面的结构位于其内层 `section` 对象。

```text
section-8.X.json
├── schema、section、playerSection           格式版本、节号、播放器段名
├── sources                                8.1、8.3、8.4 的素材登记
├── cases、terminals                       8.2 的案例别名与终端登记
├── groups[]                               讲述段，label 是段名
│   └── stories[]                          分镜，共用 id、kind
│       ├── theme、points、supplement、status    8.1 至 8.3 分镜各列
│       ├── kind = ppt
│       │   └── slide                      页 id、title、lead、layout 等
│       │       └── steps[]                步骤 id、place、frame、action、paragraphs[]
│       ├── kind = web                     links[]、action、paragraphs[]
│       └── kind = terminal                links[]、action、reading
│           └── paragraphs[] 或 shots[]    整段口播或逐镜口播，二选一
│               └── 每镜                   id、title、cue、focus、frame、paragraphs[]
├── teachingMarkdown[]                     分节稿正文，逐行保存
└── drafts[]                               8.3、8.4 暂未进入正式分镜的内容
```

`paragraphs[]` 的每段只有一个稳定的 `id` 和对应的 `text`。PPT 步骤的 `place` 是画面定位，`frame` 给播放器，`action` 是讲师操作提示。口播只写要念的话。某些页省略 `slide.title` 时沿用 `theme`。改主题前先看标题是否也会变化。

| 节源与分节稿 | 如何定位和修改 |
| --- | --- |
| [8.1 节源](section-8.1.json) · [分节稿](../../docs/outline/ch08-01-narrative.md) | PPT 用 `pptCode` 关联分镜与页面。网页用 `links[].source` 引用 `sources`。第一条链接的 `promptKey` 是主问题，其他链接默认沿用，也可单独指定。`8.1-5` 的两个入口分别引用 Q2、Q3 |
| [8.2 节源](section-8.2.json) · [分节稿](../../docs/outline/ch08-02-narrative.md) | PPT 的 `frame.case` 和终端的 `terminals[编号].case` 经 `cases` 查题号，如 `fps → Q2`。`links[].terminal` 指向终端命令清单。`8.2-4` 分微镜头，`8.2-5` 用整段口播 |
| [8.3 节源](section-8.3.json) · [分节稿](../../docs/outline/ch08-03-narrative.md) | 五段 22 镜、9 页 PPT 按分组顺序播放。第三段按工具、上下文、运行控制、可观测性四关审查 M1，每关由代码/离线实测接 1 页 PPT。第四段先在第 13 镜用 Kimi high 现场跑 D15，再从第 27 镜接到第 14–18 镜，拆解 MiniMax 第三次实测。`links[].anchor` 定位代码或回放，`frame.source` 和 `frame.links` 控制 PPT 的演示及阅读入口。分节稿的五段设计保存在 `teachingMarkdown`，播放器从 `groups` 生成分镜表 |
| [8.4 节源](section-8.4.json) · [分节稿](../../docs/outline/ch08-04-narrative.md) | 沿用 `节号-页ID`。例如 `8.4-p15` 第一步引用 `sources.initialReport`。补材料时查 `need`，填入经核对的 `url`，保留原来的素材 ID |

**同一数据只填一次。** 8.1、8.2 的表格、步数、镜号和口播起点由程序生成。分节稿保留原锚点，生成后检查[稿件结构](../../docs/agents/courseware-workflow.md#ch08-storyboard-spec)及[行数限制](../../docs/outline/README.md#在授权范围内维护和交接)。

| 节源中的位置 | 可直接复用的写法 |
| --- | --- |
| 8.1、8.2 的 `teachingMarkdown` | `{{overview}}` 插入分镜总表。8.2 另用 `{{detail}}` 插入镜头细表 |
| PPT 分镜的 `status` | `{{steps}}` 取当前页的步骤数 |
| 8.2 微镜头分镜的 `points` | `{{count}}` 取本组镜头数。`{{title:8.2-4/code}}` 取指定镜头的标题 |
| 8.2 微镜头分镜的 `action` | `8.2-4` 的 `{{shot:decision}}` 取本组 `decision` 镜头的序号。换组时先核对该组的镜头 ID |
| 8.2 的 `teachingMarkdown` | `{{count:8.2-4}}` 取指定分镜的镜头数，`{{counts}}` 列出各组镜头数，`{{total}}` 取合计。也可复用镜头标题 |

<a id="drafts"></a>

### 8.3、8.4 从草稿到正式页面

- **已有页面。** 8.3 共 9 页 PPT（标题统一陈述句），按最小工具缺口、倒推查法与边界、总装图、四关审查（工具/上下文/运行控制/可观测性）、通道归类与交验收口组织。P3–P7 穿插精简合并后的 [7 张原文截图](materials/external/README.md)（共 5 个引文步），点击图片或出处可跳转。单张引文用 `frame.referenceImage`、`citation`、`original`、`caption`，同屏双卡用 `frame.references` 数组。新增截图时同步更新登记表和 `tools/build-site.py` 白名单。VS Code 主讲源码，M1 网页现场检索，Inspect View 逐轮回放。第 17 镜切到[通道归类页](index.html?mode=slides&step=0#p12b)后回第三轮。配套材料有[代码导读](materials/m-series/walkthrough/index.html)、[Kimi 启动与原问](materials.html?story=8.3-13)、[MiniMax 回放入口](materials.html?story=8.3-27)和[公开选段](materials/m-series/replay/index.html#start)。[M1-E01 的 D36 选段](materials/m-series/replay/d36.html#start)留给 8.4。8.4 的 15 个口播停点仍共用 `p15` 标题页。
- **旧链接定位。** 已移除的页用 `frame.legacyCue` 导向相关主题。例如旧锚点 `p30-step-1` 指向现有的 `p11c` 第一步，实际改稿用 `8.3-5/step1/v01`。
- **待补素材。** 已引用的素材保留 `url: null` 和具体的 `need`。正式素材登记与引用集合必须相等。增加或移除素材时，在同一次整节编辑中处理登记和引用。
- **未定稿内容。** 在 `drafts` 中保存如 `{"id":"draft-a","text":"待核对素材"}` 的对象。ID 不与正式分镜重复。草稿不进入页面、逐字稿或分节稿。定稿时补齐字段，移入 `groups[].stories`，同时移除草稿。
- **新画面类型。** [8.3 分镜讨论稿](../../discuss/2026-12-17-ch08-8.3-storyboard-draft.md)不会自动导入。8.4 的正式分镜目前只支持 PPT。若要给 8.4 加入网页或终端，先按[工具扩展清单](../../tools/ch08_sync/README.md#extend)接入，再把定稿内容转入节源。

<a id="commands"></a>

## 查找与改稿命令

命令行入口为 [tools/ch08-edit.py](../../tools/ch08-edit.py)。以下示例各自从读取开始，同一个示例的多步命令要在同一终端中执行。

<a id="speaker"></a>

### 讲师页面

运行 `sh tools/edit-courseware.sh --local 8881` 启动或复用本工作区的 8881 服务。打开[逐字稿](http://127.0.0.1:8881/courseware/ch08/speaker.html)，对照 [PPT](http://127.0.0.1:8881/courseware/ch08/index.html?mode=slides#p01) 和[素材清单](http://127.0.0.1:8881/courseware/ch08/materials.html)。直接打开 HTML 时只读。端口被占用时先确认服务版本和工作区。Agent 的命令行直接调用同一套保存程序，无需启动 HTTP 服务。

点击口播，Enter 或移开焦点保存，Shift+Enter 段内换行，Esc 放弃当前草稿。同一标签页可撤销、重做。保存后刷新已打开的 PPT 和素材页。若页面提示只读或版本不符，先复制未保存的文字，再刷新。

<a id="field"></a>

### 找到一句话并修改

下面的只读脚本按节号和关键词查找段落。第一列是 `read` 要用的标识，第二列是 PPT 页 ID 或分镜类型，最后是展开后的口播。替换首行的 `8.2` 和 `帧率` 即可查其他内容。比如用 `8.2 p03f` 查一页，用 `8.2 8.2-3/function` 查一个微镜头，用 `8.1 ""` 列出整节。

```sh
python3 -B - 8.2 帧率 <<'PY'
import sys
from tools.ch08_sync import render

section, keyword = sys.argv[1:]
doc = render.load(render.CH / render.SOURCES[section])
queries = render.load(render.CH / "queries.json")
pages = {s["id"]: s["slide"]["id"] if s["kind"] == "ppt" else s["kind"]
         for s in render.stories(doc)}
for ref, paragraph in render.voice_map(doc).items():
    page = pages[ref.split("/")[0]]
    text = render.voice_text(paragraph["text"], queries)
    if keyword in text or keyword in ref or keyword == page:
        print(ref, page, text)
PY
```

口播标识为 `分镜ID/步骤或微镜头ID/段落ID`。没有步骤或微镜头时中间用 `body`。引导语用 `分镜ID/lead`。下面四条命令只读取当前值。

```sh
python3 tools/ch08-edit.py read 8.1-2/body/v01
python3 tools/ch08-edit.py read 8.2-4/code/v01
python3 tools/ch08-edit.py read 8.3-1/step1/v01
python3 tools/ch08-edit.py read 8.4-p15/step1/v01
```

用 `mktemp -d` 为本次修改创建独立目录。重定向前确认目标路径位于临时目录。

```sh
work=$(mktemp -d)
python3 tools/ch08-edit.py read 8.2-4/code/v01 > "$work/field.json"
cat "$work/field.json"
```

编辑 `$work/field.json`，保留 `ref`、`old`、`version`，只增加字符串字段 `new`，填入获准的新文字。一次改一段，不能填空段或用空行拼接多段。引导语只允许从命令行改为单行。核对后保存。

```sh
python3 tools/ch08-edit.py save < "$work/field.json"
```

单段编辑传实际显示的文字，不填模板。保存时只自动识别以问号结尾的完整原问，或把末尾问号改为中文句号的题干。改述或换用其他标点后，检查节源是否仍保留需要的引用。要显式指定引用，在整节副本的口播中写 `{{query:Q2}}`，只去掉末尾问号写 `{{queryStem:Q2}}`。

<a id="section-edit"></a>

### 整节编辑与预览

以补充 8.3 素材为例。显式写节号，省略时默认读取 8.2。

```sh
work=$(mktemp -d)
python3 tools/ch08-edit.py read-section 8.3 > "$work/section.json"
```

保留外层 `rev`，只编辑 `section` 内相关字段。例如核对 `section.sources["8.3-html-2"].url` 与 M1 本机服务地址是否一致。保留节源顶层键集合、节号和 `playerSection`。先预览，不替换教学文件。

```sh
python3 tools/ch08-edit.py preview-section < "$work/section.json"
```

看 `changed` 列出的文件、`diff` 每处差异和 `requires_narrative`。仅改上述素材地址，预期改变 `section-8.3.json` 和 `lesson-sources.js`。确认符合授权且不涉及分节稿时，执行下列命令。

```sh
python3 tools/ch08-edit.py save-section < "$work/section.json"
```

例如要调整 `8.2-2` 的步数，改为导出 `8.2`，在 `groups[].stories[]` 找到 `id = "8.2-2"`，确认 `slide.id = "p03f"`。调整 `slide.steps`，逐步核对画面、操作和口播，保留 `status` 中的 `{{steps}}`。预览时检查分镜总表的步数和手写正文有没有出入。

如果 `requires_narrative` 为 `true`，先核对将改哪份分节稿、哪几行。**只有已取得讲师对该稿及对应内容的明确授权，才改用** `python3 tools/ch08-edit.py save-section --update-narrative < "$work/section.json"`。该参数只允许程序落盘，不能代替授权。

<a id="shots"></a>

### 8.2 微镜头

```sh
work=$(mktemp -d)
python3 tools/ch08-edit.py read-shots 8.2-4 > "$work/shots.json"
```

保留 `story` 和 `rev`，只增删、移动 `shots` 内的整镜。新增镜头按同组对象补齐 `id`、`title`、`cue`、`focus`、`frame` 和 `paragraphs`。调序时保留原镜头全部内容。核对分节稿授权后执行 `python3 tools/ch08-edit.py save-shots --update-narrative < "$work/shots.json"`。

单段和微镜头命令没有单独的预览命令。要预览镜头变动、修改现有镜头标题或同步调整被删除的镜头引用，用[整节流程](#section-edit)。仅改已有镜头中的一句话，使用[单段命令](#field)。

<a id="queries"></a>

### 共享原问

```sh
work=$(mktemp -d)
python3 tools/ch08-edit.py read-queries > "$work/queries.json"
```

保留整课版本 `rev`，在 `queries` 内按题号维护 `title` 和 `text`。先查[题号与证据约定](../../docs/agents/courseware-workflow.md#queries)。核对预览后再执行保存。

```sh
python3 tools/ch08-edit.py preview-queries < "$work/queries.json"
```

```sh
python3 tools/ch08-edit.py save-queries < "$work/queries.json"
```

回到[原问与复制](http://127.0.0.1:8881/courseware/ch08/materials.html#queries)，逐处比对 PPT、逐字稿、复制结果和终端输入，核对简述及取材要求是否仍适用。与实跑备份冲突时先核实题号和证据。

<a id="code"></a>

## 播放器维护入口

| 要排查的问题 | 看哪些文件 |
| --- | --- |
| PPT 布局、翻页、手绘图 | [chapter-player.js](chapter-player.js)、[storyboard.js](storyboard.js)、[agent-intro.js](agent-intro.js)、[harness-loop.js](harness-loop.js)、[harness-design.js](harness-design.js) 和对应 CSS。`harness-loop.js` 的 `read` 与 `loopCode` 分别由节源和 `materials/minimal-agent/agent.py` 生成，手改图示时避开这两块 |
| 8.3 的代码与实测选段 | [代码导读](materials/m-series/walkthrough/walkthrough.js)引用[带行号的源码节选](materials/m-series/walkthrough/source.js)。源码变更后逐行核对。实测选段按[实验指南](../../docs/agents/lesson-8-experiments.md#prep)复核，不上传原始日志 |
| 逐字稿定位、编辑或素材展示 | [逐字稿适配](narration/adapter.js)、[共用编辑器](../shared/script-editor.js)、[素材页](materials.js) |
| 页面加载旧版脚本、段落映射或保存异常 | 从[程序入口](../../tools/ch08_sync/README.md#modules)追踪页面与保存服务的调用关系 |

旧命令 `sync-storyboard.py` 和 `rebuild-lesson.py` 对第 8 课只做核对。不要尝试用它们从生成件反向更新节源。

<a id="verify"></a>

## 检查与交接

```sh
git status --short --branch
git diff --stat
git diff --check
git diff
```

- **核对修改范围。** 单段和微镜头保存的 `source` 给出节源，`changed` 只列变化的生成件。PPT 口播通常同步到 `script.json` 和 `lesson.js`，网页与终端口播同步到 `storyboard-scripts.json` 和本节分镜脚本。提交时别漏掉节源。未跟踪文件要另外查看。
- **核对实际效果。** 按[课件交验流程](../../docs/agents/courseware-workflow.md#lesson-preview)走录制和阅读两条路径。核对前后过渡、图中文字与口播、停点和素材往返。例如口播从三项改成四项，还要看手绘图是否仍画了三项。检查通过不代表已实跑、试讲或验收。
- **核对回归与提交范围。** 改过播放器、生成器或保存程序时，运行[工具回归测试](../../tools/ch08_sync/README.md#tests)。按[本地 Git 与交接](../../AGENTS.md#本地-git-与交接)处理暂存与提交。推送前另查远程分支及待推送的完整提交范围。

<a id="recovery"></a>

## 冲突与恢复

| 遇到的情况 | 处理方式 |
| --- | --- |
| 两人同时改稿 | 同一工作区内不同段可依次保存。同一段被改过，即使文字改回原样，旧请求也会冲突。浏览器可核对新稿后合并，或保留草稿 |
| 命令行退出码 3 | 重新读取并合并，不能只换版本号重试。单字段比较字段版本，微镜头和整节比较小节版本，原问比较整课版本 |
| 页面提示结构已变 | 整节或微镜头保存有变化时，本节旧段落版本过期，单改 `drafts` 也如此。共享原问变更会使各节旧请求过期。先复制草稿，再刷新核对。刷新后侧栏可取回旧稿，关闭标签页前另存未处理的内容 |
| `check` 报节源与文件不一致 | 保留现场，查 `git diff` 和并行任务。区分未同步的外改与保存中断，核实应保留的内容后再通过统一入口修改。不要强行覆盖、删缓存或用生成件反向改写节源 |
| 保存中断或存在事务日志 | 暂停其他写入，保留 `.cache/ch08-sync/`，运行 `python3 tools/ch08-edit.py recover`，再做[只读检查](#workflow)。遇到额外改动时保留现场，参照[恢复机制](../../tools/ch08_sync/README.md#transaction)核对 |
| 需要撤销已完成的保存 | `recover` 只处理中断事务。讲师可在原标签页撤销，Agent 可基于最新内容提交反向修改。整次迁移的历史回退点为 `64f0e9e`，跨版本回退前另存后续工作，在独立检出中验证配套工具、数据与服务 |

多人改稿时通过[本机服务](#speaker)核对页面，避免在保存过程中直接读取多个本地文件。跨机器合并后重新执行 `check`，再核对实际页面。
