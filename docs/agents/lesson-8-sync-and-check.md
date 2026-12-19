# 第 8 课 · 备课流程自动同步与硬性检查需求及方案

> 2026-12-16 的方案草案保留下文作为问题与取舍记录。2026-12-17 已按每节一份内容源接入第 8 课，现行流程见[课件维护指南](../../courseware/ch08/README.md)，验证结果见[全课迁移检查](../reviews/ch08/2026-12-17-section-sources-codex.md)。

---

## 一、背景与当前问题（为什么做）

第 8 课（尤其是 8.2）同时包含 **PPT 演示页、逐字稿（`speaker.html`）、素材清单（`materials.html`）、分节备课稿（Markdown 分镜表与细分镜表）、终端快照备份（`terminal-output/*.txt`）以及独立工作树中的现场实验代码（`productbuild`）**。随着备课进入多轮精修阶段，改稿频率明显上升，近期暴露出以下典型问题：

1. **改一处、漏多处，旧内容悄悄遗留**
   - 8.2 多轮调整后，`script.json` 的 `p03f` 仍残留早期版本的过渡句（“杯子题还要判断动作方向……”），与新改的 `p03ea` 和 8.1 结尾脱节；
   - 更新 `8.2-3` 逐字稿（`storyboard-scripts.json`）后，即使做了局部抽查，`docs/outline/ch08-02-narrative.md` 里的分镜表要点和「16 镜画面定位表」仍停留在旧标题和旧要点，进而导致透传生成的 `storyboard-8-2.js` 中“分镜要点”与“镜头标题”互相打架。
2. **现有检查机制没有真正接进门禁**
   - `courseware/ch08/tools/sync-storyboard.py --check` 已经写了不少校验逻辑，但目前 **`Makefile` 的 `make check` 和 `check-courseware.py` 都没有调用它**，推送和 CI 根本不会触发第 8 课分镜一致性检查。
3. **同步步骤分散，依赖人工或 Agent 记忆**
   - 改完第 8 课逐字稿或分镜后，需要分别记住运行 `rebuild-lesson.py`、`sync-storyboard.py`、`check-courseware.py`（必要时还有 `subset-fonts.py`），漏掉任意一步就会出现源文件与生成物漂移。
4. **只读边界与联动更新之间缺少显式接口**
   - 仓库约定各课 Discussion 与分节备课稿默认只读；当讲师授权改某分镜的逐字稿或页面时，Agent 容易因为只读限制而“默默跳过”上游分节稿，如果没有显式提醒或硬校验，两边就会永久漂移。

**为什么必须做**：这正好与第 8 课自己讲的 Harness 原则一致——**确定性的底线必须写进程序硬控，不能靠人或 Agent 的记性**。

---

## 二、现状盘点（已有基础与明确缺口）

### 2.1 当前数据流与文件关系

```mermaid
flowchart LR
  subgraph Sources["上游源文件（人工/Agent 编辑）"]
    MD["docs/outline/ch08-0X-narrative.md<br/>（分镜表 + 16 镜定位表）"]
    SJ["courseware/ch08/script.json<br/>（PPT 页逐字稿）"]
    SBS["courseware/ch08/storyboard-scripts.json<br/>（网页/终端逐字稿与 shots）"]
    Q["courseware/ch08/queries.json<br/>（原问表）"]
    TXT["courseware/ch08/terminal-output/*.txt<br/>（课前终端快照）"]
  end

  subgraph Generated["下游生成物（脚本生成，不手改）"]
    LJS["courseware/ch08/lesson.js"]
    SBJS["courseware/ch08/storyboard-8-X.js"]
  end

  subgraph External["跨工作树本机环境（不进 CI）"]
    PB["productbuild 工作树<br/>agent.py / present.py / lerobot.db"]
  end

  SJ -->|"rebuild-lesson.py"| LJS
  Q -->|"rebuild-lesson.py"| LJS
  MD -->|"sync-storyboard.py"| SBJS
  SBS -->|"sync-storyboard.py"| SBJS
  TXT -.->|"人工标注行号"| SBS
  PB -.->|"人工标注源码行号"| SBS
```

### 2.2 已有能力 vs 明确缺口

