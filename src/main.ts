import "./style.css";
import { BRANDS, DEFAULT_MODEL, findModel } from "./data/catalog";
import {
  isRangeModel,
  isRecommended,
  isTableModel,
  type ActuatorModel,
  type Model,
  type RearBracket,
  type RangeModel,
  type RecommendedModel,
  type WeightClass,
} from "./data/types";
import { checkRecommended, recommendedFor } from "./core/recommended";
import { checkRange, rangeOptions } from "./core/ranges";
import { verify, type LeafInfo } from "./core/lookup";
import { suggest, type Suggestion } from "./core/suggest";
import { drawingSvg } from "./ui/drawing";
import {
  rangeWarningText,
  recommendedWarningText,
  warningText,
} from "./ui/messages";

type Mode = "design" | "check";

interface State {
  /** Model id from the catalog. */
  model: string;
  mode: Mode;
  a: string;
  b: string;
  x: string;
  minAlpha: string;
  thickness: string;
  weight: string;
  /** Selected suggestion, as "a/b". */
  picked: string | null;
  showAll: boolean;
}

const STORAGE_KEY = "quote-phobos-bt";
const SHOWN = 6;

const defaults: State = {
  model: DEFAULT_MODEL.id,
  mode: "design",
  a: "150",
  b: "140",
  x: "60",
  minAlpha: "90",
  thickness: "",
  weight: "",
  picked: null,
  showAll: false,
};

function load(): State {
  try {
    const saved = JSON.parse(
      localStorage.getItem(STORAGE_KEY) ?? "{}",
    ) as Partial<State>;
    const merged = { ...defaults, ...saved, picked: null, showAll: false };
    merged.model = findModel(merged.model)?.id ?? defaults.model;
    if (merged.mode !== "design" && merged.mode !== "check")
      merged.mode = defaults.mode;
    return merged;
  } catch {
    return { ...defaults };
  }
}

const state = load();

const $ = <T extends Element>(sel: string) => document.querySelector<T>(sel)!;
const form = $<HTMLFormElement>("#inputs");
const results = $<HTMLDivElement>("#results");
const drawing = $<HTMLDivElement>("#drawing");
const brandSelect = $<HTMLSelectElement>("select[name=brand]");
const modelSelect = $<HTMLSelectElement>("select[name=model]");

const num = (v: string): number | null => {
  if (v.trim() === "") return null;
  const n = Number(v);
  return Number.isFinite(n) && n >= 0 ? n : null;
};

function leafInfo(): LeafInfo | undefined {
  const t = num(state.thickness);
  const w =
    state.weight === "125" || state.weight === "250"
      ? (Number(state.weight) as WeightClass)
      : null;
  return t !== null && w !== null ? { s: t / 2, weight: w } : undefined;
}

const halfThickness = (model: Model) =>
  (num(state.thickness) ??
    (isTableModel(model) ? model.referenceLeafThickness : undefined) ??
    40) / 2;

type Selection = { a: number; b: number; alpha: number | null } | null;

function quoteList(
  model: Model,
  a: number,
  b: number,
  x: number,
  alpha: number | null,
  rearBracket: RearBracket | null,
  extraRows = "",
  aText = `${a} mm`,
): string {
  const bracketRow = rearBracket
    ? `<div><dt>Staffa posteriore <small>Z ${rearBracket.zMin}–${rearBracket.zMax} mm</small></dt><dd>${rearBracket.optional ? "opzionale" : "in dotazione"}</dd></div>`
    : "";
  return `<dl class="quotes">
    <div><dt>a</dt><dd>${aText}</dd></div>
    <div><dt>b</dt><dd>${b} mm</dd></div>
    <div><dt>Z <small>staffa posteriore oltre il filo pilastro</small></dt><dd>${b - x} mm</dd></div>${bracketRow}${extraRows}
    <div><dt>C <small>interasse perno posteriore → staffa anteriore</small></dt><dd>${model.fixingDistanceC} mm</dd></div>
    <div><dt>Staffa anteriore <small>dal cardine, indicativo (C − a)</small></dt><dd>${model.fixingDistanceC - a} mm</dd></div>
    <div><dt>Apertura massima</dt><dd>${alpha === null ? "—" : `${alpha}°`}</dd></div>
  </dl>`;
}

function orderHint(model: ActuatorModel): string {
  const order = [
    model.optimal.length ? "le ottimali del manuale" : "",
    model.rearBrackets ? "quelle con la staffa posteriore in dotazione" : "",
    model.bracketOnlyCells
      ? `quelle che non richiedono la ${model.bracketOnlyCells.bracket}`
      : "",
    "quelle con a e b più vicini (velocità e spinta più costanti)",
  ].filter(Boolean);
  return `In ordine: ${order.join(", poi ")}.`;
}

