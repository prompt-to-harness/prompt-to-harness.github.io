/* Forward a dated section deep link to the same slide and reveal in the chapter. */
(() => {
  const anchor = document.querySelector('#chapter-ppt');
  const target = new URL(anchor.href);
  const {aliases: legacy, pages: current} = document.currentScript.dataset;
  const aliases = JSON.parse(legacy);
  const pages = JSON.parse(current);
  const requested = location.hash.slice(1);
  const oldScene = Object.hasOwn(aliases, requested) ? aliases[requested] : requested;
  const prefix = target.hash.slice(1, target.hash.indexOf('-'));
  target.search = location.search || target.search;
  if (pages.includes(oldScene)) target.hash = prefix + '-' + oldScene;
  if (!pages.includes(oldScene) || oldScene !== requested) target.searchParams.set('step', '0');
  anchor.href = target.href;
  location.replace(target.href);
})();
