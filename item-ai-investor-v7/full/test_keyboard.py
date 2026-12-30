"""Reach controls using actual Tab keys, with no script focus or select API."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

HERE = Path(__file__).resolve().parent
with sync_playwright() as p:
    browser = p.chromium.launch(headless=True, executable_path=os.environ.get(
        'CHROME_PATH', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'))
    context = browser.new_context(offline=True, viewport={'width': 1440, 'height': 900})
    page = context.new_page()
    page.goto((HERE / 'index.html').as_uri())
    def tab_to(target):
        for _ in range(160):
            if target.evaluate('(e)=>e===e.ownerDocument.activeElement'):
                return
            page.keyboard.press('Tab')
        raise AssertionError('Tab target unreachable')
    for lang in ['zh', 'ja', 'en']:
        tab_to(page.locator(f'header [data-lang="{lang}"]'))
        page.keyboard.press('Enter')
        assert page.locator('html').get_attribute('lang') == lang
    tab_to(page.locator('[data-topic="14"]'))
    page.keyboard.press('Enter')
    frame = page.locator('iframe:visible').element_handle().content_frame()
    frame.locator('#debt').wait_for()
    tab_to(frame.locator('#debt'))
    page.keyboard.press('Meta+A')
    page.keyboard.type('73')
    assert frame.locator('#ev').inner_text() == '3,223,000,000'
    for lang in ['zh', 'ja', 'en']:
        tab_to(page.locator(f'header [data-lang="{lang}"]'))
        page.keyboard.press('Enter')
        assert frame.locator('#debt').input_value() == '73'
        assert frame.locator('html').get_attribute('lang') == lang
    tab_to(frame.locator('#next'))
    page.keyboard.press('Enter')
    assert '2 / 4' in frame.locator('#step').inner_text()
    tab_to(page.locator('#back'))
    page.keyboard.press('Enter')
    assert page.evaluate('location.hash') == '#overview'
    assert page.locator('#overview').evaluate('(e)=>e===document.activeElement')
    print('PASS: Tab/Enter host languages, topic 14, keyboard debt input and recomputation, language retention, manual next, return')
    browser.close()
