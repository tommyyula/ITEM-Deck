# Recovery evidence scene

Open `index.html` directly in Chrome with networking disabled. English is the default; language controls switch to Chinese or Japanese. All assets are local. No build, server, account or device connection is needed.

## Reuse

Load `scene.css` and `scene.js`, then call `RecoveryScene.mount(element, { lang: 'en' })`. Supported languages: `en`, `zh`, `ja`. Keep one mounted recovery scene per document (section IDs are fixed). The returned handle exposes `destroy()` to remove content, listeners and playback timers before navigation. The host owns its document title; the mounted root sets its own language. CSS is scoped to `.recovery`.

Both presentation editions must consume this module; do not copy its translated content or infer live product behavior from its replay. The module has no external dependencies, storage or network requests. Device and business state selections are fictional inputs to a proposed response, never commands. Changing either selection clears the current proposal. Language switching retains current inputs and replay position. Playback begins only on explicit request, stops at readback, and pauses when the document is hidden. Reduced motion disables automatic playback while retaining manual steps.

## Evidence limits

The public content uses only the approved anonymized task summary of production report 02 and a historical WMS issue. Original reports and receipts are not bundled or independently audited here. The first incident ends at vehicle-in-position and receiving-task-started readback. The approximately 46-hour dwell in the separate incident is historical; automatic repair remains unverified. Downstream impacts and every proposed response are illustrative. New AI OS remains in UAT. No claim of deployment, order completion or 46 hours saved is supported.

## Reproduce verification

With Node.js, Playwright and Google Chrome installed:

```sh
node v7/scenes/13-recovery/recovery.test.cjs
node v7/scenes/13-recovery/focus.test.cjs
git diff --check
```

If Playwright is installed outside the repository, set `NODE_PATH` to its containing `node_modules` directory. Set `ARTIFACT_DIR` to an existing local directory to save a desktop screenshot and three print PDFs. These are verification artifacts and are not required to run the scene.

The test launches headless Google Chrome, opens the `file://` preview in an offline context and drives actual controls. It checks all 18 language/device/business combinations, the readback boundary, invalidation, pause, replay, keyboard navigation, reduced motion, 390-pixel layout, print styles, mounting and teardown. It fails on browser errors or attempted HTTP requests.

Manual walkthrough: advance the dock story twice and stop at readback. Scroll to the separate tote incident; evaluate unknown, executed and not-executed results with each business readback option. Change a condition to clear the result. Repeat in all three languages. Use Tab, Enter and Space for controls, enable reduced motion, then print; the print view includes all risk branches and the evidence limits regardless of the selected replay step.

## Local validation record · 2026-12-16

- Offline Chrome automated interaction run passed all checks above. No remote requests or browser errors.
- Reviewed desktop screenshot and Chrome-generated English, Chinese and Japanese print output, rendered with macOS PDFKit. No source screenshots or original records are included.
- Initial reduced-motion assertion ran before the media event; fixed the test to wait for the rendered disabled state. Mobile test then exposed a native select minimum-width overflow; constrained its width and added a full text summary of selected conditions. Both checks pass after correction.
- `node --check scene.js` and `git diff --check` pass. Independent review and source-document audit remain separate acceptance work.

- Focus regression: real Tab, Enter and Shift+Tab retain all three language controls, both conditions and every action across automatic advance. Play and Next move to Replay when disabled at the endpoint. Dynamic reduced motion retains available controls and moves disabled Play to Replay; restoring motion does not restart playback. The focused control identity is captured centrally before every render, including visibility and motion changes.
