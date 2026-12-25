/**
 * Kids premium SVG art pack — feel-good v2 playroom panorama (Phase 6 sweep).
 * Peach + sky washes on #eaeded canvas, no baked text.
 * Overwrites only `public/assets/categories-experience/kids-exclusive/**`.
 * Run: pnpm catx:kids:art:generate
 * @see KIDS-HUB-FEEL-GOOD-REDESIGN-PLAN.md Phase 6
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outRoot = path.join(__dirname, '..', 'public', 'assets', 'categories-experience', 'kids-exclusive');

const MARKER = 'kids-premium-play';
const FEEL_GOOD_ART_MARKER = 'kids-feel-good-art-v2';
const FEEL_GOOD_TILE_MARKER = 'kids-feel-good-tile-v2';
const FEEL_GOOD_ICON_MARKER = 'kids-feel-good-icon-v2';

/** Legacy paths removed on feel-good v2 regenerate. */
const DEPRECATED_ORPHANS = ['hero-art.svg'];

const PALETTE = {
  canvas: '#eaeded',
  peach: '#ffedd5',
  peachDeep: '#fed7aa',
  sky: '#e0f2fe',
  skyDeep: '#bae6fd',
  coral: '#e8590c',
  coralDark: '#c2410c',
  cream: '#fffbeb',
  white: '#ffffff',
};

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

