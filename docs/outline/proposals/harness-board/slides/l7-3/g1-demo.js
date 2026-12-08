/* 本机录课入口；命令固定在服务端，SQL 从同一素材文件读取。 */
document.addEventListener('click', async (event) => {
  const button = event.target.closest('[data-g1-action]');
  if (!button) return;
  event.preventDefault(); event.stopPropagation();
  const status = button.closest('.g1-controls').querySelector('[role=status]');
  try {
    if (button.dataset.g1Action === 'inspect') {
      window.open(button.dataset.g1Inspect, '_blank', 'noopener');
    } else if (button.dataset.g1Action === 'copy') {
      const response = await fetch('materials/' + (['conditions-query.sql','so-confirmed-query.sql'].includes(button.dataset.sql) ? button.dataset.sql : 'g1-query.sql'));
      if (!response.ok) throw new Error('SQL 文件读取失败');
      // sqlite 会把粘贴中的换行当作提交；复制一行且不带末尾换行，留给讲师按回车。
      const sql = (await response.text()).trim().replace(/\r?\n\s*/g, ' ');
      await navigator.clipboard.writeText(sql);
      status.textContent = 'SQL 已复制';
    } else if (button.dataset.g1Action === 'folder' || button.dataset.g1Action === 'source') {
      const file = button.dataset.g1File;
      const route = file ? '/__demo/g1-project/' + encodeURIComponent(file) : '/__demo/g1-project';
      const response = await fetch(route, {
        method: 'POST', headers: {'Content-Type': 'application/json'}, body: '{}'
      });
      if (!response.ok) {
        const { error } = await response.json().catch(() => ({}));
        throw new Error(error || '请先启动本机课件服务');
      }
      status.textContent = '已打开 ' + (file || 'G1 工程文件夹');
    } else {
      const response = await fetch('/__demo/g1-terminal', {
        method: 'POST', headers: {'Content-Type': 'application/json'}, body: '{}'
      });
      if (!response.ok) throw new Error('请先运行 sh tools/edit-courseware.sh 启动本机服务');
      status.textContent = '终端已打开，复制 SQL 后粘贴执行';
    }
  } catch (error) { status.textContent = error.message; }
});
