/**
 * Find Your Offers L1 + subsection placeholder art (OP3–OP8).
 * Run: node scripts/generate-offer-l1-art.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..', 'public', 'assets', 'offers');
const manifestPath = path.join(__dirname, '..', 'src', 'features', 'offers', 'offers-v1.manifest.json');
const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));

const ACCENTS = {
  'todays-deals': { accent: '#e11d48', soft: '#ffe4e6', glyph: '⚡' },
  'best-sellers': { accent: '#d97706', soft: '#fef3c7', glyph: '★' },
  'new-on-eythal': { accent: '#0891b2', soft: '#cffafe', glyph: '✦' },
  'member-offers': { accent: '#4f46e5', soft: '#eef2ff', glyph: '◆' },
  clearance: { accent: '#ea580c', soft: '#ffedd5', glyph: '↓' },
  'bundle-save': { accent: '#059669', soft: '#d1fae5', glyph: '⊞' },
};

function grid(id, stroke, opacity = 0.06) {
  return `<pattern id="${id}" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M32 0 H0 V32" fill="none" stroke="${stroke}" stroke-opacity="${opacity}"/></pattern>`;
}

function heroSvg(l1Code, label, { accent, soft, glyph }) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 560" role="img" aria-label="${label}">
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
  <text x="120" y="380" font-family="system-ui,sans-serif" font-size="28" font-weight="700" fill="${accent}">${label}</text>
</svg>`;
}

function tileSvg(l1Code, slug, name, { accent, soft }) {
  const safe = name.replace(/"/g, "'");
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
for (const l1 of manifest.l1) {
  const palette = ACCENTS[l1.code] ?? ACCENTS['todays-deals'];
  write(path.join(root, l1.code, 'hero-bg.svg'), heroSvg(l1.code, l1.name, palette));
  write(path.join(root, l1.code, 'pillar-bg.svg'), heroSvg(l1.code, l1.name, palette));
  files += 2;

  const subs = manifest.nodes.filter((n) => n.level === 2 && n.parentCode === l1.code);
  for (const sub of subs) {
    write(
      path.join(root, l1.code, 'subsections', `${sub.slug}-bg.svg`),
      tileSvg(l1.code, sub.slug, sub.name, palette),
    );
    write(
      path.join(root, l1.code, 'subsections', `${sub.slug}-hero.svg`),
      heroSvg(l1.code, sub.name, palette),
    );
    files += 2;
  }
}

write(
  path.join(root, 'program', 'hero-bg.svg'),
  heroSvg('program', 'Find Your Offers', { accent: '#0a5aa8', soft: '#dbeafe', glyph: '✦' }),
);
files += 1;

console.log(JSON.stringify({ ok: true, root, filesWritten: files }, null, 2));
