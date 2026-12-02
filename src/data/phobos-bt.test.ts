import { describe, expect, it } from "vitest";
import { MODELS, cellAlpha, isOptimal, type ActuatorModel } from "./phobos-bt";

const models = Object.values(MODELS);

describe.each(models)("$name table data", (model: ActuatorModel) => {
  it("has one row per b value and one column per a value", () => {
    expect(model.alpha).toHaveLength(model.bValues.length);
    for (const row of model.alpha)
      expect(row).toHaveLength(model.aValues.length);
  });

  it("has grid headers in 10 mm steps", () => {
    for (const values of [model.aValues, model.bValues]) {
      values.slice(1).forEach((v, i) => expect(v - values[i]!).toBe(10));
    }
  });

  // Transcription sanity check: for a fixed a, a larger b never opens wider.
  it("has non-increasing alpha down each column", () => {
    model.aValues.forEach((_, col) => {
      const column = model.alpha
        .map((row) => row[col])
        .filter((v) => v != null);
      column
        .slice(1)
        .forEach((v, i) => expect(v).toBeLessThanOrEqual(column[i]!));
    });
  });

  it("has each row's filled cells contiguous", () => {
    for (const row of model.alpha) {
      const filled = row.map((v) => v != null);
      const first = filled.indexOf(true);
      const last = filled.lastIndexOf(true);
      expect(filled.slice(first, last + 1).every(Boolean)).toBe(true);
    }
  });

  it("has every optimal cell inside the table", () => {
    for (const { a, b } of model.optimal)
      expect(cellAlpha(model, a, b)).not.toBeNull();
  });
});

describe("values from the manual (fig. B)", () => {
  it.each([
    ["A25", 130, 100, 114],
    ["A25", 170, 110, 95],
    ["A25", 100, 170, 101],
    ["A25", 100, 200, 87],
    ["A40", 100, 130, 100],
    ["A40", 180, 130, 124],
    ["A40", 230, 150, 95],
    ["A40", 130, 260, 91],
  ] as const)("%s a=%i b=%i gives %i°", (id, a, b, alpha) => {
    expect(cellAlpha(MODELS[id], a, b)).toBe(alpha);
  });

  it("matches the highlighted optimal values", () => {
    const optimalAlphas = (m: ActuatorModel) =>
      m.optimal.map(({ a, b }) => cellAlpha(m, a, b));
    expect(optimalAlphas(MODELS.A25)).toEqual([92, 92, 92, 92, 91, 90, 90]);
    expect(optimalAlphas(MODELS.A40)).toEqual([
      107, 109, 111, 113, 114, 109, 101,
    ]);
  });

  it("returns null for empty cells and values off the grid", () => {
    expect(cellAlpha(MODELS.A25, 100, 100)).toBeNull();
    expect(cellAlpha(MODELS.A25, 135, 100)).toBeNull();
    expect(cellAlpha(MODELS.A40, 100, 120)).toBeNull();
  });

  it("recognises optimal cells", () => {
    expect(isOptimal(MODELS.A25, 150, 140)).toBe(true);
    expect(isOptimal(MODELS.A25, 140, 140)).toBe(false);
  });
});
