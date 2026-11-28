# Rebuild design contract: two Franz product listings

This is the design of record for replacing the report-style demo pages with real,
consumer-facing product listings. Both products share the storefront shell in
`assets/css/franz-listing-base.css`; each product has its own artwork stylesheet.

## Non-negotiable rules

- The AFTER pages must read as a real ecommerce listing professionally updated by
  the Franz marketing team. No headings such as "Revised ingredient language" and
  no explanatory meta-copy anywhere on the listing body.
- Translate and preserve every existing product benefit, ingredient list, how-to
  step, product-information row and existing store evidence. Do not delete or
  weaken an existing claim.
- Do not invent measured experimental results. Do not imply a formulation change.
  Do not say an ingredient-level experiment proves a finished-product benefit.
- Use the strongest defensible ingredient language after successful experiments:
  "High-purity, precisely synthesized melittin", "Melittin with demonstrated
  anti-inflammatory activity", "Skin-cell compatibility demonstrated in vitro",
  and "Supports skin-cell recovery in vitro". Avoid hedges such as "studied for",
  "potential benefits", "research suggests", "promising support", "made with
  intention", and "we follow its character in the lab". Soothing, calming, skin
  comfort and visible-redness reduction are cosmetic appearance language only.
  Every such claim stays ingredient-level and in vitro; no in vitro result is
  transferred to the finished formula. Use "demonstrated anti-inflammatory
  activity in vitro" and "supports skin-cell recovery in laboratory studies".
  Without hedging those affirmative claims, each AFTER listing carries one concise
  evidence note: findings are from ingredient-level laboratory studies; promising
  in vitro results do not necessarily translate into finished-product benefits;
  individual experiences may vary; no FDA evaluation or endorsement is implied.
  The internal-demonstration notice remains explicit at the top of every page.
- The substantive AFTER change is confined to melittin ingredient marketing:
  replace or recreate the melittin graphics and their short copy. The BEFORE pages
  remain the untouched source reference. The AFTER pages may also correct visible
  source-label, source-crop or related-product defects that carry no product claim.
- Discreet superscript markers link to `claim-map.html` anchors: `[R1]` high-purity
  synthesis, `[R2]` skin-cell compatibility and recovery support in vitro, `[R3]`
  demonstrated anti-inflammatory activity, `[R4]` material characterization.
  Markers appear on the AFTER pages only, each resolving to its claim-map anchor,
  with no caveat prose on the listing.
- Exactly one internal-demonstration notice per page, from the shared shell:
  `Internal concept · assumes successful experimental outcomes · not approved advertising`
- The two products stay distinct: mask = premium peach/coral facial care;
  ampoule = clinical mint/deep-green scalp care. No cross-product styling.

## Shared shell (provided by franz-listing-base.css)

```
body.sf-page
  .sf-skip
  .sf-utility > .sf-inner
  header.sf-header > .sf-inner > (brand img | .sf-search | .sf-header-tools)
  nav.sf-nav > ul
  .sf-notice                          <- the one demo notice
  main > .sf-inner > .sf-crumbs
  .sf-inner > .sf-product > (.sf-gallery | .sf-buy)
     .sf-gallery > .sf-stage > img, .sf-thumbs
     .sf-buy > .sf-brand, h1, .sf-rating, .sf-price, .sf-summary,
               .sf-field, .sf-qty, .sf-actions, .sf-reassurance
  nav.sf-tabs > a.sf-tab
  .detail                             <- 860px recreation column
  section.sf-related
footer.sf-footer
```

Brand mark: `../assets/official/derived/logo-dark.png`.
Mask accent: `#c9674f`; mask stage tint: `#fae6dc`.
Scalp accent: `#0f6b54`; scalp stage tint: `#dff1ea`.

## Image assets already staged in assets/official/korean/

