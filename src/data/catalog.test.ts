import { describe, expect, it } from "vitest";
import { ALL_MODELS, BRANDS, DEFAULT_MODEL, findModel } from "./catalog";
import { cellAlpha, isTableModel, type ActuatorModel } from "./types";

const TABLE_MODELS = ALL_MODELS.filter(isTableModel);

/**
 * Cells where the manual itself breaks the "larger b never opens wider" rule,
 * checked against the printed table: they are not transcription errors.
 */
const KNOWN_COLUMN_ANOMALIES: Record<string, readonly string[]> = {
  // "a/b" of the cell that opens wider than the one above it.
  "bft-phobos-ac-a25": ["170/120"],
  "bft-phobos-ac-a50": ["100/150", "110/150", "120/140", "190/200"],
  // Graph 2 draws the 95-100° zone above part of the 90-95° one.
  "nice-toona-7": ["260/210", "270/200", "280/200"],
};

describe.each(TABLE_MODELS)("$name table data", (model: ActuatorModel) => {
  it("has one row per b value and one column per a value", () => {
    expect(model.alpha).toHaveLength(model.bValues.length);
    for (const row of model.alpha)
      expect(row).toHaveLength(model.aValues.length);
  });

  it("has strictly increasing grid headers", () => {
    for (const values of [model.aValues, model.bValues]) {
      values.slice(1).forEach((v, i) => expect(v).toBeGreaterThan(values[i]!));
    }
  });

  it("has every special-bracket cell inside the table", () => {
    for (const { a, b } of model.bracketOnlyCells?.cells ?? [])
      expect(cellAlpha(model, a, b), `a=${a} b=${b}`).not.toBeNull();
  });

  it("has no empty first or last row and column", () => {
    const rows = model.alpha;
    expect(rows[0]!.some((v) => v != null)).toBe(true);
    expect(rows[rows.length - 1]!.some((v) => v != null)).toBe(true);
    expect(rows.some((r) => r[0] != null)).toBe(true);
    expect(rows.some((r) => r[r.length - 1] != null)).toBe(true);
  });

  // Transcription sanity check: for a fixed a, a larger b never opens wider.
  it("has non-increasing alpha down each column", () => {
    const allowed = KNOWN_COLUMN_ANOMALIES[model.id] ?? [];
    const found: string[] = [];
    model.aValues.forEach((a, col) => {
      let prev: number | null = null;
      model.bValues.forEach((b, row) => {
        const v = model.alpha[row]![col];
        if (v == null) return;
        if (prev !== null && v > prev) found.push(`${a}/${b}`);
        prev = v;
      });
    });
    expect(found).toEqual(allowed);
  });

  it("has each row's filled cells contiguous", () => {
    for (const row of model.alpha) {
      const filled = row.map((v) => v != null);
      const first = filled.indexOf(true);
      const last = filled.lastIndexOf(true);
      expect(filled.slice(first, last + 1).every(Boolean)).toBe(true);
    }
  });

  it("has every optimal cell inside the table", () => {
    for (const { a, b } of model.optimal)
      expect(cellAlpha(model, a, b), `a=${a} b=${b}`).not.toBeNull();
  });

  it("has a plausible stroke and fixing distance", () => {
    expect(model.maxStroke).toBeGreaterThan(0);
    expect(model.fixingDistanceC).toBeGreaterThan(model.maxStroke);
  });
});

describe("catalog", () => {
  it("has unique model ids", () => {
    const ids = ALL_MODELS.map((m) => m.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("files every model under its own brand", () => {
    for (const brand of BRANDS)
      for (const m of brand.models) expect(m.brand).toBe(brand.name);
  });

  it("finds models by id and by legacy id", () => {
    expect(findModel("bft-phobos-bt-a40")?.name).toBe("Phobos BT A40");
    expect(findModel("A25")?.name).toBe("Phobos BT A25");
    expect(findModel("nope")).toBeUndefined();
  });

  it("gives every model its own manual's mounting notes", () => {
    for (const m of ALL_MODELS)
      for (const note of m.notes) expect(note.trim(), m.id).not.toBe("");
    const notes = (id: string) => findModel(id)?.notes.join(" ") ?? "";
    expect(notes("bft-phobos-bt-a25")).toMatch(/asole/);
    expect(notes("bft-oro")).toMatch(/circa 5 mm/);
    expect(notes("bft-p7-p45")).toMatch(/circa 10 mm/);
    expect(notes("came-ati-3000")).not.toMatch(/asole/);
    expect(notes("nice-toona-7")).not.toMatch(/150 mm/);
    // Picture-only quick guides: no notes borrowed from other manuals.
    expect(findModel("bft-phobos-bt-b25")?.notes).toEqual([]);
  });

  it("has a default model in the catalog", () => {
    expect(ALL_MODELS).toContain(DEFAULT_MODEL);
  });
});
