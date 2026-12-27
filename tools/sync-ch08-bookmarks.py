#!/usr/bin/env python3
"""同步并校验第 8 课统一书签（courseware/ch08/bookmarks.json -> bookmarks.js）。

用法：
  python3 tools/sync-ch08-bookmarks.py          # 校验并重新生成 courseware/ch08/bookmarks.js
  python3 tools/sync-ch08-bookmarks.py --check  # 仅只读校验，不写文件
"""
import argparse
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
CH = ROOT / "courseware/ch08"
SRC_JSON = CH / "bookmarks.json"
OUT_JS = CH / "bookmarks.js"

JS_TEMPLATE = """// 由 tools/sync-ch08-bookmarks.py 根据 bookmarks.json 生成，请勿手改。
(() => {{
  'use strict';
  const data = {data};
  const localEnv = ['127.0.0.1', 'localhost', '[::1]'].includes(window.location?.hostname)
    || window.location?.protocol === 'file:';

  function resolveUrl(id, seen = new Set()) {{
    if (seen.has(id)) return null;
    seen.add(id);
    const bm = data.bookmarks[id];
    if (!bm) return null;
    const src = data.sources[bm.source];
    if (!src) return null;
    if (src.kind === 'external') return src.url;
    if (src.kind === 'web') {{
      const base = src.url || src.file;
      if (!base) return null;
      if (src.localOnly && !localEnv) return bm.fallback ? resolveFallback(bm.fallback, seen) : null;
      return bm.anchor ? base.split('#')[0] + '#' + bm.anchor : base;
    }}
    if (src.kind === 'inspect') {{
      const base = src.baseUrl;
      const suffix = bm.path || '';
      const url = !suffix ? base : suffix.startsWith('#') ? base.split('#')[0] + suffix
        : base.replace(/\/+$/, '') + '/' + suffix.replace(/^\/+/, '');
      if (window.lesson?.publicSlides) {{
        const target = new URL(url);
        return './inspect-d15/index.html' + target.search + target.hash.replace('.eval/', '.json/');
      }}
      return localEnv ? url : null;
    }}
    if (src.kind === 'code') return src.file;
    return null;
  }}

  function resolveFallback(ref, seen) {{
    if (data.bookmarks[ref]) return resolveUrl(ref, seen);
    return ref;
  }}

  window.ch08Bookmarks = data;
  window.ch08Bookmark = function ch08Bookmark(id) {{
    const bm = data.bookmarks[id];
    if (!bm) throw new Error('未知书签 ID: ' + id);
    const src = data.sources[bm.source];
    return {{
      id,
      kind: src.kind,
      section: src.section,
      label: bm.label || src.title || id,
      url: resolveUrl(id),
      file: src.file || null,
      lines: bm.lines || null,
      anchor: bm.anchor || null,
      locate: bm.locate || '',
      localOnly: Boolean(src.localOnly),
      fallback: bm.fallback ? resolveFallback(bm.fallback, new Set([id])) : null,
    }};
  }};
}})();
"""


def validate(data: dict) -> list[str]:
    errors = []
    sources = data.get("sources", {})
    bookmarks = data.get("bookmarks", {})

    for sid, src in sources.items():
        if src.get("kind") == "inspect" and not src.get("baseUrl", "").startswith("http://127.0.0.1:7575/"):
            errors.append(f"{sid} 应使用课件启动的 Inspect View 7575")
        for ref in src.get("positions", []):
            position = bookmarks.get(ref, {})
            if position.get("source") != sid or not position.get("lines"):
                errors.append(f"{sid} 的定位项 {ref} 必须来自同一原文件且带行号")
        if src.get("kind") in ("code", "web") and src.get("file"):
            p = CH / src["file"]
            if not p.exists():
                errors.append(f"内容源 {sid} 指向的本地文件不存在: {src['file']}")

    for bid, bm in bookmarks.items():
        sid = bm.get("source")
        if sid not in sources:
            errors.append(f"书签 {bid} 引用了未登记的内容源: {sid}")
            continue
        src = sources[sid]
        if src["kind"] == "code" and "lines" in bm:
            start, end = bm["lines"]
            p = CH / src["file"]
            if p.exists():
                total = len(p.read_text(encoding="utf-8").splitlines())
                if not (1 <= start <= end <= total):
                    errors.append(f"书签 {bid} 行号区间 [{start}, {end}] 超出 {src['file']} 总行数 {total}")
        fb = bm.get("fallback")
        if fb and fb not in bookmarks:
            fb_path = CH / fb.split("#")[0]
            if not fb_path.exists():
                errors.append(f"书签 {bid} 的兜底路径不存在: {fb}")

    # 校验前端脚本里引用的所有 ch08Bookmark('...') 是否都已登记
    for js_name in ("v0-tools.js", "harness-design.js", "sdk-reuse.js"):
        js_path = CH / js_name
        if js_path.exists():
            txt = js_path.read_text(encoding="utf-8")
            for ref in sorted(set(re.findall(r"ch08Bookmark\(\s*['\"]([a-zA-Z0-9_.-]+)['\"]\s*\)", txt))):
                if ref not in bookmarks:
                    errors.append(f"{js_name} 引用了未登记的书签: {ref}")

    return errors


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="只读校验，不写 bookmarks.js")
    args = parser.parse_args()

    data = json.loads(SRC_JSON.read_text(encoding="utf-8"))
    errors = validate(data)
    if errors:
        for err in errors:
            print("ERROR:", err, file=sys.stderr)
        return 1

    rendered = JS_TEMPLATE.format(data=json.dumps(data, ensure_ascii=False, indent=2))
    if args.check:
        if not OUT_JS.exists() or OUT_JS.read_text(encoding="utf-8") != rendered:
            print("ERROR: courseware/ch08/bookmarks.js 与 bookmarks.json 不同步，请运行 python3 tools/sync-ch08-bookmarks.py", file=sys.stderr)
            return 1
        print(f"OK: {len(data['sources'])} sources, {len(data['bookmarks'])} bookmarks synced and verified.")
        return 0

    OUT_JS.write_text(rendered, encoding="utf-8")
    print(f"Generated {OUT_JS.relative_to(ROOT)} ({len(data['sources'])} sources, {len(data['bookmarks'])} bookmarks).")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