function renderDesign(
  model: ActuatorModel,
): { a: number; b: number; alpha: number | null } | null {
  const x = num(state.x);
  const minAlpha = num(state.minAlpha);
  if (x === null || minAlpha === null) {
    results.innerHTML = `<p class="hint">Inserisci x e l'apertura minima per vedere le combinazioni di a e b.</p>`;
    return null;
  }
  if (model.xMax !== undefined && x > model.xMax) {
    results.innerHTML = `<div class="status bad"><p>Il ${model.name} ammette x fino a ${model.xMax} mm, qui x = ${x} mm.</p>
      <p>Avvicina l'anta al filo pilastro, ricava una nicchia nel pilastro o scegli un altro modello.</p></div>`;
    return null;
  }
  const leaf = leafInfo();
  const list = suggest({ model, x, minAlpha, leaf });
  if (list.length === 0) {
    results.innerHTML = `<div class="status bad"><p>Nessuna combinazione del ${model.name} raggiunge ${minAlpha}° con x = ${x} mm.</p>
      <p>Prova un'apertura minore, un modello più grande, una nicchia nel pilastro o l'anta più vicina al filo pilastro.</p></div>`;
    return null;
  }
  const key = (s: Suggestion) => `${s.a}/${s.b}`;
  const picked = list.find((s) => key(s) === state.picked) ?? list[0]!;
  const shown = state.showAll ? list : list.slice(0, SHOWN);
  if (!shown.includes(picked)) shown.push(picked);

  const rows = shown
    .map((s) => {
      const tags = [
        s.optimal ? `<span class="tag good">ottimale</span>` : "",
        s.inThicknessRange === false
          ? `<span class="tag warn">fuori tab. 1</span>`
          : "",
        s.rearBracket?.optional
          ? `<span class="tag warn">staffa opzionale</span>`
          : "",
        s.specialBracket
          ? `<span class="tag warn">${model.bracketOnlyCells?.bracket}</span>`
          : "",
      ].join("");
      return `<li><button type="button" data-pick="${key(s)}" aria-pressed="${s === picked}">
        <span class="ab">a ${s.a}<span class="sep"></span>b ${s.b}</span>
        <span class="meta">Z ${s.z} mm, fino a ${s.alpha}°</span>${tags}</button></li>`;
    })
    .join("");
  const more =
    list.length > SHOWN
      ? `<button type="button" class="link" data-toggle-all>${state.showAll ? "Mostra solo le migliori" : `Mostra tutte (${list.length})`}</button>`
      : "";
  const check = verify({ model, a: picked.a, b: picked.b, x, leaf });
  const pickedNotes = check.warnings
    .map(
      (w) => `<p class="status warn">${warningText(w.code, model, check)}</p>`,
    )
    .join("");

  results.innerHTML = `<h2>Combinazioni possibili</h2>
    <p class="hint">${orderHint(model)}</p>
    <ol class="picks">${rows}</ol>${more}
    <h2>Quote da riportare</h2>${pickedNotes}${quoteList(model, picked.a, picked.b, x, picked.alpha, picked.rearBracket)}`;
  return picked;
}

