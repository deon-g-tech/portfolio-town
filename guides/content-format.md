# content.js format

The file sets `window.PORTFOLIO`. After editing, run `node scripts/check-content.mjs`.

## owner
| Field | Required | Notes |
|---|---|---|
| `name`, `role` | yes | header and link preview |
| `townName`, `tagline` | no | title inside the loop |
| `vehicle` | yes | `walk`, `bicycle`, `tuktuk`, or `custom` for anything else |
| `vehicleColor` | no | any CSS colour; bicycle frame or tuk-tuk body |
| `vehicleImage` | with `custom` | `assets/vehicle.svg` (or `.png`, `.webp`) in `docs/assets/`; see below |
| `vehicleVerb` | no | `custom` only: one word for the buttons, like `Ride`, `Fly`, `Paddle` |
| `resume` | no | `assets/resume.pdf` (file in `docs/assets/`) or an https link |
| `siteUrl` | no | live https address, used for the link preview |

## places (one building each)
| Field | Required | Notes |
|---|---|---|
| `id` | yes | unique |
| `kind` | yes | `startup`, `bigco`, `education`, `studio`, `construction` |
| `label` | yes | sign under the building |
| `title`, `blurb` | no | panel heading and intro |
| `work[]` | no | `role` (required), `org`, `period`, `summary`. Put technologies in `trophies[]`, not here |
| `items[]` | no | `title` (required), `type` (`Learning` or `Building`), `progress` 0–1, `note` |
| `trophies[]` | no | `name` (required), `icon` (1–3 characters), `note`, `pending` |
| `at` | no | position on the loop, 0–1 (0 is bottom centre, clockwise) |

Delete any place you do not need. Five or six buildings fit well.

## recommendations
| Field | Required | Notes |
|---|---|---|
| `name`, `quote` | yes | each entry adds a person to the road |
| `role`, `relation` | no | shown under the name |
| `link` | no | `https:` or `mailto:` |
| `at` | no | position on the loop, 0–1 |

Only add real quotes from people who agreed to be quoted. Use `[]` if you have none.

## Custom vehicle
Any vehicle other than walking, a bicycle or a tuk-tuk is a picture: set `vehicle: "custom"`,
put the picture in `docs/assets/` and point `vehicleImage` at it. `/create-portfolio` draws one
for you if you describe it. The picture must:
- be a side view **facing right**, with the ground at its bottom edge (wheels, feet or hull touch it);
- have a transparent background and be about 3:2 (wide) to 1:1;
- for SVG: have `width` and `height` on the `<svg>` tag, and no scripts or links to other files.

The engine flips it when travelling left, tilts it on slopes and bounces it slightly while moving.
See `guides/vehicle-example.svg` for the house style.
