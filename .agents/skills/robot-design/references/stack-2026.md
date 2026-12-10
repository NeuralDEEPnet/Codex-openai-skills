# Robotics stack and numbers — snapshot 2026-12

Working reference for the robot skills. Every line is dated and tagged: **[evidence]** read from the named source on the date given; **[inference]** the studio's reasoning. Re-check anything older than six months before putting it in a receipt; versions and standards move.

## ROS 2 and description formats

- **[evidence]** (endoflife.date, docs.ros.org, 2026-12-10) ROS 2 Lyrical Luth is the current LTS (released 2026-05-22, EOL 2031-05-31). Jazzy Jalisco LTS runs to 2029-05-31. Kilted Kaiju (non-LTS) reached EOL in November 2026 (final sync 2026-11-30; the docs table says December). Humble LTS ends 2027-05-31. Even-year releases are five-year LTS.
- **[inference]** Target Jazzy on Jetson fleets that track JetPack 6 and Isaac ROS; Lyrical for new Ubuntu 24.04 builds.
- **[evidence]** (discourse.openrobotics.org, 2026-08 to 2026-11) ros2_control is stable on Lyrical; MoveIt 2 at 2.15.x; Nav2 1.5.x.
- **[evidence]** (developer.espressif.com, 2026-11) micro-ROS has an official ESP-IDF component (ESP32, S2, S3, C3, C6); the readme marks it "not ready for production use". Prototyping grade.
- **[inference]** One canonical URDF/xacro is the source of truth. Generate SDF (Gazebo), MJCF (MuJoCo) and USD/SimReady (Isaac) from it; never hand-edit a derivative.
- **[evidence]** (docs.isaacsim.omniverse.nvidia.com 6.2, 2026) Isaac Sim 6.x replaced the C++ URDF importer with a Python URDF to USD converter; 6.2 adds a USD to URDF exporter. Isaac Sim 5.1 changed default fixed-joint merging; Isaac Lab 2.3.1 patched it. Check joint counts after every conversion.

## Simulation

- **[evidence]** (gazebosim.org/docs/all/releases, 2026-12-10) Gazebo Jetty is the current LTS (released 2025-09, EOL 2031-05), pairs with ROS 2 Lyrical; Harmonic LTS (2023-09, EOL 2029-05) pairs with Jazzy; Ionic EOL 2026-12. Gazebo aligned its support windows to the paired ROS releases in 2025, so earlier September EOL dates are superseded.
- **[evidence]** (mujoco.readthedocs.io changelog) MuJoCo 4.1.0 released 2026-12-01; MuJoCo Warp is the GPU path on NVIDIA (3.5.0, 2026-02); MJX (JAX) still exists.
- **[evidence]** (NVIDIA docs and forums, 2026) Isaac Lab 3.0 with Isaac Sim 6.2; the stable older pairing is Isaac Lab 2.3.1 with Isaac Sim 5.1. Exact 3.0 GA date not confirmed.
- **[evidence]** (genesis.ai blog, 2026-05) Genesis World 1.0 open-sourced; its "smaller reality gap" claim is vendor marketing, unverified.
- **[inference]** Sim-to-real starting points: randomise mass ±10–20 %, friction, motor gains, 1–3 control ticks of latency, sensor noise; match the real control rates (e.g. 50 Hz policy over a 500 Hz to 1 kHz joint loop); validate one real joint's step response before any full-body learning.

## Robot learning

