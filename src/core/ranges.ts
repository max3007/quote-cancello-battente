import type { RangeCell, RangeModel } from "../data/types";

/**
 * Index of the range holding `v`. Ranges are printed in whole mm, so a value
 * between two ranges (e.g. 84.5) belongs to the lower one.
 */
export function rangeIndex(
  ranges: readonly (readonly [number, number])[],
  v: number,
): number | null {
  const i = ranges.findIndex(
    ([min, max], k) => v >= min && v < (ranges[k + 1]?.[0] ?? max + 1),
  );
  const last = ranges[ranges.length - 1];
  if (i === ranges.length - 1 && last && v > last[1]) return null;
  return i === -1 ? null : i;
}

export interface RangeOption extends RangeCell {
  aMin: number;
  aMax: number;
  z: number;
  b: number;
}

/** Cells of x's row reaching `minAlpha`, smallest sufficient angle first. */
export function rangeOptions(
  model: RangeModel,
  x: number,
  minAlpha: number,
): RangeOption[] {
  const row = rangeIndex(model.xRanges, x);
  if (row === null) return [];
  const out: RangeOption[] = [];
  model.cells[row]!.forEach((cell, col) => {
    if (!cell || cell.alpha < minAlpha) return;
    const [aMin, aMax] = model.aRanges[col]!;
    const z = model.holeZ[cell.hole]!;
    out.push({ ...cell, aMin, aMax, z, b: x + z });
  });
  return out.sort((p, q) => p.alpha - q.alpha || p.aMin - q.aMin);
}

export type RangeWarning =
  "X_OUT_OF_TABLE" | "A_OUT_OF_TABLE" | "EMPTY_CELL" | "WRONG_HOLE";

export interface RangeCheck {
  alpha: number | null;
  hole: number | null;
  z: number;
  /** b the manual expects with the prescribed hole, or null. */
  expectedB: number | null;
  warnings: RangeWarning[];
}

/** Measured Z may differ from the hole's nominal Z by this much, mm. */
export const HOLE_TOLERANCE = 5;

export function checkRange(
  model: RangeModel,
  a: number,
  b: number,
  x: number,
): RangeCheck {
  const z = b - x;
  const row = rangeIndex(model.xRanges, x);
  const col = rangeIndex(model.aRanges, a);
  const none = { alpha: null, hole: null, z, expectedB: null };
  if (row === null) return { ...none, warnings: ["X_OUT_OF_TABLE"] };
  if (col === null) return { ...none, warnings: ["A_OUT_OF_TABLE"] };
  const cell = model.cells[row]![col];
  if (!cell) return { ...none, warnings: ["EMPTY_CELL"] };
  const holeZ = model.holeZ[cell.hole]!;
  const warnings: RangeWarning[] =
    Math.abs(z - holeZ) > HOLE_TOLERANCE ? ["WRONG_HOLE"] : [];
  return {
    alpha: cell.alpha,
    hole: cell.hole,
    z,
    expectedB: x + holeZ,
    warnings,
  };
}
