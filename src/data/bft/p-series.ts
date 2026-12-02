/**
 * BFT P7 / P4.5 hydraulic pistons.
 *
 * Source: manual "P7 - P4.5", doc D811223_06, fig. 2, 3. Section 5 gives
 * Z > 50 mm. C is not printed as a number: it is taken from fig. 2 as the
 * rear pivot to the front bracket with the rod at the end of the working
 * stroke (925 + 10 + 390 mm). The grey cell (a = b, 90°) is the optimal one.
 * The printed grid also has a 285 mm row and column, both empty.
 */
import type { ActuatorModel } from "../types";
import { NOTES_BFT_P } from "../notes";

const _ = null;

export const P7_P45: ActuatorModel = {
  id: "bft-p7-p45",
  brand: "BFT",
  family: "P (oleodinamico)",
  name: "P7 / P4.5",
  source: "manuale BFT D811223_06, fig. 2-3",
  notes: NOTES_BFT_P,
  fixingDistanceC: 1325,
  maxStroke: 390,
  bodyLength: 1418,
  zMinExclusive: 50,
  aValues: [120, 135, 150, 165, 180, 195, 210, 225, 240, 255, 270],
  bValues: [120, 135, 150, 165, 180, 195, 210, 225, 240, 255, 270],
  // prettier-ignore
  alpha: [
    /* b=120 */ [ _,   _,   _,   _,   _, 117, 109, 103, 99, 95, 92],
    /* b=135 */ [ _,   _,   _,   _, 123, 111, 104,  99, 95, 92,  _],
    /* b=150 */ [ _,   _,   _,   _, 114, 105,  99,  95, 92,  _,  _],
    /* b=165 */ [ _,   _,   _, 123, 107, 100,  95,  91,  _,  _,  _],
    /* b=180 */ [ _,   _,   _, 109, 100,  95,  91,   _,  _,  _,  _],
    /* b=195 */ [ _,   _, 118, 101,  95,  90,   _,   _,  _,  _,  _],
    /* b=210 */ [ _,   _, 103,  95,  90,   _,   _,   _,  _,  _,  _],
    /* b=225 */ [ _, 106,  95,  89,   _,   _,   _,   _,  _,  _,  _],
    /* b=240 */ [ _,  95,  89,   _,   _,   _,   _,   _,  _,  _,  _],
    /* b=255 */ [95,  88,   _,   _,   _,   _,   _,   _,  _,  _,  _],
    /* b=270 */ [88,   _,   _,   _,   _,   _,   _,   _,  _,  _,  _],
  ],
  optimal: [{ a: 195, b: 195 }],
};
