// 8.1 反复出现的对象。图形以 100 × 100 为基准，文字和连接线交给 CourseSketch。
(() => {
  const sketches = {
    model: `
      <path d="M13 87Q40 91 84 87L84 91Q40 96 13 91" fill="#d9d4c8" stroke="none"/>
      <g transform="rotate(-5 50 50)">
        <path d="M50 25L52 10"/><path d="M55 9Q56 14 50 14Q44 12 47 7Q51 2 55 9Z" fill="#a6a0eb"/>
        <path d="M16 43Q6 40 7 53T17 65M83 45Q94 42 93 54T83 65" fill="#bdb8fa"/>
        <path d="M15 42Q15 25 30 24Q50 21 71 25Q85 26 86 41L85 61Q84 74 70 75Q41 78 26 74Q13 71 15 56Z" fill="#ebe9fe"/>
        <path d="M22 32Q34 23 66 26M23 71Q45 78 75 71" class="pen-fine"/>
        <path d="M24 46Q24 38 36 37L67 38Q78 39 77 48L76 56Q75 65 65 64L33 64Q23 63 24 53Z" fill="#fffdf7"/>
        <path d="M37 47v6m27-6v6" stroke-width="5"/>
        <path d="M46 55Q50 61 55 55M76 18l5-8m3 13 9-6"/>
        <path d="M40 76L39 82L63 83L62 75M23 90Q22 81 41 81L60 82Q77 81 78 91Z" fill="#c3bef5"/>
        <path class="pen-fine" d="M20 59l3-4m-4 9 4-5m-2 9 4-4m42 24 3-3m2 4 2-2"/>
      </g>`,
    program: `
      <path d="M40 68L39 82L26 88Q53 91 76 89L61 82L60 67Z" fill="#c6d5d2"/>
      <path d="M8 19Q8 13 16 14Q47 12 88 15Q94 15 93 23L92 65Q92 72 84 71L15 70Q7 69 8 62Z" fill="#faf9ef"/>
      <path d="M15 22Q47 19 86 22L85 59Q48 58 15 60Z" fill="#d5efea"/>
      <path d="M38 32l-11 8 11 9m22-17 12 9-11 8m-7-21L45 52" stroke="#086c61" stroke-width="3.8"/>
      <path d="M48 65h4M4 90Q50 87 95 91"/>
      <path class="pen-fine" d="M16 62l-4 4m9-4-6 6m11-6-5 6m10-6-5 6m20 5-5 6m11-6-6 6m11-6-7 7M16 17Q52 13 81 17"/>`,
    workflow: `
      <g transform="rotate(-6 50 50)">
        <path d="M13 8L73 7L87 23L88 92Q54 94 14 92Z" fill="#fffcf3"/>
        <path d="M72 7L71 24L86 23M22 22h33M21 30h21" />
        <path d="M26 48H41L41 61L26 60Z M58 38h15v12l-16 1z M56 66l17-1v13H56Z" fill="#c9eee4"/>
        <path d="M42 54H49V44H56M49 54V72H55M22 84h40" class="pen-fine"/>
      </g>`,
    count: `
      <path d="M12 11Q9 57 10 87Q36 85 93 86M7 85l7 3"/>
      <path d="M21 80L20 47L35 46L36 80Z M46 80L45 19L60 20L61 80Z M70 79L71 36L86 35L86 80Z" fill="#c7ebe4"/>
      <path class="pen-fine" d="M23 58l9-8m-9 16 9-8m-9 16 9-7m16-36 9-8m-9 17 9-9m-9 19 10-10m-10 19 10-10m-9 18 8-8m-9 18 9-8m17-22 8-8m-8 17 8-8m-8 17 8-9m-8 18 8-8"/>`,
    cup: `
      <path d="M71 38Q100 28 92 50Q88 62 70 62" stroke-width="4"/>
      <path d="M13 27L19 68Q23 81 46 80Q69 80 70 67L77 26Z" fill="#b0e5d9"/>
      <path d="M12 27Q14 17 45 18Q76 18 78 26Q78 35 44 35Q13 34 12 27Z" fill="#fffdf7"/>
      <path d="M23 43l3 16" stroke="#fffdf7" stroke-width="5"/>
      <path class="pen-fine" d="M63 71l7-9m-15 12 13-15m-21 17 20-21"/>`,
    inspect: `
      <path d="M11 12L58 9L74 25L76 80L14 84Z" fill="#fffdf7"/>
      <path d="M56 11L57 27L72 25M22 32l23-1M23 43l12-1M24 54l8-1M25 66l10-1" />
      <path d="M71 68L92 85L86 92L66 71Z" fill="#e7dabf"/>
      <path d="M37 54Q37 33 59 32Q79 31 81 52Q82 74 59 75Q37 75 37 54Z" fill="#ddf3ec"/>
      <path d="M44 53Q46 40 58 40" stroke="#fffdf7" stroke-width="5"/>`,
    lock: `
      <path d="M26 46Q20 11 49 9Q75 10 74 47H61Q66 23 49 22Q35 21 38 46Z" fill="#e7dcc3"/>
      <path d="M16 45L82 43L84 87L17 89Z" fill="#fff4cd"/>
      <path d="M48 67Q39 61 46 56Q54 51 57 60Q58 65 53 67L55 77H46Z" fill="#243042"/>
      <path class="pen-fine" d="M23 74l-3 4m10-5-8 10m15-10-10 11m14-7-6 7"/>`,
    clock: `
      <path d="M49 9v11M39 9H59M77 27l7-9M80 15l8 7"/>
      <path d="M50 20Q87 18 88 55Q90 93 50 94Q12 93 12 57Q11 21 50 20Z" fill="#fffdf7"/>
      <path d="M50 29V56L68 65M20 56h5m25 25v5m25-30h5"/>`,
  };

  function drawing(kind, x, y, width, angle = 0) {
    return `<g class="intro-ink" transform="translate(${x} ${y}) scale(${width/100}) rotate(${angle} 50 50)">${sketches[kind]}</g>`;
  }

  function icon(kind) {
    return `<svg class="intro-icon" viewBox="0 0 100 100" aria-hidden="true">${drawing(kind, 0, 0, 100)}</svg>`;
  }

  // 一笔从左到右，回笔略短。用于标出图中当前选项。
  function underline(x, y, width, role = 'ctx') {
    return `<path data-role="${role}" class="pen-stroke" transform="translate(${x} ${y}) scale(${width/100} 1)"
      d="M1 2Q28 -2 99 0L95 4Q51 3 4 8ZM10 10Q42 6 86 7Q42 8 10 12Z"/>`;
  }

  window.introInk = {drawing, icon, underline};
})();
