/**
 * BFT Phobos AC A25 / A50 (230V, replaced by Phobos AC B).
 *
 * Source: manual "PHOBOS AC A25 - PHOBOS AC A50", doc D812106 00100_06,
 * fig. B tables 1-3, fig. L. Optimal cells: values highlighted for 92° at
 * constant speed. The text of section 5 says Z > 45 mm while fig. B says
 * Z > 60 mm: the stricter 60 mm is used. Section 6.1 gives the reference leaf
 * thickness as "A50 mm" for the A50 (misprint): 40 mm is assumed, as in the
 * other A-series manuals.
 */
import type { ActuatorModel } from "../types";
import { THICKNESS_TABLE_LARGE, THICKNESS_TABLE_SMALL } from "./common";
import { NOTES_BFT_PHOBOS_A } from "../notes";

const _ = null;
const SOURCE = "manuale BFT D812106 00100_06, fig. B";

export const PHOBOS_AC_A25: ActuatorModel = {
  id: "bft-phobos-ac-a25",
  brand: "BFT",
  family: "Phobos AC A",
  name: "Phobos AC A25",
  source: SOURCE,
  notes: NOTES_BFT_PHOBOS_A,
  fixingDistanceC: 750,
  maxStroke: 350,
  bodyLength: 850,
  zMinExclusive: 60,
  referenceLeafThickness: 20,
  aValues: [100, 110, 120, 130, 140, 150, 160, 170, 180],
  bValues: [100, 110, 120, 130, 140, 150, 160, 170, 180, 190, 200],
  // prettier-ignore
  alpha: [
    /* b=100 */ [_,   _,   _,   114, 116, 120, 123, 123, 115],
    /* b=110 */ [_,   _,   _,   112, 116, 119, 122, 119, 110],
    /* b=120 */ [_,   _,   _,   111, 114, 117, 120, 123, _  ],
    /* b=130 */ [_,   _,   107, 110, 113, 116, 116, _,   _  ],
    /* b=140 */ [_,   102, 106, 109, 112, 115, 110, _,   _  ],
    /* b=150 */ [_,   101, 105, 108, 111, 110, _,   _,   _  ],
    /* b=160 */ [98,  101, 104, 107, 110, _,   _,   _,   _  ],
    /* b=170 */ [97,  100, 103, 106, _,   _,   _,   _,   _  ],
    /* b=180 */ [97,  99,  102, _,   _,   _,   _,   _,   _  ],
    /* b=190 */ [96,  99,  _,   _,   _,   _,   _,   _,   _  ],
    /* b=200 */ [96,  _,   _,   _,   _,   _,   _,   _,   _  ],
  ],
  optimal: [
    { a: 160, b: 130 },
    { a: 150, b: 140 },
    { a: 140, b: 150 },
    { a: 130, b: 160 },
    { a: 120, b: 170 },
    { a: 110, b: 180 },
    { a: 100, b: 190 },
  ],
  thicknessTable: THICKNESS_TABLE_SMALL,
};

export const PHOBOS_AC_A50: ActuatorModel = {
  id: "bft-phobos-ac-a50",
  brand: "BFT",
  family: "Phobos AC A",
  name: "Phobos AC A50",
  source: SOURCE,
  notes: NOTES_BFT_PHOBOS_A,
  fixingDistanceC: 860,
  maxStroke: 460,
  bodyLength: 960,
  zMinExclusive: 60,
  referenceLeafThickness: 40,
  aValues: [
    100, 110, 120, 130, 140, 150, 160, 170, 180, 190, 200, 210, 220, 230,
  ],
  bValues: [
    130, 140, 150, 160, 170, 180, 190, 200, 210, 220, 230, 240, 250, 260,
  ],
  // prettier-ignore
  alpha: [
    /* b=130 */ [97,  100, 104, 108, 111, 115, 118, 120, 123, 125, 127, 129, 125, 120],
    /* b=140 */ [97,  100, 105, 108, 111, 114, 117, 119, 122, 124, 126, 125, 120, 116],
    /* b=150 */ [98,  101, 105, 108, 111, 113, 116, 118, 121, 123, 125, 120, 116, 112],
    /* b=160 */ [98,  101, 104, 107, 110, 113, 115, 118, 120, 122, 124, 118, 113, 110],
    /* b=170 */ [97,  100, 103, 106, 109, 112, 114, 117, 119, 121, 123, 115, 111, _  ],
    /* b=180 */ [97,  100, 103, 105, 108, 111, 113, 116, 118, 118, 118, 113, _,   _  ],
    /* b=190 */ [97,  100, 102, 104, 107, 110, 112, 115, 117, 113, 114, _,   _,   _  ],
    /* b=200 */ [96,  99,  101, 103, 106, 109, 111, 114, 116, 115, _,   _,   _,   _  ],
    /* b=210 */ [96,  98,  101, 103, 106, 108, 110, 112, 115, _,   _,   _,   _,   _  ],
    /* b=220 */ [95,  98,  101, 103, 106, 108, 109, 111, _,   _,   _,   _,   _,   _  ],
    /* b=230 */ [95,  98,  100, 102, 105, 107, 109, _,   _,   _,   _,   _,   _,   _  ],
    /* b=240 */ [95,  97,  99,  101, 104, 105, _,   _,   _,   _,   _,   _,   _,   _  ],
    /* b=250 */ [94,  96,  99,  100, 103, _,   _,   _,   _,   _,   _,   _,   _,   _  ],
    /* b=260 */ [94,  96,  98,  100, _,   _,   _,   _,   _,   _,   _,   _,   _,   _  ],
  ],
  optimal: [
    { a: 170, b: 150 },
    { a: 160, b: 160 },
    { a: 150, b: 170 },
    { a: 140, b: 190 },
    { a: 130, b: 200 },
    { a: 120, b: 210 },
    { a: 110, b: 220 },
    { a: 100, b: 230 },
  ],
  thicknessTable: THICKNESS_TABLE_LARGE,
};
