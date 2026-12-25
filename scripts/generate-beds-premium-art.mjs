/**
 * Beds & Mattresses premium SVG art pack — serene daybreak "sleep sanctuary".
 * Feel-good v2 sweep (Phase 6): regenerates full 34-file pack, removes deprecated orphans.
 * Overwrites only `public/assets/categories-experience/beds-and-mattresses/**`.
 * Run: node scripts/generate-beds-premium-art.mjs
 * @see BEDS-HUB-FEEL-GOOD-REDESIGN-PLAN.md
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outRoot = path.join(__dirname, '..', 'public', 'assets', 'categories-experience', 'beds-and-mattresses');

/** Smoke + validator marker — keep for backwards-compatible art checks. */
const MARKER = 'beds-premium-dusk';
/** Feel-good art sweep marker (Phase 6) — present on every generated SVG. */
const FEEL_GOOD_ART_MARKER = 'beds-feel-good-art-v2';
const FEEL_GOOD_TILE_MARKER = 'beds-feel-good-tile-v2';

/** Removed sponsor slot — delete if present; generator never recreates these. */
const DEPRECATED_ORPHANS = ['sponsor-emma-mattresses.svg'];

const PALETTE = {
  skyTop: '#eff6ff',
  skyMid: '#dbeafe',
  skyLow: '#7dd3fc',
  hillFar: '#93c5fd',
  hillNear: '#7dd3fc',
  lavender: '#38bdf8',
  lavenderBright: '#0ea5e9',
  moonlight: '#ffffff',
  moon: '#fde68a',
  star: '#bae6fd',
  silhouette: '#64748b',
  wood: '#94a3b8',
  duvet: '#dbeafe',
};

const SLUGS = [
  'beds',
  'mattresses',
  'storage-beds',
  'sofa-cum-beds',
  'bunk-and-loft-beds',
  'bed-frames-and-bases',
  'kids-and-baby-beds',
  'bed-accessories',
  'mattress-accessories',
  'bedroom-storage',
];

const LABELS = {
  beds: 'Beds',
  mattresses: 'Mattresses',
  'storage-beds': 'Storage Beds',
  'sofa-cum-beds': 'Sofa Cum Beds',
  'bunk-and-loft-beds': 'Bunk & Loft Beds',
  'bed-frames-and-bases': 'Bed Frames & Bases',
  'kids-and-baby-beds': 'Kids & Baby Beds',
  'bed-accessories': 'Bed Accessories',
  'mattress-accessories': 'Mattress Accessories',
  'bedroom-storage': 'Bedroom Storage',
};

