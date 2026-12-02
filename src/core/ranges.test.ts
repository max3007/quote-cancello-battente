import { describe, expect, it } from "vitest";
import { FAAC_S450H } from "../data/faac/s450h";
import { checkRange, rangeIndex, rangeOptions } from "./ranges";

const M = FAAC_S450H;

describe("rangeIndex", () => {
  it("finds the printed range, including its ends", () => {
    expect(rangeIndex(M.xRanges, 20)).toBe(0);
    expect(rangeIndex(M.xRanges, 24)).toBe(0);
    expect(rangeIndex(M.xRanges, 25)).toBe(1);
    expect(rangeIndex(M.xRanges, 170)).toBe(15);
  });

  it("puts values between two ranges in the lower one", () => {
    expect(rangeIndex(M.xRanges, 24.5)).toBe(0);
  });

  it("returns null outside the table", () => {
    expect(rangeIndex(M.xRanges, 19)).toBeNull();
    expect(rangeIndex(M.xRanges, 171)).toBeNull();
    expect(rangeIndex(M.aRanges, 176)).toBeNull();
  });
});

describe("rangeOptions", () => {
  it("lists the row's cells reaching the angle, smallest angle first", () => {
    const list = rangeOptions(M, 30, 105);
    expect(list.map((o) => `${o.aMin}-${o.aMax} ${o.alpha}`)).toEqual([
      "115-124 108",
      "125-134 110",
      "135-144 110",
    ]);
  });

  it("derives b from the prescribed hole", () => {
    const [first] = rangeOptions(M, 40, 111);
    expect(first).toMatchObject({
      aMin: 145,
      alpha: 111,
      hole: 2,
      z: 75,
      b: 115,
    });
  });

  it("returns nothing outside the table", () => {
    expect(rangeOptions(M, 10, 90)).toEqual([]);
  });
});

describe("checkRange", () => {
  it("gives angle and hole when b matches the hole", () => {
    const r = checkRange(M, 140, 180, 80);
    expect(r).toMatchObject({ alpha: 111, hole: 1, z: 100, expectedB: 130 });
    expect(r.warnings).toEqual(["WRONG_HOLE"]);
    expect(checkRange(M, 140, 132, 80).warnings).toEqual([]);
  });

  it("flags values outside the table or on empty cells", () => {
    expect(checkRange(M, 100, 150, 200).warnings).toEqual(["X_OUT_OF_TABLE"]);
    expect(checkRange(M, 60, 150, 80).warnings).toEqual(["A_OUT_OF_TABLE"]);
    expect(checkRange(M, 80, 120, 20).warnings).toEqual(["EMPTY_CELL"]);
  });
});
