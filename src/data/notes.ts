/**
 * Mounting notes shown under the results, one list per manual. Each line
 * restates something the manual says in its text; quick guides that give
 * only drawings have no notes rather than notes borrowed from other manuals.
 */

const ROD_MARGIN_5_10 =
  "Lascia un margine di corsa dello stelo di circa 5–10 mm.";
const BFT_GROUND_STOPS =
  "Usa le battute d'arresto a terra in apertura e in chiusura.";
const BFT_ALIGN = "Staffa anteriore e posteriore allineate.";
const BFT_TILT = "Inclinazione massima dell'attuatore ±30 mm (fig. F).";

/** Phobos BT A and AC A manuals, par. 11-12, 17-18, fig. F-H. */
export const NOTES_BFT_PHOBOS_A: readonly string[] = [
  ROD_MARGIN_5_10,
  "Staffa anteriore con le asole rivolte verso l'alto; staffa anteriore e posteriore allineate.",
  BFT_TILT,
  BFT_GROUND_STOPS,
];

/** Kustos Ultra BT A manual, par. 11-12, 17, fig. F-H. */
export const NOTES_BFT_KUSTOS_A: readonly string[] = [
  ROD_MARGIN_5_10,
  BFT_ALIGN,
  BFT_TILT,
  BFT_GROUND_STOPS,
];

/** Lux manual D811035_10: stop placement and par. 6. */
export const NOTES_BFT_LUX: readonly string[] = [
  ROD_MARGIN_5_10,
  "Usa le battute d'arresto a terra sia in apertura sia in chiusura: evitano che lo stelo arrivi a fine corsa.",
];

/** Oro manual D811247_05, par. 6 and fixing steps. */
export const NOTES_BFT_ORO: readonly string[] = [
  "Lascia un margine di corsa dello stelo di circa 5 mm.",
  "Usa le piastre di arresto a terra per le ante.",
  "Tieni il pistone in bolla quando segni il punto della staffa anteriore.",
];

/** P series manual D811223_06, par. 6 and fixing steps. */
export const NOTES_BFT_P: readonly string[] = [
  "Lascia un margine di corsa dello stelo di circa 10 mm.",
  "Usa le piastre di arresto a terra per le ante.",
  "Tieni il pistone in bolla quando segni il punto della staffa anteriore.",
];

/** FAAC 415 manual: rear bracket fixing and system layout. */
export const NOTES_FAAC_415: readonly string[] = [
  "Controlla con la livella che la staffa posteriore sia perfettamente orizzontale.",
  "L'impianto prevede le battute d'arresto meccaniche.",
];

/** FAAC S418 manual, par. 3.3-3.6. */
export const NOTES_FAAC_S418: readonly string[] = [
  "Controlla con la livella che la staffa posteriore sia perfettamente orizzontale.",
];

/** FAAC 400 manual: preliminary checks and fixing steps. */
export const NOTES_FAAC_400: readonly string[] = [
  "Servono battute d'arresto meccaniche di fine corsa.",
  "Tieni l'operatore perfettamente orizzontale quando segni la staffa anteriore.",
];

/** FAAC S450H manual 732699: fixing steps 1, 8, 9. */
export const NOTES_FAAC_S450H: readonly string[] = [
  "Controlla che l'attacco posteriore sia perfettamente in bolla prima di saldarlo.",
  "Senza battuta d'arresto esterna in chiusura si può usare il fermo interno dell'operatore (stelo tutto esteso).",
];

/** CAME ATI manual FA01164M04: preliminary checks and front bracket. */
export const NOTES_CAME_ATI: readonly string[] = [
  "Serve una battuta d'arresto meccanica in chiusura, ben fissata al suolo.",
  "Livella la staffa: staffa di testa in asse orizzontale con la staffa di coda.",
];

/** CAME KRONO manual FA01158: final checks. */
export const NOTES_CAME_KRONO: readonly string[] = [
  "L'operatore deve essere in bolla e allineato.",
  "Servono battute d'arresto meccaniche adeguate.",
];

/** CAME AXO 230 V manual: preliminary checks. */
export const NOTES_CAME_AXO: readonly string[] = [
  "Controlla che le battute d'arresto meccaniche siano già presenti.",
];

const NICE_BRACKET_CUT =
  "Se serve, la staffa posteriore si può tagliare adattando le quote A e B.";

/** Toona manual, installation note on the rear bracket (series 4-5). */
export const NOTES_NICE_TOONA_4_5: readonly string[] = [
  "La staffa posteriore in dotazione è lunga 150 mm; per applicazioni speciali o apertura verso l'esterno usa la staffa PLA6.",
  NICE_BRACKET_CUT,
];

/** Toona manual: the 150 mm bracket note covers series 4-5 only. */
export const NOTES_NICE_TOONA_7: readonly string[] = [NICE_BRACKET_CUT];

/** Wingo manual, installation note on the rear bracket. */
export const NOTES_NICE_WINGO: readonly string[] = [
  "La staffa posteriore in dotazione è lunga 150 mm; per applicazioni speciali o apertura verso l'esterno usa la staffa PLA6.",
  NICE_BRACKET_CUT,
];
