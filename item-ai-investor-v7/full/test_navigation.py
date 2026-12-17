"""Offline Chrome regression for initial focus, host language and deep links."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

HERE = Path(__file__).resolve().parent
with sync_playwright() as p:
    browser = p.chromium.launch(headless=True, executable_path=os.environ.get(
        'CHROME_PATH', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'))
    context = browser.new_context(offline=True, viewport={'width': 1440, 'height': 900})
    errors = []
    network = []
    def open_page(fragment=''):
        page = context.new_page()
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.on('request', lambda r: network.append(r.url) if r.url.startswith(('http:', 'https:')) else None)
        page.goto((HERE / 'index.html').as_uri() + fragment)
        page.wait_for_timeout(500)
        return page
    def language(page, lang):
        button = page.locator(f'header [data-lang="{lang}"]')
        button.evaluate('(e)=>e.focus({preventScroll:true})')
        before = page.evaluate('scrollY')
        reader_y = page.locator('#reader').bounding_box()['y']
        page.keyboard.press('Enter')
        page.wait_for_timeout(100)
        assert button.evaluate('(e)=>e===document.activeElement'), lang
        if before == 0:
            assert page.evaluate('scrollY') == 0
        else:
            delta = abs(page.locator('#reader').bounding_box()['y'] - reader_y)
            at_end = page.evaluate('Math.abs(scrollY + innerHeight - document.documentElement.scrollHeight) <= 1')
            assert delta <= 2 or at_end, (lang, reader_y, page.locator('#reader').bounding_box()['y'])
        assert page.locator('html').get_attribute('lang') == lang
    for fragment in ['', '#unknown']:
        page = open_page(fragment)
        state = page.evaluate('({y:scrollY,active:document.activeElement.tagName})')
        print('cover', fragment, state, flush=True)
        assert state['y'] == 0 and state['active'] != 'IFRAME', state
        for lang in ['zh', 'ja', 'en']:
            language(page, lang)
            assert page.evaluate('scrollY') == 0
        page.close()
    page = open_page('#overview')
    assert abs(page.locator('#overview').bounding_box()['y']) <= 2
    assert page.locator('#overview').evaluate('(e)=>e===document.activeElement')
    page.close()
    keys = ['01','02','03','04','06','07','08','09','11','12','13','14','team']
    for key in keys:
        print('deep link', key, flush=True)
        page = open_page('#' + key)
        assert page.locator('#reader').evaluate('(e)=>e===document.activeElement')
        for lang in ['en','zh','ja']:
            language(page, lang)
            assert page.locator('#reader-title').inner_text().startswith(key + ' / ')
            reader_y = page.locator('#reader').bounding_box()['y']
            assert 0 <= reader_y < page.viewport_size['height']/2, (key, lang, reader_y)
            if key not in ['09','14','team']:
                assert abs(reader_y - 20) <= 2, (key, lang, reader_y)
            frame = page.locator('iframe:visible')
            if key not in ['09','14','team']:
                assert frame.get_attribute('data-scene') == key
                assert frame.element_handle().content_frame().locator('html').get_attribute('lang') == lang
        page.locator('#back').focus(); page.keyboard.press('Enter')
        assert page.locator('#overview').evaluate('(e)=>e===document.activeElement')
        assert page.evaluate('location.hash') == '#overview'
        page.locator('[data-topic="01"]').click()
        page.wait_for_timeout(100)
        assert page.locator('#reader').evaluate('(e)=>e===document.activeElement')
        assert abs(page.locator('#reader').bounding_box()['y'] - 20) <= 2, (key, page.locator('#reader').bounding_box()['y'])
        page.evaluate("location.hash='07'")
        page.wait_for_timeout(200)
        assert page.locator('#reader-title').inner_text().startswith('07 / ')
        assert abs(page.locator('#reader').bounding_box()['y'] - 20) <= 2, (key, page.locator('#reader').bounding_box()['y'])
        page.close()
    assert not errors, errors
    assert not network, network
    print('PASS: cover, unknown/overview hashes, 13 deep links x 3 languages, keyboard return/re-entry, hash navigation; offline; 0 browser errors')
    browser.close()
