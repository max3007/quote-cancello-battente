import { describe, expect, it } from "vitest";
import { ALL_MODELS } from "../catalog";
import { isRecommended } from "../types";
import { FAAC_415, FAAC_415_L, FAAC_S418_OPEN_STOP } from "./faac";

const faac = ALL_MODELS.filter(isRecommended);

describe.each(faac)("$name configurations", (model) => {
  it("keeps Z = b - x at its minimum when x is at its maximum", () => {
    for (const c of model.configs) expect(c.b - c.xMax).toBe(c.zMin);
  });

  it("follows a + b = C at 90° and a + b < C beyond", () => {
    for (const c of model.configs) {
      // Table B of the 400 manual prints a 200, b 160, c 380 for 90°.
      if (model.id === "faac-400-long") expect(c.a + c.b).toBe(360);
      else if (c.alpha === 90) expect(c.a + c.b).toBe(c.stroke);
      else expect(c.a + c.b).toBeLessThan(c.stroke);
    }
  });

  it("stays within the model's stroke and limits", () => {
    for (const c of model.configs) {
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
