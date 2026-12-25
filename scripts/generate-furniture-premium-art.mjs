/**
 * Furniture premium SVG art pack — feel-good v2 open-plan rooms.
 * Honey wood washes on #eaeded canvas, no baked text on feel-good assets.
 * Overwrites only `public/assets/categories-experience/furniture-home-and-office/**`.
 * Run: pnpm catx:furniture:art:generate
 * @see FURNITURE-HUB-FEEL-GOOD-REDESIGN-PLAN.md Phase 6
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outRoot = path.join(__dirname, '..', 'public', 'assets', 'categories-experience', 'furniture-home-and-office');

const MARKER = 'furniture-premium-vignette';
const FEEL_GOOD_ART_MARKER = 'furniture-feel-good-art-v2';
const FEEL_GOOD_TILE_MARKER = 'furniture-feel-good-tile-v2';
const FEEL_GOOD_ICON_MARKER = 'furniture-feel-good-icon-v2';

/** Legacy paths removed on feel-good v2 regenerate — keep empty unless deprecating. */
const DEPRECATED_ORPHANS = [];

const PALETTE = {
  canvas: '#eaeded',
  accent: '#b45309',
  accentDark: '#92400e',
  soft: '#fef3c7',
  softDeep: '#fde68a',
  wood: '#d97706',
  floor: '#e7e5e4',
  ink: '#44403c',
  white: '#ffffff',
};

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

const LABELS = {
  sofas: 'Sofas',
  seating: 'Seating',
  tables: 'Tables',
  'tv-units': 'TV Units',
  wardrobes: 'Wardrobes',
  'cabinets-and-storage': 'Cabinets & Storage',
  'office-furniture': 'Office Furniture',
  'outdoor-furniture': 'Outdoor Furniture',
  'entryway-furniture': 'Entryway Furniture',
  'furniture-accessories': 'Furniture Accessories',
};

