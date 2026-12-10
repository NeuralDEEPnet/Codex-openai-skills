---
name: robot-software
description: Design and build the software, simulation and learning stack for a robot — ROS 2 architecture, one canonical URDF/xacro and its SDF/MJCF/USD derivatives, CAD-to-robot-description with checks, Gazebo/MuJoCo/Isaac simulation, sim-to-real, teleoperation and data collection, imitation and VLA policies with LeRobot, and deployment on Jetson or Pi class compute. Use whenever a brief involves controlling, simulating, teaching or deploying a robot, including "set up ROS 2 for this arm", "turn this CAD into a URDF", "simulate it before we print", "train a policy from demos", "run SmolVLA on the Jetson", or "why does the real robot not match the sim". Do not use for the physical design of the robot (robot-design) or for ordinary application software with no robot in the loop (software-design).
---

# Robot Software

The stack is a design object too: it decides what the robot can learn, how safely it fails, and how much of the work survives the next hardware revision. Before starting, read `../design-core/SKILL.md` (depth modes, receipt) and `../robot-design/references/stack-2026.md` for current versions and numbers (dated; re-check anything older than six months). The physical design lives in `../robot-design/SKILL.md`; the CAD-to-description pipeline is `references/cad-to-description.md`. If design-core is unavailable: brief → architecture → canonical description → simulation → control → data and policy → deployment → test → handoff with receipt.

## 1. Brief additions

Mission tasks and success measures (from the robot-design mission profile) · control rates required · latency budget · on-board compute and power · connectivity · who operates it and how they stop it · what must work with the network down · what data may be recorded (people, faces, voices) and where it is stored.

## 2. Architecture

Pick and state, with reasons:

- **Framework and distribution**: ROS 2 LTS (Lyrical for new Ubuntu 24.04 builds; Jazzy where Jetson, JetPack and Isaac ROS pin it; nothing on Kilted, which reached end of life in November 2026). Name the distribution in the receipt.
- **Node and topic map**: perception, state estimation, planning, control, safety, UI; message rates; which nodes are real-time.
- **Control stack**: ros2_control hardware interface for the actuators; MoveIt 2 for arms; Nav2 for mobile bases; micro-ROS on ESP32 for motor and sensor nodes at the edge (prototyping grade).
- **Safety path**: the stop chain from button to actuator must not pass through the learned policy or the network. Say what stops the robot when software hangs.
- **Fallbacks**: what the robot does with no network, no camera, no policy.

## 3. One canonical description

Build one URDF/xacro from the CAD with the pipeline in `references/cad-to-description.md`: real masses and inertias, joint limits from the actuator datasheet and the mechanism, collision hulls, and the measured joint model from the one-joint prototype. Generate SDF (Gazebo), MJCF (MuJoCo) and USD/SimReady (Isaac) from it; never hand-edit a derivative. After every conversion check joint count, link count, total mass and collision geometry; importers change fixed-joint merging between versions.

## 4. Simulate before you print, and after

- **Gazebo** (Jetty with Lyrical, Harmonic with Jazzy) for ROS-native integration and sensors; **MuJoCo** (4.x; Warp on NVIDIA GPUs) for contact-rich dynamics and learning; **Isaac Sim/Lab** for photoreal perception and large-scale RL on NVIDIA hardware.
- Run the mission tasks in sim with the real control rates and a latency model. Record what the sim cannot represent (cable drag, backlash, thermal derating, printed-part compliance) in the Not-done list.
- **Sim-to-real**: randomise mass ±10–20 %, friction, motor gains, 1–3 ticks of latency, sensor noise. Validate one real joint's step response against the sim model before trusting any full-body result.

## 5. Teleoperation and data

Choose the teleop path (leader arm, gamepad, VR controller, GELLO-style) and record in LeRobot's dataset format from the first session. Minimum viable: 50–200 episodes per task with consistent camera placement and lighting; a language annotation per episode; depth where the task needs it. Log robot, camera and policy versions with every dataset. Respect the data rules from the brief; blur or exclude people you are not allowed to record.

## 6. Policy ladder

Choose the lowest rung that meets the task, and say why:

1. **Scripted or classical** (MoveIt, Nav2, behaviour trees) when the task is structured; no learning needed.
2. **Imitation** (ACT, Diffusion) from 50–200 demos on one consumer GPU: hours, not days.
3. **Small VLA** (SmolVLA, 450 M) fine-tuned on one GPU; runs on a consumer GPU or an Orin.
4. **Large VLA** (GR00T N1.x, π0.5) only with a rented ≥ 48 GB GPU for fine-tuning and an AGX Orin 64 GB class device for inference; budget the inference rate and say what the robot does between policy ticks.

State the evaluation protocol before training: number of trials, success criterion, held-out object or placement variation. A policy without a measured success rate is a demo.

## 7. Deployment

Target device and JetPack or OS version; quantisation and runtime (TensorRT, ONNX); measured inference latency and rate; thermal behaviour under sustained load; watchdog and safe stop when the policy stalls; update path and rollback; logging that respects the data rules. Test with the real sensors and the real cables before declaring the rate.

## 8. Test

Per mission task: trials, success rate, failure modes, mean time between interventions, and the safety-stop test (button, software hang, network loss). Compare sim and real on the same metrics and record the gap.

## Pairs well with

Vendor and community skill packs cover the tool-specific mechanics well and are complementary, not replacements: Isaac Lab and Isaac Sim ship their own skills for conversion, training and domain randomisation; MuJoCo ships spec-editing skills; Rerun ships robot-model visualisation; community ROS 2 packs ship validators and launch checks. Use them for the mechanics; this skill decides what to build, in what order, and what counts as evidence.

## Optional Neuraldeep integrations

If the studio's Jetson is connected through its device connector, run inference and latency measurements there and report the measured numbers. If 3DJ is available, export the robot's parts as GLB or SimReady USD for the simulation scene. Optional Neural Deep Network Ltd integrations; any Jetson, Pi or workstation and any CAD exporter cover the same steps.

## Reduction pass

One framework, one description file, one message convention, one logging format. Remove a learned component wherever a classical one meets the task. See `../design-core/references/house-style.md`.

## Review the real behaviour

Watch the real robot run the task at real speed, then the logs. Replay failures in sim. If only sim exists, say so and list the real-world checks.

## Handoff

Repository with the canonical description, node map, launch files, sim scenes, datasets and policy checkpoints with versions; deployment notes; test results. Attach the Design Receipt (`../design-core/references/design-receipt.md`) with distributions and versions, measured rates and latencies, success rates per task with trial counts, the sim-to-real gap, the stop-chain test, the Not-done list, and the AI-use disclosure (including which policies are learned and from what data).
