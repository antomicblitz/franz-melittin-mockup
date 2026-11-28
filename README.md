# FRANZ / SP²TX Melittin science website concept

Standalone, responsive HTML/CSS/JS concept site for internal FRANZ and SP²TX stakeholder review. It is not an approved marketing asset, a formulation change or a finished-product test.

## Run the demo

Open `index.html` directly, or serve the folder:

```sh
python3 -m http.server 8000
```

Then open `http://localhost:8000/science.html`. Start at `index.html` to demonstrate navigation, then choose Science or a featured product. The site needs no build step, package install, backend, analytics, checkout or runtime network requests. External links open only when clicked.

## Pages

- `index.html`: discover page.
- `science.html`: consumer-facing ingredient story: blemish biology, inflammatory signalling, keratinocyte behaviour, molecular identity, published evidence, precision manufacturing, SP²TX research, products, FAQ and sources.
- `collection.html`: Meli-Cica collection concept.
- `products/`: toner, spot patch and scalp ampoule concepts with product-specific ingredient panels.

## Scientific implementation

- `partials/`: self-contained HTML sections compiled into `science.html` during integration. They are not loaded at runtime.
- `assets/css/franz-*.css`, `assets/js/franz-*.js`: namespaced vanilla CSS/JS for the mechanism explainers, evidence charts, biotech section and product panels. No framework.
- `data/evidence.json`: per-figure metadata for model, treatment, concentration, endpoint, control, source and uncertainty. Published figures use only values verified against the primary papers.
- `SOURCES.md`, `asset-sources.json`: citations, asset provenance and unresolved evidence limitations.

Animations have visible Pause/Replay controls, respect `prefers-reduced-motion`, and degrade to labelled static diagrams. The science page has a sticky section nav and native disclosure panels for technical detail.

## Claims and limits

Published cell and animal findings are attributed to their papers and models. They are independent research, not SP²TX data and not human clinical evidence. SP²TX work is presented as objectives with empty reusable data slots. The minimum programme has no antimicrobial assay against acne-associated bacteria. No claim is made that synthetic melittin is inherently safer, more effective, less allergenic or more sustainable. No finished-product result is attributed to melittin alone. Current Franz listings describe bee-derived melittin in the toner and S-melittin on an earlier patch listing; any ingredient transition remains a concept pending confirmation. The scalp ampoule keeps its own positioning without scalp-specific extrapolation.

## Hosting and access

The repository currently backs a GitHub Pages site from branch `main` at `https://antomicblitz.github.io/franz-melittin-mockup/`. Private Pages was unavailable on the authenticated account, so the repository and Pages site are public. No-index is set in page metadata and `robots.txt`, but no-index is not access control. Do not treat this site as access-protected. For internal sharing, use an authenticated channel and do not publish as approved consumer marketing.

## Validation

Static checks cover all local references and anchors, JSON parsing, CSS braces and `node --check` on every JS file. Browser verification covered six HTML pages at 1440x900 and 390x844 with zero console errors and zero failed requests, plus keyboard focus, pause/replay, disclosure toggles and reduced-motion emulation. Final screenshots were captured to the session temp directory and inspected visually.
