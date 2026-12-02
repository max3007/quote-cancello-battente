import { describe, expect, it } from "vitest";
import { findTableModel } from "../data/catalog";
import { verify } from "./lookup";
import { suggest } from "./suggest";

const A25 = findTableModel("bft-phobos-bt-a25")!;
const A40 = findTableModel("bft-phobos-bt-a40")!;

describe("suggest", () => {
  it("puts optimal cells first", () => {
    const [first, second] = suggest({ model: A25, x: 50, minAlpha: 90 });
    expect(first).toMatchObject({ optimal: true });
    expect(second).toMatchObject({ optimal: true });
  });

  it("only returns cells reaching the required angle", () => {
    const list = suggest({ model: A40, x: 60, minAlpha: 115 });
    expect(list.length).toBeGreaterThan(0);
    for (const s of list) expect(s.alpha).toBeGreaterThanOrEqual(115);
  });

  it("only returns cells with Z above 60 mm", () => {
    const list = suggest({ model: A25, x: 100, minAlpha: 85 });
    for (const s of list) expect(s.z).toBeGreaterThan(60);
    // b=160 gives Z=60: excluded
    expect(list.some((s) => s.b === 160)).toBe(false);
    expect(list.some((s) => s.b === 170)).toBe(true);
  });

  it("ranks a close to b before far apart values", () => {
    const list = suggest({ model: A40, x: 50, minAlpha: 100 }).filter(
      (s) => !s.optimal,
    );
    const gaps = list.map((s) => Math.abs(s.a - s.b));
    gaps.slice(1).forEach((g, i) => expect(g).toBeGreaterThanOrEqual(gaps[i]!));
  });

  it("returns nothing when no cell fits", () => {
    expect(suggest({ model: A25, x: 50, minAlpha: 120 })).toEqual([]);
    expect(suggest({ model: A25, x: 200, minAlpha: 85 })).toEqual([]);
  });

  it("flags b against table 1 without filtering", () => {
    const leaf = { s: 20, weight: 125 } as const;
    const list = suggest({ model: A25, x: 30, minAlpha: 90, leaf });
    expect(list.some((s) => s.inThicknessRange === true)).toBe(true);
    expect(list.some((s) => s.inThicknessRange === false)).toBe(true);
    expect(
      suggest({ model: A25, x: 30, minAlpha: 90 })[0]?.inThicknessRange,
    ).toBeNull();
  });

  it("agrees with verify on every suggestion", () => {
    for (const model of [A25, A40]) {
      for (const s of suggest({ model, x: 40, minAlpha: 90 })) {
        const r = verify({ model, a: s.a, b: s.b, x: 40 });
        expect(r.alpha).toBe(s.alpha);
        expect(r.optimal).toBe(s.optimal);
        expect(r.warnings).toEqual([]);
      }
    }
  });
});

describe("suggest with B-series limits", () => {
  const B25 = findTableModel("bft-phobos-bt-b25")!;
  const B40 = findTableModel("bft-phobos-bt-b40")!;

  it("returns nothing when x exceeds the model's maximum", () => {
    expect(suggest({ model: B25, x: 181, minAlpha: 85 })).toEqual([]);
    expect(
      suggest({ model: B25, x: 130, minAlpha: 85 }).length,
    ).toBeGreaterThan(0);
  });

  it("leaves out Z that no rear bracket reaches", () => {
    const list = suggest({ model: B40, x: 0, minAlpha: 90 });
    expect(list.length).toBeGreaterThan(0);
    for (const s of list) expect(s.z).toBeLessThanOrEqual(225);
  });

  it("prefers the supplied bracket over optional ones", () => {
    const list = suggest({ model: B25, x: 30, minAlpha: 90 });
    const firstOptional = list.findIndex((s) => s.rearBracket?.optional);
    const lastStandard = list.findLastIndex((s) => !s.rearBracket?.optional);
    expect(firstOptional).toBeGreaterThan(lastStandard);
  });

  it("agrees with verify's bracket on every suggestion", () => {
    for (const s of suggest({ model: B40, x: 50, minAlpha: 95 })) {
      const r = verify({ model: B40, a: s.a, b: s.b, x: 50 });
      expect(r.rearBracket).toEqual(s.rearBracket);
      expect(r.alpha).toBe(s.alpha);
    }
  });
});

describe("suggest on irregular grids", () => {
  it("offers the Lux cells with the printed a and b", () => {
    const lux = findTableModel("bft-lux")!;
    const list = suggest({ model: lux, x: 0, minAlpha: 110 });
    expect(list.map((s) => `${s.a}/${s.b}`)).toContain("135/90");
    for (const s of list) {
      expect(lux.aValues).toContain(s.a);
      expect(s.z).toBeGreaterThan(45);
    }
  });

  it("marks Lux G cells that need the 110 mm bracket", () => {
    const list = suggest({
      model: findTableModel("bft-lux-g")!,
      x: 0,
      minAlpha: 100,
    });
    expect(list.find((s) => s.a === 235 && s.b === 95)?.specialBracket).toBe(
      true,
    );
    expect(list.find((s) => s.a === 215 && s.b === 95)?.specialBracket).toBe(
      false,
    );
  });
});

describe("suggest ranking with bracket-only cells", () => {
  it("lists Lux G cells that need the 110 mm bracket last", () => {
    const list = suggest({
      model: findTableModel("bft-lux-g")!,
      x: 0,
      minAlpha: 95,
    });
    const firstSpecial = list.findIndex((s) => s.specialBracket);
    const lastPlain = list.findLastIndex((s) => !s.specialBracket);
    expect(firstSpecial).toBeGreaterThan(lastPlain);
  });
});
