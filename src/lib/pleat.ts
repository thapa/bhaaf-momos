// Geometry of one momo pleat, seen from above. Shared by the drawn placeholders
// and the Folds scene, so the momo you watch being folded is the momo you get.
// Local space: centre of the dough at 0,0 and its rim at radius 100, pointing up.
const p = (r: number, deg: number) => {
  const a = ((deg - 90) * Math.PI) / 180;
  return `${(r * Math.cos(a)).toFixed(2)} ${(r * Math.sin(a)).toFixed(2)}`;
};

export const PLEATS = 18;
export const PLEAT_STEP = 360 / PLEATS;

// The crease: rim to centre, swirling clockwise.
export const PLEAT_LINE = `M${p(100, -11)} C${p(72, -5)} ${p(40, 20)} ${p(10, 72)}`;

// The flap of dough that folds in over the filling.
export const PLEAT_FLAP = `M${p(100, -11)} C${p(72, -5)} ${p(40, 20)} ${p(8, 80)} L${p(9, 118)} C${p(44, 58)} ${p(76, 30)} ${p(100, 17)} Q${p(107, 3)} ${p(100, -11)}Z`;

// One stroke of the brand mark and the intro: a pleat reduced to a line.
export const MARK_STROKE = `M${p(96, 0)} C${p(74, 4)} ${p(50, 16)} ${p(26, 48)}`;