/** Vector vignettes in local 320×200 space (scaled in template). */
const VIGNETTES = {
  sofas: `
    <rect x="20" y="118" width="280" height="14" rx="4" fill="${PALETTE.accentDark}" opacity="0.12"/>
    <path d="M40 118V92a12 12 0 0 1 12-12h216a12 12 0 0 1 12 12v26" fill="${PALETTE.softDeep}" stroke="${PALETTE.accent}" stroke-width="3" stroke-linejoin="round"/>
    <path d="M28 118h264v28H28a8 8 0 0 1-8-8v-12a8 8 0 0 1 8-8z" fill="${PALETTE.accent}" opacity="0.85"/>
    <path d="M48 146v18M272 146v18" stroke="${PALETTE.accentDark}" stroke-width="4" stroke-linecap="round"/>
    <rect x="72" y="98" width="176" height="20" rx="6" fill="${PALETTE.white}" opacity="0.35"/>`,
  seating: `
    <rect x="20" y="118" width="280" height="14" rx="4" fill="${PALETTE.accentDark}" opacity="0.12"/>
    <path d="M108 118V78c0-8 6-14 14-14h76c8 0 14 6 14 14v40" fill="${PALETTE.softDeep}" stroke="${PALETTE.accent}" stroke-width="3"/>
    <path d="M96 118h128v36H96a10 10 0 0 1-10-10v-16a10 10 0 0 1 10-10z" fill="${PALETTE.accent}" opacity="0.9"/>
    <path d="M100 154v20M220 154v20" stroke="${PALETTE.accentDark}" stroke-width="4" stroke-linecap="round"/>`,
  tables: `
    <rect x="20" y="128" width="280" height="14" rx="4" fill="${PALETTE.accentDark}" opacity="0.12"/>
    <ellipse cx="160" cy="108" rx="120" ry="18" fill="${PALETTE.softDeep}" stroke="${PALETTE.accent}" stroke-width="3"/>
    <path d="M72 126v52M248 126v52" stroke="${PALETTE.accentDark}" stroke-width="5" stroke-linecap="round"/>
    <path d="M120 126v68M200 126v68" stroke="${PALETTE.wood}" stroke-width="4" stroke-linecap="round" opacity="0.7"/>`,
  'tv-units': `
    <rect x="20" y="128" width="280" height="14" rx="4" fill="${PALETTE.accentDark}" opacity="0.12"/>
    <rect x="48" y="72" width="224" height="56" rx="6" fill="${PALETTE.ink}" opacity="0.85"/>
    <rect x="56" y="80" width="208" height="40" rx="2" fill="${PALETTE.accentDark}" opacity="0.4"/>
    <rect x="40" y="128" width="240" height="32" rx="4" fill="${PALETTE.accent}" opacity="0.75"/>
    <rect x="56" y="136" width="48" height="16" rx="2" fill="${PALETTE.white}" opacity="0.25"/>
    <rect x="112" y="136" width="64" height="16" rx="2" fill="${PALETTE.white}" opacity="0.18"/>`,
  wardrobes: `
    <rect x="20" y="128" width="280" height="14" rx="4" fill="${PALETTE.accentDark}" opacity="0.12"/>
    <rect x="72" y="48" width="176" height="80" rx="4" fill="${PALETTE.softDeep}" stroke="${PALETTE.accent}" stroke-width="3"/>
    <line x1="160" y1="48" x2="160" y2="128" stroke="${PALETTE.accent}" stroke-width="2"/>
    <circle cx="150" cy="88" r="4" fill="${PALETTE.accentDark}"/>
    <circle cx="170" cy="88" r="4" fill="${PALETTE.accentDark}"/>
    <rect x="72" y="128" width="176" height="8" fill="${PALETTE.accentDark}" opacity="0.35"/>`,
  'cabinets-and-storage': `
    <rect x="20" y="128" width="280" height="14" rx="4" fill="${PALETTE.accentDark}" opacity="0.12"/>
    <rect x="56" y="52" width="88" height="76" rx="3" fill="${PALETTE.accent}" opacity="0.7"/>
    <rect x="152" y="52" width="112" height="36" rx="3" fill="${PALETTE.softDeep}" stroke="${PALETTE.accent}" stroke-width="2"/>
    <rect x="152" y="92" width="112" height="36" rx="3" fill="${PALETTE.softDeep}" stroke="${PALETTE.accent}" stroke-width="2"/>
    <line x1="72" y1="68" x2="128" y2="68" stroke="${PALETTE.white}" stroke-width="2" opacity="0.35"/>
    <line x1="72" y1="88" x2="128" y2="88" stroke="${PALETTE.white}" stroke-width="2" opacity="0.35"/>`,
  'office-furniture': `
    <rect x="20" y="128" width="280" height="14" rx="4" fill="${PALETTE.accentDark}" opacity="0.12"/>
    <rect x="48" y="88" width="160" height="12" rx="2" fill="${PALETTE.accent}" opacity="0.85"/>
    <path d="M56 100v28M200 100v28" stroke="${PALETTE.accentDark}" stroke-width="4" stroke-linecap="round"/>
    <path d="M220 118V92a8 8 0 0 1 8-8h24a8 8 0 0 1 8 8v26" fill="${PALETTE.softDeep}" stroke="${PALETTE.accent}" stroke-width="2"/>
    <path d="M212 118h48v24h-48a6 6 0 0 1-6-6v-12a6 6 0 0 1 6-6z" fill="${PALETTE.accent}" opacity="0.8"/>
    <path d="M228 142v16M244 142v16" stroke="${PALETTE.accentDark}" stroke-width="3" stroke-linecap="round"/>`,
  'outdoor-furniture': `
    <rect x="20" y="128" width="280" height="14" rx="4" fill="${PALETTE.accentDark}" opacity="0.12"/>
    <path d="M60 128V96l40-28 40 28v32" fill="none" stroke="${PALETTE.accent}" stroke-width="2" opacity="0.5"/>
    <path d="M72 128h176l-20-52H92z" fill="${PALETTE.softDeep}" stroke="${PALETTE.accent}" stroke-width="2"/>
    <path d="M88 128v36M232 128v36" stroke="${PALETTE.wood}" stroke-width="4" stroke-linecap="round"/>
    <circle cx="248" cy="64" r="22" fill="${PALETTE.softDeep}" stroke="${PALETTE.wood}" stroke-width="2" opacity="0.8"/>`,
  'entryway-furniture': `
    <rect x="20" y="128" width="280" height="14" rx="4" fill="${PALETTE.accentDark}" opacity="0.12"/>
    <rect x="64" y="56" width="192" height="72" rx="4" fill="${PALETTE.accent}" opacity="0.65"/>
    <rect x="80" y="72" width="48" height="40" rx="2" fill="${PALETTE.white}" opacity="0.2"/>
    <rect x="200" y="48" width="40" height="80" rx="20" fill="${PALETTE.softDeep}" stroke="${PALETTE.accent}" stroke-width="2"/>
    <rect x="48" y="128" width="224" height="20" rx="3" fill="${PALETTE.accentDark}" opacity="0.4"/>`,
  'furniture-accessories': `
    <rect x="20" y="128" width="280" height="14" rx="4" fill="${PALETTE.accentDark}" opacity="0.12"/>
    <path d="M140 48v52" stroke="${PALETTE.accentDark}" stroke-width="3" stroke-linecap="round"/>
    <path d="M116 100h48l-12-28h-24z" fill="${PALETTE.accent}" opacity="0.85"/>
    <ellipse cx="160" cy="112" rx="36" ry="14" fill="${PALETTE.softDeep}" stroke="${PALETTE.accent}" stroke-width="2"/>
    <rect x="200" y="96" width="56" height="32" rx="6" fill="${PALETTE.softDeep}" stroke="${PALETTE.accent}" stroke-width="2"/>`,
};

