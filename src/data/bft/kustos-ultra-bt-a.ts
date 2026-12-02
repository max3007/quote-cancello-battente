/**
 * BFT Kustos Ultra BT A25 / A40 (24V).
 *
 * Source: manual "KUSTOS ULTRA BT A25 - KUSTOS ULTRA BT A40", doc
 * D812871 00100_02, fig. B tables 1-3. Optimal cells: values highlighted for
 * 92° at constant speed. The text says Z > 45 mm while fig. B says Z > 60 mm:
 * the stricter 60 mm is used. Rows and columns that are completely empty in
 * the manual (A25: b = 200, 210 and a = 200) are left out.
 */
import type { ActuatorModel } from "../types";
import { THICKNESS_TABLE_LARGE, THICKNESS_TABLE_SMALL } from "./common";
import { NOTES_BFT_KUSTOS_A } from "../notes";

const _ = null;
const SOURCE = "manuale BFT D812871 00100_02, fig. B";

export const KUSTOS_ULTRA_BT_A25: ActuatorModel = {
  id: "bft-kustos-ultra-bt-a25",
  brand: "BFT",
  family: "Kustos Ultra BT A",
  name: "Kustos Ultra BT A25",
  source: SOURCE,
  notes: NOTES_BFT_KUSTOS_A,
  fixingDistanceC: 1070,
  maxStroke: 250,
  bodyLength: 1090,
  zMinExclusive: 60,
  referenceLeafThickness: 20,
  aValues: [100, 110, 120, 130, 140, 150, 160, 170, 180, 190],
  bValues: [100, 110, 120, 130, 140, 150, 160, 170, 180, 190],
  // prettier-ignore
  alpha: [
    /* b=100 */ [_,   _,   _,   114, 118, 110, 104, 100, 96,  93],
    /* b=110 */ [_,   _,   108, 112, 110, 103, 97,  96,  92,  _ ],
    /* b=120 */ [_,   103, 107, 110, 105, 99,  96,  92,  _,   _ ],
    /* b=130 */ [99,  102, 106, 109, 101, 96,  92,  _,   _,   _ ],
    /* b=140 */ [98,  101, 103, 102, 96,  92,  _,   _,   _,   _ ],
    /* b=150 */ [97,  100, 100, 95,  92,  _,   _,   _,   _,   _ ],
    /* b=160 */ [97,  100, 97,  92,  _,   _,   _,   _,   _,   _ ],
    /* b=170 */ [96,  97,  92,  _,   _,   _,   _,   _,   _,   _ ],
    /* b=180 */ [96,  92,  _,   _,   _,   _,   _,   _,   _,   _ ],
    /* b=190 */ [92,  _,   _,   _,   _,   _,   _,   _,   _,   _ ],
  ],
  optimal: [
    { a: 190, b: 100 },
    { a: 180, b: 110 },
    { a: 170, b: 120 },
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

export const KUSTOS_ULTRA_BT_A40: ActuatorModel = {
  id: "bft-kustos-ultra-bt-a40",
  brand: "BFT",
  family: "Kustos Ultra BT A",
  name: "Kustos Ultra BT A40",
  source: SOURCE,
  notes: NOTES_BFT_KUSTOS_A,
  fixingDistanceC: 1190,
  maxStroke: 310,
  bodyLength: 1210,
  zMinExclusive: 60,
  referenceLeafThickness: 40,
  aValues: [100, 110, 120, 130, 140, 150, 160, 170, 180, 190, 200, 210, 220],
  bValues: [100, 110, 120, 130, 140, 150, 160, 170, 180, 190, 200, 210, 220],
  // prettier-ignore
  alpha: [
    /* b=100 */ [_,   _,   _,   _,   117, 120, 123, 126, 119, 113, 108, 104, 101],
    /* b=110 */ [_,   _,   _,   112, 116, 119, 121, 122, 116, 110, 105, 102, _  ],
    /* b=120 */ [_,   _,   107, 110, 114, 117, 120, 117, 111, 106, 102, _,   _  ],
    /* b=130 */ [_,   103, 106, 109, 113, 116, 117, 113, 107, 102, _,   _,   _  ],
    /* b=140 */ [97,  102, 105, 108, 112, 115, 113, 110, 103, _,   _,   _,   _  ],
    /* b=150 */ [97,  101, 104, 107, 110, 113, 110, 104, _,   _,   _,   _,   _  ],
    /* b=160 */ [97,  100, 104, 107, 109, 110, 105, _,   _,   _,   _,   _,   _  ],
    /* b=170 */ [96,  100, 103, 106, 108, 105, _,   _,   _,   _,   _,   _,   _  ],
    /* b=180 */ [96,  100, 103, 106, 107, _,   _,   _,   _,   _,   _,   _,   _  ],
    /* b=190 */ [96,  99,  102, 105, _,   _,   _,   _,   _,   _,   _,   _,   _  ],
    /* b=200 */ [96,  98,  101, _,   _,   _,   _,   _,   _,   _,   _,   _,   _  ],
    /* b=210 */ [95,  98,  _,   _,   _,   _,   _,   _,   _,   _,   _,   _,   _  ],
    /* b=220 */ [95,  _,   _,   _,   _,   _,   _,   _,   _,   _,   _,   _,   _  ],
  ],
  optimal: [
    { a: 190, b: 100 },
    { a: 180, b: 110 },
    { a: 170, b: 120 },
    { a: 160, b: 130 },
    { a: 150, b: 140 },
    { a: 140, b: 150 },
    { a: 130, b: 160 },
    { a: 120, b: 170 },
    { a: 110, b: 180 },
    { a: 100, b: 190 },
  ],
  thicknessTable: THICKNESS_TABLE_LARGE,
};
