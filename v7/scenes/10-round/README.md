# Scene 10 · Proposed round

Open `index.html` directly in a browser with networking disabled. No server, build, remote fonts, tracking, live UAT or external resources are used. English is the default. The language and reading-mode selectors expose English, Chinese, Japanese, full and brief views. Both views use the same dictionary and calculations; the brief view hides detailed evidence, which is always restored for printing.

The public financing exhibit at revision `74062d9` supplies the proposed June 2027 terms and allocations. Product terminology follows V6 at `9074598`. Responsibility roles and acceptance gates are proposals, not verified appointments or achieved results. No personal biographies, private evidence, runway claims or customer records are included. New AI OS remains UAT.

## Reuse contract

Load `round.js` as a classic script before a consumer script, or `require('./round.js')` in Node. It exposes `ItemRound` in browsers and CommonJS exports in Node. No DOM or network is needed for the data module.

```js
const r = ItemRound.calculateRound();
// r.preMoney = 600000000; r.primary = 30000000; r.postMoney = 630000000
// r.ownership = { numerator: 30000000, denominator: 630000000,
//                 value: 30000000 / 630000000 }
```

Inputs are positive safe integer USD amounts, including a safe integer total. Invalid inputs throw `RangeError`. The numerator and denominator preserve the exact ownership rational for scene 12. `value` is the unrounded JavaScript quotient. Never use the displayed `4.76%` as a calculation input. Round only at the presentation boundary. The model assumes primary equity only, no option-pool expansion, convertibles, secondary sales or future dilution. It does not model an exit waterfall.

`baseline`, `allocations` (percentages `45, 35, 20`), `copy` (`en`, `zh`, `ja`) and `sourceRevision` are shared read-only consumer inputs. Each localized `cards` entry contains `[name, accountableRole, plannedOutcome, requiredEvidence]` in allocation order. Both editions must consume these inputs rather than copy their financial facts. Pin the delivered commit when integrating; this module has no prerequisites.

Changing terms recomputes ownership and allocation dollars together, pauses the walkthrough, returns to step one and marks previous calculations invalid. It does not validate the scenario or operating evidence. Editing terms marks the displayed results and allocations as the last valid calculation until Apply succeeds. Rejected input retains a translated error and an unapplied-input notice beside the results across language changes and printing. These notices persist until a successful Apply or Restore; Restore resets the baseline. Walkthrough playback advances every 2.5 seconds, stops at the last allocation, and can be paused, reset or stepped. All allocations remain readable throughout. Reduced motion disables automatic playback. Tab, Enter, Space and form-external arrow keys work without a pointer. Print includes all evidence in either reading mode.

## Browser verification

Requires Node and Playwright with a local Chromium/Chrome installation. No package installation is required by the preview itself.

```sh
node test.cjs
# If Playwright or Chrome is installed elsewhere:
NODE_PATH=/path/to/node_modules CHROME_PATH=/path/to/chrome node test.cjs
# Optional screenshots and baseline plus rejected-input print PDFs in all three languages:
ROUND_ARTIFACTS=/path/to/artifacts node test.cjs
git diff --check
```

The test opens the real local file in an offline browser context, drives controls and asserts rendered outcomes: baseline ownership and budgets, shared values across modes, all three languages, keyboard focus and arrow navigation, timed play/pause/replay, unapplied edits, rejected terms across all three languages and print, successful recovery, reset, reduced motion, print evidence visibility, and mobile overflow. It also fails on browser errors or any HTTP request.

Verified with local Google Chrome and Playwright on macOS: all checks passed at 1440 × 1100 and 375 × 812. Desktop screenshot and EN/ZH/JA A4 print outputs were inspected for layout and glyphs. Browser-generated PDFs and screenshots are verification artifacts, not independent source data. Other browser engines and physical printers have not been tested. Operating acceptance and collection evidence remains pending.
