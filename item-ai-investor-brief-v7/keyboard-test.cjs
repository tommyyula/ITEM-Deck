const { chromium, firefox } = require('playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

(async () => {
  const artifacts = path.resolve(process.env.BRIEF_ARTIFACTS || path.join(__dirname, 'artifacts'));
  fs.mkdirSync(artifacts, { recursive: true });
  const isolated = fs.mkdtempSync(path.join(artifacts, 'keyboard-'));
  const file = path.join(isolated, 'brief.html');
  fs.copyFileSync(path.join(__dirname, 'index.html'), file);
  const records = [], failures = [];
  for (const engine of ['chrome', 'firefox']) {
    const browser = await (engine === 'chrome' ? chromium : firefox).launch({
      headless: true,
      ...(engine === 'chrome' ? { channel: 'chrome' } :
        process.env.FIREFOX_EXECUTABLE ? { executablePath: process.env.FIREFOX_EXECUTABLE } : {})
    });
    for (const language of ['en', 'zh', 'ja']) {
      for (const target of ['01-yard', '07-release', '12-returns', 'readback']) {
        const context = await browser.newContext({ offline: true, viewport: { width: 1440, height: 1000 } });
        const page = await context.newPage();
        const errors = [], requests = [];
        page.on('pageerror', e => errors.push(e.message));
        page.on('request', r => { if (/^https?:/.test(r.url())) requests.push(r.url()); });
        const snapshot = () => page.evaluate(() => ({ hash: location.hash, selected: document.querySelector('#jump').value,
          focus: document.activeElement.tagName + '#' + document.activeElement.id,
          section: document.activeElement.closest('section')?.id,
          top: document.getElementById(document.querySelector('#jump').value).getBoundingClientRect().top }));
        const record = { engine, version: browser.version(), language, target, steps: [] };
        try {
          await page.goto('file://' + file + '#' + language + '/cover');
          // Every navigation/activation below is a browser keyboard event. No focus(), selectOption or value assignment.
          let found = false;
          for (let n = 0; n < 30; n++) {
            await page.keyboard.press('Tab');
            if (await page.evaluate(id => document.activeElement.matches('.route a') &&
                document.activeElement.hash.endsWith('/' + id), target)) { found = true; break; }
          }
          assert.ok(found, 'contents link reachable');
          await page.keyboard.press('Enter');
          await page.waitForTimeout(250);
          record.steps.push(await snapshot());
          assert.equal(await page.locator('#jump').inputValue(), target, 'Enter navigates');
          await page.keyboard.press('Tab');
          await page.waitForTimeout(250);
          record.steps.push(await snapshot());
          assert.equal(record.steps.at(-1).section, target, 'next Tab must reach target controls');
          assert.equal(record.steps.at(-1).selected, target, 'next Tab must retain target route');
          await page.keyboard.press('Enter');
          await page.waitForTimeout(250);
          if (target === 'readback') assert.equal(await page.locator('#clock').getAttribute('aria-pressed'), 'true');
          else assert.equal(await page.locator('[id="' + target + '"] details').getAttribute('open'), '');
          await page.keyboard.press('Tab');
          record.steps.push(await snapshot());
          // Check header activation in a fresh cover document, independently of iframe resize/scroll.
          // Mounted-case language and input preservation are covered by test.cjs.
          const languages = await context.newPage();
          await languages.goto('file://' + file + '#' + language + '/cover');
          for (let n = 0; n < 4; n++) await languages.keyboard.press('Tab');
          for (const next of ['ja', 'zh', 'en']) {
            assert.equal(await languages.evaluate(() => document.activeElement.dataset.lang), next);
            await languages.keyboard.press('Enter');
            await languages.waitForTimeout(250);
            assert.equal(await languages.locator('html').getAttribute('lang'), next);
            assert.equal(await languages.locator('#jump').inputValue(), 'cover');
            await languages.keyboard.press('Shift+Tab');
          }
          await languages.close();
          // Deep-link loading also provides a useful next Tab in the target chapter.
          const deep = await context.newPage();
          await deep.goto('file://' + file + '#' + language + '/' + target);
          await deep.keyboard.press('Tab');
          assert.equal(await deep.evaluate(() => document.activeElement.closest('section')?.id), target);
          await deep.close();
          assert.deepEqual(errors, []); assert.deepEqual(requests, []);
          record.result = 'pass';
        } catch (e) { record.result = 'fail'; record.error = e.message; failures.push(record); }
        records.push(record);
        await context.close();
      }
      const context = await browser.newContext({ offline: true });
      const page = await context.newPage();
      await page.goto('file://' + file + '#' + language + '/cover');
      await page.evaluate(() => {
        window.selectionEvents = [];
        document.querySelector('#jump').addEventListener('change', e =>
          window.selectionEvents.push({ value: e.target.value, trusted: e.isTrusted }));
      });
      for (let n = 0; n < 5; n++) await page.keyboard.press('Tab');
      assert.equal(await page.evaluate(() => document.activeElement.id), 'jump');
      await page.keyboard.press('End');
      await page.keyboard.press('Enter');
      await page.waitForTimeout(250);
      assert.equal(await page.evaluate(() => document.activeElement.id), 'jump', 'selector retains focus');
      const events = await page.evaluate(() => window.selectionEvents);
      if (engine === 'firefox') {
        assert.ok(events.some(e => e.value === 'readback' && e.trusted), 'trusted native selection');
        assert.equal(await page.locator('#jump').inputValue(), 'readback');
        assert.equal(new URL(page.url()).hash, '#' + language + '/readback');
      }
      records.push({ engine, language, target: 'native-select-End', result: 'pass', events,
        limitation: engine === 'chrome' ? 'Focus check only; End without change is not native selection evidence.' : '' });
      await context.close();
    }
    await browser.close();
  }
  fs.writeFileSync(path.join(artifacts, 'keyboard-results.json'), JSON.stringify(records, null, 2));
  console.log(JSON.stringify({ total: records.length, passed: records.length - failures.length,
    failures: failures.map(({engine, language, target, error, steps}) => ({engine, language, target, error, steps})) }, null, 2));
  assert.equal(failures.length, 0, 'keyboard routes');
})().catch(e => { console.error(e); process.exitCode = 1; });