- **[evidence]** (pypi, GitHub README, 2026-12-10) LeRobot 0.7.1 (Python ≥ 3.12). Native hardware: SO-101, OpenArm, LeKiwi, Unitree G1, Koch, HopeJR, OMX and others. Policies: ACT, Diffusion, VQ-BeT, HIL-SERL, TDMPC; VLAs: π0, π0-FAST, π0.5, SmolVLA, GR00T N1.7, X-VLA, EO-1 and more. v0.6.0 (2026-07) added zero-shot SO-100/101 checkpoints.
- **[evidence]** (huggingface.co blog, arXiv 2506.01844) SmolVLA is 450 M parameters, trains on one GPU, runs on a consumer GPU or CPU; base checkpoint `lerobot/smolvla_base`.
- **[evidence]** (seeedstudio wiki, NVIDIA forum, 2026) GR00T N1.6/N1.7 fine-tuning for SO-101 needs more than 48 GB VRAM; inference runs on AGX Orin 64 GB under JetPack 7.2. Community reports of N1.7 on Orin Nano Super and π0.5 at ~1.5 Hz FP16 are unverified.
- **[inference]** Realistic small-team ladder: (1) ACT or Diffusion from 50–200 teleoperated episodes on an SO-101, hours on one consumer GPU; (2) fine-tune SmolVLA on one GPU; (3) GR00T or π0.5 only with a rented ≥ 48 GB GPU, deployed on an AGX Orin 64 GB. Orin Nano Super is inference-only for small policies.

## Hardware classes

- **[evidence]** (TechCrunch 2025-04, arXiv 2603.09051 table, 2026) SO-101 arm: roughly $200–300 built, bimanual $800–1,200; Koch v1.1 $500–800; OpenArm BOM $2–3k; XLeRobot (two SO-101 on a cart) ~$660; Mobile ALOHA ~$32k. Berkeley Humanoid Lite: ~1 m, ~16 kg, under $5k, printed cycloidal actuators (arXiv 2504.17249). Pupper v3 ~$2k DIY; Unitree Go2 from ~$1.6k, G1 from $13.5k (reseller figures conflict; verify at the vendor).
- **[evidence]** (vendor datasheets, 2026) Feetech STS3215: 19.5 kg·cm stall at 7.4 V (the SO-101 variant), 30 kg·cm for the 12 V variant, 1:345 gearing, magnetic encoder; stripped gears reported on SO-101 under load. Dynamixel XL430-W250: 1.0–1.5 N·m stall; XC430-W150: 1.6 N·m. CubeMars AK70-10 ≈ 8.3 N·m rated / 24.8 N·m peak (10:1 planetary, 24/48 V); AK80-9 V3.0 ≈ 9 N·m rated / 22 N·m peak (older KV100 revisions list 18 N·m peak; check the revision).
- **[inference]** Servo rule: STS3215 class for desktop arms under 0.5 kg payload; Dynamixel X-series when documented continuous ratings matter; quasi-direct-drive BLDC (8–30 N·m class) for legs and loaded joints.
- **[evidence]** (scientific.net AST.181.419; MDPI 2026) A PLA printed cycloidal disc reached 18.3 N·m against 31.5 N·m for aluminium, with worse thermal stability; PA12-CF fatigue data exists.
- **[evidence]** (NVIDIA datasheets and forums, 2026) Jetson Orin Nano Super: 67 INT8 TOPS, 8 GB, ~$249 kit. AGX Orin 32 GB: 200 TOPS; AGX Orin 64 GB: 275 TOPS nominal. **[inference]** Super Mode under JetPack 7.x changes the per-module figures; verify the exact number for the module you buy. AGX Thor dev kit $3,499, 128 GB. JetPack 7.2 (Ubuntu 24.04, kernel 6.8) supports the Orin family. Raspberry Pi 5 plus a Hailo-8L (13 TOPS) suits non-VLA robots; ESP32-S3/C6 for micro-ROS motor and sensor nodes.
- **[evidence]** (UL, IEC, Baker McKenzie 2026-01) Batteries: UN 38.3 for transport; IEC 62133-2 for portable Li cells and packs; UL 2271 for traction packs; IEC 62619 industrial. EU Battery Regulation 2023/1542: CE marking since 2024-08; harmonised labelling from 2026-08-18; due diligence 2027-08-18; passports for EV and industrial packs over 2 kWh from 2027-02-18.

## Safety and standards to name

- **[inference]** Starting safety factors for the torque calculation: 2× for printed load paths, 1.5× for metal; raise them where fatigue, impact or a child is involved. They are the studio's starting rule, not a standard.
- **[evidence]** (ISO 13854:2019 minimum gaps; ISO 13857:2019 safety distances) Finger and hand gaps are governed by these standards; **[inference]** the studio's starting rule is to keep any gap either under 4 mm or over 25 mm and verify the exact figures against the standard for the body part and age group concerned.

