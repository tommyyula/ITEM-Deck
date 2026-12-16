const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const fs = require('node:fs/promises');

(async () => {
  const browser = await chromium.launch({ headless: true, ...(process.env.BROWSER_PATH ? { executablePath: process.env.BROWSER_PATH } : {}) });
  const context = await browser.newContext({ offline: true, viewport: { width: 1440, height: 1100 } });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  const requests = [];
  page.on('request', request => { if (/^https?:/.test(request.url())) requests.push(request.url()); });
  const artifactDir = process.env.ARTIFACT_DIR;
  const next = () => page.locator('#receipt-next').click();
  const finish = async () => { for (let i = 0; i < 4; i++) await next(); };
  const change = (name, value) => page.locator(`#receipt-${name}`).selectOption(String(value));
  const replay = () => page.locator('#receipt-replay').click();
  const open = async cents => {
    assert.equal(await page.locator('[data-open-cents]').getAttribute('data-open-cents'), String(cents));
  };
  try {
    await page.goto(pathToFileURL(path.join(__dirname, 'index.html')).href);
    await next();
    await page.getByText('Stopped · hand off to a human', { exact: false }).waitFor();
    assert.equal(await page.locator('table').count(), 0);
    assert.equal(await page.locator('#receipt-next').isDisabled(), true);
    await change('identity', true);
    for (const condition of ['order', 'access']) {
      await change(condition, false); await next();
      assert.equal(await page.locator('table').count(), 0);
      assert.equal(await page.locator('#receipt-next').isDisabled(), true);
      await change(condition, true);
    }
    // Exercise native select and advance using only the keyboard.
    await page.locator('#receipt-identity').focus();
    await page.keyboard.press('ArrowUp'); await page.keyboard.press('Enter');
    assert.equal(await page.locator('#receipt-identity').inputValue(), 'false');
    await page.keyboard.press('ArrowDown'); await page.keyboard.press('Enter');
    assert.equal(await page.locator('#receipt-identity').inputValue(), 'true');
    await page.locator('#receipt-next').focus();
    await page.keyboard.press('Enter');
    assert.equal(await page.locator('li[aria-current="step"]').textContent(), 'Verify identity and permission');
    for (let i = 0; i < 3; i++) await page.keyboard.press('Enter');
    await open(100000);
    assert.equal(await page.evaluate(() => document.activeElement.id), 'receipt-replay');
    assert.deepEqual(await page.locator('tbody tr').allTextContents(), ['INV-DEMO-A$6,000$6,000$0', 'INV-DEMO-B$5,000$4,000$1,000']);
    for (const lang of ['zh', 'ja', 'en']) {
      await page.locator(`#receipt-lang-${lang}`).focus();
      await page.keyboard.press('Space'); await open(100000);
      assert.equal(await page.locator('main').getAttribute('lang'), lang === 'zh' ? 'zh-CN' : lang);
      for (let i = 0; i < 2; i++) { await replay(); await finish(); await open(100000); }
    }
    if (artifactDir) {
      await fs.mkdir(artifactDir, { recursive: true });
      await page.screenshot({ path: path.join(artifactDir, 'receipt-en.png'), fullPage: true });
    }
    await change('paid', true);
    assert.equal(await page.locator('[data-open-cents]').count(), 0);
    await page.getByText('Conditions changed. Previous result is invalid; verify again.').waitFor();
    await finish(); await open(0);
    await page.getByText('Paid in full', { exact: true }).waitFor();
    assert.equal(await page.locator('tbody tr').nth(1).textContent(), 'INV-DEMO-B$5,000$5,000$0');
    await replay(); await finish(); await open(0);
    await page.reload();
    assert.equal(await page.locator('[data-open-cents]').count(), 0);
    assert.equal(await page.locator('#receipt-identity').inputValue(), 'false');
    await change('identity', true); await finish(); await open(100000);

    // Verify timer playback and pause against a virtual browser clock.
    await page.clock.install();
    await replay(); await page.locator('#receipt-play').click();
    await page.clock.runFor(4000);
    assert.equal(await page.locator('li[aria-current="step"]').textContent(), 'Verify identity and permission');
    await page.locator('#receipt-play').click();
    await page.clock.runFor(20000);
    assert.equal(await page.locator('li[aria-current="step"]').textContent(), 'Verify identity and permission');
    await page.locator('#receipt-play').click(); await page.clock.runFor(12000); await open(100000);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await replay();
    assert.equal(await page.locator('#receipt-play').isDisabled(), true);
    await finish(); await open(100000);
    await page.emulateMedia({ media: 'print' });
    assert.equal(await page.locator('.controls').isVisible(), false);
    assert.equal(await page.locator('table').isVisible(), true);
    assert.equal(await page.locator('.result').isVisible(), true);
    if (artifactDir) {
      await page.screenshot({ path: path.join(artifactDir, 'receipt-print.png'), fullPage: true });
      await page.pdf({ path: path.join(artifactDir, 'receipt-print.pdf'), format: 'A4', printBackground: true });
    }
    await page.emulateMedia({ media: 'screen' });
    await page.setViewportSize({ width: 390, height: 844 });
    for (const lang of ['en', 'zh', 'ja']) {
      await page.locator(`#receipt-lang-${lang}`).click();
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
      if (artifactDir) await page.screenshot({ path: path.join(artifactDir, `receipt-mobile-${lang}.png`), fullPage: true });
    }
    for (const width of [320, 360]) {
      await page.setViewportSize({ width, height: 844 });
      await page.locator('#receipt-lang-zh').click();
      for (const paid of [true, false]) {
        await change('paid', paid); await finish();
        await open(paid ? 0 : 100000);
        const bounds = await page.locator('table').evaluate(table => {
          const box = table.getBoundingClientRect();
          const panel = table.closest('.panel').getBoundingClientRect();
          return { pageFits: document.documentElement.scrollWidth <= innerWidth,
            tableFits: box.left >= panel.left && box.right <= panel.right,
            cellsFit: [...table.querySelectorAll('th, td')].every(cell => cell.scrollWidth <= cell.clientWidth) };
        });
        assert.deepEqual(bounds, { pageFits: true, tableFits: true, cellsFit: true });
      }
      if (artifactDir) await page.screenshot({ path: path.join(artifactDir, `receipt-zh-${width}.png`), fullPage: true });
    }
    assert.deepEqual(errors, []); assert.deepEqual(requests, []);

    // Exercise the reusable controller and invalidation event in an isolated host.
    const host = await context.newPage();
    await host.setContent('<main id="host"></main>');
    await host.addScriptTag({ path: path.join(__dirname, 'receipt.js') });
    await host.evaluate(() => {
      window.events = [];
      document.addEventListener('receipt:result', event => window.events.push(event.detail));
      window.controller = ITEMReceipt.mount(document.querySelector('#host'));
    });
    assert.equal(await host.evaluate(() => controller.getResult()), null);
    await host.locator('#receipt-identity').selectOption('true');
    for (let i = 0; i < 4; i++) await host.locator('#receipt-next').click();
    const result = await host.evaluate(() => controller.getResult());
    assert.deepEqual(result, { version: 1, evidence: 'composite-simulation', customerId: 'C-001', orderId: 'SO-DEMO-05', currency: 'USD', receiptCents: 1000000, openCents: 100000, paymentStatus: 'outstanding', shipmentDecision: null });
    await host.locator('#receipt-paid').selectOption('true');
    assert.equal(await host.evaluate(() => controller.getResult()), null);
    assert.equal(await host.evaluate(() => events.at(-1)), null);
    for (let i = 0; i < 4; i++) await host.locator('#receipt-next').click();
    assert.equal(await host.evaluate(() => controller.getResult().openCents), 0);
    assert.equal(await host.evaluate(() => events[0]), null);
    await host.evaluate(() => controller.destroy());
    assert.equal(await host.locator('#host').textContent(), '');
    assert.equal(await host.evaluate(() => controller.getResult()), null);
    assert.equal(await host.evaluate(() => events.at(-1)), null);
    const afterDestroy = await host.evaluate(() => events.length);
    await host.evaluate(() => { window.newController = ITEMReceipt.mount(document.querySelector('#host')); });
    assert.equal(await host.evaluate(() => events.length), afterDestroy + 1);
    assert.equal(await host.evaluate(() => events.at(-1)), null);
    assert.equal(await host.evaluate(() => newController.getResult()), null);
    assert.equal(await host.evaluate(() => controller.getResult()), null);
    assert.equal(await host.locator('#receipt-identity').inputValue(), 'false');
    await host.locator('#receipt-identity').selectOption('true');
    await host.locator('#receipt-paid').selectOption('true');
    for (let i = 0; i < 4; i++) await host.locator('#receipt-next').click();
    assert.equal(await host.evaluate(() => newController.getResult().paymentStatus), 'paid');
    assert.equal(await host.evaluate(() => controller.getResult()), null);
    // A repeated teardown of the old controller must leave the new scene intact.
    const beforeOldDestroy = await host.evaluate(() => events.length);
    await host.evaluate(() => controller.destroy());
    assert.equal(await host.evaluate(() => events.length), beforeOldDestroy);
    assert.equal(await host.evaluate(() => newController.getResult().paymentStatus), 'paid');
    assert.equal(await host.locator('[data-open-cents]').count(), 1);
    await host.evaluate(() => newController.destroy());
    console.log('PASS: offline file preview; three guards; ledger; three languages; replay; refresh; keyboard; timer pause; reduced motion; print; mobile; reusable result + invalidation.');
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
