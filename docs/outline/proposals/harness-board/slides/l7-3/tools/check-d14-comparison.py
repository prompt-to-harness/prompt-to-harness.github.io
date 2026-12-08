#!/usr/bin/env python3
"""Check the D14 architecture comparison and its one real data example offline."""

from contextlib import closing
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
import hashlib
import json
import re
import sqlite3

from playwright.sync_api import TimeoutError as PlaywrightTimeoutError, expect, sync_playwright

ROOT = Path(__file__).resolve().parents[7]
DATASET = ROOT / 'courseware/ch07/materials/dataset'
DRYRUN = ROOT / 'ai-coding-resources/research/harness-engineering/l7-dryrun'
CANVAS_URL = '/docs/outline/proposals/harness-board/slides/l7-3/materials/workflow-spec-canvas.html'
DATASET_ID = 'cadene/droid_1.0.1'
CAMERA = 'wrist_left'
TASK = 'Close  the  left kitchen drawer'


def require(condition, message):
    if not condition:
        raise SystemExit(message)


def check_visible_document_rows(page, step, tab, rows):
    expect(page.locator('#specWin')).to_have_css('opacity', '1')
    expect(page.locator(f'#panel-{tab}')).to_be_visible()
    try:
        page.wait_for_function('''({tab, rows}) => {
            const panel = document.querySelector('.spec-body').getBoundingClientRect();
            const top = Math.max(0, panel.top);
            const bottom = Math.min(innerHeight, panel.bottom);
            const left = Math.max(0, panel.left);
            const right = Math.min(innerWidth, panel.right);
            return rows.every(number => {
                const line = document.getElementById(`${tab}-L${number}`);
                const rect = line?.getBoundingClientRect();
                return rect && rect.width > 0 && rect.height > 0 && rect.top >= top - 1 &&
                    rect.bottom <= bottom + 1 && rect.left >= left - 1 && rect.right <= right + 1;
            });
        }''', arg={'tab': tab, 'rows': rows}, timeout=5000)
    except PlaywrightTimeoutError as error:
        raise AssertionError(f'第 {step} 镜的 {tab} 行 {rows} 必须完整显示在右侧文档窗口。') from error


