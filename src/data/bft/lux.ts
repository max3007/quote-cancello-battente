/**
 * BFT Lux hydraulic pistons.
 *
 * Source: manual "LUX", doc D811035_10, table 1, fig. 2, 3, 4, 5. Fig. 3 is
 * for Lux, Lux B, Lux 2B and Lux L (stroke 270 mm), fig. 4 for Lux G and
 * Lux GV (stroke 390 mm). Grid steps are irregular as printed. The cell in
 * bold (a = b, 90°) is taken as the optimal one. In fig. 4 the shaded cells
 * are allowed only with the 110 mm bracket. Fig. 5 gives Z > 45 mm and C.
 */
import type { ActuatorModel, GridCell } from "../types";
import { NOTES_BFT_LUX } from "../notes";

const _ = null;
const SOURCE = "manuale BFT D811035_10, fig. 3-5";

export const LUX: ActuatorModel = {
  id: "bft-lux",
  brand: "BFT",
  family: "Lux (oleodinamico)",
  name: "Lux / Lux B / Lux 2B / Lux L",
  source: SOURCE,
  notes: NOTES_BFT_LUX,
  fixingDistanceC: 985,
  maxStroke: 270,
  bodyLength: 1025,
  zMinExclusive: 45,
  aValues: [80, 90, 100, 110, 120, 135, 145, 155, 165, 175],
  bValues: [90, 100, 110, 120, 135, 145, 155, 165, 175, 185],
  // prettier-ignore
  alpha: [
    /* b=90  */ [ _,  _,   _,   _,   _, 116, 108, 102,  98,  94],
    /* b=100 */ [ _,  _,   _,   _,   _, 110, 103,  98,  94,  91],
    /* b=110 */ [ _,  _,   _,   _, 123, 104,  99,  94,  91,   _],
    /* b=120 */ [ _,  _,   _,   _, 111,  99,  94,  91,   _,   _],
    /* b=135 */ [ _,  _,   _, 111, 100,  90,   _,   _,   _,   _],
    /* b=145 */ [ _,  _,   _, 102,  94,   _,   _,   _,   _,   _],
    /* b=155 */ [ _,  _, 104,  95,  90,   _,   _,   _,   _,   _],
    /* b=165 */ [ _,  _,  95,  90,   _,   _,   _,   _,   _,   _],
    /* b=175 */ [ _, 95,  88,   _,   _,   _,   _,   _,   _,   _],
    /* b=185 */ [96, 88,   _,   _,   _,   _,   _,   _,   _,   _],
  ],
  optimal: [{ a: 135, b: 135 }],
};

/** Shaded cells of fig. 4, by b: the a values that need the 110 mm bracket. */
const LUX_G_SHADED: Record<number, readonly number[]> = {
  95: [235, 255, 275, 295],
  115: [215, 235, 255, 275, 295],
  135: [215, 235, 255, 275],
  155: [215, 235, 255],
  175: [195, 215, 235],
  195: [175, 195],
  215: [155, 175],
  235: [135, 155],
  255: [115, 135],
  275: [95, 115],
  295: [95],
};

export const LUX_G: ActuatorModel = {
  id: "bft-lux-g",
  brand: "BFT",
  family: "Lux (oleodinamico)",
  name: "Lux G / Lux GV",
  source: SOURCE,
  notes: NOTES_BFT_LUX,
  fixingDistanceC: 1240,
  maxStroke: 390,
  bodyLength: 1300,
  zMinExclusive: 45,
  aValues: [95, 115, 135, 155, 175, 195, 215, 235, 255, 275, 295],
  bValues: [95, 115, 135, 155, 175, 195, 215, 235, 255, 275, 295],
  // prettier-ignore
  alpha: [
    /* b=95  */ [  _,  _,  _,   _,   _, 128, 115, 107, 102, 97, 94],
    /* b=115 */ [  _,  _,  _,   _,   _, 119, 108, 102,  97, 93, 90],
    /* b=135 */ [  _,  _,  _,   _, 130, 111, 102,  97,  93, 89,  _],
    /* b=155 */ [  _,  _,  _,   _, 114, 103,  97,  92,  88,  _,  _],
    /* b=175 */ [  _,  _,  _,   _, 104,  96,  91,  87,   _,  _,  _],
    /* b=195 */ [  _,  _,  _, 107,  96,  90,   _,   _,   _,  _,  _],
    /* b=215 */ [  _,  _,  _,  96,  89,   _,   _,   _,   _,  _,  _],
    /* b=235 */ [  _,  _, 96,  88,   _,   _,   _,   _,   _,  _,  _],
    /* b=255 */ [105, 96, 87,   _,   _,   _,   _,   _,   _,  _,  _],
    /* b=275 */ [ 96, 85,  _,   _,   _,   _,   _,   _,   _,  _,  _],
    /* b=295 */ [ 94,  _,  _,   _,   _,   _,   _,   _,   _,  _,  _],
  ],
  optimal: [{ a: 195, b: 195 }],
  bracketOnlyCells: {
    bracket: "staffa da 110 mm",
    cells: Object.entries(LUX_G_SHADED).flatMap(([b, as]): GridCell[] =>
      as.map((a) => ({ a, b: Number(b) })),
    ),
  },
};
