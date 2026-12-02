# Quote cancello a battente

Web app for installers: computes the mounting dimensions (a, b, x, Z, C) of
external linear actuators on swing gates, from the manufacturers' installation
tables. Pick brand and model, then:

- **Trova a e b**: from x and the required opening angle, lists the valid
  a/b combinations (manual optimal cells first, then those reachable with the
  supplied rear bracket, then a close to b).
- **Verifica quote**: from a, b and x measured on site, gives the maximum
  opening angle and flags problems (Z too small, x above the model's maximum,
  Z beyond the rear brackets, values outside the tables, b outside table 1).

## Models

| Brand | Family              | Models                                  | Source                 |
| ----- | ------------------- | --------------------------------------- | ---------------------- |
| BFT   | Phobos BT A         | A25, A40                                | D812105 00100_02       |
| BFT   | Phobos BT B         | B25, B40, Veloce B35                    | D814417 0ADA0_02       |
| BFT   | Phobos AC A         | A25, A50                                | D812106 00100_06       |
| BFT   | Phobos AC B         | B25, B50                                | D814419 0ADA0_03       |
| BFT   | Kustos Ultra BT A   | A25, A40                                | D812871 00100_02       |
| BFT   | Kustos Ultra BT B   | B25, B40                                | D814356 0AQ95_00       |
| BFT   | Lux (hydraulic)     | Lux, B, 2B, L, G, GV                    | D811035_10             |
| BFT   | Oro (hydraulic)     | Oro, Oro E                              | D811247_05             |
| BFT   | P (hydraulic)       | P7, P4.5                                | D811223_06             |
| FAAC  | 415 (electromech.)  | 415, 415 L (all versions)               | 415 manual, par. 4.3   |
| FAAC  | S418 (electromech.) | with stops, opening stop only, no stops | S418 manual, par. 3.3  |
| FAAC  | 400 (hydraulic)     | standard, long                          | 400 manual, par. 3.2   |
| FAAC  | S450H (hydraulic)   | S450H                                   | 732699 Rev. C, tab. 1  |
| CAME  | ATI                 | A3000/A3024 (3 m), A5000/A5024 (5 m)    | FA01164M04             |
| CAME  | KRONO               | KR300/302/310/312, KR510/512            | FA01158                |
| CAME  | AXO                 | AX3024 & 230V, AX5024 & AX71230         | FA01165                |
| Nice  | Toona               | 4, TO4006, 5, TO5016, 6-7               | Toona 4-5-6-7, graph 2 |
| Nice  | Wingo               | 4 (WG4024/4000), 5 (WG5024/5000/3524HS) | Wingo manual, graph 2  |

BFT manuals give an a × b → angle table. FAAC manuals give only a few
recommended installations plus the rules a + b = C (useful stroke) for 90°
and a + b < C beyond 90°, so for FAAC the app lists those installations and
checks measured values against the rules without giving an angle. FAAC
letters differ: FAAC A, B, D are b, a, x here. The FAAC S450H manual instead gives the
angle and the rear bracket hole by ranges of a and x; b follows from the
hole (b = x + 50, 75 or 100 mm).

CAME manuals use the same recommended-installation format with this app's
letters (A, B; their "C max" is the largest x, E the fixing distance) but
state no stroke rule, so the check only tests x max and Z min.

Nice manuals draw graph 2: zones of maximum opening ("100° ÷ 110°") on the
A × B plane, with A, B the same as this app's a, b and D the fixing distance.
The zone outlines were read from the PDF's vector drawing, calibrated on the
axis labels, and sampled every 10 mm into an a × b table holding the lower
bound of each zone. Rows below line "t" (not recommended values) and zones
"... ÷ 90°" are left empty; optimal cells lie on the recommended installation
line. Nice Hyppo (scanned manual) and Hopp (curved arm) are not included.

Each model lives in `src/data/<brand>/<family>.ts` with a comment naming the
manual, its figures and any choice made where the manual is ambiguous.
Its `notes` list the mounting advice the manual states in its text (shared
lists in `src/data/notes.ts`); picture-only quick guides get none. To add
a model, transcribe its table there, list it in `src/data/catalog.ts` and add
a few cells read from the manual to the brand's test file.

## Source of the numbers

Values between grid cells use the **smallest** angle of the surrounding cells,
never an interpolation, so the angle is never overstated. The tests check
every table for shape and for the "larger b never opens wider" rule; the few
cells where the printed manual breaks that rule are listed explicitly.

The plan drawing is to scale but illustrative only. The front bracket distance
from the hinge (C − a) assumes front and rear brackets aligned.

## Development

```sh
pnpm install
pnpm dev          # local server
pnpm test         # unit tests
pnpm typecheck
pnpm build        # static site in dist/
```
