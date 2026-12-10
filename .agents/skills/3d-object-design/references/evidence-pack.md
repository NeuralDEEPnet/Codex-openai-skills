# Geometry evidence pack

The 3D-object section of the Design Receipt (`../../design-core/references/design-receipt.md`). The receipt says *that* geometry is checked; this file says *how to fill those rows* so a reviewer can audit them. It replaces "should print fine" with a table.

One rule governs it: **every row names where its value came from**, using the receipt's confidence labels and never upgrading one.

| Label | For geometry it means | Allowed basis |
|---|---|---|
| `measured` | computed from the actual built geometry | CAD-kernel or mesh-tool output, slicer report, caliper reading — tool and date named |
| `observed` | seen on a real render of the built model, a print, or the part in hand | views rendered from the geometry (not a generated image), a photo of the print |
| `inferred` | reasoned from the source, a datasheet, or convention | reading a dimension off a script without building it; a standard clearance |
| `assumed` | unverified, awaiting confirmation | the user's unmeasured mating dimension, a guessed component size |

A dimension read from source code is `inferred`, not `measured`. A generated product image is never `observed` evidence about the part. A closed mesh does not make a fit tested: fit, load, heat, acoustic, wear and safety claims that nobody tested go in the receipt's **Not done** list, each with the test that would settle it.

## Rows for the receipt's Checks table

```markdown
**Geometry source:** <script / file + revision> · **Built with:** <tool + date, or "not built here">

| Check | Method | Result | Threshold | Pass | Confidence |
|---|---|---|---|---|---|
| Bounding box (mm) | <kernel / mesh tool> | | fits <printer> envelope | | measured / not run |
| Each driven dimension vs its parameter | bbox vs parameter value | | equal within tolerance | | |
| Volume · mass in <material> | | | — | | |
| Bodies · closed mesh | | | 0 open, 0 non-manifold edges | | |
| Minimum section (located in a thin-wall view) | | | ≥ process minimum (FDM 0.8 mm; 1.2 mm recommended) | | |
| Overhangs · longest bridge | | | ≤ 45° unsupported | | |
| Assembly: interference · min clearance | | | 0.00 mm³ · ≥ design clearance | | |
| Joint sweep (range, first collision) | | | no collision in range | | |
| Mating interface dimensions | | | matches the real mating part | | assumed until measured on it |

**Views inspected:** front · top · right · iso · section — or "none; description only"
**Files that exist:** <format + how obtained> · **Files that do not:** <…>
**First physical test:** <the one coupon or print to make first, and what it decides>
```

Every row belongs to one revision: when the geometry changes, rows not re-run are marked "not re-run on <rev>" and listed under Not done. A worked example with a rejected revision, a failing check and a reverted fix is in the repository at `docs/examples/curtain-hook/`.

Delete rows that do not apply (no assembly, no joints); do not write "N/A". If no geometry tool ran, the rows still ship with Result "not run", and "build it and fill this table" becomes the receipt's one next validation.

## Filling it

- **With the 3dj.app connector (optional):** `cad_validate_script` gives bounds, volume, closed-mesh, DfAM and bed fit; `cad_render_views` gives the views (use the `thin-walls` and `overhangs` highlights and a section); `cad_check_assembly` gives interference, clearance and joint sweeps; `cad_export_model` gives the files; `cad_compare_revisions` gives the delta table when a revision changes. Discover the live catalogue first — see `../../create-model/SKILL.md`.
- **Without it:** OpenSCAD or CadQuery for the build, `trimesh` on the exported bytes (`is_watertight`, `body_count`, `volume`, `bounds`), a slicer preview for overhangs and bridges, calipers for interfaces. Same rows, same labels.
- **No tool at all:** fill what is `inferred` and `assumed`, mark the rest "not run", and list every unverified claim under Not done.

Kernel and mesh measurements are geometry diagnostics. They are not a structural, safety, or manufacturing certification, and neither is the receipt that carries them.