const HUB_VIGNETTE = `
    <rect x="20" y="118" width="280" height="14" rx="4" fill="${PALETTE.accentDark}" opacity="0.12"/>
    <path d="M32 118V96a10 10 0 0 1 10-10h120a10 10 0 0 1 10 10v22" fill="${PALETTE.softDeep}" stroke="${PALETTE.accent}" stroke-width="2.5"/>
    <path d="M24 118h148v22H24a6 6 0 0 1-6-6v-10a6 6 0 0 1 6-6z" fill="${PALETTE.accent}" opacity="0.75"/>
    <rect x="188" y="88" width="100" height="10" rx="2" fill="${PALETTE.accent}" opacity="0.8"/>
    <path d="M196 98v26M280 98v26" stroke="${PALETTE.accentDark}" stroke-width="3" stroke-linecap="round"/>
    <rect x="188" y="72" width="72" height="48" rx="3" fill="${PALETTE.softDeep}" stroke="${PALETTE.accent}" stroke-width="2" opacity="0.9"/>`;

function esc(text) {
  return text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
}

function feelGoodArtFooter(extra = '') {
  const lines = [`<!-- ${FEEL_GOOD_ART_MARKER} -->`];
  if (extra) lines.push(`<!-- ${extra} -->`);
  return `\n  ${lines.join('\n  ')}`;
}

function feelGoodDefs(idPrefix) {
  return `
  <defs>
    <linearGradient id="${idPrefix}-room" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${PALETTE.soft}"/>
      <stop offset="42%" stop-color="${PALETTE.canvas}"/>
      <stop offset="100%" stop-color="${PALETTE.floor}" stop-opacity="0.85"/>
    </linearGradient>
    <radialGradient id="${idPrefix}-wash" cx="0.72" cy="0.38" r="0.55">
      <stop offset="0%" stop-color="${PALETTE.softDeep}" stop-opacity="0.55"/>
      <stop offset="100%" stop-color="${PALETTE.canvas}" stop-opacity="0"/>
    </radialGradient>
    <pattern id="${idPrefix}-plank" width="48" height="48" patternUnits="userSpaceOnUse">
      <path d="M48 0H0V48" fill="none" stroke="${PALETTE.accent}" stroke-opacity="0.04"/>
    </pattern>
  </defs>`;
}

