# 第 7 课备课分支

[全课 PPT](slides/index.html?mode=slides) · [全课逐字稿](speaker.html) · [检索助手录制入口](product/index.html) · [课程讨论稿](../../ch07-discussion.md) · [回放说明](replays/README.md)

从仓库根目录启动静态预览，然后打开本页或上方的课件入口。7.2 的回答和查询记录打开同一次运行的回放。

```sh
uv run --locked python -m http.server 8842 --bind 127.0.0.1
# 另一个终端
uv run --locked python tools/check-ch07-cloud.py http://127.0.0.1:8842
```

[课件源索引](lesson-sources.json)登记全课 PPT、各段画面源、旧深链和分支材料入口。调整画面源后依次运行 `uv run --locked python tools/ch07_presentation.py` 与 `uv run --locked python tools/build-ch07-narration.py`。改动 7.3 素材时，在[素材源表](slides/l7-4/material-links.json)记录新旧地址和原因并重建对应页。后续并入正式课程目录时接入全课 PPT 与逐字稿两个入口。

7.2 开篇从全课 PPT 的「检索助手演示」进入 R5 运行准备页。正式录制按逐字稿展示同题的历史回答和 SQL 记录，也可在本机启动 R5 做实时试跑。录制入口随分支交付 R5 前后端源代码与文件校验值，启动方式和快照选择见[运行准备页](product/index.html)。

## 推送前验收

`make check` 会从静态服务打开全课 PPT，逐步检查各页的标题和正文重叠、正文与进度条相交、素材越界和链接遮挡。检查失败会列出场景和步数，并保存失败画面。

涉及课件版面时，交付前用下面的命令保存各状态的截图。等待字体和画面稳定后检查，再从干净检出复点跳转。

```sh
uv run --locked python tools/check-ch07-layout.py --screenshots /tmp/ch07-ppt
```