/** Vector vignettes in local 320×200 space (scaled in template). */
const VIGNETTES = {
  'kids-furniture': `
    <rect x="20" y="128" width="280" height="14" rx="4" fill="${PALETTE.coralDark}" opacity="0.12"/>
    <rect x="72" y="92" width="72" height="36" rx="6" fill="${PALETTE.skyDeep}" stroke="${PALETTE.coral}" stroke-width="2"/>
    <path d="M88 128v28M128 128v28" stroke="${PALETTE.coralDark}" stroke-width="4" stroke-linecap="round"/>
    <rect x="168" y="104" width="80" height="24" rx="4" fill="${PALETTE.peachDeep}" stroke="${PALETTE.coral}" stroke-width="2"/>`,
  'soft-toys': `
    <rect x="20" y="128" width="280" height="14" rx="4" fill="${PALETTE.coralDark}" opacity="0.12"/>
    <circle cx="120" cy="108" r="34" fill="${PALETTE.peachDeep}" stroke="${PALETTE.coral}" stroke-width="2.5"/>
    <circle cx="108" cy="98" r="5" fill="${PALETTE.coralDark}"/>
    <circle cx="132" cy="98" r="5" fill="${PALETTE.coralDark}"/>
    <path d="M108 118q12 10 24 0" stroke="${PALETTE.coralDark}" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    <ellipse cx="210" cy="118" rx="28" ry="22" fill="${PALETTE.sky}" stroke="${PALETTE.coral}" stroke-width="2"/>`,
  'kids-tableware': `
    <rect x="20" y="128" width="280" height="14" rx="4" fill="${PALETTE.coralDark}" opacity="0.12"/>
    <ellipse cx="120" cy="112" rx="42" ry="12" fill="${PALETTE.white}" stroke="${PALETTE.coral}" stroke-width="2.5"/>
    <path d="M168 104v28" stroke="${PALETTE.coral}" stroke-width="3" stroke-linecap="round"/>
    <rect x="176" y="96" width="36" height="28" rx="8" fill="${PALETTE.skyDeep}" stroke="${PALETTE.coral}" stroke-width="2"/>`,
  'kids-storage': `
    <rect x="20" y="128" width="280" height="14" rx="4" fill="${PALETTE.coralDark}" opacity="0.12"/>
    <rect x="88" y="88" width="96" height="40" rx="6" fill="${PALETTE.skyDeep}" stroke="${PALETTE.coral}" stroke-width="2.5"/>
    <rect x="88" y="72" width="96" height="18" rx="4" fill="${PALETTE.peachDeep}" stroke="${PALETTE.coral}" stroke-width="2"/>
    <circle cx="136" cy="108" r="6" fill="${PALETTE.coral}" opacity="0.75"/>`,
  'kids-room-decor': `
    <rect x="20" y="128" width="280" height="14" rx="4" fill="${PALETTE.coralDark}" opacity="0.12"/>
    <path d="M136 72 L148 104 H124 Z" fill="${PALETTE.coral}" opacity="0.85"/>
    <path d="M88 96c12-18 36-18 48 0" stroke="${PALETTE.skyDeep}" stroke-width="3" fill="none"/>
    <circle cx="208" cy="96" r="18" fill="${PALETTE.peachDeep}" stroke="${PALETTE.coral}" stroke-width="2"/>`,
  'baby-care': `
    <rect x="20" y="128" width="280" height="14" rx="4" fill="${PALETTE.coralDark}" opacity="0.12"/>
    <rect x="108" y="84" width="28" height="52" rx="10" fill="${PALETTE.white}" stroke="${PALETTE.coral}" stroke-width="2.5"/>
    <rect x="116" y="72" width="12" height="16" rx="4" fill="${PALETTE.skyDeep}" stroke="${PALETTE.coral}" stroke-width="2"/>
    <ellipse cx="208" cy="112" rx="24" ry="16" fill="${PALETTE.peachDeep}" stroke="${PALETTE.coral}" stroke-width="2"/>`,
  'kids-safety': `
    <rect x="20" y="128" width="280" height="14" rx="4" fill="${PALETTE.coralDark}" opacity="0.12"/>
    <rect x="88" y="80" width="96" height="48" rx="4" fill="none" stroke="${PALETTE.coral}" stroke-width="3"/>
    <path d="M104 80v48M120 80v48M136 80v48M152 80v48M168 80v48" stroke="${PALETTE.coral}" stroke-width="2" opacity="0.65"/>`,
  'kids-clothing-accessories': `
    <rect x="20" y="128" width="280" height="14" rx="4" fill="${PALETTE.coralDark}" opacity="0.12"/>
    <path d="M104 112c0-18 16-28 32-28s32 10 32 28" fill="${PALETTE.peachDeep}" stroke="${PALETTE.coral}" stroke-width="2.5"/>
    <rect x="120" y="112" width="32" height="16" rx="4" fill="${PALETTE.sky}" stroke="${PALETTE.coral}" stroke-width="2"/>
    <circle cx="208" cy="104" r="14" fill="${PALETTE.coral}" opacity="0.35"/>`,
  'learning-and-play': `
    <rect x="20" y="128" width="280" height="14" rx="4" fill="${PALETTE.coralDark}" opacity="0.12"/>
    <rect x="92" y="108" width="24" height="24" rx="4" fill="${PALETTE.coral}" opacity="0.85"/>
    <rect x="120" y="92" width="24" height="40" rx="4" fill="${PALETTE.skyDeep}" stroke="${PALETTE.coral}" stroke-width="2"/>
    <rect x="148" y="100" width="24" height="32" rx="4" fill="${PALETTE.peachDeep}" stroke="${PALETTE.coral}" stroke-width="2"/>
    <circle cx="216" cy="108" r="16" fill="${PALETTE.white}" stroke="${PALETTE.coral}" stroke-width="2"/>`,
  'kids-bedding': `
    <rect x="20" y="128" width="280" height="14" rx="4" fill="${PALETTE.coralDark}" opacity="0.12"/>
    <rect x="88" y="96" width="112" height="32" rx="8" fill="${PALETTE.skyDeep}" stroke="${PALETTE.coral}" stroke-width="2.5"/>
    <ellipse cx="120" cy="104" rx="18" ry="10" fill="${PALETTE.white}" opacity="0.7"/>
    <path d="M208 96v32" stroke="${PALETTE.peachDeep}" stroke-width="8" stroke-linecap="round"/>`,
  'snuggle-corner': `
    <rect x="20" y="128" width="280" height="14" rx="4" fill="${PALETTE.coralDark}" opacity="0.12"/>
    <ellipse cx="108" cy="112" rx="34" ry="24" fill="${PALETTE.peachDeep}" stroke="${PALETTE.coral}" stroke-width="2"/>
    <rect x="168" y="100" width="88" height="28" rx="8" fill="${PALETTE.sky}" stroke="${PALETTE.coral}" stroke-width="2"/>
    <circle cx="196" cy="108" r="10" fill="${PALETTE.white}" opacity="0.65"/>`,
  'creative-play': `
    <rect x="20" y="128" width="280" height="14" rx="4" fill="${PALETTE.coralDark}" opacity="0.12"/>
    <rect x="84" y="104" width="28" height="28" rx="5" fill="${PALETTE.coral}" opacity="0.85"/>
    <rect x="116" y="92" width="28" height="40" rx="5" fill="${PALETTE.skyDeep}" stroke="${PALETTE.coral}" stroke-width="2"/>
    <rect x="148" y="100" width="28" height="32" rx="5" fill="${PALETTE.peachDeep}" stroke="${PALETTE.coral}" stroke-width="2"/>
    <path d="M208 88v48M192 104h32" stroke="${PALETTE.coralDark}" stroke-width="3" stroke-linecap="round"/>`,
};

