# F1 source of truth: FRANZ melittin science narrative

Base: `b7d9d5c2be65480435e79faa34471068f6aacc08`. Branch: `feat/science-storytelling`.
Verified 2026-11-28 against primary sources. PubMed HTML blocks text fetches; abstracts were
read through NCBI E-utilities and full texts through PMC. Europe PMC metadata confirmed the
2014 paper is subscription-only, so no exact cytokine values were recovered for it.

## Verified study facts

### Lee et al. 2014, J Invest Dermatol 134(7):1922-1930, PMID 24496237, doi 10.1038/jid.2014.75
- Model A: human HaCaT keratinocytes stimulated with **heat-killed** *Propionibacterium acnes*
  (now *Cutibacterium acnes*). Pro-inflammatory cytokine expression and Toll-like receptor 2
  increased; melittin significantly suppressed cytokine expression through regulation of
  NF-kappaB and MAPK signalling.
- Model B: ICR mice, intradermal **living** *P. acnes* 1 x 10^7 CFU; ears showed erythema,
  swelling and granulomatous response at 24 h; melittin-treated ears showed markedly reduced
  swelling and granulomatous responses.
- Full text is subscription-only. No exact cytokine concentrations, error bars or n were
  recoverable. Use qualitative wording only. Do not describe this as antibacterial action:
  the keratinocyte experiment used heat-killed bacteria to trigger an inflammatory response.

### Sommer et al. 2012, J Biol Chem 287(28):23678-23689, PMCID PMC3390642, PMID 22613720
- Human HaCaT keratinocytes. Melittin was synthesized by Fmoc solid-phase synthesis.
- Sublethal range: HaCaT tolerated melittin up to 1 uM for 30 min; 0.5 uM used for functional
  assays. Cells were starved 48 h; proliferation read at 24 h. EGF 4 nM was the positive
  control for proliferation; TAPI-0 10 uM abolished the effect.
- Pathway reported: ATP release -> purinergic P2 receptor activation -> ADAM10/ADAM17
  activation -> E-cadherin shedding and TGF-alpha release -> EGFR transactivation -> ERK1/2
  phosphorylation -> increased cell proliferation and enhanced migration.
- Migration: scratch assay in confluent HaCaT, hydroxyurea 2 mM to prevent proliferation,
  0.5 uM melittin, 24 h. Marimastat 10 uM and cetuximab 10 ug/mL reduced migration.
- Figure densitometry values are in images, not recoverable as trustworthy numbers from text.
  Use the mechanism and stated concentrations, not invented percentages.
- This is a cell-model observation, not wound healing or clinical skin regeneration.

### Park et al. 2008, J Inflamm (Lond) 5:7, PMCID PMC2442592, PMID 18507870
- Models: RAW264.7 mouse macrophages, THP-1 human monocytic cells, and synoviocytes from
  rheumatoid arthritis patients. Stimuli: LPS 1 ug/mL and SNP 200 uM.
- Reported pathway in RAW264.7: JNK activation -> NF-kappaB p50/p65 nuclear translocation and
  IkappaBalpha release -> iNOS and COX-2 expression -> NO and PGE2 production. Melittin reduced
  JNK activation and downstream mediators; the JNK inhibitor SP600125 (10-50 uM) suppressed
  the inhibitory effect of melittin, implicating JNK.
- Dose discrepancy: the abstract says melittin 0.5-5 ug/mL, while figure legends describe
  melittin at 5 or 10 ug/mL and bee venom at 0.5-5 ug/mL. Report the pathway qualitatively and
  flag the discrepancy in technical disclosure. Do not invent a single authoritative dose.
- This is a macrophage/inflammation model, not a keratinocyte model. Keep it distinct from Lee
  2014 and Sommer 2012.

### Praphawilai et al. 2024, Insects 15(2):109, PMCID PMC10888738, PMID 38392528
- Open-access full text. The paper prints MEL-AM as `GIGAVLKVLTTGLPALISWIKRKRQQG`, but that
  string has 27 characters while the paper calls melittin a 26-residue peptide. The canonical
  26-residue sequence `GIGAVLKVLTTGLPALISWIKRKRQQ` matches the paper's stated regions
  (hydrophobic residues 1-20, positively charged residues 21-26) and is what the page renders.
  Record this transcription discrepancy as an unresolved source limitation. Amphiphilic;
  concentration-dependent membrane activity.
- NO assay: RAW264.7 mouse macrophages, LPS 1 ug/mL for 30 min, melittin 2.5-20 ug/mL tested,
  non-cytotoxic 2.5-10 ug/mL used, 24 h, Griess/nitrite, mean +/- SD, n=3 independent
  experiments. LPS-treated cells were the positive control; untreated cells the negative control.
  At 10 ug/mL: MEL-AM inhibited NO by 31.65 +/- 6.52%; MEL-AF by 61.84 +/- 7.11%; MEL-AF IC50
  8.74 +/- 1.12 ug/mL. Dose dependence was reported across 2.5-10 ug/mL but exact intermediate
  values are not in the text; do not plot them.
