// Shared helpers for the portfolio scripts. No dependencies.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

export const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
export const VEHICLES = ['walk', 'bicycle', 'tuktuk', 'custom'];
// custom = any other vehicle, drawn as a side-view picture in docs/assets (owner.vehicleImage)
export const VEHICLE_IMAGE = /^(?!\/)(?!.*\.\.)[\w\-./]+\.(svg|png|webp)$/i;
export const VEHICLE_VERB = /^[A-Za-z][A-Za-z ]{0,11}$/;
export const KINDS = ['startup', 'bigco', 'education', 'studio', 'construction'];

export function loadContent(file) {
  const sandbox = { window: {} };
  vm.runInNewContext(readFileSync(file, 'utf8'), sandbox, { filename: file, timeout: 1000 });
  return sandbox.window.PORTFOLIO;
}

const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

// LinkedIn and other link previews do not run JavaScript, so these tags must live in the HTML.
export function syncMeta(dir, data) {
  const file = join(dir, 'index.html');
  if (!existsSync(file)) return false;
  const o = data.owner;
  const title = `${o.name} · ${o.role}`;
  const desc = `${o.townName || o.name}: a hand-drawn portfolio you can explore.`;
  const tags = [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(desc)}">`,
    `<meta property="og:type" content="website">`,
    `<meta property="og:title" content="${esc(title)}">`,
    `<meta property="og:description" content="${esc(desc)}">`
  ];
  const base = String(o.siteUrl || '').trim().replace(/\/+$/, '');
  if (/^https:\/\//i.test(base)) {
    tags.push(`<meta property="og:url" content="${esc(base)}/">`);
    if (existsSync(join(dir, 'assets', 'og-image.png'))) {
      tags.push(`<meta property="og:image" content="${esc(base)}/assets/og-image.png">`,
        `<meta name="twitter:card" content="summary_large_image">`);
    }
  }
  const html = readFileSync(file, 'utf8');
  const re = /(<!-- meta:start[^>]*-->\n)[\s\S]*?(<!-- meta:end -->)/;
  if (!re.test(html)) return false;
  writeFileSync(file, html.replace(re, (_, a, b) => a + tags.join('\n') + '\n' + b));
  return true;
}
