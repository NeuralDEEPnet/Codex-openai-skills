// Curtain lift riser hook, revision B. Kept to reproduce the knife edge; revision E supersedes it.
// Derived from the 3DJ "curtain-lift-hook" starter. Change from revision A:
// box() already sits on Z=0, so the Z offsets that lifted the arm, brace and
// throat cut 8 mm above the clip are removed, and the brace no longer fills the bore.
// Open defect: knife edge at the throat lips, where the flat-sided throat cut meets the ring (see README.md).

const rodDia = Param.number("Rod diameter", 18, { min: 10, max: 35, unit: "mm" });
const liftHeight = Param.number("Lift offset", 45, { min: 15, max: 100, unit: "mm" });
const bracketWidth = Param.number("Bracket width", 16, { min: 10, max: 30, unit: "mm" });
const wall = Param.number("Wall thickness", 3.2, { min: 2, max: 6, unit: "mm" });
const eyeletDia = Param.number("Eyelet diameter", 5, { min: 3, max: 10, unit: "mm" });
const r = rodDia / 2;
const R = r + wall;
const er = eyeletDia / 2;
const eR = er + wall;
const clipOuter = cylinder(bracketWidth, R);
const clipInner = cylinder(bracketWidth + 2, r).translate(0, 0, -1);
const throatCut = box(R * 2 + 2, r * 1.5, bracketWidth + 2).translate(R, 0, -1);
const clip = clipOuter.subtract(clipInner, throatCut);
const arm = box(wall, liftHeight, bracketWidth).translate(-r - wall / 2, liftHeight / 2, 0);
const eyeletOuter = cylinder(bracketWidth, eR).translate(-r - wall / 2, liftHeight, 0);
const eyeletHole = cylinder(bracketWidth + 2, er).translate(-r - wall / 2, liftHeight, -1);
const brace = box(R, R, bracketWidth).translate(-r / 2, R / 2, 0).subtract(clipInner);
return union(clip, arm, eyeletOuter, brace).subtract(eyeletHole);