const HUB_TILE_VIGNETTE = `
  ${VIGNETTES['soft-toys']}
  <g transform="translate(180 -8) scale(0.55)">${VIGNETTES['learning-and-play']}</g>`;

function feelGoodArtFooter(extra = '') {
  const lines = [`<!-- ${FEEL_GOOD_ART_MARKER} -->`];
  if (extra) lines.push(`<!-- ${extra} -->`);
  return `\n  ${lines.join('\n  ')}`;
}

function feelGoodDefs(idPrefix) {
  return `
  <defs>
    <linearGradient id="${idPrefix}-room" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${PALETTE.canvas}"/>
      <stop offset="18%" stop-color="${PALETTE.peach}"/>
      <stop offset="45%" stop-color="${PALETTE.cream}"/>
      <stop offset="100%" stop-color="${PALETTE.sky}" stop-opacity="0.85"/>
    </linearGradient>
    <radialGradient id="${idPrefix}-wash" cx="0.68" cy="0.32" r="0.55">
      <stop offset="0%" stop-color="${PALETTE.skyDeep}" stop-opacity="0.45"/>
      <stop offset="100%" stop-color="${PALETTE.cream}" stop-opacity="0"/>
    </radialGradient>
    <pattern id="${idPrefix}-dots" width="32" height="32" patternUnits="userSpaceOnUse">
      <circle cx="8" cy="8" r="1.5" fill="${PALETTE.coral}" opacity="0.06"/>
    </pattern>
  </defs>`;
}

function feelGoodPlayFloor(w, h = 36) {
  return `
  <path d="M0 ${h - 20}h${w}" stroke="${PALETTE.coralDark}" stroke-width="4" opacity="0.14"/>
  <path d="M0 ${h - 8}h${w}" stroke="${PALETTE.coral}" stroke-width="3" opacity="0.28"/>`;
}

