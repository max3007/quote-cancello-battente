import {
  KUSTOS_ULTRA_BT_A25,
  KUSTOS_ULTRA_BT_A40,
} from "./bft/kustos-ultra-bt-a";
import {
  KUSTOS_ULTRA_BT_B25,
  KUSTOS_ULTRA_BT_B40,
} from "./bft/kustos-ultra-bt-b";
import { PHOBOS_AC_A25, PHOBOS_AC_A50 } from "./bft/phobos-ac-a";
import { PHOBOS_AC_B25, PHOBOS_AC_B50 } from "./bft/phobos-ac-b";
import { PHOBOS_BT_A25, PHOBOS_BT_A40 } from "./bft/phobos-bt-a";
import {
  PHOBOS_BT_B25,
  PHOBOS_BT_B40,
  PHOBOS_VELOCE_BT_B35,
} from "./bft/phobos-bt-b";
import { LUX, LUX_G } from "./bft/lux";
import { ORO } from "./bft/oro";
import { P7_P45 } from "./bft/p-series";
import {
  FAAC_400,
  FAAC_400_LONG,
  FAAC_415,
  FAAC_415_L,
  FAAC_S418_NO_STOPS,
  FAAC_S418_OPEN_STOP,
  FAAC_S418_STOPS,
} from "./faac/faac";
import {
  CAME_ATI_3000,
  CAME_ATI_5000,
  CAME_AXO_3,
  CAME_AXO_5,
  CAME_KRONO_300,
  CAME_KRONO_510,
} from "./came/came";
import { FAAC_S450H } from "./faac/s450h";
import {
  TOONA_4,
  TOONA_5,
  TOONA_7,
  TOONA_TO4006,
  TOONA_TO5016,
} from "./nice/toona";
import { WINGO_4, WINGO_5 } from "./nice/wingo";
import { isTableModel, type ActuatorModel, type Model } from "./types";

export interface Brand {
  name: string;
  models: readonly Model[];
}

export const BRANDS: readonly Brand[] = [
  {
    name: "BFT",
    models: [
      PHOBOS_BT_A25,
      PHOBOS_BT_A40,
      PHOBOS_BT_B25,
      PHOBOS_BT_B40,
      PHOBOS_VELOCE_BT_B35,
      PHOBOS_AC_A25,
      PHOBOS_AC_A50,
      PHOBOS_AC_B25,
      PHOBOS_AC_B50,
      KUSTOS_ULTRA_BT_A25,
      KUSTOS_ULTRA_BT_A40,
      KUSTOS_ULTRA_BT_B25,
      KUSTOS_ULTRA_BT_B40,
      LUX,
      LUX_G,
      ORO,
      P7_P45,
    ],
  },
  {
    name: "FAAC",
    models: [
      FAAC_415,
      FAAC_415_L,
      FAAC_S418_STOPS,
      FAAC_S418_OPEN_STOP,
      FAAC_S418_NO_STOPS,
      FAAC_400,
      FAAC_400_LONG,
      FAAC_S450H,
    ],
  },
  {
    name: "CAME",
    models: [
      CAME_ATI_3000,
      CAME_ATI_5000,
      CAME_KRONO_300,
      CAME_KRONO_510,
      CAME_AXO_3,
      CAME_AXO_5,
    ],
  },
  {
    name: "Nice",
    models: [
      TOONA_4,
      TOONA_TO4006,
      TOONA_5,
      TOONA_TO5016,
      TOONA_7,
      WINGO_4,
      WINGO_5,
    ],
  },
];

export const ALL_MODELS: readonly Model[] = BRANDS.flatMap((b) => b.models);

export const DEFAULT_MODEL: ActuatorModel = PHOBOS_BT_A25;

/** Ids used before the catalog existed, still found in saved settings. */
const LEGACY_IDS: Record<string, string> = {
  A25: "bft-phobos-bt-a25",
  A40: "bft-phobos-bt-a40",
};

export function findModel(id: string): Model | undefined {
  const resolved = LEGACY_IDS[id] ?? id;
  return ALL_MODELS.find((m) => m.id === resolved);
}

/** Like findModel, for a model with an angle table. */
export function findTableModel(id: string): ActuatorModel | undefined {
  const m = findModel(id);
  return m && isTableModel(m) ? m : undefined;
}