function renderRecommendedDesign(model: RecommendedModel): Selection {
  const x = num(state.x);
  const minAlpha = num(state.minAlpha);
  if (x === null || minAlpha === null) {
    results.innerHTML = `<p class="hint">Inserisci x e l'apertura minima per vedere le configurazioni del manuale.</p>`;
    return null;
  }
  const list = recommendedFor(model, x, minAlpha);
  if (list.length === 0) {
    const maxAlpha = Math.max(...model.configs.map((c) => c.alpha));
    const reason =
      x > model.xMax
        ? `Il ${model.name} ammette x fino a ${model.xMax} mm, qui x = ${x} mm. Ricava una nicchia nel pilastro o scegli un altro modello.`
        : minAlpha > maxAlpha
          ? `Il manuale prevede aperture fino a ${maxAlpha}° per il ${model.name}.`
          : `Nessuna configurazione del manuale raggiunge ${minAlpha}° con x = ${x} mm: prova un'apertura minore o una nicchia nel pilastro.`;
    results.innerHTML = `<div class="status bad"><p>${reason}</p></div>`;
    return null;
  }
  const key = (c: { a: number; b: number }) => `${c.a}/${c.b}`;
  const picked = list.find((c) => key(c) === state.picked) ?? list[0]!;
  const rows = list
    .map(
      (
        c,
      ) => `<li><button type="button" data-pick="${key(c)}" aria-pressed="${c === picked}">
        <span class="ab">a ${c.a}<span class="sep"></span>b ${c.b}</span>
        <span class="meta">${c.alpha}°, ${c.stroke === undefined ? "" : `corsa ${c.stroke} mm, `}x fino a ${c.xMax} mm</span></button></li>`,
    )
    .join("");
  const strokeRow =
    picked.stroke === undefined
      ? ""
      : `<div><dt>Corsa utile <small>da regolare con fine corsa o battute</small></dt><dd>${picked.stroke} mm</dd></div>`;
  results.innerHTML = `<h2>Configurazioni del manuale</h2>
    <p class="hint">Il manuale ${model.brand} dà solo queste quote consigliate, non una tabella di angoli. In ordine: angolo più piccolo che basta, poi a e b più vicini.</p>
    <ol class="picks">${rows}</ol>
    <h2>Quote da riportare</h2>${quoteList(model, picked.a, picked.b, x, picked.alpha, null, strokeRow)}`;
  return picked;
}

function renderRecommendedCheck(model: RecommendedModel): Selection {
  const a = num(state.a);
  const b = num(state.b);
  const x = num(state.x);
  if (a === null || b === null || x === null) {
    results.innerHTML = `<p class="hint">Inserisci a, b e x misurati sul posto.</p>`;
    return null;
  }
  const r = checkRecommended(model, a, b, x);
  const headline = r.matched
    ? `Configurazione del manuale per ${r.matched.alpha}°`
    : r.opening === "short"
      ? "Corsa insufficiente per aprire a 90°"
      : r.opening === "90"
        ? "Apertura di 90° con tutta la corsa utile"
        : r.opening === "over90"
          ? "Apertura di 90° raggiungibile, anche oltre"
          : r.warnings.length
            ? "Quote fuori dai limiti del manuale"
            : "Quote nei limiti del manuale, angolo non indicato";
  const explain = model.strokeRule
    ? `<p class="hint">Regola del manuale: a + b = corsa utile dà 90°, a + b minore della corsa dà più di 90°. Qui a + b = ${r.strokeFor90} mm, corsa utile massima ${model.maxStroke} mm. Il manuale non dà l'angolo esatto per quote diverse da quelle consigliate: limita l'apertura con le battute d'arresto.</p>`
    : `<p class="hint">${model.angleHint ?? "Il manuale non dà l'angolo per quote diverse da quelle consigliate."}</p>`;
  const status =
    r.opening === "short"
      ? "bad"
      : r.warnings.length || (r.opening === "unknown" && !r.matched)
        ? "warn"
        : "good";
  const warns = r.warnings
    .map((w) => `<li>${recommendedWarningText(w, model, r)}</li>`)
    .join("");
  const strokeRow = model.strokeRule
    ? `<div><dt>Corsa utile per 90° <small>a + b</small></dt><dd>${r.strokeFor90} mm</dd></div>`
    : "";
  // Angle for the drawing only: the manual gives none off its own rows.
  const alpha =
    r.matched?.alpha ??
    (r.opening === "90" || r.opening === "over90" ? 90 : null);
  results.innerHTML = `<div class="status ${status}">
      <p class="headline">${headline}</p>${warns ? `<ul>${warns}</ul>` : ""}</div>
    ${explain}<h2>Quote</h2>${quoteList(model, a, b, x, r.matched?.alpha ?? null, null, strokeRow)}`;
  return { a, b, alpha };
}

const holeRow = (hole: number, z: number) =>
  `<div><dt>Foro staffa posteriore <small>${hole === 1 ? "il più vicino al pilastro" : hole === 3 ? "il più lontano dal pilastro" : "centrale"}</small></dt><dd>${hole} (Z ${z} mm)</dd></div>`;

