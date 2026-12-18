# Full diligence draft validation

Current delivery contains 13 fixed reviewed scene documents, 14 topic links and 55 original source hashes. English is default. Verification used macOS Google Chrome 159 headless with Python Playwright, `offline=True` and direct `file:` navigation to the actual exported `index.html`. No server, real UAT or enterprise data was used.

## Reproducible commands

From the repository root:

```sh
/usr/bin/python3 item-ai-investor-v7/full/test_sources.py
/usr/bin/python3 item-ai-investor-v7/full/test_keyboard.py
/usr/bin/python3 item-ai-investor-v7/full/test_navigation.py
/usr/bin/python3 item-ai-investor-v7/full/test_layout.py
/usr/bin/python3 item-ai-investor-v7/full/test_browser.py
git diff --check origin/main
```

All commands passed. Browser checks ran serially. All reported HTTP/HTTPS request and script-error collections were empty. `test_sources.py` rebuilds the export and verifies byte-identical output, all 55 original SHA256 values, and nested 14 prerequisites against the exact 06, 10 and 12 Git objects. The component payload remains original; the host appends a marked layout stylesheet to each parsed frame document.

## Narrow layout: two repair rounds

The pre-change build reproduced scene 02 English overflow of 17px at 375px and 2px at 390px, and scene 11 English overflow of 9px at 375px. Expanded baseline coverage (10 scenes, three languages, five widths) found nine failing combinations: those three plus five English and one Japanese combination at 320px. The host itself did not overflow. Host margins/borders reduced a 375px viewport to a 331px embedded viewport; native controls kept their intrinsic widths, and long text imposed grid minimum widths.

Round 1 constrained native controls to their containers and allowed text wrapping in the host embed adapter. The 12-scene/180-combination sweep left one failure: scene 01 English at 320px, 10px overflow. Its source omits a closing head tag, so text insertion at that tag had not applied the adapter.

Round 2 applies the stylesheet to the parsed DOM, supporting optional head/body tags in the fixed sources. No overflow hiding, clipping, scaling or content removal was added. Final `test_layout.py`: 195/195 combinations passed, covering all 13 mounted scenes, English/Chinese/Japanese and widths 320, 375, 390, 1440, 1920. Both host and embedded document `scrollWidth` fit their viewports. Actual screenshots of 02/11 at 375px and 01 at 320px were visually inspected: controls stay in their panels and text remains readable, with long labels wrapping. Existing scrollable tables retain their original accessible horizontal scrolling.

Narrow-layout repair budget used: two rounds. Prior host focus repairs remain cumulative two rounds; no reset. Scene 09 was included after its fixed version independently passed review. Its original language selector is forwarded by the host and verified through translated headings, not just document language attributes.

## Navigation, keyboard and business behavior

`test_navigation.py` passed the bare cover and unknown hash at scrollY 0 with BODY focus, overview routing, all 14 topic deep links in three languages, hash changes, keyboard return/re-entry and language changes retaining the reader position. Cached frames retain each case's state. The reader keeps focus after topic routing. The short team disclosure is bounded by document end.

`test_keyboard.py` uses Tab to reach controls and Enter to activate them, without script focus, click or select APIs. It changes all host languages, enters 14, types debt 73 with keyboard input, observes enterprise value 3,223,000,000, retains debt through English/Chinese/Japanese changes, advances a step and returns to overview with its expected focus/hash.

`test_browser.py` passed 13 components in three languages and the existing complete paths:

- Overview -> 07 -> caller/receipt -> four payment steps -> simulated approval/freeze/receipt -> four release steps -> verified -> overview. Language/topic changes retain state; withdrawing upstream payment evidence clears the dependent release result.
- Overview -> 12 -> 10x return -> dilution -> USD 7.31bn target -> another topic -> same case with inputs retained. Replay, Enter/Space stepping, pause and leaving a playing topic preserve the expected step.

Additional checks verify 14's exact equity result matches its retained returns model and its delivery count matches its retained scale model; keyboard/input changes recompute outputs. Debt 73 yields enterprise value 3,223,000,000, retained across languages and topic navigation. A zero price withholds site requirements. The restored 13 distinguishes the reviewed report excerpt from the independent recovery simulation; changing receipt conditions invalidates the prior proposal. No raw receipt was bundled.

Reduced motion disables automatic playback for 01, 03, 07, 10, 12, 13 and 14 in the executed assertions; 08 retains its reviewed single manual advance. Manual steps remain usable. Pause/replay and host-driven pause on topic/language changes were exercised. The suite checks all 13 components at 375/1920px in addition to the dedicated five-width sweep.

## Printing and visual inspection

Actual Chrome print-to-PDF generated three evidence indexes (10 pages each), scene 10 in three languages (2 pages each), scene 14 in three languages (3 pages each), and the Japanese scene 12 current-case snapshot (3 pages): 48 pages total. All pages were rendered into a contact sheet with PyMuPDF; page layout was surveyed. The Chinese scene 14 results page and Japanese scene 10 first page were also inspected at full page size for CJK glyphs, values and legibility. No visible clipping or overlap was observed in those inspections. This is not a claim of detailed human acceptance of every page or a physical printer run.

The host's current-case print action was invoked with the browser dialog intercepted; it dispatches to the selected frame. Static case PDFs use the live translated DOM, with scripts removed. The index deliberately excludes scrolling iframes and prints the evidence record and provenance ledger instead. Index and case prints remain separate outputs.

## Fixed integration and disclosure limits

- 09: d9d47a56eb8b686f1200de1cb7f1d71775bd122d.
- 10: 36b7d2c094cbeca4f8a4e4dcc6b6846564881436.
- 14: b8c748764c6e24b99f5ca30a37f0e62a58fb03dd, retaining reviewed 06/12 dependencies; its round implementation is byte-identical to fixed 10.
- 13 unchanged: f27ddb0835fb9b964e1593cafaaeaa9389e245c0.

No upstream/shared scene source, V6, brief entry or other business path was edited. Only approved anonymous simulations, the reviewed public-safe recovery excerpt and V6 cover wording/translations are included. Original customer/financial/team/production material, private indexes, raw receipts and attachments remain omitted. Financing and investment returns are conditional proposals/calculations. No observed revenue or autonomous production recovery is established.

This remains a partial, unaccepted draft. Full cover artwork, original dated production evidence, disclosure approvals, team/financial materials, video, first-reader timing and full cross-edition reconciliation remain outstanding. The new assembled head needs independent review. Headless select APIs used for numeric scenario setup do not establish native popup keyboard selection; the separate real Tab/input test does not close that limitation. Screen readers, other browser engines and physical printers were not tested. GitHub currently reports no CI checks; that is not CI passing. Local tests and prerequisite review do not substitute for owner acceptance.