/** Silhouetted rest vignettes — 320×200 local space, moonlit outlines on dusk. */
const VIGNETTES = {
  beds: `
    <ellipse cx="160" cy="152" rx="132" ry="10" fill="${PALETTE.silhouette}" opacity="0.55"/>
    <rect x="70" y="60" width="16" height="88" rx="4" fill="${PALETTE.silhouette}"/>
    <rect x="70" y="64" width="16" height="80" rx="4" fill="none" stroke="${PALETTE.lavenderBright}" stroke-width="1.5" opacity="0.5"/>
    <rect x="86" y="104" width="170" height="26" rx="8" fill="${PALETTE.silhouette}" stroke="${PALETTE.lavenderBright}" stroke-width="1.5"/>
    <rect x="92" y="92" width="70" height="18" rx="9" fill="${PALETTE.moonlight}" opacity="0.85"/>
    <rect x="86" y="130" width="170" height="6" rx="3" fill="${PALETTE.lavender}" opacity="0.6"/>
    <rect x="92" y="136" width="10" height="14" rx="2" fill="${PALETTE.silhouette}"/>
    <rect x="240" y="136" width="10" height="14" rx="2" fill="${PALETTE.silhouette}"/>`,
  mattresses: `
    <ellipse cx="160" cy="152" rx="132" ry="10" fill="${PALETTE.silhouette}" opacity="0.55"/>
    <rect x="66" y="96" width="188" height="34" rx="12" fill="${PALETTE.silhouette}" stroke="${PALETTE.lavenderBright}" stroke-width="1.5"/>
    <path d="M78 113h164" stroke="${PALETTE.lavender}" stroke-width="2" stroke-dasharray="2 10" opacity="0.8"/>
    <rect x="66" y="130" width="188" height="14" rx="7" fill="${PALETTE.skyLow}" opacity="0.7"/>
    <path d="M96 84q10-12 20 0M156 80q10-12 20 0M216 84q10-12 20 0" fill="none" stroke="${PALETTE.moonlight}" stroke-width="2" stroke-linecap="round" opacity="0.5"/>`,
  'storage-beds': `
    <ellipse cx="160" cy="152" rx="132" ry="10" fill="${PALETTE.silhouette}" opacity="0.55"/>
    <rect x="76" y="96" width="176" height="26" rx="8" fill="${PALETTE.silhouette}" stroke="${PALETTE.lavenderBright}" stroke-width="1.5"/>
    <rect x="84" y="86" width="58" height="16" rx="8" fill="${PALETTE.moonlight}" opacity="0.85"/>
    <rect x="82" y="124" width="80" height="20" rx="5" fill="${PALETTE.skyLow}" stroke="${PALETTE.lavenderBright}" stroke-width="1.5" opacity="0.9"/>
    <rect x="168" y="124" width="80" height="20" rx="5" fill="${PALETTE.skyLow}" stroke="${PALETTE.lavenderBright}" stroke-width="1.5" opacity="0.9"/>
    <circle cx="122" cy="134" r="2.5" fill="${PALETTE.moonlight}"/>
    <circle cx="208" cy="134" r="2.5" fill="${PALETTE.moonlight}"/>`,
  'sofa-cum-beds': `
    <ellipse cx="160" cy="152" rx="132" ry="10" fill="${PALETTE.silhouette}" opacity="0.55"/>
    <path d="M84 92v36h152V92" fill="none" stroke="${PALETTE.lavenderBright}" stroke-width="2"/>
    <rect x="76" y="118" width="168" height="24" rx="8" fill="${PALETTE.silhouette}" stroke="${PALETTE.lavenderBright}" stroke-width="1.5"/>
    <rect x="84" y="100" width="34" height="22" rx="6" fill="${PALETTE.skyLow}" opacity="0.85"/>
    <rect x="120" y="100" width="34" height="22" rx="6" fill="${PALETTE.skyLow}" opacity="0.85"/>
    <path d="M176 110h60" stroke="${PALETTE.moonlight}" stroke-width="2" stroke-linecap="round" opacity="0.5"/>
    <path d="M236 110l-14-10M236 110l-14 10" stroke="${PALETTE.moonlight}" stroke-width="2" stroke-linecap="round" opacity="0.5"/>`,
  'bunk-and-loft-beds': `
    <ellipse cx="160" cy="152" rx="132" ry="10" fill="${PALETTE.silhouette}" opacity="0.55"/>
    <rect x="88" y="56" width="10" height="94" rx="3" fill="${PALETTE.silhouette}"/>
    <rect x="222" y="56" width="10" height="94" rx="3" fill="${PALETTE.silhouette}"/>
    <rect x="98" y="66" width="124" height="18" rx="6" fill="${PALETTE.silhouette}" stroke="${PALETTE.lavenderBright}" stroke-width="1.5"/>
    <rect x="98" y="112" width="124" height="18" rx="6" fill="${PALETTE.silhouette}" stroke="${PALETTE.lavenderBright}" stroke-width="1.5"/>
    <rect x="104" y="60" width="34" height="12" rx="6" fill="${PALETTE.moonlight}" opacity="0.8"/>
    <rect x="104" y="106" width="34" height="12" rx="6" fill="${PALETTE.moonlight}" opacity="0.8"/>
    <path d="M236 70v72M244 78h-8M244 96h-8M244 114h-8" stroke="${PALETTE.lavenderBright}" stroke-width="2" stroke-linecap="round" opacity="0.6"/>`,
  'bed-frames-and-bases': `
    <ellipse cx="160" cy="152" rx="132" ry="10" fill="${PALETTE.silhouette}" opacity="0.55"/>
    <rect x="72" y="72" width="14" height="76" rx="4" fill="${PALETTE.silhouette}" stroke="${PALETTE.lavenderBright}" stroke-width="1.5"/>
    <rect x="86" y="108" width="168" height="14" rx="5" fill="${PALETTE.silhouette}" stroke="${PALETTE.lavenderBright}" stroke-width="1.5"/>
    <path d="M96 122v18M130 122v18M164 122v18M198 122v18M232 122v18" stroke="${PALETTE.lavender}" stroke-width="3" stroke-linecap="round" opacity="0.8"/>
    <path d="M92 100h156" stroke="${PALETTE.moonlight}" stroke-width="2" stroke-dasharray="10 8" opacity="0.4"/>`,
  'kids-and-baby-beds': `
    <ellipse cx="160" cy="152" rx="132" ry="10" fill="${PALETTE.silhouette}" opacity="0.55"/>
    <rect x="96" y="80" width="128" height="52" rx="14" fill="${PALETTE.silhouette}" stroke="${PALETTE.lavenderBright}" stroke-width="1.5"/>
    <path d="M108 84v44M126 84v44M144 84v44M176 84v44M194 84v44M212 84v44" stroke="${PALETTE.lavenderBright}" stroke-width="2" opacity="0.5"/>
    <rect x="150" y="96" width="20" height="14" rx="7" fill="${PALETTE.moonlight}" opacity="0.85"/>
    <path d="M236 66a10 10 0 1 1-6-16 8 8 0 1 0 6 16z" fill="${PALETTE.moon}" opacity="0.7"/>
    <circle cx="86" cy="66" r="3" fill="${PALETTE.star}" opacity="0.8"/>`,
  'bed-accessories': `
    <ellipse cx="160" cy="152" rx="132" ry="10" fill="${PALETTE.silhouette}" opacity="0.55"/>
    <rect x="84" y="92" width="64" height="44" rx="12" fill="${PALETTE.silhouette}" stroke="${PALETTE.lavenderBright}" stroke-width="1.5" transform="rotate(-8 116 114)"/>
    <rect x="150" y="88" width="64" height="44" rx="12" fill="${PALETTE.skyLow}" stroke="${PALETTE.lavenderBright}" stroke-width="1.5" transform="rotate(6 182 110)"/>
    <path d="M92 138q68 22 136 0" fill="none" stroke="${PALETTE.moonlight}" stroke-width="2.5" stroke-linecap="round" opacity="0.55"/>
    <circle cx="238" cy="76" r="4" fill="${PALETTE.star}" opacity="0.7"/>`,
  'mattress-accessories': `
    <ellipse cx="160" cy="152" rx="132" ry="10" fill="${PALETTE.silhouette}" opacity="0.55"/>
    <rect x="76" y="108" width="168" height="24" rx="9" fill="${PALETTE.silhouette}" stroke="${PALETTE.lavenderBright}" stroke-width="1.5"/>
    <path d="M76 108q84-26 168 0" fill="${PALETTE.skyLow}" stroke="${PALETTE.lavenderBright}" stroke-width="1.5" opacity="0.9"/>
    <path d="M96 96q8-8 16 0M148 90q8-8 16 0M204 96q8-8 16 0" fill="none" stroke="${PALETTE.moonlight}" stroke-width="2" stroke-linecap="round" opacity="0.5"/>
    <path d="M84 140h152" stroke="${PALETTE.lavender}" stroke-width="2" stroke-dasharray="3 9" opacity="0.7"/>`,
  'bedroom-storage': `
    <ellipse cx="160" cy="152" rx="132" ry="10" fill="${PALETTE.silhouette}" opacity="0.55"/>
    <rect x="84" y="72" width="72" height="76" rx="8" fill="${PALETTE.silhouette}" stroke="${PALETTE.lavenderBright}" stroke-width="1.5"/>
    <path d="M120 76v68" stroke="${PALETTE.lavenderBright}" stroke-width="1.5" opacity="0.6"/>
    <circle cx="112" cy="110" r="2.5" fill="${PALETTE.moonlight}"/>
    <circle cx="128" cy="110" r="2.5" fill="${PALETTE.moonlight}"/>
    <rect x="176" y="104" width="60" height="44" rx="8" fill="${PALETTE.skyLow}" stroke="${PALETTE.lavenderBright}" stroke-width="1.5" opacity="0.9"/>
    <rect x="184" y="112" width="44" height="10" rx="4" fill="${PALETTE.silhouette}"/>
    <rect x="184" y="128" width="44" height="10" rx="4" fill="${PALETTE.silhouette}"/>
    <rect x="192" y="84" width="28" height="20" rx="5" fill="${PALETTE.silhouette}" stroke="${PALETTE.moonlight}" stroke-width="1.5" opacity="0.9"/>`,
};

