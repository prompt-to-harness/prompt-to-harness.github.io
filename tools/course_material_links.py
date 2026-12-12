"""Resolve material IDs from a chapter's source index."""

import json
from os.path import relpath
from pathlib import Path
from posixpath import normpath
from urllib.parse import urlsplit, urlunsplit


def load_material_links(board, entry):
    source = board / entry['material_links_source']
    return source, json.loads(source.read_text())['links']


def material_link(source, links, reference, relative_to):
    if reference.keys() - {'ref', 'label', 'group'}:
        raise ValueError(f'{source}: 素材引用只能填写 ref、label 和 group：{reference}')
    ident = reference['ref']
    if ident not in links:
        raise ValueError(f'{source}: 未登记素材 {ident}')
    material = links[ident]
    label = reference.get('label', material['label'])
    href = material['href']
    url = urlsplit(href)
    if url.scheme == 'https' and url.netloc:
        return label, href
    if url.scheme or url.netloc or not url.path or url.path.startswith('/') or '\\' in url.path:
        raise ValueError(f'{source}: 素材 {ident} 需要相对于清单的路径或公开 HTTPS 地址')
    directory = Path(relpath(source.parent, relative_to)).as_posix()
    path = normpath(f'{directory}/{url.path}')
    return label, urlunsplit(url._replace(path=path))
