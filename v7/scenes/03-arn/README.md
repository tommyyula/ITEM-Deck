# Loading error to order diagnosis

Open `index.html` directly in a browser. It loads local CSS and classic scripts; no server, build, font service, storage, or network is required. English is the default. Select 中文 or 日本語 for the other languages.

## Replay and inspect

1. Use **Next step** or the numbered buttons to follow the customer rule, ARN Import page, related order and available API. The two cards describe different orders and paraphrase their reported paths.
2. Stop at **Proposed handling**. Neither card confirms an order update or a completed closure.
3. Change either simulation checkbox. The previous simulation suggestion becomes invalid. Select **Re-evaluate suggestion** to assess the changed conditions. Historical counts remain attached to the original case observations.
4. Select **Evidence** to read the separate ITEM and research summaries. External links are optional; the summaries remain available offline.
5. Use Tab, Shift+Tab, Space and Enter with the native controls. Language changes and stepping preserve the active control. **Play** advances every 2.5 seconds, **Pause** stops it, and the final step stops automatically. The interval is presentation pacing, not measured case latency.
6. Enable the system or browser reduced-motion preference. Autoplay becomes unavailable; manual steps still work.
7. Print from either reading depth. The print layout includes all six steps and both evidence summaries, including when they are hidden on screen.

## Reuse contract

Load `scene.css`, `content.js`, then `scene.js`. Mount one instance per document:

```js
const scene = window.mountArnScene(container, {lang: 'en', view: 'detail'});
// When removing the scene:
scene.destroy();
```

`lang` accepts `en`, `zh`, or `ja`; `view` accepts `brief` or `detail`. Defaults are `en` and `brief`. Reserve the `arn-` element IDs. The standalone preview mounts automatically into `#arn-scene`. Consumers must use the same `ITEM_ARN_CONTENT` object for both presentation versions. Keep the provenance, limits and simulation labels with the cards. Reuse the complete scene in an iframe if the host has conflicting global styles. All scene styles use `.arn-scene`; the stylesheet also supplies the standalone body background.

`content.js` owns the translations, source URLs and original reported counters. There are no business endpoints, credentials, real identifiers, original transcripts, customer names, internal specifications, or remote images in the preview. Source links open only when selected. Counter labels identify rounds, searches, code executions, queries and seconds; they are not interchangeable metrics.

## Verify in a browser

Use Python with Playwright 1.58.0 and its Chromium build. Install the browser if it is not already present:

```sh
python3 -m venv .multica/browser-env
.multica/browser-env/bin/pip install playwright==1.58.0
.multica/browser-env/bin/playwright install chromium
.multica/browser-env/bin/python v7/scenes/03-arn/test_scene.py
git diff --check
```

The script opens the `file:` preview in a Chromium context with `offline=True`. It exercises all languages, keyboard activation and focus, both invalidation paths, re-evaluation, pause, final-step stop, reduced motion, 390-pixel width and print visibility. It rejects page errors and HTTP requests. Screenshots and three print PDFs are written to ignored `artifacts/`, or to `ARN_ARTIFACTS` when set. Tests use Playwright's matching browser; the page has no runtime package dependency.

Local result: browser checks passed; no HTTP requests or page errors. Chromium print output had 5 English pages, 4 Chinese pages and 4 Japanese pages. All pages contained text. Full-page screenshots and every print page were inspected for readable content and clipping. No production UAT or business-system test was performed.

## Evidence boundaries

The source counters were checked against the public R5 WMS section: 4 rounds, 23 API searches and 69 code executions in the earlier case; 1 round, 3 ontology queries and 76 seconds to a handling path in the later case. These observations concern different orders and do not establish a causal speedup, average latency or overall accuracy. The replay is an anonymized reconstruction, not a transcript viewer. A complete production transcript and successful close receipt are not part of this delivery.

The Frank Coyle talk links at 02:46, 21:18 and 24:19 provide navigation anchors for neural proposals, relationships and validation. Chapter boundaries are approximate. The LINC summary describes natural-language translation to first-order logic with a theorem prover. Research supports the method explanation and supplies no ITEM performance evidence. The newer AI OS remains in UAT. The next business validation requires an independent check of current order identity, policy version, permission, authorized change and result readback.
