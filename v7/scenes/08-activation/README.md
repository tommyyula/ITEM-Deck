# ARR activation scene

Open `index.html` directly in a browser, including offline. No build, server, network, font download or production connection is required. English and the brief view are the defaults. Language buttons and the diligence button reveal the other views.

## Reuse contract

Keep `index.html`, `style.css`, `model.js` and `scene.js` together. Embed the standalone document in an iframe with a descriptive title, or link to it. Optional query parameters: `?lang=zh&view=detail`; supported languages are `en`, `zh`, `ja`, and views are `brief`, `detail`. The host owns iframe sizing. The brief and diligence views share the same assumptions and calculation; diligence adds metric boundaries and milestone checks. This scene does not modify either shared presentation entry.

`model.js` exposes frozen `globalThis.Activation` in the browser and CommonJS exports in Node. `calculate(number)` takes USD millions and returns activation, pending pool, year-end ARR, remaining pending, nonnegative target gap, conversion percent and required activation. Nonfinite values, nonnumbers and values outside 0–17 return `null`. No customer data or persisted inputs. Invalid form input immediately invalidates displayed results and pauses playback. Any amount change resets the walkthrough to step one. Reset restores 15, while keeping the chosen language and view.

All model inputs live in `model.js`; localized explanations live in `scene.js`. If assumptions change, update explanations and regression expectations together. The current scenario assumes no churn, overlap or other additions; it does not allocate activation between the two pending buckets. Print always includes the diligence definitions, current result, assumptions and source scope. Reduced motion keeps playback manual, one step per activation; the scene starts paused in all modes.

## Fixed public source scope

Business terminology follows V6 at `9074598`; financial inputs follow VC Pitch at `74062d9`, `vc-stage` and its ARR definition. Only rounded public illustrative values are included. June 2027 live software ARR of $15M is a target; $7M in implementation and $10M signed awaiting deployment are assumptions. Reconciliation of contracts, invoices, collections and activation evidence is pending. No performance claim or customer-level source material is included.

## Validation

Install Playwright in a local tooling directory and use installed Google Chrome:

```sh
npm install --prefix .local-checks --no-audit --no-fund --package-lock=false playwright
NODE_PATH="$PWD/.local-checks/node_modules" node v7/scenes/08-activation/browser.test.cjs
git diff --check
```

Set `ACTIVATION_ARTIFACTS` to a local directory for desktop/mobile screenshots and three print PDFs. The browser test uses `file://` with browser networking offline and fails on HTTP requests or page errors. It drives real form controls, both views, three languages, keyboard input, playback timers, pause, replay, manual steps, reduced motion, print CSS, mobile width and integration query parameters.

Expected amounts, USD millions:

| Activation | Year-end | Still pending | Target gap | Conversion |
| ---------- | -------- | ------------- | ---------- | ---------- |
| 0          | 15       | 17            | 15         | 0.0%       |
| 12         | 27       | 5             | 3          | 70.6%      |
| 15         | 30       | 2             | 0          | 88.2%      |
| 17         | 32       | 0             | 0          | 100.0%     |

Manual reproduction: disconnect networking, open `index.html`, enter each amount, select each language and view, and restore defaults. Enter -1, 18 and an empty value to verify invalidation. Tab through the language buttons, view controls, number and range inputs and walkthrough buttons; activate buttons with Enter/Space. Enable the operating system's reduced motion preference and verify Play advances once without a timer. Print from either view and verify definitions, assumptions and the current result remain readable. Browser verification does not substitute for independent review or owner acceptance.
