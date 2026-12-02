import "./style.css";
import { BRANDS, DEFAULT_MODEL, findModel } from "./data/catalog";
import type { ActuatorModel, RearBracket, WeightClass } from "./data/types";
import { verify, type LeafInfo } from "./core/lookup";
import { suggest, type Suggestion } from "./core/suggest";
import { drawingSvg } from "./ui/drawing";
import { warningText } from "./ui/messages";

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

const halfThickness = (model: ActuatorModel) =>
  (num(state.thickness) ?? model.referenceLeafThickness ?? 40) / 2;

function quoteList(
  model: ActuatorModel,
  a: number,
  b: number,
  x: number,
  alpha: number | null,
  rearBracket: RearBracket | null,
): string {
  const bracketRow = rearBracket
    ? `<div><dt>Staffa posteriore <small>Z ${rearBracket.zMin}–${rearBracket.zMax} mm</small></dt><dd>${rearBracket.optional ? "opzionale" : "in dotazione"}</dd></div>`
    : "";
  return `<dl class="quotes">
    <div><dt>a</dt><dd>${a} mm</dd></div>
    <div><dt>b</dt><dd>${b} mm</dd></div>
    <div><dt>Z <small>staffa posteriore oltre il filo pilastro</small></dt><dd>${b - x} mm</dd></div>${bracketRow}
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

function renderCheck(
  model: ActuatorModel,
): { a: number; b: number; alpha: number | null } | null {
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
  const sel =
    state.mode === "design" ? renderDesign(model) : renderCheck(model);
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
function fillModelSelects(model: ActuatorModel): void {
  brandSelect.replaceChildren(
    ...BRANDS.map((b) => option(b.name, b.name, b.name === model.brand)),
  );
  const brand = BRANDS.find((b) => b.name === model.brand);
  const families = new Map<string, ActuatorModel[]>();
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
function renderModelInfo(model: ActuatorModel): void {
  const facts = [
    `corsa ${model.maxStroke} mm`,
    `interasse C ${model.fixingDistanceC} mm`,
    model.xMax ? `x massimo ${model.xMax} mm` : "",
  ].filter(Boolean);
  $("#model-facts").textContent = `${model.name}: ${facts.join(", ")}.`;
  $("#source").textContent = `${model.brand} ${model.name}, ${model.source}`;
  $("#note-thickness").textContent = model.referenceLeafThickness
    ? `La tabella è calcolata per ante spesse ${model.referenceLeafThickness} mm: verifica sempre che non ci siano collisioni tra cancello e attuatore.`
    : "Verifica sempre che non ci siano collisioni tra cancello e attuatore.";
  document.body.dataset.thicknessTable = model.thicknessTable ? "yes" : "no";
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
