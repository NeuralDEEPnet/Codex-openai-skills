# Worked example: geometry evidence on a real part

A real run of stages 2 and 3 of `brief-to-live-product`, plus the checks behind stages 4 and 5, on one small part. It is kept with its failures. It shows what the receipt's geometry rows look like when tools fill them, and why "it builds" is not a gate.

**Part:** curtain lift riser hook. A C-clip snaps sideways onto a curtain rod and carries the curtain ring from an eyelet above it. **Source:** the public `curtain-lift-hook` starter of the 3dj.app connector. **Tools:** `cad_validate_script`, `cad_render_views`, `cad_check_assembly`, `cad_compare_revisions`, `cad_get_configurator`, `compose_design_brief`. All are public and need no account. Run 2026-12-10. **Not run:** export, save, publish, image generation, slicing, printing.

## What happened

| Rev | Change | Bounding box (mm) | Mass PLA | Min wall (mm) | Verdict | Caught by |
|---|---|---|---|---|---|---|
| A | starter as published | 28.5 × 62.9 × **24.0** | 10.14 g | **0.66** | rejected | height disagreed with the width parameter; the view showed why |
| B | Z offsets removed, brace cleared from the bore | 26.5 × 62.9 × 16.0 | 7.29 g | **0.66** | one check failing | thin-wall view located it at the throat lips |
| C | round lips added at the throat | 26.5 × 62.9 × 16.0 | 7.45 g | **0.17** | rejected, reverted to B | re-measuring after the fix |
| D | throat cut as a wedge through the rod axis | 24.4 × 62.9 × 16.0 | 7.08 g | 3.18 | passes at defaults, wrong at one corner | the rod modelled as a part: **37.8 mm³** interference |
| E | bore cut last, from everything; lift minimum raised to 30 mm | 24.4 × 62.9 × 16.0 | 7.08 g | 3.18 | accepted for a fit coupon | |

Every revision built as one closed body that fits the bed. All figures are kernel measurements of the model, not of a printed part.

**A: a part can pass every yes/no check and be wrong.** Valid, one body, closed, fits the bed. Bracket width is 16 mm and the part measured 24 mm tall. The view showed the arm and brace sitting 8 mm above the clip, because the script lifted boxes that already rest on Z = 0.

![Revision A: arm and brace float above the clip](rev-a-iso-overhangs.png)

**B: locate a failing check before acting on the hint.** Alignment fixed: height equals the width parameter and mass falls 28 %. Minimum wall still fails at 0.66 mm. The thin-wall view put it at the throat lips: not a wall, but a knife edge where a flat-sided cut met the ring. The tool's hint, "raise the wall parameter", would not have fixed it.

![Revision B: aligned, with the knife edge at the throat lip in red](rev-b-iso-thin-walls.png)

**C: a fix is a new revision.** Cylinders added to blunt the lips left 0.17 mm slivers. Re-measured, rejected, reverted.

**D: change the construction, not the symptom.** The throat is now a wedge whose faces pass through the rod axis, so each lip ends square to the ring. Minimum wall goes from 0.66 to 3.18 mm and now tracks the wall parameter (3.2).

**D to E: a corner can pass every number and still be wrong.** At rod 35 / lift 15 / wall 2 / eyelet 10 the validation passed: one closed body, minimum wall 1.98 mm, fits the bed. The top view showed the eyelet running into the clip.

![Revision D at rod 35, lift 15, wall 2, eyelet 10: the eyelet runs into the clip](rev-d-corner-top.png)

An estimate from the parameters said 1.3 mm of material was left between the bore and the eyelet hole. A probe disagreed. Intersecting the part with a thin sliver along that line measured 2.0 mm of material, starting 0.68 mm *inside* the bore: the eyelet boss was reaching into the rod's space. With the rod modelled as a second part, the assembly check turned that into a number: 37.8 mm³ of interference. The estimate was wrong, the measurement was right, and no wall check could have seen it.

Revision E cuts the bore last, from everything, so no feature can reach into the rod's space. It also raises the lift minimum from 15 to 30 mm: by calculation the eyelet hole needs about 28 mm of lift to clear the clip by one wall at the largest rod, wall and eyelet.

![Revision E at defaults: every face at or above 1.2 mm](rev-e-iso-thin-walls.png)

## Receipt rows (revision E)

**Geometry source:** `rev-e.replicad.js` · **Built with:** 3dj.app kernel tools, 2026-12-10 · every row re-run on E

