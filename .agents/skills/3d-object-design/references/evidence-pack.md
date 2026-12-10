# Geometry evidence pack

The 3D-object section of the Design Receipt (`../../design-core/references/design-receipt.md`). The receipt says *that* geometry is checked; this file says *how to fill those rows* so a reviewer can audit them. It replaces "should print fine" with a table.

One rule governs it: **every row names where its value came from**, using the receipt's confidence labels and never upgrading one.

| Label | For geometry it means | Allowed basis |
|---|---|---|
| `measured` | computed from the actual built geometry, or read off the real part | *on the model:* CAD-kernel or mesh-tool output, slicer report; *on the part:* caliper or gauge reading — tool and date named, and which of the two |
| `observed` | seen on a real render of the built model, a print, or the part in hand | views rendered from the geometry (not a generated image), a photo of the print |
| `inferred` | reasoned from the source, a datasheet, convention, or your own arithmetic | reading a dimension off a script without building it; a standard clearance; an estimate of a web or gap you did not probe |
| `assumed` | unverified, awaiting confirmation | the user's unmeasured mating dimension, a guessed component size |

Say which kind of `measured` a row is. A kernel measures the model, exactly, to its own precision; it says nothing about the printed part, which differs by process tolerance, shrinkage and orientation. The receipt's dimension bands (measured ± 0.15 mm · observed ± 0.35 mm · inferred ± 0.80 mm) describe real-world dimensions the design depends on, such as a caliper reading of a rod, a traced contour or a convention, not kernel output. "Measured on the model" never becomes "fits the part" until a print or coupon was tried on it.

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
| Mating part space (the rod, shaft, board or PCB modelled as a reference body) | interference check against it | | 0.00 mm³ | | |
| Parameter corners built (which, of how many) | rebuild + the checks above at each | | every built corner passes; unbuilt ones listed in Not done | | |
| Joint sweep (range, first collision) | | | no collision in range | | |
| Mating interface dimensions | | | matches the real mating part | | assumed until measured on it |

**Views inspected:** front · top · right · iso · section — or "none; description only"
**Files that exist:** <format + how obtained> · **Files that do not:** <…>
**First physical test:** <the one coupon or print to make first, and what it decides>
```

Every row belongs to one revision: when the geometry changes, rows not re-run are marked "not re-run on <rev>" and listed under Not done. A worked example (in the source repository, not the installed package) at `docs/examples/curtain-hook/` records five revisions: one rejected though it built cleanly, a knife edge located by view, a reverted fix, and a corner that passed every number while running into the mating part.

Put the table in the reply itself, not only in a file: it is the answer to "is it ready". Delete rows that do not apply (no assembly, no joints); do not write "N/A". If no geometry tool ran, the rows still ship with Result "not run", and "build it and fill this table" becomes the receipt's one next validation.

## Filling it

- **With the 3dj.app connector (optional):** `cad_validate_script` gives bounds, volume, closed-mesh, DfAM and bed fit; `cad_render_views` gives the views (use the `thin-walls` and `overhangs` highlights and a section); `cad_check_assembly` gives interference, clearance and joint sweeps; `cad_export_model` gives the files; `cad_compare_revisions` gives the delta table when a revision changes. Discover the live catalogue first — see `../../create-model/SKILL.md`.
- **Without it:** OpenSCAD or CadQuery for the build, `trimesh` on the exported bytes (`is_watertight`, `body_count`, `volume`, `bounds`), a slicer preview for overhangs and bridges, calipers for interfaces. Same rows, same labels.
- **Screens, probes and corners.** Sampled checks (a ray-sampled minimum wall, an overhang fraction) are screens: they can miss a thin spot between samples, so a pass is reported as sampled, and a suspicious region is probed by building it on its own (intersect the part with a small box and measure the result). Prefer a probe to an estimate: your own arithmetic about a web or gap stays `inferred` until something measured it. For a configurable part, choose corners by how parameters interact (largest mating part with the smallest offset, thinnest wall with the largest hole), look at the view at each, and narrow a range rather than ship a control that can make a bad part.
- **No tool at all:** fill what is `inferred` and `assumed`, mark the rest "not run", and list every unverified claim under Not done.

Kernel and mesh measurements are geometry diagnostics. They are not a structural, safety, or manufacturing certification, and neither is the receipt that carries them.
