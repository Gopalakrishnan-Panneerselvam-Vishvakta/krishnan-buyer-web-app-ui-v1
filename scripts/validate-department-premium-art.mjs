/**
 * Validate a department premium art pack (22 SVGs + marker + version attr).
 * Shared across the eight-department rollout.
 * Run: DEPT=<key> node scripts/validate-department-premium-art.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { getDepartmentPremiumArtConfig } from './department-premium-art-configs.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dept = process.env.DEPT;
const cfg = getDepartmentPremiumArtConfig(dept);
const root = path.join(__dirname, '..', 'public', 'assets', 'categories-experience', cfg.l1);
const VERSION_ATTR = `data-${dept}-premium-art="v1"`;

const REQUIRED = [
  'hero-bg.svg',
  'tile-bg.svg',
  ...cfg.slugs.flatMap((s) => [`collections/${s}-bg.svg`, `collections/${s}-hero.svg`]),
];

const errors = [];
for (const rel of REQUIRED) {
  const filePath = path.join(root, rel);
  if (!fs.existsSync(filePath)) {
    errors.push(`missing ${rel}`);
    continue;
  }
  const text = fs.readFileSync(filePath, 'utf8');
  if (!text.includes(cfg.marker)) {
    errors.push(`${rel}: missing ${cfg.marker}`);
  }
  if (!text.includes(VERSION_ATTR)) {
    errors.push(`${rel}: missing premium art version marker ${VERSION_ATTR}`);
  }
}

if (errors.length) {
  console.error(JSON.stringify({ ok: false, phase: `${dept}-premium-art-v1`, errors }, null, 2));
  process.exit(1);
}

console.log(
  JSON.stringify(
    { ok: true, phase: `${dept}-premium-art-v1`, files: REQUIRED.length, marker: cfg.marker },
    null,
    2,
  ),
);