function feelGoodRoomGrid(w, h) {
  const cols = Math.floor(w / 96);
  const rows = Math.floor(h / 96);
  const vLines = Array.from({ length: cols }, (_, i) => `<path d="M${(i + 1) * 96} 0V${h}"/>`).join('');
  const hLines = Array.from({ length: rows }, (_, i) => `<path d="M0 ${(i + 1) * 96}H${w}"/>`).join('');
  return `
  <g stroke="${PALETTE.accent}" stroke-width="1" opacity="0.04">
    ${vLines}
    ${hLines}
  </g>`;
}

function feelGoodBaseboard(w, h = 48) {
  return `
  <path d="M0 ${h - 24}h${w}" stroke="${PALETTE.accentDark}" stroke-width="5" opacity="0.35"/>
  <path d="M0 ${h - 8}h${w}" stroke="${PALETTE.accent}" stroke-width="4" opacity="0.45"/>`;
}

function feelGoodHubBannerSvg() {
  const W = 1440;
  const H = 560;
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Furniture home and office">
  ${feelGoodDefs('hero')}
  <rect width="${W}" height="${H}" fill="url(#hero-room)"/>
  <rect width="${W}" height="${H}" fill="url(#hero-plank)"/>
  <circle cx="260" cy="140" r="280" fill="url(#hero-wash)" opacity="0.85"/>
  <circle cx="1180" cy="160" r="300" fill="url(#hero-wash)" opacity="0.65"/>
  <ellipse cx="720" cy="470" rx="520" ry="62" fill="${PALETTE.soft}" opacity="0.35"/>
  <g id="${MARKER}" data-furniture-premium-art="v1" data-furniture-feel-good-art-v2="open-plan-room-panorama" data-collection="hub">
    <g transform="translate(420 96) scale(1.08)">${HUB_VIGNETTE}</g>
  </g>${feelGoodArtFooter()}
</svg>`;
}

function feelGoodCollectionHeroSvg(label, slug, inner) {
  const safe = esc(label);
  const W = 1440;
  const H = 560;
  const id = `hero-${slug}`;
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${safe}">
  ${feelGoodDefs(id)}
  <rect width="${W}" height="${H}" fill="url(#${id}-room)"/>
  ${feelGoodRoomGrid(W, H)}
  <circle cx="${W - 280}" cy="120" r="240" fill="url(#${id}-wash)" opacity="0.65"/>
  <ellipse cx="720" cy="480" rx="420" ry="64" fill="${PALETTE.soft}" opacity="0.35"/>
  <g transform="translate(0 ${H - 48})">${feelGoodBaseboard(W, 48)}</g>
  <g id="${MARKER}" data-furniture-premium-art="v1" data-furniture-feel-good-art-v2="collection-chapter-hero" data-collection="${slug}">
    <g transform="translate(760 90) scale(1.35)">
      ${inner}
    </g>
  </g>${feelGoodArtFooter()}
</svg>`;
}

function feelGoodTileSvg(label, slug, inner) {
  const safe = esc(label);
  const W = 800;
  const H = 480;
  const id = `tile-${slug}`;
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${safe}">
  ${feelGoodDefs(id)}
  <rect width="${W}" height="${H}" fill="url(#${id}-room)"/>
  ${feelGoodRoomGrid(W, H)}
  <circle cx="640" cy="80" r="160" fill="url(#${id}-wash)" opacity="0.55"/>
  <g transform="translate(0 ${H - 36})">${feelGoodBaseboard(W, 36)}</g>
  <g id="${MARKER}" data-furniture-premium-art="v1" data-furniture-feel-good-art-v2="collection-chapter-tile" data-collection="${slug}">
    <g transform="translate(180 70) scale(1.2)">
      ${inner}
    </g>
  </g>${feelGoodArtFooter(FEEL_GOOD_TILE_MARKER)}
</svg>`;
}

function feelGoodHubTileSvg() {
  const W = 800;
  const H = 480;
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Furniture collections">
  ${feelGoodDefs('hub-tile')}
  <rect width="${W}" height="${H}" fill="url(#hub-tile-room)"/>
  ${feelGoodRoomGrid(W, H)}
  <circle cx="640" cy="96" r="180" fill="url(#hub-tile-wash)" opacity="0.6"/>
  <g transform="translate(0 ${H - 36})">${feelGoodBaseboard(W, 36)}</g>
  <g id="${MARKER}" data-furniture-premium-art="v1" data-furniture-feel-good-art-v2="hub-tile" data-collection="hub-tile">
    <g transform="translate(120 88) scale(0.92)">${HUB_VIGNETTE}</g>
  </g>${feelGoodArtFooter(FEEL_GOOD_TILE_MARKER)}
</svg>`;
}

