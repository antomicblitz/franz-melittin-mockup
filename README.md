# FRANZ / SP²TX — Melittin science website concept

Standalone, responsive HTML/CSS/JS mock website for an **internal** progress meeting. It recreates the broad structure of Franz's US store (wordmark, navigation, collection, product details and ingredient section), not its proprietary Shopify theme or full catalog. The hero and artwork are original vector illustrations; no official product photographs are bundled because the source servers could not be downloaded from the build environment. They are intentionally marked as concept artwork.

## Run the demo

Open `index.html` in your browser, or start a local web server from this folder:

```sh
python3 -m http.server 8000
```

Open `http://localhost:8000/science.html` for the direct meeting demo. Start at `index.html` to demonstrate navigation, then select Science or a featured product. All pages and artwork work offline. The site has no checkout, email form, analytics or external scripts. The only external connections are source links explicitly clicked by the viewer.

## Folder contents

- `index.html`: mock home / discover page.
- `science.html`: central ZBiotics-inspired, science-led melittin page.
- `collection.html`: mock Meli-Cica / melittin collection.
- `products/`: three product-page concepts (toner, spot patch, scalp ampoule).
- `assets/`: local editable SVG artwork including wordmark, packaging, hero, nature and lab illustrations and research diagrams. All are original concept art, not official Franz design files.
- `data/`: structured research and product copy for future development. Static HTML is pre-rendered; changing JSON alone does not regenerate the HTML.
- `styles.css` / `site.js`: responsive styling, mobile navigation and FAQ disclosure controls.
- `tools/fetch_official_assets.py`: optional helper to download actual published product photos if your network can access Franz. It saves files separately and, with `--apply`, switches product-photo references in the HTML. Review downloaded images before applying.
- `asset-sources.json` / `SOURCES.md`: source and provenance manifest.
- `vercel.json` and `robots.txt`: static hosting settings and indexing discouragement.

## Deployment

The site needs no build or dependencies. To deploy on Vercel, import the folder/repository as an **Other** (static) framework project, leave build command empty, and use the project root as output. Enable deployment protection or team authentication before sharing. `noindex` is **not** access control. This is an internal prototype and should not be deployed publicly without explicit approval, review of claims and permissions for artwork.

## Scientific content and claims

The November 14, 2026 programme includes material characterization, HaCaT skin recovery, and RAW264.7 anti-inflammatory activity. All values are stated as proposed screening criteria and timelines, not findings. No graph, efficacy figure, clinical result or antimicrobial result has been invented. The current US toner page uses bee-derived language, while the Early Spot Patch page lists S-melittin. Confirm ingredient identity, salt, concentration, safety, finished-product efficacy and allowed marketing claims before publication. A scalp product is included only as an optional portfolio example; the present assays do not establish scalp-specific efficacy.

## Making it more faithful to the existing site

Replace SVG mock packs with authorized high-resolution official product images (see helper script). Replace concept wordmark with approved logo, match licensed brand fonts, and apply validated product claims and figures after the research team reviews the results. If the actual Shopify theme is available internally, port the Science page and linked ingredient panel into the theme rather than treating this demo as a production storefront.

## Included image exports and verification

`assets/raster/` contains PNG versions of the editable SVG images for use in slides or other website systems. `preview/artwork-contact-sheet.png` shows the available artwork. Static validation confirmed six HTML pages, local file and anchor references, all SVG artwork rendered, CSS parsing and JavaScript syntax. Browser-based end-to-end verification was blocked by the build environment's navigation policy; run a local browser check before presenting or deploying.
