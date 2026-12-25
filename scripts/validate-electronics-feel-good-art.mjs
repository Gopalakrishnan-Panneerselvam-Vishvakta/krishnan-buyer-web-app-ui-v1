/**
 * Feel-good redesign Phase 6 — electronics premium art sweep validator.
 * Run: node scripts/validate-electronics-feel-good-art.mjs
 * @see ELECTRONICS-HUB-FEEL-GOOD-REDESIGN-PLAN.md
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..', 'public', 'assets', 'categories-experience', 'electronics');
const MARKER = 'electronics-premium-pulse';
const FEEL_GOOD_ART_MARKER = 'electronics-feel-good-art-v2';
const FEEL_GOOD_TILE_MARKER = 'electronics-feel-good-tile-v2';
const FEEL_GOOD_ICON_MARKER = 'electronics-feel-good-icon-v2';
const MIN_FILES = 34;

const SLUGS = [
  'televisions',
  'home-theatre',
  'monitors',
  'mobile-phones',
  'tablets',
  'headphones-and-earphones',
  'speakers',
  'cameras',
  'wearables',
  'computer-accessories',
];

const REQUIRED = [
  'hero-bg.svg',
  'tile-bg.svg',
  'hero-spot-movie-night.svg',
  'hero-spot-pocket-everyday.svg',
  ...SLUGS.flatMap((slug) => [
    `collections/${slug}-bg.svg`,
    `collections/${slug}-hero.svg`,
    `collections/${slug}-icon.svg`,
  ]),
];

const TILE_FILES = ['tile-bg.svg', ...SLUGS.map((slug) => `collections/${slug}-bg.svg`)];
const ICON_FILES = SLUGS.map((slug) => `collections/${slug}-icon.svg`);

const errors = [];

for (const rel of REQUIRED) {
  const filePath = path.join(root, rel);
  if (!fs.existsSync(filePath)) {
    errors.push(`missing ${rel}`);
    continue;
  }
  const text = fs.readFileSync(filePath, 'utf8');
  if (!text.includes(MARKER)) {
    errors.push(`${rel}: missing ${MARKER}`);
  }
  if (!text.includes('data-electronics-premium-art="v1"')) {
    errors.push(`${rel}: missing premium art version marker`);
  }
  if (!text.includes(FEEL_GOOD_ART_MARKER)) {
    errors.push(`${rel}: missing ${FEEL_GOOD_ART_MARKER} — run pnpm catx:electronics:art:generate`);
  }
  if (text.includes('<text')) {
    errors.push(`${rel}: baked text not allowed in feel-good v2 art`);
  }
}

for (const rel of TILE_FILES) {
  const filePath = path.join(root, rel);
  if (!fs.existsSync(filePath)) continue;
  const text = fs.readFileSync(filePath, 'utf8');
  if (!text.includes(FEEL_GOOD_TILE_MARKER)) {
    errors.push(`${rel}: missing ${FEEL_GOOD_TILE_MARKER}`);
  }
}

for (const rel of ICON_FILES) {
  const filePath = path.join(root, rel);
  if (!fs.existsSync(filePath)) continue;
  const text = fs.readFileSync(filePath, 'utf8');
  if (!text.includes(FEEL_GOOD_ICON_MARKER)) {
    errors.push(`${rel}: missing ${FEEL_GOOD_ICON_MARKER}`);
  }
}

function collectSvgFiles(dir, prefix = '') {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const rel = prefix ? `${prefix}/${entry.name}` : entry.name;
    if (entry.isDirectory()) {
      files.push(...collectSvgFiles(path.join(dir, entry.name), rel));
    } else if (entry.name.endsWith('.svg')) {
      files.push(rel);
    }
  }
  return files;
}

const onDisk = collectSvgFiles(root);
const allowed = new Set(REQUIRED);
for (const rel of onDisk) {
  if (!allowed.has(rel)) {
    errors.push(`unexpected art file ${rel}`);
  }
}

if (REQUIRED.length < MIN_FILES) {
  errors.push(`expected at least ${MIN_FILES} managed files, got ${REQUIRED.length}`);
}

if (errors.length) {
  console.error(JSON.stringify({ ok: false, phase: 'electronics-feel-good-art-v2', errors }, null, 2));
  process.exit(1);
}

console.log(
  JSON.stringify(
    {
      ok: true,
      phase: 'electronics-feel-good-art-v2',
      files: REQUIRED.length,
      marker: MARKER,
      feelGoodArt: FEEL_GOOD_ART_MARKER,
      feelGoodTile: FEEL_GOOD_TILE_MARKER,
      feelGoodIcon: FEEL_GOOD_ICON_MARKER,
    },
    null,
    2,
  ),
);
