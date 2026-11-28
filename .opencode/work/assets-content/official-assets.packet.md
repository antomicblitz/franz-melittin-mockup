# Slice: wire official Franz assets and real store copy into the mockup

**Goal.** Replace concept artwork and invented placeholder copy with the official
Franz Skincare USA photography and brand/product copy now staged in
`assets/official/derived/`, across all six HTML pages, so the clone reads like the
real store while keeping every honesty caveat intact.

**Base.** Branch `main`, commit `bfde4e0` (verify with `git rev-parse --short HEAD`
before editing). Work in `/Users/antoniolamb/download-local/franz-melittin-mockup`.
Do not create a worktree, do not open a PR, do not review, do not deploy.

## Verified facts (already researched; do not re-derive)

Official images are staged and visually verified. Web-derived variants to use
(they are what the HTML should reference):

| Derived file | Size | What it shows |
| --- | --- | --- |
| `logo-dark.png` | 600x125 | Official FRANZ wordmark, recoloured to site ink `#23382c` for the light header/footer |
| `logo-white.png` | 600x125 | Same wordmark, original white, for dark backgrounds |
| `hero-brand.jpg` | 1600x1067 | Model holding the Early Spot pack |
| `product-toner.jpg` | 1000x1000 | Meli-Cica toner bottle with foam, plain background |
| `product-patch.jpg` | 1000x1000 | Early Spot 72ea pack plus tray |
| `product-scalp.jpg` | 990x990 | Meli-Care Scalp ampoule, plain background |
| `meli-range.jpg` | 1200x1200 | Early/Active/Dark Spot range plus toner |
| `peptide-range.jpg` | 1000x1000 | NAKED patch range, pink |
| `melitin-drop.png` | 670x670 | Macro amber drop (melittin ingredient card) |
| `delivery-lifestyle.jpg` | 1200x800 | Model with toner plus lab glassware |
| `delivery-skin.png` | 900x1040 | Pipette dispensing clear serum, transparent |
| `delivery-liquid.png` | 900x1040 | Clear gel drops, transparent |

Real store content, retrieved live from franzskincareusa.com:

- Brand page: "Franz Skincare - A Korean Skincare Company", "The Science of
  Healthy, Beautiful Skin", R&D rooted in Seoul National University research,
  delivery-system positioning ("what matters is how far they reach"), and the
  three-ingredient ladder Stem cell / PDRN / Melitin. Store spells it "Melitin";
  the SP2TX deck spells it "melittin". Keep "melittin" in body copy.
- Toner: name `Meli-Cica Trouble Control Toner (30ml / 150ml)`, price $7.00 for
  30ml, "Bubble Toner with 30ppm Melittin for Acne-Prone & Oily Skin". Four
  marketed ingredients: Witch Hazel Leaf Extract, Melittin 30ppm, Franz AC
  Complex, Niacinamide. Store claims "Sebum Improved by 49.81%" after 4 weeks,
  "Helps Calm Redness", "Rebalances Excess Oil", "Gentle, Low-Irritation
  Formula", "Non Comedogenic Tested".
- Spot patch: name `Early Spot Patch (72 Patches)`, price $10.00, "Camouflage &
  Conquer", 0.013mm ultra-thin, 12mm, Make-up Ready, UVA 99.4% / UVB 99.9%,
  currently listed out of stock with a free-toner promotion.
- Scalp ampoule: name `Meli-Care Scalp Clear Ampoule (15ml)`, price $25.00,
  "Oil Control Root Care", thinning-hair / scalp-trouble / oil-control framing.

## Acceptance criteria

1. Every page references official derived images instead of the concept SVGs in
   these slots: header and footer wordmark, both hero arts, the three product
   cards on `index.html`, the three product cards on `collection.html`, and the
   main product image on each of the three `products/*.html` pages.
2. The five assay/experiment diagrams (`peptide.svg`, `quality.svg`, `skin.svg`,
   `inflammation.svg`, `lab.svg`, `nature.svg`) stay in place. They illustrate the
   SP2TX programme and have no official equivalent. Do not delete them and do not
   re-add `assets/toner.svg`, `patch.svg` or `scalp.svg` references.
3. `alt` text on each official image describes what the photograph actually shows
   and says it is the official product photograph, not a mock pack.
4. Store figures are attributed to the store, never presented as SP2TX results.
   Put 49.81% sebum, 99.4% UVA and 99.9% UVB inside product/collection copy
   labelled as Franz US store product-page claims. The SP2TX research block keeps
   its existing wording and its "Results pending" status, and must not gain any new
   efficacy number.
5. Product names, sizes and prices match the store list above.
6. Concept-art disclaimers that now read as false are corrected: the pages say the
   artwork is original concept art, which is no longer true of the photographs.
   Keep the "INTERNAL CONCEPT / Not a live store / Research results pending"
   preview bar exactly as it is. Keep `noindex` meta on every page.
7. `data/products.json` matches the HTML copy, and `asset-sources.json` records
   the official source URL for each derived file plus the note that `logo-dark.png`
   is a recolour of `Logo_text_nbg.png`.
8. `SOURCES.md` gains a short provenance paragraph: photos and wordmark are
   official Franz Skincare USA store assets retrieved from
   `franzskincareusa.com/cdn/shop/files/...`, used unlicensed for this internal
   prototype only, and require permission before any external use.

## Constraints

- Do not invent research findings, graphs, molecular structures or clinical
  numbers. This is the site's core honesty rule and the reason it exists.
- Do not add analytics, external scripts, cookie banners or network calls at page
  load. Remote hotlinks are forbidden: only local files under `assets/`.
- Keep the single-file inline HTML style of each page, keep `styles.css` valid,
  and keep the site offline-capable.
- Do not touch `tools/fetch_official_assets.py` behaviour.
- Do not stage or commit; the parent integrates.

## Verification (run these, report actual output)

```sh
cd /Users/antoniolamb/download-local/franz-melittin-mockup
node --check site.js
python3 - <<'PY'
import os,glob,re
from html.parser import HTMLParser
from urllib.parse import unquote
class P(HTMLParser):
    def __init__(s): super().__init__(); s.refs=[]; s.ids=set()
    def handle_starttag(s,t,a):
        d=dict(a); s.ids.add(d.get('id',''))
        for k in ('href','src'):
            if k in d: s.refs.append(d[k])
bad=[]
for h in sorted(glob.glob('**/*.html',recursive=True)):
    p=P(); p.feed(open(h,encoding='utf-8').read())
    for r in p.refs:
        if r.startswith(('http','#','mailto:','data:')): continue
        f=unquote(r.split('#')[0])
        if f and not os.path.exists(os.path.normpath(os.path.join(os.path.dirname(h),f))):
            bad.append(f'{h}: missing {r}')
    for r in p.refs:
        if r.startswith('#') and len(r)>1 and r[1:] not in p.ids: bad.append(f'{h}: anchor {r}')
print('broken refs:',len(bad)); [print(' ',b) for b in bad]
print('concept svg refs left:',[h for h in sorted(glob.glob("*.html"))+sorted(glob.glob("products/*.html")) if re.search(r"assets/(toner|patch|scalp|hero|logo)\.svg",open(h).read())])
PY
```

Both must pass: zero broken references, zero remaining references to
`assets/toner.svg`, `assets/patch.svg`, `assets/scalp.svg`, `assets/hero.svg` or
`assets/logo.svg` in any HTML page.

**Result path.** `.opencode/work/assets-content/official-assets.result.md`