def check_canvas_view(page, url, question):
    page_errors = []
    page.on('pageerror', lambda error: page_errors.append(str(error)))
    response = page.goto(url)
    require(response and response.ok, '无法打开 7.2 的独立画布。')
    entry_url = page.url
    stage = page.locator('#stage')
    diagram = page.locator('#board')
    prompt = page.locator('#drawerQuestion')
    comparison = page.locator('#workflowComparison')
    spec = page.locator('#specWin')
    badge = page.locator('#stepBadge')
    acceptance = page.locator('#workflowAcceptance')
    terminal = acceptance.locator('img[src$="terminal.png"]')
    expect(acceptance).to_be_hidden()
    expect(terminal).to_have_count(0)
    expect(badge).to_have_text('第 1 / 15 镜')
    expect(stage).to_have_attribute('data-view', 'overview')
    expect(diagram).to_be_visible()
    expect(page.locator('#compareQueryCard')).to_be_hidden()
    expect(page.locator('#compareLegacyFlow')).to_be_hidden()
    # The overview fades the panel out without removing its layout box.
    expect(spec).to_have_css('opacity', '0')

    page.keyboard.press('ArrowRight')
    expect(badge).to_have_text('第 2 / 15 镜')
    expect(stage).to_have_attribute('data-view', 'cmp-query')
    expect(diagram).to_be_visible()
    expect(page.locator('#compareQueryCard')).to_be_visible()
    expect(page.locator('#wl-cmp-arch1')).to_be_hidden()
    expect(page.locator('#compareLegacyFlow')).to_be_hidden()
    expect(spec).to_be_hidden()

    page.keyboard.press('ArrowRight')
    expect(badge).to_have_text('第 3 / 15 镜')
    expect(stage).to_have_attribute('data-view', 'cmp-current')
    expect(page.locator('#compareQueryCard')).to_be_visible()
    expect(page.locator('#wl-cmp-arch1')).to_be_visible()
    expect(page.locator('#compareCurrentNote')).to_be_visible()
    expect(page.locator('#compareLegacyFlow')).to_be_hidden()

    page.keyboard.press('ArrowRight')
    expect(badge).to_have_text('第 4 / 15 镜')
    expect(stage).to_have_attribute('data-view', 'cmp-legacy')
    expect(page.locator('#compareQueryCard')).to_be_visible()
    expect(page.locator('#wl-cmp-arch1')).to_be_visible()
    expect(page.locator('#wl-cmp-arch2')).to_be_visible()
    expect(page.locator('#compareCurrentNote')).to_be_visible()
    expect(page.locator('#compareLegacyFlow')).to_be_visible()
    expect(page.locator('#compareLegacyFlow .legacy-step')).to_have_count(4)
    expect(spec).to_be_hidden()
    require(page.url == entry_url and len(page.context.pages) == 1, '同题对照必须保留在当前画布。')

    page.keyboard.press('ArrowRight')
    expect(stage).to_have_attribute('data-view', 'detail')
    expect(page.locator('#compareQueryCard')).to_be_in_viewport(ratio=0.99)
    expect(page.locator('#wl-cmp-arch1')).to_be_in_viewport(ratio=0.99)
    # A horizontal SVG path has zero bounding height despite being painted.
    expect(page.locator('#sw-cmp-arch1')).to_have_css('display', 'block')
    expect(page.locator('#w-q-s1')).to_have_class(re.compile(r'\bfocused\b'))
    expect(page.locator('#sw-cmp-arch2')).to_be_hidden()
    expect(page.locator('#compareCurrentNote')).to_be_hidden()
    expect(page.locator('#compareLegacyFlow')).to_be_hidden()
    expect(page.locator('#sb-s1')).to_be_visible()
    expect(spec).to_have_css('opacity', '0')

    doc_shots = {
        6: '.shot-s1-out img',
        7: '.shot-s2-t1 img',
        11: '.shot-stop-429 img',
    }
    active_boards = {8: 'sb-s3', 9: 'sb-s4', 10: 'sb-s5', 11: 'sb-stop'}
    for step in range(5, 12):
        if step > 5:
            page.keyboard.press('ArrowRight')
        expect(badge).to_have_text(f'第 {step} / 15 镜')
        expect(acceptance).to_be_hidden()
        expect(spec).to_have_css('opacity', '0')
        require(page.url == entry_url and len(page.context.pages) == 1, f'第 {step} 镜必须保留在当前画布。')
        if step in doc_shots:
            shot = page.locator(doc_shots[step])
            expect(shot).to_be_visible()
            require(shot.evaluate('el => el.complete && el.naturalWidth > 0'), f'第 {step} 镜文档标注截图未加载。')
        if step == 7:
            expect(page.locator('#sb-s2 .d14-example').first).to_be_visible()
        if step in active_boards:
            active_board = page.locator('.sb-active')
            expect(active_board).to_have_attribute('id', active_boards[step])
            expect(active_board).to_be_in_viewport(ratio=0.9999)
        if step == 9:
            for route in ('w-s4-back1', 'w-s4-back3'):
                expect(page.locator(f'#{route}')).to_have_class(re.compile(r'\bfocused\b'))
        if step == 11:
            # 备查入口：手动点 SPEC 按钮仍可打开原文并切换页签
            page.locator('#specToggleBtn').click()
            expect(spec).to_have_css('opacity', '1')
            check_visible_document_rows(page, step, 'spec', [169, 171])
            page.locator('.topbar').get_by_role('button', name='接口契约', exact=True).click()
            check_visible_document_rows(page, step, 'contract', [122])
            page.locator('#specToggleBtn').click()
            expect(spec).to_have_css('opacity', '0')

    for step, title, case_id in (
        (12, '本地单元测试', None),
        (13, '下载量前三', 'q1'),
        (14, '叠毛巾且 30 帧', 'q2'),
        (15, '前五名与大小', 'q3'),
    ):
        page.keyboard.press('ArrowRight')
        expect(badge).to_have_text(f'第 {step} / 15 镜')
        expect(stage).to_have_attribute('data-view', 'acceptance')
        expect(page.locator('#stepTitle')).to_contain_text(title)
        expect(diagram).to_be_visible()
        expect(spec).to_be_hidden()
        require(page.url == entry_url, f'第 {step} 镜必须保留在当前画布。')
        if step == 12:
            station = page.locator('#acc-unit-evidence')
            expect(terminal).to_have_count(1)
            expect(terminal).to_be_visible()
            expect(station.locator('.acceptance-outline')).to_have_count(2)
            expect(station).to_be_in_viewport(ratio=0.99)
            require(station.evaluate('''card => {
                const evidence = card.getBoundingClientRect();
                return [...document.querySelectorAll('#board .node, #board .pill')].every(el => {
                    const rect = el.getBoundingClientRect();
                    return rect.bottom < evidence.top;
                });
            }'''), '单测截图及旁注必须整体位于主流程下方。')
        else:
            expect(terminal).to_be_hidden()
            station = page.locator('#acc-live-layer')
            expect(station).to_have_attribute('data-active-case', case_id)
            for track in ('q1', 'q2', 'q3'):
                expect(station.locator(f'#acc-live-{track}')).to_be_in_viewport(ratio=0.99)
            expect(station.locator(f'#acc-{case_id}-out')).to_be_in_viewport(ratio=0.99)
            if case_id == 'q2':
                expect(page.locator('#n-s2')).to_have_class(re.compile(r'\bfocused\b'))
            else:
                expect(page.locator('#n-s2')).to_have_class(re.compile(r'\bdimmed\b'))
        page.wait_for_function('''(id) => {
            const images = [...document.querySelectorAll(`#${id} img`)];
            return images.length && images.every(img => img.complete && img.naturalWidth > 0);
        }''', arg=station.get_attribute('id'))

    page.get_by_role('button', name='回到 PPT 小结').click()
    page.wait_for_url('**/index.html?mode=slides#psummary')
    expect(page.locator('#psummary')).to_be_visible()

    page.goto(url.replace('step=1', 'step=12'))
    expect(badge).to_have_text('第 12 / 15 镜')
    page.keyboard.press('ArrowLeft')
    expect(badge).to_have_text('第 11 / 15 镜')
    expect(terminal).to_be_hidden()
    page.get_by_role('button', name='1. 全景', exact=True).click()
    expect(acceptance).to_be_hidden()
    expect(terminal).to_be_hidden()
    page.get_by_role('button', name='11. 停止').click()
    expect(spec).to_have_css('opacity', '0')
    expect(page.locator('.shot-stop-429 img')).to_be_visible()

    page.goto(url.replace('step=1&spec=0', 'step=7&spec=1') + '#d14-t1')
    check_visible_document_rows(page, 7, 'spec', [57])
    expect(spec.get_by_role('button')).to_have_count(4)
    minimize = spec.get_by_role('button', name='最小化 SPEC 原始文档')
    restore = page.get_by_role('button', name='还原 SPEC 原始文档')
    spec_body = page.locator('#specBody')
    scroll_before = spec_body.evaluate('(body) => body.scrollTop')
    minimize.click()
    expect(spec).to_have_css('opacity', '0')
    expect(restore).to_be_in_viewport(ratio=0.99)
    expect(restore).to_be_focused()
    page.keyboard.press('Space')
    expect(restore).to_be_hidden()
    expect(minimize).to_be_focused()
    check_visible_document_rows(page, 7, 'spec', [57])
    require(spec_body.evaluate('(body) => body.scrollTop') == scroll_before, '还原 SPEC 后应回到原阅读位置。')

    page.goto(url.replace('step=1', 'step=11') + '&embed=1')
    expect(page.locator('#nextBtn')).to_be_disabled()
    page.keyboard.press('ArrowRight')
    expect(badge).to_have_text('第 11 / 11 镜')
    require(not page_errors, f'画布脚本出错：{page_errors}')


