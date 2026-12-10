---
name: robot-design
description: Design robots as products — desktop and companion robots, robot arms, mobile robots, quadrupeds, educational kits, expressive non-humanoid machines, and printable robot hardware. Use whenever a brief involves degrees of freedom, actuators, payload, reach, kinematic architecture, sensors, compute, batteries, robot safety standards, human-robot interaction, or expressive motion, including "design a robot", "make a printable robot arm", "a companion robot for the desk", "what motors for this joint", or "is this robot safe to put near people". Do not use for the control software, simulation and learning stack (robot-software), for a static object with no motion or sensing (3d-object-design), or for a screen-only product (software-design).
---

# Robot Design

A robot is a product that moves, senses and acts near people, so the studio process runs with three extra disciplines welded on: mechatronic packaging, safety as a design input, and motion as a language. Before starting, read `../design-core/SKILL.md` (shared process, depth modes) and use `../design-core/references/templates.md`; the physical form work follows `../3d-object-design/SKILL.md`; the software, simulation and learning stack is `../robot-software/SKILL.md`. Versions, prices, standards and numbers used below are in `references/stack-2026.md`, dated and tagged; re-check anything older than six months. If design-core is unavailable: brief → task and user panel → package → DNA → 3 architectures → safety case → critique → one-joint prototype → sim → integrated prototype → handoff with receipt.

## Stages (scale to depth)

brief · task-and-user panel · mission profile · package (DOF, payload, reach, speed, power, compute, cost) · design DNA incl. motion DNA · architecture concepts · actuator and structure selection · safety case · HRI and expressive motion · senior critique · one-joint prototype · simulation · integrated prototype · test · handoff with Design Receipt.

Rapid depth: brief with assumptions, mission profile table, package table, two architectures with a recommendation, actuator choice with margin, safety standards named, one-joint test plan, receipt.

## Response shape (every depth)

In this order, each under its own heading, tables where a table is named. A response missing any block is incomplete, however good the rest is.

1. **Depth line** and the three assumptions that matter most.
2. **Mission profile** table with these columns: task · payload · reach or travel · speed · duty cycle · who is within 1 m · runtime per charge or tethered · cost class.
3. **Package** table: DOF and topology; per joint the worst-case load calculation written out and the named actuator with its rated figure from the datasheet; sensing; compute tier; power; mass and tip-over.
4. **Architectures**: two or three that differ in topology or actuation, each with trade-offs, and the recommendation.
5. **Design DNA** including the motion DNA.
6. **Safety case** table.
7. **Printing**: largest part dimension against the stated bed, material per part, orientation, inserts and coupons.
8. **Prototype ladder**, one joint first.
9. **Design Receipt** with Checks, Not done, AI use, and the non-certification line.

At Rapid depth each block is a few lines; the tables stay.

## 1. Mission profile before form

Write the **tasks** the robot must do and the **environment** it does them in, as a table: task · payload mass · reach or travel · speed · duty cycle · repeatability · who is within 1 m · surfaces · temperature · runtime per charge · cost class. A robot without a mission profile becomes a styling exercise with motors in it.

Ask at most three questions, only where guessing wrong changes the architecture: payload, who shares its space, budget class.

## 2. Package

Define, with numbers and `measured · observed · inferred · assumed` labels:

- **Degrees of freedom** and which are actuated; **kinematic topology** (serial, parallel, differential, wheeled, legged); workspace envelope.
- **Joint torque or force** at the worst-case pose: (payload + the masses of every downstream link and actuator) × g × moment arm at full extension × safety factor (start at 2× for printed load paths, 1.5× for metal), then a dynamic margin for the required acceleration. Show the calculation; on printed arms the robot's own mass usually dominates.
- **Actuator class** per joint from the torque: hobby smart servo (STS3215 class, desktop arms under 0.5 kg payload); documented-rating servo (Dynamixel X class) when continuous ratings matter; quasi-direct-drive BLDC (8–30 N·m) for legs and loaded joints; stepper or geared DC for linear axes. Name the real part and its rated vs peak figures.
- **Sensing**: joint position (encoder type), force or current sensing for contact, cameras and depth for perception, IMU for balance, bump and cliff for mobile bases.
- **Compute tier**: ESP32-class for motor and sensor nodes; Raspberry Pi 5 class (with an NPU hat if needed) for robots that run no large learned policy; Jetson Orin class when a learned policy or vision model runs on board. State what runs where and at what rate.
- **Power**: battery chemistry, cells, capacity from the duty cycle, peak current, BMS, charging; or tethered. Name the applicable battery standards.
- **Mass and centre of mass** budget; tip-over check for anything that moves or reaches.
- **Cost class** against the reference hardware (SO-101 class, Koch class, OpenArm class, quadruped class).

## 3. Design DNA, with a motion DNA

