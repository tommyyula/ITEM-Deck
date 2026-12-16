# 05 · Payment reconciliation

Open `index.html` directly in a browser. All content, styles, and scripts are local; no server, network, login, or accounting service is needed. English is the default; Chinese and Japanese are available. All identities, orders, invoice IDs, receipts, and amounts are fictional demonstration fixtures.

The initial caller is unverified. Advance once to see the human handoff. Choose the verified demo identity, matching order, and authorized access, then advance through the evidence. The original $10,000 receipt allocates $6,000 to a $6,000 invoice and $4,000 to a $5,000 invoice, leaving $1,000 open. The paid condition adds a separate simulated $1,000 receipt against the second invoice. Neither condition writes records.

## Reuse contract

Both presentation variants should load `receipt.css` and `receipt.js` and mount this same source, rather than copying fixtures or translations:

```html
<link rel="stylesheet" href="receipt.css">
<main id="payment-scene"></main>
<script src="receipt.js"></script>
<script>
  document.addEventListener('receipt:result', event => {
    // null invalidates any cached result. Non-null is payment evidence only.
    const paymentEvidence = event.detail;
  });
  const paymentScene = ITEMReceipt.mount(document.querySelector('#payment-scene'), { lang: 'en' });
  // paymentScene.getResult(): current result or null
  // paymentScene.destroy(): stop playback and detach this scene
</script>
```

Use one instance per document, or one iframe per variant. Supported language options are `en`, `zh`, and `ja`; unknown values fall back to English. The component sets its own language; the host owns the surrounding document. There are no imports, fetches, external fonts, storage, or global keyboard handlers. Unmount with `destroy()` when leaving a host page.

`getResult()` returns `null` until the final frame. Mounting or destroying an instance emits `receipt:result` with `detail: null`. Destroyed controllers always return `null`; calling their `destroy()` again has no effect on a later mount. Subscribe before mounting to receive the initial invalidation. Changing any condition, replaying, or stepping backward invalidates the previous result and emits `receipt:result` with `detail: null`. Language switching preserves the result and pauses playback. At completion the event contains a fresh object:

```json
{"version":1,"evidence":"composite-simulation","customerId":"C-001","orderId":"SO-DEMO-05","currency":"USD","receiptCents":1000000,"openCents":100000,"paymentStatus":"outstanding","shipmentDecision":null}
```

Amounts are integer cents. `paymentStatus` is `outstanding` or `paid`. A `paid` result is still simulated payment evidence; shipment permission must be decided separately. This UI illustrates identity and permission checks, and does not implement authentication or authorize access to real records. The Headless Neuro-Symbolic AI label follows the V6 terminology; the new AI OS remains UAT.

## Browser regression

Prerequisite: Node.js and Playwright 1.58.2 with Chromium or Chrome installed. With Playwright available in Node's module search path:

```sh
node v7/scenes/05-receipt/receipt.test.cjs
```

Optional environment variables: `BROWSER_PATH` selects a Chrome/Chromium executable; `ARTIFACT_DIR` saves screenshots and an A4 print PDF. `NODE_PATH` may point to an existing Playwright installation. The browser context is explicitly offline and navigates to the standalone `file:` preview. The test checks guard failures, allocations, invalidation, all three languages, two replays per language, refresh, keyboard controls, playback/pause, reduced motion, print visibility, 320 and 360 pixel Chinese table containment in both payment states, mobile overflow, and the reusable controller/event contract including destroy, remount, and old controller access. It fails on page errors or HTTP requests.

Manual walkthrough: open the preview with the network disabled; try each invalid context; confirm the valid context and step to the $1,000 result; switch each language and replay twice; add the supplemental receipt and reverify to $0. Use Tab, native select keys, and Enter for keyboard operation. Enable the browser's reduced-motion emulation and verify manual steps remain available while autoplay is disabled. Print the final frame: the selected conditions, simulated evidence, allocations, payment result, and shipment boundary remain readable. Printing an earlier frame preserves its incomplete status rather than inventing a result.

Only this scene is included. Integration into shared presentation entries and independent review of the final SHA are separate work.
