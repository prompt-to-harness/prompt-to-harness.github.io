// 第 8 课反复出现的对象。图形以 100 × 100 为基准，文字和连接线交给 CourseSketch。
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
    // 8.3 · 检索助手、通道与停止条件
    database: `
      <path d="M13 20L12 77C12 97 88 96 87 77L88 20Z" fill="#b7e6e0"/>
      <path d="M13 39C12 58 88 59 88 39L87 58C88 78 12 76 13 58Z" fill="#dff4eb"/>
      <path d="M13 20C13 1 88 1 88 20S12 39 13 20Z" fill="#f5fffb"/>
      <path d="M24 18Q34 11 55 13M65 30Q81 26 82 21" class="pen-fine"/>
      <path d="M24 34l-1 6m0 14v5m0 15v5" stroke="#fffdf7" stroke-width="5"/>
      <path d="M67 40h3m6-2h2M67 60h3m6-3h2M67 80h3m6-3h2"/>`,
    stack: `
      <path d="M8 16L70 4L85 77L22 90Z" fill="#ffe1a0"/>
      <path d="M33 6L93 16L82 90L21 81Z" fill="#bbdbec"/>
      <path d="M17 22L62 21L79 37L78 93L16 94Z" fill="#fffdf7"/>
      <path d="M62 22L61 38L78 37" fill="#d6ede9"/>
      <path d="M27 34l21-1" stroke="#067568" stroke-width="5"/>
      <path d="M26 47h6m8 0h27M26 59h6m8 0h27M26 71h6m8 0h27M26 83h6m8 0h27"/>`,
    schema: `
      <path d="M7 10L52 9L53 48L6 49Z" fill="#fffdf7"/>
      <path d="M7 10L52 9V21L7 22Z" fill="#a6dfd4"/>
      <path d="M48 51L93 50L94 90L48 91Z" fill="#fffdf7"/>
      <path d="M48 51L93 50L94 62L48 63Z" fill="#b4ddef"/>
      <path d="M14 29H43M14 39H34M57 71H84M57 81H77" class="pen-fine"/>
      <path d="M53 29H74V50M65 50L74 41L83 50" stroke="#087166" stroke-width="3.5"/>
      <circle cx="54" cy="29" r="4" fill="#ffd679"/>`,
    camera: `
      <path d="M45 48L57 75L81 74V84L50 85L34 54Z" fill="#b1c7d3"/>
      <path d="M81 64L91 63L92 92H81Z" fill="#e0edf1"/>
      <g transform="rotate(-16 48 35)">
        <path d="M18 26L79 25L85 33L83 53L76 58L19 59Z" fill="#cee5f1"/>
        <path d="M25 25Q41 39 26 58H16Q3 42 15 25Z" fill="#334f65"/>
        <ellipse cx="21" cy="42" rx="6" ry="10" fill="#79d7d0"/>
        <path d="M21 37l-1 3" stroke="#fffdf7"/>
        <path d="M6 27L14 15L80 14L92 31L38 32L31 26Z" fill="#fffdf7"/>
        <path d="M64 46l3-6m3 6 3-6m3 6 3-6" class="pen-fine"/>
      </g>
      <path d="M11 67l-5 4M18 72l-3 7M27 74v6" stroke="#bc6216"/>`,
    wrench: `
      <path d="M57 40C49 21 66 3 82 9L66 25L71 35L80 37L94 23Q98 52 69 53L28 92C15 102 1 83 12 73Z" fill="#b9daea"/>
      <path d="M33 71L63 45" stroke="#fffdf7" stroke-width="5"/>
      <circle cx="21" cy="82" r="5" fill="#fffdf7"/>
      <path d="M67 47Q83 47 88 36M55 31l4-4m-4 9 5-5M36 77l-6 3" class="pen-fine"/>`,
    answer: `
      <path d="M8 29Q8 12 25 12Q51 10 77 12Q92 13 92 30L91 58Q90 72 75 72H48L24 90L27 72Q7 73 8 57Z" fill="#d4f1e9"/>
      <path d="M25 31L71 30M25 43L75 42M25 55H52" stroke="#067568" stroke-width="4"/>
      <path d="M15 35Q12 17 31 18" stroke="#fffdf7" stroke-width="4"/>
      <path d="M76 67l8-8m-14 8 7-7m-11 7 4-4" class="pen-fine"/>`,
    stop: `
      <path d="M31 8L68 7L93 32L92 67L68 92L32 93L7 69L8 32Z" fill="#ffe3d5"/>
      <path d="M34 15L65 14L86 35L85 64L65 85H34L14 65L15 35Z" fill="#c94724" stroke="none"/>
      <path d="M27 44L74 43L74 56L27 57Z" fill="#fffdf7" stroke="none"/>`,
    retry: `
      <path d="M36 22L54 21C106 21 103 95 54 94Q24 94 14 67L31 59C48 93 92 52 60 42Q56 40 36 41V57L6 32L36 8Z" fill="#badfd9"/>
      <path d="M24 25l-9 7 12 10" stroke="#fffdf7" stroke-width="3"/>`,
    finger: `
      <g transform="rotate(17 50 50)">
        <path d="M31 88L30 39Q30 8 50 8Q72 8 71 40L70 89Z" fill="#d1e4ee"/>
        <path d="M36 39Q36 16 50 16Q65 16 65 39L64 51Q50 54 36 51Z" fill="#ffcd78"/>
        <path d="M43 41Q42 23 50 23Q59 23 58 41M49 41V31" stroke="#985215" class="pen-fine"/>
        <path d="M30 60L71 60V77L30 77Z" fill="#fffdf7"/>
        <circle cx="51" cy="69" r="5" fill="#96c9cd"/>
        <path d="M21 19l-7-6m6 16-12-1m12 11-7 5M79 18l7-7m-6 16 12-2m-11 12 7 4" stroke="#b65a12"/>
      </g>`,
    fps: `
      <g transform="rotate(-7 50 50)">
        <path d="M8 18L92 17L91 82L9 83Z" fill="#abcfe1"/>
        <path d="M9 31H91M9 69H91M18 31V69M81 31V69"/>
        <path d="M43 38L64 50L43 63Z" fill="#fffdf7"/>
        <path d="M17 25H84M17 76H84" stroke="#fffdf7" stroke-width="5" stroke-dasharray="3 10"/>
      </g>`,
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