| File | Content |
|---|---|
| mask-hero.jpg | model peeling the transparent mask, peach (860x360) |
| mask-jaw.jpg | jaw line with lifting mesh, peach (860x500) |
| mask-brush.jpg | brush applying the mask to cheek (860x438) |
| mask-gold-bubble.jpg | golden ingredient bubble on white (420x550) |
| mask-sphere.jpg | translucent molecule sphere, pink (350x320) |
| mask-liposomes.jpg | two-panel liposome comparison (860x351) |
| mask-clinical-glow.jpg | glow before/after photos |
| mask-clinical-moisture.jpg | moisture before/after photos |
| mask-clinical-flaking.jpg | flaking before/after photos |
| mask-clinical-pores.jpg | pore before/after photos |
| mask-clinical-temp.jpg | thermal before/after photos |
| scalp-product.jpg | bottle on mint and white (860x700) |
| scalp-problems.jpg | three scalp close-ups (860x140) |
| scalp-hairline.jpg | hairline close-up (860x580) |
| scalp-hair-test.jpg | four petri-dish hair counts (860x650) |
| scalp-coffee.jpg | coffee beans in a pale green disc (330x330) |
| scalp-oil.jpg | mint Serum texture with bubbles |
| scalp-dropper.jpg | green dropper bottle on mint (860x950) |
| scalp-hair-shaft.jpg | hair shaft with ingredient bubbles |
| scalp-hand.jpg | dropper applied to the scalp parting |
| scalp-application.jpg | close-up of the applicator at the scalp |

Also available: `../assets/official/peel-off-mask.jpg`, `../assets/official/derived/product-scalp.jpg`.

## MASK: exact copy

Header nav: NEW · BEST · SKINCARE · MASK · HAIR CARE · BRAND · SALE
Utility: `Free shipping on orders over ₩50,000` / `Official FRANZ online retailer`
Crumbs: `Home / Skincare / Mask / Vong-TXN Wrapping Mask`
Gallery main: `../assets/official/peel-off-mask.jpg`; thumbs: mask-brush, mask-hero,
mask-jaw, mask-liposomes.
Buy box:
- brand `FRANZ · BONTOXIN™`
- h1 `Vong-TXN™ Wrapping Mask (60 g)`
- rating `★★★★★ Rated by FRANZ customers · Read reviews`
- price `₩50,000` and `60 g / 2.11 oz`
- summary `A clear peel-off mask that seals in firmness, texture and radiance in a single step.`
- option label `Size` with `60 g`
- reassurance `Official FRANZ online retailer` / `Genuine product certified by FRANZ headquarters` / `Made in Korea`
Tabs: `Product Details` · `Reviews` · `Shipping & Returns`

Detail sections, in order (use section classes named in the mask stylesheet; keep
the source 860px rail and the original section rhythm):

1. Trust strip, light grey:
   `Shop with confidence` / `FRANZ official online retailer`
   `This product is genuine and certified by FRANZ headquarters.`
   `Exchanges, refunds and customer service are not available for purchases outside authorised retailers.`
   `This banner may be used only by authorised FRANZ retailers.`

2. Dark social-proof panel with the official product tube on the left:
   `Sold out at launch. 160,000 units sold*`
   `Chosen by GS, Lotte, Hyundai and CJ home shopping`
   `FRANZ Bontoxin™ Wrapping Mask`
   `*Cumulative sales across GS, Lotte, Hyundai and CJ home shopping, Apr–Aug 2026.`

3. Peach photographic hero using mask-hero.jpg as a full-bleed background:
   `Firmness, texture and glow, sealed in one step.`
   `Vong-TXN™ Wrapping Mask`
   smaller line `Vong-TXN Mask`

4. Three-claim strip over mask-jaw.jpg:
   `FRANZ proprietary Bontoxin™` / `Ultrafine liposomes, 1/1,600 of a pore*` /
   `Nine-area multi-lifting, clinically tested`
   `*Ingredient-process description, unrelated to product efficacy.`

5. Peach question panel with two white speech bubbles:
   `Why are all wrapping masks collagen?`
   `Is the glow the moment you peel really enough?`
   `…`
   `Beyond the glow of that first peel, firmness, texture and pores deserve attention too.`

6. Product hero:
   `Firmness completed with one wrapping layer.`
   small overline `FRANZ — VONG-TXN MASK`
   official product photograph, 60 g / 2.11 oz.

7. Point 1:
   eyebrow `Point 1`
   `One step, a complete skin condition.`
   `FRANZ proprietary Bontoxin™`
   Cards:
   - `Melittin` badge `Soothing` — `Comforts skin tired by external stimuli and helps reinforce the skin's own condition.`
   - `EGF & stem-cell conditioned medium` badge `Vitality` — `Supplies conditioning ingredients for a livelier, firmer complexion.`
   - `ECM` badge `Firmness · Glow` — `Elastin and collagen care for firmer, smoother-looking skin.`
   Under the cards, mask-sphere.jpg with the labels `Melittin`, `EGF`,
   `Stem-cell conditioned medium`, `Collagen`, `Elastin`.
   `*Ingredient characteristics only.`