const PLAYROOM_PANORAMA = `
    <rect x="48" y="132" width="1344" height="18" rx="6" fill="${PALETTE.coralDark}" opacity="0.1"/>
    <ellipse cx="240" cy="420" rx="180" ry="28" fill="${PALETTE.peach}" opacity="0.55"/>
    <ellipse cx="720" cy="430" rx="220" ry="32" fill="${PALETTE.sky}" opacity="0.45"/>
    <ellipse cx="1180" cy="418" rx="170" ry="26" fill="${PALETTE.peachDeep}" opacity="0.5"/>
    <g transform="translate(120 180)">
      <path d="M0 180h180v48H0z" fill="${PALETTE.white}" stroke="${PALETTE.coral}" stroke-width="3" opacity="0.92"/>
      <path d="M24 180V96a16 16 0 0 1 16-16h120a16 16 0 0 1 16 16v84" fill="${PALETTE.sky}" stroke="${PALETTE.coral}" stroke-width="2.5"/>
      <path d="M12 228h156v28H12a8 8 0 0 1-8-8v-12a8 8 0 0 1 8-8z" fill="${PALETTE.coral}" opacity="0.75"/>
      <circle cx="48" cy="140" r="18" fill="${PALETTE.peachDeep}" stroke="${PALETTE.coral}" stroke-width="2"/>
    </g>
    <g transform="translate(520 160)">
      <rect x="0" y="72" width="320" height="156" rx="8" fill="${PALETTE.white}" stroke="${PALETTE.coral}" stroke-width="2.5" opacity="0.9"/>
      <rect x="24" y="96" width="64" height="64" rx="6" fill="${PALETTE.skyDeep}" stroke="${PALETTE.coral}" stroke-width="2"/>
      <rect x="104" y="96" width="64" height="64" rx="6" fill="${PALETTE.peachDeep}" stroke="${PALETTE.coral}" stroke-width="2"/>
      <rect x="184" y="96" width="64" height="64" rx="6" fill="${PALETTE.sky}" stroke="${PALETTE.coral}" stroke-width="2"/>
      <rect x="264" y="96" width="32" height="64" rx="6" fill="${PALETTE.coral}" opacity="0.35"/>
      <circle cx="52" cy="188" r="14" fill="${PALETTE.coral}" opacity="0.8"/>
      <circle cx="92" cy="188" r="14" fill="${PALETTE.skyDeep}" opacity="0.85"/>
      <circle cx="132" cy="188" r="14" fill="${PALETTE.peachDeep}" opacity="0.9"/>
    </g>
    <g transform="translate(980 190)">
      <path d="M0 160h220v68H0z" fill="${PALETTE.peachDeep}" stroke="${PALETTE.coral}" stroke-width="2.5" opacity="0.85"/>
      <path d="M28 160V88a12 12 0 0 1 12-12h140a12 12 0 0 1 12 12v72" fill="${PALETTE.white}" stroke="${PALETTE.coral}" stroke-width="2"/>
      <rect x="48" y="108" width="124" height="12" rx="3" fill="${PALETTE.sky}" opacity="0.7"/>
      <rect x="48" y="128" width="96" height="10" rx="3" fill="${PALETTE.peach}" opacity="0.8"/>
      <circle cx="180" cy="72" r="22" fill="${PALETTE.coral}" opacity="0.25"/>
    </g>`;

function feelGoodHubBannerSvg() {
  const W = 1440;
  const H = 560;
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Kids exclusive playroom">
  ${feelGoodDefs('hero')}
  <rect width="${W}" height="${H}" fill="url(#hero-room)"/>
  <rect width="${W}" height="${H}" fill="url(#hero-dots)"/>
  <circle cx="320" cy="120" r="260" fill="url(#hero-wash)" opacity="0.85"/>
  <circle cx="1120" cy="140" r="280" fill="url(#hero-wash)" opacity="0.65"/>
  <g id="${MARKER}" data-kids-premium-art="v1" data-kids-feel-good-art-v2="playroom-panorama" data-collection="hub">
    ${PLAYROOM_PANORAMA}
  </g>${feelGoodArtFooter('playroom-panorama-v2')}
</svg>`;
}

function feelGoodHubTileSvg() {
  const W = 800;
  const H = 480;
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-hidden="true">
  ${feelGoodDefs('hub-tile')}
  <rect width="${W}" height="${H}" fill="url(#hub-tile-room)"/>
  <rect width="${W}" height="${H}" fill="url(#hub-tile-dots)"/>
  <circle cx="640" cy="96" r="180" fill="url(#hub-tile-wash)" opacity="0.6"/>
  <g transform="translate(0 ${H - 36})">${feelGoodPlayFloor(W, 36)}</g>
  <g id="${MARKER}" data-kids-premium-art="v1" data-kids-feel-good-art-v2="hub-tile" data-collection="hub-tile">
    <g transform="translate(120 88) scale(0.92)">${HUB_TILE_VIGNETTE}</g>
  </g>${feelGoodArtFooter(FEEL_GOOD_TILE_MARKER)}
</svg>`;
}

