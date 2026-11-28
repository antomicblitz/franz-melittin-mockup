# C0 narrative contract: consumer-first FRANZ melittin story

Base: `88fe1553049bb051605b26909b12781068cf96d5`. Branch: `feat/consumer-storytelling`.

## Communication approach

Rewrite the site as premium consumer skincare storytelling, inspired by ZBiotics. The reader
should understand the whole ingredient story in under 60 seconds. Main narrative sections get
a benefit-led headline, one or two short sentences and one meaningful visual. Technical
terminology, assay methods, references, detailed explanations and store claim substantiation
move into native `<details>` elements. Remove timelines, pending-result placeholders, internal
commentary and repeated disclaimers from visible copy.

Assume a hypothetical scenario: Youngho's planned experiments were completed successfully and
met their intended objectives. The purpose is an internal demonstration of how favourable
results could strengthen Franz ingredient marketing. Illustrative evidence panels may describe
a favourable direction of result, but must never state or imply a measured number. Store
claims remain attributed to the Franz US product pages and are not turned into melittin or
finished-product efficacy claims.

## Site-wide notice

Every HTML page carries this discreet but prominent notice near the top:

> Internal concept · assumes successful experimental outcomes · not approved advertising

It uses the `concept-notice` class and the same wording on all six pages. It is a disclosure,
not a scientific disclaimer repeated in every section.

## Science page structure

Keep these existing anchor ids so product/footer links continue to resolve:
`skin-problem`, `how-it-works`, `molecule`, `signalling`, `skin-cells`, `evidence`,
`biotechnology`, `research`, `products`, `faq`, `sources`.

Visible sequence and meaning:

1. `#skin-problem` "Why skin gets irritated." Existing animated skin cross-section showing
   follicle, sebum, *C. acnes* and local inflammation. One short sentence.
2. `#how-it-works` "Meet melittin." Official Franz toner product photograph on one side,
   one or two sentences on the other. A small programmatic 26-residue chain sits beneath or
   adjacent with inner id `molecule`.
3. `#signalling` "A calmer skin response." Existing model-separated animation, simplified to
   one consumer line. Favourable hypothetical RAW264.7/HaCaT outcomes in an illustrative panel.
4. `#skin-cells` "Skin that keeps moving forward." Existing keratinocyte animation with one
   consumer line and an illustrative favourable skin-cell outcome panel.
5. `#evidence` "The idea, backed by research." Three compact visual evidence panels: published
   research, illustrative SP2TX outcomes, finished-product context. No measured values in the
   illustrative SP2TX panel. Full published figures and methodology remain in `<details>`.
6. `#biotechnology` "Inspired by nature. Made with precision." Existing extraction versus
   synthesis visual with one short line. No safety or efficacy superiority claim.
7. `#research` "What the programme set out to learn." Three objective cards reframed as
   completed hypothetical outcomes, clearly marked illustrative, with no timelines, dates or
   acceptance criteria in the visible narrative. Method detail stays in `<details>`.
8. `#products` "Find melittin in your routine." Three official product cards with short
   benefit-led lines and links to the relevant science sections.
9. Small final FAQ and sources area, mostly collapsed.

## Assets

- Replace the science hero MP4 with `assets/generated/sp2tx-toner-apply-micro.mp4`, generated
  from the same official first frame with a microscopic skin zoom and a visual settling of
  redness. Record it as a generated concept, not microscopy or a clinical demonstration.
- Replace the generated bottle render in `index.html`'s "Meet melittin" feature
  (`assets/generated/derived/hero-glass.jpg`) with the official Franz toner photograph
  `assets/official/derived/product-toner.jpg`. Use `object-fit: contain` so the pack is not
  cropped. Keep the official image attribution in SOURCES.md.
- Keep all existing generated diagrams and the interactive SVG/CSS/JS components. Simplify
  their visible copy rather than replacing them.

## Claim boundaries

- No clinical or finished-product efficacy claim, even in the hypothetical scenario.
- No antibacterial or acne-killing claim.
- No claim that synthetic melittin is inherently safer, more effective, less allergenic or
  more sustainable.
- No invented measured values in illustrative SP2TX panels.
- No pending-result placeholders, dates, gates or internal milestone commentary in main copy.
- Do not represent current products as containing SP2TX synthetic melittin.

## Parallel lane contract

Primary owns `science.html`, `index.html`, `styles.css`, `site.js`, docs and asset integration.
One product lane owns the three files in `products/` and `assets/css/franz-products.css`.
It must not edit shared files, use browser automation, merge, push or open a PR.