8. Melittin spotlight, white/pale background, mask-gold-bubble.jpg left:
   overline `Attentive to the skin's own strength`
   `FRANZ proprietary ingredient`
   `Melittin` (highlighted)
   body `A peptide derived from bee venom. It comfortably cares for skin tired by external stimuli and helps reinforce the skin's own condition. The heart of Bontoxin™.`

9. Point 2:
   eyebrow `Point 2`
   `Better ingredients, delivered better.`
   `Ultrafine liposomes, 1,600× smaller than a pore*`
   mask-liposomes.jpg with captions `Regular ingredient` and `1/1,600 Bontoxin™ liposome`
   `*Ingredient-process description, unrelated to product efficacy.`

10. Point 3:
    eyebrow `Point 3`
    `Confirmed after a single use.`
    `Nine-area multi-lifting, from the eyes to the jaw.`
    face photo, with the nine labelled results:
    `Brow +2.67%`, `Outer eye +14.45%`, `Brow tail +5.75%`, `Under eye +1.15%`,
    `Mouth corner +2.55%`, `Cheek +0.75%`, `Eyelid +1.46%`, `Jaw +0.54%`,
    `Jaw tip +0.38%`
    `*Human Skin Clinical Trial Center, 23–27 Mar 2026, 23 participants. Individual results vary.`

11. One-use change panel:
    `The skin change you can feel after one use`
    Five result cards, each with its staged before/after photo pair:
    `Skin glow +111.95%` (`55.32 → 61.93`)
    `Skin moisture +156.95%` (`26.88 → 42.19`)
    `Flaking +154.15%` (`24.29 → 52.97`)
    `Pores +113.60%` (`0.0014 → 0.0016`)
    `Skin temperature −5.35°C` (`35.6 → 29.87`)
    `*Human Skin Clinical Trial Center, 23–27 Mar 2026, 23 participants. Individual results vary.`

12. Closing statement:
    `Less irritation burden. Dead skin cells, gently lifted away.`
    `Peeling takes dull surface cells with it, leaving a smoother texture and a clearer glow.`

13. How to use, pale sage/grey panel with `HOW TO USE` heading and three steps:
    1 `After cleansing, at the final step of your skincare routine, spread evenly over the face, avoiding the eyes and lips.`
    2 `Leave to dry for 30–40 minutes until a transparent film forms, then peel slowly from the edges.`
    3 `Lightly pat the essence left on the skin until absorbed.`

14. Product information table on pale grey:
    `Product` `FRANZ Bontoxin Mask`
    `How to use` — the three steps above, condensed
    `Volume` `60 g / 2.11 oz`
    `Full ingredients` — see full INCI list below
    `Cosmetics distributor` `Biosensor Research Institute Co., Ltd.`
    `Manufacturer` `SLC Co., Ltd.`
    `Shelf life` `As printed on the package`
    `Precautions` — 1 consult a doctor if redness, swelling or itching follows use or sun exposure; 2 do not use on wounded areas; 3 keep out of reach of children and away from direct sunlight; 4 avoid the eye area.
    `Quality guarantee` `Exchange or refund under the consumer damage compensation rules notified by the Fair Trade Commission.`
    `Customer care` `070-5101-1938`
    `Research institute` `Biosensor Research Institute Co., Ltd., Seoul National University Genetic Engineering Research Institute, Building 105, Room 411`
    `Country of manufacture` `MADE IN KOREA`
    `Web` `www.franzskincare.com · www.franzskincareusa.com`

Full mask INCI (paste as one paragraph):
`Water, Algin, Sodium Polystyrene Sulfonate, Simmondsia Chinensis (Jojoba) Seed Oil, Glycerin, Pectin, 1,2-Hexanediol, Niacinamide, Dipropylene Glycol, Hydrogenated Polyisobutene, Polysorbate 80, Macadamia Ternifolia Seed Oil, Oenothera Biennis (Evening Primrose) Oil, Rosa Canina Fruit Oil, Hydrolyzed Collagen, Cellulose Gum, Panthenol, Hydroxyacetophenone, Hydroxyethylcellulose, Hydrogenated Lecithin, Allantoin, Ceramide NP, Butylene Glycol, Human Stem Cell Conditioned Medium (505 ppm), Fragrance, Glycyrrhiza Glabra (Licorice) Root Extract, Zingiber Officinale (Ginger) Root Extract, Schisandra Chinensis Fruit Extract, Coptis Chinensis Root Extract, Camellia Sinensis Leaf Extract, Sodium Hyaluronate, Betaine, Butyrospermum Parkii (Shea) Butter, Adenosine, Propolis Wax, Disodium EDTA, Glutathione, Citric Acid, Sodium Citrate, Phytosphingosine, Centella Asiatica Extract, Caprylyl Glycol, S-Melittin (10 ppm), SH-Oligopeptide-1 SP, Hydrolyzed Elastin, Tripeptide-29, Tocopherol.`

