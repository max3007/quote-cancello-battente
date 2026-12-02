import type { RearBracket, ThicknessRow } from "../types";

/**
 * "Table 1" of the BFT A-series manuals (Phobos BT A, Phobos AC A,
 * Kustos Ultra BT A): b range by half leaf thickness S and leaf weight.
 * The smaller models (A25) share one table, the larger ones another.
 */
export const THICKNESS_TABLE_SMALL: readonly ThicknessRow[] = [
  {
    s: 20,
    bRange: { 125: { min: 100, max: 120 }, 250: { min: 130, max: 210 } },
  },
  {
    s: 30,
    bRange: { 125: { min: 100, max: 130 }, 250: { min: 140, max: 210 } },
  },
  {
    s: 40,
    bRange: { 125: { min: 100, max: 140 }, 250: { min: 150, max: 210 } },
  },
  {
    s: 50,
    bRange: { 125: { min: 100, max: 150 }, 250: { min: 160, max: 210 } },
  },
];

export const THICKNESS_TABLE_LARGE: readonly ThicknessRow[] = [
  {
    s: 20,
    bRange: { 125: { min: 130, max: 160 }, 250: { min: 170, max: 260 } },
  },
  {
    s: 30,
    bRange: { 125: { min: 130, max: 170 }, 250: { min: 180, max: 260 } },
  },
  {
    s: 40,
    bRange: { 125: { min: 130, max: 180 }, 250: { min: 190, max: 260 } },
  },
  {
    s: 50,
    bRange: { 125: { min: 130, max: 190 }, 250: { min: 200, max: 260 } },
  },
];

/** Rear brackets of the BFT B-series easy guides (step 2). */
export const B_SERIES_REAR_BRACKETS: readonly RearBracket[] = [
  {
    name: "staffa a saldare in dotazione",
    zMin: 60,
    zMax: 122,
    optional: false,
  },
  { name: "staffa opzionale corta", zMin: 70, zMax: 155, optional: true },
  { name: "staffa opzionale lunga", zMin: 80, zMax: 225, optional: true },
];
