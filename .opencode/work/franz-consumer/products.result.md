# Consumer product slice result

Branch: lane/consumer-products. Base and verified HEAD before edits: 88fe1553049bb051605b26909b12781068cf96d5.

## Outcome
Rewrote the three product pages as premium consumer pages. Each ingredient panel now has a short benefit-led headline and one plain sentence with direct science links. Store claims and ingredient-identity caveats moved into optional `<details>`, and the dense programme research, measured values, dates, milestones, pending-result language and repeated disclaimers are gone from visible copy. Added the exact required concept notice immediately after `</header>` on each page. Official product photography, branding, navigation and noindex metadata retained. No clinical or finished-product efficacy claim, no antibacterial claim, and no statement that current products contain SP2TX synthetic melittin. Mobile CSS was left as-is: it is already vanilla and `prod-` namespaced, and `.concept-notice` is styled by the parent in styles.css.

Product-copy visible-word reduction (details collapsed, measured against base 88fe155):
- toner: 188 -> 56 (70.2%)
- patch: 198 -> 55 (72.2%)
- ampoule: 158 -> 47 (70.3%)

Redundant generated-image feature sections were removed from each page; they duplicated the ingredient-panel science links and were the main remaining visible text. This is within the reduction goal and does not touch official photography.

## Files
- products/meli-cica-trouble-control-toner-150ml.html
- products/early-spot-patch.html
- products/meli-care-scalp-clear-ampoule-15ml.html
- assets/css/franz-products.css (unchanged, owned)
- .opencode/work/franz-consumer/products.result.md (this file)

## Verification (executed, foreground)
- `git diff --check`: PASS, no whitespace errors.
- Local reference/anchor check (Python): all `../science.html#...` anchors exist in science.html (skin-problem, signalling, molecule, evidence, research, faq, sources); all relative local file links exist.
- Tag balance check (Python HTMLParser, void elements accounted for): PASS on all three pages, no stray or mismatched tags.
- Extra checks: exact concept-notice markup present after `</header>` on all three pages; banned-string scan for measured values, antibacterial, pending-result and milestone language PASS; required per-page science links present.
- No full-suite run delegated or requested for this lane.

## Commit
Checkpoint SHA: 57703ea7f4688de863ea68e152eb2dc8b1e91823 (commit "Rewrite product pages as premium consumer pages").

## Blocker / next action
None. CSS styling for `.concept-notice` is parent-owned in styles.css and is outside this lane.
