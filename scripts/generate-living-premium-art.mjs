/**
 * Home & Living premium SVG art pack — `linen` airy daylight spa.
 * Overwrites only `public/assets/categories-experience/home-and-living-furnishings/**`.
 * Run: pnpm catx:living:art:generate
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outRoot = path.join(
  __dirname,
  '..',
  'public',
  'assets',
  'categories-experience',
  'home-and-living-furnishings',
);

const MARKER = 'living-premium-linen';
const FEEL_GOOD_ART_MARKER = 'living-feel-good-art-v2';
const FEEL_GOOD_TILE_MARKER = 'living-feel-good-tile-v2';
const DEPRECATED_ORPHANS = [];

const P = {
  cream: '#fdfbf7',
  linen: '#f6f1e7',
  teal: '#0f766e',
  tealDeep: '#134e4a',
  tealSoft: '#ccfbf1',
  tealMist: '#99f6e4',
  sage: '#5d726b',
  sun: '#fde68a',
  stitch: '#0d9488',
};

const SLUGS = [
  'bedding',
  'bath-linen',
  'curtains-and-window',
  'cushions-and-covers',
  'rugs-and-carpets',
  'bathroom-accessories',
  'storage-and-organization',
  'hardware-and-fittings',
  'table-linen',
  'laundry-and-utility',
];

const LABELS = {
  bedding: 'Bedding',
  'bath-linen': 'Bath Linen',
  'curtains-and-window': 'Curtains & Window',
  'cushions-and-covers': 'Cushions & Covers',
  'rugs-and-carpets': 'Rugs & Carpets',
  'bathroom-accessories': 'Bathroom Accessories',
  'storage-and-organization': 'Storage & Organization',
  'hardware-and-fittings': 'Hardware & Fittings',
  'table-linen': 'Table Linen',
  'laundry-and-utility': 'Laundry & Utility',
};

function esc(s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

/** Textile vignettes — 320×200 local space, teal-and-cream spa shapes with stitch details. */
const VIGNETTES = {
  bedding: `
    <ellipse cx="160" cy="168" rx="130" ry="9" fill="${P.tealMist}" opacity="0.5"/>
    <rect x="70" y="96" width="180" height="26" rx="12" fill="#fff" stroke="${P.teal}" stroke-width="2"/>
    <rect x="70" y="118" width="180" height="24" rx="10" fill="${P.tealSoft}" stroke="${P.teal}" stroke-width="2"/>
    <rect x="70" y="140" width="180" height="22" rx="9" fill="${P.linen}" stroke="${P.teal}" stroke-width="2"/>
    <path d="M84 109h152M84 130h152M84 151h152" stroke="${P.stitch}" stroke-width="1.6" stroke-dasharray="1 7" opacity="0.7"/>
    <rect x="92" y="76" width="64" height="22" rx="11" fill="#fff" stroke="${P.teal}" stroke-width="2"/>
    <rect x="166" y="76" width="64" height="22" rx="11" fill="${P.tealSoft}" stroke="${P.teal}" stroke-width="2"/>`,
  'bath-linen': `
    <ellipse cx="160" cy="168" rx="130" ry="9" fill="${P.tealMist}" opacity="0.5"/>
    <rect x="86" y="70" width="92" height="92" rx="10" fill="#fff" stroke="${P.teal}" stroke-width="2"/>
    <path d="M86 94h92M86 118h92M86 142h92" stroke="${P.tealSoft}" stroke-width="6"/>
    <path d="M98 82h68" stroke="${P.stitch}" stroke-width="1.6" stroke-dasharray="1 6" opacity="0.7"/>
    <rect x="192" y="86" width="48" height="76" rx="24" fill="${P.tealSoft}" stroke="${P.teal}" stroke-width="2"/>
    <path d="M216 96v56" stroke="${P.teal}" stroke-width="1.6" opacity="0.6"/>
    <circle cx="216" cy="76" r="7" fill="none" stroke="${P.teal}" stroke-width="2"/>
    <path d="M104 54q8-10 16 0M140 48q8-10 16 0" fill="none" stroke="${P.stitch}" stroke-width="2" stroke-linecap="round" opacity="0.5"/>`,
  'curtains-and-window': `
    <ellipse cx="160" cy="168" rx="130" ry="9" fill="${P.tealMist}" opacity="0.5"/>
    <rect x="76" y="58" width="168" height="8" rx="4" fill="${P.teal}"/>
    <circle cx="76" cy="62" r="6" fill="${P.tealDeep}"/>
    <circle cx="244" cy="62" r="6" fill="${P.tealDeep}"/>
    <path d="M92 66q-6 50 6 96l10 0q-8-48 0-96z" fill="${P.tealSoft}" stroke="${P.teal}" stroke-width="2"/>
    <path d="M228 66q6 50-6 96l-10 0q8-48 0-96z" fill="${P.tealSoft}" stroke="${P.teal}" stroke-width="2"/>
    <rect x="122" y="66" width="76" height="70" rx="4" fill="${P.sun}" opacity="0.55"/>
    <path d="M160 66v70M122 101h76" stroke="#fff" stroke-width="4"/>
    <rect x="122" y="66" width="76" height="70" rx="4" fill="none" stroke="${P.teal}" stroke-width="2"/>`,
  'cushions-and-covers': `
    <ellipse cx="160" cy="168" rx="130" ry="9" fill="${P.tealMist}" opacity="0.5"/>
    <rect x="76" y="92" width="76" height="70" rx="16" fill="${P.tealSoft}" stroke="${P.teal}" stroke-width="2" transform="rotate(-7 114 127)"/>
    <rect x="126" y="86" width="78" height="74" rx="16" fill="#fff" stroke="${P.teal}" stroke-width="2"/>
    <path d="M126 123h78M165 86v74" stroke="${P.stitch}" stroke-width="1.6" stroke-dasharray="1 6" opacity="0.6"/>
    <rect x="182" y="94" width="70" height="66" rx="15" fill="${P.linen}" stroke="${P.teal}" stroke-width="2" transform="rotate(6 217 127)"/>
    <circle cx="165" cy="123" r="5" fill="${P.teal}"/>`,
  'rugs-and-carpets': `
    <ellipse cx="160" cy="170" rx="130" ry="8" fill="${P.tealMist}" opacity="0.5"/>
    <rect x="64" y="84" width="192" height="80" rx="10" fill="${P.linen}" stroke="${P.teal}" stroke-width="2"/>
    <rect x="80" y="98" width="160" height="52" rx="6" fill="none" stroke="${P.stitch}" stroke-width="1.8" stroke-dasharray="4 5"/>
    <path d="M112 98v52M148 98v52M184 98v52M220 98v52" stroke="${P.tealSoft}" stroke-width="5" opacity="0.9"/>
    <circle cx="160" cy="124" r="13" fill="${P.tealSoft}" stroke="${P.teal}" stroke-width="2"/>
    <path d="M64 84l-8-8M256 84l8-8M64 164l-8 8M256 164l8 8" stroke="${P.teal}" stroke-width="2" stroke-linecap="round"/>`,
  'bathroom-accessories': `
    <ellipse cx="160" cy="168" rx="130" ry="9" fill="${P.tealMist}" opacity="0.5"/>
    <rect x="76" y="102" width="168" height="10" rx="5" fill="${P.teal}"/>
    <rect x="88" y="112" width="52" height="50" rx="8" fill="#fff" stroke="${P.teal}" stroke-width="2"/>
    <rect x="150" y="112" width="52" height="50" rx="8" fill="${P.tealSoft}" stroke="${P.teal}" stroke-width="2"/>
    <rect x="104" y="66" width="18" height="36" rx="9" fill="${P.tealSoft}" stroke="${P.teal}" stroke-width="2"/>
    <path d="M113 66v-8" stroke="${P.teal}" stroke-width="2" stroke-linecap="round"/>
    <rect x="146" y="76" width="30" height="26" rx="6" fill="#fff" stroke="${P.teal}" stroke-width="2"/>
    <circle cx="224" cy="84" r="14" fill="none" stroke="${P.teal}" stroke-width="2"/>
    <circle cx="224" cy="84" r="6" fill="${P.tealSoft}"/>`,
  'storage-and-organization': `
    <ellipse cx="160" cy="168" rx="130" ry="9" fill="${P.tealMist}" opacity="0.5"/>
    <path d="M84 108h68l-8 54H92z" fill="${P.linen}" stroke="${P.teal}" stroke-width="2"/>
    <path d="M90 118h56M92 130h52M94 142h48" stroke="${P.stitch}" stroke-width="1.6" stroke-dasharray="2 5" opacity="0.7"/>
    <path d="M100 108q18-16 36 0" fill="none" stroke="${P.teal}" stroke-width="2"/>
    <rect x="168" y="96" width="72" height="30" rx="6" fill="#fff" stroke="${P.teal}" stroke-width="2"/>
    <rect x="168" y="132" width="72" height="30" rx="6" fill="${P.tealSoft}" stroke="${P.teal}" stroke-width="2"/>
    <rect x="192" y="106" width="24" height="8" rx="4" fill="${P.tealSoft}"/>
    <rect x="192" y="142" width="24" height="8" rx="4" fill="#fff"/>`,
  'hardware-and-fittings': `
    <ellipse cx="160" cy="168" rx="130" ry="9" fill="${P.tealMist}" opacity="0.5"/>
    <rect x="76" y="88" width="168" height="10" rx="5" fill="${P.teal}"/>
    <path d="M100 98v22q0 8 8 8t8-8" fill="none" stroke="${P.teal}" stroke-width="3" stroke-linecap="round"/>
    <path d="M150 98v18q0 8 8 8t8-8" fill="none" stroke="${P.teal}" stroke-width="3" stroke-linecap="round"/>
    <path d="M200 98v22q0 8 8 8t8-8" fill="none" stroke="${P.teal}" stroke-width="3" stroke-linecap="round"/>
    <circle cx="120" cy="148" r="12" fill="none" stroke="${P.teal}" stroke-width="3"/>
    <circle cx="120" cy="148" r="4" fill="${P.teal}"/>
    <rect x="152" y="140" width="56" height="14" rx="7" fill="${P.tealSoft}" stroke="${P.teal}" stroke-width="2"/>
    <circle cx="226" cy="148" r="9" fill="${P.linen}" stroke="${P.teal}" stroke-width="2"/>`,
  'table-linen': `
    <ellipse cx="160" cy="168" rx="130" ry="9" fill="${P.tealMist}" opacity="0.5"/>
    <path d="M70 104h180l-14 14H84z" fill="${P.teal}" opacity="0.9"/>
    <rect x="84" y="118" width="152" height="8" fill="${P.tealDeep}" opacity="0.6"/>
    <path d="M96 104V88q0-6 6-6h116q6 0 6 6v16" fill="${P.tealSoft}" stroke="${P.teal}" stroke-width="2"/>
    <path d="M108 92h104" stroke="${P.stitch}" stroke-width="1.6" stroke-dasharray="1 6" opacity="0.7"/>
    <rect x="124" y="128" width="30" height="34" rx="4" fill="#fff" stroke="${P.teal}" stroke-width="2"/>
    <rect x="166" y="128" width="30" height="34" rx="4" fill="${P.linen}" stroke="${P.teal}" stroke-width="2"/>
    <circle cx="160" cy="70" r="10" fill="none" stroke="${P.teal}" stroke-width="2"/>`,
  'laundry-and-utility': `
    <ellipse cx="160" cy="168" rx="130" ry="9" fill="${P.tealMist}" opacity="0.5"/>
    <path d="M88 96h76l-10 66H98z" fill="${P.linen}" stroke="${P.teal}" stroke-width="2"/>
    <path d="M94 108h64M96 122h60M98 136h56" stroke="${P.stitch}" stroke-width="1.6" stroke-dasharray="2 5" opacity="0.7"/>
    <path d="M106 96q20-18 40 0" fill="none" stroke="${P.teal}" stroke-width="2"/>
    <path d="M186 76h56M186 76v86M242 76v86" stroke="${P.teal}" stroke-width="3" stroke-linecap="round"/>
    <path d="M186 104h56M186 132h56" stroke="${P.teal}" stroke-width="2"/>
    <rect x="196" y="84" width="16" height="20" rx="3" fill="${P.tealSoft}" stroke="${P.teal}" stroke-width="1.5"/>
    <rect x="220" y="112" width="16" height="20" rx="3" fill="#fff" stroke="${P.teal}" stroke-width="1.5"/>`,
};

