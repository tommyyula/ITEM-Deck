"""Behavior checks in Chromium with the network disabled, using the file preview."""
import os
from pathlib import Path

from playwright.sync_api import sync_playwright, expect

HERE = Path(__file__).resolve().parent
ARTIFACTS = Path(os.environ.get('ARN_ARTIFACTS', str(HERE / 'artifacts')))
ARTIFACTS.mkdir(parents=True, exist_ok=True)

with sync_playwright() as p:
    browser = p.chromium.launch()
    context = browser.new_context(offline=True, viewport={'width': 1280, 'height': 1000})
    page = context.new_page()
    errors, network = [], []
    page.on('pageerror', lambda error: errors.append(str(error)))
    page.on('request', lambda request: network.append(request.url) if request.url.startswith('http') else None)
    page.goto((HERE / 'index.html').as_uri())
    expect(page.locator('main')).to_have_attribute('lang', 'en')
    expect(page.locator('#arn-evidence')).to_be_hidden()
    expect(page.locator('.metrics dd')).to_have_text(['4', '23', '69', '1', '3', '76'])
    for lang, title, final in [('zh', '装车报错', '记录止于此路径'), ('ja', '積込エラー', '記録は経路の提示まで'), ('en', 'loading error', 'record stops at this path')]:
        page.locator('#arn-language').focus()
        page.locator('#arn-language').select_option(lang)
        expect(page.locator('h1')).to_contain_text(title)
        assert page.locator('#arn-language').evaluate('(e) => e === document.activeElement')
        page.locator('#arn-replay').focus()
        page.keyboard.press('Enter')
        for i in range(1, 6):
            page.locator('#arn-next').focus()
            page.keyboard.press('Enter')
            expect(page.locator(f'[data-step="{i}"]')).to_have_attribute('aria-pressed', 'true')
            expect(page.locator('#arn-map [aria-current="step"]')).to_have_count(1)
            assert page.locator('#arn-next').evaluate('(e) => e === document.activeElement')
        expect(page.locator('[data-path="newPath"]')).to_contain_text(final)
        page.locator('#arn-view').select_option('detail')
        expect(page.locator('#arn-evidence')).to_be_visible()
        expect(page.locator('#arn-research a')).to_have_count(4)
        page.screenshot(path=str(ARTIFACTS / f'{lang}.png'), full_page=True)
        page.emulate_media(media='print')
        expect(page.locator('#arn-all-steps article')).to_have_count(6)
        expect(page.locator('#arn-all-steps')).to_be_visible()
        page.pdf(path=str(ARTIFACTS / f'{lang}.pdf'), format='A4')
        page.emulate_media(media='screen')
    page.locator('#arn-evaluate').click()
    expect(page.locator('#arn-result')).to_contain_text('Suggested path')
    page.locator('#arn-required').uncheck()
    expect(page.locator('#arn-result')).to_contain_text('invalidated')
    page.locator('#arn-evaluate').click()
    expect(page.locator('#arn-result')).to_contain_text('no longer requires ARN')
    page.locator('#arn-linked').uncheck()
    page.locator('#arn-evaluate').click()
    expect(page.locator('#arn-result')).to_contain_text('Stop:')
    page.locator('#arn-linked').check()
    expect(page.locator('#arn-result')).to_contain_text('invalidated')
    page.locator('#arn-language').select_option('zh')
    expect(page.locator('#arn-result')).to_contain_text('旧建议已失效')
    page.locator('#arn-language').select_option('en')
    page.locator('#arn-replay').click()
    page.locator('#arn-play').click()
    expect(page.locator('[data-step="1"]')).to_have_attribute('aria-pressed', 'true', timeout=4000)
    page.locator('#arn-play').click()
    paused = page.locator('#arn-progress').inner_text()
    page.wait_for_timeout(2700)
    assert page.locator('#arn-progress').inner_text() == paused
    page.locator('#arn-play').click()
    page.emulate_media(reduced_motion='reduce')
    expect(page.locator('#arn-play')).to_be_disabled()
    paused = page.locator('#arn-progress').inner_text()
    page.wait_for_timeout(2700)
    assert page.locator('#arn-progress').inner_text() == paused
    page.locator('#arn-next').click()
    assert page.locator('#arn-progress').inner_text() != paused
    page.emulate_media(reduced_motion='no-preference')
    page.locator('[data-step="4"]').click()
    page.locator('#arn-play').click()
    expect(page.locator('[data-step="5"]')).to_have_attribute('aria-pressed', 'true', timeout=4000)
    expect(page.locator('#arn-play')).to_have_attribute('aria-pressed', 'false')
    page.wait_for_timeout(2700)
    expect(page.locator('[data-step="5"]')).to_have_attribute('aria-pressed', 'true')
    # Evidence prints even when the screen is in brief mode.
    page.locator('#arn-view').select_option('brief')
    page.emulate_media(media='print')
    expect(page.locator('#arn-evidence')).to_be_visible()
    page.emulate_media(media='screen')
    page.set_viewport_size({'width': 390, 'height': 844})
    for lang in ['en', 'zh', 'ja']:
        page.locator('#arn-language').select_option(lang)
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
    page.screenshot(path=str(ARTIFACTS / 'mobile.png'), full_page=True)
    assert not errors, errors
    assert not network, network
    browser.close()
print('PASS: offline three-language replay, focus, conditions, pause, terminal stop, reduced motion, print and mobile; zero network requests/errors')
