/**
 * Nice Wingo electromechanical operators.
 *
 * Source: manual "Wingo 4024 Kit, 5024 Kit, 4000 Kit, 5000 Kit, WG3524HS"
 * (Nice), graph 2 and table 1; stroke and body length from the technical
 * features. Nice letters A and B are this app's a and b; D in table 1 is
 * the fixing distance C, E = D - A.
 *
 * Graph 2 gives zones of maximum opening (e.g. "100° ÷ 110°"), not single
 * angles. Each cell holds the LOWER bound of the zone containing the point
 * (a, b), so the angle is never overstated. The zone outlines were read from
 * the vector drawing of the PDF, calibrated on the axis labels (error under
 * 0.2 mm), and sampled every 10 mm; points on a zone border take that zone.
 * The white quarter circle at the Wingo 4 origin and the Wingo 5 zone
 * "...° ÷ 90°" have no guaranteed angle and are left empty.
 * The C axis of graph 2 reads B - 60 mm, so Z = b - x must be at least
 * 60 mm.
 * Optimal cells lie on the "r.i.l." (recommended installation line): a = b
 * for Wingo 4, b = a - 20 for Wingo 5.
 */
import type { ActuatorModel } from "../types";
import { NOTES_NICE_WINGO } from "../notes";

const ANGLE_NOTE =
  "Il grafico Nice dà fasce di apertura (es. 100°÷110°): qui l'angolo è il minimo della fascia.";

const _ = null;

export const WINGO_4: ActuatorModel = {
  id: "nice-wingo-4",
  brand: "Nice",
  family: "Wingo",
  name: "Wingo 4 (WG4024, WG4000, WG4000/V1)",
  source: "manuale Nice Wingo, grafico 2 e tabella 1",
  notes: NOTES_NICE_WINGO,
  fixingDistanceC: 700,
  maxStroke: 320,
  bodyLength: 770,
  angleNote: ANGLE_NOTE,
  zMinExclusive: 59,
  aValues: [100, 110, 120, 130, 140, 150, 160, 170, 180, 190, 200],
  bValues: [100, 110, 120, 130, 140, 150, 160, 170, 180, 190, 200, 210],
  // prettier-ignore
  alpha: [
    /* b=100 */ [  _,   _, 110, 120, 120, 120, 120, 110, 100, 100, 100],
    /* b=110 */ [  _, 110, 110, 110, 120, 120, 110, 100, 100, 100,   _],
    /* b=120 */ [100, 100, 110, 110, 120, 110, 100, 100, 100,   _,   _],
    /* b=130 */ [100, 100, 110, 110, 110, 110, 100, 100,   _,   _,   _],
    /* b=140 */ [100, 100, 110, 110, 110, 100, 100,   _,   _,   _,   _],
    /* b=150 */ [100, 100, 100, 110, 100, 100,  90,   _,   _,   _,   _],
    /* b=160 */ [100, 100, 100, 100, 100,  90,   _,   _,   _,   _,   _],
    /* b=170 */ [100, 100, 100, 100,  90,   _,   _,   _,   _,   _,   _],
    /* b=180 */ [100, 100, 100,  90,   _,   _,   _,   _,   _,   _,   _],
    /* b=190 */ [100, 100,  90,   _,   _,   _,   _,   _,   _,   _,   _],
    /* b=200 */ [ 90,  90,   _,   _,   _,   _,   _,   _,   _,   _,   _],
    /* b=210 */ [ 90,   _,   _,   _,   _,   _,   _,   _,   _,   _,   _],
  ],
  optimal: [
    { a: 110, b: 110 },
    { a: 120, b: 120 },
    { a: 130, b: 130 },
    { a: 140, b: 140 },
    { a: 150, b: 150 },
  ],
};

export const WINGO_5: ActuatorModel = {
  id: "nice-wingo-5",
  brand: "Nice",
  family: "Wingo",
  name: "Wingo 5 (WG5024, WG5000, WG5000/V1, WG3524HS)",
  source: "manuale Nice Wingo, grafico 2 e tabella 1",
  notes: NOTES_NICE_WINGO,
  fixingDistanceC: 850,
  maxStroke: 470,
  bodyLength: 920,
  angleNote: ANGLE_NOTE,
  zMinExclusive: 59,
  aValues: [150, 160, 170, 180, 190, 200, 210, 220, 230, 240, 250],
  bValues: [
    120, 130, 140, 150, 160, 170, 180, 190, 200, 210, 220, 230, 240, 250, 260,
    270, 280,
  ],
  // prettier-ignore
  alpha: [
    /* b=120 */ [  _,   _,  91,  91,  91, 101, 111, 111, 111, 111, 111],
    /* b=130 */ [  _,  91,  91,  91,  91, 101, 101, 111, 111, 111, 111],
    /* b=140 */ [ 91,  91,  91,  91,  91, 101, 101, 101, 111, 111, 111],
    /* b=150 */ [ 91,  91,  91,  91,  91, 101, 101, 101, 101, 111, 111],
    /* b=160 */ [ 91,  91,  91,  91,  91, 101, 101, 101, 101, 101, 111],
    /* b=170 */ [ 91,  91,  91,  91,  91, 101, 101, 101, 101, 101, 101],
    /* b=180 */ [ 91,  91,  91,  91,  91, 101, 101, 101, 101, 101, 101],
    /* b=190 */ [ 91,  91,  91,  91,  91, 101, 101, 101, 101, 101, 101],
    /* b=200 */ [ 91,  91,  91,  91,  91,  91, 101, 101, 101, 101, 101],
    /* b=210 */ [ 91,  91,  91,  91,  91,  91,  91, 101, 101, 101, 101],
    /* b=220 */ [  _,  91,  91,  91,  91,  91,  91,  91, 101, 101, 101],
    /* b=230 */ [  _,   _,  91,  91,  91,  91,  91,  91,  91, 101, 101],
    /* b=240 */ [  _,   _,   _,  91,  91,  91,  91,  91,  91,  91,   _],
    /* b=250 */ [  _,   _,   _,  91,  91,  91,  91,  91,  91,   _,   _],
    /* b=260 */ [  _,   _,   _,   _,  91,  91,  91,  91,   _,   _,   _],
    /* b=270 */ [  _,   _,   _,   _,  91,  91,  91,   _,   _,   _,   _],
    /* b=280 */ [  _,   _,   _,   _,   _,  91,   _,   _,   _,   _,   _],
  ],
  optimal: [
    { a: 160, b: 140 },
    { a: 170, b: 150 },
    { a: 180, b: 160 },
    { a: 190, b: 170 },
    { a: 200, b: 180 },
    { a: 210, b: 190 },
    { a: 220, b: 200 },
    { a: 230, b: 210 },
    { a: 240, b: 220 },
    { a: 250, b: 230 },
  ],
};
