import { describe, expect, it } from "vitest";
import {
  FAAC_400,
  FAAC_400_LONG,
  FAAC_415,
  FAAC_S418_STOPS,
} from "../data/faac/faac";
import { CAME_AXO_3, CAME_KRONO_300 } from "../data/came/came";
import { checkRecommended, recommendedFor } from "./recommended";

describe("recommendedFor", () => {
  it("returns the configurations that fit x, smallest angle first", () => {
    const list = recommendedFor(FAAC_415, 50, 90);
    expect(list.map((c) => c.alpha)).toEqual([90, 110]);
  });

  it("drops configurations whose x max is exceeded", () => {
    expect(recommendedFor(FAAC_415, 70, 90).map((c) => c.alpha)).toEqual([90]);
    expect(recommendedFor(FAAC_415, 86, 90)).toEqual([]);
  });

  it("drops configurations below the required angle", () => {
    expect(recommendedFor(FAAC_415, 0, 100).map((c) => c.alpha)).toEqual([110]);
  });

  it("orders ties by a and b closeness", () => {
    const list = recommendedFor(FAAC_S418_STOPS, 0, 90);
    expect(list.map((c) => c.alpha)).toEqual([90, 90, 110]);
  });
});

describe("checkRecommended", () => {
  it("accepts a manual configuration as is", () => {
    const r = checkRecommended(FAAC_415, 145, 145, 85);
    expect(r.matched?.alpha).toBe(90);
    expect(r.z).toBe(60);
    expect(r.warnings).toEqual([]);
  });

  it("reads a + b against the useful stroke", () => {
    expect(checkRecommended(FAAC_415, 150, 145, 50).opening).toBe("90");
    expect(checkRecommended(FAAC_415, 130, 130, 50).opening).toBe("over90");
    const short = checkRecommended(FAAC_415, 160, 150, 50);
    expect(short.opening).toBe("short");
    expect(short.warnings).toContain("STROKE_TOO_SHORT");
  });

  it("flags x above the maximum and Z below the minimum", () => {
    const r = checkRecommended(FAAC_415, 140, 140, 90);
    expect(r.warnings).toEqual(
      expect.arrayContaining(["X_ABOVE_MAX", "Z_TOO_SMALL"]),
    );
  });

  it("flags a and b too far apart", () => {
    expect(checkRecommended(FAAC_415, 150, 105, 0).warnings).toContain(
      "AB_DIFFERENCE",
    );
    expect(checkRecommended(FAAC_400, 130, 105, 40).warnings).toContain(
      "AB_DIFFERENCE",
    );
  });

  it("does not flag the difference on a row of the manual", () => {
    expect(checkRecommended(FAAC_400_LONG, 160, 200, 150).warnings).toEqual([]);
  });
});

describe("checkRecommended without a stroke rule (CAME)", () => {
  it("never claims an angle off the manual's rows", () => {
    const r = checkRecommended(CAME_KRONO_300, 140, 120, 40);
    expect(r.opening).toBe("unknown");
    expect(r.matched).toBeNull();
    expect(r.warnings).toEqual([]);
  });

  it("recognises a manual row", () => {
    expect(checkRecommended(CAME_KRONO_300, 130, 110, 50).matched?.alpha).toBe(
      120,
    );
  });

  it("checks x and Z against the manual's limits only", () => {
    const r = checkRecommended(CAME_KRONO_300, 200, 100, 70);
    expect(r.warnings).toEqual(["X_ABOVE_MAX", "Z_TOO_SMALL"]);
  });

  it("lists the AXO row with C max 0 only for x = 0", () => {
    // Same angle: a and b closer first (140/100 before 150/80).
    expect(recommendedFor(CAME_AXO_3, 0, 120).map((c) => c.b)).toEqual([
      100, 80,
    ]);
    expect(recommendedFor(CAME_AXO_3, 1, 120).map((c) => c.b)).toEqual([100]);
  });
});