- Gene expression: RAW264.7, LPS 1 ug/mL, melittin 5 and 10 ug/mL, 3 h, RT-qPCR normalised to
  beta-actin, n=3. At 10 ug/mL MEL-AM / MEL-AF relative expression: iNOS 0.59 +/- 0.14 /
  0.62 +/- 0.07; COX-2 0.36 +/- 0.11 / 0.41 +/- 0.05; IL-6 0.29 +/- 0.06 / 0.24 +/- 0.08.
- Cytotoxicity: Vero cells, 72 h, MTT: CC50 MEL-AM 12.05 +/- 0.92 ug/mL, MEL-AF
  10.50 +/- 0.91 ug/mL; above 5 ug/mL significantly reduced Vero viability. RAW264.7, 24 h:
  CC50 16.69 +/- 0.85 and 17.70 +/- 0.66 ug/mL; no cytotoxic effect below 10 ug/mL.
- Existing chart check: 31.65% inhibition vs LPS control implies 68.35% of control, which
  rounds to 68.4%; the displayed 31.7% reduction is the rounded inhibition. Keep the paper's
  +/- 6.52 adjacent and name the source next to the figure.

### SP2TX programme
- Google Slides link returned HTTP 401 to this session; the deck was not read directly. Scope
  below comes from the user brief and the existing SOURCES.md, which must be reported as such.
- November 14, 2026 minimum execution package scope: physicochemical characterization;
  HaCaT skin-recovery evaluation; RAW264.7 anti-inflammatory activity. No antimicrobial assay
  against acne-associated bacteria. No completed results. No performance figures.

## Narrative and claim boundaries

Progression: blemish-prone skin -> biological processes -> melittin's properties -> published
evidence -> precision manufacturing -> Franz products. Consumer-facing, premium, no internal
prototype language. Remove "we do not need to wait for our own results" and "a research
programme, not a marketing story".

Allowed:
- Describe inflammation as one part of blemish-prone skin, alongside follicle plugging,
  sebum and *C. acnes*; explicitly avoid "all acne is bacterial infection".
- Attribute every cell or animal result to its model and paper.
- Describe synthetic peptide manufacturing as defined identity, controlled production,
  characterized purity/composition and reproducibility potential, with reduced reliance on
  animal-derived venom extraction.
- Show SP2TX objectives and empty reusable data slots; label them objectives, not results.

Prohibited:
- Antibacterial / anti-acne killing claim, or implied killing of *C. acnes* on skin.
- Synthetic melittin inherently safer, more effective, less allergenic or more sustainable.
- Wound healing, clinical skin regeneration or scalp-specific efficacy.
- Finished-product results attributed to melittin alone; store claims without attribution.
- Invented values for any figure, and presenting study targets as data.
- Representing current Franz products as containing SP2TX synthetic melittin. The toner listing
  says bee-derived; the patch listing names S-melittin; any transition is a concept pending
  confirmation.

## Integration contract for parallel lanes

Science page is minified and owned only by the orchestrator. Workers MUST NOT edit
`science.html`, `styles.css`, `site.js`, `README.md`, `SOURCES.md` or `asset-sources.json`.
Each worker writes a self-contained partial and its own namespaced CSS/JS. The orchestrator
replaces the corresponding existing sections in `science.html` with the partial content and
links the CSS/JS.

- F2 owns `partials/mechanisms.html`, `assets/css/franz-mechanisms.css`,
  `assets/js/franz-mechanisms.js`. Must provide exactly `<section id="skin-problem">` and
  `<section id="how-it-works">`, with inner ids `signalling`, `skin-cells`, `molecule`.
  Namespace `mech-`. Three diagram explainers plus the 26-aa peptide representation.
- F3 owns `partials/evidence.html`, `assets/css/franz-evidence.css`,
  `assets/js/franz-evidence.js`, `data/evidence.json`. Must provide
  `<section id="evidence">`. Namespace `ev-`. Quantitative charts only from the verified
  values above; qualitative cards for the other studies.
- F4 owns `partials/biotech.html`, `assets/css/franz-biotech.css`,
  `assets/js/franz-biotech.js`. Must provide `<section id="biotechnology">`,
  `<section id="research">`, `<section id="scientists">`. Namespace `bio-`.
- F5 owns the three files under `products/` plus `assets/css/franz-products.css`.

All diagrams must work as static illustrations without JS, respect
`prefers-reduced-motion`, expose pause/replay for substantial animation, remain legible at
390 px width, use meaningful labels/arrows, and carry source references adjacent to figures.