function esc(text) {
  return text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
}

function slugWashIndex(slug) {
  const idx = SLUGS.indexOf(slug);
  return idx >= 0 ? idx % 3 : 0;
}

/** Rotating pastel radial wash — feel-good art pass (Phase 6). */
function feelGoodWashLayer(idPrefix, slug, width, height) {
  const washes = [
    { cx: '72%', cy: '18%', c: '#fbcfe8' },
    { cx: '24%', cy: '26%', c: '#bae6fd' },
    { cx: '68%', cy: '22%', c: '#a7f3d0' },
  ];
  const wash = washes[slugWashIndex(slug)];
  return `
  <defs>
    <radialGradient id="${idPrefix}-feel-good-wash" cx="${wash.cx}" cy="${wash.cy}" r="55%">
      <stop offset="0%" stop-color="${wash.c}" stop-opacity="0.55"/>
      <stop offset="100%" stop-color="${wash.c}" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="${width}" height="${height}" fill="url(#${idPrefix}-feel-good-wash)"/>`;
}

function feelGoodArtFooter(extra = '') {
  const lines = [`<!-- ${FEEL_GOOD_ART_MARKER} -->`];
  if (extra) lines.push(`<!-- ${extra} -->`);
  return `\n  ${lines.join('\n  ')}`;
}

