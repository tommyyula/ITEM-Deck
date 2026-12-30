# Full diligence entry · partial draft

Open `index.html` directly in Chrome, with networking disabled. This one file contains all styles, scripts, translations and thirteen reviewed scene previews; it needs neither the brief edition nor a server. English is the default. All case data is anonymized simulation or the reviewed public-safe excerpt; no enterprise endpoint is contacted.

The entry preserves the V6 cover wording and translations, then introduces the problem, historical-evidence boundary, product, commercialization and proposed financing. It provides independently accessible topics, a selected-topic evidence index, fixed source versions, a text walkthrough summary, and separate index/case printing. The original photographic cover treatment is not reproduced in this partial draft.

## Reuse contract

`build.py` reads only the fixed commits listed in `SOURCES`. Scene files stay unchanged: stylesheet and script references are replaced by inline content; deferred scripts run after the body. The generated payload retains an SHA256 ledger for each original file. No upstream commit history or other scene directory is copied. `sources.json` is the same ledger for tooling. Git objects for those fixed versions must be present to rebuild:

```sh
python3 item-ai-investor-v7/full/build.py
```

The embedded scene document is the reuse boundary. After each frame loads, a marked host stylesheet constrains native controls to their containers and permits long words to wrap. It adds no overflow hiding, scaling or content removal. Applying it to the parsed DOM supports upstream HTML with optional head/body tags; the original payload and source hashes remain unchanged. Each mounted topic keeps one iframe and its original controller, inputs and result state. Returning to a topic does not reload it. The host pauses the previous topic, forwards language through the original controls, and restores keyboard focus to the host language button. Scene 07 retains its reviewed scene 05 payment controller and invalidation events. Scene 14 retains its exact reviewed 06/12 prerequisite bytes; its embedded financing calculation matches fixed scene 10 (`36b7d2c094cbeca4f8a4e4dcc6b6846564881436`). Scene 12 retains its reviewed round calculation; financing terms originate from the public `74062d9` vc-pitch basis. No host-side copies of those calculations are introduced.

Both editions can use the same fixed scene contracts. Actual cross-edition verification is a later acceptance step; this draft does not assert that the brief edition is synchronized.

Initialization keeps a new iframe invisible but reserves its layout until language and detail controls finish. Host-driven language and pause actions retain host focus and scroll. A bare file URL opens on the cover; topic hashes such as `#07` or `#13` open at the topic reader. The overview return updates the hash to `#overview`. Language changes retain the selected case and its reading position, bounded by the end of the document for short placeholders.

## Reading and printing

Choose a topic with a link, read its status, source/scope, environment/date, limitation and next verification, then operate the embedded preview. Return to overview preserves the case. English, Chinese and Japanese controls can be reached with Tab and activated with Enter; original scene controls remain keyboard accessible. Reduced motion follows each reviewed scene's behavior: playback is disabled or, in scene 08, becomes a single manual advance.

Print evidence index produces static topic summaries, the selected evidence record and all embedded source hashes. Print current case sends the selected scene document to the browser's print command and pauses playback. Use the latter for current inputs, results and rule mappings. The host index intentionally does not print scrolling iframes as if they were complete case records.

## Verification

Requires Python Playwright and Chrome. Set `CHROME_PATH` when Chrome is elsewhere. On the delivery machine:

```sh
/usr/bin/python3 item-ai-investor-v7/full/test_sources.py
/usr/bin/python3 item-ai-investor-v7/full/test_layout.py
/usr/bin/python3 item-ai-investor-v7/full/test_keyboard.py
/usr/bin/python3 item-ai-investor-v7/full/test_navigation.py
/usr/bin/python3 item-ai-investor-v7/full/test_browser.py
git diff --check
```

Tests open the actual exported HTML using `file:` with a browser context set offline, check all thirteen scenes in all three languages, follow the complete payment/release and exit-sensitivity paths, verify dependency invalidation and cached case state, use real keyboard Enter/Space/Tab focus, check pause/replay and reduced motion, and inspect 320/375/390/1440/1920-pixel layouts. They print the index in three languages and a static snapshot of the current scene for PDF inspection. Numeric select changes use Playwright's select API; this is not evidence of native select-popup keyboard support. The host case print action is checked with its print dialog intercepted. PDF and screenshot outputs go into ignored `artifacts/`.

## Acceptance gaps

This is a partial draft. Scene 09 now uses independently reviewed fixed version d9d47a56eb8b686f1200de1cb7f1d71775bd122d. Scene 14 uses independently reviewed b8c748764c6e24b99f5ca30a37f0e62a58fb03dd. Both are anonymous simulations; upstream review does not establish assembled-deck acceptance. Scene 13 is pinned to reviewed recovery version f27ddb0835fb9b964e1593cafaaeaa9389e245c0; it separates a reported field write/readback and historical blockage from the independent simulation. Original receipts are withheld; autonomous recovery is not established. Scene 10 is independently mounted, and its exact round calculation is shared by the reviewed 12/14 model chain. Actual team biographies, customer identities, reconciled historical financial figures, original production records, private originals and private indexes are omitted. No video recording is bundled; only a text walkthrough summary is provided. Production, third-party, UAT and reuse claims still need approved dated evidence for their precise scope. Full cover artwork, all original acceptance criteria, cross-edition reconciliation and independent review of this assembled entry remain outstanding. No acceptance, audited outcome, completed financing, production recovery or investment return is asserted.
