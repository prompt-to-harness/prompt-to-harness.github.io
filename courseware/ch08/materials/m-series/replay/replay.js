// M1-E01 · D36 的第 5 轮第 1 次查询，保留原返回顺序。与 expected 按集合核过。
const candidates = [
  'cadene/droid_1.0.1',
  'IPEC-COMMUNITY/droid_lerobot',
  'cadene/droid',
  'lerobot/droid_1.0.1',
  'azsdsadasdsadasd/droid_filter_lerobot',
  'saaduddinM/rbo_oxe_base_droid_lerobot',
  'periphanes/droid_filter_lerobot',
  'allenai/MolmoAct2-DROID-Dataset',
  'cadene/droid_1.0.1_v30',
  'jnogga/droid_success',
  'aractingi/droid_1.0.1_test',
  'jnogga/droid_success_high_quality',
  'DAVIAN-Robotics/droid_v3',
  'aractingi/droid_1.0.1',
];
for (const list of document.querySelectorAll('.ids')) {
  for (const id of candidates) {
    const item = document.createElement('li');
    item.textContent = id;
    list.append(item);
  }
}

const isD15 = document.body.classList.contains('d15');
// 从验收问题进入的回放结束后，先核对通道口径，再做 V0 总结。
const resume = new URLSearchParams(location.search).get('resume');
// 从通用工具的首轮日志进入时，翻完回放也回到集中讲解三条日志的第二步。
const fromTools = isD15 && (resume === 'p11general' || (!resume && location.hash === '#start'));
const slides = [...document.querySelectorAll('article')];
const chapters = [...document.querySelectorAll('nav a')];
const starts = chapters.map(a => slides.indexOf(document.querySelector(a.hash)));
const course = document.querySelector('#course');
const prev = document.querySelector('#prev');
const next = document.querySelector('#next');
const counter = document.querySelector('#counter');
const pad = value => String(value).padStart(2, '0');
let current = 0;

function show(index) {
  current = index;
  const section = starts.filter(start => start <= current).length - 1;
  slides.forEach((slide, i) => { slide.hidden = i !== current; });
  chapters.forEach((link, i) => {
    if (section === i) link.setAttribute('aria-current', 'step');
    else link.removeAttribute('aria-current');
  });
  if (fromTools) {
    course.href = '../../../index.html?mode=slides&step=1#p11general';
  } else {
    course.hash = isD15
      ? (current === slides.length - 1 && resume !== 'p12b' ? 'p13' : 'p12b')
      : ['p12', 'p12', 'p12', 'p12a', 'p13', 'p13'][section];
  }
  prev.disabled = current === 0;
  next.textContent = current === slides.length - 1 ? '回到 PPT ↗' : '下一步 →';
  counter.textContent = pad(current + 1) + ' / ' + pad(slides.length);
  window.scrollTo(0, 0);
}
function go(index) {
  if (!slides[index]) return;
  history.replaceState(null, '', '#' + slides[index].id);
  show(index);
}
function deepLink() {
  // 旧版中只有 D36 使用的停点，仍打开原记录。
  if (isD15 && /^#(start-sql|lookup|range-sql|sentences|coverage(-input|-match)?|last(-calls|-stop|-cost)?)$/.test(location.hash)) {
    location.replace('d36.html' + location.hash);
    return;
  }
  show(Math.max(0, slides.findIndex(s => '#' + s.id === location.hash)));
}
prev.addEventListener('click', () => go(current - 1));
next.addEventListener('click', () => {
  if (current === slides.length - 1) course.click();
  else go(current + 1);
});
chapters.forEach((link, i) => link.addEventListener('click', event => {
  if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
  event.preventDefault();
  go(starts[i]);
}));
document.addEventListener('keydown', event => {
  if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
  if (event.key === ' ' && event.target.closest('a, button')) return;
  const to = {
    ArrowRight: current + 1, PageDown: current + 1, ' ': current + 1,
    ArrowLeft: current - 1, PageUp: current - 1,
    Home: 0, End: slides.length - 1,
  }[event.key];
  if (typeof to !== 'number') return;
  event.preventDefault();
  go(to);
});
window.addEventListener('hashchange', deepLink);
window.addEventListener('load', () => window.scrollTo(0, 0));
deepLink();