function defs(idPrefix) {
  return `
  <defs>
    <linearGradient id="${idPrefix}-day" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#f0fdfa"/>
      <stop offset="46%" stop-color="${P.cream}"/>
      <stop offset="100%" stop-color="${P.linen}"/>
    </linearGradient>
    <radialGradient id="${idPrefix}-sunwash" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0%" stop-color="${P.sun}" stop-opacity="0.5"/>
      <stop offset="55%" stop-color="#fef9c3" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#fef9c3" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="${idPrefix}-wave-a" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${P.tealSoft}"/>
      <stop offset="100%" stop-color="${P.tealMist}"/>
    </linearGradient>
    <linearGradient id="${idPrefix}-wave-b" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#e7fdf8"/>
      <stop offset="100%" stop-color="${P.tealSoft}"/>
    </linearGradient>
  </defs>`;
}

/** Layered fabric-wave bands across the bottom of a w×h canvas. */
function waves(idPrefix, w, h) {
  return `
  <path d="M0 ${h - 118}q${w * 0.16} -36 ${w * 0.34} -8t${w * 0.3} -2q${w * 0.18} 18 ${w * 0.36} -18V${h}H0z" fill="url(#${idPrefix}-wave-b)" opacity="0.9"/>
  <path d="M0 ${h - 74}q${w * 0.2} -30 ${w * 0.42} -2t${w * 0.32} 0q${w * 0.12} 10 ${w * 0.26} -14V${h}H0z" fill="url(#${idPrefix}-wave-a)"/>
  <path d="M0 ${h - 36}q${w * 0.24} -22 ${w * 0.5} 0t${w * 0.5} -6V${h}H0z" fill="${P.teal}" opacity="0.16"/>
  <path d="M0 ${h - 92}q${w * 0.2} -26 ${w * 0.44} -4" fill="none" stroke="${P.stitch}" stroke-width="1.6" stroke-dasharray="2 8" opacity="0.5"/>`;
}

