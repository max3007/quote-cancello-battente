/**
 * Nice Toona 4, 5 and 6-7 electromechanical operators.
 *
 * Source: manual "Toona series 4 5 6 7" (Nice), graph 2 and table 1;
 * stroke and body length from the technical features. Nice letters A and B
 * are this app's a and b; D in table 1 is the fixing distance C, E = D - A.
 *
 * Graph 2 gives zones of maximum opening (e.g. "100° ÷ 110°"), not single
 * angles. Each cell holds the LOWER bound of the zone containing the point
 * (a, b), so the angle is never overstated. The zone outlines were read from
 * the vector drawing of the PDF, calibrated on the axis labels (error under
 * 0.2 mm), and sampled every 10 mm; points on a zone border take that zone.
 * Rows of b below line "t" (not recommended values area) are left out;
 * zones "(…)° ÷ 90°" have no guaranteed angle and are left empty.
 * The C axis of graph 2 reads B - 60 mm (B - 70 mm for Toona 6-7), so
 * Z = b - x must be at least 60 mm (70 mm). TO6024HS has no stroke in the
 * technical features: it shares graph 2 and D with TO7024.
 * Optimal cells lie on the "r.i.l." (recommended installation line, a = b).
 */
import type { ActuatorModel } from "../types";
import { NOTES_NICE_TOONA_4_5, NOTES_NICE_TOONA_7 } from "../notes";

const ANGLE_NOTE =
  "Il grafico Nice dà fasce di apertura (es. 100°÷110°): qui l'angolo è il minimo della fascia.";

const _ = null;

export const TOONA_4: ActuatorModel = {
  id: "nice-toona-4",
  brand: "Nice",
  family: "Toona",
  name: "Toona 4 (TO4005, TO4015, TO4024, TO4605)",
  source: "manuale Nice Toona serie 4-5-6-7, grafico 2 e tabella 1",
  notes: NOTES_NICE_TOONA_4_5,
  fixingDistanceC: 730,
  maxStroke: 385,
  bodyLength: 820,
  angleNote: ANGLE_NOTE,
  zMinExclusive: 59,
  aValues: [100, 110, 120, 130, 140, 150, 160, 170, 180],
  bValues: [130, 140, 150, 160, 170, 180, 190, 200, 210],
  // prettier-ignore
  alpha: [
    /* b=130 */ [ 90, 100, 100, 100, 110, 100, 100, 100,  90],
    /* b=140 */ [ 90, 100, 100, 100, 110, 100, 100,  90,   _],
    /* b=150 */ [ 90, 100, 100, 100, 100, 100, 100,   _,   _],
    /* b=160 */ [ 90, 100, 100, 100, 100, 100,  90,   _,   _],
    /* b=170 */ [ 90, 100, 100, 100, 100,  90,   _,   _,   _],
    /* b=180 */ [ 90, 100, 100, 100,  90,   _,   _,   _,   _],
    /* b=190 */ [ 90, 100, 100, 100,   _,   _,   _,   _,   _],
    /* b=200 */ [ 90,  90,  90,   _,   _,   _,   _,   _,   _],
    /* b=210 */ [ 90,  90,  90,   _,   _,   _,   _,   _,   _],
  ],
  optimal: [
    { a: 130, b: 130 },
    { a: 140, b: 140 },
    { a: 150, b: 150 },
    { a: 160, b: 160 },
  ],
};

export const TOONA_TO4006: ActuatorModel = {
  id: "nice-toona-to4006",
  brand: "Nice",
  family: "Toona",
  name: "Toona TO4006",
  source: "manuale Nice Toona serie 4-5-6-7, grafico 2 e tabella 1",
  notes: NOTES_NICE_TOONA_4_5,
  fixingDistanceC: 695,
  maxStroke: 350,
  bodyLength: 820,
  angleNote: ANGLE_NOTE,
  zMinExclusive: 59,
  aValues: [100, 110, 120, 130, 140, 150, 160, 170],
  bValues: [130, 140, 150, 160, 170, 180, 190, 200],
  // prettier-ignore
  alpha: [
    /* b=130 */ [ 90, 100, 100, 100, 100,  90,  90,  90],
    /* b=140 */ [ 90, 100, 100, 100,  90,  90,  90,   _],
    /* b=150 */ [ 90, 100, 100,  90,  90,  90,   _,   _],
    /* b=160 */ [ 90, 100,  90,  90,  90,   _,   _,   _],
    /* b=170 */ [ 90,  90,  90,  90,   _,   _,   _,   _],
    /* b=180 */ [ 90,  90,  90,   _,   _,   _,   _,   _],
    /* b=190 */ [ 90,  90,   _,   _,   _,   _,   _,   _],
    /* b=200 */ [ 90,   _,   _,   _,   _,   _,   _,   _],
  ],
  optimal: [
    { a: 130, b: 130 },
    { a: 140, b: 140 },
    { a: 150, b: 150 },
  ],
};

