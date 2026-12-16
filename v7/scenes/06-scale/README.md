# 06 · Second-site economics

Open `index.html` directly in a browser, including with networking disabled. English is default; Chinese and Japanese preserve current inputs. No build, server, remote assets, customer data or real UAT connection is required.

All prices, hours, counts and computed outputs are synthetic USD assumptions authored for this scene. They are not V6 financial forecasts, approved pricing, measured traction or financing claims. V6 `9074598` supplies terminology and the second-team test concept only. No financing figures are introduced. The independent comparison is Team A at site one versus Team B at site two, under the same scope and acceptance gate. The page distinguishes the proposed pilot from evidence still pending verification.

## Shared content and computation

Both long and short presentations should load `content.js` as a classic script and consume `window.ScaleScene` (CommonJS is also supported). Do not duplicate the model or translations. `scene.js` renders the standalone preview; consumers may build their own rendering with the same API.

- `version`: 1.
- `defaults`: frozen synthetic inputs, in USD, hours, whole accounts/sites/slots, and acceptance flags 0 or 1. Counts and annual capacity refer to one common hypothetical year. Supplier capacity excludes buyer hours; buyer resources must still be validated separately.
- `copy.en`, `copy.zh`, `copy.ja`: shared narrative, labels and evidence boundaries.
- `compute(parameters)`: returns a fresh simulation snapshot, or `null` for incomplete/invalid inputs. Call after every change and replace the old result immediately. All input keys are required, finite and in 0–1,000,000; hours per site and labor rates must be positive. Acceptance is 0 or 1; account/site/slot counts must be integers.
- Snapshot: `status`, `currency`, `period`, `demand`, `capacity`, `deliverable`, `arr`, `implementationBillings`, `teams`, `exit`. `teams[0]` is A/first site and `teams[1]` is B/second site; each includes supplier hours/cost, buyer hours/cost, accepted count, cost per accepted site and implementation margin. A null monetary or margin value means unavailable, never zero. Render it as pending.
- `exit`: `annualRecurringPrice` (USD/site/year), `payingUnitsPerAccount` (purchasable sites/account), `unit` (`site`), `capacitySitesPerYear`, `deliverableSitesPerYear`. These are simulated, capacity-limited inputs for exit reverse calculations. Demand across all accounts cannot bypass aggregate capacity.

Supplier cost includes supplier labor, partner fees, testing, inference and support. Buyer labor is separate. Non-recurring implementation billings are not ARR; equipment is buyer-procured and excluded. Software margin and blended margin are deliberately unmodeled. No signed acceptance yields no qualified unit cost. No price, zero capacity or no accepted result withholds precise implementation margin. Higher second-site hours increase cost and cannot increase throughput. A second-site failure gates all scalable deliverable units to zero. First-site failure invalidates its comparison economics independently.

Playback is a four-step explanation, not evidence of real execution. Play advances every 2.5 seconds; Pause freezes it; Replay returns to step one; Next is manual. Editing assumptions immediately pauses playback, resets the explanation and replaces all results. Language changes preserve assumptions. Reduced motion disables automatic playback. Printing includes all inputs, comparison, formulas and exit units regardless of the selected explanation step.

## Verification

```sh
node --test v7/scenes/06-scale/model.test.cjs
node v7/scenes/06-scale/browser.test.cjs
git diff --check
```

The browser test needs an installed Playwright. For a nonstandard installation set `PLAYWRIGHT_MODULE` to its module directory; optionally set `CHROME_PATH` to an installed Chrome executable. Set `EVIDENCE_DIR` to a local output directory to capture desktop/mobile screenshots and an A4 print PDF. Generated evidence is not committed. The test loads a `file:` URL in an offline context and rejects external requests or browser errors.

Verified with Node 26 and local headless Chrome: five model tests passed; offline browser walkthrough passed. The browser test exercises input controls, rather than checking static source strings:

1. Default demand 36, capacity 8, deliverable 8; supplier accepted-site costs 15,000 / 9,000 and implementation margins 25% / 55%.
2. Annual hours 120 gives two sites; zero gives zero sites and pending margin. Second-site hours 240 gives cost 27,000, margin −35%, capacity two.
3. Second-site acceptance zero gives no scalable ARR; zero software price yields pending ARR; a blank required input clears previous outputs.
4. Keyboard activates Next and all language switches; ArrowUp changes counts; Tab moves through labeled fields. Edits persist across English, Chinese and Japanese.
5. Play advances, Pause freezes, Replay resets; editing stops playback. Reduced motion disables Play and retains Next. Mobile has no document overflow; the comparison table can scroll horizontally.
6. A4 print has five readable pages with complete comparison, all assumptions, bounded demand, pricing boundaries and exit inputs. Desktop/mobile screenshots and all five rendered print pages were visually inspected.

Test harness corrections: corrected the expected field count (16) and persisted account counter; waited for the asynchronous reduced-motion change event before asserting. No product repair attempt was needed for those harness failures. No real pilot, pricing, customer acceptance, renewals or independent reviewer acceptance is claimed. CI status and review belong to the delivered PR head, not this local evidence.
