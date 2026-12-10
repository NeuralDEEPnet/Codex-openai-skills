# Learning log

## 2026-10-11 — candidate practices
Source: explicit founder corrections across recent design work; no client artifacts copied.
Observation: export fidelity, missing fit measurements, oversized printer parts and archive-only handoffs reduced usefulness.
Scope: physical/print design, with process scaling in design-core.
Rule: inspect exports, verify interfaces and provide visible previews.
Evals: 3d-04, 3d-05, core-03, core-04.
Outcome: structural checks pending; behavioral evaluation pending.
Status: candidate; do not describe as physically validated.

## 2026-12-10 — "it builds" passed a visibly wrong part
Source: first real run of the 3dj.app public tools on a published starter (`docs/examples/curtain-hook/`); no client artifacts.
Observation: the starter returned valid, one closed body, fits bed — while the arm sat 8 mm above the clip. Caught by a measured height (24 mm) disagreeing with its driving parameter (16 mm) and by the view. The minimum-section failure was a knife edge that the tool's "raise the wall" hint would not fix; an attempted fix made it worse and was reverted. Extremes had been run on the defective revision only.
Scope: brief-to-live-product, evidence pack, create-model capability notes.
Rule: compare measured dimensions with driving parameters; locate a failing check in a highlighted view before acting on a remediation hint; a fix is a new revision that is re-measured; evidence does not carry across revisions.
Evals: live-03, evidence-02.
Outcome: structural checks pass; rules derived from one run, behavioral evaluation pending.
Status: candidate.

## 2026-12-10 — a corner passed every number and was wrong; skills not loading on short asks
Source: the same worked example taken to revisions D and E with the public kernel tools, and the first behavioral eval run of this branch (`claude plugin eval`, with/without ablation); no client artifacts.
Observation: at rod 35 mm and lift 15 mm the hook was one closed body, fit the bed and had a 1.98 mm minimum wall, yet the top view showed the eyelet in the clip and an assembly check with the rod measured 37.8 mm³ of interference. My own estimate of the web there (1.3 mm) was wrong; a probe measured 2.0 mm starting inside the bore. In the eval run the skills raised scores where they loaded and often did not load on short, confident asks.
Scope: evidence pack, design receipt, brief-to-live-product, design-review, software-design, print-production descriptions.
Rule: model the mating part as a reference body and check interference; choose corners by interaction and narrow ranges rather than ship a bad control; sampled checks are screens and a probe beats an estimate; say whether `measured` is on the model or on the part; descriptions claim short readiness checks and one-file pages explicitly.
Evals: configurator-corner, live-04, 5 trigger queries.
Outcome: see `docs/EVAL-RESULTS.md`.
Status: candidate.

## 2026-11-08 — print path: stale tool knowledge and untriggered skills
Source: repository inspection against the live 3DJ connector catalogue; no client artifacts.
Observation: `capabilities.md` described `cad_validate_script` as syntax-only and the OpenSCAD tools as undeployed, while the live catalogue advertised kernel builds, renders, assembly checks and exports — so an agent following the skill would under-use real tools or misdescribe them. The four print skills had no trigger guidance, no link to the shared process, and no evals.
Scope: create-model, print-production, parametric-printable-surfaces, interactive-3d-print-design.
Rule: a tool reference carries the date it was observed; the skill follows the latest observation and the live description wins at run time. Every skill gets should/shouldn't trigger queries, and the validator fails when one is missing.
Evals: acoustic-tile-honesty, print-01…04, 8 trigger queries.
Outcome: structural checks pass; behavioral evaluation pending.
Status: candidate.

## 2026-11-05 — house style: lean and clean
Source: owner request to embody the neuraldeep.net lean and clean philosophy; site observed directly (colours, type, copy). No client artifacts.
Observation: outputs drifted long (process narration around small asks) and visually generic (second accents, card borders everywhere, template hero stacks) when a brief had no brand.
Scope: all media; design-core and every specialist.
Rule: lean delivery always (answer first, budgets per depth, reduction pass, one next step); clean default character only for unbranded briefs, never overriding a client identity.
Affected: design-core/references/house-style.md, every SKILL.md (reduction pass), software-design (lean defaults, copy).
Evals: lean-unbranded-landing, lean-01…04, trigger queries.
Outcome: structural checks pass; graded case 0.93 with the final text vs 0.37 without over 6 runs each (Claude edition run, Sonnet, directional).
Status: tested.