function renderRangeDesign(model: RangeModel): Selection {
  const x = num(state.x);
  const minAlpha = num(state.minAlpha);
  if (x === null || minAlpha === null) {
    results.innerHTML = `<p class="hint">Inserisci x e l'apertura minima per vedere le combinazioni.</p>`;
    return null;
  }
  const list = rangeOptions(model, x, minAlpha);
  if (list.length === 0) {
    const [xMin] = model.xRanges[0]!;
    const reason =
      x < xMin || x > model.xMax
        ? `La tabella del ${model.name} copre x da ${xMin} a ${model.xMax} mm, qui x = ${x} mm.`
        : `Con x = ${x} mm nessuna combinazione del ${model.name} raggiunge ${minAlpha}°: prova un'apertura minore o una nicchia nel pilastro.`;
    results.innerHTML = `<div class="status bad"><p>${reason}</p></div>`;
    return null;
  }
  const key = (o: { aMin: number }) => `${o.aMin}`;
  const picked = list.find((o) => key(o) === state.picked) ?? list[0]!;
  const rows = list
    .map(
      (
        o,
      ) => `<li><button type="button" data-pick="${key(o)}" aria-pressed="${o === picked}">
        <span class="ab">a ${o.aMin}–${o.aMax}<span class="sep"></span>b ${o.b}</span>
        <span class="meta">foro ${o.hole}, fino a ${o.alpha}°</span></button></li>`,
    )
    .join("");
  const a = Math.round((picked.aMin + picked.aMax) / 2);
  results.innerHTML = `<h2>Combinazioni possibili</h2>
    <p class="hint">Il manuale dà l'angolo per fasce di a e di x e il foro della staffa posteriore; b = x + Z del foro. In ordine: angolo più piccolo che basta.</p>
    <ol class="picks">${rows}</ol>
    <h2>Quote da riportare</h2>${quoteList(model, a, picked.b, x, picked.alpha, null, holeRow(picked.hole, picked.z), `${picked.aMin}–${picked.aMax} mm`)}`;
  return { a, b: picked.b, alpha: picked.alpha };
}

function renderRangeCheck(model: RangeModel): Selection {
  const a = num(state.a);
  const b = num(state.b);
  const x = num(state.x);
  if (a === null || b === null || x === null) {
    results.innerHTML = `<p class="hint">Inserisci a, b e x misurati sul posto.</p>`;
    return null;
  }
  const r = checkRange(model, a, b, x);
  const headline =
    r.alpha === null
      ? "Quote non coperte dalla tabella"
      : `Apertura massima ${r.alpha}° con il foro ${r.hole}`;
  const status = r.alpha === null ? "bad" : r.warnings.length ? "warn" : "good";
  const warns = r.warnings
    .map((w) => `<li>${rangeWarningText(w, model, r)}</li>`)
    .join("");
  const hole = r.hole !== null ? holeRow(r.hole, model.holeZ[r.hole]!) : "";
  results.innerHTML = `<div class="status ${status}">
      <p class="headline">${headline}</p>${warns ? `<ul>${warns}</ul>` : ""}</div>
    <h2>Quote</h2>${quoteList(model, a, b, x, r.alpha, null, hole)}`;
  return { a, b, alpha: r.alpha };
}

function renderCheck(model: ActuatorModel): Selection {
  const a = num(state.a);
  const b = num(state.b);
  const x = num(state.x);
  if (a === null || b === null || x === null) {
    results.innerHTML = `<p class="hint">Inserisci a, b e x misurati sul posto.</p>`;
    return null;
  }
  const r = verify({ model, a, b, x, leaf: leafInfo() });
  const ok = r.alpha !== null && r.warnings.length === 0;
  const headline =
    r.alpha === null
      ? "Quote non valide per questo modello"
      : `Apertura massima ${r.alpha}°${r.optimal ? ", combinazione ottimale" : ""}`;
  const offGrid =
    r.alpha !== null && !r.onGrid
      ? `<p class="hint">Valori fuori griglia: uso l'angolo più basso tra le celle vicine (${r.cells.map((c) => `a ${c.a}/b ${c.b}`).join(", ")}).</p>`
      : "";
  const warns = r.warnings
    .map((w) => `<li>${warningText(w.code, model, r)}</li>`)
    .join("");
  results.innerHTML = `<div class="status ${ok ? "good" : r.alpha === null ? "bad" : "warn"}">
      <p class="headline">${headline}</p>${warns ? `<ul>${warns}</ul>` : ""}</div>
    ${offGrid}<h2>Quote</h2>${quoteList(model, a, b, x, r.alpha, r.rearBracket)}`;
  return { a, b, alpha: r.alpha };
}

function render(): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  document.body.dataset.mode = state.mode;
  const model = findModel(state.model) ?? DEFAULT_MODEL;
  renderModelInfo(model);
  const sel = isRecommended(model)
    ? state.mode === "design"
      ? renderRecommendedDesign(model)
      : renderRecommendedCheck(model)
    : isRangeModel(model)
      ? state.mode === "design"
        ? renderRangeDesign(model)
        : renderRangeCheck(model)
      : state.mode === "design"
        ? renderDesign(model)
        : renderCheck(model);
  const x = num(state.x);
  drawing.innerHTML =
    sel && x !== null
      ? drawingSvg({
          a: sel.a,
          b: sel.b,
          x,
          c: model.fixingDistanceC,
          s: halfThickness(model),
          alpha: sel.alpha,
          widthPx: drawing.clientWidth,
        })
      : `<p class="empty">Lo schema appare quando le quote sono complete.</p>`;
}

