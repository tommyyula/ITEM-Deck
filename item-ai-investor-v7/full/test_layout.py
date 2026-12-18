"""Measure host and every mounted document at narrow and desktop widths offline."""
import json
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

HERE = Path(__file__).resolve().parent
rows, errors, network = [], [], []
with sync_playwright() as p:
    browser = p.chromium.launch(headless=True, executable_path=os.environ.get(
        'CHROME_PATH', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'))
    context = browser.new_context(offline=True)
    page = context.new_page()
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.on('request', lambda r: network.append(r.url) if r.url.startswith(('http:', 'https:')) else None)
    page.goto((HERE / 'index.html').as_uri())
    keys = page.evaluate('Object.keys(bundle.scenes)')
    for lang in ['en', 'zh', 'ja']:
        page.locator(f'header [data-lang="{lang}"]').click()
        for width in [320, 375, 390, 1440, 1920]:
            print('layout', lang, width, flush=True)
            page.set_viewport_size({'width': width, 'height': 1080})
            for key in keys:
                page.locator(f'[data-topic="{key}"]').click()
                frame = page.locator('iframe:visible').element_handle().content_frame()
                frame.locator('h1').first.wait_for()
                page.wait_for_timeout(50)
                rows.append({'lang': lang, 'width': width, 'scene': key,
                    'host': page.evaluate('document.documentElement.scrollWidth-innerWidth'),
                    'frame': frame.evaluate('document.documentElement.scrollWidth-innerWidth')})
    browser.close()
failures = [r for r in rows if r['host'] > 0 or r['frame'] > 0]
print(json.dumps({'count': len(rows), 'failures': failures, 'errors': errors, 'network': network}))
assert not failures and not errors and not network
