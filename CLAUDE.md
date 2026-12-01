# Walkable Portfolio: main instructions

A hand-drawn town you explore on foot, by bicycle or by tuk-tuk. Each building is a part of
a career; people on the road hold recommendations. One HTML file, one content file, no libraries.

## Commands
| User types | Do |
|---|---|
| `/create-portfolio` or "create portfolio" | run the `create-portfolio` skill |
| `/update-content` or "update my content" | run the `update-content` skill |

## Agents and who does what

### Main agent (this session): infrastructure, logic, core hard work
- Project structure, scripts, setup and deployment
- The engine in `template/index.html`: drawing, movement, collisions, panels, layout
- New vehicles, building types, interactions and visual design
- Performance, accessibility, debugging and testing
- Planning, asking the user questions, and checking the helper's output

### Helper agent (`content-helper`, small model): content only
- Adding, updating and deleting entries in `docs/content.js`
- Small text changes and the vehicle or colour setting

The main agent does not hand engine work to the helper, and sends content edits to the helper.
The helper cannot talk to the user, so collect all facts before delegating.

## Layout
    CLAUDE.md                 these instructions
    .claude/agents/           content-helper
    .claude/skills/           create-portfolio, update-content
    template/                 source of truth: engine (index.html) and sample content.js
    docs/                     the user's site, generated (served by GitHub Pages)
    scripts/                  create-portfolio, check-content, lib
    prompts/                  the original build spec, step by step
    guides/                   content format, deployment, sharing

## Engine rules
- Edit `template/index.html`, then run `node scripts/create-portfolio.mjs --engine-only`.
  Never hand-edit `docs/index.html`.
- Single HTML file with inline CSS and JavaScript. Plain canvas, no libraries or build step.
  The only extra file is `content.js`, loaded by a script tag so the page works from disk.
- All personal data lives in `content.js`. Nothing personal in the engine.
- Style: paper `#FAF7F2`, ink `#1C1B1A`, wobbly double strokes, slight ink jitter.
- Speed: pre-render static scenery to offscreen canvases; no per-frame allocations in the loop;
  clamp the frame delta (50 ms); cap devicePixelRatio (2) and pixel count.
- Responsive on phone and desktop. Support keyboard, pointer and touch, and reduced motion.
- Escape every content string before putting it in HTML.
- A new content field needs: engine support, `template/content.js`, `scripts/check-content.mjs`
  and `guides/content-format.md`.
- A new built-in vehicle (for everyone) needs: `VEHICLES` and a draw function in the engine,
  `scripts/lib.mjs`, and both skill and guide wording.
- A vehicle for one person is `vehicle: "custom"` plus an SVG the main agent draws in
  `docs/assets/` (style: `guides/vehicle-example.svg`). No engine change.

## Verify before saying it works
- `node scripts/check-content.mjs template`
- Open the page at desktop (1280x860) and phone (390x844) sizes: no console errors, walk to a
  building, open it, open a recommendation. A headless browser screenshot is enough.
- Say plainly what was not tested.

## Safety
- Never invent work history, skills or recommendations.
- The site is public: no phone numbers, home addresses, ID numbers or secrets.
- Do not commit, push, publish or change GitHub settings unless the user asks.
- Before any git command, check `git rev-parse --show-toplevel` is this project folder,
  so files outside it are never committed.