function heroSpotSvg(slug, inner) {
  const W = 800;
  const H = 450;
  const id = `spot-${slug}`;
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-hidden="true">
  ${feelGoodDefs(id)}
  <rect width="${W}" height="${H}" fill="url(#${id}-room)"/>
  ${feelGoodRoomGrid(W, H)}
  <g id="${MARKER}" data-furniture-premium-art="v1" data-furniture-feel-good-art-v2="room-band-spotlight" data-collection="${slug}">
    <g transform="translate(180 72) scale(1.05)">
      ${inner}
    </g>
  </g>
  <g transform="translate(0 ${H - 32})">${feelGoodBaseboard(W, 32)}</g>${feelGoodArtFooter()}
</svg>`;
}

function chapterIconSvg(slug, inner) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 140" role="img" aria-hidden="true">
  <rect width="120" height="140" rx="8" fill="${PALETTE.soft}" opacity="0.35"/>
  <path d="M8 38 Q60 8 112 38 V132 H8 Z" fill="${PALETTE.white}" stroke="${PALETTE.accent}" stroke-width="2" opacity="0.95"/>
  <line x1="8" y1="38" x2="8" y2="132" stroke="${PALETTE.accentDark}" stroke-width="3"/>
  <line x1="112" y1="38" x2="112" y2="132" stroke="${PALETTE.accentDark}" stroke-width="3"/>
  <g id="${MARKER}" data-furniture-premium-art="v1" data-furniture-feel-good-art-v2="doorway-portal-icon" data-collection="${slug}">
    <g transform="translate(16 52) scale(0.28)">
      ${inner}
    </g>
  </g>${feelGoodArtFooter(FEEL_GOOD_ICON_MARKER)}
</svg>`;
}

function write(rel, content) {
  const filePath = path.join(outRoot, rel);
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, content, 'utf8');
}

function removeDeprecatedOrphans() {
  const removed = [];
  for (const rel of DEPRECATED_ORPHANS) {
    const filePath = path.join(outRoot, rel);
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
      removed.push(rel);
    }
  }
  return removed;
}

const orphansRemoved = removeDeprecatedOrphans();

let files = 0;
write('hero-bg.svg', feelGoodHubBannerSvg());
write('tile-bg.svg', feelGoodHubTileSvg());
write('hero-spot-living-zone.svg', heroSpotSvg('living-zone', VIGNETTES.sofas));
write('hero-spot-work-zone.svg', heroSpotSvg('work-zone', VIGNETTES['office-furniture']));
files += 4;

for (const slug of SLUGS) {
  const label = LABELS[slug];
  const inner = VIGNETTES[slug];
  write(`collections/${slug}-hero.svg`, feelGoodCollectionHeroSvg(label, slug, inner));
  write(`collections/${slug}-bg.svg`, feelGoodTileSvg(label, slug, inner));
  write(`collections/${slug}-icon.svg`, chapterIconSvg(slug, inner));
  files += 3;
}

console.log(
  JSON.stringify(
    {
      ok: true,
      phase: 'furniture-feel-good-art-v2',
      feelGoodArt: FEEL_GOOD_ART_MARKER,
      feelGoodTile: FEEL_GOOD_TILE_MARKER,
      feelGoodIcon: FEEL_GOOD_ICON_MARKER,
      root: outRoot,
      filesWritten: files,
      marker: MARKER,
      orphansRemoved,
      heroBg: 'open-plan-room-panorama',
      heroSpots: ['hero-spot-living-zone.svg', 'hero-spot-work-zone.svg'],
      slugs: SLUGS,
    },
    null,
    2,
  ),
);
