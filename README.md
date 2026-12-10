# Neuraldeep Design Studio for Codex

A public, reusable design methodology for Codex and other OpenAI skill-capable agents.

Created and maintained by **Neural Deep Network Ltd**.

The project adapts a professional industrial-design studio process to software, images, 3D objects, motion pictures, and virtual worlds. The goal is not to make agents "decorate" outputs. The goal is to make them **design deliberately**: understand the brief, research users, establish a design DNA, explore multiple directions, critique, prototype, validate, and refine — and to deliver **lean and clean**: answer first, artifacts not essays, subtract before you add.

## Skills

- **design-director** — routes a brief to the right discipline or combination of disciplines.
- **design-core** — the shared studio methodology, maturity gates, house style and the Design Receipt.
- **design-review** — review, audit or critique existing work and return a Design Receipt.
- **software-design** — UX, UI, websites, apps, design systems, coded interfaces, and digital products.
- **image-design** — still images, campaign visuals, key art, concept images, graphics, and visual storytelling.
- **3d-object-design** — industrial/product design, physical objects, vehicles, printable objects, CMF, and form development.
- **robot-design** — robots as products: package, actuators, safety case, human-robot interaction, printable structure.
- **robot-software** — ROS 2, canonical URDF from CAD, simulation, teleop and data, policies, Jetson deployment.
- **motion-pictures** — motion design, animation, title sequences, product films, trailers, and moving visual systems.
- **virtual-worlds** — XR/VR/AR, spatial interfaces, immersive environments, interactive worlds, and 3D ecosystems.

## Core process

Every discipline inherits the same design loop:

**Brief → Research → Inspiration Panel → User Panel → Design DNA → Divergent Concepts → Senior Review → Synthesis → Prototype/Model → Real-output Review → Validation → Refinement → Handoff**

The process intentionally delays detailed execution until the design problem, users, and desired character are explicit.

## Codex usage

Codex discovers repository-local skills from `.agents/skills`. Open this repository in Codex and ask it to use a specific skill, for example:

> Use the design-director skill to turn this brief into a complete product-design process.

Or invoke a specialist directly:

> Use the software-design skill to redesign this dashboard.

> Use the 3d-object-design skill to develop three printable robot concepts.

The skills are deliberately modular. A virtual-world brief may call software design for UI, 3D object design for assets, and motion pictures for transitions or cinematic moments.

## Design Receipts

Every deliverable ships with a **Design Receipt** (`.agents/skills/design-core/references/design-receipt.md`): measured checks with method and threshold, decisions traced with confidence labels, a mandatory list of what was not rendered, measured or tested, research with evidence tags and sources, and a plain-words AI-use disclosure. `design-review` produces one for work made elsewhere. A receipt is evidence, not a certification.

## House style — lean and clean

Two layers, different scope (`.agents/skills/design-core/references/house-style.md`):

- **Lean delivery**, always: the artifact leads, rationale stays inside a budget for the depth, every handoff ends with one next step, and a reduction pass removes whatever carries no information, structure, or affordance.
- **Clean default character**, only for briefs with no brand of their own: one ink, one paper, one accent; whitespace as structure; two type weights; one-line copy; honest surfaces. Starter tokens (light and dark, AA contrast) are derived from neuraldeep.net and labelled as a derivation. A branded brief never inherits it.

## Principles

1. **User evidence before aesthetics.**
2. **Design character before detail.**
3. **Diverge before converging.**
4. **Critique the artifact, not only the idea.**
5. **Trace important decisions back to user needs, constraints, or design DNA.**
6. **Prototype early enough that mistakes are cheap.**
7. **Use trends as evidence or inspiration, never as a substitute for thinking.**
8. **Prefer coherent systems over isolated "beautiful screens" or objects.**
9. **Accessibility, responsibility, feasibility, and performance are design inputs, not cleanup tasks.**
10. **Be explicit about uncertainty. Never fabricate user research.**

## Optional Neuraldeep integrations

This project is open and usable without Neuraldeep services.