function feelGoodCollectionHeroSvg(slug, inner) {
  const W = 1440;
  const H = 560;
  const id = `hero-${slug}`;
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-hidden="true">
  ${feelGoodDefs(id)}
  <rect width="${W}" height="${H}" fill="url(#${id}-room)"/>
  <rect width="${W}" height="${H}" fill="url(#${id}-dots)"/>
  <circle cx="${W - 280}" cy="120" r="220" fill="url(#${id}-wash)" opacity="0.65"/>
  <g transform="translate(0 ${H - 48})">${feelGoodPlayFloor(W, 48)}</g>
  <g id="${MARKER}" data-kids-premium-art="v1" data-kids-feel-good-art-v2="collection-chapter-hero" data-collection="${slug}">
    <g transform="translate(760 90) scale(1.35)">
      ${inner}
    </g>
  </g>${feelGoodArtFooter()}
</svg>`;
}

function feelGoodTileSvg(slug, inner) {
  const W = 800;
  const H = 480;
  const id = `tile-${slug}`;
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-hidden="true">
  ${feelGoodDefs(id)}
  <rect width="${W}" height="${H}" fill="url(#${id}-room)"/>
  <rect width="${W}" height="${H}" fill="url(#${id}-dots)"/>
  <circle cx="640" cy="80" r="160" fill="url(#${id}-wash)" opacity="0.55"/>
  <g transform="translate(0 ${H - 36})">${feelGoodPlayFloor(W, 36)}</g>
  <g id="${MARKER}" data-kids-premium-art="v1" data-kids-feel-good-art-v2="collection-chapter-tile" data-collection="${slug}">
    <g transform="translate(180 70) scale(1.2)">
      ${inner}
    </g>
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
  <line x1="${W / 2}" y1="24" x2="${W / 2}" y2="${H - 24}" stroke="${PALETTE.coralDark}" stroke-width="4" opacity="0.18"/>
  <g id="${MARKER}" data-kids-premium-art="v1" data-kids-feel-good-art-v2="story-spread-spotlight" data-collection="${slug}">
    <g transform="translate(180 72) scale(1.05)">
      ${inner}
    </g>
  </g>${feelGoodArtFooter()}
</svg>`;
}

function speechBubbleIconSvg(slug, inner) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 140" role="img" aria-hidden="true">
  <rect width="120" height="140" rx="8" fill="${PALETTE.peach}" opacity="0.25"/>
  <path d="M16 28 Q60 10 104 28 V92 Q60 110 16 92 Z" fill="${PALETTE.white}" stroke="${PALETTE.coral}" stroke-width="2" opacity="0.96"/>
  <path d="M48 92 L60 112 L72 92 Z" fill="${PALETTE.white}" stroke="${PALETTE.coral}" stroke-width="2" stroke-linejoin="round"/>
  <g id="${MARKER}" data-kids-premium-art="v1" data-kids-feel-good-art-v2="speech-bubble-icon" data-collection="${slug}">
    <g transform="translate(16 36) scale(0.28)">
      ${inner}
    </g>
  </g>${feelGoodArtFooter(FEEL_GOOD_ICON_MARKER)}
</svg>`;
}

function write(relPath, content) {
  const full = path.join(outRoot, relPath);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, content, 'utf8');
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

fs.mkdirSync(outRoot, { recursive: true });

const orphansRemoved = removeDeprecatedOrphans();

let files = 0;
write('hero-bg.svg', feelGoodHubBannerSvg());
write('tile-bg.svg', feelGoodHubTileSvg());
write('hero-spot-snuggle-corner.svg', heroSpotSvg('snuggle-corner', VIGNETTES['snuggle-corner']));
write('hero-spot-creative-play.svg', heroSpotSvg('creative-play', VIGNETTES['creative-play']));
files += 4;

for (const slug of SLUGS) {
  const inner = VIGNETTES[slug];
  write(`collections/${slug}-hero.svg`, feelGoodCollectionHeroSvg(slug, inner));
  write(`collections/${slug}-bg.svg`, feelGoodTileSvg(slug, inner));
  write(`collections/${slug}-icon.svg`, speechBubbleIconSvg(slug, inner));
  files += 3;
}

console.log(
  JSON.stringify(
    {
      ok: true,
      phase: 'kids-feel-good-art-v2',
      pack: 'kids-exclusive',
      feelGoodArt: FEEL_GOOD_ART_MARKER,
      feelGoodTile: FEEL_GOOD_TILE_MARKER,
      feelGoodIcon: FEEL_GOOD_ICON_MARKER,
      heroBg: 'playroom-panorama',
      heroSpots: ['hero-spot-snuggle-corner.svg', 'hero-spot-creative-play.svg'],
      slugs: SLUGS,
      filesWritten: files,
      orphansRemoved,
      marker: MARKER,
    },
    null,
    2,
  ),
);
