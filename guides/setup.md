# Try it with your own details

Allow about 10 minutes. At the end you have your own town in `docs/index.html`, which opens in
any browser. Nothing is uploaded anywhere.

## What you need
- **Node.js 18 or newer.** Check with `node -v`. Get it from [nodejs.org](https://nodejs.org).
- **[Claude Code](https://claude.com/claude-code)** (optional, but recommended). Without it you
  edit one file by hand; see [Without Claude Code](#without-claude-code).
- Your **résumé** (PDF, DOCX or text) or your LinkedIn "Experience" section to paste.

## 1. Get the files
Download the project (on GitHub: **Code → Download ZIP**) and unzip it anywhere.

Check that these three files are there:

    template/index.html        the engine (shared, nothing personal in it)
    template/content.js        sample content
    scripts/create-portfolio.mjs

## 2. Create your town

### With Claude Code (recommended)
Open the project folder in Claude Code (terminal, VS Code or the desktop app) and type:

    /create-portfolio

Claude will:
1. Ask how you travel (**walk**, **bicycle**, **tuk-tuk**, or describe your own, such as a
   scooter, a horse or a rocket, and Claude draws it), a **colour** (red, green, blue, yellow or
   black), and where your details come from (résumé file, pasted text, questions, or later).
2. Turn your details into buildings: one per employer, school or area of work. Each building
   has your roles, a short summary and **trophies** (the technologies you used).
3. Check everything and tell you what it left out and why.

Claude only uses facts you give it. It won't invent jobs, dates, numbers or recommendations,
and it leaves out phone numbers, home addresses and other private details.

### Without Claude Code
Run this with your own choices:

    node scripts/create-portfolio.mjs --vehicle bicycle --color green --name "Your Name" --role "Your Role"

| Option | Values |
|---|---|
| `--vehicle` | `walk`, `bicycle`, `tuktuk`, or `custom` (your own picture, see below) |
| `--color` | `red`, `green`, `blue`, `yellow`, `black` |
| `--name`, `--role` | shown at the top of the page |
| `--force` | start over when `docs/` already has a town (backs up the old content first) |

Then open `docs/content.js` in any text editor and replace the sample entries with your own.
Every field is explained in [content-format.md](content-format.md). Then run the checker:

    node scripts/check-content.mjs

Fix every `ERROR`. A `WARN` about sample text means a placeholder is still there.

**Custom vehicle:** run with `--vehicle custom --verb Fly` (the word shown on the buttons).
Then save a side-view picture, **facing right**, with a transparent background, as
`docs/assets/vehicle.svg`. A PNG or WebP works too: pass `--image assets/vehicle.png`.
[vehicle-example.svg](vehicle-example.svg) shows the style.

## 3. Look at it
Open `docs/index.html` in a browser by double-clicking it; no server needed. Then:
- ride or walk with ← → (or the on-screen buttons on a phone);
- press Enter or click a building to open it;
- try the browser's phone view too.

## 4. Change things
With Claude Code:

    /update-content add my new job at Acme, Senior Developer, Jan 2026 – now
    /update-content remove the Redis trophy
    /update-content change the vehicle to a tuk-tuk in blue

Without it, edit `docs/content.js`, run `node scripts/check-content.mjs`, and reload the page.

| File | Edit it? |
|---|---|
| `docs/content.js` | **Yes.** All your details live here. |
| `docs/assets/` | Yes. Your vehicle picture or résumé PDF. |
| `docs/index.html` | **No.** It is a copy of the engine and gets overwritten. |
| `template/` | Only to change the engine itself, then run `node scripts/create-portfolio.mjs --engine-only`. |

## Problems
| You see | Do this |
|---|---|
| "content.js is missing or has an error" on the page | Run `node scripts/check-content.mjs` and fix what it reports (often a missing comma or quote). |
| `A portfolio already exists in docs/` | Add `--force` to start over, or use `/update-content` to keep your content. |
| `ENOENT ... template/index.html` | The engine is missing. Download the project again (step 1). |
| The custom vehicle faces the wrong way or floats | Redraw it facing right, touching the bottom edge of the picture. |
