# Third-party connection scope

Open `index.html` directly in a browser. The preview is English by default;
English, Chinese and Japanese use the same content model. All assets are local.
No server, build, credentials or enterprise connection is needed.

## Reuse contract

Load `vendors.css` and `vendors.js`, then call:

```js
const scene = VendorsScene.mount(container, { language: 'en', mode: 'brief' });
// mode: 'brief' or 'full'; language: 'en', 'zh' or 'ja'
// Call before removing or replacing the scene:
scene.destroy();
```

Use one instance per document. `mount` owns the container's children and the
`vendors` CSS class. The stylesheet scopes scene rules under that class; its
two body rules provide the standalone background and margin. For an embedded
deck, override those body rules in the host if needed. Do not use the reserved
`vendors-preview` ID in an embedding host: it auto-mounts the standalone view.

`VendorsScene.connections` is the common five-connection scope ledger.
`VendorsScene.content` holds translated shared copy. Treat both as read-only.
Brief and full presentations should mount this same version, rather than
duplicate or reinterpret the claims. Full mode opens the ledger. Print opens
it in either mode and restores the previous state afterward.

Numbers are team-reported scope, not an independent verification. The public
artifact contains no primary guides, screenshots, customer records, financial
values or network endpoints. Call IDs, payment IDs, document IDs, generic
objects and links are synthetic illustrations. A displayed result is always
labelled simulated. Candidate connections have no simulated successful result.
No action API exists.

Changing the connector or environment clears the displayed simulation and
invalidates its result. Replay restarts only in test scope. Production requests
remain blocked. Playback is opt-in and advances every 2.6 seconds. Pause, previous,
next and replay are native buttons. Timed updates preserve the ledger's open or
closed state and keyboard focus. Switching views resets the ledger to that
view's default. Reduced motion disables timed playback and retains manual
stepping; the OS preference is respected on load and on change.

## Browser regression

Requires Node.js and an existing Playwright installation with Chromium. No
package is downloaded by this scene. Supply the package location with Node's
standard module resolution if it is not installed locally:

```sh
NODE_PATH=/path/to/node_modules node v7/scenes/11-vendors/test.cjs
git diff --check
```

Set `VENDORS_BROWSER_CHANNEL=chrome` to use an already installed Google Chrome
instead of Playwright's bundled Chromium.

The test opens the actual file URL in offline Chromium, operates the UI,
checks condition invalidation and production blocking, exercises both traces,
all languages, keyboard continuation with the ledger open and closed during
automatic advancement in both views, pause/replay, reduced motion, responsive
layout, cleanup during active playback, and print. It rejects external requests
and browser errors. Optional `VENDORS_ARTIFACT_DIR` stores a synthetic screenshot and print
PDF outside the scene; those are verification output, not primary evidence.

Manual walkthrough: open the file offline, trace one call, replay and step to
the five synthetic IDs, then inspect its source and limits. Trace one payment,
replay and step to its synthetic document, then inspect finance restrictions.
Change the condition to production, observe blocking, return to test and
confirm the old result stays invalid until replay. Switch all languages, use
Tab / Shift+Tab and Enter / Space, enable reduced motion and print the ledger.