/** Morning spa still-life — shelf of folded linens, plant, hanging towels. 460×230 local space. */
function spaScene() {
  return `
    <ellipse cx="230" cy="222" rx="220" ry="11" fill="${P.tealMist}" opacity="0.6"/>
    <rect x="36" y="58" width="12" height="160" rx="5" fill="${P.teal}" opacity="0.9"/>
    <rect x="36" y="88" width="150" height="8" rx="4" fill="${P.teal}"/>
    <rect x="52" y="60" width="56" height="28" rx="6" fill="#fff" stroke="${P.teal}" stroke-width="2"/>
    <rect x="52" y="96" width="88" height="10" rx="5" fill="${P.tealSoft}" stroke="${P.teal}" stroke-width="1.6"/>
    <rect x="52" y="106" width="88" height="10" rx="5" fill="#fff" stroke="${P.teal}" stroke-width="1.6"/>
    <rect x="52" y="116" width="88" height="10" rx="5" fill="${P.linen}" stroke="${P.teal}" stroke-width="1.6"/>
    <path d="M160 96v70" stroke="${P.teal}" stroke-width="2"/>
    <path d="M148 96h24l-4 34h-16z" fill="${P.tealSoft}" stroke="${P.teal}" stroke-width="1.8"/>
    <rect x="196" y="70" width="120" height="148" rx="14" fill="#fff" stroke="${P.teal}" stroke-width="2"/>
    <path d="M196 108h120M196 146h120M196 184h120" stroke="${P.tealSoft}" stroke-width="6"/>
    <path d="M210 84h92" stroke="${P.stitch}" stroke-width="1.6" stroke-dasharray="1 6" opacity="0.7"/>
    <path d="M210 122h92M210 160h92" stroke="${P.stitch}" stroke-width="1.4" stroke-dasharray="1 7" opacity="0.5"/>
    <path d="M348 218v-84q0-10 10-10t10 10" fill="none" stroke="${P.teal}" stroke-width="3" stroke-linecap="round"/>
    <path d="M358 140q-26 4-30 30q24-2 30-30z" fill="${P.teal}" opacity="0.85"/>
    <path d="M358 156q22 2 28 26q-22 0-28-26z" fill="${P.stitch}" opacity="0.7"/>
    <path d="M398 120q10-22 26-8q-4 18-26 8z" fill="${P.tealMist}"/>
    <ellipse cx="404" cy="196" rx="30" ry="22" fill="${P.linen}" stroke="${P.teal}" stroke-width="2"/>
    <path d="M382 188q22-12 44 0" fill="none" stroke="${P.stitch}" stroke-width="1.6" stroke-dasharray="2 5" opacity="0.7"/>`;
}

