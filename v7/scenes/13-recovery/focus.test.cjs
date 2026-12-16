const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const { pathToFileURL } = require("node:url");
const path = require("node:path");

(async () => {
  const browser = await chromium.launch({ channel: "chrome", headless: true });
  const failures = [];
  try {
    const context = await browser.newContext({ offline: true });
    const page = await context.newPage();
    const errors = [], remote = [];
    page.on("pageerror", error => errors.push(error.message));
    page.on("request", request => { if (/^https?:/.test(request.url())) remote.push(request.url()); });
    const url = pathToFileURL(path.join(__dirname, "index.html")).href;
    const press = async (key, count = 1) => {
      for (let i = 0; i < count; i++) await page.keyboard.press(key);
    };
    const start = async () => {
      await page.emulateMedia({ reducedMotion: "no-preference" });
      await page.goto(url);
      await press("Tab", 5);
      await press("Enter");
      assert.equal(await page.locator('[data-action="play"]').innerText(), "Pause");
    };
    const check = async (name, selector) => {
      const actual = await page.evaluate(() => ({ tag: document.activeElement.tagName, ...document.activeElement.dataset }));
      const passed = await page.locator(selector).evaluate(el => el === document.activeElement && !el.disabled);
      console.log(`${passed ? "PASS" : "FAIL"}: ${name}: ${JSON.stringify(actual)}`);
      if (!passed) failures.push(name);
    };
    const targets = [
      ["English", "Shift+Tab", 4, '[data-lang="en"]'],
      ["Chinese", "Shift+Tab", 3, '[data-lang="zh"]'],
      ["Japanese", "Shift+Tab", 2, '[data-lang="ja"]'],
      ["print", "Shift+Tab", 1, '[data-action="print"]'],
      ["play", "Tab", 0, '[data-action="play"]'],
      ["next", "Tab", 1, '[data-action="next"]'],
      ["replay", "Tab", 2, '[data-action="replay"]'],
      ["device", "Tab", 3, '[data-field="device"]'],
      ["receipt", "Tab", 4, '[data-field="receipt"]'],
      ["evaluate", "Tab", 5, '[data-action="evaluate"]'],
    ];
    for (const [name, key, count, selector] of targets) {
      await start();
      await press(key, count);
      await page.waitForFunction(() => document.querySelector('[data-status]').textContent.includes("2/3"));
      await check(`automatic advance / ${name}`, selector);
    }
    for (const action of ["play", "next"]) {
      await start();
      if (action === "next") await press("Tab");
      await page.waitForFunction(() => document.querySelector('[data-action="next"]').disabled);
      await check(`endpoint / ${action}`, '[data-action="replay"]');
      await press("Enter");
      assert((await page.locator('[data-status]').innerText()).includes("1/3"));
    }
    for (const [name, key, count, selector] of targets) {
      await start();
      await press(key, count);
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.waitForFunction(() => document.querySelector('[data-action="play"]').disabled);
      const expected = name === "play" ? '[data-action="replay"]' : selector;
      await check(`dynamic reduced motion / ${name}`, expected);
      await page.emulateMedia({ reducedMotion: "no-preference" });
      await page.waitForFunction(() => !document.querySelector('[data-action="play"]').disabled);
      await check(`restore motion preference / ${name}`, expected);
    }
    await page.waitForTimeout(2700);
    assert((await page.locator('[data-status]').innerText()).includes("1/3"), "motion preference must not restart playback");
    assert.deepEqual(errors, []);
    assert.deepEqual(remote, []);
    assert.deepEqual(failures, []);
    console.log("PASS: real Tab, Enter and Shift+Tab across automatic advance, endpoint and dynamic motion changes; offline; no browser errors.");
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
