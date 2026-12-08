# 第 7 课第 3 节：从任务推导初步 workflow

> 本文件保留 2026-11-03 的制作记录。现行第 7.2 节见[讨论稿](../../../../ch07-discussion.md#P3)、[完整讲述页](../../speaker.html#P3)和[PPT 与录制画面定位](PPT-LOCATIONS.md)。

2026-11-03，按讨论板 P3-1～P3-9 同步。保留已认可的段落职责和讲述顺序；录制走查后补齐预期、SQL 分工、任务口径与停止条件，操作按实际素材位置细化。五页二十三步；逐字稿 43 组操作与对应讲述。未试讲、未出声试读。

## 本节讲述与呈现

从上一节需求开始使用同一份 SPEC；G1 拆简单链路，SO 的三种局部方案补真实写法。看 Anthropic 原文认识接法后，回到整个产品，亲手分析字段和任务原文，拆工作、定分工，拿不准的地方看 T1b 局部记录。按依赖连接，再加检查、反馈和出口，记录进同一份 SPEC，最后从初步版本直接转入评测与迭代。

SPEC 是本节持续补充的需求与设计文档；流程图表达其中的工作关系。试验可用代码继续使用，不安排重建项目。阶段页是按批准讲述整理的课堂设计稿，不冒充历史 SPEC 或声称完整工程接口已验证。

## 联合分镜

| PPT / 状态（URL 的 step 从 0 开始） | 学员判断与可见证据 | 实操与材料，返回位置 |
| --- | --- | --- |
| p01 / 0～3 | G1 原话、数据库和交付结果；随接收节点出现关键词与查询结果 | 先 spec.html#requirements，G1 链路形成后 #g1；回 p01/3 |
| pconditions / 0、1 | 原词 SQL 的三个条件；查询后看 5 份与其他型号写法 | literal/event=1/output → 字段原值 → pconditions/1 |
| pconditions / 2、3 | 无候选时模型实际补词，其中一个库内不存在，仍 5 份 | keywords/event=0/input → output → SQL → pconditions/3；结果不在输入状态提前出现 |
| pconditions / 4、5 | 加 74 种真实候选，模型选 3 种、查到 9 份，仍有遗漏 | catalog/event=0/input → output → SQL → pconditions/5 → SPEC #values |
| ppatterns / 0、1 | 以前例联系串联和评估优化，再认识其他模式的适用条件 | 原页 overview→chaining→evaluation→routing→parallel→orchestrator；“回到课程”到 ppatterns/1 |
| pwork / 0 | 从整个产品的名单、数量、排序请求和真实字段拆问题 | 同一 SPEC ?through=values#requirements → pwork/0 → 数据字段说明（五行；下载量与任务原文可定位）→ pwork/0 |
| pwork / 1、2 | 亲手区分叠毛巾与在已折毛巾上放锅；归纳必要工作 | 两条任务原文先不显示模型判断；四项工作记入 SPEC #work，回 pwork/2 |
| pwork / 3 | 代码取原文、模型判断、代码记对应关系；先给观察预期 | T1b/event=10/input：System 口径、intents、texts → output：t523/t865 的 judgment → pwork/3 → SPEC #evidence |
| pinterfaces / 0～2 | 查询依赖条件与依据、回答依赖结果；按条件选择两类证据；独立判断可分批 | 同一图连接、展开再汇总；SPEC #connections，回 pinterfaces/2 |
| pinterfaces / 3～5 | 回答要求引出检查；反馈回到可修正位置；停止与出口明确 | 先 SPEC ?through=connections#requirements（保留已写设计），再 pinterfaces/3 插入检查，推进回线与出口 |
| pinterfaces / 6 | 同一份 SPEC 和完整架构，推导出的初步版本进入优化迭代 | SPEC #checks → pinterfaces/6 → 第四节；无新的 Codex 实现请求或独立首问 |

每组讲述对应的精确页与状态见 recording-map.json。script.json 是口播唯一来源；其中每次切换都有可点击材料入口及返回提示。逐字稿保留一个窗口，PPT 与素材共用另一个演示窗口；材料内返回就在该演示窗口打开对应 PPT 状态。

## 底子与边界

- 前三页保留已用图形；查询方案改成输入／输出分步，输出词、结果数字和遗漏批注不提前显示。
- pwork 参照 7.2 pfind 的原话与真实材料对应；pinterfaces 参照 pdata 的固定空间和镜头。职责、连接及回线仍从共享 flow.py 生成；不改 P4/P5 的已有图形行为。
- 本地未找到 pretty-mermaid / archscribe 技能，沿用仓库 SVG 图源与播放器机制，手工核对关系后浏览器检查。
- G1 为设计例子，不宣称执行过这条完整产品链。SO 使用 2026-11-03 保存的局部实测：5／5／9；没有本轮完整产品运行或检查反馈运行。原始数据与来源哈希继续见 materials/query-20261103/manifest.json。
- T1b 为 2026-10-27 历史试跑，观察其第 11 条 trace（零基 event=10）prepare_judge 的真实输入输出。输入已规定任务口径，包括放锅不算叠毛巾；输出 yes/no 不能作为泛化能力或当前版本质量成绩。产品 UI 保留完整历史回答与链路，使用日期明确的案例选择。
- SPEC 从已定需求和本节设计整理，累计展示 7 个阶段；不生成虚构的开发日志。P3 以初步设计收尾，工程接口、预算等随实现细化；本次未重跑模型或修改产品。

## 源文件与复查

- PPT 源：tools/design_workflow.py；图源：../flow.py；口播：script.json；映射：recording-map.json。
- SPEC 源：tools/spec_material.py；生成 materials/spec.html 和 SPEC.md。产品案例源：../../case-snapshots/build-product-replay.py，原始记录留私有目录。
- 构建：python3 docs/outline/proposals/harness-board/slides/l7-3/tools/build-lesson.py。
- 专项检查：tools/check-canvas.py；逐状态截图、输入先于结果、局部展开与回线、全屏前后推进、阅读模式、材料切换与旧深链；再用 tools/check-recording-route.py 实际点击逐字稿中的材料链接和材料内返回，最后运行 make check。

## 讲述段落与镜头的完整对应

| 讨论板小节 / 操作序号 | PPT 页 | 状态 |
| --- | --- | --- |
| P3-1 / 1 | p01 | 0 |
| P3-1 / 2 | p01 | 0 |
| P3-1 / 3 | p01 | 1 |
| P3-1 / 4 | p01 | 2 |
| P3-1 / 5 | p01 | 3 |
| P3-1 / 6 | p01 | 3 |
| P3-2 / 1 | pconditions | 0 |
| P3-2 / 2 | pconditions | 1 |
| P3-2 / 3 | pconditions | 2 |
| P3-2 / 4 | pconditions | 3 |
| P3-2 / 5 | pconditions | 4 |
| P3-2 / 6 | pconditions | 5 |
| P3-2 / 7 | pconditions | 5 |
| P3-3 / 1 | ppatterns | 0 |
| P3-3 / 2 | ppatterns | 0 |
| P3-3 / 3 | ppatterns | 0 |
| P3-3 / 4 | ppatterns | 0 |
| P3-3 / 5 | ppatterns | 0 |
| P3-3 / 6 | ppatterns | 0 |
| P3-3 / 7 | ppatterns | 1 |
| P3-4 / 1 | pwork | 0 |
| P3-4 / 2 | pwork | 0 |
| P3-4 / 3 | pwork | 0 |
| P3-5 / 1 | pwork | 0 |
| P3-5 / 2 | pwork | 1 |
| P3-5 / 3 | pwork | 1 |
| P3-5 / 4 | pwork | 2 |
| P3-6 / 1 | pwork | 3 |
| P3-6 / 2 | pwork | 3 |
| P3-6 / 3 | pwork | 3 |
| P3-6 / 4 | pwork | 3 |
| P3-6 / 5 | pwork | 3 |
| P3-6 / 6 | pwork | 3 |
| P3-7 / 1 | pinterfaces | 0 |
| P3-7 / 2 | pinterfaces | 1 |
| P3-7 / 3 | pinterfaces | 2 |
| P3-7 / 4 | pinterfaces | 2 |
| P3-8 / 1 | pinterfaces | 2 |
| P3-8 / 2 | pinterfaces | 3 |
| P3-8 / 3 | pinterfaces | 4 |
| P3-8 / 4 | pinterfaces | 5 |
| P3-8 / 5 | pinterfaces | 6 |
| P3-9 / 1 | pinterfaces | 6 |

## 录制走查补充（2026-11-03）

已从 P3-1 到 P3-9 按操作与口播逐段对照，核对 23 个 PPT 状态和 39 个素材／返回链接；已在浏览器检查切换，未出声试读、未试讲。具体问题与处理见[本轮记录](../../../../../reviews/ch07/2026-11-03-l7-3-recording-walkthrough-codex.md)。SO 实验在展示结果前说明应覆盖哪些写法；T1b 先解释输入已明确任务口径。生成 SQL 与执行 SQL 的分工在连接架构前讲清；有限次重做后的未解决问题继续传到回答。
