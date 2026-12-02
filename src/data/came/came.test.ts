import { describe, expect, it } from "vitest";
import { findModel } from "../catalog";
import { isRecommended, type RecommendedModel } from "../types";

const model = (id: string): RecommendedModel => {
  const m = findModel(id);
  if (!m || !isRecommended(m)) throw new Error(`unknown model ${id}`);
  return m;
};

// [model, angle, a, b, x max (C max), E], read from the manuals.
describe("CAME values from the manuals", () => {
  it.each([
    ["came-ati-3000", 90, 130, 130, 60, 720],
    ["came-ati-3000", 120, 130, 110, 50, 720],
    ["came-ati-5000", 90, 200, 200, 120, 920],
    ["came-ati-5000", 130, 200, 140, 70, 920],
    ["came-krono-300", 120, 130, 110, 50, 910],
    ["came-krono-510", 130, 200, 140, 70, 1310],
    ["came-axo-3", 120, 150, 80, 0, 800],
    ["came-axo-3", 120, 140, 100, 50, 800],
    ["came-axo-5", 90, 200, 220, 150, 1100],
    ["came-axo-5", 120, 220, 220, 100, 1100],
  ] as const)("%s %i°: a %i b %i x max %i E %i", (id, alpha, a, b, xMax, e) => {
    const m = model(id);
    expect(m.configs).toContainEqual({ alpha, a, b, xMax, zMin: b - xMax });
    expect(m.fixingDistanceC).toBe(e);
  });

  it("states no stroke rule", () => {
    for (const id of ["came-ati-3000", "came-krono-510", "came-axo-5"])
      expect(model(id).strokeRule).toBe(false);
  });
});
