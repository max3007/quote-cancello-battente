import type { RecommendedConfig, RecommendedModel } from "../data/types";

export type RecommendedWarning =
  "X_ABOVE_MAX" | "Z_TOO_SMALL" | "AB_DIFFERENCE" | "STROKE_TOO_SHORT";

/** What a + b says about the opening, by the manual's rule a + b = C at 90°. */
export type Opening = "90" | "over90";

export interface RecommendedCheck {
  z: number;
  /** a + b: the stroke needed for a 90° opening. */
  strokeFor90: number;
  /** Null when the stroke cannot reach 90°. */
  opening: Opening | null;
  /** Manual configuration matching a and b exactly, if any. */
  matched: RecommendedConfig | null;
  warnings: RecommendedWarning[];
}

/**
 * Configurations reaching at least `minAlpha` that fit x, smallest angle
 * first (a and b closer to each other on ties).
 */
export function recommendedFor(
  model: RecommendedModel,
  x: number,
  minAlpha: number,
): RecommendedConfig[] {
  return model.configs
    .filter((c) => c.alpha >= minAlpha && x <= c.xMax && c.b - x >= c.zMin)
    .sort(
      (p, q) => p.alpha - q.alpha || Math.abs(p.a - p.b) - Math.abs(q.a - q.b),
    );
}

/** Checks measured a, b and x against the manual's general rules. */
export function checkRecommended(
  model: RecommendedModel,
  a: number,
  b: number,
  x: number,
): RecommendedCheck {
  const z = b - x;
  const strokeFor90 = a + b;
  const matched = model.configs.find((c) => c.a === a && c.b === b) ?? null;
  const warnings: RecommendedWarning[] = [];
  if (x > model.xMax) warnings.push("X_ABOVE_MAX");
  if (z < model.zMin) warnings.push("Z_TOO_SMALL");
  if (!matched && Math.abs(a - b) > model.maxAbDifference)
    warnings.push("AB_DIFFERENCE");
  const opening: Opening | null =
    strokeFor90 > model.maxStroke
      ? null
      : strokeFor90 === model.maxStroke
        ? "90"
        : "over90";
  if (opening === null) warnings.push("STROKE_TOO_SHORT");
  return { z, strokeFor90, opening, matched, warnings };
}