| Check | Method | Result | Threshold | Pass | Confidence |
|---|---|---|---|---|---|
| Bounding box | `cad_validate_script` | 24.37 × 62.87 × 16.00 mm | fits 220 × 220 × 250 | yes | measured on the model |
| Driven dimensions vs parameters | bounding box and wall figure against the parameters | height 16.00 = width 16; length 62.87 against 62.90 from rod, wall, lift and eyelet; wall 3.18 against 3.2 | within 0.05 mm (curve faceting) | yes | measured on the model |
| Volume · mass (PLA 1.24 g/cm³) | kernel | 5,711.8 mm³ · 7.08 g | | | measured on the model |
| Bodies · closed mesh | kernel | 1 · closed | 1 · closed | yes | measured on the model |
| Minimum section | kernel wall figure (ray-sampled) and thin-wall views: iso, top, front, right | 3.18 mm; no red or amber face | ≥ 0.8 mm, 1.2 mm recommended | yes | measured on the model; views observed |
| Overhangs | kernel, printed flat on the C profile | 0 % of surface beyond 45° | ≤ 45° unsupported | yes | measured on the model |
| Rod space clear | rod as a reference part, `cad_check_assembly` | 0.00 mm³, touching, at defaults and at rod 35 / lift 30 with wall 2 and wall 6 | 0.00 mm³ | yes | measured on the model |
| Corners | `cad_compare_revisions` on parameter pairs | 8 of 32 built, table below | closed, fits, wall ≥ 0.8 mm, dimensions track parameters | yes | measured on the model |
| Fit on the real rod | | not measured; bore equals rod diameter, zero clearance by construction | snaps on, stays on | | assumed |

| Rod / lift / width / wall / eyelet | Bounding box (mm) | Mass PLA | Min wall (mm) |
|---|---|---|---|
| 35 / 30 / 30 / 2 / 10 | 38.38 × 56.49 × 30.00 | 12.42 g | 1.98 |
| 35 / 30 / 30 / 6 / 10 | 47.04 × 64.48 × 30.00 | 35.10 g | 5.98 |
| 10 / 30 / 10 / 2 / 3 | 14.12 × 40.48 × 10.00 | 1.69 g | 1.98 |
| 10 / 30 / 10 / 6 / 10 | 26.27 × 51.97 × 10.00 | 7.40 g | 5.98 |
| 35 / 100 / 30 / 2 / 10 | 38.38 × 126.49 × 30.00 | 17.62 g | 1.98 |
| 35 / 100 / 30 / 6 / 10 | 47.04 × 134.47 × 30.00 | 51.27 g | 5.98 |
| 10 / 100 / 10 / 2 / 3 | 14.12 × 110.48 × 10.00 | 3.42 g | 1.98 |
| 10 / 100 / 10 / 6 / 10 | 26.27 × 121.97 × 10.00 | 12.61 g | 5.98 |

All eight: one closed body, fits the bed, 0 % overhang.

**Stages 4 and 5, checks only.** `compose_design_brief` returned a render brief that carries the measured envelope (24.4 × 62.9 × 16.0 mm), the effective parameters and the negatives ("no fillets or chamfers the model does not have"). It also carried a control flag, `Show rod=false`, which has to be edited out before any image tool sees it. No image was generated. `cad_get_configurator` returned the control schema: the script's six parameters with the ranges above, step sizes the tool added (0.5, 1, 0.5, 0.1 and 0.5 mm), no joints, and the embed imports. Nothing was published and there is no URL.

**Files that exist:** `rev-b.replicad.js`, `rev-d.replicad.js` (kept to reproduce the defects), `rev-e.replicad.js` (accepted), and six PNG views in this folder. **Files that do not:** STL, STEP, GLB, any product image, any published page.

### Not done
- 24 of the 32 corners were not built and no intermediate values were swept. The eight were chosen for the pairs that interact: a large rod with a short lift and a large eyelet, a thin wall with a long arm.
- Rod interference was checked at three parameter sets, not at every corner.
- The kernel's wall figure is ray-sampled. It is a screen, not a guarantee: it reported 1.98 mm at a corner where the part could not be used.
- No export, slicer inspection or print. Snap force, retention on the rod, hanging load and creep in PLA or PETG are untested. At wall 2 / lift 100 the arm is a 2 mm strip 100 mm long; its stiffness is unknown.
- Bore equals rod diameter. Real rods vary and printed holes come out small; the coupon decides the clearance.
- No image was generated, no configurator was published, and the stage 6 handoff was not exercised.
- Evidence from revisions A to D was not carried over.

### AI use
| Step | How made | Tools | Reviewed by |
|---|---|---|---|
| Revision A script | published starter | 3dj.app | |
| Revisions B to E, probe and rod check | AI-written | Claude with the 3dj.app kernel tools | agent only; no human review yet |

### Next validation
Print revision E at rod 18 / lift 30 / width 10 in the intended filament and snap it onto the real rod. That decides bore clearance and throat opening before anything else is built.

*Geometry diagnostics, not a structural or safety certification.*
