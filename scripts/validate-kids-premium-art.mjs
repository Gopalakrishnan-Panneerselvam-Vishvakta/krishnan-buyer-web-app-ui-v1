/**
 * Validate kids premium art pack (Phase 4).
 * Run: node scripts/validate-kids-premium-art.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..', 'public', 'assets', 'categories-experience', 'kids-exclusive');
const MARKER = 'kids-premium-play';
const SLUGS = [
  'kids-furniture',
  'soft-toys',
  'kids-tableware',
  'kids-storage',
  'kids-room-decor',
  'baby-care',
  'kids-safety',
  'kids-clothing-accessories',
  'learning-and-play',
  'kids-bedding',
];

const REQUIRED = ['hero-bg.svg', 'hero-art.svg', 'tile-bg.svg', ...SLUGS.flatMap((s) => [`collections/${s}-bg.svg`, `collections/${s}-hero.svg`])];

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
  if (!text.includes('data-kids-premium-art="v1"')) {
    errors.push(`${rel}: missing premium art version marker`);
  }
}

if (errors.length) {
  console.error(JSON.stringify({ ok: false, phase: 'kids-premium-art-v1', errors }, null, 2));
  process.exit(1);
}

console.log(
  JSON.stringify({ ok: true, phase: 'kids-premium-art-v1', files: REQUIRED.length, marker: MARKER }, null, 2),
);
