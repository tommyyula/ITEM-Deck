# 07 · Payment to release

Open `index.html` directly in Chrome with networking disabled. English is the default; Chinese and Japanese are available. The preview uses only local files. All entities, conditions, authorizations, requests and receipts are fictional composite simulation. It does not connect to UAT or execute enterprise operations. Headless Neuro-Symbolic AI follows V6 terminology; the new AI OS remains UAT.

## Payment dependency and scope

The source of payment truth is `ITEMReceipt`, not a second fixture. `upstream/receipt.js` and `upstream/receipt.css` are byte-for-byte copies of the reviewed scene 05 files at `2cc1f5db067d4dff0336f32a96049ebf8d3436f2`. They are bundled inside this scene so the preview works independently before scene 05 is merged. Do not edit them here. They add no other scene or branch history. Once a shared host supplies scene 05, omit these bundled scripts and bridge the existing controller's `receipt:result` events instead.

The preview mounts the original scene 05 below the release component. Complete its caller verification and reconciliation to supply payment evidence for SO-DEMO-05 / C-001. Original receipt leaves USD 1,000 open; the scene 05 supplemental receipt produces zero balance. No payment amounts are recalculated here. The release boundary validates that supplied evidence matches the reviewed public demo contract; that check is not real identity verification or authentication.

## Reuse in both variants

```html
<link rel="stylesheet" href="release.css">
<div id="release"></div>
<script src="release.js"></script>
<script>
  const release = ITEMRelease.mount(document.querySelector('#release'), {
    lang: 'en', // en, zh, ja; unknown values fall back to English
    mode: 'brief' // brief or detail
  });
  document.addEventListener('receipt:result', e => release.setPayment(e.detail));
  // If scene 05 was already mounted, seed with its current getResult().
  release.setPayment(paymentScene.getResult());
</script>
```

Use one instance per document, or an iframe per variant. Both modes use the same rules and current evidence. Brief mode retains the main path and all interactive counterexamples. Detail mode adds event/rule/authority/result mapping; print includes this mapping in either mode. Subscribe to `release:result` before mounting: `detail` is null until verified, and on mount, evidence changes, condition changes, replay, back and destroy. A verified result contains `version:1`, `evidence:'composite-simulation'`, orderId, customerId, revision, requestId and `status:'execution-verified'`. `getResult()` returns a fresh object or null. `release:language` reports en/zh/ja for a host to synchronize its payment component. The component owns its root language; the host owns the document language.

`setPayment(evidence)` copies the current evidence and invalidates the previous result. Passing null or invalid evidence blocks release. Wire **every** upstream invalidation; a cached paid result must not survive a scene 05 replay or edit. Unknown evidence is not proof of production integration. Call `destroy()` to stop playback, remove handlers, clear the root and invalidate results. Destroyed controllers ignore later payment updates and cannot accept receipts.

The UI generates local simulated receipts only. `acceptReceipt({requestId,revision,orderId,status:'executed'})` is exposed for receipt-verification tests and simulated host adapters. It succeeds only at the receipt step with matching current request, premise revision and order, while every prerequisite remains satisfied. It is not a production authorization API. Session-scoped random request IDs prevent receipts from another mount matching by accident. A stale/wrong-order receipt or a request acknowledgment never completes the workflow.

A mount keeps one idempotent simulated release request for the demo order. Replay does not increase the request count, while all old displayed decisions and receipts are invalidated. Back from the final frame returns to request-pending with a new premise revision. Changing departure conditions clears approval: rescheduling requires new human approval. Refresh starts a new demonstration session; there is no storage or real execution, so no claim of cross-session transaction deduplication is made.

## Walkthrough

1. Open the local file offline. In scene 05 select verified caller and advance four times with the original receipt: release is blocked by the outstanding balance.
2. In scene 05 select supplemental receipt and advance four times: paid status alone still lacks release authority. Select approval: the order remains frozen. Explicitly clear the freeze.
3. Try goods incomplete and unverified relationship separately: each blocks the next step. Select missed departure, then approval: rescheduling is required. Restore the departure window: old approval has been cleared; grant a fresh simulated approval.
4. With valid premises, advance three times. Request accepted remains pending. Advance with missing receipt: still pending. Repeat with stale and wrong-order receipts: rejected, still pending.
5. Choose valid receipt; advance four times: simulated execution verified. Back, replay, or any premise edit removes the old success. Two replays keep the simulated request count at one. Back in scene 05 invalidates scene 07 immediately.
6. Repeat in English, Chinese and Japanese. Use Tab, select arrows/Home/End, and Enter. Play then pause and verify the frame stays still. Enable reduced motion: autoplay is disabled while manual steps work. Print a final and an incomplete frame: current conditions, payment evidence, current status and rule mapping remain readable.

## Browser regression

Prerequisites: Node.js, Playwright 1.58.2 and Chrome. Install Playwright in a local, untracked test directory or use an existing installation. No packages are needed to run the preview.

```sh
NODE_PATH="$PWD/.local-test/node_modules" \
  ARTIFACT_DIR="$PWD/.local-test/artifacts" \
  node v7/scenes/07-release/release.test.cjs
git diff --check
```

`BROWSER_PATH` overrides the macOS Chrome executable. The browser opens the standalone `file:` URL in an explicitly offline context. Tests operate real selects/buttons and cover all seven release blockers, pending/missing/stale/wrong/valid receipt paths, backward invalidation, two replays per language, one execution request, upstream invalidation, keyboard focus, playback/pause, reduced motion, 320px overflow, print visibility, forged input, destroy and refresh. HTTP requests and page errors fail the run. Optional artifacts are an English full-page screenshot and Japanese A4 PDF. They contain only fictional data.

Public delivery is limited to this directory. Shared entry points, other scenes, production integration and independent review of the final SHA remain outside this ticket.
