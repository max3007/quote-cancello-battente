import type { ActuatorModel, RecommendedModel } from "../data/types";
import type { RecommendedCheck, RecommendedWarning } from "../core/recommended";
import type { VerifyResult, WarningCode } from "../core/lookup";

export function warningText(
  code: WarningCode,
  model: ActuatorModel,
  r: VerifyResult,
): string {
  const maxB = model.bValues[model.bValues.length - 1];
  switch (code) {
    case "Z_TOO_SMALL":
      return `Z = b − x = ${r.z} mm: deve essere maggiore di ${model.zMinExclusive} mm. Aumenta b o riduci x.`;
    case "B_ABOVE_TABLE":
      return `b supera i ${maxB} mm della tabella ${model.name}. Ricava una nicchia nel pilastro o avvicina l'anta al filo pilastro.`;
    case "OUT_OF_TABLE":
      return `Questa combinazione di a e b non è prevista nella tabella ${model.name}. Scegli valori dentro la tabella.`;
    case "B_OUTSIDE_THICKNESS_RANGE":
      return `Con questo spessore e peso dell'anta la tabella 1 indica b tra ${r.thicknessRange?.min} e ${r.thicknessRange?.max} mm.`;
    case "THICKNESS_ABOVE_TABLE":
      return "Anta più spessa di 100 mm: la tabella 1 non copre questo caso.";
    case "X_ABOVE_MAX":
      return `x supera i ${model.xMax} mm ammessi per il ${model.name}. Avvicina l'anta al filo pilastro o ricava una nicchia.`;
    case "Z_ABOVE_BRACKETS": {
      const max = Math.max(...(model.rearBrackets ?? []).map((br) => br.zMax));
      return `Z = ${r.z} mm: nessuna staffa posteriore arriva oltre ${max} mm. Riduci b o aumenta x.`;
    }
    case "SPECIAL_BRACKET":
      return `Il manuale ammette questa combinazione solo con la ${model.bracketOnlyCells?.bracket}.`;
    case "OPTIONAL_BRACKET":
      return `Z = ${r.z} mm supera la staffa in dotazione: serve la ${r.rearBracket?.name} (Z ${r.rearBracket?.zMin}–${r.rearBracket?.zMax} mm), da acquistare a parte.`;
  }
}

export function recommendedWarningText(
  code: RecommendedWarning,
  model: RecommendedModel,
  r: RecommendedCheck,
): string {
  switch (code) {
    case "X_ABOVE_MAX":
      return `x supera i ${model.xMax} mm ammessi dal manuale: ricava una nicchia nel pilastro per mantenere b.`;
    case "Z_TOO_SMALL":
      return `Z = ${r.z} mm: il manuale chiede almeno ${model.zMin} mm, altrimenti l'attuatore urta il pilastro.`;
    case "AB_DIFFERENCE":
      return `a e b differiscono di più di ${model.maxAbDifference} mm: la velocità dell'anta varierà molto durante la corsa.`;
    case "STROKE_TOO_SHORT":
      return `Per 90° servirebbe una corsa di ${r.strokeFor90} mm, il ${model.name} arriva a ${model.maxStroke} mm. Riduci a o b.`;
  }
}
