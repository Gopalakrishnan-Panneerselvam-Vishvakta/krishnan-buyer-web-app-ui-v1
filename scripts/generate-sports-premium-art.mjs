/**
 * Sports & Fitness premium SVG art pack — `stadium` energy and motion.
 * Diagonal teal→lime fields, motion stripes, bold flat gear silhouettes.
 * Overwrites only `public/assets/categories-experience/sports-and-fitness/**`.
 * Run: pnpm catx:sports:art:generate
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outRoot = path.join(__dirname, '..', 'public', 'assets', 'categories-experience', 'sports-and-fitness');

const MARKER = 'sports-premium-stadium';
const FEEL_GOOD_ART_MARKER = 'sports-feel-good-art-v2';
const FEEL_GOOD_TILE_MARKER = 'sports-feel-good-tile-v2';
const FEEL_GOOD_ICON_MARKER = 'sports-feel-good-icon-v2';

/** Legacy paths removed on feel-good v2 regenerate — keep empty unless deprecating. */
const DEPRECATED_ORPHANS = [];

const P = {
  teal: '#0d9488',
  tealDeep: '#0f766e',
  pitch: '#042f2e',
  lime: '#a3e635',
  limeSoft: '#d9f99d',
  mint: '#ccfbf1',
  white: '#ffffff',
  coral: '#fb7185',
};

/** Feel-good v2 bright track — teal/lime motion on home canvas (hero banner only). */
const TW = {
  canvas: '#f0fdfa',
  canvasDeep: '#ecfccb',
  canvasSoft: '#eaeded',
  teal: '#0d9488',
  tealDeep: '#0f766e',
  lime: '#a3e635',
  limeSoft: '#d9f99d',
  mint: '#ccfbf1',
  pitch: '#134e4a',
  coral: '#fb7185',
};

function feelGoodArtFooter(extra = '') {
  const lines = [`<!-- ${FEEL_GOOD_ART_MARKER} -->`];
  if (extra) lines.push(`<!-- ${extra} -->`);
  return `\n  ${lines.join('\n  ')}`;
}

const SLUGS = [
  'outdoor-and-adventure',
  'fitness-and-yoga',
  'team-sports',
  'racket-sports',
  'indoor-games',
  'water-sports',
  'cycling',
  'sports-shoes',
  'sports-apparel',
  'sports-accessories',
];

const LABELS = {
  'outdoor-and-adventure': 'Outdoor & Adventure',
  'fitness-and-yoga': 'Fitness & Yoga',
  'team-sports': 'Team Sports',
  'racket-sports': 'Racket Sports',
  'indoor-games': 'Indoor Games',
  'water-sports': 'Water Sports',
  cycling: 'Cycling',
  'sports-shoes': 'Sports Shoes',
  'sports-apparel': 'Sports Apparel',
  'sports-accessories': 'Sports Accessories',
};

