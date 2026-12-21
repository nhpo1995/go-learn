"""Verify the offline project's Go editors. Requires Chrome, Playwright and Go."""
import json
import os
import subprocess
from pathlib import Path
from tempfile import TemporaryDirectory

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent
GUIDE = (ROOT / 'dist/index.html').as_uri()


def run(folder, *args):
    return subprocess.run(
        ['go', *args], cwd=folder, timeout=60, text=True, encoding='utf8',
        capture_output=True, env={**os.environ, 'GOWORK': 'off'},
    )


def check(page, folder):
    def click(name):
        page.get_by_role('button', name=name, exact=True).click()

    def read_editor(name):
        tab=page.get_by_role("button",name=name,exact=True)
        if tab.count():
            tab.click()
        editor=page.get_by_role("textbox",name=name,exact=True)
        (folder/name).write_text(editor.evaluate("e=>e.cmTile.root.view.state.doc.toString()"),"utf8")

    page.goto(GUIDE + "#make")
    options = page.locator('.lessonSelect option')
    options.first.wait_for(state='attached')
    ids = options.evaluate_all('opts => opts.map(o => o.value)')
    files = {p.stem: p for p in (ROOT / 'src/lessons').glob('*.json')}
    assert set(ids) == set(files) | {'make', 'input'}
    assert run(folder, 'mod', 'init', 'example.com/probe').returncode == 0
    for key, path in sorted(files.items()):
        lesson = json.loads(path.read_text('utf8'))
        page.goto(GUIDE + '#' + key)
        page.wait_for_function('()=>document.querySelector(".lessonSelect")?.value===location.hash.slice(1)')
        click('Mini lab')
        for i, variant in enumerate(('A', 'B')):
            click('Bản ' + variant)
            name = f'probe{i}.go'
            read_editor(name)
            assert (folder / name).read_text('utf8') == lesson['programs'][i]
            result = run(folder, 'run', name)
            assert result.returncode == 0, (key, result.stderr)
            assert result.stdout.rstrip('\n') == lesson['outputs'][i], (key, result.stdout)

        click('Thử thách')
        read_editor('answer.go')
        answer = folder / 'answer.go'
        assert 'panic("TODO")' in answer.read_text('utf8')
        click('Nghiệm thu')
        read_editor('check_test.go')
        # A constant implementation must compile and fail a behavioral assertion.
        answer.write_text('package main\nfunc ' + lesson['signature'] +
                          ' { return ' + lesson['cases'][0][1] + ' }\n', 'utf8')
        result = run(folder, 'test', '-count=1', 'answer.go', 'check_test.go')
        assert result.returncode and '--- FAIL: TestV5' in result.stdout, (key, result)
        print(key, 'OK')


if __name__ == '__main__':
    with TemporaryDirectory() as work, sync_playwright() as pw:
        browser = pw.chromium.launch(channel='chrome')
        try:
            check(browser.new_page(), Path(work))
        finally:
            browser.close()
