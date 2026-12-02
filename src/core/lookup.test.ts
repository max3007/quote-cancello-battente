import { describe, expect, it } from "vitest";
import { findTableModel } from "../data/catalog";
import { tableAlpha, thicknessRange, verify } from "./lookup";

const A25 = findTableModel("bft-phobos-bt-a25")!;
const A40 = findTableModel("bft-phobos-bt-a40")!;
const codes = (r: ReturnType<typeof verify>) => r.warnings.map((w) => w.code);

describe("tableAlpha", () => {
  it("returns the exact cell on the grid", () => {
    expect(tableAlpha(A40, 160, 170)).toEqual({
      alpha: 114,
      cells: [{ a: 160, b: 170 }],
    });
  });

  it("takes the smallest of the surrounding cells off the grid", () => {
    // a=135 between 130/140, b=145 between 140/150: cells 100, 95, 95, 92
    const r = tableAlpha(A25, 135, 145);
    expect(r.alpha).toBe(92);
    expect(r.cells).toHaveLength(4);
  });

  it("brackets on one axis only when the other is on the grid", () => {
    // A40 b=130, a between 180 (124) and 190 (123)
    expect(tableAlpha(A40, 185, 130)).toMatchObject({ alpha: 123 });
    expect(tableAlpha(A40, 185, 130).cells).toHaveLength(2);
  });

  it("returns null when a surrounding cell is empty", () => {
    // A25 b=120: a=160 is 95, a=170 is empty
    expect(tableAlpha(A25, 165, 120).alpha).toBeNull();
  });

  it("returns null outside the grid", () => {
    expect(tableAlpha(A25, 90, 150)).toEqual({ alpha: null, cells: [] });
    expect(tableAlpha(A40, 150, 270)).toEqual({ alpha: null, cells: [] });
  });
});

describe("thicknessRange", () => {
  it("uses the matching row", () => {
    expect(thicknessRange(A25, { s: 30, weight: 250 })).toEqual({
      min: 140,
      max: 210,
    });
  });

  it("rounds S up to the next row", () => {
    expect(thicknessRange(A40, { s: 25, weight: 125 })).toEqual({
      min: 130,
      max: 170,
    });
  });

  it("uses the first row below the table", () => {
    expect(thicknessRange(A40, { s: 10, weight: 125 })).toEqual({
      min: 130,
      max: 160,
    });
  });

  it("returns null above the table", () => {
    expect(thicknessRange(A25, { s: 60, weight: 125 })).toBeNull();
  });
});

describe("verify", () => {
  it("accepts an optimal on-grid installation with no warnings", () => {
    const r = verify({ model: A25, a: 150, b: 140, x: 70 });
    expect(r).toMatchObject({ alpha: 92, onGrid: true, optimal: true, z: 70 });
    expect(r.warnings).toEqual([]);
  });

  it("requires Z strictly greater than 60 mm", () => {
    expect(codes(verify({ model: A25, a: 150, b: 140, x: 80 }))).toContain(
      "Z_TOO_SMALL",
    );
    expect(codes(verify({ model: A25, a: 150, b: 140, x: 79 }))).not.toContain(
      "Z_TOO_SMALL",
    );
  });

  it("suggests a niche when b is above the table", () => {
    const r = verify({ model: A25, a: 100, b: 210, x: 100 });
    expect(r.alpha).toBeNull();
    expect(codes(r)).toEqual(["B_ABOVE_TABLE"]);
  });

  it("flags combinations missing from the table", () => {
    expect(codes(verify({ model: A25, a: 100, b: 100, x: 0 }))).toEqual([
      "OUT_OF_TABLE",
    ]);
  });

  it("is never optimal off the grid", () => {
    expect(verify({ model: A25, a: 151, b: 140, x: 0 }).optimal).toBe(false);
  });

  it("checks b against table 1 when leaf data is given", () => {
    const leaf = { s: 20, weight: 125 } as const;
    const ok = verify({ model: A25, a: 130, b: 110, x: 40, leaf });
    expect(ok.thicknessRange).toEqual({ min: 100, max: 120 });
    expect(ok.warnings).toEqual([]);
    const out = verify({ model: A25, a: 150, b: 140, x: 70, leaf });
    expect(codes(out)).toEqual(["B_OUTSIDE_THICKNESS_RANGE"]);
  });

  it("flags a leaf thicker than table 1", () => {
    const r = verify({
      model: A40,
      a: 160,
      b: 170,
      x: 100,
      leaf: { s: 55, weight: 250 },
    });
    expect(codes(r)).toEqual(["THICKNESS_ABOVE_TABLE"]);
  });
});

describe("verify with B-series limits", () => {
  const B25 = findTableModel("bft-phobos-bt-b25")!;
  const B40 = findTableModel("bft-phobos-bt-b40")!;

  it("flags x above the model's maximum", () => {
    expect(codes(verify({ model: B25, a: 140, b: 260, x: 190 }))).toContain(
      "X_ABOVE_MAX",
    );
    expect(codes(verify({ model: B25, a: 140, b: 140, x: 70 }))).not.toContain(
      "X_ABOVE_MAX",
    );
  });

  it("uses the supplied bracket when it reaches Z", () => {
    const r = verify({ model: B25, a: 140, b: 140, x: 40 });
    expect(r.rearBracket).toMatchObject({ zMax: 122, optional: false });
    expect(r.warnings).toEqual([]);
  });

  it("asks for an optional bracket beyond 122 mm", () => {
    const r = verify({ model: B25, a: 140, b: 140, x: 10 });
    expect(r.rearBracket).toMatchObject({ zMax: 155, optional: true });
    expect(codes(r)).toEqual(["OPTIONAL_BRACKET"]);
  });

  it("flags Z that no bracket reaches", () => {
    const r = verify({ model: B40, a: 100, b: 240, x: 0 });
    expect(r.rearBracket).toBeNull();
    expect(codes(r)).toEqual(["Z_ABOVE_BRACKETS"]);
  });

  it("does not check brackets on models that list none", () => {
    const r = verify({ model: A25, a: 100, b: 190, x: 0 });
    expect(r.rearBracket).toBeNull();
    expect(r.warnings).toEqual([]);
  });
});

describe("verify with bracket-only cells", () => {
  const LUX_G = findTableModel("bft-lux-g")!;

  it("flags a shaded cell", () => {
    expect(codes(verify({ model: LUX_G, a: 235, b: 95, x: 0 }))).toEqual([
      "SPECIAL_BRACKET",
    ]);
  });

  it("flags an off-grid value next to a shaded cell", () => {
    expect(codes(verify({ model: LUX_G, a: 220, b: 95, x: 0 }))).toContain(
      "SPECIAL_BRACKET",
    );
  });

  it("accepts a plain cell", () => {
    expect(verify({ model: LUX_G, a: 215, b: 95, x: 0 }).warnings).toEqual([]);
  });
});
