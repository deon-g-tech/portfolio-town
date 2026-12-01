# Walkable Portfolio

A hand-drawn portfolio town. Travel the loop on foot, by bicycle or in a tuk-tuk, step into
buildings to see work and trophies, and meet people who recommend you. One HTML file, no
libraries, works on phones and desktops.

## Make yours
**Full step-by-step instructions: [guides/setup.md](guides/setup.md)**, with and without Claude
Code, including publishing and fixes for common problems. Quick version:

You need Node 18 or newer, and ideally [Claude Code](https://claude.com/claude-code).

1. Get the project: **Use this template** on GitHub, or clone it.
2. Open the folder in Claude Code and type:

       /create-portfolio

3. Choose how to travel (walk, bicycle, tuk-tuk, or describe your own: a scooter, a horse, a
   rocket… and Claude draws it), then answer the questions (or say "later").
4. Open `docs/index.html`.

Change anything later with:

    /update-content add my new job at ...
    /update-content remove the Rust badge

## Get engine updates
The engine (`template/index.html`) is shared and has nothing personal in it. To pick up a newer
version, replace `template/index.html` with the new one and run:

    node scripts/create-portfolio.mjs --engine-only

Your `docs/content.js` is kept as it is.

## Without Claude Code
    node scripts/create-portfolio.mjs --vehicle bicycle --color green --name "Your Name" --role "Developer"
    # edit docs/content.js
    node scripts/check-content.mjs

## How it works
| Part | Job |
|---|---|
| `CLAUDE.md` | main instructions; the main agent builds structure and logic |
| `content-helper` agent | small model that adds, updates and deletes content |
| `template/` | engine and sample content |
| `docs/` | your generated site |
| `prompts/` | the step-by-step build spec |

Guides: [setup](guides/setup.md) · [content format](guides/content-format.md) · [deploy](guides/deploy.md) ·
[sharing](guides/share-on-linkedin.md)

The sample jobs and recommendations are made up. Replace them before publishing.

## Contributions
This is a template for building your own portfolio. I'm not accepting contributions.

## License
[MIT](LICENSE). Keeping the "Built with Walkable Portfolio" credit is appreciated.