export const TOONA_5: ActuatorModel = {
  id: "nice-toona-5",
  brand: "Nice",
  family: "Toona",
  name: "Toona 5 (TO5015, TO5024, TO5024I, TO5024HS, TO5605)",
  source: "manuale Nice Toona serie 4-5-6-7, grafico 2 e tabella 1",
  notes: NOTES_NICE_TOONA_4_5,
  fixingDistanceC: 880,
  maxStroke: 540,
  bodyLength: 965,
  angleNote: ANGLE_NOTE,
  zMinExclusive: 59,
  aValues: [
    100, 110, 120, 130, 140, 150, 160, 170, 180, 190, 200, 210, 220, 230, 240,
    250, 260,
  ],
  bValues: [
    170, 180, 190, 200, 210, 220, 230, 240, 250, 260, 270, 280, 290, 300, 310,
    320, 330, 340,
  ],
  // prettier-ignore
  alpha: [
    /* b=170 */ [ 90,  90, 100, 100, 100, 100, 110, 110, 110, 110, 110, 110, 120, 110, 100, 100, 100],
    /* b=180 */ [ 90,  90, 100, 100, 100, 100, 100, 110, 110, 110, 110, 110, 120, 100, 100, 100,  90],
    /* b=190 */ [ 90,  90, 100, 100, 100, 100, 100, 110, 110, 110, 110, 110, 110, 100, 100,  90,   _],
    /* b=200 */ [ 90,  90,  90, 100, 100, 100, 100, 100, 110, 110, 110, 110, 100, 100,  90,  90,   _],
    /* b=210 */ [ 90,  90,  90, 100, 100, 100, 100, 100, 110, 110, 110, 100, 100,  90,  90,   _,   _],
    /* b=220 */ [ 90,  90,  90, 100, 100, 100, 100, 100, 100, 110, 110, 100, 100,  90,  90,   _,   _],
    /* b=230 */ [ 90,  90,  90, 100, 100, 100, 100, 100, 100, 110, 100, 100,  90,  90,   _,   _,   _],
    /* b=240 */ [ 90,  90,  90, 100, 100, 100, 100, 100, 100, 110, 100,  90,  90,  90,   _,   _,   _],
    /* b=250 */ [ 90,  90,  90,  90, 100, 100, 100, 100, 100, 100,  90,  90,  90,   _,   _,   _,   _],
    /* b=260 */ [ 90,  90,  90,  90, 100, 100, 100, 100, 100,  90,  90,  90,  90,   _,   _,   _,   _],
    /* b=270 */ [ 90,  90,  90,  90, 100, 100, 100, 100,  90,  90,  90,   _,   _,   _,   _,   _,   _],
    /* b=280 */ [ 90,  90,  90,  90, 100, 100, 100, 100,  90,  90,   _,   _,   _,   _,   _,   _,   _],
    /* b=290 */ [ 90,  90,  90,  90, 100, 100,  90,  90,   _,   _,   _,   _,   _,   _,   _,   _,   _],
    /* b=300 */ [ 90,  90,  90,  90, 100,  90,  90,   _,   _,   _,   _,   _,   _,   _,   _,   _,   _],
    /* b=310 */ [ 90,  90,  90,  90,  90,   _,   _,   _,   _,   _,   _,   _,   _,   _,   _,   _,   _],
    /* b=320 */ [ 90,  90,  90,  90,   _,   _,   _,   _,   _,   _,   _,   _,   _,   _,   _,   _,   _],
    /* b=330 */ [ 90,  90,   _,   _,   _,   _,   _,   _,   _,   _,   _,   _,   _,   _,   _,   _,   _],
    /* b=340 */ [ 90,   _,   _,   _,   _,   _,   _,   _,   _,   _,   _,   _,   _,   _,   _,   _,   _],
  ],
  optimal: [
    { a: 170, b: 170 },
    { a: 180, b: 180 },
    { a: 190, b: 190 },
    { a: 200, b: 200 },
    { a: 210, b: 210 },
    { a: 220, b: 220 },
    { a: 230, b: 230 },
  ],
};

