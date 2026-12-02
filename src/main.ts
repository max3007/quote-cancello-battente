import "./style.css";
import {
  MODELS,
  type ActuatorModel,
  type ModelId,
  type WeightClass,
} from "./data/phobos-bt";
import { verify, type LeafInfo } from "./core/lookup";
import { suggest, type Suggestion } from "./core/suggest";
import { drawingSvg } from "./ui/drawing";
import { warningText } from "./ui/messages";

type Mode = "design" | "check";

interface State {
  model: ModelId;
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
  model: "A25",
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
    if (!(merged.model in MODELS)) merged.model = defaults.model;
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
  (num(state.thickness) ?? model.referenceLeafThickness) / 2;

function quoteList(
  model: ActuatorModel,
  a: number,
  b: number,
  x: number,
  alpha: number | null,
): string {
  return `<dl class="quotes">
    <div><dt>a</dt><dd>${a} mm</dd></div>
    <div><dt>b</dt><dd>${b} mm</dd></div>
    <div><dt>Z <small>staffa posteriore oltre il filo pilastro</small></dt><dd>${b - x} mm</dd></div>
    <div><dt>C <small>interasse perno posteriore → staffa anteriore</small></dt><dd>${model.fixingDistanceC} mm</dd></div>
    <div><dt>Staffa anteriore <small>dal cardine, indicativo (C − a)</small></dt><dd>${model.fixingDistanceC - a} mm</dd></div>
    <div><dt>Apertura massima</dt><dd>${alpha === null ? "—" : `${alpha}°`}</dd></div>
  </dl>`;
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
  const leaf = leafInfo();
  const list = suggest({ model, x, minAlpha, leaf });
  if (list.length === 0) {
    results.innerHTML = `<div class="status bad"><p>Nessuna combinazione del ${model.name} raggiunge ${minAlpha}° con x = ${x} mm.</p>
      <p>Prova un'apertura minore${model.id === "A25" ? ", il modello A40" : ""}, una nicchia nel pilastro (fig. N) o l'anta più vicina al filo pilastro (fig. O).</p></div>`;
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
  const leafNote =
    leaf && picked.inThicknessRange === false
      ? `<p class="status warn">${warningText("B_OUTSIDE_THICKNESS_RANGE", model, verify({ model, a: picked.a, b: picked.b, x, leaf }))}</p>`
      : "";

  results.innerHTML = `<h2>Combinazioni possibili</h2>
    <p class="hint">Le prime sono le ottimali del manuale; poi a e b più vicini tra loro, per velocità e spinta costanti.</p>
    <ol class="picks">${rows}</ol>${more}
    <h2>Quote da riportare</h2>${leafNote}${quoteList(model, picked.a, picked.b, x, picked.alpha)}`;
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
    ${offGrid}<h2>Quote</h2>${quoteList(model, a, b, x, r.alpha)}`;
  return { a, b, alpha: r.alpha };
}

function render(): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  document.body.dataset.mode = state.mode;
  const model = MODELS[state.model];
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
  for (const name of ["model", "mode"] as const) {
    const el = document.querySelector<HTMLInputElement>(
      `input[name=${name}][value=${state[name]}]`,
    );
    if (el) el.checked = true;
  }
}

document.addEventListener("input", (e) => {
  const el = e.target as HTMLInputElement;
  if (el.name === "model") state.model = el.value as ModelId;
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
