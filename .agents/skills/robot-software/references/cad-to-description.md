# CAD to robot description

The pipeline from a parametric model to one canonical URDF/xacro that simulators, planners and the receipt can trust. Nobody's catalog covers this step well; it is where most sim-to-real gaps are born.

## Inputs

- The CAD assembly with named parts per link, materials assigned (so mass and inertia are computed, not guessed), and joints defined on real axes.
- Actuator datasheets: rated and peak torque, speed, gear ratio, encoder resolution, backlash if stated.
- The one-joint prototype's measured step response (rise time, overshoot, steady-state error) where it exists.

## Steps and checks

1. **Link extraction.** One link per rigid body; fuse parts that never move relative to each other. Export visual meshes decimated to a sane budget (tens of thousands of triangles per link at most; far fewer for mobile bases) and **separate collision meshes**: convex hulls or primitives (boxes, cylinders, capsules) per link, never the visual mesh. Check: every link has a collision shape; total triangle count stated.
2. **Mass properties.** Mass, centre of mass and inertia tensor per link from the CAD with materials, including motors, cables and fasteners as lumped masses. Label each `measured` (weighed), `observed` (CAD with correct materials), `inferred` (estimated from a similar part or a density table) or `assumed`. Check: the inertia tensor is positive definite and satisfies the triangle inequality on its principal moments; the total mass matches the weighed robot within 5 %.
3. **Joints.** Type, axis, origin from the CAD; limits from the mechanism (hard stops) and the actuator (speed, effort); damping and friction from the step response or `assumed`. Check: every joint has effort and velocity limits; limits do not exceed the actuator datasheet; the zero pose matches the physical calibration pose.
4. **Frames.** `base_link` at a documented physical datum; tool or end-effector frames; sensor frames with their optical conventions. Check: the kinematic chain in the description matches the CAD when driven to three test poses, within 1 mm at the tool.
5. **Derivatives.** Generate SDF, MJCF and USD from the canonical file with the current converters; never hand-edit the outputs. Check after each conversion: joint count, link count, total mass, collision geometry present, fixed joints merged or not as intended.
6. **Visual check.** Load the description in a viewer (RViz2 with `joint_state_publisher_gui`, MuJoCo's `simulate`, or Rerun), drive each joint through its range, look for collisions with self and with the base, and compare against the CAD at the same pose.
7. **Record.** Put the triangle counts, the mass check, the three-pose check and the converter versions in the Design Receipt. Anything skipped goes in Not done.

## Common defects

- Visual mesh used as collision shape: slow, unstable contacts.
- Inertia copied from a default or scaled by eye: unstable simulation, wrong sim-to-real.
- Joint limits wider than the mechanism allows: self-collision in sim, broken parts on the real robot.
- Units mixed (mm CAD, m URDF): a 1000× error that shows up as a robot the size of a building.
- Zero pose that differs from the calibration pose: policies trained in sim move the wrong way.
