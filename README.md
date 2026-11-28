# FRANZ / SP²TX Melittin science website concept

A premium consumer-facing ingredient story for internal FRANZ and SP²TX demonstration. It is not approved advertising, a formulation change or a finished-product test.

This version is written as if Youngho's in vitro validation package completed successfully and returned favourable results. The purpose is to show how those results could strengthen Franz ingredient marketing. The SP²TX values on the site are invented illustrative figures for this internal demonstration, not measured data.

## Run the demo

Open `index.html` directly, or serve the folder:

```sh
python3 -m http.server 8000
```

Then open `http://localhost:8000/science.html`. Start at `index.html` for the full navigation flow. The site needs no build step, backend, analytics or checkout.

## The story

The science page follows six steps: why skin gets irritated, meet melittin, the calming response, skin renewal, precision manufacturing and Franz products. Each main section has a short headline, one or two plain sentences and a meaningful visual. Technical detail, assay methods and references are in native `<details>` elements.

Every page carries a discreet site-wide notice: "Internal concept · assumes successful experimental outcomes · not approved advertising".

- `index.html`: discover page with an official Franz toner photograph in the Meet melittin feature.
- `science.html`: the full ingredient story, with the generated hero video, interactive diagrams and compact evidence panels.
- `collection.html` and `products/`: official Franz product photography and product-specific ingredient lines that link into the relevant science sections.
- `partials/` and `assets/css/franz-*.css`, `assets/js/franz-*.js`: reusable visual components. No framework.
- `data/evidence.json`: metadata for the published figures kept in expandable evidence panels.
- `SOURCES.md` and `asset-sources.json`: citations, asset provenance and unresolved limitations.

## Claims and limits

Published cell and animal findings are independent research, not SP²TX data or human clinical evidence. The SP²TX outcome panels use invented illustrative values that are clearly labelled as internal demonstration figures. The validation cards report completed illustrative results and contain no timelines or pending-result placeholders. No clinical or finished-product efficacy claim is made. No antibacterial or acne-killing claim is made. No claim states that synthetic melittin is inherently safer, more effective, less allergenic or more sustainable. Current product ingredient identity is not silently changed, and store claims remain attributed to the Franz US product pages.

## Hosting and access

The repository backs a GitHub Pages site from `main` at `https://antomicblitz.github.io/franz-melittin-mockup/`. The repository and Pages site are public because private Pages was unavailable on the authenticated account. `noindex` is set in page metadata and `robots.txt`, but no-index is not access control. Do not publish this concept as approved consumer marketing.

## Validation

Static checks cover local references and anchors, JSON parsing, JS syntax and whitespace. Browser verification covers all pages at desktop and mobile widths, interactive controls, keyboard focus and reduced-motion emulation. Full-page and section screenshots are captured and inspected before delivery.
