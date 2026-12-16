"""Run with Python Playwright; browser opens the standalone file offline."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright, expect

HERE = Path(__file__).resolve().parent
ARTIFACTS = Path(os.environ.get('CATALOG_ARTIFACTS', str(HERE / 'artifacts')))
ARTIFACTS.mkdir(parents=True, exist_ok=True)

with sync_playwright() as p:
    browser = p.chromium.launch()
    context = browser.new_context(offline=True, viewport={'width': 1280, 'height': 960})
    page = context.new_page()
    errors, requests = [], []
    page.on('pageerror', lambda error: errors.append(str(error)))
    page.on('request', lambda request: requests.append(request.url) if request.url.startswith('http') else None)
    page.goto((HERE / 'index.html').as_uri())
    expect(page.locator('main')).to_have_attribute('lang', 'en')
    for lang, title in [('en', 'When does'), ('zh', '业务定义'), ('ja', '定義の変更')]:
        page.locator('#catalog-language').focus()
        page.locator('#catalog-language').select_option(lang)
        expect(page.locator('h1')).to_contain_text(title)
        assert page.locator('#catalog-language').evaluate('(e) => e === document.activeElement')
        page.locator('#catalog-replay').click()
        expect(page.locator('#catalog-publish')).to_be_disabled()
        expect(page.locator('#catalog-validate')).to_be_disabled()
        # The walkthrough has observable queries after save, failure and publication.
        for step, version, total in [(0, 'V1', '1,200'), (1, 'V1', '1,200'), (2, 'V1', '1,200'), (3, 'V2', '1,000')]:
            if step:
                page.locator('#catalog-next').focus()
                page.keyboard.press('Enter')
                assert page.locator('#catalog-next').evaluate('(e) => e === document.activeElement')
            expect(page.locator('#catalog-result')).to_contain_text(version)
            expect(page.locator('#catalog-result')).to_contain_text(total)
            expect(page.locator('#catalog-steps [aria-current=step]')).to_have_count(1)
        page.locator('#catalog-expand').focus()
        page.keyboard.press('Space')
        expect(page.locator('#catalog-lines')).to_be_visible()
        expect(page.locator('#catalog-lines tbody tr')).to_have_count(2)
        expect(page.locator('#catalog-result')).to_contain_text('1,000')
        page.locator('#catalog-expand').uncheck()
        expect(page.locator('#catalog-result')).to_contain_text('1,000')
        page.screenshot(path=str(ARTIFACTS / f'{lang}-screen.png'), full_page=True)
        page.locator('#catalog-view').select_option('brief')
        expect(page.locator('#catalog-detail')).to_be_hidden()
        page.emulate_media(media='print')
        expect(page.locator('#catalog-detail')).to_be_visible()
        expect(page.locator('#catalog-lines')).to_be_visible()
        expect(page.locator('.print-reference')).to_be_visible()
        page.pdf(path=str(ARTIFACTS / f'{lang}.pdf'), format='A4', print_background=True)
        page.screenshot(path=str(ARTIFACTS / f'{lang}-print.png'), full_page=True)
        page.emulate_media(media='screen')
        page.locator('#catalog-view').select_option('detail')
    page.locator('#catalog-language').select_option('en')
    page.locator('#catalog-replay').click()
    # Manual controls: saving and failing cannot switch the published definition.
    page.locator('#catalog-save').click()
    expect(page.locator('#catalog-publish')).to_be_disabled()
    page.locator('#catalog-validate').click()
    page.locator('#catalog-fail').click()
    page.locator('#catalog-query').click()
    expect(page.locator('#catalog-result')).to_contain_text('V1')
    page.locator('#catalog-publish').click()
    expect(page.locator('#catalog-result')).to_contain_text('No current result')
    page.locator('#catalog-query').click()
    expect(page.locator('#catalog-result')).to_contain_text('V2')
    expect(page.locator('#catalog-result')).to_contain_text('1,000')
    page.locator('#catalog-replay').click()
    page.locator('#catalog-save').click()
    page.locator('#catalog-validate').click()
    page.locator('#catalog-basis').select_option('gross')
    expect(page.locator('#catalog-result')).to_contain_text('No current result')
    expect(page.locator('#catalog-validate')).to_be_disabled()
    expect(page.locator('#catalog-publish')).to_be_disabled()
    page.locator('#catalog-save').click()
    page.locator('#catalog-validate').click()
    page.locator('#catalog-publish').click()
    page.locator('#catalog-query').click()
    expect(page.locator('#catalog-result')).to_contain_text('V2')
    expect(page.locator('#catalog-result')).to_contain_text('1,200')
    # Pause, replay, automatic stop and a live reduced-motion change.
    page.locator('#catalog-replay').click()
    page.locator('#catalog-play').click()
    expect(page.locator('#catalog-steps li').nth(1)).to_have_attribute('aria-current', 'step', timeout=4000)
    page.locator('#catalog-play').click()
    page.wait_for_timeout(2400)
    expect(page.locator('#catalog-steps li').nth(1)).to_have_attribute('aria-current', 'step')
    page.locator('#catalog-play').click()
    expect(page.locator('#catalog-result')).to_contain_text('V2', timeout=6000)
    expect(page.locator('#catalog-play')).to_be_disabled()
    page.locator('#catalog-replay').click()
    page.locator('#catalog-play').click()
    page.emulate_media(reduced_motion='reduce')
    expect(page.locator('#catalog-play')).to_be_disabled()
    page.wait_for_timeout(2400)
    expect(page.locator('#catalog-result')).to_contain_text('V1')
    page.locator('#catalog-next').click()
    expect(page.locator('#catalog-steps li').nth(1)).to_have_attribute('aria-current', 'step')
    page.goto((HERE / 'index.html').as_uri())
    expect(page.locator('#catalog-play')).to_be_disabled()
    # Compact view must fit without losing the evidence in print.
    page.set_viewport_size({'width': 390, 'height': 844})
    for lang in ['en', 'zh', 'ja']:
        page.locator('#catalog-language').select_option(lang)
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
        page.screenshot(path=str(ARTIFACTS / f'{lang}-mobile.png'), full_page=True)
    # Lifecycle contract for embedding, including cleaning up an active timer.
    page.emulate_media(reduced_motion='no-preference')
    page.evaluate("""() => {
      const root = document.createElement('div'); document.body.append(root);
      const scene = window.mountCatalogScene(root, {lang:'zh', view:'brief'});
      if(root.lang !== 'zh' || !root.querySelector('#catalog-detail').hidden) throw Error('mount');
      root.querySelector('#catalog-play').click(); scene.destroy(); root.remove();
    }""")
    assert not errors, errors
    assert not requests, requests
    print('PASS: offline Chromium; 3 languages; V1/V1/V2; identity totals; manual gates; invalidation; keyboard focus; pause/replay; reduced motion; mobile; print; mount/destroy. No HTTP requests or page errors.')
    browser.close()
