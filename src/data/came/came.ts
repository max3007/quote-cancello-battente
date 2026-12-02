/**
 * CAME linear swing operators.
 *
 * CAME manuals give a few recommended installations per model. Their
 * letters match this app's: A (hinge to rear pivot, along the leaf) is a,
 * B (leaf axis to rear pivot) is b, "C max" (leaf axis to pillar face) is
 * the largest x, and E is the fixing distance. Z min for each row is
 * B - C max. The manuals state no a + b rule and no stroke for the angle:
 * they only say that a larger B reduces opening angle and speed and raises
 * thrust, and a larger A does the opposite.
 */
import type { RecommendedConfig, RecommendedModel } from "../types";
import { NOTES_CAME_ATI, NOTES_CAME_AXO, NOTES_CAME_KRONO } from "../notes";

const LABELS =
  "Nel manuale CAME a e b si chiamano A e B; attenzione: lì C max è la x massima, l'interasse è E";
const HINT =
  "Il manuale CAME non dà l'angolo per quote diverse da quelle consigliate: aumentando b si riducono apertura e velocità e cresce la spinta, aumentando a succede il contrario.";

/** A manual row: angle, A, B, C max. */
const row = (alpha: number, a: number, b: number, xMax: number) =>
  ({ alpha, a, b, xMax, zMin: b - xMax }) satisfies RecommendedConfig;

function model(
  m: Pick<
    RecommendedModel,
    | "id"
    | "family"
    | "name"
    | "source"
    | "notes"
    | "fixingDistanceC"
    | "configs"
  >,
): RecommendedModel {
  return {
    kind: "recommended",
    brand: "CAME",
    strokeRule: false,
    manualLabels: LABELS,
    angleHint: HINT,
    xMax: Math.max(...m.configs.map((c) => c.xMax)),
    zMin: Math.min(...m.configs.map((c) => c.zMin)),
    ...m,
  };
}

/**
 * ATI: manual FA01164M04 (A3024, A3124, A5024, A5124), same rows in the
 * ATI 230V manual (A3000/3006/3100/3106, A5000/5006/5100/5106). Manual
 * FA01163M04 for A3024N/A5024N labels the second 5 m row 120° instead of
 * 130°, with the same A, B and C: those versions are left out.
 */
const SOURCE_ATI = "manuale CAME FA01164M04, par. 5.5";

export const CAME_ATI_3000 = model({
  id: "came-ati-3000",
  family: "ATI (elettromeccanico)",
  name: "ATI A3000 / A3024 (ante fino a 3 m)",
  source: SOURCE_ATI,
  notes: NOTES_CAME_ATI,
  fixingDistanceC: 720,
  configs: [row(90, 130, 130, 60), row(120, 130, 110, 50)],
});

export const CAME_ATI_5000 = model({
  id: "came-ati-5000",
  family: "ATI (elettromeccanico)",
  name: "ATI A5000 / A5024 (ante fino a 5 m)",
  source: SOURCE_ATI,
  notes: NOTES_CAME_ATI,
  fixingDistanceC: 920,
  configs: [row(90, 200, 200, 120), row(130, 200, 140, 70)],
});

/** KRONO: manual FA01158-EN 02/2023, "Application dimension". */
const SOURCE_KRONO = "manuale CAME FA01158 (02/2023), quote di applicazione";

export const CAME_KRONO_300 = model({
  id: "came-krono-300",
  family: "KRONO (elettromeccanico)",
  name: "KRONO KR300 / KR302 / KR310 / KR312",
  source: SOURCE_KRONO,
  notes: NOTES_CAME_KRONO,
  fixingDistanceC: 910,
  configs: [row(90, 130, 130, 60), row(120, 130, 110, 50)],
});

export const CAME_KRONO_510 = model({
  id: "came-krono-510",
  family: "KRONO (elettromeccanico)",
  name: "KRONO KR510 / KR512",
  source: SOURCE_KRONO,
  notes: NOTES_CAME_KRONO,
  fixingDistanceC: 1310,
  configs: [row(90, 200, 200, 120), row(130, 200, 140, 70)],
});

/**
 * AXO: manual FA01165 05/2018 (AX3024, AX5024); the same rows are in the
 * 230V manual 119DU85 (AX302304, AX402306, AX412306, AX71230). One 120° row
 * of the smaller model has C max 0: the leaf axis must be at the pillar
 * face, or a niche is needed.
 */
const SOURCE_AXO = "manuale CAME FA01165 (05/2018), quote di applicazione";

export const CAME_AXO_3 = model({
  id: "came-axo-3",
  family: "AXO (elettromeccanico)",
  name: "AXO AX3024 / AX302304 / AX402306 / AX412306",
  source: SOURCE_AXO,
  notes: NOTES_CAME_AXO,
  fixingDistanceC: 800,
  configs: [
    row(90, 130, 130, 70),
    row(120, 150, 80, 0),
    row(120, 140, 100, 50),
  ],
});

export const CAME_AXO_5 = model({
  id: "came-axo-5",
  family: "AXO (elettromeccanico)",
  name: "AXO AX5024 / AX71230",
  source: SOURCE_AXO,
  notes: NOTES_CAME_AXO,
  fixingDistanceC: 1100,
  configs: [row(90, 200, 220, 150), row(120, 220, 220, 100)],
});
