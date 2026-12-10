# Worked example — geometry evidence on a real part

A real run of stages 2–3 of `brief-to-live-product` (parametric geometry, then geometry evidence) on one small part, kept with its failures. It exists to show what the evidence rows look like when filled from tool output, and why "it builds" is not a gate.

**Part:** curtain lift riser hook — a C-clip that snaps over a curtain rod and raises the hanging point. **Source:** the public `curtain-lift-hook` starter from the 3dj.app connector. **Tools:** `cad_validate_script` and `cad_render_views` (public, no account), run 2026-12-10. **Not run:** export, save, configurator publish, imagery, any print.

## What happened

| Rev | Change | Built | Bounding box (mm) | Mass PLA | Min wall | Overhang fraction | Verdict |
|---|---|---|---|---|---|---|---|
| A | starter as published, defaults | 1 closed body | 28.5 × 62.9 × **24.0** | 10.14 g | **0.66 mm** | 0.039 | rejected |
| B | Z offsets removed; brace cleared from bore | 1 closed body | 26.5 × 62.9 × 16.0 | 7.29 g | **0.66 mm** | 0.000 | accepted for a fit coupon, one check failing |
| C | round lips added at the throat | 1 closed body | 26.5 × 62.9 × 16.0 | 7.45 g | **0.17 mm** | 0.000 | rejected, reverted to B |

All values `measured` by the OpenCascade kernel through `cad_validate_script`.

**Revision A passed every yes/no check a careless reviewer would stop at** — valid, one body, closed, fits the bed — and was wrong. Two things caught it:

1. *A measured number disagreed with the parameter that should drive it.* Bracket width is 16 mm; the part measured 24 mm tall. 
2. *The view showed why.* The arm and brace sit 8 mm above the clip (`rev-a-iso-overhangs.png`), because the script lifted boxes that already rest on Z = 0.

![Revision A: arm and brace float above the clip](rev-a-iso-overhangs.png)

**Revision B** fixes the alignment: height equals the width parameter, overhang fraction drops to zero, mass falls 28 %. The minimum-wall check still fails at 0.66 mm. The thin-wall view locates it: not a wall at all, but a knife edge where the flat throat cut meets the ring (red, `rev-b-iso-thin-walls.png`). The tool's remediation hint — "raise the wall parameter" — would not have fixed it; the view overruled the hint.

![Revision B: aligned, with the knife edge at the throat lip in red](rev-b-iso-thin-walls.png)

**Revision C** tried to blunt the lips with added cylinders and made the thinnest section worse (0.17 mm slivers). A fix is a new revision and gets re-measured like any other; this one was reverted.

## Receipt rows (revision B)

**Geometry source:** `rev-b.replicad.js` · **Built with:** 3dj.app `cad_validate_script` / `cad_render_views`, 2026-12-10

| Check | Method | Result | Threshold | Pass | Confidence |
|---|---|---|---|---|---|
| Bounding box | kernel | 26.46 × 62.87 × 16.00 mm | fits 220 × 220 × 250 | yes | measured |
| Height vs driving parameter | kernel bbox vs `Bracket width` | 16.00 vs 16 | equal | yes | measured |
| Volume · mass (PLA 1.24 g/cm³) | kernel | 5,880.6 mm³ · 7.29 g | — | — | measured |
| Bodies · closed mesh | kernel | 1 · closed | 1 · closed | yes | measured |
| Minimum section | kernel print check + thin-wall view | 0.66 mm at the throat lips | ≥ 0.8 mm | **no** | measured, located by view (observed) |
| Overhangs | kernel print check, printed flat on the C profile | fraction 0.000 | ≤ 45° unsupported | yes | measured |
| Extreme: rod 35 / lift 100 / width 30 / wall 2 / eyelet 10 | kernel, revision B | 39.9 × 126.5 × 30.0 mm, 17.79 g, closed, min section **0.63 mm** | build, closed, fit, ≥ 0.8 mm | **no** (same lip edge) | measured |
| Extreme: rod 10 / lift 15 / width 10 / wall 6 / eyelet 10 | kernel, revision B | 29.3 × 37.0 × 10.0 mm, 6.32 g, closed, min section 2.01 mm | build, closed, fit, ≥ 0.8 mm | yes | measured |
| Rod fit (18 mm bore on the real rod) | — | not measured | snap on, stay on | — | assumed |

**Views inspected:** iso and top, overhang and thin-wall highlights. Front, right and section: not rendered.
**Files that exist:** the script and four PNG views in this folder. **Files that do not:** STL, STEP, GLB — nothing was exported.

### Not done
- Only two corner combinations of the five parameters were built on revision B; the rest of the range is untested. One of the two fails the minimum-section check, so the current ranges are not safe to expose in a configurator.
- The same extremes had first been run on revision A and "passed" there apart from the Z-offset defect (45 mm tall at 30 mm width; 15 mm at 10 mm) — evidence from A was discarded, not carried over.
- Throat-lip knife edge is unresolved. Next revision: radius the lips in the 2D profile before extruding, then re-measure.
- No export, no slicer inspection, no print. Snap force, rod retention, hanging load and PETG vs PLA are all untested.
- No imagery or configurator was produced, so stages 4–5 of the pipeline were not exercised here.

### AI use
| Step | How made | Tools | Reviewed by |
|---|---|---|---|
| Revision A script | published starter | 3dj.app | — |
| Revisions B, C | AI-edited | Claude via 3dj.app kernel | agent only; no human review yet |

### Next validation
Print revision B's clip ring alone (lift 15 mm) in the intended filament and snap it on the real rod: decides bore clearance and whether the lips need the radius before anything else is built.

*Geometry diagnostics, not a structural or safety certification.*
