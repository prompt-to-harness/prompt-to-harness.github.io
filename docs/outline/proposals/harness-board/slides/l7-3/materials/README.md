# 7.2 录制材料与历史备查

当前从 [PPT 第 3 页](../index.html?mode=slides#pc01) 进入连续画布，对照 R5 的 SPEC 和接口契约。第 10 镜结束后打开[初版实现与验收材料](../../../speaker.html#P3-build)，再回到 [PPT 方法小结](../index.html?mode=slides#psummary)。[各页与镜头位置](../PPT-LOCATIONS.md)记录完整推进顺序。

下面保留 11 月的产品回放和累积式 SPEC，供备查。

**录制入口：[产品体验页中的课程案例回放](product-replay.html#case=literal)。** 沿用产品页面的问题、结果、运行链路与输入输出面板，增加课程案例选择和深链接；三种局部方案、完整产品及历史运行各自绑定原记录。私有生成目录为 product-replay-20261103，重建见讨论板 case-snapshots/README.md。

2026-11-03 同步：从 P3-1 打开[同一份 SPEC](spec.html?back=p01&step=0#requirements)，之后随设计累积补充。它是按本节讲述整理的课堂设计文档，不冒充历史文件或完整工程规格。P3-6 的任务判断已接入 [T1b 输入](product-replay.html#case=t1b&event=10&tab=input)与[同一次调用的输出](product-replay.html#case=t1b&event=10&tab=output)。逐字稿的操作提示均有精确入口及返回位置。

下列三份独立 HTML 是核对摘录，不再称作产品快照或作为录制主入口。它们保留 SQL、结果和原文，用于辅助核验。

| 素材 | 用途 | 大小 | 状态 | 链接 |
| --- | --- | --- | --- | --- |
| 同一份 SPEC 的累积阶段 | 需求→G1→真实写法→拆工作→分工→连接→检查出口 | 1 页、7 阶段 + Markdown | 已制作，课堂设计稿 | [打开](spec.html?back=p01&step=0#requirements) |
| 数据字段说明 | 对照型号、帧率、摄像头、下载量与任务原文 | 1 页、5 行源文档摘录 | 已生成并点击检查 | [打开](data-overview.html) |
| T1b 任务判断 | 先读口径和原文，再核对 t523 / t865 的 yes / no | 1 份完整历史记录，观察 event=10 | 已接入原产品 UI；2026-10-27 历史运行 | [输入](product-replay.html#case=t1b&event=10&tab=input) · [输出](product-replay.html#case=t1b&event=10&tab=output) |
| ① 原词查询 | 核对原话提词、实际 SQL 和 5 份名单 | 8.3 KiB，1 页 | 已保存 | [打开](query-20261103/01-literal.html#input) |
| ② 模型补写法 | 核对模型实际输入输出、5 份名单及补出值不存在 | 17.0 KiB，1 页 | 已保存 | [打开](query-20261103/02-keywords.html#input) |
| ③ 给真实候选 | 核对完整候选输入、三种被选写法、9 份名单及遗漏 | 21.0 KiB，1 页 | 已保存 | [打开](query-20261103/03-catalog.html#input) |
| 原始记录与构建清单 | 每页配套 JSON、来源与 HTML SHA256 | 3 份 JSON + 1 份清单 | 已保存 | [manifest](query-20261103/manifest.json) |
| 字段核对 | 字面查询、五种系列写法、完整候选 | 1 页 + JSON | 已保存 | [字段快照](query-alignment.html) |
| 实现约定示例 | 解释准备证据一处的交接 | 1 页 | 教学草案，完整规格仍待核验 | [打开](design-contract.html#evidence) |

## 讲解与定位

P3-2 / pconditions 的三种方案分为六个状态，先输入、后输出；分别进入 literal、keywords、catalog，返回的 URL step 为 1、3、5。URL 同时保存 case、event、tab、view；模型思考展示接口返回的 reasoning_content。完整产品保留原结果及五阶段面板，局部实验只显示实际记录的工作，SQL 保存字段映射到面板时单独说明。
逐字稿页顶和各步旁都有产品案例直达入口，操作提示写明右侧步骤、标签及返回 PPT 状态。这里的核对摘录不替代该入口。

## 来源与重建

后两项源于同一 Inspect 日志的两个局部样本，复用冻结 Model/Store，提示相同，是否给候选不同；帧率和摄像头字面条件固定。第一项是实际执行的原词 SQL，没有模型调用。本轮没有完整产品运行。旧问题的记录另行留存，不混入本组。
完整原始资料在私有 `p3-query-so-follower-20261103`。公开快照保留本题模型调用事件的全部字段与查询结果，复用 case-snapshots 的原文排版及脱敏；SQL 补充核对和模型原文分别呈现。

在仓库根目录运行：

```sh
uv run python docs/outline/proposals/harness-board/slides/l7-3/tools/build-query-test.py
```

该命令只读取已有记录，不调用模型、不执行产品、不重跑测试。公开页面中的数字和原文均从已保存文件提取；来源哈希记录在 manifest。

## SPEC 与任务判断的切换

`../tools/spec_material.py` 是阶段文档唯一源，随本节构建生成 `spec.html` 和 `SPEC.md`。每个阶段保留此前内容，只新增本次决定；`back` 和 `step` 指定返回 PPT 的位置。回看旧段落时用 `through` 保留文档当前进度，例如 `spec.html?back=pinterfaces&step=2&through=connections#requirements`：定位需求，但不隐藏已形成的连接设计。需求在 P3-1 已存在，不在后半节另开新文档。

T1b 使用保存的第 11 条 trace（零基 event=10），名称为 `prepare_judge`。先看 System / intents 中已写明的任务口径，再看 texts 的真实原文。输入和输出的“定位 t523 与 t865”只滚动到原始编号；不筛除其他原文或改写模型结果。第二条原文实际无句末句号，画面按原文保留。此次输入已明确排除“把锅放到已折毛巾上”，不据两个正确判断宣称模型泛化能力或当前版本质量。

产品回放构建器对当前三个查询案例分别返回 pconditions 第 2、4、6 步，T1b 返回 pwork 第 4 步。末尾 SPEC #checks 返回 pinterfaces 第 7 步，收束后直接进入第四节。

录制入口检查（2026-11-03）：本地 README.md 的 HTTP 状态虽是 200，浏览器实际打开会下载。`data-overview.html` 改从数据 README 的五行字段清单直接生成，只作可读摘录；随 `../tools/spec_material.py` 重建。以后检查材料要实际点击与返回，不能只检查 HTTP 状态。

## 录制窗口与复查

从 speaker.html 点操作链接，逐字稿留在原窗口，PPT 与素材共用名为 l73-presentation 的演示窗口。材料内返回不会另生一个 PPT 窗口，避免旧 PPT 留在上一步。`../tools/check-recording-route.py` 按口播顺序实际点击全部操作链接，并检查 SPEC、数据字段和产品记录的返回。数据字段页固定导航可直达下载量与任务原文，字段名保持完整。

维护经验：不能仅检查返回 href；要从逐字稿打开材料，再点材料中的返回，确认窗口数量及 PPT 页／状态。系统 Python 和项目 uv 环境均未预装 Pillow，临时拼接审查截图使用 `uv run --with pillow python`；只在 `/tmp` 生成联系图，不新增项目运行依赖。
