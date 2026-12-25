/**
 * Lighting premium SVG art pack — feel-good twilight glow v2.
 * Warm amber pools on bright enterprise canvas — no baked text in SVGs.
 * Overwrites only `public/assets/categories-experience/lighting/**`.
 * Run: pnpm catx:lighting:art:generate
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outRoot = path.join(__dirname, '..', 'public', 'assets', 'categories-experience', 'lighting');

const MARKER = 'lighting-premium-glow';
const FEEL_GOOD_ART_MARKER = 'lighting-feel-good-art-v2';
const FEEL_GOOD_TILE_MARKER = 'lighting-feel-good-tile-v2';
const DEPRECATED_ORPHANS = [];

/* Fluorescent palette — key names kept so the vignettes read unchanged:
   "charcoal*" are now luminous ice surfaces, "gold*" the cool tube glow. */
const P = {
  charcoal: '#eaf5fd',
  charcoalDeep: '#dcedfa',
  charcoalSoft: '#f4faff',
  amber: '#0ea5e9',
  gold: '#7dd3fc',
  goldSoft: '#bae6fd',
  cream: '#ffffff',
  bronze: '#64748b',
  wire: '#94a3b8',
};

/** Feel-good v2 twilight enterprise — warm pools on bright canvas (hero banner only). */
const TW = {
  canvas: '#fffbeb',
  canvasDeep: '#fef3c7',
  canvasSoft: '#fffdf7',
  glow: '#fbbf24',
  glowSoft: '#fde68a',
  edge: '#a5b4fc',
  bronze: '#78716c',
  wire: '#94a3b8',
  cream: '#ffffff',
};

const SLUGS = [
  'chandeliers',
  'pendant-lights',
  'ceiling-lights',
  'wall-lights',
  'table-lamps',
  'floor-lamps',
  'bulbs-and-tubes',
  'strip-and-cabinet-lighting',
  'outdoor-and-solar-lighting',
  'decorative-lighting',
];

const LABELS = {
  chandeliers: 'Chandeliers',
  'pendant-lights': 'Pendant Lights',
  'ceiling-lights': 'Ceiling Lights',
  'wall-lights': 'Wall Lights',
  'table-lamps': 'Table Lamps',
  'floor-lamps': 'Floor Lamps',
  'bulbs-and-tubes': 'Bulbs & Tubes',
  'strip-and-cabinet-lighting': 'Strip & Cabinet Lighting',
  'outdoor-and-solar-lighting': 'Outdoor & Solar Lighting',
  'decorative-lighting': 'Decorative Lighting',
};

