# Changelog

## v0.6.0 — One geometry behind everything — 2026-12-10

- **New skill `brief-to-live-product`**: one physical-product brief carried through six gated stages — brief and DNA, parametric geometry, evidence pack, imagery derived from the built model, live configurator, handoff. Imagery and configurator never lead the geometry; a change after the geometry stage re-runs the evidence before anything downstream updates. Optional Neuraldeep path (3dj.app build/measure/brief/configurator plus SketchMonkey stills and turnaround) and a generic path with the same gates.
- **Evidence pack** (`3d-object-design/references/evidence-pack.md`): the geometry section of the Design Receipt for physical parts. Uses the receipt's confidence labels (measured, observed, inferred, assumed), names the tool behind every measured row, marks rows "not run" rather than omitting them, and sends untested claims to the receipt's Not-done list. Wired into the 3d-object-design handoff, create-model's result and print-production's manufacturing gate.
- **Worked example** (`docs/examples/curtain-hook/`): stages 2–3 run for real on a published 3dj.app starter with the public kernel tools, kept with its failures — a rejected revision that built cleanly while misassembled, a failing minimum-section check located by view, and a reverted fix. Its lessons are now gates: measured dimensions must agree with their driving parameters, a failing check is located in a view before a remediation hint is followed, and evidence does not carry across revisions.
- **design-director**: routing row for the product-to-live-page case.
- **Worked example extended to five revisions**: a wedge throat removed the knife edge (revision D), then a parameter corner (large rod, short lift) passed every validation number while the eyelet ran into the rod; an assembly check with the rod as a reference body measured 37.8 mm³. Revision E cuts the bore last and raises the minimum lift; eight corners and the rod check pass. New gates: model the mating part and check interference, pick corners by how controls interact, treat sampled checks as screens, prefer a probe to an estimate.
- **Measured on the model vs on the part**: the evidence pack and the receipt now say which kind of `measured` a value is; the receipt's ± dimension bands apply to real-world dimensions, not kernel output.
- **Triggering**: the first behavioral run showed the skills helping when they load and often not loading on short asks ("just confirm it's ready to print", "quick 404 page", "one HTML landing page"). `design-review`, `software-design`, `print-production` and `brief-to-live-product` descriptions now claim those asks with a tie-break between review and print orders; 5 trigger queries added.
- **brief-to-live-product**: when it stops at a gate, it shows all six stages with status and the next gate's condition, with the evidence table in the reply.
- **Evals**: graded cases `brief-to-live-shelf` (7 checks), `evidence-pack-bracket` (6 checks) and `configurator-corner` (5 checks), tasks live-01…04 and evidence-01…02, 8 trigger queries. Behavioral results in `docs/EVAL-RESULTS.md`.

## v0.5 — Robotics — 2026-12-10

- **New skills `robot-design` and `robot-software`** (shared with the Claude edition v0.6.0): robots as products (mission profile, package with torque calculations, actuator classes, motion DNA, safety case naming the current standards, HRI rules, one-joint-first prototyping) and the stack (ROS 2 LTS, stop chain outside the policy, canonical URDF from CAD with `references/cad-to-description.md`, simulation, sim-to-real, LeRobot data, policy ladder, Jetson deployment). Dated, tagged numbers in `robot-design/references/stack-2026.md`.
- Director routes robots; receipt gains a robot check list; AI-use disclosure uses the EU transparency Code of Practice labels; EN 301 549 v4.1.1 baseline note; DTCG 2025.10; OpenSCAD 2026.11 note.
- Evals: graded case `companion-robot-package`, tasks robot-01…04, 8 trigger queries.

## v0.4 — Design Receipts — 2026-11-20

- **Design Receipt** (`design-core/references/design-receipt.md`, "Neuraldeep Design Receipt v1"): checks with method, result and threshold; decisions with traces and confidence labels; a mandatory Not-done list; tagged research; a per-artifact AI-use disclosure; one next validation. Required by every handoff.
- **New skill `design-review`**: critique-only entry for existing work (any file, URL or AI-tool export); measures first, six lenses, prioritised fixes, review receipt without guessing provenance or claiming certification.
- Evals: graded case `review-with-receipt`, tasks review-01…03, 5 trigger queries. Skill bodies shared with the Claude edition v0.5.0.

## v0.3.1 — Print path inspected — 2026-11-08

