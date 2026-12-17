# ITEM investor presentations

Editable HTML, CSS, JavaScript and media for the V7 brief and diligence editions. The source was restored by verifying that it rebuilt both published baseline files byte for byte before making the brief changes.

`index.html` is the 18-page brief entry. `full.html` is the 33-page diligence entry awaiting integration of the new walkthroughs. This change builds the brief by default. It does not rebuild the diligence delivery automatically.

## Build and check

Requires Python 3, Node 22, Google Chrome, ImageMagick and Playwright for the browser tests.

```sh
python3 investor-studio/build.py
python3 investor-studio/build.py --previews --verify
node investor-studio/test.cjs
node investor-studio/walkthrough-test.cjs ./evidence
```

Run from the repository root. The output is `item-ai-investor-brief-v7/index.html`, a standalone file with all scripts, styles, photos and preview sheets embedded. Copy it alone into an empty folder and open it offline. `--out DIRECTORY` builds in a separate directory for reproducibility checks. `--edition full` or `--edition both` is explicit; these rebuild the full edition from shared source, including the receipt improvements, and require fresh full-edition validation.

The regression compares shared original exhibits across editions. It removes only the brief-only walkthrough controls and the added receipt counterexamples from that comparison; new brief behavior has its own browser test. That comparison does not certify the full edition's new integration.

## Source ownership

- `app.js`: order, chapters, language selection and page rendering.
- `content.js`: narrative, source links, sample payment allocation and receipt validation.
- `controls.js`: native exhibit playback, input changes and invalidation of old confirmations.
- `walkthrough-data.js`: page-specific evidence transitions, each with English, Chinese and Japanese copy.
- `walkthrough.js` and `walkthrough.css`: reusable walkthrough rendering, keyboard input and a single playback timer.
- `cover.js`, `assets/`: baseline cover artwork, ITEM wordmark and field photographs.
- `yard.js`, `gates.js`, `recovery.js`, `vendor.js`, `tech.js`: operational cases.
- `commercial.js`, `money.js`: adoption and financial scenarios.
- `scripts/`: ITEM Presentation Studio preview, inline build and verification tools.

## Reusable walkthrough contract, version 1

Load `walkthrough.css`, then load `walkthrough-data.js` and `walkthrough.js` **after** `controls.js`. Each keyed page provides a `kind` triple and a `steps` array. Each step contains three translation triples: short label, record to inspect, and effect on the decision. No translation falls back to an undisclosed operating claim.

```js
WALKTHROUGHS.pageId = {
  kind: ['Illustration', '示例', '例示'],
  steps: [
    [['Record', '记录', '記録'],
     ['Inspect an order.', '检查订单。', '注文を確認します。'],
     ['Missing identity stops the action.', '身份不明就停止。', '識別できなければ停止します。']]
  ]
};
```

The walkthrough opens separately from the original interactive exhibit. Advancing it never mutates transaction inputs, authorizes an action or confirms a receipt. State is keyed by page and survives language changes. Up/down keys advance manually; play, pause and replay use a single timer. Navigation, tab hiding, language changes and reduced-motion changes stop it. Reduced motion uses manual steps. Printing restores the original static exhibits and their conclusions.

`window.WALK.version` is `1`; `WALK.state(pageId)` returns a read-only snapshot of step, open state and playback. `WALK.stop()` stops the scheduler. The rendering calls the existing `t`, `getPage`, `present`, `halt` and `DECK` runtime APIs. Integrators add content for their pages and re-run the complete edition matrix.

## Receipt counterexamples

The sample request is for `ORDER-EXAMPLE-A`. The receipt selector independently tests: request only, matched receipt, expired receipt, and a receipt for `ORDER-EXAMPLE-B`. Caller identity stays matched in the last two cases. Order and validity are checked against explicit sample fields and a displayed simulation clock. Input changes reset the receipt selection to request only. These fixtures do not contact a production system.

English opens by default. The brief and full edition store preferences separately. Arrow keys change pages, O opens the overview, N opens source notes, D changes theme. References require internet; the presentation and its calculations do not. Historical claims, customer acceptance, real first-reader timing and projection require separate evidence.
