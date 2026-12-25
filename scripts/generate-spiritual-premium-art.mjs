/**
 * Spiritual | Divine premium SVG art pack — feel-good v2 morning altar sanctum.
 * Ivory dawns under saffron arches, diya flames — no baked text in feel-good v2 files.
 * Overwrites only `public/assets/categories-experience/spiritual-divine/**`.
 * Run: pnpm catx:spiritual:art:generate
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outRoot = path.join(__dirname, '..', 'public', 'assets', 'categories-experience', 'spiritual-divine');

const MARKER = 'spiritual-premium-sanctum';
const FEEL_GOOD_ART_MARKER = 'spiritual-feel-good-art-v2';
const FEEL_GOOD_TILE_MARKER = 'spiritual-feel-good-tile-v2';
const FEEL_GOOD_ICON_MARKER = 'spiritual-feel-good-icon-v2';

/** Legacy paths removed on feel-good v2 regenerate — keep empty unless deprecating. */
const DEPRECATED_ORPHANS = [];

const P = {
  ivory: '#fffbf5',
  dawn: '#ffedd5',
  saffron: '#c2410c',
  saffronDeep: '#9a3412',
  marigold: '#f59e0b',
  flame: '#fde68a',
  brass: '#b45309',
  ink: '#431407',
};

const SLUGS = [
  'pooja-articles',
  'idols-and-figurines',
  'mandirs-and-temple-decor',
  'incense-and-fragrance',
  'prayer-accessories',
  'religious-books-and-media',
  'vastu-and-feng-shui',
  'festive-and-ritual-essentials',
  'spiritual-jewellery',
  'meditation-and-wellness',
];

const LABELS = {
  'pooja-articles': 'Pooja Articles',
  'idols-and-figurines': 'Idols & Figurines',
  'mandirs-and-temple-decor': 'Mandirs & Temple Decor',
  'incense-and-fragrance': 'Incense & Fragrance',
  'prayer-accessories': 'Prayer Accessories',
  'religious-books-and-media': 'Religious Books & Media',
  'vastu-and-feng-shui': 'Vastu & Feng Shui',
  'festive-and-ritual-essentials': 'Festive & Ritual Essentials',
  'spiritual-jewellery': 'Spiritual Jewellery',
  'meditation-and-wellness': 'Meditation & Wellness',
};