/** Deterministic pseudo-random star field with 4-point sparkles. */
function starField(idPrefix, width, height, count) {
  let seed = 7;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
  const parts = [];
  for (let i = 0; i < count; i += 1) {
    const cx = Math.round(rand() * width);
    const cy = Math.round(rand() * height * 0.62);
    const r = (0.8 + rand() * 1.8).toFixed(1);
    const op = (0.35 + rand() * 0.55).toFixed(2);
    parts.push(`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${PALETTE.star}" opacity="${op}" id="${idPrefix}-star-${i}"/>`);
    if (i % 6 === 0) {
      const s = 5 + Math.round(rand() * 4);
      parts.push(
        `<path d="M${cx} ${cy - s}v${2 * s}M${cx - s} ${cy}h${2 * s}" stroke="${PALETTE.star}" stroke-width="1" stroke-linecap="round" opacity="${(op * 0.7).toFixed(2)}"/>`,
      );
    }
  }
  return parts.join('\n    ');
}

function defs(idPrefix) {
  return `
  <defs>
    <linearGradient id="${idPrefix}-sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${PALETTE.skyTop}"/>
      <stop offset="45%" stop-color="${PALETTE.skyMid}"/>
      <stop offset="88%" stop-color="${PALETTE.skyLow}"/>
      <stop offset="100%" stop-color="${PALETTE.duvet}"/>
    </linearGradient>
    <radialGradient id="${idPrefix}-moonhalo" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0%" stop-color="#fef9c3" stop-opacity="0.45"/>
      <stop offset="40%" stop-color="${PALETTE.lavenderBright}" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="${PALETTE.skyMid}" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="${idPrefix}-lampglow" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0%" stop-color="#fde68a" stop-opacity="0.5"/>
      <stop offset="60%" stop-color="#fcd34d" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="#fcd34d" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="${idPrefix}-hill-far" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${PALETTE.hillFar}"/>
      <stop offset="100%" stop-color="${PALETTE.skyLow}"/>
    </linearGradient>
    <linearGradient id="${idPrefix}-hill-near" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${PALETTE.hillNear}"/>
      <stop offset="100%" stop-color="${PALETTE.lavenderBright}"/>
    </linearGradient>
    <linearGradient id="${idPrefix}-duvet" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${PALETTE.duvet}"/>
      <stop offset="100%" stop-color="${PALETTE.hillFar}"/>
    </linearGradient>
  </defs>`;
}

/** Glowing crescent moon with halo, centered at (cx, cy). */
function moonGroup(idPrefix, cx, cy, r) {
  return `
  <circle cx="${cx}" cy="${cy}" r="${r * 3.1}" fill="url(#${idPrefix}-moonhalo)"/>
  <circle cx="${cx}" cy="${cy}" r="${r * 1.22}" fill="#fef3c7" opacity="0.16"/>
  <circle cx="${cx}" cy="${cy}" r="${r}" fill="${PALETTE.moon}"/>
  <circle cx="${cx + r * 0.42}" cy="${cy - r * 0.18}" r="${r * 0.92}" fill="${PALETTE.skyMid}" opacity="0.35"/>
  <circle cx="${cx - r * 0.3}" cy="${cy - r * 0.25}" r="${r * 0.14}" fill="#fcd34d" opacity="0.8"/>
  <circle cx="${cx - r * 0.05}" cy="${cy + r * 0.3}" r="${r * 0.1}" fill="#fcd34d" opacity="0.7"/>`;
}

