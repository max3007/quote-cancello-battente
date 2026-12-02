# Quote cancello a battente – Phobos BT

Web app for installers: computes the mounting dimensions (a, b, x, Z, C) of
BFT Phobos BT A25 / A40 linear actuators on swing gates.

- **Trova a e b**: from x and the required opening angle, lists the valid
  a/b combinations (manual optimal cells first).
- **Verifica quote**: from a, b and x measured on site, gives the maximum
  opening angle and flags problems (Z ≤ 60 mm, values outside the tables,
  b outside table 1).

## Source of the numbers

All numbers come from the BFT manual _PHOBOS BT A25 - PHOBOS BT A40_
(doc D812105 00100_02, fig. B, tables 1–3), transcribed in
`src/data/phobos-bt.ts`. Values between grid cells use the **smallest** angle
of the surrounding cells, never an interpolation, so the angle is never
overstated.

The plan drawing is to scale but illustrative only. The front bracket distance
from the hinge (C − a) assumes front and rear brackets aligned as in fig. H.

## Development

```sh
pnpm install
pnpm dev          # local server
pnpm test         # unit tests
pnpm typecheck
pnpm build        # static site in dist/
```