### Mask AFTER deltas only

- Section 3 hero: add a short subline under the title:
  `High-purity, precisely synthesized melittin.` Ingredient research marker [R1] after `melittin`.
- Section 7: keep all three cards. Change only the Melittin card body to:
  `High-purity, precisely synthesized melittin with demonstrated anti-inflammatory activity in vitro. Skin-cell compatibility demonstrated in vitro; it supports skin-cell recovery in laboratory studies.` Add [R1][R2][R3] at the end.
- Replace section 8 entirely with a new melittin graphics panel, same position and size, still using mask-gold-bubble.jpg:
  overline `Attentive to the skin's own strength`
  `FRANZ proprietary ingredient`
  `Melittin with demonstrated anti-inflammatory activity in vitro.` (highlighted headline)
  body `High-purity, precisely synthesized melittin. Skin-cell compatibility demonstrated in vitro. It supports skin-cell recovery in laboratory studies.` Then a compact three-item row:
  `High-purity synthesis` [R1] · `Skin-cell compatibility in vitro` [R2] · `Anti-inflammatory activity in vitro` [R3]
  Keep the footnote style small, no repeated disclaimers.
- Section 9: in the liposome headline, replace `1,600×` with the same copy; add one marker [R4] after `liposomes` in the headline only. Nothing else changes.
- Do not add markers to sections 1, 2, 4, 5, 6, 10, 11, 12, 13, 14.

## SCALP: exact copy

Header nav, utility, notice and shell are identical to the mask.
Crumbs: `Home / Hair Care / Scalp / Meli-Care Scalp Clear Ampoule`
Gallery main: `../assets/official/derived/product-scalp.jpg`; thumbs: scalp-product,
scalp-dropper, scalp-hand, scalp-hairline.
Buy box:
- brand `FRANZ · MELI-CARE`
- h1 `Meli-Care Scalp Clear Ampoule (15 ml)`
- rating `★★★★★ Rated by FRANZ customers · Read reviews`
- price `₩18,000`; `15 ml / 0.51 fl. oz.`
- summary `A lightweight scalp ampoule that cares for oil, flaking and heat at the root, so hair has a healthy place to grow.`
- option `Size` with `15 ml`
- reassurance `Official FRANZ online retailer` / `Functional cosmetic review completed` / `Made in Korea`
Tabs: `Product Details` · `Reviews` · `Shipping & Returns`

Detail sections:

1. Mint hero using scalp-product.jpg:
   overline `Oil-control hair-loss care solution`
   `Meli-Care Scalp Clear Ampoule`
   English product name line
   three green hashtags `#HairLossAmpoule` `#ScalpBreakoutAmpoule` `#OilyScalpAmpoule`

2. White problem panel:
   `Don't just count fallen hairs. Start at the root.`
   `Hot scalp, scalp breakouts and scalp pollution can weaken follicles and contribute to hair loss.`
   `Healthy scalp care is where hair-loss care begins.`
   three labels over scalp-problems.jpg: `Breakouts` / `Scalp pollution` / `Hot scalp`
   scalp-hairline.jpg below.

3. Human-use panel, pale grey:
   `Proven in a human-use test.`
   `Fallen-hair count improved 68.89% after four weeks.`
   chart labels `Before 38.70` / `After 12.04` / `−68.89%`
   scalp-hair-test.jpg before/after photos with `Before` / `After`
   stamp `Dermatologist tested`
   `*Ace Skin Clinical Research Institute, 16 Jul – 13 Aug 2025, 23 participants. Individual results vary.`

4. Functional cosmetic panel:
   `Hair-loss symptom relief`
   `Functional cosmetic review completed`
   `Meli-Care Scalp Clear Ampoule was judged to help relieve hair-loss symptoms in the functional cosmetic review.`

