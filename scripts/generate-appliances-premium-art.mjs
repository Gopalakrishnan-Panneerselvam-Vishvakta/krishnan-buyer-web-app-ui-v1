/**
 * Home Appliances premium SVG art pack — feel-good v2 quiet utility showroom.
 * Bright #eaeded canvas, steel-blue utility silhouettes, no baked text.
 * Overwrites only `public/assets/categories-experience/home-appliances/**`.
 * Run: pnpm catx:appliances:art:generate
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outRoot = path.join(__dirname, '..', 'public', 'assets', 'categories-experience', 'home-appliances');

const MARKER = 'appliances-premium-showroom';
const FEEL_GOOD_ART_MARKER = 'appliances-feel-good-art-v2';
const FEEL_GOOD_TILE_MARKER = 'appliances-feel-good-tile-v2';
const FEEL_GOOD_ICON_MARKER = 'appliances-feel-good-icon-v2';

/** Legacy paths removed on feel-good v2 regenerate — keep empty unless deprecating. */
const DEPRECATED_ORPHANS = [];

const P = {
  white: '#ffffff',
  floor: '#f8fafc',
  steel: '#475569',
  steelSoft: '#94a3b8',
  blue: '#1d4ed8',
  blueBright: '#3b82f6',
  blueSoft: '#dbeafe',
  ink: '#0f172a',
  plinth: '#cbd5e1',
};

const TW = {
  canvas: '#ffffff',
  canvasMid: '#f8fafc',
  canvasSoft: '#eaeded',
  blue: '#1d4ed8',
  blueBright: '#3b82f6',
  blueSoft: '#dbeafe',
  bluePale: '#eff6ff',
  steel: '#475569',
  plinth: '#cbd5e1',
};

const SLUGS = [
  'large-appliances',
  'kitchen-appliances',
  'small-appliances',
  'home-care',
  'cooling-and-air-treatment',
  'laundry-and-garment-care',
  'water-solutions',
  'dishwashers',
  'personal-care-appliances',
  'appliance-accessories',
];

const LABELS = {
  'large-appliances': 'Large Appliances',
  'kitchen-appliances': 'Kitchen Appliances',
  'small-appliances': 'Small Appliances',
  'home-care': 'Home Care',
  'cooling-and-air-treatment': 'Cooling & Air Treatment',
  'laundry-and-garment-care': 'Laundry & Garment Care',
  'water-solutions': 'Water Solutions',
  dishwashers: 'Dishwashers',
  'personal-care-appliances': 'Personal Care Appliances',
  'appliance-accessories': 'Appliance Accessories',
};