function esc(s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

/** Bold gear vignettes — 320×220 local space, flat white/lime on teal. */
const VIGNETTES = {
  'outdoor-and-adventure': `
    <path d="M70 176l60-96l44 70l30-44l46 70z" fill="${P.pitch}" opacity="0.85"/>
    <path d="M130 80l18 28l-18 10l-16-12z" fill="${P.white}" opacity="0.9"/>
    <circle cx="238" cy="72" r="18" fill="${P.lime}"/>
    <path d="M84 176h160" stroke="${P.lime}" stroke-width="5" stroke-linecap="round"/>`,
  'fitness-and-yoga': `
    <rect x="76" y="98" width="20" height="60" rx="6" fill="${P.pitch}"/>
    <rect x="100" y="110" width="14" height="36" rx="5" fill="${P.pitch}" opacity="0.8"/>
    <rect x="118" y="122" width="88" height="12" rx="6" fill="${P.tealDeep}"/>
    <rect x="210" y="110" width="14" height="36" rx="5" fill="${P.pitch}" opacity="0.8"/>
    <rect x="228" y="98" width="20" height="60" rx="6" fill="${P.pitch}"/>
    <path d="M92 182q68-24 140 0" stroke="${P.lime}" stroke-width="8" stroke-linecap="round" fill="none"/>`,
  'team-sports': `
    <circle cx="120" cy="112" r="42" fill="${P.white}"/>
    <path d="M120 78l14 10l-5 17h-18l-5-17z" fill="${P.pitch}"/>
    <path d="M96 84l-10 16M144 84l10 16M100 146l8-14M140 146l-8-14" stroke="${P.pitch}" stroke-width="3"/>
    <path d="M206 70v100M186 70h40M186 170h40" stroke="${P.lime}" stroke-width="6" stroke-linecap="round"/>
    <circle cx="206" cy="120" r="14" fill="${P.coral}"/>`,
  'racket-sports': `
    <ellipse cx="118" cy="92" rx="34" ry="44" fill="none" stroke="${P.white}" stroke-width="7"/>
    <path d="M104 76v32M118 72v40M132 76v32M96 92h44" stroke="${P.white}" stroke-width="2" opacity="0.7"/>
    <path d="M118 136v42" stroke="${P.white}" stroke-width="9" stroke-linecap="round"/>
    <ellipse cx="206" cy="102" rx="28" ry="38" fill="none" stroke="${P.lime}" stroke-width="6" transform="rotate(24 206 102)"/>
    <path d="M190 138l-16 34" stroke="${P.lime}" stroke-width="8" stroke-linecap="round"/>
    <circle cx="244" cy="66" r="10" fill="${P.coral}"/>
    <path d="M238 76l-10 16" stroke="${P.white}" stroke-width="3" stroke-linecap="round"/>`,
  'indoor-games': `
    <rect x="84" y="72" width="104" height="104" rx="8" fill="${P.white}"/>
    <path d="M84 72h26v26H84zM136 72h26v26h-26zM110 98h26v26h-26zM162 98h26v26h-26zM84 124h26v26H84zM136 124h26v26h-26zM110 150h26v26h-26zM162 150h26v26h-26z" fill="${P.pitch}"/>
    <circle cx="222" cy="102" r="16" fill="${P.lime}"/>
    <circle cx="248" cy="140" r="16" fill="${P.coral}"/>
    <circle cx="222" cy="102" r="5" fill="${P.pitch}"/><circle cx="248" cy="140" r="5" fill="${P.white}"/>`,
  'water-sports': `
    <path d="M64 150q32-18 64 0t64 0t64 0" stroke="${P.white}" stroke-width="7" fill="none" stroke-linecap="round"/>
    <path d="M64 174q32-18 64 0t64 0t64 0" stroke="${P.mint}" stroke-width="5" fill="none" stroke-linecap="round" opacity="0.8"/>
    <circle cx="150" cy="92" r="30" fill="none" stroke="${P.coral}" stroke-width="10"/>
    <path d="M206 74l44 22l-44 22q10-22 0-44z" fill="${P.lime}"/>`,
  cycling: `
    <circle cx="106" cy="146" r="38" fill="none" stroke="${P.white}" stroke-width="7"/>
    <circle cx="222" cy="146" r="38" fill="none" stroke="${P.white}" stroke-width="7"/>
    <path d="M106 146l38-62h44l34 62M144 84l-16 62h60" fill="none" stroke="${P.lime}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M136 78h20" stroke="${P.lime}" stroke-width="6" stroke-linecap="round"/>
    <circle cx="106" cy="146" r="6" fill="${P.coral}"/><circle cx="222" cy="146" r="6" fill="${P.coral}"/>`,
  'sports-shoes': `
    <path d="M74 148q52-10 84-38q10 22 44 26l56 8q10 2 10 12v10H74z" fill="${P.white}"/>
    <path d="M74 166h194v-10" fill="none" stroke="${P.pitch}" stroke-width="5"/>
    <path d="M130 124l10 12M150 112l10 12M170 102l10 12" stroke="${P.teal}" stroke-width="4" stroke-linecap="round"/>
    <path d="M74 148q52-10 84-38" fill="none" stroke="${P.lime}" stroke-width="5"/>`,
  'sports-apparel': `
    <path d="M124 76l36-14l36 14l22 30l-24 16l-4-12v66h-60v-66l-4 12l-24-16z" fill="${P.white}"/>
    <path d="M146 62q14 12 28 0" fill="none" stroke="${P.pitch}" stroke-width="4"/>
    <path d="M130 150h60" stroke="${P.teal}" stroke-width="4"/>
    <path d="M148 108h24M148 120h24M148 132h24" stroke="${P.teal}" stroke-width="3" stroke-linecap="round"/>`,
  'sports-accessories': `
    <rect x="80" y="84" width="44" height="96" rx="10" fill="${P.white}"/>
    <rect x="90" y="72" width="24" height="18" rx="5" fill="${P.lime}"/>
    <path d="M88 112h28M88 128h28" stroke="${P.teal}" stroke-width="3"/>
    <path d="M150 100h72q14 0 14 14v52q0 14-14 14h-72q-14 0-14-14v-52q0-14 14-14z" fill="${P.pitch}"/>
    <path d="M162 100v-12q0-10 12-10h24q12 0 12 10v12" fill="none" stroke="${P.lime}" stroke-width="5"/>
    <path d="M150 132h86" stroke="${P.lime}" stroke-width="4"/>
    <circle cx="252" cy="88" r="14" fill="none" stroke="${P.white}" stroke-width="5"/>
    <path d="M252 80v8l6 4" stroke="${P.white}" stroke-width="3" stroke-linecap="round"/>`,
};

function defs(idPrefix) {
  return `
  <defs>
    <linearGradient id="${idPrefix}-field" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${P.tealDeep}"/>
      <stop offset="52%" stop-color="${P.teal}"/>
      <stop offset="100%" stop-color="#65a30d"/>
    </linearGradient>
    <linearGradient id="${idPrefix}-turf" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#f0fdfa"/>
      <stop offset="100%" stop-color="#d9f99d"/>
    </linearGradient>
  </defs>`;
}

function motionStripes(w, h) {
  const stripes = [];
  for (let i = 0; i < 6; i += 1) {
    const x = -80 + i * (w / 5);
    stripes.push(
      `<path d="M${x} ${h} L${x + h * 0.42} 0h34L${x + 34 + h * 0.42} 0 ${x + 34} ${h}z" fill="${P.white}" opacity="0.06"/>`,
    );
  }
  return stripes.join('\n  ');
}

function laneLines(w, h) {
  return `
  <path d="M0 ${h - 44}h${w}M0 ${h - 24}h${w}" stroke="${P.white}" stroke-width="3" stroke-dasharray="26 18" opacity="0.5"/>
  <path d="M0 ${h - 8}h${w}" stroke="${P.lime}" stroke-width="8" opacity="0.9"/>`;
}

function vignetteGroup(slug, inner, scale, tx, ty) {
  return `
  <g id="${MARKER}" data-sports-premium-art="v1" data-collection="${slug}">
    <g transform="translate(${tx} ${ty}) scale(${scale})">
      ${inner}
    </g>
  </g>`;
}

function feelGoodDefs(idPrefix) {
  return `
  <defs>
    <linearGradient id="${idPrefix}-track" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${TW.canvasDeep}"/>
      <stop offset="55%" stop-color="${TW.canvas}"/>
      <stop offset="100%" stop-color="${TW.canvasSoft}"/>
    </linearGradient>
    <radialGradient id="${idPrefix}-wash" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0%" stop-color="${TW.limeSoft}" stop-opacity="0.42"/>
      <stop offset="100%" stop-color="${TW.lime}" stop-opacity="0"/>
    </radialGradient>
  </defs>`;
}

/** Bright warm-up track scene — lane dashes, hurdles, ball and racket. 520×300 local. */
function feelGoodTrackScene() {
  return `
    <path d="M0 236h520M0 258h520M0 280h520" stroke="${TW.teal}" stroke-width="3" stroke-dasharray="30 20" opacity="0.35"/>
    <path d="M0 292h520" stroke="${TW.lime}" stroke-width="8" opacity="0.85"/>
    <circle cx="110" cy="120" r="52" fill="none" stroke="${TW.tealDeep}" stroke-width="8"/>
    <path d="M110 68v104M58 120h104" stroke="${TW.teal}" stroke-width="4" opacity="0.55"/>
    <path d="M210 180h72M218 180v-44h56v44" fill="none" stroke="${TW.lime}" stroke-width="7" stroke-linecap="round"/>
    <ellipse cx="382" cy="112" rx="30" ry="40" fill="none" stroke="${TW.tealDeep}" stroke-width="7" transform="rotate(18 382 112)"/>
    <path d="M366 148l-18 40" stroke="${TW.tealDeep}" stroke-width="9" stroke-linecap="round"/>
    <circle cx="448" cy="76" r="12" fill="${TW.coral}"/>
    <path d="M440 88l-14 22" stroke="${TW.limeSoft}" stroke-width="4" stroke-linecap="round"/>
    <circle cx="470" cy="188" r="26" fill="${TW.mint}" stroke="${TW.teal}" stroke-width="4"/>
    <path d="M470 168l10 8l-4 12h-12l-4-12z" fill="${TW.pitch}"/>`;
}

function feelGoodHubBannerSvg() {
  const W = 1440;
  const H = 560;
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Sports and Fitness">
  ${feelGoodDefs('hero')}
  <rect width="${W}" height="${H}" fill="url(#hero-track)"/>
  <circle cx="240" cy="160" r="280" fill="url(#hero-wash)" opacity="0.75"/>
  <circle cx="1180" cy="180" r="300" fill="url(#hero-wash)" opacity="0.55"/>
  <ellipse cx="720" cy="480" rx="420" ry="64" fill="${TW.mint}" opacity="0.35"/>
  <g id="${MARKER}" data-sports-premium-art="v1" data-sports-feel-good-art-v2="warm-up-track-panorama" data-collection="hub">
    <g transform="translate(72 120) scale(1.05)">${feelGoodTrackScene()}</g>
    <g transform="translate(720 140) scale(0.98)" opacity="0.94">${feelGoodTrackScene()}</g>
  </g>${feelGoodArtFooter()}
</svg>`;
}

/** Stadium arena scene — track lanes, hurdles, ball and racket. 520×300 local. */
function arenaScene() {
  return `
    <path d="M0 236h520M0 258h520M0 280h520" stroke="${P.white}" stroke-width="3" stroke-dasharray="30 20" opacity="0.5"/>
    <circle cx="110" cy="120" r="52" fill="none" stroke="${P.white}" stroke-width="8"/>
    <path d="M110 68v104M58 120h104" stroke="${P.white}" stroke-width="4" opacity="0.6"/>
    <path d="M210 180h72M218 180v-44h56v44" fill="none" stroke="${P.lime}" stroke-width="7" stroke-linecap="round"/>
    <ellipse cx="382" cy="112" rx="30" ry="40" fill="none" stroke="${P.white}" stroke-width="7" transform="rotate(18 382 112)"/>
    <path d="M366 148l-18 40" stroke="${P.white}" stroke-width="9" stroke-linecap="round"/>
    <circle cx="448" cy="76" r="12" fill="${P.coral}"/>
    <path d="M440 88l-14 22" stroke="${P.limeSoft}" stroke-width="4" stroke-linecap="round"/>
    <circle cx="470" cy="188" r="26" fill="${P.white}"/>
    <path d="M470 168l10 8l-4 12h-12l-4-12z" fill="${P.pitch}"/>`;
}

function feelGoodLaneLines(w, h) {
  return `
    <path d="M0 ${h - 28}h${w}" stroke="${TW.teal}" stroke-width="3" stroke-dasharray="26 18" opacity="0.35"/>
    <path d="M0 ${h - 8}h${w}" stroke="${TW.lime}" stroke-width="8" opacity="0.85"/>`;
}

function feelGoodCollectionHeroSvg(label, slug, inner) {
  const safe = esc(label);
  const W = 1440;
  const H = 560;
  const id = `hero-${slug}`;
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${safe}">
  ${feelGoodDefs(id)}
  <rect width="${W}" height="${H}" fill="url(#${id}-track)"/>
  <circle cx="${W - 280}" cy="120" r="240" fill="url(#${id}-wash)" opacity="0.65"/>
  <ellipse cx="720" cy="480" rx="420" ry="64" fill="${TW.mint}" opacity="0.35"/>
  <g transform="translate(0 ${H - 48})">${feelGoodLaneLines(W, 48)}</g>
  <g id="${MARKER}" data-sports-premium-art="v1" data-sports-feel-good-art-v2="collection-chapter-hero" data-collection="${slug}">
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
  <rect width="${W}" height="${H}" fill="url(#${id}-track)"/>
  <circle cx="640" cy="80" r="160" fill="url(#${id}-wash)" opacity="0.55"/>
  <g transform="translate(0 ${H - 36})">${feelGoodLaneLines(W, 36)}</g>
  <g id="${MARKER}" data-sports-premium-art="v1" data-sports-feel-good-art-v2="collection-chapter-tile" data-collection="${slug}">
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
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Sports and Fitness collections">
  ${feelGoodDefs('hub-tile')}
  <rect width="${W}" height="${H}" fill="url(#hub-tile-track)"/>
  <circle cx="640" cy="96" r="180" fill="url(#hub-tile-wash)" opacity="0.6"/>
  <g transform="translate(0 ${H - 36})">${feelGoodLaneLines(W, 36)}</g>
  <g id="${MARKER}" data-sports-premium-art="v1" data-sports-feel-good-art-v2="hub-tile" data-collection="hub-tile">
    <g transform="translate(120 88) scale(0.92)">${feelGoodTrackScene()}</g>
  </g>${feelGoodArtFooter(FEEL_GOOD_TILE_MARKER)}
</svg>`;
}

/** Shield-badge portrait card for play spotlight duo (Phase 2). */
function heroSpotSvg(slug, label, inner) {
  const safe = esc(label);
  const W = 360;
  const H = 420;
  const id = `spot-${slug}`;
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${safe}">
  ${feelGoodDefs(id)}
  <rect width="${W}" height="${H}" fill="url(#${id}-track)"/>
  <circle cx="${W - 72}" cy="72" r="96" fill="url(#${id}-wash)" opacity="0.7"/>
  <path d="M180 28 L312 78 L336 210 L180 392 L24 210 L48 78 Z" fill="${TW.tealDeep}" opacity="0.12"/>
  <path d="M180 40 L296 84 L316 204 L180 368 L44 204 L64 84 Z" fill="${TW.mint}" stroke="${TW.teal}" stroke-width="4"/>
  <g id="${MARKER}" data-sports-premium-art="v1" data-sports-feel-good-art-v2="play-spotlight-shield" data-collection="${slug}">
    <g transform="translate(72 96) scale(0.92)">
      ${inner}
    </g>
  </g>${feelGoodArtFooter()}
</svg>`;
}

/** Lane-capsule horizontal icon for pick-your-gear strip (Phase 2). */
function chapterIconSvg(slug, label, inner) {
  const safe = esc(label);
  const W = 280;
  const H = 160;
  const id = `icon-${slug}`;
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${safe}">
  ${feelGoodDefs(id)}
  <rect width="${W}" height="${H}" fill="url(#${id}-track)"/>
  <rect x="16" y="28" width="248" height="104" rx="52" fill="${TW.mint}" stroke="${TW.teal}" stroke-width="3"/>
  <g id="${MARKER}" data-sports-premium-art="v1" data-sports-feel-good-art-v2="lane-capsule-icon" data-collection="${slug}">
    <g transform="translate(36 34) scale(0.42)">
      ${inner}
    </g>
  </g>${feelGoodArtFooter(FEEL_GOOD_ICON_MARKER)}
</svg>`;
}

function heroSvg(label, slug, inner, options = {}) {
  const { hubBanner = false } = options;
  const safe = esc(label);
  const W = 1440;
  const H = 560;
  if (hubBanner) {
    return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${safe}">
  ${defs('hero')}
  <rect width="${W}" height="${H}" fill="url(#hero-field)"/>
  ${motionStripes(W, H)}
  ${laneLines(W, H)}
  <g id="${MARKER}" data-sports-premium-art="v1" data-collection="${slug}">
    <g transform="translate(90 110) scale(1.05)">${arenaScene()}</g>
    <g transform="translate(760 130) scale(0.98)" opacity="0.95">${arenaScene()}</g>
  </g>
</svg>`;
  }
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${safe}">
  ${defs('hero')}
  <rect width="${W}" height="${H}" fill="url(#hero-field)"/>
  ${motionStripes(W, H)}
  ${laneLines(W, H)}
  ${vignetteGroup(slug, inner, 1.5, 800, 90)}
  <text x="96" y="396" font-family="system-ui,Segoe UI,sans-serif" font-size="13" font-weight="800" font-style="italic" letter-spacing="0.28em" fill="${P.limeSoft}">SPORTS &amp; FITNESS</text>
  <text x="96" y="448" font-family="system-ui,Segoe UI,sans-serif" font-size="36" font-weight="900" font-style="italic" fill="${P.white}">${safe.toUpperCase()}</text>
  <path d="M96 468h150" stroke="${P.lime}" stroke-width="8" transform="skewX(-18)"/>
</svg>`;
}

function tileSvg(label, slug, inner) {
  const safe = esc(label);
  const W = 800;
  const H = 480;
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${safe}">
  ${defs('tile')}
  <rect width="${W}" height="${H}" fill="url(#tile-field)"/>
  ${motionStripes(W, H)}
  ${laneLines(W, H)}
  ${vignetteGroup(slug, inner, 1.4, 180, 90)}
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
  'hero-spot-train-at-home.svg',
  heroSpotSvg('train-at-home', 'Train at home', VIGNETTES['fitness-and-yoga']),
);
write(
  'hero-spot-rally-ready.svg',
  heroSpotSvg('rally-ready', 'Rally ready', VIGNETTES['racket-sports']),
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
      phase: 'sports-feel-good-art-v2',
      feelGoodArt: FEEL_GOOD_ART_MARKER,
      feelGoodTile: FEEL_GOOD_TILE_MARKER,
      feelGoodIcon: FEEL_GOOD_ICON_MARKER,
      root: outRoot,
      filesWritten: files,
      marker: MARKER,
      orphansRemoved,
      slugs: SLUGS,
    },
    null,
    2,
  ),
);
