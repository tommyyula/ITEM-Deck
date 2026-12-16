# Yard scene 01

Open `index.html` directly in a browser. No server, build, network or production access is needed. English is the default; Chinese and Japanese are available from the language control.

The first event reconstructs the qualitative finding in field report 05 using synthetic identities. Driver D-DEMO, tractor T-DEMO, container C-DEMO and receiving task R-DEMO remain distinct. Container gate-out requires a matching YMS receipt; it never substitutes for WMS receiving completion. Dashboard-wide totals are deliberately omitted: one illustrative vehicle cannot explain aggregate changes. Proposal, version-locked publication and independent audit are a simulated trace of the report-described mechanism, not actual execution evidence.

The second event independently illustrates V6 pickup rules using T-PICK / B-PICK. A valid appointment does not override a shipment hold. Authorization permits opening; a matching passage receipt is needed to confirm passage. Changes invalidate earlier decisions and receipts. These examples are not one transaction. All displayed identifiers and receipt choices are synthetic; the new AI OS remains in UAT.

## Reuse contract

Both V7 presentations should load `scene.css` and the classic script `scene.js`, then call `YardScene.mount(container, {lang: 'en'})`. Supported language values are `en`, `zh`, `ja`. `YardScene.copy` is the single content source. Each mount owns its own two independent event states, listeners and timer. Call the returned `destroy()` before removing a scene. CSS is intended for a standalone document or iframe; use the independent index in an iframe to isolate presentation styles. Keep source, scope, simulation and UAT labels in both versions. There are no external dependencies or live APIs.

## Browser regression

Requires Python with Playwright and its Chromium browser installed:

```sh
python3 v7/scenes/01-yard/test_scene.py
git diff --check
```

The regression opens a file URL in an offline Chromium context and exercises real controls: split identity, missing/matching container evidence, revision invalidation, pickup appointment/hold/authorization/passage, independence of the two events, EN/ZH/JA, keyboard Enter, pause, replay, reduced motion, mobile overflow and print output. It emits two synthetic comparison screenshots and a printable PDF beside the test; generated files are ignored by Git.

In each language, the keyboard regression resets the scene, tabs to Play, starts with Enter, waits for the automatic second frame, and presses Enter without refocusing. Focus must remain on Pause after the timer update, and the second frame must remain selected beyond the next scheduled tick after pausing.

Manual route: tractor gate-out → inspect container and receiving → container also leaves → add matching YMS receipt → change appointment → clear hold without authorization → authorize without passage receipt → add passage receipt → change a condition → replay. Use Tab / Space / Enter to operate native controls. Enable reduced motion to suppress motion and use Next step. Print preserves current states and evidence labels. Printing captures current conditions, not a record of production verification.

Validated locally with offline Playwright Chromium: behavior checks passed, no page errors, 390 px viewport had no horizontal overflow, and the two-page English print output was visually inspected. Three-language content and keyboard operation passed browser checks. Independent review and real deployment remain pending. No claim is made about actual production writes or updated AI OS deployment.
