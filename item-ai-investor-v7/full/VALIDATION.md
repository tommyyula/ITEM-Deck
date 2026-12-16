# Offline validation · 2026-12-16

Delivery: partial full-edition entry. Tests ran against the generated single file in headless Google Chrome on macOS, Python Playwright, browser context `offline=True`, direct `file:` navigation. No local server, UAT connection or enterprise data was used.

Result: PASS. Nine embedded scenes rendered and changed English → Chinese → Japanese → English through their original controls. Browser errors: zero. HTTP/HTTPS requests: zero. Host and selected scene had no horizontal document overflow at widths 375 and 1920 in all three languages.

Commands:

```sh
python3 item-ai-investor-v7/full/build.py
/usr/bin/python3 item-ai-investor-v7/full/test_browser.py
git diff --check
```

Path A: overview → 07 → verify fictional caller and supplemental receipt → four payment steps → grant simulated approval, clear freeze and select valid receipt → four release steps → verified. Switching host language to Chinese and Japanese retained the verified case. Returning through overview and another topic retained it. Going back in upstream payment immediately cleared the release success and returned null evidence.

Path B: overview → 12 → change 5× to 10× → enable two later equity rounds → USD 7.31bn required equity value. Chinese output showed 73.13 hundred-million USD. Returning via overview and 03 retained both inputs. Replay and Enter/Space stepping worked. Pausing held the step for more than its 2.5-second timer interval; leaving a playing case also held the old step.

Reduced motion: 01, 03, 07 and 12 disabled automatic playback; 08's play action advanced once and remained stable beyond its 2.4-second timer interval. Manual steps remained usable. Real keyboard activation covered host language selection, return to overview and scene next/replay. Native popup selection for numeric fields was not established by headless macOS Home/End or ArrowDown; numeric assertions use the select API, without claiming full native popup validation.

Printing: actual Chrome print-to-PDF produced English, Chinese and Japanese static evidence indexes (eight pages each), plus a Japanese current-case DOM snapshot (three pages). The host case-print action invoked the selected frame's print command. PDF pages were rendered with PyMuPDF; the CJK cover/index text and Japanese current-case numbers were visually checked. Index and case prints are separate outputs with that distinction stated in the UI. No claim of a manual physical printer run is made.

Corrections: one implementation round restored host keyboard focus after an embedded scene's language handler took it. No upstream source was edited. Two headless native-select key variants did not establish popup selection, so that unsupported verification claim was removed. The reduced-motion assertion for 08 was corrected to check its reviewed single-step behavior. The print visibility assertion was corrected to account for the parent iframe intentionally hidden in the index printout.

Disclosure review: the serialized payload contains only the nine fixed reviewed scene documents (36 hashed source files), V6's cover text/translations, and new public-safe navigation/caveats. No original V6 financial dataset, customer ledger, internal document, private URL, screenshot or attachment was copied. External public research anchors in reviewed scene 03 remain links; no resource is fetched automatically. Financing is a proposal; scenarios and returns remain conditional. Pending-review 09/13/14 interactions are absent.

Limitations: this validates the assembled offline draft, not all original acceptance criteria. Full cover artwork, native select-popup keyboard validation, production evidence, withheld team/financial materials, video, complete exit-operating-requirement integration, cross-edition reconciliation and independent review remain outstanding. No CI result or owner acceptance is implied by local passing tests.
