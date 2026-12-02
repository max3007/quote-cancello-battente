import { plan, rotate, type Point } from "./geometry";

export interface DrawingInput {
  a: number;
  b: number;
  x: number;
  c: number;
  /** Half leaf thickness S, in mm. */
  s: number;
  alpha: number | null;
  /** Rendered width in CSS px, so labels keep a readable size on any screen. */
  widthPx: number;
}

const f = (n: number) => n.toFixed(1);

/** Plan-view technical drawing with dimension lines, as an SVG string. */
export function drawingSvg({
  a,
  b,
  x,
  c,
  s,
  alpha,
  widthPx,
}: DrawingInput): string {
  const leafLength = Math.max(c - a + 220, 700);
  const p = plan({ a, b, c, alpha, leafLength });

  const pillar = { x0: -a - 170, x1: -18, y0: -190, y1: x };
  const dimX = pillar.x0 - 70;
  const dimB = 70;
  const dimA = b + 120;
  const dimC = b + 220;
  const dimF = -s - 90;

  const pts: Point[] = [
    { x: dimX - 60, y: pillar.y0 },
    { x: leafLength + 20, y: dimC + 40 },
    { x: 0, y: dimF - 40 },
  ];
  if (p.leafEndOpen)
    pts.push(p.leafEndOpen, rotate({ x: leafLength, y: s }, alpha!));
  const minX = Math.min(...pts.map((q) => q.x)) - 30;
  const maxX = Math.max(...pts.map((q) => q.x)) + 30;
  const minY = Math.min(...pts.map((q) => q.y)) - 30;
  const maxY = Math.max(...pts.map((q) => q.y)) + 30;
  const w = maxX - minX;
  const u = w / Math.max(widthPx, 1); // one CSS px in drawing units

  const chip = (cx: number, cy: number, text: string) => {
    const fs = 13 * u;
    const tw = text.length * fs * 0.64 + 10 * u;
    const th = fs * 1.5;
    return `<g class="chip"><rect x="${f(cx - tw / 2)}" y="${f(cy - th / 2)}" width="${f(tw)}" height="${f(th)}" rx="${f(3 * u)}"/><text x="${f(cx)}" y="${f(cy)}" font-size="${f(fs)}">${text}</text></g>`;
  };

  const arrowDim = (
    x1: number,
    y1: number,
    x2: number,
    y2: number,
    label: string,
  ) =>
    `<line class="dim" x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" marker-start="url(#tick)" marker-end="url(#tick)"/>` +
    chip((x1 + x2) / 2, (y1 + y2) / 2, label);

  const ext = (x1: number, y1: number, x2: number, y2: number) =>
    `<line class="ext" x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}"/>`;

  const actuator = (from: Point, to: Point, cls: string) =>
    `<line class="${cls}" x1="${f(from.x)}" y1="${f(from.y)}" x2="${f(to.x)}" y2="${f(to.y)}" stroke-width="${f(Math.min(70, 26 * u))}"/>`;

  let ghost = "";
  if (alpha !== null && p.frontOpen) {
    const r = Math.min(leafLength * 0.72, 650);
    const end = rotate({ x: r, y: 0 }, alpha);
    const mid = rotate({ x: r + 34 * u, y: 0 }, alpha / 2);
    ghost =
      `<g transform="rotate(${f(alpha)})"><rect class="leaf ghost" x="12" y="${f(-s)}" width="${f(leafLength - 12)}" height="${f(2 * s)}"/></g>` +
      actuator(p.rear, p.frontOpen, "act ghost") +
      `<path class="arc" d="M ${f(r)} 0 A ${f(r)} ${f(r)} 0 ${alpha > 180 ? 1 : 0} 1 ${f(end.x)} ${f(end.y)}"/>` +
      chip(mid.x, mid.y, `α ${alpha}°`);
  }

  return `<svg viewBox="${f(minX)} ${f(minY)} ${f(w)} ${f(maxY - minY)}" role="img" aria-label="Schema in pianta del cancello con le quote di installazione" style="--u:${f(u)}">
<defs>
  <pattern id="hatch" width="${f(14 * u)}" height="${f(14 * u)}" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="${f(14 * u)}" class="hatch"/></pattern>
  <marker id="tick" viewBox="-5 -5 10 10" markerWidth="9" markerHeight="9" orient="auto-start-reverse"><path d="M -4 4 L 4 -4" class="tick"/></marker>
</defs>
<rect class="pillar" x="${f(pillar.x0)}" y="${f(pillar.y0)}" width="${f(pillar.x1 - pillar.x0)}" height="${f(pillar.y1 - pillar.y0)}"/>
<line class="axis" x1="${f(dimX)}" y1="0" x2="${f(leafLength)}" y2="0"/>
${ghost}
<rect class="leaf" x="12" y="${f(-s)}" width="${f(leafLength - 12)}" height="${f(2 * s)}"/>
<circle class="hinge" cx="0" cy="0" r="${f(Math.max(12, 5 * u))}"/>
<line class="bracket" x1="${f(-a)}" y1="${f(x)}" x2="${f(-a)}" y2="${f(b)}"/>
<line class="bracket" x1="${f(p.frontClosed.x)}" y1="${f(s)}" x2="${f(p.frontClosed.x)}" y2="${f(b)}"/>
${actuator(p.rear, p.frontClosed, "act")}
<circle class="pivot" cx="${f(-a)}" cy="${f(b)}" r="${f(4 * u)}"/>
<circle class="pivot" cx="${f(p.frontClosed.x)}" cy="${f(b)}" r="${f(4 * u)}"/>
${ext(-a, b, -a, dimC + 15)}${ext(0, 0, 0, dimA + 15)}${ext(p.frontClosed.x, b, p.frontClosed.x, dimC + 15)}${ext(p.frontClosed.x, -s, p.frontClosed.x, dimF - 15)}${ext(0, -s, 0, dimF - 15)}
${ext(-a, b, dimX - 15, b)}${ext(pillar.x0, x, dimX - 15, x)}${ext(0, b, dimB + 15, b)}
${arrowDim(dimX, 0, dimX, x, `x ${x}`)}
${arrowDim(dimX, x, dimX, b, `Z ${b - x}`)}
${arrowDim(dimB, 0, dimB, b, `b ${b}`)}
${arrowDim(-a, dimA, 0, dimA, `a ${a}`)}
${arrowDim(-a, dimC, p.frontClosed.x, dimC, `C ${c}`)}
${arrowDim(0, dimF, p.frontClosed.x, dimF, `${p.frontFromHinge} dal cardine`)}
<text class="note" x="${f(pillar.x0 + 12 * u)}" y="${f(pillar.y0 + 20 * u)}" font-size="${f(12 * u)}">pilastro</text>
</svg>`;
}