function feelGoodArtFooter(extra = '') {
  const lines = [`<!-- ${FEEL_GOOD_ART_MARKER} -->`];
  if (extra) lines.push(`<!-- ${extra} -->`);
  return `\n  ${lines.join('\n  ')}`;
}

function vignetteGroup(slug, inner, scale, tx, ty) {
  return `
  <g id="living-premium-linen" data-living-premium-art="v1" data-collection="${slug}">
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
  <g id="living-premium-linen" data-living-premium-art="v1" data-collection="${slug}">
    <g transform="translate(560 260) scale(1.05)" opacity="0.96">${spaScene()}</g>
    <g transform="translate(1080 300) scale(0.7)" opacity="0.85">${spaScene()}</g>
  </g>`
    : vignetteGroup(slug, inner, 1.35, 780, 130);
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${safe}">
  ${defs('hero')}
  <rect width="${W}" height="${H}" fill="url(#hero-day)"/>
  <circle cx="${W - 260}" cy="90" r="210" fill="url(#hero-sunwash)"/>
  <circle cx="${W - 260}" cy="90" r="44" fill="${P.sun}" opacity="0.8"/>
  ${waves('hero', W, H)}
  ${scene}${feelGoodArtFooter()}
</svg>`;
}

/** Compact side promo cards for feel-good spa hero grid (Phase 1). */
function heroSideSvg(slug, label, inner) {
  const safe = esc(label);
  const W = 640;
  const H = 360;
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${safe}">
  ${defs(`side-${slug}`)}
  <rect width="${W}" height="${H}" fill="url(#side-${slug}-day)"/>
  <circle cx="${W - 120}" cy="72" r="120" fill="url(#side-${slug}-sunwash)"/>
  <circle cx="${W - 120}" cy="72" r="28" fill="${P.sun}" opacity="0.85"/>
  ${waves(`side-${slug}`, W, H)}
  ${vignetteGroup(slug, inner, 1.05, 130, 72)}${feelGoodArtFooter()}
</svg>`;
}

