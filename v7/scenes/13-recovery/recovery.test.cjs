const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const path = require("node:path");
const { pathToFileURL } = require("node:url");

(async () => {
  const browser = await chromium.launch({ channel: "chrome", headless: true });
  try {
    const context = await browser.newContext({ offline: true });
    const page = await context.newPage();
    const errors = [],
      remote = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("request", (request) => {
      if (/^https?:/.test(request.url())) remote.push(request.url());
    });
    await page.goto(pathToFileURL(path.join(__dirname, "index.html")).href);
    const click = (action) => page.locator(`[data-action="${action}"]`).click();
    const proposal = () => page.locator("[data-proposal]").innerText();
    const checks = {
      en: [
        "Do not reissue",
        "do not repeat",
        "No recovery is established",
        "Hand off to a human",
        "restored to an operable state",
      ],
      zh: [
        "禁止重复发令",
        "不重复发令",
        "尚不能认定恢复",
        "转交人工",
        "恢复可作业状态",
      ],
      ja: [
        "再発行しません",
        "繰り返しません",
        "復旧は未成立",
        "担当者",
        "作業可能な状態への復帰",
      ],
    };
    for (const lang of ["en", "zh", "ja"]) {
      await page.locator(`[data-lang="${lang}"]`).click();
      assert.equal(await page.locator("main").getAttribute("lang"), lang);
      await click("replay");
      await click("next");
      await click("next");
      assert(
        (await page.locator("[data-dock-result]").innerText()).includes(
          checks[lang][4],
        ),
      );
      assert(await page.locator('[data-action="next"]').isDisabled());
      for (const device of ["unknown", "executed", "notExecuted"]) {
        await page.locator('[data-field="device"]').selectOption(device);
        for (const receipt of ["missing", "available"]) {
          await page.locator('[data-field="receipt"]').selectOption(receipt);
          await click("evaluate");
          const expected =
            device === "unknown"
              ? 0
              : receipt === "missing"
                ? 3
                : device === "executed"
                  ? 1
                  : 2;
          assert(
            (await proposal()).includes(checks[lang][expected]),
            `${lang}/${device}/${receipt}`,
          );
        }
      }
      await page.locator('[data-field="receipt"]').selectOption("missing");
      assert(
        !(await proposal()).includes(checks[lang][2]),
        "old result cleared",
      );
      assert(
        await page
          .locator('[data-field="receipt"]')
          .evaluate((el) => el === document.activeElement),
      );
    }
    await page.locator('[data-lang="en"]').click();
    await click("replay");
    await click("play");
    await page.waitForTimeout(2700);
    assert((await page.locator("[data-status]").innerText()).includes("2/3"));
    await click("play");
    await page.waitForTimeout(2700);
    assert(
      (await page.locator("[data-status]").innerText()).includes("2/3"),
      "pause holds position",
    );
    await click("play");
    await page.waitForTimeout(2700);
    assert(
      (await page.locator("[data-status]").innerText()).includes(
        "Readback reached",
      ),
    );
    await click("replay");
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.waitForFunction(
      () => document.querySelector('[data-action="play"]').disabled,
    );
    assert(await page.locator('[data-action="play"]').isDisabled());
    await page.locator('[data-action="next"]').focus();
    await page.keyboard.press("Enter");
    assert((await page.locator("[data-status]").innerText()).includes("2/3"));
    await page.keyboard.press("Tab");
    await page.keyboard.press("Space");
    assert(
      (await page.locator("[data-status]").innerText()).includes("1/3"),
      "keyboard replay",
    );
    await page.locator('[data-lang="en"]').focus();
    await page.keyboard.press("Tab");
    await page.keyboard.press("Enter");
    assert.equal(await page.locator("main").getAttribute("lang"), "zh");
    await page.setViewportSize({ width: 390, height: 844 });
    for (const lang of ["en", "zh", "ja"]) {
      await page.locator(`[data-lang="${lang}"]`).click();
      assert(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        `${lang} mobile overflow`,
      );
      await page.emulateMedia({ media: "print" });
      assert.equal(
        await page
          .locator(".print-only")
          .first()
          .evaluate((el) => getComputedStyle(el).display),
        "block",
      );
      assert.equal(
        await page
          .locator(".controls")
          .first()
          .evaluate((el) => getComputedStyle(el).display),
        "none",
      );
      if (process.env.ARTIFACT_DIR)
        await page.pdf({
          path: path.join(process.env.ARTIFACT_DIR, `recovery-${lang}.pdf`),
          format: "A4",
        });
      await page.emulateMedia({ media: "screen" });
    }
    await page.locator('[data-lang="en"]').click();
    await page.setViewportSize({ width: 1440, height: 1100 });
    if (process.env.ARTIFACT_DIR)
      await page.screenshot({
        path: path.join(process.env.ARTIFACT_DIR, "recovery.png"),
        fullPage: true,
      });
    await page.evaluate(() => window.recovery.destroy());
    assert.equal(await page.locator("main").innerHTML(), "");
    await page.evaluate(() => {
      window.recovery = RecoveryScene.mount(document.querySelector("main"), {
        lang: "ja",
      });
    });
    assert.equal(await page.locator("main").getAttribute("lang"), "ja");
    assert.deepEqual(errors, []);
    assert.deepEqual(remote, []);
    console.log(
      "PASS: offline Chrome; 18 trilingual risk combinations; write/readback boundary; invalidation; playback/pause/replay; keyboard; reduced motion; mobile; print; mount/destroy; no remote requests or browser errors.",
    );
  } finally {
    await browser.close();
  }
})().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
