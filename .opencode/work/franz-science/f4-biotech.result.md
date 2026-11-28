# Result: F4 biotechnology and research rewrite

## Outcome

Complete. The three requested sections are delivered as one self-contained partial with namespaced vanilla CSS and progressive-enhancement JS. The extraction-versus-synthesis comparison covers defined molecular identity, controlled production, characterized purity/composition, reproducibility potential and reduced reliance on animal-derived venom extraction, and carries an explicit statement that none of this means synthetic melittin is inherently safer, more effective, less allergenic or more sustainable. The research section presents the three November 14 objectives with three deliberately empty, reusable data slots, expandable technical detail and an explicit note that the minimum package contains no antimicrobial assay against acne-associated bacteria. The attribution section removes internal prototype language, credits SP2TX and Youngho Do, places milestones, acceptance criteria and indicative dates in a secondary details disclosure, and states plainly that the Google Slides deck could not be read directly in this session and that scope comes from the user brief and existing SOURCES.md. No fictional charts or positive results appear. No browser automation was used.

## Changed paths (material)

- partials/biotech.html:1-201 - exactly sections #biotechnology, #research and #scientists; comparison, five principles, non-superiority caveat, three objective cards with empty slots and technical details, scope note, attribution and secondary disclosure.
- assets/css/franz-biotech.css:1-571 - bio- namespaced vanilla styling, two image-backed comparison cards, mobile single-column layout, static legibility and a prefers-reduced-motion block.
- assets/js/franz-biotech.js:1-36 - bio- namespaced progressive enhancement: adds the html.bio-js class and an expand/collapse-all control for the three technical details; native details work without JS.

## Verification (executed, branch lane/f4-biotech, base dedd1ee)

- git diff --check -> PASS (no output); git diff --cached --check on the staged slice -> PASS (no output).
- Local reference check on partials/biotech.html -> PASS: exactly three sections in required order, unique ids, all asset paths resolve (2), required honesty/attribution statements present, 3 empty slots + 3 technical details + 1 secondary disclosure, no numeric values inside slots.
- node --check assets/js/franz-biotech.js -> PASS.
- pre-commit hooks (gitleaks, semgrep) -> PASS on the implementation commit.

## Tested commit / state

- Implementation checkpoint: 01dacc272f41b645dec9fe8c43c832650e5f7318 (clean tree before this result artifact was written).
- Base verified first: git rev-parse HEAD = dedd1ee9f96ed452ae7f688e5d799de00bf998bf.
- No push, merge, PR, review, worktree creation or browser automation in this lane.

## Blocker / next action

None. The orchestrator should replace the three existing sections in science.html with this partial and link assets/css/franz-biotech.css and assets/js/franz-biotech.js. The packet file remains untracked in this worktree; it was not edited.
