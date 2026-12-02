import { describe, expect, it } from "vitest";
import { ALL_MODELS } from "../catalog";
import { isRecommended } from "../types";
import { FAAC_415, FAAC_415_L, FAAC_S418_OPEN_STOP } from "./faac";
import { FAAC_S450H } from "./s450h";

const recommended = ALL_MODELS.filter(isRecommended);

describe.each(recommended)("$name configurations", (model) => {
  it("keeps Z = b - x at its minimum when x is at its maximum", () => {
    for (const c of model.configs) expect(c.b - c.xMax).toBe(c.zMin);
  });

  it("follows a + b = C at 90° and a + b < C beyond, when stated", () => {
    if (!model.strokeRule) return;
    for (const c of model.configs) {
      if (c.stroke === undefined) throw new Error("missing stroke");
      // Table B of the 400 manual prints a 200, b 160, c 380 for 90°.
      if (model.id === "faac-400-long") expect(c.a + c.b).toBe(360);
      else if (c.alpha === 90) expect(c.a + c.b).toBe(c.stroke);
      else expect(c.a + c.b).toBeLessThan(c.stroke);
    }
  });

  it("stays within the model's stroke and limits", () => {
    for (const c of model.configs) {
      if (c.stroke !== undefined && model.maxStroke !== undefined)
        expect(c.stroke).toBeLessThanOrEqual(model.maxStroke);
      expect(c.xMax).toBeLessThanOrEqual(model.xMax);
      expect(c.zMin).toBeGreaterThanOrEqual(model.zMin);
    }
  });
});

describe("FAAC values from the manuals", () => {
  it("swaps the manual's A and B into this app's b and a", () => {
    // 415 at 110°: manual A = 120, B = 135.
    expect(FAAC_415.configs[1]).toMatchObject({ a: 135, b: 120 });
    // S418 with opening stop at 90°: manual A = 175, B = 165.
    expect(FAAC_S418_OPEN_STOP.configs[0]).toMatchObject({ a: 165, b: 175 });
  });

  it("has the fixing distances L", () => {
    expect(FAAC_415.fixingDistanceC).toBe(1110);
    expect(FAAC_415_L.fixingDistanceC).toBe(1290);
  });
});

describe("FAAC S450H table", () => {
  const M = FAAC_S450H;

  it("has one row per x range and one column per a range", () => {
    expect(M.cells).toHaveLength(M.xRanges.length);
    for (const row of M.cells) expect(row).toHaveLength(M.aRanges.length);
  });

  it("has contiguous ranges", () => {
    for (const ranges of [M.aRanges, M.xRanges])
      ranges
        .slice(1)
        .forEach(([min], i) => expect(min).toBe(ranges[i]![1] + 1));
  });

  it("has each row's cells contiguous and holes 1 to 3", () => {
    for (const row of M.cells) {
      const filled = row.map((c) => c !== null);
      const first = filled.indexOf(true);
      const last = filled.lastIndexOf(true);
      expect(filled.slice(first, last + 1).every(Boolean)).toBe(true);
      for (const c of row) if (c) expect([1, 2, 3]).toContain(c.hole);
    }
  });

  it.each([
    // [x row, a column, alpha, hole] read from table 1
    [0, 6, 115, 3],
    [2, 7, 111, 2],
    [6, 6, 111, 1],
    [8, 5, 106, 1],
    [10, 1, 90, 2],
    [15, 0, 90, 1],
    [9, 7, 92, 1],
  ] as const)("row %i column %i is %i° hole %i", (r, col, alpha, hole) => {
    expect(M.cells[r]![col]).toEqual({ alpha, hole });
  });
});
