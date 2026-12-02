/**
 * Plan-view geometry for the drawing. Coordinates in mm, SVG orientation:
 * hinge axis at the origin, closed leaf along +x, the actuator side (inside)
 * towards +y. The leaf opens by rotating towards +y.
 *
 * The front bracket is placed level with the rear pivot (manual fig. H:
 * align front and rear brackets), at fixing distance C from it. This is an
 * illustration only: every number shown to the installer comes from the tables.
 */

export interface Point {
  x: number;
  y: number;
}

export interface PlanInput {
  a: number;
  b: number;
  /** Fixing distance C, in mm. */
  c: number;
  /** Opening angle for the ghost leaf, in degrees; null to skip it. */
  alpha: number | null;
  /** Leaf length drawn, in mm. */
  leafLength: number;
}

export interface Plan {
  rear: Point;
  frontClosed: Point;
  /** Distance of the front bracket from the hinge axis, along the leaf. */
  frontFromHinge: number;
  leafEndClosed: Point;
  frontOpen: Point | null;
  leafEndOpen: Point | null;
}

export function rotate(p: Point, deg: number): Point {
  const t = (deg * Math.PI) / 180;
  const c = Math.cos(t);
  const s = Math.sin(t);
  return { x: p.x * c - p.y * s, y: p.x * s + p.y * c };
}

export function plan({ a, b, c, alpha, leafLength }: PlanInput): Plan {
  const rear = { x: -a, y: b };
  const frontFromHinge = c - a;
  const frontClosed = { x: frontFromHinge, y: b };
  const leafEndClosed = { x: leafLength, y: 0 };
  return {
    rear,
    frontClosed,
    frontFromHinge,
    leafEndClosed,
    frontOpen: alpha === null ? null : rotate(frontClosed, alpha),
    leafEndOpen: alpha === null ? null : rotate(leafEndClosed, alpha),
  };
}
