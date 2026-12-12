# 第 7 课云端候选版核验

- 日期：2026-12-12
- 范围：修复目标分支的 4 个失效入口，接入现行 7.3 回放，保留原版课程 SQLite 的发放条件
- 基线：`origin/codex/ch07-7-1` 的 `7249964`。源稿以 2026-12-12 备课检出的四节口播和课件为准，其中 7.3 现行迭代画布保留 D14 与叠毛巾两个案例。
- [候选课件](../../outline/proposals/harness-board/index.html) · [回放范围和指纹](../../outline/proposals/harness-board/replays/README.md)

## 入口处理

| 原失效入口 | 候选版处理 |
| --- | --- |
| `docs/outline/ch07-discussion.md` | 纳入当前讨论稿，定位到现行的 7.3.4、7.3.5 和 7.4 设计总结。 |
| `harness-board/index.html` | 增加四节 PPT 加全课逐字稿的入口。 |
| `slides/l7-4/index.html` | 纳入现行 7.3 PPT、逐字稿源、材料和画布。为保证下一节和全课逐字稿可用，一并纳入 7.4 的冻结文件。 |
| 7.2 叠毛巾产品回放 | 包装页直达随分支交付的历史回放，保留原案例、事件和页步。冻结清单只更新这一跳转包装页的文件哈希。 |

7.3 的素材源表把 Codex 对话、Inspect 和历史记录指向同一份静态导出。保留原始事件 UUID 和总体统计，明细覆盖课堂引用的样本。导出处理了本机路径、联系方式和凭据样式。原始备课资料保留。云端录制回放检查应先等待产品回放按 UI 补齐 URL 的视图与返回页字段，再逐条核对案例、事件和输出标签。Inspect 的录制定位通过运行时模块加载，需要随原生页面提供定位索引、样式和控制窗模块。

## 浏览器与源码核验

- 静态服务上的 4 个入口、29 个去重后的 7.3 回放地址、两个迭代案例的 7 个证据页签以及历史 Inspect 查看器的 10 个录制定位均通过。复查 7.2 叠毛巾事件 24，回放展示原查询的 21 行结果。
- 7.2 和 7.4 冻结核验通过。现行 7.3 的 10 页 PPT 及 21 处录制画面与登记入口一致。
- 遍历 PPT、逐字稿及配套页时，236 个本地目标可打开。校验了回放清单中 88 个文件的副本 SHA-256。候选检出的 `make check` 通过。

## 数据许可证和下载入口

课程仍使用原版，`lerobot.db` 的 370 个数据集与 SHA-256 已复核：

```text
02cff9784539f52c41ab9b3c08fa3717a2ceae6d06127a150cda21398d197966
```

快照的许可标签有 3 项非商用、6 项空白、3 项 `other`。其中两份 `other` 的固定版本数据卡明确区分了允许商用及非商用场景。课程是否有权分发保留了任务原文的整库，仍需要授权记录。当前分支托管仓库的 Release 列表没有这份 SQLite。若获准公开分发，文件体积可通过 GitHub Release 资产交付。若授权限定学生访问，使用课程方认可的受限下载方式。下载后核验与上列 SHA-256 一致，再把经过验证的下载说明交给学员。

- [Creative Commons BY-NC 4.0 条款](https://creativecommons.org/licenses/by-nc/4.0/legalcode.en)
- [Creative Commons BY-NC-SA 4.0 条款](https://creativecommons.org/licenses/by-nc-sa/4.0/legalcode.en)
- [RH20T 衍生数据的许可范围](https://huggingface.co/datasets/robot-lev/rh20t_cfg1/blob/35616678bff556496fcc6b44632dd1fefa895f97/README.md)
- [GitHub Release 文件限制](https://docs.github.com/en/repositories/releasing-projects-on-github/about-releases)

讲师已说明许可资料后续补充。完整交付随上述授权和下载入口核验后推送到 `codex/ch07-7-1`。本轮在独立检出准备候选版，远端目标分支及 `main` 保持原提交。