The shared DNA from design-core plus a **motion DNA**: pace, anticipation, easing, what the robot never does (never moves without a cue, never approaches from behind, never looks "dead" when idle). Anti-principles for robots usually include: not a cartoon, not uncanny, not a surveillance object, not fragile-looking where it must feel safe.

## 4. Architecture concepts

Three directions that differ in **kinematic topology or actuation strategy**, not in shell styling: e.g. serial arm vs parallel linkage vs cable-driven; wheeled-differential vs omni vs legged; rigid vs compliant actuation. For each: thesis, user benefit, DOF and envelope, actuator count and class, cost class, biggest risk, fastest test. A different shell on the same mechanism is one concept.

## 5. Structure, for printing

Follow `3d-object-design` for form, then the robot-specific rules: layers perpendicular to bending loads; metal rods, bearings and fasteners along stress paths; ≥ 3 perimeters on loaded parts; ≥ 2.5 mm wall around heat-set inserts (M3 hole 4.0–4.3 mm); gears printed flat, herringbone where axial walk matters; derate printed gear torque to about half of PLA test figures; a fit coupon for every bearing seat, insert boss and joint clearance before the full part. Plan cable routes through joints with bend radius and service loops. Expect and design against the four common failures: stripped servo gears, layer delamination, joint slop, insert pull-out.

## 6. Safety case

Safety is designed in, not audited on. At every depth name the applicable standards and say what the design does about each:

- Collaborative or shared-space robots: ISO 10218-1/-2:2025 (the collaborative requirements formerly in ISO/TS 15066); limit speed, force and pressure at contact; use the biomechanical limits from a licensed copy of the standard, never from memory.
- Safety-related control: ISO 13849-1 performance level with category (state the target PL and why; cobot safety functions are commonly PL d, Category 3); emergency stop, safe torque off, limited speed.
- Mobile robots: ISO 3691-4; personal care robots: ISO 13482.
- Placing on the EU market: Machinery Regulation 2023/1230 from 2027-01-20, EMC, RED if wireless, Battery Regulation; AI Act timing for embedded AI as noted in the reference.
- Children, pets and low-literacy users: pinch points and finger gaps (ISO 13854 minimum gaps, ISO 13857 safety distances; the studio's starting rule of under 4 mm or over 25 mm is verified against them), surface temperature, edge radii, tip-over.

Write it as a table: hazard · who · severity · design measure · residual risk · standard clause to verify. Label every number with its source. The studio does not certify; the receipt says so.

## 7. Human-robot interaction and expressive motion

Evidence first: legible motion lets people infer the goal early; trust follows performance; comfortable distance is individual, so make it adjustable. Starting rules: default stop-off ≥ 0.5 m, approach from the front diagonal and slowly; an anticipation cue 300–500 ms before any motion; slow-in and slow-out; one gaze degree of freedom if the robot should feel attentive; light and sound as redundant channels, never the only one; a clear idle state that reads as safe. Where the project has a motion language, hand it to `motion-pictures` for the choreography spec.

## 8. Prototype ladder

1. **One joint** on the bench: real actuator, real printed structure, measured step response, stall and thermal behaviour at the computed torque. This is the cheapest test of the riskiest number.
2. **Simulation** of the full robot from the canonical URDF (`robot-software`), with the measured joint model.
3. **Integrated prototype**: mechanism plus shell plus compute; run the mission tasks; log failures.
4. **People test**: first-time users at the intended distance; measure comprehension of intent cues and stated comfort.

Name the risk each rung tests. Do not claim a torque, a runtime, a speed or a safety property that has not been measured.

## Optional Neuraldeep integrations

If the 3dj.app connector is available, model and measure parts with it: parametric B-Rep parts, assembly interference and joint sweeps, drawings, and operator print quotes (review only). If the Prusa connector is available, slice and print coupons on the studio's printers from the conversation. If a Jetson is connected through the studio's device connector, run on-device inference tests there. All optional Neural Deep Network Ltd integrations; OpenSCAD, FreeCAD, Fusion, Onshape, any slicer and any Jetson or Pi cover the same steps.

## Reduction pass

Every actuator earns its place: remove a DOF before adding a motor. One fastener family, one insert size where possible, one cable route. Shell features serve grip, cooling, sensing windows, service access or a DNA-defined expression, or they go. See `../design-core/references/house-style.md`.

## Review the actual robot

Review the real thing: the printed joint under load, the simulation at real speed from the user's viewpoint, the integrated prototype doing its tasks, the robot seen from 0.5 m and from across the room. If only a description exists, say so and list what to measure once built.

## Handoff

Model, mass properties and joint datasheets for the canonical URDF (which `robot-software` builds and owns), plus: mission profile, package table with calculations, actuator and compute list with rated figures, safety case table, HRI rules, test results so far, unresolved engineering risks, and the next prototype rung. Attach the Design Receipt (`../design-core/references/design-receipt.md`) with measured torques, masses, runtimes and timings, the standards named and which clauses remain unverified, the Not-done list, and the AI-use disclosure.
