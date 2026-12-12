# 第四节素材

## 当前实录绑定（2026-11-06）

本次只核验、导出并接入已有材料，没有新运行产品。可点击的[实录导航](/ai-coding-resources/research/harness-engineering/l7-dryrun/p4-iteration-20261103/recording/index.html#bindings-source)按来源、接入、完整基线、分析状态和缺口组织。PPT psystem、panalysis、psummary已就近接入；原7份拟用请求保持。

| 课堂环节 | 已核实并接入 | 还缺什么 |
| --- | --- | --- |
| 起点与接入 | 11月3日原SPEC、实现差异说明、3份实际请求、接入中断记录、备课方核验、49项离线输出、2题真实接入及D33回放。8个产品源码与P3实操固定版一致 | 最终录课SPEC与工程清单；历史真实接入不能当当前拟用的假模型接入 |
| 完整基线 | 原Inspect已结束；34题各3次、79/102，三遍29、24、26/34。全量102条原始样本、详情和报告本次补导出 | 当前每题每版一次的首轮绑定；不截取历史最好一遍 |
| 整批分析 | 当时部分取证33条，含18次失败；s1最后原始消息与未结束状态 | 完整23次失败覆盖、AI分析返回、人工核对和优先项决定。缺的5次为D28/3、D30/3、D31/3、D34/3、D35/3 |
| 诊断与实现 | 历史D14诊断、局部实验已在原入口；只能示范方法 | 同批选中项的诊断、修改前预期、实现交互、差异与离线验证 |
| 复测与去留 | 11月4日独立查询构造实验另有完整记录，但依既定决定不拼入本节 | 本链候选版同条件复测、逐题比较、采用版本和理由 |

Inspect错误为0，产品返回error的运行仍有14次、uncertain有2次，全部计入102。任务结束不等于产品都答完。运行前21项输入指纹和3份实际请求均已核验；所有原始记录保留在私有目录。新报告是本次只读导出，原始AI分析报告未找到，不能混为一物。

### 重建本次绑定

```sh
uv run --no-project --python 3.12 --with inspect-ai==0.3.287 python docs/outline/proposals/harness-board/slides/l7-4/tools/export-iteration.py --log ai-coding-resources/research/harness-engineering/l7-dryrun/p4-iteration-20261103/runs/l7-p4a/repo/artifacts/baseline/logs/2026-11-03T14-24-23-00-00_lerobot-eval-local_hPYkyHL7GiEETZpszoWZr6.eval --label '11月3日历史基线 · 34题各3次' --output ai-coding-resources/research/harness-engineering/l7-dryrun/p4-iteration-20261103/recording/baseline
uv run python docs/outline/proposals/harness-board/slides/l7-4/tools/build-iteration.py --work ai-coding-resources/research/harness-engineering/l7-dryrun/p4-iteration-20261103 --run l7-p4a --label '11月3日历史迭代 · 接入与完整基线'
```

导航说明源为私有recording/bindings.json；原请求、回复与日志直接读取，不仿写。原Inspect使用上述固定版本的read_eval_log(resolve_attachments=True)读取：系统Python 3.9的zipfile不支持该压缩方法，不能直接解包。检索试跑材料先限定运行目录，使用rg时排除codex-home、.git、.venv和node_modules，避免扫入缓存插件。

以下保留此前材料事实与制作记录；其中“本轮”“当前迭代”指当时的11月3日历史记录，现状以上表为准。

> 2026-11-05：当前内容按讨论板P4六小节组织，结尾为方法总结。本文件保留已有案例事实、实验和请求材料；下文三判断及结尾提交新任务的旧安排不作为本轮要求。细化以重新组织材料为主，不新增评测。

2026-11-04：课堂结构以讨论板 P4 的三个判断和 [联合分镜](../STORYBOARD.md) 为准。步骤和逐字稿见 [讲解页](../speaker.html)。下文的七段、十段编号只保留当时的素材索引，不再作为当前结构。知识依据、实操原文仍见 [讲授准备](TEACHING.md)、[三个实操](PRACTICE.md)。历史材料仅在等待时讲方法。旧 PPT 导航只是材料索引。

| 素材 | 用途 | 大小 | 状态 | 入口 |
| --- | --- | --- | --- | --- |
| TEACHING.md | 每段知识、依据、讲授深度与单题推理 | 7 段 | 新内容准备稿 | [讲授准备](TEACHING.md) |
| PRACTICE.md | Codex 请求、人审位置与产出 | 3 段实操 | 教学请求展开稿；原始实际交互另存 | [实操任务](PRACTICE.md) |
| 浏览器阅读页 | 课堂直接定位题目、请求和整批分析 | 2 道原始题、3 段实操、20 条分析 | 从已有源文生成；不新增产品运行 | [评测例题](/ai-coding-resources/research/harness-engineering/case-audit-20261102/p4-teaching/evaluation-examples.html)、[实操](/ai-coding-resources/research/harness-engineering/case-audit-20261102/p4-teaching/practice.html)、[整批分析](/ai-coding-resources/research/harness-engineering/case-audit-20261102/p4-teaching/batch-analysis.html) |
| 历史原始输入包 | 实际交给 Codex 查询、比较与定位 | 数据库副本约 147 MB、3 份日志及清单 | 已生成并核对指纹；三次 AI 交接及人工复跑已完成 | [输入清单](/ai-coding-resources/research/harness-engineering/case-audit-20261102/p4-teaching/diagnosis-input/manifest.json) |
| 单题诊断证据页 | 从结果遗漏追到输入与代码入口 | 1 页、5 个遗漏对象的局部检查 | 只读核验，非完整产品复测 | [本地材料](/ai-coding-resources/research/harness-engineering/case-audit-20261102/p4-teaching/diagnosis.html) |
| 同批分析表 | AI 归类、人工核查与优先级的实物 | 20 次失败、11 道题；33 份原样本 | 失败逐条核对原事件；原因仍有待核实项 | [分析表](/ai-coding-resources/research/harness-engineering/case-audit-20261102/p4-teaching/batch-analysis.md)、[结构化证据](/ai-coding-resources/research/harness-engineering/case-audit-20261102/p4-teaching/batch-analysis.json) |
| facts.json | 当前与历史运行计数、三遍成绩、最后检查结果 | 6 组汇总 | 从既有摘要／报告重建，不手抄数字 | [facts.json](facts.json) |
| 第四节素材导航 | 定位报告、D35、历史 D14、D26、D18，并返回对应 PPT 状态 | 12 个入口 | 生成到私有录课目录 | [本地导航](/ai-coding-resources/research/harness-engineering/case-audit-20261102/recording-html/p4-guide.html) |
| 最后检查汇总 | 展示 13/18 与检查条件，不公开整套题 | 1 页 | 从已有报告提取结果；问题说明沿用 BASELINE | 本地导航“固定版本最后检查” |
| 原始实现闭环 | 连接SPEC、原始请求、实现和去留 | 已接入历史前半程 | 原接入与完整基线已有；分析到去留仍缺，见本文顶部清单 | [缺口与分镜](../STORYBOARD.md) |

在仓库根目录先按[共用快照说明](../../../case-snapshots/README.md)重建已有记录，再运行：

```sh
uv run python docs/outline/proposals/harness-board/slides/l7-4/tools/build-materials.py
uv run python docs/outline/proposals/harness-board/slides/l7-4/tools/build-lesson.py
```

只读已有材料，不执行产品、不请求模型。`facts.json` 的 B/C/D/E 从 `evaluation-summary.json` 的逐题 `epochs` 计数；最后检查从既有报告提取题数和通过数，保存源报告 SHA256。没有数据库查询或新评分，不把不同条件分差归因为某一项设计。

完整运行、题目、答案与 HTML 保存在被忽略的私有目录。导航用于本地备课；发布前仍须单独选择可公开内容。原始快照与讲师解释分开；当前完整评测第三遍和此前单题冒烟有不同入口。

新诊断材料单独重建，不覆盖旧课件：

```sh
uv run python docs/outline/proposals/harness-board/slides/l7-4/tools/prepare-teaching.py
uv run python docs/outline/proposals/harness-board/slides/l7-4/tools/build-content-materials.py
```

输入为 C 的 D14 原始样本、既有评测摘要、只读课程数据库和当前 `taskindex.py` 的拆词函数。输出在私有 `case-audit-20261102/p4-teaching/`，保存 SQL、来源指纹及局限。另生成 `diagnosis-input/`，只放数据库副本、三份原始日志及来源清单，不放诊断答案。数据库是本次教学数据，历史源码未完整恢复，不能据此声称已还原历史产品。原分词与拆词后的比较使用内存索引，不调用产品模型或改数据库；局部命中不代表端到端改进。

同目录 `batch-analysis.md` / `.json` 保存历史 C 的逐运行核验；`batch-source-manifest.json` 保存 33 份原样本及指纹，`write-batch-analysis.py` 可重建分析表并校验全部失败均已覆盖。工作分类用于整理下一步，不等于确认的根因分布。课堂只展开服务当前判断的行，不逐题讲完此表。

备课检索经验：`list_threads` 的实际 limit 上限为 50；产品文件先用 `rg --files` 定位，不假定存在 `settings.py`。替换整份分镜用文件内容更新；`apply_patch` 不接受同一补丁先删除再添加同一路径。本机未提供裸 `python` 命令，仓库脚本统一使用 `uv run python`。

浏览器核对同页不同锚点时，Playwright 的 `goto()` 可能返回 `None`，因为只改变片段定位，没有新 HTTP 响应。先验证原页面成功加载，再检查新锚点存在；不要直接读取空响应的 `status`。

回到讨论板时，`DOMContentLoaded` 之后还会异步读取 `plan.json`。应等待目标篇章的 locator 出现，再核对锚点，不能把尚未渲染当作链接失效。

本地服务把 `.md` 作为 `application/octet-stream` 返回，会触发下载，文件内的标题也不是浏览器锚点。用于现场切换的实操与分析材料应先生成 HTML 再链接到真实 `id`；保留 Markdown/JSON 作为源，不把带标题片段的 Markdown 链接当作已可定位。

“看图”浮窗的远程图片异步加载，截图前等待图片 `complete` 且 `naturalWidth > 0`；只等弹窗出现会截到尚未加载的空白区域。

本轮路径核验：`raw-C` 位于私有 `case-audit-20261102/p4-teaching/raw-C/`，不是 `case-audit-20261102/raw-C/`；跨目录检索先用 `rg --files --hidden --no-ignore` 定位，单题原始样本也直接存在案例审计根目录。输入包生成器使用后者的完整原名。

本轮实际过程的 HTML 由 `tools/build-iteration.py --work <私有运行目录> --run <运行名>` 生成；Inspect 日志由 `tools/export-iteration.py --log <明确日志> --label <名称> --output <私有输出目录>` 导出。后者使用 `uv run --no-project --python 3.12 --with inspect-ai==0.3.287 python`。逐题 JSON 保留完整原始样本，产品界面沿用已有回放组件，不触发模型请求。历史运行名为 l7-p4h，当前迭代为 l7-p4a；TEACHING.md 位于 materials/ 内。


## P4-1原生Inspect快照与浮层定位（2026-11-06）

讲师明确选择Inspect日志查看器原界面，定位仅用浮层，不改原HTML结构。第03页常显“完整评测集”和“Inspect 原始日志”；三条历史记录在同一个查看器窗口中连续推进。第04页从“核验完成标准”进入D01原字段，再在同一窗口依次看SQL、返回对照、D33预期，最后切回PPT。逐字稿共20条操作，每条后面紧跟当前停留位置的正文；浮层10处停留与`snapshot_stop`逐项对应。

| 素材 | 用途 | 范围 | 入口 |
| --- | --- | --- | --- |
| Inspect原生静态快照 | 真实题目、评分与运行事件 | 11月1日完整102条，34题各3遍；主讲选择三题第1遍，其余不删除 | [原生快照与浮层](/ai-coding-resources/research/harness-engineering/case-audit-20261102/inspect-view-20261101/recording.html?stop=d12-question) |
| 原生无浮层入口 | 核对原界面 | 原index与全部assets保持Inspect导出内容 | [原页](/ai-coding-resources/research/harness-engineering/case-audit-20261102/inspect-view-20261101/index.html) |
| 课程题集与SQL | 核对覆盖与完成标准 | 34题原始JSON全文、实际只读查询和预期 | [题集](evaluation.html#D01-raw)、[SQL](ranking.html) |

快照由`tools/build-inspect-snapshot.py`调用Inspect 0.3.287的原生bundle功能生成。它是该版本查看器加载旧日志的静态快照，不声称还原了历史录制当天的浏览器状态。`index.html`及`assets/`不修改；`recording.html`只多一个外部script标签，脚本在独立Shadow DOM中加固定浮层。导航使用原路由、原“more...”展开按钮和原字段滚动；不插入摘要或改变日志顺序、页面结构与布局。保留原.eval副本、完整JSON导出和指纹，数据与页面全部在忽略的私有目录。

2026-11-07补充：按讲师要求，定位时用蓝色选中高亮标记当前题目的Input或当前事件的完整output字段。使用CSS Custom Highlight API给原有文本Range着色，不向原内容插入mark/span，也不改写原字段或元素样式；颜色由同源外部`inspect-highlight.css`限定到该高亮。点下一处、上一处或重新定位时更新唯一标记，刷新恢复；收起浮层保留标记，经Inspect原生导航离开当前位置时清除。浏览器不支持该API时使用原生文字选区。

```sh
uv run --no-project --python 3.12 --with inspect-ai==0.3.287 python docs/outline/proposals/harness-board/slides/l7-4/tools/build-inspect-snapshot.py
uv run python docs/outline/proposals/harness-board/slides/l7-4/tools/build-lesson.py --prepare
uv run python docs/outline/proposals/harness-board/slides/l7-4/tools/build-speaker.py
uv run tools/ppt_gate.py verify docs/outline/proposals/harness-board/slides/l7-4
uv run python docs/outline/proposals/harness-board/slides/l7-4/tools/build-lesson.py
```

定位源为`inspect-stops.json`，浮层源为`inspect-navigation.js`和`.css`，文本高亮源为`inspect-highlight.css`。构建从原样本提取事件UUID，检查器比较整个解析后EvalLog、原生页面及assets指纹，并实点10处定位、前后移动、收起与刷新；逐站比较高亮原文和字段完整值，核对蓝色实际生效、旧标记清除及重新定位前后原应用DOM相同。旧`coverage-*.html`只是先前重排的核对页，P4-1已撤下入口，生成器不再重建；不能继续称它们为原始日志页面。其他小节的旧材料暂未迁移，本轮不改其讲述。

本轮读取源结构时先假定存在sections而报KeyError；本节实际顶层是items，后续按文件结构读取。预览首次连接8841失败后启动tools/serve-courseware.py；跨轮不能假定上一次的本地服务仍存活，先核对/__script/ping，再进行浏览器验收。


排名核验仍在`ranking.html`同屏并排原SQL返回和D01预期，保留SQL与JSON来源。题集显示原始JSON全文，查询对照是专门的核验材料，二者不冒充Inspect日志页面。

### 两题冒烟、完整基线与单阶段快测的日志入口（2026-12-10）

7.3.2 的两题冒烟与完整基线，以及后续五题单阶段快测，从素材清单直接进入各次运行的 Inspect `SAMPLES` 页。原始 `.eval` 和摘要仍可在各自的私有实录目录查阅。

```sh
uv run --no-project --python 3.12 --with inspect-ai==0.3.287 python docs/outline/proposals/harness-board/slides/l7-4/tools/build-iteration-inspect.py
```

用 Inspect 将完整 `.eval` 无损导出为 JSON，再生成原生静态查看器。课程预览服务不支持 Viewer 读取 `.eval` 所需的分段请求。重建后通过本节材料门禁比较整份日志，再从讲述页打开对应入口，等 `SAMPLES` 明细加载后核对题号和评分。

### 完整评测集改为原文件全文（2026-11-07）

讲师指出完整评测集仍是汇总HTML且按钮不是浮层，随后授权由备课方判断原JSON与Inspect列表两种展示方式。当前选择题集原JSON：它定义题目和完成标准；Inspect列表展示具体历史运行及评分，继续放在“Inspect原始日志”入口。原材料没有独立原生HTML，因此不将这个纯文本快照称作原生网站。

`build-evaluation-guide.py`将`courseware/ch07/materials/dataset/evals/queries.json`全文仅作HTML转义，放在一个pre文本节点；保留原顺序、缩进、全部34题、顶层元信息及所有字段。删除原分类汇总、重复字段卡片和正文内的定位链接。新增导航索引只记录原文偏移和题号，不改原文；偏移使用浏览器Range所需的UTF-16单位。所有题号、字段、前后题、文件开头、原文件及后续SQL入口均放入可收起的固定浮层，当前位置使用蓝色选中高亮。SQL页导航同步改为独立浮层。

PPT两处“完整评测集”链接均进入D01完整题目；P4-1操作4口播据当前可见category和query说明如何读题集，不再要求寻找已删除的分类总表。核验仍按D01原文→SQL→返回对照→D33 expected同窗推进，每处独立口播。20处操作、52条全节操作、116段正文及七份AI请求的数量保持。

`evaluation_source_check.py`已接入本节材料门禁：逐字比较完整源文件、核对34题及每个字段的精确文本范围、逐题实点、验证浮层收起与高亮、刷新与前后题、核验路线同窗跳转。末题D37曾因页面底部没有滚动余量而停在下半屏；现仅在文本容器外留一屏底部空白，源文本不变，并逐题断言目标起始位置。跨轮预览服务失效的处理继续按上文先检查`/__script/ping`、再启动服务。

### Screen Studio独立控制窗（2026-11-09）

讲师选择保留鼠标按钮、将定位移到录制范围外的独立窗口。Inspect、题集JSON和排名SQL的页内浮层都提供“打开独立控制窗”。连接成功后，内容窗口隐藏整块课程浮层；控制窗保留同名按钮、题号和当前位置，内容窗口继续滚动、展开并保留原文高亮。只有控制窗连接成功才隐藏原控件；弹窗被阻止时仍能使用页内浮层。

录制前在Chrome或Safari等独立浏览器打开材料，允许本站弹出窗口；分别打开题集和Inspect的控制窗。Screen Studio选择[Window](https://screen.studio/guide/recording-single-window)，录制内容所在的浏览器窗口，控制窗留在范围外。若使用[Area](https://screen.studio/guide/recording-area)，将控制窗放在选区外；录整个显示器时需放到另一块屏幕。独立窗口本身没有“禁止录制”属性，不能留在整屏录制范围内后声称不可见；嵌入式浏览器若把弹窗变成同一应用内的标签，也不满足窗口隔离，需要改用独立浏览器。

D01→SQL→返回对照→D33始终控制同一个内容窗口，控制窗随页面自动更新。刷新内容页或控制窗会重新连接；多个内容窗口各自绑定自己的控制窗，互不控制。结束录制后关闭控制窗，或点“结束控制，恢复页内浮层”，原浮层恢复。备课时仍可沿用原页浮层。逐字稿的录前准备及P4-1操作位置已改为独立控制窗，正文和20处停留不变。

源为`recording-link.js`及`recording-controller.html/.js/.css`，Inspect生成器将同一套文件复制到私有快照；不修改原index、assets、CSP或日志。只转发已有导航控件的动作，以同源、窗口来源、连接标识和当前页面标识校验消息。刷新时曾出现旧按钮先于新连接可点击，第一次复验丢失了一次点击；现内容页切换时通知控制窗暂停操作，收到新页面标识后恢复，检查也等待新连接再点击。

`recording_controller_check.py`已接入材料门禁，实测内容页没有课程浮层但仍有高亮、Inspect十处连续操作、JSON/SQL同窗路线、两端刷新、多窗口隔离、关闭恢复及弹窗阻止。当前通过的是浏览器联动与截图检查，尚未在讲师的Screen Studio中完成实录验证。

### 本轮实际排障

- 原生bundle直接复制.eval后，课程静态服务忽略HTTP Range，查看器不断收到200全文响应并停在Loading log。成功方式是用Inspect自己的read_eval_log/write_eval_log导出完整JSON再bundle；解析附件后的整个EvalLog往返比较相等，原.eval单独保留，不筛选或重写样本。
- Inspect的CSP禁止新增内联style；Shadow DOM里的style同样被拦，按钮虽出现却没有浮层布局。改为同源外部CSS，不修改CSP；检查新增`position:fixed`与收起后真实不可见的断言。
- 原页INPUT是CSS大写显示，DOM原文为Input；定位检查使用实际DOM文本，不因视觉大写写错选择器。原应用根节点是`#app`；包内可读查看器源码在`_view/dist/assets/index.js`，没有`www/src`，先用rg定位，不猜路径。CSP在导出index的meta中，不假定另有文本文件。
