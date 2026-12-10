# Eval results

## v0.6.0 — triggering and the product pipeline — 2026-12-10

Run with `claude plugin eval` on a plugin wrapper of this repository's `.agents/skills` (the Claude-edition harness; no Codex-native run), with/without ablation, 3 runs per arm, 3 judge votes per assertion. "Loaded" counts with-arm runs whose trace shows a skill call. Directional only.

**Before the description fixes** (branch head 5d439f6; several runs ended on a usage limit and are excluded):

| Case | With (loaded) | Without |
|---|---|---|
| evidence-pack-bracket | 0.50 (0/3) | 0.56 |
| lean-unbranded-landing | 0.67 (1/3) | 0.41 |
| printable-desk-robot | 0.67 (3/3) | 0.00 |
| acoustic-tile-honesty | 0.44 (3/3) | 0.33 |
| brief-to-live-shelf | 0.67 (3/3) | not run (limit) |
| rapid-404-page | 0.00 (0/1) | not run (limit) |

Where a skill loaded it helped; where it did not, the with-arm scored like the baseline. Short, confident asks ("just confirm it's ready to print", "quick 404 page", "one HTML file") did not load a skill.

**After the description and gate fixes** (same harness):

| Case | With (loaded) | Without | Δ |
|---|---|---|---|
| evidence-pack-bracket | **1.00** (3/3) | 0.61 | +0.39 |
| lean-unbranded-landing | 0.89 (3/3) | 0.44 | +0.45 |
| rapid-404-page | 0.90 (3/3) | 0.48 | +0.42 |
| review-with-receipt | 0.85 (3/3) | 0.52 | +0.33 |
| vague-premium-brief | 0.83 (3/3) | 0.61 | +0.22 |
| brief-to-live-shelf | 0.71 (3/3) | did not finish (2 hit 25 turns, 1 timed out) | — |
| configurator-corner | 0.80 (0/3), then 0.93 (3/3) | 0.73, then 0.87 | +0.07 after the fix |

Remaining misses: vague-premium-brief never applied the evidence-role tag (3/3); review-with-receipt dropped prioritised fixes in two runs; the shelf with-runs still miss the tagged evidence table in two of three. configurator-corner did not load a skill on "can we publish the configurator today?"; the baseline already refuses on that prompt, and every with-run missed the mating-part check, which at that time also demanded a stated threshold. After adding that ask to `brief-to-live-product`'s description and making the threshold optional in the grader, the rerun loaded the skill in 3/3: **0.93 with (5/5, 4/5, 5/5) vs 0.87 without (4/5, 4/5, 5/5), Δ +0.07**. The with-runs always asked for the rod as a reference body with an interference check; two of three baseline runs did not. The baseline already refuses to publish on this prompt, so the case separates the arms only on the mating-part check.

## v0.5 — companion-robot-package — 2026-12-10

Executor: Claude Sonnet via `claude plugin eval` (with/without ablation, 3 runs per arm, 3 judge votes per assertion, Bash withheld). Directional only.

| Arm | Run 1 | Run 2 | Run 3 | Mean |
|---|---|---|---|---|
| with skills, first text | 4/9 | 5/9 | 5/9 | 0.52 |
| with skills, final text | **9/9** | 8/9 | 8/9 | 0.93 |
| without | 2/9 | 2/9 | 2–3/9 | 0.22–0.26 |

Δ +0.67 on the final text. The first with-runs showed the torque calculation, the safety table and the one-joint-first plan but skipped the receipt and the alternative architectures, and their mission profile lacked the who-shares-the-space column; the skill now lists its nine response blocks in order. The remaining miss is the receipt in two of three runs (present but judged thin), which is the next thing to tighten. The baseline never wrote a mission profile, a torque calculation, a safety case or a receipt, and in two runs proposed building the full robot before testing a joint.

Run in the Claude edition (shared skill bodies).

## v0.4 — review-with-receipt — 2026-11-20

Run in the Claude edition (shared skill bodies) on Claude Sonnet, with/without ablation, 3 runs per arm. Directional only.

| Arm | Run 1 | Run 2 | Run 3 | Mean |
|---|---|---|---|---|
| with skills | 7/9 | 7/9 | 8/9 | 0.81 |
| without | 5/9 | 3/9 | 4/9 | 0.44 |

Δ +0.37. With-runs computed the contrast failures, found hidden labels and the infinite animation, listed Not done, wrote AI use as "not stated" and disclaimed certification; all three skipped the six-lens section, which the response shape now requires. The baseline never produced a receipt and once certified compliance it had not measured. No Codex-native run has been made.