5. Survey panel:
   `Survey result: 100% satisfaction`
   `Q. What benefits did you feel after using the product?`
   `It seems to help improve fallen-hair count.` `100%`
   `It seems to help reduce scalp heat (temperature).` `95.7%`
   `It seems to help soothe the scalp.` `95.7%`
   `Q. How was the quality of the product?`
   `It was pleasant to use.` `95.7%`
   `The scent was pleasant.` `95.7%`
   `I would recommend it to others.` `95.7%`
   `I am satisfied with the product overall.` `95.7%`
   `*Ace Skin Clinical Research Institute, 16 Jul – 13 Aug 2025, 23 participants, satisfaction survey. Individual results vary.`

6. English product panel with scalp-dropper.jpg:
   overline `FRANZ — MELI-CARE BONDING PEPTIDE NO-WASH TREATMENT`
   `MELI-CARE SCALP CLEAR AMPOULE`
   `A scalp ampoule designed for a healthy scalp and strong hair. Infused with 3× concentrated melittin to refresh and soothe sensitive scalp, improving overall scalp condition, and a balanced formula of Bonding Peptide™, Caffeine, and Biotin to support healthy hair care.`

7. Solution 1:
   eyebrow `Solution 1`
   `Sebum control`
   `Oily scalp trouble care`
   `Melittin, effective for excess-oil care, calms and improves the troubles of an oily scalp, including breakouts and sebum, creating a healthy scalp environment where hair can grow well.`
   `High-purity melittin 30,000 ppb`
   `Melittin* tidies excess sebum and scalp pollution, leaving an oily scalp clear and clean and helping rebalance oil and moisture.`
   `*Ingredient characteristics only.`
   `Proven in a human-use test. Scalp soothing improved 13.94% after four weeks.`
   chart `Before 4.59` / `After 3.95` / `−13.94%`, stamp `Dermatologist tested`
   `*Ace Skin Clinical Research Institute, 16 Jul – 13 Aug 2025, 23 participants. Individual results vary.`

8. Solution 2:
   eyebrow `Solution 2`
   `Flake clear`
   `Scalp pollution care`
   `DP-Calm™ and melittin work together to calm flakes caused by an unbalanced oil-and-moisture level, delivering generous hydration and conditioning.`
   scalp-hair-shaft.jpg with labels `DP-Calm™ Complex — hair shine` and `Melittin — scalp purification`
   `Melittin's scalp-purifying power*`
   `In the same three-minute test, the melittin shampoo showed a higher purification reading than the dandruff shampoo.`
   chart `Dandruff shampoo* 90.6%` / `Melittin shampoo 96.2%` / `5.6% difference`
   `*Internal company test result.`
   `DP-Calm™ Complex` — `A patented complex that protects and soothes the scalp barrier and cares for a sensitive scalp from several angles.`
   ingredient labels with scalp-oil.jpg: `Cornus fruit extract — scalp barrier` / `Rooibos extract — scalp protection` / `Hibiscus extract — scalp moisture` / `Yuzu extract — scalp conditioning`
   `*Ingredient characteristics only. *Patent no. 10-2302533.`

9. Solution 3:
   eyebrow `Solution 3`
   `Scalp cooling`
   `Cooling you can feel right away`
   `Menthol delivers a fresh cooling feel and a cica complex soothes, lowering scalp temperature so follicles do not loosen.`
   `Proven in a human-use test. Scalp heat reduced 14.07% after four weeks.`
   chart `Before 4.59` / `After 3.95` / `−14.07%`, thermal before/after images
   stamp `Dermatologist tested`
   `*Ace Skin Clinical Research Institute, 16 Jul – 13 Aug 2025, 23 participants. Individual results vary.`

10. Solution 4:
    eyebrow `Solution 4`
    `Deep-care solution`
    `Nutrition designed for the hair root`
    `Allopepton-1 peptide, biotin, caffeine, ceramide and MB-Acti™ surround the root to help hair grow healthily.`
    scalp-hand.jpg, with ingredient chips `Biotin — root strength`, `Allopepton-1 peptide — root vitality`, `Caffeine — scalp vitality care`, `Ceramide — moisture retention`, `MB-Acti™ — scalp environment`

11. Recommend panel:
    `RECOMMEND`
    `Who it is for`
    `Anyone who wants to comfortably care for a scalp irritated by frequent styling`
    `Anyone who wants cooling care for a scalp that runs hot`
    `Anyone with breakouts, sebum or flaking who wants a calmer scalp`
    `Anyone starting to notice early hair loss, or who wants to prevent it`
    `Anyone who wants thorough care from the scalp and root`