| 维度 | 现有工具与已覆盖能力 | 当前缺口 |
| --- | --- | --- |
| **PPT 逐字稿同步与检查** | `courseware/tools/rebuild-lesson.py` 负责合并 `script.json` + `queries.json` → `lesson.js`；`check-courseware.py` 会跑 `rebuild-lesson.py --check` | 需单独传参 `courseware/ch08`，无第 8 课一键同步入口 |
| **分镜透传与结构检查** | `courseware/ch08/tools/sync-storyboard.py` 已检查：`storyboard-8-X.js` 与上游同步、PPT 页清单与 `lesson.js` 对齐、`lesson-sources.js` 与 `queries.json` 登记、`shots[].start` 递增且从 0 开始、6 个 `.command` 入口与 Q2 同一 `tool_call_id` 贯穿 E2/E3/E4 备份 | **① 未接入 `Makefile` 的 `make check`（CI 不跑）**<br>**② 未检查 `ch08-02-narrative.md` 的 16 镜定位表与 `storyboard-scripts.json` 的镜数/标题是否一致**<br>**③ 未检查 `shots[].frame` 里标注的备份行号是否超出 `terminal-output/*.txt` 总行数** |
| **HTML 与静态资源检查** | `courseware/tools/check-courseware.py` 检查本地链接、锚点、播放器外壳、字体子集缺字与源/生成物同步 | 不会调用第 8 课专属的 `sync-storyboard.py --check` |
| **本机终端环境与源码行号** | `tools/ch08_terminal.py` 运行时检查 `productbuild` 工作树、`lerobot.db` SHA-256 和 `~/.config/lerobot-experiments/ch08.json` | 缺少**录前一键静态体检命令**；`agent.py` 源码行号引用（如“约第 16–28 行”）无自动核对；`present.py` 未提交到 git 时无提醒 |
| **语义一致性（散文概括）** | 无专门机制 | 逐字稿改完后，分节稿里同 ID 那一行分镜表的“要点展开”容易残留旧说法 |

---

## 三、核心原则：把「同步」与「检查」拆成两个独立部分

在设计方案前，必须先划清一个关键边界：**同步（Sync）和检查（Check）是两个职责完全不同的部分，不能混为一谈。**

| 维度 | 同步（Sync） | 检查（Check） |
| --- | --- | --- |
| **本质** | **写操作（Write / Generate）** | **只读门禁（Read-only / Gate）** |
| **职责** | 把上游源文件的改动，确定性地透传并重建下游生成物 | 验证源文件之间、源文件与生成物之间、以及快照/环境是否满足硬性底线 |
| **副作用** | 会写入生成物文件（`lesson.js`、`storyboard-8-X.js`） | **严格零副作用**，绝不修改任何文件，失败直接返回非零退出码 |
| **谁来跑 / 何时跑** | 讲师或 Agent 在修改内容后主动跑 | ① 同步完成后紧接着跑；② 推送前和 CI 跑 `make check` 必跑；③ 录前在讲师机跑 `--local` |
| **不能越界的红线** | 只写明确标记为“自动生成”的下游产物，不悄悄改写人工撰写的备课稿 | 只拦截**零误报、纯结构**的硬事实，不拿字符串强等去卡死散文润色 |

### 硬性检查必须避开的 4 个坑

把硬性检查作为主力，同时清醒认识它的边界（参考 8.3 关口一的控制权反例）：

1. **避免虚假安全感（拦不住语义漂移）**：脚本只能校验结构化硬事实（镜数、标题、索引、行号不越界、生成物同步），拦不住自然语言层面的语义打架（如口播删了“杯子题”，分镜表散文要点里还留着）。语义一致性必须用极轻的人工/Agent 兜底习惯补位，不能指望脚本全包。
2. **避免校验过严反过来卡死改稿**：不能对 Markdown 里的简称、标点或散文要点做字符串强等校验，否则稍微润色口播就会让 CI 频频红灯，倒逼大家机械复制粘贴，破坏 `ED-003`（材料分层，同步不等于全文复制）。
3. **避免跨工作树依赖导致 CI 挂掉**：`agent.py` 和 `present.py` 位于独立的 `productbuild` 工作树，GitHub Actions 跑 `make check` 时只有当前分支。跨工作树检查绝不能放进默认 CI，必须隔离在 `--local` 可选参数下。
4. **控制多处手写的维护成本**：尽量把同一结构化信息收口到单一来源，或只对极少数稳定锚点（如镜号、镜标题）做双边一致性校验，不制造额外的机械同步负担。

---

## 四、目标与达成效果（做完之后什么样）

方案落地后，第 8 课备课与改稿应达到以下 4 项可验收效果：

