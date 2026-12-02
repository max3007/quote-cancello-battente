/**
 * BFT Kustos Ultra BT B25 / B40 (24V).
 *
 * Source: easy guide "KUSTOS BT B25 - KUSTOS BT B40", doc D814356 0AQ95_00
 * (19-01-23), page 1 (stroke, body), step 1 (tables, X max, Z > 60 mm),
 * step 2 (rear brackets), step 3 (fixing distance). Optimal cells: values in
 * bold inside the highlighted "A ≈ B" zone. Rows that are completely empty in
 * the manual (B25: b = 200, 210) are left out.
 */
import { optimalRanges, type ActuatorModel } from "../types";
import { B_SERIES_REAR_BRACKETS } from "./common";

const _ = null;
const SOURCE = "easy guide BFT D814356 0AQ95_00, punto 1";

export const KUSTOS_ULTRA_BT_B25: ActuatorModel = {
  id: "bft-kustos-ultra-bt-b25",
  brand: "BFT",
  family: "Kustos Ultra BT B",
  name: "Kustos Ultra BT B25",
  source: SOURCE,
  notes: [],
  fixingDistanceC: 1060,
  maxStroke: 235,
  bodyLength: 1090,
  zMinExclusive: 60,
  xMax: 130,
  rearBrackets: B_SERIES_REAR_BRACKETS,
  aValues: [100, 110, 120, 130, 140, 150, 160, 170, 180, 190],
  bValues: [100, 110, 120, 130, 140, 150, 160, 170, 180, 190],
  // prettier-ignore
  alpha: [
    /* b=100 */ [103, 108, 112, 116, 119, 110, 104, 99,  96,  93],
    /* b=110 */ [102, 106, 110, 114, 111, 105, 99,  96,  92,  _ ],
    /* b=120 */ [101, 105, 109, 112, 106, 100, 96,  92,  _,   _ ],
    /* b=130 */ [100, 104, 108, 109, 101, 96,  92,  _,   _,   _ ],
    /* b=140 */ [99,  103, 106, 102, 96,  92,  _,   _,   _,   _ ],
    /* b=150 */ [99,  103, 102, 96,  92,  _,   _,   _,   _,   _ ],
    /* b=160 */ [99,  102, 96,  93,  _,   _,   _,   _,   _,   _ ],
    /* b=170 */ [98,  98,  91,  _,   _,   _,   _,   _,   _,   _ ],
    /* b=180 */ [91,  92,  _,   _,   _,   _,   _,   _,   _,   _ ],
    /* b=190 */ [91,  _,   _,   _,   _,   _,   _,   _,   _,   _ ],
  ],
  optimal: optimalRanges({
    100: [100, 120],
    110: [100, 130],
    120: [100, 140],
    130: [100, 140],
    140: [100, 150],
    150: [110, 140],
    160: [120, 130],
  }),
};

export const KUSTOS_ULTRA_BT_B40: ActuatorModel = {
  id: "bft-kustos-ultra-bt-b40",
  brand: "BFT",
  family: "Kustos Ultra BT B",
  name: "Kustos Ultra BT B40",
  source: SOURCE,
  notes: [],
  fixingDistanceC: 1180,
  maxStroke: 295,
  bodyLength: 1210,
  zMinExclusive: 60,
  xMax: 170,
  rearBrackets: B_SERIES_REAR_BRACKETS,
  aValues: [100, 110, 120, 130, 140, 150, 160, 170, 180, 190, 200, 210, 220],
  bValues: [100, 110, 120, 130, 140, 150, 160, 170, 180, 190, 200, 210, 220],
  // prettier-ignore
  alpha: [
    /* b=100 */ [103, 108, 112, 115, 118, 121, 124, 122, 114, 109, 104, 101, 98],
    /* b=110 */ [102, 106, 110, 113, 117, 120, 123, 116, 110, 105, 101, 98,  95],
    /* b=120 */ [101, 105, 109, 112, 115, 118, 121, 112, 106, 102, 98,  95,  _ ],
    /* b=130 */ [101, 104, 108, 111, 114, 117, 114, 107, 102, 98,  95,  _,   _ ],
    /* b=140 */ [100, 103, 107, 110, 113, 116, 108, 103, 99,  95,  _,   _,   _ ],
    /* b=150 */ [99,  102, 106, 109, 112, 114, 104, 99,  95,  _,   _,   _,   _ ],
    /* b=160 */ [98,  102, 105, 108, 110, 105, 99,  95,  _,   _,   _,   _,   _ ],
    /* b=170 */ [98,  101, 104, 107, 107, 100, 95,  _,   _,   _,   _,   _,   _ ],
    /* b=180 */ [98,  101, 103, 106, 100, 95,  _,   _,   _,   _,   _,   _,   _ ],
    /* b=190 */ [97,  100, 102, 105, 95,  _,   _,   _,   _,   _,   _,   _,   _ ],
    /* b=200 */ [97,  100, 101, 95,  _,   _,   _,   _,   _,   _,   _,   _,   _ ],
    /* b=210 */ [96,  99,  97,  _,   _,   _,   _,   _,   _,   _,   _,   _,   _ ],
    /* b=220 */ [96,  _,   _,   _,   _,   _,   _,   _,   _,   _,   _,   _,   _ ],
  ],
  optimal: optimalRanges({
    100: [100, 120],
    110: [100, 130],
    120: [100, 140],
    130: [100, 150],
    140: [100, 160],
    150: [100, 160],
    160: [100, 160],
    170: [110, 160],
    180: [120, 150],
    190: [130, 140],
  }),
};