const option = (value: string, label: string, selected: boolean) => {
  const o = document.createElement("option");
  o.value = value;
  o.textContent = label;
  o.selected = selected;
  return o;
};

/** Brand list, and the selected brand's models grouped by family. */
function fillModelSelects(model: Model): void {
  brandSelect.replaceChildren(
    ...BRANDS.map((b) => option(b.name, b.name, b.name === model.brand)),
  );
  const brand = BRANDS.find((b) => b.name === model.brand);
  const families = new Map<string, Model[]>();
  for (const m of brand?.models ?? [])
    families.set(m.family, [...(families.get(m.family) ?? []), m]);
  modelSelect.replaceChildren(
    ...[...families].map(([family, models]) => {
      const group = document.createElement("optgroup");
      group.label = family;
      group.append(
        ...models.map((m) => option(m.id, m.name, m.id === model.id)),
      );
      return group;
    }),
  );
}

/** Model facts under the selectors and model-specific footer notes. */
function renderModelInfo(model: Model): void {
  const facts = [
    model.maxStroke === undefined ? "" : `corsa ${model.maxStroke} mm`,
    `interasse C ${model.fixingDistanceC} mm`,
    model.xMax ? `x massimo ${model.xMax} mm` : "",
  ].filter(Boolean);
  const labels = isTableModel(model)
    ? model.angleNote
      ? ` ${model.angleNote}`
      : ""
    : ` ${model.manualLabels}.`;
  $("#model-facts").textContent =
    `${model.name}: ${facts.join(", ")}.${labels}`;
  $("#source").textContent = `${model.brand} ${model.name}, ${model.source}`;
  const refThickness = isTableModel(model)
    ? model.referenceLeafThickness
    : undefined;
  const collision = refThickness
    ? `La tabella è calcolata per ante spesse ${refThickness} mm: verifica sempre che non ci siano collisioni tra cancello e attuatore.`
    : "Verifica sempre che non ci siano collisioni tra cancello e attuatore.";
  const notes = $<HTMLUListElement>("#manual-notes");
  notes.replaceChildren(
    ...[...model.notes, collision].map((text) => {
      const li = document.createElement("li");
      li.textContent = text;
      return li;
    }),
  );
  document.body.dataset.thicknessTable =
    isTableModel(model) && model.thicknessTable ? "yes" : "no";
}

function syncForm(): void {
  for (const name of [
    "a",
    "b",
    "x",
    "minAlpha",
    "thickness",
    "weight",
  ] as const) {
    const el = form.elements.namedItem(name) as
      HTMLInputElement | HTMLSelectElement;
    el.value = state[name];
  }
  const el = document.querySelector<HTMLInputElement>(
    `input[name=mode][value=${state.mode}]`,
  );
  if (el) el.checked = true;
  fillModelSelects(findModel(state.model) ?? DEFAULT_MODEL);
}

document.addEventListener("input", (e) => {
  const el = e.target as HTMLInputElement;
  if (el.name === "brand") {
    const brand = BRANDS.find((b) => b.name === el.value);
    if (!brand?.models[0]) return;
    state.model = brand.models[0].id;
    fillModelSelects(brand.models[0]);
  } else if (el.name === "model") state.model = el.value;
  else if (el.name === "mode") state.mode = el.value as Mode;
  else if (el.name in state)
    (state as unknown as Record<string, string>)[el.name] = el.value;
  else return;
  if (el.name !== "mode") state.picked = null;
  render();
});

results.addEventListener("click", (e) => {
  const btn = (e.target as Element).closest("button");
  if (!btn) return;
  if (btn.dataset.pick) state.picked = btn.dataset.pick;
  if ("toggleAll" in btn.dataset) state.showAll = !state.showAll;
  render();
});

form.addEventListener("submit", (e) => e.preventDefault());

syncForm();
render();

// Label sizes depend on the drawing's width: redraw when it changes.
let lastWidth = drawing.clientWidth;
new ResizeObserver(() => {
  if (drawing.clientWidth === lastWidth) return;
  lastWidth = drawing.clientWidth;
  render();
}).observe(drawing);