function esc(s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function podium(cx, w, y) {
  return `<rect x="${cx - w / 2}" y="${y}" width="${w}" height="12" rx="4" fill="${P.plinth}"/>`;
}

function feelGoodArtFooter(extra = '') {
  const lines = [`<!-- ${FEEL_GOOD_ART_MARKER} -->`];
  if (extra) lines.push(`<!-- ${extra} -->`);
  return `\n  ${lines.join('\n  ')}`;
}

function feelGoodDefs(idPrefix) {
  return `
  <defs>
    <linearGradient id="${idPrefix}-utility" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${TW.canvas}"/>
      <stop offset="55%" stop-color="${TW.canvasMid}"/>
      <stop offset="100%" stop-color="${TW.canvasSoft}"/>
    </linearGradient>
    <radialGradient id="${idPrefix}-wash" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0%" stop-color="${TW.blueSoft}" stop-opacity="0.45"/>
      <stop offset="100%" stop-color="${TW.blueBright}" stop-opacity="0"/>
    </radialGradient>
  </defs>`;
}

function feelGoodSpecGrid(w, h) {
  const cols = Math.floor(w / 88);
  const rows = Math.floor(h / 88);
  const vLines = Array.from({ length: cols }, (_, i) => `<path d="M${(i + 1) * 88} 0V${h}"/>`).join('');
  const hLines = Array.from({ length: rows }, (_, i) => `<path d="M0 ${(i + 1) * 88}H${w}"/>`).join('');
  return `
  <g stroke="${TW.blue}" stroke-width="1" opacity="0.04">
    ${vLines}
    ${hLines}
  </g>`;
}

function feelGoodSpecShelfLine(w, h = 48) {
  return `
  <path d="M0 ${h - 28}h${w}" stroke="${TW.plinth}" stroke-width="5"/>
  <path d="M0 ${h - 8}h${w}" stroke="${TW.blue}" stroke-width="4" opacity="0.55"/>`;
}

/** Quiet utility shelf vignette — 520×300 local. */
function feelGoodUtilityShelfScene() {
  return `
    <path d="M0 270h420" stroke="${TW.plinth}" stroke-width="6"/>
    <rect x="24" y="92" width="78" height="148" rx="8" fill="${TW.canvas}" stroke="${TW.steel}" stroke-width="3"/>
    <path d="M24 144h78" stroke="${TW.steel}" stroke-width="3"/>
    <path d="M88 108v18" stroke="${TW.blue}" stroke-width="4" stroke-linecap="round"/>
    <rect x="128" y="124" width="88" height="112" rx="10" fill="${TW.canvas}" stroke="${TW.steel}" stroke-width="3"/>
    <circle cx="172" cy="184" r="28" fill="${TW.blueSoft}" stroke="${TW.blue}" stroke-width="3"/>
    <path d="M156 176q16 14 32 0" stroke="${TW.blueBright}" stroke-width="3" fill="none"/>
    <rect x="248" y="98" width="108" height="42" rx="10" fill="${TW.canvas}" stroke="${TW.steel}" stroke-width="3"/>
    <path d="M260 124h84" stroke="${TW.blue}" stroke-width="3"/>
    <path d="M272 148q8 8 0 18M304 148q8 8 0 18M336 148q8 8 0 18" stroke="${TW.blueBright}" stroke-width="3" fill="none" stroke-linecap="round"/>
    <rect x="378" y="112" width="58" height="120" rx="8" fill="${TW.canvas}" stroke="${TW.steel}" stroke-width="3"/>
    <circle cx="407" cy="188" r="16" fill="${TW.blueSoft}" stroke="${TW.blue}" stroke-width="2.6"/>`;
}

/** Flat appliance vignettes — 320×220 local space, steel/blue on white. */
const VIGNETTES = {
  'large-appliances': `
    <rect x="86" y="52" width="70" height="128" rx="8" fill="${P.white}" stroke="${P.steel}" stroke-width="3"/>
    <path d="M86 100h70" stroke="${P.steel}" stroke-width="3"/>
    <path d="M144 76v14M144 116v20" stroke="${P.blue}" stroke-width="4" stroke-linecap="round"/>
    <rect x="176" y="72" width="66" height="108" rx="8" fill="${P.white}" stroke="${P.steel}" stroke-width="3"/>
    <circle cx="209" cy="126" r="26" fill="${P.blueSoft}" stroke="${P.blue}" stroke-width="3"/>
    <circle cx="209" cy="126" r="12" fill="none" stroke="${P.blueBright}" stroke-width="2.6"/>
    <path d="M186 88h20" stroke="${P.blue}" stroke-width="3" stroke-linecap="round"/>
    ${podium(164, 200, 184)}`,
  'kitchen-appliances': `
    <rect x="80" y="96" width="56" height="70" rx="8" fill="${P.white}" stroke="${P.steel}" stroke-width="3"/>
    <path d="M96 96v-20q0-10 12-10t12 10v20" fill="none" stroke="${P.blue}" stroke-width="3"/>
    <circle cx="108" cy="130" r="14" fill="${P.blueSoft}"/>
    <rect x="152" y="80" width="52" height="86" rx="10" fill="${P.white}" stroke="${P.steel}" stroke-width="3"/>
    <path d="M164 80v-12h28l8 12" fill="none" stroke="${P.steel}" stroke-width="3"/>
    <path d="M164 110h28M164 128h28" stroke="${P.blue}" stroke-width="3"/>
    <path d="M220 166v-56q0-14 14-14t14 14v56" fill="none" stroke="${P.steel}" stroke-width="3"/>
    <rect x="214" y="120" width="40" height="46" rx="6" fill="${P.blueSoft}" stroke="${P.blue}" stroke-width="2.6"/>
    ${podium(166, 200, 170)}`,
  'small-appliances': `
    <path d="M84 148l24-56h44l10 56z" fill="${P.white}" stroke="${P.steel}" stroke-width="3"/>
    <path d="M96 132h56" stroke="${P.blue}" stroke-width="3"/>
    <circle cx="120" cy="82" r="6" fill="${P.blue}"/>
    <circle cx="212" cy="104" r="34" fill="none" stroke="${P.steel}" stroke-width="3"/>
    <path d="M212 104l20-14M212 104l-22-8M212 104l4 24" stroke="${P.blueBright}" stroke-width="3" stroke-linecap="round"/>
    <circle cx="212" cy="104" r="6" fill="${P.blue}"/>
    <rect x="196" y="142" width="32" height="10" rx="4" fill="${P.steelSoft}"/>
    ${podium(160, 190, 158)}`,
  'home-care': `
    <path d="M104 168v-64q0-30 26-30t26 30v18" fill="none" stroke="${P.steel}" stroke-width="4"/>
    <rect x="84" y="150" width="52" height="30" rx="8" fill="${P.white}" stroke="${P.steel}" stroke-width="3"/>
    <circle cx="98" cy="180" r="7" fill="${P.blue}"/><circle cx="124" cy="180" r="7" fill="${P.blue}"/>
    <path d="M156 122h34l14 46h-56z" fill="${P.blueSoft}" stroke="${P.blue}" stroke-width="3"/>
    <rect x="216" y="96" width="34" height="76" rx="8" fill="${P.white}" stroke="${P.steel}" stroke-width="3"/>
    <path d="M224 112h18M224 128h18M224 144h18" stroke="${P.blueBright}" stroke-width="2.6"/>
    ${podium(166, 200, 184)}`,
  'cooling-and-air-treatment': `
    <rect x="76" y="80" width="120" height="44" rx="10" fill="${P.white}" stroke="${P.steel}" stroke-width="3"/>
    <path d="M88 108h96" stroke="${P.blue}" stroke-width="3"/>
    <path d="M100 132q10 10 0 22M136 132q10 10 0 22M172 132q10 10 0 22" stroke="${P.blueBright}" stroke-width="3" fill="none" stroke-linecap="round"/>
    <rect x="216" y="72" width="40" height="104" rx="8" fill="${P.white}" stroke="${P.steel}" stroke-width="3"/>
    <path d="M224 88h24M224 100h24" stroke="${P.blue}" stroke-width="2.6"/>
    <circle cx="236" cy="140" r="14" fill="${P.blueSoft}" stroke="${P.blue}" stroke-width="2.6"/>
    ${podium(166, 200, 182)}`,
  'laundry-and-garment-care': `
    <rect x="84" y="64" width="92" height="112" rx="10" fill="${P.white}" stroke="${P.steel}" stroke-width="3"/>
    <circle cx="130" cy="126" r="32" fill="${P.blueSoft}" stroke="${P.blue}" stroke-width="3"/>
    <path d="M110 118q20 18 40 0" stroke="${P.blueBright}" stroke-width="3" fill="none"/>
    <path d="M92 80h24M148 80h16" stroke="${P.blue}" stroke-width="3" stroke-linecap="round"/>
    <path d="M196 152l22-58h30l-8 58z" fill="${P.white}" stroke="${P.steel}" stroke-width="3"/>
    <path d="M206 130h40" stroke="${P.blue}" stroke-width="2.6"/>
    ${podium(166, 200, 180)}`,
  'water-solutions': `
    <rect x="88" y="60" width="64" height="116" rx="10" fill="${P.white}" stroke="${P.steel}" stroke-width="3"/>
    <path d="M96 84h48" stroke="${P.blue}" stroke-width="3"/>
    <path d="M120 108q-14 18 0 32q14-14 0-32z" fill="${P.blueSoft}" stroke="${P.blueBright}" stroke-width="2.6"/>
    <path d="M152 140h20v-40" fill="none" stroke="${P.steelSoft}" stroke-width="4"/>
    <rect x="188" y="76" width="58" height="70" rx="10" fill="${P.white}" stroke="${P.steel}" stroke-width="3"/>
    <path d="M198 96h38M198 112h38" stroke="${P.blue}" stroke-width="2.6"/>
    <path d="M217 146v18q-12 10 0 18q12-8 0-18" fill="none" stroke="${P.blueBright}" stroke-width="2.6"/>
    ${podium(164, 196, 186)}`,
  dishwashers: `
    <rect x="96" y="60" width="128" height="120" rx="10" fill="${P.white}" stroke="${P.steel}" stroke-width="3"/>
    <path d="M96 92h128" stroke="${P.steel}" stroke-width="3"/>
    <path d="M108 76h44" stroke="${P.blue}" stroke-width="4" stroke-linecap="round"/>
    <circle cx="204" cy="76" r="6" fill="${P.blueBright}"/>
    <circle cx="136" cy="132" r="20" fill="none" stroke="${P.blueSoft}" stroke-width="5"/>
    <circle cx="184" cy="132" r="14" fill="none" stroke="${P.blueSoft}" stroke-width="5"/>
    <path d="M120 164h80" stroke="${P.blue}" stroke-width="2.6" stroke-dasharray="4 7"/>
    ${podium(160, 200, 184)}`,
  'personal-care-appliances': `
    <path d="M96 84h44v56q0 14-14 14h-16q-14 0-14-14z" fill="${P.white}" stroke="${P.steel}" stroke-width="3"/>
    <path d="M104 84v-14h28v14" fill="none" stroke="${P.blue}" stroke-width="3"/>
    <path d="M104 108h28" stroke="${P.blueBright}" stroke-width="2.6"/>
    <path d="M118 154v22" stroke="${P.steel}" stroke-width="4"/>
    <path d="M172 92q34-18 60 6q-8 30-42 26l-8 46" fill="none" stroke="${P.steel}" stroke-width="4"/>
    <path d="M182 100q22-10 38 4" stroke="${P.blueBright}" stroke-width="3" fill="none"/>
    <circle cx="230" cy="170" r="10" fill="${P.blueSoft}" stroke="${P.blue}" stroke-width="2.4"/>
    ${podium(164, 190, 186)}`,
  'appliance-accessories': `
    <rect x="80" y="88" width="76" height="76" rx="8" fill="${P.white}" stroke="${P.steel}" stroke-width="3"/>
    <rect x="94" y="104" width="48" height="24" rx="4" fill="${P.blueSoft}"/>
    <rect x="106" y="112" width="24" height="8" rx="2" fill="${P.blue}"/>
    <circle cx="104" cy="146" r="7" fill="${P.blue}"/><circle cx="132" cy="146" r="7" fill="${P.steelSoft}"/>
    <path d="M180 96q26-18 52 0v64q-26 18-52 0z" fill="${P.blueSoft}" stroke="${P.blue}" stroke-width="3"/>
    <path d="M192 116h28M192 132h28" stroke="${P.white}" stroke-width="4"/>
    <path d="M236 76l14-12M244 88l16-6" stroke="${P.blueBright}" stroke-width="3" stroke-linecap="round"/>
    ${podium(166, 200, 170)}`,
};

function feelGoodHubBannerSvg() {
  const W = 1440;
  const H = 560;
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Home Appliances">
  ${feelGoodDefs('hero')}
  <rect width="${W}" height="${H}" fill="url(#hero-utility)"/>
  <circle cx="220" cy="150" r="260" fill="url(#hero-wash)" opacity="0.7"/>
  <circle cx="1220" cy="170" r="280" fill="url(#hero-wash)" opacity="0.55"/>
  <ellipse cx="720" cy="470" rx="460" ry="58" fill="${TW.bluePale}" opacity="0.42"/>
  ${feelGoodSpecGrid(W, H)}
  <g id="${MARKER}" data-appliances-premium-art="v1" data-appliances-feel-good-art-v2="quiet-utility-panorama" data-collection="hub">
    <g transform="translate(48 130) scale(0.98)">${feelGoodUtilityShelfScene()}</g>
    <g transform="translate(520 118) scale(1.02)">
      <path d="M0 280h520" stroke="${TW.plinth}" stroke-width="6"/>
      <rect x="40" y="78" width="92" height="162" rx="8" fill="${TW.canvas}" stroke="${TW.steel}" stroke-width="3"/>
      <path d="M40 136h92" stroke="${TW.steel}" stroke-width="3"/>
      <rect x="168" y="112" width="104" height="128" rx="10" fill="${TW.canvas}" stroke="${TW.steel}" stroke-width="3"/>
      <circle cx="220" cy="188" r="34" fill="${TW.blueSoft}" stroke="${TW.blue}" stroke-width="3"/>
      <rect x="304" y="88" width="128" height="48" rx="10" fill="${TW.canvas}" stroke="${TW.steel}" stroke-width="3"/>
      <path d="M318 118h100" stroke="${TW.blue}" stroke-width="3"/>
      <rect x="456" y="102" width="70" height="138" rx="8" fill="${TW.canvas}" stroke="${TW.steel}" stroke-width="3"/>
      <path d="M468 124h46" stroke="${TW.blue}" stroke-width="2.6"/>
    </g>
    <g transform="translate(980 140) scale(0.96)" opacity="0.94">
      <path d="M0 260h400" stroke="${TW.plinth}" stroke-width="6"/>
      <rect x="20" y="96" width="72" height="136" rx="8" fill="${TW.canvas}" stroke="${TW.steel}" stroke-width="3"/>
      <rect x="118" y="118" width="96" height="114" rx="10" fill="${TW.canvas}" stroke="${TW.steel}" stroke-width="3"/>
      <circle cx="166" cy="182" r="26" fill="${TW.blueSoft}" stroke="${TW.blue}" stroke-width="3"/>
      <rect x="238" y="104" width="112" height="40" rx="10" fill="${TW.canvas}" stroke="${TW.steel}" stroke-width="3"/>
      <rect x="368" y="108" width="52" height="124" rx="8" fill="${TW.canvas}" stroke="${TW.steel}" stroke-width="3"/>
    </g>
    <path d="M120 420 Q720 380 1320 420" stroke="#93c5fd" stroke-width="2" fill="none" opacity="0.35"/>
    <path d="M180 438 Q720 408 1260 438" stroke="#bfdbfe" stroke-width="1.5" fill="none" opacity="0.28"/>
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
  <rect width="${W}" height="${H}" fill="url(#${id}-utility)"/>
  <circle cx="${W - 280}" cy="120" r="240" fill="url(#${id}-wash)" opacity="0.65"/>
  <ellipse cx="720" cy="480" rx="420" ry="64" fill="${TW.bluePale}" opacity="0.35"/>
  ${feelGoodSpecGrid(W, H)}
  <g transform="translate(0 ${H - 48})">${feelGoodSpecShelfLine(W, 48)}</g>
  <g id="${MARKER}" data-appliances-premium-art="v1" data-appliances-feel-good-art-v2="collection-chapter-hero" data-collection="${slug}">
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
  <rect width="${W}" height="${H}" fill="url(#${id}-utility)"/>
  <circle cx="640" cy="80" r="160" fill="url(#${id}-wash)" opacity="0.55"/>
  ${feelGoodSpecGrid(W, H)}
  <g transform="translate(0 ${H - 36})">${feelGoodSpecShelfLine(W, 36)}</g>
  <g id="${MARKER}" data-appliances-premium-art="v1" data-appliances-feel-good-art-v2="collection-chapter-tile" data-collection="${slug}">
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
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Home Appliances collections">
  ${feelGoodDefs('hub-tile')}
  <rect width="${W}" height="${H}" fill="url(#hub-tile-utility)"/>
  <circle cx="640" cy="96" r="180" fill="url(#hub-tile-wash)" opacity="0.6"/>
  ${feelGoodSpecGrid(W, H)}
  <g transform="translate(0 ${H - 36})">${feelGoodSpecShelfLine(W, 36)}</g>
  <g id="${MARKER}" data-appliances-premium-art="v1" data-appliances-feel-good-art-v2="hub-tile" data-collection="hub-tile">
    <g transform="translate(120 88) scale(0.92)">${feelGoodUtilityShelfScene()}</g>
  </g>${feelGoodArtFooter(FEEL_GOOD_TILE_MARKER)}
</svg>`;
}

/** Spec-sheet portrait card for power spotlight duo (Phase 2). */
function heroSpotSvg(slug, label, inner) {
  const safe = esc(label);
  const W = 360;
  const H = 420;
  const id = `spot-${slug}`;
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${safe}">
  ${feelGoodDefs(id)}
  <rect width="${W}" height="${H}" fill="url(#${id}-utility)"/>
  <circle cx="${W - 72}" cy="72" r="96" fill="url(#${id}-wash)" opacity="0.7"/>
  <rect x="0" y="0" width="14" height="${H}" fill="#16a34a"/>
  <rect x="14" y="0" width="8" height="${H}" fill="#eab308"/>
  <rect x="22" y="0" width="8" height="${H}" fill="#f97316"/>
  <rect x="30" y="24" width="${W - 48}" height="${H - 48}" rx="12" fill="${P.white}" stroke="${P.blue}" stroke-width="3" opacity="0.92"/>
  <g id="${MARKER}" data-appliances-premium-art="v1" data-appliances-feel-good-art-v2="spec-sheet-spotlight" data-collection="${slug}">
    <g transform="translate(48 72) scale(0.88)">
      ${inner}
    </g>
  </g>${feelGoodArtFooter()}
</svg>`;
}

/** Spec-chip horizontal icon for browse-the-floor strip (Phase 2). */
function chapterIconSvg(slug, label, inner) {
  const safe = esc(label);
  const W = 280;
  const H = 160;
  const id = `icon-${slug}`;
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${safe}">
  ${feelGoodDefs(id)}
  <rect width="${W}" height="${H}" fill="url(#${id}-utility)"/>
  <rect x="16" y="28" width="248" height="104" rx="12" fill="#eff6ff" stroke="${P.blue}" stroke-width="3"/>
  <g id="${MARKER}" data-appliances-premium-art="v1" data-appliances-feel-good-art-v2="spec-chip-icon" data-collection="${slug}">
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
  'hero-spot-cool-the-room.svg',
  heroSpotSvg('cool-the-room', 'Cool the room', VIGNETTES['cooling-and-air-treatment']),
);
write(
  'hero-spot-morning-counter.svg',
  heroSpotSvg('morning-counter', 'Morning counter', VIGNETTES['kitchen-appliances']),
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
      phase: 'appliances-feel-good-art-v2',
      feelGoodArt: FEEL_GOOD_ART_MARKER,
      feelGoodTile: FEEL_GOOD_TILE_MARKER,
      feelGoodIcon: FEEL_GOOD_ICON_MARKER,
      root: outRoot,
      filesWritten: files,
      marker: MARKER,
      orphansRemoved,
      slugs: SLUGS,
      heroSpots: ['hero-spot-cool-the-room.svg', 'hero-spot-morning-counter.svg'],
    },
    null,
    2,
  ),
);
