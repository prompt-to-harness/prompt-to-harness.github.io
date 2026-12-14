// 第 8 课演示入口。路径相对 index.html，目标页与脱敏记录核验后再将 ready 改为 true。
window.lessonSources = {
  comparison: {
    task: 'T6',
    path: 'demos/comparison/index.html',
    ready: false,
    // 试排题。终版按同条件对照记录核对原问，重复运行另存，不计入单次评测。
    prompts: {
      count: '按机器人类型统计数据集数量，列出每种类型和对应的数量。',
      publisher: '按完整 ID 升序，找到 ID 含 shrimp 的第一条数据集，再找同一发布者名下的第一条数据集。列出两个 ID，比较它们的帧率。发布者取 ID 中第一个斜杠左侧的部分。'
    },
    views: {
      products: {label: '打开双栏演示', page: 'p01'},
      count: {label: '双版对照', page: 'p02', prompt: 'count'},
      publisher: {label: '双版对照', page: 'p02', prompt: 'publisher'},
      repeat: {label: '同题回放', page: 'p02', prompt: 'publisher'}
    }
  }
};
