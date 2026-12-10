// Curtain lift riser hook, revision D. Kept to reproduce the corner defect; revision E supersedes it.
// The throat is now a wedge through the rod axis (no knife edge), but the lift range still starts
// at 15 mm and the bore is cut from the clip only. Build with rod 35, lift 15, wall 2, eyelet 10
// and "Show rod" on, then run an assembly check: the eyelet boss reaches into the rod's space.

const rodDia = Param.number("Rod diameter", 18, { min: 10, max: 35, unit: "mm" });
const liftHeight = Param.number("Lift offset", 45, { min: 15, max: 100, unit: "mm" });
const bracketWidth = Param.number("Bracket width", 16, { min: 10, max: 30, unit: "mm" });
const wall = Param.number("Wall thickness", 3.2, { min: 2, max: 6, unit: "mm" });
const eyeletDia = Param.number("Eyelet diameter", 5, { min: 3, max: 10, unit: "mm" });
const showRod = Param.bool("Show rod", false);

const r = rodDia / 2;
const R = r + wall;
const er = eyeletDia / 2;
const eR = er + wall;

const throatHalfAngle = Math.asin(0.75);
const reach = R + 2;
const spread = reach * Math.tan(throatHalfAngle);
const clipOuter = cylinder(bracketWidth, R);
const clipInner = cylinder(bracketWidth + 2, r).translate(0, 0, -1);
const throatCut = polygon([[0, 0], [reach, spread], [reach, -spread]])
  .extrude(bracketWidth + 2)
  .translate(0, 0, -1);
const clip = clipOuter.subtract(clipInner, throatCut);

const arm = box(wall, liftHeight, bracketWidth).translate(-r - wall / 2, liftHeight / 2, 0);
const eyeletOuter = cylinder(bracketWidth, eR).translate(-r - wall / 2, liftHeight, 0);
const eyeletHole = cylinder(bracketWidth + 2, er).translate(-r - wall / 2, liftHeight, -1);
const brace = box(R, R, bracketWidth).translate(-r / 2, R / 2, 0).subtract(clipInner);

const hook = union(clip, arm, eyeletOuter, brace).subtract(eyeletHole);
const rod = cylinder(bracketWidth + 20, r).translate(0, 0, -10);

return [
  { name: "Hook", shape: hook, color: "#16607D" },
  showRod && { name: "Rod (reference, not printed)", shape: rod, color: "#BDBAB4" },
];
