/**
 * Installation data for BFT Phobos BT A25 / A40 (24V) swing gate actuators.
 *
 * Source: BFT manual "PHOBOS BT A25 - PHOBOS BT A40", doc D812105 00100_02,
 * fig. B (installation diagram and tables 1-3), fig. L (dimensions), section 6
 * and section 11. Values are transcribed verbatim; `null` marks a cell that is
 * empty in the manual (combination not allowed).
 *
 * Symbols (fig. B):
 * - a: horizontal distance from the hinge axis to the rear pivot P
 * - b: distance from the leaf axis to the rear pivot P
 * - x: distance from the leaf axis to the pillar face
 * - Z: b - x, must always be greater than 60 mm
 * - C: fixing distance from rear pivot P to front bracket F (gate closed)
 * - S: half the leaf thickness
 * - alpha: leaf opening angle
 */

export type ModelId = "A25" | "A40";

/** Leaf weight classes used by table 1 of the manual. */
export type WeightClass = 125 | 250;

export interface BRange {
  min: number;
  max: number;
}

export interface ThicknessRow {
  /** Half leaf thickness S, in mm. */
  s: number;
  bRange: Record<WeightClass, BRange>;
}

export interface GridCell {
  a: number;
  b: number;
}

export interface ActuatorModel {
  id: ModelId;
  name: string;
  /** Fixing distance C between rear pivot and front bracket, in mm. */
  fixingDistanceC: number;
  /** Maximum useful stroke ("Cu MAX"), in mm. */
  maxStroke: number;
  /** Overall body length (fig. L), in mm. */
  bodyLength: number;
  /** Leaf thickness the alpha table was computed for (section 6.1), in mm. */
  referenceLeafThickness: number;
  /** Column headers of the alpha table (a values, mm). */
  aValues: readonly number[];
  /** Row headers of the alpha table (b values, mm). */
  bValues: readonly number[];
  /** Maximum opening angle in degrees, indexed [row of b][column of a]. */
  alpha: readonly (readonly (number | null)[])[];
  /** Cells highlighted in the manual as optimal (constant speed, a close to b). */
  optimal: readonly GridCell[];
  /** Table 1: allowed b range by half leaf thickness S and leaf weight. */
  thicknessTable: readonly ThicknessRow[];
}

/** Z = b - x must always be greater than this value (fig. B). */
export const Z_MIN_EXCLUSIVE = 60;

/** Out-of-plane tolerance between rear and front bracket (fig. F), in mm. */
export const MAX_TILT_MM = 30;

/** Recommended stroke margin left at the end of travel (section 11), in mm. */
export const STROKE_MARGIN_MM = { min: 5, max: 10 } as const;

const _ = null;

export const PHOBOS_BT_A25: ActuatorModel = {
  id: "A25",
  name: "Phobos BT A25",
  fixingDistanceC: 710,
  maxStroke: 290,
  bodyLength: 850,
  referenceLeafThickness: 20,
  aValues: [100, 110, 120, 130, 140, 150, 160, 170],
  bValues: [100, 110, 120, 130, 140, 150, 160, 170, 180, 190, 200],
  // prettier-ignore
  alpha: [
    /* b=100 */ [_,   _,   _,   114, 116, 108, 102, 97],
    /* b=110 */ [_,   _,   _,   112, 108, 103, 98,  95],
    /* b=120 */ [_,   _,   _,   111, 105, 99,  95,  _ ],
    /* b=130 */ [_,   _,   107, 105, 100, 95,  92,  _ ],
    /* b=140 */ [_,   _,   105, 100, 95,  92,  _,   _ ],
    /* b=150 */ [_,   105, 100, 95,  92,  _,   _,   _ ],
    /* b=160 */ [_,   101, 95,  92,  89,  _,   _,   _ ],
    /* b=170 */ [101, 93,  91,  89,  _,   _,   _,   _ ],
    /* b=180 */ [92,  90,  88,  _,   _,   _,   _,   _ ],
    /* b=190 */ [90,  87,  _,   _,   _,   _,   _,   _ ],
    /* b=200 */ [87,  _,   _,   _,   _,   _,   _,   _ ],
  ],
  optimal: [
    { a: 160, b: 130 },
    { a: 150, b: 140 },
    { a: 140, b: 150 },
    { a: 130, b: 160 },
    { a: 120, b: 170 },
    { a: 110, b: 180 },
    { a: 100, b: 190 },
  ],
  thicknessTable: [
    {
      s: 20,
      bRange: { 125: { min: 100, max: 120 }, 250: { min: 130, max: 210 } },
    },
    {
      s: 30,
      bRange: { 125: { min: 100, max: 130 }, 250: { min: 140, max: 210 } },
    },
    {
      s: 40,
      bRange: { 125: { min: 100, max: 140 }, 250: { min: 150, max: 210 } },
    },
    {
      s: 50,
      bRange: { 125: { min: 100, max: 150 }, 250: { min: 160, max: 210 } },
    },
  ],
};

