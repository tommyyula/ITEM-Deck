# Scene 12 · Exit return sensitivity

Open `index.html` directly in an offline browser. No server, installation, network, external fonts, live UAT or private data is required. English is the default; Chinese and Japanese, full and brief views use the same calculation model. All detailed assumptions return in print. Product terminology follows V6 `9074598`; financing illustrations follow the public VC Pitch `74062d9`.

## Fixed prerequisite and reuse

`upstream-round.js` is a byte-for-byte copy of `v7/scenes/10-round/round.js` from independently reviewed commit `36b7d2c094cbeca4f8a4e4dcc6b6846564881436`. It is vendored here solely to make the standalone file preview reproducible before prerequisite branches land. No prerequisite entry point or unrelated scene is included. Verify the bytes against that commit before updating this dependency. Its exported `calculateRound()` supplies the proposed USD 600m pre-money, USD 30m primary, and exact `30/630` ownership fraction. The displayed 4.76% is never used as a calculation input.

Load `upstream-round.js`, then `returns.js` as classic scripts. Consumers use `ItemReturns`; Node consumers use `require('./returns.js')`. Scene 14 and both presentation editions should consume this shared model, rather than copying rounded display values:

```js
const result = ItemReturns.calculate({ multiple: 5, diluted: true, years: 8 });
// result.equityUSD === 3656250000
// result.equityBillion === '3.66'
// result.equityHundredMillion === '36.56'
// result.ownership: exact numerator/denominator as decimal strings, plus numeric value
// result.grossAnnualized: unrounded numeric rate, approximately 0.222845
```

`calculate()` defaults to 5×, no future dilution, 5 years. Supported multiples are 0.5, 3, 5 and 10; holding periods are 5 or 8 years. `round` may be an output of the prerequisite `calculateRound(preMoney, primary)`; terms are revalidated by that same interface. `rounds` exposes the two illustrative new issues: USD 100m at USD 1.2bn pre-money, then USD 150m at USD 2.1bn pre-money. This investor does not participate. Unsupported scenarios throw `RangeError`.

`equityUSD` is the numeric distributable exit equity target for downstream operating models. Ownership numerator/denominator strings preserve the rational; display strings are calculated directly from BigInt fractions with decimal half-up rounding. This includes the exact USD 7.3125bn result displayed as USD 7.31bn, or 73.13 hundred-million USD, for 10× after dilution. Round only at the final display boundary. Gross proceeds and annualization use numeric values; annualization is an approximation and assumes no interim distributions.

No dilution: 3× / 5× / 10× require USD 1.89bn / 3.15bn / 6.30bn. Two rounds: USD 2.19375bn / 3.65625bn / 7.3125bn, with ownership about 4.10%. A 0.5× return loses half the original principal; complete loss is possible. Holding 5× for 5 rather than 8 years changes gross annualized return from about 38.0% to 22.3%, while the exit threshold stays fixed.

These are pro rata distribution illustrations. Option pools, convertibles, liquidation preferences, debt waterfalls, taxes, fees, other rights and interim distributions are excluded. Future financing valuations are not exits. No likelihood of achieving an exit or promised return is asserted. Headless Neuro-Symbolic AI remains; new AI OS remains UAT.

## Interaction contract

Changing a scenario immediately pauses playback, returns to step one, recomputes all outputs and invalidates previous results in a visible translated notice. The active multiplier, capital structure and holding period remain beside the result, including in print. Reset restores 5× / no future dilution / 5 years in either edition. Language and edition changes preserve the selected financial scenario.

Play advances the four always-readable calculation steps every 2.5 seconds and stops at the last step. Pause stops the timer. Replay returns to step one while paused. Previous/Next and form-external Left/Right arrows allow manual review. Native controls support Tab, Enter and Space. Reduced motion disables playback and cancels an active timer; manual steps remain available. Print pauses playback, hides controls and includes all assumptions, comparison rows and risk disclosures in both editions.

## Verification

Requires Node, Playwright and local Chrome. The preview itself has no dependencies to install.

```sh
NODE_PATH=/path/to/node_modules CHROME_PATH=/path/to/chrome node v7/scenes/12-returns/test.cjs
# Optional: save browser-generated verification files outside the source tree.
RETURNS_ARTIFACTS=/path/to/artifacts NODE_PATH=/path/to/node_modules node v7/scenes/12-returns/test.cjs
git diff --check
```

Executed on macOS with local Google Chrome, resolving Playwright via `NODE_PATH` and saving artifacts with `RETURNS_ARTIFACTS`; the exact local command is recorded in the task delivery.

The browser context is offline and opens the actual `file://` preview. Tests assert all 96 rendered language/edition/multiple/capital/period combinations; precise model targets and decimal rounding; custom prerequisite terms; default reset; language headings; keyboard focus, Enter, Space and arrows; timed play/pause/replay and end stop; scenario invalidation and timer cancellation; live reduced-motion changes; print details and hidden controls; 375px mobile overflow; zero HTTP requests and zero browser errors. Desktop viewport is 1440×1100. Generated EN/ZH/JA A4 print PDFs and the desktop screenshot provide visual evidence.

First test run exposed a test timing race: the reduced-motion media event had not yet reached the page when checked. One test-harness correction waits for the browser event’s visible result; no product defect was inferred. The subsequent complete run passed. No product repair rounds used. Other engines, physical printers and integrated presentation entry points are not verified by this standalone delivery. Proposed financing, future rounds and operating acceptance remain unverified.
