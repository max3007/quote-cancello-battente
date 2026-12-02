/**
 * Installation data model for external linear swing gate actuators.
 *
 * Every number comes from the manufacturer's manual and is transcribed
 * verbatim. Symbols follow the BFT convention:
 * - a: horizontal distance from the hinge axis to the rear pivot P
 * - b: distance from the leaf axis to the rear pivot P
 * - x: distance from the leaf axis to the pillar face
 * - Z: b - x, length of rear bracket beyond the pillar face
 * - C: fixing distance from rear pivot P to front bracket F (gate closed)
 * - S: half the leaf thickness
 * - alpha: leaf opening angle
 */

/** Leaf weight classes used by the b range table (BFT "table 1"). */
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

/** A rear (pillar) bracket and the Z range it covers. */
export interface RearBracket {
  name: string;
  zMin: number;
  zMax: number;
  /** True when the bracket is sold separately. */
  optional: boolean;
}

/** Model whose manual gives an a x b -> alpha table. */
export interface ActuatorModel {
  kind?: "table";
  /** Stable identifier, e.g. "bft-phobos-bt-a25". */
  id: string;
  brand: string;
  family: string;
  name: string;
  /** Manual the data comes from (document code and figure). */
  source: string;
  /** Mounting notes stated in the manual's text, shown under the results. */
  notes: readonly string[];
  /** Fixing distance C between rear pivot and front bracket, in mm. */
  fixingDistanceC: number;
  /** Maximum useful stroke ("Cu MAX"), in mm. */
  maxStroke: number;
  /** Overall body length, in mm. */
  bodyLength: number;
  /** Z = b - x must be greater than this value, in mm. */
  zMinExclusive: number;
  /** Maximum x allowed by the manual, in mm, when it states one. */
  xMax?: number;
  /** Rear brackets with their Z range, when the manual lists them. */
  rearBrackets?: readonly RearBracket[];
  /** How to read the alpha values, when the manual is not a plain table. */
  angleNote?: string;
  /** Leaf thickness the alpha table was computed for, in mm, when stated. */
  referenceLeafThickness?: number;
  /** Column headers of the alpha table (a values, mm). */
  aValues: readonly number[];
  /** Row headers of the alpha table (b values, mm). */
  bValues: readonly number[];
  /** Maximum opening angle in degrees, indexed [row of b][column of a]. */
  alpha: readonly (readonly (number | null)[])[];
  /** Cells highlighted in the manual as optimal. */
  optimal: readonly GridCell[];
  /** Cells the manual allows only with a specific bracket. */
  bracketOnlyCells?: { bracket: string; cells: readonly GridCell[] };
  /** Allowed b range by half leaf thickness S and leaf weight, when given. */
  thicknessTable?: readonly ThicknessRow[];
}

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

/** 10 mm grid values from `from` to `to`, inclusive. */
export function range10(from: number, to: number): number[] {
  const out: number[] = [];
  for (let v = from; v <= to; v += 10) out.push(v);
  return out;
}

/**
 * Optimal cells written as, for each b, the range of a values highlighted in
 * the manual: `{ 100: [100, 120] }` means a = 100, 110, 120 at b = 100.
 */
export function optimalRanges(
  ranges: Record<number, readonly [number, number]>,
): GridCell[] {
  return Object.entries(ranges).flatMap(([b, [from, to]]) =>
    range10(from, to).map((a) => ({ a, b: Number(b) })),
  );
}

/** True when the manual allows this cell only with a specific bracket. */
export function needsSpecialBracket(
  model: ActuatorModel,
  a: number,
  b: number,
): boolean {
  return (
    model.bracketOnlyCells?.cells.some((c) => c.a === a && c.b === b) ?? false
  );
}

/** One installation the manual recommends, in this app's a/b/x convention. */
export interface RecommendedConfig {
  /** Opening angle the configuration is meant for, in degrees. */
  alpha: number;
  a: number;
  b: number;
  /** Useful stroke C to set, in mm, when the manual gives it. */
  stroke?: number;
  /** Largest x for this configuration, in mm. */
  xMax: number;
  /** Smallest Z = b - x for this configuration, in mm. */
  zMin: number;
}

/**
 * Model whose manual gives only a few recommended configurations plus the
 * rules a + b = C for 90° and a + b < C beyond 90°, with no angle table.
 */
export interface RecommendedModel {
  kind: "recommended";
  id: string;
  brand: string;
  family: string;
  name: string;
  source: string;
  /** Mounting notes stated in the manual's text, shown under the results. */
  notes: readonly string[];
  /** Distance from rear pivot to front bracket (L in FAAC manuals), mm. */
  fixingDistanceC: number;
  /** Largest useful stroke the model allows, in mm, when stated. */
  maxStroke?: number;
  /** True when the manual states a + b = C for 90°, a + b < C beyond. */
  strokeRule: boolean;
  /** Smallest Z = b - x over all configurations, in mm (inclusive). */
  zMin: number;
  /** Largest x over all configurations, in mm. */
  xMax: number;
  /** Largest recommended difference between a and b, in mm, if stated. */
  maxAbDifference?: number;
  /** What the manual says about other a and b, when it gives no rule. */
  angleHint?: string;
  /** How the manual names a, b and x, e.g. "a = B, b = A, x = D". */
  manualLabels: string;
  configs: readonly RecommendedConfig[];
}

/** Angle and rear bracket hole for one cell of a range table. */
export interface RangeCell {
  alpha: number;
  hole: number;
}

/**
 * Model whose manual gives the angle and the rear bracket hole by ranges of
 * a and x; b follows from the hole: b = x + Z of that hole.
 */
export interface RangeModel {
  kind: "range";
  id: string;
  brand: string;
  family: string;
  name: string;
  source: string;
  /** Mounting notes stated in the manual's text, shown under the results. */
  notes: readonly string[];
  /** Distance from rear pivot to front bracket, mm. */
  fixingDistanceC: number;
  maxStroke: number;
  /** Largest x in the table, mm. */
  xMax: number;
  /** How the manual names a, b and x. */
  manualLabels: string;
  /** Column ranges of a, inclusive, mm. */
  aRanges: readonly (readonly [number, number])[];
  /** Row ranges of x, inclusive, mm. */
  xRanges: readonly (readonly [number, number])[];
  /** Cells indexed [row of x][column of a]; null where the table is empty. */
  cells: readonly (readonly (RangeCell | null)[])[];
  /** Z of each rear bracket hole, by hole number, mm. */
  holeZ: Readonly<Record<number, number>>;
}

export type Model = ActuatorModel | RecommendedModel | RangeModel;

export const isRecommended = (m: Model): m is RecommendedModel =>
  m.kind === "recommended";

export const isRangeModel = (m: Model): m is RangeModel => m.kind === "range";

export const isTableModel = (m: Model): m is ActuatorModel =>
  m.kind === undefined || m.kind === "table";
