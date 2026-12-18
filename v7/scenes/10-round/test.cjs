const assert = require('node:assert/strict');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { mkdirSync } = require('node:fs');
const { chromium } = require('playwright');
const { baseline, calculateRound, allocations } = require('./round.js');

async function run() {
  const result = calculateRound();
  assert.equal(result.postMoney, 630000000);
  assert.equal(result.ownership.value, 30 / 630);
  assert.notEqual(result.ownership.value, 0.0476);
  assert.equal(result.ownership.numerator, 30000000);
  assert.equal(result.ownership.denominator, 630000000);
  assert.deepEqual(allocations.map(p => baseline.primary * p / 100), [13500000, 10500000, 6000000]);
  assert.equal(allocations.reduce((a, b) => a + b), 100);
  for (const bad of [0, -1, NaN, Infinity, 1.5, Number.MAX_SAFE_INTEGER]) assert.throws(() => calculateRound(bad, 30));
  const browser = await chromium.launch({ headless: true, ...(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {}) });
  try {
    const context = await browser.newContext({ offline: true, viewport: { width: 1440, height: 1100 } });
    const page = await context.newPage();
    const errors = [], network = [];
    page.on('pageerror', error => errors.push(error.message));
    page.on('request', request => { if (/^https?:/.test(request.url())) network.push(request.url()); });
    await page.goto(pathToFileURL(path.join(__dirname, 'index.html')).href);
    await page.locator('article').last().waitFor();
    assert.equal(await page.locator('html').getAttribute('lang'), 'en');
    assert.equal(await page.locator('#stake').innerText(), '4.76%');
    assert.match(await page.locator('#total').innerText(), /30,000,000/);
    assert.equal(await page.locator('article').count(), 3);
    const amounts = await page.locator('.amount').allTextContents();
    assert.match(amounts[0], /13,500,000/);
    assert.match(amounts[1], /10,500,000/);
    assert.match(amounts[2], /6,000,000/);
    await page.locator('#edition').selectOption('brief');
    assert.deepEqual(await page.locator('.amount').allTextContents(), amounts);
    assert.equal(await page.locator('.detail').first().isVisible(), false);
    for (const [language, heading, owner] of [['zh', '本轮资金必须换来什么', '责任角色'], ['ja', '今回の資金で何を実証するか', '責任を負う役割'], ['en', 'What this round must deliver', 'Accountable role']]) {
      await page.locator('#language').selectOption(language);
      assert.equal(await page.locator('h1').innerText(), heading);
      assert.equal(await page.locator('article dt').first().innerText(), owner);
      assert.equal(await page.locator('#stake').innerText(), '4.76%');
    }
    await page.locator('#edition').selectOption('full');
    await page.locator('#next').focus();
    await page.keyboard.press('Enter');
    assert.match(await page.locator('article[aria-current="step"] h3').innerText(), /Enterprise sales/);
    await page.keyboard.press('ArrowRight');
    assert.match(await page.locator('article[aria-current="step"] h3').innerText(), /Robotics/);
    await page.keyboard.press('Tab');
    assert.equal(await page.evaluate(() => document.activeElement.id), 'pre-input');
    await page.locator('#replay').click();
    await page.locator('#play').click();
    await page.waitForTimeout(2700);
    assert.match(await page.locator('#step-status').innerText(), /2 \/ 3/);
    await page.locator('#play').click();
    const paused = await page.locator('#step-status').innerText();
    await page.waitForTimeout(2700);
    assert.equal(await page.locator('#step-status').innerText(), paused);
    await page.locator('#replay').click();
    assert.match(await page.locator('#step-status').innerText(), /1 \/ 3/);
    await page.locator('#pre-input').fill('300000000');
    const draftLabels = { en: 'Edited inputs have not been applied.', zh: '本次编辑尚未应用。', ja: '編集した入力は未適用。' };
    const rejectedLabels = { en: 'These inputs were not applied.', zh: '本次输入未应用。', ja: '今回の入力は未適用。' };
    const errorsByLanguage = { en: 'Enter positive whole USD amounts', zh: '请输入正整数美元', ja: '正の整数米ドルを入力' };
    for (const language of ['en', 'zh', 'ja']) {
      await page.locator('#language').selectOption(language);
      assert.ok((await page.locator('#scenario-status').innerText()).startsWith(draftLabels[language]));
      assert.equal(await page.locator('#stake').innerText(), '4.76%');
      await page.emulateMedia({ media: 'print' });
      assert.equal(await page.locator('#scenario-status').isVisible(), true);
      await page.emulateMedia({ media: 'screen' });
    }
    await page.locator('#language').selectOption('en');
    await page.locator('button[type="submit"]').click();
    assert.equal(await page.locator('#stake').innerText(), '9.09%');
    assert.match(await page.locator('#post').innerText(), /330M/);
    assert.match(await page.locator('#scenario-status').innerText(), /Previous calculations are invalid/);
    await page.locator('#raise-input').fill('0');
    await page.locator('button[type="submit"]').click();
    assert.match(await page.locator('#error').innerText(), /positive whole USD/);
    assert.equal(await page.locator('#stake').innerText(), '9.09%');
    for (const language of ['en', 'zh', 'ja', 'en']) {
      await page.locator('#language').selectOption(language);
      assert.ok((await page.locator('#error').innerText()).startsWith(errorsByLanguage[language]));
      assert.ok((await page.locator('#scenario-status').innerText()).startsWith(rejectedLabels[language]));
      assert.equal(await page.locator('#raise-input').inputValue(), '0');
      assert.equal(await page.locator('#stake').innerText(), '9.09%');
      await page.emulateMedia({ media: 'print' });
      assert.equal(await page.locator('#error').isVisible(), true);
      assert.equal(await page.locator('#scenario-status').isVisible(), true);
      assert.equal(await page.locator('#scenario-form').isVisible(), false);
      if (process.env.ROUND_ARTIFACTS) {
        mkdirSync(process.env.ROUND_ARTIFACTS, { recursive: true });
        await page.pdf({ path: path.join(process.env.ROUND_ARTIFACTS, `invalid-${language}.pdf`), format: 'A4', printBackground: true, margin: { top: '12mm', bottom: '12mm', left: '12mm', right: '12mm' } });
      }
      await page.emulateMedia({ media: 'screen' });
    }
    if (process.env.ROUND_ARTIFACTS) await page.screenshot({ path: path.join(process.env.ROUND_ARTIFACTS, 'invalid-input.png'), fullPage: true });
    await page.locator('#raise-input').fill('60000000');
    await page.locator('button[type="submit"]').click();
    assert.equal(await page.locator('#error').innerText(), '');
    assert.equal(await page.locator('#stake').innerText(), '16.67%');
    assert.match(await page.locator('#scenario-status').innerText(), /Illustrative scenario applied/);
    for (const language of ['zh', 'ja', 'en']) {
      await page.locator('#language').selectOption(language);
      assert.equal(await page.locator('#error').innerText(), '');
      assert.equal(await page.locator('#stake').innerText(), '16.67%');
    }
    await page.locator('#raise-input').fill('0');
    await page.locator('button[type="submit"]').click();
    await page.locator('#reset').click();
    assert.equal(await page.locator('#error').innerText(), '');
    assert.match(await page.locator('#scenario-status').innerText(), /Proposed baseline restored/);
    assert.equal(await page.locator('#stake').innerText(), '4.76%');
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.waitForFunction(() => document.getElementById('play').disabled);
    assert.equal(await page.locator('#play').isDisabled(), true);
    assert.equal(await page.locator('#motion-note').isVisible(), true);
    await page.locator('#next').click();
    assert.match(await page.locator('#step-status').innerText(), /2 \/ 3/);
    await page.locator('#edition').selectOption('brief');
    await page.emulateMedia({ media: 'print' });
    assert.equal(await page.locator('.detail').first().isVisible(), true);
    assert.equal(await page.locator('.controls').isVisible(), false);
    if (process.env.ROUND_ARTIFACTS) {
      mkdirSync(process.env.ROUND_ARTIFACTS, { recursive: true });
      for (const language of ['en', 'zh', 'ja']) {
        await page.emulateMedia({ media: 'screen' });
        await page.locator('#language').selectOption(language);
        await page.emulateMedia({ media: 'print' });
        await page.pdf({ path: path.join(process.env.ROUND_ARTIFACTS, `round-${language}.pdf`), format: 'A4', printBackground: true, margin: { top: '12mm', bottom: '12mm', left: '12mm', right: '12mm' } });
      }
    }
    await page.emulateMedia({ media: 'screen' });
    await page.locator('#language').selectOption('en');
    await page.locator('#edition').selectOption('full');
    if (process.env.ROUND_ARTIFACTS) await page.screenshot({ path: path.join(process.env.ROUND_ARTIFACTS, 'round-desktop.png'), fullPage: true });
    for (const language of ['en', 'zh', 'ja']) {
      await page.locator('#language').selectOption(language);
      await page.setViewportSize({ width: 375, height: 812 });
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
    }
    assert.deepEqual(errors, []);
    assert.deepEqual(network, []);
    console.log('PASS: precise ownership, allocation totals, offline file preview, both modes, EN/ZH/JA, keyboard, playback/pause/replay, scenario invalidation, reduced motion, print and mobile overflow.');
  } finally { await browser.close(); }
}
run().catch(error => { console.error(error); process.exitCode = 1; });
