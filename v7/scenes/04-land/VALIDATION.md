# Local verification — 2026-12-16

Baseline: remote `main` at `9074598`. Scope: only `v7/scenes/04-land/`. No production integration or customer data.

Executed with Node and Playwright using locally installed Google Chrome, headless, offline browser context, direct `file://` navigation. The test listens for HTTP requests and JavaScript errors and asserts both lists are empty.

```sh
PLAYWRIGHT_MODULE=/path/to/playwright \
LAND_TEST_OUTPUT=/private/artifact-directory \
node v7/scenes/04-land/test.cjs
git diff --check
```

Passed browser checks:

- English default, Chinese and Japanese; both buyer buttons activated through keyboard Enter in each language.
- Both paths expose budget owner, acceptance reviewer, data boundary, first payment, acceptance, annual-contract and expansion gates.
- Denied write permission permits all four read-only narrative steps; requesting permission grants no authority. Changing permission or evidence clears the previous result.
- Missing evidence keeps the hold and requests human review; replay restarts at step one, Next stops at step four.
- Timed playback advances after four seconds; Pause remains stable across the next interval.
- Emulated reduced motion disables automatic playback, keeps Replay and Next available, and does not advance on a timer.
- Print media hides controls and exposes the second full path and both exception outcomes. Exported PDFs: English 4 pages, Chinese 3, Japanese 3. Rendered samples visually checked for readable text and table layout.
- Desktop at 1280 by 900 and mobile at 390 by 844; no page-level horizontal overflow. The comparison table uses its own horizontal scroll on mobile. Desktop and viewport mobile captures inspected.

Test-harness correction: the first run asserted reduced-motion state before Chrome delivered its media-change event. The harness now waits for the resulting disabled control. No application fix was needed. Full rerun passed. Full-height mobile capture was replaced with viewport captures to avoid a Chrome capture artifact on the long page.

Limits: this is an illustrative evaluation design, not a measured pilot, vendor benchmark or confirmation of customer purchasing roles. Commercial thresholds, price and responsibilities require agreement. Translation received implementation checks, not an independent native-language review. Local browser tests do not substitute for independent review of the latest SHA; repository CI availability is reported on the PR.