def check_acceptance_without_css(page, url):
    page.route('**/acceptance/annotation.css', lambda route: route.abort())
    page.goto(url)
    acceptance = page.locator('#workflowAcceptance')
    terminal = acceptance.locator('img[src$="terminal.png"]')
    expect(acceptance).to_be_hidden()
    expect(terminal).to_have_count(0)
    page.goto(url.replace('step=1', 'step=12'))
    expect(terminal).to_be_visible()
    page.keyboard.press('ArrowLeft')
    expect(acceptance).to_be_hidden()
    expect(terminal).to_be_hidden()
    page.get_by_role('button', name='1. 全景', exact=True).click()
    expect(acceptance).to_be_hidden()


def check_canvas(question):
    handler = partial(SimpleHTTPRequestHandler, directory=ROOT)
    with ThreadingHTTPServer(('127.0.0.1', 0), handler) as server:
        thread = Thread(target=server.serve_forever, daemon=True)
        thread.start()
        try:
            with sync_playwright() as playwright:
                browser = playwright.chromium.launch()
                url = f'http://127.0.0.1:{server.server_port}{CANVAS_URL}?step=1&spec=0'
                for width, height in ((1440, 900), (1280, 784)):
                    page = browser.new_page(viewport={'width': width, 'height': height})
                    try:
                        check_canvas_view(page, url, question)
                    except AssertionError as error:
                        raise AssertionError(f'{width}×{height} 画布检查失败：{error}') from error
                    finally:
                        page.close()
                check_acceptance_without_css(browser.new_page(), url)
                browser.close()
        finally:
            server.shutdown()
            thread.join()