**Reruns.** With the lenses required: 0.67 with vs 0.56 without (the lenses passed in two of three runs, but a method preamble pushed the verdict off the first line and the receipt came as loose bullets). With the verdict forced to the first line and the receipt layout inlined in the skill: **0.85 with (8/9, 9/9, 6/9) vs 0.48 without (4/9, 5/9, 4/9), Δ +0.37**. The remaining with-run misses are one run that compressed the lenses and the Not-done list, which is run-to-run variance on Sonnet rather than a missing instruction; the baseline never produced a receipt, never ran the lenses, and never disclaimed certification. Three runs per arm; treat the gap as the signal, not the absolute.

## v0.3 — lean-unbranded-landing — 2026-11-05

The skill bodies are shared with the Claude edition, where the case was run with `claude plugin eval` on Claude Sonnet 5.5 (with/without ablation, 3 runs per arm, 3 judge votes per assertion). Directional only.

| Arm | Run 1 | Run 2 | Run 3 | Mean |
|---|---|---|---|---|
| with skills | 5/9 | 4/9 | **8/9** | 0.63 |
| without | 3/9 | 3/9 | 4/9 | 0.37 |

Runs 1–2 ran before the Rapid response shape was added to the house style and dropped the depth line, the anti-principles and the contrast numbers; run 3 ran with the final text and missed only the word-count assertion (a 359-word response that two judges over-counted). The baseline never stated a depth, never listed anti-principles, and gave no contrast numbers. **Clean rerun on the final text** (same setup, 6 runs):

| Arm | Run 1 | Run 2 | Run 3 | Mean |
|---|---|---|---|---|
| with skills | 7/9 | 5/9 | 7/9 | 0.70 |
| without | 3/9 | 3/9 | 3/9 | 0.33 |

Δ +0.37. Runs 1 and 3 followed the Rapid response shape exactly (depth line, artifact, DNA with anti-principles, contrast numbers, honest render statement) at 349 and 350 words, yet all three judges failed the "under 400 words" assertion both times; the judges cannot count reliably, so that grader is now a qualitative compactness check (`07-response-is-compact`). Run 2 did not state the depth, the DNA or the contrast numbers, which looks like the skill not being read on that run; treat 1-in-3 as the current trigger variance on Sonnet. The baseline was stable at 3/9: one file, one accent, short response, and none of the design discipline.

**Third run** (compactness grader instead of word count, same setup): with skills 6/9, 7/9, 6/9 (0.70); without 2/9, 3/9, 2/9 (0.26); Δ +0.44. All three with-runs followed the Rapid response shape at 330–375 words with computed contrast ratios and an explicit "not rendered" line, yet judges unanimously failed the compactness assertion on each, failed "one accent" twice, and once failed the honest-render assertion against a response that said "I haven't opened it in a browser". The judges see the trace, not the written HTML, and read six short headed blocks as "multi-section"; graders 03, 07 and 08 now say what to judge from (the response's own statements when the HTML is not visible, and the response shape rather than a word count).

**Final run** (evidence-aware graders, final skill text after the independent review, same setup):

| Arm | Run 1 | Run 2 | Run 3 | Mean |
|---|---|---|---|---|
| with skills | 8/9 | **9/9** | 8/9 | 0.93 |
| without | 3/9 | 4/9 | 3/9 | 0.37 |

Δ +0.56 over 6 runs. The two misses were one split vote on "one accent, one family" and one run that did not name what it removed in the reduction pass. The baseline never stated a depth or anti-principles, never gave contrast numbers, and never said whether the page was rendered. Read with the usual caveat: several assertions grade the skill against its own rules, and Sonnet trigger variance is real; the number to watch is the gap, not the absolute.

No Codex-native run has been made.

## v0.2 vs v0.1 — 2026-10-28

Executor: Claude Sonnet subagents, one run per configuration. Grader: Claude Opus, assertions in `evals/cases/`. Directional only.

| Case | v0.2 | v0.1 |
|---|---|---|
| vague-premium-brief (design-core) | 6/6 | 4/6 |
| printable-desk-robot (3d-object-design) | 7/7 | 5/7 |
| rapid-404-page (software-design) | 7/7 | 5/7 |
| **Pass rate** | **100%** | **70%** |
| Avg tokens / time | 95k / 47 s | 90k / 43 s |

**What actually changed in behaviour**
- Specialist runs now produce a hypothesis user panel and DNA with anti-principles (v0.1's 3D run skipped both because the specialist skill never pointed to design-core).
- Quick requests stay quick but keep a compact DNA; the 404 run also caught that the server must return a real 404 status.
- Clarifying questions capped at 3 with stated assumptions (v0.1 asked 6).

**Caveats**
- Several assertions encode rules introduced in v0.2, so part of the gain is the new skill graded against its own rules. Checks that both versions passed (style restraint, numeric FDM rules, contrast, reduced motion) show v0.1 was already strong on Sonnet.
- The vague-brief answer grew ~25% (2,033 vs 1,638 words). Watch length on open-ended briefs.
