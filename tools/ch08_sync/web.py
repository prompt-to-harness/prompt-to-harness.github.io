"""本机课件预览。一次 HTML 加载固定引用同一版脚本和段落映射。"""

import json
from urllib.parse import parse_qs, urlsplit

from . import render
from .store import Store, bindings, documents

BASE = "/courseware/ch08/"
PAGES = {"index.html", "speaker.html", "materials.html"}
SCRIPTS = {name for name in render.ARTIFACTS if name.endswith(".js")}
BIND = "/__ch08/bindings"


def asset(url):
    req = urlsplit(url)
    page = req.path.removeprefix(BASE)
    rev = parse_qs(req.query).get("rev", [None])[0]
    store = Store()
    if req.path.startswith(BASE) and page in PAGES | {""}:
        page = page or "index.html"
        with store.session() as (_, meta, _, snapshot):
            html = render.read(snapshot / render.CH / page)
            tag = meta["revision"]
            for name in SCRIPTS:
                html = html.replace(f'src="{name}"', f'src="{name}?rev={tag}"')
            if page == "speaker.html":
                html = html.replace("</head>", f'<script src="{BIND}?rev={tag}"></script></head>')
            return "text/html", html.encode()
    if req.path == BIND or (req.path.startswith(BASE) and page in SCRIPTS and rev):
        path = store.version(rev or "")
        if req.path == BIND:
            data = bindings(
                documents(path), render.load(path / "meta.json"), render.load(path / "queries.json")
            )
            return "application/javascript", ("window.ch08Edit = " + json.dumps(data) + ";\n").encode()
        return "application/javascript", (path / page).read_bytes()
    return None
