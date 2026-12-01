# Step 5: Performance and speed

Optimize the single-file index.html for fast loading and smooth performance: pre-render static
sketchy backgrounds/buildings onto offscreen canvases where helpful, avoid per-frame heavy
allocations, clamp requestAnimationFrame delta time, resize the canvas cleanly with
devicePixelRatio (capped reasonably for speed), and keep all portfolio data in one clean
JSON/JS object at the top of the script.

> Later change: the data object now lives in its own `content.js`, so people edit one small file.
