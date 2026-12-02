import {
  Z_MIN_EXCLUSIVE,
  isOptimal,
  type ActuatorModel,
} from "../data/phobos-bt";
import { thicknessRange, type LeafInfo } from "./lookup";

export interface SuggestInput {
  model: ActuatorModel;
  /** Distance from the leaf axis to the pillar face, in mm. */
  x: number;
  /** Required opening angle, in degrees. */
  minAlpha: number;
  leaf?: LeafInfo;
}

export interface Suggestion {
  a: number;
  b: number;
  alpha: number;
  z: number;
  optimal: boolean;
  /** Whether b is inside the table 1 range; null when no leaf data or leaf off the table. */
  inThicknessRange: boolean | null;
}

/**
 * Table cells reaching at least `minAlpha` with Z = b - x above 60 mm, best
 * first: optimal cells, then a and b closest to each other (steadier speed and
 * force, section 6.1), then the smallest angle that still reaches the target.
 */
export function suggest({
  model,
  x,
  minAlpha,
  leaf,
}: SuggestInput): Suggestion[] {
  const range = leaf ? thicknessRange(model, leaf) : null;
  const out: Suggestion[] = [];

  model.bValues.forEach((b, row) => {
    const z = b - x;
    if (z <= Z_MIN_EXCLUSIVE) return;
    model.aValues.forEach((a, col) => {
      const alpha = model.alpha[row]?.[col];
      if (alpha == null || alpha < minAlpha) return;
      out.push({
        a,
        b,
        alpha,
        z,
        optimal: isOptimal(model, a, b),
        inThicknessRange: range ? b >= range.min && b <= range.max : null,
      });
    });
  });

  return out.sort(
    (p, q) =>
      Number(q.optimal) - Number(p.optimal) ||
      Math.abs(p.a - p.b) - Math.abs(q.a - q.b) ||
      p.alpha - q.alpha ||
      p.b - q.b,
  );
}
