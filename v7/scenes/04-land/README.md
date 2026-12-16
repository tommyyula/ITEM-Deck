# Scene 04 — First paid pilot

Open `index.html` directly, including offline. No build, server, network, external font or credentials. Default English; Chinese and Japanese are available. Commercial conditions are proposals requiring buyer agreement. No measured prices, win rates or customer outcomes are asserted.

Reuse contract: both editions can embed this directory's `index.html` in a titled iframe, or load `scene.css`, `content.js`, then `scene.js` into a document containing `<main id="land-scene"></main>`. `window.ITEMLandContent` is the single version-1 content source with `en`, `zh`, `ja` strings. No parent DOM, storage or network dependency. Each iframe owns playback state. Buyer and language changes reset the scenario; permission and evidence changes invalidate old results. Controls never grant write rights. No auto-start; Play advances every four seconds, Pause stops it, Replay starts at step one, Next advances once. Reduced motion disables timed playback. Print includes both full paths, comparison and limitations in the selected language.

Source boundaries: V6 terminology at `9074598`; commercial framing from `vc-pitch` at `74062d9`. No source assets or internal specifications copied. Procurement roles and acceptance gates are proposed evaluation design. New AI OS remains UAT; one-time pilot fees are excluded from live ARR.

Verification: run `node v7/scenes/04-land/test.cjs` with `PLAYWRIGHT_MODULE` pointing to an installed Playwright package. Uses installed Google Chrome (`BROWSER_PATH` can override), opens local files offline and exports print PDFs/screenshots to required `LAND_TEST_OUTPUT`. Artifacts are not public scene files. Recorded results are in `VALIDATION.md`.
