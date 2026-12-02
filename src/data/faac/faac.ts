/**
 * FAAC linear swing operators.
 *
 * FAAC manuals give a few recommended installations per model, not an angle
 * table. Their letters differ from this app's: FAAC "A" (leaf axis to rear
 * pivot, along the pillar) is b here, FAAC "B" (hinge to rear pivot, along
 * the leaf) is a here, FAAC "D" (leaf axis to pillar face) is x here, and
 * FAAC "L" / "Lo" is the fixing distance C. Values below are already in
 * this app's convention.
 */
import type { RecommendedConfig, RecommendedModel } from "../types";
import { NOTES_FAAC_400, NOTES_FAAC_415, NOTES_FAAC_S418 } from "../notes";

const LABELS_UPPER =
  "Attenzione: nel manuale FAAC a = B, b = A, x = D, interasse = L, e C è la corsa";
const LABELS_LOWER =
  "Attenzione: nel manuale FAAC a = b, b = a, x = d, interasse = Lo, e c è la corsa";

/** Model-level limits derived from its configurations. */
function limits(configs: readonly RecommendedConfig[]) {
  return {
    xMax: Math.max(...configs.map((c) => c.xMax)),
    zMin: Math.min(...configs.map((c) => c.zMin)),
  };
}

function model(
  m: Omit<RecommendedModel, "kind" | "brand" | "xMax" | "zMin" | "strokeRule">,
): RecommendedModel {
  return {
    kind: "recommended",
    brand: "FAAC",
    strokeRule: true,
    ...limits(m.configs),
    ...m,
  };
}

/** Manual 415, fig. 4 table and section 4.3.1. Useful stroke from the table. */
const SOURCE_415 = "manuale FAAC 415, par. 4.3, fig. 4";

export const FAAC_415 = model({
  id: "faac-415",
  family: "415 (elettromeccanico)",
  name: "415 / 415 LS / 24V / 115V",
  source: SOURCE_415,
  notes: NOTES_FAAC_415,
  fixingDistanceC: 1110,
  maxStroke: 295,
  maxAbDifference: 40,
  manualLabels: LABELS_UPPER,
  configs: [
    { alpha: 90, a: 145, b: 145, stroke: 290, xMax: 85, zMin: 60 },
    { alpha: 110, a: 135, b: 120, stroke: 295, xMax: 60, zMin: 60 },
  ],
});

export const FAAC_415_L = model({
  id: "faac-415-l",
  family: "415 (elettromeccanico)",
  name: "415 L / 415 L LS / 24V / 115V",
  source: SOURCE_415,
  notes: NOTES_FAAC_415,
  fixingDistanceC: 1290,
  maxStroke: 390,
  maxAbDifference: 40,
  manualLabels: LABELS_UPPER,
  configs: [
    { alpha: 90, a: 195, b: 195, stroke: 390, xMax: 125, zMin: 70 },
    { alpha: 110, a: 170, b: 170, stroke: 390, xMax: 110, zMin: 60 },
  ],
});

/**
 * Manual S418 (EU edition, mm), par. 3.3, fig. 4. The stroke is 350 mm with
 * the mechanical stops and 390 mm without; the manual gives none for the
 * opening stop alone, so the largest C of its rows (360 mm) is used.
 */
const SOURCE_S418 = "manuale FAAC S418, par. 3.3, fig. 4";

export const FAAC_S418_STOPS = model({
  id: "faac-s418-stops",
  family: "S418 (elettromeccanico)",
  name: "S418 con fermi in apertura e chiusura",
  source: SOURCE_S418,
  notes: NOTES_FAAC_S418,
  fixingDistanceC: 690,
  maxStroke: 350,
  maxAbDifference: 40,
  manualLabels: LABELS_UPPER,
  configs: [
    { alpha: 90, a: 165, b: 165, stroke: 330, xMax: 90, zMin: 75 },
    { alpha: 90, a: 175, b: 175, stroke: 350, xMax: 90, zMin: 85 },
    { alpha: 110, a: 150, b: 150, stroke: 340, xMax: 80, zMin: 70 },
  ],
});

export const FAAC_S418_OPEN_STOP = model({
  id: "faac-s418-open-stop",
  family: "S418 (elettromeccanico)",
  name: "S418 con solo fermo in apertura",
  source: SOURCE_S418,
  notes: NOTES_FAAC_S418,
  fixingDistanceC: 708,
  maxStroke: 360,
  maxAbDifference: 40,
  manualLabels: LABELS_UPPER,
  configs: [
    { alpha: 90, a: 165, b: 175, stroke: 340, xMax: 100, zMin: 75 },
    { alpha: 90, a: 180, b: 180, stroke: 360, xMax: 100, zMin: 80 },
    { alpha: 110, a: 160, b: 160, stroke: 360, xMax: 90, zMin: 70 },
  ],
});

export const FAAC_S418_NO_STOPS = model({
  id: "faac-s418-no-stops",
  family: "S418 (elettromeccanico)",
  name: "S418 senza fermi meccanici",
  source: SOURCE_S418,
  notes: NOTES_FAAC_S418,
  fixingDistanceC: 708,
  maxStroke: 390,
  maxAbDifference: 40,
  manualLabels: LABELS_UPPER,
  configs: [
    { alpha: 90, a: 180, b: 180, stroke: 360, xMax: 110, zMin: 70 },
    { alpha: 110, a: 170, b: 170, stroke: 380, xMax: 100, zMin: 70 },
  ],
});

/**
 * Manual 400 (EU edition, mm), par. 3.2, tables A and B, fig. 4. Section
 * 3.2.1 prints "within 20 mm" for the a-b difference (over a struck-out
 * 40), although table B itself differs by 40 mm: 20 mm is used, and the
 * check skips it when the values match a table row.
 */
const SOURCE_400 = "manuale FAAC 400, par. 3.2, tabelle A e B";

export const FAAC_400 = model({
  id: "faac-400",
  family: "400 (oleodinamico)",
  name: "400 standard (CBC, SB, SBS, CBAC)",
  source: SOURCE_400,
  notes: NOTES_FAAC_400,
  fixingDistanceC: 960,
  maxStroke: 260,
  maxAbDifference: 20,
  manualLabels: LABELS_LOWER,
  configs: [{ alpha: 90, a: 130, b: 130, stroke: 260, xMax: 80, zMin: 50 }],
});

/** Table B prints c = 380 mm although a + b = 360 mm for 90°: kept as printed. */
export const FAAC_400_LONG = model({
  id: "faac-400-long",
  family: "400 (oleodinamico)",
  name: "400 versione lunga",
  source: SOURCE_400,
  notes: NOTES_FAAC_400,
  fixingDistanceC: 1200,
  maxStroke: 380,
  maxAbDifference: 20,
  manualLabels: LABELS_LOWER,
  configs: [{ alpha: 90, a: 160, b: 200, stroke: 380, xMax: 150, zMin: 50 }],
});
