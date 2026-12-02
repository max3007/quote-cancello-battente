import { describe, expect, it } from "vitest";
import { findModel } from "../data/catalog";
import { verify } from "./lookup";
import { suggest } from "./suggest";

const A25 = findModel("bft-phobos-bt-a25")!;
const A40 = findModel("bft-phobos-bt-a40")!;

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
