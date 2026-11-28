# FRANZ / SP²TX Melittin science website concept

A premium consumer-facing ingredient story for internal FRANZ and SP²TX demonstration. It is not approved advertising, a formulation change or a finished-product test.

This version is written as though Youngho's in vitro validation package completed successfully and returned favourable results. The purpose is to show, qualitatively, how such results could strengthen Franz ingredient marketing. Every favourable outcome shown is an illustrative scenario invented for internal demonstration. None are measured data, clinical evidence or finished-product results.

## Run the demo

Open `index.html` directly, or serve the folder:

```sh
python3 -m http.server 8000
```

Then open `http://localhost:8000/science.html`. Start at `index.html` for the full navigation flow. The site needs no build step, backend, analytics or checkout.

## The story

The science page is built around six concise sections: a hero introducing melittin, why skin gets irritated, calming properties, skin recovery, ingredient quality and Franz products. Each has a short headline, a plain lead and one qualitative visual. Favourable outcomes are described qualitatively, never as measured data, clinical evidence or finished-product benefits. Technical detail, assay methods, references and caveats live only in the optional `sources.html`, linked from the footer.

Every page carries a discreet site-wide notice: "Internal concept · assumes successful experimental outcomes · not approved advertising".

- `index.html`: discover page with an official Franz toner photograph in the Meet melittin feature.
- `science.html`: the six-section ingredient story, with the generated hero video and three generated scientific diagrams showing the skin cross-section, fewer inflammatory marks and cells closing a gap. Plain-language labels are overlaid in HTML.
- `sources.html`: optional home for references and caveats, linked from every footer.
- `collection.html` and `products/`: official Franz product photography and simple benefit lines that link back to the story.
- `partials/` and `assets/css/franz-*.css`, `assets/js/franz-*.js`: reusable visual components. No framework.
- `data/evidence.json`: retained metadata for published figures, no longer surfaced in the main story.
- `SOURCES.md` and `asset-sources.json`: citations, asset provenance and unresolved limitations.

## Before and after demonstration

`demos/` holds an internal, presentation-ready comparison for two products: the Franz Bontoxin™ Peel-Off Mask Pack (60g) and the Meli-Care Scalp Clear Ampoule (15ml). `demos/index.html` links to four switchable pages, one before and one after for each product, plus `demos/claim-map.html`.

The before pages reproduce the current Korean store claims as the store's claims. The after pages rewrite that language around the ingredient research using hypothetical qualitative outcomes only. Superscript markers on the after pages link to the claim map, which records the assumed successful outcome and the boundary behind each statement. Assumed ingredient research is not product evidence: no finished-product efficacy or safety claim is made.

Every demo page carries the exact site-wide notice: "Internal concept · assumes successful experimental outcomes · not approved advertising".

## Claims and limits

Published cell and animal findings are independent research, not SP²TX data or human clinical evidence. Every favourable outcome in the story is a qualitative illustration invented for internal demonstration. None are measured SP²TX data, clinical evidence or finished-product results, and no numeric efficacy readouts appear. No timelines or pending-result placeholders remain. No clinical or finished-product efficacy claim is made. No antibacterial or acne-killing claim is made. No claim states that synthetic melittin is inherently safer, more effective, less allergenic or more sustainable. Current product ingredient identity is not silently changed, and store-page claims remain attributed to the Franz US and Korean store product pages.

## Hosting and access

The repository backs a GitHub Pages site from `main` at `https://antomicblitz.github.io/franz-melittin-mockup/`. The repository and Pages site are public because private Pages was unavailable on the authenticated account. `noindex` is set in page metadata and `robots.txt`, but no-index is not access control. Do not publish this concept as approved consumer marketing.

## Validation

Static checks cover local references and anchors, JSON parsing, JS syntax and whitespace. Browser verification covers all pages at desktop and mobile widths, interactive controls, keyboard focus and reduced-motion emulation. Full-page and section screenshots are captured and inspected before delivery.
