# 第 7 课备课分支

[课件入口](index.html) · [课程讨论稿](../../ch07-discussion.md) · [全课逐字稿](speaker.html) · [回放说明](replays/README.md)

用静态 HTTP 服务打开检出目录，起点为 `/docs/outline/proposals/harness-board/`。以检出目录为服务根，PPT、逐字稿和回放的相对路径与服务器一致。教师现场使用的 7.2 成品预览需要本地运行环境，课程回放可以独立打开。

```sh
python3 -m http.server 8842 --bind 127.0.0.1
# 另一个终端
uv run --locked python tools/check-ch07-cloud.py http://127.0.0.1:8842
```

[课件源索引](lesson-sources.json)登记四节的现行入口。改动 7.3 素材时，在 [素材源表](slides/l7-4/material-links.json)更新目标并记下旧地址和原因，再同步 PPT 和逐字稿。7.2 的产品回放续用原案例、事件、页步和原跳转包装页。
