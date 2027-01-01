"""Courseware file discovery shared by the offline checks and font builder."""
import ast
import json
import re
from pathlib import Path

COURSEWARE = Path(__file__).resolve().parents[1]
LOCAL_REVIEW = {
    COURSEWARE / 'ch03/lessons/02-rules/layout-review-321',
    COURSEWARE / 'ch03/lessons/02-rules/skill-test-321',
}
DEPENDENCY_DIRS = {'node_modules', 'dist', '.venv'}
_JS_STR = re.compile(r"'(?:\\.|[^'\\])*'")


def source_files(directory, pattern):
    for path in directory.rglob(pattern):
        if not path.is_file() or DEPENDENCY_DIRS.intersection(path.relative_to(directory).parts):
            continue
        if not any(review in path.parents for review in LOCAL_REVIEW):
            yield path


def font_source_files(directory):
    return (
        path for path in source_files(directory, '*')
        if path.suffix in {'.js', '.html', '.css', '.svg'}
        and not {'archive', 'fonts', 'materials'}.intersection(path.relative_to(directory).parts)
    )


def _decode_js_str(token):
    return ast.literal_eval(token)


def _parse_iife_lesson(text):
    """Extract scene metadata, refs, scripts and local shot assets from a runtime-built lesson.js (e.g. ch09)."""
    html_by_var = {}
    var_matches = list(re.finditer(r'const\s+(\w+Html)\s*=', text))
    for i, m in enumerate(var_matches):
        end = var_matches[i + 1].start() if i + 1 < len(var_matches) else len(text)
        body = text[m.end():end]
        imgs = re.findall(r"shot\s*\([^)]*?'([^']+\.(?:png|jpe?g|gif|webp|svg))'", body, re.S)
        html_by_var[m.group(1)] = ''.join(f'<img src="{src}">' for src in imgs)

    scenes_start = text.find('scenes: [')
    if scenes_start < 0:
        raise ValueError('Cannot locate scenes array in IIFE lesson.js')
    scenes_body = text[scenes_start:]

    # Split each top-level scene object inside scenes: [ ... ]
    scene_starts = [m.start() for m in re.finditer(r"\n      \{\n        id:\s*'", scenes_body)]
    scenes = []
    for i, start in enumerate(scene_starts):
        end = scene_starts[i + 1] if i + 1 < len(scene_starts) else len(scenes_body)
        block = scenes_body[start:end]

        def field_str(name):
            m = re.search(rf"\b{name}:\s*('(?:\\.|[^'\\])*')", block)
            return _decode_js_str(m.group(1)) if m else ''

        scene_id = field_str('id')
        if not scene_id:
            continue
        scene = {
            'id': scene_id,
            'segment': field_str('segment'),
            'title': field_str('title'),
            'lead': field_str('lead'),
        }
        html_var = re.search(r'\bhtml:\s*(\w+Html)\b', block)
        scene['html'] = html_by_var.get(html_var.group(1), '') if html_var else ''

        steps_m = re.search(r'\bsteps:\s*\[(.*?)\]', block, re.S)
        scene['steps'] = [_decode_js_str(s) for s in _JS_STR.findall(steps_m.group(1))] if steps_m else []

        script_m = re.search(r'\bscript:\s*\[(.*?)\]', block, re.S)
        scene['script'] = [_decode_js_str(s) for s in _JS_STR.findall(script_m.group(1))] if script_m else []

        refs_m = re.search(r'\brefs:\s*\[(.*?)\]', block, re.S)
        refs = []
        if refs_m:
            for obj in re.findall(r'\{([^}]*)\}', refs_m.group(1)):
                ref = {}
                for k, v in re.findall(r"(\w+):\s*('(?:\\.|[^'\\])*')", obj):
                    ref[k] = _decode_js_str(v)
                if ref:
                    refs.append(ref)
        scene['refs'] = refs
        scenes.append(scene)
    return {'scenes': scenes}


def load_lesson(path):
    """Load window.lesson from either JSON-literal lesson.js or runtime IIFE lesson.js."""
    text = path.read_text(encoding='utf-8')
    stripped = text.lstrip()
    if stripped.startswith('window.lesson = '):
        return json.loads(stripped.removeprefix('window.lesson = ').strip().removesuffix(';'))
    return _parse_iife_lesson(text)
