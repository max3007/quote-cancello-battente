import { PHOBOS_BT_A25, PHOBOS_BT_A40 } from "./bft/phobos-bt-a";
import type { ActuatorModel } from "./types";

export interface Brand {
  name: string;
  models: readonly ActuatorModel[];
}

export const BRANDS: readonly Brand[] = [
  {
    name: "BFT",
    models: [PHOBOS_BT_A25, PHOBOS_BT_A40],
  },
];

export const ALL_MODELS: readonly ActuatorModel[] = BRANDS.flatMap(
  (b) => b.models,
);

export const DEFAULT_MODEL: ActuatorModel = PHOBOS_BT_A25;

/** Ids used before the catalog existed, still found in saved settings. */
const LEGACY_IDS: Record<string, string> = {
  A25: "bft-phobos-bt-a25",
  A40: "bft-phobos-bt-a40",
};

export function findModel(id: string): ActuatorModel | undefined {
  const resolved = LEGACY_IDS[id] ?? id;
  return ALL_MODELS.find((m) => m.id === resolved);
}
