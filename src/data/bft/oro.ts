/**
 * BFT Oro / Oro E hydraulic pistons.
 *
 * Source: manual "ORO - ORO E", doc D811247_05, fig. 2, 3, 4. Fig. 4 gives
 * Z > 40 mm. C is not printed as a number: it is taken from fig. 2 as the
 * rear pivot to the front bracket with the rod at the end of the working
 * stroke (630 + 5 + 250 mm). The grey cell (a = b, 90°) is the optimal one.
 */
import type { ActuatorModel } from "../types";
import { NOTES_BFT_ORO } from "../notes";

const _ = null;

export const ORO: ActuatorModel = {
  id: "bft-oro",
  brand: "BFT",
  family: "Oro (oleodinamico)",
  name: "Oro / Oro E",
  source: "manuale BFT D811247_05, fig. 2-4",
  notes: NOTES_BFT_ORO,
  fixingDistanceC: 885,
  maxStroke: 250,
  bodyLength: 950,
  zMinExclusive: 40,
  aValues: [80, 90, 100, 110, 120, 130, 140, 150, 160],
  bValues: [80, 90, 100, 110, 120, 130, 140, 150, 160],
  // prettier-ignore
  alpha: [
    /* b=80  */ [ _,   _,   _,  _, 112, 104, 99, 94, 91],
    /* b=90  */ [ _,   _,   _,  _, 105,  99, 94, 91, 88],
    /* b=100 */ [ _,   _,   _,  _, 100,  94, 91,  _,  _],
    /* b=110 */ [ _,   _,   _,  _,  95,  89, 87,  _,  _],
    /* b=120 */ [ _,   _, 103, 95,  90,   _,  _,  _,  _],
    /* b=130 */ [ _, 106,  95, 90,  86,   _,  _,  _,  _],
    /* b=140 */ [ _,  96,  89,  _,   _,   _,  _,  _,  _],
    /* b=150 */ [97,  89,  84,  _,   _,   _,  _,  _,  _],
    /* b=160 */ [88,  83,  80,  _,   _,   _,  _,  _,  _],
  ],
  optimal: [{ a: 120, b: 120 }],
};
