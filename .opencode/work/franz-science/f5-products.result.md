# F5 product integration result

Outcome: complete. The three product pages no longer carry the identical generic
SP2TX research copy in their ingredient panels (or the matching feature-strip
text). Each page now has distinct, product-specific ingredient marketing with
links to the relevant science sections.

Base: `dedd1ee` on `lane/f5-products`. `git rev-parse HEAD` confirmed equal to
`dedd1ee9f96ed452ae7f688e5d799de00bf998bf` before editing.

## Changed files
- `products/meli-cica-trouble-control-toner-150ml.html:1` - panel reframed around
  the existing bee-derived 30 ppm melittin listing, oily/blemish-prone skin and
  daily care. Links to `science.html#skin-problem` and `science.html#signalling`;
  states the SP2TX synthetic-melittin programme is a separate research concept,
  not an ingredient in the current listing.
- `products/early-spot-patch.html:1` - panel reframed around the targeted 0.013 mm
  / 12 mm patch format and the earlier listed Cica / S-melittin / alloferon
  formulation, with an explicit confirm-identity-and-dose caveat. Links to
  `science.html#molecule` and `science.html#evidence`; cell-model findings are not
  presented as patch performance.
- `products/meli-care-scalp-clear-ampoule-15ml.html:1` - panel retains the
  leave-on "Oil Control Root Care" scalp position and states plainly that
  skin-cell research does not establish scalp-specific efficacy or hair growth.
  Links to `science.html#research` and `science.html#sources`.
- `assets/css/franz-products.css:1` - new vanilla CSS, `prod-` namespace only,
  with a per-product accent, responsive sizing at 390 px and a
  `prefers-reduced-motion` guard. Linked from all three `<head>` blocks after
  `styles.css`.

All three pages also had the matching generic `pdp-feature` text aligned to the
same product-specific story; images, branding, navigation, store-claim blocks
and original-product links were left untouched.

## Claim-safety checks
- Finished-product claims stay in the original `.store-claims` blocks with their
  Franz US store attribution; no whole-formulation result was attributed to
  melittin alone, and the panels explicitly say published results are not results
  for the finished product.
- No copy states or implies that a current product contains SP2TX synthetic
  melittin. The toner is described as bee-derived; the patch's S-melittin is
  scoped to "earlier Franz US store listings" pending confirmation; SP2TX is
  described only as a research programme with objectives, not results.

## Verification (all executed)
- `git diff --check` - clean (also run with the new CSS included via `git add -N`).
- Local reference/anchor check (Python) - 42 refs per page resolve on disk; all
  `science.html` fragments found except `#signalling` and `#molecule`, which are
  integration-provided inner ids from the F2 `partials/mechanisms.html` contract
  in `f1-sources.md`. Verdict: ALL CHECKS PASS.
- HTML tag-balance check (Python `html.parser`) - all three pages balanced, no
  unclosed or mismatched tags.
- CSS sanity check - braces balanced (17/17); every selector uses the `prod-`
  namespace or is a `@media` query.

No browser automation used. No full-suite run delegated or performed; the change
is static HTML/CSS on three pages, verified by the scoped checks above.

Blocker: none. Next action is orchestrator integration of the F2 anchors into
`science.html` so `#signalling` and `#molecule` resolve on the published page.
