# Set up your own walkable portfolio

Allow about 15 minutes. At the end you have a site in `docs/` that you can open in a browser
and publish on GitHub Pages.

## What you need
- **Node.js 18 or newer.** Check with `node -v`. Get it from [nodejs.org](https://nodejs.org).
- **Git** and a **GitHub account**, but only if you want to publish the site.
- **[Claude Code](https://claude.com/claude-code)** (optional, but recommended). Without it you
  edit one file by hand; see [Without Claude Code](#without-claude-code).
- Your **résumé** (PDF, DOCX or text) or your LinkedIn "Experience" section to paste.

## 1. Get your own copy
On GitHub, press **Use this template → Create a new repository**, then clone *your* new
repository:

    git clone https://github.com/<you>/<your-repo>.git
    cd <your-repo>

Or download the ZIP and unzip it anywhere.

Check that the copy is complete. These three files must exist:

    template/index.html        the engine (shared, nothing personal in it)
    template/content.js        sample content
    scripts/create-portfolio.mjs

If `template/index.html` is missing, download the project again. Don't try to write the
engine yourself.

## 2. Make sure git points at this folder
Run this inside the project folder:

    git rev-parse --show-toplevel

It must print **this project's folder**. If it prints a parent folder (for example your home
folder), or an error, run this inside the project folder:

    git init -b main

Otherwise a commit could pick up files from outside the project.

## 3. Create the site

### With Claude Code (recommended)
Open the project folder in Claude Code (terminal, VS Code or the desktop app) and type:

    /create-portfolio

Claude will:
1. Create `docs/`, your site folder; a fresh copy doesn't have one yet. If `docs/` already
   holds a site, Claude asks whether to keep it or **start fresh**. Starting fresh backs up the
   old `content.js` as `content.backup-<time>.js`, which git ignores.
2. Ask how you travel (**walk**, **bicycle**, **tuk-tuk**, or describe your own, such as a
   scooter, a horse or a rocket, and Claude draws it), a **colour** (red, green, blue, yellow or
   black), and where your details come from (résumé file, pasted text, questions, or later).
3. Turn your details into buildings: one per employer, school or area of work. Each building
   has your roles, a short summary and **trophies** (the technologies you used).
4. Check everything and tell you what it left out and why.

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
| `--force` | start over when `docs/` already has a site (backs up the old content first) |

Then open `docs/content.js` in any text editor and replace the sample entries with your own.
Every field is explained in [content-format.md](content-format.md). Then run the checker:

    node scripts/check-content.mjs

Fix every `ERROR`. A `WARN` about sample text means a placeholder is still there.

**Custom vehicle:** run with `--vehicle custom --verb Fly` (the word shown on the buttons).
Then save a side-view picture, **facing right**, with a transparent background, as
`docs/assets/vehicle.svg`. A PNG or WebP works too: pass `--image assets/vehicle.png`.
[vehicle-example.svg](vehicle-example.svg) shows the style.

## 4. Look at it
Open `docs/index.html` in a browser by double-clicking it; no server needed. Then:
- ride or walk with ← → (or the on-screen buttons on a phone);
- press Enter or click a building to open it;
- try it on your phone or in the browser's phone view.

## 5. Change things later
With Claude Code:

    /update-content add my new job at Acme, Senior Developer, Jan 2026 – now
    /update-content remove the Redis trophy
    /update-content change the vehicle to a tuk-tuk in blue

Without it, edit `docs/content.js`, run `node scripts/check-content.mjs`, and reload the page.

Your files and what they do:

| File | Edit it? |
|---|---|
| `docs/content.js` | **Yes.** All your details live here. |
| `docs/assets/` | Yes. Your vehicle picture, preview image, résumé PDF. |
| `docs/index.html` | **No.** It is a copy of the engine and gets overwritten. |
| `template/` | Only to change the engine for everyone, then run `node scripts/create-portfolio.mjs --engine-only`. |

## 6. Publish
Follow [deploy.md](deploy.md): push to GitHub, then turn on **Settings → Pages → `main` /
`docs`**. Then set `owner.siteUrl` and add a preview image so links look good on LinkedIn.
For the launch post, see [share-on-linkedin.md](share-on-linkedin.md).

Before you publish:
- [ ] `node scripts/check-content.mjs` shows **0 warnings**
- [ ] every recommendation is real, and the person agreed to be quoted
- [ ] no phone number, home address, personal email or ID number anywhere (the repository is
      public, and git keeps old versions)

## Problems
| You see | Do this |
|---|---|
| "content.js is missing or has an error" on the page | Run `node scripts/check-content.mjs` and fix what it reports (often a missing comma or quote). |
| `A portfolio already exists in docs/` | Add `--force` to start over, or use `/update-content` to keep your content. |
| `ENOENT ... template/index.html` | The engine is missing. Get a fresh copy of the project (step 1). |
| `git rev-parse` prints the wrong folder | Run `git init -b main` inside the project (step 2). |
| The custom vehicle faces the wrong way or floats | Redraw it facing right, touching the bottom edge of the picture. |
| The site on GitHub doesn't update | Wait a minute, then hard-refresh. Check that Pages is set to `main` / `docs`. |
