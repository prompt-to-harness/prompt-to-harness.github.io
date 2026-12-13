/* Project source section locators onto the chapter deck; source IDs stay stable. */
(() => {
  const {links, boardPath, materials, coursePath, url, pages} = window.chapter7Presentation;
  const data = window.narrationData;
  const board = new URL('./', location.href);
  const chapter = {url, section: '7', pages, chapterNumbers: true};
  const locator = createPptLocator(chapter);
  const titles = new Map(pages.map(page => [page.id, page]));
  const entryFor = new Map(Object.values(links).map(entry => [entry.prefix, entry]));
  const sectionEntries = Object.fromEntries(data.parts.map(part => [part.number, entryFor.get(part.id)]));
  const pptStop = (entry, raw) => {
    const page = entry.aliases[raw] || raw;
    return entry.prefix + '-' + (entry.pages.includes(page) ? page : entry.first);
  };

  function resolve(value) {
    if (Object.hasOwn(materials, value)) return new URL(materials[value], board).href;
    const requested = value.startsWith(boardPath) ? value.slice(boardPath.length)
      : value.startsWith('/courseware/') ? coursePath + value.slice(1)
      : value;
    const target = new URL(requested, board);
    if (target.origin !== board.origin || !target.pathname.startsWith(board.pathname)) return target.href;
    const path = target.pathname.slice(board.pathname.length);
    if (Object.hasOwn(materials, path)) {
      const result = new URL(materials[path], board);
      result.search = target.search;
      result.hash = target.hash;
      return result.href;
    }
    const entry = links[path];
    if (!entry) return target.href;
    const raw = target.hash.slice(1);
    const result = new URL(entry.url, board);
    result.search = target.search;
    result.hash = pptStop(entry, raw);
    if (Object.hasOwn(entry.aliases, raw)) result.searchParams.set('step', '0');
    return result.href;
  }

  function mapBlock(block, entry) {
    if (block.ppt) block.ppt.id = pptStop(entry, block.ppt.id);
    if (block.url) {
      block.url = resolve(block.url);
      if (block.kind === 'ppt') {
        const target = new URL(block.url);
        const id = target.hash.slice(1);
        const page = titles.get(id);
        if (page) {
          const step = Number(target.searchParams.get('step') || 0);
          const title = [page.title, page.steps.length > 1 ? page.steps[step] : ''].filter(Boolean).join(' · ');
          block.text = locator.label(id, step) + ' · ' + title;
        }
      }
    }
    for (const child of block.items || block.blocks || []) mapBlock(child, entry);
  }

  for (const part of data.parts) {
    const entry = entryFor.get(part.id);
    for (const group of part.groups) {
      for (const segment of group.segments || []) {
        for (const block of segment.blocks || []) mapBlock(block, entry);
      }
    }
  }
  for (const page of data.pptPlan.pages) page.id = pptStop(sectionEntries[page.section], page.id);
  data.decks = Object.fromEntries(Object.keys(data.decks).map(section => [section, {...chapter, url: sectionEntries[section].url}]));
})();
