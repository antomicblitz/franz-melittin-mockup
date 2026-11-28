# F2 mechanisms result

## Outcome
Complete. The partial delivers exactly two top-level sections, `skin-problem` and `how-it-works`, with inner ids `signalling`, `skin-cells` and `molecule`. All three verification commands passed. No blocker.

## Changed paths
- `partials/mechanisms.html` (new): progressive labelled SVG cross-section with a seven-item legend covering epidermis, hair follicle, sebaceous gland, accumulated sebum, `Cutibacterium acnes`, inflammatory signalling and local response. Two model-separated signalling flows (HaCaT/Lee 2014 and RAW264.7/Park 2008) with stimulus, pathway, mediators and reported melittin modulation, each with a consumer explanation and expandable NF-kappaB/JNK/MAPK detail. Keratinocyte proliferation and migration panels from Sommer 2012. Static sequence text plus a JS-populated 26-residue chain with hydrophobic and charged regions and a concentration-dependence scale. Two figures carry visible Pause and Replay buttons.
- `assets/css/franz-mechanisms.css` (new): all selectors and custom properties use `mech-`. Responsive stacking for 390 px, finite reveal animations plus one looping signalling pulse, `prefers-reduced-motion` override, and paused/restart animation states.
- `assets/js/franz-mechanisms.js` (new): `window.MechMechanisms` IIFE. Wires Pause and Replay on `[data-mech-controls]` figures using `aria-pressed`, and generates the 26 residue tiles from a constant with region classes and titles.
- `.opencode/work/franz-science/f2-mechanisms.result.md` (new): this file.

## Commands and results
- `git rev-parse HEAD` before editing: `dedd1ee9f96ed452ae7f688e5d799de00bf998bf`, branch `lane/f2-mechanisms`. Base match confirmed.
- `git diff --check`: PASS, no whitespace errors.
- Local reference and anchor check on `partials/mechanisms.html`: PASS. Exactly `['skin-problem', 'how-it-works']` at top level; three inner ids present; 15 unique ids; 12 resolved local references (`href`, `aria-labelledby`, `aria-describedby`, `aria-controls`, `url(#...)`); two animated figures with both controls; 26-residue sequence with split `GIGAVLKVLTTGLPALISWI` and `KRKRQQ`; no non-`mech-` classes; CSS reduced-motion rule present.
- `node --check assets/js/franz-mechanisms.js`: PASS, no syntax errors.
- Claim scan: prohibited terms appear only inside explicit negations (not an antibacterial claim, not wound healing, not a finished-product claim).
- Forbidden overlap scan: no changes to `science.html`, `styles.css`, `site.js`, `README.md`, `SOURCES.md` or `asset-sources.json`.

## Tested state
Tested at base HEAD `dedd1ee9f96ed452ae7f688e5d799de00bf998bf` on `lane/f2-mechanisms` with the three owned new files untracked in the worktree. The untracked packet `.opencode/work/franz-science/f2-mechanisms.packet.md` was left untouched and unstaged. No browser automation was used. No full-suite run was delegated or performed; verification is the change-scoped set named in the packet.

## Blocker or next action
No blocker. One source discrepancy recorded for the orchestrator: F1 states a 26-amino-acid peptide with hydrophobic residues 1 to 20 and charged residues 21 to 26, but its literal sequence string carries a trailing G (27 characters). The 26-residue acceptance criterion and the stated region boundaries resolve to the canonical sequence `GIGAVLKVLTTGLPALISWIKRKRQQ`, which is what the partial and JS render. If F1 is later corrected to a different 26-residue string, update the HTML copy and the JS constant together.
