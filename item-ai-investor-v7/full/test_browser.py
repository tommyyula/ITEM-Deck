"""Behavior checks against the actual exported file, offline in Chrome."""
import json
import os
import re
from pathlib import Path
from playwright.sync_api import sync_playwright
HERE=Path(__file__).resolve().parent
OUT=Path(os.environ.get('ARTIFACT_DIR', HERE/'artifacts'))
OUT.mkdir(parents=True,exist_ok=True)
with sync_playwright() as p:
    browser=p.chromium.launch(headless=True,executable_path=os.environ.get('CHROME_PATH','/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'))
    context=browser.new_context(offline=True,viewport={'width':1440,'height':1100})
    page=context.new_page(); errors=[]; network=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.on('request',lambda r:network.append(r.url) if r.url.startswith(('http:','https:')) else None)
    page.goto((HERE/'index.html').as_uri())
    def select(key):
        page.locator(f'[data-topic="{key}"]').click()
        if key in ['team']:
            assert page.locator('iframe:visible').count()==0
            assert not page.locator('#scene-print').is_enabled()
            return
        frame=page.locator('iframe:visible').element_handle().content_frame()
        frame.locator('h1').first.wait_for()
        return frame
    def keyboard_language(lang):
        button=page.locator(f'header [data-lang="{lang}"]')
        button.focus();page.keyboard.press('Enter')
        assert page.locator('html').get_attribute('lang')==lang
        assert button.evaluate('(e)=>e===document.activeElement')
    assert page.locator('html').get_attribute('lang')=='en'
    # Every fixed component really renders and translates through its own controls.
    for key in ['01','02','03','04','06','07','08','09','10','11','12','13','14']:
        frame=select(key)
        english=frame.locator('h1').first.inner_text()
        for lang in ['zh','ja','en']:
            keyboard_language(lang)
            assert frame.locator('html').get_attribute('lang')==lang
            assert (frame.locator('h1').first.inner_text()==english)==(lang=='en'), (key,lang)
    # Path 1: overview -> payment -> release -> overview. Real dependent invalidation.
    frame=select('07')
    frame.locator('#receipt-identity').select_option('true')
    frame.locator('#receipt-paid').select_option('true')
    for _ in range(4):frame.locator('#receipt-next').click()
    for key in ['approval','freeze','receipt']:frame.locator('#release-'+key).select_option('1')
    for _ in range(4):frame.locator('#release-next').click()
    assert frame.locator('[data-status]').get_attribute('data-status')=='verified'
    keyboard_language('zh');keyboard_language('ja')
    assert frame.locator('[data-status]').get_attribute('data-status')=='verified'
    page.locator('#back').focus();page.keyboard.press('Enter')
    assert page.locator('#overview').evaluate('(e)=>e===document.activeElement')
    select('12');frame=select('07')
    assert frame.locator('[data-status]').get_attribute('data-status')=='verified'
    frame.locator('#receipt-back').click()
    assert frame.locator('[data-status]').get_attribute('data-status')=='payment'
    assert frame.evaluate('releaseScene.getResult()') is None
    # Path 2: overview -> exit sensitivity -> altered conditions -> overview -> same case.
    keyboard_language('en');frame=select('12')
    assert frame.locator('#equity').inner_text()=='USD 3.15bn'
    frame.locator('#multiple').select_option('10')
    assert frame.locator('#equity').inner_text()=='USD 6.30bn'
    frame.locator('#capital').select_option('diluted')
    assert frame.locator('#equity').inner_text()=='USD 7.31bn'
    keyboard_language('zh')
    assert frame.locator('#equity').inner_text()=='73.13 亿美元'
    page.locator('#back').click();select('03');frame=select('12')
    assert frame.locator('#multiple').input_value()=='10'
    assert frame.locator('#capital').input_value()=='diluted'
    # The integrated operating model consumes the same exact prerequisite results.
    keyboard_language('en');frame=select('14')
    assert frame.evaluate('ItemReverse.compute().exit.equityUSD')==3150000000
    assert frame.evaluate('ItemReverse.compute().exit.equityUSD===ItemReturns.calculate(ItemReverse.defaults).equityUSD')
    assert frame.evaluate('ItemReverse.compute().delivery.deliverableSitesPerYear===ScaleScene.compute(ScaleScene.defaults).exit.deliverableSitesPerYear')
    frame.locator('#debt').fill('73')
    assert frame.locator('#ev').inner_text()=='3,223,000,000'
    keyboard_language('zh');keyboard_language('ja')
    select('10');frame=select('14')
    assert frame.locator('#debt').input_value()=='73'
    assert frame.locator('#ev').inner_text()=='3,223,000,000'
    frame.locator('#price').fill('0')
    assert frame.locator('#revenue-sites').inner_text()!='52,500'
    frame.locator('#reset').click()
    keyboard_language('en');frame=select('12')
    # Replay, pause and theme-switch pause retain a stable frame.
    frame.locator('#replay').focus();page.keyboard.press('Space')
    assert '1 / 4' in frame.locator('#step-status').inner_text()
    frame.locator('#next').focus();page.keyboard.press('Enter')
    assert '2 / 4' in frame.locator('#step-status').inner_text()
    frame.locator('#play').click();frame.locator('#pause').click()
    paused=frame.locator('#step-status').inner_text();page.wait_for_timeout(2700)
    assert frame.locator('#step-status').inner_text()==paused
    frame.locator('#play').click();select('01');page.wait_for_timeout(2700)
    assert frame.locator('#step-status').inner_text()==paused
    # Reviewed recovery excerpt stays distinct from the independent simulation.
    frame=select('13')
    frame.locator('[data-action="next"]').focus();page.keyboard.press('Enter')
    assert '2/3' in frame.locator('[data-status]').inner_text()
    keyboard_language('en')
    assert '2/3' in frame.locator('[data-status]').inner_text()
    frame.locator('[data-action="play"]').click()
    keyboard_language('ja')
    paused=frame.locator('[data-status]').inner_text();page.wait_for_timeout(2700)
    assert frame.locator('[data-status]').inner_text()==paused
    frame.locator('[data-field="device"]').select_option('executed')
    frame.locator('[data-field="receipt"]').select_option('available')
    frame.locator('[data-action="evaluate"]').click()
    result=frame.locator('[data-proposal]').inner_text()
    select('01');frame=select('13')
    assert frame.locator('[data-field="device"]').input_value()=='executed'
    assert frame.locator('[data-proposal]').inner_text()==result
    frame.locator('[data-field="receipt"]').select_option('missing')
    assert frame.locator('[data-proposal]').inner_text()!=result
    # Reduced motion in the embedded documents: no autoplay, manual steps remain.
    page.emulate_media(reduced_motion='reduce')
    for key,play in [('01','#play'),('03','#arn-play'),('07','#release-play'),('10','#play'),('12','#play'),('14','#play'),('13','[data-action="play"]')]:
        frame=select(key);assert frame.locator(play).is_disabled(),key
    frame=select('08');frame.locator('#play').click();step=frame.locator('#step').inner_text();page.wait_for_timeout(2600);assert frame.locator('#step').inner_text()==step
    frame=select('12');frame.locator('#next').click()
    assert '3 / 4' in frame.locator('#step-status').inner_text()
    for key in ['team']:select(key)
    # Mobile and projection layouts, in all three languages, including embedded cases.
    for lang in ['en','zh','ja']:
        keyboard_language(lang)
        for width in [375,1920]:
            page.set_viewport_size({'width':width,'height':1080})
            assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
            for key in ['01','02','03','04','06','07','08','09','10','11','12','13','14']:
                frame=select(key)
                assert frame.evaluate('document.documentElement.scrollWidth<=innerWidth'),(lang,width,key)
    page.set_viewport_size({'width':1440,'height':1100})
    keyboard_language('en');page.locator('#back').click()
    page.screenshot(path=str(OUT/'overview.png'))
    # Actual print-to-PDF from the same exported HTML, with static index and current-case print.
    for lang in ['en','zh','ja']:
        keyboard_language(lang)
        page.pdf(path=str(OUT/f'index-{lang}.pdf'),format='A4',print_background=True)
    for key in ['10','14']:
        frame=select(key)
        for lang in ['en','zh','ja']:
            keyboard_language(lang)
            static=context.new_page()
            static.set_content(re.sub(r'<script\b[^>]*>[\s\S]*?</script>', '', frame.content()))
            static.pdf(path=str(OUT/f'case-{key}-{lang}.pdf'),format='A4',print_background=True)
            static.close()
    frame=select('12')
    # Test the actual host print button, redirecting only the browser print dialog.
    frame.evaluate("window.print=()=>{window.printRequested=true;window.dispatchEvent(new Event('beforeprint'));}")
    page.locator('#scene-print').click()
    assert frame.evaluate('window.printRequested')
    page.emulate_media(media='print')
    assert frame.locator('#active-scenario').evaluate('(e)=>getComputedStyle(e).display!=="none"')
    assert frame.locator('.warning').evaluate('(e)=>getComputedStyle(e).display!=="none"')
    assert page.locator('iframe:visible').count()==0
    page.emulate_media(media='screen')
    case_page=context.new_page()
    case_page.set_content(re.sub(r'<script\b[^>]*>[\s\S]*?</script>', '', frame.content()))
    case_page.pdf(path=str(OUT/'current-case-ja.pdf'),format='A4',print_background=True)
    case_page.close()
    page.screenshot(path=str(OUT/'case-ja.png'))
    # Read the payload, not merely visible text, for external resources / source drift.
    payload=page.locator('#bundle').text_content()
    data=json.loads(payload)
    assert len(data['manifest'])==55
    for scene in data['scenes'].values():
        assert '<script src=' not in scene['html']
        assert '<link rel="stylesheet"' not in scene['html']
    assert not network, network
    assert not errors, errors
    print('PASS: 13 scenes x 3 languages; 2 complete paths; dependent invalidation; keyboard; pause/replay; reduced motion; 375/1920 layouts; print PDFs; 0 network requests; 0 browser errors')
    browser.close()
