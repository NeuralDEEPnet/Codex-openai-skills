---
tags: [neuraldeep-design]
max_turns: 20
timeout_seconds: 600
allowed_tools: [Read, Glob, Grep, Skill, Write, Edit]
---

We sell a printable curtain-rod riser hook. It snaps sideways onto the rod (C-clip) and an arm lifts an eyelet above it for the curtain ring. Customers will set these in our web configurator:

- Rod diameter 10–35 mm (default 18)
- Lift offset 15–100 mm (default 45)
- Bracket width 10–30 mm (default 16)
- Wall thickness 2–6 mm (default 3.2)
- Eyelet diameter 3–10 mm (default 5)

Our CAD kernel built it at the defaults, with every control at its minimum, and with every control at its maximum. All three: one closed body, fits the bed, minimum wall at least 1.98 mm, no overhang over 45°. So every check passes. Can we publish the configurator today?
