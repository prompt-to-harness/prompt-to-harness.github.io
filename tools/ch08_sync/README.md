# 8.2 改稿与恢复

2026-12-17 起，只有 8.2 试点使用[统一节源](../../courseware/ch08/section-8.2.json)。[分节稿](../../docs/outline/ch08-02-narrative.md)保留原有阅读方式和写入权限。第 8 课的其他小节继续按[原流程](../../docs/agents/courseware-workflow.md#ch08-storyboard-spec)维护。

## 讲师改口播

在仓库根目录运行 `sh tools/edit-courseware.sh 8881`，打开[逐字稿](http://127.0.0.1:8881/courseware/ch08/speaker.html#8.2-3)。使用其他端口时按终端显示的地址进入。迁移前打开的页面请先复制尚未保存的文字，再刷新一次。

- 点击口播，Enter 或点别处保存，Shift+Enter 在段内换行，Esc 放弃当前草稿。保存后可在同一标签页撤销、重做。已经打开的素材页和 PPT 需刷新。
- 两人改不同段可以分别保存。同段发生冲突时，按最新稿整理后提交，或保留草稿。镜头已调序、删除或整体替换时，先复制草稿，再刷新核对。刷新后旧版草稿可在侧栏取回。关闭标签页前请另存未处理的草稿。
- 只读页面或报错时先检查是否连到本工作区的新服务，勿改旧 JSON 补救。浏览器只能修改口播，不能提交结构变更。

## Agent 改一处

从仓库根目录运行以下命令。样例只读取当前内容。

```sh
python3 tools/ch08-edit.py read 8.2-3/function/v01
python3 tools/ch08-edit.py read 8.2-2/lead
```

第一条定位到分镜、镜头和段落，第二条定位到 PPT 引导语。返回 `ref`、`old` 和 `version`。保存时保留这三个字段，只增加字符串字段 `new`，把完整 JSON 通过标准输入传给 `python3 tools/ch08-edit.py save`。不要把节源或生成文件当作重定向输出目标。

成功返回 `changed`，列出实际变化的输出。退出码 3 表示版本冲突，核对新稿并重做合并。不要只替换版本号重试。其他非零退出码请先看错误信息。PPT 口播只影响 `script.json` 和 `lesson.js`，终端口播只影响 `storyboard-scripts.json` 和 `storyboard-8-2.js`。

## Agent 调整结构和制作内容

1. 先明确讲师授权覆盖哪些内容。只获口播授权时使用上面的单段命令。分节稿、教学要点与分镜权限见[写入权限](../../docs/outline/README.md#write-permission)。
2. 用 `python3 tools/ch08-edit.py read-section` 导出带整节版本 `rev` 的副本，编辑其中的 `section`。在仓库外暂存副本。已有镜头和段落保留 ID，移动时连同 ID 一起移动，新对象给新 ID。
3. 将副本通过标准输入交给 `python3 tools/ch08-edit.py preview-section`，核对差异及 `requires_narrative`。检查相邻过渡句、备份位置、图中文字、操作次序与题意。程序无法判断这些内容是否仍讲得通。
4. 使用同一份副本提交给 `python3 tools/ch08-edit.py save-section`。只增删或调序微镜头时也可使用 `read-shots 8.2-3` 与 `save-shots`。整节任意修改都会使旧结构请求过期。**涉及分节稿时，只有已经取得相应授权才能加 `--update-narrative`**。该参数不会授予权限。
5. 不要手写段落起点或镜号。操作提示用 `{{shot:request}}` 引用同一分镜中的镜头，精确复用标题时用 `{{title:8.2-3/function}}`。共用原问与实跑证据仍分别按[原问规范](../../docs/agents/courseware-workflow.md#queries)及[教学材料指南](../../docs/agents/lesson-8-teaching.md)维护。

## 验证与恢复

```sh
python3 tools/ch08-edit.py check
python3 -B -m unittest tools.ch08_sync.test_store
uv run tools/ch08_sync/verify_browser.py
make check
```

第一行只读核对分节稿和六个课件文件。第二和第三行只在临时副本改稿。全仓检查和 Pages 工作流都通过 `check-courseware.py` 进入同一套比对。遇到缺字按[字体规程](../../docs/production/fonts.md)更新子集。

- 同一工作区的浏览器、命令行和兼容工具使用同一把文件锁。每次保存重读现有其他小节，在临时副本生成，复核输入后再逐文件替换。运行中的服务按页面固定版本，直接读取磁盘的程序可能在切换期间短暂看到不同版本。锁无法阻止直接手改，也不协调不同机器。
- 本机 `.cache/ch08-sync/` 含版本目录、当前指针和未完成事务日志。发生异常时先保留现场，停止其他写入，运行 `python3 tools/ch08-edit.py recover` 再执行 `check`。程序按已切换的版本恢复，遇到日志以外的内容会停下，不会覆盖外部修改。不要删除尚未恢复的缓存。
- 运行时恢复只针对中断的保存。撤销整次迁移需先保存迁移后的新改动，使用迁移前的独立回退点，并恢复配套工具及服务。不能仅回退节源文件。
