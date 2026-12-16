const { chromium } = require(process.env.PLAYWRIGHT_MODULE || "playwright");
const assert = require("node:assert/strict");
const path = require("node:path");
const fs = require("node:fs");
const { pathToFileURL } = require("node:url");
(async () => {
  assert(process.env.LAND_TEST_OUTPUT);
  fs.mkdirSync(process.env.LAND_TEST_OUTPUT, { recursive: true });
  const b = await chromium.launch({
    executablePath:
      process.env.BROWSER_PATH ||
      "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    headless: true,
  });
  try {
    const c = await b.newContext({
        offline: true,
        viewport: { width: 1280, height: 900 },
      }),
      p = await c.newPage(),
      errors = [],
      requests = [];
    p.on("pageerror", (e) => errors.push(e.message));
    p.on("request", (r) => {
      if (/^https?:/.test(r.url())) requests.push(r.url());
    });
    await p.goto(pathToFileURL(path.join(__dirname, "index.html")).href);
    const result = () => p.locator("#result").innerText();
    for (const lang of ["en", "zh", "ja"]) {
      await p.locator(`[data-lang="${lang}"]`).click();
      assert.equal(await p.locator("html").getAttribute("lang"), lang);
      for (const buyer of [0, 1]) {
        await p.locator(`[data-buyer="${buyer}"]`).focus();
        await p.keyboard.press("Enter");
        assert.equal(
          await p
            .locator(`[data-buyer="${buyer}"]`)
            .getAttribute("aria-pressed"),
          "true",
        );
        await p.locator("#next").focus();
        await p.keyboard.press("Enter");
        assert((await result()).startsWith("1 / 4"));
        await p.locator("#permission").selectOption("request");
        assert(!(await result()).includes("1 / 4"));
        await p.locator("#permission").selectOption("deny");
        await p.locator("#replay").click();
        assert((await result()).startsWith("1 / 4"));
        await p.locator("#evidence").selectOption("missing");
        assert(!(await result()).includes("1 / 4"));
        await p.locator("#next").click();
        assert(
          (await result()).includes(
            await p.evaluate(
              () =>
                ITEMLandContent.labels.escalate[document.documentElement.lang],
            ),
          ),
        );
        await p.locator("#replay").click();
        for (let i = 0; i < 3; i++) await p.locator("#next").click();
        assert((await result()).startsWith("4 / 4"));
        assert(await p.locator("#next").isDisabled());
      }
      await p.emulateMedia({ media: "print" });
      assert(await p.locator(".print-only").isVisible());
      assert(!(await p.locator(".interactive").isVisible()));
      await p.pdf({
        path: path.join(process.env.LAND_TEST_OUTPUT, `land-${lang}.pdf`),
        format: "A4",
      });
      await p.emulateMedia({ media: "screen" });
    }
    await p.locator('[data-lang="en"]').click();
    await p.locator("#play").click();
    await p.waitForTimeout(4200);
    assert((await result()).startsWith("2 / 4"));
    await p.locator("#pause").click();
    const paused = await result();
    await p.waitForTimeout(4200);
    assert.equal(await result(), paused);
    await p.emulateMedia({ reducedMotion: "reduce" });
    await p.waitForFunction(() => document.querySelector("#play").disabled);
    assert(await p.locator("#play").isDisabled());
    await p.locator("#replay").click();
    await p.waitForTimeout(4200);
    assert((await result()).startsWith("1 / 4"));
    await p.locator("#next").click();
    assert((await result()).startsWith("2 / 4"));
    await p.screenshot({
      path: path.join(process.env.LAND_TEST_OUTPUT, "land-desktop.png"),
      fullPage: true,
    });
    await p.setViewportSize({ width: 390, height: 844 });
    assert(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
    await p.screenshot({
      path: path.join(process.env.LAND_TEST_OUTPUT, "land-mobile.png"),
      fullPage: false,
    });
    await p.locator("table").scrollIntoViewIfNeeded();
    await p.screenshot({
      path: path.join(
        process.env.LAND_TEST_OUTPUT,
        "land-mobile-comparison.png",
      ),
    });
    assert.deepEqual(errors, []);
    assert.deepEqual(requests, []);
    console.log(
      "PASS: 3 languages × 2 buyers, offline, keyboard, invalidation, denied write, missing evidence, playback, pause, replay, steps, reduced motion, print, mobile overflow, no JS errors or HTTP requests",
    );
  } finally {
    await b.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
