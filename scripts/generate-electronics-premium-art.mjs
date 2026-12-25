/**
 * Electronics premium SVG art pack — feel-good v2 connected desk.
 * Bright sky-white desk washes, cyan signal accents, no baked text.
 * Overwrites only `public/assets/categories-experience/electronics/**`.
 * Run: pnpm catx:electronics:art:generate
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outRoot = path.join(__dirname, '..', 'public', 'assets', 'categories-experience', 'electronics');

const MARKER = 'electronics-premium-pulse';
const FEEL_GOOD_ART_MARKER = 'electronics-feel-good-art-v2';
const FEEL_GOOD_TILE_MARKER = 'electronics-feel-good-tile-v2';
const FEEL_GOOD_ICON_MARKER = 'electronics-feel-good-icon-v2';

/** Legacy paths removed on feel-good v2 regenerate — keep empty unless deprecating. */
const DEPRECATED_ORPHANS = [];

const TW = {
  canvas: '#f8fafc',
  desk: '#eef2f6',
  deskDeep: '#e2e8f0',
  sky: '#0284c7',
  skySoft: '#e0f2fe',
  skyPale: '#f0f9ff',
  slate: '#64748b',
  steel: '#94a3b8',
  white: '#ffffff',
  screen: '#bae6fd',
  glow: '#67e8f9',
  trace: '#155e75',
};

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

const LABELS = {
  televisions: 'Televisions',
  'home-theatre': 'Home Theatre',
  monitors: 'Monitors',
  'mobile-phones': 'Mobile Phones',
  tablets: 'Tablets',
  'headphones-and-earphones': 'Headphones & Earphones',
  speakers: 'Speakers',
  cameras: 'Cameras',
  wearables: 'Wearables',
  'computer-accessories': 'Computer Accessories',
};

