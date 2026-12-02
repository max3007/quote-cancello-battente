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
