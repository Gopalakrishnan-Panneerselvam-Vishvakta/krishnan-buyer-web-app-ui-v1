/**
 * Shop By Categories department + collection placeholder art (CX1; refreshed per hub in CX3–CX12).
 * Furniture L1 uses premium pack: `node scripts/generate-furniture-premium-art.mjs` (Phase 4).
 * Kids L1 uses premium pack: `node scripts/generate-kids-premium-art.mjs` (Phase 4).
 * Run: node scripts/generate-department-experience-art.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..', 'public', 'assets', 'categories-experience');
const manifestPath = path.join(
  __dirname,
  '..',
  'src',
  'features',
  'catalogue',
  'department-experience',
  'categories-experience-v1.manifest.json',
);
const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));

/** Palette lock: CATEGORIES-EXPERIENCE-CATALOG.md § Theme lock. */
const ACCENTS = {
  'furniture-home-and-office': { accent: '#b45309', soft: '#fef3c7', glyph: '🛋' },
  'kids-exclusive': { accent: '#e8590c', soft: '#ffedd5', glyph: '🎈' },
  'beds-and-mattresses': { accent: '#6d28d9', soft: '#ede9fe', glyph: '🌙' },
  'home-and-living-furnishings': { accent: '#0f766e', soft: '#ccfbf1', glyph: '🧺' },
  'kitchen-and-dining': { accent: '#15803d', soft: '#dcfce7', glyph: '🍽' },
  lighting: { accent: '#b45309', soft: '#fef9c3', glyph: '💡' },
  'home-decor': { accent: '#be123c', soft: '#ffe4e6', glyph: '🖼' },
  'sports-and-fitness': { accent: '#0d9488', soft: '#ccfbf1', glyph: '🏃' },
  'home-appliances': { accent: '#1d4ed8', soft: '#dbeafe', glyph: '⚙' },
  'spiritual-divine': { accent: '#c2410c', soft: '#ffedd5', glyph: '🪔' },
};

function grid(id, stroke, opacity = 0.06) {
  return `<pattern id="${id}" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M32 0 H0 V32" fill="none" stroke="${stroke}" stroke-opacity="${opacity}"/></pattern>`;
}

function heroSvg(label, { accent, soft, glyph }) {
  const safe = label.replace(/&/g, '&amp;').replace(/"/g, "'");
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 560" role="img" aria-label="${safe}">
  <defs>
    ${grid('g', accent)}
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${soft}"/>
      <stop offset="55%" stop-color="#ffffff"/>
      <stop offset="100%" stop-color="${soft}" stop-opacity="0.35"/>
    </linearGradient>
  </defs>
  <rect width="1440" height="560" fill="url(#bg)"/>
  <rect width="1440" height="560" fill="url(#g)"/>
  <circle cx="1180" cy="280" r="160" fill="${soft}" fill-opacity="0.55"/>
  <text x="120" y="300" font-family="system-ui,sans-serif" font-size="120" fill="${accent}" fill-opacity="0.15">${glyph}</text>
  <text x="120" y="380" font-family="system-ui,sans-serif" font-size="28" font-weight="700" fill="${accent}">${safe}</text>
</svg>`;
}

function tileSvg(slug, name, { accent, soft }) {
  const safe = name.replace(/&/g, '&amp;').replace(/"/g, "'");
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 480" role="img" aria-label="${safe}">
  <defs>
    ${grid('tg', accent, 0.08)}
    <linearGradient id="tbg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#ffffff"/>
      <stop offset="100%" stop-color="${soft}"/>
    </linearGradient>
  </defs>
  <rect width="800" height="480" fill="url(#tbg)"/>
  <rect width="800" height="480" fill="url(#tg)"/>
  <rect x="48" y="48" width="704" height="8" rx="4" fill="${accent}" fill-opacity="0.35"/>
  <text x="48" y="420" font-family="system-ui,sans-serif" font-size="22" font-weight="600" fill="${accent}">${slug}</text>
</svg>`;
}

function write(filePath, content) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, content, 'utf8');
}

let files = 0;
/** Departments with dedicated premium art packs — generate-<dept>-premium-art.mjs owns these. */
const PREMIUM_ART_SKIP = new Set([
  'furniture-home-and-office',
  'kids-exclusive',
  'beds-and-mattresses',
  'home-and-living-furnishings',
  'kitchen-and-dining',
  'lighting',
  'home-decor',
  'sports-and-fitness',
  'home-appliances',
  'spiritual-divine',
  'electronics',
]);

for (const l1 of manifest.l1) {
  if (PREMIUM_ART_SKIP.has(l1.code)) {
    continue;
  }
  const palette = ACCENTS[l1.code] ?? ACCENTS['furniture-home-and-office'];
  write(path.join(root, l1.code, 'hero-bg.svg'), heroSvg(l1.name, palette));
  write(path.join(root, l1.code, 'tile-bg.svg'), tileSvg(l1.code, l1.name, palette));
  files += 2;

  const collections = manifest.nodes.filter((n) => n.level === 2 && n.parentCode === l1.code);
  for (const collection of collections) {
    write(
      path.join(root, l1.code, 'collections', `${collection.slug}-bg.svg`),
      tileSvg(collection.slug, collection.name, palette),
    );
    write(
      path.join(root, l1.code, 'collections', `${collection.slug}-hero.svg`),
      heroSvg(collection.name, palette),
    );
    files += 2;
  }
}

console.log(JSON.stringify({ ok: true, root, filesWritten: files }, null, 2));
