# 第 7 课 · Workflow

[正式课程目录](../index.html#ch07-title) · [学员数据与评测](materials/dataset/README.md) · [全课 PPT](index.html?mode=slides) · [全课逐字稿](speaker.html) · [检索助手录制入口](product/index.html) · [课程讨论稿](../../docs/outline/ch07-discussion.md) · [回放说明](replays/README.md)

从仓库根目录启动静态预览，然后从课程目录打开课件。7.2 的「打开 R5 产品」在仓库预览直连本机 R5；Pages 展示产品界面，并提供[本地版下载与启动说明](product/index.html)。学员首次启动会解压并核验随附的数据库，再在弹窗中填写自己的 API Key。「查看旧快照的 SQL 记录」定位到历史运行。录制机可按产品入口的录前说明沿用已有数据库和本地模型配置。

```sh
uv run --locked python -m http.server 8842 --bind 127.0.0.1
# 另一个终端
uv run --locked python tools/check-ch07-cloud.py http://127.0.0.1:8842
```

[课件源索引](lesson-sources.json)登记全课 PPT、各段画面源、画面深链和配套材料入口。[PPT 和逐字稿跳转清单](../../docs/reviews/ch07/2026-12-12-formal-courseware-links.md)可用于清点发放内容。调整画面源后依次运行 `uv run --locked python tools/ch07_presentation.py` 与 `uv run --locked python tools/build-ch07-narration.py`。改动 7.3 素材时，在[素材源表](slides/l7-4/material-links.json)记录新旧地址和原因并重建对应页。GitHub Pages 按课程现有发布设置提供 PPT 和学员材料。完整逐字稿可在仓库的静态预览打开。

## 推送前验收

演示页的进度条显示当前小节内的讲述段。合并器从各节课件读取段名和时长，段名优先使用课件源里的短名。检查发布差异时，先对照本地修改与 `origin/main`，再从公开课件打开同一页。部署成功只说明当前提交已经发布。

检查「检索结果与查询依据」的阅读和演示切换时，用 `#P3-ppreview > .segment-bar` 定位。阅读模式会展开全课页面，按未隐藏的场景选择会匹配多页。

`make check` 会从静态服务打开全课 PPT，逐步检查标题和正文重叠、正文与进度条相交、素材越界、链接遮挡和节内进度。随后从课程目录核对仓库预览与实际 Pages 产物的跳转。调整下载包内容后，先用 `uv run tools/build-site.py` 重建 `_site`，再单独运行 `uv run --locked python tools/check-ch07-cloud.py --published`。版面检查失败会列出场景和步数，并保存失败画面。

涉及课件版面时，交付前用下面的命令保存各状态的截图。等待字体和画面稳定后检查，再从干净检出复点跳转。

```sh
uv run --locked python tools/check-ch07-layout.py --screenshots /tmp/ch07-ppt
```

7.3 的「本地重跑」入口在[评测集构建的三方分工](index.html?mode=slides&step=0#P4-pevalbuild)和[评测基线与单题排查](index.html?mode=slides&step=0#P4-panalysis)。两处共用[操作说明](slides/l7-4/materials/local-eval.html)。仓库与本地版下载包共用 `product/lerobot_eval.py`。改动评测脚本后，在 `product/` 更新 `SHA256SUMS` 中对应的行并运行 `shasum -a 256 -c SHA256SUMS`，再构建下载包。发布检查会核对脚本、34 道题和数据库快照。
