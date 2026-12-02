import { Z_MIN_EXCLUSIVE, type ActuatorModel } from "../data/phobos-bt";
import type { VerifyResult, WarningCode } from "../core/lookup";

export function warningText(
  code: WarningCode,
  model: ActuatorModel,
  r: VerifyResult,
): string {
  const maxB = model.bValues[model.bValues.length - 1];
  switch (code) {
    case "Z_TOO_SMALL":
      return `Z = b − x = ${r.z} mm: deve essere maggiore di ${Z_MIN_EXCLUSIVE} mm. Aumenta b o riduci x.`;
    case "B_ABOVE_TABLE":
      return `b supera i ${maxB} mm della tabella ${model.name}. Ricava una nicchia nel pilastro (fig. N) o avvicina l'anta al filo pilastro (fig. O).`;
    case "OUT_OF_TABLE":
      return `Questa combinazione di a e b non è prevista nella tabella ${model.name}. Scegli valori dentro la tabella.`;
    case "B_OUTSIDE_THICKNESS_RANGE":
      return `Con questo spessore e peso dell'anta la tabella 1 indica b tra ${r.thicknessRange?.min} e ${r.thicknessRange?.max} mm.`;
    case "THICKNESS_ABOVE_TABLE":
      return "Anta più spessa di 100 mm: la tabella 1 non copre questo caso.";
  }
}