export const TOONA_TO5016: ActuatorModel = {
  id: "nice-toona-to5016",
  brand: "Nice",
  family: "Toona",
  name: "Toona TO5016",
  source: "manuale Nice Toona serie 4-5-6-7, grafico 2 e tabella 1",
  notes: NOTES_NICE_TOONA_4_5,
  fixingDistanceC: 845,
  maxStroke: 505,
  bodyLength: 965,
  angleNote: ANGLE_NOTE,
  zMinExclusive: 59,
  aValues: [
    100, 110, 120, 130, 140, 150, 160, 170, 180, 190, 200, 210, 220, 230, 240,
  ],
  bValues: [
    170, 180, 190, 200, 210, 220, 230, 240, 250, 260, 270, 280, 290, 300, 310,
    320, 330, 340,
  ],
  // prettier-ignore
  alpha: [
    /* b=170 */ [ 90,  90, 100, 100, 100, 100, 100, 100, 110, 110, 120, 110, 100, 100, 100],
    /* b=180 */ [ 90,  90, 100, 100, 100, 100, 100, 100, 110, 110, 120, 100, 100, 100,  90],
    /* b=190 */ [ 90,  90,  90, 100, 100, 100, 100, 100, 100, 110, 100, 100, 100, 100,   _],
    /* b=200 */ [ 90,  90,  90, 100, 100, 100, 100, 100, 100, 110, 100, 100, 100,  90,   _],
    /* b=210 */ [ 90,  90,  90, 100, 100, 100, 100, 100, 100, 100, 100, 100,  90,   _,   _],
    /* b=220 */ [ 90,  90,  90, 100, 100, 100, 100, 100, 100, 100, 100,  90,  90,   _,   _],
    /* b=230 */ [ 90,  90,  90, 100, 100, 100, 100, 100, 100, 100, 100,  90,   _,   _,   _],
    /* b=240 */ [ 90,  90,  90,  90, 100, 100, 100, 100, 100,  90,  90,   _,   _,   _,   _],
    /* b=250 */ [ 90,  90,  90,  90, 100, 100, 100, 100,  90,  90,   _,   _,   _,   _,   _],
    /* b=260 */ [ 90,  90,  90,  90, 100, 100, 100,  90,  90,   _,   _,   _,   _,   _,   _],
    /* b=270 */ [ 90,  90,  90,  90, 100, 100,  90,  90,  90,   _,   _,   _,   _,   _,   _],
    /* b=280 */ [ 90,  90,  90,  90, 100,  90,  90,  90,   _,   _,   _,   _,   _,   _,   _],
    /* b=290 */ [ 90,  90,  90,  90,  90,  90,   _,   _,   _,   _,   _,   _,   _,   _,   _],
    /* b=300 */ [ 90,  90,  90,  90,  90,   _,   _,   _,   _,   _,   _,   _,   _,   _,   _],
    /* b=310 */ [ 90,  90,  90,  90,   _,   _,   _,   _,   _,   _,   _,   _,   _,   _,   _],
    /* b=320 */ [ 90,  90,  90,   _,   _,   _,   _,   _,   _,   _,   _,   _,   _,   _,   _],
    /* b=330 */ [ 90,  90,   _,   _,   _,   _,   _,   _,   _,   _,   _,   _,   _,   _,   _],
    /* b=340 */ [ 90,   _,   _,   _,   _,   _,   _,   _,   _,   _,   _,   _,   _,   _,   _],
  ],
  optimal: [
    { a: 170, b: 170 },
    { a: 180, b: 180 },
    { a: 190, b: 190 },
    { a: 200, b: 200 },
    { a: 210, b: 210 },
    { a: 220, b: 220 },
  ],
};

export const TOONA_7: ActuatorModel = {
  id: "nice-toona-7",
  brand: "Nice",
  family: "Toona",
  name: "Toona 6-7 (TO6024HS, TO7024)",
  source: "manuale Nice Toona serie 4-5-6-7, grafico 2 e tabella 1",
  notes: NOTES_NICE_TOONA_7,
  fixingDistanceC: 1070,
  maxStroke: 584,
  bodyLength: 1200,
  angleNote: ANGLE_NOTE,
  zMinExclusive: 69,
  aValues: [230, 240, 250, 260, 270, 280],
  bValues: [180, 190, 200, 210, 220, 230, 240, 250, 260, 270, 280, 290],
  // prettier-ignore
  alpha: [
    /* b=180 */ [ _, 90, 90, 90, 90, 90],
    /* b=190 */ [ _, 90, 90, 90, 90, 90],
    /* b=200 */ [ _, 90, 90, 90, 95, 95],
    /* b=210 */ [ _, 90, 90, 95, 95, 95],
    /* b=220 */ [ _, 90, 90, 95, 95, 95],
    /* b=230 */ [ _, 90, 90, 95,  _,  _],
    /* b=240 */ [ _, 90, 90, 95,  _,  _],
    /* b=250 */ [ _, 90, 90,  _,  _,  _],
    /* b=260 */ [90, 90,  _,  _,  _,  _],
    /* b=270 */ [90, 90,  _,  _,  _,  _],
    /* b=280 */ [90, 90,  _,  _,  _,  _],
    /* b=290 */ [90,  _,  _,  _,  _,  _],
  ],
  optimal: [
    { a: 240, b: 240 },
    { a: 250, b: 250 },
  ],
};
