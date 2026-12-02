import {
  isOptimal,
  needsSpecialBracket,
  type ActuatorModel,
  type RearBracket,
} from "../data/types";
import { rearBracketFor, thicknessRange, type LeafInfo } from "./lookup";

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
  /** Rear bracket covering Z; null when the model lists no brackets. */
  rearBracket: RearBracket | null;
  /** True when the manual allows this cell only with a specific bracket. */
  specialBracket: boolean;
}

/**
 * Table cells reaching at least `minAlpha` with Z = b - x above the model's
 * minimum, best
 * first: optimal cells, then cells the supplied rear bracket can reach and
 * that need no special bracket, then
 * a and b closest to each other (steadier speed and force), then the smallest
 * angle that still reaches the target. Nothing fits when x exceeds the
 * model's maximum or no rear bracket covers Z.
 */
export function suggest({
  model,
  x,
  minAlpha,
  leaf,
}: SuggestInput): Suggestion[] {
  if (model.xMax !== undefined && x > model.xMax) return [];
  const range = leaf ? thicknessRange(model, leaf) : null;
  const out: Suggestion[] = [];

  model.bValues.forEach((b, row) => {
    const z = b - x;
    if (z <= model.zMinExclusive) return;
    const rearBracket = rearBracketFor(model, z);
    if (rearBracket === null) return;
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
        rearBracket: rearBracket ?? null,
        specialBracket: needsSpecialBracket(model, a, b),
      });
    });
  });

  return out.sort(
    (p, q) =>
      Number(q.optimal) - Number(p.optimal) ||
      Number(p.rearBracket?.optional ?? false) -
        Number(q.rearBracket?.optional ?? false) ||
      Number(p.specialBracket) - Number(q.specialBracket) ||
      Math.abs(p.a - p.b) - Math.abs(q.a - q.b) ||
      p.alpha - q.alpha ||
      p.b - q.b,
  );
}
