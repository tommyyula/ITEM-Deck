# Business foundation · scene 02

Open `index.html` directly in a browser. No server, network, build or dependency is needed by the scene. English is the default; Chinese and Japanese cover the full reading flow. Use Tab, Space and arrow keys on native controls. Playback is opt-in, can pause or replay, and stops on condition changes. Reduced motion disables automatic playback. Print shows the current filtered snapshot in both editions.

This public candidate deliberately omits actual financial amounts, identities and counts. The optional synthetic fixture uses arbitrary units, never USD. Its periods, records and growth pattern are illustrative; they are not evidence of ITEM performance. Management's fundraising statement is attributed and does not establish the complete financing history. New AI OS capability remains UAT.

## Reuse contract

Load `content.js` as a classic script (works over `file:`). `window.Traction.copy` contains `en`, `zh`, `ja`; `window.Traction.snapshot({example, permit, scope, revision})` returns a new filtered object. No external calls, storage or actual customer data are used.

- `example` defaults to false: actual amounts and counts are null, records empty.
- `example: true` enables only the synthetic fixture. `permit: false` removes account A and all its projects, sites and fees from every period.
- `scope` is `all`, `related`, `independent` (independent AND paying), `deploying`, `pilot`, or `partner`.
- Account, project and unique-site counts are separate. A has three projects but is one account. A partner is not a paying customer. Deployment does not establish payment.
- Both brief and diligence panels use the same snapshot and serialize the same filtered object in `.edition-data`. Consumers must regenerate both panels and serialized output after any condition or permission change; never retain an old snapshot. The reference `scene.js` does this synchronously and increments revision.
- Do not add internal source documents, actual figures or customer records to this fixture. Disclosure and reconciliation must be completed outside the public repository before any future data replacement.

## Verification

`node v7/scenes/02-traction/test.cjs` runs real Chrome offline over `file:` using Playwright. Set `PLAYWRIGHT_MODULE` to an installed Playwright module if it is not in Node's search path. Set `CHROME_PATH` for a non-macOS installation. No package lock or runtime dependency is added to the public scene.

The test covers default omissions, three languages, keyboard operation, period sums, related-party and independent filters, distinct account counting, permission withdrawal in both serialized editions, no stale results, pause/replay/step, reduced motion, mobile overflow and print media. It also scans all public files for restricted numerical patterns. Browser screenshots and PDF inspection are reported in the private task record, not shipped as customer evidence.

Actual source-level reconciliation is pending; arithmetic consistency of the internal rounded specification is not an audit. The private task record separates the version discrepancy from the accounting-basis discrepancy. Independent review must use the latest full commit SHA.