- **3DJ capability reference** (`create-model/references/capabilities.md`): catalogue re-observed on 2026-11-08. `cad_validate_script` now builds and measures in the isolated kernel (with an optional PNG preview); `cad_render_views`, `cad_check_assembly`, `cad_export_model` (STL/STEP/GLB/ZIP with a download URL), `cad_save_model`, `cad_import_model`, `compose_design_brief` and `openscad_compile_model` are advertised live. The 2026-10-11 baseline is kept as history. Account tools were not executed; discovery at run time still decides.
- **create-model**: the Replicad path now runs validate → render → assembly check → export/save, with the "no file until the export URL returns" rule kept; explicit no-connector fallback.
- **interactive-3d-print-design, parametric-printable-surfaces, print-production**: descriptions now say when to trigger and when not to; each links to the shared process (`3d-object-design` → design-core) so depth, lean delivery and the reduction pass apply; explicit relative paths replace "the companion 3DJ skill"; a parameter-map table and a handoff shape added; no-connector fallbacks stated.
- **3d-object-design** and `docs/NEURALDEEP-INTEGRATIONS.md`: the optional 3dj.app mention names the view, assembly and export tools for the "review the actual model" step.
- **Validator** (`scripts/build_plugin.py`): explicit checks with messages instead of bare asserts; checks description length, relative references inside skills, every eval case (case.yaml name, prompt, grader frontmatter), task and trigger-query skill names, a trigger query for every skill, and a changelog entry for the manifest version.
- **Evals**: graded case `acoustic-tile-honesty` (6 checks), tasks print-01…04, 8 trigger queries for the four print skills. Structural checks pass; no behavioral run yet.
- **Inspection** (no change needed): every contrast ratio claimed in `house-style.md` recomputed with the WCAG 2.x formula and found correct to one decimal; every relative reference in the skills resolves; all descriptions are under 1,024 characters.

## v0.3 — Lean and clean — 2026-11-05

- **House style** (`design-core/references/house-style.md`): Neuraldeep's lean and clean philosophy in two layers. *Lean delivery* always: answer first, artifacts not essays, one next step, response budgets per depth (Rapid ≤ 400 words, Standard ≤ 1,200 plus tables), subtract before you add, targeted revisions stay targeted. *Clean default character* only when a brief has no brand of its own: one ink, one paper, one accent; whitespace as structure; two type weights; one-line copy; honest surfaces; anti-principles and starter tokens (light and dark, AA contrast computed) derived from neuraldeep.net. Evidence, owner intent and inference are tagged separately; branded work stays style-agnostic.
- **Reduction pass** in every specialist skill and in the director's cross-medium critique.
- **software-design**: lean system defaults, a copy section, dark-theme render check. **design-core**: targeted-revision rule, depth budgets, learning capture pointer kept. **3d-object-design**: production evidence retained; reduction pass added.
- **Evals**: graded case `lean-unbranded-landing` (9 checks), tasks lean-01…04, 6 trigger queries. Not yet run against a model.
- Skill bodies are shared with the Claude edition (`NeuralDEEPnet/claude-design-skills` v0.4.0); the 3D skill keeps the 3dj.app connector wording here.

## v0.2 — 2026-10-28

- **Depth modes** in design-core (Rapid / Standard / Full) so quick asks don't get a 13-stage document, while DNA and real-output review always survive.
- **Templates** for brief, research log, inspiration panel, user panel, DNA, concept card, senior review, synthesis, handoff (`design-core/references/templates.md`).
- **Specialists load design-core explicitly** (relative path) with a compact fallback sequence, so Codex doesn't skip the shared process.
- **Concrete checks**: WCAG 2.2 AA numbers and Core Web Vitals (software), flash/caption rules and UI duration tiers (motion), FDM/SLA/moulding rules (3D), comfort and frame-time budgets (virtual worlds), crop/size checks and identity-mark rules (image).
- **Evidence tags** `[evidence] [opinion] [trend] [inspiration] [inference]` and a "design implications" close for research.
- **Director** routing table (incl. logo/identity and packaging), dependency sequencing, handoff block, cross-medium critique.
- **Optional Neuraldeep integrations** named at the right production steps (SketchMonkey for images/video, 3dj.app for CAD/print/blockouts), each with generic alternatives.
- **Descriptions** rewritten with natural trigger phrases and clearer exclusions.
- **Evals**: 3 graded cases, 3 new tasks, 14 trigger queries; results in `docs/EVAL-RESULTS.md`.

## v0.1

- Studio foundation: design-director, design-core and five specialist skills.
