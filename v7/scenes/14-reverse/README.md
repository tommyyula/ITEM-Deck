# Scene 14 · Operating requirements

Open `index.html` directly in an offline browser. No server, build, network, fonts, customer data or UAT connection is required. English is default; Chinese and Japanese preserve inputs. Full and brief modes use the same facts and model. All assumptions return in print. V6 `9074598` supplies terminology; public VC Pitch `74062d9` supplies proposed financing only.

## Fixed prerequisites

These files are byte-for-byte, publicly reviewed prerequisite copies, vendored solely for a standalone preview before prerequisite branches land:

| Local file | Original | Fixed commit |
| --- | --- | --- |
| `upstream-scale.js` | `v7/scenes/06-scale/content.js` | `ae8e791f2c3e336f10e3845de6a9d4ab3acef42a` |
| `returns.js` | `v7/scenes/12-returns/returns.js` | `fc944c04bba6000a747f8bc89943cf95e347f792` |
| `upstream-round.js` | `v7/scenes/12-returns/upstream-round.js` | `fc944c04bba6000a747f8bc89943cf95e347f792` |

Do not copy display values or substitute an unreviewed dependency head. Scene 12 retains the exact ownership fraction and returns the unrounded `equityUSD`. Scene 06 supplies `ScaleScene.compute(...).exit` for annual price, purchasable sites/account, capacity and acceptance/demand-limited deliverable sites. Debt and cash are applied once, downstream of the equity target.

## Reuse contract

Load the three prerequisites, then `reverse.js`, then `content.js` as classic scripts. Both presentation editions should consume `ItemReverse` and `ReverseCopy`, without duplicating the model or translations. Node consumers use `require('./reverse.js')` and `require('./content.js')`.

`ItemReverse.defaults` is a frozen synthetic scenario. `compute()` returns a fresh default snapshot. `compute(parameters)` accepts all default keys; return multiple, dilution and holding period follow the scene 12 contract. Debt and cash are gross balances in **USD millions**. Site prices are **USD/site/year**. Multiples are EV/annual revenue and EV/annual EBIT; operating margin is a percentage. Counts are whole accounts, sites and onboarding slots. Hours and capacity share the scene 06 hypothetical year and acceptance gate. Remaining inputs must be finite and non-negative, at most 1,000,000; margin at most 100%, second-site hours positive. Invalid inputs return `null`; consumers must clear prior outputs.

Output includes `exit`, `enterpriseUSD`, `annualAccountUSD`, `delivery`, `revenue`, `profit` and `requiredProfitUSD`. Each available route exposes `revenueUSD`, `profitUSD`, `sites`, `accounts`, `gap`. A `null` route or value is unavailable, not zero. Unsafe integer site/account counts are withheld. Non-positive EV withholds routes. A zero multiple withholds that route; zero margin withholds the profit-to-revenue conversion while EBIT remains visible. Zero price withholds site/account counts; zero purchasable sites withholds accounts. No divisors are silently replaced.

EV = equity + gross debt − gross cash. Revenue route = EV / revenue multiple. Profit route = EV / EBIT multiple / operating margin. These are **alternative** valuation assumptions, never additive. Sites = ceil(annual revenue / annual site price). Accounts = ceil(sites / purchasable sites/account). Annual procurement assumes every full account buys all its available sites; the final account may buy fewer. No displayed rounding is fed back into calculations.

The annual revenue mapping is an explicit steady-state simulation: all sites pay the full annual software price for a full year, no churn or discounts. Scene 06 year-end ARR is not automatically recognized revenue. Implementation fees and buyer-procured equipment are excluded. Operating margin is synthetic, separate from scene 06 implementation gross margin; no software margin is measured. Market multiples, pricing and procurement require validation.

The gap compares the target installed footprint with **one hypothetical rollout year starting from zero installed sites**. It is not an exit-year growth forecast or a capacity CAGR. `gap = max(0, required sites − deliverable sites)`. Delivery includes reachable demand and second-site acceptance; raw annual capacity is shown separately. Installed base, retention, hiring and future capacity remain unverified.

Changing assumptions immediately pauses playback, resets to step one, recomputes outputs and invalidates old results visibly. Holding period changes gross annualization only; dilution changes operating thresholds. Language and reading-mode changes preserve assumptions. Play advances four always-readable steps every 2.5 seconds and stops at the end. Pause, Replay, Previous and Next are native buttons. Tab/Enter/Space work; Left/Right outside controls navigate steps. Reduced motion cancels and disables automatic playback, retaining manual controls. Print pauses playback and includes all assumptions and disclosures in both modes.

## Verification

```sh
NODE_PATH=/path/to/node_modules REVERSE_ARTIFACTS=/path/to/evidence node v7/scenes/14-reverse/test.cjs
git diff --check
```

Requires Node, Playwright and local Chrome. `CHROME_PATH` can override the default macOS Google Chrome executable. `REVERSE_ARTIFACTS` optionally saves EN/ZH/JA A4 PDFs plus desktop and mobile screenshots outside the source tree. The preview has no runtime dependencies.

The test executes the model, then opens the real `file:` preview in an offline Chrome context. It covers 96 language/edition/return combinations, exact prerequisite targets, debt/cash direction, account/site rounding, dilution versus holding period, zero divisors, invalid inputs clearing results, capacity/demand/acceptance gates, keyboard focus and activation, timed playback/pause/replay/end stop, input invalidation, live reduced motion, print disclosures and 375px overflow in all languages. It rejects HTTP requests and browser errors. The delivered task records the exact local command and visual inspection. Visual inspection found a split value card in Chinese/Japanese print; one print-layout repair added break avoidance and was reverified. No failed product repair rounds remain; no CI, other browser engines, physical printer or integrated deck verification is inferred from local success. Independent review and owner acceptance remain separate.