function esc(s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function bulb(cx, cy, r) {
  return `
    <circle cx="${cx}" cy="${cy}" r="${r * 3.4}" fill="url(#GRAD-pool)"/>
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="${P.gold}"/>
    <circle cx="${cx}" cy="${cy}" r="${r * 0.45}" fill="${P.cream}"/>`;
}

/** Lit-fixture vignettes — 320×220 local space, warm charcoal rooms. */
const VIGNETTES = {
  chandeliers: `
    <path d="M160 20v34" stroke="${P.wire}" stroke-width="3"/>
    <path d="M160 54q-64 8-76 52M160 54q64 8 76 52M160 54q-28 12-30 54M160 54q28 12 30 54" fill="none" stroke="${P.bronze}" stroke-width="4" stroke-linecap="round"/>
    ${bulb(84, 112, 9)}${bulb(130, 114, 9)}${bulb(190, 114, 9)}${bulb(236, 112, 9)}
    <circle cx="160" cy="58" r="7" fill="${P.bronze}"/>`,
  'pendant-lights': `
    <path d="M100 12v58M160 12v82M220 12v58" stroke="${P.wire}" stroke-width="3"/>
    <path d="M78 70h44l-8 26h-28zM198 70h44l-8 26h-28z" fill="${P.charcoalSoft}" stroke="${P.bronze}" stroke-width="3"/>
    <path d="M136 94h48l-9 30h-30z" fill="${P.charcoalSoft}" stroke="${P.amber}" stroke-width="3"/>
    ${bulb(100, 108, 8)}${bulb(160, 138, 9)}${bulb(220, 108, 8)}`,
  'ceiling-lights': `
    <path d="M60 26h200" stroke="${P.wire}" stroke-width="4"/>
    <path d="M110 26a50 22 0 0 0 100 0z" fill="${P.charcoalSoft}" stroke="${P.bronze}" stroke-width="3"/>
    ${bulb(160, 52, 10)}
    <path d="M76 26a16 10 0 0 0 32 0zM212 26a16 10 0 0 0 32 0z" fill="${P.charcoalSoft}" stroke="${P.amber}" stroke-width="2.4"/>
    ${bulb(92, 40, 5)}${bulb(228, 40, 5)}`,
  'wall-lights': `
    <path d="M84 30v160M236 30v160" stroke="${P.charcoalSoft}" stroke-width="10"/>
    <path d="M84 96h26M236 96h-26" stroke="${P.bronze}" stroke-width="4"/>
    <path d="M110 82v28h20v-28zM210 82v28h-20v-28z" fill="${P.charcoalSoft}" stroke="${P.amber}" stroke-width="2.6"/>
    ${bulb(120, 96, 7)}${bulb(200, 96, 7)}
    <path d="M120 70q22-10 40 0M200 70q-22-10-40 0" stroke="${P.goldSoft}" stroke-width="2" fill="none" opacity="0.45"/>`,
  'table-lamps': `
    <path d="M70 186h180" stroke="${P.bronze}" stroke-width="5" stroke-linecap="round"/>
    <path d="M126 96h68l-12 44h-44z" fill="${P.charcoalSoft}" stroke="${P.amber}" stroke-width="3"/>
    ${bulb(160, 126, 9)}
    <path d="M160 140v30" stroke="${P.bronze}" stroke-width="5"/>
    <path d="M138 182q22-10 44 0" fill="${P.charcoalSoft}" stroke="${P.bronze}" stroke-width="4"/>
    <rect x="226" y="140" width="26" height="42" rx="4" fill="${P.charcoalSoft}" stroke="${P.wire}" stroke-width="2.4"/>
    <path d="M232 150h14M232 160h14" stroke="${P.goldSoft}" stroke-width="2" opacity="0.6"/>`,
  'floor-lamps': `
    <path d="M60 200h200" stroke="${P.bronze}" stroke-width="5" stroke-linecap="round"/>
    <path d="M132 44h56l-10 36h-36z" fill="${P.charcoalSoft}" stroke="${P.amber}" stroke-width="3"/>
    ${bulb(160, 68, 9)}
    <path d="M160 80v112" stroke="${P.bronze}" stroke-width="5"/>
    <path d="M132 196q28-12 56 0" fill="none" stroke="${P.bronze}" stroke-width="5"/>
    <path d="M226 118q20 10 14 40l-14 34" fill="none" stroke="${P.wire}" stroke-width="4"/>
    <path d="M214 108h28l-6 18h-18z" fill="${P.charcoalSoft}" stroke="${P.amber}" stroke-width="2.6"/>
    ${bulb(228, 120, 6)}`,
  'bulbs-and-tubes': `
    <circle cx="118" cy="102" r="34" fill="none" stroke="${P.amber}" stroke-width="3"/>
    ${bulb(118, 102, 12)}
    <path d="M106 136h24v18h-24z" fill="${P.wire}"/>
    <path d="M106 142h24M106 148h24" stroke="${P.charcoal}" stroke-width="2"/>
    <rect x="180" y="58" width="16" height="120" rx="8" fill="${P.charcoalSoft}" stroke="${P.goldSoft}" stroke-width="2.6"/>
    <rect x="184" y="66" width="8" height="104" rx="4" fill="${P.gold}" opacity="0.85"/>
    <rect x="222" y="58" width="16" height="120" rx="8" fill="${P.charcoalSoft}" stroke="${P.goldSoft}" stroke-width="2.6"/>
    <rect x="226" y="66" width="8" height="104" rx="4" fill="${P.goldSoft}" opacity="0.65"/>`,
  'strip-and-cabinet-lighting': `
    <path d="M70 66h180v14H70z" fill="${P.charcoalSoft}" stroke="${P.wire}" stroke-width="2.4"/>
    <path d="M78 86h164" stroke="${P.gold}" stroke-width="4" stroke-linecap="round"/>
    <path d="M78 92q82 30 164 0v10q-82 26-164 0z" fill="url(#GRAD-pool)"/>
    <path d="M70 140h180v14H70z" fill="${P.charcoalSoft}" stroke="${P.wire}" stroke-width="2.4"/>
    <path d="M78 160h164" stroke="${P.goldSoft}" stroke-width="4" stroke-linecap="round"/>
    <path d="M78 166q82 26 164 0v10q-82 22-164 0z" fill="url(#GRAD-pool)" opacity="0.8"/>`,
  'outdoor-and-solar-lighting': `
    <path d="M60 198h200" stroke="${P.bronze}" stroke-width="5" stroke-linecap="round"/>
    <path d="M110 198V70" stroke="${P.wire}" stroke-width="5"/>
    <path d="M92 70h36l-6-22h-24z" fill="${P.charcoalSoft}" stroke="${P.amber}" stroke-width="3"/>
    ${bulb(110, 62, 8)}
    <rect x="186" y="150" width="18" height="48" rx="3" fill="${P.wire}"/>
    <path d="M180 150h30l-4-14h-22z" fill="${P.charcoalSoft}" stroke="${P.goldSoft}" stroke-width="2.6"/>
    ${bulb(195, 144, 6)}
    <rect x="182" y="118" width="26" height="10" rx="2" fill="${P.goldSoft}" opacity="0.8" transform="rotate(-18 195 123)"/>
    <path d="M238 174q14-4 18 8" stroke="${P.goldSoft}" stroke-width="2.4" fill="none" opacity="0.6"/>`,
  'decorative-lighting': `
    <path d="M56 60q104 64 208 0" fill="none" stroke="${P.wire}" stroke-width="2.6"/>
    ${bulb(92, 76, 6)}${bulb(136, 90, 6)}${bulb(184, 90, 6)}${bulb(228, 76, 6)}
    <path d="M120 152h32v34a16 16 0 0 1-32 0z" fill="${P.charcoalSoft}" stroke="${P.amber}" stroke-width="2.6"/>
    ${bulb(136, 168, 7)}
    <path d="M126 152l10-12l10 12" fill="none" stroke="${P.bronze}" stroke-width="2.6"/>
    <path d="M188 148h36v44h-36z" fill="${P.charcoalSoft}" stroke="${P.goldSoft}" stroke-width="2.6"/>
    <path d="M188 148l18-14l18 14" fill="none" stroke="${P.goldSoft}" stroke-width="2.6"/>
    ${bulb(206, 170, 7)}`,
};

function toTwilightVignette(inner) {
  return inner
    .replaceAll(P.charcoalSoft, TW.canvasSoft)
    .replaceAll(P.charcoalDeep, TW.canvasDeep)
    .replaceAll(P.charcoal, TW.canvas)
    .replaceAll(P.amber, TW.glow)
    .replaceAll(P.goldSoft, TW.glowSoft)
    .replaceAll(P.gold, TW.glow)
    .replaceAll(P.bronze, TW.bronze)
    .replaceAll(P.wire, TW.wire)
    .replaceAll(P.cream, TW.cream);
}

const TW_VIGNETTES = Object.fromEntries(
  Object.entries(VIGNETTES).map(([slug, inner]) => [slug, toTwilightVignette(inner)]),
);

function feelGoodArtFooter(extra = '') {
  const lines = [`<!-- ${FEEL_GOOD_ART_MARKER} -->`];
  if (extra) lines.push(`<!-- ${extra} -->`);
  return `\n  ${lines.join('\n  ')}`;
}

function twilightBulb(idPrefix, cx, cy, r) {
  return `
    <circle cx="${cx}" cy="${cy}" r="${r * 3.2}" fill="url(#${idPrefix}-pool)"/>
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="${TW.glow}"/>
    <circle cx="${cx}" cy="${cy}" r="${r * 0.42}" fill="${TW.cream}"/>`;
}

/** Compact spotlight card for feel-good ambient beam duo (Phase 2). */
function heroSpotSvg(slug, label, inner) {
  const safe = esc(label);
  const W = 640;
  const H = 360;
  const id = `spot-${slug}`;
  const scoped = inner.replaceAll('url(#GRAD-pool)', `url(#${id}-pool)`);
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${safe}">
  ${twilightDefs(id)}
  <rect width="${W}" height="${H}" fill="url(#${id}-room)"/>
  <circle cx="${W - 96}" cy="72" r="120" fill="url(#${id}-edge)" opacity="0.75"/>
  <ellipse cx="${W / 2}" cy="${H - 28}" rx="260" ry="36" fill="url(#${id}-floorpool)"/>
  <g id="${MARKER}" data-lighting-premium-art="v1" data-lighting-feel-good-art-v2="ambient-beam" data-collection="${slug}">
    <g transform="translate(130 62) scale(1.05)">
      ${scoped}
    </g>
  </g>${feelGoodArtFooter()}
</svg>`;
}

/** Lantern-arch portrait icon for choose-your-glow strip (Phase 2). */
function chapterIconSvg(slug, label, inner) {
  const safe = esc(label);
  const W = 240;
  const H = 280;
  const id = `icon-${slug}`;
  const scoped = inner.replaceAll('url(#GRAD-pool)', `url(#${id}-pool)`);
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${safe}">
  ${twilightDefs(id)}
  <path d="M16 88 Q120 16 224 88 V264 H16 Z" fill="url(#${id}-room)"/>
  <circle cx="196" cy="52" r="52" fill="url(#${id}-edge)" opacity="0.8"/>
  ${twilightBulb(id, 196, 52, 10)}
  <g id="${MARKER}" data-lighting-premium-art="v1" data-lighting-feel-good-art-v2="lantern-arch-icon" data-collection="${slug}">
    <g transform="translate(18 36) scale(0.58)">
      ${scoped}
    </g>
  </g>${feelGoodArtFooter('lighting-feel-good-icon-v2')}
</svg>`;
}

function twilightDefs(idPrefix) {
  return `
  <defs>
    <linearGradient id="${idPrefix}-room" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${TW.canvasDeep}"/>
      <stop offset="55%" stop-color="${TW.canvas}"/>
      <stop offset="100%" stop-color="${TW.canvasSoft}"/>
    </linearGradient>
    <radialGradient id="${idPrefix}-pool" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="0.92"/>
      <stop offset="28%" stop-color="${TW.glow}" stop-opacity="0.55"/>
      <stop offset="100%" stop-color="${TW.glow}" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="${idPrefix}-floorpool" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0%" stop-color="${TW.glowSoft}" stop-opacity="0.42"/>
      <stop offset="100%" stop-color="${TW.glow}" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="${idPrefix}-edge" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0%" stop-color="${TW.edge}" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="${TW.edge}" stop-opacity="0"/>
    </radialGradient>
  </defs>`;
}

function twilightRoom(idPrefix) {
  const pool = (cx, cy, r) =>
    `<circle cx="${cx}" cy="${cy}" r="${r * 3.2}" fill="url(#${idPrefix}-pool)"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="${TW.glow}"/><circle cx="${cx}" cy="${cy}" r="${r * 0.42}" fill="${TW.cream}"/>`;
  return `
    <path d="M0 258h520" stroke="${TW.bronze}" stroke-width="4" opacity="0.45"/>
    <ellipse cx="120" cy="258" rx="130" ry="26" fill="url(#${idPrefix}-floorpool)"/>
    <ellipse cx="400" cy="258" rx="120" ry="24" fill="url(#${idPrefix}-floorpool)"/>
    <circle cx="420" cy="80" r="160" fill="url(#${idPrefix}-edge)" opacity="0.85"/>
    <path d="M96 10v66M168 10v92" stroke="${TW.wire}" stroke-width="3"/>
    <path d="M74 76h44l-8 26h-28z" fill="${TW.canvasSoft}" stroke="${TW.bronze}" stroke-width="3"/>
    <path d="M146 102h44l-8 26h-28z" fill="${TW.canvasSoft}" stroke="${TW.glow}" stroke-width="3"/>
    ${pool(96, 114, 8)}${pool(168, 140, 8)}
    <path d="M300 74h52l-9 32h-34z" fill="${TW.canvasSoft}" stroke="${TW.glow}" stroke-width="3"/>
    ${pool(326, 96, 9)}
    <path d="M326 106v138" stroke="${TW.bronze}" stroke-width="5"/>
    <path d="M298 252q28-12 56 0" fill="none" stroke="${TW.bronze}" stroke-width="5"/>
    <rect x="404" y="196" width="84" height="58" rx="6" fill="${TW.canvasSoft}" stroke="${TW.wire}" stroke-width="3"/>
    <path d="M420 148h52l-10 36h-32z" fill="${TW.canvasSoft}" stroke="${TW.glow}" stroke-width="3"/>
    ${pool(446, 172, 8)}
    <path d="M446 184v12" stroke="${TW.bronze}" stroke-width="4"/>`;
}

function feelGoodHubBannerSvg() {
  const W = 1440;
  const H = 560;
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Lighting">
  ${twilightDefs('hero')}
  <rect width="${W}" height="${H}" fill="url(#hero-room)"/>
  <circle cx="220" cy="140" r="280" fill="url(#hero-pool)" opacity="0.75"/>
  <circle cx="1180" cy="200" r="320" fill="url(#hero-pool)" opacity="0.55"/>
  <circle cx="720" cy="420" r="240" fill="url(#hero-edge)" opacity="0.7"/>
  <g id="${MARKER}" data-lighting-premium-art="v1" data-lighting-feel-good-art-v2="switch-on-panorama" data-collection="hub">
    <g transform="translate(60 140) scale(1.05)">${twilightRoom('hero')}</g>
    <g transform="translate(680 170) scale(0.92)" opacity="0.94">${twilightRoom('hero')}</g>
  </g>${feelGoodArtFooter()}
</svg>`;
}

function feelGoodVignetteGroup(idPrefix, slug, inner, scale, tx, ty) {
  const scoped = inner.replaceAll('url(#GRAD-pool)', `url(#${idPrefix}-pool)`);
  return `
  <g id="${MARKER}" data-lighting-premium-art="v1" data-lighting-feel-good-art-v2="collection-vignette" data-collection="${slug}">
    <g transform="translate(${tx} ${ty}) scale(${scale})">
      ${scoped}
    </g>
  </g>`;
}

function feelGoodHeroSvg(label, slug, inner) {
  const safe = esc(label);
  const W = 1440;
  const H = 560;
  const id = `hero-${slug}`;
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${safe}">
  ${twilightDefs(id)}
  <rect width="${W}" height="${H}" fill="url(#${id}-room)"/>
  <circle cx="${W - 260}" cy="90" r="210" fill="url(#${id}-edge)" opacity="0.75"/>
  <ellipse cx="420" cy="${H - 60}" rx="320" ry="56" fill="url(#${id}-floorpool)"/>
  ${feelGoodVignetteGroup(id, slug, inner, 1.35, 780, 130)}${feelGoodArtFooter()}
</svg>`;
}

function feelGoodHubTileSvg() {
  const W = 800;
  const H = 480;
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Twilight glow collections">
  ${twilightDefs('tile')}
  <rect width="${W}" height="${H}" fill="url(#tile-room)"/>
  <circle cx="${W - 140}" cy="70" r="120" fill="url(#tile-edge)" opacity="0.8"/>
  <ellipse cx="${W / 2}" cy="${H - 44}" rx="320" ry="52" fill="url(#tile-floorpool)"/>
  <g id="${MARKER}" data-lighting-premium-art="v1" data-lighting-feel-good-art-v2="hub-tile" data-collection="hub-tile">
    <g transform="translate(140 90) scale(0.92)">${twilightRoom('tile')}</g>
  </g>
  <rect x="0" y="${H - 6}" width="${W}" height="6" fill="${TW.glow}" opacity="0.85"/>${feelGoodArtFooter(FEEL_GOOD_TILE_MARKER)}
</svg>`;
}

function feelGoodTileSvg(label, slug, inner) {
  const safe = esc(label);
  const W = 800;
  const H = 480;
  const id = `tile-${slug}`;
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${safe}">
  ${twilightDefs(id)}
  <rect width="${W}" height="${H}" fill="url(#${id}-room)"/>
  <circle cx="${W - 140}" cy="70" r="120" fill="url(#${id}-edge)" opacity="0.75"/>
  <ellipse cx="${W / 2}" cy="${H - 44}" rx="320" ry="52" fill="url(#${id}-floorpool)"/>
  ${feelGoodVignetteGroup(id, slug, inner, 1.1, 190, 120)}
  <rect x="0" y="${H - 6}" width="${W}" height="6" fill="${TW.glow}" opacity="0.85"/>${feelGoodArtFooter(FEEL_GOOD_TILE_MARKER)}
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
  'hero-spot-fill-the-room.svg',
  heroSpotSvg('fill-the-room', 'Fill the room', TW_VIGNETTES['ceiling-lights']),
);
write(
  'hero-spot-focus-the-corner.svg',
  heroSpotSvg('focus-the-corner', 'Focus the corner', TW_VIGNETTES['table-lamps']),
);
files += 4;

for (const slug of SLUGS) {
  const label = LABELS[slug];
  const inner = TW_VIGNETTES[slug];
  write(`collections/${slug}-hero.svg`, feelGoodHeroSvg(label, slug, inner));
  write(`collections/${slug}-bg.svg`, feelGoodTileSvg(label, slug, inner));
  write(`collections/${slug}-icon.svg`, chapterIconSvg(slug, label, inner));
  files += 3;
}

console.log(
  JSON.stringify(
    {
      ok: true,
      phase: 'lighting-premium-art-v2-feel-good',
      feelGoodArt: FEEL_GOOD_ART_MARKER,
      feelGoodTile: FEEL_GOOD_TILE_MARKER,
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
