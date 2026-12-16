# Runtime Catalog · Scene 09

Open `index.html` directly from disk. No server, build, package, font service, storage or network connection is needed. English is the default; Chinese and Japanese are available from the language selector. The purple and white layout follows the V6 vocabulary.

## Walkthrough

1. Start with V1, gross USD 1,200. Expand the two line items: the invoice total stays USD 1,200.
2. Use **Next step**: save V2 with a net-amount definition. Query still uses V1, gross USD 1,200.
3. Advance again: validate the saved draft, simulate publication failure and query. V1 remains live at USD 1,200.
4. Advance again: validate and publish locally, then query. V2 returns net USD 1,000. Expanding the lines leaves that total unchanged.
5. Use **Replay from V1** to reset. Try the separate save, validate, failure, publication and query buttons. Publication is unavailable until a saved draft passes the local identity, relationship, numeric-property and total-basis checks. An edited draft loses its validation. Changing its basis or publishing invalidates the previous result; query again to obtain a current result.
6. **Play** advances every 2.2 seconds; **Pause** stops, and replay resets. This interval is presentation pacing, not system latency. Reduced-motion preferences disable automatic playback and stop an active timer; manual steps remain available.
7. Tab and Shift+Tab navigate native controls; Enter activates buttons and Space toggles line expansion. Language changes and manual stepping preserve focus. After manual validation, focus moves to Simulate publish failure; after successful publication, it moves to Query active version. Tab and Shift+Tab continue through available controls. At the final step, Next remains focusable and announces `aria-disabled`. When automatic playback disables its focused Play button at the endpoint, focus moves to Replay from V1. When a live reduced-motion change disables the focused Play button, focus moves to Next step. Updates leave other enabled focused controls alone.
8. Choose **Brief** to hide the longer evidence sections on screen. Print either reading depth: all five mappings, boundary explanations, historical limits, both line items and the full walkthrough reference are included.

## Reuse contract

Both presentation versions must use the same `ITEM_CATALOG_CONTENT` object from `content.js`. Load `scene.css`, `content.js` and `scene.js`, in that order. Mount into an empty container:

```js
const scene = window.mountCatalogScene(container, {lang: 'en', view: 'detail'});
// Before removing the container:
scene.destroy();
```

`lang`: `en`, `zh`, `ja` (default `en`). `view`: `brief`, `detail` (default `detail`). One instance per document; reserve the `catalog-` IDs. The standalone preview automatically mounts `#catalog-scene`. Styles are scoped to `.catalog-scene` except the standalone body background and print page margins. An iframe provides full isolation from a host stylesheet. `destroy()` removes the timer and reduced-motion listener. There is no persistence; reloading starts at V1.

The fixture contains one synthetic invoice identity and two distinct line identities with a shared invoice relation. Queries aggregate line net amounts and optional tax once, independently of row visibility. V1 is gross and the draft V2 starts net; the basis can be changed before publication. No expanded row repeats an invoice-header total. All amounts are illustrative USD, unrelated to historical results.

## Evidence and boundaries

- V6 terminology source: architecture slide in `item-ai-investor-v6/index.html`, commit `9074598`. Understand, Connect, Think, Act and Deploy retain their original module names. Every correspondence to newer modules is explicitly a design hypothesis. Headless Neuro-Symbolic AI remains the framing; headless APIs remain a roadmap.
- The newer AI OS is UAT, ESB is Stage only, AIP is not open. Structure discovery through business MCP, result retrieval through Query API or OSDK, and separately authorized business actions with reconciled receipts are distinct. None is called by this preview. The local definition receipt is not a production or business-action receipt.
- The historical price-adjustment figures are approved summary claims only: 15,740 rows grouped by identity into 1,741 groups, involving 219 customer records. Their reference-algorithm comparison concerns that validation run. These are not paid accounts or financial-audit findings and are not combined with NetSuite. Raw rows, comparison outputs and production receipts are absent; independent reproduction is unverified.
- Only synthetic identifiers, simulated interactions, approved aggregate figures and source/limit labels are included. No internal specifications, attachments, customer names, raw financial values or business endpoints are bundled.

## Browser verification

Use Python with Playwright 1.58.0 and its installed Chromium build:

```sh
python3 -m venv .multica/catalog-browser
.multica/catalog-browser/bin/pip install playwright==1.58.0
.multica/catalog-browser/bin/playwright install chromium
.multica/catalog-browser/bin/python v7/scenes/09-catalog/test_scene.py
node --check v7/scenes/09-catalog/content.js
node --check v7/scenes/09-catalog/scene.js
git diff --check
```

The browser test opens the `file:` preview with `offline=True`. It tests V1/V1/V2 queries in all three languages, unchanged totals on expansion, manual publication gates, validation/result invalidation, alternate gross V2, keyboard activation and focus (including manual validation and successful publication in all six language/view combinations), pause and final-step stop, keyboard-started automatic endpoints and live reduced-motion focus in all six language/view combinations, continued forward/reverse Tab navigation, initial and changed reduced-motion preferences, 390px layouts, brief/detail print visibility and mount/destroy. HTTP requests and page errors fail the test. Screenshots and three printed PDFs go to ignored `artifacts/`; override with `CATALOG_ARTIFACTS`.

These checks verify this local demonstration, not production UAT, business authorization, historical algorithm accuracy or the newer product's deployment maturity. Independent review of the delivered commit and owner acceptance remain separate.

Local verification result: Playwright 1.58.0 Chromium passed the offline browser checks with zero HTTP requests and zero page errors. English, Chinese and Japanese each printed to four A4 pages; all twelve pages were rendered and visually checked for clipping, readable glyphs and complete sections. JavaScript syntax checks and `git diff --check` passed. The final-step focus loss found in the first run was fixed and the full check passed after that correction.

Manual-focus regression: keyboard Save → Tab → Validate → Enter focuses Simulate publish failure. Enter → Tab → Publish → Enter focuses Query active version; Enter queries V2. Both paths pass offline in English, Chinese and Japanese, in brief and detail views. The added focus assertions first failed on the previous implementation, then passed after the action handler transferred focus when its own control became disabled.

Asynchronous-focus regression: offline Chromium with real 2.2-second timers reproduces BODY focus on the prior commit at all six automatic endpoints and on a live reduced-motion change. Rendering now captures the focused control before updating disabled states and transfers focus only when that control becomes disabled, covering timer, media and manual updates in one place. The regression checks endpoint focus on Replay, reduced-motion focus on Next, keyboard continuation, stopped playback, and preservation of focus on an unrelated enabled control.