- **[evidence]** (iso.org, 2025-02) ISO 10218-1:2025 and ISO 10218-2:2025 are current; Part 1 absorbs the collaborative requirements formerly in ISO/TS 15066. TS 15066:2016 is still listed; its pain-onset limits were provisional. **The biomechanical force and pressure table is not reproduced here; cite it from a licensed copy.** ISO/PAS 5672 covers collision-force measurement.
- **[evidence]** (Pilz, 2026) ISO 13849-1:2023 is current; the 2015 edition is withdrawn 2027-05-15. **[inference, verify against Annex K]** PFHd bands per hour: PL a 1e-5 to <1e-4; b 3e-6 to <1e-5; c 1e-6 to <3e-6; d 1e-7 to <1e-6; e 1e-8 to <1e-7. Cobot safety functions are typically PL d, Category 3.
- **[evidence]** (iso.org, Intertek 2026-06) ISO 3691-4:2023 for AGVs and AMRs; revision at enquiry stage. ISO 13482:2014 (personal care robots) current; edition 2 at FDIS, publication unconfirmed.
- **[evidence]** (Baker McKenzie 2025-11, UL) EU Machinery Regulation 2023/1230 applies from 2027-01-20 and replaces Directive 2006/42/EC; machinery with self-evolving ML safety functions is Annex I Part A and needs third-party assessment.
- **[evidence]** (Orrick 2026-07, Taylor Wessing 2026-05) EU AI Act timing after the Digital Omnibus: Annex III high-risk from 2027-12-02; Annex I product-embedded AI from 2028-08-02; AI in machinery is assessed under the Machinery Regulation. Confirm against the Official Journal text.
- **[inference]** (from the Machinery Regulation, EMC and RED scopes above) CE for a robot product normally stacks Machinery + EMC + RED (wireless) + Battery Regulation; self-declaration remains for most non-Annex-I machinery. Confirm the applicable directives with a notified body or counsel for a real product.

## Human-robot interaction evidence

- **[evidence]** Dragan et al. 2013: legible motion (observers infer the goal early) is not the same as predictable motion. arXiv 2604.03451 (2026) compares body motion with lights, text and audio for intent on a quadruped.
- **[evidence]** Hancock et al. 2011 meta-analysis (29 studies): robot performance and attributes dominate trust; human factors are weak predictors.
- **[evidence]** (Springer HRI studies 2021 and 2023; arXiv 2009.01818) Proxemics studies disagree: preferred distances 0.23–2.08 m depending on robot character; seated NAO 0.35 m vs standing 0.5 m. **[inference]** Default stop-off ≥ 0.5 m, approach from the front diagonal, slow, user-adjustable.
- **[evidence]** Takayama, Dooley & Ju 2011 (anticipation and reaction, N = 273); Hoffman & Ju 2014; ELEGNT 2025 (arXiv 2501.12493, expressive plus functional motion on a lamp-like robot). **[inference]** Anticipation cue 300–500 ms before an action, slow-in and slow-out, one "gaze" degree of freedom, light and sound as redundant channels.

## FDM structural rules for robot parts

- **[evidence]** (Springer 2023 on FDM anisotropy; secondary maker guides) Z is the weak axis; layers go perpendicular to bending loads; cracks start at layer boundaries; printed geometry plus metal rods and fasteners along stress paths.
- **[evidence]** (secondary maker guides; MakerWorld builds) Gears print flat so teeth are continuous layers; herringbone resists axial walk; PETG or PLA+ for gears, CF-nylon for housings; expect tolerance shifts between PLA, PETG and ABS.
- **[evidence]** (CNC Kitchen-style guides, Prusa) Heat-set insert holes: M2 3.2 mm, M3 4.0 mm (CAD 4.0–4.3), M4 5.7 mm, M5 6.5 mm; iron 10–20 °C above print temperature; pull-out strength needs a coupon.
- **[inference]** Checks: ≥ 3 perimeters on loaded parts; ≥ 2.5 mm wall around inserts; a coupon for every fit; derate printed gear torque to about 50 % of PLA test values; log stripped-gear, delamination, slop and insert pull-out as the four expected failure modes.
