---
name: update-content
description: Add, change or remove entries in the user's portfolio content (docs/content.js), such as a new job, a trophy, a recommendation, the vehicle or the colour. Use when the user types /update-content or asks to update their portfolio content.
---

# Update portfolio content

The user's request follows the command, for example `/update-content add my new job at Acme`.

1. If `docs/content.js` does not exist, suggest `/create-portfolio` and stop.
2. Read `docs/content.js` and `guides/content-format.md`.
3. Work out exactly what changes. If a needed fact is missing (role, organisation, period), ask the
   user now, because the helper cannot ask. Never invent facts or recommendations. Only add quotes
   the user says the person agreed to share. Keep phone numbers, home addresses and secrets out.
4. Delegate the edit to the `content-helper` agent with the full, exact change. For a vehicle
   change, give it one of `walk`, `bicycle` or `tuktuk`. A new vehicle of any other kind is a
   custom vehicle: draw `docs/assets/vehicle.svg` yourself first, following step 4b of the
   `create-portfolio` skill, then have the helper set `vehicle: "custom"`, `vehicleImage` and
   `vehicleVerb`. For a colour, give a CSS colour such as
   `rgba(250,176,5,.75)`. If the helper is unavailable, make the edit yourself.
5. Check the result: run `node scripts/check-content.mjs` and read the changed part of the file.
6. Tell the user what changed and to reload `docs/index.html`.

The change needs engine work instead if it asks for a new field, a new building kind, a new
vehicle or a layout change. That is main-agent work: follow the engine rules in `CLAUDE.md`, edit
`template/index.html`, then run `node scripts/create-portfolio.mjs --engine-only`.