/** Rolling horizon hills across the bottom of a w×h canvas. */
function hills(idPrefix, w, h) {
  return `
  <path d="M0 ${h - 96}q${w * 0.14} -44 ${w * 0.3} -12t${w * 0.26} -6q${w * 0.2} 26 ${w * 0.44} -16V${h}H0z" fill="url(#${idPrefix}-hill-far)" opacity="0.85"/>
  <path d="M0 ${h - 52}q${w * 0.18} -34 ${w * 0.4} -4t${w * 0.34} 2q${w * 0.14} 14 ${w * 0.26} -12V${h}H0z" fill="url(#${idPrefix}-hill-near)"/>`;
}

/** Moonlit bedroom — headboard bed, pillows, duvet fold, side table, warm lamp. 460×230 local space. */
function bedScene(idPrefix) {
  return `
    <ellipse cx="230" cy="222" rx="225" ry="12" fill="${PALETTE.silhouette}" opacity="0.2"/>
    <circle cx="392" cy="118" r="86" fill="url(#${idPrefix}-lampglow)"/>
    <rect x="30" y="42" width="26" height="164" rx="9" fill="${PALETTE.moonlight}" stroke="${PALETTE.lavenderBright}" stroke-width="1.5"/>
    <rect x="40" y="54" width="6" height="120" rx="3" fill="${PALETTE.lavenderBright}" opacity="0.2"/>
    <rect x="52" y="118" width="300" height="52" rx="14" fill="${PALETTE.moonlight}" stroke="${PALETTE.lavenderBright}" stroke-width="1.5"/>
    <path d="M52 144h300" stroke="${PALETTE.wood}" stroke-width="2" opacity="0.35"/>
    <rect x="64" y="96" width="86" height="34" rx="15" fill="${PALETTE.moonlight}" stroke="${PALETTE.lavenderBright}" stroke-width="1"/>
    <rect x="158" y="100" width="72" height="30" rx="13" fill="${PALETTE.skyMid}" opacity="0.95"/>
    <path d="M52 170q150 22 300 0v18q-150 18 -300 0z" fill="url(#${idPrefix}-duvet)" opacity="0.92"/>
    <path d="M92 170q6 12 0 18M180 172q6 12 0 16M268 172q6 10 0 16" stroke="${PALETTE.lavenderBright}" stroke-width="1.5" stroke-linecap="round" opacity="0.45" fill="none"/>
    <rect x="62" y="188" width="13" height="30" rx="3" fill="${PALETTE.wood}"/>
    <rect x="330" y="188" width="13" height="30" rx="3" fill="${PALETTE.wood}"/>
    <rect x="368" y="154" width="52" height="52" rx="8" fill="${PALETTE.moonlight}" stroke="${PALETTE.lavenderBright}" stroke-width="1.5"/>
    <circle cx="394" cy="180" r="3.5" fill="${PALETTE.lavenderBright}" opacity="0.5"/>
    <rect x="388" y="120" width="12" height="34" rx="3" fill="${PALETTE.wood}"/>
    <path d="M376 122h36l-7-26h-22z" fill="#fde68a" opacity="0.85"/>
    <path d="M383 96h22" stroke="#fcd34d" stroke-width="2" stroke-linecap="round" opacity="0.7"/>
    <path d="M118 62q9-14 18 0M244 54q9-14 18 0" fill="none" stroke="${PALETTE.lavenderBright}" stroke-width="2" stroke-linecap="round" opacity="0.35"/>`;
}

function vignetteGroup(slug, inner, scale, tx, ty) {
  return `
  <g id="beds-premium-dusk" data-beds-premium-art="v1" data-collection="${slug}">
    <g transform="translate(${tx} ${ty}) scale(${scale})">
      ${inner}
    </g>
  </g>`;
}

