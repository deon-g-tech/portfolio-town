#!/usr/bin/env node
// Builds your site in docs/ from template/.
// Usage:
//   node scripts/create-portfolio.mjs --vehicle walk|bicycle|tuktuk [--color red] [--name "..."] [--role "..."]
//   node scripts/create-portfolio.mjs --vehicle custom --verb Fly [--image assets/vehicle.svg] ...
//        then put the side-view picture (facing right) at docs/<image>
//   node scripts/create-portfolio.mjs --engine-only     refresh docs/index.html, keep your content
//   add --force to start over (your old content.js is backed up first)
import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { parseArgs } from 'node:util';
import { ROOT, VEHICLES, VEHICLE_IMAGE, VEHICLE_VERB, loadContent, syncMeta } from './lib.mjs';

const COLORS = {
  red: 'rgba(214,40,40,.6)', green: 'rgba(47,158,68,.6)', blue: 'rgba(28,100,242,.5)',
  yellow: 'rgba(250,176,5,.75)', black: 'rgba(28,27,26,.65)'
};
const stop = msg => { console.error('ERROR  ' + msg); process.exit(1); };

let args;
try {
  args = parseArgs({ options: {
    vehicle: { type: 'string' }, color: { type: 'string' }, image: { type: 'string' }, verb: { type: 'string' }, name: { type: 'string' }, role: { type: 'string' },
    force: { type: 'boolean' }, 'engine-only': { type: 'boolean' }
  } }).values;
} catch (e) { stop(e.message); }

const from = join(ROOT, 'template'), to = join(ROOT, 'docs');
const html = join(to, 'index.html'), content = join(to, 'content.js');

if (args['engine-only']) {
  if (!existsSync(content)) stop('docs/content.js not found. Create the portfolio first.');
  copyFileSync(join(from, 'index.html'), html);
  syncMeta(to, loadContent(content));
  console.log('OK     engine refreshed, content untouched');
  process.exit(0);
}

if (!VEHICLES.includes(args.vehicle)) stop(`--vehicle must be one of: ${VEHICLES.join(', ')}`);
if (args.vehicle === 'custom') {
  args.image = args.image || 'assets/vehicle.svg';
  if (!VEHICLE_IMAGE.test(args.image)) stop('--image must be a .svg, .png or .webp path inside docs/, like assets/vehicle.svg');
  if (args.verb && !VEHICLE_VERB.test(args.verb)) stop('--verb must be one short word, like Ride, Fly or Paddle');
} else if (args.image || args.verb) stop('--image and --verb are only for --vehicle custom');
if (args.color && !COLORS[args.color]) stop(`--color must be one of: ${Object.keys(COLORS).join(', ')}`);
if ((existsSync(content) || existsSync(html)) && !args.force) stop('A portfolio already exists in docs/. Use --force to start over, or --engine-only to keep content.');

mkdirSync(join(to, 'assets'), { recursive: true });
if (existsSync(content)) {
  const backup = join(ROOT, `content.backup-${Date.now()}.js`);
  copyFileSync(content, backup);
  console.log('INFO   previous content saved to ' + backup);
}

let text = readFileSync(join(from, 'content.js'), 'utf8');
const set = (key, value) => {
  if (value === undefined || value === '') return;
  const re = new RegExp(`(\\n    ${key}: )"(?:[^"\\\\]|\\\\.)*"`);
  if (!re.test(text)) stop(`template/content.js has no owner.${key}`);
  text = text.replace(re, (_, lead) => lead + JSON.stringify(value));
};
set('vehicle', args.vehicle);
set('vehicleColor', COLORS[args.color]);
set('vehicleImage', args.image);
set('vehicleVerb', args.verb);
set('name', args.name);
set('role', args.role);
if (args.name) set('townName', `${args.name.split(' ')[0]}'s Town`);

writeFileSync(content, text);
copyFileSync(join(from, 'index.html'), html);
writeFileSync(join(to, '.nojekyll'), '');
syncMeta(to, loadContent(content));
console.log(`OK     portfolio created in docs/ (vehicle: ${args.vehicle}). Open docs/index.html in a browser.`);
if (args.vehicle === 'custom' && !existsSync(join(to, args.image))) console.log(`NEXT   add the vehicle picture at docs/${args.image} (side view, facing right)`);
