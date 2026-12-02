import { describe, expect, it } from "vitest";
import { plan, rotate } from "./geometry";

const base = { a: 150, b: 140, c: 710, leafLength: 1500 };

describe("plan", () => {
  it("places the rear pivot at (-a, b)", () => {
    expect(plan({ ...base, alpha: null }).rear).toEqual({ x: -150, y: 140 });
  });

  it("places the front bracket level with the rear pivot, C away", () => {
    const p = plan({ ...base, alpha: null });
    expect(p.frontClosed.y).toBe(p.rear.y);
    expect(p.frontClosed.x - p.rear.x).toBe(710);
    expect(p.frontFromHinge).toBe(560);
  });

  it("rotates the leaf towards the actuator side when opening", () => {
    const p = plan({ ...base, alpha: 90 });
    expect(p.leafEndOpen!.x).toBeCloseTo(0);
    expect(p.leafEndOpen!.y).toBeCloseTo(1500);
    // front bracket keeps its distance from the hinge
    expect(Math.hypot(p.frontOpen!.x, p.frontOpen!.y)).toBeCloseTo(
      Math.hypot(p.frontClosed.x, p.frontClosed.y),
    );
  });
});

describe("rotate", () => {
  it("turns +x into +y at 90°", () => {
    const r = rotate({ x: 1, y: 0 }, 90);
    expect(r.x).toBeCloseTo(0);
    expect(r.y).toBeCloseTo(1);
  });
});
