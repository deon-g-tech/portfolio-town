# Walkable Portfolio

A hand-drawn portfolio town. Travel the loop on foot, by bicycle or in a tuk-tuk, step into
buildings to see work and trophies, and meet people who recommend you. One HTML file, no
libraries, works on phones and desktops.

## Try it with your details
**Step-by-step instructions: [guides/setup.md](guides/setup.md)**, with and without Claude Code.
Quick version:

You need Node 18 or newer, and ideally [Claude Code](https://claude.com/claude-code).

1. Download the project and unzip it.
2. Open the folder in Claude Code and type:

       /create-portfolio

3. Choose how to travel (walk, bicycle, tuk-tuk, or describe your own: a scooter, a horse, a
   rocket… and Claude draws it), then answer the questions (or say "later").
4. Open `docs/index.html` in a browser.

Change anything later with:

    /update-content add my new job at ...
    /update-content remove the Rust badge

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
| `docs/` | your town, created by `/create-portfolio` |
| `prompts/` | the step-by-step build spec |

Guides: [setup](guides/setup.md) · [content format](guides/content-format.md)

The sample jobs and recommendations are made up. Replace them with your own.

## Contributions
This is a sample project to try out. I'm not accepting contributions.

## License
[MIT](LICENSE). Keeping the "Built with Walkable Portfolio" credit is appreciated.