function heroSvg(label, slug, inner, options = {}) {
  const { hubBanner = false } = options;
  const safe = esc(label);
  const W = 1440;
  const H = 560;
  const scene = hubBanner
    ? `
  <g id="beds-premium-dusk" data-beds-premium-art="v1" data-collection="${slug}">
    <g transform="translate(120 236) scale(1.05)" opacity="0.92">${bedScene('hero')}</g>
    <g transform="translate(880 260) scale(0.98)" opacity="0.92">${bedScene('hero')}</g>
  </g>`
    : vignetteGroup(slug, inner, 1.35, 760, 150);
  const footerText = hubBanner
    ? ''
    : `
  <text x="96" y="410" font-family="system-ui,Segoe UI,sans-serif" font-size="13" font-weight="700" letter-spacing="0.24em" fill="${PALETTE.lavenderBright}" opacity="0.95">BEDS &amp; MATTRESSES</text>
  <text x="96" y="458" font-family="system-ui,Segoe UI,sans-serif" font-size="34" font-weight="700" fill="#0f172a">${safe}</text>`;
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${safe}">
  ${defs('hero')}
  <rect width="${W}" height="${H}" fill="url(#hero-sky)"/>
  ${feelGoodWashLayer('hero', slug, W, H)}
  <g opacity="0.5">
    ${starField(`s-${slug}`, W, H, 30)}
  </g>${moonGroup('hero', 1160, 118, 42)}${hills('hero', W, H)}
  ${scene}${footerText}${feelGoodArtFooter()}
</svg>`;
}

function tileSvg(label, slug, inner) {
  const safe = esc(label);
  const W = 800;
  const H = 480;
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${safe}">
  ${defs('tile')}
  <rect width="${W}" height="${H}" fill="url(#tile-sky)"/>
  ${feelGoodWashLayer('tile', slug, W, H)}
  <g opacity="0.48">
    ${starField(`t-${slug}`, W, H, 18)}
  </g>${moonGroup('tile', 656, 84, 28)}${hills('tile', W, H)}
  ${vignetteGroup(slug, inner, 1.15, 190, 130)}
  <rect x="0" y="${H - 8}" width="${W}" height="8" fill="${PALETTE.lavenderBright}" opacity="0.55"/>${feelGoodArtFooter(FEEL_GOOD_TILE_MARKER)}
</svg>`;
}

/** Compact chapter icon for feel-good quick rest strip (Phase 2). */
function chapterIconSvg(slug, label, inner) {
  const safe = esc(label);
  const W = 240;
  const H = 240;
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${safe}">
  ${defs(`icon-${slug}`)}
  <rect width="${W}" height="${H}" fill="url(#icon-${slug}-sky)" rx="48"/>
  ${feelGoodWashLayer(`icon-${slug}`, slug, W, H)}
  <g opacity="0.32">
    ${starField(`icon-${slug}`, W, H, 10)}
  </g>${moonGroup(`icon-${slug}`, 188, 52, 16)}
  ${vignetteGroup(slug, inner, 0.72, 28, 36)}${feelGoodArtFooter()}
</svg>`;
}

/** Compact side promo cards for feel-good hero grid (Phase 1). */
function heroSideSvg(slug, label, inner) {
  const safe = esc(label);
  const W = 640;
  const H = 360;
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${safe}">
  ${defs(`side-${slug}`)}
  <rect width="${W}" height="${H}" fill="url(#side-${slug}-sky)"/>
  ${feelGoodWashLayer(`side-${slug}`, slug, W, H)}
  <g opacity="0.38">
    ${starField(`side-${slug}`, W, H, 14)}
  </g>${moonGroup(`side-${slug}`, 520, 72, 22)}${hills(`side-${slug}`, W, H)}
  ${vignetteGroup(slug, inner, 1.15, 150, 88)}${feelGoodArtFooter()}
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
write('hero-bg.svg', heroSvg('Beds & Mattresses', 'hub', '', { hubBanner: true }));
write('hero-side-mattresses.svg', heroSideSvg('mattresses', 'Mattresses', VIGNETTES.mattresses));
write('hero-side-beds.svg', heroSideSvg('beds', 'Beds', VIGNETTES.beds));
write('tile-bg.svg', tileSvg('Rest collections', 'hub-tile', bedScene('tile')));
files += 4;

for (const slug of SLUGS) {
  const label = LABELS[slug];
  const inner = VIGNETTES[slug];
  write(`collections/${slug}-hero.svg`, heroSvg(label, slug, inner));
  write(`collections/${slug}-bg.svg`, tileSvg(label, slug, inner));
  write(`collections/${slug}-icon.svg`, chapterIconSvg(slug, label, inner));
  files += 3;
}

console.log(
  JSON.stringify(
    {
      ok: true,
      phase: 'beds-premium-art-v2',
      feelGoodArt: FEEL_GOOD_ART_MARKER,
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