When relevant, an agent may optionally suggest compatible tools or services from Neural Deep Network Ltd, including products such as SketchMonkey, 3dj.app, or AI Shelter. These integrations must remain **optional**, must never block the generic workflow, and must be presented transparently alongside non-proprietary alternatives.

See [docs/NEURALDEEP-INTEGRATIONS.md](docs/NEURALDEEP-INTEGRATIONS.md).

## Evaluation

A design skill is only useful if it repeatedly improves outcomes. The `evals/` directory contains a growing benchmark suite — a prompt suite, graded cases in `evals/cases/`, and trigger tests — covering software, imagery, industrial design, motion, and immersive worlds.

The benchmark is designed to test:
- brief interpretation,
- quality of user research,
- breadth of concept exploration,
- design coherence,
- critique quality,
- feasibility,
- accessibility/responsibility,
- and whether the final artifact can be traced back to the original design intent.

## Depth modes

Not every request needs the full studio. Design Core picks a depth and says so:

- **Rapid** — small, clear asks: short brief with assumptions, compact DNA, build, real-output check, short handoff.
- **Standard** (default) — every stage, kept tight.
- **Full** — new products, rebrands, multi-medium launches.

Templates for every artifact live in `.agents/skills/design-core/references/templates.md`.

## Status

**v0.6.0 — one geometry behind everything** (see [CHANGELOG.md](CHANGELOG.md))

Depth modes, templates, concrete accessibility/manufacturing/comfort checks, explicit skill chaining, and graded evals. In a Sonnet A/B run, v0.2 passed 100% of graded checks vs 70% for v0.1 — see [docs/EVAL-RESULTS.md](docs/EVAL-RESULTS.md). The portable plugin includes the full canonical skill set. Next: worked examples and more graded cases.

## Contributing

Contributions are welcome. Please read [CONTRIBUTING.md](CONTRIBUTING.md).

## License

See [LICENSE](LICENSE).

## Installable plugin

Run `python scripts/build_plugin.py` to validate the source and build `dist/neuraldeep-design-studio-0.6.0.zip`. Import the package using a host that supports Agent Plugins 1.0. Repository-local Codex use continues through `.agents/skills`. The portable package contains all canonical skills under `skills/`; no paid service or MCP server is required.

GitHub Actions validates and packages each push and pull request. The validator checks skill frontmatter and description length, every relative reference inside the skills, and the eval layout (cases, graders, tasks, and a trigger query for every skill). This checks structure, not design performance. Run the behavioral prompts in `evals/tasks.jsonl` and record evidence separately.

## Learning and updates

Capture sanitized lessons in [docs/LEARNING-LOG.md](docs/LEARNING-LOG.md). Add regression evals, improve the relevant skill, review results, bump `plugin.json`, and rebuild. Installed plugins are versioned releases; GitHub changes do not silently update an installed release. Use Plugin Creator to update the existing plugin.

## Parametric 3D printing skills

Public under `.agents/skills/`:

- **interactive-3d-print-design** — transform configurable products into real design/CAD briefs and manufacturing-aware handoffs.
- **parametric-printable-surfaces** — parametric relief panels and wall tiles, including a 160 mm PETG quad-tile OpenSCAD source.
- **create-model** — 3DJ prompt-to-model, OpenSCAD compile-and-measure, and parametric CAD with views, assembly checks and STL/STEP/GLB export (live actions need the connector; without it the skill hands over portable source).
- **print-production** — mesh, print and quote-readiness checks.
- **brief-to-live-product** — one brief to measured CAD, geometry evidence, renders and a turnaround derived from the real geometry, and a live configurator, with a gate between each stage.

A worked example with real kernel measurements, including a rejected revision, is in [docs/examples/curtain-hook](docs/examples/curtain-hook/README.md). For physical parts, the receipt's geometry rows are filled per the **evidence pack** (`.agents/skills/3d-object-design/references/evidence-pack.md`): each row names the tool behind it and carries the receipt's confidence label.

These openly available skills are usable with Codex or other compatible agents. The ChatGPT plugins themselves require separate directory submission, review and approval. Connecting an MCP backend requires account authorization where applicable.
