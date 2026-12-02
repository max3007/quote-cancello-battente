import { describe, expect, it } from "vitest";
import { findModel } from "../catalog";
import { cellAlpha, isOptimal, type ActuatorModel } from "../types";

const model = (id: string): ActuatorModel => {
  const m = findModel(id);
  if (!m) throw new Error(`unknown model ${id}`);
  return m;
};

const optimalAlphas = (m: ActuatorModel) =>
  m.optimal.map(({ a, b }) => cellAlpha(m, a, b));

// Cells read from the printed manuals, to catch shifted rows or columns.
describe("BFT values from the manuals", () => {
  it.each([
    ["bft-phobos-bt-a25", 130, 100, 114],
    ["bft-phobos-bt-a25", 170, 110, 95],
    ["bft-phobos-bt-a25", 100, 170, 101],
    ["bft-phobos-bt-a25", 100, 200, 87],
    ["bft-phobos-bt-a40", 100, 130, 100],
    ["bft-phobos-bt-a40", 180, 130, 124],
    ["bft-phobos-bt-a40", 230, 150, 95],
    ["bft-phobos-bt-a40", 130, 260, 91],
    ["bft-phobos-ac-a25", 180, 100, 115],
    ["bft-phobos-ac-a25", 100, 200, 96],
    ["bft-phobos-ac-a50", 210, 130, 129],
    ["bft-phobos-ac-a50", 130, 260, 100],
    ["bft-kustos-ultra-bt-a25", 190, 100, 93],
    ["bft-kustos-ultra-bt-a25", 100, 130, 99],
    ["bft-kustos-ultra-bt-a40", 220, 100, 101],
    ["bft-kustos-ultra-bt-a40", 100, 220, 95],
    ["bft-phobos-bt-b25", 180, 100, 106],
    ["bft-phobos-bt-b25", 110, 210, 91],
    ["bft-phobos-bt-b40", 230, 110, 126],
    ["bft-phobos-bt-b40", 120, 300, 97],
    ["bft-phobos-veloce-bt-b35", 180, 230, 110],
    ["bft-phobos-ac-b25", 140, 100, 119],
    ["bft-phobos-ac-b25", 100, 210, 90],
    ["bft-phobos-ac-b50", 180, 100, 130],
    ["bft-phobos-ac-b50", 120, 300, 89],
    ["bft-kustos-ultra-bt-b25", 190, 100, 93],
    ["bft-kustos-ultra-bt-b25", 110, 180, 92],
    ["bft-kustos-ultra-bt-b40", 160, 100, 124],
    ["bft-kustos-ultra-bt-b40", 120, 210, 97],
  ] as const)("%s a=%i b=%i gives %i°", (id, a, b, alpha) => {
    expect(cellAlpha(model(id), a, b)).toBe(alpha);
  });

  it("matches the highlighted optimal values", () => {
    expect(optimalAlphas(model("bft-phobos-bt-a25"))).toEqual([
      92, 92, 92, 92, 91, 90, 90,
    ]);
    expect(optimalAlphas(model("bft-phobos-bt-a40"))).toEqual([
      107, 109, 111, 113, 114, 109, 101,
    ]);
    expect(optimalAlphas(model("bft-phobos-ac-a25"))).toEqual([
      116, 115, 111, 107, 103, 99, 96,
    ]);
    expect(optimalAlphas(model("bft-phobos-ac-a50"))).toEqual([
      118, 115, 112, 107, 103, 101, 98, 95,
    ]);
    expect(optimalAlphas(model("bft-kustos-ultra-bt-a25"))).toEqual([
      93, 92, 92, 92, 92, 92, 92, 92, 92, 92,
    ]);
    expect(optimalAlphas(model("bft-kustos-ultra-bt-a40"))).toEqual([
      113, 116, 117, 117, 115, 110, 107, 103, 100, 96,
    ]);
  });

  it.each([
    // [model, a, b, bold in the guide]
    ["bft-phobos-ac-b25", 150, 130, true],
    ["bft-phobos-ac-b25", 100, 140, false],
    ["bft-phobos-ac-b25", 160, 130, false],
    ["bft-phobos-ac-b50", 230, 100, false],
    ["bft-phobos-ac-b50", 210, 220, true],
    ["bft-phobos-ac-b50", 100, 160, false],
    ["bft-kustos-ultra-bt-b25", 140, 120, true],
    ["bft-kustos-ultra-bt-b25", 150, 150, false],
    ["bft-kustos-ultra-bt-b25", 140, 150, true],
    ["bft-kustos-ultra-bt-b40", 160, 160, true],
    ["bft-kustos-ultra-bt-b40", 100, 170, false],
    ["bft-kustos-ultra-bt-b40", 140, 190, true],
  ] as const)("%s a=%i b=%i bold: %s", (id, a, b, bold) => {
    expect(isOptimal(model(id), a, b)).toBe(bold);
  });

  it("has no optimal cells for Phobos BT B (zone only, no bold)", () => {
    expect(model("bft-phobos-bt-b25").optimal).toEqual([]);
    expect(model("bft-phobos-bt-b40").optimal).toEqual([]);
  });

  it("shares one table between Phobos BT B40 and Veloce BT B35", () => {
    const b40 = model("bft-phobos-bt-b40");
    const b35 = model("bft-phobos-veloce-bt-b35");
    expect(b35.alpha).toBe(b40.alpha);
    expect(b35.fixingDistanceC).toBe(860);
  });

  it("returns null for empty cells and values off the grid", () => {
    const a25 = model("bft-phobos-bt-a25");
    expect(cellAlpha(a25, 100, 100)).toBeNull();
    expect(cellAlpha(a25, 135, 100)).toBeNull();
    expect(cellAlpha(model("bft-phobos-bt-a40"), 100, 120)).toBeNull();
  });

  it("recognises optimal cells", () => {
    const a25 = model("bft-phobos-bt-a25");
    expect(isOptimal(a25, 150, 140)).toBe(true);
    expect(isOptimal(a25, 140, 140)).toBe(false);
  });
});