/** Compact chapter icon for feel-good quick layer strip (Phase 2). */
function chapterIconSvg(slug, label, inner) {
  const safe = esc(label);
  const W = 240;
  const H = 240;
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${safe}">
  ${defs(`icon-${slug}`)}
  <rect width="${W}" height="${H}" fill="url(#icon-${slug}-day)" rx="48"/>
  <circle cx="196" cy="44" r="56" fill="url(#icon-${slug}-sunwash)"/>
  <circle cx="196" cy="44" r="12" fill="${P.sun}" opacity="0.75"/>
  ${vignetteGroup(slug, inner, 0.58, 20, 32)}${feelGoodArtFooter()}
</svg>`;
}

function tileSvg(label, slug, inner) {
  const safe = esc(label);
  const W = 800;
  const H = 480;
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${safe}">
  ${defs('tile')}
  <rect width="${W}" height="${H}" fill="url(#tile-day)"/>
  <circle cx="${W - 140}" cy="70" r="120" fill="url(#tile-sunwash)"/>
  <circle cx="${W - 140}" cy="70" r="26" fill="${P.sun}" opacity="0.8"/>
  ${waves('tile', W, H)}
  ${vignetteGroup(slug, inner, 1.1, 190, 120)}
  <rect x="0" y="${H - 6}" width="${W}" height="6" fill="${P.teal}" opacity="0.8"/>${feelGoodArtFooter(FEEL_GOOD_TILE_MARKER)}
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
write('hero-bg.svg', heroSvg('Home & Living - Furnishings', 'hub', '', { hubBanner: true }));
write(
  'hero-side-bath-linen.svg',
  heroSideSvg('bath-linen', 'Bath Linen', VIGNETTES['bath-linen']),
);
write('hero-side-bedding.svg', heroSideSvg('bedding', 'Bedding', VIGNETTES.bedding));
write('tile-bg.svg', tileSvg('Soft layer collections', 'hub-tile', spaScene()));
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
      phase: 'living-premium-art-v2',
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
