# Sources and asset provenance

**Research:** SP²TX, Youngho Do, *Melittin-Derived Peptide Program — Minimum Execution Package: A Comparative In Vitro Study*, presented November 14, 2026. Source: https://docs.google.com/presentation/d/1_ARDxbU-BQTp4F14jJ9MYfM-LupOQ8t-/edit — source is internal, not linked on the mock website. The dates and gates come from the proposal; they are not measured results.

**Franz website reference:** https://franzskincareusa.com/ (US store), https://www.franzskincare.com/ (Korean store), https://franzskincareusa.com/pages/brand-about-us (brand page supplied by user; unavailable to retrieve directly).

**Current product pages:**

- https://franzskincareusa.com/products/meli-cica-trouble-control-toner-150ml — name `Meli-Cica Trouble Control Toner (30ml / 150ml)`, $7.00 for 30ml, "Bubble Toner with 30ppm Melittin for Acne-Prone & Oily Skin", Witch Hazel Leaf Extract / Melittin 30ppm / Franz AC Complex / Niacinamide, sebum improved by 49.81% after 4 weeks.
- https://franzskincareusa.com/collections/shop-all/products/early-spot-patch — name `Early Spot Patch (72 Patches)`, $10.00, "Camouflage & Conquer", 0.013mm ultra-thin, 12mm, make-up ready, UVA 99.4% / UVB 99.9%, currently out of stock with a free-toner promotion.
- https://franzskincareusa.com/collections/all/products/meli-care-scalp-clear-ampoule-15ml — name `Meli-Care Scalp Clear Ampoule (15ml)`, $25.00, "Oil Control Root Care", thinning-hair / scalp-trouble / oil-control framing.

**Science storytelling reference:** https://zbiotics.com/pages/how-it-works — explanatory problem/ingredient/mechanism narrative used as inspiration, not copied page code or visuals.

**Official store photography and wordmark:** The product and lifestyle photographs and the FRANZ wordmark used by the pages are official Franz Skincare USA store assets retrieved from `franzskincareusa.com/cdn/shop/files/...`. `asset-sources.json` records one official source URL per derived file, and `logo-dark.png` is a recolour of `Logo_text_nbg.png` to the site ink colour. These assets are used unlicensed for this internal prototype only and require permission before any external use. The store figures (49.81% sebum, UVA 99.4%, UVB 99.9%) appear only in product and collection copy labelled as Franz US store product-page claims, never as SP²TX findings.

**Superseded concept artwork:** The original flat illustrations (`nature.svg`, `peptide.svg`, `lab.svg`, `quality.svg`, `skin.svg`, `inflammation.svg`) remain in the repository as source artwork but are no longer used by `science.html`. They were replaced by generated editorial photography described below. The favicon is still an original concept illustration. No checkout, data collection or claim of completed testing is present.

**Generated concept renders:** `assets/generated/derived/hero-glass.jpg`, `science-macro.jpg`, `pdp-toner.jpg`, `pdp-patch.jpg`, `pdp-scalp.jpg`, `story-origin.jpg`, `story-production.jpg`, `story-evidence.jpg`, `study-quality.jpg`, `study-skin.jpg` and `study-response.jpg` were generated for this prototype by the `video-gen` MCP (`image_generate`, ComfyUI Chroma1-HD) on the antonios-beast RTX 4090. The full-size source PNGs (`sp2tx-*.png` in `assets/generated/`) are kept alongside them for provenance, together with the seed recorded in `asset-sources.json`. Each render is an AI concept image: it is not official Franz photography, not the actual pack of any Franz SKU, and not laboratory, microscopy or assay imagery. Visible disclaimer captions were removed at the user's request, so provenance is recorded only here and in `asset-sources.json`. The generation host is reachable only over Tailscale, so the `source_url` values are not loadable from the public deployment.