1. **改稿同步一步到位**：无论从逐字稿 JSON、分节稿还是 HTML 视角发起修改，改完后只需跑一条命令（`make sync-ch08`），即可自动重建 `lesson.js`、同步 `storyboard-8-X.js`，并立刻给出第 8 课结构检查结果。
2. **CI 门禁零漏网、零误报**：`make check` 自动涵盖 `sync-storyboard.py --check`，任何“改了源文件忘同步生成物”“镜表与逐字稿镜数/标题不一致”“备份行号越界”“原问或资源未登记”都会被直接拦下；同时纯文字润色不会误报红灯，远程 CI 不因缺少 `productbuild` 而失败。
3. **录前本机一键体检**：讲师录制前在本地跑 `make check-ch08-local`，一次确认 `productbuild` 工作树、`present.py`、`agent.py` 关键行号、`lerobot.db` SHA-256 与模型凭据配置全部就绪（不发网络请求、不打印密钥）。
4. **语义漂移有极轻闭环**：改完任意分镜的逐字稿时，顺手核对分节稿中同 ID 的那 **1 行**分镜表；若涉及默认只读的分节稿，Agent 必须在同一次回复中把受影响的那 1 行建议 diff 显式列出请讲师确认，不再默默跳过。

---

## 五、详细方案设计

### 5.1 同步部分（Sync）：一键完成第 8 课产物透传

在 [Makefile](../../Makefile) 中新增 `sync-ch08` 目标，把分散的同步步骤收口为一个入口：

```makefile
# 改完第 8 课逐字稿或分镜后一键同步并做本课检查
sync-ch08:
	uv run courseware/tools/rebuild-lesson.py courseware/ch08
	uv run courseware/ch08/tools/sync-storyboard.py
	uv run courseware/tools/check-courseware.py --chapter courseware/ch08
```

- **执行顺序**：先重建 `lesson.js`（因 `sync-storyboard.py` 会读取 `lesson.js` 校验 PPT 页面清单），再透传生成 `storyboard-8-X.js`，最后跑第 8 课的 `check-courseware.py`（含本地引用、锚点、字体缺字与源/生成物同步）。
- **边界**：只更新生成物 `courseware/ch08/lesson.js` 和 `courseware/ch08/storyboard-8-*.js`，不自动改写 Markdown 备课稿，也不自动触发耗时的字体子集重建（仅在缺字时由 `check-courseware.py` 明确提示）。

---

### 5.2 检查部分（Check）：两层只读门禁

#### Layer 1：CI 必跑底线（接入 `make check`，零误报、纯结构）

1. **在 [Makefile](../../Makefile) 的 `check` 目标中接入 `sync-storyboard.py --check`**：
   ```makefile
   check:
   	uv run courseware/tools/check-courseware.py
   	uv run courseware/ch08/tools/sync-storyboard.py --check
   	uv run tools/build-site.py
   	uv run courseware/ch01/tools/check-progressive.py
   	uv run courseware/tools/check-presentation.py
   	uv run courseware/tools/check-links.py
   ```
2. **在 [sync-storyboard.py](../../courseware/ch08/tools/sync-storyboard.py) 新增两项纯结构只读校验**（同步和 `--check` 均会执行）：
   - **校验 1 · 备份行号合法性（`verify_shot_line_refs`）**
     - 扫描 `storyboard-scripts.json` 中每条 `shots[].frame`，提取所有指向备份文本的行号引用（如 `E2 原文第 1–8 行`、`E2 第 40–78 行（请求体从第 46 行起）`、`E3 第 3–10 行`）；
     - 核对对应的 `courseware/ch08/terminal-output/e{n}.txt` 存在，且 `1 <= start <= end <= 文件总行数`；
     - 越界时报错并指明具体分镜 ID、镜号、文件名与实际总行数。
   - **校验 2 · 细分镜表与 `storyboard-scripts.json` 的镜数/标题对齐（`verify_shot_table_alignment`）**
     - 解析 `docs/outline/ch08-02-narrative.md` 中“第三段 16 镜画面定位表”的每一行，按分镜 ID（`8.2-3`、`8.2-4`、`8.2-5`）分组提取镜号顺序与标题（剥离 `①`～`⑥` 圈号）；
     - 核对各分镜的**镜数**与**逐镜标题**与 `storyboard-scripts.json` 中 `shots[].title` 一致；
     - **不校验**散文列（“这一镜要看清什么”）及主分镜表的“要点展开”，保留材料分层自由度。

#### Layer 2：本机录前检查（`--local` / `make check-ch08-local`，不进 CI）

