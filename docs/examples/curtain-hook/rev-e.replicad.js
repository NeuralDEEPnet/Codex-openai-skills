// Curtain lift riser hook, revision E.
// Snaps sideways onto a curtain rod and carries the curtain ring from an eyelet above it.
// Prints flat on the bed: the profile is extruded along Z by the bracket width.

const rodDia = Param.number("Rod diameter", 18, { min: 10, max: 35, unit: "mm" });
// Minimum 30, not 15: below about 28 mm a large eyelet on a large rod runs into the clip.
const liftHeight = Param.number("Lift offset", 45, { min: 30, max: 100, unit: "mm" });
const bracketWidth = Param.number("Bracket width", 16, { min: 10, max: 30, unit: "mm" });
const wall = Param.number("Wall thickness", 3.2, { min: 2, max: 6, unit: "mm" });
const eyeletDia = Param.number("Eyelet diameter", 5, { min: 3, max: 10, unit: "mm" });
const showRod = Param.bool("Show rod", false);

const r = rodDia / 2;
const R = r + wall;
const er = eyeletDia / 2;
const eR = er + wall;

// 1. C-clip. The throat is a wedge whose two faces pass through the rod axis,
//    so each lip ends square to the ring (full wall thickness) instead of in a knife edge.
//    Opening at the bore = 0.75 x rod diameter.
const throatHalfAngle = Math.asin(0.75);
const reach = R + 2;
const spread = reach * Math.tan(throatHalfAngle);
const bore = cylinder(bracketWidth + 2, r).translate(0, 0, -1);
const throatCut = polygon([[0, 0], [reach, spread], [reach, -spread]])
  .extrude(bracketWidth + 2)
  .translate(0, 0, -1);
const clip = cylinder(bracketWidth, R).subtract(bore, throatCut);

// 2. Riser arm, tangent to the back of the clip.
const arm = box(wall, liftHeight, bracketWidth).translate(-r - wall / 2, liftHeight / 2, 0);

// 3. Eyelet at the top of the arm.
const eyeletOuter = cylinder(bracketWidth, eR).translate(-r - wall / 2, liftHeight, 0);
const eyeletHole = cylinder(bracketWidth + 2, er).translate(-r - wall / 2, liftHeight, -1);

// 4. Brace between arm and clip.
const brace = box(R, R, bracketWidth).translate(-r / 2, R / 2, 0);

// The bore is cut last, from everything, so no feature can ever reach into the rod's space.
const hook = union(clip, arm, eyeletOuter, brace).subtract(eyeletHole, bore);

// The rod is reference geometry for the interference check and the configurator view. It is not printed.
const rod = cylinder(bracketWidth + 20, r).translate(0, 0, -10);

return [
  { name: "Hook", shape: hook, color: "#16607D" },
  showRod && { name: "Rod (reference, not printed)", shape: rod, color: "#BDBAB4" },
];
