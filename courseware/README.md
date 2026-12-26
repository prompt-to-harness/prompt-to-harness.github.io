# 课程课件

正式课件按章存放，每章按小节归组。当前内容依据[深蓝平台交付版大纲](../docs/course-outline.md)与[共同内部大纲](../docs/outline/course-outline-internal.md)。

从[课程首页](index.html)选择章节和小节；各章不再设独立章节首页。

| 章节 | 阅读与演示 | 维护说明 |
| --- | --- | --- |
| 第 0 章：开场访谈 | [打开课件](ch00/index.html) | [讲解全文与维护](ch00/README.md) |
| 第 1 章：做出个人主页 | [从课程首页进入](index.html#ch01-title) | [文件组织、导出与验证](ch01/README.md) |
| 第 2 章：迭代并发布个人主页（制作中） | [从课程首页进入](index.html#ch02-title) | [章文件与分镜](ch02/README.md) |
| 第 7 章 · 数据集检索助手 | [从课程首页进入](index.html#ch07-title) | [PPT、逐字稿与材料源](ch07/README.md) |
| 第 8 课（讲师预演） | [打开课件](ch08/index.html?mode=slides#p01) | [维护指南](ch08/README.md) · [Agent 写入规则](ch08/AGENTS.md) |

可直接打开 HTML，或在仓库根目录运行：

```bash
make serve
```

然后访问 <http://127.0.0.1:8841/courseware/>。课件的脚本、字体和样式均为本地资源。

第 2 章 2.1 的静态查看器（claude-tap 渲染的大文件）不提交，新检出后先运行一次 `make viewers`（不调用模型，输入固定，生成结果逐字节一致）；之后直接打开或服务都可用。`make check` 会先生成。

PPT 对应口播存在本节目录的 `script.json`（按页面 id 存每页的口播数组），它是这些口播的唯一来源；3.3 的非 PPT 讲述稿沿用 `screen-plan.js`。

运行 `sh tools/edit-courseware.sh` 启动本地服务并打开浏览器。脚本只复用同一工作区、服务代码版本一致的进程。更新服务或同步工具后，若脚本提示版本不一致，先保留草稿，在原终端按 Ctrl-C 停止旧服务，再运行启动命令。默认对局域网只读开放，Pad 和手机可按终端打印的地址照稿，编辑仅限本机。只想本机使用时加 `--local`。

在某节的逐字稿页（`speaker.html`）里，口播按原有段落直接显示为带边框的可编辑文本框，点击即可修改：Enter 或点别处保存，Esc 撤销当前修改；中文输入法选字时不会触发保存。正文按操作提示与口播连续呈现，不在段落间插入画面对照按钮或预览。保存会改写 `script.json`，并由 [`tools/rebuild-lesson.py`](tools/rebuild-lesson.py) 重建 `lesson.js`，改动直接出现在 `git diff` 里。本节开场白（标题 01 之前的几段，存在手写 `lesson.js` 的 `intro` 里）也能这样改，保存直接写回 `lesson.js`。页面里只能改已有的句子；增删步骤、改画面（`html`、`lead`）要改源文件。直接双击打开 HTML 或在公开站点上，逐字稿页保持只读，页头会提示怎么开启编辑。

播放器、设计令牌和全课字体在 [`shared/`](shared/)；字体统一放在 `shared/fonts/`，只在 `shared/tokens.css` 定义。各章只放内容、讲稿和练习；新增文字后按[字体说明](../docs/production/fonts.md)重建子集。

## 课件与练习项目

[course-starter](https://github.com/prompt-to-harness/course-starter) 是统一维护的练习起点。按[工作目录约定](../WORKSPACE.md)创建自己的独立仓库，课程中的操作都在该仓库内进行；`projects/personal-homepage/` 是示例目录名。课程仓库中的 `starters/personal-homepage/` 只保留环境页的离线预览。

课件嵌入模板页面用于预览；实际练习页面由独立项目中的 4174 服务提供。8841 课件服务以课程仓库为根，因此课件与模板之间的相对链接可用。后续 JSON Crack、dependency-cruiser 仓库按需放入同级 `projects/`，临时试验放入 `experiments/`，不在本课程仓库嵌套 Git 项目。

## 维护约定

- 各小节的演示入口、内容源、讲稿和练习放在同一目录。
- 全课样式、播放器、字体和许可放在 `shared/`；链接与锚点检查、字体子集放在 `tools/`。
- 教学附件放在 `materials/`；旧截图与模板记录归档，不作为当前验证证据。
- 调整目录时同步 HTML、内容源中的链接、导出工具及仓库内引用，保留页码锚点。
- 正式目录不等于实操验收通过；未测、待准备和参考示例继续明确标注。

本机讲述页统一通过编辑服务打开（`make serve PORT=8876` 可指定端口），不使用 `python -m http.server`。启动会验证编辑接口，端口被普通服务占用时直接报错。所有已有逐字稿的正式页共用 `shared/script-editor.js`；3.3 的非 PPT 讲述稿写回 `screen-plan.js`，其余口播沿用对应 `script.json` 或开场白源。纯 Discussion 占位页没有可编辑口播。公开站点、文件直开及局域网设备保持只读。
