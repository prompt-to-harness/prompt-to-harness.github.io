# 第 8 课改稿与恢复

四节共用本机服务和 `tools/ch08-edit.py`。每节一份内容源，跨节原问只在 [queries.json](../../courseware/ch08/queries.json) 登记。讲师从页面改口播，Agent 从命令行提交有版本的修改。两种入口都在保存前重建整课，核对通过后只替换变动的文件。

| 节源 | 可用内容 | 编辑时留意 |
| --- | --- | --- |
| [8.1](../../courseware/ch08/section-8.1.json) | PPT、网页演示、总表、口播 | 网页 `links` 可引用多个素材。首个入口的 `promptKey` 是主问题，其余默认沿用，也能单独指定。如 8.1-5 依次用 Q2、Q3 |
| [8.2](../../courseware/ch08/section-8.2.json) | PPT、终端、总表、镜头细表、口播及阅读说明 | 案例经 `cases` 取题号。实验回放仍取自实跑备份 |
| [8.3](../../courseware/ch08/section-8.3.json) | PPT 标题占位、口播、素材需求和备课正文 | 用节号和页 ID 定位，未定稿内容放在 `drafts` |
| [8.4](../../courseware/ch08/section-8.4.json) | 现有 PPT、口播、素材需求和备课正文 | 同 8.3。空的素材地址保留为 `null`，用 `need` 写明待补证据 |

8.3 和 8.4 的占位页使用 `slide.layout = "title-only"`。多个口播停点共用同一个标题画面，仍能按原链接往返。正式制图时逐页替换这个布局并填写相应的 `frame`，保留仍在使用的素材和题号引用。

## 讲师改口播

在仓库根目录运行 `sh tools/edit-courseware.sh`，默认复用本工作区的 8881 服务。打开[逐字稿](http://127.0.0.1:8881/courseware/ch08/speaker.html)。迁移前打开的旧标签先复制未保存的草稿，再刷新一次。

- 点击口播，Enter 或点别处保存，Shift+Enter 段内换行，Esc 放弃草稿。可在同一标签页撤销和重做。已经打开的 PPT 和素材页需刷新。
- 两人改不同段可以分别保存。同段冲突时，核对最新稿后提交合并结果，或保留草稿。本节结构调整后，请复制草稿再刷新，侧栏可取回旧稿。关闭标签页前另存未处理的草稿。
- 编辑器会核对整页的段落标识和文字。缺少版本映射、直接打开 HTML 或使用旧版服务时，页面只供阅读。

## Agent 改一处

以下命令只读。请从仓库根目录运行。

```sh
python3 tools/ch08-edit.py read 8.1-2/body/v01
python3 tools/ch08-edit.py read 8.2-3/function/v01
python3 tools/ch08-edit.py read 8.3-p11/step1/v01
python3 tools/ch08-edit.py read 8.4-p15/lead
```

保留返回的 `ref`、`old`、`version`，只增加字符串字段 `new`，将完整 JSON 通过标准输入传给 `python3 tools/ch08-edit.py save`。退出码 3 表示冲突，请重新读取后合并。不要只换版本号重试，也不要将命令输出重定向到源文件或生成文件。

PPT 口播同步到 `script.json` 和 `lesson.js`，网页与终端口播同步到 `storyboard-scripts.json` 及对应节的分镜脚本。引导语只允许从命令行修改。单段命令和浏览器看到的是原问展开后的文字。口播中逐字引用原问用 `{{query:Q2}}`，只去掉末尾问号时用 `{{queryStem:Q2}}`。修改引文周围的话时，保存程序会保留引用。讲师另行改述的文字按普通口播保存。

## Agent 调整结构与素材

1. 先核对[写入权限](../../docs/outline/README.md#write-permission)。只获口播授权时使用单段命令。Discussion 不参与生成。具体改稿入口以[文档职责](../../docs/agents/sources-of-truth.md#lesson-8)为准。
2. 用 `python3 tools/ch08-edit.py read-section 8.3` 导出带小节版本 `rev` 的副本，按需替换节号。把副本暂存在仓库外，编辑其中的 `section`。已有镜头和段落随 ID 一起移动，新对象分配新 ID。
3. 8.3 和 8.4 可以先在 `drafts` 数组保存仅含 ID 和要点的对象，如 `{"id":"draft-a","text":"待核对素材"}`。草稿不进入现有页面、口播或分节稿。定稿时补齐画面、操作、定位与口播，在同一次整节提交中移入 `groups` 并移除草稿。当前这两节按已有 PPT 生成，尚未启用网页或终端分镜表。
4. 将完整副本通过标准输入传给 `python3 tools/ch08-edit.py preview-section`。核对 `changed`、`diff` 和 `requires_narrative`，再用同一份副本执行 `save-section`。**只有已获讲师对相应分节稿和内容的明确授权时，才能加 `--update-narrative`。** 整节保存会使本节旧页面的段落版本过期，其他节仍可继续保存。
5. 8.2 只增删或调序微镜头时也可使用 `read-shots 8.2-3` 与 `save-shots`。用 `{{shot:request}}` 指向镜号，用 `{{title:8.2-3/function}}` 复用标题。不手填段落起点和镜号。
6. 共享原问使用 `read-queries`、`preview-queries`、`save-queries`。保留整课版本 `rev`，仅编辑 `queries`。有其他提交时需重新核对整课。原问变更会使各节旧版请求过期。与终端实跑证据不符时会拒绝保存。改题前请先按[原问规范](../../docs/agents/courseware-workflow.md#queries)核对题号和实验。

## 验证与恢复

```sh
python3 tools/ch08-edit.py check
python3 -B -m unittest tools.ch08_sync.test_store
uv run tools/ch08_sync/verify_browser.py
make check
```

第一行只读重建并逐字节核对四份分节稿和七份课件文件，列出各节的页面、段落、草稿和待补地址。第二和第三行只在临时副本中改稿。全仓检查和 CI 通过 `check-courseware.py` 核对全课。旧的 `sync-storyboard.py` 和 `rebuild-lesson.py` 对第 8 课只读检查。不要从生成结果改写节源。

- 共享的手绘图、样式和交互仍在播放器代码中维护。`harness-loop.js` 里的停点阅读说明和循环代码由生成器分别从节源及 E5 备份填入。改图后需核对用词、证据及相邻过渡，程序无法判断语义是否一致。
- 写入在同一工作区内加锁，校验输入快照后逐文件替换。8881 服务按一次页面加载固定脚本版本。直接读磁盘可能在切换期间短暂读到不同版本。锁无法阻止外部手改，也不协调不同机器。
- 中断后保留 `.cache/ch08-sync/`，停止其他写入，运行 `python3 tools/ch08-edit.py recover` 后再执行 `check`。恢复依据当前版本指针和事务日志，遇到外部改动会保留现场。没有未完成事务时，`recover` 不会撤销已保存的修改。
- 全课迁移前的 Git 回退点为 `64f0e9e`，当时只有 8.2 使用节源。回退前分别备份后续改稿、并行图示及未跟踪文件。先在独立检出中验证该提交，配套回退工具、源文件、生成物并重启服务，避免只切换其中一部分。
