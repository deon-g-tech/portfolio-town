#!/usr/bin/env node
// Validates content.js and refreshes the link-preview tags.
// Usage: node scripts/check-content.mjs [folder]   (default: docs)
import { existsSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { ROOT, VEHICLES, VEHICLE_IMAGE, VEHICLE_VERB, KINDS, loadContent, syncMeta } from './lib.mjs';

const dir = resolve(ROOT, process.argv[2] || 'docs');
const file = join(dir, 'content.js');
const errors = [], warnings = [];
const fail = () => { errors.forEach(e => console.error('ERROR  ' + e)); process.exit(1); };

if (!existsSync(file)) { errors.push(`${file} not found. Run /create-portfolio first.`); fail(); }
let data;
try { data = loadContent(file); } catch (e) { errors.push(`content.js has a syntax error: ${e.message}`); fail(); }

const isText = v => typeof v === 'string' && v.trim() !== '';
const need = (v, where) => { if (!isText(v)) errors.push(`${where} is required`); };
const list = (v, where) => {
  if (v === undefined) return [];
  if (!Array.isArray(v)) { errors.push(`${where} must be a list`); return []; }
  return v.filter((x, i) => { const ok = x && typeof x === 'object'; if (!ok) errors.push(`${where}[${i}] must be an object`); return ok; });
};
const unit = (v, where) => { if (v !== undefined && !(typeof v === 'number' && v >= 0 && v <= 1)) errors.push(`${where} must be a number from 0 to 1`); };

if (!data || !data.owner) { errors.push('window.PORTFOLIO.owner is missing'); fail(); }
const o = data.owner;
need(o.name, 'owner.name'); need(o.role, 'owner.role');
if (!VEHICLES.includes(o.vehicle)) errors.push(`owner.vehicle must be one of: ${VEHICLES.join(', ')}`);
if (o.vehicle === 'custom') {
  const img = o.vehicleImage;
  if (!isText(img)) errors.push('owner.vehicleImage is required when owner.vehicle is "custom"');
  else if (!VEHICLE_IMAGE.test(img)) errors.push('owner.vehicleImage must be a .svg, .png or .webp path inside the site folder, like assets/vehicle.svg');
  else if (!existsSync(join(dir, img))) errors.push(`owner.vehicleImage file not found: ${img}`);
  else if (/\.svg$/i.test(img)) {
    const svg = readFileSync(join(dir, img), 'utf8');
    const root = (svg.match(/<svg\b[^>]*>/i) || [''])[0];
    if (!root) errors.push(`${img} is not an SVG file`);
    else if (!/\swidth=/.test(root) || !/\sheight=/.test(root)) errors.push(`${img}: the <svg> tag needs width and height attributes, or some browsers will not draw it`);
    if (/<script|<foreignObject|\son\w+\s*=|(?:href|src)\s*=\s*["'](?!#)/i.test(svg)) errors.push(`${img} must not contain scripts, event handlers or links to other files`);
    if (svg.length > 60000) warnings.push(`${img} is large (${Math.round(svg.length / 1024)} KB); keep it under 60 KB`);
  }
  if (o.vehicleVerb !== undefined && o.vehicleVerb !== '' && !VEHICLE_VERB.test(o.vehicleVerb)) errors.push('owner.vehicleVerb must be one short word, like Ride, Fly or Paddle');
}
if (isText(o.resume) && !/^https?:\/\//i.test(o.resume)) {
  if (!/^(?!\/)[\w\-./]+\.pdf$/i.test(o.resume)) errors.push('owner.resume must be an https link or a .pdf path without spaces');
  else if (!existsSync(join(dir, o.resume))) errors.push(`owner.resume file not found: ${o.resume}`);
}

const ids = new Set();
list(data.places, 'places').forEach((p, i) => {
  const at = `places[${i}]`;
  need(p.id, `${at}.id`); need(p.label, `${at}.label`);
  if (ids.has(p.id)) errors.push(`${at}.id "${p.id}" is used twice`);
  ids.add(p.id);
  if (!KINDS.includes(p.kind)) errors.push(`${at}.kind must be one of: ${KINDS.join(', ')}`);
  unit(p.at, `${at}.at`);
  list(p.work, `${at}.work`).forEach((w, j) => {
    need(w.role, `${at}.work[${j}].role`);
    if (w && w.tags !== undefined) warnings.push(`${at}.work[${j}].tags is no longer shown; list technologies in ${at}.trophies instead`);
  });
  list(p.items, `${at}.items`).forEach((t, j) => { need(t.title, `${at}.items[${j}].title`); unit(t.progress, `${at}.items[${j}].progress`); });
  list(p.trophies, `${at}.trophies`).forEach((t, j) => need(t.name, `${at}.trophies[${j}].name`));
});
list(data.recommendations, 'recommendations').forEach((r, i) => {
  need(r.name, `recommendations[${i}].name`); need(r.quote, `recommendations[${i}].quote`); unit(r.at, `recommendations[${i}].at`);
});

(function scan(v, path) {
  if (typeof v === 'string') { if (/\bsample\b|replace me|20XX|your name/i.test(v)) warnings.push(`sample text left at ${path}: "${v}"`); }
  else if (v && typeof v === 'object') for (const k of Object.keys(v)) scan(v[k], path ? `${path}.${k}` : k);
})(data, '');

warnings.forEach(w => console.warn('WARN   ' + w));
if (errors.length) fail();
// The template keeps its generic tags; only a generated site gets personal ones.
const synced = dir !== join(ROOT, 'template') && syncMeta(dir, data);
console.log(`OK     content is valid (${warnings.length} warning(s))${synced ? ', link-preview tags updated' : ''}`);