在 [sync-storyboard.py](../../courseware/ch08/tools/sync-storyboard.py) 中新增可选参数 `--local`，并在 [Makefile](../../Makefile) 中提供 `make check-ch08-local` 快捷入口：

```makefile
# 录前在讲师机跑：额外核对 productbuild 工作树、源码行号与终端环境（不进 CI）
check-ch08-local:
	uv run courseware/ch08/tools/sync-storyboard.py --check --local
```

`--local` 仅在显式开启时执行，原设计曾计划复用 `tools/ch08_terminal.py`（已于 8.2 切至 `minimal-agent/agent.py` + Inspect View 后清理）的定位与校验逻辑：
1. **工作树与入口检查**：定位 `productbuild` 工作树下的 `products/lerobot-experiments/minimal-agent/`，确认 `agent.py`、`present.py` 存在；若 `git status -s` 显示有未跟踪或未提交文件（如 `present.py`），打印明确提示（warning，不阻塞）。
2. **快照完整性检查**：确认 `lerobot-agent/data/lerobot.db` 存在且 SHA-256 等于 `ch08_terminal.SNAPSHOT`。
3. **凭据可读性检查**：调用 `ch08_terminal.model_environment()` 确认 `LLM_BASE_URL` 与 `LLM_API_KEY` 可加载（仅检查非空，绝不输出凭据内容，不发起网络请求）。
4. **源码行号与符号核对**：解析 `storyboard-scripts.json` 中 `shots[].frame` 标注的 `agent.py` 行号区间（如 `约第 16–28 行`、`约第 31–36 行`），读取 `productbuild` 的 `agent.py` 对应区间，确认包含该镜点名的核心符号（如 `TOOL =`、`def search_datasets`），防止源码重构后逐字稿行号静默失效。

---

### 5.3 语义漂移极轻兜底（协作约定，写入工作流文档）

在 [docs/agents/courseware-workflow.md](courseware-workflow.md) 的第 8 课分镜规范末尾补充 3 条极简约定，不增加额外表格或审批环节：

1. **改完必跑同步**：修改第 8 课任意逐字稿、原问或分镜后，统一运行 `make sync-ch08`。
2. **顺手扫 1 行**：改了哪个分镜 ID（如 `8.2-2`）的逐字稿，顺手对照对应分节稿里同 ID 的那 **1 行**分镜表，确认“要点展开”没有残留旧题名或旧说法。
3. **只读文件不静默跳过**：若本次改稿影响到默认只读的分节备课稿（如分镜表要点或细分镜标题），Agent 不得默默跳过，必须在同一次汇报中直接列出受影响行与建议 diff，请讲师一键确认同步。

---

## 六、待确认的取舍与实施验收清单

### 6.1 待讲师拍板的 2 个取舍点

1. **16 镜定位表的维护方式**
   - **方案 1（推荐，克制）**：`sync-storyboard.py` 只做镜数与标题的**只读校验**，报错提示具体差异，由人或 Agent 改齐；脚本绝不反向修改 Markdown 备课稿，保持单向透传和分节稿只读边界。
   - **方案 2（自动回写）**：给 16 镜定位表加围栏，`sync-storyboard.py` 自动从 `storyboard-scripts.json` 回写镜号、标题与 `cue` 到 Markdown；彻底省掉改两处，但脚本会直接改写备课稿。
2. **字体子集缺字的处理时机**
   - 当前 `check-courseware.py` 报 `title`/`cover` 缺 2 字（`牢`、`雏`）。是在本轮实施时顺手跑 `courseware/tools/subset-fonts.py` 修绿，还是等 8.2 其余小节逐字稿全部改完后再统一重跑一次？

### 6.2 确认后的实施与验收清单

| 步骤 | 改动文件 | 验收方式 |
| --- | --- | --- |
| 1 | `courseware/ch08/tools/sync-storyboard.py` | 实现 `verify_shot_line_refs`、`verify_shot_table_alignment` 和 `--local`；人工构造 1 处标题不一致与 1 处越界行号，确认 `--check` 能精准报错 |
| 2 | `Makefile` | 新增 `sync-ch08`、`check-ch08-local`，并在 `check` 中接入 `sync-storyboard.py --check` |
| 3 | `docs/agents/courseware-workflow.md` | 补齐第 8 课“同步 + 检查 + 顺手扫 1 行”的 3 条协作约定 |
| 4 | 全链路验证 | 分别跑 `make sync-ch08`、`make check-ch08-local`、`make check` 确认通过 |
