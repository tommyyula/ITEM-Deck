const assert = require('node:assert/strict');
const path = require('node:path');
const fs = require('node:fs');
const { pathToFileURL } = require('node:url');
const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: true, ...(process.env.VENDORS_BROWSER_CHANNEL ? { channel:process.env.VENDORS_BROWSER_CHANNEL } : {}) });
  try {
    const context = await browser.newContext({ offline: true, viewport: { width: 1440, height: 1000 } });
    const page = await context.newPage();
    const errors = [], external = [];
    page.on('pageerror', error => errors.push(error.message));
    page.on('request', request => { if (!request.url().startsWith('file:')) external.push(request.url()); });
    await page.goto(pathToFileURL(path.join(__dirname, 'index.html')).href);
    const button = action => page.locator(`[data-action="${action}"]`);
    const text = async (selector, expected) => assert.match(await page.locator(selector).innerText(), expected);
    const step = async number => assert.match(await page.locator('.v-step h3').innerText(), new RegExp(`0${number}`));
    const restartManual = async () => {
      if (await button('reduce').getAttribute('aria-pressed') !== 'true') await button('reduce').click();
      await button('replay').click();
    };
    assert.equal(await page.locator('main').getAttribute('lang'), 'en');
    await text('h1', /Authority is earned/);
    assert.deepEqual(await page.locator('.v-metric strong').allTextContents(), ['4','3','5']);
    await text('.v-primary', /test environment/);
    await text('.v-boundary', /No complete complaint attribution/);

    // Timed updates preserve user ledger choices and keyboard continuation in both views.
    for (const language of ['en','zh','ja']) {
      for (const mode of ['brief','full']) {
        await page.locator(`[data-language="${language}"]`).click();
        await page.locator(`[data-mode="${mode}"]`).click();
        await button('replay').click();
        await page.locator('summary').focus();
        if (mode === 'brief') await page.keyboard.press('Enter');
        assert.equal(await page.locator('[data-ledger]').evaluate(node => node.open), true);
        await page.waitForTimeout(2800); await step(2);
        assert.equal(await page.locator('[data-ledger]').evaluate(node => node.open), true);
        assert.equal(await page.locator('summary').evaluate(node => node === document.activeElement), true);
        await page.keyboard.press('Enter');
        assert.equal(await page.locator('[data-ledger]').evaluate(node => node.open), false);
        await page.waitForTimeout(2800); await step(3);
        assert.equal(await page.locator('[data-ledger]').evaluate(node => node.open), false);
        assert.equal(await page.locator('summary').evaluate(node => node === document.activeElement), true);
        await page.keyboard.press('Space');
        assert.equal(await page.locator('[data-ledger]').evaluate(node => node.open), true);
        await page.keyboard.press('Shift+Tab');
        assert.equal(await button('reduce').evaluate(node => node === document.activeElement), true);
        await button('pause').click();
      }
    }
    await page.locator('[data-language="en"]').click();
    await page.locator('[data-mode="brief"]').click();

    // Native keyboard language controls survive rerender and restore focus.
    await page.locator('[data-language="zh"]').focus();
    await page.keyboard.press('Enter');
    assert.equal(await page.locator('main').getAttribute('lang'), 'zh-CN');
    assert.equal(await page.locator('[data-language="zh"]').evaluate(node => node === document.activeElement), true);
    await page.keyboard.press('Shift+Tab');
    await page.keyboard.press('Space');
    assert.equal(await page.locator('main').getAttribute('lang'), 'en');

    // Manual call trace, exactly five synthetic IDs, reversible stepping.
    await restartManual();
    await step(1);
    await button('next').click(); await step(2);
    assert.equal(await page.locator('.v-map span').count(), 4);
    await button('next').click(); await step(3);
    assert.deepEqual(await page.locator('.v-records li').allTextContents(), [1,2,3,4,5].map(i => `CALL-DEMO-0${i}`));
    await button('next').click(); await step(4);
    await text('.v-step', /Stop before complaint attribution/);
    await button('back').click(); await step(3);

    // A new condition must remove prior results, including after returning to test.
    await page.locator('[data-condition]').selectOption('production');
    await text('[role="status"]', /Blocked/);
    assert.equal(await page.locator('.v-records').count(), 0);
    assert.equal(await button('replay').isDisabled(), true);
    assert.equal(await button('next').isDisabled(), true);
    await page.locator('[data-condition]').selectOption('test');
    await text('[role="status"]', /invalidated/);
    assert.equal(await button('next').isDisabled(), true);
    await button('replay').click(); await step(1);

    // Payment walkthrough keeps inventory and tested queries distinct.
    await page.locator('[data-trace="netsuite"]').click();
    await text('[role="status"]', /invalidated/);
    assert.deepEqual(await page.locator('.v-metric strong').allTextContents(), ['89','11']);
    await text('.v-primary', /not 89 tested queries/);
    await text('.v-boundary', /not open to Agent Factory/);
    await button('replay').click();
    await button('next').click();
    await text('.v-map', /PAYMENT-DEMO-01.*LINK-DEMO.*DOC-DEMO-01/s);
    await button('next').click();
    assert.deepEqual(await page.locator('.v-records li').allTextContents(), ['DOC-DEMO-01']);
    await button('next').click();
    await text('.v-step', /Do not post, refund, settle or write back/);

    // All languages and both views use the same five scopes and restrictions.
    for (const language of ['en','zh','ja']) {
      await page.locator(`[data-language="${language}"]`).click();
      await page.locator('[data-mode="full"]').click();
      assert.equal(await page.locator('[data-ledger]').evaluate(node => node.open), true);
      assert.equal(await page.locator('.v-table article').count(), 5);
      assert.equal(await page.locator('.v-table article').filter({ hasText: 'Agent Factory' }).count(), 1);
      for (const id of ['shipping','crm','sap']) {
        await page.locator(`[data-connection="${id}"]`).click();
        assert.equal(await page.locator('.v-records').count(), 0);
        assert.equal(await button('play').count(), 0);
      }
      await page.locator('[data-mode="brief"]').click();
      assert.equal(await page.locator('[data-ledger]').evaluate(node => node.open), false);
    }
    await page.locator('[data-language="en"]').click();
    await page.locator('[data-trace="genesys"]').click();

    // Real timer: pause prevents advancement; replay returns to the start.
    await button('reduce').click();
    await button('replay').click();
    await page.waitForTimeout(2800); await step(2);
    await button('pause').click();
    await text('[role="status"]', /Paused/);
    await page.waitForTimeout(2800); await step(2);
    await button('replay').click(); await step(1);
    await button('pause').click();
    await button('play').click();
    await page.waitForFunction(() => document.querySelector('.v-step h3').textContent.startsWith('04'), null, { timeout: 12000 });
    assert.equal(await button('play').isDisabled(), true);

    // OS reduced motion and manual opt-in both disable timed progression.
    await page.emulateMedia({ reducedMotion: 'reduce' });
    assert.equal(await button('play').isDisabled(), true);
    await button('replay').click();
    await page.waitForTimeout(2800); await step(1);
    await button('next').click(); await step(2);
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await button('reduce').click();
    assert.equal(await button('play').isDisabled(), true);

    // Mobile sizing in each language, then a full-width synthetic screenshot.
    for (const language of ['en','zh','ja']) {
      await page.locator(`[data-language="${language}"]`).click();
      await page.setViewportSize({ width: 390, height: 844 });
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
    }
    await page.locator('[data-language="en"]').click();
    await page.setViewportSize({ width: 1440, height: 1000 });
    const artifactDir = process.env.VENDORS_ARTIFACT_DIR;
    if (artifactDir) { fs.mkdirSync(artifactDir, { recursive:true }); await page.screenshot({ path:path.join(artifactDir,'vendors.png'), fullPage:true }); }

    // Browser print events expose every source and restriction in brief mode.
    await page.evaluate(() => window.dispatchEvent(new Event('beforeprint')));
    assert.equal(await page.locator('[data-ledger]').evaluate(node => node.open), true);
    await page.emulateMedia({ media:'print' });
    assert.equal(await page.locator('.v-toolbar').isVisible(), false);
    assert.equal(await page.locator('.v-table article').last().isVisible(), true);
    if (artifactDir) await page.pdf({ path:path.join(artifactDir,'vendors-print.pdf'), format:'A4', printBackground:true });
    await page.evaluate(() => window.dispatchEvent(new Event('afterprint')));
    assert.equal(await page.locator('[data-ledger]').evaluate(node => node.open), false);
    await page.emulateMedia({ media:'screen' });
    if (artifactDir) {
      for (const language of ['zh','ja']) {
        await page.locator(`[data-language="${language}"]`).click();
        await page.emulateMedia({ media:'print' });
        assert.equal(await page.locator('.v-toolbar').isVisible(), false);
        await page.pdf({ path:path.join(artifactDir,`vendors-print-${language}.pdf`), format:'A4', printBackground:true });
        assert.equal(await page.locator('[data-ledger]').evaluate(node => node.open), false);
        await page.emulateMedia({ media:'screen' });
      }
    }

    // Host contract: same data in an independently mounted full Japanese view.
    const embed = await context.newPage();
    embed.on('pageerror', error => errors.push(error.message));
    await embed.setContent('<section id="embed"></section>');
    await embed.addScriptTag({ path:path.join(__dirname,'vendors.js') });
    await embed.evaluate(() => {
      window.embedded = VendorsScene.mount(document.getElementById('embed'), { language:'ja', mode:'full' });
    });
    assert.equal(await embed.locator('#embed').getAttribute('lang'), 'ja');
    assert.equal(await embed.locator('#embed .v-table article').count(), 5);
    await embed.locator('[data-action="play"]').click();
    await embed.evaluate(() => window.embedded.destroy());
    await embed.waitForTimeout(2800);
    assert.equal(await embed.locator('#embed').innerHTML(), '');
    assert.deepEqual(errors, []); assert.deepEqual(external, []);
    console.log('PASS: offline Chromium; both traces; invalidation; production block; 3 languages; 5 scopes; keyboard ledger retention in 3 languages and both views; playback; reduced motion; mobile; print; embedding cleanup. External requests: 0. Page errors: 0.');
    await context.close();
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
