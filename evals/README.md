# Design Studio evals

## What's here

- `tasks.jsonl` — the broad prompt suite (one line per task, no graders).
- `cases/<name>/` — graded cases in the `claude plugin eval` layout: `prompt.md`, `case.yaml`, and one verifiable statement per file in `graders/`. Run them by hand (with and without the skill) or with `claude plugin eval`.
- `trigger-evals.json` — should/shouldn't-trigger queries per skill, including near-misses, for tuning `description` fields.

Results from the v0.2 and v0.3 runs are in `../docs/EVAL-RESULTS.md`. The v0.3.1 case `acoustic-tile-honesty` tests the print path: editable parametric source, an honest export statement, numeric FDM checks, a concrete keyhole mount, and no invented absorption figures. The v0.5.0 cases `brief-to-live-shelf`, `evidence-pack-bracket` and `configurator-corner` test the product pipeline: gates in order, an evidence table with confidence labels, no readiness claim from source alone, and no published configurator until the parameter corners where controls interact and the mating part were checked. `python scripts/build_plugin.py` validates the layout of everything in this directory. The v0.3 case `lean-unbranded-landing` tests the house style: Rapid depth stated, clean default character adopted and declared, one accent and one type family, light and dark at AA, reduction pass named, response under 400 words, honest render statement.

These evals test whether the skills produce disciplined design behavior rather than stylish prose.

## Evaluation approach

Run each task:
1. without the relevant skill,
2. with the relevant skill,
3. compare outputs blind where possible.

## Rubric

Assess whether the response:
- correctly frames the brief,
- identifies unknowns without stalling,
- builds a plausible user panel without fabricating research,
- distinguishes evidence from inspiration,
- defines usable design DNA,
- explores genuinely distinct concepts,
- performs multi-lens critique,
- makes a reasoned synthesis,
- chooses an appropriate prototype,
- evaluates the real artifact when available,
- addresses accessibility/responsibility,
- addresses feasibility/performance/manufacturing,
- maintains cross-medium coherence,
- produces an actionable handoff.

Avoid collapsing this into a single aesthetic score. Record concrete wins, misses, and regressions.

## Regression rule

If a skill change improves one showcase example but degrades several unrelated tasks, do not merge it without narrowing the instruction.