export const PHOBOS_BT_A40: ActuatorModel = {
  id: "A40",
  name: "Phobos BT A40",
  fixingDistanceC: 820,
  maxStroke: 400,
  bodyLength: 960,
  referenceLeafThickness: 40,
  aValues: [
    100, 110, 120, 130, 140, 150, 160, 170, 180, 190, 200, 210, 220, 230,
  ],
  bValues: [
    130, 140, 150, 160, 170, 180, 190, 200, 210, 220, 230, 240, 250, 260,
  ],
  // prettier-ignore
  alpha: [
    /* b=130 */ [100, 104, 107, 110, 113, 116, 119, 121, 124, 123, 114, 109, 104, 101],
    /* b=140 */ [100, 103, 106, 109, 112, 115, 118, 120, 122, 116, 110, 107, 102, 98 ],
    /* b=150 */ [99,  102, 105, 108, 111, 114, 117, 119, 120, 112, 106, 102, 98,  95 ],
    /* b=160 */ [98,  101, 105, 107, 110, 113, 115, 116, 114, 109, 103, 99,  96,  _  ],
    /* b=170 */ [97,  100, 104, 107, 109, 112, 114, 113, 109, 105, 100, 96,  93,  _  ],
    /* b=180 */ [97,  100, 103, 106, 108, 111, 113, 109, 105, 100, 97,  93,  _,   _  ],
    /* b=190 */ [97,  100, 102, 105, 107, 109, 112, 106, 101, 96,  93,  _,   _,   _  ],
    /* b=200 */ [97,  99,  101, 104, 106, 106, 106, 100, 97,  93,  _,   _,   _,   _  ],
    /* b=210 */ [96,  98,  101, 103, 106, 104, 103, 97,  92,  _,   _,   _,   _,   _  ],
    /* b=220 */ [96,  98,  101, 103, 105, 101, 97,  93,  _,   _,   _,   _,   _,   _  ],
    /* b=230 */ [96,  98,  101, 103, 105, 97,  93,  _,   _,   _,   _,   _,   _,   _  ],
    /* b=240 */ [95,  97,  99,  99,  96,  92,  _,   _,   _,   _,   _,   _,   _,   _  ],
    /* b=250 */ [95,  97,  97,  95,  91,  _,   _,   _,   _,   _,   _,   _,   _,   _  ],
    /* b=260 */ [95,  97,  95,  91,  _,   _,   _,   _,   _,   _,   _,   _,   _,   _  ],
  ],
  optimal: [
    { a: 120, b: 130 },
    { a: 130, b: 140 },
    { a: 140, b: 150 },
    { a: 150, b: 160 },
    { a: 160, b: 170 },
    { a: 170, b: 180 },
    { a: 180, b: 190 },
  ],
  thicknessTable: [
    {
      s: 20,
      bRange: { 125: { min: 130, max: 160 }, 250: { min: 170, max: 260 } },
    },
    {
      s: 30,
      bRange: { 125: { min: 130, max: 170 }, 250: { min: 180, max: 260 } },
    },
    {
      s: 40,
      bRange: { 125: { min: 130, max: 180 }, 250: { min: 190, max: 260 } },
    },
    {
      s: 50,
      bRange: { 125: { min: 130, max: 190 }, 250: { min: 200, max: 260 } },
    },
  ],
};

export const MODELS: Record<ModelId, ActuatorModel> = {
  A25: PHOBOS_BT_A25,
  A40: PHOBOS_BT_A40,
};

/** Table cell value, or null when the cell is empty or outside the grid. */
export function cellAlpha(
  model: ActuatorModel,
  a: number,
  b: number,
): number | null {
  const col = model.aValues.indexOf(a);
  const row = model.bValues.indexOf(b);
  if (col < 0 || row < 0) return null;
  return model.alpha[row]?.[col] ?? null;
}

export function isOptimal(model: ActuatorModel, a: number, b: number): boolean {
  return model.optimal.some((c) => c.a === a && c.b === b);
}
