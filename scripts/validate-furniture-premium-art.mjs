/**
 * Validate furniture premium art pack (Phase 4 + feel-good Phase 2 spots/icons).
 * Run: node scripts/validate-furniture-premium-art.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..', 'public', 'assets', 'categories-experience', 'furniture-home-and-office');
const MARKER = 'furniture-premium-vignette';
const FEEL_GOOD_ART = 'furniture-feel-good-art-v2';
const FEEL_GOOD_ICON = 'furniture-feel-good-icon-v2';
const SLUGS = [
  'sofas',
  'seating',
  'tables',
  'tv-units',
  'wardrobes',
  'cabinets-and-storage',
  'office-furniture',
  'outdoor-furniture',
  'entryway-furniture',
  'furniture-accessories',
];

const LEGACY_REQUIRED = [
  'hero-bg.svg',
  'tile-bg.svg',
  ...SLUGS.flatMap((s) => [`collections/${s}-bg.svg`, `collections/${s}-hero.svg`]),
];
const FEEL_GOOD_SPOTS = ['hero-spot-living-zone.svg', 'hero-spot-work-zone.svg'];
const FEEL_GOOD_ICONS = SLUGS.map((s) => `collections/${s}-icon.svg`);

const errors = [];
for (const rel of LEGACY_REQUIRED) {
  const filePath = path.join(root, rel);
  if (!fs.existsSync(filePath)) {
    errors.push(`missing ${rel}`);
    continue;
  }
  const text = fs.readFileSync(filePath, 'utf8');
  if (!text.includes(MARKER)) {
    errors.push(`${rel}: missing ${MARKER}`);
  }
  if (!text.includes('data-furniture-premium-art="v1"')) {
    errors.push(`${rel}: missing premium art version marker`);
  }
}

for (const rel of FEEL_GOOD_SPOTS) {
  const filePath = path.join(root, rel);
  if (!fs.existsSync(filePath)) {
    errors.push(`missing ${rel}`);
    continue;
  }
  const text = fs.readFileSync(filePath, 'utf8');
  if (!text.includes(FEEL_GOOD_ART)) {
    errors.push(`${rel}: missing ${FEEL_GOOD_ART}`);
  }
}

for (const rel of FEEL_GOOD_ICONS) {
  const filePath = path.join(root, rel);
  if (!fs.existsSync(filePath)) {
    errors.push(`missing ${rel}`);
    continue;
  }
  const text = fs.readFileSync(filePath, 'utf8');
  if (!text.includes(FEEL_GOOD_ICON)) {
    errors.push(`${rel}: missing ${FEEL_GOOD_ICON}`);
  }
}

if (errors.length) {
  console.error(JSON.stringify({ ok: false, phase: 'furniture-premium-art-v1', errors }, null, 2));
  process.exit(1);
}

const totalFiles = LEGACY_REQUIRED.length + FEEL_GOOD_SPOTS.length + FEEL_GOOD_ICONS.length;

console.log(
  JSON.stringify(
    {
      ok: true,
      phase: 'furniture-premium-art-v1',
      files: totalFiles,
      marker: MARKER,
      feelGoodArt: FEEL_GOOD_ART,
      feelGoodIcon: FEEL_GOOD_ICON,
    },
    null,
    2,
  ),
);