def main():
    question_set = json.loads((DATASET / 'evals/queries.json').read_text(encoding='utf-8'))
    d14 = [entry['query'] for entry in question_set['queries'] if entry['id'] == 'D14']
    require(len(d14) == 1, '课程开发集必须有且只有一个 D14 题面。')

    r5_spec = (DRYRUN / 'r5/start/SPEC.md').read_text(encoding='utf-8')
    r5_contract = (DRYRUN / 'r5/start/WORKFLOW-CONTRACT.md').read_text(encoding='utf-8')
    require(f'用户问：“{d14[0]}”' in r5_spec and f'"request": "{d14[0]}"' in r5_contract,
            'R5 的 SPEC 与接口契约必须使用同一 D14 题面。')
    phase_rows = re.findall(r'^\| ([①②③④⑤] [^|]+)\| (.*?) \| (.*?) \|', r5_spec, re.MULTILINE)
    require([phase.strip() for phase, _, _ in phase_rows] ==
            ['① 理解', '② 证据', '③ 查询', '④ 检查', '⑤ 回答'], 'R5 的固定五阶段发生变化。')
    require('任务判断' in phase_rows[1][1] and '召回' in phase_rows[1][2] and
            phase_rows[2][1].startswith('SQL') and '保存完整结果' in phase_rows[2][2] and
            '修正意见' in phase_rows[3][1] and '决定流转' in phase_rows[3][2] and
            '解释' in phase_rows[4][1] and '组装最终状态和结果' in phase_rows[4][2],
            'R5 的原文判断、查库、检查或回答分工发生变化。')
    require('正常完成路径（设计推演）' in r5_contract and
            f'`{DATASET_ID}`' in r5_spec and f'`{CAMERA}`' in r5_spec and
            f'`{TASK}`' in r5_spec and f'`{TASK}`' in r5_contract,
            'R5 必须保留 D14 纸面走查及原始证据。')

    r4_spec = (DRYRUN / 'r4/runs/l7-r4b-sub/repo/SPEC.md').read_text(encoding='utf-8')
    r4_order = next((line for line in r4_spec.splitlines() if line.startswith('固定顺序：')), '')
    require(r4_order.partition('。')[0].removeprefix('固定顺序：').split(' → ') == [
        '读取快照元信息', 'M1 解析及计划', '代码校验', '可选任务取值检索', '可选 M2 规则生成',
        '代码校验规则', '代码执行计划', '代码组织答案和页面',
    ], 'R4 的查询计划、任务规则、代码执行或代码组织答案顺序发生变化。')
    require('所有 SQL 由白名单编译器生成' in r4_spec and
            '代码将 reason_code 和缺字段等事实填入固定文案' in r4_spec,
            'R4 必须仍由代码编译查询和组织固定文案。')

    db = DATASET / 'data/lerobot.db'
    with db.open('rb') as file:
        db_hash = hashlib.file_digest(file, 'sha256').hexdigest()
    require(db_hash == question_set['snapshot_sha256'], 'SQLite 快照与开发集记录的指纹不同。')
    with closing(sqlite3.connect(db.as_uri() + '?mode=ro', uri=True)) as connection:
        rows = connection.execute('''
            SELECT d.id, c.camera, t.task
            FROM datasets AS d
            JOIN cameras AS c ON c.dataset_id = d.id
            JOIN tasks AS t ON t.dataset_id = d.id
            WHERE d.id = ? AND c.camera = ? AND t.task = ?
        ''', (DATASET_ID, CAMERA, TASK)).fetchall()
    require(rows == [(DATASET_ID, CAMERA, TASK)], '同一数据集的真实摄像头或任务原文与稿件不符。')
    check_canvas(d14[0])
    print('Verified: D14 and its source rows, 4 acceptance shots, and the return to the PPT summary.')


if __name__ == '__main__':
    main()
