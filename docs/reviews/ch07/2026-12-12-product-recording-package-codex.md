# 第 7 课产品录制交付

- 日期 2026-12-12
- 基于 `codex/ch07-7-1` 的 `9aaadfc`
- [全课 PPT 的 7.2 开篇](../../outline/proposals/harness-board/slides/index.html?mode=slides&step=0#P3-ppreview)新增「检索助手演示」，进入[产品录制入口](../../outline/proposals/harness-board/product/index.html)。它可打开 R5 本机服务、同一次历史运行的回答与 SQL 结果，并返回[本段逐字稿](../../outline/proposals/harness-board/speaker.html#P3-ppreview-0-0)。正式录制按现有口播打开历史产品页面。
- 分支纳入 2026-12-06 R5 冻结版的 17 个前后端文件及其 SHA-256。录制机单独提供冻结数据库和模型配置，也可选择学员自建库试跑。对应发放边界见[学生数据说明](../../../courseware/ch07/materials/dataset/README.md)。

## 核验

- ED-011、ED-017：`make check` 通过，覆盖 30 页、57 个演示状态在三种窗口尺寸下的布局。用静态分支预览实点产品入口、同一叠毛巾请求的事件定位 `event=28`（回答）和 `event=24`（SQL 结果），核对 SQL 返回 21 条及逐字稿停留点。相关跳转已加入 `tools/check-ch07-cloud.py`，从 PPT 打开产品入口时保留原 PPT 窗口。
- 17 个源文件的 SHA-256 全部一致。用本机冻结库启动实际产品服务，浏览器显示 370 个数据集和已连接后端。历史回放的输入是 `#question`，R5 实时版应按界面名称定位「问题」和「查询」控件。用实时页提交课堂题，并通过实际服务再试一次，模型服务两次返回 HTTP 429。本轮实时检索未跑出名单。录制入口提供同题历史回答与查询结果。
