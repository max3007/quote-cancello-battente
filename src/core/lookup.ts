import {
  cellAlpha,
  isOptimal,
  type ActuatorModel,
  type BRange,
  type GridCell,
  type WeightClass,
} from "../data/types";

export type WarningCode =
  | "Z_TOO_SMALL"
  | "B_ABOVE_TABLE"
  | "OUT_OF_TABLE"
  | "B_OUTSIDE_THICKNESS_RANGE"
  | "THICKNESS_ABOVE_TABLE";

export interface Warning {
  code: WarningCode;
}

export interface LeafInfo {
  /** Half leaf thickness S, in mm. */
  s: number;
  weight: WeightClass;
}

export interface VerifyInput {
  model: ActuatorModel;
  a: number;
  b: number;
  x: number;
  leaf?: LeafInfo;
}

export interface VerifyResult {
  /** Opening angle from the table (conservative for off-grid values), or null. */
  alpha: number | null;
  /** True when a and b both fall exactly on the table grid. */
  onGrid: boolean;
  /** Table cells the angle was taken from. */
  cells: GridCell[];
  optimal: boolean;
  z: number;
  /** Allowed b range from table 1, when leaf data was given and is in the table. */
  thicknessRange: BRange | null;
  warnings: Warning[];
}

/** Grid values that bracket `value`: one value when on the grid, null when outside. */
function bracket(grid: readonly number[], value: number): number[] | null {
  const first = grid[0];
  const last = grid[grid.length - 1];
  if (
    first === undefined ||
    last === undefined ||
    value < first ||
    value > last
  )
    return null;
  if (grid.includes(value)) return [value];
  const hi = grid.findIndex((g) => g > value);
  return [grid[hi - 1]!, grid[hi]!];
}

/**
 * Opening angle for (a, b). Off-grid values take the smallest angle among the
 * surrounding cells, so the result never overstates what the manual allows.
 */
export function tableAlpha(
  model: ActuatorModel,
  a: number,
  b: number,
): { alpha: number | null; cells: GridCell[] } {
  const as = bracket(model.aValues, a);
  const bs = bracket(model.bValues, b);
  if (!as || !bs) return { alpha: null, cells: [] };
  const cells = as.flatMap((ca) => bs.map((cb) => ({ a: ca, b: cb })));
  const values = cells.map((c) => cellAlpha(model, c.a, c.b));
  if (values.some((v) => v === null)) return { alpha: null, cells };
  return { alpha: Math.min(...(values as number[])), cells };
}

/**
 * Table 1 b range for a leaf. S values between table rows use the next row up;
 * S below the first row uses the first row; S above the last row returns null.
 * Models without a thickness table return undefined.
 */
export function thicknessRange(
  model: ActuatorModel,
  leaf: LeafInfo,
): BRange | null | undefined {
  if (!model.thicknessTable) return undefined;
  const row = model.thicknessTable.find((r) => r.s >= leaf.s);
  return row ? row.bRange[leaf.weight] : null;
}

export function verify({ model, a, b, x, leaf }: VerifyInput): VerifyResult {
  const { alpha, cells } = tableAlpha(model, a, b);
  const z = b - x;
  const warnings: Warning[] = [];

  if (z <= model.zMinExclusive) warnings.push({ code: "Z_TOO_SMALL" });

  const maxB = model.bValues[model.bValues.length - 1]!;
  if (b > maxB) warnings.push({ code: "B_ABOVE_TABLE" });
  else if (alpha === null) warnings.push({ code: "OUT_OF_TABLE" });

  const found = leaf ? thicknessRange(model, leaf) : undefined;
  const range = found ?? null;
  if (found === null) warnings.push({ code: "THICKNESS_ABOVE_TABLE" });
  else if (range && (b < range.min || b > range.max))
    warnings.push({ code: "B_OUTSIDE_THICKNESS_RANGE" });

  const onGrid = cells.length === 1;
  return {
    alpha,
    onGrid,
    cells,
    optimal: onGrid && isOptimal(model, a, b),
    z,
    thicknessRange: range,
    warnings,
  };
}
