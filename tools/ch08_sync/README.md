# 第 8 课同步工具开发手册

**改课件请到[第 8 课维护指南](../../courseware/ch08/README.md)。** 从分节稿或旧链接到这里，可直接进入[改稿命令](../../courseware/ch08/README.md#commands)、[各节字段](../../courseware/ch08/README.md#sections)或[冲突与恢复](../../courseware/ch08/README.md#recovery)。

本页供维护保存服务、生成器和测试时查阅。

<a id="modules"></a>

## 从哪里跟踪一次操作

| 入口 | 程序如何处理 |
| --- | --- |
| [本机服务](../serve-courseware.py) | `Handler.do_POST` 在 `/__script/edit` 检查本机来源，将带 `ref` 或 `version` 的编辑交给 `Store.edit`。排查第 8 课保存问题时从这里进入 |
| [命令行](../ch08-edit.py) | `main` 将字段、镜头和整节请求交给 `Store.edit`，原问交给 `Store.edit_queries`。预览与保存共用候选生成逻辑，预览在发布前返回差异 |
| [页面适配](web.py) | `asset` 在本次 HTML 响应中为生成的 JS 和逐字稿定位数据附加同一 `rev`。`store.bindings` 把页面坐标映射到字段、版本和展开后的文字。版本过期时要求刷新。手写静态资源不在此范围内 |
| [编辑约束](edits.py) | `fields` 枚举可单独修改的字段，`validate_field` 校验请求，`change_shots` 比较新旧镜头对象，`allowed_outputs` 限制单字段和镜头修改的输出集合 |
| [整课生成](render.py) | `project` 调用 `render_section` 生成各节，`check_chapter` 检查跨节关系。分镜表由[解析器](../../courseware/ch08/tools/sync-storyboard.py)回读，8.2 循环页使用 `render.py` 中的 `LOOP_DEMO` 教学伪代码，实操使用 `materials/minimal-agent/agent.py` |
| [保存服务](store.py) | `Store.session` 获取当前版本，`Store.publish` 提交已校验的候选。整节与原问的允许变更范围、分节稿写入检查都在这里 |

<a id="versions"></a>

## 快照与并发

`Store.locked` 先取得进程内 `RLock` 和工作区 `write.lock` 上的 `flock`，再恢复未完成的事务。锁只协调使用同一工作区和同一把锁的写入者。

`frozen` 复制本次构建需要的文件。`verify_inputs` 对 `MAPPING` 中的输入和输出逐字节复核，包括原问表。`dependency_paths` 列出的 HTML、分镜解析器、终端备份、SVG 和回放脚本另算指纹，包括执行权限位。首次加载或工作区变化后，`Store.current` 要求能够完整重建并比对，才接纳该版本。

`meta.json` 记录整课及各节的版本。一次有效修改会推进整课 `revision`，并按下表更新小节状态。

| 提交范围 | 过期判断 | 状态更新 |
| --- | --- | --- |
| 单字段 | 先比 `epoch`，再比字段令牌和旧文 | 更新本节 `revision` 和该字段令牌，其他字段令牌保留 |
| 整节或微镜头 | 比较本节 `revision` | `fresh_section` 重建本节 `epoch` 和所有字段令牌 |
| 原问 | 比较整课 `revision` | 重建各节状态 |

`store.check` 独立执行只读重建，发现未完成事务时直接报告。经 `Store.session` 读取编辑副本则可能触发恢复或建立本地版本。

<a id="transaction"></a>

## 固定路径写入与中断恢复

本地状态位于 `.cache/ch08-sync/`。`versions/` 保存各次提交的完整版本，`CURRENT` 指向当前生效的版本。排查中断先看[现场处理步骤](../../courseware/ch08/README.md#recovery)。

1. `Store.stage` 写入候选版本及元数据。发布前复查工作区输入和旧指针。
2. [fixed_paths.install](fixed_paths.py) 校验目标路径和旧内容，把新旧文件的哈希写入 `fixed-paths.json`，再用同目录临时文件逐个原子替换。
3. 发布程序复核依赖指纹，再通过 `Store.switch` 切换 `CURRENT`。固定路径只保证单文件原子替换，需要一致读取整套文件时从同一个版本目录读取。
4. `finally` 和下次取得锁时都会调用 `fixed_paths.recover`。指针仍在旧版就恢复旧版，已切换就补齐新版。发现与新旧哈希都不符的内容时停止，保留现场和日志。

<a id="extend"></a>

## 扩展分镜或接入新小节

- **生成器。** 先查[画面类型规范](../../docs/agents/courseware-workflow.md#ch08-storyboard-spec)。新增小节核对 `SECTIONS`、`SOURCES`、`OUTLINES` 及节号假设。接入分镜表时检查 `BOARDS`、`ARTIFACTS`、表格生成与回读，以及三份 HTML 对每个分镜脚本恰好一次的引用。
- **写入与校验。** 对照 `MAPPING` 和 `dependency_paths` 登记新文件。逐项核对 `units`、`voice_map`、`bindings` 和各编辑路径的输出校验，覆盖错误引用、越界写入和旧版本请求。
- **页面。** 从[播放器入口](../../courseware/ch08/README.md#code)核对新分镜的停点、逐字稿坐标、素材跳转和返回路径。新输入还应随测试临时副本一起复制。
- **跨课复用。** 当前程序固定使用第 8 课路径、编号和部分实验规则。增加其他课次前，先分离路径映射、课次专属校验、HTTP 路由与版本缓存，验证不同课次互不写入。

<a id="tests"></a>

## 回归测试

从仓库根目录运行。两组测试都在临时副本改稿。[单元测试](test_store.py)覆盖版本、校验与中断恢复，[浏览器测试](verify_browser.py)覆盖页面编辑、并发、草稿和跳转。浏览器环境准备和全仓检查遵循[仓库交接规则](../../AGENTS.md#本地-git-与交接)。

```sh
python3 -B -m unittest tools.ch08_sync.test_store
uv run tools/ch08_sync/verify_browser.py
```
