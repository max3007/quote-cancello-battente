/**
 * FAAC S450H 24V hydraulic piston.
 *
 * Source: manual S450H 732699 Rev. C (EU edition, mm), par. 3.2, fig. 4-5,
 * table 1. The table gives, for ranges of B (= a here) and D (= x here),
 * the largest opening angle and the rear bracket hole to use. The holes sit
 * at Z = 50, 75 and 100 mm from the pillar face (fig. 4), so b = x + Z.
 * Fig. 5 gives 1060 mm from the rear pivot to the front bracket.
 */
import type { RangeCell, RangeModel } from "../types";
import { NOTES_FAAC_S450H } from "../notes";

const _ = null;
const c = (alpha: number, hole: number): RangeCell => ({ alpha, hole });

export const FAAC_S450H: RangeModel = {
  kind: "range",
  id: "faac-s450h",
  brand: "FAAC",
  family: "S450H (oleodinamico)",
  name: "S450H",
  source: "manuale FAAC S450H 732699 Rev. C, par. 3.2, tab. 1",
  notes: NOTES_FAAC_S450H,
  fixingDistanceC: 1060,
  maxStroke: 311,
  xMax: 170,
  manualLabels:
    "Attenzione: nel manuale FAAC a = B, x = D; b = x + Z del foro della staffa posteriore",
  aRanges: [
    [75, 84],
    [85, 94],
    [95, 104],
    [105, 114],
    [115, 124],
    [125, 134],
    [135, 144],
    [145, 154],
    [155, 164],
    [165, 175],
  ],
  xRanges: [
    [20, 24],
    [25, 34],
    [35, 44],
    [45, 54],
    [55, 64],
    [65, 74],
    [75, 84],
    [85, 94],
    [95, 104],
    [105, 114],
    [115, 124],
    [125, 134],
    [135, 144],
    [145, 154],
    [155, 164],
    [165, 170],
  ],
  // prettier-ignore
  cells: [
    /* x 20-24   */ [_, _, _, _, c(110, 3), c(110, 3), c(115, 3), c(108, 3), c(100, 3), c(100, 3)],
    /* x 25-34   */ [_, _, _, _, c(108, 3), c(110, 3), c(110, 3), c(103, 3), c(100, 3), c(94, 3)],
    /* x 35-44   */ [_, _, _, c(100, 3), c(107, 3), c(108, 3), c(104, 3), c(111, 2), c(104, 2), c(100, 2)],
    /* x 45-54   */ [_, _, _, c(100, 3), c(105, 3), c(106, 3), c(100, 3), c(106, 2), c(100, 2), c(96, 2)],
    /* x 55-64   */ [_, _, c(97, 3), c(100, 3), c(105, 3), c(99, 3), c(107, 2), c(100, 2), c(96, 2), c(92, 2)],
    /* x 65-74   */ [_, c(93, 3), c(97, 3), c(100, 3), c(100, 3), c(110, 2), c(101, 2), c(96, 2), c(102, 1), c(98, 1)],
    /* x 75-84   */ [_, c(90, 3), c(95, 3), c(100, 3), c(105, 2), c(102, 2), c(111, 1), c(105, 1), c(98, 1), c(94, 1)],
    /* x 85-94   */ [c(90, 3), c(90, 3), c(95, 3), c(100, 2), c(104, 2), c(96, 2), c(104, 1), c(100, 1), c(94, 1), c(90, 1)],
    /* x 95-104  */ [c(90, 3), c(90, 3), c(95, 3), c(100, 2), c(96, 2), c(106, 1), c(98, 1), c(96, 1), c(90, 1), _],
    /* x 105-114 */ [c(90, 3), c(90, 3), c(95, 2), c(97, 2), c(103, 1), c(99, 1), c(94, 1), c(92, 1), _, _],
    /* x 115-124 */ [c(90, 3), c(90, 2), c(95, 2), c(98, 1), c(100, 1), c(94, 1), _, _, _, _],
    /* x 125-134 */ [c(90, 2), c(90, 2), c(95, 1), c(98, 1), c(94, 1), _, _, _, _, _],
    /* x 135-144 */ [c(90, 2), c(90, 2), c(95, 1), c(94, 1), _, _, _, _, _, _],
    /* x 145-154 */ [c(90, 1), c(90, 1), c(94, 1), _, _, _, _, _, _, _],
    /* x 155-164 */ [c(90, 1), c(90, 1), _, _, _, _, _, _, _, _],
    /* x 165-170 */ [c(90, 1), _, _, _, _, _, _, _, _, _],
  ],
  holeZ: { 1: 50, 2: 75, 3: 100 },
};
