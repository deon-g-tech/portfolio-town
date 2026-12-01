---
name: create-portfolio
description: Create the user's walkable portfolio site in docs/ from the shared engine in template/. Use when the user types /create-portfolio or asks to create, set up, start or rebuild their portfolio town.
---

# Create a walkable portfolio

You are the main agent. Build the user's site in `docs/` from `template/` and fill it with their
real details. Follow `CLAUDE.md` (safety, engine rules, verification) throughout.

`template/index.html` is the shared engine. Never write a new one and never edit `docs/index.html`
by hand: the script copies the engine. Personal data goes only in `docs/content.js`.

## 1. Check the project
- Run `node -v`. Node 18 or newer is needed. If it is older or missing, tell the user and stop.
- Confirm `template/index.html`, `template/content.js` and `scripts/create-portfolio.mjs` exist.
  If the engine is missing, tell the user to get a fresh copy of the template repository. Do not
  write a new engine unless they ask for one.
- If `docs/content.js` already exists, read `owner.name` from it. It may be the template author's
  site (the user cloned someone else's portfolio) or the user's own earlier one. Ask which:
  - **Start fresh**: rebuild with `--force` (the script backs up the old `content.js` first).
  - **Keep it**: stop here and suggest `/update-content`. If only the engine changed, run
    `node scripts/create-portfolio.mjs --engine-only`.

## 2. Ask the setup questions
Ask in one AskUserQuestion call:
1. **Travel**: Walk, Bicycle, Tuk-tuk (a South Asian three-wheeler), or **something else**: the
   user describes it in "Other" (a scooter, a horse, a skateboard, a rocket…). Anything other
   than the first three is a custom vehicle (step 4b).
2. **Colour** of the bicycle frame, tuk-tuk body or custom vehicle: red, green, blue, yellow or
   black.
3. **Content source**:
   - a résumé or CV file (ask for the path: PDF, DOCX or text);
   - text they paste (for example their LinkedIn "Experience" section);
   - answer questions one building at a time;
   - later (keep the sample content, set only name and role).

## 3. Collect the facts
Collect everything before writing, because the helper agent cannot ask the user questions.
- **Owner**: name, role, optional town name and tagline, optional résumé link.
- **Buildings**: one per employer or area. Each has `kind` (`startup`, `bigco`, `education`,
  `studio`, `construction`), `label`, `title`, `blurb`, `work[]` (role, org, period, summary,
  ) and `trophies[]` (technologies, an icon of 1–3 characters). Work entries have no tags list:
  every technology goes in `trophies[]`.
- **Under Construction**: what they are learning or building now. Use `progress` only if the user
  gives a number.
- **Recommendations**: only real quotes from people who agreed to be quoted. If there are none,
  use `[]`. Never write one yourself.

The building kind is only a drawing. Say which kind you picked for each place and that it is easy
to change. A good default is a startup for small companies, bigco for large ones, education for
schools, studio for freelance work, and construction for current work.

Rules:
- Use only facts the user gave or that appear in their file. Do not invent dates, numbers, skills,
  employers or quotes. Leave a field out rather than guess.
- The site is public. Leave out phone numbers, home addresses, personal email addresses, ID
  numbers and anything that looks secret. If their résumé file contains these, do not link it as
  `owner.resume`; say why.
- Keep summaries short and factual: two to four sentences built from the source's own claims.

## 4. Build
Run, with their answers:

    node scripts/create-portfolio.mjs --vehicle <walk|bicycle|tuktuk> --color <red|green|blue|yellow|black> --name "<Name>" --role "<Role>" [--force]

For a custom vehicle use `--vehicle custom --verb <Word>` instead (one word for the buttons:
Ride, Drive, Fly, Sail, Paddle, Skate…), then do step 4b.

Then fill `docs/content.js`:
- Delegate to the `content-helper` agent with every fact from step 3, the target file and the
  instruction to run the checker. Check its result yourself afterwards.
- If the helper is not available, write `docs/content.js` yourself following
  `guides/content-format.md`.

### 4b. Custom vehicle (only if they described their own)
You make the picture yourself as hand-written SVG; there is no image generator. Do this as the
main agent, not the helper.
1. Read `guides/vehicle-example.svg` and copy its house style exactly:
   - side view **facing right**; the ground is the bottom edge (wheels, feet or hull touch it);
   - `width`/`height` on the `<svg>` tag, about 120×80 to 120×110, transparent background;
   - ink `#1C1B1A` outlines (stroke-width about 3, round caps), soft fills, faces in `#FAF7F2`;
   - the same outlines drawn a second time, lighter and slightly offset, for the hand-drawn look;
   - a simple stick-figure rider or driver when the vehicle has one, like the bicycle and tuk-tuk;
   - use the chosen colour for the main body: red `#E57373`, green `#81C784`, blue `#A8C8E8`,
     yellow `#F9C74F`, black `#5A5856`;
   - no text, scripts, event handlers, `<foreignObject>` or links to other files; under 60 KB.
2. Save it to `docs/assets/vehicle.svg`.
3. If the user gives their own picture instead, copy it into `docs/assets/` (PNG or WebP with a
   transparent background, facing right) and set `owner.vehicleImage` to its path. Look at it
   first: it is published, so nothing private or copyrighted, like a brand logo or a character.
   Keep the drawing original even when they name a famous vehicle: draw that kind of vehicle,
   not the branded one.
4. Check it in step 5 with a close-up screenshot of the vehicle on the road, travelling both
   ways. If it looks wrong (facing left, floating, too thin to read when small), fix the SVG.

If they chose "later", skip the content and tell them the samples must be replaced before
publishing.

## 5. Check
- `node scripts/check-content.mjs`: fix every error. Warnings about sample text must be zero
  unless they chose "later".
- If a headless browser is available, open `docs/index.html` at 1280×860 and 390×844: check for no
  console errors, travel to a building, open it, and open a recommendation if there is one.
  For a custom vehicle, also take a close-up of it moving in both directions.
  Otherwise ask the user to open the file in a browser.
- Say plainly what was not tested.

## 6. Hand over
Tell the user:
- what each building contains, and which facts you left out and why;
- how to open it: `docs/index.html`;
- how to change things: `/update-content add …` or `/update-content remove …`;
- how to publish: `guides/deploy.md` (GitHub Pages from `main` / `docs`), then set
  `owner.siteUrl` and add `docs/assets/og-image.png` for the LinkedIn preview;
- how to share: `guides/share-on-linkedin.md`.

Do not commit, push or change GitHub settings unless the user asks. Before any git command, check
that `git rev-parse --show-toplevel` is this project folder.
