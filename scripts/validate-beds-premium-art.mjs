/**
 * Validate beds premium art pack (Phase 4 + feel-good Phase 6 sweep).
 * Run: node scripts/validate-beds-premium-art.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..', 'public', 'assets', 'categories-experience', 'beds-and-mattresses');
const MARKER = 'beds-premium-dusk';
const FEEL_GOOD_ART_MARKER = 'beds-feel-good-art-v2';
const FEEL_GOOD_TILE_MARKER = 'beds-feel-good-tile-v2';
const DEPRECATED_ORPHANS = ['sponsor-emma-mattresses.svg'];
const MIN_FILES = 34;

const SLUGS = [
  'beds',
  'mattresses',
  'storage-beds',
  'sofa-cum-beds',
  'bunk-and-loft-beds',
  'bed-frames-and-bases',
  'kids-and-baby-beds',
  'bed-accessories',
  'mattress-accessories',
  'bedroom-storage',
];

const REQUIRED = [
  'hero-bg.svg',
  'hero-side-mattresses.svg',
  'hero-side-beds.svg',
  'tile-bg.svg',
  ...SLUGS.flatMap((s) => [
    `collections/${s}-bg.svg`,
    `collections/${s}-hero.svg`,
    `collections/${s}-icon.svg`,
  ]),
];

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
  if (!text.includes('data-beds-premium-art="v1"')) {
    errors.push(`${rel}: missing premium art version marker`);
  }
  if (!text.includes(FEEL_GOOD_ART_MARKER)) {
    errors.push(`${rel}: missing ${FEEL_GOOD_ART_MARKER} — run catx:beds:art:generate`);
  }
}

for (const slug of SLUGS) {
  const rel = `collections/${slug}-bg.svg`;
  const filePath = path.join(root, rel);
  if (!fs.existsSync(filePath)) continue;
  const text = fs.readFileSync(filePath, 'utf8');
  if (!text.includes(FEEL_GOOD_TILE_MARKER)) {
    errors.push(`${rel}: missing ${FEEL_GOOD_TILE_MARKER}`);
  }
}

for (const rel of DEPRECATED_ORPHANS) {
  if (fs.existsSync(path.join(root, rel))) {
    errors.push(`orphan ${rel} must be removed — run catx:beds:art:generate`);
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
  console.error(JSON.stringify({ ok: false, phase: 'beds-premium-art-v2', errors }, null, 2));
  process.exit(1);
}

console.log(
  JSON.stringify(
    {
      ok: true,
      phase: 'beds-premium-art-v2',
      files: REQUIRED.length,
      marker: MARKER,
      feelGoodArt: FEEL_GOOD_ART_MARKER,
      orphansExcluded: DEPRECATED_ORPHANS,
    },
    null,
    2,
  ),
);
