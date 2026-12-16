// Run with Playwright installed: node v7/scenes/08-activation/browser.test.cjs
const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const path = require("node:path");
const { pathToFileURL } = require("node:url");
const fs = require("node:fs");
const { calculate } = require("./model.js");
(async () => {
  const artifactDir = process.env.ACTIVATION_ARTIFACTS;
  if (artifactDir) fs.mkdirSync(artifactDir, { recursive: true });
  const browser = await chromium.launch({ channel: "chrome", headless: true });
  try {
    const context = await browser.newContext({
      offline: true,
      viewport: { width: 1440, height: 1100 },
    });
    const page = await context.newPage();
    await page.clock.install();
    const errors = [],
      network = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("request", (r) => {
      if (/^https?:/.test(r.url())) network.push(r.url());
    });
    const url = pathToFileURL(path.join(__dirname, "index.html")).href;
    await page.goto(url);
    assert.equal(await page.locator("html").getAttribute("lang"), "en");
    for (const lang of ["en", "zh", "ja"]) {
      await page.locator(`[data-lang="${lang}"]`).click();
      for (const view of ["brief", "detail"]) {
        await page.locator(`#${view}`).click();
        assert.equal(
          await page.locator("#diligence").isVisible(),
          view === "detail",
        );
        for (const [input, end, remaining, gap] of [
          [0, 15, 17, 15],
          [12, 27, 5, 3],
          [15, 30, 2, 0],
          [17, 32, 0, 0],
        ]) {
          await page.locator("#amount").fill(String(input));
          assert.equal(
            await page.locator("#year-end").textContent(),
            `$${end}M`,
          );
          assert.ok(
            (await page.locator("#remaining").textContent()).endsWith(
              `$${remaining}M`,
            ),
          );
          assert.ok(
            (await page.locator("#gap").textContent()).endsWith(`$${gap}M`),
          );
          if (input === 15)
            assert.match(await page.locator("#result").textContent(), /88.2%/);
          assert.equal(calculate(input).yearEnd, end);
        }
        for (const bad of ["-1", "18", ""]) {
          await page.locator("#amount").fill(bad);
          assert.equal(
            await page.locator("#amount").getAttribute("aria-invalid"),
            "true",
          );
          assert.equal(await page.locator("#year-end").textContent(), "—");
          assert.equal(await page.locator("#remaining").textContent(), "");
          assert.equal(await page.locator("#play").isDisabled(), true);
          assert.ok((await page.locator("#error").textContent()).length);
        }
        await page.locator("#reset").click();
        assert.equal(await page.locator("#amount").inputValue(), "15");
        assert.equal(await page.locator("#year-end").textContent(), "$30M");
      }
      await page.emulateMedia({ media: "print" });
      await page.locator("#brief").evaluate((el) => el.click());
      assert.equal(await page.locator("#diligence").isVisible(), true);
      assert.equal(await page.locator("#year-end").textContent(), "$30M");
      if (artifactDir)
        await page.pdf({
          path: path.join(artifactDir, `print-${lang}.pdf`),
          format: "A4",
          printBackground: true,
        });
      await page.emulateMedia({ media: "screen" });
    }
    // Native keyboard controls, including language, number, range and view selection.
    await page.locator('[data-lang="en"]').focus();
    await page.keyboard.press("Enter");
    assert.equal(await page.locator("html").getAttribute("lang"), "en");
    await page.keyboard.press("Tab");
    await page.keyboard.press("Enter");
    assert.equal(await page.locator("html").getAttribute("lang"), "zh-CN");
    await page.locator("#amount").focus();
    await page.keyboard.press("ArrowDown");
    assert.equal(await page.locator("#year-end").textContent(), "$29M");
    await page.locator("#slider").focus();
    await page.keyboard.press("ArrowLeft");
    assert.equal(await page.locator("#amount").inputValue(), "13.9");
    await page.locator("#detail").focus();
    await page.keyboard.press("Space");
    assert.equal(await page.locator("#diligence").isVisible(), true);
    await page.locator("#reset").click();
    await page.locator('[data-lang="en"]').click();
    await page.locator("#play").click();
    await page.clock.runFor(2500);
    assert.match(await page.locator("#step").textContent(), /Step 2\/4/);
    await page.locator("#pause").click();
    const paused = await page.locator("#step").textContent();
    await page.clock.runFor(2500);
    assert.equal(await page.locator("#step").textContent(), paused);
    await page.locator("#next").click();
    assert.match(await page.locator("#step").textContent(), /Step 3\/4/);
    await page.locator("#replay").click();
    assert.match(
      await page.locator("#step").textContent(),
      /Step 1\/4.*Playing/,
    );
    await page.locator("#amount").fill("12");
    assert.match(
      await page.locator("#step").textContent(),
      /Step 1\/4.*Paused/,
    );
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.locator("#play").click();
    assert.match(
      await page.locator("#step").textContent(),
      /Step 2\/4.*Paused/,
    );
    const reduced = await page.locator("#step").textContent();
    await page.clock.runFor(2500);
    assert.equal(await page.locator("#step").textContent(), reduced);
    await page.locator("#reset").click();
    if (artifactDir)
      await page.screenshot({
        path: path.join(artifactDir, "desktop.png"),
        fullPage: true,
      });
    await page.setViewportSize({ width: 375, height: 900 });
    for (const lang of ["en", "zh", "ja"]) {
      await page.locator(`[data-lang="${lang}"]`).click();
      assert.ok(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      );
    }
    if (artifactDir)
      await page.screenshot({
        path: path.join(artifactDir, "mobile-ja.png"),
        fullPage: true,
      });
    await page.goto(`${url}?lang=ja&view=detail`);
    assert.equal(await page.locator("html").getAttribute("lang"), "ja");
    assert.equal(await page.locator("#diligence").isVisible(), true);
    for (const v of [NaN, Infinity, -Infinity, -1, 17.1, "15", null])
      assert.equal(calculate(v), null);
    assert.deepEqual(errors, []);
    assert.deepEqual(network, []);
    console.log(
      "PASS: offline Chrome; 3 languages × 2 views × 4 amounts; invalid/reset; keyboard; playback/pause/replay/step; reduced motion; print; mobile; integration URL; no network or page errors.",
    );
    await context.close();
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
