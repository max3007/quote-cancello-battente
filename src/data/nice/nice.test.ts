import { describe, expect, it } from "vitest";
import { findTableModel } from "../catalog";
import { cellAlpha, isOptimal, type ActuatorModel } from "../types";

const model = (id: string): ActuatorModel => {
  const m = findTableModel(id);
  if (!m) throw new Error(`unknown model ${id}`);
  return m;
};

// Points read from graph 2 of the manuals: lower bound of the zone.
describe("Nice values from the manuals", () => {
  it.each([
    ["nice-toona-4", 100, 200, 90],
    ["nice-toona-4", 130, 150, 100],
    ["nice-toona-4", 140, 130, 110],
    ["nice-toona-4", 180, 130, 90],
    ["nice-toona-to4006", 120, 140, 100],
    ["nice-toona-to4006", 150, 130, 90],
    ["nice-toona-5", 220, 170, 120],
    ["nice-toona-5", 190, 230, 110],
    ["nice-toona-5", 200, 230, 100],
    ["nice-toona-5", 140, 300, 100],
    ["nice-toona-5", 100, 340, 90],
    ["nice-toona-to5016", 200, 180, 120],
    ["nice-toona-to5016", 160, 250, 100],
    ["nice-toona-7", 270, 220, 95],
    ["nice-toona-7", 240, 180, 90],
    ["nice-wingo-4", 140, 100, 120],
    ["nice-wingo-4", 130, 130, 110],
    ["nice-wingo-4", 100, 190, 100],
    ["nice-wingo-5", 240, 130, 111],
    ["nice-wingo-5", 220, 200, 101],
    ["nice-wingo-5", 180, 250, 91],
  ] as const)("%s a=%i b=%i gives %i°", (id, a, b, alpha) => {
    expect(cellAlpha(model(id), a, b)).toBe(alpha);
  });

  it.each([
    // Outside the angle zones, below line "t" or in a "... ÷ 90°" zone.
    ["nice-toona-4", 100, 120],
    ["nice-toona-5", 150, 160],
    ["nice-toona-7", 200, 250],
    ["nice-wingo-4", 100, 100],
    ["nice-wingo-5", 150, 300],
  ] as const)("%s a=%i b=%i has no angle", (id, a, b) => {
    expect(cellAlpha(model(id), a, b)).toBeNull();
  });

  it("puts optimal cells on the recommended installation line", () => {
    for (const id of [
      "nice-toona-4",
      "nice-toona-to4006",
      "nice-toona-5",
      "nice-toona-to5016",
      "nice-toona-7",
      "nice-wingo-4",
    ])
      for (const { a, b } of model(id).optimal) expect(a, id).toBe(b);
    expect(isOptimal(model("nice-wingo-5"), 200, 180)).toBe(true);
    expect(isOptimal(model("nice-wingo-5"), 200, 200)).toBe(false);
  });

  it("uses D from table 1 as fixing distance", () => {
    expect(model("nice-toona-4").fixingDistanceC).toBe(730);
    expect(model("nice-toona-to4006").fixingDistanceC).toBe(695);
    expect(model("nice-toona-5").fixingDistanceC).toBe(880);
    expect(model("nice-toona-to5016").fixingDistanceC).toBe(845);
    expect(model("nice-toona-7").fixingDistanceC).toBe(1070);
    expect(model("nice-wingo-4").fixingDistanceC).toBe(700);
    expect(model("nice-wingo-5").fixingDistanceC).toBe(850);
  });
});

describe("Nice angle note", () => {
  it("explains that angles are zone minimums", () => {
    for (const id of ["nice-toona-4", "nice-wingo-5"])
      expect(model(id).angleNote).toMatch(/minimo della fascia/);
  });
});