function esc(s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function feelGoodArtFooter(extra = '') {
  const lines = [`<!-- ${FEEL_GOOD_ART_MARKER} -->`];
  if (extra) lines.push(`<!-- ${extra} -->`);
  return `\n  ${lines.join('\n  ')}`;
}

function diya(cx, cy, s = 1) {
  return `
    <ellipse cx="${cx}" cy="${cy}" rx="${16 * s}" ry="${7 * s}" fill="${P.brass}"/>
    <ellipse cx="${cx}" cy="${cy - 2 * s}" rx="${11 * s}" ry="${4 * s}" fill="${P.saffron}"/>
    <path d="M${cx} ${cy - 4 * s}q${-5 * s} ${-8 * s} 0 ${-16 * s}q${5 * s} ${8 * s} 0 ${16 * s}z" fill="${P.marigold}"/>
    <circle cx="${cx}" cy="${cy - 13 * s}" r="${3 * s}" fill="${P.flame}"/>`;
}

/** Devotional vignettes — 320×220 local space, saffron/brass on ivory. */
const VIGNETTES = {
  'pooja-articles': `
    <circle cx="160" cy="130" r="66" fill="${P.dawn}"/>
    <ellipse cx="160" cy="168" rx="86" ry="10" fill="${P.brass}" opacity="0.35"/>
    ${diya(112, 150, 1.1)}${diya(208, 150, 1.1)}${diya(160, 138, 1.4)}
    <path d="M150 76q10-10 20 0q-4 12-10 12t-10-12z" fill="${P.marigold}"/>
    <circle cx="126" cy="96" r="4" fill="${P.saffron}"/><circle cx="194" cy="96" r="4" fill="${P.saffron}"/>`,
  'idols-and-figurines': `
    <path d="M160 60q-34 18-34 52q0 22 14 34h40q14-12 14-34q0-34-34-52z" fill="${P.marigold}" opacity="0.9"/>
    <circle cx="160" cy="102" r="18" fill="${P.ivory}"/>
    <path d="M146 150q14 10 28 0" stroke="${P.saffron}" stroke-width="3" fill="none"/>
    <rect x="112" y="150" width="96" height="14" rx="6" fill="${P.brass}"/>
    <rect x="100" y="164" width="120" height="12" rx="6" fill="${P.saffronDeep}"/>
    ${diya(84, 176, 0.9)}${diya(236, 176, 0.9)}`,
  'mandirs-and-temple-decor': `
    <path d="M160 42l44 34h-88z" fill="${P.saffron}"/>
    <path d="M160 30v16" stroke="${P.brass}" stroke-width="4"/>
    <circle cx="160" cy="30" r="5" fill="${P.marigold}"/>
    <rect x="112" y="76" width="96" height="86" rx="6" fill="${P.dawn}" stroke="${P.brass}" stroke-width="3"/>
    <path d="M136 162v-44q0-22 24-22t24 22v44" fill="${P.ivory}" stroke="${P.saffron}" stroke-width="3"/>
    <rect x="100" y="162" width="120" height="14" rx="6" fill="${P.brass}"/>
    ${diya(120, 100, 0.7)}${diya(200, 100, 0.7)}`,
  'incense-and-fragrance': `
    <path d="M120 176l30-104M146 176l22-104" stroke="${P.saffronDeep}" stroke-width="4" stroke-linecap="round"/>
    <circle cx="151" cy="68" r="5" fill="${P.marigold}"/><circle cx="169" cy="68" r="5" fill="${P.marigold}"/>
    <path d="M152 58q10-18 2-34M170 58q12-16 6-32" stroke="${P.brass}" stroke-width="2.6" fill="none" opacity="0.7"/>
    <path d="M96 176h128" stroke="${P.brass}" stroke-width="4" stroke-linecap="round"/>
    <path d="M208 130q26-8 34 12q-10 20-32 14t-2-26z" fill="${P.dawn}" stroke="${P.saffron}" stroke-width="2.6"/>
    ${diya(226, 170, 0.9)}`,
  'prayer-accessories': `
    <circle cx="150" cy="118" r="56" fill="none" stroke="${P.brass}" stroke-width="4" stroke-dasharray="1 14" stroke-linecap="round"/>
    <circle cx="150" cy="178" r="10" fill="${P.saffron}"/>
    <path d="M150 188q-4 12 0 20q4-8 0-20z" fill="${P.marigold}"/>
    <rect x="216" y="96" width="56" height="72" rx="8" fill="${P.dawn}" stroke="${P.saffron}" stroke-width="2.6"/>
    <path d="M226 112h36M226 126h36M226 140h28" stroke="${P.brass}" stroke-width="2.6" opacity="0.75"/>`,
  'religious-books-and-media': `
    <path d="M92 150V86q34-14 62 0v64q-28-12-62 0z" fill="${P.ivory}" stroke="${P.saffron}" stroke-width="3"/>
    <path d="M154 86q28-14 62 0v64q-34-12-62 0z" fill="${P.dawn}" stroke="${P.saffron}" stroke-width="3"/>
    <path d="M154 86v64" stroke="${P.saffronDeep}" stroke-width="3"/>
    <path d="M104 104h36M104 118h36M168 104h34M168 118h34" stroke="${P.brass}" stroke-width="2.4" opacity="0.7"/>
    <path d="M150 60q10-12 20 0l-10 10z" fill="${P.marigold}"/>
    ${diya(240, 166, 0.9)}`,
  'vastu-and-feng-shui': `
    <path d="M160 58l58 100H102z" fill="none" stroke="${P.saffron}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M160 84l38 66h-76z" fill="${P.dawn}"/>
    <circle cx="160" cy="128" r="14" fill="${P.marigold}"/>
    <path d="M92 172h136" stroke="${P.brass}" stroke-width="3" stroke-linecap="round"/>
    <circle cx="238" cy="86" r="18" fill="none" stroke="${P.brass}" stroke-width="3"/>
    <path d="M238 68v36M220 86h36" stroke="${P.brass}" stroke-width="2.4"/>`,
  'festive-and-ritual-essentials': `
    <path d="M120 96q40-26 80 0l-8 12q-32-18-64 0z" fill="${P.marigold}"/>
    <path d="M126 108l8 14M146 100l6 16M166 100l-2 16M186 108l-8 14" stroke="${P.saffron}" stroke-width="3" stroke-linecap="round"/>
    <path d="M134 176v-30q0-18 26-18t26 18v30" fill="${P.dawn}" stroke="${P.saffron}" stroke-width="3"/>
    <path d="M144 142q16 10 32 0" stroke="${P.brass}" stroke-width="2.6" fill="none"/>
    <circle cx="160" cy="120" r="7" fill="${P.saffron}"/>
    <path d="M150 176h20" stroke="${P.brass}" stroke-width="4" stroke-linecap="round"/>
    ${diya(96, 170, 0.9)}${diya(224, 170, 0.9)}`,
  'spiritual-jewellery': `
    <circle cx="160" cy="110" r="52" fill="none" stroke="${P.brass}" stroke-width="5" stroke-dasharray="2 12" stroke-linecap="round"/>
    <circle cx="160" cy="166" r="14" fill="${P.saffronDeep}"/>
    <path d="M154 160q6 6 12 0M154 170q6 6 12 0" stroke="${P.flame}" stroke-width="2" fill="none"/>
    <path d="M104 70q-14 12-8 28M216 70q14 12 8 28" stroke="${P.marigold}" stroke-width="3" fill="none" stroke-linecap="round"/>
    <circle cx="236" cy="140" r="12" fill="${P.dawn}" stroke="${P.saffron}" stroke-width="2.6"/>
    <path d="M236 128v-10" stroke="${P.brass}" stroke-width="2.6"/>`,
  'meditation-and-wellness': `
    <circle cx="160" cy="96" r="40" fill="${P.dawn}"/>
    <path d="M120 150q40-24 80 0v14q-40-18-80 0z" fill="${P.marigold}" opacity="0.85"/>
    <path d="M96 176h128" stroke="${P.brass}" stroke-width="4" stroke-linecap="round"/>
    <path d="M226 130a26 26 0 1 0 26 26" fill="none" stroke="${P.saffron}" stroke-width="4" stroke-linecap="round"/>
    <path d="M258 130l-6 14l-14-4" fill="none" stroke="${P.saffron}" stroke-width="3" stroke-linecap="round"/>
    <circle cx="160" cy="96" r="10" fill="${P.saffron}"/>`,
};

function defs(idPrefix) {
  return `
  <defs>
    <linearGradient id="${idPrefix}-dawnsky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${P.ivory}"/>
      <stop offset="55%" stop-color="#fff7ed"/>
      <stop offset="100%" stop-color="${P.dawn}"/>
    </linearGradient>
    <radialGradient id="${idPrefix}-halo" cx="0.5" cy="0.42" r="0.5">
      <stop offset="0%" stop-color="${P.marigold}" stop-opacity="0.3"/>
      <stop offset="100%" stop-color="${P.marigold}" stop-opacity="0"/>
    </radialGradient>
  </defs>`;
}

function arch(cx, top, w, h, stroke = P.saffron) {
  const r = w / 2;
  return `<path d="M${cx - r} ${top + h}V${top + r}a${r} ${r} 0 0 1 ${w} 0V${top + h}" fill="none" stroke="${stroke}" stroke-width="5"/>`;
}

function diyaRow(w, y) {
  const n = Math.round(w / 150);
  const out = [];
  for (let i = 0; i < n; i += 1) {
    out.push(diya(90 + i * 150, y, 0.95));
  }
  return out.join('\n  ');
}

function feelGoodVignetteGroup(slug, inner, scale, tx, ty, kind = 'collection-chapter-vignette') {
  return `
  <g id="${MARKER}" data-spiritual-premium-art="v1" data-spiritual-feel-good-art="${FEEL_GOOD_ART_MARKER}" data-spiritual-feel-good-art-v2="${kind}" data-collection="${slug}">
    <g transform="translate(${tx} ${ty}) scale(${scale})">
      ${inner}
    </g>
  </g>`;
}

/** Temple dawn scene — triple arches, mandir silhouette, diya rows. 560×320 local. */
function sanctumScene() {
  return `
    ${arch(120, 40, 150, 240)}
    ${arch(300, 16, 190, 264, P.brass)}
    ${arch(478, 40, 150, 240)}
    <path d="M300 66l52 44H248z" fill="${P.saffron}" opacity="0.9"/>
    <path d="M300 52v18" stroke="${P.brass}" stroke-width="4"/>
    <circle cx="300" cy="50" r="5" fill="${P.marigold}"/>
    <rect x="256" y="110" width="88" height="92" rx="6" fill="${P.dawn}" stroke="${P.brass}" stroke-width="3"/>
    <path d="M278 202v-42q0-20 22-20t22 20v42" fill="${P.ivory}" stroke="${P.saffron}" stroke-width="3"/>
    <circle cx="120" cy="140" r="30" fill="${P.dawn}"/>
    <path d="M104 158q16 12 32 0" stroke="${P.saffron}" stroke-width="3" fill="none"/>
    <circle cx="478" cy="140" r="30" fill="${P.dawn}"/>
    <path d="M462 158q16 12 32 0" stroke="${P.saffron}" stroke-width="3" fill="none"/>
    <path d="M40 280h520" stroke="${P.brass}" stroke-width="4" stroke-linecap="round" opacity="0.7"/>
    ${diya(80, 268, 1)}${diya(190, 268, 1)}${diya(300, 262, 1.3)}${diya(410, 268, 1)}${diya(520, 268, 1)}`;
}

/** Morning altar shelf panorama — wide ivory ledge, no arch theatre (feel-good v2 hub hero). 1200×360 local. */
function feelGoodAltarPanoramaScene() {
  return `
    <path d="M40 300h1120" stroke="${P.brass}" stroke-width="6" stroke-linecap="round" opacity="0.75"/>
    <path d="M40 318h1120" stroke="${P.saffron}" stroke-width="3" opacity="0.45"/>
    <ellipse cx="180" cy="286" rx="120" ry="18" fill="${P.dawn}" opacity="0.85"/>
    ${diya(140, 278, 1.15)}${diya(220, 278, 1.05)}
    <ellipse cx="600" cy="284" rx="150" ry="22" fill="${P.dawn}" opacity="0.9"/>
    <circle cx="600" cy="248" r="52" fill="${P.dawn}" stroke="${P.brass}" stroke-width="3"/>
    <circle cx="600" cy="248" r="34" fill="${P.ivory}" stroke="${P.saffron}" stroke-width="2"/>
    <path d="M584 268q16 10 32 0" stroke="${P.saffron}" stroke-width="2.5" fill="none"/>
    ${diya(520, 278, 0.95)}${diya(680, 278, 0.95)}
    <ellipse cx="980" cy="286" rx="130" ry="18" fill="${P.dawn}" opacity="0.85"/>
    <path d="M930 250v70" stroke="${P.saffron}" stroke-width="4" stroke-linecap="round"/>
    <path d="M950 250v58" stroke="${P.saffronDeep}" stroke-width="3" stroke-linecap="round" opacity="0.85"/>
    <path d="M970 250v64" stroke="${P.saffron}" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M990 250v52" stroke="${P.saffronDeep}" stroke-width="3" stroke-linecap="round" opacity="0.85"/>
    <path d="M1010 250v68" stroke="${P.saffron}" stroke-width="4" stroke-linecap="round"/>
    <circle cx="260" cy="120" r="5" fill="${P.saffron}" opacity="0.55"/>
    <circle cx="420" cy="96" r="4" fill="${P.marigold}" opacity="0.5"/>
    <circle cx="760" cy="108" r="5" fill="${P.saffron}" opacity="0.45"/>
    <circle cx="920" cy="88" r="4" fill="${P.marigold}" opacity="0.55"/>
    <path d="M80 180q40-30 80 0" stroke="${P.saffron}" stroke-width="2" fill="none" opacity="0.25"/>
    <path d="M1040 170q40-28 80 0" stroke="${P.saffron}" stroke-width="2" fill="none" opacity="0.22"/>`;
}

function feelGoodHubBannerSvg() {
  const W = 1440;
  const H = 560;
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Spiritual | Divine">
  ${defs('hero')}
  <rect width="${W}" height="${H}" fill="url(#hero-dawnsky)"/>
  <ellipse cx="${W * 0.42}" cy="200" rx="620" ry="260" fill="url(#hero-halo)"/>
  <ellipse cx="${W * 0.78}" cy="220" rx="420" ry="200" fill="url(#hero-halo)" opacity="0.7"/>
  <g id="${MARKER}" data-spiritual-premium-art="v1" data-spiritual-feel-good-art="${FEEL_GOOD_ART_MARKER}" data-spiritual-feel-good-art-v2="morning-altar-panorama" data-collection="hub">
    <g transform="translate(120 120) scale(1)">${feelGoodAltarPanoramaScene()}</g>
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
  ${defs(id)}
  <rect width="${W}" height="${H}" fill="url(#${id}-dawnsky)"/>
  <ellipse cx="${W - 280}" cy="120" rx="440" ry="220" fill="url(#${id}-halo)" opacity="0.65"/>
  ${arch(W * 0.72, 60, 380, 400, P.brass)}
  ${diyaRow(W, 520)}
  <g id="${MARKER}" data-spiritual-premium-art="v1" data-spiritual-feel-good-art="${FEEL_GOOD_ART_MARKER}" data-spiritual-feel-good-art-v2="collection-chapter-hero" data-collection="${slug}">
    <g transform="translate(780 90) scale(1.35)">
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
  ${defs(id)}
  <rect width="${W}" height="${H}" fill="url(#${id}-dawnsky)"/>
  <ellipse cx="${W / 2}" cy="180" rx="330" ry="190" fill="url(#${id}-halo)"/>
  ${arch(W / 2, 40, 360, 400, P.brass)}
  ${feelGoodVignetteGroup(slug, inner, 1.35, 180, 110, 'collection-chapter-tile')}
  <rect x="0" y="${H - 6}" width="${W}" height="6" fill="${P.saffron}" opacity="0.8"/>${feelGoodArtFooter(FEEL_GOOD_TILE_MARKER)}
</svg>`;
}

function feelGoodHubTileSvg() {
  const W = 800;
  const H = 480;
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Spiritual | Divine collections">
  ${defs('hub-tile')}
  <rect width="${W}" height="${H}" fill="url(#hub-tile-dawnsky)"/>
  <ellipse cx="${W / 2}" cy="180" rx="330" ry="190" fill="url(#hub-tile-halo)"/>
  ${arch(W / 2, 40, 360, 400, P.brass)}
  ${feelGoodVignetteGroup('hub-tile', sanctumScene(), 1.35, 180, 110, 'hub-tile')}
  <rect x="0" y="${H - 6}" width="${W}" height="6" fill="${P.saffron}" opacity="0.8"/>${feelGoodArtFooter(FEEL_GOOD_TILE_MARKER)}
</svg>`;
}

/** Lotus-thali portrait card for devotion spotlight duo (Phase 2). */
function heroSpotSvg(slug, label, inner) {
  const safe = esc(label);
  const W = 360;
  const H = 420;
  const id = `spot-${slug}`;
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${safe}">
  ${defs(id)}
  <rect width="${W}" height="${H}" fill="url(#${id}-dawnsky)"/>
  <ellipse cx="${W / 2}" cy="96" rx="130" ry="72" fill="url(#${id}-halo)"/>
  <polygon points="180,28 312,68 312,352 48,352 48,68" fill="none" stroke="${P.brass}" stroke-width="4" opacity="0.55"/>
  <circle cx="180" cy="210" r="118" fill="none" stroke="${P.marigold}" stroke-width="3" stroke-dasharray="6 10" opacity="0.65"/>
  <ellipse cx="180" cy="352" rx="118" ry="18" fill="${P.brass}" opacity="0.28"/>
  <g id="${MARKER}" data-spiritual-premium-art="v1" data-spiritual-feel-good-art="${FEEL_GOOD_ART_MARKER}" data-spiritual-feel-good-art-v2="lotus-thali-spotlight" data-collection="${slug}">
    <g transform="translate(48 88) scale(0.88)">
      ${inner}
    </g>
  </g>${feelGoodArtFooter()}
</svg>`;
}

/** Toran-seal horizontal icon for explore-offerings strip (Phase 2). */
function chapterIconSvg(slug, label, inner) {
  const safe = esc(label);
  const W = 280;
  const H = 160;
  const id = `icon-${slug}`;
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${safe}">
  ${defs(id)}
  <rect width="${W}" height="${H}" fill="url(#${id}-dawnsky)"/>
  <path d="M24 132 L24 52 Q140 8 256 52 L256 132 Z" fill="${P.dawn}" stroke="${P.saffron}" stroke-width="3"/>
  <path d="M36 124 L36 58 Q140 22 244 58 L244 124 Z" fill="${P.ivory}" stroke="${P.brass}" stroke-width="2.5" opacity="0.92"/>
  <g id="${MARKER}" data-spiritual-premium-art="v1" data-spiritual-feel-good-art="${FEEL_GOOD_ART_MARKER}" data-spiritual-feel-good-art-v2="toran-seal-icon" data-spiritual-feel-good-icon="${FEEL_GOOD_ICON_MARKER}" data-collection="${slug}">
    <g transform="translate(36 34) scale(0.42)">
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
  'hero-spot-light-the-corner.svg',
  heroSpotSvg('light-the-corner', 'Light the corner', VIGNETTES['pooja-articles']),
);
write(
  'hero-spot-evening-incense.svg',
  heroSpotSvg('evening-incense', 'Evening incense', VIGNETTES['incense-and-fragrance']),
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
      phase: 'spiritual-feel-good-art-v2',
      feelGoodArt: FEEL_GOOD_ART_MARKER,
      feelGoodTile: FEEL_GOOD_TILE_MARKER,
      feelGoodIcon: FEEL_GOOD_ICON_MARKER,
      root: outRoot,
      filesWritten: files,
      marker: MARKER,
      orphansRemoved,
      slugs: SLUGS,
      heroSpots: ['hero-spot-light-the-corner.svg', 'hero-spot-evening-incense.svg'],
    },
    null,
    2,
  ),
);
