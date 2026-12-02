/**
 * BFT Phobos BT A25 / A40 (24V).
 *
 * Source: manual "PHOBOS BT A25 - PHOBOS BT A40", doc D812105 00100_02
 * (tables identical in D812868 00100_01), fig. B tables 1-3, fig. L, section
 * 6.1. Optimal cells: values highlighted for 92° at constant speed.
 */
import type { ActuatorModel } from "../types";
import { THICKNESS_TABLE_LARGE, THICKNESS_TABLE_SMALL } from "./common";
import { NOTES_BFT_PHOBOS_A } from "../notes";

const _ = null;
const SOURCE = "manuale BFT D812105 00100_02, fig. B";

export const PHOBOS_BT_A25: ActuatorModel = {
  id: "bft-phobos-bt-a25",
  brand: "BFT",
  family: "Phobos BT A",
  name: "Phobos BT A25",
  source: SOURCE,
  notes: NOTES_BFT_PHOBOS_A,
  fixingDistanceC: 710,
  maxStroke: 290,
  bodyLength: 850,
  zMinExclusive: 60,
  referenceLeafThickness: 20,
  aValues: [100, 110, 120, 130, 140, 150, 160, 170],
  bValues: [100, 110, 120, 130, 140, 150, 160, 170, 180, 190, 200],
  // prettier-ignore
  alpha: [
    /* b=100 */ [_,   _,   _,   114, 116, 108, 102, 97],
    /* b=110 */ [_,   _,   _,   112, 108, 103, 98,  95],
    /* b=120 */ [_,   _,   _,   111, 105, 99,  95,  _ ],
    /* b=130 */ [_,   _,   107, 105, 100, 95,  92,  _ ],
    /* b=140 */ [_,   _,   105, 100, 95,  92,  _,   _ ],
    /* b=150 */ [_,   105, 100, 95,  92,  _,   _,   _ ],
    /* b=160 */ [_,   101, 95,  92,  89,  _,   _,   _ ],
    /* b=170 */ [101, 93,  91,  89,  _,   _,   _,   _ ],
    /* b=180 */ [92,  90,  88,  _,   _,   _,   _,   _ ],
    /* b=190 */ [90,  87,  _,   _,   _,   _,   _,   _ ],
    /* b=200 */ [87,  _,   _,   _,   _,   _,   _,   _ ],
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

export const PHOBOS_BT_A40: ActuatorModel = {
  id: "bft-phobos-bt-a40",
  brand: "BFT",
  family: "Phobos BT A",
  name: "Phobos BT A40",
  source: SOURCE,
  notes: NOTES_BFT_PHOBOS_A,
  fixingDistanceC: 820,
  maxStroke: 400,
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
    /* b=130 */ [100, 104, 107, 110, 113, 116, 119, 121, 124, 123, 114, 109, 104, 101],
    /* b=140 */ [100, 103, 106, 109, 112, 115, 118, 120, 122, 116, 110, 107, 102, 98 ],
    /* b=150 */ [99,  102, 105, 108, 111, 114, 117, 119, 120, 112, 106, 102, 98,  95 ],
    /* b=160 */ [98,  101, 105, 107, 110, 113, 115, 116, 114, 109, 103, 99,  96,  _  ],
    /* b=170 */ [97,  100, 104, 107, 109, 112, 114, 113, 109, 105, 100, 96,  93,  _  ],
    /* b=180 */ [97,  100, 103, 106, 108, 111, 113, 109, 105, 100, 97,  93,  _,   _  ],
    /* b=190 */ [97,  100, 102, 105, 107, 109, 112, 106, 101, 96,  93,  _,   _,   _  ],
    /* b=200 */ [97,  99,  101, 104, 106, 106, 106, 100, 97,  93,  _,   _,   _,   _  ],
    /* b=210 */ [96,  98,  101, 103, 106, 104, 103, 97,  92,  _,   _,   _,   _,   _  ],
    /* b=220 */ [96,  98,  101, 103, 105, 101, 97,  93,  _,   _,   _,   _,   _,   _  ],
    /* b=230 */ [96,  98,  101, 103, 105, 97,  93,  _,   _,   _,   _,   _,   _,   _  ],
    /* b=240 */ [95,  97,  99,  99,  96,  92,  _,   _,   _,   _,   _,   _,   _,   _  ],
    /* b=250 */ [95,  97,  97,  95,  91,  _,   _,   _,   _,   _,   _,   _,   _,   _  ],
    /* b=260 */ [95,  97,  95,  91,  _,   _,   _,   _,   _,   _,   _,   _,   _,   _  ],
  ],
  optimal: [
    { a: 120, b: 130 },
    { a: 130, b: 140 },
    { a: 140, b: 150 },
    { a: 150, b: 160 },
    { a: 160, b: 170 },
    { a: 170, b: 180 },
    { a: 180, b: 190 },
  ],
  thicknessTable: THICKNESS_TABLE_LARGE,
};
