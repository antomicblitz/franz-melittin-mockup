# Result: official Franz assets and store copy wired into the mockup

## Outcome

Complete. All six HTML pages now use the staged official derived photography and wordmark instead of the five concept art slots. Store names, sizes and prices are in the cards and product pages. Store figures are attributed as Franz US store product-page claims; `science.html` still has zero efficacy figures and its four "Results pending" markers and the preview bar are unchanged. No commit or stage was made, as instructed.

## Changed paths (material)

- `index.html:1` - official dark wordmark, `hero-brand.jpg`, store brand strip and three official product cards; corrected disclaimers.
- `science.html:1` - official dark wordmark and `delivery-lifestyle.jpg` hero; three official product cards; sources note; research block untouched.
- `collection.html:1` - official cards and prices plus attributed store-claims block with 49.81%, UVA 99.4% and UVB 99.9%.
- `products/meli-cica-trouble-control-toner-150ml.html:1`, `products/early-spot-patch.html:1`, `products/meli-care-scalp-clear-ampoule-15ml.html:1` - official main image and wordmark, exact store names/prices, attributed store claims, corrected pack-photo disclaimers.
- `styles.css:2` - added `.store-claims` panel styling.
- `data/products.json:1-50` - names, sizes, prices, image paths, alt text, store claims and internal caveats aligned with HTML.
- `asset-sources.json:3,35-97` - `derived` array records one official CDN URL per derived file plus the `logo-dark.png` recolour note.
- `SOURCES.md:7-17` - store copy details, unlicensed-internal-use provenance paragraph, and corrected concept-art status.

## Verification (executed in checkout, HEAD `bfde4e0`, branch `main`)

- `node --check site.js` -> PASS (`node --check: PASS`).
- Packet link/reference script -> `broken refs: 0`, `concept svg refs left: []`.
- Extra local check: `python3 -m json.tool` on both JSON files -> PASS.
- `git status --short` -> only the ten owned files modified; untracked packet file untouched; nothing staged or committed.

## Caveats

- The staged `hero-brand.jpg` actually shows a model holding a NAKED Sunshield Peptide Patch pack, not the Early Spot pack described in the packet table. Alt text was written from the photograph, per acceptance criterion 3.
- Patch ingredients (Cica, S-melittin, alloferon) appear only as "earlier Franz US store listings"; the live store JSON fetched during verification does not repeat them, so they were not presented as current verified copy.
- Toner price is shown as "from $7.00" (the 30ml price supplied by the packet); the 150ml price was left out because the packet does not verify it.