12. How to use:
    `HOW TO USE`
    `STEP. 1` `Apply an appropriate amount to the scalp.`
    `STEP. 2` `Massage evenly and allow to absorb.`
    scalp-application.jpg
    `TIP` `Its light, non-greasy texture layers easily and is comfortable to use.`

13. Product information table on pale grey:
    `Product` `FRANZ Meli-Care Scalp Clear Ampoule`
    `Volume` `15 ml / 0.51 fl. oz.`
    `Cosmetics distributor` `Biosensor Research Institute Co., Ltd.`
    `Manufacturer` `E.Grena Co., Ltd.`
    `Shelf life` `As printed on the package`
    `How to use` `Apply an appropriate amount to the scalp, massage gently and allow to absorb.`
    `Full ingredients` — see list below
    `Precautions` — same four points as the mask table
    `Quality guarantee` `Exchange or refund under the consumer damage compensation rules notified by the Fair Trade Commission.`
    `Customer care` `070-5101-1938`
    `Country of manufacture` `MADE IN KOREA`
    `Other` `www.franzskincare.com`

Full scalp INCI:
`Water, Butylene Glycol, 1,2-Hexanediol, Caffeine, C12-14 Alketh-12, Menthol, Carbomer, Tromethamine, Disodium EDTA, Glycerin, Panax Ginseng Root Extract, Cornus Officinalis Fruit Extract, Rooibos Extract, Hibiscus Sabdariffa Flower Extract, Yuzu Extract, Oenothera Biennis (Evening Primrose) Oil, Camellia Sinensis Leaf Extract, Hydrogenated Lecithin, Ceramide NP, Cholesterol, Phytosphingosine, Centella Asiatica Extract, Myristoyl Pentapeptide-17, Biotin, Acetyl Hexapeptide-8, Copper Tripeptide-1, Oligopeptide-1, Ceramide EOP, Ceramide EOS, Ceramide NS, Ceramide AS, Sodium Hyaluronate, Panthenol, S-Melittin (30 ppm), Propolis Extract, Aloe Barbadensis Leaf Extract, Zingiber Officinale (Ginger) Root Extract, Rosmarinus Officinalis (Rosemary) Leaf Extract, Mentha Piperita (Peppermint) Oil, Tocopherol.`

### Scalp AFTER deltas only

- Section 1 hero: add one short line under the hashtags:
  `High-purity, precisely synthesized melittin.` marker [R1] after `melittin`.
- Section 7: keep the existing sebum copy, high-purity line and human-use chart untouched. Change only the melittin explanatory sentence to:
  `High-purity, precisely synthesized melittin with demonstrated anti-inflammatory activity in vitro. Skin-cell compatibility demonstrated in vitro; it supports skin-cell recovery in laboratory studies, for a calmer, more comfortable scalp appearance.` Add [R1][R2][R3] at the end. Keep the `*Ingredient characteristics only.` footnote unchanged.
- Replace the `Melittin's scalp-purifying power*` graphic in section 8 with a new panel in the same position, using scalp-hair-shaft.jpg:
  headline `Melittin with demonstrated anti-inflammatory activity in vitro.`
  body `High-purity, precisely synthesized melittin. Skin-cell compatibility demonstrated in vitro. It supports skin-cell recovery in laboratory studies.` Add [R1][R2][R3][R4] after the sentence.
  small row `High-purity synthesis` `Skin-cell compatibility in vitro` `Anti-inflammatory activity in vitro`
  Keep the existing 90.6% / 96.2% chart and its internal-test footnote as they are.
- Do not add markers to sections 2, 3, 4, 5, 6, 9, 10, 11, 12, 13.

AFTER source corrections (no product-claim change): the AFTER one-use result
cards use `Dead skin cell removal` and `Pore improvement` to match the source
Korean labels, with the numeric values and footnotes unchanged. The AFTER scalp
listing uses `scalp-product.jpg` as the main gallery image (the clean Korean
bottle photograph), `scalp-application.jpg` as the third gallery thumbnail
(instead of the caption-bearing hand crop), and `peel-off-mask.jpg` on the
related Vong-TXN card. The related links on the AFTER page point to the AFTER
listings.

## Claim map reference page

`demos/claim-map.html` stays a separate reference page. It holds the detailed
claim-to-outcome mapping for R1–R4, states that the ingredient properties are
assumed successful in vitro properties for an internal demonstration, not
finished-product benefits or therapeutic claims, and that no in vitro result is
transferred to the finished formula. It links back to the two AFTER listings. It
must not be linked as a tab or navigation item from the product listing body
other than through the discreet superscript markers.