function esc(s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function feelGoodArtFooter(extra = '') {
  const lines = [`<!-- ${FEEL_GOOD_ART_MARKER} -->`];
  if (extra) lines.push(`<!-- ${extra} -->`);
  return `\n  ${lines.join('\n  ')}`;
}

function feelGoodDefs(idPrefix) {
  return `
  <defs>
    <linearGradient id="${idPrefix}-desk" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${TW.skyPale}"/>
      <stop offset="48%" stop-color="${TW.canvas}"/>
      <stop offset="100%" stop-color="${TW.desk}"/>
    </linearGradient>
    <linearGradient id="${idPrefix}-screen" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${TW.screen}" stop-opacity="0.95"/>
      <stop offset="55%" stop-color="${TW.sky}" stop-opacity="0.55"/>
      <stop offset="100%" stop-color="${TW.skySoft}" stop-opacity="0.85"/>
    </linearGradient>
    <radialGradient id="${idPrefix}-wash" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0%" stop-color="${TW.sky}" stop-opacity="0.18"/>
      <stop offset="55%" stop-color="${TW.sky}" stop-opacity="0.06"/>
      <stop offset="100%" stop-color="${TW.sky}" stop-opacity="0"/>
    </radialGradient>
  </defs>`;
}

function feelGoodSignalGrid(w, h) {
  const cols = Math.floor(w / 88);
  const rows = Math.floor(h / 88);
  const vLines = Array.from({ length: cols }, (_, i) => `<path d="M${(i + 1) * 88} 0V${h}"/>`).join('');
  const hLines = Array.from({ length: rows }, (_, i) => `<path d="M0 ${(i + 1) * 88}H${w}"/>`).join('');
  return `
  <g stroke="${TW.sky}" stroke-width="1" opacity="0.05">
    ${vLines}
    ${hLines}
  </g>`;
}

function feelGoodDeskShelfLine(w, h = 48) {
  return `
  <path d="M0 ${h - 28}h${w}" stroke="${TW.deskDeep}" stroke-width="5"/>
  <path d="M0 ${h - 8}h${w}" stroke="${TW.sky}" stroke-width="4" opacity="0.45"/>`;
}

/** Bright connected-desk flat-lay — phone, buds, watch, monitor edge on sky-white surface. */
function feelGoodConnectedDeskScene() {
  return `
    <ellipse cx="360" cy="248" rx="320" ry="42" fill="${TW.deskDeep}" opacity="0.35"/>
    <rect x="72" y="118" width="520" height="148" rx="18" fill="${TW.desk}" stroke="${TW.steel}" stroke-width="2.4" opacity="0.92"/>
    <rect x="96" y="138" width="118" height="188" rx="14" fill="${TW.white}" stroke="${TW.slate}" stroke-width="3"/>
    <rect x="106" y="152" width="98" height="148" rx="8" fill="${TW.screen}"/>
    <circle cx="155" cy="312" r="5" fill="${TW.sky}" opacity="0.75"/>
    <rect x="248" y="168" width="92" height="58" rx="12" fill="${TW.white}" stroke="${TW.slate}" stroke-width="2.8"/>
    <ellipse cx="272" cy="198" rx="12" ry="16" fill="${TW.skySoft}" stroke="${TW.sky}" stroke-width="2.2"/>
    <ellipse cx="316" cy="198" rx="12" ry="16" fill="${TW.skySoft}" stroke="${TW.sky}" stroke-width="2.2"/>
    <rect x="368" y="176" width="72" height="88" rx="16" fill="${TW.white}" stroke="${TW.slate}" stroke-width="3"/>
    <rect x="380" y="188" width="48" height="56" rx="10" fill="${TW.screen}"/>
    <path d="M392 214h24M392 226h16" stroke="${TW.glow}" stroke-width="2.4" stroke-linecap="round" opacity="0.65"/>
    <path d="M452 132v124" stroke="${TW.steel}" stroke-width="4"/>
    <rect x="452" y="132" width="132" height="92" rx="8" fill="${TW.white}" stroke="${TW.slate}" stroke-width="3"/>
    <rect x="462" y="142" width="112" height="72" rx="4" fill="${TW.screen}"/>
    <path d="M472 162h72M472 178h48" stroke="${TW.glow}" stroke-width="2.6" stroke-linecap="round" opacity="0.55"/>
    <circle cx="118" cy="156" r="7" fill="${TW.sky}" opacity="0.55"/>
    <circle cx="548" cy="248" r="6" fill="${TW.sky}" opacity="0.45"/>`;
}

/** Device vignettes — 320×220 local space, bright desk silhouettes with sky screens. */
const VIGNETTES = {
  televisions: `
    <rect x="60" y="46" width="200" height="118" rx="8" fill="${TW.white}" stroke="${TW.sky}" stroke-width="3"/>
    <rect x="70" y="56" width="180" height="98" rx="4" fill="${TW.screen}"/>
    <path d="M138 164v18M182 164v18" stroke="${TW.steel}" stroke-width="5"/>
    <path d="M118 186h84" stroke="${TW.steel}" stroke-width="6" stroke-linecap="round"/>
    <circle cx="60" cy="46" r="4" fill="${TW.glow}"/>
    <circle cx="260" cy="164" r="4" fill="${TW.sky}"/>`,
  'home-theatre': `
    <rect x="88" y="52" width="144" height="86" rx="6" fill="${TW.white}" stroke="${TW.sky}" stroke-width="2.6"/>
    <rect x="96" y="60" width="128" height="70" rx="3" fill="${TW.screen}"/>
    <rect x="72" y="152" width="176" height="20" rx="6" fill="${TW.skyPale}" stroke="${TW.glow}" stroke-width="2.4"/>
    <circle cx="96" cy="162" r="5" fill="${TW.sky}"/>
    <circle cx="224" cy="162" r="5" fill="${TW.sky}"/>
    <rect x="36" y="120" width="26" height="58" rx="4" fill="${TW.white}" stroke="${TW.steel}" stroke-width="2.4"/>
    <circle cx="49" cy="140" r="7" fill="none" stroke="${TW.glow}" stroke-width="2"/>
    <circle cx="49" cy="162" r="9" fill="none" stroke="${TW.sky}" stroke-width="2"/>
    <rect x="258" y="120" width="26" height="58" rx="4" fill="${TW.white}" stroke="${TW.steel}" stroke-width="2.4"/>
    <circle cx="271" cy="140" r="7" fill="none" stroke="${TW.glow}" stroke-width="2"/>
    <circle cx="271" cy="162" r="9" fill="none" stroke="${TW.sky}" stroke-width="2"/>`,
  monitors: `
    <rect x="76" y="44" width="168" height="106" rx="8" fill="${TW.white}" stroke="${TW.sky}" stroke-width="3"/>
    <rect x="86" y="54" width="148" height="86" rx="4" fill="${TW.screen}"/>
    <path d="M96 82h60M96 96h84M96 110h48" stroke="${TW.glow}" stroke-width="3" opacity="0.55" stroke-linecap="round"/>
    <path d="M160 150v22" stroke="${TW.steel}" stroke-width="6"/>
    <path d="M128 178h64" stroke="${TW.steel}" stroke-width="6" stroke-linecap="round"/>
    <circle cx="244" cy="44" r="4" fill="${TW.sky}"/>`,
  'mobile-phones': `
    <rect x="126" y="34" width="68" height="140" rx="12" fill="${TW.white}" stroke="${TW.sky}" stroke-width="3"/>
    <rect x="134" y="46" width="52" height="112" rx="6" fill="${TW.screen}"/>
    <circle cx="160" cy="166" r="4" fill="${TW.glow}"/>
    <rect x="208" y="60" width="54" height="112" rx="10" fill="${TW.skyPale}" stroke="${TW.steel}" stroke-width="2.6"/>
    <rect x="215" y="70" width="40" height="88" rx="5" fill="${TW.screen}"/>
    <path d="M62 96q22-22 48-6" fill="none" stroke="${TW.glow}" stroke-width="2.6" opacity="0.6"/>
    <circle cx="60" cy="98" r="4" fill="${TW.sky}"/>`,
  tablets: `
    <rect x="70" y="48" width="140" height="106" rx="10" fill="${TW.white}" stroke="${TW.sky}" stroke-width="3"/>
    <rect x="80" y="58" width="120" height="86" rx="5" fill="${TW.screen}"/>
    <path d="M92 84h52M92 98h78M92 112h40" stroke="${TW.glow}" stroke-width="3" opacity="0.5" stroke-linecap="round"/>
    <rect x="226" y="66" width="58" height="88" rx="8" fill="${TW.skyPale}" stroke="${TW.steel}" stroke-width="2.6"/>
    <rect x="233" y="74" width="44" height="72" rx="4" fill="${TW.screen}"/>
    <circle cx="70" cy="154" r="4" fill="${TW.sky}"/>`,
  'headphones-and-earphones': `
    <path d="M104 132v-26a56 56 0 0 1 112 0v26" fill="none" stroke="${TW.sky}" stroke-width="6" stroke-linecap="round"/>
    <rect x="88" y="126" width="30" height="48" rx="10" fill="${TW.white}" stroke="${TW.glow}" stroke-width="2.6"/>
    <rect x="202" y="126" width="30" height="48" rx="10" fill="${TW.white}" stroke="${TW.glow}" stroke-width="2.6"/>
    <circle cx="262" cy="82" r="12" fill="${TW.skyPale}" stroke="${TW.sky}" stroke-width="2.4"/>
    <path d="M262 94q4 14-6 22" fill="none" stroke="${TW.trace}" stroke-width="3"/>
    <circle cx="58" cy="84" r="4" fill="${TW.glow}"/>`,
  speakers: `
    <rect x="92" y="40" width="60" height="140" rx="8" fill="${TW.white}" stroke="${TW.sky}" stroke-width="3"/>
    <circle cx="122" cy="76" r="14" fill="none" stroke="${TW.glow}" stroke-width="2.6"/>
    <circle cx="122" cy="136" r="24" fill="none" stroke="${TW.sky}" stroke-width="3"/>
    <circle cx="122" cy="136" r="9" fill="${TW.sky}" opacity="0.7"/>
    <rect x="180" y="84" width="88" height="52" rx="26" fill="${TW.skyPale}" stroke="${TW.steel}" stroke-width="2.6"/>
    <circle cx="206" cy="110" r="14" fill="none" stroke="${TW.glow}" stroke-width="2.4"/>
    <circle cx="244" cy="110" r="14" fill="none" stroke="${TW.glow}" stroke-width="2.4"/>
    <path d="M186 150q38 18 76 0" fill="none" stroke="${TW.sky}" stroke-width="2.4" opacity="0.5"/>`,
  cameras: `
    <rect x="82" y="72" width="156" height="96" rx="10" fill="${TW.white}" stroke="${TW.sky}" stroke-width="3"/>
    <rect x="126" y="56" width="52" height="16" rx="4" fill="${TW.skyPale}" stroke="${TW.steel}" stroke-width="2.4"/>
    <circle cx="160" cy="120" r="34" fill="${TW.skySoft}" stroke="${TW.sky}" stroke-width="3"/>
    <circle cx="160" cy="120" r="20" fill="none" stroke="${TW.glow}" stroke-width="2.6"/>
    <circle cx="152" cy="112" r="6" fill="${TW.white}" opacity="0.5"/>
    <rect x="212" y="84" width="16" height="10" rx="2" fill="${TW.sky}" opacity="0.8"/>
    <circle cx="250" cy="168" r="4" fill="${TW.glow}"/>`,
  wearables: `
    <rect x="128" y="70" width="64" height="80" rx="16" fill="${TW.white}" stroke="${TW.sky}" stroke-width="3"/>
    <rect x="138" y="82" width="44" height="56" rx="8" fill="${TW.screen}"/>
    <path d="M144 70v-28h32v28M144 150v28h32v-28" fill="none" stroke="${TW.steel}" stroke-width="6"/>
    <path d="M148 108h10l4-10l6 20l4-10h12" fill="none" stroke="${TW.glow}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="242" cy="110" r="26" fill="${TW.skyPale}" stroke="${TW.steel}" stroke-width="2.6"/>
    <path d="M242 94v16l10 8" fill="none" stroke="${TW.glow}" stroke-width="2.6" stroke-linecap="round"/>`,
  'computer-accessories': `
    <rect x="64" y="120" width="140" height="44" rx="8" fill="${TW.white}" stroke="${TW.sky}" stroke-width="2.6"/>
    <g stroke="${TW.trace}" stroke-width="2">
      <path d="M76 132h116M76 142h116M76 152h96"/>
    </g>
    <rect x="224" y="118" width="40" height="58" rx="18" fill="${TW.skyPale}" stroke="${TW.glow}" stroke-width="2.6"/>
    <path d="M244 128v14" stroke="${TW.sky}" stroke-width="3" stroke-linecap="round"/>
    <path d="M92 92h80" stroke="${TW.trace}" stroke-width="3"/>
    <circle cx="92" cy="92" r="4" fill="${TW.glow}"/>
    <circle cx="172" cy="92" r="4" fill="${TW.sky}"/>
    <path d="M172 92q34 0 44 26" fill="none" stroke="${TW.trace}" stroke-width="3"/>`,
};

function feelGoodHubBannerSvg() {
  const W = 1440;
  const H = 560;
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Electronics">
  ${feelGoodDefs('hero')}
  <rect width="${W}" height="${H}" fill="url(#hero-desk)"/>
  ${feelGoodSignalGrid(W, H)}
  <circle cx="220" cy="140" r="280" fill="url(#hero-wash)" opacity="0.85"/>
  <circle cx="1180" cy="160" r="300" fill="url(#hero-wash)" opacity="0.65"/>
  <ellipse cx="720" cy="470" rx="520" ry="62" fill="${TW.skySoft}" opacity="0.38"/>
  <g id="${MARKER}" data-electronics-premium-art="v1" data-electronics-feel-good-art-v2="connected-desk-panorama" data-collection="hub">
    <g transform="translate(420 96) scale(1.08)">${feelGoodConnectedDeskScene()}</g>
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
  <rect width="${W}" height="${H}" fill="url(#${id}-desk)"/>
  ${feelGoodSignalGrid(W, H)}
  <circle cx="${W - 280}" cy="120" r="240" fill="url(#${id}-wash)" opacity="0.65"/>
  <ellipse cx="720" cy="480" rx="420" ry="64" fill="${TW.skyPale}" opacity="0.35"/>
  <g transform="translate(0 ${H - 48})">${feelGoodDeskShelfLine(W, 48)}</g>
  <g id="${MARKER}" data-electronics-premium-art="v1" data-electronics-feel-good-art-v2="collection-chapter-hero" data-collection="${slug}">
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
  <rect width="${W}" height="${H}" fill="url(#${id}-desk)"/>
  ${feelGoodSignalGrid(W, H)}
  <circle cx="640" cy="80" r="160" fill="url(#${id}-wash)" opacity="0.55"/>
  <g transform="translate(0 ${H - 36})">${feelGoodDeskShelfLine(W, 36)}</g>
  <g id="${MARKER}" data-electronics-premium-art="v1" data-electronics-feel-good-art-v2="collection-chapter-tile" data-collection="${slug}">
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
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Electronics collections">
  ${feelGoodDefs('hub-tile')}
  <rect width="${W}" height="${H}" fill="url(#hub-tile-desk)"/>
  ${feelGoodSignalGrid(W, H)}
  <circle cx="640" cy="96" r="180" fill="url(#hub-tile-wash)" opacity="0.6"/>
  <g transform="translate(0 ${H - 36})">${feelGoodDeskShelfLine(W, 36)}</g>
  <g id="${MARKER}" data-electronics-premium-art="v1" data-electronics-feel-good-art-v2="hub-tile" data-collection="hub-tile">
    <g transform="translate(120 88) scale(0.92)">${feelGoodConnectedDeskScene()}</g>
  </g>${feelGoodArtFooter(FEEL_GOOD_TILE_MARKER)}
</svg>`;
}

/** Device-bezel portrait card for signal spotlight duo (Phase 2). */
function heroSpotSvg(slug, label, inner) {
  const safe = esc(label);
  const W = 360;
  const H = 420;
  const id = `spot-${slug}`;
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${safe}">
  ${feelGoodDefs(id)}
  <rect width="${W}" height="${H}" fill="url(#${id}-desk)"/>
  <circle cx="${W - 72}" cy="72" r="96" fill="url(#${id}-wash)" opacity="0.75"/>
  <rect x="36" y="28" width="${W - 72}" height="${H - 56}" rx="18" fill="${TW.white}" stroke="${TW.sky}" stroke-width="3" opacity="0.95"/>
  <rect x="52" y="44" width="${W - 104}" height="${H - 88}" rx="12" fill="none" stroke="${TW.glow}" stroke-width="2.4" opacity="0.65"/>
  <rect x="64" y="56" width="${W - 128}" height="${H - 112}" rx="8" fill="${TW.skyPale}" stroke="${TW.skySoft}" stroke-width="2"/>
  <g id="${MARKER}" data-electronics-premium-art="v1" data-electronics-feel-good-art-v2="device-bezel-spotlight" data-collection="${slug}">
    <g transform="translate(72 88) scale(0.82)">
      ${inner}
    </g>
  </g>${feelGoodArtFooter()}
</svg>`;
}

/** Signal-node chapter icon for browse-signal strip (Phase 2). */
function chapterIconSvg(slug, label, inner) {
  const safe = esc(label);
  const W = 280;
  const H = 160;
  const id = `icon-${slug}`;
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${safe}">
  ${feelGoodDefs(id)}
  <rect width="${W}" height="${H}" fill="url(#${id}-desk)"/>
  <rect x="56" y="24" width="168" height="112" rx="16" fill="${TW.skyPale}" stroke="${TW.sky}" stroke-width="3"/>
  <circle cx="206" cy="40" r="8" fill="${TW.sky}" opacity="0.92"/>
  <circle cx="206" cy="40" r="14" fill="${TW.glow}" opacity="0.22"/>
  <g id="${MARKER}" data-electronics-premium-art="v1" data-electronics-feel-good-art-v2="signal-node-icon" data-collection="${slug}">
    <g transform="translate(72 28) scale(0.42)">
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
write(
  'hero-spot-movie-night.svg',
  heroSpotSvg('movie-night', 'Movie night setup', VIGNETTES.televisions),
);
write(
  'hero-spot-pocket-everyday.svg',
  heroSpotSvg('pocket-everyday', 'Pocket everyday', VIGNETTES['mobile-phones']),
);
files += 4;

for (const slug of SLUGS) {
  const label = LABELS[slug];
  const inner = VIGNETTES[slug];
  write(`collections/${slug}-hero.svg`, feelGoodCollectionHeroSvg(label, slug, inner));
  write(`collections/${slug}-bg.svg`, feelGoodTileSvg(label, slug, inner));
  write(`collections/${slug}-icon.svg`, chapterIconSvg(slug, label, inner));
  files += 3;
}

console.log(
  JSON.stringify(
    {
      ok: true,
      phase: 'electronics-feel-good-art-v2',
      feelGoodArt: FEEL_GOOD_ART_MARKER,
      feelGoodTile: FEEL_GOOD_TILE_MARKER,
      feelGoodIcon: FEEL_GOOD_ICON_MARKER,
      root: outRoot,
      filesWritten: files,
      marker: MARKER,
      orphansRemoved,
      heroBg: 'connected-desk-panorama',
      heroSpots: ['hero-spot-movie-night.svg', 'hero-spot-pocket-everyday.svg'],
      slugs: SLUGS,
    },
    null,
    2,
  ),
);
