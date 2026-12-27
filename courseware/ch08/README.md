# 第 8 课维护指南

**换机讲课**　安装 Git、uv 和 Python 3，检出 `ch08` 后在仓库根目录运行以下命令。首次安装依赖需要联网。

```sh
uv sync --locked
sh tools/edit-courseware.sh --ch08
```

使用默认端口 8881 联动产品与日志。打开[逐字稿](http://127.0.0.1:8881/courseware/ch08/speaker.html)、[素材清单](http://127.0.0.1:8881/courseware/ch08/materials.html)或[健康检查](http://127.0.0.1:8881/__ch08/health)。看到 `ready: true` 即可回放，无需复制数据库、配置密钥或另装 SDK。现场向模型发题前在对应产品页配置密钥，终端实跑见[极简版说明](materials/minimal-agent/README.md)。

每节一份 JSON 内容源，下文简称“节源”。跨节共用的原问集中在 [queries.json](queries.json)。讲师从[逐字稿页](#speaker)改口播，Agent 先看[本课写入规则](AGENTS.md)。所有命令从仓库根目录运行。

[标准流程](#workflow) · [文件架构](#files) · [五节结构](#sections) · [查找与改稿命令](#commands) · [检查与交接](#verify) · [冲突与恢复](#recovery)

| 要做的事 | 从哪里开始 | 保存后重点核对 |
| --- | --- | --- |
| 讲师改已有口播 | [本机服务](#speaker) | 刷新对应的 PPT 或素材页 |
| Agent 改一句口播、一个 PPT 引导语 | [`read` → `save`](#field) | 目标段落、同一步画面及前后过渡 |
| 改标题、画面、步骤、分镜、素材或分节稿正文 | [`read-section` → `preview-section` → `save-section`](#section-edit) | 文件差异、分节稿授权、页面和跳转 |
| 只增删或移动 8.2 微镜头 | [`read-shots` → `save-shots`](#shots) | 镜号、操作提示、口播起点、镜头细表 |
| 改共用原问 | [`read-queries` → `preview-queries` → `save-queries`](#queries) | 各节引用、复制按钮、终端证据 |
| 维护全课代码/日志/网页书签 | [bookmarks.json](bookmarks.json) + `python3 tools/sync-ch08-bookmarks.py` | 跑 `--check` 核对行号区间、`v0-tools.js` 与 `harness-design.js` 书签引用 |
| 查 8.3、8.4 的 M1 至 M4 实现和实测结果 | [M 系列备课材料](materials/m-series/README.md) | 区分交付、程序判分与整题复核，按批次和题号取证 |
| 查 8.3 四段分镜和录制停点 | [8.3 分节稿](../../docs/outline/ch08-03-narrative.md#plan) · [录前准备](../../docs/agents/lesson-8-experiments.md#prep) | [PPT](index.html?mode=slides&step=0#p11) · [逐字稿](http://127.0.0.1:8881/courseware/ch08/speaker.html#8.3-1) · [素材清单](http://127.0.0.1:8881/courseware/ch08/materials.html#section-8.3) |
| 增减、调整 PPT 或接入新画面 | [分节接入与跨节验收](#chapter-slides) · [草稿](#drafts) | 普通入口、跨节翻页、讲述定位和静态版 |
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
│  ├─ section-8.1.json、section-8.2.json、section-8.3.json、section-8.4.json、section-8.5.json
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
| [五份节源](#sections)与[原问表](queries.json) | 口播、画面说明、教学要点可以分开写，复用同一句原问时引用题号 |
| [极简 Agent](materials/minimal-agent/agent.py) | 8.2 实操与循环代码页的唯一源码来源，运行后自动落盘 Inspect AI `.eval` 日志 |
| [PPT](index.html)、[逐字稿](speaker.html)、[素材清单](materials.html) | 页面读取上图的生成数据。在浏览器核对结果，改教学内容回到对应节源 |
| [分节稿目录](../../docs/outline/) | 分节稿用于阅读、审查和定位。正文来自 `teachingMarkdown`，表格按节源字段生成。改稿时按[整节流程](#section-edit)操作 |

<a id="sections"></a>

## 五节内部结构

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
| [8.3 节源](section-8.3.json) · [分节稿](../../docs/outline/ch08-03-narrative.md) | [v0-tools.js](v0-tools.js) 按四小节编排演示页，节源保留原逐字稿的段落坐标。查看实际页序和分步用逐字稿页首的逐页安排。`ch08-edit.py check` 统计的是节源中的原始场景 |
| [8.4 节源](section-8.4.json) · [分节稿](../../docs/outline/ch08-04-narrative.md) | 讲稿沿用 `节号-页ID` 和原始停点。[harness-design.js](harness-design.js) 的 `lesson()` 声明展示页及对应停点。补材料时查 `need`，保留原来的素材 ID |

**同一数据只填一次。** 8.1、8.2 的表格、步数、镜号和口播起点由程序生成。分节稿保留原锚点，生成后检查[稿件结构](../../docs/agents/courseware-workflow.md#ch08-storyboard-spec)及[行数限制](../../docs/outline/README.md#在授权范围内维护和交接)。

| 节源中的位置 | 可直接复用的写法 |
| --- | --- |
| 各节 `teachingMarkdown` | `{{overview}}` 可选，按需插入八列分镜总表（不再强制要求或由程序回读）。8.2 另用 `{{detail}}` 插入镜头细表 |
| PPT 分镜的 `status` | `{{steps}}` 取当前页的步骤数 |
| 8.2 微镜头分镜的 `points` | `{{count}}` 取本组镜头数。`{{title:8.2-4/code}}` 取指定镜头的标题 |
| 8.2 微镜头分镜的 `action` | `8.2-4` 的 `{{shot:decision}}` 取本组 `decision` 镜头的序号。换组时先核对该组的镜头 ID |
| 8.2 的 `teachingMarkdown` | `{{count:8.2-4}}` 取指定分镜的镜头数，`{{counts}}` 列出各组镜头数，`{{total}}` 取合计。也可复用镜头标题 |

<a id="drafts"></a>

### 8.3、8.4 从草稿到正式页面

- **已有页面。** 8.3 的页数和顺序见[逐页安排](speaker.html#ppt-plan)。上下文和 D15 证据页分步展开，回填实验暂留一帧。[8.3.3 上下文工程](index.html?mode=slides&step=0#p11loop)承接只读工具验收。[8.3.4 运行控制与验收](index.html?mode=slides&step=0#p12)补齐运行控制与记录，再沿 MiniMax-M4 第三次实测的[同一份 D15 记录](materials/m-series/replay/index.html#range)核对统计范围、明细回填和停止原因。讲师机的 Inspect View 使用 7575 端口，公开版使用静态回放。还没有对应口播的页面先链接到逐页安排。
- **旧链接定位。** 已移除的页通过 `frame.legacyCue` 或分节登记的 `aliases` 定位。例如旧的 `p30-step-1` 指向 `p11c` 第一步，对应原稿 `8.3-1/step3/v01`。
- **待补素材。** 已引用的素材保留 `url: null` 和具体的 `need`。正式素材登记与引用集合必须相等。增加或移除素材时，在同一次整节编辑中处理登记和引用。
- **未定稿内容。** 在 `drafts` 中保存如 `{"id":"draft-a","text":"待核对素材"}` 的对象。ID 不与正式分镜重复。草稿不进入页面、逐字稿或分节稿。定稿时补齐字段，移入 `groups[].stories`，同时移除草稿。
- **新画面类型。** [8.3 分镜讨论稿](../../discuss/2026-12-17-ch08-8.3-storyboard-draft.md)不会自动导入。8.4 的正式分镜目前只支持 PPT。若要给 8.4 加入网页或终端，先按[工具扩展清单](../../tools/ch08_sync/README.md#extend)接入，再把定稿内容转入节源。

<a id="commands"></a>

## 查找与改稿命令

命令行入口为 [tools/ch08-edit.py](../../tools/ch08-edit.py)。以下示例各自从读取开始，同一个示例的多步命令要在同一终端中执行。

<a id="speaker"></a>

### 讲师页面

在仓库根目录运行 `sh tools/edit-courseware.sh --ch08`。macOS 后台启动用 `sh tools/edit-courseware.sh --background --ch08`。脚本会启动或复用本工作区的 8881 服务，等待 Inspect View（7575）、Workflow（8863）、M3（8865）、M1（8866）就绪后打开第 8 课。打开[逐字稿](http://127.0.0.1:8881/courseware/ch08/speaker.html)，对照 [PPT](http://127.0.0.1:8881/courseware/ch08/index.html?mode=slides#p01) 和[素材清单](http://127.0.0.1:8881/courseware/ch08/materials.html)。直接打开 HTML 时只读。Agent 的命令行直接调用同一套保存程序，无需启动 HTTP 服务。

脚本会核对工作区和服务代码版本。若端口属于其他工作区，请先关闭旧服务。若本工作区的服务版本已过期，先保留草稿，停止旧服务后再运行启动命令。前台服务在原终端按 Ctrl-C 停止。通过 `--background` 启动的 macOS 后台服务用 `launchctl remove local.courseware.preview.8881` 停止。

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

<a id="chapter-slides"></a>

## 分节接入与跨节验收

[第 8 章 PPT](index.html?mode=slides)包含所有已接入画面。从首页、[8.3](index.html?mode=slides#p11)、[8.4](index.html?mode=slides#p15)、逐字稿或素材清单进入，目录和翻页顺序相同。阅读、演示、讲师版和公开版共用页序。链接只定位到某页某步，禁止用查询参数筛选、替换或隐藏整节。

1. **各节独立维护。** 8.1、8.2 沿用节源中的页面。8.3 在 [v0-tools.js](v0-tools.js) 用 `page()`，8.4 在 [harness-design.js](harness-design.js) 用 `lesson()`，按播放顺序逐行声明，首个参数直接写全章唯一的稳定 ID。新增页保留已有 ID。跨节位置由节源顺序决定，勿改其他节、按数组下标拼接或另建只在特定地址可用的预览稿。
2. **展示页与原稿分别定位。** [chapter.js](chapter.js) 保留原始场景、停点和编辑坐标。分节脚本通过 `registerSlides` 登记本节页面。[chapter-slides.js](chapter-slides.js) 在三个入口统一组装目录和定位表。8.4 的第二个参数如 `['p16', 1, 2]` 表示同一张图承接原稿 p16 前两个停点，从 PPT 默认回到第一个，从稿件进入则保留所选停点。8.3 暂未配稿的图用 `plan-页ID` 指到逐页安排。原稿返回画面查 `slideForCue`，不直接把原稿步号当作展示步号。
3. **兼容旧链接。** 并页时登记旧锚点。旧图版与原稿的 p16、p17、p18 含义不同，图版改用 `p16diag`、`p17diag`、`p18diag`。[chapter-player.js](chapter-player.js) 读取旧 `deck=8.4` 后只转换地址。新链接不带该参数。讲师机链接需有可公开的静态替代，发布素材逐项核对[站点白名单](../../tools/build-site.py)。
4. **用实际入口验收。** 从上一节末页连续前进和后退，点击上下节，在阅读目录定位后切回演示，刷新并实点逐字稿、素材回链。新增分节脚本时同步接入三个入口和发布构建，并在[导航检查](../../tools/check-ch08-navigation.py)中从分节声明独立读取预期页序。不能用播放器当前显示的页数作为唯一预期。

在仓库根目录运行 `make check-ch08` 构建站点并检查讲师版与公开版。首次构建先运行 `make setup` 和 `make viewers`。`make check` 和 Pages 工作流也会运行这项检查。仅运行 `ch08-edit.py check` 会核对节源及生成件，无法发现展示页漏接。

<a id="code"></a>

## 播放器维护入口

| 要排查的问题 | 看哪些文件 |
| --- | --- |
| PPT 布局、翻页、手绘图 | [chapter-player.js](chapter-player.js)、[storyboard.js](storyboard.js)、[agent-intro.js](agent-intro.js)、[harness-loop.js](harness-loop.js)、[harness-design.js](harness-design.js) 和对应 CSS。`harness-loop.js` 的 `read` 与 `loopCode` 分别由节源和 `materials/minimal-agent/agent.py` 生成，手改图示时避开这两块 |
| 第 8 课的代码与实测定位 | [书签](bookmarks.json)登记原始路径和行号。[源码阅读器](source-focus.js)直接读取完整文件。[Inspect 定位栏](../../tools/ch08-inspect-focus.js)按批次、样本和事件切换原生视图。更新路径或行号后运行 `python3 tools/sync-ch08-bookmarks.py` |
| 逐字稿定位、编辑或素材展示 | [逐字稿适配](narration/adapter.js)、[共用编辑器](../shared/script-editor.js)、[素材页](materials.js) |
| 页面加载旧版脚本、段落映射或保存异常 | 从[程序入口](../../tools/ch08_sync/README.md#modules)追踪页面与保存服务的调用关系 |

**本机原文定位。** 第 8 课使用同一套 [Inspect View](http://127.0.0.1:7575/)。[健康检查](http://127.0.0.1:8881/__ch08/health)列出四个本机服务的状态和缺少的原档名。回看原档无需模型密钥。现场提交问题需要配置相应模型，可能产生调用费用。

### Inspect 回放的发布与复核

从第 8 章工具栏的「运行回放」按节查看全部书签，或从对应画面直接进入。两端共用[书签表](bookmarks.json)和[定位脚本](../../tools/ch08-inspect-focus.js)。8.1 对照 D01、D04，8.2 查看预存的 Q2 和两次 Q3，8.3 比较工具和截断实验，8.4 从评测列表进入代表题，8.5 对照 SDK 单文件版 D15 的成功交答和 FineART 第二次实测的超限过程。PPT 保留原图供放大核对。

**数据范围。** 默认讲师版与 Pages 均取[随课教学节选](materials/inspect/)。课堂书签使用 17 份日志中的 25 个带事件样本。Pages 还保留两份旧版 SDK-E 回放，供历史链接访问。六批评测各保留 34 题成绩与统计，其中 14 个样本有轨迹。列表定位栏提示课堂选题，未保留轨迹的题目不能用来复查调用细节。讲师机另同步 `lab-runs/ch08-minimal-agent/logs/` 和 `lab-runs/ch08/logs/` 的现场记录，不覆盖固定书签。可刷新 [8.2 列表](http://127.0.0.1:7575/?section=8.2) 查看。若需单独核对原档，在 7575 空闲时运行 `uv run --locked python tools/ch08-inspect.py --log-dir lab-runs/ch08/inspect`，该模式只从指定目录取登记文件，缺项见健康检查。

**构建与定位。** [构建器](../../tools/ch08_public_inspect.py)只读取[指纹清单](../../tools/ch08-inspect-files.json)中的文件。还原附件后检查敏感字段，临时用日期前缀让 Inspect 识别全部 JSON，打包后同步恢复文件名和列表索引，逐份回读比较。沿用 `inspect-d15/` 路径以兼容旧链接，全章共用一套静态资源。公开书签保留批次、样本、epoch、事件和标签，将 .eval 映射为 .json。定位栏切换时用 URL 的 stop 参数记录位置名称，同一事件内也可区分多个停点。改名会影响已分享的停点链接，复核时需注意兼容。

**变更与 review。**

1. 新增或替换随课节选时检查消息、工具、评分、元数据和附件的公开范围，核对需要的上下文后更新 SHA-256。不要直接打包私人原档或用批量刷新指纹代替审核。
2. 在书签表登记入口，运行 `python3 tools/sync-ch08-bookmarks.py`。在定位脚本登记事件、标签与原文匹配，给同一记录中的不同停点使用不同名称。在对应 PPT 核对实际按钮和回放菜单。
3. `make check-ch08` 构建并检查两版导航，在独立静态服务上走查公开书签和可见高亮。讲师机启动默认服务后再运行 `uv run --locked python tools/check-ch08-replays.py --live`，逐处比对选中项和高亮文字。8.2 列表允许本机多出现场任务，三份固定记录分别核对。
4. 抽查 M1 列表、M3 D36 同事件的名单和核对声明、SDK D15 的前后切换与刷新。发布后从 Pages 课件再次打开代表题，核对真实部署路径和缓存。

Inspect 服务启动时将选中的日志和已安装的 Inspect View 资源复制到 `lab-runs/ch08/inspect-runtime/` 下的独立运行目录，在副本上接入课堂定位导航；正常退出时清理，异常退出可能留下旧目录。健康检查会检查运行副本，并尝试从安装包恢复缺失的界面资源；无法恢复或日志缺失时显示未就绪。

8.3 可在仓库根目录配置模型密钥后运行 `uv run --locked python courseware/ch08/product/run.py M1 --question '摄像头最多的数据集有几个摄像头？'`。运行结束后，按终端打印的文件名在 [Inspect View](http://127.0.0.1:7575/) 刷新并查找；课件服务同步 `lab-runs/ch08/logs/` 下的 M1 现场记录。现场运行和课件所用的历史记录属于不同次运行，分别核对。

启动后运行 `uv run --locked python tools/check-ch08-live.py`，可在讲师机用浏览器核对 Inspect 书签、原文定位选择栏和可见高亮。检查只读本地记录，不发题。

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
